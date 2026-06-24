# Parrot Card Game

A responsive browser-based memory game built with plain HTML, CSS, and JavaScript. Choose an even number of cards (from 4 to 14), turn over two cards per move, and match all of the animated parrots as quickly as possible.

## Preview

### Desktop

![Desktop layout](img/final-desktop.png)

### Mobile

![Mobile layout](img/final-mobile.png)

## Local setup

No packages or build step are required.

1. Clone the repository and enter the project folder:

   ```bash
   git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
   cd parrots-memory-card-game
   ```

2. Start a local static server. For example, with Python 3:

   ```bash
   python -m http.server 8000
   ```

3. Open `http://localhost:8000` in a modern browser.

Opening `index.html` directly also works in most browsers, but a local server more closely matches normal hosting behavior.

## How to play

- Select the number of cards for the next game and choose **Nova partida**.
- Select two face-down cards. A matching pair stays visible; otherwise, both cards turn back over.
- Match every pair to finish the game. The scoreboard tracks completed moves and elapsed time.
- Select **Jogar novamente** to shuffle and restart with the same deck size.

## UI and responsiveness improvements

- Reworked the previous fixed layout into a fluid grid that scales from narrow mobile screens to wide desktops.
- Added a mobile-friendly game toolbar with large tap targets, an inline card-count selector, move and time counters, and a clear replay action.
- Standardized the interface colors to the client-requested white, light green, and black palette, with strong contrast and consistent borders, spacing, and focus states.
- Replaced blocking browser prompts and alerts with controls and feedback inside the page.
- Added keyboard-friendly card buttons, meaningful image labels, live game status updates, and reduced-motion support.
- Prevented input while non-matching cards are turning back over and prevented a player from selecting the same card twice as a matching pair.
- Corrected the app's Portuguese character encoding and made the score/timer lifecycle consistent across game restarts.

## Project structure

```text
.
├── index.html       # Page structure and accessible game controls
├── css/style.css    # Responsive layout, palette, and card interactions
├── src/script.js    # Deck creation, game state, matching, and timer logic
└── img/             # Card artwork and project screenshots
```

## Known limitations

- Progress is not persisted if the page is refreshed.
- The game supports a maximum of 14 cards because seven parrot pairs are included.
- The animated card artwork is GIF-based and does not provide a static reduced-motion alternative; reduced-motion preferences currently shorten interface transitions only.
- The Roboto web font is loaded from Google Fonts. If it is unavailable, the interface falls back to Arial and then the browser's default sans-serif font.
