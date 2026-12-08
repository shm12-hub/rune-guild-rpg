import React, { useState } from 'react';
import { Globe, LogIn, ShieldCheck, UserPlus, X } from 'lucide-react';
import { PixelAvatar } from './PixelAvatar';
import {
  signInWithEmail,
  signUpWithEmail,
} from '../lib/supabaseSync';
import { createInitialState } from '../lib/gameLogic';

interface PrivateAuthGateProps {
  onAuthenticated: () => Promise<void>;
  onContinueAsGuest?: () => void;
}

export const PrivateAuthGate: React.FC<PrivateAuthGateProps> = ({
  onAuthenticated,
  onContinueAsGuest,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const previewLoadout = createInitialState().equipped;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setMessage({ ok: false, text: '이메일 주소를 입력해 주세요.' });
      return;
    }

    if (password.length < 6) {
      setMessage({ ok: false, text: '비밀번호는 6자 이상으로 입력해 주세요.' });
      return;
    }

    if (mode === 'signup' && password !== passwordConfirm) {
      setMessage({ ok: false, text: '비밀번호 확인이 일치하지 않습니다.' });
      return;
    }

    setBusy(true);
    const res =
      mode === 'signin'
        ? await signInWithEmail(normalizedEmail, password)
        : await signUpWithEmail(normalizedEmail, password);
    setBusy(false);

    if (res.error) {
      let friendly = res.error;
      if (friendly.includes('Invalid login credentials')) {
        friendly =
          '이메일 또는 비밀번호가 맞지 않습니다. 처음 접속하셨다면 [회원가입] 탭에서 계정을 먼저 등록해 주세요.';
      } else if (friendly.includes('Email not confirmed')) {
        friendly =
          '이메일 인증이 아직 완료되지 않았습니다. 입력하신 이메일의 받은편지함에서 인증 링크를 한 번 눌러주세요.';
      } else if (friendly.includes('User already registered')) {
        friendly = '이미 등록된 계정입니다. [로그인] 탭에서 로그인해 주세요.';
      }
      setMessage({ ok: false, text: friendly });
      return;
    }

    if (mode === 'signup') {
      setMessage({
        ok: true,
        text: '계정이 등록되었습니다! 바로 접속하거나, 인증 메일이 왔다면 링크 클릭 후 로그인해 주세요.',
      });
      await onAuthenticated();
      return;
    }

    await onAuthenticated();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="pixel-panel w-full max-w-md p-6 space-y-5 relative my-auto">
        {onContinueAsGuest && (
          <button
            type="button"
            onClick={onContinueAsGuest}
            className="absolute top-3.5 right-3.5 p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/5"
            aria-label="닫기"
            title="로그인 없이 계속하기"
          >
            <X size={16} />
          </button>
        )}

        {/* 헤더 */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--accent-gold-bg)] border border-[var(--accent-gold)] font-pixel text-[11px] text-[var(--accent-gold)]">
            <Globe size={12} /> CLOUD SYNC ACCOUNT
          </div>

          <div className="flex justify-center">
            <div className="rounded overflow-hidden border-2 border-[var(--border-strong)] bg-[#14171e]">
              <PixelAvatar loadout={previewLoadout} scale={4} animate={true} />
            </div>
          </div>

          <div>
            <h1 className="font-pixel text-xl">PyRPG (PR)</h1>
            <p className="text-xs text-[var(--text-sub)] mt-1">
              로그인하면 PC와 iPad 간 학습 진도·보유 아이템·상자가 자동 동기화됩니다.
            </p>
          </div>
        </div>

        {/* 로그인 / 회원가입 탭 */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setMessage(null);
            }}
            className="py-2 rounded text-xs font-semibold border-2 flex items-center justify-center gap-1.5"
            style={{
              borderColor: mode === 'signin' ? 'var(--accent-gold)' : 'var(--border-subtle)',
              backgroundColor: mode === 'signin' ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
            }}
          >
            <LogIn size={14} /> 로그인
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setMessage(null);
            }}
            className="py-2 rounded text-xs font-semibold border-2 flex items-center justify-center gap-1.5"
            style={{
              borderColor: mode === 'signup' ? 'var(--accent-gold)' : 'var(--border-subtle)',
              backgroundColor: mode === 'signup' ? 'var(--accent-gold-bg)' : 'var(--bg-card)',
            }}
          >
            <UserPlus size={14} /> 회원가입
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs text-[var(--text-sub)] block">이메일 주소</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3 py-2 rounded bg-[var(--bg-code)] border border-[var(--border-pixel)] text-sm text-[var(--text-main)]"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-[var(--text-sub)] block">
              {mode === 'signin' ? '비밀번호' : '사용할 비밀번호 (6자 이상)'}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              className="w-full px-3 py-2 rounded bg-[var(--bg-code)] border border-[var(--border-pixel)] text-sm text-[var(--text-main)]"
              required
              minLength={6}
            />
          </div>

          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-xs text-[var(--text-sub)] block">비밀번호 확인</label>
              <input
                type="password"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                placeholder="비밀번호를 한 번 더 입력하세요"
                className="w-full px-3 py-2 rounded bg-[var(--bg-code)] border border-[var(--border-pixel)] text-sm text-[var(--text-main)]"
                required
                minLength={6}
              />
            </div>
          )}

          {message && (
            <div
              className="p-3 rounded text-xs leading-relaxed border"
              style={{
                borderColor: message.ok ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
                backgroundColor: message.ok
                  ? 'var(--accent-emerald-bg)'
                  : 'var(--accent-crimson-bg)',
              }}
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="pixel-btn pixel-btn-primary w-full py-2.5 text-sm"
          >
            {busy
              ? '확인 중...'
              : mode === 'signin'
              ? '로그인하고 동기화하기'
              : '새 계정 등록하고 시작하기'}
          </button>

          {onContinueAsGuest && (
            <button
              type="button"
              onClick={onContinueAsGuest}
              className="pixel-btn w-full py-2 text-xs"
            >
              로그인 없이 바로 시작하기 (이 기기에 자동 저장)
            </button>
          )}
        </form>

        <div className="pt-2 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] flex items-start gap-1.5 leading-relaxed">
          <ShieldCheck size={14} className="shrink-0 mt-0.5 text-[var(--accent-emerald)]" />
          <span>
            데이터베이스 보안 정책(RLS)으로 모든 사용자의 학습 진도와 아이템은 본인 계정으로 안전하게 격리됩니다.
          </span>
        </div>
      </div>
    </div>
  );
};
