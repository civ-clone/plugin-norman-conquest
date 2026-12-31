import type { LandmarkLook } from '@civ-clone/ui-models-builtin/landmarks';
import type { UnitLook } from '@civ-clone/ui-models-builtin/units';

/**
 * What each of the campaign's units is drawn as on the 3D map from the built-in figures' parts, where no model set has
 *  a model of its own for it: soldiers as squads, and each of the great as one figure alone, which is how to find them
 *  in a line.
 */
export const unitLooks: { [unit: string]: UnitLook } = {
  Huscarl: { shape: 'foot', era: 'medieval', gear: 'sword', squad: 3 },
  Fyrdman: { shape: 'foot', era: 'ancient', gear: 'spear', squad: 3 },
  NormanKnight: { shape: 'mounted', era: 'medieval', gear: 'lance', squad: 2 },
  NormanFoot: { shape: 'foot', era: 'medieval', gear: 'spear', squad: 3 },
  NormanArcher: { shape: 'foot', era: 'medieval', gear: 'bow', squad: 3 },
  NormanShip: { shape: 'ship', era: 'ancient', hull: 'sail', squad: 1 },
  NorseWarrior: { shape: 'foot', era: 'ancient', gear: 'sword', squad: 3 },
  BridgeAxeman: { shape: 'foot', era: 'ancient', gear: 'club', squad: 1 },
  KingHarold: { shape: 'foot', era: 'medieval', gear: 'sword', squad: 1 },
  DukeWilliam: { shape: 'mounted', era: 'medieval', gear: 'club', squad: 1 },
  KingHardrada: { shape: 'foot', era: 'medieval', gear: 'sword', squad: 1 },
  EarlTostig: { shape: 'foot', era: 'medieval', gear: 'sword', squad: 1 },
  EarlEdwin: { shape: 'foot', era: 'medieval', gear: 'sword', squad: 1 },
  EarlMorcar: { shape: 'foot', era: 'medieval', gear: 'sword', squad: 1 },
};

/** What a castle is drawn as among a town's houses, where no model set has one of its own. */
export const landmarkLooks: { [improvement: string]: LandmarkLook } = {
  NormanCastle: { like: 'Barracks', scale: 1.2 },
};
