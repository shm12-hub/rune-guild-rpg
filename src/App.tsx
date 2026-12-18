import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Map,
  ScrollText,
  User,
  ShoppingBag,
  RotateCcw,
  BarChart3,
  Settings,
  Coins,
  Cloud,
  Gift,
  LogIn,
  Flame,
} from 'lucide-react';
import {
  AppSettings,
  ChestType,
  EquippedLoadout,
  GameState,
  ItemCategory,
  NavTab,
  QuestDefinition,
} from './types/rpg';
import { ALL_QUESTS, QUEST_MAP } from './data/quests';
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
  getCurrentUser,
  isSupabaseConfigured,
  pullStateFromCloud,
  pushStateToCloud,
} from './lib/supabaseSync';
import { PrivateAuthGate } from './components/PrivateAuthGate';
import { ChestModal } from './components/ChestModal';
import { playSfx, SoundEffectType } from './lib/sound';
import { WorldMapScreen } from './screens/WorldMapScreen';
import { BossBattleScreen } from './screens/BossBattleScreen';
import { QuestScreen } from './screens/QuestScreen';
import { CharacterScreen } from './screens/CharacterScreen';
import { ShopScreen } from './screens/ShopScreen';
import { ReviewScreen } from './screens/ReviewScreen';
import { RecordsScreen } from './screens/RecordsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import {
  BossProgressState,
  BossStageId,
  EMBER_GOLEM_STAGES,
  loadBossProgress,
  saveBossProgress,
} from './lib/bossBattleEngine';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: 'worldmap', label: '길드', icon: <Map size={15} /> },
  { id: 'boss', label: '보스전', icon: <Flame size={15} /> },
  { id: 'quest', label: '수련장', icon: <ScrollText size={15} /> },
  { id: 'character', label: '캐릭터', icon: <User size={15} /> },
  { id: 'shop', label: '상점', icon: <ShoppingBag size={15} /> },
  { id: 'review', label: '복습', icon: <RotateCcw size={15} /> },
  { id: 'records', label: '학습 기록', icon: <BarChart3 size={15} /> },
  { id: 'settings', label: '설정', icon: <Settings size={15} /> },
];

export default function App() {
  const [state, setState] = useState<GameState>(() => loadLocalState());
  const [bossProgress, setBossProgress] = useState<BossProgressState>(() => loadBossProgress());
  const [cameFromBossBattle, setCameFromBossBattle] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<NavTab>('worldmap');
  const [activeQuestId, setActiveQuestId] = useState<string>('1-1');
  const [questVariantMode, setQuestVariantMode] = useState<boolean>(false);
  const [freeExplore, setFreeExplore] = useState<boolean>(false);
  const [chestModalOpen, setChestModalOpen] = useState<boolean>(false);
  const [chestModalInitialType, setChestModalInitialType] = useState<ChestType | undefined>(
    undefined
  );
  const [cloudUserEmail, setCloudUserEmail] = useState<string | null>(null);
  const [cloudHydrated, setCloudHydrated] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<string>('로컬 자동 저장 중');
  const syncTimerRef = useRef<number | null>(null);

  // 보스전 진행 상태 로컬 자동 저장 (같은 브라우저에서 이어하기)
  useEffect(() => {
    saveBossProgress(bossProgress);
  }, [bossProgress]);

  // DOM 테마 / 글자 크기 / 모션 설정 반영
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.settings.theme);
    root.setAttribute('data-font-size', state.settings.fontSize);
    root.setAttribute('data-reduced-motion', String(state.settings.reducedMotion));
  }, [state.settings]);

  // 상태 변경 시 로컬 저장 + 클라우드 디바운스 동기화 (초기 복원 완료 후에만 업로드!)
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
    if (!isSupabaseConfigured()) {
      return;
    }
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

  const handleOpenQuest = (questId: string, variantMode = false, fromBoss = false) => {
    setActiveQuestId(questId);
    setQuestVariantMode(variantMode);
    setCameFromBossBattle(fromBoss);
    setActiveTab('quest');
  };

  const handleStartBossBattle = (stageOverride?: BossStageId) => {
    if (stageOverride) {
      setBossProgress((prev) => ({
        ...prev,
        hasStarted: true,
        currentStage: stageOverride,
        codeByStage:
          stageOverride === 'variant' && prev.winningSpell && !prev.variantCleared
            ? { ...prev.codeByStage, variant: prev.winningSpell }
            : prev.codeByStage,
        updatedAt: new Date().toISOString(),
      }));
    }
    setCameFromBossBattle(false);
    setActiveTab('boss');
  };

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
    }
  ): SubmissionOutcome => {
    const outcome = applyQuestSubmission(state, quest, params);
    setState(outcome.nextState);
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
    if (res.ok) {
      setState(res.nextState);
    }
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
    if (res.ok) {
      setState(res.nextState);
    }
    return { ok: res.ok, reason: res.reason, result: res.result };
  };

  const handleBuyNormalChest = () => {
    const res = buyNormalChest(state);
    if (res.ok) {
      setState(res.nextState);
    }
    return { ok: res.ok, reason: res.reason };
  };

  const totalChests = getTotalChestCount(state.chests);
  const levelInfo = getLevelInfo(state.xp);
  const reviewBadgeCount = ALL_QUESTS.filter((q) => {
    const p = state.questProgress[q.id];
    return p && (p.status === 'needs_review' || p.manualReviewFlag || p.status === 'assisted_clear');
  }).length;

  const activeQuest = QUEST_MAP[activeQuestId] ?? ALL_QUESTS[0];

  return (
    <div className="min-h-screen flex flex-col">
      {/* 상단 고정 길드 네비게이션 바 */}
      <header className="sticky top-0 z-30 border-b-2 border-[var(--border-pixel)] bg-[var(--bg-panel)]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* 브랜드 타이틀 */}
          <button
            className="flex items-center gap-2.5 text-left"
            onClick={() => {
              triggerSfx('click');
              setActiveTab('worldmap');
            }}
          >
            <div className="w-8 h-8 rounded bg-[var(--accent-gold)] text-[#1a160f] font-pixel font-bold text-xs flex items-center justify-center border-2 border-[#f3d287]">
              PR
            </div>
            <div>
              <div className="font-pixel text-sm leading-none tracking-wide">PyRPG</div>
              <div className="text-[10px] text-[var(--text-muted)] mt-0.5">PR · Coding RPG</div>
            </div>
          </button>

          {/* 7개 메인 탭 */}
          <nav className="flex items-center gap-1 overflow-x-auto py-0.5" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    triggerSfx('click');
                    setActiveTab(item.id);
                  }}
                  className="px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 shrink-0 border-2 transition-colors"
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

          {/* 우측 미니 상태 (보물 상자 · LV · 코인 · 동기화) */}
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => {
                triggerSfx('click');
                handleOpenChestVault();
              }}
              className="font-pixel px-2.5 py-1 rounded border-2 inline-flex items-center gap-1.5 transition-colors"
              style={{
                borderColor: totalChests > 0 ? 'var(--accent-gold)' : 'var(--border-pixel)',
                backgroundColor: totalChests > 0 ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                color: totalChests > 0 ? 'var(--accent-gold)' : 'var(--text-sub)',
              }}
              title="보물 상자 개봉실 열기"
            >
              <Gift size={13} /> 상자 {totalChests}
            </button>
            <span className="hidden xl:inline-block font-pixel px-2 py-1 rounded bg-[var(--accent-arcane-bg)] text-[var(--accent-arcane)]">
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
                  className="pixel-btn px-2.5 py-1 text-xs inline-flex items-center gap-1"
                  title="로그인하여 PC · iPad 클라우드 동기화 켜기"
                >
                  <LogIn size={13} /> 로그인
                </button>
              )
            )}
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 컨테이너 */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-5">
        {activeTab === 'worldmap' && (
          <WorldMapScreen
            state={state}
            bossProgress={bossProgress}
            freeExplore={freeExplore}
            onToggleFreeExplore={() => setFreeExplore((v) => !v)}
            onSelectQuest={handleOpenQuest}
            onStartBossBattle={handleStartBossBattle}
            onGoCharacter={() => setActiveTab('character')}
            onClickSfx={() => triggerSfx('click')}
          />
        )}

        {activeTab === 'boss' && (
          <BossBattleScreen
            state={state}
            bossProgress={bossProgress}
            onUpdateBossProgress={setBossProgress}
            onBackToGuild={() => setActiveTab('worldmap')}
            onOpenPracticeQuest={(qid) => handleOpenQuest(qid, false, true)}
          />
        )}

        {activeTab === 'quest' && (
          <QuestScreen
            state={state}
            quest={activeQuest}
            freeExplore={freeExplore}
            initialVariantMode={questVariantMode}
            onBackToMap={() => {
              setCameFromBossBattle(false);
              setActiveTab('worldmap');
            }}
            onSelectQuest={(qid, vm) => handleOpenQuest(qid, vm, cameFromBossBattle)}
            onDraftChange={handleDraftChange}
            onHintOpened={handleHintOpened}
            onToggleManualReview={handleToggleManualReview}
            onSubmitResult={handleSubmitQuest}
            onGoCharacter={() => setActiveTab('character')}
            onOpenChestVault={handleOpenChestVault}
            bossReturnBanner={
              cameFromBossBattle
                ? {
                    stageLabel: EMBER_GOLEM_STAGES[bossProgress.currentStage].title,
                    onReturnToBoss: () => {
                      setCameFromBossBattle(false);
                      setActiveTab('boss');
                    },
                  }
                : null
            }
            onPlaySfx={triggerSfx}
          />
        )}

        {activeTab === 'character' && (
          <CharacterScreen
            state={state}
            onSaveLoadout={handleSaveLoadout}
            onUpdateName={(name) =>
              setState((prev) => ({
                ...prev,
                adventurerName: name,
                updatedAt: new Date().toISOString(),
              }))
            }
            onGoShop={() => setActiveTab('shop')}
            onPlaySfx={(t) => triggerSfx(t)}
          />
        )}

        {activeTab === 'shop' && (
          <ShopScreen
            state={state}
            onPurchase={handlePurchase}
            onQuickEquip={handleQuickEquip}
            onOpenChestVault={() => handleOpenChestVault()}
            onPlaySfx={(t) => triggerSfx(t)}
          />
        )}

        {activeTab === 'review' && (
          <ReviewScreen
            state={state}
            onStartQuest={handleOpenQuest}
            onToggleManualReview={handleToggleManualReview}
            onClickSfx={() => triggerSfx('click')}
          />
        )}

        {activeTab === 'records' && (
          <RecordsScreen
            state={state}
            onOpenQuest={(qid) => handleOpenQuest(qid, false)}
            onClickSfx={() => triggerSfx('click')}
          />
        )}

        {activeTab === 'settings' && (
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
