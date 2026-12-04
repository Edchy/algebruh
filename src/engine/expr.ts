// Expression trees. Equations are always trees, never strings.

export type Expr =
  | { k: 'num'; v: number }
  | { k: 'x' }
  | { k: 'add'; a: Expr; b: Expr }
  | { k: 'sub'; a: Expr; b: Expr }
  | { k: 'mul'; a: Expr; b: Expr }
  | { k: 'div'; a: Expr; b: Expr };

export type Equation = { left: Expr; right: Expr };

export const num = (v: number): Expr => ({ k: 'num', v });
export const x: Expr = { k: 'x' };
export const add = (a: Expr, b: Expr): Expr => ({ k: 'add', a, b });
export const sub = (a: Expr, b: Expr): Expr => ({ k: 'sub', a, b });
export const mul = (a: Expr, b: Expr): Expr => ({ k: 'mul', a, b });
export const div = (a: Expr, b: Expr): Expr => ({ k: 'div', a, b });
export const eq = (left: Expr, right: Expr): Equation => ({ left, right });

export function evaluate(e: Expr, xValue: number): number {
  switch (e.k) {
    case 'num':
      return e.v;
    case 'x':
      return xValue;
    case 'add':
      return evaluate(e.a, xValue) + evaluate(e.b, xValue);
    case 'sub':
      return evaluate(e.a, xValue) - evaluate(e.b, xValue);
    case 'mul':
      return evaluate(e.a, xValue) * evaluate(e.b, xValue);
    case 'div':
      return evaluate(e.a, xValue) / evaluate(e.b, xValue);
  }
}

export function hasX(e: Expr): boolean {
  if (e.k === 'x') return true;
  if (e.k === 'num') return false;
  return hasX(e.a) || hasX(e.b);
}

/** The distinct numbers written in an equation, smallest first (move-picker choices). */
export function numbersOf(q: Equation): number[] {
  const out = new Set<number>();
  const walk = (e: Expr) => {
    if (e.k === 'num') out.add(Math.abs(e.v));
    else if (e.k === 'mul' && e.a.k === 'num' && e.b.k === 'x') {
      // A coefficient: 3x offers 3; −3x offers −3 and 3; x itself (1·x) offers nothing.
      if (Math.abs(e.a.v) !== 1) out.add(Math.abs(e.a.v));
      if (e.a.v < -1) out.add(e.a.v);
    } else if (e.k !== 'x') {
      walk(e.a);
      walk(e.b);
    }
  };
  walk(q.left);
  walk(q.right);
  out.delete(0);
  return [...out].sort((a, b) => a - b);
}

/** Does the expression hold a bag: a number times a sum, like 3(x + 2)? */
export function hasBag(e: Expr): boolean {
  if (e.k === 'num' || e.k === 'x') return false;
  if (e.k === 'mul' && (e.a.k === 'add' || e.a.k === 'sub' || e.b.k === 'add' || e.b.k === 'sub')) return true;
  return hasBag(e.a) || hasBag(e.b);
}

// ---------- Formatting ----------

export const MINUS = '−';

export type FormatOptions = {
  /** Draw x as an empty box (floor 0). */
  box?: boolean;
  /** Replace x with this number (used for the "check" line). */
  xValue?: number;
};

export function formatNumber(v: number): string {
  const s = Number.isInteger(v) ? String(Math.abs(v)) : String(Math.abs(Math.round(v * 1000) / 1000));
  return v < 0 ? MINUS + s : s;
}

const isNegNum = (e: Expr) => e.k === 'num' && e.v < 0;
const isSum = (e: Expr) => e.k === 'add' || e.k === 'sub';

export function format(e: Expr, o: FormatOptions = {}): string {
  const f = (n: Expr) => format(n, o);
  const paren = (n: Expr) => `(${f(n)})`;
  const xNeg = o.xValue !== undefined && o.xValue < 0;

  switch (e.k) {
    case 'num':
      return formatNumber(e.v);
    case 'x':
      if (o.xValue !== undefined) return formatNumber(o.xValue);
      return o.box ? '☐' : 'x';
    case 'add':
      return `${f(e.a)} + ${isNegNum(e.b) ? paren(e.b) : f(e.b)}`;
    case 'sub':
      return `${f(e.a)} ${MINUS} ${isNegNum(e.b) || isSum(e.b) ? paren(e.b) : f(e.b)}`;
    case 'mul': {
      // 3x, −x, 3(x + 2)
      if (e.a.k === 'num' && e.b.k === 'x' && o.xValue === undefined) {
        if (e.a.v === 1) return f(e.b);
        if (e.a.v === -1) return MINUS + f(e.b);
        return formatNumber(e.a.v) + f(e.b);
      }
      if (e.a.k === 'num' && isSum(e.b) && o.xValue === undefined) {
        return `${formatNumber(e.a.v)}${paren(e.b)}`;
      }
      const left = isSum(e.a) || isNegNum(e.a) ? paren(e.a) : f(e.a);
      const rightNeedsParen = isSum(e.b) || isNegNum(e.b) || (e.b.k === 'x' && xNeg) || e.b.k === 'mul' || e.b.k === 'div';
      return `${left} · ${rightNeedsParen ? paren(e.b) : f(e.b)}`;
    }
    case 'div': {
      // (−12) ÷ 3, like (−4) · 2
      const left = isSum(e.a) || isNegNum(e.a) ? paren(e.a) : f(e.a);
      const rightNeedsParen = e.b.k !== 'num' || isNegNum(e.b);
      return `${left} ÷ ${rightNeedsParen ? paren(e.b) : f(e.b)}`;
    }
  }
}

export function formatEquation(q: Equation, o: FormatOptions = {}): string {
  return `${format(q.left, o)} = ${format(q.right, o)}`;
}

// ---------- Parsing (for content files and tests) ----------

type Tok = { t: 'num'; v: number } | { t: 'x' } | { t: 'op'; v: string };

function tokenize(s: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === ' ') {
      i++;
    } else if (/[0-9]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      out.push({ t: 'num', v: Number(s.slice(i, j)) });
      i = j;
    } else if (c === 'x' || c === '☐') {
      out.push({ t: 'x' });
      i++;
    } else {
      const map: Record<string, string> = {
        '+': '+', '-': '-', [MINUS]: '-', '*': '*', '×': '*', '·': '*',
        '/': '/', '÷': '/', '(': '(', ')': ')',
      };
      if (!map[c]) throw new Error(`Unexpected "${c}" in "${s}"`);
      out.push({ t: 'op', v: map[c] });
      i++;
    }
  }
  return out;
}

export function parse(s: string): Expr {
  const toks = tokenize(s);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => peek()?.t === 'op' && (peek() as { v: string }).v === v;

  function expr(): Expr {
    let e = term();
    while (isOp('+') || isOp('-')) {
      const op = (toks[p++] as { v: string }).v;
      const r = term();
      e = op === '+' ? add(e, r) : sub(e, r);
    }
    return e;
  }
  function term(): Expr {
    let e = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = (toks[p++] as { v: string }).v;
        const r = unary();
        e = op === '*' ? mul(e, r) : div(e, r);
      } else if (peek()?.t === 'x' || isOp('(')) {
        e = mul(e, unary()); // implicit: 3x, 3(x + 2)
      } else return e;
    }
  }
  function unary(): Expr {
    if (isOp('-')) {
      p++;
      const e = unary();
      if (e.k === 'num') return num(-e.v);
      return mul(num(-1), e);
    }
    return primary();
  }
  function primary(): Expr {
    const t = toks[p++];
    if (!t) throw new Error(`Unexpected end of "${s}"`);
    if (t.t === 'num') return num(t.v);
    if (t.t === 'x') return x;
    if (t.v === '(') {
      const e = expr();
      if (!isOp(')')) throw new Error(`Missing ) in "${s}"`);
      p++;
      return e;
    }
    throw new Error(`Unexpected "${t.v}" in "${s}"`);
  }

  const e = expr();
  if (p !== toks.length) throw new Error(`Trailing input in "${s}"`);
  return e;
}

export function parseEquation(s: string): Equation {
  const parts = s.split('=');
  if (parts.length !== 2) throw new Error(`Not an equation: "${s}"`);
  return eq(parse(parts[0]), parse(parts[1]));
}
