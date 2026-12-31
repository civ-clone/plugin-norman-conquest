import Chapter from '../Chapter';
import { Position } from '@civ-clone/core-scenario';
/** Half an hour a turn from nine in the morning: the sun set at about five, and it was dark by the eighteenth. */
export declare const DUSK = 18;
/** The ridge the English stood on, and what of it is lost when hardly anyone is left there. */
export declare const RIDGE: Position[],
  RIDGE_AREA: {
    x: number;
    y: number;
    width: number;
    height: number;
  },
  RIDGE_LOST = 3;
/** Where the Bretons stood, on the Norman left. */
export declare const LEFT_WING: {
  x: number;
  y: number;
  width: number;
  height: number;
};
/**
 * Hastings, 14 October 1066, from the ridge. The English fought on foot, shield to shield, along the top of the hill,
 *  with the household men in front and about Harold, and held it until late in the day. That Harold lives to see the
 *  dark is what didn't happen. The Normans come on as they are told of: archers, then foot, then horse, and the horse
 *  ride off and turn again.
 */
export declare const senlac: Chapter;
/**
 * The same day, from below. William's first attack failed, and the Bretons on his left fled, and it was said that he
 *  was dead until he showed them his face. Twice after that his horse rode off as if beaten and turned on those who
 *  came after them, by William of Poitiers' account. Late in the day Harold was killed, by an arrow or by knights or
 *  by both.
 */
export declare const hastings: Chapter;
