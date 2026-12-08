import { QuestDefinition, StageNumber, SubjectId } from '../types/rpg';
import { PYTHON_STAGE1_EXTENDED_QUESTS } from './pythonExtendedQuests';
import { PYTHON_STAGE2_QUESTS } from './pythonStage2Quests';
import { PYTHON_STAGE3_QUESTS } from './pythonStage3Quests';
import { PYTHON_STAGE4_QUESTS } from './pythonStage4Quests';
import { SQL_STAGE1_QUESTS } from './sqlQuests';
import { SQL_STAGE2_QUESTS } from './sqlStage2Quests';
import { SQL_STAGE3_QUESTS } from './sqlStage3Quests';
import { SQL_STAGE4_QUESTS } from './sqlStage4Quests';
import { PYTHON_LIB_QUESTS } from './pythonLibQuests';
import { HTML_QUESTS } from './htmlQuests';
import { JS_QUESTS } from './jsQuests';
import { JAVA_QUESTS } from './javaQuests';

export const CURRICULUM_VERSION = '5.4.0';

export const STAGE_METADATA = [
  { stage: 1 as const, name: '입문', subtitle: '수업 순서대로 기본 문법 익히기', unlocked: true },
  { stage: 2 as const, name: '초급', subtitle: '배운 개념으로 짧은 코드 직접 작성', unlocked: true },
  { stage: 3 as const, name: '중급', subtitle: '여러 개념을 조합해 문제 해결', unlocked: true },
  { stage: 4 as const, name: '고급', subtitle: '알고리즘 심화·윈도우·디자인 패턴·ML', unlocked: true },
  { stage: 5 as const, name: '챌린지', subtitle: '종합 과제를 나누어 스스로 구현', unlocked: false },
];

export const SUBJECT_METADATA: {
  id: SubjectId;
  name: string;
  subtitle: string;
  status: 'active' | 'planned';
}[] = [
  {
    id: 'python',
    name: 'Python',
    subtitle: '입문(50) → 초급(30) → 중급(25) → 고급(45)',
    status: 'active',
  },
  {
    id: 'sql',
    name: 'SQL',
    subtitle: '입문(35) → 초급(25) → 중급(25) → 고급(65)',
    status: 'active',
  },
  {
    id: 'data',
    name: 'Python Lib',
    subtitle: 'NumPy(25) → pandas(25) → 시계열·시각화(25) → ML·선형대수(25)',
    status: 'active',
  },
  {
    id: 'html',
    name: 'HTML',
    subtitle: '시맨틱(25) → 폼·CSS(25) → Flex/Grid(25) → 모던CSS·A11y(25)',
    status: 'active',
  },
  {
    id: 'java',
    name: 'Java',
    subtitle: '기초(25) → OOP·컬렉션(25) → 상속·Stream(25) → 패턴·동시성(25)',
    status: 'active',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitle: 'ex01~09 기초·배열·함수·객체(30) → ex10~15 DOM·이벤트·ES6(30) → 클래스·알고리즘(30) → 패턴·ex16 비동기(30)',
    status: 'active',
  },
];

/**
 * 구글 드라이브 실제 수업 순서 기반 전체 예정 로드맵
 */
export const COURSE_ROADMAPS = {
  python: [
    { range: '1-1 ~ 1-5', title: '변수 · 자료형 · 출력', source: 'ex01_변수,문자열 (전반)', active: true },
    { range: '1-6 ~ 1-10', title: '문자열 · 인덱싱 · 슬라이싱 · 기초 메서드', source: 'ex01_변수,문자열 (후반)', active: true },
    { range: '1-11 ~ 1-15', title: '연산자 · 입력(input) · 논리/멤버 연산', source: 'ex02_연산자.ipynb', active: false },
    { range: '1-16 ~ 1-20', title: '조건문 (if · if-else · if-elif · 다중 if)', source: 'ex03_조건문.ipynb', active: false },
    { range: '1-21 ~ 1-28', title: '리스트 · 튜플 (인덱싱 · append/remove · sort)', source: 'ex04_리스트,튜플.ipynb', active: false },
    { range: '1-29 ~ 1-38', title: '반복문 (while · break · for · enumerate · range)', source: 'ex05_반복문.ipynb', active: false },
    { range: '1-39 ~ 1-44', title: '딕셔너리 (key/value · pop · 반복문 활용)', source: 'ex06_딕셔너리.ipynb', active: false },
    { range: '1-45 ~ 1-50', title: '함수 (def · return · 가변매개변수 · 모듈) & 입문 보스', source: 'ex07_함수.ipynb', active: false },
  ],
  sql: [
    { range: '1-1 ~ 1-5', title: 'SELECT · 산술연산 · 별칭(AS) · 연결연산(||)', source: 'LG_DB.sql · 2일차.sql 초반', active: false },
    { range: '1-6 ~ 1-12', title: '단일행 함수 (SUBSTR·REPLACE·UPPER/LOWER·TRIM·TO_CHAR·NVL)', source: '2일차.sql 함수 구간', active: false },
    { range: '1-13 ~ 1-20', title: 'WHERE 조건절 (AND/OR 괄호 · <> · IS NULL · IN · BETWEEN · LIKE)', source: '2일차.sql 조건 구간', active: false },
    { range: '1-21 ~ 1-28', title: 'JOIN (Oracle (+) → ANSI INNER / LEFT OUTER · 미매칭 찾기)', source: '2일차.sql 조인 구간', active: false },
    { range: '1-29 ~ 1-36', title: 'GROUP BY · 집계(COUNT/SUM/AVG/ROUND) · HAVING · ORDER BY', source: '2일차.sql 집계·정렬 구간', active: false },
    { range: '1-37 ~ 1-43', title: 'DDL (CREATE · VARCHAR2/NUMBER/DATE · 제약조건 · ALTER · DROP)', source: '제목 없음.sql DDL 구간', active: false },
    { range: '1-44 ~ 1-50', title: 'DML · TCL (INSERT · UPDATE · DELETE · COMMIT/ROLLBACK) & 보스', source: '제목 없음.sql DML 구간', active: false },
  ],
  data: [
    { range: '1-1 ~ 1-10', title: 'NumPy 배열 생성 · 연산 · 인덱싱 · 통계', source: 'Python_Lib/numpy/ex01numpy.ipynb', active: false },
    { range: '1-11 ~ 1-25', title: 'pandas Series/DataFrame · 필터링 · 집계 · 병합(concat)', source: 'Python_Lib/pandas/pandas.ipynb', active: false },
    { range: '1-26 ~ 1-35', title: 'Matplotlib 그래프 · 한글 설정 · 시각화 대시보드', source: 'Python_Lib/matplotlib/matplotlib.ipynb', active: false },
    { range: '확장 트랙', title: '머신러닝 기초 (BMI · 뇌졸중 분류 · 의료비 회귀 · 심장질환)', source: '머신러닝/ex01~ex05', active: false },
  ],
};

/**
 * Python 입문 1-1 ~ 1-10 (실제 ex01_변수,문자열.ipynb 수업 범위 100% 일치)
 * - def 함수, strip/upper/replace 등 후속 단원 문법 배제
 * - 변수 덮어쓰기, 4대 자료형(bool/int/float/str), 문자열 +/*, 이스케이프(\n),
 *   인덱싱(양수/음수), 슬라이싱(기본/생략/스텝), len(), count(), split(), f-string 수록
 */
export const PYTHON_STAGE1_QUESTS: QuestDefinition[] = [
  // =========================================================================
  // 구간 1A: 변수 · 자료형 · 출력 (1-1 ~ 1-5, 중간 보스 1-5)
  // =========================================================================
  {
    id: '1-1',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-vars',
    sectionTitle: '변수 · 자료형 · 출력',
    orderInStage: 1,
    type: 'predict',
    bossTier: 'none',
    title: '길드 등록증 읽기 (변수 덮어쓰기)',
    conceptTag: '변수 덮어쓰기 · 실행 순서',
    story: '모험가 길드에 도착했습니다. 파이썬 기본 원칙(위에서 아래로 실행, 변수는 덮어쓸 수 있다)을 떠올리며 첫 등록 코드의 출력을 예측해 보세요.',
    goal: '아래 코드를 한 줄씩 따라가며 최종 출력 결과를 고르세요. (원하면 직접 실행해 확인해도 됩니다)',
    providedData: 'hero_name = "리아"\nlevel = 1\nlevel = 3\nprint(hero_name, level)',
    expectedOutput: '변수 level이 3으로 덮어쓰인 뒤 print()로 나란히 출력됩니다.',
    starterCode: 'hero_name = "리아"\nlevel = 1\nlevel = 3\nprint(hero_name, level)\n',
    solutionCode: 'hero_name = "리아"\nlevel = 1\nlevel = 3\nprint(hero_name, level)',
    grading: {
      mode: 'predict_choice',
      choices: [
        { id: 'a', text: '리아 1' },
        { id: 'b', text: '리아 3' },
        { id: 'c', text: '리아 1 3' },
        { id: 'd', text: 'hero_name level' },
      ],
      correctChoiceId: 'b',
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '파이썬 기본 원칙 2가지 떠올리기',
        body: '코드는 위에서 아래로 실행되며, 같은 변수 이름에 새 값을 넣으면 이전 값은 사라지고 새 값으로 덮어쓰입니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 개념 예시',
        title: '변수 덮어쓰기 예시',
        body: 'a에 3을 넣었다가 5를 다시 넣으면 마지막 값인 5만 남습니다.',
        codeExample: 'a = 3\na = 5\nprint(a)  # 결과: 5',
      },
      {
        level: 3,
        label: '3단계 · 핵심 확인',
        title: '마지막 print 줄 추적',
        body: 'level은 1에서 3으로 바뀌었으므로 print("리아", 3)이 실행되어 공백으로 구분된 결과가 나옵니다.',
      },
      {
        level: 4,
        label: '4단계 · 정답과 풀이',
        title: '정답: 리아 3',
        body: '최종 변수 값은 hero_name="리아", level=3이므로 "리아 3"이 출력됩니다.',
        codeExample: '# 출력 결과\n리아 3',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — 변수와 파이썬 기본 원칙',
    verified: true,
    baseXp: 30,
    baseCoins: 25,
    variant: {
      titleSuffix: '변형: 체력 값 덮어쓰기 읽기',
      story: '야영지에서 모험가의 체력이 갱신되었습니다. 최종 출력 결과를 예측해 보세요.',
      goal: '아래 코드가 출력할 결과를 선택하세요.',
      providedData: 'hp = 40\nhp = 100\nprint("HP", hp)',
      expectedOutput: 'HP와 덮어쓰인 체력 값이 출력됩니다.',
      starterCode: 'hp = 40\nhp = 100\nprint("HP", hp)\n',
      solutionCode: 'hp = 40\nhp = 100\nprint("HP", hp)',
      grading: {
        mode: 'predict_choice',
        choices: [
          { id: 'a', text: 'HP 40' },
          { id: 'b', text: 'HP 100' },
          { id: 'c', text: 'HP 140' },
          { id: 'd', text: 'hp 100' },
        ],
        correctChoiceId: 'b',
      },
    },
  },

  {
    id: '1-2',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-vars',
    sectionTitle: '변수 · 자료형 · 출력',
    orderInStage: 2,
    type: 'cloze',
    bossTier: 'none',
    title: '모험가 4대 자료형 기록하기',
    conceptTag: 'str · int · float · bool',
    story: '길드 입단 장부에 문자열(str), 정수(int), 실수(float), 불리언(bool) 4가지 자료형으로 모험가 정보를 기록해야 합니다.',
    goal: '빈칸(___)을 채워 이름 "아리아", 레벨 3, 행운 1.5, 출동 가능 여부 True를 변수에 저장하고 차례대로 출력하세요. (변수명은 자유입니다)',
    providedData: '문자열(str): "아리아"\n정수(int): 3\n실수(float): 1.5\n불리언(bool): True',
    expectedOutput: '아리아\n3\n1.5\nTrue',
    starterCode: 'name = ___\nlevel = ___\nluck = ___\nis_ready = ___\n\nprint(name)\nprint(level)\nprint(luck)\nprint(is_ready)\n',
    solutionCode: 'name = "아리아"\nlevel = 3\nluck = 1.5\nis_ready = True\n\nprint(name)\nprint(level)\nprint(luck)\nprint(is_ready)',
    grading: {
      mode: 'stdout_and_vars',
      expectedLines: ['아리아', '3', '1.5', 'True'],
      minNumericValues: 2,
      minBoolValues: 1,
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '4가지 기본 자료형 표기법 구분하기',
        body: '문자열은 따옴표로 감싸고, 정수·실수는 숫자 그대로, 불리언(True/False)은 따옴표 없이 첫 글자를 대문자로 적습니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '수업에서 배운 4대 자료형',
        body: 'True를 "True"처럼 따옴표로 감싸면 불리언이 아니라 문자열이 되니 주의하세요.',
        codeExample: 'is_open = True   # bool\nage = 20         # int\nheight = 172.5   # float\nguild = "룬길드"  # str',
      },
      {
        level: 3,
        label: '3단계 · 핵심 빈칸',
        title: '네 변수 채우기',
        body: 'name에는 "아리아", level에는 3, luck에는 1.5, is_ready에는 True를 적습니다.',
        codeExample: 'name = "아리아"\nlevel = 3\nluck = 1.5\nis_ready = ___',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '정답 코드와 결과',
        body: '4가지 자료형을 각각 변수에 담아 출력하면 예상 결과와 일치합니다.',
        codeExample: 'name = "아리아"\nlevel = 3\nluck = 1.5\nis_ready = True\n\nprint(name)\nprint(level)\nprint(luck)\nprint(is_ready)',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — 자료형 4종(bool, int, float, str)',
    verified: true,
    baseXp: 30,
    baseCoins: 25,
    variant: {
      titleSuffix: '변형: 길드 고양이 4대 자료형 기록',
      story: '길드 고양이의 정보를 4가지 자료형으로 기록해 보세요.',
      goal: '이름 "모모", 나이 2, 몸무게 4.2, 예방접종 완료 여부 True를 변수에 담아 순서대로 출력하세요.',
      providedData: 'str: "모모", int: 2, float: 4.2, bool: True',
      expectedOutput: '모모\n2\n4.2\nTrue',
      starterCode: 'pet_name = ___\nage = ___\nweight = ___\nvaccinated = ___\n\nprint(pet_name)\nprint(age)\nprint(weight)\nprint(vaccinated)\n',
      solutionCode: 'pet_name = "모모"\nage = 2\nweight = 4.2\nvaccinated = True\n\nprint(pet_name)\nprint(age)\nprint(weight)\nprint(vaccinated)',
      grading: {
        mode: 'stdout_and_vars',
        expectedLines: ['모모', '2', '4.2', 'True'],
        minNumericValues: 2,
        minBoolValues: 1,
      },
    },
  },

  {
    id: '1-3',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-vars',
    sectionTitle: '변수 · 자료형 · 출력',
    orderInStage: 3,
    type: 'fix',
    bossTier: 'none',
    title: '깨진 상점 간판 고치기 (따옴표 · 문자열 연산)',
    conceptTag: '따옴표 규칙 · 문자열 + / *',
    story: '견습 상인이 간판 코드를 적다가 작은따옴표 충돌과 문자열 연산 실수를 냈습니다. 수업에서 배운 따옴표 규칙과 문자열 곱하기(*)로 간판을 복구하세요.',
    goal: '아래 코드의 오류 2곳을 수정해 예상 결과 3줄이 정확히 출력되도록 만드세요.',
    providedData: '구분선: "=" 10번 반복\n간판 제목: Aria\'s Shop\n인사말: "어서오세요 " + "모험가님!"',
    expectedOutput: '==========\nAria\'s Shop\n어서오세요 모험가님!',
    starterCode: 'line = "=" * "10"\ntitle = \'Aria\'s Shop\'\ngreeting = "어서오세요 " + "모험가님!"\n\nprint(line)\nprint(title)\nprint(greeting)\n',
    solutionCode: 'line = "=" * 10\ntitle = "Aria\'s Shop"\ngreeting = "어서오세요 " + "모험가님!"\n\nprint(line)\nprint(title)\nprint(greeting)',
    grading: {
      mode: 'stdout',
      expectedLines: ['==========', "Aria's Shop", '어서오세요 모험가님!'],
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '문자열 곱하기와 내부 따옴표 확인',
        body: '1) 문자열 곱하기(*)는 문자열끼리가 아니라 숫자와 곱해야 합니다. 2) 문장 안에 작은따옴표(\')가 들어가면 바깥을 큰따옴표(" ")로 감싸세요.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '문자열 연산과 she\'s gone 규칙',
        body: '수업의 she\'s gone 예제처럼 작은따옴표를 안에 쓰려면 바깥을 큰따옴표로 감쌉니다.',
        codeExample: 'bar = "-" * 5          # -----\ns = "she\'s gone"       # 바깥을 큰따옴표로 감싸기',
      },
      {
        level: 3,
        label: '3단계 · 코드 일부',
        title: '두 줄만 수정하기',
        body: '"10"에서 따옴표를 빼고 숫자 10으로 바꾸며, title의 바깥 따옴표를 큰따옴표로 바꾸세요.',
        codeExample: 'line = "=" * ___\ntitle = "Aria\'s Shop"',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '수정이 끝난 코드',
        body: '문자열 * 정수와 바깥 큰따옴표로 수정하면 간판이 깔끔하게 출력됩니다.',
        codeExample: 'line = "=" * 10\ntitle = "Aria\'s Shop"\ngreeting = "어서오세요 " + "모험가님!"\n\nprint(line)\nprint(title)\nprint(greeting)',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — 문자열 연산(+/*)과 따옴표 사용법',
    verified: true,
    baseXp: 35,
    baseCoins: 25,
    variant: {
      titleSuffix: '변형: 깨진 도서관 안내판 고치기',
      story: '도서관 안내판에도 같은 따옴표·문자열 곱하기 실수가 발생했습니다.',
      goal: '오류를 고쳐 예상 결과 3줄을 출력하세요.',
      providedData: '구분선: "*" 8번, 제목: Rune\'s Book, 인사: "환영합니다 " + "탐험가님!"',
      expectedOutput: '********\nRune\'s Book\n환영합니다 탐험가님!',
      starterCode: 'line = "*" * "8"\ntitle = \'Rune\'s Book\'\nmsg = "환영합니다 " + "탐험가님!"\n\nprint(line)\nprint(title)\nprint(msg)\n',
      solutionCode: 'line = "*" * 8\ntitle = "Rune\'s Book"\nmsg = "환영합니다 " + "탐험가님!"\n\nprint(line)\nprint(title)\nprint(msg)',
      grading: {
        mode: 'stdout',
        expectedLines: ['********', "Rune's Book", '환영합니다 탐험가님!'],
      },
    },
  },

  {
    id: '1-4',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-vars',
    sectionTitle: '변수 · 자료형 · 출력',
    orderInStage: 4,
    type: 'write',
    bossTier: 'none',
    title: 'f-string으로 퀘스트 알림 출력하기',
    conceptTag: 'f-string 포매팅',
    story: '길드 게시판에 보상 지급 알림을 띄우려 합니다. 수업의 f 포매팅 방식으로 변수를 문장 안에 넣어 보세요.',
    goal: '주어진 hero와 reward 변수를 활용해 예상 결과와 똑같은 문장을 한 줄로 출력하세요.',
    providedData: 'hero = "리아"\nreward = 150',
    expectedOutput: '모험가 리아님이 150G를 획득했습니다.',
    starterCode: 'hero = "리아"\nreward = 150\n\n# f-string을 사용해 아래에 출력 코드를 작성하세요\n',
    solutionCode: 'hero = "리아"\nreward = 150\n\nprint(f"모험가 {hero}님이 {reward}G를 획득했습니다.")',
    grading: {
      mode: 'stdout',
      expectedLines: ['모험가 리아님이 150G를 획득했습니다.'],
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: 'f 붙이고 변수를 중괄호로 감싸기',
        body: '따옴표 바로 앞에 f를 쓰고, 값이 들어갈 자리에 {hero}, {reward}처럼 중괄호로 감싸면 됩니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '수업의 f 포매팅 예제',
        body: '문자열과 숫자를 변환 없이 자연스럽게 한 문장으로 출력합니다.',
        codeExample: 'year = 2026\nmonth = 10\nprint(f"오늘은 {year}년 {month}월 입니다.")',
      },
      {
        level: 3,
        label: '3단계 · 핵심 빈칸',
        title: '문장 틀 채우기',
        body: '중괄호 안에 hero와 reward를 각각 채워 넣으세요.',
        codeExample: 'print(f"모험가 {___}님이 {___}G를 획득했습니다.")',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '정답 코드',
        body: '띄어쓰기와 단위(G)가 예상 결과와 정확히 일치합니다.',
        codeExample: 'hero = "리아"\nreward = 150\nprint(f"모험가 {hero}님이 {reward}G를 획득했습니다.")',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — f 포매팅',
    verified: true,
    baseXp: 35,
    baseCoins: 30,
    variant: {
      titleSuffix: '변형: 합계 알림 문장 출력',
      story: '두 보물상자의 코인을 더해 f-string으로 알림을 출력합니다.',
      goal: 'x와 y의 합을 hap 변수에 저장하고 예상 결과처럼 출력하세요.',
      providedData: 'x = 100\ny = 200',
      expectedOutput: '100과 200의 합은 300입니다.',
      starterCode: 'x = 100\ny = 200\nhap = x + y\n\n# 아래에 출력 코드를 작성하세요\n',
      solutionCode: 'x = 100\ny = 200\nhap = x + y\nprint(f"{x}과 {y}의 합은 {hap}입니다.")',
      grading: {
        mode: 'stdout',
        expectedLines: ['100과 200의 합은 300입니다.'],
      },
    },
  },

  {
    id: '1-5',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-vars',
    sectionTitle: '변수 · 자료형 · 출력',
    orderInStage: 5,
    type: 'boss',
    bossTier: 'mid',
    boss: {
      id: 'golem_slate',
      name: '기록석 골렘',
      title: '변수·출력 구간의 문지기 · 중간 보스',
      maxHp: 3,
      introLine: '“내 석판 3줄에 모험가 정보를 한 치의 오차도 없이 새겨 보아라!”',
      defeatLine: '“정확한 기록이로군… 길드의 기록의 깃펜을 넘겨주지.”',
      dropItemIds: ['hand_quill'],
    },
    title: '중간 보스: 캐릭터 정보 카드 출력',
    conceptTag: '변수 · 문자열 * · f-string 종합',
    story: '변수 구간의 문지기 「기록석 골렘」이 앞을 막아섰습니다. 함수(def) 없이 지금까지 배운 변수, 문자열 곱하기(*), f-string만으로 3줄짜리 길드 등록 카드를 출력하면 보스를 돌파하고 「기록의 깃펜」을 얻습니다!',
    goal: '주어진 변수(name, job, level, hp)를 사용해 예상 결과의 3줄을 그대로 출력하세요.',
    providedData: 'name = "아리아"\njob = "마법사"\nlevel = 3\nhp = 120',
    expectedOutput: '============\n이름: 아리아 (마법사)\n상태: LV.3 / HP 120',
    starterCode: 'name = "아리아"\njob = "마법사"\nlevel = 3\nhp = 120\n\n# 1줄: "="를 12번 반복해 출력\nprint(___)\n# 2줄: f-string으로 이름과 직업 출력\nprint(___)\n# 3줄: f-string으로 레벨과 HP 출력\nprint(___)\n',
    solutionCode: 'name = "아리아"\njob = "마법사"\nlevel = 3\nhp = 120\n\nprint("=" * 12)\nprint(f"이름: {name} ({job})")\nprint(f"상태: LV.{level} / HP {hp}")',
    grading: {
      mode: 'stdout',
      expectedLines: [
        '============',
        '이름: 아리아 (마법사)',
        '상태: LV.3 / HP 120',
      ],
      lineDescriptions: [
        '보스 패턴 1: 구분선 "=" 12칸 출력',
        '보스 패턴 2: 이름과 직업 줄 f-string 출력',
        '보스 패턴 3: 레벨과 HP 상태 줄 f-string 출력',
      ],
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '세 줄을 하나씩 print()로 출력하기',
        body: '첫째 줄은 "=" * 12, 둘째 줄은 f"이름: {name} ({job})", 셋째 줄은 f"상태: LV.{level} / HP {hp}"를 각각 print() 합니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '문자열 반복과 f-string 조합',
        body: '문자열에 정수를 곱하면 같은 문자가 반복됩니다.',
        codeExample: 'print("=" * 12)\nprint(f"이름: {name} ({job})")',
      },
      {
        level: 3,
        label: '3단계 · 코드 일부',
        title: '빈칸 채우기',
        body: '슬래시(/) 앞뒤 공백과 점(.) 위치를 예상 결과와 똑같이 맞춰 보세요.',
        codeExample: 'print("=" * 12)\nprint(f"이름: {name} ({job})")\nprint(f"상태: LV.{___} / HP {___}")',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '기록석 골렘 돌파 정답',
        body: '세 줄의 패턴이 모두 일치하면 골렘의 HP 3칸이 한 번에 깎이며 돌파됩니다.',
        codeExample: 'name = "아리아"\njob = "마법사"\nlevel = 3\nhp = 120\n\nprint("=" * 12)\nprint(f"이름: {name} ({job})")\nprint(f"상태: LV.{level} / HP {hp}")',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb 전반 종합 (변수·문자열 연산·f-string)',
    verified: true,
    baseXp: 60,
    baseCoins: 60,
    variant: {
      titleSuffix: '변형 보스: 전투 기록 카드 출력',
      story: '기록석 골렘이 공격력(atk)이 포함된 새 석판 3줄을 요구합니다.',
      goal: '주어진 변수로 3줄 전투 기록 카드를 출력하세요.',
      providedData: 'name = "카일"\nlevel = 5\natk = 42',
      expectedOutput: '----------\n전사: 카일\nLV.5 / ATK 42',
      starterCode: 'name = "카일"\nlevel = 5\natk = 42\n\nprint(___)\nprint(___)\nprint(___)\n',
      solutionCode: 'name = "카일"\nlevel = 5\natk = 42\n\nprint("-" * 10)\nprint(f"전사: {name}")\nprint(f"LV.{level} / ATK {atk}")',
      grading: {
        mode: 'stdout',
        expectedLines: ['----------', '전사: 카일', 'LV.5 / ATK 42'],
        lineDescriptions: [
          '구분선 "-" 10칸 출력',
          '전사 이름 줄 출력',
          '레벨과 ATK 줄 출력',
        ],
      },
    },
  },

  // =========================================================================
  // 구간 1B: 문자열 · 인덱싱 · 슬라이싱 · 기초 메서드 (1-6 ~ 1-10, 구간 보스 1-10)
  // =========================================================================
  {
    id: '1-6',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-strings',
    sectionTitle: '문자열 · 인덱싱 · 슬라이싱',
    orderInStage: 6,
    type: 'predict',
    bossTier: 'none',
    title: '룬 문자 위치 읽기 (인덱싱)',
    conceptTag: '양수 · 음수 인덱싱',
    story: '길드 도서관 석판에 새겨진 문자열에서 특정 위치의 글자를 가리키는 인덱싱을 배웁니다.',
    goal: '아래 코드가 출력할 결과를 예측해 선택하세요.',
    providedData: 'rune = "PYTHON"\nprint(rune[0], rune[-1])',
    expectedOutput: '첫 글자(0번)와 마지막 글자(-1번)가 나란히 출력됩니다.',
    starterCode: 'rune = "PYTHON"\nprint(rune[0], rune[-1])\n',
    solutionCode: 'rune = "PYTHON"\nprint(rune[0], rune[-1])',
    grading: {
      mode: 'predict_choice',
      choices: [
        { id: 'a', text: 'P N' },
        { id: 'b', text: 'Y N' },
        { id: 'c', text: 'P O' },
        { id: 'd', text: '0 -1' },
      ],
      correctChoiceId: 'a',
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '0부터 시작하는 인덱스 규칙',
        body: '파이썬에서 위치 번호는 1이 아니라 0부터 시작합니다. 음수 -1은 맨 뒤 첫 번째 글자를 가리킵니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 예시',
        title: '수업 인덱싱 예제',
        body: '"My name is HM"에서 [0]은 "M", [-1]은 "M"입니다.',
        codeExample: 'word = "CODE"\nprint(word[0], word[-1])  # C E',
      },
      {
        level: 3,
        label: '3단계 · 핵심 확인',
        title: '"PYTHON" 자리표',
        body: 'P(0), Y(1), T(2), H(3), O(4), N(5 또는 -1)입니다.',
      },
      {
        level: 4,
        label: '4단계 · 정답과 풀이',
        title: '정답: P N',
        body: 'rune[0]은 "P", rune[-1]은 "N"이므로 "P N"이 출력됩니다.',
        codeExample: '# 출력 결과\nP N',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — 문자열 인덱싱',
    verified: true,
    baseXp: 30,
    baseCoins: 25,
    variant: {
      titleSuffix: '변형: 룬 코드 안쪽 문자 읽기',
      story: '새로운 룬 코드의 1번과 -2번 위치를 읽어 보세요.',
      goal: '출력 결과를 예측하세요.',
      providedData: 'code = "GUILD"\nprint(code[1], code[-2])',
      expectedOutput: '앞에서 두 번째(1), 뒤에서 두 번째(-2) 글자 출력',
      starterCode: 'code = "GUILD"\nprint(code[1], code[-2])\n',
      solutionCode: 'code = "GUILD"\nprint(code[1], code[-2])',
      grading: {
        mode: 'predict_choice',
        choices: [
          { id: 'a', text: 'G D' },
          { id: 'b', text: 'U L' },
          { id: 'c', text: 'U D' },
          { id: 'd', text: 'I L' },
        ],
        correctChoiceId: 'b',
      },
    },
  },

  {
    id: '1-7',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-strings',
    sectionTitle: '문자열 · 인덱싱 · 슬라이싱',
    orderInStage: 7,
    type: 'cloze',
    bossTier: 'none',
    title: '두루마리 암호 자르기 (슬라이싱 · 생략)',
    conceptTag: '슬라이싱 [시작:끝+1]',
    story: '봉인된 퀘스트 번호 "QUEST-2026-ALPHA"에서 연도와 작전 코드만 슬라이싱으로 잘라내야 합니다.',
    goal: '빈칸(___)에 슬라이싱 범위를 채워 첫째 줄에 "2026", 둘째 줄에 "ALPHA"를 출력하세요.',
    providedData: 'scroll = "QUEST-2026-ALPHA"\n자리: Q(0)U(1)E(2)S(3)T(4)-(5)2(6)0(7)2(8)6(9)-(10)A(11)...',
    expectedOutput: '2026\nALPHA',
    starterCode: 'scroll = "QUEST-2026-ALPHA"\nyear = scroll[___]\ncode = scroll[___]\n\nprint(year)\nprint(code)\n',
    solutionCode: 'scroll = "QUEST-2026-ALPHA"\nyear = scroll[6:10]\ncode = scroll[11:]\n\nprint(year)\nprint(code)',
    grading: {
      mode: 'stdout',
      expectedLines: ['2026', 'ALPHA'],
      requiredKeywords: [{ keyword: ':', label: '슬라이싱 기호(:)' }],
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '시작 인덱스 : 끝 인덱스 + 1',
        body: '수업 공식대로 끝 위치는 원하는 마지막 글자 번호보다 1 크게 적습니다. 맨 끝까지 자를 때는 끝 숫자를 생략할 수 있습니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '수업 슬라이싱 & 생략 예시',
        body: '시작이 0이면 [:2], 끝이 마지막이면 [11:]처럼 비워둘 수 있습니다.',
        codeExample: 's = "My name is HM"\nprint(s[:2])    # My\nprint(s[11:])   # HM',
      },
      {
        level: 3,
        label: '3단계 · 핵심 빈칸',
        title: '인덱스 숫자 채우기',
        body: '"2026"은 6~9번이므로 [6:10], "ALPHA"는 11번부터 끝까지이므로 [11:] 또는 [-5:]를 씁니다.',
        codeExample: 'year = scroll[6:10]\ncode = scroll[___:]',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '정답 코드',
        body: '원본 scroll은 유지한 채 필요한 조각만 깔끔하게 잘라냅니다.',
        codeExample: 'scroll = "QUEST-2026-ALPHA"\nyear = scroll[6:10]\ncode = scroll[11:]\n\nprint(year)\nprint(code)',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — 문자열 슬라이싱과 생략',
    verified: true,
    baseXp: 35,
    baseCoins: 25,
    variant: {
      titleSuffix: '변형: 포션 라벨 잘라내기',
      story: '포션 라벨 "POTION-09-BLUE"에서 번호와 색상만 추출하세요.',
      goal: '슬라이싱으로 "09"와 "BLUE"를 각각 출력하세요.',
      providedData: 'label = "POTION-09-BLUE"',
      expectedOutput: '09\nBLUE',
      starterCode: 'label = "POTION-09-BLUE"\nnum = label[___]\ncolor = label[___]\n\nprint(num)\nprint(color)\n',
      solutionCode: 'label = "POTION-09-BLUE"\nnum = label[7:9]\ncolor = label[10:]\n\nprint(num)\nprint(color)',
      grading: {
        mode: 'stdout',
        expectedLines: ['09', 'BLUE'],
        requiredKeywords: [{ keyword: ':', label: '슬라이싱 기호(:)' }],
      },
    },
  },

  {
    id: '1-8',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-strings',
    sectionTitle: '문자열 · 인덱싱 · 슬라이싱',
    orderInStage: 8,
    type: 'fix',
    bossTier: 'none',
    title: '스텝 슬라이싱과 글자 세기 복구',
    conceptTag: '스텝 [::2] · len() · count()',
    story: '암호문에서 한 칸씩 건너뛰어 글자를 읽고, 전체 길이와 특정 글자 개수를 세는 코드에 실수가 있습니다. 수업에서 배운 스텝·len()·count()로 고쳐 보세요.',
    goal: '아래 코드의 오류를 수정해 숨겨진 단어 "RUNE", 전체 길이 8, 글자 "X"의 개수 4가 차례대로 출력되게 만드세요.',
    providedData: 'cipher = "RXUXNXEX"\n짝수 위치(0,2,4,6)만 읽으면 "RUNE"이 됩니다.',
    expectedOutput: 'RUNE\n8\n4',
    starterCode: 'cipher = "RXUXNXEX"\n# 스텝(간격)은 콜론이 두 개(::) 필요합니다!\nsecret = cipher[0:8:1]\n# 길이(len)와 글자 개수(count) 함수를 알맞게 고쳐 보세요\nlength = cipher.len()\nx_count = count(cipher, "X")\n\nprint(secret)\nprint(length)\nprint(x_count)\n',
    solutionCode: 'cipher = "RXUXNXEX"\nsecret = cipher[0:8:2]\nlength = len(cipher)\nx_count = cipher.count("X")\n\nprint(secret)\nprint(length)\nprint(x_count)',
    grading: {
      mode: 'stdout',
      expectedLines: ['RUNE', '8', '4'],
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '스텝 간격, len(), .count() 사용법 확인',
        body: '1) 한 글자씩 건너뛰려면 스텝을 2로 바꿉니다([::2] 또는 [0:8:2]). 2) len은 len(문자열), count는 문자열.count("X") 형태로 씁니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '수업의 스텝·len·count 예제',
        body: 'len()은 독립 함수이고, .count()는 문자열 뒤에 점(.)을 찍는 종속 함수(메서드)입니다.',
        codeExample: 's = "A1B1C1"\nprint(s[::2])       # ABC\nprint(len(s))       # 6\nprint(s.count("1")) # 3',
      },
      {
        level: 3,
        label: '3단계 · 코드 일부',
        title: '세 줄 고치기',
        body: '스텝을 2로 바꾸고 len(cipher), cipher.count("X")로 수정하세요.',
        codeExample: 'secret = cipher[::___]\nlength = len(___)\nx_count = cipher.count("X")',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '수정 완료 코드',
        body: '스텝 슬라이싱과 len(), count()를 올바르게 호출하면 3줄이 정확히 출력됩니다.',
        codeExample: 'cipher = "RXUXNXEX"\nsecret = cipher[::2]\nlength = len(cipher)\nx_count = cipher.count("X")\n\nprint(secret)\nprint(length)\nprint(x_count)',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — 스텝 슬라이싱, len(), count()',
    verified: true,
    baseXp: 35,
    baseCoins: 30,
    variant: {
      titleSuffix: '변형: 별빛 암호 해독하기',
      story: '"S*T*A*R*" 문자열에서 별표(*)를 건너뛰고 길이를 확인하세요.',
      goal: '코드를 수정해 "STAR", 8, 4를 출력하세요.',
      providedData: 'cipher = "S*T*A*R*"',
      expectedOutput: 'STAR\n8\n4',
      starterCode: 'cipher = "S*T*A*R*"\nsecret = cipher[::1]\nlength = cipher.len()\nstar_cnt = count(cipher, "*")\n\nprint(secret)\nprint(length)\nprint(star_cnt)\n',
      solutionCode: 'cipher = "S*T*A*R*"\nsecret = cipher[::2]\nlength = len(cipher)\nstar_cnt = cipher.count("*")\n\nprint(secret)\nprint(length)\nprint(star_cnt)',
      grading: {
        mode: 'stdout',
        expectedLines: ['STAR', '8', '4'],
      },
    },
  },

  {
    id: '1-9',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-strings',
    sectionTitle: '문자열 · 인덱싱 · 슬라이싱',
    orderInStage: 9,
    type: 'write',
    bossTier: 'none',
    title: '주문서 나누기와 요약하기 (split · len)',
    conceptTag: 'split() · 인덱싱 · f-string',
    story: '도서관의 주문서는 쉼표(,)로 속성, 등급, 비용이 이어져 있습니다. 수업에서 배운 split()으로 나누어 요약 문장을 출력해 보세요.',
    goal: '주어진 scroll 문자열을 쉼표(",") 기준으로 나눈 뒤, 0번(속성)과 1번(등급)을 꺼내 예상 결과처럼 출력하세요.',
    providedData: 'scroll = "FIRE,3등급,120G"',
    expectedOutput: "['FIRE', '3등급', '120G']\n속성: FIRE (4글자) / 등급: 3등급",
    starterCode: 'scroll = "FIRE,3등급,120G"\n\n# 1) scroll을 "," 기준으로 나눈 결과를 parts 변수에 저장하고 출력하세요\n# 2) parts[0], len(parts[0]), parts[1]을 활용해 2번째 줄을 f-string으로 출력하세요\n',
    solutionCode: 'scroll = "FIRE,3등급,120G"\nparts = scroll.split(",")\nprint(parts)\nprint(f"속성: {parts[0]} ({len(parts[0])}글자) / 등급: {parts[1]}")',
    grading: {
      mode: 'stdout',
      expectedLines: [
        "['FIRE', '3등급', '120G']",
        '속성: FIRE (4글자) / 등급: 3등급',
      ],
      requiredKeywords: [{ keyword: '.split(', label: '문자열.split()' }],
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: 'split(",")로 나눈 뒤 자리 번호로 꺼내기',
        body: 'parts = scroll.split(",")를 하면 3조각으로 나뉩니다. 첫 번째 조각은 parts[0], 두 번째 조각은 parts[1]로 꺼낼 수 있습니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '수업의 split()과 len() 함께 쓰기',
        body: 's.split(",")는 쉼표마다 문자열을 쪼개 목록으로 돌려줍니다.',
        codeExample: 'text = "ICE,5등급"\nparts = text.split(",")\nprint(parts[0], len(parts[0]))  # ICE 3',
      },
      {
        level: 3,
        label: '3단계 · 코드 일부',
        title: '출력 줄 완성하기',
        body: '중괄호 안에 parts[0], len(parts[0]), parts[1]을 넣어 보세요.',
        codeExample: 'parts = scroll.split(",")\nprint(parts)\nprint(f"속성: {___} ({len(___)}글자) / 등급: {___}")',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '정답 코드',
        body: 'split() 결과 출력과 요약 문장 출력 2줄을 작성하면 완료됩니다.',
        codeExample: 'scroll = "FIRE,3등급,120G"\nparts = scroll.split(",")\nprint(parts)\nprint(f"속성: {parts[0]} ({len(parts[0])}글자) / 등급: {parts[1]}")',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb — split()과 len() 활용',
    verified: true,
    baseXp: 40,
    baseCoins: 35,
    variant: {
      titleSuffix: '변형: 상점 물품표 나누기',
      story: '물품 문자열 "POTION,체력회복,50G"를 쉼표로 나누어 요약하세요.',
      goal: 'split(",") 결과와 요약 줄을 예상 결과처럼 출력하세요.',
      providedData: 'item = "POTION,체력회복,50G"',
      expectedOutput: "['POTION', '체력회복', '50G']\n품목: POTION (6글자) / 가격: 50G",
      starterCode: 'item = "POTION,체력회복,50G"\n\n# 아래에 코드를 작성하세요\n',
      solutionCode: 'item = "POTION,체력회복,50G"\nparts = item.split(",")\nprint(parts)\nprint(f"품목: {parts[0]} ({len(parts[0])}글자) / 가격: {parts[2]}")',
      grading: {
        mode: 'stdout',
        expectedLines: [
          "['POTION', '체력회복', '50G']",
          '품목: POTION (6글자) / 가격: 50G',
        ],
        requiredKeywords: [{ keyword: '.split(', label: '문자열.split()' }],
      },
    },
  },

  {
    id: '1-10',
    version: '1.1.0',
    subject: 'python',
    stage: 1,
    sectionId: 'py-1-strings',
    sectionTitle: '문자열 · 인덱싱 · 슬라이싱',
    orderInStage: 10,
    type: 'boss',
    bossTier: 'section',
    boss: {
      id: 'sphinx_string',
      name: '문자열 직조사 스핑크스',
      title: 'ex01 문자열 구간 지배자 · 구간 보스',
      maxHp: 3,
      introLine: '“묶여 있는 모험가 기록에서 이름·직업·레벨을 뽑아 3줄 이름표를 짜내 보아라!”',
      defeatLine: '“완벽하구나! 마법사 모자와 길드 도서관의 열쇠를 너에게 허락하마.”',
      dropItemIds: ['head_wizard_hat', 'bg_library'],
    },
    title: '구간 보스: 캐릭터 이름표 제작기 (ex01 총정리)',
    conceptTag: 'split · 슬라이싱 · len · * · f-string',
    story: 'ex01 단원의 최종 수호자 「문자열 직조사 스핑크스」가 나타났습니다! 지금까지 배운 문자열 곱하기(*), split(), 슬라이싱, len(), f-string을 모두 조합해 3줄 공식 길드 이름표를 출력하세요. 돌파 시 전용 「마법사 모자」와 「길드 도서관」 배경을 얻습니다!',
    goal: '주어진 record = "ARIA-MAGE-LV05"에서 이름, 직업, 레벨 숫자("05")를 추출해 예상 결과의 3줄을 출력하세요.',
    providedData: 'record = "ARIA-MAGE-LV05"\n- "-"로 split하면 ["ARIA", "MAGE", "LV05"]가 됩니다.\n- "LV05"에서 숫자만 꺼내려면 [2:] 슬라이싱을 씁니다.',
    expectedOutput: '------------------\n[LV.05] ARIA (MAGE)\n이름 길이: 4글자',
    starterCode: 'record = "ARIA-MAGE-LV05"\n\n# 1) "-" 기준으로 나누거나 슬라이싱으로 이름(ARIA), 직업(MAGE), 레벨번호(05)를 꺼내세요\nparts = record.split("-")\nname = ___\njob = ___\nlv_num = ___   # parts[2]에서 "05"만 슬라이싱\n\n# 2) 아래 3줄을 출력해 스핑크스의 HP 3칸을 모두 깎으세요\nprint("-" * 18)\nprint(___)\nprint(___)\n',
    solutionCode: 'record = "ARIA-MAGE-LV05"\nparts = record.split("-")\nname = parts[0]\njob = parts[1]\nlv_num = parts[2][2:]\n\nprint("-" * 18)\nprint(f"[LV.{lv_num}] {name} ({job})")\nprint(f"이름 길이: {len(name)}글자")',
    grading: {
      mode: 'stdout',
      expectedLines: [
        '------------------',
        '[LV.05] ARIA (MAGE)',
        '이름 길이: 4글자',
      ],
      lineDescriptions: [
        '보스 패턴 1: 구분선 "-" 18칸 출력',
        '보스 패턴 2: [LV.05] ARIA (MAGE) 이름표 줄 완성',
        '보스 패턴 3: len()으로 이름 길이 4글자 출력',
      ],
    },
    hints: [
      {
        level: 1,
        label: '1단계 · 해결 순서',
        title: '쪼개기 → 자르기 → 조립하기',
        body: '① parts = record.split("-") → ② name = parts[0], job = parts[1] → ③ lv_num = parts[2][2:] → ④ f-string으로 2·3번째 줄을 출력합니다.',
      },
      {
        level: 2,
        label: '2단계 · 대표 문법 예시',
        title: '꺼낸 문자열에 바로 슬라이싱 적용하기',
        body: 'parts[2]는 "LV05"입니다. 여기서 앞 2글자(LV)를 건너뛰고 끝까지 자르면 [2:] → "05"가 됩니다.',
        codeExample: 'lv_text = "LV05"\nprint(lv_text[2:])  # 05',
      },
      {
        level: 3,
        label: '3단계 · 코드 일부',
        title: '핵심 빈칸 채우기',
        body: '아래 빈칸만 채우면 스핑크스를 돌파할 수 있습니다.',
        codeExample: 'name = parts[0]\njob = parts[1]\nlv_num = parts[2][2:]\n\nprint("-" * 18)\nprint(f"[LV.{___}] {___} ({___})")\nprint(f"이름 길이: {len(___)}글자")',
      },
      {
        level: 4,
        label: '4단계 · 전체 풀이',
        title: '스핑크스 공략 정답',
        body: 'ex01_변수,문자열 단원의 핵심 문법을 모두 조합한 모범 풀이입니다.',
        codeExample: 'record = "ARIA-MAGE-LV05"\nparts = record.split("-")\nname = parts[0]\njob = parts[1]\nlv_num = parts[2][2:]\n\nprint("-" * 18)\nprint(f"[LV.{lv_num}] {name} ({job})")\nprint(f"이름 길이: {len(name)}글자")',
      },
    ],
    sourceRef: 'Python/ex01_변수,문자열.ipynb 후반 종합 (split·슬라이싱·len·f-string)',
    verified: true,
    baseXp: 100,
    baseCoins: 100,
    variant: {
      titleSuffix: '변형 보스: 길드 뱃지 이름표 제작',
      story: '스핑크스가 새로운 모험가 기록 "KYLE-SCOUT-LV12"로 재도전을 걸어왔습니다!',
      goal: '같은 규칙으로 3줄 길드 이름표를 출력하세요.',
      providedData: 'record = "KYLE-SCOUT-LV12"',
      expectedOutput: '------------------\n[LV.12] KYLE (SCOUT)\n이름 길이: 4글자',
      starterCode: 'record = "KYLE-SCOUT-LV12"\nparts = record.split("-")\n\n# 3줄을 출력하세요\n',
      solutionCode: 'record = "KYLE-SCOUT-LV12"\nparts = record.split("-")\nname = parts[0]\njob = parts[1]\nlv_num = parts[2][2:]\n\nprint("-" * 18)\nprint(f"[LV.{lv_num}] {name} ({job})")\nprint(f"이름 길이: {len(name)}글자")',
      grading: {
        mode: 'stdout',
        expectedLines: [
          '------------------',
          '[LV.12] KYLE (SCOUT)',
          '이름 길이: 4글자',
        ],
        lineDescriptions: [
          '구분선 "-" 18칸 출력',
          '[LV.12] KYLE (SCOUT) 이름표 줄 출력',
          '이름 길이 4글자 출력',
        ],
      },
    },
  },
];

export interface SectionMeta {
  id: string;
  subject: SubjectId;
  stage: StageNumber;
  code: string;
  range: string;
  title: string;
  source: string;
  unlockByBossId?: string;
}

export const PYTHON_SECTIONS: SectionMeta[] = [
  // Stage 1 (입문)
  { id: 'py-1-vars', subject: 'python', stage: 1, code: '1A', range: '1-1 ~ 1-5', title: '변수 · 자료형 4종 · 기본 출력', source: 'ex01_변수,문자열 (전반)' },
  { id: 'py-1-strings', subject: 'python', stage: 1, code: '1B', range: '1-6 ~ 1-10', title: '문자열 · 인덱싱 · 슬라이싱 · 기초 메서드', source: 'ex01_변수,문자열 (후반)', unlockByBossId: '1-5' },
  { id: 'py-1-ops', subject: 'python', stage: 1, code: '1C', range: '1-11 ~ 1-15', title: '연산자 · 형변환 · 비교·논리·in', source: 'ex02_연산자.ipynb', unlockByBossId: '1-10' },
  { id: 'py-1-if', subject: 'python', stage: 1, code: '1D', range: '1-16 ~ 1-20', title: '조건문 (if · if-else · if-elif)', source: 'ex03_조건문.ipynb', unlockByBossId: '1-15' },
  { id: 'py-1-list', subject: 'python', stage: 1, code: '1E', range: '1-21 ~ 1-28', title: '리스트 · 튜플 (인덱싱 · 추가/삭제 · 정렬)', source: 'ex04_리스트,튜플.ipynb', unlockByBossId: '1-20' },
  { id: 'py-1-loop', subject: 'python', stage: 1, code: '1F', range: '1-29 ~ 1-38', title: '반복문 (while · break · for · range · enumerate)', source: 'ex05_반복문.ipynb', unlockByBossId: '1-28' },
  { id: 'py-1-dict', subject: 'python', stage: 1, code: '1G', range: '1-39 ~ 1-44', title: '딕셔너리 (key/value · pop · items · 평균)', source: 'ex06_딕셔너리.ipynb', unlockByBossId: '1-38' },
  { id: 'py-1-func', subject: 'python', stage: 1, code: '1H', range: '1-45 ~ 1-50', title: '함수 (def · return · *args) & 입문 보스', source: 'ex07_함수.ipynb', unlockByBossId: '1-44' },
  // Stage 2 (초급)
  { id: 'py-2-str', subject: 'python', stage: 2, code: '2A', range: '2-1 ~ 2-5', title: '문자열 정제 · 마스킹 · CSV 파싱 실전', source: 'Python 초급 2A' },
  { id: 'py-2-algo', subject: 'python', stage: 2, code: '2B', range: '2-6 ~ 2-10', title: '조건 · 반복 실전 알고리즘 (소수 · 누적합)', source: 'Python 초급 2B', unlockByBossId: '2-5' },
  { id: 'py-2-comp', subject: 'python', stage: 2, code: '2C', range: '2-11 ~ 2-15', title: '리스트 컴프리헨션 · zip · 2차원 리스트', source: 'Python 초급 2C', unlockByBossId: '2-10' },
  { id: 'py-2-dict', subject: 'python', stage: 2, code: '2D', range: '2-16 ~ 2-20', title: '집합(set) · 딕셔너리 집계 · 다중 기준 정렬', source: 'Python 초급 2D', unlockByBossId: '2-15' },
  { id: 'py-2-func', subject: 'python', stage: 2, code: '2E', range: '2-21 ~ 2-25', title: '함수 설계 · 기본값 · try-except · 재귀', source: 'Python 초급 2E', unlockByBossId: '2-20' },
  { id: 'py-2-proj', subject: 'python', stage: 2, code: '2F', range: '2-26 ~ 2-30', title: '실전 종합 미니 프로젝트 & 초급 최종 보스', source: 'Python 초급 2F', unlockByBossId: '2-25' },
  // Stage 3 (중급)
  { id: 'py-3-stack', subject: 'python', stage: 3, code: '3A', range: '3-1 ~ 3-5', title: '스택 · 큐(deque) · 슬라이딩 윈도우', source: 'Python 중급 3A' },
  { id: 'py-3-hash', subject: 'python', stage: 3, code: '3B', range: '3-6 ~ 3-10', title: '해시맵(Two Sum · 애너그램) · 투 포인터', source: 'Python 중급 3B', unlockByBossId: '3-5' },
  { id: 'py-3-search', subject: 'python', stage: 3, code: '3C', range: '3-11 ~ 3-15', title: '이진 탐색 · 2D 격자 · 그래프 BFS 탐색', source: 'Python 중급 3C', unlockByBossId: '3-10' },
  { id: 'py-3-dp', subject: 'python', stage: 3, code: '3D', range: '3-16 ~ 3-20', title: '그리디 · 기초 동적 계획법(DP · Kadane)', source: 'Python 중급 3D', unlockByBossId: '3-15' },
  { id: 'py-3-oop', subject: 'python', stage: 3, code: '3E', range: '3-21 ~ 3-25', title: '클래스(OOP) · 데이터 파이프라인 & 중급 보스', source: 'Python 중급 3E', unlockByBossId: '3-20' },
  // Stage 4 (고급 45문제: 4-1 ~ 4-45)
  { id: 'py-4-stack', subject: 'python', stage: 4, code: '4A', range: '4-1 ~ 4-5', title: '단조 스택 · 우선순위 큐(heapq)', source: 'Python 고급 4A' },
  { id: 'py-4-dp1', subject: 'python', stage: 4, code: '4B', range: '4-6 ~ 4-10', title: '동적 계획법 I (배낭 · 동전 · LIS)', source: 'Python 고급 4B', unlockByBossId: '4-5' },
  { id: 'py-4-graph', subject: 'python', stage: 4, code: '4C', range: '4-11 ~ 4-15', title: '2D 미로 BFS · 다익스트라 · 위상정렬', source: 'Python 고급 4C', unlockByBossId: '4-10' },
  { id: 'py-4-bt', subject: 'python', stage: 4, code: '4D', range: '4-16 ~ 4-20', title: '백트래킹 (조합 · 순열 · 부분집합)', source: 'Python 고급 4D', unlockByBossId: '4-15' },
  { id: 'py-4-str', subject: 'python', stage: 4, code: '4E', range: '4-21 ~ 4-25', title: '고급 문자열 · 정규표현식(re)', source: 'Python 고급 4E', unlockByBossId: '4-20' },
  { id: 'py-4-bs', subject: 'python', stage: 4, code: '4F', range: '4-26 ~ 4-30', title: '파라메트릭 서치 · 구간 병합', source: 'Python 고급 4F', unlockByBossId: '4-25' },
  { id: 'py-4-py', subject: 'python', stage: 4, code: '4G', range: '4-31 ~ 4-35', title: '제너레이터 · 데코레이터 · 고급 OOP', source: 'Python 고급 4G', unlockByBossId: '4-30' },
  { id: 'py-4-tree', subject: 'python', stage: 4, code: '4H', range: '4-36 ~ 4-40', title: '트리 · 트라이 · 유니온 파인드', source: 'Python 고급 4H', unlockByBossId: '4-35' },
  { id: 'py-4-sys', subject: 'python', stage: 4, code: '4I', range: '4-41 ~ 4-45', title: '실전 시스템 설계 & 고급 최종 보스', source: 'Python 고급 4I', unlockByBossId: '4-40' },
];

export const SQL_SECTIONS: SectionMeta[] = [
  // Stage 1 (입문)
  { id: 'sql-1-select', subject: 'sql', stage: 1, code: 'S1A', range: 'S1-1 ~ S1-5', title: 'SELECT · 산술연산 · 별칭(AS) · 연결연산(||)', source: 'LG_DB.sql · 2일차.sql 초반' },
  { id: 'sql-1-func', subject: 'sql', stage: 1, code: 'S1B', range: 'S1-6 ~ S1-10', title: '단일행 함수 (SUBSTR · REPLACE · LOWER · NVL)', source: '2일차.sql 함수 구간', unlockByBossId: 'S1-5' },
  { id: 'sql-1-where', subject: 'sql', stage: 1, code: 'S1C', range: 'S1-11 ~ S1-15', title: 'WHERE 조건절 (AND/OR 괄호 · <> · IS NULL · IN · BETWEEN · LIKE)', source: '2일차.sql 조건 구간', unlockByBossId: 'S1-10' },
  { id: 'sql-1-join', subject: 'sql', stage: 1, code: 'S1D', range: 'S1-16 ~ S1-20', title: 'JOIN (INNER · LEFT OUTER · 미매칭 · DISTINCT)', source: '2일차.sql 조인 구간', unlockByBossId: 'S1-15' },
  { id: 'sql-1-group', subject: 'sql', stage: 1, code: 'S1E', range: 'S1-21 ~ S1-25', title: 'GROUP BY · 집계(COUNT/SUM/AVG/ROUND) · HAVING · ORDER BY', source: '2일차.sql 집계·정렬 구간', unlockByBossId: 'S1-20' },
  { id: 'sql-1-ddl', subject: 'sql', stage: 1, code: 'S1F', range: 'S1-26 ~ S1-30', title: 'DDL (CREATE · PK/NOT NULL/CHECK · ALTER · DROP)', source: '제목 없음.sql DDL 구간', unlockByBossId: 'S1-25' },
  { id: 'sql-1-dml', subject: 'sql', stage: 1, code: 'S1G', range: 'S1-31 ~ S1-35', title: 'DML · TCL (INSERT · UPDATE · DELETE · COMMIT/ROLLBACK) & 입문 보스', source: '제목 없음.sql DML 구간', unlockByBossId: 'S1-30' },
  // Stage 2 (초급)
  { id: 'sql-2-where', subject: 'sql', stage: 2, code: 'S2A', range: 'S2-1 ~ S2-5', title: 'WHERE 복합 조건 · 다중 정렬 · 상위 N건(LIMIT)', source: 'SQL 초급 S2A' },
  { id: 'sql-2-func', subject: 'sql', stage: 2, code: 'S2B', range: 'S2-6 ~ S2-10', title: '문자열 · 날짜(SUBSTR) · NVL · 계산 컬럼 실전', source: 'SQL 초급 S2B', unlockByBossId: 'S2-5' },
  { id: 'sql-2-join', subject: 'sql', stage: 2, code: 'S2C', range: 'S2-11 ~ S2-15', title: '2테이블 JOIN 실전 (INNER · LEFT OUTER · DISTINCT)', source: 'SQL 초급 S2C', unlockByBossId: 'S2-10' },
  { id: 'sql-2-group', subject: 'sql', stage: 2, code: 'S2D', range: 'S2-16 ~ S2-20', title: 'GROUP BY · HAVING · COUNT(DISTINCT) 집계 실전', source: 'SQL 초급 S2D', unlockByBossId: 'S2-15' },
  { id: 'sql-2-case', subject: 'sql', stage: 2, code: 'S2E', range: 'S2-21 ~ S2-25', title: '기초 CASE WHEN 등급 분류 · DML & 초급 최종 보스', source: 'SQL 초급 S2E', unlockByBossId: 'S2-20' },
  // Stage 3 (중급)
  { id: 'sql-3-pivot', subject: 'sql', stage: 3, code: 'S3A', range: 'S3-1 ~ S3-5', title: '조건부 집계 · 가로 피벗 (SUM/AVG CASE WHEN)', source: 'SQL 중급 S3A' },
  { id: 'sql-3-subq', subject: 'sql', stage: 3, code: 'S3B', range: 'S3-6 ~ S3-10', title: '단일행 · 다중행 · 스칼라 서브쿼리 (WHERE · IN)', source: 'SQL 중급 S3B', unlockByBossId: 'S3-5' },
  { id: 'sql-3-mjoin', subject: 'sql', stage: 3, code: 'S3C', range: 'S3-11 ~ S3-15', title: '3테이블 다중 JOIN · LEFT JOIN 0건 포함 집계', source: 'SQL 중급 S3C', unlockByBossId: 'S3-10' },
  { id: 'sql-3-set', subject: 'sql', stage: 3, code: 'S3D', range: 'S3-16 ~ S3-20', title: '인라인 뷰(FROM) · EXISTS · 집합연산(UNION/EXCEPT)', source: 'SQL 중급 S3D', unlockByBossId: 'S3-15' },
  { id: 'sql-3-cte', subject: 'sql', stage: 3, code: 'S3E', range: 'S3-21 ~ S3-25', title: '기초 WITH(CTE) · 순위(RANK/ROW_NUMBER) & 중급 보스', source: 'SQL 중급 S3E', unlockByBossId: 'S3-20' },
  // Stage 4 (고급 65문제: S4-1 ~ S4-65)
  { id: 'sql-4-corr', subject: 'sql', stage: 4, code: 'S4A', range: 'S4-1 ~ S4-5', title: '상관 서브쿼리 · 그룹 내 비교', source: 'SQL 고급 S4A' },
  { id: 'sql-4-lag', subject: 'sql', stage: 4, code: 'S4B', range: 'S4-6 ~ S4-10', title: '윈도우 LAG · LEAD · 시계열 증감', source: 'SQL 고급 S4B', unlockByBossId: 'S4-5' },
  { id: 'sql-4-win', subject: 'sql', stage: 4, code: 'S4C', range: 'S4-11 ~ S4-15', title: '윈도우 비율 · 이동합 · FIRST/LAST_VALUE', source: 'SQL 고급 S4C', unlockByBossId: 'S4-10' },
  { id: 'sql-4-self', subject: 'sql', stage: 4, code: 'S4D', range: 'S4-16 ~ S4-20', title: '셀프 조인(Self Join) · 쌍 비교', source: 'SQL 고급 S4D', unlockByBossId: 'S4-15' },
  { id: 'sql-4-cte2', subject: 'sql', stage: 4, code: 'S4E', range: 'S4-21 ~ S4-25', title: '다중 CTE · 고객 세그먼트(RFM 기초)', source: 'SQL 고급 S4E', unlockByBossId: 'S4-20' },
  { id: 'sql-4-audit', subject: 'sql', stage: 4, code: 'S4F', range: 'S4-26 ~ S4-30', title: '실무 데이터 품질 감사 · 이상치 탐지', source: 'SQL 고급 S4F', unlockByBossId: 'S4-25' },
  { id: 'sql-4-pivot2', subject: 'sql', stage: 4, code: 'S4G', range: 'S4-31 ~ S4-35', title: '고급 교차 피벗 · 다차원 분석', source: 'SQL 고급 S4G', unlockByBossId: 'S4-30' },
  { id: 'sql-4-rank2', subject: 'sql', stage: 4, code: 'S4H', range: 'S4-36 ~ S4-40', title: '그룹별 Top-N · NTILE 분위수', source: 'SQL 고급 S4H', unlockByBossId: 'S4-35' },
  { id: 'sql-4-join2', subject: 'sql', stage: 4, code: 'S4I', range: 'S4-41 ~ S4-45', title: '복합 외부조인 · 복합 집계 정합성', source: 'SQL 고급 S4I', unlockByBossId: 'S4-40' },
  { id: 'sql-4-score', subject: 'sql', stage: 4, code: 'S4J', range: 'S4-46 ~ S4-50', title: '아카데미 성적 심화 분석', source: 'SQL 고급 S4J', unlockByBossId: 'S4-45' },
  { id: 'sql-4-voc', subject: 'sql', stage: 4, code: 'S4K', range: 'S4-51 ~ S4-55', title: '리뷰 VOC · 리스크 상품 분석', source: 'SQL 고급 S4K', unlockByBossId: 'S4-50' },
  { id: 'sql-4-dml2', subject: 'sql', stage: 4, code: 'S4L', range: 'S4-56 ~ S4-60', title: '서브쿼리 기반 DML(UPDATE · DELETE · INSERT)', source: 'SQL 고급 S4L', unlockByBossId: 'S4-55' },
  { id: 'sql-4-boss', subject: 'sql', stage: 4, code: 'S4M', range: 'S4-61 ~ S4-65', title: '경영진 종합 대시보드 & 고급 최종 보스', source: 'SQL 고급 S4M', unlockByBossId: 'S4-60' },
];

export const DATA_SECTIONS: SectionMeta[] = [
  // Stage 1 (입문 25)
  { id: 'data-1-np-base', subject: 'data', stage: 1, code: 'D1A', range: 'D1-1 ~ D1-5', title: 'NumPy 배열 생성 · 속성 · 벡터 연산', source: 'Python Lib 입문 D1A' },
  { id: 'data-1-np-idx', subject: 'data', stage: 1, code: 'D1B', range: 'D1-6 ~ D1-10', title: 'NumPy 마스킹 · 축(axis) 집계 · 형태 변환', source: 'Python Lib 입문 D1B', unlockByBossId: 'D1-5' },
  { id: 'data-1-np-slice', subject: 'data', stage: 1, code: 'D1C', range: 'D1-11 ~ D1-15', title: 'NumPy 슬라이싱 · 팬시 인덱싱 · linspace', source: 'Python Lib 입문 D1C', unlockByBossId: 'D1-10' },
  { id: 'data-1-np-ops', subject: 'data', stage: 1, code: 'D1D', range: 'D1-16 ~ D1-20', title: 'NumPy 생성 함수 · 수학 연산 · 정렬 · unique', source: 'Python Lib 입문 D1D', unlockByBossId: 'D1-15' },
  { id: 'data-1-np-stat', subject: 'data', stage: 1, code: 'D1E', range: 'D1-21 ~ D1-25', title: 'NumPy 배열 결합 · 논리 판정 · 표준편차 & 입문 보스', source: 'Python Lib 입문 D1E', unlockByBossId: 'D1-20' },
  // Stage 2 (초급 25)
  { id: 'data-2-pd-base', subject: 'data', stage: 2, code: 'D2A', range: 'D2-1 ~ D2-5', title: 'pandas Series · DataFrame · 결측치 처리', source: 'Python Lib 초급 D2A' },
  { id: 'data-2-pd-grp', subject: 'data', stage: 2, code: 'D2B', range: 'D2-6 ~ D2-10', title: 'pandas 필터링 · groupby 집계 · 정렬/병합', source: 'Python Lib 초급 D2B', unlockByBossId: 'D2-5' },
  { id: 'data-2-pd-sel', subject: 'data', stage: 2, code: 'D2C', range: 'D2-11 ~ D2-15', title: 'pandas loc/iloc · isin · 컬럼 정리 · 형변환', source: 'Python Lib 초급 D2C', unlockByBossId: 'D2-10' },
  { id: 'data-2-pd-str', subject: 'data', stage: 2, code: 'D2D', range: 'D2-16 ~ D2-20', title: 'pandas 문자열(.str) 정제 · map · apply 변환', source: 'Python Lib 초급 D2D', unlockByBossId: 'D2-15' },
  { id: 'data-2-pd-agg', subject: 'data', stage: 2, code: 'D2E', range: 'D2-21 ~ D2-25', title: 'pandas 다중 agg · LEFT merge · Top-N & 초급 보스', source: 'Python Lib 초급 D2E', unlockByBossId: 'D2-20' },
  // Stage 3 (중급 25)
  { id: 'data-3-viz', subject: 'data', stage: 3, code: 'D3A', range: 'D3-1 ~ D3-5', title: '정규화 · 피벗 · 이동평균 · 차트 데이터 설계', source: 'Python Lib 중급 D3A' },
  { id: 'data-3-pipe', subject: 'data', stage: 3, code: 'D3B', range: 'D3-6 ~ D3-10', title: '이상치(IQR) · 상관계수 · 분석 파이프라인', source: 'Python Lib 중급 D3B', unlockByBossId: 'D3-5' },
  { id: 'data-3-ts', subject: 'data', stage: 3, code: 'D3C', range: 'D3-11 ~ D3-15', title: 'pandas 시계열 (pct_change · shift · ewm · datetime)', source: 'Python Lib 중급 D3C', unlockByBossId: 'D3-10' },
  { id: 'data-3-reshape', subject: 'data', stage: 3, code: 'D3D', range: 'D3-16 ~ D3-20', title: 'crosstab · melt · qcut · 그룹 transform/rank', source: 'Python Lib 중급 D3D', unlockByBossId: 'D3-15' },
  { id: 'data-3-viz2', subject: 'data', stage: 3, code: 'D3E', range: 'D3-21 ~ D3-25', title: '회귀 예측 · 박스플롯 5수치 · 파레토 & 중급 보스', source: 'Python Lib 중급 D3E', unlockByBossId: 'D3-20' },
  // Stage 4 (고급 25)
  { id: 'data-4-linalg', subject: 'data', stage: 4, code: 'D4A', range: 'D4-1 ~ D4-5', title: 'NumPy 선형대수 (행렬곱 · 단위벡터 · 거리행렬 · 연립방정식)', source: 'Python Lib 고급 D4A' },
  { id: 'data-4-dlmath', subject: 'data', stage: 4, code: 'D4B', range: 'D4-6 ~ D4-10', title: '딥러닝 핵심 수학 (Sigmoid · Softmax · Cross-Entropy · 유사도)', source: 'Python Lib 고급 D4B', unlockByBossId: 'D4-5' },
  { id: 'data-4-mlmetric', subject: 'data', stage: 4, code: 'D4C', range: 'D4-11 ~ D4-15', title: 'ML 평가지표 (혼동행렬 · F1 · RMSE · R² · 엔트로피)', source: 'Python Lib 고급 D4C', unlockByBossId: 'D4-10' },
  { id: 'data-4-pdadv', subject: 'data', stage: 4, code: 'D4D', range: 'D4-16 ~ D4-20', title: '고급 pandas 분석 (그룹 Z-score · 코호트 · RFM · A/B 테스트)', source: 'Python Lib 고급 D4D', unlockByBossId: 'D4-15' },
  { id: 'data-4-boss', subject: 'data', stage: 4, code: 'D4E', range: 'D4-21 ~ D4-25', title: '실전 ML 알고리즘 기초 (K-NN · K-Means) & 고급 최종 보스', source: 'Python Lib 고급 D4E', unlockByBossId: 'D4-20' },
];

export const HTML_SECTIONS: SectionMeta[] = [
  // Stage 1 (입문 25)
  { id: 'html-1-basic', subject: 'html', stage: 1, code: 'H1A', range: 'H1-1 ~ H1-5', title: 'HTML 기초 태그 (제목 · 문단 · 목록 · 강조)', source: 'HTML/CSS 입문 H1A' },
  { id: 'html-1-sem', subject: 'html', stage: 1, code: 'H1B', range: 'H1-6 ~ H1-10', title: '링크 · 이미지 · 시맨틱 레이아웃 태그', source: 'HTML/CSS 입문 H1B', unlockByBossId: 'H1-5' },
  { id: 'html-1-text', subject: 'html', stage: 1, code: 'H1C', range: 'H1-11 ~ H1-15', title: '인용문(blockquote) · 코드블록(pre/code) · 정의목록(dl)', source: 'HTML/CSS 입문 H1C', unlockByBossId: 'H1-10' },
  { id: 'html-1-media', subject: 'html', stage: 1, code: 'H1D', range: 'H1-16 ~ H1-20', title: '내부 앵커 · audio/video · iframe · picture 미디어', source: 'HTML/CSS 입문 H1D', unlockByBossId: 'H1-15' },
  { id: 'html-1-doc', subject: 'html', stage: 1, code: 'H1E', range: 'H1-21 ~ H1-25', title: '약어(abbr) · 키보드(kbd) · 접이식(details) & 입문 보스', source: 'HTML/CSS 입문 H1E', unlockByBossId: 'H1-20' },
  // Stage 2 (초급 25)
  { id: 'html-2-form', subject: 'html', stage: 2, code: 'H2A', range: 'H2-1 ~ H2-5', title: '표(table) · 입력 폼(form · label · input)', source: 'HTML/CSS 초급 H2A' },
  { id: 'html-2-css', subject: 'html', stage: 2, code: 'H2B', range: 'H2-6 ~ H2-10', title: 'CSS 선택자 · 색상 · 박스 모델 · 카드 UI', source: 'HTML/CSS 초급 H2B', unlockByBossId: 'H2-5' },
  { id: 'html-2-tbl2', subject: 'html', stage: 2, code: 'H2C', range: 'H2-11 ~ H2-15', title: '표 병합(colspan/rowspan) · tfoot · 폼 검증 속성', source: 'HTML/CSS 초급 H2C', unlockByBossId: 'H2-10' },
  { id: 'html-2-sel', subject: 'html', stage: 2, code: 'H2D', range: 'H2-16 ~ H2-20', title: 'CSS 결합·속성·가상클래스(:nth-child/:focus) · 가상요소', source: 'HTML/CSS 초급 H2D', unlockByBossId: 'H2-15' },
  { id: 'html-2-typo', subject: 'html', stage: 2, code: 'H2E', range: 'H2-21 ~ H2-25', title: '타이포그래피 · 그림자 · 말줄임(ellipsis) & 초급 보스', source: 'HTML/CSS 초급 H2E', unlockByBossId: 'H2-20' },
  // Stage 3 (중급 25)
  { id: 'html-3-flex', subject: 'html', stage: 3, code: 'H3A', range: 'H3-1 ~ H3-5', title: 'Flexbox · CSS Grid · 네비게이션 레이아웃', source: 'HTML/CSS 중급 H3A' },
  { id: 'html-3-a11y', subject: 'html', stage: 3, code: 'H3B', range: 'H3-6 ~ H3-10', title: '접근성(ARIA) · 시맨틱 대시보드 위젯', source: 'HTML/CSS 중급 H3B', unlockByBossId: 'H3-5' },
  { id: 'html-3-flex2', subject: 'html', stage: 3, code: 'H3C', range: 'H3-11 ~ H3-15', title: 'Flexbox 심화 (flex:1 · align-self · order · auto 마진)', source: 'HTML/CSS 중급 H3C', unlockByBossId: 'H3-10' },
  { id: 'html-3-grid2', subject: 'html', stage: 3, code: 'H3D', range: 'H3-16 ~ H3-20', title: 'CSS Grid 심화 (span · areas · auto-fit/minmax · place-items)', source: 'HTML/CSS 중급 H3D', unlockByBossId: 'H3-15' },
  { id: 'html-3-motion', subject: 'html', stage: 3, code: 'H3E', range: 'H3-21 ~ H3-25', title: '@keyframes · 그라데이션 · z-index · ARIA & 중급 보스', source: 'HTML/CSS 중급 H3E', unlockByBossId: 'H3-20' },
  // Stage 4 (고급 25)
  { id: 'html-4-cssfn', subject: 'html', stage: 4, code: 'H4A', range: 'H4-1 ~ H4-5', title: '고급 CSS 함수 (calc · clamp · aspect-ratio · object-fit)', source: 'HTML/CSS 고급 H4A' },
  { id: 'html-4-modern', subject: 'html', stage: 4, code: 'H4B', range: 'H4-6 ~ H4-10', title: '모던 CSS 선택자 (:not · :focus-within · :has · backdrop-filter)', source: 'HTML/CSS 고급 H4B', unlockByBossId: 'H4-5' },
  { id: 'html-4-a11y2', subject: 'html', stage: 4, code: 'H4C', range: 'H4-11 ~ H4-15', title: '고급 웹 접근성 (Skip Link · tablist · aria-live · dialog · SVG)', source: 'HTML/CSS 고급 H4C', unlockByBossId: 'H4-10' },
  { id: 'html-4-comp', subject: 'html', stage: 4, code: 'H4D', range: 'H4-16 ~ H4-20', title: '실무 디자인 시스템 (다크 토큰 · 스켈레톤 · 스티키 헤더 · 카운터)', source: 'HTML/CSS 고급 H4D', unlockByBossId: 'H4-15' },
  { id: 'html-4-boss', subject: 'html', stage: 4, code: 'H4E', range: 'H4-21 ~ H4-25', title: '모션 접근성 · template · clip-path & HTML/CSS 고급 최종 보스', source: 'HTML/CSS 고급 H4E', unlockByBossId: 'H4-20' },
];

export const JAVA_SECTIONS: SectionMeta[] = [
  // Stage 1 (입문 25)
  { id: 'java-1-base', subject: 'java', stage: 1, code: 'JV1A', range: 'JV1-1 ~ JV1-5', title: 'Java 기초 (main · 기본형 · 연산 · 형변환)', source: 'Java 입문 JV1A' },
  { id: 'java-1-ctrl', subject: 'java', stage: 1, code: 'JV1B', range: 'JV1-6 ~ JV1-10', title: '조건문(if/switch) · 반복문(for/while) · 배열', source: 'Java 입문 JV1B', unlockByBossId: 'JV1-5' },
  { id: 'java-1-type', subject: 'java', stage: 1, code: 'JV1C', range: 'JV1-11 ~ JV1-15', title: '기본형 심화 (char · long · final · String · Math)', source: 'Java 입문 JV1C', unlockByBossId: 'JV1-10' },
  { id: 'java-1-loop2', subject: 'java', stage: 1, code: 'JV1D', range: 'JV1-16 ~ JV1-20', title: '반복 제어 (do-while · 이중 for · break · continue)', source: 'Java 입문 JV1D', unlockByBossId: 'JV1-15' },
  { id: 'java-1-arr2', subject: 'java', stage: 1, code: 'JV1E', range: 'JV1-21 ~ JV1-25', title: '배열 생성(new) · Arrays 유틸 · 역순 순회 & 입문 보스', source: 'Java 입문 JV1E', unlockByBossId: 'JV1-20' },
  // Stage 2 (초급 25)
  { id: 'java-2-mtd', subject: 'java', stage: 2, code: 'JV2A', range: 'JV2-1 ~ JV2-5', title: 'static 메서드 · String API · 2차원 배열', source: 'Java 초급 JV2A' },
  { id: 'java-2-oop', subject: 'java', stage: 2, code: 'JV2B', range: 'JV2-6 ~ JV2-10', title: '클래스 · 생성자(this) · 캡슐화 · ArrayList', source: 'Java 초급 JV2B', unlockByBossId: 'JV2-5' },
  { id: 'java-2-str2', subject: 'java', stage: 2, code: 'JV2C', range: 'JV2-11 ~ JV2-15', title: 'String API 심화 · StringBuilder · 파싱(parseInt)', source: 'Java 초급 JV2C', unlockByBossId: 'JV2-10' },
  { id: 'java-2-oop2', subject: 'java', stage: 2, code: 'JV2D', range: 'JV2-16 ~ JV2-20', title: '생성자 오버로딩(this) · static · 불변 필드 · equals', source: 'Java 초급 JV2D', unlockByBossId: 'JV2-15' },
  { id: 'java-2-col', subject: 'java', stage: 2, code: 'JV2E', range: 'JV2-21 ~ JV2-25', title: '컬렉션 기초 (ArrayList · HashSet · Queue · Deque) & 초급 보스', source: 'Java 초급 JV2E', unlockByBossId: 'JV2-20' },
  // Stage 3 (중급 25)
  { id: 'java-3-adv', subject: 'java', stage: 3, code: 'JV3A', range: 'JV3-1 ~ JV3-5', title: '상속(extends) · 인터페이스(implements) · HashMap', source: 'Java 중급 JV3A' },
  { id: 'java-3-pro', subject: 'java', stage: 3, code: 'JV3B', range: 'JV3-6 ~ JV3-10', title: '예외 처리(try-catch) · Stream/람다 실전', source: 'Java 중급 JV3B', unlockByBossId: 'JV3-5' },
  { id: 'java-3-oop3', subject: 'java', stage: 3, code: 'JV3C', range: 'JV3-11 ~ JV3-15', title: '추상 클래스 · 다중 인터페이스 · default · instanceof', source: 'Java 중급 JV3C', unlockByBossId: 'JV3-10' },
  { id: 'java-3-gen', subject: 'java', stage: 3, code: 'JV3D', range: 'JV3-16 ~ JV3-20', title: '제네릭(<T>) · TreeMap · PriorityQueue · 커스텀 예외', source: 'Java 중급 JV3D', unlockByBossId: 'JV3-15' },
  { id: 'java-3-stm', subject: 'java', stage: 3, code: 'JV3E', range: 'JV3-21 ~ JV3-25', title: 'Stream/Collectors · Optional 심화 & 중급 보스', source: 'Java 중급 JV3E', unlockByBossId: 'JV3-20' },
  // Stage 4 (고급 25)
  { id: 'java-4-func', subject: 'java', stage: 4, code: 'JV4A', range: 'JV4-1 ~ JV4-5', title: '함수형 인터페이스 (Predicate · Function) · 와일드카드(? extends/super)', source: 'Java 고급 JV4A' },
  { id: 'java-4-stm2', subject: 'java', stage: 4, code: 'JV4B', range: 'JV4-6 ~ JV4-10', title: '고급 Stream (groupingBy · partitioningBy · flatMap · reduce)', source: 'Java 고급 JV4B', unlockByBossId: 'JV4-5' },
  { id: 'java-4-pat', subject: 'java', stage: 4, code: 'JV4C', range: 'JV4-11 ~ JV4-15', title: '객체지향 디자인 패턴 (Singleton · Builder · Strategy · Factory · Observer)', source: 'Java 고급 JV4C', unlockByBossId: 'JV4-10' },
  { id: 'java-4-conc', subject: 'java', stage: 4, code: 'JV4D', range: 'JV4-16 ~ JV4-20', title: '리소스 관리(try-with-resources) · 동시성 (ConcurrentHashMap · Atomic · CompletableFuture)', source: 'Java 고급 JV4D', unlockByBossId: 'JV4-15' },
  { id: 'java-4-boss', subject: 'java', stage: 4, code: 'JV4E', range: 'JV4-21 ~ JV4-25', title: '모던 Java 17+ (sealed · switch 표현식 · Comparable) & 고급 최종 보스', source: 'Java 고급 JV4E', unlockByBossId: 'JV4-20' },
];

export const JS_SECTIONS: SectionMeta[] = [
  // Stage 1 (입문 30 — 실제 수업 ex01 ~ ex09 순서 100% 일치!)
  { id: 'js-1-io', subject: 'javascript', stage: 1, code: 'J1A', range: 'J1-1 ~ J1-5', title: 'ex01~02: 출력 · 변수(let/const) · 자료형 · 형 변환', source: 'JavaScript/ex01~ex02' },
  { id: 'js-1-op', subject: 'javascript', stage: 1, code: 'J1B', range: 'J1-6 ~ J1-10', title: 'ex03~04: 연산자(몫·===·삼항) · 조건문(if · else if · switch)', source: 'JavaScript/ex03~ex04', unlockByBossId: 'J1-5' },
  { id: 'js-1-loop', subject: 'javascript', stage: 1, code: 'J1C', range: 'J1-11 ~ J1-15', title: 'ex05~06: while문 · break · 누적합 · for문', source: 'JavaScript/ex05~ex06', unlockByBossId: 'J1-10' },
  { id: 'js-1-arr', subject: 'javascript', stage: 1, code: 'J1D', range: 'J1-16 ~ J1-20', title: 'ex07: 배열(push · pop · splice · includes · slice · 2D 배열)', source: 'JavaScript/ex07배열', unlockByBossId: 'J1-15' },
  { id: 'js-1-fn', subject: 'javascript', stage: 1, code: 'J1E', range: 'J1-21 ~ J1-25', title: 'ex08: 함수 선언 · return · 화살표 함수 · 콜백 · 계산기', source: 'JavaScript/ex08함수', unlockByBossId: 'J1-20' },
  { id: 'js-1-obj', subject: 'javascript', stage: 1, code: 'J1F', range: 'J1-26 ~ J1-30', title: 'ex09: 객체 · 동적 키 · 중첩 객체 · 포켓몬 도감 & 입문 최종 보스', source: 'JavaScript/ex09객체', unlockByBossId: 'J1-25' },
  // Stage 2 (초급 30 — 수업 ex10~15 DOM/이벤트 직결 + 문자열·고차·ES6)
  { id: 'js-2-dom', subject: 'javascript', stage: 2, code: 'J2A', range: 'J2-1 ~ J2-5', title: 'ex10~11: DOM 조회(getElementById · querySelector) · innerText/HTML · 스타일', source: 'JavaScript/ex10~ex11' },
  { id: 'js-2-event', subject: 'javascript', stage: 2, code: 'J2B', range: 'J2-6 ~ J2-10', title: 'ex12~15: DOM 이벤트(addEventListener · 이미지 토글 · input · div 스타일)', source: 'JavaScript/ex12~ex15', unlockByBossId: 'J2-5' },
  { id: 'js-2-str', subject: 'javascript', stage: 2, code: 'J2C', range: 'J2-11 ~ J2-15', title: '문자열 실전 메서드 (trim · startsWith · replaceAll · padStart · 마스킹)', source: 'JavaScript 초급 J2C', unlockByBossId: 'J2-10' },
  { id: 'js-2-hof', subject: 'javascript', stage: 2, code: 'J2D', range: 'J2-16 ~ J2-20', title: '배열 고차 메서드 입문 (map · filter · reduce · every · 파이프라인)', source: 'JavaScript 초급 J2D', unlockByBossId: 'J2-15' },
  { id: 'js-2-es6', subject: 'javascript', stage: 2, code: 'J2E', range: 'J2-21 ~ J2-25', title: 'ES6 핵심 문법 (?? · 기본 매개변수 · 전개 ... · Set · 다중 정렬)', source: 'JavaScript 초급 J2E', unlockByBossId: 'J2-20' },
  { id: 'js-2-std', subject: 'javascript', stage: 2, code: 'J2F', range: 'J2-26 ~ J2-30', title: 'ES6 실무 도구 (숫자 sort · 옵셔널 체이닝 ?. · 구조분해 · 정규식 · 로그 집계)', source: 'JavaScript 초급 J2F', unlockByBossId: 'J2-25' },
  // Stage 3 (중급 30)
  { id: 'js-3-algo', subject: 'javascript', stage: 3, code: 'J3A', range: 'J3-1 ~ J3-5', title: '클로저 · 불변 업데이트 · 문자열/객체 집계', source: 'JavaScript 중급 J3A' },
  { id: 'js-3-proj', subject: 'javascript', stage: 3, code: 'J3B', range: 'J3-6 ~ J3-10', title: 'JSON 파이프라인 · 실전 알고리즘', source: 'JavaScript 중급 J3B', unlockByBossId: 'J3-5' },
  { id: 'js-3-cls', subject: 'javascript', stage: 3, code: 'J3C', range: 'J3-11 ~ J3-15', title: 'ES6 클래스 (class · extends · get/set · static · #private)', source: 'JavaScript 중급 J3C', unlockByBossId: 'J3-10' },
  { id: 'js-3-fp', subject: 'javascript', stage: 3, code: 'J3D', range: 'J3-16 ~ J3-20', title: '함수형 프로그래밍 (커링 · 파이프 · 메모이제이션 · 최신 병합)', source: 'JavaScript 중급 J3D', unlockByBossId: 'J3-15' },
  { id: 'js-3-ds', subject: 'javascript', stage: 3, code: 'J3E', range: 'J3-21 ~ J3-25', title: '알고리즘 핵심 (투 포인터 · 슬라이딩 윈도우 · 이진 탐색)', source: 'JavaScript 중급 J3E', unlockByBossId: 'J3-20' },
  { id: 'js-3-col', subject: 'javascript', stage: 3, code: 'J3F', range: 'J3-26 ~ J3-30', title: '중급 ES6 컬렉션 · 데이터 가공 (flat · Lookup · partition · Set 차집합 · Map 정렬)', source: 'JavaScript 중급 J3F', unlockByBossId: 'J3-25' },
  // Stage 4 (고급 30)
  { id: 'js-4-deep', subject: 'javascript', stage: 4, code: 'J4A', range: 'J4-1 ~ J4-5', title: '재귀 깊은 객체 조작 (deepMerge · deepEqual · flatten · setIn)', source: 'JavaScript 고급 J4A' },
  { id: 'js-4-pat', subject: 'javascript', stage: 4, code: 'J4B', range: 'J4-6 ~ J4-10', title: '프런트엔드 디자인 패턴 (EventEmitter · LRU 캐시 · FSM · Store)', source: 'JavaScript 고급 J4B', unlockByBossId: 'J4-5' },
  { id: 'js-4-algo', subject: 'javascript', stage: 4, code: 'J4C', range: 'J4-11 ~ J4-15', title: '고급 알고리즘 (병합 정렬 · 구간 병합 · 2D BFS · 동전 DP)', source: 'JavaScript 고급 J4C', unlockByBossId: 'J4-10' },
  { id: 'js-4-graph', subject: 'javascript', stage: 4, code: 'J4D', range: 'J4-16 ~ J4-20', title: '그래프·트라이·파서 (위상 정렬 · Trie · 중위 수식 파서 · 다익스트라 · 배낭 DP)', source: 'JavaScript 고급 J4D', unlockByBossId: 'J4-15' },
  { id: 'js-4-boss', subject: 'javascript', stage: 4, code: 'J4E', range: 'J4-21 ~ J4-25', title: '실전 엔진 설계 (XSS 안전 템플릿 · 밸리데이터 · RBAC · SemVer 범위)', source: 'JavaScript 고급 J4E', unlockByBossId: 'J4-20' },
  { id: 'js-4-async', subject: 'javascript', stage: 4, code: 'J4F', range: 'J4-26 ~ J4-30', title: '수업 ex16: 비동기 통신(fetch · Promise · async/await · KOBIS 영화 API 렌더링) & JS 고급 최종 보스', source: 'JavaScript/ex16' },
];

export const ALL_SECTIONS: SectionMeta[] = [
  ...PYTHON_SECTIONS,
  ...SQL_SECTIONS,
  ...DATA_SECTIONS,
  ...HTML_SECTIONS,
  ...JAVA_SECTIONS,
  ...JS_SECTIONS,
];

export const PYTHON_ALL_STAGE1_QUESTS: QuestDefinition[] = [
  ...PYTHON_STAGE1_QUESTS,
  ...PYTHON_STAGE1_EXTENDED_QUESTS,
];

export const PYTHON_ALL_QUESTS: QuestDefinition[] = [
  ...PYTHON_ALL_STAGE1_QUESTS,
  ...PYTHON_STAGE2_QUESTS,
  ...PYTHON_STAGE3_QUESTS,
  ...PYTHON_STAGE4_QUESTS,
];

export const SQL_ALL_QUESTS: QuestDefinition[] = [
  ...SQL_STAGE1_QUESTS,
  ...SQL_STAGE2_QUESTS,
  ...SQL_STAGE3_QUESTS,
  ...SQL_STAGE4_QUESTS,
];

export const SUBJECT_QUEST_LISTS: Record<SubjectId, QuestDefinition[]> = {
  python: PYTHON_ALL_QUESTS,
  sql: SQL_ALL_QUESTS,
  data: PYTHON_LIB_QUESTS,
  html: HTML_QUESTS,
  java: JAVA_QUESTS,
  javascript: JS_QUESTS,
};

export const SUBJECT_SECTIONS_MAP: Record<SubjectId, SectionMeta[]> = {
  python: PYTHON_SECTIONS,
  sql: SQL_SECTIONS,
  data: DATA_SECTIONS,
  html: HTML_SECTIONS,
  java: JAVA_SECTIONS,
  javascript: JS_SECTIONS,
};

export const ALL_QUESTS: QuestDefinition[] = [
  ...PYTHON_ALL_QUESTS,
  ...SQL_ALL_QUESTS,
  ...PYTHON_LIB_QUESTS,
  ...HTML_QUESTS,
  ...JAVA_QUESTS,
  ...JS_QUESTS,
];

export const QUEST_MAP: Record<string, QuestDefinition> = Object.fromEntries(
  ALL_QUESTS.map((q) => [q.id, q])
);

export {
  SQL_STAGE1_QUESTS,
  PYTHON_STAGE2_QUESTS,
  PYTHON_STAGE3_QUESTS,
  PYTHON_STAGE4_QUESTS,
  SQL_STAGE2_QUESTS,
  SQL_STAGE3_QUESTS,
  SQL_STAGE4_QUESTS,
  PYTHON_LIB_QUESTS,
  HTML_QUESTS,
  JAVA_QUESTS,
  JS_QUESTS,
};
