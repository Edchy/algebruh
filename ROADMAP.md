# Roadmap

Plans that are not built yet. Today the app runs on one laptop for one child: the Vite dev server serves the app, saves progress to `data/save.json`, and answers help questions by running the local `claude` command.

## 1. Deploy it safely

The goal is a public address that friends and family can use without anyone being able to run up the AI bill or misuse the mage as a free chatbot.

### What has to change

- **A real server.** `/api/explain` and `/api/save` live in the Vite dev server (`server/`, mounted in `vite.config.ts`). They need to move to a small hosted server or serverless functions, with the built app (`npm run build`) served as static files.
- **API instead of the local command.** `server/ai.ts` spawns `claude -p`. Deployed, it calls the Anthropic API with a paid key. The system prompt in `server/prompts.ts` and the reply checks stay as they are.
- **Progress per user.** One shared `save.json` does not work for several children. Simplest first step: keep progress in the browser only (localStorage) when deployed. Later: a save per access code or login.

### Keeping the AI endpoint safe

Minimum before sharing the address with anyone:

1. **Key on the server only.** The browser calls our own `/api/explain`; only the server function holds the key, as an environment variable at the host. It never goes in the browser bundle or in this public repo.
2. **Hard spending cap.** A separate workspace and key in the Anthropic Console with a monthly limit of a few dollars.
3. **A gate.** An access code (or simple login) for invited people. If it is ever fully open, bot protection such as Cloudflare Turnstile instead.
4. **Rate limit.** Around 20 questions per visitor per hour, with a friendly "the mage is resting" when it is exceeded.

After that:

5. **Small, narrow requests.** Cap question length and reply length, stay on Haiku. The server builds the prompt from the floor and the equation, and rejects anything that does not parse as a real problem from the app.
6. **No stored chats.** Send no names or personal data, and do not log the questions. Read Anthropic's rules for products used by minors before opening it up.
7. **Works without the AI.** When the cap or rate limit hits, fall back to the written hints so a lesson never breaks.

### Before the first deploy

- Check that the dev-only previews (`?climb`, `?map`, `?won` and the rest) are absent from the production build.
- Decide what happens to the "bruh" clip and generated art on a public site.

## 2. Make it mobile friendly

The app was built and tested on a laptop screen. A few screens have narrow-width rules (welcome, tower map, the pages grid), but nobody has gone through the whole app on a phone.

1. **Audit first.** Walk every screen at 360×640, 390×844 and a small tablet, in both languages, and list what breaks. Run the `?climb` self-play at phone size to catch layout that pushes buttons off screen.
2. **The play screen.** The equation, the scale picture, and the number or expression pad have to fit together without scrolling. Long equations on the upper floors need a rule: shrink, then wrap at the equals sign.
3. **Keypads.** Keys at least 44 px with room between them, pinned to the bottom of the screen within thumb reach. The on-screen pads stay the only input, so the phone keyboard never opens.
4. **Lessons and quizzes.** Text sizes and line lengths that hold on a narrow screen; pictures (coins, chest, boxes, scale) scale down without losing the count.
5. **The tower map.** Scrolling and tapping floors by touch, the floor preview sheet as a bottom sheet, safe areas around notches and the home bar.
6. **The help chat.** The sheet takes the full height on a phone, and the mage's face and the typing text stay visible above the input.
7. **Touch details.** No hover-only cues, no double-tap zoom on fast key taps, sound unlocked on the first tap (required on iOS), reduced motion respected.
8. **Install to home screen.** A web app manifest and icons so it opens full screen like an app. Offline play is possible for everything except the mage.

## Order

Mobile first: it is useful even on the home network and has no cost or risk. Deployment second, starting with the four minimum safety items.
