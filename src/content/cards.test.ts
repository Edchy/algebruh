import { describe, it, expect } from 'vitest';
import { CARDS, RARITIES, ULTIMATE, ULTIMATE_CHANCE, dropTable, getCard, isUnique, rollCard } from './cards';
import { seededRng } from '../engine/generators';

describe('the cards', () => {
  it('has 37 cards plus the secret one, each with a name and a trait in both languages', () => {
    expect(CARDS.length).toBe(37);
    expect(new Set(CARDS.map((c) => c.name)).size).toBe(37);
    expect(ULTIMATE.id).toBe(30);
    expect(CARDS.filter((c) => c.rarity === 'legendary').length).toBe(4);
    expect(CARDS.filter((c) => c.rarity === 'mythic').length).toBe(6);
    for (const c of [...CARDS, ULTIMATE]) {
      expect(getCard(c.id)).toBe(c);
      expect(c.trait.sv.length).toBeGreaterThan(3);
      expect(c.trait.en.length).toBeGreaterThan(3);
    }
    for (const r of RARITIES) expect(CARDS.some((c) => c.rarity === r)).toBe(true);
  });
});

describe('drop chances', () => {
  it('add up to 1 on every floor', () => {
    for (let f = 0; f < 20; f++) expect(Object.values(dropTable(f)).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
  });

  it('keeps mythic off the first eight floors and legendary off the first thirteen', () => {
    for (let f = 0; f < 8; f++) expect(dropTable(f).mythic).toBe(0);
    for (let f = 0; f < 13; f++) expect(dropTable(f).legendary).toBe(0);
    expect(dropTable(8).mythic).toBeGreaterThan(0);
    expect(dropTable(13).legendary).toBeGreaterThan(0);
  });

  it('makes the rare kinds more likely higher up, but never likely', () => {
    for (const r of ['rare', 'epic', 'mythic', 'legendary'] as const) expect(dropTable(19)[r]).toBeGreaterThan(dropTable(0)[r]);
    expect(dropTable(19).common).toBeLessThan(dropTable(0).common);
    expect(dropTable(19).legendary).toBeLessThan(0.03);
    expect(dropTable(19).mythic).toBeLessThan(0.08);
  });

  it('rolls roughly what the table says', () => {
    const rng = seededRng(7), n = 20000, seen: Record<string, number> = {};
    for (let i = 0; i < n; i++) {
      const r = rollCard(19, {}, rng).rarity;
      seen[r] = (seen[r] ?? 0) + 1;
    }
    for (const r of RARITIES) expect((seen[r] ?? 0) / n).toBeCloseTo(dropTable(19)[r], 1);
    expect(rollCard(0, {}, seededRng(3)).rarity).not.toBe('legendary');
  });

  it('lets kinds of creature come again, like doubles', () => {
    const rng = seededRng(11), seen = new Map<number, number>();
    for (let i = 0; i < 400; i++) {
      const c = rollCard(0, {}, rng);
      seen.set(c.id, (seen.get(c.id) ?? 0) + 1);
    }
    expect(Math.max(...seen.values())).toBeGreaterThan(5);
  });

  it('never gives a hero twice, and steps down when he has them all', () => {
    const heroes = CARDS.filter(isUnique);
    const allButOne = Object.fromEntries(heroes.slice(1).map((c) => [c.id, 1]));
    const all = Object.fromEntries(heroes.map((c) => [c.id, 1]));
    const rng = seededRng(5);
    for (let i = 0; i < 3000; i++) {
      const a = rollCard(19, allButOne, rng);
      if (isUnique(a)) expect(a.id).toBe(heroes[0].id);
      expect(isUnique(rollCard(19, all, rng))).toBe(false);
    }
  });

  it('drops the secret card only on the one-in-ten-thousand roll', () => {
    expect(ULTIMATE_CHANCE).toBe(0.0001);
    expect(rollCard(0, {}, () => 0.00005)).toBe(ULTIMATE);
    expect(rollCard(19, {}, () => 0.5).rarity).not.toBe('ultimate');
  });
});
