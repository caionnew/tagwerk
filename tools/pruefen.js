#!/usr/bin/env node
// Prüfung vor dem Liefern (seit 26.12.35): bauen, Einheitstests einmal, dann nur die Browser-Tests, die zu den geänderten Dateien
// gehören, mit den Schriften der CI. Alles andere prüft GitHub nach dem Einspielen in Chromium und Firefox; das hält die
// Veröffentlichung nicht auf. Vorher liefen vor jeder Lieferung 17 bis 20 Minuten (docs/BEFUNDE.md, „Was die Tests kosten“).
// Aufruf: node tools/pruefen.js [--alles] [--liste]   --alles: alle Browser-Tests (Umbau an Build, render() oder Testhilfen)
const fs = require('fs'), path = require('path'), { spawnSync, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
// Quelldatei → Browser-Tests. Ein neues Modul braucht hier eine Zeile (tests/unit/anleitung.test.js prüft es); leer: Einheitstests genügen
const SPECS = {
  'style.css':'blatt beruehrung', 'index.html':'offline platform', 'datum.js':'datum', 'forms.js':'spot swap zahlen', 'paare.js':'hoeren', 'part_tell.js':'erzaehlen', 'erzaehlen.js':'erzaehlen', 'alltag.js':'tal', 'stufen.js':'read erzaehlen', 'generators.js':'swap fixes', 'verbformen.js':'verben',
  'part_also.js':'fassungen', 'part_again.js':'rueckmeldung exercise', 'part_bild.js':'moment', 'part_check.js':'rueckmeldung exercise fixes', 'part_dict.js':'dictation ton', 'part_hoer.js':'dictation tal erzaehlen read progress zuhoeren', 'part_diff.js':'rueckmeldung', 'part_events.js':'wischen back popup',
  'part_fsrs.js':'', 'part_head.js':'backup exercise', 'part_icons.js':'', 'part_keys.js':'rueckmeldung caret', 'part_long.js':'way etappe', 'part_model.js':'progress', 'part_moment.js':'moment culture',
  'part_online.js':'offline read', 'part_pause.js':'exercise spot', 'part_post.js':'postkarten', 'part_progress.js':'progress minutes behalten monate', 'part_radio.js':'radio', 'part_read.js':'read reihen', 'part_ref.js':'culture lookup',
  'part_reset.js':'backup', 'part_anhieb.js':'progress monate', 'part_rueck.js':'monate etappe progress', 'part_run.js':'rueckmeldung exercise runbar kopf', 'part_rundone.js':'summary etappe', 'part_series.js':'reihen', 'part_shadow.js':'shadow', 'part_sky.js':'himmel moment',
  'part_speech.js':'ton hoeren', 'part_start.js':'daylang tagwerklang', 'part_stats.js':'progress', 'part_text.js':'exercise', 'part_ton.js':'aufnahme read', 'part_tal.js':'tal dictation', 'part_dialog.js':'dialog', 'dialoge.js':'dialog', 'part_verb.js':'verben', 'part_verlauf.js':'verlauf', 'part_views.js':'offline popup wischen back storage niveau', 'part_write.js':'writing',
  'bilder.js':'moment', 'bildvorlagen.js':'moment', 'content.js':'', 'fundstueck.js':'way', 'geo.js':'culture', 'gloss.js':'', 'hier.js':'', 'kultur.js':'culture', 'nachtrag.js':'', 'post.js':'postkarten', 'reihen.js':'reihen', 'terms.js':'', 'texte.js':'read'
};
// Texte der Oberfläche, die ein Browser-Test erwartet und die es im Quelltext nicht mehr gibt: Zeichenketten und feste Stücke aus
// regulären Ausdrücken und Vorlagen, die in der Fassung vorher standen und jetzt nirgends mehr. Der Test läuft dann mit, auch wenn SPECS
// ihn der Datei nicht zuordnet (so blieb „Ein ausgezeichneter Artikel“ in offline.spec.js bis zur CI unbemerkt).
const PIECE = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`|\/((?:[^/\\\n]|\\.)+)\//g;
function goneTexts(spec, before, now){
  const parts = [...spec.replace(/^\s*\/\/.*$/gm, '').matchAll(PIECE)].flatMap(m => m[1] ?? m[2] ?? (m[3] != null ? m[3].split(/\$\{[^}]*\}/) : m[4].split(/[\\()|[\]^$*+?.{}]+/)));
  return [...new Set(parts.flatMap(p => p.split('\n')).map(p => p.trim()))].filter(p => p.length > 3 && /\p{L}{3}/u.test(p) && before.includes(p) && !now.includes(p));
}
const git = (...a) => execFileSync('git', a, { cwd:ROOT, encoding:'utf8', maxBuffer:1 << 28 });
function main(){
  const all = process.argv.includes('--alles'), t0 = Date.now(), sec = t => `${Math.round((Date.now() - t) / 1000)} s`;
  const files = [...new Set((git('diff', '--name-only', 'origin/main') + git('ls-files', '--others', '--exclude-standard')).split('\n').filter(Boolean))];
  const src = files.filter(f => f.startsWith('src/')).map(f => path.basename(f)), own = files.filter(f => /^tests\/e2e\/.*\.spec\.js$/.test(f) && fs.existsSync(path.join(ROOT, f))).map(f => path.basename(f, '.spec.js'));
  const e2e = path.join(ROOT, 'tests', 'e2e'), changed = files.filter(f => f.startsWith('src/'));
  const old = changed.map(f => { return git('ls-tree', 'origin/main', f).trim() ? git('show', `origin/main:${f}`) : ''; }).join('\n');
  const now = changed.length ? git('ls-files', '-co', '--exclude-standard', 'src').split('\n').filter(f => f && fs.existsSync(path.join(ROOT, f))).map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n') : '';
  const gone = fs.readdirSync(e2e).filter(f => f.endsWith('.spec.js')).map(f => [f.replace('.spec.js', ''), goneTexts(fs.readFileSync(path.join(e2e, f), 'utf8'), old, now)]).filter(x => x[1].length);
  // Geänderte Testhilfe: alle Browser-Tests, die sie laden (28.12.: Die feste Uhr der Einheitstests galt unbemerkt auch für sie)
  const helped = files.filter(f => /^tests\/(helpers|e2e)\/(?!.*\.spec\.)/.test(f)).flatMap(f => fs.readdirSync(e2e).filter(s => s.endsWith('.spec.js') && fs.readFileSync(path.join(e2e, s), 'utf8').includes(`/${path.basename(f, '.js')}`)).map(s => s.replace('.spec.js', '')));
  const specs = [...new Set([...helped, ...gone.map(x => x[0]), ...(src.length ? ['smoke', 'layout'] : []), ...own, ...src.flatMap(f => (SPECS[f] || '').split(' ').filter(Boolean))])].sort();
  console.log(`Geändert: ${src.join(', ') || 'keine Quelldatei'}\nBrowser-Tests: ${all ? 'alle' : specs.join(', ') || 'keine'}`);
  if (gone.length) console.log(`Erwartet Text, den es nicht mehr gibt:\n${gone.map(([f, t]) => `  ${f}: ${t.map(x => `„${x}“`).join(', ')}`).join('\n')}`);
  if (process.argv.includes('--liste')) return 0;
  // tests: Ausgabe nur, wenn etwas scheitert
  const step = (name, cmd, args, env) => {
    const t = Date.now(), r = spawnSync(cmd, args, { cwd:ROOT, encoding:'utf8', maxBuffer:1 << 28, env:Object.assign({}, process.env, env) }), out = `${r.stdout || ''}${r.stderr || ''}`, ok = r.status === 0;
    console.log(`${ok ? 'gut     ' : 'FEHLER  '} ${name}, ${sec(t)}`); if (!ok) console.log(out.split('\n').filter(l => !/^\s*(ok \d|# (Sub|todo|skipped|cancelled|suites))/.test(l)).slice(-60).join('\n'));
    return ok;
  };
  const cr = '/opt/pw-browsers', dir = !process.env.CHROMIUM_PATH && fs.existsSync(cr) ? fs.readdirSync(cr).find(d => /^chromium-\d+$/.test(d)) : '';
  const env = Object.assign({ FONTCONFIG_FILE:path.join(ROOT, 'tools', 'ci-schriften.conf') }, dir ? { CHROMIUM_PATH:`${cr}/${dir}/chrome-linux64/chrome` } : {});
  let ok = step('Build', process.execPath, ['tools/build.js']) && step('Einheitstests mit ESLint und Typprüfung', process.execPath, ['tools/unit.js', '--test-reporter=tap']);
  if (all || specs.length) ok = step('Browser-Tests', 'npx', ['playwright', 'test', '--project=chromium', ...(all ? [] : specs.map(s => `tests/e2e/${s}.spec.js`))], env) && ok;
  // Geänderte Browser-Tests auch am nächsten Monatsersten und mitten im Monat (TAG, tests/e2e/helpers.js): Am 1.1.2027 war einer nur grün,
  // weil die Monatsbilanz dastand, und am 2. rot
  const d = new Date(), days = own.length ? [[d.getMonth() + 1, 1], [d.getMonth() + 1, 10]].map(([m, k]) => new Date(Date.UTC(d.getFullYear(), m, k)).toISOString().slice(0, 10)) : [];
  for (const day of days) ok = step(`Geänderte Browser-Tests am ${day}`, 'npx', ['playwright', 'test', '--project=chromium', ...own.map(s => `tests/e2e/${s}.spec.js`)], { ...env, TAG:day }) && ok;
  console.log(`${ok ? 'Alles gut' : 'Nicht liefern'}, zusammen ${sec(t0)}.`);
  return ok ? 0 : 1;
}
module.exports = { SPECS, goneTexts };
if (require.main === module) process.exit(main());
