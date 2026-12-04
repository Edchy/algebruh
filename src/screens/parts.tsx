// Pieces shared by the Watch and Problem screens.

import type { Floor } from '../content/types';
import { BackIcon } from '../components/Icons';
import type { Problem } from '../engine/generators';
import type { Step } from '../engine/solver';
import { type Equation, format, formatEquation } from '../engine/expr';
import { formatMove } from '../engine/moves';
import { fill, useStrings } from '../i18n';
import type { Strings } from '../i18n/en';
import { Bubble, EquationText, NumberLine, Scale, canDraw } from '../components/Visuals';

export function actionText(p: Problem, t: Strings): string | null {
  if (!p.action) return null;
  const { left: l, right: r } = p.action;
  if (l === r) return fill(t.action.both, { n: l });
  if (r === 0) return fill(t.action.left, { n: l });
  if (l === 0) return fill(t.action.right, { n: r });
  return fill(t.action.different, { l, r });
}

/** The equation, any instruction, and the scale. `revealed` lets a yes/no scale tip. */
export function ProblemPrompt({
  floor,
  problem,
  revealed,
  scaleEq,
  jump,
}: {
  floor: Floor;
  problem: Problem;
  revealed: boolean;
  /** Watch: what is on the scale after the steps so far. */
  scaleEq?: Equation;
  /** Number-line problems: also draw the jumps (Watch), not only the start. */
  jump?: boolean;
}) {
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
    const on = scaleEq ?? q;
    const [l, r] = [format(on.left), format(on.right)];
    scale = <Scale left={l} right={r} x={problem.answer} box={box} draw={floor.mode === 'solve' && canDraw(l, r)} />;
  } else if (problem.line) {
    // A number line to count on. The range is fixed so it gives nothing away.
    const { start, by } = problem.line;
    scale = jump ? (
      <NumberLine start={start} by={Math.sign(by)} count={Math.abs(by)} from={-12} to={8} />
    ) : (
      <NumberLine start={start} from={-12} to={8} />
    );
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
      {formatEquation(problemEquation, { xValue: x })}
    </p>
  );
}

/** A small round Back button and one big Next button. */
/** A sentence with its numbers in bold and x marked like the x key, so the facts stand out. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\d+(?:[.,:]\d+)?|(?<![\p{L}\d])x(?![\p{L}\d]))/u);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 0 ? p : p === 'x' ? <b key={i} className="xMark">x</b> : <b key={i} className="num">{p}</b>))}
    </>
  );
}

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
      <button type="button" className="btn btn-ghost navBack" onClick={onPrev} disabled={!canGoBack}>
        <BackIcon size={18} />
        {t.ui.prev}
      </button>
      <button type="button" className="btn btn-primary navNext" onClick={onNext} disabled={nextDisabled}>
        {nextLabel}
        <span className="navArrow" aria-hidden>
          <BackIcon size={18} />
        </span>
      </button>
    </div>
  );
}
