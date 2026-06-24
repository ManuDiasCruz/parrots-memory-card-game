const parrots = [
    { id: "bobross", image: "img/bobrossparrot.gif", alt: "Papagaio pintor" },
    { id: "explody", image: "img/explodyparrot.gif", alt: "Papagaio explodindo em confetes" },
    { id: "fiesta", image: "img/fiestaparrot.gif", alt: "Papagaio dançando" },
    { id: "metal", image: "img/metalparrot.gif", alt: "Papagaio metaleiro" },
    { id: "revertit", image: "img/revertitparrot.gif", alt: "Papagaio girando" },
    { id: "triplets", image: "img/tripletsparrot.gif", alt: "Trio de papagaios" },
    { id: "unicorn", image: "img/unicornparrot.gif", alt: "Papagaio unicórnio" },
];

const setupForm = document.querySelector("#game-setup");
const cardCountSelect = document.querySelector("#card-count");
const cardsContainer = document.querySelector("#cards");
const moveCountElement = document.querySelector(".move-count");
const timerElement = document.querySelector(".timer");
const statusElement = document.querySelector("#game-status");
const gameCompleteElement = document.querySelector("#game-complete");
const finalScoreElement = document.querySelector(".final-score");
const playAgainButton = document.querySelector(".play-again");

let firstCard = null;
let secondCard = null;
let locked = false;
let moves = 0;
let matchedPairs = 0;
let elapsedSeconds = 0;
let timerId = null;

function shuffle(items) {
    const shuffledItems = [...items];

    for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledItems[index], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[index]];
    }

    return shuffledItems;
}

function createDeck(cardCount) {
    const pairs = parrots.slice(0, cardCount / 2);
    return shuffle([...pairs, ...pairs]);
}

function createCard(parrot, index) {
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.dataset.parrot = parrot.id;
    card.setAttribute("aria-label", `Carta ${index + 1}: virada para baixo`);
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `
        <span class="card-inner">
            <span class="card-face card-front" aria-hidden="true">
                <img src="img/front.png" alt="">
            </span>
            <span class="card-face card-back">
                <img src="${parrot.image}" alt="${parrot.alt}">
            </span>
        </span>
    `;
    card.addEventListener("click", handleCardSelection);
    return card;
}

function startTimer() {
    window.clearInterval(timerId);
    timerId = window.setInterval(() => {
        elapsedSeconds += 1;
        timerElement.textContent = elapsedSeconds;
    }, 1000);
}

function updateStatus(message) {
    statusElement.textContent = message;
}

function revealCard(card) {
    card.setAttribute("aria-pressed", "true");
    card.setAttribute("aria-label", `${card.querySelector(".card-back img").alt}: carta virada para cima`);
}

function hideCard(card) {
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", "Carta virada para baixo");
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    locked = false;
}

function markPair() {
    firstCard.classList.add("is-matched");
    secondCard.classList.add("is-matched");
    firstCard.disabled = true;
    secondCard.disabled = true;
    firstCard.setAttribute("aria-label", `${firstCard.querySelector(".card-back img").alt}: par encontrado`);
    secondCard.setAttribute("aria-label", `${secondCard.querySelector(".card-back img").alt}: par encontrado`);
    matchedPairs += 1;

    const totalPairs = Number(cardCountSelect.value) / 2;
    if (matchedPairs === totalPairs) {
        finishGame();
    } else {
        const remainingPairs = totalPairs - matchedPairs;
        updateStatus(`Par encontrado! ${remainingPairs === 1 ? "Falta 1 par" : `Faltam ${remainingPairs} pares`}.`);
    }

    resetTurn();
}

function hideMismatchedPair() {
    hideCard(firstCard);
    hideCard(secondCard);
    updateStatus("Ainda não. Tente combinar outro par!");
    resetTurn();
}

function compareCards() {
    if (firstCard.dataset.parrot === secondCard.dataset.parrot) {
        markPair();
        return;
    }

    window.setTimeout(hideMismatchedPair, 720);
}

function handleCardSelection(event) {
    const selectedCard = event.currentTarget;

    if (locked || selectedCard === firstCard || selectedCard.classList.contains("is-matched")) {
        return;
    }

    revealCard(selectedCard);

    if (!firstCard) {
        firstCard = selectedCard;
        updateStatus("Escolha uma segunda carta para formar o par.");
        return;
    }

    secondCard = selectedCard;
    locked = true;
    moves += 1;
    moveCountElement.textContent = moves;
    compareCards();
}

function finishGame() {
    window.clearInterval(timerId);
    updateStatus("Partida concluída. Muito bem!");
    finalScoreElement.textContent = `Você terminou em ${moves} jogadas e ${elapsedSeconds} segundos.`;
    gameCompleteElement.hidden = false;
    playAgainButton.focus({ preventScroll: true });
}

function startGame() {
    const cardCount = Number(cardCountSelect.value);

    window.clearInterval(timerId);
    firstCard = null;
    secondCard = null;
    locked = false;
    moves = 0;
    matchedPairs = 0;
    elapsedSeconds = 0;

    moveCountElement.textContent = "0";
    timerElement.textContent = "0";
    gameCompleteElement.hidden = true;
    cardsContainer.replaceChildren();
    cardsContainer.dataset.cardCount = cardCount;

    const deck = createDeck(cardCount);
    deck.forEach((parrot, index) => cardsContainer.appendChild(createCard(parrot, index)));

    updateStatus(`A partida começou. Encontre os ${cardCount / 2} pares!`);
    startTimer();
}

setupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    startGame();
});

playAgainButton.addEventListener("click", startGame);

startGame();
