import { useEffect, useRef, useState } from 'react';
import { Hud } from '../components/Effects';
import { BikeIcon, CardsIcon, CheckIcon, LockIcon, RestartIcon, SoundIcon } from '../components/Icons';
import { Creature } from '../components/Creature';
import { setSound, soundOn } from '../lib/sound';
import { FLOORS } from '../content/floors';
import type { Progress } from '../state/floorLoop';
import { FloorIcon } from '../components/FloorIcon';
import { useStrings } from '../i18n';
import css from './Spire.module.css';

// The map is the tower itself: twenty storeys of stone, from the grass up into the night sky.
// Windows light up as floors are cleared; the creature he last won waits in the window of the floor he is on.

// A few fixed stars near the top: [left %, top px, size px].
const STARS: [number, number, number][] = [[8, 90, 3], [17, 210, 2], [26, 60, 2], [33, 300, 3], [71, 120, 2], [79, 260, 3], [88, 70, 2], [93, 380, 2], [12, 430, 2], [64, 420, 2], [45, 30, 2], [84, 520, 3], [22, 560, 2]];

type Props = {
  progress: Progress;
  canResume: boolean;
  onEnter: () => void;
  onToggleLang: () => void;
  onReset: () => void;
  onCollection: () => void;
  onBikes: () => void;
};

export function Spire({ progress, canResume, onEnter, onToggleLang, onReset, onCollection, onBikes }: Props) {
  const t = useStrings();
  const currentRef = useRef<HTMLLIElement>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [sound, setSoundState] = useState(soundOn);
  const cur = progress.currentFloor;
  const allClear = progress.highestFloor > FLOORS.length - 1;

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
  }, []);

  const state = (id: number) =>
    allClear ? 'cleared' : id === cur ? 'current' : id < progress.highestFloor || (allClear && id <= cur) ? 'cleared' : id <= progress.highestFloor ? 'open' : 'locked';

  const first = progress.highestFloor === 0 && !canResume;
  const pf = preview !== null ? FLOORS[preview] : null;

  return (
    <main className={css.screen}>
      <header className={css.top}>
        <h1 className={css.title}>{t.ui.appName}</h1>
        <div className={css.topActions}>
          <Hud />
          <button type="button" className={`${css.tool} ${css.extra}`} onClick={onBikes} title={t.bikes.link}>
            <BikeIcon size={22} /> {t.bikes.title}
          </button>
          <button type="button" className={css.tool} onClick={onCollection} title={t.ui.collection} aria-label={t.ui.collection}>
            <CardsIcon size={22} />
          </button>
          <button
            type="button"
            className={css.tool}
            aria-pressed={sound}
            title={sound ? t.ui.soundOn : t.ui.soundOff}
            aria-label={sound ? t.ui.soundOn : t.ui.soundOff}
            onClick={() => {
              setSound(!sound);
              setSoundState(!sound);
            }}
          >
            <SoundIcon on={sound} size={22} />
          </button>
          <button type="button" className={`${css.tool} ${css.lang}`} onClick={onToggleLang} title={t.ui.language} aria-label={t.ui.language}>
            {t.ui.language.slice(0, 2).toUpperCase()}
          </button>
          <button type="button" className={css.tool} onClick={() => setConfirmReset(true)} title={t.ui.startOver} aria-label={t.ui.startOver}>
            <RestartIcon size={22} />
          </button>
        </div>
      </header>

      <div className={css.sky} aria-hidden>
        <i className={css.moon} />
        {STARS.map(([x, y, r], i) => (
          <i key={i} className={css.star} style={{ left: `${x}%`, top: y, width: r, height: r }} />
        ))}
        <i className={css.cloud} style={{ left: '6%', top: 760 }} />
        <i className={css.cloud} style={{ right: '8%', top: 940, scale: '0.7' }} />
        <i className={css.cloud} style={{ left: '14%', top: 1240, scale: '0.8' }} />
        <i className={css.cloud} style={{ right: '12%', top: 1480 }} />
        <i className={css.cloud} style={{ left: '9%', top: 1800, scale: '0.75' }} />
      </div>

      <div className={css.tower}>
        <svg viewBox="0 0 340 190" className={`${css.roof} ${allClear ? css.roofDone : ''}`} aria-hidden>
          <defs>
            <linearGradient id="roofShade" x1="0" x2="1">
              <stop offset="0" stopColor="#b8402f" />
              <stop offset="0.4" stopColor="#e8644f" />
              <stop offset="1" stopColor="#a83a2b" />
            </linearGradient>
            <linearGradient id="stoneShade" x1="0" x2="1">
              <stop offset="0" stopColor="#c9bfad" />
              <stop offset="0.35" stopColor="#f1ebdf" />
              <stop offset="1" stopColor="#bdb29f" />
            </linearGradient>
          </defs>
          <line x1="170" y1="40" x2="170" y2="6" className={css.pole} />
          <path d="M170 8c12-6 22 6 36 0v20c-14 6-24-6-36 0z" className={css.flag} />
          <path d="M44 132L170 36l126 96z" fill="url(#roofShade)" />
          <path d="M82 104h176M62 118h216M106 88h128M128 72h84M148 56h44" className={css.shingle} />
          <path d="M8 190v-44h36v16h36v-16h36v16h36v-16h36v16h36v-16h36v16h36v-16h36v44z" fill="url(#stoneShade)" />
          <path d="M8 190v-44h36v16h36v-16h36v16h36v-16h36v16h36v-16h36v16h36v-16h36v44" className={css.stoneLine} />
        </svg>
        <ol className={css.floors} role="list">
          {FLOORS.map((f) => {
            const s = state(f.id);
            const isCur = s === 'current';
            const tappable = s !== 'locked';
            return (
              <li
                key={f.id}
                ref={isCur ? currentRef : undefined}
                className={`${css.storey} ${css[s]}`}
                data-section={f.section}
                role="listitem"
                {...(tappable
                  ? {
                      tabIndex: 0,
                      'aria-label': `${t.ui.floor} ${f.id + 1}: ${t.floors[f.id].title}`,
                      onClick: () => setPreview(f.id),
                      onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && setPreview(f.id),
                    }
                  : { 'aria-label': `${t.ui.floor} ${f.id + 1}` })}
              >
                <span className={css.no}>{f.id + 1}</span>
                <span className={css.wall}>
                  <i className={css.shutter} />
                  <span className={css.window}>
                    {isCur ? (
                      <span className={css.dweller}>
                        <Creature id={Math.max(0, f.id - 1)} size={62} />
                      </span>
                    ) : s === 'locked' ? (
                      <LockIcon size={18} />
                    ) : (
                      <svg viewBox="-20 -20 40 40" width="34" height="34" aria-hidden>
                        <FloorIcon icon={f.icon} />
                      </svg>
                    )}
                  </span>
                  <i className={css.shutter} />
                </span>
                <span className={css.label}>
                  {isCur && <span className={css.ring} aria-hidden />}
                  {tappable && <span className={css.name}>{t.floors[f.id].title}</span>}
                  {s === 'cleared' && (
                    <span className={css.done}>
                      <CheckIcon size={15} />
                    </span>
                  )}
                  {isCur && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnter();
                      }}
                    >
                      {canResume ? t.ui.resume : first ? t.ui.startHere : t.ui.start}
                    </button>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
        <div className={css.base} aria-hidden>
          <span className={css.door} />
        </div>
      </div>
      <div className={css.ground} aria-hidden>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0 120C240 40 420 60 620 110s520 40 820-40v150H0z" fill="#8fd6a4" />
          <path d="M0 160c300-70 520-30 760 0s460 10 680-40v100H0z" fill="#5fbf80" />
        </svg>
      </div>

      {pf && (
        <div className="sheetBackdrop" onClick={() => setPreview(null)}>
          <div className="sheet" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
            <p className={css.previewNumber}>
              {t.ui.floor} {pf.id + 1}
            </p>
            <h2 className={css.previewTitle}>{t.floors[pf.id].title}</h2>
            <p className={css.previewIdea}>{t.floors[pf.id].teaser}</p>
            <div className="sheetButtons">
              {pf.id === cur ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setPreview(null);
                    onEnter();
                  }}
                >
                  {canResume ? t.ui.resume : t.ui.start}
                </button>
              ) : (
                <p className={css.previewCleared}>{state(pf.id) === 'cleared' && (
                    <>
                      <CheckIcon size={18} /> {t.ui.cleared}
                    </>
                  )}</p>
              )}
              <button type="button" className="btn btn-quiet" onClick={() => setPreview(null)}>
                {t.ui.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmReset && (
        <div className="sheetBackdrop" onClick={() => setConfirmReset(false)}>
          <div className="sheet" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
            <p className="sheetQuestion">{t.ui.startOverConfirm}</p>
            <div className="sheetButtons">
              <button type="button" className="btn btn-quiet" onClick={() => setConfirmReset(false)}>
                {t.ui.cancel}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setConfirmReset(false);
                  onReset();
                }}
              >
                {t.ui.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
