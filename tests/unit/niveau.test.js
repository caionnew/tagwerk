// Seit 24.173.0 misst die App die Stufe neuer Sätze selbst (Leiter je Thema, leiter.test.js). Die frühere Einstellung „Niveau“ sagt
// nur noch, wie viel der Aufgabe in der Zielsprache steht (tlPref, Felder settings.niveau und settings.nivL wie bisher). Alte Stände
// schreiben beim Laden die Basis ihrer Leitern fest (DB.stairBase), damit nichts springt; der Vorschlag zum Niveau ist entfallen.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const T = run('today()');
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const reset = (extra = '') => run(`(() => { DB = freshDB(); ${extra}; S.lang = 'es'; S.run = null; return true; })()`);
const adopt = d => run(`(() => { adoptDB(${JSON.stringify(d)}); return true; })()`);
const old = extra => Object.assign({ v:3, settings:{ size:'normal', lang:'sv', niveau:'fort' }, st:{}, log:{}, done:{}, gen:{} }, extra);

test('Zielsprache je Sprache: eigene Einstellung vor der gemeinsamen, ohne beides „Mehr“', () => {
  reset();
  assert.equal(run(`tlPref('sv')`), 'mittel');
  reset(`DB.settings.niveau = 'fort'`);
  assert.equal(run(`tlPref('sv')`), 'fort'); assert.equal(run(`tlPref('es')`), 'fort'); assert.equal(run('tlPref()'), 'fort');
  run(`DB.settings.nivL = { es:'grund' }`);
  assert.equal(run(`tlPref('es')`), 'grund'); assert.equal(run(`tlPref('sv')`), 'fort'); assert.equal(run('tlPref()'), 'grund', 'ohne Angabe die gezeigte Sprache');
  run(`DB.settings.nivL = { es:'quatsch' }`); assert.equal(run(`tlPref('es')`), 'fort');
  // Die Aufgabe in der Zielsprache folgt der Sprache der Aufgabe, nicht der gezeigten
  run(`DB.settings.nivL = { sv:'fort', es:'grund' }; S.lang = 'sv'`);
  assert.equal(run(`tlTask(null, 'es')`), false); assert.equal(run(`tlTask(null, 'sv')`), true);
});

test('Alte Stände: Basis der Leiter aus dem alten Niveau festgeschrieben, Leitern bleiben, Vorschlag entfällt', () => {
  adopt(old({ stair:{ es:{ cambio:{ o:-1, k:2 } } }, nivS:{ es:{ d:-1, n:9, last:T } } }));
  assert.deepEqual(run('DB.stairBase'), { sv:2, es:2 });
  assert.equal(run('DB.nivS'), undefined);
  assert.equal(run(`stairFor('es').cambio.r`), 1, 'wie bis 24.172: B2 minus eine Sprosse');
  // Je Sprache eingestellt: je Sprache die Basis
  adopt(old({ settings:{ size:'normal', lang:'sv', niveau:'fort', nivL:{ sv:'grund', es:'fort' } } }));
  assert.deepEqual(run('DB.stairBase'), { sv:0, es:2 });
  // Später die Zielsprache wechseln verschiebt nichts mehr
  run(`setTlPref('es', 'grund')`); assert.deepEqual(run('DB.stairBase'), { sv:0, es:2 });
  // Ein Stand mit Basis behält sie, ohne Einstellung „Mittel“; ein neuer Stand beginnt auf B1
  adopt(old({ stairBase:{ sv:1, es:0 } })); assert.deepEqual(run('DB.stairBase'), { sv:1, es:0 });
  adopt({ v:3, settings:{}, st:{} }); assert.deepEqual(run('DB.stairBase'), { sv:1, es:1 });
  assert.deepEqual(run('freshDB().stairBase'), { sv:1, es:1 });
  // Unsinn in der Basis: wie ohne
  reset(`DB.stairBase = { sv:'x', es:7 }; DB.settings.niveau = 'grund'`);
  assert.equal(run(`stairBase('sv')`), 0); assert.equal(run(`stairBase('es')`), 0);
});

test('Einstellungen: je Sprache „Wenig“, „Mehr“, „Alles“, darunter nur, was die Wahl bewirkt, und ein Satz zur Schwierigkeit', () => {
  reset(`DB.settings.nivL = { sv:'fort', es:'mittel' }; S.view = 'settings'`);
  const h = run('viewSettings()'), t = text(h);
  // Verschiedene Wahl: je Sprache eine Zeile unter ihrer Wahl
  assert.match(t, /Zielsprache in den Aufgaben Schwedisch Wenig Mehr Alles Auch die Aufgaben in der Sprache, Deutsch auf Tipp\. Spanisch Wenig Mehr Alles Sätze, Texte, Serie und Zuruf in der Sprache, die Aufgaben auf Deutsch\. Nach dem Prüfen/);
  assert.match(h, /data-a="niveau" data-l="sv" data-v="fort"[^>]*>Alles/);
  assert.match(h, /aria-checked="true" data-a="niveau" data-l="es" data-v="mittel"/);
  assert.match(t, /Automatisch von Tatoeba holen Wie schwer neue Sätze sind, passt die App je Thema an\./);
  assert.doesNotMatch(t, /Niveau|Fortgeschritten|Grundlagen|Kontakt|freien Übersetzung/);
  // Gleiche Wahl: eine Zeile
  run(`DB.settings.nivL = { sv:'grund', es:'grund' }`);
  assert.match(text(run('viewSettings()')), /Spanisch Wenig Mehr Alles Sätze und Texte in der Sprache, alles andere auf Deutsch\. Nach dem Prüfen/);
  assert.equal((run('viewSettings()').match(/alles andere auf Deutsch/g) || []).length, 1);
  // Kein Vorschlag mehr auf „Heute“, auch mit altem Vorschlag im Stand
  reset(`DB.nivS = { es:{ d:-1, n:20, last:today() } }; S.view = 'home'`);
  assert.doesNotMatch(run('viewHome()'), /nivhint|nivset|nivno/);
});
