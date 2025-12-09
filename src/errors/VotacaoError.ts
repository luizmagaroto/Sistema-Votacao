export class VotacaoError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "VotacaoError";
  }
}