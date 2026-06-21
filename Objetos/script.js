const produtos = {}
produtos.nome = 'Celular Ultra Mega' // adicionando objeto 
produtos.preco = 4998.90 

produtos['Desconto '] = 0.40 // outra forma de adicionar 

console.log(produtos)

// objeto com outro objeto dentro
 
const produto2 = {
    nome : 'Camisa', 
    preco : 79.90,
    variacao : [  // cplocando array dentro do objeto
        'Vermelha',
        'Azul',
        'Preta'
    ],
    modelos : {
        social: 'Terno',
        mordena: 'Polo'
    }
}

console.log(produto2.modelos.mordena)

