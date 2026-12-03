import { describe, it, expect } from 'vitest';
import { parse, parseEquation, format, formatEquation, evaluate, numbersOf } from './expr';
import { toLin, fromLin, rat } from './linear';
import { applyMove, formatMove } from './moves';
import { solve, nextMove, checkMove, isSolved, solvedValue, openBagChoices } from './solver';
import { classifyAnswer } from './mistakes';
import { generate, seededRng, answerRange } from './generators';
import { FLOORS } from '../content/floors';

describe('expressions', () => {
  it('formats the way a kid reads it', () => {
    expect(formatEquation(parseEquation('x+3=7'))).toBe('x + 3 = 7');
    expect(formatEquation(parseEquation('3x = 12'))).toBe('3x = 12');
    expect(formatEquation(parseEquation('x/4 = 3'))).toBe('x ÷ 4 = 3');
    expect(formatEquation(parseEquation('2x - 1 = 9'))).toBe('2x − 1 = 9');
    expect(format(parse('3(x + 2)'))).toBe('3(x + 2)');
    expect(format(parse('5 - (-3)'))).toBe('5 − (−3)');
    expect(format(parse('x + 3'), { box: true })).toBe('☐ + 3');
  });

  it('substitutes x for the check line', () => {
    expect(format(parse('3x + 2'), { xValue: 4 })).toBe('3 · 4 + 2');
    expect(format(parse('x ÷ 4'), { xValue: 12 })).toBe('12 ÷ 4');
    expect(format(parse('3x'), { xValue: -2 })).toBe('3 · (−2)');
  });

  it('lists the numbers in an equation for the move picker', () => {
    expect(numbersOf(parseEquation('2x + 1 = 9'))).toEqual([1, 2, 9]);
    expect(numbersOf(parseEquation('x ÷ 4 = 4'))).toEqual([4]);
  });

  it('round-trips linear forms', () => {
    for (const s of ['x + 5', 'x − 4', '3x', 'x ÷ 4', '2x + 1', '−x', '7']) {
      expect(format(fromLin(toLin(parse(s))))).toBe(s);
    }
    expect(toLin(parse('2x + 3x + 4'))).toEqual({ a: rat(5), b: rat(4) });
  });
});

describe('solver', () => {
  it('unwraps from the outside in', () => {
    const steps = solve(parseEquation('2x + 1 = 9'));
    const moves = steps.filter((s) => s.kind === 'move').map((s) => s.kind === 'move' && formatMove(s.move));
    expect(moves).toEqual(['− 1', '÷ 2']);
    const last = steps[steps.length - 1];
    expect(last.kind === 'check' && last.x).toBe(4);
  });

  it('shows the unsimplified move, then the result', () => {
    const { applied, result } = applyMove(parseEquation('x + 3 = 7'), { op: '-', n: 3 });
    expect(formatEquation(applied)).toBe('x + 3 − 3 = 7 − 3');
    expect(formatEquation(result)).toBe('x = 4');
  });

  it('undoes divide with times', () => {
    expect(nextMove(parseEquation('x ÷ 4 = 3'))).toEqual({ op: '*', n: 4 });
  });

  it('moves boxes off the right pan first', () => {
    expect(nextMove(parseEquation('5x + 2 = 3x + 10'))).toEqual({ op: '-', n: 3, x: true });
    const steps = solve(parseEquation('5x + 2 = 3x + 10'));
    const last = steps[steps.length - 1];
    expect(last.kind === 'check' && last.x).toBe(4);
  });
});

describe('checking moves', () => {
  const q = parseEquation('x + 3 = 7');
  it('accepts the undo move', () => {
    const r = checkMove(q, { op: '-', n: 3 });
    expect(r.ok && formatEquation(r.next)).toBe('x = 4');
  });
  it('spots the same operation instead of the opposite', () => {
    expect(checkMove(q, { op: '+', n: 3 })).toEqual({ ok: false, mistake: 'sameOperation' });
    expect(checkMove(parseEquation('3x = 12'), { op: '*', n: 3 })).toEqual({ ok: false, mistake: 'sameOperation' });
    expect(checkMove(parseEquation('x ÷ 4 = 3'), { op: '/', n: 4 })).toEqual({ ok: false, mistake: 'sameOperation' });
  });
  it('flags the wrong layer, allowing it when everything stays whole', () => {
    const allowed = checkMove(parseEquation('2x + 4 = 10'), { op: '/', n: 2 });
    expect(allowed.ok && allowed.tip).toBe('wrongLayer');
    expect(allowed.ok && formatEquation(allowed.next)).toBe('x + 2 = 5');
    expect(checkMove(parseEquation('2x + 1 = 9'), { op: '/', n: 2 })).toEqual({ ok: false, mistake: 'wrongLayer' });
  });
  it('calls other moves unhelpful', () => {
    expect(checkMove(q, { op: '-', n: 5 })).toEqual({ ok: false, mistake: 'unhelpfulMove' });
    expect(checkMove(q, { op: '/', n: 0 })).toEqual({ ok: false, mistake: 'unhelpfulMove' });
  });
});

describe('Section C and D moves', () => {
  it('lets you take the plain number first when boxes sit on both sides', () => {
    const r = checkMove(parseEquation('5x + 2 = 3x + 10'), { op: '-', n: 2 });
    expect(r.ok && formatEquation(r.next)).toBe('5x = 3x + 8');
  });
  it('removes the smaller pile of boxes', () => {
    const r = checkMove(parseEquation('5x + 2 = 3x + 10'), { op: '-', n: 3, x: true });
    expect(r.ok && formatEquation(r.next)).toBe('2x + 2 = 10');
  });
  it('spots dividing by 3 when x has −3 in front', () => {
    expect(checkMove(parseEquation('-3x = 18'), { op: '/', n: 3 })).toEqual({ ok: false, mistake: 'signSlip' });
    const r = checkMove(parseEquation('-3x = 18'), { op: '/', n: -3 });
    expect(r.ok && formatEquation(r.next)).toBe('x = −6');
  });
  it('offers ways to empty the bags, with the forgotten-inside traps', () => {
    const { right, wrong } = openBagChoices(parseEquation('3(x + 2) = 21'));
    expect(formatEquation(right)).toBe('3x + 6 = 21');
    expect(wrong.map((w) => formatEquation(w))).toEqual(['3x + 2 = 21', 'x + 6 = 21']);
  });

  it('offers −3 in the picker for −3x', () => {
    expect(numbersOf(parseEquation('-3x = 18'))).toEqual([-3, 3, 18]);
  });
  it('writes products of negative numbers with brackets', () => {
    expect(format(parse('(-3) * (-4)'))).toBe('(−3) · (−4)');
  });
});

describe('answer classification', () => {
  it('uses traps, then sign slips, then arithmetic', () => {
    const p = { answer: 4, traps: [{ value: 10, mistake: 'sameOperation' as const }] };
    expect(classifyAnswer(p, 4)).toEqual({ correct: true });
    expect(classifyAnswer(p, 10)).toEqual({ correct: false, mistake: 'sameOperation' });
    expect(classifyAnswer(p, -4)).toEqual({ correct: false, mistake: 'signSlip' });
    expect(classifyAnswer(p, 5)).toEqual({ correct: false, mistake: 'arithmeticSlip' });
  });
});

describe.each(FLOORS.map((f) => [f.id, f] as const))('floor %i generator', (_id, floor) => {
  const N = 1000;
  const rng = seededRng(1234 + floor.id);
  const problems = Array.from({ length: N }, () => generate(floor.generator, rng));
  const [lo, hi] = answerRange(floor.generator);

  it('gives whole-number answers inside the range', () => {
    for (const p of problems) {
      expect(Number.isInteger(p.answer)).toBe(true);
      expect(p.answer).toBeGreaterThanOrEqual(lo);
      expect(p.answer).toBeLessThanOrEqual(hi);
      if (!floor.negatives) expect(p.answer).toBeGreaterThanOrEqual(0);
    }
  });

  it('never uses negative numbers before Section D', () => {
    if (floor.negatives) return;
    const nums = (e: ReturnType<typeof parse>): number[] =>
      e.k === 'num' ? [e.v] : e.k === 'x' ? [] : [...nums(e.a), ...nums(e.b)];
    for (const p of problems) {
      for (const v of [...nums(p.equation.left), ...nums(p.equation.right)]) expect(v).toBeGreaterThan(0);
    }
  });

  it('agrees with the solver', () => {
    for (const p of problems) {
      if (p.choices) {
        expect(p.choices[p.answer]).toBe(p.expr ? format(p.equation.right) : formatEquation(p.equation, { box: true }));
        if (p.expr) for (const v of [0, 1, 2, 7]) expect(evaluate(p.equation.left, v)).toBe(evaluate(p.equation.right, v));
        continue;
      }
      if (floor.mode === 'yesNo') {
        const balanced = p.action
          ? p.action.left === p.action.right
          : evaluate(p.equation.left, 0) === evaluate(p.equation.right, 0);
        expect(p.answer).toBe(balanced ? 1 : 0);
        continue;
      }
      expect(evaluate(p.equation.left, p.answer)).toBe(evaluate(p.equation.right, p.answer));
      let cur = p.equation;
      for (const s of p.steps) if (s.kind === 'move') cur = s.result;
      if (floor.mode === 'solve') {
        expect(isSolved(cur)).toBe(true);
        expect(solvedValue(cur)).toBe(p.answer);
      }
      const check = p.steps[p.steps.length - 1];
      expect(check.kind === 'check' && check.x).toBe(p.answer);
    }
  });

  it('never makes a trap equal to the answer', () => {
    for (const p of problems) for (const t of p.traps) expect(t.value).not.toBe(p.answer);
  });

  it('offers the answer among 4 distinct choices in pick mode', () => {
    if (floor.mode !== 'pick') return;
    for (const p of problems) {
      if (p.choices) {
        expect(new Set(p.choices).size).toBe(4);
        expect(p.traps.length).toBe(3);
        continue;
      }
      expect(p.options).toContain(p.answer);
      expect(new Set(p.options).size).toBe(p.options!.length);
      expect(p.options!.length).toBe(4);
    }
  });

  it('never repeats a problem twice in a row', () => {
    const r = seededRng(99 + floor.id);
    let prev = generate(floor.generator, r);
    for (let i = 0; i < N; i++) {
      const next = generate(floor.generator, r, prev.key);
      expect(next.key).not.toBe(prev.key);
      prev = next;
    }
  });

  it('has a worked example that matches its lesson', () => {
    const w = generate(floor.worked, seededRng(1));
    expect(w.steps.length).toBeGreaterThan(1);
  });
});
