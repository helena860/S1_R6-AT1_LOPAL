let numeros = [];


// Solicitar ao usuário que digite 5 números e armazená-los, e será repetido até o usário digitar 5 valores válidos;
for (let i = 0; i < 5; i++) {
    while (true) {
        numeroDig = Number(prompt(`Digite o ${i + 1}° número:`));
       
       // Verificar se o valor digitado é realmente um número;
        if (isNaN(numeroDig)) {
            alert("Você não digitou um número");
        } else {
            break;
        }
    }
   
    numeros [i] = {
    number: numeroDig
    }
}


// \n = quebra de linha;
let mensagem = " |=== NÚMEROS ===| \n\n";




for (let i = 0; i < numeros.length; i++) {
    mensagem += `${i + 1}° número: ` + numeros[i] .number + "\n";
    // "----------..." = linha de separação entre os números;
    mensagem += "--------------------\n";
}   

alert(mensagem);