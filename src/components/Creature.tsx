// One collectible card per floor. The creatures are drawn from the floor
// number, so they are our own and always look the same.

import type { Card, Rarity } from '../content/cards';
import css from './Creature.module.css';

export const CREATURE_NAMES = [
  'Plummo', 'Kvix', 'Lodo', 'Ixi', 'Balansa', 'Vipp', 'Ångro', 'Minsan', 'Trixo', 'Delvin',
  'Lagra', 'Samlo', 'Tvilla', 'Påsko', 'Vågra', 'Frysa', 'Skuldo', 'Teckna', 'Negix', 'Topplo',
];
// one sign per card id; the last is the secret card
const SIGNS = ['?', '=', '☐', 'x', '=', '=', '+', '−', '·', '÷', '2', '+', '=', '( )', '( )', '°', '−', '·', '−', '−', '≈', 'Σ', '·', '0', 'x²', '√', '( )', '[ ]', '1', '∞', '★'];
const BODY = ['#f4b860', '#8fc1a9', '#e58f7b', '#9db4e0', '#c9a5d8', '#f0d976'];
const BELLY = ['#fbe3b9', '#d3e8dc', '#f6cfc5', '#d6e0f4', '#e9d8f0', '#faf0c2'];

/** The pale colour that goes with creature `id`: the back wall of its card. */
export const creatureTint = (id: number) => BELLY[(id * 5 + pick(id, 0, 2)) % BODY.length];

/** A steady pseudo-random pick in 0..n-1 for creature `id` and feature `salt`. */
const pick = (id: number, salt: number, n: number) => {
  const v = Math.sin((id + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return Math.floor((v - Math.floor(v)) * n);
};

export function Creature({ id, size = 120, label }: { id: number; size?: number; label?: string }) {
  const c = (id * 5 + pick(id, 0, 2)) % BODY.length;
  const body = pick(id, 1, 4), top = (id + pick(id, 2, 2)) % 5, eyes = 1 + ((id + pick(id, 3, 3)) % 3), mouth = pick(id, 4, 3);
  const ink = { stroke: 'var(--ink)', strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const fill = { fill: BODY[c], ...ink };
  // Top of the head, so ears and eyes sit right on every body shape.
  const headY = [38, 30, 50, 34][body];
  const eyeY = headY + 22;
  const eyeX = eyes === 1 ? [60] : eyes === 2 ? [47, 73] : [42, 60, 78];
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={label ?? CREATURE_NAMES[id] ?? ''}>
      {/* feet */}
      <ellipse cx="46" cy="106" rx="11" ry="6" {...fill} />
      <ellipse cx="74" cy="106" rx="11" ry="6" {...fill} />
      {/* ears, horns or antennae */}
      {top === 0 && (<><path d={`M38 ${headY + 12} L34 ${headY - 14} L52 ${headY + 4} Z`} {...fill} /><path d={`M82 ${headY + 12} L86 ${headY - 14} L68 ${headY + 4} Z`} {...fill} /></>)}
      {top === 1 && (<><circle cx="38" cy={headY + 2} r="10" {...fill} /><circle cx="82" cy={headY + 2} r="10" {...fill} /></>)}
      {top === 2 && (<><path d={`M48 ${headY + 6} L44 ${headY - 16}`} fill="none" {...ink} /><path d={`M72 ${headY + 6} L76 ${headY - 16}`} fill="none" {...ink} /><circle cx="44" cy={headY - 18} r="5" {...fill} /><circle cx="76" cy={headY - 18} r="5" {...fill} /></>)}
      {top === 3 && <path d={`M60 ${headY + 6} L54 ${headY - 16} L66 ${headY - 16} Z`} {...fill} />}
      {top === 4 && (<><path d={`M40 ${headY + 10} Q28 ${headY - 6} 36 ${headY - 16}`} fill="none" {...ink} /><path d={`M80 ${headY + 10} Q92 ${headY - 6} 84 ${headY - 16}`} fill="none" {...ink} /></>)}
      {/* body */}
      {body === 0 && <ellipse cx="60" cy="72" rx="35" ry="34" {...fill} />}
      {body === 1 && <rect x="33" y="30" width="54" height="76" rx="27" {...fill} />}
      {body === 2 && <ellipse cx="60" cy="78" rx="42" ry="28" {...fill} />}
      {body === 3 && <path d="M60 34 C88 34 96 70 90 90 C86 106 34 106 30 90 C24 70 32 34 60 34 Z" {...fill} />}
      {/* belly with the floor's sign */}
      <ellipse cx="60" cy={body === 2 ? 88 : 86} rx="17" ry="13" fill={BELLY[c]} />
      <text x="60" y={body === 2 ? 93 : 91} textAnchor="middle" style={{ font: '800 15px var(--font)', fill: 'var(--ink)' }}>
        {SIGNS[id]}
      </text>
      {/* eyes */}
      {eyeX.map((x) => (
        <g key={x}>
          <circle cx={x} cy={eyeY} r={eyes === 1 ? 10 : 7} fill="#fff" {...ink} strokeWidth={2.5} />
          <circle cx={x + 1} cy={eyeY + 1} r={eyes === 1 ? 4.5 : 3} fill="var(--ink)" />
        </g>
      ))}
      {/* mouth */}
      {mouth === 0 && <path d={`M52 ${eyeY + 14} Q60 ${eyeY + 21} 68 ${eyeY + 14}`} fill="none" {...ink} strokeWidth={2.5} />}
      {mouth === 1 && <ellipse cx="60" cy={eyeY + 15} rx="4" ry="3" fill="var(--ink)" />}
      {mouth === 2 && <path d={`M51 ${eyeY + 13} Q60 ${eyeY + 24} 69 ${eyeY + 13} Z`} fill="#fff" {...ink} strokeWidth={2.5} />}
    </svg>
  );
}

/** A collectible card: the picture, the name and how rare it is. */
export function CreatureCard({ card, rarityLabel, trait, small, count }: { card: Card; rarityLabel: string; trait?: string; small?: boolean; count?: number }) {
  return (
    <div className={`${css.card} ${small ? css.small : ''}`} data-rarity={card.rarity} style={{ '--tint': creatureTint(card.id) } as React.CSSProperties}>
      <span className={css.art}>
        {card.art ? <img src={card.art} alt={card.name} /> : <Creature id={card.id} size={small ? 96 : 190} label={card.name} />}
        <span className={css.foil} aria-hidden />
        {count !== undefined && count > 1 && <span className={css.count}>×{count}</span>}
      </span>
      <span className={css.name}>{card.name}</span>
      {trait && <span className={css.trait}>{trait}</span>}
      <span className={css.rarity}>{rarityLabel}</span>
    </div>
  );
}

/** The back of a card: seen before it turns over, and in the collection for cards not found yet. */
export function CardBack({ small, rarity }: { small?: boolean; rarity?: Rarity }) {
  return (
    <div className={`${css.card} ${css.backSide} ${small ? css.small : ''}`} data-rarity={rarity} aria-hidden>
      <span className={css.backMark}>?</span>
    </div>
  );
}
