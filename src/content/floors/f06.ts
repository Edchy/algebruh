import type { Floor } from '../types';

export const f06: Floor = {
  id: 6,
  section: 'balance',
  analogy: 'scale',
  mode: 'solve',
  icon: 'plus',
  showScale: true,
  lesson: [
    { visual: { kind: 'scale', left: 'x + 3', right: '7', x: 4, draw: true } },
    { visual: { kind: 'scale', left: 'x', right: '4', x: 4, draw: true, gone: [3, 3] } },
    { visual: { kind: 'scale', left: 'x', right: '4', x: 4, draw: true }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: 'x + 3 − 3 = 7 − 3' } },
    { visual: { kind: 'equation', text: '4 + 3 = 7' } },
    { visual: { kind: 'scale', left: 'x + 5', right: '12', x: 7, draw: true }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'xPlusA', x: [7, 7], a: [5, 5] },
  generator: { kind: 'xPlusA', x: [1, 15], a: [1, 12] },
};
