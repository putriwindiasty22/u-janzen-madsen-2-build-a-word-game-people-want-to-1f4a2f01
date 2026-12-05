// KEYSTONE — one letter, five words.
// Every tuning number, colour and layout constant in one place. The playfield is a fixed
// 1280x720 logical area; the renderer scales it to the window, so no rule below depends on
// the screen size.

export const FIELD = { width: 1280, height: 720 };

/** How many word-patterns a round shows, and how many letter-picks a round allows. */
export const PATTERNS_PER_ROUND = 5;
export const KEYS_PER_ROUND = 3;
/** How many rounds a full game lasts. */
export const ROUNDS = 6;

/** Points for a completed word: ten per letter. */
export const POINTS_PER_LETTER = 10;
/** Bonus when one pick completes every pattern still open in the round. */
export const KEYSTONE_BONUS = 50;
/** Bonus when a round ends with all five patterns solved. */
export const SWEEP_BONUS = 25;

/** Letters the game may pick as a round's keystone: each must have plenty of words. */
export const KEYSTONE_LETTERS = ['A', 'E', 'I', 'O', 'U', 'T', 'S', 'R', 'N', 'L', 'C', 'H', 'D', 'M', 'P', 'B', 'G', 'F', 'W', 'K', 'Y'];

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'keystone.best';

export const PALETTE = {
  backdrop: '#171209',
  felt: '#221a10',
  panel: '#2e2415',
  panelEdge: '#4a3a20',
  tile: '#f3e7c8',
  tileText: '#241c0e',
  blank: '#f2c94c',
  blankText: '#241c0e',
  solved: '#5cb85c',
  solvedText: '#10240f',
  missed: '#d95f4b',
  text: '#f3e7c8',
  muted: '#b3a37e',
  accent: '#f2c94c',
  key: '#f2c94c',
  rackUsed: '#4a3a20',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** The pattern rows: five rows of letter tiles, centred. */
export const PATTERN_LAYOUT = {
  tile: 56,
  gap: 8,
  rowGap: 18,
  top: 140,
  maxWordLength: 6,
};

/** The alphabet rack: two rows of thirteen tiles at the bottom. */
export const RACK_LAYOUT = {
  tile: 52,
  gap: 10,
  rowGap: 10,
  top: 556,
  perRow: 13,
};
