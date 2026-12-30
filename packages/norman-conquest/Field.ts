import { Kind, isOf } from '@civ-clone/base-battle';
import Game from '@civ-clone/core-game/Game';
import { Position } from '@civ-clone/core-scenario';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

export type Area = { x: number; y: number; width: number; height: number };

export const isIn = (tile: Tile, { x, y, width, height }: Area): boolean =>
  tile.x() >= x &&
  tile.x() < x + width &&
  tile.y() >= y &&
  tile.y() < y + height;

/** How many steps apart two tiles are on a map with edges, whatever is between them. */
export const apart = (a: Tile, b: Tile): number =>
  Math.max(Math.abs(a.x() - b.x()), Math.abs(a.y() - b.y()));

/** The field as it stands when a unit asks for its orders. */
export class Field {
  constructor(private game: Game, private unit: Unit) {}

  turn(): number {
    return this.game.turn.value();
  }

  tile({ x, y }: Position): Tile {
    return this.unit.tile().map().get(x, y);
  }

  /** The other side's units on the ground, or those of `kinds`: not ships, nor who is aboard one. */
  foes(...kinds: Kind[]): Unit[] {
    return this.game.units
      .entries()
      .filter(
        (other: Unit): boolean =>
          other.player() !== this.unit.player() &&
          !other.destroyed() &&
          other.tile().isLand() &&
          (kinds.length === 0 || isOf(other, kinds))
      );
  }

  /** The unit's own side, or those of `kinds`. */
  own(...kinds: Kind[]): Unit[] {
    return this.game.units
      .getByPlayer(this.unit.player())
      .filter(
        (other: Unit): boolean =>
          !other.destroyed() && (kinds.length === 0 || isOf(other, kinds))
      );
  }

  /** The nearest of `units` to the one asking, or `null`. */
  nearest(units: Unit[]): Unit | null {
    const from = this.unit.tile();

    return (
      units
        .map((other: Unit): [Unit, number] => [
          other,
          apart(from, other.tile()),
        ])
        .sort(([, a], [, b]): number => a - b)[0]?.[0] ?? null
    );
  }

  /** The free place of `places` nearest to the unit: its own, if it stands on one. */
  place(places: Position[], most: number = 1): Tile | null {
    const here = this.unit.tile(),
      tiles = places.map((place): Tile => this.tile(place));

    if (tiles.includes(here)) {
      return here;
    }

    return (
      tiles
        .filter(
          (tile: Tile): boolean =>
            this.game.units.getByTile(tile).length < most &&
            this.game.units
              .getByTile(tile)
              .every(
                (other: Unit): boolean => other.player() === this.unit.player()
              )
        )
        .sort((a, b): number => apart(here, a) - apart(here, b))[0] ?? null
    );
  }
}

export default Field;
