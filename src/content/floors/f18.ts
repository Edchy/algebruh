import type { Floor } from '../types';

// Negative answers: x can be below zero.
export const f18: Floor = {
  id: 18,
  section: 'belowZero',
  analogy: 'numberLine',
  mode: 'solve',
  icon: 'negX',
  showScale: true,
  negatives: true,
  lesson: [
    { visual: { kind: 'scene', emoji: '🌡️', tag: '? → 3°' } },
    { visual: { kind: 'equation', text: 'x + 7 = 3' } },
    { visual: { kind: 'equation', text: 'x + 7 − 7 = 3 − 7' } },
    { visual: { kind: 'numberLine', start: 3, by: -7, count: 1, from: -6, to: 5 } },
    { visual: { kind: 'equation', text: 'x = −4' } },
    { visual: { kind: 'equation', text: 'x + 5 = 2' }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'negAnswer', x: [4, 4], a: [7, 7] },
  generator: { kind: 'negAnswer', x: [1, 9], a: [1, 12] },
  harder: [
    { kind: 'negAnswer', x: [5, 20], a: [5, 25] },
    { kind: 'mix', of: [{ kind: 'negAnswer', x: [10, 40], a: [10, 50] }, { kind: 'twoStep', a: [6, 12], x: [6, 12], b: [10, 40], swap: true }] },
  ],
};
