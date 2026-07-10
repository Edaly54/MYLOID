const musica = document.getElementById("musicaLobby");

// verifica se música estava ativa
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

function voltarLobby() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "index.html";

    }, 500);
}

function proximaPagina() {

    console.log("Próxima página ainda não existe.");
}

function abrirAkita() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "akitaneru.html";

    }, 500);
}

/* ================================= */
/* ========== YOWANE HAKU ========== */
/* ================================= */

function abrirHaku() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "yowanehaku.html";

    }, 500);
}

/* ================================= */
/* ========== KASANE TETO ========== */
/* ================================= */

function abrirTeto() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "kasaneteto.html";

    }, 500);
}

/* ================================= */
/* ========= MEGPOID GUMI ========== */
/* ================================= */

function abrirGumi() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "megpoidgumi.html";

    }, 500);
}

/* ================================= */
/* ========== KAGAMINE LEN ========= */
/* ================================= */

function abrirLen() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "kagaminelen.html";

    }, 500);
}

/* ================================= */
/* ============== MEIKO ============ */
/* ================================= */

function abrirMeiko() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "meiko.html";

    }, 500);
}

/* ================================= */
/* ============== KAITO ============ */
/* ================================= */

function abrirKaito() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "kaito.html";

    }, 500);
}

/* ================================= */
/* ========= HATSUNE MIKU ========== */
/* ================================= */

function abrirMiku() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "hatsunemiku.html";

    }, 500);
}

/* ================================= */
/* ========= MEGURINE LUKA ========= */
/* ================================= */

function abrirLuka() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "megurineluka.html";

    }, 500);
}

/* ================================= */
/* ========= KAGAMINE RIN ========== */
/* ================================= */

function abrirRin() {

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "kagaminerin.html";

    }, 500);
}
