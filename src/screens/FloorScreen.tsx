import { useEffect, useRef, useState } from 'react';
import { Hud } from '../components/Effects';
import { CloseIcon, FlagIcon } from '../components/Icons';
import { FLOORS, getFloor } from '../content/floors';
import type { Floor } from '../content/types';
import { generate, type GeneratorConfig, type Problem } from '../engine/generators';
import { type Equation, formatEquation } from '../engine/expr';
import { DOOR_SIZE, PRACTICE_MAX, WARMUP_SIZE, type Action, type Attempt, type Session } from '../state/floorLoop';
import { lessonFor, watchLength, workedExample } from '../state/store';
import { fill, useStrings } from '../i18n';
import { buildContext, stepText } from '../ai/context';
import type { ChatMessage } from '../ai/client';
import { AskSheet } from '../components/AskSheet';
import { MageFace } from '../components/MageFace';
import { Lesson } from './Lesson';
import { Watch } from './Watch';
import { ProblemScreen } from './ProblemScreen';

type Props = {
  session: Session;
  lastKey?: string;
  lastAttempt?: Attempt;
  history: Attempt[];
  dispatch: (a: Action) => void;
};

/**
 * How hard the next problem is. Practice steps up with every right answer in a row and
 * starts over after a miss; the door starts in the middle and ends at the top; a warm-up stays gentle.
 */
function levelOf(floor: Floor, stage: Session['stage'], done: number, streak: number): GeneratorConfig {
  const level = stage === 'door' ? [0, 1, 1, 2, 2][done] ?? 2 : stage === 'warmup' ? (done < 2 ? 0 : 1) : Math.min(2, streak);
  return level === 0 ? floor.generator : floor.harder[level - 1];
}

/** A fresh problem whenever the stage or problem number changes, never the same as the last one. */
function useProblem(session: Session, lastKey: string | undefined, dispatch: (a: Action) => void): Problem | null {
  const floor = getFloor(session.floorId);
  const slot = `${session.floorId}/${session.stage}/${session.done}`;
  const [state, setState] = useState<{ slot: string; problem: Problem } | null>(null);
  const lastKeyRef = useRef(lastKey);
  lastKeyRef.current = lastKey;
  const isProblemStage = session.stage === 'practice' || session.stage === 'door' || session.stage === 'warmup';

  useEffect(() => {
    if (!isProblemStage || state?.slot === slot) return;
    const problem = generate(levelOf(floor, session.stage, session.done, session.streak), Math.random, lastKeyRef.current);
    setState({ slot, problem });
    dispatch({ type: 'shown', key: problem.key });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slot, isProblemStage, state?.slot, floor, dispatch]);

  return isProblemStage && state?.slot === slot ? state.problem : null;
}

const REVIEWED = 'algebra-spire/reviewed';

/**
 * Every third floor starts with two problems from earlier floors, so old
 * skills come back. The floor with the most misses goes first.
 */
function reviewPlan(floorId: number, history: Attempt[]): number[] {
  if (floorId < 4 || floorId % 3 !== 1) return [];
  if (Number(localStorage.getItem(REVIEWED) ?? -1) >= floorId) return [];
  const misses = new Map<number, number>();
  for (const a of history) if (!a.correct && a.floorId >= 2 && a.floorId < floorId) misses.set(a.floorId, (misses.get(a.floorId) ?? 0) + 1);
  const hardest = [...misses.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  const picks = [hardest, floorId - 3, floorId - 2, floorId - 1].filter((id): id is number => id !== undefined && id >= 2);
  return [...new Set(picks)].slice(0, 2);
}

export function FloorScreen({ session, lastKey, lastAttempt, history, dispatch }: Props) {
  const t = useStrings();
  const floor = getFloor(session.floorId);
  const ft = t.floors[floor.id];
  const problem = useProblem(session, lastKey, dispatch);
  const [ask, setAsk] = useState<{ autoAsk?: string } | null>(null);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [solving, setSolving] = useState<Equation | null>(null);
  const reviewing = session.reviewing;
  const [review, setReview] = useState(() => {
    const floors = reviewPlan(session.floorId, history);
    return { floors, i: 0, problems: floors.map((id) => generate(getFloor(id).harder[0], Math.random)) };
  });
  const inReview = review.i < review.floors.length && session.stage === 'learn' && session.card === 0 && !reviewing && session.replay === 0;
  const inLesson = session.stage === 'learn' || reviewing;

  // A new screen starts a new conversation.
  const screenKey = `${floor.id}/${session.stage}/${session.card}/${session.step}/${session.done}/${reviewing}`;
  useEffect(() => setChat([]), [screenKey]);

  // ---------- what is on screen ----------
  const cards = lessonFor(floor.id, session.replay);
  const cardTexts = session.replay % 2 === 1 && ft.altCards ? ft.altCards : ft.cards;
  const worked = workedExample(floor.id);

  let progress = 0;
  let body: React.ReactNode = null;
  let cardText: string | undefined;
  let contextProblem: Problem | null = null;

  if (inReview) {
    const rf = getFloor(review.floors[review.i]);
    progress = review.i / review.floors.length;
    body = (
      <ProblemScreen
        key={`review-${review.i}`}
        praise={t.ui.praise[review.i % t.ui.praise.length]}
        floor={rf}
        stage="practice"
        problem={review.problems[review.i]}
        onAttempt={() => {}}
        onNext={() => {
          if (review.i + 1 >= review.floors.length) localStorage.setItem(REVIEWED, String(session.floorId));
          setReview({ ...review, i: review.i + 1 });
        }}
      />
    );
  } else if (inLesson) {
    progress = (session.card + 1) / cards.length;
    cardText = cardTexts[session.card];
    const isLast = session.card === cards.length - 1;
    body = (
      <Lesson
        key={`${session.replay}-${session.card}`}
        card={cards[session.card]}
        text={cardText}
        bubbles={ft.bubbles}
        choices={session.replay % 2 === 1 ? undefined : ft.choices?.[session.card]}
        praise={ft.praise?.[session.card]}
        miss={ft.miss?.[session.card]}
        canGoBack={session.card > 0}
        nextLabel={isLast && reviewing ? t.ui.backToProblems : undefined}
        onNext={() => dispatch({ type: 'nextCard' })}
        onPrev={() => dispatch({ type: 'prevCard' })}
      />
    );
  } else if (session.stage === 'watch') {
    progress = (session.step + 1) / watchLength(floor.id);
    if (floor.watch && ft.watchCards) cardText = ft.watchCards[session.step];
    else {
      contextProblem = worked;
      const s = worked.steps[session.step - 1];
      cardText = s ? stepText(s, t, worked.box) : undefined;
    }
    body = <Watch floor={floor} worked={worked} step={session.step} onNext={() => dispatch({ type: 'nextStep' })} onPrev={() => dispatch({ type: 'prevStep' })} />;
  } else if (problem) {
    const stage = session.stage as 'practice' | 'door' | 'warmup';
    const total = stage === 'door' ? DOOR_SIZE : stage === 'warmup' ? WARMUP_SIZE : PRACTICE_MAX;
    progress = session.done / total;
    contextProblem = problem;
    // A right answer on the first try that extends a run of 2+ gets a streak cheer.
    const run = session.firstTry === true ? session.streak + 1 : 0;
    const praise = stage !== 'door' && run >= 3 ? fill(t.ui.streak, { n: run }) : t.ui.praise[(session.done + floor.id) % t.ui.praise.length];
    body = (
      <ProblemScreen
        praise={praise}
        key={problem.key + session.done}
        floor={floor}
        stage={stage}
        problem={problem}
        onAttempt={(attempt) => dispatch({ type: 'answer', attempt })}
        onNext={() => dispatch({ type: 'nextProblem' })}
        onAskWhy={stage === 'door' ? undefined : () => setAsk({ autoAsk: t.ui.chipWhyNot })}
        onEquation={setSolving}
        // Every third practice problem, starting with the first, he checks his own answer.
        check={stage === 'practice' && session.done % 3 === 0}
      />
    );
  }

  // ---------- the Ask sheet ----------
  const canAsk = session.stage !== 'door' && !inReview;
  const isProblem = !inLesson && (session.stage === 'practice' || session.stage === 'warmup');
  const missed = isProblem && problem && lastAttempt?.problemKey === problem.key && !lastAttempt.correct;
  const chips = isProblem
    ? missed
      ? [t.ui.chipWhyNot, t.ui.chipHint]
      : [t.ui.chipHint, t.ui.chipSimpler]
    : [t.ui.chipSimpler];
  const fallbacks = isProblem ? ft.hints : [ft.idea, ...ft.hints];
  const actions: { label: string; onClick: () => void }[] = [];
  const close = () => setAsk(null);
  if (isProblem) actions.push({ label: t.ui.showLessonAgain, onClick: () => (close(), dispatch({ type: 'showLessonAgain' })) });
  if (floor.id > 0 && !reviewing) actions.push({ label: t.ui.warmDown, onClick: () => (close(), dispatch({ type: 'drop' })) });

  const reviewIntro = inReview ? fill(t.ui.reviewIntro, { n: review.floors[review.i] + 1, title: t.floors[review.floors[review.i]].about }) : null;
  const intro = reviewIntro ?? (session.done === 0 && !reviewing && (session.stage === 'door' || session.stage === 'warmup') ? t.stageIntro[session.stage] : null);

  return (
    <main className="floor">
      <header className="playTop">
        <button type="button" className="iconBtn" onClick={() => dispatch({ type: 'leave' })} aria-label={t.ui.toMap}>
          <CloseIcon />
        </button>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <span style={{ width: `${Math.max(progress, 0.04) * 100}%` }} />
        </div>
        <span className="progressFlag" aria-hidden>
          <FlagIcon size={18} />
        </span>
        <Hud />
        {canAsk ? (
          <button type="button" className="askBtn" onClick={() => setAsk({})}>
            <MageFace size={32} />
            {t.ui.ask}
          </button>
        ) : (
          <span />
        )}
      </header>

      <ol className="rail" aria-hidden>
        {FLOORS.map((f) => (
          <li key={f.id} data-state={f.id < session.floorId ? 'done' : f.id === session.floorId ? 'now' : 'ahead'}>
            {f.id === session.floorId ? f.id + 1 : null}
          </li>
        ))}
      </ol>

      {intro && <p className="intro">{intro}</p>}
      {body}

      {ask && canAsk && (
        <AskSheet
          context={buildContext({
            floor,
            t,
            stage: reviewing ? 'learn' : session.stage,
            cardText,
            problem: contextProblem,
            lastAttempt,
            current: floor.mode === 'solve' && contextProblem === problem && solving ? formatEquation(solving) : undefined,
          })}
          messages={chat}
          setMessages={setChat}
          chips={chips}
          fallbacks={fallbacks}
          actions={actions}
          autoAsk={ask.autoAsk}
          onClose={close}
        />
      )}
    </main>
  );
}
