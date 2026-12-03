import type { Floor } from '../types';

// Bags on the scale: open the bags first, then solve as before.
export const f14: Floor = {
  id: 14,
  section: 'boxes',
  analogy: 'bag',
  mode: 'solve',
  icon: 'bagScale',
  showScale: true,
  lesson: [
    { visual: { kind: 'scale', left: '3(x + 2)', right: '21', x: 5 } },
    { visual: { kind: 'scale', left: '3x + 6', right: '21', x: 5 } },
    { visual: { kind: 'equation', text: '3x = 15' } },
    { visual: { kind: 'equation', text: 'x = 5' } },
    { visual: { kind: 'scale', left: '2(x + 3)', right: 'x + 10', x: 4 }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'bagSolve', a: [3, 3], b: [2, 2], x: [5, 5] },
  generator: { kind: 'bagSolve', a: [2, 5], b: [1, 6], x: [1, 9] },
};
