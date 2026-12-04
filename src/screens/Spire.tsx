import { useEffect, useRef, useState } from 'react';
import { Hud } from '../components/Effects';
import { CheckIcon, SoundIcon } from '../components/Icons';
import { setSound, soundOn } from '../lib/sound';
import { FLOORS } from '../content/floors';
import type { Progress } from '../state/floorLoop';
import { FloorIcon } from '../components/FloorIcon';
import { useStrings } from '../i18n';
import css from './Spire.module.css';

// The map: one winding path of floors, ground at the bottom, the spire at the top.
const W = 400;
const GAP = 132;
const TOP = 250; // room for the spire
const BOTTOM = 150; // room for the start
const R = 34;
const SWAY = [0, -82, 34, -48, 86, -18, -92, 52, -34, 78, -60, 20];

function layout() {
  const n = FLOORS.length;
  const height = TOP + (n - 1) * GAP + BOTTOM;
  const nodes = FLOORS.map((f, i) => ({ id: f.id, x: W / 2 + SWAY[i % SWAY.length], y: height - BOTTOM - i * GAP }));
  return { height, nodes };
}

type Pt = { x: number; y: number };
const curve = (a: Pt, b: Pt) => `C${a.x} ${(a.y + b.y) / 2} ${b.x} ${(a.y + b.y) / 2} ${b.x} ${b.y}`;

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
  const currentRef = useRef<SVGGElement>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [sound, setSoundState] = useState(soundOn);
  const { height, nodes } = layout();
  const cur = progress.currentFloor;
  const allClear = progress.highestFloor > FLOORS.length - 1;

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
  }, []);

  const start: Pt = { x: W / 2, y: height - 40 };
  const summit: Pt = { x: W / 2, y: 150 };
  const points = [start, ...nodes, summit];
  // The walked part of the path: from the start up to the current floor.
  const walked = allClear ? points : points.slice(0, cur + 2);
  const ahead = allClear ? [] : points.slice(cur + 1);
  const toPath = (pts: Pt[]) => pts.reduce((d, p, i) => (i === 0 ? `M${p.x} ${p.y}` : `${d} ${curve(pts[i - 1], p)}`), '');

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
          <button type="button" className={`${css.link} ${css.extra}`} onClick={onBikes}>
            {t.bikes.link}
          </button>
          <button type="button" className={css.link} onClick={onCollection}>
            {t.ui.collection}
          </button>
          <button type="button" className={css.link} onClick={onParents}>
            {t.ui.forParents}
          </button>
          <button
            type="button"
            className={css.link}
            aria-pressed={sound}
            onClick={() => {
              setSound(!sound);
              setSoundState(!sound);
            }}
          >
            <SoundIcon on={sound} size={18} /> {sound ? t.ui.soundOn : t.ui.soundOff}
          </button>
          <button type="button" className={css.link} onClick={onToggleLang}>
            {t.ui.language}
          </button>
          <button type="button" className={css.link} onClick={() => setConfirmReset(true)}>
            {t.ui.startOver}
          </button>
        </div>
      </header>

      <div className={css.mapWrap}>
        <svg viewBox={`0 0 ${W} ${height}`} className={css.map} role="list">
          {/* sky */}
          <g className={css.cloud} aria-hidden>
            <path d="M40 120 a18 18 0 0 1 30 -14 a22 22 0 0 1 40 6 a14 14 0 0 1 4 26 h-70 a14 14 0 0 1 -4 -18 Z" />
            <path d="M288 64 a14 14 0 0 1 24 -10 a18 18 0 0 1 32 6 a12 12 0 0 1 2 22 h-56 a12 12 0 0 1 -2 -18 Z" />
            <path d="M300 300 a12 12 0 0 1 20 -8 a15 15 0 0 1 26 5 a10 10 0 0 1 2 18 h-46 a10 10 0 0 1 -2 -15 Z" />
          </g>

          {/* the spire, waiting at the top */}
          <g className={allClear ? css.spireDone : css.spire} aria-hidden>
            <path d={`M${W / 2 - 34} 150 L${W / 2 - 26} 70 L${W / 2 + 26} 70 L${W / 2 + 34} 150 Z`} />
            <path d={`M${W / 2 - 34} 72 L${W / 2} 18 L${W / 2 + 34} 72 Z`} />
            <path d={`M${W / 2 - 10} 150 L${W / 2 - 10} 128 A10 10 0 0 1 ${W / 2 + 10} 128 L${W / 2 + 10} 150`} className={css.window} />
            <line x1={W / 2} y1="18" x2={W / 2} y2="-6" className={css.pole} />
            <path d={`M${W / 2} -6 l24 8 l-24 8 Z`} className={css.flag} />
          </g>

          {/* the path */}
          {ahead.length > 1 && <path d={toPath(ahead)} className={css.pathAhead} />}
          <path d={toPath(walked)} className={css.pathWalked} />

          {/* the start */}
          <g aria-hidden>
            <path d={`M20 ${height - 18} Q${W / 2} ${height - 70} ${W - 20} ${height - 18}`} className={css.hill} />
            <circle cx={start.x} cy={start.y} r={7} className={css.startDot} />
          </g>

          {nodes.map((n) => {
            const s = state(n.id);
            const isCur = s === 'current';
            const tappable = s !== 'locked';
            const pillLeft = n.x > W / 2;
            return (
              <g
                key={n.id}
                ref={isCur ? currentRef : undefined}
                transform={`translate(${n.x} ${n.y})`}
                className={`${css.node} ${css[s]}`}
                role="listitem"
                {...(tappable
                  ? {
                      tabIndex: 0,
                      'aria-label': `${t.ui.floor} ${n.id + 1}: ${t.floors[n.id].title}`,
                      onClick: () => setPreview(n.id),
                      onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && setPreview(n.id),
                    }
                  : { 'aria-label': `${t.ui.floor} ${n.id + 1}` })}
              >
                {isCur && <circle r={R + 10} className={css.ring} />}
                <circle r={R} className={css.disc} />
                <g className={css.icon}>
                  <FloorIcon icon={FLOORS[n.id].icon} />
                </g>
                {s === 'cleared' && (
                  <g transform={`translate(${R * 0.72} ${-R * 0.72})`}>
                    <circle r={11} className={css.badge} />
                    <path d="M-5 0 l3.5 3.5 l6 -7" className={css.badgeCheck} />
                  </g>
                )}
                {isCur && (
                  <g transform={`translate(${pillLeft ? -R - 16 : R + 16} 0)`} className={css.pill}>
                    <rect x={pillLeft ? -112 : 0} y={-17} width={112} height={34} rx={17} />
                    <text x={pillLeft ? -56 : 56} y={6}>
                      {first ? t.ui.startHere : t.ui.youAreHere}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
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
