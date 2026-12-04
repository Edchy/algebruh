import { useEffect, useRef } from 'react';
import { DeleteIcon } from './Icons';
import { MINUS } from '../engine/expr';
import { useStrings } from '../i18n';
import css from './NumberPad.module.css';

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (value: string) => void;
  negatives?: boolean;
  disabled?: boolean;
  /** Smaller keys, for screens that also show a picture. */
  compact?: boolean;
};

export function NumberPad({ value, onChange, onSubmit, negatives, disabled, compact }: Props) {
  const t = useStrings();

  // A ref so two quick taps before a re-render both count.
  const current = useRef(value);
  current.current = value;
  const set = (v: string) => {
    current.current = v;
    onChange(v);
  };

  const press = (k: string) => {
    if (disabled) return;
    const value = current.current;
    const onChange = set;
    if (k === 'del') onChange(value.slice(0, -1));
    else if (k === 'ok') {
      if (value !== '' && value !== '-') onSubmit(value);
    } else if (k === '-') {
      if (negatives) onChange(value.startsWith('-') ? value.slice(1) : '-' + value);
    } else if (value.replace('-', '').length < 4) onChange(value === '0' ? k : value + k);
  };

  // A physical keyboard works too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('del');
      else if (e.key === 'Enter') press('ok');
      else if (e.key === '-') press('-');
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', negatives ? '-' : '', '0', 'del'];

  return (
    <div className={`${css.wrap} ${compact ? css.compact : ''}`}>
      <output className={css.display} data-filled={value !== '' || undefined} aria-live="polite" aria-label={t.ui.typeAnswer}>
        {value === '' ? <span className={css.placeholder}>?</span> : value.replace('-', MINUS)}
      </output>
      <div className={css.grid}>
        {keys.map((k, i) =>
          k === '' ? (
            <span key={i} />
          ) : (
            <button key={i} type="button" className={`${css.key} ${k === 'del' ? css.delKey : k === '-' ? css.sign : ''}`} onClick={() => press(k)} disabled={disabled} aria-label={k === 'del' ? 'delete' : k === '-' ? 'minus' : k}>
              {k === 'del' ? <DeleteIcon /> : k === '-' ? MINUS : k}
            </button>
          ),
        )}
        <button type="button" className={`${css.key} ${css.ok}`} onClick={() => press('ok')} disabled={disabled || value === '' || value === '-'}>
          {t.ui.ok}
        </button>
      </div>
    </div>
  );
}
