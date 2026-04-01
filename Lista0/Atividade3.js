/**
 * Verificador de Equilíbrio em Equação
 * Esta função utiliza uma Pilha (Stack) para verificar se os delimitadores (), [] e {}
 * estão balanceados e na ordem correta em uma expressão matemática.
 */

function verificarEquilibrio(expressao) {
  const pilha = [];
  const delimitadores = {
    '(': ')',
    '[': ']',
    '{': '}'
  };

  const aberturas = Object.keys(delimitadores);
  const fechamentos = Object.values(delimitadores);

  for (let char of expressao) {
    if (aberturas.includes(char)) {
      // Se for um delimitador de abertura, coloca na pilha
      pilha.push(char);
    } else if (fechamentos.includes(char)) {
      // Se for um delimitador de fechamento
      if (pilha.length === 0) {
        return false; // Não há abertura correspondente
      }

      const ultimaAbertura = pilha.pop();
      if (delimitadores[ultimaAbertura] !== char) {
        return false; // Não fecha o par correspondente (ex: ([)] )
      }
    }
  }

  // A expressão é válida apenas se a pilha terminar vazia
  return pilha.length === 0;
}

// Casos de Teste
const casos = [
  "(a + [b * c] - {d/e})", // Válido
  "([)]",                // Inválido (Regra b)
  "((a + b))",            // Válido
  "{[()]}",              // Válido
  "[(])",                // Inválido
  "()",                  // Válido
  "[",                   // Inválido (Aberto)
  "]"                    // Inválido (Fechado sem abrir)
];

console.log("=== Verificador de Equilíbrio ===\n");

casos.forEach((expressao, index) => {
  const resultado = verificarEquilibrio(expressao);
  console.log(`${index + 1}. Expressão: ${expressao}`);
  console.log(`   Resultado: ${resultado ? "VÁLIDO ✅" : "INVÁLIDO ❌"}\n`);
});
