import type { Floor } from '../types';

export const f03: Floor = {
  id: 3,
  section: 'box',
  analogy: 'box',
  mode: 'pick',
  icon: 'x',
  lesson: [
    { visual: { kind: 'box', label: 'x' } },
    { visual: { kind: 'equation', text: 'x + 3 = 7' } },
    { visual: { kind: 'box', label: 'x', reveal: 4 } },
  ],
  worked: { kind: 'xPick', x: [5, 5], a: [2, 2] },
  generator: { kind: 'xPick', x: [1, 10], a: [1, 9] },
  harder: [
    { kind: 'xPick', x: [5, 20], a: [5, 15] },
    { kind: 'xPick', x: [12, 50], a: [12, 40] },
  ],
};
