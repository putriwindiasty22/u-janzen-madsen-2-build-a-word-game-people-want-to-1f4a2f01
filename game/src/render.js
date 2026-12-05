// Drawing only: the game's state and the current screen in, pixels out. The 1280x720
// playfield is scaled to fit the window and centred, the margin filled with the backdrop
// colour. Flat tiles and canvas text: pattern rows, the alphabet rack, the keys, and the
// panels for the title, round-end and final screens. Text that holds a number is rebuilt
// only when the number changes, so a frame allocates nothing.

import { FIELD, FONT, KEYS_PER_ROUND, PALETTE, PATTERN_LAYOUT, PATTERNS_PER_ROUND, RACK_LAYOUT, ROUNDS } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_ROUND_END, SCREEN_TITLE } from './state.js';

const TILE_FONT = 30;
const RACK_FONT = 24;

/** The rack's tile positions: two rows of thirteen, centred. */
function rackRect(index) {
  const row = Math.floor(index / RACK_LAYOUT.perRow);
  const col = index % RACK_LAYOUT.perRow;
  const width = RACK_LAYOUT.perRow * RACK_LAYOUT.tile + (RACK_LAYOUT.perRow - 1) * RACK_LAYOUT.gap;
  const x0 = (FIELD.width - width) / 2;
  return {
    x: x0 + col * (RACK_LAYOUT.tile + RACK_LAYOUT.gap),
    y: RACK_LAYOUT.top + row * (RACK_LAYOUT.tile + RACK_LAYOUT.rowGap),
    size: RACK_LAYOUT.tile,
  };
}

/** The row of tiles for one pattern, centred on the field. */
function patternRects(pattern) {
  const len = pattern.pattern.length;
  const width = len * PATTERN_LAYOUT.tile + (len - 1) * PATTERN_LAYOUT.gap;
  const x0 = (FIELD.width - width) / 2;
  const rects = [];
  for (let i = 0; i < len; i += 1) {
    rects.push({ x: x0 + i * (PATTERN_LAYOUT.tile + PATTERN_LAYOUT.gap), size: PATTERN_LAYOUT.tile });
  }
  return rects;
}

function cachedLabel(prefix) {
  let value = -1;
  let text = '';
  return function label(next) {
    if (next !== value) {
      value = next;
      text = prefix + next;
    }
    return text;
  };
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };
  const scoreLabel = cachedLabel('Score ');
  const roundLabel = cachedLabel('Round ');
  const finalLabel = cachedLabel('Score ');
  const bestLabel = cachedLabel('Best ');

  const fonts = new Map();
  function font(size, bold) {
    const key = `${bold ? 'b' : ''}${size}`;
    if (!fonts.has(key)) fonts.set(key, `${bold ? 'bold ' : ''}${size}px ${FONT}`);
    return fonts.get(key);
  }

  function text(value, x, y, size, color, align, bold) {
    context.font = font(size, bold);
    context.fillStyle = color;
    context.textAlign = align;
    context.textBaseline = 'alphabetic';
    context.fillText(value, x, y);
  }

  function tile(x, y, size, fill, edge) {
    context.fillStyle = fill;
    context.fillRect(x, y, size, size);
    if (edge) {
      context.strokeStyle = edge;
      context.lineWidth = 2;
      context.strokeRect(x + 1, y + 1, size - 2, size - 2);
    }
  }

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  /** CSS-pixel click coordinates (relative to the canvas) into logical field coordinates. */
  function toLogical(cssX, cssY) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
    const x = (rect.width - FIELD.width * scale) / 2;
    const y = (rect.height - FIELD.height * scale) / 2;
    return { x: (cssX - x) / scale, y: (cssY - y) / scale };
  }

  /** The rack letter at logical coordinates, or null when the point is on no tile. */
  function letterAt(x, y) {
    for (let index = 0; index < 26; index += 1) {
      const rect = rackRect(index);
      if (x >= rect.x && x < rect.x + rect.size && y >= rect.y && y < rect.y + rect.size) {
        return String.fromCharCode(65 + index);
      }
    }
    return null;
  }

  function drawKeyIcon(x, y, filled) {
    context.fillStyle = filled ? PALETTE.key : PALETTE.rackUsed;
    context.beginPath();
    context.arc(x, y, 8, 0, Math.PI * 2);
    context.fill();
    context.fillRect(x + 6, y - 2, 16, 4);
    context.fillRect(x + 16, y - 2, 4, 9);
    context.fillRect(x + 10, y - 2, 4, 7);
  }

  function drawHud(state) {
    context.textBaseline = 'alphabetic';
    text('KEYSTONE', 24, 44, 28, PALETTE.accent, 'left', true);
    text(roundLabel(state.round) + ` / ${ROUNDS}`, FIELD.width / 2, 44, 24, PALETTE.text, 'center');
    text(scoreLabel(state.score), FIELD.width - 24, 44, 24, PALETTE.text, 'right');
    text('KEYS', 24, 92, 18, PALETTE.muted, 'left', true);
    for (let i = 0; i < KEYS_PER_ROUND; i += 1) drawKeyIcon(96 + i * 34, 86, i < state.keysLeft);
    context.fillStyle = PALETTE.panelEdge;
    context.fillRect(24, 108, FIELD.width - 48, 2);
  }

  function drawPatterns(state, reveal) {
    const rows = state.patterns;
    for (let row = 0; row < rows.length; row += 1) {
      const pattern = rows[row];
      const y = PATTERN_LAYOUT.top + row * (PATTERN_LAYOUT.tile + PATTERN_LAYOUT.rowGap);
      const rects = patternRects(pattern);
      for (let i = 0; i < pattern.pattern.length; i += 1) {
        const rect = rects[i];
        const ch = pattern.pattern[i];
        if (ch === '_') {
          if (pattern.solved) {
            tile(rect.x, y, rect.size, PALETTE.solved);
            text(pattern.solvedWord[pattern.blankAt].toUpperCase(), rect.x + rect.size / 2, y + rect.size / 2 + 11, TILE_FONT, PALETTE.solvedText, 'center', true);
          } else if (reveal) {
            tile(rect.x, y, rect.size, PALETTE.missed);
            text(pattern.word[pattern.blankAt].toUpperCase(), rect.x + rect.size / 2, y + rect.size / 2 + 11, TILE_FONT, PALETTE.text, 'center', true);
          } else {
            tile(rect.x, y, rect.size, PALETTE.blank, PALETTE.panelEdge);
            text('?', rect.x + rect.size / 2, y + rect.size / 2 + 11, TILE_FONT, PALETTE.blankText, 'center', true);
          }
        } else {
          const fill = pattern.solved ? PALETTE.solved : PALETTE.tile;
          const color = pattern.solved ? PALETTE.solvedText : PALETTE.tileText;
          tile(rect.x, y, rect.size, fill);
          text(ch.toUpperCase(), rect.x + rect.size / 2, y + rect.size / 2 + 11, TILE_FONT, color, 'center', true);
        }
      }
    }
  }

  function drawRack(state) {
    for (let index = 0; index < 26; index += 1) {
      const letter = String.fromCharCode(65 + index);
      const rect = rackRect(index);
      const used = state.usedLetters.has(letter);
      let fill = PALETTE.tile;
      let color = PALETTE.tileText;
      if (used) {
        const last = state.lastPick !== null && state.lastPick.letter === letter;
        fill = last && !state.lastPick.missed ? PALETTE.solved : PALETTE.rackUsed;
        color = last && !state.lastPick.missed ? PALETTE.solvedText : PALETTE.muted;
      }
      tile(rect.x, rect.y, rect.size, fill);
      text(letter, rect.x + rect.size / 2, rect.y + rect.size / 2 + 9, RACK_FONT, color, 'center', true);
    }
  }

  function drawMessage(state) {
    // One line under the last pattern row, above the rack.
    const messageY = PATTERN_LAYOUT.top + 5 * (PATTERN_LAYOUT.tile + PATTERN_LAYOUT.rowGap) + 8;
    const color = state.lastPick !== null && state.lastPick.isKeystone ? PALETTE.accent : PALETTE.text;
    text(state.message, FIELD.width / 2, messageY, 24, color, 'center');
  }

  function drawPanel(title, lines, prompt, accentTitle) {
    const lineHeight = 32;
    const height = 120 + lines.length * lineHeight + 86;
    const width = 860;
    const x = (FIELD.width - width) / 2;
    const y = (FIELD.height - height) / 2;
    context.fillStyle = PALETTE.panel;
    context.fillRect(x, y, width, height);
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 2;
    context.strokeRect(x + 1, y + 1, width - 2, height - 2);
    text(title, FIELD.width / 2, y + 76, 46, accentTitle ? PALETTE.accent : PALETTE.text, 'center', true);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      text(line.text, FIELD.width / 2, y + 128 + i * lineHeight, line.size || 21, line.color || PALETTE.muted, 'center', line.bold);
    }
    text(prompt, FIELD.width / 2, y + height - 36, 23, PALETTE.accent, 'center');
  }

  const TITLE_LINES = [
    { text: 'Five words share one missing letter — the keystone.', size: 22, color: PALETTE.text },
    { text: 'Pick a letter: it is tried in every blank at once.', size: 22, color: PALETTE.text },
    { text: 'Each word it completes scores 10 points per letter.', size: 22, color: PALETTE.text },
    { text: 'Find the keystone itself: +50. Solve all five: +25.', size: 22, color: PALETTE.text },
    { text: 'You get 3 keys (picks) per round, 6 rounds a game.', size: 22, color: PALETTE.text },
    { text: 'A pick that completes nothing still costs a key.', size: 22, color: PALETTE.text },
    { text: '', size: 22 },
    { text: 'CONTROLS', size: 19, color: PALETTE.accent, bold: true },
    { text: 'Click a letter tile, or press A–Z on the keyboard.', size: 22, color: PALETTE.text },
    { text: 'Enter or Space: start · next round · play again.', size: 22, color: PALETTE.text },
  ];

  function drawTitle(state, best) {
    context.fillStyle = PALETTE.felt;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    // A quiet row of letter tiles across the top and bottom, as decoration: small enough
    // to clear the panel.
    const word = 'KEYSTONE';
    for (let i = 0; i < word.length; i += 1) {
      tile(24 + i * 64, 14, 40, PALETTE.panel, PALETTE.panelEdge);
      text(word[i], 24 + i * 64 + 20, 14 + 28, 22, PALETTE.muted, 'center', true);
      tile(24 + i * 64, FIELD.height - 54, 40, PALETTE.panel, PALETTE.panelEdge);
      text(word[i], 24 + i * 64 + 20, FIELD.height - 54 + 28, 22, PALETTE.muted, 'center', true);
    }
    const lines = [{ text: 'One letter, five words.', size: 24, color: PALETTE.muted }, ...TITLE_LINES];
    lines.push({ text: bestLabel(best), size: 21, color: PALETTE.muted });
    drawPanel('KEYSTONE', lines, 'Press Enter or click to play', true);
  }

  function drawPlay(state) {
    context.fillStyle = PALETTE.felt;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    drawHud(state);
    drawPatterns(state, false);
    drawMessage(state);
    drawRack(state);
  }

  function drawRoundEnd(state) {
    drawPlay(state);
    context.fillStyle = 'rgba(12, 9, 4, 0.72)';
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    const found = state.roundWords.length > 0
      ? state.roundWords.map((w) => w.toUpperCase()).join(', ')
      : 'no words this round';
    const lines = [
      { text: `The keystone was ${state.keystone}.`, size: 23, color: PALETTE.accent, bold: true },
      { text: `Words found: ${found}`, size: 21, color: PALETTE.text },
      { text: `Round score: ${state.roundScore}  ·  Total: ${state.score}`, size: 21, color: PALETTE.text },
      { text: state.sweep ? 'Clean sweep — all five words solved! +25' : '', size: 21, color: PALETTE.muted },
    ];
    const prompt = state.round >= ROUNDS ? 'Press Enter for the final score' : `Press Enter for Round ${state.round + 1}`;
    drawPanel(`Round ${state.round} done`, lines, prompt, false);
  }

  function drawOver(state, best) {
    context.fillStyle = PALETTE.felt;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    const total = PATTERNS_PER_ROUND * ROUNDS;
    const bestPick = state.bestPick;
    const lines = [
      { text: finalLabel(state.score), size: 30, color: PALETTE.accent, bold: true },
      { text: `You found ${state.foundWords.length} of ${total} words.`, size: 22, color: PALETTE.text },
      {
        text: bestPick === null
          ? 'No word was completed this game.'
          : `Best key: ${bestPick.letter} — ${bestPick.completed.length} word${bestPick.completed.length === 1 ? '' : 's'}, +${bestPick.points} points.`,
        size: 21, color: PALETTE.text,
      },
      { text: bestLabel(best), size: 21, color: PALETTE.muted },
      { text: '', size: 21 },
      { text: 'Six rounds, one keystone each. Every game hides new ones.', size: 21, color: PALETTE.muted },
    ];
    drawPanel('Game over', lines, 'Press Enter or click to play again', true);
  }

  /** Paint one frame: the field for the screen the game is on. */
  function draw(state, screen, best) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    if (screen === SCREEN_TITLE) drawTitle(state, best);
    else if (screen === SCREEN_PLAY) drawPlay(state);
    else if (screen === SCREEN_ROUND_END) drawRoundEnd(state);
    else if (screen === SCREEN_OVER) drawOver(state, best);
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, toLogical, letterAt };
}
