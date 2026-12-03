---
version: 1
slug: "src-styles-css"
primary_target: "src/styles.css"
related_targets: []
---

# Play screens (lesson, practice, solve, door, bike module, map)

Scope: every screen of the app; visitor mode Operate. Audience: one child, 9 to 13, on a laptop. Job: understand one step, type one answer. Constraints: not childish, not school-like, not busy; small quiet sounds with an off switch; no points or streaks.

## Direction contract

THESIS: The category standard for learning apps, played straight at the level of Brilliant: one thing to do per screen, picture on the left, keypad on the right. Refuses the loud mascot-and-confetti version of the same standard.

OWN-WORLD: Pure white ground, near-black ink, cool greys for keys and lines, one warm red (#D93A1E, darkened from the sketch's #E5482D so white button text reaches 4.6:1) used only for the main action, the current selection and the thing about to change. Rounded sans (Figtree), medium weights, small sizes. Keys are white with a thin grey border and a slightly deeper bottom edge. Drawings are ink lines with red marbles.

STORY: He sees the picture and the equation, reads one short sentence, types his move, and gets a specific answer back.

FIRST VIEWPORT: Top bar with close, a thin progress bar and Ask. Left two thirds: equation and scale (and the card's sentence on lesson cards); on solve screens the question sits above the keys on the right. Right third: operation keys, typed move, number keys, one wide red button at the bottom. A slim column of floor dots on the far left.

FORM: The standing exit (category standard), chosen by the user after two hands. seed:31afecba74349bb7; pinned by the user: "lets do The category standard but with a different color palette"; palette "White + ink + one red"; benchmark "Brilliant".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature interaction: a key press dips and springs back within 120 ms with a soft tap sound; a right answer settles the scale level with a gentle two-note tone. Motion grammar: short exponential ease-out, 120 to 320 ms, nothing loops. Stated exceptions: the scale's wobble on a wrong move (900 ms, a physical swing) and the floor marker's climb (900 ms).
