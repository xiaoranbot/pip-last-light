// Pip & the Last Light — game state: one plain object, one fresh start.
// Chapters: 0 cottage, 1 stairs, 2 lamp room. Flags record every puzzle step;
// inventory holds item ids in the order they were picked up.

import { ITEM_ORDER } from './config.js';

export function freshState() {
  return {
    chapter: 0,
    inventory: [],
    selected: null,
    moves: 0,
    startedAt: Date.now(),
    won: false,
    dialogue: [],
    flags: {
      rugLifted: false,
      drawerOpen: false,
      candleLit: false,
      noteRead: false,
      gearsPressed: [],
      mechanismWound: false,
      lensClean: false,
      oilPoured: false,
      lampLit: false,
      starPicked: null,
    },
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function takeItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
  state.inventory.sort((a, b) => ITEM_ORDER.indexOf(a) - ITEM_ORDER.indexOf(b));
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}

/** Queue a line of dialogue: { speaker, text }. Shown one at a time. */
export function say(state, speaker, text) {
  state.dialogue.push({ speaker, text });
}

/** What the chapter doors need before Pip may pass. */
export function missingForDoor(state) {
  if (state.chapter === 0) {
    const need = ['oil', 'matches', 'cloth'];
    return need.filter((id) => !hasItem(state, id));
  }
  if (state.chapter === 1) {
    if (!state.flags.mechanismWound) return ['mechanism'];
    if (!hasItem(state, 'chart')) return ['chart'];
    return [];
  }
  return [];
}

export function elapsedSeconds(state) {
  return Math.max(0, Math.round((Date.now() - state.startedAt) / 1000));
}
