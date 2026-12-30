import { LandmarkDefinition } from '@civ-clone/core-landmark';
import { ObjectiveDefinition } from '@civ-clone/core-objective';
import { Position, Scenario } from '@civ-clone/core-scenario';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Field from './Field';
import Game from '@civ-clone/core-game/Game';
import { Order } from '@civ-clone/base-battle';
import Rule from '@civ-clone/core-rule/Rule';
import Unit from '@civ-clone/core-unit/Unit';
/** One chapter of the campaign: a scenario, what is asked of whoever plays it, and how the other side fights. */
export type Chapter = {
    /** The chapter's id in the campaign (`fulford`). */
    id: string;
    /** Its scenario, whose id is `norman-conquest-<id>`. */
    scenario: Scenario;
    /** Who the campaign has a person play. */
    person: typeof Civilization;
    objectives: ObjectiveDefinition[];
    /**
     * What a computer player's unit is to do, given the field as it stands: worked out from the turn and the map alone,
     *  so that a saved game goes on as it would have.
     */
    order: (unit: Unit, field: Field) => Order | null;
    /** Rivers a unit can cross here and nowhere else: fords and bridges. No River is a barrier if not given. */
    crossings?: Position[];
    /** Rivers that are no barrier though the rest are: a beck, a brook. */
    shallows?: Position[];
    /** What some of them can take here, where it is not what they usually can: men without their mail. */
    hitPoints?: [typeof Unit, number][];
    landmarks?: LandmarkDefinition[];
    /** What each side's cities can make: nothing if not given. */
    builds?: [typeof Civilization, (typeof Unit | typeof CityImprovement)[]][];
    /** Whether everyone opens having seen the whole map, as on a battlefield in daylight. */
    open?: boolean;
    /** Rules of the chapter's own. */
    rules?: (game: Game) => Rule[];
};
export default Chapter;
