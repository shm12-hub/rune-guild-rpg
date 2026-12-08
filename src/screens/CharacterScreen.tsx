import React, { useEffect, useState } from 'react';
import { Check, Eye, Lock, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import { EquippedLoadout, GameState, ItemCategory, ItemRarity } from '../types/rpg';
import { COSMETIC_ITEMS, ITEM_CATEGORY_LABELS, ITEM_MAP, RARITY_META } from '../data/items';
import { getLevelInfo, sanitizeEquippedLoadout } from '../lib/gameLogic';
import { ItemPixelIcon, PixelAvatar } from '../components/PixelAvatar';
import { APPEARANCE_PRESETS, AppearancePresetId } from '../components/pixelSprites';

interface CharacterScreenProps {
  state: GameState;
  onSaveLoadout: (loadout: EquippedLoadout) => void;
  onUpdateName: (name: string) => void;
  onGoShop: () => void;
  onPlaySfx: (type: 'click' | 'equip') => void;
}

const CATEGORIES: ItemCategory[] = [
  'outfit',
  'headgear',
  'handProp',
  'companion',
  'background',
  'effect',
];

export const CharacterScreen: React.FC<CharacterScreenProps> = ({
  state,
  onSaveLoadout,
  onUpdateName,
  onGoShop,
  onPlaySfx,
}) => {
  const [activeCategory, setActiveCategory] = useState<ItemCategory>('outfit');
  const [rarityFilter, setRarityFilter] = useState<'all' | ItemRarity>('all');
  const [previewLoadout, setPreviewLoadout] = useState<EquippedLoadout>(state.equipped);
  const [nameInput, setNameInput] = useState(state.adventurerName);
  const [savedNotice, setSavedNotice] = useState('');

  // 외부(보물 상자 바로 장착 · 클라우드 복원)에서 실제 장착 상태가 바뀌면 미리보기도 동기화
  useEffect(() => {
    setPreviewLoadout(state.equipped);
  }, [state.equipped]);

  useEffect(() => {
    setNameInput(state.adventurerName);
  }, [state.adventurerName]);

  const showNotice = (msg: string) => {
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(''), 2200);
  };

  const levelInfo = getLevelInfo(state.xp);
  const itemsInCategory = COSMETIC_ITEMS.filter(
    (i) => i.category === activeCategory && (rarityFilter === 'all' || i.rarity === rarityFilter)
  ).sort((a, b) => RARITY_META[a.rarity].order - RARITY_META[b.rarity].order);

  // 현재 미리보기 중인 미보유 슬롯 목록을 정확히 추적
  const unownedPreviewSlots = CATEGORIES.map((cat) => {
    const id = previewLoadout[cat];
    if (!id || state.ownedItems.includes(id)) return null;
    return {
      category: cat,
      itemId: id,
      itemName: ITEM_MAP[id]?.name ?? id,
    };
  }).filter(Boolean) as { category: ItemCategory; itemId: string; itemName: string }[];

  const isPreviewingUnowned = unownedPreviewSlots.length > 0;

  const handleSelectItem = (category: ItemCategory, itemId: string | null) => {
    onPlaySfx('equip');
    const isOwnedOrEmpty = itemId === null || state.ownedItems.includes(itemId);

    if (isOwnedOrEmpty) {
      // 보유 아이템 또는 착용 해제 클릭 -> 다른 탭의 미보유 미리보기에 막히지 않고 즉시 장착 & 저장!
      const nextEquipped = sanitizeEquippedLoadout(
        {
          ...state.equipped,
          [category]: itemId,
        },
        state.ownedItems
      );
      onSaveLoadout(nextEquipped);
      setPreviewLoadout((prev) => ({
        ...prev,
        [category]: itemId,
      }));
      const label = itemId ? ITEM_MAP[itemId]?.name ?? '아이템' : `${ITEM_CATEGORY_LABELS[category]} 해제`;
      showNotice(itemId ? `[${label}] 장착 완료! (자동 저장)` : `[${label}] 저장 완료!`);
    } else {
      // 미보유 아이템은 순수 미리 입어보기만 반영
      setPreviewLoadout((prev) => ({
        ...prev,
        [category]: itemId,
      }));
    }
  };

  const handleSelectAppearance = (pid: AppearancePresetId) => {
    onPlaySfx('equip');
    const nextEquipped = sanitizeEquippedLoadout(
      {
        ...state.equipped,
        appearance: pid,
      },
      state.ownedItems
    );
    onSaveLoadout(nextEquipped);
    setPreviewLoadout((prev) => ({ ...prev, appearance: pid }));
    showNotice(`[${APPEARANCE_PRESETS[pid].name}] 외형 적용 완료!`);
  };

  const handleResetPreview = () => {
    onPlaySfx('click');
    setPreviewLoadout(state.equipped);
    showNotice('실제 장착 상태로 되돌렸습니다.');
  };

  const handleSaveName = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onPlaySfx('click');
    onUpdateName(trimmed.slice(0, 16));
    showNotice('모험가 이름을 변경했습니다.');
  };

  const collectionPct = Math.round((state.ownedItems.length / COSMETIC_ITEMS.length) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-5 items-start">
      {/* 좌측: 도트 캐릭터 미리보기 스테이지 */}
      <div className="pixel-panel p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-pixel text-xs text-[var(--accent-gold)]">
              LV.{levelInfo.level} {levelInfo.title}
            </div>
            <h2 className="font-bold text-base mt-0.5">모험가 외형</h2>
          </div>
          {isPreviewingUnowned ? (
            <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] inline-flex items-center gap-1">
              <Eye size={11} /> 미보유 미리보기
            </span>
          ) : (
            <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)] inline-flex items-center gap-1">
              <Check size={11} /> 자동 저장됨
            </span>
          )}
        </div>

        <div className="flex justify-center rounded border-2 border-[var(--border-strong)] bg-[#14171e] overflow-hidden">
          <PixelAvatar
            loadout={previewLoadout}
            scale={6}
            animate={!state.settings.reducedMotion}
          />
        </div>

        {/* 미리보기 상태 안내 및 원복 */}
        {isPreviewingUnowned ? (
          <div className="rounded border border-[var(--accent-gold)]/50 bg-[var(--accent-gold-bg)] p-3 space-y-2">
            <div className="text-xs font-semibold text-[var(--accent-gold)]">
              미보유 아이템을 미리 입어보는 중입니다:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {unownedPreviewSlots.map((slot) => (
                <button
                  key={slot.category}
                  onClick={() => {
                    onPlaySfx('click');
                    setActiveCategory(slot.category);
                  }}
                  className="text-[11px] px-2 py-0.5 rounded bg-black/35 text-[var(--text-main)] border border-[var(--accent-gold)]/40 hover:border-[var(--accent-gold)]"
                >
                  [{ITEM_CATEGORY_LABELS[slot.category]}] {slot.itemName}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-[var(--text-sub)]">
                보유 아이템은 클릭 즉시 자동 장착됩니다.
              </span>
              <button
                className="pixel-btn px-2.5 py-1 text-xs shrink-0"
                onClick={handleResetPreview}
              >
                <RotateCcw size={12} /> 미리보기 종료
              </button>
            </div>
          </div>
        ) : (
          <div className="text-xs text-[var(--text-sub)] bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded px-3 py-2">
            보유한 아이템을 클릭하면 <strong className="text-[var(--accent-emerald)]">즉시 장착 · 클라우드 자동 저장</strong>됩니다. 미보유 아이템은 미리 입어볼 수 있습니다.
          </div>
        )}

        {savedNotice && (
          <div className="text-xs text-[var(--accent-emerald)] font-medium">{savedNotice}</div>
        )}

        {/* 외형 스킨 프리셋 (머리색·눈색) */}
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
          <label className="text-xs text-[var(--text-sub)] block">캐릭터 외형 (머리색 · 눈색)</label>
          <div className="grid grid-cols-2 gap-1.5">
            {(Object.keys(APPEARANCE_PRESETS) as AppearancePresetId[]).map((pid) => {
              const p = APPEARANCE_PRESETS[pid];
              const active = (previewLoadout.appearance ?? 'silver_crimson') === pid;
              return (
                <button
                  key={pid}
                  onClick={() => handleSelectAppearance(pid)}
                  className="px-2 py-1.5 rounded text-[11px] font-medium border flex items-center gap-1.5 text-left"
                  style={{
                    borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                    backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                  }}
                >
                  <span
                    className="w-3 h-3 rounded-sm border border-black/40 shrink-0"
                    style={{ background: `linear-gradient(135deg, ${p.hairMid} 50%, ${p.eyeMain} 50%)` }}
                  />
                  <span className="truncate">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 모험가 이름 설정 */}
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
          <label className="text-xs text-[var(--text-sub)] block">모험가 이름</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              maxLength={16}
              className="flex-1 px-2.5 py-1.5 rounded bg-[var(--bg-code)] border border-[var(--border-pixel)] text-sm text-[var(--text-main)]"
            />
            <button className="pixel-btn px-3 py-1.5 text-xs" onClick={handleSaveName}>
              변경
            </button>
          </div>
        </div>

        {/* 수집 도감 & 업적 진행률 */}
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-[var(--text-sub)]">치장 도감 수집률</span>
            <span className="font-pixel">
              {state.ownedItems.length} / {COSMETIC_ITEMS.length} ({collectionPct}%)
            </span>
          </div>
          <div className="h-2 bg-black/35 rounded-sm border border-[var(--border-subtle)] overflow-hidden">
            <div
              className="h-full transition-all"
              style={{ width: `${collectionPct}%`, backgroundColor: 'var(--accent-emerald)' }}
            />
          </div>
          <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1">
            <Sparkles size={12} style={{ color: 'var(--accent-gold)' }} />
            {state.ownedItems.includes('fx_leaves')
              ? '수집 업적 달성 완료! (가을 낙엽 효과 보유 중)'
              : `아이템 5개 수집 시 [가을 낙엽] 효과 자동 해금 (${Math.min(5, state.ownedItems.length)}/5)`}
          </div>
        </div>
      </div>

      {/* 우측: 카테고리별 옷장 */}
      <div className="pixel-panel p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const hasPreview = unownedPreviewSlots.some((s) => s.category === cat);
              return (
                <button
                  key={cat}
                  onClick={() => {
                    onPlaySfx('click');
                    setActiveCategory(cat);
                  }}
                  className="px-3 py-1.5 rounded text-xs font-semibold border-2 transition-colors inline-flex items-center gap-1.5"
                  style={{
                    borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                    backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                  }}
                >
                  {ITEM_CATEGORY_LABELS[cat]}
                  {hasPreview && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]"
                      title="미보유 미리보기 중"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            className="pixel-btn px-3 py-1.5 text-xs"
            onClick={() => {
              onPlaySfx('click');
              onGoShop();
            }}
          >
            <ShoppingBag size={14} /> 상점 가기
          </button>
        </div>

        {/* 5등급 필터 */}
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'common', 'rare', 'epic', 'unique', 'legendary'] as const).map((r) => {
            const active = rarityFilter === r;
            const rm = r === 'all' ? null : RARITY_META[r];
            return (
              <button
                key={r}
                onClick={() => {
                  onPlaySfx('click');
                  setRarityFilter(r);
                }}
                className="px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors"
                style={{
                  borderColor: active ? (rm?.color ?? 'var(--accent-gold)') : 'var(--border-subtle)',
                  backgroundColor: active ? (rm?.bg ?? 'var(--accent-gold-bg)') : 'transparent',
                  color: rm?.color ?? 'var(--text-sub)',
                }}
              >
                {r === 'all' ? '전체 등급' : rm?.label}
              </button>
            );
          })}
        </div>

        {/* 해제 가능 슬롯이면 '착용 안 함' 버튼 제공 */}
        {activeCategory !== 'outfit' && activeCategory !== 'background' && (
          <button
            onClick={() => handleSelectItem(activeCategory, null)}
            className="w-full p-2.5 rounded text-xs text-left border-2 transition-colors"
            style={{
              borderColor:
                previewLoadout[activeCategory] === null
                  ? 'var(--accent-gold)'
                  : 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            착용 해제 ({ITEM_CATEGORY_LABELS[activeCategory]} 없음)
          </button>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {itemsInCategory.map((item) => {
            const owned = state.ownedItems.includes(item.id);
            const selected = previewLoadout[activeCategory] === item.id;
            const equippedSaved = state.equipped[activeCategory] === item.id;
            const rm = RARITY_META[item.rarity];

            return (
              <button
                key={item.id}
                onClick={() => handleSelectItem(activeCategory, item.id)}
                className="p-3.5 rounded text-left border-2 flex items-center gap-3.5 transition-colors"
                style={{
                  borderColor: selected ? 'var(--accent-gold)' : rm.border,
                  background: selected ? rm.bg : 'var(--bg-card)',
                  boxShadow: owned && rm.order >= 3 ? rm.glow : undefined,
                  opacity: owned ? 1 : 0.72,
                }}
              >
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
                    {equippedSaved ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)] inline-flex items-center gap-0.5 shrink-0">
                        <Check size={11} /> 장착 중
                      </span>
                    ) : owned ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] inline-flex items-center gap-0.5 shrink-0">
                        보유 · 클릭 장착
                      </span>
                    ) : selected ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] inline-flex items-center gap-0.5 shrink-0">
                        <Eye size={10} /> 미리보기
                      </span>
                    ) : (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/30 text-[var(--text-muted)] inline-flex items-center gap-0.5 shrink-0">
                        <Lock size={10} /> 미보유
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-sub)] line-clamp-2">{item.description}</p>
                  {item.effectNote && (
                    <div className="text-[11px] font-medium" style={{ color: rm.color }}>
                      ✦ {item.effectNote}
                    </div>
                  )}
                  {!owned && (
                    <div className="text-[11px] text-[var(--accent-gold)]">
                      {item.obtainMethod === 'shop'
                        ? `상점 구매 (${item.price}G) · 클릭해 미리 입어보기`
                        : item.unlockHint}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* 현재 착용 중 아이템 요약 */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-2 text-xs text-[var(--text-sub)]">
          {CATEGORIES.map((cat) => {
            const id = previewLoadout[cat];
            const isUnowned = Boolean(id && !state.ownedItems.includes(id));
            return (
              <span
                key={cat}
                className="px-2 py-1 rounded bg-black/20"
                style={isUnowned ? { border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)' } : undefined}
              >
                {ITEM_CATEGORY_LABELS[cat]}: <strong>{id ? ITEM_MAP[id]?.name : '없음'}</strong>
                {isUnowned ? ' (미보유)' : ''}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
