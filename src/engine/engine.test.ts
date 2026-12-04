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

describe.each(FLOORS.flatMap((f) => [f.generator, ...f.harder].map((g, level) => [f.id, level, f, g] as const)))('floor %i level %i generator', (_id, _level, floor, config) => {
  const N = 1000;
  const rng = seededRng(1234 + floor.id);
  const problems = Array.from({ length: N }, () => generate(config, rng));
  const [lo, hi] = answerRange(config);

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
    let prev = generate(config, r);
    for (let i = 0; i < N; i++) {
      const next = generate(config, r, prev.key);
      expect(next.key).not.toBe(prev.key);
      prev = next;
    }
  });

  it('has a worked example that matches its lesson', () => {
    const w = generate(floor.worked, seededRng(1));
    expect(w.steps.length).toBeGreaterThan(1);
  });
});

describe('the first level keeps to the form the lesson shows', () => {
  const many = (floorId: number, n = 200) => {
    const rng = seededRng(4242 + floorId);
    return Array.from({ length: n }, () => generate(FLOORS[floorId].generator, rng));
  };
  const shown = (p: ReturnType<typeof generate>) => formatEquation(p.equation).split('=')[0];

  it('two layers: plus only at first, minus from the second level', () => {
    expect(many(10).every((p) => !shown(p).includes('−'))).toBe(true);
    const rng = seededRng(7);
    expect(Array.from({ length: 200 }, () => generate(FLOORS[10].harder[0], rng)).some((p) => shown(p).includes('−'))).toBe(true);
  });
  it('collecting boxes and bags: plus only at first', () => {
    expect(many(11).every((p) => !shown(p).includes('−'))).toBe(true);
    expect(many(13).every((p) => !shown(p).includes('−'))).toBe(true);
  });
  it('below zero: always starts above zero and steps down', () => {
    expect(many(15).every((p) => /^\d+ − \d+ $/.test(shown(p)) && p.answer < 0)).toBe(true);
  });
  it('minus a minus: starts above zero', () => {
    expect(many(16).every((p) => /^\d/.test(shown(p)))).toBe(true);
  });
  it('the worked example is the same every time', () => {
    // Floor 11 is left out: its example may put the loose number between the boxes, which the lesson also shows.
    for (const id of [10, 13, 15, 16]) {
      const keys = new Set(Array.from({ length: 30 }, (_, i) => generate(FLOORS[id].worked, seededRng(i)).key));
      expect(keys.size, `floor ${id}`).toBe(1);
    }
  });
});

describe('dividing with signs', () => {
  it('turns up on the second level of the signs floor, with whole answers and the right sign', () => {
    const rng = seededRng(31);
    const ps = Array.from({ length: 300 }, () => generate(FLOORS[17].harder[0], rng));
    const divs = ps.filter((p) => formatEquation(p.equation).includes('÷'));
    expect(divs.length).toBeGreaterThan(50);
    expect(ps.length - divs.length).toBeGreaterThan(50);
    for (const p of divs) {
      expect(Number.isInteger(p.answer)).toBe(true);
      const [a, b] = formatEquation(p.equation).replace(/[()]/g, '').split('=')[0].split('÷').map((n) => Number(n.trim().replace('−', '-')));
      expect(a / b).toBe(p.answer);
    }
  });
  it('never divides on the first level', () => {
    const rng = seededRng(32);
    expect(Array.from({ length: 200 }, () => generate(FLOORS[17].generator, rng)).every((p) => !formatEquation(p.equation).includes('÷'))).toBe(true);
  });
});

describe('boxes gathered on the right', () => {
  const moves = (text: string) => solve(parseEquation(text)).flatMap((s) => (s.kind === 'move' ? [formatMove(s.move)] : []));
  const answer = (text: string) => {
    const last = solve(parseEquation(text)).at(-1)!;
    return last.kind === 'check' ? last.x : NaN;
  };

  it('takes the smaller pile off both pans, whichever pan it lies in', () => {
    expect(moves('3x + 10 = 5x + 2')).toEqual(['− 3x', '− 2', '÷ 2']);
    expect(answer('3x + 10 = 5x + 2')).toBe(4);
    expect(moves('5x + 2 = 3x + 10')).toEqual(['− 3x', '− 2', '÷ 2']);
  });
  it('puts back a box that was taken away', () => {
    expect(moves('10 − x = 4')).toEqual(['+ x', '− 4']);
    expect(answer('10 − x = 4')).toBe(6);
  });
  it('still divides by the negative number when there are only boxes', () => {
    expect(moves('−3x = 18')).toEqual(['÷ (−3)']);
    expect(answer('−3x = 18')).toBe(-6);
  });
  it('never needs a negative number of boxes on the both-sides floor', () => {
    const rng = seededRng(77);
    for (const c of [FLOORS[12].generator, ...FLOORS[12].harder]) {
      for (let i = 0; i < 300; i++) {
        const p = generate(c, rng);
        for (const s of p.steps) {
          if (s.kind !== 'move') continue;
          expect(s.move.op === '/' && s.move.n < 0, p.key).toBe(false);
          expect(formatEquation(s.result), p.key).not.toMatch(/(^|= )−\d*x/);
        }
        const last = p.steps.at(-1)!;
        expect(last.kind === 'check' && last.x, p.key).toBe(p.answer);
      }
    }
  });
  it('the second level brings the new forms, the first level does not', () => {
    const forms = (c: (typeof FLOORS)[number]['generator']) => {
      const rng = seededRng(5);
      const keys = Array.from({ length: 300 }, () => generate(c, rng).key);
      const xs = (side: string) => Number((side.match(/(\d*)x/) ?? [, '0'])[1] || 1) * (side.includes('x') ? 1 : 0);
      return {
        right: keys.some((k) => xs(k.split('=')[1]) > xs(k.split('=')[0])),
        minusX: keys.some((k) => /\d − x/.test(k)),
      };
    };
    expect(forms(FLOORS[12].generator)).toEqual({ right: false, minusX: false });
    expect(forms(FLOORS[12].harder[0])).toEqual({ right: true, minusX: false });
    expect(forms(FLOORS[12].harder[1]).minusX).toBe(true);
  });
});

describe('story problems on the solve floors', () => {
  it.each([10, 14])('floor %i tells some problems as a story from the second level', (id) => {
    const rng = seededRng(900 + id);
    const first = Array.from({ length: 200 }, () => generate(FLOORS[id].generator, rng));
    expect(first.every((p) => !p.story)).toBe(true);
    const second = Array.from({ length: 300 }, () => generate(FLOORS[id].harder[0], rng));
    const told = second.filter((p) => p.story);
    expect(told.length).toBeGreaterThan(40);
    expect(second.length - told.length).toBeGreaterThan(40);
    for (const p of told) {
      expect(p.write).toBe(true);
      // The numbers in the story are the numbers in the equation.
      const inEq = numbersOf(p.equation);
      for (const n of Object.values(p.story!.params)) expect(inEq, p.key).toContain(n);
      const last = p.steps.at(-1)!;
      expect(last.kind === 'check' && last.x).toBe(p.answer);
    }
  });
});

describe('bags with x last', () => {
  it('2(5 − x) empties to 10 − 2x, only on the top level', () => {
    const rng = seededRng(12);
    const flipped = (c: (typeof FLOORS)[number]['generator']) => Array.from({ length: 300 }, () => generate(c, rng)).filter((p) => /\(\d+ − x\)/.test(p.expr ?? ''));
    expect(flipped(FLOORS[13].generator).length).toBe(0);
    expect(flipped(FLOORS[13].harder[0]).length).toBe(0);
    const top = flipped(FLOORS[13].harder[1]);
    expect(top.length).toBeGreaterThan(50);
    for (const p of top) {
      const [, a, b] = p.expr!.match(/^(\d+)\((\d+) − x\)$/)!;
      expect(p.choices![p.answer]).toBe(`${+a * +b} − ${a}x`);
      expect(new Set(p.choices).size).toBe(p.choices!.length);
    }
  });
});
