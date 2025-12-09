"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VotacaoError = void 0;
class VotacaoError extends Error {
    constructor(message) {
        super(message);
        this.name = "VotacaoError";
    }
}
exports.VotacaoError = VotacaoError;
