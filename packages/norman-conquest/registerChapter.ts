import {
  BROKE_RANKS_EVENT,
  Order,
  registerOrders,
} from '@civ-clone/base-battle';
import {
  DISCONTENT_RULE,
  FIRE_RULE,
  PIRATES_RULE,
  PLAGUE_RULE,
  VOLCANO_RULE,
} from '@civ-clone/civ1-city-disaster/RuleIds';
import {
  ScenarioError,
  ScenarioGlue,
  Treaty,
  endRefused,
  keepOnlyContent,
  placeOpening,
  scenarioRules,
} from '@civ-clone/core-scenario';
import Attribute from '@civ-clone/core-civilization/Attribute';
import { COMPUTER_WONDER_RULE } from '@civ-clone/civ1-wonder/RuleIds';
import CanEnter from '@civ-clone/core-unit/Rules/CanEnter';
import Chapter from './Chapter';
import CityName from '@civ-clone/core-civilization/CityName';
import Criterion from '@civ-clone/core-rule/Criterion';
import Dependencies from '@civ-clone/base-diplomacy/lib/Dependencies';
import Effect from '@civ-clone/core-rule/Effect';
import Field from './Field';
import Game from '@civ-clone/core-game/Game';
import { Gold } from '@civ-clone/civ1-treasury/Yields';
import { LAND_UPRISING_RULE } from '@civ-clone/civ1-barbarians/RuleIds';
import Land from '@civ-clone/base-unit-type-land/Land';
import { PATTERNED_HUTS_RULE } from '@civ-clone/civ1-goody-hut/RuleIds';
import MayNegotiate from '@civ-clone/library-diplomacy/Rules/Player/MayNegotiate';
import Player from '@civ-clone/core-player/Player';
import PlayerActionRule from '@civ-clone/core-player/Rules/Action';
import River from '@civ-clone/base-terrain-river/River';
import { START_HANDICAP_RULE } from '@civ-clone/civ1-player/RuleIds';
import Seated from '@civ-clone/civ1-player/Rules/Seated';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import World from '@civ-clone/core-world/World';
import { advanceObjective, gameOf } from '@civ-clone/core-objective';
import { chooseProductionActions } from '@civ-clone/base-city-lifecycle/lib/playerActions';
import { declareWar } from '@civ-clone/base-diplomacy/lib/declareWar';
import { defineLandmarks } from '@civ-clone/core-landmark';
import isHuman from '@civ-clone/civ1-difficulty/isHuman';
import makeContact from '@civ-clone/base-diplomacy-interaction-contact/makeContact';
import registerContent from './content';
import registerObjectivesOf from './objectives';
import { TRAITS, roster } from './roster';

/**
 * The rules of Civilization's that every chapter switches off, by id. `disableById` throws for an id that isn't
 *  registered, so a rule renamed in Civilization's packages stops the plugin loading, and isn't left running.
 */
export const SWITCHED_OFF: string[] = [
  // Help for a poor start, and the first Settlers: what a side has is the chapter's to say.
  START_HANDICAP_RULE,
  'civ1-player:player/spawn/settlers',
  PATTERNED_HUTS_RULE,
  'civ1-barbarians:turn/start/sea-landing',
  LAND_UPRISING_RULE,
  'civ1-barbarians:goody-hut/barbarians/horde',
  PLAGUE_RULE,
  VOLCANO_RULE,
  FIRE_RULE,
  PIRATES_RULE,
  DISCONTENT_RULE,
  COMPUTER_WONDER_RULE,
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

const diplomacyDependencies = (game: Game): Dependencies => ({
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
export const chapterRuleIds = (id: string) => ({
  noTalks: `norman-conquest-${id}:player/may-negotiate/no`,
  opening: `norman-conquest-${id}:players/seated/opening`,
  rivers: `norman-conquest-${id}:unit/can-enter/river`,
});

const registerSides = (game: Game, { scenario }: Chapter): void => {
  const seated = roster.filter(({ civilization }) =>
    scenario.seats.some((seat) => seat.civilization === civilization)
  );

  seated.forEach(({ civilization, leaders, attributes, cityNames }): void => {
    game.civilizations.register(civilization);
    game.leaders.register(...leaders);
    leaders.forEach((LeaderType) =>
      TRAITS.forEach((TraitType) =>
        game.traits.register(new TraitType(LeaderType))
      )
    );
    Object.entries(attributes).forEach(([name, value]) =>
      game.attributes.register(new Attribute(civilization, name, value))
    );
    cityNames.forEach((name, index) =>
      game.cityNames.register(new CityName(name, civilization, index === 0))
    );
  });

  keepOnlyContent(
    game,
    game.civilizations,
    seated.map(({ civilization }) => civilization)
  );
};

// The map, start tiles, calendar and later arrivals, and the opening placed once everyone is seated.
const registerScenario = (game: Game, chapter: Chapter): void => {
  const { id, scenario, open = false } = chapter,
    rules = game.rules,
    glue: ScenarioGlue = {
      makeContact: (player: Player, other: Player): void => {
        makeContact(game.interactions, player, other, rules, game.turn);
      },
      makeTreaty: (treaty: Treaty, player: Player, other: Player): void => {
        // They are all at war here.
        declareWar(diplomacyDependencies(game), player, other);
      },
      setGold: (player: Player, gold: number): void => {
        game.playerTreasuries.getByPlayerAndType(player, Gold).set(gold);
      },
    };

  rules.register(...scenarioRules(scenario, game));
  SWITCHED_OFF.forEach((ruleId) => rules.disableById(ruleId));

  rules.register(
    new Seated(
      chapterRuleIds(id).opening,
      new Effect((world: World, players: Player[]): void => {
        try {
          placeOpening(scenario, game, world, players, glue);

          if (!open) {
            return;
          }

          players.forEach((player: Player): void => {
            const [playerWorld] = game.playerWorlds.getBy('player', player);

            if (playerWorld === undefined) {
              return;
            }

            const unseen = world
              .entries()
              .filter((tile: Tile): boolean => !playerWorld.includes(tile));

            unseen.forEach((tile: Tile): void => tile.clearYieldCache(player));
            playerWorld.register(...unseen);
          });
        } catch (error) {
          // Ended before its first turn, as it can't be played, for the reason `scenario-refused`.
          endRefused(game);

          if (!(error instanceof ScenarioError)) {
            throw error;
          }

          console.error(error);
        }
      })
    )
  );
};

// Civilization asks what a city with nothing in hand is to make, whether or not it can make anything, and the turn can't
//  end until it is answered. Most towns here can make nothing: only those that can are asked about.
const askOnlyCitiesThatCanBuild = (game: Game): void => {
  const id = 'civ1-city:player/action/choose-production',
    asks = (player: Player) =>
      chooseProductionActions(player, game.cities, game.cityBuilds).filter(
        (action) => action.value().available().length > 0
      );

  if (game.rules.getById(id) === null) {
    throw new Error(
      `The Norman Conquest needs Civilization's rules loaded first: no rule is registered as ${id}.`
    );
  }

  game.rules.replace(
    id,
    new PlayerActionRule(
      id,
      new Criterion((player: Player): boolean => asks(player).length > 0),
      new Effect(asks)
    )
  );
};

const registered = new WeakMap<Game, string>();

/**
 * Opens `chapter` in `game`: everything of Civilization's that has no place in 1066 taken out, its sides, soldiers and
 *  ground put in, and what is asked and how the other side fights. Civilization's rules must be loaded first. A game
 *  has one chapter.
 */
export const registerChapter = (chapter: Chapter, game: Game): void => {
  const already = registered.get(game);

  if (already === chapter.id) {
    return;
  }

  if (already !== undefined) {
    throw new Error(
      `A game has one chapter of the Norman Conquest: it has ${already}, and ${chapter.id} was asked for.`
    );
  }

  const { id, scenario, order, crossings, shallows = [], landmarks } = chapter,
    rules = game.rules,
    size = { width: scenario.map.width, height: scenario.map.height },
    brokeRanks = chapter.objectives
      .filter(({ id: step }): boolean => step.endsWith('-draw-them-down'))
      .map(({ id: step }): string => step);

  registerSides(game, chapter);
  registerContent(game, chapter);
  askOnlyCitiesThatCanBuild(game);
  registerScenario(game, chapter);
  registerObjectivesOf(game, chapter, brokeRanks);

  // Nobody talks: messengers went to and fro in 1066, and no army went home for it. Every answer must be yes.
  rules.register(
    new MayNegotiate(
      chapterRuleIds(id).noTalks,
      new Effect((): boolean => false)
    )
  );

  if (crossings !== undefined) {
    const passable = new Set(
      [...crossings, ...shallows].map(({ x, y }): string => `${x},${y}`)
    );

    rules.register(
      new CanEnter(
        chapterRuleIds(id).rivers,
        new Criterion((unit: Unit): boolean => unit instanceof Land),
        new Criterion(
          (unit: Unit, to: Tile): boolean =>
            to.terrain() instanceof River &&
            !passable.has(`${to.x()},${to.y()}`)
        ),
        // A town on a river is a way in, whatever its bridge is like.
        new Effect(
          (unit: Unit, to: Tile): boolean => game.cities.getByTile(to) !== null
        )
      )
    );
  }

  // A soldier of theirs who leaves the line counts for whoever drew them out of it.
  if (brokeRanks.length > 0) {
    game.engine.on(BROKE_RANKS_EVENT, (soldier: Unit, withdrew: Unit): void =>
      brokeRanks.forEach((step: string): void => {
        if (gameOf(withdrew.player()) !== null) {
          advanceObjective(withdrew.player(), step);
        }
      })
    );
  }

  registerOrders(game, scenario.id, (unit: Unit): Order | null =>
    isHuman(unit.player(), game.clients)
      ? null
      : order(unit, new Field(game, unit))
  );

  rules.register(...(chapter.rules?.(game) ?? []));

  if (landmarks !== undefined) {
    const define = (): void => {
      defineLandmarks(game, landmarks, size);
    };

    define();
  }

  // Last, so that one that failed part of the way isn't taken for one that's ready.
  registered.set(game, chapter.id);
};

export default registerChapter;
