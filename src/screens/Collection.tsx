import { BackIcon } from '../components/Icons';
import { CardBack, CreatureCard } from '../components/Creature';
import { CARDS, RARITIES, ULTIMATE } from '../content/cards';
import { useOwned } from '../lib/collection';
import { fill, useStrings } from '../i18n';
import css from './Pages.module.css';

/** The cards he has found, by how rare they are. Cards not found yet lie face down: no names, no hints. */
export function Collection({ onClose }: { onClose: () => void }) {
  const t = useStrings();
  const owned = useOwned();
  const found = CARDS.filter((c) => owned[c.id]).length;
  return (
    <main className={css.page}>
      <header className={css.head}>
        <button type="button" className={css.back} onClick={onClose}>
          <BackIcon size={18} /> {t.ui.back}
        </button>
        <h1 className={css.title}>{t.cards.title}</h1>
        <p className={css.sub}>
          {fill(t.cards.count, { n: found, total: CARDS.length })} · {t.cards.hint}
        </p>
      </header>
      {owned[ULTIMATE.id] ? (
        <section className={css.tier} data-rarity="ultimate">
          <h2 className={css.tierHead}>{t.cards.ultimateTitle}</h2>
          <ul className={css.grid}>
            <li>
              <CreatureCard small card={ULTIMATE} rarityLabel={t.cards.rarity.ultimate} count={owned[ULTIMATE.id]} />
            </li>
          </ul>
        </section>
      ) : null}
      {[...RARITIES].reverse().map((r) => {
        const all = CARDS.filter((c) => c.rarity === r);
        const have = all.filter((c) => owned[c.id]);
        return (
          <section key={r} className={css.tier} data-rarity={r}>
            <h2 className={css.tierHead}>
              {t.cards.rarity[r]}
              <span>
                {have.length}/{all.length}
              </span>
            </h2>
            <ul className={css.grid}>
              {have.map((c) => (
                <li key={c.id}>
                  <CreatureCard small card={c} rarityLabel={t.cards.rarity[r]} count={owned[c.id]} />
                </li>
              ))}
              {all.slice(have.length).map((c) => (
                <li key={c.id}>
                  <CardBack small rarity={r} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
