// @ts-nocheck
// Dev tool: plays the whole tower by itself, answering with the engine's solver.
// Open http://localhost:5179/?climb (dev server only). The result ends up in
// window.__run and in the tab title: "CLIMB OK" or "CLIMB STUCK".
// It always starts from an empty tower, so do not run it on real progress.

import * as E from '../engine/expr';
import * as S from '../engine/solver';
import * as M from '../engine/moves';

const w = (ms: number) => new Promise((r) => setTimeout(r, ms));
const btn = (txt: string, root: ParentNode = document) => [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === txt);
const click = (el: Element | undefined | null) => {
  if (!el) throw new Error('missing button');
  el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
};
const state = () => {
  const s = JSON.parse(localStorage.getItem('algebra-spire/v2') || '{}');
  return { floor: s.progress?.currentFloor, stage: s.session?.stage };
};
// The equation element splits around the drawn box; put an x back where the box is.
const textOf = (el: Element) => [...el.children].map((s, i, all) => s.textContent + (i < all.length - 1 ? 'x' : '')).join('');
const eqText = () => textOf(document.querySelector('[class*=equation]')!);
const same = (a, b) => [1, 2, 3, 5].every((v) => Math.abs(E.evaluate(a, v) - E.evaluate(b, v)) < 1e-9);

/** Tap out an expression such as "2x + 8" on the expression pad. */
async function typeExpr(pad: Element) {
  for (const ch of pad.getAttribute('data-expr')!.replace(/\s/g, '').replace(/[×*]/g, '·')) { click(btn(ch, pad)); await w(20); }
  await w(40);
  click(btn('OK', pad));
}

async function answer() {
  const story = document.querySelector('.story')?.textContent;
  const bubble = document.querySelector('[class*=bubble]')?.textContent;
  const picker = document.querySelector('[class*=picker]');
  const ex = document.querySelector('[data-expr]');
  if (ex) return typeExpr(ex);
  if (document.querySelector('.openBags')) {
    const q = E.parseEquation(eqText());
    const opts = [...document.querySelectorAll('.openBags .btn-equation')];
    click(opts.find((o) => {
      const c = E.parseEquation(o.textContent);
      return same(c.left, q.left) && same(c.right, q.right) && !E.hasBag(c.left) && !E.hasBag(c.right);
    }));
    return w(300);
  }
  if (picker) {
    const m = S.nextMove(E.parseEquation(eqText()));
    click(btn(M.OP_SYMBOL[m.op], picker));
    await w(30);
    const keys = picker.querySelector('[data-keys]');
    if (m.n < 0) { click(btn('(−)', keys)); await w(20); }
    if (!(m.x && Math.abs(m.n) === 1)) for (const d of String(Math.abs(m.n))) { click(btn(d, keys)); await w(20); }
    if (m.x) { click(btn('x', keys)); await w(20); }
    await w(30);
    click(picker.querySelector('.btn-primary'));
    return w(1500);
  }
  const yes = document.querySelectorAll('.choiceRow .btn-choice');
  if (yes.length === 2) {
    const action = document.querySelector('.action')?.textContent;
    let ok;
    if (action) ok = /båda|both/.test(action);
    else {
      const q = E.parseEquation(eqText());
      ok = E.evaluate(q.left, 0) === E.evaluate(q.right, 0);
    }
    return click(yes[ok ? 0 : 1]);
  }
  if (document.querySelector('.choiceList')) {
    const opts = [...document.querySelectorAll('.choiceList button')];
    if (bubble) {
      const [a, b] = bubble.match(/\d+/g);
      const want = `box ${/lägger till|add/.test(bubble) ? '+' : '−'} ${a} = ${b}`;
      return click(opts.find((o) => o.querySelector('[aria-label]')?.getAttribute('aria-label') === want));
    }
    const shown = E.parse(eqText());
    return click(opts.find((o) => same(E.parse(o.textContent), shown)));
  }
  let ans;
  if (story) {
    const n = story.match(/\d+/g).map(Number);
    const [a, b] = n;
    // two things happened: "got 3 and then 2 more", or "4 got on and 2 got off"
    if (n.length === 3) ans = /klev av|gav bort|got off|gave/.test(story) ? n[2] + n[1] - a : n[2] - a - n[1];
    // the first sentence names a number, so what changed is hidden
    else if (/\d/.test(story.split('.')[0])) ans = Math.abs(a - b);
    else ans = /(fick |kom\.| kom |got |came)/.test(story) ? b - a : a + b;
  } else {
    const q = E.parseEquation(eqText());
    for (let v = -200; v <= 400; v++) if (Math.abs(E.evaluate(q.left, v) - E.evaluate(q.right, v)) < 1e-9) { ans = v; break; }
  }
  const pad = document.querySelector('[class*=pad]') ?? document;
  if (ans < 0) { click([...pad.querySelectorAll('button')].find((b) => ['−', '-', '–'].includes(b.textContent.trim()))); await w(20); }
  for (const d of String(Math.abs(ans))) { click(btn(d, pad)); await w(20); }
  await w(40);
  click(btn('OK', pad));
}

async function step(): Promise<string> {
  const next = document.querySelector('.navRow .btn-primary') as HTMLButtonElement | null;
  if (document.querySelector('.quiz') && next?.disabled) {
    const ex = document.querySelector('.quiz [data-expr]');
    if (ex) return await typeExpr(ex), 'quiz';
    const typed = document.querySelector('.quiz [data-answer]');
    if (!typed) return click(document.querySelector('.quizChoice:not(:disabled)')), 'quiz';
    const ans = Number(typed.getAttribute('data-answer'));
    if (ans < 0) { click(btn('−', typed)); await w(20); }
    for (const d of String(Math.abs(ans))) { click(btn(d, typed)); await w(20); }
    return click(btn('OK', typed)), 'quiz';
  }
  // The bikes module ends with "more riddles" as its main button; leave for the tower instead.
  const bikesEnd = document.querySelector('[data-bikes-end]');
  if (bikesEnd) return ((window as any).__run.bikes = true), click(bikesEnd), 'bikes';
  // After solving: the check, typed on a number pad.
  const chk = document.querySelector('[data-check]');
  if (chk) {
    const v = Number(chk.getAttribute('data-check'));
    if (v < 0) { click([...chk.querySelectorAll('button')].find((b) => ['−', '-', '–'].includes(b.textContent.trim()))); await w(20); }
    for (const d of String(Math.abs(v))) { click(btn(d, chk)); await w(20); }
    await w(40);
    return click(btn('OK', chk)), 'check';
  }
  const fb = document.querySelector('.feedback');
  if (fb) return click(fb.querySelector('.btn-primary')), 'feedback';
  if (document.querySelector('[class*=picker],[data-expr],.choiceGrid,.choiceList,.choiceRow,.openBags,.answerArea')) return await answer(), 'answer';
  if (next) return click(next), 'next';
  const main = document.querySelector('main .btn-primary');
  if (main) return click(main), 'continue';
  if (document.querySelector('[class*=equation]')) return await w(400), 'wait';
  return 'stuck';
}

export async function climb() {
  const run = ((window as any).__run = { done: false, ok: false, doors: {} as Record<number, 1>, steps: 0, log: [] as unknown[] });
  for (; run.steps < 8000; run.steps++) {
    let r: string;
    try {
      r = await step();
    } catch (e) {
      run.log.push(state(), String(e), document.body.innerText.slice(0, 300));
      break;
    }
    await w(70);
    const s = state();
    if (s.stage === 'door') run.doors[s.floor] = 1;
    if (document.querySelector('[data-top]')) { run.ok = true; break; }
    if (r === 'stuck') { run.log.push('stuck', s, document.body.innerText.slice(0, 300)); break; }
  }
  run.done = true;
  document.title = (run.ok ? 'CLIMB OK' : 'CLIMB STUCK') + (run.bikes ? ' +BIKES' : '');
  document.body.setAttribute('data-climb-log', JSON.stringify(run.log).slice(0, 1500));
}
