import { useCallback, useEffect, useState } from 'react';
import { Effects } from './components/Effects';
import { resetRewards } from './lib/rewards';
import { LangContext, STRINGS } from './i18n';
import { useLang, useSpire } from './state/store';
import type { Action } from './state/floorLoop';
import { Spire } from './screens/Spire';
import { FloorScreen } from './screens/FloorScreen';
import { Transition } from './screens/Transition';
import { Welcome } from './screens/Welcome';
import { Collection } from './screens/Collection';
import { Parents } from './screens/Parents';
import { Bikes, BIKES_KEY } from './screens/Bikes';
import { FLOORS } from './content/floors';

const WELCOMED = 'algebra-spire/welcomed';
const TOPPED = 'algebra-spire/topped';
const REVIEWED = 'algebra-spire/reviewed';

export function App() {
  const [state, rawDispatch] = useSpire();
  const [lang, setLang] = useLang();
  const dispatch = useCallback((a: Action) => rawDispatch(a), [rawDispatch]);
  const [welcomed, setWelcomed] = useState(() => localStorage.getItem(WELCOMED) === '1');
  const [page, setPage] = useState<'collection' | 'parents' | 'bikes' | null>(null);
  // The top floor's card is won when its door is passed.
  const [topped, setTopped] = useState(() => localStorage.getItem(TOPPED) === '1');
  useEffect(() => {
    if (state.transition?.kind === 'top') {
      localStorage.setItem(TOPPED, '1');
      setTopped(true);
    }
  }, [state.transition]);
  const earned = topped ? FLOORS.length : state.progress.highestFloor;
  const fresh = state.progress.highestFloor === 0 && state.progress.history.length === 0 && !state.session;

  let screen: React.ReactNode;
  if (!welcomed && fresh) {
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
    screen = <Collection earned={earned} onClose={() => setPage(null)} />;
  } else if (page === 'parents') {
    screen = <Parents progress={state.progress} onClose={() => setPage(null)} />;
  } else if (page === 'bikes') {
    screen = <Bikes onClose={() => setPage(null)} />;
  } else if (state.transition) {
    screen = <Transition transition={state.transition} onDone={() => dispatch({ type: 'transitionDone' })} />;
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
          setTopped(false);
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
