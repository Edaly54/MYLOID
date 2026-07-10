let player;

const pauseBtn = document.querySelector(".pause-btn");

let jogoPausado = false;

/* ===================================================== */
/* ================= ELEMENTOS DA TELA ================= */
/* ===================================================== */

const playBtn = document.querySelector(".play-btn");

const contador = document.getElementById("contador");

const comboTexto = document.getElementById("combo");

const pista = document.getElementById("pista");

const lanes = document.querySelectorAll(".lane");

const teclasBase = document.querySelectorAll(".tecla-base");

const menuInicial = document.getElementById("menuInicial");

const desistirBtn = document.querySelector(".desistir-btn");

/* ===================================================== */
/* ================= CONFIGURAÇÕES ===================== */
/* ===================================================== */

const duracaoMusica = 333000;
const fimDasNotas = 324000;

let areaAcertoMin = 0;
let areaAcertoMax = 0;

function atualizarAreaAcerto(){

    const linha = document.querySelector(".linha-hit");

    const rect = linha.getBoundingClientRect();

    areaAcertoMin = rect.top - 95;

    areaAcertoMax = rect.top + 95;

}

window.addEventListener("resize", atualizarAreaAcerto);

function atualizarTudo(){

    atualizarAreaAcerto();

    const playerDiv = document.getElementById("player");

    if(playerDiv){

        playerDiv.style.width = "";

        playerDiv.style.height = "";

    }
}

window.addEventListener("load", () => {

    atualizarTudo();

    setTimeout(atualizarTudo, 300);

    setTimeout(atualizarTudo, 1000);

    setTimeout(atualizarTudo, 2000);
});

window.addEventListener("resize", atualizarTudo);

window.addEventListener("orientationchange", atualizarTudo);

/* ===================================================== */
/* ================= CONTROLE DE TEMPO ================= */
/* ===================================================== */

let timeoutsNotas = [];

let tempoPausadoInicio = 0;

let tempoTotalPausado = 0;

/* ===================================================== */
/* ================= MELHOR COMBO UI =================== */
/* ===================================================== */

const melhorComboTexto = document.createElement("div");

melhorComboTexto.id = "melhorCombo";

melhorComboTexto.style.position = "fixed";

melhorComboTexto.style.top = "75px";

melhorComboTexto.style.left = "50%";

melhorComboTexto.style.transform = "translateX(-50%)";

melhorComboTexto.style.fontSize = "18px";

melhorComboTexto.style.color = "rgba(255,255,255,0.7)";

melhorComboTexto.style.letterSpacing = "1px";

melhorComboTexto.style.textShadow = "0 0 10px rgba(255,255,255,0.35)";

melhorComboTexto.style.display = "none";

melhorComboTexto.style.zIndex = "999";

melhorComboTexto.innerText = "Melhor sequência: 0";

document.body.appendChild(melhorComboTexto);

/* ===================================================== */
/* ================= GERADOR DE NOTAS ================== */
/* ===================================================== */

const notas = [];

let tempoAtual = 1800;

const padroes = [

    ["d"],
    ["f"],
    ["j"],
    ["k"],

    ["d","f"],
    ["j","k"],
    ["d","j"],
    ["f","k"],

    ["d","f","j"],
    ["f","j","k"],
    ["d","j","k"],

    ["d","f","d"],
    ["j","k","j"],
    ["f","j","f"]

];

while(tempoAtual < fimDasNotas){

    const padrao =
    padroes[Math.floor(Math.random() * padroes.length)];

    for(const tecla of padrao){

        if(tempoAtual >= fimDasNotas){

            break;
        }

        notas.push({

            tempo: tempoAtual,

            tecla: tecla

        });

        /* Intro */
        if(tempoAtual < 35000){

            tempoAtual += 340;

        }

        /* Primeiro verso */
        else if(tempoAtual < 90000){

            tempoAtual += 285;

        }

        /* Primeiro refrão */
        else if(tempoAtual < 145000){

            tempoAtual += 225;

        }

        /* Parte intermediária */
        else if(tempoAtual < 220000){

            tempoAtual += 260;

        }

        /* Instrumental / clímax */
        else if(tempoAtual < 285000){

            tempoAtual += 215;

        }

        /* Final */
        else{

            tempoAtual += 240;

        }
    }

    /* Pequena pausa entre padrões */
    tempoAtual += 80;
}

console.log(
    "TOTAL DE NOTAS:",
    notas.length
);

/* ===================================================== */
/* ================= VARIÁVEIS DO JOGO ================= */
/* ===================================================== */

let combo = 0;

let melhorCombo = 0;

let jogoComecou = false;

/* ===================================================== */
/* ================= COMEÇAR O JOGO ==================== */
/* ===================================================== */

function iniciarJogo(){

    atualizarAreaAcerto();

    menuInicial.classList.add("sumir");

    desistirBtn.style.display = "block";

    pauseBtn.style.display = "block";

    comboTexto.style.display = "block";

    melhorComboTexto.style.display = "block";

    contador.style.display = "block";

    pista.style.display = "flex";

    let tempo = 5;

    contador.innerText = tempo;

    const intervalo = setInterval(() => {

        tempo--;

        contador.innerText = tempo;

        if(tempo <= 0){

            clearInterval(intervalo);

            contador.style.display = "none";

            jogoComecou = true;

            if(player){

                player.playVideo();
            }

            iniciarRitmo();
        }

    }, 1000);
}

/* ===================================================== */
/* ================= INICIAR RITMO ===================== */
/* ===================================================== */

function iniciarRitmo(){

    notas.forEach((nota) => {

        const timeout = setTimeout(() => {

            if(!jogoPausado){

                criarNota(nota.tecla);
            }

        }, nota.tempo);

        timeoutsNotas.push(timeout);
    });

    const timeoutFinal = setTimeout(() => {

        finalizarJogo();

    }, duracaoMusica);

    timeoutsNotas.push(timeoutFinal);
}

/* ===================================================== */
/* ================= FINALIZAR JOGO ==================== */
/* ===================================================== */

function finalizarJogo(){

    jogoComecou = false;

    pauseBtn.style.display = "none";

    desistirBtn.style.display = "none";

    if(player){

        player.stopVideo();
    }

    document.querySelectorAll(".nota").forEach((nota) => {

        nota.remove();
    });

    /* FIX: cap de 100% para evitar porcentagem absurda */
    const porcentagem =
    Math.min(
        100,
        Math.round((melhorCombo / notas.length) * 100)
    );

    let mensagem = "";

    if(porcentagem <= 25){

        mensagem = "Kagamine Rin: Poxa! Vamos tentar de novo?";
    }

    else if(porcentagem <= 50){

        mensagem = "Kagamine Rin: Aí sim! Tô gostando!";
    }

    else if(porcentagem <= 75){

        mensagem = "Kagamine Rin: Você é muito bom nisso!";
    }

    else{

        mensagem = "Kagamine Rin: OHHH HOHOHOHOHOHOHO! Agora sim!";
    }

    pista.style.display = "none";

    comboTexto.style.display = "none";

    melhorComboTexto.style.display = "none";

    const mensagemFinal =
    document.getElementById("mensagemFinal");

    const textoFinal =
    document.getElementById("textoFinal");

    textoFinal.innerText =

    mensagem +

    "\n\nPORCENTAGEM: " +
    porcentagem +
    "%" +

    "\n\nSEU MELHOR COMBO FOI: " +
    melhorCombo +

    "\nO MAX COMBO É DE: " +
    notas.length;

    mensagemFinal.style.display = "flex";
}

/* ===================================================== */
/* ================= CRIAR NOTA ======================== */
/* ===================================================== */

function criarNota(tecla){

    if(jogoPausado) return;

    let laneIndex = 0;

    if(tecla === "f") laneIndex = 1;

    if(tecla === "j") laneIndex = 2;

    if(tecla === "k") laneIndex = 3;

    const nota = document.createElement("div");

    nota.classList.add("nota");

    /* FIX: adicionada classe por tecla igual à Neru (nota-d, nota-f, etc.) */
    nota.classList.add("nota-" + tecla);

    nota.dataset.tecla = tecla;

    lanes[laneIndex].appendChild(nota);

    nota.addEventListener("animationend", () => {

        if(jogoPausado) return;

        if(nota.parentNode){

            nota.remove();

            erroVisual(tecla);

            perderCombo();
        }
    });
}

/* ===================================================== */
/* ================= COMBO ============================= */
/* ===================================================== */

function atualizarCombo(){

    comboTexto.innerText = "COMBO: " + combo;

    melhorComboTexto.innerText =
    "Melhor sequência: " + melhorCombo;
}

function perderCombo(){

    combo = 0;

    atualizarCombo();
}

/* ===================================================== */
/* ================= EFEITOS =========================== */
/* ===================================================== */

function iluminarTecla(letra){

    teclasBase.forEach((base) => {

        if(base.innerText.toLowerCase() === letra){

            base.style.background = "#00ff88";

            base.style.borderColor = "#00ff88";

            base.style.boxShadow =
            "0 0 20px #00ff88";

            setTimeout(() => {

                base.style.background = "";

                base.style.borderColor = "";

                base.style.boxShadow = "";

            }, 150);
        }
    });
}

function erroVisual(letra){

    teclasBase.forEach((base) => {

        if(base.innerText.toLowerCase() === letra){

            base.style.background = "red";

            base.style.borderColor = "red";

            base.style.boxShadow =
            "0 0 20px red";

            setTimeout(() => {

                base.style.background = "";

                base.style.borderColor = "";

                base.style.boxShadow = "";

            }, 150);
        }
    });
}

/* ===================================================== */
/* ================= DETECTAR TECLAS =================== */
/* ===================================================== */

window.addEventListener("keydown", (event) => {

    const tecla = event.key.toLowerCase();

    if(tecla === "p"){

        pausarJogo();

        return;
    }

    if(tecla === "e"){

        desistirJogo();

        return;
    }

    if(!jogoComecou || jogoPausado) return;

    const notasTela = document.querySelectorAll(".nota");

    let acertou = false;

    /* FIX: trocado forEach por for...of com break
       para garantir que só uma nota é acertada por tecla pressionada */
    for(const nota of notasTela){

        const posicao =
        nota.getBoundingClientRect().top;

        const teclaNota =
        nota.dataset.tecla;

        if(

            teclaNota === tecla &&

            posicao > areaAcertoMin &&

            posicao < areaAcertoMax

        ){

            nota.remove();

            combo++;

            if(combo > melhorCombo){

                melhorCombo = combo;
            }

            atualizarCombo();

            iluminarTecla(tecla);

            acertou = true;

            break; /* FIX: para no primeiro acerto */
        }
    }

    if(!acertou){

        perderCombo();

        erroVisual(tecla);
    }
});

/* ===================================================== */
/* ================= PAUSAR JOGO ======================= */
/* ===================================================== */

function pausarJogo(){

    if(!jogoComecou) return;

    jogoPausado = !jogoPausado;

    if(jogoPausado){

        if(player){

            player.pauseVideo();
        }

        document.querySelectorAll(".nota").forEach((nota) => {

            nota.style.animationPlayState = "paused";
        });

        tempoPausadoInicio = Date.now();

    } else{

        if(player){

            player.playVideo();
        }

        document.querySelectorAll(".nota").forEach((nota) => {

            nota.style.animationPlayState = "running";
        });

        tempoTotalPausado +=
        Date.now() - tempoPausadoInicio;
    }
}

/* ===================================================== */
/* ================= YOUTUBE PLAYER ==================== */
/* ===================================================== */

function onYouTubeIframeAPIReady(){

    player = new YT.Player("player", {

        height: "425",

        width: "720",

        videoId: "jrldXNpoaac",

        playerVars: {

            autoplay: 0,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            fs: 0
        },

        events: {

            onReady: () => {

                atualizarTudo();

                setTimeout(atualizarTudo, 500);

                setTimeout(atualizarTudo, 1500);
            }
        }

    });

    setTimeout(() => {

        atualizarAreaAcerto();

        window.dispatchEvent(new Event("resize"));

    }, 1000);
}

/* ===================================================== */
/* ================= VOLTAR MENU ======================= */
/* ===================================================== */

function voltarGame(){

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "game.html";

    }, 500);
}

/* ===================================================== */
/* ================= DESISTIR JOGO ===================== */
/* ===================================================== */

function desistirJogo(){

    jogoComecou = false;

    timeoutsNotas.forEach((timeout) => {

        clearTimeout(timeout);
    });

    if(player){

        player.stopVideo();
    }

    document.body.style.transition = "opacity 0.5s";

    document.body.style.opacity = 0;

    setTimeout(() => {

        window.location.href = "game.html";

    }, 500);
}