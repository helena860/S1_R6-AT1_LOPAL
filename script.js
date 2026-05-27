let produto = [0];


for (let i = 0; i < 5; i++) {
    let nome;
 


    while (true){
        nome = prompt("Digite o nome do produto:");




    // trim remove os espaços em branco da variável
        if (nome.trim() == "") {
            alert("nome do produto invalido");
     }else {
        break; // vai "brecar" o looping
     }
    }
let preco;


    while (true){
        preco = Number(prompt("Digite o preço do produto:"));




    // isNan verifica se um caractere é um número
        if (isNaN(preco)) {
            alert("Isso não é um preço válido");
     }else {
        break; // vai "brecar" o looping
     }
    }


    produto[i] = {
        produtoNome: nome,
        produtoPreco: preco,
   
    }
}

let produtoCaro = produto[0];


for (let i = 1; i < produto.length; i++) {
    if (produto[i].produtoPreco > produtoCaro.produtoPreco) {
        produtoCaro = produto[i];
    }
}


let produtoBarato = produto[0];


for (let i = 1; i < produto.length; i++) {
    if (produto[i].produtoPreco < produtoBarato.produtoPreco) {
        produtoBarato = produto[i];
    }
}


alert("O produto mais caro é: " + produtoCaro.produtoNome + " com o preço de R$" + produtoCaro.produtoPreco.toFixed(2));
alert("O produto mais barato é: " + produtoBarato.produtoNome + " com o preço de R$" + produtoBarato.produtoPreco.toFixed(2));
