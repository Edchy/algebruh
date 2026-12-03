// POST /api/explain. Mounted into the Vite dev server (see vite.config.ts),
// so `npm run dev` runs the app and the AI route together.

import type { IncomingMessage, ServerResponse } from 'node:http';
import { explain, type ExplainRequest } from './ai';

const MAX_BODY = 20_000;

export async function handleExplain(req: IncomingMessage, res: ServerResponse) {
  const send = (status: number, body: unknown) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(body));
  };
  if (req.method !== 'POST') return send(405, { ok: false, reason: 'POST only' });

  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BODY) return send(413, { ok: false, reason: 'too big' });
  }
  let body: ExplainRequest;
  try {
    body = JSON.parse(raw);
    if (!body?.context || !Array.isArray(body.messages) || (body.lang !== 'sv' && body.lang !== 'en')) throw new Error();
  } catch {
    return send(400, { ok: false, reason: 'bad request' });
  }
  // The kid never sees an error: a failed call is a normal "ok: false" answer.
  send(200, await explain(body));
}
