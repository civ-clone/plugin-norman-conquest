import Chapter from '../Chapter';
import Game from '@civ-clone/core-game/Game';
export declare const HASTINGS: import('@civ-clone/core-scenario').Position,
  ROMNEY: import('@civ-clone/core-scenario').Position,
  DOVER: import('@civ-clone/core-scenario').Position,
  CANTERBURY: import('@civ-clone/core-scenario').Position,
  WINCHESTER: import('@civ-clone/core-scenario').Position,
  WALLINGFORD: import('@civ-clone/core-scenario').Position,
  BERKHAMSTED: import('@civ-clone/core-scenario').Position,
  LONDON: import('@civ-clone/core-scenario').Position,
  LONDON_BRIDGE: import('@civ-clone/core-scenario').Position;
/** What counts as being at Berkhamsted, which is no town to take: wide enough for its name to be read on the map. */
export declare const BERKHAMSTED_AREA: {
  x: number;
  y: number;
  width: number;
  height: number;
};
export declare const SUBMISSION_RULE =
  'norman-conquest-crown:objective/submission';
/** The towns of England that hold out give up, and those in arms go home. */
export declare const submit: (game: Game) => void;
/**
 * From Hastings to the crown. Nobody came to William to submit, so he went the long way to London: Romney, Dover and
 *  Canterbury, a brush with the Londoners at their bridge and Southwark burned, then west and over the Thames at
 *  Wallingford, and round to Berkhamsted, where those who had chosen Edgar came out to him. Winchester gave up while
 *  he was in Kent. He was crowned at Westminster on Christmas Day.
 */
export declare const crown: Chapter;
export default crown;
