import { useState } from 'react';
import type { LessonCard } from '../content/types';
import { ExprPad } from '../components/ExprPad';
import { sameExpr, isExprChoice } from '../engine/typed';
import { play } from '../lib/sound';
import { NumberPad } from '../components/NumberPad';
import { VisualView } from '../components/Visuals';
import { useStrings } from '../i18n';
import { NavRow } from './parts';

type Props = {
  card: LessonCard;
  text: string;
  bubbles?: string[];
  /** Quiz cards: the answers to tap (text from floors[id].choices[i]). */
  choices?: string[];
  /** Why the right answer is right, and a nudge after a miss. */
  praise?: string;
  miss?: string;
  canGoBack: boolean;
  nextLabel?: string;
  onNext: () => void;
  onPrev: () => void;
};

/** One picture, one or two short sentences, Next. Used by Learn and picture-card Watch. */
export function Lesson({ card, text, bubbles, choices, praise, miss, canGoBack, nextLabel, onNext, onPrev }: Props) {
  const t = useStrings();
  const [tried, setTried] = useState<number[]>([]);
  const [input, setInput] = useState('');
  const [typedRight, setTypedRight] = useState<string | null>(null);
  const [typedMisses, setTypedMisses] = useState(0);
  const quiz = card.quiz && choices ? card.quiz : null;
  // When every answer is a number, the kid types it instead of picking from a list.
  const numbers = quiz && choices ? choices.map(numberOf) : null;
  const typing = numbers !== null && numbers.every((n) => n !== null);
  const want = typing && quiz ? numbers![quiz.answer]! : 0;
  // Expressions and moves ("4x + 2", "− 4") are typed too, on a pad with x and math signs.
  const exprTyping = !typing && !!quiz && !!choices && choices.every(isExprChoice);
  const solved = !quiz || (typing || exprTyping ? typedRight !== null : tried.includes(quiz.answer));
  const missed = quiz && !solved && (typing || exprTyping ? typedMisses > 0 : tried.length > 0);
  const submitTyped = (v: string) => {
    play(Number(v) === want ? 'right' : 'miss');
    if (Number(v) === want) setTypedRight(v);
    else {
      setTypedMisses(typedMisses + 1);
      setInput('');
    }
  };
  return (
    <section className={`stage lesson ${quiz ? 'lessonQuiz' : ''}`}>
      <div className="visual">
        <VisualView v={card.visual} bubbles={bubbles} />
      </div>
      <p className="body">{text}</p>
      {quiz && choices && (
        <div className="quiz">
          {typing && !solved && (
            <div className="quizPad" data-answer={import.meta.env.DEV ? want : undefined}>
              <NumberPad compact value={input} onChange={setInput} onSubmit={submitTyped} negatives={numbers!.some((n) => n! < 0)} />
            </div>
          )}
          {exprTyping && !solved && (
            <div className="quizPad">
              <ExprPad answer={choices[quiz.answer]} onSubmit={(v) => {
                  const ok = sameExpr(v, choices[quiz.answer]);
                  play(ok ? 'right' : 'miss');
                  if (ok) setTypedRight(v);
                  else setTypedMisses(typedMisses + 1);
                }} />
            </div>
          )}
          {(typing || exprTyping) && solved && <p className="quizTyped">{choices[quiz.answer]}</p>}
          {!typing && !exprTyping && <div className={`quizChoices ${choices.some((c) => c.length > 12) ? 'quizChoicesLong' : ''}`}>
            {order(choices.length, text).map((i) => {
              const c = choices[i];
              const state = tried.includes(i) ? (i === quiz.answer ? 'quizRight' : 'quizMiss') : '';
              return (
                <button
                  key={c}
                  type="button"
                  className={`btn quizChoice ${state}`}
                  disabled={solved || tried.includes(i)}
                  onClick={() => {
                    play(i === quiz.answer ? 'right' : 'miss');
                    setTried([...tried, i]);
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>}
          <p className={`quizNote ${solved ? 'quizNoteGood' : missed ? 'quizNoteMiss' : ''}`} role="status" key={tried.length + typedMisses}>
            {solved ? (praise ?? t.ui.praise[0]) : missed ? (miss ?? t.ui.notQuite) : '\u00a0'}
          </p>
        </div>
      )}
      <NavRow canGoBack={canGoBack} onPrev={onPrev} onNext={onNext} nextLabel={nextLabel ?? t.ui.next} nextDisabled={!solved} />
    </section>
  );
}

/** "4", "5 kulor", "−1 kr": a whole number, maybe with a unit word. Anything else is not typed. */
function numberOf(choice: string): number | null {
  const m = /^([−-]?)(\d+)( [^\d\s]+)?$/.exec(choice.trim());
  return m ? (m[1] ? -1 : 1) * Number(m[2]) : null;
}

/** The choices in a fixed but mixed order, so the right one is not always first. */
function order(n: number, seed: string): number[] {
  const turn = [...seed].reduce((a, ch) => a + ch.charCodeAt(0), 0) % n;
  return Array.from({ length: n }, (_, i) => (i + turn) % n);
}
