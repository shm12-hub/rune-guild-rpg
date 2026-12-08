import React from 'react';
import { Bookmark, CheckCircle2, HelpCircle, Play, RefreshCw, RotateCcw } from 'lucide-react';
import { GameState, QuestDefinition } from '../types/rpg';
import { ALL_QUESTS } from '../data/quests';
import { getQuestProgress, isQuestCleared, QUEST_STATUS_LABELS } from '../lib/gameLogic';

interface ReviewScreenProps {
  state: GameState;
  onStartQuest: (questId: string, variantMode: boolean) => void;
  onToggleManualReview: (questId: string) => void;
  onClickSfx: () => void;
}

export const ReviewScreen: React.FC<ReviewScreenProps> = ({
  state,
  onStartQuest,
  onToggleManualReview,
  onClickSfx,
}) => {
  const priorityList: QuestDefinition[] = [];
  const assistedList: QuestDefinition[] = [];
  const clearedForVariant: QuestDefinition[] = [];

  for (const q of ALL_QUESTS) {
    const p = getQuestProgress(state, q);
    if (p.status === 'needs_review' || p.manualReviewFlag) {
      priorityList.push(q);
    } else if (p.status === 'assisted_clear') {
      assistedList.push(q);
    } else if (isQuestCleared(p.status)) {
      clearedForVariant.push(q);
    }
  }

  const renderCard = (q: QuestDefinition, highlightTag: string, tagColor: string) => {
    const p = getQuestProgress(state, q);
    return (
      <div
        key={q.id}
        className="pixel-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-pixel text-xs px-1.5 py-0.5 rounded bg-black/30">{q.id}</span>
            <span
              className="text-[11px] px-2 py-0.5 rounded font-medium"
              style={{ backgroundColor: 'rgba(0,0,0,0.25)', color: tagColor }}
            >
              {highlightTag}
            </span>
            <span className="text-xs text-[var(--text-muted)]">{q.conceptTag}</span>
          </div>
          <div className="font-semibold text-sm">{q.title}</div>
          <div className="text-xs text-[var(--text-sub)]">
            상태: {QUEST_STATUS_LABELS[p.status]} · 도움 최대 {p.maxHintLevel}단계 · 오답 제출{' '}
            {p.wrongSubmissions}회
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {p.manualReviewFlag && (
            <button
              className="pixel-btn px-2.5 py-1.5 text-xs"
              onClick={() => {
                onClickSfx();
                onToggleManualReview(q.id);
              }}
              title="직접 복습 표시 해제"
            >
              <Bookmark size={13} /> 표시 해제
            </button>
          )}
          <button
            className="pixel-btn px-3 py-1.5 text-xs"
            onClick={() => {
              onClickSfx();
              onStartQuest(q.id, false);
            }}
          >
            <Play size={13} /> 원래 문제 재도전
          </button>
          <button
            className="pixel-btn pixel-btn-primary px-3 py-1.5 text-xs"
            onClick={() => {
              onClickSfx();
              onStartQuest(q.id, true);
            }}
          >
            <RefreshCw size={13} /> 변형 문제 도전
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="pixel-panel p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-pixel text-xs text-[var(--accent-gold)]">REVIEW GUILD</div>
          <h2 className="font-bold text-lg mt-0.5">복습 · 재도전 퀘스트</h2>
          <p className="text-xs text-[var(--text-sub)] mt-1">
            오답 문제나 도움을 사용해 해결한 문제를 다시 풀면 복습 보상(+15 XP, +15G) 또는 노힌트 성취 보상(+15 XP, +20G)을 받습니다.
          </p>
        </div>
        <div className="flex gap-3 text-xs">
          <div className="px-3 py-2 rounded bg-black/25 text-center">
            <div className="font-pixel text-base text-[var(--accent-crimson)]">
              {priorityList.length}
            </div>
            <div className="text-[var(--text-muted)]">우선 복습</div>
          </div>
          <div className="px-3 py-2 rounded bg-black/25 text-center">
            <div className="font-pixel text-base text-[var(--accent-arcane)]">
              {assistedList.length}
            </div>
            <div className="text-[var(--text-muted)]">노힌트 재도전</div>
          </div>
        </div>
      </div>

      {/* 1) 복습 필요 & 직접 표시 */}
      <section className="pixel-panel p-5 space-y-3">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <RotateCcw size={16} style={{ color: 'var(--accent-crimson)' }} />
          우선 복습 목록 (오답 · 직접 표시)
        </div>
        {priorityList.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)] py-2">
            현재 막혀 있거나 직접 표시한 복습 퀘스트가 없습니다. 퀘스트 화면 우측 상단의 [복습 표시]로 언제든 추가할 수 있습니다.
          </p>
        ) : (
          <div className="space-y-2.5">
            {priorityList.map((q) =>
              renderCard(q, '우선 복습', 'var(--accent-crimson)')
            )}
          </div>
        )}
      </section>

      {/* 2) 도움받아 해결 -> 혼자 재도전 */}
      <section className="pixel-panel p-5 space-y-3">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <HelpCircle size={16} style={{ color: 'var(--accent-arcane)' }} />
          도움 없이 재도전하기 (성취 승급 + 추가 보상)
        </div>
        {assistedList.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)] py-2">
            도움을 사용해 해결한 퀘스트가 생기면 이곳에 모입니다. 도움 없이 다시 통과하면 「혼자 해결」로 승급됩니다.
          </p>
        ) : (
          <div className="space-y-2.5">
            {assistedList.map((q) =>
              renderCard(q, '노힌트 재도전 추천', 'var(--accent-arcane)')
            )}
          </div>
        )}
      </section>

      {/* 3) 완료한 퀘스트 변형 문제로 실력 다지기 */}
      <section className="pixel-panel p-5 space-y-3">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)' }} />
          클리어한 퀘스트 변형 문제 연습
        </div>
        {clearedForVariant.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)] py-2">
            아직 해결한 퀘스트가 없습니다. 월드맵에서 1-1부터 도전해 보세요!
          </p>
        ) : (
          <div className="space-y-2.5">
            {clearedForVariant.map((q) =>
              renderCard(q, '변형 연습 가능', 'var(--accent-emerald)')
            )}
          </div>
        )}
      </section>
    </div>
  );
};
