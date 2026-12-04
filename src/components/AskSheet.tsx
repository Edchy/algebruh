import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons';
import { MageFace } from './MageFace';
import { askAI, type ChatMessage, type ExplainContext } from '../ai/client';
import { useStrings } from '../i18n';
import { babble } from '../lib/sound';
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

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** How long the mage takes over one character: a breath after a sentence, a short one after a comma. */
const pace = (ch: string) => (/[.!?:]/.test(ch) ? 260 : ch === ',' ? 130 : 26);

/** The help sheet: the child asks, and the tower's mage answers in his own chirping voice. */
export function AskSheet({ context, messages, setMessages, chips, fallbacks, actions, autoAsk, onClose }: Props) {
  const t = useStrings();
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  // The answer he is saying right now: which message, and how many characters are out.
  const [saying, setSaying] = useState<{ i: number; n: number } | null>(null);
  const fallbackIndex = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const asked = useRef(false);
  // His own question comes first; the ready-made ones are shortcuts under the field.
  const fresh = messages.length === 0 && !busy && !autoAsk;
  const open = chips.filter((c) => !messages.some((m) => m.from === 'kid' && m.text === c));

  const ask = async (text: string) => {
    const q = text.trim().slice(0, 200);
    if (!q || busy) return;
    const next: ChatMessage[] = [...messages, { from: 'kid', text: q }];
    setMessages(next);
    setSaying(null);
    setInput('');
    setBusy(true);
    const reply = await askAI(t.lang, context, next);
    const answer = reply ?? fallbacks[fallbackIndex.current++ % Math.max(fallbacks.length, 1)] ?? '';
    setMessages([...next, { from: 'ai', text: answer }]);
    if (!calm()) setSaying({ i: next.length, n: 0 });
    setBusy(false);
  };

  useEffect(() => {
    if (autoAsk && !asked.current) {
      asked.current = true;
      void ask(autoAsk);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoAsk]);

  // One character at a time, with a chirp on every other letter.
  const spoken = saying ? messages[saying.i]?.text : undefined;
  useEffect(() => {
    if (!saying) return;
    if (spoken === undefined || saying.n >= spoken.length) return setSaying(null);
    const ch = spoken[saying.n];
    if (saying.n % 2 === 0 && /\p{L}|\d/u.test(ch)) babble(ch);
    const timer = setTimeout(() => setSaying({ i: saying.i, n: saying.n + 1 }), pace(ch));
    return () => clearTimeout(timer);
  }, [saying, spoken]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [messages.length, busy]);

  // His mouth is hidden, so his eyes do the talking: they flare on every other group of letters.
  const mood = saying && Math.floor(saying.n / 3) % 2 === 0 ? 'talk' : 'idle';

  return (
    <div className="sheetBackdrop" onClick={onClose}>
      <div className={`sheet ${css.sheet}`} role="dialog" aria-modal aria-label={t.ui.askTitle} onClick={(e) => e.stopPropagation()}>
        <header className={css.head}>
          <MageFace size={64} />
          <h2 className={css.title}>{t.ui.askTitle}</h2>
          <button type="button" className="iconBtn" onClick={onClose} aria-label={t.ui.close}>
            <CloseIcon />
          </button>
        </header>

        {!fresh && (
          // A tap anywhere in the log lets him finish at once.
          <div className={css.log} aria-live="polite" onClick={() => setSaying(null)}>
            {messages.map((m, i) =>
              m.from === 'kid' ? (
                <p key={i} className={css.kid}>
                  {m.text}
                </p>
              ) : (
                // The whole answer is there from the start, so the bubble keeps its size; what he has not said yet is unseen.
                <div key={i} className={css.mageRow}>
                  <MageFace mood={saying?.i === i ? mood : 'idle'} size={40} />
                  <p className={css.ai}>
                    {saying?.i === i ? (
                      <>
                        {m.text.slice(0, saying.n)}
                        <span className={css.unsaid}>{m.text.slice(saying.n)}</span>
                      </>
                    ) : (
                      m.text
                    )}
                  </p>
                </div>
              ),
            )}
            {busy && (
              <div className={css.mageRow}>
                <MageFace mood="think" size={40} />
                <p className={`${css.ai} ${css.thinking}`} aria-label={t.ui.thinking}>
                  <i />
                  <i />
                  <i />
                </p>
              </div>
            )}
            <div ref={endRef} />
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
            autoFocus={fresh}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.ui.askPlaceholder}
            aria-label={t.ui.askPlaceholder}
            enterKeyHint="send"
          />
          <button type="submit" className="btn btn-primary btn-small" disabled={busy || !input.trim()}>
            {t.ui.send}
          </button>
        </form>

        {!busy && open.length > 0 && (
          <div className={css.chips}>
            {open.map((c) => (
              <button key={c} type="button" className={css.chip} onClick={() => ask(c)}>
                {c}
              </button>
            ))}
          </div>
        )}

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
