import React from 'react';
import { Flame, Link2, Shield, Sparkles, Unlink } from 'lucide-react';
import { EquippedLoadout } from '../types/rpg';
import { BossStageConfig } from '../lib/bossBattleEngine';
import { PixelAvatar } from './PixelAvatar';

export type ArenaMoment =
  | 'intro_bounce'
  | 'idle'
  | 'running'
  | 'shield_break'
  | 'hero_strike'
  | 'phase2_roar'
  | 'defeated';

interface EmberGolemArenaProps {
  stage: BossStageConfig;
  loadout: EquippedLoadout;
  adventurerName: string;
  litTorches: number[];
  duplicateCounts: Record<number, number>;
  recentTorchEvent: { target: number; line: number; type: 'ignite' | 'already_lit' | 'out_of_range' } | null;
  highlightAllValidNumbers: boolean;
  moment: ArenaMoment;
  bossHp: number;
  bossMaxHp: number;
  reducedMotion: boolean;
  compactMobile?: boolean;
  inspectedTorch?: number | null;
  onInspectTorch?: (torchNum: number, isLinked: boolean, isLit: boolean) => void;
}

const EmberGolemSprite: React.FC<{
  defeated: boolean;
  hit: boolean;
  roaring: boolean;
  animate: boolean;
  size?: number;
}> = ({ defeated, hit, roaring, animate, size = 112 }) => {
  const coreColor = defeated ? '#4b4540' : roaring ? '#ffeb70' : '#ff7a24';
  const eyeColor = defeated ? '#4b4540' : roaring ? '#ffffff' : '#ffd84d';
  const stoneMain = defeated ? '#3b3c42' : '#4a4347';
  const stoneLight = defeated ? '#4e5058' : '#65595e';
  const stoneDark = '#292428';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={`pixel-art select-none ${animate && !defeated ? 'anim-bob' : ''}`}
      style={{
        opacity: defeated ? 0.52 : 1,
        filter: hit
          ? 'brightness(1.45) contrast(1.15)'
          : defeated
          ? 'grayscale(0.65)'
          : 'none',
        transition: 'filter 160ms ease, opacity 240ms ease',
      }}
      role="img"
      aria-label="잿불 골렘"
    >
      {/* 바닥 그림자 */}
      <rect x={5} y={29} width={22} height={2} fill="#090b10" opacity={0.55} />

      {/* 양 어깨 화염 뿔 */}
      {!defeated && (
        <>
          <rect x={5} y={6} width={2} height={3} fill="#ff6a1a" />
          <rect x={6} y={5} width={1} height={2} fill="#ffd84d" />
          <rect x={25} y={6} width={2} height={3} fill="#ff6a1a" />
          <rect x={25} y={5} width={1} height={2} fill="#ffd84d" />
        </>
      )}

      {/* 거대 현무암 몸통 */}
      <rect x={7} y={9} width={18} height={14} fill={stoneMain} />
      <rect x={9} y={7} width={14} height={16} fill={stoneLight} />
      <rect x={10} y={4} width={12} height={6} fill={stoneLight} />
      <rect x={11} y={3} width={10} height={2} fill="#7c6c72" />

      {/* 용암 균열 */}
      <rect x={9} y={11} width={2} height={1} fill={coreColor} />
      <rect x={10} y={12} width={1} height={2} fill={coreColor} />
      <rect x={21} y={11} width={2} height={1} fill={coreColor} />
      <rect x={21} y={12} width={1} height={2} fill={coreColor} />

      {/* 눈 */}
      <rect x={12} y={6} width={3} height={2} fill={stoneDark} />
      <rect x={17} y={6} width={3} height={2} fill={stoneDark} />
      <rect x={13} y={6} width={2} height={2} fill={eyeColor} />
      <rect x={17} y={6} width={2} height={2} fill={eyeColor} />

      {/* 가슴 잿불 화로 코어 */}
      <rect x={12} y={13} width={8} height={6} fill={stoneDark} />
      <rect x={13} y={14} width={6} height={4} fill={coreColor} />
      {!defeated && <rect x={14} y={15} width={4} height={2} fill="#ffe47a" />}

      {/* 두 팔 */}
      <rect x={3} y={10} width={4} height={12} fill={stoneDark} />
      <rect x={4} y={11} width={3} height={10} fill={stoneMain} />
      <rect x={2} y={19} width={5} height={5} fill={stoneLight} />
      <rect x={3} y={20} width={2} height={2} fill={coreColor} />

      <rect x={25} y={10} width={4} height={12} fill={stoneDark} />
      <rect x={25} y={11} width={3} height={10} fill={stoneMain} />
      <rect x={25} y={19} width={5} height={5} fill={stoneLight} />
      <rect x={27} y={20} width={2} height={2} fill={coreColor} />

      {/* 다리 */}
      <rect x={9} y={23} width={5} height={6} fill={stoneDark} />
      <rect x={10} y={23} width={3} height={5} fill={stoneMain} />
      <rect x={18} y={23} width={5} height={6} fill={stoneDark} />
      <rect x={19} y={23} width={3} height={5} fill={stoneMain} />
    </svg>
  );
};

const PixelTorchIcon: React.FC<{ lit: boolean; linked: boolean; pulse: boolean }> = ({
  lit,
  linked,
  pulse,
}) => (
  <svg
    width={34}
    height={40}
    viewBox="0 0 18 22"
    className={`pixel-art select-none ${pulse ? 'scale-110' : ''}`}
    style={{ transition: 'transform 160ms ease' }}
    aria-hidden="true"
  >
    {/* 불꽃 또는 꺼진 연기 */}
    {lit ? (
      <>
        <rect x={7} y={1} width={4} height={2} fill="#ff7020" />
        <rect x={5} y={3} width={8} height={4} fill="#ff8f26" />
        <rect x={6} y={4} width={6} height={4} fill="#ffd54f" />
        <rect x={7} y={6} width={4} height={3} fill="#fff7c2" />
      </>
    ) : (
      <>
        <rect x={8} y={3} width={2} height={2} fill="#6b758a" opacity={0.55} />
        <rect x={9} y={1} width={2} height={1} fill="#8994ab" opacity={0.4} />
        <rect x={6} y={7} width={6} height={2} fill="#2e3340" />
      </>
    )}

    {/* 화로 받침 */}
    <rect x={4} y={9} width={10} height={3} fill={linked ? '#8f7245' : '#4a5263'} />
    <rect x={5} y={9} width={8} height={1} fill={linked ? '#d8b26a' : '#6c778c'} />
    <rect x={6} y={12} width={6} height={2} fill="#3c4352" />

    {/* 기둥 */}
    <rect x={7} y={14} width={4} height={6} fill="#50586b" />
    <rect x={8} y={14} width={1} height={6} fill="#727d96" />
    <rect x={5} y={19} width={8} height={2} fill="#363c4a" />
  </svg>
);

export const EmberGolemArena: React.FC<EmberGolemArenaProps> = ({
  stage,
  loadout,
  adventurerName,
  litTorches,
  duplicateCounts,
  recentTorchEvent,
  highlightAllValidNumbers,
  moment,
  bossHp,
  bossMaxHp,
  reducedMotion,
  compactMobile = false,
  inspectedTorch = null,
  onInspectTorch,
}) => {
  const linkedSet = new Set(stage.linkedTorches);
  const litSet = new Set(litTorches);
  const unlitLinked = stage.linkedTorches.filter((n) => !litSet.has(n));
  const litLinkedCount = stage.linkedTorches.length - unlitLinked.length;
  const totalLinkedCount = stage.linkedTorches.length;
  const barrierActive = unlitLinked.length > 0 && moment !== 'defeated';
  const progressRatio = totalLinkedCount > 0 ? litLinkedCount / totalLinkedCount : 0;

  // 횃불이 켜질수록 어두운 던전 방이 점차 밝아짐
  const ambientGlowOpacity = 0.08 + progressRatio * 0.28;
  const firstUnlitLinked = unlitLinked[0] ?? null;
  const hasPet = Boolean(loadout.companion);

  const heroOffset = reducedMotion
    ? 'translateX(0)'
    : moment === 'intro_bounce'
    ? 'translateX(14px)'
    : moment === 'hero_strike'
    ? 'translateX(30px)'
    : 'translateX(0)';

  const golemOffset = reducedMotion
    ? 'translateX(0)'
    : moment === 'hero_strike'
    ? 'translateX(6px)'
    : moment === 'phase2_roar'
    ? 'scale(1.06)'
    : 'translateX(0)';

  const torchList = Array.from({ length: stage.torchCount }, (_, i) => i + 1);

  // SVG 빛줄기 좌표 계산 (viewBox 0 0 600 180)
  const barrierCenterX = 472;
  const barrierCenterY = 82;

  return (
    <div
      className="relative rounded-md border-2 overflow-hidden"
      style={{
        borderColor: barrierActive ? 'var(--border-strong)' : 'var(--accent-emerald)',
        background: `radial-gradient(circle at 50% 62%, rgba(255, 168, 66, ${ambientGlowOpacity.toFixed(
          2
        )}), rgba(18, 22, 32, 0.96) 72%)`,
        transition: 'background 320ms ease, border-color 240ms ease',
      }}
    >
      {/* 상단 방어막 / 보스 HP 미니 바 */}
      <div className="px-3.5 py-2 border-b border-[var(--border-subtle)] bg-black/35 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-pixel text-[11px] px-2 py-0.5 rounded bg-[#2d1a16] text-[#ff9f5a] border border-[#8f4a2a]">
            {stage.badge}
          </span>
          <span className="font-semibold text-[var(--text-main)]">잿불 골렘</span>
          <span className="text-[11px] text-[var(--text-muted)] hidden sm:inline">
            연결된 빛줄기 {unlitLinked.length} / {totalLinkedCount} 남음
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex items-center gap-1 font-pixel text-[11px] px-2 py-0.5 rounded border"
            style={{
              borderColor: barrierActive ? '#d98636' : 'var(--accent-emerald)',
              backgroundColor: barrierActive ? 'rgba(217, 134, 54, 0.14)' : 'var(--accent-emerald-bg)',
              color: barrierActive ? '#ffbe73' : 'var(--accent-emerald)',
            }}
          >
            <Shield size={12} />
            {barrierActive ? `방어막 유지 (${unlitLinked.length})` : '방어막 해제!'}
          </span>

          <div className="flex items-center gap-1.5">
            <span className="font-pixel text-[11px] text-[var(--text-sub)]">
              HP {bossHp}/{bossMaxHp}
            </span>
            <div className="w-16 h-2.5 rounded-sm bg-black/50 border border-[var(--border-pixel)] overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${Math.round((bossHp / Math.max(1, bossMaxHp)) * 100)}%`,
                  backgroundColor: bossHp === 0 ? 'var(--accent-emerald)' : '#e0584a',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 메인 전장 스테이지 (영웅 + 펫 vs 방어막 + 잿불 골렘 + SVG 빛줄기) */}
      <div className={`relative px-3 sm:px-5 ${compactMobile ? 'pt-2 pb-2' : 'pt-3 pb-3'}`}>
        {/* 연결된 횃불 → 골렘 방어막 SVG 빛줄기 오버레이 */}
        <svg
          viewBox="0 0 600 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-10"
          aria-hidden="true"
        >
          {torchList.map((num, idx) => {
            const isLinked = linkedSet.has(num);
            const isLit = litSet.has(num);
            if (!isLinked || isLit || moment === 'defeated') return null;

            const startX = ((idx + 0.5) / stage.torchCount) * 520 + 40;
            const startY = 172;
            const ctrlX = (startX + barrierCenterX) * 0.5;
            const ctrlY = Math.min(startY, barrierCenterY) - 18 - (idx % 2) * 14;

            return (
              <g key={`beam-${num}`}>
                <path
                  d={`M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${barrierCenterX} ${barrierCenterY}`}
                  fill="none"
                  stroke="#ff9e3d"
                  strokeWidth={5}
                  strokeOpacity={0.22}
                />
                <path
                  d={`M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${barrierCenterX} ${barrierCenterY}`}
                  fill="none"
                  stroke="#ffd26a"
                  strokeWidth={2}
                  strokeDasharray="7 5"
                  strokeOpacity={0.9}
                />
              </g>
            );
          })}
        </svg>

        {/* 영웅+펫(좌) vs 골렘+방어막(우) */}
        <div className="relative z-20 flex items-end justify-between gap-2 min-h-[124px] sm:min-h-[152px]">
          {/* 좌측: 내 캐릭터 + 움직이는 동료 펫 */}
          <div
            className="relative flex flex-col items-start"
            style={{
              transform: heroOffset,
              transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* 펫 시선 안내(자동 점화 금지 — 꺼진 횃불 번호만 살짝 가리킴) */}
            {hasPet && firstUnlitLinked !== null && moment !== 'defeated' && (
              <div
                className="mb-1 ml-1 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] border bg-[#141824]/90 text-[#ffe08a]"
                style={{ borderColor: '#6f5c35' }}
              >
                <span>🐾</span>
                <span>{firstUnlitLinked}번 횃불을 바라보고 있어요</span>
              </div>
            )}

            <div className="-ml-2">
              <PixelAvatar
                loadout={loadout}
                scale={compactMobile ? 2.45 : 3.05}
                animate={!reducedMotion}
                showBackground={false}
              />
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-[var(--text-sub)] pl-2">
              {adventurerName}
            </div>
          </div>

          {/* 중앙 상태 배지 (튕김! / 일격! / 봉인 해제!) */}
          <div className="self-center z-30 min-w-[84px] text-center">
            {moment === 'intro_bounce' && (
              <div className="inline-block font-pixel text-xs px-2.5 py-1 rounded border-2 border-[#ff9e3d] bg-[#2a1710] text-[#ffd47a]">
                방어막에 튕김!
              </div>
            )}
            {moment === 'shield_break' && (
              <div className="inline-block font-pixel text-xs px-2.5 py-1 rounded border-2 border-[var(--accent-emerald)] bg-[#10261e] text-[#7ef5b5]">
                방어막 파괴!
              </div>
            )}
            {moment === 'hero_strike' && (
              <div className="inline-block font-pixel text-xs px-2.5 py-1 rounded border-2 border-[#ff6b4a] bg-[#2c1212] text-[#ffd26a]">
                일격 명중!
              </div>
            )}
            {moment === 'phase2_roar' && (
              <div className="inline-block font-pixel text-xs px-2.5 py-1 rounded border-2 border-[#ff8b3d] bg-[#2c150e] text-[#ffbe73]">
                뒤쪽 봉인 전개!
              </div>
            )}
            {moment === 'defeated' && (
              <div className="inline-flex items-center gap-1 font-pixel text-xs px-2.5 py-1 rounded border-2 border-[var(--accent-emerald)] bg-[#10261e] text-[#7ef5b5]">
                <Sparkles size={13} /> 격파 완료!
              </div>
            )}
          </div>

          {/* 우측: 잿불 골렘 + 화염 방어막 */}
          <div
            className="relative flex flex-col items-center pr-1 sm:pr-3"
            style={{
              transform: golemOffset,
              transition: 'transform 220ms ease',
            }}
          >
            <div className="relative p-2.5">
              {/* 방어막 돔 */}
              {barrierActive && (
                <div
                  className="pointer-events-none absolute inset-0 rounded-full border-2"
                  style={{
                    borderColor:
                      unlitLinked.length === 1 ? '#ffd26a' : 'rgba(255, 148, 56, 0.85)',
                    borderStyle: unlitLinked.length === 1 ? 'dashed' : 'solid',
                    background:
                      'radial-gradient(circle, rgba(255, 152, 56, 0.08) 45%, rgba(255, 118, 36, 0.24) 100%)',
                    boxShadow: '0 0 18px rgba(255, 134, 46, 0.28)',
                  }}
                />
              )}

              <EmberGolemSprite
                defeated={moment === 'defeated'}
                hit={moment === 'hero_strike'}
                roaring={moment === 'phase2_roar'}
                animate={!reducedMotion}
                size={compactMobile ? 86 : 108}
              />
            </div>
            <div className="text-[11px] font-medium text-[#ffb47a]">
              {moment === 'defeated' ? '잿불 골렘 (격파됨)' : '잿불 골렘'}
            </div>
          </div>
        </div>

        {/* 하단 횃불 슬롯 (번호 + 빛줄기 여부 + 켜짐/꺼짐 상태 — 클릭하면 필요한 주문 안내!) */}
        <div className="relative z-20 mt-3 pt-2.5 border-t border-[var(--border-subtle)]/80">
          <div className="flex items-center justify-between gap-2 mb-2 text-[11px] text-[var(--text-muted)]">
            <span>🔥 전장 횃불 ({stage.torchCount}개)</span>
            <span>각 횃불을 눌러보면 필요한 주문을 알려드려요</span>
          </div>
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${stage.torchCount}, minmax(0, 1fr))`,
            }}
          >
            {torchList.map((num) => {
              const isLinked = linkedSet.has(num);
              const isLit = litSet.has(num);
              const dupCount = duplicateCounts[num] ?? 0;
              const isRecent = recentTorchEvent?.target === num;
              const isInspected = inspectedTorch === num;

              return (
                <button
                  type="button"
                  key={num}
                  onClick={() => onInspectTorch?.(num, isLinked, isLit)}
                  className="relative flex flex-col items-center rounded border-2 px-1.5 py-2 text-center transition-all hover:brightness-110 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent-gold)]"
                  style={{
                    borderColor: isInspected
                      ? '#7dd3fc'
                      : highlightAllValidNumbers
                      ? 'var(--accent-gold)'
                      : isLit && isLinked
                      ? '#f2b84b'
                      : isLit
                      ? '#7894b8'
                      : isLinked
                      ? '#9e6234'
                      : 'var(--border-subtle)',
                    backgroundColor: isLit
                      ? 'rgba(255, 165, 52, 0.14)'
                      : isLinked
                      ? 'rgba(30, 24, 22, 0.72)'
                      : 'rgba(18, 22, 30, 0.55)',
                  }}
                  title={`${num}번 횃불 확인 (${isLinked ? '방어막 연결됨' : '연결 없음'})`}
                >
                  {/* 실행 줄 배지 (액션 큐 재생 시 잠깐 표시) */}
                  {isRecent && recentTorchEvent && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 font-pixel text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-gold)] text-[#1a140c] whitespace-nowrap shadow">
                      {recentTorchEvent.line}줄
                    </span>
                  )}

                  {/* 같은 횃불 중복 점화 횟수 표시 */}
                  {dupCount >= 2 && (
                    <span className="absolute top-1 right-1 font-pixel text-[10px] px-1 rounded bg-[#3b1c1c] text-[#ff9f87] border border-[#94423b]">
                      ×{dupCount}
                    </span>
                  )}

                  {/* 번호 배지 */}
                  <div className="flex items-center gap-1 mb-0.5">
                    <span
                      className="font-pixel text-xs w-5 h-5 rounded flex items-center justify-center border"
                      style={{
                        borderColor: highlightAllValidNumbers
                          ? 'var(--accent-gold)'
                          : isLinked
                          ? '#d89b48'
                          : '#4b5569',
                        backgroundColor: isLit ? '#f2b84b' : '#161a24',
                        color: isLit ? '#1a140c' : 'var(--text-main)',
                      }}
                    >
                      {num}
                    </span>
                  </div>

                  {/* 픽셀 횃불 아이콘 */}
                  <PixelTorchIcon lit={isLit} linked={isLinked} pulse={Boolean(isRecent && !reducedMotion)} />

                  {/* 상태 텍스트 (색에만 의존하지 않도록 문자·아이콘 병기) */}
                  <div className="mt-0.5 flex flex-col items-center gap-0.5">
                    <span
                      className="inline-flex items-center gap-0.5 text-[11px] font-semibold"
                      style={{
                        color: isLit ? '#ffd670' : 'var(--text-muted)',
                      }}
                    >
                      {isLit ? (
                        <>
                          <Flame size={11} /> 켜짐
                        </>
                      ) : (
                        '꺼짐'
                      )}
                    </span>

                    <span
                      className="inline-flex items-center gap-0.5 text-[10px]"
                      style={{
                        color: isLinked
                          ? isLit
                            ? 'var(--accent-emerald)'
                            : '#ffae63'
                          : 'var(--text-muted)',
                      }}
                    >
                      {isLinked ? (
                        isLit ? (
                          '빛줄기 해제'
                        ) : (
                          <>
                            <Link2 size={10} /> 빛줄기
                          </>
                        )
                      ) : (
                        <>
                          <Unlink size={10} /> 연결 없음
                        </>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
