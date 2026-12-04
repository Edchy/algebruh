import { describe, it, expect } from 'vitest';
import { makeReducer, initialState, type State, type Action, type Attempt } from './floorLoop';

const reducer = makeReducer({ topFloor: 8, cardCount: (_id, replay) => (replay % 2 ? 3 : 4), stepCount: () => 3 });
const run = (s: State, ...actions: Action[]) => actions.reduce(reducer, s);

const attempt = (correct: boolean): Attempt => ({
  floorId: 0, stage: 'practice', problemKey: 'k', moves: [], answer: 1, correct, at: 0,
});
const answer = (correct: boolean): Action[] => [{ type: 'answer', attempt: attempt(correct) }, { type: 'nextProblem' }];
const answers = (...cs: boolean[]) => cs.flatMap(answer);

function atStage(floor: number, stage: 'learn' | 'watch' | 'practice' | 'door' | 'warmup', extra: Partial<State['progress']> = {}): State {
  return {
    ...initialState,
    view: 'floor',
    progress: { ...initialState.progress, currentFloor: floor, highestFloor: floor, ...extra },
    session: { floorId: floor, stage, card: 0, step: 0, done: 0, correct: 0, streak: 0, firstTry: null, reviewing: false, replay: 0 },
  };
}

describe('going back to an earlier floor', () => {
  const reduce = makeReducer({ topFloor: 19, cardCount: () => 3, stepCount: () => 3 });
  const at = (currentFloor: number, highestFloor: number): State => ({ ...initialState, progress: { ...initialState.progress, currentFloor, highestFloor } });

  it('opens a cleared floor from its lesson and keeps the highest floor', () => {
    const s = reduce(at(5, 5), { type: 'goto', floor: 2 });
    expect(s.view).toBe('floor');
    expect(s.session?.floorId).toBe(2);
    expect(s.session?.stage).toBe('learn');
    expect(s.progress.currentFloor).toBe(2);
    expect(s.progress.highestFloor).toBe(5);
  });

  it('lets him jump back up to the highest floor he has reached', () => {
    const s = reduce(at(2, 5), { type: 'goto', floor: 5 });
    expect(s.progress.currentFloor).toBe(5);
  });

  it('refuses a floor he has not reached', () => {
    const before = at(2, 5);
    expect(reduce(before, { type: 'goto', floor: 6 })).toBe(before);
  });
});

describe('learn and watch', () => {
  it('enter starts a new floor at Learn', () => {
    const s = run(initialState, { type: 'enter' });
    expect(s.view).toBe('floor');
    expect(s.session?.stage).toBe('learn');
  });

  it('goes Learn → Watch → Practice', () => {
    let s = run(initialState, { type: 'enter' }, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'nextCard' });
    expect(s.session?.stage).toBe('learn');
    s = run(s, { type: 'nextCard' });
    expect(s.session?.stage).toBe('watch');
    s = run(s, { type: 'nextStep' }, { type: 'nextStep' }, { type: 'nextStep' });
    expect(s.session?.stage).toBe('practice');
  });

  it('can go back a card or a step, but not past the start', () => {
    let s = run(initialState, { type: 'enter' }, { type: 'prevCard' });
    expect(s.session?.card).toBe(0);
    s = run(s, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'prevCard' });
    expect(s.session?.card).toBe(1);
    s = run(atStage(2, 'watch'), { type: 'nextStep' }, { type: 'nextStep' }, { type: 'prevStep' });
    expect(s.session?.step).toBe(1);
    s = run(s, { type: 'prevStep' }, { type: 'prevStep' });
    expect(s.session?.step).toBe(0);
    expect(s.session?.stage).toBe('watch');
  });

  it('keeps the session when you leave and come back', () => {
    const s = run(initialState, { type: 'enter' }, { type: 'nextCard' }, { type: 'leave' }, { type: 'enter' });
    expect(s.session?.card).toBe(1);
  });
});

describe('practice', () => {
  it('ends after 5 problems', () => {
    const s = run(atStage(3, 'practice'), ...answers(true, false, true, false, true));
    expect(s.session?.stage).toBe('door');
  });

  it('ends early after 3 right in a row', () => {
    const s = run(atStage(3, 'practice'), ...answers(false, true, true, true));
    expect(s.session?.stage).toBe('door');
    expect(s.session?.done).toBe(0);
  });

  it('counts only the first try', () => {
    const retry: Action[] = [
      { type: 'answer', attempt: attempt(false) },
      { type: 'answer', attempt: attempt(true) },
      { type: 'nextProblem' },
    ];
    const s = run(atStage(3, 'practice'), ...answers(true, true), ...retry);
    expect(s.session?.stage).toBe('practice');
    expect(s.session?.streak).toBe(0);
  });

  it('does not move on before the problem is answered', () => {
    const s = run(atStage(3, 'practice'), { type: 'nextProblem' });
    expect(s.session?.done).toBe(0);
  });
});

describe('the door', () => {
  it('climbs one floor on 4 of 5', () => {
    const s = run(atStage(3, 'door'), ...answers(true, false, true, true, true));
    expect(s.progress.currentFloor).toBe(4);
    expect(s.progress.highestFloor).toBe(4);
    expect(s.session?.stage).toBe('learn');
    expect(s.transition).toEqual({ kind: 'climb', from: 3, to: 4, won: true });
  });

  it('climbs on 5 of 5', () => {
    const s = run(atStage(3, 'door'), ...answers(true, true, true, true, true));
    expect(s.progress.currentFloor).toBe(4);
  });

  it('drops exactly one floor on 3 of 5 into warm-up', () => {
    const s = run(atStage(3, 'door'), ...answers(true, true, true, false, false));
    expect(s.progress.currentFloor).toBe(2);
    expect(s.progress.mode).toBe('warmup');
    expect(s.progress.returnTo).toBe(3);
    expect(s.session?.stage).toBe('warmup');
    expect(s.transition).toEqual({ kind: 'drop', from: 3, to: 2 });
  });

  it('drops on 0 of 5 too, still only one floor', () => {
    const s = run(atStage(5, 'door'), ...answers(false, false, false, false, false));
    expect(s.progress.currentFloor).toBe(4);
  });

  it('allows one try per problem', () => {
    const s = run(
      atStage(3, 'door'),
      { type: 'answer', attempt: attempt(false) },
      { type: 'answer', attempt: attempt(true) },
      { type: 'nextProblem' },
    );
    expect(s.session?.correct).toBe(0);
    expect(s.progress.history.length).toBe(1);
  });

  it('has no "I don\'t get it" drop', () => {
    const s = run(atStage(3, 'door'), { type: 'drop' });
    expect(s.progress.currentFloor).toBe(3);
  });

  it('at the top floor, marks it cleared and goes home', () => {
    const s = run(atStage(8, 'door'), ...answers(true, true, true, true, true));
    expect(s.progress.currentFloor).toBe(8);
    expect(s.progress.highestFloor).toBe(9);
    expect(s.view).toBe('spire');
    expect(s.transition).toEqual({ kind: 'top', floor: 8 });
  });
});

describe('warm-up', () => {
  const dropped = () => run(atStage(5, 'door'), ...answers(false, false, false, false, false));

  it('3 of 3 climbs back to the floor dropped from, at Watch', () => {
    const s = run(dropped(), ...answers(true, true, true));
    expect(s.progress.currentFloor).toBe(5);
    expect(s.progress.mode).toBe('normal');
    expect(s.progress.returnTo).toBeUndefined();
    expect(s.session?.stage).toBe('watch');
    expect(s.transition).toEqual({ kind: 'climb', from: 4, to: 5 });
  });

  it('fewer than 3 stays on the floor in normal mode at Learn', () => {
    const s = run(dropped(), ...answers(true, false, true));
    expect(s.progress.currentFloor).toBe(4);
    expect(s.progress.mode).toBe('normal');
    expect(s.session?.stage).toBe('learn');
    expect(s.transition).toEqual({ kind: 'stay', floor: 4 });
  });

  it('cascades: failing the door after a failed warm-up drops again', () => {
    let s = run(dropped(), ...answers(false, false, false));
    s = run(s, { type: 'transitionDone' }, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'nextCard' });
    s = run(s, { type: 'nextStep' }, { type: 'nextStep' }, { type: 'nextStep' });
    s = run(s, ...answers(false, false, false, false, false)); // practice
    s = run(s, ...answers(false, false, false, false, false)); // door
    expect(s.progress.currentFloor).toBe(3);
    expect(s.progress.returnTo).toBe(4);
  });

  it('can show the lesson again during practice without losing progress', () => {
    let s = atStage(2, 'practice');
    s = run(s, ...answers(true, true), { type: 'showLessonAgain' });
    expect(s.session?.reviewing).toBe(true);
    s = run(s, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'nextCard' });
    expect(s.session?.reviewing).toBe(false);
    expect(s.session?.stage).toBe('practice');
    expect(s.session?.done).toBe(2);
    expect(s.session?.correct).toBe(2);
  });

  it('can show the lesson again, then go back to the warm-up problems', () => {
    let s = run(dropped(), ...answers(true), { type: 'showLessonAgain' });
    expect(s.session?.reviewing).toBe(true);
    s = run(s, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'nextCard' }, { type: 'nextCard' });
    expect(s.session?.reviewing).toBe(false);
    expect(s.session?.stage).toBe('warmup');
    expect(s.session?.done).toBe(1);
  });

  it('re-entering after leaving resumes the warm-up', () => {
    const s = run(dropped(), { type: 'leave' }, { type: 'enter' });
    expect(s.session?.stage).toBe('warmup');
  });
});

describe('"I don\'t get it"', () => {
  it('drops one floor from Learn, Watch or Practice', () => {
    for (const stage of ['learn', 'watch', 'practice'] as const) {
      const s = run(atStage(6, stage), { type: 'drop' });
      expect(s.progress.currentFloor).toBe(5);
      expect(s.progress.returnTo).toBe(6);
      expect(s.session?.stage).toBe('warmup');
    }
  });

  it('from a warm-up drops again and returns to the warm-up floor', () => {
    const s = run(atStage(6, 'warmup', { mode: 'warmup', returnTo: 7 }), { type: 'drop' });
    expect(s.progress.currentFloor).toBe(5);
    expect(s.progress.returnTo).toBe(6);
  });

  it('on floor 0 replays the floor with a different analogy set', () => {
    const s = run(atStage(0, 'practice'), { type: 'drop' });
    expect(s.progress.currentFloor).toBe(0);
    expect(s.session?.stage).toBe('learn');
    expect(s.session?.replay).toBe(1);
    expect(s.transition).toEqual({ kind: 'replay', floor: 0 });
  });

  it('floor 0 door fail also replays', () => {
    const s = run(atStage(0, 'door'), ...answers(false, false, false, false, false));
    expect(s.progress.currentFloor).toBe(0);
    expect(s.session?.replay).toBe(1);
  });
});

describe('history', () => {
  it('keeps the last 200 attempts', () => {
    let s = atStage(3, 'practice');
    for (let i = 0; i < 250; i++) s = run(s, { type: 'answer', attempt: { ...attempt(false), at: i } });
    expect(s.progress.history.length).toBe(200);
    expect(s.progress.history[0].at).toBe(50);
  });
});
