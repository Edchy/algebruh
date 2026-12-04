import { useEffect, useRef, useState } from 'react';
import { Hud } from '../components/Effects';
import { BikeIcon, CardsIcon, ChartIcon, CheckIcon, LockIcon, RestartIcon, SoundIcon } from '../components/Icons';
import { setSound, soundOn } from '../lib/sound';
import { FLOORS } from '../content/floors';
import type { Progress } from '../state/floorLoop';
import { FloorIcon } from '../components/FloorIcon';
import { useStrings } from '../i18n';
import css from './Spire.module.css';

// The map is the tower itself: twenty storeys stacked on the ground, a roof and a flag on top.

type Props = {
  progress: Progress;
  canResume: boolean;
  onEnter: () => void;
  onToggleLang: () => void;
  onReset: () => void;
  onCollection: () => void;
  onParents: () => void;
  onBikes: () => void;
};

export function Spire({ progress, canResume, onEnter, onToggleLang, onReset, onCollection, onParents, onBikes }: Props) {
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
          <button type="button" className={css.tool} onClick={onParents} title={t.ui.forParents} aria-label={t.ui.forParents}>
            <ChartIcon size={22} />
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
        <i className={css.cloud} style={{ left: '8%', top: 120 }} />
        <i className={css.cloud} style={{ right: '10%', top: 260, transform: 'scale(0.7)' }} />
        <i className={css.cloud} style={{ left: '16%', top: 620, transform: 'scale(0.8)' }} />
        <i className={css.cloud} style={{ right: '14%', top: 980 }} />
        <i className={css.cloud} style={{ left: '10%', top: 1380, transform: 'scale(0.75)' }} />
      </div>

      <div className={css.tower}>
        <svg viewBox="0 0 520 150" className={`${css.roof} ${allClear ? css.roofDone : ''}`} aria-hidden>
          <line x1="260" y1="46" x2="260" y2="6" className={css.pole} />
          <path d="M260 6l40 13-40 13z" className={css.flag} />
          <path d="M150 112L260 44l110 68z" className={css.cone} />
          <path d="M40 150v-40h44v18h44v-18h44v18h44v-18h88v18h44v-18h44v18h44v-18h44v40z" className={css.battlement} />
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
                {isCur && <span className={css.ring} aria-hidden />}
                <span className={css.no}>{f.id + 1}</span>
                <span className={css.window}>
                  <svg viewBox="-20 -20 40 40" width="34" height="34" aria-hidden>
                    <FloorIcon icon={f.icon} />
                  </svg>
                </span>
                <span className={css.name}>{tappable ? t.floors[f.id].title : '\u00a0'}</span>
                <span className={css.status}>
                  {s === 'cleared' && (
                    <span className={css.done}>
                      <CheckIcon size={18} />
                    </span>
                  )}
                  {s === 'locked' && <LockIcon size={20} />}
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
        <div className={css.ground} aria-hidden>
          <span className={css.door} />
        </div>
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
