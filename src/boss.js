// Level 6 – Bosskaempfe. Je Welt 4 Bosse ([BOSS]-Bloecke der Datei).
// Ein Kampf = 12 Fragen auf Abschlusspruefungsniveau, die Maus hat 3 Leben (Kaeseherzen).
// 3 Fehler = verloren, 12 Fragen mit hoechstens 2 Fehlern = Boss besiegt.
// Feedback mit Erklaerung nach jeder Frage, keine Ersatzfragen, keine Tipps.
import * as ex from './exam.js';
import { esc, shuffledView, isCorrect, feedbackHtml, readNumberInput } from './ui-card.js';
import { createPreview } from './preview.js';
import { drawCertificate } from './certificate.js';

// --- Aussehen der Bosse (SVG, freundliche Cartoon-Figuren) ------------------------------------------
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const SKIN = ['#f5d0b5', '#e8b48f', '#c98b5e', '#9c6644', '#f1c7a5', '#7a4b2e'];
const HAIR = ['#2b2420', '#5b3a24', '#a0522d', '#d8b25a', '#8c8c8c', '#111111', '#c0504d'];

function roleStyle(boss) {
  const r = `${boss.rolle} ${boss.name}`.toLowerCase();
  if (/prüfungsausschuss|ihk-prüfer/.test(r)) return { kind: 'board', prop: '📝', shot: '🖍️' };
  if (/koch|küchen|saucier|chef de partie|entremetier/.test(r)) return { kind: 'chef', body: '#fbfbf8', prop: '🥄', shot: '🧅' };
  if (/sommelier/.test(r)) return { kind: 'waiter', body: '#2b2b2b', apron: '#5b2333', prop: '🍷', shot: '🍇' };
  if (/oberkellner|restaurantleiter|inhaber/.test(r)) return { kind: 'waiter', body: '#1f1f1f', prop: '🍽️', shot: '🧻' };
  if (/lager|magazin|einkäufer|einkauf/.test(r)) return { kind: 'coat', body: '#5b7fa6', prop: '📦', shot: '📦' };
  if (/schicht/.test(r)) return { kind: 'crew', body: '#c62828', prop: '⏱️', shot: '🍟' };
  if (/empfang/.test(r)) return { kind: 'suit', body: '#283593', prop: '🛎️', shot: '🔑' };
  if (/bankett|f&b|food/.test(r)) return { kind: 'suit', body: '#6a1b9a', prop: '📋', shot: '🥂' };
  if (/revenue|store|area|wirtschaftsprüfer|marketing|gästeservice/.test(r)) return { kind: 'suit', body: '#2e7d32', prop: '📊', shot: '📉' };
  if (/personal/.test(r)) return { kind: 'suit', body: '#37474f', prop: '📁', shot: '📎' };
  if (/betriebsrat/.test(r)) return { kind: 'suit', body: '#c0504d', prop: '📣', shot: '📣' };
  if (/ausbildungsberater/.test(r)) return { kind: 'suit', body: '#1565c0', prop: '📘', shot: '📘' };
  return { kind: 'suit', body: '#455a64', prop: '📋', shot: '✏️' };
}

function person(x, y, s, seed, st) {
  const skin = SKIN[seed % SKIN.length];
  const hair = HAIR[(seed >> 3) % HAIR.length];
  const longHair = (seed >> 6) % 2 === 0;
  const body = st.body || '#455a64';
  let top = '';
  if (st.kind === 'chef')
    top = `<rect x="${x - 26 * s}" y="${y - 78 * s}" width="${52 * s}" height="${26 * s}" rx="${6 * s}" fill="#fff" stroke="#ddd"/><circle cx="${x - 16 * s}" cy="${y - 82 * s}" r="${15 * s}" fill="#fff"/><circle cx="${x + 2 * s}" cy="${y - 88 * s}" r="${17 * s}" fill="#fff"/><circle cx="${x + 18 * s}" cy="${y - 82 * s}" r="${15 * s}" fill="#fff"/>`;
  else if (st.kind === 'crew') top = `<path d="M${x - 30 * s} ${y - 52 * s} q${30 * s} -${30 * s} ${60 * s} 0 z" fill="${body}"/><rect x="${x + 10 * s}" y="${y - 56 * s}" width="${30 * s}" height="${7 * s}" rx="3" fill="${body}"/>`;
  else top = `<path d="M${x - 30 * s} ${y - 40 * s} q${2 * s} -${36 * s} ${30 * s} -${36 * s} q${28 * s} 0 ${30 * s} ${36 * s} q-${10 * s} -${16 * s} -${30 * s} -${18 * s} q-${20 * s} ${2 * s} -${30 * s} ${18 * s} z" fill="${hair}"/>${longHair ? `<path d="M${x - 30 * s} ${y - 40 * s} l-${4 * s} ${34 * s} l${10 * s} 0 z M${x + 30 * s} ${y - 40 * s} l${4 * s} ${34 * s} l-${10 * s} 0 z" fill="${hair}"/>` : ''}`;
  const tie =
    st.kind === 'waiter'
      ? `<path d="M${x - 10 * s} ${y + 6 * s} l${10 * s} ${6 * s} l${10 * s} -${6 * s} l0 ${12 * s} l-${10 * s} -${6 * s} l-${10 * s} ${6 * s} z" fill="#111"/>`
      : st.kind === 'suit'
        ? `<path d="M${x} ${y + 8 * s} l-${6 * s} ${8 * s} l${6 * s} ${34 * s} l${6 * s} -${34 * s} z" fill="#fff"/><path d="M${x} ${y + 12 * s} l-${4 * s} ${6 * s} l${4 * s} ${26 * s} l${4 * s} -${26 * s} z" fill="${HAIR[seed % 3 + 4]}"/>`
        : st.kind === 'chef'
          ? `<circle cx="${x - 8 * s}" cy="${y + 22 * s}" r="${3 * s}" fill="#999"/><circle cx="${x + 8 * s}" cy="${y + 22 * s}" r="${3 * s}" fill="#999"/><circle cx="${x - 8 * s}" cy="${y + 36 * s}" r="${3 * s}" fill="#999"/><circle cx="${x + 8 * s}" cy="${y + 36 * s}" r="${3 * s}" fill="#999"/>`
          : '';
  const apron = st.apron ? `<rect x="${x - 26 * s}" y="${y + 30 * s}" width="${52 * s}" height="${44 * s}" rx="${6 * s}" fill="${st.apron}"/>` : '';
  const mustache = st.kind === 'waiter' && seed % 2 ? `<path d="M${x - 12 * s} ${y - 14 * s} q${12 * s} -${8 * s} ${24 * s} 0 q-${12 * s} ${4 * s} -${24 * s} 0" fill="${hair}"/>` : '';
  return `
    <path d="M${x - 44 * s} ${y + 90 * s} q0 -${86 * s} ${44 * s} -${88 * s} q${44 * s} ${2 * s} ${44 * s} ${88 * s} z" fill="${body}"/>
    ${apron}${tie}
    <rect x="${x - 9 * s}" y="${y - 6 * s}" width="${18 * s}" height="${12 * s}" fill="${skin}"/>
    <ellipse cx="${x}" cy="${y - 30 * s}" rx="${30 * s}" ry="${33 * s}" fill="${skin}"/>
    ${top}
    <circle cx="${x - 11 * s}" cy="${y - 32 * s}" r="${4 * s}" fill="#2b2420"/><circle cx="${x + 11 * s}" cy="${y - 32 * s}" r="${4 * s}" fill="#2b2420"/>
    <path d="M${x - 17 * s} ${y - 43 * s} l${11 * s} ${4 * s} M${x + 17 * s} ${y - 43 * s} l-${11 * s} ${4 * s}" stroke="#2b2420" stroke-width="${3 * s}" stroke-linecap="round"/>
    ${mustache}
    <path d="M${x - 10 * s} ${y - 15 * s} q${10 * s} ${7 * s} ${20 * s} 0" stroke="#7a3b2e" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>
    <ellipse cx="${x - 22 * s}" cy="${y - 22 * s}" rx="${5 * s}" ry="${3 * s}" fill="#f2a3ac" opacity=".6"/><ellipse cx="${x + 22 * s}" cy="${y - 22 * s}" rx="${5 * s}" ry="${3 * s}" fill="#f2a3ac" opacity=".6"/>`;
}

export function bossSvg(boss, { size = 140, locked = false } = {}) {
  const st = roleStyle(boss);
  const seed = hash(boss.name + boss.rolle);
  let inner;
  if (st.kind === 'board') {
    inner = `${person(60, 92, 0.62, seed, { kind: 'suit', body: '#37474f' })}${person(140, 86, 0.66, seed + 11, { kind: 'suit', body: '#6a1b9a' })}${person(220, 92, 0.62, seed + 23, { kind: 'suit', body: '#283593' })}
      <rect x="10" y="132" width="260" height="58" rx="8" fill="#8d6e63"/><rect x="10" y="132" width="260" height="10" fill="#a1887f"/>
      <rect x="104" y="150" width="72" height="22" rx="4" fill="#fffdf6"/><text x="140" y="166" text-anchor="middle" font-size="13" font-weight="800" fill="#2b2420">IHK</text>`;
  } else inner = `${person(140, 96, 1, seed, st)}<text x="214" y="160" font-size="40">${st.prop}</text>`;
  return `<svg class="boss-svg ${locked ? 'locked' : ''}" viewBox="0 0 280 190" width="${size}" height="${(size * 190) / 280}" role="img" aria-label="${esc(boss.name)}">${inner}</svg>`;
}

// --- Modul -----------------------------------------------------------------------------------
export function createBoss(ctx) {
  const { show, modal, closeModal, toast, store, audio, getData, getDesign, setPreview, shortName, onProgress } = ctx;

  function intro(w, boss, back) {
    if (!store.bossUnlocked(w.id, boss.nr)) {
      const lvl5 = (store.levelProgress(w.id, 5)?.stars || 0) >= 1;
      return toast(lvl5 ? `Besiege zuerst Boss ${boss.nr - 1}.` : 'Die Bosskämpfe werden frei, wenn Level 5 mindestens 1 Stern hat.');
    }
    const beaten = store.bossBeaten(w.id, boss.nr);
    const m = modal(
      `<header class="sheet-head"><h2>Boss ${boss.nr} von ${w.bosses.length}</h2><button class="icon-btn" data-close aria-label="Schließen">✕</button></header>
       <div class="boss-intro">
         <div class="boss-bubble">„${esc(boss.spruch)}“</div>
         ${bossSvg(boss, { size: 220 })}
         <h3>${esc(boss.name)}</h3>
         <p class="boss-role">${esc(boss.rolle)}</p>
         <p class="boss-area"><b>Prüfungsbereich:</b> ${esc(boss.pruefungsbereich)}</p>
         ${beaten ? '<p class="unlock">🏅 Schon besiegt – du kannst nochmal kämpfen.</p>' : ''}
       </div>
       <ul class="boss-rules">
         <li>${boss.fragen} Fragen auf Abschlussprüfungsniveau${boss.rechnenMin ? `, davon ${boss.rechnenMin} Rechenaufgaben` : ''}${boss.wisoFragen ? ` und ${boss.wisoFragen} WiSo-Fragen` : ''}.</li>
         <li>Du hast ${boss.leben} Leben 🧀. Bei ${boss.leben} Fehlern ist der Kampf verloren.</li>
         <li>Keine Tipps, keine Ersatzfragen. Du kannst so oft kämpfen, wie du willst.</li>
       </ul>
       <div class="sheet-actions"><button class="btn primary big" data-a="go">⚔️ Kampf starten</button></div>`,
      'boss-sheet'
    );
    m.querySelector('[data-a=go]').addEventListener('click', () => fight(w, boss, back));
  }

  function fight(w, boss, back) {
    const data = getData();
    const qs = ex.bossQuestions(data, w, boss, store.lastBossIds(w.id, boss.nr));
    if (qs.length < 3) return toast('Für diesen Boss gibt es zu wenig Fragen.');
    closeModal();
    const total = qs.length;
    const lives = boss.leben || 3;
    const st = roleStyle(boss);
    const f = { i: 0, wrong: 0, right: 0, log: [], over: false };

    const scr = show(
      `<header class="top boss-top"><button class="icon-btn" data-act="quit" aria-label="Kampf verlassen">✕</button><h1>Boss ${boss.nr}: ${esc(boss.name)}</h1></header>
       <div class="arena arena-${boss.nr}">
         <div class="fighter me"><div class="preview boss-mouse" id="pv"></div><div class="hearts" aria-label="Leben">${'<span class="heart">🧀</span>'.repeat(lives)}</div></div>
         <div class="vs">VS</div>
         <div class="fighter them"><div class="boss-pic">${bossSvg(boss, { size: 150 })}</div>
           <div class="hp" aria-label="Lebensleiste des Bosses">${'<span class="seg"></span>'.repeat(total)}</div>
           <small class="boss-label">${esc(boss.rolle)}</small></div>
         <div class="fx" aria-hidden="true"></div>
       </div>
       <div class="boss-q" id="boss-q"></div>`,
      'boss-screen'
    );
    let pv = null;
    try {
      pv = createPreview(scr.querySelector('#pv'), getDesign(), { mood: 'wave', turn: false });
      setPreview(pv);
    } catch {
      scr.querySelector('#pv').textContent = '🐭';
    }
    audio.music?.(true);
    const qEl = scr.querySelector('#boss-q');
    const meEl = scr.querySelector('.fighter.me');
    const bossEl = scr.querySelector('.fighter.them');
    const fx = scr.querySelector('.fx');

    scr.querySelector('[data-act=quit]').addEventListener('click', () => {
      if (!f.over && !confirm('Bosskampf abbrechen? Der Kampf zählt dann nicht.')) return;
      audio.music?.(false);
      back();
    });

    const anim = (el, cls, ms = 700) => {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
      setTimeout(() => el.classList.remove(cls), ms);
    };
    const throwFx = (emoji, dir) => {
      const s = document.createElement('span');
      s.className = `shot ${dir}`;
      s.textContent = emoji;
      fx.appendChild(s);
      setTimeout(() => s.remove(), 900);
    };

    function render() {
      const q = qs[f.i];
      const calc = q.typ === 'RECHNEN';
      const mc2 = q.typ === 'MC2';
      const view = calc ? null : shuffledView(q);
      let chosen = [];
      qEl.innerHTML = `
        <div class="card-chips"><span class="chip">Frage ${f.i + 1}/${total}</span><span class="chip">${esc(data.bereichNames[q.bereich] || q.bereich)}</span>${calc ? '<span class="chip calc">🧮 Rechnen</span>' : ''}</div>
        ${q.situation ? `<p class="situation">${esc(q.situation)}</p>` : ''}
        <h2 class="question" id="bq-text">${esc(q.frage)}</h2>
        ${mc2 ? '<p class="mc2-hint">2 Antworten wählen</p>' : ''}
        ${
          calc
            ? `<div class="calc-row"><input class="calc-input" id="bq-input" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Zahl eingeben" aria-labelledby="bq-text">${q.einheit ? `<span class="calc-unit">${esc(q.einheit)}</span>` : ''}</div><p class="calc-help">Gib nur die Zahl ein. Komma oder Punkt ist egal.</p>`
            : `<div class="answers" role="group" aria-labelledby="bq-text">${view.map((a, i) => `<button class="ans" data-i="${i}"><span class="letter">${a.show}</span><span class="txt">${esc(a.text)}</span></button>`).join('')}</div>`
        }
        <div class="card-feedback" aria-live="polite"></div>
        <div class="boss-actions"><button class="btn primary big" data-act="check" ${!calc && !mc2 ? 'hidden' : ''} disabled>Prüfen</button></div>`;
      qEl.scrollTop = 0;
      const check = qEl.querySelector('[data-act=check]');
      let answered = false;
      const submit = () => {
        if (answered) return;
        answered = true;
        resolve(q, chosen, view);
      };
      if (calc) {
        const input = qEl.querySelector('#bq-input');
        input.addEventListener('input', () => (check.disabled = readNumberInput(input.value, q) == null));
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && readNumberInput(input.value, q) != null) {
            e.preventDefault();
            chosen = [input.value];
            submit();
          }
        });
        check.addEventListener('click', () => {
          chosen = [input.value];
          submit();
        });
      } else {
        const buttons = [...qEl.querySelectorAll('.answers .ans')];
        buttons.forEach((b, i) =>
          b.addEventListener('click', () => {
            if (answered) return;
            const letter = view[i].letter;
            if (mc2) {
              if (chosen.includes(letter)) chosen = chosen.filter((l) => l !== letter);
              else if (chosen.length < 2) chosen.push(letter);
              buttons.forEach((x, k) => x.classList.toggle('selected', chosen.includes(view[k].letter)));
              check.disabled = chosen.length !== 2;
              audio.play('click');
            } else {
              chosen = [letter];
              b.classList.add('selected');
              setTimeout(submit, 250);
            }
          })
        );
        check.addEventListener('click', submit);
      }
    }

    function resolve(q, chosen, view) {
      const ok = isCorrect(q, chosen);
      store.recordAnswer(q.id, ok);
      f.log.push({ qid: q.id, chosen: [...chosen], ok });
      const segs = scr.querySelectorAll('.hp .seg');
      if (ok) {
        f.right++;
        segs[f.right - 1]?.classList.add('gone');
        anim(meEl, 'attack');
        setTimeout(() => anim(bossEl, 'hit'), 260);
        throwFx('💥', 'to-boss');
        pv?.cheer?.();
        audio.play('correct');
      } else {
        f.wrong++;
        scr.querySelectorAll('.hearts .heart')[lives - f.wrong]?.classList.add('lost');
        anim(bossEl, 'strike');
        throwFx(st.shot, 'to-me');
        setTimeout(() => anim(meEl, 'hurt'), 300);
        audio.play('wrong');
        try {
          if (ctx.getSettings().sound && navigator.vibrate) navigator.vibrate(180);
        } catch {
          /* egal */
        }
      }
      qEl.querySelector('.answers')?.remove();
      qEl.querySelector('.calc-row')?.remove();
      qEl.querySelector('.calc-help')?.remove();
      qEl.querySelector('.mc2-hint')?.remove();
      qEl.querySelector('.card-feedback').innerHTML = feedbackHtml(q, chosen, view);
      const lost = f.wrong >= lives;
      const last = f.i + 1 >= total;
      const act = qEl.querySelector('.boss-actions');
      act.innerHTML = `<button class="btn ${ok ? 'good' : 'primary'} big">${lost ? 'Zum Ergebnis' : last ? 'Zum Sieg!' : 'Nächste Frage'}</button>`;
      act.querySelector('button').addEventListener('click', () => {
        if (lost || last) end(!lost);
        else {
          f.i++;
          render();
        }
      });
      qEl.scrollTop = 0;
    }

    function end(won) {
      f.over = true;
      audio.music?.(false);
      store.recordBoss(w.id, boss.nr, won, qs.map((q) => q.id));
      const idsWrong = f.log.filter((l) => !l.ok);
      const areas = [...new Set(idsWrong.map((l) => data.byId[l.qid]?.bereich).filter(Boolean))];
      const allBeaten = won && w.bosses.every((b) => store.bossBeaten(w.id, b.nr));
      const pct = Math.round((f.right / total) * 100);
      let html;
      if (won) {
        audio.play('fanfare');
        html = `<div class="result win boss-result">
          <div class="res-cheese">${allBeaten ? '<span class="trophy">🏆</span>' : '<span class="medal">🏅</span>'}</div>
          <h2>${allBeaten ? 'Alle Bosse besiegt!' : 'Boss besiegt!'}</h2>
          <p class="res-line">${esc(boss.name)} · ${f.right} von ${total} richtig · ${f.wrong} ${f.wrong === 1 ? 'Fehler' : 'Fehler'}</p>
          ${allBeaten ? `<p class="unlock">Du bist Prüfungsfit-Meister in „${esc(shortName(w))}“. Der Meister-Pokal steht jetzt in deiner Käsesammlung.</p><div class="cert-wrap"><img id="cert" alt="Urkunde Prüfungsfit-Meister"><button class="btn secondary" data-a="save-cert">Urkunde als Bild speichern</button></div>` : `<p class="unlock">🏅 Die Boss-Medaille ist in deiner Käsesammlung.${boss.nr < w.bosses.length ? ` Boss ${boss.nr + 1} ist jetzt frei!` : ''}</p>`}
          <div class="sheet-actions col">
            ${!allBeaten && boss.nr < w.bosses.length ? '<button class="btn primary big" data-a="next">Zum nächsten Boss</button>' : ''}
            ${idsWrong.length ? '<button class="btn secondary" data-a="mistakes">Fehler ansehen</button>' : ''}
            <button class="btn secondary" data-a="back">Zurück zum Level-Pfad</button>
          </div></div>`;
      } else {
        audio.play('partial');
        html = `<div class="result fail boss-result">
          <div class="res-cheese">${bossSvg(boss, { size: 150 })}</div>
          <h2>Fast geschafft!</h2>
          <p>${esc(boss.name)} hat diesmal gewonnen. Du hattest ${f.right} von ${f.i + 1} Fragen richtig.</p>
          ${areas.length ? `<p><b>Übe diese Bereiche:</b></p><ul class="area-list">${areas.map((a) => `<li><span>${esc(data.bereichNames[a] || a)}</span><button class="btn secondary small" data-topic="${esc(a)}">Üben</button></li>`).join('')}</ul>` : ''}
          <div class="sheet-actions col">
            <button class="btn primary big" data-a="again">Nochmal kämpfen</button>
            <button class="btn secondary" data-a="mistakes">Fehler ansehen</button>
            <button class="btn secondary" data-a="back">Zurück zum Level-Pfad</button>
          </div></div>`;
      }
      const res = show(html, 'overlay-screen result-screen');
      if (allBeaten) {
        const url = drawCertificate({
          name: getDesign().name,
          world: w.info?.fields?.NAME || w.name,
          grade: ex.grade(pct),
          stars: ex.stars(pct),
          pct,
          date: new Date(),
          title: 'Meister',
        });
        res.querySelector('#cert').src = url;
        res.querySelector('[data-a=save-cert]').addEventListener('click', () => ctx.saveImage(url, `Meister-Urkunde-${getDesign().name || 'Chefmaus'}.png`));
      }
      res.querySelector('[data-a=next]')?.addEventListener('click', () => intro(w, w.bosses.find((b) => b.nr === boss.nr + 1), back));
      res.querySelector('[data-a=again]')?.addEventListener('click', () => fight(w, boss, back));
      res.querySelector('[data-a=back]').addEventListener('click', back);
      res.querySelector('[data-a=mistakes]')?.addEventListener('click', () => ctx.openMistakes({ wrongLog: idsWrong.map((l) => ({ qid: l.qid, chosen: l.chosen })) }));
      res.querySelectorAll('[data-topic]').forEach((b) => b.addEventListener('click', () => ctx.practiceArea(w, b.dataset.topic)));
      onProgress?.();
    }

    render();
  }

  return { intro, fight };
}
