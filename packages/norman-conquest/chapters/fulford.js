"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fulford = exports.YORK_AREA = exports.YORK = exports.NORSE_TO_FALL = void 0;
const Units_1 = require("../Units");
const Civilizations_1 = require("../Civilizations");
const Leaders_1 = require("../Leaders");
const Field_1 = require("../Field");
const ground_1 = require("./ground");
const core_scenario_1 = require("@civ-clone/core-scenario");
const objectives_1 = require("../objectives");
const Governments_1 = require("@civ-clone/civ1-government/Governments");
const TileImprovements_1 = require("@civ-clone/civ1-world/TileImprovements");
const maps_1 = require("../maps");
/** How many of the Norse are to fall before the earls may leave the field. */
exports.NORSE_TO_FALL = 7;
/** York, where the earls are to get back to: the town and the ground at its gates. */
exports.YORK = (0, ground_1.at)(9, 2), exports.YORK_AREA = { x: 8, y: 1, width: 3, height: 3 };
/**
 * Fulford, 20 September 1066. The brothers Edwin and Morcar drew up across the road to York, their right on the Ouse
 *  and their left on marsh, behind a beck. They pushed back the weaker end of the Norse line, Harald Hardrada struck
 *  with his best men, others came round, and the English broke. Both earls lived. So what is asked is what they did:
 *  to make the Norse pay for the road, and to come away alive. The hours and the numbers are a guess: no source has
 *  them.
 */
exports.fulford = {
    id: 'fulford',
    person: Civilizations_1.HaroldsEngland,
    open: true,
    scenario: {
        id: 'norman-conquest-fulford',
        map: (0, ground_1.mapOf)('fulford', maps_1.fulford),
        calendar: {
            firstYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 9, day: 20, hour: 9 }),
            yearsPerTurn: (0, core_scenario_1.daysPerTurn)(1 / 48, 1066),
            lastYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 9, day: 20, hour: 21 }),
            lastYearReason: objectives_1.LOST_REASON,
        },
        seats: [
            {
                civilization: Civilizations_1.HaroldsEngland,
                leaders: [Leaders_1.MorcarOfNorthumbria],
                choosable: true,
                start: (0, ground_1.at)(9, 6),
                government: Governments_1.Monarchy,
                gold: 0,
                cities: [{ name: 'York', at: exports.YORK, capital: true, size: 4 }],
                units: [
                    ...(0, ground_1.line)(Units_1.Fyrdman, 2, 9),
                    ...(0, ground_1.line)(Units_1.Huscarl, 7, 7, 10, 13, 16),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 7, 6, 8, 9, 11, 12, 14, 15),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 6, 10, 13, 16),
                    ...(0, ground_1.line)(Units_1.Huscarl, 6, 8, 14),
                    { type: Units_1.EarlEdwin, at: (0, ground_1.at)(8, 6) },
                    { type: Units_1.EarlMorcar, at: (0, ground_1.at)(14, 6) },
                ],
            },
            {
                civilization: Civilizations_1.HardradasNorway,
                leaders: [Leaders_1.HaraldSigurdsson],
                choosable: false,
                start: (0, ground_1.at)(8, 15),
                government: Governments_1.Monarchy,
                units: [...(0, ground_1.line)(Units_1.NorseWarrior, 11, 8, 10, 12, 13, 14, 15)],
            },
        ],
        relations: [{ between: [Civilizations_1.HaroldsEngland, Civilizations_1.HardradasNorway], treaty: 'war' }],
        arrivals: [
            {
                id: 'hardrada',
                civilization: Civilizations_1.HardradasNorway,
                turn: 5,
                units: [
                    { type: Units_1.KingHardrada, at: (0, ground_1.at)(8, 15) },
                    ...(0, ground_1.line)(Units_1.NorseWarrior, 15, 7, 8, 9, 10, 11, 12),
                ],
            },
            {
                id: 'round-the-marsh',
                civilization: Civilizations_1.HardradasNorway,
                turn: 8,
                units: [
                    { type: Units_1.EarlTostig, at: (0, ground_1.at)(21, 15) },
                    ...(0, ground_1.line)(Units_1.NorseWarrior, 15, 20, 21, 22, 23),
                ],
            },
        ],
        tileImprovements: (0, ground_1.roadThrough)([9, 3], [10, 5], [10, 17]).map((position) => ({ position, improvements: [TileImprovements_1.Road] })),
    },
    crossings: [],
    shallows: (0, ground_1.boxOf)(6, 8, 16, 8),
    objectives: (0, objectives_1.story)('fulford', { type: 'any-of', conditions: [(0, objectives_1.fallen)(Units_1.EarlEdwin), (0, objectives_1.fallen)(Units_1.EarlMorcar)] }, [
        {
            id: 'make-them-pay',
            condition: { type: 'counted', count: exports.NORSE_TO_FALL },
        },
        {
            id: 'back-to-york',
            requires: ['make-them-pay'],
            condition: {
                type: 'all-of',
                conditions: [Units_1.EarlEdwin, Units_1.EarlMorcar].map((earl) => ({
                    type: 'units-in-area',
                    area: exports.YORK_AREA,
                    unit: earl.name,
                })),
            },
            wins: true,
        },
    ]),
    order: (unit, field) => {
        const tile = unit.tile();
        // Those who come by the east go round the marsh before they turn on the English.
        if (tile.x() >= 20 && tile.y() > 5) {
            return { type: 'advance', to: field.tile((0, ground_1.at)(21, 5)), odds: 0.4 };
        }
        const foe = field.nearest(field.foes());
        if (foe === null ||
            // The first of them wait for the rest of the line, unless the English come to them.
            (field.turn() < 3 && (0, Field_1.apart)(tile, foe.tile()) > 2)) {
            return { type: 'hold', odds: 0.5 };
        }
        return {
            type: 'advance',
            to: foe.tile(),
            odds: unit instanceof Units_1.KingHardrada ? 0.5 : 0.3,
        };
    },
    landmarks: [
        (0, ground_1.landmark)('fulford', 'ouse', 'river', [
            ...(0, ground_1.tilesOf)(maps_1.fulford, 'r', [0, 0, 7, 7]),
            ...(0, ground_1.tilesOf)(maps_1.fulford, 'r', [0, 9, 7, 17]),
        ]),
        (0, ground_1.landmark)('fulford', 'beck', 'river', (0, ground_1.boxOf)(6, 8, 16, 8)),
        (0, ground_1.landmark)('fulford', 'fordland', 'marsh', (0, ground_1.tilesOf)(maps_1.fulford, 's')),
    ],
};
exports.default = exports.fulford;
//# sourceMappingURL=fulford.js.map