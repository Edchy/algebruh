// Small quiet sounds, made in the browser (no audio files). Off switch on the map.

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

/** A soft tick whenever a button that can be pressed is pressed. */
export function installTapSound() {
  document.addEventListener('pointerdown', (e) => {
    const b = (e.target as Element | null)?.closest?.('button');
    if (b && !(b as HTMLButtonElement).disabled) play('tap');
  });
}
