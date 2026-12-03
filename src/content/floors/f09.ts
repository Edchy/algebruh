import type { Floor } from '../types';

export const f09: Floor = {
  id: 9,
  section: 'balance',
  analogy: 'box',
  mode: 'solve',
  icon: 'share',
  showScale: true,
  lesson: [
    { visual: { kind: 'cardRow', parts: [{ boxes: 1 }] } },
    { visual: { kind: 'cardRow', parts: [{ marbles: 3 }, { marbles: 3 }, { marbles: 3 }, { marbles: 3 }] } },
    { visual: { kind: 'cardRow', parts: [{ marbles: 3 }, { marbles: 3 }, { marbles: 3 }, { marbles: 3 }] }, quiz: { answer: 0 } },
    { visual: { kind: 'cardRow', parts: [{ marbles: 12, tone: 'new' }] } },
    { visual: { kind: 'equation', text: 'x ÷ 4 · 4 = 3 · 4' } },
    { visual: { kind: 'equation', text: 'x ÷ 2 = 5' }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'xDivA', a: [4, 4], q: [3, 3] },
  generator: { kind: 'xDivA', a: [2, 9], q: [1, 10] },
};
