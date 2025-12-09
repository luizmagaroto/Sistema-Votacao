"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Eleitor = void 0;
class Eleitor {
    nome;
    matricula;
    constructor(nome, matricula) {
        this.nome = nome;
        this.matricula = matricula;
    }
    getMatricula() {
        return this.matricula;
    }
}
exports.Eleitor = Eleitor;
