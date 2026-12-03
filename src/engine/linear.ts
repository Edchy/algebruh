// Every equation in v1 is linear in x. A side is held as a·x + b with
// rational a and b so that "x ÷ 4" (a = 1/4) is exact.

import { type Expr, type Equation, num, x, add, sub, mul, div } from './expr';

export type Rat = { n: number; d: number };

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export function rat(n: number, d = 1): Rat {
  if (d === 0) throw new Error('Division by zero');
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d) || 1;
  return { n: n / g + 0, d: d / g };
}
export const rAdd = (p: Rat, q: Rat) => rat(p.n * q.d + q.n * p.d, p.d * q.d);
export const rSub = (p: Rat, q: Rat) => rat(p.n * q.d - q.n * p.d, p.d * q.d);
export const rMul = (p: Rat, q: Rat) => rat(p.n * q.n, p.d * q.d);
export const rDiv = (p: Rat, q: Rat) => rat(p.n * q.d, p.d * q.n);
export const rIsZero = (p: Rat) => p.n === 0;
export const rIsInt = (p: Rat) => p.d === 1;
export const rEq = (p: Rat, q: Rat) => p.n === q.n && p.d === q.d;
export const rNum = (p: Rat) => p.n / p.d;

export type Lin = { a: Rat; b: Rat };

export function toLin(e: Expr): Lin {
  switch (e.k) {
    case 'num':
      return { a: rat(0), b: rat(e.v) };
    case 'x':
      return { a: rat(1), b: rat(0) };
    case 'add': {
      const p = toLin(e.a), q = toLin(e.b);
      return { a: rAdd(p.a, q.a), b: rAdd(p.b, q.b) };
    }
    case 'sub': {
      const p = toLin(e.a), q = toLin(e.b);
      return { a: rSub(p.a, q.a), b: rSub(p.b, q.b) };
    }
    case 'mul': {
      const p = toLin(e.a), q = toLin(e.b);
      if (!rIsZero(p.a) && !rIsZero(q.a)) throw new Error('Not linear');
      const [c, l] = rIsZero(p.a) ? [p.b, q] : [q.b, p];
      return { a: rMul(l.a, c), b: rMul(l.b, c) };
    }
    case 'div': {
      const p = toLin(e.a), q = toLin(e.b);
      if (!rIsZero(q.a)) throw new Error('Not linear');
      if (rIsZero(q.b)) throw new Error('Division by zero');
      return { a: rDiv(p.a, q.b), b: rDiv(p.b, q.b) };
    }
  }
}

/** Canonical expression for a·x + b, e.g. "3x + 2", "x ÷ 4", "−x − 5". */
export function fromLin(l: Lin): Expr {
  let term: Expr | null = null;
  if (!rIsZero(l.a)) {
    const { n, d } = l.a;
    const top = n === 1 ? x : mul(num(n), x);
    term = d === 1 ? top : div(top, num(d));
  }
  const b = rNum(l.b);
  if (!term) return num(b);
  if (b > 0) return add(term, num(b));
  if (b < 0) return sub(term, num(-b));
  return term;
}

export function canonical(q: Equation): Equation {
  return { left: fromLin(toLin(q.left)), right: fromLin(toLin(q.right)) };
}
