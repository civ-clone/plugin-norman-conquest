"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerContent = exports.FEINT = exports.COMBAT = exports.LEADERS = exports.SHIELD_WALL = exports.LEVELS = exports.CASTLE_DEFENCE = exports.SHIP_CAPACITY = exports.COSTS = exports.UNITS = exports.ID = void 0;
const Units_1 = require("./Units");
const Governments_1 = require("@civ-clone/civ1-government/Governments");
const base_battle_1 = require("@civ-clone/base-battle");
const Yield_1 = require("@civ-clone/core-unit/Rules/Yield");
const core_scenario_1 = require("@civ-clone/core-scenario");
const Build_1 = __importDefault(require("@civ-clone/core-city-build/Rules/Build"));
const Yields_1 = require("@civ-clone/core-unit-transport/Yields");
const Carries_1 = __importDefault(require("@civ-clone/base-unit-trait-carries/Carries"));
const Criterion_1 = __importDefault(require("@civ-clone/core-rule/Criterion"));
const Effect_1 = __importDefault(require("@civ-clone/core-rule/Effect"));
const Fortified_1 = __importDefault(require("@civ-clone/base-unit-improvement-fortified/UnitImprovements/Fortified"));
const Fortifies_1 = __importDefault(require("@civ-clone/base-unit-trait-fortifies/Fortifies"));
const Land_1 = __importDefault(require("@civ-clone/base-unit-type-land/Land"));
const Low_1 = __importDefault(require("@civ-clone/core-rule/Priorities/Low"));
const CityImprovements_1 = require("./CityImprovements");
const Strength_1 = __importDefault(require("@civ-clone/core-unit/Rules/Strength"));
const strength_1 = require("@civ-clone/civ1-unit/Rules/Unit/strength");
const isHuman_1 = __importDefault(require("@civ-clone/civ1-difficulty/isHuman"));
const BuildCost_1 = require("@civ-clone/core-city-build/Rules/BuildCost");
const UnitTraits_1 = require("@civ-clone/core-unit/Rules/UnitTraits");
/** Begins the id of every rule of the campaign's that isn't one chapter's. */
exports.ID = 'norman-conquest';
/** Each unit: attack, defence, moves, and what it can take before it falls. */
exports.UNITS = [
    [Units_1.Huscarl, 4, 2, 1, 24],
    [Units_1.Fyrdman, 2, 1, 1, 16],
    [Units_1.NormanKnight, 6, 3, 2, 20],
    [Units_1.NormanFoot, 4, 3, 1, 20],
    [Units_1.NormanArcher, 4, 1, 1, 16],
    [Units_1.NormanShip, 0, 1, 5, 20],
    [Units_1.NorseWarrior, 3, 2, 1, 20],
    [Units_1.BridgeAxeman, 3, 4, 1, 30],
    [Units_1.KingHarold, 4, 3, 1, 30],
    [Units_1.DukeWilliam, 4, 3, 2, 30],
    [Units_1.KingHardrada, 5, 3, 1, 30],
    [Units_1.EarlTostig, 3, 2, 1, 24],
    [Units_1.EarlEdwin, 3, 2, 1, 24],
    [Units_1.EarlMorcar, 3, 2, 1, 24],
];
/** What each thing a city can make costs it, in shields. */
exports.COSTS = [
    [Units_1.Fyrdman, 10],
    [Units_1.Huscarl, 30],
    [Units_1.NormanFoot, 20],
    [Units_1.NormanArcher, 20],
    [Units_1.NormanKnight, 30],
    // Not much of a cost: it is told that they brought theirs with them, cut and shaped, and had it up in a day.
    [CityImprovements_1.NormanCastle, 20],
];
/** How many a ship of the fleet carries. */
exports.SHIP_CAPACITY = 3;
/** What a castle multiplies the defence of whoever holds its town by. */
exports.CASTLE_DEFENCE = 2;
/** What the level multiplies the strength of the computer's soldiers by, the easiest first: the third is as it was. */
exports.LEVELS = [0.87, 0.94, 1, 1.08, 1.16];
/** Those who stood in the English line, and those who led. */
exports.SHIELD_WALL = 'ShieldWall';
exports.LEADERS = [
    Units_1.KingHarold,
    Units_1.DukeWilliam,
    Units_1.KingHardrada,
    Units_1.EarlTostig,
    Units_1.EarlEdwin,
    Units_1.EarlMorcar,
];
/**
 * How the campaign's battles are fought. Both the English and the Norse fought on foot behind a wall of shields. It
 *  shelters them from horse and foot alike, archers strike from where they can hardly be
 *  struck, and arrows dropping from above are what a wall is least shelter from. A spear thrust up between the planks
 *  is how the man on the bridge is said to have died.
 */
exports.COMBAT = {
    id: exports.ID,
    everyone: 20,
    firepower: 2,
    hitPoints: exports.UNITS.map(([UnitType, , , , hitPoints]) => [UnitType, hitPoints]),
    volleys: { units: [Units_1.NormanArcher], taken: 0.5 },
    formations: [
        {
            name: exports.SHIELD_WALL,
            units: [Units_1.Huscarl, Units_1.Fyrdman, Units_1.NorseWarrior, ...exports.LEADERS].filter((UnitType) => UnitType !== Units_1.DukeWilliam),
            except: [Units_1.NormanArcher],
            each: 0.1,
            most: 0.3,
        },
    ],
    leadership: { leaders: exports.LEADERS, strength: 1.25 },
    matchups: [{ unit: Units_1.Fyrdman, against: Units_1.BridgeAxeman, attack: 2 }],
};
/** Who can draw the English out of their line by riding away from it, and who holds them to it. */
exports.FEINT = {
    id: exports.ID,
    feigns: [Units_1.NormanKnight],
    breaks: [Units_1.Fyrdman],
    steadiedBy: [Units_1.Huscarl, Units_1.KingHarold],
    chance: 0.6,
    steadies: 0.2,
};
/**
 * Takes `ids` out of every rule set that names them, and a rule set left with nothing out of the game: one that names a
 *  rule which isn't there is a problem a host warns of as it loads a save.
 */
const dropFromRuleSets = (ruleSets, ids) => ruleSets
    .entries()
    .map((ruleSet) => ruleSet.id())
    .forEach((setId) => {
    const declarations = ruleSets.declarations(setId);
    declarations.forEach((declaration) => ids
        .filter((id) => declaration.has(id))
        .forEach((id) => void declaration.remove(id)));
    if (declarations.length > 0 &&
        declarations.every((declaration) => declaration.members().length === 0)) {
        ruleSets.unregister(...declarations);
    }
});
/** Civilization's advances, governments and everything a city could make, out of the game, and all that names them. */
const removeCiv1 = (game) => {
    const buildItems = game.availableCityBuildItems, kept = [Governments_1.Anarchy, Governments_1.Despotism, Governments_1.Monarchy], governments = game.availableGovernments
        .entries()
        .filter((Government) => !kept.includes(Government)), items = [...buildItems.entries()], cut = new Set([
        ...game.advances.entries(),
        ...governments,
        ...items,
    ]);
    (0, core_scenario_1.keepOnlyContent)(game, game.advances, []);
    (0, core_scenario_1.removeContent)(game, game.availableGovernments, governments);
    (0, core_scenario_1.removeContent)(game, buildItems, items);
    const removed = game.requirements
        .entries()
        .filter((entry) => cut.has(entry.subject) ||
        entry.targets.some((target) => cut.has(target)))
        .map((entry) => entry.id), removedRules = removed.flatMap((id) => [
        id,
        ...game.requirements
            .rulesFor(id)
            .map((rule) => rule.id())
            .filter((ruleId) => ruleId !== null),
    ]);
    removed.forEach((id) => game.requirements.remove(id));
    dropFromRuleSets(game.ruleSets, removedRules);
};
/** The soldiers of 1066 in place of everything of Civilization's, and how they fight. */
const registerContent = (game, { builds = [], hitPoints = [] }) => {
    const rules = game.rules;
    removeCiv1(game);
    exports.UNITS.forEach(([UnitType, attack, defence, moves]) => {
        rules.register(...(0, Yield_1.unitYield)(UnitType, attack, defence, moves), ...(0, UnitTraits_1.unitTraits)(`${exports.ID}:unit/trait`, UnitType, UnitType === Units_1.NormanShip
            ? new Carries_1.default(Land_1.default)
            : Fortifies_1.default));
        // A save names a unit's class, whether or not any city can make one.
        if (game.classes.get(UnitType.name) === null) {
            game.classes.register(UnitType);
        }
    });
    rules.register(new Yield_1.Yield(`${exports.ID}:unit/yield/capacity/NormanShip`, new Criterion_1.default((unit, unitYield) => unitYield instanceof Yields_1.Capacity), new Criterion_1.default((unit) => unit instanceof Units_1.NormanShip), new Effect_1.default((unit, unitYield) => unitYield.set(exports.SHIP_CAPACITY))), ...(0, base_battle_1.combatRules)(game, {
        ...exports.COMBAT,
        hitPoints: [...exports.COMBAT.hitPoints, ...hitPoints],
    }), ...(0, base_battle_1.feintRules)(game, exports.FEINT), 
    // A line of men gains nothing by digging in: what shelters them is each other. Fortifying is how a unit is told to
    //  stay where it is and no more, so what Civilization gives for it is taken back.
    new Strength_1.default(`${exports.ID}:unit/strength/no-digging-in`, new Low_1.default(), new Criterion_1.default((attacker, defender) => game.unitImprovements
        .getByUnit(defender)
        .some((improvement) => improvement instanceof Fortified_1.default)), new Effect_1.default((attacker, defender, attack, defence) => defence.add(defence.value() * (1 / strength_1.fortifiedMultiplier - 1), 'NoDiggingIn'))), 
    // The level a game is played at says how well the other side fights, whichever side that is.
    new Strength_1.default(`${exports.ID}:unit/strength/level`, new Low_1.default(), new Effect_1.default((attacker, defender, attack, defence) => {
        var _a;
        const level = game.difficulty.get(), at = level === null
            ? -1
            : game.availableDifficulties.sorted().indexOf(level), more = ((_a = exports.LEVELS[at]) !== null && _a !== void 0 ? _a : 1) - 1, human = (unit) => (0, isHuman_1.default)(unit.player(), game.clients);
        // Between two people, or two computer players, it says nothing.
        if (more === 0 || human(attacker) === human(defender)) {
            return;
        }
        if (human(attacker)) {
            defence.add(defence.value() * more, 'Level');
        }
        else {
            attack.add(attack.value() * more, 'Level');
        }
    })), new Strength_1.default(`${exports.ID}:unit/strength/castle`, new Low_1.default(), new Effect_1.default((attacker, defender, attack, defence) => {
        const city = game.cities.getByTile(defender.tile());
        if (city !== null &&
            game.cityImprovements
                .getByCity(city)
                .some((improvement) => improvement instanceof CityImprovements_1.NormanCastle)) {
            defence.add(defence.value() * (exports.CASTLE_DEFENCE - 1), CityImprovements_1.NormanCastle.name);
        }
    })));
    game.additionalData.register((0, base_battle_1.hitPointsData)(), ...(0, base_battle_1.standingData)(game, exports.COMBAT));
    if (game.classes.get(CityImprovements_1.NormanCastle.name) === null) {
        game.classes.register(CityImprovements_1.NormanCastle);
    }
    const items = exports.COSTS.filter(([Item]) => builds.some(([, made]) => made.includes(Item)));
    items.forEach(([Item, cost]) => {
        rules.register(...(0, BuildCost_1.buildCost)(Item, cost, `${exports.ID}:city/build-cost`), new Build_1.default(`${exports.ID}:city/build/whose/${Item.name}`, Item, new Criterion_1.default((city, BuildItem) => BuildItem === Item), new Effect_1.default((city) => new Criterion_1.default(() => builds.some(([civilization, made]) => made.includes(Item) &&
            city.player().civilization() instanceof civilization) &&
            (Item !== CityImprovements_1.NormanCastle ||
                !game.cityImprovements
                    .getByCity(city)
                    .some((improvement) => improvement instanceof CityImprovements_1.NormanCastle))))));
        game.availableCityBuildItems.register(Item);
    });
};
exports.registerContent = registerContent;
exports.default = exports.registerContent;
//# sourceMappingURL=content.js.map