// Aufnahmen: Satzgrenzen (tools/tonschnitt.js), Ablauf mit nachgestellter Schnittstelle (tools/vertonen.js), Regie
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), os = require('os'), path = require('path');
const { readWav, writeWav, cut, level, pauses, weight } = require('../../tools/tonschnitt.js');
const { script, compare, main, jobs, bundles, ask } = require('../../tools/vertonen.js');
const { REGIE, NACHERZAEHLEN, REIHEN, ALLTAG, DIALOGE, POSTKARTEN, PROBE } = require('../../tools/regie.js');
const { loadApp } = require('../helpers/load.js');
// 1000 Werte je Sekunde statt 8000 (seit 27.1.14): Gemessen wird je 10 ms, und aus 48 s Rechenzeit werden 10
const app = loadApp(), RATE = 1000;
// „Sprache“: Ton mit schwankender Lautstärke, so lang, wie der Text erwarten lässt; Kommas werden kurze Pausen
function speak(sentences, { gap = 0.45, comma = 0.18, per = 0.065 } = {}){
  const out = [], starts = []; let t = 0;
  const add = (secs, loud) => { const n = Math.round(secs * RATE); for (let i = 0; i < n; i++) out.push(loud ? 0.3 * Math.sin(i * 0.4) * (0.75 + 0.25 * Math.sin(i * 0.01)) : 0); t += n / RATE; };
  add(0.3);
  sentences.forEach((s, i) => { starts.push(t); s.split(/(?<=,)\s/).forEach((c, k) => { if (k) add(comma); add(weight(c) * per * (i % 2 ? 1.12 : 0.9), true); }); add(gap + (gap < 0.1 ? 0 : (i % 3) * 0.12)); });
  return { wav:{ rate:RATE, x:Float32Array.from(out) }, starts };
}
test('Satzgrenzen: in allen Lesetexten gefunden, auch wenn Kommas Pausen machen; Einstieg kurz vor dem ersten Laut', () => {
  const split = app.get('textSentences');
  for (const lang of ['sv', 'es']) for (const t of app.get('TEXTS')[lang].slice(0, 8)) {
    const s = split(t.body).flat(), { wav, starts } = speak(s), c = cut(wav, s);
    assert.equal(c.t.length, s.length + 1, t.id); assert.ok(c.z < 2.2, `${t.id}: ${c.z}`);
    starts.forEach((v, i) => assert.ok(c.t[i] <= v + 0.02 && c.t[i] > v - 0.3, `${t.id} Satz ${i}: ${c.t[i]} statt ${v}`));
  }
});
test('Satzgrenzen: zu wenige Pausen gibt null statt geratener Zeiten; ein einziger Satz geht', () => {
  const { wav } = speak(['Hej, hej.']); assert.equal(cut(wav, ['En.', 'Två.', 'Tre.', 'Fyra.']), null);
  assert.equal(cut(wav, ['Hej, hej.']).t.length, 2);
});
test('WAV lesen und schreiben, Lautstärke angeglichen, Länge aus dem Datenstrom (0xFFFFFFFF) geht', () => {
  const { wav } = speak(['Det var en gång, sa hon.']), b = writeWav(wav); b.writeUInt32LE(0xFFFFFFFF, 40);
  const r = readWav(b); assert.equal(r.rate, RATE); assert.ok(Math.abs(r.x.length - wav.x.length) < 2);
  const quiet = level({ rate:RATE, x:wav.x.map(v => v * 0.05) }), loud = level({ rate:RATE, x:wav.x.map(v => v * 2.5) }), rms = w => Math.sqrt(w.x.reduce((a, v) => a + v * v, 0) / w.x.length);
  assert.ok(Math.abs(rms(quiet) - rms(loud)) < 0.005); assert.equal(pauses(wav).list.length, 1);
});
test('Regie: jeder Lesetext hat Stimme und Ton, nichts Überzähliges, Zeichen nur vor vorhandenen Sätzen; die Probe gibt es', () => {
  const every = jobs(app), all = every.filter(j => j.kind === 'texte'); assert.deepEqual(all.map(j => j.key).sort(), Object.keys(REGIE).sort());
  assert.equal(new Set(every.map(j => j.key)).size, every.length);
  for (const [v, s] of [...Object.values(REIHEN), ...Object.values(NACHERZAEHLEN).flat()]) { assert.match(v, /^[A-Za-z][\w-]+$/); assert.ok(s.length > 5 && s.length < 80); }
  for (const j of all) {
    const [voice, style, marks] = REGIE[j.key]; assert.match(voice, /^[A-Za-z][\w-]+$/); assert.ok(style.length > 5 && style.length < 80, j.key);
    for (const [i, m] of Object.entries(marks || {})) { assert.ok(j.sentences[i], j.key); assert.match(m, /^<(short pause|long pause|chuckle|sigh|breath)>$/); }
    // Gelesen wird genau der Text der App
    assert.equal(j.script.replace(/<[^>]+> /g, '').replace(/\s+/g, ' '), app.get('TEXTS')[j.lang].find(t => t.id === j.id).body.replace(/\s+/g, ' ').trim());
  }
  for (const k of PROBE) assert.ok(REGIE[k]); assert.equal(PROBE.length, 4);
  assert.equal(script([['A.', 'B.'], ['C.']], { 2:'<short pause>' }), 'A. B.\n\n<short pause> C.');
});
test('Abgleich: Fehlendes und Dazugekommenes, Zahlen als Ziffer oder Wort zählen nicht', () => {
  const c = compare('Den 10 augusti 1628 sjönk skeppet, sa han.', 'Den tionde augusti sextonhundratjugoåtta sjönk ett skepp sa han', 'sv');
  assert.deepEqual([c.miss, c.more], [['skeppet'], ['skepp']]);
  assert.equal(compare('En 1957 los vecinos acompañaron un ataúd.', 'En mil novecientos cincuenta y siete los vecinos acompañaron un ataúd.', 'es').share, 1);
});
// Nachgestellte Schnittstelle: antwortet mit „Sprache“ in der Form der Doku, der Abgleich mit dem Text selbst
function fakeApi({ quotaAfter = Infinity, first = [], garble = '', rush = false, solo = false } = {}){
  const seen = [], every = jobs(app).map(u => ({ ...u, said:u.script.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() })); let n = 0;
  // Welche Texte stecken in der Anfrage? Zeichen der Regie weg, dann vorn beginnend zuordnen
  const inside = b => { let rest = b.input[0].content.map(c => c.text).join(' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); const us = []; while (rest) { const u = every.find(x => rest.startsWith(x.said)); assert.ok(u, rest.slice(0, 80)); us.push(u); rest = rest.slice(u.said.length).trim(); } return us; };
  const reply = (status, j) => ({ ok:status < 400, status, text:async () => JSON.stringify(j) });
  const get = async (url, init) => {
    assert.match(url, /\/v1beta\/interactions$/); assert.equal(init.headers['x-goog-api-key'], 'geheim'); const b = JSON.parse(init.body); seen.push(b);
    if (first.length) return reply(...first.shift());
    if (b.model.endsWith('-tts')) {
      if (++n > quotaAfter) return reply(429, { error:{ code:'quota_exceeded', message:'Daily quota exceeded' } });
      if (solo && b.generation_config.speech_config.speakers) return reply(400, { error:{ code:'invalid_request', message:'Unknown name "language"' } });
      const us = inside(b), j = { sentences:us.flatMap(u => u.sentences) }, hasty = rush && b.input[0].content[0].text === us[0].script; get.last = j; get.asked = (get.asked || []).concat([us.map(u => u.key)]);
      return reply(200, { status:'completed', steps:[{ type:'thought' }, { type:'model_output', content:[{ type:'audio', mime_type:'audio/wav', data:writeWav(speak(j.sentences, hasty ? { gap:0.02 } : {}).wav).toString('base64') }] }] });
    }
    return reply(200, { status:'completed', steps:[{ type:'model_output', content:[{ type:'text', text:garble || get.last.sentences.join(' ') }] }] });
  };
  return { get, seen };
}
const dir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'ton-'));
const run = (d, args, api, log = []) => main(['--ziel', d, ...args], { GEMINI_API_KEY:' geheim\n' }, { app, fetch:api.get, wait:async () => {}, log:x => log.push(x), encode:(wav, f) => fs.writeFileSync(f, Buffer.from(String(wav.x.length))) });
const order = d => (fs.existsSync(path.join(d, 'auftrag.json')) ? JSON.parse(fs.readFileSync(path.join(d, 'auftrag.json'), 'utf8')) : null);
const index = d => JSON.parse(fs.readFileSync(path.join(d, 'index.json'), 'utf8'));
test('Probe: vier Aufnahmen mit Satzanfängen, Stimme und Hash des Textes; ein zweiter Lauf nimmt nichts neu auf', async () => {
  const d = dir(), api = fakeApi(), r = await run(d, ['--probe'], api); assert.deepEqual([r.done, r.open], [4, 0]);
  const e = index(d).texte['sv:burken'], t = app.get('TEXTS').sv.find(x => x.id === 'burken');
  assert.equal(e.h, app.get('hash')(t.body)); assert.equal(e.t.length, app.get('textSentences')(t.body).flat().length + 1); assert.equal(e.p, 1); assert.ok(fs.existsSync(path.join(d, e.f)));
  assert.match(e.f, /^sv-burken\.[0-9a-f]{8}\.ogg$/);
  // Je Sprache zwei Texte mit zwei Stimmen in einer Anfrage, jeder mit eigenem Ton
  const b = api.seen[0], c = b.input[0].content; assert.equal(api.seen.length, 4); assert.deepEqual(c.map(x => [x.annotations[0].type, x.annotations[0].speaker, x.annotations[0].style]), [['speech_metadata', 'Speaker1', REGIE['sv:vasaforhoret'][1]], ['speech_metadata', 'Speaker2', REGIE['sv:burken'][1]]]);
  assert.deepEqual(b.generation_config.speech_config.speakers.map(x => [x.speaker, x.voice, x.language]), [['Speaker1', 'Charon', 'sv-SE'], ['Speaker2', 'Kore', 'sv-SE']]); assert.equal(b.response_format.type, 'audio');
  assert.match(fs.readFileSync(path.join(d, 'bericht.md'), 'utf8'), /\| sv:burken \| Kore \|/);
  const again = fakeApi(); assert.equal((await run(d, ['--probe'], again)).done, 0); assert.equal(again.seen.length, 0);
});
test('Kontingent verbraucht: Fertiges bleibt, der Auftrag „alle“ bleibt offen, --weiter macht dort weiter und endet ohne Auftrag sofort', async () => {
  const d = dir(), log = []; const r = await run(d, ['--was', 'texte'], fakeApi({ quotaAfter:3 }), log);
  assert.deepEqual([r.done, r.open], [6, 42]); assert.match(r.stop, /Kontingent/); assert.ok(fs.existsSync(path.join(d, 'auftrag.json')));
  assert.equal((await run(d, ['--weiter'], fakeApi())).done, 42); assert.ok(!fs.existsSync(path.join(d, 'auftrag.json')));
  const none = fakeApi(); assert.equal((await run(d, ['--weiter'], none)).done, 0); assert.equal(none.seen.length, 0);
  assert.ok(!log.join('\n').includes('geheim'), 'der Schlüssel steht in keiner Meldung');
});
test('Fehler: ohne Schlüssel eine Anleitung, falscher Schlüssel klar benannt, unbekanntes Feld ohne Sprachangabe wiederholt, zu schnell heißt warten', async () => {
  await assert.rejects(main(['--ziel', dir(), '--probe'], {}, { app }), /GEMINI_API_KEY/);
  await assert.rejects(run(dir(), ['--probe'], fakeApi({ first:[[400, { error:{ code:'invalid_request', message:'API key not valid' } }], [400, { error:{ code:'invalid_request', message:'API key not valid' } }]] })), /nimmt den Schlüssel nicht an/);
  const api = fakeApi({ first:[[400, { error:{ code:'invalid_request', message:"Unknown name 'language'" } }]] }), r = await run(dir(), ['--neu', 'sv:burken'], api);
  assert.equal(r.done, 1); assert.equal(api.seen[1].generation_config.speech_config[0].language, undefined);
  let waited = 0; const busy = fakeApi({ first:[[429, { error:{ code:'rate_limit_exceeded', message:'slow down' } }], [429, { error:{ code:'too_many_requests', message:'slow down' } }]] });
  await ask({ model:'x-tts', input:[{ content:[{ text:jobs(app)[0].script }] }] }, { key:'geheim', fetch:busy.get, wait:async ms => { waited += ms; } }); assert.equal(waited, 90000);
  await assert.rejects(run(dir(), ['--neu', 'sv:gibtsnicht'], fakeApi()), /Unbekannte Texte/);
});
test('Zu schnell gelesen, keine Satzgrenzen: der zweite Versuch bekommt Pausenzeichen zwischen den Sätzen', async () => {
  const d = dir(), api = fakeApi({ rush:true }); assert.equal((await run(d, ['--neu', 'sv:burken'], api)).done, 1);
  const asked = api.seen.filter(b => b.model.endsWith('-tts')).map(b => b.input[0].content[0].text); assert.equal(asked.length, 2);
  assert.equal(asked[1].match(/<short pause>/g).length, 21); assert.ok(index(d).texte['sv:burken'].t.length === 23);
});
test('Nacherzählen: drei Geschichten in einer Anfrage, danach drei Dateien mit eigenen Satzanfängen ab null; Reihen zu zweit und zu dritt', async () => {
  const d = dir(), api = fakeApi(), r = await run(d, ['--was', 'nacherzaehlen'], api), T = app.get('TELL'); assert.deepEqual([r.done, r.open], [24, 0]);
  assert.equal(api.seen.filter(b => b.model.endsWith('-tts')).length, 8);
  for (const lang of ['sv', 'es']) for (const s of T[lang]) {
    const e = index(d).texte[`${lang}:nz-${s.id}`]; assert.equal(e.h, app.get('hash')(s.s.join(' ')), s.id); assert.equal(e.t.length, s.s.length + 1); assert.equal(e.t[0], 0); assert.equal(e.p, 1, s.id);
    // Länge der Datei passt zur letzten Zeit: abgeschnitten wird die Stille, nicht das letzte Wort
    assert.ok(Math.abs(Number(fs.readFileSync(path.join(d, e.f), 'utf8')) / RATE - e.t[s.s.length]) < 0.05); assert.ok(e.t[s.s.length] - e.t[s.s.length - 1] > 1);
  }
  const b = bundles(jobs(app).filter(j => j.kind === 'reihen')); assert.ok(b.every(x => x.script.length < 5100 && new Set(x.units.map(u => u.pack)).size === 1)); assert.ok(b.some(x => x.units.length === 3)); assert.ok(b.length < 40, String(b.length));
});
const CARDS = bundles(jobs(app).filter(j => j.kind === 'postkarten')).length;
test('Reihenfolge bei „Alles“: Hörtest, Alltagssprache, Satzpaare, Dialoge, Postkarten, Nacherzählen, dann Lesetexte in beiden Sprachen im Wechsel, dann Reihen; ein alter Auftrag „alle“ läuft damit weiter', async () => {
  const k = jobs(app).map(j => j.kind); assert.deepEqual([...new Set(k)], ['alltag', 'paare', 'dialoge', 'postkarten', 'nacherzaehlen', 'texte', 'reihen']); assert.equal(k.lastIndexOf('nacherzaehlen') + 1, k.indexOf('texte'));
  const d = dir(); fs.writeFileSync(path.join(d, 'auftrag.json'), '{"umfang":"alle","leer":0,"fehl":{}}');
  const r = await run(d, ['--weiter'], fakeApi({ quotaAfter:3 + 4 + 4 + CARDS + 8 + 1 })); assert.equal(r.done, 6 + 16 + 4 + jobs(app).filter(j => j.kind === 'postkarten').length + 24 + 2); assert.equal(index(d).texte['sv:tal-1'].t.length, 21); assert.ok(index(d).texte['es:tald-2'] && !index(d).texte['sv:tald-1'], 'deutliche Fassung nur auf Spanisch'); assert.ok(index(d).texte['es:nz-dali'] && index(d).texte['sv:barplockarna'] && index(d).texte['sv:vasaforhoret']); assert.equal(order(d).umfang, 'alles');
  await assert.rejects(run(dir(), ['--was', 'quatsch'], fakeApi()), /Unbekannter Umfang/);
});
test('Ohne Abgleich gebliebene Aufnahmen werden beim nächsten Lauf nachgeprüft, ohne sie neu aufzunehmen', async () => {
  const d = dir(), api = fakeApi(), mute = { get:async (u, i) => (JSON.parse(i.body).model.endsWith('-tts') ? api.get(u, i) : { ok:false, status:400, text:async () => '{"error":{"code":"x","message":"gestört"}}' }) };
  await run(d, ['--neu', 'sv:burken'], mute); assert.equal(index(d).texte['sv:burken'].p, undefined);
  // Zweiter Lauf: Die Probe hat burken schon, nimmt die anderen drei auf und lässt burken als Datei (Ogg) gegenhören
  const later = fakeApi(), text = app.get('TEXTS').sv.find(t => t.id === 'burken').body, get = async (u, i) => { const b = JSON.parse(i.body), ogg = JSON.stringify(b.input).includes('audio/ogg'); return ogg ? { ok:true, status:200, text:async () => JSON.stringify({ steps:[{ type:'model_output', content:[{ type:'text', text:text.replace('tre burkar', 'fyra burkar').replace('hjälm', 'mössa') }] }] }) } : later.get(u, i); };
  await run(d, ['--probe'], { get }); const e = index(d).texte['sv:burken']; assert.ok(e.p > 0.97 && e.p < 1); assert.deepEqual([e.miss, e.more], ['hjälm', 'mössa']);
  assert.ok(!later.get.asked.flat().includes('sv:burken'));
});
test('Alltagssprache: die Stimme liest die gesprochene Schreibung, zwei Päckchen mit zwei Stimmen in einer Anfrage, ein Satz je Absatz', async () => {
  const d = dir(), api = fakeApi(), r = await run(d, ['--was', 'alltag'], api), A = app.get('ALLTAG'); assert.deepEqual([r.done, r.open], [6, 0]);
  const tts = api.seen.filter(b => b.model.endsWith('-tts')); assert.equal(tts.length, 3); const text = k => tts[k].input[0].content[0].text; assert.match(text(0), /^Vad ska du göra i kväll\?\n\n<short pause> Jag orkar inte gå ut och handla nu\./); assert.match(text(1), /Estoy cansao de decírselo/); assert.match(text(2), /Estoy cansado de decírselo/);
  for (const lang of ['sv', 'es']) A[lang].forEach((p, n) => { const e = index(d).texte[`${lang}:tal-${n + 1}`]; assert.equal(e.t.length, p.length + 1); assert.equal(e.h, app.get('hash')(app.get('talText')(lang, n))); });
});
test('Satzpaare: eine Anfrage je Stimme, acht Dateien je Sprache, ein Satz je Absatz; gleich nach der Alltagssprache', async () => {
  const J = jobs(app), P = J.filter(x => x.kind === 'paare'), B = bundles(P); assert.equal(P.length, 16); assert.equal(B.length, 4); assert.ok(B.every(b => b.script.length <= 4900 && b.units.length === 4 && !b.duo));
  assert.equal(new Set(B.map(b => b.voice)).size, 4); assert.deepEqual([...new Set(J.map(x => x.kind))].slice(0, 2), ['alltag', 'paare']);
  P.forEach(u => { assert.equal(u.script.replace(/<short pause> /g, ''), u.sentences.join('\n\n')); assert.equal(u.h, app.get('hash')(u.sentences.join('\n'))); assert.doesNotMatch(u.style, /clear/); });
});
test('Postkarten: Stimmen, die sonst nirgends lesen; jede Fassung nach Jahreszeit; Bericht und Verzeichnis verraten weder Orte noch Wörter', async () => {
  const others = new Set([...Object.values(REGIE), ...Object.values(NACHERZAEHLEN).flat(), ...Object.values(REIHEN), ...ALLTAG.sv, ...ALLTAG.es, ...Object.values(DIALOGE).filter(Array.isArray).flat()].flatMap(x => [x[0], x[2]]).filter(x => typeof x === 'string'));
  for (const l of ['sv', 'es']) { assert.ok(!others.has(POSTKARTEN[l].stimme[0]), l); POSTKARTEN[l].stimme.forEach(v => assert.ok(!others.has(v), v)); }
  const d = dir(), api = fakeApi({ garble:'något helt annat' }), log = [], P = app.get('POST'), postSaid = app.get('postSaid'), hash = app.get('hash');
  await run(d, ['--was', 'postkarten'], api, log); const T = index(d).texte;
  for (const l of ['sv', 'es']) for (const c of [...P[l].story, ...P[l].fests]) for (const m of ['01', '04', '07', '10']) assert.ok(T[`${l}:pk-${hash(postSaid(l, c, `2027-${m}-15`))}`], c.id);
  const said = log.join(' ') + JSON.stringify(T) + fs.readFileSync(path.join(d, 'bericht.md'), 'utf8');
  for (const c of [...P.sv.story, ...P.es.story]) assert.ok(!said.includes(c.place), c.id); assert.ok(!/"miss"|pk-\w+ \|/.test(said)); assert.match(said, /Postkarten: \d+ Fassungen/);
});
test('Postkarten: dieselbe Karte nie zweimal in einer Anfrage, zuerst die Fassungen des Monats', () => {
  const P = app.get('POST'), said = app.get('postSaid'), key = (l, c, m) => `${l}:pk-${app.get('hash')(said(l, c, `2027-${String(m).padStart(2, '0')}-15`))}`;
  const owner = {}; for (const l of ['sv', 'es']) for (const c of [...P[l].story, ...P[l].fests]) for (let m = 1; m <= 12; m++) owner[key(l, c, m)] = c.id;
  for (const m of [1, 4, 8, 12]) {
    const cards = jobs(app, m).filter(j => j.kind === 'postkarten'), order = cards.filter(j => j.lang === 'sv').map(j => j.key), n = P.sv.story.length + P.sv.fests.length;
    P.sv.story.forEach(c => assert.ok(order.indexOf(key('sv', c, m)) < n, `${m}: ${c.id}`));
    for (const b of bundles(cards)) { const ids = b.units.map(u => owner[u.key]); assert.equal(new Set(ids).size, ids.length); assert.ok(ids.every(Boolean)); }
  }
});
test('Dialoge: eine Anfrage je Gespräch, die Sprecher wechseln je Zeile, Grenzen je Zeile; Ersatzstimmen für beide', async () => {
  const D = app.get('DIALOGE'), d = dir(), api = fakeApi(), r = await run(d, ['--was', 'dialoge'], api); assert.deepEqual([r.done, r.open], [4, 0]);
  for (const l of ['sv', 'es']) for (const x of D[l]) {
    const c = DIALOGE[`${l}:${x.id}`]; assert.equal(c.length, 2, x.id); assert.notEqual(c[0][0], c[1][0]); c.forEach(y => assert.ok(y[1].length > 5 && y[1].length < 80, y[1]));
    const e = index(d).texte[`${l}:dlg-${x.id}`]; assert.equal(e.t.length, x.s.length + 1); assert.equal(e.h, app.get('hash')(x.s.join('\n'))); assert.equal(e.v, `${c[0][0]} und ${c[1][0]}`); assert.equal(app.run(`TON.list = ${JSON.stringify({ [`${l}:dlg-${x.id}`]:e })}; !!dlgEntry('${l}', DIALOGE.${l}[${D[l].indexOf(x)}])`), true, 'die App erkennt sie');
  }
  assert.equal(Object.keys(DIALOGE).length - 1, D.sv.length + D.es.length, 'nichts Überzähliges in der Regie'); app.run('TON.list = null');
  const b = api.seen.find(x => JSON.stringify(x.input).includes('hecho polvo')), who = b.input[0].content.map(c => c.annotations[0].speaker); assert.deepEqual(who.slice(0, 4), ['Speaker1', 'Speaker2', 'Speaker1', 'Speaker2']); assert.match(b.input[0].content[3].text, /quedao/); assert.equal(b.generation_config.speech_config.speakers.length, 2);
  // Kennungen aus der größeren Bibliothek abgelehnt: beide Ersatzstimmen, Schwedisch hat keine und braucht keine
  const no = dir(), refuse = async (u, i) => (JSON.stringify(JSON.parse(i.body).generation_config || '').includes('es-es-') ? { ok:false, status:400, text:async () => '{"error":{"code":"invalid_request","message":"Unknown voice"}}' } : api.get(u, i));
  await run(no, ['--was', 'dialoge'], { get:refuse }); assert.match(index(no).texte['es:dlg-cena'].v, /^Laomedeia und Zubenelgenubi$/);
});
test('„Nur …“ während „Alles“ offen ist: vorgezogen, danach geht „Alles“ weiter', async () => {
  const d = dir(); await run(d, ['--was', 'alles'], fakeApi({ quotaAfter:1 })); assert.equal(order(d).umfang, 'alles');
  await run(d, ['--was', 'postkarten'], fakeApi({ quotaAfter:1 })); assert.equal(order(d).umfang, 'postkarten'); assert.equal(order(d).danach, 'alles');
  await run(d, ['--weiter'], fakeApi()); assert.equal(order(d).umfang, 'alles'); assert.ok(Object.keys(index(d).texte).some(k => k.startsWith('es:pk-')));
  const e = dir(); await run(e, ['--was', 'postkarten'], fakeApi()); assert.ok(!fs.existsSync(path.join(e, 'auftrag.json')), 'ohne „Alles“ ist danach Schluss');
});
test('Stimme aus der größeren Bibliothek nicht angenommen: Ersatzstimme, ohne die Zwei-Sprecher-Form aufzugeben', async () => {
  const api = fakeApi(), refuse = async (u, i) => { const s = JSON.parse(i.body).generation_config; return s && JSON.stringify(s).includes('es-es-') ? { ok:false, status:400, text:async () => '{"error":{"code":"invalid_request","message":"Unknown voice"}}' } : api.get(u, i); };
  const d = dir(); await run(d, ['--was', 'alles'], { get:async (u, i) => (JSON.parse(i.body).model.endsWith('-tts') && api.seen.length > 27 ? { ok:false, status:429, text:async () => '{"error":{"code":"quota_exceeded","message":"daily"}}' } : refuse(u, i)) });
  const T = index(d).texte, v = Object.keys(T).filter(k => k.startsWith('es:pk-')).map(k => T[k].v); assert.ok(v.length && v.every(x => x === POSTKARTEN.es.stimme[1])); assert.notEqual(order(d).solo, true);
});
test('Abgleich: „i dag“ und „idag“, „km/h“ und „kilometer i timmen“ sind dasselbe', () => {
  assert.deepEqual(compare('Provet är i dag. Den gör 60 km/h i stället.', 'provet är idag den gör 60 kilometer i timmen istället', 'sv').miss, []);
});
test('Zwei Sprecher nicht angenommen: Es geht einzeln weiter, auch am nächsten Tag; ein gescheiterter Text kommt danach allein', async () => {
  const d = dir(), api = fakeApi({ solo:true, quotaAfter:5 }), r = await run(d, ['--was', 'texte'], api); assert.equal(r.done, 4); assert.equal(order(d).solo, true);
  assert.ok(api.get.asked.every(x => x.length === 1)); assert.equal(api.seen.filter(b => b.generation_config && b.generation_config.speech_config.speakers).length, 1, 'nur einmal probiert');
  const next = fakeApi({ quotaAfter:2 }); await run(d, ['--weiter'], next); assert.ok(next.get.asked.every(x => x.length === 1));
  const js = jobs(app).filter(j => j.kind === 'texte'), b = bundles(js, u => u.key === 'sv:burken'); assert.deepEqual(b.find(x => x.key === 'sv:burken').units.length, 1);
  assert.equal(bundles(js).length, 25); assert.ok(bundles(js).filter(x => x.duo).every(x => x.units[0].voice !== x.units[1].voice && x.units[0].lang === x.units[1].lang));
});
test('Schlecht wiedererkannt: ein zweiter Versuch, danach mit Hinweis im Bericht', async () => {
  const d = dir(), api = fakeApi({ garble:'något helt annat' }); assert.equal((await run(d, ['--neu', 'sv:burken'], api)).done, 1);
  assert.equal(api.seen.filter(b => b.model.endsWith('-tts')).length, 2); assert.match(fs.readFileSync(path.join(d, 'bericht.md'), 'utf8'), /nicht gehört/);
});
test('Kontingent endet beim zweiten Versuch: Die erste Aufnahme bleibt, danach ist Schluss', async () => {
  const d = dir(), api = fakeApi({ quotaAfter:1, garble:'något helt annat' }), r = await run(d, ['--was', 'texte'], api);
  assert.equal(r.done, 2); assert.match(r.stop, /Kontingent/); assert.equal(Object.keys(index(d).texte).length, 2);
  assert.equal(api.seen.filter(b => b.model.endsWith('-tts')).length, 2, 'keine weitere Anfrage nach der Absage');
});
test('Kontingent des Abgleichs verbraucht: Es wird ohne ihn weiter aufgenommen und nicht je Text neu gefragt', async () => {
  const d = dir(), api = fakeApi(), get = async (u, i) => { const b = JSON.parse(i.body); if (b.model.endsWith('-tts')) return api.get(u, i); api.checks = (api.checks || 0) + 1; return { ok:false, status:429, text:async () => JSON.stringify({ error:{ code:'quota_exceeded', message:'Daily quota exceeded' } }) }; };
  const r = await run(d, ['--probe'], { get }); assert.equal(r.done, 4); assert.equal(api.checks, 1); assert.equal(index(d).texte['sv:burken'].p, undefined);
});
test('Täglicher Lauf gibt auf: ein Text nach drei gescheiterten Tagen, der ganze Auftrag nach drei leeren Läufen', async () => {
  const d = dir(), bad = () => { const api = fakeApi(); return { get:async (u, i) => { const b = JSON.parse(i.body); const mute = b.model.endsWith('-tts') && b.input[0].content[0].text.includes('Inge Haugen'); return mute ? { ok:true, status:200, text:async () => JSON.stringify({ status:'completed', steps:[] }) } : api.get(u, i); }, seen:api.seen }; };
  assert.equal((await run(d, ['--was', 'texte'], bad())).done, 46); assert.equal(order(d).fehl['sv:burken'], 1);
  // Am nächsten Tag kommt er allein, der andere aus derselben Anfrage gelingt dann
  await run(d, ['--weiter'], bad()); assert.deepEqual(order(d).fehl, { 'sv:burken':2 }); await run(d, ['--weiter'], bad()); assert.equal(order(d), null);
  assert.match(fs.readFileSync(path.join(d, 'bericht.md'), 'utf8'), /Aufgegeben nach 3 Tagen:\*\* sv:burken/);
  const e = dir(), none = () => fakeApi({ quotaAfter:0 }); await run(e, ['--was', 'texte'], none()); await run(e, ['--weiter'], none()); await run(e, ['--weiter'], none()); assert.equal(order(e).leer, 3);
  const last = none(); await run(e, ['--weiter'], last); assert.equal(last.seen.length, 0); assert.equal(order(e), null);
});
