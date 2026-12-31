"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stamfordBridge = exports.NORSE_TO_SPARE = exports.ORRE_COMES = exports.FAR_BANK = exports.BRIDGE = void 0;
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
exports.BRIDGE = (0, ground_1.at)(12, 8);
/** The far bank of the Derwent: each row of the map, east of the river, which bends. */
exports.FAR_BANK = maps_1.stamfordBridge
    .trim()
    .split('\n')
    .map((row, y) => {
    const x = row.lastIndexOf('r') + 1;
    return { x, y, width: row.length - x, height: 1 };
});
/** The turn Eystein Orri's men reach the field from the ships, and how many of the Norse may be let go home. */
exports.ORRE_COMES = 13, exports.NORSE_TO_SPARE = 3;
/**
 * Stamford Bridge, 25 September 1066. Harold came through York and on the Norse before they knew he was in the north:
 *  some on the near bank of the Derwent, the rest beyond it, many with their mail left at the ships. The man who held
 *  the bridge is in one late addition to the Anglo-Saxon Chronicle and in later writers. Hardrada and Tostig both
 *  fell, and then Eystein Orri came up from the ships with the men left there. Few ships were needed to take home who
 *  was left.
 */
exports.stamfordBridge = {
    id: 'stamford-bridge',
    person: Civilizations_1.HaroldsEngland,
    open: true,
    scenario: {
        id: 'norman-conquest-stamford-bridge',
        map: (0, ground_1.mapOf)('stamford-bridge', maps_1.stamfordBridge),
        calendar: {
            firstYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 9, day: 25, hour: 9 }),
            yearsPerTurn: (0, core_scenario_1.daysPerTurn)(1 / 48, 1066),
            lastYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 9, day: 25, hour: 21 }),
            lastYearReason: objectives_1.LOST_REASON,
        },
        seats: [
            {
                civilization: Civilizations_1.HaroldsEngland,
                leaders: [Leaders_1.HaroldGodwinson],
                choosable: true,
                start: (0, ground_1.at)(2, 8),
                government: Governments_1.Monarchy,
                gold: 0,
                units: [
                    ...(0, ground_1.line)(Units_1.Huscarl, 6, 5),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 6, 3, 4),
                    ...(0, ground_1.line)(Units_1.Huscarl, 7, 3, 4, 5),
                    { type: Units_1.KingHarold, at: (0, ground_1.at)(4, 8) },
                    ...(0, ground_1.line)(Units_1.Huscarl, 8, 5, 3, 2),
                    ...(0, ground_1.line)(Units_1.Huscarl, 9, 4, 5),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 9, 3, 2),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 10, 3, 4, 5, 2),
                    ...(0, ground_1.line)(Units_1.Huscarl, 10, 6),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 8, 1),
                    ...(0, ground_1.line)(Units_1.Fyrdman, 7, 1, 2),
                ],
            },
            {
                civilization: Civilizations_1.HardradasNorway,
                leaders: [Leaders_1.HaraldSigurdsson],
                choosable: false,
                start: (0, ground_1.at)(20, 8),
                government: Governments_1.Monarchy,
                units: [
                    ...(0, ground_1.line)(Units_1.NorseWarrior, 7, 9),
                    ...(0, ground_1.line)(Units_1.NorseWarrior, 9, 9, 10),
                    { type: Units_1.BridgeAxeman, at: exports.BRIDGE },
                    ...(0, ground_1.line)(Units_1.NorseWarrior, 7, 18, 19, 20),
                    ...(0, ground_1.line)(Units_1.NorseWarrior, 8, 18, 20),
                    { type: Units_1.KingHardrada, at: (0, ground_1.at)(19, 8) },
                    ...(0, ground_1.line)(Units_1.NorseWarrior, 9, 18, 19, 20),
                    { type: Units_1.EarlTostig, at: (0, ground_1.at)(19, 9) },
                ],
            },
        ],
        relations: [{ between: [Civilizations_1.HaroldsEngland, Civilizations_1.HardradasNorway], treaty: 'war' }],
        arrivals: [
            {
                id: 'orre',
                civilization: Civilizations_1.HardradasNorway,
                turn: exports.ORRE_COMES,
                units: (0, ground_1.line)(Units_1.NorseWarrior, 16, 15, 16, 17, 18, 19),
            },
        ],
        tileImprovements: (0, ground_1.roadThrough)([0, 9], [3, 8], [25, 8]).map((position) => ({
            position,
            improvements: [TileImprovements_1.Road],
        })),
    },
    crossings: [exports.BRIDGE],
    // Many had left their mail at the ships, as it was warm.
    hitPoints: [
        [Units_1.NorseWarrior, 16],
        [Units_1.BridgeAxeman, 24],
    ],
    objectives: (0, objectives_1.story)('stamford-bridge', (0, objectives_1.fallen)(Units_1.KingHarold), [
        {
            id: 'take-the-bridge',
            condition: (0, objectives_1.ashore)(exports.FAR_BANK, 3),
        },
        {
            id: 'hardrada',
            requires: ['take-the-bridge'],
            condition: (0, objectives_1.fallen)(Units_1.KingHardrada, Civilizations_1.HardradasNorway),
        },
        {
            id: 'tostig',
            requires: ['take-the-bridge'],
            condition: (0, objectives_1.fallen)(Units_1.EarlTostig, Civilizations_1.HardradasNorway),
        },
        {
            id: 'orres-storm',
            requires: ['hardrada', 'tostig'],
            condition: {
                type: 'all-of',
                conditions: [
                    { type: 'turn-reached', turn: exports.ORRE_COMES + 1 },
                    {
                        type: 'units-left',
                        civilization: Civilizations_1.HardradasNorway.name,
                        count: exports.NORSE_TO_SPARE,
                    },
                ],
            },
            wins: true,
        },
    ]),
    order: (unit, field) => {
        const tile = unit.tile();
        if (unit instanceof Units_1.BridgeAxeman) {
            return { type: 'hold', odds: 0.5 };
        }
        const foe = field.nearest(field.foes());
        if (foe === null) {
            return { type: 'hold', odds: 0.5 };
        }
        // Those caught on the near bank make for the bridge.
        if (tile.x() < exports.BRIDGE.x) {
            return { type: 'withdraw', to: field.tile((0, ground_1.at)(exports.BRIDGE.x + 2, exports.BRIDGE.y)) };
        }
        const come = (0, Field_1.apart)(tile, foe.tile()) <= 3 ||
            tile.y() >= 14 ||
            field.turn() > exports.ORRE_COMES;
        return come && foe.tile().x() >= exports.BRIDGE.x
            ? {
                type: 'advance',
                to: foe.tile(),
                odds: unit instanceof Units_1.KingHardrada ? 0.45 : 0.35,
            }
            : { type: 'hold', odds: 0.45 };
    },
    landmarks: [
        (0, ground_1.landmark)('stamford-bridge', 'derwent', 'river', (0, ground_1.tilesOf)(maps_1.stamfordBridge, 'r')),
        (0, ground_1.landmark)('stamford-bridge', 'battle-flats', 'plain', (0, ground_1.boxOf)(15, 5, 23, 12)),
    ],
};
exports.default = exports.stamfordBridge;
//# sourceMappingURL=stamfordBridge.js.map