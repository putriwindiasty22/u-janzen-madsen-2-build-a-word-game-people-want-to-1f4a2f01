// KEYSTONE's rules and state, with no drawing and no browser in it: the rounds, the
// keystone letter hidden in five patterns, the letter-picks, the keys, the score and the
// screens. The renderer and the input only read this state and call pickLetter / advance;
// the screenshot autopilot drives the same functions, so a shot is a real game played.

import {
  KEYSTONE_BONUS, KEYSTONE_LETTERS, KEYS_PER_ROUND, PATTERNS_PER_ROUND,
  POINTS_PER_LETTER, ROUNDS, SWEEP_BONUS,
} from './config.js';
import { completeWith, wordsWith } from './words.js';
import { pickFrom, shuffled } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_ROUND_END = 'roundEnd';
export const SCREEN_OVER = 'over';

/**
 * Build one round's five patterns around `keystone`: five different words that contain the
 * keystone, each shown with one occurrence of the keystone blanked out. Patterns are kept
 * distinct, so two rows never ask the same question.
 */
function buildPatterns(random, keystone) {
  const pool = shuffled(random, wordsWith(keystone).filter((word) => word.length >= 3));
  const patterns = [];
  const seen = new Set();
  for (const word of pool) {
    if (patterns.length >= PATTERNS_PER_ROUND) break;
    // Blank one occurrence of the keystone: the first, or a later one when the word holds
    // the letter twice, so the same word can look different across games.
    const spots = [];
    for (let i = 0; i < word.length; i += 1) if (word[i] === keystone.toLowerCase()) spots.push(i);
    const blankAt = spots[Math.floor(random() * spots.length)];
    const pattern = word.slice(0, blankAt) + '_' + word.slice(blankAt + 1);
    if (seen.has(pattern)) continue;
    seen.add(pattern);
    patterns.push({
      pattern,
      word,
      blankAt,
      solved: false,
      solvedWord: null,
      solvedBy: null,
    });
  }
  return patterns;
}

export function createGame(random) {
  const state = {
    screen: SCREEN_TITLE,
    round: 0,
    score: 0,
    roundScore: 0,
    keysLeft: KEYS_PER_ROUND,
    keystone: null,
    patterns: [],
    usedLetters: new Set(),
    lastPick: null,
    message: '',
    foundWords: [],
    roundWords: [],
    bestPick: null,
    keystoneOrder: [],
    sweep: false,
  };

  function beginRound(number) {
    state.round = number;
    state.keystone = state.keystoneOrder[number - 1];
    state.patterns = buildPatterns(random, state.keystone);
    state.keysLeft = KEYS_PER_ROUND;
    state.roundScore = 0;
    state.roundWords = [];
    state.usedLetters = new Set();
    state.lastPick = null;
    state.sweep = false;
    state.message = `Round ${number} of ${ROUNDS}: one letter completes all five words. Find it!`;
    state.screen = SCREEN_PLAY;
  }

  /** Start a fresh game: new keystone order, round 1, score zeroed. */
  function startGame() {
    state.score = 0;
    state.foundWords = [];
    state.bestPick = null;
    state.keystoneOrder = shuffled(random, KEYSTONE_LETTERS).slice(0, ROUNDS);
    beginRound(1);
  }

  /** How many patterns are still open in this round. */
  function openCount() {
    return state.patterns.filter((p) => !p.solved).length;
  }

  /**
   * Try `letter` (A-Z) in every open pattern. Each pattern it completes into a real word
   * locks in green and scores ten points per letter. Picking the keystone itself pays a
   * bonus; a round that ends with all five patterns solved pays a sweep bonus. A pick
   * costs one key whether it scores or not. Returns the pick's result, or null when the
   * letter cannot be played right now.
   */
  function pickLetter(letter) {
    if (state.screen !== SCREEN_PLAY) return null;
    if (state.keysLeft <= 0) return null;
    const upper = letter.toUpperCase();
    if (upper < 'A' || upper > 'Z' || state.usedLetters.has(upper)) return null;
    state.usedLetters.add(upper);
    state.keysLeft -= 1;

    const completed = [];
    let points = 0;
    for (const pattern of state.patterns) {
      if (pattern.solved) continue;
      const word = completeWith(pattern.pattern, upper);
      if (word === null) continue;
      pattern.solved = true;
      pattern.solvedWord = word;
      pattern.solvedBy = upper;
      completed.push(word);
      points += POINTS_PER_LETTER * word.length;
    }

    const isKeystone = upper === state.keystone;
    let bonus = 0;
    if (isKeystone && completed.length > 0) bonus += KEYSTONE_BONUS;
    const allSolved = openCount() === 0;
    if (allSolved) {
      bonus += SWEEP_BONUS;
      state.sweep = true;
    }
    points += bonus;
    state.roundScore += points;
    state.score += points;
    state.roundWords.push(...completed);
    state.foundWords.push(...completed);

    const pick = { letter: upper, completed, points, bonus, isKeystone, missed: completed.length === 0 };
    state.lastPick = pick;
    if (state.bestPick === null || points > state.bestPick.points) state.bestPick = pick;

    if (completed.length === 0) {
      state.message = `${upper} completes nothing. ${state.keysLeft} ${state.keysLeft === 1 ? 'key' : 'keys'} left.`;
    } else if (isKeystone) {
      state.message = `KEYSTONE! ${upper} completes ${completed.length} word${completed.length === 1 ? '' : 's'} — +${points} points!`;
    } else {
      state.message = `${upper} completes ${completed.length} word${completed.length === 1 ? '' : 's'}: ${completed.join(', ').toUpperCase()} — +${points} points.`;
    }

    if (allSolved || state.keysLeft === 0) {
      if (!allSolved) state.message += ` The keystone was ${state.keystone}.`;
      state.screen = SCREEN_ROUND_END;
    }
    return pick;
  }

  /** Move on from a round summary: next round, or the final screen after round 6. */
  function advance() {
    if (state.screen === SCREEN_TITLE) {
      startGame();
      return true;
    }
    if (state.screen === SCREEN_ROUND_END) {
      if (state.round >= ROUNDS) state.screen = SCREEN_OVER;
      else beginRound(state.round + 1);
      return true;
    }
    if (state.screen === SCREEN_OVER) {
      startGame();
      return true;
    }
    return false;
  }

  /**
   * The best letter to play right now, by how many open patterns it completes: the
   * keystone when `includeKeystone` is set, otherwise the best other letter. The
   * screenshot autopilot uses this to play a real round without knowing the answer.
   */
  function bestLetter(includeKeystone) {
    let best = null;
    for (let code = 65; code <= 90; code += 1) {
      const letter = String.fromCharCode(code);
      if (state.usedLetters.has(letter)) continue;
      if (!includeKeystone && letter === state.keystone) continue;
      let count = 0;
      for (const pattern of state.patterns) {
        if (!pattern.solved && completeWith(pattern.pattern, letter) !== null) count += 1;
      }
      if (count > 0 && (best === null || count > best.count)) best = { letter, count };
    }
    return best;
  }

  return { state, startGame, pickLetter, advance, bestLetter, openCount };
}
