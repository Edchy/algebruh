import type { BikePic } from '../content/bikes';
import { fill, useStrings } from '../i18n';
import { EquationText } from './Visuals';
import css from './BikeRow.module.css';

/** One bike seen from the side, drawn so every wheel is easy to count. */
function Bike({ wheels, mark }: { wheels: 2 | 3; mark?: boolean }) {
  const xs = wheels === 2 ? [16, 56] : [16, 50, 84];
  const width = wheels === 2 ? 72 : 100;
  const front = xs[xs.length - 1];
  return (
    <svg viewBox={`0 0 ${width} 64`} width={width * 1.25} height={80} className={css.bike} aria-hidden>
      {/* frame, seat and handlebar */}
      <path d={`M16 46 L30 22 L${front - 8} 22 L${front} 46 M30 22 L26 14 M20 14 L32 14 M${front - 8} 22 L${front - 10} 10 L${front - 2} 10`} className={css.frame} />
      {wheels === 3 && <path d="M30 22 L50 46" className={css.frame} />}
      {xs.map((x, i) => (
        <circle key={x} cx={x} cy={46} r={13} className={`${css.wheel} ${mark && wheels === 3 && i === 1 ? css.extra : ''}`} />
      ))}
    </svg>
  );
}

/** The picture on a card in the bike module. */
export function BikePicture({ pic }: { pic: BikePic }) {
  const t = useStrings();
  if (pic.kind === 'eq') return <EquationText text={pic.text} size={pic.text.length > 14 ? 'mid' : 'big'} />;
  if (pic.kind === 'cover') {
    const label = fill(t.bikes.tarp, { n: pic.n }) + (pic.w ? `, ${fill(t.bikes.wheels, { w: pic.w })}` : '');
    return (
      <div className={css.cover} role="img" aria-label={label}>
        <svg viewBox="0 0 300 120" width={300} height={120} aria-hidden>
          <path d="M14 104 Q10 40 60 30 Q150 4 240 30 Q290 40 286 104 Z" className={css.tarp} />
          <path d="M70 34 Q80 70 62 104 M150 20 Q156 60 146 104 M232 34 Q222 70 240 104" className={css.fold} />
          <path d="M6 104 H294" className={css.ground} />
        </svg>
        <p className={css.tag}>
          <strong>{fill(t.bikes.tarp, { n: pic.n })}</strong>
          {pic.w > 0 && <strong>{fill(t.bikes.wheels, { w: pic.w })}</strong>}
        </p>
      </div>
    );
  }
  const label = `${pic.two} × 2, ${pic.three} × 3`;
  return (
    <div className={css.row} role="img" aria-label={label}>
      {Array.from({ length: pic.two }, (_, i) => (
        <Bike key={`b${i}`} wheels={2} />
      ))}
      {Array.from({ length: pic.three }, (_, i) => (
        <Bike key={`t${i}`} wheels={3} mark={pic.mark} />
      ))}
    </div>
  );
}
