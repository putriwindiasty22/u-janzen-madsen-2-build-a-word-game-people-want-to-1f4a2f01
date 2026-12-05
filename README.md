[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/putriwindiasty22/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/putriwindiasty22/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Keystone — one letter, five words

A small word game with a twist: every round shows **five words that share one missing
letter — the keystone**. You don't spell words one at a time. You pick **one letter**,
and it is tried in **every blank at once**.

- Each word your letter completes scores **10 points per letter**.
- Find the keystone letter itself and you score **+50**.
- Solve all five words in a round for a **+25 sweep bonus**.
- You get **3 keys** (letter picks) per round, and there are **6 rounds** in a game.
  A pick that completes nothing still costs a key — so a good guess is one that completes
  several words at once, and the best guess of all is the one letter that completes all
  five.

The game is built around a 2,000-word list of common English words (3–6 letters). Every
round is generated from a fresh keystone letter, so no two games play the same. Play with
the mouse (click a letter tile) or the keyboard (press A–Z; Enter or Space to start, move
to the next round, or play again).

## Run it

No install and no network. Serve the `game/` folder with any static server and open
`index.html` in desktop Chrome:

```sh
cd game && python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## How it is put together

- `game/index.html` — the page; a canvas and a status line.
- `game/src/state.js` — the rules: rounds, keystones, picks, keys, scoring.
- `game/src/words.js` — the 2,000-word list the game validates and builds rounds from.
- `game/src/render.js` — everything drawn: title, patterns, rack, keys, panels.
- `game/src/input.js` — keyboard letters and pointer clicks.
- `game/src/shots.js` — the three screenshot scenes, played by the real rules.
- `game/src/random.js` — the seeded random generator behind the rounds.
- `game/src/config.js` — tuning, colours and layout.
- `main.ts` — the hand-in: copies `game/` and `screenshots/` to `/output` and writes
  `dossier.json` with the vendored make.fun library.

<sub>Entered on [make.fun](https://make.fun/?ref=j9d1a2d9&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
