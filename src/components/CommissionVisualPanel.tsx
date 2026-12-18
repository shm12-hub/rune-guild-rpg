import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Package,
  Shield,
  Sparkles,
  Swords,
  AlertTriangle,
  MapPin,
} from 'lucide-react';
import { CommissionDefinition } from '../data/commissions';
import { EquippedLoadout } from '../types/rpg';
import { CommissionVisualResult } from '../lib/commissionRunner';
import { PixelAvatar } from './PixelAvatar';

interface CommissionVisualPanelProps {
  commission: CommissionDefinition;
  result: CommissionVisualResult | null;
  loadout: EquippedLoadout;
  hasCounterShield: boolean;
  reducedMotion: boolean;
  onSelectDispatchVillage?: (village: string) => void;
  selectedDispatchVillage?: string | null;
}

const INTENT_LABELS: Record<string, { text: string; color: string }> = {
  charge: { text: '다음 턴 돌진 예고!', color: '#ff8f5c' },
  open: { text: '갑옷 틈이 열림!', color: '#7ef5b5' },
  guard: { text: '단단한 방어 태세', color: '#9bb4d8' },
};

const ACTION_LABELS: Record<string, string> = {
  defend: '방어 (defend)',
  attack: '공격 (attack)',
  wait: '대기 (wait)',
  counter: '방패 반격 (counter)',
};

export const CommissionVisualPanel: React.FC<CommissionVisualPanelProps> = ({
  commission,
  result,
  loadout,
  hasCounterShield,
  reducedMotion,
  onSelectDispatchVillage,
  selectedDispatchVillage,
}) => {
  const [activeLightKey, setActiveLightKey] = useState<string>(
    commission.kind === 'js_lighthouse_event' ? 'btn-fog' : 'fog'
  );
  const [armorySimulatedBorrowed, setArmorySimulatedBorrowed] = useState<boolean>(false);

  useEffect(() => {
    setActiveLightKey(commission.kind === 'js_lighthouse_event' ? 'btn-fog' : 'fog');
    setArmorySimulatedBorrowed(false);
  }, [commission.id, commission.kind]);

  // 1) Python: 모험가 등록증 발급 (비전투 — 등록증 카드)
  if (commission.kind === 'py_registry') {
    const reg = result?.registry;
    const isReady = reg?.ready === true;
    return (
      <div className="pixel-panel p-4 space-y-3 bg-gradient-to-br from-[#1b2130] to-[#141824]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-pixel text-[var(--accent-gold)]">GUILD ADVENTURER ID</span>
          <span
            className="px-2 py-0.5 rounded font-pixel text-[11px]"
            style={{
              backgroundColor: result?.passed ? 'var(--accent-emerald-bg)' : 'rgba(255,255,255,0.06)',
              color: result?.passed ? 'var(--accent-emerald)' : 'var(--text-muted)',
            }}
          >
            {result?.passed ? '발급 승인' : '작성 대기'}
          </span>
        </div>

        <div className="rounded-md border-2 border-[#6e5c39] bg-[#1d1c24] p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="rounded border-2 border-[#49536b] bg-[#12151f] overflow-hidden shrink-0">
            <PixelAvatar loadout={loadout} scale={2.4} animate={!reducedMotion} showBackground={false} />
          </div>

          <div className="flex-1 w-full space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <span className="text-xs text-[var(--text-muted)]">모험가 이름 (name)</span>
              <span className="font-bold text-[var(--text-main)]">
                {reg?.name ?? '— (미입력)'}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <span className="text-xs text-[var(--text-muted)]">등록 레벨 (level)</span>
              <span className="font-pixel text-[var(--accent-gold)]">
                {reg?.level != null ? `LV.${reg.level}` : '—'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[var(--text-muted)]">출동 상태 (ready)</span>
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded border"
                style={{
                  borderColor: isReady ? 'var(--accent-emerald)' : '#8a5a3b',
                  backgroundColor: isReady ? 'var(--accent-emerald-bg)' : 'rgba(138,90,59,0.2)',
                  color: isReady ? 'var(--accent-emerald)' : '#ffb88a',
                }}
              >
                {reg ? (isReady ? '출동 가능 (True)' : `대기 중 (${String(reg.ready)})`) : '실행 전'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2) Python: 멈춘 광산 수레 (비전투 — 화물 적재 시각화)
  if (commission.kind === 'py_mine_cart') {
    const cart = result?.mineCart;
    const expected = cart?.expected ?? ['철광석', '석탄', '수정'];
    const loaded = cart?.loaded ?? [];
    const departed = Boolean(result?.passed);

    return (
      <div className="pixel-panel p-4 space-y-3 bg-[#171b26]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-pixel text-[#ffbe73] inline-flex items-center gap-1.5">
            <Package size={14} /> 광산 레일 · 화물 적재 현황
          </span>
          <span className="text-[11px] text-[var(--text-sub)]">
            적재 {loaded.length} / 목표 {expected.length}
          </span>
        </div>

        {/* 수레 시각 영역 */}
        <div
          className="rounded border-2 border-[#475066] bg-[#111520] p-4 space-y-3 transition-transform duration-300"
          style={{
            transform: departed && !reducedMotion ? 'translateX(12px)' : 'none',
            borderColor: departed ? 'var(--accent-emerald)' : '#475066',
          }}
        >
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {expected.map((expItem, idx) => {
              const got = loaded[idx];
              const isMatch = got === expItem;
              return (
                <div
                  key={`${expItem}-${idx}`}
                  className="rounded border-2 p-2.5 text-center space-y-1"
                  style={{
                    borderColor: isMatch
                      ? 'var(--accent-emerald)'
                      : got
                      ? '#d98c38'
                      : 'var(--border-subtle)',
                    backgroundColor: isMatch
                      ? 'rgba(32, 74, 54, 0.45)'
                      : got
                      ? 'rgba(74, 46, 24, 0.4)'
                      : 'rgba(255,255,255,0.03)',
                  }}
                >
                  <div className="text-[10px] font-pixel text-[var(--text-muted)]">
                    {idx + 1}번 칸
                  </div>
                  <div className="text-xs font-bold text-[var(--text-main)]">
                    {got ? got : '비어 있음'}
                  </div>
                  <div className="text-[10px] text-[var(--text-sub)]">
                    {isMatch ? '적재 완료' : `목표: ${expItem}`}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 광산 레일 바 */}
          <div className="flex items-center justify-between border-t-4 border-dashed border-[#5c657a] pt-2 text-xs">
            <span className="text-[var(--text-muted)]">
              {departed ? '🚂 수레가 화물을 싣고 출발했습니다!' : '⛓️ 화물이 모두 실려야 수레가 출발합니다.'}
            </span>
            <span className="font-pixel text-[11px] text-[var(--accent-gold)]">
              {loaded.length}/{expected.length}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 3) Python & JS: 돌갑옷 순찰대 (턴제 예고 전투 + 방패 반격 강화 연동)
  if (commission.kind === 'py_patrol' || commission.kind === 'js_patrol') {
    const patrol = result?.patrol;
    const previewIntents = patrol?.intents ?? ['charge', 'open', 'guard', 'open'];
    return (
      <div className="pixel-panel p-4 space-y-3 bg-gradient-to-b from-[#1a1f2d] to-[#131722]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-pixel text-[#ff9e64] inline-flex items-center gap-1.5">
            <Swords size={14} /> 돌갑옷 순찰대 · 턴제 전장
          </span>
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px]"
            style={{
              borderColor: hasCounterShield ? 'var(--accent-gold)' : 'var(--border-strong)',
              backgroundColor: hasCounterShield ? 'var(--accent-gold-bg)' : 'rgba(255,255,255,0.04)',
              color: hasCounterShield ? 'var(--accent-gold)' : 'var(--text-sub)',
            }}
          >
            <Shield size={12} />
            {hasCounterShield ? '반격 강화 방패 장착 중' : '기본 방패 장착'}
          </span>
        </div>

        {/* 영웅 vs 순찰대 HP 요약 */}
        <div className="rounded border border-white/10 bg-black/30 p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded bg-[#111520] border border-white/10 overflow-hidden">
              <PixelAvatar loadout={loadout} scale={1.9} animate={!reducedMotion} showBackground={false} />
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--text-main)]">내 캐릭터</div>
              <div className="text-xs font-pixel text-[var(--accent-emerald)]">
                HP {patrol ? patrol.heroHp : 3} / 3
              </div>
            </div>
          </div>

          <div className="text-xs font-pixel text-[var(--text-muted)]">VS</div>

          <div className="text-right">
            <div className="text-xs font-bold text-[#ffb47a]">돌갑옷 순찰대</div>
            <div className="text-xs font-pixel text-[#ff7b7b]">
              HP {patrol ? patrol.enemyHp : 2} / 2
            </div>
          </div>
        </div>

        {/* 턴별 예고 -> 내 코드 행동 -> 결과 로그 */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold text-[var(--text-sub)]">
            {patrol ? '턴별 실행 결과' : '예정된 적 행동 순서 (실행하면 내 코드가 턴마다 대응합니다)'}
          </div>
          {patrol ? (
            patrol.turns.map((t) => {
              const intentMeta = INTENT_LABELS[t.enemyIntent] ?? {
                text: t.enemyIntent,
                color: '#ccc',
              };
              return (
                <div
                  key={t.turn}
                  className="rounded border border-white/10 bg-black/25 px-3 py-2 text-xs space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-pixel text-[11px] text-[var(--accent-gold)]">
                      TURN {t.turn}
                    </span>
                    <span style={{ color: intentMeta.color }} className="font-semibold">
                      적 예고: {intentMeta.text} ({t.enemyIntent})
                    </span>
                    {t.canCounterBefore && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)]">
                        반격 가능!
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--text-main)]">
                    <span>
                      내 선택: <strong>{ACTION_LABELS[t.playerAction] ?? t.playerAction}</strong>
                    </span>
                    <span className="text-[11px] text-[var(--text-sub)]">{t.outcome}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {previewIntents.map((intent, i) => (
                <span
                  key={`${intent}-${i}`}
                  className="text-xs px-2.5 py-1 rounded border border-white/10 bg-black/25"
                  style={{ color: INTENT_LABELS[intent]?.color }}
                >
                  {i + 1}턴: {intent}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 4) SQL: 보급 마차 출동 (표 + 인터랙티브 마을 지도 & 첫 출동 마을 선택!)
  if (commission.kind === 'sql_supply') {
    const sup = result?.sqlSupply;
    const allVillages = sup?.allVillagesMeta ?? [
      { village: '북부마을', region: '북부', stock: 10, needed: 50, x: 24, y: 24 },
      { village: '동부마을', region: '동부', stock: 30, needed: 60, x: 76, y: 36 },
      { village: '서부마을', region: '서부', stock: 20, needed: 50, x: 22, y: 68 },
      { village: '남부마을', region: '남부', stock: 45, needed: 40, x: 64, y: 76 },
    ];
    const resultMap = new Map((sup?.villages ?? []).map((v, idx) => [v.village, { ...v, rank: idx + 1 }]));

    return (
      <div className="pixel-panel p-4 space-y-3 bg-[#151b26]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-pixel text-[#8ce4ff] inline-flex items-center gap-1.5">
            <Compass size={14} /> 길드 보급 지도 · 조회 결과
          </span>
          {selectedDispatchVillage && (
            <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)]">
              첫 출동: {selectedDispatchVillage}
            </span>
          )}
        </div>

        {/* 픽셀 지역 지도 */}
        <div className="relative h-48 rounded border-2 border-[#3f4d66] bg-[radial-gradient(circle_at_50%_50%,#212e42,#131926)] overflow-hidden">
          {allVillages.map((v) => {
            const matched = resultMap.get(v.village);
            const isSelected = selectedDispatchVillage === v.village;
            const canPick = Boolean(result?.passed && matched);
            return (
              <button
                key={v.village}
                type="button"
                disabled={!canPick}
                onClick={() => canPick && onSelectDispatchVillage?.(v.village)}
                style={{ left: `${v.x}%`, top: `${v.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded border-2 px-2.5 py-1.5 text-left transition-all ${
                  canPick ? 'cursor-pointer hover:scale-105' : 'cursor-default'
                }`}
              >
                <div
                  className="rounded px-1.5 py-1 text-[11px]"
                  style={{
                    backgroundColor: isSelected
                      ? 'rgba(46, 184, 114, 0.35)'
                      : matched
                      ? 'rgba(230, 145, 56, 0.28)'
                      : 'rgba(18, 22, 32, 0.78)',
                    border: `1px solid ${
                      isSelected ? '#7ef5b5' : matched ? '#f2b84b' : '#4a5568'
                    }`,
                  }}
                >
                  <div className="font-bold text-[var(--text-main)] inline-flex items-center gap-1">
                    <MapPin size={11} className={matched ? 'text-[#ffd47a]' : 'text-[var(--text-muted)]'} />
                    {v.village}
                  </div>
                  <div className="text-[10px] text-[var(--text-sub)]">
                    {matched ? `순위 #${matched.rank} · 부족 ${matched.shortage}` : `재고 ${v.stock}/${v.needed}`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {result?.passed && (
          <div className="rounded border border-[var(--accent-gold)] bg-[var(--accent-gold-bg)] px-3 py-2 text-xs text-[var(--text-main)]">
            {selectedDispatchVillage
              ? `🚚 보급 마차가 '${selectedDispatchVillage}'으로 먼저 출발하도록 지정했어요!`
              : '👆 조회에 성공했어요! 지도에서 보급 마차를 먼저 보낼 마을을 클릭해 선택해 보세요.'}
          </div>
        )}

        {/* SQL 조회 표 */}
        {sup && sup.columns.length > 0 && (
          <div className="overflow-x-auto rounded border border-white/10">
            <table className="w-full text-xs text-left">
              <thead className="bg-black/40 text-[var(--text-sub)]">
                <tr>
                  {sup.columns.map((col, idx) => (
                    <th key={idx} className="px-2.5 py-1.5 font-mono">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sup.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="border-t border-white/10">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-2.5 py-1.5 font-mono text-[var(--text-main)]">
                        {String(cell ?? '')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  // 5) JavaScript: 안개 낀 등대 (입문: 날씨 / 초급: 버튼 연결)
  if (commission.kind === 'js_lighthouse_basic' || commission.kind === 'js_lighthouse_event') {
    const lh = result?.lighthouse;
    const isEvent = commission.kind === 'js_lighthouse_event';
    const currentSignal = lh?.results[activeLightKey] ?? 'white';
    const beamColor =
      currentSignal === 'amber'
        ? '#ffb84d'
        : currentSignal === 'red'
        ? '#ff5c5c'
        : '#f2f7ff';
    const optionsList = isEvent
      ? [
          { key: 'btn-fog', label: '안개 버튼 (btn-fog)' },
          { key: 'btn-storm', label: '폭풍 버튼 (btn-storm)' },
          { key: 'btn-clear', label: '맑음 버튼 (btn-clear)' },
        ]
      : [
          { key: 'fog', label: '안개 (fog)' },
          { key: 'storm', label: '폭풍 (storm)' },
          { key: 'clear', label: '맑음 (clear)' },
        ];

    return (
      <div className="pixel-panel p-4 space-y-3 bg-[#111927]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-pixel text-[#ffd47a]">🏮 안개 낀 항구 등대</span>
          <span className="font-mono text-[11px] text-[var(--text-sub)]">
            현재 신호: <strong>{currentSignal}</strong>
          </span>
        </div>

        {/* 등대 빔 시각 연출 */}
        <div className="relative h-36 rounded border border-white/10 bg-[#0c1320] flex items-center justify-center overflow-hidden">
          <div
            className="absolute w-64 h-24 rounded-full blur-2xl opacity-40 transition-colors duration-300"
            style={{ backgroundColor: beamColor }}
          />
          <div className="relative z-10 flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full border-2 border-white/60 shadow-lg transition-colors duration-300"
              style={{ backgroundColor: beamColor, boxShadow: `0 0 24px ${beamColor}` }}
            />
            <div className="w-10 h-16 bg-[#3d475c] border-2 border-[#6e7b96] mt-1 rounded-t-sm flex flex-col items-center justify-around py-1">
              <div className="w-5 h-1.5 bg-[#d4574e]" />
              <div className="w-6 h-1.5 bg-[#e6edf7]" />
            </div>
          </div>
        </div>

        {/* 날씨 / 제어판 인터랙티브 버튼 */}
        <div className="flex flex-wrap gap-1.5">
          {optionsList.map((opt) => {
            const active = activeLightKey === opt.key;
            const sig = lh?.results[opt.key];
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setActiveLightKey(opt.key)}
                className="pixel-btn px-2.5 py-1.5 text-xs"
                style={{
                  borderColor: active ? 'var(--accent-gold)' : undefined,
                  color: active ? 'var(--accent-gold)' : undefined,
                }}
              >
                {opt.label}
                {sig ? ` → ${sig}` : ''}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 6) HTML·CSS: 길드 공고판 복구 (실시간 샌드박스 미리보기)
  if (commission.kind === 'html_noticeboard') {
    const htmlCode = result?.htmlBoard?.html ?? commission.starterCode;
    return (
      <div className="pixel-panel p-4 space-y-2.5 bg-[#151a26]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-pixel text-[var(--accent-gold)]">📋 길드 공고판 미리보기</span>
          <span className="text-[11px] text-[var(--text-sub)]">
            {result?.htmlBoard ? `공고 항목 ${result.htmlBoard.itemCount}개` : '실행하여 확인'}
          </span>
        </div>
        <iframe
          title="길드 공고판 미리보기"
          srcDoc={htmlCode}
          sandbox=""
          className="w-full h-52 rounded border-2 border-[var(--border-pixel)] bg-[#1c202c]"
        />
      </div>
    );
  }

  // 7) Python Lib: 채굴 보고서 (막대그래프 + 순위표)
  if (commission.kind === 'py_mining_report') {
    const rep = result?.miningReport;
    const totals = rep?.totals ?? {};
    const ranking = rep?.ranking ?? [];
    const maxVal = Math.max(1, ...Object.values(totals));

    return (
      <div className="pixel-panel p-4 space-y-3 bg-[#151b26]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-pixel text-[#8ce4ff]">📊 길드 구역별 채굴 보고서</span>
          <span className="text-[11px] text-[var(--text-sub)]">
            {ranking.length > 0 ? `순위: ${ranking.join(' > ')}` : '실행하여 보고서 갱신'}
          </span>
        </div>

        <div className="space-y-2">
          {(ranking.length > 0 ? ranking : Object.keys(totals)).map((zone, idx) => {
            const val = totals[zone] ?? 0;
            return (
              <div key={zone} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[var(--text-main)]">
                    #{idx + 1} {zone} 구역
                  </span>
                  <span className="font-mono text-[var(--accent-gold)]">{val}t</span>
                </div>
                <div className="h-3 rounded bg-black/40 border border-white/10 overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${Math.round((val / maxVal) * 100)}%`,
                      backgroundColor: idx === 0 ? '#f2b84b' : '#5aa6e8',
                    }}
                  />
                </div>
              </div>
            );
          })}
          {Object.keys(totals).length === 0 && (
            <div className="text-xs text-[var(--text-muted)] py-6 text-center">
              코드를 실행하면 계산된 구역별 채굴량과 순위가 이곳에 표시됩니다.
            </div>
          )}
        </div>
      </div>
    );
  }

  // 8) Java: 길드 장비 보급창 (규칙 검증 + 상태 시뮬레이션)
  if (commission.kind === 'java_armory') {
    const arm = result?.javaArmory;
    const checks = [
      { label: 'Equipment 클래스 선언', ok: arm?.hasClass },
      { label: 'boolean available 상태 필드', ok: arm?.hasAvailableField },
      { label: 'borrow() 대여 시 available = false', ok: arm?.hasBorrow },
      { label: 'returnItem() 반납 시 available = true', ok: arm?.hasReturn },
    ];
    return (
      <div className="pixel-panel p-4 space-y-3 bg-[#151a25]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-pixel text-[#ffd47a]">🗡️ 길드 장비 보급창 (구조 검증)</span>
          <span className="text-[11px] text-[var(--text-muted)]">정적 규칙 검증</span>
        </div>

        <div className="space-y-1.5">
          {checks.map((c) => (
            <div
              key={c.label}
              className="flex items-center justify-between rounded border border-white/10 bg-black/25 px-3 py-2 text-xs"
            >
              <span>{c.label}</span>
              {c.ok ? (
                <span className="text-[var(--accent-emerald)] inline-flex items-center gap-1">
                  <CheckCircle2 size={13} /> 확인됨
                </span>
              ) : (
                <span className="text-[var(--text-muted)] inline-flex items-center gap-1">
                  <AlertTriangle size={13} /> 미확인
                </span>
              )}
            </div>
          ))}
        </div>

        {result?.passed && (
          <div className="rounded border border-[var(--accent-emerald)] bg-[var(--accent-emerald-bg)] p-3 flex items-center justify-between gap-2 text-xs">
            <div>
              <strong>길드 강철 방패</strong> · 현재 상태:{' '}
              <span className="font-mono">
                available = {armorySimulatedBorrowed ? 'false (대여 중)' : 'true (대여 가능)'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setArmorySimulatedBorrowed((v) => !v)}
              className="pixel-btn px-2.5 py-1 text-xs"
            >
              {armorySimulatedBorrowed ? 'returnItem() 반납' : 'borrow() 대여'}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pixel-panel p-4 text-xs text-[var(--text-muted)] flex items-center gap-2">
      <Sparkles size={14} /> 코드를 실행하면 결과가 여기에 표시됩니다.
    </div>
  );
};
