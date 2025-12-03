console.log("Olá Mundo")
const nome = "Luis"
console.log(nome)
const idade = 23
const cidade = "Limeira"
console.log(nome + " tem " + idade + " anos e mora em " + cidade)

// Usando templete String //

console.log(`${nome} tem ${idade} anos e mora em ${cidade}`)

//Usando camelcase//

//PascalCase MinhaVariável C$, Java para nomes de Classes e Métodos
//CamelCase minhaVariável Js e outras linguagens. Geralmente em variáveis
//Kebab-case minha-variável -HTML e CSS
//Snake_case minha_variável Python

const listaDeFrutas = ["Laranja", "Uva", "Limão", "Goiaba", "Pera", "Maçã", ]
console.log (listaDeFrutas[3])

//Percorrer um Arrey
listaDeFrutas.forEach(fruta => {
    console.log(fruta)
})

//Objeto em JavaScript

const pessoa = {
    nome: "Luis",
    idade: 17,
    cidade: "São Paulo",
    salario: 3000,
    habilidades: [ "HTML", "CSS", "JS", "C#"],
    endereço: {
        rua: "Rua Exemplo",
        numero: 123,
        bairro: "Cidade",
        cep: "99999-99"
    }
}

console.log(pessoa.nome)
console.log(pessoa.endereço.rua)
console.log(pessoa.habilidades[2])

//Funções em Javascript

function somar(){
    const numero1 = 50
    const numero2 = 60
    const resultado = numero1 + numero2
    return resultado
}
const multiplicar = function(n1,n2){
    return n1*n2

}
console.log("O resultado da soma é : " +somar(32,69))
console.log("O resultado da multiplicação é:" + multiplicar(32,69))