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

<!-- impeccable:design-map -->
Name: Algebruh
Colors: primary: good #16803c; secondary: blue #2563eb; tertiary: gold #f5a524; neutral: bg #ffffff; primary: good-hover #137336; primary: good-deep #0f6a30; primary: good-soft #e6f6ec (+39 more in the sidecar)
Fonts: Figtree (display, entry, headline, lead, title, body, key, button, label); Pixelify Sans (pixel)
Spacing: xs 8px, sm 12px, md 16px, lg 20px, xl 24px, column 80px
Radius: key 12px, pad-key 14px, panel 16px, sheet 20px, scene 24px, full 999px
North Star: "The Clear Desk in the Tower"
Rules:
- The Four Jobs Rule. Green is right and go, blue is math signs, gold is points, x and the gold coins of floor 1, red is delete and the counted thing.
- The One Green Rule. One green control per screen: the way forward.
- The Check Rule. Right is never told by colour alone: a right answer also gets a drawn check.
- The Two Palettes Rule. World colours (stone, ground, sky, room walls) stay in the world.
- The Two Voices Rule. Figtree is for learning; Pixelify Sans is for the world around it.
- (+4 more)
Elevation:
- Key edge: 0 3px 0 var(--line-deep)
- Sheet lift: 0 -8px 40px rgb(23 24 26 / 0.12)
- Card lift: 0 2px 0 var(--line-deep), 0 12px 28px rgb(23 24 26 / 0.08)
- Callout lift: 0 2px 0 rgb(15 25 70 / 0.1), 0 10px 22px rgb(15 25 70 / 0.2)
- Top bar: 0 1px 0 rgb(23 24 26 / 0.06), 0 8px 24px rgb(20 30 80 / 0.14)
- Contact shadow: fill: rgb(18 84 46 / 0.24)
Don't:
- Don't use a colour outside its job, or world colours on controls.
- Don't let anything in the world float: no trees positioned by percentage over a stretched hill, no callout that stops short of what it points at.
- Don't put zero-offset glows or pulsing rings around objects to mark them.
- Don't offer a ready question that only fits some screens, or two that lead to the same answer.
- Don't list an action that leaves the screen (restart the lesson) among the questions.
- Don't add timers, or anything alarming about a miss.
- Don't make the world cute: no pastel daylight, round lollipop trees or smiling blob creatures.
- Don't add a read-aloud voice.
- Don't put ambient shadows on things that sit on a white play screen.
- Don't use Faint Ink, Line or Deep Line for text that must be read.
- Don't let anything loop on a play screen; loops belong to the world.
Map: src/lib/sound.ts
Map: src/components/Tower.tsx
Map: index.html
Full: .impeccable/design-full.md (read a section when you need its detail)
