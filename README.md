# 🦜 Parrot Card Game

A small browser-based **memory / concentration card game** built with plain
HTML, CSS and vanilla JavaScript — no frameworks or build step. Flip the cards
two at a time and find every matching pair of parrots in as few moves as
possible. The game tracks the number of moves (*Jogadas*) and an elapsed-time
clock.

The interface text is in Brazilian Portuguese (`pt-BR`).

## How to play

1. When the game loads it asks how many cards you want to play with.
2. Enter an **even number between 4 and 14** (inclusive).
3. Click a card to flip it, then click a second card:
   - if the two parrots match, they stay face up;
   - if not, both flip back.
4. Match every pair to win. You can then start a new game.

## Project structure

```
parrots-memory-card-game/
├── index.html        # Page markup and asset references
├── css/
│   └── style.css     # Theme (colours) and responsive layout
├── src/
│   └── script.js     # Game logic (shuffle, matching, timer, scoring)
└── img/              # Card front/back images and parrot GIFs
```

## Local setup

The project is fully static, so any static file server works. It must be served
over HTTP (opening `index.html` directly via `file://` can block the images and
fonts).

Using Python (already available on most systems):

```bash
# from the repository root
python -m http.server 8123
```

Then open <http://localhost:8123/> in your browser.

Alternatives: `npx serve .` (Node) or the VS Code *Live Server* extension.

### Optional: skip the start prompt

You can pre-select the number of cards via a URL parameter, which is handy for
testing, screenshots or embedding the game:

```
http://localhost:8123/?cards=12
```

When the parameter is present the opening prompt is skipped; otherwise the game
asks as usual.

## UI / responsiveness improvements

This revision focuses on visual consistency and mobile usability:

- **Colour palette** — the UI now uses only **white** (background), **light
  green** (cards and accents) and **black** (all text), driven by CSS custom
  properties (`--white`, `--light-green`, `--black`, …) so the theme stays
  consistent across every element. The previous yellow-green background and
  green/gray text were replaced.
- **Responsive board** — the fixed `margin: auto 116px` and fixed-pixel cards
  were replaced with a centred, `max-width` layout and an **auto-fitting CSS
  grid**. The board now reflows automatically from several columns on desktop
  down to a single column on small phones, with no horizontal overflow.
- **Fluid sizing** — the heading, stats and cards use `clamp()` so typography
  and card size scale smoothly with the viewport instead of jumping at a single
  breakpoint. Cards keep their original proportions via `aspect-ratio`.
- **Flexible header** — the moves/clock navigation wraps gracefully instead of
  overflowing on narrow screens.

### Verified rendering

- **Desktop (1280×800):** cards laid out in a centred multi-column grid.
- **Mobile (390×844):** three-column grid, full title visible, no horizontal
  scrolling.

## Maintainability fixes

- Fixed the stylesheet link in `index.html` to use a forward slash
  (`css/style.css`) so it resolves correctly when served over HTTP / on any OS.
- Removed a leftover debug `print(...)` call that triggered the browser's print
  dialog on invalid input.
- Made the card-count validation robust: it now guards against `NaN` and prompt
  cancellation, falling back to a default of 12 cards after a few invalid
  attempts instead of looping forever.

## Known limitations / future improvements

- The game still starts with a native `prompt()` dialog (unless `?cards=N` is
  supplied). Replacing it with an in-page start screen / difficulty selector
  would be a more polished, fully on-page experience.
- The win/"new game" flow uses `alert()` / `prompt()` dialogs; these could be
  replaced with styled in-page modals.
- The card-flip uses a 3D rotate transition; there is no dedicated
  reduced-motion handling yet (`prefers-reduced-motion`).
- The UI copy is Portuguese only; it is not yet internationalised.
- There is no automated test suite — gameplay was verified manually.
