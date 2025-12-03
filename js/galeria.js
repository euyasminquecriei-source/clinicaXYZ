// Função para manipulação do DOM - document Object Model

const galeria = function () {
    let miniaturas = document.querySelectorAll(".galeria-miniaturas img")
    console.log(miniaturas)

    miniaturas.forEach(function (foto) {
        foto.addEventListener("click",
            function () {
                console.log(this.src)
                document.getElementById("foto-grande").src = this.src
            }
        )
    })
}

galeria()