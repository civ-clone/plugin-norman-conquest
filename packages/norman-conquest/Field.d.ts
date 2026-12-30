import { Kind } from '@civ-clone/base-battle';
import Game from '@civ-clone/core-game/Game';
import { Position } from '@civ-clone/core-scenario';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
export type Area = {
    x: number;
    y: number;
    width: number;
    height: number;
};
export declare const isIn: (tile: Tile, { x, y, width, height }: Area) => boolean;
/** How many steps apart two tiles are on a map with edges, whatever is between them. */
export declare const apart: (a: Tile, b: Tile) => number;
/** The field as it stands when a unit asks for its orders. */
export declare class Field {
    private game;
    private unit;
    constructor(game: Game, unit: Unit);
    turn(): number;
    tile({ x, y }: Position): Tile;
    /** The other side's units on the ground, or those of `kinds`: not ships, nor who is aboard one. */
    foes(...kinds: Kind[]): Unit[];
    /** The unit's own side, or those of `kinds`. */
    own(...kinds: Kind[]): Unit[];
    /** The nearest of `units` to the one asking, or `null`. */
    nearest(units: Unit[]): Unit | null;
    /** The free place of `places` nearest to the unit: its own, if it stands on one. */
    place(places: Position[], most?: number): Tile | null;
}
export default Field;
