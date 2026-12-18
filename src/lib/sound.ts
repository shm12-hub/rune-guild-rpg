/**
 * 룬길드 8-bit Web Audio 효과음 엔진
 * 외부 음원 파일 없이 저볼륨 레트로 효과음 합성 + 사용자 설정(ON/OFF, 볼륨) 반영
 */

export type SoundEffectType =
  | 'click'
  | 'run'
  | 'clear'
  | 'boss_clear'
  | 'wrong'
  | 'coin'
  | 'equip'
  | 'levelup'
  | 'chest_open'
  | 'chest_unique'
  | 'chest_legendary'
  | 'torch_ignite'
  | 'beam_break'
  | 'shield_crack'
  | 'boss_hit'
  | 'torch_fizzle';

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'square'
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(Math.max(0.001, volume * 0.16), now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSfx(effect: SoundEffectType, enabled: boolean, volume = 0.35) {
  if (!enabled || volume <= 0) return;
  const ctx = getCtx();
  if (!ctx) return;

  switch (effect) {
    case 'click':
      playTone(ctx, 520, 0, 0.05, volume * 0.7, 'square');
      break;
    case 'run':
      playTone(ctx, 392, 0, 0.06, volume * 0.6, 'triangle');
      playTone(ctx, 523, 0.06, 0.07, volume * 0.6, 'triangle');
      break;
    case 'clear':
      playTone(ctx, 523.25, 0, 0.1, volume, 'square');
      playTone(ctx, 659.25, 0.09, 0.1, volume, 'square');
      playTone(ctx, 783.99, 0.18, 0.16, volume, 'square');
      break;
    case 'boss_clear':
      playTone(ctx, 523.25, 0, 0.1, volume, 'square');
      playTone(ctx, 659.25, 0.09, 0.1, volume, 'square');
      playTone(ctx, 783.99, 0.18, 0.1, volume, 'square');
      playTone(ctx, 1046.5, 0.28, 0.28, volume * 1.1, 'square');
      break;
    case 'wrong':
      playTone(ctx, 260, 0, 0.11, volume * 0.8, 'sawtooth');
      playTone(ctx, 195, 0.11, 0.16, volume * 0.8, 'sawtooth');
      break;
    case 'coin':
      playTone(ctx, 987.77, 0, 0.07, volume * 0.85, 'square');
      playTone(ctx, 1318.5, 0.07, 0.14, volume * 0.85, 'square');
      break;
    case 'equip':
      playTone(ctx, 440, 0, 0.06, volume * 0.75, 'triangle');
      playTone(ctx, 660, 0.06, 0.1, volume * 0.75, 'triangle');
      break;
    case 'levelup':
      playTone(ctx, 440, 0, 0.08, volume, 'square');
      playTone(ctx, 554.37, 0.08, 0.08, volume, 'square');
      playTone(ctx, 659.25, 0.16, 0.08, volume, 'square');
      playTone(ctx, 880, 0.24, 0.24, volume, 'square');
      break;
    case 'chest_open':
      playTone(ctx, 392, 0, 0.06, volume * 0.8, 'triangle');
      playTone(ctx, 523.25, 0.07, 0.08, volume * 0.9, 'square');
      playTone(ctx, 659.25, 0.15, 0.16, volume, 'square');
      break;
    case 'chest_unique':
      playTone(ctx, 523.25, 0, 0.08, volume, 'square');
      playTone(ctx, 659.25, 0.08, 0.08, volume, 'square');
      playTone(ctx, 783.99, 0.16, 0.08, volume, 'square');
      playTone(ctx, 1046.5, 0.24, 0.14, volume * 1.1, 'square');
      playTone(ctx, 1318.5, 0.36, 0.28, volume * 1.1, 'triangle');
      break;
    case 'chest_legendary':
      playTone(ctx, 523.25, 0, 0.07, volume, 'square');
      playTone(ctx, 659.25, 0.07, 0.07, volume, 'square');
      playTone(ctx, 783.99, 0.14, 0.07, volume, 'square');
      playTone(ctx, 1046.5, 0.21, 0.09, volume * 1.1, 'square');
      playTone(ctx, 1174.66, 0.3, 0.09, volume * 1.1, 'square');
      playTone(ctx, 1318.5, 0.39, 0.1, volume * 1.2, 'square');
      playTone(ctx, 1567.98, 0.49, 0.36, volume * 1.25, 'triangle');
      break;
    case 'torch_ignite':
      playTone(ctx, 440, 0, 0.05, volume * 0.75, 'triangle');
      playTone(ctx, 659.25, 0.04, 0.08, volume * 0.85, 'square');
      break;
    case 'beam_break':
      playTone(ctx, 880, 0, 0.05, volume * 0.65, 'triangle');
      playTone(ctx, 587.33, 0.04, 0.09, volume * 0.7, 'triangle');
      break;
    case 'shield_crack':
      playTone(ctx, 740, 0, 0.06, volume * 0.9, 'sawtooth');
      playTone(ctx, 493.88, 0.05, 0.08, volume * 0.9, 'square');
      playTone(ctx, 293.66, 0.12, 0.16, volume * 0.95, 'sawtooth');
      break;
    case 'boss_hit':
      playTone(ctx, 180, 0, 0.09, volume * 1.05, 'sawtooth');
      playTone(ctx, 110, 0.07, 0.16, volume * 1.1, 'square');
      break;
    case 'torch_fizzle':
      playTone(ctx, 240, 0, 0.07, volume * 0.55, 'triangle');
      playTone(ctx, 185, 0.06, 0.09, volume * 0.5, 'triangle');
      break;
  }
}
