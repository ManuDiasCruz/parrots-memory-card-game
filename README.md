# 🦜 Parrot Memory Card Game

A small browser-based memory game built with **vanilla HTML, CSS and
JavaScript** (no build step, no dependencies). Flip the parrot cards two at a
time and find all the matching pairs in as few moves as possible.

The interface is in Portuguese (pt-BR).

## Overview

- Choose how many cards to play with (any even number from **4 to 14**).
- Click a card to flip it. Flip a second card to test for a match:
  - **Match** → both cards stay face up.
  - **No match** → both cards flip back after a moment.
- A move counter (*Jogadas*) and a timer (*relógio*) track your progress.
- Find every pair to win and see your stats, then play again.

The card art uses the well-known "Party Parrot" GIFs; the face-down side is a
green parrot illustration.

## Project structure

```
parrots-memory-card-game/
├── index.html        # Markup: header, board and the start / end-game screens
├── css/style.css     # Styling, color palette and responsive layout
├── src/script.js     # Game logic (shuffle, matching, timer, screens)
└── img/              # Parrot card art and reference screenshots
```

## Local setup

No installation or build is required — it is a static site.

**Option A — open the file directly**

Open `index.html` in any modern browser.

**Option B — run a local server** (recommended, avoids browser file:// quirks)

```bash
# From the project folder, using Python 3:
python -m http.server 5050

# ...or using Node (npx):
npx serve -l 5050
```

Then visit <http://localhost:5050> and pick a number of cards to start.

## UI / responsiveness improvements

This round of work focused on mobile usability and visual consistency:

- **Color palette** — the UI now uses only **white** (background), **light
  green** (cards, buttons and accents) and **black** (text), per the client
  request. Colors are defined once as CSS variables (`--white`,
  `--light-green`, `--black`) so the palette stays consistent everywhere.
- **Responsive, fluid layout** — fixed pixel sizes were replaced with
  `clamp()`-based fluid typography and card sizing, and the board now uses
  `gap`-based spacing on a wrapping flex grid. The board scales smoothly from
  small phones (~320px) up to desktop without overflow or uneven edges. The
  old single-column hack (which only triggered below 335px) was removed.
- **In-page screens instead of native dialogs** — the blocking
  `window.prompt()` / `alert()` dialogs were replaced with styled, responsive
  in-page screens: a **start screen** to choose the number of cards and an
  **end-game screen** showing the final move count and time with a "play
  again" button. Native dialogs can't be styled, look inconsistent across
  devices, and previously blocked the page from rendering until dismissed.
- **Touch-friendly** — buttons have comfortable tap targets (≥ 44px) and clear
  hover/focus states.
- **Bug fixes** — removed a stray `print()` call that opened the browser print
  dialog on invalid input, and the stylesheet link now uses a forward slash so
  it loads correctly on all platforms/servers.

### Preview

| Desktop | Mobile |
| --- | --- |
| ![Desktop view](img/desktop.png) | ![Mobile view](img/mobile.png) |

## Known limitations / future improvements

- The game text and screens are Portuguese-only; there is no i18n yet.
- Card matching is by image; there is no difficulty/scoreboard persistence
  (best times/moves are not stored between sessions).
- The colorful "Party Parrot" GIFs are intentionally kept as game content, so
  individual cards show colors beyond the white/green/black UI chrome.
- No automated tests; the game has been verified manually on desktop and
  mobile-sized viewports.
