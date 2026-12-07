// Pip & the Last Light — the rules: what a click on each hotspot does, the
// three puzzles (the locked drawer, the gear order, the star that never
// sets), and the chapter doors. Every branch answers with a line of dialogue
// so the player always knows what happened and what to try next.

import { ITEMS } from './config.js';
import { hasItem, missingForDoor, removeItem, say, takeItem } from './state.js';
import { sfxClick, sfxError, sfxGear, sfxLight, sfxPickup, sfxSuccess, sfxWin } from './audio.js';

const GEAR_ORDER = ['gull', 'bell', 'wave'];
const GEAR_NAMES = { gull: 'gull', bell: 'bell', wave: 'wave' };

function look(state, text) {
  say(state, 'pip', text);
}

/** The chapter intros, spoken when Pip steps into a new room. */
export function chapterIntro(state) {
  if (state.chapter === 0) {
    say(state, 'pip', 'Storm night on Grey Rock. The great lamp is dark, and the ships are coming in. Oil, matches, and the lens cloth — then up the stair, before dawn.');
    say(state, 'beak', 'Caw! Late again, keeper. The rug knows something, if you ask it nicely.');
  } else if (state.chapter === 1) {
    say(state, 'pip', 'Three hundred steps of cold stone. The candle is out, the clockwork is asleep, and something smells of old brass and rain.');
  } else {
    say(state, 'pip', 'The lamp room at last. The lens is filmed with salt, the tank is low, and the winter stars are out. One more push, Pip.');
    say(state, 'beak', 'Caw! The third star, keeper. The one that never sets.');
  }
}

function openDoor(state) {
  const missing = missingForDoor(state);
  if (missing.length === 0) {
    state.chapter += 1;
    sfxSuccess();
    chapterIntro(state);
    return;
  }
  if (state.chapter === 0) {
    const names = missing.map((id) => ITEMS[id].name).join(', ');
    say(state, 'pip', `Not yet. I still need: ${names}. The tower can wait a little — the ships cannot wait long.`);
  } else {
    if (missing.includes('mechanism')) say(state, 'pip', 'The door is barred by the old clockwork. The gears must turn in their proper order first — the note on the wall knows it.');
    else say(state, 'pip', 'I need the star chart before I climb — the lamp room asks for a star, and I must know which one.');
  }
  sfxError();
}

function cottageHotspot(state, id) {
  const f = state.flags;
  switch (id) {
    case 'picture':
      look(state, 'A painting of the Grey Rock light in a gale, by Mother’s hand. The beam cuts the dark like a knife. One day, Pip — one day that will be mine.');
      break;
    case 'rug':
      if (!f.rugLifted) {
        f.rugLifted = true;
        sfxPickup();
        say(state, 'pip', 'Under the rug — a glint of brass! The key was here all along, and Miso watched me search for an hour.');
      } else if (!hasItem(state, 'key')) {
        takeItem(state, 'key');
        sfxPickup();
        say(state, 'pip', ITEMS.key.pickup);
      } else look(state, 'The rug, back in its place. Miso has already reclaimed it as her bed.');
      break;
    case 'shelf':
      if (!hasItem(state, 'oil')) {
        takeItem(state, 'oil');
        sfxPickup();
        say(state, 'pip', ITEMS.oil.pickup);
      } else look(state, 'Jars and tins and a blue box of tea. The oil can is in my pocket now — well, in my inventory.');
      break;
    case 'coat':
      if (!hasItem(state, 'matches')) {
        takeItem(state, 'matches');
        sfxPickup();
        say(state, 'pip', ITEMS.matches.pickup);
      } else look(state, 'My storm coat, salt-stiff and smelling of rain. The pocket is empty now.');
      break;
    case 'drawer':
      if (!f.drawerOpen) {
        if (hasItem(state, 'key')) {
          f.drawerOpen = true;
          sfxSuccess();
          say(state, 'pip', 'The brass key turns — click. The drawer sighs open, and there it is, folded neat: the lens cloth.');
        } else {
          sfxError();
          say(state, 'pip', 'Locked. The keyhole is small and brass. The key must be somewhere in this room — Miso, did you see it?');
        }
      } else if (!hasItem(state, 'cloth')) {
        takeItem(state, 'cloth');
        sfxPickup();
        say(state, 'pip', ITEMS.cloth.pickup);
      } else look(state, 'The drawer stands open, empty but for a smell of lavender.');
      break;
    case 'door':
      openDoor(state);
      break;
    case 'window':
      say(state, 'pip', 'Rain hammers the glass. Somewhere out there, ships are feeling their way through the dark — and the light is out.');
      break;
    case 'beak':
      if (!hasItem(state, 'key')) say(state, 'beak', 'Caw! Under the rug, keeper. Under the rug. Even the cat knows.');
      else if (!hasItem(state, 'cloth')) say(state, 'beak', 'Caw! The drawer, the key, the cloth. In that order, slowpoke.');
      else say(state, 'beak', 'Caw! The door, keeper. Three hundred steps. Try not to trip.');
      break;
    case 'fireplace':
      look(state, 'A good fire. It will keep the cottage warm while I am up in the lamp room.');
      break;
    case 'miso':
      if (!f.rugLifted) say(state, 'miso', 'Mrrp. (Miso blinks slowly, then glances — very deliberately — at the corner of the rug.)');
      else say(state, 'miso', 'Mrrp. (Miso purrs. She has decided you may go, but only because the rug is warm.)');
      break;
    case 'pip':
      look(state, 'That is me: Pip, keeper of the Grey Rock light, nineteen years old and already late.');
      break;
    default:
      look(state, 'Nothing to do here.');
  }
}

function pressGear(state, gearId) {
  const f = state.flags;
  if (!f.candleLit) {
    sfxError();
    say(state, 'pip', 'Too dark to see the gears properly. The candle first — I need light to read the etchings.');
    return;
  }
  const expected = GEAR_ORDER[f.gearsPressed.length];
  if (gearId === expected) {
    f.gearsPressed.push(gearId);
    sfxGear();
    if (f.gearsPressed.length === GEAR_ORDER.length) {
      f.mechanismWound = true;
      sfxSuccess();
      say(state, 'pip', 'Click — click — CLICK. The clockwork wakes with a shudder, gears turning like a great brass heart. Somewhere below, a cupboard sighs open.');
      say(state, 'beak', 'Caw! Told you. Gull, bell, wave. Even a gull could do it.');
    } else {
      say(state, 'pip', `The ${GEAR_NAMES[gearId]} gear clicks home. ${GEAR_ORDER.length - f.gearsPressed.length} more to go.`);
    }
  } else {
    f.gearsPressed = [];
    sfxError();
    say(state, 'pip', 'The mechanism jams with a clunk and resets. The note said it plainly: the gull cries first, the bell answers, the wave carries it home.');
  }
}

function stairsHotspot(state, id) {
  const f = state.flags;
  switch (id) {
    case 'candle':
      if (!f.candleLit) {
        if (hasItem(state, 'matches')) {
          f.candleLit = true;
          sfxLight();
          say(state, 'pip', 'The match flares, and the candle catches. Light pools on the stone — the stair is not so frightening after all.');
        } else {
          sfxError();
          say(state, 'pip', 'The candle is unlit and the dark is thick as soup. I need a light — matches, if I had any.');
        }
      } else look(state, 'The candle burns steady, dripping wax like slow honey.');
      break;
    case 'note':
      f.noteRead = true;
      say(state, 'note', '"The gull cries first, the bell answers, the wave carries it home. Turn them in that order, and the old clockwork will wake." — Mother');
      break;
    case 'gear-gull':
      pressGear(state, 'gull');
      break;
    case 'gear-bell':
      pressGear(state, 'bell');
      break;
    case 'gear-wave':
      pressGear(state, 'wave');
      break;
    case 'cupboard':
      if (!f.mechanismWound) {
        sfxError();
        say(state, 'pip', 'The cupboard door sticks fast. Something in the wall — the old clockwork — holds it shut.');
      } else if (!hasItem(state, 'chart')) {
        takeItem(state, 'chart');
        sfxPickup();
        say(state, 'pip', ITEMS.chart.pickup);
      } else look(state, 'The cupboard, open and empty now, smelling of cedar and old ink.');
      break;
    case 'doorup':
      openDoor(state);
      break;
    case 'moon':
      look(state, 'The moon, round and patient, watching the sea. Dawn is still hours away.');
      break;
    case 'pip':
      look(state, 'Me again. Three hundred steps. My legs already ache just looking at them.');
      break;
    default:
      look(state, 'Nothing to do here.');
  }
}

function pickStar(state, starId) {
  const f = state.flags;
  if (!f.lampLit) {
    sfxError();
    say(state, 'pip', 'The stars wait behind the glass. First the lamp must burn — the lens answers only to its own light.');
    return;
  }
  if (starId === 'star3') {
    f.starPicked = starId;
    state.won = true;
    sfxWin();
    say(state, 'pip', 'The third star — the one that never sets. The lens catches it, the beam leaps out across the sea, and somewhere below, a ship’s bell rings twice. Dawn is coming, and the light is lit.');
    say(state, 'beak', 'Caw! The keeper did it. The keeper actually did it!');
  } else {
    sfxError();
    say(state, 'pip', 'The lens shivers and lets go. Not that one — the chart circles the third star, the one that never sets, high above the tower.');
  }
}

function lampHotspot(state, id) {
  const f = state.flags;
  switch (id) {
    case 'lens':
      if (!f.lensClean) {
        if (hasItem(state, 'cloth')) {
          f.lensClean = true;
          removeItem(state, 'cloth');
          sfxSuccess();
          say(state, 'pip', 'The cloth sweeps the salt and soot away, and the glass comes clear as winter air. The lens is ready.');
        } else {
          sfxError();
          say(state, 'pip', 'The lens is filmed with salt and soot — it needs a soft cloth, and mine is still in the cottage drawer.');
        }
      } else look(state, 'The lens gleams, clear as winter air. It is ready for the light.');
      break;
    case 'oiltank':
      if (!f.oilPoured) {
        if (hasItem(state, 'oil')) {
          f.oilPoured = true;
          removeItem(state, 'oil');
          sfxSuccess();
          say(state, 'pip', 'Glug, glug — the oil runs into the tank. One can, exactly enough, as always.');
        } else {
          sfxError();
          say(state, 'pip', 'The tank is low. Without oil the lamp will gutter out before dawn.');
        }
      } else look(state, 'The tank is full, the oil dark and still. Ready.');
      break;
    case 'lamp':
      if (!f.lampLit) {
        if (!f.lensClean) {
          sfxError();
          say(state, 'pip', 'Not yet — the lens is still filmed with salt. A dirty lens swallows the light.');
        } else if (!f.oilPoured) {
          sfxError();
          say(state, 'pip', 'Not yet — the tank is low. The lamp needs its oil first.');
        } else if (hasItem(state, 'matches')) {
          f.lampLit = true;
          sfxLight();
          say(state, 'pip', 'The match flares — and the lamp catches with a soft whoomph. Light floods the glass. Now, the star.');
        } else {
          sfxError();
          say(state, 'pip', 'Everything is ready, but I have no spark. Where are my matches?');
        }
      } else look(state, 'The lamp burns bright and steady, throwing gold across the sea.');
      break;
    case 'chart':
      say(state, 'note', 'Five winter stars, and the third one circled in red: "Find the star that never sets."');
      break;
    case 'star1':
    case 'star2':
    case 'star3':
    case 'star4':
    case 'star5':
      pickStar(state, id);
      break;
    case 'beak':
      if (!f.lampLit) say(state, 'beak', 'Caw! Lens, oil, lamp. In that order. Do keep up, keeper.');
      else say(state, 'beak', 'Caw! The third star, keeper. The one that never sets.');
      break;
    case 'pip':
      look(state, 'Me, at the top of the world. The lamp, the lens, the stars — one last push.');
      break;
    default:
      look(state, 'Nothing to do here.');
  }
}

/** One click on a hotspot. Counts as a move; always answers with dialogue. */
export function handleHotspot(state, id) {
  state.moves += 1;
  sfxClick();
  if (state.chapter === 0) cottageHotspot(state, id);
  else if (state.chapter === 1) stairsHotspot(state, id);
  else lampHotspot(state, id);
}

/** The Hint button: a contextual nudge for wherever Pip is stuck. */
export function hint(state) {
  const f = state.flags;
  if (state.chapter === 0) {
    if (!hasItem(state, 'key')) say(state, 'beak', 'Hint: Caw! Under the rug, keeper. Even the cat knows.');
    else if (!f.drawerOpen) say(state, 'pip', 'Hint: The drawer wants the brass key. Keys like small brass holes.');
    else if (!hasItem(state, 'cloth')) say(state, 'pip', 'Hint: The drawer is open — take the cloth from inside it.');
    else say(state, 'pip', 'Hint: Oil, matches and cloth in hand? Then the tower door is yours.');
  } else if (state.chapter === 1) {
    if (!f.candleLit) say(state, 'pip', 'Hint: The candle needs a light. Matches are for more than the lamp.');
    else if (!f.noteRead) say(state, 'pip', 'Hint: Read the faded note on the wall — it knows the gear order.');
    else if (!f.mechanismWound) say(state, 'pip', 'Hint: Gull first, bell second, wave third. The note says so.');
    else if (!hasItem(state, 'chart')) say(state, 'pip', 'Hint: The cupboard under the stair is open now. Look inside.');
    else say(state, 'pip', 'Hint: The lamp-room door is yours. Up you go.');
  } else if (!state.won) {
    if (!f.lensClean) say(state, 'pip', 'Hint: The lens is filmed with salt. The cloth, keeper — use the cloth.');
    else if (!f.oilPoured) say(state, 'pip', 'Hint: The tank is low. Pour in the oil can.');
    else if (!f.lampLit) say(state, 'pip', 'Hint: Lens clean, oil in — now a match for the lamp.');
    else say(state, 'pip', 'Hint: The third star, high above the tower — the one that never sets.');
  }
}
