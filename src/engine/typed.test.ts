import { describe, expect, it } from 'vitest';
import { format, parseEquation } from './expr';
import { isExprChoice, sameEquation, sameExpr, whichChoice } from './typed';

describe('typed answers', () => {
  it('accepts the same expression in either order', () => {
    expect(sameExpr('10x+2', '10x + 2')).toBe(true);
    expect(sameExpr('2+10x', '10x + 2')).toBe(true);
    expect(sameExpr('8+2x', '2x + 8')).toBe(true);
  });
  it('does not accept an answer that is not shortened', () => {
    expect(sameExpr('4x+2+6x', '10x + 2')).toBe(false);
    expect(sameExpr('10x+1+1', '10x + 2')).toBe(false);
    expect(sameExpr('12x', '10x + 2')).toBe(false);
    expect(sameExpr('', '6x')).toBe(false);
    expect(sameExpr('6x+', '6x')).toBe(false);
  });
  it('wants a move typed as a move', () => {
    expect(sameExpr('−4', '− 4')).toBe(true);
    expect(sameExpr('+4', '+ 4')).toBe(true);
    expect(sameExpr('4', '+ 4')).toBe(false);
    expect(sameExpr('·2', '· 2')).toBe(true);
    expect(sameExpr('÷2', '· 2')).toBe(false);
    expect(sameExpr('−x', '− x')).toBe(true);
  });
  it('finds the typed choice', () => {
    expect(whichChoice('2x+4', ['2x + 8', '2x + 4', 'x + 8'])).toBe(1);
    expect(whichChoice('7', ['2x + 8', '2x + 4', 'x + 8'])).toBe(-1);
  });
  it('knows which choices can be typed', () => {
    expect(isExprChoice('4x + 2')).toBe(true);
    expect(isExprChoice('÷ 3')).toBe(true);
    expect(isExprChoice('Tömmer påsarna')).toBe(false);
    expect(isExprChoice('Få 3 till (+ 3)')).toBe(false);
  });
  it('checks a typed equation side by side', () => {
    const want = parseEquation('3x + 6 = 21');
    expect(sameEquation('3x+6=21', want, format)).toBe(true);
    expect(sameEquation('6+3x=21', want, format)).toBe(true);
    expect(sameEquation('3x+2=21', want, format)).toBe(false);
    expect(sameEquation('3x+6', want, format)).toBe(false);
    expect(sameEquation('21=3x+6', want, format)).toBe(true);
  });
});
