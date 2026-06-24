// ============================================================================
// Parrot Card Game
// ----------------------------------------------------------------------------
// A simple memory matching game. The whole flow (choosing the number of cards,
// winning, restarting) runs through in-page screens instead of window.prompt /
// alert, so it works reliably and looks consistent on mobile devices.
// ============================================================================

// Card catalogue: 7 unique parrots (so the board supports up to 14 cards).
const cartas = [
    { nome: "img/bobrossparrot.gif", id: 0 },
    { nome: "img/explodyparrot.gif", id: 1 },
    { nome: "img/fiestaparrot.gif", id: 2 },
    { nome: "img/metalparrot.gif", id: 3 },
    { nome: "img/revertitparrot.gif", id: 4 },
    { nome: "img/tripletsparrot.gif", id: 5 },
    { nome: "img/unicornparrot.gif", id: 6 },
];

// ---- Game state ------------------------------------------------------------
let cartasEmJogo = [];
let primeiraCarta = null;
let segundaCarta = null;
let qtdadeJogadas = 0;
let qtdadeParesAbertos = 0;
let clicouDuasCartas = false;
let numCartas = 0;

// ---- Timer state -----------------------------------------------------------
let intervalo = null;
let timer = 0;

// ---- DOM references --------------------------------------------------------
const elTabuleiro = document.querySelector(".cartas");
const elJogadas = document.querySelector(".qtdade-jogadas");
const elRelogio = document.querySelector(".relogio");
const telaInicial = document.querySelector("#tela-inicial");
const telaFim = document.querySelector("#tela-fim");
const elResultado = document.querySelector(".resultado");
const btnReiniciar = document.querySelector(".reiniciar");

// ---- Wiring ----------------------------------------------------------------
// Start screen: each option button carries its card count in data-cards.
document.querySelectorAll(".option").forEach((botao) => {
    botao.addEventListener("click", () => {
        numCartas = parseInt(botao.dataset.cards, 10);
        iniciarJogo();
    });
});

btnReiniciar.addEventListener("click", voltarParaInicio);
document.querySelector(".jogar-novamente").addEventListener("click", voltarParaInicio);

// Keyboard support: flip a focused card with Enter or Space.
elTabuleiro.addEventListener("keydown", (evento) => {
    if (evento.key !== "Enter" && evento.key !== " ") return;
    const carta = evento.target.closest(".carta");
    if (!carta) return;
    evento.preventDefault();
    selecionarCarta(carta);
});

// Show the initial counters straight away (start screen is visible by default).
atualizarQtdadeJogadas();
atualizarRelogio();

// ---- Game flow -------------------------------------------------------------

// Starts a brand new game with the chosen number of cards.
function iniciarJogo() {
    limparVariaveis();
    esconder(telaInicial);
    esconder(telaFim);
    btnReiniciar.hidden = false;
    geraCartasAleatorias();
    montarJogo();
    iniciarRelogio();
}

// Returns to the start screen so the player can pick a new size.
function voltarParaInicio() {
    limparVariaveis();
    btnReiniciar.hidden = true;
    esconder(telaFim);
    mostrar(telaInicial);
}

// Resets every piece of game state and clears the board.
function limparVariaveis() {
    cartasEmJogo = [];
    primeiraCarta = null;
    segundaCarta = null;
    qtdadeJogadas = 0;
    qtdadeParesAbertos = 0;
    clicouDuasCartas = false;

    pararRelogio();
    timer = 0;

    atualizarQtdadeJogadas();
    atualizarRelogio();
    elTabuleiro.innerHTML = "";
}

// Builds the deck (one pair per parrot) and shuffles it with Fisher–Yates.
function geraCartasAleatorias() {
    const baralho = [];
    for (let i = 0; i < numCartas / 2; i++) {
        baralho.push(cartas[i], cartas[i]);
    }
    cartasEmJogo = embaralhar(baralho);
}

// Returns a shuffled copy of the given list (Fisher–Yates).
function embaralhar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

// Renders the chosen cards onto the board.
function montarJogo() {
    elTabuleiro.innerHTML = cartasEmJogo
        .map((carta) => renderizarCarta(carta.nome))
        .join("");
}

// Builds the HTML for a single (face-down) card.
function renderizarCarta(caminhoImg) {
    return `
    <div class="carta" data-identifier="card" role="button" tabindex="0"
         aria-label="Carta virada para baixo" onclick="selecionarCarta(this)">
        <div class="frente face" data-identifier="back-face">
            <img src="img/front.png" alt="">
        </div>
        <div class="verso face" data-identifier="front-face">
            <img src="${caminhoImg}" alt="Papagaio">
        </div>
    </div>`;
}

// Handles a click/keypress on a card.
function selecionarCarta(cartaClicada) {
    if (clicouDuasCartas) return;                       // wait for the pair check
    if (cartaClicada.classList.contains("acertou")) return; // already matched
    if (cartaClicada === primeiraCarta) return;         // same card clicked twice

    virar(cartaClicada);

    if (primeiraCarta === null) {
        primeiraCarta = cartaClicada;
        registrarJogada();
        return;
    }

    segundaCarta = cartaClicada;
    registrarJogada();
    clicouDuasCartas = true;
    setTimeout(validarPar, 900);
}

// Checks whether the two selected cards match, and ends the game once solved.
function validarPar() {
    // Guard against a restart happening during the timeout window.
    if (!primeiraCarta || !segundaCarta) {
        clicouDuasCartas = false;
        return;
    }

    if (primeiraCarta.isEqualNode(segundaCarta)) {
        primeiraCarta.classList.add("acertou");
        segundaCarta.classList.add("acertou");
        qtdadeParesAbertos += 1;

        if (qtdadeParesAbertos === numCartas / 2) {
            finalizarJogo();
        }
    } else {
        virar(primeiraCarta);
        virar(segundaCarta);
    }

    primeiraCarta = null;
    segundaCarta = null;
    clicouDuasCartas = false;
}

// Flips a card (toggles both faces) and keeps its aria-label in sync.
function virar(carta) {
    carta.querySelector(".frente").classList.toggle("face-frente-virada");
    carta.querySelector(".verso").classList.toggle("face-verso-virada");

    const viradaParaCima = carta
        .querySelector(".frente")
        .classList.contains("face-frente-virada");
    carta.setAttribute(
        "aria-label",
        viradaParaCima ? "Carta virada para cima" : "Carta virada para baixo"
    );
}

// Shows the win screen with the final stats.
function finalizarJogo() {
    pararRelogio();
    elResultado.textContent =
        `Você encontrou todos os pares em ${qtdadeJogadas} jogadas e ${timer} segundos!`;
    mostrar(telaFim);
}

// ---- Counters & timer ------------------------------------------------------
function registrarJogada() {
    qtdadeJogadas += 1;
    atualizarQtdadeJogadas();
}

function atualizarQtdadeJogadas() {
    elJogadas.textContent = qtdadeJogadas;
}

function iniciarRelogio() {
    pararRelogio();
    timer = 0;
    atualizarRelogio();
    intervalo = setInterval(() => {
        timer += 1;
        atualizarRelogio();
    }, 1000);
}

function pararRelogio() {
    if (intervalo !== null) {
        clearInterval(intervalo);
        intervalo = null;
    }
}

function atualizarRelogio() {
    elRelogio.textContent = `${timer} segundos`;
}

// ---- Small UI helpers ------------------------------------------------------
function mostrar(elemento) {
    elemento.hidden = false;
}

function esconder(elemento) {
    elemento.hidden = true;
}
