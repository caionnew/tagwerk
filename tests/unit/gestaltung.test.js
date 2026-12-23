// Gestaltungssystem (Aufräumen Schritt 2b): feste Stufen für Schrift, Stärke, Radius und Bewegung, kein totes CSS,
// keine festen Abstände in den Vorlagen. Neue Regeln nehmen die Variablen aus :root in src/style.css.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const SRC = path.join(__dirname, '../../src');
const css = fs.readFileSync(path.join(SRC, 'style.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const files = dir => fs.readdirSync(path.join(SRC, dir)).filter(f => f.endsWith('.js')).map(f => fs.readFileSync(path.join(SRC, dir, f), 'utf8'));
const js = files('js').join('\n'), code = js + files('data').join('\n') + fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
const values = prop => [...css.matchAll(new RegExp(`(?:^|[;{\\s])${prop}:\\s*([^;}]+)`, 'g'))].map(m => m[1].trim());

test('Schriftgrößen nur aus den Stufen --fs-1 bis --fs-13 (Ausnahme: Beschriftung der Karten)', () => {
  const bad = values('font-size').filter(v => !/^var\(--fs-([1-9]|1[0-3])\)$/.test(v) && v !== 'inherit' && !/^[\d.]+em$/.test(v) && !['8.5px', '9.5px'].includes(v));
  assert.deepEqual(bad, []);
  const map = [...css.matchAll(/([^{}]+)\{[^}]*font-size:\s*(?:8\.5|9\.5)px/g)].map(m => m[1].trim());
  assert.ok(map.every(s => s.startsWith('.map')), map.join(', '));
});

test('Schriftstärken nur aus --fw-regular, --fw-medium, --fw-semibold, --fw-bold', () => {
  assert.deepEqual(values('font-weight').filter(v => !/^var\(--fw-(regular|medium|semibold|bold)\)$/.test(v)), []);
});

test('Radien nur aus den Stufen: Flächen 18, Bedienelemente 14, darin 10, Markierungen 6 und 4, Pille, Kreis', () => {
  const ok = v => v.split(/\s+/).every(p => /^var\(--r-(l|m|s|xs|mark|pill)\)$/.test(p) || p === '0' || p === '50%' || /^[\d.]+em$/.test(p));
  assert.deepEqual(values('border-radius').filter(v => !ok(v)), []);
  assert.match(css, /--r-l:18px; --r-m:14px;/);
});

// Seit 24.169.0 gleiten die Farben des Himmels (--sk1 bis --sk3) und die Glut (--gi, --gp) langsam: ein Wechsel der Sprache oder die
// Glut, die nach einer Runde wächst, soll man sehen
test('Übergänge: zwei Dauern und eine Kurve (langsam nur Füllstand, Abblenden beim Vorlesen, Himmel und Glut)', () => {
  const bad = values('transition').flatMap(v => v.split(',')).map(s => s.trim()).filter(t => t !== 'none !important' && !/ var\(--dur-[12]\) var\(--ease\)$/.test(t) && !/^(width|filter|opacity) \.5s var\(--ease\)$/.test(t)
    && !/^--(sk[1-3]|gi|gp) 1\.[46]s var\(--ease\)$/.test(t));
  assert.deepEqual(bad, []);
  assert.deepEqual(values('animation').filter(v => /(?<![-\w])ease(-out)?(?![-\w])/.test(v)), [], 'Einblenden mit var(--ease)');
  assert.match(js, /const MOTION = \{ fast:120, base:200, ease:'cubic-bezier\(\.2,\.7,\.3,1\)' \}/);
  assert.match(css, /--dur-1:\.12s; --dur-2:\.2s; --ease:cubic-bezier\(\.2,\.7,\.3,1\)/);
});

// 24.126.0: Etiketten (Thema, Niveau, Zahl der Sätze) sind eine Zeile Text; eine Pille heißt: antippbar (Filter, Schalter)
test('Etiketten sind Text, nicht antippbar: .tag ohne Rahmen und Fläche, kein Knopf mit der Klasse tag', () => {
  const rule = (css.match(/(?:^|\n)\.tag\{([^}]*)\}/) || [])[1] || '';
  assert.ok(rule, '.tag fehlt');
  assert.doesNotMatch(rule, /border|background|padding/);
  assert.doesNotMatch(code, /<button[^>]*class="[^"]*\btag\b/);
  assert.match(css, /\.tchips \.tag \+ \.tag::before\{ content:'·'/);
});

// 24.126.0: Neben vielen Punkten stand am Tagwerk-Ende nur „Wortstellung im Nebens…“; der Name bricht jetzt um
test('Themen am Rundenende: Name bricht um, wird nicht abgeschnitten', () => {
  const rule = (css.match(/\.trow \.rt\{([^}]*)\}/) || [])[1] || '';
  assert.ok(rule, '.trow .rt fehlt');
  assert.doesNotMatch(rule, /ellipsis|nowrap/);
});

test('Kein totes CSS: jede Klasse aus style.css kommt im Code vor (auch zusammengesetzt wie m-${l})', () => {
  const classes = new Set();
  for (const m of css.matchAll(/([^{}]+)\{/g)) { const sel = m[1].trim(); if (sel.startsWith('@')) continue; for (const c of sel.matchAll(/\.([A-Za-z_][\w-]*)/g)) classes.add(c[1]); }
  // Vorsilben, an die eine Vorlage den Rest anhängt: class="m-${l}"
  const prefixes = new Set();
  for (const m of code.matchAll(/class="([^"]*)"/g)) for (const p of m[1].matchAll(/([\w-]+)\$\{/g)) prefixes.add(p[1]);
  const used = c => new RegExp(`(?<![\\w-])${c.replace(/[-]/g, '\\-')}(?![\\w-])`).test(code) || [...prefixes].some(p => c.startsWith(p) && c.length > p.length);
  assert.deepEqual([...classes].filter(c => !used(c)).sort(), []);
});

// Seit 24.170.0: Eine zweite Regel für denselben Selektor überschrieb die erste stillschweigend, und zwei Bauteile teilten
// sich Klassen (.tl für Zeitstrahl und alte Etappenliste, .kpis.k4 für Überblick mit vier und Schreiben mit zwei Spalten,
// .mbar mit zwei Höhen). Je Selektor eine Regel auf oberster Ebene; ausgenommen sind Regeln, die nach Zweck gebündelt stehen:
// Bewegung (.row, .pop, .popov), Himmel (html, .seg.s-done), Berührung (.tile) und die Variablen (:root).
test('Je Selektor eine Regel auf oberster Ebene (außer nach Zweck gebündelten)', () => {
  const seen = new Map(); let depth = 0, buf = '';
  const at = [];
  for (const ch of css) {
    if (ch === '{') { const sel = buf.trim().replace(/\s+/g, ' '); if (sel.startsWith('@')) at.push(depth); else if (!at.length && depth === 0) seen.set(sel, (seen.get(sel) || 0) + 1); depth++; buf = ''; }
    else if (ch === '}') { depth--; if (at.length && at[at.length - 1] === depth) at.pop(); buf = ''; }
    else if (ch === ';' && depth > 0) buf = '';
    else buf += ch;
  }
  const OK = new Set([':root', 'html', '.row', '.pop', '.popov', '.seg.s-done', '.tile']);
  assert.deepEqual([...seen].filter(([sel, n]) => n > 1 && !OK.has(sel)).map(([sel]) => sel), []);
});

test('Keine festen Abstände in den Vorlagen: Abstände über Klassen (m0, mt-8, legend below …)', () => {
  assert.deepEqual(js.match(/style="margin[^"]*"/g) || [], []);
});

// 26.12.11: Farbe sagt nur, wie es ausging. Im Text zeigt die Form, was anders ist (gestrichen, kräftig). Vorher standen Rot, Grün und
// Gelb für dieselbe Stelle nebeneinander: Urteil, Karte, dein Wort, das richtige
test('Ergebnisfarben stehen nicht in Sätzen: gestrichen und kräftig statt rot und grün', () => {
  const bad = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(m => /var\(--(ok|bad|warn)(-soft|-dim)?\)/.test(m[2])).map(m => m[1].trim())
    .filter(x => /\.(w-(ok|near|miss|fix|extra)|gapdone|gapfix|tile\.|dw|dn|dsent|dp|hb|rk-(s|2|miss)|errx|okx|genus-fill|pc-(ok|miss)|ltlist|rep|cmp|sol|ms-tag)\b/.test(x));
  assert.deepEqual(bad, []);
});
