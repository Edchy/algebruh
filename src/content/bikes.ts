/**
 * The extra module "The bikes": some bikes have 2 wheels, some have 3.
 * It starts with counting wheels in a picture and ends with an equation.
 * Texts live in i18n under bikes.cards[key].
 */

/**
 * The floor the module belongs to: "Bags on the scale". Its riddle needs x, collecting
 * boxes and opening bags, and this is the first floor where all three have been taught.
 * Passing that floor's door opens the module.
 */
export const BIKES_FLOOR = 14;

export type BikePic =
  /** Bikes drawn one by one; mark = the third wheel of each tricycle stands out. */
  | { kind: 'bikes'; two: number; three: number; mark?: boolean }
  /** A cover over the rack: only the number of bikes and wheels is known. */
  | { kind: 'cover'; n: number; w: number }
  | { kind: 'eq'; text: string };

export type BikeStep = {
  key: string;
  chapter: number;
  pic: BikePic;
  /** A question: a number or an expression to type. */
  ask?: { num: number } | { expr: string };
  params?: Record<string, number>;
};

type Rng = () => number;
const int = (rng: Rng, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));

const bikes = (two: number, three: number, mark = false): BikePic => ({ kind: 'bikes', two, three, mark });
const cover = (n: number, w: number): BikePic => ({ kind: 'cover', n, w });
const eq = (text: string): BikePic => ({ kind: 'eq', text });

/** n bikes, t of them tricycles (at least one of each kind). */
function riddle(rng: Rng, lo: number, hi: number) {
  const n = int(rng, lo, hi);
  const t = int(rng, 1, n - 1);
  return { n, t, two: n - t, base: 2 * n, w: 2 * n + t };
}

/** The full riddle with x, in three small questions. */
function solveSteps(rng: Rng, lo: number, hi: number): BikeStep[] {
  const p = riddle(rng, lo, hi);
  return [
    { key: 'p3a', chapter: 4, pic: eq(`3x + 2(${p.n} − x) = ${p.w}`), ask: { expr: `x + ${p.base}` }, params: p },
    { key: 'p3b', chapter: 4, pic: eq(`x + ${p.base} = ${p.w}`), ask: { num: p.t }, params: p },
    { key: 'p3c', chapter: 4, pic: p.n <= 10 ? cover(p.n, p.w) : eq(`x = ${p.t}`), ask: { num: p.two }, params: p },
  ];
}

/** Three more riddles, the last one with bigger numbers. */
export function moreRiddles(rng: Rng = Math.random): BikeStep[] {
  return [...solveSteps(rng, 6, 10), ...solveSteps(rng, 8, 12), ...solveSteps(rng, 14, 25)];
}

export function bikeScript(rng: Rng = Math.random): BikeStep[] {
  const p1 = [riddle(rng, 4, 5), riddle(rng, 5, 7), riddle(rng, 6, 8)];
  const p2 = [int(rng, 6, 9), int(rng, 10, 20)];
  return [
    // 1. Count wheels you can see.
    { key: 'a1', chapter: 0, pic: bikes(1, 0) },
    { key: 'a2', chapter: 0, pic: bikes(0, 1, true) },
    { key: 'a3', chapter: 0, pic: bikes(3, 0), ask: { num: 6 } },
    { key: 'a4', chapter: 0, pic: bikes(0, 2), ask: { num: 6 } },
    { key: 'a5', chapter: 0, pic: bikes(3, 2), ask: { num: 12 } },
    // 2. Backwards: "what if they all had 2 wheels?"
    { key: 'b1', chapter: 1, pic: cover(5, 12) },
    { key: 'b2', chapter: 1, pic: bikes(5, 0), ask: { num: 10 } },
    { key: 'b3', chapter: 1, pic: cover(5, 12), ask: { num: 2 } },
    { key: 'b4', chapter: 1, pic: bikes(3, 2, true) },
    { key: 'b5', chapter: 1, pic: bikes(3, 2, true), ask: { num: 3 } },
    { key: 'b6', chapter: 1, pic: eq('3 · 2 + 2 · 3 = 12') },
    ...p1.map((p): BikeStep => ({ key: 'p1', chapter: 1, pic: cover(p.n, p.w), ask: { num: p.t }, params: p })),
    // 3. The number of tricycles gets a name: x.
    { key: 'c1', chapter: 2, pic: cover(5, 12) },
    { key: 'c2', chapter: 2, pic: bikes(4, 1, true), ask: { num: 4 } },
    { key: 'c3', chapter: 2, pic: bikes(3, 2, true), ask: { num: 3 } },
    { key: 'c4', chapter: 2, pic: cover(5, 12), ask: { expr: '5 − x' } },
    ...p2.map((n): BikeStep => ({ key: 'p2', chapter: 2, pic: cover(n, 0), ask: { expr: `${n} − x` }, params: { n } })),
    // 4. Count the wheels with x.
    { key: 'd1', chapter: 3, pic: bikes(0, 1, true), ask: { expr: '3x' } },
    { key: 'd2', chapter: 3, pic: eq('2(5 − x)') },
    { key: 'd3', chapter: 3, pic: eq('3x + 2(5 − x) = 12') },
    // 5. Solve it.
    { key: 'e1', chapter: 4, pic: eq('3x + 10 − 2x = 12') },
    { key: 'e2', chapter: 4, pic: eq('3x − 2x'), ask: { expr: 'x' } },
    { key: 'e3', chapter: 4, pic: eq('x + 10 = 12') },
    { key: 'e4', chapter: 4, pic: eq('x + 10 = 12'), ask: { num: 2 } },
    { key: 'e5', chapter: 4, pic: bikes(3, 2, true) },
    ...moreRiddles(rng),
    { key: 'end', chapter: 4, pic: bikes(3, 2, true) },
  ];
}
