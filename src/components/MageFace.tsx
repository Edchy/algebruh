import css from './MageFace.module.css';

export type MageMood = 'idle' | 'talk' | 'think';

/**
 * The mage's portrait: the one who answers in the help sheet. A small dark window into the
 * tower world, with hard pixels. The pictures are in public/art (mage-idle, mage-talk, mage-think).
 */
export function MageFace({ mood = 'idle', size = 48 }: { mood?: MageMood; size?: number }) {
  return (
    <span className={css.face} style={{ width: size, height: size }} aria-hidden>
      {/* all three stay loaded, so a change of mood never flashes */}
      {(['idle', 'talk', 'think'] as const).map((m) => (
        <img key={m} src={`/art/mage-${m}.png`} alt="" draggable={false} style={{ opacity: m === mood ? 1 : 0 }} />
      ))}
    </span>
  );
}
