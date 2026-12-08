import React from 'react';
import { BossProfile } from '../types/rpg';

interface PixelBossProps {
  bossId: BossProfile['id'];
  size?: number;
  defeated?: boolean;
  animate?: boolean;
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
 * 32x32 보스 전용 도트 스프라이트 6종
 */
export const PixelBoss: React.FC<PixelBossProps> = ({
  bossId,
  size = 112,
  defeated = false,
  animate = true,
}) => {
  const eyeColor = defeated ? '#4e5666' : '#e4b65c';
  const redEye = defeated ? '#5c5952' : '#d86e6e';
  const magicColor = defeated ? '#566073' : '#7ca7e6';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={`pixel-art select-none ${animate && !defeated ? 'anim-bob' : ''}`}
      style={{ opacity: defeated ? 0.55 : 1, filter: defeated ? 'grayscale(0.6)' : 'none' }}
      role="img"
      aria-label={bossId}
    >
      <Px x={6} y={29} w={20} h={2} fill="#0e1117" opacity={0.45} />

      {bossId === 'golem_slate' && (
        <g>
          <Px x={7} y={9} w={18} h={14} fill="#5c6678" />
          <Px x={9} y={7} w={14} h={16} fill="#6f7a8f" />
          <Px x={11} y={4} w={10} h={6} fill="#7e8ba3" />
          <Px x={12} y={3} w={8} h={2} fill="#95a3bd" />
          <Px x={13} y={6} w={2} h={2} fill={eyeColor} />
          <Px x={17} y={6} w={2} h={2} fill={eyeColor} />
          <Px x={13} y={13} w={6} h={5} fill="#3a4252" />
          <Px x={14} y={14} w={4} h={1} fill={magicColor} />
          <Px x={14} y={16} w={3} h={1} fill={defeated ? '#586275' : '#67be8c'} />
          <Px x={3} y={11} w={4} h={12} fill="#50596b" />
          <Px x={25} y={11} w={4} h={12} fill="#50596b" />
          <Px x={2} y={19} w={5} h={5} fill="#6f7a8f" />
          <Px x={25} y={19} w={5} h={5} fill="#6f7a8f" />
          <Px x={9} y={23} w={5} h={6} fill="#4b5363" />
          <Px x={18} y={23} w={5} h={6} fill="#4b5363" />
        </g>
      )}

      {bossId === 'sphinx_string' && (
        <g>
          <Px x={2} y={10} w={6} h={9} fill="#5c6c8a" />
          <Px x={3} y={8} w={5} h={3} fill="#7c8fb5" />
          <Px x={24} y={10} w={6} h={9} fill="#5c6c8a" />
          <Px x={24} y={8} w={5} h={3} fill="#7c8fb5" />
          <Px x={10} y={4} w={12} h={8} fill="#415273" />
          <Px x={10} y={6} w={12} h={1} fill="#e4b65c" />
          <Px x={10} y={9} w={12} h={1} fill="#e4b65c" />
          <Px x={14} y={2} w={4} h={3} fill="#e4b65c" />
          <Px x={12} y={7} w={8} h={6} fill="#d6c09c" />
          <Px x={13} y={9} w={2} h={1} fill={redEye} />
          <Px x={17} y={9} w={2} h={1} fill={redEye} />
          <Px x={9} y={14} w={14} h={10} fill="#b89f79" />
          <Px x={12} y={15} w={8} h={6} fill="#3d4c6b" />
          <Px x={13} y={17} w={1} h={3} fill="#f2d683" />
          <Px x={15} y={17} w={1} h={1} fill={magicColor} />
          <Px x={15} y={19} w={1} h={1} fill={magicColor} />
          <Px x={18} y={17} w={1} h={3} fill="#f2d683" />
          <Px x={8} y={24} w={5} h={5} fill="#c9b08a" />
          <Px x={19} y={24} w={5} h={5} fill="#c9b08a" />
        </g>
      )}

      {bossId === 'mimic_scale' && (
        <g>
          {/* 보물상자 미믹 (연산자·조건문 보스) */}
          <Px x={6} y={7} w={20} h={8} fill="#7d593e" />
          <Px x={7} y={6} w={18} h={2} fill="#966c4c" />
          <Px x={6} y={10} w={20} h={2} fill="#c49a52" />
          {/* 벌어진 입 & 이빨 */}
          <Px x={7} y={14} w={18} h={5} fill="#2b191d" />
          <Px x={8} y={14} w={2} h={2} fill="#ede8dc" />
          <Px x={12} y={14} w={2} h={2} fill="#ede8dc" />
          <Px x={18} y={14} w={2} h={2} fill="#ede8dc" />
          <Px x={22} y={14} w={2} h={2} fill="#ede8dc" />
          <Px x={14} y={17} w={4} h={3} fill="#c45c6a" />
          {/* 상자 하단 */}
          <Px x={6} y={19} w={20} h={9} fill="#664731" />
          <Px x={14} y={20} w={4} h={4} fill="#e4b65c" />
          {/* 눈 */}
          <Px x={10} y={9} w={3} h={2} fill={eyeColor} />
          <Px x={19} y={9} w={3} h={2} fill={eyeColor} />
        </g>
      )}

      {bossId === 'gargoyle_data' && (
        <g>
          {/* 석조 가고일 (자료구조·JOIN 보스) */}
          <Px x={2} y={7} w={7} h={11} fill="#4b5363" />
          <Px x={23} y={7} w={7} h={11} fill="#4b5363" />
          <Px x={4} y={5} w={5} h={4} fill="#626d82" />
          <Px x={23} y={5} w={5} h={4} fill="#626d82" />
          {/* 뿔과 머리 */}
          <Px x={10} y={3} w={2} h={4} fill="#7e8ba3" />
          <Px x={20} y={3} w={2} h={4} fill="#7e8ba3" />
          <Px x={11} y={6} w={10} h={7} fill="#6b768a" />
          <Px x={13} y={9} w={2} h={2} fill={redEye} />
          <Px x={17} y={9} w={2} h={2} fill={redEye} />
          {/* 몸통 & 연결 룬 */}
          <Px x={9} y={13} w={14} h={11} fill="#586173" />
          <Px x={12} y={16} w={3} h={3} fill={magicColor} />
          <Px x={17} y={16} w={3} h={3} fill="#67be8c" />
          <Px x={15} y={17} w={2} h={1} fill="#e4b65c" />
          {/* 발톱 */}
          <Px x={9} y={24} w={5} h={5} fill="#444b59" />
          <Px x={18} y={24} w={5} h={5} fill="#444b59" />
        </g>
      )}

      {bossId === 'clock_loop' && (
        <g>
          {/* 태엽 시계 골렘 (반복문·GROUP BY 보스) */}
          <Px x={14} y={2} w={4} h={3} fill="#d4ad5d" />
          <Px x={8} y={5} w={16} h={16} fill="#9e7f48" />
          <Px x={10} y={7} w={12} h={12} fill="#262c3a" />
          {/* 시계 바늘 */}
          <Px x={15} y={9} w={2} h={5} fill="#ede8dc" />
          <Px x={15} y={12} w={5} h={2} fill="#e4b65c" />
          <Px x={15} y={12} w={2} h={2} fill={redEye} />
          {/* 좌우 톱니 */}
          <Px x={4} y={10} w={4} h={6} fill="#7a6239" />
          <Px x={24} y={10} w={4} h={6} fill="#7a6239" />
          {/* 다리 */}
          <Px x={10} y={21} w={4} h={8} fill="#665232" />
          <Px x={18} y={21} w={4} h={8} fill="#665232" />
        </g>
      )}

      {bossId === 'dragon_guild' && (
        <g>
          {/* 고대 데이터 드래곤 (스테이지 최종 보스) */}
          <Px x={1} y={6} w={9} h={12} fill="#5c3944" />
          <Px x={22} y={6} w={9} h={12} fill="#5c3944" />
          <Px x={3} y={4} w={7} h={4} fill="#7a4c5a" />
          <Px x={22} y={4} w={7} h={4} fill="#7a4c5a" />
          {/* 뿔과 왕관 */}
          <Px x={10} y={2} w={2} h={5} fill="#e4b65c" />
          <Px x={20} y={2} w={2} h={5} fill="#e4b65c" />
          <Px x={14} y={3} w={4} h={2} fill="#f2d683" />
          {/* 용 머리 */}
          <Px x={10} y={6} w={12} h={8} fill="#7a434d" />
          <Px x={12} y={8} w={2} h={2} fill={eyeColor} />
          <Px x={18} y={8} w={2} h={2} fill={eyeColor} />
          <Px x={13} y={12} w={6} h={2} fill="#d99457" />
          {/* 몸통 & 수정 코어 */}
          <Px x={9} y={14} w={14} h={11} fill="#663741" />
          <Px x={12} y={15} w={8} h={9} fill="#c49b6c" />
          <Px x={14} y={17} w={4} h={4} fill={magicColor} />
          {/* 발 */}
          <Px x={8} y={25} w={5} h={4} fill="#4d2830" />
          <Px x={19} y={25} w={5} h={4} fill="#4d2830" />
        </g>
      )}
    </svg>
  );
};
