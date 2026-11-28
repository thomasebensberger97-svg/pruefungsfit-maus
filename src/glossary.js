// Fachwoerter-Spiel (Uebungsmodus jeder Welt).
// Stufe 1 "Erkennen": Begriff sehen, richtige Erklaerung aus 4 ankreuzen.
// Stufe 2 "Erklaeren": Begriff selbst erklaeren, Karte umdrehen, selbst einschaetzen.
//   Jede 3. Karte ist umgekehrt: Erklaerung lesen, richtigen Begriff aus 4 waehlen.
// Ein Begriff ist "gemeistert": 2x richtig in Stufe 1 und 1x "Gewusst" in Stufe 2.
import { shuffle } from './exam.js';
import { esc } from './ui-card.js';

const ROUND = 10;

// --- Sprachausgabe ---------------------------------------------------------------------------
let voice = null;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    voice = vs.find((v) => /^de(-|_)DE/i.test(v.lang)) || vs.find((v) => /^de/i.test(v.lang)) || null;
  } catch {
    voice = null;
  }
}
const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
if (canSpeak()) {
  pickVoice();
  try {
    speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
  } catch {
    /* egal */
  }
}
export function speak(text) {
  if (!canSpeak()) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = 0.9;
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  } catch {
    /* nicht verfuegbar */
  }
}

// --- Anzeige eines Begriffs ------------------------------------------------------------------
function articleInfo(t) {
  const a = t.artikel || '';
  const plOnly = /\(Pl\.?\)/.test(a);
  const word = a.replace(/\s*\(Pl\.?\)/, '').trim();
  const first = word.split('/')[0];
  const cls = { der: 'art-der', die: 'art-die', das: 'art-das' }[first] || 'art-x';
  return { word, plOnly, cls: word.includes('/') ? 'art-x' : cls };
}
const spokenTerm = (t) => {
  const { word } = articleInfo(t);
  return `${word ? word.split('/')[0] + ' ' : ''}${t.begriff.replace(/\s*\(.*?\)\s*/g, ' ').trim()}`;
};

export function termHtml(t, { help = true, big = true } = {}) {
  const { word, plOnly, cls } = articleInfo(t);
  const art = word ? `<span class="art ${help ? cls : ''}">${esc(word)}</span> ` : '';
  const pl = plOnly ? '<span class="pl-only">nur Plural</span>' : t.plural ? `<span class="fc-plural">Plural: ${esc(t.plural)}</span>` : '';
  return `<div class="fc-term ${big ? 'big' : ''}">${art}<b>${esc(t.begriff)}</b></div>${pl}`;
}

const speakBtn = (text, label = 'Vorlesen') =>
  canSpeak() ? `<button class="speak-btn" data-speak="${esc(text)}" aria-label="${label}">🔊</button>` : '';

function bindSpeak(root) {
  root.querySelectorAll('[data-speak]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      speak(b.dataset.speak);
    })
  );
}

function boldTerm(sentence, t) {
  const core = t.begriff.replace(/\s*\(.*?\)\s*/g, '').trim();
  const html = esc(sentence);
  if (!core) return html;
  const stem = esc(core.length > 5 ? core.slice(0, core.length - 2) : core);
  const i = html.toLowerCase().indexOf(stem.toLowerCase());
  if (i < 0) return html;
  let j = i + stem.length;
  while (j < html.length && /[\wäöüÄÖÜß-]/.test(html[j])) j++;
  return `${html.slice(0, i)}<b>${html.slice(i, j)}</b>${html.slice(j)}`;
}

// --- Modul -----------------------------------------------------------------------------------
export function createGlossary(ctx) {
  const { show, toast, store, audio, getSettings, onProgress } = ctx;

  const groupsOf = (w) => w.glossar || [];
  const allTerms = (w) => groupsOf(w).flatMap((g) => g.items);
  const groupOf = (w, bereich) => groupsOf(w).find((g) => g.bereich === bereich);
  const mastered = (items) => items.filter((t) => store.termMastered(t.key)).length;

  // ---- Uebersicht ----
  function overview(w, back) {
    const groups = groupsOf(w);
    if (!groups.length) {
      toast('Für diese Welt gibt es noch keine Fachwörter.');
      return back();
    }
    const all = allTerms(w);
    const anyStage2 = groups.some((g) => store.stage2Unlocked(g.bereich));
    const rows = groups
      .map((g) => {
        const m = mastered(g.items);
        const s2 = store.stage2Unlocked(g.bereich);
        return `<div class="gl-area">
          <div class="gl-head"><b>${esc(g.name)}</b><small>${m} von ${g.items.length} gemeistert</small></div>
          <div class="gl-bar"><span style="width:${g.items.length ? (m / g.items.length) * 100 : 0}%"></span></div>
          <div class="gl-btns">
            <button class="btn primary small" data-s1="${g.bereich}">Stufe 1 – Erkennen</button>
            <button class="btn ${s2 ? 'secondary' : 'secondary locked'} small" data-s2="${g.bereich}">${s2 ? '' : '🔒 '}Stufe 2 – Erklären</button>
            <button class="btn secondary small" data-list="${g.bereich}">📖 Wörterliste</button>
          </div>
        </div>`;
      })
      .join('');
    const scr = show(
      `<header class="top"><button class="icon-btn" data-act="back" aria-label="Zurück">←</button><h1>📚 Fachwörter</h1><button class="icon-btn" data-act="help" aria-label="Hilfe">i</button></header>
       <div class="gl-intro">
         <p><b>${mastered(all)} von ${all.length}</b> Fachwörtern gemeistert.</p>
         <p class="sub">Stufe 1: Lies das Wort und tippe die richtige Erklärung an. Stufe 2: Erkläre das Wort selbst und vergleiche mit der Karte.</p>
         <div class="gl-btns">
           <button class="btn primary" data-s1="ALL">Alle Wörter – Stufe 1</button>
           <button class="btn secondary ${anyStage2 ? '' : 'locked'}" data-s2="ALL">${anyStage2 ? '' : '🔒 '}Alle Wörter – Stufe 2</button>
         </div>
       </div>
       <div class="gl-list">${rows}</div>`,
      'gloss-screen'
    );
    scr.querySelector('[data-act=back]').addEventListener('click', back);
    scr.querySelector('[data-act=help]').addEventListener('click', () =>
      ctx.modal(
        `<header class="sheet-head"><h2>So geht das Fachwörter-Spiel</h2><button class="icon-btn" data-close aria-label="Schließen">✕</button></header>
         <p><b>Stufe 1 – Erkennen:</b> Du siehst ein Fachwort. Tippe die richtige Erklärung an.</p>
         <p><b>Stufe 2 – Erklären:</b> Erkläre das Wort laut oder schreib es auf. Dann drehst du die Karte um und vergleichst.</p>
         <p>Mit 🔊 hörst du das Wort. Der Artikel hat eine Farbe: <span class="art art-der">der</span> <span class="art art-die">die</span> <span class="art art-das">das</span>.</p>
         <p>Stufe 2 wird frei, wenn du in Stufe 1 mindestens 8 von 10 richtig hast.</p>`
      )
    );
    scr.querySelectorAll('[data-s1]').forEach((b) => b.addEventListener('click', () => startRound(w, b.dataset.s1, 1, back)));
    scr.querySelectorAll('[data-s2]').forEach((b) =>
      b.addEventListener('click', () => {
        const ber = b.dataset.s2;
        const ok = ber === 'ALL' ? anyStage2 : store.stage2Unlocked(ber);
        if (!ok) return toast('Stufe 2 wird frei, wenn du in Stufe 1 mindestens 8 von 10 richtig hast.');
        startRound(w, ber, 2, back);
      })
    );
    scr.querySelectorAll('[data-list]').forEach((b) => b.addEventListener('click', () => wordList(w, b.dataset.list, back)));
  }

  // ---- Woerterliste ----
  function wordList(w, bereich, back) {
    const g = groupOf(w, bereich);
    const help = getSettings().sprachhilfe !== false;
    const scr = show(
      `<header class="top"><button class="icon-btn" data-act="back" aria-label="Zurück">←</button><h1>📖 ${esc(g.name)}</h1></header>
       <ul class="word-list">${g.items
         .map(
           (t) => `<li class="${store.termMastered(t.key) ? 'mastered' : ''}">
             <div class="wl-top">${termHtml(t, { help, big: false })}${speakBtn(spokenTerm(t))}${store.termMastered(t.key) ? '<span class="wl-ok" aria-label="gemeistert">✓</span>' : ''}</div>
             <p>${esc(t.erklaerung)}</p>
             <p class="wl-ex">„${boldTerm(t.beispiel, t)}“ ${speakBtn(t.beispiel, 'Beispielsatz vorlesen')}</p>
           </li>`
         )
         .join('')}</ul>`,
      'gloss-screen'
    );
    bindSpeak(scr);
    scr.querySelector('[data-act=back]').addEventListener('click', () => overview(w, back));
  }

  // ---- Runde ----
  function pickTerms(w, bereich, stage) {
    let pool = bereich === 'ALL' ? allTerms(w) : groupOf(w, bereich)?.items || [];
    if (stage === 2 && bereich === 'ALL') pool = pool.filter((t) => store.stage2Unlocked(t.bereich));
    const score = (t) => {
      const s = store.termState(t.key);
      return stage === 1 ? Math.min(s.s1, 2) + (s.s2 ? 1 : 0) : (s.s2 ? 2 : 0) + Math.min(s.s1, 1);
    };
    return shuffle(pool)
      .sort((a, b) => score(a) - score(b))
      .slice(0, ROUND);
  }

  function distractors(w, t, field, n = 3) {
    const g = groupOf(w, t.bereich);
    let others = (g?.items || []).filter((x) => x.key !== t.key && x[field] !== t[field]);
    if (others.length < n) others = others.concat(allTerms(w).filter((x) => x.key !== t.key && !others.includes(x)));
    return shuffle(others).slice(0, n);
  }

  function startRound(w, bereich, stage, back) {
    const terms = pickTerms(w, bereich, stage);
    if (!terms.length) return toast('Keine Wörter gefunden.');
    const title = bereich === 'ALL' ? 'Alle Wörter' : groupOf(w, bereich).name;
    const queue = terms.map((t, i) => ({ t, reverse: stage === 2 && i % 3 === 2, repeats: 0 }));
    const stat = { total: terms.length, right: 0, wrongTerms: [], known: new Set() };
    let pos = 0;
    let shown = 0;
    const help = getSettings().sprachhilfe !== false;

    const scr = show(
      `<header class="top"><button class="icon-btn" data-act="back" aria-label="Zurück">←</button><h1>${stage === 1 ? 'Stufe 1 – Erkennen' : 'Stufe 2 – Erklären'}</h1></header>
       <p class="gl-progress"><span id="gl-count"></span> · ${esc(title)}</p>
       <div class="gl-stage" id="gl-stage"></div>`,
      'gloss-screen gloss-round'
    );
    scr.querySelector('[data-act=back]').addEventListener('click', () => {
      if (shown > 0 && pos < queue.length && !confirm('Runde abbrechen? Dein Lernstand bis hier ist gespeichert.')) return;
      overview(w, back);
    });
    const stageEl = scr.querySelector('#gl-stage');
    const count = scr.querySelector('#gl-count');

    const next = () => {
      if (pos >= queue.length) return finish();
      const item = queue[pos];
      shown++;
      count.textContent = `Karte ${Math.min(pos + 1, queue.length)} von ${queue.length}`;
      if (stage === 1 || item.reverse) mcCard(item);
      else flipCard(item);
      stageEl.scrollTop = 0;
      scr.scrollTop = 0;
    };

    // Stufe 1 (und umgekehrte Karten in Stufe 2): 4 Moeglichkeiten
    function mcCard(item) {
      const t = item.t;
      const reverse = item.reverse;
      const opts = shuffle([t, ...distractors(w, t, reverse ? 'begriff' : 'erklaerung')]);
      stageEl.innerHTML = `
        <div class="flash ${reverse ? 'reverse' : ''}">
          ${reverse ? `<p class="fc-label">Welches Wort passt?</p><p class="fc-expl">${esc(t.erklaerung)}</p>` : `${termHtml(t, { help })}${speakBtn(spokenTerm(t))}`}
        </div>
        <div class="gl-options">${opts
          .map((o, i) => `<button class="ans" data-i="${i}"><span class="letter">${'ABCD'[i]}</span><span class="txt">${reverse ? `${o.artikel ? esc(articleInfo(o).word) + ' ' : ''}${esc(o.begriff)}` : esc(o.erklaerung)}</span></button>`)
          .join('')}</div>
        <div class="gl-feedback" aria-live="polite"></div>
        <div class="gl-actions"></div>`;
      bindSpeak(stageEl);
      const buttons = [...stageEl.querySelectorAll('.gl-options .ans')];
      let done = false;
      buttons.forEach((b, i) =>
        b.addEventListener('click', () => {
          if (done) return;
          done = true;
          const ok = opts[i] === t;
          buttons.forEach((x, k) => {
            x.disabled = true;
            if (opts[k] === t) x.classList.add('is-correct');
            else if (k === i) x.classList.add('is-wrong');
          });
          audio.play(ok ? 'correct' : 'wrong');
          if (ok) stat.right++;
          else stat.wrongTerms.push(t);
          store.recordTerm(t.key, { s1: ok });
          stageEl.querySelector('.gl-feedback').innerHTML = `
            <div class="fb-head ${ok ? 'ok' : 'no'}"><span aria-hidden="true">${ok ? '✓' : '✗'}</span> ${ok ? 'Richtig!' : 'Leider falsch'}</div>
            ${reverse || !ok ? `<div class="gl-solution">${termHtml(t, { help, big: false })}<p>${esc(t.erklaerung)}</p></div>` : ''}
            <p class="wl-ex">Beispiel: „${boldTerm(t.beispiel, t)}“ ${speakBtn(t.beispiel, 'Beispielsatz vorlesen')}</p>`;
          bindSpeak(stageEl.querySelector('.gl-feedback'));
          const act = stageEl.querySelector('.gl-actions');
          act.innerHTML = `<button class="btn ${ok ? 'good' : 'primary'} big">Weiter</button>`;
          act.querySelector('button').addEventListener('click', () => {
            pos++;
            next();
          });
          act.querySelector('button').focus({ preventScroll: true });
        })
      );
    }

    // Stufe 2: selbst erklaeren, umdrehen, selbst einschaetzen
    function flipCard(item) {
      const t = item.t;
      stageEl.innerHTML = `
        <div class="flash">
          ${termHtml(t, { help })}${speakBtn(spokenTerm(t))}
          <p class="fc-label">Erkläre das Wort laut oder schreib es kurz auf.</p>
          <textarea class="own-text" rows="3" placeholder="Meine Erklärung (freiwillig)"></textarea>
        </div>
        <div class="gl-actions"><button class="btn primary big" data-act="flip">🔄 Karte umdrehen</button></div>`;
      bindSpeak(stageEl);
      stageEl.querySelector('[data-act=flip]').addEventListener('click', () => {
        const own = stageEl.querySelector('.own-text').value.trim();
        audio.play('click');
        stageEl.innerHTML = `
          <div class="flash back flip-in">
            ${termHtml(t, { help, big: false })}
            <p class="fc-expl">${esc(t.erklaerung)}</p>
            <p class="wl-ex">Beispiel: „${boldTerm(t.beispiel, t)}“ ${speakBtn(t.beispiel, 'Beispielsatz vorlesen')}</p>
            ${own ? `<div class="own-compare"><small>Deine Erklärung:</small><p>${esc(own)}</p></div>` : ''}
          </div>
          <p class="fc-label center">Wie gut wusstest du es?</p>
          <div class="self-check">
            <button class="btn good" data-r="yes">✓ Gewusst</button>
            <button class="btn secondary" data-r="half">≈ Fast</button>
            <button class="btn bad" data-r="no">✗ Nicht gewusst</button>
          </div>`;
        bindSpeak(stageEl);
        stageEl.querySelectorAll('[data-r]').forEach((b) =>
          b.addEventListener('click', () => {
            const r = b.dataset.r;
            if (r === 'yes') {
              store.recordTerm(t.key, { s2: true });
              if (!stat.known.has(t.key) && item.repeats === 0) stat.right++;
              stat.known.add(t.key);
              audio.play('correct');
            } else {
              if (!stat.wrongTerms.includes(t)) stat.wrongTerms.push(t);
              if (item.repeats < 2) queue.push({ t, reverse: false, repeats: item.repeats + 1 });
              audio.play('click');
            }
            pos++;
            next();
          })
        );
      });
    }

    function finish() {
      const pct = stat.total ? (stat.right / stat.total) * 100 : 0;
      let unlocked = '';
      if (stage === 1 && pct >= 80) {
        const areas = bereich === 'ALL' ? groupsOf(w).map((g) => g.bereich) : [bereich];
        const newly = areas.filter((b) => !store.stage2Unlocked(b));
        newly.forEach((b) => store.unlockStage2(b));
        if (newly.length) unlocked = '<p class="unlock">🔓 Stufe 2 – Erklären ist jetzt frei!</p>';
      }
      audio.play(pct >= 80 ? 'fanfare' : 'partial');
      const wrongList = [...new Set(stat.wrongTerms)];
      const res = show(
        `<div class="result practice">
          <h2>${stat.right} von ${stat.total} ${stage === 1 ? 'richtig' : 'gewusst'}</h2>
          <p class="sub">${stage === 1 ? 'Stufe 1 – Erkennen' : 'Stufe 2 – Erklären'} · ${esc(title)}</p>
          ${unlocked}
          ${
            wrongList.length
              ? `<div class="topics"><h3>Diese Wörter nochmal üben:</h3><ul class="word-list small">${wrongList
                  .map((t) => `<li><div class="wl-top">${termHtml(t, { help, big: false })}${speakBtn(spokenTerm(t))}</div><p>${esc(t.erklaerung)}</p></li>`)
                  .join('')}</ul></div>`
              : '<p class="ok-text">Alles gewusst – stark!</p>'
          }
          <div class="sheet-actions col">
            <button class="btn primary big" data-a="again">Nochmal</button>
            ${stage === 1 && (bereich === 'ALL' ? groupsOf(w).some((g) => store.stage2Unlocked(g.bereich)) : store.stage2Unlocked(bereich)) ? '<button class="btn secondary" data-a="s2">Zu Stufe 2</button>' : ''}
            <button class="btn secondary" data-a="back">Zurück zu den Fachwörtern</button>
          </div></div>`,
        'overlay-screen result-screen'
      );
      bindSpeak(res);
      res.querySelector('[data-a=again]').addEventListener('click', () => startRound(w, bereich, stage, back));
      res.querySelector('[data-a=s2]')?.addEventListener('click', () => startRound(w, bereich, 2, back));
      res.querySelector('[data-a=back]').addEventListener('click', () => overview(w, back));
      onProgress?.();
    }

    next();
  }

  return { overview, startRound, wordList };
}
