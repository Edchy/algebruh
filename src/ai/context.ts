// What the AI is told about the screen. Built from the engine and the content,
// so the AI always phrases the engine's solution and never invents one.

import type { Floor } from '../content/types';
import type { Problem } from '../engine/generators';
import type { Step } from '../engine/solver';
import { formatEquation } from '../engine/expr';
import { formatMove } from '../engine/moves';
import { fill } from '../i18n';
import type { Strings } from '../i18n/en';
import type { Attempt } from '../state/floorLoop';
import type { ExplainContext } from './client';

const PICTURE: Record<Floor['analogy'], string> = {
  box: 'a box with a lid hiding a number (or a bag of marbles)',
  scale: 'a balance scale; both pans weigh the same',
  bag: 'paper bags holding boxes and marbles',
  numberLine: 'a number line / thermometer',
  debt: 'money and debts',
};

export function stepText(step: Step, t: Strings, box?: boolean): string {
  if (step.kind === 'think') {
    const words = fill(t.steps[step.key] ?? step.key, step.params);
    return step.equation ? `${words} ${formatEquation(step.equation, { box })}` : words;
  }
  if (step.kind === 'check') return `${fill(t.steps.check, { x: step.x, value: step.value })} ${formatEquation(step.equation, { xValue: step.x })}`;
  const words = fill(step.move.x ? t.steps.moveX : t.steps.move, { undoes: formatMove(step.undoes), move: formatMove(step.move) });
  return `${words} ${formatEquation(step.applied, { box })} → ${formatEquation(step.result, { box })}`;
}

export function problemText(p: Problem, t: Strings): string {
  if (p.story) {
    const story = fill(t.stories[p.story.key] ?? '', p.story.params);
    return p.choices ? `${story} Choices: ${p.choices.join(' | ')}` : story;
  }
  if (p.expr) return p.choices ? `Write shorter: ${p.expr}. Choices: ${p.choices.join(' | ')}` : p.expr;
  return formatEquation(p.equation, { box: p.box });
}

type Args = {
  floor: Floor;
  t: Strings;
  stage: string;
  /** Lesson or watch text on screen. */
  cardText?: string;
  /** The problem on screen (practice, warm-up, or the worked example). */
  problem?: Problem | null;
  lastAttempt?: Attempt;
  /** Solve mode: the equation after the kid's moves so far. */
  current?: string;
};

export function buildContext({ floor, t, stage, cardText, problem, lastAttempt, current }: Args): ExplainContext {
  const ft = t.floors[floor.id];
  const hide = stage === 'practice' || stage === 'warmup';
  const ctx: ExplainContext = {
    floor: ft.title,
    idea: ft.idea,
    picture: PICTURE[floor.analogy],
    stage,
    on_screen: cardText ?? '',
    hide_answer: hide,
  };
  if (problem) {
    const on = problemText(problem, t);
    ctx.on_screen = cardText ? `${cardText} ${on}` : on;
    if (current && current !== on) ctx.on_screen += ` (after the child's moves it now reads: ${current})`;
    ctx.solution = problem.steps.map((s) => stepText(s, t, problem.box));
    ctx.answer = problem.choices ? problem.choices[problem.answer] : floor.mode === 'yesNo' ? (problem.answer ? 'yes' : 'no') : problem.answer;
    if (lastAttempt && lastAttempt.problemKey === problem.key && !lastAttempt.correct) {
      const a = lastAttempt.answer;
      const lastMove = lastAttempt.moves.at(-1);
      ctx.child_answer = a === null ? (lastMove ? `move: ${formatMove(lastMove)} on both sides` : undefined) : problem.choices ? problem.choices[a] : floor.mode === 'yesNo' ? (a ? 'yes' : 'no') : a;
      ctx.mistake = lastAttempt.mistake;
    }
  }
  return ctx;
}
