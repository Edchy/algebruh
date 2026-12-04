// The cards he owns: how many of each. Small and local, like the points.
import { useSyncExternalStore } from 'react';
import { type Card, rollCard } from '../content/cards';

const KEY = 'algebra-spire/cards';
export type Owned = Record<number, number>;

function load(): Owned {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Owned;
    // Before cards dropped by chance, floor n gave card n: keep what he had.
    const old = JSON.parse(localStorage.getItem('algebra-spire/v2') ?? 'null');
    const n = localStorage.getItem('algebra-spire/topped') === '1' ? 20 : Number(old?.progress?.highestFloor) || 0;
    return Object.fromEntries(Array.from({ length: Math.min(n, 20) }, (_, i) => [i, 1]));
  } catch {
    return {};
  }
}

let owned: Owned = load();
const listeners = new Set<() => void>();
const set = (next: Owned) => {
  owned = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // no storage: the collection lasts until the page closes
  }
  listeners.forEach((l) => l());
};

export function useOwned(): Owned {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => owned,
  );
}

export type Drop = { card: Card; count: number };

/** Clearing `floor` drops one card into the collection. */
export function dropCard(floor: number, rng?: () => number): Drop {
  const card = rollCard(floor, owned, rng);
  return give(card);
}

export function give(card: Card): Drop {
  const count = (owned[card.id] ?? 0) + 1;
  set({ ...owned, [card.id]: count });
  return { card, count };
}

export function resetCollection() {
  set({});
}
