import React, { useRef, useState } from 'react';
import {
  Cloud,
  CloudOff,
  Download,
  LogOut,
  RefreshCw,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppSettings, GameState } from '../types/rpg';
import {
  isSupabaseConfigured,
  signInWithEmail,
  signOutCloud,
  signUpWithEmail,
} from '../lib/supabaseSync';

interface SettingsScreenProps {
  state: GameState;
  cloudUserEmail: string | null;
  cloudSyncStatus: string;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onImportState: (next: GameState) => void;
  onResetAll: () => void;
  onSyncNow: () => Promise<void>;
  onAuthChanged: () => Promise<void>;
  onTestSound: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  state,
  cloudUserEmail,
  cloudSyncStatus,
  onUpdateSettings,
  onImportState,
  onResetAll,
  onSyncNow,
  onAuthChanged,
  onTestSound,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMsg, setAuthMsg] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [dataMsg, setDataMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const supabaseReady = isSupabaseConfigured();

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pyrpg-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setDataMsg('백업 JSON 파일을 내려받았습니다.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as GameState;
        if (typeof parsed.xp !== 'number' || typeof parsed.coins !== 'number') {
          setDataMsg('올바른 PyRPG 백업 파일이 아닙니다.');
          return;
        }
        onImportState(parsed);
        setDataMsg('백업 데이터를 성공적으로 복원했습니다.');
      } catch {
        setDataMsg('JSON 파일을 읽는 중 오류가 발생했습니다.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleAuth = async (mode: 'signin' | 'signup') => {
    if (!email.trim() || !password.trim()) {
      setAuthMsg('이메일과 비밀번호를 입력해 주세요.');
      return;
    }
    setAuthBusy(true);
    setAuthMsg('');
    const res =
      mode === 'signin'
        ? await signInWithEmail(email.trim(), password)
        : await signUpWithEmail(email.trim(), password);
    setAuthBusy(false);

    if (res.error) {
      setAuthMsg(`오류: ${res.error}`);
      return;
    }
    setAuthMsg(
      mode === 'signin'
        ? '로그인되었습니다. 클라우드와 동기화합니다.'
        : '회원가입이 완료되었습니다. 이메일 인증이 필요할 수 있습니다.'
    );
    await onAuthChanged();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
      {/* 좌측: 화면 · 사운드 · 접근성 설정 */}
      <div className="pixel-panel p-5 space-y-5">
        <div>
          <div className="font-pixel text-xs text-[var(--accent-gold)]">PREFERENCES</div>
          <h2 className="font-bold text-base mt-0.5">화면 · 소리 · 움직임 설정</h2>
        </div>

        {/* 효과음 */}
        <div className="space-y-2.5 pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {state.settings.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              8-bit 효과음
            </div>
            <button
              className={`pixel-btn px-3 py-1 text-xs ${
                state.settings.soundEnabled ? 'pixel-btn-success' : ''
              }`}
              onClick={() => onUpdateSettings({ soundEnabled: !state.settings.soundEnabled })}
            >
              {state.settings.soundEnabled ? '켜짐' : '꺼짐'}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={state.settings.soundVolume}
              disabled={!state.settings.soundEnabled}
              onChange={(e) => onUpdateSettings({ soundVolume: Number(e.target.value) })}
              className="flex-1 accent-[var(--accent-gold)]"
            />
            <span className="text-xs font-mono w-10 text-right">
              {Math.round(state.settings.soundVolume * 100)}%
            </span>
            <button
              className="pixel-btn px-2.5 py-1 text-xs"
              disabled={!state.settings.soundEnabled}
              onClick={onTestSound}
            >
              테스트
            </button>
          </div>
        </div>

        {/* 움직임 줄이기 */}
        <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <div className="text-sm font-semibold">움직임(애니메이션) 줄이기</div>
            <div className="text-xs text-[var(--text-sub)]">
              캐릭터 대기 동작과 반짝임 효과를 멈춥니다.
            </div>
          </div>
          <button
            className={`pixel-btn px-3 py-1 text-xs ${
              state.settings.reducedMotion ? 'pixel-btn-primary' : ''
            }`}
            onClick={() => onUpdateSettings({ reducedMotion: !state.settings.reducedMotion })}
          >
            {state.settings.reducedMotion ? '줄임 켜짐' : '기본 동작'}
          </button>
        </div>

        {/* 글자 크기 */}
        <div className="space-y-2 pb-4 border-b border-[var(--border-subtle)]">
          <div className="text-sm font-semibold">글자 크기</div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['sm', '작게'],
                ['md', '보통 (권장)'],
                ['lg', '크게 (iPad 추천)'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                onClick={() => onUpdateSettings({ fontSize: val })}
                className="py-2 px-2 rounded text-xs font-medium border-2"
                style={{
                  borderColor:
                    state.settings.fontSize === val ? 'var(--accent-gold)' : 'var(--border-subtle)',
                  backgroundColor:
                    state.settings.fontSize === val ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* 테마 */}
        <div className="space-y-2">
          <div className="text-sm font-semibold">색감 테마 (저채도 팔레트)</div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['guild_dark', '딥 길드 다크 (기본)'],
                ['parchment_light', '양피지 라이트'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                onClick={() => onUpdateSettings({ theme: val })}
                className="py-2 px-3 rounded text-xs font-medium border-2"
                style={{
                  borderColor:
                    state.settings.theme === val ? 'var(--accent-gold)' : 'var(--border-subtle)',
                  backgroundColor:
                    state.settings.theme === val ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 우측: 클라우드 동기화 & 백업 관리 */}
      <div className="space-y-5">
        <div className="pixel-panel p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-pixel text-xs text-[var(--accent-arcane)]">CLOUD SYNC</div>
              <h2 className="font-bold text-base mt-0.5">Supabase PC · iPad 동기화</h2>
            </div>
            {supabaseReady ? (
              <span className="text-xs text-[var(--accent-emerald)] inline-flex items-center gap-1">
                <Cloud size={15} /> 연결 준비됨
              </span>
            ) : (
              <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
                <CloudOff size={15} /> 로컬 저장 모드
              </span>
            )}
          </div>

          {!supabaseReady ? (
            <div className="p-3 rounded bg-black/20 border border-[var(--border-subtle)] text-xs text-[var(--text-sub)] space-y-1.5 leading-relaxed">
              <p>
                현재는 <strong>브라우저 로컬 자동 저장 모드</strong>로 안전하게 동작 중입니다.
              </p>
              <p>
                PC와 iPad 간 실시간 동기화를 켜려면 Supabase 프로젝트에{' '}
                <code className="text-[var(--accent-gold)]">supabase/schema.sql</code>을 적용한 뒤{' '}
                <code>VITE_SUPABASE_URL</code>, <code>VITE_SUPABASE_ANON_KEY</code> 환경 변수를 연결하면 바로 로그인·동기화가 활성화됩니다.
              </p>
            </div>
          ) : cloudUserEmail ? (
            <div className="space-y-3">
              <div className="p-3 rounded bg-[var(--accent-emerald-bg)] border border-[var(--accent-emerald)] text-xs space-y-1">
                <div>
                  로그인 계정: <strong>{cloudUserEmail}</strong>
                </div>
                <div className="text-[var(--text-sub)]">상태: {cloudSyncStatus}</div>
              </div>
              <div className="flex gap-2">
                <button className="pixel-btn pixel-btn-primary px-3.5 py-2 text-xs" onClick={onSyncNow}>
                  <RefreshCw size={14} /> 지금 동기화
                </button>
                <button
                  className="pixel-btn px-3.5 py-2 text-xs"
                  onClick={async () => {
                    await signOutCloud();
                    await onAuthChanged();
                  }}
                >
                  <LogOut size={14} /> 로그아웃
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <input
                type="email"
                placeholder="이메일 주소"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded bg-[var(--bg-code)] border border-[var(--border-pixel)] text-sm text-[var(--text-main)]"
              />
              <input
                type="password"
                placeholder="비밀번호 (6자 이상)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 rounded bg-[var(--bg-code)] border border-[var(--border-pixel)] text-sm text-[var(--text-main)]"
              />
              <div className="flex gap-2">
                <button
                  className="pixel-btn pixel-btn-primary flex-1 py-2 text-xs"
                  disabled={authBusy}
                  onClick={() => handleAuth('signin')}
                >
                  로그인
                </button>
                <button
                  className="pixel-btn flex-1 py-2 text-xs"
                  disabled={authBusy}
                  onClick={() => handleAuth('signup')}
                >
                  새 계정 등록
                </button>
              </div>
              {authMsg && <p className="text-xs text-[var(--accent-gold)]">{authMsg}</p>}
            </div>
          )}
        </div>

        {/* 백업 & 초기화 */}
        <div className="pixel-panel p-5 space-y-4">
          <h3 className="font-bold text-sm">데이터 백업 및 관리</h3>
          <div className="flex flex-wrap gap-2">
            <button className="pixel-btn px-3.5 py-2 text-xs" onClick={handleExportJson}>
              <Download size={14} /> JSON 백업 내보내기
            </button>
            <button
              className="pixel-btn px-3.5 py-2 text-xs"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} /> JSON 불러오기
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImportFile}
            />
          </div>

          {dataMsg && <p className="text-xs text-[var(--accent-emerald)]">{dataMsg}</p>}

          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
            {!confirmReset ? (
              <button
                className="pixel-btn px-3 py-1.5 text-xs text-[var(--accent-crimson)]"
                onClick={() => setConfirmReset(true)}
              >
                <Trash2 size={13} /> 로컬 학습 기록 초기화
              </button>
            ) : (
              <div className="p-3 rounded bg-[var(--accent-crimson-bg)] border border-[var(--accent-crimson)] space-y-2 text-xs">
                <p>모든 로컬 진도·코인·치장템을 초기 상태로 되돌릴까요? (백업을 먼저 권장합니다)</p>
                <div className="flex gap-2">
                  <button
                    className="pixel-btn pixel-btn-danger px-3 py-1 text-xs"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                      setDataMsg('초기 상태로 되돌렸습니다.');
                    }}
                  >
                    네, 초기화합니다
                  </button>
                  <button
                    className="pixel-btn px-3 py-1 text-xs"
                    onClick={() => setConfirmReset(false)}
                  >
                    취소
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
