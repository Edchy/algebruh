import { describe, it, expect } from 'vitest';
import { explain, validateReply, type ExplainRequest } from './ai';

const req = (over: Partial<ExplainRequest['context']> = {}): ExplainRequest => ({
  lang: 'en',
  context: { floor: 'Undo plus', idea: '', picture: 'scale', stage: 'practice', on_screen: 'x + 5 = 12', solution: ['− 5 on both sides', 'x = 7'], answer: 7, hide_answer: true, ...over },
  messages: [{ from: 'kid', text: 'give me a hint' }],
});

describe('validateReply', () => {
  it('accepts a short reply that uses the problem numbers', () => {
    expect(validateReply('Take 5 off both pans of the scale. What is left next to x?', req())).toBeTruthy();
  });
  it('drops replies with numbers that are not in the problem', () => {
    expect(validateReply('Take 13 off both sides.', req())).toBeNull();
  });
  it('drops replies that give away the answer in practice', () => {
    expect(validateReply('x is 7 because 7 + 5 = 12.', req())).toBeNull();
  });
  it('catches the answer written as a word', () => {
    expect(validateReply('So x is seven.', req())).toBeNull();
    expect(validateReply('Då blir x sju.', { ...req(), lang: 'sv' })).toBeNull();
  });
  it('allows the answer when it is not hidden', () => {
    expect(validateReply('x is 7 because 7 + 5 = 12.', req({ hide_answer: false }))).toBeTruthy();
  });
  it('drops banned words, too-long text and non-strings', () => {
    expect(validateReply('It is easy, take 5 away.', req())).toBeNull();
    expect(validateReply('a'.repeat(500), req())).toBeNull();
    expect(validateReply(42, req())).toBeNull();
  });
});

describe('explain', () => {
  it('fails quietly when claude is not installed', async () => {
    process.env.CLAUDE_BIN = '/nonexistent/claude';
    const r = await explain({ ...req(), messages: [{ from: 'kid', text: `test ${Date.now()}` }] });
    expect(r.ok).toBe(false);
    delete process.env.CLAUDE_BIN;
  });
});
