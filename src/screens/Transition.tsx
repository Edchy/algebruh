import { useEffect } from 'react';
import { play, playEpic } from '../lib/sound';
import type { Drop } from '../lib/collection';
import { celebrate } from '../lib/rewards';
import type { Transition as T } from '../state/floorLoop';
import { fill, useStrings } from '../i18n';
import css from './Transition.module.css';
import { CardBack, CreatureCard } from '../components/Creature';
import { FloorIcon } from '../components/FloorIcon';
import { FLOORS } from '../content/floors';

/** The full-screen moment between floors: the marker steps up or down. */
export function Transition({ transition, drop, onDone }: { transition: T; drop?: Drop | null; onDone: () => void }) {
  const t = useStrings();
  const ultimate = drop?.card.rarity === 'ultimate';
  // Climbing gets three quiet notes; a step down stays silent.
  useEffect(() => {
    if (ultimate) return playEpic();
    if (transition.kind === 'climb' || transition.kind === 'top') {
      play('climb');
      celebrate();
    }
  }, [transition.kind, ultimate]);
  let line: string;
  let next: number | null = null;
  let floors: [number, number] | null = null;
  let dir: 'up' | 'down' | 'none' = 'none';
  switch (transition.kind) {
    case 'climb':
      line = transition.won ? fill(t.transition.climb, { n: transition.from + 1 }) : t.transition.climbBack;
      next = transition.to;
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

  if (drop && ultimate) return <Ultimate drop={drop} onDone={onDone} />;

  return (
    <main className={css.screen} onClick={onDone} data-top={transition.kind === 'top' ? '' : undefined}>
      {drop && (
        <div className={css.won} data-rarity={drop.card.rarity}>
          {/* the card lands face down, turns over, and the light sweeps across it */}
          <div className={css.stage}>
            <span className={css.rays} aria-hidden />
            <div className={css.flip}>
              <div className={css.face}>
                <CreatureCard card={drop.card} rarityLabel={t.cards.rarity[drop.card.rarity]} trait={drop.card.trait[t.lang]} />
              </div>
              <div className={`${css.face} ${css.faceBack}`}>
                <CardBack />
              </div>
            </div>
          </div>
          <p className={css.wonLine}>
            {drop.count > 1 ? fill(t.cards.again, { name: drop.card.name, n: drop.count }) : fill(t.ui.newCard, { name: drop.card.name })}
          </p>
        </div>
      )}
      {floors && !drop && (
        <div className={css.mini} aria-hidden>
          <div className={css.miniFloor}>{floors[1]}</div>
          <div className={css.miniFloor}>{floors[0]}</div>
          <span className={`${css.marker} ${dir === 'up' ? css.up : css.down}`} />
        </div>
      )}
      <div className={`${css.words} ${drop ? css.late : ''}`}>
        <p className={css.line}>{line}</p>
        {next !== null && (
          // the floor ahead, as a sign in its own colour: number plate, picture and name
          <div className={css.next} data-section={FLOORS[next].section}>
            <svg viewBox="-20 -20 40 40" className={css.nextIcon} aria-hidden>
              <FloorIcon icon={FLOORS[next].icon} />
            </svg>
            <span className={css.nextText}>
              <span className={css.nextTitle}>
                {t.transition.climbNext}: {t.ui.floor.toLowerCase()} {next + 1}
              </span>
              <span className={css.nextLabel}>{t.floors[next].about}</span>
            </span>
          </div>
        )}
      </div>
      <button type="button" className={`btn btn-primary ${css.go} ${drop ? css.late : ''}`} onClick={onDone}>
        {t.ui.continue}
      </button>
    </main>
  );
}

const FLAMES = Array.from({ length: 22 }, (_, i) => i);

/** The secret card: the screen shakes, fire rises, a flash, and there it is. */
function Ultimate({ drop, onDone }: { drop: Drop; onDone: () => void }) {
  const t = useStrings();
  return (
    <main className={css.ultimate} data-top="">
      <div className={css.fire} aria-hidden>
        {FLAMES.map((i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              width: 60 + ((i * 53) % 90),
              animationDelay: `${((i * 0.137) % 1.6).toFixed(2)}s`,
              animationDuration: `${(1.3 + ((i * 0.29) % 1.2)).toFixed(2)}s`,
            }}
          />
        ))}
      </div>
      <span className={css.flash} aria-hidden />
      <div className={css.ultStage}>
        <span className={css.ring} aria-hidden />
        <span className={css.ring} aria-hidden />
        <span className={css.ring} aria-hidden />
        <span className={css.ultRays} aria-hidden />
        {/* the back spins faster and faster; under the flash it is swapped for the front */}
        <div className={css.ultBack}>
          <CardBack />
        </div>
        <div className={css.ultFront}>
          <CreatureCard card={drop.card} rarityLabel={t.cards.rarity.ultimate} trait={drop.card.trait[t.lang]} />
        </div>
      </div>
      <div className={css.ultWords}>
        <p className={css.ultTitle}>{t.cards.ultimateTitle}</p>
        <p className={css.ultLine}>{t.cards.ultimateLine}</p>
        <button type="button" className={`btn btn-primary ${css.go}`} onClick={onDone}>
          {t.ui.continue}
        </button>
      </div>
    </main>
  );
}
