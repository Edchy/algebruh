import { useEffect, useState } from 'react';
import { say } from '../lib/sound';
import { useStrings } from '../i18n';
import { FLOORS } from '../content/floors';
import { AskIcon, BackIcon } from '../components/Icons';
import { Cloud, Foot, Mage, Roof, Room } from '../components/Tower';
import css from './Welcome.module.css';

/** First launch only: three cards in the tower's own world, then straight into the first lesson. */
export function Welcome({ onStart }: { onStart: () => void }) {
  const t = useStrings();
  const cards = t.welcome.cards;
  // Dev only: ?card=2 opens on the third card.
  const [i, setI] = useState(() => (import.meta.env.DEV ? Math.min(cards.length - 1, Number(new URLSearchParams(location.search).get('card')) || 0) : 0));
  const last = i === cards.length - 1;
  // "Välkommen till Algebruh!" A browser stays silent until the first click, so try now and else on that click.
  useEffect(() => {
    let waiting = true;
    const onClick = () => waiting && ((waiting = false), void say('welcome'));
    void say('welcome').then((ok) => (ok ? (waiting = false) : document.addEventListener('pointerdown', onClick, { once: true })));
    return () => document.removeEventListener('pointerdown', onClick);
  }, []);
  return (
    <main className={css.screen}>
      <div className={css.column}>
        <p className={css.brand}>
          <svg viewBox="0 0 24 28" width="24" height="28" aria-hidden>
            <rect x="5" y="12" width="14" height="16" rx="1.5" fill="#4a4f66" />
            <path d="M9.5 28v-6a2.5 2.5 0 0 1 5 0v6z" fill="#ffb347" />
            <path d="M1.5 13.5L12 2l10.500 11.500z" fill="#3b2a5c" stroke="#1f1433" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          {t.ui.appName}
        </p>
        <Scene i={i} ask={t.ui.ask} />
        <div className={css.text} key={i}>
          {i === 0 && <h1 className={css.title}>{t.welcome.title}</h1>}
          <p className={i === 0 ? css.sub : css.lead}>{cards[i]}</p>
        </div>
        <div className={css.nav}>
          <button type="button" className={`btn btn-ghost ${css.back}`} onClick={() => setI(i - 1)} disabled={i === 0}>
            <BackIcon size={18} />
            <span>{t.ui.prev}</span>
          </button>
          <ol className={css.dots} aria-label={`${i + 1} / ${cards.length}`}>
            {cards.map((_, n) => (
              <li key={n} data-now={n === i ? '' : undefined} />
            ))}
          </ol>
          <button type="button" className={`btn btn-primary navNext ${css.next}`} key={last ? 'start' : 'next'} onClick={() => (last ? onStart() : setI(i + 1))}>
            {last ? t.welcome.start : t.ui.next}
            <span className="navArrow" aria-hidden>
              <BackIcon size={18} />
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}

/** One picture per card, all cut from the map: the tower, two rooms with the ladder, and the helper. */
function Scene({ i, ask }: { i: number; ask: string }) {
  return (
    <div className={css.scene} data-card={i} aria-hidden>
      <Cloud style={{ left: '7%', top: 54, scale: '0.6' }} />
      <Cloud style={{ right: '9%', top: 96, scale: '0.45' }} />
      <div className={css.world}>
        {i !== 1 && <Roof className={css.roof} />}
        <div className={css.rooms}>
          <Room floor={FLOORS[0]} state={i === 1 ? 'cleared' : 'open'} top={false} />
          <Room floor={FLOORS[1]} state={i === 1 ? 'current' : 'open'} top={false} />
          <Room floor={FLOORS[2]} state="open" top={i !== 1} />
        </div>
        <Foot className={css.foot} />
        {i === 0 && (
          <span className={css.greeter}>
            <Mage size={230} />
          </span>
        )}
      </div>
      {i === 2 && (
        <div className={css.helper}>
          <span className={css.helperCreature}>
            <Mage size={150} />
          </span>
          <span className={css.bubble}>
            <span className={css.askPill}>
              <AskIcon size={20} />
              {ask}
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
