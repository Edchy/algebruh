import type { Floor } from '../types';

export const f07: Floor = {
  id: 7,
  section: 'balance',
  analogy: 'scale',
  mode: 'solve',
  icon: 'minus',
  showScale: true,
  lesson: [
    { visual: { kind: 'cardRow', parts: [{ boxes: 1 }, '−', { marbles: 2, tone: 'gone' }] } },
    { visual: { kind: 'cardRow', parts: [{ boxes: 1 }, '−', { marbles: 2 }, '=', { marbles: 5 }] } },
    { visual: { kind: 'cardRow', parts: [{ marbles: 5 }, '+', { marbles: 2, tone: 'new' }] }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: 'x − 2 + 2 = 5 + 2' } },
    { visual: { kind: 'equation', text: '7 − 2 = 5' } },
    { visual: { kind: 'equation', text: 'x − 4 = 10' }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'xMinusA', a: [4, 4], b: [10, 10] },
  generator: { kind: 'xMinusA', a: [1, 9], b: [1, 12] },
  harder: [
    { kind: 'mix', of: [{ kind: 'xMinusA', a: [5, 20], b: [5, 25] }, { kind: 'xPlusA', x: [5, 25], a: [5, 20], swap: true }] },
    { kind: 'mix', of: [{ kind: 'xMinusA', a: [15, 60], b: [10, 60] }, { kind: 'xPlusA', x: [15, 60], a: [15, 60], swap: true }] },
  ],
};
