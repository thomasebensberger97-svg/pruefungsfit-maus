// SVG-Symbole fuer Berufe, Pruefungsarten und die Kaesesammlung.
import { cheeseFor } from './exam.js';

const svg = (inner, vb = '0 0 64 64') => `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${inner}</svg>`;

const ICONS = {
  plate: svg(`<circle cx="32" cy="34" r="17" fill="#fff" stroke="#c9b48f" stroke-width="3"/><circle cx="32" cy="34" r="10" fill="none" stroke="#e8dcc6" stroke-width="2"/>
    <path d="M9 14v14M6 14v8a3 3 0 006 0v-8M9 28v24" stroke="#5c6b7a" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M55 14c-4 2-5 8-5 14h5v24" stroke="#5c6b7a" stroke-width="3" stroke-linecap="round" fill="none"/>`),
  burger: svg(`<path d="M12 28c0-10 9-16 20-16s20 6 20 16z" fill="#e8a045"/><circle cx="24" cy="20" r="1.5" fill="#fff6d8"/><circle cx="34" cy="17" r="1.5" fill="#fff6d8"/><circle cx="41" cy="22" r="1.5" fill="#fff6d8"/>
    <path d="M10 31h44l-4 4H14z" fill="#5fae4e"/><rect x="11" y="35" width="42" height="6" rx="3" fill="#7a4022"/><path d="M12 41h40l-3 4H15z" fill="#f6c445"/><path d="M12 45h40c0 5-4 8-9 8H21c-5 0-9-3-9-8z" fill="#e8a045"/>`),
  pot: svg(`<rect x="12" y="26" width="40" height="24" rx="6" fill="#9ea7ad"/><rect x="9" y="22" width="46" height="6" rx="3" fill="#7d8a96"/><rect x="27" y="17" width="10" height="5" rx="2" fill="#5c6b7a"/>
    <path d="M6 30h6M52 30h6" stroke="#5c6b7a" stroke-width="4" stroke-linecap="round"/><path d="M24 14c-3-4 3-6 0-10M32 13c-3-4 3-6 0-10M40 14c-3-4 3-6 0-10" stroke="#b0bec5" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  chefhat: svg(`<path d="M18 40c-8-2-10-14-2-18 2-9 12-12 16-6 4-6 14-3 16 6 8 4 6 16-2 18z" fill="#fff" stroke="#c9b48f" stroke-width="2.5"/><rect x="19" y="40" width="26" height="12" rx="3" fill="#fff" stroke="#c9b48f" stroke-width="2.5"/><path d="M26 40v12M32 40v12M38 40v12" stroke="#e8dcc6" stroke-width="2"/>`),
  glass: svg(`<path d="M22 6h20l-3 22a7 7 0 01-14 0z" fill="#fff3c4" stroke="#c9a227" stroke-width="2.5"/><path d="M24 14h16l-1 8a7 7 0 01-14 0z" fill="#f6d365"/><circle cx="30" cy="18" r="1.3" fill="#fff"/><circle cx="35" cy="22" r="1" fill="#fff"/><circle cx="31" cy="24" r="1" fill="#fff"/>
    <path d="M32 35v16M22 54h20" stroke="#c9a227" stroke-width="3" stroke-linecap="round"/><path d="M46 10l4-4M48 16h5M44 5l1-4" stroke="#ffc93c" stroke-width="2" stroke-linecap="round"/>`),
  cup: svg(`<path d="M16 20h28l-4 32H20z" fill="#e53935"/><path d="M15 16h30v5H15z" fill="#fff"/><path d="M36 16l6-12" stroke="#fdd835" stroke-width="3" stroke-linecap="round"/><rect x="20" y="30" width="20" height="8" rx="2" fill="#fff"/><text x="30" y="36.5" font-size="7" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#e53935">TO GO</text>`),
  key: svg(`<circle cx="20" cy="22" r="12" fill="none" stroke="#d4a94a" stroke-width="5"/><path d="M28 30l22 22M42 44l5-5M47 49l5-5" stroke="#d4a94a" stroke-width="5" stroke-linecap="round"/><rect x="38" y="6" width="20" height="13" rx="3" fill="#1e3a8a"/><text x="48" y="15.5" font-size="8" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#fff">204</text>`),
  bell: svg(`<path d="M12 44a20 20 0 0140 0z" fill="#e2b743"/><rect x="8" y="44" width="48" height="6" rx="3" fill="#b0892a"/><circle cx="32" cy="21" r="3.5" fill="#b0892a"/><path d="M29 18h6" stroke="#b0892a" stroke-width="3"/><path d="M20 38a12 12 0 018-9" stroke="#fff6d8" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
};

ICONS.knife = svg(`<path d="M10 46L44 12c4-4 10-3 10 2L24 50z" fill="#cfd8dc" stroke="#78909c" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 50l-6 6c-2 2-6 2-8 0s-2-6 0-8l6-6z" fill="#5d4037"/><circle cx="14" cy="50" r="1.6" fill="#d7ccc8"/><path d="M30 34l14-14" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`);
ICONS.box = svg(`<path d="M12 22h40l-4 32H16z" fill="#c62828"/><path d="M12 22l6-10h28l6 10z" fill="#e53935"/><path d="M20 30c0-4 5-7 12-7s12 3 12 7z" fill="#e8a045"/><rect x="19" y="31" width="26" height="4" rx="2" fill="#7a4022"/><path d="M19 35h26l-2 4H21z" fill="#5fae4e"/><text x="32" y="50" font-size="8" text-anchor="middle" font-family="sans-serif" font-weight="800" fill="#ffd54f">FRANCHISE</text>`);
ICONS.chart = svg(`<rect x="8" y="10" width="40" height="36" rx="4" fill="#fff" stroke="#c9b48f" stroke-width="2.5"/><path d="M14 38l9-9 7 5 12-14" stroke="#2e7d32" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="40" width="5" height="2" fill="#c9b48f"/><circle cx="46" cy="46" r="8" fill="none" stroke="#d4a94a" stroke-width="4"/><path d="M51 51l7 7M55 55l3-3" stroke="#d4a94a" stroke-width="4" stroke-linecap="round"/>`);
ICONS.paragraph = svg(`<rect x="8" y="22" width="48" height="32" rx="5" fill="#6d4c41"/><path d="M24 22v-5a3 3 0 013-3h10a3 3 0 013 3v5" stroke="#4e342e" stroke-width="4" fill="none"/><rect x="8" y="34" width="48" height="4" fill="#5d4037"/><circle cx="32" cy="36" r="9" fill="#fffdf6"/><text x="32" y="41.5" font-size="15" text-anchor="middle" font-family="Georgia, serif" font-weight="700" fill="#1e3a5f">§</text>`);

const BERUF_ICON = { 'FKG-RS': 'plate', 'FKG-SG': 'burger', FKK: 'pot', KOCH: 'knife', REVA: 'glass', FMSG: 'box', HOFA: 'bell', KHM: 'chart', WISO: 'paragraph' };

export function berufIcon(id, name = '') {
  let key = BERUF_ICON[id];
  if (!key) {
    if (/Hotel/i.test(name)) key = 'key';
    else if (/Küche|Koch/i.test(name)) key = 'pot';
    else if (/System/i.test(name)) key = 'burger';
    else key = 'plate';
  }
  return ICONS[key];
}

export const ART_ICON = {
  SCHRIFTLICH: '✏️',
  PRAKTISCH: '🍳',
  MÜNDLICH: '💬',
};

// Kaese fuer die Sammlung: stars 0 = angeknabbert, 3 = Goldrand, big = grosser goldener Laib (Level 5)
export function cheeseSvg(berufId, { stars = 1, big = false, index = 0, size = 56, empty = false } = {}) {
  if (empty) return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><path d="M10 44L50 20l6 4v20z" fill="none" stroke="#b9ab94" stroke-width="2.5" stroke-dasharray="4 4"/></svg>`;
  if (big) {
    const gold = stars >= 3;
    return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><ellipse cx="32" cy="44" rx="27" ry="10" fill="#cfd8dc"/><ellipse cx="32" cy="40" rx="22" ry="8" fill="#e2a41c"/><rect x="10" y="26" width="44" height="14" fill="#e2a41c"/><ellipse cx="32" cy="26" rx="22" ry="8" fill="#ffcf3f" stroke="${gold ? '#b8860b' : '#c98a10'}" stroke-width="${gold ? 3.5 : 2}"/><circle cx="26" cy="25" r="2" fill="#c98a10"/><circle cx="38" cy="28" r="1.6" fill="#c98a10"/>${gold ? '<path d="M52 4l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" fill="#ffd54f" stroke="#b8860b"/>' : ''}</svg>`;
  }
  const c = cheeseFor(berufId, index);
  const probier = false;
  const note = stars >= 3 ? 1 : 4;
  const nibbled = stars === 0;
  const gold = note <= 2 && !probier;
  const rim = gold ? '#d4a017' : c.rind;
  const sw = gold ? 4 : 2.5;
  let body = '';
  if (probier) {
    body = `<path d="M22 30l14-6 10 6-14 6z" fill="${c.color}" stroke="${c.rind}" stroke-width="2"/><path d="M22 30v10l10 6v-10z" fill="${c.color}" stroke="${c.rind}" stroke-width="2"/><path d="M32 36v10l14-8V30z" fill="${c.color}" stroke="${c.rind}" stroke-width="2"/>
      <path d="M34 26V8" stroke="#8d6e63" stroke-width="2.5" stroke-linecap="round"/><path d="M34 8l7 3-7 3z" fill="#e53935"/>`;
  } else if (c.shape === 'wheel') {
    body = `<ellipse cx="32" cy="40" rx="24" ry="9" fill="${c.rind}"/><rect x="8" y="26" width="48" height="14" fill="${c.rind}"/><ellipse cx="32" cy="26" rx="24" ry="9" fill="${c.color}" stroke="${rim}" stroke-width="${sw}"/><path d="M32 26l18-5" stroke="${c.rind}" stroke-width="2"/>`;
  } else if (c.shape === 'round') {
    body = `<ellipse cx="32" cy="38" rx="23" ry="9" fill="#e9e2d3"/><rect x="9" y="28" width="46" height="10" fill="#f4efe4"/><ellipse cx="32" cy="28" rx="23" ry="9" fill="#fbf8f1" stroke="${rim}" stroke-width="${sw}"/>
      <path d="M32 28l20 4 0 8-20-4z" fill="${c.color}" opacity="0.9"/>`;
  } else if (c.shape === 'block') {
    body = `<path d="M10 26l22-10 22 10-22 10z" fill="${c.color}" stroke="${rim}" stroke-width="${sw}"/><path d="M10 26v16l22 10V36z" fill="${c.rind}"/><path d="M32 36v16l22-10V26z" fill="${c.color}" opacity="0.85"/>`;
  } else {
    body = `<path d="M8 42L50 18l6 4v20z" fill="${c.color}" stroke="${rim}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M8 42h48v8H8z" fill="${c.rind}"/>
      ${c.holes ? '<circle cx="30" cy="36" r="3.5" fill="#e0a526"/><circle cx="44" cy="30" r="2.6" fill="#e0a526"/><circle cx="20" cy="46" r="2" fill="#a97b14"/><circle cx="42" cy="46" r="2.4" fill="#a97b14"/>' : '<path d="M20 38l6-2M34 32l8-3" stroke="' + c.rind + '" stroke-width="1.5" opacity="0.6"/>'}`;
  }
  const star = gold ? '<path d="M52 6l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" fill="#ffd54f" stroke="#b8860b" stroke-width="1"/>' : '';
  // angeknabbert: Bissspuren ausstanzen
  const bite = nibbled ? '<circle cx="48" cy="22" r="7" fill="var(--shelf-bg, #f6efe1)"/><circle cx="54" cy="30" r="6" fill="var(--shelf-bg, #f6efe1)"/>' : '';
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${body}${bite}${star}</svg>`;
}

export function cheeseName(berufId, index = 0) {
  return cheeseFor(berufId, index).name;
}
