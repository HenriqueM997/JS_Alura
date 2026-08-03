// Entre 9 e 10: excelente
//entre 7 e 8: bom
//entre 5 e 6: regular
//abaixo de 5: ruim

const nota = 9

switch(nota){
    case 10:
    case 9:
        console.log(`Excelente`)
        break
    case 8:
    case 7:
        console.log(`Bom`)
        break
    case 6:
    case 5:
    case 4:
        console.log(`Regular`)
        break
    case 3:
    case 2:
    case 1: 
        console.log(`Ruim`)
        break
    default:
        console.log(`Nota inválida`)
        break 
}