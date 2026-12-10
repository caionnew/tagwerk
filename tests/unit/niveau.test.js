// Niveau je Sprache und Vorschlag zum Niveau (seit 24.135.0). Ein Wechsel lässt jedes Thema auf seiner Sprosse; der Vorschlag
// kommt, wenn die Leiter im Mittel ihrer Themen an 14 Übungstagen deutlich unter oder über der Start-Sprosse steht.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const T = run('today()');
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const reset = (extra = '') => run(`(() => { DB = freshDB(); ${extra}; S.lang = 'es'; S.run = null; return true; })()`);
// Themen einer Sprache mit Sätzen der Satzbank
const topics = lang => run(`TRAPS['${lang}'].map(t => t.id).filter(id => BANK['${lang}'].some(i => i.trap === id && !i.own && !i.tat))`);
const allAt = (lang, o) => `DB.stair = DB.stair || {}; DB.stair.${lang} = Object.fromEntries(${JSON.stringify(topics(lang))}.map(id => [id, { o:${o}, k:0 }]))`;

test('Niveau je Sprache: eigene Einstellung vor der gemeinsamen, ohne beides „Mittel“', () => {
  reset();
  assert.equal(run(`niveau('sv')`), 'mittel');
  reset(`DB.settings.niveau = 'fort'`);
  assert.equal(run(`niveau('sv')`), 'fort'); assert.equal(run(`niveau('es')`), 'fort'); assert.equal(run('niveau()'), 'fort');
  run(`DB.settings.nivL = { es:'grund' }`);
  assert.equal(run(`niveau('es')`), 'grund'); assert.equal(run(`niveau('sv')`), 'fort'); assert.equal(run('niveau()'), 'grund', 'ohne Angabe die gezeigte Sprache');
  run(`DB.settings.nivL = { es:'quatsch' }`); assert.equal(run(`niveau('es')`), 'fort');
  // Start-Sprosse und Zielsprache der Aufgabe folgen der Sprache, nicht der gezeigten
  run(`DB.settings.nivL = { sv:'fort', es:'grund' }; S.lang = 'sv'`);
  assert.equal(run(`rungStart('es')`), 0); assert.equal(run(`rungStart('sv')`), 2);
  assert.equal(run(`tlTask(null, 'es')`), false); assert.equal(run(`tlTask(null, 'sv')`), true);
  assert.equal(run(`stairFor('es').cambio.lvl`), 1);
});

test('Wechsel: Themen mit Eintrag bleiben auf ihrer Sprosse, Themen ohne beginnen neu; die andere Sprache behält ihr Niveau', () => {
  reset(`DB.settings.niveau = 'fort'; DB.stair = { es:{ cambio:{ o:-1, k:2 }, reflexivo:{ o:1, k:0 } } }`);
  const before = run(`stairFor('es')`);
  assert.equal(before.cambio.r, 1); assert.equal(before.reflexivo.r, 3); assert.equal(before.pasado.r, 2);
  assert.equal(run(`setNiveau('es', 'mittel')`), true);
  assert.deepEqual(run('DB.settings.nivL'), { sv:'fort', es:'mittel' });
  assert.equal(run('DB.settings.niveau'), 'fort', 'gemeinsamer Wert bleibt für ältere Versionen');
  const after = run(`stairFor('es')`);
  assert.equal(after.cambio.r, 1); assert.equal(after.reflexivo.r, 3);
  assert.deepEqual(run('DB.stair.es.cambio'), { o:0, k:2 }, 'Treffer in Folge bleiben');
  assert.equal(after.pasado.r, 1, 'ohne Eintrag: Start von „Mittel“');
  // Zurück: wieder dieselben Sprossen; gleiches Niveau oder Unsinn ändert nichts
  run(`setNiveau('es', 'fort')`);
  assert.deepEqual(run(`stairFor('es')`), before);
  assert.equal(run(`setNiveau('es', 'fort')`), false); assert.equal(run(`setNiveau('es', 'xx')`), false);
  // Ganz unten bleibt unten: A2 bei „Fortgeschritten“ ist A2 bei „Grundlagen“
  reset(`DB.settings.niveau = 'fort'; DB.stair = { es:{ cambio:{ o:-2, k:0 } } }`);
  run(`setNiveau('es', 'grund')`); assert.deepEqual(run('DB.stair.es.cambio'), { o:0, k:0 });
});

test('Vorschlag: Mittel der Leiter gegen die Grenzen je Niveau', () => {
  const n = topics('es').length;
  reset(`DB.settings.niveau = 'fort'; ${allAt('es', -1)}`);
  assert.deepEqual(run(`nivStand('es')`), { mean:-1, n, below:n, above:0, lvl:3 });
  assert.equal(run(`nivDir('es')`), -1);
  reset(`DB.settings.niveau = 'fort'; ${allAt('es', 0)}`); assert.equal(run(`nivDir('es')`), 0, 'oben gibt es bei „Fortgeschritten“ nichts');
  run(`DB.stair.es.cambio.o = 1`); assert.equal(run(`nivDir('es')`), 0);
  // Mittel: senken ab −0,5, heben ab +0,75 (unten stößt die Leiter nach einer Sprosse an)
  reset(`DB.settings.niveau = 'mittel'; ${allAt('es', -1)}`); assert.equal(run(`nivDir('es')`), -1);
  reset(`DB.settings.niveau = 'mittel'; ${allAt('es', 1)}`); assert.equal(run(`nivDir('es')`), 1);
  reset(`DB.settings.niveau = 'mittel'; ${allAt('es', 0)}`); assert.equal(run(`nivDir('es')`), 0);
  // Grundlagen: heben ab +1, senken gibt es nicht
  reset(`DB.settings.niveau = 'grund'; ${allAt('es', 1)}`); assert.equal(run(`nivDir('es')`), 1);
  reset(`DB.settings.niveau = 'grund'`); assert.equal(run(`nivDir('es')`), 0);
});

test('Erst nach 14 Übungstagen in dieselbe Richtung; ein Tag dagegen fängt von vorn an', () => {
  reset(`DB.settings.niveau = 'fort'; ${allAt('es', -1)}`);
  run(`noteNiv('es')`);
  assert.deepEqual(run('DB.nivS.es'), { d:-1, n:1, last:T });
  run(`noteNiv('es')`); assert.equal(run('DB.nivS.es.n'), 1, 'derselbe Tag zählt einmal');
  run(`DB.nivS.es = { d:-1, n:12, last:addDays(today(), -1) }; noteNiv('es')`);
  assert.equal(run('DB.nivS.es.n'), 13); assert.equal(run(`nivHint('es')`), null);
  run(`DB.nivS.es.last = addDays(today(), -1); noteNiv('es')`);
  assert.deepEqual(run(`nivHint('es')`), { to:'mittel', d:-1, s:run(`nivStand('es')`) });
  // Steht die Leiter inzwischen anders, kein Vorschlag, und die Zählung beginnt neu
  run(`${allAt('es', 0)}`); assert.equal(run(`nivHint('es')`), null);
  run(`noteNiv('es')`); assert.deepEqual(run('DB.nivS.es'), { d:0, n:0, last:T });
});

test('Vorschlag auf „Heute“: was die Leiter zeigt, was der Wechsel ändert; „Nein“ für vier Wochen', () => {
  const n = topics('es').length;
  reset(`DB.settings.niveau = 'fort'; ${allAt('es', -1)}; DB.stair.es.cambio.o = 0; DB.stair.es.reflexivo.o = -2; DB.nivS = { es:{ d:-1, n:14, last:today() } }`);
  const h = run('nivHintHtml("es")');
  assert.match(text(h), new RegExp(`Spanisch: In ${n - 1} von ${n} Themen kommen neue Sätze inzwischen auf B1 oder A2\\. Mit „Mittel“ stehen die Aufgaben auf Deutsch, und neue Themen beginnen auf B1\\. Jedes Thema bleibt auf seiner Stufe\\.`));
  assert.match(h, /data-a="nivset" data-l="es" data-v="mittel">Auf „Mittel“ wechseln<\/button><button type="button" class="link dim" data-a="nivno" data-l="es">Nein<\/button>/);
  assert.match(run('viewHome()'), /class="notice ok col nivhint"/);
  assert.equal(run('nivHintHtml("sv")'), '');
  // „Nein“: vier Wochen Ruhe (DB.nivS.es.no)
  run(`DB.nivS.es = { d:-1, n:20, last:today(), no:addDays(today(), -27) }`); assert.equal(run('nivHintHtml("es")'), '');
  run(`DB.nivS.es.no = addDays(today(), -28)`); assert.notEqual(run('nivHintHtml("es")'), '');
  // Hoch von „Mittel“: auf B2
  reset(`DB.settings.niveau = 'mittel'; ${allAt('es', 1)}; DB.nivS = { es:{ d:1, n:14, last:today() } }`);
  assert.match(text(run('nivHintHtml("es")')), new RegExp(`In ${n} von ${n} Themen kommen neue Sätze inzwischen auf B2\\. Mit „Fortgeschritten“ stehen auch die Aufgaben in der Sprache selbst`));
  // Von „Grundlagen“: auf B1 oder B2
  reset(`DB.settings.niveau = 'grund'; ${allAt('es', 1)}; DB.nivS = { es:{ d:1, n:14, last:today() } }`);
  assert.match(text(run('nivHintHtml("es")')), /kommen neue Sätze inzwischen auf B1 oder B2\. Mit „Mittel“ beginnen neue Themen auf B1/);
  // Angenommen: Niveau gewechselt, Zählung von vorn, „Nein“-Datum bleibt
  run(`DB.nivS.es.no = '2026-01-01'; setNiveau('es', 'mittel')`);
  assert.deepEqual(run('DB.nivS.es'), { d:0, n:0, no:'2026-01-01' });
  assert.equal(run('nivHintHtml("es")'), '');
});

test('Einstellungen: je Sprache eine Wahl, darunter, was das Niveau bestimmt', () => {
  reset(`DB.settings.niveau = 'fort'; DB.settings.nivL = { es:'mittel' }; S.view = 'settings'`);
  const h = run('viewSettings()');
  assert.match(h, /<p class="setl-l">Schwedisch<\/p><div class="seg3" role="radiogroup" aria-label="Niveau Schwedisch">/);
  assert.match(h, /aria-checked="true" data-a="niveau" data-l="sv" data-v="fort">Fortgeschritten</);
  assert.match(h, /aria-checked="true" data-a="niveau" data-l="es" data-v="mittel">Mittel</);
  assert.equal((h.match(/aria-checked="true" data-a="niveau"/g) || []).length, 2);
  assert.match(text(h), /Neue Themen beginnen bei „Grundlagen“ auf A2, bei „Mittel“ auf B1, bei „Fortgeschritten“ auf B2; dort stehen auch die Aufgaben in der Sprache selbst\. Je Thema werden neue Sätze danach leichter oder schwerer/);
});
