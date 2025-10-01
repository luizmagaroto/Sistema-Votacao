export class Candidato {
    constructor(nome, turma, cargo, id = Candidato.proximoId++) {
        this.nome = nome;
        this.turma = turma;
        this.cargo = cargo;
        this.id = id;
        this.votos = 0;
    }
    getId() {
        return this.id;
    }
    getNome() {
        return this.nome;
    }
    getCargo() {
        return this.cargo;
    }
    getTurma() {
        return this.turma;
    }
    getVotos() {
        return this.votos;
    }
    adicionarVoto() {
        this.votos++;
    }
}
Candidato.proximoId = 1;
