import type { Floor } from '../types';

// The first chapter: you already do algebra in your head. Then: a hidden
// number needs a clue, finding it means thinking backwards (undo), and hidden
// numbers are everywhere. One situation (trading cards) runs through it all.
export const f00: Floor = {
  id: 0,
  section: 'why',
  analogy: 'box',
  mode: 'answer',
  icon: 'pouch',
  lesson: [
    // You can already do this.
    { visual: { kind: 'cardRow', parts: [{ cards: 3 }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 3 }, '+', { hidden: true }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 8 }] }, quiz: { answer: 1 } },
    { visual: { kind: 'cardRow', parts: [{ cards: 3 }, '+', { hidden: true }, '=', '8'] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 3 }, '+', { cards: 5, tone: 'new' }, '=', '8'] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 3 }, '+', { hidden: true }, '=', '8'] } },
    // A hidden number needs a clue.
    { visual: { kind: 'cardRow', parts: [{ pack: '?' }] } },
    { visual: { kind: 'cardRow', parts: [{ pack: '?' }] }, quiz: { answer: 2 } },
    { visual: { kind: 'scene', emoji: '🤫', tag: '' } },
    { visual: { kind: 'bubble', i: 0 } },
    { visual: { kind: 'cardRow', parts: [{ cards: 2 }, '+', { pack: '?' }, '=', '6'] }, quiz: { answer: 1 } },
    { visual: { kind: 'cardRow', parts: [{ cards: 2 }, '+', { pack: '4' }, '=', '6'] } },
    // Think backwards: undo.
    { visual: { kind: 'cardRow', parts: [{ cards: 4 }, { cards: 2, tone: 'gone' }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 4 }, '+', { cards: 2, tone: 'new' }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 4 }, '−', { cards: 2, tone: 'gone' }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 2 }, '+', { cards: 3, tone: 'new' }] }, quiz: { answer: 1 } },
    { visual: { kind: 'cardRow', parts: [{ cards: 5 }, '−', { cards: 4, tone: 'gone' }] }, quiz: { answer: 1 } },
    { visual: { kind: 'equation', text: '4 + 2 − 2 = 4' } },
    // Hidden numbers are everywhere.
    { visual: { kind: 'scene', emoji: '🎮', tag: '6 → 10' }, quiz: { answer: 1 } },
    { visual: { kind: 'scene', emoji: '🐷', tag: '30 kr → 50 kr' }, quiz: { answer: 0 } },
    { visual: { kind: 'scene', emoji: '🎬', tag: '? → 19:00' }, quiz: { answer: 0 } },
    { visual: { kind: 'cardRow', parts: [{ pack: '?' }] } },
  ],
  watch: [
    { visual: { kind: 'cardRow', parts: [{ pack: '?' }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 2 }, '+', { pack: '?' }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 2 }, '+', { pack: '?' }, '=', '5'] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 3 }, { cards: 2, tone: 'gone' }] } },
    { visual: { kind: 'cardRow', parts: [{ cards: 2 }, '+', { pack: '3' }, '=', '5'] } },
  ],
  altLesson: [
    { visual: { kind: 'cup' } },
    { visual: { kind: 'cup', marbles: 2 } },
    { visual: { kind: 'cup', reveal: 3, marbles: 2 } },
    { visual: { kind: 'book' } },
  ],
  worked: { kind: 'story', x: [3, 3], a: [2, 2] },
  generator: { kind: 'story', x: [1, 9], a: [1, 6] },
};
