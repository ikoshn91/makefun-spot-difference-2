// main.js — Twin Lanterns entry point: round flow, timer loop, buttons,
// keyboard controls and deterministic demo states for screenshots (?shot=…).
import {
  SCENES, progress, createRound, pickDifference, registerFind, registerMiss,
  useHint, tickRound, starRating, scoreBreakdown, recordWin,
} from './game-logic.js';
import {
  renderPanels, addMarkers, showHintPulse, showMiss, showScorePop, renderHud,
  showToast, renderMap, showDialog, hideDialog, burstConfetti,
} from './ui.js';
import {
  bindPanelClicks, bindLensPointer, setLens, refreshLensArt, lens,
  crosshair, moveCrosshair, hideCrosshair, placeLensForShot,
} from './input.js';
import {
  playFound, playMiss, playHint, playClick, playWin, playLose, playTick,
  startMusic, setSoundEnabled, isSoundEnabled,
} from './audio.js';

const $ = (id) => document.getElementById(id);
let round = null;
let timerId = null;
let lastTickSecond = -1;

function startRound(sceneIndex) {
  round = createRound(sceneIndex);
  $('screen-map').hidden = true;
  hideDialog();
  hideCrosshair();
  renderPanels(round);
  renderHud(round);
  refreshLensArt(round);
  lastTickSecond = -1;
  clearInterval(timerId);
  let last = performance.now();
  timerId = setInterval(() => {
    const nowMs = performance.now();
    const dt = (nowMs - last) / 1000;
    last = nowMs;
    if (!round || round.state !== 'playing') return;
    tickRound(round, dt);
    renderHud(round);
    const whole = Math.ceil(round.secondsLeft);
    if (round.secondsTotal > 0 && whole <= 10 && whole !== lastTickSecond && whole > 0) {
      lastTickSecond = whole;
      playTick();
    }
    if (round.state === 'lost') finishRound(false);
  }, 200);
}

function finishRound(won) {
  clearInterval(timerId);
  if (won) {
    const stars = recordWin(round);
    playWin();
    burstConfetti(190);
    const isLast = round.sceneIndex === SCENES.length - 1;
    showDialog({
      stars,
      title: isLast ? 'Every postcard complete!' : 'Postcard complete!',
      sub: `You found all ${round.scene.diffs.length} differences in ${round.scene.name}.`,
      rows: scoreBreakdown(round),
      primaryLabel: isLast ? 'Play again &#8635;' : 'Next postcard &#8594;',
    });
  } else {
    playLose();
    const outOfTime = round.secondsTotal > 0 && round.secondsLeft <= 0;
    showDialog({
      stars: 0,
      title: outOfTime ? 'The lanterns dimmed…' : 'Out of hearts…',
      sub: `You found ${round.found.size} of ${round.scene.diffs.length} differences in ${round.scene.name}. ` +
        'The remaining ones are circled for you.',
      rows: scoreBreakdown(round),
      primaryLabel: 'Try again &#8635;',
    });
    for (const diff of round.scene.diffs) addMarkers(round, diff.id, false);
  }
}

function handlePick(panel, x, y) {
  if (!round || round.state !== 'playing') return;
  startMusic();
  const { hit, alreadyFound } = pickDifference(round, x, y);
  if (hit && !alreadyFound) {
    const points = registerFind(round, hit);
    addMarkers(round, hit.id);
    showScorePop(panel, hit.x, hit.y, `+${points}`);
    playFound(round.combo);
    renderHud(round);
    if (round.state === 'won') setTimeout(() => finishRound(true), 650);
    else if (round.scene.diffs.length - round.found.size === 1) {
      showToast('One difference left — you can do it!');
    }
  } else if (hit && alreadyFound) {
    showToast('Already found that one.');
  } else {
    registerMiss(round);
    showMiss(panel, x, y);
    playMiss();
    renderHud(round);
    if (round.state === 'lost') setTimeout(() => finishRound(false), 650);
    else showToast(`Not there — ${round.heartsLeft} heart${round.heartsLeft > 1 ? 's' : ''} left.`);
  }
}

function handleHint() {
  if (!round) return;
  const diff = useHint(round);
  if (!diff) { showToast('No hints left.'); return; }
  playHint();
  showHintPulse(diff);
  renderHud(round);
  showToast('Hint: look inside the golden ring!');
}

function togglePause() {
  if (!round) return;
  if (round.state === 'playing') {
    round.state = 'paused';
    $('btn-pause').innerHTML = '&#9654; Resume';
    showToast('Paused — press P to resume.', 1600);
  } else if (round.state === 'paused') {
    round.state = 'playing';
    $('btn-pause').innerHTML = '&#10073;&#10073; Pause';
  }
  renderHud(round);
}

function openMap() {
  clearInterval(timerId);
  hideDialog();
  hideCrosshair();
  setLens(false, round);
  renderMap((i) => { playClick(); startRound(i); });
  $('screen-map').hidden = false;
}

function bindControls() {
  bindPanelClicks(handlePick);
  bindLensPointer();
  $('btn-hint').addEventListener('click', handleHint);
  $('btn-pause').addEventListener('click', togglePause);
  $('btn-map').addEventListener('click', () => { playClick(); openMap(); });
  $('btn-lens').addEventListener('click', () => {
    playClick();
    setLens(!lens.on, round);
    showToast(lens.on ? 'Magnifier on — hover a picture.' : 'Magnifier off.', 1500);
  });
  $('btn-sound').addEventListener('click', () => {
    const on = !isSoundEnabled();
    setSoundEnabled(on);
    $('btn-sound').classList.toggle('on', on);
    $('btn-sound').innerHTML = on ? '&#128266; Sound' : '&#128263; Muted';
  });
  document.querySelectorAll('.diff-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      progress.difficulty = btn.dataset.diff;
      playClick();
      renderMap((i) => { playClick(); startRound(i); });
    });
  });
  $('dialog-secondary').addEventListener('click', () => { playClick(); openMap(); });
  $('dialog-primary').addEventListener('click', () => {
    playClick();
    if (round.state === 'won' && round.sceneIndex < SCENES.length - 1) {
      startRound(round.sceneIndex + 1);
    } else if (round.state === 'won') {
      openMap();
    } else {
      startRound(round.sceneIndex);
    }
  });
  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (!$('screen-map').hidden) return;
    if (key === 'arrowleft') { moveCrosshair(-26, 0); event.preventDefault(); }
    else if (key === 'arrowright') { moveCrosshair(26, 0); event.preventDefault(); }
    else if (key === 'arrowup') { moveCrosshair(0, -26); event.preventDefault(); }
    else if (key === 'arrowdown') { moveCrosshair(0, 26); event.preventDefault(); }
    else if (key === 'enter' && crosshair.active) {
      handlePick($('panel-twin'), crosshair.x, crosshair.y);
    }
    else if (key === 'h') handleHint();
    else if (key === 'm') { setLens(!lens.on, round); }
    else if (key === 'p') togglePause();
    else if (key === 'escape') openMap();
  });
  document.addEventListener('pointerdown', () => startMusic(), { once: true });
}

// ---- deterministic demo states for screenshots ----
function demoRound(sceneIndex, foundIds, patch) {
  progress.unlocked = SCENES.length - 1;
  startRound(sceneIndex);
  clearInterval(timerId); // freeze the clock for a stable shot
  Object.assign(round, patch);
  for (const id of foundIds) {
    round.found.add(id);
    addMarkers(round, id, false);
  }
  renderHud(round);
  return round;
}

function applyShotParam() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  if (shot === 'cover') {
    demoRound(0,
      ['lighthouse-stripe', 'extra-bird', 'sail-color', 'dark-window'],
      { score: 550, combo: 2, bestCombo: 2, elapsed: 46, secondsLeft: 134, mistakes: 0 });
  } else if (shot === 'market') {
    const r = demoRound(2,
      ['lantern-color', 'awning-color', 'sign-color'],
      { score: 400, combo: 2, bestCombo: 3, elapsed: 74, secondsLeft: 106, mistakes: 1, heartsLeft: 2, hintsLeft: 2, hintUsed: 1 });
    const hintDiff = r.scene.diffs.find((d) => d.id === 'missing-balloon');
    showHintPulse(hintDiff, 0);
    requestAnimationFrame(() => placeLensForShot(r, 'panel-twin', 360, 392));
  } else if (shot === 'map') {
    progress.unlocked = 5;
    progress.stars = [3, 3, 2, 3, 2, 0, 0, 0];
    openMap();
  } else if (shot === 'win') {
    const r = demoRound(3,
      ['arch-roses', 'missing-duck', 'teapot-color', 'missing-parasol', 'butterfly-color', 'sun-size', 'missing-cloud', 'missing-cup', 'missing-cherry'],
      { score: 1250, combo: 3, bestCombo: 4, elapsed: 58, secondsLeft: 122, mistakes: 0, state: 'won' });
    const stars = 3;
    showDialog({
      stars,
      title: 'Postcard complete!',
      sub: `You found all ${r.scene.diffs.length} differences in ${r.scene.name}.`,
      rows: scoreBreakdown(r),
      primaryLabel: 'Next postcard &#8594;',
    });
    burstConfetti(170, 42);
  } else {
    return false;
  }
  return true;
}

bindControls();
if (!applyShotParam()) openMap();
