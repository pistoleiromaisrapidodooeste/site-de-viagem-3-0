let botaoTema = document.getElementById("tema");
let botaoGaleria = document.getElementById("galeriaBotao");
let galeria = document.getElementById("galeriaFotos");
let imagens = document.querySelectorAll("img");

let botaoLike = document.getElementById("botaoLike");
let contadorTexto = document.getElementById("contadorLikes");

let fundoClaro = true;
let likes = 0;

// BOTÃO DE TEMA
botaoTema.addEventListener("click", function () {
    if (fundoClaro) {
        document.body.style.backgroundColor = "#dbeafe";
        fundoClaro = false;
    } else {
        document.body.style.backgroundColor = "#f4f8ff";
        fundoClaro = true;
    }
});

// MOSTRAR / ESCONDER GALERIA
botaoGaleria.addEventListener("click", function () {
    if (galeria.style.display === "none") {
        galeria.style.display = "flex";
    } else {
        galeria.style.display = "none";
    }
});

// CLICK NAS IMAGENS
imagens.forEach(function (img) {
    img.addEventListener("click", function () {
        alert("Essa foto faz parte da minha viagem para Malta!");
    });
});

// BOTÃO DE LIKE
botaoLike.addEventListener("click", function () {
    likes = likes + 1;
    contadorTexto.innerText = "Likes: " + likes;
});




let botaoPesquisa = document.getElementById("botaoPesquisa");

botaoPesquisa.addEventListener("click", function () {
    window.location.href = "pesquisa.html";
});































