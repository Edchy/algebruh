import type { Floor } from '../types';

// Section C starts: boxes of the same kind can be put in one pile.
export const f11: Floor = {
  id: 11,
  section: 'boxes',
  analogy: 'box',
  mode: 'pick',
  icon: 'collect',
  lesson: [
    { visual: { kind: 'cardRow', parts: [{ boxes: 2 }, '+', { boxes: 3 }] } },
    { visual: { kind: 'cardRow', parts: [{ boxes: 5, tone: 'new' }] } },
    { visual: { kind: 'equation', text: '2x + 3x = 5x' } },
    { visual: { kind: 'cardRow', parts: [{ boxes: 4 }, '+', { boxes: 2 }] }, quiz: { answer: 0 } },
    { visual: { kind: 'cardRow', parts: [{ boxes: 5 }, '+', { marbles: 4, tone: 'new' }] } },
    { visual: { kind: 'equation', text: '2x + 3x + 4 = 5x + 4' } },
    { visual: { kind: 'cardRow', parts: [{ boxes: 3 }, '+', { marbles: 2 }, '+', { boxes: 1 }] }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'collect', a: [2, 2], b: [3, 3], c: [4, 4] },
  generator: { kind: 'collect', a: [1, 6], b: [1, 6], c: [1, 9] },
};
