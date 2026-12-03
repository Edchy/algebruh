import { useState } from 'react';
import type { LessonCard } from '../content/types';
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
  const quiz = card.quiz && choices ? card.quiz : null;
  const solved = !quiz || tried.includes(quiz.answer);
  const missed = quiz && !solved && tried.length > 0;
  return (
    <section className={`stage lesson ${quiz ? 'lessonQuiz' : ''}`}>
      <div className="visual">
        <VisualView v={card.visual} bubbles={bubbles} />
      </div>
      <p className="body">{text}</p>
      {quiz && choices && (
        <div className="quiz">
          <div className={`quizChoices ${choices.some((c) => c.length > 12) ? 'quizChoicesLong' : ''}`}>
            {order(choices.length, text).map((i) => {
              const c = choices[i];
              const state = tried.includes(i) ? (i === quiz.answer ? 'quizRight' : 'quizMiss') : '';
              return (
                <button
                  key={c}
                  type="button"
                  className={`btn quizChoice ${state}`}
                  disabled={solved || tried.includes(i)}
                  onClick={() => setTried([...tried, i])}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <p className={`quizNote ${solved ? 'quizNoteGood' : missed ? 'quizNoteMiss' : ''}`} role="status" key={tried.length}>
            {solved ? (praise ?? t.ui.praise[0]) : missed ? (miss ?? t.ui.notQuite) : '\u00a0'}
          </p>
        </div>
      )}
      <NavRow canGoBack={canGoBack} onPrev={onPrev} onNext={onNext} nextLabel={nextLabel ?? t.ui.next} nextDisabled={!solved} />
    </section>
  );
}

/** The choices in a fixed but mixed order, so the right one is not always first. */
function order(n: number, seed: string): number[] {
  const turn = [...seed].reduce((a, ch) => a + ch.charCodeAt(0), 0) % n;
  return Array.from({ length: n }, (_, i) => (i + turn) % n);
}
