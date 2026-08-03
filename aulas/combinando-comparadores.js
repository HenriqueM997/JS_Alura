const idade = 18
const maiorDeIdade = idade >= 18
const possuiCNH = false

//Operador: AND(&&) ou seja E
const podeDirigir = maiorDeIdade && possuiCNH //Não
console.log('Pode dirigir?: ',podeDirigir)

//Operador: OR(||) --> OU
//  Ou um Ou outro
const podeViajarSozinha = maiorDeIdade || possuiCNH
console.log('Pode viajar sozinha?: ', podeViajarSozinha)

//Operador: NOT(!)
//Negação
const precisaAcompanhante = !maiorDeIdade
console.log('Precisa de acompanhante?: ', precisaAcompanhante)

//E (&&): Retorna verdadeiro apenas se todas as condições forem verdadeiras.
//
//OU (||): Retorna verdadeiro se pelo menos uma condição for verdadeira.
//
//NÃO (!): Inverte o valor lógico, transforma verdadeiro em falso e vice-versa.