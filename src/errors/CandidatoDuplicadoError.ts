import { VotacaoError } from "./VotacaoError";

export class CandidatoDuplicadoError extends VotacaoError {
  constructor(nome: string, cargo: string) {
    super(`Candidato ${nome} já está cadastrado para o cargo ${cargo}.`);
    this.name = "CandidatoDuplicadoError";
  }
}