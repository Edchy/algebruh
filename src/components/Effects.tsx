import { useEffect, useState } from 'react';
import { type Fx, onFx, useRewards } from '../lib/rewards';
import { FlameIcon, StarIcon } from './Icons';
import css from './Effects.module.css';

const COLORS = ['var(--good)', 'var(--gold)', 'var(--blue)', 'var(--accent)'];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

type Burst = { id: number; x: number; y: number };

/** Sparks on a right answer and confetti when a floor is cleared. Mounted once. */
export function Effects() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [confetti, setConfetti] = useState(0);
  useEffect(
    () =>
      onFx((fx: Fx) => {
        if (calm()) return;
        if (fx.kind === 'confetti') {
          setConfetti((n) => n + 1);
          return;
        }
        const id = Date.now() + Math.random();
        setBursts((b) => [...b, { id, x: fx.x, y: fx.y }]);
        setTimeout(() => setBursts((b) => b.filter((p) => p.id !== id)), 800);
      }),
    [],
  );
  useEffect(() => {
    if (!confetti) return;
    const t = setTimeout(() => setConfetti(0), 3200);
    return () => clearTimeout(t);
  }, [confetti]);

  return (
    <div className={css.layer} aria-hidden>
      {bursts.map((b) => (
        <div key={b.id} className={css.burst} style={{ left: b.x, top: b.y }}>
          {Array.from({ length: 14 }, (_, i) => {
            const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
            const far = 46 + (i % 3) * 18;
            return (
              <i
                key={i}
                style={{
                  background: COLORS[i % COLORS.length],
                  ['--dx' as string]: `${Math.cos(angle) * far}px`,
                  ['--dy' as string]: `${Math.sin(angle) * far}px`,
                }}
              />
            );
          })}
        </div>
      ))}
      {confetti > 0 && (
        <div key={confetti} className={css.confetti}>
          {Array.from({ length: 110 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                background: COLORS[i % COLORS.length],
                width: 7 + (i % 4) * 2,
                height: 10 + (i % 3) * 4,
                animationDelay: `${(i % 20) * 45}ms`,
                animationDuration: `${1900 + (i % 7) * 160}ms`,
                ['--sway' as string]: `${((i % 9) - 4) * 22}px`,
                ['--spin' as string]: `${(i % 2 ? 1 : -1) * (360 + (i % 5) * 120)}deg`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Points and the run of right answers, in the top bar. */
export function Hud() {
  const { xp, streak, gain, tick } = useRewards();
  return (
    <div className={css.hud}>
      <span className={`${css.chip} ${streak >= 3 ? css.hot : ''}`} title="i rad" key={`s${streak}`}>
        <FlameIcon size={18} />
        {streak}
      </span>
      <span className={`${css.chip} ${css.xp}`}>
        <StarIcon size={18} />
        <b key={tick}>{xp}</b>
        {gain > 0 && (
          <em key={`g${tick}`} className={css.gain}>
            +{gain}
          </em>
        )}
      </span>
    </div>
  );
}
