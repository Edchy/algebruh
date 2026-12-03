// A move is something done to both sides of the scale: "− 3", "÷ 2", "− 3x".

import { type Expr, type Equation, num, x, add, sub, mul, div, formatNumber } from './expr';
import { type Lin, rat, rAdd, rSub, rMul, rDiv, fromLin, toLin } from './linear';

export type Op = '+' | '-' | '*' | '/';
export type Move = { op: Op; n: number; x?: boolean };

export const OP_SYMBOL: Record<Op, string> = { '+': '+', '-': '−', '*': '×', '/': '÷' };

export function formatMove(m: Move): string {
  const n = m.x ? (m.n === 1 ? 'x' : `${m.n}x`) : formatNumber(m.n);
  return `${OP_SYMBOL[m.op]} ${m.n < 0 ? `(${n})` : n}`;
}

export const sameMove = (p: Move, q: Move) => p.op === q.op && p.n === q.n && !!p.x === !!q.x;

const OPPOSITE: Record<Op, Op> = { '+': '-', '-': '+', '*': '/', '/': '*' };
export const oppositeMove = (m: Move): Move => ({ ...m, op: OPPOSITE[m.op] });

/** The side with the move written out but not simplified: "x + 3 − 3". */
export function wrapSide(e: Expr, m: Move): Expr {
  const operand = m.x ? (m.n === 1 ? x : mul(num(m.n), x)) : num(m.n);
  switch (m.op) {
    case '+': return add(e, operand);
    case '-': return sub(e, operand);
    case '*': return mul(e, operand);
    case '/': return div(e, operand);
  }
}

export function applyLin(l: Lin, m: Move): Lin {
  const n = rat(m.n);
  switch (m.op) {
    case '+': return m.x ? { a: rAdd(l.a, n), b: l.b } : { a: l.a, b: rAdd(l.b, n) };
    case '-': return m.x ? { a: rSub(l.a, n), b: l.b } : { a: l.a, b: rSub(l.b, n) };
    case '*': return { a: rMul(l.a, n), b: rMul(l.b, n) };
    case '/': return { a: rDiv(l.a, n), b: rDiv(l.b, n) };
  }
}

export function applyMove(q: Equation, m: Move): { applied: Equation; result: Equation } {
  if ((m.op === '*' || m.op === '/') && (m.n === 0 || m.x)) throw new Error('Invalid move');
  return {
    applied: { left: wrapSide(q.left, m), right: wrapSide(q.right, m) },
    result: {
      left: fromLin(applyLin(toLin(q.left), m)),
      right: fromLin(applyLin(toLin(q.right), m)),
    },
  };
}
