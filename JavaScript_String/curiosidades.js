const nome = 'Marcos'

console.log(nome.charAt(4)) // retorna a 4 letra 
console.log(nome.charAt(6)) // retorna nulo se nao achar
console.log(nome.charCodeAt(2)) // retorna o valor na tabela ask
console.log(nome.indexOf('M')) // pega o index do elemento 
console.log(nome.substring(1)) // apartir do index 1 
console.log(nome.substring(0,3)) // apartir do 0 ao 3 no index
console.log('Meu nome é '.concat(nome).concat("Simões")) // conctatenar (juntar)
console.log(nome.replace('M', 'p')) // susbtistuição 
console.log('Marcos,Paulo,Simoes,Leite,Pereira'.split(',')) // gerou um array e separou por virgula