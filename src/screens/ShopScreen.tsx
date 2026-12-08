import React, { useState } from 'react';
import { CheckCircle2, Coins, Gift, Lock, ShoppingBag, Sparkles } from 'lucide-react';
import { EquippedLoadout, GameState, ItemCategory } from '../types/rpg';
import { COSMETIC_ITEMS, ITEM_CATEGORY_LABELS, ITEM_MAP, RARITY_META } from '../data/items';
import { getTotalChestCount } from '../lib/gameLogic';
import { ItemPixelIcon, PixelAvatar } from '../components/PixelAvatar';

interface ShopScreenProps {
  state: GameState;
  onPurchase: (itemId: string) => {
    ok: boolean;
    reason?: string;
    bonusUnlocked?: string[];
  };
  onQuickEquip: (category: ItemCategory, itemId: string) => void;
  onOpenChestVault: () => void;
  onPlaySfx: (type: 'click' | 'coin' | 'equip' | 'wrong') => void;
}

const SHOP_CATEGORIES: ('all' | ItemCategory)[] = [
  'all',
  'outfit',
  'headgear',
  'handProp',
  'companion',
  'background',
  'effect',
];

export const ShopScreen: React.FC<ShopScreenProps> = ({
  state,
  onPurchase,
  onQuickEquip,
  onOpenChestVault,
  onPlaySfx,
}) => {
  const [filterCat, setFilterCat] = useState<'all' | ItemCategory>('all');
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);
  const totalChests = getTotalChestCount(state.chests);

  const previewLoadout: EquippedLoadout = (() => {
    if (!previewItemId) return state.equipped;
    const item = ITEM_MAP[previewItemId];
    if (!item) return state.equipped;
    return { ...state.equipped, [item.category]: item.id };
  })();

  const visibleItems = COSMETIC_ITEMS.filter(
    (item) =>
      item.obtainMethod !== 'starter' &&
      (filterCat === 'all' || item.category === filterCat)
  ).sort((a, b) => RARITY_META[a.rarity].order - RARITY_META[b.rarity].order);

  const handleBuy = (itemId: string) => {
    const res = onPurchase(itemId);
    const item = ITEM_MAP[itemId];
    if (res.ok) {
      onPlaySfx('coin');
      const bonusMsg =
        res.bonusUnlocked && res.bonusUnlocked.length > 0
          ? ` (+ 업적 보상 ${res.bonusUnlocked.map((b) => ITEM_MAP[b]?.name).join(', ')} 해금!)`
          : '';
      setToast({ ok: true, text: `[${item?.name}] 구매 완료!${bonusMsg}` });
    } else {
      onPlaySfx('wrong');
      setToast({ ok: false, text: res.reason || '구매할 수 없습니다.' });
    }
    window.setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-5 items-start">
      {/* 좌측: 피팅룸 미리보기 */}
      <div className="pixel-panel p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-pixel text-xs text-[var(--accent-gold)]">PR SHOP</div>
            <h2 className="font-bold text-base mt-0.5">PyRPG 치장 상점</h2>
          </div>
          <div className="px-2.5 py-1 rounded bg-[var(--accent-gold-bg)] border border-[var(--accent-gold)] font-pixel text-sm text-[var(--accent-gold)] flex items-center gap-1.5">
            <Coins size={15} /> {state.coins}G
          </div>
        </div>

        <div className="flex justify-center rounded border-2 border-[var(--border-strong)] bg-[#14171e] overflow-hidden">
          <PixelAvatar
            loadout={previewLoadout}
            scale={5}
            animate={!state.settings.reducedMotion}
          />
        </div>

        <div className="text-xs text-[var(--text-sub)] leading-relaxed">
          {previewItemId ? (
            <div className="space-y-1">
              <div className="text-[var(--accent-gold)] font-semibold">
                미리 착용: {ITEM_MAP[previewItemId]?.name}
              </div>
              <p>{ITEM_MAP[previewItemId]?.description}</p>
            </div>
          ) : (
            '오른쪽 아이템 카드를 누르면 구매 전에 내 캐릭터에 미리 착용해 볼 수 있습니다.'
          )}
        </div>

        {toast && (
          <div
            className="p-2.5 rounded text-xs font-medium border anim-reward-pop"
            style={{
              borderColor: toast.ok ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
              backgroundColor: toast.ok ? 'var(--accent-emerald-bg)' : 'var(--accent-crimson-bg)',
            }}
          >
            {toast.text}
          </div>
        )}
      </div>

      {/* 우측: 아이템 진열대 */}
      <div className="pixel-panel p-5 space-y-4">
        {/* 보물 상자 개봉실 바로가기 배너 */}
        <div className="p-3.5 rounded border-2 border-[var(--accent-gold)] bg-[var(--accent-gold-bg)] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="font-bold text-sm text-[var(--accent-gold)] flex items-center gap-1.5">
              <Gift size={16} /> 보물 상자깡 (일반·레어 제외 · 에픽/유니크/전설 전용!)
            </div>
            <div className="text-xs text-[var(--text-sub)]">
              일반·레어는 아래 상점에서 직접 구매하고, 에픽·유니크·전설은 상자깡으로 뽑으세요! (보유 상자: 일반 {state.chests.normal} · 보스 {state.chests.mid_boss} · 왕실 {state.chests.stage_boss})
            </div>
          </div>
          <button
            className="pixel-btn pixel-btn-primary px-3.5 py-2 text-xs"
            onClick={() => {
              onPlaySfx('click');
              onOpenChestVault();
            }}
          >
            <Gift size={14} /> 상자 열기 / 구매 ({totalChests})
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SHOP_CATEGORIES.map((cat) => {
            const active = filterCat === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  onPlaySfx('click');
                  setFilterCat(cat);
                }}
                className="px-3 py-1.5 rounded text-xs font-semibold border-2 transition-colors"
                style={{
                  borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                  backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                }}
              >
                {cat === 'all' ? '전체' : ITEM_CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleItems.map((item) => {
            const owned = state.ownedItems.includes(item.id);
            const isPreviewing = previewItemId === item.id;
            const isShopItem = item.obtainMethod === 'shop';
            const canAfford = state.coins >= item.price;
            const rm = RARITY_META[item.rarity];

            return (
              <div
                key={item.id}
                onClick={() => {
                  onPlaySfx('click');
                  setPreviewItemId(item.id);
                }}
                className="p-3.5 rounded border-2 flex flex-col justify-between gap-3 cursor-pointer transition-colors"
                style={{
                  borderColor: isPreviewing ? 'var(--accent-gold)' : rm.border,
                  background: isPreviewing ? rm.bg : 'var(--bg-card)',
                  boxShadow: rm.order >= 4 ? rm.glow : undefined,
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-16 h-16 shrink-0 rounded bg-[#14171e] border flex items-center justify-center"
                    style={{ borderColor: rm.border }}
                  >
                    <ItemPixelIcon itemId={item.id} category={item.category} size={54} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className="font-pixel text-[10px] px-1.5 py-0.5 rounded shrink-0"
                          style={{ backgroundColor: rm.color, color: '#14151a' }}
                        >
                          {rm.label}
                        </span>
                        <span className="font-semibold text-sm truncate">{item.name}</span>
                      </div>
                      <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                        {ITEM_CATEGORY_LABELS[item.category]}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                      {item.description}
                    </p>
                    {item.effectNote && (
                      <div className="text-[11px] font-medium" style={{ color: rm.color }}>
                        ✦ {item.effectNote}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                  {owned ? (
                    <>
                      <span className="text-xs text-[var(--accent-emerald)] inline-flex items-center gap-1 font-medium">
                        <CheckCircle2 size={14} /> 보유 중
                      </span>
                      <button
                        className="pixel-btn px-3 py-1 text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlaySfx('equip');
                          onQuickEquip(item.category, item.id);
                          setToast({ ok: true, text: `[${item.name}] 바로 장착했습니다.` });
                          window.setTimeout(() => setToast(null), 2000);
                        }}
                      >
                        <Sparkles size={12} /> 바로 장착
                      </button>
                    </>
                  ) : isShopItem ? (
                    <>
                      <span className="font-pixel text-sm text-[var(--accent-gold)]">
                        {item.price}G
                      </span>
                      <button
                        className="pixel-btn pixel-btn-primary px-3 py-1.5 text-xs"
                        disabled={!canAfford}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBuy(item.id);
                        }}
                      >
                        <ShoppingBag size={13} /> {canAfford ? '구매하기' : '코인 부족'}
                      </button>
                    </>
                  ) : (
                    <span className="text-xs text-[var(--accent-arcane)] inline-flex items-center gap-1">
                      <Lock size={13} /> {item.unlockHint}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
