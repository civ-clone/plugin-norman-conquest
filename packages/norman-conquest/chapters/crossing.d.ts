import Chapter from '../Chapter';
/** Turns are days, the first 25 September: the wind goes round on the 27th, and Harold is at hand on 13 October. */
export declare const WIND_TURNS = 3,
  HAROLD_COMES = 19;
export declare const HASTINGS: import('@civ-clone/core-scenario').Position,
  PEVENSEY: import('@civ-clone/core-scenario').Position;
export declare const WIND_RULE = 'norman-conquest-crossing:unit/can-enter/wind';
/**
 * The crossing. William's fleet lay at Saint-Valery on the Somme while the wind stayed in the west, sailed on 27
 *  September as soon as it turned, and came ashore at Pevensey on the 28th with nobody there to stop it. He moved to
 *  Hastings, built a castle and lived off the country, which was Harold's own, until Harold came. That anybody marched
 *  on him before then is the game's, Harold's first riders among them: no source tells of more than raiding, and Harold
 *  was still in London on the 9th, when they come.
 */
export declare const crossing: Chapter;
export default crossing;
