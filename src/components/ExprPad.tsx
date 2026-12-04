import { useEffect, useRef, useState } from 'react';
import { DeleteIcon } from './Icons';
import { useStrings } from '../i18n';
import css from './NumberPad.module.css';

type Props = {
  onSubmit: (value: string) => void;
  /** Show an = key, for typing a whole equation. */
  equation?: boolean;
  /** Show ( and ) keys, for writing bags like 2(x + 5). */
  brackets?: boolean;
  /** Dev aid for the self-play script; never shown. */
  answer?: string;
};

const SIGNS = ['+', '−', '·', '÷'];
const KEYBOARD: Record<string, string> = { '+': '+', '-': '−', '*': '·', '/': '÷', x: 'x', '=': '=', '(': '(', ')': ')' };

/** "2x+8" shown as "2x + 8". */
const pretty = (v: string) => v.replace(/([+−·÷=])/g, ' $1 ').trim().replace(/\s+/g, ' ');

/** A keypad for typing an expression like 2x + 8, or an equation. */
export function ExprPad({ onSubmit, equation, brackets, answer }: Props) {
  const t = useStrings();
  const [value, setValue] = useState('');
  // A ref so two quick taps before a re-render both count.
  const current = useRef(value);
  current.current = value;
  const set = (v: string) => {
    current.current = v;
    setValue(v);
  };

  const press = (k: string) => {
    const v = current.current;
    if (k === 'del') set(v.slice(0, -1));
    else if (k === 'ok') {
      if (v !== '') {
        onSubmit(v);
        set('');
      }
    } else if (k === '=' && (!equation || v.includes('='))) return;
    else if ((k === '(' || k === ')') && !brackets) return;
    else if (v.length < 16) set(v + k);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (KEYBOARD[e.key]) press(KEYBOARD[e.key]);
      else if (e.key === 'Backspace') press('del');
      else if (e.key === 'Enter') press('ok');
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'x', ...SIGNS];
  return (
    <div className={`${css.wrap} ${css.compact} ${css.expr}`} data-expr={import.meta.env.DEV ? answer : undefined}>
      <output className={css.display} data-filled={value !== '' || undefined} aria-live="polite" aria-label={t.ui.typeAnswer}>
        {value === '' ? <span className={css.placeholder}>?</span> : pretty(value)}
      </output>
      <div className={css.grid}>
        {keys.map((k) => (
          <button key={k} type="button" className={`${css.key} ${k === 'x' ? css.varKey : SIGNS.includes(k) ? css.sign : ''}`} onClick={() => press(k)}>
            {k}
          </button>
        ))}
        {brackets &&
          ['(', ')'].map((k) => (
            <button key={k} type="button" className={`${css.key} ${css.sign}`} onClick={() => press(k)}>
              {k}
            </button>
          ))}
        {equation && (
          <button type="button" className={`${css.key} ${css.sign}`} onClick={() => press('=')}>
            =
          </button>
        )}
        <button type="button" className={`${css.key} ${css.delKey} ${css.last}`} aria-label="delete" onClick={() => press('del')}>
          <DeleteIcon />
        </button>
        <button type="button" className={`${css.key} ${css.ok}`} onClick={() => press('ok')} disabled={value === ''}>
          {t.ui.ok}
        </button>
      </div>
    </div>
  );
}
