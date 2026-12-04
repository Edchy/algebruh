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
    // The outer layer can be a minus too: practice asks for it from the second level.
    { visual: { kind: 'equation', text: '3x − 4 = 11' }, quiz: { answer: 0 } },
    // Equations come from real things: from the second level some problems are told as a story.
    { visual: { kind: 'equation', text: '3x + 5 = 26' } },
  ],
  worked: { kind: 'twoStep', a: [2, 2], x: [4, 4], b: [1, 1], plain: true },
  generator: { kind: 'twoStep', a: [2, 6], x: [1, 10], b: [1, 10], plain: true },
  harder: [
    { kind: 'mix', of: [{ kind: 'twoStep', a: [3, 9], x: [3, 12], b: [5, 20], swap: true }, { kind: 'twoStep', a: [2, 6], x: [2, 10], b: [2, 10], story: true }] },
    { kind: 'mix', of: [{ kind: 'twoStep', a: [6, 12], x: [6, 12], b: [10, 40], swap: true }, { kind: 'xDivA', a: [6, 12], q: [6, 12] }, { kind: 'twoStep', a: [3, 9], x: [3, 12], b: [5, 20], story: true }] },
  ],
};
