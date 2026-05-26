# 🦜 Parrot Card Game

A simple memory (concentration) card game built with vanilla **HTML, CSS and JavaScript**.
Flip the cards, find the matching parrot pairs, and try to win in as few moves as possible.

The interface is in Portuguese (pt-BR):

- **Jogadas** – number of moves played
- **🕗 segundos** – elapsed time in seconds

## Overview

When the page loads you are asked how many cards you want to play with
(an **even** number between **4 and 14**). The deck is shuffled with a
Fisher–Yates algorithm, cards are rendered face down, and clicking two
cards reveals them:

- If they match, they stay open.
- If they don't, they flip back after a short delay.

The game ends when every pair has been matched, showing the total number of moves.

## Local Setup

No build step or dependencies are required — it's a static site. Because the
game loads images and a script with relative paths, serve it over HTTP rather
than opening the file directly.

```bash
# clone the repository
git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
cd parrots-memory-card-game

# start any static file server, e.g.:
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

> Tip: any static server works (`npx serve`, the VS Code "Live Server"
> extension, etc.). Opening `index.html` directly via `file://` may also
> work in most browsers.

## Project Structure

```
.
├── index.html        # markup and page structure
├── css/style.css     # styling, color palette and responsive rules
├── src/script.js     # game logic (shuffle, flip, match, timer)
└── img/              # card images (parrot GIFs + card front/back)
```

## UI / Responsiveness Improvements

This version focuses on visual consistency and mobile usability:

- **New color palette** – the UI now consistently uses **white** backgrounds,
  **light green** cards, and **black** font, replacing the previous
  yellow-green / teal scheme.
- **Fluid typography** – the title, navigation and labels use `clamp()` so
  text scales smoothly between mobile and desktop without overflowing.
- **Responsive card grid** – fixed pixel widths and margins were replaced with
  `clamp()`-based card sizing and a `flex` + `gap` layout, so cards reflow into
  a tidy multi-column grid on phones instead of collapsing into a single column.
- **Adaptive navigation** – the moves/timer bar centers and stacks vertically
  on narrow screens.
- **Consistent surfaces** – cards share a unified border-radius, border and
  soft shadow for a cleaner look.
- **Path / meta fixes** – corrected the stylesheet link path and added a
  `theme-color` meta tag.

The result was verified on desktop (~1280px) and mobile (~390px) widths.

## Known Limitations / Future Improvements

- The card count is collected through a native `prompt()` dialog and a win
  resets via `alert()`/`prompt()`. A proper in-page UI (form / modal) would be
  more user-friendly and consistent on mobile.
- The UI text is hardcoded in Portuguese; there is no internationalization.
- There is no persistence (best scores, move history) and no audio feedback.
- The default card images are animated parrot GIFs; matching relies on
  comparing rendered nodes rather than card identity.
