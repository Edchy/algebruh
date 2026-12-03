import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';
import { installTapSound } from './lib/sound';
import { SCENE_NAMES, SceneArt } from './components/SceneArt';

function SceneSheet() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, padding: 40 }}>
      {SCENE_NAMES.map((n) => (
        <SceneArt key={n} name={n} />
      ))}
    </div>
  );
}

installTapSound();

// Dev only: http://localhost:5179/?climb plays the whole tower by itself (see dev/climb.ts).
if (import.meta.env.DEV && new URLSearchParams(location.search).has('climb')) {
  for (const k of Object.keys(localStorage)) if (k.startsWith('algebra-spire/') && !k.endsWith('/lang')) localStorage.removeItem(k);
  localStorage.setItem('algebra-spire/welcomed', '1');
  void import('./dev/climb').then((m) => setTimeout(m.climb, 500));
}

// Dev only: http://localhost:5179/?scenes shows every lesson line drawing on one page.
const scenes = import.meta.env.DEV && new URLSearchParams(location.search).has('scenes');

createRoot(document.getElementById('root')!).render(scenes ? <SceneSheet /> : (
  <StrictMode>
    <App />
  </StrictMode>
));
