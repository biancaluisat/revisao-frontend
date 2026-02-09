if (true) {
    let desconto = 10;
}
console.log(desconto); 

// Não, pois o console.log está fora de onde a variável foi declarada


let unidade = "São Paulo";

function alterarUnidade() {
    let unidade = "SBC"; 
    console.log("Dentro da função:", unidade);
}

alterarUnidade();
console.log("Fora da função (Global):", unidade);

// Não. O valor não mudou


function verificarClima(temp) {
    let mensagem; 

    if (temp > 30) {
        mensagem = "Alerta: Temperatura Alta!"; 
    } else {
        mensagem = "Temperatura Normal.";
    }

    console.log(mensagem); 
}

verificarClima(35); 


// Para garantir que o i fique "preso" apenas dentro do laço, devemos usar a palavra-chave let diretamente na declaração do for.

function processarDados() {
    for (let i = 0; i < 5; i++) {
        console.log("Processando item: " + i);
    }
}
processarDados();


/*
console.log(setor); → Exibe undefined.

Por quê: O var sofre hoisting (içamento). A declaração sobe para o topo, mas o valor não. O JS sabe que a variável existe, mas ela ainda não tem conteúdo.

console.log(maquina); → Gera um Erro de Referência (ReferenceError).

Por quê: O let também é içado, mas fica na Zona Morta Temporal. O acesso é proibido até que a linha da declaração seja lida, o que impede bugs de variáveis "vazias".
*/