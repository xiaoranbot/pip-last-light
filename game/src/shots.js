// Pip & the Last Light — staged scenes for screenshots. Each stage sets the
// game to a real, reachable state (the same flags a player would have after
// playing that far) and queues the dialogue line the screenshot should show.
// Deterministic: no timers, no randomness, so every render is identical.

import { say, takeItem } from './state.js';

/**
 * Put `state` into the named staged scene and return the dialogue line to
 * show. Names: cottage | stairs | lamp | dawn. Any other name is cottage.
 */
export function stageShot(name, state) {
  state.dialogue = [];
  if (name === 'stairs') {
    state.chapter = 1;
    state.flags.candleLit = true;
    state.flags.noteRead = true;
    takeItem(state, 'key');
    takeItem(state, 'cloth');
    state.moves = 14;
    say(state, 'beak', 'Caw! The gull cries first, the bell answers, the wave carries it home.');
    say(state, 'pip', 'Gull, bell, wave. Mother’s note, and Beak agrees for once. Let’s wake the clockwork.');
    return;
  }
  if (name === 'lamp') {
    state.chapter = 2;
    state.flags.lensClean = true;
    state.flags.oilPoured = true;
    takeItem(state, 'chart');
    takeItem(state, 'matches');
    state.moves = 27;
    say(state, 'pip', 'The lens is clean, the oil is in. One match — and then the stars must line up.');
    return;
  }
  if (name === 'dawn') {
    state.chapter = 2;
    state.flags.lensClean = true;
    state.flags.oilPoured = true;
    state.flags.lampLit = true;
    state.flags.starPicked = 'star3';
    state.won = true;
    takeItem(state, 'chart');
    takeItem(state, 'matches');
    state.moves = 34;
    // A win that took a little while: the stats line reads like a real night.
    state.startedAt = Date.now() - 432000;
    say(state, 'pip', 'The third star — the one that never sets. The beam leaps out across the sea, and dawn is coming.');
    return;
  }
  // cottage (the cover): oil and matches already in the inventory, the drawer
  // still locked, Pip mid-sentence about what the night needs.
  state.chapter = 0;
  takeItem(state, 'oil');
  takeItem(state, 'matches');
  state.moves = 3;
  say(state, 'pip', 'The lamp must be lit before dawn — oil, matches, and the lens cloth. The drawer is locked, and the key is somewhere in this room.');
}
