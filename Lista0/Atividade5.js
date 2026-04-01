/**
 * Atividade 5: Conjuntos
 * Implementa operações de união e interseção entre dois conjuntos (arrays).
 * Garante que o resultado não tenha elementos duplicados.
 */

const A = [1, 2, 3];
const B = [2, 3, 4];

// União: Elementos de A + Elementos de B sem duplicatas
function uniao(conjuntoA, conjuntoB) {
    // Usando Set para remover duplicatas automaticamente
    return [...new Set([...conjuntoA, ...conjuntoB])];
}

// Interseção: Elementos que estão em ambos os conjuntos
function intersecao(conjuntoA, conjuntoB) {
    // Mantém apenas elementos de A que também estão em B
    const inter = conjuntoA.filter(elemento => conjuntoB.includes(elemento));
    // Remove duplicatas caso os arrays originais tivessem (opcional aqui dado o exemplo)
    return [...new Set(inter)];
}

console.log("=== Operações com Conjuntos ===");
console.log(`Conjunto A: [${A}]`);
console.log(`Conjunto B: [${B}]`);

const resultadoUniao = uniao(A, B);
const resultadoIntersecao = intersecao(A, B);

console.log(`\n• União: [${resultadoUniao.join(", ")}]`);
console.log(`• Interseção: [${resultadoIntersecao.join(", ")}]`);
