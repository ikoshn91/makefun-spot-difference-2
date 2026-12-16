// ui.js — DOM rendering for Twin Lanterns: scene panels with glowing markers,
// the HUD, the level map, win/lose dialog, toasts and confetti.
import { SCENES, DIFFICULTIES, progress, remainingCount, formatClock } from './game-logic.js';
import { SCENE_W, SCENE_H } from './art-helpers.js';

const $ = (id) => document.getElementById(id);

export function sceneSvg(scene, changed, prefix) {
  return `<svg class="scene" viewBox="0 0 ${SCENE_W} ${SCENE_H}" preserveAspectRatio="xMidYMid slice" ` +
    `role="img" aria-label="${scene.name}">${scene.render(changed, prefix)}</svg>`;
}

export function renderPanels(round) {
  const all = new Set(round.scene.diffs.map((d) => d.id));
  $('panel-original').innerHTML = sceneSvg(round.scene, new Set(), 'orig-');
  $('panel-twin').innerHTML = sceneSvg(round.scene, all, 'twin-');
  $('scene-kicker').textContent = round.scene.kicker;
  $('scene-title').textContent = round.scene.name;
  for (const id of round.found) addMarkers(round, id, false);
}

function markerElement(diff, panel) {
  const el = document.createElement('div');
  el.className = 'marker';
  el.dataset.diffId = diff.id;
  const sizePct = (diff.r * 2 / SCENE_W) * 100;
  el.style.width = `${sizePct}%`;
  el.style.aspectRatio = '1';
  el.style.left = `${(diff.x / SCENE_W) * 100}%`;
  el.style.top = `${(diff.y / SCENE_H) * 100}%`;
  panel.appendChild(el);
  return el;
}

export function addMarkers(round, diffId, animate = true) {
  const diff = round.scene.diffs.find((d) => d.id === diffId);
  if (!diff) return;
  for (const panel of [$('panel-original'), $('panel-twin')]) {
    if (!panel.querySelector(`.marker[data-diff-id="${diffId}"]`)) {
      const el = markerElement(diff, panel);
      if (!animate) el.style.animation = 'none';
    }
  }
}

export function showHintPulse(diff, ms = 2600) {
  for (const panel of [$('panel-original'), $('panel-twin')]) {
    const el = document.createElement('div');
    el.className = 'hint-pulse';
    el.style.width = `${(diff.r * 2.3 / SCENE_W) * 100}%`;
    el.style.aspectRatio = '1';
    el.style.left = `${(diff.x / SCENE_W) * 100}%`;
    el.style.top = `${(diff.y / SCENE_H) * 100}%`;
    panel.appendChild(el);
    if (ms > 0) setTimeout(() => el.remove(), ms);
  }
}

export function showMiss(panel, x, y) {
  const el = document.createElement('div');
  el.className = 'miss-ripple';
  el.style.left = `${(x / SCENE_W) * 100}%`;
  el.style.top = `${(y / SCENE_H) * 100}%`;
  panel.appendChild(el);
  setTimeout(() => el.remove(), 600);
  panel.classList.remove('shake');
  void panel.offsetWidth;
  panel.classList.add('shake');
}

export function showScorePop(panel, x, y, text) {
  const el = document.createElement('div');
  el.className = 'score-pop';
  el.textContent = text;
  el.style.left = `${(x / SCENE_W) * 100}%`;
  el.style.top = `${(y / SCENE_H) * 100}%`;
  panel.appendChild(el);
  setTimeout(() => el.remove(), 1050);
}

export function renderHud(round) {
  const total = round.scene.diffs.length;
  const found = round.found.size;
  $('counter-text').innerHTML =
    `${found} of ${total} found &middot; ${remainingCount(round)} remain`;
  const dots = $('progress-dots');
  if (dots.children.length !== total) {
    dots.innerHTML = Array.from({ length: total }, () => '<i></i>').join('');
  }
  [...dots.children].forEach((dot, i) => dot.classList.toggle('found', i < found));
  $('score-value').textContent = round.score.toLocaleString();
  $('combo-value').textContent = round.combo > 1 ? `Combo ×${round.combo}` : 'Combo ×1';
  const diff = DIFFICULTIES[progress.difficulty];
  if (round.secondsTotal > 0) {
    $('time-value').textContent = formatClock(round.secondsLeft);
    const fill = $('time-bar-fill');
    fill.style.width = `${(round.secondsLeft / round.secondsTotal) * 100}%`;
    fill.classList.toggle('low', round.secondsLeft <= 30);
  } else {
    $('time-value').textContent = formatClock(round.elapsed);
    $('time-bar-fill').style.width = '100%';
    $('time-bar-fill').classList.remove('low');
  }
  const heartsTotal = diff.hearts;
  $('hearts-value').innerHTML = Array.from({ length: heartsTotal }, (_, i) =>
    i < round.heartsLeft ? '&#10084;' : '<span class="lost">&#10084;</span>').join('');
  $('mistakes-value').textContent = round.mistakes === 0 ? 'no mistakes'
    : `${round.mistakes} mistake${round.mistakes > 1 ? 's' : ''}`;
  $('hint-count').textContent = round.hintsLeft;
  $('btn-hint').disabled = round.hintsLeft <= 0 || round.state !== 'playing';
}

let toastTimer = null;
export function showToast(text, ms = 2400) {
  const toast = $('toast');
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, ms);
}

export function renderMap(onPick) {
  const grid = $('map-grid');
  grid.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const locked = i > progress.unlocked;
    const card = document.createElement('button');
    card.className = 'map-card' + (locked ? ' locked' : '');
    card.disabled = locked;
    const stars = progress.stars[i];
    const starHtml = [1, 2, 3].map((n) =>
      `<span class="${n <= stars ? '' : 'off'}">&#9733;</span>`).join('');
    card.innerHTML =
      `<div class="map-thumb">${sceneSvg(scene, new Set(), `map${i}-`)}` +
      (locked ? '<div class="map-lock">&#128274;</div>' : '') +
      `<span class="map-num">POSTCARD ${i + 1}</span><span class="map-stars">${starHtml}</span></div>` +
      `<div class="map-meta"><div class="map-name">${scene.name}</div>` +
      `<div class="map-sub2">${scene.diffs.length} differences${locked ? ' · finish the previous postcard to unlock' : ''}</div></div>`;
    if (!locked) card.addEventListener('click', () => onPick(i));
    grid.appendChild(card);
  });
  document.querySelectorAll('.diff-btn').forEach((btn) => {
    btn.classList.toggle('on', btn.dataset.diff === progress.difficulty);
  });
  $('difficulty-note').textContent = DIFFICULTIES[progress.difficulty].note;
}

export function showDialog({ stars, title, sub, rows, primaryLabel }) {
  $('dialog-stars').innerHTML = [1, 2, 3].map((n) =>
    `<span class="${n <= stars ? '' : 'off'}">&#9733;</span>`).join('');
  $('dialog-title').textContent = title;
  $('dialog-sub').textContent = sub;
  $('dialog-breakdown').innerHTML = rows.map(([label, value, total]) =>
    `<tr class="${total ? 'total' : ''}"><td>${label}</td><td>${value}</td></tr>`).join('');
  $('dialog-primary').innerHTML = primaryLabel;
  $('dialog-backdrop').hidden = false;
}
export function hideDialog() { $('dialog-backdrop').hidden = true; }

// ---- confetti (canvas, deterministic when seeded for screenshots) ----
const CONFETTI_COLORS = ['#ffd23e', '#f0567e', '#2fbf9b', '#4db8e8', '#c39bff', '#ffb26b'];
let confettiPieces = [];
let confettiRaf = null;

export function burstConfetti(count = 170, seed = null) {
  const canvas = $('confetti');
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  let rand = Math.random;
  if (seed !== null) {
    let state = seed >>> 0 || 1;
    rand = () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
  }
  confettiPieces = Array.from({ length: count }, () => ({
    x: rand() * canvas.width,
    y: -30 - rand() * canvas.height * 0.55,
    w: 7 + rand() * 8,
    h: 10 + rand() * 10,
    vy: 2.2 + rand() * 3.4,
    vx: -1.4 + rand() * 2.8,
    rot: rand() * Math.PI,
    vr: -0.12 + rand() * 0.24,
    color: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
    round: rand() > 0.72,
  }));
  if (seed !== null) {
    // Screenshot mode: settle pieces mid-air and paint one static frame.
    for (const p of confettiPieces) p.y += canvas.height * 0.52;
    paintConfetti();
    return;
  }
  cancelAnimationFrame(confettiRaf);
  const stepFrame = () => {
    paintConfetti();
    let alive = false;
    for (const p of confettiPieces) {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      if (p.y < canvas.height + 30) alive = true;
    }
    if (alive) confettiRaf = requestAnimationFrame(stepFrame);
    else $('confetti').getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  };
  stepFrame();
}
function paintConfetti() {
  const canvas = $('confetti');
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of confettiPieces) {
    g.save();
    g.translate(p.x, p.y);
    g.rotate(p.rot);
    g.fillStyle = p.color;
    if (p.round) { g.beginPath(); g.arc(0, 0, p.w / 2, 0, Math.PI * 2); g.fill(); }
    else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    g.restore();
  }
}
