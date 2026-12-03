import type { FloorIcon as Icon } from '../content/types';

/** Small pictures for map nodes, drawn around (0, 0) in a ~32px box. */
export function FloorIcon({ icon }: { icon: Icon }) {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const glyph = (s: string, size = 28) => (
    <text x="0" y={size * 0.34} textAnchor="middle" fill="currentColor" style={{ font: `800 ${size}px var(--font)` }}>
      {s}
    </text>
  );
  switch (icon) {
    case 'pouch':
      return (
        <g {...stroke}>
          <path d="M-6 -5 C-15 0 -16 12 -9 13 L9 13 C16 12 15 0 6 -5 Z" />
          <path d="M-6 -5 L-10 -13 L10 -13 L6 -5" />
          <line x1="-7" y1="-5" x2="7" y2="-5" />
        </g>
      );
    case 'pencil':
      return (
        <g {...stroke}>
          <path d="M-11 11 L-9 3 L6 -12 L12 -6 L-3 9 Z" />
          <line x1="2" y1="-8" x2="8" y2="-2" />
        </g>
      );
    case 'box':
      return (
        <g {...stroke}>
          <rect x="-11" y="-5" width="22" height="16" rx="2" />
          <rect x="-13" y="-11" width="26" height="6" rx="2" />
        </g>
      );
    case 'x':
      return <g fontStyle="italic">{glyph('x', 32)}</g>;
    case 'scale':
      return (
        <g {...stroke}>
          <line x1="-13" y1="-8" x2="13" y2="-8" />
          <line x1="0" y1="-8" x2="0" y2="11" />
          <line x1="-6" y1="11" x2="6" y2="11" />
          <path d="M-17 2 Q-13 7 -9 2" />
          <path d="M9 2 Q13 7 17 2" />
          <line x1="-13" y1="-8" x2="-16" y2="2" />
          <line x1="13" y1="-8" x2="16" y2="2" />
        </g>
      );
    case 'balance':
      return glyph('=', 32);
    case 'plus':
      return glyph('+', 30);
    case 'minus':
      return glyph('−', 30);
    case 'share':
      return glyph('÷', 30);
    case 'boxes':
      return (
        <g {...stroke} strokeWidth={2.5}>
          <rect x="-15" y="-5" width="8" height="10" rx="1.5" />
          <rect x="-4" y="-5" width="8" height="10" rx="1.5" />
          <rect x="7" y="-5" width="8" height="10" rx="1.5" />
        </g>
      );
    case 'collect':
      return glyph('2x+3x', 12);
    case 'both':
      return glyph('x=x', 17);
    case 'bag':
      return (
        <g {...stroke}>
          <path d="M-10 -6 L10 -6 L13 13 L-13 13 Z" />
          <path d="M-10 -6 L-7 -12 L7 -12 L10 -6" />
        </g>
      );
    case 'bagScale':
      return glyph('3(x)', 15);
    case 'thermo':
      return (
        <g {...stroke}>
          <path d="M-4 5 L-4 -12 A4 4 0 0 1 4 -12 L4 5" />
          <circle cx="0" cy="9" r="6" />
          <line x1="0" y1="9" x2="0" y2="-4" />
        </g>
      );
    case 'debt':
      return glyph('−(−)', 15);
    case 'signs':
      return glyph('−·−', 17);
    case 'negX':
      return glyph('x<0', 15);
    case 'negBox':
      return glyph('−x', 22);
    case 'gift':
      return (
        <g {...stroke}>
          <rect x="-11" y="-4" width="22" height="15" rx="2" />
          <rect x="-13" y="-9" width="26" height="5" rx="1.5" />
          <line x1="0" y1="-9" x2="0" y2="11" />
          <path d="M0 -9 C-4 -16 -10 -13 -6 -9 M0 -9 C4 -16 10 -13 6 -9" />
        </g>
      );
  }
}
