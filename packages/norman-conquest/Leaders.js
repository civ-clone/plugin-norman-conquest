"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HaraldSigurdsson = exports.WilliamOfNormandy = exports.EdgarTheAetheling = exports.MorcarOfNorthumbria = exports.HaroldGodwinson = void 0;
const Civilizations_1 = require("./Civilizations");
const Leader_1 = __importDefault(require("@civ-clone/core-civilization/Leader"));
// Who each side answers to. In a battle they stand on the field too, as units of their own (`Units.ts`), whose class
//  names differ.
class HaroldGodwinson extends Leader_1.default {
    static civilization() {
        return Civilizations_1.HaroldsEngland;
    }
    name() {
        return 'Harold Godwinson';
    }
}
exports.HaroldGodwinson = HaroldGodwinson;
/** Earl of Northumbria: the north was his and his brother Edwin's to hold until Harold came. */
class MorcarOfNorthumbria extends Leader_1.default {
    static civilization() {
        return Civilizations_1.HaroldsEngland;
    }
    name() {
        return 'Morcar of Northumbria';
    }
}
exports.MorcarOfNorthumbria = MorcarOfNorthumbria;
/** The last of the old royal house, chosen king in London after Hastings, and never crowned. */
class EdgarTheAetheling extends Leader_1.default {
    static civilization() {
        return Civilizations_1.HaroldsEngland;
    }
    name() {
        return 'Edgar the Ætheling';
    }
}
exports.EdgarTheAetheling = EdgarTheAetheling;
class WilliamOfNormandy extends Leader_1.default {
    static civilization() {
        return Civilizations_1.WilliamsNormandy;
    }
    name() {
        return 'William of Normandy';
    }
}
exports.WilliamOfNormandy = WilliamOfNormandy;
class HaraldSigurdsson extends Leader_1.default {
    static civilization() {
        return Civilizations_1.HardradasNorway;
    }
    name() {
        return 'Harald Hardrada';
    }
}
exports.HaraldSigurdsson = HaraldSigurdsson;
//# sourceMappingURL=Leaders.js.map