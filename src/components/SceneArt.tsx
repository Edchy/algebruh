import css from './Visuals.module.css';

/**
 * Line drawings for the real-life moments in lessons, in the same ink line as
 * the box and the scale. Content files still name a scene by its old emoji.
 */
const ART: Record<string, React.ReactNode> = {
  // a secret: a face with a finger over the lips
  '🤫': (
    <>
      <circle cx="60" cy="58" r="38" />
      <path d="M44 50h.1M76 50h.1" strokeWidth="6" />
      <path d="M60 46v36" />
      <path d="M50 72q10 8 20 0" />
    </>
  ),
  // a game: a controller
  '🎮': (
    <>
      <path d="M30 40h60a18 18 0 0 1 18 18v10a14 14 0 0 1-26 6l-4-6H42l-4 6a14 14 0 0 1-26-6V58a18 18 0 0 1 18-18z" />
      <path d="M36 52v16M28 60h16" />
      <circle cx="80" cy="54" r="4" className={css.sceneAccent} />
      <circle cx="92" cy="64" r="4" />
    </>
  ),
  // savings: a piggy bank
  '🐷': (
    <>
      <path d="M24 62c0-18 16-30 38-30 20 0 34 10 37 26h9v14h-9c-2 6-6 10-11 13v11H76v-7H52v7H40V84c-10-5-16-12-16-22z" />
      <path d="M52 32h16" />
      <path d="M86 56h.1" strokeWidth="6" />
      <path d="M36 40l-6-10 14 4" />
    </>
  ),
  // the cinema: a clapperboard
  '🎬': (
    <>
      <rect x="22" y="50" width="76" height="48" rx="5" />
      <path d="M22 50l72-18 3 13-73 17z" />
      <path d="M40 46l8-15M60 41l8-15M80 36l8-15" />
    </>
  ),
  // a caravan: a camel
  '🐪': (
    <>
      <path d="M22 62c4-22 14-34 26-34s14 14 22 14 10-8 16-20l10-4 8 6-6 8c-2 14-6 24-12 30v32h-8V74H46v40h-8V74c-8-2-14-6-16-12z" />
      <path d="M100 26h.1" strokeWidth="5" />
    </>
  ),
  // the temperature: a thermometer
  '🌡️': (
    <>
      <path d="M52 22a8 8 0 0 1 16 0v48a18 18 0 1 1-16 0z" />
      <circle cx="60" cy="86" r="10" className={css.sceneAccent} />
      <path d="M60 78V46" className={css.sceneAccentLine} />
      <path d="M76 30h8M76 44h8M76 58h8" />
    </>
  ),
  // turning around: two arrows in a circle
  '🔄': (
    <>
      <path d="M92 52a34 34 0 0 0-60-12" />
      <path d="M28 28v14h14" />
      <path d="M28 68a34 34 0 0 0 60 12" />
      <path d="M92 92V78H78" />
    </>
  ),
  // money: a pouch of coins
  '💰': (
    <>
      <path d="M46 34l-8-14h44l-8 14" />
      <path d="M46 34c-16 14-24 28-24 42 0 16 12 24 38 24s38-8 38-24c0-14-8-28-24-42z" />
      <path d="M44 34h32" />
      <circle cx="60" cy="68" r="12" className={css.sceneAccent} />
    </>
  ),
  // a debt: a written note
  '📝': (
    <>
      <path d="M28 18h46l18 18v66H28z" />
      <path d="M74 18v18h18" />
      <path d="M40 52h36M40 66h36M40 80h20" />
    </>
  ),
  // paying back: two hands meeting
  '🤝': (
    <>
      <path d="M10 46h18l14 6h14l10 8" />
      <path d="M110 46H92l-14-4-22 10" />
      <path d="M10 78h14l22 16c4 3 9 3 13 0l33-24" />
      <path d="M56 60l14 12M48 68l12 12M40 76l10 10" />
    </>
  ),
};

export function SceneArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 120 120" width="132" height="132" className={css.sceneArt} aria-hidden>
      {ART[name] ?? <circle cx="60" cy="60" r="38" />}
    </svg>
  );
}
