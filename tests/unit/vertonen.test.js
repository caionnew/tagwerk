// Aufnahmen: Satzgrenzen (tools/tonschnitt.js), Ablauf mit nachgestellter Schnittstelle (tools/vertonen.js), Regie
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), os = require('os'), path = require('path');
const { readWav, writeWav, cut, level, pauses, weight } = require('../../tools/tonschnitt.js');
const { script, compare, main, jobs, ask } = require('../../tools/vertonen.js');
const { REGIE, PROBE } = require('../../tools/regie.js');
const { loadApp } = require('../helpers/load.js');
const app = loadApp(), RATE = 8000;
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
  const all = jobs(app); assert.deepEqual(all.map(j => j.key).sort(), Object.keys(REGIE).sort());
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
function fakeApi({ quotaAfter = Infinity, first = [], garble = '', rush = false } = {}){
  const seen = [], all = jobs(app); let n = 0;
  const reply = (status, j) => ({ ok:status < 400, status, text:async () => JSON.stringify(j) });
  const get = async (url, init) => {
    assert.match(url, /\/v1beta\/interactions$/); assert.equal(init.headers['x-goog-api-key'], 'geheim'); const b = JSON.parse(init.body); seen.push(b);
    if (first.length) return reply(...first.shift());
    if (b.model.endsWith('-tts')) {
      if (++n > quotaAfter) return reply(429, { error:{ code:'quota_exceeded', message:'Daily quota exceeded' } });
      const j = all.find(x => [x.script, x.slow].includes(b.input[0].content[0].text)), hasty = rush && b.input[0].content[0].text === j.script; get.last = j;
      return reply(200, { status:'completed', steps:[{ type:'thought' }, { type:'model_output', content:[{ type:'audio', mime_type:'audio/wav', data:writeWav(speak(j.sentences, hasty ? { gap:0.02 } : {}).wav).toString('base64') }] }] });
    }
    return reply(200, { status:'completed', steps:[{ type:'model_output', content:[{ type:'text', text:garble || get.last.sentences.join(' ') }] }] });
  };
  return { get, seen };
}
const dir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'ton-'));
const run = (d, args, api, log = []) => main(['--ziel', d, ...args], { GEMINI_API_KEY:' geheim\n' }, { app, fetch:api.get, wait:async () => {}, log:x => log.push(x), encode:(wav, f) => fs.writeFileSync(f, Buffer.from(String(wav.x.length))) });
const index = d => JSON.parse(fs.readFileSync(path.join(d, 'index.json'), 'utf8'));
test('Probe: vier Aufnahmen mit Satzanfängen, Stimme und Hash des Textes; ein zweiter Lauf nimmt nichts neu auf', async () => {
  const d = dir(), api = fakeApi(), r = await run(d, ['--probe'], api); assert.deepEqual([r.done, r.open], [4, 0]);
  const e = index(d).texte['sv:burken'], t = app.get('TEXTS').sv.find(x => x.id === 'burken');
  assert.equal(e.h, app.get('hash')(t.body)); assert.equal(e.t.length, app.get('textSentences')(t.body).flat().length + 1); assert.equal(e.p, 1); assert.ok(fs.existsSync(path.join(d, e.f)));
  assert.match(e.f, /^sv-burken\.[0-9a-f]{8}\.ogg$/);
  const b = api.seen[0]; assert.equal(b.input[0].content[0].annotations[0].type, 'speech_metadata'); assert.equal(b.generation_config.speech_config[0].language, 'sv-SE'); assert.equal(b.response_format.type, 'audio');
  assert.match(fs.readFileSync(path.join(d, 'bericht.md'), 'utf8'), /\| sv:burken \| Kore \|/);
  const again = fakeApi(); assert.equal((await run(d, ['--probe'], again)).done, 0); assert.equal(again.seen.length, 0);
});
test('Kontingent verbraucht: Fertiges bleibt, der Auftrag „alle“ bleibt offen, --weiter macht dort weiter und endet ohne Auftrag sofort', async () => {
  const d = dir(), log = []; const r = await run(d, ['--alle'], fakeApi({ quotaAfter:3 }), log);
  assert.deepEqual([r.done, r.open], [3, 45]); assert.match(r.stop, /Kontingent/); assert.ok(fs.existsSync(path.join(d, 'auftrag.json')));
  assert.equal((await run(d, ['--weiter'], fakeApi())).done, 45); assert.ok(!fs.existsSync(path.join(d, 'auftrag.json')));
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
test('Schlecht wiedererkannt: ein zweiter Versuch, danach mit Hinweis im Bericht', async () => {
  const d = dir(), api = fakeApi({ garble:'något helt annat' }); assert.equal((await run(d, ['--neu', 'sv:burken'], api)).done, 1);
  assert.equal(api.seen.filter(b => b.model.endsWith('-tts')).length, 2); assert.match(fs.readFileSync(path.join(d, 'bericht.md'), 'utf8'), /nicht gehört/);
});
const order = d => (fs.existsSync(path.join(d, 'auftrag.json')) ? JSON.parse(fs.readFileSync(path.join(d, 'auftrag.json'), 'utf8')) : null);
test('Kontingent endet beim zweiten Versuch: Die erste Aufnahme bleibt, danach ist Schluss', async () => {
  const d = dir(), api = fakeApi({ quotaAfter:1, garble:'något helt annat' }), r = await run(d, ['--alle'], api);
  assert.equal(r.done, 1); assert.match(r.stop, /Kontingent/); assert.equal(Object.keys(index(d).texte).length, 1);
  assert.equal(api.seen.filter(b => b.model.endsWith('-tts')).length, 2, 'keine weitere Anfrage nach der Absage');
});
test('Kontingent des Abgleichs verbraucht: Es wird ohne ihn weiter aufgenommen und nicht je Text neu gefragt', async () => {
  const d = dir(), api = fakeApi(), get = async (u, i) => { const b = JSON.parse(i.body); if (b.model.endsWith('-tts')) return api.get(u, i); api.checks = (api.checks || 0) + 1; return { ok:false, status:429, text:async () => JSON.stringify({ error:{ code:'quota_exceeded', message:'Daily quota exceeded' } }) }; };
  const r = await run(d, ['--probe'], { get }); assert.equal(r.done, 4); assert.equal(api.checks, 1); assert.equal(index(d).texte['sv:burken'].p, undefined);
});
test('Täglicher Lauf gibt auf: ein Text nach drei gescheiterten Tagen, der ganze Auftrag nach drei leeren Läufen', async () => {
  const d = dir(), bad = () => { const api = fakeApi(); return { get:async (u, i) => { const b = JSON.parse(i.body); const mute = b.model.endsWith('-tts') && b.input[0].content[0].text.includes('Inge Haugen'); return mute ? { ok:true, status:200, text:async () => JSON.stringify({ status:'completed', steps:[] }) } : api.get(u, i); }, seen:api.seen }; };
  assert.equal((await run(d, ['--alle'], bad())).done, 47); assert.deepEqual(order(d).fehl, { 'sv:burken':1 });
  await run(d, ['--weiter'], bad()); await run(d, ['--weiter'], bad()); assert.equal(order(d), null);
  assert.match(fs.readFileSync(path.join(d, 'bericht.md'), 'utf8'), /Aufgegeben nach 3 Tagen:\*\* sv:burken/);
  const e = dir(), none = () => fakeApi({ quotaAfter:0 }); await run(e, ['--alle'], none()); await run(e, ['--weiter'], none()); await run(e, ['--weiter'], none()); assert.equal(order(e).leer, 3);
  const last = none(); await run(e, ['--weiter'], last); assert.equal(last.seen.length, 0); assert.equal(order(e), null);
});
