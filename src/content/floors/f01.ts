import type { Floor } from '../types';

// Opens with a little history: al-Khwarizmi wrote about hidden numbers, but
// only in words. Then = and the short way of writing a riddle.
export const f01: Floor = {
  id: 1,
  section: 'why',
  analogy: 'box',
  mode: 'pick',
  icon: 'pencil',
  lesson: [
    { visual: { kind: 'portrait' } },
    { visual: { kind: 'library' } },
    { visual: { kind: 'scene', emoji: '🐪', tag: '?' } },
    { visual: { kind: 'book' } },
    { visual: { kind: 'equation', text: 'al-jabr → algebra' } },
    { visual: { kind: 'bubble', i: 1 } },
    { visual: { kind: 'scale', left: '3 + 4', right: '7' } },
    { visual: { kind: 'equation', text: '7 = 3 + 4' }, quiz: { answer: 0 } },
    { visual: { kind: 'bubble', i: 0 } },
    { visual: { kind: 'box' } },
    { visual: { kind: 'equation', text: '☐ + 3 = 7' } },
    { visual: { kind: 'equation', text: '☐ − 2 = 5' } },
  ],
  worked: { kind: 'riddle', x: [4, 4], a: [3, 3] },
  generator: { kind: 'riddle', x: [1, 9], a: [1, 9] },
  harder: [
    { kind: 'riddle', x: [5, 20], a: [3, 12] },
    { kind: 'riddle', x: [10, 40], a: [6, 25] },
  ],
};
