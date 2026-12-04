// The collectible cards and how they drop. Clearing a floor's door gives one card,
// picked by chance: higher floors make the rarer kinds more likely, never certain.

export const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'mythic', 'legendary'] as const;
/** `ultimate` is the one secret card; it is not part of the normal table. */
export type Rarity = (typeof RARITIES)[number] | 'ultimate';

export type Card = {
  id: number;
  name: string;
  rarity: Rarity;
  /** What it does, in one line. */
  trait: { sv: string; en: string };
  /** A picture in public/cards; until it exists the drawn creature is shown. */
  art?: string;
};

// Ids are the position in this list and are stable: saved collections refer to them.
// Common to epic are kinds of creature: he can own any number of each, like doubles in any
// card game. Mythic and legendary are heroes with names of their own, and there is only one
// of each. One card, number 30, is the secret one.
const BY_ID: [name: string, rarity: Rarity, sv: string, en: string][] = [
  ['Kaninbandit', 'common', 'Dyker upp i flock.', 'Shows up in packs.'], // 0
  ['Gruvmullvad', 'common', 'Gräver sig ner under noll.', 'Digs down below zero.'], // 1
  ['Ekorrspanare', 'common', 'Lägger alltid undan en till.', 'Always puts one more away.'], // 2
  ['Goblinspanare', 'common', 'Har noll koll.', 'Has zero clue.'], // 3
  ['Bråkstake', 'uncommon', 'Halva är täljare, resten nämnare.', 'Half is the top, the rest the bottom.'], // 4
  ['Rävtjuv', 'common', 'Tar lika mycket från båda sidor.', 'Takes the same from both sides.'], // 5
  ['Primat', 'uncommon', 'Går bara att dela med 1 och sig själv.', 'Only divides by 1 and itself.'], // 6
  ['Dvärgvakt', 'common', 'Fyra hörn, inga problem.', 'Four corners, no problems.'], // 7
  ['Skrotbjörn', 'common', 'Tar det som blir över.', 'Takes whatever is left over.'], // 8
  ['Parallama', 'uncommon', 'Möter aldrig sin tvilling.', 'Never meets its twin.'], // 9
  ['Hippotenusa', 'uncommon', 'Tar alltid den längsta sidan.', 'Always takes the longest side.'], // 10
  ['Paddköpman', 'common', 'Räknar ihop allt den ser.', 'Adds up everything it sees.'], // 11
  ['Sir Kel', 'uncommon', 'Har aldrig hittat ett hörn.', 'Has never found a corner.'], // 12
  ['Kommatomte', 'uncommon', 'Flyttar kommatecknet när ingen ser.', 'Moves the decimal point when nobody looks.'], // 13
  ['Spiralsnigel', 'rare', '1, 1, 2, 3, 5, 8 …', '1, 1, 2, 3, 5, 8 …'], // 14
  ['Satyrbard', 'rare', 'Spelar bara på tre strängar.', 'Only plays on three strings.'], // 15
  ['Trollalkemist', 'epic', 'Blandar tills det blir lika på båda sidor.', 'Mixes until both sides are equal.'], // 16
  ['Varulvsprins', 'epic', 'Dubblar sin styrka varje fullmåne.', 'Doubles his strength every full moon.'], // 17
  ['Al-Khwarizmi', 'mythic', 'Han som kom på algebra.', 'The one who came up with algebra.'], // 18
  ['Pi-raten', 'legendary', '3,14159 … och han kan alla decimaler.', '3.14159 … and he knows every digit.'], // 19
  ['Hundväpnare', 'common', 'Hittar alltid det som fattas till tio.', 'Always finds what is missing to ten.'], // 20
  ['Grottfladdermus', 'common', 'Kommer aldrig i jämnt antal.', 'Never comes in even numbers.'], // 21
  ['Vampyrgreve', 'uncommon', 'Rör sig bara längs axlarna.', 'Only moves along the axes.'], // 22
  ['Roten ur Ondo', 'uncommon', 'Roten till allt ont. Och till nio.', 'The root of all evil. And of nine.'], // 23
  ['Stjärnalv', 'rare', 'Mäter vinklar mellan stjärnor.', 'Measures angles between stars.'], // 24
  ['Uggletrollkarl', 'rare', 'Vrider på problemet tills det går.', 'Turns the problem until it works.'], // 25
  ['Stengolem', 'rare', 'Allt börjar med en punkt.', 'Everything starts with a point.'], // 26
  ['Urverksfe', 'epic', 'Gör samma sak igen, exakt likadant.', 'Does the same thing again, exactly the same.'], // 27
  ['Sfinx', 'epic', 'Släpper bara förbi den som löser gåtan.', 'Only lets the one who solves the riddle pass.'], // 28
  ['Ramanujan', 'mythic', 'Såg formlerna i sina drömmar.', 'Saw the formulas in his dreams.'], // 29
  ['Algebruh', 'ultimate', 'Bruh.', 'Bruh.'], // 30
  ['Hypatia', 'mythic', 'Läste stjärnorna med matte.', 'Read the stars with maths.'], // 31
  ['Pythagoras', 'mythic', 'a² + b² = c². Varje gång.', 'a² + b² = c². Every time.'], // 32
  ['Arkimedes', 'mythic', 'Heureka!', 'Eureka!'], // 33
  ['Lovelace', 'mythic', 'Skrev det första programmet.', 'Wrote the first program.'], // 34
  ['Newton', 'legendary', 'Äpplet föll. Resten är historia.', 'The apple fell. The rest is history.'], // 35
  ['Gauss', 'legendary', 'Räknade ihop 1 till 100 på en minut.', 'Added 1 to 100 in a minute.'], // 36
  ['Euler', 'legendary', 'Fick e, i och π i samma mening.', 'Got e, i and π into one sentence.'], // 37
];

/** Cards whose picture exists in public/cards (card-NN.png); the rest show a drawn stand-in. */
const DRAWN = new Set<number>([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]);
const art = (id: number) => (DRAWN.has(id) ? `/cards/card-${String(id).padStart(2, '0')}.png` : undefined);

const ALL: Card[] = BY_ID.map(([name, rarity, sv, en], id) => ({ id, name, rarity, trait: { sv, en }, art: art(id) }));
/** The secret card. One chance in ten thousand on every drop, on any floor. */
export const ULTIMATE: Card = ALL[30];
export const ULTIMATE_CHANCE = 0.0001;
/** Every card that drops the normal way. */
export const CARDS: Card[] = ALL.filter((c) => c !== ULTIMATE);
/** A hero: one of a kind, he can only ever have one. */
export const isUnique = (c: Card) => c.rarity === 'mythic' || c.rarity === 'legendary' || c.rarity === 'ultimate';

export const getCard = (id: number): Card | undefined => ALL[id];

const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));

/**
 * The chance of each rarity when floor `floor` (0 = the first) is cleared; the six add up to 1.
 * Mythic cannot drop below floor 9 and legendary not below floor 14, and both stay rare at the top.
 */
export function dropTable(floor: number, topFloor = 19): Record<(typeof RARITIES)[number], number> {
  const t = floor / topFloor;
  const w = {
    common: lerp(62, 28, t),
    uncommon: lerp(28, 30, t),
    rare: lerp(9, 22, t),
    epic: lerp(1, 12, t),
    mythic: floor < 8 ? 0 : lerp(0.5, 6, (floor - 8) / (topFloor - 8)),
    legendary: floor < 13 ? 0 : lerp(0.3, 2, (floor - 13) / (topFloor - 13)),
  };
  const sum = Object.values(w).reduce((a, b) => a + b, 0);
  return Object.fromEntries(Object.entries(w).map(([k, v]) => [k, v / sum])) as Record<(typeof RARITIES)[number], number>;
}

/**
 * The card for clearing `floor`. Kinds of creature can come again and again. A hero he already
 * has never comes twice: another hero of that rarity comes instead, and when he has them all
 * the roll steps down one rarity.
 */
export function rollCard(floor: number, owned: Record<number, number>, rng: () => number = Math.random): Card {
  if (rng() < ULTIMATE_CHANCE && !owned[ULTIMATE.id]) return ULTIMATE;
  const table = dropTable(floor);
  let r = rng();
  let at = 0;
  for (; at < RARITIES.length - 1; at++) if ((r -= table[RARITIES[at]]) < 0) break;
  for (; at >= 0; at--) {
    const pool = CARDS.filter((c) => c.rarity === RARITIES[at] && !(isUnique(c) && owned[c.id]));
    if (pool.length) return pool[Math.floor(rng() * pool.length)];
  }
  return CARDS[0];
}
