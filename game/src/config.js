// Pip & the Last Light — shared constants and the item catalogue.
// A point-and-click adventure: Pip, a young lighthouse keeper, must light
// the great lamp before dawn. Everything here is original: our own names,
// art, sounds and story.

export const STAGE_W = 1280;
export const STAGE_H = 640;
export const CHAPTERS = [
  { id: 'cottage', title: 'Chapter 1 — The Cottage', hint: 'Gather oil, matches and the lens cloth.' },
  { id: 'stairs', title: 'Chapter 2 — The Winding Stair', hint: 'Light the dark, wind the old clockwork.' },
  { id: 'lamp', title: 'Chapter 3 — The Lamp Room', hint: 'Clean the lens, feed the lamp, find the star.' },
];

// Item catalogue. Each item carries a small inline-SVG icon (drawn by us),
// a name, and one line Pip says when he picks it up.
export const ITEMS = {
  oil: {
    id: 'oil',
    name: 'Oil Can',
    blurb: 'Lamp oil, smelling faintly of the sea.',
    pickup: 'Oil — good. The lamp drinks a whole can a night.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true"><g><rect x="12" y="18" width="24" height="22" rx="4" fill="#c97b2d" stroke="#7a4a16" stroke-width="2"/><path d="M36 22 L44 14" stroke="#7a4a16" stroke-width="4" stroke-linecap="round"/><path d="M20 18 v-6 a4 4 0 0 1 8 0 v6" fill="none" stroke="#7a4a16" stroke-width="3"/><circle cx="24" cy="29" r="5" fill="#f4d35e" stroke="#7a4a16" stroke-width="2"/></g></svg>`,
  },
  matches: {
    id: 'matches',
    name: 'Matches',
    blurb: 'A box of matches, nearly full.',
    pickup: 'Matches. Dry, thank the stars. One spark is all we need.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true"><g><rect x="8" y="16" width="32" height="20" rx="3" fill="#b3392e" stroke="#6e1f18" stroke-width="2"/><rect x="8" y="16" width="32" height="7" fill="#e8dcc3"/><path d="M14 27 h10 M14 31 h14" stroke="#f4d35e" stroke-width="2" stroke-linecap="round"/><circle cx="36" cy="29" r="3" fill="#f4d35e"/></g></svg>`,
  },
  key: {
    id: 'key',
    name: 'Brass Key',
    blurb: 'A small brass key, warm from the rug.',
    pickup: 'A brass key! It was under the rug all along. Miso knew.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true"><g><circle cx="16" cy="24" r="8" fill="none" stroke="#d9a441" stroke-width="4"/><path d="M24 24 h18 M36 24 v7 M42 24 v5" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/></g></svg>`,
  },
  cloth: {
    id: 'cloth',
    name: 'Lens Cloth',
    blurb: 'Soft cloth for the great lens. Smells of lavender.',
    pickup: 'The lens cloth — folded, lavender-scented, exactly where Mother left it.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true"><g><path d="M10 14 h28 a4 4 0 0 1 4 4 v16 a4 4 0 0 1 -4 4 h-28 a4 4 0 0 1 -4 -4 v-16 a4 4 0 0 1 4 -4 z" fill="#7fb3d5" stroke="#3d6e8e" stroke-width="2"/><path d="M10 22 h28 M10 30 h28" stroke="#a8cbe0" stroke-width="2"/><path d="M18 14 l4 8 M30 14 l-4 8" stroke="#3d6e8e" stroke-width="2"/></g></svg>`,
  },
  chart: {
    id: 'chart',
    name: 'Star Chart',
    blurb: 'A chart of the winter stars, inked by hand.',
    pickup: 'The star chart. "Find the star that never sets."',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true"><g><rect x="8" y="8" width="32" height="32" rx="3" fill="#f3e9d2" stroke="#8a6d3b" stroke-width="2"/><circle cx="16" cy="16" r="2" fill="#2c3e50"/><circle cx="30" cy="14" r="2.5" fill="#2c3e50"/><circle cx="24" cy="26" r="2" fill="#2c3e50"/><circle cx="34" cy="30" r="2" fill="#2c3e50"/><circle cx="14" cy="32" r="1.8" fill="#2c3e50"/><path d="M16 16 L24 26 L30 14 M24 26 L34 30" stroke="#8a6d3b" stroke-width="1.4" fill="none"/></g></svg>`,
  },
};

export const ITEM_ORDER = ['oil', 'matches', 'key', 'cloth', 'chart'];

// Dialogue speakers and their colours in the dialogue box.
export const SPEAKERS = {
  pip: { name: 'Pip', color: '#f4d35e' },
  beak: { name: 'Captain Beak', color: '#a8d8ea' },
  miso: { name: 'Miso', color: '#f2a6c0' },
  note: { name: 'A faded note', color: '#d8c9a3' },
  game: { name: '', color: '#ffffff' },
};
