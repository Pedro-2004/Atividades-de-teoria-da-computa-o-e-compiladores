/**
 * Atividade 6: Trava Lógica
 * Simula o comportamento de uma fechadura eletrônica usando uma Máquina de Estados.
 * Senha correta: 1-2-3
 */

function simularFechadura(entrada) {
    let estado = 0;
    const tokens = entrada.split("-");

    console.log(`Testando senha: ${entrada}`);

    for (let i = 0; i < tokens.length; i++) {
        const num = tokens[i];

        switch (estado) {
            case 0:
                if (num === "1") {
                    estado = 1;
                } else {
                    estado = 0;
                }
                break;
            case 1:
                if (num === "2") {
                    estado = 2;
                } else if (num === "1") {
                    estado = 1; // Permanece no estado 1 se digitar 1 de novo
                } else {
                    estado = 0;
                }
                break;
            case 2:
                if (num === "3") {
                    estado = 3;
                } else if (num === "1") {
                    estado = 1; // Reinicia a sequência se digitar 1
                } else {
                    estado = 0;
                }
                break;
            default:
                // Estado 3 já é acesso concedido
                break;
        }
        
        console.log(`   Token: ${num} -> Novo Estado: ${estado}`);
    }

    if (estado === 3) {
        console.log("\n>>> Acesso concedido! <<<\n");
    } else {
        console.log("\n>>> Acesso negado. <<<\n");
    }
}

// Casos de Teste
simularFechadura("1-2-3"); // Correto
simularFechadura("1-4-3"); // Errado
simularFechadura("2-1-2-3"); // Começa errado, mas acerta depois
simularFechadura("1-2-1-2-3"); // Sequência parcial repetida
