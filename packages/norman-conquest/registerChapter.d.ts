import Chapter from './Chapter';
import Game from '@civ-clone/core-game/Game';
/**
 * The rules of Civilization's that every chapter switches off, by id. `disableById` throws for an id that isn't
 *  registered, so a rule renamed in Civilization's packages stops the plugin loading, and isn't left running.
 */
export declare const SWITCHED_OFF: string[];
/** The ids of the rules a chapter adds, besides those of its scenario, its objectives and its battles. */
export declare const chapterRuleIds: (id: string) => {
    noTalks: string;
    opening: string;
    rivers: string;
};
/**
 * Opens `chapter` in `game`: everything of Civilization's that has no place in 1066 taken out, its sides, soldiers and
 *  ground put in, and what is asked and how the other side fights. Civilization's rules must be loaded first. A game
 *  has one chapter.
 */
export declare const registerChapter: (chapter: Chapter, game: Game) => void;
export default registerChapter;
