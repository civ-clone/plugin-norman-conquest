import {
  BridgeAxeman,
  EarlTostig,
  Fyrdman,
  Huscarl,
  KingHardrada,
  KingHarold,
  NorseWarrior,
} from '../Units';
import { HardradasNorway, HaroldsEngland } from '../Civilizations';
import { HaraldSigurdsson, HaroldGodwinson } from '../Leaders';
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
import { LOST_REASON, ashore, fallen, story } from '../objectives';
import { Area } from '../Field';
import Chapter from '../Chapter';
import { Monarchy } from '@civ-clone/civ1-government/Governments';
import { Road } from '@civ-clone/civ1-world/TileImprovements';
import { stamfordBridge as terrain } from '../maps';

export const BRIDGE = at(12, 8);

/** The far bank of the Derwent: each row of the map, east of the river, which bends. */
export const FAR_BANK: Area[] = terrain
  .trim()
  .split('\n')
  .map((row, y) => {
    const x = row.lastIndexOf('r') + 1;

    return { x, y, width: row.length - x, height: 1 };
  });

/** The turn Eystein Orri's men reach the field from the ships, and how many of the Norse may be let go home. */
export const ORRE_COMES = 13,
  NORSE_TO_SPARE = 3;

/**
 * Stamford Bridge, 25 September 1066. Harold came through York and on the Norse before they knew he was in the north:
 *  some on the near bank of the Derwent, the rest beyond it, many with their mail left at the ships. The man who held
 *  the bridge is in one late addition to the Anglo-Saxon Chronicle and in later writers. Hardrada and Tostig both
 *  fell, and then Eystein Orri came up from the ships with the men left there. Few ships were needed to take home who
 *  was left.
 */
export const stamfordBridge: Chapter = {
  id: 'stamford-bridge',
  person: HaroldsEngland,
  open: true,
  scenario: {
    id: 'norman-conquest-stamford-bridge',
    map: mapOf('stamford-bridge', terrain),
    calendar: {
      firstYear: yearOfDate({ year: 1066, month: 9, day: 25, hour: 9 }),
      yearsPerTurn: daysPerTurn(1 / 48, 1066),
      lastYear: yearOfDate({ year: 1066, month: 9, day: 25, hour: 21 }),
      lastYearReason: LOST_REASON,
    },
    seats: [
      {
        civilization: HaroldsEngland,
        leaders: [HaroldGodwinson],
        choosable: true,
        start: at(2, 8),
        government: Monarchy,
        gold: 0,
        units: [
          ...line(Huscarl, 6, 5),
          ...line(Fyrdman, 6, 3, 4),
          ...line(Huscarl, 7, 3, 4, 5),
          { type: KingHarold, at: at(4, 8) },
          ...line(Huscarl, 8, 5, 3, 2),
          ...line(Huscarl, 9, 4, 5),
          ...line(Fyrdman, 9, 3, 2),
          ...line(Fyrdman, 10, 3, 4, 5, 2),
          ...line(Huscarl, 10, 6),
          ...line(Fyrdman, 8, 1),
          ...line(Fyrdman, 7, 1, 2),
        ],
      },
      {
        civilization: HardradasNorway,
        leaders: [HaraldSigurdsson],
        choosable: false,
        start: at(20, 8),
        government: Monarchy,
        units: [
          ...line(NorseWarrior, 7, 9),
          ...line(NorseWarrior, 9, 9, 10),
          { type: BridgeAxeman, at: BRIDGE },
          ...line(NorseWarrior, 7, 18, 19, 20),
          ...line(NorseWarrior, 8, 18, 20),
          { type: KingHardrada, at: at(19, 8) },
          ...line(NorseWarrior, 9, 18, 19, 20),
          { type: EarlTostig, at: at(19, 9) },
        ],
      },
    ],
    relations: [{ between: [HaroldsEngland, HardradasNorway], treaty: 'war' }],
    arrivals: [
      {
        id: 'orre',
        civilization: HardradasNorway,
        turn: ORRE_COMES,
        units: line(NorseWarrior, 16, 15, 16, 17, 18, 19),
      },
    ],
    tileImprovements: roadThrough([0, 9], [3, 8], [25, 8]).map((position) => ({
      position,
      improvements: [Road],
    })),
  },
  crossings: [BRIDGE],
  // Many had left their mail at the ships, as it was warm.
  hitPoints: [
    [NorseWarrior, 16],
    [BridgeAxeman, 24],
  ],
  objectives: story('stamford-bridge', fallen(KingHarold), [
    {
      id: 'take-the-bridge',
      condition: ashore(FAR_BANK, 3),
    },
    {
      id: 'hardrada',
      requires: ['take-the-bridge'],
      condition: fallen(KingHardrada, HardradasNorway),
    },
    {
      id: 'tostig',
      requires: ['take-the-bridge'],
      condition: fallen(EarlTostig, HardradasNorway),
    },
    {
      id: 'orres-storm',
      requires: ['hardrada', 'tostig'],
      condition: {
        type: 'all-of',
        conditions: [
          { type: 'turn-reached', turn: ORRE_COMES + 1 },
          {
            type: 'units-left',
            civilization: HardradasNorway.name,
            count: NORSE_TO_SPARE,
          },
        ],
      },
      wins: true,
    },
  ]),
  order: (unit, field) => {
    const tile = unit.tile();

    if (unit instanceof BridgeAxeman) {
      return { type: 'hold', odds: 0.5 };
    }

    const foe = field.nearest(field.foes());

    if (foe === null) {
      return { type: 'hold', odds: 0.5 };
    }

    // Those caught on the near bank make for the bridge.
    if (tile.x() < BRIDGE.x) {
      return { type: 'withdraw', to: field.tile(at(BRIDGE.x + 2, BRIDGE.y)) };
    }

    const come =
      apart(tile, foe.tile()) <= 3 ||
      tile.y() >= 14 ||
      field.turn() > ORRE_COMES;

    return come && foe.tile().x() >= BRIDGE.x
      ? {
          type: 'advance',
          to: foe.tile(),
          odds: unit instanceof KingHardrada ? 0.45 : 0.35,
        }
      : { type: 'hold', odds: 0.45 };
  },
  landmarks: [
    landmark('stamford-bridge', 'derwent', 'river', tilesOf(terrain, 'r')),
    landmark('stamford-bridge', 'battle-flats', 'plain', boxOf(15, 5, 23, 12)),
  ],
};

export default stamfordBridge;
