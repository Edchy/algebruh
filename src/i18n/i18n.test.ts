import { describe, it, expect } from 'vitest';
import { en } from './en';
import { sv } from './sv';
import { FLOORS } from '../content/floors';

const sentences = (s: string) => s.split(/(?<=[.!?])\s+/).filter(Boolean).length;

describe.each([en, sv])('strings ($lang)', (t) => {
  it('has text for every floor and every lesson card', () => {
    for (const f of FLOORS) {
      const ft = t.floors[f.id];
      expect(ft, `floor ${f.id}`).toBeDefined();
      expect(ft.cards.length).toBe(f.lesson.length);
      if (f.altLesson) expect(ft.altCards?.length).toBe(f.altLesson.length);
      if (f.watch) expect(ft.watchCards?.length).toBe(f.watch.length);
      expect(ft.hints.length).toBeGreaterThanOrEqual(2);
      if (f.mode === 'yesNo' || f.mode === 'pick') expect(ft.question).toBeTruthy();
    }
  });

  it('gives every quiz card its choices, with the answer among them', () => {
    for (const f of FLOORS)
      f.lesson.forEach((c, i) => {
        if (!c.quiz) return;
        const choices = t.floors[f.id].choices?.[i];
        expect(choices, `floor ${f.id} card ${i}`).toBeDefined();
        expect(c.quiz.answer).toBeLessThan(choices!.length);
        expect(new Set(choices).size).toBe(choices!.length);
        expect(t.floors[f.id].praise?.[i], `praise for floor ${f.id} card ${i}`).toBeTruthy();
        expect(t.floors[f.id].miss?.[i], `miss for floor ${f.id} card ${i}`).toBeTruthy();
      });
  });

  it('keeps every card to at most two sentences', () => {
    for (const ft of t.floors) for (const c of [...ft.cards, ...(ft.altCards ?? []), ...(ft.watchCards ?? [])]) expect(sentences(c), c).toBeLessThanOrEqual(2);
  });

  it('never says "wrong", "easy", "obviously" or "just"', () => {
    const words = /\b(wrong|easy|obviously|just|fel|lätt|uppenbarligen)\b/i;
    const found = JSON.stringify(t.floors).match(words) ?? JSON.stringify(t.ui).match(words) ?? JSON.stringify(t.mistakes).match(words);
    expect(found).toBeNull();
  });
});
