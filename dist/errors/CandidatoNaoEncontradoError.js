"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CandidatoNaoEncontradoError = void 0;
const VotacaoError_1 = require("./VotacaoError");
class CandidatoNaoEncontradoError extends VotacaoError_1.VotacaoError {
    constructor(id) {
        super(`Candidato com ID ${id} não encontrado.`);
        this.name = "CandidatoNaoEncontradoError";
    }
}
exports.CandidatoNaoEncontradoError = CandidatoNaoEncontradoError;
