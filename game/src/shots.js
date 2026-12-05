// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh game, steered by the game's own bestLetter helper, so the frame is what a
// short game really looks like and the same seed always gives the same frame:
//   start — the title screen, with the rules, controls and twist on it;
//   play  — round 1 in progress, after two letter-picks that score but leave words open;
//   end   — all six rounds played by picking each round's keystone, at the final screen.

import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './state.js';

/**
 * Set `game` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, game) {
  const { state } = game;
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }

  game.startGame();
  if (name === 'play') {
    // Two scoring picks that do not finish the round: the best letter that is not the
    // keystone, twice, as long as the second one still leaves a pattern open. A tight
    // round, where only the keystone scores, shows a miss instead, so the frame still
    // carries the game's feedback.
    for (let pick = 0; pick < 2; pick += 1) {
      const best = game.bestLetter(false);
      if (best === null) {
        const decoy = ['Q', 'Z', 'J', 'X'].find((letter) => letter !== state.keystone && !state.usedLetters.has(letter));
        if (decoy) game.pickLetter(decoy);
        break;
      }
      if (pick === 1 && best.count >= game.openCount()) break;
      game.pickLetter(best.letter);
      if (state.screen !== SCREEN_PLAY) break;
    }
    if (state.screen === SCREEN_PLAY) return { screen: SCREEN_PLAY, best: state.score };
    return { screen: state.screen, best: state.score };
  }

  // End: win every round by finding its keystone, then advance to the final screen.
  for (let round = 0; round < 6; round += 1) {
    while (state.screen === SCREEN_PLAY) game.pickLetter(state.keystone);
    game.advance();
  }
  return { screen: SCREEN_OVER, best: state.score };
}
