// Erfolge (Freischaltungen fuer die Maus). Daten: [ERFOLG]-Bloecke der Fragendatei.
// Die Bedingungen selbst stehen hier im Code (ID -> Pruefung), die Texte kommen aus der Datei.
import { esc } from './ui-card.js';

export const ACH_RULES = {
  STERNENSCHUERZE: {
    icon: '⭐',
    item: { apron: true, apronColor: 'sterne' },
    check: (store) => store.anyLevelStar(1),
    progress: () => 'Schaffe Level 1 in einer Welt mit mindestens 1 Stern.',
  },
  SILBERMUETZE: {
    icon: '👨‍🍳',
    item: { hatColor: 'silber' },
    check: (store) => store.anyLevelStar(3),
    progress: () => 'Schaffe Level 3 in einer Welt mit mindestens 1 Stern.',
  },
  WORTMEISTER: {
    icon: '📒',
    item: { accessory: 'goldblock' },
    check: (store) => store.masteredCount() >= 50,
    progress: (store) => `${Math.min(50, store.masteredCount())} / 50 Fachwörter gemeistert`,
  },
  GOLDCLOGS: {
    icon: '👞',
    item: { shoes: 'goldclogs', shoeColor: '#e2b743' },
    check: (store) => store.bigCheeses() >= 1,
    progress: () => 'Schaffe Level 5 in einer Welt (großer Käse).',
  },
};

const FALLBACK = [
  { id: 'STERNENSCHUERZE', name: 'Sternen-Schürze', bedingung: 'Level 1 mit mindestens 1 Stern', kategorie: 'Kleidung', beschreibung: '' },
  { id: 'SILBERMUETZE', name: 'Silberne Kochmütze', bedingung: 'Level 3 mit mindestens 1 Stern', kategorie: 'Kochmütze', beschreibung: '' },
  { id: 'WORTMEISTER', name: 'Goldener Notizblock', bedingung: '50 Fachwörter gemeistert', kategorie: 'Zubehör', beschreibung: '' },
  { id: 'GOLDCLOGS', name: 'Goldene Clogs', bedingung: 'Level 5 geschafft', kategorie: 'Schuhe', beschreibung: '' },
];

export function achievementList(data) {
  const list = data?.erfolge?.length ? data.erfolge : FALLBACK;
  return list.filter((e) => ACH_RULES[e.id]);
}

export function lockHint(data, id) {
  const e = achievementList(data).find((x) => x.id === id);
  return e ? `🔒 ${e.name}: ${e.bedingung}` : '🔒 Noch gesperrt';
}

// Neue Erfolge pruefen und nacheinander anzeigen
export function checkAchievements({ data, store, modal, closeModal, audio, onWear }) {
  const fresh = achievementList(data).filter((e) => !store.hasAchievement(e.id) && ACH_RULES[e.id].check(store) && store.grantAchievement(e.id));
  const showNext = () => {
    const e = fresh.shift();
    if (!e) return;
    const r = ACH_RULES[e.id];
    audio?.play?.('fanfare');
    const m = modal(
      `<div class="ach-pop">
         <div class="confetti" aria-hidden="true">${'<i></i>'.repeat(18)}</div>
         <div class="ach-icon">${r.icon}</div>
         <p class="ach-kicker">Neu freigeschaltet!</p>
         <h2>${esc(e.name)}</h2>
         <p>${esc(e.beschreibung || e.kategorie)}</p>
         <p class="sub">${esc(e.bedingung)}</p>
         <div class="sheet-actions col">
           <button class="btn primary big" data-a="wear">Gleich anziehen</button>
           <button class="btn secondary" data-a="later">Später</button>
         </div>
       </div>`,
      'ach-sheet'
    );
    m.querySelector('[data-a=wear]').addEventListener('click', () => {
      onWear?.(r.item);
      closeModal();
      setTimeout(showNext, 200);
    });
    m.querySelector('[data-a=later]').addEventListener('click', () => {
      closeModal();
      setTimeout(showNext, 200);
    });
  };
  if (fresh.length) setTimeout(showNext, 600);
  return fresh.length;
}

export function achievementsHtml(data, store) {
  return achievementList(data)
    .map((e) => {
      const r = ACH_RULES[e.id];
      const got = store.hasAchievement(e.id);
      return `<div class="ach-card ${got ? 'got' : 'locked'}">
        <span class="ach-icon small">${got ? r.icon : '🔒'}</span>
        <span class="ach-text"><b>${esc(e.name)}</b><small>${esc(e.kategorie)} · ${esc(e.bedingung)}</small>
        <small class="ach-status">${got ? `✓ freigeschaltet am ${new Date(store.getState().achievements[e.id]).toLocaleDateString('de-DE')}` : esc(r.progress(store))}</small></span>
      </div>`;
    })
    .join('');
}
