import {
  EdgarTheAetheling,
  HaraldSigurdsson,
  HaroldGodwinson,
  MorcarOfNorthumbria,
  WilliamOfNormandy,
} from './Leaders';
import {
  HardradasNorway,
  HaroldsEngland,
  WilliamsNormandy,
} from './Civilizations';
import Aggressive from '@civ-clone/base-leader-trait-aggression/Aggression/Aggressive';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Militaristic from '@civ-clone/base-leader-trait-militarism/Militarism/Militaristic';

/** What a side is registered with. */
export type Side = {
  civilization: typeof Civilization;
  leaders: (typeof Leader)[];
  attributes: { people: string; nation: string; colors: [string, string] };
  /** The first is its capital. */
  cityNames: string[];
};

/** The traits a computer player plays every one of them by: nobody in 1066 had come to talk. */
export const TRAITS = [Aggressive, Militaristic];

export const roster: Side[] = [
  {
    civilization: HaroldsEngland,
    leaders: [HaroldGodwinson, MorcarOfNorthumbria, EdgarTheAetheling],
    attributes: {
      people: 'English',
      nation: 'England',
      colors: ['#E0A800', '#202020'],
    },
    cityNames: ['London', 'Winchester', 'York', 'Lincoln', 'Oxford'],
  },
  {
    civilization: WilliamsNormandy,
    leaders: [WilliamOfNormandy],
    attributes: {
      people: 'Normans',
      nation: 'Normandy',
      colors: ['#B3261E', '#F2F2F2'],
    },
    cityNames: ['Rouen', 'Caen', 'Bayeux', 'Falaise', 'Fécamp'],
  },
  {
    civilization: HardradasNorway,
    leaders: [HaraldSigurdsson],
    attributes: {
      people: 'Norse',
      nation: 'Norway',
      colors: ['#2B4C9B', '#F2F2F2'],
    },
    cityNames: ['Nidaros', 'Oslo', 'Bergen', 'Borg', 'Tønsberg'],
  },
];

export default roster;
