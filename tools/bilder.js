#!/usr/bin/env node
// Bilder zu Land & Leute groß ansehen, hell und dunkel nebeneinander, ohne die App zu bauen: zum Zeichnen und Nachbessern.
//   node tools/bilder.js                       alle, nach sicht/bilder.png
//   node tools/bilder.js kura,tretar 2.6       nur diese, in Geräteauflösung (Faktor auf 354 px Kartenbreite, sonst 1.5)
//   node tools/bilder.js gokotta 2 1.3         Bewegung nach 1,3 Sekunden
// Eigenes Chromium: CHROMIUM_PATH=/pfad/zu/chrome.
const path = require('path'), fs = require('fs'), { chromium } = require('@playwright/test');
const ROOT = path.join(__dirname, '..'), src = ['bildvorlagen', 'bilder'].map(f => fs.readFileSync(path.join(ROOT, `src/data/${f}.js`), 'utf8')).join('\n');
const [only = '', z = 1.5, t = 0] = process.argv.slice(2), Z = Number(z), OUT = path.join(ROOT, 'sicht', 'bilder.png');
(async () => {
  const br = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH || undefined }), p = await br.newPage({ viewport:{ width:Math.round(2 * (354 * Z + 20)), height:300 } });
  p.on('pageerror', e => console.log('Fehler:', e.message));
  await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:1fr 1fr}div{padding:10px}canvas{display:block;width:${354 * Z}px}</style><body></body><script>${src}
  for (const id of Object.keys(BILDER).filter(k => ${JSON.stringify(only)} === '' || ${JSON.stringify(only.split(','))}.includes(k))) for (const art of ['light', 'dark']) {
    const d = document.createElement('div'), c = document.createElement('canvas'), g = document.createElement('canvas'), C = Object.assign({ art, serif:'Georgia, serif' }, BILD_INK[art]), B = BILDER[id];
    c.width = g.width = 2 * Math.round(${177 * Z}); c.height = g.height = c.width / 2; d.style.background = C.papier; d.append(c); document.body.append(d);
    const x = c.getContext('2d'), y = g.getContext('2d'); x.scale(c.width / 320, c.width / 320); y.scale(c.width / 320, c.width / 320);
    B.grund(bildStift(y), C); if (B.hinten) B.hinten(bildStift(x), C, ${Number(t)}); x.drawImage(g, 0, 0, 320, 160); if (B.vorn) B.vorn(bildStift(x), C, ${Number(t)}); if (B.davor) { y.clearRect(0, 0, 320, 160); B.davor(bildStift(y), C); x.drawImage(g, 0, 0, 320, 160); }
  }</script>`);
  fs.mkdirSync(path.dirname(OUT), { recursive:true }); await p.screenshot({ path:OUT, fullPage:true }); await br.close(); console.log(path.relative(ROOT, OUT));
})();
