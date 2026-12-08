import { compileGrid, PixelRect } from './pixelEngine';

/**
 * 룬길드 v2.0 — 메이플스토리 × 가디언 테일즈 × 크루세이더 퀘스트 × 중년기사 김봉식
 * 정통 2등신 SD 치비 픽셀 스프라이트 (68 × 58 논리 그리드)
 *
 * Codex 교차검증 합의 스펙:
 * 1. 비율: 머리 18px(폭 20px) : 몸통 10px(폭 12~13px) : 다리 7px — 얼굴과 표정이 가장 먼저 시선을 사로잡는 매력적 SD 비율!
 * 2. 외곽선: 내부는 부드러운 무외곽선 3~4톤 휴시프팅, 전체 실루엣 바깥만 pixelEngine의 자동 1px 컬러 아웃라인(Sel-Out) 적용!
 * 3. 개성: 4종 외형 프리셋마다 앞머리·정수리·옆머리·눈썹·입매를 완전히 다르게 설계!
 * 4. 포즈: 3/4 우측 시선 + 뒷발(y=46)·앞발(y=48) 2px 단차 전진 스탠스 + 컴팩트한 팔과 대각선 영웅 무기 파지!
 */

export type AppearancePresetId = 'silver_crimson' | 'obsidian_gold' | 'chestnut_azure' | 'snow_violet';

export interface AppearancePreset {
  id: AppearancePresetId;
  name: string;
  hairHi: string;
  hairMid: string;
  hairSh: string;
  hairDeep: string;
  eyeTop: string;
  eyeMain: string;
  eyeHi: string;
}

export const APPEARANCE_PRESETS: Record<AppearancePresetId, AppearancePreset> = {
  silver_crimson: {
    id: 'silver_crimson',
    name: '은발 · 적안 (시그니처)',
    hairHi: '#f5f8ff',   // 따뜻한 아이보리빛 밝은 은발
    hairMid: '#cfd8eb',
    hairSh: '#8f9db8',   // 차가운 블루-슬레이트 그림자 (Hue-Shift)
    hairDeep: '#5b6685',
    eyeTop: '#3d0e1a',
    eyeMain: '#e63950',
    eyeHi: '#ff9ea8',
  },
  obsidian_gold: {
    id: 'obsidian_gold',
    name: '흑발 · 금안',
    hairHi: '#6b7594',
    hairMid: '#3c435c',
    hairSh: '#25293d',   // 딥 인디고 그림자 (Hue-Shift)
    hairDeep: '#171929',
    eyeTop: '#3d240a',
    eyeMain: '#f5be3d',
    eyeHi: '#fff3a8',
  },
  chestnut_azure: {
    id: 'chestnut_azure',
    name: '갈발 · 청안',
    hairHi: '#d49a68',   // 따뜻한 허니 하이라이트
    hairMid: '#9e6840',
    hairSh: '#6b402d',   // 붉은 플럼-브라운 그림자
    hairDeep: '#452620',
    eyeTop: '#132d59',
    eyeMain: '#3fa2ff',
    eyeHi: '#b3e6ff',
  },
  snow_violet: {
    id: 'snow_violet',
    name: '백발 · 자안',
    hairHi: '#ffffff',
    hairMid: '#e3e8fa',
    hairSh: '#adb5db',   // 라벤더-블루 그림자
    hairDeep: '#767ea8',
    eyeTop: '#34165e',
    eyeMain: '#a668f5',
    eyeHi: '#e3c7ff',
  },
};

// ============================================================================
// 1) 4종 완전 개별 헤어·표정 SD 치비 헤드 (20×19 -> offset 24, 13 => x: 24..43, y: 13..31)
//    - 좌상단 단일 광원(H 하이라이트 1~2군데 집중)
//    - 좌안 x=31..32, 우안 x=37..38, y=24..26 (3/4 우측 시선!)
// ============================================================================
const HEAD_GRIDS: Record<AppearancePresetId, string[]> = {
  // 1) 은발 · 적안 — 역동적 뾰족 주인공 헤어 + 상단 바보털(아호게) + 양눈 대칭 + 정중앙 미소!
  silver_crimson: [
    '........hh..........', // y=13
    '......hHHhhh........', // y=14
    '....hHHHhhhhhh......', // y=15
    '...hHHhhhhhhhhhm....', // y=16
    '..hhhhhhhhhhhhhhm...', // y=17
    '.mhhhhhhhhhhhhhhmm..', // y=18
    '.mhhmhhhhmhhhhmmmd..', // y=19
    '.mmhmhhmhhmhhhmSmd..', // y=20
    '.dmmhSSShSSShhSSmd..', // y=21
    '..dmhSSmmSSmmSSSm...', // y=22 대칭 늠름한 눈썹
    '..dmSSSEESSSEESSs...', // y=23 ★ 좌우 완벽 대칭 눈 상단!
    '..ddSSSWeSSSWeSSs...', // y=24 ★ 눈 중앙
    '...dSSSreSSSreSSs...', // y=25 ★ 눈 하단
    '....SSpSSSSSSSpSs...', // y=26 살짝 볼 홍조
    '....SSSSSSuuSSSSs...', // y=27 ★ 양눈 정중앙(col 10..11) 미소!
    '.....SSSSSSSSSSs....', // y=28
    '......sssssssss.....', // y=29
    '........ssss........', // y=30
  ],

  // 2) 흑발 · 금안 — 시크한 비대칭 사선 앞머리 + 과묵한 눈매 + 정중앙 입!
  obsidian_gold: [
    '....................',
    '.....hhhhhhm........',
    '...hHHhhhhhhmm......',
    '..hHHhhhhhhhhmm.....',
    '.mhhhhhhhhhhhhmm....',
    'mhhhhhhhhhhhhhhmm...',
    '.mhhhhhhhhhhmmmmmd..',
    '.mmhhhhmhhmhhhmmmd..',
    '.dmmhhhSShhSShhSmd..',
    '..dmhhSmmSSmmSSSm...',
    '..dmhSSEESSSEESSs...',
    '..ddhSSWeSSSWeSSs...',
    '...d.SSeeSSSeeSSs...',
    '.....SSSSSSSSSSSs...',
    '.....SSSSSuuSSSSs...', // ★ 정중앙(col 10..11) 다문 입!
    '......SSSSSSSSSs....',
    '.......ssssssss.....',
    '........ssss........',
  ],

  // 3) 갈발 · 청안 — 폭신한 웨이브 옆머리 + 초롱초롱한 눈 + 정중앙 밝은 미소!
  chestnut_azure: [
    '....................',
    '.....hHHhhhh........',
    '...hHHHhhhhhhm......',
    '..hHHhhhhhhhhhm.....',
    '.mhhhhhhhhhhhhhm....',
    '.mhhhhhhhhhhhhhhm...',
    'mhhhhhhhhhhhhhhhmm..',
    'mmhhmhhmhhhmmhhmmd..',
    '.mmhSShhSShhSShSmd..',
    '.dmmSSSSSSSSSSSSm...',
    '..dmSSSEESSSEESSs...',
    '..dmSSSWeSSSWeSSs...',
    '..dmSSSreSSSreSSs...',
    '...mSSpSSSSSSSpSs...',
    '...dSSSSSSuuSSSSs...', // ★ 정중앙(col 10..11) 밝은 미소!
    '.....SSSSSSSSSSs....',
    '......sssssssss.....',
    '........ssss........',
  ],

  // 4) 백발 · 자안 — 우아한 롱 사이드 헤어 + 신비로운 눈빛 + 정중앙 잔잔한 입!
  snow_violet: [
    '....................',
    '.....hHHhhhh........',
    '...hHHHhhhhhhm......',
    '..hHHhhhhhhhhhm.....',
    '.mhhhhhhhhhhhhhm....',
    '.mhhhhhhhhhhhhhhm...',
    '.mhhhhhhhhhhhhhhmm..',
    '.mmhhmhhhhhmhhhmmd..',
    '.mmhSSShhhSSShhSmd..',
    '.mmhSSmmSSmmSShSm...',
    '.mmhSSSEESSSEEShm...',
    '.mmhSSSWeSSSWeShm...',
    '.dmhSSSreSSSreShd...',
    '.dmhSSpSSSSSSpShd...',
    '..mhSSSSSSuuSSShd...', // ★ 정중앙(col 10..11) 온화한 입!
    '..mmhSSSSSSSSShd....',
    '..dmm.sssssss.md....',
    '...dd...ssss..d.....',
  ],
};

// ============================================================================
// 2) 안정적 착지감의 3/4 SD 치비 다리 & 부츠
//    - 뒷발(y=47)과 앞발(y=48)에 자연스러운 1px 깊이 단차 -> 붕 떠 보이지 않고 탄탄한 스탠스!
//    - offset (27, 40) => x: 27..39, y: 40..48
// ============================================================================
const BASE_LEGS_GRID = [
  '..ppppppppp..', // y=40
  '..pppp.pppp..', // y=41
  '.dppp...pppd.', // y=42
  '.kKKk...kKKk.', // y=43
  '.bBBd...bBBd.', // y=44
  '.bBBd...bBBd.', // y=45
  '.bBBBd..bBBBd', // y=46 뒷발 발등
  '..dddd..bBBBd', // y=47 ★ 뒷발 안정 착지(y=47)!
  '.........dddd', // y=48 ★ 앞발 착지(y=48, 1px 자연 3/4 깊이!)
];

// 오른손 파지 오버레이 (컴팩트하게 몸통 바로 앞 x=40..42, y=36..38!)
const GRIP_HAND_GRID = [
  'SSs',
  'SSd',
  '.dd',
];

export function buildBaseHead(preset: AppearancePreset): PixelRect[] {
  const rows = HEAD_GRIDS[preset.id] || HEAD_GRIDS.silver_crimson;
  return compileGrid(
    rows,
    {
      H: preset.hairHi,
      h: preset.hairMid,
      m: preset.hairSh,
      d: preset.hairDeep,
      S: '#ffe5cc', // 따뜻한 피치-크림 피부 (Hue-Shift)
      s: '#e3a896', // 핑크-코랄 피부 그림자 (탁한 회색 배제!)
      p: '#f79ea0', // 생기 있는 볼터치
      u: '#c47264', // 자연스러운 입색
      E: preset.eyeTop,
      W: '#ffffff',
      e: preset.eyeMain,
      r: preset.eyeHi,
    },
    24,
    13
  );
}

export function buildGripHand(outfitId: string): PixelRect[] {
  const goldGauntlet = outfitId === 'outfit_gold_armor' || outfitId === 'outfit_celestial_archmage';
  const leatherGlove = outfitId === 'outfit_ranger' || outfitId === 'outfit_dragon_cloak' || outfitId === 'outfit_cloak';

  const pal = goldGauntlet
    ? { S: '#fff3ad', s: '#e0a832', d: '#946218' }
    : leatherGlove
      ? { S: '#8f6246', s: '#613e2a', d: '#3d2418' }
      : { S: '#ffe5cc', s: '#e3a896', d: '#b87669' };

  return compileGrid(GRIP_HAND_GRID, pal, 41, 36);
}

// ============================================================================
// 3) 컴팩트 3/4 SD 치비 의상 9종 (폭 12~13px < 머리 폭 20px! 진정한 SD 비율!)
//    - 좌상단 광원 통일(1=밝은 좌측, 2=메인, 3=차가운 우측 그림자)
// ============================================================================
// 자연스럽게 아래로 처지며 밑단이 비대칭으로 펄럭이는 SD 망토: offset (18, 32) => x: 18..30, y: 32..46
const CAPE_LONG_GRID = [
  '.........1111',
  '........11222',
  '.......112223',
  '......1122333',
  '.....11223223',
  '....112232233',
  '...112322233.',
  '...12232233..',
  '..12232233...',
  '.12233233....',
  '.2233333.....',
  '2233.33......',
  '33....3......',
];

// 짧은 여행자/순찰대 망토: offset (21, 32)
const CAPE_SHORT_GRID = [
  '......1111',
  '.....11222',
  '....112233',
  '...1123223',
  '..1223223.',
  '.2233333..',
  '.33..33...',
];

// 천공 아크메이지 전설 성광 날개 (등에서 우아하게 솟는 깃털 날개): offset (15, 25)
const ANGEL_WINGS_GRID = [
  '...111......................111...',
  '.1112111..................1112111.',
  '112211111................111112211',
  '.233211111..............111112332.',
  '..3322111................1112233..',
  '...3211....................1123...',
  '....32......................23....',
];

// (A) 튜닉/망토/순찰대 — 소매 끝(3)과 밝은 양손(s)을 확실히 분리해 맨손 포즈도 또렷!
const TORSO_ADVENTURER_GRID = [
  '...111cccc111....', // y=31 목 스카프/깃
  '..1122cCCc222....', // y=32 둥근 3/4 어깨
  '.212222cc22221...', // y=33 가슴
  '.22322cCCc22321..', // y=34 왼팔 & 오른팔 팔꿈치
  '.3s3222cc2223.3s.', // y=35 ★ 양손(s)이 소매 끝(3)에서 또렷하게 분리!
  '....ggggGGggg..ss', // y=36 벨트 + 오른손(x=41..42)
  '...32222GG2233...', // y=37 버클
  '...32222222233...', // y=38 튜닉 밑단
  '...3332222333....', // y=39
];

// (B) 연구원 화이트 롱 가운 — offset (26, 31)
const TORSO_LABCOAT_GRID = [
  '...111cccc111....',
  '..1112cCCc212....',
  '.21122cccc2211...',
  '.22212cCCcg2221..',
  '.3s2122cc2G23.3s.',
  '...2221cc1222..ss',
  '...2221cc12233...',
  '..32221..12233...',
  '..3322....2233...',
];

// (C) 마법사/사제/아카이브 롱 로브 — offset (26, 31)
const TORSO_ROBE_GRID = [
  '..111cccccc111...',
  '..1122cCCc2222...',
  '.212222cc22221...',
  '.223222cc222321..',
  '.3s3222cc2223.3s.',
  '...gggggGGggg..ss',
  '..32222cc22223...',
  '..33222cc22233...',
  '.332222cc222233..',
  '.33ggggGGgggg33..',
  '..333333333333...',
];

// (D) 황금 성기사 / 천공 아크메이지 중갑 — offset (26, 31)
const TORSO_ARMOR_GRID = [
  '..1111cccc1111...',
  '.11212cCCc21221..',
  '.232222cc222332..',
  '.33322cCCc223221.',
  '.3g3222cc2223.3g.',
  '...gggggGGggg..gg',
  '..2233gGGg3322...',
  '..322322223223...',
  '..33223..32233...',
];

export function buildBackCloakSprite(outfitId: string): PixelRect[] {
  if (outfitId === 'outfit_tunic' || outfitId === 'outfit_labcoat') {
    return [];
  }
  if (outfitId === 'outfit_cloak' || outfitId === 'outfit_ranger') {
    const pal =
      outfitId === 'outfit_cloak'
        ? { '1': '#76cc8e', '2': '#459160', '3': '#265c43' }
        : { '1': '#b37a52', '2': '#805034', '3': '#4d2d22' };
    return compileGrid(CAPE_SHORT_GRID, pal, 20, 32);
  }

  const capePalettes: Record<string, Record<string, string>> = {
    outfit_robe: { '1': '#6394eb', '2': '#395fb0', '3': '#213673' },
    outfit_nebula_robe: { '1': '#a978f5', '2': '#6f42bf', '3': '#3f207d' },
    outfit_gold_armor: { '1': '#f04654', '2': '#bf2234', '3': '#781024' },
    outfit_dragon_cloak: { '1': '#c73653', '2': '#8c1b36', '3': '#520c22' },
    outfit_celestial_archmage: { '1': '#6ea0ff', '2': '#3d66cc', '3': '#213a85' },
  };
  const pal = capePalettes[outfitId] || capePalettes.outfit_gold_armor;
  const cape = compileGrid(CAPE_LONG_GRID, pal, 17, 32);

  if (outfitId === 'outfit_celestial_archmage') {
    const wings = compileGrid(
      ANGEL_WINGS_GRID,
      { '1': '#ffffff', '2': '#bdeaff', '3': '#f5ce66' },
      17,
      24
    );
    return [...wings, ...cape];
  }

  return cape;
}

export function buildOutfitAndLegs(outfitId: string): PixelRect[] {
  type OutfitSpec = {
    grid: string[];
    pal: Record<string, string>;
    legs: { p: string; k: string; K: string; b: string; B: string; d: string };
  };

  const specs: Record<string, OutfitSpec> = {
    outfit_tunic: {
      grid: TORSO_ADVENTURER_GRID,
      pal: { '1': '#9fb0cf', '2': '#6a7ba1', '3': '#445070', c: '#ebd6b0', C: '#fff6de', g: '#7d5034', G: '#f5c756', s: '#ffe5cc' },
      legs: { p: '#444e69', k: '#616e8c', K: '#8b99ba', b: '#784d32', B: '#a8704a', d: '#45281c' },
    },
    outfit_cloak: {
      grid: TORSO_ADVENTURER_GRID,
      pal: { '1': '#88d49c', '2': '#4d9968', '3': '#2c6348', c: '#ebd094', C: '#fff3cc', g: '#694028', G: '#f0bd4d', s: '#8f6246' },
      legs: { p: '#3d4a46', k: '#566962', K: '#799188', b: '#6e472f', B: '#9c6846', d: '#3d2318' },
    },
    outfit_ranger: {
      grid: TORSO_ADVENTURER_GRID,
      pal: { '1': '#cf9466', '2': '#96613e', '3': '#5e3826', c: '#5cb882', C: '#a8f5c7', g: '#452a1e', G: '#e3ecfa', s: '#613e2a' },
      legs: { p: '#40342f', k: '#615048', K: '#877266', b: '#593926', B: '#8a5c3d', d: '#301c14' },
    },
    outfit_robe: {
      grid: TORSO_ROBE_GRID,
      pal: { '1': '#78abfa', '2': '#426ec9', '3': '#264187', c: '#f5c754', C: '#fff5b8', g: '#d9a438', G: '#80ebff', s: '#ffe5cc' },
      legs: { p: '#263e7a', k: '#3d5ea8', K: '#668be0', b: '#4260a8', B: '#7398eb', d: '#1c2a52' },
    },
    outfit_labcoat: {
      grid: TORSO_LABCOAT_GRID,
      pal: { '1': '#ffffff', '2': '#e3eaf7', '3': '#a9b7d4', c: '#333d57', C: '#58678c', g: '#38cc8c', G: '#94f7cb', s: '#ffe5cc' },
      legs: { p: '#30394f', k: '#475470', K: '#6d7da1', b: '#3e4961', B: '#667596', d: '#212738' },
    },
    outfit_nebula_robe: {
      grid: TORSO_ROBE_GRID,
      pal: { '1': '#bd94ff', '2': '#7d4fd1', '3': '#4a298c', c: '#f7d068', C: '#ffffff', g: '#633ba8', G: '#e3c7ff', s: '#ffe5cc' },
      legs: { p: '#391f6b', k: '#5b36a1', K: '#8e66d9', b: '#633fa6', B: '#9a73e6', d: '#26124d' },
    },
    outfit_gold_armor: {
      grid: TORSO_ARMOR_GRID,
      pal: { '1': '#fff7c2', '2': '#f5c247', '3': '#b87c1e', c: '#eb384a', C: '#ffb0b8', g: '#c72638', G: '#ffeb78' },
      legs: { p: '#825718', k: '#f5c247', K: '#fff7c2', b: '#c98f24', B: '#ffeb8c', d: '#694212' },
    },
    outfit_dragon_cloak: {
      grid: TORSO_ROBE_GRID,
      pal: { '1': '#e85470', '2': '#ab2744', '3': '#691228', c: '#fad46b', C: '#fff7c7', g: '#471a29', G: '#ffd95e', s: '#613e2a' },
      legs: { p: '#451624', k: '#73263d', K: '#a33c59', b: '#631f34', B: '#993652', d: '#2e0b16' },
    },
    outfit_celestial_archmage: {
      grid: TORSO_ARMOR_GRID,
      pal: { '1': '#ffffff', '2': '#e0edff', '3': '#8faae0', c: '#66d4ff', C: '#ffffff', g: '#f0be4a', G: '#fff7b5' },
      legs: { p: '#6e8cc7', k: '#e0edff', K: '#ffffff', b: '#c79e3e', B: '#fff3ad', d: '#6b511b' },
    },
  };

  const spec = specs[outfitId] || specs.outfit_tunic;
  const legs = compileGrid(BASE_LEGS_GRID, spec.legs, 27, 40);
  const torso = compileGrid(spec.grid, spec.pal, 26, 31);
  return [...legs, ...torso];
}

// ============================================================================
// 4) 머리 장식 9종 — 큰 20px SD 머리에 딱 맞게 안착! (눈 x=31..32, 37..38 / y=23..25 절대 오픈!)
// ============================================================================
export function buildHeadgearSprite(headgearId: string | null): PixelRect[] {
  if (!headgearId) return [];

  switch (headgearId) {
    case 'head_hood':
      // 숲길 후드 — 앞쪽 밝은 가죽 테두리(t) + 포근하게 머리를 감싸는 레인저 후드
      return compileGrid(
        [
          '.....111111111111.....',
          '...1111222222222111...',
          '..112222222222222tt1..',
          '.122233222222222tt22..',
          '1223333tttttttttt322..',
          '22333.............33..',
          '2333...............3..',
          '.33...................',
        ],
        { '1': '#7fd197', '2': '#4a9464', '3': '#2a5e40', t: '#e3be7d' },
        22,
        12
      );

    case 'head_beret':
      return compileGrid(
        [
          '.........33.........',
          '....111111111111....',
          '..111111222222211...',
          '.11222222222222221..',
          '.122222222222gG222..',
          '..33333333333gg333..',
        ],
        { '1': '#eb6572', '2': '#bd3b4a', '3': '#7d2030', g: '#e8b643', G: '#fff3a8' },
        24,
        10
      );

    case 'head_goggles':
      return compileGrid(
        [
          '..gggg....gggg..',
          '.gGbbBg..gGbbBg.',
          'dgBWBBgddgBWBBgd',
          'dgBBBBgddgBBBBgd',
          '.gggggg..gggggg.',
        ],
        { d: '#4d3020', g: '#cf9632', G: '#ffeb8a', b: '#3b86bd', B: '#87ebff', W: '#ffffff' },
        26,
        17
      );

    case 'head_flower_crown':
      return compileGrid(
        [
          '...rR....yY....pP...',
          '..rWRr..yWYy..pWPp..',
          '.ggrrggggyyggggppgg.',
          'ggGGggggGGggggGGgggg',
        ],
        { g: '#3d9154', G: '#76d487', r: '#e6495c', R: '#ff9ca8', y: '#ebb634', Y: '#fff38f', p: '#de6ec9', P: '#ffc7f5', W: '#ffffff' },
        24,
        12
      );

    case 'head_wizard_hat':
      return compileGrid(
        [
          '...........1111......',
          '..........111221.....',
          '.........1122223.....',
          '........11222233.....',
          '.......122222233.....',
          '......1222222233.....',
          '.....12222222233.....',
          '....ggggggGGggggg....',
          '.111122222GG22222111.',
          '122222222222222222221',
          '.3333333333333333333.',
        ],
        { '1': '#7094eb', '2': '#405eb5', '3': '#233673', g: '#ebb844', G: '#fff5ad' },
        23,
        6
      );

    case 'head_moon_circlet':
      return compileGrid(
        [
          '..W..........W..',
          '..ss...vv...ss..',
          '.ssSs.vVWv.sSss.',
          '..ssssvVVvssss..',
          '....sssVVsss....',
        ],
        { W: '#ffffff', S: '#f0f5ff', s: '#b5c4de', v: '#8045db', V: '#d9b8ff' },
        26,
        13
      );

    case 'head_guild_crown':
      return compileGrid(
        [
          '.......11.......',
          '......1221......',
          '.1....1221....1.',
          '.12.v.1221.v.21.',
          '.22vvv2222vvv22.',
          '.222vv2222vv222.',
          '.32r22bBBb22e23.',
          '..333333333333..',
        ],
        { '1': '#fff7b3', '2': '#f5bf3d', '3': '#b87d1a', v: '#ad2239', r: '#ff4d66', b: '#47abff', B: '#bdf0ff', e: '#4ce89b' },
        26,
        8
      );

    case 'head_valkyrie_helm':
      // ★ 중년기사 김봉식 시그니처 기사 투구 — 볼·턱 하단 좌우 두께를 1px 슬림화해 머리에 꼭 맞게 피팅!
      return compileGrid(
        [
          '...pPPp...................',
          '.ppPPWWpp.................',
          'pPPWWpppppp.11111111......',
          'pPPpp...ppp1111122211.....',
          '.pp.....ppg11222222211....',
          '.........11122222222211...',
          '........112222222222221...',
          '........122222gggg222221..',
          '........122222gGGg222221..',
          '........2222222222222222..',
          '........2223333333333332..',
          '.........23............2..',
          '.........23............2..', // y=23 ★ 눈 완전 오픈 + 볼 두께 슬림!
          '.........23............2..',
          '.........23............2..',
          '.........233..........32..',
          '..........3333333333333...', // 둥글게 감싸는 슬림 턱 보호대!
          '...........33333333333....',
        ],
        {
          '1': '#f5f8ff',
          '2': '#cad6eb',
          '3': '#8293b3',
          g: '#ebb838',
          G: '#fff5ad',
          p: '#3f8ee8',
          P: '#94d6ff',
          W: '#ebf8ff',
        },
        18,
        11
      );

    case 'head_dragon_halo':
      // 고대 용의 천관 — 금관 본체를 도톰하고 찬란하게, 양옆 날개는 부드러운 금백색으로 조화!
      return compileGrid(
        [
          'w................w',
          'ww.....1111.....ww',
          'wW11..12CC21..11Ww',
          '.w12212CWWC21221w.',
          '..122222CC222221..',
          '...322222222223...',
          '....3333333333....',
        ],
        { w: '#fff2bd', W: '#ffffff', '1': '#fff7b3', '2': '#ffd43b', '3': '#cc7a14', C: '#75ebff' },
        25,
        5
      );

    default:
      return [];
  }
}

// ============================================================================
// 5) 직업별 무기 · 손 소품 16종
//    - Codex 합의대로 검·완드·깃펜·쌍검·낫·미늘창을 역동적인 대각선(/) 또는 영웅 포즈로 배치!
//    - 모든 무기 손잡이가 오른손 파지점 (40..42, 36..38)을 자연스럽게 통과하며 얼굴(x<=42, y=18..29)과 여유 확보!
// ============================================================================
export function buildHandPropSprite(handPropId: string | null): PixelRect[] {
  if (!handPropId) return [];

  switch (handPropId) {
    case 'hand_wood_wand':
      // 대각선(/) 나뭇가지 완드 + 새싹!
      return compileGrid(
        [
          '........gGG.',
          '.......gGgg.',
          '......12.g..',
          '.....12.....',
          '....123.....',
          '...123......',
          '..12........',
          '.12.........',
          '12..........',
          '23..........',
        ],
        { '1': '#c79263', '2': '#8f5f3a', '3': '#593620', g: '#4bb565', G: '#a3f7b3' },
        41,
        29
      );

    case 'hand_grimoire':
      return compileGrid(
        [
          '.g1111111g.',
          '112222222pp',
          '122gGGg22pp',
          '12gGWWGg2pp',
          '122gGGg22pp',
          '122222222pp',
          '133333333pp',
          '.g3333333g.',
          '....rr.....',
        ],
        { '1': '#b87648', '2': '#8a522c', '3': '#54301a', g: '#ebb844', G: '#fff29e', W: '#ffffff', p: '#f7eedb', r: '#de3b4c' },
        42,
        32
      );

    case 'hand_quill':
      return compileGrid(
        [
          '.......1111',
          '......11121',
          '.....111221',
          '....111222.',
          '...11223...',
          '..11223....',
          '..12g3.....',
          '.gG........',
          '.b.........',
          'bB.........',
        ],
        { '1': '#ffffff', '2': '#dce6f5', '3': '#a4b5cf', g: '#dba639', G: '#fff29e', b: '#3890e0', B: '#8ce3ff' },
        41,
        29
      );

    case 'hand_staff':
      // 살짝 비스듬히 앞으로 기운 별빛 지팡이!
      return compileGrid(
        [
          '........bBBb..',
          '.......bBWWBb.',
          '......bBWWWWBb',
          '......bBBBBBBb',
          '.......gbbbbg.',
          '.......gGGGGg.',
          '.......12.....',
          '......12......',
          '......12......',
          '.....12.......',
          '.....12.......',
          '....12........',
          '....12........',
          '...12.........',
          '...12.........',
          '..12..........',
          '..12..........',
          '.12...........',
          '.12...........',
          '.gG...........',
        ],
        { '1': '#b8804f', '2': '#704728', g: '#dba639', G: '#fff29e', b: '#337acc', B: '#8ce3ff', W: '#ffffff' },
        40,
        21
      );

    case 'hand_tablet':
      // 데이터 태블릿 — 상단 상태바 + 스타일러스 펜 돌출 + 선명한 3색 차트!
      return compileGrid(
        [
          '.........pp..', // 우상단 스타일러스 펜 꽂힘!
          '.111111111p1.',
          '12bbbbbbbb221', // 파란 앱 헤더 바
          '12dddddddd221',
          '12ddgddyd2221',
          '12ddgcdyd2221',
          '12dgcdgyd2221',
          '12dddddddd221',
          '12222WW222221',
          '.11111111111.',
        ],
        { '1': '#7691b8', '2': '#2b3b54', b: '#3b73bd', d: '#101c2e', g: '#5ef2aa', c: '#70d6ff', y: '#ffe366', W: '#baf2ff', p: '#ffd954' },
        41,
        30
      );

    case 'hand_sql_orb':
      return compileGrid(
        [
          '....vVVVv....',
          '...vVVWWVv...',
          '..vVVWWWWVv..',
          '.gVVVVVVVVVg.',
          '.gVVVvvvVVVg.',
          '..vvvvvvvvv..',
          '...gGGGGGg...',
          '.....gGg.....',
          '....123......',
          '....123......',
          '...123.......',
          '...123.......',
          '..123........',
          '..123........',
          '..gG.........',
        ],
        { v: '#6c3bc7', V: '#c094ff', W: '#ffffff', g: '#dba639', G: '#fff29e', '1': '#8c68b0', '2': '#593c7a', '3': '#36204f' },
        40,
        25
      );

    // ── 유니크 (직업별 5종 — 역동적 대각선 & 정교한 검신 구조!) ──
    case 'hand_flame_greatsword':
      // [검사] 홍련 화염 대검 — 우상단으로 호쾌하게 치켜든 대각선 화염 대검! (얼굴과 5px 이상 여유!)
      return compileGrid(
        [
          '................W..', // y=15 날카로운 검끝!
          '...............WYW.',
          '..............rOYOr',
          '.............dOYOd.',
          '............drOWOrd',
          '...........drOYOrd.',
          '..........drOWOrd..',
          '.........drOYOrd...',
          '........drOWOrd....',
          '.......drOYOrd.....',
          '......drOWOrd......',
          '.....drOYOrd.......',
          '....ddrOrdd........',
          '...gGddddd.........', // 황금 대각 크로스가드!
          '..gGGGrRGg.........',
          '...ggGGggG.........',
          '..hH..gG..g........', // 손잡이 (x=41..43, y=35..38)
          '.hH................',
          'gG.................',
        ],
        {
          W: '#ffffff',
          Y: '#ffed6e',
          O: '#ff8524',
          r: '#de2b2b',
          R: '#ff6b7d',
          d: '#6e1924',
          g: '#b87a14',
          G: '#ffea75',
          h: '#4a1f1a',
          H: '#873d30',
        },
        41,
        20
      );

    case 'hand_frost_scepter':
      // [마법사] 빙결 수정 지팡이 — 우상단으로 기울인 만년설 얼음 왕홀!
      return compileGrid(
        [
          '...........W....',
          '..........WCW...',
          '.........WCWCW..',
          '........ICWMWCI.',
          '.......I.CWWWC.I',
          '........ICCCCcI.',
          '........sSSSSs..',
          '........12......',
          '.......12.......',
          '.......12.......',
          '......12........',
          '......12........',
          '.....12.........',
          '.....12.........',
          '....12..........',
          '....12..........',
          '...12...........',
          '...12...........',
          '..12............',
          '..12............',
          '.sS.............',
        ],
        {
          W: '#ffffff',
          M: '#dbfaff',
          C: '#94edff',
          c: '#4bc0f7',
          I: '#2570ba',
          s: '#9eb6d9',
          S: '#eff7ff',
          '1': '#8ec7f2',
          '2': '#3e6fa3',
        },
        40,
        20
      );

    case 'hand_wind_bow':
      // [궁수] 질풍 장궁 — 정통 D자 우측 조준 리커브 롱보우 + 선명한 질풍 화살 1발!
      return compileGrid(
        [
          'sGG..........',
          's.11GG.......',
          's...112......',
          's.....112....',
          's......112...',
          's.......112..',
          's.......112..',
          's........112a',
          'ffaaaaaaa112A',
          's........112a',
          's.......112..',
          's.......112..',
          's......112...',
          's.....112....',
          's...112......',
          's.11GG.......',
          'sGG..........',
        ],
        {
          '1': '#4eab70',
          '2': '#2b6e44',
          G: '#a8ffcb',
          s: '#dbf2e6',
          f: '#7ef5b5',
          a: '#4ce89b',
          A: '#ffffff',
        },
        42,
        29
      );

    case 'hand_shadow_daggers':
      // [암살자] 심연의 그림자 쌍검 — 두 단검 사이에 3px 빈 공간을 확보해 각 단검이 '독립된 컬러 아웃라인'을 갖도록 분리!
      return compileGrid(
        [
          '...........PW..', // 우측 단검 #2 (3px 이상 독립 간격!)
          '..........PWW..',
          '.........PWWp..',
          '..PW.....PWpd..', // 좌측 오른손 단검 #1
          '.PWW....PWWpd..',
          '.PWWp...PWpd...',
          '.PWpd...Pppd...',
          '.PWWp..ggggg...',
          '.PWpd....h.....',
          '.Pppd....h.....',
          'ggggg....g.....',
          '..h............',
          '..h............',
          '..g............',
        ],
        {
          W: '#f7ebff',
          P: '#c485ff',
          p: '#803ee0',
          d: '#2c1252',
          g: '#e8c45e',
          h: '#332645',
        },
        41,
        27
      );

    case 'hand_gold_scales':
      // [성기사] 황금 천칭 스태프 — 오른손(x=41..42, y=37)에서 우상단으로 뻗은 사선 지팡이 + 수평 황금 저울!
      return compileGrid(
        [
          '..........W......',
          '.........gGg.....',
          '....GGGGGGGGGGGGG',
          '....g.....G.....g',
          '....g.....G.....g',
          '....GGG...G...GGG',
          '.....g....G....g.',
          '.........gGg.....',
          '........12.......',
          '........12.......',
          '.......12........',
          '......12.........',
          '......12.........',
          '.....12..........',
          '....12...........',
          '...12............',
          '..12.............',
          '.12..............',
          '12...............',
          'gG...............',
        ],
        { W: '#ffffff', G: '#ffea75', g: '#c98e20', '1': '#f7cf5e', '2': '#a8741b' },
        40,
        21
      );

    // ── 전설 (직업별 5종 — 압도적 영웅 실루엣 + 대각선 역동 포즈!) ──
    case 'hand_genesis_blade':
      // [검사] 창세의 룬 대검 — 우상단으로 찬란하게 치켜든 대각선 성광 룬 대검!
      return compileGrid(
        [
          '.................W..', // y=17
          '................WCW.',
          '...............DBWBD',
          '..............DBCWCd',
          '.............DBCYCBd', // 황금 룬 #1
          '............DBCWCBD.',
          '...........DBCWCBD..',
          '..........DBCYCBD...', // 황금 룬 #2
          '.........DBCWCBD....',
          '........DBCWCBD.....',
          '.......DBCYCBD......', // 황금 룬 #3
          '......DBCWCBD.......',
          '.....DDDDDDD........',
          '....gGGGGGGg........', // 날개형 황금 가드!
          '...GGgGWWGgGG.......',
          '....ggGGGGggG.......',
          '...hH..gG..G........', // 손잡이 (x=41..44, y=35..38)
          '..hH................',
          '.hH.................',
          'gG..................',
        ],
        {
          W: '#ffffff',
          C: '#9ef0ff',
          B: '#409ef5',
          D: '#1d4f94',
          d: '#1d4f94',
          Y: '#ffea66',
          G: '#ffdb54',
          g: '#b87c19',
          h: '#253c69',
          H: '#4a72bd',
        },
        41,
        19
      );

    case 'hand_astral_codex':
      return compileGrid(
        [
          '.....Y.....',
          '...c.Y.c...',
          '..cYYWYYc..',
          '...c.Y.c...',
          '.....Y.....',
          '...........',
          'gGGG...GGGg',
          'gWWPg.gPWWg',
          'gWccPgGPccg',
          'gWWPgGgPWWg',
          'bBBbgGgBBBb',
          '.bbbGGGbbb.',
        ],
        {
          Y: '#ffe666',
          W: '#ffffff',
          c: '#8ce6ff',
          G: '#f7c94c',
          g: '#b8821d',
          P: '#e3efff',
          B: '#4c7de0',
          b: '#223c7d',
        },
        43,
        24
      );

    case 'hand_starlight_bow':
      return compileGrid(
        [
          'sGGG.........',
          's.GWGG.......',
          's...GWGG.....',
          's.....gBB....',
          's......gBB...',
          's.......gBB..',
          's.......gBB..',
          's........gBBW',
          'yyWWWWWWWgBBY',
          's........gBBW',
          's.......gBB..',
          's.......gBB..',
          's......gBB...',
          's.....gBB....',
          's...GWGG.....',
          's.GWGG.......',
          'sGGG.........',
        ],
        {
          G: '#ffdb54',
          g: '#b87c19',
          W: '#ffffff',
          B: '#66c7ff',
          s: '#eaf5ff',
          y: '#ffea66',
          Y: '#fff7ba',
        },
        42,
        29
      );

    case 'hand_crimson_scythe':
      // [암살자] 적월의 사신 낫 — 살짝 앞으로 기운 긴 자루 + 우측으로 크게 휘어진 진홍 초승달 대낫!
      return compileGrid(
        [
          '.......RRRRRRRRR....',
          '.....dRRRPPPPPRRR...',
          '....dRPPWWWWWWRPPPR.',
          '.....gG........WWPPR',
          '.....12.........WPPR',
          '.....12..........PPR',
          '.....12...........RR',
          '....12.............R',
          '....12..............',
          '....12..............',
          '...12...............',
          '...12...............',
          '...12...............',
          '..12................',
          '..12................',
          '..12................',
          '.12.................',
          '.12.................',
          '.12.................',
          '12..................',
          'gG..................',
        ],
        {
          d: '#6b0a1a',
          R: '#c91834',
          P: '#ff546b',
          W: '#ffedf0',
          g: '#c98e20',
          G: '#ffea75',
          '1': '#615978',
          '2': '#2b263b',
        },
        41,
        19
      );

    case 'hand_thunder_halberd':
      // [성기사] 뇌전의 천둥 미늘창 — 우상단으로 비스듬히 세운 창끝 + 황금 번개 초승달 도끼날!
      return compileGrid(
        [
          '.........W.....',
          '........sWs....',
          '.......dSWsd...',
          '.......gGGg....',
          '......g.12.gGY.',
          '.....gg.12.GGYY',
          '.......12.GGYYW',
          '......12..GGYY.',
          '......12..gGY..',
          '.....12........',
          '.....12........',
          '....12.........',
          '....12.........',
          '...12..........',
          '...12..........',
          '..12...........',
          '..12...........',
          '.12............',
          '.12............',
          '12.............',
          'gG.............',
        ],
        {
          W: '#ffffff',
          S: '#dceeff',
          s: '#8cb0d9',
          d: '#465e80',
          Y: '#ffea4d',
          G: '#e8ac28',
          g: '#946212',
          '1': '#9eb0cc',
          '2': '#4a5770',
        },
        41,
        19
      );

    default:
      return [];
  }
}

// ============================================================================
// 6) 김봉식 × 메이플 감성의 아기자기한 펫 6종 (통합 1px 컬러 아웃라인 적용!)
//    - 영웅 왼쪽(x=5..19, y=35..48)에 배치
// ============================================================================
export function buildCompanionSprite(companionId: string | null): PixelRect[] {
  if (!companionId) return [];

  switch (companionId) {
    case 'pet_slime':
      return compileGrid(
        [
          '...111111...',
          '.111WWWW111.',
          '111WW2222111',
          '122222222221',
          '12E222222E21',
          '12p22uu22p21',
          '322222222223',
          '.3333333333.',
        ],
        { '1': '#94f7be', '2': '#4cd185', '3': '#278a51', W: '#ffffff', E: '#142e1f', u: '#1f663d', p: '#ff9ca8' },
        5,
        40
      );

    case 'pet_cat':
      return compileGrid(
        [
          '.21....12...',
          '.1p1221p1...',
          '.11122111...',
          '111111111..1',
          '11E111E11.12',
          '1111p1111.11',
          '.3333333.11.',
          '.113331111..',
          '.11333111...',
          '..22..22....',
        ],
        { '1': '#f5b55e', '2': '#c47123', '3': '#fff3d9', p: '#ff8a9c', E: '#241812' },
        5,
        38
      );

    case 'pet_owl':
      return compileGrid(
        [
          '.1.....1.',
          '.1222221.',
          '123323321',
          '133EYYE31',
          '133EEEE31',
          '1333b3331',
          '1232b2321',
          '.2333332.',
          '..b...b..',
        ],
        { '1': '#593724', '2': '#9c6e4e', '3': '#faf0dc', Y: '#ffd94d', E: '#1c1410', b: '#f59c2f' },
        6,
        39
      );

    case 'pet_robot':
      return compileGrid(
        [
          '....YY....',
          '....11....',
          '.11111111.',
          'g12dddd21g',
          'g12GddG21g',
          '.12dddd21.',
          '.12222221.',
          '..333333..',
          '..33..33..',
        ],
        { Y: '#ffe45e', '1': '#a4bad9', '2': '#687d9e', '3': '#3f4e69', d: '#182130', G: '#66ffbd', g: '#e8b643' },
        6,
        39
      );

    case 'pet_star_fox':
      return compileGrid(
        [
          '......1..1..',
          '.....1p11p1.',
          'gg...111111.',
          'GG1..1E111E1',
          '111..1E111E1',
          '1111.11111p1',
          '.1112222221.',
          '..11111111..',
          '...22..22...',
        ],
        { '1': '#ffffff', '2': '#b8c7e0', g: '#f0b835', G: '#fff299', E: '#241c38', p: '#ff8da0' },
        5,
        39
      );

    case 'pet_baby_dragon':
      return compileGrid(
        [
          '......g..g...',
          '.....11111...',
          '....1111111..',
          '....111E1111.',
          '.GG3111E1111f',
          'gGg31111111.F',
          '.g3211yyy11..',
          '..2211yyy1...',
          '.22111yyy....',
          '2..222222....',
          '....2..2.....',
        ],
        {
          '1': '#eb3b49',
          '2': '#b01c29',
          '3': '#690d16',
          y: '#ffe378',
          g: '#e6a828',
          G: '#fff099',
          E: '#1f1014',
          f: '#ff8524',
          F: '#fff373',
        },
        4,
        35
      );

    default:
      return [];
  }
}
