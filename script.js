const botoes = document.querySelectorAll("button");

botoes.forEach(function(botao){
    let curtiu = false;
    botao.addEventListener("click", botaoClicado);
    function botaoClicado(){
        let texto = botao.querySelectorAll("span");
        if(curtiu === false){
            texto.textContent++;
            curtiu = true;
        } else {
            textContent--;
            curtiu = false;
        }
    }

})

const btnTemaEscuro = document.querySelector(".btn-tema-escuro");
const corpoPagina = document.body;

// Mantém o tema salvo ao recarregar a página
if (localStorage.getItem("tema") === "escuro") {
    corpoPagina.classList.add("tema-escuro");
}

btnTemaEscuro.addEventListener("click", mudaTema);

function mudaTema() {
    corpoPagina.classList.toggle("tema-escuro");

    if (corpoPagina.classList.contains("tema-escuro")) {
        localStorage.setItem("tema", "escuro");
    } else {
        localStorage.setItem("tema", "claro");
    }
}
