// A small seeded random number generator (mulberry32): the same seed gives the same rounds,
// which is what makes the screenshot scenes repeatable and the game fair to replay.

export function createRandom(seed) {
  let state = seed | 0;
  return function random() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick an element of `items` using `random`, without replacement from the caller's copy. */
export function pickFrom(random, items) {
  const index = Math.floor(random() * items.length);
  return items.splice(index, 1)[0];
}

/** Shuffle a copy of `items` in place order, using `random`. */
export function shuffled(random, items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}
