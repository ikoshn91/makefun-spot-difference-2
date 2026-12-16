// game-logic.js — pure game state for Twin Lanterns: difficulties, scoring,
// timer, hearts, hints, stars and level progression (kept in memory).
import { harborScene, forestScene, marketScene, gardenScene } from './scenes-a.js';
import { winterScene, reefScene, desertScene, auroraScene } from './scenes-b.js';

export const SCENES = [harborScene, forestScene, marketScene, gardenScene,
  winterScene, reefScene, desertScene, auroraScene];

export const DIFFICULTIES = {
  relaxed: { label: 'Relaxed', seconds: 0, hearts: 5, hints: 5, note: 'No timer · 5 hearts · 5 hints' },
  timed: { label: 'Timed', seconds: 180, hearts: 3, hints: 3, note: '3:00 per postcard · 3 hearts · 3 hints' },
  expert: { label: 'Expert', seconds: 120, hearts: 2, hints: 1, note: '2:00 per postcard · 2 hearts · 1 hint' },
};

// Persistent-in-memory progress: stars per scene, highest unlocked index.
export const progress = {
  stars: SCENES.map(() => 0),
  unlocked: 0,
  difficulty: 'timed',
};

export function createRound(sceneIndex) {
  const scene = SCENES[sceneIndex];
  const diff = DIFFICULTIES[progress.difficulty];
  return {
    sceneIndex,
    scene,
    found: new Set(),
    mistakes: 0,
    heartsLeft: diff.hearts,
    hintsLeft: diff.hints,
    secondsLeft: diff.seconds,
    secondsTotal: diff.seconds,
    elapsed: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    hintUsed: 0,
    state: 'playing', // playing | paused | won | lost
    lastFoundAt: 0,
  };
}

export function remainingCount(round) {
  return round.scene.diffs.length - round.found.size;
}

// Returns { hit: diff|null, alreadyFound: bool } for a click in scene coords.
export function pickDifference(round, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of round.scene.diffs) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  if (!best) return { hit: null, alreadyFound: false };
  return { hit: best, alreadyFound: round.found.has(best.id) };
}

export function registerFind(round, diff) {
  round.found.add(diff.id);
  const quick = round.elapsed - round.lastFoundAt <= 6 && round.found.size > 1;
  round.combo = quick ? Math.min(round.combo + 1, 6) : 1;
  round.bestCombo = Math.max(round.bestCombo, round.combo);
  round.lastFoundAt = round.elapsed;
  const points = 100 * round.combo;
  round.score += points;
  if (round.found.size === round.scene.diffs.length) round.state = 'won';
  return points;
}

export function registerMiss(round) {
  round.mistakes++;
  round.combo = 0;
  round.heartsLeft--;
  round.score = Math.max(0, round.score - 40);
  if (round.heartsLeft <= 0) round.state = 'lost';
  return round.heartsLeft;
}

export function useHint(round) {
  if (round.hintsLeft <= 0 || round.state !== 'playing') return null;
  const unfound = round.scene.diffs.filter((d) => !round.found.has(d.id));
  if (!unfound.length) return null;
  round.hintsLeft--;
  round.hintUsed++;
  round.score = Math.max(0, round.score - 60);
  return unfound[Math.floor(Math.random() * unfound.length)];
}

export function tickRound(round, dtSeconds) {
  if (round.state !== 'playing') return;
  round.elapsed += dtSeconds;
  if (round.secondsTotal > 0) {
    round.secondsLeft = Math.max(0, round.secondsLeft - dtSeconds);
    if (round.secondsLeft <= 0) round.state = 'lost';
  }
}

export function starRating(round) {
  if (round.state !== 'won') return 0;
  let stars = 1;
  if (round.mistakes === 0) stars++;
  const par = round.scene.diffs.length * 14;
  if (round.elapsed <= par && round.hintUsed === 0) stars++;
  else if (round.mistakes <= 1 && round.hintUsed <= 1) stars = Math.max(stars, 2);
  return Math.min(3, stars);
}

export function scoreBreakdown(round) {
  const timeBonus = round.state === 'won' && round.secondsTotal > 0
    ? Math.round(round.secondsLeft) * 5 : 0;
  const heartBonus = round.state === 'won' ? round.heartsLeft * 150 : 0;
  const total = round.score + timeBonus + heartBonus;
  return [
    ['Differences found', `${round.found.size} of ${round.scene.diffs.length}`],
    ['Find points (with combo)', round.score.toLocaleString()],
    ['Best combo', `×${round.bestCombo}`],
    ['Mistakes', round.mistakes],
    ['Time bonus', timeBonus ? `+${timeBonus.toLocaleString()}` : '—'],
    ['Hearts bonus', heartBonus ? `+${heartBonus.toLocaleString()}` : '—'],
    ['Total score', total.toLocaleString(), true],
  ];
}

export function recordWin(round) {
  const stars = starRating(round);
  progress.stars[round.sceneIndex] = Math.max(progress.stars[round.sceneIndex], stars);
  progress.unlocked = Math.max(progress.unlocked,
    Math.min(SCENES.length - 1, round.sceneIndex + 1));
  return stars;
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
