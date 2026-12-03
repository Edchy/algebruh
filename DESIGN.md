---
name: Algebra Spire
description: A calm algebra tower for one child; white, near-black ink and one red.
colors:
  accent: "#d93a1e"
  accent-hover: "#cf3519"
  accent-edge: "#b22d15"
  accent-soft: "#fdece8"
  on-accent: "#ffffff"
  bg: "#ffffff"
  surface: "#f5f5f4"
  ink: "#17181a"
  ink-soft: "#5e6166"
  ink-faint: "#a3a6ab"
  line: "#dcdddf"
  line-deep: "#c3c5c9"
typography:
  display:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.2vw, 60px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  entry:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    fontFeature: "tnum"
  headline:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.4
  title:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  key:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
  button:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
  label:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
rounded:
  bar: "3px"
  key: "12px"
  panel: "16px"
  sheet: "20px"
  full: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  column: "80px"
components:
  button:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.key}"
    padding: "0 20px"
    height: "48px"
  button-hover:
    backgroundColor: "{colors.surface}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button}"
    rounded: "{rounded.key}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  key:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.key}"
    rounded: "{rounded.key}"
    height: "54px"
  key-hover:
    backgroundColor: "{colors.surface}"
  key-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.key}"
    height: "54px"
  pill:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sheet}"
    padding: "0 14px"
    height: "40px"
  icon-button:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.full}"
    size: "44px"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "0 16px"
    height: "48px"
  feedback-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.panel}"
    padding: "24px"
    width: "520px"
  hint-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "14px 18px"
  sheet:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "28px 24px 32px"
    width: "520px"
  chat-bubble-child:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.panel}"
    padding: "12px 16px"
  chat-bubble-helper:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "12px 16px"
  creature-card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    width: "200px"
    height: "250px"
---

# Design System: Algebra Spire

## Overview

**Creative North Star: "The Clear Desk"**

A white desk with one thing on it. Each screen holds a picture, one short sentence and one place to act. The system is the familiar clean learning-app standard, played straight: white ground, near-black ink, cool greys for keys and lines, and a single red that marks where to act. Everything is small, quiet and medium-weight; nothing competes with the equation.

The picture and the keypad are the two fixed objects. On a wide screen the picture sits on the left and the keys on the right, and the left never moves when the right changes height. Drawings (scale, boxes, bags, bikes, scenes, the tower) are ink lines on white with red only on the thing that counts: the marbles, the hidden number, the jump on the number line.

Loud, large and many-coloured designs were rejected by the user. There are no points, streaks, timers or flashing rewards, and no read-aloud voice.

**Key Characteristics:**
- One ground (white), one ink, one red; greys only for keys, lines and quiet panels.
- One thing to do per screen; one red control at a time.
- Keys are white with a thin grey border and a 2px deeper bottom edge; they dip when pressed.
- Right and wrong are never told by colour: right is ink with a drawn check, "not yet" is a neutral grey panel.
- Ink-line drawings with red marbles; the same round line in icons, scenes and the tower.
- Short ease-out motion, 120 to 320 ms; small synthesized sounds with an off switch.

## Colors

White and near-black carry everything; one warm red points at the action.

### Primary
- **Signal Red** (`accent`): the main button, the selected operation key, the current floor (map disc, rail marker, transition marker), and the counted thing inside a drawing (marbles, the revealed number, the number-line jump). White text on it reaches 4.6:1, so button labels on red stay at 17px semibold or larger.
- **Signal Red, pressed-in** (`accent-hover`): hover and active fill of a red control.
- **Signal Red, edge** (`accent-edge`): the 2px bottom edge under a red key or button. Never a fill.
- **Red Wash** (`accent-soft`): text selection and the pressed state of an equation choice. Not a panel colour.
- **On Red** (`on-accent`): text and icons on Signal Red.

### Neutral
- **Paper White** (`bg`): the page, every key, every card, every drawing's fill. The source also names it `--paper`; both are the same white.
- **Quiet Panel** (`surface`): feedback panels, hint cards, the helper's chat bubble, hover fill of white controls, covered or unknown things in drawings (tarp, bag, card back). The source's `--warm` ("not yet" panel) is this same grey.
- **Ink** (`ink`): text, drawing lines, the progress fill, the right-answer state, the child's chat bubble, the focus ring.
- **Soft Ink** (`ink-soft`): secondary text and quiet links; 6.2:1 on white, 5.7:1 on Quiet Panel.
- **Faint Ink** (`ink-faint`): decorative only (the dotted path ahead on the map). Never text.
- **Line** (`line`): 1.5px borders of keys and pills, dividers, the progress track, locked and not-yet-built outlines.
- **Deep Line** (`line-deep`): the bottom edge of a white key, done dots, empty-entry placeholders, link underlines.

### Named Rules
**The Act-Here Rule.** Red means "act here" or "this is the thing that changes". One red control per screen. Red is never a decoration, a heading colour or a panel.

**The Ink-Is-Right Rule.** A right answer turns ink-black with a drawn check. A miss turns grey with a strike-through. Red and green never say right or wrong.

**The Neutral Miss Rule.** The "not yet" panel is the same quiet grey as any other panel. Nothing about a miss is alarming.

## Typography

**Display Font:** Figtree (with ui-rounded, system-ui, sans-serif), self-hosted variable woff2, weights 300 to 900
**Body Font:** Figtree (same family; one family for everything)

**Character:** A friendly rounded sans at medium weights. Sizes are modest; the equation is the only large thing on a screen.

### Hierarchy
- **Display** (600, clamp(40px, 5.2vw, 60px), 1.15, -0.01em, tabular figures, no wrap): the equation. Steps down to 34px inside worked steps and 22px medium Soft Ink for a previous line.
- **Entry** (600, 40px; 36px in the move picker, 32px compact, 28px for expressions; tabular figures): what the child has typed, sitting on a 2px ink underline.
- **Headline** (700, 28px, -0.01em): welcome and page titles; 26px in the floor preview sheet, 20px in the map's top bar.
- **Lead** (500, 24px, 1.4, max 26ch): the one sentence on a lesson or story card.
- **Title** (600, 20px): the question, the feedback title, a sheet's question.
- **Body** (400, 18px, 1.5): base text. Play-screen sentences run 19 to 20px, capped at 30 to 32ch and balanced.
- **Key** (500, 22px; 26px for operation keys and big choices): characters on keypad keys.
- **Button** (600, 17px; 16px small): button labels.
- **Label** (500 to 600, 15px; 13 to 14px for table heads and counters): pills, top-bar links, floor numbers, in Soft Ink unless it is a control.

### Named Rules
**The Tabular Rule.** Every number that can change (equation, entry, check line, counters, tables) uses tabular figures so nothing shifts as digits change.

**The Short Line Rule.** Play text is capped at 26 to 32 characters per line and balanced. A card says one or two short sentences.

## Layout

Play screens are a single centred column, max 760px, padding 12px 20px 24px, full viewport height: a 56px top row (close, a 6px progress bar, the Ask pill), then the stage stacked at a 20px gap, with the back/next row pushed to the bottom.

At 1000px and wider (the only breakpoint) the column widens to 1080px with a 72px left gutter, and any stage that has an answer area becomes two columns: the picture and text on the left, reading from the left edge, and a fixed 360px panel on the right, 80px apart. The left column starts from a fixed top (clamp(32px, 13vh, 132px)) so nothing on the left moves when the right panel changes height. A column of 7px floor dots sits at the far left, with the current floor as a 28px red disc carrying its number.

Keypads are grids with an 8px gap, capped at 300 to 340px wide (3 columns for numbers, 5 for expressions, 4 for operations). Lists of stacked buttons use a 10px gap and cap at 360 to 380px. Reference pages (collection, grown-ups) are a plain 860px column; the collection is an auto-fill grid of 140px minimum cells with a 14px gap.

Targets are at least 44px; main buttons 48px, keys 54px, big choices 64px.

## Elevation & Depth

Flat. Depth is said by a thin border and a slightly deeper bottom edge, the way a key sits on a keyboard; there is no ambient lift on anything that stays on the page. Soft shadow appears only on things that float above the page.

### Shadow Vocabulary
- **Key edge** (`box-shadow: 0 2px 0 var(--line-deep)`): under every white key and button. Pressing moves the key down 2px and removes the edge.
- **Red key edge** (`box-shadow: 0 2px 0 #b22d15`): the same edge under a red key or button.
- **Sheet lift** (`box-shadow: 0 -8px 40px rgb(23 24 26 / 0.12)`): the bottom sheet, over a 30% ink backdrop.
- **Card lift** (`box-shadow: 0 2px 0 var(--line-deep), 0 12px 28px rgb(23 24 26 / 0.08)`): the full-size creature card when it is won. Small cards in the collection grid are flat.

### Named Rules
**The Key Edge Rule.** Anything pressable that looks like a key has a 1.5px border and a 2px bottom edge, and dips 2px in 120 ms when pressed, by pointer or by the physical keyboard. Things that are not keys (pills, links, icon buttons, panels) have no edge.

## Shapes

Gently rounded throughout. Keys, buttons, inputs and hint cards share one corner (12px); panels, chat bubbles and creature cards are a step rounder (16px); the bottom sheet rounds its top corners only (20px). Pills are fully rounded at 40px tall; icon buttons, dots, the check badge and floor markers are circles. Chat bubbles tuck one corner (6px) toward the speaker.

Borders are 1.5px: Line for controls, Ink for drawn objects (creature card, speech bubble, the mini tower). Dividers are 1px Line. Locked or not-yet-built things use a dashed or dotted Line outline with no fill.

Drawings share one line: ink stroke at 3px (2.5 to 4px by scale), round caps and joins, white fill, red only on the counted thing. Icons are drawn on a 24px grid with a 2px round stroke in the current text colour.

## Components

### Buttons
Calm keys; one of them is red.
- **Shape:** 12px corners, 1.5px border, 2px bottom edge, min 48px tall, 0 20px padding, 17px semibold.
- **Default:** white with a Line border; hover fills Quiet Panel.
- **Primary:** Signal Red fill and border with the red edge and white text; hover darkens to the pressed-in red. The wide form is at least 200px and fills the keypad width on solve screens.
- **Ghost:** no border, no fill, same size.
- **Choice:** min 64px tall, 26px semibold, for picking between two or four answers; full-width for equation choices, which flash Red Wash with a red border while pressed.
- **Pressed / Disabled / Focus:** dips 2px and loses its edge over 120 ms; disabled is 40% opacity; keyboard focus is a 2px ink outline offset 3px.
- **Quiet link:** 44px tall text button in Soft Ink, 16px medium, underlined in Deep Line with a 4px offset; ink on hover.
- **Icon button:** 44px circle, no border, Soft Ink icon; hover fills Quiet Panel, press fills Line. The back button in the nav row is the bordered 48px version in ink.

### Keypad
The signature object: where every answer is typed.
- **Keys:** white, 54px tall (48px compact), 22px medium, 12px corners, the key edge, 8px gaps.
- **Sign keys:** Quiet Panel fill, semibold.
- **Operation keys:** a row of four at 26px; the chosen one turns Signal Red and stays red.
- **Entry line:** the typed value at 36 to 40px semibold on a 2px ink underline; an empty entry shows its placeholder in Deep Line.
- **Confirm:** a red key spanning the full grid width at the bottom; 35% opacity until there is something to send.
- **Sound:** every press plays a 45 ms soft tick; all sounds are quiet sine or triangle tones made in the browser, with an off switch on the map.

### Chips
- **Style:** 40px tall pill, 1.5px Line border, white, 15px. The Ask button is the same pill at semibold with an optional icon; suggested questions in the Ask sheet are the medium-weight version.
- **State:** hover fills Quiet Panel, press fills Line. Dark tags that name a thing in a drawing (a scene tag, a floor pill on the map) are ink-filled pills with white text.

### Cards / Containers
- **Feedback panel:** Quiet Panel, 16px corners, 24px padding, max 520px, no border or shadow, slides up 12px over 280 ms. A right answer adds a 36px ink disc with a white check above the title.
- **Hint card:** Quiet Panel, 12px corners, 14px 18px padding, 17px centred text, max 36ch.
- **Bottom sheet:** white, max 520px, 28px 24px 32px padding, top corners 20px, sheet lift, over a 30% ink backdrop; buttons stack at a 10px gap.
- **Creature card:** 200 by 250px, white, 1.5px ink border, 16px corners, card lift; 168px tall, 12px corners and flat in the collection grid. Locked: dashed Deep Line border, no fill, a large Line-coloured question mark and a hint in Soft Ink.
- **Quiz answer states:** right is ink fill with white text; a miss is Quiet Panel, Soft Ink text, struck through; untouched choices fade to 45%.

### Inputs / Fields
- **Style:** the only free-text field (Ask sheet): 48px tall, white, 1.5px Line border, 12px corners, 17px text.
- **Focus:** the border turns ink; no glow.

### Navigation
- **Play top row:** close icon button, a 6px progress bar (Line track, ink fill, 3px corners, width eases over 280 ms), the Ask pill.
- **Back / next row:** a 48px bordered back circle beside the wide red button, centred at the bottom of the stage.
- **Step dots:** 10px circles, 1.5px Deep Line outline; done is filled Deep Line, current has an ink outline.
- **Map top bar:** sticky, 1px Line bottom rule, 92% white with a 6px blur; title at 20px bold, text links at 15px medium Soft Ink that gain a Quiet Panel pill on hover.
- **Chat:** the child's bubble is ink with white text on the right; the helper's is Quiet Panel on the left; 16px corners, max 85% wide.

### The Tower Map
A drawn tower up to 440px wide. Floors are discs: the current one is filled Signal Red with a white icon and a ring that breathes twice and then rests; cleared and open floors are white with an ink outline, cleared ones with a small ink check badge; locked floors are a dashed Line outline. The walked path is a solid 4px ink line; the path ahead is dotted Faint Ink. Built parts of the tower are ink-outlined with red windows and flag; unbuilt parts are dotted Line.

### Motion
Two durations and one curve: 120 ms for presses and hovers, 280 ms for things arriving (stage settle, feedback slide, progress), both on cubic-bezier(0.16, 1, 0.3, 1). Drawings move at 320 ms on the same curve (the scale's beam and pans, things popping in). Two stated exceptions run 900 ms: the scale's wobble on a wrong move and the floor marker's climb. Reduced motion collapses the two durations to 1 ms and turns keyframe animations off.

## Do's and Don'ts

### Do:
- **Do** keep one red control per screen: the main button, or the selected key while a move is being built.
- **Do** show a right answer in ink with a drawn check, and a miss in grey with a strike-through and one specific nudge.
- **Do** give every key-like control the 1.5px border, the 2px bottom edge and the 2px dip in 120 ms.
- **Do** draw pictures as ink lines (3px, round caps and joins, white fill) with red only on the counted thing.
- **Do** use tabular figures on every number that can change.
- **Do** keep targets at 44px or more, and play text within 26 to 32 characters per line.
- **Do** put the picture on the left and the 360px answer panel on the right from 1000px up, with the left column fixed from the top.
- **Do** honour reduced motion and the sound off switch in anything new that moves or sounds.

### Don't:
- **Don't** use red or green to say right or wrong, and don't use red for headings, panels or decoration.
- **Don't** add a second accent colour, gradients or tinted panels; loud, large and many-coloured designs were rejected.
- **Don't** add points, streaks, timers, confetti or flashing rewards.
- **Don't** add a read-aloud voice.
- **Don't** put ambient shadows on things that stay on the page; soft shadow is for the sheet and a won card only.
- **Don't** use Faint Ink, Line or Deep Line for text that must be read.
- **Don't** set white text on red below 17px semibold; the pair is 4.6:1.
- **Don't** let anything loop on a play screen; the map ring breathes twice and stops.
