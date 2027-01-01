# Rock Paper Scissors

A browser-based Rock Paper Scissors game built with vanilla HTML, CSS, and JavaScript.

Live demo: https://tolgafurat.github.io/project-rock-paper-scissors/

## Features

- **English / Turkish Language Switcher (`EN` / `TR`):** Instant live translation of all labels, messages, history items, and keyboard shortcut badges (defaults to browser language and persists in `localStorage`).
- **Responsive UI & Visual Polish:** Ambient layered background, glass-style cards, inline choice icons, match progress bars, outcome-colored status banner, score bump animations, and a confetti celebration on match wins (respecting `prefers-reduced-motion`).
- **Target Score Modes:** Switch between **First to 3**, **5**, or **10** wins at any time.
- **Scoreboard & Animated Battle Arena:** Live You / Ties / Computer counters, custom round matchup animations (paper wraps rock, scissors cuts paper, rock breaks scissors, and tie clash) mirrored by winner, and locked controls/shortcuts while each animation plays.
- **Keyboard Shortcuts:** Play rounds and start a new match using either English or Turkish keys.
- **Persistent Stats:** Tracks all-time matches won/lost, current win streak, and best win streak in `localStorage` (with a reset option).
- **Round History:** Displays played rounds in reverse chronological order with outcome badges.
- **Optional Sound Effects:** Toggleable Web Audio API sound cues for wins, losses, ties, match results, and clicks (no extra audio files required).
- **Accessibility:** Semantic HTML (`<main>`, `<header>`, `<section>`, `<figure>`), `aria-live="polite"` status announcements, meaningful image `alt` text, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.

## Keyboard Shortcuts

| Key (EN / TR) | Action |
| --- | --- |
| `R` / `T` | Choose Rock (Taş) |
| `P` / `K` | Choose Paper (Kağıt) |
| `S` / `M` | Choose Scissors (Makas) |
| `Enter` / `Space` | Play Again (when a match ends) |

## Run Locally

No build step or dependencies are required. Start a static server in the project root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.
