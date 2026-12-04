import { useCallback, useEffect, useRef, useState } from 'react';
import { type Drop, dropCard, resetCollection } from './lib/collection';
import type { Transition as T } from './state/floorLoop';
import { Effects } from './components/Effects';
import { resetRewards } from './lib/rewards';
import { LangContext, STRINGS } from './i18n';
import { useLang, useSpire } from './state/store';
import type { Action } from './state/floorLoop';
import { Spire } from './screens/Spire';
import { FloorScreen } from './screens/FloorScreen';
import { Transition } from './screens/Transition';
import { Welcome } from './screens/Welcome';
import { Splash } from './screens/Splash';
import { Collection } from './screens/Collection';
import { Parents } from './screens/Parents';
import { Bikes, BIKES_KEY } from './screens/Bikes';
import { BIKES_FLOOR } from './content/bikes';

const WELCOMED = 'algebra-spire/welcomed';
const TOPPED = 'algebra-spire/topped';
const REVIEWED = 'algebra-spire/reviewed';

export function App() {
  const [state, rawDispatch] = useSpire();
  const [lang, setLang] = useLang();
  const dispatch = useCallback((a: Action) => rawDispatch(a), [rawDispatch]);
  const [welcomed, setWelcomed] = useState(() => localStorage.getItem(WELCOMED) === '1');
  const [page, setPage] = useState<'collection' | 'parents' | 'bikes' | null>(null);
  // Passing a door drops one card, rolled once when the moment between floors begins.
  const [drop, setDrop] = useState<{ at: T; drop: Drop } | null>(null);
  const rolled = useRef<T | null>(null);
  useEffect(() => {
    const tr = state.transition;
    if (!tr || rolled.current === tr) return;
    if ((tr.kind === 'climb' && tr.won) || tr.kind === 'top') {
      rolled.current = tr;
      if (tr.kind === 'top') localStorage.setItem(TOPPED, '1');
      setDrop({ at: tr, drop: dropCard(tr.kind === 'top' ? tr.floor : tr.from) });
    }
  }, [state.transition]);
  const fresh = state.progress.highestFloor === 0 && state.progress.history.length === 0 && !state.session;

  // The title screen comes first every time the app is opened.
  const [splash, setSplash] = useState(() => !(import.meta.env.DEV && new URLSearchParams(location.search).has('card'))); // ?card=N previews a welcome card directly

  let screen: React.ReactNode;
  if (splash) {
    screen = <Splash onDone={() => setSplash(false)} />;
  } else if (!welcomed && fresh) {
    screen = (
      <Welcome
        onStart={() => {
          localStorage.setItem(WELCOMED, '1');
          setWelcomed(true);
          dispatch({ type: 'enter' });
        }}
      />
    );
  } else if (page === 'collection') {
    screen = <Collection onClose={() => setPage(null)} />;
  } else if (page === 'parents') {
    screen = <Parents progress={state.progress} onClose={() => setPage(null)} />;
  } else if (page === 'bikes') {
    screen = (
      <Bikes
        onClose={() => {
          setPage(null);
          // Its last button says "to the tower", also when it opened straight after a door.
          dispatch({ type: 'leave' });
        }}
      />
    );
  } else if (state.transition) {
    const tr = state.transition;
    const wins = (tr.kind === 'climb' && tr.won) || tr.kind === 'top';
    // One frame passes before the card is rolled; show nothing rather than the moment without it.
    screen = wins && drop?.at !== tr ? null : (
      <Transition
        transition={tr}
        drop={drop?.at === tr ? drop.drop : null}
        onDone={() => {
          // The bikes come right after their floor's door, the first time it is passed.
          if (tr.kind === 'climb' && tr.won && tr.from === BIKES_FLOOR && !Number(localStorage.getItem(BIKES_KEY))) setPage('bikes');
          dispatch({ type: 'transitionDone' });
        }}
      />
    );
  } else if (state.view === 'floor' && state.session) {
    screen = (
      <FloorScreen session={state.session} lastKey={state.lastKey} lastAttempt={state.progress.history.at(-1)} history={state.progress.history} dispatch={dispatch} />
    );
  } else {
    screen = (
      <Spire
        progress={state.progress}
        canResume={
          !!state.session &&
          state.session.floorId === state.progress.currentFloor &&
          (state.session.stage !== 'learn' || state.session.card > 0)
        }
        onEnter={() => dispatch({ type: 'enter' })}
        onGoto={(floor) => dispatch({ type: 'goto', floor })}
        onToggleLang={() => setLang(lang === 'sv' ? 'en' : 'sv')}
        onCollection={() => setPage('collection')}
        onParents={() => setPage('parents')}
        onBikes={() => setPage('bikes')}
        onReset={() => {
          localStorage.removeItem(WELCOMED);
          localStorage.removeItem(TOPPED);
          localStorage.removeItem(REVIEWED);
          localStorage.removeItem(BIKES_KEY);
          resetRewards();
          resetCollection();
          setWelcomed(false);
          dispatch({ type: 'reset' });
        }}
      />
    );
  }

  return (
    <LangContext.Provider value={STRINGS[lang]}>
      {screen}
      <Effects />
    </LangContext.Provider>
  );
}
