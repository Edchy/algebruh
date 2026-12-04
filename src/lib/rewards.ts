// Points, streaks and the effects that go with them. Small and local: one number
// for points and one for answers right in a row.
import { useSyncExternalStore } from 'react';
import { play, say } from './sound';

const KEY = 'algebra-spire/xp';
export const XP_PER_RIGHT = 10;
export const STREAK_BONUS = 5; // from the third right answer in a row

type State = { xp: number; streak: number; gain: number; tick: number };
let state: State = { xp: Number(localStorage.getItem(KEY)) || 0, streak: 0, gain: 0, tick: 0 };
const listeners = new Set<() => void>();
const set = (next: State) => {
  state = next;
  localStorage.setItem(KEY, String(next.xp));
  listeners.forEach((l) => l());
};

export function useRewards(): State {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => state,
  );
}

/** What the effects layer draws. */
export type Fx = { kind: 'burst'; x: number; y: number } | { kind: 'confetti' };
const fxListeners = new Set<(fx: Fx) => void>();
export const onFx = (l: (fx: Fx) => void) => (fxListeners.add(l), () => void fxListeners.delete(l));
const emit = (fx: Fx) => fxListeners.forEach((l) => l(fx));

// Where the last click landed, so sparks fly from what he pressed.
let last = { x: innerWidth / 2, y: innerHeight / 2 };
document.addEventListener('pointerdown', (e) => (last = { x: e.clientX, y: e.clientY }), true);

/** An answer came in: sound, points, streak and sparks. */
export function reward(right: boolean) {
  play(right ? 'right' : 'miss');
  if (!right) void say('bruh');
  if (!right) return set({ ...state, streak: 0, gain: 0 });
  const streak = state.streak + 1;
  const gain = XP_PER_RIGHT + (streak >= 3 ? STREAK_BONUS : 0);
  set({ xp: state.xp + gain, streak, gain, tick: state.tick + 1 });
  emit({ kind: 'burst', ...last });
}

/** A floor is cleared: confetti. */
export function celebrate() {
  emit({ kind: 'confetti' });
}

export function resetRewards() {
  set({ xp: 0, streak: 0, gain: 0, tick: 0 });
}
