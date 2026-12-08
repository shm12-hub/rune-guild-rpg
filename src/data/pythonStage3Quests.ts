import { BossProfile, BossTier, QuestDefinition, QuestGradingSpec, QuestType, QuestVariant } from '../types/rpg';

interface CompactPy3Input {
  id: string;
  sectionId: string;
  sectionTitle: string;
  order: number;
  type: QuestType;
  bossTier?: BossTier;
  boss?: BossProfile;
  title: string;
  conceptTag: string;
  story: string;
  goal: string;
  providedData: string;
  expectedOutput: string;
  starterCode: string;
  solutionCode: string;
  grading: QuestGradingSpec;
  h1: string;
  h2: string;
  h2Code?: string;
  h3: string;
  h3Code?: string;
  h4: string;
  sourceRef: string;
  xp?: number;
  coins?: number;
  variant: QuestVariant;
}

function mkPy3(q: CompactPy3Input): QuestDefinition {
  const isBoss = q.bossTier && q.bossTier !== 'none';
  return {
    id: q.id,
    version: '2.0.0',
    subject: 'python',
    stage: 3,
    sectionId: q.sectionId,
    sectionTitle: q.sectionTitle,
    orderInStage: q.order,
    type: q.type,
    bossTier: q.bossTier ?? 'none',
    boss: q.boss,
    title: q.title,
    conceptTag: q.conceptTag,
    story: q.story,
    goal: q.goal,
    providedData: q.providedData,
    expectedOutput: q.expectedOutput,
    starterCode: q.starterCode,
    solutionCode: q.solutionCode,
    grading: q.grading,
    hints: [
      { level: 1, label: '1단계 · 알고리즘 설계', title: '자료구조와 접근 전략', body: q.h1 },
      { level: 2, label: '2단계 · 핵심 패턴 예시', title: '핵심 파이썬 패턴', body: q.h2, codeExample: q.h2Code },
      { level: 3, label: '3단계 · 구현 핵심부', title: '핵심 로직 힌트', body: q.h3, codeExample: q.h3Code },
      { level: 4, label: '4단계 · 전체 풀이', title: '정답 코드와 해설', body: q.h4, codeExample: q.solutionCode },
    ],
    sourceRef: q.sourceRef,
    verified: true,
    baseXp: q.xp ?? (isBoss ? 120 : 60),
    baseCoins: q.coins ?? (isBoss ? 120 : 55),
    variant: q.variant,
  };
}

/**
 * Python 3스테이지 (중급 · 자료구조·알고리즘·OOP) — 3-1 ~ 3-25 (25문제 / 변형 포함 50케이스)
 * 3A: 스택 · 큐 · 슬라이딩 윈도우 (3-1 ~ 3-5)
 * 3B: 해시 · 애너그램 · 투 포인터 (3-6 ~ 3-10)
 * 3C: 이진 탐색 · BFS/DFS 그래프 탐색 (3-11 ~ 3-15)
 * 3D: 그리디 · 동적 계획법(DP) (3-16 ~ 3-20)
 * 3E: 클래스(OOP) · 중첩 데이터 & 중급 최종 보스 (3-21 ~ 3-25)
 */
export const PYTHON_STAGE3_QUESTS: QuestDefinition[] = [
  // =========================================================================
  // SECTION 3A: 스택 · 큐 · 슬라이딩 윈도우 (3-1 ~ 3-5)
  // =========================================================================
  mkPy3({
    id: '3-1', sectionId: 'py-3-stack', sectionTitle: '스택 · 큐 · 슬라이딩 윈도우', order: 1, type: 'write',
    title: '마법 괄호 짝 검사기 (Stack)', conceptTag: '스택(LIFO) · 괄호 매칭',
    story: '고대 주문서의 소괄호·중괄호·대괄호가 올바르게 열리고 닫혔는지 스택으로 검증해야 합니다.',
    goal: '"()[]{}" 문자열 s의 모든 괄호가 올바르게 짝지어져 있으면 True, 아니면 False를 반환하는 is_valid_brackets(s) 함수를 작성하세요.',
    providedData: '예시: "({[]})" -> True, "([)]" -> False, "(((" -> False',
    expectedOutput: 'is_valid_brackets("({[]})") == True',
    starterCode: 'def is_valid_brackets(s):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != ___:\n                return False\n    return ___\n',
    solutionCode: 'def is_valid_brackets(s):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return len(stack) == 0',
    grading: {
      mode: 'function',
      functionName: 'is_valid_brackets',
      testCases: [
        { args: ['({[]})'], expected: true, description: '중첩 정상 괄호' },
        { args: ['([)]'], expected: false, description: '교차 오류 괄호' },
        { args: ['((('], expected: false, description: '닫히지 않은 괄호' },
        { args: [']'], expected: false, description: '여는 괄호 없이 닫힘' },
      ],
    },
    h1: '여는 괄호는 stack.append(), 닫는 괄호는 stack.pop()이 대응하는 여는 괄호(pairs[ch])와 같은지 확인합니다.',
    h2: '반복이 끝난 뒤 stack이 완전히 비어 있어야(len(stack) == 0) True입니다.',
    h2Code: 'if not stack or stack.pop() != pairs[ch]:\n    return False',
    h3: 'pairs[ch] 와 len(stack) == 0 을 채우세요.',
    h4: '스택(LIFO)은 중첩 구조 검증과 구문 분석기의 핵심 자료구조입니다.',
    sourceRef: 'Python 중급 3A — 스택 괄호 검증',
    variant: {
      titleSuffix: '변형: 백스페이스(#) 문자 처리기',
      story: '"#" 문자가 나오면 직전 문자를 지우는 에디터를 스택으로 구현하세요.',
      goal: '문자열 text에서 "#"은 직전 문자 삭제(비어있으면 무시)로 처리한 최종 문자열을 반환하는 apply_backspace(text) 함수를 작성하세요.',
      providedData: '예시: "ab#c##d" -> "d"',
      expectedOutput: 'apply_backspace("ab#c##d") == "d"',
      starterCode: 'def apply_backspace(text):\n    stack = []\n    for ch in text:\n        if ch == "#":\n            if stack:\n                stack.pop()\n        else:\n            ___\n    return "".join(stack)\n',
      solutionCode: 'def apply_backspace(text):\n    stack = []\n    for ch in text:\n        if ch == "#":\n            if stack:\n                stack.pop()\n        else:\n            stack.append(ch)\n    return "".join(stack)',
      grading: {
        mode: 'function',
        functionName: 'apply_backspace',
        testCases: [
          { args: ['ab#c##d'], expected: 'd', description: '연속 백스페이스 처리' },
          { args: ['###hi'], expected: 'hi', description: '빈 스택 백스페이스 무시' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-2', sectionId: 'py-3-stack', sectionTitle: '스택 · 큐 · 슬라이딩 윈도우', order: 2, type: 'write',
    title: '후위 표기식(RPN) 스택 계산기', conceptTag: '스택 · 후위 수식 평가',
    story: '괄호 없이 계산 순서를 표현하는 마법 수식(후위 표기식, 예: ["2", "3", "+", "4", "*"])을 스택으로 계산합니다.',
    goal: '토큰 리스트 tokens(정수 문자열과 "+", "-", "*" 포함)를 후위 표기식으로 계산한 정수 결과를 반환하는 eval_rpn(tokens) 함수를 작성하세요.',
    providedData: '예시: ["2", "3", "+", "4", "*"] -> (2 + 3) * 4 = 20',
    expectedOutput: 'eval_rpn(["2", "3", "+", "4", "*"]) == 20',
    starterCode: 'def eval_rpn(tokens):\n    stack = []\n    for tok in tokens:\n        if tok in ("+", "-", "*"):\n            b = stack.pop()\n            a = stack.pop()\n            if tok == "+": stack.append(a + b)\n            elif tok == "-": stack.append(___)\n            else: stack.append(___)\n        else:\n            stack.append(int(tok))\n    return stack[0]\n',
    solutionCode: 'def eval_rpn(tokens):\n    stack = []\n    for tok in tokens:\n        if tok in ("+", "-", "*"):\n            b = stack.pop()\n            a = stack.pop()\n            if tok == "+": stack.append(a + b)\n            elif tok == "-": stack.append(a - b)\n            else: stack.append(a * b)\n        else:\n            stack.append(int(tok))\n    return stack[0]',
    grading: {
      mode: 'function',
      functionName: 'eval_rpn',
      testCases: [
        { args: [['2', '3', '+', '4', '*']], expected: 20, description: '(2+3)*4 = 20' },
        { args: [['10', '3', '-', '2', '*']], expected: 14, description: '(10-3)*2 = 14 (뺄셈 순서 주의)' },
        { args: [['5', '1', '2', '+', '4', '*', '+']], expected: 17, description: '복합 후위 표기식 = 17' },
      ],
    },
    h1: '숫자는 stack에 넣고, 연산자를 만나면 먼저 꺼낸 값이 오른쪽 피연산자 b, 두 번째 꺼낸 값이 왼쪽 피연산자 a입니다.',
    h2: '뺄셈에서 b - a가 아니라 a - b 순서를 지켜야 합니다!',
    h2Code: 'b = stack.pop()\na = stack.pop()\nstack.append(a - b)',
    h3: 'a - b 와 a * b 를 빈칸에 채우세요.',
    h4: '후위 표기식 계산기는 컴파일러·계산기 엔진의 핵심 스택 응용 문제입니다.',
    sourceRef: 'Python 중급 3A — RPN 후위 표기식 계산',
    variant: {
      titleSuffix: '변형: 연속 중복 문자 터뜨리기',
      story: '인접한 같은 두 글자가 만나면 함께 사라집니다("abbaca" -> "ca").',
      goal: '스택을 이용해 인접한 동일 문자를 모두 제거한 최종 문자열을 반환하는 remove_adjacent_dups(s) 함수를 작성하세요.',
      providedData: '예시: "abbaca" -> "ca"',
      expectedOutput: 'remove_adjacent_dups("abbaca") == "ca"',
      starterCode: 'def remove_adjacent_dups(s):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def remove_adjacent_dups(s):\n    stack = []\n    for ch in s:\n        if stack and stack[-1] == ch:\n            stack.pop()\n        else:\n            stack.append(ch)\n    return "".join(stack)',
      grading: {
        mode: 'function',
        functionName: 'remove_adjacent_dups',
        testCases: [
          { args: ['abbaca'], expected: 'ca', description: '연쇄 중복 제거 -> ca' },
          { args: ['azxxzy'], expected: 'ay', description: '연쇄 제거 -> ay' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-3', sectionId: 'py-3-stack', sectionTitle: '스택 · 큐 · 슬라이딩 윈도우', order: 3, type: 'write',
    title: '슬라이딩 윈도우 최대 연속 구간합', conceptTag: '슬라이딩 윈도우 · O(n) 최적화',
    story: '연속된 k일 동안 가장 많은 골드를 벌어들인 황금 구간의 합계를 빠르게 구해야 합니다.',
    goal: '정수 리스트 nums와 구간 길이 k(1 <= k <= len(nums))를 받아 연속한 k개 원소의 최대 합을 반환하는 max_window_sum(nums, k) 함수를 작성하세요.',
    providedData: '예시: ([2, 1, 5, 1, 3, 2], 3) -> 9 (5 + 1 + 3)',
    expectedOutput: 'max_window_sum([2, 1, 5, 1, 3, 2], 3) == 9',
    starterCode: 'def max_window_sum(nums, k):\n    win = sum(nums[:k])\n    best = win\n    for i in range(k, len(nums)):\n        win = win + ___ - ___\n        if win > best:\n            best = win\n    return best\n',
    solutionCode: 'def max_window_sum(nums, k):\n    win = sum(nums[:k])\n    best = win\n    for i in range(k, len(nums)):\n        win = win + nums[i] - nums[i - k]\n        if win > best:\n            best = win\n    return best',
    grading: {
      mode: 'function',
      functionName: 'max_window_sum',
      testCases: [
        { args: [[2, 1, 5, 1, 3, 2], 3], expected: 9, description: '5+1+3 = 9' },
        { args: [[10, -2, 8, 4], 2], expected: 12, description: '8+4 = 12' },
        { args: [[7], 1], expected: 7, description: '단일 원소' },
      ],
    },
    h1: '매번 구간 전체를 다시 더하지 말고, 새로 들어오는 nums[i]를 더하고 빠져나가는 nums[i - k]를 빼면 O(n)에 끝납니다.',
    h2: 'win = win + nums[i] - nums[i - k] 로 한 칸씩 창을 오른쪽으로 밉니다.',
    h2Code: 'for i in range(k, len(nums)):\n    win += nums[i] - nums[i - k]',
    h3: 'nums[i] 와 nums[i - k] 를 빈칸에 넣으세요.',
    h4: '슬라이딩 윈도우는 시계열·이동평균 계산의 속도를 획기적으로 높여 줍니다.',
    sourceRef: 'Python 중급 3A — 고정 길이 슬라이딩 윈도우',
    variant: {
      titleSuffix: '변형: 이동 평균(Moving Average) 리스트',
      story: '길이 k 구간의 이동 평균(소수 1자리 반올림) 리스트를 구합니다.',
      goal: 'nums와 k를 받아 길이 k 슬라이딩 윈도우의 평균(소수 1자리) 리스트를 반환하는 moving_avg(nums, k) 함수를 작성하세요.',
      providedData: '예시: ([2, 4, 6, 8], 2) -> [3.0, 5.0, 7.0]',
      expectedOutput: 'moving_avg([2, 4, 6, 8], 2) == [3.0, 5.0, 7.0]',
      starterCode: 'def moving_avg(nums, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def moving_avg(nums, k):\n    win = sum(nums[:k])\n    out = [round(win / k, 1)]\n    for i in range(k, len(nums)):\n        win += nums[i] - nums[i - k]\n        out.append(round(win / k, 1))\n    return out',
      grading: {
        mode: 'function',
        functionName: 'moving_avg',
        testCases: [
          { args: [[2, 4, 6, 8], 2], expected: [3.0, 5.0, 7.0], description: '2일 이동평균' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-4', sectionId: 'py-3-stack', sectionTitle: '스택 · 큐 · 슬라이딩 윈도우', order: 4, type: 'write',
    title: '원형 대기열 생존자 게임 (Queue)', conceptTag: 'deque(큐) · 회전 시뮬레이션',
    story: 'n명의 모험가가 원형으로 앉아 1번부터 k번째마다 탈락할 때 마지막까지 남는 모험가 번호를 구합니다(요세푸스 문제).',
    goal: '1부터 n번까지 번호가 붙은 큐에서 k-1번 앞에서 빼서 뒤로 보내고 k번째를 제거하는 과정을 반복해 마지막 1명의 번호를 반환하는 last_survivor(n, k) 함수를 작성하세요.',
    providedData: '예시: n=5, k=2 -> 3 (탈락 순서: 2, 4, 1, 5 -> 생존 3)',
    expectedOutput: 'last_survivor(5, 2) == 3',
    starterCode: 'from collections import deque\n\ndef last_survivor(n, k):\n    q = deque(range(1, n + 1))\n    while len(q) > 1:\n        for _ in range(k - 1):\n            q.append(___)\n        q.popleft()\n    return q[0]\n',
    solutionCode: 'from collections import deque\n\ndef last_survivor(n, k):\n    q = deque(range(1, n + 1))\n    while len(q) > 1:\n        for _ in range(k - 1):\n            q.append(q.popleft())\n        q.popleft()\n    return q[0]',
    grading: {
      mode: 'function',
      functionName: 'last_survivor',
      testCases: [
        { args: [5, 2], expected: 3, description: '5명 중 2번째마다 탈락 -> 3번 생존' },
        { args: [7, 3], expected: 4, description: '7명 중 3번째마다 탈락 -> 4번 생존' },
        { args: [1, 5], expected: 1, description: '1명이면 바로 1번 생존' },
      ],
    },
    h1: 'deque에서 맨 앞 원소를 꺼내는 메서드는 popleft()이며, 꺼낸 값을 append()로 맨 뒤에 붙이면 회전합니다.',
    h2: 'k-1번 회전 후 q.popleft()로 k번째 사람을 제거합니다.',
    h2Code: 'q.append(q.popleft())',
    h3: 'q.popleft()를 빈칸에 입력하세요.',
    h4: 'collections.deque는 양쪽 끝 삽입·삭제가 O(1)이라 큐 시뮬레이션의 표준 도구입니다.',
    sourceRef: 'Python 중급 3A — deque 원형 큐 시뮬레이션',
    variant: {
      titleSuffix: '변형: 리스트 오른쪽 k칸 회전하기',
      story: '리스트를 오른쪽으로 k칸 회전한 새 리스트를 반환하세요.',
      goal: '리스트 nums를 오른쪽으로 k칸 회전한 리스트를 반환하는 rotate_right(nums, k) 함수를 작성하세요.',
      providedData: '예시: ([1, 2, 3, 4, 5], 2) -> [4, 5, 1, 2, 3]',
      expectedOutput: 'rotate_right([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3]',
      starterCode: 'def rotate_right(nums, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def rotate_right(nums, k):\n    if not nums:\n        return []\n    k = k % len(nums)\n    return nums[-k:] + nums[:-k] if k else list(nums)',
      grading: {
        mode: 'function',
        functionName: 'rotate_right',
        testCases: [
          { args: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3], description: '오른쪽 2칸 회전' },
          { args: [[1, 2, 3], 6], expected: [1, 2, 3], description: '길이 배수 회전 시 원복' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-5', sectionId: 'py-3-stack', sectionTitle: '스택 · 큐 · 슬라이딩 윈도우', order: 5, type: 'boss',
    bossTier: 'mid',
    boss: {
      id: 'clock_loop',
      name: '시계탑 주문서 파수꾼',
      title: '3A 구간 보스',
      maxHp: 170,
      introLine: '일반 문자와 괄호가 뒤섞인 주문서에서 괄호 문법이 완벽한지 검증해 보아라!',
      defeatLine: '정확한 스택 검증이다! 3B 해시·투포인터 구역으로 통과하라.',
      dropItemIds: [],
    },
    title: '[보스] 복합 주문서 괄호·깊이 검증기', conceptTag: '스택 · 최대 중첩 깊이 측정 종합',
    story: '마법 주문서 문자열에는 알파벳, 숫자, 공백과 함께 (), [], {} 괄호가 섞여 있습니다. 괄호 짝이 모두 올바르면 최대 중첩 깊이(정수)를, 하나라도 틀리면 -1을 반환하세요.',
    goal: '문자열 expr에서 괄호 (), [], {}의 짝이 올바르면 최대 중첩 깊이를, 올바르지 않으면 -1을 반환하는 max_bracket_depth(expr) 함수를 작성하세요.',
    providedData: '예시: "(a + [b * {c}])" -> 3, "(a + [b)]" -> -1',
    expectedOutput: 'max_bracket_depth("(a + [b * {c}])") == 3',
    starterCode: 'def max_bracket_depth(expr):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    best = 0\n    for ch in expr:\n        if ch in "([{":\n            stack.append(ch)\n            best = max(best, ___)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return -1\n    return best if not stack else -1\n',
    solutionCode: 'def max_bracket_depth(expr):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    best = 0\n    for ch in expr:\n        if ch in "([{":\n            stack.append(ch)\n            best = max(best, len(stack))\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return -1\n    return best if not stack else -1',
    grading: {
      mode: 'function',
      functionName: 'max_bracket_depth',
      testCases: [
        { args: ['(a + [b * {c}])'], expected: 3, description: '3단계 정상 중첩 -> 깊이 3' },
        { args: ['(a + [b)]'], expected: -1, description: '교차 오류 -> -1' },
        { args: ['hello'], expected: 0, description: '괄호 없음 -> 깊이 0' },
        { args: ['((a)'], expected: -1, description: '미닫힘 오류 -> -1' },
      ],
    },
    h1: '스택에 여는 괄호를 넣을 때마다 현재 스택 크기(len(stack))가 곧 현재 중첩 깊이입니다.',
    h2: 'best = max(best, len(stack)) 로 최대 깊이를 갱신하고, 끝났을 때 스택이 비어있으면 best를 반환합니다.',
    h2Code: 'stack.append(ch)\nbest = max(best, len(stack))',
    h3: 'len(stack) 을 빈칸에 넣으세요.',
    h4: '스택 검증과 최대 깊이 추적 두 개념을 깔끔하게 결합한 중급 실전 문제입니다.',
    sourceRef: 'Python 중급 3A 보스 — 스택 괄호 검증 & 깊이 측정',
    variant: {
      titleSuffix: '변형: 대기열 우선순위 작업 처리 시간',
      story: '대기열에서 k시간마다 하나씩 처리할 때 모든 작업의 누적 대기 시간을 구합니다.',
      goal: '작업 소요 시간 리스트 durations가 순서대로 처리될 때, 각 작업이 완료되기까지 걸린 시간들의 총합을 반환하는 total_wait_time(durations) 함수를 작성하세요.',
      providedData: '예시: [2, 3, 1] -> 완료시각 [2, 5, 6] -> 합 13',
      expectedOutput: 'total_wait_time([2, 3, 1]) == 13',
      starterCode: 'def total_wait_time(durations):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def total_wait_time(durations):\n    elapsed = 0\n    total = 0\n    for d in durations:\n        elapsed += d\n        total += elapsed\n    return total',
      grading: {
        mode: 'function',
        functionName: 'total_wait_time',
        testCases: [
          { args: [[2, 3, 1]], expected: 13, description: '2 + 5 + 6 = 13' },
          { args: [[5]], expected: 5, description: '단일 작업 5' },
        ],
      },
    },
  }),

  // =========================================================================
  // SECTION 3B: 해시 · 애너그램 · 투 포인터 (3-6 ~ 3-10)
  // =========================================================================
  mkPy3({
    id: '3-6', sectionId: 'py-3-hash', sectionTitle: '해시 · 애너그램 · 투 포인터', order: 6, type: 'write',
    title: '두 수의 합 인덱스 찾기 (Two Sum O(n))', conceptTag: '해시맵(dict) 보수 탐색',
    story: '보물 조각 배열에서 합이 정확히 target이 되는 두 조각의 위치 [i, j]를 이중 반복 없이 단 한 번 순회로 찾으세요.',
    goal: '정수 리스트 nums와 목표 합 target을 받아 합이 target이 되는 서로 다른 두 인덱스 [i, j] (i < j)를 반환하는 two_sum(nums, target) 함수를 작성하세요.',
    providedData: '예시: ([2, 7, 11, 15], 9) -> [0, 1]',
    expectedOutput: 'two_sum([2, 7, 11, 15], 9) == [0, 1]',
    starterCode: 'def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            return ___\n        seen[num] = i\n    return []\n',
    solutionCode: 'def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            return [seen[need], i]\n        seen[num] = i\n    return []',
    grading: {
      mode: 'function',
      functionName: 'two_sum',
      testCases: [
        { args: [[2, 7, 11, 15], 9], expected: [0, 1], description: '2 + 7 = 9 -> [0, 1]' },
        { args: [[3, 2, 4], 6], expected: [1, 2], description: '2 + 4 = 6 -> [1, 2]' },
        { args: [[3, 3], 6], expected: [0, 1], description: '같은 값 두 개 -> [0, 1]' },
      ],
    },
    h1: '지금까지 본 숫자를 {값: 인덱스}로 저장해 두고, target - num이 seen에 이미 있는지 O(1)로 확인합니다.',
    h2: 'if need in seen: return [seen[need], i]',
    h2Code: 'need = target - num\nif need in seen:\n    return [seen[need], i]',
    h3: '[seen[need], i] 를 반환하세요.',
    h4: '해시맵 보수 탐색은 O(n²) 문제를 O(n)으로 단축하는 가장 유명한 기법입니다.',
    sourceRef: 'Python 중급 3B — 해시맵 Two Sum',
    variant: {
      titleSuffix: '변형: 합이 target인 쌍의 개수 세기',
      story: '서로 다른 숫자 리스트에서 합이 target인 쌍이 총 몇 개인지 셉니다.',
      goal: '중복 없는 정수 리스트 nums에서 두 수의 합이 target인 쌍의 개수를 반환하는 count_pairs(nums, target) 함수를 작성하세요.',
      providedData: '예시: ([1, 2, 3, 4, 5], 6) -> 2 ((1,5), (2,4))',
      expectedOutput: 'count_pairs([1, 2, 3, 4, 5], 6) == 2',
      starterCode: 'def count_pairs(nums, target):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def count_pairs(nums, target):\n    seen = set()\n    cnt = 0\n    for x in nums:\n        if (target - x) in seen:\n            cnt += 1\n        seen.add(x)\n    return cnt',
      grading: {
        mode: 'function',
        functionName: 'count_pairs',
        testCases: [
          { args: [[1, 2, 3, 4, 5], 6], expected: 2, description: '2쌍 발견' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-7', sectionId: 'py-3-hash', sectionTitle: '해시 · 애너그램 · 투 포인터', order: 7, type: 'write',
    title: '애너그램 주문서 묶기 (Group Anagrams)', conceptTag: '정렬 키 · 해시 그룹핑',
    story: '글자 구성이 같고 순서만 다른 룬 단어들(예: "eat", "tea", "ate")을 같은 그룹으로 묶어야 합니다.',
    goal: '단어 리스트 words를 애너그램끼리 묶어, 각 그룹은 알파벳순 정렬, 전체 그룹 리스트는 각 그룹의 첫 단어 알파벳순으로 정렬해 반환하는 group_anagrams(words) 함수를 작성하세요.',
    providedData: '예시: ["eat", "tea", "tan", "ate", "nat", "bat"] -> [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]',
    expectedOutput: 'group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]) == [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]',
    starterCode: 'def group_anagrams(words):\n    groups = {}\n    for w in words:\n        key = ___  # 글자를 정렬해 애너그램 대표 키 생성\n        groups.setdefault(key, []).append(w)\n    sorted_groups = [sorted(g) for g in groups.values()]\n    return sorted(sorted_groups, key=lambda g: g[0])\n',
    solutionCode: 'def group_anagrams(words):\n    groups = {}\n    for w in words:\n        key = "".join(sorted(w))\n        groups.setdefault(key, []).append(w)\n    sorted_groups = [sorted(g) for g in groups.values()]\n    return sorted(sorted_groups, key=lambda g: g[0])',
    grading: {
      mode: 'function',
      functionName: 'group_anagrams',
      testCases: [
        {
          args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']],
          expected: [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']],
          description: '3개 애너그램 그룹 정렬 반환',
        },
        { args: [['a']], expected: [['a']], description: '단일 단어' },
      ],
    },
    h1: '단어의 글자를 정렬한 문자열("".join(sorted(w)))을 딕셔너리 키로 쓰면 애너그램끼리 자동으로 모입니다.',
    h2: '애너그램은 정렬하면 항상 동일한 문자열 키("aet")가 됩니다.',
    h2Code: 'key = "".join(sorted("tea"))  # "aet"',
    h3: '각 그룹 내부를 sorted(g)로 정렬한 뒤 그룹 리스트를 첫 단어(g[0]) 기준으로 정렬하세요.',
    h4: '정규화된 키(Canonical Key)를 해시 키로 삼는 기법은 데이터 클러스터링의 핵심입니다.',
    sourceRef: 'Python 중급 3B — 애너그램 해시 그룹핑',
    variant: {
      titleSuffix: '변형: 두 단어 애너그램 판별',
      story: '두 단어가 서로 애너그램이면 True를 반환하세요.',
      goal: '두 문자열 a, b(소문자)가 글자 구성이 완전히 같으면 True, 아니면 False를 반환하는 is_anagram(a, b) 함수를 작성하세요.',
      providedData: '예시: ("listen", "silent") -> True',
      expectedOutput: 'is_anagram("listen", "silent") == True',
      starterCode: 'def is_anagram(a, b):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def is_anagram(a, b):\n    return sorted(a) == sorted(b)',
      grading: {
        mode: 'function',
        functionName: 'is_anagram',
        testCases: [
          { args: ['listen', 'silent'], expected: true, description: '애너그램 일치' },
          { args: ['rat', 'car'], expected: false, description: '불일치' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-8', sectionId: 'py-3-hash', sectionTitle: '해시 · 애너그램 · 투 포인터', order: 8, type: 'write',
    title: '정렬된 두 리스트 투 포인터 병합', conceptTag: '투 포인터(Two Pointers) · 병합 정렬 기초',
    story: '이미 오름차순 정렬된 두 상단의 가격표 a, b를 sorted() 없이 투 포인터로 한 번에 합쳐 보세요.',
    goal: '오름차순 정렬된 두 정수 리스트 a, b를 투 포인터로 합쳐 오름차순 리스트를 반환하는 merge_sorted(a, b) 함수를 작성하세요.',
    providedData: '예시: ([1, 4, 7], [2, 3, 8]) -> [1, 2, 3, 4, 7, 8]',
    expectedOutput: 'merge_sorted([1, 4, 7], [2, 3, 8]) == [1, 2, 3, 4, 7, 8]',
    starterCode: 'def merge_sorted(a, b):\n    i = j = 0\n    out = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            out.append(a[i])\n            i += 1\n        else:\n            out.append(b[j])\n            j += 1\n    out.extend(a[i:])\n    out.extend(___)\n    return out\n',
    solutionCode: 'def merge_sorted(a, b):\n    i = j = 0\n    out = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            out.append(a[i])\n            i += 1\n        else:\n            out.append(b[j])\n            j += 1\n    out.extend(a[i:])\n    out.extend(b[j:])\n    return out',
    grading: {
      mode: 'function',
      functionName: 'merge_sorted',
      forbiddenPatterns: [
        { pattern: ' sorted(', message: 'sorted() 없이 투 포인터로 직접 병합해 보세요.' },
        { pattern: '.sort(', message: '.sort() 없이 투 포인터로 직접 병합해 보세요.' },
      ],
      testCases: [
        { args: [[1, 4, 7], [2, 3, 8]], expected: [1, 2, 3, 4, 7, 8], description: '교차 병합' },
        { args: [[], [1, 2]], expected: [1, 2], description: '한쪽이 빈 리스트' },
      ],
    },
    h1: '두 포인터 i, j를 비교해 더 작은 값을 out에 넣고, 한쪽이 끝나면 남은 꼬리(a[i:], b[j:])를 그대로 붙입니다.',
    h2: '이 병합 로직은 O(n + m)이며 병합 정렬(Merge Sort)의 핵심 단계입니다.',
    h2Code: 'out.extend(a[i:])\nout.extend(b[j:])',
    h3: 'b[j:] 를 빈칸에 채우세요.',
    h4: '정렬된 두 시퀀스를 투 포인터로 합치면 불필요한 재정렬 없이 선형 시간에 처리됩니다.',
    sourceRef: 'Python 중급 3B — 투 포인터 정렬 병합',
    variant: {
      titleSuffix: '변형: 0을 모두 오른쪽 끝으로 밀기',
      story: '0이 아닌 원소의 순서는 유지하면서 0만 모두 리스트 끝으로 모읍니다.',
      goal: '정수 리스트 nums에서 0이 아닌 원소는 원래 순서대로 두고, 0만 모두 뒤로 보낸 새 리스트를 반환하는 move_zeros(nums) 함수를 작성하세요.',
      providedData: '예시: [0, 1, 0, 3, 12] -> [1, 3, 12, 0, 0]',
      expectedOutput: 'move_zeros([0, 1, 0, 3, 12]) == [1, 3, 12, 0, 0]',
      starterCode: 'def move_zeros(nums):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def move_zeros(nums):\n    non_zero = [x for x in nums if x != 0]\n    return non_zero + [0] * (len(nums) - len(non_zero))',
      grading: {
        mode: 'function',
        functionName: 'move_zeros',
        testCases: [
          { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], description: '0 뒤로 이동' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-9', sectionId: 'py-3-hash', sectionTitle: '해시 · 애너그램 · 투 포인터', order: 9, type: 'write',
    title: '중복 없는 최장 부분 문자열 길이', conceptTag: '가변 슬라이딩 윈도우 · 해시맵',
    story: '고대 룬 문자열에서 같은 문자가 한 번도 겹치지 않는 가장 긴 연속 구간의 길이를 찾아야 합니다.',
    goal: '문자열 s에서 중복 문자가 없는 가장 긴 연속 부분 문자열의 길이를 반환하는 longest_unique_len(s) 함수를 작성하세요.',
    providedData: '예시: "abcabcbb" -> 3 ("abc"), "pwwkew" -> 3 ("wke")',
    expectedOutput: 'longest_unique_len("abcabcbb") == 3',
    starterCode: 'def longest_unique_len(s):\n    last_pos = {}\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        if ch in last_pos and last_pos[ch] >= left:\n            left = ___\n        last_pos[ch] = right\n        best = max(best, right - left + 1)\n    return best\n',
    solutionCode: 'def longest_unique_len(s):\n    last_pos = {}\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        if ch in last_pos and last_pos[ch] >= left:\n            left = last_pos[ch] + 1\n        last_pos[ch] = right\n        best = max(best, right - left + 1)\n    return best',
    grading: {
      mode: 'function',
      functionName: 'longest_unique_len',
      testCases: [
        { args: ['abcabcbb'], expected: 3, description: 'abc -> 길이 3' },
        { args: ['pwwkew'], expected: 3, description: 'wke -> 길이 3' },
        { args: ['bbbb'], expected: 1, description: '모두 같은 문자 -> 1' },
        { args: [''], expected: 0, description: '빈 문자열 -> 0' },
      ],
    },
    h1: '문자의 마지막 등장 위치(last_pos)를 기록하고, 현재 창 [left..right] 안에 같은 문자가 또 나타나면 left를 직전 위치 + 1로 점프시킵니다.',
    h2: '창 길이는 right - left + 1이며 매 스텝 최댓값을 갱신합니다.',
    h2Code: 'left = last_pos[ch] + 1',
    h3: 'last_pos[ch] + 1 을 빈칸에 입력하세요.',
    h4: '투 포인터 + 해시맵 조합은 최장 구간 탐색의 정석 O(n) 해법입니다.',
    sourceRef: 'Python 중급 3B — 가변 슬라이딩 윈도우',
    variant: {
      titleSuffix: '변형: 합이 target 이상인 최소 구간 길이',
      story: '양수 리스트에서 연속 합이 target 이상이 되는 가장 짧은 구간 길이를 구합니다.',
      goal: '양의 정수 리스트 nums와 target에 대해 합이 target 이상인 가장 짧은 연속 부분 리스트의 길이(없으면 0)를 반환하는 min_subarray_len(nums, target) 함수를 작성하세요.',
      providedData: '예시: ([2, 3, 1, 2, 4, 3], 7) -> 2 ([4, 3])',
      expectedOutput: 'min_subarray_len([2, 3, 1, 2, 4, 3], 7) == 2',
      starterCode: 'def min_subarray_len(nums, target):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def min_subarray_len(nums, target):\n    left = 0\n    cur = 0\n    best = float("inf")\n    for right, val in enumerate(nums):\n        cur += val\n        while cur >= target:\n            best = min(best, right - left + 1)\n            cur -= nums[left]\n            left += 1\n    return 0 if best == float("inf") else best',
      grading: {
        mode: 'function',
        functionName: 'min_subarray_len',
        testCases: [
          { args: [[2, 3, 1, 2, 4, 3], 7], expected: 2, description: '[4, 3] 길이 2' },
          { args: [[1, 1, 1], 10], expected: 0, description: '불가능 시 0' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-10', sectionId: 'py-3-hash', sectionTitle: '해시 · 애너그램 · 투 포인터', order: 10, type: 'boss',
    bossTier: 'mid',
    boss: {
      id: 'mimic_scale',
      name: '해시 저울 군주',
      title: '3B 구간 보스',
      maxHp: 175,
      introLine: '최빈값 상위 k개의 아이템을 빠르게 추려내어 나의 저울을 이겨 보아라!',
      defeatLine: '완벽한 해시·정렬 분석이다! 3C 탐색 미궁으로 이동하라.',
      dropItemIds: [],
    },
    title: '[보스] 경매장 인기 TOP-K 빈도 분석기', conceptTag: '해시 카운팅 · 다중 정렬 종합',
    story: '수많은 거래 로그에서 가장 많이 거래된 상위 k개 아이템 이름을 빈도 내림차순(동률 시 이름 오름차순)으로 뽑아야 합니다.',
    goal: '문자열 리스트 items와 정수 k를 받아 등장 빈도가 높은 상위 k개 아이템 이름 리스트를 반환하는 top_k_frequent(items, k) 함수를 작성하세요.',
    providedData: '예시: (["검", "포션", "검", "활", "포션", "검"], 2) -> ["검", "포션"]',
    expectedOutput: 'top_k_frequent(["검", "포션", "검", "활", "포션", "검"], 2) == ["검", "포션"]',
    starterCode: 'def top_k_frequent(items, k):\n    counts = {}\n    for it in items:\n        counts[it] = counts.get(it, 0) + 1\n    ranked = sorted(counts.items(), key=lambda x: ___)\n    return [name for name, _ in ranked[:k]]\n',
    solutionCode: 'def top_k_frequent(items, k):\n    counts = {}\n    for it in items:\n        counts[it] = counts.get(it, 0) + 1\n    ranked = sorted(counts.items(), key=lambda x: (-x[1], x[0]))\n    return [name for name, _ in ranked[:k]]',
    grading: {
      mode: 'function',
      functionName: 'top_k_frequent',
      testCases: [
        { args: [['검', '포션', '검', '활', '포션', '검'], 2], expected: ['검', '포션'], description: '빈도 1위 검(3), 2위 포션(2)' },
        { args: [['b', 'a', 'b', 'a', 'c'], 2], expected: ['a', 'b'], description: '동률(2회) 시 이름 오름차순' },
      ],
    },
    h1: '딕셔너리로 빈도를 센 뒤 (-빈도, 이름) 기준으로 정렬하고 앞에서 k개를 자릅니다.',
    h2: 'key=lambda x: (-x[1], x[0])',
    h2Code: 'ranked = sorted(counts.items(), key=lambda x: (-x[1], x[0]))',
    h3: '(-x[1], x[0]) 를 빈칸에 넣으세요.',
    h4: 'Top-K 빈도 분석은 검색어 랭킹·추천 시스템의 핵심 로직입니다.',
    sourceRef: 'Python 중급 3B 보스 — Top-K Frequent Elements',
    variant: {
      titleSuffix: '변형: 겹치는 구간(Interval) 병합하기',
      story: '겹치는 시간 구간 [[1,3],[2,6],[8,10]]을 [[1,6],[8,10]]으로 병합합니다.',
      goal: '[시작, 끝] 구간 리스트 intervals를 정렬한 뒤 겹치는 구간을 모두 병합한 리스트를 반환하는 merge_intervals(intervals) 함수를 작성하세요.',
      providedData: '예시: [[1, 3], [2, 6], [8, 10]] -> [[1, 6], [8, 10]]',
      expectedOutput: 'merge_intervals([[1, 3], [2, 6], [8, 10]]) == [[1, 6], [8, 10]]',
      starterCode: 'def merge_intervals(intervals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def merge_intervals(intervals):\n    if not intervals:\n        return []\n    intervals = sorted(intervals)\n    merged = [intervals[0][:]]\n    for start, end in intervals[1:]:\n        if start <= merged[-1][1]:\n            merged[-1][1] = max(merged[-1][1], end)\n        else:\n            merged.append([start, end])\n    return merged',
      grading: {
        mode: 'function',
        functionName: 'merge_intervals',
        testCases: [
          { args: [[[1, 3], [2, 6], [8, 10]]], expected: [[1, 6], [8, 10]], description: '구간 병합' },
          { args: [[[1, 4], [4, 5]]], expected: [[1, 5]], description: '경계 맞닿는 구간 병합' },
        ],
      },
    },
  }),

  // =========================================================================
  // SECTION 3C: 이진 탐색 · BFS/DFS 그래프 탐색 (3-11 ~ 3-15)
  // =========================================================================
  mkPy3({
    id: '3-11', sectionId: 'py-3-search', sectionTitle: '이진 탐색 · BFS/DFS 그래프 탐색', order: 11, type: 'write',
    title: '이진 탐색(Binary Search)으로 마법서 찾기', conceptTag: '이진 탐색 O(log n)',
    story: '오름차순으로 정렬된 도서관 책 번호 목록에서 원하는 번호의 위치를 절반씩 좁혀가며 빠르게 찾습니다.',
    goal: '오름차순 정렬된 정수 리스트 nums에서 target의 인덱스(없으면 -1)를 이진 탐색으로 반환하는 binary_search(nums, target) 함수를 작성하세요.',
    providedData: '예시: ([1, 3, 5, 7, 9, 11], 7) -> 3',
    expectedOutput: 'binary_search([1, 3, 5, 7, 9, 11], 7) == 3',
    starterCode: 'def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = ___\n        else:\n            hi = ___\n    return -1\n',
    solutionCode: 'def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1',
    grading: {
      mode: 'function',
      functionName: 'binary_search',
      testCases: [
        { args: [[1, 3, 5, 7, 9, 11], 7], expected: 3, description: '중앙 오른쪽 탐색 -> 인덱스 3' },
        { args: [[1, 3, 5, 7, 9, 11], 1], expected: 0, description: '맨 앞 탐색 -> 0' },
        { args: [[1, 3, 5, 7, 9, 11], 4], expected: -1, description: '없는 값 -> -1' },
      ],
    },
    h1: '중앙값 nums[mid]가 target보다 작으면 왼쪽 절반을 버리고(lo = mid + 1), 크면 오른쪽 절반을 버립니다(hi = mid - 1).',
    h2: 'lo <= hi 조건 동안 탐색하며 못 찾으면 -1을 반환합니다.',
    h2Code: 'lo = mid + 1\nhi = mid - 1',
    h3: 'mid + 1 과 mid - 1 을 빈칸에 입력하세요.',
    h4: '이진 탐색은 100만 개 데이터도 최대 20번 비교만에 찾아내는 핵심 알고리즘입니다.',
    sourceRef: 'Python 중급 3C — 이진 탐색',
    variant: {
      titleSuffix: '변형: 정렬 유지 삽입 위치(Lower Bound)',
      story: 'target이 들어갈 가장 왼쪽 정렬 위치를 찾습니다.',
      goal: '오름차순 리스트 nums에서 target 이상인 값이 처음 나오는 인덱스(없으면 len(nums))를 반환하는 lower_bound(nums, target) 함수를 작성하세요.',
      providedData: '예시: ([1, 3, 5, 6], 4) -> 2',
      expectedOutput: 'lower_bound([1, 3, 5, 6], 4) == 2',
      starterCode: 'def lower_bound(nums, target):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def lower_bound(nums, target):\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo',
      grading: {
        mode: 'function',
        functionName: 'lower_bound',
        testCases: [
          { args: [[1, 3, 5, 6], 4], expected: 2, description: '인덱스 2 위치 삽입' },
          { args: [[1, 3, 5, 6], 7], expected: 4, description: '맨 끝 삽입' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-12', sectionId: 'py-3-search', sectionTitle: '이진 탐색 · BFS/DFS 그래프 탐색', order: 12, type: 'write',
    title: '포털 그래프 도달 가능 지역 탐색 (BFS)', conceptTag: '그래프 인접 리스트 · BFS 방문 추적',
    story: '포털 지도(인접 리스트 딕셔너리)가 주어졌을 때, 시작 마을에서 포털을 타고 도달할 수 있는 모든 마을을 오름차순으로 찾으세요.',
    goal: '그래프 딕셔너리 graph와 시작 노드 start를 받아 start에서 도달 가능한 모든 노드(start 포함)를 오름차순 리스트로 반환하는 reachable_nodes(graph, start) 함수를 작성하세요.',
    providedData: '예시: ({"A":["B","C"], "B":["D"], "C":[], "D":[], "E":["F"]}, "A") -> ["A", "B", "C", "D"]',
    expectedOutput: 'reachable_nodes(..., "A") == ["A", "B", "C", "D"]',
    starterCode: 'from collections import deque\n\ndef reachable_nodes(graph, start):\n    visited = {start}\n    q = deque([start])\n    while q:\n        cur = q.popleft()\n        for nxt in graph.get(cur, []):\n            if nxt not in visited:\n                ___\n    return sorted(visited)\n',
    solutionCode: 'from collections import deque\n\ndef reachable_nodes(graph, start):\n    visited = {start}\n    q = deque([start])\n    while q:\n        cur = q.popleft()\n        for nxt in graph.get(cur, []):\n            if nxt not in visited:\n                visited.add(nxt)\n                q.append(nxt)\n    return sorted(visited)',
    grading: {
      mode: 'function',
      functionName: 'reachable_nodes',
      testCases: [
        {
          args: [{ A: ['B', 'C'], B: ['D'], C: [], D: [], E: ['F'] }, 'A'],
          expected: ['A', 'B', 'C', 'D'],
          description: '연결된 4개 노드 탐색 (E, F 제외)',
        },
        {
          args: [{ A: ['B'], B: ['A'] }, 'A'],
          expected: ['A', 'B'],
          description: '사이클(순환) 그래프 무한루프 방어',
        },
      ],
    },
    h1: 'visited 집합으로 이미 방문한 노드를 체크해 사이클 무한 루프를 막고, 새 노드만 visited.add(nxt)와 q.append(nxt)로 추가합니다.',
    h2: 'BFS의 핵심 3요소는 visited 집합, deque 큐, while q 루프입니다.',
    h2Code: 'visited.add(nxt)\nq.append(nxt)',
    h3: 'visited.add(nxt) 와 q.append(nxt) 두 줄을 넣으세요.',
    h4: 'BFS는 네트워크 연결성·최단 경로 탐색의 핵심 기반입니다.',
    sourceRef: 'Python 중급 3C — 그래프 BFS 탐색',
    variant: {
      titleSuffix: '변형: 두 마을 사이 최단 포털 이동 횟수',
      story: 'start에서 target까지 최소 몇 번 포털을 타야 하는지 구합니다.',
      goal: 'graph에서 start에서 target까지의 최소 간선 수(도달 불가 시 -1)를 반환하는 shortest_hops(graph, start, target) 함수를 작성하세요.',
      providedData: '예시: A->B->D, A->C->D -> 2',
      expectedOutput: 'shortest_hops({"A":["B"],"B":["C"],"C":[]}, "A", "C") == 2',
      starterCode: 'from collections import deque\n\ndef shortest_hops(graph, start, target):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'from collections import deque\n\ndef shortest_hops(graph, start, target):\n    visited = {start}\n    q = deque([(start, 0)])\n    while q:\n        cur, dist = q.popleft()\n        if cur == target:\n            return dist\n        for nxt in graph.get(cur, []):\n            if nxt not in visited:\n                visited.add(nxt)\n                q.append((nxt, dist + 1))\n    return -1',
      grading: {
        mode: 'function',
        functionName: 'shortest_hops',
        testCases: [
          { args: [{ A: ['B', 'C'], B: ['D'], C: ['E'], D: ['E'], E: [] }, 'A', 'E'], expected: 2, description: 'A->C->E 최단 2회' },
          { args: [{ A: ['B'], C: [] }, 'A', 'C'], expected: -1, description: '도달 불가 -1' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-13', sectionId: 'py-3-search', sectionTitle: '이진 탐색 · BFS/DFS 그래프 탐색', order: 13, type: 'write',
    title: '군도(섬) 개수 세기 (2D 격자 DFS/BFS)', conceptTag: '2차원 격자 탐색 · 4방향 이동',
    story: '1은 땅(섬), 0은 바다인 지도에서 상하좌우로 연결된 섬이 모두 몇 개인지 조사해야 합니다.',
    goal: '0과 1로 이루어진 2차원 리스트 grid에서 상하좌우로 연결된 1 덩어리(섬)의 개수를 반환하는 count_islands(grid) 함수를 작성하세요.',
    providedData: '예시: [[1,1,0],[1,0,0],[0,0,1]] -> 2',
    expectedOutput: 'count_islands([[1,1,0],[1,0,0],[0,0,1]]) == 2',
    starterCode: 'def count_islands(grid):\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    visited = set()\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1 and (r, c) not in visited:\n                count += 1\n                stack = [(r, c)]\n                visited.add((r, c))\n                while stack:\n                    cr, cc = stack.pop()\n                    for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n                        nr, nc = cr + dr, cc + dc\n                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in visited:\n                            ___\n    return count\n',
    solutionCode: 'def count_islands(grid):\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    visited = set()\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1 and (r, c) not in visited:\n                count += 1\n                stack = [(r, c)]\n                visited.add((r, c))\n                while stack:\n                    cr, cc = stack.pop()\n                    for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n                        nr, nc = cr + dr, cc + dc\n                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in visited:\n                            visited.add((nr, nc))\n                            stack.append((nr, nc))\n    return count',
    grading: {
      mode: 'function',
      functionName: 'count_islands',
      testCases: [
        { args: [[[1, 1, 0], [1, 0, 0], [0, 0, 1]]], expected: 2, description: '섬 2개' },
        { args: [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]], expected: 5, description: '대각선은 연결 안 됨 -> 5개' },
        { args: [[[0, 0], [0, 0]]], expected: 0, description: '섬 없음 -> 0' },
      ],
    },
    h1: '방문하지 않은 땅(1)을 만날 때마다 count += 1하고, DFS/BFS로 연결된 모든 땅을 visited에 기록합니다.',
    h2: '상하좌우 4방향은 ((-1,0), (1,0), (0,-1), (0,1)) 튜플로 깔끔하게 순회합니다.',
    h2Code: 'visited.add((nr, nc))\nstack.append((nr, nc))',
    h3: 'visited.add((nr, nc)) 와 stack.append((nr, nc)) 를 넣으세요.',
    h4: '격자 연결 요소 탐색은 이미지 영역 분할과 게임 맵 탐색의 핵심 패턴입니다.',
    sourceRef: 'Python 중급 3C — 2D 격자 DFS 섬 개수',
    variant: {
      titleSuffix: '변형: 가장 큰 섬의 넓이 구하기',
      story: '섬들 중 칸 수가 가장 넓은 섬의 크기를 반환합니다.',
      goal: '0과 1로 된 grid에서 가장 큰 섬의 칸 수(섬 없으면 0)를 반환하는 max_island_area(grid) 함수를 작성하세요.',
      providedData: '예시: [[1,1,0],[1,0,0],[0,0,1]] -> 3',
      expectedOutput: 'max_island_area([[1,1,0],[1,0,0],[0,0,1]]) == 3',
      starterCode: 'def max_island_area(grid):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def max_island_area(grid):\n    if not grid: return 0\n    rows, cols = len(grid), len(grid[0])\n    visited = set()\n    best = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1 and (r, c) not in visited:\n                area = 0\n                stack = [(r, c)]\n                visited.add((r, c))\n                while stack:\n                    cr, cc = stack.pop()\n                    area += 1\n                    for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n                        nr, nc = cr + dr, cc + dc\n                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in visited:\n                            visited.add((nr, nc))\n                            stack.append((nr, nc))\n                best = max(best, area)\n    return best',
      grading: {
        mode: 'function',
        functionName: 'max_island_area',
        testCases: [
          { args: [[[1, 1, 0], [1, 0, 0], [0, 0, 1]]], expected: 3, description: '최대 섬 넓이 3' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-14', sectionId: 'py-3-search', sectionTitle: '이진 탐색 · BFS/DFS 그래프 탐색', order: 14, type: 'write',
    title: '2D 격자 4방향 인접 합 최댓값 좌표 탐색', conceptTag: '2차원 격자 탐색 · 4방향 커널 합',
    story: '던전 열감지 지도가 2차원 숫자 격자로 펼쳐져 있습니다. 각 칸의 상하좌우 유효한 이웃 칸 값의 합(자기 자신 제외)이 가장 큰 좌표 [r, c]를 찾아내세요.',
    goal: '2차원 정수 리스트 grid에서 상하좌우 유효한 이웃 칸 값의 합(자기 자신 제외)이 가장 큰 좌표 [r, c]를 반환하는 max_neighbor_cell(grid) 함수를 작성하세요. (동률 시 행이 작고, 행도 같으면 열이 작은 좌표 우선)',
    providedData: '예시: [[1,2,3],[4,5,6],[7,8,9]] -> (2,1)의 이웃 합 5+7+9=21이 최대이므로 [2, 1]',
    expectedOutput: 'max_neighbor_cell([[1,2,3],[4,5,6],[7,8,9]]) == [2, 1]',
    starterCode: 'def max_neighbor_cell(grid):\n    rows, cols = len(grid), len(grid[0])\n    best_sum = float("-inf")\n    best_pos = [0, 0]\n    for r in range(rows):\n        for c in range(cols):\n            s = 0\n            for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < rows and 0 <= nc < cols:\n                    s += ___\n            if s > best_sum:\n                best_sum = s\n                best_pos = [r, c]\n    return best_pos\n',
    solutionCode: 'def max_neighbor_cell(grid):\n    rows, cols = len(grid), len(grid[0])\n    best_sum = float("-inf")\n    best_pos = [0, 0]\n    for r in range(rows):\n        for c in range(cols):\n            s = 0\n            for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < rows and 0 <= nc < cols:\n                    s += grid[nr][nc]\n            if s > best_sum:\n                best_sum = s\n                best_pos = [r, c]\n    return best_pos',
    grading: {
      mode: 'function',
      functionName: 'max_neighbor_cell',
      testCases: [
        { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [2, 1], description: '(2,1) 이웃 합 21로 최대' },
        { args: [[[5, 1], [1, 5]]], expected: [0, 1], description: '동률(10) 시 행·열 우선 [0, 1]' },
        { args: [[[0, 9, 0], [9, 1, 9], [0, 9, 0]]], expected: [1, 1], description: '중앙 (1,1) 이웃 합 36' },
      ],
    },
    h1: '각 좌표 (r, c)마다 4방향 오프셋 ((-1,0),(1,0),(0,-1),(0,1))을 적용해 경계 안쪽인 grid[nr][nc]만 합산합니다.',
    h2: '행→열 순서로 순회하면서 엄격한 부등호(s > best_sum)로 갱신하면 동률 시 자동으로 작은 행·열 좌표가 유지됩니다.',
    h2Code: 'if 0 <= nr < rows and 0 <= nc < cols:\n    s += grid[nr][nc]',
    h3: 'grid[nr][nc] 를 빈칸에 채우세요.',
    h4: '4방향 델타 배열 + 경계 검사 + 최댓값 좌표 추적은 2D 시뮬레이션과 이미지 필터링의 핵심 패턴입니다.',
    sourceRef: 'Python 중급 3C — 2D 4방향 커널 최댓값 탐색',
    variant: {
      titleSuffix: '변형: 2D 격자 봉우리(Peak) 칸 개수 세기',
      story: '상하좌우 모든 유효한 이웃 칸보다 값이 엄격히 큰 봉우리 칸의 개수를 셉니다.',
      goal: '2차원 정수 리스트 grid에서 상하좌우의 모든 유효한 이웃보다 값이 엄격히 큰 봉우리(Peak) 칸의 개수를 반환하는 count_peaks(grid) 함수를 작성하세요.',
      providedData: '예시: [[1,5,2],[4,2,6],[3,8,1]] -> 봉우리 4개 (5, 4, 6, 8)',
      expectedOutput: 'count_peaks([[1,5,2],[4,2,6],[3,8,1]]) == 4',
      starterCode: 'def count_peaks(grid):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def count_peaks(grid):\n    rows, cols = len(grid), len(grid[0])\n    peaks = 0\n    for r in range(rows):\n        for c in range(cols):\n            ok = True\n            for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] >= grid[r][c]:\n                    ok = False\n                    break\n            if ok:\n                peaks += 1\n    return peaks',
      grading: {
        mode: 'function',
        functionName: 'count_peaks',
        testCases: [
          { args: [[[1, 5, 2], [4, 2, 6], [3, 8, 1]]], expected: 4, description: '봉우리 4개 (5, 4, 6, 8)' },
          { args: [[[3, 3], [3, 3]]], expected: 0, description: '모두 같은 값 -> 봉우리 0개' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-15', sectionId: 'py-3-search', sectionTitle: '이진 탐색 · BFS/DFS 그래프 탐색', order: 15, type: 'boss',
    bossTier: 'mid',
    boss: {
      id: 'gargoyle_data',
      name: '탐색 수호자 가고일',
      title: '3C 구간 보스',
      maxHp: 185,
      introLine: '포털 그래프에서 출발지부터 목적지까지 최소 몇 번 이동해야 닿는지 BFS로 밝혀 보아라!',
      defeatLine: '최단 거리 BFS까지 완벽하구나! 3D 그리디·기초 DP 성전으로 가라.',
      dropItemIds: [],
    },
    title: '[보스] 포털 네트워크 최단 이동 횟수 (BFS)', conceptTag: '그래프 BFS · 최단 거리',
    story: '마을 간 포털 연결 지도(graph)에서 시작 마을 start로부터 목표 마을 target까지 최소 몇 번 포털을 타야 도착하는지 구하세요.',
    goal: '인접 리스트 딕셔너리 graph와 start, target을 받아 최단 이동 횟수(도달 불가 시 -1)를 반환하는 min_portals(graph, start, target) 함수를 작성하세요.',
    providedData: '예시: ({"A":["B","C"],"B":["D"],"C":["D","E"],"D":["E"],"E":[]}, "A", "E") -> 2 (A->C->E)',
    expectedOutput: 'min_portals(..., "A", "E") == 2',
    starterCode: 'from collections import deque\n\ndef min_portals(graph, start, target):\n    q = deque([(start, 0)])\n    visited = {start}\n    while q:\n        cur, dist = q.popleft()\n        if cur == target:\n            return dist\n        for nxt in graph.get(cur, []):\n            if nxt not in visited:\n                visited.add(nxt)\n                q.append(___)\n    return -1\n',
    solutionCode: 'from collections import deque\n\ndef min_portals(graph, start, target):\n    q = deque([(start, 0)])\n    visited = {start}\n    while q:\n        cur, dist = q.popleft()\n        if cur == target:\n            return dist\n        for nxt in graph.get(cur, []):\n            if nxt not in visited:\n                visited.add(nxt)\n                q.append((nxt, dist + 1))\n    return -1',
    grading: {
      mode: 'function',
      functionName: 'min_portals',
      testCases: [
        { args: [{ A: ['B', 'C'], B: ['D'], C: ['D', 'E'], D: ['E'], E: [] }, 'A', 'E'], expected: 2, description: 'A->C->E 최단 2회' },
        { args: [{ A: ['B'], B: ['A'], C: [] }, 'A', 'C'], expected: -1, description: '도달 불가 -> -1' },
        { args: [{ A: ['B'] }, 'A', 'A'], expected: 0, description: '시작==도착 -> 0회' },
      ],
    },
    h1: 'BFS 큐에 (노드, 이동거리) 쌍을 담아 확장할 때 (nxt, dist + 1)을 넣으면 처음 target을 만나는 순간이 최단 거리입니다.',
    h2: 'q.append((nxt, dist + 1))',
    h2Code: 'visited.add(nxt)\nq.append((nxt, dist + 1))',
    h3: '(nxt, dist + 1) 을 빈칸에 넣으세요.',
    h4: 'BFS 최단 경로 탐색은 지하철 노선도·SNS 촌수 계산의 핵심 알고리즘입니다.',
    sourceRef: 'Python 중급 3C 보스 — 그래프 BFS 최단 거리',
    variant: {
      titleSuffix: '변형: 정렬된 리스트에서 범위 [lo, hi] 개수 세기',
      story: '정렬된 리스트에서 lo 이상 hi 이하인 값의 개수를 효율적으로 구합니다.',
      goal: '오름차순 리스트 nums에서 lo <= x <= hi인 원소 개수를 반환하는 count_in_range(nums, lo, hi) 함수를 작성하세요.',
      providedData: '예시: ([1, 3, 5, 7, 9, 11], 3, 9) -> 4',
      expectedOutput: 'count_in_range([1, 3, 5, 7, 9, 11], 3, 9) == 4',
      starterCode: 'from bisect import bisect_left, bisect_right\n\ndef count_in_range(nums, lo, hi):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'from bisect import bisect_left, bisect_right\n\ndef count_in_range(nums, lo, hi):\n    return bisect_right(nums, hi) - bisect_left(nums, lo)',
      grading: {
        mode: 'function',
        functionName: 'count_in_range',
        testCases: [
          { args: [[1, 3, 5, 7, 9, 11], 3, 9], expected: 4, description: '3,5,7,9 -> 4개' },
        ],
      },
    },
  }),

  // =========================================================================
  // SECTION 3D: 그리디 · 동적 계획법(DP) (3-16 ~ 3-20)
  // =========================================================================
  mkPy3({
    id: '3-16', sectionId: 'py-3-dp', sectionTitle: '그리디 · 동적 계획법(DP)', order: 16, type: 'write',
    title: '그리디 회의실 최대 배정', conceptTag: '그리디(Greedy) · 종료 시간 정렬',
    story: '길드 회의실이 1개뿐입니다. 여러 파티의 회의 [시작, 종료] 예약 중 겹치지 않게 가장 많은 회의를 배정하세요.',
    goal: '[시작, 종료] 리스트 meetings에서 겹치지 않게 선택할 수 있는 최대 회의 수를 반환하는 max_meetings(meetings) 함수를 작성하세요. (이전 종료 <= 다음 시작이면 가능)',
    providedData: '예시: [[1, 4], [3, 5], [0, 6], [5, 7], [8, 9]] -> 3 ([1,4], [5,7], [8,9])',
    expectedOutput: 'max_meetings([[1, 4], [3, 5], [0, 6], [5, 7], [8, 9]]) == 3',
    starterCode: 'def max_meetings(meetings):\n    ordered = sorted(meetings, key=lambda m: (___, m[0]))\n    count = 0\n    last_end = -1\n    for start, end in ordered:\n        if start >= last_end:\n            count += 1\n            last_end = end\n    return count\n',
    solutionCode: 'def max_meetings(meetings):\n    ordered = sorted(meetings, key=lambda m: (m[1], m[0]))\n    count = 0\n    last_end = -1\n    for start, end in ordered:\n        if start >= last_end:\n            count += 1\n            last_end = end\n    return count',
    grading: {
      mode: 'function',
      functionName: 'max_meetings',
      testCases: [
        { args: [[[1, 4], [3, 5], [0, 6], [5, 7], [8, 9]]], expected: 3, description: '최대 3개 배정' },
        { args: [[[1, 10], [2, 3], [4, 5], [6, 7]]], expected: 3, description: '긴 회의 대신 짧은 3개 선택' },
      ],
    },
    h1: '가장 빨리 끝나는 회의(종료 시간 m[1] 오름차순)부터 고르면 남은 시간이 최대가 되어 최적해가 보장됩니다.',
    h2: 'sorted(meetings, key=lambda m: (m[1], m[0]))',
    h2Code: 'ordered = sorted(meetings, key=lambda m: (m[1], m[0]))',
    h3: 'm[1] 을 빈칸에 넣으세요.',
    h4: '활동 선택 문제(Activity Selection)는 그리디 알고리즘의 가장 대표적인 교과서 문제입니다.',
    sourceRef: 'Python 중급 3D — 그리디 회의실 배정',
    variant: {
      titleSuffix: '변형: 최소 동전 개수(그리디 500/100/50/10)',
      story: '500, 100, 50, 10골드 동전으로 거스름돈을 최소 개수로 지급합니다.',
      goal: '10의 배수 정수 amount를 [500, 100, 50, 10] 동전으로 거슬러줄 때 최소 동전 개수를 반환하는 min_coins_greedy(amount) 함수를 작성하세요.',
      providedData: '예시: 1260 -> 6개 (500*2 + 100*2 + 50*1 + 10*1)',
      expectedOutput: 'min_coins_greedy(1260) == 6',
      starterCode: 'def min_coins_greedy(amount):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def min_coins_greedy(amount):\n    cnt = 0\n    for coin in (500, 100, 50, 10):\n        cnt += amount // coin\n        amount %= coin\n    return cnt',
      grading: {
        mode: 'function',
        functionName: 'min_coins_greedy',
        testCases: [
          { args: [1260], expected: 6, description: '1260 -> 6개' },
          { args: [800], expected: 4, description: '800 -> 4개' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-17', sectionId: 'py-3-dp', sectionTitle: '그리디 · 동적 계획법(DP)', order: 17, type: 'write',
    title: '마법 탑 계단 오르기 (1D DP)', conceptTag: '동적 계획법(DP) · 점화식',
    story: '한 번에 1계단 또는 2계단씩 올라갈 수 있습니다. n번째 계단에 도달하는 총 방법의 수를 DP로 구하세요.',
    goal: '양의 정수 n에 대해 1칸 또는 2칸씩 올라 n칸에 도달하는 경우의 수를 반환하는 climb_stairs(n) 함수를 작성하세요.',
    providedData: '예시: n=1 -> 1, n=2 -> 2, n=4 -> 5, n=5 -> 8',
    expectedOutput: 'climb_stairs(5) == 8',
    starterCode: 'def climb_stairs(n):\n    if n <= 2:\n        return n\n    dp = [0] * (n + 1)\n    dp[1], dp[2] = 1, 2\n    for i in range(3, n + 1):\n        dp[i] = ___\n    return dp[n]\n',
    solutionCode: 'def climb_stairs(n):\n    if n <= 2:\n        return n\n    dp = [0] * (n + 1)\n    dp[1], dp[2] = 1, 2\n    for i in range(3, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n    return dp[n]',
    grading: {
      mode: 'function',
      functionName: 'climb_stairs',
      testCases: [
        { args: [1], expected: 1, description: '1칸 -> 1가지' },
        { args: [4], expected: 5, description: '4칸 -> 5가지' },
        { args: [10], expected: 89, description: '10칸 -> 89가지' },
      ],
    },
    h1: 'i번째 계단은 (i-1)에서 1칸 오르거나 (i-2)에서 2칸 오르는 두 경우의 합입니다.',
    h2: '점화식: dp[i] = dp[i - 1] + dp[i - 2]',
    h2Code: 'dp[i] = dp[i - 1] + dp[i - 2]',
    h3: 'dp[i - 1] + dp[i - 2] 를 빈칸에 입력하세요.',
    h4: '작은 부분 문제의 답을 배열에 저장해 재사용하는 것이 DP의 핵심입니다.',
    sourceRef: 'Python 중급 3D — 1D DP 계단 오르기',
    variant: {
      titleSuffix: '변형: 인접하지 않은 보물 상자 최대 합(House Robber)',
      story: '인접한 두 상자를 동시에 열 수 없을 때 얻을 수 있는 최대 골드를 구합니다.',
      goal: '음이 아닌 정수 리스트 chests에서 인접한 원소를 동시에 고르지 않고 얻을 수 있는 최대 합을 반환하는 max_non_adjacent(chests) 함수를 작성하세요.',
      providedData: '예시: [2, 7, 9, 3, 1] -> 12 (2 + 9 + 1)',
      expectedOutput: 'max_non_adjacent([2, 7, 9, 3, 1]) == 12',
      starterCode: 'def max_non_adjacent(chests):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def max_non_adjacent(chests):\n    prev2, prev1 = 0, 0\n    for val in chests:\n        prev2, prev1 = prev1, max(prev1, prev2 + val)\n    return prev1',
      grading: {
        mode: 'function',
        functionName: 'max_non_adjacent',
        testCases: [
          { args: [[2, 7, 9, 3, 1]], expected: 12, description: '2+9+1 = 12' },
          { args: [[1, 2, 3, 1]], expected: 4, description: '1+3 = 4' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-18', sectionId: 'py-3-dp', sectionTitle: '그리디 · 동적 계획법(DP)', order: 18, type: 'write',
    title: '최대 연속 부분합 (카데인 알고리즘)', conceptTag: 'Kadane DP · O(n) 최대 구간합',
    story: '손실(음수)과 이익(양수)이 섞인 일별 수익표에서 연속된 기간 중 최대 누적 수익을 구해야 합니다.',
    goal: '비어 있지 않은 정수 리스트 nums에서 연속된 부분 리스트(길이 1 이상)의 최대 합을 반환하는 max_subarray(nums) 함수를 작성하세요.',
    providedData: '예시: [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6 ([4, -1, 2, 1])',
    expectedOutput: 'max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6',
    starterCode: 'def max_subarray(nums):\n    cur = best = nums[0]\n    for x in nums[1:]:\n        cur = max(___, ___)\n        best = max(best, cur)\n    return best\n',
    solutionCode: 'def max_subarray(nums):\n    cur = best = nums[0]\n    for x in nums[1:]:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best',
    grading: {
      mode: 'function',
      functionName: 'max_subarray',
      testCases: [
        { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, description: '[4,-1,2,1] -> 6' },
        { args: [[-5, -2, -8]], expected: -2, description: '모두 음수여도 최댓값 -2 정확 반환' },
      ],
    },
    h1: '현재 원소 x에서 새로 시작하는 것(x)과 이전 구간에 이어붙이는 것(cur + x) 중 큰 쪽을 선택합니다.',
    h2: 'cur = max(x, cur + x) 가 카데인(Kadane) 알고리즘의 핵심 점화식입니다.',
    h2Code: 'cur = max(x, cur + x)\nbest = max(best, cur)',
    h3: 'x 와 cur + x 를 max() 안에 넣으세요.',
    h4: '모두 음수인 배열에서도 초기값을 0이 아닌 nums[0]으로 잡으면 완벽히 동작합니다.',
    sourceRef: 'Python 중급 3D — Kadane 최대 부분합 DP',
    variant: {
      titleSuffix: '변형: 주식 1회 매수·매도 최대 수익',
      story: '일별 가격표에서 싸게 사서 나중에 비싸게 팔 때의 최대 수익을 구합니다.',
      goal: '일별 가격 리스트 prices에서 1번 사고 1번 팔아 얻을 수 있는 최대 이익(이익 불가 시 0)을 반환하는 max_profit(prices) 함수를 작성하세요.',
      providedData: '예시: [7, 1, 5, 3, 6, 4] -> 5 (1에 사서 6에 판매)',
      expectedOutput: 'max_profit([7, 1, 5, 3, 6, 4]) == 5',
      starterCode: 'def max_profit(prices):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def max_profit(prices):\n    if not prices: return 0\n    min_p = prices[0]\n    best = 0\n    for p in prices[1:]:\n        best = max(best, p - min_p)\n        min_p = min(min_p, p)\n    return best',
      grading: {
        mode: 'function',
        functionName: 'max_profit',
        testCases: [
          { args: [[7, 1, 5, 3, 6, 4]], expected: 5, description: '1 매수 -> 6 매도 = 5' },
          { args: [[7, 6, 4, 3, 1]], expected: 0, description: '계속 하락 -> 0' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-19', sectionId: 'py-3-dp', sectionTitle: '그리디 · 동적 계획법(DP)', order: 19, type: 'write',
    title: '상점 시세 1회 매수·매도 최대 수익', conceptTag: '그리디 상태 추적 · O(n)',
    story: '매일 바뀌는 마법석 시세표에서 가장 좋은 날에 1번 사고, 그보다 나중 날에 1번 팔아 얻을 수 있는 최대 차익을 구합니다.',
    goal: '일별 가격 리스트 prices에서 1번 사고 나중에 1번 팔아 얻을 수 있는 최대 수익(이익 불가 시 0)을 반환하는 best_trade_profit(prices) 함수를 작성하세요.',
    providedData: '예시: [7, 1, 5, 3, 6, 4] -> 5 (1에 사서 6에 판매)',
    expectedOutput: 'best_trade_profit([7, 1, 5, 3, 6, 4]) == 5',
    starterCode: 'def best_trade_profit(prices):\n    if not prices:\n        return 0\n    min_price = prices[0]\n    best = 0\n    for p in prices[1:]:\n        best = max(best, ___)\n        min_price = min(min_price, p)\n    return best\n',
    solutionCode: 'def best_trade_profit(prices):\n    if not prices:\n        return 0\n    min_price = prices[0]\n    best = 0\n    for p in prices[1:]:\n        best = max(best, p - min_price)\n        min_price = min(min_price, p)\n    return best',
    grading: {
      mode: 'function',
      functionName: 'best_trade_profit',
      testCases: [
        { args: [[7, 1, 5, 3, 6, 4]], expected: 5, description: '1 매수 -> 6 매도 = 5' },
        { args: [[7, 6, 4, 3, 1]], expected: 0, description: '계속 하락 -> 0' },
        { args: [[2, 9]], expected: 7, description: '2 매수 -> 9 매도 = 7' },
      ],
    },
    h1: '지금까지 본 최저가(min_price)를 기억해 두면서 오늘 팔았을 때의 이익(p - min_price)으로 최댓값을 갱신합니다.',
    h2: 'best = max(best, p - min_price)',
    h2Code: 'best = max(best, p - min_price)\nmin_price = min(min_price, p)',
    h3: 'p - min_price 를 빈칸에 입력하세요.',
    h4: '이중 반복 O(n²) 대신 지금까지의 최솟값 변수 1개로 O(n)에 해결하는 대표 중급 최적화 기법입니다.',
    sourceRef: 'Python 중급 3D — 1회 매매 최대 수익',
    variant: {
      titleSuffix: '변형: 여러 번 매매 가능할 때 최대 수익',
      story: '전날보다 가격이 오를 때마다 차익을 모두 챙길 수 있을 때의 총 수익을 구합니다.',
      goal: 'prices에서 가격이 오르는 모든 구간(prices[i] > prices[i-1])의 차익 합계를 반환하는 multi_trade_profit(prices) 함수를 작성하세요.',
      providedData: '예시: [1, 5, 3, 6, 4] -> (5-1)+(6-3) = 7',
      expectedOutput: 'multi_trade_profit([1, 5, 3, 6, 4]) == 7',
      starterCode: 'def multi_trade_profit(prices):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def multi_trade_profit(prices):\n    profit = 0\n    for i in range(1, len(prices)):\n        if prices[i] > prices[i - 1]:\n            profit += prices[i] - prices[i - 1]\n    return profit',
      grading: {
        mode: 'function',
        functionName: 'multi_trade_profit',
        testCases: [
          { args: [[1, 5, 3, 6, 4]], expected: 7, description: '4 + 3 = 7' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-20', sectionId: 'py-3-dp', sectionTitle: '그리디 · 동적 계획법(DP)', order: 20, type: 'boss',
    bossTier: 'mid',
    boss: {
      id: 'golem_slate',
      name: '예산 심사 거신',
      title: '3D 구간 보스',
      maxHp: 195,
      introLine: '주어진 예산 안에서 가장 많은 부서를 지원할 수 있는 최대 부서 수를 그리디로 계산하라!',
      defeatLine: '완벽한 그리디 최적화다! 마지막 3E 클래스·시뮬레이션 구역으로 가라!',
      dropItemIds: [],
    },
    title: '[보스] 길드 예산 최대 부서 지원 (그리디 정렬)', conceptTag: '그리디 · 정렬 + 누적 예산 종합',
    story: '부서별 요청 예산 리스트(requests)와 총 예산(budget)이 주어집니다. 최대한 많은 부서에 예산을 전액 지원하려면 몇 개 부서까지 가능할까요?',
    goal: '요청 금액 리스트 requests와 총 예산 budget을 받아 예산 내에서 지원 가능한 최대 부서 수를 반환하는 max_supported_depts(requests, budget) 함수를 작성하세요.',
    providedData: '예시: ([100, 300, 200, 500, 400], 600) -> 3개 (100+200+300=600)',
    expectedOutput: 'max_supported_depts([100, 300, 200, 500, 400], 600) == 3',
    starterCode: 'def max_supported_depts(requests, budget):\n    count = 0\n    for req in sorted(requests):\n        if ___:\n            budget -= req\n            count += 1\n        else:\n            break\n    return count\n',
    solutionCode: 'def max_supported_depts(requests, budget):\n    count = 0\n    for req in sorted(requests):\n        if budget >= req:\n            budget -= req\n            count += 1\n        else:\n            break\n    return count',
    grading: {
      mode: 'function',
      functionName: 'max_supported_depts',
      testCases: [
        { args: [[100, 300, 200, 500, 400], 600], expected: 3, description: '100+200+300 = 600 -> 3부서' },
        { args: [[200, 200, 300], 1000], expected: 3, description: '전체 지원 가능 -> 3부서' },
        { args: [[500, 600], 100], expected: 0, description: '예산 부족 -> 0부서' },
      ],
    },
    h1: '요청 금액이 적은 부서부터 오름차순(sorted)으로 먼저 지원해야 최대 부서 수를 지원할 수 있습니다.',
    h2: 'if budget >= req: budget -= req; count += 1',
    h2Code: 'for req in sorted(requests):\n    if budget >= req:\n        budget -= req\n        count += 1',
    h3: 'budget >= req 를 빈칸에 채우세요.',
    h4: '정렬 후 작은 것부터 채우는 그리디 패턴은 코딩 테스트 중급 단골 문제입니다.',
    sourceRef: 'Python 중급 3D 보스 — 예산 최대 지원 그리디',
    variant: {
      titleSuffix: '변형: 구명보트 최소 대수 (2인승 투 포인터 그리디)',
      story: '최대 2명, 무게 제한 limit인 구명보트로 모든 모험가를 태울 최소 보트 수를 구합니다.',
      goal: '몸무게 리스트 weights와 보트 한도 limit을 받아 필요한 최소 보트 수를 반환하는 min_boats(weights, limit) 함수를 작성하세요.',
      providedData: '예시: ([70, 50, 80, 50], 100) -> 3척 ((50,50), (70), (80))',
      expectedOutput: 'min_boats([70, 50, 80, 50], 100) == 3',
      starterCode: 'def min_boats(weights, limit):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def min_boats(weights, limit):\n    w = sorted(weights)\n    lo, hi = 0, len(w) - 1\n    boats = 0\n    while lo <= hi:\n        if w[lo] + w[hi] <= limit:\n            lo += 1\n        hi -= 1\n        boats += 1\n    return boats',
      grading: {
        mode: 'function',
        functionName: 'min_boats',
        testCases: [
          { args: [[70, 50, 80, 50], 100], expected: 3, description: '최소 3척' },
          { args: [[40, 50, 60, 70], 100], expected: 3, description: '(40,60), (50), (70) -> 3척' },
        ],
      },
    },
  }),

  // =========================================================================
  // SECTION 3E: 클래스(OOP) · 중첩 데이터 & 중급 최종 보스 (3-21 ~ 3-25)
  // =========================================================================
  mkPy3({
    id: '3-21', sectionId: 'py-3-oop', sectionTitle: '클래스(OOP) · 데이터 파이프라인 & 중급 보스', order: 21, type: 'write',
    title: '모험가 클래스(Hero)와 체력 제어', conceptTag: 'class · __init__ · 메서드 캡슐화',
    story: '모험가의 체력이 0 미만으로 떨어지거나 최대 체력(max_hp)을 넘지 않도록 안전하게 관리하는 클래스를 설계합니다.',
    goal: 'Hero 클래스(__init__(name, max_hp), take_damage(dmg), heal(amt))를 작성하고, Hero("아리아", 100)에 데미지 40 -> 회복 25 -> 데미지 100을 적용한 최종 hp를 반환하는 simulate_hero(max_hp, events) 함수를 완성하세요.',
    providedData: 'events 예시: [["dmg", 40], ["heal", 25], ["dmg", 100]] -> 0',
    expectedOutput: 'simulate_hero(100, [["dmg", 40], ["heal", 25]]) == 85',
    starterCode: 'class Hero:\n    def __init__(self, name, max_hp):\n        self.name = name\n        self.max_hp = max_hp\n        self.hp = max_hp\n\n    def take_damage(self, dmg):\n        self.hp = max(0, ___)\n\n    def heal(self, amt):\n        self.hp = min(self.max_hp, ___)\n\ndef simulate_hero(max_hp, events):\n    h = Hero("아리아", max_hp)\n    for kind, val in events:\n        if kind == "dmg":\n            h.take_damage(val)\n        elif kind == "heal":\n            h.heal(val)\n    return h.hp\n',
    solutionCode: 'class Hero:\n    def __init__(self, name, max_hp):\n        self.name = name\n        self.max_hp = max_hp\n        self.hp = max_hp\n\n    def take_damage(self, dmg):\n        self.hp = max(0, self.hp - dmg)\n\n    def heal(self, amt):\n        self.hp = min(self.max_hp, self.hp + amt)\n\ndef simulate_hero(max_hp, events):\n    h = Hero("아리아", max_hp)\n    for kind, val in events:\n        if kind == "dmg":\n            h.take_damage(val)\n        elif kind == "heal":\n            h.heal(val)\n    return h.hp',
    grading: {
      mode: 'function',
      functionName: 'simulate_hero',
      requiredKeywords: [{ keyword: 'class Hero', label: 'Hero 클래스 정의' }],
      testCases: [
        { args: [100, [['dmg', 40], ['heal', 25]]], expected: 85, description: '100 - 40 + 25 = 85' },
        { args: [100, [['dmg', 30], ['heal', 80]]], expected: 100, description: '최대 체력 상한 클램핑' },
        { args: [100, [['dmg', 150]]], expected: 0, description: '최소 체력 0 하한 클램핑' },
      ],
    },
    h1: '피해는 max(0, self.hp - dmg), 회복은 min(self.max_hp, self.hp + amt)으로 경계를 안전하게 고정합니다.',
    h2: '상태(hp)와 상태를 변경하는 규칙(take_damage, heal)을 한 클래스에 묶는 것이 OOP 캡슐화입니다.',
    h2Code: 'self.hp = max(0, self.hp - dmg)\nself.hp = min(self.max_hp, self.hp + amt)',
    h3: 'self.hp - dmg 와 self.hp + amt 를 채우세요.',
    h4: '클래스 메서드로 경계 조건을 숨겨두면 외부 코드가 실수로 음수 체력을 만들 수 없습니다.',
    sourceRef: 'Python 중급 3E — 클래스 설계와 캡슐화',
    variant: {
      titleSuffix: '변형: 은행 계좌(Account) 입출금 시뮬레이션',
      story: '잔액보다 큰 출금 요청은 무시하는 Account 클래스를 작성합니다.',
      goal: '초기 잔액 init_bal과 ["in"/"out", 금액] 리스트 ops를 처리해 최종 잔액을 반환하는 simulate_account(init_bal, ops) 함수를 작성하세요.',
      providedData: '예시: (100, [["out", 150], ["in", 50], ["out", 120]]) -> 30',
      expectedOutput: 'simulate_account(100, [["out", 150], ["in", 50], ["out", 120]]) == 30',
      starterCode: 'def simulate_account(init_bal, ops):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'class Account:\n    def __init__(self, bal):\n        self.bal = bal\n    def deposit(self, amt):\n        self.bal += amt\n    def withdraw(self, amt):\n        if amt <= self.bal:\n            self.bal -= amt\n\ndef simulate_account(init_bal, ops):\n    acc = Account(init_bal)\n    for kind, amt in ops:\n        if kind == "in": acc.deposit(amt)\n        elif kind == "out": acc.withdraw(amt)\n    return acc.bal',
      grading: {
        mode: 'function',
        functionName: 'simulate_account',
        testCases: [
          { args: [100, [['out', 150], ['in', 50], ['out', 120]]], expected: 30, description: '잔액 초과 출금 거절 후 30' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-22', sectionId: 'py-3-oop', sectionTitle: '클래스(OOP) · 데이터 파이프라인 & 중급 보스', order: 22, type: 'write',
    title: '중첩 JSON(딕셔너리) 안전 경로 조회', conceptTag: '중첩 딕셔너리 · 경로 탐색',
    story: 'API 응답처럼 깊게 중첩된 딕셔너리에서 "user.profile.level" 같은 점(.) 경로로 값을 안전하게 꺼내야 합니다.',
    goal: '중첩 딕셔너리 data와 점(.)으로 구분된 경로 path, 기본값 default를 받아 해당 경로의 값(중간 키가 없으면 default)을 반환하는 deep_get(data, path, default) 함수를 작성하세요.',
    providedData: '예시: ({"user": {"profile": {"level": 12}}}, "user.profile.level", 0) -> 12',
    expectedOutput: 'deep_get({"user": {"profile": {"level": 12}}}, "user.profile.level", 0) == 12',
    starterCode: 'def deep_get(data, path, default):\n    cur = data\n    for key in path.split("."):\n        if isinstance(cur, dict) and key in cur:\n            cur = ___\n        else:\n            return default\n    return cur\n',
    solutionCode: 'def deep_get(data, path, default):\n    cur = data\n    for key in path.split("."):\n        if isinstance(cur, dict) and key in cur:\n            cur = cur[key]\n        else:\n            return default\n    return cur',
    grading: {
      mode: 'function',
      functionName: 'deep_get',
      testCases: [
        { args: [{ user: { profile: { level: 12 } } }, 'user.profile.level', 0], expected: 12, description: '3단계 중첩 키 조회' },
        { args: [{ user: {} }, 'user.profile.level', -1], expected: -1, description: '중간 키 누락 시 기본값 반환' },
        { args: [{ a: 5 }, 'a.b', 'NONE'], expected: 'NONE', description: '딕셔너리가 아닌 값 접근 방어' },
      ],
    },
    h1: 'path.split(".")로 키를 하나씩 따라 내려가며 isinstance(cur, dict) and key in cur를 확인합니다.',
    h2: 'cur = cur[key] 로 한 단계씩 깊숙이 진입합니다.',
    h2Code: 'if isinstance(cur, dict) and key in cur:\n    cur = cur[key]',
    h3: 'cur[key] 를 빈칸에 채우세요.',
    h4: '실무 JSON·설정 파일 파싱에서 KeyError를 원천 차단하는 유틸리티 함수입니다.',
    sourceRef: 'Python 중급 3E — 중첩 딕셔너리 경로 탐색',
    variant: {
      titleSuffix: '변형: 딕셔너리 리스트에서 특정 키 합계',
      story: '[{"name":"검","price":500}, {"name":"포션"}]처럼 키가 빠진 항목이 섞인 목록의 가격 합계를 구합니다.',
      goal: '딕셔너리 리스트 rows에서 key에 해당하는 숫자 값들의 합(키 누락 시 0 취급)을 반환하는 sum_field(rows, key) 함수를 작성하세요.',
      providedData: '예시: ([{"price": 100}, {}, {"price": 250}], "price") -> 350',
      expectedOutput: 'sum_field([{"price": 100}, {}, {"price": 250}], "price") == 350',
      starterCode: 'def sum_field(rows, key):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def sum_field(rows, key):\n    return sum(r.get(key, 0) for r in rows)',
      grading: {
        mode: 'function',
        functionName: 'sum_field',
        testCases: [
          { args: [[{ price: 100 }, {}, { price: 250 }], 'price'], expected: 350, description: '누락 키 안전 합산' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-23', sectionId: 'py-3-oop', sectionTitle: '클래스(OOP) · 데이터 파이프라인 & 중급 보스', order: 23, type: 'write',
    title: '인벤토리 매니저 클래스 구현', conceptTag: '클래스 · 딕셔너리 상태 관리',
    story: '아이템 추가(add), 사용(use — 수량 부족 시 무시, 0개가 되면 키 삭제)을 처리하는 인벤토리 클래스를 작성합니다.',
    goal: '명령 리스트 cmds([["add","포션",3], ["use","포션",2], ...])를 처리한 뒤 남아 있는 {아이템: 수량} 딕셔너리를 반환하는 run_inventory(cmds) 함수를 작성하세요.',
    providedData: '예시: [["add","포션",3], ["use","포션",3], ["add","검",1]] -> {"검": 1}',
    expectedOutput: 'run_inventory([["add","포션",3], ["use","포션",3], ["add","검",1]]) == {"검": 1}',
    starterCode: 'class Inventory:\n    def __init__(self):\n        self.items = {}\n    def add(self, name, qty):\n        self.items[name] = self.items.get(name, 0) + qty\n    def use(self, name, qty):\n        if self.items.get(name, 0) >= qty:\n            self.items[name] -= qty\n            if self.items[name] == 0:\n                del ___\n\ndef run_inventory(cmds):\n    inv = Inventory()\n    for action, name, qty in cmds:\n        if action == "add": inv.add(name, qty)\n        elif action == "use": inv.use(name, qty)\n    return inv.items\n',
    solutionCode: 'class Inventory:\n    def __init__(self):\n        self.items = {}\n    def add(self, name, qty):\n        self.items[name] = self.items.get(name, 0) + qty\n    def use(self, name, qty):\n        if self.items.get(name, 0) >= qty:\n            self.items[name] -= qty\n            if self.items[name] == 0:\n                del self.items[name]\n\ndef run_inventory(cmds):\n    inv = Inventory()\n    for action, name, qty in cmds:\n        if action == "add": inv.add(name, qty)\n        elif action == "use": inv.use(name, qty)\n    return inv.items',
    grading: {
      mode: 'function',
      functionName: 'run_inventory',
      testCases: [
        { args: [[['add', '포션', 3], ['use', '포션', 3], ['add', '검', 1]]], expected: { 검: 1 }, description: '0개 된 포션 키 삭제' },
        { args: [[['add', '포션', 2], ['use', '포션', 5]]], expected: { 포션: 2 }, description: '수량 부족 시 사용 무시' },
      ],
    },
    h1: '수량이 정확히 0이 되면 del self.items[name]으로 깨끗하게 키를 제거합니다.',
    h2: 'self.items.get(name, 0) >= qty 로 없는 아이템이나 수량 부족을 한 번에 걸러냅니다.',
    h2Code: 'if self.items[name] == 0:\n    del self.items[name]',
    h3: 'self.items[name] 을 빈칸에 입력하세요.',
    h4: '상태 딕셔너리에서 0 수량 키를 정리하는 습관은 메모리·데이터 일관성에 매우 중요합니다.',
    sourceRef: 'Python 중급 3E — 인벤토리 상태 관리 클래스',
    variant: {
      titleSuffix: '변형: LRU 스타일 최근 방문 캐시(최대 크기 k)',
      story: '최대 k개까지만 최근 방문 페이지를 유지하는 캐시를 구현합니다.',
      goal: '접근 순서 pages와 최대 크기 k를 받아, 이미 있으면 최신 위치로 옮기고 꽉 차면 가장 오래된 항목을 제거한 최종 캐시 리스트(오래된->최신)를 반환하는 recent_cache(pages, k) 함수를 작성하세요.',
      providedData: '예시: (["A", "B", "A", "C"], 2) -> ["A", "C"]',
      expectedOutput: 'recent_cache(["A", "B", "A", "C"], 2) == ["A", "C"]',
      starterCode: 'def recent_cache(pages, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def recent_cache(pages, k):\n    cache = []\n    for p in pages:\n        if p in cache:\n            cache.remove(p)\n        elif len(cache) == k:\n            cache.pop(0)\n        cache.append(p)\n    return cache',
      grading: {
        mode: 'function',
        functionName: 'recent_cache',
        testCases: [
          { args: [['A', 'B', 'A', 'C'], 2], expected: ['A', 'C'], description: 'B 퇴출 후 [A, C] 유지' },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-24', sectionId: 'py-3-oop', sectionTitle: '클래스(OOP) · 데이터 파이프라인 & 중급 보스', order: 24, type: 'write',
    title: '파이프라인: 데이터 필터·변환·그룹 요약', conceptTag: '딕셔너리 리스트 파이프라인 · 조건 집계',
    story: '주문 객체 리스트(딕셔너리 배열)에서 완료("DONE") 주문만 골라 회원별 총 구매액이 500G 이상인 VIP 회원 명단을 추출합니다.',
    goal: 'orders([{"member":"aria","amount":300,"status":"DONE"}, ...])에서 status=="DONE"인 주문만 회원별로 합산해, 총액 500 이상인 회원 이름을 오름차순 리스트로 반환하는 find_vips(orders) 함수를 작성하세요.',
    providedData: '예시: aria DONE 300+250=550(VIP), kyle CANCEL 900(제외) -> ["aria"]',
    expectedOutput: 'find_vips([...]) == ["aria"]',
    starterCode: 'def find_vips(orders):\n    totals = {}\n    for o in orders:\n        if o.get("status") != "DONE":\n            continue\n        m = o["member"]\n        totals[m] = totals.get(m, 0) + o["amount"]\n    return sorted([m for m, amt in totals.items() if ___])\n',
    solutionCode: 'def find_vips(orders):\n    totals = {}\n    for o in orders:\n        if o.get("status") != "DONE":\n            continue\n        m = o["member"]\n        totals[m] = totals.get(m, 0) + o["amount"]\n    return sorted([m for m, amt in totals.items() if amt >= 500])',
    grading: {
      mode: 'function',
      functionName: 'find_vips',
      testCases: [
        {
          args: [[
            { member: 'aria', amount: 300, status: 'DONE' },
            { member: 'kyle', amount: 900, status: 'CANCEL' },
            { member: 'aria', amount: 250, status: 'DONE' },
            { member: 'noah', amount: 500, status: 'DONE' },
          ]],
          expected: ['aria', 'noah'],
          description: 'CANCEL 제외, 500 이상 aria/noah 추출',
        },
      ],
    },
    h1: 'SQL의 WHERE status = "DONE" -> GROUP BY member -> HAVING SUM(amount) >= 500 -> ORDER BY member와 정확히 같은 파이프라인입니다.',
    h2: 'amt >= 500 조건으로 필터링 후 sorted()로 정렬합니다.',
    h2Code: 'sorted([m for m, amt in totals.items() if amt >= 500])',
    h3: 'amt >= 500 을 빈칸에 넣으세요.',
    h4: 'Python 데이터 파이프라인과 SQL 쿼리의 사고 흐름이 1:1로 대응됨을 확인할 수 있습니다!',
    sourceRef: 'Python 중급 3E — Filter-Group-Having 파이프라인',
    variant: {
      titleSuffix: '변형: 부서별 최고 연봉자 이름 매핑',
      story: '직원 딕셔너리 리스트에서 부서별 최고 급여자 이름을 딕셔너리로 만듭니다.',
      goal: '[{"dept":"탐험대","name":"카일","sal":500}, ...] 리스트에서 {부서: 최고급여자이름} 딕셔너리를 반환하는 top_earner_by_dept(emps) 함수를 작성하세요.',
      providedData: '예시: 탐험대 최고 -> 카일',
      expectedOutput: 'top_earner_by_dept(...) == {"탐험대": "카일", "도서관": "아리아"}',
      starterCode: 'def top_earner_by_dept(emps):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def top_earner_by_dept(emps):\n    best = {}\n    for e in emps:\n        d = e["dept"]\n        if d not in best or e["sal"] > best[d][1]:\n            best[d] = (e["name"], e["sal"])\n    return {d: info[0] for d, info in best.items()}',
      grading: {
        mode: 'function',
        functionName: 'top_earner_by_dept',
        testCases: [
          {
            args: [[
              { dept: '탐험대', name: '레오', sal: 400 },
              { dept: '탐험대', name: '카일', sal: 510 },
              { dept: '도서관', name: '아리아', sal: 420 },
            ]],
            expected: { 탐험대: '카일', 도서관: '아리아' },
            description: '부서별 1위 추출',
          },
        ],
      },
    },
  }),

  mkPy3({
    id: '3-25', sectionId: 'py-3-oop', sectionTitle: '클래스(OOP) · 데이터 파이프라인 & 중급 보스', order: 25, type: 'boss',
    bossTier: 'stage',
    boss: {
      id: 'dragon_guild',
      name: '중급 천공룡 오메가',
      title: 'Python 3스테이지 최종 보스',
      maxHp: 280,
      introLine: '턴제 전투 규칙을 클래스와 시뮬레이션으로 완벽히 구현해 나를 쓰러뜨려라!',
      defeatLine: '경이롭다! Python 중급(3스테이지)까지 완전히 제패했구나!',
      dropItemIds: [],
    },
    title: '[스테이지 3 최종 보스] 턴제 보스 전투 시뮬레이터', conceptTag: '클래스 · 턴제 시뮬레이션 · 종합 설계',
    story: '영웅과 보스가 번갈아 공격합니다. 영웅이 선공하며, 3턴마다(3, 6, 9...) 영웅의 공격력은 2배 크리티컬이 발동됩니다. 승자와 종료 턴 수를 계산하세요.',
    goal: 'hero_hp, hero_atk, boss_hp, boss_atk를 받아 영웅 선공으로 턴제 전투를 시뮬레이션하고(turn=1부터 시작, turn % 3 == 0이면 영웅 공격력 2배, 보스 hp <= 0이면 즉시 영웅 승리), {"winner": "hero" 또는 "boss", "turns": 종료턴수, "remain_hp": 승자남은체력} 딕셔너리를 반환하는 battle_sim(hero_hp, hero_atk, boss_hp, boss_atk) 함수를 작성하세요.',
    providedData: '예시: (100, 20, 90, 25) -> 1턴(보스70,영웅75) -> 2턴(보스50,영웅50) -> 3턴(크리40->보스10,영웅25) -> 4턴(보스0 -> hero 승, 4턴, 남은체력 25)',
    expectedOutput: 'battle_sim(100, 20, 90, 25) == {"winner": "hero", "turns": 4, "remain_hp": 25}',
    starterCode: 'def battle_sim(hero_hp, hero_atk, boss_hp, boss_atk):\n    turn = 0\n    while hero_hp > 0 and boss_hp > 0:\n        turn += 1\n        dmg = hero_atk * 2 if ___ else hero_atk\n        boss_hp -= dmg\n        if boss_hp <= 0:\n            return {"winner": "hero", "turns": turn, "remain_hp": hero_hp}\n        hero_hp -= boss_atk\n        if hero_hp <= 0:\n            return {"winner": "boss", "turns": turn, "remain_hp": boss_hp}\n    return {"winner": "draw", "turns": turn, "remain_hp": 0}\n',
    solutionCode: 'def battle_sim(hero_hp, hero_atk, boss_hp, boss_atk):\n    turn = 0\n    while hero_hp > 0 and boss_hp > 0:\n        turn += 1\n        dmg = hero_atk * 2 if turn % 3 == 0 else hero_atk\n        boss_hp -= dmg\n        if boss_hp <= 0:\n            return {"winner": "hero", "turns": turn, "remain_hp": hero_hp}\n        hero_hp -= boss_atk\n        if hero_hp <= 0:\n            return {"winner": "boss", "turns": turn, "remain_hp": boss_hp}\n    return {"winner": "draw", "turns": turn, "remain_hp": 0}',
    grading: {
      mode: 'function',
      functionName: 'battle_sim',
      testCases: [
        {
          args: [100, 20, 90, 25],
          expected: { winner: 'hero', turns: 4, remain_hp: 25 },
          description: '3턴 크리티컬 후 4턴 영웅 승리',
        },
        {
          args: [50, 10, 120, 30],
          expected: { winner: 'boss', turns: 2, remain_hp: 100 },
          description: '2턴 보스 승리',
        },
        {
          args: [60, 15, 60, 25],
          expected: { winner: 'hero', turns: 3, remain_hp: 10 },
          description: '3턴 크리티컬(30)으로 정확히 보스 격파',
        },
      ],
    },
    h1: 'while 루프에서 turn += 1 후 turn % 3 == 0이면 영웅 공격력을 2배로 계산하고, 보스 처치 여부를 반격 전에 먼저 확인합니다.',
    h2: 'dmg = hero_atk * 2 if turn % 3 == 0 else hero_atk',
    h2Code: 'if boss_hp <= 0:\n    return {"winner": "hero", "turns": turn, "remain_hp": hero_hp}',
    h3: 'turn % 3 == 0 을 빈칸에 채우세요.',
    h4: '상태 머신과 턴제 시뮬레이션 로직은 게임 서버·알고리즘 구현 문제의 꽃입니다!',
    sourceRef: 'Python 중급 3E 최종 보스 — 턴제 전투 시뮬레이터',
    xp: 200,
    coins: 200,
    variant: {
      titleSuffix: '변형: 방어력(DEF) 포함 데미지 전투',
      story: '보스 방어력(boss_def)만큼 영웅 공격이 경감됩니다(최소 데미지 1 보장).',
      goal: '영웅의 매 턴 데미지가 max(1, hero_atk - boss_def)일 때 보스를 쓰러뜨리는 데 걸리는 총 턴 수를 반환하는 turns_to_win(hero_atk, boss_hp, boss_def) 함수를 작성하세요.',
      providedData: '예시: atk=15, boss_hp=50, boss_def=10 -> 매턴 5뎀 -> 10턴',
      expectedOutput: 'turns_to_win(15, 50, 10) == 10',
      starterCode: 'def turns_to_win(hero_atk, boss_hp, boss_def):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n',
      solutionCode: 'def turns_to_win(hero_atk, boss_hp, boss_def):\n    dmg = max(1, hero_atk - boss_def)\n    return (boss_hp + dmg - 1) // dmg',
      grading: {
        mode: 'function',
        functionName: 'turns_to_win',
        testCases: [
          { args: [15, 50, 10], expected: 10, description: '50 / 5 = 10턴' },
          { args: [5, 10, 20], expected: 10, description: '최소 데미지 1 보장 -> 10턴' },
        ],
      },
    },
  }),
];
