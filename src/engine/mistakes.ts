// Mistake types the engine can detect. The type (not the kid's text) is what
// later goes to the AI, so explanations target the real misunderstanding.

export type MistakeType =
  | 'sameOperation' // x + 3 = 7, kid adds 3 instead of subtracting
  | 'wrongLayer' // 2x + 1 = 9, divides before removing the + 1
  | 'unhelpfulMove' // a move that doesn't undo anything next to x
  | 'stoppedEarly' // 2x + 1 = 9 → 8: one layer undone, one left
  | 'forgotBag' // 3(x + 2) → 3x + 2
  | 'signSlip' // answer has the wrong sign
  | 'minusMinus' // 4 − (−6) → −2 or 2
  | 'mixedTerms' // 2x + 3x + 4 → 9x: numbers added to boxes
  | 'multiplied' // 2x + 3x → 6x: boxes multiplied instead of added
  | 'storyEquation' // a story written as an equation that does not say the same thing
  | 'arithmeticSlip'; // anything else

export const MISTAKE_TYPES: MistakeType[] = [
  'sameOperation', 'wrongLayer', 'unhelpfulMove', 'stoppedEarly',
  'forgotBag', 'signSlip', 'minusMinus', 'mixedTerms', 'multiplied', 'storyEquation', 'arithmeticSlip',
];

export type Trap = { value: number; mistake: MistakeType };

export type AnswerCheck = { correct: true } | { correct: false; mistake: MistakeType };

export function classifyAnswer(p: { answer: number; traps: Trap[] }, given: number): AnswerCheck {
  if (given === p.answer) return { correct: true };
  const trap = p.traps.find((t) => t.value === given);
  if (trap) return { correct: false, mistake: trap.mistake };
  if (p.answer !== 0 && given === -p.answer) return { correct: false, mistake: 'signSlip' };
  return { correct: false, mistake: 'arithmeticSlip' };
}
