// Imagine que tem um rpograma com o nome de uma opessoa, mas o nome dela não foi definido.
// Nesse caso, o valor da variável nomePessoa é undefined, que é um valor falsy. 
// Se você fizer uma verificação de truthy/falsy, o resultado será falso.

const nome = ''

if (nome) {
    console.log(`Olá ${nome}`)
} else {
    console.log(`Ainda nao sei o seu nome`)
}

const idade = null

if (idade != null && idade >= 18) {
    console.log(`É maior de idade`)
} else if (idade != null && idade >= 0 && idade < 18) {
    console.log(`É menor de idade`)
}

if (idade != null) {
    console.log(`É maior de idade`)
} else if (idade >= 0 && idade < 18) {
    console.log(`É menor de idade`)
}
// O JS interpreta o valor null como falsy, então
//  a primeira condição do if não é satisfeita, 
// e o programa pula para a segunda condição.

//If pode ser uma condição qualquer e o js vai se esforçar para transformar em true ou false.

//Tem uma tabela de valores falsy, que são valores que o JS considera como false.
//Tambem existe a tabela de valores truthy, que são valores que o JS considera como true.





//-------------------------------------------------------
//Aprofundando:
/*
No JavaScript, todas as expressões são avaliadas como true ou false em contextos condicionais (como em estruturas if e loops). Porém, o JavaScript é flexível e tenta "adivinhar" o que você quer dizer, convertendo automaticamente valores que não são booleanos. Aqui surgem os conceitos de truthy e falsy:

Truthy: valores que, embora não sejam exatamente true, são interpretados como verdadeiros.

Falsy: valores que, embora não sejam exatamente false, são interpretados como falsos.

Quais valores são falsy?
Existem valores específicos no JavaScript que sempre são considerados falsos (falsy). Esses valores são:

false

0 (o número zero)

"" (string vazia)

null

undefined

NaN (Not a Number)

Qualquer valor que não esteja nessa lista é automaticamente considerado truthy.

Exemplos práticos
Avaliação de valores falsy:

Copiar

if (0) { 

console.log('Verdadeiro'); 

} else { 

console.log('Falso'); // Resultado: Falso 

} 

 

if ("") { 

console.log('Verdadeiro'); 

} else { 

console.log('Falso'); // Resultado: Falso 

} 

 

if (undefined) { 

console.log('Verdadeiro'); 

} else { 

console.log('Falso'); // Resultado: Falso 

} 

Avaliação de valores truthy:

Copiar

if ("Olá") { 

console.log('Verdadeiro'); // Resultado: Verdadeiro 

} 

 

if (42) { 

console.log('Verdadeiro'); // Resultado: Verdadeiro 

} 

 

if ({}) { 

console.log('Verdadeiro'); // Resultado: Verdadeiro 

} 

Por que o JavaScript faz isso?
A ideia por trás dessa funcionalidade é permitir que você escreva código mais simples e conciso. Por exemplo, ao verificar se uma string está vazia ou não, você pode simplesmente fazer:


Copiar

let nome = ""; 

 

if (nome) { 

console.log('Nome informado!'); 

} else { 

console.log('Nome não informado!'); // Resultado: Nome não informado! 

} 

Aqui, você não precisa escrever explicitamente if (nome !== ""). O JavaScript já entende o que você quer.

Cuidados ao usar Truthy e Falsy
Embora o conceito seja prático, ele também pode causar confusões se você não tomar cuidado. Por exemplo, se você verificar diretamente um valor numérico, lembre-se que o 0 é falsy:


Copiar

let quantidade = 0; 

 

if (quantidade) { 

console.log('Há itens!'); 

} else { 

console.log('Sem itens!'); // Resultado: Sem itens! 

} 

Mas talvez você quisesse tratar o valor zero como um caso válido, representando "zero itens". Nesse caso, você precisa fazer uma verificação explícita:


Copiar

if (quantidade !== undefined && quantidade !== null) { 

console.log('Quantidade informada corretamente!'); // Resultado: Quantidade informada corretamente! 

} else { 

console.log('Quantidade inválida!'); 

} 

Resumo rápido
Falsy: false, 0, "", null, undefined, NaN

Truthy: Todos os outros valores

Use com atenção para evitar bugs inesperados.

Dominar esses conceitos ajudará você a escrever código mais eficiente e a entender melhor o comportamento do JavaScript em situações condicionais.

Bora seguir aprendendo?
*/