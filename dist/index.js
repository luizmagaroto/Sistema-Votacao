"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Candidato_1 = require("./Candidato");
const Eleitor_1 = require("./Eleitor");
const Votacao_1 = require("./Votacao");
// Imports das classes de erro personalizadas
const CandidatoDuplicadoError_1 = require("./errors/CandidatoDuplicadoError");
const EleitorJaVotouError_1 = require("./errors/EleitorJaVotouError");
const CandidatoNaoEncontradoError_1 = require("./errors/CandidatoNaoEncontradoError");
const votacao = new Votacao_1.Votacao();
// Cadastro de candidatos
const candidatos = [
    new Candidato_1.Candidato("Alice", "1A", "Presidente"),
    new Candidato_1.Candidato("Bob", "1B", "Presidente"),
    new Candidato_1.Candidato("Carlos", "2A", "Vice"),
];
for (const candidato of candidatos) {
    try {
        votacao.cadastrarCandidato(candidato);
    }
    catch (error) {
        if (error instanceof CandidatoDuplicadoError_1.CandidatoDuplicadoError) {
            console.error("Erro de candidato:", error.message);
        }
        else if (error instanceof Error) {
            console.error("Erro inesperado:", error.message);
        }
    }
}
// Registro de votos
const votos = [
    { eleitor: new Eleitor_1.Eleitor("João", "mat123"), id: 1 },
    { eleitor: new Eleitor_1.Eleitor("Maria", "mat456"), id: 2 },
    { eleitor: new Eleitor_1.Eleitor("Pedro", "mat789"), id: 1 },
    { eleitor: new Eleitor_1.Eleitor("João", "mat123"), id: 3 }, // João tenta votar de novo
    { eleitor: new Eleitor_1.Eleitor("Ana", "mat999"), id: 99 }, // candidato inexistente
];
for (const { eleitor, id } of votos) {
    try {
        votacao.registrarVoto(eleitor, id);
    }
    catch (error) {
        if (error instanceof EleitorJaVotouError_1.EleitorJaVotouError) {
            console.error("Erro de eleitor:", error.message);
        }
        else if (error instanceof CandidatoNaoEncontradoError_1.CandidatoNaoEncontradoError) {
            console.error("Erro de busca:", error.message);
        }
        else if (error instanceof Error) {
            console.error("Erro inesperado:", error.message);
        }
    }
}
// Listagem e relatório final
console.log("\n📋 Candidatos:");
votacao.listarCandidatos().forEach(c => console.log(`${c.getId()} - ${c.getNome()} (${c.getCargo()})`));
votacao.gerarRelatorio();
