import * as THREE from 'three';
import { DEFAULT_DESIGN } from './storage.js';

// Eine eigene, frei gestaltbare Chef-Maus aus Grundkoerpern.
// Das Modell schaut in Richtung +Z. Farben und Teile kommen aus dem Design-Objekt.

export const FUR_COLORS = [
  { name: 'Grau', value: '#8f8a96' },
  { name: 'Weiß', value: '#f2efe9' },
  { name: 'Hellbraun', value: '#c49a6c' },
  { name: 'Dunkelbraun', value: '#6b4a33' },
  { name: 'Schwarz', value: '#2f2b2e' },
  { name: 'Beige', value: '#e3cfa8' },
  { name: 'Rosa', value: '#f0b4c4' },
  { name: 'Blau', value: '#7fa6d6' },
];
export const HATS = [
  { id: 'hoch', name: 'Hohe Kochmütze' },
  { id: 'kurz', name: 'Kurze Mütze' },
  { id: 'schiffchen', name: 'Schiffchen' },
  { id: 'bandana', name: 'Bandana' },
  { id: 'barett', name: 'Barett' },
];
export const TOPS = [
  { id: 'halstuch', name: 'Halstuch' },
  { id: 'jacke', name: 'Kochjacke' },
  { id: 'keins', name: 'Nichts' },
];
export const ACCESSORIES = [
  { id: 'none', name: 'Keins' },
  { id: 'loeffel', name: 'Kochlöffel' },
  { id: 'schneebesen', name: 'Schneebesen' },
  { id: 'teller', name: 'Serviertablett' },
  { id: 'block', name: 'Notizblock' },
  { id: 'goldblock', name: 'Goldener Notizblock', unlock: 'WORTMEISTER' },
];
export const SHOES = [
  { id: 'sicherheit', name: 'Sicherheitsschuhe', color: '#222222' },
  { id: 'clogs', name: 'Clogs', color: '#fbfbf8' },
  { id: 'sneaker', name: 'Sneaker', color: '#1e88e5' },
  { id: 'gummistiefel', name: 'Gummistiefel', color: '#2e7d32' },
  { id: 'badelatschen', name: 'Badelatschen', color: '#1e3a8a' },
  { id: 'kellner', name: 'Kellnerschuhe', color: '#111111' },
  { id: 'goldclogs', name: 'Goldene Clogs', color: '#e2b743', unlock: 'GOLDCLOGS' },
];
// Freischaltbare Spezialfarben (Erfolge): silberne Kochmuetze, Sternen-Schuerze
export const HAT_SPECIAL = { value: 'silber', name: 'Silberne Kochmütze', unlock: 'SILBERMUETZE', css: 'linear-gradient(135deg,#f4f6f8,#9aa4ad 55%,#e9edf0)' };
export const APRON_SPECIAL = { value: 'sterne', name: 'Sternen-Schürze', unlock: 'STERNENSCHUERZE', css: 'radial-gradient(circle at 30% 35%,#f6c445 0 12%,transparent 13%),radial-gradient(circle at 70% 65%,#f6c445 0 12%,transparent 13%),#1e3a8a' };
export const CLOTH_COLORS = ['#fbfbf8', '#c62828', '#1e3a8a', '#2e7d32', '#f9a825', '#6a1b9a', '#212121', '#ef6c8a'];
export const SHOE_COLORS = ['#222222', '#fbfbf8', '#c62828', '#1e88e5', '#2e7d32', '#f9a825', '#6d4c41', '#ef6c8a'];

function lighten(hex, k) {
  return new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), k);
}

export function createChefMouse(designIn = {}) {
  const design = { ...DEFAULT_DESIGN, ...designIn };
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  const mats = [];
  const mat = (color, opts = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...opts });
    mats.push(m);
    return m;
  };
  const geos = [];
  const G = (g) => (geos.push(g), g);

  const fur = mat(design.fur, { roughness: 0.95 });
  const furLight = mat(lighten(design.fur, 0.55), { roughness: 0.95 });
  const pink = mat('#f2a3ac', { roughness: 0.6 });
  const hatMat = design.hatColor === 'silber' ? mat('#e3e8ec', { metalness: 0.35, roughness: 0.3, emissive: '#3a4148', emissiveIntensity: 0.25 }) : mat(design.hatColor, { roughness: 0.7 });
  const topMat = mat(design.topColor, { roughness: 0.7 });
  const starApron = design.apronColor === 'sterne';
  const apronMat = mat(starApron ? '#1e3a8a' : design.apronColor, { roughness: 0.7, side: THREE.DoubleSide });
  const eyeMat = mat('#121212', { roughness: 0.2 });
  const black = mat('#121212', { roughness: 0.3 });
  const shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
  mats.push(shine);

  const add = (parent, geo, material, pos, scale, rot) => {
    const m = new THREE.Mesh(G(geo), material);
    if (pos) m.position.set(...pos);
    if (scale) m.scale.set(...scale);
    if (rot) m.rotation.set(...rot);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  // --- Koerper -----------------------------------------------------------------------
  const bodyScale = [0.95, 1.1, 0.9];
  add(rig, new THREE.SphereGeometry(0.5, 28, 20), fur, [0, 0.68, 0], bodyScale);

  if (design.top === 'jacke') {
    // Kochjacke: obere Haelfte des Koerpers, Kragen und zwei Knopfreihen
    add(rig, new THREE.SphereGeometry(0.515, 28, 16, 0, Math.PI * 2, 0, 1.75), topMat, [0, 0.68, 0], bodyScale);
    add(rig, new THREE.CylinderGeometry(0.26, 0.3, 0.12, 24), topMat, [0, 1.08, 0.04]);
    for (let r = 0; r < 3; r++)
      for (const s of [-1, 1]) add(rig, new THREE.SphereGeometry(0.03, 8, 6), black, [s * 0.11, 0.98 - r * 0.15, 0.42 - r * 0.02]);
  }
  if (design.apron) {
    add(rig, new THREE.SphereGeometry(0.522, 28, 14, Math.PI / 2 - 0.95, 1.9, 1.05, 1.45), apronMat, [0, 0.68, 0], bodyScale);
    add(rig, new THREE.BoxGeometry(0.22, 0.12, 0.02), apronMat, [0, 0.42, 0.45], null, [-0.35, 0, 0]);
    if (starApron) {
      // kleine goldene Sterne auf der Schuerze
      const shape = new THREE.Shape();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 0.026 : 0.06;
        const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
        if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      const starGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: false });
      const starMat = mat('#f6c445', { metalness: 0.6, roughness: 0.3 });
      for (const [x, y] of [[-0.14, 0.72], [0.12, 0.62], [-0.05, 0.5], [0.16, 0.8], [0.0, 0.86]]) {
        const z = Math.sqrt(Math.max(0, 0.522 * 0.522 - (x / 0.95) ** 2 - ((y - 0.68) / 1.1) ** 2)) * 0.9 + 0.012;
        add(rig, x === -0.14 ? starGeo : starGeo.clone(), starMat, [x, y, z], null, [0, Math.atan2(x, 0.5), 0]);
      }
    }
  }
  if (design.top === 'halstuch') {
    add(rig, new THREE.TorusGeometry(0.27, 0.065, 10, 28), topMat, [0, 1.07, 0.05], null, [Math.PI / 2 + 0.25, 0, 0]);
    add(rig, new THREE.ConeGeometry(0.12, 0.22, 3), topMat, [0, 0.94, 0.31], null, [Math.PI + 0.25, 0, 0]);
  }

  // --- Arme -------------------------------------------------------------------------------
  const armMat = design.top === 'jacke' ? topMat : fur;
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.42, 0.98, 0.05);
    add(pivot, new THREE.CapsuleGeometry(0.075, 0.3, 4, 10), armMat, [0, -0.2, 0]);
    const hand = new THREE.Group();
    hand.position.set(0, -0.42, 0);
    add(hand, new THREE.SphereGeometry(0.085, 12, 10), pink);
    pivot.add(hand);
    rig.add(pivot);
    return { pivot, hand };
  };
  const armL = makeArm(1);
  const armR = makeArm(-1);

  // --- Zubehoer in der rechten Hand ------------------------------------------------------------
  const acc = new THREE.Group();
  armR.hand.add(acc);
  const wood = mat('#c8915a');
  const steel = mat('#cfd6dc', { metalness: 0.8, roughness: 0.25 });
  if (design.accessory === 'loeffel') {
    add(acc, new THREE.CylinderGeometry(0.025, 0.03, 0.62, 10), wood, [0, 0, 0.18], null, [Math.PI / 2 - 0.5, 0, 0]);
    add(acc, new THREE.SphereGeometry(0.075, 14, 10), wood, [0, 0.16, 0.45], [1, 0.4, 1.4], [-0.5, 0, 0]);
  } else if (design.accessory === 'schneebesen') {
    add(acc, new THREE.CylinderGeometry(0.03, 0.03, 0.28, 10), steel, [0, 0, 0.08], null, [Math.PI / 2 - 0.5, 0, 0]);
    const head = new THREE.Group();
    head.position.set(0, 0.12, 0.3);
    head.rotation.x = -0.5 + Math.PI / 2;
    for (let i = 0; i < 4; i++) add(head, new THREE.TorusGeometry(0.07, 0.008, 6, 24), steel, [0, 0.1, 0], [1, 2.2, 1], [0, (i * Math.PI) / 4, 0]);
    acc.add(head);
  } else if (design.accessory === 'teller') {
    const plate = new THREE.Group();
    plate.position.set(0, 0.06, 0.12);
    add(plate, new THREE.CylinderGeometry(0.3, 0.27, 0.03, 28), steel);
    add(plate, new THREE.TorusGeometry(0.29, 0.015, 6, 28), steel, [0, 0.02, 0], null, [Math.PI / 2, 0, 0]);
    add(plate, new THREE.SphereGeometry(0.17, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), steel, [0, 0.02, 0]); // kleine Cloche
    acc.add(plate);
    acc.userData.plate = plate;
  } else if (design.accessory === 'block' || design.accessory === 'goldblock') {
    const goldPad = design.accessory === 'goldblock';
    const pad = new THREE.Group();
    pad.position.set(0, 0.04, 0.1);
    pad.rotation.x = -0.6;
    add(pad, new THREE.BoxGeometry(0.2, 0.26, 0.03), goldPad ? mat('#f0c64e', { metalness: 0.4, roughness: 0.3, emissive: '#5a4210', emissiveIntensity: 0.25 }) : mat('#fffdf6'), [0, 0, 0]);
    add(pad, new THREE.BoxGeometry(0.2, 0.05, 0.035), mat(goldPad ? '#8a5a12' : '#c62828'), [0, 0.13, 0]);
    add(pad, new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), mat('#f9a825'), [0.13, 0, 0.02], null, [0, 0, 0.3]);
    acc.add(pad);
  }

  // --- Fuesse mit Schuhen und Schwanz -----------------------------------------------------------------
  const shoeId = design.shoes || 'sicherheit';
  const gold = shoeId === 'goldclogs';
  const shoeMat = gold ? mat('#e2b743', { metalness: 0.85, roughness: 0.25 }) : mat(design.shoeColor || '#222222', { roughness: shoeId === 'kellner' ? 0.15 : 0.6 });
  const soleMat = mat(shoeId === 'sneaker' || shoeId === 'clogs' ? '#f5f5f5' : '#2b2b2b', { roughness: 0.8 });
  const makeFoot = (side) => {
    const f = new THREE.Group();
    f.position.set(side * 0.2, 0, 0.08);
    const bare = shoeId === 'badelatschen';
    if (bare) add(f, new THREE.SphereGeometry(0.13, 14, 10), pink, [0, 0.07, 0.02], [0.85, 0.45, 1.5]);
    switch (shoeId) {
      case 'clogs':
      case 'goldclogs':
        add(f, new THREE.SphereGeometry(0.15, 16, 10), shoeMat, [0, 0.09, 0], [1.05, 0.72, 1.6]);
        add(f, new THREE.BoxGeometry(0.27, 0.05, 0.46), gold ? shoeMat : soleMat, [0, 0.025, 0]);
        for (const z of [0.08, 0.15]) for (const x of [-0.05, 0.05]) add(f, new THREE.SphereGeometry(0.018, 6, 4), mat('#000000', { transparent: true, opacity: 0.35 }), [x, 0.18, z]);
        break;
      case 'sneaker':
        add(f, new THREE.SphereGeometry(0.15, 16, 10), shoeMat, [0, 0.09, 0], [0.95, 0.62, 1.6]);
        add(f, new THREE.BoxGeometry(0.27, 0.06, 0.48), soleMat, [0, 0.03, 0]);
        add(f, new THREE.BoxGeometry(0.29, 0.03, 0.22), soleMat, [0, 0.1, -0.02]);
        break;
      case 'gummistiefel':
        add(f, new THREE.SphereGeometry(0.15, 16, 10), shoeMat, [0, 0.08, 0.02], [0.95, 0.6, 1.5]);
        add(f, new THREE.CylinderGeometry(0.13, 0.14, 0.3, 14), shoeMat, [0, 0.2, -0.05]);
        add(f, new THREE.BoxGeometry(0.27, 0.04, 0.46), soleMat, [0, 0.02, 0]);
        break;
      case 'badelatschen':
        add(f, new THREE.BoxGeometry(0.27, 0.04, 0.46), shoeMat, [0, 0.02, 0]);
        add(f, new THREE.TorusGeometry(0.11, 0.035, 6, 16, Math.PI), shoeMat, [0, 0.04, 0.04], [1.1, 0.9, 1]);
        break;
      case 'kellner':
        add(f, new THREE.SphereGeometry(0.15, 16, 10), shoeMat, [0, 0.08, 0.02], [0.85, 0.55, 1.75]);
        add(f, new THREE.BoxGeometry(0.24, 0.035, 0.48), soleMat, [0, 0.018, 0.02]);
        add(f, new THREE.BoxGeometry(0.12, 0.012, 0.03), mat('#e0e0e0', { metalness: 0.8 }), [0, 0.15, 0.07]);
        break;
      case 'sicherheit':
      default:
        add(f, new THREE.SphereGeometry(0.15, 16, 10), shoeMat, [0, 0.09, 0], [1, 0.65, 1.55]);
        add(f, new THREE.BoxGeometry(0.28, 0.05, 0.47), soleMat, [0, 0.025, 0]);
        add(f, new THREE.SphereGeometry(0.1, 12, 8), mat('#9e9e9e', { metalness: 0.6, roughness: 0.3 }), [0, 0.08, 0.15], [1.2, 0.7, 0.8]);
        break;
    }
    root.add(f);
    return f;
  };
  const footL = makeFoot(1);
  const footR = makeFoot(-1);
  const tail = new THREE.Group();
  tail.position.set(0, 0.38, -0.4);
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, -0.2, -0.35),
    new THREE.Vector3(0.06, -0.26, -0.75),
    new THREE.Vector3(0.12, -0.08, -1.1),
    new THREE.Vector3(0.06, 0.28, -1.25),
    new THREE.Vector3(-0.02, 0.45, -1.05),
  ]);
  add(tail, new THREE.TubeGeometry(tailCurve, 40, 0.04, 8), pink);
  rig.add(tail);

  // --- Kopf ---------------------------------------------------------------------------------------
  const head = new THREE.Group();
  head.position.set(0, 1.27, 0.12);
  rig.add(head);
  add(head, new THREE.SphereGeometry(0.36, 28, 20), fur, [0, 0.05, 0], [1, 0.95, 1]);
  add(head, new THREE.SphereGeometry(0.22, 20, 14), furLight, [0, -0.08, 0.2], [1.3, 0.8, 1]);
  add(head, new THREE.SphereGeometry(0.2, 20, 14), furLight, [0, -0.04, 0.34], [0.85, 0.75, 1.35]);
  add(head, new THREE.SphereGeometry(0.075, 14, 10), pink, [0, -0.01, 0.6]);
  const mouth = add(head, new THREE.TorusGeometry(0.05, 0.012, 6, 16, Math.PI), black, [0, -0.13, 0.5], null, [0.3, 0, Math.PI]);
  for (const s of [1, -1]) {
    add(head, new THREE.SphereGeometry(0.068, 14, 10), eyeMat, [s * 0.14, 0.1, 0.29]);
    const hl = new THREE.Mesh(G(new THREE.SphereGeometry(0.022, 8, 6)), shine);
    hl.position.set(s * 0.14 + 0.02, 0.127, 0.347);
    head.add(hl);
    add(head, new THREE.CircleGeometry(0.05, 14), mat('#f6b3bb', { transparent: true, opacity: 0.8 }), [s * 0.21, -0.06, 0.33], null, [0, s * 0.6, 0]);
  }
  const ears = [];
  for (const s of [1, -1]) {
    const ear = new THREE.Group();
    ear.position.set(s * 0.29, 0.3, -0.04);
    ear.rotation.set(-0.1, -s * 0.35, s * 0.25);
    add(ear, new THREE.CylinderGeometry(0.25, 0.25, 0.05, 26), fur, null, null, [Math.PI / 2, 0, 0]);
    add(ear, new THREE.CylinderGeometry(0.18, 0.18, 0.02, 22), pink, [0, 0, 0.03], null, [Math.PI / 2, 0, 0]);
    head.add(ear);
    ears.push(ear);
  }
  const whiskerMat = new THREE.LineBasicMaterial({ color: 0x3a3a3a });
  mats.push(whiskerMat);
  for (const s of [1, -1])
    for (let k = 0; k < 3; k++) {
      const g = G(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(s * 0.1, -0.05, 0.5), new THREE.Vector3(s * 0.55, -0.02 + (k - 1) * 0.09, 0.42 - k * 0.04)]));
      head.add(new THREE.Line(g, whiskerMat));
    }

  // --- Kopfbedeckung -----------------------------------------------------------------------------------
  const hat = new THREE.Group();
  hat.position.set(0, 0.33, -0.03);
  head.add(hat);
  switch (design.hat) {
    case 'hoch':
      hat.rotation.z = 0.06;
      add(hat, new THREE.CylinderGeometry(0.25, 0.23, 0.14, 26), hatMat, [0, 0.08, 0]);
      add(hat, new THREE.CylinderGeometry(0.27, 0.22, 0.42, 26, 1, false), hatMat, [0, 0.35, 0]);
      add(hat, new THREE.SphereGeometry(0.3, 22, 14), hatMat, [0, 0.62, 0], [1, 0.6, 1]);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        add(hat, new THREE.SphereGeometry(0.12, 12, 10), hatMat, [Math.cos(a) * 0.22, 0.6, Math.sin(a) * 0.22]);
      }
      break;
    case 'kurz':
      hat.rotation.z = 0.12;
      add(hat, new THREE.CylinderGeometry(0.24, 0.22, 0.26, 26), hatMat, [0, 0.12, 0]);
      add(hat, new THREE.SphereGeometry(0.25, 22, 14), hatMat, [0, 0.44, 0]);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        add(hat, new THREE.SphereGeometry(0.16, 14, 10), hatMat, [Math.cos(a) * 0.17, 0.34, Math.sin(a) * 0.17]);
      }
      break;
    case 'schiffchen':
      hat.position.y = 0.24;
      hat.rotation.z = 0.1;
      add(hat, new THREE.SphereGeometry(0.32, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), hatMat, [0, 0, 0], [0.72, 0.85, 1.25]);
      add(hat, new THREE.CylinderGeometry(0.2, 0.2, 0.07, 22), hatMat, [0, 0.02, 0], [1.15, 1, 1.95]);
      break;
    case 'bandana':
      hat.position.y = 0.06;
      add(hat, new THREE.SphereGeometry(0.385, 24, 14, 0, Math.PI * 2, 0, 1.35), hatMat, [0, 0, 0], [1, 0.95, 1]);
      add(hat, new THREE.SphereGeometry(0.08, 10, 8), hatMat, [0, 0.0, -0.38]);
      add(hat, new THREE.ConeGeometry(0.07, 0.24, 8), hatMat, [0.06, -0.12, -0.4], null, [0.3, 0, 0.5]);
      add(hat, new THREE.ConeGeometry(0.07, 0.22, 8), hatMat, [-0.06, -0.12, -0.4], null, [0.3, 0, -0.5]);
      break;
    case 'barett':
    default:
      hat.position.y = 0.24;
      hat.rotation.z = -0.25;
      add(hat, new THREE.SphereGeometry(0.34, 24, 12), hatMat, [0, 0.04, 0], [1, 0.3, 1]);
      add(hat, new THREE.CylinderGeometry(0.02, 0.025, 0.08, 8), hatMat, [0, 0.14, 0]);
      break;
  }

  // --- Animation ---------------------------------------------------------------------------------------
  let phase = 0;
  let oneShot = null; // { name, t, dur }
  let mood = null; // 'sad' | 'wave' | 'eat' | null
  const DUR = { cheer: 1.1, scratch: 1.5, stumble: 0.75, bump: 0.6, flip: 0.55 };
  const hasTray = design.accessory === 'teller';

  // pose: null | 'slide' (unter Hindernissen durchrutschen) | 'climb' (Hochhuepfen)
  function update(dt, t, speed01 = 0, airborne = false, pose = null) {
    const s = Math.min(speed01, 1.5);
    if (s > 0.02) phase += dt * (5 + 7 * s);
    const sw = Math.sin(phase);

    rig.position.y = Math.abs(Math.sin(phase)) * 0.09 * s + Math.sin(t * 2.2) * 0.012;
    rig.position.z = 0;
    rig.rotation.set(0.1 * s, 0, 0);
    rig.scale.set(1, 1, 1);
    footL.position.set(0.2, Math.max(0, sw) * 0.12 * s, 0.08 + sw * 0.26 * s);
    footR.position.set(-0.2, Math.max(0, -sw) * 0.12 * s, 0.08 - sw * 0.26 * s);
    footL.rotation.x = footR.rotation.x = 0;
    if (pose === 'slide') {
      // Rutschpose: nach hinten gelehnt, flach, Fuesse voraus
      rig.rotation.x = -1.05;
      rig.position.y = 0.32;
      rig.position.z = -0.35;
      footL.position.set(0.2, 0.12, 0.55);
      footR.position.set(-0.2, 0.08, 0.45);
      footL.rotation.x = footR.rotation.x = -0.5;
    }

    let lz = 0.3;
    let rz = -0.3;
    let lx = -sw * 0.7 * s;
    let rx = sw * 0.7 * s;
    if (airborne) {
      lz += 1.5;
      rz -= 1.5;
    }
    if (pose === 'slide') {
      lx = rx = -2.6;
      lz = 0.6;
      rz = -0.6;
    }
    if (hasTray) {
      rx = -1.25;
      rz = -0.25;
    }
    head.rotation.set(0, Math.sin(t * 0.55) * 0.28 * (s < 0.05 ? 1 : 0.2), 0);
    tail.rotation.set(Math.sin(t * 1.7) * 0.08, Math.sin(t * 3.1) * 0.35 + sw * 0.2 * s, 0);
    let earDrop = 0;

    if (mood === 'sad') {
      head.rotation.x = 0.38;
      head.rotation.y = Math.sin(t * 0.8) * 0.1;
      earDrop = 0.45;
      lz = 0.15;
      rz = -0.15;
      rig.position.y -= 0.03;
    } else if (mood === 'wave') {
      lz = 2.6 + Math.sin(t * 9) * 0.35;
      lx = 0;
      head.rotation.z = Math.sin(t * 1.2) * 0.08;
    } else if (mood === 'eat') {
      lx = rx = -1.35;
      lz = 0.5;
      rz = -0.5;
      head.rotation.x = 0.25 + Math.sin(t * 12) * 0.08;
    }

    if (oneShot) {
      oneShot.t += dt;
      const k = Math.min(1, oneShot.t / oneShot.dur);
      if (oneShot.name === 'cheer') {
        rig.rotation.y = (1 - Math.pow(1 - k, 3)) * Math.PI * 2;
        lz = 2.5;
        rz = -2.5;
      } else if (oneShot.name === 'scratch') {
        rz = 2.35 + Math.sin(oneShot.t * 28) * 0.15;
        rx = -0.3;
        head.rotation.z = 0.25;
        head.rotation.x = -0.1;
      } else if (oneShot.name === 'stumble' || oneShot.name === 'bump') {
        const a = Math.sin(k * Math.PI) * (oneShot.name === 'bump' ? 0.6 : 1);
        rig.rotation.x = 0.65 * a;
        lx = rx = -1.3 * a;
        head.rotation.y = Math.sin(oneShot.t * 30) * 0.2 * a;
      } else if (oneShot.name === 'flip') {
        // Salto beim Doppelsprung
        rig.rotation.x = k * Math.PI * 2;
        rig.position.y += 0.4;
        lz = 2.2;
        rz = -2.2;
      }
      if (k >= 1) oneShot = null;
    }

    armL.pivot.rotation.set(lx, 0, lz);
    armR.pivot.rotation.set(rx, 0, rz);
    if (acc.userData.plate) acc.userData.plate.rotation.x = -rx; // Tablett waagerecht halten
    ears[0].rotation.x = -0.1 + Math.sin(t * 2.3) * 0.05 - 0.12 * s + earDrop;
    ears[1].rotation.x = -0.1 + Math.sin(t * 2.3 + 1) * 0.05 - 0.12 * s + earDrop;
    mouth.rotation.z = mood === 'sad' ? 0 : Math.PI;
  }

  function dispose() {
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  }

  return {
    root,
    design,
    update,
    play: (name) => (oneShot = { name, t: 0, dur: DUR[name] || 1 }),
    setMood: (m) => (mood = m),
    get busy() {
      return !!oneShot;
    },
    dispose,
  };
}
