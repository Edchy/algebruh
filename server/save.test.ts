import { describe, expect, it } from 'vitest';
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isKeys, makeSaveFile } from './save';

const dir = () => mkdtempSync(join(tmpdir(), 'spire-save-'));
const keys = {
  'algebra-spire/v2': JSON.stringify({ progress: { currentFloor: 3, history: [{ correct: true }] }, session: null }),
  'algebra-spire/xp': '120',
  'algebra-spire/lang': 'sv',
  'algebra-spire/odd': '1.0',
};

describe('the save file', () => {
  it('has nothing to read before the first save', () => {
    expect(makeSaveFile(dir()).read()).toBeNull();
  });

  it('gives back exactly the strings that were saved', () => {
    const s = makeSaveFile(dir());
    s.write(keys);
    expect(s.read()).toEqual(keys);
  });

  it('writes progress as readable JSON, not as a string inside a string', () => {
    const s = makeSaveFile(dir());
    s.write(keys);
    const onDisk = JSON.parse(readFileSync(s.file, 'utf8'));
    expect(onDisk.keys['algebra-spire/v2'].progress.currentFloor).toBe(3);
    expect(onDisk.keys['algebra-spire/xp']).toBe('120');
  });

  it('keeps the previous file once a day', () => {
    const d = dir();
    let day = '2026-12-04T10:00:00.000Z';
    const s = makeSaveFile(d, () => new Date(day));
    s.write({ 'algebra-spire/xp': '1' });
    s.write({ 'algebra-spire/xp': '2' });
    s.write({ 'algebra-spire/xp': '3' });
    expect(readdirSync(join(d, 'backups'))).toEqual(['save-2026-12-04.json']);
    expect(JSON.parse(readFileSync(join(d, 'backups', 'save-2026-12-04.json'), 'utf8')).keys['algebra-spire/xp']).toBe('1');
    day = '2026-12-05T08:00:00.000Z';
    s.write({ 'algebra-spire/xp': '4' });
    expect(JSON.parse(readFileSync(join(d, 'backups', 'save-2026-12-05.json'), 'utf8')).keys['algebra-spire/xp']).toBe('3');
  });

  it("stashes a browser's own copy without touching the file", () => {
    const d = dir();
    const s = makeSaveFile(d);
    s.write({ 'algebra-spire/xp': '9' });
    s.stash({ 'algebra-spire/xp': '5' });
    expect(s.read()).toEqual({ 'algebra-spire/xp': '9' });
    expect(readdirSync(join(d, 'backups')).some((f) => f.startsWith('browser-'))).toBe(true);
  });

  it('treats a broken file as no file', () => {
    const s = makeSaveFile(dir());
    s.write(keys);
    writeFileSync(s.file, '{ half a fi');
    expect(s.read()).toBeNull();
  });

  it('only accepts the app\'s own keys with string values', () => {
    expect(isKeys(keys)).toBe(true);
    expect(isKeys({ other: '1' })).toBe(false);
    expect(isKeys({ 'algebra-spire/xp': 1 })).toBe(false);
    expect(isKeys([])).toBe(false);
    expect(isKeys(null)).toBe(false);
  });
});
