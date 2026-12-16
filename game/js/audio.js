// audio.js — WebAudio sound effects and gentle ambient music, all synthesized
// in code (no audio files, no network).
let ctx = null;
let master = null;
let musicTimer = null;
let enabled = true;

function ensureContext() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.22, slideTo = null) {
  if (!enabled || !ensureContext()) return;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
  env.gain.setValueAtTime(0, start);
  env.gain.linearRampToValueAtTime(gain, start + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(env).connect(master);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

const now = () => (ensureContext() ? ctx.currentTime : 0);

export function playFound(combo = 1) {
  const t = now();
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, t, 0.16, 'sine', 0.26);
  tone(base * 1.5, t + 0.07, 0.22, 'sine', 0.24);
  tone(base * 2, t + 0.14, 0.3, 'triangle', 0.18);
}
export function playMiss() {
  const t = now();
  tone(190, t, 0.24, 'sawtooth', 0.10, 130);
}
export function playHint() {
  const t = now();
  tone(1180, t, 0.14, 'triangle', 0.18);
  tone(1560, t + 0.1, 0.2, 'triangle', 0.16);
}
export function playClick() {
  tone(520, now(), 0.07, 'triangle', 0.12);
}
export function playWin() {
  const t = now();
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, t + i * 0.13, 0.42, 'triangle', 0.24));
  tone(2093, t + 0.68, 0.6, 'sine', 0.16);
}
export function playLose() {
  const t = now();
  [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.2, 0.4, 'triangle', 0.2));
}
export function playTick() {
  tone(980, now(), 0.05, 'square', 0.05);
}

// Slow pentatonic plucks over a soft pad — quiet enough to think over.
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659];
let step = 0;
function musicStep() {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime;
  const melody = [4, 2, 5, 4, 7, 5, 4, 2, 0, 2, 4, 5, 4, 2, 1, 2];
  tone(SCALE[melody[step % melody.length]], t, 1.15, 'triangle', 0.055);
  if (step % 8 === 0) tone(131, t, 3.4, 'sine', 0.05);
  if (step % 8 === 4) tone(98, t, 3.4, 'sine', 0.045);
  step++;
}
export function startMusic() {
  if (!ensureContext() || musicTimer) return;
  if (ctx.state === 'suspended') ctx.resume();
  musicStep();
  musicTimer = setInterval(musicStep, 640);
}
export function setSoundEnabled(on) {
  enabled = on;
  if (master) master.gain.value = on ? 0.5 : 0;
  if (on) startMusic();
}
export function isSoundEnabled() { return enabled; }
