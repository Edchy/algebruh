import { useEffect, useState } from 'react';
import { CloseIcon, FlagIcon } from '../components/Icons';
import { BikePicture } from '../components/BikeRow';
import { ExprPad } from '../components/ExprPad';
import { NumberPad } from '../components/NumberPad';
import { type BikeStep, bikeScript, moreRiddles } from '../content/bikes';
import { sameExpr } from '../engine/typed';
import { fill, useStrings } from '../i18n';
import { celebrate, reward } from '../lib/rewards';
import { Hud } from '../components/Effects';
import { NavRow, Rich } from './parts';

export const BIKES_KEY = 'algebra-spire/bikes';

const saved = (): number => Math.max(0, Number(localStorage.getItem(BIKES_KEY)) || 0);

/**
 * The module "The bikes". It opens by itself when the door of BIKES_FLOOR is passed, and
 * from that floor on the map afterwards: one card at a time, from counting wheels to solving with x.
 */
export function Bikes({ onClose }: { onClose: () => void }) {
  const t = useStrings();
  const [script, setScript] = useState<BikeStep[]>(() => bikeScript());
  // Where the kid is, and how far they have come (earlier questions stay answered).
  const [i, setI] = useState(() => Math.min(saved(), script.length - 1));
  const [reached, setReached] = useState(i);
  const [input, setInput] = useState('');
  const [misses, setMisses] = useState(0);
  useEffect(() => localStorage.setItem(BIKES_KEY, String(reached)), [reached]);

  const step = script[i];
  const card = t.bikes.cards[step.key];
  const say = (s: string) => fill(s, step.params);
  const solved = !step.ask || i < reached;
  const last = i === script.length - 1;
  // Reaching the last card is the module's finish line.
  useEffect(() => {
    if (last) celebrate();
  }, [last]);

  const go = (to: number) => {
    setI(to);
    setInput('');
    setMisses(0);
  };
  const right = () => {
    reward(true);
    setReached(Math.max(reached, i + 1));
  };
  const miss = () => {
    reward(false);
    setMisses(misses + 1);
    setInput('');
  };
  const again = () => {
    // New riddles replace the last ones; everything before them stays.
    const start = script.findIndex((s) => s.key === 'p3a');
    setScript([...script.slice(0, start), ...moreRiddles(), script[script.length - 1]]);
    setReached(start);
    go(start);
  };

  const answer = step.ask ? ('num' in step.ask ? String(step.ask.num) : step.ask.expr) : '';
  return (
    <main className="floor">
      <header className="playTop">
        <button type="button" className="iconBtn" onClick={onClose} aria-label={t.ui.toMap}>
          <CloseIcon />
        </button>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round((i / (script.length - 1)) * 100)}>
          <span style={{ width: `${Math.max(i / (script.length - 1), 0.04) * 100}%` }} />
        </div>
        <span className="progressFlag" aria-hidden>
          <FlagIcon size={18} />
        </span>
        <Hud />
      </header>
      <p className="intro">{fill(t.bikes.chapterOf, { n: step.chapter + 1, total: t.bikes.chapters.length, title: t.bikes.chapters[step.chapter] })}</p>

      <section key={`${i}-${script.length}-${step.params?.w ?? ''}`} className={`stage lesson ${step.ask ? 'lessonQuiz' : ''}`}>
        <div className="visual">
          <BikePicture pic={step.pic} />
        </div>
        <p className="body">
          <Rich text={say(card.text)} />
        </p>
        {step.ask && (
          <div className="quiz">
            {!solved && 'num' in step.ask && (
              <div className="quizPad" data-answer={import.meta.env.DEV ? answer : undefined}>
                <NumberPad compact value={input} onChange={setInput} onSubmit={(v) => (Number(v) === Number(answer) ? right() : miss())} />
              </div>
            )}
            {!solved && 'expr' in step.ask && (
              <div className="quizPad">
                <ExprPad answer={answer} onSubmit={(v) => (sameExpr(v, answer) ? right() : miss())} />
              </div>
            )}
            {solved && <p className="quizTyped">{answer}</p>}
            <p className={`quizNote ${solved ? 'quizNoteGood' : misses ? 'quizNoteMiss' : ''}`} role="status" key={misses}>
              {solved ? say(card.praise ?? t.ui.praise[0]) : misses ? say(card.miss ?? t.ui.notQuite) : ' '}
            </p>
          </div>
        )}
        {last ? (
          <div className="navRow">
            <button type="button" className="btn btn-wide" data-bikes-end onClick={onClose}>
              {t.bikes.toMap}
            </button>
            <button type="button" className="btn btn-primary btn-wide" onClick={again}>
              {t.bikes.more}
            </button>
          </div>
        ) : (
          <NavRow
            canGoBack={i > 0}
            onPrev={() => go(i - 1)}
            onNext={() => {
              setReached(Math.max(reached, i + 1));
              go(i + 1);
            }}
            nextLabel={t.ui.next}
            nextDisabled={!solved}
          />
        )}
      </section>
    </main>
  );
}
