import { useEffect, useRef, useState } from 'react';
import { Hud } from '../components/Effects';
import { BikeIcon, CardsIcon, CheckIcon, RestartIcon, SoundIcon, StatsIcon } from '../components/Icons';
import { Cloud, Foot, Roof, Room, type RoomState } from '../components/Tower';
import { setSound, soundOn } from '../lib/sound';
import { FLOORS } from '../content/floors';
import { BIKES_FLOOR } from '../content/bikes';
import type { Progress } from '../state/floorLoop';
import { useStrings } from '../i18n';
import css from './Spire.module.css';

// The map is the tower itself, cut open like a doll's house: twenty rooms, one above the other,
// joined by ladders. Rooms he has cleared have the lamp on; the creature he last won stands in
// the room he is in; rooms above are dark.

// A few fixed stars near the top: [left %, top px, size px].
const STARS: [number, number, number][] = [[5, 700, 2], [15, 860, 2], [28, 1010, 3], [72, 760, 2], [86, 930, 2], [94, 1120, 3], [9, 1290, 2], [21, 1500, 2], [78, 1380, 2], [90, 1620, 3], [6, 1820, 2], [30, 2050, 2], [70, 1900, 2], [85, 2200, 2], [12, 2400, 3], [92, 2500, 2], [8, 90, 3], [17, 210, 2], [26, 60, 2], [33, 300, 3], [71, 120, 2], [79, 260, 3], [88, 70, 2], [93, 380, 2], [12, 430, 2], [64, 420, 2], [45, 30, 2], [84, 520, 3], [22, 560, 2]];

type Props = {
  progress: Progress;
  canResume: boolean;
  onEnter: () => void;
  /** Play a floor he has already reached again. */
  onGoto: (floor: number) => void;
  onToggleLang: () => void;
  onReset: () => void;
  onCollection: () => void;
  onParents: () => void;
  /** Open the bikes module; it sits on BIKES_FLOOR once that floor's door is passed. */
  onBikes: () => void;
};

export function Spire({ progress, canResume, onEnter, onGoto, onToggleLang, onReset, onCollection, onParents, onBikes }: Props) {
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
  const bikesOpen = progress.highestFloor > BIKES_FLOOR;
  const pf = preview !== null ? FLOORS[preview] : null;

  return (
    <main className={css.screen}>
      <header className={css.top}>
        <h1 className={css.title}>
          <img src="/art/logo.png" alt={t.ui.appName} />
        </h1>
        <div className={css.topActions}>
          <Hud />
          <button type="button" className={css.tool} onClick={onCollection} title={t.ui.collection} aria-label={t.ui.collection}>
            <CardsIcon size={22} />
          </button>
          <button type="button" className={css.tool} onClick={onParents} title={t.ui.forParents} aria-label={t.ui.forParents}>
            <StatsIcon size={22} />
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
        <Cloud style={{ left: '6%', top: 760 }} />
        <Cloud style={{ right: '8%', top: 940, scale: '0.7' }} />
        <Cloud style={{ left: '14%', top: 1240, scale: '0.8' }} />
        <Cloud style={{ right: '12%', top: 1480 }} />
        <Cloud style={{ left: '9%', top: 1800, scale: '0.75' }} />
      </div>

      <div className={css.tower}>
        <Roof done={allClear} className={css.roof} />
        <ol className={css.floors} role="list">
          {FLOORS.map((f) => {
            const s = state(f.id) as RoomState;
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
                      'aria-label': `${t.ui.floor} ${f.id + 1}: ${t.floors[f.id].about}`,
                      onClick: () => setPreview(f.id),
                      onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && setPreview(f.id),
                    }
                  : { 'aria-label': `${t.ui.floor} ${f.id + 1}` })}
              >
                <span />
                <Room floor={f} state={s} top={f.id === FLOORS.length - 1} />
                <span className={css.label}>
                  {tappable && (
                    <span className={css.sign}>
                      <span className={css.name}>
                        {t.ui.floor} {f.id + 1}
                      </span>
                      <span className={css.about}>{t.floors[f.id].about}</span>
                    </span>
                  )}
                  {s === 'cleared' && (
                    <span className={css.done}>
                      <CheckIcon size={15} />
                    </span>
                  )}
                  {bikesOpen && f.id === BIKES_FLOOR && (
                    <button
                      type="button"
                      className={`${css.tool} ${css.extra}`}
                      title={t.bikes.link}
                      onClick={(e) => {
                        e.stopPropagation();
                        onBikes();
                      }}
                    >
                      <BikeIcon size={22} /> {t.bikes.title}
                    </button>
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
        <Foot className={css.foot} />
      </div>

      {pf && (
        <div className="sheetBackdrop" onClick={() => setPreview(null)}>
          <div className={`sheet ${css.worldSheet}`} role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
            <h2 className={css.previewTitle}>
              {t.ui.floor} {pf.id + 1}
            </h2>
            <p className={css.previewAbout}>{t.floors[pf.id].about}</p>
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
                <>
                  {state(pf.id) === 'cleared' && (
                    <p className={css.previewCleared}>
                      <CheckIcon size={18} /> {t.ui.cleared}
                    </p>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      const id = pf.id;
                      setPreview(null);
                      onGoto(id);
                    }}
                  >
                    {state(pf.id) === 'cleared' ? t.ui.playAgain : t.ui.start}
                  </button>
                </>
              )}
              {bikesOpen && pf.id === BIKES_FLOOR && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setPreview(null);
                    onBikes();
                  }}
                >
                  <BikeIcon size={20} /> {t.bikes.link}
                </button>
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
          <div className={`sheet ${css.worldSheet}`} role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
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
