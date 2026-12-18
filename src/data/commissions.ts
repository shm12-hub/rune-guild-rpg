import { SubjectId } from '../types/rpg';

export type DifficultyTier = 1 | 2 | 3 | 4;

export type CommissionKind =
  | 'py_registry'
  | 'py_mine_cart'
  | 'py_ember_golem'
  | 'py_patrol'
  | 'py_mining_report'
  | 'sql_supply'
  | 'js_lighthouse_basic'
  | 'js_lighthouse_event'
  | 'js_patrol'
  | 'html_noticeboard'
  | 'java_armory'
  | 'linked_quest';

export interface CommissionHint {
  title: string;
  body: string;
  code?: string;
}

export interface CommissionDefinition {
  id: string;
  subject: SubjectId;
  tier: DifficultyTier;
  order: number;
  title: string;
  conceptTag: string;
  summary: string;
  goal: string;
  isCombat: boolean;
  kind: CommissionKind;
  starterCode: string;
  exampleInput?: string;
  hints: CommissionHint[];
  referenceQuestIds: string[];
  /** linked_quest 방식일 때 연결되는 기존 검증 퀘스트 ID */
  linkedQuestId?: string;
  /** 크로스 언어 복습 대상 의뢰 ID (예: py-patrol <-> js-patrol-cross) */
  crossLanguageTargetId?: string;
  /** 실행 환경 정직 표기 (SQL SQLite, Java 정적 패턴 검증 등) */
  runtimeNotice?: string;
  rewardCoins: number;
  rewardXp: number;
}

export const DIFFICULTY_META: Record<
  DifficultyTier,
  { tier: DifficultyTier; name: string; criterion: string }
> = {
  1: {
    tier: 1,
    name: '입문',
    criterion: '예시나 시작 코드를 보고 한 개념을 직접 작성한다.',
  },
  2: {
    tier: 2,
    name: '초급',
    criterion: '익숙한 개념 두 가지를 조합해 의뢰를 해결한다.',
  },
  3: {
    tier: 3,
    name: '중급',
    criterion: '입력값이나 상황이 바뀌어도 동작하도록 코드를 고친다.',
  },
  4: {
    tier: 4,
    name: '고급',
    criterion: '여러 조건과 예외를 처리하고, 다른 입력으로 결과를 검증한다.',
  },
};

export const COMMISSION_SUBJECTS: {
  id: SubjectId;
  label: string;
  shortDesc: string;
}[] = [
  { id: 'python', label: 'Python', shortDesc: '등록증 · 광산 수레 · 전투 의뢰' },
  { id: 'sql', label: 'SQL', shortDesc: '보급 마차 조회 · 지도 배치' },
  { id: 'javascript', label: 'JavaScript', shortDesc: '등대 신호 · 버튼 연결 · 전술 이식' },
  { id: 'html', label: 'HTML·CSS', shortDesc: '길드 공고판 구조 · 배치 복구' },
  { id: 'data', label: 'Python Lib', shortDesc: '구역별 채굴 보고서 · 순위 집계' },
  { id: 'java', label: 'Java', shortDesc: '장비 보급창 클래스 · 대여 규칙' },
];

export const OFFICIAL_COMMISSIONS: CommissionDefinition[] = [
  // =========================================================================
  // PYTHON — 입문 (4개: 자유 선택, 4/4 완료 시 초급 해금)
  // =========================================================================
  {
    id: 'py-registry',
    subject: 'python',
    tier: 1,
    order: 1,
    title: '모험가 등록증 발급',
    conceptTag: '변수 · 자료형 (str · int · bool)',
    summary: '이름·레벨·출동 가능 여부를 변수로 작성해 길드 등록증을 발급합니다.',
    goal: 'name(문자열), level(1 이상 정수), ready(True/False 불리언) 세 변수를 작성해 모험가 등록증을 완성하세요.',
    isCombat: false,
    kind: 'py_registry',
    starterCode: `# 모험가 등록증에 들어갈 세 가지 값을 작성하세요\nname = "아리아"\nlevel = 1\nready = False\n`,
    exampleInput: 'name = "리아" (문자열), level = 3 (정수), ready = True (출동 가능)',
    hints: [
      {
        title: '변수 이름과 자료형 확인',
        body: 'name은 따옴표로 감싼 문자열, level은 1 이상의 숫자(int), ready는 출동 가능 상태인 True(불리언)로 작성하세요.',
      },
      {
        title: '출동 가능 여부 바꾸기',
        body: '시작 코드의 ready = False를 ready = True로 바꾸고, 원한다면 이름과 레벨도 바꿔 실행해 보세요.',
        code: 'name = "아리아"\nlevel = 2\nready = True',
      },
    ],
    referenceQuestIds: ['1-1', '1-2', '1-3', '1-4', '1-5'],
    rewardCoins: 35,
    rewardXp: 40,
  },
  {
    id: 'py-mine-cart',
    subject: 'python',
    tier: 1,
    order: 2,
    title: '멈춘 광산 수레',
    conceptTag: '리스트 · 반복문 (for)',
    summary: '화물 목록을 순서대로 수레에 적재해 멈춘 광산 수레를 출발시킵니다.',
    goal: 'for 반복문과 load(화물) 명령으로 cargos 리스트의 화물을 순서대로 모두 수레에 실으세요.',
    isCombat: false,
    kind: 'py_mine_cart',
    starterCode: `# cargos에 담긴 화물을 순서대로 load()로 수레에 실으세요\n# 먼저 실행을 눌러 수레에 어떤 화물이 실리는지 확인해 보세요!\nload(cargos[0])\n`,
    exampleInput: 'cargos = ["철광석", "석탄", "수정"] -> 3개를 순서대로 load()',
    hints: [
      {
        title: '수레에서 빠진 화물 보기',
        body: 'load(cargos[0])만 쓰면 첫 번째 화물만 실립니다. 나머지 화물도 순서대로 실어야 수레가 출발해요.',
      },
      {
        title: 'for문으로 모든 화물 실기',
        body: 'for item in cargos: 를 사용하면 화물 목록이 바뀌어도 순서대로 모두 실을 수 있어요.',
        code: 'for item in cargos:\n    load(item)',
      },
    ],
    referenceQuestIds: ['1-21', '1-22', '1-31'],
    rewardCoins: 40,
    rewardXp: 45,
  },
  {
    id: 'py-ember-golem',
    subject: 'python',
    tier: 1,
    order: 3,
    title: '잿불 골렘',
    conceptTag: '반복문 (for · range)',
    summary: '빛줄기로 방어막에 이어진 횃불을 켜서 잿불 골렘의 봉인을 깨뜨립니다.',
    goal: 'ignite(번호)와 반복문으로 빛줄기가 연결된 횃불을 모두 켜세요.',
    isCombat: true,
    kind: 'py_ember_golem',
    starterCode: 'ignite(1)\n',
    hints: [
      {
        title: '전장의 빛줄기 확인',
        body: '입장 후 전장에서 방어막에 연결된 횃불 번호를 보고 ignite(번호)로 켜세요.',
      },
    ],
    referenceQuestIds: ['1-31', '1-32', '1-33'],
    rewardCoins: 55,
    rewardXp: 60,
  },
  {
    id: 'py-patrol',
    subject: 'python',
    tier: 1,
    order: 4,
    title: '돌갑옷 순찰대',
    conceptTag: '조건문 (if · elif · else)',
    summary: '적의 예고 행동을 읽고 방어·공격·대기를 결정하는 턴제 전투 의뢰입니다.',
    goal: 'decide(enemy_intent, can_counter) 함수를 작성해 돌진("charge")엔 "defend", 빈틈("open")엔 "attack", 그 외엔 "wait"를 반환하세요.',
    isCombat: true,
    kind: 'py_patrol',
    starterCode: `# 적의 다음 행동 예고(enemy_intent)를 보고 이번 턴 행동을 반환하세요\n# "charge"(돌진) -> "defend", "open"(갑옷 열림) -> "attack", 그 외 -> "wait"\n# 대장간 반격 방패를 꼈다면 can_counter가 True일 때 "counter"를 쓸 수 있어요!\ndef decide(enemy_intent, can_counter=False):\n    if enemy_intent == "charge":\n        return "defend"\n    return "wait"\n`,
    exampleInput: 'enemy_intent: "charge" | "open" | "guard", can_counter: True | False',
    hints: [
      {
        title: '갑옷이 열렸을 때 공격 추가하기',
        body: 'elif enemy_intent == "open": 일 때 "attack"을 반환해야 돌갑옷 순찰대에 피해를 줄 수 있어요.',
      },
      {
        title: '방패 반격(선택 강화) 코드 작성법',
        body: '대장간에서 방패 반격을 강화·장착했다면, 방어 성공 다음 턴에 can_counter가 True가 됩니다. if can_counter: return "counter"를 넣으면 반격이 발동해요!',
        code: 'def decide(enemy_intent, can_counter=False):\n    if can_counter:\n        return "counter"\n    if enemy_intent == "charge":\n        return "defend"\n    elif enemy_intent == "open":\n        return "attack"\n    return "wait"',
      },
    ],
    referenceQuestIds: ['1-16', '1-17', '1-18', '1-19'],
    crossLanguageTargetId: 'js-patrol-cross',
    rewardCoins: 55,
    rewardXp: 65,
  },

  // PYTHON — 초급 (2개)
  {
    id: 'py-beginner-str',
    subject: 'python',
    tier: 2,
    order: 1,
    title: '길드 암호문 정리',
    conceptTag: '문자열 메서드 · 조건 조합',
    summary: '오염된 문자열 기록을 정제해 길드 문서 규격으로 변환합니다.',
    goal: '문자열 공백 제거와 변환 메서드를 조합해 암호문을 복원하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: '2-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['2-1', '2-2', '2-3'],
    rewardCoins: 50,
    rewardXp: 55,
  },
  {
    id: 'py-beginner-dict',
    subject: 'python',
    tier: 2,
    order: 2,
    title: '보급품 정산서 계산',
    conceptTag: '딕셔너리 · 반복문 조합',
    summary: '품목별 단가와 수량을 조합해 길드 보급 정산서를 계산합니다.',
    goal: '반복문과 조건/집계를 조합해 정확한 정산 결과를 구하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: '2-11',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['2-11', '2-12', '2-13'],
    rewardCoins: 55,
    rewardXp: 60,
  },

  // PYTHON — 중급 (2개)
  {
    id: 'py-mid-stack',
    subject: 'python',
    tier: 3,
    order: 1,
    title: '봉인 괄호 점검기',
    conceptTag: '스택 · 가변 입력 대응',
    summary: '어떤 길이의 봉인 기호가 들어와도 올바른 짝인지 판별합니다.',
    goal: '입력 문자열이 바뀌어도 올바르게 괄호 짝을 판별하는 함수를 완성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: '3-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['3-1', '3-2'],
    rewardCoins: 65,
    rewardXp: 75,
  },
  {
    id: 'py-mid-window',
    subject: 'python',
    tier: 3,
    order: 2,
    title: '광산 구간 채굴량 탐색',
    conceptTag: '슬라이딩 윈도우 · 리스트',
    summary: '변화하는 구간 데이터에서 최대 채굴 구간을 찾아냅니다.',
    goal: '입력 리스트가 달라져도 최대 구간 합을 정확히 반환하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: '3-6',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['3-6', '3-7'],
    rewardCoins: 70,
    rewardXp: 80,
  },

  // PYTHON — 고급 (1개)
  {
    id: 'py-adv-algo',
    subject: 'python',
    tier: 4,
    order: 1,
    title: '성채 방어 최적화',
    conceptTag: '다중 조건 · 예외 검증',
    summary: '여러 입력 케이스와 경계 조건을 모두 통과하는 방어 로직을 구현합니다.',
    goal: '모든 테스트 케이스와 예외 입력에서 통과하는 코드를 작성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: '4-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['4-1', '4-2'],
    rewardCoins: 85,
    rewardXp: 100,
  },

  // =========================================================================
  // SQL — 입문 (2개) → 초급 → 중급 → 고급
  // =========================================================================
  {
    id: 'sql-supply',
    subject: 'sql',
    tier: 1,
    order: 1,
    title: '보급 마차 출동',
    conceptTag: 'SELECT · WHERE · ORDER BY',
    summary: '재고가 부족한 마을을 조회해 부족량 순으로 정렬하고, 지도에서 첫 출동 마을을 고릅니다.',
    goal: 'VILLAGE_SUPPLY 테이블에서 stock < needed인 마을의 village, (needed - stock) AS shortage를 조회하세요. 정렬 기준: shortage 내림차순, 부족량이 같으면 village 오름차순.',
    isCombat: false,
    kind: 'sql_supply',
    starterCode: `-- 재고가 부족한 마을(stock < needed)을 찾아 부족량 순으로 정렬하세요\n-- 부족량이 같다면 마을 이름(village) 오름차순으로 정렬합니다\nSELECT village, (needed - stock) AS shortage\nFROM VILLAGE_SUPPLY\nWHERE stock < needed\nORDER BY shortage DESC;\n`,
    exampleInput: '테이블: VILLAGE_SUPPLY (village, region, stock, needed) — 제출 시 합성 데이터 2세트 검사',
    hints: [
      {
        title: '부족량이 같을 때의 정렬 기준 확인',
        body: '부족량이 같은 마을이 있을 때 순서가 섞이지 않도록 ORDER BY shortage DESC, village ASC 로 두 번째 정렬 기준을 명시하세요.',
      },
      {
        title: '완성 쿼리 구조',
        body: '표준 SQL 문법으로 두 세트 데이터 모두 정확히 통과합니다.',
        code: 'SELECT village, (needed - stock) AS shortage\nFROM VILLAGE_SUPPLY\nWHERE stock < needed\nORDER BY shortage DESC, village ASC;',
      },
    ],
    referenceQuestIds: ['S1-1', 'S1-13', 'S1-14'],
    runtimeNotice: '실행 환경: 브라우저 내장 SQLite 엔진(표준 SQL 기준)으로 실행합니다.',
    rewardCoins: 45,
    rewardXp: 50,
  },
  {
    id: 'sql-member-filter',
    subject: 'sql',
    tier: 1,
    order: 2,
    title: '길드 명부 조회',
    conceptTag: 'SELECT · WHERE 기본',
    summary: '조건에 맞는 길드원 목록을 정확히 추려냅니다.',
    goal: '표준 SQL 조건절로 필요한 길드원 명부를 조회하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'S1-13',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['S1-1', 'S1-13', 'S1-14'],
    runtimeNotice: '실행 환경: 브라우저 내장 SQLite 엔진(표준 SQL + 일부 호환 문법)으로 실행합니다.',
    rewardCoins: 40,
    rewardXp: 45,
  },
  {
    id: 'sql-beginner-join',
    subject: 'sql',
    tier: 2,
    order: 1,
    title: '길드 주문 품목 결합',
    conceptTag: 'JOIN · 조건 조합',
    summary: '두 테이블을 결합해 주문별 품목 정보를 한눈에 조회합니다.',
    goal: 'JOIN과 WHERE 조건을 조합해 주문 내역을 정리하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'S2-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['S1-21', 'S2-1'],
    runtimeNotice: '실행 환경: 브라우저 내장 SQLite 엔진으로 실행합니다.',
    rewardCoins: 55,
    rewardXp: 60,
  },
  {
    id: 'sql-mid-group',
    subject: 'sql',
    tier: 3,
    order: 1,
    title: '부서별 집계 보고',
    conceptTag: 'GROUP BY · HAVING',
    summary: '조건을 만족하는 부서별 집계 보고서를 작성합니다.',
    goal: 'GROUP BY와 집계 함수로 부서별 통계를 산출하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'S3-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['S3-1', 'S3-2'],
    runtimeNotice: '실행 환경: 브라우저 내장 SQLite 엔진으로 실행합니다.',
    rewardCoins: 65,
    rewardXp: 75,
  },
  {
    id: 'sql-adv-rank',
    subject: 'sql',
    tier: 4,
    order: 1,
    title: '길드 종합 순위 산출',
    conceptTag: '서브쿼리 · 복합 조건',
    summary: '여러 조건이 얽힌 고급 조회 쿼리를 작성합니다.',
    goal: '복합 조건과 정렬을 모두 만족하는 최종 조회문을 완성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'S4-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['S4-1'],
    runtimeNotice: '실행 환경: 브라우저 내장 SQLite 엔진으로 실행합니다.',
    rewardCoins: 85,
    rewardXp: 100,
  },

  // =========================================================================
  // JAVASCRIPT — 입문 (2개: 안개 낀 등대 + Python→JS 전술 이식) → 초급(등대 버튼) → 중급 → 고급
  // =========================================================================
  {
    id: 'js-lighthouse-basic',
    subject: 'javascript',
    tier: 1,
    order: 1,
    title: '안개 낀 등대 (신호 판단)',
    conceptTag: '조건문 · 함수 반환',
    summary: '날씨 값에 따라 등대가 보낼 올바른 신호를 반환합니다.',
    goal: 'getSignal(weather) 함수가 "fog"면 "amber", "storm"이면 "red", 그 외("clear")면 "white"를 반환하도록 작성하세요.',
    isCombat: false,
    kind: 'js_lighthouse_basic',
    starterCode: `// 날씨(weather)에 맞는 등대 신호 색상을 반환하세요\n// "fog" -> "amber", "storm" -> "red", 그 외 -> "white"\nfunction getSignal(weather) {\n  if (weather === "fog") {\n    return "amber";\n  }\n  return "white";\n}\n`,
    exampleInput: 'weather: "fog" | "storm" | "clear"',
    hints: [
      {
        title: '폭풍("storm") 분기 추가하기',
        body: 'else if (weather === "storm") { return "red"; } 를 추가하면 폭풍 경보 시 붉은 등대 불빛이 켜집니다.',
      },
      {
        title: '완성 함수 형태',
        body: '세 가지 날씨를 모두 눌러 등대 불빛이 바뀌는지 확인해 보세요.',
        code: 'function getSignal(weather) {\n  if (weather === "fog") {\n    return "amber";\n  } else if (weather === "storm") {\n    return "red";\n  }\n  return "white";\n}',
      },
    ],
    referenceQuestIds: ['J1-1', 'J1-8', 'J1-12'],
    rewardCoins: 45,
    rewardXp: 50,
  },
  {
    id: 'js-patrol-cross',
    subject: 'javascript',
    tier: 1,
    order: 2,
    title: '돌갑옷 순찰대 · JS 전술 이식',
    conceptTag: '크로스 언어 복습 (Python → JS 조건문)',
    summary: 'Python에서 다룬 돌갑옷 순찰대 전투 전술을 JavaScript 조건문으로 다시 작성합니다.',
    goal: 'function decide(enemyIntent, canCounter)가 "charge"엔 "defend", "open"엔 "attack", 그 외엔 "wait"를 반환하게 작성하세요.',
    isCombat: true,
    kind: 'js_patrol',
    starterCode: `// Python 조건문 전술을 JavaScript로 옮겨 보세요!\n// "charge" -> "defend", "open" -> "attack", 그 외 -> "wait"\n// 반격 방패 장착 시 canCounter가 true면 "counter" 가능!\nfunction decide(enemyIntent, canCounter) {\n  if (enemyIntent === "charge") {\n    return "defend";\n  }\n  return "wait";\n}\n`,
    exampleInput: 'enemyIntent: "charge" | "open" | "guard", canCounter: true | false',
    hints: [
      {
        title: 'JavaScript의 elif는 else if',
        body: 'Python의 elif 대신 else if (enemyIntent === "open") { return "attack"; } 형태로 작성합니다.',
      },
      {
        title: '반격 방패 포함 예시',
        body: '대장간 반격 방패를 꼈다면 맨 위에 if (canCounter) return "counter"; 를 넣을 수 있어요.',
        code: 'function decide(enemyIntent, canCounter) {\n  if (canCounter) return "counter";\n  if (enemyIntent === "charge") return "defend";\n  if (enemyIntent === "open") return "attack";\n  return "wait";\n}',
      },
    ],
    referenceQuestIds: ['J1-10', 'J1-11', 'J1-15'],
    crossLanguageTargetId: 'py-patrol',
    rewardCoins: 55,
    rewardXp: 65,
  },
  {
    id: 'js-lighthouse-event',
    subject: 'javascript',
    tier: 2,
    order: 1,
    title: '안개 낀 등대 (버튼 연결)',
    conceptTag: '이벤트 핸들러 · 상태 연결',
    summary: '등대 제어판 버튼 클릭 이벤트와 신호 변경 로직을 연결합니다.',
    goal: 'handleButton(buttonId) 함수가 "btn-fog" -> "amber", "btn-storm" -> "red", "btn-clear" -> "white"를 반환하고, 화면 버튼을 눌러 등대 신호가 바뀌는지 검증하세요.',
    isCombat: false,
    kind: 'js_lighthouse_event',
    starterCode: `// 등대 제어판 버튼을 눌렀을 때(buttonId) 전환할 신호를 반환하세요\n// "btn-fog" -> "amber", "btn-storm" -> "red", "btn-clear" -> "white"\nfunction handleButton(buttonId) {\n  if (buttonId === "btn-fog") {\n    return "amber";\n  }\n  return "white";\n}\n`,
    exampleInput: '화면의 [안개 경보] / [폭풍 경보] / [맑음] 버튼 클릭 시 호출됨',
    hints: [
      {
        title: '폭풍 버튼 분기 추가',
        body: 'buttonId === "btn-storm" 일 때 "red"를 반환하도록 연결하세요.',
      },
      {
        title: '세 버튼 모두 연결하기',
        body: '실행 후 화면의 제어판 버튼을 직접 눌러 불빛이 바뀌는지 확인해 보세요.',
        code: 'function handleButton(buttonId) {\n  if (buttonId === "btn-fog") return "amber";\n  if (buttonId === "btn-storm") return "red";\n  return "white";\n}',
      },
    ],
    referenceQuestIds: ['J2-1', 'J2-2', 'J2-3'],
    rewardCoins: 60,
    rewardXp: 65,
  },
  {
    id: 'js-mid-algo',
    subject: 'javascript',
    tier: 3,
    order: 1,
    title: '항구 화물 분류기',
    conceptTag: '배열 메서드 · 상황 대응',
    summary: '변화하는 화물 배열에서 필요한 항목만 추려 변환합니다.',
    goal: '배열 고차 함수를 활용해 조건에 맞는 결과를 반환하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'J3-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['J3-1', 'J3-2'],
    rewardCoins: 65,
    rewardXp: 75,
  },
  {
    id: 'js-adv-async',
    subject: 'javascript',
    tier: 4,
    order: 1,
    title: '등대 관제 예외 처리',
    conceptTag: '다중 조건 · 예외 검증',
    summary: '여러 입력과 예외 상황에서도 안정적으로 동작하는 로직을 작성합니다.',
    goal: '복합 테스트 케이스를 모두 통과하는 JS 코드를 완성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'J4-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['J4-1'],
    rewardCoins: 85,
    rewardXp: 100,
  },

  // =========================================================================
  // HTML·CSS — 입문 → 초급 → 중급 → 고급
  // =========================================================================
  {
    id: 'html-noticeboard',
    subject: 'html',
    tier: 1,
    order: 1,
    title: '길드 공고판 복구',
    conceptTag: 'HTML 구조 (h1 · ul · li) · CSS 배치',
    summary: '부서진 길드 공고판의 제목과 공고 목록 구조·배치를 복구합니다.',
    goal: '<h1>으로 공고판 제목을 적고, <ul> 안에 <li> 의뢰 항목을 3개 이상 넣어 공고판을 복구하세요.',
    isCombat: false,
    kind: 'html_noticeboard',
    starterCode: `<style>\n  body { background: #1c202c; color: #f4efe6; font-family: sans-serif; padding: 14px; }\n  h1 { color: #f2c166; font-size: 18px; margin: 0 0 10px; }\n  ul { list-style: none; padding: 0; display: grid; gap: 8px; }\n  li { background: #262c3d; border: 1px solid #4c5670; padding: 8px 10px; border-radius: 6px; }\n</style>\n\n<h1>길드 긴급 공고판</h1>\n<ul>\n  <li>북부 광산 수레 복구 지원</li>\n  <!-- 여기에 공고 항목 <li>를 2개 더 추가해 보세요 -->\n</ul>\n`,
    exampleInput: '<h1> 제목 1개 + <ul> 내부에 <li> 항목 3개 이상',
    hints: [
      {
        title: '목록 항목(li) 추가하기',
        body: '<ul>과 </ul> 사이에 <li>공고 내용</li> 줄을 2개 더 넣으면 실시간 미리보기 공고판이 채워집니다.',
      },
      {
        title: '예시 구조',
        body: '원하는 공고 문구로 자유롭게 채워도 구조가 맞으면 통과합니다.',
        code: '<h1>길드 긴급 공고판</h1>\n<ul>\n  <li>북부 광산 수레 복구 지원</li>\n  <li>동부 항구 등대 점검</li>\n  <li>남부 마을 보급 마차 호위</li>\n</ul>',
      },
    ],
    referenceQuestIds: ['H1-1', 'H1-2', 'H1-3'],
    rewardCoins: 40,
    rewardXp: 45,
  },
  {
    id: 'html-beginner-form',
    subject: 'html',
    tier: 2,
    order: 1,
    title: '의뢰 접수 양식 복구',
    conceptTag: 'Form · 입력 요소 조합',
    summary: '모험가 의뢰 접수 폼의 입력 요소와 라벨을 구성합니다.',
    goal: '폼 요소와 스타일을 조합해 접수 화면을 완성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'H2-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['H2-1'],
    rewardCoins: 55,
    rewardXp: 60,
  },
  {
    id: 'html-mid-flex',
    subject: 'html',
    tier: 3,
    order: 1,
    title: '길드 게시판 격자 배치',
    conceptTag: 'Flexbox · Grid 배치',
    summary: '화면 크기가 바뀌어도 깔끔하게 정렬되는 게시판을 만듭니다.',
    goal: 'Flex/Grid 속성을 적용해 공고 카드 배치를 완성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'H3-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['H3-1'],
    rewardCoins: 65,
    rewardXp: 75,
  },
  {
    id: 'html-adv-a11y',
    subject: 'html',
    tier: 4,
    order: 1,
    title: '모두를 위한 공고판',
    conceptTag: '모던 CSS · 접근성 검증',
    summary: '시맨틱 구조와 접근성 기준을 모두 만족하는 페이지를 완성합니다.',
    goal: '접근성 속성과 모던 레이아웃 조건을 충족하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'H4-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['H4-1'],
    rewardCoins: 85,
    rewardXp: 100,
  },

  // =========================================================================
  // PYTHON LIB (DATA) — 입문 → 초급 → 중급 → 고급
  // =========================================================================
  {
    id: 'data-mining-report',
    subject: 'data',
    tier: 1,
    order: 1,
    title: '채굴 보고서',
    conceptTag: '구역별 집계 · 순위 계산',
    summary: '구역별 채굴 기록을 합산하고 채굴량이 높은 순으로 길드 보고서를 갱신합니다.',
    goal: 'records(구역, 채굴량)를 집계해 구역별 총합 딕셔너리 totals와 내림차순 순위 리스트 ranking을 만드세요.',
    isCombat: false,
    kind: 'py_mining_report',
    starterCode: `# records = [("북부", 40), ("동부", 25), ("북부", 35), ("남부", 60), ("동부", 50)]\n# 구역별 합계 totals와 채굴량 높은 순 ranking 리스트를 완성하세요\ntotals = {}\nfor zone, amount in records:\n    totals[zone] = totals.get(zone, 0) + amount\n\n# 채굴량이 높은 구역 순으로 정렬하세요\nranking = sorted(totals.keys())\n`,
    exampleInput: 'records: 북부(40+35=75), 동부(25+50=75), 남부(60) — 동률 시 구역명 오름차순',
    hints: [
      {
        title: '채굴량 높은 순으로 정렬하기',
        body: 'sorted(totals.keys())는 이름순으로만 정렬됩니다. key=lambda z: (-totals[z], z)를 쓰면 채굴량 내림차순, 같으면 이름 오름차순으로 정렬돼요.',
      },
      {
        title: '순위 계산 한 줄',
        body: 'totals가 바뀌어도 자동으로 길드 보고서 막대그래프와 순위표가 갱신됩니다.',
        code: 'ranking = sorted(totals.keys(), key=lambda z: (-totals[z], z))',
      },
    ],
    referenceQuestIds: ['D1-1', 'D1-2', 'D1-3'],
    rewardCoins: 50,
    rewardXp: 55,
  },
  {
    id: 'data-beginner-pd',
    subject: 'data',
    tier: 2,
    order: 1,
    title: '광석 표 필터링',
    conceptTag: 'pandas · 조건 집계',
    summary: 'DataFrame에서 조건에 맞는 광석 기록만 추려 요약합니다.',
    goal: 'pandas 기본 필터링과 집계를 수행하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'D2-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['D2-1'],
    rewardCoins: 60,
    rewardXp: 65,
  },
  {
    id: 'data-mid-ts',
    subject: 'data',
    tier: 3,
    order: 1,
    title: '주간 채굴 추이 분석',
    conceptTag: '시계열 · 변화 대응',
    summary: '시간 흐름에 따른 채굴량 변화를 집계합니다.',
    goal: '구간별 집계와 변화를 정확히 계산하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'D3-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['D3-1'],
    rewardCoins: 70,
    rewardXp: 80,
  },
  {
    id: 'data-adv-ml',
    subject: 'data',
    tier: 4,
    order: 1,
    title: '광맥 예측 모델 검증',
    conceptTag: '수치 연산 · 다중 검증',
    summary: '복합 데이터 입력을 계산하고 결과를 검증합니다.',
    goal: '수치 계산과 조건을 모두 만족하는 결과를 출력하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'D4-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['D4-1'],
    rewardCoins: 85,
    rewardXp: 100,
  },

  // =========================================================================
  // JAVA — 입문 → 초급 → 중급 → 고급 (정적 패턴 검증 정직 표기!)
  // =========================================================================
  {
    id: 'java-armory',
    subject: 'java',
    tier: 1,
    order: 1,
    title: '길드 장비 보급창',
    conceptTag: '클래스 · 메서드 (대여/반납 규칙)',
    summary: '장비 대여 가능 상태를 관리하는 클래스와 borrow/returnItem 메서드를 작성합니다.',
    goal: 'Equipment 클래스에 boolean available 필드와 대여(borrow)·반납(returnItem) 메서드를 작성해 대여 가능 여부를 전환하세요.',
    isCombat: false,
    kind: 'java_armory',
    starterCode: `public class Equipment {\n    String name;\n    boolean available = true;\n\n    public boolean borrow() {\n        if (!available) {\n            return false;\n        }\n        available = false;\n        return true;\n    }\n\n    // 반납 시 available을 true로 바꾸는 returnItem() 메서드를 작성하세요\n}\n`,
    exampleInput: '필드: boolean available / 메서드: borrow(), returnItem()',
    hints: [
      {
        title: 'returnItem() 메서드 추가',
        body: 'public void returnItem() { available = true; } 를 클래스 안에 추가하세요.',
      },
      {
        title: '완성 예시',
        body: '대여 시 available = false, 반납 시 available = true로 상태가 바뀝니다.',
        code: 'public void returnItem() {\n    available = true;\n}',
      },
    ],
    referenceQuestIds: ['JV1-1', 'JV1-2'],
    runtimeNotice:
      '실행 환경 안내: 현재 Java 채점기는 JVM 실행이 아닌 코드 구조·규칙 정적 검증으로 동작합니다. (실제 JVM 환경 연동 전 단계)',
    rewardCoins: 45,
    rewardXp: 50,
  },
  {
    id: 'java-beginner-oop',
    subject: 'java',
    tier: 2,
    order: 1,
    title: '보급 장비 목록 관리',
    conceptTag: 'OOP · 컬렉션 조합',
    summary: '여러 장비를 목록으로 관리하는 메서드를 작성합니다.',
    goal: '클래스와 컬렉션 규칙에 맞춰 코드를 작성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'JV2-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['JV2-1'],
    runtimeNotice: '실행 환경 안내: 현재 Java는 코드 구조·규칙 정적 검증으로 동작합니다.',
    rewardCoins: 55,
    rewardXp: 60,
  },
  {
    id: 'java-mid-stream',
    subject: 'java',
    tier: 3,
    order: 1,
    title: '장비 등급 필터 규칙',
    conceptTag: '상속 · Stream',
    summary: '조건에 따라 대여 가능한 장비만 필터링합니다.',
    goal: '상속과 Stream 규칙에 맞춰 필터링 코드를 작성하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'JV3-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['JV3-1'],
    runtimeNotice: '실행 환경 안내: 현재 Java는 코드 구조·규칙 정적 검증으로 동작합니다.',
    rewardCoins: 65,
    rewardXp: 75,
  },
  {
    id: 'java-adv-pattern',
    subject: 'java',
    tier: 4,
    order: 1,
    title: '보급창 동시 대여 점검',
    conceptTag: '패턴 · 예외 처리',
    summary: '예외 상황과 설계 패턴 기준을 충족하는 코드를 작성합니다.',
    goal: '설계 규칙과 예외 처리 기준을 통과하세요.',
    isCombat: false,
    kind: 'linked_quest',
    linkedQuestId: 'JV4-1',
    starterCode: '',
    hints: [],
    referenceQuestIds: ['JV4-1'],
    runtimeNotice: '실행 환경 안내: 현재 Java는 코드 구조·규칙 정적 검증으로 동작합니다.',
    rewardCoins: 85,
    rewardXp: 100,
  },
];

export const COMMISSION_MAP: Record<string, CommissionDefinition> = Object.fromEntries(
  OFFICIAL_COMMISSIONS.map((c) => [c.id, c])
);

export function getCommissionsBySubjectAndTier(
  subject: SubjectId,
  tier: DifficultyTier
): CommissionDefinition[] {
  return OFFICIAL_COMMISSIONS.filter((c) => c.subject === subject && c.tier === tier).sort(
    (a, b) => a.order - b.order
  );
}
