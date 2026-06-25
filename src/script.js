const cardCatalog = [
    { id: "bobross", image: "img/bobrossparrot.gif" },
    { id: "explody", image: "img/explodyparrot.gif" },
    { id: "fiesta", image: "img/fiestaparrot.gif" },
    { id: "metal", image: "img/metalparrot.gif" },
    { id: "revertit", image: "img/revertitparrot.gif" },
    { id: "triplets", image: "img/tripletsparrot.gif" },
    { id: "unicorn", image: "img/unicornparrot.gif" },
];

const board = document.querySelector(".cartas");
const setupForm = document.querySelector("#game-setup");
const cardCountSelect = document.querySelector("#card-count");
const movesDisplay = document.querySelector(".qtdade-jogadas");
const timerDisplay = document.querySelector(".relogio");
const statusDisplay = document.querySelector("#game-status");
const endGamePanel = document.querySelector(".fim-jogo");
const resultDisplay = document.querySelector(".game-result");
const playAgainButton = document.querySelector(".play-again");

const state = {
    cardCount: 6,
    deck: [],
    firstCard: null,
    secondCard: null,
    moves: 0,
    matchedPairs: 0,
    locked: false,
    seconds: 0,
    timerId: null,
};

function shuffle(items) {
    const shuffledItems = [...items];

    for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledItems[index], shuffledItems[randomIndex]] = [
            shuffledItems[randomIndex],
            shuffledItems[index],
        ];
    }

    return shuffledItems;
}

function createDeck(cardCount) {
    const selectedCards = cardCatalog.slice(0, cardCount / 2);
    const pairs = selectedCards.flatMap((card) => [
        { ...card, uniqueId: `${card.id}-a` },
        { ...card, uniqueId: `${card.id}-b` },
    ]);

    return shuffle(pairs);
}

function getDesktopColumnCount(cardCount) {
    if (cardCount <= 6) return cardCount;
    return Math.ceil(cardCount / 2);
}

function renderBoard() {
    board.style.setProperty("--columns", getDesktopColumnCount(state.cardCount));
    board.innerHTML = state.deck.map((card, index) => `
        <button
            class="carta"
            type="button"
            data-identifier="card"
            data-card-id="${card.uniqueId}"
            data-pair-id="${card.id}"
            aria-label="Carta ${index + 1} virada para baixo"
        >
            <span class="carta__inner">
                <span class="frente face" data-identifier="back-face">
                    <img src="img/front.png" alt="" aria-hidden="true">
                </span>
                <span class="verso face" data-identifier="front-face">
                    <img src="${card.image}" alt="" aria-hidden="true">
                </span>
            </span>
        </button>
    `).join("");
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
}

function updateScoreboard() {
    movesDisplay.textContent = state.moves;
    timerDisplay.textContent = formatTime(state.seconds);
}

function startTimer() {
    window.clearInterval(state.timerId);
    state.timerId = window.setInterval(() => {
        state.seconds += 1;
        timerDisplay.textContent = formatTime(state.seconds);
    }, 1000);
}

function resetTurn() {
    state.firstCard = null;
    state.secondCard = null;
    state.locked = false;
}

function setCardFaceUp(card, isFaceUp) {
    card.classList.toggle("is-flipped", isFaceUp);
    const position = Array.from(board.children).indexOf(card) + 1;
    card.setAttribute(
        "aria-label",
        `Carta ${position} ${isFaceUp ? "virada para cima" : "virada para baixo"}`,
    );
}

function finishGame() {
    window.clearInterval(state.timerId);
    state.timerId = null;
    resultDisplay.textContent = `Você terminou em ${state.moves} jogadas e ${formatTime(state.seconds)}.`;
    endGamePanel.hidden = false;
    statusDisplay.textContent = "Parabéns! Partida concluída.";
}

function resolveTurn() {
    const isMatch = state.firstCard.dataset.pairId === state.secondCard.dataset.pairId;

    if (isMatch) {
        [state.firstCard, state.secondCard].forEach((card) => {
            card.classList.add("is-matched");
            card.disabled = true;
            card.setAttribute("aria-label", `${card.getAttribute("aria-label")}, par encontrado`);
        });
        state.matchedPairs += 1;
        statusDisplay.textContent = "Par encontrado! Continue jogando.";

        if (state.matchedPairs === state.cardCount / 2) {
            finishGame();
        }
    } else {
        setCardFaceUp(state.firstCard, false);
        setCardFaceUp(state.secondCard, false);
        statusDisplay.textContent = "Ainda não foi dessa vez. Tente novamente.";
    }

    resetTurn();
}

function selectCard(card) {
    if (
        state.locked
        || card.classList.contains("is-flipped")
        || card.classList.contains("is-matched")
    ) {
        return;
    }

    setCardFaceUp(card, true);
    state.moves += 1;
    updateScoreboard();

    if (!state.firstCard) {
        state.firstCard = card;
        statusDisplay.textContent = "Agora escolha a segunda carta.";
        return;
    }

    state.secondCard = card;
    state.locked = true;
    window.setTimeout(resolveTurn, 650);
}

function startGame(cardCount = state.cardCount) {
    window.clearInterval(state.timerId);
    state.cardCount = Number(cardCount);
    state.deck = createDeck(state.cardCount);
    state.firstCard = null;
    state.secondCard = null;
    state.moves = 0;
    state.matchedPairs = 0;
    state.locked = false;
    state.seconds = 0;
    state.timerId = null;

    endGamePanel.hidden = true;
    statusDisplay.textContent = "Vire duas cartas para encontrar um par.";
    updateScoreboard();
    renderBoard();
    startTimer();
}

setupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    startGame(cardCountSelect.value);
});

board.addEventListener("click", (event) => {
    const selectedCard = event.target.closest(".carta");
    if (selectedCard) selectCard(selectedCard);
});

playAgainButton.addEventListener("click", () => startGame());

startGame(Number(cardCountSelect.value));
