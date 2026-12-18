import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Play,
  RefreshCw,
  Send,
  Shield,
  Sparkles,
} from 'lucide-react';
import { CommissionDefinition, DIFFICULTY_META } from '../data/commissions';
import { GameState } from '../types/rpg';
import { CommissionRecord, GuildCommissionState } from '../lib/commissionState';
import { CommissionVisualResult, runCommissionCode } from '../lib/commissionRunner';
import { CommissionVisualPanel } from '../components/CommissionVisualPanel';
import { pythonRunner } from '../lib/pythonRunner';
import { sqlRunner } from '../lib/sqlRunner';

interface CommissionScreenProps {
  commission: CommissionDefinition;
  record: CommissionRecord;
  commissionState: GuildCommissionState;
  gameState: GameState;
  onDraftChange: (commissionId: string, code: string) => void;
  onCompleteCommission: (
    commission: CommissionDefinition,
    code: string,
    isVariant: boolean
  ) => { firstReward: boolean; unlockedNextTier: number | null; blacksmithNewlyOpened: boolean };
  onBackToGuild: () => void;
  onOpenCommission: (commissionId: string) => void;
  onOpenReferenceQuest: (questId: string) => void;
  onGoBlacksmith: () => void;
  onPlaySfx: (type: 'click' | 'run' | 'clear' | 'wrong') => void;
}

export const CommissionScreen: React.FC<CommissionScreenProps> = ({
  commission,
  record,
  commissionState,
  gameState,
  onDraftChange,
  onCompleteCommission,
  onBackToGuild,
  onOpenCommission,
  onOpenReferenceQuest,
  onGoBlacksmith,
  onPlaySfx,
}) => {
  const [code, setCode] = useState<string>(record.draftCode || commission.starterCode);
  const [variantMode, setVariantMode] = useState<boolean>(false);
  const [running, setRunning] = useState<boolean>(false);
  const [result, setResult] = useState<CommissionVisualResult | null>(null);
  const [completedBanner, setCompletedBanner] = useState<{
    firstReward: boolean;
    unlockedNextTier: number | null;
    blacksmithNewlyOpened: boolean;
  } | null>(null);
  const [showHelp, setShowHelp] = useState<boolean>(false);
  const [showRefs, setShowRefs] = useState<boolean>(false);
  const [selectedDispatchVillage, setSelectedDispatchVillage] = useState<string | null>(null);

  const hasCounterShield =
    commissionState.blacksmith.counterShieldUnlocked &&
    commissionState.blacksmith.equippedShield === 'counter_shield';

  // 의뢰 전환 시 상태 동기화 & 엔진 프리로드
  useEffect(() => {
    setCode(record.draftCode || commission.starterCode);
    setVariantMode(false);
    setResult(null);
    setCompletedBanner(null);
    setShowHelp(false);
    setShowRefs(false);
    setSelectedDispatchVillage(null);

    if (
      commission.kind === 'py_registry' ||
      commission.kind === 'py_mine_cart' ||
      commission.kind === 'py_patrol' ||
      commission.kind === 'py_mining_report'
    ) {
      pythonRunner.preload();
    } else if (commission.kind === 'sql_supply') {
      sqlRunner.preload();
    }
  }, [commission.id]);

  const handleCodeChange = (next: string) => {
    setCode(next);
    onDraftChange(commission.id, next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleExecute(false);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart ?? 0;
      const end = el.selectionEnd ?? 0;
      const next = code.slice(0, start) + '    ' + code.slice(end);
      handleCodeChange(next);
      window.requestAnimationFrame(() => {
        el.setSelectionRange(start + 4, start + 4);
      });
    }
  };

  const handleExecute = async (isSubmit: boolean) => {
    if (running) return;
    setRunning(true);
    setCompletedBanner(null);
    onPlaySfx('run');

    const res = await runCommissionCode(commission, code, {
      isSubmit,
      variantMode,
      hasCounterShield,
    });
    setResult(res);
    setRunning(false);

    if (res.passed && isSubmit) {
      onPlaySfx('clear');
      const outcome = onCompleteCommission(commission, code, variantMode);
      setCompletedBanner(outcome);
    } else if (!res.ok || (isSubmit && !res.passed)) {
      onPlaySfx('wrong');
    }
  };

  const supportsVariant =
    commission.kind === 'py_mine_cart' ||
    commission.kind === 'py_patrol' ||
    commission.kind === 'js_patrol' ||
    commission.kind === 'py_mining_report';

  const codeLines = code.split('\n');

  return (
    <div className="space-y-4">
      {/* 상단 의뢰 헤더 */}
      <div className="pixel-panel px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              onBackToGuild();
            }}
            className="pixel-btn px-2.5 py-1.5 text-xs inline-flex items-center gap-1 shrink-0"
          >
            <ArrowLeft size={14} /> 길드로
          </button>
          <span className="font-pixel text-[11px] px-2 py-0.5 rounded bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] shrink-0">
            {DIFFICULTY_META[commission.tier].name}
          </span>
          <h1 className="font-bold text-sm sm:text-base text-[var(--text-main)] truncate">
            {commission.title}
            {variantMode && ' · 변형 조건'}
          </h1>
          {record.completed && (
            <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)] inline-flex items-center gap-1 shrink-0">
              <CheckCircle2 size={12} /> 완료됨
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-muted)] hidden sm:inline">
            {commission.conceptTag}
          </span>
          {supportsVariant && (
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setVariantMode((v) => !v);
                setResult(null);
                setCompletedBanner(null);
              }}
              className="pixel-btn px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
              style={{
                borderColor: variantMode ? 'var(--accent-arcane)' : undefined,
                color: variantMode ? 'var(--accent-arcane)' : undefined,
              }}
            >
              <RefreshCw size={12} />
              {variantMode ? '기본 조건' : '다른 조건으로 복습'}
            </button>
          )}
        </div>
      </div>

      {/* 실행 환경 정직 표기 (SQL SQLite / Java 정적 패턴 검증) */}
      {commission.runtimeNotice && (
        <div className="rounded border border-[var(--border-strong)] bg-black/25 px-3.5 py-2 text-xs text-[var(--text-sub)]">
          ℹ️ {commission.runtimeNotice}
        </div>
      )}

      {/* 1. 목표 카드 (항상 최상단에 깔끔하게 1줄) */}
      <div className="pixel-panel px-4 py-3 border-l-4 border-l-[var(--accent-gold)] space-y-1">
        <div className="text-[11px] font-pixel text-[var(--accent-gold)]">의뢰 목표</div>
        <p className="text-sm font-semibold text-[var(--text-main)] leading-relaxed">
          {commission.goal}
        </p>
        {!result && (
          <p className="text-xs text-[var(--text-sub)]">
            먼저 아래 <strong>[▶ 실행]</strong>을 눌러 현재 코드가 결과 화면을 어떻게 바꾸는지 확인한 뒤 고쳐보세요.
          </p>
        )}
      </div>

      {/* 완료 배너: 첫 버튼은 반드시 [길드로 돌아가 의뢰 고르기] */}
      {completedBanner && (
        <div className="pixel-panel p-4 border-2 border-[var(--accent-emerald)] bg-[#11241c]/90 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="font-pixel text-xs text-[var(--accent-emerald)] inline-flex items-center gap-1">
                <Sparkles size={13} /> 의뢰 완료!
              </div>
              <div className="text-sm font-bold text-[var(--text-main)]">
                {commission.title} 의뢰를 해결했습니다.
                {completedBanner.firstReward && (
                  <span className="ml-2 text-xs font-normal text-[var(--accent-gold)]">
                    (+{commission.rewardXp} XP · +{commission.rewardCoins}G 첫 완료 보상 지급)
                  </span>
                )}
              </div>
              {completedBanner.unlockedNextTier && (
                <div className="text-xs text-[#9ef5c6]">
                  🔓 {DIFFICULTY_META[completedBanner.unlockedNextTier as 1 | 2 | 3 | 4].name} 난이도 의뢰가 새로 열렸어요!
                </div>
              )}
              {completedBanner.blacksmithNewlyOpened && (
                <div className="text-xs text-[#ffd88a] inline-flex items-center gap-1">
                  <Shield size={12} /> 캐릭터 &gt; 대장간에서 ‘방패 반격’ 강화를 확인할 수 있어요.
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {/* 첫 번째 버튼: 길드로 돌아가 의뢰 고르기 */}
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                onBackToGuild();
              }}
              className="pixel-btn pixel-btn-primary px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ArrowLeft size={13} /> 길드로 돌아가 의뢰 고르기
            </button>

            {supportsVariant && !variantMode && (
              <button
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  setVariantMode(true);
                  setResult(null);
                  setCompletedBanner(null);
                }}
                className="pixel-btn px-3.5 py-2 text-xs inline-flex items-center gap-1"
              >
                <RefreshCw size={13} /> 다른 조건으로 복습
              </button>
            )}

            {commission.crossLanguageTargetId && (
              <button
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  onOpenCommission(commission.crossLanguageTargetId!);
                }}
                className="pixel-btn px-3.5 py-2 text-xs inline-flex items-center gap-1 border-[var(--accent-arcane)] text-[var(--accent-arcane)]"
              >
                🔄 다른 언어로 다시 작성하기
              </button>
            )}

            {completedBanner.blacksmithNewlyOpened && (
              <button
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  onGoBlacksmith();
                }}
                className="pixel-btn px-3.5 py-2 text-xs inline-flex items-center gap-1 border-[var(--accent-gold)] text-[var(--accent-gold)]"
              >
                <Shield size={13} /> 대장간 보기
              </button>
            )}
          </div>
        </div>
      )}

      {/* 2. 본문: 좌측 코드 편집기 / 우측 의뢰 전용 결과 화면 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        {/* 코드 편집기 */}
        <div className="pixel-panel p-3.5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-pixel text-[var(--text-sub)]">코드 편집기</span>
            <span className="text-[11px] text-[var(--text-muted)]">
              Tab 4칸 · Ctrl+Enter 실행
            </span>
          </div>

          <div className="rounded border-2 border-[var(--border-pixel)] bg-[var(--bg-code)] overflow-hidden">
            <div className="flex">
              <div
                className="select-none py-3 px-2 text-right font-mono text-xs leading-[1.65] border-r border-white/10 bg-black/25 min-w-[2.2rem]"
                aria-hidden="true"
              >
                {Array.from({ length: Math.max(6, codeLines.length) }, (_, idx) => {
                  const lineNo = idx + 1;
                  const isErr = result?.errorLine === lineNo;
                  return (
                    <div
                      key={lineNo}
                      className="px-1 rounded-sm"
                      style={{
                        backgroundColor: isErr ? 'rgba(230, 145, 56, 0.35)' : 'transparent',
                        color: isErr ? '#ffd47a' : 'var(--text-muted)',
                      }}
                    >
                      {lineNo}
                    </div>
                  );
                })}
              </div>
              <textarea
                value={code}
                onChange={(e) => handleCodeChange(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                rows={Math.max(7, Math.min(14, codeLines.length + 1))}
                className="code-editor-textarea w-full p-3 text-sm resize-y border-0 outline-none"
                aria-label="의뢰 코드 편집기"
              />
            </div>
          </div>

          {/* 실행 · 제출 · 초기화 버튼 */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={running}
                onClick={() => handleExecute(false)}
                className="pixel-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Play size={13} /> {running ? '실행 중...' : '실행'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  handleCodeChange(commission.starterCode);
                }}
                className="pixel-btn px-2.5 py-2 text-xs text-[var(--text-sub)]"
              >
                초기화
              </button>
            </div>

            <button
              type="button"
              disabled={running}
              onClick={() => handleExecute(true)}
              className="pixel-btn pixel-btn-primary px-5 py-2 text-sm font-bold inline-flex items-center gap-1.5"
            >
              <Send size={13} /> 제출 및 완료 판정
            </button>
          </div>

          {/* 필요할 때 펼치는 예시 입력 · 힌트 · 참고 연습 */}
          <div className="flex flex-wrap gap-2 pt-1 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setShowHelp((v) => !v);
              }}
              className="text-xs text-[var(--accent-gold)] inline-flex items-center gap-1 hover:underline"
            >
              <Lightbulb size={13} /> 예시 입력 · 첫 줄 힌트 (패널티 없음)
              {showHelp ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>

            {commission.referenceQuestIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  setShowRefs((v) => !v);
                }}
                className="text-xs text-[var(--text-sub)] inline-flex items-center gap-1 hover:underline ml-auto"
              >
                <BookOpen size={13} /> 관련 개념 연습 ({commission.referenceQuestIds.length})
              </button>
            )}
          </div>

          {showHelp && (
            <div className="rounded border border-[#6e5a31] bg-[#1e1a12]/80 p-3 space-y-2 text-xs">
              {commission.exampleInput && (
                <div className="text-[var(--text-sub)]">
                  <strong className="text-[var(--accent-gold)]">예시 입력:</strong>{' '}
                  {commission.exampleInput}
                </div>
              )}
              {commission.hints.map((h, i) => (
                <div key={i} className="rounded border border-white/10 bg-black/25 p-2.5 space-y-1">
                  <div className="font-semibold text-[var(--text-main)]">
                    {i + 1}. {h.title}
                  </div>
                  <p className="text-[var(--text-sub)] leading-relaxed">{h.body}</p>
                  {h.code && (
                    <pre className="text-[11px] font-mono bg-[var(--bg-code)] p-2 rounded border border-white/10 text-[#9ce8ff] overflow-x-auto">
                      {h.code}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}

          {showRefs && (
            <div className="rounded border border-[var(--border-strong)] bg-black/25 p-3 space-y-1.5 text-xs">
              <div className="font-semibold text-[var(--text-sub)]">
                막힌 개념만 골라 연습할 수 있는 기존 문제 (해금에 영향 없음)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {commission.referenceQuestIds.map((qid) => (
                  <button
                    key={qid}
                    type="button"
                    onClick={() => {
                      onPlaySfx('click');
                      onOpenReferenceQuest(qid);
                    }}
                    className="pixel-btn px-2.5 py-1 text-xs"
                  >
                    문제 {qid} 연습
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 우측: 의뢰 목적에 맞는 시각 결과 + 실제 차이 피드백 */}
        <div className="space-y-3">
          <CommissionVisualPanel
            commission={commission}
            result={result}
            loadout={gameState.equipped}
            hasCounterShield={hasCounterShield}
            reducedMotion={gameState.settings.reducedMotion}
            selectedDispatchVillage={selectedDispatchVillage}
            onSelectDispatchVillage={(v) => {
              onPlaySfx('click');
              setSelectedDispatchVillage(v);
            }}
          />

          {/* 실행·채점 피드백 바 (틀려도 코드를 남기고 실제 차이만 명확히 표시) */}
          {result && (
            <div
              className="pixel-panel px-4 py-3 border-2 space-y-1"
              style={{
                borderColor: result.passed
                  ? 'var(--accent-emerald)'
                  : result.ok
                  ? 'var(--accent-gold)'
                  : '#d98c38',
              }}
              role="status"
            >
              <div className="text-sm font-semibold text-[var(--text-main)]">{result.headline}</div>
              {result.detail && (
                <p className="text-xs text-[var(--text-sub)] leading-relaxed">{result.detail}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
