import { VotacaoError } from "./VotacaoError";

export class CandidatoNaoEncontradoError extends VotacaoError {
  constructor(id: number) {
    super(`Candidato com ID ${id} não encontrado.`);
    this.name = "CandidatoNaoEncontradoError";
  }
}