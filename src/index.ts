import { Candidato } from "./Candidato";
import { Eleitor } from "./Eleitor";
import { Votacao } from "./Votacao";

// Imports das classes de erro personalizadas
import { CandidatoDuplicadoError } from "./errors/CandidatoDuplicadoError";
import { EleitorJaVotouError } from "./errors/EleitorJaVotouError";
import { CandidatoNaoEncontradoError } from "./errors/CandidatoNaoEncontradoError";

const votacao = new Votacao();

// Cadastro de candidatos
const candidatos = [
  new Candidato("Alice", "1A", "Presidente"),
  new Candidato("Bob", "1B", "Presidente"),
  new Candidato("Carlos", "2A", "Vice"),
];

for (const candidato of candidatos) {
  try {
    votacao.cadastrarCandidato(candidato);
  } catch (error) {
    if (error instanceof CandidatoDuplicadoError) {
      console.error("Erro de candidato:", error.message);
    } else if (error instanceof Error) {
      console.error("Erro inesperado:", error.message);
    }
  }
}

// Registro de votos
const votos = [
  { eleitor: new Eleitor("João", "mat123"), id: 1 },
  { eleitor: new Eleitor("Maria", "mat456"), id: 2 },
  { eleitor: new Eleitor("Pedro", "mat789"), id: 1 },
  { eleitor: new Eleitor("João", "mat123"), id: 3 }, // João tenta votar de novo
  { eleitor: new Eleitor("Ana", "mat999"), id: 99 }, // candidato inexistente
];

for (const { eleitor, id } of votos) {
  try {
    votacao.registrarVoto(eleitor, id);
  } catch (error) {
    if (error instanceof EleitorJaVotouError) {
      console.error("Erro de eleitor:", error.message);
    } else if (error instanceof CandidatoNaoEncontradoError) {
      console.error("Erro de busca:", error.message);
    } else if (error instanceof Error) {
      console.error("Erro inesperado:", error.message);
    }
  }
}

// Listagem e relatório final
console.log("\n📋 Candidatos:");
votacao.listarCandidatos().forEach(c =>
  console.log(`${c.getId()} - ${c.getNome()} (${c.getCargo()})`)
);

votacao.gerarRelatorio();