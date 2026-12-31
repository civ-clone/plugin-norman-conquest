import {
  EarlEdwin,
  EarlMorcar,
  EarlTostig,
  Fyrdman,
  Huscarl,
  KingHardrada,
  NorseWarrior,
} from '../Units';
import { HardradasNorway, HaroldsEngland } from '../Civilizations';
import { HaraldSigurdsson, MorcarOfNorthumbria } from '../Leaders';
import { apart } from '../Field';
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
import { LOST_REASON, fallen, story } from '../objectives';
import Chapter from '../Chapter';
import { Monarchy } from '@civ-clone/civ1-government/Governments';
import { Road } from '@civ-clone/civ1-world/TileImprovements';
import { fulford as terrain } from '../maps';

/** How many of the Norse are to fall before the earls may leave the field. */
export const NORSE_TO_FALL = 6;

/** York, where the earls are to get back to: the town and the ground at its gates. */
export const YORK = at(9, 2),
  YORK_AREA = { x: 8, y: 1, width: 3, height: 3 };

/**
 * Fulford, 20 September 1066. The brothers Edwin and Morcar drew up across the road to York, their right on the Ouse
 *  and their left on marsh, behind a beck. They pushed back the weaker end of the Norse line, Harald Hardrada struck
 *  with his best men, others came round, and the English broke. Both earls lived. So what is asked is what they did:
 *  to make the Norse pay for the road, and to come away alive. The hours and the numbers are a guess: no source has
 *  them.
 */
export const fulford: Chapter = {
  id: 'fulford',
  person: HaroldsEngland,
  open: true,
  scenario: {
    id: 'norman-conquest-fulford',
    map: mapOf('fulford', terrain),
    calendar: {
      firstYear: yearOfDate({ year: 1066, month: 9, day: 20, hour: 9 }),
      yearsPerTurn: daysPerTurn(1 / 48, 1066),
      lastYear: yearOfDate({ year: 1066, month: 9, day: 20, hour: 21 }),
      lastYearReason: LOST_REASON,
    },
    seats: [
      {
        civilization: HaroldsEngland,
        leaders: [MorcarOfNorthumbria],
        choosable: true,
        start: at(9, 6),
        government: Monarchy,
        gold: 0,
        cities: [{ name: 'York', at: YORK, capital: true, size: 4 }],
        units: [
          ...line(Fyrdman, 2, 9),
          ...line(Huscarl, 7, 7, 10, 13, 16),
          ...line(Fyrdman, 7, 6, 8, 9, 11, 12, 14, 15),
          ...line(Fyrdman, 6, 10, 13, 16),
          ...line(Huscarl, 6, 8, 14),
          { type: EarlEdwin, at: at(8, 6) },
          { type: EarlMorcar, at: at(14, 6) },
        ],
      },
      {
        civilization: HardradasNorway,
        leaders: [HaraldSigurdsson],
        choosable: false,
        start: at(8, 15),
        government: Monarchy,
        units: [...line(NorseWarrior, 11, 8, 10, 12, 13, 14, 15)],
      },
    ],
    relations: [{ between: [HaroldsEngland, HardradasNorway], treaty: 'war' }],
    arrivals: [
      {
        id: 'hardrada',
        civilization: HardradasNorway,
        turn: 5,
        units: [
          { type: KingHardrada, at: at(8, 15) },
          ...line(NorseWarrior, 15, 7, 8, 9, 10, 11, 12),
        ],
      },
      {
        id: 'round-the-marsh',
        civilization: HardradasNorway,
        turn: 8,
        units: [
          { type: EarlTostig, at: at(21, 15) },
          ...line(NorseWarrior, 15, 20, 21, 22, 23),
        ],
      },
    ],
    tileImprovements: roadThrough([9, 3], [10, 5], [10, 17]).map(
      (position) => ({ position, improvements: [Road] })
    ),
  },
  crossings: [],
  shallows: boxOf(6, 8, 16, 8),
  objectives: story(
    'fulford',
    { type: 'any-of', conditions: [fallen(EarlEdwin), fallen(EarlMorcar)] },
    [
      {
        id: 'make-them-pay',
        condition: { type: 'counted', count: NORSE_TO_FALL },
      },
      {
        id: 'back-to-york',
        requires: ['make-them-pay'],
        condition: {
          type: 'all-of',
          conditions: [EarlEdwin, EarlMorcar].map((earl) => ({
            type: 'units-in-area',
            area: YORK_AREA,
            unit: earl.name,
          })),
        },
        wins: true,
      },
    ]
  ),
  order: (unit, field) => {
    const tile = unit.tile();

    // Those who come by the east go round the marsh before they turn on the English.
    if (tile.x() >= 20 && tile.y() > 5) {
      return { type: 'advance', to: field.tile(at(21, 5)), odds: 0.4 };
    }

    const foe = field.nearest(field.foes());

    if (
      foe === null ||
      // The first of them wait for the rest of the line, unless the English come to them.
      (field.turn() < 3 && apart(tile, foe.tile()) > 2)
    ) {
      return { type: 'hold', odds: 0.5 };
    }

    return {
      type: 'advance',
      to: foe.tile(),
      odds: unit instanceof KingHardrada ? 0.5 : 0.3,
    };
  },
  landmarks: [
    landmark('fulford', 'ouse', 'river', [
      ...tilesOf(terrain, 'r', [0, 0, 7, 7]),
      ...tilesOf(terrain, 'r', [0, 9, 7, 17]),
    ]),
    landmark('fulford', 'beck', 'river', boxOf(6, 8, 16, 8)),
    landmark('fulford', 'fordland', 'marsh', tilesOf(terrain, 's')),
  ],
};

export default fulford;
