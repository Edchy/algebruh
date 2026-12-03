import type { Floor } from '../types';

// The top floor: a minus sign in front of x. Divide by the negative number.
export const f19: Floor = {
  id: 19,
  section: 'belowZero',
  analogy: 'numberLine',
  mode: 'solve',
  icon: 'negBox',
  showScale: true,
  negatives: true,
  lesson: [
    { visual: { kind: 'equation', text: '−3x = (−3) · x' } },
    { visual: { kind: 'equation', text: '−3x = 18' } },
    { visual: { kind: 'equation', text: '−3x ÷ (−3) = 18 ÷ (−3)' } },
    { visual: { kind: 'equation', text: 'x = −6' } },
    { visual: { kind: 'equation', text: '(−3) · (−6) = 18' } },
    { visual: { kind: 'equation', text: '−2x = 10' }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'negCoef', a: [3, 3], x: [6, 6] },
  generator: { kind: 'negCoef', a: [2, 6], x: [1, 9] },
};
