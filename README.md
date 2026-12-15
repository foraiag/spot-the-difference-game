# Twinlight Atelier — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/foraiag/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/foraiag/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

Six twin paintings hang in a lantern-lit atelier. Every twin hides a few
quiet lies — a lighthouse lamp gone dark, a cat that moved to the other end
of the bench, a snowman who lost his hat. Find them all before the timer
runs out.

## How it plays

- **Two panels, one lie at a time.** Click either picture where they differ.
  A teal ring and check badge mark each find on both panels; the HUD always
  says how many differences are left, in words and pips.
- **Six scenes, rising difficulty.** Harbor at Dusk (8 differences),
  Botanical Greenhouse (9), Night Market (9), The Studio (9), Alpine Cabin
  (10) and The Aquarium (10) — every scene hand-drawn in canvas code, no
  image assets, differences hidden by design: repeated motifs with one
  variation, objects present on one side only, lit windows gone dark.
- **Pressure you can feel.** A timer bar drains over the panels and pulses
  red under 20 seconds; wrong clicks cost a heart and 5 seconds; streaks
  pay bonus points; the hint spotlights one difference in gold (labelled,
  dashed, never confused with a found ring) for 150 points with a cooldown.
- **Keyboard too.** Arrows move a crosshair across both panels, Enter marks,
  H hints, R restarts the level. WebAudio chimes rise with your streak.
- **Complete loop.** Title, six levels, star ratings, time bonuses, game
  over and play-again — all offline from static files.

## Running it

```bash
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` through any static server. The entry program
hands the game in:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the page; `game/src/` splits the game by job:
  `config.js` (layout/palette/rules), `paint.js` (drawing helpers),
  `scenes.js` (the six scenes and their planted differences),
  `render.js` (HUD, panels, markers, overlays), `main.js` (state, input,
  screenshot staging), `audio.js` (synthesised chimes).
- `screenshots/` — four real renders staged through the game's own rules
  (`?shot=cover|greenhouse|market|complete`).
- `main.ts` + `vendor/makefun-game.ts` — the kit's hand-in program.
