import * as THREE from 'three';
import { AREAS as AREAS_NAME } from './exam.js';

// Die Spielwelt: eine gerade Bahn (x-Achse) durch das Stadtparkhotel.
// Bahn bei z = 0, Rueckwand bei z = -5, Kamera schaut von +z.

export const SPACING = 9; // Abstand der Aufgabenstationen
const WALL_Z = -5;
const FRONT_Z = 2.6;

// --- Hilfen -----------------------------------------------------------------------------------
const matCache = new Map();
function M(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshLambertMaterial({ color, ...opts }));
  return matCache.get(key);
}
function S(color, opts = {}) {
  const key = 's' + color + JSON.stringify(opts);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.4, ...opts }));
  return matCache.get(key);
}
const geoCache = new Map();
function box(w, h, d) {
  const k = `b${w}|${h}|${d}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d));
  return geoCache.get(k);
}
function cyl(rt, rb, h, seg = 16) {
  const k = `c${rt}|${rb}|${h}|${seg}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.CylinderGeometry(rt, rb, h, seg));
  return geoCache.get(k);
}
function sph(r, ws = 14, hs = 10) {
  const k = `s${r}|${ws}|${hs}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.SphereGeometry(r, ws, hs));
  return geoCache.get(k);
}
function mesh(geo, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (parent) parent.add(m);
  return m;
}
function rnd(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

function signTexture(text, { bg = '#2b2420', fg = '#fff', w = 512, h = 128, font = 'bold 56px Nunito, sans-serif' } = {}) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = bg;
    roundRect(g, 4, 4, w - 8, h - 8, 22);
    g.fill();
    g.fillStyle = fg;
    g.font = font;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 3, w - 40);
  });
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function blobShadow(parent, x, z, r, opacity = 0.18) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.015, z);
  parent.add(m);
  return m;
}

// --- Bereichs-Paletten ------------------------------------------------------------------------------
const PAL = {
  park: { floor: '#8cc46a', wall: null, lane: '#e9dfc7' },
  lobby: { floor: 'checker:#efe6d8:#e2d3bd', wall: '#f1e0bf', trim: '#8d5b3a', lane: '#b23a3a' },
  restaurant: { floor: 'planks:#b98552:#a8743f', wall: '#f6efe4', trim: '#3f6b4f', lane: '#7b2d2d' },
  kitchen: { floor: 'checker:#dfe3e6:#cdd3d8', wall: 'tiles:#f7f9fa:#dfe6ea', trim: '#9aa7b1', lane: '#56616b' },
  banquet: { floor: 'checker:#8e2a3a:#84243a', wall: '#f3e6d0', trim: '#c99a3e', lane: '#c99a3e' },
  cafe: { floor: 'planks:#e6cfae:#d8bd97', wall: '#2f4858', trim: '#c98c4a', lane: '#2f4858' },
  office: { floor: 'checker:#a3aebb:#97a2b0', wall: '#e8edf2', trim: '#5c6b7a', lane: '#5c6b7a' },
  storeroom: { floor: '#bdb8ae', wall: 'bricks:#d2c7b6:#bfb2a0', trim: '#7d8a96', lane: '#e8c547' },
  hall: { floor: 'checker:#f6ecd5:#eadbb8', wall: '#fbf1dc', trim: '#d4a94a', lane: '#b4232f' },
  // WiSo-Welt: Wirtschaftsviertel am Stadtpark
  street: { floor: '#9e9e9e', wall: null, lane: '#d7d2c8' },
  rathaus: { floor: 'checker:#ece6da:#d9d0bf', wall: '#e9e2d0', trim: '#8d7b5f', lane: '#7b2d2d' },
  bank: { floor: 'planks:#6d4c41:#5d4037', wall: '#dde4ea', trim: '#1e3a5f', lane: '#1e3a5f' },
  betriebsrat: { floor: 'checker:#b7c4a8:#a9b799', wall: '#f0ebe0', trim: '#6d7f5a', lane: '#4e6b3a' },
  ihk: { floor: 'checker:#eef2f6:#dfe6ee', wall: '#e8eef5', trim: '#2f5d8a', lane: '#2f5d8a' },
};

function surface(spec, repeat) {
  if (!spec) return null;
  if (!spec.includes(':')) return M(spec);
  const [kind, a, b] = spec.split(':');
  const tex = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = a;
    g.fillRect(0, 0, w, h);
    g.fillStyle = b;
    if (kind === 'checker') {
      g.fillRect(0, 0, 64, 64);
      g.fillRect(64, 64, 64, 64);
    } else if (kind === 'planks') {
      for (let i = 0; i < 4; i++) g.fillRect(0, i * 32 + 30, w, 2), g.fillRect((i * 53) % 128, i * 32, 2, 32);
    } else if (kind === 'tiles') {
      for (let i = 0; i <= 4; i++) g.fillRect(i * 32 - 1, 0, 2, h), g.fillRect(0, i * 32 - 1, w, 2);
    } else if (kind === 'bricks') {
      for (let r = 0; r < 8; r++) {
        g.fillRect(0, r * 16 + 14, w, 2);
        for (let c = 0; c < 4; c++) g.fillRect(((c * 32 + (r % 2) * 16) % 128) + 30, r * 16, 2, 16);
      }
    }
  }, repeat);
  return new THREE.MeshLambertMaterial({ map: tex });
}

// --- Figuren (Gaeste und Personal) ------------------------------------------------------------------
function makePerson({ skin = '#f1c7a5', shirt = '#3f6b4f', pants = '#2b2b2b', hair = '#4a3020', role = 'guest' } = {}) {
  const g = new THREE.Group();
  const legs = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(s * 0.2, 1.2, 0);
    mesh(new THREE.CapsuleGeometry(0.15, 0.85, 4, 8), M(pants), 0, -0.55, 0, leg);
    g.add(leg);
    legs.push(leg);
  }
  mesh(new THREE.CapsuleGeometry(0.4, 0.75, 4, 12), M(role === 'chef' ? '#fbfbf8' : shirt), 0, 1.85, 0, g);
  if (role === 'chef' || role === 'waiter') mesh(box(0.62, 0.8, 0.05), M(role === 'chef' ? '#fbfbf8' : '#2b2b2b'), 0, 1.45, 0.38, g);
  mesh(sph(0.3, 16, 12), M(skin), 0, 2.75, 0, g);
  mesh(new THREE.SphereGeometry(0.31, 16, 10, 0, Math.PI * 2, 0, 1.3), M(hair), 0, 2.8, -0.02, g);
  if (role === 'chef') {
    mesh(cyl(0.26, 0.24, 0.35), M('#ffffff'), 0, 3.15, 0, g);
    mesh(sph(0.3, 12, 8), M('#ffffff'), 0, 3.38, 0, g).scale.set(1, 0.6, 1);
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(s * 0.5, 2.25, 0);
    mesh(new THREE.CapsuleGeometry(0.11, 0.7, 4, 8), M(role === 'chef' ? '#fbfbf8' : shirt), 0, -0.45, 0, arm);
    mesh(sph(0.12, 10, 8), M(skin), 0, -0.9, 0, arm);
    g.add(arm);
    arms.push(arm);
  }
  if (role === 'waiter') {
    arms[1].rotation.set(-1.4, 0, 0.2);
    const tray = mesh(cyl(0.45, 0.45, 0.04, 20), S('#cfd6dc', { metalness: 0.7 }), 0, -0.95, 0.1, arms[1]);
    tray.rotation.x = 1.4;
    mesh(cyl(0.07, 0.05, 0.28, 10), M('#e0f2f1', { transparent: true, opacity: 0.7 }), 0.15, 0.15, 0, tray);
  }
  if (role === 'guest-case') {
    const c = mesh(box(0.7, 0.9, 0.3), M('#355c8a'), 0, -1.2, 0, arms[0]);
    mesh(box(0.25, 0.08, 0.06), M('#222'), 0, 0.5, 0, c);
  }
  g.userData = { legs, arms, role };
  return g;
}

function animatePerson(p, t, moving) {
  const { legs, arms, role } = p.userData;
  const s = moving ? Math.sin(t * 6) : 0;
  legs[0].rotation.x = s * 0.5;
  legs[1].rotation.x = -s * 0.5;
  if (role !== 'waiter') arms[1].rotation.x = s * 0.4;
  if (role !== 'guest-case') arms[0].rotation.x = -s * 0.4;
  if (role === 'chef') {
    arms[1].rotation.set(-1.1 + Math.sin(t * 4) * 0.25, 0, 0.3 + Math.cos(t * 4) * 0.2);
  }
  if (role === 'typing') {
    arms[0].rotation.x = arms[1].rotation.x = -1.2 + Math.sin(t * 14) * 0.05;
  }
}

// --- Hindernisse (jede Station ist ein Hindernis) --------------------------------------------------------
// kind: jump | duck | double | climb | moving | gap | boss
export const KIND_LABEL = {
  jump: 'Springen',
  duck: 'Drunterrutschen',
  double: 'Doppelsprung',
  climb: 'Hochhüpfen',
  moving: 'Abpassen',
  gap: 'Lücke überspringen',
  boss: 'Boss-Hindernis',
};

// Reihenfolge der Hindernisarten: nie mehr als 2x dieselbe Art hintereinander, Boss an Station 10 und 20
export function pickKinds(n, seed, withBoss = true) {
  const r = rnd(seed);
  const weights = { jump: 3, duck: 2.4, double: 1.5, climb: 1.6, moving: 1.1, gap: 1.4 };
  const kinds = [];
  for (let i = 0; i < n; i++) {
    if (withBoss && n >= 20 && (i === 9 || i === 19)) {
      kinds.push('boss');
      continue;
    }
    const banned = kinds.length >= 2 && kinds[i - 1] === kinds[i - 2] ? kinds[i - 1] : null;
    const opts = Object.entries(weights).filter(([k]) => k !== banned);
    let x = r() * opts.reduce((s, [, w]) => s + w, 0);
    let pick = opts[0][0];
    for (const [k, w] of opts) {
      if ((x -= w) <= 0) {
        pick = k;
        break;
      }
    }
    kinds.push(pick);
  }
  return kinds;
}

function chooseVariant(kind, area, i) {
  const wiso = ['street', 'rathaus', 'bank', 'betriebsrat', 'ihk'].includes(area);
  const table = {
    jump: { lobby: 'koffer', restaurant: 'topf', kitchen: 'kisten', storeroom: 'kisten', banquet: 'topf', cafe: 'kisten', office: 'waesche', default: ['koffer', 'kisten', 'topf', 'waesche'] },
    duck: { kitchen: 'pfannen', restaurant: 'tablett', banquet: 'girlande', lobby: 'absperrband', cafe: 'wagenhoch', storeroom: 'absperrband', office: 'girlande', default: ['absperrband', 'girlande', 'wagenhoch'] },
    double: { banquet: 'stuehle', restaurant: 'stuehle', cafe: 'torte', kitchen: 'torte', lobby: 'koffertuerme', default: ['stuehle', 'koffertuerme', 'torte'] },
    climb: { lobby: 'theke', kitchen: 'tritt', default: ['stufen', 'tritt', 'stufen'] },
    moving: { lobby: 'drehtuer', kitchen: 'schwingtuer', restaurant: 'rollwagen', banquet: 'rollwagen', storeroom: 'mopp', office: 'mopp', cafe: 'mopp', default: ['drehtuer', 'mopp', 'rollwagen'] },
    gap: { kitchen: 'luke', storeroom: 'luke', default: ['pfuetze', 'luke'] },
    boss: { default: i < 15 ? ['riesencloche'] : ['chefkoch', 'aufzug'] },
  }[kind];
  if (!wiso && table[area]) return table[area];
  const d = table.default;
  if (kind === 'boss' && i >= 15) return wiso || area === 'lobby' || area === 'office' ? 'aufzug' : 'chefkoch';
  return d[i % d.length];
}

function warnSign(text, color = '#ffd400') {
  const g = new THREE.Group();
  const tex = canvasTex(128, 192, (c, w, h) => {
    c.fillStyle = color;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#222';
    c.beginPath();
    c.moveTo(64, 18);
    c.lineTo(112, 100);
    c.lineTo(16, 100);
    c.closePath();
    c.fill();
    c.fillStyle = color;
    c.font = 'bold 52px sans-serif';
    c.textAlign = 'center';
    c.fillText('!', 64, 92);
    c.fillStyle = '#222';
    c.font = 'bold 20px sans-serif';
    const parts = text.split('|');
    parts.forEach((p, k) => c.fillText(p, 64, 136 + k * 26));
  });
  const panel = mesh(new THREE.PlaneGeometry(0.55, 0.82), new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide }), 0, 0.45, 0.12, g);
  panel.rotation.x = -0.18;
  mesh(box(0.55, 0.82, 0.02), M(color), 0, 0.45, -0.12, g).rotation.x = 0.18;
  return g;
}

function suitcase(col, w = 1.0, h = 0.68) {
  const g = new THREE.Group();
  mesh(box(w, h, 0.5), M(col), 0, h / 2 + 0.08, 0, g);
  mesh(box(w + 0.02, 0.06, 0.52), M('#222'), 0, h / 2 + 0.08, 0, g);
  mesh(new THREE.TorusGeometry(0.14, 0.03, 6, 14, Math.PI), M('#222'), 0, h + 0.1, 0, g);
  for (const s of [-1, 1]) mesh(cyl(0.07, 0.07, 0.06, 10), M('#222'), s * (w / 2 - 0.12), 0.07, 0.2, g).rotation.x = Math.PI / 2;
  return g;
}

function chair(col = '#8d5b3a') {
  const g = new THREE.Group();
  mesh(box(0.7, 0.08, 0.7), M(col), 0, 0.7, 0, g);
  mesh(box(0.7, 0.8, 0.08), M(col), 0, 1.1, -0.31, g);
  for (const sx of [-0.3, 0.3]) for (const sz of [-0.3, 0.3]) mesh(box(0.06, 0.7, 0.06), M('#5d3a22'), sx, 0.35, sz, g);
  return g;
}

export function makeObstacle(kind, area, i, seed) {
  const r = rnd(seed + i * 97);
  const variant = chooseVariant(kind, area, i);
  const g = new THREE.Group();
  const o = { kind, variant, group: g, halfW: 0.5, height: 0.8, anim: null, opened: 0, openTarget: 0 };
  const steel = S('#c3ccd3', { metalness: 0.6 });

  switch (variant) {
    // ---------- Springen ----------
    case 'koffer':
      g.add(suitcase(['#c0392b', '#2e86c1', '#8e44ad', '#16a085'][Math.floor(r() * 4)]));
      Object.assign(o, { halfW: 0.5, height: 0.8 });
      break;
    case 'kisten':
      for (let k = 0; k < 2; k++) {
        const c = mesh(box(0.66, 0.4, 0.46), M(k ? '#2e7d32' : '#c62828'), 0, 0.2 + k * 0.42, 0, g);
        for (let b = 0; b < 3; b++) mesh(cyl(0.045, 0.045, 0.14, 8), M('#5d4037'), -0.2 + b * 0.2, 0.25, 0, c);
      }
      Object.assign(o, { halfW: 0.36, height: 0.9 });
      break;
    case 'topf': {
      mesh(cyl(0.32, 0.24, 0.52, 16), M('#c96f45'), 0, 0.26, 0, g);
      for (let k = 0; k < 6; k++) mesh(sph(0.24, 10, 8), M(k % 2 ? '#4caf50' : '#388e3c'), Math.cos(k) * 0.16, 0.78 + (k % 2) * 0.12, Math.sin(k) * 0.12, g);
      mesh(sph(0.1, 8, 6), M('#e91e63'), 0, 1.0, 0.12, g);
      Object.assign(o, { halfW: 0.36, height: 1.0 });
      break;
    }
    case 'waesche':
      mesh(cyl(0.42, 0.36, 0.6, 18), M('#d7ccc8'), 0, 0.3, 0, g);
      for (let k = 0; k < 4; k++) mesh(sph(0.2, 10, 8), M(['#ffffff', '#90caf9', '#f8bbd0', '#fff59d'][k]), (k - 1.5) * 0.18, 0.62, (k % 2) * 0.1, g);
      Object.assign(o, { halfW: 0.45, height: 0.8 });
      break;

    // ---------- Drunterrutschen ----------
    case 'girlande': {
      for (const s of [-1, 1]) mesh(cyl(0.05, 0.05, 1.9, 8), M('#8d6e63'), s * 0.9, 0.95, 0, g);
      const cols = ['#e53935', '#ffc93c', '#43a047', '#1e88e5', '#8e24aa'];
      for (let k = 0; k < 7; k++) {
        const f = mesh(new THREE.ConeGeometry(0.11, 0.26, 3), M(cols[k % 5]), -0.75 + k * 0.25, 1.25 - Math.sin((k / 6) * Math.PI) * 0.12, 0, g);
        f.rotation.x = Math.PI;
      }
      mesh(box(1.8, 0.02, 0.02), M('#5d4037'), 0, 1.38, 0, g);
      Object.assign(o, { halfW: 0.95, height: 1.4, clear: 1.05 });
      break;
    }
    case 'wagenhoch':
      mesh(box(1.6, 0.06, 0.7), steel, 0, 1.3, 0, g);
      mesh(box(1.64, 0.35, 0.74), M('#ffffff'), 0, 1.15, 0, g);
      for (const sx of [-0.75, 0.75]) mesh(cyl(0.03, 0.03, 1.3, 6), steel, sx, 0.65, 0.3, g);
      for (const sx of [-0.7, 0.7]) mesh(cyl(0.08, 0.08, 0.05, 10), M('#333'), sx, 0.08, 0.32, g).rotation.x = Math.PI / 2;
      mesh(new THREE.SphereGeometry(0.22, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), steel, 0.3, 1.33, 0, g);
      Object.assign(o, { halfW: 0.85, height: 1.4, clear: 0.95 });
      break;
    case 'absperrband':
      for (const s of [-1, 1]) {
        mesh(cyl(0.05, 0.05, 1.0, 8), M('#424242'), s * 0.8, 0.5, 0, g);
        mesh(cyl(0.18, 0.2, 0.06, 12), M('#424242'), s * 0.8, 0.03, 0, g);
      }
      mesh(box(1.6, 0.1, 0.03), M('#e53935'), 0, 0.98, 0, g);
      for (let k = 0; k < 5; k++) mesh(box(0.14, 0.1, 0.035), M('#ffffff'), -0.6 + k * 0.3, 0.98, 0, g);
      Object.assign(o, { halfW: 0.85, height: 1.05, clear: 0.9 });
      break;
    case 'tablett': {
      const p = makePerson({ shirt: '#ffffff', pants: '#212121', hair: '#1b1b1b', role: 'guest' });
      p.position.set(0.9, 0, -1.6);
      p.userData.arms[0].rotation.set(-1.45, 0, -0.4);
      g.add(p);
      const tray = mesh(cyl(0.5, 0.5, 0.04, 20), S('#cfd6dc', { metalness: 0.7 }), -0.1, 1.2, -0.2, g);
      mesh(cyl(0.07, 0.05, 0.3, 10), M('#e0f2f1', { transparent: true, opacity: 0.7 }), 0.15, 0.17, 0, tray);
      mesh(cyl(0.07, 0.05, 0.3, 10), M('#ffe0b2', { transparent: true, opacity: 0.8 }), -0.15, 0.17, 0.1, tray);
      Object.assign(o, { halfW: 0.6, height: 1.3, clear: 1.1 });
      break;
    }
    case 'pfannen':
      for (const s of [-1, 1]) mesh(box(0.08, 2.0, 0.08), M('#5c6b7a'), s * 0.95, 1.0, 0, g);
      mesh(box(2.0, 0.08, 0.08), M('#5c6b7a'), 0, 1.95, 0, g);
      for (let k = 0; k < 4; k++) {
        const x = -0.6 + k * 0.4;
        mesh(cyl(0.01, 0.01, 0.5, 4), M('#333'), x, 1.7, 0, g);
        const pan = mesh(cyl(0.2, 0.17, 0.08, 16), S('#7d8a96', { metalness: 0.7 }), x, 1.38, 0, g);
        pan.rotation.x = Math.PI / 2;
      }
      Object.assign(o, { halfW: 1.0, height: 2.0, clear: 1.1 });
      break;

    // ---------- Doppelsprung ----------
    case 'stuehle':
      for (let k = 0; k < 3; k++) {
        const c = chair(['#8d5b3a', '#a1887f', '#795548'][k]);
        c.position.y = k * 0.78;
        c.rotation.y = (k - 1) * 0.12;
        g.add(c);
      }
      Object.assign(o, { halfW: 0.4, height: 2.5 });
      break;
    case 'torte':
      mesh(box(1.0, 0.06, 0.7), steel, 0, 0.75, 0, g);
      for (const sx of [-0.45, 0.45]) mesh(cyl(0.03, 0.03, 0.75, 6), steel, sx, 0.38, 0.3, g);
      ['#f8bbd0', '#fffde7', '#f8bbd0', '#fffde7'].forEach((c, k) => mesh(cyl(0.45 - k * 0.09, 0.45 - k * 0.09, 0.38, 24), M(c), 0, 0.98 + k * 0.38, 0, g));
      mesh(sph(0.08, 8, 6), M('#e53935'), 0, 2.4, 0, g);
      Object.assign(o, { halfW: 0.55, height: 2.45 });
      break;
    case 'koffertuerme':
      for (let k = 0; k < 3; k++) {
        const s = suitcase(['#c0392b', '#2e86c1', '#16a085'][k], 1.0 - k * 0.12, 0.66);
        s.position.y = k * 0.76;
        s.rotation.y = (k - 1) * 0.1;
        g.add(s);
      }
      Object.assign(o, { halfW: 0.5, height: 2.4 });
      break;

    // ---------- Hochhuepfen ----------
    case 'stufen':
      for (let k = 0; k < 3; k++) {
        mesh(box(0.5, 0.4 * (k + 1), 1.4), M('#bcaaa4'), -1.25 + k * 0.5, 0.2 * (k + 1), 0, g);
        mesh(box(0.5, 0.4 * (k + 1), 1.4), M('#bcaaa4'), 1.25 - k * 0.5, 0.2 * (k + 1), 0, g);
      }
      mesh(box(1.0, 1.2, 1.4), M('#a1887f'), 0, 0.6, 0, g);
      Object.assign(o, { halfW: 1.5, height: 1.2, top: [-0.5, 0.5] });
      break;
    case 'theke':
      mesh(box(2.4, 1.2, 1.2), M('#8d5b3a'), 0, 0.6, 0, g);
      mesh(box(2.5, 0.1, 1.3), M('#e9d8b8'), 0, 1.25, 0, g);
      mesh(sph(0.13, 12, 8), S('#d4a94a', { metalness: 0.9 }), 0.7, 1.38, -0.3, g);
      Object.assign(o, { halfW: 1.2, height: 1.3, top: [-1.0, 1.0] });
      break;
    case 'tritt':
      mesh(box(0.7, 0.45, 0.8), M('#e53935'), -0.35, 0.22, 0, g);
      mesh(box(0.7, 0.9, 0.8), M('#c62828'), 0.35, 0.45, 0, g);
      Object.assign(o, { halfW: 0.7, height: 0.9, top: [0.1, 0.6] });
      break;

    // ---------- bewegliche Hindernisse ----------
    case 'rollwagen': {
      const cart = new THREE.Group();
      mesh(box(1.1, 0.06, 0.7), steel, 0, 0.85, 0, cart);
      mesh(box(1.1, 0.06, 0.7), steel, 0, 0.35, 0, cart);
      for (const sx of [-0.5, 0.5]) for (const sz of [-0.3, 0.3]) mesh(cyl(0.025, 0.025, 0.85, 6), steel, sx, 0.47, sz, cart);
      mesh(new THREE.SphereGeometry(0.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), steel, 0, 0.88, 0, cart);
      g.add(cart);
      o.anim = (t) => {
        cart.position.z = Math.sin(t * 1.3) * 2.6; // rollt quer ueber die Bahn
      };
      o.isOpen = (t) => Math.abs(Math.sin(t * 1.3) * 2.6) > 1.6;
      Object.assign(o, { halfW: 0.6, height: 0.9 });
      break;
    }
    case 'drehtuer': {
      mesh(cyl(1.3, 1.3, 0.12, 24), M('#8d6e63'), 0, 3.0, 0, g);
      mesh(cyl(1.3, 1.3, 0.04, 24), M('#cfd8dc'), 0, 0.02, 0, g);
      const rot = new THREE.Group();
      rot.position.y = 1.5;
      for (let k = 0; k < 4; k++) {
        const pnl = mesh(box(0.04, 2.9, 1.2), new THREE.MeshLambertMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.45 }), 0, 0, 0.6, rot);
        pnl.position.set(Math.sin((k * Math.PI) / 2) * 0.6, 0, Math.cos((k * Math.PI) / 2) * 0.6);
        pnl.rotation.y = (k * Math.PI) / 2;
      }
      g.add(rot);
      o.anim = (t) => (rot.rotation.y = t * 1.2);
      o.isOpen = (t) => Math.abs(Math.sin(t * 1.2 * 2)) < 0.35;
      Object.assign(o, { halfW: 1.3, height: 3.0 });
      break;
    }
    case 'schwingtuer': {
      mesh(box(0.15, 2.6, 0.15), M('#9aa7b1'), 0, 1.3, -1.3, g);
      const door = new THREE.Group();
      door.position.set(0, 0, -1.3);
      mesh(box(0.08, 2.0, 2.5), M('#b0bec5'), 0, 1.15, 1.25, door);
      mesh(new THREE.CircleGeometry(0.25, 16), M('#cfe8ff'), 0.05, 1.6, 1.25, door).rotation.y = Math.PI / 2;
      g.add(door);
      o.anim = (t) => (door.rotation.y = (Math.sin(t * 1.6) * 0.5 + 0.5) * 1.4);
      o.isOpen = (t) => Math.sin(t * 1.6) * 0.5 + 0.5 > 0.75;
      Object.assign(o, { halfW: 0.6, height: 2.2 });
      break;
    }
    case 'mopp': {
      const mop = new THREE.Group();
      mesh(cyl(0.025, 0.025, 1.6, 6), M('#8d6e63'), 0, 0.85, 0, mop);
      mesh(box(0.5, 0.12, 0.25), M('#90a4ae'), 0, 0.08, 0, mop);
      g.add(mop);
      mesh(cyl(0.3, 0.25, 0.5, 16), M('#f2c200'), 1.2, 0.25, -1.2, g);
      o.anim = (t) => {
        mop.position.z = Math.sin(t * 1.5) * 2.2;
        mop.rotation.x = Math.cos(t * 1.5) * 0.3;
      };
      o.isOpen = (t) => Math.abs(Math.sin(t * 1.5) * 2.2) > 1.3;
      Object.assign(o, { halfW: 0.35, height: 1.6 });
      break;
    }

    // ---------- Luecken ----------
    case 'luke': {
      const hole = mesh(new THREE.PlaneGeometry(1.8, 1.6), new THREE.MeshBasicMaterial({ color: '#1b1410' }), 0, 0.02, 0, g);
      hole.rotation.x = -Math.PI / 2;
      mesh(box(1.9, 0.06, 0.08), M('#795548'), 0, 0.03, 0.82, g);
      mesh(box(1.9, 0.06, 0.08), M('#795548'), 0, 0.03, -0.82, g);
      const lid = mesh(box(1.8, 0.06, 1.6), M('#8d6e63'), 0, 0.8, -1.6, g);
      lid.rotation.x = -1.2;
      const s = warnSign('Vorsicht|Luke');
      s.position.set(1.4, 0, -0.9);
      g.add(s);
      Object.assign(o, { halfW: 0.9, height: 0 });
      break;
    }
    case 'pfuetze': {
      const p = mesh(new THREE.CircleGeometry(1, 28), M('#6fb8e6', { transparent: true, opacity: 0.8 }), 0, 0.02, 0, g);
      p.rotation.x = -Math.PI / 2;
      p.scale.set(1.0, 0.75, 1);
      const s = warnSign('Rutsch-|gefahr');
      s.position.set(0.6, 0, -1.1);
      g.add(s);
      Object.assign(o, { halfW: 1.0, height: 0 });
      break;
    }

    // ---------- Boss-Hindernisse ----------
    case 'riesencloche': {
      mesh(cyl(1.7, 1.7, 0.08, 32), S('#dfe4e8', { metalness: 0.85, roughness: 0.2 }), 0, 0.04, 0, g);
      const dome = new THREE.Group();
      mesh(new THREE.SphereGeometry(1.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), S('#e3e8ec', { metalness: 0.9, roughness: 0.15 }), 0, 0, 0, dome);
      mesh(sph(0.2, 12, 8), S('#d4a94a', { metalness: 0.9 }), 0, 1.65, 0, dome);
      g.add(dome);
      o.openAnim = (k) => {
        dome.position.y = k * 3.2;
        dome.rotation.z = -k * 0.25;
      };
      Object.assign(o, { halfW: 1.7, height: 1.8 });
      break;
    }
    case 'chefkoch': {
      const p = makePerson({ role: 'chef', pants: '#2b2b2b', hair: '#3b2a1e' });
      p.scale.setScalar(1.25);
      g.add(p);
      p.userData.arms[0].rotation.set(0, 0, 1.2);
      p.userData.arms[1].rotation.set(0, 0, -1.2);
      o.openAnim = (k) => {
        p.position.z = -k * 3.2;
        p.userData.arms[0].rotation.z = 1.2 * (1 - k);
        p.userData.arms[1].rotation.z = -1.2 * (1 - k);
      };
      Object.assign(o, { halfW: 0.7, height: 4 });
      break;
    }
    case 'aufzug':
    default: {
      const frame = S('#b0bec5', { metalness: 0.7, roughness: 0.3 });
      mesh(box(0.3, 3.4, 0.3), frame, 0, 1.7, 1.6, g);
      mesh(box(0.3, 3.4, 0.3), frame, 0, 1.7, -1.6, g);
      mesh(box(0.3, 0.4, 3.5), frame, 0, 3.4, 0, g);
      const doorMat = S('#cfd8dc', { metalness: 0.8, roughness: 0.25 });
      const dl = mesh(box(0.12, 3.2, 1.6), doorMat, 0, 1.6, 0.78, g);
      const dr = mesh(box(0.12, 3.2, 1.6), doorMat, 0, 1.6, -0.78, g);
      mesh(new THREE.PlaneGeometry(1.2, 0.4), new THREE.MeshBasicMaterial({ map: signTexture('▲ Aufzug', { w: 256, h: 80, bg: '#263238', font: 'bold 36px sans-serif' }) }), -0.2, 3.85, 0, g).rotation.y = -Math.PI / 2;
      o.openAnim = (k) => {
        dl.position.z = 0.78 + k * 1.5;
        dr.position.z = -0.78 - k * 1.5;
      };
      Object.assign(o, { halfW: 0.3, height: 3.4 });
      break;
    }
  }

  // Leuchtring und Fragezeichen, wenn die Station dran ist
  const ring = new THREE.Mesh(new THREE.RingGeometry(o.halfW + 0.35, o.halfW + 0.6, 40), new THREE.MeshBasicMaterial({ color: '#ffc93c', transparent: true, opacity: 0, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  g.add(ring);
  const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: questionTexture(), transparent: true, opacity: 0, depthWrite: false }));
  q.scale.set(0.9, 0.9, 1);
  q.position.y = Math.min(4, Math.max(o.height, 1) + 1.0);
  g.add(q);
  if (o.height > 0) blobShadow(g, 0, 0, o.halfW + 0.1, 0.15);

  let active = false;
  let done = false;
  o.setActive = (v) => (active = v);
  o.setDone = () => {
    done = true;
    active = false;
  };
  o.open = () => (o.openTarget = 1);
  o.update = (t, dt) => {
    o.anim?.(t);
    if (o.openAnim) {
      o.opened += (o.openTarget - o.opened) * Math.min(1, dt * 2.2);
      o.openAnim(o.opened);
    }
    ring.material.opacity = active ? 0.55 + Math.sin(t * 5) * 0.3 : done ? 0 : 0;
    q.material.opacity = active ? 1 : 0;
    q.position.y = Math.min(4, Math.max(o.height, 1) + 1.0) + Math.sin(t * 3) * 0.08;
  };
  return o;
}

function questionTexture() {
  if (!questionTexture.tex) {
    questionTexture.tex = canvasTex(128, 128, (g) => {
      g.fillStyle = '#ffc93c';
      g.beginPath();
      g.arc(64, 64, 58, 0, Math.PI * 2);
      g.fill();
      g.lineWidth = 8;
      g.strokeStyle = '#ffffff';
      g.stroke();
      g.fillStyle = '#3b2a00';
      g.font = 'bold 80px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('?', 64, 70);
    });
  }
  return questionTexture.tex;
}

// --- Kaese auf dem Silbertablett --------------------------------------------------------------------------------
export function makeCheese(scale = 1, spec = null) {
  const g = new THREE.Group();
  if (spec && spec.shape !== 'wedge') return makeCheeseShape(scale, spec);
  // Keil: Dreieck zeigt zur Kamera, Loecher auf der Vorderseite
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(1.6, 0);
  shape.lineTo(1.6, 0.95);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.8, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
  geo.translate(-0.8, 0, -0.4);
  const gold = new THREE.MeshStandardMaterial({ color: spec?.color || '#ffcf3f', emissive: '#a06a00', emissiveIntensity: spec ? 0.15 : 0.35, roughness: 0.35, metalness: spec ? 0.05 : 0.25 });
  const wedge = mesh(geo, gold, 0, 0, 0, g);
  const holeMat = new THREE.MeshStandardMaterial({ color: spec?.rind || '#e0a526', roughness: 0.6 });
  for (const [x, y, r] of [[0.42, 0.36, 0.12], [0.02, 0.2, 0.08], [0.62, 0.68, 0.08], [-0.28, 0.1, 0.05], [0.25, 0.08, 0.05]]) {
    mesh(new THREE.CircleGeometry(r, 18), holeMat, x, y, 0.462, g);
  }
  // Loecher an der rechten Seite
  for (const [y, z, r] of [[0.5, 0.1, 0.1], [0.2, -0.22, 0.07]]) {
    const h = mesh(new THREE.CircleGeometry(r, 16), holeMat, 0.852, y, z, g);
    h.rotation.y = Math.PI / 2;
  }
  g.scale.setScalar(scale);
  g.userData.wedge = wedge;
  return g;
}

// Kaese je Welt: Laib (Gouda, Allgaeuer), runder Weichkaese (Camembert, Brie), Block (Cheddar, Tilsiter)
function makeCheeseShape(scale, spec) {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.45, emissive: '#5a3a00', emissiveIntensity: 0.08 });
  const rind = new THREE.MeshStandardMaterial({ color: spec.rind, roughness: 0.6 });
  let main;
  if (spec.shape === 'wheel') {
    main = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.6, 32, 1, false, 0.6, Math.PI * 2 - 1.2), rind, 0, 0.3, 0, g);
    const cut = mesh(new THREE.PlaneGeometry(0.85, 0.6), body, 0, 0.3, 0, g);
    cut.rotation.y = 0.6 - Math.PI / 2;
    cut.position.set(Math.sin(0.6) * 0.42, 0.3, Math.cos(0.6) * 0.42);
    const cut2 = mesh(new THREE.PlaneGeometry(0.85, 0.6), body, 0, 0.3, 0, g);
    cut2.rotation.y = -0.6 + Math.PI / 2;
    cut2.position.set(Math.sin(-0.6) * 0.42, 0.3, Math.cos(-0.6) * 0.42);
    if (spec.holes) for (const [x, y] of [[0.2, 0.25], [-0.15, 0.4]]) mesh(new THREE.CircleGeometry(0.06, 12), rind, x, y, 0.85, g);
  } else if (spec.shape === 'round') {
    main = mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.35, 32), rind, 0, 0.18, 0, g);
    mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.02, 32), body, 0, 0.36, 0, g);
  } else {
    main = mesh(box(1.1, 0.6, 0.8), body, 0, 0.3, 0, g);
    mesh(box(1.12, 0.08, 0.82), rind, 0, 0.6, 0, g);
  }
  g.scale.setScalar(scale);
  g.userData.wedge = main;
  return g;
}

// Der grosse goldene Kaeselaib fuer Level 5
function makeCheeseWheel(scale = 1) {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: '#ffcf3f', emissive: '#a06a00', emissiveIntensity: 0.45, roughness: 0.3, metalness: 0.35 });
  const rind = new THREE.MeshStandardMaterial({ color: '#e2a41c', emissive: '#7a4a00', emissiveIntensity: 0.3, roughness: 0.35, metalness: 0.4 });
  const wheel = mesh(new THREE.CylinderGeometry(1.25, 1.25, 1.0, 40), rind, 0, 0.5, 0, g);
  mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.02, 40), gold, 0, 1.01, 0, g);
  for (const [x, z, r] of [[0.4, 0.3, 0.14], [-0.5, -0.2, 0.1], [0.1, -0.6, 0.12], [-0.2, 0.55, 0.08]]) {
    const h = mesh(new THREE.CircleGeometry(r, 16), new THREE.MeshStandardMaterial({ color: '#c98a10' }), x, 1.025, z, g);
    h.rotation.x = -Math.PI / 2;
  }
  g.scale.setScalar(scale);
  g.userData.wedge = wheel;
  return g;
}

// Zielbogen fuer Uebungsrunden (ohne Kaese)
function buildFinishArch(root, x) {
  const g = new THREE.Group();
  for (const z of [-1.6, 1.6]) mesh(cyl(0.12, 0.12, 3.6, 10), M('#c0504d'), 0, 1.8, z, g);
  mesh(box(0.3, 0.8, 3.6), M('#c0504d'), 0, 3.7, 0, g);
  const s = mesh(new THREE.PlaneGeometry(3.4, 0.7), new THREE.MeshBasicMaterial({ map: signTexture('Geschafft!', { bg: '#c0504d', w: 512, h: 110, font: 'bold 64px Nunito, sans-serif' }) }), 0, 3.7, 0, g);
  s.rotation.y = -Math.PI / 2;
  s.position.x = -0.16;
  g.position.set(x, 0, 0);
  root.add(g);
}

// WiSo-Welt: Fassaden im Wirtschaftsviertel (Rathaus, Bank, IHK, Buerohaus)
function buildStreetFacades(root, r) {
  const g = new THREE.Group();
  const defs = [
    { x: -20, w: 16, h: 16, col: '#e9dcc0', sign: 'Rathaus', signCol: '#7b2d2d', tower: true },
    { x: -2, w: 12, h: 12, col: '#dde4ea', sign: 'Bank', signCol: '#1e3a5f', columns: true },
    { x: 14, w: 14, h: 14, col: '#e8eef5', sign: 'IHK', signCol: '#2f5d8a' },
    { x: 30, w: 12, h: 18, col: '#cfd8dc', sign: 'Büros', signCol: '#455a64' },
  ];
  for (const d of defs) {
    mesh(box(d.w, d.h, 2), M(d.col), d.x, d.h / 2, 0, g);
    mesh(box(d.w + 0.6, 0.6, 2.6), M('#8d7b5f'), d.x, d.h + 0.3, 0, g);
    for (let row = 0; row < Math.floor(d.h / 4) - 1; row++)
      for (let col = 0; col < Math.floor(d.w / 3.2); col++)
        mesh(box(1.6, 2.2, 0.2), r() < 0.45 ? M('#ffe7a3', { emissive: '#ffcf6b', emissiveIntensity: 0.3 }) : M('#8fb3cf'), d.x - d.w / 2 + 1.8 + col * 3.2, 5 + row * 4, 1.05, g);
    mesh(box(3, 4, 0.3), M('#5d4037'), d.x, 2, 1.1, g);
    mesh(new THREE.PlaneGeometry(Math.min(d.w - 2, 9), 1.5), new THREE.MeshBasicMaterial({ map: signTexture(d.sign, { bg: d.signCol, fg: '#ffffff', w: 512, h: 96, font: 'bold 64px Nunito, sans-serif' }) }), d.x, 5.4, 1.2, g);
    if (d.columns) for (let k = -2; k <= 2; k++) mesh(cyl(0.35, 0.4, 4.5, 12), M('#f5f5f5'), d.x + k * 2.2, 2.25, 1.8, g);
    if (d.tower) {
      mesh(box(4, 8, 4), M(d.col), d.x, d.h + 4, -1, g);
      mesh(new THREE.CircleGeometry(1.2, 24), M('#ffffff'), d.x, d.h + 5, 1.05, g);
      mesh(new THREE.ConeGeometry(3, 3, 4), M('#5d4037'), d.x, d.h + 9.5, -1, g).rotation.y = Math.PI / 4;
    }
  }
  g.position.set(0, 0, -30);
  root.add(g);
}

// --- Welt aufbauen -----------------------------------------------------------------------------------------------
// layout: { worldId, level (1–5 oder null), final (Level 5 im Story-Modus), practice, seed,
//           stations: [{ area, kind }], cheese: { shape, color, rind, holes } }
export const STATION_SPACING = 12;
const FIRST_X = 26;

const DAYTIME = [
  { sky: '#bfe3ff', sun: '#fff1d6', sunI: 1.6, hemi: 1.15 }, // Level 1 Morgen
  { sky: '#a9dcff', sun: '#fff6e0', sunI: 1.7, hemi: 1.2 }, // Level 2 Vormittag
  { sky: '#9fd0ff', sun: '#ffffff', sunI: 1.75, hemi: 1.2 }, // Level 3 Mittag
  { sky: '#f6c58f', sun: '#ffd2a1', sunI: 1.45, hemi: 1.05 }, // Level 4 Nachmittag
  { sky: '#5b5f8f', sun: '#ffb27a', sunI: 0.9, hemi: 0.85 }, // Level 5 Abend mit Festbeleuchtung
];

export function buildWorld(scene, layout) {
  const r = rnd(layout.seed || 1);
  const wiso = layout.worldId === 'WISO';
  const root = new THREE.Group();
  scene.add(root);
  const updaters = [];
  const people = [];
  const doors = [];
  const areas = [];
  const steamers = [];
  const windows = [];

  // Licht und Tageszeit (je Level)
  const day = DAYTIME[Math.min(4, Math.max(0, (layout.level || 3) - 1))];
  const hemi = new THREE.HemisphereLight('#fff6e5', '#9a8064', day.hemi);
  const sun = new THREE.DirectionalLight(day.sun, day.sunI);
  sun.position.set(-8, 20, 14);
  root.add(hemi, sun, sun.target);
  const skyCol = new THREE.Color(day.sky);
  scene.background = skyCol;
  if (scene.fog) scene.fog.color.copy(skyCol);
  const evening = layout.level === 5;

  // ---- Stationen und Abschnitte ----
  const n = layout.stations.length;
  const stationX = layout.stations.map((_, i) => FIRST_X + i * STATION_SPACING);
  const lastX = stationX[n - 1] ?? FIRST_X;
  const segs = [{ area: wiso ? 'street' : 'park', x0: -40, x1: FIRST_X - 7 }];
  layout.stations.forEach((st, i) => {
    const last = segs[segs.length - 1];
    if (last.area === st.area && i > 0) return;
    const x0 = i === 0 ? FIRST_X - 7 : (stationX[i - 1] + stationX[i]) / 2;
    last.x1 = x0;
    segs.push({ area: st.area, x0, x1: x0 + 1 });
  });
  const hallX0 = lastX + 7;
  segs[segs.length - 1].x1 = hallX0;
  const gateX = layout.final ? hallX0 + 7 : null;
  const cheeseX = layout.final ? gateX + 9 : hallX0 + 8;
  const endX = cheeseX + 12;
  segs.push({ area: 'hall', x0: hallX0, x1: endX + 40 });

  // ---- Himmel, Wolken, Fassade ----
  const clouds = new THREE.Group();
  root.add(clouds);
  for (let cx = -60; cx < endX + 80; cx += 26 + r() * 20) {
    const c = new THREE.Group();
    for (let i = 0; i < 4; i++) mesh(sph(2 + r() * 1.6, 12, 8), M('#ffffff', { transparent: true, opacity: evening ? 0.5 : 0.92 }), i * 2.2, r() * 0.8, 0, c);
    c.position.set(cx, 14 + r() * 8, -60 - r() * 10);
    c.userData.speed = 0.4 + r() * 0.5;
    clouds.add(c);
  }
  if (wiso) buildStreetFacades(root, r);
  else buildHotelFacade(root, r);

  // ---- Abschnitte bauen ----
  for (const seg of segs) {
    const pal = PAL[seg.area] || PAL.office;
    const len = seg.x1 - seg.x0;
    const cx = (seg.x0 + seg.x1) / 2;
    const outdoor = seg.area === 'park' || seg.area === 'street';
    const floorMat = surface(pal.floor, [len / 4, 3]);
    const floor = mesh(new THREE.PlaneGeometry(len, outdoor ? 120 : 26), floorMat, cx, 0, outdoor ? -50 : 7.9, root);
    floor.rotation.x = -Math.PI / 2;
    if (outdoor) {
      const front = mesh(new THREE.PlaneGeometry(len, 20), M(seg.area === 'street' ? '#b0aaa0' : '#7fb85e'), cx, -0.01, 12, root);
      front.rotation.x = -Math.PI / 2;
      const path = mesh(new THREE.PlaneGeometry(len, 2.2), M(pal.lane), cx, 0.01, 0, root);
      path.rotation.x = -Math.PI / 2;
    } else {
      if (pal.lane) {
        const runner = mesh(new THREE.PlaneGeometry(len, 1.6), M(pal.lane), cx, 0.012, 0, root);
        runner.rotation.x = -Math.PI / 2;
      }
      const wallMat = surface(pal.wall, [len / 6, 3.6]);
      mesh(new THREE.PlaneGeometry(len, 16), wallMat, cx, 8, WALL_Z, root);
      mesh(box(len, 0.5, 0.4), M(pal.trim), cx, 15.75, WALL_Z + 0.2, root);
      mesh(box(len, 0.5, 0.15), M(pal.trim), cx, 0.25, WALL_Z + 0.08, root);
      mesh(box(len, 0.12, 0.12), M(pal.trim), cx, 6.2, WALL_Z + 0.08, root);
      mesh(box(0.4, 16, 0.6), M(pal.trim), seg.x0, 8, WALL_Z + 0.3, root);
      if (evening) fairyLights(seg.x0, seg.x1);
    }
    areas.push({ area: seg.area, name: AREAS_NAME[seg.area] || seg.area, x0: seg.x0, x1: seg.x1 });
    decorate(seg);
    if (!outdoor) addDoor(seg.x0, seg.area === 'hall' ? 'Festsaal' : AREAS_NAME[seg.area] || '');
  }

  // ---- Hindernisse an den Stationen ----
  const obstacles = layout.stations.map((st, i) => {
    const o = makeObstacle(st.kind, st.area, i, layout.seed || 1);
    o.x = stationX[i];
    o.group.position.set(o.x, 0, 0);
    root.add(o.group);
    return o;
  });

  // ---- Ziel: Kaese (Level 1–4), grosser Kaese hinter dem Tor (Level 5), Zielbogen (Uebung) ----
  const gate = layout.final ? buildGate(root, gateX) : null;
  const pedestal = new THREE.Group();
  pedestal.position.set(cheeseX, 0, -0.6);
  root.add(pedestal);
  let cheese = null;
  const sparkles = [];
  if (layout.practice) {
    buildFinishArch(root, cheeseX);
  } else {
    mesh(cyl(0.9, 1.1, 0.3, 24), M('#f4efe6'), 0, 0.15, 0, pedestal);
    mesh(cyl(0.6, 0.7, 1.2, 24), M('#fbf7ef'), 0, 0.9, 0, pedestal);
    mesh(cyl(0.95, 0.85, 0.2, 24), M('#f4efe6'), 0, 1.6, 0, pedestal);
    mesh(cyl(1.15, 1.05, 0.06, 32), S('#e3e8ec', { metalness: 0.9, roughness: 0.15 }), 0, 1.74, 0, pedestal);
    cheese = layout.final ? makeCheeseWheel(1.1) : makeCheese(0.95, layout.cheese);
    cheese.position.y = 1.78;
    pedestal.add(cheese);
    const glow = new THREE.PointLight('#ffd36b', layout.final ? 5 : 3, 14, 1.6);
    glow.position.set(0, 3.5, 1.5);
    pedestal.add(glow);
    for (let i = 0; i < (layout.final ? 18 : 10); i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkleTexture(), color: '#fff1a8', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      sp.userData = { a: (i / 14) * Math.PI * 2, rr: 1.4 + r() * 0.6, h: 2.2 + r() * 1.4, s: 0.6 + r() * 0.8 };
      sp.scale.setScalar(0.35);
      pedestal.add(sp);
      sparkles.push(sp);
    }
    blobShadow(root, cheeseX, -0.6, 1.2, 0.2);
  }

  // ---- Effekte: Staub, Tempo-Linien, Konfetti ----
  const particles = [];
  const dustTex = canvasTex(64, 64, (g) => {
    const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, 'rgba(255,255,255,0.9)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
  });
  function dust(px, count = 6) {
    for (let i = 0; i < count; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dustTex, color: '#d8ccb8', transparent: true, depthWrite: false }));
      sp.position.set(px + (Math.random() - 0.5) * 0.6, 0.15, (Math.random() - 0.5) * 0.5);
      sp.scale.setScalar(0.3);
      root.add(sp);
      particles.push({ obj: sp, life: 0.6, max: 0.6, vx: (Math.random() - 0.5) * 1.5, vy: 0.6 + Math.random() * 0.4, grow: 1.4, kind: 'dust' });
    }
  }
  const lineGeo = new THREE.PlaneGeometry(0.7, 0.04);
  function speedLines(px, py) {
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(lineGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, depthWrite: false }));
      m.position.set(px - 0.6 - Math.random() * 0.4, py + 0.1 + i * 0.18, 0.4);
      root.add(m);
      particles.push({ obj: m, life: 0.35, max: 0.35, vx: -3, vy: 0, grow: 0, kind: 'line' });
    }
  }
  const confettiGeo = new THREE.PlaneGeometry(0.14, 0.08);
  function confetti(px, count = 160) {
    const colors = ['#e53935', '#ffc93c', '#43a047', '#1e88e5', '#8e24aa', '#ff7043'];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(confettiGeo, new THREE.MeshBasicMaterial({ color: colors[i % colors.length], side: THREE.DoubleSide }));
      m.position.set(px + (Math.random() - 0.5) * 8, 6 + Math.random() * 3, (Math.random() - 0.5) * 4);
      root.add(m);
      particles.push({ obj: m, life: 5, max: 5, vx: (Math.random() - 0.5) * 1.2, vy: -1.2 - Math.random(), spin: Math.random() * 8, kind: 'confetti' });
    }
  }

  // ---- Update pro Frame ----
  function update(t, dt, mouseX) {
    for (const c of clouds.children) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > endX + 80) c.position.x = -60;
    }
    for (const o of obstacles) if (Math.abs(o.x - mouseX) < 30) o.update(t, dt);
    for (const d of doors) {
      const target = mouseX > d.x - 5 ? 1 : 0;
      d.open += (target - d.open) * Math.min(1, dt * 3);
      d.pivot.rotation.y = d.open * (Math.PI / 2 - 0.05);
    }
    for (const p of people) {
      if (Math.abs(p.group.position.x - mouseX) > 40) continue;
      const u = p.group.userData;
      let moving = false;
      if (p.walk) {
        p.group.position.x += p.dir * p.speed * dt;
        if (p.group.position.x > p.max) p.dir = -1;
        if (p.group.position.x < p.min) p.dir = 1;
        p.group.rotation.y = p.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        moving = true;
      }
      animatePerson(p.group, t + p.phase, moving);
      if (u.role === 'typing' || u.role === 'chef') p.group.rotation.y = 0;
    }
    for (const st of steamers) {
      if (Math.abs(st.x - mouseX) > 30) continue;
      st.t += dt;
      if (st.t > st.every) {
        st.t = 0;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dustTex, color: '#ffffff', transparent: true, opacity: 0.6, depthWrite: false }));
        sp.position.set(st.x + (Math.random() - 0.5) * 0.3, st.y, st.z);
        sp.scale.setScalar(0.4);
        root.add(sp);
        particles.push({ obj: sp, life: 2.2, max: 2.2, vx: (Math.random() - 0.5) * 0.3, vy: 0.9, grow: 0.8, kind: 'steam' });
      }
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.obj.position.x += p.vx * dt;
      p.obj.position.y += p.vy * dt;
      if (p.kind === 'confetti') {
        p.obj.rotation.x += p.spin * dt;
        p.obj.rotation.y += p.spin * 0.7 * dt;
        if (p.obj.position.y < 0.05) p.obj.position.y = 0.05;
      } else {
        p.obj.scale.addScalar(p.grow * dt);
        p.obj.material.opacity = Math.max(0, p.life / p.max) * (p.kind === 'steam' ? 0.5 : 0.8);
      }
      if (p.life <= 0) {
        root.remove(p.obj);
        p.obj.material.dispose();
        particles.splice(i, 1);
      }
    }
    sparkles.forEach((sp) => {
      const u = sp.userData;
      const a = u.a + t * 0.6;
      sp.position.set(Math.cos(a) * u.rr, u.h + Math.sin(t * u.s * 3) * 0.2, Math.sin(a) * u.rr * 0.6);
      sp.material.opacity = 0.5 + Math.sin(t * 4 + u.a * 3) * 0.5;
    });
    if (cheese) cheese.rotation.y = Math.sin(t * 0.8) * 0.25;
    gate?.update(dt);
    updaters.forEach((f) => f(t, dt));
  }

  function dispose() {
    scene.remove(root);
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose?.();
      if (o.material)
        [].concat(o.material).forEach((m) => {
          if (m.map && m.map !== sparkleTexture.tex && m.map !== questionTexture.tex) m.map.dispose();
          m.dispose();
        });
    });
    geoCache.clear();
    matCache.clear();
  }

  return { root, obstacles, areas, stationX, gateX, cheeseX, endX, cheese, pedestal, gate, dust, speedLines, confetti, update, dispose };

  // ======================================================================================
  // lokale Bau-Funktionen
  // ======================================================================================
  function fairyLights(x0, x1) {
    const cols = ['#ffd54f', '#ff8a65', '#81d4fa', '#aed581', '#f48fb1'];
    for (let x = x0 + 0.5; x < x1; x += 0.9) {
      const k = Math.floor((x - x0) / 0.9);
      const y = 6.9 - Math.abs(Math.sin(((x - x0) / 6) * Math.PI)) * 0.5;
      mesh(sph(0.08, 6, 4), new THREE.MeshBasicMaterial({ color: cols[k % cols.length] }), x, y, WALL_Z + 0.3, root);
    }
  }

  function addDoor(dx, label) {
    const frame = M('#7a5230');
    mesh(box(0.35, 4.2, 0.35), frame, dx, 2.1, FRONT_Z, root);
    mesh(box(0.35, 0.35, FRONT_Z - WALL_Z + 0.35), frame, dx, 4.2, (FRONT_Z + WALL_Z) / 2, root);
    const pivot = new THREE.Group();
    pivot.position.set(dx, 0, WALL_Z + 0.15);
    const leafLen = FRONT_Z - WALL_Z - 0.4;
    mesh(box(0.1, 3.9, leafLen), new THREE.MeshLambertMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.32 }), 0, 1.98, leafLen / 2, pivot);
    mesh(box(0.14, 0.14, leafLen), frame, 0, 3.9, leafLen / 2, pivot);
    mesh(box(0.14, 0.14, leafLen), frame, 0, 0.1, leafLen / 2, pivot);
    mesh(box(0.14, 3.9, 0.14), frame, 0, 1.98, leafLen, pivot);
    root.add(pivot);
    doors.push({ x: dx, pivot, open: 0 });
    // Schild an der Rueckwand
    if (!label) return;
    const plate = mesh(new THREE.PlaneGeometry(5.2, 1.3), new THREE.MeshBasicMaterial({ map: signTexture(label, { w: 640, h: 160, bg: '#2b2420', font: 'bold 54px Nunito, sans-serif' }), transparent: true }), dx + 3.4, 5.3, WALL_Z + 0.05, root);
    plate.renderOrder = 1;
  }

  function decorate(seg) {
    const { area, x0, x1 } = seg;
    const len = x1 - x0;
    const addPerson = (opts, px, pz, walk) => {
      const p = makePerson(opts);
      p.position.set(px, 0, pz);
      root.add(p);
      people.push({ group: p, walk: !!walk, dir: 1, speed: 1.1 + r() * 0.5, min: walk?.[0] ?? px, max: walk?.[1] ?? px, phase: r() * 10 });
      return p;
    };
    const lamp = (lx) => {
      mesh(cyl(0.02, 0.02, 9.6, 6), M('#333'), lx, 11.2, -2.4, root);
      mesh(new THREE.SphereGeometry(0.45, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#f6d28b', { emissive: '#f3b544', emissiveIntensity: 0.5 }), lx, 6.3, -2.4, root).rotation.x = Math.PI;
    };
    const picture = (px, py, w, h) => {
      const tex = canvasTex(128, 96, (g) => {
        g.fillStyle = ['#f7e6c4', '#d7ecf5', '#f4d8d8', '#e2f0d9'][Math.floor(r() * 4)];
        g.fillRect(0, 0, 128, 96);
        for (let i = 0; i < 4; i++) {
          g.fillStyle = ['#e57373', '#64b5f6', '#81c784', '#ffd54f', '#9575cd'][Math.floor(r() * 5)];
          g.beginPath();
          g.arc(r() * 128, 40 + r() * 56, 10 + r() * 26, 0, Math.PI * 2);
          g.fill();
        }
      });
      mesh(box(w + 0.2, h + 0.2, 0.08), M('#b8893d'), px, py, WALL_Z + 0.05, root);
      mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex }), px, py, WALL_Z + 0.1, root);
    };
    const plant = (px, pz, s = 1) => {
      const g = new THREE.Group();
      mesh(cyl(0.35, 0.28, 0.6, 14), M('#d7d2c8'), 0, 0.3, 0, g);
      for (let i = 0; i < 6; i++) mesh(sph(0.3 + r() * 0.15, 10, 8), M(i % 2 ? '#4f9a4a' : '#3e7d3a'), (r() - 0.5) * 0.5, 0.8 + r() * 0.8, (r() - 0.5) * 0.4, g);
      g.position.set(px, 0, pz);
      g.scale.setScalar(s);
      root.add(g);
    };
    const tableWithCloth = (tx, tz, round = false) => {
      const g = new THREE.Group();
      if (round) mesh(cyl(1.3, 1.35, 1.6, 24), M('#ffffff'), 0, 0.8, 0, g);
      else {
        mesh(box(2.4, 0.08, 1.4), M('#ffffff'), 0, 1.6, 0, g);
        mesh(box(2.42, 0.6, 1.42), M('#f4f1ea'), 0, 1.3, 0, g);
        for (const sx of [-1, 1]) mesh(box(0.1, 1.6, 0.1), M('#6d4c41'), sx * 1.0, 0.8, 0, g);
      }
      const top = round ? 1.62 : 1.66;
      mesh(cyl(0.06, 0.05, 0.4, 8), M('#e0f2f1', { transparent: true, opacity: 0.6 }), 0.4, top + 0.2, 0.1, g);
      mesh(cyl(0.2, 0.2, 0.04, 14), M('#ffffff'), -0.4, top + 0.02, 0.2, g);
      mesh(sph(0.16, 10, 8), M(['#e91e63', '#ffc107', '#9c27b0'][Math.floor(r() * 3)]), 0, top + 0.25, -0.2, g);
      g.position.set(tx, 0, tz);
      root.add(g);
      return g;
    };
    const chair = (cx, cz) => {
      const g = new THREE.Group();
      mesh(box(0.8, 0.1, 0.8), M('#8d5b3a'), 0, 1.0, 0, g);
      mesh(box(0.8, 1.2, 0.1), M('#8d5b3a'), 0, 1.6, -0.38, g);
      for (const sx of [-0.35, 0.35]) for (const sz of [-0.35, 0.35]) mesh(box(0.08, 1.0, 0.08), M('#6d4128'), sx, 0.5, sz, g);
      g.position.set(cx, 0, cz);
      root.add(g);
    };

    if (area === 'street') {
      for (let lx = x0 + 6; lx < x1; lx += 10) {
        mesh(cyl(0.07, 0.09, 4.2, 8), M('#37474f'), lx, 2.1, -2.2, root);
        mesh(sph(0.3, 12, 8), M('#fff3c4', { emissive: '#ffd56b', emissiveIntensity: 0.6 }), lx, 4.35, -2.2, root);
      }
      for (let tx = x0 + 3; tx < x1 - 2; tx += 9) {
        const tree = new THREE.Group();
        mesh(cyl(0.2, 0.28, 2.4, 8), M('#7a5634'), 0, 1.2, 0, tree);
        mesh(sph(1.2, 12, 10), M('#5fa04e'), 0, 3, 0, tree);
        tree.position.set(tx, 0, -4.5);
        root.add(tree);
      }
      const bench = new THREE.Group();
      mesh(box(2.2, 0.12, 0.6), M('#a0703f'), 0, 0.75, 0, bench);
      for (const sx of [-0.9, 0.9]) mesh(box(0.1, 0.75, 0.55), M('#444'), sx, 0.37, 0, bench);
      bench.position.set(x0 + 22, 0, -2.6);
      root.add(bench);
      addPerson({ shirt: '#455a64', pants: '#263238', hair: '#3e2723', role: 'guest-case' }, x0 + 30, -3.4, [x0 + 20, x1 - 4]);
      return;
    }
    if (area === 'park') {
      for (let px = x0 + 2; px < x1 - 2; px += 4 + r() * 3) {
        const tree = new THREE.Group();
        mesh(cyl(0.25, 0.35, 2.6, 8), M('#7a5634'), 0, 1.3, 0, tree);
        for (let i = 0; i < 4; i++) mesh(sph(1.1 + r() * 0.5, 12, 10), M(['#5fa04e', '#4c8c3f', '#6fb35a'][i % 3]), (r() - 0.5) * 1.2, 3 + r() * 1.2, (r() - 0.5) * 0.8, tree);
        tree.position.set(px, 0, -4 - r() * 10);
        tree.scale.setScalar(0.9 + r() * 0.5);
        root.add(tree);
      }
      // Baenke, Laternen, Brunnen
      for (const bx of [x0 + 18, x0 + 40]) {
        const b = new THREE.Group();
        mesh(box(2.2, 0.12, 0.6), M('#a0703f'), 0, 0.75, 0, b);
        mesh(box(2.2, 0.5, 0.1), M('#a0703f'), 0, 1.1, -0.3, b);
        for (const sx of [-0.9, 0.9]) mesh(box(0.1, 0.75, 0.55), M('#444'), sx, 0.37, 0, b);
        b.position.set(bx, 0, -2.6);
        root.add(b);
      }
      for (let lx = x0 + 8; lx < x1; lx += 14) {
        mesh(cyl(0.07, 0.09, 4.2, 8), M('#37474f'), lx, 2.1, -2.2, root);
        mesh(sph(0.3, 12, 8), M('#fff3c4', { emissive: '#ffd56b', emissiveIntensity: 0.6 }), lx, 4.35, -2.2, root);
      }
      const fountain = new THREE.Group();
      mesh(cyl(2.2, 2.4, 0.6, 28), M('#d8d2c6'), 0, 0.3, 0, fountain);
      mesh(cyl(2.0, 2.0, 0.05, 28), M('#6fb8e6', { transparent: true, opacity: 0.85 }), 0, 0.58, 0, fountain);
      mesh(cyl(0.3, 0.4, 1.6, 12), M('#d8d2c6'), 0, 1.3, 0, fountain);
      mesh(cyl(0.9, 0.5, 0.25, 20), M('#d8d2c6'), 0, 2.1, 0, fountain);
      fountain.position.set(x0 + 30, 0, -7);
      root.add(fountain);
      steamers.push({ x: x0 + 30, y: 2.3, z: -7, every: 0.12, t: 0 });
      for (let fx = x0 + 4; fx < x1; fx += 7) {
        mesh(box(1.8, 0.2, 0.6), M('#6d8f3f'), fx + 0.5, 0.1, 2.6, root);
        for (let i = 0; i < 5; i++) {
          mesh(cyl(0.02, 0.02, 0.35, 5), M('#4c8c3f'), fx - 0.2 + i * 0.35, 0.35, 2.6, root);
          mesh(sph(0.11, 8, 6), M(['#e91e63', '#ffeb3b', '#ff7043', '#ab47bc', '#ffffff'][i]), fx - 0.2 + i * 0.35, 0.55, 2.6, root);
        }
      }
      addPerson({ shirt: '#e57373', pants: '#455a64', role: 'guest-case' }, x0 + 30, -3.5, [x0 + 22, x1 - 6]);
      return;
    }

    for (let lx = x0 + 6; lx < x1 - 2; lx += 10) lamp(lx);

    if (area === 'lobby') {
      const desk = new THREE.Group();
      mesh(box(6, 2.1, 1.4), M('#8d5b3a'), 0, 1.05, 0, desk);
      mesh(box(6.2, 0.15, 1.6), M('#e9d8b8'), 0, 2.15, 0, desk);
      mesh(new THREE.PlaneGeometry(3, 0.6), new THREE.MeshBasicMaterial({ map: signTexture('Rezeption', { bg: '#c99a3e', w: 384, h: 96, font: 'bold 52px Nunito, sans-serif' }) }), 0, 1.4, 0.71, desk);
      mesh(sph(0.15, 12, 8), S('#d4a94a', { metalness: 0.9 }), 1.8, 2.3, 0.2, desk);
      desk.position.set(x0 + 10, 0, -3.3);
      root.add(desk);
      addPerson({ shirt: '#1e3a8a', pants: '#1e3a8a', hair: '#2b1d14' }, x0 + 10, -4.3);
      // Schluesselbrett
      mesh(box(2.4, 1.6, 0.1), M('#6d4128'), x0 + 15, 3.5, WALL_Z + 0.06, root);
      for (let i = 0; i < 12; i++) mesh(box(0.1, 0.25, 0.04), S('#d4a94a', { metalness: 0.8 }), x0 + 14.1 + (i % 6) * 0.36, 3.85 - Math.floor(i / 6) * 0.6, WALL_Z + 0.13, root);
      for (let px = x0 + 20; px < x1 - 3; px += 13) {
        picture(px, 3.8, 2.2, 1.5);
        const sofa = new THREE.Group();
        mesh(box(3, 0.7, 1.2), M('#3f6b4f'), 0, 0.7, 0, sofa);
        mesh(box(3, 1.0, 0.3), M('#3f6b4f'), 0, 1.3, -0.45, sofa);
        sofa.position.set(px + 5, 0, -3.8);
        root.add(sofa);
        plant(px + 8, -3.9, 1.2);
      }
      addPerson({ shirt: '#ffb74d', pants: '#5d4037', hair: '#c0a060', role: 'guest-case' }, x0 + 18, -2.6, [x0 + 14, x1 - 4]);
    } else if (area === 'restaurant') {
      for (let wx = x0 + 5; wx < x1 - 3; wx += 7) {
        const pane = mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ color: '#bfe3ff' }), wx, 3.6, WALL_Z + 0.03, root);
        windows.push(pane);
        mesh(box(3.5, 0.2, 0.2), M('#ffffff'), wx, 2.0, WALL_Z + 0.1, root);
        mesh(box(3.5, 0.2, 0.2), M('#ffffff'), wx, 5.2, WALL_Z + 0.1, root);
        mesh(box(0.15, 3.4, 0.15), M('#ffffff'), wx, 3.6, WALL_Z + 0.1, root);
        mesh(sph(0.9, 10, 8), M('#5fa04e'), wx - 0.8, 2.7, WALL_Z + 0.02, root).scale.set(1, 0.7, 0.2);
      }
      for (let tx = x0 + 8; tx < x1 - 3; tx += 9) {
        tableWithCloth(tx, -3.2);
        chair(tx - 1.6, -3.2);
        chair(tx + 1.6, -3.2);
        if (r() < 0.6) addPerson({ shirt: ['#7e57c2', '#26a69a', '#ef5350'][Math.floor(r() * 3)], pants: '#37474f', hair: '#4e342e' }, tx + 1.6, -3.9);
      }
      addPerson({ shirt: '#ffffff', pants: '#212121', hair: '#1b1b1b', role: 'waiter' }, x0 + 12, -2.1, [x0 + 6, x1 - 5]);
    } else if (area === 'kitchen') {
      for (let kx = x0 + 4; kx < x1 - 3; kx += 7) {
        const steel = S('#b8c2c9', { metalness: 0.6, roughness: 0.35 });
        mesh(box(6.4, 1.9, 1.4), steel, kx + 3, 0.95, -4.1, root);
        mesh(box(6.6, 0.1, 1.5), S('#dfe5ea', { metalness: 0.7 }), kx + 3, 1.95, -4.1, root);
        mesh(box(6, 1.2, 1.6), steel, kx + 3, 6.2, -4.1, root);
        for (let p = 0; p < 2; p++) {
          const px = kx + 1.6 + p * 2.8;
          mesh(cyl(0.55, 0.5, 0.75, 18), S('#9ea7ad', { metalness: 0.8 }), px, 2.4, -4, root);
          mesh(box(1.4, 0.06, 0.08), M('#333'), px + 0.6, 2.75, -4, root);
          steamers.push({ x: px, y: 2.9, z: -4, every: 0.35 + r() * 0.2, t: r() });
        }
        for (let h = 0; h < 4; h++) mesh(cyl(0.35, 0.35, 0.06, 16), M('#333'), kx + 1 + h * 1.4, 4.5, WALL_Z + 0.15, root).rotation.x = Math.PI / 2;
      }
      addPerson({ role: 'chef', pants: '#2b2b2b', hair: '#3b2a1e' }, x0 + 9.6, -2.9);
      if (len > 30) addPerson({ role: 'chef', pants: '#2b2b2b', hair: '#a1887f' }, x0 + 30.6, -2.9);
    } else if (area === 'banquet') {
      for (let dx = x0 + 3; dx < x1; dx += 6) {
        mesh(cyl(0.6, 0.9, 7.6, 10, 1), M('#7b1f2e'), dx, 3.8, WALL_Z + 0.4, root).scale.set(1, 1, 0.4);
      }
      for (let tx = x0 + 7; tx < x1 - 3; tx += 9) {
        tableWithCloth(tx, -3.1, true);
        const ch = new THREE.Group();
        mesh(sph(0.5, 12, 8), S('#f5d57a', { emissive: '#d4a94a', emissiveIntensity: 0.4, metalness: 0.6 }), 0, 0, 0, ch);
        for (let i = 0; i < 6; i++) mesh(sph(0.14, 8, 6), M('#fff8e1', { emissive: '#ffe082', emissiveIntensity: 0.8 }), Math.cos(i) * 0.8, -0.3, Math.sin(i) * 0.5, ch);
        ch.position.set(tx, 6.6, -2.8);
        root.add(ch);
      }
      addPerson({ shirt: '#ffffff', pants: '#212121', hair: '#5d4037', role: 'waiter' }, x0 + 10, -1.9, [x0 + 5, x1 - 5]);
    } else if (area === 'cafe') {
      const counter = new THREE.Group();
      mesh(box(Math.min(10, len - 6), 2, 1.3), M('#c98c4a'), 0, 1, 0, counter);
      mesh(box(Math.min(10.2, len - 5.8), 0.12, 1.5), M('#f3ede4'), 0, 2.05, 0, counter);
      const mach = new THREE.Group();
      mesh(box(1.4, 1.1, 0.8), S('#b0bec5', { metalness: 0.8 }), 0, 0.55, 0, mach);
      mesh(cyl(0.12, 0.12, 0.3, 10), M('#333'), 0.3, 0.2, 0.45, mach);
      mach.position.set(-2, 2.1, 0);
      counter.add(mach);
      steamers.push({ x: x0 + 8 - 2, y: 3.4, z: -3.6, every: 0.6, t: 0 });
      counter.position.set(x0 + 8, 0, -3.6);
      root.add(counter);
      mesh(new THREE.PlaneGeometry(4.5, 1.8), new THREE.MeshBasicMaterial({ map: canvasTex(512, 200, (g) => {
        g.fillStyle = '#1f2d36';
        g.fillRect(0, 0, 512, 200);
        g.fillStyle = '#ffcc80';
        g.font = 'bold 54px Nunito, sans-serif';
        g.textAlign = 'center';
        g.fillText('Café · Bowls · Burger', 256, 80);
        g.fillStyle = '#80deea';
        g.font = '36px Nunito, sans-serif';
        g.fillText('Kaffee 2,90 · Bowl 8,90', 256, 150);
      }) }), x0 + 8, 4.8, WALL_Z + 0.05, root);
      addPerson({ shirt: '#26a69a', pants: '#3e2723', hair: '#212121' }, x0 + 9.5, -4.5);
      for (let sx = x0 + 16; sx < x1 - 2; sx += 3.5) {
        mesh(cyl(0.45, 0.45, 0.12, 16), M('#e57373'), sx, 1.4, -2.6, root);
        mesh(cyl(0.06, 0.06, 1.4, 8), M('#424242'), sx, 0.7, -2.6, root);
      }
    } else if (area === 'office') {
      for (let dx = x0 + 6; dx < x1 - 3; dx += 10) {
        mesh(box(3.4, 0.12, 1.6), M('#c8a27a'), dx, 1.7, -3.6, root);
        for (const sx of [-1.5, 1.5]) mesh(box(0.1, 1.7, 1.4), M('#8d6e63'), dx + sx, 0.85, -3.6, root);
        mesh(box(1.3, 0.85, 0.08), M('#263238'), dx, 2.3, -4.1, root);
        mesh(new THREE.PlaneGeometry(1.15, 0.7), M('#64b5f6', { emissive: '#1e88e5', emissiveIntensity: 0.6 }), dx, 2.3, -4.05, root);
        addPerson({ shirt: ['#90caf9', '#ce93d8', '#a5d6a7'][Math.floor(r() * 3)], pants: '#37474f', hair: '#3e2723', role: 'typing' }, dx, -4.7);
        const shelf = new THREE.Group();
        mesh(box(2.6, 3.6, 0.6), M('#8d6e63'), 0, 1.8, 0, shelf);
        for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) mesh(box(0.32, 0.8, 0.5), M(['#e53935', '#1e88e5', '#fdd835', '#43a047'][(i + row) % 4]), -1.0 + i * 0.4, 0.75 + row * 1.15, 0.08, shelf);
        shelf.position.set(dx + 5, 0, -4.5);
        root.add(shelf);
      }
      const clock = mesh(new THREE.CircleGeometry(0.7, 28), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (g) => {
        g.fillStyle = '#fff';
        g.beginPath();
        g.arc(64, 64, 62, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#333';
        g.lineWidth = 6;
        g.stroke();
        g.beginPath();
        g.moveTo(64, 64);
        g.lineTo(64, 22);
        g.moveTo(64, 64);
        g.lineTo(94, 64);
        g.stroke();
      }) }), x0 + 3, 5, WALL_Z + 0.05, root);
      clock.renderOrder = 1;
      plant(x1 - 3, -4, 1.3);
    } else if (area === 'storeroom') {
      for (let sx = x0 + 4; sx < x1 - 2; sx += 6) {
        const shelf = new THREE.Group();
        const metal = M('#7d8a96');
        for (const px of [-2.2, 2.2]) mesh(box(0.12, 5, 0.12), metal, px, 2.5, 0, shelf);
        for (let lv = 0; lv < 4; lv++) {
          mesh(box(4.6, 0.1, 1.2), metal, 0, 0.3 + lv * 1.4, 0, shelf);
          for (let i = 0; i < 4; i++) {
            const kind = Math.floor(r() * 3);
            if (kind === 0) mesh(box(0.8, 0.7, 0.8), M('#c49a6c'), -1.6 + i * 1.05, 0.7 + lv * 1.4, 0, shelf);
            else if (kind === 1) mesh(cyl(0.3, 0.3, 0.8, 12), M(['#e53935', '#fdd835', '#43a047'][i % 3]), -1.6 + i * 1.05, 0.75 + lv * 1.4, 0, shelf);
            else mesh(sph(0.45, 10, 8), M('#e8dcc0'), -1.6 + i * 1.05, 0.7 + lv * 1.4, 0, shelf).scale.set(1, 0.75, 0.8);
          }
        }
        shelf.position.set(sx, 0, -4.2);
        root.add(shelf);
      }
      addPerson({ shirt: '#5d4037', pants: '#263238', hair: '#212121', role: 'guest-case' }, x0 + 8, -2.6, [x0 + 4, x1 - 4]);
    } else if (area === 'rathaus') {
      for (let cx = x0 + 3; cx < x1 - 1; cx += 7) {
        mesh(cyl(0.45, 0.5, 6.4, 14), M('#f3efe6'), cx, 3.2, -4.2, root);
        mesh(box(1.2, 0.4, 1.2), M('#d9d0bf'), cx, 6.5, -4.2, root);
      }
      for (const [fx, col] of [[x0 + 5, '#1e3a8a'], [x0 + 6.2, '#2e7d32']]) {
        mesh(cyl(0.04, 0.04, 4, 6), M('#9e9e9e'), fx, 2, -3.8, root);
        mesh(new THREE.PlaneGeometry(0.9, 0.6), M(col, { side: THREE.DoubleSide }), fx + 0.47, 3.6, -3.8, root);
      }
      const desk = new THREE.Group();
      mesh(box(5, 1.9, 1.2), M('#8d7b5f'), 0, 0.95, 0, desk);
      mesh(new THREE.PlaneGeometry(3, 0.6), new THREE.MeshBasicMaterial({ map: signTexture('Bürgerbüro', { bg: '#7b2d2d', w: 384, h: 96, font: 'bold 50px Nunito, sans-serif' }) }), 0, 1.3, 0.61, desk);
      desk.position.set(x0 + 11, 0, -3.4);
      root.add(desk);
      addPerson({ shirt: '#5c6bc0', pants: '#37474f', hair: '#3e2723' }, x0 + 11, -4.4);
      addPerson({ shirt: '#ef6c00', pants: '#455a64', hair: '#212121' }, x0 + 14, -2.4, [x0 + 8, x1 - 3]);
    } else if (area === 'bank') {
      for (let bx = x0 + 5; bx < x1 - 3; bx += 9) {
        mesh(box(4, 1.4, 1.2), M('#1e3a5f'), bx, 0.7, -3.6, root);
        mesh(box(4, 1.4, 0.05), M('#cfe8ff', { transparent: true, opacity: 0.45 }), bx, 2.1, -3.05, root);
        addPerson({ shirt: '#eceff1', pants: '#263238', hair: '#5d4037' }, bx, -4.5);
      }
      const safe = mesh(cyl(1.4, 1.4, 0.3, 28), S('#9e9e9e', { metalness: 0.8, roughness: 0.3 }), x0 + 3, 2.2, WALL_Z + 0.2, root);
      safe.rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 20), S('#616161', { metalness: 0.8 }), x0 + 3, 2.2, WALL_Z + 0.4, root);
      const atm = new THREE.Group();
      mesh(box(1.1, 2.2, 0.7), M('#37474f'), 0, 1.1, 0, atm);
      mesh(new THREE.PlaneGeometry(0.7, 0.5), M('#64b5f6', { emissive: '#1e88e5', emissiveIntensity: 0.5 }), 0, 1.6, 0.36, atm);
      atm.position.set(x1 - 3, 0, -4.3);
      root.add(atm);
      mesh(new THREE.PlaneGeometry(3, 0.8), new THREE.MeshBasicMaterial({ map: signTexture('Bank', { bg: '#1e3a5f', w: 384, h: 96, font: 'bold 56px Nunito, sans-serif' }) }), x0 + 9, 4.9, WALL_Z + 0.05, root);
    } else if (area === 'betriebsrat') {
      const table = new THREE.Group();
      mesh(box(Math.min(8, len - 4), 0.12, 2), M('#a1887f'), 0, 1.7, 0, table);
      for (const s of [-1, 1]) mesh(box(0.15, 1.7, 1.6), M('#795548'), s * (Math.min(8, len - 4) / 2 - 0.4), 0.85, 0, table);
      table.position.set(x0 + len / 2, 0, -3.6);
      root.add(table);
      for (let k = 0; k < 3; k++) addPerson({ shirt: ['#26a69a', '#ab47bc', '#ffa726'][k], pants: '#37474f', hair: '#4e342e', role: 'typing' }, x0 + len / 2 - 2.5 + k * 2.5, -4.8);
      const flip = new THREE.Group();
      mesh(box(1.4, 1.8, 0.05), M('#ffffff'), 0, 2.4, 0, flip);
      for (const s of [-1, 1]) mesh(cyl(0.03, 0.03, 3.2, 6), M('#616161'), s * 0.6, 1.6, -0.2, flip);
      flip.position.set(x0 + 2.5, 0, -3.8);
      root.add(flip);
      mesh(new THREE.PlaneGeometry(3.6, 0.8), new THREE.MeshBasicMaterial({ map: signTexture('Betriebsrat', { bg: '#4e6b3a', w: 448, h: 96, font: 'bold 54px Nunito, sans-serif' }) }), x0 + len / 2, 4.9, WALL_Z + 0.05, root);
      mesh(box(3, 2, 0.08), M('#c8a27a'), x1 - 3.5, 3.4, WALL_Z + 0.05, root);
      for (let k = 0; k < 6; k++) mesh(new THREE.PlaneGeometry(0.6, 0.5), M(['#fff59d', '#ffffff', '#b3e5fc'][k % 3]), x1 - 4.5 + (k % 3) * 0.9, 3.0 + Math.floor(k / 3) * 0.8, WALL_Z + 0.1, root);
    } else if (area === 'ihk') {
      const desk = new THREE.Group();
      mesh(box(5, 1.9, 1.2), M('#2f5d8a'), 0, 0.95, 0, desk);
      mesh(new THREE.PlaneGeometry(4.4, 0.6), new THREE.MeshBasicMaterial({ map: signTexture('IHK – Ausbildung & Prüfung', { bg: '#2f5d8a', w: 768, h: 96, font: 'bold 44px Nunito, sans-serif' }) }), 0, 1.3, 0.61, desk);
      desk.position.set(x0 + 8, 0, -3.4);
      root.add(desk);
      addPerson({ shirt: '#90caf9', pants: '#263238', hair: '#212121' }, x0 + 8, -4.4);
      for (let px = x0 + 13; px < x1 - 2; px += 4) {
        mesh(box(1.6, 1.1, 0.08), M('#d4a94a'), px, 3.6, WALL_Z + 0.05, root);
        mesh(new THREE.PlaneGeometry(1.4, 0.9), M('#fffdf6'), px, 3.6, WALL_Z + 0.1, root);
        mesh(box(1.4, 0.1, 0.9), M('#b0bec5'), px, 1.2, -3.8, root);
        mesh(box(0.1, 1.2, 0.8), M('#78909c'), px, 0.6, -3.8, root);
      }
    } else if (area === 'hall') {
      for (let dx = x0 + 2; dx < x1; dx += 5) {
        mesh(cyl(0.6, 1.0, 8, 10, 1), M('#8e1b2b'), dx, 4, WALL_Z + 0.4, root).scale.set(1, 1, 0.4);
        mesh(box(0.5, 6.5, 0.5), M('#d4a94a'), dx + 2.5, 3.25, WALL_Z + 0.3, root);
      }
      mesh(new THREE.PlaneGeometry(6.5, 1.4), new THREE.MeshBasicMaterial({ map: signTexture(layout.practice ? 'Ziel!' : layout.final ? 'Ziel: der große goldene Käse' : 'Ziel: der Käse!', { bg: '#c99a3e', w: 768, h: 160, font: 'bold 60px Nunito, sans-serif' }), transparent: true }), x0 + 18, 5.9, WALL_Z + 0.08, root).renderOrder = 1;
    }
    // Pflanzen im Vordergrund fuer Tiefe
    for (let fx = x0 + 5 + r() * 4; fx < x1 - 3; fx += 11 + r() * 6) plant(fx, FRONT_Z + 0.6, 0.8);
  }
}

function sparkleTexture() {
  if (!sparkleTexture.tex) {
    sparkleTexture.tex = canvasTex(64, 64, (g) => {
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 30);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.3, 'rgba(255,240,170,0.8)');
      grd.addColorStop(1, 'rgba(255,220,120,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, 64, 64);
    });
  }
  return sparkleTexture.tex;
}

function buildHotelFacade(root, r) {
  const g = new THREE.Group();
  mesh(box(70, 20, 2), M('#f3e3c6'), 0, 10, 0, g);
  mesh(box(72, 1, 3), M('#b07a4a'), 0, 20.2, 0, g);
  const lit = M('#ffe7a3', { emissive: '#ffcf6b', emissiveIntensity: 0.35 });
  const dark = M('#8fb3cf');
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 14; col++) {
      if (row === 0 && col >= 6 && col <= 7) continue;
      mesh(box(2.2, 2.6, 0.2), r() < 0.45 ? lit : dark, -30 + col * 4.6, 4 + row * 4.2, 1.05, g);
    }
  // Eingang mit Vordach
  mesh(box(7, 4.6, 0.3), M('#5d4037'), 0, 2.3, 1.1, g);
  mesh(box(9, 0.4, 4), M('#2f4858'), 0, 5.2, 2.5, g);
  mesh(new THREE.PlaneGeometry(12, 1.6), new THREE.MeshBasicMaterial({ map: signTexture('STADTPARKHOTEL', { bg: '#2f4858', fg: '#ffd56b', w: 768, h: 110, font: 'bold 70px Nunito, sans-serif' }) }), 0, 7, 1.2, g);
  for (const fx of [-8, 8]) {
    mesh(cyl(0.12, 0.12, 9, 8), M('#cfd8dc'), fx, 4.5, 4, g);
    const flag = mesh(new THREE.PlaneGeometry(2.4, 1.5), M(fx < 0 ? '#c62828' : '#1e88e5', { side: THREE.DoubleSide }), fx + 1.25, 8, 4, g);
    flag.userData.flag = true;
  }
  g.position.set(18, 0, -32);
  root.add(g);
}

function buildGate(root, gx) {
  const gold = new THREE.MeshStandardMaterial({ color: '#e2b743', metalness: 0.85, roughness: 0.3 });
  const g = new THREE.Group();
  mesh(box(0.6, 5.4, 0.6), gold, gx, 2.7, FRONT_Z + 0.2, g);
  mesh(box(0.6, 5.4, 0.6), gold, gx, 2.7, WALL_Z + 0.3, g);
  mesh(box(0.5, 0.5, FRONT_Z - WALL_Z + 0.6), gold, gx, 5.2, (FRONT_Z + WALL_Z) / 2, g);
  const half = (FRONT_Z - WALL_Z) / 2;
  const leaves = [];
  for (const side of [0, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(gx, 0, side === 0 ? WALL_Z + 0.3 : FRONT_Z + 0.2);
    const dir = side === 0 ? 1 : -1;
    for (let i = 0; i <= 6; i++) mesh(cyl(0.05, 0.05, 4.6, 6), gold, 0, 2.4, dir * (0.2 + (i / 6) * (half - 0.4)), pivot);
    for (const y of [0.4, 2.4, 4.6]) mesh(box(0.1, 0.12, half - 0.2), gold, 0, y, dir * (half / 2), pivot);
    mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 20), gold, 0, 3.4, dir * (half / 2), pivot).rotation.y = Math.PI / 2;
    g.add(pivot);
    leaves.push({ pivot, dir });
  }
  root.add(g);
  let open = 0;
  let target = 0;
  return {
    x: gx,
    open: () => (target = 1),
    get isOpen() {
      return open > 0.9;
    },
    update(dt) {
      open += (target - open) * Math.min(1, dt * 1.6);
      leaves[0].pivot.rotation.y = open * (Math.PI / 2 - 0.1);
      leaves[1].pivot.rotation.y = -open * (Math.PI / 2 - 0.1);
    },
  };
}
