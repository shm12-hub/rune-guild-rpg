import React from 'react';
import { ChestType } from '../types/rpg';

interface PixelChestProps {
  type: ChestType;
  size?: number;
  opened?: boolean;
  shaking?: boolean;
  glowColor?: string;
}

const Px: React.FC<{ x: number; y: number; w?: number; h?: number; fill: string; opacity?: number }> = ({
  x,
  y,
  w = 1,
  h = 1,
  fill,
  opacity,
}) => <rect x={x} y={y} width={w} height={h} fill={fill} opacity={opacity} />;

/**
 * 32x32 고밀도 도트 보물 상자 3종 (일반 / 보스 / 최종 보스 왕실)
 */
export const PixelChest: React.FC<PixelChestProps> = ({
  type,
  size = 84,
  opened = false,
  shaking = false,
  glowColor,
}) => {
  const palette =
    type === 'stage_boss'
      ? {
          outline: '#2b1b12',
          bodyDark: '#8c2d3b',
          bodyMid: '#b53f4d',
          bodyLight: '#d45b68',
          bandDark: '#b8832c',
          bandLight: '#f5d273',
          gem: '#8ce6ff',
          spark: '#ffe699',
        }
      : type === 'mid_boss'
      ? {
          outline: '#1c1829',
          bodyDark: '#3f3561',
          bodyMid: '#594b87',
          bodyLight: '#7666ad',
          bandDark: '#7a879e',
          bandLight: '#c8d4eb',
          gem: '#d699ff',
          spark: '#c8a6ff',
        }
      : {
          outline: '#261a11',
          bodyDark: '#69472c',
          bodyMid: '#8a603d',
          bodyLight: '#a8784f',
          bandDark: '#756651',
          bandLight: '#bfa882',
          gem: '#e4b65c',
          spark: '#f2d98d',
        };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={`pixel-art select-none ${shaking ? 'anim-chest-shake' : ''}`}
      role="img"
      aria-label="보물 상자"
    >
      {/* 바닥 그림자 */}
      <Px x={5} y={27} w={22} h={2} fill="#0b0d12" opacity={0.5} />

      {/* 열렸을 때 뿜어져 나오는 빛줄기 */}
      {opened && (
        <g className="anim-aura-pulse">
          <Px x={8} y={3} w={16} h={12} fill={glowColor || palette.spark} opacity={0.25} />
          <Px x={11} y={2} w={10} h={13} fill={glowColor || palette.spark} opacity={0.45} />
          <Px x={14} y={1} w={4} h={14} fill="#ffffff" opacity={0.65} />
        </g>
      )}

      {/* 상자 외곽선 */}
      <Px x={5} y={opened ? 7 : 9} w={22} h={opened ? 19 : 17} fill={palette.outline} />

      {/* 상자 뚜껑 */}
      <Px x={6} y={opened ? 8 : 10} w={20} h={6} fill={palette.bodyMid} />
      <Px x={6} y={opened ? 8 : 10} w={20} h={2} fill={palette.bodyLight} />
      <Px x={6} y={opened ? 13 : 15} w={20} h={1} fill={palette.bodyDark} />

      {/* 열렸을 때 내부 발광 틈 */}
      {opened && (
        <>
          <Px x={6} y={14} w={20} h={3} fill="#18121e" />
          <Px x={8} y={14} w={16} h={2} fill={glowColor || palette.spark} />
        </>
      )}

      {/* 상자 본체 */}
      <Px x={6} y={17} w={20} h={8} fill={palette.bodyMid} />
      <Px x={6} y={23} w={20} h={2} fill={palette.bodyDark} />
      {/* 나무/판금 가로결 */}
      <Px x={7} y={20} w={18} h={1} fill={palette.bodyDark} opacity={0.55} />

      {/* 좌우 금속 띠 */}
      <Px x={8} y={opened ? 8 : 10} w={2} h={opened ? 6 : 15} fill={palette.bandLight} />
      <Px x={9} y={opened ? 8 : 10} w={1} h={opened ? 6 : 15} fill={palette.bandDark} />
      <Px x={22} y={opened ? 8 : 10} w={2} h={opened ? 6 : 15} fill={palette.bandLight} />
      <Px x={23} y={opened ? 8 : 10} w={1} h={opened ? 6 : 15} fill={palette.bandDark} />
      {opened && (
        <>
          <Px x={8} y={17} w={2} h={8} fill={palette.bandLight} />
          <Px x={22} y={17} w={2} h={8} fill={palette.bandLight} />
        </>
      )}

      {/* 중앙 자물쇠 & 보석 */}
      <Px x={13} y={15} w={6} h={6} fill={palette.bandDark} />
      <Px x={14} y={16} w={4} h={4} fill={palette.bandLight} />
      <Px x={15} y={17} w={2} h={2} fill={palette.gem} />

      {/* 최종 보스 상자 전용 상단 왕관 장식 */}
      {type === 'stage_boss' && (
        <g>
          <Px x={12} y={opened ? 5 : 7} w={8} h={2} fill={palette.bandLight} />
          <Px x={12} y={opened ? 4 : 6} w={2} h={1} fill="#fff2b8" />
          <Px x={15} y={opened ? 3 : 5} w={2} h={2} fill="#fff2b8" />
          <Px x={18} y={opened ? 4 : 6} w={2} h={1} fill="#fff2b8" />
        </g>
      )}

      {/* 보스 이상 상자 주변 반짝임 */}
      {type !== 'normal' && (
        <g className="anim-sparkle">
          <Px x={3} y={6} w={1} h={3} fill={palette.spark} />
          <Px x={2} y={7} w={3} h={1} fill={palette.spark} />
          <Px x={28} y={5} w={1} h={3} fill={palette.spark} />
          <Px x={27} y={6} w={3} h={1} fill={palette.spark} />
        </g>
      )}
    </svg>
  );
};
