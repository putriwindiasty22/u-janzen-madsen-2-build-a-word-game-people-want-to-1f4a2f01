// Keyboard and pointer input. Letter keys (A-Z) are queued as picks, one per press; Enter
// or Space is queued as a confirm (start, next round, play again). Clicks are queued with
// their position, so the loop can tell which letter tile was tapped. Queues are taken once
// by the loop, so a press between two frames is never lost and never counted twice.

export const ACTION_CONFIRM = 1;

export function createInput(target) {
  let actions = 0;
  const letters = [];
  const clicks = [];

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (event.code === 'Space' || event.code === 'Enter') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (event.code.startsWith('Key') && event.code.length === 4) {
      letters.push(event.code.slice(3));
      event.preventDefault();
    }
  });
  // A key released while the tab is hidden never sends keyup: nothing here is held, so there
  // is nothing to let go of on blur.
  // A click is reported with its position and nothing else: the loop decides whether it
  // lands on a letter tile (a pick) or elsewhere (advance), so one click never does both.
  target.addEventListener('pointerdown', (event) => {
    const rect = target.getBoundingClientRect();
    clicks.push({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  });

  return {
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The letter keys pressed since the last call, in order. */
    takeLetters() {
      return letters.splice(0, letters.length);
    },
    /** The click positions since the last call, in CSS pixels relative to the canvas. */
    takeClicks() {
      return clicks.splice(0, clicks.length);
    },
  };
}
