import React, { useId } from 'react';
import { EquippedLoadout, ItemRarity } from '../types/rpg';
import { ITEM_MAP, RARITY_META } from '../data/items';
import { AppearancePresetId } from './pixelSprites';

/**
 * 룬길드 v3.2 — 100% 상용급 픽셀-락(Pixel-Lock) PNG 레이어 합성 엔진 (192 × 168)
 *
 * 핵심 밀착 기법:
 * 1. 전 에셋 16비트 픽셀 굵기 통일 (캐릭터·펫·머리장식 36px·무기 44px·배경 192px)
 * 2. 4종 물리 파지 시스템:
 *    - 한손 무기(one_hand): 오른손 주먹 앞면 샌드위치 파지
 *    - 쌍검(dual_wield): 왼손·오른손에 단검 1자루씩 양손 분리 파지
 *    - 양손 활(two_hand_bow): 왼손은 활시위·화살 꼬리 당김 + 오른손은 활대 밀어 잡는 정통 양손 궁수 자세
 *    - 양손 대검·장병기·지팡이(two_hand_close): 왼팔이 몸통 앞으로 뻗어 하단 자루 파지 + 오른손 상단 자루 파지 (팔 3개 현상 0%)
 * 3. 모자·투구·후드 착용 시 삐져나오는 상단 머리카락 자동 클리핑(<clipPath>)으로 완벽한 착용 일체감!
 */
export const PIXEL_SPEC = {
  sceneWidth: 192,
  sceneHeight: 168,
};

const PNG_OUTFITS = new Set([
  'outfit_tunic',
  'outfit_cloak',
  'outfit_ranger',
  'outfit_robe',
  'outfit_labcoat',
  'outfit_nebula_robe',
  'outfit_gold_armor',
  'outfit_dragon_cloak',
  'outfit_celestial_archmage',
  'outfit_crimson_cloak',
  'outfit_shadow_ranger',
  'outfit_emerald_robe',
  'outfit_frost_coat',
  'outfit_crimson_knight',
  'outfit_eclipse_archmage',
  'outfit_navy_tunic',
  'outfit_sand_cloak',
  'outfit_solar_emperor',
]);

const PNG_HEADGEARS = new Set([
  'head_hood',
  'head_beret',
  'head_goggles',
  'head_flower_crown',
  'head_wizard_hat',
  'head_moon_circlet',
  'head_guild_crown',
  'head_valkyrie_helm',
  'head_dragon_halo',
  'head_straw_hat',
  'head_bandana',
  'head_cat_ears',
  'head_knight_visor',
  'head_samurai_kabuto',
  'head_phoenix_tiara',
  'head_navy_beret',
  'head_green_bandana',
  'head_seraph_crown',
]);

const PNG_PETS = new Set([
  'pet_slime',
  'pet_cat',
  'pet_owl',
  'pet_robot',
  'pet_star_fox',
  'pet_baby_dragon',
  'pet_chick',
  'pet_mushroom',
  'pet_corgi',
  'pet_penguin',
  'pet_ghost',
  'pet_unicorn',
  'pet_blue_slime',
  'pet_brown_mushroom',
  'pet_ember_fox',
  'pet_celestial_unicorn',
]);

// 16종 동료 펫 생김새별 전용 아이들 모션·그림자·고도 설정
const PET_MOTION_CONFIG: Record<
  string,
  { animClass: string; shadowClass: string; y: number }
> = {
  pet_slime: { animClass: 'anim-pet-slime', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_blue_slime: { animClass: 'anim-pet-slime-aqua', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_chick: { animClass: 'anim-pet-chick', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_mushroom: { animClass: 'anim-pet-mushroom', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_brown_mushroom: {
    animClass: 'anim-pet-mushroom-acorn',
    shadowClass: 'anim-pet-shadow-bounce',
    y: 90,
  },
  pet_cat: { animClass: 'anim-pet-cat', shadowClass: '', y: 90 },
  pet_corgi: { animClass: 'anim-pet-corgi', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_penguin: { animClass: 'anim-pet-penguin', shadowClass: 'anim-pet-shadow-waddle', y: 90 },
  pet_owl: { animClass: 'anim-pet-owl', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_robot: { animClass: 'anim-pet-robot', shadowClass: 'anim-pet-shadow-float', y: 86 },
  pet_ghost: { animClass: 'anim-pet-ghost', shadowClass: 'anim-pet-shadow-float', y: 76 },
  pet_ember_fox: { animClass: 'anim-pet-fox', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_star_fox: { animClass: 'anim-pet-fox-star', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_unicorn: { animClass: 'anim-pet-prance', shadowClass: 'anim-pet-shadow-bounce', y: 90 },
  pet_baby_dragon: { animClass: 'anim-pet-dragon', shadowClass: 'anim-pet-shadow-float', y: 74 },
  pet_celestial_unicorn: {
    animClass: 'anim-pet-pegasus',
    shadowClass: 'anim-pet-shadow-float',
    y: 75,
  },
};

const PNG_BACKGROUNDS = new Set([
  'bg_forest_camp',
  'bg_mist_harbor',
  'bg_library',
  'bg_data_lab',
  'bg_observatory',
  'bg_celestial_sanctum',
  'bg_autumn_camp',
  'bg_sakura_harbor',
  'bg_crimson_library',
  'bg_crystal_observatory',
  'bg_dawn_camp',
  'bg_sunny_harbor',
  'bg_eclipse_sanctum',
]);

// 15종 상용급 PNG 머리장식 -> AAA 영웅 두상(cx=99, headTop=43, forehead=58, eyeY=82)에 깊숙이 밀착 피팅
// hairClip: 모자/투구 위로 삐져나오는 뾰족 머리카락을 자연스럽게 정리하는 클리핑 모드
type HairClipMode = 'none' | 'crown_top' | 'crown_center' | 'hood_mask' | 'full_helm';

const HEADGEAR_PNG_LAYOUT: Record<
  string,
  { x: number; y: number; size: number; hairClip: HairClipMode }
> = {
  head_hood: { x: 64, y: 36, size: 70, hairClip: 'hood_mask' },
  head_beret: { x: 70, y: 31, size: 54, hairClip: 'crown_top' },
  head_goggles: { x: 76, y: 45, size: 48, hairClip: 'none' },
  head_flower_crown: { x: 73, y: 38, size: 52, hairClip: 'none' },
  head_wizard_hat: { x: 64, y: 20, size: 70, hairClip: 'crown_top' },
  head_moon_circlet: { x: 74, y: 44, size: 50, hairClip: 'none' },
  head_guild_crown: { x: 75, y: 29, size: 48, hairClip: 'crown_center' },
  head_valkyrie_helm: { x: 62, y: 36, size: 72, hairClip: 'full_helm' },
  head_dragon_halo: { x: 71, y: 17, size: 56, hairClip: 'none' },
  head_straw_hat: { x: 64, y: 25, size: 70, hairClip: 'crown_top' },
  head_bandana: { x: 68, y: 36, size: 64, hairClip: 'crown_top' },
  head_cat_ears: { x: 72, y: 32, size: 54, hairClip: 'none' },
  head_knight_visor: { x: 65, y: 31, size: 68, hairClip: 'full_helm' },
  head_samurai_kabuto: { x: 63, y: 26, size: 72, hairClip: 'full_helm' },
  head_phoenix_tiara: { x: 71, y: 28, size: 56, hairClip: 'crown_center' },
  head_navy_beret: { x: 70, y: 31, size: 54, hairClip: 'crown_top' },
  head_green_bandana: { x: 68, y: 36, size: 64, hairClip: 'crown_top' },
  head_seraph_crown: { x: 62, y: 36, size: 72, hairClip: 'full_helm' },
};

// 16종 상용급 PNG 무기 4종 물리 파지 레이아웃
// - one_hand: 오른손 단독 파지 (handOver=true면 오른손 주먹 앞면 오버레이)
// - dual_wield: 왼손 단검 + 오른손 단검 양손 분리 파지
// - two_hand_bow: 왼손 활시위·화살 꼬리 당김 + 오른손 활대 밀어 파지
// - two_hand_close: 왼팔을 몸통 앞으로 모은 outfits_2h 포즈 + 양손 주먹(왼손 하단·오른손 상단) 동시 파지
export type WeaponGripMode = 'one_hand' | 'dual_wield' | 'two_hand_bow' | 'two_hand_close';

export const PNG_WEAPON_LAYOUT: Record<
  string,
  {
    x: number;
    y: number;
    size: number;
    grip: WeaponGripMode;
    handOver: boolean;
    spriteOverride?: string;
    leftWeapon?: { sprite: string; x: number; y: number; size: number };
  }
> = {
  // 한손 무기 10종 (오른손 단독 파지)
  hand_wood_wand: { x: 109, y: 58, size: 62, grip: 'one_hand', handOver: true },
  hand_grimoire: { x: 114, y: 78, size: 44, grip: 'one_hand', handOver: false },
  hand_quill: { x: 112, y: 57, size: 60, grip: 'one_hand', handOver: true },
  hand_tablet: { x: 115, y: 74, size: 48, grip: 'one_hand', handOver: false },
  hand_astral_codex: { x: 113, y: 62, size: 60, grip: 'one_hand', handOver: false },
  hand_iron_shortsword: { x: 111, y: 61, size: 60, grip: 'one_hand', handOver: true },
  hand_lantern: { x: 113, y: 66, size: 56, grip: 'one_hand', handOver: true },
  hand_emerald_wand: { x: 109, y: 58, size: 62, grip: 'one_hand', handOver: true },
  hand_arcane_orb: { x: 116, y: 66, size: 52, grip: 'one_hand', handOver: false },
  hand_phoenix_fan: { x: 110, y: 64, size: 60, grip: 'one_hand', handOver: true },
  hand_copper_sword: { x: 111, y: 61, size: 60, grip: 'one_hand', handOver: true },
  hand_maple_wand: { x: 109, y: 58, size: 62, grip: 'one_hand', handOver: true },

  // 쌍검 1종 (왼손·오른손 1자루씩 양손 분리 파지!)
  hand_shadow_daggers: {
    x: 106,
    y: 67,
    size: 60,
    grip: 'dual_wield',
    handOver: true,
    spriteOverride: 'hand_shadow_dagger_right',
    leftWeapon: {
      sprite: 'hand_shadow_dagger_left',
      x: 45,
      y: 80,
      size: 60,
    },
  },

  // 양손 활 2종 (팽팽히 당긴 '<' 시위 + 왼손 화살 꼬리 당김 + 오른손 활대 파지!)
  hand_wind_bow: {
    x: 76,
    y: 76,
    size: 70,
    grip: 'two_hand_bow',
    handOver: true,
    spriteOverride: 'hand_wind_bow_2h',
  },
  hand_starlight_bow: {
    x: 76,
    y: 76,
    size: 70,
    grip: 'two_hand_bow',
    handOver: true,
    spriteOverride: 'hand_starlight_bow_2h',
  },

  // 양손 대검 2종 (전용 연장 그립 + 슬림 양손 파지!)
  hand_flame_greatsword: {
    x: 98,
    y: 49,
    size: 80,
    grip: 'two_hand_close',
    handOver: true,
    spriteOverride: 'hand_flame_greatsword_2h',
  },
  hand_genesis_blade: {
    x: 98,
    y: 49,
    size: 80,
    grip: 'two_hand_close',
    handOver: true,
    spriteOverride: 'hand_genesis_blade_2h',
  },

  // 양손 장병기·긴 지팡이 6종 (슬림 양손 파지!)
  hand_staff: { x: 96, y: 50, size: 82, grip: 'two_hand_close', handOver: true },
  hand_sql_orb: { x: 96, y: 50, size: 82, grip: 'two_hand_close', handOver: true },
  hand_frost_scepter: { x: 96, y: 50, size: 82, grip: 'two_hand_close', handOver: true },
  hand_gold_scales: { x: 96, y: 50, size: 82, grip: 'two_hand_close', handOver: true },
  hand_crimson_scythe: {
    x: 105,
    y: 51,
    size: 80,
    grip: 'two_hand_close',
    handOver: true,
    spriteOverride: 'hand_crimson_scythe_2h',
  },
  hand_thunder_halberd: { x: 96, y: 49, size: 84, grip: 'two_hand_close', handOver: true },
  hand_bronze_spear: { x: 98, y: 50, size: 80, grip: 'two_hand_close', handOver: true },
  hand_runic_katana: { x: 100, y: 52, size: 78, grip: 'two_hand_close', handOver: true },
  hand_glacier_greataxe: { x: 98, y: 49, size: 82, grip: 'two_hand_close', handOver: true },
  hand_jade_katana: { x: 100, y: 52, size: 78, grip: 'two_hand_close', handOver: true },
};

interface PixelAvatarProps {
  loadout: EquippedLoadout;
  scale?: number;
  animate?: boolean;
  showBackground?: boolean;
  className?: string;
}

const Px: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  fill: string;
  opacity?: number;
  className?: string;
}> = ({ x, y, w = 1, h = 1, fill, opacity, className }) => (
  <rect x={x} y={y} width={w} height={h} fill={fill} opacity={opacity} className={className} />
);

function getHighestEquippedRarity(loadout: EquippedLoadout): ItemRarity {
  const ids = [
    loadout.outfit,
    loadout.headgear,
    loadout.handProp,
    loadout.companion,
    loadout.background,
    loadout.effect,
  ].filter(Boolean) as string[];
  let best: ItemRarity = 'common';
  for (const id of ids) {
    const item = ITEM_MAP[id];
    if (item && RARITY_META[item.rarity].order > RARITY_META[best].order) {
      best = item.rarity;
    }
  }
  return best;
}

function resolveRarityFloorPalette(handPropId: string | null, rarity: ItemRarity) {
  switch (handPropId) {
    case 'hand_flame_greatsword':
    case 'hand_phoenix_fan':
      return { outer: '#ff5c1a', mid: '#ffae33' };
    case 'hand_frost_scepter':
    case 'hand_glacier_greataxe':
    case 'hand_arcane_orb':
      return { outer: '#2e90e8', mid: '#8ce4ff' };
    case 'hand_wind_bow':
    case 'hand_emerald_wand':
    case 'hand_jade_katana':
      return { outer: '#2cb872', mid: '#7ef5b5' };
    case 'hand_shadow_daggers':
    case 'hand_runic_katana':
      return { outer: '#7b3ed6', mid: '#c69eff' };
    case 'hand_gold_scales':
    case 'hand_starlight_bow':
    case 'hand_thunder_halberd':
      return { outer: '#e6a024', mid: '#ffe866' };
    case 'hand_genesis_blade':
    case 'hand_astral_codex':
      return { outer: '#3b94f0', mid: '#8ce4ff' };
    case 'hand_crimson_scythe':
      return { outer: '#d92139', mid: '#ff7082' };
  }
  if (rarity === 'legendary') return { outer: '#ff9633', mid: '#ffe466' };
  if (rarity === 'unique') return { outer: '#e0a22b', mid: '#ffe678' };
  if (rarity === 'epic') return { outer: '#8c5ce0', mid: '#caa8ff' };
  return { outer: '#5998d6', mid: '#99d2ff' };
}

function renderGroundShadowAndAura(
  highestRarity: ItemRarity,
  handPropId: string | null,
  effectId: string | null,
  hasCompanion: boolean,
  petShadowClass: string,
  animate: boolean
) {
  const isLegendary =
    highestRarity === 'legendary' || effectId === 'fx_prism_wings' || effectId === 'fx_eclipse_halo';
  const isUnique =
    highestRarity === 'unique' || effectId === 'fx_gold_aura' || effectId === 'fx_flame_ring';
  const isEpic =
    highestRarity === 'epic' || effectId === 'fx_violet_seal' || effectId === 'fx_frost_mist';
  const pal = resolveRarityFloorPalette(handPropId, highestRarity);

  return (
    <g id="layer-ground">
      <ellipse cx={99} cy={149} rx={28} ry={6} fill="#080a10" opacity={0.55} />
      {hasCompanion && (
        <ellipse
          cx={37}
          cy={148}
          rx={19}
          ry={4.5}
          fill="#080a10"
          opacity={0.45}
          className={animate && petShadowClass ? petShadowClass : ''}
        />
      )}

      {(isLegendary || isUnique || isEpic) && (
        <g className={animate ? 'anim-aura-pulse' : ''}>
          <ellipse
            cx={99}
            cy={150}
            rx={38}
            ry={6.5}
            fill={pal.outer}
            opacity={isLegendary ? 0.48 : isUnique ? 0.36 : 0.25}
          />
          <ellipse
            cx={99}
            cy={150}
            rx={24}
            ry={3}
            fill={pal.mid}
            opacity={isLegendary ? 0.78 : 0.52}
          />
        </g>
      )}
    </g>
  );
}

/**
 * 캐릭터 뒤쪽(배경 위 · 캐릭터 아래)에 펼쳐지는 16비트 픽셀 이펙트 레이어
 * (프리즘 천사 날개, 황금 성광 빛기둥, 보라 룬 결계 링 등)
 */
function renderEffectBack(effectId: string | null, animate: boolean, uid: string) {
  if (!effectId) return null;
  const pulse = animate ? 'anim-aura-pulse' : '';
  const floatCls = animate ? 'anim-float-fast' : '';

  switch (effectId) {
    case 'fx_violet_seal':
      return (
        <g className={pulse}>
          {/* 발밑 확장 보라 마법진 */}
          <ellipse cx={99} cy={149} rx={46} ry={9} fill="none" stroke="#a876f5" strokeWidth={2.5} opacity={0.85} />
          <ellipse cx={99} cy={149} rx={36} ry={6.5} fill="#7d4ad9" opacity={0.3} />
          {/* 뒤쪽 부유 룬 다이아몬드 */}
          <Px x={44} y={84} w={4} h={10} fill="#b78ef2" opacity={0.8} />
          <Px x={41} y={87} w={10} h={4} fill="#e0c7ff" opacity={0.9} />
          <Px x={148} y={80} w={4} h={10} fill="#b78ef2" opacity={0.8} />
          <Px x={145} y={83} w={10} h={4} fill="#e0c7ff" opacity={0.9} />
        </g>
      );
    case 'fx_gold_aura':
      return (
        <g className={pulse}>
          <defs>
            <linearGradient id={`gold-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe478" stopOpacity={0} />
              <stop offset="45%" stopColor="#ffcf4d" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#fff2a6" stopOpacity={0.42} />
            </linearGradient>
          </defs>
          {/* 상단이 하늘로 부드럽게 퍼지는 황금 성광 빛기둥 */}
          <rect x={68} y={24} width={10} height={124} fill={`url(#gold-beam-${uid})`} />
          <rect x={82} y={12} width={34} height={136} fill={`url(#gold-beam-${uid})`} />
          <rect x={120} y={24} width={10} height={124} fill={`url(#gold-beam-${uid})`} />
          <ellipse cx={99} cy={149} rx={48} ry={9} fill="#f2b830" opacity={0.36} />
          <ellipse cx={99} cy={149} rx={34} ry={5.5} fill="#fff2a6" opacity={0.68} />
        </g>
      );
    case 'fx_prism_wings':
      return (
        <g className={floatCls}>
          <defs>
            <linearGradient id={`prism-wing-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#9ee8ff" />
              <stop offset="70%" stopColor="#ffe985" />
              <stop offset="100%" stopColor="#ff9ec4" />
            </linearGradient>
          </defs>
          {/* 등 뒤 성광 후광 링 */}
          <ellipse cx={99} cy={96} rx={42} ry={38} fill="none" stroke="#fff2b8" strokeWidth={2} opacity={0.4} />
          {/* 왼쪽 깃털 천사 날개 */}
          <path
            d="M 88 94 C 74 72, 48 54, 30 58 C 40 68, 46 72, 34 76 C 46 82, 52 86, 42 92 C 54 96, 62 98, 52 106 C 66 108, 78 106, 88 102 Z"
            fill={`url(#prism-wing-${uid})`}
            stroke="#362c5e"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <path
            d="M 84 95 C 72 78, 54 66, 42 66 C 52 76, 58 84, 52 94 C 64 96, 74 98, 84 99 Z"
            fill="#ffffff"
            opacity={0.65}
          />
          {/* 오른쪽 깃털 천사 날개 */}
          <path
            d="M 110 94 C 124 72, 150 54, 168 58 C 158 68, 152 72, 164 76 C 152 82, 146 86, 156 92 C 144 96, 136 98, 146 106 C 132 108, 120 106, 110 102 Z"
            fill={`url(#prism-wing-${uid})`}
            stroke="#362c5e"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <path
            d="M 114 95 C 126 78, 144 66, 156 66 C 146 76, 140 84, 146 94 C 134 96, 124 98, 114 99 Z"
            fill="#ffffff"
            opacity={0.65}
          />
        </g>
      );
    case 'fx_frost_mist':
      return (
        <g className={pulse}>
          <ellipse cx={99} cy={149} rx={46} ry={8.5} fill="none" stroke="#8ce4ff" strokeWidth={2.5} opacity={0.85} />
          <ellipse cx={99} cy={149} rx={34} ry={6} fill="#3ea8e8" opacity={0.3} />
          <Px x={42} y={76} w={3} h={11} fill="#a8f0ff" opacity={0.85} />
          <Px x={38} y={80} w={11} h={3} fill="#e6fbff" opacity={0.9} />
          <Px x={150} y={72} w={3} h={11} fill="#8ce4ff" opacity={0.85} />
          <Px x={146} y={76} w={11} h={3} fill="#ffffff" opacity={0.9} />
        </g>
      );
    case 'fx_flame_ring':
      return (
        <g className={pulse}>
          <ellipse cx={99} cy={96} rx={44} ry={40} fill="none" stroke="#ff5c1a" strokeWidth={3.5} opacity={0.65} />
          <ellipse cx={99} cy={96} rx={38} ry={34} fill="none" stroke="#ffd24d" strokeWidth={2} opacity={0.75} />
          <ellipse cx={99} cy={149} rx={46} ry={8.5} fill="#ff4d1a" opacity={0.35} />
          <ellipse cx={99} cy={149} rx={30} ry={5} fill="#ffcf4d" opacity={0.6} />
        </g>
      );
    case 'fx_eclipse_halo':
      return (
        <g className={floatCls}>
          <defs>
            <radialGradient id={`eclipse-sun-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#12081c" stopOpacity={0.95} />
              <stop offset="68%" stopColor="#2c0b38" stopOpacity={0.85} />
              <stop offset="86%" stopColor="#ff4d6a" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#ffe066" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={99} cy={88} r={46} fill={`url(#eclipse-sun-${uid})`} />
          <circle cx={99} cy={88} r={39} fill="none" stroke="#ff7a4d" strokeWidth={3} opacity={0.85} />
          <circle cx={99} cy={88} r={43} fill="none" stroke="#ffe478" strokeWidth={1.8} strokeDasharray="6 4" opacity={0.8} />
          <ellipse cx={99} cy={149} rx={50} ry={9.5} fill="#8a1c4a" opacity={0.42} />
          <ellipse cx={99} cy={149} rx={34} ry={5.5} fill="#ff8f66" opacity={0.65} />
        </g>
      );
    default:
      return null;
  }
}

/**
 * 유니크·전설 무기 전용 속성 스파크 입자 오버레이
 */
function renderWeaponSparkles(handPropId: string | null, animate: boolean) {
  if (!handPropId) return null;
  const spark = animate ? 'anim-sparkle' : '';
  switch (handPropId) {
    case 'hand_flame_greatsword':
    case 'hand_phoenix_fan':
      return (
        <g className={spark}>
          <Px x={162} y={40} w={3} h={3} fill="#ff6e26" />
          <Px x={174} y={54} w={3} h={3} fill="#ffd94d" />
          <Px x={148} y={34} w={2} h={2} fill="#fff2a6" />
        </g>
      );
    case 'hand_frost_scepter':
    case 'hand_glacier_greataxe':
    case 'hand_arcane_orb':
      return (
        <g className={spark}>
          <Px x={162} y={38} w={2} h={6} fill="#a8f0ff" />
          <Px x={160} y={40} w={6} h={2} fill="#ffffff" />
          <Px x={174} y={62} w={3} h={3} fill="#70d8ff" />
        </g>
      );
    case 'hand_runic_katana':
      return (
        <g className={spark}>
          <Px x={160} y={46} w={3} h={7} fill="#c49eff" />
          <Px x={158} y={48} w={7} h={3} fill="#ffffff" />
          <Px x={172} y={64} w={3} h={3} fill="#9c5cf5" />
        </g>
      );
    case 'hand_jade_katana':
      return (
        <g className={spark}>
          <Px x={160} y={46} w={3} h={7} fill="#7ef5b5" />
          <Px x={158} y={48} w={7} h={3} fill="#ffffff" />
          <Px x={172} y={64} w={3} h={3} fill="#3ee0a8" />
        </g>
      );
    case 'hand_genesis_blade':
      return (
        <g className={spark}>
          <Px x={164} y={38} w={3} h={9} fill="#8ce4ff" />
          <Px x={161} y={41} w={9} h={3} fill="#ffffff" />
          <Px x={148} y={32} w={3} h={3} fill="#ffe866" />
          <Px x={176} y={58} w={3} h={3} fill="#5cb8ff" />
        </g>
      );
    case 'hand_thunder_halberd':
      return (
        <g className={spark}>
          <Px x={168} y={36} w={3} h={6} fill="#ffe866" />
          <Px x={165} y={42} w={6} h={3} fill="#fff7cc" />
          <Px x={176} y={64} w={3} h={3} fill="#ffae33" />
        </g>
      );
    case 'hand_crimson_scythe':
      return (
        <g className={spark}>
          <Px x={174} y={46} w={3} h={3} fill="#ff4d6a" />
          <Px x={158} y={36} w={3} h={3} fill="#ff99aa" />
          <Px x={180} y={70} w={3} h={3} fill="#d92139" />
        </g>
      );
    case 'hand_starlight_bow':
    case 'hand_astral_codex':
      return (
        <g className={spark}>
          <Px x={154} y={56} w={3} h={7} fill="#ffe866" />
          <Px x={152} y={58} w={7} h={3} fill="#ffffff" />
          <Px x={168} y={86} w={3} h={3} fill="#8ce4ff" />
        </g>
      );
    default:
      return null;
  }
}

function renderEffectOverlay(effectId: string | null, animate: boolean) {
  if (!effectId) return null;
  const spark = animate ? 'anim-sparkle' : '';

  switch (effectId) {
    case 'fx_stars':
      return (
        <g className={spark}>
          {/* 선명한 16비트 픽셀 4각 별빛 */}
          <Px x={32} y={24} w={3} h={11} fill="#ffe48f" />
          <Px x={28} y={28} w={11} h={3} fill="#ffe48f" />
          <Px x={32} y={28} w={3} h={3} fill="#ffffff" />

          <Px x={160} y={18} w={3} h={11} fill="#ffd966" />
          <Px x={156} y={22} w={11} h={3} fill="#ffd966" />
          <Px x={160} y={22} w={3} h={3} fill="#ffffff" />

          <Px x={54} y={52} w={3} h={7} fill="#fff3b8" />
          <Px x={52} y={54} w={7} h={3} fill="#fff3b8" />

          <Px x={144} y={118} w={3} h={7} fill="#ffe48f" />
          <Px x={142} y={120} w={7} h={3} fill="#ffe48f" />
          <Px x={44} y={112} w={3} h={3} fill="#ffffff" />
        </g>
      );
    case 'fx_leaves':
      return (
        <g className={animate ? 'anim-leaf' : ''}>
          {/* 16비트 픽셀 단풍잎 5장 */}
          <Px x={24} y={26} w={6} h={4} fill="#e06b3c" />
          <Px x={26} y={24} w={4} h={2} fill="#ff9e5e" />
          <Px x={28} y={30} w={2} h={2} fill="#8c321c" />

          <Px x={154} y={22} w={6} h={4} fill="#ebaa3e" />
          <Px x={156} y={20} w={4} h={2} fill="#ffe07d" />
          <Px x={158} y={26} w={2} h={2} fill="#9c5e18" />

          <Px x={42} y={70} w={6} h={4} fill="#d64a38" />
          <Px x={44} y={68} w={3} h={2} fill="#ff8466" />

          <Px x={148} y={88} w={6} h={4} fill="#e68a3c" />
          <Px x={150} y={86} w={3} h={2} fill="#ffc278" />

          <Px x={68} y={136} w={5} h={3} fill="#ebaa3e" />
        </g>
      );
    case 'fx_sparkle':
      return (
        <g className={spark}>
          {/* 상승하는 푸른 마력 결정 + 십자 스파크 */}
          <Px x={34} y={36} w={3} h={9} fill="#6ecbff" />
          <Px x={31} y={39} w={9} h={3} fill="#6ecbff" />
          <Px x={34} y={39} w={3} h={3} fill="#ffffff" />

          <Px x={156} y={34} w={3} h={9} fill="#54b6ff" />
          <Px x={153} y={37} w={9} h={3} fill="#54b6ff" />
          <Px x={156} y={37} w={3} h={3} fill="#ffffff" />

          <Px x={50} y={96} w={4} h={4} fill="#8ce4ff" />
          <Px x={51} y={97} w={2} h={2} fill="#ffffff" />
          <Px x={144} y={108} w={4} h={4} fill="#6ecbff" />
          <Px x={145} y={109} w={2} h={2} fill="#ffffff" />
          <Px x={66} y={132} w={3} h={3} fill="#a8f0ff" />
          <Px x={132} y={130} w={3} h={3} fill="#ffffff" />
        </g>
      );
    case 'fx_violet_seal':
      return (
        <g className={spark}>
          <Px x={36} y={42} w={3} h={9} fill="#c49eff" />
          <Px x={33} y={45} w={9} h={3} fill="#c49eff" />
          <Px x={36} y={45} w={3} h={3} fill="#ffffff" />

          <Px x={154} y={44} w={3} h={9} fill="#a876f5" />
          <Px x={151} y={47} w={9} h={3} fill="#a876f5" />
          <Px x={154} y={47} w={3} h={3} fill="#ffffff" />

          <Px x={64} y={138} w={4} h={4} fill="#d6b8ff" />
          <Px x={130} y={138} w={4} h={4} fill="#d6b8ff" />
        </g>
      );
    case 'fx_gold_aura':
      return (
        <g className={spark}>
          {/* 황금 성광 불티와 상승 입자 */}
          <Px x={44} y={34} w={3} h={11} fill="#ffe466" />
          <Px x={40} y={38} w={11} h={3} fill="#ffe466" />
          <Px x={44} y={38} w={3} h={3} fill="#ffffff" />

          <Px x={148} y={26} w={3} h={11} fill="#ffd447" />
          <Px x={144} y={30} w={11} h={3} fill="#ffd447" />
          <Px x={148} y={30} w={3} h={3} fill="#ffffff" />

          <Px x={58} y={118} w={3} h={10} fill="#ffcf4d" opacity={0.85} />
          <Px x={138} y={112} w={3} h={12} fill="#ffe878" opacity={0.85} />
          <Px x={72} y={138} w={4} h={4} fill="#fff7cc" />
          <Px x={124} y={136} w={4} h={4} fill="#ffe466" />
        </g>
      );
    case 'fx_prism_wings':
      return (
        <g className={spark}>
          {/* 전설 프리즘 성광 궤도 별빛 */}
          <Px x={28} y={24} w={3} h={11} fill="#ff9ec4" />
          <Px x={24} y={28} w={11} h={3} fill="#ff9ec4" />
          <Px x={28} y={28} w={3} h={3} fill="#ffffff" />

          <Px x={98} y={8} w={3} h={11} fill="#ffe866" />
          <Px x={94} y={12} w={11} h={3} fill="#ffe866" />
          <Px x={98} y={12} w={3} h={3} fill="#ffffff" />

          <Px x={164} y={24} w={3} h={11} fill="#8ce4ff" />
          <Px x={160} y={28} w={11} h={3} fill="#8ce4ff" />
          <Px x={164} y={28} w={3} h={3} fill="#ffffff" />

          <Px x={46} y={126} w={4} h={4} fill="#c49eff" />
          <Px x={146} y={124} w={4} h={4} fill="#ffe866" />
        </g>
      );
    case 'fx_bubbles':
      return (
        <g className={animate ? 'anim-float-fast' : ''}>
          <circle cx={38} cy={46} r={5} fill="#8ce4ff" fillOpacity={0.28} stroke="#c8f5ff" strokeWidth={1.5} />
          <Px x={36} y={43} w={2} h={2} fill="#ffffff" />
          <circle cx={154} cy={34} r={6} fill="#9ceaff" fillOpacity={0.25} stroke="#d9f9ff" strokeWidth={1.5} />
          <Px x={151} y={31} w={2} h={2} fill="#ffffff" />
          <circle cx={52} cy={112} r={4} fill="#8ce4ff" fillOpacity={0.26} stroke="#b8f0ff" strokeWidth={1.2} />
          <circle cx={146} cy={104} r={4.5} fill="#a8f0ff" fillOpacity={0.26} stroke="#e0fbff" strokeWidth={1.2} />
        </g>
      );
    case 'fx_fireflies':
      return (
        <g className={spark}>
          <Px x={34} y={44} w={5} h={5} fill="#c8ff66" opacity={0.45} />
          <Px x={35} y={45} w={3} h={3} fill="#f2ff99" />
          <Px x={152} y={36} w={5} h={5} fill="#ffe466" opacity={0.45} />
          <Px x={153} y={37} w={3} h={3} fill="#ffffff" />
          <Px x={48} y={108} w={4} h={4} fill="#b8ff5c" opacity={0.55} />
          <Px x={144} y={118} w={5} h={5} fill="#d9ff70" opacity={0.5} />
          <Px x={145} y={119} w={3} h={3} fill="#ffffff" />
          <Px x={72} y={24} w={4} h={4} fill="#ffe878" opacity={0.6} />
        </g>
      );
    case 'fx_sakura':
      return (
        <g className={animate ? 'anim-leaf' : ''}>
          <Px x={26} y={28} w={6} h={4} fill="#ff9ec4" />
          <Px x={28} y={26} w={4} h={2} fill="#ffd6e8" />
          <Px x={154} y={22} w={6} h={4} fill="#ffb3d1" />
          <Px x={156} y={20} w={3} h={2} fill="#fff0f6" />
          <Px x={44} y={76} w={5} h={4} fill="#ff8ab8" />
          <Px x={146} y={92} w={6} h={4} fill="#ffa8cc" />
          <Px x={66} y={134} w={5} h={3} fill="#ffc2db" />
          <Px x={130} y={128} w={4} h={3} fill="#ff9ec4" />
        </g>
      );
    case 'fx_frost_mist':
      return (
        <g className={spark}>
          <Px x={34} y={32} w={3} h={9} fill="#8ce4ff" />
          <Px x={31} y={35} w={9} h={3} fill="#8ce4ff" />
          <Px x={34} y={35} w={3} h={3} fill="#ffffff" />
          <Px x={156} y={38} w={3} h={9} fill="#6ecbff" />
          <Px x={153} y={41} w={9} h={3} fill="#6ecbff" />
          <Px x={156} y={41} w={3} h={3} fill="#ffffff" />
          <Px x={58} y={132} w={4} h={4} fill="#c8f5ff" />
          <Px x={136} y={130} w={4} h={4} fill="#a8f0ff" />
        </g>
      );
    case 'fx_flame_ring':
      return (
        <g className={spark}>
          <Px x={38} y={40} w={4} h={7} fill="#ff5c1a" />
          <Px x={39} y={42} w={2} h={4} fill="#ffe066" />
          <Px x={150} y={36} w={4} h={7} fill="#ff4d1a" />
          <Px x={151} y={38} w={2} h={4} fill="#fff2a6" />
          <Px x={54} y={120} w={4} h={5} fill="#ff8433" />
          <Px x={140} y={116} w={4} h={5} fill="#ffae33" />
          <Px x={70} y={138} w={3} h={3} fill="#ffe466" />
          <Px x={126} y={136} w={3} h={3} fill="#ff6e26" />
        </g>
      );
    case 'fx_eclipse_halo':
      return (
        <g className={spark}>
          <Px x={28} y={24} w={3} h={11} fill="#ff6b8b" />
          <Px x={24} y={28} w={11} h={3} fill="#ff6b8b" />
          <Px x={28} y={28} w={3} h={3} fill="#ffffff" />
          <Px x={98} y={8} w={3} h={11} fill="#ffe466" />
          <Px x={94} y={12} w={11} h={3} fill="#ffe466" />
          <Px x={98} y={12} w={3} h={3} fill="#ffffff" />
          <Px x={162} y={26} w={3} h={11} fill="#c48cff" />
          <Px x={158} y={30} w={11} h={3} fill="#c48cff" />
          <Px x={162} y={30} w={3} h={3} fill="#ffffff" />
          <Px x={48} y={126} w={4} h={4} fill="#ff8f66" />
          <Px x={144} y={124} w={4} h={4} fill="#ffe466" />
        </g>
      );
    case 'fx_petals':
      return (
        <g className={animate ? 'anim-float-fast' : ''}>
          <Px x={34} y={36} w={4} h={4} fill="#ffffff" opacity={0.9} />
          <Px x={35} y={40} w={2} h={3} fill="#d8e4f0" opacity={0.8} />
          <Px x={152} y={28} w={4} h={4} fill="#ffffff" opacity={0.9} />
          <Px x={153} y={32} w={2} h={3} fill="#d8e4f0" opacity={0.8} />
          <Px x={48} y={96} w={3} h={3} fill="#f2f7ff" opacity={0.85} />
          <Px x={144} y={110} w={3} h={3} fill="#ffffff" opacity={0.85} />
        </g>
      );
    case 'fx_dust_motes':
      return (
        <g className={spark}>
          <Px x={40} y={30} w={3} h={3} fill="#fff2b8" opacity={0.85} />
          <Px x={148} y={42} w={3} h={3} fill="#ffe48f" opacity={0.85} />
          <Px x={60} y={76} w={2} h={2} fill="#ffffff" opacity={0.8} />
          <Px x={138} y={88} w={2} h={2} fill="#fff2b8" opacity={0.8} />
          <Px x={46} y={124} w={3} h={3} fill="#ffe48f" opacity={0.75} />
          <Px x={154} y={118} w={2} h={2} fill="#ffffff" opacity={0.75} />
        </g>
      );
    default:
      return null;
  }
}

function renderPetParticles(petId: string | null, animate: boolean) {
  if (!petId) return null;
  const spark = animate ? 'anim-sparkle' : '';
  const ember = animate ? 'anim-pet-ember' : '';
  const float = animate ? 'anim-float-fast' : '';

  switch (petId) {
    case 'pet_slime':
      return (
        <g className={float}>
          <Px x={13} y={100} w={2} h={2} fill="#98f5a8" opacity={0.85} />
          <Px x={57} y={105} w={2} h={2} fill="#d8ffdf" opacity={0.8} />
        </g>
      );
    case 'pet_blue_slime':
      return (
        <g className={float}>
          <Px x={12} y={99} w={2} h={3} fill="#7ce8ff" opacity={0.9} />
          <Px x={58} y={104} w={2} h={2} fill="#d6f8ff" opacity={0.85} />
        </g>
      );
    case 'pet_mushroom':
    case 'pet_brown_mushroom':
      return (
        <g className={spark}>
          <Px x={14} y={95} w={2} h={2} fill={petId === 'pet_mushroom' ? '#ffd580' : '#d6b47c'} opacity={0.85} />
          <Px x={58} y={102} w={2} h={2} fill="#fff5cc" opacity={0.8} />
        </g>
      );
    case 'pet_robot':
      return (
        <g className={spark}>
          {/* 안테나 상단 깜빡이는 시그널 픽셀 */}
          <Px x={35} y={76} w={4} h={2} fill="#5ef2ff" opacity={0.95} />
          <Px x={32} y={72} w={10} h={2} fill="#9cf9ff" opacity={0.75} />
          <Px x={36} y={80} w={2} h={2} fill="#ffffff" />
        </g>
      );
    case 'pet_ghost':
      return (
        <g>
          <g className={float}>
            <Px x={9} y={86} w={3} h={4} fill="#7ef2ff" opacity={0.85} />
            <Px x={10} y={84} w={1} h={2} fill="#e6fdff" opacity={0.95} />
          </g>
          <g className={spark}>
            <Px x={60} y={96} w={3} h={3} fill="#9c8cff" opacity={0.85} />
            <Px x={14} y={118} w={2} h={2} fill="#7ef2ff" opacity={0.75} />
          </g>
        </g>
      );
    case 'pet_ember_fox':
      return (
        <g>
          <g className={ember}>
            <Px x={12} y={102} w={3} h={3} fill="#ff6a26" />
            <Px x={13} y={100} w={2} h={2} fill="#ffd54f" />
          </g>
          <g className={spark}>
            <Px x={58} y={96} w={2} h={2} fill="#ff9e3d" />
            <Px x={18} y={92} w={2} h={2} fill="#ffe47a" />
          </g>
        </g>
      );
    case 'pet_star_fox':
      return (
        <g className={spark}>
          <Px x={11} y={94} w={2} h={6} fill="#ffe466" />
          <Px x={9} y={96} w={6} h={2} fill="#ffe466" />
          <Px x={11} y={96} w={2} h={2} fill="#ffffff" />
          <Px x={59} y={98} w={2} h={2} fill="#9ee8ff" />
          <Px x={20} y={86} w={2} h={2} fill="#fff3b0" />
        </g>
      );
    case 'pet_unicorn':
      return (
        <g className={spark}>
          <Px x={56} y={88} w={2} h={6} fill="#ffd1f2" />
          <Px x={54} y={90} w={6} h={2} fill="#ffd1f2" />
          <Px x={56} y={90} w={2} h={2} fill="#ffffff" />
          <Px x={12} y={98} w={2} h={2} fill="#a8e6ff" />
          <Px x={22} y={84} w={2} h={2} fill="#ffe885" />
        </g>
      );
    case 'pet_baby_dragon':
      return (
        <g>
          <g className={ember}>
            <Px x={58} y={86} w={3} h={3} fill="#ff8a26" />
            <Px x={60} y={84} w={2} h={2} fill="#ffe666" />
          </g>
          <g className={spark}>
            <Px x={11} y={76} w={2} h={6} fill="#ffe066" />
            <Px x={9} y={78} w={6} h={2} fill="#ffe066" />
            <Px x={11} y={78} w={2} h={2} fill="#ffffff" />
          </g>
        </g>
      );
    case 'pet_celestial_unicorn':
      return (
        <g className={spark}>
          <Px x={11} y={76} w={2} h={6} fill="#ffe878" />
          <Px x={9} y={78} w={6} h={2} fill="#ffe878" />
          <Px x={11} y={78} w={2} h={2} fill="#ffffff" />
          <Px x={59} y={82} w={2} h={6} fill="#8ce4ff" />
          <Px x={57} y={84} w={6} h={2} fill="#8ce4ff" />
          <Px x={59} y={84} w={2} h={2} fill="#ffffff" />
          <Px x={36} y={68} w={2} h={2} fill="#ffe878" />
          <Px x={16} y={114} w={2} h={2} fill="#c49eff" />
        </g>
      );
    default:
      return null;
  }
}

export const PixelAvatar: React.FC<PixelAvatarProps> = ({
  loadout,
  scale = 5,
  animate = true,
  showBackground = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const width = Math.round(48 * scale);
  const height = Math.round(42 * scale);

  const presetId: AppearancePresetId = loadout.appearance ?? 'silver_crimson';
  const highestRarity = getHighestEquippedRarity(loadout);

  const bgId = PNG_BACKGROUNDS.has(loadout.background) ? loadout.background : 'bg_forest_camp';
  const outfitId = PNG_OUTFITS.has(loadout.outfit) ? loadout.outfit : 'outfit_tunic';
  const headLayout =
    loadout.headgear && PNG_HEADGEARS.has(loadout.headgear)
      ? HEADGEAR_PNG_LAYOUT[loadout.headgear]
      : null;
  const weaponLayout = loadout.handProp ? PNG_WEAPON_LAYOUT[loadout.handProp] : null;
  const hasCompanion = Boolean(loadout.companion && PNG_PETS.has(loadout.companion));
  const petMotion =
    hasCompanion && loadout.companion
      ? PET_MOTION_CONFIG[loadout.companion] ?? {
          animClass: 'anim-pet-chick',
          shadowClass: 'anim-pet-shadow-bounce',
          y: 90,
        }
      : null;

  const hairClip: HairClipMode = headLayout?.hairClip ?? 'none';
  const clipId = hairClip !== 'none' ? `hero-clip-${uid}` : undefined;
  const isTwoHandClose = weaponLayout?.grip === 'two_hand_close';
  const isNaturalLeftGrip =
    weaponLayout?.grip === 'dual_wield' || weaponLayout?.grip === 'two_hand_bow';
  const outfitSpriteSrc = isTwoHandClose
    ? `/sprites/outfits_2h/${outfitId}.png`
    : `/sprites/outfits/${outfitId}.png`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${PIXEL_SPEC.sceneWidth} ${PIXEL_SPEC.sceneHeight}`}
      className={`pixel-art select-none ${className}`}
      role="img"
      aria-label="모험가 상용급 도트 RPG 캐릭터"
    >
      {/* 모자·후드·투구 위로 삐져나오는 머리카락만 자연스럽게 정리하는 클립 패스 */}
      {clipId && (
        <defs>
          <clipPath id={clipId}>
            {hairClip === 'full_helm' && (
              /* 기사 투구 착용 시 목 아래 몸통(y>=88)만 남기고 튀어나온 머리카락 완전 수납! */
              <rect x={0} y={88} width={192} height={80} />
            )}
            {hairClip === 'hood_mask' && (
              /* 숲길 후드 착용 시 몸통(y>=88) + 후드 개구부 안쪽 얼굴(x=78..122, y=55..91)만 깔끔하게 유지 */
              <>
                <rect x={0} y={88} width={192} height={80} />
                <rect x={78} y={55} width={44} height={36} rx={10} />
              </>
            )}
            {hairClip === 'crown_top' && (
              /* 모자/베레모 착용 시 상단 뾰족 머리 끝(y<54)만 정리해 머리에 깊숙이 밀착! */
              <rect x={0} y={54} width={192} height={114} />
            )}
            {hairClip === 'crown_center' && (
              /* 왕관 착용 시 왕관 밑 중앙·우측 뾰족 머리만 정리하고 좌우 옆머리는 둥글게 자연 보존! */
              <>
                <rect x={0} y={55} width={192} height={113} />
                <rect x={0} y={0} width={80} height={60} />
                <rect x={123} y={0} width={69} height={60} />
              </>
            )}
          </clipPath>
        </defs>
      )}

      {/* 1) 16비트 픽셀-락 스테이지 배경 PNG */}
      {showBackground && (
        <image
          href={`/sprites/bg/${bgId}.png`}
          x={0}
          y={0}
          width={PIXEL_SPEC.sceneWidth}
          height={PIXEL_SPEC.sceneHeight}
          preserveAspectRatio="xMidYMid slice"
          style={{ imageRendering: 'pixelated' }}
        />
      )}

      {/* 2) 바닥 그림자 + 등급별 마법진 + 캐릭터 등 뒤 이펙트(프리즘 천사 날개 · 황금 빛기둥 · 보라 룬 결계) */}
      {renderGroundShadowAndAura(
        highestRarity,
        loadout.handProp,
        loadout.effect,
        hasCompanion,
        petMotion?.shadowClass ?? '',
        animate
      )}
      {renderEffectBack(loadout.effect, animate, uid)}

      {/* 3) 영웅 본체 -> 무기(한손·쌍검·양손) -> 앞면 양손 주먹 샌드위치 -> 머리장식 */}
      <g className={animate ? 'anim-bob' : ''}>
        {/* 3a) 영웅 의상 (양손 근접 무기 시 왼팔을 앞으로 모은 outfits_2h 포즈 자동 적용!) + 외형 헤드 */}
        <g clipPath={clipId ? `url(#${clipId})` : undefined}>
          <image
            href={outfitSpriteSrc}
            x={38}
            y={37}
            width={116}
            height={116}
            style={{ imageRendering: 'pixelated' }}
          />
          {presetId !== 'silver_crimson' && (
            <image
              href={`/sprites/heads/head_${presetId}.png`}
              x={38}
              y={37}
              width={116}
              height={116}
              style={{ imageRendering: 'pixelated' }}
            />
          )}
        </g>

        {/* 3b-1) 쌍검 착용 시 왼손 보조 단검 PNG */}
        {weaponLayout?.leftWeapon && (
          <image
            href={`/sprites/weapons/${weaponLayout.leftWeapon.sprite}.png`}
            x={weaponLayout.leftWeapon.x}
            y={weaponLayout.leftWeapon.y}
            width={weaponLayout.leftWeapon.size}
            height={weaponLayout.leftWeapon.size}
            style={{ imageRendering: 'pixelated' }}
          />
        )}

        {/* 3b-2) 주 무기 PNG */}
        {weaponLayout && loadout.handProp && (
          <image
            href={`/sprites/weapons/${weaponLayout.spriteOverride ?? loadout.handProp}.png`}
            x={weaponLayout.x}
            y={weaponLayout.y}
            width={weaponLayout.size}
            height={weaponLayout.size}
            style={{ imageRendering: 'pixelated' }}
          />
        )}

        {/* 3c-1) ★ 오른손 주먹 앞면 오버레이 (한손·쌍검·양손 무기 모두 손가락이 자루/활대를 실제로 쥠!) */}
        {weaponLayout?.handOver && (
          <image
            href={`/sprites/hands/hand_${outfitId}.png`}
            x={38}
            y={37}
            width={116}
            height={116}
            style={{ imageRendering: 'pixelated' }}
          />
        )}

        {/* 3c-2) ★ 쌍검·양손 활 착용 시 자연 왼손 주먹 앞면 오버레이 (단검 자루/활시위 파지!) */}
        {isNaturalLeftGrip && (
          <image
            href={`/sprites/hands/left_hand_${outfitId}.png`}
            x={38}
            y={37}
            width={116}
            height={116}
            style={{ imageRendering: 'pixelated' }}
          />
        )}

        {/* 3c-3) ★ 양손 대검·장병기·지팡이 착용 시 앞으로 모은 왼손 주먹 앞면 오버레이 (하단 자루 파지!) */}
        {isTwoHandClose && (
          <image
            href={`/sprites/hands/twohand_left_${outfitId}.png`}
            x={38}
            y={37}
            width={116}
            height={116}
            style={{ imageRendering: 'pixelated' }}
          />
        )}

        {/* 3d) 머리장식 PNG (머리카락과 자연스럽게 결합!) */}
        {headLayout && loadout.headgear && (
          <g className={loadout.headgear === 'head_dragon_halo' && animate ? 'anim-float-fast' : ''}>
            <image
              href={`/sprites/headgear/${loadout.headgear}.png`}
              x={headLayout.x}
              y={headLayout.y}
              width={headLayout.size}
              height={headLayout.size}
              style={{ imageRendering: 'pixelated' }}
            />
          </g>
        )}

        {/* 3e) 유니크·전설 무기 전용 속성 스파크 */}
        {renderWeaponSparkles(loadout.handProp, animate)}
      </g>

      {/* 4) 김봉식풍 동료 펫 PNG (16종 생김새별 전용 아이들 모션 + 전용 파티클) */}
      {hasCompanion && loadout.companion && petMotion && (
        <g id="layer-companion">
          <g className={animate ? petMotion.animClass : ''}>
            <image
              href={`/sprites/pets/${loadout.companion}.png`}
              x={6}
              y={petMotion.y}
              width={62}
              height={62}
              style={{ imageRendering: 'pixelated' }}
            />
          </g>
          {renderPetParticles(loadout.companion, animate)}
        </g>
      )}

      {/* 5) 장착 효과 오버레이 */}
      {renderEffectOverlay(loadout.effect, animate)}
    </svg>
  );
};

/**
 * 상점 · 캐릭터 옷장 · 보물 상자 결과용 100% 상용급 픽셀 PNG 아이콘!
 */
export const ItemPixelIcon: React.FC<{ itemId: string; category: string; size?: number }> = ({
  itemId,
  category,
  size = 56,
}) => {
  if (category === 'outfit' && PNG_OUTFITS.has(itemId)) {
    return (
      <img
        src={`/sprites/outfits/${itemId}.png`}
        alt={itemId}
        width={size}
        height={size}
        className="pixel-art object-contain select-none"
      />
    );
  }

  if (category === 'headgear' && PNG_HEADGEARS.has(itemId)) {
    return (
      <img
        src={`/sprites/headgear/${itemId}.png`}
        alt={itemId}
        width={size}
        height={size}
        className="pixel-art object-contain select-none"
      />
    );
  }

  if (category === 'handProp' && PNG_WEAPON_LAYOUT[itemId]) {
    return (
      <img
        src={`/sprites/weapons/${itemId}.png`}
        alt={itemId}
        width={size}
        height={size}
        className="pixel-art object-contain select-none"
      />
    );
  }

  if (category === 'companion' && PNG_PETS.has(itemId)) {
    return (
      <img
        src={`/sprites/pets/${itemId}.png`}
        alt={itemId}
        width={size}
        height={size}
        className="pixel-art object-contain select-none"
      />
    );
  }

  if (category === 'background' && PNG_BACKGROUNDS.has(itemId)) {
    return (
      <img
        src={`/sprites/bg/${itemId}.png`}
        alt={itemId}
        width={size}
        height={Math.round(size * 0.875)}
        className="pixel-art object-cover rounded-sm border border-[#465068] select-none"
      />
    );
  }

  if (category === 'effect') {
    const item = ITEM_MAP[itemId];
    return (
      <svg width={size} height={size} viewBox="10 6 178 156" className="pixel-art">
        {renderGroundShadowAndAura(item?.rarity ?? 'common', null, itemId, false, '', false)}
        {renderEffectBack(itemId, false, `icon-${itemId}`)}
        {renderEffectOverlay(itemId, false)}
      </svg>
    );
  }

  return null;
};
