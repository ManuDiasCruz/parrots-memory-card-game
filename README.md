# Parrot Card Game

A lightweight browser-based memory game. Choose an even number of cards from 4 to 14, then match all of the parrot pairs in as few moves as possible. The interface tracks moves and elapsed time and can start another round after a win.

## Local setup

The project uses plain HTML, CSS, and JavaScript, so it has no package-manager dependencies or build step.

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
   cd parrots-memory-card-game
   ```

2. Start a local static-file server. For example, with Python 3:

   ```bash
   python -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000) in a browser and enter an even number from 4 to 14 when prompted.

Opening `index.html` directly also works in most browsers, but using a local server more closely matches normal hosting behavior.

## UI and responsiveness improvements

- Standardized the application chrome to the requested palette: light green, white, and black.
- Rebuilt the card area with a centered, flexible CSS Grid that fills wide screens while keeping a usable two-column layout on narrow phones.
- Replaced fixed page margins and headline sizing with fluid spacing and type that adapt from mobile to desktop.
- Grouped move and time counts in a compact status panel that stays readable at small viewport widths.
- Increased contrast and added clear keyboard focus feedback and reduced-motion support.
- Converted cards to semantic buttons with descriptive image alternatives, and prevented a single card from being selected twice in one turn.
- Corrected invalid-input handling so retrying the card-count prompt no longer calls an undefined function.

## Project structure

```text
.
├── css/style.css     # Responsive layout and visual tokens
├── img/              # Card-front and animated parrot artwork
├── src/script.js     # Game state, matching, move counter, and timer
└── index.html        # Page structure and status/card regions
```

## Known limitations

- Game setup, win confirmation, and restart choices still use native browser prompt/alert dialogs.
- Progress is kept in memory and is reset when the page reloads.
- The interface loads the Roboto font from Google Fonts; if it is unavailable, the browser's sans-serif fallback is used.
- There is no automated test suite or application bundler; validation is performed in a browser at representative desktop and mobile viewport sizes.
