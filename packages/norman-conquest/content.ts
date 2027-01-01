import {
  BridgeAxeman,
  DukeWilliam,
  EarlEdwin,
  EarlMorcar,
  EarlTostig,
  Fyrdman,
  Huscarl,
  KingHardrada,
  KingHarold,
  NormanArcher,
  NormanFoot,
  NormanKnight,
  NormanShip,
  NorseWarrior,
} from './Units';
import {
  Anarchy,
  Despotism,
  Monarchy,
} from '@civ-clone/civ1-government/Governments';
import {
  CombatOptions,
  FeintOptions,
  combatRules,
  feintRules,
  hitPointsData,
  standingData,
} from '@civ-clone/base-battle';
import {
  Yield as UnitYield,
  unitYield,
} from '@civ-clone/core-unit/Rules/Yield';
import { keepOnlyContent, removeContent } from '@civ-clone/core-scenario';
import { Attack, Defence } from '@civ-clone/core-unit/Yields';
import Build from '@civ-clone/core-city-build/Rules/Build';
import { Capacity } from '@civ-clone/core-unit-transport/Yields';
import Carries from '@civ-clone/base-unit-trait-carries/Carries';
import Chapter from './Chapter';
import City from '@civ-clone/core-city/City';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import Fortified from '@civ-clone/base-unit-improvement-fortified/UnitImprovements/Fortified';
import Fortifies from '@civ-clone/base-unit-trait-fortifies/Fortifies';
import Game from '@civ-clone/core-game/Game';
import Land from '@civ-clone/base-unit-type-land/Land';
import Low from '@civ-clone/core-rule/Priorities/Low';
import { NormanCastle } from './CityImprovements';
import { Requirement } from '@civ-clone/core-requirement/Requirement';
import Strength from '@civ-clone/core-unit/Rules/Strength';
import Unit from '@civ-clone/core-unit/Unit';
import { fortifiedMultiplier } from '@civ-clone/civ1-unit/Rules/Unit/strength';
import isHuman from '@civ-clone/civ1-difficulty/isHuman';
import { buildCost } from '@civ-clone/core-city-build/Rules/BuildCost';
import { unitTraits } from '@civ-clone/core-unit/Rules/UnitTraits';

/** Begins the id of every rule of the campaign's that isn't one chapter's. */
export const ID = 'norman-conquest';

/** Each unit: attack, defence, moves, and what it can take before it falls. */
export const UNITS: [typeof Unit, number, number, number, number][] = [
  [Huscarl, 4, 2, 1, 24],
  [Fyrdman, 2, 1, 1, 16],
  [NormanKnight, 6, 3, 2, 20],
  [NormanFoot, 4, 3, 1, 20],
  [NormanArcher, 4, 1, 1, 16],
  [NormanShip as unknown as typeof Unit, 0, 1, 5, 20],
  [NorseWarrior, 3, 2, 1, 20],
  [BridgeAxeman, 3, 4, 1, 30],
  [KingHarold, 4, 3, 1, 30],
  [DukeWilliam, 4, 3, 2, 30],
  [KingHardrada, 5, 3, 1, 30],
  [EarlTostig, 3, 2, 1, 24],
  [EarlEdwin, 3, 2, 1, 24],
  [EarlMorcar, 3, 2, 1, 24],
];

/** What each thing a city can make costs it, in shields. */
export const COSTS: [typeof Unit | typeof CityImprovement, number][] = [
  [Fyrdman, 10],
  [Huscarl, 30],
  [NormanFoot, 20],
  [NormanArcher, 20],
  [NormanKnight, 30],
  // Not much of a cost: it is told that they brought theirs with them, cut and shaped, and had it up in a day.
  [NormanCastle, 20],
];

/** How many a ship of the fleet carries. */
export const SHIP_CAPACITY = 3;

/** What a castle multiplies the defence of whoever holds its town by. */
export const CASTLE_DEFENCE = 2;

/** What the level multiplies the strength of the computer's soldiers by, the easiest first: the third is as it was. */
export const LEVELS = [0.87, 0.94, 1, 1.08, 1.16];

/** Those who stood in the English line, and those who led. */
export const SHIELD_WALL = 'ShieldWall';

export const LEADERS = [
  KingHarold,
  DukeWilliam,
  KingHardrada,
  EarlTostig,
  EarlEdwin,
  EarlMorcar,
];

/**
 * How the campaign's battles are fought. Both the English and the Norse fought on foot behind a wall of shields. It
 *  shelters them from horse and foot alike, archers strike from where they can hardly be
 *  struck, and arrows dropping from above are what a wall is least shelter from. A spear thrust up between the planks
 *  is how the man on the bridge is said to have died.
 */
export const COMBAT: CombatOptions = {
  id: ID,
  everyone: 20,
  firepower: 2,
  hitPoints: UNITS.map(([UnitType, , , , hitPoints]) => [UnitType, hitPoints]),
  volleys: { units: [NormanArcher], taken: 0.5 },
  formations: [
    {
      name: SHIELD_WALL,
      units: [Huscarl, Fyrdman, NorseWarrior, ...LEADERS].filter(
        (UnitType) => UnitType !== DukeWilliam
      ),
      except: [NormanArcher],
      each: 0.1,
      most: 0.3,
    },
  ],
  leadership: { leaders: LEADERS, strength: 1.25 },
  matchups: [{ unit: Fyrdman, against: BridgeAxeman, attack: 2 }],
};

/** Who can draw the English out of their line by riding away from it, and who holds them to it. */
export const FEINT: FeintOptions = {
  id: ID,
  feigns: [NormanKnight],
  breaks: [Fyrdman],
  steadiedBy: [Huscarl, KingHarold],
  chance: 0.6,
  steadies: 0.2,
};

/**
 * Takes `ids` out of every rule set that names them, and a rule set left with nothing out of the game: one that names a
 *  rule which isn't there is a problem a host warns of as it loads a save.
 */
const dropFromRuleSets = (ruleSets: Game['ruleSets'], ids: string[]): void =>
  ruleSets
    .entries()
    .map((ruleSet): string => ruleSet.id())
    .forEach((setId: string): void => {
      const declarations = ruleSets.declarations(setId);

      declarations.forEach((declaration): void =>
        ids
          .filter((id: string): boolean => declaration.has(id))
          .forEach((id: string): void => void declaration.remove(id))
      );

      if (
        declarations.length > 0 &&
        declarations.every(
          (declaration): boolean => declaration.members().length === 0
        )
      ) {
        ruleSets.unregister(...declarations);
      }
    });

/** Civilization's advances, governments and everything a city could make, out of the game, and all that names them. */
const removeCiv1 = (game: Game): void => {
  const buildItems = game.availableCityBuildItems,
    kept = [Anarchy, Despotism, Monarchy] as unknown[],
    governments = game.availableGovernments
      .entries()
      .filter((Government) => !kept.includes(Government)),
    items = [...(buildItems.entries() as unknown[])],
    cut = new Set<unknown>([
      ...game.advances.entries(),
      ...governments,
      ...items,
    ]);

  keepOnlyContent(game, game.advances, []);
  removeContent(game, game.availableGovernments, governments);
  removeContent(game, buildItems, items as any[]);

  const removed = game.requirements
      .entries()
      .filter(
        (entry: Requirement): boolean =>
          cut.has(entry.subject) ||
          entry.targets.some((target: unknown): boolean => cut.has(target))
      )
      .map((entry: Requirement): string => entry.id),
    removedRules = removed.flatMap((id: string): string[] => [
      id,
      ...game.requirements
        .rulesFor(id)
        .map((rule): string | null => rule.id())
        .filter((ruleId): ruleId is string => ruleId !== null),
    ]);

  removed.forEach((id: string): void => game.requirements.remove(id));
  dropFromRuleSets(game.ruleSets, removedRules);
};

/** The soldiers of 1066 in place of everything of Civilization's, and how they fight. */
export const registerContent = (
  game: Game,
  { builds = [], hitPoints = [] }: Chapter
): void => {
  const rules = game.rules;

  removeCiv1(game);

  UNITS.forEach(([UnitType, attack, defence, moves]): void => {
    rules.register(
      ...unitYield(UnitType, attack, defence, moves),
      ...unitTraits(
        `${ID}:unit/trait`,
        UnitType,
        UnitType === (NormanShip as unknown as typeof Unit)
          ? new Carries(Land)
          : Fortifies
      )
    );

    // A save names a unit's class, whether or not any city can make one.
    if (game.classes.get(UnitType.name) === null) {
      game.classes.register(UnitType);
    }
  });

  rules.register(
    new UnitYield(
      `${ID}:unit/yield/capacity/NormanShip`,
      new Criterion(
        (unit: Unit, unitYield: unknown): boolean =>
          unitYield instanceof Capacity
      ),
      new Criterion((unit: Unit): boolean => unit instanceof NormanShip),
      new Effect((unit: Unit, unitYield: Capacity): void =>
        unitYield.set(SHIP_CAPACITY)
      )
    ),
    ...combatRules(game, {
      ...COMBAT,
      hitPoints: [...COMBAT.hitPoints!, ...hitPoints],
    }),
    ...feintRules(game, FEINT),
    // A line of men gains nothing by digging in: what shelters them is each other. Fortifying is how a unit is told to
    //  stay where it is and no more, so what Civilization gives for it is taken back.
    new Strength(
      `${ID}:unit/strength/no-digging-in`,
      new Low(),
      new Criterion((attacker: Unit, defender: Unit): boolean =>
        game.unitImprovements
          .getByUnit(defender)
          .some((improvement) => improvement instanceof Fortified)
      ),
      new Effect(
        (
          attacker: Unit,
          defender: Unit,
          attack: Attack,
          defence: Defence
        ): void =>
          defence.add(
            defence.value() * (1 / fortifiedMultiplier - 1),
            'NoDiggingIn'
          )
      )
    ),
    // The level a game is played at says how well the other side fights, whichever side that is.
    new Strength(
      `${ID}:unit/strength/level`,
      new Low(),
      new Effect(
        (
          attacker: Unit,
          defender: Unit,
          attack: Attack,
          defence: Defence
        ): void => {
          const level = game.difficulty.get(),
            at =
              level === null
                ? -1
                : game.availableDifficulties.sorted().indexOf(level),
            more = (LEVELS[at] ?? 1) - 1,
            human = (unit: Unit): boolean =>
              isHuman(unit.player(), game.clients);

          // Between two people, or two computer players, it says nothing.
          if (more === 0 || human(attacker) === human(defender)) {
            return;
          }

          if (human(attacker)) {
            defence.add(defence.value() * more, 'Level');
          } else {
            attack.add(attack.value() * more, 'Level');
          }
        }
      )
    ),
    new Strength(
      `${ID}:unit/strength/castle`,
      new Low(),
      new Effect(
        (
          attacker: Unit,
          defender: Unit,
          attack: Attack,
          defence: Defence
        ): void => {
          const city = game.cities.getByTile(defender.tile());

          if (
            city !== null &&
            game.cityImprovements
              .getByCity(city)
              .some((improvement) => improvement instanceof NormanCastle)
          ) {
            defence.add(
              defence.value() * (CASTLE_DEFENCE - 1),
              NormanCastle.name
            );
          }
        }
      )
    )
  );

  game.additionalData.register(hitPointsData(), ...standingData(game, COMBAT));

  if (game.classes.get(NormanCastle.name) === null) {
    game.classes.register(NormanCastle);
  }

  const items = COSTS.filter(([Item]) =>
    builds.some(([, made]) => made.includes(Item as any))
  );

  items.forEach(([Item, cost]): void => {
    rules.register(
      ...buildCost(Item as any, cost, `${ID}:city/build-cost`),
      new Build(
        `${ID}:city/build/whose/${Item.name}`,
        Item,
        new Criterion(
          (city: unknown, BuildItem: unknown): boolean => BuildItem === Item
        ),
        new Effect(
          (city: City): Criterion =>
            new Criterion(
              (): boolean =>
                builds.some(
                  ([civilization, made]) =>
                    made.includes(Item as any) &&
                    city.player().civilization() instanceof civilization
                ) &&
                (Item !== (NormanCastle as unknown) ||
                  !game.cityImprovements
                    .getByCity(city)
                    .some((improvement) => improvement instanceof NormanCastle))
            )
        )
      )
    );

    game.availableCityBuildItems.register(Item as any);
  });
};

export default registerContent;
