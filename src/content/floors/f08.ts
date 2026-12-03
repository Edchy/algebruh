import type { Floor } from '../types';

export const f08: Floor = {
  id: 8,
  section: 'balance',
  analogy: 'box',
  mode: 'solve',
  icon: 'boxes',
  showScale: true,
  lesson: [
    { visual: { kind: 'cardRow', parts: [{ boxes: 3 }] } },
    { visual: { kind: 'scale', left: '3x', right: '12', x: 4, draw: true } },
    { visual: { kind: 'cardRow', parts: [{ marbles: 12 }] }, quiz: { answer: 0 } },
    { visual: { kind: 'cardRow', parts: [{ marbles: 4 }, '+', { marbles: 4 }, '+', { marbles: 4 }] } },
    { visual: { kind: 'equation', text: '3x ÷ 3 = 12 ÷ 3' } },
    { visual: { kind: 'scale', left: '2x', right: '10', x: 5, draw: true }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'aX', a: [3, 3], x: [4, 4] },
  generator: { kind: 'aX', a: [2, 9], x: [1, 10] },
};
