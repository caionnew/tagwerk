#!/usr/bin/env node
// Nimmt Lesetexte mit der Gemini API auf (seit 26.12.50). Läuft auf GitHub (.github/workflows/vertonen.yml), geht aber auch am Rechner:
//   GEMINI_API_KEY=… node tools/vertonen.js --ziel ton --probe        (vier Texte zum Anhören)
//   GEMINI_API_KEY=… node tools/vertonen.js --ziel ton --alle         (alle, was es schon gibt, bleibt)
//   … --neu sv:burken,es:mate                                         (genau diese noch einmal)
//   … --weiter                                                        (nur, wenn ein Auftrag „alle“ offen ist, für den täglichen Lauf)
// Ergebnis im Zielordner: je Text eine .ogg (Opus), index.json für die App (part_ton.js), bericht.md zum Nachlesen.
// Der Schlüssel steht nur in der Umgebungsvariable, nie in Dateien oder Meldungen. Gesendet werden Texte, die im Repo öffentlich sind.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { readWav, writeWav, cut, level } = require('./tonschnitt.js');
const { MODEL, CHECK, LANGS, REGIE, PROBE } = require('./regie.js');
const API = 'https://generativelanguage.googleapis.com/v1beta/';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Was die Stimme zu lesen bekommt: der Text mit seinen Absätzen, dazu die Zeichen aus der Regie
function script(paras, marks = {}){
  let i = 0;
  return paras.map(p => p.map(s => { const m = marks[i++]; return m ? `${m} ${s}` : s; }).join(' ')).join('\n\n');
}
const speechBody = (text, lang, voice, style) => ({
  model:MODEL, store:false,
  input:[{ type:'user_input', content:[{ type:'text', text, annotations:[{ type:'speech_metadata', style }] }] }],
  response_format:{ type:'audio' },
  generation_config:{ speech_config:[{ voice, language:LANGS[lang] }] }
});
const checkBody = (wav, lang) => ({
  model:CHECK, store:false,
  input:[{ type:'text', text:`Transcribe this ${lang === 'sv' ? 'Swedish' : 'Spanish'} recording word for word. Do not correct anything. Output only the transcript.` },
    { type:'audio', data:wav.toString('base64'), mime_type:'audio/wav' }]
});
const parts = (r, type) => ((r && r.steps) || []).filter(s => s.type === 'model_output').flatMap(s => s.content || []).filter(c => c.type === type);

class ApiError extends Error { constructor(status, code, message){ super(`${status} ${code}: ${message}`); this.status = status; this.code = code; } }
// Eine Anfrage. Zu schnell gefragt: warten, noch einmal. Tagesgrenze: aufhören (code quota_exceeded). Server gestört: dreimal versuchen
async function ask(body, { key, fetch:get = fetch, wait = sleep, log = () => {} }){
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
const plainWords = (s, lang) => (s.toLowerCase().normalize('NFC').match(/[\p{L}\p{N}]+/gu) || []).filter(w => !/\p{N}/u.test(w) && !NUMS[lang].test(w));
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
  let best = null, body = speechBody(job.script, job.lang, job.voice, job.style);
  for (let n = 0; n < 2; n++) {
    let res;
    try { res = await ask(body, opt); }
    catch (e) {
      // Der zweite Versuch scheitert, etwa am Kontingent: Der erste ist bezahlt und besser als nichts
      if (best && best.t && e instanceof ApiError) { opt.log(`  kein zweiter Versuch (${e.code})`); opt.spent = e.code === 'quota_exceeded' ? e : opt.spent; break; }
      // Kennt die Schnittstelle ein Feld nicht (mehr), ohne die beiden entbehrlichen weiterfragen
      if (e.status !== 400 || !(body.store === false || body.generation_config.speech_config[0].language)) throw e;
      opt.log(`  ${e.message}; noch einmal ohne Sprachangabe`);
      body = { ...body, generation_config:{ speech_config:[{ voice:job.voice }] } }; delete body.store; res = await ask(body, opt);
    }
    const au = parts(res, 'audio').pop(); if (!au || !au.data) throw new ApiError(200, 'no_audio', `keine Tondaten in der Antwort (Status ${res.status || '?'})`);
    const raw = Buffer.from(au.data, 'base64');
    const wav = level(raw.toString('latin1', 0, 4) === 'RIFF' ? readWav(raw) : { rate:Number((/rate=(\d+)/.exec(au.mime_type || '') || [])[1]) || au.sample_rate || 24000, x:Float32Array.from({ length:raw.length >> 1 }, (_, i) => raw.readInt16LE(i * 2) / 32768) });
    const c = cut(wav, job.sentences), secs = wav.x.length / wav.rate; let cmp = null;
    if (!opt.deaf) try { cmp = compare(job.sentences.join(' '), parts(await ask(checkBody(writeWav(wav), job.lang), opt), 'text').map(x => x.text).join(' '), job.lang); }
    catch (e) { opt.log(`  Abgleich nicht möglich: ${e.message}`); if (e.code === 'quota_exceeded') { opt.deaf = true; opt.log('  Der Rest dieses Laufs kommt ohne Abgleich'); } }
    const take = { wav, secs, t:c && c.t, z:c ? c.z : 99, cmp }, score = x => (x.t ? 1 : 0) + (x.cmp ? x.cmp.share : 0.95) - (x.z > Z_LIMIT ? 0.05 : 0);
    if (!best || score(take) > score(best)) best = take;
    if (best.t && best.z <= Z_LIMIT && (!best.cmp || best.cmp.share >= 0.94)) break;
    if (!take.t || take.z > Z_LIMIT) body = JSON.parse(JSON.stringify(body)), body.input[0].content[0].text = job.slow;
  }
  return best;
}
const Z_LIMIT = 2.2, GIVE_UP = 3;
const pct = x => (x == null ? '' : `${(100 * x).toFixed(1).replace('.', ',')} %`);
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
function report(index, open, stop, lost = []){
  const rows = Object.entries(index.texte).sort((a, b) => b[0].localeCompare(a[0]));
  return `# Aufnahmen\n\n${rows.length} Aufnahmen, noch offen: ${open}.${stop ? `\n\n**Angehalten:** ${stop}` : ''}${lost.length ? `\n\n**Aufgegeben nach ${GIVE_UP} Tagen:** ${lost.join(', ')}` : ''}\n\n„Wiedererkannt“ sagt, wie viele Wörter des Textes ein zweites Modell in der Aufnahme hört. Unter 94 % oder mit Hinweis lohnt sich das Anhören.\n\n| Text | Stimme | Länge | Wiedererkannt | Hinweis |\n|---|---|---|---|---|\n` +
    rows.map(([k, e]) => `| ${k} | ${e.v} | ${mmss(e.t[e.t.length - 1])} | ${pct(e.p)} | ${[e.z > Z_LIMIT ? 'Satzgrenzen prüfen' : '', e.miss ? `nicht gehört: ${e.miss}` : ''].filter(Boolean).join('; ')} |`).join('\n') + '\n';
}
// Alle Texte mit dem, was zum Aufnehmen gehört
function jobs(app){
  const TEXTS = app.get('TEXTS'), split = app.get('textSentences'), hash = app.get('hash');
  return Object.keys(LANGS).flatMap(lang => TEXTS[lang].map(t => {
    const key = `${lang}:${t.id}`, r = REGIE[key]; if (!r) throw new Error(`tools/regie.js: ${key} fehlt`);
    const paras = split(t.body);
    return { key, lang, id:t.id, voice:r[0], style:r[1], script:script(paras, r[2]), slow:script(paras, Object.fromEntries(paras.flat().map((_, i) => [i, i ? '<short pause>' : '']).slice(1))), sentences:paras.flat(), h:hash(t.body), r:hash([MODEL, ...r.slice(0, 2), JSON.stringify(r[2] || {})].join('|')) };
  }));
}
// Liste der Stimmen aus der größeren Bibliothek für Spanien und Schweden, als Nachschlagewerk für die Regie (stimmen.json). Darf scheitern
async function voices(dir, { key, fetch:get = fetch, log }){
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
  /* Offener Auftrag „alle“ mit Gedächtnis, damit der tägliche Lauf nicht ewig dasselbe versucht (bezahlt kostete das jeden Tag):
     leer zählt Läufe hintereinander ohne eine einzige Aufnahme, fehl je Text die gescheiterten Tage. Beides endet bei drei; „Alle
     Lesetexte“ von Hand fängt neu an. leer steigt vor dem Lauf, so zählt auch einer, der abbricht. */
  const whole = flag('alle') || flag('weiter'), order = flag('weiter') ? { leer:0, fehl:{}, ...JSON.parse(fs.readFileSync(ORDER, 'utf8')) } : { umfang:'alle', leer:0, fehl:{} };
  if (whole && order.leer >= GIVE_UP) { fs.rmSync(ORDER, { force:true }); log(`${GIVE_UP}-mal hintereinander nichts aufgenommen, Auftrag beendet. Grund steht im letzten Lauf davor.`); return { done:0, open:0 }; }
  const keep = () => fs.writeFileSync(ORDER, JSON.stringify(order) + '\n'), lost = j => whole && (order.fehl[j.key] || 0) >= GIVE_UP;
  if (whole) { order.leer++; keep(); }
  const list = again.length ? all.filter(j => again.includes(j.key)) : (whole ? all : all.filter(j => PROBE.includes(j.key))).filter(j => !fresh(j) && !lost(j));
  const ctx = { key:env.GEMINI_API_KEY.trim(), log, fetch:opt.fetch, wait:opt.wait }; if (!ctx.fetch) delete ctx.fetch; if (!ctx.wait) delete ctx.wait;
  if (!opt.fetch || opt.voices) await voices(dir, ctx);
  const save = stop => { const open = whole ? all.filter(j => !fresh(j) && !lost(j)).length : list.length - done; if (whole) { if (done) order.leer = 0; keep(); } if (whole && !open) fs.rmSync(ORDER, { force:true });
    fs.writeFileSync(INDEX, JSON.stringify(index) + '\n'); fs.writeFileSync(path.join(dir, 'bericht.md'), report(index, open, stop, whole ? all.filter(lost).map(j => j.key) : [])); return open; };
  const miss = j => { failed++; if (whole) order.fehl[j.key] = (order.fehl[j.key] || 0) + 1; };
  let done = 0, stop = '', failed = 0;
  log(`${list.length} ${list.length === 1 ? 'Text' : 'Texte'} aufzunehmen`);
  for (const j of list) {
    log(`${j.key} (${j.voice})`);
    try {
      const b = await record(j, ctx);
      if (!b.t) { log('  Satzgrenzen nicht gefunden, übersprungen'); miss(j); continue; }
      const old = index.texte[j.key], tmp = path.join(dir, `neu-${j.lang}-${j.id}.ogg`); (opt.encode || toOpus)(b.wav, tmp);
      const f = `${j.lang}-${j.id}.${require('crypto').createHash('sha256').update(fs.readFileSync(tmp)).digest('hex').slice(0, 8)}.ogg`;
      if (old && old.f !== f) fs.rmSync(path.join(dir, old.f), { force:true });
      fs.renameSync(tmp, path.join(dir, f));
      index.texte[j.key] = { f, h:j.h, t:b.t, v:j.voice, r:j.r, z:b.z, ...(b.cmp ? { p:b.cmp.share, ...(b.cmp.miss.length ? { miss:b.cmp.miss.slice(0, 12).join(' ') } : {}) } : {}) };
      done++; save(); log(`  ${mmss(b.secs)}, wiedererkannt ${b.cmp ? pct(b.cmp.share) : 'nicht geprüft'}`);
      if (ctx.spent) throw ctx.spent;
    } catch (e) {
      if (!(e instanceof ApiError)) throw e;
      if (e.code === 'quota_exceeded') { stop = `Das Kontingent für heute ist verbraucht. ${whole ? 'Der Rest folgt von selbst an den nächsten Tagen.' : 'Morgen noch einmal starten.'} (${e.message})`; break; }
      if (e.status === 401 || e.status === 403 || (e.status === 400 && /api.?key/i.test(e.message))) throw new Error(`Google nimmt den Schlüssel nicht an: ${e.message}`);
      miss(j); log(`  gescheitert: ${e.message}`); if (failed >= 3 && !done) { stop = `Drei Texte hintereinander gescheitert, zuletzt: ${e.message}`; break; }
    }
  }
  const open = save(stop); if (stop) log(stop); log(`Fertig: ${done} aufgenommen, ${open} offen`);
  return { done, open, stop, failed };
}
module.exports = { script, speechBody, checkBody, ask, compare, record, jobs, main, report, ApiError };
if (require.main === module) main(process.argv.slice(2), process.env).then(r => { if (r.stop && !r.done && r.failed) process.exitCode = 1; else if (r.failed && !r.done) process.exitCode = 1; }, e => { console.error(e.message); process.exitCode = 1; });
