import type { Floor } from '../types';

export const f05: Floor = {
  id: 5,
  section: 'balance',
  analogy: 'scale',
  mode: 'yesNo',
  icon: 'balance',
  showScale: true,
  lesson: [
    { visual: { kind: 'scale', left: '5 + 3', right: '8', draw: true } },
    { visual: { kind: 'scale', left: '5', right: '8', draw: true, gone: [3, 0] } },
    { visual: { kind: 'scale', left: '5', right: '5', draw: true, gone: [3, 3] } },
    { visual: { kind: 'equation', text: '5 + 3 − 3 = 8 − 3' } },
  ],
  worked: { kind: 'sameBothSides', a: [5, 5], b: [3, 3] },
  generator: { kind: 'sameBothSides', a: [1, 9], b: [1, 9] },
  harder: [
    { kind: 'sameBothSides', a: [5, 15], b: [5, 15] },
    { kind: 'sameBothSides', a: [10, 30], b: [10, 30] },
  ],
};
