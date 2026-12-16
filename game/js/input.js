// input.js — pointer clicks, keyboard crosshair and the magnifier lens.
import { SCENE_W, SCENE_H } from './art-helpers.js';
import { sceneSvg } from './ui.js';

const $ = (id) => document.getElementById(id);
export const panels = () => [$('panel-original'), $('panel-twin')];

// Convert a pointer event on a panel into scene coordinates. Panels use
// preserveAspectRatio="slice", so account for the cropped axis.
export function eventToScene(panel, event) {
  const rect = panel.getBoundingClientRect();
  const scale = Math.max(rect.width / SCENE_W, rect.height / SCENE_H);
  const drawnW = SCENE_W * scale, drawnH = SCENE_H * scale;
  const offX = (rect.width - drawnW) / 2, offY = (rect.height - drawnH) / 2;
  return {
    x: (event.clientX - rect.left - offX) / scale,
    y: (event.clientY - rect.top - offY) / scale,
  };
}
export function sceneToPanelPx(panel, x, y) {
  const rect = panel.getBoundingClientRect();
  const scale = Math.max(rect.width / SCENE_W, rect.height / SCENE_H);
  return {
    px: (rect.width - SCENE_W * scale) / 2 + x * scale,
    py: (rect.height - SCENE_H * scale) / 2 + y * scale,
    scale,
  };
}

export function bindPanelClicks(onPick) {
  for (const panel of panels()) {
    panel.addEventListener('pointerdown', (event) => {
      const { x, y } = eventToScene(panel, event);
      onPick(panel, x, y);
    });
  }
}

// Keyboard crosshair roaming the twin panel; Enter marks at its position.
export const crosshair = { x: SCENE_W / 2, y: SCENE_H / 2, active: false };
export function moveCrosshair(dx, dy) {
  crosshair.active = true;
  crosshair.x = Math.min(SCENE_W - 8, Math.max(8, crosshair.x + dx));
  crosshair.y = Math.min(SCENE_H - 8, Math.max(8, crosshair.y + dy));
  paintCrosshair();
}
export function paintCrosshair() {
  const el = $('crosshair');
  const panel = $('panel-twin');
  if (!crosshair.active || !panel.offsetParent) { el.hidden = true; return; }
  const stage = $('stage').getBoundingClientRect();
  const rect = panel.getBoundingClientRect();
  const { px, py } = sceneToPanelPx(panel, crosshair.x, crosshair.y);
  el.hidden = false;
  el.style.left = `${rect.left - stage.left + px}px`;
  el.style.top = `${rect.top - stage.top + py}px`;
}
export function hideCrosshair() {
  crosshair.active = false;
  $('crosshair').hidden = true;
}

// Magnifier: a circular lens following the pointer, showing the hovered
// panel's scene at 2.2x. The lens holds a cloned SVG shifted into place.
export const lens = { on: false, panel: null };
const LENS_ZOOM = 2.2;
const LENS_SIZE = 190;

export function setLens(on, round) {
  lens.on = on;
  $('btn-lens').classList.toggle('on', on);
  if (!on) { $('lens').hidden = true; lens.panel = null; }
  else if (round) refreshLensArt(round);
}
export function refreshLensArt(round) {
  lens.round = round;
}
export function bindLensPointer() {
  const stage = $('stage');
  stage.addEventListener('pointermove', (event) => {
    if (!lens.on || !lens.round) return;
    const panel = panels().find((p) => {
      const r = p.getBoundingClientRect();
      return event.clientX >= r.left && event.clientX <= r.right &&
        event.clientY >= r.top && event.clientY <= r.bottom;
    });
    const lensEl = $('lens');
    if (!panel) { lensEl.hidden = true; lens.panel = null; return; }
    if (lens.panel !== panel) {
      lens.panel = panel;
      const isTwin = panel.id === 'panel-twin';
      const changed = isTwin
        ? new Set(lens.round.scene.diffs.map((d) => d.id)) : new Set();
      $('lens-inner').innerHTML = sceneSvg(lens.round.scene, changed, 'lens-');
    }
    const stageRect = stage.getBoundingClientRect();
    const { x, y } = eventToScene(panel, event);
    const rect = panel.getBoundingClientRect();
    const scale = Math.max(rect.width / SCENE_W, rect.height / SCENE_H) * LENS_ZOOM;
    const inner = $('lens-inner');
    inner.style.width = `${SCENE_W * scale}px`;
    inner.style.height = `${SCENE_H * scale}px`;
    inner.style.left = `${LENS_SIZE / 2 - x * scale}px`;
    inner.style.top = `${LENS_SIZE / 2 - y * scale}px`;
    const svg = inner.querySelector('svg');
    if (svg) { svg.setAttribute('width', SCENE_W * scale); svg.setAttribute('height', SCENE_H * scale); }
    lensEl.hidden = false;
    lensEl.style.left = `${event.clientX - stageRect.left - LENS_SIZE / 2}px`;
    lensEl.style.top = `${event.clientY - stageRect.top - LENS_SIZE / 2}px`;
  });
  stage.addEventListener('pointerleave', () => { $('lens').hidden = true; lens.panel = null; });
}

// Deterministic lens placement for screenshots: center it on a scene point
// of the given panel without needing a real pointer.
export function placeLensForShot(round, panelId, sceneX, sceneY) {
  const panel = $(panelId);
  const isTwin = panelId === 'panel-twin';
  const changed = isTwin ? new Set(round.scene.diffs.map((d) => d.id)) : new Set();
  $('lens-inner').innerHTML = sceneSvg(round.scene, changed, 'lens-');
  const stageRect = $('stage').getBoundingClientRect();
  const rect = panel.getBoundingClientRect();
  const scale = Math.max(rect.width / SCENE_W, rect.height / SCENE_H) * LENS_ZOOM;
  const inner = $('lens-inner');
  inner.style.width = `${SCENE_W * scale}px`;
  inner.style.height = `${SCENE_H * scale}px`;
  inner.style.left = `${LENS_SIZE / 2 - sceneX * scale}px`;
  inner.style.top = `${LENS_SIZE / 2 - sceneY * scale}px`;
  const svg = inner.querySelector('svg');
  if (svg) { svg.setAttribute('width', SCENE_W * scale); svg.setAttribute('height', SCENE_H * scale); }
  const { px, py } = sceneToPanelPx(panel, sceneX, sceneY);
  const lensEl = $('lens');
  lensEl.hidden = false;
  lensEl.style.left = `${rect.left - stageRect.left + px - LENS_SIZE / 2}px`;
  lensEl.style.top = `${rect.top - stageRect.top + py - LENS_SIZE / 2}px`;
  lens.on = true;
  lens.panel = panel;
  $('btn-lens').classList.add('on');
}
