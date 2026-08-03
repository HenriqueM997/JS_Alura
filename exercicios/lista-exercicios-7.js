//O objetivo aqui é aplicar operadores aritméticos, lógicos e de comparação em situações práticas, como simulações de sistemas simples e validações de dados. Vamos lá!

//Tente realizar os seguintes exercícios:

//1. Verificação de maioridade
//Crie uma variável idade.
//Exiba no console o resultado da expressão que verifica se a idade é maior ou igual a 18.
//📌 Dica: o resultado deve ser true ou false.

let idade = 18
let res = idade >= 18 //Variavel recebe um valor booleano, true ou false, dependendo da idade
console.log(`Maior de idade? ${res}`)


//2. Situação do aluno
//Crie duas variáveis com notas de um aluno.
//Calcule a média e exiba no console o resultado da expressão que verifica se a média é maior ou igual a 7.

let nota1 = 8
let nota2 = 9
let media = (nota1+nota2)/2
let res2 = media >= 7
console.log(`Está na média? ${res2}`)

//3. Simulação de troco
//Crie uma variável valorCompra com 35.90 e valorPago com 50. Calcule e mostre o troco a ser devolvido.

let valorCompra = 35.90
let valorPago = 50
let troco = valorPago - valorCompra
console.log(`Troco a ser devolvido: R$${troco.toFixed(2)}`)

//4. Validação de senha
//Crie duas variáveis com senhas digitadas em momentos diferentes.
//Exiba no console o resultado da comparação que verifica se as senhas são iguais.

let senha1 = 'senha123'
let senha2 = 'senha124'
let res3 = senha1 === senha2
console.log(`As senhas são iguais?: ${res3}`)

//5. Controle de faltas
//Crie as variáveis totalAulas e faltas.
//Calcule o limite de faltas permitido (25% do total) e exiba no console o resultado da expressão que verifica se as faltas ultrapassam esse limite.

let totalAulas = 40
let faltas = 4
let limiteFaltas = totalAulas * 0.20
let res5 = faltas > limiteFaltas
console.log(`Ultrapassou o limite de faltas? ${res5}`)

//6. Verificação de login
//Crie duas variáveis booleanas: temLogin e temSenha.
//Exiba no console o resultado da expressão lógica que verifica se ambas são verdadeiras.

let temLogin = true
let temSenha = true
let res6 = temLogin && temSenha
console.log(`Tem login e senha?: ${res6}`)

//7. Valor negado
//Crie uma variável booleana chamada disponível. Mostre seu valor negado no console, ou seja, se estiver disponível, exiba que não está, e vice-versa.

let disponivel = true
console.log(`Disponível?: ${!disponivel}`)

//8. Condições compostas
//Crie duas variáveis numéricas.
//Exiba no console o resultado da expressão que verifica se:
//os dois números são pares e
//os dois números são iguais.

let num1 = 4
let num2 = 4
let res8 = (num1 % 2 === 0 && num2 % 2 === 0) && (num1 === num2)
console.log(`Os números são pares e iguais?: ${res8}`)

//9. Calculadora de porcentagem
//Calcule quanto é 15% de 120 usando operadores matemáticos. Mostre a frase: "15% de 120 é igual a X."

let porcentagem = 15
let valor = 120
let res9 = (porcentagem/100) * valor
console.log(`${porcentagem}% de ${valor} é igual a ${res9.toFixed(2)}`)

//10. Ordem de operações
//Escreva a expressão 2 + 3 * 5. Mostre o resultado e explique por que a multiplicação foi feita antes da soma.

let expressao = 2+3*5
console.log(`Resultado da expressao 2 + 3 * 5 é: ${expressao}, pois a muultiplicação tem prioridade sobre a soma, então primeiro é feito 3*5=15 e depois 2+15=17.`)
