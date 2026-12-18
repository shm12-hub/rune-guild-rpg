import { SubjectId } from '../types/rpg';
import {
  COMMISSION_MAP,
  DifficultyTier,
  getCommissionsBySubjectAndTier,
  OFFICIAL_COMMISSIONS,
} from '../data/commissions';

export type ShieldType = 'basic_shield' | 'counter_shield';

export interface CommissionRecord {
  completed: boolean;
  draftCode: string;
  lastPassedCode: string | null;
  firstClearedAt: string | null;
  rewardGranted: boolean;
  attempts: number;
  variantCleared: boolean;
  updatedAt: string | null;
}

export interface GuildCommissionState {
  records: Record<string, CommissionRecord>;
  /** 과목별로 한 번 열린 최고 난이도 (콘텐츠 추가로 이미 열린 난이도를 절대 다시 잠그지 않음!) */
  unlockedTierBySubject: Record<SubjectId, DifficultyTier>;
  /** 마지막으로 진행 중이던 의뢰 ID (이어서 하기) */
  lastActiveCommissionId: string | null;
  /** 대장간 방패 반격 강화 상태 (치장과 완전 분리!) */
  blacksmith: {
    counterShieldUnlocked: boolean;
    equippedShield: ShieldType;
    unlockNoticeSeen: boolean;
  };
  updatedAt: string;
}

export const COMMISSION_STORAGE_KEY = 'pyrpg_commissions_v2';

export function createInitialCommissionState(): GuildCommissionState {
  return {
    records: {},
    unlockedTierBySubject: {
      python: 1,
      sql: 1,
      javascript: 1,
      html: 1,
      data: 1,
      java: 1,
    },
    lastActiveCommissionId: null,
    blacksmith: {
      counterShieldUnlocked: false,
      equippedShield: 'basic_shield',
      unlockNoticeSeen: false,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function loadCommissionState(
  emberGolemMainCleared = false,
  emberWinningSpell: string | null = null
): GuildCommissionState {
  const base = createInitialCommissionState();
  try {
    const raw = window.localStorage.getItem(COMMISSION_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<GuildCommissionState>) : {};
    const merged: GuildCommissionState = {
      ...base,
      ...parsed,
      records: { ...(parsed.records ?? {}) },
      unlockedTierBySubject: {
        ...base.unlockedTierBySubject,
        ...(parsed.unlockedTierBySubject ?? {}),
      },
      blacksmith: {
        ...base.blacksmith,
        ...(parsed.blacksmith ?? {}),
      },
    };

    // 기존 잿불 골렘 본편 격파 기록이 있다면 정식 의뢰 py-ember-golem 완료로 정직하게 승계
    if (emberGolemMainCleared && !merged.records['py-ember-golem']?.completed) {
      merged.records['py-ember-golem'] = {
        completed: true,
        draftCode: emberWinningSpell ?? 'for i in range(1, 7):\n    ignite(i)\n',
        lastPassedCode: emberWinningSpell ?? 'for i in range(1, 7):\n    ignite(i)\n',
        firstClearedAt: new Date().toISOString(),
        rewardGranted: true,
        attempts: 1,
        variantCleared: false,
        updatedAt: new Date().toISOString(),
      };
    }

    return recalculateUnlocks(merged);
  } catch {
    return base;
  }
}

export function saveCommissionState(state: GuildCommissionState) {
  try {
    window.localStorage.setItem(COMMISSION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 스토리지 제한 무시
  }
}

export function getCommissionRecord(
  state: GuildCommissionState,
  commissionId: string
): CommissionRecord {
  const existing = state.records[commissionId];
  if (existing) return existing;
  const def = COMMISSION_MAP[commissionId];
  return {
    completed: false,
    draftCode: def?.starterCode ?? '',
    lastPassedCode: null,
    firstClearedAt: null,
    rewardGranted: false,
    attempts: 0,
    variantCleared: false,
    updatedAt: null,
  };
}

/**
 * 난이도 해금 규칙 계산:
 * - 현재 난이도의 정식 의뢰를 전부 완료하면 같은 과목의 다음 난이도가 열림
 * - 한 번 열린 난이도는 콘텐츠가 추가되어도 절대 다시 잠그지 않음
 */
export function recalculateUnlocks(state: GuildCommissionState): GuildCommissionState {
  const nextUnlocked = { ...state.unlockedTierBySubject };
  const subjects: SubjectId[] = ['python', 'sql', 'javascript', 'html', 'data', 'java'];

  for (const subj of subjects) {
    let maxTier: DifficultyTier = nextUnlocked[subj] ?? 1;
    for (const tier of [1, 2, 3] as DifficultyTier[]) {
      const list = getCommissionsBySubjectAndTier(subj, tier);
      if (list.length > 0 && list.every((c) => Boolean(state.records[c.id]?.completed))) {
        const candidate = (tier + 1) as DifficultyTier;
        if (candidate > maxTier) {
          maxTier = candidate;
        }
      }
    }
    nextUnlocked[subj] = maxTier;
  }

  return {
    ...state,
    unlockedTierBySubject: nextUnlocked,
  };
}

export function isTierUnlocked(
  state: GuildCommissionState,
  subject: SubjectId,
  tier: DifficultyTier
): boolean {
  if (tier === 1) return true;
  return (state.unlockedTierBySubject[subject] ?? 1) >= tier;
}

export function getTierLockReason(
  state: GuildCommissionState,
  subject: SubjectId,
  tier: DifficultyTier
): string | null {
  if (isTierUnlocked(state, subject, tier)) return null;
  const prevTier = (tier - 1) as DifficultyTier;
  const prevTierName = prevTier === 1 ? '입문' : prevTier === 2 ? '초급' : '중급';
  const prevList = getCommissionsBySubjectAndTier(subject, prevTier);
  const doneCount = prevList.filter((c) => Boolean(state.records[c.id]?.completed)).length;
  const remaining = Math.max(0, prevList.length - doneCount);
  if (remaining === 0 && !isTierUnlocked(state, subject, prevTier)) {
    return `${prevTierName} 난이도를 먼저 해금해야 합니다.`;
  }
  return `${prevTierName} 의뢰 ${doneCount}/${prevList.length} 완료 · ${remaining}개 남음`;
}

export function isCommissionUnlocked(
  state: GuildCommissionState,
  commissionId: string
): boolean {
  const def = COMMISSION_MAP[commissionId];
  if (!def) return false;
  return isTierUnlocked(state, def.subject, def.tier);
}

/**
 * 같은 과목 내 다음 추천 의뢰 (반드시 잠금 규칙을 동일하게 준수!)
 */
export function getNextUnlockedCommission(
  state: GuildCommissionState,
  currentId: string
): string | null {
  const cur = COMMISSION_MAP[currentId];
  if (!cur) return null;
  const sameSubject = OFFICIAL_COMMISSIONS.filter((c) => c.subject === cur.subject).sort((a, b) =>
    a.tier !== b.tier ? a.tier - b.tier : a.order - b.order
  );
  const idx = sameSubject.findIndex((c) => c.id === currentId);
  for (let i = idx + 1; i < sameSubject.length; i++) {
    const candidate = sameSubject[i];
    if (isCommissionUnlocked(state, candidate.id)) {
      return candidate.id;
    }
  }
  return null;
}

/**
 * 이어서 하기 후보 의뢰 반환 (잠긴 의뢰는 절대 반환하지 않음)
 */
export function getResumeCommissionId(state: GuildCommissionState): string | null {
  if (state.lastActiveCommissionId && isCommissionUnlocked(state, state.lastActiveCommissionId)) {
    return state.lastActiveCommissionId;
  }
  return null;
}
