"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerChapter = exports.chapters = void 0;
__exportStar(require("./CityImprovements"), exports);
__exportStar(require("./Civilizations"), exports);
__exportStar(require("./Field"), exports);
__exportStar(require("./Leaders"), exports);
__exportStar(require("./Units"), exports);
var chapters_1 = require("./chapters");
Object.defineProperty(exports, "chapters", { enumerable: true, get: function () { return chapters_1.chapters; } });
var registerChapter_1 = require("./registerChapter");
Object.defineProperty(exports, "registerChapter", { enumerable: true, get: function () { return registerChapter_1.registerChapter; } });
//# sourceMappingURL=index.js.map