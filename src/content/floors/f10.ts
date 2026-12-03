import type { Floor } from '../types';

export const f10: Floor = {
  id: 10,
  section: 'balance',
  analogy: 'box',
  mode: 'solve',
  icon: 'gift',
  showScale: true,
  lesson: [
    { visual: { kind: 'scale', left: '2x + 1', right: '9', x: 4, draw: true } },
    { visual: { kind: 'scale', left: '2x', right: '8', x: 4, draw: true, gone: [1, 1] } },
    { visual: { kind: 'scale', left: '2x', right: '8', x: 4, draw: true }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '2x + 1 − 1 = 9 − 1' } },
    { visual: { kind: 'equation', text: '2x ÷ 2 = 8 ÷ 2' } },
    { visual: { kind: 'scale', left: '3x + 2', right: '11', x: 3, draw: true }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'twoStep', a: [2, 2], x: [4, 4], b: [1, 1] },
  generator: { kind: 'twoStep', a: [2, 6], x: [1, 10], b: [1, 10] },
};
