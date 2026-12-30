"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EarlMorcar = exports.EarlEdwin = exports.EarlTostig = exports.KingHardrada = exports.DukeWilliam = exports.KingHarold = exports.BridgeAxeman = exports.NorseWarrior = exports.NormanShip = exports.NormanArcher = exports.NormanFoot = exports.NormanKnight = exports.Fyrdman = exports.Huscarl = void 0;
const Fortifiable_1 = __importDefault(require("@civ-clone/base-unit-type-fortifiable/Fortifiable"));
const NavalTransport_1 = __importDefault(require("@civ-clone/base-unit-type-naval-transport/NavalTransport"));
// The soldiers of 1066. Class names are what saves, sprites and translations go by, so none is a name another package
//  of a game has.
/** A sworn man of the king's or an earl's household, in mail, with the two-handed axe. */
class Huscarl extends Fortifiable_1.default {
}
exports.Huscarl = Huscarl;
/** A man of the shires, called out with spear and shield. */
class Fyrdman extends Fortifiable_1.default {
}
exports.Fyrdman = Fyrdman;
class NormanKnight extends Fortifiable_1.default {
}
exports.NormanKnight = NormanKnight;
class NormanFoot extends Fortifiable_1.default {
}
exports.NormanFoot = NormanFoot;
class NormanArcher extends Fortifiable_1.default {
}
exports.NormanArcher = NormanArcher;
/** An open ship of the invasion fleet: it carries men and horses. */
class NormanShip extends NavalTransport_1.default {
}
exports.NormanShip = NormanShip;
class NorseWarrior extends Fortifiable_1.default {
}
exports.NorseWarrior = NorseWarrior;
/** The man who is said to have held the bridge over the Derwent alone. */
class BridgeAxeman extends NorseWarrior {
}
exports.BridgeAxeman = BridgeAxeman;
class KingHarold extends Fortifiable_1.default {
}
exports.KingHarold = KingHarold;
class DukeWilliam extends Fortifiable_1.default {
}
exports.DukeWilliam = DukeWilliam;
class KingHardrada extends Fortifiable_1.default {
}
exports.KingHardrada = KingHardrada;
class EarlTostig extends Fortifiable_1.default {
}
exports.EarlTostig = EarlTostig;
class EarlEdwin extends Fortifiable_1.default {
}
exports.EarlEdwin = EarlEdwin;
class EarlMorcar extends Fortifiable_1.default {
}
exports.EarlMorcar = EarlMorcar;
//# sourceMappingURL=Units.js.map