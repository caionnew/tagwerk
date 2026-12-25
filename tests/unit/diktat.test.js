// Hördiktat (neu seit 26.12.10): Vergleich nach dem Klang, Lücken zum Nachhören, zweiter Versuch, Zählung, Stufe und Auswahl
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
const J = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const S = JSON.stringify;
// Vergleich in Kurzform: je Wort 2/1/0, Stellen [getippt, richtig, weich], gleich gehörte [getippt, richtig], dazu die Erklärungen
const cmp = (l, t, y) => J(`(() => { const a = dictAlign(${S(t)}, ${S(y)}, '${l}'), W = dictWords(${S(t)}), w = x => dictText(W, x.a, x.b); return { st:a.st.join(''), sp:a.sp.map(x => [x.m, w(x), x.soft || 0]), near:a.near.map(x => [x.m, w(x)]), extra:a.extra.map(x => x.m), why:a.sp.map(x => dictSpotWhy('${l}', W, x)).concat(a.near.map(x => dictNearWhy('${l}', W, x))) }; })()`);
const start = (l, t, more = '') => J(`(() => { const it = BANK.${l}.find(i => i.target === ${S(t)}); DB = freshDB(); DB.settings.niveau = 'fort'; DB.settings.autoplay = false; S.lang = '${l}'; S.view = 'run'; S.run = { kind:'dict', lang:'${l}', queue:[{ type:'dict', id:it.id }${more}], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 }; prepCur(); return it.id; })()`);
const type = v => J(`(() => { S.run.cur.input = ${S(v)}; check(); const c = S.run.cur; return { state:c.state, res:c.result, gap:c.dk ? c.dk.k : null, n:c.dk ? c.dk.sp.length : 0 }; })()`);

test('Vergleich: anders gehört, gleich gehört und anders geschrieben, nur ein Akzent', () => {
  let r = cmp('es', 'El perro come mucho.', 'El pero come mucho');
  assert.deepEqual([r.st, r.sp], ['2022', [['pero', 'perro', 0]]]); assert.match(r.why[0], /‹rr› rollt lang/);
  r = cmp('es', 'Tuvo que echar la valla.', 'tubo que hechar la vaya');
  assert.deepEqual([r.st, r.sp, r.why], ['12121', [], ['b und v klingen gleich.', 'Das h ist stumm.', 'll und y klingen gleich.']]);
  r = cmp('es', 'También vino Ana.', 'tambien vino ana'); assert.deepEqual([r.st, r.sp, r.near], ['122', [], [['tambien', 'También']]]);
  // Betonung hört man: hablo ist ein anderes Wort als habló, tambien ist keins
  r = cmp('es', 'Ayer habló con Ana.', 'Ayer hablo con Ana'); assert.deepEqual(r.sp, [['hablo', 'habló', 1]]); assert.match(r.why[0], /bei ‹habló› die letzte Silbe, bei ‹hablo› die vorletzte/);
  r = cmp('sv', 'Jag tror att de kommer att gå hem.', 'Ja tror att dom kommer å gå hem');
  assert.deepEqual([r.st, r.sp.length], ['12212122', 0]); assert.match(r.why[1], /klingen beide wie ‹dom›/); assert.equal(r.why[2], '‹att› klingt im Satz meist wie ‹å›.');
  // att vor einem Nebensatz klingt nicht wie å; de klingt nicht wie det
  assert.equal(cmp('sv', 'Jag tror att han går.', 'Jag tror å han går').st, '22022');
  r = cmp('sv', 'De bor där.', 'Det bor där'); assert.deepEqual([r.sp, r.why], [[['det', 'De', 0]], ['‹de› klingt wie ‹dom›.']]);
  r = cmp('sv', 'Han är här.', 'Han är har'); assert.deepEqual(r.sp, [['har', 'här', 1]]);
  // Geschriebene Alltagsformen und zusammen oder getrennt gelten; ein Synonym nicht: Es zählt, was zu hören war
  assert.equal(cmp('sv', 'Jag har något till dig i morgon.', 'jag har nåt till dej imorgon').st, '2222222');
  assert.equal(cmp('sv', 'Hon jobbar här.', 'Hon arbetar här').st, '202');
  assert.equal(cmp('es', 'Tengo 3 gatos.', 'tengo tres gatos').st, '222');
});
test('Überhört zwischen gleichen Vokalen: höchstens fast richtig, mit dem Klang; Wörter zu viel; falsch getrennt', () => {
  let r = cmp('es', 'Va a hablar con el jefe.', 'va hablar con el jefe');
  assert.deepEqual([r.sp, r.why], [[['', 'a', 1]], ['Gleiche Vokale werden einer: ‹va a hablar› klingt wie ‹vablar›.']]);
  r = cmp('es', 'Me ha gustado.', 'me gustado'); assert.deepEqual([r.sp, r.why], [[['', 'ha', 0]], ['Die Vokale fließen zusammen: ‹me ha› klingt wie ein Wort.']]);
  r = cmp('es', 'Vamos a ver.', 'vamos haber'); assert.deepEqual([r.sp, r.near, r.why], [[], [['haber', 'a ver']], ['‹a ver› und ‹haber› klingen gleich.']]);
  r = cmp('sv', 'Hon kommer tillbaka.', 'hon kommer till baka'); assert.deepEqual([r.near, r.why], [[['till baka', 'tillbaka']], ['Das schreibt man zusammen.']]);
  assert.deepEqual(cmp('sv', 'Sitt här!', 'sitt ner här').extra, ['ner']);
  assert.deepEqual(cmp('es', 'Los niños cantaban.', 'los niños cantaba').why, ['Am Ende kommt noch ‹n›.']);
});
test('„Unbetont“ steht nur bei Wörtern, die es sind; schwedische Präpositionen nicht am Satzende', () => {
  assert.deepEqual(cmp('es', 'El vuelo costó más de mil euros.', 'el vuelo costó de mil euros').why, ['']);
  assert.deepEqual(cmp('es', 'Hablo con Ana.', 'hablo ana').why, ['‹con› ist unbetont und kurz.']);
  assert.deepEqual(cmp('es', 'Me quedé en el sofá.', 'me quedé sofá').why, ['‹en el› ist unbetont und kurz.']);
  assert.deepEqual(cmp('sv', 'Vi bor i Lund.', 'vi bor lund').why, ['‹i› ist meist unbetont und kurz.']);
  assert.deepEqual(cmp('sv', 'Vad tycker du om?', 'vad tycker du').why, ['']);
});
test('z und s: mit einer Stimme aus Spanien verhört, mit einer aus Lateinamerika nur anders geschrieben', () => {
  assert.deepEqual(cmp('es', 'La plaza es grande.', 'la plasa es grande').sp, [['plasa', 'plaza', 0]]);
  const la = loadApp({ voices:true }); la.run(`speechSynthesis.getVoices = () => [{ lang:'es-MX' }]`);
  assert.equal(la.run(`dictAlign('La plaza es grande.', 'la plasa es grande', 'es').st.join('')`), '2122');
});
test('Satzbank: jeder Satz stimmt mit sich selbst; fehlt ein Wort (jeder fünfte Satz), ist genau diese eine Stelle offen und lässt sich füllen', () => {
  const R = J(`(() => { const bad = []; let n = 0; for (const l of ['sv', 'es']) for (const [at, it] of BANK[l].entries()) { const W = dictWords(it.target);
    for (const t of [it.target, W.map(w => w.core.toLowerCase()).join(' ')]) { const a = dictAlign(it.target, t, l); if (a.st.some(x => x !== 2) || a.n !== W.length || a.sp.length + a.near.length + a.extra.length) bad.push(['gleich', t]); }
    if (W.length > 2 && at % 5 === 0) W.forEach((w, i) => { n++; const a = dictAlign(it.target, W.filter((_, k) => k !== i).map(x => x.core).join(' '), l), x = a.sp[0];
      if (a.sp.length !== 1 || a.near.length || a.extra.length) { bad.push(['Stelle', it.target, w.core]); return; }
      const ok = [dictText(W, x.a, x.b), dictText(W, x.a - 1, x.b + 1)].every(t => dictHit(it.target, x, t, l)) && !dictHit(it.target, x, 'zzz', l), why = dictSpotWhy(l, W, x);
      if (!ok || /undefined|‹›|‹ | ›/.test(why)) bad.push(['Lücke', it.target, w.core, why]); }); }
    return { n, bad:bad.slice(0, 5) }; })()`);
  assert.deepEqual(R.bad, []); assert.ok(R.n > 1500);
});
test('Gleich klingende Wörter: nur, was wirklich gleich klingt', () => {
  const eq = (l, a, b) => app.run(`dictEq('${l}', '${a}', '${b}', '')`);
  for (const [a, b] of [['sjön', 'skön'], ['just', 'ljust'], ['män', 'men'], ['väcka', 'vecka'], ['han', 'hann']]) assert.equal(eq('sv', a, b), 2, `${a} ${b}`);
  for (const [a, b] of [['van', 'vann'], ['kolon', 'kolonn'], ['glas', 'glass'], ['de', 'det'], ['ska', 'skar']]) assert.equal(eq('sv', a, b), 0, `${a} ${b}`);
  for (const [a, b] of [['hecho', 'echo'], ['haya', 'halla'], ['botas', 'votas'], ['jiménez', 'giménez'], ['queso', 'keso']]) assert.equal(eq('es', a, b), 2, `${a} ${b}`);
  for (const [a, b] of [['hoy', 'oí'], ['pero', 'perro'], ['gente', 'guente'], ['casa', 'caza']]) assert.equal(eq('es', a, b), 0, `${a} ${b}`);
});
test('Ablauf: eine Stelle falsch, im zweiten Hören richtig: fast richtig, kein zweiter Versuch, die Lücke zeigt dein Wort', () => {
  const id = start('sv', 'Det är en svår fråga.');
  assert.deepEqual(type('det är än svår fråga'), { state:'done', res:'near', gap:null, n:0 }, 'gleich gehört: gleich fertig');
  start('sv', 'Det är en svår fråga.');
  assert.deepEqual(type('det är min svår fråga'), { state:'answer', res:null, gap:0, n:1 });
  const v = app.run('viewRun()');
  assert.match(v, /<p class="cloze dline" lang="sv">Det är <input[^>]*id="answer"[^>]*value=""[^>]*> svår fråga\.<\/p>/); assert.match(text(v), /Lyssna noga en gång till/); assert.match(text(v), /Du skrev ”min”/); assert.match(text(v), /Visa svaret Kontrollera/);
  assert.doesNotMatch(v, />en</, 'die Lösung steht noch nicht da');
  assert.equal(J(`S.run.cur.dk.first`), 'det är min svår fråga');
  assert.deepEqual(type('  '), { state:'answer', res:null, gap:0, n:1 }, 'leer prüft nichts');
  assert.deepEqual(type('är en svår'), { state:'done', res:'near', gap:1, n:1 }, 'Nachbarwörter stören nicht');
  const f = app.run('viewRun()');
  assert.match(f, /title="Beim zweiten Hören">På andra försöket</); assert.match(text(f), /Du hörde 4 av 5 ord/); // Im Satz nur kräftig, was fehlte; dein Wort steht einmal da, an der Stelle darunter
  assert.match(f, /<p class="dsent".*?<span class="w-fix"[^>]*>en<\/span>/s); assert.equal(f.match(/>min<\/s>/g).length, 1); assert.match(f, /class="ds-m"><span><s class="w-extra" lang="sv">min<\/s>/);
  assert.match(f, /data-a="dspot" data-id="[^"]+" data-k="1" data-z="3"/);
  app.run('next()'); assert.equal(J('S.run.queue.length'), 1); assert.equal(J(`S.run.res[0].tr`), '22322', 'beim zweiten Hören: eigenes Zeichen');
  assert.ok(id);
});
test('Ablauf: auch beim zweiten Hören falsch: am Ende der Runde noch einmal als Lücke, dann zählt richtig', () => {
  start('sv', 'Det är en svår fråga.');
  type('det är min svår fråga'); assert.equal(type('din').res, 'bad');
  app.run('next()');
  assert.deepEqual(J('S.run.queue[1].gaps'), [{ a:2, b:2, m:'' }]);
  const v = app.run('viewRun()'); assert.match(text(v), /Andra försöket/); assert.match(text(v), /Lyssna och fyll i luckan/); assert.match(text(v), /Ett ord saknas/);
  assert.equal(type('en').res, 'ok'); app.run('next()');
  assert.deepEqual(J('[S.run.ok, S.run.bad, S.run.res.length, S.run.res[0].again]'), [0, 1, 1, 1]);
  assert.match(text(app.run('viewRunDone()')), /4 von 5 Wörtern beim ersten Hören Noch einmal hören Das ist eine schwierige Frage\. Det är en svår fråga\. Im zweiten Versuch richtig/);
});
test('Zu viel verhört: Lösung sofort, der ganze Satz kommt noch einmal; „Weiß ich nicht“ und „Auflösen“', () => {
  start('sv', 'Det är en svår fråga.');
  assert.deepEqual(type('zzz qqq'), { state:'done', res:'bad', gap:null, n:0 });
  assert.match(app.run('viewRun()'), /<s class="w-extra">zzz qqq<\/s><br>/);
  app.run('next()'); assert.deepEqual(J('S.run.queue[1]'), { type:'dict', id:J('S.run.queue[0].id'), requeue:true });
  start('sv', 'Det är en svår fråga.');
  app.run('giveUp()'); assert.deepEqual(J('[S.run.cur.result, S.run.cur.gaveUp]'), ['bad', true]); assert.doesNotMatch(text(app.run('viewRun()')), /Du hörde/);
  start('sv', 'Det är en svår fråga.');
  type('det är min svår fråga'); app.run('giveUp()'); assert.deepEqual(J('[S.run.cur.result, !!S.run.cur.gaveUp, S.run.cur.input]'), ['bad', false, 'det är min svår fråga']);
});
test('Verhört ist kein Grammatikfehler: gezählt nur bei „Hören“ und in DB.ear, der Lernstand bleibt', () => {
  const id = start('sv', 'Det är en svår fråga.');
  type('det är min svår fråga'); type('din'); app.run('next()');
  const L = J('DB.tlog[today()].sv'); assert.deepEqual(L, { 't:hear':[1, 1] });
  assert.equal(J(`DB.st['${id}'] || null`), null);
  assert.deepEqual(J('DB.ear.sv.w'), { kurz:[2, 0], klein:[1, 1], voll:[2, 0] });
  type('en'); assert.deepEqual(J('DB.ear.sv.w'), { kurz:[2, 0], klein:[1, 1], voll:[2, 0] }, 'der zweite Versuch zählt nicht');
  // Jedes Wort in genau einer Gruppe
  assert.deepEqual(J(`['sv', 'es'].flatMap(l => BANK[l].filter(i => { const W = dictWords(i.target); return W.some((_, k) => !EAR[l].some(g => g[0] === earGroup(l, W, k))); }))`), []);
  assert.deepEqual(J(`['Va a hablar con él.', 'Ella habló de eso.'].map(t => { const W = dictWords(t); return W.map((_, i) => earGroup('es', W, i)); })`), [['voll', 'vokal', 'voll', 'klein', 'klein'], ['voll', 'ton', 'vokal', 'voll']]);
});
test('Was du überhörst: ab 60 Wörtern, Gruppen ab zehn, das Schwerste zuerst; auch unter „Hören“ in den Fehlerquellen', () => {
  app.run(`DB = freshDB(); DB.ear = { sv:{ w:{ a:[12, 5], dom:[4, 3], kurz:[20, 2], klein:[30, 3], voll:[90, 4] } } }`);
  assert.match(text(app.run(`earHtml('sv')`)), /^och und att wie å 5 von 12 det , jag , är : verkürzt 2 von 20 andere kleine Wörter 3 von 30 übrige Wörter 4 von 90$/);
  app.run(`DB.ear.sv.w = { a:[12, 5], voll:[30, 1] }`); assert.equal(app.run(`earHtml('sv')`), '');
  app.run(`DB.tlog = { [today()]:{ sv:{ 't:hear':[40, 9], 't:free':[60, 20], 't:gap':[60, 9] } } }; S.errTab = null; S.etOpen = 'hear'`);
  assert.match(text(app.run(`errorWaysHtml('sv')`)), /Im Hördiktat überhört och und att wie å 5 von 12 übrige Wörter 1 von 30/); app.run('S.etOpen = null');
});
test('Auswahl: Länge nach Stufe, keine Wiederholung in Folge, bevorzugt was überhört wird; Stufe folgt dem Gehörten', () => {
  app.run(`DB = freshDB(); BANK.sv.forEach(i => { DB.st[i.id] = { ok:1, bad:0, alts:[], s:5, d:5, ivl:5, last:today(), due:addDays(today(), 5), reps:3 }; }); DB.ear = { sv:{ l:4, w:{} } }`);
  const len = J(`dictPick('sv').map(i => dictWords(i.target).length)`); assert.equal(len.length, 10); assert.ok(len.every(n => n >= 8 && n <= 12), len.join());
  const ids = J(`[0, 1].map(() => dictPick('sv').map(i => i.id))`); assert.equal(new Set(ids.flat()).size, 20);
  // Wer „de“ und „dem“ überhört, bekommt sie öfter. Mit festem Zufall: Die Anteile streuen (4,8 gegen 2,5 % im Mittel)
  const share = w => J(`(() => { DB.ear.sv.w = ${S(w)}; const orig = Math.random; let a = 7, n = 0; Math.random = () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296;
    try { for (let k = 0; k < 200; k++) dictPick('sv').forEach(i => { if (/(^| )dem? /i.test(i.target)) n++; }); } finally { Math.random = orig; } return n / 2000; })()`);
  const more = share({ dom:[30, 25], klein:[200, 4], voll:[400, 4], kurz:[100, 2], a:[50, 1] }), base = share({});
  assert.ok(more > base * 1.4, `${more} gegen ${base}`);
  const after = (l, trs) => J(`(() => { DB.ear = { sv:{ l:${l}, w:{} } }; const r = { lang:'sv', res:[{ ty:'dict' }] }; ${S(trs)}.forEach(tr => noteHeard('sv', tr.length, heardAt1(tr))); dictAfter(r); return [DB.ear.sv.l, r.dl || null, DB.ear.sv.p[0]]; })()`);
  assert.deepEqual(after(3, Array(8).fill('2222222')), [4, [3, 4], 0]); assert.deepEqual(after(5, Array(8).fill('2222222')), [5, null, 0]);
  assert.deepEqual(after(3, Array(8).fill('2220222')), [3, null, 0]); assert.deepEqual(after(3, Array(8).fill('2202002')), [2, [3, 2], 0]);
  // Im Tagwerk kommt ein Satz am Tag dazu: Es wird gesammelt, bis 40 Wörter zusammen sind
  assert.deepEqual(after(3, Array(3).fill('2222222')), [3, null, 21]);
});

// ----- Ein Satz im Tagwerk (seit 26.12.11) -----
const prep = (more = '') => `DB = freshDB(); DB.settings.niveau = 'fort'; S.lang = 'sv'; BANK.sv.forEach((i, k) => { if (k % 2 || i.target === 'Det är en svår fråga.') DB.st[i.id] = { ok:2, bad:0, alts:[], s:9, d:5, ivl:9, last:addDays(today(), -3), due:addDays(today(), k % 7 - 2), reps:4 }; }); ${more}`;
const daily = more => `(() => { ${prep(more)} return true; })()`;
test('Tagwerk: genau ein Diktat, an der Stelle der Übungsform, die am besten sitzt; ohne Stimme oder mit wenig Sätzen keins', () => {
  app.run(daily(`DB.gen = { time_sv:{ ok:20, bad:1, recent:Array(20).fill(1) }, trans_sv:{ ok:16, bad:4, recent:[...Array(16).fill(1), 0, 0, 0, 0] }, spot_sv:{ ok:14, bad:6, recent:[...Array(12).fill(1), ...Array(8).fill(0)] } };`));
  const P = J(`(() => { const p = dailyPlan('sv'); return { n:p.queue.length, gen:p.genN, lab:p.genLabels, dict:p.queue.filter(x => x.type === 'dict'), first:p.queue[0].type }; })()`);
  assert.equal(P.dict.length, 1); assert.equal(P.dict[0].id, undefined, 'der Satz kommt erst beim Start'); assert.equal(P.gen, 6); assert.equal(P.lab.at(-1), 'Diktat'); assert.notEqual(P.first, 'dict');
  assert.equal(J(`formOut(['spot_sv', 'trans_sv', 'time_sv'], 1)`), 'time_sv'); assert.equal(J(`formOut(['spot_sv', 'trans_sv', 'time_sv'], 5)`), 'trans_sv', 'jeden fünften Tag die zweitbeste');
  const q = J(`(() => { startRun('daily'); const r = S.run, d = r.queue.find(x => x.type === 'dict'); return { d, st:DB.st[d.id], twice:r.queue.filter(x => x.id === d.id).length, soon:addDays(today(), 3), run:DB.run.queue.find(x => x.type === 'dict').id }; })()`);
  assert.equal(q.twice, 1); assert.ok(q.st.due > q.soon, 'kein Satz, der bald wiederkommt'); assert.equal(q.run, q.d.id, 'gespeichert für die Pause'); assert.equal(q.d.alt.type, 'gen');
  app.run(daily(`Object.keys(DB.st).slice(15).forEach(k => delete DB.st[k]);`)); assert.equal(J(`dailyPlan('sv').queue.some(x => x.type === 'dict')`), false);
  const mute = loadApp(); mute.run(daily()); assert.equal(mute.run(`dailyPlan('sv').queue.some(x => x.type === 'dict')`), false);
});
const at = more => `(() => { ${prep()} const it = BANK.sv.find(i => i.target === 'Det är en svår fråga.'); S.view = 'run'; S.run = { kind:'daily', lang:'sv', queue:[{ type:'dict', id:it.id, alt:{ type:'gen', gen:'time_sv' } }, { type:'gen', gen:'genus_sv' }], idx:0, ok:0, bad:0, res:[], missed:[], secs:0, combo:0, best:0 }; prepCur(); ${more} })()`;
test('Tagwerk: spielt nur mit „Lösung vorlesen“ von selbst; „Ohne Ton“ macht die übliche Übung daraus, einen zweiten Versuch zur Lücke', () => {
  assert.deepEqual(J(at(`DB.settings.autoplay = true; const a = selfPlays(S.run, S.run.queue[0]); DB.settings.autoplay = false; return [a, selfPlays(S.run, S.run.queue[0]), selfPlays({ kind:'dict' }, S.run.queue[0])];`)), ['item', '', 'item']);
  assert.match(text(app.run(at(`return viewRun();`))), /0 av 5 ord Utan ljud/);
  assert.deepEqual(J(at(`goQuiet(S.run); return [S.run.queue[0].type, S.run.queue[0].gen, S.run.queue[0].data.kind, S.run.quiet, S.run.cur.state];`)), ['gen', 'time_sv', 'time', true, 'answer']);
  assert.deepEqual(J(at(`S.run.cur.input = 'zzz qqq'; check(); next(); const id = S.run.queue[2].id; S.run.cur = { state:'done', result:'ok', input:'' }; goQuiet(S.run); S.run.idx = 2; prepCur(); return [S.run.queue[2].type, S.run.queue[2].requeue, S.run.queue[2].id === id];`)), ['cloze', true, true]);
});
test('Tagwerk: am Rundenende steht das Diktat nur, wenn etwas fehlte; der Lernstand des Satzes bleibt', () => {
  const end = y => J(at(`const id = S.run.queue[0].id, st = JSON.stringify(DB.st[id]); S.run.cur.input = ${S(y)}; check(); while (S.run.cur.state === 'answer') { S.run.cur.input = 'zz'; check(); } next(); S.run.finished = true; S.run.miles = []; S.run.crossed = {}; S.view = 'runDone'; return { h:viewRunDone(), same:JSON.stringify(DB.st[id]) === st, rev:dayLog(today(), 'sv').rev || 0 }; `));
  const ok = end('det är en svår fråga'); assert.doesNotMatch(text(ok.h), /Diktat|Hörbild/); assert.ok(ok.same); assert.equal(ok.rev, 0);
  const bad = end('det är min svår fråga'); assert.match(text(bad.h), /Diktat Das ist eine schwierige Frage\./); assert.doesNotMatch(text(bad.h), /Hörbild|Was du überhörst|Weitere Fehler/); assert.ok(bad.same);
});
