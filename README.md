# Parrot Memory Card Game

A browser-based memory card game built with plain HTML, CSS, and JavaScript. The player chooses an even number of cards between 4 and 14, flips cards to find matching parrot pairs, and wins when every pair is found.

## Local Setup

No package installation or build step is required.

1. Clone the repository.
2. Start a static server from the project folder:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://127.0.0.1:8000/` in a browser.
4. Enter an even card count between 4 and 14 when prompted.

For noninteractive previews or automated screenshots, pass a valid card count in the URL:

```text
http://127.0.0.1:8000/?cards=8
```

## UI and Responsiveness Improvements

- Reworked the board from fixed desktop spacing to a responsive CSS grid that adapts to desktop and mobile widths.
- Added scalable heading and status text sizes with `clamp()` so the layout remains readable on small screens.
- Updated the visible UI palette to use white, light green, and black text consistently.
- Centered the score and timer in a bordered status panel for more consistent spacing across screen sizes.
- Standardized card sizing, borders, rounded corners, and card face dimensions so the flip animation remains aligned.
- Replaced the clock emoji label with a text label to keep the UI color system consistent.
- Added small game-flow safeguards so already selected or matched cards cannot be clicked again as a valid move.
- Reset and stop the timer cleanly when the game ends or starts again.

## Known Limitations

- The game still uses browser `prompt()` and `alert()` dialogs for setup, win messaging, and restart flow.
- Card artwork GIFs retain their original colors because they are the game assets.
