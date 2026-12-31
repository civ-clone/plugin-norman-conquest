"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.roster = exports.TRAITS = void 0;
const Leaders_1 = require("./Leaders");
const Civilizations_1 = require("./Civilizations");
const Aggressive_1 = __importDefault(require("@civ-clone/base-leader-trait-aggression/Aggression/Aggressive"));
const Militaristic_1 = __importDefault(require("@civ-clone/base-leader-trait-militarism/Militarism/Militaristic"));
/** The traits a computer player plays every one of them by: nobody in 1066 had come to talk. */
exports.TRAITS = [Aggressive_1.default, Militaristic_1.default];
exports.roster = [
    {
        civilization: Civilizations_1.HaroldsEngland,
        leaders: [Leaders_1.HaroldGodwinson, Leaders_1.MorcarOfNorthumbria, Leaders_1.EdgarTheAetheling],
        attributes: {
            people: 'English',
            nation: 'England',
            colors: ['#E0A800', '#202020'],
        },
        cityNames: ['London', 'Winchester', 'York', 'Lincoln', 'Oxford'],
    },
    {
        civilization: Civilizations_1.WilliamsNormandy,
        leaders: [Leaders_1.WilliamOfNormandy],
        attributes: {
            people: 'Normans',
            nation: 'Normandy',
            colors: ['#B3261E', '#F2F2F2'],
        },
        cityNames: ['Rouen', 'Caen', 'Bayeux', 'Falaise', 'Fécamp'],
    },
    {
        civilization: Civilizations_1.HardradasNorway,
        leaders: [Leaders_1.HaraldSigurdsson],
        attributes: {
            people: 'Norse',
            nation: 'Norway',
            colors: ['#2B4C9B', '#F2F2F2'],
        },
        cityNames: ['Nidaros', 'Oslo', 'Bergen', 'Borg', 'Tønsberg'],
    },
];
exports.default = exports.roster;
//# sourceMappingURL=roster.js.map