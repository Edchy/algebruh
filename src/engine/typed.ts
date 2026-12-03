import { type Equation, parse, parseEquation } from './expr';
import { rEq, toLin } from './linear';

/** Checking answers the kid types as an expression or an equation, not picks from a list. */

const norm = (s: string) =>
  s.replace(/\s/g, '').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/÷/g, '/');

/** "4x + 2", "− 4", "· 2": something typed with digits, x and math signs (not a plain number). */
export function isExprChoice(s: string): boolean {
  return /^[0-9x+\-−·×÷\s]+$/.test(s) && /[0-9x]/.test(s);
}

/** Written as short as it gets: at most one pile of x and one number, no brackets, no times. */
function isShort(s: string): boolean {
  const n = norm(s);
  if (/[()*/]/.test(n)) return false;
  const terms = n.replace(/^[+-]/, '').split(/[+-]/);
  if (terms.some((t) => t === '')) return false;
  return terms.filter((t) => t.includes('x')).length <= 1 && terms.filter((t) => !t.includes('x')).length <= 1;
}

function sameValue(a: string, b: string): boolean {
  try {
    const A = toLin(parse(a)), B = toLin(parse(b));
    return rEq(A.a, B.a) && rEq(A.b, B.b);
  } catch {
    return false;
  }
}

/** Does the typed text say the same as `want`? "2 + 4x" counts as "4x + 2"; "4x + 2 + 0" does not. */
export function sameExpr(typed: string, want: string): boolean {
  if (norm(typed) === norm(want)) return true;
  // "+ 4", "· 2", "− x": a move, so it has to be typed just like that.
  if (/^[+*/-]/.test(norm(want)) || /^[+*/]/.test(norm(typed))) return false;
  return isShort(typed) && sameValue(typed, want);
}

/** Which of the choices did the kid type? −1 when it is none of them. */
export function whichChoice(typed: string, choices: string[]): number {
  return choices.findIndex((c) => sameExpr(typed, c));
}

/** A typed equation against the one we want: each side short, and the same on each side. */
export function sameEquation(typed: string, want: Equation, format: (e: Equation['left']) => string): boolean {
  let q: Equation;
  try {
    q = parseEquation(typed);
  } catch {
    return false;
  }
  const sides = typed.split('=');
  const l = format(want.left), r = format(want.right);
  const fits = (a: string, b: string) => sameExpr(a, l) && sameExpr(b, r);
  return !!q && (fits(sides[0], sides[1]) || fits(sides[1], sides[0]));
}
