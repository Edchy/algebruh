// The drawn tower and the ground it stands on. The map stacks twenty rooms; the welcome
// screen shows the same pieces small.

import { Lock, Star } from 'lucide-react';
import type { Floor } from '../content/types';
import { FloorIcon } from './FloorIcon';
import css from './Tower.module.css';

export type RoomState = 'cleared' | 'current' | 'open' | 'locked';

/** One storey of the tower, seen from the side with the front wall taken away. */
export function Room({ floor, state, top }: { floor: Floor; state: RoomState; top: boolean }) {
  const ladderRight = floor.id % 2 === 0;
  const lx = ladderRight ? 264 : 72; // ladder
  const fx = ladderRight ? 78 : 226; // picture frame
  const cx = ladderRight ? 176 : 122; // where the creature stands
  const lit = state !== 'locked';
  const emblem = (
    <g transform={`translate(${fx + 28} 49) scale(0.92)`} className={css.emblem}>
      <FloorIcon icon={floor.icon} />
    </g>
  );
  return (
    <svg viewBox="-10 0 380 124" className={css.room} data-section={floor.section} data-state={state} aria-hidden>
      {/* everything but the number and the picture goes through the pixel filter, so those two stay sharp */}
      <g filter="url(#pixel)">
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
        {!lit && emblem}
        {state === 'cleared' && <Star x={fx + 42} y={14} width={24} height={24} className={css.gold} />}
        {/* a torch on the back wall; it burns when the room is open */}
        {lit && <circle cx="180" cy="30" r="36" className={css.glow} />}
        <path d="M180 36v22M172 40h16" className={css.torch} />
        {lit && <Flame x={180} y={36} delay={(floor.id * 0.37) % 1.3} big />}
        {/* the ladder up to the next room */}
        {!top && (
          <g>
            <rect x={lx - 6} y="0" width="36" height="8" className={css.hatch} />
            <path d={`M${lx} 106V-4M${lx + 24} 106V-4`} className={css.ladder} />
            <path d={[94, 80, 66, 52, 38, 24, 10].map((y) => `M${lx} ${y}h24`).join('')} className={css.rung} />
          </g>
        )}
        {state === 'current' && (
          <>
            <ellipse cx={cx + 33} cy="107" rx="22" ry="4" className={css.footShadow} />
            <g transform={`translate(${cx} 44)`} className={css.dweller}>
              <Mage size={66} plain />
            </g>
          </>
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
        <rect x="4" y="42" width="26" height="30" rx="6" className={css.plaque} />
      </g>
      {lit && emblem}
      {/* the floor number, on a plaque on the wall */}
      <text x="17" y="63" className={css.plaqueNo}>
        {floor.id + 1}
      </text>
    </svg>
  );
}

/**
 * The top of the tower: a steep witch-hat spire between two corner turrets, battlements along the
 * eaves, and a banner carrying the dragon king's sunglasses. The banner turns gold and the attic
 * lights up when all is cleared.
 */
export function Roof({ done, className = '' }: { done?: boolean; className?: string }) {
  return (
    <svg viewBox="-30 -150 420 302" className={`${css.roof} ${done ? css.roofDone : ''} ${className}`} aria-hidden>
      {/* the banner */}
      <path d="M180 -84V-146" className={css.pole} />
      <g className={css.flag}>
        <path d="M180 -144h66l-12 21l12 21h-66z" className={css.banner} />
        <path d="M186 -138h48M186 -108h48" className={css.bannerTrim} />
        {/* sunglasses: two lenses, a bridge, and a glint */}
        <path d="M189 -132h48v3h-48z" className={css.shades} />
        <rect x="192" y="-132" width="18" height="12" className={css.shades} />
        <rect x="216" y="-132" width="18" height="12" className={css.shades} />
        <path d="M195 -129h6v3h-6zM219 -129h6v3h-6z" className={css.glint} />
      </g>
      {/* corner turrets with their own caps */}
      {[10, 310].map((x) => (
        <g key={x}>
          <rect x={x} y="84" width="40" height="68" className={x < 100 ? css.pillarL : css.pillarR} />
          <path d={`M${x} 106h40M${x} 128h40M${x + 20} 84v22M${x + 12} 106v22M${x + 28} 128v24`} className={css.mortar} />
          <rect x={x + 14} y="100" width="12" height="20" className={done ? css.atticOn : css.slit} />
          <path d={`M${x - 8} 84L${x + 20} 16L${x + 48} 84Z`} className={css.tiles} />
          <path d={`M${x - 8} 84L${x + 20} 16L${x + 48} 84`} className={css.tileEdge} />
          <circle cx={x + 20} cy="12" r="5" className={css.finial} />
        </g>
      ))}
      {/* the spire: steep, with eaves that flare out */}
      <path d="M36 152Q150 96 180 -90Q210 96 324 152Z" className={css.tiles} />
      <path d="M36 152Q150 96 180 -90Q210 96 324 152" className={css.tileEdge} />
      <path d="M78 130h204M112 104h136M136 76h88M152 44h56M164 8h32M172 -30h16" className={css.tileRow} />
      <circle cx="180" cy="-92" r="6" className={css.finial} />
      {/* the attic window */}
      <path d="M160 132V104a20 20 0 0 1 40 0v28z" className={css.atticFrame} />
      <path d="M166 132V105a14 14 0 0 1 28 0v27z" className={done ? css.atticOn : css.atticOff} />
      <path d="M180 92v40M166 112h28" className={css.atticBars} />
      {/* battlements along the eaves */}
      <rect x="-22" y="140" width="404" height="12" className={css.slab} />
      <path d="M-22 140v-12h24v12M26 140v-12h24v12M74 140v-12h24v12M122 140v-12h24v12M214 140v-12h24v12M262 140v-12h24v12M310 140v-12h24v12M358 140v-12h24v12" className={css.merlon} />
    </svg>
  );
}

// ---------- the ground ----------
// Both hills are drawn in pixels around the middle of the door (x = 0), far wider than any
// screen, so nothing stretches and every tree stands exactly on the line it grows from.

const HALF = 2000;
/** Top of the far hill, in the far drawing (the grass at the door is y = 200). */
const farY = (x: number) => 118 + 26 * Math.sin(x / 290 + 0.6) + 10 * Math.sin(x / 113 + 2);
/** Top of the near grass: level under the tower, rolling gently further out. */
const nearY = (x: number) => 10 + 14 * (1 - Math.cos(Math.max(0, Math.abs(x) - 240) / 210));
/** A darker band of grass closest to us. */
const frontY = (x: number) => 104 + 10 * Math.sin(x / 260 + 1);

const hill = (y: (x: number) => number, bottom: number) => {
  let d = `M${-HALF} ${bottom}`;
  for (let x = -HALF; x <= HALF; x += 20) d += `L${x} ${y(x).toFixed(1)}`;
  return `${d}L${HALF} ${bottom}Z`;
};

/** One live flame with its tip at the top; (x, y) is where it sits on the wick. */
function Flame({ x, y, delay, big }: { x: number; y: number; delay: number; big?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${big ? 2 : 1})`}>
      <g className={css.flame} style={{ animationDelay: `${-delay}s` }}>
        <path d="M0 0C-4 -3 -2.500 -7 0 -11C2.500 -7 4 -3 0 0Z" className={css.flameOuter} />
        <path d="M0 -0.500C-1.800 -2 -1 -4 0 -6C1 -4 1.800 -2 0 -0.500Z" className={css.flameCore} />
      </g>
    </g>
  );
}

/** A dark pine: three tiers on a short trunk, with the moon catching one edge. */
function Tree({ x, y, s, far }: { x: number; y: number; s: number; far?: boolean }) {
  const leaf = far ? css.leafFar : css.leaf;
  return (
    <g transform={`translate(${x} ${y.toFixed(1)}) scale(${s})`}>
      <ellipse cx="6" cy="1" rx="34" ry="6" className={css.shade} />
      <rect x="-6" y="-28" width="12" height="32" rx="3" className={far ? css.trunkFar : css.trunk} />
      <path d="M-40 -22L0 -74L40 -22Z" className={leaf} />
      <path d="M-32 -56L0 -106L32 -56Z" className={leaf} />
      <path d="M-23 -90L0 -138L23 -90Z" className={leaf} />
      <path d="M0 -138L-23 -90L-12 -90L0 -116ZM0 -106L-32 -56L-18 -56L0 -84ZM0 -74L-40 -22L-24 -22L0 -52Z" className={css.leafLight} />
    </g>
  );
}

/** The hooded figure who stands on the floor he is on. Drawn in a 120 box like the old creatures. */
/** `plain` when it already stands inside something pixelated. */
export function Mage({ size = 120, plain }: { size?: number; plain?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={plain ? undefined : css.mage} aria-hidden>
      <path d="M92 112V22" className={css.staff} />
      <circle cx="92" cy="16" r="15" className={css.orbGlow} />
      <circle cx="92" cy="16" r="7" className={css.orb} />
      <path d="M52 20C30 26 26 52 24 110H82C80 52 76 26 52 20Z" className={css.cloak} />
      <path d="M52 30C40 34 36 46 38 62H66C68 46 64 34 52 30Z" className={css.hood} />
      <circle cx="46" cy="50" r="3.5" className={css.eyes} />
      <circle cx="58" cy="50" r="3.5" className={css.eyes} />
      <path d="M53 66V108M26 108H80" className={css.cloakTrim} />
    </svg>
  );
}

const FAR_TREES: [number, number][] = [[-1500, 0.62], [-1120, 0.7], [-800, 0.58], [-330, 0.66], [300, 0.6], [520, 0.7], [860, 0.6], [1240, 0.68], [1620, 0.6]];
const NEAR_TREES: [number, number][] = [[-1720, 1], [-1280, 0.9], [-930, 1.05], [-610, 0.92], [-390, 1.1], [370, 1.05], [640, 0.9], [1010, 1.08], [1400, 0.92], [1780, 1]];

/** The stone footing with the door, standing on the grass. Its width is the tower's width. */
export function Foot({ className = '' }: { className?: string }) {
  return (
    <div className={`${css.foot} ${className}`} aria-hidden>
      {/* behind the tower: the moon and the far hill with its pines */}
      <svg viewBox={`${-HALF} 0 ${HALF * 2} 240`} className={css.far}>
        <defs>
          <radialGradient id="sunGlow">
            <stop offset="0.4" stopColor="#cfe3ff" stopOpacity="0.4" />
            <stop offset="1" stopColor="#cfe3ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="-600" cy={farY(-600) - 4} r="150" fill="url(#sunGlow)" />
        <circle cx="-600" cy={farY(-600) - 4} r="58" className={css.sun} />
        {FAR_TREES.map(([x, s]) => (
          <Tree key={x} x={x} y={farY(x) + 3} s={s} far />
        ))}
        <path d={hill(farY, 240)} className={css.hillFar} />
      </svg>

      <svg viewBox="-30 0 420 104" className={css.base}>
        <rect x="-12" y="0" width="384" height="104" className={css.footing} />
        <path d="M-12 26h384M-12 52h384M-12 78h384M40 0v26M120 0v26M240 0v26M320 0v26M0 26v26M80 26v26M280 26v26M360 26v26M40 52v26M110 52v26M250 52v26M320 52v26M0 78v26M70 78v26M290 78v26M360 78v26" className={css.mortar} />
        <path d="M146 104V52a34 34 0 0 1 68 0v52z" className={css.doorFrame} />
        <path d="M154 104V54a26 26 0 0 1 52 0v50z" className={css.doorWood} />
        <path d="M180 30v74" className={css.doorSplit} />
        <circle cx="188" cy="72" r="3.5" className={css.knob} />
        <circle cx="126" cy="50" r="15" className={css.lanternGlow} />
        <circle cx="234" cy="50" r="15" className={css.lanternGlow} />
        {/* a torch on each side of the door */}
        {[126, 234].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 50v18M${x - 7} 53h14`} className={css.torch} />
            <Flame x={x} y={50} delay={i * 0.5} big />
          </g>
        ))}
      </svg>

      {/* in front of the tower: the grass it stands on, the path from the door, nearer trees */}
      <svg viewBox={`${-HALF} 0 ${HALF * 2} 170`} className={css.near}>
        <path d={hill(nearY, 170)} className={css.hillNear} />
        <ellipse cx="0" cy="13" rx="214" ry="7" className={css.shade} />
        {NEAR_TREES.map(([x, s]) => (
          <Tree key={x} x={x} y={nearY(x) + 20} s={s} />
        ))}
        {/* bushes against the two corners of the footing */}
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${side * 204} 16) scale(${side} 1)`}>
            <ellipse cx="6" cy="2" rx="46" ry="6" className={css.shade} />
            <circle cx="-18" cy="-12" r="17" className={css.leaf} />
            <circle cx="24" cy="-9" r="14" className={css.leaf} />
            <circle cx="4" cy="-18" r="22" className={css.leaf} />
            {/* a crystal growing out of the thorns */}
            <circle cx="34" cy="-18" r="20" className={css.crystalGlow} />
            <path d="M34 -40L42 -18L34 0L26 -18Z" className={css.crystal} />
          </g>
        ))}
        <path d={hill(frontY, 170)} className={css.hillFront} />
        <path d="M-27 10C-30 60 -70 110 -118 170H118C70 110 30 60 27 10Z" className={css.path} />
        <path d="M-27 10C-30 60 -70 110 -118 170" className={css.pathEdge} />
        <path d="M27 10C30 60 70 110 118 170" className={css.pathEdge} />
        <path d="M-27 10h54" className={css.step} />
      </svg>
    </div>
  );
}

/** A soft cloud; place it with `style`. */
export function Cloud({ style }: { style: React.CSSProperties }) {
  return <i className={css.cloud} style={style} />;
}
