import Aggressive from '@civ-clone/base-leader-trait-aggression/Aggression/Aggressive';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
/** What a side is registered with. */
export type Side = {
    civilization: typeof Civilization;
    leaders: (typeof Leader)[];
    attributes: {
        people: string;
        nation: string;
        colors: [string, string];
    };
    /** The first is its capital. */
    cityNames: string[];
};
/** The traits a computer player plays every one of them by: nobody in 1066 had come to talk. */
export declare const TRAITS: (typeof Aggressive)[];
export declare const roster: Side[];
export default roster;
