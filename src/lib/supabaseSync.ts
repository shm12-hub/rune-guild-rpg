import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { GameState, QuestProgress } from '../types/rpg';
import { sanitizeEquippedLoadout } from './gameLogic';

const ENV_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || '';
const ENV_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || '';

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(ENV_URL && ENV_KEY);
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(ENV_URL, ENV_KEY, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return cachedClient;
}

export async function getCurrentUser(): Promise<User | null> {
  const client = getSupabaseClient();
  if (!client) return null;
  const { data } = await client.auth.getUser();
  return data.user ?? null;
}

export async function signInWithEmail(email: string, password: string) {
  const client = getSupabaseClient();
  if (!client) return { error: 'Supabase 환경 변수가 아직 연결되지 않았습니다.' };
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  return { user: data.user };
}

export async function signUpWithEmail(email: string, password: string) {
  const client = getSupabaseClient();
  if (!client) return { error: 'Supabase 환경 변수가 아직 연결되지 않았습니다.' };
  const { data, error } = await client.auth.signUp({ email, password });
  if (error) return { error: error.message };
  return { user: data.user };
}

export async function signOutCloud() {
  const client = getSupabaseClient();
  if (!client) return;
  await client.auth.signOut();
}

/**
 * 로컬 상태를 Supabase DB로 업서트 동기화 (로그인된 사용자 본인 전용, RLS 준수)
 */
export async function pushStateToCloud(state: GameState): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'not_configured' };

  const { data: userData } = await client.auth.getUser();
  const user = userData.user;
  if (!user) return { ok: false, error: 'not_signed_in' };

  try {
    const uid = user.id;

    const { error: profErr } = await client.from('rpg_profiles').upsert({
      user_id: uid,
      adventurer_name: state.adventurerName,
      xp: state.xp,
      coins: state.coins,
      chests: state.chests,
      equipped: state.equipped,
      settings: state.settings,
      updated_at: state.updatedAt,
    });
    if (profErr) return { ok: false, error: profErr.message };

    if (state.ownedItems.length > 0) {
      const uniqueItems = Array.from(new Set(state.ownedItems));
      const itemRows = uniqueItems.map((itemId) => ({
        user_id: uid,
        item_id: itemId,
        acquired_via: 'synced',
      }));
      const { error: itemErr } = await client
        .from('rpg_owned_items')
        .upsert(itemRows, { onConflict: 'user_id,item_id' });
      if (itemErr) return { ok: false, error: `보유 아이템 저장 오류: ${itemErr.message}` };
    }

    const progressRows = Object.values(state.questProgress).map((p) => ({
      user_id: uid,
      quest_id: p.questId,
      status: p.status,
      draft_code: p.draftCode,
      max_hint_level: p.maxHintLevel,
      manual_review_flag: p.manualReviewFlag,
      attempts: p.attempts,
      wrong_submissions: p.wrongSubmissions,
      first_cleared_at: p.firstClearedAt,
      last_submitted_at: p.lastSubmittedAt,
      updated_at: p.updatedAt,
    }));
    if (progressRows.length > 0) {
      const { error: progErr } = await client
        .from('rpg_quest_progress')
        .upsert(progressRows, { onConflict: 'user_id,quest_id' });
      if (progErr) return { ok: false, error: `진도 저장 오류: ${progErr.message}` };
    }

    const ledgerRows = Object.values(state.rewardLedger).map((r) => ({
      user_id: uid,
      reward_key: r.rewardKey,
      xp_delta: r.xpDelta,
      coin_delta: r.coinDelta,
      granted_at: r.grantedAt,
    }));
    if (ledgerRows.length > 0) {
      const { error: ledgerErr } = await client
        .from('rpg_reward_ledger')
        .upsert(ledgerRows, { onConflict: 'user_id,reward_key' });
      if (ledgerErr) return { ok: false, error: `보상 원장 저장 오류: ${ledgerErr.message}` };
    }

    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

/**
 * Supabase 클라우드 데이터를 로컬 상태와 병합하여 불러오기
 */
export async function pullStateFromCloud(localState: GameState): Promise<{
  ok: boolean;
  mergedState?: GameState;
  error?: string;
}> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'not_configured' };

  const { data: userData } = await client.auth.getUser();
  const user = userData.user;
  if (!user) return { ok: false, error: 'not_signed_in' };

  try {
    const uid = user.id;
    const [profRes, itemsRes, progRes, ledgerRes] = await Promise.all([
      client.from('rpg_profiles').select('*').eq('user_id', uid).maybeSingle(),
      client.from('rpg_owned_items').select('item_id').eq('user_id', uid),
      client.from('rpg_quest_progress').select('*').eq('user_id', uid),
      client.from('rpg_reward_ledger').select('*').eq('user_id', uid),
    ]);

    if (profRes.error) return { ok: false, error: `프로필 조회 오류: ${profRes.error.message}` };
    if (itemsRes.error) return { ok: false, error: `아이템 조회 오류: ${itemsRes.error.message}` };
    if (progRes.error) return { ok: false, error: `진도 조회 오류: ${progRes.error.message}` };
    if (ledgerRes.error) return { ok: false, error: `원장 조회 오류: ${ledgerRes.error.message}` };

    if (!profRes.data) {
      // 클라우드에 아직 데이터가 없으면 로컬 데이터를 초기 업로드
      const initPush = await pushStateToCloud(localState);
      if (!initPush.ok) {
        return { ok: false, error: initPush.error ?? '초기 클라우드 업로드 실패' };
      }
      return { ok: true, mergedState: localState };
    }

    const cloudProfile = profRes.data;
    const cloudOwned = (itemsRes.data ?? []).map((r: { item_id: string }) => r.item_id);
    const mergedOwned = Array.from(new Set([...localState.ownedItems, ...cloudOwned]));

    const mergedProgress: Record<string, QuestProgress> = { ...localState.questProgress };
    for (const row of progRes.data ?? []) {
      const remote: QuestProgress = {
        questId: row.quest_id,
        status: row.status,
        draftCode: row.draft_code ?? '',
        maxHintLevel: row.max_hint_level ?? 0,
        manualReviewFlag: Boolean(row.manual_review_flag),
        attempts: row.attempts ?? 0,
        wrongSubmissions: row.wrong_submissions ?? 0,
        firstClearedAt: row.first_cleared_at ?? null,
        lastSubmittedAt: row.last_submitted_at ?? null,
        updatedAt: row.updated_at ?? new Date().toISOString(),
      };
      const local = mergedProgress[remote.questId];
      if (!local || new Date(remote.updatedAt) >= new Date(local.updatedAt)) {
        mergedProgress[remote.questId] = remote;
      }
    }

    const mergedLedger = { ...localState.rewardLedger };
    for (const row of ledgerRes.data ?? []) {
      mergedLedger[row.reward_key] = {
        rewardKey: row.reward_key,
        xpDelta: row.xp_delta,
        coinDelta: row.coin_delta,
        grantedAt: row.granted_at,
      };
    }

    const isFreshLocal =
      localState.xp === 0 &&
      Object.keys(localState.questProgress).length === 0 &&
      localState.ownedItems.length <= 2;

    const useCloudProfile =
      isFreshLocal ||
      new Date(cloudProfile.updated_at || 0) >= new Date(localState.updatedAt || 0);

    const mergedState: GameState = {
      ...localState,
      adventurerName: useCloudProfile ? cloudProfile.adventurer_name : localState.adventurerName,
      xp: Math.max(localState.xp, cloudProfile.xp ?? 0),
      coins: useCloudProfile ? cloudProfile.coins : localState.coins,
      chests:
        useCloudProfile && cloudProfile.chests
          ? { ...localState.chests, ...cloudProfile.chests }
          : localState.chests,
      equipped: sanitizeEquippedLoadout(
        useCloudProfile
          ? { ...localState.equipped, ...(cloudProfile.equipped ?? {}) }
          : localState.equipped,
        mergedOwned
      ),
      settings: useCloudProfile
        ? { ...localState.settings, ...(cloudProfile.settings ?? {}) }
        : localState.settings,
      ownedItems: mergedOwned,
      questProgress: mergedProgress,
      rewardLedger: mergedLedger,
      updatedAt: useCloudProfile
        ? cloudProfile.updated_at || new Date().toISOString()
        : localState.updatedAt,
    };

    // 로컬에만 있던 신규 아이템·진도가 병합되었으면 클라우드에 즉시 재동기화
    if (
      mergedOwned.length > cloudOwned.length ||
      Object.keys(mergedProgress).length > (progRes.data ?? []).length
    ) {
      const syncPush = await pushStateToCloud(mergedState);
      if (!syncPush.ok) {
        return { ok: false, mergedState, error: syncPush.error ?? '병합 상태 업로드 실패' };
      }
    }

    return { ok: true, mergedState };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}
