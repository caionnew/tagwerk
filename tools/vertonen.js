#!/usr/bin/env node
// Nimmt Lesetexte, Dialoge, Geschichten zum Nacherzählen und Reihen mit der Gemini API auf (seit 26.12.50). Läuft auf GitHub (.github/workflows/vertonen.yml), geht aber auch am Rechner:
//   GEMINI_API_KEY=… node tools/vertonen.js --ziel ton --probe        (vier Texte zum Anhören)
//   GEMINI_API_KEY=… node tools/vertonen.js --ziel ton --was alles    (was es schon gibt, bleibt; auch: postkarten, alltag, paare, dialoge, nacherzaehlen, texte, reihen)
//   … --neu sv:burken,es:nz-dali,sv:palme-2                           (genau diese noch einmal)
//   … --weiter                                                        (nur, wenn ein Auftrag offen ist, für den täglichen Lauf)
// Ergebnis im Zielordner: je Text eine .ogg (Opus), index.json für die App (part_ton.js), bericht.md zum Nachlesen.
// Der Schlüssel steht nur in der Umgebungsvariable, nie in Dateien oder Meldungen. Gesendet werden Texte, die im Repo öffentlich sind.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { readWav, writeWav, cut, level, part } = require('./tonschnitt.js');
const { MODEL, CHECK, LANGS, REGIE, NACHERZAEHLEN, REIHEN, ALLTAG, DIALOGE, POSTKARTEN, PAARE, PROBE } = require('./regie.js');
const API = 'https://generativelanguage.googleapis.com/v1beta/';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Was die Stimme zu lesen bekommt: der Text mit seinen Absätzen, dazu die Zeichen aus der Regie
function script(paras, marks = {}){
  let i = 0;
  return paras.map(p => p.map(s => { const m = marks[i++]; return m ? `${m} ${s}` : s; }).join(' ')).join('\n\n');
}
// Anfrage für einen Eintrag aus bundles(). Zwei Texte mit zwei Stimmen (duo) gehen als Gespräch mit zwei Sprechern: So behält jeder Stimme und
// Ton, und es zählt als eine Anfrage. slow: mit Pausenzeichen zwischen den Sätzen. Ein Dialog (cast) ist dieselbe Form, nur wechseln die beiden je Zeile
const SPEAKERS = ['Speaker1', 'Speaker2'], voiceOf = u => ({ voice:u.voice, language:LANGS[u.lang] });
function speechBody(job, slow){
  if (job.cast) return { model:MODEL, store:false,
    input:[{ type:'user_input', content:job.turns.map((t, i) => ({ type:'text', text:(i && slow ? '<short pause> ' : '') + t, annotations:[{ type:'speech_metadata', speaker:SPEAKERS[i % 2], style:job.cast[i % 2].style }] })) }],
    response_format:{ type:'audio' },
    generation_config:{ speech_config:{ speakers:job.cast.map((c, i) => ({ speaker:SPEAKERS[i], voice:c.voice, language:LANGS[job.lang] })) } } };
  const us = job.duo ? job.units : [job];
  return { model:MODEL, store:false,
    input:[{ type:'user_input', content:us.map((u, i) => ({ type:'text', text:(i ? '<short pause> ' : '') + (slow ? u.slow : u.script), annotations:[{ type:'speech_metadata', ...(job.duo ? { speaker:SPEAKERS[i] } : {}), style:u.style }] })) }],
    response_format:{ type:'audio' },
    generation_config:{ speech_config:job.duo ? { speakers:us.map((u, i) => ({ speaker:SPEAKERS[i], ...voiceOf(u) })) } : [voiceOf(job)] } };
}
// Zum Gegenhören reicht die halbe Abtastrate; lange Aufnahmen blieben sonst nicht unter 20 MB je Anfrage
const half = ({ rate, x }) => ({ rate:rate / 2, x:Float32Array.from({ length:x.length >> 1 }, (_, i) => (x[2 * i] + x[2 * i + 1]) / 2) });
const checkBody = (sound, lang, mime = 'audio/wav') => ({
  model:CHECK, store:false,
  input:[{ type:'text', text:`Transcribe this ${lang === 'sv' ? 'Swedish' : 'Spanish'} recording word for word. Do not correct anything. Output only the transcript.` },
    { type:'audio', data:sound.toString('base64'), mime_type:mime }]
});
const parts = (r, type) => ((r && r.steps) || []).filter(s => s.type === 'model_output').flatMap(s => s.content || []).filter(c => c.type === type);

// fetch von Node gibt nach fünf Minuten ohne Antwort auf; eine lange Aufnahme darf länger brauchen, abgebrochen wäre die Anfrage trotzdem gezählt
const slowFetch = (url, { method = 'GET', headers = {}, body } = {}) => new Promise((ok, no) => {
  const q = require('https').request(url, { method, headers:{ ...headers, ...(body ? { 'Content-Length':Buffer.byteLength(body) } : {}) }, timeout:900000 }, res => {
    const b = []; res.on('data', c => b.push(c)); res.on('error', no); res.on('end', () => ok({ ok:res.statusCode < 400, status:res.statusCode, text:async () => Buffer.concat(b).toString('utf8') }));
  });
  q.on('timeout', () => q.destroy(new Error('15 Minuten ohne Antwort'))); q.on('error', no); q.end(body);
});
class ApiError extends Error { constructor(status, code, message){ super(`${status} ${code}: ${message}`); this.status = status; this.code = code; } }
// Eine Anfrage. Zu schnell gefragt: warten, noch einmal. Tagesgrenze: aufhören (code quota_exceeded). Server gestört: dreimal versuchen
async function ask(body, { key, fetch:get = slowFetch, wait = sleep, log = () => {} }){
  for (let n = 0, busy = 0, broken = 0;; n++) {
    let res, text = '';
    try { res = await get(API + 'interactions', { method:'POST', headers:{ 'Content-Type':'application/json', 'x-goog-api-key':key }, body:JSON.stringify(body) }); text = await res.text(); }
    catch (e) { if (++broken > 3) throw new ApiError(0, 'network', e.message); await wait(5000 * broken); continue; }
    if (res.ok) return JSON.parse(text);
    let err = {}; try { const j = JSON.parse(text); err = (Array.isArray(j) ? j[0] : j).error || {}; } catch (e) {}
    const code = String(err.code || err.status || ''), msg = String(err.message || text).replace(/\s+/g, ' ').slice(0, 400);
    if (res.status === 429) {
      if (code === 'quota_exceeded' || /per ?day|daily|limit: 0\b/i.test(msg) || ++busy > 6) throw new ApiError(429, 'quota_exceeded', msg);
      log(`  zu schnell, warte ${busy * 30} s`); await wait(busy * 30000); continue;
    }
    if (res.status >= 500 && ++broken <= 3) { await wait(8000 * broken); continue; }
    throw new ApiError(res.status, code || 'error', msg);
  }
}
/* Abgleich: Welche Wörter des Textes hört ein zweites Modell nicht, welche sind dazugekommen? Zahlen bleiben außen vor, die schreibt es mal als
   Ziffer, mal als Wort. Der Anteil sagt, ob etwas fehlt oder verlesen ist, nicht, ob es gut klingt. */
const NUMS = { sv:/^(noll|en|ett|två|tre|fyra|fem|sex|sju|åtta|nio|tio|elva|tolv|(tret|fjor|fem|sex|sjut|ar|nit)ton(de)?|(tju|tret|fyr|fem|sex|sjut|åt|nit)(go|tio)\p{L}*|\p{L}*(hundra|tusen)\p{L}*|(ni|ti)onde)$/u, es:/^(cero|uno?|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|mil|cien(to)?|\p{L}*(cient|quinient)[oa]s|dieci\p{L}+|veint\p{L}+|\p{L}+enta)$/u };
// Zwei Schreibweisen, ein Klang: „i dag“ und „idag“, „cm“ und „centimeter“ sind kein Fehler der Stimme
const same = s => s.toLowerCase().normalize('NFC').replace(/\bi (dag|går|morgon|kväll|natt|år|fjol|början|stället|övermorgon)(?!\p{L})/gu, 'i$1').replace(/km\/h|km\/tim(?!\p{L})/g, 'kilometer i timmen').replace(/(\d ?)(km|cm|m|kg)(?![\p{L}\p{N}])/gu, (_, n, u) => n + { km:'kilometer', cm:'centimeter', m:'meter', kg:'kilo' }[u]);
const plainWords = (s, lang) => (same(s).match(/[\p{L}\p{N}]+/gu) || []).filter(w => !/\p{N}/u.test(w) && !NUMS[lang].test(w));
function compare(text, heard, lang){
  const a = plainWords(text, lang), b = plainWords(heard, lang), D = Array.from({ length:a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let k = b.length - 1; k >= 0; k--) D[i][k] = a[i] === b[k] ? D[i + 1][k + 1] + 1 : Math.max(D[i + 1][k], D[i][k + 1]);
  const miss = [], more = []; let i = 0, k = 0;
  while (i < a.length || k < b.length) {
    if (i < a.length && k < b.length && a[i] === b[k]) { i++; k++; } else if (k >= b.length || (i < a.length && D[i + 1][k] >= D[i][k + 1])) miss.push(a[i++]); else more.push(b[k++]);
  }
  return { share:Math.round(1000 * D[0][0] / Math.max(1, a.length)) / 1000, miss, more };
}
function toOpus(wav, file){
  const tmp = path.join(os.tmpdir(), `ton-${process.pid}.wav`); fs.writeFileSync(tmp, writeWav(wav));
  try { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-ac', '1', '-ar', '48000', '-c:a', 'libopus', '-b:a', '24k', '-vbr', 'on', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', file]); }
  finally { fs.rmSync(tmp, { force:true }); }
}
// Eine Aufnahme mit Grenzen und Abgleich. Schlechter als 94 % oder ohne klare Satzgrenzen: ein zweiter Versuch, der bessere bleibt.
// Lag es an den Grenzen, stehen im zweiten Versuch Pausenzeichen zwischen den Sätzen
async function record(job, opt){
  let best = null, body = speechBody(job);
  for (let n = 0; n < 2; n++) {
    let res;
    try { res = await ask(body, opt); }
    catch (e) {
      // Der zweite Versuch scheitert, etwa am Kontingent: Der erste ist bezahlt und besser als nichts
      if (best && best.t && e instanceof ApiError) { opt.log(`  kein zweiter Versuch (${e.code})`); opt.spent = e.code === 'quota_exceeded' ? e : opt.spent; break; }
      // Stimme nicht angenommen: mit dem Ersatz noch einmal. job wird geändert, damit die richtige Stimme im Verzeichnis steht
      if ((e.status === 400 || e.status === 404) && !/api.?key/i.test(e.message) && job.units.some(u => u.alt)) {
        opt.log(`  ${e.message}; mit Ersatzstimme`); job.units = job.units.map(u => (u.alt ? { ...u, voice:u.alt, alt:'', ...(u.cast ? { cast:u.cast.map(c => ({ ...c, voice:c.alt || c.voice })) } : {}) } : u)); job.voice = job.units[0].voice; job.cast = job.units[0].cast; body = speechBody(job); n--; continue;
      }
      if (e.status === 400 && job.duo && !/api.?key/i.test(e.message)) throw new ApiError(400, 'duo', e.message);
      // Kennt die Schnittstelle ein Feld nicht (mehr), ohne die beiden entbehrlichen weiterfragen
      if (e.status !== 400 || job.duo || job.cast) throw e;
      opt.log(`  ${e.message}; noch einmal ohne Sprachangabe`);
      body = { ...body, generation_config:{ speech_config:[{ voice:job.voice }] } }; delete body.store; res = await ask(body, opt);
    }
    const au = parts(res, 'audio').pop(); if (!au || !au.data) throw new ApiError(200, 'no_audio', `keine Tondaten in der Antwort (Status ${res.status || '?'})`);
    const raw = Buffer.from(au.data, 'base64');
    const wav = level(raw.toString('latin1', 0, 4) === 'RIFF' ? readWav(raw) : { rate:Number((/rate=(\d+)/.exec(au.mime_type || '') || [])[1]) || au.sample_rate || 24000, x:Float32Array.from({ length:raw.length >> 1 }, (_, i) => raw.readInt16LE(i * 2) / 32768) });
    const c = cut(wav, job.sentences), secs = wav.x.length / wav.rate; let cmp = null, heard = '';
    if (!opt.deaf) try { heard = parts(await ask(checkBody(writeWav(secs > 120 ? half(wav) : wav), job.lang), opt), 'text').map(x => x.text).join(' '); cmp = compare(job.sentences.join(' '), heard, job.lang); }
    catch (e) { opt.log(`  Abgleich nicht möglich: ${e.message}`); if (e.code === 'quota_exceeded') { opt.deaf = true; opt.log('  Der Rest dieses Laufs kommt ohne Abgleich'); } }
    const take = { wav, secs, t:c && c.t, z:c ? c.z : 99, cmp, heard }, score = x => (x.t ? 1 : 0) + (x.cmp ? x.cmp.share : 0.95) - (x.z > Z_LIMIT ? 0.05 : 0);
    if (!best || score(take) > score(best)) best = take;
    if (best.t && best.z <= Z_LIMIT && (!best.cmp || best.cmp.share >= (job.min || 0.94))) break;
    if (!take.t || take.z > Z_LIMIT) body.input = speechBody(job, true).input;
  }
  return best;
}
const Z_LIMIT = 2.2, GIVE_UP = 3;
const pct = x => (x == null ? '' : `${(100 * x).toFixed(1).replace('.', ',')} %`);
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
function report(index, open, stop, lost = []){
  const all = Object.entries(index.texte).sort((a, b) => b[0].localeCompare(a[0])), rows = all.filter(([k]) => !k.includes(':pk-')), pk = all.filter(([k]) => k.includes(':pk-')).map(x => x[1]), heard = pk.filter(e => e.p != null).map(e => e.p);
  const cards = pk.length ? `\n\nPostkarten: ${pk.length} Fassungen${heard.length ? `, wiedererkannt mindestens ${pct(Math.min(...heard))}` : ''}, mit Hinweis „Satzgrenzen prüfen“ ${pk.filter(e => e.z > Z_LIMIT).length}.` : '';
  return `# Aufnahmen\n\n${all.length} Aufnahmen, noch offen: ${open}.${stop ? `\n\n**Angehalten:** ${stop}` : ''}${lost.length ? `\n\n**Aufgegeben nach ${GIVE_UP} Tagen:** ${lost.join(', ')}` : ''}\n\n„Wiedererkannt“ sagt, wie viele Wörter des Textes ein zweites Modell in der Aufnahme hört. Unter 94 % oder mit Hinweis lohnt sich das Anhören.${cards}\n\n| Text | Stimme | Länge | Wiedererkannt | Hinweis |\n|---|---|---|---|---|\n` +
    rows.map(([k, e]) => `| ${k} | ${e.v} | ${mmss(e.t[e.t.length - 1])} | ${pct(e.p)} | ${[e.z > Z_LIMIT ? 'Satzgrenzen prüfen' : '', e.miss ? `nicht gehört: ${e.miss}${e.more ? `, dafür: ${e.more}` : ''}` : ''].filter(Boolean).join('; ')} |`).join('\n') + '\n';
}
/* Alles, was es aufzunehmen gibt, in der Reihenfolge, in der es drankommt: Alltagssprache, Satzpaare, Dialoge, Postkarten, Nacherzählen, Lesetexte (beide Sprachen im Wechsel), Reihen.
   pack: was dasselbe Kennzeichen hat, passt zusammen in eine Anfrage, höchstens max Stück. */
function jobs(app, month = new Date().getUTCMonth() + 1){
  const TEXTS = app.get('TEXTS'), TELL = app.get('TELL'), SERIES = app.get('SERIES'), split = app.get('textSentences'), hash = app.get('hash'), langs = Object.keys(LANGS);
  const slowMarks = paras => Object.fromEntries(paras.flat().map((_, i) => [i, '<short pause>']).slice(1));
  const unit = (kind, lang, id, body, paras, [voice, style, marks], more = {}) => ({ kind, key:`${lang}:${id}`, lang, id, voice, style, script:script(paras, marks), slow:script(paras, slowMarks(paras)), sentences:paras.flat(), h:hash(body), r:hash([MODEL, voice, style, JSON.stringify(marks || {})].join('|')), ...more });
  const need = (r, k) => { if (!r) throw new Error(`tools/regie.js: ${k} fehlt`); return r; };
  const tell = langs.flatMap(lang => NACHERZAEHLEN[lang].flatMap(([voice, style, ids], n) => ids.map(id => { const x = need(TELL[lang].find(y => y.id === id), `Geschichte ${id}`); return unit('nacherzaehlen', lang, 'nz-' + id, x.s.join(' '), [x.s], [voice, style], { pack:`nz-${lang}-${n}`, max:3 }); })));
  langs.forEach(l => TELL[l].forEach(x => need(tell.find(u => u.key === `${l}:nz-${x.id}`), `${l} ${x.id}`)));
  // Postkarten: jede Fassung nach Jahreszeit als ganzer Text, zuerst die des Monats, dann rückwärts (schon angekommene Karten). once: dieselbe
  // Karte nie zweimal in einer Anfrage, denn fast gleiche Texte verwirren Vortrag und Schnitt. Die Kennung ist der Hash des Textes, und der Bericht nennt sie nur als Summe:
  // Wer die Karten in der App erleben will, soll hier weder Orte noch Wörter lesen
  const voiced = ([voice, alt]) => ({ voice, alt });
  const months = Array.from({ length:12 }, (_, i) => String((month + 11 - i) % 12 + 1).padStart(2, '0')), turns = ls => Array.from({ length:Math.max(...ls.map(x => x.length)) }, (_, i) => ls.map(x => x[i]).filter(Boolean)).flat();
  const cards = turns(langs.map(lang => months.flatMap(m => [...app.get('POST')[lang].story, ...app.get('POST')[lang].fests].map(c => [app.get('postSaid')(lang, c, `2027-${m}-15`), c.id])).filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i)
    .map(([t, once]) => ({ ...unit('postkarten', lang, `pk-${hash(t)}`, t, split(t), [POSTKARTEN[lang].stimme[0], POSTKARTEN[lang].ton], { pack:`pk-${lang}`, max:20, once, many:true, secret:true }), ...voiced(POSTKARTEN[lang].stimme) }))));
  // Alltagssprache: gelesen wird die gesprochene Schreibung, verglichen die geschriebene; dazu die deutliche Fassung, wo es sie gibt
  const talk = [false, true].flatMap(clear => langs.flatMap(lang => (clear && !ALLTAG.deutlich[lang] ? [] : app.get('ALLTAG')[lang]).map((p, n) => {
    const P = p.map(x => app.get('talParse')(x[0], lang)), said = P.map(x => [clear ? x.target : x.spoken]), cast = need((clear ? ALLTAG.deutlich : ALLTAG)[lang][n], `Alltag ${lang} ${n + 1}`), key = app.get('talKey')(lang, n, clear);
    return { ...unit('alltag', lang, key.slice(3), app.get('talText')(lang, n, clear), said, [...cast, slowMarks(said)], { pack:key.slice(0, -2), max:2, duo:true, min:clear ? undefined : ALLTAG.min }), sentences:P.map(x => x.target) };
  })));
  // Dialoge: eine Anfrage je Gespräch, Grenzen je Zeile (nicht je Satz): Zwischen zwei Stimmen liegt immer eine Pause, in einer schnellen Zeile nicht
  const names = cast => cast.join(' und '), dialogs = turns(langs.map(lang => app.get('DIALOGE')[lang].map(d => {
    const cast = need(DIALOGE[`${lang}:${d.id}`], `Dialog ${lang}:${d.id}`).map(([voice, style, alt]) => ({ voice, style, alt })), P = d.s.map(x => app.get('talParse')(x, lang)), said = P.map(x => [x.spoken]);
    return { ...unit('dialoge', lang, `dlg-${d.id}`, app.get('dlgRaw')(d), said, [names(cast.map(c => c.voice)), names(cast.map(c => c.style))]), turns:said.flat(), cast, alt:cast.some(c => c.alt) ? names(cast.map(c => c.alt || c.voice)) : '', min:DIALOGE.min, sentences:P.map(x => x.target) };
  })));
  // Satzpaare: eine Anfrage je Stimme, darin die Gruppen als eigene Dateien; je Datei erst ein Satz jedes Paars, dann die anderen (parSents).
  // Abgespielt wird nur, was danach tools/hoerprobe.py erkannt hat: Das Modell von Google schreibt, was gemeint ist, nicht, was klingt
  const twins = turns(langs.map(lang => need(PAARE[lang], `Satzpaare ${lang}`).flatMap(([voice, style, alt], v) => Array.from({ length:Math.ceil(app.get('PAIRS')[lang].length / app.get('PAR_G')) }, (_, g) => {
    const list = app.get('parSents')(lang, g), said = list.map(x => [x]); return unit('paare', lang, app.get('parKey')(lang, v + 1, g).slice(3), list.join('\n'), said, [voice, style, slowMarks(said)], { pack:`par-${lang}-${v}`, max:9, min:PAARE.min, alt });
  }))));
  const texts = langs.map(lang => TEXTS[lang].map(t => unit('texte', lang, t.id, t.body, split(t.body), need(REGIE[`${lang}:${t.id}`], `${lang}:${t.id}`), { pack:`texte-${lang}`, max:2, duo:true })));
  const mixed = turns(texts);
  const series = langs.flatMap(lang => SERIES[lang].flatMap(s => s.parts.map((p, i) => unit('reihen', lang, `${s.id}-${i + 1}`, p.body, split(p.body), need(REIHEN[`${lang}:${s.id}`], `${lang}:${s.id}`), { pack:`${lang}-${s.id}`, max:3 }))));
  return [...talk, ...twins, ...dialogs, ...cards, ...tell, ...mixed, ...series];
}
/* Eine Anfrage je Eintrag. Gezählt werden Anfragen, nicht Zeichen (ohne Kosten zehn am Tag), darum kommen mehrere Texte zusammen: mit derselben
   Stimme hintereinander, oder zwei Lesetexte mit zwei Stimmen (duo). Grenze gut fünf Minuten: Länger lässt der Vortrag womöglich nach, und
   ein Fehler kostet alles darin. alone(u): einmal gescheitert, dann lieber einzeln. */
const PACK_MAX = 4900;
function bundles(list, alone = () => false){
  const left = [...list], out = [], single = u => ({ ...u, duo:false, units:[u] });
  while (left.length) {
    const u = left.shift(), units = [u]; let size = u.script.length;
    if (u.pack && !alone(u)) for (let i = 0; i < left.length && units.length < u.max;) {
      const x = left[i]; if (x.pack === u.pack && !alone(x) && size + x.script.length <= PACK_MAX && !(u.duo && x.voice === u.voice) && !(x.once && units.some(y => y.once === x.once))) { size += x.script.length; units.push(left.splice(i, 1)[0]); } else i++;
    }
    out.push(units.length === 1 ? single(u) : { units, duo:!!u.duo, min:u.min, alt:u.alt, key:units.map(x => x.key).join(' + '), lang:u.lang, voice:units.map(x => x.voice).filter((v, i, a) => a.indexOf(v) === i).join(' und '), style:u.style,
      script:units.map(x => x.script).join('\n\n<short pause> '), slow:units.map(x => x.slow).join('\n\n<short pause> '), sentences:units.flatMap(x => x.sentences) });
  }
  return out;
}
// Liste der Stimmen aus der größeren Bibliothek für Spanien und Schweden, als Nachschlagewerk für die Regie (stimmen.json). Darf scheitern
async function voices(dir, { key, fetch:get = slowFetch, log }){
  const file = path.join(dir, 'stimmen.json'); if (fs.existsSync(file)) return;
  try {
    const out = {};
    for (const code of Object.values(LANGS)) {
      out[code] = [];
      for (let page = '', n = 0; n < 8; n++) {
        const res = await get(`${API}voices?language_code=${code}&page_size=100${page ? `&page_token=${encodeURIComponent(page)}` : ''}`, { headers:{ 'x-goog-api-key':key } }); if (!res.ok) throw new Error(String(res.status));
        const j = JSON.parse(await res.text());
        (j.voices || []).forEach(v => out[code].push(Object.fromEntries(Object.entries(v).filter(([k, x]) => k !== 'sample_audio' && ['string', 'number'].includes(typeof x) && String(x).length < 200))));
        page = j.next_page_token || j.nextPageToken || ''; if (!page) break;
      }
    }
    fs.writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
  } catch (e) { log(`Liste der Stimmen nicht geladen (${e.message}), nicht schlimm`); }
}
const heardOf = c => (c ? { p:c.share, ...(c.miss.length ? { miss:c.miss.slice(0, 12).join(' ') } : {}), ...(c.miss.length && c.more.length ? { more:c.more.slice(0, 12).join(' ') } : {}) } : {});
async function main(args, env, opt = {}){
  const log = opt.log || console.log, flag = n => args.includes('--' + n), val = n => { const i = args.indexOf('--' + n); return i < 0 ? '' : args[i + 1] || ''; };
  const dir = path.resolve(val('ziel') || 'ton'), INDEX = path.join(dir, 'index.json'), ORDER = path.join(dir, 'auftrag.json');
  fs.mkdirSync(dir, { recursive:true });
  const index = fs.existsSync(INDEX) ? JSON.parse(fs.readFileSync(INDEX, 'utf8')) : { v:1, texte:{} };
  if (flag('weiter') && !fs.existsSync(ORDER)) { log('Kein offener Auftrag.'); return { done:0, open:0 }; }
  const all = jobs(opt.app || require('../tests/helpers/load.js').loadApp()), again = val('neu').split(/[\s,;]+/).filter(Boolean);
  const wrong = again.filter(k => !all.some(j => j.key === k)); if (wrong.length) throw new Error(`Unbekannte Texte: ${wrong.join(', ')} (so: sv:burken,es:mate)`);
  if (!env.GEMINI_API_KEY) throw new Error('Der Schlüssel fehlt. Auf GitHub unter Settings → Secrets and variables → Actions → New repository secret, Name GEMINI_API_KEY.');
  // Entfallene Texte aus dem Verzeichnis nehmen, ihre Dateien löschen
  for (const k of Object.keys(index.texte)) if (!all.some(j => j.key === k)) { fs.rmSync(path.join(dir, index.texte[k].f), { force:true }); delete index.texte[k]; }
  const fresh = j => { const e = index.texte[j.key]; return e && e.h === j.h && e.r === j.r; };
  /* Offener Auftrag mit Gedächtnis, damit der tägliche Lauf nicht ewig dasselbe versucht (bezahlt kostete das jeden Tag):
     leer zählt Läufe hintereinander ohne eine einzige Aufnahme, fehl je Text die gescheiterten Tage. Beides endet bei drei; Von
     Hand gestartet fängt er neu an. leer steigt vor dem Lauf, so zählt auch einer, der abbricht. */
  const whole = !!val('was') || flag('weiter'), before = val('was') && fs.existsSync(ORDER) ? JSON.parse(fs.readFileSync(ORDER, 'utf8')) : {}, order = flag('weiter') ? { leer:0, fehl:{}, ...JSON.parse(fs.readFileSync(ORDER, 'utf8')) } : { umfang:val('was'), leer:0, fehl:{} };
  // „alle“ hieß bis 26.12.51: alle Lesetexte. Ein solcher Auftrag läuft jetzt mit allem weiter
  if (order.umfang === 'alle') order.umfang = 'alles';
  // „Nur …“, während „Alles“ noch offen ist: vorziehen, danach geht es mit allem weiter
  if (val('was') && order.umfang !== 'alles' && [before.umfang, before.danach].some(x => /^alles?$/.test(x || ''))) order.danach = 'alles';
  const close = () => { if (order.danach) fs.writeFileSync(ORDER, JSON.stringify({ umfang:order.danach, leer:0, fehl:{}, ...(order.solo ? { solo:true } : {}) }) + '\n'); else fs.rmSync(ORDER, { force:true }); };
  if (whole && !['alles', 'postkarten', 'alltag', 'paare', 'dialoge', 'nacherzaehlen', 'texte', 'reihen'].includes(order.umfang)) throw new Error(`Unbekannter Umfang: ${order.umfang}`);
  const scope = whole ? all.filter(j => order.umfang === 'alles' || j.kind === order.umfang) : [];
  if (whole && order.leer >= GIVE_UP) { close(); log(`${GIVE_UP}-mal hintereinander nichts aufgenommen, Auftrag beendet. Grund steht im letzten Lauf davor.`); return { done:0, open:0 }; }
  const keep = () => fs.writeFileSync(ORDER, JSON.stringify(order) + '\n'), lost = j => whole && (order.fehl[j.key] || 0) >= GIVE_UP;
  if (whole) { order.leer++; keep(); }
  const list = again.length ? all.filter(j => again.includes(j.key)) : (whole ? scope : all.filter(j => PROBE.includes(j.key))).filter(j => !fresh(j) && !lost(j));
  const ctx = { key:env.GEMINI_API_KEY.trim(), log, fetch:opt.fetch, wait:opt.wait }; if (!ctx.fetch) delete ctx.fetch; if (!ctx.wait) delete ctx.wait;
  if (!opt.fetch || opt.voices) await voices(dir, ctx);
  const save = stop => { const open = whole ? scope.filter(j => !fresh(j) && !lost(j)).length : list.length - done; if (whole) { if (done) order.leer = 0; keep(); } if (whole && !open) close();
    fs.writeFileSync(INDEX, JSON.stringify(index) + '\n'); fs.writeFileSync(path.join(dir, 'bericht.md'), report(index, open, stop, whole ? scope.filter(lost).map(j => j.key) : [])); return open; };
  const miss = b => { failed++; if (whole) b.units.forEach(j => { order.fehl[j.key] = (order.fehl[j.key] || 0) + 1; }); };
  let done = 0, stop = '', failed = 0;
  const todo = bundles(list, j => order.solo && j.duo || (order.fehl[j.key] || 0) > (j.many ? 1 : 0)); log(`${list.length} ${list.length === 1 ? 'Text' : 'Texte'} aufzunehmen, ${todo.length} ${todo.length === 1 ? 'Anfrage' : 'Anfragen'}`);
  while (todo.length) {
    const j = todo.shift();
    if (j.duo && order.solo) { todo.unshift(...bundles(j.units, () => true)); continue; }
    log(`${j.key} (${j.voice})`);
    try {
      const b = await record(j, ctx);
      if (!b.t) { log('  Satzgrenzen nicht gefunden, übersprungen'); miss(j); continue; }
      let at = 0;
      for (const u of j.units) {
        const cutOut = j.units.length > 1 ? part(b.wav, b.t, at, u.sentences.length) : { wav:b.wav, t:b.t }; if (j.duo) cutOut.wav = level(cutOut.wav); at += u.sentences.length;
        const cmp = b.cmp && (j.units.length > 1 ? { ...compare(u.sentences.join(' '), b.heard, u.lang), more:[] } : b.cmp);
        const old = index.texte[u.key], tmp = path.join(dir, `neu-${u.lang}-${u.id}.ogg`); (opt.encode || toOpus)(cutOut.wav, tmp);
        const f = `${u.lang}-${u.id}.${require('crypto').createHash('sha256').update(fs.readFileSync(tmp)).digest('hex').slice(0, 8)}.ogg`;
        if (old && old.f !== f) fs.rmSync(path.join(dir, old.f), { force:true });
        fs.renameSync(tmp, path.join(dir, f));
        index.texte[u.key] = { f, h:u.h, t:cutOut.t, v:u.voice, r:u.r, z:b.z, ...(u.secret ? (cmp ? { p:cmp.share } : {}) : heardOf(cmp)) }; delete order.fehl[u.key]; done++;
      }
      save(); log(`  ${mmss(b.secs)}, wiedererkannt ${b.cmp ? pct(b.cmp.share) : 'nicht geprüft'}`);
      if (ctx.spent) throw ctx.spent;
    } catch (e) {
      if (!(e instanceof ApiError)) throw e;
      // Zwei Sprecher in dieser Form nicht angenommen: ab jetzt einzeln, auch an den folgenden Tagen
      if (e.code === 'duo') { log(`  zwei Stimmen in einer Anfrage gehen nicht (${e.message}), weiter einzeln`); order.solo = true; todo.unshift(j); continue; }
      if (e.code === 'quota_exceeded') { stop = `Das Kontingent für heute ist verbraucht. ${whole ? 'Der Rest folgt von selbst an den nächsten Tagen.' : 'Morgen noch einmal starten.'} (${e.message})`; break; }
      if (e.status === 401 || e.status === 403 || (e.status === 400 && /api.?key/i.test(e.message))) throw new Error(`Google nimmt den Schlüssel nicht an: ${e.message}`);
      miss(j); log(`  gescheitert: ${e.message}`); if (failed >= 3 && !done) { stop = `Drei Texte hintereinander gescheitert, zuletzt: ${e.message}`; break; }
    }
  }
  // Nachholen, was ohne Abgleich blieb (das prüfende Modell war besetzt oder sein Kontingent leer): die fertige Datei anhören lassen
  for (const u of all.filter(x => index.texte[x.key] && index.texte[x.key].p == null && fresh(x)).slice(0, 12)) {
    if (ctx.deaf) break;
    try { const e = index.texte[u.key]; Object.assign(e, (u.secret ? c => ({ p:c.share }) : heardOf)(compare(u.sentences.join(' '), parts(await ask(checkBody(fs.readFileSync(path.join(dir, e.f)), u.lang, 'audio/ogg'), ctx), 'text').map(x => x.text).join(' '), u.lang))); log(`${u.key} nachgeprüft: ${pct(e.p)}`); }
    catch (e) { if (!(e instanceof ApiError)) throw e; log(`${u.key} nicht nachgeprüft: ${e.message}`); ctx.deaf = true; }
  }
  const open = save(stop); if (stop) log(stop); log(`Fertig: ${done} aufgenommen, ${open} offen`);
  return { done, open, stop, failed };
}
module.exports = { bundles, script, speechBody, checkBody, ask, compare, record, jobs, main, report, ApiError };
if (require.main === module) main(process.argv.slice(2), process.env).then(r => { if (r.stop && !r.done && r.failed) process.exitCode = 1; else if (r.failed && !r.done) process.exitCode = 1; }, e => { console.error(e.message); process.exitCode = 1; });
