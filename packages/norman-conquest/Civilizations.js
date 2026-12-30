"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HardradasNorway = exports.WilliamsNormandy = exports.HaroldsEngland = void 0;
const Civilization_1 = __importDefault(require("@civ-clone/core-civilization/Civilization"));
// The three sides of 1066, each named for whose it was: class names are what saves and settings go by, so none may be a
//  name another package has (`English` is Civilization's own).
/** England, Harold’s until Hastings. */
class HaroldsEngland extends Civilization_1.default {
}
exports.HaroldsEngland = HaroldsEngland;
/** William's duchy, with the Bretons, the French and the Flemings who came with him. */
class WilliamsNormandy extends Civilization_1.default {
}
exports.WilliamsNormandy = WilliamsNormandy;
/** The host of Harald Hardrada, king of Norway, and of Tostig, who sailed with him. */
class HardradasNorway extends Civilization_1.default {
}
exports.HardradasNorway = HardradasNorway;
//# sourceMappingURL=Civilizations.js.map