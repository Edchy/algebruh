// The solver: decides the next "undo" move, outside in, and lists every step.
// The engine — never the AI — decides what is right.

import { type Equation, type Expr, evaluate, formatEquation, hasBag, mul, num, x, add, sub } from './expr';
import { fromLin } from './linear';
import { rIsZero, rIsInt, rNum, toLin } from './linear';
import { type Move, applyMove, sameMove, oppositeMove } from './moves';
import type { MistakeType } from './mistakes';

export type Step =
  | { kind: 'move'; move: Move; undoes: Move; applied: Equation; result: Equation }
  | { kind: 'think'; key: string; params?: Record<string, number | string>; equation?: Equation }
  | { kind: 'check'; equation: Equation; x: number; value: number };

/** The next undo move, or null when x stands alone on the left. */
export function nextMove(q: Equation): Move | null {
  const L = toLin(q.left);
  const R = toLin(q.right);
  if (!rIsZero(R.a)) {
    const n = rNum(R.a);
    return n > 0 ? { op: '-', n, x: true } : { op: '+', n: -n, x: true };
  }
  if (!rIsZero(L.b)) {
    const b = rNum(L.b);
    return b > 0 ? { op: '-', n: b } : { op: '+', n: -b };
  }
  if (L.a.d !== 1) return { op: '*', n: L.a.d };
  if (L.a.n !== 1) return { op: '/', n: L.a.n };
  return null;
}

export function isSolved(q: Equation): boolean {
  return nextMove(q) === null;
}

/** The value of x once solved (x alone on the left). */
export function solvedValue(q: Equation): number {
  return rNum(toLin(q.right).b);
}

export function checkStep(q: Equation, xVal: number): Step {
  return { kind: 'check', equation: q, x: xVal, value: evaluate(q.right, xVal) };
}

export function solve(q: Equation): Step[] {
  const steps: Step[] = [];
  let cur = q;
  for (let i = 0; i < 10; i++) {
    const m = nextMove(cur);
    if (!m) break;
    const { applied, result } = applyMove(cur, m);
    steps.push({ kind: 'move', move: m, undoes: oppositeMove(m), applied, result });
    cur = result;
  }
  steps.push(checkStep(q, solvedValue(cur)));
  return steps;
}

// ---------- Checking a kid's move (solve mode) ----------

export type MoveCheck =
  | { ok: true; next: Equation; applied: Equation; tip?: MistakeType }
  | { ok: false; mistake: MistakeType };

const sideIsWhole = (e: Equation['left']) => rIsInt(toLin(e).b);

export function checkMove(q: Equation, m: Move): MoveCheck {
  const expected = nextMove(q);
  if (!expected) return { ok: false, mistake: 'unhelpfulMove' };
  if ((m.op === '*' || m.op === '/') && (m.n === 0 || m.x)) return { ok: false, mistake: 'unhelpfulMove' };

  if (sameMove(m, expected)) {
    const { applied, result } = applyMove(q, m);
    return { ok: true, next: result, applied };
  }

  if (sameMove(m, oppositeMove(expected))) return { ok: false, mistake: 'sameOperation' };

  const L = toLin(q.left);

  // Boxes on both sides: removing the plain number first is fine too.
  if (expected.x && !m.x && (m.op === '+' || m.op === '-') && !rIsZero(L.b)) {
    const b = rNum(L.b);
    if (sameMove(m, b > 0 ? { op: '-', n: b } : { op: '+', n: -b })) {
      const { applied, result } = applyMove(q, m);
      return { ok: true, next: result, applied };
    }
  }

  // −3x = 18, dividing by 3 instead of −3.
  if ((expected.op === '/' || expected.op === '*') && m.op === expected.op && m.n === -expected.n) {
    return { ok: false, mistake: 'signSlip' };
  }

  // Dividing/multiplying while a +/− term remains: "wrong layer".
  if (!expected.x && (expected.op === '+' || expected.op === '-') && !m.x) {
    const undoesCoefficient =
      (m.op === '/' && L.a.d === 1 && m.n === L.a.n) || (m.op === '*' && L.a.d !== 1 && m.n === L.a.d);
    if (undoesCoefficient) {
      const { applied, result } = applyMove(q, m);
      // Allowed when everything stays whole: 2x + 4 = 10 → x + 2 = 5.
      if (sideIsWhole(result.left) && sideIsWhole(result.right)) {
        return { ok: true, next: result, applied, tip: 'wrongLayer' };
      }
      return { ok: false, mistake: 'wrongLayer' };
    }
    const sameOpOnCoefficient =
      (m.op === '*' && L.a.d === 1 && m.n === L.a.n && m.n !== 1) || (m.op === '/' && L.a.d !== 1 && m.n === L.a.d);
    if (sameOpOnCoefficient) return { ok: false, mistake: 'sameOperation' };
  }

  return { ok: false, mistake: 'unhelpfulMove' };
}

// ---------- Opening bags (solve mode) ----------

/** The side with every bag emptied: 3(x + 2) → 3x + 6. */
const opened = (e: Expr): Expr => (hasBag(e) ? fromLin(toLin(e)) : e);

/** Emptying the bags "forgetting" the inside: 3(x + 2) → 3x + 2, or → x + 6. */
function forgot(e: Expr, mode: 1 | 2): Expr {
  if (e.k === 'num' || e.k === 'x') return e;
  if (e.k === 'mul' && e.a.k === 'num' && (e.b.k === 'add' || e.b.k === 'sub')) {
    const a = e.a.v, inner = e.b;
    const k = inner.b.k === 'num' ? inner.b.v : 0;
    const make = (front: number, n: number) => {
      const xs = front === 1 ? x : mul(num(front), x);
      return inner.k === 'add' ? add(xs, num(n)) : sub(xs, num(n));
    };
    return mode === 1 ? make(a, k) : make(1, a * k);
  }
  return { ...e, a: forgot(e.a, mode), b: forgot(e.b, mode) };
}

/** Three ways to empty the bags, the right one first (shuffle before showing). */
export function openBagChoices(q: Equation): { right: Equation; wrong: Equation[] } {
  const right = { left: opened(q.left), right: opened(q.right) };
  const seen = new Set([formatEquation(right)]);
  const wrong: Equation[] = [];
  for (const m of [1, 2] as const) {
    const w = { left: forgot(q.left, m), right: forgot(q.right, m) };
    if (!seen.has(formatEquation(w))) {
      seen.add(formatEquation(w));
      wrong.push(w);
    }
  }
  return { right, wrong };
}
