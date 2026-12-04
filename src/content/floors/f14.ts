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
    // From the second level some problems are told as a story.
    { visual: { kind: 'equation', text: '4(x + 2) = 20' } },
  ],
  worked: { kind: 'bagSolve', a: [3, 3], b: [2, 2], x: [5, 5] },
  generator: { kind: 'bagSolve', a: [2, 5], b: [1, 6], x: [1, 9] },
  harder: [
    { kind: 'mix', of: [{ kind: 'bagSolve', a: [3, 7], b: [3, 10], x: [3, 12] }, { kind: 'bagSolve', a: [2, 5], b: [1, 6], x: [1, 9], story: true }] },
    { kind: 'mix', of: [{ kind: 'bagSolve', a: [4, 9], b: [5, 15], x: [4, 12] }, { kind: 'bothSides', a: [3, 9], c: [3, 9], x: [4, 12], b: [10, 40], forms: 3 }, { kind: 'bagSolve', a: [3, 7], b: [3, 10], x: [3, 12], story: true }] },
  ],
};
