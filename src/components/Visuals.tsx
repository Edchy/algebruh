import type { CardPart, Visual } from '../content/types';
import { parse, format, evaluate, hasBag } from '../engine/expr';
import { toLin, rNum } from '../engine/linear';
import css from './Visuals.module.css';

/** An equation in big type, with ☐ drawn as a real box. */
export function EquationText({ text, size = 'big' }: { text: string; size?: 'big' | 'mid' | 'small' }) {
  const parts = text.split('☐');
  return (
    <div className={`${css.equation} ${css[size]}`} aria-label={text.replace('☐', 'box')}>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <span className={css.inlineBox} aria-hidden />}
        </span>
      ))}
    </div>
  );
}

export function Box({ label, reveal, size = 120 }: { label?: string; reveal?: number; size?: number }) {
  const open = reveal !== undefined;
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={css.svg} aria-hidden>
      {/* body */}
      <rect x="14" y="44" width="92" height="66" rx="8" className={css.boxBody} />
      {/* lid: closed sits on top, open tilts back */}
      <g className={css.lid} style={{ transform: open ? 'rotate(-28deg)' : 'none', transformOrigin: '14px 44px' }}>
        <rect x="8" y="30" width="104" height="16" rx="6" className={css.boxLid} />
      </g>
      {label && !open && (
        <text x="60" y="88" className={css.boxLabel}>
          {label}
        </text>
      )}
      {open && (
        <text x="60" y="94" className={css.boxNumber}>
          {reveal}
        </text>
      )}
    </svg>
  );
}

export function Boxes({ count, label }: { count: number; label?: string }) {
  return (
    <div className={css.row}>
      {Array.from({ length: count }, (_, i) => (
        <Box key={i} label={label} size={96} />
      ))}
    </div>
  );
}

export function Cup({ reveal, marbles = 0 }: { reveal?: number; marbles?: number }) {
  const lifted = reveal !== undefined;
  const hidden = Array.from({ length: reveal ?? 0 }, (_, i) => 60 + (i - ((reveal ?? 1) - 1) / 2) * 20);
  const shown = Array.from({ length: marbles }, (_, i) => 150 + i * 20);
  return (
    <svg viewBox="0 0 220 130" width={260} className={css.svg} aria-hidden>
      <line x1="0" y1="118" x2="220" y2="118" className={css.ground} />
      {hidden.map((cx, i) => (
        <circle key={`h${i}`} cx={cx} cy={109} r={9} className={css.marble} />
      ))}
      {shown.map((cx, i) => (
        <circle key={`s${i}`} cx={cx} cy={109} r={9} className={css.marble} />
      ))}
      <g style={{ transform: lifted ? 'translateY(-34px)' : 'none' }} className={css.lid}>
        <path d="M24 118 L36 40 L84 40 L96 118 Z" className={css.cup} />
      </g>
    </svg>
  );
}

/**
 * A balance scale. Each pan shows an expression. It tilts towards the heavier
 * side unless `tilt` is given (yes/no problems hold it level until answered).
 */
export function Scale({
  left,
  right,
  x,
  tilt,
  box,
  mood,
  draw,
  gone,
  fresh,
}: {
  left: string;
  right: string;
  x?: number;
  /** Draw boxes and marbles in the pans instead of writing the numbers. */
  draw?: boolean;
  /** Marbles just taken off [left, right], drawn faded. */
  gone?: [number, number];
  /** Marbles just put on [left, right], drawn popping in. */
  fresh?: [number, number];
  tilt?: -1 | 0 | 1;
  box?: boolean;
  /** A one-off movement: settle (soft bounce, still level) or wobble (tips a little, then back). */
  mood?: 'settle' | 'wobble' | null;
}) {
  let t = tilt;
  if (t === undefined) {
    try {
      const l = evaluate(parse(left), x ?? 0), r = evaluate(parse(right), x ?? 0);
      t = l === r ? 0 : l > r ? -1 : 1;
    } catch {
      t = 0;
    }
  }
  const angle = t * 7; // degrees, clockwise: positive = right side down
  const rad = (angle * Math.PI) / 180;
  const dy = Math.sin(rad) * 124; // the pans hang 124 from the pivot
  const show = (s: string) => {
    try {
      return format(parse(s), { box });
    } catch {
      return s;
    }
  };
  return (
    <svg viewBox="0 0 400 250" className={`${css.svg} ${css.scale}`} role="img" aria-label={`${show(left)} | ${show(right)}`}>
      <path d="M170 236 L230 236 L206 92 L194 92 Z" className={css.post} />
      <g className={mood === 'wobble' ? css.wobble : mood === 'settle' ? css.settle : undefined}>
      <g className={css.beam} style={{ transform: `rotate(${angle}deg)`, transformOrigin: '200px 80px' }}>
        <rect x="72" y="76" width="256" height="8" rx="4" className={css.ink} />
      </g>
      <circle cx="200" cy="80" r="9" className={css.ink} />
      {[
        { cx: 76, dy: -dy, label: show(left) },
        { cx: 324, dy: dy, label: show(right) },
      ].map((p, i) => (
        <g key={i} className={css.pan} style={{ transform: `translateY(${p.dy}px)` }}>
          <line x1={p.cx} y1="80" x2={p.cx - 66} y2="168" className={css.string} />
          <line x1={p.cx} y1="80" x2={p.cx + 66} y2="168" className={css.string} />
          <path d={`M${p.cx - 72} 168 Q${p.cx} 198 ${p.cx + 72} 168 Z`} className={css.panShape} />
          {draw ? (
            <PanStuff cx={p.cx} side={i === 0 ? left : right} gone={gone?.[i] ?? 0} fresh={fresh?.[i] ?? 0} />
          ) : (
            <text x={p.cx} y="156" className={css.panLabel} style={{ fontSize: p.label.length > 9 ? 21 : p.label.length > 6 ? 25 : 30 }}>
              {p.label}
            </text>
          )}
        </g>
      ))}
      </g>
    </svg>
  );
}

/** A cloth bag, tied at the top, with marbles beside it. */
export function Pouch({ label, marbles = 0, total }: { label?: string; marbles?: number; total?: number }) {
  const shown = Array.from({ length: marbles }, (_, i) => 168 + i * 24);
  const alone = marbles === 0 && total === undefined;
  return (
    <svg viewBox={alone ? '4 0 148 150' : '0 0 240 150'} width={alone ? 190 : 300} className={css.svg} aria-hidden>
      <line x1={alone ? 12 : 0} y1="140" x2={alone ? 144 : 240} y2="140" className={css.ground} />
      <path d="M62 44 C30 64 24 104 34 124 C40 138 116 138 122 124 C132 104 126 64 94 44 Z" className={css.pouch} />
      <path d="M64 44 L50 18 Q78 12 106 18 L92 44 Z" className={css.pouch} />
      <line x1="60" y1="44" x2="96" y2="44" className={css.pouchTie} />
      {label && (
        <text x="78" y="110" className={label === '?' ? css.pouchQ : css.boxNumber}>
          {label}
        </text>
      )}
      {shown.map((cx, i) => (
        <circle key={i} cx={cx} cy={128} r={11} className={`${css.marble} ${css.pop}`} style={{ animationDelay: `${i * 120}ms` }} />
      ))}
      {total !== undefined && (
        <text x="236" y="70" className={css.total}>
          = {total}
        </text>
      )}
    </svg>
  );
}

/** A real-life moment: one big picture and the hidden number's tag. */
export function Scene({ emoji, tag }: { emoji: string; tag: string }) {
  return (
    <div className={css.scene}>
      <span className={css.sceneEmoji} aria-hidden>
        {emoji}
      </span>
      {tag && <span className={css.sceneTag}>{tag}</span>}
    </div>
  );
}

/** An open book: al-Khwarizmi's book about missing numbers. */
export function Book() {
  return (
    <svg viewBox="0 0 240 150" width={260} className={css.svg} aria-hidden>
      <path d="M120 34 C96 20 52 18 20 26 L20 128 C52 120 96 122 120 136 Z" className={css.page} />
      <path d="M120 34 C144 20 188 18 220 26 L220 128 C188 120 144 122 120 136 Z" className={css.page} />
      {[50, 66, 82, 98].map((y) => (
        <g key={y} className={css.lines}>
          <line x1="38" y1={y} x2="104" y2={y + 4} />
          <line x1="136" y1={y + 4} x2="202" y2={y} />
        </g>
      ))}
      <text x="70" y="78" className={css.bookMark}>?</text>
      <text x="170" y="78" className={css.bookMark}>=</text>
    </svg>
  );
}

export function Bubble({ text }: { text: string }) {
  return (
    <div className={css.bubble}>
      <p>{text}</p>
    </div>
  );
}

/** One trading card: a framed front with a star, or a face-down back with a ?. */
function TradingCard({ x, back, tone, i }: { x: number; back?: boolean; tone?: 'new' | 'gone'; i: number }) {
  // The position sits on an outer group so the animation's transform cannot move it.
  return (
    <g transform={`translate(${x} 0)`}>
      <g className={tone === 'new' ? css.pop : tone === 'gone' ? css.gone : undefined} style={tone ? { animationDelay: `${i * 110}ms` } : undefined}>
        <rect x="0" y="4" width="46" height="64" rx="6" className={back ? css.cardBack : css.cardFront} />
        {back ? (
          <text x="23" y="48" className={css.cardQ}>
            ?
          </text>
        ) : (
          <>
            <rect x="5" y="9" width="36" height="30" rx="3" className={css.cardWindow} />
            <path d="M13 13 l2.6 5.2 5.7 .7 -4.2 3.9 1.1 5.6 -5.2 -2.8 -5.2 2.8 1.1 -5.6 -4.2 -3.9 5.7 -.7 z" className={css.cardStar} />
            <line x1="8" y1="48" x2="38" y2="48" className={css.cardLine} />
            <line x1="8" y1="57" x2="30" y2="57" className={css.cardLine} />
          </>
        )}
      </g>
    </g>
  );
}

/** A sealed card pack with crimped ends and a label in the middle. */
function Pack({ label }: { label: string }) {
  // Crimped ends: a zigzag along the top (left to right) and bottom (right to left).
  const xs = [4, 12, 20, 28, 36, 44, 52];
  const top = xs.map((x, i) => `L${x} ${i % 2 ? 2 : 8}`).join(' ');
  const bottom = [...xs].reverse().map((x, i) => `L${x} ${i % 2 ? 98 : 92}`).join(' ');
  return (
    <svg viewBox="-2 -2 60 104" width={84} className={css.svg}>
      <path d={`M4 8 ${top} L52 92 ${bottom} Z`} className={css.pack} />
      <line x1="4" y1="18" x2="52" y2="18" className={css.packSeam} />
      <line x1="4" y1="82" x2="52" y2="82" className={css.packSeam} />
      <text x="28" y="63" className={label === '?' ? css.packQ : css.packNumber}>
        {label}
      </text>
    </svg>
  );
}

function Fan({ n, tone, back }: { n: number; tone?: 'new' | 'gone'; back?: boolean }) {
  const step = 24; // each card shows its star, so the cards can be counted
  const w = 46 + (n - 1) * step;
  return (
    <svg viewBox={`-2 0 ${w + 4} 72`} width={(w + 4) * 1.5} className={css.svg}>
      {Array.from({ length: n }, (_, i) => (
        <TradingCard key={i} x={i * step} back={back} tone={tone} i={i} />
      ))}
    </svg>
  );
}

export function CardRow({ parts }: { parts: CardPart[] }) {
  const label = parts
    .map((p) =>
      typeof p === 'string'
        ? p
        : 'cards' in p
          ? `${p.cards}`
          : 'pack' in p
            ? p.pack
            : 'boxes' in p
              ? `${p.boxes}x`
              : 'bags' in p
                ? `${p.bags}(x + ${p.marbles})`
                : 'marbles' in p
                  ? `${p.marbles}`
                  : '?',
    )
    .join(' ');
  return (
    <div className={css.cardRow} role="img" aria-label={label}>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          <span key={i} className={css.cardSign}>
            {p}
          </span>
        ) : 'cards' in p ? (
          <Fan key={i} n={p.cards} tone={p.tone} />
        ) : 'pack' in p ? (
          <Pack key={i} label={p.pack} />
        ) : 'boxes' in p ? (
          <SmallBoxes key={i} n={p.boxes} tone={p.tone} />
        ) : 'bags' in p ? (
          <Bags key={i} n={p.bags} marbles={p.marbles} />
        ) : 'marbles' in p ? (
          <Marbles key={i} n={p.marbles} tone={p.tone} />
        ) : (
          <Fan key={i} n={1} back />
        ),
      )}
    </div>
  );
}

/** A small closed box with a lid: one x. */
/** True when both pans are small enough to draw as boxes and marbles. */
export function canDraw(left: string, right: string): boolean {
  try {
    return [left, right].every((side) => {
      const e = parse(side);
      if (hasBag(e) || /[−÷-]/.test(side)) return false;
      const l = toLin(e);
      const a = rNum(l.a), b = rNum(l.b);
      // Up to 3 boxes; marbles in rows of 5 must fit above them.
      return Number.isInteger(a) && Number.isInteger(b) && a >= 0 && a <= 3 && b >= 0 && b <= (a ? 10 : 15);
    });
  } catch {
    return false;
  }
}

/** What lies in one pan: boxes in a row at the bottom, marbles in rows of 5 above. */
function PanStuff({ cx, side, gone, fresh }: { cx: number; side: string; gone: number; fresh: number }) {
  let a = 0, b = 0;
  try {
    const l = toLin(parse(side));
    a = rNum(l.a);
    b = rNum(l.b);
  } catch {
    /* leave the pan empty */
  }
  const bw = 40, s = 0.9;
  const boxes = Array.from({ length: a }, (_, i) => <MiniBox key={i} x0={cx - (a * bw - 4) / 2 + i * bw} y0={130} s={s} />);
  const n = b + gone;
  const base = a > 0 ? 124 : 158;
  const marbles = Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / 5), inRow = Math.min(5, n - row * 5);
    const mx = cx - ((inRow - 1) * 18) / 2 + (i % 5) * 18;
    const cls = i >= b ? css.goneStill : i >= b - fresh ? css.pop : undefined;
    return (
      <g key={i} className={cls}>
        <circle cx={mx} cy={base - row * 18} r={8} className={css.marble} />
      </g>
    );
  });
  return (
    <g>
      {boxes}
      {marbles}
    </g>
  );
}

function MiniBox({ x0, y0 = 10, s = 1 }: { x0: number; y0?: number; s?: number }) {
  return (
    <g transform={`translate(${x0} ${y0}) scale(${s})`}>
      <rect x="2" y="12" width="36" height="28" rx="4" className={css.boxBody} style={{ strokeWidth: 3 }} />
      <rect x="0" y="6" width="40" height="8" rx="3" className={css.boxLid} style={{ strokeWidth: 3 }} />
      <text x="20" y="34" className={css.miniX}>
        x
      </text>
    </g>
  );
}

function SmallBoxes({ n, tone }: { n: number; tone?: 'new' | 'gone' }) {
  const w = n * 46 - 6;
  return (
    <svg viewBox={`-2 0 ${w + 4} 54`} width={(w + 4) * 1.3} className={css.svg}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i * 46} 0)`}>
          <g className={tone === 'new' ? css.pop : tone === 'gone' ? css.gone : undefined} style={tone ? { animationDelay: `${i * 110}ms` } : undefined}>
            <MiniBox x0={0} />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Marbles in rows of 5, so they are easy to count. */
function Marbles({ n, tone }: { n: number; tone?: 'new' | 'gone' }) {
  const cols = Math.min(n, 5), rows = Math.ceil(n / 5);
  const w = cols * 22, h = rows * 22;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w * 1.4} className={css.svg}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} className={tone === 'new' ? css.pop : tone === 'gone' ? css.gone : undefined} style={tone ? { animationDelay: `${i * 80}ms` } : undefined}>
          <circle cx={11 + (i % 5) * 22} cy={11 + Math.floor(i / 5) * 22} r={8.5} className={css.marble} />
        </g>
      ))}
    </svg>
  );
}

/** Paper bags, each holding one box and some marbles: n(x + marbles). */
function Bags({ n, marbles }: { n: number; marbles: number }) {
  const bw = 92;
  return (
    <svg viewBox={`-2 -2 ${n * (bw + 10) - 6} 124`} width={(n * (bw + 10) - 2) * 1.05} className={css.svg}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i * (bw + 10)} 0)`}>
          <path d={`M6 22 L${bw - 6} 22 L${bw} 118 L0 118 Z`} className={css.bag} />
          <path d={`M6 22 L14 6 L${bw - 14} 6 L${bw - 6} 22`} className={css.bag} />
          <MiniBox x0={6} y0={52} s={0.95} />
          {Array.from({ length: marbles }, (_, k) => (
            <circle key={k} cx={58 + (k % 2) * 16} cy={66 + Math.floor(k / 2) * 16} r={6.5} className={css.marble} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** A number line from `from` to `to`, a dot at start, and jumps to where you land. */
export function NumberLine({ start, by = 0, count = 1, from, to }: { start: number; by?: number; count?: number; from?: number; to?: number }) {
  const end = start + by * count;
  const lo = from ?? Math.min(-1, start, end) - 1;
  const hi = to ?? Math.max(1, start, end) + 1;
  const W = 360, pad = 20;
  const step = (W - 2 * pad) / (hi - lo);
  const X = (v: number) => pad + (v - lo) * step;
  const ticks = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const jumps = by ? Array.from({ length: count }, (_, i) => start + i * by) : [];
  const fmt = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
  return (
    <svg viewBox={`0 0 ${W} 120`} width={380} className={css.svg} role="img" aria-label={by ? `${fmt(start)} → ${fmt(end)}` : fmt(start)}>
      <rect x={pad} y="62" width={X(0) - pad} height="6" className={css.coldZone} />
      <line x1={pad - 8} y1="65" x2={W - pad + 8} y2="65" className={css.lineAxis} />
      {ticks.map((v) => (
        <g key={v}>
          <line x1={X(v)} y1={v === 0 ? 54 : 58} x2={X(v)} y2={v === 0 ? 76 : 72} className={v === 0 ? css.zeroTick : css.tick} />
          {(hi - lo <= 14 || v % 2 === 0) && (
            <text x={X(v)} y="96" className={v === 0 ? css.zeroLabel : css.tickLabel}>
              {fmt(v)}
            </text>
          )}
        </g>
      ))}
      {jumps.map((f, i) => {
        const a = X(f), b = X(f + by), mid = (a + b) / 2, hgt = Math.min(46, 16 + Math.abs(b - a) * 0.35);
        return (
          <g key={i} className={css.pop} style={{ animationDelay: `${i * 260}ms` }}>
            <path d={`M${a} 58 Q${mid} ${58 - hgt * 2} ${b} 58`} className={css.jump} />
            <path d={`M${b} 58 l${by > 0 ? -7 : 7} -6 M${b} 58 l${by > 0 ? -2 : 2} -9`} className={css.jump} />
          </g>
        );
      })}
      <circle cx={X(start)} cy="65" r="8" className={css.startDot} />
      {by !== 0 && <circle cx={X(end)} cy="65" r="9" className={css.endDot} />}
    </svg>
  );
}

/** al-Khwarizmi, drawn: turban, beard, robe and his book. */
export function Portrait() {
  return (
    <svg viewBox="30 30 140 172" width={200} className={css.svg} aria-hidden>
      <path d="M48 200 C52 156 72 136 100 134 C128 136 148 156 152 200 Z" className={css.robe} />
      <path d="M88 134 L100 156 L112 134" className={css.robeLine} />
      <circle cx="100" cy="96" r="30" className={css.face} />
      <path d="M72 104 C74 140 126 140 128 104 C118 118 82 118 72 104 Z" className={css.beard} />
      <path d="M88 112 Q100 106 112 112" className={css.robeLine} />
      <circle cx="89" cy="94" r="3.5" className={css.ink} />
      <circle cx="111" cy="94" r="3.5" className={css.ink} />
      <path d="M64 86 C58 42 142 42 136 86 C124 74 76 74 64 86 Z" className={css.turban} />
      <path d="M70 70 C88 58 116 58 132 72 M68 80 C90 66 116 66 134 80" className={css.robeLine} />
      <rect x="74" y="160" width="52" height="34" rx="3" className={css.page} />
      <line x1="100" y1="160" x2="100" y2="194" className={css.robeLine} />
    </svg>
  );
}

/** The House of Wisdom: a domed building under a crescent moon. */
export function Library() {
  return (
    <svg viewBox="0 0 260 170" width={320} className={css.svg} aria-hidden>
      <path d="M206 30 A16 16 0 1 0 222 52 A12 12 0 1 1 206 30 Z" className={css.moon} />
      <line x1="10" y1="160" x2="250" y2="160" className={css.ground} />
      <path d="M96 70 C96 28 164 28 164 70 Z" className={css.turban} />
      <line x1="130" y1="34" x2="130" y2="20" className={css.robeLine} />
      <rect x="40" y="70" width="180" height="90" rx="3" className={css.page} />
      {[64, 112, 160].map((x) => (
        <path key={x} d={`M${x} 160 L${x} 114 A18 18 0 0 1 ${x + 36} 114 L${x + 36} 160`} className={css.arch} />
      ))}
      <line x1="40" y1="86" x2="220" y2="86" className={css.robeLine} />
    </svg>
  );
}

export function VisualView({ v, bubbles = [] }: { v: Visual; bubbles?: string[] }) {
  switch (v.kind) {
    case 'pouch':
      return <Pouch label={v.label} marbles={v.marbles} total={v.total} />;
    case 'scene':
      return <Scene emoji={v.emoji} tag={v.tag} />;
    case 'book':
      return <Book />;
    case 'bubble':
      return <Bubble text={bubbles[v.i] ?? ''} />;
    case 'box':
      return <Box label={v.label} reveal={v.reveal} size={160} />;
    case 'boxes':
      return <Boxes count={v.count} label={v.label} />;
    case 'cup':
      return <Cup reveal={v.reveal} marbles={v.marbles} />;
    case 'scale':
      return <Scale left={v.left} right={v.right} x={v.x} draw={v.draw} gone={v.gone} fresh={v.fresh} />;
    case 'equation':
      return <EquationText text={v.text} />;
    case 'cardRow':
      return <CardRow parts={v.parts} />;
    case 'portrait':
      return <Portrait />;
    case 'library':
      return <Library />;
    case 'numberLine':
      return <NumberLine start={v.start} by={v.by} count={v.count} from={v.from} to={v.to} />;
  }
}
