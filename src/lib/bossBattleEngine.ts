import type { BossExecutionResult } from './pythonRunner';

export type BossStageId = 'phase1' | 'phase2' | 'variant';

export interface BossStageConfig {
  id: BossStageId;
  badge: string;
  title: string;
  goal: string;
  introLine: string;
  torchCount: number;
  linkedTorches: number[];
  defaultCode: string;
  compactSolution: string;
  compactSolutionNote: string;
}

export interface BossHintItem {
  step: 1 | 2 | 3;
  tag: string;
  title: string;
  body: string;
  codeSnippet?: string;
}

export type BossOutcomeKind = 'victory' | 'victory_extra' | 'partial' | 'error' | 'empty';

export interface BossFeedbackAnalysis {
  outcome: BossOutcomeKind;
  headline: string;
  subline?: string;
  errorLine?: number;
  missingLinked: number[];
  litLinked: number[];
  litExtra: number[];
  duplicateTorch?: { target: number; count: number };
  outOfRangeNumbers: number[];
  highlightAllValidNumbers: boolean;
  suggestHintPulse: boolean;
}

export interface BossProgressState {
  hasStarted: boolean;
  currentStage: BossStageId;
  codeByStage: Record<BossStageId, string>;
  phase1Cleared: boolean;
  mainCleared: boolean;
  variantCleared: boolean;
  variantCleanCleared: boolean;
  winningSpell: string | null;
  variantWinningSpell: string | null;
  soundEnabled: boolean; // 기본 무음(false), 원하는 사용자만 ON
  updatedAt: string | null;
}

export interface BossPracticeQuest {
  questId: string;
  label: string;
  reason: string;
}

export const BOSS_STORAGE_KEY = 'pyrpg_ember_golem_v1';

export const EMBER_GOLEM_STAGES: Record<BossStageId, BossStageConfig> = {
  phase1: {
    id: 'phase1',
    badge: '1/2 첫 번째 봉인',
    title: '첫 번째 봉인',
    goal: '빛줄기로 연결된 횃불을 모두 켜세요.',
    introLine: '방어막에 횃불 3개가 빛줄기로 이어져 있어요. 먼저 [룬 실행]을 눌러보세요!',
    torchCount: 3,
    linkedTorches: [1, 2, 3],
    defaultCode: 'ignite(1)\n',
    compactSolution: 'for i in range(1, 4):\n    ignite(i)',
    compactSolutionNote: '1번부터 3번까지 반복문 2줄로도 한 번에 켤 수 있어요.',
  },
  phase2: {
    id: 'phase2',
    badge: '2/2 두 번째 봉인',
    title: '두 번째 봉인',
    goal: '빛줄기로 연결된 횃불 6개를 모두 켜세요.',
    introLine: '골렘이 뒤쪽 방의 횃불 6개를 모두 껐어요! 주문서를 고쳐 다시 실행해 보세요.',
    torchCount: 6,
    linkedTorches: [1, 2, 3, 4, 5, 6],
    defaultCode: 'ignite(1)\nignite(2)\nignite(3)\n',
    compactSolution: 'for i in range(1, 7):\n    ignite(i)',
    compactSolutionNote: 'range(1, 7)은 1부터 6까지 반복해 2줄만으로 횃불 6개를 모두 켭니다.',
  },
  variant: {
    id: 'variant',
    badge: '변형 방 · 선택 봉인',
    title: '변형 방 (2 · 4 · 6번)',
    goal: '빛줄기로 방어막에 연결된 횃불(2 · 4 · 6번)을 켜세요.',
    introLine: '횃불은 6개지만 2 · 4 · 6번만 방어막에 연결되어 있어요! 필요한 대상만 골라 켜보세요.',
    torchCount: 6,
    linkedTorches: [2, 4, 6],
    defaultCode: 'for i in range(1, 7):\n    ignite(i)\n',
    compactSolution: 'for i in range(2, 7, 2):\n    ignite(i)',
    compactSolutionNote: 'range(2, 7, 2)는 2부터 6까지 2씩 건너뛰며 2 · 4 · 6번만 정확히 켭니다.',
  },
};

export const BOSS_PRACTICE_QUESTS: BossPracticeQuest[] = [
  {
    questId: '1-32',
    label: 'range(시작, 끝, 증감) 짝수 합',
    reason: 'range 끝 번호와 2씩 건너뛰는 범위 감각 잡기',
  },
  {
    questId: '1-33',
    label: 'for · range 구구단 3단 출력',
    reason: 'for i in range(1, N): 반복문 기본 뼈대 익히기',
  },
  {
    questId: '1-31',
    label: 'for문으로 코인 합계 구하기',
    reason: '반복문 블록과 들여쓰기(4칸) 감각 다지기',
  },
];

export function createInitialBossProgress(): BossProgressState {
  return {
    hasStarted: false,
    currentStage: 'phase1',
    codeByStage: {
      phase1: EMBER_GOLEM_STAGES.phase1.defaultCode,
      phase2: EMBER_GOLEM_STAGES.phase2.defaultCode,
      variant: EMBER_GOLEM_STAGES.variant.defaultCode,
    },
    phase1Cleared: false,
    mainCleared: false,
    variantCleared: false,
    variantCleanCleared: false,
    winningSpell: null,
    variantWinningSpell: null,
    soundEnabled: false, // 기본 무음 (사용자 선택 ON)
    updatedAt: null,
  };
}

export function loadBossProgress(): BossProgressState {
  try {
    const raw = window.localStorage.getItem(BOSS_STORAGE_KEY);
    if (!raw) return createInitialBossProgress();
    const parsed = JSON.parse(raw) as Partial<BossProgressState>;
    const base = createInitialBossProgress();
    return {
      ...base,
      ...parsed,
      codeByStage: {
        ...base.codeByStage,
        ...(parsed.codeByStage ?? {}),
      },
      soundEnabled: parsed.soundEnabled === true,
    };
  } catch {
    return createInitialBossProgress();
  }
}

export function saveBossProgress(progress: BossProgressState) {
  try {
    window.localStorage.setItem(BOSS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // 스토리지 제한 환경에서는 조용히 무시
  }
}

export function getResumeStageLabel(progress: BossProgressState): string {
  if (progress.currentStage === 'variant') return '변형 방(2 · 4 · 6번)에서 이어서 도전';
  if (progress.currentStage === 'phase2') return '두 번째 봉인에서 이어서 도전';
  return '첫 번째 봉인에서 이어서 도전';
}

export function countMeaningfulLines(code: string): number {
  return code
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#')).length;
}

export function isCompactLoopSolution(code: string): boolean {
  const lines = countMeaningfulLines(code);
  return lines <= 3 && /\bfor\s+\w+\s+in\b/.test(code);
}

function translateBossError(code: string, result: BossExecutionResult): { headline: string; line: number } {
  if (result.stopped) {
    return {
      headline: '실행을 중단했어요. 코드와 진행은 그대로 남아 있어요.',
      line: 1,
    };
  }
  if (result.timedOut || result.loopLimited) {
    return {
      headline: '실행이 너무 오래 걸려 중단했어요. 반복 횟수를 확인해 보세요.',
      line: 1,
    };
  }

  const err = result.error;
  if (!err) {
    return { headline: '실행 중 알 수 없는 문제가 생겼어요. 코드를 다시 확인해 보세요.', line: 1 };
  }

  const line = Math.max(1, err.line || 1);
  const codeLines = code.split('\n');
  const rawLine = (codeLines[line - 1] ?? '').trim();
  const prevLine = (codeLines[line - 2] ?? '').trim();

  if (err.type === 'InvalidTorchArg') {
    return {
      headline: `횃불 번호는 숫자(1, 2, 3...)로 넣어주세요. (${err.message} 대신 숫자 입력)`,
      line,
    };
  }

  if (err.type === 'IndentationError') {
    if (/^(for|if|while|def)\b/.test(prevLine)) {
      return {
        headline: `${line}번째 줄은 위 명령 아래라서 앞으로 4칸 띄어 써야 해요.`,
        line,
      };
    }
    return {
      headline: `${line}번째 줄의 앞쪽 들여쓰기 칸 수를 확인해 보세요.`,
      line,
    };
  }

  if (err.type === 'SyntaxError') {
    const msgLower = (err.message || '').toLowerCase();
    const looksMissingColon =
      msgLower.includes("expected ':'") ||
      (/^(for|if|elif|else|while|def)\b/.test(rawLine) && !rawLine.endsWith(':'));
    if (looksMissingColon) {
      return {
        headline: `${line}번째 줄 끝에 :가 빠졌어요.`,
        line,
      };
    }
    if (msgLower.includes('was never closed') || msgLower.includes('unexpected eof')) {
      return {
        headline: `${line}번째 줄의 괄호 ( )가 끝까지 닫혔는지 확인해 보세요.`,
        line,
      };
    }
    return {
      headline: `${line}번째 줄의 문법(괄호 · 콜론 · 오타)을 확인해 보세요.`,
      line,
    };
  }

  if (err.type === 'NameError') {
    const m = err.message.match(/name '([^']+)' is not defined/);
    const missingName = m?.[1];
    if (missingName === 'i' || missingName === 'n') {
      return {
        headline: `${line}번째 줄의 '${missingName}'가 아직 없어요. for ${missingName} in range(1, 7):처럼 먼저 적어 주세요.`,
        line,
      };
    }
    if (missingName) {
      return {
        headline: `'${missingName}'은(는) 모르는 주문이에요. ignite(1)처럼 써보세요.`,
        line,
      };
    }
    return {
      headline: `${line}번째 줄에 모르는 주문 이름이 있어요. ignite(1) 철자를 확인해 보세요.`,
      line,
    };
  }

  if (err.type === 'TypeError') {
    const msgLower = (err.message || '').toLowerCase();
    if (msgLower.includes('missing 1 required') || msgLower.includes('takes 1 positional')) {
      return {
        headline: 'ignite(1)처럼 괄호 안에 횃불 번호 하나를 넣어주세요.',
        line,
      };
    }
    return {
      headline: `${line}번째 줄에서 ignite(번호) 형식이 맞는지 확인해 보세요.`,
      line,
    };
  }

  return {
    headline: `${line}번째 줄 실행 중 오류가 났어요. 오타나 괄호를 확인해 보세요.`,
    line,
  };
}

export function analyzeBossExecution(
  stageId: BossStageId,
  code: string,
  result: BossExecutionResult
): BossFeedbackAnalysis {
  const stage = EMBER_GOLEM_STAGES[stageId];
  const linkedSet = new Set(stage.linkedTorches);
  const litSet = new Set(result.litTorches);
  const litLinked = stage.linkedTorches.filter((n) => litSet.has(n));
  const missingLinked = stage.linkedTorches.filter((n) => !litSet.has(n));
  const litExtra = result.litTorches.filter((n) => !linkedSet.has(n));

  const outOfRangeNumbers = Array.from(
    new Set(result.events.filter((e) => e.type === 'out_of_range').map((e) => e.target))
  );

  // 같은 횃불 중복 호출 집계
  const targetCallCounts = new Map<number, number>();
  for (const ev of result.events) {
    if (ev.type === 'ignite' || ev.type === 'already_lit') {
      targetCallCounts.set(ev.target, (targetCallCounts.get(ev.target) ?? 0) + 1);
    }
  }
  let duplicateTorch: { target: number; count: number } | undefined;
  for (const [target, count] of targetCallCounts.entries()) {
    if (count >= 2 && (!duplicateTorch || count > duplicateTorch.count)) {
      duplicateTorch = { target, count };
    }
  }

  const manualIgniteCount = (code.match(/\bignite\s*\(/g) ?? []).length;
  const suggestHintPulse =
    stageId === 'phase2' && (manualIgniteCount >= 3 || missingLinked.length > 0);

  // 1) 문법/런타임/시간초과/중단 오류: 새 결과를 성공처럼 보여주지 않고 정확히 한 곳만 안내
  if (!result.ok || result.error || result.loopLimited || result.timedOut || result.stopped) {
    const translated = translateBossError(code, result);
    return {
      outcome: 'error',
      headline: translated.headline,
      subline: '목숨과 보상은 깎이지 않아요. 해당 줄만 고쳐 바로 다시 실행해 보세요.',
      errorLine: translated.line,
      missingLinked,
      litLinked,
      litExtra,
      duplicateTorch,
      outOfRangeNumbers,
      highlightAllValidNumbers: false,
      suggestHintPulse: true,
    };
  }

  // 2) 승리 판정: 연결된 횃불이 모두 켜졌는가?
  if (missingLinked.length === 0) {
    if (stageId === 'variant' && litExtra.length > 0) {
      return {
        outcome: 'victory_extra',
        headline: '봉인 해제! 이번엔 연결된 세 개만 켜볼까요?',
        subline: '다른 횃불도 함께 켰지만 페널티 없이 승리했어요. 2 · 4 · 6번만 골라 켜는 선택 도전도 해볼 수 있어요.',
        missingLinked: [],
        litLinked,
        litExtra,
        duplicateTorch,
        outOfRangeNumbers,
        highlightAllValidNumbers: false,
        suggestHintPulse: false,
      };
    }

    if (stageId === 'phase1') {
      return {
        outcome: 'victory',
        headline: '방어막이 무너졌어요! 캐릭터가 잿불 골렘에게 첫 일격을 날립니다!',
        missingLinked: [],
        litLinked,
        litExtra,
        duplicateTorch,
        outOfRangeNumbers,
        highlightAllValidNumbers: false,
        suggestHintPulse: false,
      };
    }

    if (stageId === 'variant') {
      return {
        outcome: 'victory',
        headline: '완벽한 봉인 해제! 연결된 2 · 4 · 6번 횃불만 정확히 켰어요.',
        missingLinked: [],
        litLinked,
        litExtra,
        duplicateTorch,
        outOfRangeNumbers,
        highlightAllValidNumbers: false,
        suggestHintPulse: false,
      };
    }

    return {
      outcome: 'victory',
      headline: '잿불 골렘 격파! 모든 봉인이 해제됐어요.',
      missingLinked: [],
      litLinked,
      litExtra,
      duplicateTorch,
      outOfRangeNumbers,
      highlightAllValidNumbers: false,
      suggestHintPulse: false,
    };
  }

  // 3) 아무 주문도 실행되지 않은 경우
  if (result.events.length === 0) {
    return {
      outcome: 'empty',
      headline: 'ignite(1)처럼 횃불을 켜는 주문을 적어보세요.',
      missingLinked,
      litLinked,
      litExtra,
      outOfRangeNumbers,
      highlightAllValidNumbers: false,
      suggestHintPulse,
    };
  }

  // 4) 범위 밖 번호 지정
  if (outOfRangeNumbers.length > 0) {
    return {
      outcome: 'partial',
      headline: `이 방엔 1~${stage.torchCount}번 횃불이 있어요.`,
      subline: `${outOfRangeNumbers.join(', ')}번 횃불은 방에 없어요. 빛줄기가 이어진 번호를 확인해 보세요.`,
      missingLinked,
      litLinked,
      litExtra,
      duplicateTorch,
      outOfRangeNumbers,
      highlightAllValidNumbers: true,
      suggestHintPulse,
    };
  }

  // 5) 같은 횃불에만 여러 번 주문이 들어간 경우 (예: for문 안에 ignite(1) 고정)
  if (targetCallCounts.size === 1 && duplicateTorch && duplicateTorch.count >= 2) {
    const usesFor = /\bfor\s+(\w+)\s+in\b/.exec(code);
    const loopVar = usesFor?.[1];
    return {
      outcome: 'partial',
      headline: `${duplicateTorch.target}번 횃불에만 주문이 들어갔어요.`,
      subline: loopVar
        ? `${duplicateTorch.target} 대신 매번 바뀌는 숫자 '${loopVar}'를 ignite(${loopVar})처럼 넣어볼까요?`
        : '서로 다른 번호를 넣어 꺼진 횃불도 켜보세요.',
      missingLinked,
      litLinked,
      litExtra,
      duplicateTorch,
      outOfRangeNumbers,
      highlightAllValidNumbers: false,
      suggestHintPulse: true,
    };
  }

  // 6) 2페이즈에서 range(1, 6) 등으로 1~5번만 켜고 6번만 남은 경우 (정답 스포일러 없이 마지막 빛줄기만 짚음!)
  if (
    stageId === 'phase2' &&
    missingLinked.length === 1 &&
    missingLinked[0] === 6 &&
    litLinked.length === 5
  ) {
    return {
      outcome: 'partial',
      headline: '마지막 빛줄기 하나! 6번 횃불만 남았어요.',
      subline: '어디를 고치면 6번까지 켜질지 주문서를 확인해 보세요. 막히면 [힌트]를 열 수 있어요.',
      missingLinked,
      litLinked,
      litExtra,
      duplicateTorch,
      outOfRangeNumbers,
      highlightAllValidNumbers: false,
      suggestHintPulse: true,
    };
  }

  // 7) 일반 부분 성공: 꺼진 연결 횃불 번호만 직관적으로 안내
  const missingText =
    missingLinked.length === 1
      ? `${missingLinked[0]}번 횃불이 아직 꺼져 있어요.`
      : `${missingLinked.join(' · ')}번 횃불이 아직 꺼져 있어요.`;

  return {
    outcome: 'partial',
    headline: missingText,
    subline:
      stageId === 'variant' && litExtra.length > 0
        ? '빛줄기가 방어막으로 이어진 번호(2 · 4 · 6번)를 확인해 보세요.'
        : undefined,
    missingLinked,
    litLinked,
    litExtra,
    duplicateTorch,
    outOfRangeNumbers,
    highlightAllValidNumbers: false,
    suggestHintPulse,
  };
}

/**
 * v1.5 3단계 힌트: 볼 곳 -> 첫 줄 -> 한 단계 더 설명
 */
export function getBossHints(
  stageId: BossStageId,
  analysis: BossFeedbackAnalysis | null
): [BossHintItem, BossHintItem, BossHintItem] {
  if (stageId === 'phase1') {
    const missingTxt =
      analysis && analysis.missingLinked.length > 0
        ? `${analysis.missingLinked.join(', ')}번`
        : '2, 3번';
    return [
      {
        step: 1,
        tag: '1단계 · 볼 곳',
        title: '남은 빛줄기를 보세요',
        body: `전장에서 아직 방어막과 빛줄기로 이어진 꺼진 횃불(${missingTxt}) 번호를 확인해 보세요.`,
      },
      {
        step: 2,
        tag: '2단계 · 첫 줄',
        title: '다음 줄에 주문 한 줄 추가하기',
        body: 'ignite(1) 아래 줄에 꺼진 횃불 번호를 넣어 한 줄 더 적어 보세요.',
        codeSnippet: 'ignite(2)',
      },
      {
        step: 3,
        tag: '3단계 · 한 단계 더',
        title: '세 횃불을 모두 켜면 방어막이 무너져요',
        body: '1번, 2번, 3번 횃불마다 ignite(번호)를 한 줄씩 적으면 순서에 상관없이 방어막이 깨집니다.',
      },
    ];
  }

  if (stageId === 'phase2') {
    const onlySixLeft =
      analysis?.missingLinked.length === 1 && analysis.missingLinked[0] === 6;
    return [
      {
        step: 1,
        tag: '1단계 · 볼 곳',
        title: onlySixLeft ? '마지막 6번 빛줄기를 보세요' : '남은 빛줄기를 보세요',
        body: onlySixLeft
          ? '1~5번은 모두 켜졌고 6번만 남았어요. range(시작, 끝)는 끝 숫자 바로 앞까지만 반복합니다.'
          : '1번부터 6번까지 같은 명령을 6번 쓰는 대신, 번호만 1씩 바뀌는 반복문을 쓰면 훨씬 편해져요.',
      },
      {
        step: 2,
        tag: '2단계 · 첫 줄',
        title: '반복문 첫 줄 예시',
        body: '파이썬의 range(1, 7)은 1부터 6까지 숫자를 차례로 만들어 줍니다. 아래 줄에 어떤 주문을 넣을지 직접 적어 보세요.',
        codeSnippet: 'for i in range(1, 7):',
      },
      {
        step: 3,
        tag: '3단계 · 한 단계 더',
        title: '들여쓰기(4칸)와 변하는 숫자 i',
        body: 'for i in range(1, 7): 다음 줄에 스페이스 4칸을 띄우고 ignite(i)를 적으면 i가 1~6으로 바뀌며 횃불 6개를 모두 켭니다. (한 줄씩 6번 직접 써도 승리합니다!)',
      },
    ];
  }

  // variant (2, 4, 6번만 방어막 연결)
  return [
    {
      step: 1,
      tag: '1단계 · 볼 곳',
      title: '빛줄기가 이어진 번호만 골라보세요',
      body: '방 안에 횃불은 6개지만, 방어막과 빛줄기로 연결된 횃불은 2번 · 4번 · 6번 세 개뿐이에요.',
    },
    {
      step: 2,
      tag: '2단계 · 첫 줄',
      title: '3줄 직접 쓰기 또는 2씩 건너뛰기',
      body: 'ignite(2), ignite(4), ignite(6)을 세 줄로 써도 좋고, 반복문으로 2씩 건너뛸 수도 있어요.',
      codeSnippet: 'for i in range(2, 7, 2):',
    },
    {
      step: 3,
      tag: '3단계 · 한 단계 더',
      title: 'range(시작, 끝, 간격) 활용하기',
      body: 'range(2, 7, 2)는 2부터 시작해 7 직전까지 2씩 커지며(2, 4, 6) 반복합니다. 다음 줄에 4칸 띄우고 ignite(i)를 넣어 보세요.',
    },
  ];
}
