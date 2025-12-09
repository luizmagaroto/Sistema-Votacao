"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Votacao = void 0;
const CandidatoDuplicadoError_1 = require("./errors/CandidatoDuplicadoError");
const EleitorJaVotouError_1 = require("./errors/EleitorJaVotouError");
const CandidatoNaoEncontradoError_1 = require("./errors/CandidatoNaoEncontradoError");
class Votacao {
    candidatos = [];
    eleitoresVotaram = new Set();
    cadastrarCandidato(candidato) {
        const existe = this.candidatos.some(c => c.getNome() === candidato.getNome() &&
            c.getCargo().toLowerCase() === candidato.getCargo().toLowerCase());
        if (existe)
            throw new CandidatoDuplicadoError_1.CandidatoDuplicadoError(candidato.getNome(), candidato.getCargo());
        this.candidatos.push(candidato);
    }
    registrarVoto(eleitor, idCandidato) {
        const matricula = eleitor.getMatricula();
        if (this.eleitoresVotaram.has(matricula)) {
            throw new EleitorJaVotouError_1.EleitorJaVotouError(matricula);
        }
        const candidato = this.candidatos.find(c => c.getId() === idCandidato);
        if (!candidato)
            throw new CandidatoNaoEncontradoError_1.CandidatoNaoEncontradoError(idCandidato);
        candidato.adicionarVoto();
        this.eleitoresVotaram.add(matricula);
    }
    listarCandidatos() {
        return this.candidatos;
    }
    gerarRelatorio() {
        const cargos = [...new Set(this.candidatos.map(c => c.getCargo()))];
        for (const cargo of cargos) {
            console.log(`\nCargo: ${cargo}`);
            const candidatosCargo = this.candidatos
                .filter(c => c.getCargo() === cargo)
                .sort((a, b) => b.getVotos() - a.getVotos());
            candidatosCargo.forEach(c => console.log(`- ${c.getNome()} (${c.getTurma()}) — ${c.getVotos()} votos`));
            if (candidatosCargo.length) {
                console.log(`🏆 Vencedor: ${candidatosCargo[0].getNome()}`);
            }
        }
    }
}
exports.Votacao = Votacao;
