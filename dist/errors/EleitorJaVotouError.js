"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EleitorJaVotouError = void 0;
const VotacaoError_1 = require("./VotacaoError");
class EleitorJaVotouError extends VotacaoError_1.VotacaoError {
    constructor(matricula) {
        super(`Eleitor com matrícula ${matricula} já votou.`);
        this.name = "EleitorJaVotouError";
    }
}
exports.EleitorJaVotouError = EleitorJaVotouError;
