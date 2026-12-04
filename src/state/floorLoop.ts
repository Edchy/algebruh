// The floor loop as a pure reducer:
//   Learn → Watch → Practice → Door → (Climb | Drop)
//   Warmup → (ReturnUp | StayNormal)
// No randomness and no browser in here, so every rule is unit tested.

import type { MistakeType } from '../engine/mistakes';
import type { Move } from '../engine/moves';

export const PRACTICE_MAX = 5;
export const PRACTICE_STREAK = 3;
export const DOOR_SIZE = 5;
export const DOOR_PASS = 4;
export const WARMUP_SIZE = 3;
export const HISTORY_MAX = 200;

export type Stage = 'learn' | 'watch' | 'practice' | 'door' | 'warmup';

export type Attempt = {
  floorId: number;
  stage: 'practice' | 'door' | 'warmup';
  problemKey: string;
  moves: Move[];
  answer: number | null;
  correct: boolean;
  mistake?: MistakeType;
  at: number;
};

export type Progress = {
  currentFloor: number;
  highestFloor: number;
  mode: 'normal' | 'warmup';
  returnTo?: number;
  history: Attempt[];
};

export type Session = {
  floorId: number;
  stage: Stage;
  card: number;
  step: number;
  /** Problems finished in the current stage. */
  done: number;
  /** Problems right on the first try in the current stage. */
  correct: number;
  streak: number;
  /** Result of the first answer to the current problem (null = not answered yet). */
  firstTry: boolean | null;
  /** Practice or warm-up: looking at the lesson cards again. */
  reviewing: boolean;
  /** Floor 0 only: how many times it has been replayed with a new analogy. */
  replay: number;
};

export type Transition =
  | { kind: 'climb'; from: number; to: number; /** The door was passed: a card drops. */ won?: true }
  | { kind: 'drop'; from: number; to: number }
  | { kind: 'stay'; floor: number }
  | { kind: 'replay'; floor: number }
  | { kind: 'top'; floor: number };

export type State = {
  view: 'spire' | 'floor';
  progress: Progress;
  session: Session | null;
  transition: Transition | null;
  /** Key of the last problem shown, so the next one is always different. */
  lastKey?: string;
};

export type Action =
  | { type: 'enter' }
  | { type: 'goto'; floor: number }
  | { type: 'leave' }
  | { type: 'nextCard' }
  | { type: 'prevCard' }
  | { type: 'nextStep' }
  | { type: 'prevStep' }
  | { type: 'shown'; key: string }
  | { type: 'answer'; attempt: Attempt }
  | { type: 'nextProblem' }
  | { type: 'drop' }
  | { type: 'showLessonAgain' }
  | { type: 'transitionDone' }
  | { type: 'reset' };

/** What the reducer needs to know about the content. */
export type Spire = {
  topFloor: number;
  cardCount: (floorId: number, replay: number) => number;
  stepCount: (floorId: number) => number;
};

export const initialState: State = {
  view: 'spire',
  progress: { currentFloor: 0, highestFloor: 0, mode: 'normal', history: [] },
  session: null,
  transition: null,
};

export function newSession(floorId: number, stage: Stage, replay = 0): Session {
  return { floorId, stage, card: 0, step: 0, done: 0, correct: 0, streak: 0, firstTry: null, reviewing: false, replay };
}

const toStage = (s: Session, stage: Stage): Session => ({
  ...s, stage, card: 0, step: 0, done: 0, correct: 0, streak: 0, firstTry: null, reviewing: false,
});

export function makeReducer(spire: Spire) {
  function climb(state: State, from: number): State {
    const to = from + 1;
    if (to > spire.topFloor) {
      return {
        ...state,
        progress: { ...state.progress, highestFloor: Math.max(state.progress.highestFloor, to), mode: 'normal', returnTo: undefined },
        session: null,
        view: 'spire',
        transition: { kind: 'top', floor: from },
      };
    }
    return {
      ...state,
      progress: {
        ...state.progress,
        currentFloor: to,
        highestFloor: Math.max(state.progress.highestFloor, to),
        mode: 'normal',
        returnTo: undefined,
      },
      session: newSession(to, 'learn'),
      transition: { kind: 'climb', from, to, won: true },
    };
  }

  function drop(state: State): State {
    const from = state.progress.currentFloor;
    if (from === 0) {
      const replay = (state.session?.replay ?? 0) + 1;
      return {
        ...state,
        progress: { ...state.progress, mode: 'normal', returnTo: undefined },
        session: newSession(0, 'learn', replay),
        transition: { kind: 'replay', floor: 0 },
      };
    }
    const to = from - 1;
    return {
      ...state,
      progress: { ...state.progress, currentFloor: to, mode: 'warmup', returnTo: from },
      session: newSession(to, 'warmup'),
      transition: { kind: 'drop', from, to },
    };
  }

  return function reducer(state: State, action: Action): State {
    const s = state.session;

    switch (action.type) {
      case 'enter': {
        const p = state.progress;
        const session =
          s && s.floorId === p.currentFloor
            ? s
            : newSession(p.currentFloor, p.mode === 'warmup' ? 'warmup' : 'learn');
        return { ...state, view: 'floor', session };
      }

      // Back to a floor he has already reached, to play it again from the lesson.
      case 'goto': {
        const to = action.floor;
        if (!Number.isInteger(to) || to < 0 || to > state.progress.highestFloor || to > spire.topFloor) return state;
        if (to === state.progress.currentFloor) return { ...state, view: 'floor', session: s && s.floorId === to ? s : newSession(to, 'learn') };
        return {
          ...state,
          view: 'floor',
          progress: { ...state.progress, currentFloor: to, mode: 'normal', returnTo: undefined },
          session: newSession(to, 'learn'),
        };
      }

      case 'leave':
        return { ...state, view: 'spire' };

      case 'reset':
        return initialState;

      case 'transitionDone':
        return { ...state, transition: null };

      case 'shown':
        return { ...state, lastKey: action.key };

      case 'nextCard': {
        if (!s || (s.stage !== 'learn' && !s.reviewing)) return state;
        const card = s.card + 1;
        if (card < spire.cardCount(s.floorId, s.replay)) return { ...state, session: { ...s, card } };
        if (s.reviewing) return { ...state, session: { ...s, reviewing: false, card: 0 } };
        return { ...state, session: toStage(s, 'watch') };
      }

      case 'prevCard':
        if (!s || (s.stage !== 'learn' && !s.reviewing) || s.card === 0) return state;
        return { ...state, session: { ...s, card: s.card - 1 } };

      case 'prevStep':
        if (!s || s.stage !== 'watch' || s.step === 0) return state;
        return { ...state, session: { ...s, step: s.step - 1 } };

      case 'nextStep': {
        if (!s || s.stage !== 'watch') return state;
        const step = s.step + 1;
        if (step < spire.stepCount(s.floorId)) return { ...state, session: { ...s, step } };
        return { ...state, session: toStage(s, 'practice') };
      }

      case 'showLessonAgain':
        if (!s || (s.stage !== 'warmup' && s.stage !== 'practice')) return state;
        return { ...state, session: { ...s, reviewing: true, card: 0 } };

      case 'answer': {
        if (!s || (s.stage !== 'practice' && s.stage !== 'door' && s.stage !== 'warmup')) return state;
        // The Door gets one try per problem.
        if (s.stage === 'door' && s.firstTry !== null) return state;
        const history = [...state.progress.history, action.attempt].slice(-HISTORY_MAX);
        return {
          ...state,
          progress: { ...state.progress, history },
          session: { ...s, firstTry: s.firstTry ?? action.attempt.correct },
        };
      }

      case 'nextProblem': {
        if (!s || s.firstTry === null) return state;
        const right = s.firstTry;
        const done = s.done + 1;
        const correct = s.correct + (right ? 1 : 0);
        const streak = right ? s.streak + 1 : 0;
        const next: Session = { ...s, done, correct, streak, firstTry: null };

        if (s.stage === 'practice') {
          if (done >= PRACTICE_MAX || streak >= PRACTICE_STREAK) return { ...state, session: toStage(s, 'door') };
          return { ...state, session: next };
        }

        if (s.stage === 'door') {
          if (done < DOOR_SIZE) return { ...state, session: next };
          return correct >= DOOR_PASS ? climb(state, s.floorId) : drop(state);
        }

        if (s.stage === 'warmup') {
          if (done < WARMUP_SIZE) return { ...state, session: next };
          const returnTo = state.progress.returnTo;
          if (correct === WARMUP_SIZE && returnTo !== undefined) {
            return {
              ...state,
              progress: { ...state.progress, currentFloor: returnTo, mode: 'normal', returnTo: undefined },
              session: newSession(returnTo, 'watch'),
              transition: { kind: 'climb', from: s.floorId, to: returnTo },
            };
          }
          return {
            ...state,
            progress: { ...state.progress, mode: 'normal', returnTo: undefined },
            session: newSession(s.floorId, 'learn'),
            transition: { kind: 'stay', floor: s.floorId },
          };
        }
        return state;
      }

      case 'drop':
        if (!s || s.stage === 'door') return state;
        return drop(state);
    }
  };
}
