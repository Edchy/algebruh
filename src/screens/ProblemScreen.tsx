import { useState } from 'react';
import type { Floor } from '../content/types';
import type { Problem } from '../engine/generators';
import { classifyAnswer, type MistakeType } from '../engine/mistakes';
import { type Equation, formatEquation } from '../engine/expr';
import type { Attempt } from '../state/floorLoop';
import { ExprPad } from '../components/ExprPad';
import { whichChoice } from '../engine/typed';
import { reward } from '../lib/rewards';
import { NumberPad } from '../components/NumberPad';
import { EquationText } from '../components/Visuals';
import { useStrings } from '../i18n';
import { CheckLine, ProblemPrompt, StepView } from './parts';
import { SolveProblem } from './SolveProblem';

type Props = {
  floor: Floor;
  stage: 'practice' | 'door' | 'warmup';
  problem: Problem;
  onAttempt: (a: Attempt) => void;
  onNext: () => void;
  /** Open the Ask sheet with "Why didn't it fit?" (not in the Door). */
  onAskWhy?: () => void;
  /** What to say after a right answer (varies, so it never feels canned). */
  praise?: string;
  onEquation?: (eq: Equation) => void;
  /** Solve mode: he checks the answer himself after solving. */
  check?: boolean;
};

type Feedback = { correct: true } | { correct: false; mistake: MistakeType };

export function ProblemScreen(props: Props) {
  // Equations from floor 6 up are solved on the scale, move by move.
  if (props.floor.mode === 'solve') return <SolveProblem {...props} />;
  return <AnswerProblem {...props} />;
}

function AnswerProblem({ floor, stage, problem, onAttempt, onNext, onAskWhy, praise }: Props) {
  const t = useStrings();
  const ft = t.floors[floor.id];
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const isDoor = stage === 'door';

  const submit = (given: number) => {
    const result = classifyAnswer(problem, given);
    reward(result.correct);
    setFeedback(result.correct ? { correct: true } : { correct: false, mistake: result.mistake });
    onAttempt({
      floorId: floor.id,
      stage,
      problemKey: problem.key,
      moves: [],
      answer: given,
      correct: result.correct,
      mistake: result.correct ? undefined : result.mistake,
      at: Date.now(),
    });
  };

  const tryAgain = () => {
    setFeedback(null);
    setInput('');
  };

  const question = (problem.story && t.storyQuestions[problem.story.key]) || ft.question || null;

  return (
    <section className="stage">
      <ProblemPrompt floor={floor} problem={problem} revealed={feedback !== null && (feedback.correct || isDoor)} />
      {question && <p className="question">{question}</p>}

      {feedback === null && (
        <div className="answerArea">
          {floor.mode === 'yesNo' && (
            <div className="choiceRow">
              <button type="button" className="btn btn-choice" onClick={() => submit(1)}>
                {t.ui.yes}
              </button>
              <button type="button" className="btn btn-choice" onClick={() => submit(0)}>
                {t.ui.no}
              </button>
            </div>
          )}
          {floor.mode === 'pick' && problem.choices && problem.expr && (
            // Type the shorter way to write it. Anything that is none of the known slips counts as a slip in the counting.
            <ExprPad
              answer={problem.choices[problem.answer]}
              onSubmit={(v) => {
                const i = whichChoice(v, problem.choices!);
                submit(i >= 0 ? i : problem.choices!.length + 7);
              }}
            />
          )}
          {floor.mode === 'pick' && problem.choices && !problem.expr && (
            <div className="choiceList">
              {problem.choices.map((c, i) => (
                <button key={c} type="button" className="btn btn-equation" onClick={() => submit(i)}>
                  <EquationText text={c} size="mid" />
                </button>
              ))}
            </div>
          )}
          {(floor.mode === 'answer' || (floor.mode === 'pick' && !problem.choices)) && (
            <NumberPad value={input} onChange={setInput} onSubmit={(v) => submit(Number(v))} negatives={floor.negatives} />
          )}
        </div>
      )}

      {feedback?.correct && (
        <div className="feedback feedbackGood" role="status">
          <p className="feedbackTitle">{praise ?? t.ui.correct}</p>
          {floor.mode === 'yesNo' ? (
            problem.steps.map((s, i) => <StepView key={i} step={s} />)
          ) : problem.choices ? (
            <EquationText text={formatEquation(problem.equation, { box: true })} size="mid" />
          ) : (
            <CheckLine problemEquation={problem.equation} x={problem.answer} />
          )}
          <button type="button" className="btn btn-primary btn-wide" onClick={onNext}>
            {t.ui.next}
          </button>
        </div>
      )}

      {feedback && !feedback.correct && (
        <div className="feedback feedbackSoft" role="status">
          <p className="body">{isDoor ? t.ui.doorWrong : ft.mistakes?.[feedback.mistake] ?? t.mistakes[feedback.mistake]}</p>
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
                <button type="button" className="btn btn-primary" onClick={tryAgain}>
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
