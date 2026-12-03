import { useEffect, useState } from 'react';

// Read a card aloud with the browser's own voice. Nothing leaves the device.

const WORDS = {
  sv: { '−': ' minus ', '+': ' plus ', '·': ' gånger ', '÷': ' delat med ', '=': ' är lika med ', '☐': ' lådan ', '?': '?' },
  en: { '−': ' minus ', '+': ' plus ', '·': ' times ', '÷': ' divided by ', '=': ' equals ', '☐': ' the box ', '?': '?' },
} as const;

const hasSpeech = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/**
 * A voice worth listening to: the system's enhanced or premium voice, or an
 * online natural one. The plain built-in voices sound robotic, so without a
 * good voice the read-aloud button is not shown at all.
 */
export function goodVoice(lang: 'sv' | 'en'): SpeechSynthesisVoice | null {
  if (!hasSpeech()) return null;
  const good = /enhanced|premium|natural|förbättrad|google/i;
  return window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang) && good.test(v.name)) ?? null;
}

/** True once a good voice for `lang` is available (voices load a moment after the page). */
export function useCanSpeak(lang: 'sv' | 'en'): boolean {
  const [ok, setOk] = useState(() => goodVoice(lang) !== null);
  useEffect(() => {
    if (!hasSpeech()) return;
    const check = () => setOk(goodVoice(lang) !== null);
    check();
    window.speechSynthesis.addEventListener('voiceschanged', check);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', check);
  }, [lang]);
  return ok;
}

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
  const voice = goodVoice(lang);
  if (!voice) return;
  const u = new SpeechSynthesisUtterance(spoken(text, lang));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.95;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export const stopSpeaking = () => hasSpeech() && window.speechSynthesis.cancel();
