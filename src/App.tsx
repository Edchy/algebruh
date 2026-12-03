import { useCallback, useState } from 'react';
import { LangContext, STRINGS } from './i18n';
import { useLang, useSpire } from './state/store';
import type { Action } from './state/floorLoop';
import { Spire } from './screens/Spire';
import { FloorScreen } from './screens/FloorScreen';
import { Transition } from './screens/Transition';
import { Welcome } from './screens/Welcome';

const WELCOMED = 'algebra-spire/welcomed';

export function App() {
  const [state, rawDispatch] = useSpire();
  const [lang, setLang] = useLang();
  const dispatch = useCallback((a: Action) => rawDispatch(a), [rawDispatch]);
  const [welcomed, setWelcomed] = useState(() => localStorage.getItem(WELCOMED) === '1');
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
  } else if (state.transition) {
    screen = <Transition transition={state.transition} onDone={() => dispatch({ type: 'transitionDone' })} />;
  } else if (state.view === 'floor' && state.session) {
    screen = (
      <FloorScreen session={state.session} lastKey={state.lastKey} lastAttempt={state.progress.history.at(-1)} dispatch={dispatch} />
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
        onReset={() => {
          localStorage.removeItem(WELCOMED);
          setWelcomed(false);
          dispatch({ type: 'reset' });
        }}
      />
    );
  }

  return <LangContext.Provider value={STRINGS[lang]}>{screen}</LangContext.Provider>;
}
