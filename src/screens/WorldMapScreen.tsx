import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Play,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Flame,
  Swords,
} from 'lucide-react';
import { GameState, QuestDefinition, StageNumber, SubjectId } from '../types/rpg';
import {
  BossProgressState,
  BossStageId,
  getResumeStageLabel,
} from '../lib/bossBattleEngine';
import {
  ALL_QUESTS,
  CURRICULUM_VERSION,
  PYTHON_ALL_QUESTS,
  STAGE_METADATA,
  SUBJECT_METADATA,
  SUBJECT_QUEST_LISTS,
  SUBJECT_SECTIONS_MAP,
} from '../data/quests';
import { ITEM_MAP } from '../data/items';
import {
  getLevelInfo,
  getQuestProgress,
  isQuestCleared,
  isQuestUnlocked,
  QUEST_STATUS_LABELS,
} from '../lib/gameLogic';
import { PixelAvatar } from '../components/PixelAvatar';
import { PixelBoss } from '../components/PixelBoss';

interface WorldMapScreenProps {
  state: GameState;
  bossProgress: BossProgressState;
  freeExplore: boolean;
  hideBossHero?: boolean;
  onToggleFreeExplore: () => void;
  onSelectQuest: (questId: string, variantMode?: boolean) => void;
  onStartBossBattle: (stageOverride?: BossStageId) => void;
  onGoCharacter: () => void;
  onClickSfx: () => void;
}

const TYPE_BADGE: Record<QuestDefinition['type'], string> = {
  predict: '결과 예측',
  cloze: '빈칸 채우기',
  fix: '코드 수정',
  write: '직접 작성',
  boss: '보스 과제',
};

export const WorldMapScreen: React.FC<WorldMapScreenProps> = ({
  state,
  bossProgress,
  freeExplore,
  hideBossHero = false,
  onToggleFreeExplore,
  onSelectQuest,
  onStartBossBattle,
  onGoCharacter,
  onClickSfx,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('python');
  const [selectedStage, setSelectedStage] = useState<StageNumber>(1);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    'py-1-vars': true,
    'py-1-strings': true,
    'py-2-str': true,
    'py-3-stack': true,
    'py-4-stack': true,
    'sql-1-select': true,
    'sql-2-where': true,
    'sql-3-pivot': true,
    'sql-4-corr': true,
    'data-1-np-base': true,
    'data-2-pd-base': true,
    'data-3-viz': true,
    'data-4-linalg': true,
    'html-1-basic': true,
    'html-2-form': true,
    'html-3-flex': true,
    'html-4-cssfn': true,
    'java-1-base': true,
    'java-2-mtd': true,
    'java-3-adv': true,
    'java-4-func': true,
    'js-1-base': true,
    'js-2-hof': true,
    'js-3-algo': true,
    'js-4-deep': true,
  });

  const levelInfo = getLevelInfo(state.xp);
  const subjectAllQuests = SUBJECT_QUEST_LISTS[selectedSubject] ?? [];
  const stageQuests = subjectAllQuests.filter((q) => q.stage === selectedStage);

  const totalClearedAll = ALL_QUESTS.filter((q) => {
    const p = state.questProgress[q.id];
    return p && isQuestCleared(p.status);
  }).length;
  const totalRemainingAll = ALL_QUESTS.length - totalClearedAll;

  const subjectCleared = subjectAllQuests.filter((q) => {
    const p = state.questProgress[q.id];
    return p && isQuestCleared(p.status);
  }).length;
  const subjectRemaining = subjectAllQuests.length - subjectCleared;

  const stageCleared = stageQuests.filter((q) => {
    const p = state.questProgress[q.id];
    return p && isQuestCleared(p.status);
  }).length;
  const stageRemaining = stageQuests.length - stageCleared;

  const nextRecommended =
    stageQuests.find((q) => {
      const p = state.questProgress[q.id];
      return isQuestUnlocked(state, q.id, freeExplore) && (!p || !isQuestCleared(p.status));
    }) ||
    stageQuests[0] ||
    subjectAllQuests[0] ||
    PYTHON_ALL_QUESTS[0];

  const activeSections = (SUBJECT_SECTIONS_MAP[selectedSubject] ?? []).filter(
    (s) => s.stage === selectedStage
  );

  const handleSelectSubject = (subjId: SubjectId) => {
    onClickSfx();
    setSelectedSubject(subjId);
    const hasCurrentStage = (SUBJECT_QUEST_LISTS[subjId] ?? []).some(
      (q) => q.stage === selectedStage
    );
    if (!hasCurrentStage) {
      setSelectedStage(1);
    }
  };

  const toggleSection = (secId: string) => {
    onClickSfx();
    setExpandedSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const renderQuestNode = (quest: QuestDefinition) => {
    const prog = getQuestProgress(state, quest);
    const unlocked = isQuestUnlocked(state, quest.id, freeExplore);
    const cleared = isQuestCleared(prog.status);
    const isNext = nextRecommended.id === quest.id;

    let borderColor = 'var(--border-subtle)';
    let badgeColor = 'var(--text-muted)';
    let bgTint = 'var(--bg-card)';

    if (!unlocked) {
      borderColor = 'var(--border-subtle)';
    } else if (quest.bossTier !== 'none') {
      borderColor = cleared ? 'var(--accent-emerald)' : 'var(--accent-crimson)';
      bgTint = cleared ? 'var(--accent-emerald-bg)' : 'var(--accent-crimson-bg)';
    } else if (isNext) {
      borderColor = 'var(--accent-gold)';
      bgTint = 'var(--accent-gold-bg)';
    } else if (prog.status === 'needs_review') {
      borderColor = 'var(--accent-crimson)';
    } else if (cleared) {
      borderColor = 'var(--accent-emerald)';
    }

    if (prog.status === 'solo_clear' || prog.status === 'review_cleared') {
      badgeColor = 'var(--accent-emerald)';
    } else if (prog.status === 'assisted_clear') {
      badgeColor = 'var(--accent-arcane)';
    } else if (prog.status === 'needs_review') {
      badgeColor = 'var(--accent-crimson)';
    } else if (isNext) {
      badgeColor = 'var(--accent-gold)';
    }

    return (
      <button
        key={quest.id}
        disabled={!unlocked}
        onClick={() => {
          onClickSfx();
          onSelectQuest(quest.id, false);
        }}
        className="w-full text-left rounded p-3.5 transition-colors flex items-center gap-3.5 disabled:opacity-45 disabled:cursor-not-allowed"
        style={{
          backgroundColor: bgTint,
          border: `2px solid ${borderColor}`,
        }}
      >
        {quest.boss ? (
          <div className="shrink-0 flex flex-col items-center justify-center rounded px-1.5 py-1 bg-[#14171e] border border-[#465068]">
            <PixelBoss
              bossId={quest.boss.id}
              size={54}
              defeated={cleared}
              animate={!state.settings.reducedMotion}
            />
          </div>
        ) : (
          <div
            className="shrink-0 w-12 h-12 rounded flex flex-col items-center justify-center font-pixel text-xs border-2"
            style={{
              borderColor: borderColor,
              backgroundColor: 'var(--bg-panel)',
              color: isNext ? 'var(--accent-gold)' : 'var(--text-main)',
            }}
          >
            {unlocked ? quest.id : <Lock size={15} />}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            {quest.boss && (
              <span
                className="font-pixel text-[11px] px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--accent-crimson)', color: '#1a0f0f' }}
              >
                {quest.bossTier === 'stage'
                  ? '스테이지 보스'
                  : quest.bossTier === 'mid'
                  ? '중간 보스'
                  : '구간 보스'}{' '}
                {quest.id}
              </span>
            )}
            <span className="text-xs px-1.5 py-0.5 rounded bg-black/20 text-[var(--text-sub)]">
              {TYPE_BADGE[quest.type]}
            </span>
            <span className="text-xs text-[var(--text-muted)] truncate">{quest.conceptTag}</span>
            {isNext && unlocked && (
              <span
                className="font-pixel text-[11px] px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--accent-gold)', color: '#1b1710' }}
              >
                진행 가능
              </span>
            )}
          </div>

          <div className="font-semibold text-[var(--text-main)] truncate">{quest.title}</div>

          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--text-sub)]">
            <span style={{ color: badgeColor }} className="inline-flex items-center gap-1 font-medium">
              {prog.status === 'solo_clear' || prog.status === 'review_cleared' ? (
                <CheckCircle2 size={13} />
              ) : prog.status === 'assisted_clear' ? (
                <HelpCircle size={13} />
              ) : prog.status === 'needs_review' ? (
                <RotateCcw size={13} />
              ) : null}
              {QUEST_STATUS_LABELS[prog.status]}
            </span>
            <span>+{quest.baseXp} XP</span>
            <span style={{ color: 'var(--accent-gold)' }}>+{quest.baseCoins}G</span>
            {quest.boss && quest.boss.dropItemIds.length > 0 && (
              <span style={{ color: 'var(--accent-arcane)' }}>
                전용 보상: {quest.boss.dropItemIds.map((id) => ITEM_MAP[id]?.name).join(', ')}
              </span>
            )}
          </div>
        </div>

        <div className="shrink-0 text-xs font-pixel text-[var(--text-sub)]">
          {unlocked ? (cleared ? '재도전' : '입장') : '잠김'}
        </div>
      </button>
    );
  };

  const hasMidBossProgress = bossProgress.hasStarted && !bossProgress.mainCleared;
  const resumeLabel = getResumeStageLabel(bossProgress);

  return (
    <div className="space-y-5">
      {/* 보스전 전면 진입 카드 (개념별 연습 모드에서는 숨김) */}
      {!hideBossHero && (
      <div
        className="pixel-panel p-4 md:p-5 border-2 overflow-hidden relative"
        style={{
          borderColor: bossProgress.mainCleared ? 'var(--accent-emerald)' : '#d97a36',
          background:
            'radial-gradient(circle at 85% 35%, rgba(255, 134, 46, 0.16), rgba(22, 26, 36, 0.96) 68%)',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-pixel text-[11px] px-2 py-0.5 rounded inline-flex items-center gap-1"
                style={{
                  backgroundColor: bossProgress.mainCleared
                    ? 'var(--accent-emerald-bg)'
                    : 'rgba(217, 122, 54, 0.2)',
                  color: bossProgress.mainCleared ? 'var(--accent-emerald)' : '#ffae63',
                  border: `1px solid ${bossProgress.mainCleared ? 'var(--accent-emerald)' : '#b5632a'}`,
                }}
              >
                <Flame size={12} />
                {bossProgress.mainCleared
                  ? '잿불 골렘 격파 완료'
                  : hasMidBossProgress
                  ? '진행 중인 보스전'
                  : '길드 첫 보스전'}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                코드 한 줄이 전장을 바꾸는 턴제 퍼즐 보스전
              </span>
            </div>

            <h1 className="text-lg md:text-xl font-bold text-[var(--text-main)] leading-snug">
              {bossProgress.mainCleared
                ? '잿불 골렘을 쓰러뜨렸어요! 이번엔 변형 방(2 · 4 · 6번)에 도전해 볼까요?'
                : hasMidBossProgress
                ? `잿불 골렘 · ${resumeLabel}`
                : '길드 앞마당을 막은 잿불 골렘이 나타났어요!'}
            </h1>

            <p className="text-xs sm:text-sm text-[var(--text-sub)] leading-relaxed">
              {bossProgress.mainCleared
                ? bossProgress.variantCleanCleared
                  ? '변형 방까지 연결된 세 개만 정확히 켜서 완벽히 해제했어요! 내 주문을 다시 다듬어 볼 수 있어요.'
                  : '저장된 내 주문을 그대로 들고 가서, 방어막에 연결된 2 · 4 · 6번 횃불만 골라 켜보세요.'
                : hasMidBossProgress
                ? '지난 주문서와 페이즈가 그대로 남아 있어요. 목숨이나 보상 차감 없이 바로 이어서 고칠 수 있어요.'
                : '설명 대신 바로 전장으로 들어가 빛줄기로 연결된 횃불을 켜고 방어막을 깨뜨려 보세요.'}
            </p>

            {bossProgress.mainCleared && bossProgress.winningSpell && (
              <div className="inline-flex items-center gap-2 rounded bg-black/30 border border-white/10 px-2.5 py-1 text-[11px] text-[var(--text-sub)]">
                <span className="font-pixel text-[var(--accent-gold)]">내 주문</span>
                <code className="font-mono text-[#ebeef5] truncate max-w-[260px] sm:max-w-[380px]">
                  {bossProgress.winningSpell.trim().replace(/\n+/g, ' ↵ ')}
                </code>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2 shrink-0">
            {bossProgress.mainCleared ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClickSfx();
                    onStartBossBattle('variant');
                  }}
                  className="pixel-btn pixel-btn-primary px-5 py-3 text-sm font-bold inline-flex items-center justify-center gap-2"
                >
                  <Swords size={16} /> 변형 방 도전 (2 · 4 · 6번)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClickSfx();
                    onStartBossBattle('phase1');
                  }}
                  className="pixel-btn px-4 py-2 text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <RotateCcw size={13} /> 잿불 골렘 처음부터 다시 도전
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClickSfx();
                  onStartBossBattle();
                }}
                className="pixel-btn pixel-btn-primary px-6 py-3.5 text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <Flame size={16} />
                {hasMidBossProgress ? '이어서 도전' : '잿불 골렘에게 도전'}
              </button>
            )}

            <span className="text-[11px] text-[var(--text-muted)] text-center lg:text-right">
              다음 보스 예고: 서리 거울 기사 (조건문 · 준비 중)
            </span>
          </div>
        </div>
      </div>
      )}

      {/* 상단 모험가 길드 요약 */}
      <div className="pixel-panel p-4 md:p-5 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-5 items-center">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={() => {
              onClickSfx();
              onGoCharacter();
            }}
            className="rounded overflow-hidden border-2 border-[var(--border-strong)] hover:border-[var(--accent-gold)] transition-colors shrink-0"
            title="캐릭터 꾸미기 화면으로 이동"
          >
            <PixelAvatar
              loadout={state.equipped}
              scale={3}
              animate={!state.settings.reducedMotion}
            />
          </button>

          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-pixel text-xs px-2 py-0.5 rounded"
                style={{ backgroundColor: 'var(--accent-arcane-bg)', color: 'var(--accent-arcane)' }}
              >
                LV.{levelInfo.level} {levelInfo.title}
              </span>
              <span className="font-semibold text-lg">{state.adventurerName}</span>
              <span className="font-pixel text-[11px] text-[var(--text-muted)]">
                v{CURRICULUM_VERSION}
              </span>
            </div>

            <p className="text-sm text-[var(--text-sub)] leading-relaxed">
              전체 진도{' '}
              <strong className="text-[var(--text-main)]">
                {totalClearedAll} / {ALL_QUESTS.length}
              </strong>{' '}
              <span
                className="inline-block font-pixel text-[11px] px-1.5 py-0.5 rounded align-middle"
                style={{
                  backgroundColor:
                    totalRemainingAll === 0 ? 'var(--accent-emerald-bg)' : 'var(--accent-gold-bg)',
                  color: totalRemainingAll === 0 ? 'var(--accent-emerald)' : 'var(--accent-gold)',
                }}
              >
                남은 {totalRemainingAll}문제
              </span>{' '}
              · 현재 과목{' '}
              <strong className="text-[var(--text-main)]">
                {subjectCleared}/{subjectAllQuests.length}
              </strong>{' '}
              <span className="text-xs text-[var(--accent-arcane)]">(남은 {subjectRemaining})</span>
              {stageQuests.length > 0 && (
                <>
                  {' '}· {selectedStage}스테이지{' '}
                  <strong className="text-[var(--accent-gold)]">
                    {stageCleared}/{stageQuests.length}
                  </strong>{' '}
                  <span className="text-xs text-[var(--text-muted)]">(남은 {stageRemaining})</span>
                </>
              )}
            </p>

            <div className="max-w-md">
              <div className="flex justify-between text-xs text-[var(--text-sub)] mb-1">
                <span>
                  XP {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp}
                </span>
                <span>보유 치장템 {state.ownedItems.length}종</span>
              </div>
              <div className="h-2.5 bg-black/35 rounded-sm border border-[var(--border-pixel)] overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{ width: `${levelInfo.progressPct}%`, backgroundColor: 'var(--accent-arcane)' }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            className="pixel-btn pixel-btn-primary px-4 py-2.5 text-sm"
            onClick={() => {
              onClickSfx();
              onSelectQuest(nextRecommended.id, false);
            }}
          >
            <Play size={15} />
            [{nextRecommended.id}] 바로 도전
          </button>
          <button
            className="pixel-btn px-3.5 py-2.5 text-sm"
            onClick={() => {
              onClickSfx();
              onGoCharacter();
            }}
          >
            <Sparkles size={15} />
            캐릭터 꾸미기
          </button>
        </div>
      </div>

      {/* 과목 선택 + 스테이지 선택 */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-4">
        <div className="pixel-panel p-4">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="font-pixel text-xs text-[var(--text-sub)]">
              1. 학습 과목 선택 (6개 과목 · 총 {ALL_QUESTS.length}문제)
            </span>
            <span className="text-[11px] font-pixel text-[var(--accent-gold)]">
              전체 남은 {totalRemainingAll}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SUBJECT_METADATA.map((subj) => {
              const active = selectedSubject === subj.id;
              const list = SUBJECT_QUEST_LISTS[subj.id] ?? [];
              const clearedCnt = list.filter((q) => {
                const p = state.questProgress[q.id];
                return p && isQuestCleared(p.status);
              }).length;
              const remainCnt = list.length - clearedCnt;
              const pct = list.length > 0 ? Math.round((clearedCnt / list.length) * 100) : 0;
              return (
                <button
                  key={subj.id}
                  onClick={() => handleSelectSubject(subj.id)}
                  className="p-2.5 rounded text-left border-2 transition-colors flex flex-col justify-between gap-1.5"
                  style={{
                    borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                    backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                  }}
                >
                  <div className="font-semibold text-sm flex items-center justify-between gap-1">
                    <span className="truncate">{subj.name}</span>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded shrink-0 font-pixel"
                      style={{
                        backgroundColor:
                          remainCnt === 0 ? 'var(--accent-emerald-bg)' : 'rgba(0,0,0,0.28)',
                        color:
                          remainCnt === 0 ? 'var(--accent-emerald)' : 'var(--accent-gold)',
                      }}
                    >
                      {remainCnt === 0 ? '완료' : `남은 ${remainCnt}`}
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] line-clamp-1">
                    {subj.subtitle}
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-[var(--text-sub)]">
                      <span>{clearedCnt} / {list.length} 완료</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 bg-black/35 rounded-sm overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${pct}%`,
                          backgroundColor:
                            remainCnt === 0 ? 'var(--accent-emerald)' : 'var(--accent-gold)',
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pixel-panel p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-pixel text-xs text-[var(--text-sub)]">2. 난이도 스테이지</span>
              <button
                className="text-[11px] px-2 py-0.5 rounded border inline-flex items-center gap-1 transition-colors"
                style={{
                  borderColor: freeExplore ? 'var(--accent-gold)' : 'var(--border-pixel)',
                  backgroundColor: freeExplore ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                  color: freeExplore ? 'var(--accent-gold)' : 'var(--text-sub)',
                }}
                onClick={() => {
                  onClickSfx();
                  onToggleFreeExplore();
                }}
                title="복습 시 보스 클리어 없이 원하는 단원으로 바로 입장할 수 있습니다"
              >
                {freeExplore ? <Unlock size={11} /> : <Lock size={11} />}
                {freeExplore ? '자유 탐험 켜짐 (전 구간 열림)' : '자유 탐험 열기'}
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {STAGE_METADATA.filter((st) => st.unlocked).map((st) => {
                const active = selectedStage === st.stage;
                const stList = subjectAllQuests.filter((q) => q.stage === st.stage);
                const stCleared = stList.filter((q) => {
                  const p = state.questProgress[q.id];
                  return p && isQuestCleared(p.status);
                }).length;
                const stRemain = stList.length - stCleared;
                const hasQuests = stList.length > 0;
                return (
                  <button
                    key={st.stage}
                    onClick={() => {
                      onClickSfx();
                      setSelectedStage(st.stage);
                    }}
                    className="py-2 px-1 rounded text-center border-2 transition-colors"
                    style={{
                      borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                      backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                      opacity: hasQuests ? 1 : 0.45,
                    }}
                  >
                    <div className="font-pixel text-xs flex items-center justify-center gap-0.5">
                      {!hasQuests && <Lock size={10} />}
                      {st.stage}
                    </div>
                    <div className="text-xs font-medium mt-0.5">{st.name}</div>
                    <div
                      className="text-[10px] mt-0.5 font-pixel"
                      style={{
                        color: !hasQuests
                          ? 'var(--text-muted)'
                          : stRemain === 0
                          ? 'var(--accent-emerald)'
                          : 'var(--accent-gold)',
                      }}
                    >
                      {!hasQuests ? '예정' : stRemain === 0 ? '완료' : `남은 ${stRemain}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-sub)]">
            <span>
              현재 스테이지:{' '}
              <strong className="text-[var(--text-main)]">
                {STAGE_METADATA[selectedStage - 1]?.name}
              </strong>
            </span>
            <span>
              남은 문제:{' '}
              <strong style={{ color: stageRemaining === 0 ? 'var(--accent-emerald)' : 'var(--accent-gold)' }}>
                {stageRemaining} / {stageQuests.length}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* 본문 퀘스트 구간 맵 */}
      {activeSections.length === 0 ? (
        <div className="pixel-panel p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-pixel text-base text-[var(--accent-gold)]">
                {SUBJECT_METADATA.find((s) => s.id === selectedSubject)?.name} · {selectedStage}스테이지 (
                {STAGE_METADATA[selectedStage - 1].name}) 준비 중
              </div>
              <p className="text-xs text-[var(--text-sub)] mt-1">
                이 과목은 현재 1~{Math.max(...subjectAllQuests.map((q) => q.stage), 1)}스테이지가 오픈되어 있습니다. (Python·SQL은 1~4스테이지 각 150문제 제공!)
              </p>
            </div>
            <button
              className="pixel-btn pixel-btn-primary px-4 py-2 text-xs"
              onClick={() => {
                onClickSfx();
                setSelectedStage(1);
              }}
            >
              1스테이지로 돌아가기
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {activeSections.map((sec) => {
            const secQuests = stageQuests.filter((q) => q.sectionId === sec.id);
            const secCleared = secQuests.filter((q) =>
              isQuestCleared(getQuestProgress(state, q).status)
            ).length;
            const secUnlocked =
              freeExplore ||
              !sec.unlockByBossId ||
              Boolean(
                state.questProgress[sec.unlockByBossId] &&
                  isQuestCleared(state.questProgress[sec.unlockByBossId].status)
              );
            const hasCurrent = secQuests.some((q) => q.id === nextRecommended.id);
            const isExpanded =
              expandedSections[sec.id] !== undefined ? expandedSections[sec.id] : hasCurrent;

            return (
              <section key={sec.id} className="pixel-panel overflow-hidden">
                <button
                  onClick={() => toggleSection(sec.id)}
                  className="w-full p-4 flex flex-wrap items-center justify-between gap-2 text-left hover:bg-black/10 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-pixel text-xs inline-flex items-center gap-1"
                        style={{
                          color: secUnlocked ? 'var(--accent-gold)' : 'var(--text-muted)',
                        }}
                      >
                        {!secUnlocked && <Lock size={12} />}
                        SECTION {sec.code} · {sec.range}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">{sec.source}</span>
                    </div>
                    <h2 className="text-base font-bold mt-0.5">{sec.title}</h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {secQuests.length - secCleared > 0 && (
                      <span
                        className="font-pixel text-[11px] px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--accent-gold-bg)',
                          color: 'var(--accent-gold)',
                        }}
                      >
                        남은 {secQuests.length - secCleared}
                      </span>
                    )}
                    <span
                      className="font-pixel text-xs px-2 py-0.5 rounded"
                      style={{
                        backgroundColor:
                          secCleared === secQuests.length
                            ? 'var(--accent-emerald-bg)'
                            : 'rgba(0,0,0,0.25)',
                        color:
                          secCleared === secQuests.length
                            ? 'var(--accent-emerald)'
                            : 'var(--text-sub)',
                      }}
                    >
                      {secCleared} / {secQuests.length}
                    </span>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-[var(--border-subtle)] space-y-3">
                    {!secUnlocked && sec.unlockByBossId && (
                      <div className="text-xs text-[var(--text-sub)] p-2.5 rounded bg-black/20 flex flex-wrap items-center justify-between gap-2">
                        <span>
                          이전 구간 보스 <strong>[{sec.unlockByBossId}]</strong>를 클리어하면 자동으로 해금됩니다.
                        </span>
                        <button
                          className="underline text-[var(--accent-gold)]"
                          onClick={() => {
                            onClickSfx();
                            onToggleFreeExplore();
                          }}
                        >
                          자유 탐험 모드로 바로 열기
                        </button>
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {secQuests.map(renderQuestNode)}
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
