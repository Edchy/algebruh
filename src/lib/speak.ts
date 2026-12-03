// Read a card aloud with the browser's own voice. Nothing leaves the device.

const WORDS = {
  sv: { '−': ' minus ', '+': ' plus ', '·': ' gånger ', '÷': ' delat med ', '=': ' är lika med ', '☐': ' lådan ', '?': '?' },
  en: { '−': ' minus ', '+': ' plus ', '·': ' times ', '÷': ' divided by ', '=': ' equals ', '☐': ' the box ', '?': '?' },
} as const;

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Turn maths signs into words, so "2x + 3 = 7" is read the way a teacher says it. */
export function spoken(text: string, lang: 'sv' | 'en'): string {
  const w = WORDS[lang] as Record<string, string>;
  return text
    .replace(/(\d)x/g, '$1 x')
    .replace(/[−+·÷=☐]/g, (c) => w[c] ?? c)
    .replace(/\s+/g, ' ')
    .trim();
}

export function speak(text: string, lang: 'sv' | 'en') {
  if (!canSpeak()) return;
  const u = new SpeechSynthesisUtterance(spoken(text, lang));
  u.lang = lang === 'sv' ? 'sv-SE' : 'en-GB';
  u.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export const stopSpeaking = () => canSpeak() && window.speechSynthesis.cancel();
