# Parrot Card Game

Parrot Card Game is a responsive browser-based memory game. Players choose an even number of cards from 4 to 14, reveal two cards at a time, and try to match every animated parrot pair. The interface tracks card flips and elapsed time for the current game.

The project is built with plain HTML, CSS, and JavaScript. It has no build step or runtime dependencies.

## Local setup

1. Clone the repository:

   ```bash
   git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
   cd parrots-memory-card-game
   ```

2. Start a local static server. For example, with Python 3:

   ```bash
   python -m http.server 4173
   ```

3. Open [http://localhost:4173](http://localhost:4173) in a browser.

No package installation is required. Opening `index.html` directly also works in most browsers, but a local server is recommended for consistent asset loading.

## How to play

1. Choose an even number of cards between 4 and 14.
2. Select **Novo jogo** to create a shuffled board.
3. Reveal two cards. Matching cards remain visible; unmatched cards turn back over.
4. Find every pair to finish the game and view the final move and time totals.

## UI and responsiveness improvements

- Replaced blocking browser prompts with an accessible in-page card-count selector and new-game control.
- Added a responsive grid that shows balanced rows on desktop, three columns on common mobile widths, and two columns on very narrow screens.
- Added a compact, responsive scoreboard for moves and elapsed time.
- Standardized the application chrome around the requested white, light-green, and black palette. The animated parrot artwork keeps its original colors.
- Added clearer status and completion messages without browser alerts.
- Improved keyboard support, focus visibility, semantic controls, and screen-reader labels.
- Added reduced-motion support and touch-friendly control sizes.
- Refactored the game state and matching logic into focused functions for easier maintenance.

## Project structure

```text
.
├── index.html       # Semantic page structure and game controls
├── css/style.css    # Responsive layout, color tokens, and card animation
├── src/script.js    # Deck generation, matching logic, timer, and UI state
└── img/             # Card artwork and reference screenshots
```

## Known limitations

- Game progress and best scores are not persisted after a page refresh.
- The interface is currently available in Portuguese only.
- The project does not yet include an automated test suite; the game flow and responsive breakpoints are validated manually in the browser.
