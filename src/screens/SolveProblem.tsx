// Solve mode: the kid solves the equation on the scale, one move at a time.
// The engine checks every move; the scale stays level for every fair move.

import { useEffect, useRef, useState } from 'react';
import type { Floor } from '../content/types';
import type { Problem } from '../engine/generators';
import { type Equation, format, formatEquation } from '../engine/expr';
import type { Move } from '../engine/moves';
import { checkMove, isSolved, openBagChoices } from '../engine/solver';
import { hasBag } from '../engine/expr';
import { fromLin, toLin } from '../engine/linear';
import type { MistakeType } from '../engine/mistakes';
import type { Attempt } from '../state/floorLoop';
import { EquationText, Scale, canDraw } from '../components/Visuals';
import { MovePicker } from '../components/MovePicker';
import { useStrings } from '../i18n';
import { CheckLine } from './parts';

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
};

type Phase =
  | { kind: 'open' }
  | { kind: 'pick' }
  | { kind: 'applying'; applied: Equation }
  | { kind: 'notYet'; mistake: MistakeType }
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

export function SolveProblem({ floor, stage, problem, onAttempt, onNext, onAskWhy, onEquation, praise }: Props) {
  const t = useStrings();
  const ft = t.floors[floor.id];
  const [eq, setEq] = useState(problem.equation);
  const [moves, setMoves] = useState<Move[]>([]);
  const bagged = (q: Equation) => hasBag(q.left) || hasBag(q.right);
  const [phase, setPhase] = useState<Phase>(() => (bagged(problem.equation) ? { kind: 'open' } : { kind: 'pick' }));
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
      setPhase({ kind: 'notYet', mistake: r.mistake });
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
        setPhase({ kind: 'solved' });
      } else setPhase({ kind: 'pick' });
    }, reducedMotion() ? 300 : 1300);
  };

  const shown = phase.kind === 'applying' ? phase.applied : eq;
  // Small numbers are drawn as boxes and marbles, like in the lesson.
  const [l, r] = [format(shown.left), format(shown.right)];
  const draw = canDraw(format(eq.left), format(eq.right)) && (phase.kind !== 'applying' || canDrawAfter(shown));
  const mood = phase.kind === 'notYet' ? 'wobble' : phase.kind === 'applying' || phase.kind === 'solved' ? 'settle' : null;

  return (
    <section className="stage solve">
      <div className="solveEq" key={formatEquation(shown)}>
        <EquationText text={formatEquation(shown)} size={phase.kind === 'applying' ? 'mid' : 'big'} />
      </div>
      <div className="scaleWrap">
        <Scale key={`${moves.length}-${phase.kind}`} left={l} right={r} x={problem.answer} mood={mood} draw={draw} />
      </div>

      {tip && phase.kind === 'pick' && <p className="hintCard">{t.ui.tipWrongLayer}</p>}

      {phase.kind === 'pick' && <MovePicker key={pickerKey} equation={eq} onMove={play} />}

      {phase.kind === 'open' && (
        <div className="openBags">
          <p className="question">{t.ui.openBagsQ}</p>
          <div className="choiceList">
            {bagChoices.list.map((c) => (
              <button
                key={formatEquation(c)}
                type="button"
                className="btn btn-equation"
                onClick={() => {
                  if (c === bagChoices.right) {
                    setEq(c);
                    setPhase({ kind: 'pick' });
                  } else {
                    setMissed(true);
                    attempt(false, moves, 'forgotBag');
                    setPhase({ kind: 'notYet', mistake: 'forgotBag' });
                  }
                }}
              >
                <EquationText text={formatEquation(c)} size="mid" />
              </button>
            ))}
          </div>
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
                    setPhase(bagged(eq) ? { kind: 'open' } : { kind: 'pick' });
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
