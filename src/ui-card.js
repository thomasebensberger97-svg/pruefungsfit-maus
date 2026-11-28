// Fragekarte (Bottom Sheet im Hochformat, Seitenpanel im Querformat) mit Feedback.
// Fragetypen: MC1, MC2 (Antwortknoepfe) und RECHNEN (Zahleneingabe mit Tipp).
import { shuffle } from './exam.js';

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const LET = 'ABCDEFGH';

// Antworten neu mischen und neue Anzeigebuchstaben vergeben
export function shuffledView(q) {
  return shuffle(q.answers).map((a, i) => ({ ...a, show: LET[i], correct: q.solution.includes(a.letter) }));
}

// Eingabe einer Rechenaufgabe lesen. Komma oder Punkt als Dezimalzeichen, Leerzeichen,
// Euro- und Prozentzeichen werden ignoriert. Ein Punkt mit genau 3 Ziffern danach gilt als
// Tausenderpunkt, wenn die richtige Loesung 1000 oder groesser ist ("1.200").
export function readNumberInput(raw, q) {
  let t = String(raw ?? '').replace(/[\s€%]/g, '').replace(/[a-zA-ZäöüÄÖÜß]+\.?$/g, '');
  if (!t || !/^-?[\d.,]+$/.test(t)) return null;
  if (t.includes(',') && t.includes('.')) t = t.replace(/\./g, '').replace(',', '.');
  else if (t.includes(',')) t = t.replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t) && Math.abs(q?.num ?? 0) >= 1000) t = t.replace(/\./g, '');
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export const numText = (q) => `${q.loesungText}${q.einheit ? ' ' + q.einheit : ''}`;

export function isCorrect(q, chosenLetters) {
  if (q.typ === 'RECHNEN') {
    const v = readNumberInput(chosenLetters[0], q);
    return v != null && Math.abs(v - q.num) <= q.tol + 1e-9;
  }
  const a = [...chosenLetters].sort().join(',');
  const b = [...q.solution].sort().join(',');
  return a === b;
}

// Feedback-Block (auch fuer "Fehler ansehen")
export function feedbackHtml(q, chosenLetters, view = null) {
  const ok = isCorrect(q, chosenLetters);
  if (q.typ === 'RECHNEN') {
    const given = String(chosenLetters[0] ?? '').trim();
    let h = `<div class="fb-head ${ok ? 'ok' : 'no'}"><span aria-hidden="true">${ok ? '✓' : '✗'}</span> ${ok ? 'Richtig!' : `Leider falsch – richtig ist ${esc(numText(q))}`}</div>`;
    h += `<p class="fb-line ${ok ? 'good' : 'bad'}"><b>Deine Antwort:</b> ${given ? esc(given + (q.einheit ? ' ' + q.einheit : '')) : 'keine (Zeit abgelaufen)'}</p>`;
    if (!ok) h += `<p class="fb-line good"><b>Richtig ist:</b> ${esc(numText(q))}</p>`;
    h += `<div class="why"><h4>Rechenweg</h4><p>${esc(q.erklaerung || '')}</p>${q.quelle ? `<p class="source">Quelle: ${esc(q.quelle)}</p>` : ''}</div>`;
    return h;
  }
  const list = view || q.answers.map((a, i) => ({ ...a, show: LET[i], correct: q.solution.includes(a.letter) }));
  const textOf = (letter) => q.answers.find((a) => a.letter === letter)?.text || '';
  const chosen = chosenLetters.map(textOf).filter(Boolean);
  const right = q.solution.map(textOf);
  let html = `<div class="fb-head ${ok ? 'ok' : 'no'}"><span aria-hidden="true">${ok ? '✓' : '✗'}</span> ${ok ? 'Richtig!' : 'Leider falsch'}</div>`;
  html += `<ul class="answers review" role="list">${list
    .map((a) => {
      const picked = chosenLetters.includes(a.letter);
      const cls = a.correct ? 'is-correct' : picked ? 'is-wrong' : '';
      const mark = a.correct ? '<span class="mark" aria-label="richtig">✓</span>' : picked ? '<span class="mark" aria-label="falsch">✗</span>' : '';
      return `<li class="ans ${cls}"><span class="letter">${a.show}</span><span class="txt">${esc(a.text)}</span>${mark}</li>`;
    })
    .join('')}</ul>`;
  if (ok) html += `<p class="fb-line good"><b>Richtige Antwort:</b> ${right.map(esc).join(' <b>und</b> ')}</p>`;
  else {
    html += `<p class="fb-line bad"><b>Deine Antwort:</b> ${chosen.length ? chosen.map(esc).join(' <b>und</b> ') : 'keine (Zeit abgelaufen)'}</p>`;
    html += `<p class="fb-line good"><b>Richtig ist:</b> ${right.map(esc).join(' <b>und</b> ')}</p>`;
  }
  html += `<div class="why">${ok ? '' : '<h4>Warum?</h4>'}<p>${esc(q.erklaerung || 'Für diese Frage gibt es keine Erklärung in der Datei.')}</p>${q.quelle ? `<p class="source">Quelle: ${esc(q.quelle)}</p>` : ''}</div>`;
  return html;
}

export function createCard({ settings, audio, onAnswered, onContinue, onOpenChange }) {
  const root = document.getElementById('card');
  let state = null; // { q, view, chosen, answered, correct, timer }
  let keyHandler = null;

  function open() {
    root.hidden = false;
    requestAnimationFrame(() => root.classList.add('open'));
    onOpenChange?.(true);
  }
  function close() {
    root.classList.remove('open');
    clearInterval(state?.timer);
    removeKeys();
    onOpenChange?.(false);
    setTimeout(() => {
      if (!root.classList.contains('open')) root.hidden = true;
    }, 320);
  }
  function removeKeys() {
    if (keyHandler) removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }

  // ctx: { chips: [..], dots: { total, current, failed }, hint }
  function show(q, ctx = {}) {
    clearInterval(state?.timer);
    if (q.typ === 'RECHNEN') return showRechnen(q, ctx);
    const view = shuffledView(q);
    state = { q, view, chosen: [], answered: false, ctx };
    const mc2 = q.typ === 'MC2';
    const dots = ctx.dots
      ? `<div class="tries" aria-label="Versuch ${ctx.dots.current + 1} von ${ctx.dots.total}">${Array.from({ length: ctx.dots.total }, (_, i) => `<span class="try ${i < ctx.dots.failed ? 'failed' : ''} ${i === ctx.dots.current ? 'now' : ''}"></span>`).join('')}</div>`
      : '';
    root.innerHTML = `
      <div class="card-grip" aria-hidden="true"></div>
      <div class="card-scroll">
        <div class="card-chips">${(ctx.chips || []).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}${dots}</div>
        ${ctx.hint ? `<p class="card-hint">${esc(ctx.hint)}</p>` : ''}
        ${settings.timer ? '<div class="timer" aria-hidden="true"><div class="timer-fill"></div></div>' : ''}
        ${q.situation ? `<p class="situation">${esc(q.situation)}</p>` : ''}
        <h2 class="question" id="q-text">${esc(q.frage)}</h2>
        ${mc2 ? '<p class="mc2-hint">2 Antworten wählen</p>' : ''}
        <div class="answers" role="group" aria-labelledby="q-text">${view
          .map((a, i) => `<button class="ans" data-i="${i}" ${mc2 ? 'aria-pressed="false"' : ''}><span class="letter">${a.show}</span><span class="txt">${esc(a.text)}</span></button>`)
          .join('')}</div>
        <div class="card-feedback" aria-live="polite"></div>
      </div>
      <div class="card-actions">
        <button class="btn primary big" data-act="check" ${mc2 || settings.confirm ? '' : 'hidden'} disabled>Prüfen</button>
      </div>`;
    root.querySelector('.card-scroll').scrollTop = 0;
    const buttons = [...root.querySelectorAll('.answers .ans')];
    const check = root.querySelector('[data-act=check]');
    const needed = mc2 ? 2 : 1;
    const select = (i) => {
      if (state.answered) return;
      const letter = view[i].letter;
      if (mc2 || settings.confirm) {
        if (state.chosen.includes(letter)) state.chosen = state.chosen.filter((l) => l !== letter);
        else if (mc2 && state.chosen.length < 2) state.chosen.push(letter);
        else if (!mc2) state.chosen = [letter];
        buttons.forEach((b, k) => {
          const on = state.chosen.includes(view[k].letter);
          b.classList.toggle('selected', on);
          if (mc2) b.setAttribute('aria-pressed', String(on));
        });
        check.disabled = state.chosen.length !== needed;
        audio.play('click');
      } else {
        state.chosen = [letter];
        buttons[i].classList.add('selected');
        state.answered = true; // gegen Doppeltipp
        setTimeout(() => finish(), 300);
      }
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => select(i)));
    check.addEventListener('click', () => {
      if (state.chosen.length === needed) {
        state.answered = true;
        finish();
      }
    });
    removeKeys();
    keyHandler = (e) => {
      if (!root.classList.contains('open') || e.target?.tagName === 'INPUT') return;
      const k = e.key.toUpperCase();
      let i = '12345'.indexOf(k);
      if (i < 0) i = 'ABCDE'.indexOf(k);
      if (i >= 0 && i < buttons.length && !state.answered) {
        e.preventDefault();
        select(i);
      } else if (e.key === 'Enter') {
        const btn = root.querySelector('.card-actions button:not([hidden]):not([disabled])');
        if (btn) {
          e.preventDefault();
          btn.click();
        }
      }
    };
    addEventListener('keydown', keyHandler);
    if (settings.timer) startTimer();
    open();
  }

  function dotsHtml(ctx) {
    return ctx.dots
      ? `<div class="tries" aria-label="Versuch ${ctx.dots.current + 1} von ${ctx.dots.total}">${Array.from({ length: ctx.dots.total }, (_, i) => `<span class="try ${i < ctx.dots.failed ? 'failed' : ''} ${i === ctx.dots.current ? 'now' : ''}"></span>`).join('')}</div>`
      : '';
  }

  // Rechenaufgabe: Eingabefeld mit Zahlentastatur, Einheit, Tipp-Knopf
  function showRechnen(q, ctx) {
    state = { q, view: null, chosen: [], answered: false, ctx, tip: false };
    const tipAllowed = ctx.tip !== false && q.tipp;
    root.innerHTML = `
      <div class="card-grip" aria-hidden="true"></div>
      <div class="card-scroll">
        <div class="card-chips">${(ctx.chips || []).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}<span class="chip calc">🧮 Rechnen</span>${dotsHtml(ctx)}</div>
        ${ctx.hint ? `<p class="card-hint">${esc(ctx.hint)}</p>` : ''}
        ${settings.timer ? '<div class="timer" aria-hidden="true"><div class="timer-fill"></div></div>' : ''}
        ${q.situation ? `<p class="situation">${esc(q.situation)}</p>` : ''}
        <h2 class="question" id="q-text">${esc(q.frage)}</h2>
        <div class="calc-row">
          <input class="calc-input" id="calc-input" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Zahl eingeben" aria-labelledby="q-text">
          ${q.einheit ? `<span class="calc-unit">${esc(q.einheit)}</span>` : ''}
        </div>
        <p class="calc-help">Gib nur die Zahl ein. Komma oder Punkt ist egal.</p>
        ${tipAllowed ? `<button class="btn secondary small tip-btn" data-act="tip">💡 Tipp${ctx.tipCost ? ' (kostet 1 Punkt)' : ''}</button><p class="tip-text" hidden>${esc(q.tipp)}</p>` : ''}
        <div class="card-feedback" aria-live="polite"></div>
      </div>
      <div class="card-actions">
        <button class="btn primary big" data-act="check" disabled>Prüfen</button>
      </div>`;
    root.querySelector('.card-scroll').scrollTop = 0;
    const input = root.querySelector('#calc-input');
    const check = root.querySelector('[data-act=check]');
    input.addEventListener('input', () => (check.disabled = readNumberInput(input.value, q) == null));
    const submit = () => {
      if (state.answered || readNumberInput(input.value, q) == null) return;
      state.answered = true;
      state.chosen = [input.value];
      input.blur();
      finish();
    };
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    });
    check.addEventListener('click', submit);
    root.querySelector('[data-act=tip]')?.addEventListener('click', (e) => {
      state.tip = true;
      e.currentTarget.hidden = true;
      root.querySelector('.tip-text').hidden = false;
      audio.play('click');
    });
    removeKeys();
    if (settings.timer) startTimer();
    open();
    setTimeout(() => input.focus({ preventScroll: true }), 350);
  }

  function startTimer() {
    const fill = root.querySelector('.timer-fill');
    const t0 = performance.now();
    state.timer = setInterval(() => {
      const left = 1 - (performance.now() - t0) / 60000;
      if (fill) fill.style.width = `${Math.max(0, left) * 100}%`;
      if (left <= 0 && !state.answered) {
        state.answered = true;
        state.chosen = [];
        finish(true);
      }
    }, 200);
  }

  function finish(timeout = false) {
    clearInterval(state.timer);
    const { q, view, chosen } = state;
    const ok = !timeout && isCorrect(q, chosen);
    state.correct = ok;
    if (q.typ === 'RECHNEN') {
      root.querySelector('.calc-row')?.remove();
      root.querySelector('.calc-help')?.remove();
      root.querySelector('.tip-btn')?.remove();
      root.querySelector('.tip-text')?.remove();
    } else root.querySelector('.answers').hidden = true;
    root.querySelector('.mc2-hint')?.remove();
    root.querySelector('.timer')?.remove();
    const fb = root.querySelector('.card-feedback');
    fb.innerHTML = (timeout ? '<p class="fb-line bad"><b>Die Zeit ist abgelaufen.</b></p>' : '') + feedbackHtml(q, chosen, view);
    if (!ok && settings.sound && navigator.vibrate) {
      try {
        navigator.vibrate(180);
      } catch {
        /* nicht unterstuetzt */
      }
    }
    const next = onAnswered(q, ok, chosen, { tip: !!state.tip }); // { label } fuer den Knopf
    const actions = root.querySelector('.card-actions');
    actions.innerHTML = `<button class="btn ${ok ? 'good' : 'primary'} big" data-act="next">${esc(next?.label || (ok ? 'Weiter' : 'Nächste Frage'))}</button>`;
    const btn = actions.querySelector('button');
    btn.addEventListener('click', () => {
      btn.disabled = true;
      onContinue(ok);
    });
    root.querySelector('.card-scroll').scrollTop = 0;
    setTimeout(() => btn.focus({ preventScroll: true }), 50);
  }

  return {
    show,
    close,
    get isOpen() {
      return root.classList.contains('open');
    },
  };
}
