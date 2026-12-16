// scenes-a.js — illustrated postcards 1-4. Each scene renders in a 720x680
// space; `changed` holds the difference ids toggled for the twin panel, and
// `u` prefixes gradient ids so both panels can coexist in one document.
import {
  linearGradient, radialGradient, glowCircle, starField, sparkle, cloud,
  sunWithRays, crescentMoon, birdFlock, bokeh, lantern, stringLights, bunting,
  roundTree, pineTree, flowerPatch, grassTufts, fireflies, waveRows,
  cottage, smokePuffs, fenceRun, crateStack, barrel, lampPost, person, cat,
  butterfly, seededRandom, between, pick,
} from './art-helpers.js';

const has = (changed, id) => changed.has(id);

// ---------------------------------------------------------------- harbor
function renderHarbor(changed, u) {
  const stripe = has(changed, 'lighthouse-stripe') ? '#0d8ea3' : '#e14b5a';
  const sail = has(changed, 'sail-color') ? '#8b5cf6' : '#fff3cf';
  const sunR = has(changed, 'sun-size') ? 30 : 44;
  const shirt = has(changed, 'fisher-shirt') ? '#e14b5a' : '#2f7fd0';
  let s = `<defs>${linearGradient(u + 'sky', [[0, '#3b2a6e'], [0.34, '#8a4a8f'], [0.58, '#e8707a'], [0.78, '#ffb26b'], [1, '#ffd98a']])}` +
    `${linearGradient(u + 'sea', [[0, '#f7a56b'], [0.25, '#2e8b9e'], [1, '#14606e']])}` +
    `${radialGradient(u + 'sunglow', [[0, '#fff3cf', 0.95], [0.45, '#ffd98a', 0.55], [1, '#ffb26b', 0]])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sky)"/>`;
  s += starField(11, 46, 190);
  s += `<circle cx="592" cy="176" r="150" fill="url(#${u}sunglow)"/>`;
  s += sunWithRays(592, 176, sunR);
  s += cloud(150, 104, 1.05, '#ffd9c9', 0.95) + cloud(402, 76, 0.8, '#ffe4d6', 0.9) +
    cloud(668, 300, 0.62, '#ffc9b8', 0.85) + cloud(84, 212, 0.66, '#f7c8d8', 0.8);
  s += birdFlock(21, 330, 150, 6, '#3a2a5e', 130);
  if (has(changed, 'extra-bird')) {
    s += `<path d="M458 118 Q466 106 474 118 Q482 106 490 118" fill="none" stroke="#3a2a5e" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  // distant headlands + sea
  s += `<path d="M0 392 Q120 336 262 378 Q400 416 540 372 Q650 340 720 376 L720 440 L0 440Z" fill="#5a3a72" opacity="0.75"/>`;
  s += `<rect y="404" width="720" height="176" fill="url(#${u}sea)"/>`;
  s += `<path d="M540 404 L644 404 L612 580 L566 580Z" fill="#ffd98a" opacity="0.30"/>`;
  s += waveRows(31, 438, 5, 'rgba(255,235,200,.55)');
  // shore houses
  s += cottage(238, 452, 118, 104, '#fff1dc', '#c94f5e', { smoke: true });
  s += cottage(368, 458, 128, 112, '#ffe7c4', '#1f7a6e',
    { secondWindow: !has(changed, 'dark-window'), door: '#5a3a72' });
  s += cottage(508, 450, 104, 96, '#ffeef2', '#e07a3c', {});
  s += roundTree(226, 462, 0.72, '#2e8b6e', '#1f6e52');
  s += roundTree(634, 466, 0.8, '#359e74', '#227354');
  // lighthouse on rocks
  s += `<path d="M18 580 L58 486 L150 470 L196 580Z" fill="#4a3a63"/>` +
    `<path d="M58 486 L150 470 L172 530 L84 544Z" fill="#5d4a7a"/>` +
    `<path d="M84 544 L172 530 L196 580 L40 580Z" fill="#3c2f55"/>`;
  s += `<path d="M76 486 L86 300 L130 300 L140 486Z" fill="#fff6e8"/>` +
    `<path d="M82 418 L134 418 L137 456 L79 456Z" fill="${stripe}"/>` +
    `<path d="M86 330 L130 330 L132 366 L84 366Z" fill="${stripe}"/>` +
    `<rect x="80" y="282" width="56" height="20" rx="5" fill="#33415e"/>` +
    glowCircle(108, 262, 40, '#ffe97a', 0.5) +
    `<rect x="90" y="244" width="36" height="38" rx="6" fill="#ffe97a"/>` +
    `<path d="M84 246 L108 216 L132 246Z" fill="#c94f5e"/>` +
    `<rect x="99" y="382" width="18" height="24" rx="8" fill="#33415e"/>` +
    `<path d="M96 486 L96 452 Q108 440 120 452 L120 486Z" fill="#5a3a72"/>`;
  // boats
  const boat = (cx, cy, sailColor, hull, flagColor) =>
    `<line x1="${cx}" y1="${cy - 96}" x2="${cx}" y2="${cy}" stroke="#6b3f1d" stroke-width="5"/>` +
    `<path d="M${cx + 5} ${cy - 92} L${cx + 5} ${cy - 12} L${cx + 52} ${cy - 12}Z" fill="${sailColor}"/>` +
    `<path d="M${cx - 5} ${cy - 80} L${cx - 5} ${cy - 12} L${cx - 40} ${cy - 12}Z" fill="#ffffff" opacity="0.92"/>` +
    `<path d="M${cx} ${cy - 96} l30 8 l-30 9Z" fill="${flagColor}"/>` +
    `<path d="M${cx - 58} ${cy} L${cx + 62} ${cy} L${cx + 44} ${cy + 26} L${cx - 40} ${cy + 26}Z" fill="${hull}"/>` +
    `<rect x="${cx - 58}" y="${cy - 7}" width="120" height="9" rx="4" fill="#7a4a21"/>`;
  s += boat(300, 500, sail, '#b84a5e', '#ffd23e');
  s += boat(486, 516, '#ffe7c4', '#2e7a8b', '#f0567e');
  s += `<ellipse cx="300" cy="534" rx="66" ry="8" fill="#0d4a56" opacity="0.5"/>` +
    `<ellipse cx="486" cy="550" rx="62" ry="8" fill="#0d4a56" opacity="0.5"/>`;
  // bunting between lighthouse and houses
  s += bunting(140, 330, 252, 386, 34, 9,
    has(changed, 'bunting-colors')
      ? ['#2fbf9b', '#ffd23e', '#f0567e', '#4db8e8']
      : ['#f0567e', '#ffd23e', '#2fbf9b', '#ff9d5c']);
  // dock foreground
  s += `<rect y="578" width="720" height="102" fill="#8a5a3b"/>`;
  for (let x = 0; x < 720; x += 60) {
    s += `<line x1="${x}" y1="578" x2="${x - 14}" y2="680" stroke="#6f4527" stroke-width="4"/>`;
  }
  s += `<rect y="578" width="720" height="10" fill="#a06a42"/>` +
    `<rect y="640" width="720" height="7" fill="#75502f" opacity="0.8"/>`;
  s += stringLights(150, 470, 560, 452, 40, 13, ['#ffd23e', '#ff9d5c', '#ff8fa3', '#7df2cd']);
  s += crateStack(104, 664, 1.05);
  if (!has(changed, 'missing-crate')) s += crateStack(196, 664, 0.8);
  s += barrel(648, 666, 1.05);
  s += lampPost(668, 664, 1.02, !has(changed, 'lamp-out'));
  s += person(330, 666, 1.06, { shirt, hat: 'straw', pants: '#3d4a6b' });
  s += `<path d="M352 606 Q404 566 448 592" fill="none" stroke="#33415e" stroke-width="3.4" stroke-linecap="round"/>` +
    `<line x1="448" y1="592" x2="448" y2="640" stroke="rgba(255,255,255,.75)" stroke-width="1.8"/>` +
    `<circle cx="448" cy="644" r="4" fill="#ffd23e"/>`;
  s += person(478, 666, 1.02, { shirt: '#f0567e', dress: '#f0567e', hair: '#2b2118', armUp: true, skin: '#c98a5e' });
  if (!has(changed, 'missing-cat')) s += cat(566, 668, 0.95, '#4a3a63');
  s += flowerPatch(41, 16, 650, 130, 12, ['#ff8fa3', '#ffd23e', '#ffffff', '#c39bff']);
  s += bokeh(51, 14, ['#ffb26b', '#ff8fa3', '#ffd98a'], 420);
  return s;
}

export const harborScene = {
  id: 'harbor', name: 'Lantern Harbor at Dusk', kicker: 'POSTCARD 1 · THE LITTLE PORT',
  render: renderHarbor,
  diffs: [
    { id: 'lighthouse-stripe', x: 108, y: 348, r: 44, label: 'the lighthouse stripes changed color' },
    { id: 'extra-bird', x: 474, y: 114, r: 34, label: 'an extra bird joined the flock' },
    { id: 'sun-size', x: 592, y: 176, r: 52, label: 'the sun shrank' },
    { id: 'sail-color', x: 322, y: 452, r: 46, label: 'the big sail turned purple' },
    { id: 'dark-window', x: 451, y: 390, r: 38, label: 'a cottage window went dark' },
    { id: 'bunting-colors', x: 196, y: 382, r: 46, label: 'the bunting flags shuffled colors' },
    { id: 'missing-crate', x: 196, y: 622, r: 44, label: 'a crate stack vanished' },
    { id: 'fisher-shirt', x: 330, y: 600, r: 42, label: "the fisher's shirt changed color" },
    { id: 'missing-cat', x: 566, y: 624, r: 40, label: 'the dock cat wandered off' },
    { id: 'lamp-out', x: 668, y: 556, r: 42, label: 'the dock lamp went out' },
  ],
};

// ---------------------------------------------------------------- forest camp
function renderForest(changed, u) {
  let s = `<defs>${linearGradient(u + 'sky', [[0, '#0d1b3e'], [0.55, '#1d3560'], [1, '#2e5a6e']])}` +
    `${linearGradient(u + 'ground', [[0, '#1f5a46'], [1, '#123c2e']])}` +
    `${radialGradient(u + 'fire', [[0, '#fff3cf', 0.95], [0.4, '#ffb26b', 0.6], [1, '#ff7a3c', 0]])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sky)"/>`;
  s += starField(61, 130, 360);
  s += crescentMoon(616, 96, 38);
  s += cloud(150, 84, 0.9, '#8fa8d8', 0.35) + cloud(420, 60, 0.7, '#8fa8d8', 0.3);
  if (!has(changed, 'shooting-star')) {
    s += `<path d="M196 66 L268 108" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.9"/>` +
      sparkle(272, 110, 11, '#ffffff', 0.95);
  }
  // layered pine silhouettes
  const ridge = (baseY, color, seed, hMin, hMax) => {
    const rand = seededRandom(seed);
    let out = `<path d="M0 ${baseY}`;
    for (let x = 0; x <= 720; x += 36) out += ` L${x + 18} ${baseY - between(rand, hMin, hMax)} L${x + 36} ${baseY}`;
    return out + ` L720 680 L0 680Z" fill="${color}"/>`;
  };
  s += ridge(430, '#1a3a52', 71, 60, 130);
  s += ridge(486, '#16382f', 72, 46, 104);
  s += `<rect y="470" width="720" height="210" fill="url(#${u}ground)"/>`;
  s += `<ellipse cx="360" cy="612" rx="330" ry="66" fill="#2a6e52" opacity="0.65"/>`;
  // big framing pines
  s += pineTree(56, 560, 1.55) + pineTree(122, 586, 1.15) + pineTree(668, 566, 1.5) + pineTree(604, 592, 1.1);
  // owl on branch
  const owlX = 118, owlY = 330;
  s += `<path d="M40 356 Q110 338 168 352" fill="none" stroke="#5a3a21" stroke-width="11" stroke-linecap="round"/>`;
  if (!has(changed, 'missing-owl')) {
    s += `<ellipse cx="${owlX}" cy="${owlY}" rx="24" ry="30" fill="#8a6642"/>` +
      `<ellipse cx="${owlX}" cy="${owlY + 10}" rx="15" ry="19" fill="#e8d3ae"/>` +
      `<circle cx="${owlX - 9}" cy="${owlY - 12}" r="8.5" fill="#ffffff"/><circle cx="${owlX + 9}" cy="${owlY - 12}" r="8.5" fill="#ffffff"/>` +
      `<circle cx="${owlX - 9}" cy="${owlY - 12}" r="4" fill="#2b2118"/><circle cx="${owlX + 9}" cy="${owlY - 12}" r="4" fill="#2b2118"/>` +
      `<path d="M${owlX - 4} ${owlY - 3} L${owlX + 4} ${owlY - 3} L${owlX} ${owlY + 4}Z" fill="#f2a541"/>` +
      `<path d="M${owlX - 20} ${owlY - 26} l-4 -13 l13 7 M${owlX + 20} ${owlY - 26} l4 -13 l-13 7" fill="#8a6642"/>`;
  }
  // tents
  const tent = (cx, baseY, w, h, body, flap) =>
    `<path d="M${cx - w / 2} ${baseY} L${cx} ${baseY - h} L${cx + w / 2} ${baseY}Z" fill="${body}"/>` +
    `<path d="M${cx - w * 0.21} ${baseY} L${cx} ${baseY - h * 0.72} L${cx + w * 0.21} ${baseY}Z" fill="${flap}"/>` +
    `<path d="M${cx} ${baseY - h * 0.72} L${cx} ${baseY}" stroke="rgba(0,0,0,.3)" stroke-width="3"/>` +
    `<line x1="${cx}" y1="${baseY - h}" x2="${cx}" y2="${baseY - h - 20}" stroke="#6b3f1d" stroke-width="3.4"/>`;
  s += tent(196, 580, 196, 148, '#e07a3c', '#8a4a21');
  s += `<path d="M196 412 l34 9 l-34 10Z" fill="${has(changed, 'tent-flag') ? '#2fbf9b' : '#ffd23e'}"/>`;
  s += tent(536, 586, 176, 132, has(changed, 'tent-color') ? '#8b5cf6' : '#2e8b9e', '#17304d');
  s += `<path d="M536 434 l30 8 l-30 9Z" fill="#f0567e"/>`;
  // campfire center
  s += `<circle cx="366" cy="576" r="118" fill="url(#${u}fire)"/>`;
  const log = (x, y, rot) => `<rect x="${x - 44}" y="${y - 8}" width="88" height="16" rx="8" fill="#7a4a21" transform="rotate(${rot} ${x} ${y})"/>`;
  s += log(366, 606, 14) + log(366, 606, -16) + log(366, 612, 3);
  const flame = (cx, baseY, w, h, fill) =>
    `<path d="M${cx} ${baseY - h} Q${cx + w} ${baseY - h * 0.42} ${cx + w * 0.62} ${baseY} ` +
    `Q${cx} ${baseY + 10} ${cx - w * 0.62} ${baseY} Q${cx - w} ${baseY - h * 0.42} ${cx} ${baseY - h}Z" fill="${fill}"/>`;
  s += flame(366, 604, 44, 104, '#ff7a3c') + flame(366, 604, 30, 78, '#ffb26b') + flame(366, 604, 17, 50, '#ffe97a');
  s += sparkle(330, 486, 8, '#ffd98a') + sparkle(404, 462, 7, '#ffd98a') + sparkle(372, 430, 6, '#fff3cf');
  // log seats + people + marshmallow
  s += `<rect x="238" y="612" width="96" height="24" rx="12" fill="#8a5a3b"/>` +
    `<rect x="404" y="612" width="96" height="24" rx="12" fill="#8a5a3b"/>`;
  s += person(286, 618, 0.98, { shirt: has(changed, 'camper-shirt') ? '#ffd23e' : '#e14b5a', hat: 'cap' });
  s += person(452, 618, 0.98, { shirt: '#2f9e8f', dress: '#2f9e8f', hair: '#14100c', skin: '#8a5a3b' });
  s += `<line x1="306" y1="566" x2="348" y2="540" stroke="#a97c50" stroke-width="3.4" stroke-linecap="round"/>` +
    `<rect x="344" y="528" width="17" height="15" rx="6" fill="${has(changed, 'marshmallow') ? '#8a5a3b' : '#ffffff'}"/>`;
  // guitar leaning on log
  if (!has(changed, 'missing-guitar')) {
    s += `<g transform="rotate(24 512 600)"><ellipse cx="512" cy="606" rx="27" ry="33" fill="#c98a4b"/>` +
      `<circle cx="512" cy="600" r="10" fill="#5a3a21"/>` +
      `<rect x="506" y="538" width="12" height="46" rx="4" fill="#8a5a3b"/>` +
      `<rect x="503" y="528" width="18" height="15" rx="4" fill="#6b3f1d"/></g>`;
  }
  // mushrooms + backpack + lanterns on string
  const mushroom = (cx, baseY, s2, cap) =>
    `<rect x="${cx - 6 * s2}" y="${baseY - 20 * s2}" width="${12 * s2}" height="${20 * s2}" rx="5" fill="#fff1dc"/>` +
    `<path d="M${cx - 24 * s2} ${baseY - 16 * s2} A${24 * s2} ${19 * s2} 0 0 1 ${cx + 24 * s2} ${baseY - 16 * s2}Z" fill="${cap}"/>` +
    `<circle cx="${cx - 10 * s2}" cy="${baseY - 27 * s2}" r="${4.4 * s2}" fill="#ffffff" opacity="0.9"/>` +
    `<circle cx="${cx + 9 * s2}" cy="${baseY - 31 * s2}" r="${3.6 * s2}" fill="#ffffff" opacity="0.9"/>`;
  s += mushroom(96, 652, 1.05, has(changed, 'mushroom-color') ? '#8b5cf6' : '#e14b5a');
  s += mushroom(140, 660, 0.72, '#f2a541') + mushroom(628, 656, 0.92, '#e14b5a') + mushroom(586, 664, 0.62, '#f2a541');
  s += `<rect x="150" y="596" width="46" height="56" rx="15" fill="#3d6bd6"/>` +
    `<rect x="159" y="612" width="28" height="26" rx="9" fill="#2c53ad"/>` +
    `<path d="M160 596 Q173 578 186 596" fill="none" stroke="#2c53ad" stroke-width="6"/>`;
  s += stringLights(120, 300, 600, 286, 54, 11, ['#ffd23e', '#ff9d5c', '#7df2cd', '#ff8fa3'], 6);
  s += lantern(660, 430, 21, '#ff9d5c');
  s += grassTufts(81, 20, 636, 680, 34, '#2e8b6e');
  s += fireflies(91, 26, 300, 620);
  return s;
}

export const forestScene = {
  id: 'forest', name: 'Firefly Forest Camp', kicker: 'POSTCARD 2 · PINE HOLLOW',
  render: renderForest,
  diffs: [
    { id: 'shooting-star', x: 232, y: 88, r: 46, label: 'the shooting star vanished' },
    { id: 'missing-owl', x: 118, y: 326, r: 44, label: 'the owl flew away' },
    { id: 'tent-flag', x: 212, y: 420, r: 36, label: 'the tent flag changed color' },
    { id: 'tent-color', x: 536, y: 520, r: 52, label: 'the blue tent turned purple' },
    { id: 'camper-shirt', x: 286, y: 562, r: 42, label: "the camper's shirt changed color" },
    { id: 'marshmallow', x: 352, y: 536, r: 34, label: 'the marshmallow got toasted' },
    { id: 'missing-guitar', x: 512, y: 588, r: 44, label: 'the guitar disappeared' },
    { id: 'mushroom-color', x: 96, y: 628, r: 40, label: 'a mushroom cap turned purple' },
  ],
};

// ---------------------------------------------------------------- night market
function renderMarket(changed, u) {
  let s = `<defs>${linearGradient(u + 'sky', [[0, '#160f38'], [0.6, '#2c1a5e'], [1, '#4a2a72']])}` +
    `${linearGradient(u + 'ground', [[0, '#3a2a5e'], [1, '#241447']])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sky)"/>`;
  s += starField(101, 90, 300);
  s += crescentMoon(84, 78, 30);
  // skyline silhouettes with lit windows
  const rand = seededRandom(111);
  let skyline = '';
  for (let x = -10; x < 720; x += 74) {
    const h = between(rand, 150, 250);
    skyline += `<rect x="${x}" y="${470 - h}" width="68" height="${h}" fill="#1d1242"/>`;
    for (let wy = 470 - h + 18; wy < 448; wy += 34) {
      for (let wx = x + 10; wx < x + 52; wx += 22) {
        if (rand() > 0.45) skyline += `<rect x="${wx}" y="${wy}" width="12" height="16" rx="2" fill="#ffd98a" opacity="${between(rand, 0.5, 1).toFixed(2)}"/>`;
      }
    }
  }
  s += skyline;
  s += `<rect y="466" width="720" height="214" fill="url(#${u}ground)"/>`;
  s += `<ellipse cx="360" cy="640" rx="350" ry="52" fill="#4a3578" opacity="0.55"/>`;
  // lantern strings overhead
  s += stringLights(-6, 120, 726, 104, 66, 15, ['#ffd23e', '#ff9d5c', '#ff8fa3', '#7df2cd', '#c39bff'], 7);
  s += lantern(150, 212, 30, has(changed, 'lantern-color') ? '#2fbf9b' : '#e14b5a');
  s += lantern(360, 188, 34, '#f2a541');
  s += lantern(570, 212, 30, '#8b5cf6');
  s += lantern(256, 262, 21, '#ff8fa3') + lantern(466, 262, 21, '#4db8e8');
  // market stalls
  const stall = (cx, baseY, awningA, awningB, goods) => {
    let out = `<rect x="${cx - 92}" y="${baseY - 96}" width="184" height="96" rx="8" fill="#5a3a4a"/>`;
    out += `<rect x="${cx - 100}" y="${baseY - 34}" width="200" height="34" rx="7" fill="#7a4a3b"/>`;
    for (let i = 0; i < 6; i++) {
      out += `<path d="M${cx - 108 + i * 36} ${baseY - 128} L${cx - 90 + i * 36} ${baseY - 168} ` +
        `L${cx - 54 + i * 36} ${baseY - 168} L${cx - 72 + i * 36} ${baseY - 128}Z" fill="${i % 2 ? awningB : awningA}"/>`;
    }
    out += `<rect x="${cx - 104}" y="${baseY - 96}" width="9" height="96" fill="#6b3f1d"/>` +
      `<rect x="${cx + 95}" y="${baseY - 96}" width="9" height="96" fill="#6b3f1d"/>`;
    out += goods(cx, baseY);
    return out;
  };
  const fruitPile = (cx, cy, colors, seed) => {
    const r2 = seededRandom(seed);
    let out = '';
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 6 - row; i++) {
        const fx = cx - 40 + i * 17 + row * 8.5, fy = cy - row * 14;
        out += `<circle cx="${fx}" cy="${fy}" r="10.5" fill="${pick(r2, colors)}"/>` +
          `<circle cx="${fx - 3.4}" cy="${fy - 3.6}" r="3" fill="#ffffff" opacity="0.55"/>`;
      }
    }
    return out;
  };
  s += stall(128, 566, has(changed, 'awning-color') ? '#2e8b9e' : '#e14b5a', '#fff1dc', (cx, by) =>
    fruitPile(cx - 42, by - 44, has(changed, 'fruit-color') ? ['#8b5cf6', '#a97fe8', '#7c4dd6'] : ['#f2792f', '#ffb26b', '#e85d3c'], 121) +
    fruitPile(cx + 46, by - 44, ['#ff8fa3', '#f0567e', '#ffb3c2'], 122));
  s += stall(360, 574, '#1f9e7d', '#fff1dc', (cx, by) => {
    let jars = '';
    const jarColors = has(changed, 'jar-color') ? ['#4db8e8', '#ff8fa3', '#7df2cd', '#c39bff', '#ffb26b'] : ['#ffd23e', '#ff8fa3', '#7df2cd', '#c39bff', '#ffb26b'];
    for (let i = 0; i < 5; i++) {
      const jx = cx - 64 + i * 32;
      jars += `<rect x="${jx - 12}" y="${by - 76}" width="24" height="40" rx="7" fill="${jarColors[i]}" opacity="0.92"/>` +
        `<rect x="${jx - 13}" y="${by - 84}" width="26" height="10" rx="4" fill="#8a5a3b"/>` +
        glowCircle(jx, by - 56, 20, jarColors[i], 0.22);
    }
    return jars;
  });
  // hanging sign over middle stall
  s += `<line x1="322" y1="330" x2="322" y2="356" stroke="#8a5a3b" stroke-width="3.4"/>` +
    `<line x1="398" y1="330" x2="398" y2="356" stroke="#8a5a3b" stroke-width="3.4"/>` +
    `<rect x="296" y="354" width="128" height="46" rx="13" fill="${has(changed, 'sign-color') ? '#1f9e7d' : '#f2a541'}"/>` +
    `<circle cx="326" cy="377" r="13" fill="#fff6e8"/><path d="M319 377 l5 5 l9 -10" fill="none" stroke="#c94f5e" stroke-width="3.6" stroke-linecap="round"/>` +
    `<rect x="348" y="366" width="62" height="8" rx="4" fill="rgba(60,30,10,.55)"/>` +
    `<rect x="348" y="381" width="46" height="8" rx="4" fill="rgba(60,30,10,.45)"/>`;
  s += stall(592, 566, '#f2a541', '#e14b5a', (cx, by) => {
    let bottles = '';
    const cols = ['#4db8e8', '#2fbf9b', '#f0567e', '#ffd23e'];
    for (let i = 0; i < 4; i++) {
      const bx = cx - 54 + i * 36;
      bottles += `<path d="M${bx - 11} ${by - 36} L${bx - 11} ${by - 70} Q${bx - 11} ${by - 82} ${bx - 4} ${by - 86} ` +
        `L${bx - 4} ${by - 96} L${bx + 4} ${by - 96} L${bx + 4} ${by - 86} Q${bx + 11} ${by - 82} ${bx + 11} ${by - 70} ` +
        `L${bx + 11} ${by - 36}Z" fill="${cols[i]}" opacity="0.9"/>`;
    }
    return bottles;
  });
  // balloons at right stall
  const balloon = (cx, cy, color) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="25" ry="31" fill="${color}"/>` +
    `<ellipse cx="${cx - 8}" cy="${cy - 11}" rx="7.5" ry="12" fill="#ffffff" opacity="0.5"/>` +
    `<path d="M${cx} ${cy + 31} q4 26 -8 52" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="2"/>`;
  s += balloon(566, 330, '#f0567e') + balloon(612, 312, '#ffd23e');
  if (!has(changed, 'missing-balloon')) s += balloon(652, 338, '#2fbf9b');
  // crowd
  s += person(238, 664, 1.0, { shirt: '#2f9e8f', hat: 'straw', skin: '#c98a5e' });
  s += person(300, 672, 0.92, { shirt: '#f0567e', dress: '#f0567e', hair: '#14100c', skin: '#8a5a3b', armUp: true });
  s += person(452, 668, 1.02, { shirt: has(changed, 'shopper-shirt') ? '#ffd23e' : '#3d6bd6', hat: 'cap' });
  s += person(520, 674, 0.9, { shirt: has(changed, 'dress-color') ? '#2fbf9b' : '#8b5cf6', dress: has(changed, 'dress-color') ? '#2fbf9b' : '#8b5cf6', hair: '#4a2c17' });
  if (!has(changed, 'missing-cat')) s += cat(196, 670, 0.88, '#e8a34b');
  s += crateStack(664, 668, 0.85);
  s += barrel(52, 668, 0.95);
  s += bokeh(131, 16, ['#ffb26b', '#ff8fa3', '#c39bff'], 430);
  return s;
}

export const marketScene = {
  id: 'market', name: 'Lantern Night Market', kicker: 'POSTCARD 3 · LANTERN LANE',
  render: renderMarket,
  diffs: [
    { id: 'lantern-color', x: 150, y: 212, r: 46, label: 'the red lantern turned green' },
    { id: 'awning-color', x: 128, y: 424, r: 52, label: 'the fruit stall awning changed color' },
    { id: 'fruit-color', x: 86, y: 508, r: 46, label: 'the oranges turned into plums' },
    { id: 'sign-color', x: 360, y: 377, r: 50, label: 'the shop sign changed color' },
    { id: 'missing-balloon', x: 652, y: 338, r: 44, label: 'a balloon floated away' },
    { id: 'shopper-shirt', x: 452, y: 606, r: 42, label: "a shopper's shirt changed color" },
    { id: 'missing-cat', x: 196, y: 628, r: 40, label: 'the market cat slipped away' },
    { id: 'jar-color', x: 296, y: 506, r: 40, label: 'a glowing jar changed color' },
    { id: 'dress-color', x: 520, y: 618, r: 40, label: "a shopper's dress changed color" },
  ],
};

// ---------------------------------------------------------------- rose garden
function renderGarden(changed, u) {
  let s = `<defs>${linearGradient(u + 'sky', [[0, '#7ec8e8'], [0.55, '#bfe8f2'], [1, '#fff3cf']])}` +
    `${linearGradient(u + 'lawn', [[0, '#5cb85e'], [1, '#2e7a46']])}` +
    `${linearGradient(u + 'water', [[0, '#a8e6f0'], [1, '#4db8d8']])}</defs>`;
  s += `<rect width="720" height="680" fill="url(#${u}sky)"/>`;
  s += sunWithRays(96, 92, has(changed, 'sun-size') ? 27 : 38);
  s += cloud(300, 84, 0.95, '#ffffff', 0.95) + cloud(560, 66, 0.8, '#ffffff', 0.92);
  if (!has(changed, 'missing-cloud')) s += cloud(668, 150, 0.6, '#ffffff', 0.85);
  s += birdFlock(141, 440, 140, 5, '#3d6b8a', 110);
  // distant hedge + trees
  s += `<rect y="330" width="720" height="90" fill="#2e7a52"/>`;
  const hedgeRand = seededRandom(151);
  for (let x = 8; x < 720; x += 34) {
    s += `<circle cx="${x}" cy="${338 + between(hedgeRand, -8, 10)}" r="${between(hedgeRand, 24, 38)}" fill="#35915e"/>`;
  }
  s += roundTree(66, 420, 1.05) + roundTree(656, 424, 1.1) + roundTree(190, 404, 0.8, '#3da86e', '#2a7d50');
  s += `<rect y="404" width="720" height="276" fill="url(#${u}lawn)"/>`;
  s += `<path d="M300 680 L340 470 L388 470 L436 680Z" fill="#e8d3ae"/>` +
    `<path d="M318 620 L418 620 M330 552 L404 552 M340 496 L392 496" stroke="#c9ab7c" stroke-width="6"/>`;
  // rose arch center
  const archRoses = (seed, colors) => {
    const r2 = seededRandom(seed);
    let out = '';
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI - (i / 14) * Math.PI;
      const x = 364 + Math.cos(a) * 118, y = 470 - Math.sin(a) * 168;
      out += `<circle cx="${x}" cy="${y}" r="${between(r2, 13, 19)}" fill="#2e8b57"/>`;
      out += `<circle cx="${x + between(r2, -8, 8)}" cy="${y + between(r2, -8, 8)}" r="${between(r2, 6.5, 9.5)}" fill="${pick(r2, colors)}"/>`;
    }
    return out;
  };
  s += `<path d="M246 476 A118 168 0 0 1 482 476" fill="none" stroke="#7a5a3b" stroke-width="13"/>` +
    `<rect x="238" y="440" width="15" height="52" fill="#7a5a3b"/><rect x="475" y="440" width="15" height="52" fill="#7a5a3b"/>`;
  s += archRoses(161, has(changed, 'arch-roses') ? ['#ffd23e', '#ffb26b', '#fff3cf'] : ['#f0567e', '#ff8fa3', '#e14b5a']);
  // fountain left
  const fx = 128, fy = 566;
  s += `<ellipse cx="${fx}" cy="${fy + 52}" rx="104" ry="30" fill="#c9d6e8"/>` +
    `<ellipse cx="${fx}" cy="${fy + 46}" rx="94" ry="25" fill="url(#${u}water)"/>` +
    `<rect x="${fx - 13}" y="${fy - 44}" width="26" height="92" rx="9" fill="#aebfd8"/>` +
    `<ellipse cx="${fx}" cy="${fy - 44}" rx="52" ry="15" fill="#c9d6e8"/>` +
    `<ellipse cx="${fx}" cy="${fy - 48}" rx="44" ry="12" fill="url(#${u}water)"/>` +
    `<circle cx="${fx}" cy="${fy - 74}" r="13" fill="#aebfd8"/>`;
  const spray = (dx, h) =>
    `<path d="M${fx} ${fy - 84} Q${fx + dx * 0.6} ${fy - 84 - h} ${fx + dx} ${fy - 44}" fill="none" ` +
    `stroke="rgba(190,235,250,.9)" stroke-width="4" stroke-linecap="round"/>`;
  s += spray(-46, 44) + spray(46, 44) + spray(-24, 58) + spray(24, 58) + spray(0, 66);
  if (!has(changed, 'missing-duck')) {
    s += `<ellipse cx="${fx + 48}" cy="${fy + 40}" rx="21" ry="14" fill="#ffd23e"/>` +
      `<circle cx="${fx + 64}" cy="${fy + 28}" r="11" fill="#ffd23e"/>` +
      `<path d="M${fx + 73} ${fy + 28} l14 4 l-14 6Z" fill="#f2792f"/>` +
      `<circle cx="${fx + 67}" cy="${fy + 25}" r="2.4" fill="#2b2118"/>`;
  }
  // tea table right
  const tx = 574, ty = 590;
  s += `<ellipse cx="${tx}" cy="${ty + 66}" rx="118" ry="18" fill="rgba(20,70,40,.35)"/>` +
    `<path d="M${tx - 104} ${ty} L${tx + 104} ${ty} L${tx + 78} ${ty + 58} L${tx - 78} ${ty + 58}Z" fill="#ffffff"/>` +
    `<path d="M${tx - 104} ${ty} L${tx + 104} ${ty} L${tx + 96} ${ty + 18} L${tx - 96} ${ty + 18}Z" fill="#ffd9e2"/>` +
    `<rect x="${tx - 8}" y="${ty + 52}" width="16" height="26" fill="#8a5a3b"/>`;
  // teapot + cups + cake stand
  const potColor = has(changed, 'teapot-color') ? '#2e8b9e' : '#f0567e';
  s += `<ellipse cx="${tx - 42}" cy="${ty - 24}" rx="34" ry="26" fill="${potColor}"/>` +
    `<path d="M${tx - 74} ${ty - 30} Q${tx - 96} ${ty - 38} ${tx - 92} ${ty - 16} Q${tx - 82} ${ty - 8} ${tx - 72} ${ty - 14}Z" fill="${potColor}"/>` +
    `<path d="M${tx - 10} ${ty - 38} Q${tx + 14} ${ty - 30} ${tx - 8} ${ty - 12}" fill="none" stroke="${potColor}" stroke-width="8"/>` +
    `<circle cx="${tx - 42}" cy="${ty - 52}" r="8" fill="#ffd23e"/>` +
    `<path d="M${tx - 52} ${ty - 66} q6 -12 0 -22 M${tx - 36} ${ty - 66} q6 -12 0 -22" fill="none" ` +
    `stroke="rgba(255,255,255,.85)" stroke-width="3.4" stroke-linecap="round"/>`;
  const cup = (cx, cy) =>
    `<path d="M${cx - 14} ${cy} L${cx + 14} ${cy} L${cx + 10} ${cy + 15} L${cx - 10} ${cy + 15}Z" fill="#ffffff"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="14" ry="4" fill="#c98a5e"/>` +
    `<path d="M${cx + 14} ${cy + 3} q11 3 0 10" fill="none" stroke="#ffffff" stroke-width="3.6"/>`;
  s += cup(tx + 22, ty - 16);
  if (!has(changed, 'missing-cup')) s += cup(tx + 58, ty - 10);
  s += `<line x1="${tx + 84}" y1="${ty - 4}" x2="${tx + 84}" y2="${ty - 34}" stroke="#c9ab7c" stroke-width="5"/>` +
    `<ellipse cx="${tx + 84}" cy="${ty - 36}" rx="30" ry="8" fill="#e8d3ae"/>` +
    `<path d="M${tx + 62} ${ty - 38} L${tx + 106} ${ty - 38} L${tx + 100} ${ty - 58} L${tx + 68} ${ty - 58}Z" fill="#fff1dc"/>` +
    `<path d="M${tx + 62} ${ty - 38} L${tx + 106} ${ty - 38} L${tx + 103} ${ty - 46} L${tx + 65} ${ty - 46}Z" fill="#f0567e"/>` +
    (has(changed, 'missing-cherry') ? '' : `<circle cx="${tx + 84}" cy="${ty - 62}" r="7" fill="#e14b5a"/>`);
  // people + parasol
  s += person(486, 664, 1.0, { shirt: '#7c5cd6', dress: '#7c5cd6', hair: '#4a2c17', armUp: true });
  s += person(664, 668, 0.98, { shirt: '#2f9e8f', hat: 'straw', skin: '#8a5a3b' });
  if (!has(changed, 'missing-parasol')) {
    s += `<line x1="486" y1="556" x2="452" y2="452" stroke="#8a5a3b" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M356 462 A104 62 0 0 1 548 462 Q524 440 500 462 Q476 440 452 462 Q428 440 404 462 Q380 440 356 462Z" fill="#ff8fa3"/>` +
      `<path d="M404 462 Q428 408 452 400 Q476 408 500 462 Q476 440 452 462 Q428 440 404 462Z" fill="#ffd9e2"/>`;
  }
  // flower beds + butterflies + cat statue
  s += flowerPatch(171, 18, 622, 210, 22, ['#f0567e', '#ff8fa3', '#ffffff', '#ffd23e']);
  s += flowerPatch(172, 500, 640, 200, 18, ['#c39bff', '#ff8fa3', '#ffffff', '#ffd23e']);
  s += flowerPatch(173, 252, 500, 90, 10, ['#f0567e', '#ffffff', '#ffd23e']);
  s += butterfly(258, 300, 1.05, has(changed, 'butterfly-color') ? '#4db8e8' : '#f0567e', '#ffb26b');
  s += butterfly(596, 252, 0.9, '#8b5cf6', '#ff8fa3');
  s += butterfly(430, 356, 0.78, '#f2a541', '#ffd23e');
  s += fenceRun(16, 512, 150, '#ffffff');
  s += fenceRun(560, 512, 144, '#ffffff');
  const roseBush = (cx, cy, s2) => `<circle cx="${cx}" cy="${cy}" r="${34 * s2}" fill="#2e8b57"/>` +
    `<circle cx="${cx - 30 * s2}" cy="${cy + 10 * s2}" r="${24 * s2}" fill="#35915e"/>` +
    `<circle cx="${cx + 30 * s2}" cy="${cy + 10 * s2}" r="${24 * s2}" fill="#2a7d50"/>` +
    [[-18, -12], [8, -22], [24, 2], [-4, 8], [-30, 8]].map(([dx, dy]) =>
      `<circle cx="${cx + dx * s2}" cy="${cy + dy * s2}" r="${7.5 * s2}" fill="#f0567e"/>` +
      `<circle cx="${cx + dx * s2}" cy="${cy + dy * s2}" r="${3.4 * s2}" fill="#ffd9e2"/>`).join('');
  s += roseBush(238, 586, 1.0) + roseBush(492, 540, 0.82);
  s += `<ellipse cx="330" cy="660" rx="30" ry="10" fill="#d8c9a8"/><ellipse cx="398" cy="660" rx="30" ry="10" fill="#d8c9a8"/>`;
  s += grassTufts(181, 16, 646, 688, 30, '#3da86e');
  return s;
}

export const gardenScene = {
  id: 'garden', name: 'Rose Garden Tea Party', kicker: 'POSTCARD 4 · THE ROSE WALK',
  render: renderGarden,
  diffs: [
    { id: 'arch-roses', x: 364, y: 316, r: 52, label: 'the arch roses turned gold' },
    { id: 'missing-duck', x: 182, y: 622, r: 42, label: 'the fountain duck paddled away' },
    { id: 'teapot-color', x: 532, y: 562, r: 46, label: 'the teapot changed color' },
    { id: 'missing-parasol', x: 452, y: 440, r: 56, label: 'the parasol vanished' },
    { id: 'butterfly-color', x: 258, y: 300, r: 40, label: 'a butterfly changed color' },
    { id: 'sun-size', x: 96, y: 92, r: 50, label: 'the garden sun shrank' },
    { id: 'missing-cloud', x: 668, y: 150, r: 46, label: 'a cloud drifted away' },
    { id: 'missing-cup', x: 632, y: 578, r: 36, label: 'a teacup vanished' },
    { id: 'missing-cherry', x: 658, y: 528, r: 38, label: 'the cake cherry disappeared' },
  ],
};
