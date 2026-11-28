// Ausrichtung: Hochformat / Querformat / Automatisch.
//
// Eine Webseite kann das Geraet nicht drehen. Passt die gewaehlte Ausrichtung nicht
// dazu, wie das Geraet gehalten wird, dreht das Spiel deshalb seinen ganzen Inhalt
// (#app) um 90 Grad. Dann dreht man einfach das Handy – das klappt auch mit
// eingeschalteter Bildschirm-Rotationssperre.

const app = () => document.getElementById('app');
let pref = 'auto';
let isTouch = () => matchMedia('(pointer: coarse)').matches;
const listeners = new Set();

export function initView({ preference = 'auto', touch } = {}) {
  pref = preference || 'auto';
  if (touch) isTouch = touch;
  addEventListener('resize', apply);
  addEventListener('orientationchange', apply);
  apply();
}

const devicePortrait = () => innerHeight > innerWidth;

// Ausrichtung, in der das Spiel gerade dargestellt wird
export function layout() {
  if (pref === 'auto' || !isTouch()) return devicePortrait() ? 'hoch' : 'quer';
  return pref;
}

export function preference() {
  return pref;
}

export function setPreference(p) {
  pref = p;
  apply();
}

// zwischen Hoch- und Querformat umschalten
export function toggle() {
  setPreference(layout() === 'hoch' ? 'quer' : 'hoch');
  return pref;
}

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

let lastKey = '';
function apply() {
  const want = layout();
  const portrait = devicePortrait();
  const cw = want === 'quer' && portrait; // Inhalt im Uhrzeigersinn drehen
  const ccw = want === 'hoch' && !portrait; // Inhalt gegen den Uhrzeigersinn drehen
  const b = document.body;
  b.classList.toggle('rotate-cw', cw);
  b.classList.toggle('rotate-ccw', ccw);
  b.classList.toggle('layout-hoch', want === 'hoch');
  b.classList.toggle('layout-quer', want === 'quer');
  const key = [want, cw, ccw, innerWidth, innerHeight].join('|');
  if (key === lastKey) return;
  lastKey = key;
  listeners.forEach((fn) => fn({ layout: want, rotated: cw || ccw }));
}

export function isRotated() {
  return document.body.classList.contains('rotate-cw') || document.body.classList.contains('rotate-ccw');
}

// Groesse der Spielflaeche (nicht des Bildschirms)
export function appSize() {
  const a = app();
  return { w: a.clientWidth || innerWidth, h: a.clientHeight || innerHeight };
}

// Bildschirmkoordinaten (clientX/Y) -> Koordinaten in der (evtl. gedrehten) Spielflaeche
export function toLocal(cx, cy) {
  const { w, h } = appSize();
  if (document.body.classList.contains('rotate-cw')) return { x: cy, y: h - cx };
  if (document.body.classList.contains('rotate-ccw')) return { x: w - cy, y: cx };
  return { x: cx, y: cy };
}
