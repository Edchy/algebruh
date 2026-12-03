import type { Floor } from '../types';
import { f00 } from './f00';
import { f01 } from './f01';
import { f02 } from './f02';
import { f03 } from './f03';
import { f04 } from './f04';
import { f05 } from './f05';
import { f06 } from './f06';
import { f07 } from './f07';
import { f08 } from './f08';
import { f09 } from './f09';
import { f10 } from './f10';
import { f11 } from './f11';
import { f12 } from './f12';
import { f13 } from './f13';
import { f14 } from './f14';
import { f15 } from './f15';
import { f16 } from './f16';
import { f17 } from './f17';
import { f18 } from './f18';
import { f19 } from './f19';

/** The spire, ground floor first. Add a floor by adding a file here. */
export const FLOORS: Floor[] = [f00, f01, f02, f03, f04, f05, f06, f07, f08, f09, f10, f11, f12, f13, f14, f15, f16, f17, f18, f19];

export const TOP_FLOOR = FLOORS.length - 1;

export function getFloor(id: number): Floor {
  const f = FLOORS[id];
  if (!f) throw new Error(`No floor ${id}`);
  return f;
}
