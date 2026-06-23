# 🦜 Parrot Card Game

A lightweight, browser-based **memory matching game**. Flip the cards two at a
time and find every matching pair of parrots in the fewest moves and the
shortest time. Built with plain HTML, CSS and vanilla JavaScript — no build
step and no dependencies.

![Desktop preview](img/screenshot-desktop.png)

## 🎮 How to play

1. Choose how many cards you want to play with (4–14, in pairs).
2. Click a card to flip it, then click a second card.
3. If the two parrots match, they stay face-up; otherwise they flip back.
4. Match every pair to win. Your moves (*Jogadas*) and elapsed time
   (*segundos*) are shown at the top, and **↺ Reiniciar** restarts at any time.

> The in-game text is in Brazilian Portuguese, as in the original project.

## 🚀 Local setup

No installation or build step is required — it is a static site. Because the
game loads images and a script via relative paths, serve it over a local HTTP
server rather than opening the file directly:

```bash
# 1. clone
git clone https://github.com/ManuDiasCruz/parrots-memory-card-game.git
cd parrots-memory-card-game

# 2. serve (choose one)
python3 -m http.server 8000        # Python 3
# or
npx serve .                        # Node.js (serve)
```

Then open <http://localhost:8000> in your browser.

> Opening `index.html` directly (`file://`) works in most browsers too, but a
> local server avoids any path/caching quirks.

## ✨ What changed in this version

This release delivers the two improvements requested by the client:
**better mobile responsiveness** and a **consistent colour scheme**.

### Colours — white, light green & black
The interface now uses only three colours, applied consistently everywhere:

| Role                         | Colour                |
| ---------------------------- | --------------------- |
| Background                   | White `#ffffff`       |
| Accents / card backs / buttons | Light green `#a7e9af` |
| Text / font                  | Black `#000000`       |

Depth comes only from black-with-opacity shadows, so no extra hues are
introduced. Previously the app mixed a pale-yellow background, teal headings
and grey text.

### Responsiveness & layout
- The fixed-size flex layout was replaced with a **fluid CSS Grid**
  (`auto-fit` + `minmax`) that automatically balances the cards on any screen
  width — from ~320 px phones up to desktop — with no horizontal scrolling.
  (The old layout collapsed into a single tall column on small screens.)
- Cards keep their proportions with `aspect-ratio` and scale fluidly using
  `clamp()`-based sizes and gaps.
- The blocking native `prompt()` / `alert()` dialogs were replaced with
  **in-page start and victory screens**, which behave far better on mobile and
  keep the page styled and interactive. Buttons use comfortable touch targets.
- Added responsive typography (`clamp()`), a wrapping score bar and a
  **Reiniciar** (restart) button.

### Reliability fixes
- Fixed the stylesheet link (`css\style.css` → `css/style.css`).
- Removed a stray debug `print(...)` call that opened the browser print dialog.
- Prevented clicking the same card twice and re-flipping an already-matched pair.
- The timer now starts when a game begins and resets correctly between games.

![Mobile preview](img/screenshot-mobile.png)

## 🧱 Project structure

```
.
├── index.html        # markup: header, score bar, board, start/victory overlays
├── css/style.css     # responsive styles + colour palette
├── src/script.js     # game logic (shuffle, flip, match, timer)
└── img/              # parrot art, card cover, and preview screenshots
```

## ⚠️ Known limitations / future improvements
- **No persistence:** scores and best times are not saved between sessions.
- **Accessibility:** cards are mouse/touch only — keyboard navigation and ARIA
  roles for the board are not yet implemented (the menu buttons are reachable).
- **Match logic** compares rendered DOM nodes (`isEqualNode`); a future refactor
  could match on a stable card id instead.
- **Animated art:** parrot faces are animated GIFs, so a static screenshot of a
  freshly revealed card may capture a mid-animation frame.
- **Localisation:** the UI text is Portuguese only; no i18n yet.
- `aspect-ratio` and CSS custom properties require a reasonably modern browser
  (2021+); very old browsers may not size the cards perfectly.
