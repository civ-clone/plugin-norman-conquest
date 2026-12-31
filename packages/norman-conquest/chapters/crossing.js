"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.crossing = exports.WIND_RULE = exports.PEVENSEY = exports.HASTINGS = exports.HAROLD_COMES = exports.WIND_TURNS = void 0;
const Units_1 = require("../Units");
const Leaders_1 = require("../Leaders");
const Civilizations_1 = require("../Civilizations");
const ground_1 = require("./ground");
const core_scenario_1 = require("@civ-clone/core-scenario");
const objectives_1 = require("../objectives");
const CanEnter_1 = __importDefault(require("@civ-clone/core-unit/Rules/CanEnter"));
const Criterion_1 = __importDefault(require("@civ-clone/core-rule/Criterion"));
const Effect_1 = __importDefault(require("@civ-clone/core-rule/Effect"));
const Governments_1 = require("@civ-clone/civ1-government/Governments");
const CityImprovements_1 = require("../CityImprovements");
const maps_1 = require("../maps");
/** Turns are days, the first 25 September: the wind goes round on the 27th, and Harold is at hand on 13 October. */
exports.WIND_TURNS = 3, exports.HAROLD_COMES = 19;
exports.HASTINGS = (0, ground_1.at)(13, 6), exports.PEVENSEY = (0, ground_1.at)(8, 6);
exports.WIND_RULE = 'norman-conquest-crossing:unit/can-enter/wind';
/**
 * The crossing. William's fleet lay at Saint-Valery on the Somme while the wind stayed in the west, sailed on 27
 *  September as soon as it turned, and came ashore at Pevensey on the 28th with nobody there to stop it. He moved to
 *  Hastings, built a castle and lived off the country, which was Harold's own, until Harold came. That anybody marched
 *  on him before then is the game's, Harold's first riders among them: no source tells of more than raiding, and Harold
 *  was still in London on the 9th, when they come.
 */
exports.crossing = {
    id: 'crossing',
    person: Civilizations_1.WilliamsNormandy,
    open: true,
    scenario: {
        id: 'norman-conquest-crossing',
        map: (0, ground_1.mapOf)('crossing', maps_1.channel),
        calendar: {
            firstYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 9, day: 25 }),
            yearsPerTurn: (0, core_scenario_1.daysPerTurn)(1, 1066),
            lastYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 10, day: 20 }),
            lastYearReason: objectives_1.LOST_REASON,
        },
        seats: [
            {
                civilization: Civilizations_1.WilliamsNormandy,
                leaders: [Leaders_1.WilliamOfNormandy],
                choosable: true,
                start: (0, ground_1.at)(16, 16),
                government: Governments_1.Monarchy,
                gold: 120,
                cities: [
                    { name: 'Saint-Valery', at: (0, ground_1.at)(18, 16), capital: true, size: 3 },
                ],
                units: [
                    ...(0, ground_1.line)(Units_1.NormanShip, 15, 13, 14, 15, 16, 17),
                    { type: Units_1.DukeWilliam, at: (0, ground_1.at)(16, 16) },
                    ...(0, ground_1.line)(Units_1.NormanKnight, 16, 15, 16, 17),
                    ...(0, ground_1.line)(Units_1.NormanKnight, 17, 15),
                    ...(0, ground_1.line)(Units_1.NormanFoot, 17, 14, 16, 17),
                    ...(0, ground_1.line)(Units_1.NormanFoot, 16, 18),
                    ...(0, ground_1.line)(Units_1.NormanArcher, 16, 17, 17),
                    ...(0, ground_1.line)(Units_1.NormanArcher, 17, 13, 18),
                ],
            },
            {
                civilization: Civilizations_1.HaroldsEngland,
                leaders: [Leaders_1.HaroldGodwinson],
                choosable: false,
                start: (0, ground_1.at)(27, 4),
                government: Governments_1.Monarchy,
                gold: 0,
                cities: [
                    { name: 'Dover', at: (0, ground_1.at)(27, 4), capital: true, size: 3 },
                    { name: 'Pevensey', at: exports.PEVENSEY, size: 2 },
                    { name: 'Hastings', at: exports.HASTINGS, size: 3 },
                    { name: 'Romney', at: (0, ground_1.at)(21, 4), size: 2 },
                ],
                units: [
                    ...(0, ground_1.line)(Units_1.Huscarl, 4, 27, 27),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 4, 27, 21, 21),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 6, exports.HASTINGS.x),
                ],
            },
        ],
        relations: [{ between: [Civilizations_1.WilliamsNormandy, Civilizations_1.HaroldsEngland], treaty: 'war' }],
        arrivals: [
            {
                id: 'men-of-sussex',
                civilization: Civilizations_1.HaroldsEngland,
                turn: 8,
                units: [...(0, ground_1.line)(Units_1.Fyrdman, 2, 9, 11, 13), ...(0, ground_1.line)(Units_1.Huscarl, 2, 10)],
            },
            {
                id: 'men-of-kent',
                civilization: Civilizations_1.HaroldsEngland,
                turn: 12,
                units: [...(0, ground_1.line)(Units_1.Fyrdman, 2, 17, 19), ...(0, ground_1.line)(Units_1.Huscarl, 2, 18)],
            },
            {
                id: 'harolds-riders',
                civilization: Civilizations_1.HaroldsEngland,
                turn: 15,
                units: [
                    ...(0, ground_1.line)(Units_1.Huscarl, 2, 12, 13, 14),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 2, 11, 13, 15),
                ],
            },
        ],
    },
    builds: [
        [Civilizations_1.WilliamsNormandy, [Units_1.NormanFoot, Units_1.NormanArcher, Units_1.NormanKnight, CityImprovements_1.NormanCastle]],
    ],
    objectives: (0, objectives_1.story)('crossing', (0, objectives_1.fallen)(Units_1.DukeWilliam), [
        {
            id: 'cross',
            condition: (0, objectives_1.ashore)([{ x: 2, y: 2, width: 16, height: 5 }], 5),
        },
        {
            id: 'pevensey',
            requires: ['cross'],
            condition: (0, objectives_1.holds)(exports.PEVENSEY.x, exports.PEVENSEY.y),
        },
        {
            id: 'castle',
            requires: ['cross'],
            condition: {
                type: 'all-of',
                conditions: [
                    (0, objectives_1.holds)(exports.HASTINGS.x, exports.HASTINGS.y),
                    (0, objectives_1.castleAt)(exports.HASTINGS.x, exports.HASTINGS.y),
                ],
            },
        },
        {
            id: 'until-harold-comes',
            requires: ['pevensey', 'castle'],
            condition: {
                type: 'all-of',
                conditions: [
                    { type: 'turn-reached', turn: exports.HAROLD_COMES },
                    (0, objectives_1.holds)(exports.HASTINGS.x, exports.HASTINGS.y),
                ],
            },
            wins: true,
        },
    ]),
    // The wind is in the west, and no ship can leave the Somme against it.
    rules: (game) => [
        new CanEnter_1.default(exports.WIND_RULE, new Criterion_1.default((unit) => unit instanceof Units_1.NormanShip), new Criterion_1.default(() => game.turn.value() < exports.WIND_TURNS), new Effect_1.default(() => false)),
    ],
    order: (unit, field) => {
        const foe = field.nearest(field.foes()), town = [(0, ground_1.at)(27, 4), (0, ground_1.at)(21, 4), exports.PEVENSEY, exports.HASTINGS].some(({ x, y }) => unit.tile().x() === x && unit.tile().y() === y);
        // A town's own men stay in it, and nobody wades the Channel to look for William.
        return foe === null || town || foe.tile().y() > 9
            ? { type: 'hold', odds: 0.6, dig: town }
            : { type: 'advance', to: foe.tile(), odds: 0.35 };
    },
    landmarks: [
        (0, ground_1.landmark)('crossing', 'channel', 'sea', (0, ground_1.boxOf)(3, 9, 24, 12)),
        (0, ground_1.landmark)('crossing', 'weald', 'forest', (0, ground_1.boxOf)(5, 0, 20, 1)),
        (0, ground_1.landmark)('crossing', 'romney-marsh', 'marsh', (0, ground_1.boxOf)(19, 5, 21, 5)),
    ],
};
exports.default = exports.crossing;
//# sourceMappingURL=crossing.js.map