import type { GeneratorConfig } from '../engine/generators';

export type Section = 'why' | 'box' | 'balance' | 'boxes' | 'belowZero';
export type Analogy = 'box' | 'scale' | 'bag' | 'numberLine' | 'debt';
export type FloorMode = 'pick' | 'yesNo' | 'answer' | 'solve';

/** A picture for a lesson card. Expressions are written as text and parsed. */
export type Visual =
  | { kind: 'box'; label?: string; reveal?: number }
  | { kind: 'boxes'; count: number; label?: string }
  | { kind: 'cup'; reveal?: number; marbles?: number }
  | { kind: 'scale'; left: string; right: string; x?: number; draw?: boolean; gone?: [number, number]; fresh?: [number, number] }
  | { kind: 'equation'; text: string }
  | { kind: 'pouch'; label?: string; marbles?: number; total?: number }
  /** A real-life picture (one emoji) with a hidden number tag. */
  | { kind: 'scene'; emoji: string; tag: string }
  | { kind: 'book' }
  /** A speech bubble; its text is floors[id].bubbles[i] in i18n. */
  | { kind: 'bubble'; i: number }
  /** A row of coins, chests and signs, read left to right. */
  | { kind: 'cardRow'; parts: CardPart[] }
  /** al-Khwarizmi (a drawing: nobody knows what he looked like). */
  | { kind: 'portrait' }
  /** The House of Wisdom in Baghdad. */
  | { kind: 'library' }
  /**
   * A number line with integer ticks. A dot at `start`; with `by`, `count`
   * jumps of `by` steps each (default 1 jump), landing on a second dot.
   */
  | { kind: 'numberLine'; start: number; by?: number; count?: number; from?: number; to?: number };

/**
 * coins: a row of n gold coins (new = they pop in, gone = taken away, faded).
 * chest: a locked treasure chest showing its label ('?' or a number).
 * hidden: a few greyed coins with a ?, for coins you did not see.
 * A plain string is a sign or a number: '+', '−', '=', '6'.
 */
export type CardPart =
  | { coins: number; tone?: 'new' | 'gone' }
  | { chest: string }
  | { hidden: true }
  /** Closed boxes (each hides x), marbles (plain numbers), and paper bags holding one box + marbles. */
  | { boxes: number; tone?: 'new' | 'gone' }
  | { marbles: number; tone?: 'new' | 'gone' }
  | { bags: number; marbles: number }
  | string;

/** The picture on the floor's node on the map. */
export type FloorIcon =
  | 'pouch' | 'pencil' | 'box' | 'x' | 'scale' | 'balance'
  | 'plus' | 'minus' | 'boxes' | 'share' | 'gift'
  | 'collect' | 'both' | 'bag' | 'bagScale' | 'thermo' | 'debt' | 'signs' | 'negX' | 'negBox';

/**
 * Card text lives in i18n under floors[id].cards[i]; this holds the picture.
 * A quiz card asks a question: its choices are floors[id].choices[i], and Next
 * appears once the kid taps the right one.
 */
export type LessonCard = { visual: Visual; quiz?: { answer: number } };

export type Floor = {
  id: number;
  section: Section;
  analogy: Analogy;
  mode: FloorMode;
  icon: FloorIcon;
  /** Draw the balance scale under each problem. */
  showScale?: boolean;
  lesson: LessonCard[];
  /** Replaces the generated worked example with picture cards (text: floors[id].watchCards). */
  watch?: LessonCard[];
  /** Used on floor 0 replays: a different analogy set. */
  altLesson?: LessonCard[];
  /** A fixed worked example: a generator with single-value ranges. */
  worked: GeneratorConfig;
  generator: GeneratorConfig;
  /** The next two steps up: after each right answer in a row the problems get harder and change form. */
  harder: [GeneratorConfig, GeneratorConfig];
  /** Allow typing a minus sign on the number pad (Section D only). */
  negatives?: boolean;
};
