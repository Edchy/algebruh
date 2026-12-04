import { useEffect, useRef, useState } from 'react';
import { Hud } from '../components/Effects';
import { Lock, Star } from 'lucide-react';
import { BikeIcon, CardsIcon, CheckIcon, RestartIcon, SoundIcon, StatsIcon } from '../components/Icons';
import { Creature } from '../components/Creature';
import { setSound, soundOn } from '../lib/sound';
import { FLOORS } from '../content/floors';
import type { Progress } from '../state/floorLoop';
import type { Floor } from '../content/types';
import { FloorIcon } from '../components/FloorIcon';
import { useStrings } from '../i18n';
import css from './Spire.module.css';

// The map is the tower itself, cut open like a doll's house: twenty rooms, one above the other,
// joined by ladders. Rooms he has cleared have the lamp on; the creature he last won stands in
// the room he is in; rooms above are dark.

// A few fixed stars near the top: [left %, top px, size px].
const STARS: [number, number, number][] = [[8, 90, 3], [17, 210, 2], [26, 60, 2], [33, 300, 3], [71, 120, 2], [79, 260, 3], [88, 70, 2], [93, 380, 2], [12, 430, 2], [64, 420, 2], [45, 30, 2], [84, 520, 3], [22, 560, 2]];

type RoomState = 'cleared' | 'current' | 'open' | 'locked';

/** One storey of the tower, seen from the side with the front wall taken away. */
function Room({ floor, state, top }: { floor: Floor; state: RoomState; top: boolean }) {
  const ladderRight = floor.id % 2 === 0;
  const lx = ladderRight ? 264 : 72; // ladder
  const fx = ladderRight ? 78 : 226; // picture frame
  const cx = ladderRight ? 176 : 122; // where the creature stands
  const lit = state !== 'locked';
  return (
    <svg viewBox="-10 0 380 124" className={css.room} aria-hidden>
      {/* the stone side walls */}
      <rect x="0" y="0" width="34" height="124" className={css.pillarL} />
      <rect x="326" y="0" width="34" height="124" className={css.pillarR} />
      <path d="M0 31h34M0 62h34M0 93h34M17 0v31M10 31v31M22 62v31M326 31h34M326 62h34M326 93h34M343 0v31M336 31v31M348 62v31" className={css.mortar} />
      {/* the room: wallpaper, panelling, wooden floor */}
      <rect x="34" y="0" width="292" height="112" className={css.back} />
      <path d="M58 0v84M82 0v84M106 0v84M130 0v84M154 0v84M178 0v84M202 0v84M226 0v84M250 0v84M274 0v84M298 0v84" className={css.stripe} />
      <rect x="34" y="84" width="292" height="22" className={css.panel} />
      <path d="M34 84h292" className={css.rail} />
      <rect x="34" y="106" width="292" height="6" className={css.planks} />
      <rect x="34" y="0" width="292" height="9" className={css.ceiling} />
      {/* a picture of what this floor is about */}
      <rect x={fx} y="26" width="56" height="46" rx="5" className={css.frame} />
      <g transform={`translate(${fx + 28} 49) scale(0.92)`} className={css.emblem}>
        <FloorIcon icon={floor.icon} />
      </g>
      {state === 'cleared' && <Star x={fx + 42} y={14} width={24} height={24} className={css.gold} />}
      {/* the lamp */}
      <path d="M180 0v15" className={css.cord} />
      {lit && <circle cx="180" cy="34" r="34" className={css.glow} />}
      <path d="M167 29l7-14h12l7 14z" className={lit ? css.shadeOn : css.shadeOff} />
      {/* the ladder up to the next room */}
      {!top && (
        <g>
          <rect x={lx - 6} y="0" width="36" height="8" className={css.hatch} />
          <path d={`M${lx} 106V-4M${lx + 24} 106V-4`} className={css.ladder} />
          <path d={[94, 80, 66, 52, 38, 24, 10].map((y) => `M${lx} ${y}h24`).join('')} className={css.rung} />
        </g>
      )}
      {state === 'current' && (
        <g transform={`translate(${cx} 44)`} className={css.dweller}>
          <Creature id={Math.max(0, floor.id - 1)} size={66} />
        </g>
      )}
      {!lit && (
        <>
          <rect x="34" y="0" width="292" height="112" className={css.dark} />
          <Lock x={168} y={42} width={24} height={24} className={css.lockMark} />
        </>
      )}
      {/* the floor slab, sticking out a little on both sides */}
      <rect x="-8" y="112" width="376" height="12" rx="3" className={css.slab} />
      <path d="M-6 114h372" className={css.slabLight} />
      {/* the floor number, on a plaque on the wall */}
      <rect x="4" y="42" width="26" height="30" rx="6" className={css.plaque} />
      <text x="17" y="63" className={css.plaqueNo}>
        {floor.id + 1}
      </text>
    </svg>
  );
}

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
        <i className={css.cloud} style={{ left: '6%', top: 760 }} />
        <i className={css.cloud} style={{ right: '8%', top: 940, scale: '0.7' }} />
        <i className={css.cloud} style={{ left: '14%', top: 1240, scale: '0.8' }} />
        <i className={css.cloud} style={{ right: '12%', top: 1480 }} />
        <i className={css.cloud} style={{ left: '9%', top: 1800, scale: '0.75' }} />
      </div>

      <div className={css.tower}>
        <svg viewBox="-30 -34 420 186" className={`${css.roof} ${allClear ? css.roofDone : ''}`} aria-hidden>
          <path d="M180 22V-26" className={css.pole} />
          <path d="M180 -26c14-7 26 7 42 0v24c-16 7-28-7-42 0z" className={css.flag} />
          <path d="M-22 152L180 18l202 134z" className={css.tiles} />
          <path d="M-22 152L180 18l202 134" className={css.tileEdge} />
          <path d="M22 124h316M62 98h236M102 72h156M140 46h80" className={css.tileRow} />
          <circle cx="180" cy="110" r="19" className={css.atticFrame} />
          <circle cx="180" cy="110" r="13" className={allClear ? css.atticOn : css.atticOff} />
          <path d="M180 97v26M167 110h26" className={css.atticBars} />
        </svg>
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
                      'aria-label': `${t.ui.floor} ${f.id + 1}: ${t.floors[f.id].title}`,
                      onClick: () => setPreview(f.id),
                      onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && setPreview(f.id),
                    }
                  : { 'aria-label': `${t.ui.floor} ${f.id + 1}` })}
              >
                <span />
                <Room floor={f} state={s} top={f.id === FLOORS.length - 1} />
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
        <svg viewBox="-30 0 420 104" className={css.base} aria-hidden>
          <rect x="-12" y="0" width="384" height="104" className={css.footing} />
          <path d="M-12 26h384M-12 52h384M-12 78h384M40 0v26M120 0v26M240 0v26M320 0v26M0 26v26M80 26v26M280 26v26M360 26v26M40 52v26M110 52v26M250 52v26M320 52v26" className={css.mortar} />
          <path d="M146 104V52a34 34 0 0 1 68 0v52z" className={css.doorFrame} />
          <path d="M154 104V54a26 26 0 0 1 52 0v50z" className={css.doorWood} />
          <path d="M180 30v74" className={css.doorSplit} />
          <circle cx="188" cy="72" r="3.5" className={css.knob} />
          <circle cx="126" cy="50" r="15" className={css.lanternGlow} />
          <circle cx="234" cy="50" r="15" className={css.lanternGlow} />
          <rect x="121" y="42" width="10" height="15" rx="3" className={css.lantern} />
          <rect x="229" y="42" width="10" height="15" rx="3" className={css.lantern} />
        </svg>
      </div>
      <div className={css.ground} aria-hidden>
        <i className={css.sun} />
        <i className={css.tree} style={{ left: '12%', bottom: 78 }} />
        <i className={css.tree} style={{ left: '24%', bottom: 96, scale: '0.75' }} />
        <i className={css.tree} style={{ right: '13%', bottom: 84, scale: '0.9' }} />
        <i className={css.tree} style={{ right: '26%', bottom: 100, scale: '0.7' }} />
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0 120C240 40 420 60 620 110s520 40 820-40v150H0z" fill="#9adcae" />
          <path d="M0 160c300-70 520-30 760 0s460 10 680-40v100H0z" fill="#62c383" />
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
