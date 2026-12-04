import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';
import { installTapSound } from './lib/sound';
import { startSaveFile } from './lib/saveFile';
import { SCENE_NAMES, SceneArt } from './components/SceneArt';
import { Spire } from './screens/Spire';
import { AskSheet } from './components/AskSheet';
import type { ChatMessage } from './ai/client';
import { Transition } from './screens/Transition';
import { getCard, rollCard } from './content/cards';
import { LangContext, STRINGS } from './i18n';

function SceneSheet() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, padding: 40 }}>
      {SCENE_NAMES.map((n) => (
        <SceneArt key={n} name={n} />
      ))}
    </div>
  );
}

// The project's save file comes first: the app is drawn from what it holds.
await startSaveFile();
installTapSound();

// Dev only: http://localhost:5179/?climb plays the whole tower by itself (see dev/climb.ts).
if (import.meta.env.DEV && new URLSearchParams(location.search).has('climb')) {
  for (const k of Object.keys(localStorage)) if (k.startsWith('algebra-spire/') && !k.endsWith('/lang')) localStorage.removeItem(k);
  localStorage.setItem('algebra-spire/welcomed', '1');
  void import('./dev/climb').then((m) => setTimeout(m.climb, 500));
}

// Dev only: http://localhost:5179/?scenes shows every lesson line drawing on one page.
const scenes = import.meta.env.DEV && new URLSearchParams(location.search).has('scenes');

// Dev only: http://localhost:5179/?map=7 shows the tower map as it looks on floor 8, without touching saved progress.
const mapAt = import.meta.env.DEV ? new URLSearchParams(location.search).get('map') : null;
const nothing = () => {};

/** Dev only: the help sheet on its own. With ?ask=chat the mage answers a ready question (a canned line if the server is not there). */
function AskDemo({ chat }: { chat: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  return (
    <AskSheet
      context={{} as never}
      messages={messages}
      setMessages={setMessages}
      chips={[STRINGS.sv.ui.chipSimpler]}
      fallbacks={['Tänk på vågen. Det som står till vänster väger lika mycket som det som står till höger, så gör samma sak på båda sidor.']}
      actions={[{ label: STRINGS.sv.ui.showLessonAgain, onClick: nothing }]}
      autoAsk={chat ? STRINGS.sv.ui.chipHint : undefined}
      onClose={nothing}
    />
  );
}
const q = new URLSearchParams(location.search);
const preview =
  mapAt !== null ? (
    <LangContext.Provider value={STRINGS.sv}>
      <Spire progress={{ currentFloor: +mapAt, highestFloor: +mapAt, mode: 'normal', history: [] }} canResume={false} onEnter={nothing} onGoto={nothing} onToggleLang={nothing} onReset={nothing} onCollection={nothing} onParents={nothing} onBikes={nothing} />
    </LangContext.Provider>
  ) : new URLSearchParams(location.search).has('ask') && import.meta.env.DEV ? (
    // Dev only: ?ask shows the Ask sheet as it opens, before any question.
    <LangContext.Provider value={STRINGS.sv}>
      <AskDemo chat={new URLSearchParams(location.search).get('ask') === 'chat'} />
    </LangContext.Provider>
  ) : import.meta.env.DEV && new URLSearchParams(location.search).has('won') ? (
    // Dev only: ?won=3 shows a card dropping after floor 4; add &card=30 to pick the card (30 is the secret one).
    <LangContext.Provider value={STRINGS.sv}>
      <Transition
        transition={{ kind: 'climb', from: +q.get('won')!, to: +q.get('won')! + 1, won: true }}
        drop={{ card: (q.has('card') && getCard(+q.get('card')!)) || rollCard(+q.get('won')!, {}), count: +(q.get('count') ?? 1) }}
        onDone={nothing}
      />
    </LangContext.Provider>
  ) : scenes ? (
    <SceneSheet />
  ) : null;

createRoot(document.getElementById('root')!).render(preview ?? (
  <StrictMode>
    <App />
  </StrictMode>
));
