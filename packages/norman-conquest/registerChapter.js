"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerChapter = exports.chapterRuleIds = exports.SWITCHED_OFF = void 0;
const base_battle_1 = require("@civ-clone/base-battle");
const RuleIds_1 = require("@civ-clone/civ1-city-disaster/RuleIds");
const core_scenario_1 = require("@civ-clone/core-scenario");
const Attribute_1 = __importDefault(require("@civ-clone/core-civilization/Attribute"));
const RuleIds_2 = require("@civ-clone/civ1-wonder/RuleIds");
const CanEnter_1 = __importDefault(require("@civ-clone/core-unit/Rules/CanEnter"));
const CityName_1 = __importDefault(require("@civ-clone/core-civilization/CityName"));
const Criterion_1 = __importDefault(require("@civ-clone/core-rule/Criterion"));
const Effect_1 = __importDefault(require("@civ-clone/core-rule/Effect"));
const Field_1 = __importDefault(require("./Field"));
const Yields_1 = require("@civ-clone/civ1-treasury/Yields");
const RuleIds_3 = require("@civ-clone/civ1-barbarians/RuleIds");
const Land_1 = __importDefault(require("@civ-clone/base-unit-type-land/Land"));
const RuleIds_4 = require("@civ-clone/civ1-goody-hut/RuleIds");
const MayNegotiate_1 = __importDefault(require("@civ-clone/library-diplomacy/Rules/Player/MayNegotiate"));
const Action_1 = __importDefault(require("@civ-clone/core-player/Rules/Action"));
const River_1 = __importDefault(require("@civ-clone/base-terrain-river/River"));
const RuleIds_5 = require("@civ-clone/civ1-player/RuleIds");
const Seated_1 = __importDefault(require("@civ-clone/civ1-player/Rules/Seated"));
const core_objective_1 = require("@civ-clone/core-objective");
const playerActions_1 = require("@civ-clone/base-city-lifecycle/lib/playerActions");
const declareWar_1 = require("@civ-clone/base-diplomacy/lib/declareWar");
const core_landmark_1 = require("@civ-clone/core-landmark");
const isHuman_1 = __importDefault(require("@civ-clone/civ1-difficulty/isHuman"));
const makeContact_1 = __importDefault(require("@civ-clone/base-diplomacy-interaction-contact/makeContact"));
const content_1 = __importDefault(require("./content"));
const objectives_1 = __importDefault(require("./objectives"));
const roster_1 = require("./roster");
/**
 * The rules of Civilization's that every chapter switches off, by id. `disableById` throws for an id that isn't
 *  registered, so a rule renamed in Civilization's packages stops the plugin loading, and isn't left running.
 */
exports.SWITCHED_OFF = [
    // Help for a poor start, and the first Settlers: what a side has is the chapter's to say.
    RuleIds_5.START_HANDICAP_RULE,
    'civ1-player:player/spawn/settlers',
    RuleIds_4.PATTERNED_HUTS_RULE,
    'civ1-barbarians:turn/start/sea-landing',
    RuleIds_3.LAND_UPRISING_RULE,
    'civ1-barbarians:goody-hut/barbarians/horde',
    RuleIds_1.PLAGUE_RULE,
    RuleIds_1.VOLCANO_RULE,
    RuleIds_1.FIRE_RULE,
    RuleIds_1.PIRATES_RULE,
    RuleIds_1.DISCONTENT_RULE,
    RuleIds_2.COMPUTER_WONDER_RULE,
    'civ1-game-end:player/defeated/respawn',
    // How a chapter ends is its objectives' to say. An army with no city isn't beaten when it loses its first man, and a
    //  side with nobody left doesn't end the game before its own ending can be told.
    'civ1-player:unit/destroyed/defeat-when-no-cities',
    'civ1-player:city/lost/defeat-when-last-city',
    'civ1-game-end:turn/end/conquest',
    // No deer, no coal and no better ground than the next: nobody works the land here, and it is the armies that are to be
    //  seen.
    'civ1-world:world/built/patterned-features',
    // No town grows or starves in a few weeks.
    'civ1-city:city/food-storage/grow',
    'civ1-city:city/food-exhausted/shrink',
    // A town that changes hands is the same town: none is wiped off the map, and nobody's realm falls in two.
    'civ1-city:city/captured/shrink',
    'civ1-city:unit/defeated/shrink-defended-city',
    'civ1-game-end:city/captured/civil-war',
    // A beaten man is one man: those beside him in the line stand.
    'civ1-unit:unit/defeated/destroy-stack',
];
const diplomacyDependencies = (game) => ({
    cityRegistry: game.cities,
    clientRegistry: game.clients,
    interactionRegistry: game.interactions,
    landMassRegistry: game.landMasses,
    playerGovernmentRegistry: game.playerGovernments,
    playerRegistry: game.players,
    playerWorldRegistry: game.playerWorlds,
    playerResearchRegistry: game.playerResearch,
    playerTreasuryRegistry: game.playerTreasuries,
    ruleRegistry: game.rules,
    traitRegistry: game.traits,
    turn: game.turn,
    unitRegistry: game.units,
});
/** The ids of the rules a chapter adds, besides those of its scenario, its objectives and its battles. */
const chapterRuleIds = (id) => ({
    noTalks: `norman-conquest-${id}:player/may-negotiate/no`,
    opening: `norman-conquest-${id}:players/seated/opening`,
    rivers: `norman-conquest-${id}:unit/can-enter/river`,
});
exports.chapterRuleIds = chapterRuleIds;
const registerSides = (game, { scenario }) => {
    const seated = roster_1.roster.filter(({ civilization }) => scenario.seats.some((seat) => seat.civilization === civilization));
    seated.forEach(({ civilization, leaders, attributes, cityNames }) => {
        game.civilizations.register(civilization);
        game.leaders.register(...leaders);
        leaders.forEach((LeaderType) => roster_1.TRAITS.forEach((TraitType) => game.traits.register(new TraitType(LeaderType))));
        Object.entries(attributes).forEach(([name, value]) => game.attributes.register(new Attribute_1.default(civilization, name, value)));
        cityNames.forEach((name, index) => game.cityNames.register(new CityName_1.default(name, civilization, index === 0)));
    });
    (0, core_scenario_1.keepOnlyContent)(game, game.civilizations, seated.map(({ civilization }) => civilization));
};
// The map, start tiles, calendar and later arrivals, and the opening placed once everyone is seated.
const registerScenario = (game, chapter) => {
    const { id, scenario, open = false } = chapter, rules = game.rules, glue = {
        makeContact: (player, other) => {
            (0, makeContact_1.default)(game.interactions, player, other, rules, game.turn);
        },
        makeTreaty: (treaty, player, other) => {
            // They are all at war here.
            (0, declareWar_1.declareWar)(diplomacyDependencies(game), player, other);
        },
        setGold: (player, gold) => {
            game.playerTreasuries.getByPlayerAndType(player, Yields_1.Gold).set(gold);
        },
    };
    rules.register(...(0, core_scenario_1.scenarioRules)(scenario, game));
    exports.SWITCHED_OFF.forEach((ruleId) => rules.disableById(ruleId));
    rules.register(new Seated_1.default((0, exports.chapterRuleIds)(id).opening, new Effect_1.default((world, players) => {
        try {
            (0, core_scenario_1.placeOpening)(scenario, game, world, players, glue);
            if (!open) {
                return;
            }
            players.forEach((player) => {
                const [playerWorld] = game.playerWorlds.getBy('player', player);
                if (playerWorld === undefined) {
                    return;
                }
                const unseen = world
                    .entries()
                    .filter((tile) => !playerWorld.includes(tile));
                unseen.forEach((tile) => tile.clearYieldCache(player));
                playerWorld.register(...unseen);
            });
        }
        catch (error) {
            // Ended before its first turn, as it can't be played, for the reason `scenario-refused`.
            (0, core_scenario_1.endRefused)(game);
            if (!(error instanceof core_scenario_1.ScenarioError)) {
                throw error;
            }
            console.error(error);
        }
    })));
};
// Civilization asks what a city with nothing in hand is to make, whether or not it can make anything, and the turn can't
//  end until it is answered. Most towns here can make nothing: only those that can are asked about.
const askOnlyCitiesThatCanBuild = (game) => {
    const id = 'civ1-city:player/action/choose-production', asks = (player) => (0, playerActions_1.chooseProductionActions)(player, game.cities, game.cityBuilds).filter((action) => action.value().available().length > 0);
    if (game.rules.getById(id) === null) {
        throw new Error(`The Norman Conquest needs Civilization's rules loaded first: no rule is registered as ${id}.`);
    }
    game.rules.replace(id, new Action_1.default(id, new Criterion_1.default((player) => asks(player).length > 0), new Effect_1.default(asks)));
};
const registered = new WeakMap();
/**
 * Opens `chapter` in `game`: everything of Civilization's that has no place in 1066 taken out, its sides, soldiers and
 *  ground put in, and what is asked and how the other side fights. Civilization's rules must be loaded first. A game
 *  has one chapter.
 */
const registerChapter = (chapter, game) => {
    var _a, _b;
    const already = registered.get(game);
    if (already === chapter.id) {
        return;
    }
    if (already !== undefined) {
        throw new Error(`A game has one chapter of the Norman Conquest: it has ${already}, and ${chapter.id} was asked for.`);
    }
    const { id, scenario, order, crossings, shallows = [], landmarks } = chapter, rules = game.rules, size = { width: scenario.map.width, height: scenario.map.height }, brokeRanks = chapter.objectives
        .filter(({ id: step }) => step.endsWith('-draw-them-down'))
        .map(({ id: step }) => step);
    registerSides(game, chapter);
    (0, content_1.default)(game, chapter);
    askOnlyCitiesThatCanBuild(game);
    registerScenario(game, chapter);
    (0, objectives_1.default)(game, chapter, brokeRanks);
    // Nobody talks: messengers went to and fro in 1066, and no army went home for it. Every answer must be yes.
    rules.register(new MayNegotiate_1.default((0, exports.chapterRuleIds)(id).noTalks, new Effect_1.default(() => false)));
    if (crossings !== undefined) {
        const passable = new Set([...crossings, ...shallows].map(({ x, y }) => `${x},${y}`));
        rules.register(new CanEnter_1.default((0, exports.chapterRuleIds)(id).rivers, new Criterion_1.default((unit) => unit instanceof Land_1.default), new Criterion_1.default((unit, to) => to.terrain() instanceof River_1.default &&
            !passable.has(`${to.x()},${to.y()}`)), 
        // A town on a river is a way in, whatever its bridge is like.
        new Effect_1.default((unit, to) => game.cities.getByTile(to) !== null)));
    }
    // A soldier of theirs who leaves the line counts for whoever drew them out of it.
    if (brokeRanks.length > 0) {
        game.engine.on(base_battle_1.BROKE_RANKS_EVENT, (soldier, withdrew) => brokeRanks.forEach((step) => {
            if ((0, core_objective_1.gameOf)(withdrew.player()) !== null) {
                (0, core_objective_1.advanceObjective)(withdrew.player(), step);
            }
        }));
    }
    (0, base_battle_1.registerOrders)(game, scenario.id, (unit) => (0, isHuman_1.default)(unit.player(), game.clients)
        ? null
        : order(unit, new Field_1.default(game, unit)));
    rules.register(...((_b = (_a = chapter.rules) === null || _a === void 0 ? void 0 : _a.call(chapter, game)) !== null && _b !== void 0 ? _b : []));
    if (landmarks !== undefined) {
        const define = () => {
            (0, core_landmark_1.defineLandmarks)(game, landmarks, size);
        };
        define();
    }
    // Last, so that one that failed part of the way isn't taken for one that's ready.
    registered.set(game, chapter.id);
};
exports.registerChapter = registerChapter;
exports.default = exports.registerChapter;
//# sourceMappingURL=registerChapter.js.map