import { useEffect, useState } from 'react';
import { DeleteIcon } from './Icons';
import { type Equation, MINUS, format, numbersOf } from '../engine/expr';
import { toLin, rIsZero, rNum } from '../engine/linear';
import { type Move, type Op, OP_SYMBOL, wrapSide } from '../engine/moves';
import { useStrings } from '../i18n';
import css from './MovePicker.module.css';

type Props = {
  equation: Equation;
  onMove: (m: Move) => void;
};

const OPS: Op[] = ['+', '-', '*', '/'];

/** Pick what to do to both sides: an operation, then type the number yourself. */
export function MovePicker({ equation, onMove }: Props) {
  const t = useStrings();
  const [op, setOp] = useState<Op | null>(null);
  const [digits, setDigits] = useState('');
  const [neg, setNeg] = useState(false);
  const [withX, setWithX] = useState(false);
  const operands = operandsOf(equation);
  // The extra keys only show when the equation can need them.
  const canNeg = operands.some((o) => o.n < 0);
  const canX = operands.some((o) => o.x);

  const size = digits === '' ? (withX ? 1 : 0) : Number(digits);
  const move: Move | null = op && size > 0 ? { op, n: neg ? -size : size, ...(withX ? { x: true } : {}) } : null;
  const preview = move ? { left: wrapSide(equation.left, move), right: wrapSide(equation.right, move) } : null;
  const typed = `${neg ? MINUS : ''}${digits}${withX ? 'x' : ''}`;

  const press = (k: string) => {
    if (k === 'del') {
      if (withX) setWithX(false);
      else if (digits) setDigits(digits.slice(0, -1));
      else setNeg(false);
    } else if (k === 'x') {
      if (canX) setWithX(!withX);
    } else if (k === 'neg') {
      if (canNeg) setNeg(!neg);
    } else if (!withX && digits.length < 3) setDigits(digits === '0' ? k : digits + k);
  };

  // A physical keyboard works too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('del');
      else if (e.key === 'x') press('x');
      else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') setOp(e.key);
      else if (e.key === 'Enter') {
        if (move) onMove(move);
      } else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className={css.picker}>
      <p className={css.question}>{t.ui.moveQuestion}</p>
      <div className={css.ops} role="radiogroup" aria-label={t.ui.moveQuestion}>
        {OPS.map((o) => (
          <button key={o} type="button" role="radio" aria-checked={op === o} className={`${css.op} ${op === o ? css.on : ''}`} onClick={() => setOp(o)}>
            {OP_SYMBOL[o]}
          </button>
        ))}
      </div>
      <output className={css.typed} data-filled={(op !== null && typed !== '') || undefined} aria-live="polite">
        <span className={op ? '' : css.blank}>{op ? OP_SYMBOL[op] : '?'}</span>{' '}
        <span className={typed ? '' : css.blank}>{typed || '?'}</span>
      </output>
      <div className={css.keys} data-keys>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((k) => (
          <button key={k} type="button" className={css.key} onClick={() => press(k)}>
            {k}
          </button>
        ))}
        {canNeg && (
          <button type="button" className={`${css.key} ${css.signKey} ${neg ? css.on : ''}`} aria-pressed={neg} aria-label="minus" onClick={() => press('neg')}>
            ({MINUS})
          </button>
        )}
        {canX && (
          <button type="button" className={`${css.key} ${css.varKey} ${withX ? css.onVar : ''}`} aria-pressed={withX} onClick={() => press('x')}>
            x
          </button>
        )}
        <button type="button" className={`${css.key} ${css.delKey} ${css.del}`} aria-label="delete" onClick={() => press('del')}>
          <DeleteIcon />
        </button>
      </div>
      <p className={css.preview} aria-live="polite">
        {preview ? (
          <>
            <Side before={format(equation.left)} after={format(preview.left)} /> = <Side before={format(equation.right)} after={format(preview.right)} />
          </>
        ) : (
          ' '
        )}
      </p>
      <button type="button" className="btn btn-primary btn-wide" disabled={!move} onClick={() => move && onMove(move)}>
        {t.ui.doMove}
      </button>
    </div>
  );
}

/** One side of the preview, with the part the move adds shown in the accent colour. */
function Side({ before, after }: { before: string; after: string }) {
  if (!after.startsWith(before)) return <>{after}</>;
  return (
    <>
      {before}
      <em className={css.added}>{after.slice(before.length)}</em>
    </>
  );
}

type Operand = { n: number; x?: boolean };

/** The numbers in the equation, plus its piles of boxes when boxes sit on both sides. */
function operandsOf(q: Equation): Operand[] {
  const out: Operand[] = numbersOf(q).map((n) => ({ n }));
  const L = toLin(q.left), R = toLin(q.right);
  if (!rIsZero(L.a) && !rIsZero(R.a)) {
    const piles = new Set([Math.abs(rNum(L.a)), Math.abs(rNum(R.a))]);
    for (const n of [...piles].sort((a, b) => a - b)) out.push({ n, x: true });
  }
  return out;
}
