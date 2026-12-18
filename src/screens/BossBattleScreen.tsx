import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FastForward,
  Flame,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Swords,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GameState } from '../types/rpg';
import {
  analyzeBossExecution,
  BOSS_PRACTICE_QUESTS,
  BossFeedbackAnalysis,
  BossProgressState,
  BossStageId,
  EMBER_GOLEM_STAGES,
  getBossHints,
  isCompactLoopSolution,
} from '../lib/bossBattleEngine';
import { BossActionEvent, pythonRunner, RunnerStatus } from '../lib/pythonRunner';
import { playSfx, SoundEffectType } from '../lib/sound';
import { ArenaMoment, EmberGolemArena } from '../components/EmberGolemArena';

interface BossBattleScreenProps {
  state: GameState;
  bossProgress: BossProgressState;
  onUpdateBossProgress: (updater: (prev: BossProgressState) => BossProgressState) => void;
  onBackToGuild: () => void;
  onOpenPracticeQuest: (questId: string) => void;
}

export const BossBattleScreen: React.FC<BossBattleScreenProps> = ({
  state,
  bossProgress,
  onUpdateBossProgress,
  onBackToGuild,
  onOpenPracticeQuest,
}) => {
  const reducedMotion = state.settings.reducedMotion;
  const stageId: BossStageId = bossProgress.currentStage;
  const stage = EMBER_GOLEM_STAGES[stageId];
  const code = bossProgress.codeByStage[stageId] ?? stage.defaultCode;

  const [runnerStatus, setRunnerStatus] = useState<RunnerStatus>(pythonRunner.getStatus());
  const [litTorches, setLitTorches] = useState<number[]>([]);
  const [duplicateCounts, setDuplicateCounts] = useState<Record<number, number>>({});
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [recentTorchEvent, setRecentTorchEvent] = useState<{
    target: number;
    line: number;
    type: 'ignite' | 'already_lit' | 'out_of_range';
  } | null>(null);
  const [moment, setMoment] = useState<ArenaMoment>('idle');
  const [analysis, setAnalysis] = useState<BossFeedbackAnalysis | null>(null);
  const [isPlayingQueue, setIsPlayingQueue] = useState<boolean>(false);
  const [hintOpen, setHintOpen] = useState<boolean>(false);
  const [hintStep, setHintStep] = useState<number>(1);
  const [victoryPanel, setVictoryPanel] = useState<'none' | 'main' | 'variant'>('none');
  const [showCompareSpell, setShowCompareSpell] = useState<boolean>(false);
  const [showPracticePicker, setShowPracticePicker] = useState<boolean>(false);
  const [showSpellGuide, setShowSpellGuide] = useState<boolean>(true);
  const [runCountByStage, setRunCountByStage] = useState<Record<BossStageId, number>>({
    phase1: 0,
    phase2: 0,
    variant: 0,
  });
  const [inspectedTorch, setInspectedTorch] = useState<{
    num: number;
    isLinked: boolean;
    isLit: boolean;
  } | null>(null);
  const [undoStack, setUndoStack] = useState<string[]>([]);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const playbackCancelRef = useRef<boolean>(false);
  const skipPlaybackRef = useRef<boolean>(false);
  const introPlayedRef = useRef<boolean>(false);

  const playBossSfx = useCallback(
    (type: SoundEffectType) => {
      playSfx(type, bossProgress.soundEnabled, state.settings.soundVolume || 0.35);
    },
    [bossProgress.soundEnabled, state.settings.soundVolume]
  );

  // 입장 즉시 Pyodide 워커 백그라운드 프리로드 (체감 대기 시간 최소화)
  useEffect(() => {
    const unsub = pythonRunner.subscribeStatus(setRunnerStatus);
    pythonRunner.preload();
    return () => {
      unsub();
      playbackCancelRef.current = true;
    };
  }, []);

  // 첫 진입 사건 연출: 평타가 방어막에 튕기는 짧은 순간 (1회)
  useEffect(() => {
    if (introPlayedRef.current) return;
    introPlayedRef.current = true;

    if (!bossProgress.hasStarted) {
      onUpdateBossProgress((prev) => ({
        ...prev,
        hasStarted: true,
        updatedAt: new Date().toISOString(),
      }));
    }

    if (stageId === 'phase1' && !reducedMotion) {
      setMoment('intro_bounce');
      const timer = window.setTimeout(() => {
        setMoment((cur) => (cur === 'intro_bounce' ? 'idle' : cur));
      }, 1350);
      return () => window.clearTimeout(timer);
    }
  }, [bossProgress.hasStarted, onUpdateBossProgress, reducedMotion, stageId]);

  const setStageCode = useCallback(
    (nextCode: string, pushUndo = true) => {
      if (pushUndo && nextCode !== code) {
        setUndoStack((prev) => [...prev.slice(-19), code]);
      }
      onUpdateBossProgress((prev) => ({
        ...prev,
        hasStarted: true,
        codeByStage: {
          ...prev.codeByStage,
          [stageId]: nextCode,
        },
        updatedAt: new Date().toISOString(),
      }));
    },
    [code, onUpdateBossProgress, stageId]
  );

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prevCode = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setStageCode(prevCode, false);
  };

  const toggleSound = () => {
    const nextEnabled = !bossProgress.soundEnabled;
    onUpdateBossProgress((prev) => ({
      ...prev,
      soundEnabled: nextEnabled,
      updatedAt: new Date().toISOString(),
    }));
    if (nextEnabled) {
      playSfx('torch_ignite', true, state.settings.soundVolume || 0.35);
    }
  };

  const resetArenaVisuals = () => {
    setLitTorches([]);
    setDuplicateCounts({});
    setActiveLine(null);
    setRecentTorchEvent(null);
  };

  const switchStage = (nextStage: BossStageId, carriedCode?: string) => {
    playbackCancelRef.current = true;
    setIsPlayingQueue(false);
    resetArenaVisuals();
    setAnalysis(null);
    setHintOpen(false);
    setHintStep(1);
    setVictoryPanel('none');
    setShowCompareSpell(false);
    setShowPracticePicker(false);
    setInspectedTorch(null);
    setMoment('idle');
    setUndoStack([]);

    onUpdateBossProgress((prev) => ({
      ...prev,
      hasStarted: true,
      currentStage: nextStage,
      codeByStage: carriedCode
        ? {
            ...prev.codeByStage,
            [nextStage]: carriedCode,
          }
        : prev.codeByStage,
      updatedAt: new Date().toISOString(),
    }));
  };

  const waitMs = (ms: number) =>
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, ms);
    });

  const handleRunSpell = async () => {
    if (isPlayingQueue || runnerStatus === 'running') return;

    // 모바일에서 실행 시 가상 키보드를 내려 전장 시야 확보
    if (window.innerWidth < 1024 && textareaRef.current) {
      textareaRef.current.blur();
    }

    // 실행 결과는 이번 시도에만 적용: 매 실행 시작 시 현재 방의 횃불 초기화
    playbackCancelRef.current = false;
    skipPlaybackRef.current = false;
    resetArenaVisuals();
    setAnalysis(null);
    setVictoryPanel('none');
    setShowCompareSpell(false);
    setShowPracticePicker(false);
    setInspectedTorch(null);
    setRunCountByStage((prev) => ({ ...prev, [stageId]: (prev[stageId] ?? 0) + 1 }));
    setMoment('running');
    playBossSfx('run');

    const result = await pythonRunner.executeBoss(code, {
      torchCount: stage.torchCount,
      linkedTorches: stage.linkedTorches,
      maxCalls: 50,
    });

    if (playbackCancelRef.current) return;

    const feedback = analyzeBossExecution(stageId, code, result);

    // 문법/런타임 오류 시 실행되지 않은 새 결과를 성공처럼 보여주지 않음
    if (feedback.outcome === 'error') {
      resetArenaVisuals();
      setActiveLine(feedback.errorLine ?? null);
      setMoment('idle');
      setAnalysis(feedback);
      playBossSfx('wrong');
      return;
    }

    // 액션 큐 순차 재생 (6개 이하 250ms, 초과 시 140ms 자동 가속 / reducedMotion 즉시 반영)
    setIsPlayingQueue(true);
    const events: BossActionEvent[] = result.events;
    const stepDelay = reducedMotion ? 0 : events.length > 6 ? 140 : 250;
    const litRunning = new Set<number>();
    const dupRunning: Record<number, number> = {};

    for (let idx = 0; idx < events.length; idx++) {
      if (playbackCancelRef.current) {
        setIsPlayingQueue(false);
        return;
      }
      const ev = events[idx];
      if (!skipPlaybackRef.current && stepDelay > 0) {
        setActiveLine(ev.line);
        setRecentTorchEvent({ target: ev.target, line: ev.line, type: ev.type });
      }

      if (ev.type === 'ignite') {
        litRunning.add(ev.target);
        dupRunning[ev.target] = (dupRunning[ev.target] ?? 0) + 1;
        setLitTorches(Array.from(litRunning).sort((a, b) => a - b));
        setDuplicateCounts({ ...dupRunning });
        if (!skipPlaybackRef.current) {
          playBossSfx(ev.isLinked ? 'beam_break' : 'torch_ignite');
        }
      } else if (ev.type === 'already_lit') {
        dupRunning[ev.target] = (dupRunning[ev.target] ?? 0) + 1;
        setDuplicateCounts({ ...dupRunning });
        if (!skipPlaybackRef.current) {
          playBossSfx('torch_fizzle');
        }
      } else if (ev.type === 'out_of_range') {
        if (!skipPlaybackRef.current) {
          playBossSfx('torch_fizzle');
        }
      }

      if (!skipPlaybackRef.current && stepDelay > 0) {
        await waitMs(stepDelay);
      }
    }

    setLitTorches(result.litTorches);
    setDuplicateCounts(dupRunning);
    setActiveLine(null);
    setRecentTorchEvent(null);
    setIsPlayingQueue(false);
    setAnalysis(feedback);

    // 승리 처리
    if (feedback.outcome === 'victory' || feedback.outcome === 'victory_extra') {
      if (stageId === 'phase1') {
        setMoment('shield_break');
        playBossSfx('shield_crack');
        if (!reducedMotion) await waitMs(460);
        if (playbackCancelRef.current) return;

        setMoment('hero_strike');
        playBossSfx('boss_hit');
        if (!reducedMotion) await waitMs(560);
        if (playbackCancelRef.current) return;

        setMoment('phase2_roar');
        if (!reducedMotion) await waitMs(700);
        if (playbackCancelRef.current) return;

        // 2페이즈로 자연스럽게 전환 (방금 쓴 1페이즈 코드를 그대로 유지!)
        resetArenaVisuals();
        setMoment('idle');
        setHintOpen(false);
        setHintStep(1);
        setAnalysis({
          outcome: 'partial',
          headline: '골렘이 뒤쪽 방의 횃불 6개를 모두 껐어요!',
          subline: '방금 쓴 주문서를 고치거나 이어 써서 6개를 모두 켜보세요.',
          missingLinked: [1, 2, 3, 4, 5, 6],
          litLinked: [],
          litExtra: [],
          outOfRangeNumbers: [],
          highlightAllValidNumbers: false,
          suggestHintPulse: false,
        });

        onUpdateBossProgress((prev) => ({
          ...prev,
          hasStarted: true,
          phase1Cleared: true,
          currentStage: 'phase2',
          codeByStage: {
            ...prev.codeByStage,
            phase1: code,
            phase2: code,
          },
          updatedAt: new Date().toISOString(),
        }));
        return;
      }

      if (stageId === 'phase2') {
        setMoment('shield_break');
        playBossSfx('shield_crack');
        if (!reducedMotion) await waitMs(420);
        if (playbackCancelRef.current) return;

        setMoment('hero_strike');
        playBossSfx('boss_hit');
        if (!reducedMotion) await waitMs(480);
        if (playbackCancelRef.current) return;

        setMoment('defeated');
        playBossSfx('boss_clear');
        setVictoryPanel('main');
        onUpdateBossProgress((prev) => ({
          ...prev,
          hasStarted: true,
          phase1Cleared: true,
          mainCleared: true,
          winningSpell: code,
          codeByStage: {
            ...prev.codeByStage,
            phase2: code,
            variant: code,
          },
          updatedAt: new Date().toISOString(),
        }));
        return;
      }

      // variant 승리
      setMoment('shield_break');
      playBossSfx('shield_crack');
      if (!reducedMotion) await waitMs(380);
      if (playbackCancelRef.current) return;

      setMoment('hero_strike');
      playBossSfx('boss_hit');
      if (!reducedMotion) await waitMs(420);
      if (playbackCancelRef.current) return;

      setMoment('defeated');
      playBossSfx('boss_clear');
      setVictoryPanel('variant');
      const cleanClear = feedback.outcome === 'victory';
      onUpdateBossProgress((prev) => ({
        ...prev,
        hasStarted: true,
        variantCleared: true,
        variantCleanCleared: prev.variantCleanCleared || cleanClear,
        variantWinningSpell: code,
        codeByStage: {
          ...prev.codeByStage,
          variant: code,
        },
        updatedAt: new Date().toISOString(),
      }));
      return;
    }

    // 부분 성공 / 빈 실행
    setMoment('idle');
    if (feedback.outcome === 'empty') {
      playBossSfx('torch_fizzle');
    }
  };

  const handleStopOrSkip = () => {
    if (runnerStatus === 'running') {
      pythonRunner.stopExecution();
      return;
    }
    if (isPlayingQueue) {
      skipPlaybackRef.current = true;
    }
  };

  // 모바일/태블릿 단축 토큰 삽입 (커서 위치 기준)
  const insertToken = (token: string, cursorBackOffset = 0) => {
    const el = textareaRef.current;
    if (!el) {
      setStageCode(code + token);
      return;
    }
    const start = el.selectionStart ?? code.length;
    const end = el.selectionEnd ?? code.length;
    const next = code.slice(0, start) + token + code.slice(end);
    setStageCode(next);
    const nextPos = start + token.length - cursorBackOffset;
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(nextPos, nextPos);
    });
  };

  // 에디터 편의 키 입력 (Tab 4칸, '(' 자동 닫기, ':' + Enter 자동 들여쓰기, Ctrl/Cmd+Enter 실행)
  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;

    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunSpell();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const next = code.slice(0, start) + '    ' + code.slice(end);
      setStageCode(next);
      window.requestAnimationFrame(() => {
        el.setSelectionRange(start + 4, start + 4);
      });
      return;
    }

    if (e.key === '(' && start === end) {
      e.preventDefault();
      const next = code.slice(0, start) + '()' + code.slice(end);
      setStageCode(next);
      window.requestAnimationFrame(() => {
        el.setSelectionRange(start + 1, start + 1);
      });
      return;
    }

    if (e.key === 'Enter') {
      const lineStart = code.lastIndexOf('\n', start - 1) + 1;
      const currentLine = code.slice(lineStart, start);
      const baseIndent = currentLine.match(/^(\s*)/)?.[1] ?? '';
      const trimmed = currentLine.trimEnd();
      const extraIndent = trimmed.endsWith(':') ? '    ' : '';
      if (baseIndent.length > 0 || extraIndent.length > 0) {
        e.preventDefault();
        const insertStr = '\n' + baseIndent + extraIndent;
        const next = code.slice(0, start) + insertStr + code.slice(end);
        setStageCode(next);
        const nextPos = start + insertStr.length;
        window.requestAnimationFrame(() => {
          el.setSelectionRange(nextPos, nextPos);
        });
      }
    }
  };

  // 주문서 마지막 줄 아래에 새 명령어 한 줄을 깔끔하게 추가 (자동 실행은 하지 않음)
  const appendSpellLine = (lineText: string) => {
    playBossSfx('click');
    const trimmedRight = code.replace(/\s+$/, '');
    const next = trimmedRight.length > 0 ? `${trimmedRight}\n${lineText}\n` : `${lineText}\n`;
    setStageCode(next);
    window.requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(next.length, next.length);
      }
    });
  };

  const hints = getBossHints(stageId, analysis);
  const currentRunCount = runCountByStage[stageId] ?? 0;
  const codeLines = code.split('\n');
  const bossMaxHp = stageId === 'variant' ? 1 : 2;
  const bossHp =
    moment === 'defeated'
      ? 0
      : stageId === 'phase1'
      ? moment === 'hero_strike' || moment === 'phase2_roar'
        ? 1
        : 2
      : 1;

  const isBusy = isPlayingQueue || runnerStatus === 'running';
  const engineLabel =
    runnerStatus === 'ready'
      ? '룬 엔진 준비됨'
      : runnerStatus === 'running'
      ? '주문 실행 중...'
      : '룬 엔진 깨우는 중...';

  const clearedCompact = isCompactLoopSolution(code);

  return (
    <div className="space-y-4">
      {/* 상단 콤팩트 보스전 헤더 */}
      <div className="pixel-panel px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              playBossSfx('click');
              onBackToGuild();
            }}
            className="pixel-btn px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
          >
            <ArrowLeft size={14} /> 길드로
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-sm text-[#ffae63] inline-flex items-center gap-1">
                <Flame size={15} /> 잿불 골렘
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-black/30 text-[var(--text-sub)] border border-[var(--border-subtle)]">
                {stage.title}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* 엔진 상태 표시 */}
          <span
            className="text-[11px] font-pixel px-2 py-1 rounded border"
            style={{
              borderColor:
                runnerStatus === 'ready' ? 'var(--accent-emerald)' : 'var(--border-pixel)',
              backgroundColor:
                runnerStatus === 'ready' ? 'var(--accent-emerald-bg)' : 'var(--bg-card)',
              color: runnerStatus === 'ready' ? 'var(--accent-emerald)' : 'var(--text-sub)',
            }}
          >
            {engineLabel}
          </span>

          {/* 효과음 선택 ON/OFF (기본 무음!) */}
          <button
            type="button"
            onClick={toggleSound}
            className="pixel-btn px-2.5 py-1.5 text-xs inline-flex items-center gap-1.5"
            title={bossProgress.soundEnabled ? '효과음 끄기' : '효과음 켜기 (기본 무음)'}
            aria-pressed={bossProgress.soundEnabled}
          >
            {bossProgress.soundEnabled ? (
              <>
                <Volume2 size={14} className="text-[var(--accent-gold)]" />
                <span className="hidden sm:inline">효과음 ON</span>
              </>
            ) : (
              <>
                <VolumeX size={14} className="text-[var(--text-muted)]" />
                <span className="hidden sm:inline">무음</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 본편 PC 좌우 분할 / 모바일 상하 분할 */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-4 items-start">
        {/* 좌측(모바일 상단): 전장 + 실시간 1줄 결과 바 */}
        <div className="space-y-3">
          <EmberGolemArena
            stage={stage}
            loadout={state.equipped}
            adventurerName={state.adventurerName}
            litTorches={litTorches}
            duplicateCounts={duplicateCounts}
            recentTorchEvent={recentTorchEvent}
            highlightAllValidNumbers={Boolean(analysis?.highlightAllValidNumbers)}
            moment={moment}
            bossHp={bossHp}
            bossMaxHp={bossMaxHp}
            reducedMotion={reducedMotion}
            inspectedTorch={inspectedTorch?.num ?? null}
            onInspectTorch={(num, isLinked, isLit) => {
              playBossSfx('click');
              setInspectedTorch({ num, isLinked, isLit });
            }}
          />

          {/* 횃불 클릭 시 뜨는 친절한 주문 도우미 바 */}
          {inspectedTorch && (
            <div className="pixel-panel px-3.5 py-2.5 border-2 border-[#38bdf8] bg-[#0f1d2b]/90 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="text-[#e0f2fe] leading-relaxed">
                {inspectedTorch.isLit ? (
                  <span>
                    ✅ <strong>{inspectedTorch.num}번 횃불</strong>은 방금 실행으로 이미 켜졌어요!
                  </span>
                ) : inspectedTorch.isLinked ? (
                  <span>
                    🔥 <strong>{inspectedTorch.num}번 횃불</strong>은 방어막과 빛줄기로 이어져 있어요.
                    주문서에{' '}
                    <code className="px-1.5 py-0.5 rounded bg-black/40 text-[#ffd47a]">
                      ignite({inspectedTorch.num})
                    </code>
                    을 적고 <strong>[룬 실행]</strong>을 누르면 불이 켜져요!
                  </span>
                ) : (
                  <span>
                    ℹ️ <strong>{inspectedTorch.num}번 횃불</strong>은 방어막과 연결되지 않았어요.
                    빛줄기가 이어진 <strong>2 · 4 · 6번</strong> 횃불을 확인해 보세요!
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {!inspectedTorch.isLit && inspectedTorch.isLinked && (
                  <button
                    type="button"
                    onClick={() => appendSpellLine(`ignite(${inspectedTorch.num})`)}
                    className="pixel-btn px-2.5 py-1 text-[11px] font-semibold border-[var(--accent-gold)] text-[var(--accent-gold)]"
                  >
                    + 주문서에 ignite({inspectedTorch.num}) 넣기
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setInspectedTorch(null)}
                  className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] px-1"
                >
                  닫기
                </button>
              </div>
            </div>
          )}

          {/* 전장 1줄 상황 안내 (실패 팝업 없이 여기서 결과를 바로 읽고 곧장 수정!) */}
          <div
            className="pixel-panel px-4 py-3 border-2 transition-colors"
            style={{
              borderColor:
                analysis?.outcome === 'victory' || analysis?.outcome === 'victory_extra'
                  ? 'var(--accent-emerald)'
                  : analysis?.outcome === 'error'
                  ? '#d98c38'
                  : analysis?.outcome === 'partial'
                  ? 'var(--accent-gold)'
                  : 'var(--border-strong)',
              backgroundColor:
                analysis?.outcome === 'victory' || analysis?.outcome === 'victory_extra'
                  ? 'rgba(22, 46, 36, 0.72)'
                  : analysis?.outcome === 'error'
                  ? 'rgba(48, 30, 18, 0.78)'
                  : 'var(--bg-panel)',
            }}
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[var(--text-main)] leading-snug">
                  {analysis
                    ? analysis.headline
                    : moment === 'intro_bounce'
                    ? '공격이 골렘의 화염 방어막에 튕겨 나갔어요!'
                    : stage.introLine}
                </p>
                {analysis?.subline && (
                  <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                    {analysis.subline}
                  </p>
                )}
              </div>

              {analysis?.errorLine && (
                <span className="shrink-0 font-pixel text-[11px] px-2 py-0.5 rounded bg-[#472b16] text-[#ffd47a] border border-[#b37432]">
                  {analysis.errorLine}번째 줄
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 우측(모바일 하단): 주문서 또는 승리 카드 */}
        <div className="space-y-3">
          {victoryPanel !== 'none' ? (
            /* ── 승리 화면 (성적표 없음 · 내 주문 · 클리어 유저 전용 2줄 비교 · 3가지 선택) ── */
            <div className="pixel-panel p-4 sm:p-5 space-y-4 border-2 border-[var(--accent-emerald)]">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-pixel text-xs px-2.5 py-1 rounded bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)]">
                  <Sparkles size={13} />
                  {victoryPanel === 'main' ? '잿불 골렘 격파!' : '변형 방 봉인 해제!'}
                </div>
                <h2 className="text-lg font-bold text-[var(--text-main)]">
                  {victoryPanel === 'main'
                    ? '내 주문으로 잿불 골렘을 쓰러뜨렸어요'
                    : analysis?.outcome === 'victory_extra'
                    ? '봉인 해제! 이번엔 연결된 세 개만 켜볼까요?'
                    : '빛줄기가 이어진 2 · 4 · 6번만 정확히 켰어요!'}
                </h2>
                <p className="text-xs text-[var(--text-sub)]">
                  방금 보스를 쓰러뜨린 코드는 아래 <strong>‘내 주문’</strong>으로 저장됐어요.
                </p>
              </div>

              {/* 내 주문 카드 */}
              <div className="rounded border-2 border-[var(--border-pixel)] bg-[var(--bg-code)] p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-pixel text-[var(--accent-gold)]">내 주문 (저장됨)</span>
                  {clearedCompact && (
                    <span className="px-2 py-0.5 rounded bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)] font-medium">
                      길드 마법사급 2줄 주문!
                    </span>
                  )}
                </div>
                <pre className="text-xs font-mono text-[#ebeef5] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {code.trim()}
                </pre>
              </div>

              {/* 클리어 유저 전용 2줄 주문 비교 (깬 유저에게만 승리 화면에서 공개!) */}
              {!clearedCompact && (
                <div className="rounded border border-[var(--border-strong)] bg-black/20 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      setShowCompareSpell((v) => !v);
                    }}
                    className="w-full px-3 py-2 text-xs font-medium text-[var(--accent-gold)] flex items-center justify-between hover:bg-white/5 transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles size={13} /> 길드 마법사의 2줄 주문 구경하기 (클리어 전용)
                    </span>
                    {showCompareSpell ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  {showCompareSpell && (
                    <div className="px-3 pb-3 pt-1 border-t border-[var(--border-subtle)] space-y-1.5">
                      <pre className="text-xs font-mono text-[#ffd87a] bg-[var(--bg-code)] p-2.5 rounded border border-[var(--border-pixel)] overflow-x-auto">
                        {stage.compactSolution}
                      </pre>
                      <p className="text-[11px] text-[var(--text-sub)]">
                        {stage.compactSolutionNote}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 승리 후 3가지 선택지 */}
              <div className="space-y-2 pt-1">
                {victoryPanel === 'main' ? (
                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      switchStage('variant', code);
                    }}
                    className="w-full pixel-btn pixel-btn-primary px-4 py-3 text-left flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-bold flex items-center gap-1.5">
                        <Swords size={15} /> 변형 방 도전
                      </div>
                      <div className="text-[11px] opacity-85 mt-0.5">
                        횃불 6개 중 2 · 4 · 6번만 방어막에 연결 · 내 주문 그대로 들고 입장
                      </div>
                    </div>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      switchStage('variant', code);
                    }}
                    className="w-full pixel-btn pixel-btn-primary px-4 py-2.5 text-sm font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw size={15} />
                    {analysis?.outcome === 'victory_extra'
                      ? '연결된 2 · 4 · 6번 세 개만 켜보기'
                      : '변형 방 다시 도전 (코드 유지)'}
                  </button>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      setShowPracticePicker((v) => !v);
                    }}
                    className="pixel-btn px-3 py-2.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <BookOpen size={14} /> 막힌 것만 연습
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      onBackToGuild();
                    }}
                    className="pixel-btn px-3 py-2.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <ArrowLeft size={14} /> 길드로 돌아가기
                  </button>
                </div>

                {/* 막힌 것만 연습: 기존 720문제 중 반복문·range 3문제 바로 연결 */}
                {showPracticePicker && (
                  <div className="rounded border-2 border-[var(--border-pixel)] bg-black/25 p-3 space-y-2">
                    <div className="text-xs font-semibold text-[var(--accent-gold)]">
                      방금 헷갈린 반복문 · range 개념만 골라 연습해요
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      연습을 마치고 돌아와도 지금 주문서와 진행 상태가 그대로 남아 있어요.
                    </p>
                    <div className="space-y-1.5">
                      {BOSS_PRACTICE_QUESTS.map((pq) => (
                        <button
                          key={pq.questId}
                          type="button"
                          onClick={() => {
                            playBossSfx('click');
                            onOpenPracticeQuest(pq.questId);
                          }}
                          className="w-full text-left rounded border border-[var(--border-strong)] hover:border-[var(--accent-gold)] bg-[var(--bg-card)] px-3 py-2 transition-colors"
                        >
                          <div className="text-xs font-semibold text-[var(--text-main)]">
                            [{pq.questId}] {pq.label}
                          </div>
                          <div className="text-[11px] text-[var(--text-sub)] mt-0.5">
                            {pq.reason}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* ── 룬 주문서 에디터 패널 ── */
            <div className="pixel-panel p-3.5 sm:p-4 space-y-3">
              {/* 실시간 단계별 [지금 할 일] 친절 가이드 카드 */}
              <div
                className="rounded border-2 px-3.5 py-3 space-y-2"
                style={{
                  borderColor:
                    analysis?.outcome === 'error'
                      ? '#d98c38'
                      : 'var(--accent-gold)',
                  backgroundColor:
                    analysis?.outcome === 'error'
                      ? 'rgba(54, 32, 18, 0.85)'
                      : 'rgba(42, 34, 20, 0.85)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-[11px] px-2 py-0.5 rounded bg-[var(--accent-gold)] text-[#1a140c]">
                    {analysis?.outcome === 'error'
                      ? `⚠ ${analysis.errorLine ?? 1}번째 줄 고치기`
                      : stageId === 'phase1' && currentRunCount === 0
                      ? 'STEP 1 · 먼저 눌러보기'
                      : stageId === 'phase1'
                      ? 'STEP 2 · 꺼진 횃불 추가하기'
                      : stageId === 'phase2'
                      ? '2페이즈 · 횃불 6개 모두 켜기'
                      : '변형 방 · 2 · 4 · 6번만 켜기'}
                  </span>
                  {bossProgress.mainCleared && stageId !== 'variant' && (
                    <button
                      type="button"
                      onClick={() => switchStage('variant', bossProgress.winningSpell ?? code)}
                      className="text-[11px] text-[var(--accent-gold)] hover:underline"
                    >
                      변형 방 바로 가기 →
                    </button>
                  )}
                </div>

                {/* 상황별 지금 당장 할 행동 안내 */}
                {analysis?.outcome === 'error' ? (
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[#ffe09e]">{analysis.headline}</div>
                    <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                      아래 주문서에서 노랗게 표시된 <strong>{analysis.errorLine ?? 1}번째 줄</strong>만 고치고
                      다시 <strong>[▶ 룬 실행]</strong>을 눌러보세요. (실패해도 패널티는 없어요!)
                    </p>
                  </div>
                ) : stageId === 'phase1' && currentRunCount === 0 ? (
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[var(--text-main)]">
                      코드를 안 고쳐도 돼요! 먼저 아래 <span className="text-[var(--accent-gold)]">[▶ 룬 실행]</span> 버튼을 눌러보세요.
                    </div>
                    <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                      주문서에 이미 적힌{' '}
                      <code className="px-1 py-0.5 rounded bg-black/40 text-[#ffd47a]">ignite(1)</code>이
                      <strong> 1번 횃불을 켜는 파이썬 명령어</strong>예요. 실행을 누르면 왼쪽 전장에서
                      1번 횃불에 불이 붙는 걸 바로 볼 수 있어요!
                    </p>
                  </div>
                ) : stageId === 'phase1' ? (
                  <div className="space-y-2">
                    <div className="text-sm font-bold text-[var(--text-main)]">
                      {analysis?.missingLinked.length
                        ? `잘했어요! 이제 꺼진 ${analysis.missingLinked.join(' · ')}번 횃불도 켜볼까요?`
                        : '1번, 2번, 3번 횃불을 모두 켜면 방어막이 깨져요!'}
                    </div>
                    <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                      아래 주문서 맨 끝에서 <strong>엔터(줄바꿈)</strong>를 누르고, 꺼진 번호를 넣어{' '}
                      <code className="px-1 py-0.5 rounded bg-black/40 text-[#ffd47a]">ignite(2)</code>,{' '}
                      <code className="px-1 py-0.5 rounded bg-black/40 text-[#ffd47a]">ignite(3)</code>을
                      한 줄씩 더 적은 뒤 다시 <strong>[▶ 룬 실행]</strong>을 누르세요!
                    </p>
                    {analysis && analysis.missingLinked.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[11px] text-[var(--text-muted)]">직접 치기 어렵다면:</span>
                        {analysis.missingLinked.map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => appendSpellLine(`ignite(${num})`)}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-black/35 border border-[#a8823c] text-[#ffd47a] hover:bg-black/55"
                          >
                            + ignite({num}) 줄 추가
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : stageId === 'phase2' ? (
                  <div className="space-y-1.5">
                    <div className="text-sm font-bold text-[var(--text-main)]">
                      {analysis && analysis.missingLinked.length === 1 && analysis.missingLinked[0] === 6
                        ? '거의 다 왔어요! 마지막 6번 횃불 하나만 남았어요.'
                        : '1번부터 6번까지 횃불 6개를 모두 켜서 골렘을 격파하세요!'}
                    </div>
                    <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                      {analysis && analysis.missingLinked.length === 1 && analysis.missingLinked[0] === 6 ? (
                        <>
                          파이썬의 <code className="px-1 rounded bg-black/40 text-[#8ce4ff]">range(1, 6)</code>은
                          1~5까지만 세고 멈춰요. 6번까지 켜려면 끝 숫자를 <strong>1 크게</strong> 바꿔보세요!
                        </>
                      ) : (
                        <>
                          <strong>방법 ①</strong> 기존 3줄 밑에 <code className="px-1 rounded bg-black/40 text-[#ffd47a]">ignite(4)~ignite(6)</code>을 직접 이어 써도 승리해요.
                          <br />
                          <strong>방법 ②</strong> 더 편하게 아래 <strong>‘반복문(for)’</strong> 2줄로 한 번에 켤 수도 있어요!
                        </>
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="text-sm font-bold text-[var(--text-main)]">
                      방어막과 빛줄기로 이어진 2 · 4 · 6번 횃불만 켜보세요!
                    </div>
                    <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                      <strong>방법 ①</strong>{' '}
                      <code className="px-1 rounded bg-black/40 text-[#ffd47a]">ignite(2)</code>,{' '}
                      <code className="px-1 rounded bg-black/40 text-[#ffd47a]">ignite(4)</code>,{' '}
                      <code className="px-1 rounded bg-black/40 text-[#ffd47a]">ignite(6)</code> 세 줄을 직접 쓰기
                      <br />
                      <strong>방법 ②</strong>{' '}
                      <code className="px-1 rounded bg-black/40 text-[#8ce4ff]">for i in range(2, 7, 2):</code>로 2씩 건너뛰며 켜기
                    </p>
                  </div>
                )}
              </div>

              {/* 초보자용 '쓸 수 있는 주문 설명' 접이식 카드 (기본 펼침!) */}
              <div className="rounded border border-[var(--border-strong)] bg-black/25 overflow-hidden">
                <button
                  type="button"
                  onClick={() => {
                    playBossSfx('click');
                    setShowSpellGuide((v) => !v);
                  }}
                  className="w-full px-3 py-2 text-xs font-semibold text-[var(--text-main)] flex items-center justify-between hover:bg-white/5"
                >
                  <span className="inline-flex items-center gap-1.5">
                    📖 이 보스전에서 쓸 수 있는 파이썬 주문 설명
                  </span>
                  {showSpellGuide ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {showSpellGuide && (
                  <div className="px-3 pb-2.5 pt-1 border-t border-[var(--border-subtle)] space-y-2 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <code className="font-mono text-[#ffd47a] font-semibold">ignite(번호)</code>
                        <span className="text-[var(--text-sub)]">
                          {' '}— 괄호 안 숫자에 해당하는 횃불에 불을 붙여요.
                        </span>
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          예시: <code>ignite(1)</code> → 1번 켜기 · <code>ignite(2)</code> → 2번 켜기
                        </div>
                      </div>
                    </div>

                    {stageId !== 'phase1' && (
                      <div className="pt-1.5 border-t border-white/10 space-y-1">
                        <div>
                          <code className="font-mono text-[#8ce4ff] font-semibold">
                            {stageId === 'variant'
                              ? 'for i in range(시작, 끝, 간격):'
                              : 'for i in range(시작, 끝):'}
                          </code>
                          <span className="text-[var(--text-sub)]">
                            {stageId === 'variant'
                              ? ' — 간격만큼 건너뛰며 반복해요. (끝 숫자 바로 앞까지!)'
                              : ' — 시작부터 끝 바로 앞 숫자까지 반복해요.'}
                          </span>
                        </div>
                        <pre className="text-[11px] font-mono bg-[var(--bg-code)] px-2.5 py-1.5 rounded border border-white/10 text-[#d8e8ff]">
                          {stageId === 'variant'
                            ? '# 예시: 2, 4만 켜고 싶다면 (끝을 5로 적고 2씩 건너뛰기)\nfor i in range(2, 5, 2):\n    ignite(i)  # 앞 4칸 띄어쓰기!'
                            : '# 예시: 1, 2, 3번을 한 번에 켜려면 (끝을 4로 적기)\nfor i in range(1, 4):\n    ignite(i)  # 앞 4칸 띄어쓰기!'}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 모바일·태블릿 단축 입력 바 (키보드 위에서 실행 버튼까지 한 손에 닿도록 우측 고정!) */}
              <div className="flex items-center justify-between gap-1.5 flex-wrap bg-black/25 p-1.5 rounded border border-[var(--border-subtle)]">
                <div className="flex items-center gap-1 flex-wrap">
                  <button
                    type="button"
                    onClick={() => insertToken('ignite()', 1)}
                    className="px-2 py-1 rounded text-[11px] font-mono bg-[var(--bg-card)] border border-[var(--border-strong)] text-[#ffd47a] hover:border-[var(--accent-gold)]"
                  >
                    ignite( )
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertToken(
                        stageId === 'variant'
                          ? 'for i in range(2, 7, 2):\n    '
                          : 'for i in range(1, 7):\n    ',
                        0
                      )
                    }
                    className="px-2 py-1 rounded text-[11px] font-mono bg-[var(--bg-card)] border border-[var(--border-strong)] text-[#8ce4ff] hover:border-[var(--accent-gold)]"
                  >
                    for i in range
                  </button>
                  <button
                    type="button"
                    onClick={() => insertToken('    ', 0)}
                    className="px-2 py-1 rounded text-[11px] font-mono bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-sub)] hover:border-[var(--accent-gold)]"
                    title="들여쓰기 4칸"
                  >
                    ⇥ 4칸
                  </button>
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={undoStack.length === 0}
                    className="px-2 py-1 rounded text-[11px] bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-sub)] disabled:opacity-35"
                    title="직전 코드로 되돌리기"
                  >
                    <Undo2 size={12} />
                  </button>
                </div>

                {/* 모바일 키보드 올라왔을 때도 바로 누르는 상단 미니 실행 버튼 */}
                <button
                  type="button"
                  onClick={isBusy ? handleStopOrSkip : handleRunSpell}
                  className="sm:hidden pixel-btn pixel-btn-primary px-2.5 py-1 text-xs font-bold inline-flex items-center gap-1"
                >
                  {isBusy ? <Square size={11} /> : <Play size={11} />}
                  {isBusy ? '중지' : '룬 실행'}
                </button>
              </div>

              {/* 줄 번호 + 실행/오류 줄 하이라이트 코드 입력칸 */}
              <div className="relative rounded border-2 border-[var(--border-pixel)] bg-[var(--bg-code)] overflow-hidden">
                <div className="flex">
                  {/* 줄 번호 컬럼 */}
                  <div
                    className="select-none py-3 px-2 text-right font-mono text-xs leading-[1.65] border-r border-white/10 bg-black/25 min-w-[2.4rem]"
                    aria-hidden="true"
                  >
                    {Array.from({ length: Math.max(5, codeLines.length) }, (_, idx) => {
                      const lineNo = idx + 1;
                      const isErr = analysis?.errorLine === lineNo;
                      const isExec = activeLine === lineNo;
                      return (
                        <div
                          key={lineNo}
                          className="px-1 rounded-sm"
                          style={{
                            backgroundColor: isErr
                              ? 'rgba(230, 145, 56, 0.35)'
                              : isExec
                              ? 'rgba(242, 184, 75, 0.28)'
                              : 'transparent',
                            color: isErr
                              ? '#ffd47a'
                              : isExec
                              ? '#ffe484'
                              : 'var(--text-muted)',
                            fontWeight: isErr || isExec ? 700 : 400,
                          }}
                        >
                          {lineNo}
                        </div>
                      );
                    })}
                  </div>

                  {/* 실제 파이썬 주문서 입력창 */}
                  <textarea
                    ref={textareaRef}
                    value={code}
                    onChange={(e) => setStageCode(e.target.value)}
                    onKeyDown={handleEditorKeyDown}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    rows={Math.max(5, Math.min(10, codeLines.length + 1))}
                    className="code-editor-textarea w-full p-3 text-sm resize-y border-0 outline-none"
                    placeholder="ignite(1)"
                    aria-label="파이썬 룬 주문서"
                  />
                </div>
              </div>

              {/* 하단 액션 버튼: [힌트] · [초기화] · [룬 실행] */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      setHintOpen((v) => !v);
                    }}
                    className="pixel-btn px-3 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
                    style={{
                      borderColor:
                        analysis?.suggestHintPulse && !hintOpen
                          ? 'var(--accent-gold)'
                          : undefined,
                      color:
                        analysis?.suggestHintPulse && !hintOpen
                          ? 'var(--accent-gold)'
                          : undefined,
                    }}
                  >
                    <Lightbulb size={14} />
                    힌트 {hintOpen ? '닫기' : ''}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      setStageCode('');
                    }}
                    className="pixel-btn px-2.5 py-2 text-xs text-[var(--text-sub)]"
                    title="입력칸 비우기 (되돌리기 가능)"
                  >
                    비우기
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playBossSfx('click');
                      setShowPracticePicker((v) => !v);
                    }}
                    className="pixel-btn px-2.5 py-2 text-xs text-[var(--text-sub)] inline-flex items-center gap-1"
                    title="반복문 개념만 빠르게 연습하고 돌아오기"
                  >
                    <BookOpen size={13} /> 연습
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {isPlayingQueue && (
                    <button
                      type="button"
                      onClick={handleStopOrSkip}
                      className="pixel-btn px-3 py-2 text-xs inline-flex items-center gap-1"
                    >
                      <FastForward size={13} /> 바로 보기
                    </button>
                  )}

                  {runnerStatus === 'running' ? (
                    <button
                      type="button"
                      onClick={handleStopOrSkip}
                      className="pixel-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 border-[#c95b5b] text-[#ff9b9b]"
                    >
                      <Square size={13} /> 실행 중지
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRunSpell}
                      disabled={isPlayingQueue}
                      className={`pixel-btn pixel-btn-primary px-5 py-2 text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-60 ${
                        stageId === 'phase1' && currentRunCount === 0
                          ? 'ring-2 ring-[#ffe484] ring-offset-2 ring-offset-[#151923]'
                          : ''
                      }`}
                    >
                      <Play size={14} />
                      {stageId === 'phase1' && currentRunCount === 0
                        ? '룬 실행 (먼저 눌러보기!)'
                        : '룬 실행'}
                    </button>
                  )}
                </div>
              </div>

              {/* 3단계 무패널티 힌트 (볼 곳 -> 첫 줄 -> 한 단계 더 설명) */}
              {hintOpen && (
                <div className="rounded border-2 border-[#6e5a31] bg-[#1e1a12]/90 p-3 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-sub)]">
                    <span className="font-pixel text-[var(--accent-gold)]">
                      단계별 힌트 (보상 · 기록 차감 없음)
                    </span>
                    <span>
                      {hintStep} / {hints.length}
                    </span>
                  </div>

                  {hints.slice(0, hintStep).map((h) => (
                    <div
                      key={h.step}
                      className="rounded border border-white/10 bg-black/25 p-2.5 space-y-1"
                    >
                      <div className="text-[11px] font-pixel text-[#ffcf70]">{h.tag}</div>
                      <div className="text-xs font-semibold text-[var(--text-main)]">{h.title}</div>
                      <p className="text-xs text-[var(--text-sub)] leading-relaxed">{h.body}</p>
                      {h.codeSnippet && (
                        <div className="pt-1 flex items-center justify-between gap-2">
                          <code className="text-xs font-mono px-2 py-1 rounded bg-[var(--bg-code)] text-[#8ce4ff] border border-white/10">
                            {h.codeSnippet}
                          </code>
                          <button
                            type="button"
                            onClick={() => insertToken(`${h.codeSnippet}\n    `, 0)}
                            className="text-[11px] px-2 py-1 rounded bg-white/10 hover:bg-white/15 text-[var(--accent-gold)]"
                          >
                            주문서에 넣기
                          </button>
                        </div>
                      )}
                    </div>
                  ))}

                  {hintStep < hints.length && (
                    <button
                      type="button"
                      onClick={() => {
                        playBossSfx('click');
                        setHintStep((s) => Math.min(hints.length, s + 1));
                      }}
                      className="text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                    >
                      + 다음 힌트 보기 ({hints[hintStep].tag})
                    </button>
                  )}
                </div>
              )}

              {/* 전투 중 막힌 개념 바로 연습 드로어 */}
              {showPracticePicker && (
                <div className="rounded border-2 border-[var(--border-pixel)] bg-black/25 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--accent-gold)]">
                      막힌 개념만 골라 연습하고 돌아오기
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowPracticePicker(false)}
                      className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    >
                      닫기
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {BOSS_PRACTICE_QUESTS.map((pq) => (
                      <button
                        key={pq.questId}
                        type="button"
                        onClick={() => {
                          playBossSfx('click');
                          onOpenPracticeQuest(pq.questId);
                        }}
                        className="w-full text-left rounded border border-[var(--border-strong)] hover:border-[var(--accent-gold)] bg-[var(--bg-card)] px-3 py-2 transition-colors"
                      >
                        <div className="text-xs font-semibold text-[var(--text-main)]">
                          [{pq.questId}] {pq.label}
                        </div>
                        <div className="text-[11px] text-[var(--text-sub)] mt-0.5">{pq.reason}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
