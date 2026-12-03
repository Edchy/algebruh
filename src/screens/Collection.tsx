import { FLOORS } from '../content/floors';
import { BackIcon } from '../components/Icons';
import { CreatureCard } from '../components/Creature';
import { fill, useStrings } from '../i18n';
import css from './Pages.module.css';

/** Every card won so far: one for each floor that has been finished. */
export function Collection({ earned, onClose }: { earned: number; onClose: () => void }) {
  const t = useStrings();
  return (
    <main className={css.page}>
      <header className={css.head}>
        <button type="button" className={css.back} onClick={onClose}>
          <BackIcon size={18} /> {t.ui.back}
        </button>
        <h1 className={css.title}>{t.cards.title}</h1>
        <p className={css.sub}>{fill(t.cards.count, { n: earned, total: FLOORS.length })}</p>
      </header>
      <ul className={css.grid}>
        {FLOORS.map((f) => (
          <li key={f.id}>
            <CreatureCard small id={f.id} number={fill(t.cards.number, { n: f.id + 1 })} locked={f.id >= earned} hint={fill(t.cards.locked, { n: f.id + 1 })} />
          </li>
        ))}
      </ul>
    </main>
  );
}
