const parrots = [
    { id: "bobross", image: "img/bobrossparrot.gif", label: "Papagaio Bob Ross" },
    { id: "explody", image: "img/explodyparrot.gif", label: "Papagaio explosivo" },
    { id: "fiesta", image: "img/fiestaparrot.gif", label: "Papagaio dançarino" },
    { id: "metal", image: "img/metalparrot.gif", label: "Papagaio metaleiro" },
    { id: "revertit", image: "img/revertitparrot.gif", label: "Papagaio giratório" },
    { id: "triplets", image: "img/tripletsparrot.gif", label: "Papagaios trigêmeos" },
    { id: "unicorn", image: "img/unicornparrot.gif", label: "Papagaio unicórnio" }
];

const gameForm = document.querySelector("#game-form");
const cardCountSelect = document.querySelector("#card-count");
const board = document.querySelector(".cartas");
const movesElement = document.querySelector(".qtdade-jogadas");
const clockElement = document.querySelector(".relogio");
const statusElement = document.querySelector(".game-status");
const endGameElement = document.querySelector(".fim-jogo");
const finalScoreElement = document.querySelector(".final-score");
const playAgainButton = document.querySelector(".play-again");

let firstCard = null;
let secondCard = null;
let isBoardLocked = false;
let moves = 0;
let matchedPairs = 0;
let elapsedSeconds = 0;
let timerId = null;

function shuffle(items) {
    const shuffledItems = [...items];

    for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledItems[index], shuffledItems[randomIndex]] = [
            shuffledItems[randomIndex],
            shuffledItems[index]
        ];
    }

    return shuffledItems;
}

function createDeck(cardCount) {
    const selectedParrots = parrots.slice(0, cardCount / 2);
    return shuffle(selectedParrots.flatMap((parrot) => [parrot, parrot]));
}

function createCard(parrot, index) {
    const card = document.createElement("button");
    card.className = "carta";
    card.type = "button";
    card.dataset.parrot = parrot.id;
    card.dataset.cardIndex = String(index);
    card.setAttribute("aria-label", "Carta virada para baixo");
    card.innerHTML = `
        <span class="face face--cover" aria-hidden="true">
            <img src="img/front.png" alt="">
        </span>
        <span class="face face--parrot" aria-hidden="true">
            <img src="${parrot.image}" alt="">
        </span>
    `;
    card.addEventListener("click", () => selectCard(card, parrot.label));

    return card;
}

function updateScoreboard() {
    movesElement.textContent = String(moves);
    clockElement.textContent = `${elapsedSeconds}s`;
}

function stopTimer() {
    window.clearInterval(timerId);
    timerId = null;
}

function startTimer() {
    stopTimer();
    timerId = window.setInterval(() => {
        elapsedSeconds += 1;
        updateScoreboard();
    }, 1000);
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    isBoardLocked = false;
}

function finishGame() {
    stopTimer();
    statusElement.textContent = "Parabéns! Todos os pares foram encontrados.";
    finalScoreElement.textContent = `Você concluiu a partida em ${moves} jogadas e ${elapsedSeconds} segundos.`;
    endGameElement.hidden = false;
}

function resolveTurn() {
    const isMatch = firstCard.dataset.parrot === secondCard.dataset.parrot;

    if (isMatch) {
        firstCard.classList.add("is-matched");
        secondCard.classList.add("is-matched");
        firstCard.setAttribute("aria-label", "Par encontrado");
        secondCard.setAttribute("aria-label", "Par encontrado");
        matchedPairs += 1;
        statusElement.textContent = "Boa! Você encontrou um par.";

        if (matchedPairs === Number(cardCountSelect.value) / 2) {
            finishGame();
        }
    } else {
        firstCard.classList.remove("is-flipped");
        secondCard.classList.remove("is-flipped");
        firstCard.setAttribute("aria-label", "Carta virada para baixo");
        secondCard.setAttribute("aria-label", "Carta virada para baixo");
        statusElement.textContent = "Ainda não foi dessa vez. Tente outro par.";
    }

    resetTurn();
}

function selectCard(card, parrotLabel) {
    const isUnavailable = isBoardLocked
        || card === firstCard
        || card.classList.contains("is-matched");

    if (isUnavailable) {
        return;
    }

    card.classList.add("is-flipped");
    card.setAttribute("aria-label", parrotLabel);
    moves += 1;
    updateScoreboard();

    if (!firstCard) {
        firstCard = card;
        statusElement.textContent = "Agora escolha a segunda carta.";
        return;
    }

    secondCard = card;
    isBoardLocked = true;
    window.setTimeout(resolveTurn, 700);
}

function startGame(cardCount) {
    stopTimer();
    resetTurn();
    moves = 0;
    matchedPairs = 0;
    elapsedSeconds = 0;
    endGameElement.hidden = true;
    statusElement.textContent = "Vire duas cartas para encontrar um par.";
    board.style.setProperty("--board-columns", String(cardCount / 2));
    board.replaceChildren(...createDeck(cardCount).map(createCard));
    updateScoreboard();
    startTimer();
}

gameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    startGame(Number(cardCountSelect.value));
});

playAgainButton.addEventListener("click", () => {
    startGame(Number(cardCountSelect.value));
});

startGame(Number(cardCountSelect.value));
