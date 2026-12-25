#!/usr/bin/env node
// Prüfung vor dem Liefern (seit 26.12.35): bauen, Einheitstests einmal, dann nur die Browser-Tests, die zu den geänderten Dateien
// gehören, mit den Schriften der CI. Alles andere prüft GitHub nach dem Einspielen in Chromium und Firefox; das hält die
// Veröffentlichung nicht auf. Vorher liefen vor jeder Lieferung 17 bis 20 Minuten (docs/BEFUNDE.md, „Was die Tests kosten“).
// Aufruf: node tools/pruefen.js [--alles] [--liste]   --alles: alle Browser-Tests (Umbau an Build, render() oder Testhilfen)
const fs = require('fs'), path = require('path'), { spawnSync, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
// Quelldatei → Browser-Tests. Ein neues Modul braucht hier eine Zeile (tests/unit/anleitung.test.js prüft es); leer: Einheitstests genügen
const SPECS = {
  'style.css':'blatt beruehrung', 'index.html':'offline platform', 'datum.js':'datum', 'forms.js':'spot swap zahlen', 'generators.js':'swap', 'verbformen.js':'verben',
  'part_also.js':'fassungen', 'part_bild.js':'moment', 'part_check.js':'rueckmeldung exercise', 'part_dict.js':'dictation ton', 'part_diff.js':'rueckmeldung', 'part_events.js':'wischen back popup',
  'part_fsrs.js':'', 'part_head.js':'backup exercise', 'part_icons.js':'', 'part_keys.js':'rueckmeldung caret', 'part_long.js':'way etappe', 'part_model.js':'progress', 'part_moment.js':'moment culture',
  'part_online.js':'offline read', 'part_post.js':'postkarten', 'part_progress.js':'progress minutes behalten monate', 'part_radio.js':'radio', 'part_read.js':'read reihen', 'part_ref.js':'culture lookup',
  'part_reset.js':'backup', 'part_run.js':'rueckmeldung exercise runbar kopf', 'part_rundone.js':'summary etappe', 'part_series.js':'reihen', 'part_shadow.js':'shadow', 'part_sky.js':'himmel moment',
  'part_speech.js':'ton hoeren', 'part_start.js':'daylang tagwerklang', 'part_stats.js':'progress', 'part_text.js':'exercise', 'part_verb.js':'verben', 'part_verlauf.js':'verlauf', 'part_views.js':'popup wischen back storage niveau', 'part_write.js':'writing',
  'bilder.js':'moment', 'content.js':'', 'fundstueck.js':'way', 'geo.js':'culture', 'gloss.js':'', 'hier.js':'', 'kultur.js':'culture', 'nachtrag.js':'', 'post.js':'postkarten', 'reihen.js':'reihen', 'terms.js':'', 'texte.js':'read'
};
const git = (...a) => execFileSync('git', a, { cwd:ROOT, encoding:'utf8' });
function main(){
  const all = process.argv.includes('--alles'), t0 = Date.now(), sec = t => `${Math.round((Date.now() - t) / 1000)} s`;
  const files = [...new Set((git('diff', '--name-only', 'origin/main') + git('ls-files', '--others', '--exclude-standard')).split('\n').filter(Boolean))];
  const src = files.filter(f => f.startsWith('src/')).map(f => path.basename(f)), own = files.filter(f => /^tests\/e2e\/.*\.spec\.js$/.test(f) && fs.existsSync(path.join(ROOT, f))).map(f => path.basename(f, '.spec.js'));
  const specs = [...new Set([...(src.length ? ['smoke', 'layout'] : []), ...own, ...src.flatMap(f => (SPECS[f] || '').split(' ').filter(Boolean))])].sort();
  // Nur geänderte Einheitstests, in denen neue Zeilen mit dem heutigen Tag rechnen: einmal in 40 Tagen, kurz nach Mitternacht (in UTC noch der Tag davor)
  const dated = files.filter(f => /^tests\/unit\/.*\.test\.js$/.test(f) && fs.existsSync(path.join(ROOT, f))).filter(f => /^\+.*(today\(|addDays|new Date|\b20\d\d-\d\d-\d\d)/m.test(git('diff', 'origin/main', '--', f)) || !git('ls-files', f).trim());
  console.log(`Geändert: ${src.join(', ') || 'keine Quelldatei'}\nBrowser-Tests: ${all ? 'alle' : specs.join(', ') || 'keine'}\nIn 40 Tagen: ${dated.map(f => path.basename(f, '.test.js')).join(', ') || 'nicht nötig'}`);
  if (process.argv.includes('--liste')) return 0;
  // tests: Ausgabe nur, wenn etwas scheitert
  const step = (name, cmd, args, env) => {
    const t = Date.now(), r = spawnSync(cmd, args, { cwd:ROOT, encoding:'utf8', maxBuffer:1 << 28, env:Object.assign({}, process.env, env) }), out = `${r.stdout || ''}${r.stderr || ''}`, ok = r.status === 0;
    console.log(`${ok ? 'gut     ' : 'FEHLER  '} ${name}, ${sec(t)}`); if (!ok) console.log(out.split('\n').filter(l => !/^\s*(ok \d|# (Sub|todo|skipped|cancelled|suites))/.test(l)).slice(-60).join('\n'));
    return ok;
  };
  const cr = '/opt/pw-browsers', dir = !process.env.CHROMIUM_PATH && fs.existsSync(cr) ? fs.readdirSync(cr).find(d => /^chromium-\d+$/.test(d)) : '';
  const env = Object.assign({ FONTCONFIG_FILE:path.join(ROOT, 'tools', 'ci-schriften.conf') }, dir ? { CHROMIUM_PATH:`${cr}/${dir}/chrome-linux64/chrome` } : {});
  let ok = step('Build', process.execPath, ['tools/build.js']) && step('Einheitstests mit ESLint und Typprüfung', process.execPath, ['tools/unit.js', '--test-reporter=tap'], { TZ:'Europe/Berlin' });
  if (all || specs.length) ok = step('Browser-Tests', 'npx', ['playwright', 'test', '--project=chromium', ...(all ? [] : specs.map(s => `tests/e2e/${s}.spec.js`))], env) && ok;
  const d = new Date(Date.now() + 40 * 864e5);
  if (dated.length) ok = step('Einheitstests in 40 Tagen', process.execPath, ['tools/kalender.js', ...dated, `--am=${d.toISOString().slice(0, 10)}`]) && ok;
  console.log(`${ok ? 'Alles gut' : 'Nicht liefern'}, zusammen ${sec(t0)}.`);
  return ok ? 0 : 1;
}
module.exports = { SPECS };
if (require.main === module) process.exit(main());
