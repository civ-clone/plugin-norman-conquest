import {
  ObjectiveConditionType,
  ObjectiveCondition,
  ObjectiveDefinition,
  advanceObjective,
  assignObjectives,
  defineObjectives,
  evaluateObjectives,
  gameOf,
  registerConditionType,
  registerObjectives,
} from '@civ-clone/core-objective';
import { Area, isIn } from './Field';
import Captured from '@civ-clone/core-city/Rules/Captured';
import Chapter from './Chapter';
import City from '@civ-clone/core-city/City';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Defeated from '@civ-clone/core-unit/Rules/Defeated';
import Destroyed from '@civ-clone/core-unit/Rules/Destroyed';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import { Gold } from '@civ-clone/civ1-treasury/Yields';
import Low from '@civ-clone/core-rule/Priorities/Low';
import { NormanCastle } from './CityImprovements';
import Moved from '@civ-clone/core-unit/Rules/Moved';
import Player from '@civ-clone/core-player/Player';
import Seated from '@civ-clone/civ1-player/Rules/Seated';
import Unit from '@civ-clone/core-unit/Unit';
import World from '@civ-clone/core-world/World';
import isHuman from '@civ-clone/civ1-difficulty/isHuman';
import { seatOf } from '@civ-clone/core-scenario';

/** Why a chapter ends when what it asks has been done, and when it can't be any more. */
export const WON_REASON = 'norman-conquest-won',
  LOST_REASON = 'norman-conquest-lost';

/** The condition types of the campaign's own. */
export const HOLDS_PLACE = 'norman-conquest:holds-place',
  FEW_IN_AREA = 'norman-conquest:few-in-area',
  CASTLE_AT = 'norman-conquest:castle-at',
  ASHORE = 'norman-conquest:ashore';

const isArea = (area: unknown): boolean =>
    wholeNumbers(
      ['x', 'y', 'width', 'height'].map((key) => (area as any)?.[key])
    ),
  cityAt = (game: Game, player: Player, x: unknown, y: unknown): City | null =>
    game.cities
      .getByPlayer(player)
      .find(
        (city: City): boolean =>
          !city.destroyed() && city.tile().x() === x && city.tile().y() === y
      ) ?? null;

const wholeNumbers = (values: unknown[]): boolean =>
  values.every((value) => Number.isInteger(value) && (value as number) >= 0);

// Read from the map, and not by a city's id as `city-held` is, so a chapter's objectives can be defined as it loads,
//  in a new game and in a loaded one alike.
const conditionTypes: ObjectiveConditionType[] = [
  {
    name: HOLDS_PLACE,
    parameters: ['x', 'y'],
    check: ({ x, y }) =>
      wholeNumbers([x, y]) ? [] : ['needs `x` and `y`, a tile’s'],
    evaluate: ({ x, y }, { game, player }) => ({
      current: Number(cityAt(game, player, x, y) !== null),
      target: 1,
    }),
  },
  {
    name: CASTLE_AT,
    parameters: ['x', 'y'],
    check: ({ x, y }) =>
      wholeNumbers([x, y]) ? [] : ['needs `x` and `y`, a tile’s'],
    evaluate: ({ x, y }, { game, player }) => {
      const city = cityAt(game, player, x, y);

      return {
        current: Number(
          city !== null &&
            game.cityImprovements
              .getByCity(city)
              .some((improvement) => improvement instanceof NormanCastle)
        ),
        target: 1,
      };
    },
  },
  {
    name: ASHORE,
    parameters: ['areas', 'count'],
    check: ({ areas, count }) =>
      wholeNumbers([count]) && Array.isArray(areas) && areas.every(isArea)
        ? []
        : ['needs `areas`, a list of `{ x, y, width, height }`, and `count`'],
    evaluate: ({ areas, count }, { game, player }) => ({
      current: game.units
        .getByPlayer(player)
        .filter(
          (unit: Unit): boolean =>
            !unit.destroyed() &&
            unit.tile().isLand() &&
            (areas as Area[]).some((area) => isIn(unit.tile(), area))
        ).length,
      target: count as number,
    }),
  },
  {
    name: FEW_IN_AREA,
    parameters: ['area', 'count'],
    check: ({ area, count }) =>
      wholeNumbers([count]) && isArea(area)
        ? []
        : ['needs `area`, `{ x, y, width, height }`, and `count`'],
    evaluate: ({ area, count }, { game, player }) => ({
      current: Number(
        game.units
          .getByPlayer(player)
          .filter(
            (unit: Unit): boolean =>
              !unit.destroyed() && isIn(unit.tile(), area as Area)
          ).length <= (count as number)
      ),
      target: 1,
    }),
  },
];

/** The city on this tile is the player's. */
export const holds = (x: number, y: number): ObjectiveCondition => ({
  type: HOLDS_PLACE,
  x,
  y,
});

/** There is a castle in the player's city on this tile, and not only in another of theirs. */
export const castleAt = (x: number, y: number): ObjectiveCondition => ({
  type: CASTLE_AT,
  x,
  y,
});

/** So many of the player's units are on dry land in one of these areas: nobody aboard a ship, and no ship. */
export const ashore = (areas: Area[], count: number): ObjectiveCondition => ({
  type: ASHORE,
  areas,
  count,
});

/** One of `civilization` (the player's own if not given) is dead, or none was ever there. */
export const fallen = (
  unit: typeof Unit,
  civilization?: typeof Civilization
): ObjectiveCondition => ({
  type: 'units-left',
  unit: unit.name,
  ...(civilization === undefined ? {} : { civilization: civilization.name }),
});

/** A chapter's steps: each fails, and ends the chapter lost, when `lost` is met while it is in hand. */
export const story = (
  id: string,
  lost: ObjectiveCondition,
  steps: {
    id: string;
    condition: ObjectiveCondition;
    requires?: string[];
    /** Whether doing it wins the chapter. */
    wins?: boolean;
  }[]
): ObjectiveDefinition[] => {
  const group = `norman-conquest-${id}`;

  return steps.map(({ id: step, condition, requires = [], wins = false }) => ({
    id: `${group}-${step}`,
    group,
    condition,
    requires: requires.map((other: string): string => `${group}-${other}`),
    failsWhen: lost,
    failureEndsGame: { reason: LOST_REASON },
    ...(wins ? { endsGame: { reason: WON_REASON } } : {}),
  }));
};

/** The ids of the rules that keep a chapter's objectives. */
export const objectiveRuleIds = (id: string) => ({
  assign: `norman-conquest-${id}:players/seated/objectives`,
  captured: `norman-conquest-${id}:city/captured/objectives`,
  defeated: `norman-conquest-${id}:unit/defeated/objectives`,
  destroyed: `norman-conquest-${id}:unit/destroyed/objectives`,
  moved: `norman-conquest-${id}:unit/moved/objectives`,
});

/** Every one of the player's objectives that counts something is counted towards. */
export const count = (player: Player, ids: string[]): void =>
  ids.forEach((id: string): void => {
    if (gameOf(player) !== null) {
      advanceObjective(player, id);
    }
  });

/**
 * A chapter's objectives, into `game`: defined as it loads, assigned to the person who plays it, and looked at as soon
 *  as a unit moves or is lost, or a city changes hands. A step with a `counted` condition counts the enemies the player
 *  has beaten, unless its id is in `countedElsewhere`.
 */
export const registerObjectivesOf = (
  game: Game,
  { id, scenario, objectives }: Chapter,
  countedElsewhere: string[] = []
): void => {
  const ids = objectiveRuleIds(id),
    beaten = objectives
      .filter(
        ({ id, condition }): boolean =>
          !countedElsewhere.includes(id) && condition.type === 'counted'
      )
      .map(({ id }): string => id),
    check = (...players: (Player | null | undefined)[]): void =>
      players.forEach((player): void => {
        if (player && gameOf(player) !== null) {
          evaluateObjectives(player);
        }
      }),
    everyone = (player: Player): void =>
      check(...(gameOf(player)?.players.entries() ?? []));

  registerObjectives(game, { gold: Gold });
  registerConditionType(game, conditionTypes);
  defineObjectives(game, ...objectives);

  game.rules.register(
    new Seated(
      ids.assign,
      new Low(),
      new Effect((world: World, players: Player[]): void =>
        players.forEach((player: Player): void => {
          const playing = gameOf(player);

          if (
            playing !== null &&
            playing.gameResult.get() === null &&
            seatOf(scenario, player)?.choosable &&
            isHuman(player, playing.clients)
          ) {
            assignObjectives(player, { group: `norman-conquest-${id}` });
          }
        })
      )
    ),
    new Defeated(
      ids.defeated,
      new Low(),
      new Effect((unit: Unit, by: Unit | null): void => {
        if (by && by.player() !== unit.player()) {
          count(by.player(), beaten);
        }
      })
    ),
    new Destroyed(
      ids.destroyed,
      new Low(),
      new Effect((unit: Unit): void => everyone(unit.player()))
    ),
    new Moved(
      ids.moved,
      new Low(),
      new Effect((unit: Unit): void => check(unit.player()))
    ),
    new Captured(
      ids.captured,
      new Low(),
      new Effect((city: City, by: Player, from: Player): void =>
        check(by, from)
      )
    )
  );
};

export default registerObjectivesOf;
