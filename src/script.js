const CARTAS_DISPONIVEIS = [
    { nome: "img/bobrossparrot.gif", id: 0 },
    { nome: "img/explodyparrot.gif", id: 1 },
    { nome: "img/fiestaparrot.gif", id: 2 },
    { nome: "img/metalparrot.gif", id: 3 },
    { nome: "img/revertitparrot.gif", id: 4 },
    { nome: "img/tripletsparrot.gif", id: 5 },
    { nome: "img/unicornparrot.gif", id: 6 }
];

const tabuleiro = document.querySelector(".cartas");
const elementoJogadas = document.querySelector(".qtdade-jogadas");
const relogio = document.querySelector(".relogio");
const mensagemFinal = document.querySelector(".fim-jogo");

let cartasEmJogo = [];
let primeiraCarta = null;
let segundaCarta = null;
let qtdadeJogadas = 0;
let qtdadeParesAbertos = 0;
let tabuleiroBloqueado = false;
let intervalo = null;
let timer = 0;

const quantidadeDaUrl = Number.parseInt(new URLSearchParams(window.location.search).get("cards"), 10);
let numCartas = quantidadeCartasValida(quantidadeDaUrl)
    ? quantidadeDaUrl
    : 12;
iniciarJogo();

function quantidadeCartasValida(quantidade) {
    return quantidade >= 4 && quantidade <= 14 && quantidade % 2 === 0;
}

function solicitarQuantidadeCartas() {
    let quantidade;

    do {
        quantidade = Number.parseInt(
            prompt("Com quantas cartas você quer jogar? Escolha um número par entre 4 e 14."),
            10
        );
    } while (!quantidadeCartasValida(quantidade));

    return quantidade;
}

function iniciarJogo() {
    limparVariaveis();
    cartasEmJogo = gerarCartasAleatorias(numCartas);
    montarJogo();
    iniciarRelogio();
}

function limparVariaveis() {
    primeiraCarta = null;
    segundaCarta = null;
    qtdadeJogadas = 0;
    qtdadeParesAbertos = 0;
    tabuleiroBloqueado = false;
    timer = 0;

    window.clearInterval(intervalo);
    intervalo = null;
    tabuleiro.innerHTML = "";
    mensagemFinal.textContent = "";
    atualizarQtdadeJogadas();
    atualizarRelogio();
}

function gerarCartasAleatorias(quantidade) {
    const pares = CARTAS_DISPONIVEIS.slice(0, quantidade / 2);
    return embaralhar([...pares, ...pares]);
}

function embaralhar(lista) {
    const listaEmbaralhada = [...lista];

    for (let indice = listaEmbaralhada.length - 1; indice > 0; indice -= 1) {
        const indiceAleatorio = Math.floor(Math.random() * (indice + 1));
        [listaEmbaralhada[indice], listaEmbaralhada[indiceAleatorio]] = [
            listaEmbaralhada[indiceAleatorio],
            listaEmbaralhada[indice]
        ];
    }

    return listaEmbaralhada;
}

function renderizarCarta(carta) {
    return `
        <button
            class="carta"
            type="button"
            data-card-id="${carta.id}"
            aria-label="Carta virada para baixo"
        >
            <span class="frente face" data-identifier="back-face">
                <img src="img/front.png" alt="" aria-hidden="true">
            </span>
            <span class="verso face" data-identifier="front-face">
                <img src="${carta.nome}" alt="" aria-hidden="true">
            </span>
        </button>
    `;
}

function montarJogo() {
    tabuleiro.innerHTML = cartasEmJogo.map(renderizarCarta).join("");

    tabuleiro.querySelectorAll(".carta").forEach((carta) => {
        carta.addEventListener("click", () => selecionarCarta(carta));
    });
}

function virarCarta(carta, mostrarVerso) {
    carta.querySelector(".frente").classList.toggle("face-frente-virada", mostrarVerso);
    carta.querySelector(".verso").classList.toggle("face-verso-virada", mostrarVerso);
    carta.setAttribute("aria-label", mostrarVerso ? "Carta revelada" : "Carta virada para baixo");
}

function selecionarCarta(cartaClicada) {
    if (tabuleiroBloqueado || cartaClicada === primeiraCarta || cartaClicada.disabled) {
        return;
    }

    virarCarta(cartaClicada, true);
    qtdadeJogadas += 1;
    atualizarQtdadeJogadas();

    if (primeiraCarta === null) {
        primeiraCarta = cartaClicada;
        return;
    }

    segundaCarta = cartaClicada;
    tabuleiroBloqueado = true;
    window.setTimeout(validarPar, 700);
}

function validarPar() {
    const formouPar = primeiraCarta.dataset.cardId === segundaCarta.dataset.cardId;

    if (formouPar) {
        [primeiraCarta, segundaCarta].forEach((carta) => {
            carta.disabled = true;
            carta.setAttribute("aria-label", "Par encontrado");
        });
        qtdadeParesAbertos += 1;
    } else {
        virarCarta(primeiraCarta, false);
        virarCarta(segundaCarta, false);
    }

    primeiraCarta = null;
    segundaCarta = null;
    tabuleiroBloqueado = false;

    if (qtdadeParesAbertos === numCartas / 2) {
        finalizarJogo();
    }
}

function finalizarJogo() {
    window.clearInterval(intervalo);
    intervalo = null;

    alert(`Você ganhou em ${qtdadeJogadas} jogadas e ${timer} segundos!`);
    const novoJogo = prompt("Quer começar um novo jogo? Digite sim ou não.");

    if (novoJogo?.trim().toLowerCase() === "sim") {
        numCartas = solicitarQuantidadeCartas();
        iniciarJogo();
        return;
    }

    mensagemFinal.textContent = "FIM DE JOGO!";
}

function atualizarQtdadeJogadas() {
    elementoJogadas.textContent = qtdadeJogadas;
}

function atualizarRelogio() {
    relogio.textContent = `${timer}s`;
}

function iniciarRelogio() {
    atualizarRelogio();
    intervalo = window.setInterval(() => {
        timer += 1;
        atualizarRelogio();
    }, 1000);
}
