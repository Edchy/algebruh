import type { Floor } from '../types';

// Minus a minus: taking away a debt makes you richer.
export const f16: Floor = {
  id: 16,
  section: 'belowZero',
  analogy: 'debt',
  mode: 'answer',
  icon: 'debt',
  negatives: true,
  lesson: [
    { visual: { kind: 'scene', emoji: '💰', tag: '5 kr' } },
    { visual: { kind: 'scene', emoji: '📝', tag: '−3 kr' } },
    { visual: { kind: 'equation', text: '5 + (−3) = 2' } },
    { visual: { kind: 'scene', emoji: '🤝', tag: '' } },
    { visual: { kind: 'equation', text: '2 − (−3) = ?' }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '2 − (−3) = 2 + 3' } },
    // Starting below zero: comes from the second level.
    { visual: { kind: 'equation', text: '−4 − (−6) = ?' }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'minusMinus', a: [4, 4], b: [3, 3], plain: true },
  generator: { kind: 'minusMinus', a: [1, 9], b: [1, 9], plain: true },
  harder: [
    { kind: 'minusMinus', a: [5, 20], b: [5, 20] },
    { kind: 'mix', of: [{ kind: 'minusMinus', a: [12, 40], b: [12, 40] }, { kind: 'belowZero', a: [4, 6], b: [4, 6] }] },
  ],
};
