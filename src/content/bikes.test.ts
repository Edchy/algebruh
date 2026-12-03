import { describe, expect, it } from 'vitest';
import { bikesEn, bikesSv } from '../i18n/bikes';
import { fill } from '../i18n';
import { sameExpr } from '../engine/typed';
import { bikeScript } from './bikes';

const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

describe('the bike module', () => {
  for (const [name, text] of [['sv', bikesSv], ['en', bikesEn]] as const) {
    it(`has a text for every step (${name})`, () => {
      for (let seed = 1; seed <= 20; seed++) {
        for (const step of bikeScript(seeded(seed))) {
          const card = text.cards[step.key];
          expect(card, step.key).toBeTruthy();
          const lines = [card.text, ...(step.ask ? [card.praise!, card.miss!] : [])];
          for (const line of lines) {
            expect(line, step.key).toBeTruthy();
            expect(fill(line, step.params), step.key).not.toMatch(/[{}]/);
          }
          // One or two sentences per card.
          expect(card.text.split(/[.!?](?:\s|$)/).filter(Boolean).length, step.key).toBeLessThanOrEqual(2);
        }
      }
    });
  }

  it('has the same cards in both languages', () => {
    expect(Object.keys(bikesEn.cards).sort()).toEqual(Object.keys(bikesSv.cards).sort());
  });

  it('makes riddles that add up', () => {
    for (let seed = 1; seed <= 50; seed++) {
      for (const step of bikeScript(seeded(seed))) {
        const p = step.params;
        if (!p || p.t === undefined) continue;
        expect(p.two + p.t).toBe(p.n);
        expect(2 * p.two + 3 * p.t).toBe(p.w);
        expect(p.t).toBeGreaterThan(0);
        expect(p.two).toBeGreaterThan(0);
        if (step.key === 'p3a' && step.ask && 'expr' in step.ask) expect(sameExpr(`${p.base}+x`, step.ask.expr)).toBe(true);
      }
    }
  });
});
