export class Candidato {
  private static proximoId = 1;
  private votos = 0;

  constructor(
    private nome: string,
    private turma: string,
    private cargo: string,
    private id: number = Candidato.proximoId++
  ) {}

  getId(): number {
    return this.id;
  }

  getNome(): string {
    return this.nome;
  }

  getCargo(): string {
    return this.cargo;
  }

  getTurma(): string {
    return this.turma;
  }

  getVotos(): number {
    return this.votos;
  }

  adicionarVoto(): void {
    this.votos++;
  }
}
