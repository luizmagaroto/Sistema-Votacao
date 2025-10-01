export class Eleitor { 
  constructor(
    private nome: string,
    private matricula: string
  ) {}

  getMatricula(): string {
    return this.matricula;
  }
}
