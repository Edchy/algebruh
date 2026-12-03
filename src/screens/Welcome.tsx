import { useState } from 'react';
import { useStrings } from '../i18n';
import { NavRow } from './parts';

/** First launch only: three calm cards, then straight into the first lesson. */
export function Welcome({ onStart }: { onStart: () => void }) {
  const t = useStrings();
  const [i, setI] = useState(0);
  const last = i === t.welcome.cards.length - 1;
  return (
    <main className="floor">
      <section className="stage lesson welcome" key={i}>
        <div className="welcomeArt" aria-hidden>
          <Art i={i} />
        </div>
        {i === 0 && <h1 className="welcomeTitle">{t.welcome.title}</h1>}
        <p className="body">{t.welcome.cards[i]}</p>
        <NavRow
          canGoBack={i > 0}
          onPrev={() => setI(i - 1)}
          onNext={() => (last ? onStart() : setI(i + 1))}
          nextLabel={last ? t.welcome.start : t.ui.next}
        />
      </section>
    </main>
  );
}

/** One simple drawing per card: the spire, steps going up, a speech bubble. */
function Art({ i }: { i: number }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <svg viewBox="-40 -40 80 80" width="88" height="88">
      {i === 0 && (
        <g {...line}>
          <path d="M-14 30 L-14 -8 L0 -28 L14 -8 L14 30 Z" />
          <path d="M-6 30 L-6 16 A6 6 0 0 1 6 16 L6 30" />
          <line x1="-14" y1="-8" x2="14" y2="-8" />
        </g>
      )}
      {i === 1 && (
        <g {...line}>
          <path d="M-28 26 L-12 26 L-12 10 L4 10 L4 -6 L20 -6 L20 -22" />
          <circle cx="20" cy="-26" r="3" fill="currentColor" />
        </g>
      )}
      {i === 2 && (
        <g {...line}>
          <path d="M-26 -20 H26 A4 4 0 0 1 30 -16 V12 A4 4 0 0 1 26 16 H-4 L-16 28 L-16 16 H-26 A4 4 0 0 1 -30 12 V-16 A4 4 0 0 1 -26 -20 Z" />
          <text x="0" y="8" textAnchor="middle" fill="currentColor" stroke="none" style={{ font: '800 28px var(--font)' }}>?</text>
        </g>
      )}
    </svg>
  );
}
