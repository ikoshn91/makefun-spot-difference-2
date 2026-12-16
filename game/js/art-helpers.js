// art-helpers.js — reusable SVG illustration primitives for Twin Lanterns.
// Every scene is drawn in a 720x680 coordinate space and rendered twice
// (original + twin); helpers are deterministic so both panels match exactly
// except where a difference toggles an element.

export const SCENE_W = 720;
export const SCENE_H = 680;

// Small deterministic PRNG so decorative scatter is identical in both panels.
export function seededRandom(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export const pick = (rand, list) => list[Math.floor(rand() * list.length) % list.length];
export const between = (rand, lo, hi) => lo + rand() * (hi - lo);

// ---- gradients & glows (ids are prefixed per panel instance) ----
export function linearGradient(id, stops, vertical = true) {
  const inner = stops.map(([at, color]) => `<stop offset="${at}" stop-color="${color}"/>`).join('');
  const dir = vertical ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"';
  return `<linearGradient id="${id}" ${dir}>${inner}</linearGradient>`;
}
export function radialGradient(id, stops) {
  const inner = stops.map(([at, color, op]) =>
    `<stop offset="${at}" stop-color="${color}"${op !== undefined ? ` stop-opacity="${op}"` : ''}/>`).join('');
  return `<radialGradient id="${id}">${inner}</radialGradient>`;
}
export function glowCircle(cx, cy, r, color, opacity = 0.55) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="${color}" opacity="${opacity * 0.7}"/>`;
}

// ---- sky scatter ----
export function starField(seed, count, height = 380, color = '#ffffff') {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = between(rand, 6, SCENE_W - 6), y = between(rand, 6, height);
    const r = between(rand, 1.1, 2.9), o = between(rand, 0.35, 1).toFixed(2);
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${color}" opacity="${o}"/>`;
    if (rand() > 0.86) out += sparkle(x, y, between(rand, 5, 9), color, o);
  }
  return out;
}
export function sparkle(cx, cy, r, color = '#ffffff', opacity = 0.9) {
  return `<path d="M${cx} ${cy - r} Q${cx + r * 0.16} ${cy - r * 0.16} ${cx + r} ${cy} ` +
    `Q${cx + r * 0.16} ${cy + r * 0.16} ${cx} ${cy + r} Q${cx - r * 0.16} ${cy + r * 0.16} ${cx - r} ${cy} ` +
    `Q${cx - r * 0.16} ${cy - r * 0.16} ${cx} ${cy - r}Z" fill="${color}" opacity="${opacity}"/>`;
}
export function cloud(cx, cy, scale, color = '#ffffff', opacity = 0.92) {
  const blob = (dx, dy, rx, ry) =>
    `<ellipse cx="${cx + dx * scale}" cy="${cy + dy * scale}" rx="${rx * scale}" ry="${ry * scale}"/>`;
  return `<g fill="${color}" opacity="${opacity}">${blob(0, 0, 52, 21)}${blob(-38, 6, 36, 16)}` +
    `${blob(38, 6, 38, 17)}${blob(-8, -14, 34, 19)}${blob(20, -10, 28, 15)}</g>`;
}
export function sunWithRays(cx, cy, r, core = '#ffd23e', ray = '#ffb84d') {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    rays += `<line x1="${cx + Math.cos(a) * r * 1.25}" y1="${cy + Math.sin(a) * r * 1.25}" ` +
      `x2="${cx + Math.cos(a) * r * 1.62}" y2="${cy + Math.sin(a) * r * 1.62}" ` +
      `stroke="${ray}" stroke-width="${r * 0.16}" stroke-linecap="round" opacity="0.85"/>`;
  }
  return glowCircle(cx, cy, r * 2.5, '#ffcf6e', 0.30) + rays +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${core}"/>` +
    `<circle cx="${cx - r * 0.3}" cy="${cy - r * 0.32}" r="${r * 0.42}" fill="#fff3cf" opacity="0.8"/>`;
}
export function crescentMoon(cx, cy, r, color = '#ffeeb8') {
  return glowCircle(cx, cy, r * 2.1, '#ffe9a8', 0.22) +
    `<path d="M${cx + r * 0.72} ${cy - r} A${r} ${r} 0 1 0 ${cx + r * 0.72} ${cy + r} ` +
    `A${r * 0.8} ${r * 0.8} 0 1 1 ${cx + r * 0.72} ${cy - r}Z" fill="${color}"/>`;
}
export function birdFlock(seed, cx, cy, count, color = '#33415e', spread = 150) {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = cx + between(rand, -spread, spread), y = cy + between(rand, -26, 30);
    const s = between(rand, 7, 12);
    out += `<path d="M${x - s} ${y} Q${x - s * 0.4} ${y - s * 0.75} ${x} ${y} ` +
      `Q${x + s * 0.4} ${y - s * 0.75} ${x + s} ${y}" fill="none" stroke="${color}" ` +
      `stroke-width="2.6" stroke-linecap="round"/>`;
  }
  return out;
}
export function bokeh(seed, count, colors, height = 460) {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    out += `<circle cx="${between(rand, 0, SCENE_W).toFixed(0)}" cy="${between(rand, 0, height).toFixed(0)}" ` +
      `r="${between(rand, 7, 26).toFixed(0)}" fill="${pick(rand, colors)}" opacity="${between(rand, 0.05, 0.16).toFixed(2)}"/>`;
  }
  return out;
}

// ---- lights ----
export function lantern(cx, cy, r, color, glow = true) {
  const ribs = [-0.62, -0.3, 0, 0.3, 0.62].map((f) =>
    `<path d="M${cx + f * r} ${cy - r * 0.92} Q${cx + f * r * 1.35} ${cy} ${cx + f * r} ${cy + r * 0.92}" ` +
    `fill="none" stroke="rgba(90,30,10,.35)" stroke-width="1.6"/>`).join('');
  return (glow ? glowCircle(cx, cy, r * 2.3, color, 0.30) : '') +
    `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.94}" fill="${color}"/>${ribs}` +
    `<rect x="${cx - r * 0.42}" y="${cy - r * 1.14}" width="${r * 0.84}" height="${r * 0.26}" rx="3" fill="#7a4a21"/>` +
    `<rect x="${cx - r * 0.42}" y="${cy + r * 0.9}" width="${r * 0.84}" height="${r * 0.26}" rx="3" fill="#7a4a21"/>` +
    `<line x1="${cx}" y1="${cy + r * 1.16}" x2="${cx}" y2="${cy + r * 1.62}" stroke="#e8b34b" stroke-width="2.4"/>` +
    `<circle cx="${cx}" cy="${cy + r * 1.7}" r="${r * 0.14}" fill="#e8b34b"/>` +
    `<ellipse cx="${cx - r * 0.34}" cy="${cy - r * 0.36}" rx="${r * 0.3}" ry="${r * 0.42}" fill="#ffffff" opacity="0.35"/>`;
}
export function stringLights(x1, y1, x2, y2, sag, count, colors, bulbR = 6.5) {
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
  let out = `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="rgba(30,20,50,.55)" stroke-width="2.2"/>`;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count, u = 1 - t;
    const x = u * u * x1 + 2 * u * t * mx + t * t * x2;
    const y = u * u * y1 + 2 * u * t * my + t * t * y2;
    const c = colors[i % colors.length];
    out += glowCircle(x, y + bulbR + 3, bulbR * 2.5, c, 0.34) +
      `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 5}" stroke="rgba(30,20,50,.6)" stroke-width="2"/>` +
      `<circle cx="${x}" cy="${y + bulbR + 4}" r="${bulbR}" fill="${c}"/>` +
      `<circle cx="${x - bulbR * 0.32}" cy="${y + bulbR * 0.68}" r="${bulbR * 0.34}" fill="#ffffff" opacity="0.75"/>`;
  }
  return out;
}
export function bunting(x1, y1, x2, y2, sag, count, colors) {
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
  let out = `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="rgba(60,40,20,.6)" stroke-width="2.2"/>`;
  for (let i = 0; i < count; i++) {
    const t0 = i / count, t1 = (i + 0.92) / count;
    const pt = (t) => { const u = 1 - t; return [u * u * x1 + 2 * u * t * mx + t * t * x2,
      u * u * y1 + 2 * u * t * my + t * t * y2]; };
    const [ax, ay] = pt(t0), [bx, by] = pt(t1);
    const tipX = (ax + bx) / 2, tipY = Math.max(ay, by) + 30;
    out += `<path d="M${ax} ${ay} L${bx} ${by} L${tipX} ${tipY}Z" fill="${colors[i % colors.length]}"/>`;
  }
  return out;
}

// ---- nature ----
export function roundTree(cx, baseY, s, leaf = '#2e9e6b', leafDark = '#1f7a4f', trunk = '#7a4a21') {
  const blob = (dx, dy, r, fill) => `<circle cx="${cx + dx * s}" cy="${baseY + dy * s}" r="${r * s}" fill="${fill}"/>`;
  return `<rect x="${cx - 6 * s}" y="${baseY - 58 * s}" width="${12 * s}" height="${58 * s}" rx="${5 * s}" fill="${trunk}"/>` +
    blob(0, -104, 52, leafDark) + blob(-40, -78, 38, leaf) + blob(40, -78, 38, leaf) +
    blob(0, -128, 42, leaf) + blob(-22, -112, 30, leaf) + blob(24, -110, 28, leafDark) +
    `<circle cx="${cx - 26 * s}" cy="${baseY - 96 * s}" r="${5 * s}" fill="#ff8fa3"/>` +
    `<circle cx="${cx + 30 * s}" cy="${baseY - 122 * s}" r="${5 * s}" fill="#ff8fa3"/>` +
    `<circle cx="${cx + 6 * s}" cy="${baseY - 84 * s}" r="${5 * s}" fill="#ffd23e"/>`;
}
export function pineTree(cx, baseY, s, leaf = '#1d6e57', leafDark = '#14503f', trunk = '#6b3f1d') {
  const tier = (dy, w, h, fill) =>
    `<path d="M${cx} ${baseY + dy * s} L${cx + w * s} ${baseY + (dy + h) * s} L${cx - w * s} ${baseY + (dy + h) * s}Z" fill="${fill}"/>`;
  return `<rect x="${cx - 5 * s}" y="${baseY - 26 * s}" width="${10 * s}" height="${26 * s}" fill="${trunk}"/>` +
    tier(-96, 46, 58, leafDark) + tier(-142, 37, 56, leaf) + tier(-184, 27, 52, leafDark) + tier(-218, 17, 42, leaf);
}
export function flowerPatch(seed, x, y, w, count, colors, stem = '#2e8b57') {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const fx = x + rand() * w, fy = y + between(rand, -4, 16), s = between(rand, 0.7, 1.25);
    const c = pick(rand, colors);
    out += `<line x1="${fx}" y1="${fy + 14 * s}" x2="${fx}" y2="${fy}" stroke="${stem}" stroke-width="2.4"/>`;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 - Math.PI / 2;
      out += `<circle cx="${fx + Math.cos(a) * 5.4 * s}" cy="${fy + Math.sin(a) * 5.4 * s}" r="${4.4 * s}" fill="${c}"/>`;
    }
    out += `<circle cx="${fx}" cy="${fy}" r="${3.4 * s}" fill="#ffd23e"/>`;
  }
  return out;
}
export function grassTufts(seed, x, y, w, count, color = '#2e9e6b') {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const gx = x + rand() * w, gy = y + between(rand, 0, 22), h = between(rand, 12, 24);
    out += `<path d="M${gx} ${gy} Q${gx - 5} ${gy - h * 0.7} ${gx - 8} ${gy - h} M${gx} ${gy} ` +
      `Q${gx} ${gy - h * 0.8} ${gx + 1} ${gy - h * 1.15} M${gx} ${gy} Q${gx + 5} ${gy - h * 0.7} ${gx + 8} ${gy - h}" ` +
      `fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  return out;
}
export function fireflies(seed, count, yLo = 240, yHi = 560) {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = between(rand, 16, SCENE_W - 16), y = between(rand, yLo, yHi);
    out += glowCircle(x, y, between(rand, 7, 13), '#ffe97a', 0.4) +
      `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff7c4"/>`;
  }
  return out;
}
export function snowfall(seed, count, height = 660) {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    out += `<circle cx="${between(rand, 4, SCENE_W - 4).toFixed(0)}" cy="${between(rand, 4, height).toFixed(0)}" ` +
      `r="${between(rand, 1.8, 4.6).toFixed(1)}" fill="#ffffff" opacity="${between(rand, 0.45, 0.95).toFixed(2)}"/>`;
  }
  return out;
}
export function waveRows(seed, yStart, rows, color = 'rgba(255,255,255,.5)') {
  const rand = seededRandom(seed);
  let out = '';
  for (let r = 0; r < rows; r++) {
    const y = yStart + r * 26;
    for (let x = 14 + (r % 2) * 34; x < SCENE_W - 30; x += 74) {
      const jx = x + between(rand, -8, 8);
      out += `<path d="M${jx} ${y} q11 -8 22 0 q11 8 22 0" fill="none" stroke="${color}" ` +
        `stroke-width="3" stroke-linecap="round"/>`;
    }
  }
  return out;
}
export function bubbles(seed, count, yLo = 90, yHi = 600) {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = between(rand, 14, SCENE_W - 14), y = between(rand, yLo, yHi), r = between(rand, 3.5, 10);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(200,240,255,.16)" stroke="rgba(220,248,255,.75)" stroke-width="1.8"/>` +
      `<circle cx="${x - r * 0.34}" cy="${y - r * 0.36}" r="${r * 0.28}" fill="#ffffff" opacity="0.85"/>`;
  }
  return out;
}

// ---- buildings & props ----
export function cottage(x, baseY, w, h, wall, roof, opts = {}) {
  const lit = opts.lit !== false;
  const win = (wx, wy, ww, wh, on = lit) =>
    `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="4" fill="${on ? '#ffd98a' : '#3d4a6b'}"/>` +
    `<line x1="${wx + ww / 2}" y1="${wy}" x2="${wx + ww / 2}" y2="${wy + wh}" stroke="rgba(90,50,20,.55)" stroke-width="2.4"/>` +
    `<line x1="${wx}" y1="${wy + wh / 2}" x2="${wx + ww}" y2="${wy + wh / 2}" stroke="rgba(90,50,20,.55)" stroke-width="2.4"/>` +
    (on ? glowCircle(wx + ww / 2, wy + wh / 2, ww * 0.95, '#ffcf6e', 0.20) : '');
  const doorX = x + w / 2 - 15;
  return `<rect x="${x}" y="${baseY - h}" width="${w}" height="${h}" rx="6" fill="${wall}"/>` +
    `<path d="M${x - 13} ${baseY - h + 4} L${x + w / 2} ${baseY - h - h * 0.52} L${x + w + 13} ${baseY - h + 4}Z" fill="${roof}"/>` +
    `<rect x="${x + w - 34}" y="${baseY - h - h * 0.44}" width="17" height="34" rx="3" fill="#8a5a3b"/>` +
    win(x + 14, baseY - h + 26, 30, 36) + win(x + w - 44, baseY - h + 26, 30, 36, opts.secondWindow !== false) +
    `<path d="M${doorX} ${baseY} L${doorX} ${baseY - 52} Q${doorX + 15} ${baseY - 66} ${doorX + 30} ${baseY - 52} L${doorX + 30} ${baseY}Z" fill="${opts.door || '#7a4a21'}"/>` +
    `<circle cx="${doorX + 23}" cy="${baseY - 26}" r="3.4" fill="#ffd23e"/>` +
    (opts.smoke ? smokePuffs(x + w - 25, baseY - h - h * 0.44 - 8) : '');
}
export function smokePuffs(cx, cy) {
  return `<g fill="#ffffff" opacity="0.75"><circle cx="${cx}" cy="${cy}" r="9"/>` +
    `<circle cx="${cx + 9}" cy="${cy - 15}" r="12" opacity="0.7"/><circle cx="${cx + 22}" cy="${cy - 33}" r="15" opacity="0.5"/>` +
    `<circle cx="${cx + 38}" cy="${cy - 52}" r="18" opacity="0.34"/></g>`;
}
export function fenceRun(x, y, w, color = '#8a5a3b') {
  let out = `<rect x="${x}" y="${y - 26}" width="${w}" height="6" rx="3" fill="${color}"/>` +
    `<rect x="${x}" y="${y - 12}" width="${w}" height="6" rx="3" fill="${color}"/>`;
  for (let px = x + 4; px < x + w - 6; px += 30) {
    out += `<path d="M${px} ${y} L${px} ${y - 36} L${px + 7} ${y - 43} L${px + 14} ${y - 36} L${px + 14} ${y}Z" fill="${color}"/>`;
  }
  return out;
}
export function crateStack(cx, baseY, s = 1) {
  const crate = (x, y, w) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${w * 0.82}" rx="4" fill="#b07a45"/>` +
    `<path d="M${x} ${y} L${x + w} ${y + w * 0.82} M${x + w} ${y} L${x} ${y + w * 0.82}" stroke="#8a5a3b" stroke-width="4"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${w * 0.82}" rx="4" fill="none" stroke="#8a5a3b" stroke-width="3.4"/>`;
  return crate(cx - 46 * s, baseY - 38 * s, 46 * s) + crate(cx + 2 * s, baseY - 38 * s, 46 * s) +
    crate(cx - 23 * s, baseY - 76 * s, 46 * s);
}
export function barrel(cx, baseY, s = 1, color = '#9c6642') {
  return `<path d="M${cx - 21 * s} ${baseY} L${cx - 25 * s} ${baseY - 34 * s} Q${cx} ${baseY - 44 * s} ${cx + 25 * s} ${baseY - 34 * s} ` +
    `L${cx + 21 * s} ${baseY}Z" fill="${color}"/>` +
    `<path d="M${cx - 24 * s} ${baseY - 26 * s} Q${cx} ${baseY - 19 * s} ${cx + 24 * s} ${baseY - 26 * s}" fill="none" stroke="#6b3f1d" stroke-width="${4 * s}"/>` +
    `<path d="M${cx - 22 * s} ${baseY - 9 * s} Q${cx} ${baseY - 3 * s} ${cx + 22 * s} ${baseY - 9 * s}" fill="none" stroke="#6b3f1d" stroke-width="${4 * s}"/>`;
}
export function lampPost(cx, baseY, s = 1, lit = true) {
  return (lit ? glowCircle(cx, baseY - 108 * s, 44 * s, '#ffcf6e', 0.42) : '') +
    `<rect x="${cx - 3.4 * s}" y="${baseY - 96 * s}" width="${6.8 * s}" height="${96 * s}" rx="3" fill="#33415e"/>` +
    `<path d="M${cx - 13 * s} ${baseY - 96 * s} L${cx} ${baseY - 124 * s} L${cx + 13 * s} ${baseY - 96 * s}Z" fill="#22304d"/>` +
    `<circle cx="${cx}" cy="${baseY - 104 * s}" r="${10.5 * s}" fill="${lit ? '#ffe9a8' : '#8fa3c4'}"/>` +
    `<rect x="${cx - 11 * s}" y="${baseY - 6 * s}" width="${22 * s}" height="${6 * s}" rx="3" fill="#22304d"/>`;
}

// ---- characters & creatures ----
export function person(cx, baseY, s, { skin = '#f2c49b', hair = '#4a2c17', shirt = '#2f9e8f',
  pants = '#3d4a6b', hat = null, armUp = false, dress = null } = {}) {
  const headY = baseY - 96 * s;
  const arm = (side, up) => {
    const sx = cx + side * 17 * s, sy = baseY - 68 * s;
    const hx = cx + side * (up ? 34 : 30) * s, hy = baseY - (up ? 104 : 38) * s;
    return `<path d="M${sx} ${sy} Q${cx + side * 30 * s} ${(sy + hy) / 2} ${hx} ${hy}" fill="none" ` +
      `stroke="${shirt}" stroke-width="${11 * s}" stroke-linecap="round"/>` +
      `<circle cx="${hx}" cy="${hy}" r="${6.4 * s}" fill="${skin}"/>`;
  };
  const legs = dress
    ? `<path d="M${cx - 13 * s} ${baseY - 74 * s} L${cx + 13 * s} ${baseY - 74 * s} L${cx + 27 * s} ${baseY - 8 * s} ` +
      `L${cx - 27 * s} ${baseY - 8 * s}Z" fill="${dress}"/>` +
      `<rect x="${cx - 14 * s}" y="${baseY - 12 * s}" width="${10 * s}" height="${12 * s}" rx="4" fill="${skin}"/>` +
      `<rect x="${cx + 4 * s}" y="${baseY - 12 * s}" width="${10 * s}" height="${12 * s}" rx="4" fill="${skin}"/>`
    : `<rect x="${cx - 15 * s}" y="${baseY - 44 * s}" width="${12.5 * s}" height="${44 * s}" rx="${5 * s}" fill="${pants}"/>` +
      `<rect x="${cx + 2.5 * s}" y="${baseY - 44 * s}" width="${12.5 * s}" height="${44 * s}" rx="${5 * s}" fill="${pants}"/>` +
      `<ellipse cx="${cx - 9 * s}" cy="${baseY - 2 * s}" rx="${10 * s}" ry="${4.6 * s}" fill="#33415e"/>` +
      `<ellipse cx="${cx + 9 * s}" cy="${baseY - 2 * s}" rx="${10 * s}" ry="${4.6 * s}" fill="#33415e"/>`;
  const hatSvg = hat === 'cap'
    ? `<path d="M${cx - 17 * s} ${headY - 8 * s} A${17.5 * s} ${17.5 * s} 0 0 1 ${cx + 17 * s} ${headY - 8 * s}Z" fill="#e14b5a"/>` +
      `<rect x="${cx + 8 * s}" y="${headY - 11 * s}" width="${20 * s}" height="${5.5 * s}" rx="2.75" fill="#c23347"/>`
    : hat === 'straw'
    ? `<ellipse cx="${cx}" cy="${headY - 11 * s}" rx="${27 * s}" ry="${6.5 * s}" fill="#f2d38a"/>` +
      `<path d="M${cx - 14 * s} ${headY - 11 * s} A${14 * s} ${12 * s} 0 0 1 ${cx + 14 * s} ${headY - 11 * s}Z" fill="#eac26e"/>`
    : hat === 'beanie'
    ? `<path d="M${cx - 17.5 * s} ${headY - 6 * s} A${18 * s} ${18 * s} 0 0 1 ${cx + 17.5 * s} ${headY - 6 * s}Z" fill="#7c5cd6"/>` +
      `<rect x="${cx - 18 * s}" y="${headY - 10 * s}" width="${36 * s}" height="${8 * s}" rx="4" fill="#6446b8"/>` +
      `<circle cx="${cx}" cy="${headY - 25 * s}" r="${6.5 * s}" fill="#ffffff"/>`
    : `<path d="M${cx - 17 * s} ${headY - 3 * s} A${17.5 * s} ${17.5 * s} 0 0 1 ${cx + 17 * s} ${headY - 3 * s} ` +
      `Q${cx + 8 * s} ${headY - 15 * s} ${cx} ${headY - 9 * s} Q${cx - 9 * s} ${headY - 16 * s} ${cx - 17 * s} ${headY - 3 * s}Z" fill="${hair}"/>`;
  return legs +
    `<rect x="${cx - 19 * s}" y="${baseY - 78 * s}" width="${38 * s}" height="${42 * s}" rx="${13 * s}" fill="${shirt}"/>` +
    arm(-1, false) + arm(1, armUp) +
    `<circle cx="${cx}" cy="${headY}" r="${17.5 * s}" fill="${skin}"/>` + hatSvg +
    `<circle cx="${cx - 6 * s}" cy="${headY + 1 * s}" r="${2.1 * s}" fill="#2b2118"/>` +
    `<circle cx="${cx + 6 * s}" cy="${headY + 1 * s}" r="${2.1 * s}" fill="#2b2118"/>` +
    `<path d="M${cx - 5 * s} ${headY + 7 * s} Q${cx} ${headY + 12 * s} ${cx + 5 * s} ${headY + 7 * s}" fill="none" ` +
    `stroke="#2b2118" stroke-width="${2 * s}" stroke-linecap="round"/>` +
    `<circle cx="${cx - 11.5 * s}" cy="${headY + 6 * s}" r="${3.6 * s}" fill="#ff9d9d" opacity="0.75"/>` +
    `<circle cx="${cx + 11.5 * s}" cy="${headY + 6 * s}" r="${3.6 * s}" fill="#ff9d9d" opacity="0.75"/>`;
}
export function cat(cx, baseY, s, color = '#5a4a7a', sitting = true) {
  if (!sitting) return '';
  return `<path d="M${cx + 16 * s} ${baseY - 4 * s} Q${cx + 40 * s} ${baseY - 8 * s} ${cx + 36 * s} ${baseY - 34 * s}" ` +
    `fill="none" stroke="${color}" stroke-width="${8 * s}" stroke-linecap="round"/>` +
    `<ellipse cx="${cx}" cy="${baseY - 20 * s}" rx="${19 * s}" ry="${22 * s}" fill="${color}"/>` +
    `<circle cx="${cx}" cy="${baseY - 48 * s}" r="${15 * s}" fill="${color}"/>` +
    `<path d="M${cx - 13 * s} ${baseY - 57 * s} L${cx - 15 * s} ${baseY - 73 * s} L${cx - 3 * s} ${baseY - 63 * s}Z" fill="${color}"/>` +
    `<path d="M${cx + 13 * s} ${baseY - 57 * s} L${cx + 15 * s} ${baseY - 73 * s} L${cx + 3 * s} ${baseY - 63 * s}Z" fill="${color}"/>` +
    `<circle cx="${cx - 5.5 * s}" cy="${baseY - 49 * s}" r="${2 * s}" fill="#ffe97a"/>` +
    `<circle cx="${cx + 5.5 * s}" cy="${baseY - 49 * s}" r="${2 * s}" fill="#ffe97a"/>` +
    `<path d="M${cx - 16 * s} ${baseY - 40 * s} l${-9 * s} ${-2 * s} M${cx + 16 * s} ${baseY - 40 * s} l${9 * s} ${-2 * s}" ` +
    `stroke="rgba(255,255,255,.65)" stroke-width="${1.7 * s}" stroke-linecap="round"/>`;
}
export function butterfly(cx, cy, s, color = '#f0567e', color2 = '#ffb26b') {
  const wing = (side, dy, rx, ry, fill) =>
    `<ellipse cx="${cx + side * rx * 0.82 * s}" cy="${cy + dy * s}" rx="${rx * s}" ry="${ry * s}" ` +
    `fill="${fill}" transform="rotate(${side * -24} ${cx} ${cy})"/>`;
  return wing(-1, -8, 17, 11, color) + wing(1, -8, 17, 11, color) +
    wing(-1, 9, 13, 9, color2) + wing(1, 9, 13, 9, color2) +
    `<ellipse cx="${cx}" cy="${cy}" rx="${3.6 * s}" ry="${13 * s}" fill="#33415e"/>` +
    `<path d="M${cx} ${cy - 12 * s} Q${cx - 9 * s} ${cy - 24 * s} ${cx - 13 * s} ${cy - 25 * s} ` +
    `M${cx} ${cy - 12 * s} Q${cx + 9 * s} ${cy - 24 * s} ${cx + 13 * s} ${cy - 25 * s}" fill="none" ` +
    `stroke="#33415e" stroke-width="${2 * s}" stroke-linecap="round"/>`;
}
export function fish(cx, cy, s, color, flip = false) {
  const d = flip ? -1 : 1;
  return `<path d="M${cx - d * 30 * s} ${cy} L${cx - d * 52 * s} ${cy - 19 * s} L${cx - d * 52 * s} ${cy + 19 * s}Z" fill="${color}"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${34 * s}" ry="${19 * s}" fill="${color}"/>` +
    `<path d="M${cx - d * 4 * s} ${cy - 17 * s} Q${cx + d * 8 * s} ${cy - 30 * s} ${cx + d * 18 * s} ${cy - 15 * s}Z" fill="${color}" opacity="0.8"/>` +
    `<path d="M${cx + d * 12 * s} ${cy - 16 * s} Q${cx + d * 19 * s} ${cy} ${cx + d * 12 * s} ${cy + 16 * s}" fill="none" ` +
    `stroke="rgba(255,255,255,.55)" stroke-width="${4 * s}"/>` +
    `<circle cx="${cx + d * 20 * s}" cy="${cy - 4 * s}" r="${3.6 * s}" fill="#17304d"/>` +
    `<circle cx="${cx + d * 21.4 * s}" cy="${cy - 5.4 * s}" r="${1.3 * s}" fill="#ffffff"/>`;
}
