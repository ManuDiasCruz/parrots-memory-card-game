/* ============================================================
   Parrot Card Game — game logic
   A memory matching game. The start and victory screens use
   in-page UI (no blocking native prompt/alert), which behaves
   far better on mobile and keeps the page interactive. The core
   matching/shuffle logic is unchanged from the original.
   ============================================================ */

// Catálogo de cartas (cada papagaio pode formar um par)
const cartas = [
    { nome: "img/bobrossparrot.gif",  id: 0 },
    { nome: "img/explodyparrot.gif",  id: 1 },
    { nome: "img/fiestaparrot.gif",   id: 2 },
    { nome: "img/metalparrot.gif",    id: 3 },
    { nome: "img/revertitparrot.gif", id: 4 },
    { nome: "img/tripletsparrot.gif", id: 5 },
    { nome: "img/unicornparrot.gif",  id: 6 },
];

// Estado do jogo
let cartasEmJogo = [];
let primeiraCarta = null;
let segundaCarta = null;
let qtdadeJogadas = 0;
let qtdadeParesAbertos = 0;
let clicouDuasCartas = false;
let numCartas = 0;

// Cronômetro
let intervalo = null;
let timer = 0;

// Referências de DOM
const elTabuleiro  = document.querySelector(".cartas");
const elJogadas    = document.querySelector(".qtdade-jogadas");
const elRelogio    = document.querySelector(".relogio");
const telaInicial  = document.querySelector("#tela-inicial");
const telaVitoria  = document.querySelector("#tela-vitoria");
const elResultado  = document.querySelector(".resultado");
const btnReiniciar = document.querySelector(".btn-reiniciar");

// ---- Ligações da interface ----------------------------------------------

// Botões de quantidade de cartas (substituem o prompt nativo)
document.querySelectorAll(".btn-opcao").forEach((botao) => {
    botao.addEventListener("click", () => iniciarJogo(botao.dataset.cartas));
});

// "Jogar novamente" e "Reiniciar" voltam para a tela de escolha
document.querySelector("#btn-jogar-novamente").addEventListener("click", abrirTelaInicial);
btnReiniciar.addEventListener("click", abrirTelaInicial);

// ---- Fluxo do jogo -------------------------------------------------------

// Mostra a tela inicial de escolha de cartas
function abrirTelaInicial() {
    pararCronometro();
    telaVitoria.hidden = true;
    telaInicial.hidden = false;
    btnReiniciar.hidden = true;
}

// Inicia um novo jogo com a quantidade escolhida
function iniciarJogo(numero) {
    numCartas = validarQtdadeCartas(numero);
    limparVariaveis();
    geraCartasAleatorias();
    montarJogo();
    atualizarQtdadeJogadas();
    iniciarCronometro();
    telaInicial.hidden = true;
    telaVitoria.hidden = true;
    btnReiniciar.hidden = false;
}

// Garante um número par entre 4 e 14 (os botões já só oferecem valores válidos)
function validarQtdadeCartas(numero) {
    let n = parseInt(numero, 10);
    if (isNaN(n) || n < 4) n = 4;
    if (n > 14) n = 14;
    if (n % 2 !== 0) n -= 1;
    return n;
}

// Reseta o estado e limpa o tabuleiro
function limparVariaveis() {
    cartasEmJogo = [];
    primeiraCarta = null;
    segundaCarta = null;
    qtdadeJogadas = 0;
    qtdadeParesAbertos = 0;
    clicouDuasCartas = false;
    elTabuleiro.innerHTML = "";
}

// Gera o array de cartas em jogo (pares embaralhados) — Fisher-Yates
function geraCartasAleatorias() {
    let list = [];
    for (let i = 0; i < (numCartas / 2); i++) {
        list.push(i);
    }

    let randomNumber;
    let tmp;
    for (let i = list.length; i;) {
        randomNumber = Math.random() * i-- | 0;
        tmp = list[randomNumber];
        list[randomNumber] = list[i];
        list[i] = tmp;
        cartasEmJogo.push(cartas[list[i]]);
    }

    for (let i = list.length; i;) {
        randomNumber = Math.random() * i-- | 0;
        tmp = list[randomNumber];
        list[randomNumber] = list[i];
        list[i] = tmp;
        cartasEmJogo.push(cartas[list[i]]);
    }
}

// HTML de uma carta (frente = capa, verso = papagaio)
function renderizarCarta(caminhoImg) {
    return `
    <div class="carta" data-identifier="card" onclick="selecionarCarta(this)">
        <div class="frente face" data-identifier="back-face">
            <img src="img/front.png" alt="Carta virada para baixo">
        </div>
        <div class="verso face" data-identifier="front-face">
            <img src="${caminhoImg}" alt="Papagaio">
        </div>
    </div>`;
}

// Monta todas as cartas no tabuleiro (uma única atribuição ao DOM)
function montarJogo() {
    let html = "";
    for (let i = 0; i < numCartas; i++) {
        html += renderizarCarta(cartasEmJogo[i].nome);
    }
    elTabuleiro.innerHTML = html;
}

// Vira a carta (alterna frente/verso)
function desvirar(cartaClicada) {
    cartaClicada.querySelector(".frente").classList.toggle("face-frente-virada");
    cartaClicada.querySelector(".verso").classList.toggle("face-verso-virada");
}

function atualizarQtdadeJogadas() {
    elJogadas.textContent = qtdadeJogadas;
}

// Trata o clique nas cartas
function selecionarCarta(cartaClicada) {
    // ignora se já há duas cartas viradas, se clicou na mesma carta ou num par já aberto
    if (clicouDuasCartas) return;
    if (cartaClicada === primeiraCarta) return;
    if (cartaClicada.classList.contains("par-aberto")) return;

    if (primeiraCarta === null) {
        primeiraCarta = cartaClicada;
        qtdadeJogadas += 1;
        atualizarQtdadeJogadas();
        desvirar(cartaClicada);
    } else {
        desvirar(cartaClicada);
        segundaCarta = cartaClicada;
        qtdadeJogadas += 1;
        atualizarQtdadeJogadas();
        clicouDuasCartas = true;
        setTimeout(validarPar, 1000);
    }
}

// Valida se o par é igual; encerra o jogo quando todos os pares abrem
function validarPar() {
    if (primeiraCarta.isEqualNode(segundaCarta)) {
        primeiraCarta.classList.add("par-aberto");
        segundaCarta.classList.add("par-aberto");
        primeiraCarta = null;
        segundaCarta = null;
        qtdadeParesAbertos += 1;
        if (qtdadeParesAbertos === (numCartas / 2)) {
            finalizarJogo();
        }
    } else {
        desvirar(primeiraCarta);
        desvirar(segundaCarta);
        primeiraCarta = null;
        segundaCarta = null;
    }
    clicouDuasCartas = false;
}

// Exibe a tela de vitória
function finalizarJogo() {
    pararCronometro();
    elResultado.textContent =
        `Você completou o jogo em ${qtdadeJogadas} jogadas e ${timer} segundos!`;
    telaVitoria.hidden = false;
    btnReiniciar.hidden = true;
}

// ---- Cronômetro ----------------------------------------------------------

function iniciarCronometro() {
    pararCronometro();
    timer = 0;
    elRelogio.textContent = `${timer} segundos`;
    intervalo = setInterval(aumentarContagem, 1000);
}

function aumentarContagem() {
    timer += 1;
    elRelogio.textContent = `${timer} segundos`;
}

function pararCronometro() {
    if (intervalo !== null) {
        clearInterval(intervalo);
        intervalo = null;
    }
}
