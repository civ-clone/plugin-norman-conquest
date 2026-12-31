import { Area } from '../Field';
import Chapter from '../Chapter';
export declare const BRIDGE: import('@civ-clone/core-scenario').Position;
/** The far bank of the Derwent: each row of the map, east of the river, which bends. */
export declare const FAR_BANK: Area[];
/** The turn Eystein Orri's men reach the field from the ships, and how many of the Norse may be let go home. */
export declare const ORRE_COMES = 13,
  NORSE_TO_SPARE = 3;
/**
 * Stamford Bridge, 25 September 1066. Harold came through York and on the Norse before they knew he was in the north:
 *  some on the near bank of the Derwent, the rest beyond it, many with their mail left at the ships. The man who held
 *  the bridge is in one late addition to the Anglo-Saxon Chronicle and in later writers. Hardrada and Tostig both
 *  fell, and then Eystein Orri came up from the ships with the men left there. Few ships were needed to take home who
 *  was left.
 */
export declare const stamfordBridge: Chapter;
export default stamfordBridge;
