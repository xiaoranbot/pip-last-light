// Pip & the Last Light — the three scenes: their painted art and hotspots.
// Art is hand-built SVG (gradients, soft shapes, a grain filter for a painted
// feel). Every hotspot carries a label and a "look" line; the rules for what a
// click does live in engine.js, keyed by hotspot id.

export const SCENES = [
  {
    id: 'cottage',
    title: 'Chapter 1 — The Cottage',
    art: (s) => `
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2d8a7"/><stop offset="1" stop-color="#dfb377"/></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2b"/><stop offset="1" stop-color="#6b4420"/></linearGradient>
      <linearGradient id="storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e4a6b"/><stop offset="1" stop-color="#5d7d9e"/></linearGradient>
      <radialGradient id="fireglow" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stop-color="#ffca6a" stop-opacity="0.9"/><stop offset="1" stop-color="#ffca6a" stop-opacity="0"/></radialGradient>
      <radialGradient id="lampglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0"/></filter>
    </defs>
    <rect x="0" y="0" width="1280" height="640" fill="url(#wall)"/>
    <rect x="0" y="470" width="1280" height="170" fill="url(#floor)"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="0" y="${478 + i * 21}" width="1280" height="3" fill="#5d3a1a" opacity="0.5"/>`).join('')}
    <rect x="0" y="0" width="1280" height="640" filter="url(#grain)" opacity="0.6"/>
    <!-- window with the storm outside -->
    <g>
      <rect x="968" y="52" width="252" height="252" rx="10" fill="#4a3220"/>
      <rect x="980" y="64" width="228" height="228" rx="6" fill="url(#storm)"/>
      <circle cx="1040" cy="110" r="26" fill="#e8e4d8" opacity="0.85"/>
      <path d="M1000 180 q30 -18 60 0 M1060 220 q30 -18 60 0 M1000 260 q30 -18 60 0" stroke="#8fa8c0" stroke-width="3" fill="none" opacity="0.7"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="${1000 + i * 38}" y1="90" x2="${990 + i * 38}" y2="150" stroke="#cfe0ee" stroke-width="2" opacity="0.55"/>`).join('')}
      <line x1="1094" y1="64" x2="1094" y2="292" stroke="#4a3220" stroke-width="8"/>
      <line x1="980" y1="178" x2="1208" y2="178" stroke="#4a3220" stroke-width="8"/>
      <ellipse cx="1094" cy="296" rx="130" ry="10" fill="#6b4420"/>
    </g>
    <!-- Captain Beak the gull, perched on the sill -->
    <g class="beak" transform="translate(1000 268)">
      <ellipse cx="0" cy="14" rx="20" ry="14" fill="#f2f4f6" stroke="#b9c4cc" stroke-width="2"/>
      <circle cx="12" cy="-4" r="10" fill="#f2f4f6" stroke="#b9c4cc" stroke-width="2"/>
      <path d="M20 -6 l14 3 -14 4 z" fill="#e8912d"/>
      <circle cx="15" cy="-7" r="2" fill="#222"/>
      <path d="M-18 8 q-8 -14 4 -18" stroke="#dfe6ea" stroke-width="8" fill="none" stroke-linecap="round"/>
    </g>
    <!-- fireplace -->
    <g>
      <rect x="52" y="180" width="230" height="300" rx="8" fill="#9a6a4a" stroke="#6b4420" stroke-width="4"/>
      <rect x="82" y="330" width="170" height="150" rx="6" fill="#3a2416"/>
      <ellipse cx="167" cy="380" rx="90" ry="70" fill="url(#fireglow)"/>
      <g class="flame"><path d="M167 470 q-26 -52 -6 -88 q10 22 18 12 q-4 -30 12 -52 q4 26 16 30 q-6 -18 6 -34 q16 34 4 82 q-8 34 -50 50 z" fill="#f47b20"/><path d="M167 462 q-14 -30 0 -56 q12 20 12 40 q-2 14 -12 16 z" fill="#ffd23e"/></g>
      <rect x="42" y="160" width="250" height="26" rx="6" fill="#6b4420"/>
      <rect x="120" y="128" width="14" height="34" rx="4" fill="#f3e9d2"/><ellipse cx="127" cy="126" rx="5" ry="8" fill="#ffd23e"/>
    </g>
    <!-- shelf with the oil can -->
    <g>
      <rect x="330" y="150" width="200" height="14" rx="4" fill="#6b4420"/>
      <rect x="340" y="164" width="10" height="26" fill="#5d3a1a"/><rect x="510" y="164" width="10" height="26" fill="#5d3a1a"/>
      ${s.inventory.includes('oil') ? '' : `<g><rect x="392" y="104" width="46" height="46" rx="6" fill="#c97b2d" stroke="#7a4a16" stroke-width="3"/><path d="M438 116 l16 -12" stroke="#7a4a16" stroke-width="6" stroke-linecap="round"/><circle cx="415" cy="127" r="9" fill="#f4d35e" stroke="#7a4a16" stroke-width="2"/></g>`}
      <rect x="350" y="118" width="30" height="32" rx="3" fill="#7fb3d5" stroke="#3d6e8e" stroke-width="2"/>
      <circle cx="480" cy="132" r="16" fill="#b3392e" stroke="#6e1f18" stroke-width="2"/>
    </g>
    <!-- coat on its hook, matches in the pocket -->
    <g>
      <circle cx="596" cy="96" r="8" fill="#4a3220"/>
      <path d="M596 104 L596 130 M560 140 q36 -22 72 0 l14 150 q-50 22 -100 0 z" fill="#3f6d8e" stroke="#2c4f68" stroke-width="3"/>
      <path d="M560 140 q36 10 72 0" stroke="#2c4f68" stroke-width="3" fill="none"/>
      <rect x="576" y="220" width="40" height="34" rx="4" fill="#35607e" stroke="#2c4f68" stroke-width="2"/>
      ${s.inventory.includes('matches') ? '' : `<rect x="584" y="212" width="24" height="14" rx="2" fill="#b3392e" stroke="#6e1f18" stroke-width="2"/>`}
      <path d="M596 130 v140" stroke="#2c4f68" stroke-width="3"/>
    </g>
    <!-- a framed painting of the Grey Rock light -->
    <g>
      <rect x="700" y="120" width="130" height="110" rx="6" fill="#6b4420" stroke="#4a3220" stroke-width="4"/>
      <rect x="710" y="130" width="110" height="90" rx="3" fill="#2e4a6b"/>
      <path d="M760 200 v-60 M748 150 h24 M744 200 h32" stroke="#f3e9d2" stroke-width="5" fill="none"/>
      <ellipse cx="765" cy="132" rx="14" ry="10" fill="#ffe9a8"/>
      <path d="M720 205 q20 -12 40 0 t40 0" stroke="#5d7d9e" stroke-width="4" fill="none"/>
    </g>
    <!-- the rug; the key hides under its corner -->
    <g>
      <ellipse cx="650" cy="545" rx="185" ry="52" fill="#a83232" stroke="#7c2424" stroke-width="4"/>
      <ellipse cx="650" cy="545" rx="140" ry="38" fill="none" stroke="#f4d35e" stroke-width="3"/>
      <ellipse cx="650" cy="545" rx="95" ry="24" fill="none" stroke="#f4d35e" stroke-width="2"/>
      ${s.flags.rugLifted && !s.inventory.includes('key') ? `<g><circle cx="770" cy="520" r="9" fill="none" stroke="#d9a441" stroke-width="4"/><path d="M779 520 h20 M793 520 v7" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/></g>` : ''}
      ${s.flags.rugLifted ? `<path d="M780 500 q40 -18 60 6 l-8 26 q-30 -12 -52 -8 z" fill="#8c2b2b" stroke="#7c2424" stroke-width="2"/>` : ''}
    </g>
    <!-- Miso the cat, asleep on the rug -->
    <g class="miso" transform="translate(700 528)">
      <ellipse cx="0" cy="0" rx="42" ry="18" fill="#e8912d" stroke="#b96a1b" stroke-width="2"/>
      <circle cx="-34" cy="-12" r="15" fill="#e8912d" stroke="#b96a1b" stroke-width="2"/>
      <path d="M-46 -22 l-4 -12 12 6 z M-26 -24 l2 -12 10 8 z" fill="#e8912d" stroke="#b96a1b" stroke-width="2"/>
      <path d="M-38 -14 q4 3 8 0" stroke="#7a4a16" stroke-width="2" fill="none"/>
      <path d="M34 4 q22 -4 26 10" stroke="#b96a1b" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-8 -14 q10 4 22 2 M-8 -6 q10 4 22 2" stroke="#f4d35e" stroke-width="3" fill="none"/>
    </g>
    <!-- the drawer cabinet, locked until the brass key turns -->
    <g>
      <rect x="852" y="330" width="150" height="196" rx="8" fill="#7a5230" stroke="#5d3a1a" stroke-width="4"/>
      <rect x="866" y="346" width="122" height="74" rx="4" fill="#8a5a2b" stroke="#5d3a1a" stroke-width="2"/>
      <rect x="866" y="432" width="122" height="74" rx="4" fill="#8a5a2b" stroke="#5d3a1a" stroke-width="2"/>
      <circle cx="927" cy="383" r="7" fill="#d9a441" stroke="#7a4a16" stroke-width="2"/>
      <circle cx="927" cy="469" r="7" fill="#d9a441" stroke="#7a4a16" stroke-width="2"/>
      ${s.flags.drawerOpen ? `<g><rect x="866" y="346" width="122" height="74" rx="4" fill="#a06a35" stroke="#5d3a1a" stroke-width="2" transform="translate(0 -8)"/>${s.inventory.includes('cloth') ? '' : `<path d="M880 366 h96 v40 h-96 z" fill="#7fb3d5" stroke="#3d6e8e" stroke-width="2"/>`}</g>` : `<rect x="920" y="378" width="14" height="10" rx="2" fill="#3a2416"/>`}
    </g>
    <!-- the door out to the tower -->
    <g>
      <rect x="1060" y="180" width="150" height="346" rx="8" fill="#6b4420" stroke="#4a3220" stroke-width="4"/>
      <circle cx="1135" cy="300" r="34" fill="url(#storm)" stroke="#d9a441" stroke-width="5"/>
      <circle cx="1188" cy="360" r="7" fill="#d9a441" stroke="#7a4a16" stroke-width="2"/>
      <path d="M1075 200 h120 M1075 500 h120" stroke="#4a3220" stroke-width="3"/>
    </g>
    <!-- Pip, the keeper, lantern in hand -->
    <g class="pip" transform="translate(392 268)">
      <ellipse cx="0" cy="272" rx="66" ry="12" fill="#000" opacity="0.18"/>
      <circle cx="0" cy="196" r="14" fill="#2c4f68"/><circle cx="0" cy="228" r="14" fill="#2c4f68"/>
      <path d="M-34 128 q34 -26 68 0 l10 148 q-44 18 -88 0 z" fill="#f4c542" stroke="#c8932a" stroke-width="3"/>
      <path d="M-34 128 q34 14 68 0 l4 22 q-38 14 -76 0 z" fill="#e03131"/>
      <circle cx="0" cy="86" r="34" fill="#f6c89f" stroke="#d89a6a" stroke-width="2"/>
      <path d="M-34 82 q34 -34 68 0 q-4 -30 -34 -30 q-30 0 -34 30 z" fill="#5d3a1a"/>
      <circle cx="-13" cy="86" r="4" fill="#222"/><circle cx="13" cy="86" r="4" fill="#222"/>
      <path d="M-8 100 q8 6 16 0" stroke="#8a5a2b" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M-30 150 q-22 26 -8 52" stroke="#f4c542" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M30 150 q26 22 12 46" stroke="#f4c542" stroke-width="12" fill="none" stroke-linecap="round"/>
      <g transform="translate(46 196)"><rect x="-12" y="-16" width="24" height="34" rx="5" fill="#3a2416" stroke="#d9a441" stroke-width="2"/><rect x="-7" y="-10" width="14" height="22" rx="3" fill="#ffe9a8"/><ellipse cx="0" cy="2" rx="30" ry="26" fill="url(#lampglow)"/></g>
    </g>`,
    hotspots: [
      { id: 'picture', label: 'The painting', shape: { type: 'rect', x: 700, y: 120, w: 130, h: 110 }, look: 'A painting of the Grey Rock light in a gale, by Mother’s hand. The beam cuts the dark like a knife.' },
      { id: 'rug', label: 'The rug', shape: { type: 'ellipse', cx: 650, cy: 545, rx: 185, ry: 52 }, look: 'A hand-woven rug, red as rowan berries. One corner curls up, as if something were hidden under it.' },
      { id: 'shelf', label: 'The shelf', shape: { type: 'rect', x: 330, y: 80, w: 200, h: 110 }, look: 'Jars, a blue tin, and — there! — the oil can, right where I left it.' },
      { id: 'coat', label: "Pip's coat", shape: { type: 'rect', x: 548, y: 100, w: 110, h: 200 }, look: 'My old storm coat. The pocket bulges with something small and rectangular.' },
      { id: 'drawer', label: 'The drawer cabinet', shape: { type: 'rect', x: 852, y: 330, w: 150, h: 196 }, look: 'The cabinet where Mother kept the lens cloth. Locked, of course. The keyhole is small and brass.' },
      { id: 'door', label: 'The tower door', shape: { type: 'rect', x: 1060, y: 180, w: 150, h: 346 }, look: 'The door to the winding stair. Beyond it: three hundred steps and the great lamp.' },
      { id: 'window', label: 'The window', shape: { type: 'rect', x: 968, y: 52, w: 252, h: 252 }, look: 'Rain hammers the glass. Somewhere out there, ships are feeling their way through the dark.' },
      { id: 'beak', label: 'Captain Beak', shape: { type: 'circle', cx: 1000, cy: 272, r: 34 }, look: 'Captain Beak, the gull who thinks he owns this lighthouse. He knows every draught in the tower.' },
      { id: 'fireplace', label: 'The fireplace', shape: { type: 'rect', x: 52, y: 160, w: 230, h: 366 }, look: 'A good fire. It will keep the cottage warm while I am up in the lamp room.' },
      { id: 'miso', label: 'Miso the cat', shape: { type: 'ellipse', cx: 700, cy: 528, rx: 56, ry: 30 }, look: 'Miso, asleep on the warm rug. She has already decided tonight is not her problem.' },
      { id: 'pip', label: 'Pip', shape: { type: 'rect', x: 330, y: 260, w: 130, h: 280 }, look: 'That is me: Pip, keeper of the Grey Rock light, nineteen years old and already late.' },
    ],
  },
  {
    id: 'stairs',
    title: 'Chapter 2 — The Winding Stair',
    art: (s) => `
    <defs>
      <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a63"/><stop offset="1" stop-color="#232f47"/></linearGradient>
      <linearGradient id="stairsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a33"/><stop offset="1" stop-color="#2c4a6e"/></linearGradient>
      <radialGradient id="candlelight" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
      <filter id="grain2"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0"/></filter>
    </defs>
    <rect x="0" y="0" width="1280" height="640" fill="url(#stone)"/>
    <rect x="0" y="0" width="1280" height="640" filter="url(#grain2)" opacity="0.6"/>
    ${s.flags.candleLit ? '' : `<rect x="0" y="0" width="1280" height="640" fill="#060a18" opacity="0.45"/>`}
    <!-- moon window -->
    <g>
      <rect x="72" y="56" width="180" height="180" rx="90" fill="#101c38" stroke="#5d6b82" stroke-width="6"/>
      <rect x="92" y="76" width="140" height="140" rx="70" fill="url(#stairsky)"/>
      <circle cx="150" cy="130" r="30" fill="#e8e4d8"/><circle cx="140" cy="122" r="7" fill="#c9c2ae"/><circle cx="162" cy="140" r="5" fill="#c9c2ae"/>
      <circle cx="200" cy="100" r="2.5" fill="#fff"/><circle cx="120" cy="190" r="2" fill="#fff"/><circle cx="210" cy="180" r="2" fill="#fff"/>
    </g>
    <!-- the winding stair, rising to the lamp room door -->
    <g>
      <polygon points="330,586 330,560 412,560 412,508 494,508 494,456 576,456 576,404 658,404 658,352 740,352 740,300 822,300 822,248 904,248 904,196 1024,196 1024,586" fill="#2c3a55"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${330 + i * 82}" y="${560 - i * 52}" width="120" height="26" rx="4" fill="#55688a" stroke="#2c3a55" stroke-width="3"/>`).join('')}
      <polyline points="330,516 412,464 494,412 576,360 658,308 740,256 822,204 904,152 1000,152" fill="none" stroke="#7c8aa8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${330 + i * 82 + 40}" y1="${560 - i * 52}" x2="${330 + i * 82 + 40}" y2="${516 - i * 52}" stroke="#7c8aa8" stroke-width="4"/>`).join('')}
    </g>
    <!-- the door up to the lamp room -->
    <g>
      <rect x="1000" y="60" width="170" height="260" rx="10" fill="#4a3220" stroke="#2c1e10" stroke-width="4"/>
      <circle cx="1085" cy="160" r="30" fill="#1a2b4a" stroke="#d9a441" stroke-width="4"/>
      <circle cx="1140" cy="210" r="7" fill="#d9a441" stroke="#7a4a16" stroke-width="2"/>
      <path d="M1015 90 h140 M1015 290 h140" stroke="#2c1e10" stroke-width="3"/>
    </g>
    <!-- the candle sconce -->
    <g>
      <rect x="330" y="300" width="16" height="60" rx="4" fill="#8a6d3b"/>
      <rect x="322" y="286" width="32" height="16" rx="4" fill="#d9a441"/>
      ${s.flags.candleLit ? `<ellipse cx="338" cy="270" rx="90" ry="80" fill="url(#candlelight)"/><g class="flame"><path d="M338 282 q-10 -20 0 -34 q10 14 0 34 z" fill="#ffd23e"/><path d="M338 278 q-5 -10 0 -18 q5 8 0 18 z" fill="#fff3c4"/></g>` : `<rect x="332" y="258" width="12" height="30" rx="5" fill="#f3e9d2"/>`}
    </g>
    <!-- the faded note -->
    <g transform="rotate(-3 560 200)">
      <rect x="520" y="150" width="90" height="110" rx="4" fill="#f3e9d2" stroke="#8a6d3b" stroke-width="2"/>
      <path d="M534 176 h62 M534 196 h62 M534 216 h44 M534 236 h54" stroke="#5d4a2a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="565" cy="160" r="4" fill="#b3392e"/>
    </g>
    <!-- the three great gears: gull, bell, wave -->
    <g>
      ${[
        { id: 'gull', cx: 620, cy: 430, sym: 'M-14 4 q7 -12 14 0 q7 -12 14 0', label: 'GULL' },
        { id: 'bell', cx: 780, cy: 430, sym: 'M-12 12 a12 12 0 0 1 24 0 l3 8 h-30 z M0 -16 v6', label: 'BELL' },
        { id: 'wave', cx: 940, cy: 430, sym: 'M-16 6 q8 -12 16 0 q8 -12 16 0 M-16 14 q8 -12 16 0 q8 -12 16 0', label: 'WAVE' },
      ].map((g) => `
      <g class="gear ${s.flags.gearsPressed.includes(g.id) ? 'gear-done' : ''} ${s.flags.mechanismWound ? 'gear-spun' : ''}" data-gear="${g.id}">
        <circle cx="${g.cx}" cy="${g.cy}" r="58" fill="#8a6d3b" stroke="#5d4a2a" stroke-width="4"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return `<rect x="${g.cx - 7}" y="${g.cy - 70}" width="14" height="20" rx="3" fill="#8a6d3b" stroke="#5d4a2a" stroke-width="2" transform="rotate(${i * 45} ${g.cx} ${g.cy})"/>`; }).join('')}
        <circle cx="${g.cx}" cy="${g.cy}" r="40" fill="#c9a35f" stroke="#5d4a2a" stroke-width="3"/>
        <path d="${g.sym}" transform="translate(${g.cx} ${g.cy})" stroke="#3a2c14" stroke-width="4" fill="none" stroke-linecap="round"/>
        <text x="${g.cx}" y="${g.cy + 82}" text-anchor="middle" font-size="15" font-weight="700" letter-spacing="3" fill="${s.flags.gearsPressed.includes(g.id) ? '#ffd23e' : '#9aa8bf'}">${g.label}</text>
      </g>`).join('')}
    </g>
    <!-- the cupboard under the stairs -->
    <g>
      <rect x="180" y="440" width="170" height="150" rx="8" fill="#5d4a2a" stroke="#3a2c14" stroke-width="4"/>
      <rect x="196" y="456" width="138" height="118" rx="4" fill="#6b5636" stroke="#3a2c14" stroke-width="2"/>
      ${s.flags.mechanismWound ? `<g><rect x="196" y="456" width="138" height="118" rx="4" fill="#8a6d3b" transform="translate(0 -10)"/>${s.inventory.includes('chart') ? '' : `<g><rect x="220" y="486" width="90" height="56" rx="3" fill="#f3e9d2" stroke="#8a6d3b" stroke-width="2"/><circle cx="240" cy="504" r="3" fill="#2c3e50"/><circle cx="288" cy="500" r="4" fill="#2c3e50"/><circle cx="264" cy="524" r="3" fill="#2c3e50"/></g>`}</g>` : `<rect x="252" y="506" width="16" height="12" rx="2" fill="#2c1e10"/>`}
    </g>
    <!-- Pip on the stairs -->
    <g class="pip" transform="translate(430 330)">
      <ellipse cx="0" cy="212" rx="56" ry="10" fill="#000" opacity="0.25"/>
      <path d="M-28 100 q28 -22 56 0 l8 118 q-36 15 -72 0 z" fill="#f4c542" stroke="#c8932a" stroke-width="3"/>
      <path d="M-28 100 q28 12 56 0 l3 18 q-31 12 -62 0 z" fill="#e03131"/>
      <circle cx="0" cy="66" r="28" fill="#f6c89f" stroke="#d89a6a" stroke-width="2"/>
      <path d="M-28 62 q28 -28 56 0 q-3 -24 -28 -24 q-25 0 -28 24 z" fill="#5d3a1a"/>
      <circle cx="-11" cy="66" r="3.5" fill="#222"/><circle cx="11" cy="66" r="3.5" fill="#222"/>
      <path d="M-7 78 q7 5 14 0" stroke="#8a5a2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M-24 118 q-18 20 -6 40" stroke="#f4c542" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M24 118 q20 18 10 38" stroke="#f4c542" stroke-width="10" fill="none" stroke-linecap="round"/>
    </g>`,
    hotspots: [
      { id: 'candle', label: 'The candle', shape: { type: 'rect', x: 310, y: 230, w: 60, h: 130 }, look: 'A stub of candle in a brass sconce. Unlit, the stair is a throat of dark.' },
      { id: 'note', label: 'The faded note', shape: { type: 'rect', x: 516, y: 146, w: 100, h: 120 }, look: 'A note pinned to the wall, in Mother’s hand: "The gull cries first, the bell answers, the wave carries it home."' },
      { id: 'gear-gull', label: 'The gull gear', shape: { type: 'circle', cx: 620, cy: 430, r: 62 }, look: 'A great brass gear, etched with a gull. It turns stiffly, as if waiting for its turn.' },
      { id: 'gear-bell', label: 'The bell gear', shape: { type: 'circle', cx: 780, cy: 430, r: 62 }, look: 'A great brass gear, etched with a bell. It turns stiffly, as if waiting for its turn.' },
      { id: 'gear-wave', label: 'The wave gear', shape: { type: 'circle', cx: 940, cy: 430, r: 62 }, look: 'A great brass gear, etched with a wave. It turns stiffly, as if waiting for its turn.' },
      { id: 'cupboard', label: 'The cupboard', shape: { type: 'rect', x: 180, y: 440, w: 170, h: 150 }, look: 'A cupboard tucked under the stair. Its door sticks — the clockwork must hold it shut.' },
      { id: 'doorup', label: 'The lamp-room door', shape: { type: 'rect', x: 1000, y: 60, w: 170, h: 260 }, look: 'The door to the lamp room. Behind it, the great lens waits in the dark.' },
      { id: 'moon', label: 'The moon window', shape: { type: 'circle', cx: 162, cy: 146, r: 92 }, look: 'The moon, round and patient, watching the sea. Dawn is still hours away.' },
      { id: 'pip', label: 'Pip', shape: { type: 'rect', x: 400, y: 360, w: 60, h: 120 }, look: 'Me again. Three hundred steps. My legs already ache just looking at them.' },
    ],
  },
  {
    id: 'lamp',
    title: 'Chapter 3 — The Lamp Room',
    art: (s) => `
    <defs>
      <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1428"/><stop offset="1" stop-color="#1d3a5c"/></linearGradient>
      <radialGradient id="beam" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff3c4" stop-opacity="0.95"/><stop offset="0.6" stop-color="#ffe9a8" stop-opacity="0.35"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
      <radialGradient id="lensglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff8d0" stop-opacity="0.95"/><stop offset="1" stop-color="#fff8d0" stop-opacity="0"/></radialGradient>
      <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6d3b"/><stop offset="0.5" stop-color="#d9a441"/><stop offset="1" stop-color="#8a6d3b"/></linearGradient>
      <filter id="grain3"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0"/></filter>
    </defs>
    <rect x="0" y="0" width="1280" height="640" fill="url(#night)"/>
    <rect x="0" y="0" width="1280" height="640" filter="url(#grain3)" opacity="0.6"/>
    <!-- the glass dome and the stars beyond -->
    <g>
      <path d="M220 320 A 420 300 0 0 1 1060 320 z" fill="#0e2242" stroke="#5d6b82" stroke-width="6"/>
      ${[
        { id: 'star1', cx: 330, cy: 180, r: 9 }, { id: 'star2', cx: 480, cy: 120, r: 11 },
        { id: 'star3', cx: 640, cy: 96, r: 13 }, { id: 'star4', cx: 800, cy: 130, r: 10 },
        { id: 'star5', cx: 950, cy: 190, r: 9 },
      ].map((st) => `<g class="star ${s.flags.starPicked === st.id ? 'star-picked' : ''}" data-star="${st.id}"><circle cx="${st.cx}" cy="${st.cy}" r="${st.r + 14}" fill="${s.flags.starPicked === st.id ? '#ffd23e' : '#fff'}" opacity="${s.flags.starPicked === st.id ? '0.35' : '0.12'}"/><path d="M${st.cx} ${st.cy - st.r - 6} L${st.cx + 3} ${st.cy - 3} L${st.cx + st.r + 6} ${st.cy} L${st.cx + 3} ${st.cy + 3} L${st.cx} ${st.cy + st.r + 6} L${st.cx - 3} ${st.cy + 3} L${st.cx - st.r - 6} ${st.cy} L${st.cx - 3} ${st.cy - 3} Z" fill="#fff8d0"/></g>`).join('')}
      <path d="M220 320 A 420 300 0 0 1 1060 320" fill="none" stroke="#8fa0b8" stroke-width="3" opacity="0.5"/>
      <path d="M60 560 q180 -40 360 0 t360 0 t360 0" stroke="#4a6b8a" stroke-width="4" fill="none" opacity="0.8"/>
      <path d="M120 590 q160 -30 320 0 t320 0 t320 0" stroke="#3a5a78" stroke-width="3" fill="none" opacity="0.6"/>
    </g>
    <!-- the great Fresnel lens on its brass pedestal -->
    <g>
      ${s.flags.lampLit ? `<polygon points="640,300 1280,180 1280,420" fill="url(#beam)" opacity="0.85"/><polygon points="640,300 0,200 0,400" fill="url(#beam)" opacity="0.5"/>` : ''}
      <rect x="600" y="470" width="80" height="120" fill="url(#brass)" stroke="#5d4a2a" stroke-width="3"/>
      <rect x="560" y="580" width="160" height="24" rx="6" fill="#8a6d3b" stroke="#5d4a2a" stroke-width="3"/>
      <circle cx="640" cy="330" r="150" fill="${s.flags.lensClean ? '#cfe4f2' : '#5d707e'}" stroke="#8a6d3b" stroke-width="8" opacity="${s.flags.lensClean ? '0.92' : '0.85'}"/>
      ${[130, 104, 78, 52, 26].map((r) => `<circle cx="640" cy="330" r="${r}" fill="none" stroke="${s.flags.lensClean ? '#8fb8d4' : '#4a5a66'}" stroke-width="3" opacity="0.8"/>`).join('')}
      <circle cx="640" cy="330" r="150" fill="none" stroke="#5d4a2a" stroke-width="3"/>
      ${s.flags.lampLit ? `<circle cx="640" cy="330" r="150" fill="url(#lensglow)"/>` : ''}
      ${s.flags.lensClean ? '' : `<path d="M540 250 q40 30 30 80 M700 230 q30 50 10 110 M600 420 q50 -10 90 20" stroke="#3d4a54" stroke-width="6" fill="none" opacity="0.7"/>`}
      <circle cx="640" cy="330" r="26" fill="#ffd23e" stroke="#8a6d3b" stroke-width="4"/>
    </g>
    <!-- the oil tank -->
    <g>
      <rect x="150" y="420" width="130" height="140" rx="10" fill="#7a5230" stroke="#4a3220" stroke-width="4"/>
      <rect x="170" y="392" width="90" height="34" rx="6" fill="#8a6d3b" stroke="#5d4a2a" stroke-width="3"/>
      <path d="M260 400 q40 10 30 50" stroke="#8a6d3b" stroke-width="8" fill="none"/>
      <text x="215" y="500" text-anchor="middle" font-size="16" font-weight="700" letter-spacing="2" fill="#f3e9d2">OIL</text>
      ${s.flags.oilPoured ? `<path d="M290 450 q20 30 0 60" stroke="#f4d35e" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}
    </g>
    <!-- the lamp, waiting for its match -->
    <g>
      <rect x="1010" y="430" width="110" height="130" rx="10" fill="#3a2c14" stroke="#d9a441" stroke-width="3"/>
      <rect x="1030" y="400" width="70" height="36" rx="6" fill="#d9a441" stroke="#8a6d3b" stroke-width="2"/>
      ${s.flags.lampLit ? `<g class="flame"><ellipse cx="1065" cy="380" rx="70" ry="60" fill="url(#beam)"/><path d="M1065 396 q-14 -28 0 -48 q14 20 0 48 z" fill="#ffd23e"/></g>` : `<rect x="1058" y="366" width="14" height="34" rx="6" fill="#f3e9d2"/>`}
    </g>
    <!-- the star chart, pinned to the wall -->
    <g transform="rotate(2 230 180)">
      <rect x="180" y="120" width="110" height="130" rx="4" fill="#f3e9d2" stroke="#8a6d3b" stroke-width="2"/>
      <circle cx="210" cy="150" r="3" fill="#2c3e50"/><circle cx="255" cy="140" r="4" fill="#2c3e50"/><circle cx="235" cy="185" r="3" fill="#2c3e50"/><circle cx="268" cy="205" r="3" fill="#2c3e50"/><circle cx="205" cy="220" r="3" fill="#2c3e50"/>
      <path d="M210 150 L235 185 L255 140 M235 185 L268 205" stroke="#8a6d3b" stroke-width="1.6" fill="none"/>
      <circle cx="255" cy="140" r="10" fill="none" stroke="#b3392e" stroke-width="2.5"/>
      <path d="M200 245 h70" stroke="#5d4a2a" stroke-width="2"/>
    </g>
    <!-- Captain Beak on the rail -->
    <g class="beak" transform="translate(1170 540)">
      <ellipse cx="0" cy="14" rx="20" ry="14" fill="#f2f4f6" stroke="#b9c4cc" stroke-width="2"/>
      <circle cx="12" cy="-4" r="10" fill="#f2f4f6" stroke="#b9c4cc" stroke-width="2"/>
      <path d="M20 -6 l14 3 -14 4 z" fill="#e8912d"/>
      <circle cx="15" cy="-7" r="2" fill="#222"/>
    </g>
    <!-- Pip by the pedestal -->
    <g class="pip" transform="translate(830 330)">
      <ellipse cx="0" cy="212" rx="56" ry="10" fill="#000" opacity="0.3"/>
      <path d="M-28 100 q28 -22 56 0 l8 118 q-36 15 -72 0 z" fill="#f4c542" stroke="#c8932a" stroke-width="3"/>
      <path d="M-28 100 q28 12 56 0 l3 18 q-31 12 -62 0 z" fill="#e03131"/>
      <circle cx="0" cy="66" r="28" fill="#f6c89f" stroke="#d89a6a" stroke-width="2"/>
      <path d="M-28 62 q28 -28 56 0 q-3 -24 -28 -24 q-25 0 -28 24 z" fill="#5d3a1a"/>
      <circle cx="-11" cy="66" r="3.5" fill="#222"/><circle cx="11" cy="66" r="3.5" fill="#222"/>
      <path d="M-7 78 q7 5 14 0" stroke="#8a5a2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M-24 118 q-18 20 -6 40" stroke="#f4c542" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M24 118 q20 18 10 38" stroke="#f4c542" stroke-width="10" fill="none" stroke-linecap="round"/>
    </g>`,
    hotspots: [
      { id: 'lens', label: 'The great lens', shape: { type: 'circle', cx: 640, cy: 330, r: 150 }, look: 'The great Fresnel lens, a hundred years of polished glass. It is filmed with salt and soot — it needs the cloth.' },
      { id: 'oiltank', label: 'The oil tank', shape: { type: 'rect', x: 150, y: 390, w: 130, h: 170 }, look: 'The oil tank feeds the lamp. It is low — one can of oil will fill it.' },
      { id: 'lamp', label: 'The lamp', shape: { type: 'rect', x: 1010, y: 360, w: 110, h: 200 }, look: 'The lamp itself: a brass heart waiting for a spark. It will only catch when the lens is clean and the oil is in.' },
      { id: 'chart', label: 'The star chart', shape: { type: 'rect', x: 180, y: 120, w: 110, h: 130 }, look: 'The chart Mother inked: five winter stars, and the third one circled in red. "Find the star that never sets."' },
      { id: 'star1', label: 'The first star', shape: { type: 'circle', cx: 330, cy: 180, r: 30 }, look: 'A bright star, low over the sea. It sets with the winter, the chart says.' },
      { id: 'star2', label: 'The second star', shape: { type: 'circle', cx: 480, cy: 120, r: 30 }, look: 'A cold blue star. It wanders, the chart says — not the one.' },
      { id: 'star3', label: 'The third star', shape: { type: 'circle', cx: 640, cy: 96, r: 34 }, look: 'The third star, high and steady above the tower. The chart has it circled in red.' },
      { id: 'star4', label: 'The fourth star', shape: { type: 'circle', cx: 800, cy: 130, r: 30 }, look: 'A dim star, half-hidden by cloud. The chart does not circle it.' },
      { id: 'star5', label: 'The fifth star', shape: { type: 'circle', cx: 950, cy: 190, r: 30 }, look: 'A small star, winking. Pretty — but the chart passes it by.' },
      { id: 'beak', label: 'Captain Beak', shape: { type: 'circle', cx: 1170, cy: 544, r: 34 }, look: 'Captain Beak rode the rail all the way up. "Caw," he says, which means: nearly there.' },
      { id: 'pip', label: 'Pip', shape: { type: 'rect', x: 790, y: 320, w: 90, h: 220 }, look: 'Me, at the top of the world. The lamp, the lens, the stars — one last push.' },
    ],
  },
];
