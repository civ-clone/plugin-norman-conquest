import {
  ObjectiveCondition,
  ObjectiveDefinition,
} from '@civ-clone/core-objective';
import { Area } from './Field';
import Chapter from './Chapter';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';
/** Why a chapter ends when what it asks has been done, and when it can't be any more. */
export declare const WON_REASON = 'norman-conquest-won',
  LOST_REASON = 'norman-conquest-lost';
/** The condition types of the campaign's own. */
export declare const HOLDS_PLACE = 'norman-conquest:holds-place',
  FEW_IN_AREA = 'norman-conquest:few-in-area',
  CASTLE_AT = 'norman-conquest:castle-at',
  ASHORE = 'norman-conquest:ashore';
/** The city on this tile is the player's. */
export declare const holds: (x: number, y: number) => ObjectiveCondition;
/** There is a castle in the player's city on this tile, and not only in another of theirs. */
export declare const castleAt: (x: number, y: number) => ObjectiveCondition;
/** So many of the player's units are on dry land in one of these areas: nobody aboard a ship, and no ship. */
export declare const ashore: (
  areas: Area[],
  count: number
) => ObjectiveCondition;
/** One of `civilization` (the player's own if not given) is dead, or none was ever there. */
export declare const fallen: (
  unit: typeof Unit,
  civilization?: typeof Civilization
) => ObjectiveCondition;
/** A chapter's steps: each fails, and ends the chapter lost, when `lost` is met while it is in hand. */
export declare const story: (
  id: string,
  lost: ObjectiveCondition,
  steps: {
    id: string;
    condition: ObjectiveCondition;
    requires?: string[];
    /** Whether doing it wins the chapter. */
    wins?: boolean;
  }[]
) => ObjectiveDefinition[];
/** The ids of the rules that keep a chapter's objectives. */
export declare const objectiveRuleIds: (id: string) => {
  assign: string;
  captured: string;
  defeated: string;
  destroyed: string;
  moved: string;
};
/** Every one of the player's objectives that counts something is counted towards. */
export declare const count: (player: Player, ids: string[]) => void;
/**
 * A chapter's objectives, into `game`: defined as it loads, assigned to the person who plays it, and looked at as soon
 *  as a unit moves or is lost, or a city changes hands. A step with a `counted` condition counts the enemies the player
 *  has beaten, unless its id is in `countedElsewhere`.
 */
export declare const registerObjectivesOf: (
  game: Game,
  { id, scenario, objectives }: Chapter,
  countedElsewhere?: string[]
) => void;
export default registerObjectivesOf;
