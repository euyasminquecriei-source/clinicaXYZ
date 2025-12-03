//Função validar formulário
document.getElementById("form1").onsubmit = function () {
    return validarform()
}

function validarform() {
    //Nome
    let nome = document.getElementById("nome").value.trim()
    if (nome.length < 3) {
        alert("informar o nome corretamente !")
        document.getElementById("nome").focus()
        return false
    }
    // Formulário sem erro
    return true

}