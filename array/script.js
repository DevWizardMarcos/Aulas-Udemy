const valores = [7.7,8.9,6.3,9.2]
console.log(valores[0], valores[3]) // acessanndo os elementos 0 e 3 
console.log(valores[4])// unfined (nao localizou)

valores[4] = 10 // colocando valores 

console.log(valores)

console.log(valores.length) // mostrando quantos elementos tem 

valores.push({id:3}, false, null, 'teste') // colocando varios elementos no final
// 1 objeto, um valor boool, um nulo, e uma string 

console.log(valores)

console.log(valores.pop()) // deletando o ultimo valor e retornando ele 

delete valores[0] // delentando pela o indicie 

console.log(typeof valores) // retornando objetcto 
