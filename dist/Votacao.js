export class Votacao {
    constructor() {
        this.candidatos = [];
        this.eleitoresVotaram = new Set();
    }
    cadastrarCandidato(candidato) {
        const existe = this.candidatos.some(c => c.getNome() === candidato.getNome() &&
            c.getCargo().toLowerCase() === candidato.getCargo().toLowerCase());
        if (existe)
            throw new Error("Candidato já cadastrado para este cargo.");
        this.candidatos.push(candidato);
    }
    registrarVoto(eleitor, idCandidato) {
        const matricula = eleitor.getMatricula();
        if (this.eleitoresVotaram.has(matricula)) {
            throw new Error("Este eleitor já votou.");
        }
        const candidato = this.candidatos.find(c => c.getId() === idCandidato);
        if (!candidato)
            throw new Error("Candidato não encontrado.");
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
