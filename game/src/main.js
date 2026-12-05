// Boot and the one loop: input is read every frame and the renderer paints what is there.
// The game is turn-based, so there is no simulation to step: a letter key or a click on a
// rack tile plays that letter, Enter/Space or a click elsewhere advances (start, next round,
// play again). The game moves between four screens: title, play, round end and game over.
//
// ?seed=N fixes the rounds. ?shot=start|play|end (with &seed=N) stages that scene instead
// of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createGame, SCREEN_OVER, SCREEN_PLAY, SCREEN_ROUND_END, SCREEN_TITLE } from './state.js';
import { ACTION_CONFIRM, createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const game = createGame(createRandom(seed));
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, game);
  let painted = 0;
  function paint() {
    renderer.draw(game.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let best = readBest();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each pick.
  function announce(message) {
    status.textContent = message;
  }

  function finishGame() {
    if (game.state.score > best) {
      best = game.state.score;
      saveBest(best);
    }
    announce(`Game over. Score ${game.state.score}. You found ${game.state.foundWords.length} of 30 words. Best ${best}.`);
  }

  /**
   * Move the game one screen forward (title to round 1, round summary to the next round
   * or the final screen, final screen to a new game), with its announcement. Both the
   * keyboard confirm and a click outside the rack use this one path, and it runs at most
   * once per frame, so a click that ends a round never skips its summary in the same
   * frame it was made.
   */
  function advanceScreen() {
    const state = game.state;
    if (state.screen === SCREEN_TITLE) {
      game.advance();
      announce('Playing. Round 1 of 6. Pick a letter: it is tried in every blank at once.');
    } else if (state.screen === SCREEN_ROUND_END) {
      const wasLast = state.round >= 6;
      game.advance();
      if (wasLast) finishGame();
      else announce(`Round ${state.round} of 6.`);
    } else if (state.screen === SCREEN_OVER) {
      game.advance();
      announce('Playing. Round 1 of 6.');
    }
  }

  function frame() {
    requestAnimationFrame(frame);
    const state = game.state;

    for (const letter of input.takeLetters()) {
      if (state.screen !== SCREEN_PLAY) continue;
      const pick = game.pickLetter(letter);
      if (pick !== null) {
        if (pick.missed) announce(`${letter} completes nothing. ${state.keysLeft} keys left.`);
        else announce(`${letter} completes ${pick.completed.length} word${pick.completed.length === 1 ? '' : 's'} for ${pick.points} points.`);
        if (state.screen === SCREEN_ROUND_END) {
          announce(`Round ${state.round} done. ${state.message}`);
        }
      }
    }

    for (const click of input.takeClicks()) {
      if (state.screen === SCREEN_PLAY) {
        const logical = renderer.toLogical(click.x, click.y);
        const letter = renderer.letterAt(logical.x, logical.y);
        if (letter === null) continue;
        const pick = game.pickLetter(letter);
        if (pick !== null) announce(pick.missed ? `${letter} completes nothing.` : `${letter} completes ${pick.completed.length} words for ${pick.points} points.`);
      } else {
        advanceScreen();
      }
    }

    if (input.takeActions() & ACTION_CONFIRM) advanceScreen();

    renderer.draw(state, state.screen, best);
  }

  announce('Keystone. One letter, five words. Press Enter or click to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
