# 🦜 Parrot Card Game

A lightweight **memory matching game** built with vanilla HTML, CSS and
JavaScript — no frameworks and no build step. Flip the cards, find every pair of
parrots in as few moves (and as little time) as possible.

The in-game text is in **Portuguese (pt-BR)**.

| Desktop | Mobile |
| :-----: | :----: |
| ![Desktop view of the game board](img/desktop.png) | ![Mobile view of the game board](img/mobile.png) |

---

## Overview

- **Goal:** match all pairs of parrots on the board.
- Choose how many cards to play with (**4 to 14**, in pairs) from an in-page
  start screen.
- Your **moves** and **elapsed time** are tracked live in the header.
- When every pair is found, a **win screen** shows your stats and offers a new
  game. You can restart at any moment with the **Reiniciar** button.

The board is rendered dynamically: the deck is built from 7 unique parrot images
and shuffled with the Fisher–Yates algorithm, so every game is different.

## Tech stack

- **HTML5** — semantic structure (`header`, `main`, dialog overlays).
- **CSS3** — custom properties (design tokens), Flexbox, `clamp()` for fluid
  sizing, and a CSS 3D flip animation.
- **Vanilla JavaScript** — game logic, DOM rendering and timer. No dependencies.

## Project structure

```
parrots-memory-card-game/
├── index.html        # Page structure + start/win dialogs
├── css/
│   └── style.css     # Palette tokens, responsive layout, flip animation
├── src/
│   └── script.js     # Game logic (shuffle, matching, timer, screens)
├── img/              # Parrot artwork, card back, screenshots
└── README.md
```

## Running it locally

This is a fully static site, so it only needs to be served over HTTP (opening
`index.html` directly via `file://` can break relative asset paths in some
browsers). Pick whichever option you have available:

**Option 1 — Python (built in on most systems)**

```bash
# from the project root
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

**Option 2 — Node**

```bash
npx serve .
```

**Option 3 — VS Code**

Install the *Live Server* extension, then right-click `index.html` →
**Open with Live Server**.

> No installation or build step is required — there are no dependencies to
> install to play the game.

## How to play

1. On the start screen, pick how many cards you want (4–14).
2. Click/tap a card to flip it, then flip a second one.
3. If the two parrots match, the pair stays revealed (and fades out); if not,
   they flip back.
4. Match every pair to win. Use **Reiniciar** to start over at any time.

Cards are keyboard accessible too — `Tab` to a card and press `Enter` or `Space`
to flip it.

## UI & responsiveness improvements

This version focused on the client's two requests — **mobile responsiveness**
and a **white / light-green / black** colour scheme — plus some supporting
robustness/UX work:

**Colour palette (consistent across the whole UI)**

- White (`#ffffff`) page and revealed-card background.
- Light green (`#a7e9af`) accents: card backs, buttons, score pills, dialog
  borders.
- Black (`#1a1a1a`) text everywhere.
- Defined once as CSS custom properties (`:root`) so the theme is consistent and
  easy to change. Replaces the previous yellow-green background and teal/grey
  text.

**Responsiveness**

- Mobile-first, fluid layout. Card size and gaps use `clamp()`, and the board
  uses a wrapping Flexbox grid, so it adapts smoothly from ~320px phones up to
  large desktops. (Previously the layout only reacted below 335px and otherwise
  used fixed sizes with large fixed margins.)
- Comfortable 48px minimum touch targets for all buttons.
- `meta theme-color` and `prefers-reduced-motion` support.

**UX & robustness**

- Replaced the blocking native `prompt()` / `alert()` dialogs with styled,
  on-brand **in-page start and win screens**. This is far better on mobile and
  also fixed a real bug: a dismissed/blocked `prompt()` previously halted the
  whole script (the game — and even the timer — would never start).
- Added a **Reiniciar (restart)** button and a "play again" flow.
- Solved pairs are now locked and visually marked; you can no longer
  accidentally re-flip a matched card or match a card with itself.
- Fixed the timer so it is properly started/stopped and cleared between games.
- Basic accessibility: dialog roles, `aria-label`s, keyboard support and visible
  focus states.

## Known limitations / future improvements

- **No persistence / scoreboard.** Best times and move counts are not saved
  between sessions (e.g. via `localStorage`).
- **No difficulty beyond card count.** The only setting is the number of cards.
- **Static assets only.** No sound effects or win animation beyond the dialog.
- **Image set caps the board at 14 cards** (7 unique parrots). Adding more
  artwork would allow larger boards.
- **No automated tests.** Logic was verified manually in the browser; adding a
  small test suite would help future changes.
- **In-game copy is Portuguese only** — could be internationalised.

## Credits

Parrot artwork: the *Party Parrot* images bundled in `img/`. Game built as a
front-end practice project.
