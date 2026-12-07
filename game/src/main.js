// Pip & the Last Light — bootstrap: wire the stage, the dialogue box, the
// inventory and the HUD to the engine, and stage a screenshot scene when the
// page is opened with ?shot=<name>. Keyboard: H hint, M mute, Esc deselect.

import { freshState } from './state.js';
import { chapterIntro, handleHotspot, hint } from './engine.js';
import { renderAll, renderDialogue, renderHud, renderInventory } from './render.js';
import { isMuted, setMuted, startWind } from './audio.js';
import { stageShot } from './shots.js';

const state = freshState();
let staged = false;

function currentShot() {
  const params = new URLSearchParams(window.location.search);
  return params.get('shot');
}

function showTitle(show) {
  document.getElementById('title').classList.toggle('show', show);
}

function startGame() {
  showTitle(false);
  startWind();
  chapterIntro(state);
  renderAll(state);
}

function bind() {
  const svg = document.getElementById('scene');
  svg.addEventListener('click', (event) => {
    const hit = event.target.closest('[data-hotspot]');
    if (!hit) return;
    handleHotspot(state, hit.dataset.hotspot);
    renderAll(state);
  });
  svg.addEventListener('mousemove', (event) => {
    const hit = event.target.closest('[data-hotspot]');
    const tip = document.getElementById('tooltip');
    if (!hit) {
      tip.classList.remove('show');
      return;
    }
    tip.textContent = hit.dataset.label;
    const stage = document.getElementById('stage');
    const rect = stage.getBoundingClientRect();
    tip.style.left = `${event.clientX - rect.left + 14}px`;
    tip.style.top = `${event.clientY - rect.top + 10}px`;
    tip.classList.add('show');
  });
  svg.addEventListener('mouseleave', () => {
    document.getElementById('tooltip').classList.remove('show');
  });

  document.getElementById('dialogue').addEventListener('click', () => {
    if (state.dialogue.length > 0) state.dialogue.shift();
    renderDialogue(state);
  });

  document.getElementById('inventory').addEventListener('click', (event) => {
    const slot = event.target.closest('[data-item]');
    if (!slot) return;
    const id = slot.dataset.item;
    state.selected = state.selected === id ? null : id;
    renderInventory(state);
  });

  document.getElementById('hint-btn').addEventListener('click', () => {
    hint(state);
    renderDialogue(state);
  });
  document.getElementById('mute-btn').addEventListener('click', () => {
    setMuted(!isMuted());
    document.getElementById('mute-btn').textContent = isMuted() ? '🔇 Muted' : '🔊 Sound';
  });
  document.getElementById('start-btn').addEventListener('click', startGame);
  document.getElementById('again-btn').addEventListener('click', () => {
    const keep = state.startedAt;
    Object.assign(state, freshState(), { startedAt: keep });
    showTitle(false);
    chapterIntro(state);
    renderAll(state);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'h' || event.key === 'H') {
      hint(state);
      renderDialogue(state);
    } else if (event.key === 'm' || event.key === 'M') {
      setMuted(!isMuted());
      document.getElementById('mute-btn').textContent = isMuted() ? '🔇 Muted' : '🔊 Sound';
    } else if (event.key === 'Escape') {
      state.selected = null;
      renderInventory(state);
    } else if (event.key === ' ' || event.key === 'Enter') {
      if (state.dialogue.length > 0) {
        state.dialogue.shift();
        renderDialogue(state);
      }
    }
  });
}

function boot() {
  bind();
  // A read-only hook for the playtest: lets a test read the live state
  // (dialogue queue, flags, inventory) without touching the game.
  window.__gameState = state;
  const shot = currentShot();
  if (shot) {
    staged = true;
    showTitle(false);
    stageShot(shot, state);
    renderAll(state);
    document.body.classList.add('staged');
    window.__shotReady = true;
    return;
  }
  renderAll(state);
  showTitle(true);
  window.__shotReady = true;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

export { staged, state };
