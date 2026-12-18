import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Play,
  Square,
  RotateCcw,
  Send,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Bookmark,
  Sparkles,
  RefreshCw,
  Database,
  Gift,
  Flame,
} from 'lucide-react';
import { ChestType, ExecutionResult, GameState, QuestDefinition } from '../types/rpg';
import { ALL_QUESTS } from '../data/quests';
import { SQL_TABLE_GUIDE } from '../data/sqlQuests';
import { CHEST_META, ITEM_MAP } from '../data/items';
import { getLevelInfo, getQuestProgress, isQuestCleared, isQuestUnlocked, SubmissionOutcome } from '../lib/gameLogic';
import { pythonRunner, RunnerStatus } from '../lib/pythonRunner';
import { sqlRunner } from '../lib/sqlRunner';
import { jsRunner } from '../lib/jsRunner';
import { htmlRunner } from '../lib/htmlRunner';
import { javaRunner } from '../lib/javaRunner';
import { PixelBoss } from '../components/PixelBoss';
import { BattlePhase, BattleStagePanel } from '../components/BattleStagePanel';

interface QuestScreenProps {
  state: GameState;
  quest: QuestDefinition;
  freeExplore: boolean;
  initialVariantMode?: boolean;
  onBackToMap: () => void;
  onSelectQuest: (questId: string, variantMode?: boolean) => void;
  onDraftChange: (questId: string, draftCode: string) => void;
  onHintOpened: (questId: string, level: number) => void;
  onToggleManualReview: (questId: string) => void;
  onSubmitResult: (
    quest: QuestDefinition,
    params: {
      code: string;
      passed: boolean;
      hintLevelUsed: number;
      isVariant: boolean;
      isExecutionError: boolean;
      feedback: string;
    }
  ) => SubmissionOutcome;
  onGoCharacter: () => void;
  onOpenChestVault: (chestType?: ChestType) => void;
  hideMonsterArena?: boolean;
  hideChestPrompt?: boolean;
  backButtonLabel?: string;
  bossReturnBanner?: {
    stageLabel: string;
    onReturnToBoss: () => void;
  } | null;
  onPlaySfx: (
    type: 'click' | 'run' | 'clear' | 'boss_clear' | 'wrong' | 'coin' | 'equip' | 'levelup'
  ) => void;
}

function formatTestArg(arg: unknown): string {
  if (arg && typeof arg === 'object' && !Array.isArray(arg)) {
    const obj = arg as Record<string, unknown>;
    if ('__miniDom' in obj) return 'document(가상DOM)';
    if ('__mockFetch' in obj) return 'fetchFn(가상API)';
  }
  return JSON.stringify(arg);
}

function renderEmphasisText(text: string): React.ReactNode {
  if (!text.includes('**')) return text;
  return text.split(/(\*\*[^*\n]+\*\*)/g).map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="text-[var(--text-main)] font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const QuestScreen: React.FC<QuestScreenProps> = ({
  state,
  quest,
  freeExplore,
  initialVariantMode = false,
  onBackToMap,
  onSelectQuest,
  onDraftChange,
  onHintOpened,
  onToggleManualReview,
  onSubmitResult,
  onGoCharacter,
  onOpenChestVault,
  hideMonsterArena = true,
  hideChestPrompt = true,
  backButtonLabel = '길드로',
  bossReturnBanner = null,
  onPlaySfx,
}) => {
  const isSqlQuest = quest.subject === 'sql';
  const isHtmlQuest = quest.subject === 'html';
  const isJsQuest = quest.subject === 'javascript';
  const isJavaQuest = quest.subject === 'java';
  const isDataQuest = quest.subject === 'data';
  const activeRunner = isSqlQuest
    ? sqlRunner
    : isHtmlQuest
    ? htmlRunner
    : isJsQuest
    ? jsRunner
    : isJavaQuest
    ? javaRunner
    : pythonRunner;

  const editorLabel = isSqlQuest
    ? 'SQL EDITOR (SQLite · 표준 SQL)'
    : isHtmlQuest
    ? 'HTML / CSS EDITOR (실시간 미리보기)'
    : isJsQuest
    ? 'JAVASCRIPT EDITOR (ES6+)'
    : isJavaQuest
    ? 'JAVA EDITOR (코드 구조·규칙 검증)'
    : isDataQuest
    ? 'PYTHON LIB EDITOR (NumPy · pandas)'
    : 'PYTHON EDITOR';

  const prog = getQuestProgress(state, quest);
  const [isVariant, setIsVariant] = useState(initialVariantMode);
  const activeContent = isVariant ? quest.variant : quest;

  const safeInitialCode = (draft: string | undefined, starter: string, predictMode: boolean) => {
    if (!draft) return starter;
    if (predictMode && draft.trim().startsWith('choice:')) return starter;
    return draft;
  };

  const [code, setCode] = useState<string>(
    isVariant
      ? quest.variant.starterCode
      : safeInitialCode(prog.draftCode, quest.starterCode, quest.grading.mode === 'predict_choice')
  );
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [sessionHintLevel, setSessionHintLevel] = useState<number>(0);
  const [hintsOpen, setHintsOpen] = useState<boolean>(false);
  const [schemaOpen, setSchemaOpen] = useState<boolean>(false);
  const [runnerStatus, setRunnerStatus] = useState<RunnerStatus>(activeRunner.getStatus());
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [lastOutcome, setLastOutcome] = useState<SubmissionOutcome | null>(null);
  const [lastSubmittedPassed, setLastSubmittedPassed] = useState<boolean | null>(null);
  const [saveToast, setSaveToast] = useState<string>('');
  const [battlePhase, setBattlePhase] = useState<BattlePhase>('idle');
  const [battleSeq, setBattleSeq] = useState<number>(0);

  // 퀘스트 또는 변형 모드 변경 시 상태 동기화
  useEffect(() => {
    const p = getQuestProgress(state, quest);
    const predictMode = (isVariant ? quest.variant.grading.mode : quest.grading.mode) === 'predict_choice';
    setCode(
      isVariant
        ? quest.variant.starterCode
        : safeInitialCode(p.draftCode, quest.starterCode, predictMode)
    );
    setSelectedChoice(null);
    setSessionHintLevel(0);
    setHintsOpen(false);
    setExecResult(null);
    setLastOutcome(null);
    setLastSubmittedPassed(null);
    setBattlePhase('idle');
    setBattleSeq(0);
  }, [quest.id, isVariant]);

  useEffect(() => {
    setIsVariant(initialVariantMode);
  }, [initialVariantMode, quest.id]);

  // 실행 엔진 워커 상태 구독 및 선행 로딩
  useEffect(() => {
    activeRunner.preload();
    return activeRunner.subscribeStatus(setRunnerStatus);
  }, [quest.subject]);

  // 작성 중인 코드 자동 저장 (디바운스 450ms)
  useEffect(() => {
    if (isVariant) return;
    if (code.trim().startsWith('choice:')) return;
    const timer = window.setTimeout(() => {
      if (code !== prog.draftCode) {
        onDraftChange(quest.id, code);
        setSaveToast('자동 저장됨');
        window.setTimeout(() => setSaveToast(''), 1400);
      }
    }, 450);
    return () => window.clearTimeout(timer);
  }, [code, isVariant, quest.id]);

  const subjectList = ALL_QUESTS.filter((q) => q.subject === quest.subject);
  const currentIdx = subjectList.findIndex((q) => q.id === quest.id);
  const prevQuest = currentIdx > 0 ? subjectList[currentIdx - 1] : null;
  const nextQuest =
    currentIdx < subjectList.length - 1 ? subjectList[currentIdx + 1] : null;
  const nextUnlocked = nextQuest ? isQuestUnlocked(state, nextQuest.id, freeExplore) : false;

  const isPredictMode = activeContent.grading.mode === 'predict_choice';

  const handleOpenHint = (level: 1 | 2 | 3 | 4) => {
    onPlaySfx('click');
    setHintsOpen(true);
    if (level > sessionHintLevel) {
      setSessionHintLevel(level);
      onHintOpened(quest.id, level);
    }
  };

  const handleRunOnly = async () => {
    onPlaySfx('run');
    setLastOutcome(null);
    setLastSubmittedPassed(null);
    setBattlePhase('attack');
    setBattleSeq((s) => s + 1);
    const firstJsCase =
      isJsQuest &&
      activeContent.grading.functionName &&
      activeContent.grading.testCases &&
      activeContent.grading.testCases.length > 0
        ? activeContent.grading.testCases[0]
        : null;
    const res = firstJsCase
      ? await jsRunner.execute(code, undefined, 4000, {
          functionName: activeContent.grading.functionName!,
          args: firstJsCase.args,
        })
      : await activeRunner.execute(code);
    setExecResult(res);
    if (!res.ok) {
      setBattlePhase('hit');
      setBattleSeq((s) => s + 1);
    }
  };

  const handleStop = () => {
    onPlaySfx('click');
    activeRunner.stopExecution();
  };

  const handleReset = () => {
    onPlaySfx('click');
    const starter = activeContent.starterCode;
    setCode(starter);
    if (!isVariant) {
      onDraftChange(quest.id, starter);
    }
    setExecResult(null);
    setLastOutcome(null);
    setLastSubmittedPassed(null);
  };

  const handleSubmit = async () => {
    if (isPredictMode) {
      if (!selectedChoice) return;
      const passed = selectedChoice === activeContent.grading.correctChoiceId;
      const chosenObj = activeContent.grading.choices?.find((c) => c.id === selectedChoice);
      const feedback = passed
        ? '정확하게 흐름을 이해하고 정답을 맞혔습니다!'
        : `선택한 결과("${chosenObj?.text ?? ''}")와 정답이 다릅니다. 1단계 도움을 확인해 보세요.`;

      const preservedDraft = code.trim().startsWith('choice:')
        ? activeContent.starterCode
        : code;
      const outcome = onSubmitResult(quest, {
        code: preservedDraft,
        passed,
        hintLevelUsed: sessionHintLevel,
        isVariant,
        isExecutionError: false,
        feedback,
      });

      setLastOutcome(outcome);
      setLastSubmittedPassed(passed);
      setBattlePhase(passed ? 'victory' : 'hit');
      setBattleSeq((s) => s + 1);
      if (passed) {
        onPlaySfx(outcome.leveledUp ? 'levelup' : 'clear');
      } else {
        onPlaySfx('wrong');
      }
      return;
    }

    onPlaySfx('run');
    setBattlePhase('attack');
    setBattleSeq((s) => s + 1);
    const res = await activeRunner.execute(code, activeContent.grading);
    setExecResult(res);

    if (res.stopped || res.timedOut) {
      return;
    }

    const isExecutionError = !res.ok;
    const passed = res.ok && Boolean(res.allTestsPassed);
    const feedback = isExecutionError
      ? `${res.errorType}: ${res.friendlyHint || res.errorMessage}`
      : passed
      ? '모든 채점 조건을 통과했습니다!'
      : '실행은 되었지만 예상 결과와 일치하지 않는 항목이 있습니다.';

    const outcome = onSubmitResult(quest, {
      code,
      passed,
      hintLevelUsed: sessionHintLevel,
      isVariant,
      isExecutionError,
      feedback,
    });

    setLastOutcome(outcome);
    setLastSubmittedPassed(passed);
    setBattlePhase(passed ? 'victory' : 'hit');
    setBattleSeq((s) => s + 1);

    if (passed) {
      if (quest.boss) {
        onPlaySfx('boss_clear');
      } else if (outcome.leveledUp) {
        onPlaySfx('levelup');
      } else {
        onPlaySfx('clear');
      }
    } else {
      onPlaySfx('wrong');
    }
  };

  // 보스전 HP 계산 (통과한 테스트 수만큼 보스 HP 감소)
  const bossMaxHp = quest.boss?.maxHp ?? 3;
  const passedTestsCount = execResult?.testResults?.filter((t) => t.passed).length ?? 0;
  const bossDefeated =
    lastSubmittedPassed === true || (!isVariant && isQuestCleared(prog.status));
  const bossCurrentHp = bossDefeated
    ? 0
    : Math.max(0, bossMaxHp - passedTestsCount);

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunOnly();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.substring(0, start) + '    ' + code.substring(end);
      setCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* 보스전([막힌 것만 연습])에서 진입한 경우 원클릭 복귀 배너 */}
      {bossReturnBanner && (
        <div
          className="pixel-panel px-3.5 py-2.5 border-2 flex flex-wrap items-center justify-between gap-2"
          style={{
            borderColor: '#d97a36',
            backgroundColor: 'rgba(46, 26, 18, 0.78)',
          }}
        >
          <div className="text-xs text-[#ffd8a8] flex items-center gap-2">
            <Flame size={14} className="text-[#ff9e4a] shrink-0" />
            <span>
              <strong>잿불 골렘 보스전</strong>에서 연습하러 왔어요 ({bossReturnBanner.stageLabel}).
              돌아가면 주문서 코드가 그대로 남아 있어요!
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              bossReturnBanner.onReturnToBoss();
            }}
            className="pixel-btn pixel-btn-primary px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1 shrink-0"
          >
            <Flame size={13} /> 잿불 골렘으로 돌아가기
          </button>
        </div>
      )}

      {/* 상단 퀘스트 내비게이션 바 */}
      <div className="pixel-panel px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            className="pixel-btn px-2.5 py-1.5 text-xs"
            onClick={() => {
              onPlaySfx('click');
              onBackToMap();
            }}
          >
            <ArrowLeft size={14} /> {backButtonLabel}
          </button>
          <span
            className="font-pixel text-xs px-2 py-0.5 rounded shrink-0"
            style={{
              backgroundColor: quest.boss ? 'var(--accent-crimson)' : 'var(--accent-gold)',
              color: '#18140f',
            }}
          >
            {quest.id}
          </span>
          <h1 className="font-bold text-sm md:text-base truncate">
            {isVariant ? `${quest.title} · ${quest.variant.titleSuffix}` : quest.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* 원래 문제 / 변형 문제 전환 */}
          <button
            className="pixel-btn px-2.5 py-1.5 text-xs"
            style={{
              borderColor: isVariant ? 'var(--accent-arcane)' : undefined,
              color: isVariant ? 'var(--accent-arcane)' : undefined,
            }}
            onClick={() => {
              onPlaySfx('click');
              setIsVariant((v) => !v);
            }}
            title="데이터와 조건이 바뀐 복습 변형 문제로 전환합니다"
          >
            <RefreshCw size={13} />
            {isVariant ? '원래 문제로' : '변형 문제'}
          </button>

          {/* 직접 복습 필요 표시 */}
          <button
            className="pixel-btn px-2.5 py-1.5 text-xs"
            style={{
              borderColor: prog.manualReviewFlag ? 'var(--accent-crimson)' : undefined,
              color: prog.manualReviewFlag ? 'var(--accent-crimson)' : undefined,
            }}
            onClick={() => {
              onPlaySfx('click');
              onToggleManualReview(quest.id);
            }}
          >
            <Bookmark size={13} />
            {prog.manualReviewFlag ? '복습 표시됨' : '복습 표시'}
          </button>

          <div className="flex items-center gap-1">
            <button
              className="pixel-btn px-2 py-1.5 text-xs"
              disabled={!prevQuest}
              onClick={() => {
                if (!prevQuest) return;
                onPlaySfx('click');
                onSelectQuest(prevQuest.id, false);
              }}
              title="이전 퀘스트"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              className="pixel-btn px-2 py-1.5 text-xs"
              disabled={!nextQuest || !nextUnlocked}
              onClick={() => {
                if (!nextQuest || !nextUnlocked) return;
                onPlaySfx('click');
                onSelectQuest(nextQuest.id, false);
              }}
              title={nextUnlocked ? '다음 퀘스트' : '현재 보스를 클리어하면 열립니다'}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 보스 퀘스트일 때만 표시되는 콤팩트 보스 배틀 배너 */}
      {quest.boss && (
        <div
          className="pixel-panel p-3.5 flex flex-col sm:flex-row items-center gap-4"
          style={{ borderColor: bossDefeated ? 'var(--accent-emerald)' : 'var(--accent-crimson)' }}
        >
          <div className="rounded bg-[#14171e] border border-[#465068] p-1.5 shrink-0">
            <PixelBoss
              bossId={quest.boss.id}
              size={76}
              defeated={bossDefeated}
              animate={!state.settings.reducedMotion}
            />
          </div>
          <div className="flex-1 w-full space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-pixel text-xs text-[var(--accent-crimson)] mr-2">
                  {quest.bossTier === 'mid' ? 'MID BOSS' : 'SECTION BOSS'}
                </span>
                <strong className="text-base">{quest.boss.name}</strong>
                <span className="text-xs text-[var(--text-muted)] ml-2">{quest.boss.title}</span>
              </div>
              <span className="font-pixel text-xs">
                HP {bossCurrentHp} / {bossMaxHp}
              </span>
            </div>
            <div className="h-3 bg-black/40 border border-[var(--border-pixel)] rounded-sm overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${Math.round((bossCurrentHp / bossMaxHp) * 100)}%`,
                  backgroundColor: bossDefeated ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
                }}
              />
            </div>
            <p className="text-xs text-[var(--text-sub)]">
              {bossDefeated ? quest.boss.defeatLine : quest.boss.introLine}
            </p>
          </div>
        </div>
      )}

      {/* 핵심 2단 집중 레이아웃 (지문 + 코드 편집기에 최대 공간 배정) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(320px,43%)_1fr] gap-4 items-start">
        {/* 좌측: 문제 지문 · 데이터 · 예상 결과 · 4단계 도움 */}
        <div className="space-y-4">
          <div className="pixel-panel p-4 md:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
              <span>{quest.sectionTitle} · {quest.conceptTag}</span>
              <span>보상 +{quest.baseXp} XP · +{quest.baseCoins}G</span>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm text-[var(--text-sub)] leading-relaxed whitespace-pre-line">
                {renderEmphasisText(activeContent.story)}
              </p>
              <div className="p-3 rounded bg-black/20 border-l-4 border-[var(--accent-gold)] text-sm font-medium leading-relaxed whitespace-pre-line">
                {renderEmphasisText(activeContent.goal)}
              </div>
            </div>

            {/* 제공 데이터 */}
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[var(--text-sub)]">제공 데이터 / 코드</div>
              <pre className="p-3 rounded bg-[var(--bg-code)] text-[#e6eaf2] font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-[var(--border-subtle)]">
                {activeContent.providedData}
              </pre>
            </div>

            {/* 예상 결과 + 자동 입출력 예시 카드 */}
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[var(--accent-emerald)]">예상 결과 · 입출력 예시</div>
              <pre className="p-3 rounded bg-[var(--bg-code)] text-[#b7ebd0] font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-[var(--border-subtle)]">
                {activeContent.expectedOutput}
              </pre>
              {activeContent.grading.functionName &&
                activeContent.grading.testCases &&
                activeContent.grading.testCases.length > 0 && (
                  <div className="rounded border border-[var(--border-subtle)] bg-black/25 p-2.5 space-y-1.5">
                    <div className="text-[11px] font-semibold text-[var(--accent-gold)]">
                      자동 채점 예시 ({activeContent.grading.functionName})
                    </div>
                    {activeContent.grading.testCases.slice(0, 2).map((tc, i) => (
                      <div key={i} className="text-[11px] font-mono leading-relaxed text-[var(--text-main)]">
                        <span className="text-[var(--accent-arcane)]">
                          {activeContent.grading.functionName}(
                          {tc.args.map((a) => formatTestArg(a)).join(', ')})
                        </span>{' '}
                        <span className="text-[var(--text-muted)]">→</span>{' '}
                        <span className="text-[var(--accent-emerald)]">
                          {JSON.stringify(tc.expected)}
                        </span>
                        <span className="text-[var(--text-muted)] font-sans ml-1.5">({tc.description})</span>
                      </div>
                    ))}
                  </div>
                )}
            </div>

            {/* 제출 전 친절한 채점 체크리스트 */}
            <div className="p-3 rounded bg-black/20 border border-[var(--border-subtle)] space-y-1.5 text-xs">
              <div className="font-semibold text-[var(--accent-gold)]">이 문제의 채점 포인트 (제출 전 확인)</div>
              <ul className="list-disc pl-4 space-y-0.5 text-[var(--text-sub)] leading-relaxed">
                {activeContent.starterCode.includes('___') && (
                  <li>
                    에디터 안의 <code className="text-[var(--accent-gold)]">___</code>(빈칸)을 지우고 알맞은 코드로 바꿔 넣으세요.
                  </li>
                )}
                {activeContent.grading.mode === 'predict_choice' && (
                  <li>코드를 위에서 아래로 한 줄씩 따라가며 알맞은 보기를 고르세요. (실행 버튼으로 직접 검증 가능)</li>
                )}
                {activeContent.grading.functionName && (
                  <li>
                    함수 이름 <code className="text-[var(--accent-arcane)]">{activeContent.grading.functionName}(...)</code>을 유지한 채{' '}
                    <strong>return 반환값</strong>으로 <strong>{activeContent.grading.testCases?.length ?? 1}개 테스트</strong>를 모두 통과해야 합니다.
                    {isJsQuest && " ('실행' 버튼으로 첫 번째 예시 결과를 미리 확인할 수 있어요)"}
                  </li>
                )}
                {activeContent.grading.expectedLines && (
                  <li>
                    출력 줄 수 <strong>{activeContent.grading.expectedLines.length}줄</strong>이 예상 결과와 정확히 일치해야 합니다.
                  </li>
                )}
                {(activeContent.grading.mode === 'sql_result' || activeContent.grading.mode === 'sql_dml') && (
                  <li>
                    조회 컬럼 수·행 수·데이터가 기대 결과와 일치해야 합니다.
                    {activeContent.grading.orderMatters && ' (ORDER BY 정렬 순서도 채점됩니다!)'}
                  </li>
                )}
                {activeContent.grading.htmlChecks && (
                  <li>
                    HTML 구조 검사 <strong>{activeContent.grading.htmlChecks.length}개 항목</strong>(태그·속성·텍스트)을 모두 충족해야 합니다.
                  </li>
                )}
                {activeContent.grading.javaChecks && (
                  <li>
                    Java 문법·구현 검사 <strong>{activeContent.grading.javaChecks.length}개 항목</strong>을 모두 충족해야 합니다.
                  </li>
                )}
                {activeContent.grading.requiredKeywords && activeContent.grading.requiredKeywords.length > 0 && (
                  <li>
                    필수 문법:{' '}
                    <span className="text-[var(--accent-emerald)] font-medium">
                      {activeContent.grading.requiredKeywords.map((k) => k.label).join(', ')}
                    </span>
                  </li>
                )}
                <li>
                  핵심 개념 가이드: <span className="text-[var(--text-main)]">{quest.conceptTag}</span>
                </li>
              </ul>
            </div>

            {/* SQL 전용: Oracle 문법 비교 팁 + 접이식 전체 테이블 구조 */}
            {isSqlQuest && activeContent.grading.oracleNote && (
              <div className="p-2.5 rounded bg-[var(--accent-arcane-bg)] border border-[var(--accent-arcane)] text-xs leading-relaxed">
                <strong className="text-[var(--accent-arcane)]">Oracle 문법 팁: </strong>
                {activeContent.grading.oracleNote}
              </div>
            )}

            {isSqlQuest && (
              <div className="pt-1">
                <button
                  className="text-xs text-[var(--accent-gold)] inline-flex items-center gap-1.5 hover:underline"
                  onClick={() => setSchemaOpen((v) => !v)}
                >
                  <Database size={13} />
                  {schemaOpen ? '전체 DB 테이블 구조 접기' : '전체 DB 테이블 구조 보기 (6개 테이블)'}
                </button>
                {schemaOpen && (
                  <pre className="mt-2 p-3 rounded bg-[var(--bg-code)] text-[#d8e1f0] font-mono text-[11px] overflow-x-auto whitespace-pre-wrap leading-relaxed border border-[var(--border-subtle)]">
                    {SQL_TABLE_GUIDE}
                  </pre>
                )}
              </div>
            )}

            <div className="text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
              참고 단원: {quest.sourceRef} · v{quest.version}
            </div>
          </div>

          {/* 접이식 4단계 도움 */}
          <div className="pixel-panel p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Lightbulb size={16} style={{ color: 'var(--accent-gold)' }} />
                단계별 도움 (필요할 때만 열기)
              </div>
              <button
                className="text-xs text-[var(--text-sub)] hover:text-[var(--text-main)] underline"
                onClick={() => setHintsOpen((o) => !o)}
              >
                {hintsOpen ? '접기' : '펼치기'}
              </button>
            </div>

            {/* 단계 버튼 1~4 */}
            <div className="grid grid-cols-4 gap-1.5">
              {quest.hints.map((h) => {
                const unlockedStep = sessionHintLevel >= h.level;
                const canOpen = h.level === 1 || sessionHintLevel >= h.level - 1;
                return (
                  <button
                    key={h.level}
                    disabled={!canOpen}
                    onClick={() => handleOpenHint(h.level)}
                    className="py-1.5 px-2 rounded text-xs font-medium border transition-colors disabled:opacity-40"
                    style={{
                      borderColor: unlockedStep ? 'var(--accent-arcane)' : 'var(--border-subtle)',
                      backgroundColor: unlockedStep ? 'var(--accent-arcane-bg)' : 'var(--bg-card)',
                      color: unlockedStep ? 'var(--accent-arcane)' : 'var(--text-sub)',
                    }}
                  >
                    {h.level}단계
                  </button>
                );
              })}
            </div>

            {hintsOpen && sessionHintLevel > 0 && (
              <div className="space-y-2.5 pt-1">
                {quest.hints
                  .filter((h) => h.level <= sessionHintLevel)
                  .map((h) => {
                    const isVarFinalHint = isVariant && h.level === 4;
                    const displayCode = isVarFinalHint ? activeContent.solutionCode : h.codeExample;
                    const displayBody = isVarFinalHint
                      ? '현재 도전 중인 변형 문제의 모범 정답 코드입니다.'
                      : h.body;
                    return (
                      <div
                        key={h.level}
                        className="p-3 rounded border border-[var(--border-subtle)] bg-black/15 space-y-1.5"
                      >
                        <div className="text-xs font-semibold text-[var(--accent-arcane)]">
                          {h.label} — {isVarFinalHint ? '변형 문제 전체 풀이' : h.title}
                          {isVariant && !isVarFinalHint && (
                            <span className="ml-1.5 text-[10px] text-[var(--text-muted)] font-normal">
                              (원래 문제 개념 참고용)
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[var(--text-main)] leading-relaxed whitespace-pre-line">
                          {renderEmphasisText(displayBody)}
                        </p>
                        {displayCode && (
                          <pre className="p-2.5 rounded bg-[var(--bg-code)] text-[#dbe6ff] font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                            {displayCode}
                          </pre>
                        )}
                      </div>
                    );
                  })}
              </div>
            )}

            {sessionHintLevel === 0 && (
              <p className="text-xs text-[var(--text-muted)]">
                도움을 열지 않고 해결하면 <strong>혼자 해결</strong> 성취와 기본 보상 100%를 받습니다.
              </p>
            )}
          </div>
        </div>

        {/* 우측: 선택지(결과 예측) 또는 코드 편집기 + 실행/채점 결과 */}
        <div className="space-y-4">
          {isPredictMode && activeContent.grading.choices && (
            <div className="pixel-panel p-4 md:p-5 space-y-3">
              <div className="font-semibold text-sm">예상되는 출력 결과를 선택하세요</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeContent.grading.choices.map((ch) => {
                  const active = selectedChoice === ch.id;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => {
                        onPlaySfx('click');
                        setSelectedChoice(ch.id);
                      }}
                      className="p-3.5 rounded text-left font-mono text-sm border-2 transition-colors"
                      style={{
                        borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                        backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                      }}
                    >
                      <span className="font-pixel text-xs mr-2 text-[var(--text-muted)]">
                        {ch.id.toUpperCase()}.
                      </span>
                      {ch.text}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  className="pixel-btn pixel-btn-primary px-5 py-2.5 text-sm"
                  disabled={!selectedChoice}
                  onClick={handleSubmit}
                >
                  <Send size={15} /> 정답 제출
                </button>
                <button
                  className="pixel-btn px-3.5 py-2.5 text-xs"
                  disabled={runnerStatus === 'running'}
                  onClick={handleRunOnly}
                >
                  <Play size={14} /> 코드 직접 실행해 보기
                </button>
              </div>
            </div>
          )}

          {/* 코드 편집기 (결과 예측형에서는 보조 확인용, 그 외 메인 작업 공간) */}
          <div className="pixel-panel p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-xs text-[var(--text-sub)]">{editorLabel}</span>
                <span
                  className="text-[11px] px-2 py-0.5 rounded"
                  style={{
                    backgroundColor:
                      runnerStatus === 'ready'
                        ? 'var(--accent-emerald-bg)'
                        : runnerStatus === 'running'
                        ? 'var(--accent-gold-bg)'
                        : 'var(--accent-arcane-bg)',
                    color:
                      runnerStatus === 'ready'
                        ? 'var(--accent-emerald)'
                        : runnerStatus === 'running'
                        ? 'var(--accent-gold)'
                        : 'var(--accent-arcane)',
                  }}
                >
                  {runnerStatus === 'ready'
                    ? '엔진 준비 완료'
                    : runnerStatus === 'running'
                    ? '실행 중...'
                    : isSqlQuest
                    ? 'SQL 엔진 로딩 중'
                    : isJsQuest
                    ? 'JavaScript 엔진 준비 중'
                    : isHtmlQuest
                    ? 'HTML/CSS 엔진 준비 중'
                    : isJavaQuest
                    ? 'Java 검증 엔진 준비 중'
                    : isDataQuest
                    ? 'NumPy/pandas 로딩 중(첫 1회)'
                    : 'Python 로딩 중(첫 1회)'}
                </span>
                {saveToast && (
                  <span className="text-[11px] text-[var(--accent-emerald)]">{saveToast}</span>
                )}
              </div>

              <div className="text-[11px] text-[var(--text-muted)]">
                Tab 들여쓰기 · Ctrl+Enter 실행
              </div>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleEditorKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              rows={isPredictMode ? 6 : 13}
              className="code-editor-textarea w-full p-3.5 rounded border border-[var(--border-pixel)] text-sm resize-y"
              aria-label={editorLabel}
            />

            {/* 실행 · 중지 · 초기화 · 제출 액션 바 */}
            {!isPredictMode && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    className="pixel-btn px-3.5 py-2 text-sm"
                    disabled={runnerStatus === 'running'}
                    onClick={handleRunOnly}
                  >
                    <Play size={14} /> 실행
                  </button>
                  <button
                    className="pixel-btn pixel-btn-danger px-3 py-2 text-sm"
                    disabled={runnerStatus !== 'running'}
                    onClick={handleStop}
                  >
                    <Square size={13} /> 중지
                  </button>
                  <button className="pixel-btn px-3 py-2 text-sm" onClick={handleReset}>
                    <RotateCcw size={14} /> 초기화
                  </button>
                </div>

                <button
                  className="pixel-btn pixel-btn-primary px-5 py-2 text-sm"
                  disabled={runnerStatus === 'running'}
                  onClick={handleSubmit}
                >
                  <Send size={14} /> 제출 및 채점
                </button>
              </div>
            )}
          </div>

          {/* 채점 성공·실패 보상 배너 */}
          {lastOutcome && lastSubmittedPassed !== null && (
            <div
              className="pixel-panel p-4 space-y-2.5 anim-reward-pop"
              style={{
                borderColor: lastSubmittedPassed
                  ? 'var(--accent-emerald)'
                  : 'var(--accent-crimson)',
                backgroundColor: lastSubmittedPassed
                  ? 'var(--accent-emerald-bg)'
                  : 'var(--accent-crimson-bg)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold">
                  {lastSubmittedPassed ? (
                    <>
                      <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)' }} />
                      <span>
                        {quest.boss ? `${quest.boss.name} 돌파 성공!` : '퀘스트 완료!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle size={18} style={{ color: 'var(--accent-crimson)' }} />
                      <span>아직 통과하지 못했습니다</span>
                    </>
                  )}
                </div>

                {lastSubmittedPassed && (lastOutcome.xpEarned > 0 || lastOutcome.coinsEarned > 0) && (
                  <div className="flex items-center gap-2 font-pixel text-xs">
                    {lastOutcome.xpEarned > 0 && (
                      <span style={{ color: 'var(--accent-arcane)' }}>
                        +{lastOutcome.xpEarned} XP
                      </span>
                    )}
                    {lastOutcome.coinsEarned > 0 && (
                      <span style={{ color: 'var(--accent-gold)' }}>
                        +{lastOutcome.coinsEarned}G
                      </span>
                    )}
                  </div>
                )}
              </div>

              {lastOutcome.rewardReason && (
                <div className="text-xs text-[var(--text-main)]">{lastOutcome.rewardReason}</div>
              )}

              {lastOutcome.leveledUp && (
                <div className="text-xs font-semibold text-[var(--accent-gold)]">
                  ★ 레벨 업! LV.{lastOutcome.newLevel}에 도달했습니다!
                </div>
              )}

              {lastOutcome.chestEarned && !hideChestPrompt && (
                <div className="p-2.5 rounded bg-black/25 border border-[var(--accent-gold)] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-[var(--accent-gold)] flex items-center gap-1.5">
                    <Gift size={14} />
                    보물 상자 획득: {CHEST_META[lastOutcome.chestEarned].name} 1개!
                  </div>
                  <button
                    className="pixel-btn pixel-btn-primary px-3 py-1 text-xs"
                    onClick={() => {
                      onPlaySfx('click');
                      onOpenChestVault(lastOutcome.chestEarned ?? undefined);
                    }}
                  >
                    상자 바로 열기
                  </button>
                </div>
              )}

              {lastOutcome.unlockedItems.length > 0 && (
                <div className="p-2.5 rounded bg-black/25 border border-[var(--accent-gold)] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-[var(--accent-gold)] flex items-center gap-1.5">
                    <Sparkles size={14} />
                    새 치장 아이템 획득:{' '}
                    {lastOutcome.unlockedItems.map((id) => ITEM_MAP[id]?.name ?? id).join(', ')}
                  </div>
                  <button
                    className="pixel-btn pixel-btn-primary px-2.5 py-1 text-xs"
                    onClick={() => {
                      onPlaySfx('click');
                      onGoCharacter();
                    }}
                  >
                    지금 착용해 보기
                  </button>
                </div>
              )}

              {lastSubmittedPassed && nextQuest && (
                <div className="pt-1 flex flex-wrap gap-2">
                  <button
                    className="pixel-btn pixel-btn-success px-4 py-1.5 text-xs"
                    onClick={() => {
                      onPlaySfx('click');
                      onSelectQuest(nextQuest.id, false);
                    }}
                  >
                    다음 퀘스트 [{nextQuest.id}] {nextQuest.title} →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 실행 출력 & 테스트 케이스 결과 패널 */}
          {execResult && (
            <div className="pixel-panel p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-pixel text-[var(--text-sub)]">실행 결과</span>
                <span className="text-[var(--text-muted)]">{execResult.durationMs}ms</span>
              </div>

              {execResult.sqlColumns && execResult.sqlColumns.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] text-[var(--text-muted)]">
                    조회 결과 표 ({execResult.sqlRowCount ?? execResult.sqlRows?.length ?? 0}행)
                  </div>
                  <div className="overflow-x-auto rounded border border-[var(--border-pixel)] bg-[var(--bg-code)]">
                    <table className="w-full text-xs text-left font-mono border-collapse">
                      <thead>
                        <tr className="border-b border-[var(--border-pixel)] bg-black/35 text-[var(--accent-gold)]">
                          {execResult.sqlColumns.map((col, idx) => (
                            <th key={idx} className="py-1.5 px-2.5 whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {(execResult.sqlRows ?? []).map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-[var(--border-subtle)]/50">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="py-1.5 px-2.5 whitespace-nowrap text-[#e9edf5]"
                              >
                                {cell === null ? (
                                  <span className="italic text-[var(--text-muted)]">NULL</span>
                                ) : (
                                  String(cell)
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {execResult.htmlPreview !== undefined && (
                <div className="space-y-1.5">
                  <div className="text-[11px] text-[var(--text-muted)]">HTML / CSS 실시간 미리보기</div>
                  <iframe
                    title="HTML Preview"
                    srcDoc={execResult.htmlPreview}
                    sandbox=""
                    className="w-full h-44 rounded border border-[var(--border-pixel)] bg-white"
                  />
                </div>
              )}

              {execResult.stdout &&
                (!execResult.sqlColumns || execResult.sqlColumns.length === 0) &&
                execResult.htmlPreview === undefined && (
                <div>
                  <div className="text-[11px] text-[var(--text-muted)] mb-1">표준 출력 (stdout)</div>
                  <pre className="p-3 rounded bg-[var(--bg-code)] text-[#e9edf5] font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                    {execResult.stdout}
                  </pre>
                </div>
              )}

              {!execResult.stdout && execResult.ok && (!execResult.testResults || execResult.testResults.length === 0) && (
                <div className="text-xs text-[var(--text-muted)]">
                  {isJsQuest
                    ? "출력이 없습니다. console.log(...)로 확인하거나 '제출 및 채점'을 눌러 결과를 확인해 보세요."
                    : isSqlQuest
                    ? '조회된 행이 없습니다. WHERE 조건이나 테이블명을 확인해 보세요.'
                    : '출력이 없습니다. (print()를 쓰거나 함수를 호출해 확인해 보세요)'}
                </div>
              )}

              {execResult.stderr && (
                <div className="space-y-2">
                  <div className="p-2.5 rounded bg-[var(--accent-crimson-bg)] border border-[var(--accent-crimson)] text-xs space-y-1">
                    <div className="font-semibold text-[var(--accent-crimson)]">
                      실행 오류 ({execResult.errorType}) — 오답 횟수에는 누적되지 않습니다
                    </div>
                    {execResult.friendlyHint && (
                      <div className="text-[var(--text-main)]">{execResult.friendlyHint}</div>
                    )}
                  </div>
                  <pre className="p-2.5 rounded bg-[var(--bg-code)] text-[#f2b8b8] font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
                    {execResult.stderr}
                  </pre>
                </div>
              )}

              {execResult.testResults && execResult.testResults.length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="text-xs font-semibold text-[var(--text-sub)]">채점 항목</div>
                  {execResult.testResults.map((t, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded border text-xs space-y-1"
                      style={{
                        borderColor: t.passed ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
                        backgroundColor: 'rgba(0,0,0,0.18)',
                      }}
                    >
                      <div className="flex items-center gap-1.5 font-semibold">
                        {t.passed ? (
                          <CheckCircle2 size={14} style={{ color: 'var(--accent-emerald)' }} />
                        ) : (
                          <XCircle size={14} style={{ color: 'var(--accent-crimson)' }} />
                        )}
                        <span>{t.description}</span>
                      </div>
                      {!t.passed && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                          <div className="p-1.5 rounded bg-black/30">
                            <span className="text-[var(--text-muted)]">내 결과: </span>
                            <span className="text-[var(--accent-crimson)] whitespace-pre-wrap">{t.actual}</span>
                          </div>
                          <div className="p-1.5 rounded bg-black/30">
                            <span className="text-[var(--text-muted)]">기대 결과: </span>
                            <span className="text-[var(--accent-emerald)] whitespace-pre-wrap">{t.expected}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 우측 하단 몬스터 전투 아레나: 실제 보스 전투 의뢰일 때만 표시 (비전투 의뢰에서 제거!) */}
          {!hideMonsterArena && quest.bossTier !== 'none' && (
            <BattleStagePanel
              loadout={state.equipped}
              adventurerName={state.adventurerName}
              level={getLevelInfo(state.xp).level}
              quest={quest}
              phase={battlePhase}
              battleSeq={battleSeq}
              cleared={bossDefeated}
              passedRatio={
                execResult?.testResults && execResult.testResults.length > 0
                  ? execResult.testResults.filter((t) => t.passed).length /
                    execResult.testResults.length
                  : 0
              }
              reducedMotion={state.settings.reducedMotion}
            />
          )}
        </div>
      </div>
    </div>
  );
};
