import {
  DukeWilliam,
  Fyrdman,
  Huscarl,
  KingHarold,
  NormanArcher,
  NormanFoot,
  NormanKnight,
} from '../Units';
import { HaroldGodwinson, WilliamOfNormandy } from '../Leaders';
import { HaroldsEngland, WilliamsNormandy } from '../Civilizations';
import { Scenario, daysPerTurn, yearOfDate } from '@civ-clone/core-scenario';
import { at, landmark, line, mapOf, roadThrough, tilesOf } from './ground';
import { LOST_REASON, fallen, story } from '../objectives';
import Chapter from '../Chapter';
import { FEW_IN_AREA } from '../objectives';
import { Monarchy } from '@civ-clone/civ1-government/Governments';
import { Position } from '@civ-clone/core-scenario';
import { Road } from '@civ-clone/civ1-world/TileImprovements';
import { senlac as terrain } from '../maps';

// The battle has two chapters on one field: Harold's, who has only to be there when it is dark, and William's, who has
//  until then.

/** Half an hour a turn from nine in the morning: the sun set at about five, and it was dark by the eighteenth. */
export const DUSK = 18;

/** The ridge the English stood on, and what of it is lost when hardly anyone is left there. */
export const RIDGE: Position[] = tilesOf(terrain, 'h', [0, 0, 25, 8]),
  RIDGE_AREA = { x: 5, y: 4, width: 16, height: 5 },
  RIDGE_LOST = 3;

/** Where the Bretons stood, on the Norman left. */
export const LEFT_WING = { x: 5, y: 9, width: 6, height: 5 };

/** Horses were killed under them, and they found others: the last of them come on late in the day. */
const FRESH_HORSES = {
  id: 'fresh-horses',
  civilization: WilliamsNormandy,
  turn: 11,
  units: [
    ...line(NormanKnight, 14, 8, 10, 14, 16),
    ...line(NormanFoot, 14, 9, 13, 15),
  ],
};

const field = (chapter: 'senlac' | 'hastings', english: boolean): Scenario => ({
  id: `norman-conquest-${chapter}`,
  map: mapOf(chapter, terrain),
  calendar: {
    firstYear: yearOfDate({ year: 1066, month: 10, day: 14, hour: 9 }),
    yearsPerTurn: daysPerTurn(1 / 48, 1066),
    // The last turn anybody fights in. Harold's chapter is won as the next one starts, in the dark.
    lastYear: yearOfDate({
      year: 1066,
      month: 10,
      day: 14,
      hour: english ? 18 : 17,
    }),
    lastYearReason: LOST_REASON,
  },
  seats: [
    {
      civilization: HaroldsEngland,
      leaders: [HaroldGodwinson],
      choosable: english,
      start: at(12, 5),
      government: Monarchy,
      gold: 0,
      units: [
        ...line(Fyrdman, 7, 6, 7, 9, 10, 12, 14, 15, 17, 18),
        ...line(Huscarl, 7, 8, 11, 13, 16, 19),
        ...line(Fyrdman, 6, 8, 10, 14, 16),
        ...line(Huscarl, 6, 11, 13),
        { type: KingHarold, at: at(12, 6) },
      ],
    },
    {
      civilization: WilliamsNormandy,
      leaders: [WilliamOfNormandy],
      choosable: !english,
      start: at(12, 15),
      government: Monarchy,
      gold: 0,
      units: [
        ...line(NormanArcher, 11, 7, 10, 12, 14, 17),
        ...line(NormanFoot, 12, 6, 8, 10, 12, 14, 16, 18),
        ...line(NormanKnight, 14, 6, 7, 9, 11, 13, 15, 17, 18),
        { type: DukeWilliam, at: at(12, 14) },
      ],
    },
  ],
  relations: [{ between: [HaroldsEngland, WilliamsNormandy], treaty: 'war' }],
  tileImprovements: roadThrough([12, 0], [12, 12], [13, 19]).map(
    (position) => ({ position, improvements: [Road] })
  ),
});

const landmarks = (chapter: string) => [
  landmark(chapter, 'ridge', 'hill', RIDGE),
  landmark(chapter, 'weald', 'forest', tilesOf(terrain, 'f', [0, 0, 25, 3])),
  landmark(
    chapter,
    'telham-hill',
    'hill',
    tilesOf(terrain, 'h', [0, 15, 25, 19])
  ),
];

/**
 * Hastings, 14 October 1066, from the ridge. The English fought on foot, shield to shield, along the top of the hill,
 *  with the household men in front and about Harold, and held it until late in the day. That Harold lives to see the
 *  dark is what didn't happen. The Normans come on as they are told of: archers, then foot, then horse, and the horse
 *  ride off and turn again.
 */
export const senlac: Chapter = {
  id: 'senlac',
  person: HaroldsEngland,
  open: true,
  scenario: {
    ...field('senlac', true),
    arrivals: [
      {
        id: 'still-coming-in',
        civilization: HaroldsEngland,
        turn: 4,
        units: [...line(Fyrdman, 1, 11, 12, 13), ...line(Huscarl, 2, 11, 12)],
      },
      {
        id: 'the-last-of-the-shires',
        civilization: HaroldsEngland,
        turn: 9,
        units: [
          ...line(Fyrdman, 1, 10, 11, 12, 13, 14),
          ...line(Huscarl, 2, 12),
        ],
      },
      { ...FRESH_HORSES, turn: 14 },
    ],
  },
  objectives: story(
    'senlac',
    {
      type: 'any-of',
      conditions: [
        fallen(KingHarold),
        { type: FEW_IN_AREA, area: RIDGE_AREA, count: RIDGE_LOST },
      ],
    },
    [
      { id: 'the-morning', condition: { type: 'turn-reached', turn: 7 } },
      {
        id: 'the-afternoon',
        requires: ['the-morning'],
        condition: { type: 'turn-reached', turn: 13 },
      },
      {
        id: 'until-dark',
        requires: ['the-afternoon'],
        condition: { type: 'turn-reached', turn: DUSK },
        wins: true,
      },
    ]
  ),
  order: (unit, field) => {
    const turn = field.turn(),
      foe = field.nearest(field.foes());

    if (foe === null) {
      return { type: 'hold', odds: 0.5 };
    }

    const charge = (odds: number) =>
      ({ type: 'advance', to: foe.tile(), odds } as const);

    if (unit instanceof DukeWilliam) {
      return turn < 13
        ? { type: 'advance', to: field.tile(at(12, 11)), odds: 0.7 }
        : charge(0.6);
    }

    if (unit instanceof NormanArcher) {
      return charge(0.1);
    }

    if (unit instanceof NormanFoot) {
      return turn < 2 ? { type: 'hold', odds: 0.5 } : charge(0.3);
    }

    // The horse: two turns at the wall, one riding away from it, one drawn up again. At the last, all in together.
    if (turn < 4) {
      return { type: 'hold', odds: 0.5 };
    }

    const phase = (turn - 4) % 4;

    if (turn >= 14 || phase < 2) {
      return charge(turn >= 14 ? 0.25 : 0.35);
    }

    return phase === 2
      ? { type: 'withdraw', to: field.tile(at(unit.tile().x(), 11)) }
      : { type: 'hold', odds: 0.4 };
  },
  landmarks: landmarks('senlac'),
};

/**
 * The same day, from below. William's first attack failed, and the Bretons on his left fled, and it was said that he
 *  was dead until he showed them his face. Twice after that his horse rode off as if beaten and turned on those who
 *  came after them, by William of Poitiers' account. Late in the day Harold was killed, by an arrow or by knights or
 *  by both.
 */
export const hastings: Chapter = {
  id: 'hastings',
  person: WilliamsNormandy,
  open: true,
  scenario: { ...field('hastings', false), arrivals: [FRESH_HORSES] },
  objectives: story('hastings', fallen(DukeWilliam), [
    {
      id: 'kill-harold',
      condition: fallen(KingHarold, HaroldsEngland),
      wins: true,
    },
    { id: 'first-attack', condition: { type: 'counted', count: 2 } },
    {
      id: 'lift-the-helm',
      requires: ['first-attack'],
      condition: {
        type: 'units-in-area',
        area: LEFT_WING,
        unit: DukeWilliam.name,
      },
    },
    {
      // Counted by the engine's own word that a man has broken ranks, in registerChapter: the id's ending says so.
      id: 'draw-them-down',
      requires: ['lift-the-helm'],
      condition: { type: 'counted', count: 2 },
    },
  ]),
  order: (unit, field) => {
    const place = field.place(RIDGE);

    if (place === null || place === unit.tile()) {
      return {
        type: 'hold',
        odds: unit instanceof KingHarold ? 0.97 : 0.85,
      };
    }

    // Whoever is off the ridge goes back to it.
    return { type: 'advance', to: place, odds: 0.5 };
  },
  landmarks: landmarks('hastings'),
};
