// Small quiet sounds, made in the browser, plus two short voice clips from public/sounds.
// Off switch on the map.

const KEY = 'algebra-spire/sound';
let ctx: AudioContext | null = null;

export const soundOn = (): boolean => localStorage.getItem(KEY) !== '0';
export const setSound = (on: boolean) => localStorage.setItem(KEY, on ? '1' : '0');

type Note = { hz: number; at: number; len: number; gain: number; type?: OscillatorType };

const SOUNDS: Record<string, Note[]> = {
  // a soft tick for every key and button
  tap: [{ hz: 660, at: 0, len: 0.045, gain: 0.025 }],
  // two rising notes for a right answer
  right: [
    { hz: 523.25, at: 0, len: 0.16, gain: 0.05 },
    { hz: 783.99, at: 0.11, len: 0.26, gain: 0.05 },
  ],
  // one low, round note for "not yet": a nudge, never a buzzer
  miss: [{ hz: 220, at: 0, len: 0.2, gain: 0.04, type: 'triangle' }],
  // three notes for climbing a floor
  climb: [
    { hz: 523.25, at: 0, len: 0.16, gain: 0.05 },
    { hz: 659.25, at: 0.12, len: 0.16, gain: 0.05 },
    { hz: 783.99, at: 0.24, len: 0.4, gain: 0.05 },
  ],
};

export type Sound = 'tap' | 'right' | 'miss' | 'climb';

export function play(name: Sound) {
  if (!soundOn()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const now = ctx.currentTime;
    for (const n of SOUNDS[name]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type ?? 'sine';
      osc.frequency.value = n.hz;
      // quick soft attack, smooth fade: no click at either end
      gain.gain.setValueAtTime(0, now + n.at);
      gain.gain.linearRampToValueAtTime(n.gain, now + n.at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.at + n.len);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + n.at);
      osc.stop(now + n.at + n.len + 0.02);
    }
  } catch {
    // No audio available: stay silent.
  }
}

// ---------- the ultimate card ----------
/** About seven seconds: a rising rumble, a hit, then a slow heroic chord climb. Only ever heard once in ten thousand drops. */
export function playEpic() {
  if (!soundOn()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const ac = ctx, t0 = ac.currentTime + 0.05, HIT = 1.7;
    const out = ac.createGain();
    out.gain.value = 0.5;
    out.connect(ac.destination);
    const tone = (type: OscillatorType, hz: number, at: number, len: number, gain: number, toHz?: number, attack = 0.02) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(hz, t0 + at);
      if (toHz) o.frequency.exponentialRampToValueAtTime(toHz, t0 + at + len);
      g.gain.setValueAtTime(0.0001, t0 + at);
      g.gain.linearRampToValueAtTime(gain, t0 + at + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
      o.connect(g).connect(out);
      o.start(t0 + at);
      o.stop(t0 + at + len + 0.05);
    };
    const noise = (at: number, len: number, gain: number, from: number, to: number) => {
      const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = buf;
      f.type = 'lowpass';
      f.frequency.setValueAtTime(from, t0 + at);
      f.frequency.exponentialRampToValueAtTime(to, t0 + at + len);
      g.gain.setValueAtTime(0.0001, t0 + at);
      g.gain.linearRampToValueAtTime(gain, t0 + at + Math.min(0.05, len / 2));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
      src.connect(f).connect(g).connect(out);
      src.start(t0 + at);
    };
    // the ground shakes and the air rushes in
    tone('sawtooth', 38, 0, HIT, 0.22, 70, HIT * 0.9);
    tone('sine', 55, 0, HIT, 0.3, 110, HIT * 0.9);
    noise(0, HIT, 0.25, 200, 6000);
    // the hit
    tone('sine', 160, HIT, 1.4, 0.7, 32);
    noise(HIT, 1.6, 0.5, 9000, 300);
    // D minor, B flat, F, C: each chord a step brighter, with a bell on top
    const chords = [[146.83, 220, 293.66, 349.23], [116.54, 233.08, 293.66, 349.23], [174.61, 261.63, 349.23, 440], [130.81, 261.63, 392, 523.25]];
    chords.forEach((c, i) => {
      const at = HIT + 0.15 + i * 1.15, len = i === 3 ? 2.6 : 1.3;
      for (const hz of c) {
        tone('sawtooth', hz, at, len, 0.07, undefined, 0.08);
        tone('triangle', hz * 2, at, len, 0.05, undefined, 0.08);
      }
      tone('sine', c[3] * 2, at, 0.9, 0.09);
      tone('sine', c[0] / 2, at, len, 0.2, undefined, 0.05);
    });
  } catch {
    // No audio available: stay silent.
  }
}

// ---------- the mage's voice ----------
// He does not speak words: each letter he "says" is one short nasal chirp that slides up or down.
// The letter picks the note, so the same word always sounds the same.
const CHIRP_STEPS = [0, 3, 5, 7, 10, 12, 15];

export function babble(letter: string) {
  if (!soundOn()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const code = letter.toLowerCase().charCodeAt(0) || 0;
    const hz = 430 * 2 ** (CHIRP_STEPS[code % CHIRP_STEPS.length] / 12);
    const now = ctx.currentTime, len = 0.075;
    const osc = ctx.createOscillator(), nose = ctx.createBiquadFilter(), gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(hz, now);
    osc.frequency.exponentialRampToValueAtTime(hz * (code % 3 === 0 ? 0.72 : 1.3), now + len);
    nose.type = 'bandpass';
    nose.frequency.value = 1500;
    nose.Q.value = 3;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + len);
    osc.connect(nose).connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + len + 0.02);
  } catch {
    // No audio available: stay silent.
  }
}

// ---------- voice clips ----------
// Swap the files in public/sounds for your own recordings; the names stay the same.
export type Clip = 'bruh' | 'welcome';
const clips = new Map<Clip, HTMLAudioElement>();

/** Plays a recorded clip. Resolves false if the browser will not play it yet (no click so far) or the file is missing. */
export async function say(name: Clip): Promise<boolean> {
  if (!soundOn()) return false;
  try {
    let a = clips.get(name);
    if (!a) clips.set(name, (a = new Audio(`/sounds/${name}.mp3`)));
    a.currentTime = 0;
    await a.play();
    return true;
  } catch {
    return false;
  }
}

const KEY_LABELS: Record<string, string[]> = { '-': ['−', '(−)'], '*': ['×', '·'], '/': ['÷'], Enter: ['OK'] };

/** The on-screen key a typed key stands for, if one is showing. */
function keyFor(key: string): HTMLButtonElement | undefined {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
  if (key === 'Backspace') return buttons.find((b) => b.getAttribute('aria-label') === 'delete');
  const labels = KEY_LABELS[key] ?? [key];
  const match = buttons.find((b) => labels.includes(b.textContent?.trim() ?? ''));
  // Enter also stands for the main button of the keypad in view ("Do it on both sides").
  if (!match && key === 'Enter') return document.querySelector<HTMLButtonElement>('[class*=picker] .btn-primary:not(:disabled)') ?? undefined;
  return match;
}

/** A soft tick whenever a button that can be pressed is pressed, by pointer or keyboard. */
export function installTapSound() {
  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!/^[0-9x+\-*/=]$/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Enter') return;
    if ((e.target as Element | null)?.closest?.('input, textarea')) return;
    const b = keyFor(e.key);
    if (!b) return;
    play('tap');
    b.setAttribute('data-pressed', '');
    setTimeout(() => b.removeAttribute('data-pressed'), 130);
  });
  document.addEventListener('pointerdown', (e) => {
    const b = (e.target as Element | null)?.closest?.('button');
    if (b && !(b as HTMLButtonElement).disabled) play('tap');
  });
}
