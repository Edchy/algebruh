import type { Floor } from '../types';

export const f04: Floor = {
  id: 4,
  section: 'balance',
  analogy: 'scale',
  mode: 'yesNo',
  icon: 'scale',
  showScale: true,
  lesson: [
    { visual: { kind: 'scale', left: '5', right: '5' } },
    { visual: { kind: 'scale', left: '4 + 3', right: '7' } },
    { visual: { kind: 'scale', left: '4 + 3', right: '8' } },
    { visual: { kind: 'equation', text: '4 + 3 = 7' } },
  ],
  worked: { kind: 'balanceCheck', a: [5, 5], b: [2, 2] },
  generator: { kind: 'balanceCheck', a: [1, 9], b: [1, 9] },
  harder: [
    { kind: 'balanceCheck', a: [5, 20], b: [5, 20] },
    { kind: 'balanceCheck', a: [12, 50], b: [12, 50] },
  ],
};
