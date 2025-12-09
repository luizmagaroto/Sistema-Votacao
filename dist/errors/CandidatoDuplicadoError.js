"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CandidatoDuplicadoError = void 0;
const VotacaoError_1 = require("./VotacaoError");
class CandidatoDuplicadoError extends VotacaoError_1.VotacaoError {
    constructor(nome, cargo) {
        super(`Candidato ${nome} já está cadastrado para o cargo ${cargo}.`);
        this.name = "CandidatoDuplicadoError";
    }
}
exports.CandidatoDuplicadoError = CandidatoDuplicadoError;
