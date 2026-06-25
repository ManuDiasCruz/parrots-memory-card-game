# 🦜 Parrot Card Game

A lightweight memory (concentration) card game built with plain HTML, CSS and
vanilla JavaScript. Flip the cards to find the matching pairs of party parrots
in as few moves as possible while the timer counts up.

## Overview

- **Goal:** match every pair of parrot cards on the board.
- **How it works:** when the page loads you are asked how many cards to play
  with (an even number between 4 and 14). Cards are shuffled with a
  Fisher–Yates algorithm and laid out in a responsive grid. Clicking a card
  flips it; matching two identical cards keeps them open, otherwise they flip
  back. The number of moves (*Jogadas*) and an elapsed-time counter are shown at
  the top.
- **Tech:** no build step, no dependencies — just static files.

> The in-game text is in Brazilian Portuguese (the original author's language).

## Local Setup

No installation or build is required. Because the game loads images and a
stylesheet via relative paths, serve it over a local HTTP server rather than
opening the file directly.

```bash
# clone
git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
cd parrots-memory-card-game

# serve (any static server works) — examples:
python -m http.server 8123
#   or
npx serve .
```

Then open <http://localhost:8123/> in your browser. When prompted, enter an even
number of cards between 4 and 14 (defaults to 12 if cancelled or invalid).

## UI / Responsiveness Improvements

This revision focused on the visual refresh and mobile usability requested by
the client:

- **New color palette** — the interface now uses a clean **white background**,
  **light green** card accents, and a **black font**, replacing the previous
  yellow-green/green scheme. Colors are centralised as CSS custom properties
  (`--color-bg`, `--color-accent`, `--color-text`, …) so the theme is consistent
  and easy to adjust.
- **Responsive card grid** — the board uses a flexible `flex-wrap` layout with a
  `gap`, so cards reflow and stay centered on any screen width instead of
  relying on fixed margins.
- **Fluid sizing** — card dimensions and headings scale with the viewport via
  CSS variables and `clamp()`, with dedicated breakpoints for tablet
  (≤768px), mobile (≤480px) and very small phones (≤320px). Cards no longer
  overflow horizontally on narrow screens.
- **Mobile polish** — added `overflow-x: hidden` and `overflow-wrap` on the
  title to prevent horizontal scrolling and clipped text on small devices.
- **Robust startup** — cancelling the card-count prompt or entering an invalid
  value now falls back to a sensible default (12 cards) instead of re-prompting
  forever, and a broken debug call was removed.
- **Cross-platform path fix** — the stylesheet link now uses a forward slash so
  the page serves correctly on non-Windows hosts, with a version query for
  cache busting.

### Previews

| Desktop | Mobile |
| --- | --- |
| ![Desktop preview](img/desktop.png) | ![Mobile preview](img/mobile.png) |

## Known Limitations / Future Improvements

- **Blocking prompts/alerts** — card count, win, and "play again" interactions
  still use native `prompt()`/`alert()` dialogs. These work but are not the
  nicest mobile UX; replacing them with in-page UI would be a good follow-up.
- **Localization** — UI strings are Portuguese only; no i18n layer yet.
- **No persistence** — best scores/times are not saved between sessions.
- **No automated tests** — the project is small and untested; adding a few unit
  tests around the shuffle/validation logic would improve maintainability.
