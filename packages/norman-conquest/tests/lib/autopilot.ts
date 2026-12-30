import { Order, registerOrders } from '@civ-clone/base-battle';
import {
  DukeWilliam,
  EarlEdwin,
  EarlMorcar,
  KingHarold,
  NormanArcher,
  NormanFoot,
  NormanKnight,
  NormanShip,
} from '../../Units';
import Action from '@civ-clone/core-unit/Action';
import Chapter from '../../Chapter';
import Embark from '@civ-clone/base-unit-action-embark/Embark';
import { HASTINGS, PEVENSEY, WIND_TURNS } from '../../chapters/crossing';
import {
  BERKHAMSTED,
  CANTERBURY,
  DOVER,
  LONDON,
  ROMNEY,
  WALLINGFORD,
  WINCHESTER,
} from '../../chapters/crown';
import { LEFT_WING, RIDGE } from '../../chapters/senlac';
import Field, { apart, isIn } from '../../Field';
import Game from '@civ-clone/core-game/Game';
import { NormanCastle } from '../../CityImprovements';
import { Gold } from '@civ-clone/civ1-treasury/Yields';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';
import { BRIDGE } from '../../chapters/stamfordBridge';
import { YORK } from '../../chapters/fulford';
import { at } from '../../chapters/ground';
import { playerObjectivesOf } from '@civ-clone/core-objective';

// Somebody to play the person's side of each chapter when nobody is there: no better than somebody who has read what
//  is asked and goes about it plainly. For telling whether a chapter can be won, and whether it can be lost.

type Plays = (
  unit: Unit,
  field: Field,
  done: (step: string) => boolean
) => Order;

const hold = (odds: number, dig = false): Order => ({
    type: 'hold',
    odds,
    dig,
  }),
  go = (to: any, odds: number): Order => ({ type: 'advance', to, odds });

const PLAYS: { [chapter: string]: Plays } = {
  fulford: (unit, field, done) => {
    const earl = unit instanceof EarlEdwin || unit instanceof EarlMorcar;

    if (done('make-them-pay')) {
      return earl
        ? { type: 'withdraw', to: field.tile(at(YORK.x, YORK.y + 1)) }
        : hold(0.4);
    }

    return hold(earl ? 0.9 : 0.5);
  },
  'stamford-bridge': (unit, field) => {
    const foe = field.nearest(field.foes());

    return foe === null
      ? hold(0.5)
      : unit instanceof KingHarold && apart(unit.tile(), foe.tile()) < 3
      ? hold(0.9)
      : // One man, and no other way over: somebody has to try him.
        go(
          foe.tile(),
          foe.tile().x() === BRIDGE.x && foe.tile().y() === BRIDGE.y ? 0.1 : 0.5
        );
  },
  crossing: (unit, field) => {
    const here = unit.tile();

    if (unit instanceof NormanShip) {
      return field.turn() < WIND_TURNS ? hold(1) : go(field.tile(at(12, 7)), 1);
    }

    if (here.y() > 9) {
      return hold(0.5);
    }

    if (unit instanceof NormanFoot) {
      return go(field.tile(PEVENSEY), 0.5);
    }

    if (here === field.tile(HASTINGS)) {
      return hold(0.7, true);
    }

    return go(field.tile(HASTINGS), 0.5);
  },
  senlac: (unit, field) => {
    const place = field.place(RIDGE);

    return place === null || place === unit.tile()
      ? hold(unit instanceof KingHarold ? 0.97 : 0.75, true)
      : go(place, 0.6);
  },
  hastings: (unit, field, done) => {
    const turn = field.turn(),
      foe = field.nearest(field.foes())!;

    if (unit instanceof DukeWilliam) {
      return done('first-attack') && !done('lift-the-helm')
        ? go(field.tile(at(LEFT_WING.x + 2, LEFT_WING.y + 1)), 0.9)
        : hold(0.9);
    }

    if (foe === undefined || foe === null) {
      return hold(0.5);
    }

    if (unit instanceof NormanArcher) {
      return go(foe.tile(), 0.1);
    }

    if (unit instanceof NormanKnight) {
      const beside = apart(unit.tile(), foe.tile()) === 1;

      return turn < 3
        ? hold(0.5)
        : turn % 2 === 0 && turn < 14 && beside
        ? { type: 'withdraw', to: field.tile(at(unit.tile().x(), 11)) }
        : go(foe.tile(), turn > 12 ? 0.05 : 0.45);
    }

    return turn < 2 ? hold(0.5) : go(foe.tile(), turn > 12 ? 0.05 : 0.45);
  },
  crown: (unit, field, done) => {
    const william = unit instanceof DukeWilliam;

    if (done('berkhamsted')) {
      return william ? go(field.tile(LONDON), 0.8) : hold(0.6);
    }

    const next = !done('dover')
      ? field.turn() < 4
        ? ROMNEY
        : DOVER
      : !done('canterbury')
      ? CANTERBURY
      : !done('winchester')
      ? WINCHESTER
      : !done('wallingford')
      ? WALLINGFORD
      : BERKHAMSTED;

    return go(field.tile(next), william ? 0.9 : 0.5);
  },
};

/** What the person's side does before its units are given their orders: aboard the ships, and the castle built. */
export const beforeTurn = (
  chapter: Chapter,
  game: Game,
  player: Player
): void => {
  if (chapter.id !== 'crossing') {
    return;
  }

  const world = game.units.getByPlayer(player)[0]?.tile().map();

  if (world === undefined) {
    return;
  }

  game.units
    .getByPlayer(player)
    .filter(
      (unit) =>
        !(unit instanceof NormanShip) &&
        unit.tile().y() > 9 &&
        !game.transports.hasUnit(unit)
    )
    .forEach((unit): void => {
      const [embark] = unit
        .tile()
        .getNeighbours()
        .flatMap((tile): Action[] =>
          unit.actions(tile).filter((action) => action instanceof Embark)
        );

      if (embark !== undefined) {
        unit.action(embark);
      }
    });

  // Ashore from a ship that has come to land: nobody stowed is asked.
  game.units
    .getByPlayer(player)
    .filter(
      (unit) =>
        game.transports.hasUnit(unit) &&
        unit.tile().y() < 9 &&
        unit
          .tile()
          .getNeighbours()
          .some((tile) => tile.isLand())
    )
    .forEach((unit): void => {
      unit.setBusy();
      unit.setActive(true);
    });

  const city = game.cities.getByTile(world.get(HASTINGS.x, HASTINGS.y));

  if (city !== null && city.player() === player) {
    const build = game.cityBuilds.getByCity(city),
      wanted = build
        .available()
        .find((item: any) => item.item() === NormanCastle);

    if (
      wanted !== undefined &&
      build.building()?.item() !== (NormanCastle as any)
    ) {
      build.build(NormanCastle as any);
    }

    if (build.building()?.item() === (NormanCastle as any)) {
      game.playerTreasuries.getByPlayerAndType(player, Gold).buy(city);
    }
  }
};

/** Has a stand-in for the person play `chapter` by the autopilot. */
export const registerAutopilot = (
  chapter: Chapter,
  game: Game,
  plays: (player: Player) => boolean
): void =>
  registerOrders(game, 'autopilot', (unit): Order | null =>
    plays(unit.player())
      ? PLAYS[chapter.id]!(
          unit,
          new Field(game, unit),
          (step: string): boolean =>
            playerObjectivesOf(unit.player(), game).some(
              ({ id, status }) =>
                id === `norman-conquest-${chapter.id}-${step}` &&
                status === 'complete'
            )
        )
      : null
  );

export { isIn };
