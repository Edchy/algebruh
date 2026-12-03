import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons';
import { askAI, type ChatMessage, type ExplainContext } from '../ai/client';
import { useStrings } from '../i18n';
import css from './AskSheet.module.css';

type Props = {
  context: ExplainContext;
  messages: ChatMessage[];
  setMessages: (m: ChatMessage[]) => void;
  /** Ready-made questions, tapped instead of typed. */
  chips: string[];
  /** Shown instead of an AI reply if the AI is slow, missing or says something odd. */
  fallbacks: string[];
  /** Other ways forward, e.g. warm up one floor down. */
  actions: { label: string; onClick: () => void }[];
  /** Sent as soon as the sheet opens (e.g. "Why didn't it fit?"). */
  autoAsk?: string;
  onClose: () => void;
};

export function AskSheet({ context, messages, setMessages, chips, fallbacks, actions, autoAsk, onClose }: Props) {
  const t = useStrings();
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const fallbackIndex = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const asked = useRef(false);

  const ask = async (text: string) => {
    const q = text.trim().slice(0, 200);
    if (!q || busy) return;
    const next: ChatMessage[] = [...messages, { from: 'kid', text: q }];
    setMessages(next);
    setInput('');
    setBusy(true);
    const reply = await askAI(t.lang, context, next);
    const answer = reply ?? fallbacks[fallbackIndex.current++ % Math.max(fallbacks.length, 1)] ?? '';
    setMessages([...next, { from: 'ai', text: answer }]);
    setBusy(false);
  };

  useEffect(() => {
    if (autoAsk && !asked.current) {
      asked.current = true;
      void ask(autoAsk);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoAsk]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [messages.length, busy]);

  return (
    <div className="sheetBackdrop" onClick={onClose}>
      <div className={`sheet ${css.sheet}`} role="dialog" aria-modal aria-label={t.ui.askTitle} onClick={(e) => e.stopPropagation()}>
        <header className={css.head}>
          <h2 className={css.title}>{t.ui.askTitle}</h2>
          <button type="button" className="iconBtn" onClick={onClose} aria-label={t.ui.close}>
            <CloseIcon />
          </button>
        </header>

        <div className={css.log} aria-live="polite">
          {messages.length === 0 && !busy && <p className={css.empty}>{t.ui.askEmpty}</p>}
          {messages.map((m, i) => (
            <p key={i} className={m.from === 'kid' ? css.kid : css.ai}>
              {m.text}
            </p>
          ))}
          {busy && (
            <div className={css.thinking} aria-label={t.ui.thinking}>
              <svg viewBox="0 0 60 30" width="60" height="30" aria-hidden>
                <g className={css.rock}>
                  <rect x="6" y="8" width="48" height="4" rx="2" />
                  <circle cx="10" cy="18" r="5" />
                  <circle cx="50" cy="18" r="5" />
                </g>
                <path d="M26 30 L30 12 L34 30 Z" />
              </svg>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {!busy && (
          <div className={css.chips}>
            {chips.filter((c) => !messages.some((m) => m.from === 'kid' && m.text === c)).map((c) => (
              <button key={c} type="button" className={css.chip} onClick={() => ask(c)}>
                {c}
              </button>
            ))}
          </div>
        )}

        <form
          className={css.inputRow}
          onSubmit={(e) => {
            e.preventDefault();
            void ask(input);
          }}
        >
          <input
            className={css.input}
            value={input}
            maxLength={200}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.ui.askPlaceholder}
            aria-label={t.ui.askPlaceholder}
            enterKeyHint="send"
          />
          <button type="submit" className="btn btn-primary btn-small" disabled={busy || !input.trim()}>
            {t.ui.send}
          </button>
        </form>

        {actions.length > 0 && (
          <div className={css.actions}>
            {actions.map((a) => (
              <button key={a.label} type="button" className="linkBtn" onClick={a.onClick}>
                {a.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
