// Pieces shared by the Watch and Problem screens.

import type { Floor } from '../content/types';
import type { Problem } from '../engine/generators';
import type { Step } from '../engine/solver';
import { format, formatEquation } from '../engine/expr';
import { formatMove } from '../engine/moves';
import { fill, useStrings } from '../i18n';
import type { Strings } from '../i18n/en';
import { Bubble, EquationText, Scale } from '../components/Visuals';

export function actionText(p: Problem, t: Strings): string | null {
  if (!p.action) return null;
  const { left: l, right: r } = p.action;
  if (l === r) return fill(t.action.both, { n: l });
  if (r === 0) return fill(t.action.left, { n: l });
  if (l === 0) return fill(t.action.right, { n: r });
  return fill(t.action.different, { l, r });
}

/** The equation, any instruction, and the scale. `revealed` lets a yes/no scale tip. */
export function ProblemPrompt({ floor, problem, revealed }: { floor: Floor; problem: Problem; revealed: boolean }) {
  const t = useStrings();
  const box = problem.box;
  const action = actionText(problem, t);
  const q = problem.equation;

  let scale: React.ReactNode = null;
  if (problem.kind === 'balanceCheck') {
    scale = <Scale left={format(q.left)} right={format(q.right)} tilt={revealed ? undefined : 0} />;
  } else if (problem.kind === 'sameBothSides' && problem.action) {
    const { left: l, right: r } = problem.action;
    const after = (side: string, n: number) => (n ? `${side} − ${n}` : side);
    scale = revealed ? (
      <Scale left={after(format(q.left), l)} right={after(format(q.right), r)} />
    ) : (
      <Scale left={format(q.left)} right={format(q.right)} />
    );
  } else if (floor.showScale) {
    scale = <Scale left={format(q.left)} right={format(q.right)} x={problem.answer} box={box} />;
  }

  if (problem.story) {
    const text = fill(t.stories[problem.story.key] ?? '', problem.story.params);
    return (
      <div className="prompt">
        {problem.kind === 'riddle' ? <Bubble text={text} /> : <p className="story">{text}</p>}
      </div>
    );
  }

  // "Write it shorter" problems show only the expression, never the answer.
  if (problem.expr) {
    return (
      <div className="prompt">
        <EquationText text={problem.expr} />
      </div>
    );
  }

  return (
    <div className="prompt">
      <EquationText text={formatEquation(q, { box })} />
      {action && <p className="action">{action}</p>}
      {scale && <div className="scaleWrap">{scale}</div>}
    </div>
  );
}

/** One solution step as words plus an optional equation line. */
export function StepView({ step, box }: { step: Step; box?: boolean }) {
  const t = useStrings();
  if (step.kind === 'think') {
    return (
      <>
        <p className="stepText">{fill(t.steps[step.key] ?? step.key, step.params)}</p>
        {step.equation && <EquationText text={formatEquation(step.equation, { box })} size="mid" />}
      </>
    );
  }
  if (step.kind === 'check') {
    return (
      <>
        <p className="stepText">{fill(t.steps.check, { x: step.x, value: step.value })}</p>
        <CheckLine problemEquation={step.equation} x={step.x} />
      </>
    );
  }
  const text = fill(step.move.x ? t.steps.moveX : t.steps.move, {
    undoes: formatMove(step.undoes),
    move: formatMove(step.move),
  });
  return (
    <>
      <p className="stepText">{text}</p>
      <EquationText text={formatEquation(step.applied, { box })} size="small" />
      <EquationText text={formatEquation(step.result, { box })} size="mid" />
    </>
  );
}

export function CheckLine({ problemEquation, x }: { problemEquation: Problem['equation']; x: number }) {
  return (
    <p className="checkLine">
      {formatEquation(problemEquation, { xValue: x })} <span aria-label="checked">✓</span>
    </p>
  );
}

/** A small round Back button and one big Next button. */
export function NavRow({
  canGoBack,
  onPrev,
  onNext,
  nextLabel,
  nextDisabled,
}: {
  canGoBack: boolean;
  onPrev: () => void;
  onNext: () => void;
  nextLabel: string;
  nextDisabled?: boolean;
}) {
  const t = useStrings();
  return (
    <div className="navRow">
      <button type="button" className="iconBtn iconBtnRound" onClick={onPrev} disabled={!canGoBack} aria-label={t.ui.prev}>
        ‹
      </button>
      <button type="button" className="btn btn-primary btn-wide" onClick={onNext} disabled={nextDisabled}>
        {nextLabel}
      </button>
    </div>
  );
}
