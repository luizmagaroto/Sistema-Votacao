"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Candidato = void 0;
class Candidato {
    nome;
    turma;
    cargo;
    id;
    static proximoId = 1;
    votos = 0;
    constructor(nome, turma, cargo, id = Candidato.proximoId++) {
        this.nome = nome;
        this.turma = turma;
        this.cargo = cargo;
        this.id = id;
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
exports.Candidato = Candidato;
