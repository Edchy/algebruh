import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';
import { installTapSound } from './lib/sound';

installTapSound();

// Dev only: http://localhost:5179/?climb plays the whole tower by itself (see dev/climb.ts).
if (import.meta.env.DEV && new URLSearchParams(location.search).has('climb')) {
  for (const k of Object.keys(localStorage)) if (k.startsWith('algebra-spire/') && !k.endsWith('/lang')) localStorage.removeItem(k);
  localStorage.setItem('algebra-spire/welcomed', '1');
  void import('./dev/climb').then((m) => setTimeout(m.climb, 500));
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
