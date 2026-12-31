import Civilization from '@civ-clone/core-civilization/Civilization';

// The three sides of 1066, each named for whose it was: class names are what saves and settings go by, so none may be a
//  name another package has (`English` is Civilization's own).

/** England, Harold’s until Hastings. */
export class HaroldsEngland extends Civilization {}

/** William's duchy, with the Bretons, the French and the Flemings who came with him. */
export class WilliamsNormandy extends Civilization {}

/** The host of Harald Hardrada, king of Norway, and of Tostig, who sailed with him. */
export class HardradasNorway extends Civilization {}
