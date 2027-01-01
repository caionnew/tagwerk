#!/usr/bin/env node
// Baut die App: src/index.html + src/style.css + alle Skripte in fester Reihenfolge → dist/index.html.
// Kopiert public/ nach dist/ und setzt die Cache-Version des Service Workers aus einem Inhalts-Hash,
// damit installierte Apps jede neue Version zuverlässig erkennen. Symbole erhalten einen Hash im Dateinamen,
// die Versionsnummer aus package.json steht in der App unter Einstellungen.
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const espree = require('espree');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, process.env.OUT_DIR || 'dist');
// Reihenfolge ist wichtig: Daten und Generatoren vor dem App-Kern, Ansichten und Ereignisse zuletzt
const ORDER = [
  'js/part_text.js', 'js/part_pause.js', 'data/content.js', 'js/generators.js', 'js/forms.js', 'js/datum.js', 'js/paare.js', 'js/verbformen.js', 'js/part_verb.js', 'data/gloss.js', 'data/fundstueck.js', 'data/terms.js', 'data/kultur.js', 'data/bildvorlagen.js', 'data/bilder.js', 'data/texte.js', 'data/reihen.js', 'data/erzaehlen.js', 'data/alltag.js', 'data/dialoge.js', 'data/stufen.js', 'data/geo.js', 'data/post.js', 'data/hier.js', 'data/nachtrag.js',
  'js/part_head.js', 'js/part_icons.js', 'js/part_fsrs.js', 'js/part_check.js', 'js/part_again.js', 'js/part_diff.js', 'js/part_also.js', 'js/part_online.js', 'js/part_speech.js', 'js/part_radio.js', 'js/part_ton.js', 'js/part_read.js', 'js/part_series.js', 'js/part_start.js', 'js/part_shadow.js', 'js/part_hoer.js', 'js/part_dict.js', 'js/part_tal.js',
  'js/part_stats.js', 'js/part_model.js', 'js/part_long.js', 'js/part_write.js', 'js/part_tell.js', 'js/part_dialog.js', 'js/part_ref.js', 'js/part_post.js', 'js/part_verlauf.js', 'js/part_sky.js', 'js/part_moment.js', 'js/part_bild.js', 'js/part_views.js', 'js/part_reset.js', 'js/part_keys.js', 'js/part_run.js', 'js/part_rundone.js', 'js/part_progress.js', 'js/part_rueck.js', 'js/part_anhieb.js', 'js/part_events.js'
];
// Kommentare bleiben im Quelltext, nicht in der App (seit 27.1.14): ein Achtel weniger zu laden und zu lesen. Gefunden vom Parser, nicht mit
// einem Muster: „//“ steht auch in Adressen und Texten. Sonst bleibt alles, wie es ist, die Ausgabe ist weiter lesbar.
function bareJs(js){
  let out = '', p = 0;
  for (const c of espree.parse(js, { ecmaVersion:'latest', comment:true, range:true }).comments) {
    let [a, b] = c.range; const text = js.slice(a, b);
    while (a > p && ' \t'.includes(js[a - 1])) a--;
    const own = a === 0 || js[a - 1] === '\n', end = js[b] === undefined || js[b] === '\n';
    // Steht er allein in seiner Zeile, geht die Zeile mit; mitten im Code bleibt ein Leerzeichen oder der Umbruch, der dort zählt
    if (own && end) b++;
    else if (!own && !end) while (js[b] === ' ') b++;
    out += js.slice(p, a) + (own || end ? (own && !end ? js.slice(a, c.range[0]) : '') : text.includes('\n') ? '\n' : ' '); p = b;
  }
  return out + js.slice(p);
}
const bareCss = css => css.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\*[^]*?\*\//g, m => (m[0] === '/' ? '' : m)).replace(/^[ \t]*\n/gm, '');
function build(){
  const missing = ORDER.filter(f => !fs.existsSync(path.join(SRC, f)));
  if (missing.length) throw new Error('Fehlende Quelldateien: ' + missing.join(', '));
  const js = bareJs(ORDER.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n'));
  // Syntaxprüfung ohne Ausführung: findet Tippfehler, bevor die App auf dem Handy leer bleibt
  new vm.Script(`(() => {\n'use strict';\n${js}\n})();`, { filename:'tagwerk-bundle.js' });
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  if (!js.includes("'@VERSION@'")) throw new Error('APP_VERSION-Platzhalter fehlt (src/js/part_head.js)');
  const tpl = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  if (!tpl.includes('/* @STYLE */') || !tpl.includes('/* @SCRIPT */')) throw new Error('Platzhalter in src/index.html fehlen');
  // Symbole bekommen einen Inhalts-Hash im Namen (icon-512.1a2b3c4d.png). Firefox merkt sich Symbole pro Adresse;
  // mit neuem Namen holt es ein geändertes Symbol neu, statt das alte aus seinem Speicher zu nehmen.
  const PUB = path.join(ROOT, 'public');
  const icons = {};
  for (const f of fs.readdirSync(PUB).filter(f => /^icon-[\w-]+\.png$/.test(f))) {
    const h = crypto.createHash('sha256').update(fs.readFileSync(path.join(PUB, f))).digest('hex').slice(0, 8);
    icons[f] = f.replace(/\.png$/, `.${h}.png`);
  }
  const withIcons = text => Object.entries(icons).reduce((t, [from, to]) => t.replace(new RegExp(`(?<=["'/])${from.replace(/\./g, '\\.')}(?=["'])`, 'g'), to), text);
  const html = withIcons(tpl.replace('/* @STYLE */\n', () => bareCss(fs.readFileSync(path.join(SRC, 'style.css'), 'utf8'))).replace('/* @SCRIPT */', () => js.replace("'@VERSION@'", `'${pkg.version}'`)));
  fs.rmSync(OUT, { recursive:true, force:true });
  fs.mkdirSync(OUT, { recursive:true });
  for (const f of fs.readdirSync(PUB)) {
    if (icons[f]) { fs.copyFileSync(path.join(PUB, f), path.join(OUT, icons[f])); continue; }
    const src = path.join(PUB, f);
    if (/\.(webmanifest|js)$/.test(f)) fs.writeFileSync(path.join(OUT, f), withIcons(fs.readFileSync(src, 'utf8')));
    else fs.copyFileSync(src, path.join(OUT, f));
  }
  const hash = crypto.createHash('sha256').update(html).update(JSON.stringify(icons)).digest('hex').slice(0, 8);
  // Dieselbe Kennung in Seite und Service Worker: Er nimmt nur die Seite, die zu ihm gehört
  const version = `tagwerk-${pkg.version}-${hash}`, page = html.replace('content="@BUILD@"', `content="${version}"`);
  if (page === html) throw new Error('Platzhalter @BUILD@ in src/index.html fehlt');
  fs.writeFileSync(path.join(OUT, 'index.html'), page);
  const swPath = path.join(OUT, 'sw.js');
  const sw = fs.readFileSync(swPath, 'utf8');
  if (!/const CACHE = '[^']*';/.test(sw)) throw new Error('CACHE-Zeile in public/sw.js nicht gefunden');
  fs.writeFileSync(swPath, sw.replace(/const CACHE = '[^']*';/, `const CACHE = '${version}';`));
  const unused = Object.values(icons).filter(n => !fs.readFileSync(path.join(OUT, 'manifest.webmanifest'), 'utf8').includes(n) && !html.includes(n));
  if (unused.length) throw new Error("Symbol nirgends verwendet: " + unused.join(', '));
  return { out:OUT, kb:Math.round(Buffer.byteLength(page) / 1024), version, icons };
}
if (require.main === module) {
  try { const r = build(); console.log(`gebaut: ${path.relative(ROOT, r.out)}/index.html (${r.kb} KB), Cache ${r.version}`); }
  catch (e) { console.error('Build fehlgeschlagen:', e.message); process.exit(1); }
}
module.exports = { build, ORDER, bareJs, bareCss };
