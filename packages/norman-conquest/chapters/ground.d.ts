import { FixedMap, OpeningUnit, Position } from '@civ-clone/core-scenario';
import { LandmarkDefinition } from '@civ-clone/core-landmark';
import Unit from '@civ-clone/core-unit/Unit';
/** One of the maps `tools/make-maps.js` draws, with edges on every side. `id` is in every save of the chapter. */
export declare const mapOf: (id: string, terrain: string) => FixedMap;
export declare const at: (x: number, y: number) => Position;
/** One `type` on each of these columns of a row. */
export declare const line: (
  type: typeof Unit,
  y: number,
  ...columns: number[]
) => OpeningUnit[];
/** Every tile of `letter`'s terrain on the map, or of those in the box. */
export declare const tilesOf: (
  terrain: string,
  letter: string,
  [left, top, right, bottom]?: [number, number, number, number]
) => Position[];
/** Every tile of a box. */
export declare const boxOf: (
  left: number,
  top: number,
  right: number,
  bottom: number
) => Position[];
/** The tiles of a road from place to place, each a step from the last, without its ends' repeats. */
export declare const roadThrough: (...places: [number, number][]) => Position[];
export declare const landmark: (
  chapter: string,
  id: string,
  kind: string,
  tiles: Position[]
) => LandmarkDefinition;
