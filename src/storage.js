// Speichert Mausdesign, Fortschritt je Welt/Level, Kaesesammlung, Statistik je Frage,
// Fachwoerter-Lernstand, Bosskaempfe, Erfolge, unterbrochene Level und Einstellungen
// im Browser (localStorage). Der Schluessel bleibt "ebimaus.v4", damit Spielstaende aus
// Version 2 erhalten bleiben.
// Jeder Zugriff ist in try/catch gekapselt: ohne Speicher laeuft das Spiel trotzdem.

const KEY = 'ebimaus.v4';
const TXT_KEY = 'ebimaus.v4.fragen';

export const DEFAULT_DESIGN = {
  name: 'Chefmaus',
  fur: '#8f8a96',
  hat: 'hoch',
  hatColor: '#fbfbf8',
  top: 'halstuch',
  topColor: '#c62828',
  apron: true,
  apronColor: '#fbfbf8',
  shoes: 'sicherheit',
  shoeColor: '#222222',
  accessory: 'none',
};

export const DEFAULT_SETTINGS = {
  sound: false, // Ton und Vibration
  confirm: false, // Antwort bestaetigen ("Pruefen"-Knopf auch bei MC1)
  timer: false, // 60-Sekunden-Timer pro Frage
  sprachhilfe: true, // Fachwoerter: Artikel farbig
  teacher: false, // alle Level frei
  orientation: 'auto',
};

const fresh = () => ({
  design: { ...DEFAULT_DESIGN },
  settings: { ...DEFAULT_SETTINGS },
  progress: {}, // progress[world][level] = { done, stars, best, note }
  stats: {}, // stats[qid] = { r, w, last }
  run: null, // unterbrochener Durchgang
  designed: false, // Maus schon einmal gestaltet?
  gloss: {}, // gloss[termKey] = { s1: richtig in Stufe 1, s2: true wenn "Gewusst" }
  glossUnlock: {}, // glossUnlock[bereich] = true: Stufe 2 frei
  bosses: {}, // bosses[world] = { beaten: { nr: datum }, last: { nr: [ids] } }
  achievements: {}, // achievements[id] = datum
});

let state = fresh();

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      state = {
        ...fresh(),
        ...s,
        design: { ...DEFAULT_DESIGN, ...(s.design || {}) },
        settings: { ...DEFAULT_SETTINGS, ...(s.settings || {}) },
        progress: s.progress || {},
        stats: s.stats || {},
        gloss: s.gloss || {},
        glossUnlock: s.glossUnlock || {},
        bosses: s.bosses || {},
        achievements: s.achievements || {},
      };
      delete state.settings.action; // Action-Modus gibt es nicht mehr
    }
  } catch {
    state = fresh();
  }
  return state;
}

export function saveState() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* kein Speicher verfuegbar */
  }
}

export const getState = () => state;

export function setDesign(design) {
  state.design = { ...DEFAULT_DESIGN, ...design };
  state.designed = true;
  saveState();
}

export function setSetting(key, value) {
  state.settings[key] = value;
  saveState();
}

// --- Fortschritt -----------------------------------------------------------------------------------
export function levelProgress(worldId, level) {
  return state.progress[worldId]?.[level] || null;
}

export function recordLevel(worldId, level, result) {
  if (!state.progress[worldId]) state.progress[worldId] = {};
  const prev = state.progress[worldId][level];
  const better = !prev || result.pct > prev.best;
  state.progress[worldId][level] = {
    done: true,
    stars: Math.max(prev?.stars || 0, result.stars),
    best: Math.max(prev?.best || 0, result.pct),
    note: better ? result.grade.note : prev.note,
    date: better ? new Date().toISOString().slice(0, 10) : prev.date,
  };
  saveState();
  return state.progress[worldId][level];
}

export function levelUnlocked(worldId, level) {
  if (level <= 1 || state.settings.teacher) return true;
  return (levelProgress(worldId, level - 1)?.stars || 0) >= 1;
}

export function worldStars(worldId) {
  return Object.values(state.progress[worldId] || {}).reduce((s, p) => s + (p.stars || 0), 0);
}

export function bigCheeses() {
  return Object.values(state.progress).filter((w) => (w[5]?.stars || 0) >= 1).length;
}

export function cheeseCount() {
  return Object.values(state.progress).reduce((s, w) => s + Object.values(w).filter((p) => p.done).length, 0);
}

// --- Statistik je Frage ----------------------------------------------------------------------------
export function recordAnswer(qid, correct) {
  const s = state.stats[qid] || { r: 0, w: 0, last: null };
  if (correct) s.r++;
  else s.w++;
  s.last = correct ? 'r' : 'w';
  state.stats[qid] = s;
  saveState();
}

// "Meine Fehler": Fragen, die zuletzt falsch waren oder oefter falsch als richtig
export function mistakeIds(questions) {
  return questions
    .filter((q) => {
      const s = state.stats[q.id];
      return s && s.w > 0 && (s.last === 'w' || s.w > s.r);
    })
    .map((q) => q.id);
}

// --- unterbrochener Durchgang ---------------------------------------------------------------------
export function saveRun(run) {
  state.run = run ? JSON.parse(JSON.stringify(run)) : null;
  saveState();
}
export const savedRun = () => state.run;

export function resetProgress() {
  state.progress = {};
  state.stats = {};
  state.run = null;
  state.gloss = {};
  state.glossUnlock = {};
  state.bosses = {};
  saveState();
}

// --- Fachwoerter ------------------------------------------------------------------------------------
export const termState = (key) => state.gloss[key] || { s1: 0, s2: false };
export const termMastered = (key) => {
  const t = state.gloss[key];
  return !!t && t.s1 >= 2 && t.s2;
};
export function recordTerm(key, { s1 = null, s2 = null } = {}) {
  const t = { s1: 0, s2: false, ...(state.gloss[key] || {}) };
  if (s1 === true) t.s1++;
  if (s2 === true) t.s2 = true;
  state.gloss[key] = t;
  saveState();
}
export const masteredCount = () => Object.keys(state.gloss).filter(termMastered).length;
export const stage2Unlocked = (bereich) => !!state.glossUnlock[bereich] || !!state.settings.teacher;
export function unlockStage2(bereich) {
  state.glossUnlock[bereich] = true;
  saveState();
}

// --- Bosskaempfe -----------------------------------------------------------------------------------
const bossRec = (w) => (state.bosses[w] = state.bosses[w] || { beaten: {}, last: {} });
export const bossBeaten = (w, nr) => !!state.bosses[w]?.beaten?.[nr];
export const bossesBeaten = (w) => Object.keys(state.bosses[w]?.beaten || {}).length;
export function bossUnlocked(w, nr) {
  if (state.settings.teacher) return true;
  if ((levelProgress(w, 5)?.stars || 0) < 1) return false;
  return nr <= 1 || bossBeaten(w, nr - 1);
}
export function recordBoss(w, nr, won, ids) {
  const r = bossRec(w);
  r.last[nr] = ids;
  if (won && !r.beaten[nr]) r.beaten[nr] = new Date().toISOString().slice(0, 10);
  saveState();
}
export const lastBossIds = (w, nr) => state.bosses[w]?.last?.[nr] || [];

// --- Erfolge -----------------------------------------------------------------------------------------
export const hasAchievement = (id) => !!state.achievements[id];
export function grantAchievement(id) {
  if (state.achievements[id]) return false;
  state.achievements[id] = new Date().toISOString().slice(0, 10);
  saveState();
  return true;
}
export function anyLevelStar(level) {
  return Object.values(state.progress).some((w) => (w[level]?.stars || 0) >= 1);
}

// --- eigene Fragendatei (Lehrkraft) ---------------------------------------------------------------
export function loadCustomTxt() {
  try {
    return localStorage.getItem(TXT_KEY);
  } catch {
    return null;
  }
}
export function saveCustomTxt(txt) {
  try {
    if (txt == null) localStorage.removeItem(TXT_KEY);
    else localStorage.setItem(TXT_KEY, txt);
    return true;
  } catch {
    return false;
  }
}
