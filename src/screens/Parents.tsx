import type { MistakeType } from '../engine/mistakes';
import { BackIcon } from '../components/Icons';
import { HISTORY_MAX, type Progress } from '../state/floorLoop';
import { fill, useStrings } from '../i18n';
import css from './Pages.module.css';

/** For the grown-up: which floors took work, and which slips keep coming back. */
export function Parents({ progress, onClose }: { progress: Progress; onClose: () => void }) {
  const t = useStrings();
  const rows = new Map<number, { answers: number; right: number; slips: Map<MistakeType, number> }>();
  for (const a of progress.history) {
    const r = rows.get(a.floorId) ?? { answers: 0, right: 0, slips: new Map() };
    r.answers++;
    if (a.correct) r.right++;
    else if (a.mistake) r.slips.set(a.mistake, (r.slips.get(a.mistake) ?? 0) + 1);
    rows.set(a.floorId, r);
  }
  const ids = [...rows.keys()].sort((a, b) => a - b);

  return (
    <main className={css.page}>
      <header className={css.head}>
        <button type="button" className={css.back} onClick={onClose}>
          <BackIcon size={18} /> {t.ui.back}
        </button>
        <h1 className={css.title}>{t.parent.title}</h1>
        <p className={css.sub}>{fill(t.parent.note, { n: HISTORY_MAX })}</p>
      </header>
      {ids.length === 0 ? (
        <p className={css.sub}>{t.parent.none}</p>
      ) : (
        <div className={css.tableWrap}>
          <table className={css.table}>
            <thead>
              <tr>
                <th>{t.parent.floor}</th>
                <th className={css.num}>{t.parent.answers}</th>
                <th className={css.num}>{t.parent.right}</th>
                <th>{t.parent.tricky}</th>
              </tr>
            </thead>
            <tbody>
              {ids.map((id) => {
                const r = rows.get(id)!;
                const top = [...r.slips.entries()].sort((a, b) => b[1] - a[1])[0];
                return (
                  <tr key={id}>
                    <td>
                      <strong>{id + 1}</strong> {t.floors[id].title}
                      {id === progress.currentFloor && <span className={css.here}>{t.parent.here}</span>}
                    </td>
                    <td className={css.num}>{r.answers}</td>
                    <td className={css.num}>
                      {r.right} <span className={css.soft}>({Math.round((r.right / r.answers) * 100)} %)</span>
                    </td>
                    <td>{top ? `${t.mistakeNames[top[0]]} (${top[1]})` : '–'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
