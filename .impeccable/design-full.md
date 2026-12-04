---
name: Algebruh
description: An algebra tower for one child; white play screens with colour that rewards, and a drawn tower world around them.
colors:
  good: "#16803c"
  good-hover: "#137336"
  good-deep: "#0f6a30"
  good-soft: "#e6f6ec"
  blue: "#2563eb"
  blue-deep: "#1b4bc0"
  blue-soft: "#e8effe"
  blue-edge: "#c3d3fb"
  gold: "#f5a524"
  gold-soft: "#fff4dc"
  gold-edge: "#f3d69a"
  gold-ink: "#8a5a00"
  accent: "#d93a1e"
  accent-soft: "#fdece8"
  bg: "#ffffff"
  surface: "#f5f5f4"
  ink: "#17181a"
  ink-soft: "#5e6166"
  ink-faint: "#a3a6ab"
  line: "#dcdddf"
  line-deep: "#c3c5c9"
  stone: "#4a4f66"
  stone-shade: "#3b4057"
  roof: "#3b2a5c"
  wood: "#5b3d22"
  lamp: "#ffb347"
  brass: "#b08a3c"
  magic: "#7df9ff"
  ground-far: "#2a4656"
  ground-near: "#1b3540"
  ground-front: "#11252e"
  pine: "#0e2a2a"
  path: "#4c4a52"
  sky-top: "#05040f"
  sky-mid: "#251a58"
  sky-horizon: "#3d4a7c"
  room-why: "#8a6420"
  room-box: "#8a3528"
  room-balance: "#2b4a8f"
  room-boxes: "#1f6b4a"
  room-below-zero: "#4f2f8a"
  sign-why: "#ffe7a0"
  sign-box: "#ffc9b8"
  sign-balance: "#bcd3ff"
  sign-boxes: "#b9ebcb"
  sign-below-zero: "#d9c9ff"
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
    fontSize: "38px"
    fontWeight: 700
    fontFeature: "tnum"
  headline:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.005em"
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
    fontSize: "24px"
    fontWeight: 600
  button:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
  label:
    fontFamily: "Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
  pixel:
    fontFamily: "Pixelify Sans, Figtree, ui-rounded, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    letterSpacing: "0.02em"
rounded:
  key: "12px"
  pad-key: "14px"
  panel: "16px"
  sheet: "20px"
  scene: "24px"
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
    backgroundColor: "{colors.good}"
    textColor: "{colors.bg}"
    typography: "{typography.button}"
    rounded: "{rounded.key}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.good-hover}"
  button-primary-disabled:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-faint}"
  key:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.key}"
    rounded: "{rounded.pad-key}"
    height: "58px"
  key-sign:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.blue}"
    rounded: "{rounded.pad-key}"
    height: "58px"
  key-sign-selected:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.bg}"
    rounded: "{rounded.pad-key}"
  key-x:
    backgroundColor: "{colors.gold-soft}"
    textColor: "{colors.gold-ink}"
    rounded: "{rounded.pad-key}"
    height: "58px"
  key-delete:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pad-key}"
    height: "58px"
  key-ok:
    backgroundColor: "{colors.good}"
    textColor: "{colors.bg}"
    rounded: "{rounded.pad-key}"
    height: "60px"
  pill:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sheet}"
    padding: "0 14px"
    height: "40px"
  hud-chip:
    backgroundColor: "{colors.gold-soft}"
    textColor: "{colors.gold-ink}"
    rounded: "{rounded.full}"
    padding: "0 12px"
    height: "36px"
  icon-button:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.full}"
    size: "44px"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "0 16px"
    height: "56px"
  feedback-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.panel}"
    padding: "24px"
    width: "520px"
  feedback-panel-right:
    backgroundColor: "{colors.good-soft}"
    textColor: "{colors.good-deep}"
    rounded: "{rounded.panel}"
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
    width: "220px"
    height: "300px"
  map-callout:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "12px 12px 12px 20px"
  welcome-scene:
    backgroundColor: "{colors.sky-day}"
    rounded: "{rounded.scene}"
    width: "600px"
    height: "340px"
---

# Design System: Algebruh

## Overview

**Creative North Star: "The Clear Desk in the Tower"**

There are two kinds of screen. Play screens are a white desk with one thing on it: a picture, one short sentence and one place to act. Around them is the tower's own world: a dark stone wizard's tower with twenty rooms lit from inside, standing in a pine forest at night. The collectible cards are pixel-art fantasy creatures and belong to the same world. The map and the welcome screen live in that world; lessons, problems, sheets and reference pages stay white.

Colour has a job on the white screens. Green is right and go, blue is for math signs, gold is for points and x, red is for delete, marbles and the thing that changes. Right answers are rewarded: points, a streak counter, sparks, and confetti when a floor is cleared. There are no timers and nothing alarming about a miss.

The earlier red-and-white version with no rewards was replaced on 2026-12-04. Loud, large and busy layouts are still rejected, and there is no read-aloud voice.

**Key Characteristics:**
- White play screens; one green way forward per screen.
- Four colours with fixed meanings: green, blue, gold, red.
- Keys have a thin border and a 3px deeper bottom edge, and dip when pressed.
- Right is green with a drawn check; "not yet" is a neutral grey panel.
- The tower world is flat-colour drawing with no outlines; creatures and lesson pictures are ink-line drawings.
- Everything in the world stands on something: trees on the hills, the tower on the grass, the creature on the floor.
- In the help sheet his own question comes first; ready questions are few and always fit the screen.

## Colors

White and near-black carry the play screens; four colours each mean one thing. The tower world has its own warm palette that never appears in the controls.

### Primary
- **Go Green** (`good`): the main button, the OK key, right answers, the progress bar, the current floor's plaque and rail marker, the active welcome dot. White text on it is 5.0:1.
- **Go Green, hover** (`good-hover`): hover fill of a green control.
- **Go Green, edge** (`good-deep`): the 3px bottom edge under a green key or button, and the title of a right-answer panel.
- **Green Wash** (`good-soft`): the right-answer panel and the "right" tag in the grown-ups table.

### Secondary
- **Sign Blue** (`blue`): math signs on keys, the selected operation key, the border and caret of an answer box that has something in it, the focused text field.
- **Sign Blue, deep** (`blue-deep`): the edge under a selected blue key; text on Blue Wash.
- **Blue Wash** (`blue-soft`) with **Blue Edge** (`blue-edge`): sign and operation keys at rest, the lesson intro pill, the Cyklarna button on the map.

### Tertiary
- **Point Gold** (`gold`): the star and flag icons, the selected x key.
- **Gold Wash** (`gold-soft`) with **Gold Edge** (`gold-edge`) and **Gold Ink** (`gold-ink`): the x key, x marked inside a sentence, the points chip, the first tile on the grown-ups page.
- **Marble Red** (`accent`): the delete key, marbles and the counted thing in a drawing, a hot streak, "you are here" in the grown-ups table. White text on it is 4.6:1.
- **Red Wash** (`accent-soft`): the delete key at rest, the hot streak chip, text selection.

### Neutral
- **Paper White** (`bg`): the page, number keys, cards, sheets.
- **Quiet Panel** (`surface`): feedback and hint panels, the helper's chat bubble, an empty answer box, hover fill of white controls, disabled main buttons.
- **Ink** (`ink`): text, drawing lines, the child's chat bubble, the focus ring.
- **Soft Ink** (`ink-soft`): secondary text and quiet links; 6.3:1 on white.
- **Faint Ink** (`ink-faint`): decorative only (chevrons in option rows, disabled labels, a muted sound icon). Never body text.
- **Line** (`line`) and **Deep Line** (`line-deep`): 1.5px borders and dividers; the bottom edge of a white key, placeholders, link underlines.

### The tower world
Dark fantasy at night (changed 2026-12-04; the earlier pastel daytime tower was called too cute).
- **Stone** (`stone`, `stone-shade`): slate-blue walls and footing; floor slabs darker still.
- **Roof** (`roof`), **Wood** (`wood`), **Lamp** (`lamp`), **Brass** (`brass`): dark violet tiles with a crimson flag, dark ladders and door, torch light (never electric lamps), brass frames and number plaques.
- **Magic** (`magic`): the one cold glow: the mage's eyes and staff, crystals by the footing, the attic when the tower is finished.
- **Room walls** (`room-*`): one deep jewel tone per part of algebra, each with a darker panelling tone. Locked rooms are covered with near-black at 82%.
- **Signs** (`sign-*`): the same five hues, pale, for anything on a white screen that names a floor.
- **Ground** (`ground-far`, `ground-near`, `ground-front`), **Pine** (`pine`), **Path** (`path`): misty blue-green hills getting darker toward the viewer, black-green pines, a grey stone path.
- **Sky** (`sky-top` through `sky-mid` to `sky-horizon`): near-black down to a misty blue-violet horizon, with stars the whole way, a low moon behind the far hill and bands of mist.

### Named Rules
**The Four Jobs Rule.** Green is right and go, blue is math signs, gold is points, x and the gold coins of floor 1, red is delete and the counted thing. A colour never does another colour's job, and none of them is decoration on a white screen.

**The One Green Rule.** One green control per screen: the way forward.

**The Check Rule.** Right is never told by colour alone: a right answer also gets a drawn check. A miss is a grey panel and one specific nudge.

**The Two Palettes Rule.** World colours (stone, ground, sky, room walls) stay in the world. Signs that belong to the tower are dark with brass edges, and so are the map's sheets and the beam across the top of a play screen; the desk under that beam, its sheets and its lesson controls are white with ink text. The button is green in both.

## Typography

**Display Font:** Figtree (with ui-rounded, system-ui, sans-serif), self-hosted variable woff2, weights 300 to 900
**Body Font:** Figtree (lessons, problems, sheets, reference pages)
**Label/Mono Font:** Pixelify Sans (with Figtree as fallback), self-hosted variable woff2, weights 400 to 700: the tower world's voice

**Character:** A friendly rounded sans. Body text is regular; anything to press or anything that names a screen is bold to extra-bold.

### Hierarchy
- **Display** (600, clamp(40px, 5.2vw, 60px), 1.15, tabular figures): the equation.
- **Entry** (700, 38px; 34px in the move picker, 32px compact, 28px for expressions; tabular): what the child has typed, inside the answer box.
- **Headline** (800, 34px, 1.15, -0.02em): the welcome title. Page titles are 28px/700; the preview sheet title is 26px/800; sheet titles and the app name are 20 to 22px/800.
- **Lead** (600, 24px, 1.4, max 26 to 30ch, balanced): the one sentence on a lesson or welcome card.
- **Title** (600 to 800, 20 to 22px): the question, the feedback title, the name in the map callout.
- **Body** (400, 18px, 1.5): base text. Play sentences run 19 to 20px, capped at 30 to 32ch and balanced. Numbers inside a sentence are 800.
- **Key** (600, 24px; 26 to 30px/700 for signs and operations): characters on keys.
- **Button** (600, 17px; 700 on green; 19px on the wide next button and OK).
- **Label** (600 to 700, 15 to 16px; 13 to 14px for table heads and tags): pills, chips, top-bar tools.

- **Pixel** (700, 18px, 0.02em; 22px on the current floor's sign, 26px for card names and the map title, 400 for the line under a sign): everything that belongs to the tower world: floor signs, the map bar and its chips, card names and rarity tags, the title screen. Never for lesson text, equations or keypads.

### Named Rules
**The Two Voices Rule.** Figtree is for learning; Pixelify Sans is for the world around it. The desk of a screen that teaches uses no pixel type, however good it looks; the beam above it and the floor rail beside it belong to the tower and do.

**The Tabular Rule.** Every number that can change uses tabular figures.

**The Short Line Rule.** Play text is capped at 26 to 32 characters per line and balanced; a card says one or two short sentences.

## Layout

Play screens are one centred column, max 760px, full viewport height: a 56px top row (close, progress bar, Hjälp pill), the stage at a 20px gap, and the back/next row at the bottom above a 1.5px line.

From 1000px (the main breakpoint) the column is 1080px with a 72px left gutter, and a stage with an answer area becomes two columns: picture and text on the left reading from the left edge, a fixed 360px panel on the right, 80px apart. The left column starts from a fixed top so nothing on the left moves when the right changes height. A rail of 7px floor dots sits at the far left with the current floor as a 28px green disc.

The welcome screen is one 600px column centred in the viewport: the app name, a 340px tall picture, the words, then back, dots and next on one row aligned to the picture's edges. At 700px viewport height or less the picture is 260px.

The map is the tower in the middle of a full-width sky. Each storey is a row of three columns: empty, the 380px room, and the room's label. The roof and footing are 420px. At 860px or less the tower moves to the left edge (300px rooms, labels only on the current floor); at 560px or less the room and a 124px label column share the width and the callout stacks.

Keypads are grids with a 9px gap, 300px wide for numbers and 360px for expressions and operations. Stacked buttons use a 10px gap. Reference pages are a plain 860px column.

Targets are at least 44px; main buttons 48 to 58px, keys 54 to 62px.

## Elevation & Depth

Play screens are flat: depth is a thin border and a deeper bottom edge, the way a key sits on a keyboard. Soft shadow is only for things that float above the page or above the world. In the world itself, depth is layering (far hill, tower, near grass, front grass) and a soft contact shadow under everything that stands on the ground.

### Shadow Vocabulary
- **Key edge** (`box-shadow: 0 3px 0 var(--line-deep)`; 2px on plain buttons): under white keys and buttons. Coloured keys use their own edge colour (`--good-deep`, `--blue-edge`, `--gold-edge`).
- **Sheet lift** (`box-shadow: 0 -8px 40px rgb(23 24 26 / 0.12)`): the bottom sheet, over a 30% ink backdrop.
- **Card lift** (`box-shadow: 0 2px 0 var(--line-deep), 0 12px 28px rgb(23 24 26 / 0.08)`): a won creature card.
- **Callout lift** (`box-shadow: 0 2px 0 rgb(15 25 70 / 0.1), 0 10px 22px rgb(15 25 70 / 0.2)`): the current floor's callout and the welcome speech bubble. Quiet labels use `0 1px 0 rgb(15 25 70 / 0.08), 0 4px 10px rgb(15 25 70 / 0.12)`.
- **Top bar** (`box-shadow: 0 1px 0 rgb(23 24 26 / 0.06), 0 8px 24px rgb(20 30 80 / 0.14)`): the sticky map bar over the sky.
- **Contact shadow** (`fill: rgb(18 84 46 / 0.24)` ellipse): under trees, bushes, the tower's footing and a creature on grass; `rgb(60 35 10 / 0.22)` on a wooden floor.

### Named Rules
**The Key Edge Rule.** Anything pressable that looks like a key has a 1.5px border and a bottom edge, and dips 3px in 120ms when pressed, by pointer or physical keyboard.

**The Grounded Rule.** Nothing in the world floats. Trees are placed with the same curve that draws the hill; the tower's footing ends exactly on the grass line; a callout's pointer touches the wall it speaks for. No zero-offset glows or pulsing rings around objects.

## Shapes

Gently rounded. Buttons, inputs and option rows are 12px; keypad keys 14px; panels, answer boxes, chat bubbles and creature cards 16px; sheets, pills and callouts 20px; the welcome picture 24px. Chips, icon buttons, dots and tags are fully round. Chat bubbles tuck one corner (6px) toward the speaker.

Borders are 1.5px: Line for controls, Ink for a creature card. Dividers are 1 to 1.5px Line.

Two drawing styles, kept apart. Lesson pictures and creatures are ink lines (3px, round caps and joins) with colour fills. The tower world is flat fills with no outlines, built from simple shapes: rectangles of stone with thin mortar lines, round tree crowns with a lighter spot, rolling hills. Icons come from Lucide at a 2.25 stroke.

## Components

### Buttons
- **Shape:** 12px corners, 1.5px border, bottom edge, min 48px tall, 0 20px padding, 17px semibold.
- **Default:** white with a Line border; hover fills Quiet Panel.
- **Primary:** Go Green with a 3px `good-deep` edge and bold white text. The next button is at least 190 to 220px wide and 58px tall, with a chevron that slides 4px on hover and a short pop when it becomes ready. Disabled is Quiet Panel with Faint Ink text.
- **Ghost / back:** no border or edge, Soft Ink, a chevron before the label; hidden (not removed) when there is nothing to go back to.
- **Pressed / Focus:** dips 3px and loses its edge in 120ms; focus is a 2px ink outline offset 3px.
- **Quiet link:** 44px tall, Soft Ink, 16px medium, underlined in Deep Line with a 4px offset.
- **Icon button:** 44px circle, Soft Ink; hover fills Quiet Panel.

### Keypad
The signature object: every answer is typed here.
- **Answer box:** 68px tall, 16px corners, 2px Line border on Quiet Panel; once filled the border turns Sign Blue on white with a blinking blue caret.
- **Number keys:** white, 58px tall (54px compact), 24px semibold, 14px corners, 3px edge, 9px gaps.
- **Sign and operation keys:** Blue Wash with Blue Edge and blue characters; the chosen operation turns solid Sign Blue with white text.
- **x key:** Gold Wash with Gold Ink italic x; solid gold when chosen.
- **Delete:** Red Wash with a red icon.
- **OK:** Go Green across the full grid width, 60px; Quiet Panel until there is something to send.

### Chips
- **Pill:** 40px tall, 1.5px Line border, white, 15px. Used for the Hjälp button and for the ready questions in the help sheet.
- **Points and streak:** 36px round chips in the top bar. Points are Gold Wash with a star; the streak is Quiet Panel with a flame and turns Red Wash at three in a row. The number bumps when it changes and the gain floats up in green.
- **Tags:** 13px bold, fully round; Green Wash for right, Quiet Panel for a miss.

### Cards / Containers
- **Feedback panel:** 16px corners, 24px padding, max 520px, slides up 12px. Right is Green Wash with a 44px green disc and a white check above the title; "not yet" is Quiet Panel with a small sideways nudge.
- **Bottom sheet:** white, max 520px, top corners 20px, sheet lift over a 30% ink backdrop.
- **Help sheet:** opened by the Hjälp pill. The mage's portrait (64px, a dark brass-ringed window with hard pixels) beside a title that asks "Vad undrar du?", so it is he who asks; then the text field with the green send button as the first and largest thing, focused on open. Under it sit one or two ready questions as pills, only ones that work on every screen: "Förklara på ett annat sätt" on lessons; a hint, or why the answer did not fit, on problems. A way out that is not a question (show the lesson again, warm up one floor down) is a quiet link at the bottom under a line. After the first question the chat log appears above the field. The mage answers, with his face (40px) beside each of his bubbles: while he thinks his eyes narrow and three dots light up in his bubble; then the answer is typed out one character at a time into a bubble that already has its full size, his eyes flaring as he goes, with one short nasal chirp on every other letter (`babble` in `src/lib/sound.ts`). A tap on the log finishes the answer at once. With reduced motion the answer appears whole and silent.
- **Creature card:** 230 by 330px, white, 18px corners, card lift. Inside: a 10px-rounded window in the creature's own pale colour with the picture, the name (22px extra-bold), one line about what it does, and a pill naming how rare it is. Six rarities carry a frame and pill colour: common grey, uncommon green, rare blue, epic purple (`#8b3fd9`), mythic crimson (`#d1264f`), legendary gold (`#e39a12`). From epic up a band of holographic light drifts over the picture. The back is night blue with stars and a gold disc with a question mark. In the collection the card is 184px tall and flat, with a ×n badge for doubles.
- **Card reveal:** when a door is passed one card drops by chance. It lands face down, turns over (820ms), a band of light crosses it, rays in the rarity's colour appear behind it (larger for epic and up) and the name pops in. "Upp du går!" and the next floor in a Green Wash pill follow, then the button.
- **The secret card:** black with a turning ring of fire-to-violet colour. Its reveal is the one loud moment in the app: a dark screen that shakes for 2.5s, flames rising from the bottom, the card spinning up from below, a white flash, three shock rings, gold rays, the title slammed in gold capitals, and a seven-second synthesized fanfare. Never reuse these effects elsewhere.
- **Collection:** one section per rarity, rarest first, with found/total. Cards not found lie face down with no name and no hint of how to get them.
- **Tiles (grown-ups):** Quiet Panel, 16px corners, a 30px extra-bold number; the points tile is Gold Wash.

### Inputs / Fields
- **Style:** the only free-text field (help sheet): 56px tall, white, 1.5px Line border, 12px corners, 18px text.
- **Focus:** the border turns Sign Blue; no glow.

### Navigation
- **Play top row:** close icon button, a 16px progress bar (Quiet Panel track, green fill with a highlight and a white knob) ending at a gold flag, the Hjälp pill.
- **Back / next row:** ghost back on the left, the green next button on the right, above a 1.5px line.
- **Welcome row:** back, three dots (8px Line dots; the current one is a 24px green bar), next; no line.
- **Map top bar:** sticky, dark stone (`#1b1530` to `#120b24`) with a 2px brass bottom edge, all in the pixel face; the wordmark in gold on the left, points and streak chips on dark tints, then 42px icon tools in pale lilac. The Cyklarna button, in the crystal's cold blue, sits on the sign of floor 15 once that door is passed.
- **Play top beam:** the top of every play screen is a 62px beam of the tower, as wide as the window: the map bar's dark stone (`#1b1530` to `#120b24`) with a 2px brass bottom edge. On it, in the play column: the close icon in pale lilac, the progress slot (14px, 4px corners, near-black with a `#3d3358` edge, filling with bright green `#2fb765`), a gold flag, the streak and points chips on dark tints with pixel numerals, and the Hjälp button: the mage's face (32px) and the word in the pixel face on dark stone `#2c2540`. Everything under the beam is the white desk, and nothing there uses the pixel face.
- **Floor rail:** from 1000px, a column of 8px stones with 2px corners at the far left, one per floor, green when cleared; the current floor is the map's green number plate (30px, 7px corners, pixel numeral).
- **Map sheets:** the floor preview and the start-over question rise from the bottom of the map as dark stone (`#221d30` to `#1b1626`) with a 2px brass edge, all in the pixel face: the floor number in gold, what it teaches in white, one teaser line in pale lilac. The green button starts; other buttons are dark stone with pale text. White sheets belong to play screens only.
- **Title screen:** shown each time the app opens: the key art fills the window with hard pixels, the name is part of the picture, and one green button starts.
- **Chat:** the child's bubble is ink with white text on the right; the helper's is Quiet Panel on the left.

### The Tower
One set of drawn parts in `src/components/Tower.tsx`, used at full size on the map and scaled down in the welcome picture. Every part goes through the `#pixel` filter in `index.html`, which turns the drawing into 3px pixel blocks so the tower matches the pixel-art cards; only the floor number and the framed picture of an open room are drawn after the filter, so they stay sharp. Flames flicker in four steps like a sprite.
- **Room:** stone side walls, a planked back wall in the section's jewel tone, panelling, a wooden floor, a brass-framed icon for the floor's idea, a burning torch on the back wall, a ladder with a hatch, a floor slab that sticks out, and a brass plaque with the number. Cleared rooms have a gold star on the frame; the current room has the hooded mage standing on the floor and a green plaque; locked rooms are dark with a lock.
- **Roof and footing:** a steep witch-hat spire in dark violet tiles with flared eaves, a small turret with its own cap at each corner, battlements along the eaves, a brass arched attic window, and a crimson banner carrying the dragon king's sunglasses (gold when the tower is finished); a stone footing with an arched wooden door with a burning torch on each side.
- **Ground:** a far hill with a low moon and pale pines behind the tower; level ground under the footing with a contact shadow, thorn bushes with a glowing crystal at both corners, nearer pines and a stone path from the door; a darker band in front. Drawn in pixels around the door, far wider than any screen, so it never stretches.
- **Floor signs:** a floor is called by its number, "Våning 3", with one plain line under it saying what he learns there (the `about` text). Floors have no other display name. On the map each open room has a dark sign with a brass edge (10px corners, gold title, pale description); the current floor's sign is larger, has a gold edge, a pointer that touches the wall, and the green start button. Cleared floors add a green check disc.
- **Sky:** night all the way, with stars and slow bands of mist.

### The Welcome Picture
A 24px-rounded window into the world: night sky, mist, and the map's own tower and ground scaled from the ground line. Card one shows the whole tower with the mage by the path; card two is a close view of two rooms and a ladder; card three is the mage with the Hjälp pill in a speech bubble. The app name with a small tower mark sits above the picture on every card.

### Motion
Two durations and one curve: 120ms for presses and hovers, 280ms for things arriving, both on cubic-bezier(0.16, 1, 0.3, 1). The welcome picture and progress bar ease over 520ms. Rewards: a 700ms spark burst where a right answer was given, a bump on the points number, and about three seconds of confetti when a floor is cleared. In the world, slow ambient loops are allowed (clouds drift, the flag waves, stars twinkle, the creature bobs). The card reveal is the one long sequence (about 1.7s). Reduced motion collapses the two durations to 1ms and turns off sparks, confetti, the reveal and every loop.

## Do's and Don'ts

### Do:
- **Do** keep one green control per screen, and give green, blue, gold and red only their own jobs.
- **Do** show a right answer in green with a drawn check, and a miss as a grey panel with one specific nudge.
- **Do** give every key-like control the 1.5px border, the bottom edge and the dip in 120ms.
- **Do** build world pictures from the parts in `Tower.tsx`, and place anything that stands on the ground with the hill's own curve plus a contact shadow.
- **Do** align a screen's picture, text and buttons to one column so nothing drifts on a wide window.
- **Do** put the child's own question first in the help sheet, with at most two ready questions that work on every screen.
- **Do** show the app name on a first-launch screen.
- **Do** use tabular figures on every number that can change, and keep targets at 44px or more.
- **Do** honour reduced motion and the sound off switch in anything new that moves or sounds.
- **Do** make practice step up: each right answer in a row brings a harder problem in a different form.

### Don't:
- **Don't** use a colour outside its job, or world colours on controls.
- **Don't** let anything in the world float: no trees positioned by percentage over a stretched hill, no callout that stops short of what it points at.
- **Don't** put zero-offset glows or pulsing rings around objects to mark them.
- **Don't** offer a ready question that only fits some screens, or two that lead to the same answer.
- **Don't** list an action that leaves the screen (restart the lesson) among the questions.
- **Don't** add timers, or anything alarming about a miss.
- **Don't** make the world cute: no pastel daylight, round lollipop trees or smiling blob creatures.
- **Don't** add a read-aloud voice. The mage's chirps are not one: they carry no words, follow the sound switch and only sound while his answer is typed out.
- **Don't** put ambient shadows on things that sit on a white play screen.
- **Don't** use Faint Ink, Line or Deep Line for text that must be read.
- **Don't** let anything loop on a play screen; loops belong to the world.
