import type { Floor } from '../types';

// Section D starts: numbers go on below zero, like a thermometer.
export const f15: Floor = {
  id: 15,
  section: 'belowZero',
  analogy: 'numberLine',
  mode: 'answer',
  icon: 'thermo',
  negatives: true,
  lesson: [
    { visual: { kind: 'scene', emoji: '🌡️', tag: '2°' } },
    { visual: { kind: 'numberLine', start: 2, by: -1, count: 2, from: -5, to: 5 } },
    { visual: { kind: 'numberLine', start: 0, by: -1, count: 3, from: -5, to: 5 } },
    { visual: { kind: 'numberLine', start: -3, from: -5, to: 5 } },
    { visual: { kind: 'numberLine', start: 1, from: -5, to: 5 }, quiz: { answer: 0 } },
    { visual: { kind: 'equation', text: '2 − 5 = −3' } },
    // Up again from below zero, and further down from below zero: both come from the second level.
    { visual: { kind: 'numberLine', start: -4, by: 1, count: 2, from: -5, to: 5 } },
    { visual: { kind: 'numberLine', start: -2, from: -6, to: 4 }, quiz: { answer: 0 } },
  ],
  worked: { kind: 'belowZero', a: [2, 2], b: [3, 3], plain: true },
  generator: { kind: 'belowZero', a: [0, 6], b: [1, 6], plain: true },
  harder: [
    // the number line on screen runs from −12 to 8, so these stay inside it
    { kind: 'belowZero', a: [2, 6], b: [3, 6] },
    { kind: 'belowZero', a: [4, 6], b: [4, 6] },
  ],
};
