import * as THREE from 'three';
import { FRAGEN_TXT } from './data/fragen.js';
import { parseFragen, reportToConsole } from './parser.js';
import * as store from './storage.js';
import * as ex from './exam.js';
import { createGame } from './game.js';
import { createCard, feedbackHtml, esc } from './ui-card.js';
import { createAudio } from './audio.js';
import { createPreview } from './preview.js';
import { FUR_COLORS, HATS, TOPS, ACCESSORIES, CLOTH_COLORS, SHOES, SHOE_COLORS, HAT_SPECIAL, APRON_SPECIAL } from './mouse.js';
import { berufIcon, cheeseSvg } from './icons.js';
import * as view from './view.js';
import { drawCertificate } from './certificate.js';
import { createGlossary } from './glossary.js';
import { createBoss, bossSvg } from './boss.js';
import { checkAchievements, achievementsHtml, lockHint } from './achievements.js';

const $ = (id) => document.getElementById(id);
const screenRoot = $('screen-root');
const modalRoot = $('modal-root');
const TEACHER_CODE = '2026';

// ------------------------------------------------------------------------------------------------
// Daten und Zustand
// ------------------------------------------------------------------------------------------------
store.loadState();
const S = store.getState();
const audio = createAudio(S.settings.sound);
let data = null;
let dataSource = 'eingebaut';
let preview = null;
let renderer = null;
let game = null;
let card = null;
let run = null;
let currentWorld = null;
let worldTab = 'story';

function loadData() {
  const custom = store.loadCustomTxt();
  if (custom) {
    const d = parseFragen(custom);
    if (d.questions.length) {
      data = d;
      dataSource = 'eigene';
      reportToConsole(d, 'Eigene Fragendatei');
      return;
    }
  }
  data = parseFragen(FRAGEN_TXT);
  dataSource = 'eingebaut';
  reportToConsole(data);
}
loadData();
const worldById = (id) => data.worlds.find((w) => w.id === id);

// Kurznamen fuer die Kacheln (aus Abschnitt 3.1 der Datei)
// weiche Trennstellen in langen Woertern (fuer schmale Handy-Kacheln)
const SOFT = [
  ['Restaurantservice', 'Restaurant­service'],
  ['Systemgastronomie', 'System­gastronomie'],
  ['Veranstaltungsgastronomie', 'Veranstaltungs­gastronomie'],
  ['Hotelmanagement', 'Hotel­management'],
  ['Hotelfachmann', 'Hotel­fach­mann'],
  ['Hotelfachfrau', 'Hotel­fach­frau'],
];
const soft = (s) => SOFT.reduce((t, [a, b]) => t.split(a).join(b), s);
const shortName = (w) =>
  soft(w.id === 'WISO' ? 'Wirtschaft und Soziales' : w.name.replace('Fachkraft für Gastronomie – ', 'Fachkraft Gastro – ').replace('Fachmann/-frau für ', ''));

// Ausrichtung (aus der letzten Version, jetzt in den Einstellungen)
const touchDevice = () => matchMedia('(pointer: coarse)').matches;
document.body.classList.toggle('touch', touchDevice());
view.initView({ preference: S.settings.orientation || 'auto', touch: touchDevice });

// ------------------------------------------------------------------------------------------------
// Hilfen fuer Bildschirme
// ------------------------------------------------------------------------------------------------
function disposePreview() {
  if (preview) {
    preview.dispose();
    preview = null;
  }
}
function show(html, cls = '') {
  disposePreview();
  closeModal();
  screenRoot.innerHTML = `<div class="screen ${cls}">${html}</div>`;
  const scr = screenRoot.firstElementChild;
  scr.scrollTop = 0;
  scr.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => routes[b.dataset.back]()));
  return scr;
}
function modal(html, cls = '') {
  modalRoot.innerHTML = `<div class="sheet-backdrop"><div class="sheet ${cls}" role="dialog" aria-modal="true">${html}</div></div>`;
  const el = modalRoot.querySelector('.sheet');
  modalRoot.querySelector('.sheet-backdrop').addEventListener('click', (e) => {
    if (e.target === e.currentTarget && !el.classList.contains('sticky')) closeModal();
  });
  el.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeModal));
  requestAnimationFrame(() => el.classList.add('open'));
  return el;
}
function closeModal() {
  modalRoot.innerHTML = '';
}
let toastTimer = 0;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}
const starStr = (n, max = 3) => `<span class="stars" aria-label="${n} von ${max} Sternen">${'★'.repeat(n)}<span class="off">${'★'.repeat(Math.max(0, max - n))}</span></span>`;

function setSound(on) {
  audio.setEnabled(on);
  store.setSetting('sound', on);
  audio.play('click');
  document.querySelectorAll('[data-sound]').forEach((b) => (b.textContent = on ? '🔊' : '🔇'));
  if (game) audio.music(true);
}

// ------------------------------------------------------------------------------------------------
// Bildschirme
// ------------------------------------------------------------------------------------------------
const routes = {
  // ---- Startbildschirm ----
  title() {
    stopGame();
    const saved = store.savedRun();
    const savedWorld = saved && worldById(saved.worldId);
    const tiles = data.worlds
      .filter((w) => w.id !== 'WISO')
      .map((w) => worldTile(w))
      .join('');
    const wiso = worldById('WISO');
    const scr = show(
      `<header class="top">
        <h1 class="logo" id="logo" title="Prüfungsfit mit der Maus">Prüfungsfit <span>mit der Maus</span></h1>
        <button class="icon-btn" data-act="settings" aria-label="Einstellungen">⚙️</button>
      </header>
      <section class="hero">
        <div class="preview hero-preview" id="pv"></div>
        <div class="hero-actions">
          <button class="btn secondary" data-act="editor">🐭 Maus gestalten</button>
          <button class="btn secondary" data-act="cheese">🧀 Käsesammlung <span class="count">${store.cheeseCount()}</span></button>
          <button class="btn secondary wide" data-act="achievements">🏆 Erfolge <span class="count">${Object.keys(S.achievements || {}).length}/4</span></button>
        </div>
      </section>
      ${savedWorld ? `<button class="resume" data-act="resume"><span>▶ Weiterspielen</span><small>${esc(shortName(savedWorld))} · ${saved.mode === 'story' ? `Level ${saved.level}` : 'Übung'} · Station ${saved.index + 1}/${saved.stations.length}</small></button>` : ''}
      <h2 class="section-title">Wähle deine Welt</h2>
      <div class="world-grid">${tiles}</div>
      ${wiso ? worldTile(wiso, true) : ''}
      ${dataSource === 'eigene' ? '<p class="note-src">Es wird eine eigene Fragendatei verwendet (Lehrkraft-Bereich).</p>' : ''}`,
      'title-screen'
    );
    preview = createPreview(scr.querySelector('#pv'), S.design, { mood: 'wave' });
    scr.querySelector('[data-act=editor]').addEventListener('click', () => routes.editor({ back: 'title' }));
    scr.querySelector('[data-act=cheese]').addEventListener('click', routes.collection);
    scr.querySelector('[data-act=achievements]').addEventListener('click', routes.achievements);
    scr.querySelector('[data-act=settings]').addEventListener('click', openSettings);
    scr.querySelector('[data-act=resume]')?.addEventListener('click', () => resumeRun(saved));
    scr.querySelectorAll('[data-world]').forEach((t) =>
      t.addEventListener('click', (e) => {
        if (e.target.closest('[data-info]')) return;
        currentWorld = worldById(t.dataset.world);
        audio.play('click');
        routes.world();
      })
    );
    scr.querySelectorAll('[data-info]').forEach((b) => b.addEventListener('click', () => openInfo(worldById(b.dataset.info))));
    // Lehrkraft-Zugang: Logo lange gedrueckt halten
    let pressT = 0;
    const logo = scr.querySelector('#logo');
    logo.addEventListener('pointerdown', () => (pressT = setTimeout(openTeacherCode, 1200)));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => logo.addEventListener(ev, () => clearTimeout(pressT)));
    if (!titleChecked) {
      titleChecked = true;
      afterProgress(); // Erfolge aus Version 2 nachtraeglich freischalten
    }
  },

  // ---- Erfolge ----
  achievements() {
    show(
      `<header class="top"><button class="icon-btn" data-back="title" aria-label="Zurück">←</button><h1>🏆 Erfolge</h1></header>
       <p class="sub">Neue Teile für deine Maus. Was du freigeschaltet hast, findest du unter „Maus gestalten“.</p>
       <div class="ach-list">${achievementsHtml(data, store)}</div>`,
      'ach-screen'
    );
  },

  // ---- Welt-Menue ----
  world() {
    stopGame();
    const w = currentWorld;
    const scr = show(
      `<header class="top world-top">
        <button class="icon-btn" data-back="title" aria-label="Zurück">←</button>
        <div class="world-title"><span class="wt-icon">${berufIcon(w.id, w.name)}</span><h1>${esc(shortName(w))}</h1></div>
        <button class="icon-btn" data-info="${w.id}" aria-label="Infos zur Prüfung">i</button>
      </header>
      <div class="tabs" role="tablist">
        <button role="tab" class="tab ${worldTab === 'story' ? 'active' : ''}" data-tab="story" aria-selected="${worldTab === 'story'}">Storymodus</button>
        <button role="tab" class="tab ${worldTab === 'practice' ? 'active' : ''}" data-tab="practice" aria-selected="${worldTab === 'practice'}">Übungsmodus</button>
      </div>
      <div class="tab-body">${worldTab === 'story' ? levelPath(w) : practiceList(w)}</div>`,
      'world-screen'
    );
    scr.querySelectorAll('[data-tab]').forEach((t) =>
      t.addEventListener('click', () => {
        worldTab = t.dataset.tab;
        routes.world();
      })
    );
    scr.querySelector('[data-info]').addEventListener('click', () => openInfo(w));
    scr.querySelectorAll('[data-level]').forEach((n) =>
      n.addEventListener('click', () => {
        const lv = +n.dataset.level;
        if (!store.levelUnlocked(w.id, lv)) {
          n.classList.add('shake');
          setTimeout(() => n.classList.remove('shake'), 500);
          toast(`Erst Level ${lv - 1} mit mindestens 1 Stern schaffen.`);
          return;
        }
        const saved = store.savedRun();
        if (saved && saved.worldId === w.id && saved.mode === 'story' && saved.level === lv) {
          const m = modal(
            `<h2>Level ${lv} fortsetzen?</h2><p>Du warst bei Station ${saved.index + 1} von ${saved.stations.length}.</p>
             <div class="sheet-actions"><button class="btn primary big" data-a="go">Weiter bei Station ${saved.index + 1}</button><button class="btn secondary" data-a="new">Neu starten</button></div>`
          );
          m.querySelector('[data-a=go]').addEventListener('click', () => resumeRun(saved));
          m.querySelector('[data-a=new]').addEventListener('click', () => startStory(w, lv));
        } else startStory(w, lv);
      })
    );
    scr.querySelectorAll('[data-boss]').forEach((b) =>
      b.addEventListener('click', () => {
        const boss = w.bosses.find((x) => x.nr === +b.dataset.boss);
        if (boss) bossMod.intro(w, boss, () => { worldTab = 'story'; routes.world(); });
      })
    );
    scr.querySelector('[data-act=gloss]')?.addEventListener('click', () => glossMod.overview(w, () => { worldTab = 'practice'; routes.world(); }));
    scr.querySelectorAll('[data-practice]').forEach((b) =>
      b.addEventListener('click', () => {
        const kind = b.dataset.practice;
        if (kind === 'calc') {
          const qs = ex.practiceQuestions(w, { typ: 'RECHNEN' });
          if (!qs.length) return toast('In dieser Welt gibt es keine Rechenaufgaben.');
          return startPractice(w, qs, 'Nur Rechnen', null, 'RECHNEN');
        }
        if (kind === 'mistakes') {
          const ids = store.mistakeIds(w.questions);
          if (!ids.length) return toast('Noch keine Fehler gespeichert – super!');
          startPractice(w, ex.practiceQuestions(w, { ids }), 'Meine Fehler');
        } else if (kind === 'mixed') startPractice(w, ex.practiceQuestions(w), 'Gemischt');
        else startPractice(w, ex.practiceQuestions(w, { bereich: kind }), data.bereichNames[kind] || kind, kind);
      })
    );
  },

  // ---- Kaesesammlung ----
  collection() {
    const rows = data.worlds
      .map((w, wi) => {
        const cells = [1, 2, 3, 4, 5]
          .map((lv) => {
            const p = store.levelProgress(w.id, lv);
            const big = lv === 5;
            const svgHtml = p?.done
              ? big && p.stars >= 1
                ? cheeseSvg(w.id, { big: true, stars: p.stars, size: 52 })
                : cheeseSvg(w.id, { stars: p.stars, index: wi, size: 46 })
              : cheeseSvg(w.id, { empty: true, size: 44 });
            const label = p?.done ? (p.stars === 0 ? 'angeknabbert' : `${p.stars} ★`) : 'leer';
            return `<div class="cell ${p?.done ? '' : 'empty'} ${big ? 'big' : ''}" title="Level ${lv}: ${label}">${svgHtml}<small>L${lv}</small></div>`;
          })
          .join('');
        const nb = (w.bosses || []).length;
        const medals = nb
          ? `<div class="boss-medals" aria-label="Bosskämpfe">${w.bosses
              .map((b) => `<span class="medal ${store.bossBeaten(w.id, b.nr) ? 'won' : ''}" title="Boss ${b.nr}: ${esc(b.name)}">🏅</span>`)
              .join('')}<span class="trophy ${store.bossesBeaten(w.id) >= nb ? 'won' : ''}" title="Meister-Pokal">🏆</span></div>`
          : '';
        return `<div class="shelf-row"><div class="shelf-label"><span>${berufIcon(w.id, w.name)}</span><b>${esc(shortName(w))}</b><small>${esc(ex.cheeseFor(w.id, wi).name)}</small></div><div class="shelf-cells">${cells}</div>${medals}</div>`;
      })
      .join('');
    show(
      `<header class="top"><button class="icon-btn" data-back="title" aria-label="Zurück">←</button><h1>Käsesammlung</h1><span class="count big">${store.cheeseCount()} / ${data.worlds.length * 5}</span></header>
       <p class="sub">Ein Käse pro geschafftem Level. 3 Sterne = Goldrand. Level 5 = der große goldene Käse. 🏅 = Boss besiegt, 🏆 = alle 4 Bosse einer Welt besiegt.</p>
       <div class="shelf">${rows}</div>`,
      'collection-screen'
    );
  },

  // ---- Maus-Editor ----
  editor({ back = 'title', then = null, fromPause = false } = {}) {
    let d = { ...S.design };
    const open = (key) => !key || store.hasAchievement(key);
    const tabs = [
      ['fell', 'Fell'],
      ['muetze', 'Kochmütze'],
      ['kleidung', 'Kleidung'],
      ['schuhe', 'Schuhe'],
      ['zubehoer', 'Zubehör'],
      ['name', 'Name'],
    ];
    let tab = 'fell';
    const sw = (list, key, special = null) =>
      list
        .map((c) => {
          const v = typeof c === 'string' ? c : c.value;
          const nm = typeof c === 'string' ? c : c.name;
          return `<button class="swatch" data-key="${key}" data-val="${v}" style="--c:${v}" aria-label="${esc(nm)}"></button>`;
        })
        .join('') +
      (special
        ? `<button class="swatch special ${open(special.unlock) ? '' : 'locked'}" data-key="${key}" data-val="${special.value}" ${open(special.unlock) ? '' : `data-locked="${special.unlock}"`} style="--c:#ccc;background:${special.css}" aria-label="${esc(special.name)}" title="${esc(special.name)}">${open(special.unlock) ? '' : '🔒'}</button>`
        : '');
    const ch = (list, key) =>
      list
        .map((o) => {
          const locked = !open(o.unlock);
          return `<button class="choice ${locked ? 'locked' : ''}" data-key="${key}" data-val="${o.id}" ${locked ? `data-locked="${o.unlock}"` : ''}>${locked ? '🔒 ' : ''}${esc(o.name)}</button>`;
        })
        .join('');
    const lockNote = (key) => (open(key) ? '' : `<p class="hint">${esc(lockHint(data, key))}</p>`);
    const panels = {
      fell: `<div class="swatches">${sw(FUR_COLORS, 'fur')}<label class="picker"><input type="color" data-key="fur" value="${d.fur}"><span>eigene Farbe</span></label></div>`,
      muetze: `<div class="choices">${ch(HATS, 'hat')}</div><h4>Farbe</h4><div class="swatches">${sw(CLOTH_COLORS, 'hatColor', HAT_SPECIAL)}</div>${lockNote(HAT_SPECIAL.unlock)}`,
      kleidung: `<div class="choices">${ch(TOPS, 'top')}</div><h4>Farbe</h4><div class="swatches">${sw(CLOTH_COLORS, 'topColor')}</div>
        <h4>Schürze</h4><div class="choices"><button class="choice" data-key="apron" data-val="true">mit Schürze</button><button class="choice" data-key="apron" data-val="false">ohne</button></div><div class="swatches">${sw(CLOTH_COLORS, 'apronColor', APRON_SPECIAL)}</div>${lockNote(APRON_SPECIAL.unlock)}`,
      schuhe: `<div class="choices">${ch(SHOES, 'shoes')}</div><h4>Farbe</h4><div class="swatches">${sw(SHOE_COLORS, 'shoeColor')}</div>
        ${lockNote('GOLDCLOGS')}`,
      zubehoer: `<div class="choices">${ch(ACCESSORIES, 'accessory')}</div>${lockNote('WORTMEISTER')}`,
      name: `<label class="field"><span>Name deiner Maus</span><input id="mouse-name" maxlength="16" value="${esc(d.name)}" autocomplete="off"></label>`,
    };
    const scr = show(
      `<header class="top"><button class="icon-btn" data-act="back" aria-label="Zurück">←</button><h1>Maus gestalten</h1></header>
       <div class="editor">
         <div class="editor-preview"><div class="preview" id="pv"></div><div class="name-preview" id="name-preview"></div></div>
         <div class="editor-panel">
           <div class="editor-tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" class="etab" data-tab="${k}">${l}</button>`).join('')}</div>
           <div class="editor-body"></div>
           <div class="editor-actions">
             <button class="btn secondary" data-act="random">🎲 Zufällig</button>
             <button class="btn secondary" data-act="reset">Zurücksetzen</button>
             <button class="btn primary big" data-act="done">Fertig</button>
           </div>
         </div>
       </div>`,
      'editor-screen'
    );
    preview = createPreview(scr.querySelector('#pv'), d, { mood: 'wave' });
    const body = scr.querySelector('.editor-body');
    const renderTab = () => {
      body.innerHTML = panels[tab];
      scr.querySelectorAll('.etab').forEach((t) => {
        t.classList.toggle('active', t.dataset.tab === tab);
        t.setAttribute('aria-selected', String(t.dataset.tab === tab));
        if (t.dataset.tab === tab) t.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      });
      body.querySelectorAll('[data-key][data-val]').forEach((b) =>
        b.addEventListener('click', () => {
          if (b.dataset.locked) return toast(lockHint(data, b.dataset.locked));
          const v = b.dataset.val;
          d[b.dataset.key] = v === 'true' ? true : v === 'false' ? false : v;
          if (b.dataset.key === 'apronColor') d.apron = true;
          if (b.dataset.key === 'shoes') d.shoeColor = SHOES.find((s) => s.id === v)?.color || d.shoeColor;
          audio.play('click');
          refresh();
        })
      );
      body.querySelector('input[type=color]')?.addEventListener('input', (e) => {
        d.fur = e.target.value;
        refresh();
      });
      body.querySelector('#mouse-name')?.addEventListener('input', (e) => {
        d.name = e.target.value.trim() || 'Chefmaus';
        scr.querySelector('#name-preview').textContent = d.name;
      });
      refresh(false);
    };
    const refresh = (rebuild = true) => {
      body.querySelectorAll('[data-key][data-val]').forEach((b) => b.classList.toggle('active', String(d[b.dataset.key]) === b.dataset.val));
      scr.querySelector('#name-preview').textContent = d.name || 'Chefmaus';
      if (rebuild) preview.setDesign(d);
    };
    scr.querySelectorAll('.etab').forEach((t) =>
      t.addEventListener('click', () => {
        tab = t.dataset.tab;
        renderTab();
      })
    );
    // Wischen zwischen den Kategorien
    let sx = null;
    body.addEventListener('pointerdown', (e) => (sx = e.clientX));
    body.addEventListener('pointerup', (e) => {
      if (sx == null) return;
      const dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) < 60) return;
      const i = tabs.findIndex(([k]) => k === tab);
      tab = tabs[(i + (dx < 0 ? 1 : tabs.length - 1)) % tabs.length][0];
      renderTab();
    });
    const pick = (l) => l[Math.floor(Math.random() * l.length)];
    scr.querySelector('[data-act=random]').addEventListener('click', () => {
      const shoe = pick(SHOES.filter((s) => open(s.unlock)));
      d = {
        ...d,
        fur: pick(FUR_COLORS).value,
        hat: pick(HATS).id,
        hatColor: pick(CLOTH_COLORS),
        top: pick(TOPS).id,
        topColor: pick(CLOTH_COLORS),
        apron: Math.random() < 0.6,
        apronColor: pick(CLOTH_COLORS),
        shoes: shoe.id,
        shoeColor: shoe.id === 'goldclogs' ? shoe.color : pick(SHOE_COLORS),
        accessory: pick(ACCESSORIES.filter((a) => open(a.unlock))).id,
      };
      preview.cheer();
      refresh();
    });
    scr.querySelector('[data-act=reset]').addEventListener('click', () => {
      d = { ...store.DEFAULT_DESIGN };
      renderTab();
      refresh();
    });
    const finish = () => {
      store.setDesign(d);
      audio.play('click');
      if (fromPause && game) {
        disposePreview();
        screenRoot.innerHTML = '';
        game.setDesign(S.design);
        game.resume();
      } else if (then) then();
      else routes[back]();
    };
    scr.querySelector('[data-act=done]').addEventListener('click', finish);
    scr.querySelector('[data-act=back]').addEventListener('click', () => {
      if (fromPause && game) {
        disposePreview();
        screenRoot.innerHTML = '';
        game.resume();
      } else routes[back]();
    });
    renderTab();
  },
};

function worldTile(w, wide = false) {
  const stars = store.worldStars(w.id);
  const bars = [1, 2, 3, 4, 5]
    .map((lv) => {
      const p = store.levelProgress(w.id, lv);
      return `<span class="seg ${p?.stars ? 'won' : p?.done ? 'done' : ''}"></span>`;
    })
    .join('');
  return `<div class="world-tile ${wide ? 'wide' : ''}" data-world="${w.id}" role="button" tabindex="0" aria-label="${esc(w.name)}">
    <button class="info-btn" data-info="${w.id}" aria-label="Infos zu ${esc(shortName(w))}">i</button>
    <span class="wt-icon">${berufIcon(w.id, w.name)}</span>
    <span class="wt-name">${esc(shortName(w))}</span>
    ${wide ? '<span class="wt-sub">Für alle Berufe – WiSo-Prüfung</span>' : ''}
    <span class="wt-stars">★ ${stars}/15</span>
    <span class="wt-bar" aria-label="Fortschritt Level 1 bis 5">${bars}</span>
  </div>`;
}

function levelPath(w) {
  const saved = store.savedRun();
  return `<ol class="level-path">${[1, 2, 3, 4, 5]
    .map((lv) => {
      const unlocked = store.levelUnlocked(w.id, lv);
      const p = store.levelProgress(w.id, lv);
      const n = w.byLevel[lv - 1].length;
      const resume = saved && saved.worldId === w.id && saved.mode === 'story' && saved.level === lv;
      const cheese = lv === 5 ? cheeseSvg(w.id, { big: true, stars: p?.stars || 1, size: 56 }) : cheeseSvg(w.id, { stars: p?.done ? p.stars : 1, size: 40 });
      return `<li class="node-wrap ${lv % 2 ? 'left' : 'right'}">
        <button class="level-node ${unlocked ? '' : 'locked'} ${lv === 5 ? 'exam' : ''} ${p?.done ? 'done' : ''}" data-level="${lv}" ${n < 1 ? 'disabled' : ''}>
          <span class="ln-num">${unlocked ? lv : '🔒'}</span>
          <span class="ln-text"><b>Level ${lv} – ${ex.LEVEL_NAMES[lv - 1]}</b>
            ${lv === 5 ? '<small class="exam-tag">Prüfungs-Level: der große Käse</small>' : ''}
            <small>${p?.done ? `${starStr(p.stars)} · bestes Ergebnis ${ex.fmt(p.best)} % · Note ${p.note}` : unlocked ? `${Math.min(20, n)} Stationen` : `Erst Level ${lv - 1} mit 1 Stern schaffen`}</small>
            ${resume ? `<small class="resume-tag">▶ Weiter bei Station ${saved.index + 1}</small>` : ''}</span>
          <span class="ln-cheese ${unlocked ? '' : 'dim'}">${cheese}</span>
        </button>
      </li>`;
    })
    .join('')}${bossNode(w)}</ol>`;
}

function bossNode(w) {
  if (!w.bosses?.length) return '';
  const open6 = store.bossUnlocked(w.id, 1);
  const beaten = store.bossesBeaten(w.id);
  return `<li class="node-wrap boss-wrap">
    <div class="level-node boss-node ${open6 ? '' : 'locked'}">
      <span class="ln-num">${open6 ? '6' : '🔒'}</span>
      <span class="ln-text"><b>Level 6 – Bosskämpfe</b>
        <small class="exam-tag">4 Bosse · kleine Abschlussprüfungen · 3 Leben</small>
        <small>${open6 ? `${beaten} von ${w.bosses.length} besiegt${beaten >= w.bosses.length ? ' · 🏆 Meister!' : ''}` : 'Erst Level 5 mit 1 Stern schaffen'}</small></span>
      <span class="ln-cheese">${beaten >= w.bosses.length ? '🏆' : '⚔️'}</span>
    </div>
    <div class="boss-row">${w.bosses
      .map((b) => {
        const un = store.bossUnlocked(w.id, b.nr);
        const won = store.bossBeaten(w.id, b.nr);
        return `<button class="boss-chip ${un ? '' : 'locked'} ${won ? 'won' : ''}" data-boss="${b.nr}" aria-label="Boss ${b.nr}: ${esc(b.name)}${un ? '' : ' (gesperrt)'}">
          ${bossSvg(b, { size: 74, locked: !un })}<small>${won ? '🏅 ' : un ? '' : '🔒 '}${esc(b.name)}</small></button>`;
      })
      .join('')}</div>
  </li>`;
}

function practiceList(w) {
  const mistakes = store.mistakeIds(w.questions).length;
  const items = w.bereiche
    .map((b) => {
      const n = w.questions.filter((q) => q.bereich === b).length;
      return `<button class="practice-item" data-practice="${b}"><span class="pi-name">${esc(data.bereichNames[b] || b)}</span><span class="pi-count">${n} Fragen</span></button>`;
    })
    .join('');
  const terms = (w.glossar || []).reduce((n, g) => n + g.items.length, 0);
  const masteredHere = (w.glossar || []).reduce((n, g) => n + g.items.filter((t) => store.termMastered(t.key)).length, 0);
  const calc = w.questions.filter((q) => q.typ === 'RECHNEN').length;
  return `${terms ? `<button class="gloss-tile" data-act="gloss"><span class="gt-icon">📚</span><span class="gt-text"><b>Fachwörter</b><small>${terms} Wörter · ${masteredHere} gemeistert · Stufe 1 und 2</small></span><span class="gt-go">›</span></button>` : ''}
    <div class="practice-top">
      <button class="btn primary big" data-practice="mixed">🔀 Gemischt</button>
      <button class="btn secondary big" data-practice="mistakes">📕 Meine Fehler <span class="count">${mistakes}</span></button>
      ${calc ? `<button class="btn secondary big wide" data-practice="calc">🧮 Nur Rechnen <span class="count">${calc}</span></button>` : ''}
    </div>
    <p class="sub">Eine Runde = 6 Fragen aus einem Bereich, von leicht nach schwer. Kein Käse, aber viel Übung.</p>
    <div class="practice-list">${items}</div>`;
}

// ------------------------------------------------------------------------------------------------
// Info-Blatt, Einstellungen, Lehrkraft
// ------------------------------------------------------------------------------------------------
function openInfo(w) {
  const f = w.info?.fields || {};
  const levels = (w.info?.levels || [])
    .map(
      (lv) => `<h4>${esc(lv.title)}</h4><ul class="exam-parts">${lv.stations
        .map((s) => `<li><b>${esc(s.name)}</b>${s.details.length ? `<small>${s.details.map((d) => esc(d.replace(/\(ID [^)]*\)/, ''))).join('<br>')}</small>` : ''}</li>`)
        .join('')}</ul>`
    )
    .join('');
  modal(
    `<header class="sheet-head"><h2>${esc(f.NAME || w.name)}</h2><button class="icon-btn" data-close aria-label="Schließen">✕</button></header>
     <dl class="facts">
       ${f.KENNZIFFER ? `<dt>Kennziffer</dt><dd>${esc(f.KENNZIFFER)}</dd>` : ''}
       ${f.DAUER_AUSBILDUNG ? `<dt>Ausbildung</dt><dd>${esc(f.DAUER_AUSBILDUNG)}</dd>` : ''}
       ${f.MODELLBETRIEB ? `<dt>Modellbetrieb</dt><dd>${esc(f.MODELLBETRIEB)}</dd>` : ''}
       ${f.GEWICHTUNG ? `<dt>Prüfung</dt><dd>${esc(f.GEWICHTUNG)}</dd>` : ''}
       ${f.INHALT ? `<dt>Inhalt</dt><dd>${esc(f.INHALT)}</dd>` : ''}
       ${f.ZUSATZQUALIFIKATION ? `<dt>Zusatzqualifikation</dt><dd>${esc(f.ZUSATZQUALIFIKATION)}</dd>` : ''}
       <dt>Fragen im Spiel</dt><dd>${w.questions.length} (Level 1–5: ${w.byLevel.map((l) => l.length).join(' / ')})</dd>
     </dl>
     ${levels ? `<h3>Prüfungsteile und Gewichtung</h3>${levels}` : ''}`,
    'info-sheet'
  );
}

function openSettings() {
  const s = S.settings;
  const tog = (key, label, sub = '') =>
    `<label class="setting"><span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" class="switch" data-set="${key}" ${s[key] ? 'checked' : ''}></label>`;
  const m = modal(
    `<header class="sheet-head"><h2>Einstellungen</h2><button class="icon-btn" data-close aria-label="Schließen">✕</button></header>
     ${tog('sound', 'Ton und Vibration', 'Musik, Klänge und Vibration bei falschen Antworten')}
     ${tog('confirm', 'Antwort bestätigen', 'Antippen wählt aus, „Prüfen“ wertet aus')}
     ${tog('timer', '60-Sekunden-Timer', 'Zeit abgelaufen zählt als falsch')}
     ${tog('sprachhilfe', 'Sprachhilfe bei Fachwörtern', 'Artikel farbig: der blau, die rot, das grün')}
     <div class="setting col"><b>Bildschirm</b><div class="choices">${['auto', 'hoch', 'quer']
       .map((o) => `<button class="choice ${view.preference() === o ? 'active' : ''}" data-orient="${o}">${{ auto: 'Automatisch', hoch: 'Hochformat', quer: 'Querformat' }[o]}</button>`)
       .join('')}</div></div>
     ${s.teacherAccess ? teacherSection() : '<p class="hint">Lehrkräfte: Logo auf dem Startbildschirm lange drücken.</p>'}
     <button class="btn bad" data-act="reset">Fortschritt zurücksetzen</button>`,
    'settings-sheet'
  );
  m.querySelectorAll('[data-set]').forEach((c) =>
    c.addEventListener('change', () => {
      if (c.dataset.set === 'sound') setSound(c.checked);
      else store.setSetting(c.dataset.set, c.checked);
      if (c.dataset.set === 'teacher') toast(c.checked ? 'Alle Level sind freigeschaltet.' : 'Level-Sperre ist wieder aktiv.');
    })
  );
  m.querySelectorAll('[data-orient]').forEach((b) =>
    b.addEventListener('click', () => {
      view.setPreference(b.dataset.orient);
      store.setSetting('orientation', b.dataset.orient);
      m.querySelectorAll('[data-orient]').forEach((x) => x.classList.toggle('active', x === b));
    })
  );
  m.querySelector('[data-act=reset]').addEventListener('click', () => {
    if (!confirm('Wirklich alle Sterne, Käse, Fehler-Statistik und unterbrochene Level löschen? Das Mausdesign bleibt.')) return;
    store.resetProgress();
    closeModal();
    toast('Fortschritt gelöscht.');
    routes.title();
  });
  bindTeacher(m);
}

function teacherSection() {
  return `<div class="teacher"><h3>Lehrkraft-Bereich</h3>
    ${`<label class="setting"><span><b>Alle Level freischalten (Lehrkraft-Modus)</b></span><input type="checkbox" class="switch" data-set="teacher" ${S.settings.teacher ? 'checked' : ''}></label>`}
    <p>Fragen: <b>${data.questions.length}</b> in ${data.worlds.length} Welten (${dataSource === 'eigene' ? 'eigene Datei, nur in diesem Browser' : 'eingebaute Datei'}).
    ${data.warnings.length ? `<details><summary>${data.warnings.length} Hinweise beim Einlesen</summary><ul>${data.warnings.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></details>` : 'Keine Fehler beim Einlesen.'}</p>
    <label class="btn secondary file-btn">Fragendatei laden (.txt)<input type="file" accept=".txt,.md,text/plain" hidden></label>
    ${dataSource === 'eigene' ? '<button class="btn secondary" data-act="builtin">Eingebaute Fragen verwenden</button>' : ''}
    <p class="file-msg" aria-live="polite"></p></div>`;
}

function bindTeacher(m) {
  const msg = m.querySelector('.file-msg');
  m.querySelector('input[type=file]')?.addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const txt = await f.text();
    const d = parseFragen(txt);
    reportToConsole(d, 'Geladene Fragendatei');
    if (!d.questions.length) {
      msg.textContent = 'Keine gültigen [FRAGE]-Blöcke gefunden. Nichts geändert.';
      return;
    }
    if (!store.saveCustomTxt(txt)) msg.textContent = 'Konnte nicht dauerhaft gespeichert werden – gilt bis zum Neuladen.';
    data = d;
    dataSource = 'eigene';
    store.saveRun(null);
    openSettings();
    toast(`${d.questions.length} Fragen geladen.`);
  });
  m.querySelector('[data-act=builtin]')?.addEventListener('click', () => {
    store.saveCustomTxt(null);
    loadData();
    store.saveRun(null);
    openSettings();
  });
}

function openTeacherCode() {
  const m = modal(
    `<header class="sheet-head"><h2>Lehrkraft-Zugang</h2><button class="icon-btn" data-close aria-label="Schließen">✕</button></header>
     <label class="field"><span>Code</span><input id="tcode" inputmode="numeric" autocomplete="off"></label>
     <div class="sheet-actions"><button class="btn primary big" data-a="ok">Freischalten</button></div><p class="file-msg"></p>`
  );
  const input = m.querySelector('#tcode');
  input.focus();
  const ok = () => {
    if (input.value.trim() === TEACHER_CODE) {
      store.setSetting('teacherAccess', true);
      openSettings();
      toast('Lehrkraft-Bereich ist jetzt in den Einstellungen.');
    } else m.querySelector('.file-msg').textContent = 'Falscher Code.';
  };
  m.querySelector('[data-a=ok]').addEventListener('click', ok);
  input.addEventListener('keydown', (e) => e.key === 'Enter' && ok());
}

// ------------------------------------------------------------------------------------------------
// Spiel starten
// ------------------------------------------------------------------------------------------------
function ensureRenderer() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ canvas: $('game'), antialias: devicePixelRatio < 2 });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  return renderer;
}

function startStory(w, level) {
  const go = () => launch(ex.newStoryRun(data, w, level));
  if (!S.designed) routes.editor({ then: go });
  else go();
}
function startPractice(w, questions, title, bereich = null, typ = null) {
  if (!questions.length) return toast('Für diesen Bereich gibt es keine Fragen.');
  const go = () => {
    const r = ex.newPracticeRun(data, w, questions, title, bereich);
    r.typ = typ;
    launch(r);
  };
  if (!S.designed) routes.editor({ then: go });
  else go();
}
function resumeRun(saved) {
  const w = worldById(saved.worldId);
  if (!w || saved.stations.some((s) => !data.byId[s.orig])) {
    store.saveRun(null);
    toast('Der gespeicherte Stand passt nicht mehr zur Fragendatei.');
    return routes.title();
  }
  currentWorld = w;
  launch(saved);
}

function stopGame() {
  if (game) {
    game.destroy();
    game = null;
  }
  card?.close();
  audio.music(false);
  document.body.classList.remove('in-game');
}

function launch(r) {
  stopGame();
  disposePreview();
  closeModal();
  screenRoot.innerHTML = '';
  run = r;
  currentWorld = worldById(run.worldId);
  document.body.classList.add('in-game');
  $('btn-sound').textContent = audio.enabled ? '🔊' : '🔇';
  audio.music(true);
  card = createCard({
    settings: S.settings,
    audio,
    onAnswered,
    onContinue,
    onOpenChange: (open) => {
      game?.setCardOpen(open);
      document.body.classList.toggle('card-open', open);
    },
  });
  game = createGame({
    renderer: ensureRenderer(),
    run,
    data,
    design: S.design,
    cheese: ex.cheeseFor(run.worldId, data.worlds.indexOf(currentWorld)),
    settings: S.settings,
    audio,
    hooks: {
      onArrive: () => setTimeout(showStationQuestion, 350),
      onFinish: finishRun,
      onEnd: showResult,
      onHud: updateHud,
    },
  });
  store.saveRun(run);
  renderPanel();
}

function stationChips() {
  const st = run.stations[run.index];
  const q = data.byId[st.current];
  return [run.mode === 'story' ? `Level ${run.level}` : run.title, data.bereichNames[q.bereich] || q.bereich, `Station ${run.index + 1}/${run.stations.length}`];
}

function showStationQuestion() {
  if (!game || !run) return;
  const st = run.stations[run.index];
  const q = data.byId[st.current];
  const total = 1 + ex.maxReplacements(run);
  const dots = st.phase === 'orig' ? { total, current: 0, failed: 0 } : st.phase === 'repl' ? { total, current: st.repl, failed: st.repl } : { total, current: 0, failed: total };
  const hint =
    st.phase === 'back' ? 'Die Ausgangsfrage kommt zurück – du kennst jetzt die Erklärung!' : st.phase === 'repl' ? `Ersatzfrage ${st.repl} von ${ex.maxReplacements(run)}` : '';
  card.show(q, { chips: stationChips(), dots, hint, tip: true, tipCost: run.mode === 'story' });
}

function onAnswered(q, ok, chosen, meta = {}) {
  store.recordAnswer(q.id, ok);
  const r = ex.answer(run, data, ok, chosen);
  // Tipp bei Rechenaufgaben kostet im Storymodus 1 Punkt
  const st0 = run.stations[run.index];
  if (meta.tip && run.mode === 'story') st0.tipUsed = true;
  if (ok && st0.tipUsed && run.mode === 'story') st0.points = Math.max(0, st0.points - 1);
  store.saveRun(run);
  renderPanel();
  if (!ok) game.bump();
  return { label: ok ? (run.index + 1 >= run.stations.length ? 'Weiter zum Ziel' : 'Weiter') : r.next === 'back' ? 'Ausgangsfrage nochmal' : 'Nächste Frage' };
}

function onContinue(ok) {
  if (ok) {
    card.close();
    ex.nextStation(run);
    store.saveRun(run);
    game.passObstacle();
    renderPanel();
  } else showStationQuestion();
}

function finishRun() {
  const res = ex.runResult(run, data);
  res.mode = run.mode;
  res.level = run.level;
  res.final = run.mode === 'story' && run.level === 5;
  res.passed = res.stars >= 1;
  if (run.mode === 'story') {
    const before = store.levelProgress(run.worldId, run.level);
    res.progress = store.recordLevel(run.worldId, run.level, res);
    res.firstCheese = !before?.done;
    res.unlockedNext = run.level < 5 && res.stars >= 1 && !(before?.stars >= 1);
  }
  store.saveRun(null);
  return res;
}

function updateHud(info) {
  if (!run) return;
  const done = run.stations.filter((s) => s.solved).length;
  const points = run.stations.reduce((s, x) => s + x.points, 0);
  const pct = done ? (points / (done * 5)) * 100 : 0;
  $('hud-station').textContent = `Station ${Math.min(run.index + 1, run.stations.length)}/${run.stations.length}`;
  $('hud-points').textContent = `${points} P.`;
  $('hud-stars').innerHTML = run.mode === 'story' ? starStr(done ? ex.stars(pct) : 0) : '';
  $('panel-area').textContent = info?.area || '';
}

function renderPanel() {
  if (!run) return;
  const w = currentWorld;
  $('panel-title').textContent = `${shortName(w)} · ${run.mode === 'story' ? `Level ${run.level} – ${ex.LEVEL_NAMES[run.level - 1]}` : `Übung: ${run.title}`}`;
  $('panel-dots').innerHTML = run.stations
    .map((s, i) => {
      const cls = s.solved ? `p${s.points}` : i === run.index ? 'now' : '';
      return `<span class="sdot ${cls}" title="Station ${i + 1}${s.solved ? `: ${s.points} Punkte` : ''}"></span>`;
    })
    .join('');
  const next = run.stations[run.index];
  const kind = next && game ? game.kindAt(run.index) : null;
  const kindLabel = { jump: 'Springen', duck: 'Drunterrutschen', double: 'Doppelsprung', climb: 'Hochhüpfen', moving: 'Abpassen', gap: 'Lücke überspringen', boss: 'Boss-Hindernis!' }[kind];
  $('panel-hint').textContent = next ? `Nächstes Hindernis: ${kindLabel || '–'}` : 'Auf zum Käse!';
  updateHud();
}

// ------------------------------------------------------------------------------------------------
// Pause und Ergebnis
// ------------------------------------------------------------------------------------------------
function openPause() {
  if (!game) return;
  game.pause();
  const m = modal(
    `<header class="sheet-head"><h2>Pause</h2></header>
     <div class="sheet-actions col">
       <button class="btn primary big" data-a="resume">▶ Fortsetzen</button>
       <button class="btn secondary" data-a="mouse">🐭 Maus ändern</button>
       <button class="btn secondary" data-a="sound">${audio.enabled ? '🔊 Ton aus' : '🔇 Ton an'}</button>
       <button class="btn bad" data-a="quit">Level abbrechen</button>
     </div>
     <p class="hint">Dein Stand wird gespeichert – du kannst später bei dieser Station weitermachen.</p>`,
    'sticky'
  );
  m.querySelector('[data-a=resume]').addEventListener('click', () => {
    closeModal();
    game.resume();
  });
  m.querySelector('[data-a=mouse]').addEventListener('click', () => routes.editor({ fromPause: true }));
  m.querySelector('[data-a=sound]').addEventListener('click', (e) => {
    setSound(!audio.enabled);
    e.target.textContent = audio.enabled ? '🔊 Ton aus' : '🔇 Ton an';
  });
  m.querySelector('[data-a=quit]').addEventListener('click', () => {
    store.saveRun(run);
    run = null;
    routes.world();
  });
}
$('btn-pause').addEventListener('click', openPause);
$('btn-sound').addEventListener('click', () => setSound(!audio.enabled));
addEventListener('keydown', (e) => {
  if ((e.key === 'Escape' || e.key === 'p') && game && !card?.isOpen && !modalRoot.childElementCount) openPause();
});

function showResult(res) {
  const w = currentWorld;
  const finishedRun = run;
  const idx = data.worlds.indexOf(w);
  let html;
  if (res.mode === 'practice') {
    html = `<div class="result practice">
      <h2>${res.firstTry} von ${res.total} richtig</h2>
      <p class="sub">Übung: ${esc(finishedRun.title)}</p>
      ${topicsHtml(res)}
      <div class="sheet-actions col">
        <button class="btn primary big" data-a="again">Nochmal</button>
        ${res.mistakes ? '<button class="btn secondary" data-a="mistakes">Fehler ansehen</button>' : ''}
        <button class="btn secondary" data-a="back">Zurück zur Übersicht</button>
      </div></div>`;
  } else if (res.final && !res.passed) {
    html = `<div class="result fail">
      <h2>Fast geschafft!</h2>
      <p>${ex.fmt(res.pct)} % · Note ${res.grade.note} – das Tor bleibt noch zu.</p>
      <p><b>Übe diese Themen und versuche es nochmal:</b></p>
      ${topicsHtml(res, true)}
      <div class="sheet-actions col">
        <button class="btn primary big" data-a="retry">Nochmal versuchen</button>
        <button class="btn secondary" data-a="mistakes">Fehler ansehen</button>
        <button class="btn secondary" data-a="back">Zurück zum Level-Pfad</button>
      </div></div>`;
  } else {
    const big = res.final;
    const cheese = big ? cheeseSvg(w.id, { big: true, stars: res.stars, size: 84 }) : cheeseSvg(w.id, { stars: res.stars, index: idx, size: 72 });
    html = `<div class="result ${res.stars ? 'win' : 'nibbled'}">
      <div class="res-cheese">${cheese}</div>
      <h2>${big ? `Prüfung bestanden – Note ${res.grade.note}` : res.stars ? 'Level geschafft!' : 'Der Käse ist angeknabbert'}</h2>
      <div class="res-stars">${starStr(res.stars)}</div>
      <p class="res-line">${ex.fmt(res.pct)} % · ${res.points} von ${res.max} Punkten · IHK-Note ${res.grade.note} (${res.grade.label})</p>
      <p class="res-line">${res.mistakes} ${res.mistakes === 1 ? 'Fehler' : 'Fehler'}</p>
      ${!res.stars ? '<p class="hint">Unter 50 % gibt es keinen Stern. Spiel das Level nochmal – dann wird der nächste Level frei.</p>' : ''}
      ${res.unlockedNext ? `<p class="unlock">🔓 Level ${res.level + 1} ist jetzt frei!</p>` : ''}
      ${big && res.passed && w.bosses?.length ? '<p class="unlock">⚔️ Level 6 – die Bosskämpfe sind jetzt frei!</p>' : ''}
      ${big ? '<div class="cert-wrap"><img id="cert" alt="Urkunde"><button class="btn secondary" data-a="save-cert">Urkunde als Bild speichern</button></div>' : ''}
      ${topicsHtml(res)}
      <div class="sheet-actions col">
        ${res.level < 5 && res.stars >= 1 ? `<button class="btn primary big" data-a="next">Weiter zu Level ${res.level + 1}</button>` : ''}
        <button class="btn ${res.stars ? 'secondary' : 'primary big'}" data-a="retry">${res.stars ? 'Level nochmal spielen' : 'Nochmal versuchen'}</button>
        ${res.mistakes ? '<button class="btn secondary" data-a="mistakes">Fehler ansehen</button>' : ''}
        <button class="btn secondary" data-a="back">Zurück zum Level-Pfad</button>
      </div></div>`;
  }
  const scr = show(html, 'overlay-screen result-screen');
  if (res.final && res.passed) {
    const url = drawCertificate({ name: S.design.name, world: w.info?.fields.NAME || w.name, grade: res.grade, stars: res.stars, pct: res.pct, date: new Date() });
    scr.querySelector('#cert').src = url;
    scr.querySelector('[data-a=save-cert]').addEventListener('click', () => saveImage(url, `Urkunde-${S.design.name || 'Chefmaus'}.png`));
  }
  scr.querySelector('[data-a=again]')?.addEventListener('click', () =>
    startPractice(
      w,
      ex.practiceQuestions(w, finishedRun.typ ? { typ: finishedRun.typ } : finishedRun.bereich ? { bereich: finishedRun.bereich } : {}),
      finishedRun.title,
      finishedRun.bereich,
      finishedRun.typ || null
    )
  );
  scr.querySelector('[data-a=retry]')?.addEventListener('click', () => startStory(w, res.level));
  scr.querySelector('[data-a=next]')?.addEventListener('click', () => startStory(w, res.level + 1));
  scr.querySelector('[data-a=back]')?.addEventListener('click', () => {
    worldTab = res.mode === 'practice' ? 'practice' : 'story';
    routes.world();
  });
  scr.querySelector('[data-a=mistakes]')?.addEventListener('click', () => openMistakes(finishedRun));
  scr.querySelectorAll('[data-topic]').forEach((b) =>
    b.addEventListener('click', () => startPractice(w, ex.practiceQuestions(w, { bereich: b.dataset.topic }), data.bereichNames[b.dataset.topic] || b.dataset.topic, b.dataset.topic))
  );
  afterProgress();
}

async function saveImage(url, name) {
  const blob = await (await fetch(url)).blob();
  const file = new File([blob], name, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Meine Urkunde' });
      return;
    } catch {
      /* abgebrochen: herunterladen */
    }
  }
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
}

// Bereich ueben (WiSo-Bereiche aus einer Berufswelt: in der WiSo-Welt ueben)
function practiceArea(w, bereich) {
  const target = bereich.startsWith('WIS-') && w.id !== 'WISO' ? worldById('WISO') || w : w;
  currentWorld = target;
  startPractice(target, ex.practiceQuestions(target, { bereich }), data.bereichNames[bereich] || bereich, bereich);
}

// Erfolge pruefen (nach Level, Fachwoerter-Runde, Bosskampf, beim Start)
let titleChecked = false;
function afterProgress() {
  checkAchievements({
    data,
    store,
    modal,
    closeModal,
    audio,
    onWear: (item) => {
      store.setDesign({ ...S.design, ...item });
      game?.setDesign?.(S.design);
      preview?.setDesign?.(S.design);
      toast('Angezogen! Schau in „Maus gestalten“.');
    },
  });
}

const glossMod = createGlossary({
  show,
  modal,
  toast,
  store,
  audio,
  getSettings: () => S.settings,
  onProgress: afterProgress,
});
const bossMod = createBoss({
  show,
  modal,
  closeModal,
  toast,
  store,
  audio,
  getData: () => data,
  getDesign: () => S.design,
  getSettings: () => S.settings,
  setPreview: (p) => (preview = p),
  shortName,
  saveImage,
  openMistakes,
  practiceArea,
  onProgress: afterProgress,
});

function topicsHtml(res, always = false) {
  if (!res.topics.length) return always ? '' : '<p class="ok-text">Keine Fehler – stark!</p>';
  return `<div class="topics"><h3>Üben lohnt sich bei:</h3><ul>${res.topics
    .map((t) => `<li><span><b>${esc(t.thema)}</b><small>${esc(data.bereichNames[t.bereich] || t.bereich)} · ${t.n}× falsch</small></span><button class="btn secondary small" data-topic="${t.bereich}">Üben</button></li>`)
    .join('')}</ul></div>`;
}

function openMistakes(r) {
  const seen = new Set();
  const list = r.wrongLog.filter((w) => !seen.has(w.qid + w.chosen.join()) && seen.add(w.qid + w.chosen.join()));
  const m = modal(
    `<header class="sheet-head"><h2>Fehler ansehen</h2><button class="icon-btn" data-close aria-label="Schließen">✕</button></header>
     <ol class="mistakes">${list
       .map((w) => {
         const q = data.byId[w.qid];
         if (!q) return '';
         return `<li><details><summary><span class="mk">✗</span><span>${esc(q.frage)}</span></summary><div class="mk-body">${q.situation ? `<p class="situation">${esc(q.situation)}</p>` : ''}${feedbackHtml(q, w.chosen)}</div></details></li>`;
       })
       .join('')}</ol>`,
    'mistakes-sheet'
  );
  m.querySelector('details')?.setAttribute('open', '');
}

// Seite im Hintergrund: Spiel anhalten
document.addEventListener('visibilitychange', () => {
  if (document.hidden) audio.music(false);
  else if (game) audio.music(true);
});

// Offline-Unterstuetzung (PWA)
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

window.__pruefungsfit = window.__ebi = { get data() { return data; }, get run() { return run; }, get game() { return game; }, routes, startStory, startPractice, store, glossMod, bossMod };
routes.title();
