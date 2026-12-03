import { describe, expect, it } from 'vitest';
import { spoken } from './speak';

describe('read aloud', () => {
  it('says maths signs as words', () => {
    expect(spoken('2x + 3 = 7', 'sv')).toBe('2 x plus 3 är lika med 7');
    expect(spoken('x ÷ 4 · 4', 'en')).toBe('x divided by 4 times 4');
  });
});
