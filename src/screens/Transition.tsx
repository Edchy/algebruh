import { useEffect } from 'react';
import { play } from '../lib/sound';
import { celebrate } from '../lib/rewards';
import type { Transition as T } from '../state/floorLoop';
import { fill, useStrings } from '../i18n';
import css from './Transition.module.css';
import { CREATURE_NAMES, CreatureCard } from '../components/Creature';

/** The full-screen moment between floors: the marker steps up or down. */
export function Transition({ transition, onDone }: { transition: T; onDone: () => void }) {
  const t = useStrings();
  // Climbing gets three quiet notes; a step down stays silent.
  useEffect(() => {
    if (transition.kind === 'climb' || transition.kind === 'top') {
      play('climb');
      celebrate();
    }
  }, [transition.kind]);
  let line: string;
  let floors: [number, number] | null = null;
  let dir: 'up' | 'down' | 'none' = 'none';
  // Finishing a floor wins that floor's card.
  const won = transition.kind === 'climb' ? transition.from : transition.kind === 'top' ? transition.floor : null;

  switch (transition.kind) {
    case 'climb':
      line = fill(t.transition.climb, { n: transition.to + 1, title: t.floors[transition.to].title });
      floors = [transition.from, transition.to];
      dir = 'up';
      break;
    case 'drop':
      line = t.transition.drop;
      floors = [transition.to, transition.from];
      dir = 'down';
      break;
    case 'stay':
      line = t.transition.stay;
      break;
    case 'replay':
      line = t.transition.replay;
      break;
    case 'top':
      line = t.transition.top;
      break;
  }

  return (
    <main className={css.screen} onClick={onDone} data-top={transition.kind === 'top' ? '' : undefined}>
      {won !== null && (
        <div className={css.won}>
          <CreatureCard id={won} number={fill(t.cards.number, { n: won + 1 })} />
          <p className={css.wonLine}>{fill(t.ui.newCard, { name: CREATURE_NAMES[won] })}</p>
        </div>
      )}
      {floors && won === null && (
        <div className={css.mini} aria-hidden>
          <div className={css.miniFloor}>{floors[1]}</div>
          <div className={css.miniFloor}>{floors[0]}</div>
          <span className={`${css.marker} ${dir === 'up' ? css.up : css.down}`} />
        </div>
      )}
      <p className={css.line}>{line}</p>
      <button type="button" className="btn btn-primary" onClick={onDone}>
        {t.ui.continue}
      </button>
    </main>
  );
}
