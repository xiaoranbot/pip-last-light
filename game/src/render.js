// Pip & the Last Light — rendering: the painted scene, its glowing hotspots,
// the dialogue box, the inventory strip and the HUD. The scene is one SVG;
// hotspots are drawn as soft gold rings over their shapes so a player can
// see at a glance what can be touched.

import { CHAPTERS, ITEMS, SPEAKERS } from './config.js';
import { SCENES } from './scenes.js';

const IDLE_LINES = [
  'The lamp must be lit before dawn. Oil, matches, and the lens cloth — that is the whole of it.',
  'The stair is dark, the clockwork is asleep, and the lamp room waits above.',
  'The lens, the oil, the lamp — and then the star that never sets.',
];

function shapeMarkup(h) {
  const s = h.shape;
  if (s.type === 'rect') return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="10"/>`;
  if (s.type === 'circle') return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}"/>`;
  return `<ellipse cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}"/>`;
}

export function renderScene(state) {
  const scene = SCENES[state.chapter];
  const svg = document.getElementById('scene');
  const rings = scene.hotspots.map((h) => `
    <g class="hotspot" data-hotspot="${h.id}" data-label="${h.label}">
      ${shapeMarkup(h).replace('/>', ' class="hotspot-hit"/>')}
      ${shapeMarkup(h).replace('/>', ' class="hotspot-ring"/>')}
    </g>`).join('');
  svg.innerHTML = scene.art(state) + rings;
}

export function renderDialogue(state) {
  const box = document.getElementById('dialogue');
  const line = state.dialogue[0];
  const speakerEl = document.getElementById('dlg-speaker');
  const textEl = document.getElementById('dlg-text');
  const moreEl = document.getElementById('dlg-more');
  if (line) {
    const sp = SPEAKERS[line.speaker] || SPEAKERS.game;
    speakerEl.textContent = sp.name;
    speakerEl.style.color = sp.color;
    textEl.textContent = line.text;
    moreEl.textContent = state.dialogue.length > 1 ? '▼ more' : '▼';
    box.classList.remove('idle');
  } else {
    speakerEl.textContent = 'Pip';
    speakerEl.style.color = SPEAKERS.pip.color;
    textEl.textContent = IDLE_LINES[state.chapter];
    moreEl.textContent = '';
    box.classList.add('idle');
  }
}

export function renderInventory(state) {
  const strip = document.getElementById('inventory');
  const owned = state.inventory;
  strip.innerHTML = owned.map((id) => {
    const item = ITEMS[id];
    const sel = state.selected === id ? ' selected' : '';
    return `<button class="slot${sel}" data-item="${id}" title="${item.name} — ${item.blurb}" aria-label="${item.name}">
      <span class="slot-icon">${item.icon}</span>
      <span class="slot-name">${item.name}</span>
    </button>`;
  }).join('') + [0, 1].map(() => `<span class="slot empty" aria-hidden="true"><span class="slot-icon">·</span><span class="slot-name">—</span></span>`).slice(0, Math.max(0, 2 - owned.length)).join('');
  const count = document.getElementById('inv-count');
  if (count) count.textContent = `${owned.length} item${owned.length === 1 ? '' : 's'}`;
}

export function renderHud(state) {
  const scene = SCENES[state.chapter];
  document.getElementById('chapter-title').textContent = scene.title;
  document.getElementById('chapter-hint').textContent = CHAPTERS[state.chapter].hint;
  document.getElementById('moves').textContent = `Moves: ${state.moves}`;
  const win = document.getElementById('win');
  if (state.won) {
    win.classList.add('show');
    const mins = Math.floor((Date.now() - state.startedAt) / 60000);
    const secs = Math.round(((Date.now() - state.startedAt) % 60000) / 1000);
    document.getElementById('win-stats').textContent = `Lit in ${state.moves} moves and ${mins}:${String(secs).padStart(2, '0')} — the ships are safe tonight.`;
  } else {
    win.classList.remove('show');
  }
}

export function renderAll(state) {
  renderScene(state);
  renderDialogue(state);
  renderInventory(state);
  renderHud(state);
}
