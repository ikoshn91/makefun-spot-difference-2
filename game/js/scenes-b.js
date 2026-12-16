// scenes-b.js — illustrated postcards 5-8 (winter, reef, desert, aurora).
import {
  linearGradient, radialGradient, glowCircle, starField, sparkle, cloud,
  sunWithRays, crescentMoon, birdFlock, bokeh, lantern, stringLights, bunting,
  roundTree, pineTree, flowerPatch, grassTufts, snowfall, waveRows, bubbles,
  cottage, fenceRun, crateStack, barrel, lampPost, person, cat, fish,
  seededRandom, between, pick,
} from './art-helpers.js';

const has = (changed, id) => changed.has(id);

// ---------------------------------------------------------------- winter village
function renderWinter(changed, u) {
  let s = `<defs>${linearGradient(u + 'sky', [[0, '#2a3a6e'], [0.55, '#5a6ea8'], [1, '#c9d8f2']])}` +
    `${linearGradient(u + 'snow', [[0, '#ffffff'], [1, '#d8e6f8']])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sky)"/>`;
  s += starField(201, 70, 260);
  s += crescentMoon(96, 88, 34);
  s += cloud(330, 76, 0.95, '#e8eefc', 0.9) + cloud(580, 110, 0.8, '#e8eefc', 0.85);
  // snowy hills
  s += `<path d="M0 420 Q180 350 380 404 Q560 452 720 396 L720 680 L0 680Z" fill="#e8f0fc"/>`;
  s += `<path d="M0 492 Q220 440 460 484 Q620 512 720 486 L720 680 L0 680Z" fill="url(#${u}snow)"/>`;
  // cottages with snowy roofs
  const snowCottage = (x, baseY, w, h, wall, roof, opts) => {
    let out = cottage(x, baseY, w, h, wall, roof, opts);
    out += `<path d="M${x - 16} ${baseY - h + 2} L${x + w / 2} ${baseY - h - h * 0.54} L${x + w + 16} ${baseY - h + 2} ` +
      `L${x + w + 4} ${baseY - h + 12} L${x + w / 2} ${baseY - h - h * 0.4} L${x - 4} ${baseY - h + 12}Z" fill="#ffffff"/>`;
    return out;
  };
  s += snowCottage(52, 512, 150, 128, '#ffe7c4', '#c94f5e', { smoke: !has(changed, 'missing-smoke') });
  s += snowCottage(508, 518, 156, 134, '#e2ecff', '#3d6bd6',
    { secondWindow: !has(changed, 'dark-window'), smoke: true, door: '#33415e' });
  s += snowCottage(232, 486, 112, 98, '#fff1dc', '#1f7a6e', {});
  // giant decorated tree center
  const tx = 392, ty = 618;
  s += glowCircle(tx, ty - 190, 150, '#ffd98a', 0.20);
  s += `<rect x="${tx - 13}" y="${ty - 44}" width="26" height="44" rx="6" fill="#7a4a21"/>`;
  const tier = (dy, w, h, fill) =>
    `<path d="M${tx} ${ty + dy} L${tx + w} ${ty + dy + h} Q${tx} ${ty + dy + h + 16} ${tx - w} ${ty + dy + h}Z" fill="${fill}"/>`;
  s += tier(-330, 62, 108, '#1d6e57') + tier(-262, 92, 118, '#227a5e') +
    tier(-186, 122, 126, '#1d6e57') + tier(-104, 148, 112, '#256f55');
  s += `<path d="M${tx} ${ty - 330} L${tx + 62} ${ty - 222} Q${tx} ${ty - 206} ${tx - 62} ${ty - 222}Z" fill="#ffffff" opacity="0.35"/>`;
  const ornRand = seededRandom(211);
  const ornColors = has(changed, 'ornament-colors') ? ['#2fbf9b', '#ffffff', '#ffd23e', '#7df2cd'] : ['#e14b5a', '#ffd23e', '#4db8e8', '#ff8fa3', '#c39bff', '#7df2cd'];
  for (let i = 0; i < 34; i++) {
    const t = ornRand();
    const oy = ty - 316 + t * 300;
    const halfW = 26 + t * 118;
    const ox = tx + between(ornRand, -halfW, halfW);
    const c = pick(ornRand, ornColors);
    s += glowCircle(ox, oy, 13, c, 0.4) + `<circle cx="${ox}" cy="${oy}" r="7" fill="${c}"/>` +
      `<circle cx="${ox - 2.4}" cy="${oy - 2.6}" r="2.2" fill="#ffffff" opacity="0.85"/>`;
  }
  if (!has(changed, 'missing-star')) {
    s += glowCircle(tx, ty - 348, 34, '#ffd23e', 0.55) + sparkle(tx, ty - 348, 26, '#ffd23e', 1);
  }
  // presents under tree
  const present = (cx, baseY, w, body, ribbon) =>
    `<rect x="${cx - w / 2}" y="${baseY - w * 0.78}" width="${w}" height="${w * 0.78}" rx="5" fill="${body}"/>` +
    `<rect x="${cx - 5}" y="${baseY - w * 0.78}" width="10" height="${w * 0.78}" fill="${ribbon}"/>` +
    `<rect x="${cx - w / 2 - 3}" y="${baseY - w * 0.78 - 9}" width="${w + 6}" height="12" rx="5" fill="${ribbon}"/>` +
    `<circle cx="${cx - 9}" cy="${baseY - w * 0.78 - 15}" r="7" fill="none" stroke="${ribbon}" stroke-width="4"/>` +
    `<circle cx="${cx + 9}" cy="${baseY - w * 0.78 - 15}" r="7" fill="none" stroke="${ribbon}" stroke-width="4"/>`;
  s += present(306, 646, 52, '#e14b5a', '#ffd23e');
  s += present(478, 650, 46, has(changed, 'present-color') ? '#2fbf9b' : '#8b5cf6', '#ffffff');
  if (!has(changed, 'missing-present')) s += present(392, 656, 40, '#3d6bd6', '#ff8fa3');
  // snowman left
  const sx = 150, sy = 646;
  s += `<ellipse cx="${sx}" cy="${sy - 34}" rx="46" ry="38" fill="#ffffff"/>` +
    `<ellipse cx="${sx}" cy="${sy - 92}" rx="34" ry="31" fill="#ffffff"/>` +
    `<circle cx="${sx}" cy="${sy - 136}" r="25" fill="#ffffff"/>` +
    `<path d="M${sx - 26} ${sy - 150} A27 27 0 0 1 ${sx + 26} ${sy - 150}Z" fill="#33415e"/>` +
    `<rect x="${sx - 34}" y="${sy - 156}" width="68" height="9" rx="4.5" fill="#22304d"/>` +
    `<circle cx="${sx - 8}" cy="${sy - 140}" r="3" fill="#2b2118"/><circle cx="${sx + 8}" cy="${sy - 140}" r="3" fill="#2b2118"/>` +
    `<path d="M${sx} ${sy - 134} l26 5 l-26 7Z" fill="#f2792f"/>` +
    `<path d="M${sx - 9} ${sy - 122} Q${sx} ${sy - 115} ${sx + 9} ${sy - 122}" fill="none" stroke="#2b2118" stroke-width="2.6" stroke-linecap="round"/>` +
    `<rect x="${sx - 24}" y="${sy - 116}" width="48" height="13" rx="6.5" fill="${has(changed, 'scarf-color') ? '#2fbf9b' : '#e14b5a'}"/>` +
    `<rect x="${sx + 10}" y="${sy - 104}" width="14" height="34" rx="6" fill="${has(changed, 'scarf-color') ? '#2fbf9b' : '#e14b5a'}"/>` +
    `<circle cx="${sx}" cy="${sy - 84}" r="4.4" fill="#33415e"/><circle cx="${sx}" cy="${sy - 64}" r="4.4" fill="#33415e"/>` +
    `<path d="M${sx - 32} ${sy - 96} Q${sx - 66} ${sy - 118} ${sx - 78} ${sy - 146}" fill="none" stroke="#7a4a21" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M${sx + 32} ${sy - 96} Q${sx + 64} ${sy - 84} ${sx + 80} ${sy - 98}" fill="none" stroke="#7a4a21" stroke-width="6" stroke-linecap="round"/>`;
  // skaters + sled kid + lamps + pines
  s += `<ellipse cx="596" cy="632" rx="112" ry="34" fill="#bfe0f2"/>` +
    `<ellipse cx="596" cy="628" rx="100" ry="28" fill="#d8f0fc"/>`;
  s += person(566, 640, 0.94, { shirt: has(changed, 'skater-dress') ? '#8b5cf6' : '#e14b5a', dress: has(changed, 'skater-dress') ? '#8b5cf6' : '#e14b5a', hat: 'beanie', armUp: true });
  s += person(640, 644, 0.9, { shirt: '#3d6bd6', hat: 'beanie', skin: '#8a5a3b' });
  s += lampPost(250, 640, 0.98, true);
  s += lampPost(690, 556, 0.9, !has(changed, 'lamp-out'));
  s += pineTree(36, 580, 0.95, '#2a7d66', '#1d5c4a') + pineTree(700, 470, 0.8, '#2a7d66', '#1d5c4a');
  s += stringLights(120, 372, 640, 356, 44, 13, ['#ffd23e', '#ff8fa3', '#7df2cd', '#4db8e8'], 6);
  s += snowfall(221, 110);
  return s;
}

export const winterScene = {
  id: 'winter', name: 'Snowy Village Square', kicker: 'POSTCARD 5 · WINTERFELL LANE',
  render: renderWinter,
  diffs: [
    { id: 'missing-star', x: 392, y: 270, r: 44, label: 'the tree-top star vanished' },
    { id: 'dark-window', x: 622, y: 430, r: 40, label: 'a cottage window went dark' },
    { id: 'scarf-color', x: 150, y: 536, r: 44, label: "the snowman's scarf changed color" },
    { id: 'present-color', x: 478, y: 620, r: 42, label: 'a present changed color' },
    { id: 'missing-present', x: 392, y: 632, r: 40, label: 'a present disappeared' },
    { id: 'lamp-out', x: 690, y: 462, r: 40, label: 'the village lamp went out' },
    { id: 'missing-smoke', x: 178, y: 330, r: 46, label: 'the chimney smoke stopped' },
    { id: 'ornament-colors', x: 392, y: 470, r: 56, label: 'the tree ornaments changed palette' },
    { id: 'skater-dress', x: 566, y: 586, r: 42, label: "the skater's dress changed color" },
  ],
};

// ---------------------------------------------------------------- coral reef
function renderReef(changed, u) {
  let s = `<defs>${linearGradient(u + 'sea', [[0, '#3fb8d8'], [0.45, '#1d7fb8'], [1, '#0d4a7a']])}` +
    `${linearGradient(u + 'sand', [[0, '#f2dfae'], [1, '#d8b878']])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sea)"/>`;
  // god rays
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 150;
    s += `<path d="M${x} 0 L${x + 54} 0 L${x + 130} 680 L${x + 30} 680Z" fill="#ffffff" opacity="0.07"/>`;
  }
  s += `<path d="M0 44 Q60 22 120 44 T240 44 T360 44 T480 44 T600 44 T720 44 L720 0 L0 0Z" fill="#bfeefc" opacity="0.75"/>`;
  // distant reef silhouettes
  s += `<path d="M0 520 Q120 452 260 500 Q420 552 560 496 Q660 460 720 500 L720 680 L0 680Z" fill="#14608e" opacity="0.8"/>`;
  s += `<path d="M0 596 Q180 548 380 588 Q580 624 720 584 L720 680 L0 680Z" fill="url(#${u}sand)"/>`;
  // coral clusters
  const coral = (cx, baseY, s2, color, color2) => {
    let out = '';
    const branch = (x, y, len, ang, w, c) => {
      const x2 = x + Math.sin(ang) * len, y2 = y - Math.cos(ang) * len;
      out += `<path d="M${x} ${y} Q${(x + x2) / 2 + 6} ${(y + y2) / 2} ${x2} ${y2}" fill="none" ` +
        `stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>` +
        `<circle cx="${x2}" cy="${y2}" r="${w * 0.62}" fill="${c}"/>`;
      return [x2, y2];
    };
    const [ax, ay] = branch(cx, baseY, 66 * s2, -0.16, 15 * s2, color);
    branch(ax, ay, 44 * s2, -0.62, 11 * s2, color);
    branch(ax, ay, 48 * s2, 0.34, 11 * s2, color2);
    const [bx, by] = branch(cx + 30 * s2, baseY, 50 * s2, 0.4, 12 * s2, color2);
    branch(bx, by, 36 * s2, 0.85, 9 * s2, color2);
    branch(cx - 32 * s2, baseY, 42 * s2, -0.7, 10 * s2, color);
    return out;
  };
  s += coral(96, 640, 1.15, '#f0567e', '#ff8fa3');
  s += coral(636, 646, 1.05, has(changed, 'coral-color') ? '#2fbf9b' : '#f2792f', '#ffb26b');
  s += coral(240, 656, 0.8, '#c39bff', '#8b5cf6');
  // seaweed
  const weed = (cx, baseY, h, color) => {
    let out = '';
    for (let i = -1; i <= 1; i++) {
      out += `<path d="M${cx + i * 16} ${baseY} Q${cx + i * 16 - 20} ${baseY - h * 0.4} ${cx + i * 16 + 6} ${baseY - h * 0.72} ` +
        `Q${cx + i * 16 + 24} ${baseY - h * 0.9} ${cx + i * 16 + 2} ${baseY - h}" fill="none" ` +
        `stroke="${color}" stroke-width="10" stroke-linecap="round" opacity="0.9"/>`;
    }
    return out;
  };
  s += weed(180, 652, 150, '#1f9e7d') + weed(560, 656, 128, '#178a6b') + weed(700, 640, 104, '#1f9e7d');
  // anemone + starfish + shells
  const anemone = (cx, cy, color) => {
    let out = `<ellipse cx="${cx}" cy="${cy + 14}" rx="34" ry="17" fill="${color}"/>`;
    const r2 = seededRandom(cx);
    for (let i = 0; i < 15; i++) {
      const a = Math.PI + (i / 14) * Math.PI;
      const tx2 = cx + Math.cos(a) * between(r2, 22, 36), ty2 = cy + Math.sin(a) * between(r2, 26, 44);
      out += `<path d="M${cx} ${cy + 8} Q${(cx + tx2) / 2} ${(cy + ty2) / 2} ${tx2} ${ty2}" fill="none" ` +
        `stroke="${color}" stroke-width="6.5" stroke-linecap="round"/>` +
        `<circle cx="${tx2}" cy="${ty2}" r="4.6" fill="#ffffff" opacity="0.85"/>`;
    }
    return out;
  };
  s += anemone(330, 626, has(changed, 'anemone-color') ? '#ffd23e' : '#f0567e') + anemone(478, 640, '#8b5cf6');
  const starfish = (cx, cy, r, color) => {
    let pts = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const rr = i % 2 ? r * 0.46 : r;
      pts += `${i ? 'L' : 'M'}${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr} `;
    }
    return `<path d="${pts}Z" fill="${color}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.16}" fill="#ffffff" opacity="0.7"/>`;
  };
  s += starfish(150, 612, 27, '#f2a541');
  if (!has(changed, 'missing-starfish')) s += starfish(612, 606, 23, '#f0567e');
  // treasure chest center-bottom
  const cx2 = 404, cy2 = 648;
  s += glowCircle(cx2, cy2 - 66, 74, '#ffd98a', 0.4);
  s += `<rect x="${cx2 - 62}" y="${cy2 - 52}" width="124" height="52" rx="9" fill="#7a4a21"/>` +
    `<path d="M${cx2 - 62} ${cy2 - 52} A62 40 0 0 1 ${cx2 + 62} ${cy2 - 52}Z" fill="#8a5a3b"/>` +
    `<rect x="${cx2 - 62}" y="${cy2 - 58}" width="124" height="11" rx="5" fill="#5a3a21"/>` +
    `<rect x="${cx2 - 11}" y="${cy2 - 66}" width="22" height="34" rx="6" fill="#ffd23e"/>` +
    `<circle cx="${cx2}" cy="${cy2 - 50}" r="6" fill="#8a5a3b"/>`;
  const coinRand = seededRandom(231);
  for (let i = 0; i < 16; i++) {
    const gx = cx2 + between(coinRand, -86, 86), gy = cy2 + between(coinRand, -6, 16);
    s += `<circle cx="${gx}" cy="${gy}" r="${between(coinRand, 6, 10)}" fill="#ffd23e" stroke="#e8a83c" stroke-width="2.2"/>`;
  }
  if (!has(changed, 'missing-gem')) {
    s += `<path d="M${cx2 + 40} ${cy2 - 96} l15 17 l-15 21 l-15 -21Z" fill="#4de8c2"/>` +
      `<path d="M${cx2 + 25} ${cy2 - 79} h30 M${cx2 + 40} ${cy2 - 96} l0 38" stroke="#ffffff" stroke-width="2.2" opacity="0.75"/>` +
      sparkle(cx2 + 58, cy2 - 104, 10, '#ffffff');
  }
  // turtle
  const tux = 520, tuy = 240;
  s += `<ellipse cx="${tux - 66}" cy="${tuy + 26}" rx="30" ry="13" fill="#2e9e6b" transform="rotate(28 ${tux - 66} ${tuy + 26})"/>` +
    `<ellipse cx="${tux + 58}" cy="${tuy + 34}" rx="30" ry="13" fill="#2e9e6b" transform="rotate(-24 ${tux + 58} ${tuy + 34})"/>` +
    `<ellipse cx="${tux}" cy="${tuy}" rx="82" ry="52" fill="#1f7a52"/>` +
    `<ellipse cx="${tux}" cy="${tuy - 6}" rx="66" ry="42" fill="#2e9e6b"/>` +
    `<path d="M${tux - 40} ${tuy - 34} h80 M${tux - 58} ${tuy - 6} h116 M${tux - 20} ${tuy - 46} v72 M${tux + 24} ${tuy - 46} v72" ` +
    `stroke="#17603f" stroke-width="4.4" fill="none" opacity="0.75"/>` +
    `<circle cx="${tux + 96}" cy="${tuy - 12}" r="21" fill="#35b57e"/>` +
    `<circle cx="${tux + 103}" cy="${tuy - 17}" r="3.6" fill="#123c2e"/>` +
    `<path d="M${tux + 104} ${tuy - 4} Q${tux + 110} ${tuy} ${tux + 104} ${tuy + 4}" fill="none" stroke="#123c2e" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="${tux + 92}" cy="${tuy - 2}" r="5" fill="#ff9d9d" opacity="0.7"/>`;
  // fish school + clownfish + seahorse + jellyfish
  s += fish(150, 190, 1.05, '#f2792f') + fish(238, 146, 0.8, '#ffd23e') +
    fish(120, 286, 0.72, '#4db8e8') + fish(640, 140, 0.86, '#f0567e', true) +
    fish(300, 330, 0.62, has(changed, 'fish-color') ? '#8b5cf6' : '#2fbf9b');
  if (!has(changed, 'missing-fish')) s += fish(430, 130, 0.7, '#ff8fa3');
  const jelly = (cx, cy, s2, color) =>
    glowCircle(cx, cy, 44 * s2, color, 0.28) +
    `<path d="M${cx - 34 * s2} ${cy} A${34 * s2} ${30 * s2} 0 0 1 ${cx + 34 * s2} ${cy} ` +
    `Q${cx + 17 * s2} ${cy + 12 * s2} ${cx} ${cy} Q${cx - 17 * s2} ${cy + 12 * s2} ${cx - 34 * s2} ${cy}Z" fill="${color}" opacity="0.85"/>` +
    [-22, -8, 8, 22].map((dx) =>
      `<path d="M${cx + dx * s2} ${cy + 6 * s2} q${-8 * s2} ${26 * s2} 0 ${52 * s2} q${8 * s2} ${24 * s2} 0 ${44 * s2}" ` +
      `fill="none" stroke="${color}" stroke-width="${4.4 * s2}" stroke-linecap="round" opacity="0.8"/>`).join('');
  if (!has(changed, 'missing-jelly')) s += jelly(96, 410, 0.92, '#c39bff');
  s += jelly(656, 380, 0.74, has(changed, 'jelly-color') ? '#ffd23e' : '#ff8fa3');
  // seahorse
  const shx = 262, shy = 470;
  s += `<path d="M${shx} ${shy - 58} q26 -6 30 14 q3 16 -12 24 q22 10 16 34 q-6 26 -34 24 q-24 -2 -22 -24 q2 -18 20 -18" ` +
    `fill="none" stroke="${has(changed, 'seahorse-color') ? '#f0567e' : '#f2a541'}" stroke-width="17" stroke-linecap="round"/>` +
    `<path d="M${shx + 26} ${shy - 52} l26 6 l-24 10Z" fill="#f2a541"/>` +
    `<circle cx="${shx + 14}" cy="${shy - 50}" r="3.6" fill="#5a3a21"/>` +
    `<path d="M${shx - 12} ${shy - 30} q-26 4 -30 -16 q20 -10 32 2Z" fill="#ffb26b"/>`;
  s += bubbles(241, 34);
  return s;
}

export const reefScene = {
  id: 'reef', name: 'Coral Reef Cove', kicker: 'POSTCARD 6 · THE SHALLOWS',
  render: renderReef,
  diffs: [
    { id: 'coral-color', x: 636, y: 580, r: 52, label: 'the orange coral turned green' },
    { id: 'missing-starfish', x: 612, y: 606, r: 40, label: 'a starfish crawled away' },
    { id: 'missing-gem', x: 444, y: 566, r: 42, label: 'the emerald vanished from the chest' },
    { id: 'fish-color', x: 300, y: 330, r: 44, label: 'a fish changed color' },
    { id: 'missing-fish', x: 430, y: 130, r: 44, label: 'a fish swam away' },
    { id: 'jelly-color', x: 656, y: 392, r: 48, label: 'a jellyfish changed color' },
    { id: 'anemone-color', x: 330, y: 612, r: 46, label: 'an anemone turned gold' },
    { id: 'missing-jelly', x: 96, y: 424, r: 48, label: 'a jellyfish drifted away' },
    { id: 'seahorse-color', x: 276, y: 462, r: 46, label: 'the seahorse turned pink' },
  ],
};

// ---------------------------------------------------------------- desert oasis
function renderDesert(changed, u) {
  let s = `<defs>${linearGradient(u + 'sky', [[0, '#f7b267'], [0.5, '#fcd9a0'], [1, '#fff3cf']])}` +
    `${linearGradient(u + 'dune', [[0, '#f2c078'], [1, '#e09a4e']])}` +
    `${linearGradient(u + 'pond', [[0, '#7ad8e8'], [1, '#2e9ec9']])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sky)"/>`;
  s += sunWithRays(612, 108, has(changed, 'sun-size') ? 30 : 46, '#fff3cf', '#ffb84d');
  s += cloud(170, 92, 0.9, '#ffffff', 0.9) + cloud(420, 64, 0.7, '#ffffff', 0.85);
  if (!has(changed, 'missing-birds')) s += birdFlock(251, 300, 150, 5, '#8a5a3b', 100);
  // dunes layers
  s += `<path d="M0 400 Q200 316 420 378 Q600 428 720 372 L720 680 L0 680Z" fill="#f6cf92"/>`;
  s += `<path d="M0 486 Q240 414 480 470 Q630 504 720 472 L720 680 L0 680Z" fill="url(#${u}dune)"/>`;
  s += `<path d="M60 452 Q220 404 380 440" fill="none" stroke="#e8b06e" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M420 520 Q560 486 680 516" fill="none" stroke="#d88f42" stroke-width="5" stroke-linecap="round"/>`;
  // oasis pond
  s += `<ellipse cx="330" cy="606" rx="212" ry="56" fill="#c98a4b"/>` +
    `<ellipse cx="330" cy="600" rx="198" ry="50" fill="url(#${u}pond)"/>` +
    `<ellipse cx="262" cy="588" rx="66" ry="13" fill="#ffffff" opacity="0.5"/>` +
    `<path d="M196 612 q18 -9 36 0 q18 9 36 0 M392 624 q18 -9 36 0 q18 9 36 0" fill="none" ` +
    `stroke="rgba(255,255,255,.8)" stroke-width="3.4" stroke-linecap="round"/>`;
  // palm trees
  const palm = (cx, baseY, s2, lean) => {
    const topX = cx + lean * 44 * s2, topY = baseY - 196 * s2;
    let out = `<path d="M${cx} ${baseY} Q${cx + lean * 10 * s2} ${baseY - 110 * s2} ${topX} ${topY}" fill="none" ` +
      `stroke="#9c6642" stroke-width="${17 * s2}" stroke-linecap="round"/>`;
    for (let i = 0; i < 5; i++) {
      const t = 0.16 + i * 0.19;
      const rx = cx + lean * 44 * s2 * t * t, ry = baseY - 196 * s2 * t;
      out += `<path d="M${rx - 10 * s2} ${ry} Q${rx} ${ry + 7 * s2} ${rx + 10 * s2} ${ry}" fill="none" ` +
        `stroke="#7a4a21" stroke-width="${3.4 * s2}"/>`;
    }
    const frond = (ang, len, color) => {
      const ex = topX + Math.cos(ang) * len * s2, ey = topY + Math.sin(ang) * len * 0.62 * s2 + 30 * s2;
      return `<path d="M${topX} ${topY} Q${topX + Math.cos(ang) * len * 0.55 * s2} ${topY + Math.sin(ang) * len * 0.5 * s2 - 26 * s2} ${ex} ${ey}" ` +
        `fill="none" stroke="${color}" stroke-width="${10 * s2}" stroke-linecap="round"/>`;
    };
    out += frond(-2.85, 104, '#1f9e6b') + frond(-2.2, 116, '#27b57e') + frond(-1.55, 104, '#1f9e6b') +
      frond(-0.9, 116, '#27b57e') + frond(-0.28, 100, '#1f9e6b');
    out += `<circle cx="${topX - 11 * s2}" cy="${topY + 13 * s2}" r="${10 * s2}" fill="#8a5a3b"/>` +
      `<circle cx="${topX + 12 * s2}" cy="${topY + 15 * s2}" r="${10 * s2}" fill="#7a4a21"/>`;
    return out;
  };
  s += palm(128, 586, 1.12, 1);
  s += palm(540, 578, 1.02, -1);
  s += palm(648, 596, 0.78, -1);
  // caravan tent + rug + pots
  const tentX = 196, tentY = 520;
  s += `<path d="M${tentX - 108} ${tentY} L${tentX} ${tentY - 118} L${tentX + 108} ${tentY}Z" fill="#fff1dc"/>` +
    `<path d="M${tentX - 108} ${tentY} L${tentX} ${tentY - 118} L${tentX - 40} ${tentY}Z" fill="#f2dfc2"/>` +
    `<path d="M${tentX - 34} ${tentY} L${tentX} ${tentY - 76} L${tentX + 34} ${tentY}Z" fill="#5a3a4a"/>` +
    `<path d="M${tentX - 108} ${tentY} L${tentX} ${tentY - 118} L${tentX + 108} ${tentY}" fill="none" stroke="#c94f5e" stroke-width="7"/>` +
    `<line x1="${tentX}" y1="${tentY - 118}" x2="${tentX}" y2="${tentY - 146}" stroke="#8a5a3b" stroke-width="4"/>` +
    `<path d="M${tentX} ${tentY - 146} l36 9 l-36 11Z" fill="${has(changed, 'tent-flag') ? '#2fbf9b' : '#e14b5a'}"/>`;
  s += bunting(tentX - 104, tentY - 26, tentX + 104, tentY - 26, 26, 9,
    ['#e14b5a', '#f2a541', '#2fbf9b', '#8b5cf6']);
  s += `<path d="M96 640 L300 640 L322 668 L74 668Z" fill="${has(changed, 'rug-color') ? '#2e8b9e' : '#c94f5e'}"/>` +
    `<path d="M116 648 L282 648 L292 660 L106 660Z" fill="#f2a541"/>` +
    `<path d="M150 640 l18 14 l18 -14 l18 14 l18 -14 l18 14" fill="none" stroke="#fff1dc" stroke-width="4"/>`;
  const pot = (cx, baseY, s2, color) =>
    `<path d="M${cx - 17 * s2} ${baseY} Q${cx - 24 * s2} ${baseY - 30 * s2} ${cx - 9 * s2} ${baseY - 42 * s2} ` +
    `L${cx - 9 * s2} ${baseY - 52 * s2} L${cx + 9 * s2} ${baseY - 52 * s2} L${cx + 9 * s2} ${baseY - 42 * s2} ` +
    `Q${cx + 24 * s2} ${baseY - 30 * s2} ${cx + 17 * s2} ${baseY}Z" fill="${color}"/>` +
    `<path d="M${cx - 19 * s2} ${baseY - 24 * s2} Q${cx} ${baseY - 16 * s2} ${cx + 19 * s2} ${baseY - 24 * s2}" fill="none" ` +
    `stroke="rgba(255,255,255,.7)" stroke-width="${3.4 * s2}"/>`;
  s += pot(330, 566, 1.0, '#2e8b9e') + pot(366, 572, 0.8, '#c94f5e');
  if (!has(changed, 'missing-pot')) s += pot(298, 574, 0.72, '#f2a541');
  // camels
  const camel = (cx, baseY, s2, blanket) =>
    `<rect x="${cx - 58 * s2}" y="${baseY - 66 * s2}" width="${13 * s2}" height="${66 * s2}" rx="${6 * s2}" fill="#c98a4b"/>` +
    `<rect x="${cx + 44 * s2}" y="${baseY - 66 * s2}" width="${13 * s2}" height="${66 * s2}" rx="${6 * s2}" fill="#c98a4b"/>` +
    `<ellipse cx="${cx}" cy="${baseY - 92 * s2}" rx="${72 * s2}" ry="${40 * s2}" fill="#d8a05e"/>` +
    `<ellipse cx="${cx - 26 * s2}" cy="${baseY - 126 * s2}" rx="${27 * s2}" ry="${23 * s2}" fill="#d8a05e"/>` +
    `<ellipse cx="${cx + 26 * s2}" cy="${baseY - 126 * s2}" rx="${27 * s2}" ry="${23 * s2}" fill="#d8a05e"/>` +
    `<rect x="${cx - 40 * s2}" y="${baseY - 128 * s2}" width="${80 * s2}" height="${34 * s2}" rx="${10 * s2}" fill="${blanket}"/>` +
    `<path d="M${cx - 40 * s2} ${baseY - 108 * s2} h${80 * s2}" stroke="#fff1dc" stroke-width="${5 * s2}"/>` +
    `<path d="M${cx + 62 * s2} ${baseY - 108 * s2} Q${cx + 92 * s2} ${baseY - 150 * s2} ${cx + 88 * s2} ${baseY - 186 * s2}" fill="none" ` +
    `stroke="#d8a05e" stroke-width="${25 * s2}" stroke-linecap="round"/>` +
    `<ellipse cx="${cx + 100 * s2}" cy="${baseY - 192 * s2}" rx="${27 * s2}" ry="${17 * s2}" fill="#d8a05e"/>` +
    `<circle cx="${cx + 96 * s2}" cy="${baseY - 198 * s2}" r="${3.6 * s2}" fill="#4a2c17"/>` +
    `<path d="M${cx + 112 * s2} ${baseY - 184 * s2} Q${cx + 120 * s2} ${baseY - 178 * s2} ${cx + 112 * s2} ${baseY - 172 * s2}" fill="none" ` +
    `stroke="#8a5a3b" stroke-width="${3 * s2}" stroke-linecap="round"/>` +
    `<path d="M${cx - 70 * s2} ${baseY - 104 * s2} Q${cx - 88 * s2} ${baseY - 66 * s2} ${cx - 80 * s2} ${baseY - 40 * s2}" fill="none" ` +
    `stroke="#c98a4b" stroke-width="${8 * s2}" stroke-linecap="round"/>`;
  s += camel(540, 512, 0.92, has(changed, 'blanket-color') ? '#2fbf9b' : '#c94f5e');
  s += camel(392, 452, 0.58, has(changed, 'small-blanket') ? '#f2a541' : '#3d6bd6');
  // people + cactus + rocks
  s += person(452, 660, 1.0, { shirt: '#ffffff', pants: '#8a5a3b', skin: '#8a5a3b', hair: '#14100c', armUp: true });
  s += person(140, 666, 0.96, { shirt: '#f2a541', dress: '#f2a541', hair: '#2b2118', skin: '#c98a5e' });
  const cactus = (cx, baseY, s2) =>
    `<rect x="${cx - 13 * s2}" y="${baseY - 96 * s2}" width="${26 * s2}" height="${96 * s2}" rx="${13 * s2}" fill="#1f9e6b"/>` +
    `<path d="M${cx - 13 * s2} ${baseY - 62 * s2} h${-20 * s2} v${-30 * s2}" fill="none" stroke="#1f9e6b" stroke-width="${17 * s2}" stroke-linecap="round"/>` +
    `<path d="M${cx + 13 * s2} ${baseY - 48 * s2} h${20 * s2} v${-36 * s2}" fill="none" stroke="#27b57e" stroke-width="${17 * s2}" stroke-linecap="round"/>` +
    `<circle cx="${cx}" cy="${baseY - 102 * s2}" r="${9 * s2}" fill="#f0567e"/>`;
  s += cactus(680, 648, 0.95);
  if (!has(changed, 'missing-cactus')) s += cactus(52, 620, 0.7);
  if (!has(changed, 'missing-dates')) s += `<circle cx="196" cy="398" r="11" fill="#e87a3c"/><circle cx="214" cy="406" r="11" fill="#f2792f"/><circle cx="205" cy="416" r="11" fill="#e87a3c"/>`;
  s += grassTufts(261, 240, 640, 300, 16, '#3da86e');
  s += flowerPatch(271, 560, 634, 130, 10, ['#f0567e', '#ffd23e', '#ffffff']);
  return s;
}

export const desertScene = {
  id: 'desert', name: 'Desert Oasis Caravan', kicker: 'POSTCARD 7 · THE GOLDEN DUNES',
  render: renderDesert,
  diffs: [
    { id: 'sun-size', x: 612, y: 108, r: 54, label: 'the desert sun shrank' },
    { id: 'tent-flag', x: 214, y: 384, r: 38, label: 'the tent flag changed color' },
    { id: 'missing-pot', x: 298, y: 548, r: 38, label: 'a clay pot vanished' },
    { id: 'blanket-color', x: 540, y: 404, r: 50, label: "the camel's blanket changed color" },
    { id: 'missing-cactus', x: 52, y: 566, r: 44, label: 'a cactus disappeared' },
    { id: 'rug-color', x: 198, y: 652, r: 48, label: 'the rug changed color' },
    { id: 'small-blanket', x: 392, y: 384, r: 44, label: "the young camel's blanket changed" },
    { id: 'missing-birds', x: 300, y: 150, r: 52, label: 'the desert birds flew off' },
    { id: 'missing-dates', x: 205, y: 407, r: 40, label: 'the date cluster vanished' },
  ],
};

// ---------------------------------------------------------------- aurora observatory
function renderAurora(changed, u) {
  let s = `<defs>${linearGradient(u + 'sky', [[0, '#0a1230'], [0.6, '#16265c'], [1, '#2a3a72']])}` +
    `${linearGradient(u + 'snow', [[0, '#eef4ff'], [1, '#c9d8f2']])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sky)"/>`;
  s += starField(281, 150, 420);
  s += crescentMoon(648, 84, has(changed, 'moon-size') ? 21 : 32);
  // aurora ribbons
  const ribbon = (yBase, amp, color, opacity, seed) => {
    const r2 = seededRandom(seed);
    let top = `M-20 ${yBase}`;
    for (let x = 0; x <= 740; x += 74) top += ` Q${x + 37} ${yBase - amp + between(r2, -14, 14)} ${x + 74} ${yBase + between(r2, -10, 10)}`;
    let bottom = '';
    for (let x = 740; x >= -20; x -= 74) bottom += ` Q${x - 37} ${yBase + 66 + between(r2, -12, 12)} ${x - 74} ${yBase + 58}`;
    return `<path d="${top}${bottom}Z" fill="${color}" opacity="${opacity}"/>`;
  };
  s += ribbon(120, 52, '#2fe0b0', 0.34, 291);
  s += ribbon(168, 44, '#4de8c2', 0.26, 292);
  s += ribbon(92, 40, has(changed, 'aurora-color') ? '#f0567e' : '#8b5cf6', 0.22, 293);
  // mountains
  s += `<path d="M0 470 L130 300 L240 430 L360 272 L480 440 L590 330 L720 460 L720 680 L0 680Z" fill="#2a3a63"/>`;
  const snowCap = (cx, cy, w) =>
    `<path d="M${cx - w} ${cy + w * 0.9} L${cx} ${cy} L${cx + w} ${cy + w * 0.9} ` +
    `Q${cx + w * 0.5} ${cy + w * 0.62} ${cx + w * 0.24} ${cy + w * 0.86} Q${cx} ${cy + w * 0.58} ` +
    `${cx - w * 0.26} ${cy + w * 0.88} Q${cx - w * 0.55} ${cy + w * 0.6} ${cx - w} ${cy + w * 0.9}Z" fill="#ffffff"/>`;
  s += snowCap(130, 300, 44) + snowCap(360, 272, 50) + snowCap(590, 330, 40);
  s += `<path d="M0 540 Q200 486 420 528 Q600 560 720 530 L720 680 L0 680Z" fill="url(#${u}snow)"/>`;
  // observatory dome + telescope
  const ox = 196, oy = 566;
  s += `<rect x="${ox - 96}" y="${oy - 92}" width="192" height="92" rx="10" fill="#8fa3c4"/>` +
    `<rect x="${ox - 96}" y="${oy - 92}" width="192" height="20" fill="#7488ad"/>` +
    `<path d="M${ox - 104} ${oy - 92} A104 96 0 0 1 ${ox + 104} ${oy - 92}Z" fill="#e8eefc"/>` +
    `<path d="M${ox - 104} ${oy - 92} A104 96 0 0 1 ${ox + 104} ${oy - 92}" fill="none" stroke="#b9c8e2" stroke-width="5"/>`;
  const slitOpen = !has(changed, 'dome-slit');
  if (slitOpen) {
    s += `<path d="M${ox + 6} ${oy - 186} L${ox + 52} ${oy - 92} L${ox + 6} ${oy - 92}Z" fill="#16265c"/>` +
      `<g transform="rotate(-38 ${ox + 30} ${oy - 120})">` +
      `<rect x="${ox + 16}" y="${oy - 196}" width="30" height="104" rx="13" fill="#f2a541"/>` +
      `<rect x="${ox + 12}" y="${oy - 204}" width="38" height="20" rx="8" fill="#33415e"/>` +
      `<circle cx="${ox + 31}" cy="${oy - 196}" r="9" fill="#bfeefc"/></g>`;
  }
  const winLit = (wx, wy) => `<rect x="${wx}" y="${wy}" width="26" height="32" rx="5" fill="#ffd98a"/>` +
    glowCircle(wx + 13, wy + 16, 26, '#ffcf6e', 0.22);
  s += winLit(ox - 72, oy - 62) + winLit(ox + 46, oy - 62);
  s += `<path d="M${ox - 16} ${oy} L${ox - 16} ${oy - 52} Q${ox} ${oy - 64} ${ox + 16} ${oy - 52} L${ox + 16} ${oy}Z" fill="#33415e"/>`;
  // cabin right
  s += cottage(516, 592, 138, 112, '#a97c50', '#5a3a4a', { smoke: true, door: '#3c2a1a', secondWindow: !has(changed, 'dark-window') });
  s += `<path d="M500 482 L585 414 L670 482 L656 494 L585 440 L514 494Z" fill="#ffffff"/>`;
  // pines + fox + sled + people
  s += pineTree(52, 620, 1.05, '#1d5c4a', '#14453a') + pineTree(452, 606, 0.92, '#1d5c4a', '#14453a') +
    pineTree(688, 626, 1.0, '#1d5c4a', '#14453a');
  if (!has(changed, 'missing-fox')) {
    const fx2 = 396, fy2 = 640;
    s += `<path d="M${fx2 - 44} ${fy2 - 16} Q${fx2 - 84} ${fy2 - 30} ${fx2 - 78} ${fy2 - 62} Q${fx2 - 52} ${fy2 - 52} ${fx2 - 40} ${fy2 - 34}Z" fill="#e87a3c"/>` +
      `<path d="M${fx2 - 78} ${fy2 - 62} Q${fx2 - 66} ${fy2 - 50} ${fx2 - 58} ${fy2 - 40} Q${fx2 - 74} ${fy2 - 44} ${fx2 - 78} ${fy2 - 62}Z" fill="#ffffff"/>` +
      `<ellipse cx="${fx2}" cy="${fy2 - 26}" rx="46" ry="27" fill="#f28a4b"/>` +
      `<rect x="${fx2 - 36}" y="${fy2 - 22}" width="12" height="24" rx="6" fill="#d86e33"/>` +
      `<rect x="${fx2 + 24}" y="${fy2 - 22}" width="12" height="24" rx="6" fill="#d86e33"/>` +
      `<circle cx="${fx2 + 52}" cy="${fy2 - 48}" r="23" fill="#f28a4b"/>` +
      `<path d="M${fx2 + 38} ${fy2 - 64} l-4 -20 l17 11 M${fx2 + 64} ${fy2 - 64} l5 -20 l-17 11" fill="#e87a3c"/>` +
      `<path d="M${fx2 + 62} ${fy2 - 40} l26 8 l-26 10Z" fill="#fff1dc"/>` +
      `<circle cx="${fx2 + 58}" cy="${fy2 - 52}" r="3.4" fill="#2b2118"/>` +
      `<circle cx="${fx2 + 86}" cy="${fy2 - 32}" r="4.4" fill="#2b2118"/>`;
  }
  s += person(322, 652, 0.98, { shirt: '#e14b5a', hat: 'beanie', armUp: true });
  s += person(486, 656, 0.94, { shirt: has(changed, 'coat-color') ? '#f2a541' : '#3d6bd6', hat: 'beanie', skin: '#8a5a3b' });
  // sled with lantern
  s += `<path d="M120 656 L216 656 Q240 656 244 636" fill="none" stroke="${has(changed, 'sled-color') ? '#2e8b9e' : '#c94f5e'}" stroke-width="8" stroke-linecap="round"/>` +
    `<rect x="132" y="632" width="84" height="13" rx="6" fill="#a97c50"/>` +
    `<rect x="140" y="644" width="9" height="13" fill="#8a5a3b"/><rect x="196" y="644" width="9" height="13" fill="#8a5a3b"/>`;
  s += lantern(172, 606, 19, has(changed, 'sled-lantern') ? '#4db8e8' : '#ffd23e');
  s += stringLights(300, 470, 520, 452, 36, 9, ['#ffd23e', '#ff8fa3', '#7df2cd'], 5.5);
  s += snowfall(301, 80);
  return s;
}

export const auroraScene = {
  id: 'aurora', name: 'Aurora Observatory', kicker: 'POSTCARD 8 · THE NORTH LIGHTS',
  render: renderAurora,
  diffs: [
    { id: 'aurora-color', x: 360, y: 118, r: 60, label: 'an aurora ribbon turned pink' },
    { id: 'dome-slit', x: 228, y: 442, r: 54, label: 'the observatory dome closed' },
    { id: 'missing-fox', x: 396, y: 612, r: 52, label: 'the fox trotted away' },
    { id: 'sled-lantern', x: 172, y: 606, r: 42, label: 'the sled lantern changed color' },
    { id: 'moon-size', x: 648, y: 84, r: 46, label: 'the moon shrank' },
    { id: 'dark-window', x: 625, y: 516, r: 40, label: 'a cabin window went dark' },
    { id: 'sled-color', x: 180, y: 648, r: 44, label: 'the sled changed color' },
    { id: 'coat-color', x: 486, y: 602, r: 42, label: "a coat changed color" },
  ],
};
