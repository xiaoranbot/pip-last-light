// Pip & the Last Light — all sound is synthesised with WebAudio: no files,
// no network. A soft wind ambience, and small chimes for picking things up,
// turning gears, lighting the lamp and winning.

let ctx = null;
let muted = false;
let windNodes = null;

export function isMuted() {
  return muted;
}

export function setMuted(value) {
  muted = value;
  if (windNodes) windNodes.gain.gain.value = muted ? 0 : 0.05;
}

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', vol = 0.12) {
  const c = ensureCtx();
  if (!c || muted) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, c.currentTime + at);
  gain.gain.linearRampToValueAtTime(vol, c.currentTime + at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + at + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(c.currentTime + at);
  osc.stop(c.currentTime + at + dur + 0.05);
}

export function sfxClick() {
  tone(620, 0, 0.07, 'triangle', 0.06);
}

export function sfxPickup() {
  tone(660, 0, 0.12, 'sine', 0.1);
  tone(990, 0.08, 0.18, 'sine', 0.1);
}

export function sfxError() {
  tone(180, 0, 0.16, 'sawtooth', 0.05);
  tone(140, 0.1, 0.2, 'sawtooth', 0.05);
}

export function sfxGear() {
  tone(320, 0, 0.1, 'square', 0.05);
  tone(480, 0.07, 0.12, 'square', 0.05);
}

export function sfxSuccess() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.22, 'sine', 0.1));
}

export function sfxLight() {
  tone(220, 0, 0.3, 'sine', 0.08);
  tone(440, 0.08, 0.4, 'sine', 0.08);
  tone(880, 0.16, 0.5, 'sine', 0.07);
}

export function sfxWin() {
  [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * 0.12, 0.5, 'sine', 0.1));
}

/** A looped wind ambience, started on the first user gesture. */
export function startWind() {
  const c = ensureCtx();
  if (!c || windNodes) return;
  const len = c.sampleRate * 2;
  const buffer = c.createBuffer(1, len, c.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i += 1) {
    last = last * 0.97 + (Math.random() * 2 - 1) * 0.03;
    data[i] = last * 3;
  }
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const gain = c.createGain();
  gain.gain.value = muted ? 0 : 0.05;
  src.connect(filter).connect(gain).connect(c.destination);
  src.start();
  windNodes = { src, gain };
}
