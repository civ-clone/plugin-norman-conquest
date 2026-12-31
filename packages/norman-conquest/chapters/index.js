"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chapters = void 0;
const crossing_1 = __importDefault(require("./crossing"));
const crown_1 = __importDefault(require("./crown"));
const fulford_1 = __importDefault(require("./fulford"));
const senlac_1 = require("./senlac");
const stamfordBridge_1 = __importDefault(require("./stamfordBridge"));
/** The campaign's chapters, in the order they are played. */
exports.chapters = [
    fulford_1.default,
    stamfordBridge_1.default,
    crossing_1.default,
    senlac_1.senlac,
    senlac_1.hastings,
    crown_1.default,
];
exports.default = exports.chapters;
//# sourceMappingURL=index.js.map