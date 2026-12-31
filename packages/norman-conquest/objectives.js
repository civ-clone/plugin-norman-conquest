"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerObjectivesOf = exports.count = exports.objectiveRuleIds = exports.story = exports.fallen = exports.ashore = exports.castleAt = exports.holds = exports.ASHORE = exports.CASTLE_AT = exports.FEW_IN_AREA = exports.HOLDS_PLACE = exports.LOST_REASON = exports.WON_REASON = void 0;
const core_objective_1 = require("@civ-clone/core-objective");
const Field_1 = require("./Field");
const Captured_1 = __importDefault(require("@civ-clone/core-city/Rules/Captured"));
const Defeated_1 = __importDefault(require("@civ-clone/core-unit/Rules/Defeated"));
const Destroyed_1 = __importDefault(require("@civ-clone/core-unit/Rules/Destroyed"));
const Effect_1 = __importDefault(require("@civ-clone/core-rule/Effect"));
const Yields_1 = require("@civ-clone/civ1-treasury/Yields");
const Low_1 = __importDefault(require("@civ-clone/core-rule/Priorities/Low"));
const CityImprovements_1 = require("./CityImprovements");
const Moved_1 = __importDefault(require("@civ-clone/core-unit/Rules/Moved"));
const Seated_1 = __importDefault(require("@civ-clone/civ1-player/Rules/Seated"));
const isHuman_1 = __importDefault(require("@civ-clone/civ1-difficulty/isHuman"));
const core_scenario_1 = require("@civ-clone/core-scenario");
/** Why a chapter ends when what it asks has been done, and when it can't be any more. */
exports.WON_REASON = 'norman-conquest-won', exports.LOST_REASON = 'norman-conquest-lost';
/** The condition types of the campaign's own. */
exports.HOLDS_PLACE = 'norman-conquest:holds-place', exports.FEW_IN_AREA = 'norman-conquest:few-in-area', exports.CASTLE_AT = 'norman-conquest:castle-at', exports.ASHORE = 'norman-conquest:ashore';
const isArea = (area) => wholeNumbers(['x', 'y', 'width', 'height'].map((key) => area === null || area === void 0 ? void 0 : area[key])), cityAt = (game, player, x, y) => {
    var _a;
    return (_a = game.cities
        .getByPlayer(player)
        .find((city) => !city.destroyed() && city.tile().x() === x && city.tile().y() === y)) !== null && _a !== void 0 ? _a : null;
};
const wholeNumbers = (values) => values.every((value) => Number.isInteger(value) && value >= 0);
// Read from the map, and not by a city's id as `city-held` is, so a chapter's objectives can be defined as it loads,
//  in a new game and in a loaded one alike.
const conditionTypes = [
    {
        name: exports.HOLDS_PLACE,
        parameters: ['x', 'y'],
        check: ({ x, y }) => wholeNumbers([x, y]) ? [] : ['needs `x` and `y`, a tile’s'],
        evaluate: ({ x, y }, { game, player }) => ({
            current: Number(cityAt(game, player, x, y) !== null),
            target: 1,
        }),
    },
    {
        name: exports.CASTLE_AT,
        parameters: ['x', 'y'],
        check: ({ x, y }) => wholeNumbers([x, y]) ? [] : ['needs `x` and `y`, a tile’s'],
        evaluate: ({ x, y }, { game, player }) => {
            const city = cityAt(game, player, x, y);
            return {
                current: Number(city !== null &&
                    game.cityImprovements
                        .getByCity(city)
                        .some((improvement) => improvement instanceof CityImprovements_1.NormanCastle)),
                target: 1,
            };
        },
    },
    {
        name: exports.ASHORE,
        parameters: ['areas', 'count'],
        check: ({ areas, count }) => wholeNumbers([count]) && Array.isArray(areas) && areas.every(isArea)
            ? []
            : ['needs `areas`, a list of `{ x, y, width, height }`, and `count`'],
        evaluate: ({ areas, count }, { game, player }) => ({
            current: game.units
                .getByPlayer(player)
                .filter((unit) => !unit.destroyed() &&
                unit.tile().isLand() &&
                areas.some((area) => (0, Field_1.isIn)(unit.tile(), area))).length,
            target: count,
        }),
    },
    {
        name: exports.FEW_IN_AREA,
        parameters: ['area', 'count'],
        check: ({ area, count }) => wholeNumbers([count]) && isArea(area)
            ? []
            : ['needs `area`, `{ x, y, width, height }`, and `count`'],
        evaluate: ({ area, count }, { game, player }) => ({
            current: Number(game.units
                .getByPlayer(player)
                .filter((unit) => !unit.destroyed() && (0, Field_1.isIn)(unit.tile(), area)).length <= count),
            target: 1,
        }),
    },
];
/** The city on this tile is the player's. */
const holds = (x, y) => ({
    type: exports.HOLDS_PLACE,
    x,
    y,
});
exports.holds = holds;
/** There is a castle in the player's city on this tile, and not only in another of theirs. */
const castleAt = (x, y) => ({
    type: exports.CASTLE_AT,
    x,
    y,
});
exports.castleAt = castleAt;
/** So many of the player's units are on dry land in one of these areas: nobody aboard a ship, and no ship. */
const ashore = (areas, count) => ({
    type: exports.ASHORE,
    areas,
    count,
});
exports.ashore = ashore;
/** One of `civilization` (the player's own if not given) is dead, or none was ever there. */
const fallen = (unit, civilization) => ({
    type: 'units-left',
    unit: unit.name,
    ...(civilization === undefined ? {} : { civilization: civilization.name }),
});
exports.fallen = fallen;
/** A chapter's steps: each fails, and ends the chapter lost, when `lost` is met while it is in hand. */
const story = (id, lost, steps) => {
    const group = `norman-conquest-${id}`;
    return steps.map(({ id: step, condition, requires = [], wins = false }) => ({
        id: `${group}-${step}`,
        group,
        condition,
        requires: requires.map((other) => `${group}-${other}`),
        failsWhen: lost,
        failureEndsGame: { reason: exports.LOST_REASON },
        ...(wins ? { endsGame: { reason: exports.WON_REASON } } : {}),
    }));
};
exports.story = story;
/** The ids of the rules that keep a chapter's objectives. */
const objectiveRuleIds = (id) => ({
    assign: `norman-conquest-${id}:players/seated/objectives`,
    captured: `norman-conquest-${id}:city/captured/objectives`,
    defeated: `norman-conquest-${id}:unit/defeated/objectives`,
    destroyed: `norman-conquest-${id}:unit/destroyed/objectives`,
    moved: `norman-conquest-${id}:unit/moved/objectives`,
});
exports.objectiveRuleIds = objectiveRuleIds;
/** Every one of the player's objectives that counts something is counted towards. */
const count = (player, ids) => ids.forEach((id) => {
    if ((0, core_objective_1.gameOf)(player) !== null) {
        (0, core_objective_1.advanceObjective)(player, id);
    }
});
exports.count = count;
/**
 * A chapter's objectives, into `game`: defined as it loads, assigned to the person who plays it, and looked at as soon
 *  as a unit moves or is lost, or a city changes hands. A step with a `counted` condition counts the enemies the player
 *  has beaten, unless its id is in `countedElsewhere`.
 */
const registerObjectivesOf = (game, { id, scenario, objectives }, countedElsewhere = []) => {
    const ids = (0, exports.objectiveRuleIds)(id), beaten = objectives
        .filter(({ id, condition }) => !countedElsewhere.includes(id) && condition.type === 'counted')
        .map(({ id }) => id), check = (...players) => players.forEach((player) => {
        if (player && (0, core_objective_1.gameOf)(player) !== null) {
            (0, core_objective_1.evaluateObjectives)(player);
        }
    }), everyone = (player) => { var _a, _b; return check(...((_b = (_a = (0, core_objective_1.gameOf)(player)) === null || _a === void 0 ? void 0 : _a.players.entries()) !== null && _b !== void 0 ? _b : [])); };
    (0, core_objective_1.registerObjectives)(game, { gold: Yields_1.Gold });
    (0, core_objective_1.registerConditionType)(game, conditionTypes);
    (0, core_objective_1.defineObjectives)(game, ...objectives);
    game.rules.register(new Seated_1.default(ids.assign, new Low_1.default(), new Effect_1.default((world, players) => players.forEach((player) => {
        var _a;
        const playing = (0, core_objective_1.gameOf)(player);
        if (playing !== null &&
            playing.gameResult.get() === null &&
            ((_a = (0, core_scenario_1.seatOf)(scenario, player)) === null || _a === void 0 ? void 0 : _a.choosable) &&
            (0, isHuman_1.default)(player, playing.clients)) {
            (0, core_objective_1.assignObjectives)(player, { group: `norman-conquest-${id}` });
        }
    }))), new Defeated_1.default(ids.defeated, new Low_1.default(), new Effect_1.default((unit, by) => {
        if (by && by.player() !== unit.player()) {
            (0, exports.count)(by.player(), beaten);
        }
    })), new Destroyed_1.default(ids.destroyed, new Low_1.default(), new Effect_1.default((unit) => everyone(unit.player()))), new Moved_1.default(ids.moved, new Low_1.default(), new Effect_1.default((unit) => check(unit.player()))), new Captured_1.default(ids.captured, new Low_1.default(), new Effect_1.default((city, by, from) => check(by, from))));
};
exports.registerObjectivesOf = registerObjectivesOf;
exports.default = exports.registerObjectivesOf;
//# sourceMappingURL=objectives.js.map