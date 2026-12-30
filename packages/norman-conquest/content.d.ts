import { KingHarold } from './Units';
import { CombatOptions, FeintOptions } from '@civ-clone/base-battle';
import Chapter from './Chapter';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import Game from '@civ-clone/core-game/Game';
import Unit from '@civ-clone/core-unit/Unit';
/** Begins the id of every rule of the campaign's that isn't one chapter's. */
export declare const ID = 'norman-conquest';
/** Each unit: attack, defence, moves, and what it can take before it falls. */
export declare const UNITS: [typeof Unit, number, number, number, number][];
/** What each thing a city can make costs it, in shields. */
export declare const COSTS: [typeof Unit | typeof CityImprovement, number][];
/** How many a ship of the fleet carries. */
export declare const SHIP_CAPACITY = 3;
/** What a castle multiplies the defence of whoever holds its town by. */
export declare const CASTLE_DEFENCE = 2;
/** What the level multiplies the strength of the computer's soldiers by, the easiest first: the third is as it was. */
export declare const LEVELS: number[];
/** Those who stood in the English line, and those who led. */
export declare const SHIELD_WALL = 'ShieldWall';
export declare const LEADERS: (typeof KingHarold)[];
/**
 * How the campaign's battles are fought. Both the English and the Norse fought on foot behind a wall of shields. A
 *  horse won't charge home on a wall of spears held by men who stand, archers strike from where they can hardly be
 *  struck, and arrows dropping from above are what a wall is least shelter from. A spear thrust up between the planks
 *  is how the man on the bridge is said to have died.
 */
export declare const COMBAT: CombatOptions;
/** Who can draw the English out of their line by riding away from it, and who holds them to it. */
export declare const FEINT: FeintOptions;
/** The soldiers of 1066 in place of everything of Civilization's, and how they fight. */
export declare const registerContent: (
  game: Game,
  { builds, hitPoints }: Chapter
) => void;
export default registerContent;
