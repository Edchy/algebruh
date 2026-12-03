// explain(): the ONLY place that talks to Claude. Today it spawns `claude -p`
// (your own login). Before opening the app to other families, swap the body
// of runClaude() for an Anthropic API call; nothing else needs to change.

import { spawn, type ChildProcessByStdio } from 'node:child_process';
import type { Readable, Writable } from 'node:stream';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { systemPrompt, userPrompt, type ChatMessage, type ExplainContext } from './prompts';

export const MODEL = process.env.SPIRE_MODEL ?? 'haiku';
const TIMEOUT_MS = 20_000;
const MAX_REPLY = 420;
const MAX_KID_TEXT = 200;

export type ExplainRequest = { lang: 'sv' | 'en'; context: ExplainContext; messages: ChatMessage[] };
export type ExplainResponse = { ok: true; reply: string; cached: boolean } | { ok: false; reason: string };

// ---------- cache (first questions only: chips and first messages repeat a lot) ----------

const CACHE_DIR = join(process.cwd(), '.cache');
const CACHE_FILE = join(CACHE_DIR, 'explain.json');
let cache: Record<string, string> | null = null;

function loadCache(): Record<string, string> {
  if (cache) return cache;
  try {
    cache = JSON.parse(readFileSync(CACHE_FILE, 'utf8'));
  } catch {
    cache = {};
  }
  return cache!;
}
function saveCache() {
  try {
    mkdirSync(CACHE_DIR, { recursive: true });
    writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 1));
  } catch {
    // A cache that can't be written is only slower.
  }
}
const cacheKey = (r: ExplainRequest) => createHash('sha256').update(JSON.stringify([MODEL, r.lang, r.context, r.messages])).digest('hex');

// ---------- validation: the AI never gets to say a different answer ----------

const WORDS: Record<string, number> = {};
[
  'noll ett två tre fyra fem sex sju åtta nio tio elva tolv tretton fjorton femton sexton sjutton arton nitton tjugo',
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty',
].forEach((list) => list.split(' ').forEach((w, i) => (WORDS[w] = i)));
WORDS['en'] = 1; // "en" (Swedish "one") is ambiguous with "an"; treat as 1, which is always allowed.

/** Numbers written as digits or as words ("sju", "seven"). */
const numbersIn = (s: string) => [
  ...(s.match(/-?\d+(?:[.,]\d+)?/g) ?? []).map((n) => Number(n.replace(',', '.'))),
  ...(s.toLowerCase().match(/[a-zåäö]+/g) ?? []).filter((w) => w in WORDS).map((w) => WORDS[w]),
];

export function validateReply(reply: unknown, req: ExplainRequest): string | null {
  if (typeof reply !== 'string') return null;
  const text = reply.trim();
  if (!text || text.length > MAX_REPLY) return null;
  if (/\b(wrong|easy|obviously|just|fel|lätt|uppenbarligen)\b/i.test(text)) return null;

  const contextText = JSON.stringify(req.context) + ' ' + req.messages.map((m) => m.text).join(' ');
  const allowed = new Set([...numbersIn(contextText).map(Math.abs), ...Array.from({ length: 11 }, (_, i) => i)]);
  if (numbersIn(text).some((n) => !allowed.has(Math.abs(n)))) return null;

  // Practice: don't hand over the answer unless it is already on screen.
  const { answer, hide_answer, on_screen } = req.context;
  if (hide_answer && typeof answer === 'number' && !numbersIn(on_screen).includes(answer) && numbersIn(text).includes(answer)) {
    return null;
  }
  return text;
}

function parseReply(raw: string): unknown {
  // `claude -p --output-format json` prints a list of events; the last "result" holds the text.
  let result: string | undefined;
  try {
    const d = JSON.parse(raw);
    const items = Array.isArray(d) ? d : [d];
    const r = items.filter((x) => x?.type === 'result').pop();
    if (!r || r.is_error) return null;
    result = r.result;
  } catch {
    return null;
  }
  if (typeof result !== 'string') return null;
  const json = result.match(/\{[\s\S]*\}/)?.[0];
  if (!json) return null;
  try {
    return JSON.parse(json).reply;
  } catch {
    return null;
  }
}

// ---------- the call ----------

let workDir: string | null = null;

function runClaude(system: string, prompt: string): Promise<string | null> {
  const cwd = (workDir ??= mkdtempSync(join(tmpdir(), 'spire-ai-')));
  return new Promise((resolve) => {
    const args = [
      '-p',
      '--model', MODEL,
      '--output-format', 'json',
      '--tools', '',
      '--system-prompt', system,
      '--no-session-persistence',
      '--disable-slash-commands',
      '--strict-mcp-config',
      '--setting-sources', '',
    ];
    let out = '';
    let done = false;
    const finish = (v: string | null) => {
      if (!done) {
        done = true;
        resolve(v);
      }
    };
    let child: ChildProcessByStdio<Writable, Readable, null>;
    try {
      // Arguments as an array, no shell. Runs in an empty folder so no project files are read.
      child = spawn(process.env.CLAUDE_BIN ?? 'claude', args, { cwd, stdio: ['pipe', 'pipe', 'ignore'] });
    } catch {
      return finish(null);
    }
    const timer = setTimeout(() => {
      child.kill('SIGKILL');
      finish(null);
    }, TIMEOUT_MS);
    child.on('error', () => finish(null));
    child.stdout.on('data', (d: Buffer) => (out += d.toString()));
    child.on('close', (code) => {
      clearTimeout(timer);
      finish(code === 0 ? out : null);
    });
    child.stdin.end(prompt);
  });
}

export async function explain(req: ExplainRequest): Promise<ExplainResponse> {
  const messages = req.messages
    .slice(-8)
    .map((m) => ({ from: m.from, text: String(m.text).slice(0, MAX_KID_TEXT) }));
  if (!messages.length || messages[messages.length - 1].from !== 'kid') return { ok: false, reason: 'no question' };
  const clean: ExplainRequest = { ...req, messages };

  const key = cacheKey(clean);
  const cacheable = messages.length === 1;
  if (cacheable && loadCache()[key]) return { ok: true, reply: loadCache()[key], cached: true };

  const raw = await runClaude(systemPrompt(req.lang), userPrompt(req.context, messages));
  if (!raw) return { ok: false, reason: 'no reply' };
  const reply = validateReply(parseReply(raw), clean);
  if (!reply) return { ok: false, reason: 'invalid reply' };

  if (cacheable) {
    loadCache()[key] = reply;
    saveCache();
  }
  return { ok: true, reply, cached: false };
}
