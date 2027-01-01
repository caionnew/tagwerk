/* ---------- Was anders ist: deine Fassung gegen die richtige (seit 26.12.6) ---------- */
// Grundsatz: Die App rät nicht, warum ein Fehler passiert ist, und beschreibt nicht in Sätzen, was man schon sieht. Sie zeigt drei
// Dinge, die sie sicher weiß: die Stellen, die anders sind (gestrichen und grün), was die Wörter dort heißen oder welche Form sie
// haben (Wörterbuch und verbformen.js, darum für jede Fehlerart ohne eigenen Text), und die Regel zum Nachschlagen. Ein Satz
// Erklärung steht nur da, wenn er genau diese Stelle trifft. Bis 26.12.5 standen hier Sätze wie „Der knifflige Teil stimmt: „om“. Nur
// zwei Wörter sind anders: …“, die den Vergleich darüber wiederholten.

// „i morgon“ ist ein Wort (seit 26.12.35), sonst stand „hos annonsagenturen imorgon → på reklambyrån i morgon“ da, obwohl imorgon stimmt
const DIFF_ONE = /^(?:dag|morgon|går|kväll|morse|natt|stället)(?=$|[^\p{L}])/iu;
const diffKey = w => deacc(altKey(w)).replace(/^i /, 'i');
const diffWords = x => String(x || '').split(/\s+/).filter(w => wordCore(w)).reduce((a, w) => { if (a.length && /^i$/i.test(a[a.length - 1]) && DIFF_ONE.test(w)) a[a.length - 1] += ` ${w}`; else a.push(w); return a; }, []);
const cores = ws => ws.map(wordCore).join(' ');
// Stellen, an denen deine Antwort von der richtigen Fassung abweicht, von links nach rechts:
//   { m, w } deins und richtig (m leer: fehlt, w leer: zu viel), { order:[m, w] } dieselben Wörter in anderer Folge,
//   { move:x, order:… } ein Wort steht an anderer Stelle, order zeigt es mit seinen Nachbarn (barn ofta, hon ofta har).
//   aux: Danach folgt ein Supinum oder Partizip (hade … märkt).
function diffSpots(lang, input, best){
  const I = diffWords(input), B = diffWords(best);
  if (!I.length || !B.length) return [];
  const e = altEdits(B.map(diffKey), I.map(diffKey)).map(r => ({ a0:r.a0, a1:r.a1, b0:r.b0, b1:r.b1 }));
  // Zusammengesetzte Zeit mit etwas dazwischen (har vi åkt, åkte vi): Hilfsverb und Form zusammen gegen das eine Verb
  const split = splitTense(lang, I, B, e), low = x => deacc(x.toLowerCase());
  const pickW = (ws, a, b, no) => cores(ws.slice(a, b).filter((_, k) => !no.has(a + k)));
  const mine = r => pickW(I, r.b0, r.b1, split.i), want = r => pickW(B, r.a0, r.a1, split.b);
  const same = (x, y) => { const f = t => deacc(equiv(norm(t, lang), lang)); return !!x && !!y && f(x) === f(y); };
  /** @type {{ m?:string, w?:string, at?:number, in?:number, order?:string[], move?:string, aux?:boolean, I?:string[], B?:string[], pre?:string[], de?:string }[]} */
  const out = split.spot ? [split.spot] : [];
  const used = new Set();
  e.forEach((r, i) => {
    if (used.has(i)) return;
    const m = mine(r), w = want(r);
    if ((!m && !w) || same(m, w)) return;
    // Dieselben Wörter fehlen hier und stehen woanders (oder umgekehrt): kurze Strecke dazwischen als eine Stelle (jag går, går jag)
    const j = m && w ? -1 : e.findIndex((q, k) => k > i && !used.has(k) && (m ? !mine(q) && low(want(q)) === low(m) : !want(q) && low(mine(q)) === low(w)));
    if (j > 0) {
      used.add(j);
      const q = e[j], near = j === i + 1 && q.a1 - r.a0 <= 4 && q.b1 - r.b0 <= 4;
      if (near) { out.push({ order:[cores(I.slice(r.b0, q.b1)), cores(B.slice(r.a0, q.a1))] }); return; }
      const [x, y] = m ? [[r.b0, r.b1], [q.a0, q.a1]] : [[q.b0, q.b1], [r.a0, r.a1]], by = (W, r) => { const a = r[0], b = r[1], t = cores(W.slice(Math.max(0, a - 1), b + 1)); return t.length > 22 && a ? cores(W.slice(a - 1, b)) : t; };
      out.push({ move:want(r) || want(q), order:[by(I, x), by(B, y)] });
      return;
    }
    if (m && w && m.includes(' ') && low(m).split(' ').sort().join(' ') === low(w).split(' ').sort().join(' ')) { out.push({ order:[m, w] }); return; }
    out.push(...splitSpot(lang, { m, w, at:r.a0, in:r.b0, I, B, aux:hasParticiple(lang, B, r.a1) }));
  });
  // „är nu i pension“ statt „har nu gått i pension“: har gegen är, und gått fehlt. Beides zusammen ist eine Form (har … gått)
  joinTense(lang, out);
  // Etwas zu viel und gleich daneben etwas, das fehlt (finns till och med, också finns): ein Paar, wenn beides Inhalt trägt oder
  // dasselbe Wort ist
  for (let i = 0; i < out.length - 1; i++) {
    const x = out[i], y = out[i + 1], a = x.m && !x.w ? x : y.m && !y.w ? y : null, b = x.w && !x.m ? x : y.w && !y.m ? y : null;
    if (!a || !b || a === b || Math.abs(a.at - b.at) > 2) continue;
    const real = t => !thin(lang, t) || !!wordSense(lang, t).phrase;
    if ((real(a.m) && real(b.w)) || (!/\s/.test(a.m + b.w) && sameWord(lang, a.m, b.w))) out.splice(i, 2, Object.assign({}, b, { m:a.m, in:a.in }));
  }
  return out;
}
function joinTense(lang, out){
  for (const [k, o, p] of [['w', 'm', 'at'], ['m', 'w', 'in']]) for (let i = 0; i < out.length; i++) {
    const x = out[i], j = out.findIndex((y, n) => n !== i && y[k] && !y[o] && !y.order && y[p] > x[p] && y[p] - x[p] <= 3 && verbReadings(lang, y[k]).some(v => v.t === 'Supinum' || v.t === 'Partizip'));
    if (j < 0 || !x[k] || !x[o] || !AUX_TENSE[lang][x[k].toLowerCase()] || !verbReadings(lang, x[o]).length) continue;
    out[i] = Object.assign({}, x, { [k]:`${x[k]}${out[j][p] - x[p] > 1 ? ' …' : ''} ${out[j][k]}`, aux:false });
    out.splice(j, 1);
    return;
  }
}
// Kleine Wörter ohne eigene Bedeutung im Vergleich: „de fehlt“ statt „de fehlt (von, aus)“
const THIN = { sv:new Set('en ett den det de dem att som och man jag du han hon vi ni mig dig sig oss er'.split(' ')), es:new Set('el la los las lo le les un una unos unas me te se nos os que y e o u yo tú'.split(' ')) };
const thin = (lang, t) => PREPS[lang].has(String(t).toLowerCase()) || THIN[lang].has(String(t).toLowerCase());
// Die getrennte zusammengesetzte Zeit in einem der beiden Sätze: { spot, i, b } mit den Wörtern, die damit erklärt sind
function splitTense(lang, I, B, e){
  const off = (a, b) => e.flatMap(r => Array.from({ length:r[b] - r[a] }, (_, k) => r[a] + k)), di = off('b0', 'b1'), db = off('a0', 'a1');
  const find = (X, dx, Y, dy) => {
    for (const h of dx) for (const s of dx) {
      if (s < h + 2 || s > h + 3 || !AUX_TENSE[lang][wordCore(X[h]).toLowerCase()]) continue;
      const p = verbReadings(lang, wordCore(X[s])).find(x => x.t === 'Supinum' || x.t === 'Partizip');
      const y = p && dy.find(k => verbReadings(lang, wordCore(Y[k])).some(v => v.l === p.l && v.t !== 'Supinum' && v.t !== 'Partizip'));
      if (y != null) return { two:[h, s], one:y, text:`${wordCore(X[h])} … ${wordCore(X[s])}` };
    }
    return null;
  };
  const a = find(I, di, B, db);
  if (a) return { spot:{ m:a.text, w:wordCore(B[a.one]), at:a.one }, i:new Set(a.two), b:new Set([a.one]) };
  const b = find(B, db, I, di);
  if (b) return { spot:{ m:wordCore(I[b.one]), w:b.text, at:b.two[0] }, i:new Set([b.one]), b:new Set(b.two) };
  return { spot:null, i:new Set(), b:new Set() };
}
const hasParticiple = (lang, B, k) => B.slice(k, k + 3).some(w => verbReadings(lang, wordCore(w)).some(x => x.t === 'Supinum' || x.t === 'Partizip'));
// Eine Stelle mit mehreren Wörtern: andere Formen desselben Wortes als eigenes Paar (en ny, min nya), der Rest bleibt zusammen.
// Zusammengesetzte Zeiten (ringde, har ringt) und Wendungen des Wörterbuchs (till och med) bleiben ganz.
function splitSpot(lang, s){
  const M = s.m.split(' ').filter(Boolean), W = s.w.split(' ').filter(Boolean);
  if (!M.length || !W.length || M.length + W.length < 3) return [s];
  const a = wordSense(lang, s.m), b = wordSense(lang, s.w);
  if ((a.lemma && a.lemma === b.lemma) || a.phrase || b.phrase) return [s];
  // Zuerst dasselbe Wort in anderer Form, dann Wörter mit derselben Bedeutung (alltså, så nu: beides „also“, nu fehlt)
  for (const like of [(x, y) => sameWord(lang, x, y), (x, y) => !!sharedMean(lang, x, y)]) for (let i = 0; i < M.length; i++) for (let k = 0; k < W.length; k++) {
    if (thin(lang, M[i]) || thin(lang, W[k]) || !like(M[i], W[k])) continue;
    const part = (m, w, di, dk) => (m.length || w.length ? splitSpot(lang, Object.assign({}, s, { m:m.join(' '), w:w.join(' '), in:s.in + di, at:s.at + dk, aux:false })) : []);
    return [...part(M.slice(0, i), W.slice(0, k), 0, 0), ...(deacc(M[i].toLowerCase()) === deacc(W[k].toLowerCase()) ? [] : [Object.assign({}, s, { m:M[i], w:W[k], in:s.in + i, at:s.at + k })]), ...part(M.slice(i + 1), W.slice(k + 1), i + 1, k + 1)];
  }
  return [s];
}

// Lesarten eines Wortes als Verbform: [{ l:Grundform, t:Form, p:Person }], aus denselben Tabellen wie das Wörterbuch
const SV_GROUP = new Map();
const ES_TENSE_NAME = { pres:'Präsens', indef:'Indefinido', imp:'Imperfecto', subj:'Subjuntivo', fut:'Futur', cond:'Konditional', ra:'Imperfecto de subjuntivo', se:'Imperfecto de subjuntivo' };
function verbReadings(lang, word){
  const w = String(word || '').toLowerCase(), e = lookupWord(lang, w), l = String((e && !e.multi && e.l) || w).toLowerCase();
  if (!w) return [];
  if (lang === 'sv') {
    if (!SV_GROUP.size) GLOSS_VERBS.sv.forEach(([inf, g]) => SV_GROUP.set(inf, g));
    const c = SV_GROUP.has(l) ? svConj(l, SV_GROUP.get(l)) : null;
    if (!c) return [];
    const is = (list, t) => (list.includes(w) ? [{ l, t }] : []);
    return [].concat(is([l], 'Grundform'), is([c.pres], 'Präsens'), is(c.past, 'Präteritum'), is(c.sups || [c.sup], 'Supinum'), is(c.part, 'Partizip'), is(c.pass, 'Passiv'),
      is(c.passPast, 'Passiv, Präteritum'), is([c.passSup], 'Passiv, Supinum'), is([c.impv], 'Imperativ'));
  }
  const base = esVerbBase(l), out = [];
  if (!/(ar|er|ir|ír)$/.test(base) || !GLOSS_VERBS.es.some(v => v[0] === base)) return [];
  const c = esConj(base);
  if (w === base) out.push({ l:base, t:'Grundform' });
  ES_TENSES.forEach(t => (c[t] || []).forEach((f, p) => { if (f === w && !out.some(x => x.t === ES_TENSE_NAME[t] && x.p === p)) out.push({ l:base, t:ES_TENSE_NAME[t], p }); }));
  if (c.part === w) out.push({ l:base, t:'Partizip' });
  if (c.ger === w) out.push({ l:base, t:'Gerundium' });
  return out;
}
// Zusammengesetzte Zeit: Hilfsverb und Form dahinter (har ringt, hade inte sett, he visitado, se había ido)
const auxAll = (t, ws) => Object.fromEntries(ws.split(' ').map(w => [w, t]));
const AUX_TENSE = { sv:{ har:'Perfekt', hade:'Plusquamperfekt' }, es:Object.assign(auxAll('Perfecto', 'he has ha hemos habéis han'), auxAll('Pluscuamperfecto', 'había habías habíamos habíais habían'),
  auxAll('Konditional Perfekt', 'habría habrías habríamos habríais habrían'), auxAll('Futur Perfekt', 'habré habrás habrá habremos habréis habrán'), auxAll('Perfecto de subjuntivo', 'haya hayas hayamos hayáis hayan'),
  auxAll('Pluscuamperfecto de subjuntivo', 'hubiera hubieras hubiéramos hubierais hubieran hubiese hubieses hubiésemos hubieseis hubiesen')) };
// Bedeutung aus dem Wörterbuch für den Vergleich: die erste, ohne Wendungen und ohne Angaben zur Form (die stehen eigens da)
const FORM_NOTE = /\s*\((?=[^()]*(?:Präsens|Präteritum|Supinum|Partizip|Passiv|Imperativ|Indefinido|Imperfecto|Subjuntivo|Futur|Konditional|Gerundium|Infinitiv|Perfekt|Plusquamperfekt|Hilfsverb|t-Form))[^()]*\)/g;
const isNoun = t => /^((der|die|das) )?\p{Lu}/u.test(t);
function glossMean(lang, w, noun){
  let e = lookupWord(lang, w);
  // Schwedisches Adjektiv in einer Form, die nicht eigens dasteht (sköna, skönt): die Bedeutung der Grundform
  if (!e && lang === 'sv') { const b = lookupWord(lang, String(w).toLowerCase().replace(/[at]$/, '')); if (b && !b.multi && /^[a-zäöü]/.test(b.de || '') && !b.v) e = b; }
  if (!e || e.multi || !e.de) return '';
  // noun: lieber die Bedeutung als Nomen (mañana neben día: Morgen, nicht morgen)
  const segs = String(e.de).replace(FORM_NOTE, '').split(';').map(x => x.trim()).filter(x => x && !x.includes('=')).map(x => (isNoun(x) ? x.replace(/\s*\((en|ett)-Wort\)/, '') : x));
  let seg = (noun && segs.find(isNoun)) || segs[0] || '';
  // Kurz genug für eine Zeile: lange Zusätze in Klammern stehen beim Nachschlagen
  if (seg.length > 34) seg = seg.replace(/\s*\([^()]*\)/g, '');
  // Höchstens zwei Bedeutungen: Unter einem Wort ist nur eine halbe Zeile Platz
  if (seg.length > 22 && !/^(der|die|das),/.test(seg)) seg = seg.split(/,\s*(?![^()]*\))/).slice(0, 2).join(', ');
  const m = seg.match(/^(.*?) \(([^()]*)\)$/), le = m && e.l && lookupWord(lang, e.l);
  // „beginnt (beginnen)“: Die Grundform dahinter sagt nichts Neues
  return m && le && le.de && String(le.de).split(/[;,(]/)[0].trim() === m[2].split(',')[0].trim() ? m[1] : seg;
}
// Gemeinsame deutsche Bedeutung zweier Wörter (alltså und så: also), nicht bei kleinen Wörtern und Paaren, um die es in der Grammatik
// geht (sin und hennes heißen beide „ihr“, son und están beide „sind“)
function sharedMean(lang, x, y){
  if (thin(lang, x) || thin(lang, y) || setTopic(lang, x, y)) return '';
  const all = w => { const e = lookupWord(lang, w); return !e || e.multi || !e.de ? [] : String(e.de).replace(/\([^()]*\)/g, '').split(';').filter(t => !t.includes('=')).flatMap(t => t.split(',')).map(t => t.trim()).filter(Boolean); };
  const Y = all(y);
  return all(x).find(t => Y.includes(t)) || '';
}
// Welche Bedeutung eines Worts im deutschen Satz steht, wenn es nicht ohnehin die erste ist. Groß und klein zählt (Morgen, morgen), nur am Satzanfang nicht
function meantIn(lang, w, de){
  const e = de && !/\s/.test(w) && lookupWord(lang, w); if (!e || e.multi || !e.de) return '';
  const D = diffWords(de).map(wordCore), has = t => { const x = t.replace(/^(der|die|das) /, ''); return x.length > 3 && !/\s/.test(x) && D.some((d, k) => d === x || (!k && d.toLowerCase() === x)); };
  const segs = String(e.de).replace(FORM_NOTE, '').replace(/\s*\([^()]*\)/g, '').split(';').map(x => x.trim()).filter(x => x && !x.includes('='));
  return segs.flatMap(x => x.split(',').map(y => y.trim())).find(has) || '';
}
// Was das Wörterbuch über eine Stelle weiß: de Bedeutung, lemma und forms bei Verben, phrase: eine Wendung
function wordSense(lang, text, aux){
  const ws = String(text || '').split(' ').filter(w => w && w !== '…'), last = ws[ws.length - 1] || '';
  if (!ws.length) return { de:'', forms:[] };
  if (ws.length === 1) {
    const f = verbReadings(lang, last), t = aux && AUX_TENSE[lang][last.toLowerCase()];
    return { de:glossMean(lang, last), lemma:lemmaOf(lang, last) || '', forms:t ? [{ l:f[0] && f[0].l, t }] : f };
  }
  const core = lang === 'es' && /^(me|te|se|nos|os)$/i.test(ws[0]) ? ws.slice(1) : ws, t = AUX_TENSE[lang][(core[0] || '').toLowerCase()];
  const part = t && core.length <= 3 ? verbReadings(lang, last).find(x => x.t === 'Supinum' || x.t === 'Partizip') : null;
  if (part) return { de:glossMean(lang, part.l), lemma:deacc(part.l), forms:[{ l:part.l, t }] };
  const ph = phraseAt(lang, ws, 0);
  if (ph && ph.text.split(' ').length === ws.length) return { de:ph.de, forms:[], phrase:true };
  if (core.length === 1) { const r = lookupWord('es', esVerbBase(lemmaOf('es', last) || last) + 'se'); return { de:r && r.de ? r.de.replace(FORM_NOTE, '').split(';')[0].trim() : '', lemma:lemmaOf('es', last) || '', forms:verbReadings('es', last) }; }
  return { de:'', forms:[] };
}
// Infinitiv oder Mehrzahl, die gleich aussieht (bleiben übrig)
const isInf = t => { const x = String(t).replace(/\s*\([^()]*\)/g, '').split(',')[0]; return /(en|ern|eln|sein|tun)$/.test(x) || /^\S+en /.test(x); };
const infMean = (lang, l) => { const t = glossMean(lang, l); return isInf(t) ? t : ''; };
// Paare, bei denen das Wörterbuch den Unterschied nicht sagt: Zeitangaben (i två veckor, om två veckor), hasta und para, die Verben für
// „werden“. Nur, was unabhängig vom Satz stimmt.
const SV_TPREP = { i:'Dauer', om:'von jetzt an', på:'nach ‹inte› oder ‹första gången›', efter:'nach', under:'während', sedan:'seit' };
const SV_SPAN = /^(år|månad(er)?|veck(a|or)|dag(ar)?|timm(e|ar)|minut(er)?|sekund(er)?)$/, SV_JAHRZEIT = '(vinter|vintern|sommar|sommaren|höst|hösten|vår|våren)';
const SV_DETS = ['en ett', 'min mitt mina', 'din ditt dina', 'vår vårt våra', 'er ert era', 'denna detta dessa', 'ingen inget inga', 'vilken vilket vilka', 'annan annat andra', 'sådan sådant sådana', 'egen eget egna'].map(x => x.split(' '));
const ES_BECOME = { ponerse:'kurz: Gefühl, Aussehen', volverse:'bleibend: Charakter', hacerse:'allmählich: Beruf, Zeit', quedarse:'als Folge, oft ein Verlust', convertirse:'mit ‹en› vor einem Nomen' };
// Vergleichen (seit 26.12.43): Im Vergleich heißen kleine Wörter etwas anderes als sonst (än als statt noch, que als statt dass)
const CMP_SV = { 'som/än':{ som:'wie', än:'als' }, 'fler/mer':{ mer:'bei Mengen', fler:'was man zählt' }, 'färre/mindre':{ mindre:'bei Mengen; kleiner', färre:'was man zählt' }, 'flest/mest':{ mest:'bei Mengen', flest:'was man zählt' } };
const CMP_ES = /^(más|menos|mejor|peor|mayor|menor|tan|tant[oa]s?|mism[oa]s?|igual|inferior(es)?|superior(es)?|prefier\p{L}*|prefer\p{L}*)$/iu;
function comparePair(lang, m, w, s){
  const at = t => ({ m:t[m], w:t[w] }), out = t => { const x = at(t); return x.m && x.w ? [x.m, x.w] : null; }, key = [m, w].sort().join('/');
  if (lang === 'sv') return CMP_SV[key] ? out(CMP_SV[key]) : null;
  const B = (s.pre || []).concat((s.B || []).slice(0, s.at == null ? 0 : s.at)).map(x => wordCore(x).toLowerCase()).filter(x => CMP_ES.test(x)), head = B[B.length - 1] || '';
  if (!head) return null;
  if (key === 'como/que') return /^(mism|igual)/.test(head) ? out({ como:'wie, nach ‹tan›', que:`wie, nach ‹${head}›` }) : out({ como:'wie', que:/^tan/.test(head) ? 'als; so …, dass' : 'als' });
  if (key === 'de/que' && /^(más|menos)$/.test(head)) return out({ que:'als', de:'als, vor Zahlen' });
  if (key === 'a/que' && /^(inferior|superior|pref)/.test(head)) return out({ que:'als, nach ‹más›', a:`als, nach ‹${/^pref/.test(head) ? 'preferir' : head}›` });
  return null;
}
function knownPair(lang, s){
  const m = String(s.m).toLowerCase(), w = String(s.w).toLowerCase();
  const cmp = comparePair(lang, m, w, s);
  if (cmp) return cmp;
  if (lang === 'sv') {
    const det = SV_DETS.find(g => g.includes(m) && g.includes(w));
    if (det && m !== w) return [m, w].map(x => ['en-Wort', 'ett-Wort', 'Plural'][det.indexOf(x)]);
    const season = t => { const x = t.match(new RegExp(`^(i|på) ${SV_JAHRZEIT}$`)); return x && (x[1] === 'i' ? 'dieses Jahr' : 'jedes Jahr'); };
    if (season(m) && season(w)) return [season(m), season(w)];
    if (!s.B || s.at == null) return null;
    const next = s.B.slice(s.at + 1, s.at + 4).map(x => wordCore(x).toLowerCase());
    if ([m, w].sort().join() === 'i,på' && next[0] === 'helgen') return m === 'i' ? ['dieses Wochenende', 'an Wochenenden'] : ['an Wochenenden', 'dieses Wochenende'];
    if (SV_TPREP[m] && SV_TPREP[w] && next.some(x => SV_SPAN.test(x))) return [SV_TPREP[m], SV_TPREP[w]];
    if (/^(sedan|så länge)$/.test(m) && /^(sedan|så länge)$/.test(w)) return m === 'sedan' ? ['seit', 'solange'] : ['solange', 'seit'];
    // någon und något: vor einem Nomen das Genus, allein jemand und etwas
    if (/^(någon|något)$/.test(m) && /^(någon|något)$/.test(w)) { const n = lookupWord('sv', next[0] || ''), alone = !n || !/^((der|die|das) )?\p{L}/u.test(n.de || '') || !(isNoun(n.de) || svAdjBase(next[0])); const l = t => (alone ? (t === 'någon' ? 'jemand' : 'etwas') : t === 'någon' ? 'en-Wort' : 'ett-Wort'); return [l(m), l(w)]; }
    return null;
  }
  if ([m, w].sort().join() === 'hasta,para') return m === 'hasta' ? ['bis dahin durchgehend', 'spätestens bis'] : ['spätestens bis', 'bis dahin durchgehend'];
  // se puso, se hizo: „werden“ mit verschiedenen Verben
  const refl = (t, ws, k) => { const p = t.split(' '), v = verbReadings('es', p[p.length - 1])[0]; return v && (/^(me|te|se|nos|os)$/.test(p[0]) || (ws && /^(me|te|se|nos|os)$/i.test(wordCore(ws[k - 1] || '')))) ? ES_BECOME[`${v.l}se`] : ''; };
  const x = refl(m, s.I, s.in), y = refl(w, s.B, s.at);
  return x && y && x !== y ? [x, y] : null;
}
// Schwedisches Adjektiv in zwei Formen (hög, höga; tidig, tidigt; hatat, hatad): womit es jeweils steht. Grundform, wenn beide Wörter
// ihre Grundform, t-Form oder a-Form sind und das Wörterbuch eines davon als Adjektiv kennt
const svAForms = b => [b + 'a', b.replace(/([^aeiouyåäö])\1?[ea]([lnr])$/, '$1$2a'), /ad$/.test(b) ? b + 'e' : '', /[aeiouyåäö][mn]$/.test(b) ? b + b.slice(-1) + 'a' : ''].filter(Boolean);
const svAdjKnown = w => { const e = lookupWord('sv', w); return !!(e && !e.multi && /^(?!(?:der|die|das) )[a-zäöü]/.test(e.de || '') && !verbReadings('sv', w).some(x => x.t !== 'Partizip' && x.t !== 'Supinum') && !SV_ADV.test(w)); };
const svAdjBase = w => (w && svAdjKnown(w) ? w : '');
function svAdjPair(s){
  const m = String(s.m).toLowerCase(), w = String(s.w).toLowerCase();
  if (/\s/.test(m + w) || m === w || thin('sv', m) || thin('sv', w)) return null;
  if (![m, w].every(x => !verbReadings('sv', x).some(v => v.t !== 'Partizip' && v.t !== 'Supinum')) || !(svAdjKnown(m) || svAdjKnown(w))) return null;
  const form = (b, x) => (x === b ? 0 : x === svTForm(b) ? 1 : svAForms(b).includes(x) ? 2 : -1);
  // Übersetzt das Wörterbuch sie verschieden (lång, långt: lang, weit), sagt das mehr
  const de = x => (svAdjKnown(x) ? glossMean('sv', x).replace(/[,(].*$/, '').trim() : ''), dm = de(m), dw = de(w);
  if (dm && dw && dm !== dw) return null;
  const base = [m, w, m.slice(0, -1), w.slice(0, -1)].find(b => b.length > 1 && form(b, m) >= 0 && form(b, w) >= 0);
  if (!base || form(base, m) === form(base, w)) return null;
  const adv = ![s.B && s.B[s.at - 1], s.I && s.I[s.in - 1]].some(x => x && SV_COPULA.test(wordCore(x).toLowerCase())) && !/[dn]$/.test(base) && !isNoun((lookupWord('sv', s.B ? wordCore(s.B[s.at + 1] || '') : '') || {}).de || '');
  return [m, w].map(x => [svTForm(base) === base ? 'Singular' : 'en-Wort', adv ? 'ett-Wort oder Adverb' : 'ett-Wort', 'Plural, bestimmte Form'][form(base, x)]);
}
const ES_GN_SHORT = { 'männliche Form':'männlich', 'weibliche Form':'weiblich', 'männlicher Plural':'männlich, Plural', 'weiblicher Plural':'weiblich, Plural' };
const PREPS = { sv:new Set('i på om till med av för från ur ut in hos vid efter före under över mellan utan mot emot inför åt'.split(' ')), es:new Set('a de del al con por para sin sobre entre desde hasta hacia en'.split(' ')) };
// Beschriftung eines Paars: [deins, richtig]. Dasselbe Verb: die Formen; dasselbe Adjektiv: Geschlecht und Zahl; sonst die
// Bedeutungen. null, wenn sich nichts Unterscheidendes sagen lässt (dann reicht, was gestrichen und grün ist).
function pairLabels(lang, s){
  const own = knownPair(lang, s) || (lang === 'sv' ? svAdjPair(s) : null);
  if (own) return own;
  const a = wordSense(lang, s.m, s.aux), b = wordSense(lang, s.w, s.aux);
  const verb = a.forms.length && b.forms.length && a.forms.some(x => b.forms.some(y => x.l === y.l));
  if (verb) {
    const only = (X, Y) => X.filter(x => !Y.some(y => y.t === x.t && y.p === x.p));
    const fa = only(a.forms, b.forms), fb = only(b.forms, a.forms);
    if (!fa.length || !fb.length) return null;
    // Gleiche Zeit, andere Person; sonst andere Zeit, am liebsten in derselben Person
    const pers = fa.flatMap(x => fb.filter(y => y.t === x.t && x.p != null && y.p != null).map(y => [ES_PERS6[x.p], ES_PERS6[y.p]]))[0];
    if (pers) return pers;
    const y = fb[0], x = fa.find(z => z.p === y.p) || fa[0];
    if (x.t === y.t) return null;
    // Gegen den Subjuntivo heißt das Präsens Indikativ, wie in der Regel
    return [x.t, y.t].map((t, _, l) => (t === 'Präsens' && l.includes('Subjuntivo') ? 'Indikativ' : t));
  }
  const gn = lang === 'es' && esGenderNum(s.m, s.w);
  if (gn && ((a.lemma && a.lemma === b.lemma) || (thin(lang, s.m) && thin(lang, s.w)))) {
    const l = gn.map(x => ES_GN_SHORT[x]), sex = l.map(x => x.split(',')[0]);
    return sex[0] === sex[1] ? l.map(x => (x.includes('Plural') ? 'Plural' : 'Singular')) : l;
  }
  // Präpositionen haben je nach Verb eine andere Bedeutung, Relativ- und Objektpronomen je nach Satz: „in“ gegen „auf“ oder „was“ gegen
  // „welches“ erklärte nichts, die Regel schon. ser und estar heißen beide „sein“: der Unterschied dazu
  const set = setTopic(lang, s.m, s.w);
  if (['relativ', 'pronombres', 'porpara'].includes(set)) return null;
  if (set === 'serestar') { const l = ['von ser', 'von estar (Zustand, Ort)']; return /^est/.test(deacc(s.w.toLowerCase())) ? l : l.reverse(); }
  if (PREPS[lang].has(s.m.toLowerCase()) && PREPS[lang].has(s.w.toLowerCase())) return null;
  // Steht das Wort im Satz in einer Wendung (se puso a = anfangen zu), zählt deren Bedeutung
  const inPhrase = (ws, k, t) => { if (/\s/.test(t) || k == null || !ws) return ''; const p = phraseAt(lang, ws, k); return !p ? '' : p.de.length + p.text.length > 38 ? p.de : `${p.de} (${p.text})`; };
  const form = !/\s/.test(s.m + s.w) && sameWord(lang, s.m, s.w), pa = form ? '' : inPhrase(s.I, s.in, s.m), pb = form ? '' : inPhrase(s.B, s.at, s.w);
  // Spanisch mit se davor (se echó, se puso) heißt oft etwas anderes als das Verb allein (warf, stellte): dann die Bedeutung mit se oder keine
  if (lang === 'es') for (const [x, ws, k] of [[a, s.I, s.in], [b, s.B, s.at]]) {
    if (!x.forms.length || !ws || !/^(me|te|se|nos|os)$/i.test(wordCore(ws[k - 1] || ''))) continue;
    const e = GLOSS.es[`${x.forms[0].l}se`]; x.de = e && e.de ? e.de.replace(FORM_NOTE, '').split(';')[0].trim() : '';
  }
  // Dieselbe Bedeutung: Dann sagt nur das Übrige etwas (sin, sitt: eigener, en-Wort und eigenes, ett-Wort), sonst genau das
  const shared = !pa && !pb && !/\s/.test(s.m + s.w) && !form && sharedMean(lang, s.m, s.w);
  if (shared) return ['', `heißt beides „${shared}“`];
  // Steht eine der Bedeutungen im deutschen Satz (Wie spät …: ‹tarde› = spät; Nachmittag), ist diese gemeint (seit 26.12.71)
  const meant = (p, x, w) => { const t = p || x.forms.length ? '' : meantIn(lang, w, s.de); return t && !diffWords(x.de).some(y => wordCore(y) === t.replace(/^(der|die|das) /, '')) ? t : ''; };
  const ga = meant(pa, a, s.m), gb = meant(pb, b, s.w);
  let da = pa || ga || a.de, db = pb || gb || b.de;
  if (!da || (s.w && !db)) return null;
  // Ein Nomen gegen etwas anderes heißt meist: Das Wörterbuch kennt die Form nur als Nomen (suelo: der Boden, nicht von soler)
  if (isNoun(da) !== isNoun(db) && !((pa || pb).includes('(') && isNoun(a.de) === isNoun(b.de))) {
    const x = isNoun(da) ? s.w : s.m, t = !/\s/.test(x) && glossMean(lang, x, true);
    if (!t || !isNoun(t)) return null;
    if (isNoun(da)) db = t; else da = t;
  }
  // Schwedisches Nomen mit und ohne Endung (hotell, hotellet), im Wörterbuch gleich übersetzt: Hotel und das Hotel
  if (lang === 'sv' && form && da === db && isNoun(da)) { const bare = da.replace(/(^|, )(der|die|das) /g, '$1'); return s.m.length < s.w.length ? [bare, db] : [da, bare]; }
  const rest = t => (t.match(/^(.*?) \((.*)\)$/) || [t, t, '']), [, ma, ra] = rest(da), [, mb, rb] = rest(db);
  if (ma === mb && !pa && !pb) { if (!ra || !rb) return !ra && !rb ? ['', `heißt beides „${ma}“`] : [da, db]; return [ra, rb]; }
  // Zwei Verben, dazu in verschiedener Form (samla, plockar): die Form dahinter, sonst liest man den Unterschied nur am Deutschen ab
  const fa = a.forms.map(x => x.t), fb = b.forms.map(x => x.t);
  // Beide im Infinitiv, wenn eins so dasteht oder die Form dahinter kommt (är, har … gått: sein, Präsens und gehen, Perfekt)
  const diff = !pa && !pb && fa.length && fb.length && !fa.some(t => fb.includes(t));
  if (!pa && !pb && a.forms.length && b.forms.length && (diff || isInf(da) !== isInf(db))) { const x = infMean(lang, a.forms[0].l), y = infMean(lang, b.forms[0].l); if (x && y) { da = x; db = y; } }
  const first = t => t.replace(/,(?![^()]*\)).*$/, '');
  return diff ? [`${first(da)}, ${fa[0]}`, `${first(db)}, ${fb[0]}`] : [da, db];
}
// Zeilen für den Vergleich, höchstens drei Stellen: [Art, Wort, Beschriftung]; m deins, w richtig. Ab vier Stellen ist der Satz ein
// anderer, dann sagt die Lösung mehr als eine Liste. bare: auch Paare, über die sich nichts sagen lässt (a → en); bei Lücken nicht, dort
// stehen beide schon nebeneinander im Satz.
function diffRows(lang, spots, bare){
  if (!spots.length || spots.length > 3) return [];
  // Ohne Beschriftung nur kurze Stellen: Stand statt des Satzes etwas ganz anderes da, wiederholte das Paar die Lösung
  const small = s => [s.m, s.w].every(t => t.split(' ').length < 5) && s.w.split(' ').length < (s.B || []).length * 0.6;
  return spots.map(s => {
    if (s.order) return [['m', s.order[0], ''], ['w', s.order[1], s.move ? 'andere Stelle' : 'andere Reihenfolge']];
    if (!s.w) { const d = thin(lang, s.m) ? '' : wordSense(lang, s.m).de; return [['m', s.m, `zu viel${d ? ` (${d})` : ''}`]]; }
    if (!s.m) { const d = thin(lang, s.w) ? '' : wordSense(lang, s.w).de; return [['w', s.w, `fehlt${d ? ` (${d})` : ''}`]]; }
    const l = pairLabels(lang, s);
    return !l && !(bare && small(s)) ? [] : [['m', s.m, l ? l[0] : ''], ['w', s.w, l ? l[1] : '']];
  }).filter(g => g.length);
}
// Dein Wort, Pfeil, das richtige; unter jedem, was es heißt oder welche Form es ist (seit 26.12.22, deine Wahl unter drei Entwürfen;
// vorher eine Liste mit zwei Zeilen je Paar). Mehrere Stellen stehen in einem Raster. Fehlt ein Wort oder ist eins zu viel, steht an
// seiner Stelle ein leeres Feld. Lange Wörter (Zahlen, zwei halbe Sätze) untereinander: Nebeneinander brächen sie mitten im Wort um.
const cmpLong = t => t.length > 22 || t.split(' ').some(w => w.length > 13);
function diffRowsHtml(groups, lang){
  if (!groups.length) return '';
  const dt = (k, t) => (t ? `<dt class="${k === 'm' ? 'w-extra' : 'w-fix'}" lang="${lang}">${k === 'm' ? esc(t) : linkWords(t, lang)}</dt>` : '<dt class="slot"></dt>'), dd = t => (t ? `<dd>${esc(t).replace(TL_MARK, (_, x) => `<span class="tlw" lang="${lang}">${x}</span>`)}</dd>` : '');
  return `<dl class="cmp">${groups.map(g => {
    const [k, t, d] = g[0], one = g.length === 1 && String(d).match(/^(fehlt|zu viel)(?: \((.*)\))?$/), more = one ? one[2] || '' : d;
    const [m, w] = g.length > 1 ? [g[0].slice(1), g[1].slice(1)] : k === 'm' ? [[t, more], ['', one ? one[1] : '']] : [['', one ? one[1] : ''], [t, more]];
    const long = cmpLong(m[0]) || cmpLong(w[0]) ? ' long' : '';
    return `<div class="cm${long}">${dt('m', m[0])}${dd(m[1])}</div><div class="cw${long}">${dt('w', w[0])}${dd(w[1])}</div>`;
  }).join('')}</dl>`;
}

// Zu welchem Thema gehört der Fehler? Nur, was an den Wörtern sicher zu sehen ist (sin gegen hennes, dasselbe Verb in anderer Zeit,
// Wortstellung); sonst '' und die Regel des Satzes gilt. Beispiel: „Sin debattartikel väckte …“ übt „väcka uppmärksamhet“, der Fehler
// ist aber sin/hennes. Gezählt wird weiter beim Thema des Satzes (recordAnswer).
const TOPIC_SETS = {
  sv:[['sin', ['sin', 'sitt', 'sina'], ['hans', 'hennes', 'deras', 'dess', 'sin', 'sitt', 'sina']], ['genus', ['en', 'ett'], ['en', 'ett']],
    ['relativ', ['som', 'vilket', 'vilken', 'vilka', 'vars', 'vad', 'där', 'dit'], ['som', 'vilket', 'vilken', 'vilka', 'vars', 'där', 'dit']],
    ['framtid', ['ska', 'skulle', 'måste', 'behöver', 'får', 'kommer att'], ['ska', 'måste', 'behöver', 'får', 'kommer att']]],
  es:[['porpara', ['por', 'para'], ['por', 'para']], ['relativ', ['que', 'quien', 'quienes', 'cual', 'cuyo', 'cuya', 'cuyos', 'cuyas', 'donde', 'lo que'], ['quien', 'quienes', 'cuyo', 'cuya', 'cuyos', 'cuyas', 'donde', 'lo que']],
    ['pronombres', ['lo', 'la', 'los', 'las', 'le', 'les', 'se'], ['lo', 'le', 'les', 'se']]]
};
const setTopic = (lang, x, y) => { const m = String(x).toLowerCase(), w = String(y).toLowerCase(), hit = TOPIC_SETS[lang].find(([, a, b]) => (a.includes(m) && b.includes(w)) || (b.includes(m) && a.includes(w)));
  if (hit) return hit[0];
  if (lang !== 'es') return '';
  const of = (z, inf) => { const c = esConj(inf); return z === inf || ES_TENSES.some(t => c[t].includes(z)); };
  return (of(m, 'ser') && of(w, 'estar')) || (of(m, 'estar') && of(w, 'ser')) ? 'serestar' : ''; };
const TENSE_TOPIC = {
  sv:[['tempus', 'Präteritum', 'Perfekt'], ['tempus', 'Präteritum', 'Plusquamperfekt'], ['tempus', 'Perfekt', 'Plusquamperfekt'], ['tempus', 'Präsens', 'Perfekt'], ['passiv', 'Passiv', 'Präsens'], ['passiv', 'Passiv, Präteritum', 'Präteritum']],
  es:[['perfecto', 'Indefinido', 'Perfecto'], ['pasado', 'Indefinido', 'Imperfecto'], ['subjuntivo', 'Subjuntivo', 'Indikativ'], ['subjuntivo', 'Subjuntivo', 'Futur'], ['condicional', 'Konditional', 'Imperfecto de subjuntivo'], ['condicional', 'Konditional', 'Imperfecto'], ['condicional', 'Konditional Perfekt', 'Pluscuamperfecto de subjuntivo'], ['subjuntivo', 'Perfecto de subjuntivo', 'Perfecto'], ['subjuntivo', 'Pluscuamperfecto de subjuntivo', 'Pluscuamperfecto'], ['subjuntivo', 'Imperfecto de subjuntivo', 'Subjuntivo'], ['subjuntivo', 'Imperfecto de subjuntivo', 'Imperfecto'], ['subjuntivo', 'Imperfecto de subjuntivo', 'Indefinido']]
};
const SV_ADV = /^(inte|aldrig|alltid|ofta|redan|kanske|verkligen|ännu|sällan)$/;
function spotTopic(lang, s, best){
  const low = x => String(x || '').toLowerCase();
  if (s.order || s.move) {
    if (lang !== 'sv') return '';
    const ws = low(s.move || s.order[1]).split(' '), B = diffWords(best).map(altKey);
    const adv = ws.find(w => SV_ADV.test(w));
    if (adv) { const k = B.indexOf(adv); return B.slice(Math.max(0, k - 5), k).some(w => SV_SUB.test(w)) ? 'bisats' : 'inversion'; }
    return ws.some(w => verbReadings('sv', w).some(x => /^(Präsens|Präteritum)$/.test(x.t))) ? 'inversion' : '';
  }
  if (!s.m || !s.w) return '';
  if (comparePair(lang, low(s.m), low(s.w), s) || [s.m, s.w].some(x => /\((Komparativ|Superlativ)/.test((lookupWord(lang, low(x)) || {}).de || ''))) return 'vergleich';
  const set = setTopic(lang, s.m, s.w);
  if (set) return set;
  const l = pairLabels(lang, s);
  if (!Array.isArray(l)) return '';
  const t = TENSE_TOPIC[lang].find(([, x, y]) => (l[0] === x && l[1] === y) || (l[0] === y && l[1] === x));
  if (t) return t[0];
  if (lang === 'es') return Object.values(ES_GN_SHORT).concat('Singular', 'Plural').includes(l[0]) ? 'concord' : ES_PERS6.includes(l[0]) ? 'konjugation' : '';
  // Dasselbe Adjektiv in anderer Endung (stor, stort, stora): im Wörterbuch deutsch klein geschrieben, kein Verb
  const base = lookupWord('sv', lemmaOf('sv', s.w) || s.w);
  return sameWord('sv', s.m, s.w) && base && /^[a-zäöü]/.test(base.de) && !verbReadings('sv', s.w).length ? 'species' : '';
}

// Alles, was Rückmeldung und Rundenende über eine Antwort sagen: spots und rows (Vergleich), why (eine Erklärung oder ''), topic (Thema
// der Regel oder ''), own (die Regel gehört zum Satz). Rechnet aus Aufgabe, Eingabe und Lösung, darum auch bei gespeicherten Ständen.
// Falsche oder fehlende Präposition neben einem Wort, zu dem sie fest gehört (renunciaran de statt a): die Verbindung aus dem Wörterbuch,
// in derselben Schreibweise wie in den Erklärungen (verzichten auf = renunciar a)
function prepPhrase(lang, spots){
  for (const s of spots) {
    if (!s.w || !s.B || s.at == null || !PREPS[lang].has(s.w.toLowerCase()) || (s.m && !PREPS[lang].has(s.m.toLowerCase()))) continue;
    const plain = w => (lang === 'es' ? w.replace(/^(a|de)l$/i, '$1') : w), prep = plain(s.w).toLowerCase(), ends = p => !!p && p.text.split(' ').pop().toLowerCase() === prep;
    // Spanisch mit se davor (se olvidó del): die Wendung des Verbs mit se (olvidarse de), wo das Wörterbuch sie hat
    const k = lang === 'es' ? [1, 2, 3].map(n => s.at - n).find(i => i > 0 && /^(me|te|se|nos|os)$/i.test(wordCore(s.B[i - 1]))) : 0, l = k ? lookupWord('es', wordCore(s.B[k])) : null, v = l && l.l ? l.l.replace(/se$/, '') : '';
    const refl = v ? [v, `${v}se`].flatMap(x => (GLOSS.es[x] ? phrasesIn(GLOSS.es[x].de) : [])).find(p => p.text === `${v}se ${prep}`) : null;
    const p = refl || phraseAt(lang, s.B.map(plain), s.at);
    if (!ends(p)) continue;
    // „resistir a = mit se: sich sträuben zu“ steht hier als resistirse a
    return /^mit se: /.test(p.de) ? `${p.de.slice(8)} = ${p.text.replace(/^\S+/, x => `${x}se`)}.` : `${p.de} = ${p.text}.`;
  }
  return '';
}
function fixInfo(lang, ex, c){
  const d = ex.type === 'gen' ? ex.data : null, item = ex.id ? itemById(ex.id) : null, bad = c.result === 'bad';
  const gap = ex.type === 'cloze' || !!(d && d.gap), typed = gap || ex.type === 'free' || !!(d && (!d.kind || d.kind === 'trans'));
  const want = ex.type === 'cloze' ? clozeFix(ex, c) || clozeOf(ex).gap : c.best || (d && d.answers && d.answers[0]) || '';
  const norm0 = !!(c.why && c.why.kind === 'norm');
  const spots = typed && !c.gaveUp && !norm0 && c.input && (bad || (c.why && c.why.kind === 'vocab')) ? diffSpots(lang, c.input, want) : [];
  spots.forEach(x => { x.de = d ? d.deLine || '' : item ? item.de : ''; });
  // Lücke: die Wörter davor, für Wörter, die im Vergleich etwas anderes heißen (comparePair)
  if (gap && spots.length) { const cz = d ? { target:d.prompt || '', pos:String(d.prompt || '').indexOf('___') } : clozeOf(ex); if (cz.pos > 0) spots.forEach(x => { x.pre = diffWords(cz.target.slice(0, cz.pos)); }); }
  // Umbauen: Fehlt eine geprüfte Anpassung, liegt der Fehler dort, und ihr Thema geht dem der Aufgabe vor (seit 26.12.7)
  const part = c.partTrap && trapMeta(lang, c.partTrap) ? c.partTrap : '';
  const own = part || (d ? (d.trap && trapMeta(lang, d.trap) ? d.trap : (TRAPS[lang].find(t => t.gen === ex.gen) || {}).id || '') : item && !['eigene', 'lesen'].includes(item.trap) ? item.trap : '');
  const found = bad ? spots.length <= 3 && spots.map(s => spotTopic(lang, s, want)).find(Boolean) : '';
  const named = c.refl && !c.kollok ? c.refl : '';
  const byName = !named ? '' : lang === 'sv' ? (/^„[^“]+“ ist ein (en|ett)-Wort: (en|ett) /.test(named) ? 'genus' : /^Beim Alter/.test(named) ? '' : 'species') : c.cond ? 'condicional' : /fehlt: /.test(named) ? 'reflexivo' : '';
  // Lag der Fehler im geprüften Teil? Sonst gehört die Erklärung des Satzes nicht dazu, außer sie nennt dein Wort (täcka heißt zudecken)
  // Steht darunter die geübte Form (aimFor), gehört die Erklärung dazu: Sie sagt, was sie heißt
  const outside = !c.aim && !part && !!(!!c.keyOk || !!c.posOk || (c.kind === 'vocab' && !c.vocabTopic) || c.kind === 'spell');
  const note = d ? d.note || '' : noteOf(item) || (item && trapMeta(lang, item.trap) ? trapMeta(lang, item.trap).short : '') || '';
  // Aus der Erklärung nur die Sätze, die eines der Wörter nennen (täcka heißt zudecken), nicht die zur richtigen Stelle
  const words = spots.flatMap(s => [s.m, s.w]).flatMap(x => String(x || '').split(/\s*…\s*/)).filter(x => x && !thin(lang, x) && (x.length >= 4 || !isFunc(lang, x.toLowerCase()))).map(x => x.toLowerCase())
    // Lange Wörter auch in der Grundform: Die Erklärung sagt reklambyrå, im Satz steht reklambyrån (seit 26.12.35)
    .flatMap(x => { const e = x.length >= 7 && !/ /.test(x) ? lookupWord(lang, x) : null; return e && e.l && e.l.length >= 6 ? [x, e.l.toLowerCase()] : [x]; });
  const inBrackets = t => t.split('(').length > t.split(')').length;
  const S0 = note.split(' ').reduce((a, w) => { const l = a.length - 1; if (l >= 0 && (!endsSentence(a[l]) || inBrackets(a[l]) || a[l].endsWith('…') || /(^| )(ugs|bzw|etw|jmd|z|B)\.$/.test(a[l]))) a[l] += ` ${w}`; else a.push(w); return a; }, []);
  // Nur eine andere Form desselben Worts (kläderna statt kläder): Dann reicht es nicht, dass das Wort in einem Beispiel zu etwas anderem
  // vorkommt (sin systers kläder erklärt sin). Der Satz muss deine Form nennen oder die richtige für sich (seit 26.12.62; im Backup vom
  // 23.12. lag die Erklärung so bei 4 von 96 falschen Übersetzungen daneben)
  const formOnly = spots.length > 0 && spots.every(s => s.m && s.w && !/\s/.test(s.m + s.w) && sameWord(lang, s.m, s.w)), mineW = spots.map(s => String(s.m || '').toLowerCase());
  const names = t => {
    const N = ' ' + t.toLowerCase().replace(/[^\p{L}]+/gu, ' ') + ' '; if (!words.some(w => N.includes(' ' + w + ' '))) return false;
    return !formOnly || mineW.some(w => N.includes(' ' + w + ' ')) || [...noteMark(lang, t, itemText(item)).matchAll(/‹([^›]*)›/g)].some(m => words.includes(m[1].toLowerCase()));
  };
  // „Auch …“ und „Oder …“ schließen an den Satz davor an
  const hits = !outside || !words.length ? '' : S0.filter((t, k) => names(t) || (S0[k + 1] && names(S0[k + 1]) && /^(Auch|Oder|Aber|Sonst|Dann)\b/.test(S0[k + 1]))).join(' ');
  const why = !bad ? '' : c.gaveUp ? note : named || (outside ? hits || prepPhrase(lang, spots) : note);
  const topic = [found, byName, own].find(t => t && trapMeta(lang, t)) || '';
  // Nennt die Erklärung die Stelle schon („nos“ fehlt: quedarse = bleiben), steht sie nicht noch einmal im Vergleich
  const says = t => { const n = named.toLowerCase(), x = `„${String(t).toLowerCase()}`; return n.includes(`${x}“`) || n.includes(`${x} `); };
  const rows0 = diffRows(lang, spots, !gap).filter(g => !named || g.length > 1 || !(g.some(([, t]) => says(t)) || (lang === 'sv' && spots.length === 1)));
  // Verbformen: eine Form, die es nicht gibt, kennt das Wörterbuch nicht; dann sagt verbRows, was an ihr anders ist
  const rows = !rows0.length && d && d.vf && bad && !c.gaveUp ? verbRows(d.vf, c.input) : rows0;
  // Zielsprachige Wörter darin ausgezeichnet (‹…›), für Rückmeldung und Rundenende gleich
  const words0 = d ? [d.full, ...(d.answers || []), ...(d.words || [])].join(' ') : itemText(item);
  return { spots, rows, why:noteMark(lang, why, `${words0} ${named ? c.input : ''}`), topic, own:topic === own, hit:!!found || !!byName || !outside };
}
// Dein Satz und die richtige Fassung in einer Zeile: Falsches gestrichen, das Richtige kräftig dahinter. Bleibt vom Satz weniger als die
// Hälfte stehen, liest sich das nicht mehr: dann untereinander.
function mergedHtml(typed, want, lang){
  const I = diffWords(typed), B = diffWords(want), e = altEdits(B.map(diffKey), I.map(diffKey));
  const kept = B.length - e.reduce((n, r) => n + r.a1 - r.a0, 0);
  if (kept < B.length / 2 || e.length > 4) return `<s class="w-extra">${esc(typed)}</s><br>${linkWords(want, lang)}`;
  const word = (w, cls) => `<span${cls ? ` class="${cls}"` : ''} data-a="lookup" data-w="${esc(wordCore(w))}">${esc(w)}</span>`, out = [];
  let a = 0, b = 0;
  const upto = (n) => { while (a < n) { out.push(altKey(B[a]) === altKey(I[b]) ? word(B[a], '') : nearHtml(B[a], I[b])); a++; b++; } };
  e.forEach(r => {
    upto(r.a0);
    if (r.b1 > r.b0) out.push(`<s class="w-extra">${esc(I.slice(r.b0, r.b1).join(' '))}</s>`);
    if (r.a1 > r.a0) out.push(B.slice(r.a0, r.a1).map(w => word(w, 'w-fix')).join(' '));
    a = r.a1; b = r.b1;
  });
  upto(B.length);
  return out.join(' ');
}
// Erklärungen eines Satzes: Wörter der Zielsprache in der Schrift der Beispiele (‹…› wie in den Regeltexten, ruleHtml), damit das Auge
// „Nach lära sig steht die Grundform“ nicht erst zerlegen muss. Erkannt ohne eigene Auszeichnung: Das Wörterbuch der Zielsprache kennt
// das Wort, und im Deutschen der App (Satzbank, Bedeutungen) kommt es nicht vor. Was es in beiden Sprachen gibt (man, den, es), gehört
// dazu, wenn es im Satz der Aufgabe steht und zwischen oder neben erkannten Wörtern. Anführungszeichen um so eine Stelle entfallen.
let DE_WORDS = null, DE_SAID = null;
const DE_RUN = inSteps(deSteps);
function deKnown(){ if (!DE_WORDS) DE_RUN.all(); return DE_WORDS; }
function* deSteps(){
  const all = new Set(), saidOnly = new Set(); let n = 0;
  const add = (t, said) => String(t || '').toLowerCase().split(/[^\p{L}]+/u).forEach(w => { if (!w) return; all.add(w); if (said) saidOnly.add(w); });
  for (const l of ['sv', 'es']) {
    for (const i of BANK[l]) { if (!(++n % 30)) yield; add(i.de, true); }
    for (const e of Object.values(GLOSS[l])) { if (!(++n % 60)) yield; if (!e.gen) add(String(e.de || '').split(';').map(x => x.split('=').pop()).join(' ').replace(/\([^()]*\)/g, ' ')); }
  }
  'heißt meist auch nur nicht wörtlich gehoben umgangssprachlich reflexiv betont hängt steht stehen folgt verlangt gehört bleibt richtet zeigt weglassbar bzw etwa statt'.split(' ').forEach(w => add(w, true));
  DE_WORDS = all; DE_SAID = saidOnly;
}
// Kleine Wörter, die es im Deutschen nicht gibt, aber in Namen und Begriffen vorkommen (La Mancha, Imperfecto de subjuntivo): neben
// einem erkannten Wort gehören sie dazu, allein nur, wenn sie im Satz der Aufgabe stehen
const NOTE_SMALL = new Set('i av en ett på för och de la le lo el los las me se te a o y con un una que no si su tu mi por till med'.split(' '));
function noteMark(lang, text, own = ''){
  if (!text || /‹/.test(text)) return String(text || '');
  deKnown();
  // Kleine Wörter wie vad und sedan stehen auch in Bedeutungen („vad som = was“): Für sie zählt nur, was in deutschen Sätzen steht
  const isDe = k => (isFunc(lang, k) ? DE_SAID : DE_WORDS).has(k), T = new Set(String(own).toLowerCase().split(/[^\p{L}]+/u).filter(Boolean));
  // Wörter und was dazwischen steht; ein Lauf geht nur über Leerzeichen und „…“
  const P = String(text).split(/(\p{L}+)/u), n = P.length, st = new Array(n).fill(0);
  for (let i = 1; i < n; i += 2) {
    const w = P[i], k = w.toLowerCase(), cap = w !== k;
    if (termFor(w) || (cap && !T.has(k))) continue;
    const known = !!lookupWord(lang, k) || T.has(k);
    st[i] = known && NOTE_SMALL.has(k) ? (T.has(k) ? 2 : 1.5) : known && !isDe(k) ? 2 : known && T.has(k) ? 1 : known && k.length <= 4 ? 1 : 0;
  }
  const gap = i => /^(\/| | ?… ?)$/.test(P[i]);
  let out = '', i = 0;
  while (i < n) {
    if (i % 2 === 0 || !st[i]) { out += P[i++]; continue; }
    let j = i; while (j + 2 < n && st[j + 2] && gap(j + 1)) j += 2;
    // Ränder nur aus Wörtern beider Sprachen gehören nicht dazu, außer sie stehen in der Aufgabe
    let a = i, b = j; while (a <= b && st[a] < 1.5 && !(T.has(P[a].toLowerCase()) && b > a)) a += 2; while (b >= a && st[b] < 1.5 && !(T.has(P[b].toLowerCase()) && b > a)) b -= 2;
    const run = a <= b ? P.slice(a, b + 1) : [];
    // Auch in beiden Sprachen („länge“, „man“), wenn es in Anführungszeichen für sich steht und im Satz vorkommt
    const quoted = /„$/.test(out) && /^“/.test(P[j + 1] || '') && P.slice(i, j + 1).every((w, k) => k % 2 || T.has(w.toLowerCase()));
    if (quoted) { out = `${out.slice(0, -1)}‹${P.slice(i, j + 1).join('')}›`; P[j + 1] = P[j + 1].slice(1); i = j + 1; continue; }
    if (!run.some((_, k) => st[a + k] === 2)) { out += P.slice(i, j + 1).join(''); i = j + 1; continue; }
    const pre = P.slice(i, a).join(''), post = P.slice(b + 1, j + 1).join('');
    out += pre;
    // ¿Me pasas la sal? gehört mit seinen Zeichen zusammen
    const op = !pre && P_INV.includes(out.slice(-1) || ' ') && '?!'.includes((P[j + 1] || ' ')[0]);
    if (op) { out = `${out.slice(0, -1)}‹${out.slice(-1)}${run.join('')}${P[j + 1][0]}›`; P[j + 1] = P[j + 1].slice(1); }
    else if (!pre && !post && /„$/.test(out) && /^“/.test(P[j + 1] || '')) { out = `${out.slice(0, -1)}‹${run.join('')}›`; P[j + 1] = P[j + 1].slice(1); }
    else out += `‹${run.join('')}›`;
    out += post; i = j + 1;
  }
  return out;
}
const itemText = it => (it ? [it.target].concat(it.alts || [], it.wrong || [], it.gapAlts || []).join(' ') : '');
const noteHtml = (lang, text, own) => ruleHtml(noteMark(lang, text, own), lang);
// Weg zur Regel, immer an derselben Stelle: nach einem Fehler als Zeile am Fuß der Karte, sonst als eine Zeile Text (topicLine)
// hit: Der Fehler gehört zu dieser Regel; sonst steht „Thema“ davor (das Thema des Satzes, das du richtig hattest)
const ruleRow = (lang, id, hit = true) => { const t = id && trapMeta(lang, id); return t && t.short ? `<button type="button" class="fbrule" data-a="topic" data-t="${id}"><span class="fbr-k">${hit ? 'Regel' : 'Thema'}</span><span class="fbr-t">${esc(keepHyph(t.label))}</span></button>` : ''; };
const topicLine = (lang, id) => { const t = id && trapMeta(lang, id); return t && t.short ? `<p class="src">Thema: <button type="button" class="link inl" data-a="topic" data-t="${id}">${esc(keepHyph(t.label))}</button></p>` : ''; };
