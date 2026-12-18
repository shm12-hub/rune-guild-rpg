export type SubjectId = 'python' | 'sql' | 'data' | 'html' | 'java' | 'javascript';

export type StageNumber = 1 | 2 | 3 | 4 | 5;

export type QuestType = 'predict' | 'fix' | 'cloze' | 'write' | 'boss';

export type BossTier = 'none' | 'mid' | 'section' | 'stage';

export type QuestStatus =
  | 'not_started'
  | 'assisted_clear'
  | 'solo_clear'
  | 'review_cleared'
  | 'needs_review';

export type ItemCategory =
  | 'outfit'
  | 'headgear'
  | 'handProp'
  | 'companion'
  | 'background'
  | 'effect';

export type NavTab =
  | 'worldmap'
  | 'boss'
  | 'quest'
  | 'character'
  | 'shop'
  | 'review'
  | 'records'
  | 'settings';

export interface EquippedLoadout {
  outfit: string;
  headgear: string | null;
  handProp: string | null;
  companion: string | null;
  background: string;
  effect: string | null;
  appearance?: 'silver_crimson' | 'obsidian_gold' | 'chestnut_azure' | 'snow_violet';
}

export type ItemRarity = 'common' | 'rare' | 'epic' | 'unique' | 'legendary';

export type ChestType = 'normal' | 'mid_boss' | 'stage_boss';

export interface ChestInventory {
  normal: number;
  mid_boss: number;
  stage_boss: number;
}

export interface ChestOpenResult {
  chestType: ChestType;
  itemId: string;
  rarity: ItemRarity;
  isDuplicate: boolean;
  refundCoins: number;
  bonusUnlocked: string[];
}

export interface CosmeticItem {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  price: number;
  obtainMethod: 'starter' | 'shop' | 'boss' | 'achievement' | 'chest';
  unlockHint?: string;
  bossQuestId?: string;
  rarity: ItemRarity;
  effectNote?: string;
}

export interface HintStep {
  level: 1 | 2 | 3 | 4;
  label: string;
  title: string;
  body: string;
  codeExample?: string;
}

export interface FunctionTestCase {
  args: unknown[];
  expected: unknown;
  tolerance?: number;
  description: string;
}

export interface PredictChoice {
  id: string;
  text: string;
}

export interface HtmlCheckRule {
  selector: string;
  description: string;
  minCount?: number;
  textIncludes?: string;
  attrName?: string;
  attrValue?: string;
}

export interface JavaCheckRule {
  pattern: string;
  isRegex?: boolean;
  description: string;
}

export interface QuestGradingSpec {
  mode:
    | 'predict_choice'
    | 'stdout'
    | 'function'
    | 'stdout_and_vars'
    | 'sql_result'
    | 'sql_dml'
    | 'html_dom'
    | 'js_code'
    | 'java_code';
  // 결과 예측형
  choices?: PredictChoice[];
  correctChoiceId?: string;
  // 출력 검증형
  expectedLines?: string[];
  lineDescriptions?: string[];
  normalizeWhitespace?: boolean;
  // 함수 검증형
  functionName?: string;
  testCases?: FunctionTestCase[];
  // 변수 타입/존재 점검(변수명 자유 허용 시 값 기반 또는 조건 기반)
  minNumericValues?: number;
  minBoolValues?: number;
  requiredSubstrings?: string[];
  requiredKeywords?: { keyword: string; label: string }[];
  forbiddenPatterns?: { pattern: string; message: string }[];
  // SQL 채점용
  expectedSql?: string;
  verifySql?: string;
  orderMatters?: boolean;
  floatTolerance?: number;
  schemaTables?: string[];
  oracleNote?: string;
  // Python Lib (NumPy/pandas) 패키지 로드 지정
  needsPackages?: ('numpy' | 'pandas')[];
  // HTML DOM 채점용
  htmlChecks?: HtmlCheckRule[];
  // Java 구조·로직 채점용
  javaChecks?: JavaCheckRule[];
}

export interface QuestVariant {
  titleSuffix: string;
  story: string;
  goal: string;
  providedData: string;
  expectedOutput: string;
  starterCode: string;
  solutionCode: string;
  grading: QuestGradingSpec;
}

export interface BossProfile {
  id:
    | 'golem_slate'
    | 'sphinx_string'
    | 'mimic_scale'
    | 'gargoyle_data'
    | 'clock_loop'
    | 'dragon_guild';
  name: string;
  title: string;
  maxHp: number;
  introLine: string;
  defeatLine: string;
  dropItemIds: string[];
}

export interface QuestDefinition {
  id: string; // e.g., '1-1'
  version: string;
  subject: SubjectId;
  stage: StageNumber;
  sectionId: string;
  sectionTitle: string;
  orderInStage: number;
  type: QuestType;
  bossTier: BossTier;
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
  hints: [HintStep, HintStep, HintStep, HintStep];
  sourceRef: string;
  verified: boolean;
  baseXp: number;
  baseCoins: number;
  variant: QuestVariant;
}

export interface QuestProgress {
  questId: string;
  status: QuestStatus;
  draftCode: string;
  maxHintLevel: number; // 0..4
  manualReviewFlag: boolean;
  attempts: number;
  wrongSubmissions: number;
  firstClearedAt: string | null;
  lastSubmittedAt: string | null;
  updatedAt: string;
}

export interface RewardLedgerEntry {
  rewardKey: string;
  xpDelta: number;
  coinDelta: number;
  grantedAt: string;
}

export interface SubmissionRecord {
  id: string;
  questId: string;
  isVariant: boolean;
  passed: boolean;
  hintLevelUsed: number;
  code: string;
  feedback: string;
  createdAt: string;
}

export interface AppSettings {
  soundEnabled: boolean;
  soundVolume: number; // 0..1
  reducedMotion: boolean;
  fontSize: 'sm' | 'md' | 'lg';
  theme: 'guild_dark' | 'parchment_light';
}

export interface GameState {
  adventurerName: string;
  xp: number;
  coins: number;
  chests: ChestInventory;
  equipped: EquippedLoadout;
  ownedItems: string[];
  questProgress: Record<string, QuestProgress>;
  rewardLedger: Record<string, RewardLedgerEntry>;
  submissions: SubmissionRecord[];
  settings: AppSettings;
  updatedAt: string;
}

export interface ExecutionResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  errorType?: string;
  errorMessage?: string;
  friendlyHint?: string;
  durationMs: number;
  timedOut?: boolean;
  stopped?: boolean;
  testResults?: {
    passed: boolean;
    description: string;
    actual?: string;
    expected?: string;
  }[];
  allTestsPassed?: boolean;
  sqlColumns?: string[];
  sqlRows?: (string | number | null)[][];
  sqlRowCount?: number;
  htmlPreview?: string;
}
