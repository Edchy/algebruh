// Solve mode: the kid solves the equation on the scale, one move at a time.
// The engine checks every move; the scale stays level for every fair move.

import { useEffect, useRef, useState } from 'react';
import type { Floor } from '../content/types';
import type { Problem } from '../engine/generators';
import { type Equation, evaluate, format, formatEquation, hasX, parseEquation } from '../engine/expr';
import type { Move } from '../engine/moves';
import { checkMove, isSolved, openBagChoices } from '../engine/solver';
import { hasBag } from '../engine/expr';
import { fromLin, rEq, toLin } from '../engine/linear';
import type { MistakeType } from '../engine/mistakes';
import type { Attempt } from '../state/floorLoop';
import { EquationText, Scale, canDraw } from '../components/Visuals';
import { ExprPad } from '../components/ExprPad';
import { NumberPad } from '../components/NumberPad';
import { sameEquation } from '../engine/typed';
import { reward } from '../lib/rewards';
import { MovePicker } from '../components/MovePicker';
import { fill, useStrings } from '../i18n';
import { CheckLine, Rich } from './parts';

type Props = {
  floor: Floor;
  stage: 'practice' | 'door' | 'warmup';
  problem: Problem;
  onAttempt: (a: Attempt) => void;
  onNext: () => void;
  onAskWhy?: () => void;
  /** What to say after a right answer (varies, so it never feels canned). */
  praise?: string;
  /** Tells the Ask sheet where the kid is now (after their moves). */
  onEquation?: (eq: Equation) => void;
  /** After solving, the kid checks the answer himself by putting it back into the problem. */
  check?: boolean;
};

type Phase =
  // a story problem: he writes the equation himself before solving it
  | { kind: 'write' }
  | { kind: 'open' }
  | { kind: 'pick' }
  | { kind: 'applying'; applied: Equation }
  | { kind: 'notYet'; mistake: MistakeType }
  // x stands alone: he puts the number back into the problem and works out the side
  | { kind: 'check' }
  | { kind: 'solved' };

/** While a move is shown, draw what is left in the pans if that is still drawable. */
function canDrawAfter(q: Equation): boolean {
  try {
    const tidy = (e: Equation['left']) => format(fromLin(toLin(e)));
    return canDraw(tidy(q.left), tidy(q.right));
  } catch {
    return false;
  }
}

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Does what he typed say the same as the story's equation? Either pan may come first, and 3x + 6 counts for 3(x + 2). */
function tellsTheStory(typed: string, want: Equation): boolean {
  try {
    const q = parseEquation(typed);
    const same = (a: Equation['left'], b: Equation['left']) => {
      const A = toLin(a), B = toLin(b);
      return rEq(A.a, B.a) && rEq(A.b, B.b);
    };
    return (same(q.left, want.left) && same(q.right, want.right)) || (same(q.left, want.right) && same(q.right, want.left));
  } catch {
    return false;
  }
}

export function SolveProblem({ floor, stage, problem, onAttempt, onNext, onAskWhy, onEquation, praise, check }: Props) {
  const t = useStrings();
  const ft = t.floors[floor.id];
  const [eq, setEq] = useState(problem.equation);
  const [moves, setMoves] = useState<Move[]>([]);
  const bagged = (q: Equation) => hasBag(q.left) || hasBag(q.right);
  const start = (q: Equation): Phase => (bagged(q) ? { kind: 'open' } : { kind: 'pick' });
  const [phase, setPhase] = useState<Phase>(() => (problem.write ? { kind: 'write' } : start(problem.equation)));
  // The story's equation is hidden until he has written it.
  const [written, setWritten] = useState(!problem.write);
  const [checkInput, setCheckInput] = useState('');
  const [checkMissed, setCheckMissed] = useState(false);
  // The ways to empty the bags, in an order that stays put for this problem.
  const [bagChoices] = useState(() => {
    const { right, wrong } = openBagChoices(problem.equation);
    const all = [right, ...wrong];
    const turn = problem.key.length % all.length;
    return { list: [...all.slice(turn), ...all.slice(0, turn)], right };
  });
  const [tip, setTip] = useState(false);
  const [missed, setMissed] = useState(false);
  const [pickerKey, setPickerKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isDoor = stage === 'door';

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => onEquation?.(eq), [eq, onEquation]);

  const attempt = (correct: boolean, mvs: Move[], mistake?: MistakeType) =>
    onAttempt({
      floorId: floor.id,
      stage,
      problemKey: problem.key,
      moves: mvs,
      answer: correct ? problem.answer : null,
      correct,
      mistake,
      at: Date.now(),
    });

  const play = (m: Move) => {
    const r = checkMove(eq, m);
    if (!r.ok) {
      setMissed(true);
      attempt(false, [...moves, m], r.mistake);
      (reward(false), setPhase({ kind: 'notYet', mistake: r.mistake }));
      return;
    }
    const all = [...moves, m];
    setMoves(all);
    setTip(r.tip === 'wrongLayer');
    // Show the move on both pans, then tidy up.
    setPhase({ kind: 'applying', applied: r.applied });
    timer.current = setTimeout(() => {
      setEq(r.next);
      setPickerKey((k) => k + 1);
      if (isSolved(r.next)) {
        attempt(!missed, all);
        (reward(true), setPhase(check && !isDoor ? { kind: 'check' } : { kind: 'solved' }));
      } else setPhase({ kind: 'pick' });
    }, reducedMotion() ? 300 : 1300);
  };

  const shown = phase.kind === 'applying' ? phase.applied : eq;
  // Small numbers are drawn as boxes and marbles, like in the lesson.
  const [l, r] = [format(shown.left), format(shown.right)];
  const draw = canDraw(format(eq.left), format(eq.right)) && (phase.kind !== 'applying' || canDrawAfter(shown));
  const mood = phase.kind === 'notYet' ? 'wobble' : phase.kind === 'applying' || phase.kind === 'solved' ? 'settle' : null;

  // The check: the side of the problem that holds x, with his answer in place of x.
  const q0 = problem.equation;
  const checkSide = hasX(q0.left) ? q0.left : q0.right;
  const checkValue = evaluate(checkSide, problem.answer);

  return (
    <section className="stage solve">
      {problem.story && (
        <p className="story">
          <Rich text={fill(t.stories[problem.story.key] ?? '', problem.story.params)} />
        </p>
      )}
      {written && (
        <>
          <div className="solveEq" key={formatEquation(shown)}>
            <EquationText text={formatEquation(shown)} size={phase.kind === 'applying' ? 'mid' : 'big'} />
          </div>
          <div className="scaleWrap">
            <Scale key={`${moves.length}-${phase.kind}`} left={l} right={r} x={problem.answer} mood={mood} draw={draw} />
          </div>
        </>
      )}

      {phase.kind === 'write' && (
        <div className="openBags">
          <p className="question">{t.ui.writeEq}</p>
          <ExprPad
            equation
            brackets={bagged(problem.equation)}
            answer={formatEquation(problem.equation)}
            onSubmit={(v) => {
              if (tellsTheStory(v, problem.equation)) {
                // He may have emptied the bags already while writing: then they stay emptied.
                const q = bagged(problem.equation) && !v.includes('(') ? bagChoices.right : problem.equation;
                reward(true);
                setWritten(true);
                setEq(q);
                setPhase(start(q));
              } else {
                setMissed(true);
                attempt(false, moves, 'storyEquation');
                (reward(false), setPhase({ kind: 'notYet', mistake: 'storyEquation' }));
              }
            }}
          />
        </div>
      )}

      {phase.kind === 'check' && (
        <div className="openBags">
          <p className="question">
            <Rich text={fill(t.ui.checkQ, { x: String(problem.answer).replace('-', '−'), side: format(checkSide) })} />
          </p>
          <div data-check={import.meta.env.DEV ? checkValue : undefined}>
            <NumberPad
              compact
              value={checkInput}
              onChange={setCheckInput}
              negatives={checkValue < 0 || floor.negatives}
              onSubmit={(v) => {
                if (Number(v) === checkValue) setPhase({ kind: 'solved' });
                else {
                  setCheckMissed(true);
                  setCheckInput('');
                }
              }}
            />
          </div>
          {checkMissed && (
            <p className="quizNote quizNoteMiss" role="status">
              {fill(t.ui.checkMiss, { expr: format(checkSide, { xValue: problem.answer }) })}
            </p>
          )}
        </div>
      )}

      {tip && phase.kind === 'pick' && <p className="hintCard">{t.ui.tipWrongLayer}</p>}

      {phase.kind === 'pick' && <MovePicker key={pickerKey} equation={eq} onMove={play} />}

      {phase.kind === 'open' && (
        <div className="openBags">
          <p className="question">{t.ui.openBagsQ}</p>
          <ExprPad
            equation
            answer={formatEquation(bagChoices.right)}
            onSubmit={(v) => {
              if (sameEquation(v, bagChoices.right, format)) {
                setEq(bagChoices.right);
                setPhase({ kind: 'pick' });
              } else {
                setMissed(true);
                attempt(false, moves, 'forgotBag');
                (reward(false), setPhase({ kind: 'notYet', mistake: 'forgotBag' }));
              }
            }}
          />
        </div>
      )}

      {phase.kind === 'solved' && (
        <div className="feedback feedbackGood" role="status">
          <p className="feedbackTitle">
            {praise ? `${praise} ` : ''}
            {t.ui.xAlone}
          </p>
          <CheckLine problemEquation={problem.equation} x={problem.answer} />
          <button type="button" className="btn btn-primary btn-wide" onClick={onNext}>
            {t.ui.next}
          </button>
        </div>
      )}

      {phase.kind === 'notYet' && (
        <div className="feedback feedbackSoft" role="status">
          <p className="body">{isDoor ? t.ui.doorWrong : ft.mistakes?.[phase.mistake] ?? t.mistakes[phase.mistake]}</p>
          <div className="actions">
            {isDoor ? (
              <button type="button" className="btn btn-primary btn-wide" onClick={onNext}>
                {t.ui.next}
              </button>
            ) : (
              <>
                {onAskWhy && (
                  <button type="button" className="btn btn-quiet" onClick={onAskWhy}>
                    {t.ui.why}
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setPickerKey((k) => k + 1);
                    setPhase(written ? start(eq) : { kind: 'write' });
                  }}
                >
                  {t.ui.tryAgain}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
