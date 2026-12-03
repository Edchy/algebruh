import type { Floor } from '../types';

// Bags: 3(x + 2) is three bags, each holding a box and 2 marbles.
export const f13: Floor = {
  id: 13,
  section: 'boxes',
  analogy: 'bag',
  mode: 'pick',
  icon: 'bag',
  lesson: [
    { visual: { kind: 'cardRow', parts: [{ bags: 1, marbles: 2 }] } },
    { visual: { kind: 'cardRow', parts: [{ bags: 3, marbles: 2 }] } },
    { visual: { kind: 'cardRow', parts: [{ boxes: 3, tone: 'new' }, '+', { marbles: 6, tone: 'new' }] } },
    { visual: { kind: 'cardRow', parts: [{ bags: 3, marbles: 2 }] }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '3(x + 2) = 3x + 6' } },
    { visual: { kind: 'cardRow', parts: [{ bags: 2, marbles: 4 }] }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'expand', a: [3, 3], b: [2, 2] },
  generator: { kind: 'expand', a: [2, 5], b: [1, 6] },
};
