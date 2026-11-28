// Spiellogik: Stationen auswaehlen, Ersatzfragen-Regel, Punkte, Sterne, Uebungsrunden.

export const STATIONS_PER_LEVEL = 20;
export const MAX_REPLACEMENTS = 3;
export const PRACTICE_SIZE = 6;

export const LEVEL_NAMES = ['Grundlagen', 'Zwischen­prüfungs­niveau', 'Anwendung', 'Abschluss­prüfungs­niveau', 'Prüfungsreif'];

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Noten und Sterne ----------------------------------------------------------------------------
export function grade(pct) {
  if (pct >= 92) return { note: 1, label: 'sehr gut' };
  if (pct >= 81) return { note: 2, label: 'gut' };
  if (pct >= 67) return { note: 3, label: 'befriedigend' };
  if (pct >= 50) return { note: 4, label: 'ausreichend' };
  if (pct >= 30) return { note: 5, label: 'mangelhaft' };
  return { note: 6, label: 'ungenügend' };
}
export function stars(pct) {
  return pct >= 90 ? 3 : pct >= 67 ? 2 : pct >= 50 ? 1 : 0;
}
export const fmt = (n, d = 0) => Number(n).toLocaleString('de-DE', { maximumFractionDigits: d });

// --- Bereiche des Hotels und der WiSo-Welt ----------------------------------------------------------
export const AREAS = {
  park: 'Park & Eingang',
  lobby: 'Lobby & Rezeption',
  restaurant: 'Restaurant & Terrasse',
  kitchen: 'Hotelküche',
  banquet: 'Bankettsaal',
  cafe: 'Fast-Casual-Ecke',
  storeroom: 'Lager',
  office: 'Büro & Verwaltung',
  street: 'Wirtschaftsviertel am Stadtpark',
  rathaus: 'Rathaus',
  bank: 'Bank',
  betriebsrat: 'Betriebsratsraum',
  ihk: 'IHK-Gebäude',
  hall: 'Festsaal',
};

const BEREICH_AREA = {
  HOT: 'lobby', VER: 'lobby',
  SER: 'restaurant', GET: 'restaurant',
  SPE: 'kitchen', HYG: 'kitchen',
  VEA: 'banquet',
  SYS: 'cafe',
  WAR: 'storeroom',
  KAL: 'office',
};
const WISO_AREA = {
  'WIS-AUS': 'ihk', 'WIS-WEI': 'ihk',
  'WIS-ARB': 'betriebsrat', 'WIS-MIT': 'betriebsrat',
  'WIS-ENT': 'bank', 'WIS-SOZ': 'bank',
  'WIS-VER': 'rathaus', 'WIS-VWL': 'rathaus', 'WIS-NAC': 'rathaus',
  'WIS-SCH': 'office', 'WIS-UNT': 'office',
};

export function areaFor(bereich, worldId) {
  if (worldId === 'WISO') return WISO_AREA[bereich] || 'office';
  if (bereich.startsWith('WIS')) return 'office';
  return BEREICH_AREA[bereich] || 'office';
}

// --- Kaese je Welt -----------------------------------------------------------------------------------
const CHEESES = {
  'FKG-RS': { name: 'Emmentaler', shape: 'wedge', color: '#f7d76b', rind: '#e2b443', holes: true },
  'FKG-SG': { name: 'Gouda', shape: 'wheel', color: '#f6c445', rind: '#d4722a' },
  REVA: { name: 'Camembert', shape: 'round', color: '#fff6e2', rind: '#f1ebdf' },
  FMSG: { name: 'Cheddar', shape: 'block', color: '#f0962f', rind: '#cf7418' },
  HOFA: { name: 'Brie', shape: 'round', color: '#fff0cc', rind: '#ece2cc' },
  KHM: { name: 'Tilsiter', shape: 'block', color: '#f3d685', rind: '#c2913f' },
  FKK: { name: 'Bergkäse', shape: 'wedge', color: '#efd08e', rind: '#9a6634' },
  KOCH: { name: 'Parmesan', shape: 'wedge', color: '#f2e2a4', rind: '#c49a2c' },
  WISO: { name: 'Allgäuer Emmentaler', shape: 'wheel', color: '#f9dc7a', rind: '#c9962f', holes: true },
};
const FALLBACK = Object.values(CHEESES);
export function cheeseFor(worldId, index = 0) {
  return CHEESES[worldId] || FALLBACK[index % FALLBACK.length];
}

// --- Story: 20 Ursprungsfragen auswaehlen -------------------------------------------------------------
// Ziel: viele verschiedene BEREICHE, hoechstens 2 Fragen mit gleichem THEMA.
function pickOriginals(pool, n) {
  const byBereich = new Map();
  for (const q of shuffle(pool)) {
    if (!byBereich.has(q.bereich)) byBereich.set(q.bereich, []);
    byBereich.get(q.bereich).push(q);
  }
  const picked = [];
  const themaCount = {};
  const queues = shuffle([...byBereich.values()]);
  for (const maxThema of [2, 3, Infinity]) {
    let progress = true;
    while (picked.length < n && progress) {
      progress = false;
      for (const queue of queues) {
        if (picked.length >= n) break;
        const i = queue.findIndex((q) => !picked.includes(q) && (themaCount[q.thema] || 0) < maxThema);
        if (i < 0) continue;
        const [q] = queue.splice(i, 1);
        picked.push(q);
        themaCount[q.thema] = (themaCount[q.thema] || 0) + 1;
        progress = true;
      }
    }
  }
  return picked;
}

// Stationen nach Hotelbereich gruppieren: Bereichswechsel hoechstens alle 4–5 Stationen
function orderByArea(questions, worldId) {
  const groups = new Map();
  for (const q of questions) {
    const a = areaFor(q.bereich, worldId);
    if (!groups.has(a)) groups.set(a, []);
    groups.get(a).push(q);
  }
  const chunks = [];
  for (const [area, qs] of groups) for (let i = 0; i < qs.length; i += 5) chunks.push({ area, qs: qs.slice(i, i + 5) });
  // kleine Gruppen (1–2 Fragen) an eine Nachbargruppe haengen, damit Abschnitte nicht zu kurz werden
  const merged = [];
  for (const c of shuffle(chunks)) {
    const last = merged[merged.length - 1];
    if (last && (c.qs.length < 3 || last.qs.length < 3) && last.qs.length + c.qs.length <= 5) last.qs.push(...c.qs);
    else merged.push({ area: c.area, qs: [...c.qs] });
  }
  return merged.flatMap((c) => c.qs.map((q) => ({ q, area: c.area })));
}

// --- Laufzeit-Objekt eines Durchgangs ----------------------------------------------------------------
// mode: 'story' | 'practice'
export function newStoryRun(data, world, level) {
  const pool = world.byLevel[level - 1];
  const n = Math.min(STATIONS_PER_LEVEL, pool.length);
  // Rechenaufgaben: 2–3 je Level, in Level 4 und 5 mindestens 3 (wenn vorhanden)
  const rechnen = shuffle(pool.filter((q) => q.typ === 'RECHNEN'));
  const wantR = level >= 4 ? 3 : 2 + (Math.random() < 0.5 ? 1 : 0);
  const pickedR = rechnen.slice(0, Math.min(wantR, rechnen.length, n));
  const mc = pool.filter((q) => q.typ !== 'RECHNEN');
  let originals = [...pickedR, ...pickOriginals(mc, n - pickedR.length)];
  if (originals.length < n) originals.push(...rechnen.slice(pickedR.length, pickedR.length + n - originals.length));
  const ordered = orderByArea(originals, world.id);
  return {
    mode: 'story',
    worldId: world.id,
    level,
    stations: ordered.map(({ q, area }, i) => newStation(q.id, area, i)),
    used: originals.map((q) => q.id),
    index: 0,
    wrongLog: [],
    startedAt: Date.now(),
  };
}

export function newPracticeRun(data, world, questions, title, bereich = null) {
  return {
    mode: 'practice',
    worldId: world.id,
    level: null,
    title,
    bereich,
    stations: questions.map((q, i) => newStation(q.id, areaFor(q.bereich, world.id), i)),
    used: questions.map((q) => q.id),
    index: 0,
    wrongLog: [],
    startedAt: Date.now(),
  };
}

function newStation(qid, area, i) {
  // phase: 'orig' (erste Frage) | 'repl' (Ersatzfrage) | 'back' (Ursprungsfrage kommt zurueck)
  return { orig: qid, area, n: i, phase: 'orig', current: qid, repl: 0, solved: false, points: 0, wrong: 0, firstTry: null };
}

export function maxReplacements(run) {
  return run.mode === 'practice' ? 1 : MAX_REPLACEMENTS;
}

// Uebungsrunden ---------------------------------------------------------------------------------------
export function practiceQuestions(world, { bereich = null, ids = null, typ = null, size = PRACTICE_SIZE } = {}) {
  let pool = world.questions;
  if (ids) pool = pool.filter((q) => ids.includes(q.id));
  else if (bereich) pool = pool.filter((q) => q.bereich === bereich);
  if (typ) pool = pool.filter((q) => q.typ === typ);
  const n = pool.length >= size ? size : Math.min(pool.length, 5);
  return shuffle(pool)
    .slice(0, n)
    .sort((a, b) => a.level - b.level);
}

// --- Ersatzfrage waehlen (Regel 1.4) ------------------------------------------------------------------
export function pickReplacement(run, data) {
  const world = data.worlds.find((w) => w.id === run.worldId);
  const st = run.stations[run.index];
  const orig = data.byId[st.orig];
  const used = new Set(run.used);
  const free = (list) => list.filter((q) => !used.has(q.id));
  const level = run.mode === 'story' ? run.level : orig.level;
  const levelPool = free(world.byLevel[level - 1]);
  const rechnen = orig.typ === 'RECHNEN';
  const candidates = [
    rechnen ? levelPool.filter((q) => q.typ === 'RECHNEN' && q.bereich === orig.bereich) : [],
    rechnen ? levelPool.filter((q) => q.typ === 'RECHNEN') : [],
    levelPool.filter((q) => q.thema === orig.thema),
    levelPool.filter((q) => q.bereich === orig.bereich),
    run.mode === 'practice' ? free(world.questions).filter((q) => q.bereich === orig.bereich) : [],
    levelPool,
    level > 1 ? free(world.byLevel[level - 2]).filter((q) => q.bereich === orig.bereich) : [],
    free(world.questions),
  ];
  for (const c of candidates) if (c.length) return c[Math.floor(Math.random() * c.length)];
  return null;
}

// --- Antwort auswerten ---------------------------------------------------------------------------------
// Gibt zurueck, was als Naechstes passiert: { correct, solved, next: 'repl' | 'back' | null, points }
export function answer(run, data, correct, chosen = []) {
  const st = run.stations[run.index];
  const qid = st.current;
  if (st.firstTry === null) st.firstTry = correct;
  if (correct) {
    st.solved = true;
    st.points = st.phase === 'orig' ? 5 : st.phase === 'repl' ? 3 : 1;
    return { correct, solved: true, points: st.points };
  }
  st.wrong++;
  run.wrongLog.push({ qid, station: run.index, chosen: [...chosen] });
  // falsch: naechste Ersatzfrage oder Ursprungsfrage zurueck
  if (st.phase !== 'back' && st.repl < maxReplacements(run)) {
    const r = pickReplacement(run, data);
    if (r) {
      st.repl++;
      st.phase = 'repl';
      st.current = r.id;
      run.used.push(r.id);
      return { correct, solved: false, next: 'repl' };
    }
  }
  st.phase = 'back';
  st.current = st.orig;
  return { correct, solved: false, next: 'back' };
}

export function nextStation(run) {
  run.index++;
  return run.index < run.stations.length;
}

// --- Ergebnis ----------------------------------------------------------------------------------------------
export function runResult(run, data) {
  const max = run.stations.length * 5;
  const points = run.stations.reduce((s, st) => s + st.points, 0);
  const pct = max ? Math.round((points / max) * 1000) / 10 : 0;
  const mistakes = run.wrongLog.length;
  const themen = {};
  const bereiche = {};
  for (const w of run.wrongLog) {
    const q = data.byId[w.qid];
    if (!q) continue;
    themen[q.thema] = themen[q.thema] || { thema: q.thema, bereich: q.bereich, n: 0 };
    themen[q.thema].n++;
    bereiche[q.bereich] = (bereiche[q.bereich] || 0) + 1;
  }
  const topics = Object.values(themen)
    .sort((a, b) => b.n - a.n)
    .slice(0, 3);
  const firstTry = run.stations.filter((s) => s.firstTry).length;
  return { points, max, pct, stars: stars(pct), grade: grade(pct), mistakes, topics, firstTry, total: run.stations.length };
}

// --- Bosskampf: Fragen auswaehlen (Abschnitt 1.8 der Datei) -----------------------------------------
// Nur LEVEL 4–5 (Rechenaufgaben auch Level 3) aus den BEREICHE des Bosses.
// Bereiche "WIS-..." in einer Berufswelt kommen aus der WiSo-Welt.
// Fragen aus dem letzten Kampf gegen diesen Boss kommen nach hinten.
export function bossPool(data, world, boss) {
  const wiso = data.worlds.find((w) => w.id === 'WISO');
  const fits = (q) => q.level >= 4 || (q.typ === 'RECHNEN' && q.level >= 3);
  const own = world.questions.filter((q) => fits(q) && (!boss.bereiche || boss.bereiche.includes(q.bereich)));
  const extra =
    boss.bereiche && world.id !== 'WISO' && wiso ? wiso.questions.filter((q) => fits(q) && boss.bereiche.includes(q.bereich)) : [];
  return [...own, ...extra.filter((q) => !own.includes(q))];
}

export function bossQuestions(data, world, boss, lastIds = []) {
  const last = new Set(lastIds);
  const fresh = (list) => [...shuffle(list.filter((q) => !last.has(q.id))), ...shuffle(list.filter((q) => last.has(q.id)))];
  const pool = bossPool(data, world, boss);
  const total = boss.fragen || 12;
  const picked = [];
  const take = (list, n) => {
    for (const q of list) {
      if (picked.length >= total || n <= 0) break;
      if (!picked.includes(q)) {
        picked.push(q);
        n--;
      }
    }
  };
  take(fresh(pool.filter((q) => q.typ === 'RECHNEN')), boss.rechnenMin || 0);
  if (boss.wisoFragen > 0 && world.id !== 'WISO') {
    const wiso = data.worlds.find((w) => w.id === 'WISO');
    if (wiso) take(fresh(wiso.questions.filter((q) => q.level >= 4 && q.typ !== 'RECHNEN')), boss.wisoFragen);
  }
  take(fresh(pool.filter((q) => q.typ !== 'RECHNEN')), total);
  take(fresh(pool), total); // falls zu wenig MC-Fragen: weitere Rechenaufgaben
  return shuffle(picked);
}
