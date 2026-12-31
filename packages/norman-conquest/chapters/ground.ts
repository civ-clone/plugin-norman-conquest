import { FixedMap, OpeningUnit, Position } from '@civ-clone/core-scenario';
import Forest from '@civ-clone/base-terrain-forest/Forest';
import Grassland from '@civ-clone/base-terrain-grassland/Grassland';
import Hills from '@civ-clone/base-terrain-hills/Hills';
import { LandmarkDefinition } from '@civ-clone/core-landmark';
import Ocean from '@civ-clone/base-terrain-ocean/Ocean';
import Plains from '@civ-clone/base-terrain-plains/Plains';
import River from '@civ-clone/base-terrain-river/River';
import Swamp from '@civ-clone/base-terrain-swamp/Swamp';
import Unit from '@civ-clone/core-unit/Unit';

// What the chapters write their ground and their armies with.

/** One of the maps `tools/make-maps.js` draws, with edges on every side. `id` is in every save of the chapter. */
export const mapOf = (id: string, terrain: string): FixedMap => {
  const rows = terrain.trim().split('\n');

  return {
    id: `norman-conquest-${id}`,
    topologyId: 'square',
    width: rows[0]!.length,
    height: rows.length,
    terrain,
    legend: {
      g: Grassland,
      p: Plains,
      f: Forest,
      h: Hills,
      r: River,
      s: Swamp,
      o: Ocean,
    },
    wrap: { x: false, y: false },
  };
};

export const at = (x: number, y: number): Position => ({ x, y });

/** One `type` on each of these columns of a row. */
export const line = (
  type: typeof Unit,
  y: number,
  ...columns: number[]
): OpeningUnit[] => columns.map((x) => ({ type, at: at(x, y) }));

/** Every tile of `letter`'s terrain on the map, or of those in the box. */
export const tilesOf = (
  terrain: string,
  letter: string,
  [left, top, right, bottom]: [number, number, number, number] = [0, 0, 99, 99]
): Position[] =>
  terrain
    .trim()
    .split('\n')
    .flatMap((row, y) =>
      [...row].flatMap((tile, x) =>
        tile === letter && x >= left && x <= right && y >= top && y <= bottom
          ? [at(x, y)]
          : []
      )
    );

/** Every tile of a box. */
export const boxOf = (
  left: number,
  top: number,
  right: number,
  bottom: number
): Position[] =>
  Array.from({ length: bottom - top + 1 }, (_, y) =>
    Array.from({ length: right - left + 1 }, (_, x) => at(left + x, top + y))
  ).flat();

/** The tiles of a road from place to place, each a step from the last, without its ends' repeats. */
export const roadThrough = (...places: [number, number][]): Position[] => {
  const tiles = [at(...places[0]!)];

  places.slice(1).forEach(([toX, toY]) => {
    let { x, y } = tiles[tiles.length - 1]!;

    while (x !== toX || y !== toY) {
      x += Math.sign(toX - x);
      y += Math.sign(toY - y);
      tiles.push(at(x, y));
    }
  });

  return tiles.filter(
    ({ x, y }, index) =>
      tiles.findIndex((other) => other.x === x && other.y === y) === index
  );
};

export const landmark = (
  chapter: string,
  id: string,
  kind: string,
  tiles: Position[]
): LandmarkDefinition => ({
  id: `norman-conquest-${chapter}-${id}`,
  kind,
  tiles,
});
