"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.landmark = exports.roadThrough = exports.boxOf = exports.tilesOf = exports.line = exports.at = exports.mapOf = void 0;
const Forest_1 = __importDefault(require("@civ-clone/base-terrain-forest/Forest"));
const Grassland_1 = __importDefault(require("@civ-clone/base-terrain-grassland/Grassland"));
const Hills_1 = __importDefault(require("@civ-clone/base-terrain-hills/Hills"));
const Ocean_1 = __importDefault(require("@civ-clone/base-terrain-ocean/Ocean"));
const Plains_1 = __importDefault(require("@civ-clone/base-terrain-plains/Plains"));
const River_1 = __importDefault(require("@civ-clone/base-terrain-river/River"));
const Swamp_1 = __importDefault(require("@civ-clone/base-terrain-swamp/Swamp"));
// What the chapters write their ground and their armies with.
/** One of the maps `tools/make-maps.js` draws, with edges on every side. `id` is in every save of the chapter. */
const mapOf = (id, terrain) => {
    const rows = terrain.trim().split('\n');
    return {
        id: `norman-conquest-${id}`,
        topologyId: 'square',
        width: rows[0].length,
        height: rows.length,
        terrain,
        legend: {
            g: Grassland_1.default,
            p: Plains_1.default,
            f: Forest_1.default,
            h: Hills_1.default,
            r: River_1.default,
            s: Swamp_1.default,
            o: Ocean_1.default,
        },
        wrap: { x: false, y: false },
    };
};
exports.mapOf = mapOf;
const at = (x, y) => ({ x, y });
exports.at = at;
/** One `type` on each of these columns of a row. */
const line = (type, y, ...columns) => columns.map((x) => ({ type, at: (0, exports.at)(x, y) }));
exports.line = line;
/** Every tile of `letter`'s terrain on the map, or of those in the box. */
const tilesOf = (terrain, letter, [left, top, right, bottom] = [0, 0, 99, 99]) => terrain
    .trim()
    .split('\n')
    .flatMap((row, y) => [...row].flatMap((tile, x) => tile === letter && x >= left && x <= right && y >= top && y <= bottom
    ? [(0, exports.at)(x, y)]
    : []));
exports.tilesOf = tilesOf;
/** Every tile of a box. */
const boxOf = (left, top, right, bottom) => Array.from({ length: bottom - top + 1 }, (_, y) => Array.from({ length: right - left + 1 }, (_, x) => (0, exports.at)(left + x, top + y))).flat();
exports.boxOf = boxOf;
/** The tiles of a road from place to place, each a step from the last, without its ends' repeats. */
const roadThrough = (...places) => {
    const tiles = [(0, exports.at)(...places[0])];
    places.slice(1).forEach(([toX, toY]) => {
        let { x, y } = tiles[tiles.length - 1];
        while (x !== toX || y !== toY) {
            x += Math.sign(toX - x);
            y += Math.sign(toY - y);
            tiles.push((0, exports.at)(x, y));
        }
    });
    return tiles.filter(({ x, y }, index) => tiles.findIndex((other) => other.x === x && other.y === y) === index);
};
exports.roadThrough = roadThrough;
const landmark = (chapter, id, kind, tiles) => ({
    id: `norman-conquest-${chapter}-${id}`,
    kind,
    tiles,
});
exports.landmark = landmark;
//# sourceMappingURL=ground.js.map