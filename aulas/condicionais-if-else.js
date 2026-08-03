//const idade = 17
//
//if(idade < 18){
//console.log(`É menor de idade`)
//}
//

// Entre 9 e 10: excelente
//entre 7 e 8: bom
//entre 5 e 6: regular
//abaixo de 5: ruim

const notaAluno = 10

if ( notaAluno >= 9){
    console.log(`Excelente`)
} else if (notaAluno >= 7){
    console.log(`Bom`)
} else if (notaAluno >= 5){
    console.log(`Regular`)
}else{
    console.log(`Ruim`)
}

//ELSE - Se Não
//ELSE IF - Se Não Se

//--------------------------------------------

//Operadores Ternário
const idade = 17

idade >= 18 ? console.log(`Maior de idade`) : console.log(`Menor de idade`)

//? - Se
//: - Se Não  

//Prestre atenção ao uso de operadores ternários, 
// pois eles são mais indicados para expressões simples. 
// Para condições mais complexas, é melhor utilizar if/else.

const notaDoAluno = 10
notaDoAluno >= 9 ? console.log(`Excelente`) :
 notaDoAluno >= 7 ? console.log(`Bom`) : 
 notaDoAluno >= 5 ? console.log(`Regular`) : 
 console.log(`Ruim`)

 //Confuso, não?