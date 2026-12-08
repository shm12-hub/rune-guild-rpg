import {
  AppSettings,
  ChestInventory,
  ChestOpenResult,
  ChestType,
  GameState,
  ItemRarity,
  QuestDefinition,
  QuestProgress,
  QuestStatus,
} from '../types/rpg';
import { CHEST_META, COSMETIC_ITEMS, ITEM_MAP, RARITY_META } from '../data/items';
import { ALL_SECTIONS, QUEST_MAP } from '../data/quests';

export const LOCAL_STORAGE_KEY = 'runeguild_rpg_state_v1';

export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
}

const LEVEL_THRESHOLDS = [
  { level: 1, minXp: 0, title: '수습 모험가' },
  { level: 2, minXp: 80, title: '견습 기록관' },
  { level: 3, minXp: 180, title: '룬 해독가' },
  { level: 4, minXp: 320, title: '문자열 직조사' },
  { level: 5, minXp: 500, title: '조건 분기사' },
  { level: 6, minXp: 720, title: '자료구조 탐험가' },
  { level: 7, minXp: 980, title: '반복문 술사' },
  { level: 8, minXp: 1280, title: '쿼리 분석가' },
  { level: 9, minXp: 1620, title: '조인 설계자' },
  { level: 10, minXp: 2000, title: '데이터 마법사' },
  { level: 11, minXp: 2450, title: '아카이브 현자' },
  { level: 12, minXp: 2950, title: '실전 알고리즘 기사' },
  { level: 13, minXp: 3500, title: '피벗 전술가' },
  { level: 14, minXp: 4100, title: '서브쿼리 마도사' },
  { level: 15, minXp: 4750, title: '스택·그래프 탐구자' },
  { level: 16, minXp: 5450, title: '그리디 전략가' },
  { level: 17, minXp: 6200, title: 'CTE 아키텍트' },
  { level: 18, minXp: 7000, title: '성채 수호 현자' },
  { level: 19, minXp: 7900, title: '그랜드 AX 마스터' },
  { level: 20, minXp: 8900, title: '전설의 PR 아키텍트' },
  { level: 21, minXp: 10000, title: '심연 알고리즘 로드' },
  { level: 22, minXp: 11200, title: '윈도우 쿼리 군주' },
  { level: 23, minXp: 12500, title: '데이터 파이프라인 현자' },
  { level: 24, minXp: 13900, title: '풀스택 성채 사령관' },
  { level: 25, minXp: 15400, title: '멀티랭귀지 대마도사' },
  { level: 26, minXp: 17000, title: '신화급 시스템 설계자' },
  { level: 27, minXp: 18700, title: '성좌 코드 수호자' },
  { level: 28, minXp: 20500, title: '에테르 데이터 황제' },
  { level: 29, minXp: 22500, title: '불멸의 PR 그랜드마스터' },
  { level: 30, minXp: 25000, title: 'PyRPG 절대신' },
  { level: 31, minXp: 27800, title: '알고리즘 성좌 군주' },
  { level: 32, minXp: 30800, title: '데이터 제국 대현자' },
  { level: 33, minXp: 34000, title: '웹 아키텍처 창조자' },
  { level: 34, minXp: 37500, title: 'JVM 불멸의 설계자' },
  { level: 35, minXp: 41200, title: '비동기 시공간 지배자' },
  { level: 36, minXp: 45200, title: '풀스택 신화 군주' },
  { level: 37, minXp: 49500, title: '코드 우주의 현현' },
  { level: 38, minXp: 54000, title: '700관문 정복자' },
  { level: 39, minXp: 59000, title: '초월의 PyRPG 아키텍트' },
  { level: 40, minXp: 65000, title: '영원의 PR 마스터' },
];

export function getLevelInfo(xp: number): LevelInfo {
  let current = LEVEL_THRESHOLDS[0];
  let nextMin = LEVEL_THRESHOLDS[1].minXp;

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i].minXp) {
      current = LEVEL_THRESHOLDS[i];
      nextMin = LEVEL_THRESHOLDS[i + 1]
        ? LEVEL_THRESHOLDS[i + 1].minXp
        : current.minXp + 200;
    }
  }

  const currentLevelXp = xp - current.minXp;
  const span = Math.max(1, nextMin - current.minXp);
  const progressPct = Math.min(100, Math.round((currentLevelXp / span) * 100));

  return {
    level: current.level,
    title: current.title,
    currentLevelXp,
    nextLevelXp: span,
    progressPct,
  };
}

export const QUEST_STATUS_LABELS: Record<QuestStatus, string> = {
  not_started: '학습 전',
  assisted_clear: '도움받아 해결',
  solo_clear: '혼자 해결',
  review_cleared: '재풀이 성공',
  needs_review: '복습 필요',
};

export function createInitialState(): GameState {
  const now = new Date().toISOString();
  const starterOwned = COSMETIC_ITEMS.filter((i) => i.obtainMethod === 'starter').map((i) => i.id);

  return {
    adventurerName: '수습 모험가',
    xp: 0,
    coins: 40, // 첫 상점 구경/동기부여용 기본 소지 코인
    chests: {
      normal: 1, // 신규 모험가 환영 일반 상자 1개 지급!
      mid_boss: 0,
      stage_boss: 0,
    },
    equipped: {
      outfit: 'outfit_tunic',
      headgear: null,
      handProp: null,
      companion: null,
      background: 'bg_forest_camp',
      effect: null,
      appearance: 'silver_crimson',
    },
    ownedItems: starterOwned,
    questProgress: {},
    rewardLedger: {},
    submissions: [],
    settings: {
      soundEnabled: true,
      soundVolume: 0.35,
      reducedMotion: false,
      fontSize: 'md',
      theme: 'guild_dark',
    },
    updatedAt: now,
  };
}

export function sanitizeEquippedLoadout(
  equipped: Partial<GameState['equipped']> | undefined,
  ownedItems: string[]
): GameState['equipped'] {
  const base = createInitialState().equipped;
  const merged = { ...base, ...(equipped ?? {}) };
  const isOwnedValid = (id: string | null | undefined) =>
    Boolean(id && ITEM_MAP[id] && ownedItems.includes(id));

  return {
    outfit: isOwnedValid(merged.outfit) ? merged.outfit : base.outfit,
    headgear: isOwnedValid(merged.headgear) ? merged.headgear : null,
    handProp: isOwnedValid(merged.handProp) ? merged.handProp : null,
    companion: isOwnedValid(merged.companion) ? merged.companion : null,
    background: isOwnedValid(merged.background) ? merged.background : base.background,
    effect: isOwnedValid(merged.effect) ? merged.effect : null,
    appearance: merged.appearance ?? base.appearance,
  };
}

export function loadLocalState(): GameState {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const base = createInitialState();

    // v1.0.0 구버전(def 함수·미학습 메서드 포함) 드래프트가 남아 있으면 새 시작 코드로 부드럽게 교체
    const migratedProgress: Record<string, QuestProgress> = { ...(parsed.questProgress ?? {}) };
    const legacyMarkers = [
      'def make_profile',
      'def parse_scroll',
      'def make_nametag',
      'item = 체력 물약',
      'raw = "  aria_mage  "',
      'level = level + 2',
    ];
    for (const [qid, prog] of Object.entries(migratedProgress)) {
      const q = QUEST_MAP[qid];
      if (!q) continue;
      const draft = prog.draftCode || '';
      const isLegacyJsV53 =
        q.subject === 'javascript' &&
        q.stage === 1 &&
        q.orderInStage <= 20 &&
        /\bfunction\s+[a-zA-Z_$]|\bconst\s+withTax\s*=/.test(draft);
      if (legacyMarkers.some((m) => draft.includes(m)) || isLegacyJsV53) {
        migratedProgress[qid] = { ...prog, draftCode: q.starterCode };
      }
    }

    const baseChests: ChestInventory = {
      normal: parsed.chests?.normal ?? 0,
      mid_boss: parsed.chests?.mid_boss ?? 0,
      stage_boss: parsed.chests?.stage_boss ?? 0,
    };
    const nextLedger = { ...(parsed.rewardLedger ?? {}) };
    const nowIso = new Date().toISOString();

    // 기존에 클리어해 둔 퀘스트에 상자가 아직 미지급된 경우 1회 소급 지급 (멱등 키 사용)
    for (const [qid, prog] of Object.entries(migratedProgress)) {
      const q = QUEST_MAP[qid];
      if (!q || !isQuestCleared(prog.status)) continue;
      const chestKey = `chest_grant:${qid}`;
      if (!nextLedger[chestKey]) {
        const cType: ChestType =
          q.bossTier === 'stage' ? 'stage_boss' : q.bossTier !== 'none' ? 'mid_boss' : 'normal';
        baseChests[cType] += 1;
        nextLedger[chestKey] = { rewardKey: chestKey, xpDelta: 0, coinDelta: 0, grantedAt: nowIso };
      }
    }

    const mergedOwned = Array.from(new Set([...base.ownedItems, ...(parsed.ownedItems ?? [])]));

    return {
      ...base,
      ...parsed,
      chests: baseChests,
      equipped: sanitizeEquippedLoadout(parsed.equipped, mergedOwned),
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
      ownedItems: mergedOwned,
      questProgress: migratedProgress,
      rewardLedger: nextLedger,
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions.slice(0, 120) : [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveLocalState(state: GameState) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 저장 공간 초과 등 예외 시 앱 중단 방지
  }
}

export function getQuestProgress(state: GameState, quest: QuestDefinition): QuestProgress {
  const existing = state.questProgress[quest.id];
  if (existing) return existing;
  return {
    questId: quest.id,
    status: 'not_started',
    draftCode: quest.starterCode,
    maxHintLevel: 0,
    manualReviewFlag: false,
    attempts: 0,
    wrongSubmissions: 0,
    firstClearedAt: null,
    lastSubmittedAt: null,
    updatedAt: state.updatedAt,
  };
}

export function isQuestCleared(status: QuestStatus): boolean {
  return status === 'solo_clear' || status === 'assisted_clear' || status === 'review_cleared';
}

export function isQuestUnlocked(state: GameState, questId: string, freeExplore = false): boolean {
  if (freeExplore) return true;
  const quest = QUEST_MAP[questId];
  if (!quest) return false;
  const sec = ALL_SECTIONS.find((s) => s.id === quest.sectionId);
  if (!sec || !sec.unlockByBossId) return true;
  const bossProg = state.questProgress[sec.unlockByBossId];
  return Boolean(bossProg && isQuestCleared(bossProg.status));
}

export interface SubmissionOutcome {
  nextState: GameState;
  xpEarned: number;
  coinsEarned: number;
  chestEarned: ChestType | null;
  unlockedItems: string[];
  leveledUp: boolean;
  newLevel: number;
  rewardReason: string;
}

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * 퀘스트 제출 처리 — 멱등 보상 원장 + 수집 업적 자동 해금 + 실행오류/오답 분리
 */
export function applyQuestSubmission(
  state: GameState,
  quest: QuestDefinition,
  params: {
    code: string;
    passed: boolean;
    hintLevelUsed: number;
    isVariant: boolean;
    isExecutionError: boolean;
    feedback: string;
  }
): SubmissionOutcome {
  const now = new Date().toISOString();
  const prevLevel = getLevelInfo(state.xp).level;
  const prevProg = getQuestProgress(state, quest);

  const nextLedger = { ...state.rewardLedger };
  const nextChests: ChestInventory = { ...state.chests };
  let xpEarned = 0;
  let coinsEarned = 0;
  let chestEarned: ChestType | null = null;
  const unlockedItems: string[] = [];
  const reasons: string[] = [];

  const grantOnce = (key: string, xp: number, coins: number, reason: string) => {
    if (nextLedger[key]) return;
    nextLedger[key] = { rewardKey: key, xpDelta: xp, coinDelta: coins, grantedAt: now };
    xpEarned += xp;
    coinsEarned += coins;
    reasons.push(reason);
  };

  let nextStatus: QuestStatus = prevProg.status;
  let nextWrong = prevProg.wrongSubmissions;
  let nextFirstCleared = prevProg.firstClearedAt;
  let nextManualReview = prevProg.manualReviewFlag;

  if (params.passed) {
    const usedHelp = params.hintLevelUsed > 0;

    if (!nextFirstCleared) {
      nextFirstCleared = now;
      nextStatus = usedHelp ? 'assisted_clear' : 'solo_clear';
      const xpVal = usedHelp ? Math.round(quest.baseXp * 0.7) : quest.baseXp;
      const coinVal = usedHelp ? Math.round(quest.baseCoins * 0.7) : quest.baseCoins;
      grantOnce(
        `first_clear:${quest.id}`,
        xpVal,
        coinVal,
        usedHelp ? '퀘스트 해결 (도움 사용)' : '퀘스트 최초 해결'
      );

      // 퀘스트 최초 클리어 시 보물 상자 지급 (일반 / 중간·구간 보스 / 최종 보스)
      const chestKey = `chest_grant:${quest.id}`;
      if (!nextLedger[chestKey]) {
        const cType: ChestType =
          quest.bossTier === 'stage'
            ? 'stage_boss'
            : quest.bossTier !== 'none'
            ? 'mid_boss'
            : 'normal';
        nextChests[cType] += 1;
        chestEarned = cType;
        nextLedger[chestKey] = { rewardKey: chestKey, xpDelta: 0, coinDelta: 0, grantedAt: now };
        reasons.push(`${CHEST_META[cType].name} 1개 획득`);
      }
    } else {
      // 이미 클리어한 문제 재도전
      if (prevProg.status === 'assisted_clear' && !usedHelp) {
        nextStatus = 'solo_clear';
        grantOnce(`solo_upgrade:${quest.id}`, 15, 20, '도움 없이 재도전 성취');
      } else if (prevProg.status === 'needs_review' || params.isVariant || prevProg.manualReviewFlag) {
        nextStatus = 'review_cleared';
        nextManualReview = false;
        grantOnce(
          `review:${quest.id}:${todayKey()}`,
          15,
          15,
          params.isVariant ? '변형 복습 퀘스트 해결' : '오답 복습 성공'
        );
      }
    }

    // 보스 전용 드롭 아이템 (최초 1회)
    if (quest.boss && quest.boss.dropItemIds.length > 0) {
      for (const itemId of quest.boss.dropItemIds) {
        if (!state.ownedItems.includes(itemId)) {
          unlockedItems.push(itemId);
        }
      }
      if (unlockedItems.length > 0) {
        reasons.push(`보스 보상 아이템 ${unlockedItems.length}종 획득`);
      }
    }
  } else {
    // 기획안 11장: 단순 실행 오류(문법/오타)는 개별 오답으로 누적하지 않음
    if (!params.isExecutionError) {
      nextWrong += 1;
      if (!isQuestCleared(prevProg.status)) {
        nextStatus = 'needs_review';
      }
    }
  }

  let nextOwned = Array.from(new Set([...state.ownedItems, ...unlockedItems]));

  // 수집 업적 체크: 보유 아이템 5개 이상이면 '가을 낙엽' 자동 해금
  if (nextOwned.length >= 5 && !nextOwned.includes('fx_leaves')) {
    nextOwned = [...nextOwned, 'fx_leaves'];
    unlockedItems.push('fx_leaves');
    reasons.push('수집 업적 달성: 가을 낙엽 효과 해금');
  }

  const nextProg: QuestProgress = {
    ...prevProg,
    status: nextStatus,
    draftCode: params.isVariant ? prevProg.draftCode : params.code,
    maxHintLevel: Math.max(prevProg.maxHintLevel, params.hintLevelUsed),
    manualReviewFlag: nextManualReview,
    attempts: prevProg.attempts + 1,
    wrongSubmissions: nextWrong,
    firstClearedAt: nextFirstCleared,
    lastSubmittedAt: now,
    updatedAt: now,
  };

  const submissionRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    questId: quest.id,
    isVariant: params.isVariant,
    passed: params.passed,
    hintLevelUsed: params.hintLevelUsed,
    code: params.code,
    feedback: params.feedback,
    createdAt: now,
  };

  const nextXp = state.xp + xpEarned;
  const nextCoins = state.coins + coinsEarned;
  const newLevel = getLevelInfo(nextXp).level;

  const nextState: GameState = {
    ...state,
    xp: nextXp,
    coins: nextCoins,
    chests: nextChests,
    ownedItems: nextOwned,
    questProgress: {
      ...state.questProgress,
      [quest.id]: nextProg,
    },
    rewardLedger: nextLedger,
    submissions: [submissionRecord, ...state.submissions].slice(0, 120),
    updatedAt: now,
  };

  return {
    nextState,
    xpEarned,
    coinsEarned,
    chestEarned,
    unlockedItems,
    leveledUp: newLevel > prevLevel,
    newLevel,
    rewardReason:
      reasons.length > 0
        ? reasons.join(' · ')
        : params.passed
        ? '이미 보상을 받은 퀘스트입니다 (연습 완료!)'
        : '',
  };
}

/**
 * 상자 확률 추첨 (일반 / 보스 / 최종 보스 상자)
 * - 등급 추첨 -> 해당 등급 풀에서 미보유 아이템 2배 가중치 추첨
 * - 중복 획득 시 등급별 보너스 코인 자동 환급
 */
export function rollRarityForChest(chestType: ChestType, rng = Math.random): ItemRarity {
  const rates = CHEST_META[chestType].rates;
  const roll = rng() * 100;
  let acc = 0;
  const order: ItemRarity[] = ['legendary', 'unique', 'epic', 'rare', 'common'];
  for (const r of order) {
    acc += rates[r];
    if (roll < acc) return r;
  }
  return 'epic';
}

export function openTreasureChest(
  state: GameState,
  chestType: ChestType
): { ok: boolean; reason?: string; result?: ChestOpenResult; nextState: GameState } {
  if ((state.chests[chestType] ?? 0) <= 0) {
    return { ok: false, reason: '보유 중인 상자가 없습니다.', nextState: state };
  }

  const rarity = rollRarityForChest(chestType);
  const pool = COSMETIC_ITEMS.filter(
    (item) =>
      item.rarity === rarity &&
      item.obtainMethod !== 'starter' &&
      (item.rarity === 'epic' || item.rarity === 'unique' || item.rarity === 'legendary')
  );
  const fallbackPool =
    pool.length > 0
      ? pool
      : COSMETIC_ITEMS.filter(
          (i) => i.rarity === 'epic' || i.rarity === 'unique' || i.rarity === 'legendary'
        );

  // 미보유 아이템에 2배 가중치를 부여해 수집 재미 향상
  const weighted: typeof fallbackPool = [];
  for (const item of fallbackPool) {
    weighted.push(item);
    if (!state.ownedItems.includes(item.id)) {
      weighted.push(item);
    }
  }
  const picked = weighted[Math.floor(Math.random() * weighted.length)];
  const isDuplicate = state.ownedItems.includes(picked.id);
  const refundCoins = isDuplicate ? RARITY_META[picked.rarity].refundCoins : 0;

  let nextOwned = isDuplicate ? state.ownedItems : [...state.ownedItems, picked.id];
  const bonusUnlocked: string[] = [];
  if (nextOwned.length >= 5 && !nextOwned.includes('fx_leaves')) {
    nextOwned = [...nextOwned, 'fx_leaves'];
    bonusUnlocked.push('fx_leaves');
  }

  const nextChests: ChestInventory = {
    ...state.chests,
    [chestType]: Math.max(0, state.chests[chestType] - 1),
  };

  return {
    ok: true,
    result: {
      chestType,
      itemId: picked.id,
      rarity: picked.rarity,
      isDuplicate,
      refundCoins,
      bonusUnlocked,
    },
    nextState: {
      ...state,
      coins: state.coins + refundCoins,
      chests: nextChests,
      ownedItems: nextOwned,
      updatedAt: new Date().toISOString(),
    },
  };
}

/**
 * 상점에서 일반 보물 상자 구매 (에픽·유니크·전설 전용)
 */
export function buyNormalChest(
  state: GameState
): { ok: boolean; reason?: string; nextState: GameState } {
  const price = CHEST_META.normal.shopPrice ?? 110;
  if (state.coins < price) {
    return { ok: false, reason: `코인이 부족합니다. (${price - state.coins}G 더 필요)`, nextState: state };
  }
  return {
    ok: true,
    nextState: {
      ...state,
      coins: state.coins - price,
      chests: { ...state.chests, normal: state.chests.normal + 1 },
      updatedAt: new Date().toISOString(),
    },
  };
}

export function getTotalChestCount(chests: ChestInventory): number {
  return (chests.normal ?? 0) + (chests.mid_boss ?? 0) + (chests.stage_boss ?? 0);
}

/**
 * 원자적 상점 구매 (코인 차감 + 아이템 지급 + 수집 업적 동시 반영)
 */
export function purchaseCosmeticItem(
  state: GameState,
  itemId: string
): { ok: boolean; reason?: string; nextState: GameState; bonusUnlocked?: string[] } {
  const item = ITEM_MAP[itemId];
  if (!item) return { ok: false, reason: '존재하지 않는 아이템입니다.', nextState: state };
  if (item.obtainMethod !== 'shop') {
    return { ok: false, reason: '상점에서 구매할 수 없는 전용 아이템입니다.', nextState: state };
  }
  if (state.ownedItems.includes(itemId)) {
    return { ok: false, reason: '이미 보유 중인 아이템입니다.', nextState: state };
  }
  if (state.coins < item.price) {
    return { ok: false, reason: `코인이 부족합니다. (${item.price - state.coins}G 더 필요)`, nextState: state };
  }

  let nextOwned = [...state.ownedItems, itemId];
  const bonusUnlocked: string[] = [];
  if (nextOwned.length >= 5 && !nextOwned.includes('fx_leaves')) {
    nextOwned = [...nextOwned, 'fx_leaves'];
    bonusUnlocked.push('fx_leaves');
  }

  return {
    ok: true,
    bonusUnlocked,
    nextState: {
      ...state,
      coins: state.coins - item.price,
      ownedItems: nextOwned,
      updatedAt: new Date().toISOString(),
    },
  };
}

export function updateAppSettings(state: GameState, patch: Partial<AppSettings>): GameState {
  return {
    ...state,
    settings: { ...state.settings, ...patch },
    updatedAt: new Date().toISOString(),
  };
}
