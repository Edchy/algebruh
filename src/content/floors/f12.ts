import type { Floor } from '../types';

// Boxes in both pans: take the smaller pile off both sides.
export const f12: Floor = {
  id: 12,
  section: 'boxes',
  analogy: 'scale',
  mode: 'solve',
  icon: 'both',
  showScale: true,
  lesson: [
    { visual: { kind: 'scale', left: '5x + 2', right: '3x + 10', x: 4 } },
    { visual: { kind: 'scale', left: '2x + 2', right: '10', x: 4 } },
    { visual: { kind: 'equation', text: '5x + 2 − 3x = 3x + 10 − 3x' } },
    { visual: { kind: 'scale', left: '4x + 1', right: 'x + 13', x: 4 }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '2x + 2 = 10' } },
    // From the second level: the bigger pile may lie on the right, and a box may have been taken away.
    { visual: { kind: 'scale', left: '2x + 9', right: '4x + 1', x: 4 }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '4 = x' } },
    { visual: { kind: 'equation', text: '10 − x = 4' } },
    { visual: { kind: 'equation', text: '10 = 4 + x' }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'bothSides', a: [2, 2], c: [3, 3], x: [4, 4], b: [2, 2] },
  generator: { kind: 'bothSides', a: [1, 4], c: [1, 5], x: [1, 10], b: [1, 9] },
  harder: [
    { kind: 'bothSides', a: [2, 6], c: [2, 7], x: [2, 12], b: [5, 20], forms: 2 },
    { kind: 'mix', of: [{ kind: 'bothSides', a: [3, 9], c: [3, 9], x: [4, 12], b: [10, 40], forms: 3 }, { kind: 'twoStep', a: [6, 12], x: [6, 12], b: [10, 40], swap: true }] },
  ],
};
