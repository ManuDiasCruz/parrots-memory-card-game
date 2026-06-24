# Parrot Card Game

Parrot Card Game is a browser-based memory card game. The player chooses an even number of cards between 4 and 14, flips cards to find matching parrot pairs, and wins after all pairs are matched.

## Local setup

This project is a static frontend and does not require a build step.

1. Clone the repository.
2. Open `index.html` in a browser.
3. When prompted, enter an even number from 4 to 14.

You can also run it with a small local static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## UI and responsiveness improvements

- Updated the visual palette to consistently use a white background, light green cards, and black text/details.
- Replaced the fixed-width flex card layout with a responsive grid that adapts cleanly across desktop and mobile widths.
- Reduced mobile card dimensions and spacing so the game board fits narrow screens without horizontal scrolling.
- Cleaned up the header, score, timer, page title, and favicon for a more consistent interface.
- Added basic image alt text and status semantics for the game board/end-game area.
- Removed a stray invalid-prompt console call and initialized the move counter/timer text visibly.

## Known limitations

- The game still uses native browser prompts and alerts for card count selection and end-game flow.
- The project does not include an automated test suite.
