"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Field = exports.apart = exports.isIn = void 0;
const base_battle_1 = require("@civ-clone/base-battle");
const isIn = (tile, { x, y, width, height }) => tile.x() >= x &&
    tile.x() < x + width &&
    tile.y() >= y &&
    tile.y() < y + height;
exports.isIn = isIn;
/** How many steps apart two tiles are on a map with edges, whatever is between them. */
const apart = (a, b) => Math.max(Math.abs(a.x() - b.x()), Math.abs(a.y() - b.y()));
exports.apart = apart;
/** The field as it stands when a unit asks for its orders. */
class Field {
    constructor(game, unit) {
        this.game = game;
        this.unit = unit;
    }
    turn() {
        return this.game.turn.value();
    }
    tile({ x, y }) {
        return this.unit.tile().map().get(x, y);
    }
    /** The other side's units on the ground, or those of `kinds`: not ships, nor who is aboard one. */
    foes(...kinds) {
        return this.game.units
            .entries()
            .filter((other) => other.player() !== this.unit.player() &&
            !other.destroyed() &&
            other.tile().isLand() &&
            (kinds.length === 0 || (0, base_battle_1.isOf)(other, kinds)));
    }
    /** The unit's own side, or those of `kinds`. */
    own(...kinds) {
        return this.game.units
            .getByPlayer(this.unit.player())
            .filter((other) => !other.destroyed() && (kinds.length === 0 || (0, base_battle_1.isOf)(other, kinds)));
    }
    /** The nearest of `units` to the one asking, or `null`. */
    nearest(units) {
        var _a, _b;
        const from = this.unit.tile();
        return ((_b = (_a = units
            .map((other) => [
            other,
            (0, exports.apart)(from, other.tile()),
        ])
            .sort(([, a], [, b]) => a - b)[0]) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null);
    }
    /** The free place of `places` nearest to the unit: its own, if it stands on one. */
    place(places, most = 1) {
        var _a;
        const here = this.unit.tile(), tiles = places.map((place) => this.tile(place));
        if (tiles.includes(here)) {
            return here;
        }
        return ((_a = tiles
            .filter((tile) => this.game.units.getByTile(tile).length < most &&
            this.game.units
                .getByTile(tile)
                .every((other) => other.player() === this.unit.player()))
            .sort((a, b) => (0, exports.apart)(here, a) - (0, exports.apart)(here, b))[0]) !== null && _a !== void 0 ? _a : null);
    }
}
exports.Field = Field;
exports.default = Field;
//# sourceMappingURL=Field.js.map