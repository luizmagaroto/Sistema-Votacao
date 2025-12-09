import { Candidato } from "./Candidato";
import { Eleitor } from "./Eleitor";
import { CandidatoDuplicadoError } from "./errors/CandidatoDuplicadoError";
import { EleitorJaVotouError } from "./errors/EleitorJaVotouError";
import { CandidatoNaoEncontradoError } from "./errors/CandidatoNaoEncontradoError";

export class Votacao {
  private candidatos: Candidato[] = [];
  private eleitoresVotaram = new Set<string>();

  cadastrarCandidato(candidato: Candidato): void {
    const existe = this.candidatos.some(c =>
      c.getNome() === candidato.getNome() &&
      c.getCargo().toLowerCase() === candidato.getCargo().toLowerCase()
    );

    if (existe) throw new CandidatoDuplicadoError(candidato.getNome(), candidato.getCargo());
    this.candidatos.push(candidato);
  }

  registrarVoto(eleitor: Eleitor, idCandidato: number): void {
    const matricula = eleitor.getMatricula();

    if (this.eleitoresVotaram.has(matricula)) {
      throw new EleitorJaVotouError(matricula);
    }

    const candidato = this.candidatos.find(c => c.getId() === idCandidato);
    if (!candidato) throw new CandidatoNaoEncontradoError(idCandidato);

    candidato.adicionarVoto();
    this.eleitoresVotaram.add(matricula);
  }

  listarCandidatos(): Candidato[] {
    return this.candidatos;
  }

  gerarRelatorio(): void {
    const cargos = [...new Set(this.candidatos.map(c => c.getCargo()))];

    for (const cargo of cargos) {
      console.log(`\nCargo: ${cargo}`);
      const candidatosCargo = this.candidatos
        .filter(c => c.getCargo() === cargo)
        .sort((a, b) => b.getVotos() - a.getVotos());

      candidatosCargo.forEach(c =>
        console.log(`- ${c.getNome()} (${c.getTurma()}) — ${c.getVotos()} votos`)
      );

      if (candidatosCargo.length) {
        console.log(`🏆 Vencedor: ${candidatosCargo[0].getNome()}`);
      }
    }
  }
}