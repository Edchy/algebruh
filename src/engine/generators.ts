// Problem generators. Each floor's content names a generator kind and number
// ranges; ranges are chosen so every answer is a whole number.

import { type Equation, type Expr, eq, num, x, add, sub, mul, div, format, formatEquation, formatNumber } from './expr';
import { fromLin, toLin } from './linear';
import { type Step, solve, checkStep } from './solver';
import type { Trap } from './mistakes';

export type Range = [number, number];

export type GeneratorConfig =
  | { kind: 'story'; x: Range; a: Range } //              "You had some marbles. You got 2 more..."
  | { kind: 'riddle'; x: Range; a: Range } //             "I add 3 and get 7" → pick ☐ + 3 = 7
  | { kind: 'boxPlus'; x: Range; a: Range } //            ☐ + 3 = 7
  | { kind: 'xPick'; x: Range; a: Range } //              x + 3 = 7, pick
  | { kind: 'balanceCheck'; a: Range; b: Range } //       is 4 + 3 = 7 level?
  | { kind: 'sameBothSides'; a: Range; b: Range } //      tips or stays?
  | { kind: 'xPlusA'; x: Range; a: Range } //             x + 5 = 12
  | { kind: 'xMinusA'; a: Range; b: Range } //            x − 4 = 10   (b = right side)
  | { kind: 'aX'; a: Range; x: Range } //                 3x = 12
  | { kind: 'xDivA'; a: Range; q: Range } //              x ÷ 4 = 3    (q = right side)
  | { kind: 'twoStep'; a: Range; x: Range; b: Range } // 2x + 1 = 9, 3x − 2 = 10
  | { kind: 'collect'; a: Range; b: Range; c: Range } //   2x + 3x + 4 → pick 5x + 4
  | { kind: 'bothSides'; a: Range; c: Range; x: Range; b: Range } // 5x + 2 = 3x + 10
  | { kind: 'expand'; a: Range; b: Range } //             3(x + 2) → pick 3x + 6
  | { kind: 'bagSolve'; a: Range; b: Range; x: Range } // 3(x + 2) = 21, 4(x + 3) = 2x + 20
  | { kind: 'belowZero'; a: Range; b: Range } //          2 − 5 = ☐
  | { kind: 'minusMinus'; a: Range; b: Range } //         5 − (−3) = ☐
  | { kind: 'signsMul'; a: Range; b: Range } //           (−3) · (−4) = ☐
  | { kind: 'negAnswer'; x: Range; a: Range } //          x + 7 = 3
  | { kind: 'negCoef'; a: Range; x: Range }; //           −3x = 18

export type GeneratorKind = GeneratorConfig['kind'];

export type Problem = {
  key: string;
  kind: GeneratorKind;
  equation: Equation;
  /** The value of x, or for yes/no problems 1 (yes) / 0 (no). */
  answer: number;
  steps: Step[];
  traps: Trap[];
  /** Pick mode: the choices, answer included. */
  options?: number[];
  /** Pick mode with equations as choices; answer is the index of the right one. */
  choices?: string[];
  /** Shown as words instead of an equation (i18n key in `stories`). */
  story?: { key: string; params: Record<string, number> };
  /** sameBothSides: marbles taken off each pan. */
  action?: { left: number; right: number };
  /** Draw x as an empty box. */
  box?: boolean;
  /** Pick problems about an expression (not an equation): what is shown. */
  expr?: string;
  /** Number-line problems: where to start and how far to go. */
  line?: { start: number; by: number };
};

// ---------- Randomness ----------

export type Rng = () => number;

export function seededRng(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const int = (rng: Rng, [lo, hi]: Range) => lo + Math.floor(rng() * (hi - lo + 1));
const coin = (rng: Rng) => rng() < 0.5;

function shuffle<T>(rng: Rng, arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function cleanTraps(answer: number, traps: Trap[]): Trap[] {
  const seen = new Set<number>([answer]);
  return traps.filter((t) => {
    if (!Number.isInteger(t.value) || seen.has(t.value)) return false;
    seen.add(t.value);
    return true;
  });
}

// ---------- Generators ----------

function equationProblem(kind: GeneratorKind, equation: Equation, answer: number, traps: Trap[]): Problem {
  return {
    key: formatEquation(equation),
    kind,
    equation,
    answer,
    steps: solve(equation),
    traps: cleanTraps(answer, traps),
  };
}

/** A whole number for step text: "−3", not "-3". */
const n$ = (v: number) => formatNumber(v);

/** A compute problem shown as "2 − 5 = ☐": the box is the answer. */
function computeProblem(kind: GeneratorKind, left: Expr, steps: Step[], traps: Trap[]): Problem {
  const answer = toLin(left).b.n / toLin(left).b.d;
  const equation = eq(left, x);
  return {
    key: formatEquation(equation, { box: true }),
    kind,
    equation,
    answer,
    box: true,
    steps: [...steps, checkStep(equation, answer)],
    traps: cleanTraps(answer, traps),
  };
}

/** A pick problem: the expression and 4 ways to write it shorter, one right. */
function rewriteProblem(
  kind: GeneratorKind,
  rng: Rng,
  shown: Expr,
  right: Expr,
  wrong: { e: Expr; mistake: Trap['mistake'] }[],
  fallback: (i: number) => Expr,
  steps: Step[],
): Problem {
  const seen = new Set([format(right)]);
  const picks: { e: Expr; mistake: Trap['mistake'] }[] = [];
  for (const w of wrong) {
    const f = format(w.e);
    if (!seen.has(f)) {
      seen.add(f);
      picks.push(w);
    }
  }
  for (let i = 1; picks.length < 3; i++) {
    const e = fallback(i);
    if (!seen.has(format(e))) {
      seen.add(format(e));
      picks.push({ e, mistake: 'arithmeticSlip' });
    }
  }
  const all = shuffle(rng, [{ e: right, mistake: null as Trap['mistake'] | null }, ...picks.slice(0, 3)]);
  const answer = all.findIndex((o) => o.e === right);
  return {
    key: format(shown),
    kind,
    equation: eq(shown, right),
    answer,
    expr: format(shown),
    choices: all.map((o) => format(o.e)),
    steps,
    traps: all.flatMap((o, i) => (o.mistake ? [{ value: i, mistake: o.mistake }] : [])),
  };
}

const kx = (k: number): Expr => mul(num(k), x); // k·x, shown as kx (or x when k = 1)
const plus = (e: Expr, n: number): Expr => (n === 0 ? e : n > 0 ? add(e, num(n)) : sub(e, num(-n)));

const builders: Partial<{ [K in GeneratorKind]: (c: Extract<GeneratorConfig, { kind: K }>, rng: Rng) => Problem }> = {
  story(c, rng) {
    const plus = coin(rng);
    const a = int(rng, c.a);
    if (plus) {
      const xv = int(rng, c.x), b = xv + a;
      const key = coin(rng) ? 'cardsGot' : 'birdsCame';
      const equation = eq(add(x, num(a)), num(b));
      return {
        key: `${key}|${a}|${b}`,
        kind: 'story',
        equation,
        answer: xv,
        story: { key, params: { a, b } },
        steps: [{ kind: 'think', key: 'storyPlus', params: { a, b, x: xv } }, checkStep(equation, xv)],
        traps: cleanTraps(xv, [{ value: a + b, mistake: 'sameOperation' }]),
      };
    }
    const b = int(rng, c.x), xv = a + b;
    const key = coin(rng) ? 'cardsGave' : 'busOff';
    const equation = eq(sub(x, num(a)), num(b));
    return {
      key: `${key}|${a}|${b}`,
      kind: 'story',
      equation,
      answer: xv,
      story: { key, params: { a, b } },
      steps: [{ kind: 'think', key: 'storyMinus', params: { a, b, x: xv } }, checkStep(equation, xv)],
      traps: cleanTraps(xv, [{ value: b - a, mistake: 'sameOperation' }]),
    };
  },

  riddle(c, rng) {
    const plus = coin(rng);
    const a = int(rng, c.a);
    let b = int(rng, c.x);
    if (plus) b = b + a;
    if (a === b) b = b + 1;
    const f = (q: Equation) => formatEquation(q, { box: true });
    const right = plus ? eq(add(x, num(a)), num(b)) : eq(sub(x, num(a)), num(b));
    const wrong: { q: Equation; mistake: Trap['mistake'] }[] = plus
      ? [
          { q: eq(sub(x, num(a)), num(b)), mistake: 'sameOperation' },
          { q: eq(add(x, num(b)), num(a)), mistake: 'arithmeticSlip' },
          { q: eq(add(num(a), num(b)), x), mistake: 'arithmeticSlip' },
        ]
      : [
          { q: eq(add(x, num(a)), num(b)), mistake: 'sameOperation' },
          { q: eq(sub(x, num(b)), num(a)), mistake: 'arithmeticSlip' },
          { q: eq(sub(num(a), x), num(b)), mistake: 'arithmeticSlip' },
        ];
    const all = shuffle(rng, [{ q: right, mistake: null as Trap['mistake'] | null }, ...wrong]);
    const answer = all.findIndex((o) => o.q === right);
    return {
      key: `${plus ? '+' : '-'}${a}=${b}`,
      kind: 'riddle',
      equation: right,
      answer,
      box: true,
      choices: all.map((o) => f(o.q)),
      story: { key: plus ? 'riddleAdd' : 'riddleTake', params: { a, b } },
      steps: <Step[]>[
        { kind: 'think', key: 'riddleBox' },
        { kind: 'think', key: plus ? 'riddlePlus' : 'riddleMinus', params: { a } },
        { kind: 'think', key: 'riddleGet', params: { b } },
        { kind: 'think', key: 'riddleDone', equation: right },
      ],
      traps: all.flatMap((o, i) => (o.mistake ? [{ value: i, mistake: o.mistake }] : [])),
    };
  },

  boxPlus(c, rng) {
    const xv = int(rng, c.x), a = int(rng, c.a), b = xv + a;
    const equation = coin(rng) ? eq(add(x, num(a)), num(b)) : eq(add(num(a), x), num(b));
    return {
      key: formatEquation(equation, { box: true }),
      kind: 'boxPlus',
      equation,
      answer: xv,
      box: true,
      steps: [{ kind: 'think', key: 'countUp', params: { a, b, x: xv } }, checkStep(equation, xv)],
      traps: cleanTraps(xv, [{ value: a + b, mistake: 'sameOperation' }]),
    };
  },

  xPick(c, rng) {
    const xv = int(rng, c.x), a = int(rng, c.a), b = xv + a;
    const equation = eq(add(x, num(a)), num(b));
    const traps = cleanTraps(xv, [
      { value: b + a, mistake: 'sameOperation' },
      { value: b, mistake: 'arithmeticSlip' },
    ]);
    const options = new Set<number>([xv, ...traps.map((t) => t.value)]);
    for (const d of [...shuffle(rng, [1, -1, 2, -2]), 3, 4, 5]) {
      if (options.size >= 4) break;
      if (xv + d > 0) options.add(xv + d);
    }
    return {
      key: formatEquation(equation),
      kind: 'xPick',
      equation,
      answer: xv,
      options: shuffle(rng, [...options].slice(0, 4)),
      steps: [{ kind: 'think', key: 'countUp', params: { a, b, x: xv } }, checkStep(equation, xv)],
      traps,
    };
  },

  balanceCheck(c, rng) {
    const a = int(rng, c.a), b = int(rng, c.b);
    const balanced = coin(rng);
    let r = a + b;
    if (!balanced) {
      const off = int(rng, [1, 3]) * (coin(rng) ? 1 : -1);
      r = r + off > 0 ? r + off : r - off;
    }
    const sum = add(num(a), num(b));
    const equation = coin(rng) ? eq(sum, num(r)) : eq(num(r), sum);
    const lv = equation.left.k === 'num' ? r : a + b;
    const rv = equation.left.k === 'num' ? a + b : r;
    return {
      key: formatEquation(equation),
      kind: 'balanceCheck',
      equation,
      answer: balanced ? 1 : 0,
      steps: <Step[]>[
        { kind: 'think', key: 'leftWeighs', params: { v: lv } },
        { kind: 'think', key: 'rightWeighs', params: { v: rv } },
        { kind: 'think', key: balanced ? 'sameWeight' : 'notSameWeight' },
      ],
      traps: [],
    };
  },

  sameBothSides(c, rng) {
    const a = int(rng, c.a), b = int(rng, c.b), total = a + b;
    const n = int(rng, [1, Math.min(b, 5)]);
    let action: { left: number; right: number };
    if (coin(rng)) action = { left: n, right: n };
    else {
      const m = int(rng, [1, Math.min(total - 1, 5)]);
      const options = [{ left: n, right: 0 }, { left: 0, right: n }, { left: n, right: m === n ? m + 1 : m }];
      action = options[Math.floor(rng() * options.length)];
      if (action.right >= total) action = { left: n, right: 0 };
    }
    const equation = eq(add(num(a), num(b)), num(total));
    const stays = action.left === action.right;
    return {
      key: `${formatEquation(equation)}|${action.left}|${action.right}`,
      kind: 'sameBothSides',
      equation,
      answer: stays ? 1 : 0,
      action,
      steps: <Step[]>[
        { kind: 'think', key: 'bothWeigh', params: { v: total } },
        { kind: 'think', key: 'nowWeigh', params: { l: total - action.left, r: total - action.right } },
        { kind: 'think', key: stays ? 'staysLevel' : 'tips' },
      ],
      traps: [],
    };
  },

  xPlusA(c, rng) {
    const xv = int(rng, c.x), a = int(rng, c.a), b = xv + a;
    return equationProblem('xPlusA', eq(add(x, num(a)), num(b)), xv, [{ value: b + a, mistake: 'sameOperation' }]);
  },

  xMinusA(c, rng) {
    const a = int(rng, c.a), b = int(rng, c.b), xv = a + b;
    return equationProblem('xMinusA', eq(sub(x, num(a)), num(b)), xv, [{ value: b - a, mistake: 'sameOperation' }]);
  },

  aX(c, rng) {
    const a = int(rng, c.a), xv = int(rng, c.x), b = a * xv;
    return equationProblem('aX', eq(mul(num(a), x), num(b)), xv, [
      { value: b * a, mistake: 'sameOperation' },
      { value: b - a, mistake: 'unhelpfulMove' },
    ]);
  },

  xDivA(c, rng) {
    const a = int(rng, c.a), q = int(rng, c.q), xv = a * q;
    return equationProblem('xDivA', eq(div(x, num(a)), num(q)), xv, [
      { value: q / a, mistake: 'sameOperation' },
      { value: q + a, mistake: 'unhelpfulMove' },
    ]);
  },

  twoStep(c, rng) {
    const a = int(rng, c.a), xv = int(rng, c.x), b = int(rng, c.b);
    const minus = coin(rng) && a * xv - b >= 1;
    const r = minus ? a * xv - b : a * xv + b;
    const ax = mul(num(a), x);
    const equation = eq(minus ? sub(ax, num(b)) : add(ax, num(b)), num(r));
    const undone = minus ? r + b : r - b;
    return equationProblem('twoStep', equation, xv, [
      { value: undone, mistake: 'stoppedEarly' },
      { value: (minus ? r - b : r + b) / a, mistake: 'sameOperation' },
      { value: minus ? r / a + b : r / a - b, mistake: 'wrongLayer' },
    ]);
  },
};

const withLine = (line: { start: number; by: number }, p: Problem): Problem => ({ ...p, line });

Object.assign(builders, {
  collect(c: Extract<GeneratorConfig, { kind: 'collect' }>, rng: Rng): Problem {
    let a = int(rng, c.a), b = int(rng, c.b);
    const k = int(rng, c.c);
    const minus = coin(rng) && a !== b;
    if (minus && a < b) [a, b] = [b, a];
    const sum = minus ? a - b : a + b;
    const boxes = minus ? sub(kx(a), kx(b)) : add(kx(a), kx(b));
    // Sometimes the plain number sits between the boxes: 3x + 2 + x.
    const shown = coin(rng) ? add(boxes, num(k)) : minus ? sub(add(kx(a), num(k)), kx(b)) : add(add(kx(a), num(k)), kx(b));
    const right = add(kx(sum), num(k));
    return rewriteProblem(
      'collect',
      rng,
      shown,
      right,
      [
        { e: kx(sum + k), mistake: 'mixedTerms' },
        { e: add(kx(a * b), num(k)), mistake: 'multiplied' },
        { e: kx(sum), mistake: 'arithmeticSlip' },
      ],
      (i) => add(kx(sum + i), num(k)),
      <Step[]>[
        { kind: 'think', key: minus ? 'collectMinus' : 'collectBoxes', params: { a, b, s: sum } },
        { kind: 'think', key: 'collectKeep', params: { c: k } },
        { kind: 'think', key: 'collectDone', equation: eq(shown, right) },
      ],
    );
  },

  bothSides(c: Extract<GeneratorConfig, { kind: 'bothSides' }>, rng: Rng): Problem {
    const cc = int(rng, c.c), a = cc + int(rng, c.a), xv = int(rng, c.x), b = int(rng, c.b);
    const d = (a - cc) * xv + b;
    const equation = eq(plus(kx(a), b), plus(kx(cc), d));
    return equationProblem('bothSides', equation, xv, [
      { value: (d - b) / (a + cc), mistake: 'sameOperation' },
      { value: d - b, mistake: 'stoppedEarly' },
    ]);
  },

  expand(c: Extract<GeneratorConfig, { kind: 'expand' }>, rng: Rng): Problem {
    const a = int(rng, c.a), bb = int(rng, c.b);
    const b = coin(rng) ? bb : -bb;
    const shown = mul(num(a), plus(x, b));
    const right = plus(kx(a), a * b);
    return rewriteProblem(
      'expand',
      rng,
      shown,
      right,
      [
        { e: plus(kx(a), b), mistake: 'forgotBag' },
        { e: plus(x, a * b), mistake: 'forgotBag' },
        { e: plus(kx(a), -a * b), mistake: 'signSlip' },
      ],
      (i) => plus(kx(a + i), a * b),
      <Step[]>[
        { kind: 'think', key: 'bagCount', params: { a, inner: format(plus(x, b)) } },
        { kind: 'think', key: 'bagOpen', params: { a, b: n$(b), ab: n$(a * b) } },
        { kind: 'think', key: 'collectDone', equation: eq(shown, right) },
      ],
    );
  },

  bagSolve(c: Extract<GeneratorConfig, { kind: 'bagSolve' }>, rng: Rng): Problem {
    const a = int(rng, c.a), b = int(rng, c.b), xv = int(rng, c.x);
    const left = mul(num(a), add(x, num(b)));
    let equation: Equation;
    if (coin(rng)) equation = eq(left, num(a * (xv + b)));
    else {
      const cc = int(rng, [1, a - 1]);
      equation = eq(left, plus(kx(cc), a * (xv + b) - cc * xv));
    }
    const opened = { left: fromLin(toLin(equation.left)), right: equation.right };
    const steps = <Step[]>[{ kind: 'think', key: 'openBags', equation: opened }, ...solve(opened)];
    steps[steps.length - 1] = checkStep(equation, xv);
    return {
      key: formatEquation(equation),
      kind: 'bagSolve',
      equation,
      answer: xv,
      steps,
      traps: cleanTraps(xv, [{ value: (evaluate0(equation.right) - b) / a, mistake: 'forgotBag' }]),
    };
  },

  belowZero(c: Extract<GeneratorConfig, { kind: 'belowZero' }>, rng: Rng): Problem {
    const v = int(rng, [0, 2]);
    let left: Expr, start: number, by: number;
    if (v === 0) {
      start = int(rng, c.a);
      by = -(start + int(rng, c.b)); // 2 − 5
      left = sub(num(start), num(-by));
    } else if (v === 1) {
      start = -int(rng, [Math.max(2, c.a[0]), Math.max(2, c.a[1])]);
      by = int(rng, [1, -start - 1]); // −6 + 2, still below zero
      left = add(num(start), num(by));
    } else {
      start = -int(rng, [Math.max(1, c.a[0]), Math.max(1, c.a[1])]);
      by = -int(rng, c.b); // −2 − 3
      left = sub(num(start), num(-by));
    }
    const r = start + by;
    return withLine({ start, by }, computeProblem(
      'belowZero',
      left,
      [
        { kind: 'think', key: 'startAt', params: { a: n$(start) } },
        { kind: 'think', key: by < 0 ? 'stepDown' : 'stepUp', params: { n: Math.abs(by) } },
        { kind: 'think', key: 'landOn', params: { r: n$(r) } },
      ],
      [{ value: start - by, mistake: 'sameOperation' }],
    ));
  },

  minusMinus(c: Extract<GeneratorConfig, { kind: 'minusMinus' }>, rng: Rng): Problem {
    // Mostly a positive start; one in three starts below zero.
    const a = int(rng, c.a) * (rng() < 2 / 3 ? 1 : -1), b = int(rng, c.b);
    const left = sub(num(a), num(-b));
    const r = a + b;
    return computeProblem(
      'minusMinus',
      left,
      [
        { kind: 'think', key: 'minusMinus', params: { a: n$(a), b } },
        { kind: 'think', key: 'landOn', params: { r: n$(r) } },
      ],
      [
        { value: a - b, mistake: 'minusMinus' },
        { value: b - a, mistake: 'minusMinus' },
      ],
    );
  },

  signsMul(c: Extract<GeneratorConfig, { kind: 'signsMul' }>, rng: Rng): Problem {
    const v = int(rng, [0, 2]);
    const a = int(rng, c.a) * (v === 1 ? 1 : -1), b = int(rng, c.b) * (v === 0 ? 1 : -1);
    const p = a * b;
    const minuses = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0);
    return computeProblem(
      'signsMul',
      mul(num(a), num(b)),
      [
        { kind: 'think', key: minuses === 2 ? 'signsSame' : 'signsDiff' },
        { kind: 'think', key: 'product', params: { a: Math.abs(a), b: Math.abs(b), p: Math.abs(p), r: n$(p) } },
      ],
      [{ value: a + b, mistake: 'arithmeticSlip' }],
    );
  },

  negAnswer(c: Extract<GeneratorConfig, { kind: 'negAnswer' }>, rng: Rng): Problem {
    const xv = -int(rng, c.x), a = int(rng, c.a);
    const plusForm = coin(rng);
    const b = plusForm ? xv + a : xv - a;
    const equation = eq(plusForm ? add(x, num(a)) : sub(x, num(a)), num(b));
    return equationProblem('negAnswer', equation, xv, [{ value: plusForm ? b + a : b - a, mistake: 'sameOperation' }]);
  },

  negCoef(c: Extract<GeneratorConfig, { kind: 'negCoef' }>, rng: Rng): Problem {
    const a = int(rng, c.a);
    let xv = int(rng, c.x) * (coin(rng) ? 1 : -1);
    if (xv === 0) xv = 1;
    const equation = eq(kx(-a), num(-a * xv));
    return equationProblem('negCoef', equation, xv, [{ value: -a * xv * -a, mistake: 'sameOperation' }]);
  },
});

const evaluate0 = (e: Expr) => {
  const l = toLin(e);
  return l.b.n / l.b.d;
};

export function generate(c: GeneratorConfig, rng: Rng, avoidKey?: string): Problem {
  const build = builders[c.kind] as (c: GeneratorConfig, rng: Rng) => Problem;
  let p = build(c, rng);
  for (let i = 0; i < 50 && p.key === avoidKey; i++) p = build(c, rng);
  return p;
}

/** The smallest and largest answer a config can produce (used by tests). */
export function answerRange(c: GeneratorConfig): Range {
  switch (c.kind) {
    case 'story':
      return [c.x[0], c.x[1] + c.a[1]];
    case 'riddle':
      return [0, 3];
    case 'boxPlus':
    case 'xPick':
    case 'xPlusA':
    case 'aX':
    case 'twoStep':
      return c.x;
    case 'xMinusA':
      return [c.a[0] + c.b[0], c.a[1] + c.b[1]];
    case 'xDivA':
      return [c.a[0] * c.q[0], c.a[1] * c.q[1]];
    case 'balanceCheck':
    case 'sameBothSides':
      return [0, 1];
    case 'collect':
    case 'expand':
      return [0, 3];
    case 'bothSides':
    case 'bagSolve':
      return c.x;
    case 'belowZero':
      return [-(c.a[1] + c.b[1]), c.a[1]];
    case 'minusMinus':
      return [-c.a[1] + c.b[0], c.a[1] + c.b[1]];
    case 'signsMul':
      return [-(c.a[1] * c.b[1]), c.a[1] * c.b[1]];
    case 'negAnswer':
      return [-c.x[1], -c.x[0]];
    case 'negCoef':
      return [-c.x[1], c.x[1]];
  }
}
