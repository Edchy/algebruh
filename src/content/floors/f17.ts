import type { Floor } from '../types';

// Signs when multiplying: a minus sign means "turn around".
export const f17: Floor = {
  id: 17,
  section: 'belowZero',
  analogy: 'numberLine',
  mode: 'answer',
  icon: 'signs',
  negatives: true,
  lesson: [
    { visual: { kind: 'numberLine', start: 0, by: 2, count: 3, from: -7, to: 7 } },
    { visual: { kind: 'numberLine', start: 0, by: -2, count: 3, from: -7, to: 7 } },
    { visual: { kind: 'scene', emoji: '🔄', tag: '−' } },
    { visual: { kind: 'numberLine', start: 0, by: 2, count: 3, from: -7, to: 7 } },
    { visual: { kind: 'equation', text: '(−4) · 2 = ?' }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '(−3) · (−5) = ?' }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '− · − = +     + · − = −' } },
    // Dividing follows the same rule; the top floor needs it.
    { visual: { kind: 'equation', text: '(−12) ÷ 3 = −4' } },
    { visual: { kind: 'equation', text: '18 ÷ (−3) = ?' }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'signsMul', a: [3, 3], b: [2, 2] },
  generator: { kind: 'signsMul', a: [1, 9], b: [1, 9] },
  harder: [
    { kind: 'signsMul', a: [3, 12], b: [3, 12], div: true },
    { kind: 'mix', of: [{ kind: 'signsMul', a: [6, 12], b: [6, 12], div: true }, { kind: 'minusMinus', a: [12, 40], b: [12, 40] }] },
  ],
};
