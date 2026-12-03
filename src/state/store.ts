import { useEffect, useReducer, useState } from 'react';
import { FLOORS, TOP_FLOOR, getFloor } from '../content/floors';
import { generate, seededRng, type Problem } from '../engine/generators';
import { makeReducer, initialState, type State } from './floorLoop';
import type { Lang } from '../i18n';

const KEY = 'algebra-spire/v2'; // v2: two new floors at the bottom
const LANG_KEY = 'algebra-spire/lang';

/** The fixed worked example of a floor (same every time). */
export function workedExample(floorId: number): Problem {
  return generate(getFloor(floorId).worked, seededRng(1));
}

/** Watch shows the problem first, then one step per tap. */
export const watchLength = (floorId: number) => getFloor(floorId).watch?.length ?? workedExample(floorId).steps.length + 1;

export const lessonFor = (floorId: number, replay: number) => {
  const f = getFloor(floorId);
  return replay % 2 === 1 && f.altLesson ? f.altLesson : f.lesson;
};

export const reducer = makeReducer({
  topFloor: TOP_FLOOR,
  cardCount: (id, replay) => lessonFor(id, replay).length,
  stepCount: watchLength,
});

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialState;
    const s = JSON.parse(raw) as State;
    // Content may have shrunk since the save.
    if (!s.progress || s.progress.currentFloor >= FLOORS.length) return initialState;
    return { ...s, transition: null, view: 'spire' };
  } catch {
    return initialState;
  }
}

export function useSpire() {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...state, transition: null }));
    } catch {
      // Private mode or full storage: progress just won't survive a reload.
    }
  }, [state]);
  return [state, dispatch] as const;
}

export function useLang() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'sv'));
  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);
  return [lang, setLang] as const;
}
