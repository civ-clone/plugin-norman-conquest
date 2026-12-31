"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.crown = exports.submit = exports.SUBMISSION_RULE = exports.BERKHAMSTED_AREA = exports.LONDON_BRIDGE = exports.LONDON = exports.BERKHAMSTED = exports.WALLINGFORD = exports.WINCHESTER = exports.CANTERBURY = exports.DOVER = exports.ROMNEY = exports.HASTINGS = void 0;
const Units_1 = require("../Units");
const Leaders_1 = require("../Leaders");
const Civilizations_1 = require("../Civilizations");
const ground_1 = require("./ground");
const core_scenario_1 = require("@civ-clone/core-scenario");
const objectives_1 = require("../objectives");
const Effect_1 = __importDefault(require("@civ-clone/core-rule/Effect"));
const Governments_1 = require("@civ-clone/civ1-government/Governments");
const CityImprovements_1 = require("../CityImprovements");
const core_objective_1 = require("@civ-clone/core-objective");
const TileImprovements_1 = require("@civ-clone/civ1-world/TileImprovements");
const Field_1 = require("../Field");
const maps_1 = require("../maps");
exports.HASTINGS = (0, ground_1.at)(21, 18), exports.ROMNEY = (0, ground_1.at)(25, 16), exports.DOVER = (0, ground_1.at)(28, 15), exports.CANTERBURY = (0, ground_1.at)(26, 12), exports.WINCHESTER = (0, ground_1.at)(5, 15), exports.WALLINGFORD = (0, ground_1.at)(8, 7), exports.BERKHAMSTED = (0, ground_1.at)(13, 4), exports.LONDON = (0, ground_1.at)(18, 7), exports.LONDON_BRIDGE = (0, ground_1.at)(18, 8);
/** What counts as being at Berkhamsted, which is no town to take: wide enough for its name to be read on the map. */
exports.BERKHAMSTED_AREA = {
    x: exports.BERKHAMSTED.x - 2,
    y: exports.BERKHAMSTED.y - 1,
    width: 5,
    height: 3,
};
exports.SUBMISSION_RULE = 'norman-conquest-crown:objective/submission';
/** The towns of England that hold out give up, and those in arms go home. */
const submit = (game) => {
    const england = game.players
        .entries()
        .find((player) => player.civilization() instanceof Civilizations_1.HaroldsEngland), normandy = game.players
        .entries()
        .find((player) => player.civilization() instanceof Civilizations_1.WilliamsNormandy);
    if (england === undefined || normandy === undefined) {
        return;
    }
    [...game.units.getByPlayer(england)].forEach((unit) => unit.destroy());
    [...game.cities.getByPlayer(england)].forEach((city) => city.capture(normandy));
};
exports.submit = submit;
/**
 * From Hastings to the crown. Nobody came to William to submit, so he went the long way to London: Romney, Dover and
 *  Canterbury, a brush with the Londoners at their bridge and Southwark burned, then west and over the Thames at
 *  Wallingford, and round to Berkhamsted, where those who had chosen Edgar came out to him. Winchester gave up while
 *  he was in Kent. He was crowned at Westminster on Christmas Day.
 */
exports.crown = {
    id: 'crown',
    person: Civilizations_1.WilliamsNormandy,
    // The towns he is to take, and the roads to them, were no secret.
    open: true,
    scenario: {
        id: 'norman-conquest-crown',
        map: (0, ground_1.mapOf)('crown', maps_1.southEast),
        calendar: {
            firstYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 10, day: 17 }),
            // Just under three days a turn: the twenty-sixth is Christmas Day.
            yearsPerTurn: (0, core_scenario_1.daysPerTurn)(69 / 25, 1066),
            lastYear: (0, core_scenario_1.yearOfDate)({ year: 1066, month: 12, day: 25 }),
            lastYearReason: objectives_1.LOST_REASON,
        },
        seats: [
            {
                civilization: Civilizations_1.WilliamsNormandy,
                leaders: [Leaders_1.WilliamOfNormandy],
                choosable: true,
                start: exports.HASTINGS,
                government: Governments_1.Monarchy,
                gold: 100,
                cities: [
                    {
                        name: 'Hastings',
                        at: exports.HASTINGS,
                        capital: true,
                        size: 3,
                        improvements: [CityImprovements_1.NormanCastle],
                    },
                ],
                units: [
                    { type: Units_1.DukeWilliam, at: exports.HASTINGS },
                    { type: Units_1.NormanKnight, at: (0, ground_1.at)(21, 17), count: 3 },
                    { type: Units_1.NormanKnight, at: (0, ground_1.at)(22, 17), count: 3 },
                    { type: Units_1.NormanFoot, at: exports.HASTINGS, count: 2 },
                    { type: Units_1.NormanFoot, at: (0, ground_1.at)(22, 17), count: 2 },
                    { type: Units_1.NormanArcher, at: exports.HASTINGS, count: 2 },
                    { type: Units_1.NormanArcher, at: (0, ground_1.at)(22, 17), count: 2 },
                ],
            },
            {
                civilization: Civilizations_1.HaroldsEngland,
                leaders: [Leaders_1.EdgarTheAetheling],
                choosable: false,
                start: exports.LONDON,
                government: Governments_1.Monarchy,
                gold: 0,
                cities: [
                    { name: 'London', at: exports.LONDON, capital: true, size: 5 },
                    { name: 'Romney', at: exports.ROMNEY, size: 2 },
                    { name: 'Dover', at: exports.DOVER, size: 2 },
                    { name: 'Canterbury', at: exports.CANTERBURY, size: 3 },
                    { name: 'Winchester', at: exports.WINCHESTER, size: 3 },
                    { name: 'Wallingford', at: exports.WALLINGFORD, size: 2 },
                ],
                units: [
                    { type: Units_1.Huscarl, at: exports.LONDON, count: 4 },
                    { type: Units_1.Fyrdman, at: exports.LONDON, count: 5 },
                    { type: Units_1.Fyrdman, at: exports.LONDON_BRIDGE, count: 2 },
                    { type: Units_1.Huscarl, at: exports.LONDON_BRIDGE },
                    ...(0, ground_1.line)(Units_1.Fyrdman, 9, 17, 19),
                    { type: Units_1.Fyrdman, at: exports.ROMNEY },
                    { type: Units_1.Fyrdman, at: exports.DOVER },
                    { type: Units_1.Huscarl, at: exports.DOVER },
                    { type: Units_1.Fyrdman, at: exports.CANTERBURY },
                    { type: Units_1.Fyrdman, at: exports.WINCHESTER },
                    { type: Units_1.Fyrdman, at: exports.WALLINGFORD },
                ],
            },
        ],
        relations: [{ between: [Civilizations_1.WilliamsNormandy, Civilizations_1.HaroldsEngland], treaty: 'war' }],
        arrivals: [
            {
                id: 'more-ships',
                civilization: Civilizations_1.WilliamsNormandy,
                turn: 7,
                units: [
                    { type: Units_1.NormanKnight, at: exports.HASTINGS, count: 2 },
                    { type: Units_1.NormanFoot, at: exports.HASTINGS, count: 2 },
                ],
            },
        ],
        tileImprovements: [
            ...(0, ground_1.roadThrough)([21, 18], [25, 16], [28, 15], [26, 12], [18, 8], [18, 7]),
            ...(0, ground_1.roadThrough)([21, 18], [18, 15], [10, 16], [5, 15], [8, 7], [13, 4], [18, 7]),
        ]
            .filter(({ x, y }, index, tiles) => tiles.findIndex((tile) => tile.x === x && tile.y === y) === index)
            .map((position) => ({ position, improvements: [TileImprovements_1.Road] })),
    },
    crossings: [exports.LONDON_BRIDGE, exports.WALLINGFORD],
    builds: [
        [Civilizations_1.WilliamsNormandy, [Units_1.NormanFoot, Units_1.NormanArcher, Units_1.NormanKnight, CityImprovements_1.NormanCastle]],
    ],
    objectives: (0, objectives_1.story)('crown', (0, objectives_1.fallen)(Units_1.DukeWilliam), [
        { id: 'dover', condition: (0, objectives_1.holds)(exports.DOVER.x, exports.DOVER.y) },
        { id: 'canterbury', condition: (0, objectives_1.holds)(exports.CANTERBURY.x, exports.CANTERBURY.y) },
        { id: 'winchester', condition: (0, objectives_1.holds)(exports.WINCHESTER.x, exports.WINCHESTER.y) },
        { id: 'wallingford', condition: (0, objectives_1.holds)(exports.WALLINGFORD.x, exports.WALLINGFORD.y) },
        {
            id: 'berkhamsted',
            requires: ['dover', 'canterbury', 'winchester', 'wallingford'],
            condition: {
                type: 'units-in-area',
                area: exports.BERKHAMSTED_AREA,
                unit: Units_1.DukeWilliam.name,
            },
        },
        {
            id: 'crowned',
            requires: ['berkhamsted'],
            condition: {
                type: 'all-of',
                conditions: [
                    (0, objectives_1.holds)(exports.LONDON.x, exports.LONDON.y),
                    {
                        type: 'units-in-area',
                        // Westminster is outside the city, to the west.
                        area: { x: exports.LONDON.x - 1, y: exports.LONDON.y - 1, width: 3, height: 3 },
                        unit: Units_1.DukeWilliam.name,
                    },
                ],
            },
            wins: true,
        },
    ]),
    rules: () => [
        new core_objective_1.ObjectiveCompleted(exports.SUBMISSION_RULE, new Effect_1.default((objective, definition, game) => {
            if (definition.id === 'norman-conquest-crown-berkhamsted') {
                (0, exports.submit)(game);
            }
        })),
    ],
    order: (unit, field) => {
        const tile = unit.tile(), foe = field.nearest(field.foes()), london = field.tile(exports.LONDON);
        // London's own men come out at whoever is before the bridge, and go back. Everyone else keeps to their town.
        if ((0, Field_1.apart)(tile, london) <= 4 &&
            tile !== london &&
            tile !== field.tile(exports.LONDON_BRIDGE) &&
            foe !== null) {
            return (0, Field_1.apart)(foe.tile(), london) <= 3
                ? { type: 'advance', to: foe.tile(), odds: 0.5 }
                : (0, Field_1.apart)(tile, london) > 2
                    ? { type: 'withdraw', to: london }
                    : { type: 'hold', odds: 0.5 };
        }
        return { type: 'hold', odds: 0.7, dig: true };
    },
    landmarks: [
        (0, ground_1.landmark)('crown', 'thames', 'river', (0, ground_1.tilesOf)(maps_1.southEast, 'r')),
        (0, ground_1.landmark)('crown', 'weald', 'forest', (0, ground_1.boxOf)(12, 15, 22, 17)),
        (0, ground_1.landmark)('crown', 'chilterns', 'hill', (0, ground_1.boxOf)(8, 1, 14, 2)),
        (0, ground_1.landmark)('crown', 'berkhamsted', 'town', (0, ground_1.boxOf)(exports.BERKHAMSTED_AREA.x, exports.BERKHAMSTED_AREA.y, exports.BERKHAMSTED_AREA.x + exports.BERKHAMSTED_AREA.width - 1, exports.BERKHAMSTED_AREA.y + exports.BERKHAMSTED_AREA.height - 1)),
    ],
};
exports.default = exports.crown;
//# sourceMappingURL=crown.js.map