import {
  DukeWilliam,
  Fyrdman,
  Huscarl,
  NormanArcher,
  NormanFoot,
  NormanKnight,
  NormanShip,
} from '../Units';
import { HaroldGodwinson, WilliamOfNormandy } from '../Leaders';
import { HaroldsEngland, WilliamsNormandy } from '../Civilizations';
import { at, boxOf, landmark, line, mapOf } from './ground';
import { daysPerTurn, yearOfDate } from '@civ-clone/core-scenario';
import {
  LOST_REASON,
  ashore,
  castleAt,
  fallen,
  holds,
  story,
} from '../objectives';
import Chapter from '../Chapter';
import { Monarchy } from '@civ-clone/civ1-government/Governments';
import { NormanCastle } from '../CityImprovements';
import Unit from '@civ-clone/core-unit/Unit';
import { channel as terrain } from '../maps';

/** Turns are days, the first 27 September, when the wind went round: Harold is at hand on 13 October. */
export const HAROLD_COMES = 17;

export const HASTINGS = at(13, 6),
  PEVENSEY = at(8, 6);

/**
 * The crossing. William's fleet lay at Saint-Valery on the Somme while the wind stayed in the west, sailed on 27
 *  September as soon as it turned, and came ashore at Pevensey on the 28th with nobody there to stop it. He moved to
 *  Hastings, built a castle and lived off the country, which was Harold's own, until Harold came. That anybody marched
 *  on him before then is the game's, Harold's first riders among them: no source tells of more than raiding, and Harold
 *  was still in London on the 9th, when they come. It opens on the day of the south wind: ships held in port for a turn
 *  or two, with nothing to say why, only look broken.
 */
export const crossing: Chapter = {
  id: 'crossing',
  person: WilliamsNormandy,
  open: true,
  scenario: {
    id: 'norman-conquest-crossing',
    map: mapOf('crossing', terrain),
    calendar: {
      firstYear: yearOfDate({ year: 1066, month: 9, day: 27 }),
      yearsPerTurn: daysPerTurn(1, 1066),
      lastYear: yearOfDate({ year: 1066, month: 10, day: 20 }),
      lastYearReason: LOST_REASON,
    },
    seats: [
      {
        civilization: WilliamsNormandy,
        leaders: [WilliamOfNormandy],
        choosable: true,
        start: at(16, 16),
        government: Monarchy,
        gold: 120,
        cities: [
          { name: 'Saint-Valery', at: at(18, 16), capital: true, size: 3 },
        ],
        units: [
          ...line(NormanShip as unknown as typeof Unit, 15, 13, 14, 15, 16, 17),
          { type: DukeWilliam, at: at(16, 16) },
          ...line(NormanKnight, 16, 15, 16, 17),
          ...line(NormanKnight, 17, 15),
          ...line(NormanFoot, 17, 14, 16, 17),
          ...line(NormanFoot, 16, 18),
          ...line(NormanArcher, 16, 17, 17),
          ...line(NormanArcher, 17, 13, 18),
        ],
      },
      {
        civilization: HaroldsEngland,
        leaders: [HaroldGodwinson],
        choosable: false,
        start: at(27, 4),
        government: Monarchy,
        gold: 0,
        cities: [
          { name: 'Dover', at: at(27, 4), capital: true, size: 3 },
          { name: 'Pevensey', at: PEVENSEY, size: 2 },
          { name: 'Hastings', at: HASTINGS, size: 3 },
          { name: 'Romney', at: at(21, 4), size: 2 },
        ],
        units: [
          ...line(Huscarl, 4, 27, 27),
          ...line(Fyrdman, 4, 27, 21, 21),
          ...line(Fyrdman, 6, HASTINGS.x),
        ],
      },
    ],
    relations: [{ between: [WilliamsNormandy, HaroldsEngland], treaty: 'war' }],
    arrivals: [
      {
        id: 'men-of-sussex',
        civilization: HaroldsEngland,
        turn: 6,
        units: [...line(Fyrdman, 2, 9, 11, 13), ...line(Huscarl, 2, 10)],
      },
      {
        id: 'men-of-kent',
        civilization: HaroldsEngland,
        turn: 10,
        units: [...line(Fyrdman, 2, 17, 19), ...line(Huscarl, 2, 18)],
      },
      {
        id: 'harolds-riders',
        civilization: HaroldsEngland,
        turn: 13,
        units: [
          ...line(Huscarl, 2, 12, 13, 14),
          ...line(Fyrdman, 2, 11, 13, 15),
        ],
      },
    ],
  },
  builds: [
    [WilliamsNormandy, [NormanFoot, NormanArcher, NormanKnight, NormanCastle]],
  ],
  objectives: story('crossing', fallen(DukeWilliam), [
    {
      id: 'cross',
      condition: ashore([{ x: 2, y: 2, width: 16, height: 5 }], 5),
    },
    {
      id: 'pevensey',
      requires: ['cross'],
      condition: holds(PEVENSEY.x, PEVENSEY.y),
    },
    {
      id: 'castle',
      requires: ['cross'],
      condition: {
        type: 'all-of',
        conditions: [
          holds(HASTINGS.x, HASTINGS.y),
          castleAt(HASTINGS.x, HASTINGS.y),
        ],
      },
    },
    {
      id: 'until-harold-comes',
      requires: ['pevensey', 'castle'],
      condition: {
        type: 'all-of',
        conditions: [
          { type: 'turn-reached', turn: HAROLD_COMES },
          holds(HASTINGS.x, HASTINGS.y),
        ],
      },
      wins: true,
    },
  ]),
  order: (unit, field) => {
    const foe = field.nearest(field.foes()),
      town = [at(27, 4), at(21, 4), PEVENSEY, HASTINGS].some(
        ({ x, y }) => unit.tile().x() === x && unit.tile().y() === y
      );

    // A town's own men stay in it, and nobody wades the Channel to look for William.
    return foe === null || town || foe.tile().y() > 9
      ? { type: 'hold', odds: 0.6, dig: town }
      : { type: 'advance', to: foe.tile(), odds: 0.35 };
  },
  landmarks: [
    landmark('crossing', 'channel', 'sea', boxOf(3, 9, 24, 12)),
    landmark('crossing', 'weald', 'forest', boxOf(5, 0, 20, 1)),
    landmark('crossing', 'romney-marsh', 'marsh', boxOf(19, 5, 21, 5)),
  ],
};

export default crossing;
