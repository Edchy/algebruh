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
    // Boxes can be taken away as well: practice asks for it from the second level.
    { visual: { kind: 'cardRow', parts: [{ boxes: 3 }, { boxes: 2, tone: 'gone' }] }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '5x − 2x = 3x' } },
  ],
  worked: { kind: 'collect', a: [2, 2], b: [3, 3], c: [4, 4], plain: true },
  generator: { kind: 'collect', a: [1, 6], b: [1, 6], c: [1, 9], plain: true },
  harder: [
    { kind: 'collect', a: [3, 12], b: [3, 12], c: [5, 20] },
    { kind: 'collect', a: [8, 25], b: [8, 25], c: [10, 40] },
  ],
};
