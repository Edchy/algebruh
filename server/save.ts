// The save file: everything the app keeps (progress, points, cards, settings) in one file
// in the project, data/save.json. The browser still works from its own storage; this file
// is the copy that survives a cleared browser and follows the child to another browser.
//
// GET  /api/save         -> { exists, keys }
// POST /api/save         -> writes the file (PUT works too)
// POST /api/save/stash   -> keeps a browser's own copy in data/backups before the file replaces it

import type { IncomingMessage, ServerResponse } from 'node:http';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const PREFIX = 'algebra-spire/';
const MAX_BODY = 1_000_000;
const KEEP_BACKUPS = 30;

/** What the browser keeps: storage key -> the exact string stored under it. */
export type Keys = Record<string, string>;

export function isKeys(v: unknown): v is Keys {
  return !!v && typeof v === 'object' && !Array.isArray(v) && Object.entries(v).every(([k, s]) => k.startsWith(PREFIX) && typeof s === 'string');
}

// In the file, a value that is JSON for an object or a list is written as that object, so a
// person can read the file. It goes back to the exact same string when read.
const open = (s: string): unknown => {
  try {
    const v = JSON.parse(s);
    return v && typeof v === 'object' && JSON.stringify(v) === s ? v : s;
  } catch {
    return s;
  }
};
const shut = (v: unknown): string => (typeof v === 'string' ? v : JSON.stringify(v));

export function makeSaveFile(dir: string, now: () => Date = () => new Date()) {
  const file = join(dir, 'save.json');
  const backups = join(dir, 'backups');
  const stamp = () => now().toISOString().replace(/[:.]/g, '-');

  function prune() {
    const old = readdirSync(backups).filter((f) => f.endsWith('.json')).sort().reverse().slice(KEEP_BACKUPS);
    for (const f of old) unlinkSync(join(backups, f));
  }

  return {
    file,
    read(): Keys | null {
      try {
        const data = JSON.parse(readFileSync(file, 'utf8'));
        return Object.fromEntries(Object.entries(data.keys as Record<string, unknown>).map(([k, v]) => [k, shut(v)]));
      } catch {
        return null;
      }
    },
    write(keys: Keys) {
      mkdirSync(backups, { recursive: true });
      // The first save of each day keeps yesterday's file, so a mistake (or "start over") can be taken back.
      const daily = join(backups, `save-${now().toISOString().slice(0, 10)}.json`);
      if (existsSync(file) && !existsSync(daily)) copyFileSync(file, daily);
      const sorted = Object.fromEntries(Object.keys(keys).sort().map((k) => [k, open(keys[k])]));
      // Written beside the file and moved into place, so a crash never leaves half a file.
      writeFileSync(`${file}.tmp`, JSON.stringify({ savedAt: now().toISOString(), keys: sorted }, null, 1));
      renameSync(`${file}.tmp`, file);
      prune();
    },
    stash(keys: Keys) {
      mkdirSync(backups, { recursive: true });
      writeFileSync(join(backups, `browser-${stamp()}.json`), JSON.stringify({ savedAt: now().toISOString(), keys }, null, 1));
      prune();
    },
  };
}

// SPIRE_DATA points a test server at a folder of its own, away from the real save file.
const store = makeSaveFile(process.env.SPIRE_DATA ?? join(process.cwd(), 'data'));

export async function handleSave(req: IncomingMessage, res: ServerResponse) {
  const send = (status: number, body: unknown) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(body));
  };
  const stash = (req.url ?? '').startsWith('/stash');
  if (req.method === 'GET' && !stash) {
    const keys = store.read();
    return send(200, keys ? { exists: true, keys } : { exists: false });
  }
  if (req.method !== 'POST' && req.method !== 'PUT') return send(405, { ok: false });

  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BODY) return send(413, { ok: false });
  }
  let keys: unknown;
  try {
    keys = JSON.parse(raw);
  } catch {
    return send(400, { ok: false });
  }
  if (!isKeys(keys)) return send(400, { ok: false });
  try {
    if (stash) store.stash(keys);
    else store.write(keys);
    send(200, { ok: true });
  } catch {
    send(500, { ok: false });
  }
}
