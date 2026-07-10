const musica = document.getElementById("musicaLobby");

// verifica se música já estava ligada
window.addEventListener("load", () => {

    if (sessionStorage.getItem("musicaAtiva") === "true") {

        musica.play().catch(() => {

            console.log("Autoplay bloqueado pelo navegador.");
        });
    }
});

// botão liga/desliga
function toggleMusica() {

    if (musica.paused) {

        musica.play();

        sessionStorage.setItem("musicaAtiva", "true");

    } else {

        musica.pause();

        sessionStorage.setItem("musicaAtiva", "false");
    }
}

// botão START
function startGame() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "game.html";

    }, 500);
}

function irParaGame() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "game.html";

    }, 500);
}

function voltarPagina() {

    console.log("Não existe página anterior.");
}