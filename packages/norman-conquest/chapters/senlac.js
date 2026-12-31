"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hastings = exports.senlac = exports.LEFT_WING = exports.RIDGE_LOST = exports.RIDGE_AREA = exports.RIDGE = exports.DUSK = void 0;
const Units_1 = require("../Units");
const Leaders_1 = require("../Leaders");
const Civilizations_1 = require("../Civilizations");
const core_scenario_1 = require("@civ-clone/core-scenario");
const ground_1 = require("./ground");
const objectives_1 = require("../objectives");
const objectives_2 = require("../objectives");
const Governments_1 = require("@civ-clone/civ1-government/Governments");
const TileImprovements_1 = require("@civ-clone/civ1-world/TileImprovements");
const maps_1 = require("../maps");
// The battle has two chapters on one field: Harold's, who has only to be there when it is dark, and William's, who has
//  until then.
/** Half an hour a turn from nine in the morning: the sun set at about five, and it was dark by the eighteenth. */
exports.DUSK = 18;
/** The ridge the English stood on, and what of it is lost when hardly anyone is left there. */
exports.RIDGE = (0, ground_1.tilesOf)(maps_1.senlac, 'h', [0, 0, 25, 8]), exports.RIDGE_AREA = { x: 5, y: 4, width: 16, height: 5 }, exports.RIDGE_LOST = 3;
/** Where the Bretons stood, on the Norman left. */
exports.LEFT_WING = { x: 5, y: 9, width: 6, height: 5 };
/** Horses were killed under them, and they found others: the last of them come on late in the day. */
const FRESH_HORSES = {
    id: 'fresh-horses',
    civilization: Civilizations_1.WilliamsNormandy,
    turn: 11,
    units: [
        ...(0, ground_1.line)(Units_1.NormanKnight, 14, 8, 10, 14, 16),
        ...(0, ground_1.line)(Units_1.NormanFoot, 14, 9, 13, 15),
    ],
};
const field = (chapter, english) => ({
    id: `norman-conquest-${chapter}`,
    map: (0, ground_1.mapOf)(chapter, maps_1.senlac),
    calendar: {
        firstYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 10, day: 14, hour: 9 }),
        yearsPerTurn: (0, core_scenario_1.daysPerTurn)(1 / 48, 1066),
        // The last turn anybody fights in. Harold's chapter is won as the next one starts, in the dark.
        lastYear: (0, core_scenario_1.yearOfDate)({
            year: 1066,
            month: 10,
            day: 14,
            hour: english ? 18 : 17,
        }),
        lastYearReason: objectives_1.LOST_REASON,
    },
    seats: [
        {
            civilization: Civilizations_1.HaroldsEngland,
            leaders: [Leaders_1.HaroldGodwinson],
            choosable: english,
            start: (0, ground_1.at)(12, 5),
            government: Governments_1.Monarchy,
            gold: 0,
            units: [
                ...(0, ground_1.line)(Units_1.Fyrdman, 7, 6, 7, 9, 10, 12, 14, 15, 17, 18),
                ...(0, ground_1.line)(Units_1.Huscarl, 7, 8, 11, 13, 16, 19),
                ...(0, ground_1.line)(Units_1.Fyrdman, 6, 8, 10, 14, 16),
                ...(0, ground_1.line)(Units_1.Huscarl, 6, 11, 13),
                { type: Units_1.KingHarold, at: (0, ground_1.at)(12, 6) },
            ],
        },
        {
            civilization: Civilizations_1.WilliamsNormandy,
            leaders: [Leaders_1.WilliamOfNormandy],
            choosable: !english,
            start: (0, ground_1.at)(12, 15),
            government: Governments_1.Monarchy,
            gold: 0,
            units: [
                ...(0, ground_1.line)(Units_1.NormanArcher, 11, 7, 10, 12, 14, 17),
                ...(0, ground_1.line)(Units_1.NormanFoot, 12, 6, 8, 10, 12, 14, 16, 18),
                ...(0, ground_1.line)(Units_1.NormanKnight, 14, 6, 7, 9, 11, 13, 15, 17, 18),
                { type: Units_1.DukeWilliam, at: (0, ground_1.at)(12, 14) },
            ],
        },
    ],
    relations: [{ between: [Civilizations_1.HaroldsEngland, Civilizations_1.WilliamsNormandy], treaty: 'war' }],
    tileImprovements: (0, ground_1.roadThrough)([12, 0], [12, 12], [13, 19]).map((position) => ({ position, improvements: [TileImprovements_1.Road] })),
});
const landmarks = (chapter) => [
    (0, ground_1.landmark)(chapter, 'ridge', 'hill', exports.RIDGE),
    (0, ground_1.landmark)(chapter, 'weald', 'forest', (0, ground_1.tilesOf)(maps_1.senlac, 'f', [0, 0, 25, 3])),
    (0, ground_1.landmark)(chapter, 'telham-hill', 'hill', (0, ground_1.tilesOf)(maps_1.senlac, 'h', [0, 15, 25, 19])),
];
/**
 * Hastings, 14 October 1066, from the ridge. The English fought on foot, shield to shield, along the top of the hill,
 *  with the household men in front and about Harold, and held it until late in the day. That Harold lives to see the
 *  dark is what didn't happen. The Normans come on as they are told of: archers, then foot, then horse, and the horse
 *  ride off and turn again.
 */
exports.senlac = {
    id: 'senlac',
    person: Civilizations_1.HaroldsEngland,
    open: true,
    scenario: {
        ...field('senlac', true),
        arrivals: [
            {
                id: 'still-coming-in',
                civilization: Civilizations_1.HaroldsEngland,
                turn: 4,
                units: [...(0, ground_1.line)(Units_1.Fyrdman, 1, 11, 12, 13), ...(0, ground_1.line)(Units_1.Huscarl, 2, 11, 12)],
            },
            {
                id: 'the-last-of-the-shires',
                civilization: Civilizations_1.HaroldsEngland,
                turn: 9,
                units: [
                    ...(0, ground_1.line)(Units_1.Fyrdman, 1, 10, 11, 12, 13, 14),
                    ...(0, ground_1.line)(Units_1.Huscarl, 2, 12),
                ],
            },
            { ...FRESH_HORSES, turn: 14 },
        ],
    },
    objectives: (0, objectives_1.story)('senlac', {
        type: 'any-of',
        conditions: [
            (0, objectives_1.fallen)(Units_1.KingHarold),
            { type: objectives_2.FEW_IN_AREA, area: exports.RIDGE_AREA, count: exports.RIDGE_LOST },
        ],
    }, [
        { id: 'the-morning', condition: { type: 'turn-reached', turn: 7 } },
        {
            id: 'the-afternoon',
            requires: ['the-morning'],
            condition: { type: 'turn-reached', turn: 13 },
        },
        {
            id: 'until-dark',
            requires: ['the-afternoon'],
            condition: { type: 'turn-reached', turn: exports.DUSK },
            wins: true,
        },
    ]),
    order: (unit, field) => {
        const turn = field.turn(), foe = field.nearest(field.foes());
        if (foe === null) {
            return { type: 'hold', odds: 0.5 };
        }
        const charge = (odds) => ({ type: 'advance', to: foe.tile(), odds });
        if (unit instanceof Units_1.DukeWilliam) {
            return turn < 13
                ? { type: 'advance', to: field.tile((0, ground_1.at)(12, 11)), odds: 0.7 }
                : charge(0.6);
        }
        if (unit instanceof Units_1.NormanArcher) {
            return charge(0.1);
        }
        if (unit instanceof Units_1.NormanFoot) {
            return turn < 2 ? { type: 'hold', odds: 0.5 } : charge(0.3);
        }
        // The horse: two turns at the wall, one riding away from it, one drawn up again. At the last, all in together.
        if (turn < 4) {
            return { type: 'hold', odds: 0.5 };
        }
        const phase = (turn - 4) % 4;
        if (turn >= 14 || phase < 2) {
            return charge(turn >= 14 ? 0.25 : 0.35);
        }
        return phase === 2
            ? { type: 'withdraw', to: field.tile((0, ground_1.at)(unit.tile().x(), 11)) }
            : { type: 'hold', odds: 0.4 };
    },
    landmarks: landmarks('senlac'),
};
/**
 * The same day, from below. William's first attack failed, and the Bretons on his left fled, and it was said that he
 *  was dead until he showed them his face. Twice after that his horse rode off as if beaten and turned on those who
 *  came after them, by William of Poitiers' account. Late in the day Harold was killed, by an arrow or by knights or
 *  by both.
 */
exports.hastings = {
    id: 'hastings',
    person: Civilizations_1.WilliamsNormandy,
    open: true,
    scenario: { ...field('hastings', false), arrivals: [FRESH_HORSES] },
    objectives: (0, objectives_1.story)('hastings', (0, objectives_1.fallen)(Units_1.DukeWilliam), [
        {
            id: 'kill-harold',
            condition: (0, objectives_1.fallen)(Units_1.KingHarold, Civilizations_1.HaroldsEngland),
            wins: true,
        },
        { id: 'first-attack', condition: { type: 'counted', count: 2 } },
        {
            id: 'lift-the-helm',
            requires: ['first-attack'],
            condition: {
                type: 'units-in-area',
                area: exports.LEFT_WING,
                unit: Units_1.DukeWilliam.name,
            },
        },
        {
            // Counted by the engine's own word that a man has broken ranks, in registerChapter: the id's ending says so.
            id: 'draw-them-down',
            requires: ['lift-the-helm'],
            condition: { type: 'counted', count: 2 },
        },
    ]),
    order: (unit, field) => {
        const place = field.place(exports.RIDGE);
        if (place === null || place === unit.tile()) {
            return {
                type: 'hold',
                odds: unit instanceof Units_1.KingHarold ? 0.97 : 0.85,
            };
        }
        // Whoever is off the ridge goes back to it.
        return { type: 'advance', to: place, odds: 0.5 };
    },
    landmarks: landmarks('hastings'),
};
//# sourceMappingURL=senlac.js.map