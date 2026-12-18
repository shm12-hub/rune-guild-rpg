import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Map,
  RotateCcw,
  User,
  Settings,
  Coins,
  Cloud,
  Gift,
  LogIn,
} from 'lucide-react';
import {
  AppSettings,
  ChestType,
  EquippedLoadout,
  GameState,
  ItemCategory,
  QuestDefinition,
} from './types/rpg';
import { ALL_QUESTS, QUEST_MAP } from './data/quests';
import { COMMISSION_MAP, CommissionDefinition } from './data/commissions';
import {
  applyQuestSubmission,
  buyNormalChest,
  createInitialState,
  getLevelInfo,
  getQuestProgress,
  getTotalChestCount,
  loadLocalState,
  openTreasureChest,
  purchaseCosmeticItem,
  saveLocalState,
  SubmissionOutcome,
  updateAppSettings,
} from './lib/gameLogic';
import {
  getCommissionRecord,
  GuildCommissionState,
  isCommissionUnlocked,
  loadCommissionState,
  recalculateUnlocks,
  saveCommissionState,
  ShieldType,
} from './lib/commissionState';
import {
  BossProgressState,
  EMBER_GOLEM_STAGES,
  loadBossProgress,
  saveBossProgress,
} from './lib/bossBattleEngine';
import {
  getCurrentUser,
  isSupabaseConfigured,
  pullStateFromCloud,
  pushStateToCloud,
} from './lib/supabaseSync';
import { PrivateAuthGate } from './components/PrivateAuthGate';
import { ChestModal } from './components/ChestModal';
import { playSfx, SoundEffectType } from './lib/sound';
import { GuildScreen } from './screens/GuildScreen';
import { CommissionScreen } from './screens/CommissionScreen';
import { BossBattleScreen } from './screens/BossBattleScreen';
import { QuestScreen } from './screens/QuestScreen';
import { ReviewHubScreen } from './screens/ReviewHubScreen';
import { CharacterHubScreen, CharacterSubTab } from './screens/CharacterHubScreen';
import { SettingsScreen } from './screens/SettingsScreen';

type MainMenu = 'guild' | 'review' | 'character' | 'settings';

const MAIN_NAV_ITEMS: { id: 'guild' | 'review' | 'character'; label: string; icon: React.ReactNode }[] = [
  { id: 'guild', label: '길드', icon: <Map size={15} /> },
  { id: 'review', label: '복습', icon: <RotateCcw size={15} /> },
  { id: 'character', label: '캐릭터', icon: <User size={15} /> },
];

export default function App() {
  const [state, setState] = useState<GameState>(() => loadLocalState());
  const [bossProgress, setBossProgress] = useState<BossProgressState>(() => loadBossProgress());
  const [commissionState, setCommissionState] = useState<GuildCommissionState>(() => {
    const bp = loadBossProgress();
    return loadCommissionState(bp.mainCleared, bp.winningSpell);
  });

  const [mainMenu, setMainMenu] = useState<MainMenu>('guild');
  const [activeCommissionId, setActiveCommissionId] = useState<string | null>(null);
  const [activePracticeQuestId, setActivePracticeQuestId] = useState<string | null>(null);
  const [practiceVariantMode, setPracticeVariantMode] = useState<boolean>(false);
  const [returnToCommissionId, setReturnToCommissionId] = useState<string | null>(null);
  const [characterInitialSubTab, setCharacterInitialSubTab] = useState<CharacterSubTab>('wardrobe');

  const [chestModalOpen, setChestModalOpen] = useState<boolean>(false);
  const [chestModalInitialType, setChestModalInitialType] = useState<ChestType | undefined>(
    undefined
  );
  const [cloudUserEmail, setCloudUserEmail] = useState<string | null>(null);
  const [cloudHydrated, setCloudHydrated] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<string>('로컬 자동 저장 중');
  const syncTimerRef = useRef<number | null>(null);

  // 보스전 · 의뢰판 상태 로컬 자동 저장
  useEffect(() => {
    saveBossProgress(bossProgress);
  }, [bossProgress]);

  useEffect(() => {
    saveCommissionState(commissionState);
  }, [commissionState]);

  // 잿불 골렘 본편 격파 시 정식 의뢰(py-ember-golem) 완료 + 해금 자동 동기화
  useEffect(() => {
    if (!bossProgress.mainCleared) return;
    setCommissionState((prev) => {
      if (prev.records['py-ember-golem']?.completed) return prev;
      const now = new Date().toISOString();
      const next: GuildCommissionState = {
        ...prev,
        records: {
          ...prev.records,
          'py-ember-golem': {
            ...getCommissionRecord(prev, 'py-ember-golem'),
            completed: true,
            draftCode: bossProgress.winningSpell ?? 'for i in range(1, 7):\n    ignite(i)\n',
            lastPassedCode: bossProgress.winningSpell ?? 'for i in range(1, 7):\n    ignite(i)\n',
            firstClearedAt: now,
            rewardGranted: true,
            attempts: Math.max(1, prev.records['py-ember-golem']?.attempts ?? 0),
            variantCleared: bossProgress.variantCleared,
            updatedAt: now,
          },
        },
        updatedAt: now,
      };
      return recalculateUnlocks(next);
    });
  }, [bossProgress.mainCleared, bossProgress.variantCleared, bossProgress.winningSpell]);

  // DOM 테마 / 글자 크기 / 모션 설정 반영
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.settings.theme);
    root.setAttribute('data-font-size', state.settings.fontSize);
    root.setAttribute('data-reduced-motion', String(state.settings.reducedMotion));
  }, [state.settings]);

  // 상태 변경 시 로컬 저장 + 클라우드 디바운스 동기화
  useEffect(() => {
    saveLocalState(state);

    if (cloudUserEmail && cloudHydrated && isSupabaseConfigured()) {
      setCloudSyncStatus('동기화 대기 중...');
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = window.setTimeout(async () => {
        const res = await pushStateToCloud(state);
        setCloudSyncStatus(
          res.ok
            ? `클라우드 저장됨 (${new Date().toLocaleTimeString('ko-KR')})`
            : `동기화 지연: ${res.error}`
        );
      }, 450);
    }
  }, [state, cloudUserEmail, cloudHydrated]);

  const refreshCloudSession = useCallback(async () => {
    if (!isSupabaseConfigured()) return;
    setCloudHydrated(false);
    const user = await getCurrentUser();
    if (user) {
      setCloudSyncStatus('클라우드 데이터 불러오는 중...');
      const pulled = await pullStateFromCloud(loadLocalState());
      setCloudUserEmail(user.email ?? null);
      if (pulled.ok && pulled.mergedState) {
        setState(pulled.mergedState);
        setCloudHydrated(true);
        setCloudSyncStatus('클라우드 동기화 완료');
        setAuthModalOpen(false);
      } else {
        setCloudSyncStatus(`동기화 오류: ${pulled.error}`);
      }
    } else {
      setCloudUserEmail(null);
      setCloudSyncStatus('로컬 자동 저장 중');
    }
  }, []);

  useEffect(() => {
    refreshCloudSession();
  }, [refreshCloudSession]);

  const triggerSfx = useCallback(
    (type: SoundEffectType) => {
      playSfx(type, state.settings.soundEnabled, state.settings.soundVolume);
    },
    [state.settings.soundEnabled, state.settings.soundVolume]
  );

  // 정식 의뢰 열기 (잠금 규칙 일관 적용)
  const handleOpenCommission = (commissionId: string) => {
    if (!isCommissionUnlocked(commissionState, commissionId)) return;
    setCommissionState((prev) => ({
      ...prev,
      lastActiveCommissionId: commissionId,
      updatedAt: new Date().toISOString(),
    }));
    setActiveCommissionId(commissionId);
    setActivePracticeQuestId(null);
    setReturnToCommissionId(null);
    setMainMenu('guild');
  };

  // 복습 / 개념별 연습 문제 열기 (정식 난이도 해금과 분리)
  const handleOpenPracticeQuest = (
    questId: string,
    variantMode = false,
    fromCommissionId: string | null = null
  ) => {
    setActivePracticeQuestId(questId);
    setPracticeVariantMode(variantMode);
    setReturnToCommissionId(fromCommissionId);
    setMainMenu('review');
  };

  const handleCommissionDraftChange = (commissionId: string, draftCode: string) => {
    setCommissionState((prev) => {
      const rec = getCommissionRecord(prev, commissionId);
      return {
        ...prev,
        lastActiveCommissionId: commissionId,
        records: {
          ...prev.records,
          [commissionId]: {
            ...rec,
            draftCode,
            updatedAt: new Date().toISOString(),
          },
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleCompleteCommission = (
    commission: CommissionDefinition,
    code: string,
    isVariant: boolean
  ) => {
    const prevRec = getCommissionRecord(commissionState, commission.id);
    const prevUnlockedTier = commissionState.unlockedTierBySubject[commission.subject] ?? 1;
    const prevAnyCompleted = Object.values(commissionState.records).some((r) => r.completed);
    const firstReward = !prevRec.rewardGranted;
    const now = new Date().toISOString();

    const updated = recalculateUnlocks({
      ...commissionState,
      lastActiveCommissionId: commission.id,
      records: {
        ...commissionState.records,
        [commission.id]: {
          ...prevRec,
          completed: true,
          draftCode: code,
          lastPassedCode: code,
          firstClearedAt: prevRec.firstClearedAt ?? now,
          rewardGranted: true,
          attempts: prevRec.attempts + 1,
          variantCleared: prevRec.variantCleared || isVariant,
          updatedAt: now,
        },
      },
      blacksmith: {
        ...commissionState.blacksmith,
        unlockNoticeSeen: prevAnyCompleted ? commissionState.blacksmith.unlockNoticeSeen : true,
      },
      updatedAt: now,
    });

    setCommissionState(updated);

    if (firstReward) {
      setState((prev) => ({
        ...prev,
        xp: prev.xp + commission.rewardXp,
        coins: prev.coins + commission.rewardCoins,
        updatedAt: now,
      }));
    }

    const newUnlockedTier = updated.unlockedTierBySubject[commission.subject] ?? 1;
    return {
      firstReward,
      unlockedNextTier: newUnlockedTier > prevUnlockedTier ? newUnlockedTier : null,
      blacksmithNewlyOpened: !prevAnyCompleted && !commissionState.blacksmith.counterShieldUnlocked,
    };
  };

  // 기존 720문제 드래프트/힌트/제출 핸들러 (개념별 연습 · 복습 · linked_quest 의뢰 공용)
  const handleDraftChange = (questId: string, draftCode: string) => {
    const quest = QUEST_MAP[questId];
    if (!quest) return;
    setState((prev) => {
      const prog = getQuestProgress(prev, quest);
      return {
        ...prev,
        questProgress: {
          ...prev.questProgress,
          [questId]: {
            ...prog,
            draftCode,
            updatedAt: new Date().toISOString(),
          },
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleHintOpened = (questId: string, level: number) => {
    const quest = QUEST_MAP[questId];
    if (!quest) return;
    setState((prev) => {
      const prog = getQuestProgress(prev, quest);
      if (level <= prog.maxHintLevel) return prev;
      return {
        ...prev,
        questProgress: {
          ...prev.questProgress,
          [questId]: {
            ...prog,
            maxHintLevel: level,
            updatedAt: new Date().toISOString(),
          },
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleToggleManualReview = (questId: string) => {
    const quest = QUEST_MAP[questId];
    if (!quest) return;
    setState((prev) => {
      const prog = getQuestProgress(prev, quest);
      return {
        ...prev,
        questProgress: {
          ...prev.questProgress,
          [questId]: {
            ...prog,
            manualReviewFlag: !prog.manualReviewFlag,
            updatedAt: new Date().toISOString(),
          },
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleSubmitQuest = (
    quest: QuestDefinition,
    params: {
      code: string;
      passed: boolean;
      hintLevelUsed: number;
      isVariant: boolean;
      isExecutionError: boolean;
      feedback: string;
    },
    linkedCommission?: CommissionDefinition | null
  ): SubmissionOutcome => {
    const outcome = applyQuestSubmission(state, quest, params);
    setState(outcome.nextState);
    if (params.passed && linkedCommission) {
      handleCompleteCommission(linkedCommission, params.code, params.isVariant);
    }
    return outcome;
  };

  const handleSaveLoadout = (loadout: EquippedLoadout) => {
    setState((prev) => ({
      ...prev,
      equipped: loadout,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleQuickEquip = (category: ItemCategory, itemId: string) => {
    setState((prev) => ({
      ...prev,
      equipped: { ...prev.equipped, [category]: itemId },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handlePurchase = (itemId: string) => {
    const res = purchaseCosmeticItem(state, itemId);
    if (res.ok) setState(res.nextState);
    return { ok: res.ok, reason: res.reason, bonusUnlocked: res.bonusUnlocked };
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    setState((prev) => updateAppSettings(prev, patch));
  };

  const handleOpenChestVault = (chestType?: ChestType) => {
    setChestModalInitialType(chestType);
    setChestModalOpen(true);
  };

  const handleOpenChest = (chestType: ChestType) => {
    const res = openTreasureChest(state, chestType);
    if (res.ok) setState(res.nextState);
    return { ok: res.ok, reason: res.reason, result: res.result };
  };

  const handleBuyNormalChest = () => {
    const res = buyNormalChest(state);
    if (res.ok) setState(res.nextState);
    return { ok: res.ok, reason: res.reason };
  };

  const handleUnlockCounterShield = () => {
    setCommissionState((prev) => ({
      ...prev,
      blacksmith: {
        ...prev.blacksmith,
        counterShieldUnlocked: true,
        equippedShield: 'counter_shield',
        unlockNoticeSeen: true,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleEquipShield = (shield: ShieldType) => {
    setCommissionState((prev) => ({
      ...prev,
      blacksmith: {
        ...prev.blacksmith,
        equippedShield: shield,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const totalChests = getTotalChestCount(state.chests);
  const levelInfo = getLevelInfo(state.xp);
  const reviewBadgeCount = ALL_QUESTS.filter((q) => {
    const p = state.questProgress[q.id];
    return p && (p.status === 'needs_review' || p.manualReviewFlag || p.status === 'assisted_clear');
  }).length;

  const activeCommission = activeCommissionId ? COMMISSION_MAP[activeCommissionId] ?? null : null;
  const linkedQuest =
    activeCommission?.kind === 'linked_quest' && activeCommission.linkedQuestId
      ? QUEST_MAP[activeCommission.linkedQuestId] ?? null
      : null;
  const practiceQuest = activePracticeQuestId
    ? QUEST_MAP[activePracticeQuestId] ?? ALL_QUESTS[0]
    : null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* 상단 고정 네비게이션: 메인 메뉴 3개(길드 · 복습 · 캐릭터) + 우측 설정 톱니 */}
      <header className="sticky top-0 z-30 border-b-2 border-[var(--border-pixel)] bg-[var(--bg-panel)]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* 브랜드 타이틀 */}
          <button
            className="flex items-center gap-2.5 text-left"
            onClick={() => {
              triggerSfx('click');
              setActiveCommissionId(null);
              setActivePracticeQuestId(null);
              setMainMenu('guild');
            }}
          >
            <div className="w-8 h-8 rounded bg-[var(--accent-gold)] text-[#1a160f] font-pixel font-bold text-xs flex items-center justify-center border-2 border-[#f3d287]">
              PR
            </div>
            <div>
              <div className="font-pixel text-sm leading-none tracking-wide">PyRPG</div>
              <div className="text-[10px] text-[var(--text-muted)] mt-0.5">Coding RPG</div>
            </div>
          </button>

          {/* 3개 핵심 메인 메뉴: 길드 · 복습 · 캐릭터 */}
          <nav className="flex items-center gap-1.5" aria-label="주요 메뉴">
            {MAIN_NAV_ITEMS.map((item) => {
              const active = mainMenu === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    triggerSfx('click');
                    if (item.id === 'guild') {
                      setActiveCommissionId(null);
                    }
                    if (item.id === 'review') {
                      setActivePracticeQuestId(null);
                    }
                    if (item.id === 'character') {
                      setCharacterInitialSubTab('wardrobe');
                    }
                    setMainMenu(item.id);
                  }}
                  className="px-3.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 shrink-0 border-2 transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent-gold)' : 'transparent',
                    backgroundColor: active ? 'var(--accent-gold-bg)' : 'transparent',
                    color: active ? 'var(--accent-gold)' : 'var(--text-sub)',
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.id === 'review' && reviewBadgeCount > 0 && (
                    <span className="font-pixel text-[10px] px-1 rounded bg-[var(--accent-crimson)] text-[#1a0d0d]">
                      {reviewBadgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* 우측 미니 상태 + 설정 톱니바퀴 */}
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => {
                triggerSfx('click');
                handleOpenChestVault();
              }}
              className="hidden sm:inline-flex font-pixel px-2 py-1 rounded border border-[var(--border-pixel)] bg-[var(--bg-card)] text-[var(--text-sub)] items-center gap-1 hover:border-[var(--accent-gold)]"
              title="보물 상자 개봉실 열기"
            >
              <Gift size={13} /> {totalChests}
            </button>
            <span className="hidden lg:inline-block font-pixel px-2 py-1 rounded bg-[var(--accent-arcane-bg)] text-[var(--accent-arcane)]">
              LV.{levelInfo.level}
            </span>
            <span className="hidden sm:inline-flex font-pixel px-2 py-1 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] items-center gap-1">
              <Coins size={13} /> {state.coins}G
            </span>
            {cloudUserEmail ? (
              <span
                className="hidden xl:inline-flex text-[11px] text-[var(--accent-emerald)] items-center gap-1"
                title={cloudSyncStatus}
              >
                <Cloud size={13} /> 동기화
              </span>
            ) : (
              isSupabaseConfigured() && (
                <button
                  onClick={() => {
                    triggerSfx('click');
                    setAuthModalOpen(true);
                  }}
                  className="pixel-btn px-2 py-1 text-xs inline-flex items-center gap-1"
                  title="로그인하여 클라우드 동기화 켜기"
                >
                  <LogIn size={13} /> <span className="hidden sm:inline">로그인</span>
                </button>
              )
            )}
            <button
              onClick={() => {
                triggerSfx('click');
                setMainMenu((cur) => (cur === 'settings' ? 'guild' : 'settings'));
              }}
              className="p-1.5 rounded border-2 transition-colors"
              style={{
                borderColor: mainMenu === 'settings' ? 'var(--accent-gold)' : 'var(--border-pixel)',
                backgroundColor:
                  mainMenu === 'settings' ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                color: mainMenu === 'settings' ? 'var(--accent-gold)' : 'var(--text-sub)',
              }}
              title="설정"
              aria-label="설정"
            >
              <Settings size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-5">
        {/* 1. 길드 (의뢰판 -> 의뢰 실행) */}
        {mainMenu === 'guild' && !activeCommission && (
          <GuildScreen
            commissionState={commissionState}
            onOpenCommission={handleOpenCommission}
            onClickSfx={() => triggerSfx('click')}
          />
        )}

        {mainMenu === 'guild' && activeCommission?.kind === 'py_ember_golem' && (
          <BossBattleScreen
            state={state}
            bossProgress={bossProgress}
            onUpdateBossProgress={setBossProgress}
            onBackToGuild={() => setActiveCommissionId(null)}
            onOpenPracticeQuest={(qid) => handleOpenPracticeQuest(qid, false, 'py-ember-golem')}
          />
        )}

        {mainMenu === 'guild' && activeCommission && activeCommission.kind === 'linked_quest' && linkedQuest && (
          <QuestScreen
            state={state}
            quest={linkedQuest}
            freeExplore={true}
            initialVariantMode={false}
            hideMonsterArena={!activeCommission.isCombat}
            hideChestPrompt={true}
            backButtonLabel="길드로"
            onBackToMap={() => setActiveCommissionId(null)}
            onSelectQuest={(qid, vm) => handleOpenPracticeQuest(qid, vm, activeCommission.id)}
            onDraftChange={handleDraftChange}
            onHintOpened={handleHintOpened}
            onToggleManualReview={handleToggleManualReview}
            onSubmitResult={(q, p) => handleSubmitQuest(q, p, activeCommission)}
            onGoCharacter={() => {
              setCharacterInitialSubTab('wardrobe');
              setMainMenu('character');
            }}
            onOpenChestVault={handleOpenChestVault}
            onPlaySfx={triggerSfx}
          />
        )}

        {mainMenu === 'guild' &&
          activeCommission &&
          activeCommission.kind !== 'py_ember_golem' &&
          activeCommission.kind !== 'linked_quest' && (
            <CommissionScreen
              commission={activeCommission}
              record={getCommissionRecord(commissionState, activeCommission.id)}
              commissionState={commissionState}
              gameState={state}
              onDraftChange={handleCommissionDraftChange}
              onCompleteCommission={handleCompleteCommission}
              onBackToGuild={() => setActiveCommissionId(null)}
              onOpenCommission={handleOpenCommission}
              onOpenReferenceQuest={(qid) =>
                handleOpenPracticeQuest(qid, false, activeCommission.id)
              }
              onGoBlacksmith={() => {
                setCharacterInitialSubTab('blacksmith');
                setMainMenu('character');
              }}
              onPlaySfx={triggerSfx}
            />
          )}

        {/* 2. 복습 (오답·저장 코드 복습 / 개념별 연습 720문제 / 학습 기록) */}
        {mainMenu === 'review' && !practiceQuest && (
          <ReviewHubScreen
            state={state}
            commissionState={commissionState}
            bossProgress={bossProgress}
            onOpenCommission={handleOpenCommission}
            onStartPracticeQuest={(qid, vm) => handleOpenPracticeQuest(qid, Boolean(vm), null)}
            onToggleManualReview={handleToggleManualReview}
            onGoCharacter={() => {
              setCharacterInitialSubTab('wardrobe');
              setMainMenu('character');
            }}
            onClickSfx={() => triggerSfx('click')}
          />
        )}

        {mainMenu === 'review' && practiceQuest && (
          <QuestScreen
            state={state}
            quest={practiceQuest}
            freeExplore={true}
            initialVariantMode={practiceVariantMode}
            hideMonsterArena={true}
            hideChestPrompt={true}
            backButtonLabel="복습 목록"
            onBackToMap={() => {
              setActivePracticeQuestId(null);
              setReturnToCommissionId(null);
            }}
            onSelectQuest={(qid, vm) =>
              handleOpenPracticeQuest(qid, Boolean(vm), returnToCommissionId)
            }
            onDraftChange={handleDraftChange}
            onHintOpened={handleHintOpened}
            onToggleManualReview={handleToggleManualReview}
            onSubmitResult={(q, p) => handleSubmitQuest(q, p, null)}
            onGoCharacter={() => {
              setCharacterInitialSubTab('wardrobe');
              setMainMenu('character');
            }}
            onOpenChestVault={handleOpenChestVault}
            bossReturnBanner={
              returnToCommissionId
                ? {
                    stageLabel:
                      returnToCommissionId === 'py-ember-golem'
                        ? EMBER_GOLEM_STAGES[bossProgress.currentStage].title
                        : COMMISSION_MAP[returnToCommissionId]?.title ?? '진행 중 의뢰',
                    onReturnToBoss: () => {
                      const target = returnToCommissionId;
                      setActivePracticeQuestId(null);
                      setReturnToCommissionId(null);
                      handleOpenCommission(target);
                    },
                  }
                : null
            }
            onPlaySfx={triggerSfx}
          />
        )}

        {/* 3. 캐릭터 (장비·치장 / 대장간 / 치장 상점 / 보물 상자) */}
        {mainMenu === 'character' && (
          <CharacterHubScreen
            state={state}
            commissionState={commissionState}
            initialSubTab={characterInitialSubTab}
            onSaveLoadout={handleSaveLoadout}
            onUpdateName={(name) =>
              setState((prev) => ({
                ...prev,
                adventurerName: name,
                updatedAt: new Date().toISOString(),
              }))
            }
            onPurchase={handlePurchase}
            onQuickEquip={handleQuickEquip}
            onOpenChestVault={() => handleOpenChestVault()}
            onUnlockCounterShield={handleUnlockCounterShield}
            onEquipShield={handleEquipShield}
            onGoPatrolCommission={() => handleOpenCommission('py-patrol')}
            onPlaySfx={triggerSfx}
          />
        )}

        {/* 4. 설정 (상단 톱니바퀴) */}
        {mainMenu === 'settings' && (
          <SettingsScreen
            state={state}
            cloudUserEmail={cloudUserEmail}
            cloudSyncStatus={cloudSyncStatus}
            onUpdateSettings={handleUpdateSettings}
            onImportState={(next) => setState(next)}
            onResetAll={() => setState(createInitialState())}
            onSyncNow={async () => {
              const res = await pushStateToCloud(state);
              setCloudSyncStatus(res.ok ? '수동 동기화 완료' : `오류: ${res.error}`);
            }}
            onAuthChanged={refreshCloudSession}
            onTestSound={() => triggerSfx('levelup')}
          />
        )}
      </main>

      {chestModalOpen && (
        <ChestModal
          state={state}
          initialChestType={chestModalInitialType}
          onClose={() => setChestModalOpen(false)}
          onOpenChest={handleOpenChest}
          onBuyNormalChest={handleBuyNormalChest}
          onQuickEquip={handleQuickEquip}
          onPlaySfx={triggerSfx}
        />
      )}

      {authModalOpen && isSupabaseConfigured() && !cloudUserEmail && (
        <PrivateAuthGate
          onAuthenticated={refreshCloudSession}
          onContinueAsGuest={() => setAuthModalOpen(false)}
        />
      )}
    </div>
  );
}
