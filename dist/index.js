import { Candidato } from "./Candidato";
import { Eleitor } from "./Eleitor";
import { Votacao } from "./Votacao";
const votacao = new Votacao();
const candidatos = [
    new Candidato("Alice", "1A", "Presidente"),
    new Candidato("Bob", "1B", "Presidente"),
    new Candidato("Carlos", "2A", "Vice")
];
for (const candidato of candidatos) {
    try {
        votacao.cadastrarCandidato(candidato);
    }
    catch (error) {
        console.error("Erro ao cadastrar:", error.message);
    }
}
const votos = [
    { eleitor: new Eleitor("João", "mat123"), id: 1 },
    { eleitor: new Eleitor("Maria", "mat456"), id: 2 },
    { eleitor: new Eleitor("Pedro", "mat789"), id: 1 },
    { eleitor: new Eleitor("João", "mat123"), id: 3 }
];
for (const { eleitor, id } of votos) {
    try {
        votacao.registrarVoto(eleitor, id);
    }
    catch (error) {
        console.error("Erro ao votar:", error.message);
    }
}
console.log("\n📋 Candidatos:");
votacao.listarCandidatos().forEach(c => console.log(`${c.getId()} - ${c.getNome()} (${c.getCargo()})`));
votacao.gerarRelatorio();
