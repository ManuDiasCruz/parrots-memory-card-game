// Criação das cartas como objeto
const carta0 = {nome: "img/bobrossparrot.gif", id: 0}
const carta1 = {nome: "img/explodyparrot.gif", id: 1}
const carta2 = {nome: "img/fiestaparrot.gif", id: 2}
const carta3 = {nome: "img/metalparrot.gif", id: 3}
const carta4 = {nome: "img/revertitparrot.gif", id: 4}
const carta5 = {nome: "img/tripletsparrot.gif", id: 5}
const carta6 = {nome: "img/unicornparrot.gif", id: 6}

// Criação de um array com todos os objetos cartas
const cartas = []
cartas.push(carta0);
cartas.push(carta1);
cartas.push(carta2);
cartas.push(carta3);
cartas.push(carta4);
cartas.push(carta5);
cartas.push(carta6);

// Vetor para guardar as cartas que estão em jogo
let cartasEmJogo = [];

// variáveis globais usadas para auxilixar o controle do jogo
let primeiraCarta = null;
let segundaCarta = null;

let qtdadeJogadas = 0;
let qtdadeParesAbertos = 0;
let clicouDuasCartas = false;

// Quantidade de cartas escolhida pelo jogador na tela inicial
let numCartas = 0;

// Variáveis usadas para a contagem do tempo de jogo
let intervalo = null;
let timer = 0;

// Referências aos elementos da interface
const elCartas = document.querySelector(".cartas");
const elJogadas = document.querySelector(".qtdade-jogadas");
const relogio = document.querySelector(".relogio");
const overlayInicio = document.getElementById("overlay-inicio");
const overlayFim = document.getElementById("overlay-fim");

// A tela inicial substitui o antigo prompt() bloqueante: o jogador escolhe
// a quantidade de cartas clicando em um dos botões (sempre um número par
// válido entre 4 e 14), o que dispensa a validação manual antiga.
document.querySelectorAll("[data-cartas]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        iniciarJogo(parseInt(botao.dataset.cartas, 10));
    });
});

// Botão "Jogar novamente" da tela de fim de jogo: volta para a tela inicial
document.getElementById("btn-jogar-novamente").addEventListener("click", function () {
    overlayFim.hidden = true;
    overlayInicio.hidden = false;
});

// Função usada para iniciar um novo jogo com a quantidade de cartas escolhida
function iniciarJogo(quantidade){
    numCartas = quantidade;
    limparVariaveis();
    geraCartasAleatorias();
    montarJogo();
    overlayInicio.hidden = true;
    overlayFim.hidden = true;
    iniciarRelogio();
}

// Função usada para limpar as variáveis globais e o tabuleiro
function limparVariaveis(){
    cartasEmJogo = [];
    primeiraCarta = null;
    segundaCarta = null;

    qtdadeJogadas = 0;
    qtdadeParesAbertos = 0;
    clicouDuasCartas = false;

    pararRelogio();
    timer = 0;

    elCartas.innerHTML = "";
    atualizarQtdadeJogadas();
    relogio.textContent = "0 segundos";
}

// Função usada para gerar um array contendo pares das cartas do jogo
// aleatoriamente em um array :cartasEmJogo:
function geraCartasAleatorias(){
    // Algoritmo de embaralhamento de Fisher-Yates
    let list = [];
    for(let i=0; i<(numCartas/2); i++){
        list.push(i);
    }

    let randomNumber;
    let tmp;
    for (let i = list.length; i;) {
        randomNumber = Math.random() * i-- | 0;
        tmp = list[randomNumber];
        // troca o número aleatório pelo atual
        list[randomNumber] = list[i];
        // troca o atual pelo aleatório
        list[i] = tmp;
        cartasEmJogo.push(cartas[list[i]]);
    }

    for (let i = list.length; i;) {
        randomNumber = Math.random() * i-- | 0;
        tmp = list[randomNumber];
        // troca o número aleatório pelo atual
        list[randomNumber] = list[i];
        // troca o atual pelo aleatório
        list[i] = tmp;
        cartasEmJogo.push(cartas[list[i]]);
    }
}

// Função para criar a div que será renderizada na tela com as imagesn da carta
function renderizarCarta(caminhoImg){
    const div = `
    <div class="carta" data-identifier="card" onclick="selecionarCarta(this)">
        <div class="frente face" data-identifier="back-face">
            <img src="img/front.png" alt="">
        </div>
        <div class="verso face" data-identifier="front-face">
            <img src=${caminhoImg} alt="">
        </div>
    </div>
    `;
    return div;

}

// Função usada para virar a carta deixando o conteúdo da carta fora de vista
function desvirar(cartaClicada){
    cartaClicada.querySelector(".frente").classList.toggle("face-frente-virada");
    cartaClicada.querySelector(".verso").classList.toggle("face-verso-virada");
}

function atualizarQtdadeJogadas(){
    elJogadas.textContent = qtdadeJogadas;
}

// Função usada para tratar o clique nas cartas
function selecionarCarta(cartaClicada) {
    if(clicouDuasCartas == false){
        if(primeiraCarta === null) {
            primeiraCarta = cartaClicada;
            qtdadeJogadas+=1;
            atualizarQtdadeJogadas();
            cartaClicada.querySelector(".frente").classList.toggle("face-frente-virada");
            cartaClicada.querySelector(".verso").classList.toggle("face-verso-virada");
        } else {
            cartaClicada.querySelector(".frente").classList.toggle("face-frente-virada");
            cartaClicada.querySelector(".verso").classList.toggle("face-verso-virada");
            segundaCarta = cartaClicada;
            qtdadeJogadas+=1;
            atualizarQtdadeJogadas();
            clicouDuasCartas = true;

            setTimeout(validarPar, 1000);
        }
    }
}

// Função usada para validar se o par de cartas selecionadas são iguais ou não
// bem como para encerra o jogo
function validarPar(){
    if (primeiraCarta.isEqualNode(segundaCarta)){
        primeiraCarta = null;
        segundaCarta = null;
        qtdadeParesAbertos += 1;
        if(qtdadeParesAbertos == (numCartas/2)){
            finalizarJogo();
        }

    }else{
        desvirar(primeiraCarta);
        desvirar(segundaCarta);
        primeiraCarta = null;
        segundaCarta = null;
    }
    clicouDuasCartas = false;
}

// Função usada para encerrar o jogo e exibir a tela de fim de jogo com as
// estatísticas da partida (substitui o antigo alert()/prompt()).
function finalizarJogo(){
    pararRelogio();
    document.querySelector(".fim-jogadas").textContent = qtdadeJogadas;
    document.querySelector(".fim-tempo").textContent = timer;
    overlayFim.hidden = false;
}

// Função para montar as cartas do jogo na tela
function montarJogo(){
    let html = "";
    for (let i=0; i<numCartas; i++){
        const carta = cartasEmJogo[i];
        html += renderizarCarta(carta.nome);
    }
    elCartas.innerHTML = html;
}

// Funções para controlar a contagem do tempo de jogo
function iniciarRelogio(){
    pararRelogio();
    timer = 0;
    relogio.textContent = "0 segundos";
    intervalo = setInterval(function () {
        timer += 1;
        relogio.textContent = timer + " segundos";
    }, 1000);
}

function pararRelogio(){
    if (intervalo !== null){
        clearInterval(intervalo);
        intervalo = null;
    }
}
