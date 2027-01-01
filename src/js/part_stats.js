/* ---------- Fehler und Fehlerquoten, Tageszeit, Wortschatz ---------- */
const ERR_TYPES = { free:'Freies Übersetzen', gap:'Lücke füllen', tiles:'Wortkästchen', hear:'Hören', spot:'Fehler finden', genus:'Genus', time:'Uhrzeiten, Zahlen, Datum', trans:'Umbauen' };
const ERR_KINDS = { order:['Wortstellung', 'Richtige Wörter, falsche Reihenfolge'], word:['Form oder Funktionswort', 'Endung, Zeitform, Präposition, Artikel oder Pronomen'], vocab:['Wortschatz', 'Ein anderes Wort, Form und Stellung passen'], missing:['Fehlendes Wort', 'Ein Wort fehlt, der Rest stimmt'], spell:['Tippfehler', 'Kein echtes Wort, knapp daneben'] };
// Grammatik oder Wortschatz? Funktionswörter (Präpositionen, Partikeln, Artikel, Pronomen, Konjunktionen, Hilfs- und Modalverben,
// Negation) und andere Formen desselben Wortes sind Grammatik: „tycker på“ statt „om“, „para“ statt „por“, „hennes“ statt „sin“,
// „stor“ statt „stort“, „vienes“ statt „vengas“. Ein anderes Inhaltswort bei sonst richtiger Form ist Wortschatz: „sköna“ statt „fina“.
const FUNC_WORDS = {
  sv:'i på om till med av för från ur ut in upp ner bort fram hem ihåg efter före under över mellan utan hos vid sedan sen att som när eftersom fast trots men och eller så en ett den det de dem denna detta dessa sin sitt sina hans hennes dess deras min mitt mina din ditt dina vår vårt våra ert era jag du han hon vi ni mig dig sig oss er man inte aldrig alltid ofta redan bara också har hade ha haft är var vara varit blir blev bli ska skulle kommer kan kunde vill ville måste får fick behöver',
  es:'a en de del al con por para sin sobre entre desde hasta hacia según el la los las un una unos unas lo le les se me te nos os mi mis tu tus su sus que si cuando porque aunque pero y o ni no ya muy más es son soy eres somos está están estoy estás estamos era eran fue fueron estaba estaban ha he has hemos han había'
};
const FUNC = {};
const isFunc = (lang, w) => (FUNC[lang] = FUNC[lang] || new Set(FUNC_WORDS[lang].split(' ').map(deacc))).has(deacc(w));
const lemmaOf = (lang, w) => { const g = lookupWord(lang, w); return g ? deacc((g.l || w).toLowerCase()) : null; };
// Alle Formen eines Verbs samt Infinitiv, ohne Akzente; leer, wenn das Wort kein Verb ist. Je Sprache und Verb einmal gerechnet.
const VERB_FORMS = { sv:new Map(), es:new Map() };
// Schwedische Verbformen je Grundform aus dem Wörterbuch (Einträge mit l = Grundform), einmal je Wörterbuch
let SV_FORMS_IDX = null;
function svFormsOf(inf){
  glossForms();
  if (!SV_FORMS_IDX || SV_FORMS_IDX.g !== GLOSS) {
    const m = new Map();
    Object.entries(GLOSS.sv).forEach(([k, e]) => { const l = e && !e.multi && e.l ? String(e.l).toLowerCase() : ''; if (l) { if (!m.has(l)) m.set(l, []); m.get(l).push(k.toLowerCase()); } });
    SV_FORMS_IDX = { g:GLOSS, m };
  }
  return SV_FORMS_IDX.m.get(inf) || [];
}
function verbForms(lang, inf){
  const M = VERB_FORMS[lang];
  if (M.has(inf)) return M.get(inf);
  const isVerb = lang === 'es' ? /^[a-zñ]+(ar|er|ir)$/.test(inf) : wcSets(lang).verbs.has(inf);
  // Schwedisch: die Formen, die das Wörterbuch dem Verb zuschreibt (svConj braucht die Gruppe; bis 24.129 kamen so nur starke Verben)
  const c = isVerb && lang === 'es' ? esConj(inf) : null, out = new Set(isVerb ? [deacc(inf)] : []);
  if (c) Object.values(c).forEach(v => [].concat(v).forEach(f => { if (f) out.add(deacc(String(f).toLowerCase())); }));
  if (isVerb && lang === 'sv') svFormsOf(inf).forEach(f => out.add(deacc(f)));
  M.set(inf, out);
  return out;
}
function sameWord(lang, a, b){
  const la = lemmaOf(lang, a), lb = lemmaOf(lang, b);
  if (la && lb) {
    if (la === lb) return true;
    // Auch eine Form des Verbs des anderen Wortes (seit 24.129.0): „gusto“ steht als Nomen im Wörterbuch (Geschmack), ist aber auch
    // „ich gefalle“, zu „gusta“ (gustar) also eine Form desselben Wortes; ebenso „trabajo“ zu „trabaja“. Nur echte Formen aus
    // verbformen.js, kein gemeinsamer Anfang („kommun“ ist keine Form von komma, „regnet“ keine von regna).
    return verbForms(lang, lb).has(deacc(String(a).toLowerCase())) || verbForms(lang, la).has(deacc(String(b).toLowerCase()));
  }
  // Nur eins bekannt: Beginnt das unbekannte Wort mit der Grundform des bekannten, ist es eine Form davon („bilar“ zu „bilen“, Grundform bil)
  const l = la || lb;
  if (l && l.length >= 3 && deacc(la ? b : a).startsWith(l)) return true;
  // Unbekannt im Wörterbuch: gleicher Wortstamm (mindestens vier gleiche Anfangsbuchstaben) gilt als andere Form desselben Wortes
  const x = deacc(a), y = deacc(b); let k = 0; while (k < x.length && x[k] === y[k]) k++;
  return k >= 4 || (k >= 3 && Math.min(x.length, y.length) <= 4);
}
// Grundform gegen gebeugte Form ist auch bei einem anderen Wort ein Formfehler, kein reiner Wortschatzfehler:
// „samla“ (Infinitiv) statt „plockar“ (Präsens), „comer“ statt „bebo“. Zählt nur, was so im Wörterbuch steht
// (nicht erschlossene Mehrzahl oder weibliche Formen). Schwedisch, Wort unbekannt: -a statt einer Präsensform auf -r.
function formDiff(lang, x, m){
  glossForms();
  const kind = w => { const g = GLOSS[lang][String(w).toLowerCase()]; return !g || g.multi ? null : g.l ? 'form' : 'base'; };
  const kx = kind(x), km = kind(m);
  if (kx && km) return kx !== km;
  return lang === 'sv' && !lookupWord(lang, x) && km === 'form' && /r$/i.test(m) && /a$/i.test(x);
}
function lev(a, b){
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length:n + 1 }, (_, j) => j);
  // Mit Vertauschung benachbarter Buchstaben als einem Schritt (lehce → leche)
  let pp = null;
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], pp[j - 2] + 1);
    }
    pp = prev; prev = cur;
  }
  return prev[n];
}
// Welche Art Fehler? Vergleich mit der ähnlichsten erlaubten Lösung.
// tested: der geprüfte Teil (Lücke, Schlüsselwörter). Ein anderes Wort dort gilt sonst immer als Grammatik.
// lexical (Wortschatz-Themen): Der geprüfte Teil fragt das Wort selbst ab. Dort ist nur dasselbe Wort in anderer Form Grammatik,
// jedes andere Wort Wortschatz, auch ein Funktionswort („blir“ statt „stannar“). topic: Der Wortschatzfehler liegt im geprüften Teil.
// phrase (Übersetzen aus der Satzbank): eine andere Wendung an einer Stelle ist Wortschatz, siehe unten.
function mistake(input, answers, lang, tested, lexical, phrase){
  // „i morgon“ zieht norm zu einem Wort zusammen, „i … morgon“ nicht; getrennt verglichen ist „invigs i äntligen morgon“ ein
  // Stellungsfehler wie jeder andere (seit 24.129.0, vorher fand sich das nur, wenn eine andere Fassung zufällig passte)
  const toks = x => { const t = norm(x, lang); return (lang === 'sv' ? t.replace(/\bi(dag|morgon|går|kväll|morse|natt|fjol|förrgår|övermorgon)\b/g, 'i $1') : t).split(' ').filter(Boolean); };
  const words = x => toks(x).map(deacc);
  const A = words(input); if (!A.length) return null;
  // Als Mehrfachmenge: „Este agua está …“ statt „Esta agua está …“ hat „esta“ (aus está) nur einmal, gesucht ist es zweimal
  const minus = (X, Y) => { const r = Y.slice(); return X.filter(w => { const i = r.indexOf(w); if (i < 0) return true; r.splice(i, 1); return false; }); };
  // Gemeinsame Wörter ebenso als Mehrfachmenge (seit 24.128.1): Vorher zählte jedes „de“, „la“, „a“ der Lösung, auch wenn die Antwort
  // es nur einmal hatte. Lange Fassungen mit vielen kleinen Wörtern gewannen („A eso de la medianoche … por completo“ statt der Fassung,
  // in der nur „completamente“ fehlt), und die Rückmeldung verglich mit einer anderen Lösung als der gezeigten.
  /** @type {string[]} */
  let best = null;
  let score = -1;
  answers.forEach(x => { const B = words(x); const c = B.length - minus(B, A).length - Math.abs(B.length - A.length) * 0.1; if (c > score) { score = c; best = B; } });
  if (!best || !best.length) return null;
  const key = x => x.slice().sort().join(' ');
  if (A.join(' ') === best.join(' ')) return null;
  if (A.length > 1 && key(A) === key(best)) return { kind:'order' };
  const missing = minus(best, A), extra = minus(A, best);
  if (!extra.length && missing.length) return { kind:'missing', words:missing };
  // Knapp daneben zählt nur als Schreibfehler, wenn das Getippte kein echtes Wort ist.
  // „stor“ statt „stort“ oder „gusta“ statt „gustan“ sind echte Wörter in falscher Form: ein Grammatikfehler.
  const raw = toks(input);
  const isWord = w => { const orig = raw.find(r => deacc(r) === w) || w; return !!lookupWord(lang, orig); };
  if (extra.length && extra.length === missing.length && extra.every(w => !isWord(w) && missing.some(m => lev(w, m) <= Math.max(1, Math.floor(m.length / 4))))) return { kind:'spell' };
  // Paare bilden: jedes fehlende Wort mit dem ähnlichsten zusätzlichen, sonst nach Position
  const rawB = (() => { for (const x of answers) { const b = toks(x); if (b.map(deacc).join(' ') === best.join(' ')) return b; } return best; })();
  const orig = (list, w) => list.find(r => deacc(r) === w) || w;
  const test = new Set((tested || []).flatMap(t => norm(t, lang).split(' ').map(deacc)));
  // Andere Wendung (seit 24.129.0): Ist genau eine zusammenhängende Stelle anders, mit mehr als einem Wort auf einer Seite und auf
  // beiden Seiten einem Inhaltswort, das nicht dasselbe Wort ist („con gusto“ statt „sin problema“, „completamente“ statt
  // „por completo“), ist das Wortschatz, auch wenn ein Funktionswort darin steht. Vorher machte das „con“ daraus einen Grammatikfehler,
  // und das Thema des Satzes (Objektpronomen) bekam ihn. Nicht im geprüften Teil, dort bleibt es bei der Regel oben. Ohne formDiff:
  // Grundform gegen gebeugte Form sagt bei verschiedenen Wörtern einer Wendung nichts (buenas, problema).
  if (phrase) {
    const e = altEdits(best, A);
    if (e.length === 1) {
      const { a0, a1, b0, b1 } = e[0], want = best.slice(a0, a1), typed = A.slice(b0, b1);
      const content = ws => ws.filter(w => !isFunc(lang, w)), cw = content(want), ct = content(typed), letters = ws => [...ws.join('')].sort().join('');
      // Eine Stelle: auf jeder Seite höchstens drei Wörter, der Rest des Satzes gleich (mindestens zwei Wörter), und was du getippt hast,
      // sind echte Wörter (das Wörterbuch kennt sie), sonst wäre „zzz qqq“ eine andere Wendung. Dieselben Buchstaben in anderer
      // Reihenfolge oder anders zusammengeschrieben sind auch keine.
      if (want.length && typed.length && want.length <= 3 && typed.length <= 3 && best.length - want.length >= 2 && ct.every(isWord) && letters(want) !== letters(typed)
        && (want.length > 1 || typed.length > 1) && cw.length && ct.length && !want.concat(typed).some(w => test.has(w))
        && !ct.some(x => cw.some(y => sameWord(lang, orig(raw, x), orig(rawB, y))))) {
        return { kind:'vocab', pairs:[[raw.slice(b0, b1).join(' '), rawB.slice(a0, a1).join(' ')]], topic:false };
      }
    }
  }
  const free = extra.slice(), pairs = [];
  missing.forEach(m => { if (!free.length) return; let bi = 0; free.forEach((x, i) => { if (lev(x, m) < lev(free[bi], m)) bi = i; }); pairs.push([orig(raw, free[bi]), orig(rawB, m)]); free.splice(bi, 1); });
  const lex = w => lexical && test.has(deacc(w)), form = ([x, m]) => sameWord(lang, x, m) || formDiff(lang, x, m);
  const gram = extra.length !== missing.length
    ? missing.concat(extra).some(w => !lex(w) && (isFunc(lang, w) || (!lexical && test.has(w)))) || pairs.some(form)
    : pairs.some(p => (lex(p[1]) ? false : (!lexical && test.has(deacc(p[1]))) || isFunc(lang, p[1]) || isFunc(lang, p[0])) || form(p));
  if (gram) return { kind:'word', pairs };
  // Wortschatz nur, wenn sonst alles stimmt, auch die Stellung: „att vi samlar alltid“ ist ein Stellungsfehler
  const swap = new Map(pairs.map(([x, m]) => [deacc(x), deacc(m)])), sub = A.map(w => swap.get(w) || w);
  if (sub.length > 1 && sub.join(' ') !== best.join(' ') && key(sub) === key(best)) return { kind:'order', pairs };
  return { kind:'vocab', pairs, topic:pairs.some(([, m]) => lex(m)) };
}
function errType(ex){
  if (ex.type === 'free') return 'free';
  if (ex.type === 'cloze') return 'gap';
  if (ex.type === 'tiles') return 'tiles';
  if (ex.type === 'dict') return 'hear';
  if (ex.type !== 'gen') return null;
  const k = ex.data.kind;
  if (k === 'spot' || k === 'genus' || k === 'trans') return k;
  if (k === 'pair') return 'hear';
  if (k === 'time') return ex.data.mode === 'hear' ? 'hear' : 'time';
  return ex.data.gap ? 'gap' : 'free';
}
// Thema einer Aufgabe. Wortschatz-Themen (Redewendungen, Falsche Freunde, Lesetext-Lücken) prüfen das Wort selbst, nicht seine Form.
const exTrap = ex => ex.type === 'gen' ? (ex.data.trap || (GENS[ex.gen] && GENS[ex.gen].trap)) : (itemById(ex.id) || {}).trap;
function vocabTrap(ex){
  const id = exTrap(ex), lang = ex.type === 'gen' ? GENS[ex.gen] && GENS[ex.gen].lang : String(ex.id || '').slice(0, 2);
  return !!(id && TRAPS[lang] && (trapMeta(lang, id) || {}).vocab);
}
// Fehlerart einer Antwort. In Wortschatz-Themen: „kjolen“ statt „skjortan“ ist Wortschatz, „skjorta“ statt „skjortan“ eine Form.
// ref: die gezeigte Lösung (seit 24.129.0 beim Übersetzen aus der Satzbank). Verglichen wird dann nur mit ihr, damit Rückmeldung und
// Lösung von derselben Fassung sprechen: „Trots att hon länge har bott i Sverige talar …“ war ein Stellungsfehler gegen die Fassung
// mit „länge talar“, gezeigt wurde aber die mit „pratar“.
const mistakeFor = (ex, input, lang, ref) => mistake(input, ref ? [ref] : answersFor(ex), lang, testedPart(ex), vocabTrap(ex), ex.type === 'free');
// Pro Tag und Sprache: Thema (p:), Übungsart (t:) jeweils [Aufgaben, Fehler], Fehlerart (e:) als Anzahl; dazu die Stunde (h),
// Wortart (w:, y:) und je Übungsart Thema und Fehlerart (x:, f:)
function recordAnswer(lang, ex, c, good){
  DB.tlog = DB.tlog || {};
  const t = today(), day = DB.tlog[t] = DB.tlog[t] || {}, L = day[lang] = day[lang] || {};
  const add = (k, ok) => { const v = L[k] = L[k] || [0, 0]; v[0]++; if (!ok) v[1]++; };
  const type = errType(ex);
  const typed = (['free', 'gap', 'hear', 'trans'].includes(type) && !(ex.data && ex.data.kind === 'pair')) || (type === 'time' && ex.data.mode === 'write');
  // Hördiktat (seit 26.12.10): Verhört ist kein Grammatikfehler. Es zählt nur bei „Hören“, nicht beim Thema des Satzes, der Wortart oder
  // der Art des Fehlers; was überhört wird, steht in DB.ear (part_dict.js)
  const dict = ex.type === 'dict';
  let k = null, topicHit = false;
  if (!good && typed && c.input && !c.gaveUp && !dict) {
    if (c.kind) k = c.kind, topicHit = !!c.vocabTopic;
    else { const m = mistakeFor(ex, c.input, lang); k = m && m.kind; topicHit = !!(m && m.topic); }
  }
  if (k) L['e:' + k] = (L['e:' + k] || 0) + 1;
  // Ein Wortschatz- oder Tippfehler belastet nicht das Grammatikthema des Satzes, ebenso ein Fehler neben der richtig gesetzten Stellung.
  // In Wortschatz-Themen ist das andere Wort im geprüften Teil dagegen genau der Fehler.
  // Die Form der anderen Norm (perdí bei „wie in Spanien“) ist fast richtig, aber genau der Fehler, den das Thema prüft
  // Stimmt der geprüfte Teil (keyOk), lag der Fehler außerhalb des Themas:
  // „cajas“ richtig, „quedan“ statt „están“ falsch belastet „Falsche Freunde“ nicht (bis 24.113.0 schon, wenn der Fehler ein Funktionswort war)
  const otherNormForm = !!(c.why && c.why.kind === 'norm');
  // Lücke an der Stelle eines wiederholten Fehlers (part_again.js): sagt nur dann etwas über das Thema, wenn sie den geübten Teil trifft
  const trap = dict || (ex.sp && !ex.sp.k) ? null : c.partTrap || exTrap(ex), topicOk = (good && !otherNormForm) || (k === 'vocab' && !topicHit) || k === 'spell' || !!c.posOk || (!!c.keyOk && !otherNormForm);
  if (trap) { add('p:' + trap, topicOk); blockAdd(lang, trap, topicOk); }
  if (type) add('t:' + type, good);
  // Je Übungsart (seit 24.174.0) auch das Thema (x:Übungsart|Thema, gewertet wie die Übungsart) und die Art des Fehlers als Anzahl
  // (f:Übungsart|Art, nur getippte Antworten; „Weiß ich nicht“ als gave). Für die aufgeklappte Zeile im Reiter Übungsart.
  if (type && trap && trap !== 'eigene') add('x:' + type + '|' + trap, good);
  const fk = k || (!good && typed && c.gaveUp && !dict ? 'gave' : null);
  if (type && fk) L['f:' + type + '|' + fk] = (L['f:' + type + '|' + fk] || 0) + 1;
  if (!dict) wordClassAdd(lang, ex, c, ex.sp ? good : topicOk, k, trap, add);
  if (trap && c.wasSeen === false && (ex.type === 'cloze' || ex.type === 'tiles')) { noteFirst(lang, ex.id, trap, topicOk); stairStep(lang, itemById(ex.id), topicOk); }
  if (type === 'free') noteWords(L, lang, ex, c, good);
  const h = new Date().getHours(); day.h = day.h || {}; day.h[h] = (day.h[h] || 0) + 1;
  return { topicOk, kind:k };
}
// Freie Übersetzungen genauer (seit 26.12.9). Ein Satz ist falsch, sobald ein Wort falsch ist; die Quote je Satz misst darum vor allem
// die Satzlänge (erster freier Versuch bis fünf Wörter 81 % richtig, ab zehn 37 %; 93 % Treffer je Wort erklären beides). Je Tag:
// n:free Wörter und davon falsche, l:1 bis l:4 Aufgaben und davon falsche nach der Länge der Lösung. Falsche Wörter: was zur nächsten
// richtigen Fassung fehlt oder zu viel ist (längste gemeinsame Wortfolge). „Weiß ich nicht“ zählt nur bei der Länge.
const LEN_LABEL = ['bis 5 Wörter', '6 bis 7 Wörter', '8 bis 9 Wörter', 'ab 10 Wörter'];
const lenClass = n => (n <= 5 ? 1 : n <= 7 ? 2 : n <= 9 ? 3 : 4);
function noteWords(L, lang, ex, c, good){
  const W = x => norm(String(x || ''), lang).split(' ').filter(Boolean), all = answersFor(ex); if (!all || !all.length) return;
  const l = L['l:' + lenClass(W(all[0]).length)] = L['l:' + lenClass(W(all[0]).length)] || [0, 0]; l[0]++; if (!good) l[1]++;
  if (c.gaveUp || !c.input) return;
  const a = W(c.input), b = good ? a : W(c.best || closest(c.input, all, lang)), v = L['n:free'] = L['n:free'] || [0, 0];
  v[0] += b.length; if (!good) v[1] += Math.min(b.length, Math.max(a.length, b.length) - lcsPairs(a, b).length);
}
// Fällige Wiederholungen je Stunde (seit 26.12.9, beide Sprachen zusammen): [gewusste Lage, davon gewusst, übrige Lagen, davon gewusst].
// Noch nirgends angezeigt: Am 23.12. lagen Abende ab 20 Uhr 9 Punkte schlechter, p = 0,04 bei mehreren Tests. Ob das hält, zeigt
// sich nach etwa drei Monaten (IDEEN.md); vorher ließe es sich nur aus Tagesmitteln schätzen.
function noteHour(lage, good){
  const t = today(), day = (DB.tlog = DB.tlog || {})[t] = DB.tlog[t] || {}, H = day.hr = day.hr || {}, h = new Date().getHours(), i = lage === 'k' ? 0 : 2;
  const v = H[h] = H[h] || [0, 0, 0, 0]; v[i]++; if (good) v[i + 1]++;
}
// Zahlen für die Tage vor 26.12.9 (data/nachtrag.js): nur, wo Wiederholungen, gewusst und freie Übersetzungen des Tages genau stimmen
function applyNachtrag(){
  NACHTRAG.split('\n').forEach(line => {
    const [head, words] = line.split(' | '), [md, lang, ...z] = head.split(' '), v = z.map(Number), w = words.split(' ').map(Number), d = '2026-' + md;
    const x = DB.log[d] && DB.log[d][lang], L = DB.tlog && DB.tlog[d] && DB.tlog[d][lang];
    const f = L && L['t:free'] || [0, 0];
    if (!x || x.lg || x.rev !== v[0] || (x.revOk || 0) !== v[1] || f[0] !== w[0] || f[1] !== w[1]) return;
    Object.assign(x, { revOk:v[2], revR:v[3], revF:v[4], revFOk:v[5], revFR:v[6], lg:v.slice(7) });
    if (!L) return;
    [1, 2, 3, 4].forEach(k => { if (w[2 * k]) L['l:' + k] = [w[2 * k], w[2 * k + 1]]; });
    if (w[10]) L['n:free'] = [w[10], w[11]];
  });
}
// Fehlerquote je Wortart (seit 24.112.0): dieselbe Wertung wie beim Thema (topicOk), gruppiert nach der Wortart der geprüften
// Wörter (testedPart) statt nach dem Thema. Je Aufgabe zählt jede Wortart, die im geprüften Teil vorkommt, einmal (w:); falsch ist
// sie, wenn eines ihrer Wörter in der Antwort fehlt (bei „Weiß ich nicht“ alle). „en oder ett?“ und „el oder la?“ zählen für die
// Artikel. Nicht gezählt: Wortschatz-Themen (gefragt ist das Wort, nicht seine Art), Wortkästchen (gefragt ist die Reihenfolge),
// Uhrzeiten, Zahlen und „Fehler finden“. Dazu je Wortart und Thema (y:, „Wortart|Thema“) für die aufgeklappte Zeile.
// Anders als die Fehlerarten (e:, nur Anzahlen) mit Nenner: Anzahlen spiegeln vor allem, welche Aufgaben kamen.
// 24.113.0: nur noch echte Wortarten (vorher auch Wortwahl und Wortstellung, die keine sind; deren w:lex und w:order bleiben
// unbeachtet im Protokoll, bis es verfällt)
const WC_LABEL = { verb:'Verben', prep:'Präpositionen', art:'Artikel & Pronomen', form:'Nomen & Adjektive', func:'Konjunktionen & Partikeln' };
const WC_WORDS = {
  prep:{ sv:'i på om till med av för från ur hos vid efter före under över mellan utan genom mot kring runt bland enligt trots inom utom längs bakom framför bredvid åt',
    es:'a en de del al con por para sin sobre entre desde hasta hacia según contra tras ante bajo durante mediante excepto salvo' },
  art:{ sv:'en ett den det de dem denna detta dessa sin sitt sina hans hennes dess deras min mitt mina din ditt dina vår vårt våra er ert era jag du han hon vi ni mig dig honom henne oss sig man någon något några ingen inget inga vilken vilket vilka varje all allt alla samma själv själva flera många båda bägge vissa annan annat andra sådan sådant sådana egen eget egna',
    es:'el la los las un una unos unas lo le les se me te nos os mi mis tu tus su sus nuestro nuestra nuestros nuestras vuestro vuestra vuestros vuestras yo tú él ella ello ellos ellas usted ustedes nosotros nosotras vosotros vosotras mí ti sí conmigo contigo consigo este esta estos estas ese esa esos esas aquel aquella aquellos aquellas esto eso aquello alguien nadie algo nada alguno alguna algunos algunas algún ninguno ninguna ningún cada todo toda todos todas mismo misma mismos mismas cuyo cuya cuyos cuyas cual cuales quien quienes otro otra otros otras varios varias mucho mucha muchos muchas poco poca pocos pocas tanto tanta tantos tantas' },
  // Kleine Wörter, die in FUNC_WORDS fehlen (Adverbien, Fragewörter, Konjunktionen); FUNC_WORDS bleibt, wie es die Fehlerart braucht
  func:{ sv:'då där här nu ännu även medan innan tills hur vad vem varför ju väl nog kanske dock heller både antingen varken än precis just nyss länge knappt snart genast ofta sällan ibland fortfarande jo nämligen faktiskt alltså visst egentligen ändå minsann',
    es:'como donde mientras pues sino también tampoco siempre nunca aquí allí ahí ahora entonces luego bien mal menos tan solo sólo casi todavía aún quizás quizá tal vez ojalá incluso además así cómo qué quién dónde cuándo cuánto recién apenas pronto tarde temprano' },
  // Zahlwörter zählen zu keiner Wortart (en, ett, uno, una sind Artikel)
  num:{ sv:'två tre fyra fem sex sju åtta nio tio elva tolv tjugo hundra tusen', es:'dos tres cuatro cinco seis siete ocho nueve diez once doce quince veinte cien mil' },
  // Hilfs- und Modalverben, die das Wörterbuch nicht auf ein Verb zurückführt; fuera in Lücken fast immer ser oder ir (si fuera)
  verb:{ sv:'är vara var varit har ha hade haft ska skall skulle kan kunna kunde kunnat vill vilja ville velat måste får fick fått bör borde vore blir bli blev blivit', es:'fuera' }
};
let wcCache = null;
function wcSets(lang){
  if (!wcCache) {
    glossForms(); wcCache = {};
    ['sv', 'es'].forEach(l => { wcCache[l] = { prep:new Set(WC_WORDS.prep[l].split(' ')), art:new Set(WC_WORDS.art[l].split(' ')), aux:new Set(WC_WORDS.verb[l].split(' ').filter(Boolean)), num:new Set(WC_WORDS.num[l].split(' ')), funcX:new Set(WC_WORDS.func[l].split(' ')), func:new Set(FUNC_WORDS[l].split(' ')), verbs:new Set(GLOSS_VERBS[l].map(v => v[0])) }; });
  }
  return wcCache[lang];
}
// Themen, deren Lücken Verbformen sind: Ein Wort, das das Wörterbuch nicht kennt (imprimían, träffades), ist dort ein Verb
// Konnektoren und Modalpartikeln: Die ganze Lücke ist ein kleines Wort, auch wo sie wie eine Präposition aussieht (för att, i stället)
const WC_FUNC_TOPICS = new Set(['verbind', 'modal']);
const WC_VERB_TOPICS = new Set('tempus verbform framtid passiv partikel konjugation serestar pasado perfecto subjuntivo perifrasis condicional conjetura cambio reflexivo gustar'.split(' '));
// Präposition vor Artikel/Pronomen vor Hilfsverb vor kleinem Wort vor Verb laut Wörterbuch (Hilfsverben stehen auch unter den
// kleinen Wörtern, sind aber Verben); übrige Wörter in Verb-Themen Verben, sonst Nomen und Adjektive
function wordClassOf(lang, w, verbTopic){
  const k = wordCore(String(w).toLowerCase());
  if (!k || /\d/.test(k)) return '';
  const S = wcSets(lang);
  if (S.prep.has(k)) return 'prep';
  if (S.art.has(k)) return 'art';
  if (S.aux.has(k)) return 'verb';
  if (S.funcX.has(k)) return 'func';
  // Mehrdeutige Formen (casas: casa oder casarse): die erste Lesart, meist die von Hand eingetragene
  const e = lookupWord(lang, k), m = e && e.multi ? /^([^:;]+):/.exec(String(e.de)) : null;
  if (S.num.has(k) || (e && /^\d+$/.test(String(e.de).trim()))) return '';
  const lem = (m ? m[1].trim() : e ? e.l || k : '').toLowerCase().replace(/([aeií]r)se$/, '$1');
  if (lem && S.verbs.has(lem)) return 'verb';
  if (S.func.has(k)) return 'func';
  return verbTopic ? 'verb' : 'form';
}
const wcTokens = s => String(s || '').toLowerCase().split(/\s+/).map(wordCore).filter(Boolean);
function wordClassAdd(lang, ex, c, topicOk, k, trap, add){
  const both = (cls, ok) => { add('w:' + cls, ok); if (trap && trap !== 'eigene') add('y:' + cls + '|' + trap, ok); };
  const d = ex.type === 'gen' ? ex.data || {} : null;
  if (d && d.kind === 'genus') { both('art', topicOk); return; }
  if (ex.type === 'tiles' || vocabTrap(ex) || (d && ['spot', 'time', 'pair'].includes(d.kind))) return;
  const alts = (testedPart(ex) || []).map(wcTokens).filter(a => a.length);
  if (!alts.length) return;
  const inp = wcTokens(c.input).map(deacc), has = t => inp.includes(deacc(t));
  const alt = alts.slice().sort((a, b) => b.filter(has).length / b.length - a.filter(has).length / a.length)[0];
  const vt = WC_VERB_TOPICS.has(trap), cls = alt.map(t => (WC_FUNC_TOPICS.has(trap) ? 'func' : wordClassOf(lang, t, vt)))
    // „Verbformen“ fragt nur Verben: como (comer) ist dort kein Bindewort (seit 26.12.10), schwedisch var und för auch nicht
    .map(x => (['konjugation', 'verbform'].includes(trap) && x !== 'verb' && x ? 'verb' : x));
  const present = [...new Set(cls.filter(Boolean))];
  if (topicOk) { present.forEach(x => both(x, true)); return; }
  const wrong = new Set(c.gaveUp || !inp.length ? present : cls.filter((x, i) => x && !has(alt[i])));
  // Alle Wörter da, aber falsch: Bei falscher Reihenfolge stimmen die Wortarten, sonst gilt der ganze geprüfte Teil als falsch
  const bad = wrong.size ? wrong : new Set(k === 'order' ? [] : present);
  present.forEach(x => both(x, !bad.has(x)));
}
// Erster Kontakt mit einem neuen Satz: je Monat, Thema und Stufe [Aufgaben, Fehler], gewertet wie in den Fehlerquellen.
// Zeigt, ob die Grammatik bei Sätzen sitzt, die du noch nie gesehen hast; „gefestigt“ zählt dagegen das Gedächtnis für
// bekannte Sätze. Immer dieselbe Übungsform (Lücke oder Kacheln, je nach Satz), darum über Monate vergleichbar.
// Stufe 1 bis 3 = A2 bis B2, t = Tatoeba: getrennt, weil „Fortgeschritten“ in schwachen Themen leichtere Sätze einstreut
// und Tatoeba-Sätze ohne geprüfte Alternativen öfter streng gewertet werden. Wenige Zahlen je Monat, darum ohne Löschfrist.
function noteFirst(lang, id, trap, ok){
  const it = itemById(id); if (!it || it.own || !trapMeta(lang, trap)) return;
  const F = DB.first = DB.first && typeof DB.first === 'object' ? DB.first : {}, L = F[lang] = F[lang] || {};
  const M = L[today().slice(0, 7)] = L[today().slice(0, 7)] || {}, k = `${trap}:${it.tat ? 't' : it.lvl || 0}`;
  const v = M[k] = M[k] || [0, 0]; v[0]++; if (!ok) v[1]++;
}
// Erster freier Versuch eines Satzes (seit 24.132.0): je Monat und Abstand zur letzten Lücke [Aufgaben, Fehler], Abstand 1 (am
// nächsten Tag, die Regel seit 24.132.0), 2-6 oder 7+ Tage (Sätze, deren zweite Lücke vor 24.132.0 lag, kommen noch nach dem alten
// FSRS-Abstand von rund zwei Wochen). Zeigt, ob die frühe erste Übersetzung öfter klappt. Gezählt wird nur, was sicher der erste
// freie Versuch ist: markiert (fp, beim Schritt zur freien Übersetzung gesetzt) oder in älteren Ständen zwei richtige Lücken ohne
// Fehler. Nur Sätze der Satzbank (eigene und Tatoeba-Sätze haben keine geprüften Alternativen). Wenige Zahlen je Monat, ohne Löschfrist.
const isFirstFree = prev => { const reps = prev.reps || 0, fa = freeAfter(prev); return reps === fa && (prev.fp === 1 || (prev.fp == null && (prev.ok || 0) === fa && !prev.bad)); };
function noteFirstFree(lang, id, prev, ok){
  const it = itemById(id); if (!it || it.own || it.tat || !isFirstFree(prev)) return;
  const gap = prev.last ? dayDiff(today(), prev.last) : 0, b = gap <= 1 ? '1' : gap <= 6 ? '2-6' : '7+';
  const F = DB.ff = DB.ff && typeof DB.ff === 'object' ? DB.ff : {}, L = F[lang] = F[lang] || {};
  const M = L[today().slice(0, 7)] = L[today().slice(0, 7)] || {}, v = M[b] = M[b] || [0, 0];
  v[0]++; if (!ok) v[1]++;
}
// Tagesstände älter als 120 Tage: nur Sonntage und Monatsenden behalten. Reicht für Verlauf und Etappen und hält den Speicher klein.
function compactSnaps(){
  if (!DB.snap) return;
  const t = today();
  Object.keys(DB.snap).forEach(d => {
    if (dayDiff(t, d) <= 120) return;
    const dt = dateOf(d), monthEnd = addDays(d, 1).slice(5, 7) !== d.slice(5, 7);
    if (dt.getDay() !== 0 && !monthEnd) delete DB.snap[d];
  });
}
// Tage älter als 120 Tage fallen aus dem Fehlerprotokoll; ihre Zahlen je Thema und Übungsart wandern vorher in Wochensummen
// (DB.tweek[Montag][Sprache], seit 24.107.0). Daraus kommt der Verlauf der Fehlerquote über Monate; etwa 20 KB im Jahr.
function pruneTlog(){
  if (!DB.tlog) return;
  const t = today();
  Object.keys(DB.tlog).forEach(d => {
    if (dayDiff(t, d) <= 120) return;
    const day = DB.tlog[d], mon = mondayOf(d);
    ['sv', 'es'].forEach(l => {
      const L = day && day[l]; if (!L) return;
      Object.keys(L).forEach(k => {
        if (!/^[pt]:|^n:free$/.test(k) || !Array.isArray(L[k])) return;
        DB.tweek = DB.tweek || {}; const W = DB.tweek[mon] = DB.tweek[mon] || {}, X = W[l] = W[l] || {}, v = X[k] = X[k] || [0, 0];
        v[0] += L[k][0]; v[1] += L[k][1];
      });
    });
    // Übungszeiten (seit 27.1.6): Aufgaben je Stunde als Summe des Monats, sonst wären sie nach 120 Tagen weg
    if (day.h) { DB.hrs = DB.hrs || {}; const H = DB.hrs[d.slice(0, 7)] = DB.hrs[d.slice(0, 7)] || {}; Object.keys(day.h).forEach(k => { H[k] = (H[k] || 0) + day.h[k]; }); }
    delete DB.tlog[d];
  });
}
// Das Fenster von zwei Stunden mit den meisten Aufgaben (h: 24 Zahlen). Bei Gleichstand das, das mit einer geübten Stunde beginnt: nur um
// 7 Uhr geübt heißt „zwischen 7 und 9 Uhr“, nicht „6 und 8“
function hourPeak(h){
  let best = 0, bestSum = -1; for (let i = 0; i < 24; i++) { const sum = h[i] + h[(i + 1) % 24]; if (sum > bestSum || (sum === bestSum && h[i] > h[best])) { bestSum = sum; best = i; } }
  return best;
}
// Themen-Etappen: Die Fehlerquote eines Themas ist deutlich und belastbar gesunken,
// gegenüber jeder früheren Zeit, nicht nur gegenüber dem Anfang. Gezählt wie in den Fehlerquellen (nur erste Versuche;
// Wortschatz- und Tippfehler belasten das Grammatikthema nicht).
// Je Thema liegen die Antworten in Blöcken zu 60 Aufgaben (DB.tblk, je Block die Zahl der Fehler). Ein voller Block ändert
// sich nie mehr; geprüft wird nur, wenn einer voll wird. So gibt es keine immer neuen Würfe mit verschobenen Fenstern.
// Verglichen werden gleich große Abschnitte aus 1, 2, 4, 8, 16 … Blöcken (60, 120, 240, 480, 960 … Aufgaben), gezählt ab der
// letzten Etappe des Themas: der gerade volle Abschnitt gegen frühere. Kurze Abschnitte erkennen schnelles Lernen und
// schauen bis zu drei Abschnitte zurück; ab 480 Aufgaben geht der Vergleich bis zur letzten Etappe zurück, so zählt auch
// ein langsamer Rückgang über Jahre, etwa von 10 % auf 5 %.
// „Fehler halbiert“: höchstens halb so viele Fehler wie im früheren Abschnitt, und der Unterschied ist kein Zufall
//   (Test zweier Anteile, z ≥ 3,5 bis 240 Aufgaben, z ≥ 3 ab 480, weil es dort weniger Vergleiche gibt).
// „Thema sitzt“ (einmal je Thema): irgendwann früher sicher über 15 % falsch (untere Wilson-Grenze, 95 %), jetzt sicher
//   darunter (obere Grenze, 99 %), in Abschnitten von 120 oder 240 Aufgaben; praktisch von über 20 % auf unter 8 %.
// Nach jeder Halbierung zählt der neue Stand als Bezug: Die nächste braucht eine weitere Halbierung.
// tools/themen-etappen.js simuliert die Regel mit dem Volumen aus dem Backup vom 24.11.2026 (je Thema im Median 1,2 Aufgaben
// am Tag, Schwerpunkt 7): Bei gleichbleibender Quote von 5 bis 45 % kommt im Median-Volumen etwa eine falsche Halbierung je
// 150 Themenjahre, im Schwerpunkt-Volumen eine je 25; ein falsches „sitzt“ ist selten. Tagesschwankungen lösen nichts aus.
// Der Preis ist Geduld: Bei 1,2 am Tag kommt „halbiert“ nach einem Sprung von 30 auf 8 % nach etwa 90 Tagen, nach 20 auf 10 %
// erst nach etwa 200 Tagen und nur bei gut einem Drittel der Themen (sonst später als „sitzt“). Das liegt am Volumen, nicht
// an der Regel: Schon ein einzelner idealer Test (5 % Fehlalarm, 80 % Trefferquote) bräuchte für 20 → 10 % rund 310 Aufgaben.
const TOPIC_BLOCK = 60, TOPIC_Z = 3.5, TOPIC_Z_FAR = 3, TOPIC_FAR = 8, TOPIC_BACK = 3;
function zDrop(b, bn, c, cn){ const p = (b + c) / (bn + cn), se = Math.sqrt(p * (1 - p) * (1 / bn + 1 / cn)); return se ? (b / bn - c / cn) / se : 0; }
// Wilson-Grenze für k von n: z > 0 obere, z < 0 untere
function wilson(k, n, z){ const p = k / n, d = 1 + z * z / n; return (p + z * z / (2 * n) + z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d; }
// Antwort in den Block des Themas schreiben
function blockAdd(lang, trap, ok){
  const T = DB.tblk = DB.tblk || {}, L = T[lang] = T[lang] || {}, x = L[trap] = L[trap] || { b:[], cn:0, cb:0 };
  x.cn++; if (!ok) x.cb++;
  if (x.cn >= TOPIC_BLOCK) { x.b.push(x.cb); x.cn = 0; x.cb = 0; }
}
// Stände ohne Blöcke (bis 24.63.0): aus dem Fehlerprotokoll aufbauen. Das kennt nur Tagessummen; die Fehler eines Tages
// werden gleichmäßig über seine Aufgaben verteilt, falls ein Block mitten im Tag voll wird.
function blocksFromTlog(tlog){
  const out = {};
  Object.keys(tlog || {}).sort().forEach(d => ['sv', 'es'].forEach(l => {
    const L = tlog[d] && tlog[d][l]; if (!L) return;
    Object.keys(L).forEach(key => {
      if (!key.startsWith('p:') || !Array.isArray(L[key])) return;
      const [n, bad] = L[key], O = out[l] = out[l] || {}, x = O[key.slice(2)] = O[key.slice(2)] || { b:[], cn:0, cb:0 };
      let placed = 0;
      for (let i = 0; i < n; i++) {
        const isBad = Math.round((i + 1) * bad / n) > placed; if (isBad) placed++;
        x.cn++; if (isBad) x.cb++;
        if (x.cn >= TOPIC_BLOCK) { x.b.push(x.cb); x.cn = 0; x.cb = 0; }
      }
    });
  }));
  return out;
}
// Urteil über die vollen Blöcke eines Themas ab Block „from“: null oder { s, b:[Aufgaben, Fehler], c:[…], i:Startblock }
function topicJudge(blocks, from, solidDone){
  const m = blocks.length - from, sum = (a, b) => { let x = 0; for (let i = a; i < b; i++) x += blocks[i]; return x; };
  let best = null, solid = null;
  for (let k = 1; 2 * k <= m; k *= 2) {
    if (m % k) continue; // nur Abschnitte, die mit dem letzten Block gerade voll wurden
    const N = k * TOPIC_BLOCK, cS = blocks.length - k, cb = sum(cS, blocks.length), far = k >= TOPIC_FAR;
    for (let j = 1; far || j <= TOPIC_BACK; j++) {
      const eS = cS - j * k; if (eS < from) break;
      const eb = sum(eS, eS + k), z = zDrop(eb, N, cb, N);
      if (2 * cb <= eb && z >= (far ? TOPIC_Z_FAR : TOPIC_Z) && (!best || z > best.z)) best = { z, s:1, b:[N, eb], c:[N, cb], i:cS };
    }
  }
  // „Sitzt“ unabhängig vom Bezug der Halbierungen: gegen jeden früheren Abschnitt seit dem ersten Block
  const n = blocks.length;
  if (!solidDone) for (const k of [2, 4]) {
    if (n % k || n < 2 * k) continue;
    const N = k * TOPIC_BLOCK, cS = n - k, cb = sum(cS, n);
    if (wilson(cb, N, 2.576) > 0.15) continue;
    for (let eS = cS - k; eS >= 0 && !solid; eS -= k) { const eb = sum(eS, eS + k); if (wilson(eb, N, -1.96) >= 0.15) solid = { s:2, b:[N, eb], c:[N, cb], i:cS }; }
    if (solid) break;
  }
  if (solid) return solid;
  if (best) delete best.z;
  return best;
}
// Am Rundenende: neue Etappen festhalten (DB.etap). Rückgabe: die neuen Einträge.
function checkTopics(lang){
  const out = [], have = DB.etap = Array.isArray(DB.etap) ? DB.etap : [], L = (DB.tblk || {})[lang] || {};
  Object.keys(L).forEach(trap => {
    if (trap === 'eigene') return;
    const mine = have.filter(e => e.l === lang && e.k === trap);
    const r = topicJudge(L[trap].b, mine.reduce((m, e) => Math.max(m, e.i || 0), 0), mine.some(e => e.s === 2));
    if (r) { const e = Object.assign({ d:today(), l:lang, k:trap }, r); have.push(e); out.push(e); }
  });
  return out;
}
const trapLabel = (lang, id) => { const tr = trapMeta(lang, id); if (tr) return tr.label; return id === 'eigene' ? 'Eigene Sätze' : id; };
// Hartnäckige Sätze: bei späteren Wiederholungen mindestens zweimal nicht gewusst (lapses; der erste Kontakt zählt nicht),
// noch nicht gefestigt und in den letzten 30 Tagen geübt. Wer einen Satz inzwischen kann, sieht ihn hier nicht mehr.
function hardSentences(lang){
  const t = today();
  return BANK[lang].filter(i => { const st = stOf(i.id); return st && (st.lapses || 0) >= 2 && (st.ivl || 0) < MATURE && st.last && dayDiff(t, st.last) < 30; })
    .sort((a, b) => { const x = stOf(a.id), y = stOf(b.id); return (y.lapses - x.lapses) || ((y.d || 5) - (x.d || 5)); }).slice(0, 6);
}
// Gemeinsames Thema der hartnäckigen Sätze: das Muster ist aufschlussreicher als der einzelne Satz
function hardPattern(lang, list){
  const n = {}; list.forEach(i => { if (i.trap && trapMeta(lang, i.trap)) n[i.trap] = (n[i.trap] || 0) + 1; });
  const top = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
  return top && n[top] >= 2 ? { trap:top, n:n[top] } : null;
}
// Zeilen der Fehlerquoten (Heute, Themenliste, Karte „Wie du Fehler machst“): Name und Zahl oben, Grafik darunter über die volle Breite.
const mLine = (name, right, sub) => `<span class="mtop"><span class="mname">${name}</span><span class="mright">${right}</span></span>${sub ? `<span class="msub">${sub}</span>` : ''}`;
// Schätzung aus dem Fehlermodell: Punkt = Posterior-Mittel, dunkel 50 %, hell 95 %, Strich = Schnitt aller Themen (μ).
// Skala bis 50, 75 oder 100 %, je nachdem, wie weit der breiteste Bereich reicht; darunter eine Achse mit 25er-Schritten.
const modelScale = (list, mu) => { const top = Math.max(mu, ...list.map(x => x.hi)); return top <= 0.5 ? 0.5 : top <= 0.75 ? 0.75 : 1; };
// prev (optional): Schätzung vor der Runde (Rundenende), als Ring. Er ist größer als der Punkt: Meist verschiebt ein Tagwerk ein Thema
// nur um 0,4 Punkte, dann sitzt der Punkt etwas außermittig im Ring (bis 26.12.19 gleich groß und darunter, also meist unsichtbar)
function modelStripHtml(x, mu, max, prev){
  const f = v => Math.min(1, v / max) * 100, at = v => `${f(v).toFixed(1)}%`, span = (a, b) => `left:${at(a)}; width:${(f(b) - f(a)).toFixed(1)}%`;
  return `<span class="mstrip" aria-hidden="true"><i class="m95" style="${span(x.lo, x.hi)}"></i><i class="m50" style="${span(x.lo50, x.hi50)}"></i>${prev == null ? '' : `<i class="mring" style="left:${at(prev)}"></i>`}<i class="mdot${prev == null ? '' : ' now'}" style="left:${at(x.mean)}"></i><i class="mmu" style="left:${at(mu)}"></i></span>`;
}
// Übrige Themen auf Heute (seit 24.139.0): je Thema nur die Schätzung als kleiner Punkt, auf derselben Skala und mit demselben
// Schnitt wie die Streifen darüber; ohne Bereiche, die stünden bei zehn und mehr Themen übereinander. Dicht beieinander werden
// die Punkte dunkler.
function modelDotsHtml(list, mu, max){
  const at = v => `${(Math.min(1, v / max) * 100).toFixed(1)}%`;
  return `<span class="mstrip mdots" aria-hidden="true"><i class="mmu" style="left:${at(mu)}"></i>${list.map(x => `<i class="mpt" style="left:${at(x.mean)}"></i>`).join('')}</span>`;
}
const modelAxisHtml = max => `<div class="maxis" aria-hidden="true">${Array.from({ length:Math.round(max * 4) + 1 }, (_, i) => `<span style="left:${(i / (max * 4) * 100).toFixed(1)}%">${i * 25}\u00a0%</span>`).join('')}</div>`;
const modelAria = (label, x) => `${label}: geschätzte Fehlerquote ${pct(x.mean)}, wahrscheinlich ${pct(x.lo)} bis ${pct(x.hi)}`;
// Quote rechts in der Zeile. „Klar über Schnitt“ (clearSet, Hysterese 90/60) ist rot hinterlegt, gleich auf Heute, in der
// Themenliste, in „Thema üben“ und im Themenblatt (bis 24.74 als roter Text unter dem Namen). Die Hinterlegung ragt nach rechts
// in den Rand, die Ziffern stehen wie in jeder anderen Zeile; .mval gibt der Quote eine feste Breite, damit Pfeile fluchten.
const pctPill = (r, clear) => `<span class="mpct${clear ? ' cl' : ''}">${pct(r)}</span>`;
const modelRight = x => `<span class="mval">${pctPill(x.mean, x.clear)}</span>`;
// Veränderungspfeil (topicChange, part_model.js): Zickzack wie ein Verlauf mit Schwankung, steigend = mehr Fehler.
// Drei Stufen der Kräftigkeit nach der Sicherheit, ohne Farbe: Farbe würde Gewissheit behaupten, Rot heißt schon „Fehlerquote“.
// Bei kaum Unterschied kein Pfeil (keine Aussage), nicht „→“: Gleich geblieben wäre ebenso eine Behauptung.
const ARW = { up:'<polyline points="1.5,11 5.5,6.5 8.5,8.5 14,3"/><polyline points="9.5,3 14,3 14,7.5"/>', down:'<polyline points="1.5,1 5.5,5.5 8.5,3.5 14,9"/><polyline points="9.5,9 14,9 14,4.5"/>' };
const arrowSvg = (better, lvl) => `<svg class="arw l${lvl}" viewBox="0 0 16 12" aria-hidden="true">${ARW[better ? 'down' : 'up']}</svg>`;
const changeSlot = c => `<span class="aslot">${c && c.lvl ? arrowSvg(c.better, c.lvl) : ''}</span>`;
// Wahrscheinlichkeit im Text: nie „100 %“ oder „0 %“, das behauptete Gewissheit
const probPct = q => (q >= 0.995 ? 'über 99\u00a0%' : q < 0.005 ? 'unter 1\u00a0%' : pct(q));
const changeWord = c => `${c.better ? 'besser' : 'schlechter'} mit ${probPct(c.better ? c.p : 1 - c.p)} Wahrscheinlichkeit`;
// Legende mit Zeichen statt Sätzen; „Schätzung“ öffnet die Erklärung (Begriff „schaetzung“)
// Begriff „Geschätzte Fehlerquote“: der Balken als beschriftetes Beispiel statt zweier Sätze (24.126.0). Werte wie im Beispiel des
// Begriffs: Schnitt 17 %, geschätzt 24 %, 50 % zwischen 19 und 29 %, 95 % zwischen 11 und 40 %; Achse 0 bis 50 %.
function estFigHtml(){
  const x = p => +(12 + p * 6.32).toFixed(1), mu = x(17), dot = x(24), lo = x(11), hi = x(40), lo50 = x(19), hi50 = x(29);
  return `<svg class="estfig" viewBox="0 0 340 108" role="img" aria-label="Beispiel: Der Punkt ist die Schätzung, der Strich dein Schnitt. Im dunklen Bereich liegt die wahre Quote mit 50 %, im hellen mit 95 % Wahrscheinlichkeit.">
    <text class="ef-t" x="${mu + 4}" y="15" text-anchor="end">dein Schnitt</text><path class="ef-l" d="M${mu} 20V40"/>
    <text class="ef-t" x="${dot - 4}" y="15">Schätzung</text><path class="ef-l" d="M${dot} 20V43"/>
    <rect class="ef-track" x="12" y="49" width="316" height="2" rx="1"/><rect class="ef-95" x="${lo}" y="46" width="${+(hi - lo).toFixed(1)}" height="8" rx="2"/><rect class="ef-50" x="${lo50}" y="46" width="${+(hi50 - lo50).toFixed(1)}" height="8" rx="2"/>
    <rect class="ef-mu" x="${mu - 1}" y="41" width="2" height="18" rx="1"/><circle class="ef-dot" cx="${dot}" cy="50" r="5"/>
    <path class="ef-l" d="M${lo50} 58V64H${hi50}V58"/><text class="ef-t" x="${(lo50 + hi50) / 2}" y="78" text-anchor="middle">wahre Quote: zu 50 % hier</text>
    <path class="ef-g" d="M${lo} 56V84M${hi} 56V84"/><path class="ef-l" d="M${lo} 84V88H${hi}V84"/><text class="ef-t" x="${(lo + hi) / 2}" y="102" text-anchor="middle">zu 95 % hier</text>
  </svg>`;
}
const modelKeyHtml = (mu, /** @type {any} */ o = {}) => `<span class="mkey"><span><i class="mk-dot"></i><button type="button" class="term" data-a="term" data-k="schaetzung">Schätzung</button></span><span><i class="mk-band"></i>Bereich</span><span><i class="mk-mu"></i>${o.mu || 'Schnitt'} ${o.fine ? `${o.fine}\u00a0%` : pct(mu)}</span>${o.clear ? '<span><span class="mpct cl kpill">%</span>klar über Schnitt</span>' : ''}</span>`;
const changeKeyHtml = () => `<p class="legend akey"><span class="nobr">${arrowSvg(true, 3)}${arrowSvg(true, 1)} besser,</span> <span class="nobr">${arrowSvg(false, 3)} schlechter</span> als die vier Wochen davor; kräftiger = sicherer</p>`;
// Fehlerquoten teilen eine Skala: bis 50, 75 oder 100 %
const rateScale = top => (top <= 0.5 ? 0.5 : top <= 0.75 ? 0.75 : 1);
// Jedes Thema mit Eintrag in TRAPS öffnet sein Themenblatt (seit 24.109.0 auch Genus, Uhrzeiten und Zahlen); „Eigene Sätze“ hat keins.
// num: das Themenblatt öffnet auf „Deine Zahlen“ (aus der Themenliste in Fortschritt)
const topicOpen = (lang, id, num) => trapMeta(lang, id) ? `button type="button" data-a="topic" data-t="${id}"${num ? ' data-z="1"' : ''}` : '';
// Themen im Sprach-Tab (seit 24.75 statt Themenraster und Reiter „Thema“ der Karte „Fehler“): alle Themen mit Schätzung, nach
// Schätzung sortiert, je Zeile Quote, Streifen und Veränderungspfeil. Die Themen ohne Schätzung folgen als Verweise.
// „Geübt“ und „gefestigt“ je Thema stehen im Themenblatt und in „Thema üben“: Sie sagen, was der Plan schon gebracht hat,
// nicht, wo du Fehler machst.
// Fehlerquote über Monate (seit 24.107.0): dein Schnitt an jeder Stützstelle (errHistory), 50-%-Bereich als Band, rot wie alle
// Fehlerquoten. Darüber der Vergleich mit vor vier Wochen, bei kürzerem Verlauf mit der ersten Schätzung. Ab drei Schätzungen.
function errTrendHtml(lang){
  const H = errHistory(lang), i0 = H.pts.findIndex(p => p.mu != null);
  if (i0 < 0) return '';
  const pts = H.pts.slice(i0).map(p => Object.assign({ ds:p.end }, p));
  if (pts.filter(p => p.mu != null).length < 3) return '';
  const n = pts.length, lastI = n - 1, z = pts[lastI], X = i => PC.L + (n === 1 ? 0 : i / (n - 1)) * (PC.W - PC.L - PC.R);
  const max = Math.max(0.05, ...pts.filter(p => p.hi != null).map(p => p.hi));
  // Höchstens vier Abstände auf der Achse, in Stufen von 5, 10, 20 oder 25 Prozentpunkten
  const st = [0.05, 0.1, 0.2, 0.25].find(x => Math.ceil(max * 1.1 / x) <= 4) || 0.25, top = Math.ceil(max * 1.1 / st) * st, Y = v => PC.T + (1 - v / top) * (PC.H - PC.T - PC.B);
  let grid = '';
  for (let v = 0; v <= top + 1e-9; v += st) grid += `<line x1="${PC.L}" x2="${PC.W - PC.R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="gl"/><text x="${PC.L - 6}" y="${(Y(v) + 3).toFixed(1)}" class="yl">${Math.round(v * 100)}\u00a0%</text>`;
  let inner = '';
  runsOf(pts, p => p.mu != null).forEach(idx => {
    const lv = stackLevels(pts, idx, [p => p.lo, p => p.hi - p.lo]);
    inner += `<path d="${bandPath(idx, lv[1], lv[2], X, Y)}" class="pca a-bad"/><path d="${linePath(idx, idx.map(i => pts[i].mu), X, Y)}" class="pcl l-bad"/>`;
  });
  const cells = [{ v:pts.map(p => (p.mu == null ? null : pct(p.mu))), key:'lk l-bad', label:'Schnitt' },
    { v:pts.map(p => (p.lo == null ? null : `${Math.round(p.lo * 100)}–${pct(p.hi)}`)), key:'sq k-bad', label:'50-%-Bereich' }];
  const back = pts.findIndex(p => dayDiff(z.ds, p.ds) <= 28 && p.mu != null), a = back >= 0 && dayDiff(z.ds, pts[back].ds) >= 6 ? pts[back] : null;
  // War der Schnitt damals noch unsicher (50-%-Bereich über 3,5 Punkte, etwa in den ersten Wochen oder nach einer Pause), steht der
  // Bereich da statt einer Zahl (seit 24.161.0): „vor 4 Wochen 13 %“ wirkte am 18.12. genauer, als es war (11 bis 17 %).
  const then = a ? (a.lo != null && a.hi - a.lo > 0.035 ? `${Math.round(a.lo * 100)}–${pct(a.hi)}` : pct(a.mu)) : '';
  const extra = a ? `, ${dayDiff(z.ds, a.ds) >= 27 ? 'vor 4 Wochen' : `am ${pcDate(a.ds)}`} ${then}` : '';
  const D = { pts, cells, span:dayDiff(z.ds, pts[0].ds) };
  const dots = [{ y:pts.map(p => (p.mu == null ? null : Y(p.mu))), cls:'d-bad' }];
  return `<h3 class="grp">Fehlerquote</h3><div class="chart erchart"><p class="pcstat"><b>${pct(z.mu)}</b> ${termBtn('schaetzung', 'im Schnitt')}${extra}</p>`
    + pcSvg(D, inner, grid, dots, `Fehlerquote im Schnitt deiner Themen im Verlauf: jetzt ${pct(z.mu)}`, 'ercsvg') + pcCells(D) + '</div>';
}
function topicListHtml(lang){
  // id: Ziel der übrigen Themen auf Heute (toerr)
  const M = topicModel(lang), C = topicChange(lang), cl = clearSet(lang), head = '<h3 class="grp" id="themen">Themen</h3>';
  const est = M.fitted ? M.topics.filter(x => x.n >= MODEL.MIN_N) : [], known = new Set(est.map(x => x.id));
  const rest = topicIds(lang).filter(id => !known.has(id) && trapMeta(lang, id));
  const restLine = rest.length ? `<p class="legend">${est.length ? 'Noch ohne Schätzung' : 'Regel und Beispiele'}: ${rest.map((id, i) => nobr(`<button type="button" class="link inl" data-a="topic" data-t="${id}">${esc(keepHyph(trapLabel(lang, id)))}</button>${focusTag(lang, id) ? ' (Schwerpunkt)' : ''}${i < rest.length - 1 ? ',' : '.'}`)).join(' ')}</p>` : '';
  if (!est.length) return restLine ? `${head}<div class="chart">${restLine.replace('class="legend"', 'class="legend m0"')}</div>` : '';
  const max = modelScale(est, M.mu), arrows = C.ready;
  const rows = est.map((x, i) => {
    const c = C.topics[x.id], label = trapLabel(lang, x.id), open = topicOpen(lang, x.id, true), clear = cl.has(x.id);
    const aria = modelAria(label, x) + (clear ? ', klar über Schnitt' : '') + (arrows && c && c.lvl ? `, ${changeWord(c)}` : '') + (focusTag(lang, x.id) ? ', Schwerpunkt der Woche' : '');
    return `<${open || 'div'} class="mrow${i === est.length - 1 ? ' mlast' : ''}" aria-label="${esc(aria)}">${mLine(esc(keepHyph(label)) + focusTag(lang, x.id), (arrows ? changeSlot(c) : '') + `<span class="mval">${pctPill(x.mean, clear)}</span>`)}${modelStripHtml(x, M.mu, max)}</${open ? 'button' : 'div'}>`;
  }).join('');
  const change = arrows ? changeKeyHtml() : '';
  return `${head}<div class="chart"><div class="erows">${rows}${modelAxisHtml(max)}</div><p class="legend">${modelKeyHtml(M.mu, { clear:true })}</p>${change}${restLine}</div>`;
}
// Karte „Wie du Fehler machst“ im Sprach-Tab (bis 24.74 „Fehler“ mit dem Reiter „Thema“, der jetzt die Themenliste ist).
// Übungsart und Wortart: Fehlerquote mit demselben Modell wie die Themen (Vergessen, eigener Schnitt, rot wie jede Fehlerquote),
// jede Zeile klappt auf. Sätze: hartnäckige Sätze.
// Letzte 30 Tage für die aufgeklappten Zeilen: je Übungsart (t:) oder Wortart (w:) die Summe (tot), die Themen mit
// [Aufgaben, Fehler] aus x:Übungsart|Thema oder y:Wortart|Thema (top, nach Fehlern, dann Quote) und bei Übungsarten die Arten
// der Fehler aus f:Übungsart|Art (kinds, nach Anzahl)
function errDetData(lang, tp, xp){
  const t = today(), by = {}, tot = {}, kn = {};
  Object.keys(DB.tlog || {}).forEach(d => {
    const L = DB.tlog[d] && DB.tlog[d][lang], age = dayDiff(t, d); if (!L || age < 0 || age >= 30) return;
    Object.keys(L).forEach(key => {
      const v = L[key], [pre, rest] = [key.slice(0, 2), key.slice(2)];
      if (pre === tp + ':' && Array.isArray(v)) { const x = tot[rest] = tot[rest] || { n:0, k:0 }; x.n += v[0]; x.k += v[1]; return; }
      const [a, b] = rest.split('|'); if (!b) return;
      if (pre === xp + ':' && Array.isArray(v) && trapMeta(lang, b)) { const m = by[a] = by[a] || {}, x = m[b] = m[b] || { id:b, n:0, k:0 }; x.n += v[0]; x.k += v[1]; }
      else if (xp === 'x' && pre === 'f:' && typeof v === 'number') { const m = kn[a] = kn[a] || {}; m[b] = (m[b] || 0) + v; }
    });
  });
  const top = {}, kinds = {};
  Object.keys(by).forEach(c => { top[c] = Object.values(by[c]).sort((p, q) => q.k - p.k || q.k / q.n - p.k / p.n); });
  Object.keys(kn).forEach(c => { kinds[c] = Object.entries(kn[c]).filter(([k, n]) => KIND_LABEL(k) && n > 0).sort((p, q) => q[1] - p[1]); });
  return { tot, top, kinds };
}
const KIND_LABEL = k => (k === 'gave' ? 'Weiß ich nicht' : ERR_KINDS[k] ? ERR_KINDS[k][0] : '');
// Was eine Übungsart verlangt und was zu einer Wortart gehört: die erste Zeile der aufgeklappten Zeile
const ERR_TYPE_DESC = { free:'Den ganzen Satz übersetzen.', gap:'Ein Wort oder eine Form im Satz ergänzen.', tiles:'Wörter in die richtige Reihenfolge bringen.',
  hear:'Einen gehörten Satz oder Preis aufschreiben.', spot:'Das falsche Wort im Satz finden.', genus:'Das Genus eines Nomens wählen.',
  time:'Uhrzeiten und Preise in Worten oder Ziffern schreiben.', trans:'Einen Satz umbauen, etwa in eine andere Zeitform.' };
const WC_DESC = { verb:['Verbformen, auch Hilfs- und Modalverben', { sv:'är, har, ska', es:'he, estaba, fuera' }], prep:['Zum Beispiel', { sv:'i, på, om, till', es:'a, en, de, por, para' }],
  art:['Artikel und Pronomen', { sv:'en, den, sin, honom', es:'el, la, lo, le, se' }], form:[{ sv:'Endungen von Nomen und Adjektiven für Zahl, Genus und Bestimmtheit', es:'Endungen von Nomen und Adjektiven für Zahl und Genus' }, null],
  func:['Konjunktionen, Partikeln und kleine Adverbien', { sv:'då, där, ju, nog', es:'como, donde, ya, también' }] };
const wcDesc = (lang, id) => { const [t0, ex] = WC_DESC[id] || ['', null], t = typeof t0 === 'string' ? t0 : t0[lang]; return ex ? `${t}${id === 'prep' ? '' : ' wie'} ${ex[lang].split(', ').map(w => `<span class="tlw" lang="${lang}">${w}</span>`).join(', ')}.` : `${t}.`; };
// Aufgeklappte Zeile, bei Übungsart und Wortart gleich gebaut (seit 24.174.0): worum es geht, die letzten 30 Tage, die Themen mit
// den meisten Fehlern (kommt alles aus einem Thema, nur der Verweis darauf, ohne dieselbe Zahl ein zweites Mal), bei Übungsarten
// mit Tippen die Art der Fehler. Bis 24.173 klappte nur Wortart auf, mit Zahl und Themen.
// Freie Übersetzungen der letzten 30 Tage: Wörter [n, falsch] und je Längenklasse [n, falsch] (noteWords)
function wordStats(lang){
  const t = today(), w = [0, 0], len = [[0, 0], [0, 0], [0, 0], [0, 0]];
  Object.keys(DB.tlog || {}).forEach(d => { const L = DB.tlog[d] && DB.tlog[d][lang], age = dayDiff(t, d); if (!L || age < 0 || age >= 30) return;
    const add = (z, v) => { if (v) { z[0] += v[0]; z[1] += v[1]; } }; add(w, L['n:free']); len.forEach((z, i) => add(z, L['l:' + (i + 1)])); });
  return { w, len };
}
const WORDS_MIN = 100;
function errDetHtml(lang, id, cls, desc, t30, topics, kinds, len, ear){
  const link = (y, inl) => `<button type="button" class="link${inl ? ' inl' : ''}" data-a="topic" data-t="${y.id}">${esc(keepHyph(trapLabel(lang, y.id)))}</button>`;
  const row = (l, r) => `<p class="wct">${l}<span>${r}</span></p>`;
  const tops = topics.filter(y => y.k).slice(0, 3);
  let h = `<p class="wccap">${desc}</p>` + row('<span class="wck">Letzte 30 Tage</span>', t30.n ? ofWrong(t30.k, t30.n) : 'keine Aufgaben');
  if (topics.length === 1 && tops.length) h += `<p class="wct"><span class="wck">Alle Fehler im Thema ${link(topics[0], true)}</span></p>`;
  else if (tops.length) h += '<p class="wcsub">Am häufigsten falsch in</p>' + tops.map(y => row(link(y), `${y.k} von ${y.n}`)).join('');
  if (len) h += '<p class="wcsub">Falsch nach Satzlänge</p>' + len.map(([n, k], i) => (n ? row(`<span class="wck">${LEN_LABEL[i]}</span>`, `${k} von ${n}`) : '')).join('');
  if (ear && ear.length) h += '<p class="wcsub">Im Hördiktat überhört</p>' + ear.map(x => row(`<span class="wck">${ruleHtml(x.label, lang)}</span>`, `${x.k} von ${x.n}`)).join('');
  if (kinds && kinds.length) h += '<p class="wcsub">Art der Fehler</p>' + kinds.map(([k, n]) => row(`<span class="wck">${KIND_LABEL(k)}</span>`, n)).join('');
  return `<div class="wcdet${cls}" id="${id}">${h}</div>`;
}
function errorWaysHtml(lang){
  const hard = hardSentences(lang), T = typeModel(lang), W = rateModel(lang, 'w');
  const types = T.fitted ? T.topics.filter(x => x.n >= MODEL.MIN_N && ERR_TYPES[x.id]) : [];
  const classes = W.fitted ? W.topics.filter(x => x.n >= MODEL.MIN_N && WC_LABEL[x.id]) : [];
  const head = '<h3 class="grp">Wie du Fehler machst</h3>';
  if (!types.length && !classes.length && !hard.length) return '';
  // Reiter ohne Daten fehlen (Wortart erst mit Schätzungen, seit 24.112.0 statt der Fehlerarten als Anzahl); „Sätze“ immer
  const tabs = [['t', 'Übungsart', types.length], ['e', 'Wortart', classes.length], ['s', 'Sätze', 1]].filter(x => x[2]);
  const tab = tabs.some(x => x[0] === S.errTab) ? S.errTab : types.length ? 't' : classes.length ? 'e' : 's';
  const seg = `<div class="minseg errseg" role="radiogroup">${tabs.map(([k, l]) => `<button type="button" role="radio" aria-checked="${tab === k}" data-a="errtab" data-t="${k}">${l}</button>`).join('')}</div>`;
  let body = '', note = '';
  const last = (i, n) => (i === n - 1 ? ' mlast' : '');
  if (tab === 's') {
    body = `${hard.length ? '<p class="legend">Bei Wiederholungen mindestens zweimal nicht gewusst</p>' : ''}<div class="erows">${hard.map((i, j) => { const st = stOf(i.id), tap = !!(i.trap && trapMeta(lang, i.trap)), tag = tap ? 'button' : 'div';
      return `<${tap ? `button type="button" data-a="topic" data-t="${i.trap}"` : 'div'} class="mrow msent${last(j, hard.length)}">${mLine(`<span lang="${lang}">${esc(i.target)}</span>`, `<span class="mpct">${st.lapses}×</span>`, esc(i.de))}${tap ? `<span class="msub stp">${esc(keepHyph(trapLabel(lang, i.trap)))}${st.rest ? ' · ruht' : ''}</span>` : ''}</${tag}>`; }).join('')}</div>`;
    const pat = hardPattern(lang, hard);
    note = !hard.length ? 'Gerade kein Satz, den du bei Wiederholungen mehrmals nicht wusstest.'
      : `${pat ? `Am häufigsten: <b>${esc(keepHyph(trapLabel(lang, pat.trap)))}</b>, ${pat.n} von ${hard.length}. ` : ''}${hard.some(i => stOf(i.id).rest) ? '„Ruht“: kommt wieder, wenn das Thema diese Stufe erreicht.' : ''}`;
  } else {
    // Übungsart und Wortart: Fehlerquote mit Bereich. Jede Zeile klappt auf (Pfeil wie am Rundenende), siehe errDetHtml;
    // Übungsarten seit 24.174.0, vorher nur Wortarten
    const ty = tab === 't', M = ty ? T : W, rows = ty ? types : classes, names = ty ? ERR_TYPES : WC_LABEL, max = modelScale(rows, M.mu);
    const D = errDetData(lang, ty ? 't' : 'w', ty ? 'x' : 'y'), ws = ty ? wordStats(lang) : null, openId = ty ? S.etOpen : S.wcOpen, act = ty ? 'etopen' : 'wcopen', pre = ty ? 'etd-' : 'wcd-';
    body = `<div class="erows">${rows.map((x, i) => {
      const open = openId === x.id, lastRow = last(i, rows.length), free = ty && x.id === 'free';
      // Ein falsches Wort macht den Satz falsch: daneben, wie viele Wörter stimmten (seit 26.12.9)
      const sub = free && ws.w[0] >= WORDS_MIN ? `${pct(1 - ws.w[1] / ws.w[0])} der Wörter richtig` : '';
      const row = `<button type="button" class="mrow${open ? ' open' : lastRow ? ' mlast' : ''}" data-a="${act}" data-t="${x.id}" aria-expanded="${open}" aria-controls="${pre}${x.id}" aria-label="${esc(modelAria(names[x.id], x) + (sub ? `, ${sub}` : ''))}">${mLine(esc(names[x.id]), `<span class="mval">${pctPill(x.mean)}</span>`, sub)}${modelStripHtml(x, M.mu, max)}</button>`;
      if (!open) return row;
      return row + errDetHtml(lang, pre + x.id, lastRow, ty ? ERR_TYPE_DESC[x.id] : wcDesc(lang, x.id), D.tot[x.id] || { n:0, k:0 }, D.top[x.id] || [], ty ? D.kinds[x.id] : null, free && ws.len.some(v => v[0]) ? ws.len : null, ty && x.id === 'hear' ? earRows(lang) : null);
    }).join('')}${modelAxisHtml(max)}</div><p class="legend">${modelKeyHtml(M.mu, { mu:ty ? 'Schnitt der Übungsarten' : 'Schnitt der Wortarten' })}</p>`;
  }
  return `${head}<div class="chart">${seg}${body}${note ? `<p class="legend">${note}</p>` : ''}</div>`;
}
// Wann wird geübt? Aufgaben pro Stunde, letzte 60 Tage: die Verteilung über den Tag und die zwei häufigsten Stunden
function hoursHtml(){
  const t = today(), h = new Array(24).fill(0); let days = 0;
  Object.keys(DB.tlog || {}).forEach(d => { if (dayDiff(t, d) >= 60 || !DB.tlog[d].h) return; days++; Object.keys(DB.tlog[d].h).forEach(k => { h[k] += DB.tlog[d].h[k]; }); });
  if (days < 5) return '';
  const max = Math.max(1, ...h), W = 24 * 13, H = 54;
  const best = hourPeak(h);
  const bars = h.map((v, i) => `<rect x="${i * 13 + 1}" y="${H - 14 - Math.max(v ? 2 : 0, v / max * (H - 18))}" width="11" height="${Math.max(v ? 2 : 0, v / max * (H - 18))}" rx="2" class="${i === best || i === (best + 1) % 24 ? 'hb hi' : 'hb'}"/>`).join('');
  const ticks = [0, 6, 12, 18].map(i => `<text x="${i * 13 + 1}" y="${H - 2}">${i}</text>`).join('') + `<text x="${W}" y="${H - 2}" text-anchor="end">24</text>`;
  return `<h3 class="grp">Wann du übst</h3><div class="chart"><svg class="hours" viewBox="0 0 ${W} ${H}" role="img" aria-label="Aufgaben nach Uhrzeit"><line x1="0" x2="${W}" y1="${H - 13}" y2="${H - 13}" class="axis"/>${bars}${ticks}</svg><p class="legend">Am häufigsten zwischen ${best} und ${(best + 2) % 24} Uhr, letzte\u00a060\u00a0Tage.</p></div>`;
}
// Verschiedene Wörter (Grundformen) in deinen Sätzen
function vocabCount(lang){
  const all = new Set(), firm = new Set();
  BANK[lang].forEach(i => {
    const st = stOf(i.id); if (!st) return;
    tokens(i.target).forEach(w => {
      const k = w.toLowerCase(); if (!/[a-zåäöéáíóúñü]/i.test(k)) return;
      const e = lookupWord(lang, k), base = (e && e.l) || k;
      all.add(base); if ((st.ivl || 0) >= MATURE) firm.add(base);
    });
  });
  return { all:all.size, firm:firm.size };
}
