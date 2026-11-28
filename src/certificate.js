// Urkunde nach bestandenem Level 5 – als Bild (PNG) zum Speichern oder Teilen.

export function drawCertificate({ name, world, grade, stars, pct, date, title = null }) {
  const W = 1200;
  const H = 850;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const font = (w, s) => `${w} ${s}px "Nunito", "Segoe UI", system-ui, sans-serif`;

  // Papier und Rahmen
  g.fillStyle = '#fffdf6';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = '#c99a3e';
  g.lineWidth = 18;
  g.strokeRect(30, 30, W - 60, H - 60);
  g.strokeStyle = '#e2b743';
  g.lineWidth = 4;
  g.strokeRect(60, 60, W - 120, H - 120);

  g.textAlign = 'center';
  g.fillStyle = '#c0504d';
  g.font = font('900', 84);
  g.fillText('Urkunde', W / 2, 175);
  g.fillStyle = '#6f6259';
  g.font = font('700', 30);
  g.fillText(title ? `Prüfungsfit mit der Maus – ${title}` : 'Prüfungsfit mit der Maus', W / 2, 225);

  g.fillStyle = '#2b2420';
  g.font = font('400', 32);
  g.fillText('Hiermit wird bestätigt, dass', W / 2, 315);
  g.font = font('900', 64);
  g.fillText(name || 'Chefmaus', W / 2, 395);
  g.font = font('400', 32);
  g.fillText(title ? 'alle vier Bosse besiegt hat – in der Welt' : 'die Prüfung im Level 5 „Prüfungsreif“ in der Welt', W / 2, 460);
  g.font = font('800', 36);
  wrapCentered(g, world, W / 2, 510, 900, 44);
  g.font = font('400', 32);
  g.fillText(title ? 'und damit Prüfungsfit-Meister ist.' : 'bestanden hat.', W / 2, 600);

  // Note und Sterne
  g.fillStyle = '#2e7d32';
  g.font = font('900', 44);
  g.fillText(`Note ${grade.note} – ${grade.label}  ·  ${Math.round(pct)} %`, W / 2, 670);
  g.fillStyle = '#e2a41c';
  g.font = font('900', 56);
  g.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), W / 2, 740);

  // Datum
  g.fillStyle = '#6f6259';
  g.font = font('700', 26);
  g.textAlign = 'left';
  g.fillText(date.toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' }), 110, 770);

  drawCheese(g, 960, 690);
  drawMouse(g, 210, 640);
  return c.toDataURL('image/png');
}

function wrapCentered(g, text, x, y, maxW, lh) {
  const words = String(text).split(' ');
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (g.measureText(test).width > maxW && line) {
      g.fillText(line, x, y);
      y += lh;
      line = w;
    } else line = test;
  }
  g.fillText(line, x, y);
}

// grosser goldener Kaeselaib
function drawCheese(g, x, y) {
  g.save();
  g.translate(x, y);
  g.fillStyle = '#cfd8dc';
  g.beginPath();
  g.ellipse(0, 50, 120, 26, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#e2a41c';
  g.fillRect(-90, -10, 180, 50);
  g.beginPath();
  g.ellipse(0, 40, 90, 22, 0, 0, Math.PI);
  g.fill();
  g.fillStyle = '#ffcf3f';
  g.beginPath();
  g.ellipse(0, -10, 90, 22, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#c98a10';
  for (const [hx, hy, r] of [[-30, -12, 7], [25, -6, 6], [5, -16, 4]]) {
    g.beginPath();
    g.arc(hx, hy, r, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

// einfache, eigene Chef-Maus (Kopf mit Ohren und Kochmuetze)
function drawMouse(g, x, y) {
  g.save();
  g.translate(x, y);
  g.fillStyle = '#8f8a96';
  for (const s of [-1, 1]) {
    g.beginPath();
    g.arc(s * 48, -30, 30, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#f2a3ac';
  for (const s of [-1, 1]) {
    g.beginPath();
    g.arc(s * 48, -30, 18, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#8f8a96';
  g.beginPath();
  g.ellipse(0, 10, 55, 50, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#dcd5da';
  g.beginPath();
  g.ellipse(0, 32, 30, 22, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#121212';
  for (const s of [-1, 1]) {
    g.beginPath();
    g.arc(s * 20, 2, 7, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#f2a3ac';
  g.beginPath();
  g.arc(0, 26, 8, 0, Math.PI * 2);
  g.fill();
  // Kochmuetze
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#d9cbb2';
  g.lineWidth = 3;
  g.fillRect(-32, -70, 64, 26);
  g.strokeRect(-32, -70, 64, 26);
  for (const [cx, cy, r] of [[-22, -84, 20], [0, -94, 24], [22, -84, 20]]) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
    g.stroke();
  }
  g.restore();
}
