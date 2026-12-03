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
  ],
  worked: { kind: 'minusMinus', a: [4, 4], b: [3, 3] },
  generator: { kind: 'minusMinus', a: [1, 9], b: [1, 9] },
};
