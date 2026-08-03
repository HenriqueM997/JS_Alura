//1. Boas-vindas personalizadas

let nome = 'Henrique Marques de Oliveira'
console.log(`Olá, ${nome}! Seja bem vindo ao curso de JavaScript!`)


//2. Cálculo de idade

let anoAtual = 2026
let anoNascimento = 1941

let calculoIdade = anoAtual - anoNascimento

console.log(`Você tem ${calculoIdade} anos`)


//3. Mensagem de localização

let cidade = 'São Palo'
let estado = 'São Paulo'
let pais = 'Brasil'

console.log(`Você esta na cidade: ${cidade}, Estado: ${estado}, País: ${pais}`)

//4. Tipo da variável:

let temCarteira = true

console.log(typeof temCarteira)

//5. Simulação bancária simples:
let saldo = 0

saldo += 200

saldo -= 50



console.log(`Saldo final: ${saldo}`)


//6. Média de notas:

let matematica = 9.8
let portugues = 9.0
let ciencias = 10
let media = (matematica + portugues + ciencias)/3
console.log(`Mádia das notas: ${media}`)


//7. Reajuste de salário:

let salario = 3000
let novoSalario = salario * 1.10

console.log(`Salário com o aumento de 10%: ${novoSalario}`)


//8. Contador de cliques:

let cliques = 0
console.log(`Cliques: ${cliques}`)

cliques = 1
console.log(`Cliques: ${cliques}`)

cliques = 2
console.log(`Cliques: ${cliques}`)

cliques = 4
console.log(`Cliques: ${cliques}`)

//9. Constantes não podem ser alteradas
const pi = 3.14
console.log(`PI é uma constante e não pode ser alterada: ${pi}`); //Variavel const é imutavel, não pode ser alterada


//10. Concatenando tipos diferentes

let mensagem = 'O número é '
let numero = 7
let osDois = mensagem + numero

console.log(osDois)
console.log(typeof osDois)