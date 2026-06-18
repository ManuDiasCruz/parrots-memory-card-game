# Parrot Memory Card Game

A browser-based memory card game built with HTML, CSS, and JavaScript. Players choose an even number of cards from 4 to 14, then turn over the parrot cards to find every matching pair. The game tracks moves and elapsed time.

## Local setup

The project has no package dependencies or build step.

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
   cd parrots-memory-card-game
   ```

2. Start a local static server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://127.0.0.1:8000/` in a browser.
4. Enter an even card count between 4 and 14 when prompted.

For automated tests or direct previews, add a valid card count to the URL to skip the initial prompt, for example:

```text
http://127.0.0.1:8000/?cards=8
```

## UI and responsiveness improvements

- Replaced the fixed desktop layout and card offsets with a centered responsive grid.
- Added mobile breakpoints that keep two balanced card columns on common small screen sizes, including 320 px-wide devices.
- Updated headings, status content, spacing, and card image dimensions so they scale cleanly without horizontal overflow.
- Standardized the UI palette with CSS variables for white, light green, and black.
- Improved card borders, focus indicators, and touch behavior while keeping the original flip animation and parrot artwork.
- Improved the status panel's visual grouping and changed its labels to consistently use the requested palette.
- Added semantic button and status markup for clearer keyboard navigation and assistive technology output.
- Prevented users from matching a card with itself or selecting an already matched pair again.
- Corrected timer cleanup and restart behavior between games.

## Known limitations

- Game setup, win feedback, and replay confirmation still use native browser `prompt()` and `alert()` dialogs.
- The original parrot GIF artwork retains its source colors; the white/light-green/black palette applies to the interface around the game artwork.
- There is no automated test suite or package-based development tooling in this static project.
