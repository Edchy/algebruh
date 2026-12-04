# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
One child, about 9 to 13, learning algebra at home with a parent nearby. He plays mostly on a laptop or desktop (mouse and keyboard), in short sessions. He likes Pokémon cards. The parent built the app, checks progress in a grown-ups view, and is the only other user. Local only; not a public product.

## Product Purpose
Teach algebra from "a hidden number" up to equations with negative numbers and brackets, one floor of a tower at a time. Success is that the child understands each step well enough to do it himself, and wants to come back.

## Positioning
Every idea is shown as a concrete picture first (a scale, boxes, marbles, bags, a number line, bikes) and the symbols grow out of that picture. The child acts on the picture and types every answer himself; nothing is picked from a list when it can be typed.

## Operating Context
A tower map with 20 floors. Each floor runs lesson cards, a worked example, practice, and a door of five problems; passing the door climbs one floor and drops one collectible card by chance (30 cards in six rarities, rarer ones more likely on higher floors, plus one secret card at 1 in 10,000). Cleared floors can be played again from the map. A separate extra module ("Cyklarna") can be started at any time. Equations are solved on a balance scale by choosing an operation and typing a number. There is an "Ask" sheet for help and a grown-ups page with results per floor.

## Capabilities and Constraints
- React + Vite + TypeScript, CSS modules; runs locally in a browser.
- Swedish by default, English as an option.
- Answers are typed on on-screen keypads (numbers, expressions, equations); a physical keyboard also works.
- Terms the app uses: "ta bort" (never "ångra"), "få x ensamt", "låda" for x, "påse" for brackets, "gångra" for multiply.
- No read-aloud voice for lesson text (removed on request; do not add back). One short recorded clip is wanted as a joke (asked for 2026-12-04): "bruh" on a wrong answer; the file is in `public/sounds`, same off switch. A second clip on the welcome screen was removed on request the same day.
- Small quiet sound effects are wanted (soft taps, a gentle tone on a right answer) with an off switch (built: `src/lib/sound.ts`, switch on the map).
- Creatures on the cards are original drawings, not existing characters.

## Brand Commitments
Name: Algebruh (renamed by the user 2026-12-04; earlier Algebratornet / Algebra Spire). The tower, the balance scale and the al-Khwarizmi history cards stay. Voice: plain, exact, encouraging; one or two short sentences per card; names the exact numbers and why.

Look (chosen 2026-12-03): the familiar clean learning-app standard, at the level of Brilliant; white, near-black and one red; small, quiet and minimal. Loud, large designs were rejected. On 2026-12-04 the user asked for more colour with a job: green for right and go, blue for math signs, gold for points and x, red for delete and marbles.

## Evidence on Hand
The full running app: 20 floors of lesson content in two languages, the bike module, 20 creature drawings, and a self-play script that climbs the whole tower. No test data from other children.

## Product Principles
1. Clear at every step: say what happens to the exact numbers on screen, never a bare rule.
2. Concrete first: the picture comes before the symbol, and the rule comes after the child has done it.
3. Effort is real: he types answers; feedback is specific on a right answer and gives one constructive nudge on a miss.
4. Fun and rewarding to click (changed by the user 2026-12-04, replacing the earlier "calm, no points" rule): points, a streak counter, sparks on a right answer, green for right, confetti when a floor is cleared. Still no timers and no punishment for a miss.
5. Not childish, not school-like, not busy: it should feel made for him, with one thing to do per screen.

## Accessibility & Inclusion
Large touch and click targets, readable type at arm's length, motion that respects the reduced-motion setting, and colour never the only signal for right or wrong.
