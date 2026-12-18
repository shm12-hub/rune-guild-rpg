import React, { useState } from 'react';
import { CheckCircle2, Gift, Hammer, Shield, ShoppingBag, User } from 'lucide-react';
import { EquippedLoadout, GameState, ItemCategory } from '../types/rpg';
import { GuildCommissionState, ShieldType } from '../lib/commissionState';
import { CharacterScreen } from './CharacterScreen';
import { ShopScreen } from './ShopScreen';
import { getTotalChestCount } from '../lib/gameLogic';
import { SoundEffectType } from '../lib/sound';

export type CharacterSubTab = 'wardrobe' | 'blacksmith' | 'shop';

interface CharacterHubScreenProps {
  state: GameState;
  commissionState: GuildCommissionState;
  initialSubTab?: CharacterSubTab;
  onSaveLoadout: (loadout: EquippedLoadout) => void;
  onUpdateName: (name: string) => void;
  onPurchase: (itemId: string) => { ok: boolean; reason?: string; bonusUnlocked?: string[] };
  onQuickEquip: (category: ItemCategory, itemId: string) => void;
  onOpenChestVault: () => void;
  onUnlockCounterShield: () => void;
  onEquipShield: (shield: ShieldType) => void;
  onGoPatrolCommission: () => void;
  onPlaySfx: (type: SoundEffectType) => void;
}

export const CharacterHubScreen: React.FC<CharacterHubScreenProps> = ({
  state,
  commissionState,
  initialSubTab = 'wardrobe',
  onSaveLoadout,
  onUpdateName,
  onPurchase,
  onQuickEquip,
  onOpenChestVault,
  onUnlockCounterShield,
  onEquipShield,
  onGoPatrolCommission,
  onPlaySfx,
}) => {
  const [subTab, setSubTab] = useState<CharacterSubTab>(initialSubTab);
  const totalChests = getTotalChestCount(state.chests);
  const completedCount = Object.values(commissionState.records).filter((r) => r.completed).length;
  const { counterShieldUnlocked, equippedShield } = commissionState.blacksmith;

  return (
    <div className="space-y-4">
      {/* 캐릭터 하위 탭: 장비·치장 / 대장간 / 치장 상점 / 보물 상자 */}
      <div className="pixel-panel p-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              setSubTab('wardrobe');
            }}
            className="px-3 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 border-2 transition-colors"
            style={{
              borderColor: subTab === 'wardrobe' ? 'var(--accent-gold)' : 'transparent',
              backgroundColor: subTab === 'wardrobe' ? 'var(--accent-gold-bg)' : 'transparent',
              color: subTab === 'wardrobe' ? 'var(--accent-gold)' : 'var(--text-sub)',
            }}
          >
            <User size={14} /> 장비 · 치장
          </button>

          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              setSubTab('blacksmith');
            }}
            className="px-3 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 border-2 transition-colors"
            style={{
              borderColor: subTab === 'blacksmith' ? 'var(--accent-gold)' : 'transparent',
              backgroundColor: subTab === 'blacksmith' ? 'var(--accent-gold-bg)' : 'transparent',
              color: subTab === 'blacksmith' ? 'var(--accent-gold)' : 'var(--text-sub)',
            }}
          >
            <Hammer size={14} /> 대장간 (전투 강화)
          </button>

          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              setSubTab('shop');
            }}
            className="px-3 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 border-2 transition-colors"
            style={{
              borderColor: subTab === 'shop' ? 'var(--accent-gold)' : 'transparent',
              backgroundColor: subTab === 'shop' ? 'var(--accent-gold-bg)' : 'transparent',
              color: subTab === 'shop' ? 'var(--accent-gold)' : 'var(--text-sub)',
            }}
          >
            <ShoppingBag size={14} /> 치장 상점
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onPlaySfx('click');
            onOpenChestVault();
          }}
          className="pixel-btn px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
        >
          <Gift size={13} /> 보물 상자 ({totalChests})
        </button>
      </div>

      {subTab === 'wardrobe' && (
        <div className="space-y-3">
          <div className="rounded border border-[var(--border-subtle)] bg-black/20 px-3.5 py-2 text-xs text-[var(--text-sub)]">
            ✨ 치장 아이템과 펫은 외형만 바꾸며 전투 판정에는 영향을 주지 않습니다. 전투 스킬 강화는 <strong>대장간</strong>에서 별도로 관리합니다.
          </div>
          <CharacterScreen
            state={state}
            onSaveLoadout={onSaveLoadout}
            onUpdateName={onUpdateName}
            onGoShop={() => setSubTab('shop')}
            onPlaySfx={onPlaySfx}
          />
        </div>
      )}

      {subTab === 'blacksmith' && (
        <div className="pixel-panel p-4 sm:p-5 space-y-4">
          <div className="space-y-1">
            <div className="font-pixel text-xs text-[var(--accent-gold)] inline-flex items-center gap-1.5">
              <Hammer size={14} /> 길드 대장간 · 전투 장비 강화
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
              방패 반격 강화
            </h2>
            <p className="text-xs text-[var(--text-sub)] leading-relaxed">
              기본 방패로도 모든 필수 의뢰를 완료할 수 있습니다. 강화 방패를 장착하면 방어 성공 다음 턴에 반격 기회가 열리지만,{' '}
              <strong className="text-[var(--text-main)]">
                장비만 바꿔서는 반격이 나가지 않으며 코드에 직접 <code>"counter"</code> 행동을 작성해야 발동합니다.
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* 기본 방패 */}
            <div
              className="rounded border-2 p-4 space-y-3"
              style={{
                borderColor:
                  equippedShield === 'basic_shield' ? 'var(--accent-emerald)' : 'var(--border-strong)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm inline-flex items-center gap-1.5">
                  <Shield size={15} /> 기본 방패
                </span>
                {equippedShield === 'basic_shield' && (
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)] inline-flex items-center gap-1">
                    <CheckCircle2 size={12} /> 장착 중
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--text-sub)]">
                적의 돌진(<code>"charge"</code>)을 <code>"defend"</code>로 안전하게 막아냅니다. 모든 정식 의뢰 완료에 충분합니다.
              </p>
              <button
                type="button"
                disabled={equippedShield === 'basic_shield'}
                onClick={() => {
                  onPlaySfx('equip');
                  onEquipShield('basic_shield');
                }}
                className="pixel-btn px-3 py-1.5 text-xs disabled:opacity-45"
              >
                {equippedShield === 'basic_shield' ? '현재 장착 중' : '기본 방패 장착'}
              </button>
            </div>

            {/* 방패 반격 강화 */}
            <div
              className="rounded border-2 p-4 space-y-3"
              style={{
                borderColor:
                  equippedShield === 'counter_shield' ? 'var(--accent-gold)' : 'var(--border-strong)',
                backgroundColor:
                  equippedShield === 'counter_shield'
                    ? 'rgba(48, 38, 22, 0.45)'
                    : 'var(--bg-card)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[var(--accent-gold)] inline-flex items-center gap-1.5">
                  <Shield size={15} /> 반격 강화 방패
                </span>
                {equippedShield === 'counter_shield' && (
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] inline-flex items-center gap-1">
                    <CheckCircle2 size={12} /> 장착 중
                  </span>
                )}
              </div>

              <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                방어 성공 후 다음 턴 <code>can_counter</code>가 <code>True</code>로 열립니다. 코드에{' '}
                <code>if can_counter: return "counter"</code>를 작성하면 강력한 방패 반격을 실행합니다.
              </p>

              {!counterShieldUnlocked ? (
                <div className="space-y-2">
                  <div className="text-[11px] text-[var(--text-muted)]">
                    해금 조건: 길드 정식 의뢰 1개 이상 완료 (확률 · 재료 노가다 없음)
                  </div>
                  <button
                    type="button"
                    disabled={completedCount < 1}
                    onClick={() => {
                      onPlaySfx('levelup');
                      onUnlockCounterShield();
                    }}
                    className="pixel-btn pixel-btn-primary px-4 py-2 text-xs font-bold disabled:opacity-45"
                  >
                    {completedCount >= 1
                      ? '🔨 방패 반격 강화 제작하기 (무료)'
                      : '의뢰 1개 완료 후 제작 가능'}
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={equippedShield === 'counter_shield'}
                    onClick={() => {
                      onPlaySfx('equip');
                      onEquipShield('counter_shield');
                    }}
                    className="pixel-btn pixel-btn-primary px-3 py-1.5 text-xs font-bold disabled:opacity-45"
                  >
                    {equippedShield === 'counter_shield' ? '현재 장착 중' : '반격 방패 장착'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onPlaySfx('click');
                      onGoPatrolCommission();
                    }}
                    className="pixel-btn px-3 py-1.5 text-xs"
                  >
                    돌갑옷 순찰대에서 시험하기 →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'shop' && (
        <ShopScreen
          state={state}
          onPurchase={onPurchase}
          onQuickEquip={onQuickEquip}
          onOpenChestVault={onOpenChestVault}
          onPlaySfx={onPlaySfx}
        />
      )}
    </div>
  );
};
