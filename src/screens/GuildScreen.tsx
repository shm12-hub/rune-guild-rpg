import React, { useState } from 'react';
import { CheckCircle2, Lock, Play, Swords, Compass, ArrowRight } from 'lucide-react';
import { SubjectId } from '../types/rpg';
import {
  COMMISSION_MAP,
  COMMISSION_SUBJECTS,
  DIFFICULTY_META,
  DifficultyTier,
  getCommissionsBySubjectAndTier,
} from '../data/commissions';
import {
  getCommissionRecord,
  getResumeCommissionId,
  getTierLockReason,
  GuildCommissionState,
  isTierUnlocked,
} from '../lib/commissionState';

interface GuildScreenProps {
  commissionState: GuildCommissionState;
  onOpenCommission: (commissionId: string) => void;
  onClickSfx: () => void;
}

export const GuildScreen: React.FC<GuildScreenProps> = ({
  commissionState,
  onOpenCommission,
  onClickSfx,
}) => {
  const resumeId = getResumeCommissionId(commissionState);
  const resumeCommission = resumeId ? COMMISSION_MAP[resumeId] : null;
  const resumeRecord = resumeId ? getCommissionRecord(commissionState, resumeId) : null;

  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(
    resumeCommission?.subject ?? 'python'
  );
  const [selectedTier, setSelectedTier] = useState<DifficultyTier>(
    resumeCommission?.tier ?? 1
  );

  const handleSelectSubject = (subj: SubjectId) => {
    onClickSfx();
    setSelectedSubject(subj);
    if (!isTierUnlocked(commissionState, subj, selectedTier)) {
      setSelectedTier(commissionState.unlockedTierBySubject[subj] ?? 1);
    }
  };

  const tierUnlocked = isTierUnlocked(commissionState, selectedSubject, selectedTier);
  const tierLockReason = getTierLockReason(commissionState, selectedSubject, selectedTier);
  const commissions = getCommissionsBySubjectAndTier(selectedSubject, selectedTier);
  const completedInTier = commissions.filter(
    (c) => commissionState.records[c.id]?.completed
  ).length;
  const nextRecommendedInTier = commissions.find(
    (c) => !commissionState.records[c.id]?.completed
  );

  return (
    <div className="space-y-5">
      {/* 1. 이어서 하기 */}
      <section className="pixel-panel p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {resumeCommission ? (
          <>
            <div className="space-y-1">
              <div className="text-[11px] font-pixel text-[var(--accent-gold)]">
                이어서 하기 · {COMMISSION_SUBJECTS.find((s) => s.id === resumeCommission.subject)?.label}{' '}
                {DIFFICULTY_META[resumeCommission.tier].name}
              </div>
              <h1 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
                {resumeCommission.title}
              </h1>
              <p className="text-xs text-[var(--text-sub)]">
                {resumeRecord?.completed
                  ? '완료한 의뢰입니다. 저장된 코드로 다시 실행하거나 다른 조건으로 복습할 수 있어요.'
                  : '마지막에 작성하던 코드가 그대로 저장되어 있어요.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClickSfx();
                onOpenCommission(resumeCommission.id);
              }}
              className="pixel-btn pixel-btn-primary px-5 py-2.5 text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0"
            >
              <Play size={15} /> 이어서 진행하기
            </button>
          </>
        ) : (
          <>
            <div className="space-y-1">
              <div className="text-[11px] font-pixel text-[var(--accent-gold)]">길드 의뢰판</div>
              <h1 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
                원하는 과목의 입문 의뢰를 골라 바로 시작해 보세요
              </h1>
              <p className="text-xs text-[var(--text-sub)]">
                같은 난이도 안에서는 어떤 의뢰부터 시작해도 괜찮습니다. 내 코드가 화면을 직접 바꾸는 과정을 확인해 보세요.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClickSfx();
                onOpenCommission('py-registry');
              }}
              className="pixel-btn pixel-btn-primary px-5 py-2.5 text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0"
            >
              <Play size={15} /> 첫 의뢰 시작하기
            </button>
          </>
        )}
      </section>

      {/* 2. 과목 선택 */}
      <section className="pixel-panel p-4 space-y-3">
        <div className="text-xs font-pixel text-[var(--text-sub)]">과목 선택</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {COMMISSION_SUBJECTS.map((subj) => {
            const active = selectedSubject === subj.id;
            const maxUnlocked = commissionState.unlockedTierBySubject[subj.id] ?? 1;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => handleSelectSubject(subj.id)}
                className="rounded border-2 p-2.5 text-left transition-colors"
                style={{
                  borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                  backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="font-bold text-sm"
                    style={{ color: active ? 'var(--accent-gold)' : 'var(--text-main)' }}
                  >
                    {subj.label}
                  </span>
                  <span className="text-[10px] font-pixel text-[var(--text-muted)]">
                    {DIFFICULTY_META[maxUnlocked].name}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-sub)] mt-1 truncate">
                  {subj.shortDesc}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. 현재 난이도 선택 & 정식 의뢰 목록 */}
      <section className="pixel-panel p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {([1, 2, 3, 4] as DifficultyTier[]).map((tier) => {
              const unlocked = isTierUnlocked(commissionState, selectedSubject, tier);
              const active = selectedTier === tier;
              const tierList = getCommissionsBySubjectAndTier(selectedSubject, tier);
              const done = tierList.filter((c) => commissionState.records[c.id]?.completed).length;

              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => {
                    onClickSfx();
                    setSelectedTier(tier);
                  }}
                  className="px-3 py-2 rounded border-2 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  style={{
                    borderColor: active
                      ? unlocked
                        ? 'var(--accent-gold)'
                        : '#8f6b3a'
                      : 'var(--border-subtle)',
                    backgroundColor: active ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                    color: !unlocked
                      ? 'var(--text-muted)'
                      : active
                      ? 'var(--accent-gold)'
                      : 'var(--text-main)',
                  }}
                >
                  {!unlocked && <Lock size={12} />}
                  <span>{DIFFICULTY_META[tier].name}</span>
                  <span className="font-pixel text-[10px] opacity-80">
                    {done}/{tierList.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[var(--text-sub)]">
            {DIFFICULTY_META[selectedTier].criterion}
          </div>
        </div>

        {/* 잠긴 난이도일 경우 정확한 해금 조건 표시 */}
        {!tierUnlocked && tierLockReason ? (
          <div className="rounded border-2 border-dashed border-[#7a643d] bg-black/25 p-6 text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-gold)]">
              <Lock size={15} /> {DIFFICULTY_META[selectedTier].name} 난이도가 아직 잠겨 있어요
            </div>
            <p className="text-xs text-[var(--text-sub)]">
              해금 조건: <strong className="text-[var(--text-main)]">{tierLockReason}</strong>
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">
              같은 과목의 이전 난이도 정식 의뢰를 모두 완료하면 자동으로 열립니다.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-sub)]">
              <span>
                현재 난이도 진행:{' '}
                <strong className="text-[var(--text-main)]">
                  {completedInTier}/{commissions.length} 완료
                </strong>{' '}
                (원하는 의뢰부터 자유롭게 선택할 수 있어요)
              </span>
              {selectedTier < 4 && completedInTier < commissions.length && (
                <span className="text-[11px] text-[var(--text-muted)]">
                  전부 완료하면 {DIFFICULTY_META[(selectedTier + 1) as DifficultyTier].name} 난이도가 열립니다
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {commissions.map((c) => {
                const rec = commissionState.records[c.id];
                const done = Boolean(rec?.completed);
                const isRec = nextRecommendedInTier?.id === c.id;

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onClickSfx();
                      onOpenCommission(c.id);
                    }}
                    className="text-left rounded border-2 p-4 transition-colors flex flex-col justify-between gap-3 hover:brightness-105"
                    style={{
                      borderColor: done
                        ? 'var(--accent-emerald)'
                        : isRec
                        ? 'var(--accent-gold)'
                        : 'var(--border-strong)',
                      backgroundColor: done
                        ? 'rgba(22, 48, 36, 0.35)'
                        : isRec
                        ? 'rgba(48, 38, 22, 0.4)'
                        : 'var(--bg-card)',
                    }}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="text-[11px] px-2 py-0.5 rounded inline-flex items-center gap-1 font-semibold"
                          style={{
                            backgroundColor: c.isCombat
                              ? 'rgba(217, 108, 72, 0.2)'
                              : 'rgba(104, 152, 224, 0.16)',
                            color: c.isCombat ? '#ffae7a' : '#9cc5ff',
                          }}
                        >
                          {c.isCombat ? <Swords size={11} /> : <Compass size={11} />}
                          {c.isCombat ? '전투 의뢰' : '길드 의뢰'}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">{c.conceptTag}</span>
                        {isRec && !done && (
                          <span className="text-[10px] font-pixel px-1.5 py-0.5 rounded bg-[var(--accent-gold)] text-[#1a140c]">
                            추천 순서
                          </span>
                        )}
                      </div>

                      <div className="font-bold text-base text-[var(--text-main)]">{c.title}</div>
                      <p className="text-xs text-[var(--text-sub)] leading-relaxed">{c.summary}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                      <span
                        className="inline-flex items-center gap-1 font-medium"
                        style={{ color: done ? 'var(--accent-emerald)' : 'var(--text-sub)' }}
                      >
                        {done ? (
                          <>
                            <CheckCircle2 size={13} /> 완료됨
                          </>
                        ) : rec?.attempts ? (
                          `진행 중 (${rec.attempts}회 시도)`
                        ) : (
                          '도전 전'
                        )}
                      </span>
                      <span className="font-pixel text-[11px] text-[var(--accent-gold)] inline-flex items-center gap-1">
                        {done ? '다시 열기' : '의뢰 열기'} <ArrowRight size={12} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </section>
    </div>
  );
};
