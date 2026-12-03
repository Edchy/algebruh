import type { Transition as T } from '../state/floorLoop';
import { fill, useStrings } from '../i18n';
import css from './Transition.module.css';

/** The full-screen moment between floors: the marker steps up or down. */
export function Transition({ transition, onDone }: { transition: T; onDone: () => void }) {
  const t = useStrings();
  let line: string;
  let floors: [number, number] | null = null;
  let dir: 'up' | 'down' | 'none' = 'none';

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
    <main className={css.screen} onClick={onDone}>
      {floors && (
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
