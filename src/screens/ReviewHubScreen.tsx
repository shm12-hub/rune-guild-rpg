import React, { useState } from 'react';
import { BarChart3, BookOpen, Code2, RotateCcw, ArrowRight } from 'lucide-react';
import { GameState } from '../types/rpg';
import { OFFICIAL_COMMISSIONS, DIFFICULTY_META } from '../data/commissions';
import { GuildCommissionState, isCommissionUnlocked } from '../lib/commissionState';
import { ReviewScreen } from './ReviewScreen';
import { RecordsScreen } from './RecordsScreen';
import { WorldMapScreen } from './WorldMapScreen';
import { BossProgressState } from '../lib/bossBattleEngine';

type ReviewSubTab = 'review_list' | 'concept_practice' | 'records';

interface ReviewHubScreenProps {
  state: GameState;
  commissionState: GuildCommissionState;
  bossProgress: BossProgressState;
  onOpenCommission: (commissionId: string) => void;
  onStartPracticeQuest: (questId: string, variantMode?: boolean) => void;
  onToggleManualReview: (questId: string) => void;
  onGoCharacter: () => void;
  onClickSfx: () => void;
}

export const ReviewHubScreen: React.FC<ReviewHubScreenProps> = ({
  state,
  commissionState,
  bossProgress,
  onOpenCommission,
  onStartPracticeQuest,
  onToggleManualReview,
  onGoCharacter,
  onClickSfx,
}) => {
  const [subTab, setSubTab] = useState<ReviewSubTab>('review_list');

  const savedCommissions = OFFICIAL_COMMISSIONS.filter((c) => {
    const rec = commissionState.records[c.id];
    return Boolean(rec && (rec.completed || rec.lastPassedCode || rec.attempts > 0));
  });

  return (
    <div className="space-y-4">
      {/* 복습 하위 탭 */}
      <div className="pixel-panel p-2 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            onClickSfx();
            setSubTab('review_list');
          }}
          className="px-3 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 border-2 transition-colors"
          style={{
            borderColor: subTab === 'review_list' ? 'var(--accent-gold)' : 'transparent',
            backgroundColor: subTab === 'review_list' ? 'var(--accent-gold-bg)' : 'transparent',
            color: subTab === 'review_list' ? 'var(--accent-gold)' : 'var(--text-sub)',
          }}
        >
          <RotateCcw size={14} /> 오답 · 저장 코드 복습
        </button>

        <button
          type="button"
          onClick={() => {
            onClickSfx();
            setSubTab('concept_practice');
          }}
          className="px-3 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 border-2 transition-colors"
          style={{
            borderColor: subTab === 'concept_practice' ? 'var(--accent-gold)' : 'transparent',
            backgroundColor:
              subTab === 'concept_practice' ? 'var(--accent-gold-bg)' : 'transparent',
            color: subTab === 'concept_practice' ? 'var(--accent-gold)' : 'var(--text-sub)',
          }}
        >
          <BookOpen size={14} /> 개념별 연습 (자유 탐험)
        </button>

        <button
          type="button"
          onClick={() => {
            onClickSfx();
            setSubTab('records');
          }}
          className="px-3 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 border-2 transition-colors"
          style={{
            borderColor: subTab === 'records' ? 'var(--accent-gold)' : 'transparent',
            backgroundColor: subTab === 'records' ? 'var(--accent-gold-bg)' : 'transparent',
            color: subTab === 'records' ? 'var(--accent-gold)' : 'var(--text-sub)',
          }}
        >
          <BarChart3 size={14} /> 학습 기록 · 전체 통계
        </button>
      </div>

      {subTab === 'review_list' && (
        <div className="space-y-4">
          {/* 저장한 의뢰 코드 보기 + 크로스 언어 / 변형 재도전 */}
          <section className="pixel-panel p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
                  <Code2 size={15} className="text-[var(--accent-gold)]" /> 저장한 의뢰 코드 · 다른 언어 복습
                </h2>
                <p className="text-xs text-[var(--text-sub)] mt-0.5">
                  완료했거나 진행 중인 의뢰 코드를 확인하고, 조건이 바뀐 변형이나 다른 언어(Python ↔ JS)로 다시 도전할 수 있어요.
                </p>
              </div>
            </div>

            {savedCommissions.length === 0 ? (
              <div className="text-xs text-[var(--text-muted)] py-4 text-center rounded border border-dashed border-white/10">
                아직 저장된 의뢰 기록이 없어요. 길드에서 첫 의뢰를 실행해 보세요!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {savedCommissions.map((c) => {
                  const rec = commissionState.records[c.id];
                  const crossUnlocked =
                    c.crossLanguageTargetId &&
                    isCommissionUnlocked(commissionState, c.crossLanguageTargetId);
                  return (
                    <div
                      key={c.id}
                      className="rounded border border-[var(--border-strong)] bg-[var(--bg-card)] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-semibold text-sm text-[var(--text-main)]">
                          {c.title}
                        </div>
                        <span className="text-[11px] font-pixel text-[var(--accent-gold)]">
                          {DIFFICULTY_META[c.tier].name}
                        </span>
                      </div>
                      <pre className="text-[11px] font-mono bg-[var(--bg-code)] p-2 rounded border border-white/10 text-[#dce6f5] max-h-24 overflow-auto whitespace-pre-wrap">
                        {(rec.lastPassedCode || rec.draftCode || '').trim() || '(코드 없음)'}
                      </pre>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClickSfx();
                            onOpenCommission(c.id);
                          }}
                          className="pixel-btn px-2.5 py-1 text-xs inline-flex items-center gap-1"
                        >
                          다시 도전 <ArrowRight size={12} />
                        </button>
                        {crossUnlocked && c.crossLanguageTargetId && (
                          <button
                            type="button"
                            onClick={() => {
                              onClickSfx();
                              onOpenCommission(c.crossLanguageTargetId!);
                            }}
                            className="pixel-btn px-2.5 py-1 text-xs border-[var(--accent-arcane)] text-[var(--accent-arcane)]"
                          >
                            🔄 다른 언어로 다시 작성
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 기존 오답/표시 문제 복습 */}
          <ReviewScreen
            state={state}
            onStartQuest={onStartPracticeQuest}
            onToggleManualReview={onToggleManualReview}
            onClickSfx={onClickSfx}
          />
        </div>
      )}

      {subTab === 'concept_practice' && (
        <div className="space-y-3">
          <div className="rounded border border-[var(--border-strong)] bg-black/25 px-3.5 py-2.5 text-xs text-[var(--text-sub)]">
            📚 <strong>개념별 연습 (자유 탐험)</strong>: 기존 6개 과목 문제를 원하는 단원부터 자유롭게 연습할 수 있습니다. 이곳의 연습 기록은 정식 의뢰 난이도 잠금을 우회하지 않습니다.
          </div>
          <WorldMapScreen
            state={state}
            bossProgress={bossProgress}
            freeExplore={true}
            hideBossHero={true}
            onToggleFreeExplore={() => {}}
            onSelectQuest={onStartPracticeQuest}
            onStartBossBattle={() => onOpenCommission('py-ember-golem')}
            onGoCharacter={onGoCharacter}
            onClickSfx={onClickSfx}
          />
        </div>
      )}

      {subTab === 'records' && (
        <RecordsScreen
          state={state}
          onOpenQuest={(qid) => onStartPracticeQuest(qid, false)}
          onClickSfx={onClickSfx}
        />
      )}
    </div>
  );
};
