import type { Floor } from '../types';

export const f02: Floor = {
  id: 2,
  section: 'box',
  analogy: 'box',
  mode: 'answer',
  icon: 'box',
  lesson: [
    { visual: { kind: 'equation', text: '☐ + 3 = 7' } },
    { visual: { kind: 'box', reveal: 4 } },
    { visual: { kind: 'equation', text: '4 + 3 = 7' } },
  ],
  worked: { kind: 'boxPlus', x: [4, 4], a: [3, 3] },
  generator: { kind: 'boxPlus', x: [1, 9], a: [1, 9] },
  harder: [
    { kind: 'boxPlus', x: [5, 15], a: [5, 15], minus: true },
    { kind: 'boxPlus', x: [12, 40], a: [12, 40], minus: true },
  ],
};
