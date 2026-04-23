//Sintaxy de função seta
//Ou mais popularmente conhecidas com arrow functions

//não receber parâmetros, ne retornar valores
function nome_da_funcao() {
    console.log ("Essa é uma função que não recebe parâmetro, nem recebe padrão de retorno");
}

//Informações ficam dentro da função - não funciona
nome_da_funcao()

function soma(a, b) {
    let c = a + b
}
soma(12, 23)

//Função muito grande - funciona
function soma_02 (a, b) {
    return a + b
}
let a = soma_02(56,45)
console.log("O valor retornado pela função é: ", a)

//Pode ainda ser mais reduzida - funciona
const somar = (a, b) => {
    return a + b
}
let c = somar(78,12)
console.log("O valor retornado pelo arrow function:", c)

//Menor possível - funciona
const somarr = (a, b) => a + b
let x = somarr(6232, 546)
console.log("Valor retornado pela função somarr:", x)

//Outros exemplos:
const saudar = () => "Boa tarde!"
console.log(saudar())

const dobrar = n => n * 2
console.log(dobrar(4)) 