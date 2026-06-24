# Parrot Card Game

A lightweight browser memory game built with HTML, CSS, and vanilla JavaScript. Players choose an even number of cards, reveal two cards at a time, and try to find every matching parrot pair while the game tracks moves and elapsed time.

## Local setup

The project has no package dependencies or build step.

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
   cd parrots-memory-card-game
   ```

2. Start any static file server from the project root. For example, with Python 3:

   ```bash
   python -m http.server 4173
   ```

3. Open [http://localhost:4173](http://localhost:4173) in a browser.

Opening `index.html` directly also works in most modern browsers, but a local server is recommended for consistent asset loading.

## How to play

1. Choose an even card count between 4 and 14.
2. Select **Iniciar novamente** to create a new shuffled board.
3. Reveal two cards. Matching cards remain visible; non-matching cards turn back over.
4. Find all pairs to complete the game and view the final move and time totals.

## UI and responsiveness improvements

- Reworked the page into a centered, responsive game panel with fluid typography and spacing.
- Added an in-page card-count selector and restart control, replacing blocking browser prompts.
- Standardized the interface to the requested white, light-green, and black palette.
- Added a mobile two-column card grid and adaptive desktop/tablet layouts without horizontal scrolling.
- Improved card sizing, visual hierarchy, score visibility, focus states, and touch-target dimensions.
- Added semantic buttons, live status announcements, descriptive labels, keyboard support, and reduced-motion handling.
- Prevented selecting the same card twice and locked the board while a pair is being checked.
- Stopped the timer when the game finishes and added an in-page completion summary.

## Project structure

```text
.
├── css/style.css      # Color system, card animations, and responsive layout
├── img/               # Parrot animations and card artwork
├── src/script.js      # Game state, shuffling, matching, scoring, and timer
└── index.html         # Page structure and accessible game controls
```

## Known limitations

- Game progress is not persisted if the browser page is refreshed.
- The original animated parrot assets have mixed, relatively low source resolutions, so some may appear softer on high-density displays.
- The repository does not yet include an automated test suite or deployment workflow; current validation is performed in-browser at desktop and mobile viewport sizes.
