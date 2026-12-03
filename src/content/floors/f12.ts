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
  ],
  worked: { kind: 'bothSides', a: [2, 2], c: [3, 3], x: [4, 4], b: [2, 2] },
  generator: { kind: 'bothSides', a: [1, 4], c: [1, 5], x: [1, 10], b: [1, 9] },
};
