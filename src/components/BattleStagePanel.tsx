import React, { useEffect, useState } from 'react';
import { Flame, Shield, Skull, Sparkles, Swords } from 'lucide-react';
import { BossProfile, EquippedLoadout, QuestDefinition } from '../types/rpg';
import { PixelAvatar } from './PixelAvatar';
import { PixelBoss } from './PixelBoss';

export type BattlePhase = 'idle' | 'attack' | 'victory' | 'hit';

interface BattleStagePanelProps {
  loadout: EquippedLoadout;
  adventurerName: string;
  level: number;
  quest: QuestDefinition;
  phase: BattlePhase;
  battleSeq: number;
  cleared: boolean;
  passedRatio: number; // 0..1
  reducedMotion: boolean;
}

const STAGE_MONSTERS: { id: BossProfile['id']; name: string; title: string }[] = [
  { id: 'golem_slate', name: '문법 슬레이트 골렘', title: '입문 수호 몬스터' },
  { id: 'sphinx_string', name: '문자열 수수께끼 스핑크스', title: '문자·쿼리 감시자' },
  { id: 'mimic_scale', name: '버그 보물 미믹', title: '논리 함정 몬스터' },
  { id: 'gargoyle_data', name: '데이터 가고일', title: '구조 탐색 수호자' },
  { id: 'clock_loop', name: '무한루프 클록워크', title: '알고리즘 파수꾼' },
  { id: 'dragon_guild', name: '아카이브 고대룡', title: '최종 심연 수호룡' },
];

function pickMonster(quest: QuestDefinition): { id: BossProfile['id']; name: string; title: string; maxHp: number } {
  if (quest.boss) {
    return {
      id: quest.boss.id,
      name: quest.boss.name,
      title: quest.boss.title,
      maxHp: quest.boss.maxHp,
    };
  }
  const idx = (quest.orderInStage + quest.stage) % STAGE_MONSTERS.length;
  const base = STAGE_MONSTERS[idx];
  return {
    ...base,
    maxHp: 60 + quest.stage * 30,
  };
}

export const BattleStagePanel: React.FC<BattleStagePanelProps> = ({
  loadout,
  adventurerName,
  level,
  quest,
  phase,
  battleSeq,
  cleared,
  passedRatio,
  reducedMotion,
}) => {
  const monster = pickMonster(quest);
  const [skirmishTick, setSkirmishTick] = useState(0);
  const [burstText, setBurstText] = useState<string | null>(null);
  const [heroLunge, setHeroLunge] = useState(false);
  const [monsterHit, setMonsterHit] = useState(false);
  const [monsterLunge, setMonsterLunge] = useState(false);

  // 김봉식풍 대기 중 자동 소규모 전투 모션 (reducedMotion 꺼짐 & 미클리어 시)
  useEffect(() => {
    if (reducedMotion || cleared || phase === 'victory') return;
    const timer = window.setInterval(() => {
      setHeroLunge(true);
      setMonsterHit(true);
      const chip = 8 + ((skirmishTick * 7 + level * 3) % 15);
      setBurstText(`-${chip}`);
      setSkirmishTick((t) => t + 1);
      window.setTimeout(() => {
        setHeroLunge(false);
        setMonsterHit(false);
      }, 360);
      window.setTimeout(() => {
        setBurstText(null);
      }, 850);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reducedMotion, cleared, phase, skirmishTick, level]);

  // 코드 실행 / 제출 결과에 따른 실시간 전투 연출 (reducedMotion 시 이동 애니메이션 생략)
  useEffect(() => {
    if (battleSeq === 0) return;
    if (phase === 'attack') {
      if (!reducedMotion) {
        setHeroLunge(true);
        setMonsterHit(true);
      }
      setBurstText('STRIKE!');
      const t1 = window.setTimeout(() => {
        setHeroLunge(false);
        setMonsterHit(false);
      }, 420);
      const t2 = window.setTimeout(() => setBurstText(null), 1100);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    if (phase === 'victory') {
      if (!reducedMotion) {
        setHeroLunge(true);
        setMonsterHit(true);
      }
      setBurstText(`CRITICAL! -${monster.maxHp}`);
      const t1 = window.setTimeout(() => setHeroLunge(false), 520);
      return () => window.clearTimeout(t1);
    }
    if (phase === 'hit') {
      if (!reducedMotion) {
        setMonsterLunge(true);
      }
      setBurstText('BLOCK! 반격');
      const t1 = window.setTimeout(() => setMonsterLunge(false), 420);
      const t2 = window.setTimeout(() => setBurstText(null), 1100);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, [phase, battleSeq, monster.maxHp, reducedMotion]);

  const isDefeated = cleared || phase === 'victory';
  const hpPct = isDefeated ? 0 : Math.max(12, Math.round((1 - passedRatio * 0.8) * 100));
  const curHp = isDefeated ? 0 : Math.max(1, Math.round((monster.maxHp * hpPct) / 100));

  const statusLine = isDefeated
    ? `${monster.name} 처치 완료! (+${quest.baseXp} XP · +${quest.baseCoins}G)`
    : phase === 'hit'
    ? `${monster.name}의 반격을 막아냈습니다! 코드를 다듬어 다시 공격하세요.`
    : phase === 'attack'
    ? `${adventurerName}의 코드 일격이 명중했습니다!`
    : `${adventurerName}이(가) ${monster.name}과 대치하며 공략 중...`;

  return (
    <div className="pixel-panel p-3.5 space-y-2.5 overflow-hidden">
      {/* 상단 전투 HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 font-pixel text-[var(--accent-gold)]">
          <Swords size={14} />
          <span>LIVE BATTLE ARENA</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-[var(--text-sub)] font-semibold">{monster.name}</span>
          <span
            className="font-pixel text-[11px] px-1.5 py-0.5 rounded"
            style={{
              backgroundColor: isDefeated ? 'var(--accent-emerald-bg)' : 'var(--accent-crimson-bg)',
              color: isDefeated ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
            }}
          >
            {isDefeated ? 'K.O!' : `HP ${curHp}/${monster.maxHp}`}
          </span>
        </div>
      </div>

      {/* 메인 도트 전투 스테이지 */}
      <div
        className="relative rounded border-2 border-[var(--border-strong)] overflow-hidden select-none"
        style={{
          minHeight: 168,
          backgroundImage: `url(/sprites/bg/${loadout.background || 'bg_forest_camp'}.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          imageRendering: 'pixelated',
        }}
      >
        {/* 야간 전투 명암 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1018]/80 via-[#0d1018]/25 to-[#0d1018]/35 pointer-events-none" />

        {/* 몬스터 HP 바 (우상단) */}
        <div className="relative z-10 px-3 pt-2.5 flex items-center justify-between gap-3">
          <div className="px-2 py-0.5 rounded bg-black/55 border border-[var(--border-pixel)] text-[10px] font-pixel text-[var(--accent-arcane)]">
            LV.{level} {adventurerName}
          </div>
          <div className="w-36 sm:w-44">
            <div className="h-2.5 bg-black/65 rounded-sm border border-[var(--border-pixel)] overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${hpPct}%`,
                  backgroundColor: isDefeated ? 'var(--accent-emerald)' : '#e65555',
                }}
              />
            </div>
          </div>
        </div>

        {/* 영웅 vs 몬스터 대결 레이어 */}
        <div className="relative z-10 px-3 sm:px-6 pb-2 pt-1 flex items-end justify-between gap-2">
          {/* 왼쪽: 내 도트 캐릭터 (장착 의상·머리·무기·펫·이펙트 실시간 반영!) */}
          <div
            className="relative transition-transform duration-150"
            style={{
              transform: heroLunge
                ? 'translateX(26px) translateY(-4px)'
                : phase === 'hit'
                ? 'translateX(-6px)'
                : 'translateX(0px)',
            }}
          >
            <PixelAvatar
              loadout={loadout}
              scale={2.8}
              animate={!reducedMotion}
              showBackground={false}
            />
          </div>

          {/* 중앙: 충돌 슬래시 & 데미지 팝업 */}
          <div className="flex flex-col items-center justify-center self-center min-w-[72px]">
            {burstText && (
              <div
                className="font-pixel text-xs sm:text-sm px-2 py-0.5 rounded bg-black/75 border animate-bounce whitespace-nowrap"
                style={{
                  borderColor:
                    phase === 'hit'
                      ? 'var(--accent-crimson)'
                      : isDefeated
                      ? 'var(--accent-emerald)'
                      : 'var(--accent-gold)',
                  color:
                    phase === 'hit'
                      ? '#ff8c8c'
                      : isDefeated
                      ? '#8ef5b5'
                      : '#ffe466',
                }}
              >
                {burstText}
              </div>
            )}
            {heroLunge && !isDefeated && (
              <div className="mt-1 flex items-center gap-0.5 text-[#ffe466]">
                <Flame size={15} />
                <Sparkles size={14} />
              </div>
            )}
            {phase === 'hit' && monsterLunge && (
              <div className="mt-1 text-[#ff7d7d]">
                <Shield size={16} />
              </div>
            )}
            {isDefeated && (
              <div className="mt-1 inline-flex items-center gap-1 font-pixel text-[11px] text-[var(--accent-emerald)] bg-black/70 px-2 py-0.5 rounded border border-[var(--accent-emerald)]">
                <Skull size={12} /> VICTORY!
              </div>
            )}
          </div>

          {/* 오른쪽: 몬스터 / 보스 */}
          <div
            className="relative pb-2 pr-1 transition-transform duration-150"
            style={{
              transform: monsterLunge
                ? 'translateX(-22px) scaleX(-1)'
                : monsterHit
                ? 'translateX(8px) scaleX(-1)'
                : 'scaleX(-1)',
              filter: monsterHit && !isDefeated ? 'brightness(1.75) saturate(1.4)' : undefined,
            }}
          >
            <PixelBoss
              bossId={monster.id}
              size={92}
              defeated={isDefeated}
              animate={!reducedMotion}
            />
          </div>
        </div>
      </div>

      {/* 하단 실시간 전투 로그 */}
      <div className="text-[11px] text-[var(--text-sub)] flex items-center justify-between gap-2 px-0.5">
        <span className="truncate">{statusLine}</span>
        <span className="font-pixel text-[10px] text-[var(--text-muted)] shrink-0">
          {quest.boss ? 'BOSS' : `STAGE ${quest.stage}`}
        </span>
      </div>
    </div>
  );
};
