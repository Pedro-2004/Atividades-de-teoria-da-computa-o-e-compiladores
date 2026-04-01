/**
 * Atividade 4: Tokenização
 * Dada uma String fixa, quebra o conteúdo em partes menores e as categoriza.
 */

const expressao = "soma = 10 + 20 ;";

function tokenizar(input) {
    // Dividir a string por espaços em branco
    const tokens = input.trim().split(/\s+/);
    const resultado = [];

    tokens.forEach(token => {
        let categoria = "";

        if (token === "=") {
            categoria = "atribuição";
        } else if (token === "+" || token === "-" || token === "*" || token === "/") {
            categoria = "Operador";
        } else if (token === ";") {
            categoria = "Fim de instrução";
        } else if (/^\d+$/.test(token)) {
            categoria = "Número";
        } else if (/^[a-zA-Z_]\w*$/.test(token)) {
            categoria = "Identificador";
        } else {
            categoria = "Desconhecido";
        }

        resultado.push({ token, categoria });
    });

    return resultado;
}

const tokensEncontrados = tokenizar(expressao);

console.log("=== Resultado da Tokenização ===\n");
tokensEncontrados.forEach(item => {
    console.log(`• ${item.token} -> ${item.categoria}`);
});
