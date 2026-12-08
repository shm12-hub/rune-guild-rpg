import React, { useState } from 'react';
import { BarChart3, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { GameState, QuestStatus, SubjectId } from '../types/rpg';
import { ALL_QUESTS, ALL_SECTIONS, QUEST_MAP, SUBJECT_METADATA } from '../data/quests';
import { getQuestProgress, isQuestCleared, QUEST_STATUS_LABELS } from '../lib/gameLogic';

interface RecordsScreenProps {
  state: GameState;
  onOpenQuest: (questId: string) => void;
  onClickSfx: () => void;
}

const STATUS_ORDER: QuestStatus[] = [
  'solo_clear',
  'review_cleared',
  'assisted_clear',
  'needs_review',
  'not_started',
];

const STATUS_COLORS: Record<QuestStatus, string> = {
  solo_clear: 'var(--accent-emerald)',
  review_cleared: 'var(--accent-emerald)',
  assisted_clear: 'var(--accent-arcane)',
  needs_review: 'var(--accent-crimson)',
  not_started: 'var(--text-muted)',
};

export const RecordsScreen: React.FC<RecordsScreenProps> = ({
  state,
  onOpenQuest,
  onClickSfx,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');

  const filteredQuests =
    subjectFilter === 'all'
      ? ALL_QUESTS
      : ALL_QUESTS.filter((q) => q.subject === subjectFilter);

  const filteredSections =
    subjectFilter === 'all'
      ? ALL_SECTIONS
      : ALL_SECTIONS.filter((s) => s.subject === subjectFilter);

  const counts: Record<QuestStatus, number> = {
    not_started: 0,
    assisted_clear: 0,
    solo_clear: 0,
    review_cleared: 0,
    needs_review: 0,
  };

  for (const q of filteredQuests) {
    const p = getQuestProgress(state, q);
    counts[p.status] += 1;
  }

  const clearedCount = counts.solo_clear + counts.assisted_clear + counts.review_cleared;
  const remainingCount = filteredQuests.length - clearedCount;

  const subjectLabelMap: Record<SubjectId, string> = {
    python: 'Python',
    sql: 'SQL',
    data: 'Python Lib',
    html: 'HTML',
    java: 'Java',
    javascript: 'JavaScript',
  };

  return (
    <div className="space-y-5">
      {/* 상태별 통계 + 과목 필터 */}
      <div className="pixel-panel p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <BarChart3 size={18} style={{ color: 'var(--accent-gold)' }} />
            <h2 className="font-bold text-base">
              학습 기록 요약 ({filteredQuests.length}퀘스트 · 완료 {clearedCount} · 남은 {remainingCount})
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `전체 (${ALL_QUESTS.length})`],
                ...SUBJECT_METADATA.map((s) => [
                  s.id,
                  `${s.name} (${ALL_QUESTS.filter((q) => q.subject === s.id).length})`,
                ]),
              ] as ['all' | SubjectId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => {
                  onClickSfx();
                  setSubjectFilter(id);
                }}
                className="px-2.5 py-1 rounded text-xs font-semibold border-2"
                style={{
                  borderColor: subjectFilter === id ? 'var(--accent-gold)' : 'var(--border-subtle)',
                  backgroundColor: subjectFilter === id ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {STATUS_ORDER.map((st) => (
            <div key={st} className="pixel-card p-3 text-center">
              <div className="font-pixel text-xl" style={{ color: STATUS_COLORS[st] }}>
                {counts[st]}
              </div>
              <div className="text-xs text-[var(--text-sub)] mt-1">{QUEST_STATUS_LABELS[st]}</div>
            </div>
          ))}
        </div>

        {/* 구간별 진도 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
          {filteredSections.map((sec) => {
            const secQuests = ALL_QUESTS.filter((q) => q.sectionId === sec.id);
            const done = secQuests.filter((q) =>
              isQuestCleared(getQuestProgress(state, q).status)
            ).length;
            const pct = Math.round((done / Math.max(1, secQuests.length)) * 100);
            return (
              <div key={sec.id} className="pixel-card p-3 space-y-1.5">
                <div className="flex justify-between text-xs gap-2">
                  <span className="font-semibold truncate">
                    {sec.code} · {sec.title}
                  </span>
                  <span className="font-pixel text-[var(--accent-gold)] shrink-0">
                    {done}/{secQuests.length}
                  </span>
                </div>
                <div className="h-2 bg-black/35 rounded-sm border border-[var(--border-subtle)] overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: 'var(--accent-emerald)' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 퀘스트별 상세 표 */}
      <div className="pixel-panel p-5 space-y-3">
        <h3 className="font-bold text-sm">단원별 상세 현황</h3>
        <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="sticky top-0 bg-[var(--bg-panel)]">
              <tr className="border-b border-[var(--border-pixel)] text-[var(--text-sub)]">
                <th className="py-2 pr-3">번호</th>
                <th className="py-2 pr-3">과목</th>
                <th className="py-2 pr-3">퀘스트</th>
                <th className="py-2 pr-3">상태</th>
                <th className="py-2 pr-3">도움</th>
                <th className="py-2 pr-3">제출</th>
                <th className="py-2 text-right">이동</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuests.map((q) => {
                const p = getQuestProgress(state, q);
                return (
                  <tr
                    key={q.id}
                    className="border-b border-[var(--border-subtle)] hover:bg-black/15"
                  >
                    <td className="py-2 pr-3 font-pixel">{q.id}</td>
                    <td className="py-2 pr-3 text-[var(--text-muted)]">
                      {subjectLabelMap[q.subject] ?? q.subject}
                    </td>
                    <td className="py-2 pr-3 font-medium">{q.title}</td>
                    <td
                      className="py-2 pr-3 font-medium"
                      style={{ color: STATUS_COLORS[p.status] }}
                    >
                      {QUEST_STATUS_LABELS[p.status]}
                    </td>
                    <td className="py-2 pr-3 text-[var(--text-sub)]">
                      {p.maxHintLevel > 0 ? `${p.maxHintLevel}단계` : '미사용'}
                    </td>
                    <td className="py-2 pr-3 text-[var(--text-sub)]">{p.attempts}회</td>
                    <td className="py-2 text-right">
                      <button
                        className="pixel-btn px-2.5 py-1 text-[11px]"
                        onClick={() => {
                          onClickSfx();
                          onOpenQuest(q.id);
                        }}
                      >
                        열기
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 최근 제출 이력 */}
      <div className="pixel-panel p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Clock size={16} style={{ color: 'var(--accent-arcane)' }} />
          <h3 className="font-bold text-sm">최근 제출 이력</h3>
        </div>
        {state.submissions.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">아직 제출한 기록이 없습니다.</p>
        ) : (
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {state.submissions.slice(0, 25).map((sub) => {
              const q = QUEST_MAP[sub.questId];
              return (
                <div
                  key={sub.id}
                  className="pixel-card p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {sub.passed ? (
                      <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)' }} />
                    ) : (
                      <XCircle size={15} style={{ color: 'var(--accent-crimson)' }} />
                    )}
                    <span className="font-pixel">{sub.questId}</span>
                    <span className="font-medium truncate">
                      {q?.title ?? sub.questId}
                      {sub.isVariant ? ' (변형)' : ''}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      · 도움 {sub.hintLevelUsed}단계
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {new Date(sub.createdAt).toLocaleString('ko-KR')}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
