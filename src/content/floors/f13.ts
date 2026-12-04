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
    // A minus inside the bag: practice asks for it from the second level.
    { visual: { kind: 'equation', text: '3(x − 2) = 3x − 6' } },
    { visual: { kind: 'equation', text: '2(x − 5) = ?' }, quiz: { answer: 0 } },
    // x last in the bag: comes on the top level (and in the bikes module).
    { visual: { kind: 'equation', text: '2(5 − x) = 10 − 2x' } },
  ],
  worked: { kind: 'expand', a: [3, 3], b: [2, 2], plain: true },
  generator: { kind: 'expand', a: [2, 5], b: [1, 6], plain: true },
  harder: [
    { kind: 'expand', a: [3, 9], b: [3, 12] },
    { kind: 'expand', a: [6, 12], b: [6, 20], flip: true },
  ],
};
