import { useState } from 'react';
import { type Equation, formatEquation, numbersOf } from '../engine/expr';
import { toLin, rIsZero, rNum } from '../engine/linear';
import { type Move, type Op, OP_SYMBOL, wrapSide } from '../engine/moves';
import { useStrings } from '../i18n';
import css from './MovePicker.module.css';

type Props = {
  equation: Equation;
  onMove: (m: Move) => void;
};

const OPS: Op[] = ['+', '-', '*', '/'];

/** Pick what to do to both sides: an operation and a number from the equation. */
export function MovePicker({ equation, onMove }: Props) {
  const t = useStrings();
  const [op, setOp] = useState<Op | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const operands = operandsOf(equation);
  const chosen = pick !== null ? operands[pick] : null;
  const move: Move | null = op && chosen ? { op, ...chosen } : null;
  const preview = move ? { left: wrapSide(equation.left, move), right: wrapSide(equation.right, move) } : null;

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
      <div className={css.nums} role="radiogroup">
        {operands.map((o, i) => (
          <button key={i} type="button" role="radio" aria-checked={pick === i} className={`${css.num} ${pick === i ? css.on : ''}`} onClick={() => setPick(i)}>
            {label(o)}
          </button>
        ))}
      </div>
      <p className={css.preview} aria-live="polite">
        {preview ? formatEquation(preview) : ' '}
      </p>
      <button type="button" className="btn btn-primary btn-wide" disabled={!move} onClick={() => move && onMove(move)}>
        {t.ui.doMove}
      </button>
    </div>
  );
}

type Operand = { n: number; x?: boolean };

const label = (o: Operand) => {
  const v = o.n < 0 ? `−${-o.n}` : `${o.n}`;
  return o.x ? (o.n === 1 ? 'x' : `${v}x`) : v;
};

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
