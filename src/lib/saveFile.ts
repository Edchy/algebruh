// Keeps the browser's storage and the project's save file (data/save.json, see server/save.ts)
// the same. The app itself only ever reads and writes localStorage; this runs beside it.
//
// - When the app opens, the file wins: whatever it holds replaces what this browser had
//   (the browser's own copy is first kept in data/backups). No file yet: this browser's
//   progress becomes the file.
// - While the app is open, every change is written to the file within a couple of seconds.
// - Any address with a ?question part (the dev previews, ?climb, ?nosave) leaves the file alone.

const PREFIX = 'algebra-spire/';
const EVERY_MS = 1500;
const RELOADS = 'algebra-spire-save-reloads';

type Keys = Record<string, string>;

function snapshot(): Keys {
  const keys: Keys = {};
  for (const k of Object.keys(localStorage).sort()) if (k.startsWith(PREFIX)) keys[k] = localStorage.getItem(k)!;
  return keys;
}
const same = (a: Keys, b: Keys) => JSON.stringify(a) === JSON.stringify(Object.fromEntries(Object.keys(b).sort().map((k) => [k, b[k]])));

const post = (url: string, keys: Keys) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(keys) });

/** Call once, before the app is drawn. Resolves when the browser holds what the file holds. */
export async function startSaveFile(): Promise<void> {
  if (location.search) return;
  let file: { exists: boolean; keys?: Keys };
  try {
    const res = await fetch('/api/save', { cache: 'no-store' });
    if (!res.ok) return;
    file = await res.json();
  } catch {
    return; // no server (a built copy): the browser's own storage is all there is
  }

  const local = snapshot();
  let sent = '';
  if (file.exists && file.keys) {
    if (!same(local, file.keys)) {
      // Never more than twice in a row, whatever goes wrong.
      const reloads = Number(sessionStorage.getItem(RELOADS) ?? 0);
      if (reloads < 2) {
        sessionStorage.setItem(RELOADS, String(reloads + 1));
        if (Object.keys(local).length) await post('/api/save/stash', local).catch(() => {});
        for (const k of Object.keys(local)) localStorage.removeItem(k);
        for (const [k, v] of Object.entries(file.keys)) localStorage.setItem(k, v);
        // Parts of the app have already read the old values; start again with the new ones.
        location.reload();
        return new Promise(() => {});
      }
    }
    sessionStorage.removeItem(RELOADS);
    sent = JSON.stringify(snapshot());
  }

  let busy = false;
  const save = async () => {
    const keys = snapshot();
    const now = JSON.stringify(keys);
    // Nothing new, or a browser with nothing in it and no file yet: nothing to write.
    if (busy || now === sent || (!sent && now === '{}')) return;
    busy = true;
    try {
      if ((await post('/api/save', keys)).ok) sent = now;
    } catch {
      // The server is away; try again on the next tick.
    }
    busy = false;
  };
  setInterval(save, EVERY_MS);
  // The last change before the tab closes.
  addEventListener('pagehide', () => {
    const keys = snapshot();
    const now = JSON.stringify(keys);
    if (now !== sent && (sent || now !== '{}')) navigator.sendBeacon('/api/save', new Blob([now], { type: 'application/json' }));
  });
  void save();
}
