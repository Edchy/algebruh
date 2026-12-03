// The browser never talks to Claude: it asks our own server, which runs explain().

import type { ChatMessage, ExplainContext } from '../../server/prompts';

export type { ChatMessage, ExplainContext };

/** Returns the AI's reply, or null on any problem (the caller shows a static hint). */
export async function askAI(lang: 'sv' | 'en', context: ExplainContext, messages: ChatMessage[]): Promise<string | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 22_000);
  try {
    const res = await fetch('/api/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, context, messages }),
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.ok && typeof data.reply === 'string' ? data.reply : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
