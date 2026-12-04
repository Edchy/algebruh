import { useEffect } from 'react';
import { useStrings } from '../i18n';
import css from './Splash.module.css';

/** The title screen, shown each time the app is opened: the key art with the name in it, and one button. */
export function Splash({ onDone }: { onDone: () => void }) {
  const t = useStrings();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && onDone();
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [onDone]);
  return (
    <main className={css.screen} onClick={onDone}>
      {/* the picture carries the name as artwork; this heading is for screen readers and if the picture is missing */}
      <h1 className={css.name}>{t.ui.appName}</h1>
      <img className={css.art} src="/art/splash.png" alt="" onError={(e) => (e.currentTarget.style.display = 'none')} />
      <button type="button" className={`btn btn-primary ${css.go}`} onClick={onDone}>
        {t.ui.start}
      </button>
    </main>
  );
}
