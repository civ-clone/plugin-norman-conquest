import {
  DukeWilliam,
  Fyrdman,
  Huscarl,
  NormanArcher,
  NormanFoot,
  NormanKnight,
} from '../Units';
import { EdgarTheAetheling, WilliamOfNormandy } from '../Leaders';
import { HaroldsEngland, WilliamsNormandy } from '../Civilizations';
import {
  at,
  boxOf,
  landmark,
  line,
  mapOf,
  roadThrough,
  tilesOf,
} from './ground';
import { daysPerTurn, yearOfDate } from '@civ-clone/core-scenario';
import { LOST_REASON, fallen, holds, story } from '../objectives';
import Chapter from '../Chapter';
import City from '@civ-clone/core-city/City';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import { Monarchy } from '@civ-clone/civ1-government/Governments';
import { NormanCastle } from '../CityImprovements';
import { ObjectiveCompleted } from '@civ-clone/core-objective';
import { Road } from '@civ-clone/civ1-world/TileImprovements';
import Unit from '@civ-clone/core-unit/Unit';
import { apart } from '../Field';
import { southEast as terrain } from '../maps';

export const HASTINGS = at(21, 18),
  ROMNEY = at(25, 16),
  DOVER = at(28, 15),
  CANTERBURY = at(26, 12),
  WINCHESTER = at(5, 15),
  WALLINGFORD = at(8, 7),
  BERKHAMSTED = at(13, 4),
  LONDON = at(18, 7),
  LONDON_BRIDGE = at(18, 8);

/** What counts as being at Berkhamsted, which is no town to take: wide enough for its name to be read on the map. */
export const BERKHAMSTED_AREA = {
  x: BERKHAMSTED.x - 2,
  y: BERKHAMSTED.y - 1,
  width: 5,
  height: 3,
};

export const SUBMISSION_RULE = 'norman-conquest-crown:objective/submission';

/** The towns of England that hold out give up, and those in arms go home. */
export const submit = (game: Game): void => {
  const england = game.players
      .entries()
      .find((player) => player.civilization() instanceof HaroldsEngland),
    normandy = game.players
      .entries()
      .find((player) => player.civilization() instanceof WilliamsNormandy);

  if (england === undefined || normandy === undefined) {
    return;
  }

  [...game.units.getByPlayer(england)].forEach((unit: Unit): void =>
    unit.destroy()
  );
  [...game.cities.getByPlayer(england)].forEach((city: City): void =>
    city.capture(normandy)
  );
};

/**
 * From Hastings to the crown. Nobody came to William to submit, so he went the long way to London: Romney, Dover and
 *  Canterbury, a brush with the Londoners at their bridge and Southwark burned, then west and over the Thames at
 *  Wallingford, and round to Berkhamsted, where those who had chosen Edgar came out to him. Winchester gave up while
 *  he was in Kent. He was crowned at Westminster on Christmas Day.
 */
export const crown: Chapter = {
  id: 'crown',
  person: WilliamsNormandy,
  // The towns he is to take, and the roads to them, were no secret.
  open: true,
  scenario: {
    id: 'norman-conquest-crown',
    map: mapOf('crown', terrain),
    calendar: {
      firstYear: yearOfDate({ year: 1066, month: 10, day: 17 }),
      // Just under three days a turn: the twenty-sixth is Christmas Day.
      yearsPerTurn: daysPerTurn(69 / 25, 1066),
      lastYear: yearOfDate({ year: 1066, month: 12, day: 25 }),
      lastYearReason: LOST_REASON,
    },
    seats: [
      {
        civilization: WilliamsNormandy,
        leaders: [WilliamOfNormandy],
        choosable: true,
        start: HASTINGS,
        government: Monarchy,
        gold: 100,
        cities: [
          {
            name: 'Hastings',
            at: HASTINGS,
            capital: true,
            size: 3,
            improvements: [NormanCastle],
          },
        ],
        units: [
          { type: DukeWilliam, at: HASTINGS },
          { type: NormanKnight, at: at(21, 17), count: 3 },
          { type: NormanKnight, at: at(22, 17), count: 3 },
          { type: NormanFoot, at: HASTINGS, count: 2 },
          { type: NormanFoot, at: at(22, 17), count: 2 },
          { type: NormanArcher, at: HASTINGS, count: 2 },
          { type: NormanArcher, at: at(22, 17), count: 2 },
        ],
      },
      {
        civilization: HaroldsEngland,
        leaders: [EdgarTheAetheling],
        choosable: false,
        start: LONDON,
        government: Monarchy,
        gold: 0,
        cities: [
          { name: 'London', at: LONDON, capital: true, size: 5 },
          { name: 'Romney', at: ROMNEY, size: 2 },
          { name: 'Dover', at: DOVER, size: 2 },
          { name: 'Canterbury', at: CANTERBURY, size: 3 },
          { name: 'Winchester', at: WINCHESTER, size: 3 },
          { name: 'Wallingford', at: WALLINGFORD, size: 2 },
        ],
        units: [
          { type: Huscarl, at: LONDON, count: 4 },
          { type: Fyrdman, at: LONDON, count: 5 },
          { type: Fyrdman, at: LONDON_BRIDGE, count: 2 },
          { type: Huscarl, at: LONDON_BRIDGE },
          ...line(Fyrdman, 9, 17, 19),
          { type: Fyrdman, at: ROMNEY },
          { type: Fyrdman, at: DOVER },
          { type: Huscarl, at: DOVER },
          { type: Fyrdman, at: CANTERBURY },
          { type: Fyrdman, at: WINCHESTER },
          { type: Fyrdman, at: WALLINGFORD },
        ],
      },
    ],
    relations: [{ between: [WilliamsNormandy, HaroldsEngland], treaty: 'war' }],
    arrivals: [
      {
        id: 'more-ships',
        civilization: WilliamsNormandy,
        turn: 7,
        units: [
          { type: NormanKnight, at: HASTINGS, count: 2 },
          { type: NormanFoot, at: HASTINGS, count: 2 },
        ],
      },
    ],
    tileImprovements: [
      ...roadThrough([21, 18], [25, 16], [28, 15], [26, 12], [18, 8], [18, 7]),
      ...roadThrough(
        [21, 18],
        [18, 15],
        [10, 16],
        [5, 15],
        [8, 7],
        [13, 4],
        [18, 7]
      ),
    ]
      .filter(
        ({ x, y }, index, tiles) =>
          tiles.findIndex((tile) => tile.x === x && tile.y === y) === index
      )
      .map((position) => ({ position, improvements: [Road] })),
  },
  crossings: [LONDON_BRIDGE, WALLINGFORD],
  builds: [
    [WilliamsNormandy, [NormanFoot, NormanArcher, NormanKnight, NormanCastle]],
  ],
  objectives: story('crown', fallen(DukeWilliam), [
    { id: 'dover', condition: holds(DOVER.x, DOVER.y) },
    { id: 'canterbury', condition: holds(CANTERBURY.x, CANTERBURY.y) },
    { id: 'winchester', condition: holds(WINCHESTER.x, WINCHESTER.y) },
    { id: 'wallingford', condition: holds(WALLINGFORD.x, WALLINGFORD.y) },
    {
      id: 'berkhamsted',
      requires: ['dover', 'canterbury', 'winchester', 'wallingford'],
      condition: {
        type: 'units-in-area',
        area: BERKHAMSTED_AREA,
        unit: DukeWilliam.name,
      },
    },
    {
      id: 'crowned',
      requires: ['berkhamsted'],
      condition: {
        type: 'all-of',
        conditions: [
          holds(LONDON.x, LONDON.y),
          {
            type: 'units-in-area',
            // Westminster is outside the city, to the west.
            area: { x: LONDON.x - 1, y: LONDON.y - 1, width: 3, height: 3 },
            unit: DukeWilliam.name,
          },
        ],
      },
      wins: true,
    },
  ]),
  rules: () => [
    new ObjectiveCompleted(
      SUBMISSION_RULE,
      new Effect((objective, definition, game): void => {
        if (definition.id === 'norman-conquest-crown-berkhamsted') {
          submit(game);
        }
      })
    ),
  ],
  order: (unit, field) => {
    const tile = unit.tile(),
      foe = field.nearest(field.foes()),
      london = field.tile(LONDON);

    // London's own men come out at whoever is before the bridge, and go back. Everyone else keeps to their town.
    if (
      apart(tile, london) <= 4 &&
      tile !== london &&
      tile !== field.tile(LONDON_BRIDGE) &&
      foe !== null
    ) {
      return apart(foe.tile(), london) <= 3
        ? { type: 'advance', to: foe.tile(), odds: 0.5 }
        : apart(tile, london) > 2
        ? { type: 'withdraw', to: london }
        : { type: 'hold', odds: 0.5 };
    }

    return { type: 'hold', odds: 0.7, dig: true };
  },
  landmarks: [
    landmark('crown', 'thames', 'river', tilesOf(terrain, 'r')),
    landmark('crown', 'weald', 'forest', boxOf(12, 15, 22, 17)),
    landmark('crown', 'chilterns', 'hill', boxOf(8, 1, 14, 2)),
    landmark(
      'crown',
      'berkhamsted',
      'town',
      boxOf(
        BERKHAMSTED_AREA.x,
        BERKHAMSTED_AREA.y,
        BERKHAMSTED_AREA.x + BERKHAMSTED_AREA.width - 1,
        BERKHAMSTED_AREA.y + BERKHAMSTED_AREA.height - 1
      )
    ),
  ],
};

export default crown;
