import Fortifiable from '@civ-clone/base-unit-type-fortifiable/Fortifiable';
import NavalTransport from '@civ-clone/base-unit-type-naval-transport/NavalTransport';

// The soldiers of 1066. Class names are what saves, sprites and translations go by, so none is a name another package
//  of a game has.

/** A sworn man of the king's or an earl's household, in mail, with the two-handed axe. */
export class Huscarl extends Fortifiable {}

/** A man of the shires, called out with spear and shield. */
export class Fyrdman extends Fortifiable {}

export class NormanKnight extends Fortifiable {}
export class NormanFoot extends Fortifiable {}
export class NormanArcher extends Fortifiable {}

/** An open ship of the invasion fleet: it carries men and horses. */
export class NormanShip extends NavalTransport {}

export class NorseWarrior extends Fortifiable {}

/** The man who is said to have held the bridge over the Derwent alone. */
export class BridgeAxeman extends NorseWarrior {}

export class KingHarold extends Fortifiable {}
export class DukeWilliam extends Fortifiable {}
export class KingHardrada extends Fortifiable {}
export class EarlTostig extends Fortifiable {}
export class EarlEdwin extends Fortifiable {}
export class EarlMorcar extends Fortifiable {}
