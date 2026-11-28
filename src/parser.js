// Parser fuer die Fragendatei (2026_11_28_AllAP.txt, Version 5).
//
// Fragetypen: MC1, MC2 (Antworten A–E) und RECHNEN (Zahl eingeben).
// Weitere Bloecke: [GLOSSAR] (Fachwoerter), [BOSS] (Bosskaempfe), [ERFOLG] (Freischaltungen),
// [BERUF]/[WELT] (Info-Blatt).
// Gelesen werden nur Bloecke, deren Start- und Endmarke ganz am
// Zeilenanfang stehen. Eingerueckte Beispiele in den Beschreibungen zaehlen nicht.
// Robust gegen Leerzeilen, Windows-/Unix-Zeilenumbrueche, Leerzeichen am Ende und
// mehrzeilige Werte (eingerueckte Folgezeile = gehoert zum Feld davor).
// Fehlerhafte Fragen werden uebersprungen und als Warnung gemeldet.

const FIELD_RE = /^([A-ZÄÖÜ][A-ZÄÖÜ0-9_]*)\s*:\s?(.*)$/;
const ANSWER_RE = /^([A-H])\)\s*(.*)$/;
const LETTERS = 'ABCDEFGH';

function normalize(txt) {
  return String(txt ?? '')
    .replace(/^﻿/, '')
    .replace(/\r\n?/g, '\n')
    .replace(/\t/g, '    ')
    .replace(/ /g, ' ')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''));
}

// Bloecke mit Start-/Endmarke am Zeilenanfang
function blocks(lines, tag) {
  const out = [];
  let cur = null;
  lines.forEach((line, i) => {
    if (line === `[${tag}]`) {
      if (cur) out.push({ ...cur, unclosed: true });
      cur = { line: i + 1, lines: [] };
    } else if (line === `[/${tag}]`) {
      if (cur) out.push(cur);
      cur = null;
    } else if (cur) cur.lines.push(line);
  });
  if (cur) out.push({ ...cur, unclosed: true });
  return out;
}

// Felder eines Blocks: "FELD: Wert", Antworten "A) Text", Folgezeilen eingerueckt
function readFields(lines) {
  const fields = {};
  const answers = [];
  let target = null; // { kind: 'field', key } | { kind: 'answer', idx }
  const append = (text) => {
    if (!target) return;
    if (target.kind === 'field') fields[target.key] = (fields[target.key] ? fields[target.key] + ' ' : '') + text;
    else answers[target.idx].text = (answers[target.idx].text + ' ' + text).trim();
  };
  for (const raw of lines) {
    if (!raw.trim()) continue;
    if (/^\s/.test(raw)) {
      append(raw.trim());
      continue;
    }
    const a = raw.match(ANSWER_RE);
    if (a) {
      answers.push({ letter: a[1], text: a[2].trim() });
      target = { kind: 'answer', idx: answers.length - 1 };
      continue;
    }
    const f = raw.match(FIELD_RE);
    if (f) {
      fields[f[1]] = f[2].trim();
      target = { kind: 'field', key: f[1] };
      continue;
    }
    append(raw.trim()); // unbekannte Zeile ohne Einrueckung: an das letzte Feld haengen
  }
  return { fields, answers };
}

const list = (s) =>
  String(s || '')
    .split(/[,;]/)
    .map((x) => x.trim())
    .filter(Boolean);

// Zahl im deutschen Format ("1.234,56", "20,52", "0,01") -> Number oder null
export function parseGermanNumber(s) {
  const t = String(s ?? '').replace(/\s/g, '');
  if (!/^-?[\d.,]+$/.test(t)) return null;
  const v = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function buildQuestion(block, warn) {
  const { fields: f, answers } = readFields(block.lines);
  const where = f.ID ? `Frage ${f.ID}` : `Frage in Zeile ${block.line}`;
  const fail = (msg) => {
    warn(`${where}: ${msg} – wird übersprungen`);
    return null;
  };
  if (block.unclosed) return fail('[/FRAGE] fehlt');
  if (!f.ID) return fail('ID fehlt');
  const level = parseInt(f.LEVEL, 10);
  if (!(level >= 1 && level <= 5)) return fail(`LEVEL "${f.LEVEL ?? ''}" ist nicht 1 bis 5`);
  const berufe = list(f.BERUFE).map((b) => b.toUpperCase());
  if (!berufe.length) return fail('BERUFE fehlt');
  if (!f.FRAGE) return fail('FRAGE fehlt');
  if ((f.TYP || '').toUpperCase() === 'RECHNEN') {
    const num = parseGermanNumber(f.LOESUNG);
    if (num == null) return fail(`LOESUNG "${f.LOESUNG ?? ''}" ist keine Zahl`);
    const tol = parseGermanNumber(f.TOLERANZ) ?? 0;
    if (!f.ERKLAERUNG) warn(`${where}: ERKLAERUNG fehlt`);
    const einheit = !f.EINHEIT || f.EINHEIT === '-' ? '' : f.EINHEIT;
    return {
      id: f.ID,
      level,
      tags: list(f.TAGS),
      berufe,
      bereich: (f.BEREICH || 'SONST').toUpperCase(),
      thema: f.THEMA || f.BEREICH || '',
      typ: 'RECHNEN',
      situation: f.SITUATION || '',
      frage: f.FRAGE,
      answers: [],
      solution: [],
      num,
      tol,
      einheit,
      loesungText: f.LOESUNG.trim(),
      tipp: f.TIPP || '',
      erklaerung: f.ERKLAERUNG || '',
      quelle: f.QUELLE || '',
      fields: f,
    };
  }
  if (answers.length < 2) return fail('weniger als 2 Antworten');
  const seen = new Set();
  for (const a of answers) {
    if (seen.has(a.letter)) return fail(`Antwort ${a.letter}) doppelt`);
    seen.add(a.letter);
    if (!a.text) return fail(`Antwort ${a.letter}) ist leer`);
  }
  if (!f.LOESUNG) return fail('LOESUNG fehlt');
  const sol = [...new Set((f.LOESUNG.toUpperCase().match(/[A-H]/g) || []))];
  if (!sol.length) return fail(`LOESUNG "${f.LOESUNG}" enthält keinen Buchstaben`);
  const missing = sol.filter((l) => !seen.has(l));
  if (missing.length) return fail(`LOESUNG nennt ${missing.join(', ')}, diese Antwort gibt es nicht`);
  let typ = (f.TYP || '').toUpperCase();
  const expected = sol.length === 1 ? 'MC1' : sol.length === 2 ? 'MC2' : null;
  if (!expected) return fail('LOESUNG muss 1 oder 2 Buchstaben haben');
  if (typ !== expected) {
    warn(`${where}: TYP "${f.TYP || ''}" passt nicht zur LOESUNG, verwende ${expected}`);
    typ = expected;
  }
  if (!f.ERKLAERUNG) warn(`${where}: ERKLAERUNG fehlt`);
  if (!f.BEREICH) warn(`${where}: BEREICH fehlt`);
  return {
    id: f.ID,
    level,
    tags: list(f.TAGS),
    berufe,
    bereich: (f.BEREICH || 'SONST').toUpperCase(),
    thema: f.THEMA || f.BEREICH || '',
    typ,
    situation: f.SITUATION || '',
    frage: f.FRAGE,
    answers,
    solution: sol,
    erklaerung: f.ERKLAERUNG || '',
    quelle: f.QUELLE || '',
    fields: f,
  };
}

// --- Beschreibungsteile der Datei ------------------------------------------------------------

// Abschnitt mit der Ueberschrift "3.2 ..." bis zur naechsten Unterueberschrift
function section(lines, startRe) {
  const i = lines.findIndex((l) => startRe.test(l));
  if (i < 0) return [];
  const out = [];
  for (let k = i + 1; k < lines.length; k++) {
    const l = lines[k];
    if (/^\d+\.\d+\s/.test(l) || /^={5,}/.test(l)) break;
    out.push(l);
  }
  return out;
}

function parseBereiche(lines) {
  const names = {};
  for (const l of section(lines, /^3\.2\s/)) {
    const m = l.match(/^\s+([A-Z]{2,4}(?:-[A-Z]{2,4})?)\s{2,}(.+)$/);
    if (m) names[m[1]] = m[2].trim();
  }
  return names;
}

function parseWorldList(lines) {
  const worlds = [];
  for (const l of section(lines, /^3\.1\s/)) {
    const m = l.match(/^\s{2}([A-Z][A-Z-]+)\s{2,}(.+?)\s*$/);
    if (m && !/^TAGS/.test(m[1])) {
      const k = m[2].match(/^(.*?)\s*\((\d{4})\)$/);
      worlds.push({ id: m[1], name: k ? k[1] : m[2], kennziffer: k ? k[2] : '' });
    }
  }
  return worlds;
}

// [BERUF]- und [WELT]-Bloecke fuer das Info-Blatt: Felder + Pruefungsteile
function parseInfo(block) {
  const info = { fields: {}, levels: [] };
  let lastKey = null;
  let level = null;
  let station = null;
  for (const raw of block.lines) {
    if (!raw.trim()) continue;
    const top = !/^\s/.test(raw) && raw.match(FIELD_RE);
    if (top) {
      lastKey = top[1];
      if (/^LEVEL_\d/.test(lastKey)) {
        level = { title: top[2].trim(), stations: [] };
        info.levels.push(level);
        station = null;
      } else info.fields[lastKey] = top[2].trim();
      continue;
    }
    const t = raw.trim();
    const st = t.match(/^STATION:\s*(.*)$/);
    if (st && level) {
      station = { name: st[1], details: [] };
      level.stations.push(station);
      lastKey = null;
      continue;
    }
    if (station && /^(ART|TEIL|GEWICHTUNG|FORMAT|THEMEN|HINWEIS)/.test(t)) {
      station.details.push(t);
      continue;
    }
    if (station && /^\s{9,}/.test(raw) && !/^(ART|TEIL)/.test(t) && station.details.length === 0) {
      station.name += ' ' + t; // umbrochener Stationsname
      continue;
    }
    if (station) {
      if (station.details.length) station.details[station.details.length - 1] += ' ' + t;
      continue;
    }
    if (lastKey && info.fields[lastKey] != null) info.fields[lastKey] += ' ' + t;
    else if (level) level.title += ' ' + t;
  }
  info.id = info.fields.ID;
  return info;
}

// --- Haupteinstieg -----------------------------------------------------------------------------

export function parseFragen(txt) {
  const lines = normalize(txt);
  const warnings = [];
  const warn = (w) => warnings.push(w);

  const questions = [];
  const byId = {};
  for (const b of blocks(lines, 'FRAGE')) {
    const q = buildQuestion(b, warn);
    if (!q) continue;
    if (byId[q.id]) {
      warn(`Frage ${q.id}: ID doppelt – zweite Frage wird übersprungen`);
      continue;
    }
    byId[q.id] = q;
    questions.push(q);
  }

  const bereichNames = parseBereiche(lines);
  const infos = {};
  for (const b of [...blocks(lines, 'BERUF'), ...blocks(lines, 'WELT')]) {
    const i = parseInfo(b);
    if (i.id) infos[i.id] = i;
  }

  // Welten: Reihenfolge aus Abschnitt 3.1, dazu alle Kuerzel aus BERUFE
  const worlds = parseWorldList(lines);
  const known = new Set(worlds.map((w) => w.id));
  for (const q of questions)
    for (const b of q.berufe)
      if (!known.has(b)) {
        known.add(b);
        worlds.push({ id: b, name: infos[b]?.fields.NAME || b, kennziffer: '' });
        warn(`Welt ${b} kommt in BERUFE vor, steht aber nicht in Abschnitt 3.1`);
      }
  for (const w of worlds) {
    w.info = infos[w.id] || null;
    w.questions = questions.filter((q) => q.berufe.includes(w.id));
    w.byLevel = [1, 2, 3, 4, 5].map((l) => w.questions.filter((q) => q.level === l));
    w.bereiche = [...new Set(w.questions.map((q) => q.bereich))].sort();
  }
  for (const q of questions) if (!bereichNames[q.bereich]) bereichNames[q.bereich] = q.bereich;

  const glossar = blocks(lines, 'GLOSSAR')
    .map((b) => parseGlossar(b, warn))
    .filter(Boolean);
  const bosses = blocks(lines, 'BOSS')
    .map((b) => parseBoss(b, warn))
    .filter(Boolean);
  const erfolge = blocks(lines, 'ERFOLG')
    .map(parseErfolg)
    .filter(Boolean);
  for (const w of worlds) {
    w.glossar = glossar.filter((g) => g.berufe.includes(w.id) || (w.id === 'WISO' && g.bereich.startsWith('WIS-')));
    w.bosses = bosses.filter((b) => b.world === w.id).sort((a, b) => a.nr - b.nr);
  }

  return { questions, byId, worlds, bereichNames, warnings, glossar, bosses, erfolge };
}

// --- Glossar, Bosse, Erfolge -------------------------------------------------------------------

// [GLOSSAR]: Kopf (BEREICH, NAME, BERUFE), dann je Begriff BEGRIFF ... BEISPIEL und "---"
function parseGlossar(block, warn) {
  const head = {};
  const items = [];
  let cur = null;
  let lastObj = head;
  let lastKey = null;
  const flush = () => {
    if (cur && cur.BEGRIFF) items.push(cur);
    cur = null;
  };
  for (const raw of block.lines) {
    if (!raw.trim()) continue;
    if (raw.trim() === '---') {
      flush();
      lastKey = null;
      continue;
    }
    if (/^\s/.test(raw)) {
      if (lastKey) lastObj[lastKey] += ' ' + raw.trim();
      continue;
    }
    const f = raw.match(FIELD_RE);
    if (!f) continue;
    if (f[1] === 'BEGRIFF') {
      flush();
      cur = {};
    }
    lastObj = cur || head;
    lastKey = f[1];
    lastObj[lastKey] = f[2].trim();
  }
  flush();
  const bereich = (head.BEREICH || '').toUpperCase();
  if (!bereich) {
    warn(`Glossar in Zeile ${block.line}: BEREICH fehlt – wird übersprungen`);
    return null;
  }
  const dash = (v) => (!v || v === '–' || v === '-' ? '' : v);
  return {
    bereich,
    name: head.NAME || bereich,
    berufe: list(head.BERUFE).map((b) => b.toUpperCase()),
    items: items
      .filter((t) => t.ERKLAERUNG)
      .map((t) => ({
        key: `${bereich}:${t.BEGRIFF}`,
        bereich,
        begriff: t.BEGRIFF,
        artikel: dash(t.ARTIKEL),
        plural: dash(t.PLURAL),
        erklaerung: t.ERKLAERUNG,
        beispiel: t.BEISPIEL || '',
      })),
  };
}

function parseBoss(block, warn) {
  const { fields: f } = readFields(block.lines);
  const nr = parseInt(f.NR, 10);
  if (!f.WELT || !(nr >= 1)) {
    warn(`Boss in Zeile ${block.line}: WELT oder NR fehlt – wird übersprungen`);
    return null;
  }
  const num = (v, d) => (Number.isFinite(parseInt(v, 10)) ? parseInt(v, 10) : d);
  const ber = (f.BEREICHE || 'ALLE').toUpperCase();
  return {
    world: f.WELT.toUpperCase(),
    nr,
    name: f.NAME || `Boss ${nr}`,
    rolle: f.ROLLE || '',
    pruefungsbereich: f.PRUEFUNGSBEREICH || '',
    bereiche: ber === 'ALLE' ? null : list(ber),
    fragen: num(f.FRAGEN, 12),
    rechnenMin: num(f.RECHNEN_MIN, 0),
    wisoFragen: num(f.WISO_FRAGEN, 0),
    leben: num(f.LEBEN, 3),
    spruch: f.SPRUCH || '',
    aussehen: f.AUSSEHEN || '',
  };
}

function parseErfolg(block) {
  const { fields: f } = readFields(block.lines);
  if (!f.ID) return null;
  return { id: f.ID, name: f.NAME || f.ID, bedingung: f.BEDINGUNG || '', kategorie: f.KATEGORIE || '', beschreibung: f.BESCHREIBUNG || '' };
}

// Kontrolle in der Browser-Konsole: Fragen je Welt und Level, Warnungen
export function reportToConsole(data, label = 'Fragendatei') {
  try {
    const rechnen = data.questions.filter((q) => q.typ === 'RECHNEN').length;
    const terms = (data.glossar || []).reduce((s, g) => s + g.items.length, 0);
    console.groupCollapsed?.(
      `${label}: ${data.questions.length} Fragen (davon ${rechnen} Rechenaufgaben), ${terms} Fachwörter, ${(data.bosses || []).length} Bosse, ${data.worlds.length} Welten, ${data.warnings.length} Warnungen`
    );
    console.table(
      Object.fromEntries(data.worlds.map((w) => [w.id, Object.fromEntries(w.byLevel.map((l, i) => [`L${i + 1}`, l.length]))]))
    );
    for (const w of data.worlds)
      w.byLevel.forEach((l, i) => {
        if (l.length < 20) console.warn(`${w.id} Level ${i + 1}: nur ${l.length} Fragen (20 nötig, dazu Ersatzfragen)`);
      });
    data.warnings.forEach((w) => console.warn(w));
    console.groupEnd?.();
  } catch {
    /* Konsole nicht verfuegbar */
  }
}

export const letterAt = (i) => LETTERS[i];
