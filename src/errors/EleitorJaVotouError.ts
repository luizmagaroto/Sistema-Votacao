import { VotacaoError } from "./VotacaoError";

export class EleitorJaVotouError extends VotacaoError {
  constructor(matricula: string) {
    super(`Eleitor com matrícula ${matricula} já votou.`);
    this.name = "EleitorJaVotouError";
  }
}