import React, { useState } from 'react';
import { Coins, Gift, Sparkles, X } from 'lucide-react';
import { ChestOpenResult, ChestType, GameState, ItemCategory, ItemRarity } from '../types/rpg';
import { CHEST_META, ITEM_CATEGORY_LABELS, ITEM_MAP, RARITY_META } from '../data/items';
import { PixelChest } from './PixelChest';
import { ItemPixelIcon } from './PixelAvatar';
import { SoundEffectType } from '../lib/sound';

interface ChestModalProps {
  state: GameState;
  initialChestType?: ChestType;
  onClose: () => void;
  onOpenChest: (type: ChestType) => {
    ok: boolean;
    reason?: string;
    result?: ChestOpenResult;
  };
  onBuyNormalChest: () => { ok: boolean; reason?: string };
  onQuickEquip: (category: ItemCategory, itemId: string) => void;
  onPlaySfx: (sfx: SoundEffectType) => void;
}

const CHEST_TYPES: ChestType[] = ['normal', 'mid_boss', 'stage_boss'];
const RARITY_LIST: ItemRarity[] = ['common', 'rare', 'epic', 'unique', 'legendary'];

export const ChestModal: React.FC<ChestModalProps> = ({
  state,
  initialChestType,
  onClose,
  onOpenChest,
  onBuyNormalChest,
  onQuickEquip,
  onPlaySfx,
}) => {
  const defaultType: ChestType =
    initialChestType ??
    (state.chests.stage_boss > 0
      ? 'stage_boss'
      : state.chests.mid_boss > 0
      ? 'mid_boss'
      : 'normal');

  const [selectedType, setSelectedType] = useState<ChestType>(defaultType);
  const [shaking, setShaking] = useState(false);
  const [lastResult, setLastResult] = useState<ChestOpenResult | null>(null);
  const [notice, setNotice] = useState('');

  const selectedMeta = CHEST_META[selectedType];
  const selectedCount = state.chests[selectedType] ?? 0;

  const handleOpen = () => {
    if (shaking || selectedCount <= 0) return;
    setNotice('');
    setLastResult(null);
    setShaking(true);
    onPlaySfx('click');

    const delay = state.settings.reducedMotion ? 80 : 520;
    window.setTimeout(() => {
      const res = onOpenChest(selectedType);
      setShaking(false);
      if (!res.ok || !res.result) {
        setNotice(res.reason || '상자를 열 수 없습니다.');
        return;
      }
      setLastResult(res.result);
      if (res.result.rarity === 'legendary') {
        onPlaySfx('chest_legendary');
      } else if (res.result.rarity === 'unique') {
        onPlaySfx('chest_unique');
      } else {
        onPlaySfx('chest_open');
      }
    }, delay);
  };

  const handleBuy = () => {
    const res = onBuyNormalChest();
    if (res.ok) {
      onPlaySfx('coin');
      setSelectedType('normal');
      setNotice('일반 보물 상자 1개를 구매했습니다!');
    } else {
      onPlaySfx('wrong');
      setNotice(res.reason || '구매할 수 없습니다.');
    }
  };

  const resultItem = lastResult ? ITEM_MAP[lastResult.itemId] : null;
  const resultRarity = lastResult ? RARITY_META[lastResult.rarity] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="보물 상자 개봉실"
    >
      <div className="pixel-panel w-full max-w-3xl max-h-[92vh] overflow-y-auto p-5 space-y-5">
        {/* 상단 헤더 */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div className="flex items-center gap-2">
            <Gift size={18} style={{ color: 'var(--accent-gold)' }} />
            <div>
              <div className="font-pixel text-xs text-[var(--accent-gold)]">TREASURE VAULT</div>
              <h2 className="font-bold text-base">PyRPG 보물 상자 개봉실</h2>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-pixel text-xs px-2.5 py-1 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] inline-flex items-center gap-1">
              <Coins size={13} /> {state.coins}G
            </span>
            <button className="pixel-btn p-1.5" onClick={onClose} aria-label="닫기">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* 3종 상자 선택 탭 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CHEST_TYPES.map((ct) => {
            const meta = CHEST_META[ct];
            const cnt = state.chests[ct] ?? 0;
            const active = selectedType === ct;
            return (
              <button
                key={ct}
                onClick={() => {
                  onPlaySfx('click');
                  setSelectedType(ct);
                  setLastResult(null);
                  setNotice('');
                }}
                className="p-3 rounded border-2 text-left flex items-center gap-3 transition-colors"
                style={{
                  borderColor: active ? meta.color : 'var(--border-subtle)',
                  backgroundColor: active ? 'rgba(255,255,255,0.06)' : 'var(--bg-card)',
                }}
              >
                <PixelChest type={ct} size={46} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold truncate" style={{ color: meta.color }}>
                    {meta.name}
                  </div>
                  <div className="font-pixel text-sm mt-0.5">보유 {cnt}개</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 중앙 개봉 무대 */}
        <div className="pixel-card p-5 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5 items-center">
          <div className="flex flex-col items-center justify-center gap-3 py-2">
            <PixelChest
              type={selectedType}
              size={128}
              shaking={shaking}
              opened={Boolean(lastResult)}
              glowColor={resultRarity?.color}
            />
            <div className="flex flex-wrap justify-center gap-2 w-full">
              <button
                className="pixel-btn pixel-btn-primary px-5 py-2.5 text-sm flex-1"
                disabled={shaking || selectedCount <= 0}
                onClick={handleOpen}
              >
                <Gift size={15} />
                {shaking ? '개봉 중...' : selectedCount > 0 ? '상자 열기' : '상자 없음'}
              </button>
            </div>
            {selectedType === 'normal' && (
              <button
                className="pixel-btn px-3 py-1.5 text-xs w-full"
                disabled={shaking || state.coins < (CHEST_META.normal.shopPrice ?? 80)}
                onClick={handleBuy}
              >
                <Coins size={13} /> 일반 상자 1개 구매 ({CHEST_META.normal.shopPrice}G)
              </button>
            )}
          </div>

          {/* 우측: 결과 표시 또는 확률표 */}
          <div className="space-y-3">
            {lastResult && resultItem && resultRarity ? (
              <div
                className="p-4 rounded border-2 space-y-3 anim-reward-pop"
                style={{
                  borderColor: resultRarity.border,
                  background: resultRarity.bg,
                  boxShadow: resultRarity.glow,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-pixel text-xs px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: resultRarity.color,
                      color: '#14151a',
                    }}
                  >
                    ★ {resultRarity.label} 등급
                  </span>
                  <span className="text-xs text-[var(--text-sub)]">
                    {ITEM_CATEGORY_LABELS[resultItem.category]}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded bg-[#14171e] border-2 flex items-center justify-center shrink-0" style={{ borderColor: resultRarity.border }}>
                    <ItemPixelIcon itemId={resultItem.id} category={resultItem.category} size={64} />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="font-bold text-base">{resultItem.name}</div>
                    <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                      {resultItem.description}
                    </p>
                    {resultItem.effectNote && (
                      <div className="text-xs font-semibold" style={{ color: resultRarity.color }}>
                        특수 이펙트: {resultItem.effectNote}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                  {lastResult.isDuplicate ? (
                    <span className="text-xs text-[var(--accent-gold)] font-semibold">
                      이미 보유한 아이템 → 자동 분해 +{lastResult.refundCoins}G 환급!
                    </span>
                  ) : (
                    <span className="text-xs text-[var(--accent-emerald)] font-semibold">
                      새 아이템 획득! 도감에 등록되었습니다.
                    </span>
                  )}

                  <button
                    className="pixel-btn pixel-btn-primary px-3 py-1.5 text-xs"
                    onClick={() => {
                      onPlaySfx('equip');
                      onQuickEquip(resultItem.category, resultItem.id);
                      setNotice(`[${resultItem.name}] 바로 장착했습니다!`);
                    }}
                  >
                    <Sparkles size={13} /> 바로 장착
                  </button>
                </div>

                {lastResult.bonusUnlocked.length > 0 && (
                  <div className="text-xs text-[var(--accent-gold)]">
                    ★ 수집 업적 보너스 해금: {lastResult.bonusUnlocked.map((id) => ITEM_MAP[id]?.name).join(', ')}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <div className="font-bold text-sm" style={{ color: selectedMeta.color }}>
                    {selectedMeta.name}
                  </div>
                  <p className="text-xs text-[var(--text-sub)] mt-0.5">{selectedMeta.subtitle}</p>
                </div>

                {/* 투명한 5등급 확률표 */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                    등급별 등장 확률 (중복 획득 시 등급별 코인 자동 환급)
                  </div>
                  {RARITY_LIST.map((r) => {
                    const rm = RARITY_META[r];
                    const pct = selectedMeta.rates[r];
                    return (
                      <div key={r} className="flex items-center gap-2 text-xs">
                        <span className="w-12 font-semibold" style={{ color: rm.color }}>
                          {rm.label}
                        </span>
                        <div className="flex-1 h-2 bg-black/40 rounded-sm overflow-hidden">
                          <div
                            className="h-full"
                            style={{ width: `${Math.min(100, pct)}%`, backgroundColor: rm.color }}
                          />
                        </div>
                        <span className="w-12 text-right font-mono text-[11px] text-[var(--text-sub)]">
                          {pct}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {notice && <div className="text-xs text-[var(--accent-emerald)] font-medium">{notice}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};
