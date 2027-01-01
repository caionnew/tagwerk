/* ===================== Neue Übungsformen ===================== */

/* ---------- 1) Fehler finden: Satz prüfen, den typischen Fehler finden und verbessern ---------- */
// Ein Teil der Sätze ist richtig („Kein Fehler“). Sonst wäre die Aufgabe nur Suchen: Das einzige ser/estar oder por/para im Satz muss falsch sein.
// fix: die richtige Form zum Eintippen, nur wo sie nicht schon aus dem Finden folgt (Subjuntivo, Indefinido, Präteritum, bestimmte Form).
// Bei Paaren (ser/estar, por/para, en/ett, Stellung) ergibt sich die Verbesserung von selbst, da reicht das Antippen.
const spotData = (de, wrongWords, wrongIdx, fixed, note, trap, fix) => {
  const words = wrongWords.slice(), last = words.length - 1;
  if (endsSentence(fixed) && !endsSentence(words[last])) words[last] += fixed.slice(-1);
  return { kind:'spot', deLine:de, words, wrong:wrongIdx, full:fixed, answers:[fixed], note, trap, fix:fix || null, label:'Finde den Fehler' };
};
// Dieselbe Aufgabe als richtiger Satz
const spotOk = d => Object.assign({}, d, { words:d.full.split(' '), wrong:[], fix:null });
const SPOT_OK = 0.4;
// Welche Wörter der Lösung neu sind: alles außerhalb der längsten gemeinsamen Wortfolge (ohne Satzzeichen, Groß/klein egal)
function spotChanged(words, fixed){
  const k = w => punctKey(w).toLowerCase(), b = fixed.map(k);
  const keep = new Set(lcsPairs(words.map(k), b).map(p => p[1]));
  return new Set(b.map((_, x) => x).filter(x => !keep.has(x)));
}
const spotVariant = (d, roll = Math.random()) => (roll < SPOT_OK ? spotOk(d) : d);
// Schwedisch: Stellung von inte & Co. (aus den Bausteinen von genInte)
// mode: 'inv' = Inversion, 'bisats' = Stellung des Adverbs (Nebensatz oder Hauptsatz), sonst zufällig
function spotInteSv(mode){
  const vp = pick(VP_SV), adv = pick(vp[2]), s = pick(SUBJ_INTE);
  const fill = t => t.replace('{S}', s[1]).replace('{s}', s[2]).replace('{V}', vp[3][s[3]]).replace('{A}', ADV_DE[adv]);
  const rest = vp[1] ? vp[1].split(' ') : [];
  const roll = mode === 'inv' ? 0.5 : mode === 'bisats' ? (Math.random() < 0.65 ? 0.2 : 0.9) : Math.random();
  if (roll < 0.45) {
    const intro = pick(INTRO_SV.filter(x => x[2].split(' ').includes(adv) && !(x[3] === 0 && s[3] === 0)));
    const head = intro[0].split(' ');
    const right = head.concat([s[0], adv, vp[0]], rest), wrong = head.concat([s[0], vp[0], adv], rest);
    return spotData(`${intro[1]} ${fill(vp[5])}.`, wrong, [head.length + 1, head.length + 2], right.join(' ') + '.', `Im Nebensatz steht „${adv}“ vor dem Verb: … ${s[0]} ${adv} ${vp[0]}.`, 'bisats');
  }
  if (roll < 0.75) {
    const front = vp[6].split(' ');
    const right = front.concat([vp[0], s[0], adv], rest), wrong = front.concat([s[0], vp[0], adv], rest);
    return spotData(`${vp[7]} ${fill(vp[4].replace('{S} {V}', '{V} {s}'))}.`, wrong, [front.length, front.length + 1], right.join(' ') + '.', `Steht etwas anderes vorn, kommt erst das Verb, dann das Subjekt: ${vp[6]} ${vp[0]} ${s[0]}.`, 'inversion');
  }
  const S0 = capFirst(s[0]);
  const right = [S0, vp[0], adv].concat(rest), wrong = [S0, adv, vp[0]].concat(rest);
  return spotData(`${fill(vp[4])}.`, wrong, [1, 2], right.join(' ') + '.', `Im Hauptsatz steht „${adv}“ nach dem Verb: ${s[0]} ${vp[0]} ${adv}. Vor dem Verb steht es nur im Nebensatz.`, 'bisats');
}
// Schwedisch: Präteritum statt „har …“ bei einem Zeitpunkt
const PAST_TIMES = [['Gestern', 'Igår'], ['Letzte Woche', 'Förra veckan'], ['Letzten Sommer', 'I somras'], ['Vor zwei Jahren', 'För två år sedan']];
function spotTempusSv(){
  const v = pick(VERBS_SV), s = pick(SUBJ_SV), tm = pick(PAST_TIMES);
  const obj = v[4].split(' ');
  const front = tm[1].split(' ');
  const right = front.concat([v[1], s[1]], obj), wrong = front.concat(['har', s[1], v[2]], obj);
  const de = `${tm[0]} ${v[6] === 's' ? s[3] : s[2]} ${s[0]} ${v[3]} ${v[5]}.`;
  return spotData(de, wrong, [front.length, front.length + 2], right.join(' ') + '.', `Mit einem Zeitpunkt in der Vergangenheit steht Präteritum (${v[1]}), nicht „har ${v[2]}“.`, 'tempus', [v[1], `${v[1]} ${s[1]}`]);
}
// Schwedisch: Adjektiv und bestimmte Form
function spotNpSv(){
  const N = pick(NOUNS), [de, g, dePl, sv, art, def, pl, defPl, allowed] = N;
  const A = ADJS[pick(allowed.split(''))], f = svForms(A[2]), ett = art === 'ett', da = DE_ART[g];
  const type = pick(['indef', 'def', 'defpl']);
  if (type === 'indef') {
    const good = ett ? f.t : f.base, bad = ett ? f.base : f.t;
    if (good === bad) return spotNpSv();
    return spotData(`Da ist ${da[0]} ${A[1]}${da[2]} ${de}.`, ['Där', 'är', art, bad, sv], [3], `Där är ${art} ${good} ${sv}.`, `${sv} ist ein ${art}-Wort, darum ${ett ? 'die t-Form' : 'die Grundform'}: ${art} ${good} ${sv}.`, 'species');
  }
  if (type === 'def') {
    const artDef = ett ? 'det' : 'den';
    if (Math.random() < 0.5) return spotData(`Da ist ${da[1]} ${A[1]}e ${de}.`, ['Där', 'är', artDef, f.defSg, sv], [4], `Där är ${artDef} ${f.defSg} ${def}.`, `Doppelte Bestimmtheit: ${artDef} ${f.defSg} ${def}. Das Substantiv bekommt trotzdem die Endung.`, 'species', [def]);
    const wrongArt = ett ? 'den' : 'det';
    return spotData(`Da ist ${da[1]} ${A[1]}e ${de}.`, ['Där', 'är', wrongArt, f.defSg, def], [2], `Där är ${artDef} ${f.defSg} ${def}.`, `${sv} ist ein ${art}-Wort, darum ${artDef}: ${artDef} ${f.defSg} ${def}.`, 'species');
  }
  return spotData(`Da sind die ${A[1]}en ${dePl}.`, ['Där', 'är', 'de', f.pl, pl], [4], `Där är de ${f.pl} ${defPl}.`, `Im Plural mit de braucht auch das Substantiv die bestimmte Form: de ${f.pl} ${defPl}.`, 'species', [defPl]);
}
// Spanisch: ser/estar und por/para vertauscht (aus den Generatoren)
const SE_SWAP = { soy:'estoy', eres:'estás', es:'está', somos:'estamos', son:'están', estoy:'soy', estás:'eres', está:'es', estamos:'somos', están:'son' };
function spotSwapEs(gen, swap, trap){
  const d = gen();
  const toks = d.prompt.split(' '), i = toks.findIndex(t => t.includes('___'));
  const ans = d.answers[0], wrongForm = swap(ans);
  const w = toks.slice(); w[i] = toks[i].replace('___', wrongForm);
  if (i === 0) w[0] = capFirst(w[0]);
  return spotData(d.deLine, w, [i], capFirst(d.full), d.note, trap);
}
// Spanisch: Subjuntivo und Indefinido aus der Satzbank
const HABER = ['he', 'has', 'ha', 'hemos', 'han'];
// Warum hier Subjuntivo: nach dem Auslöser im Satz, sonst die Erklärung des Satzes oder die allgemeine Regel
/** @type {any[][]} */
const SUBJ_WHY = [
  [/\bojalá\b/i, 'Nach ojalá (hoffentlich) steht immer der Subjuntivo'],
  [/\bno creo que\b/i, 'Nach verneintem creer que (Zweifel) steht der Subjuntivo'],
  [/\b(quiero|quieres|quiere|queremos|quieren) que\b/i, 'Nach querer que (jemand will, dass ein anderer etwas tut) steht der Subjuntivo'],
  [/\b(espero|esperas|espera|esperamos|esperan) que\b/i, 'Nach esperar que (Wunsch) steht der Subjuntivo'],
  [/\balegro de que\b/i, 'Nach einem Gefühl (me alegro de que) steht der Subjuntivo'],
  [/\bpara que\b/i, 'Nach para que (damit) steht immer der Subjuntivo'],
  [/\bes (importante|necesario|posible|mejor) que\b/i, 'Nach einer Wertung oder Möglichkeit (es importante que, es posible que) steht der Subjuntivo'],
  [/\bcuando\b/i, 'cuando mit Zukunftsbezug (es ist noch nicht passiert) verlangt den Subjuntivo']
];
const PAST_POINT_ES = /\b(ayer|anoche|la semana pasada|el año pasado|el mes pasado|el verano pasado|el (lunes|martes|miércoles|jueves|viernes|sábado|domingo) pasado|en \d{4}|hace (un|una|unos|unas|dos|tres|cuatro|cinco|seis|diez|\d+) (años?|mes|meses|semanas?|días?))\b/i;
function bankSpotsEs(){
  const out = [];
  BANK.es.forEach(it => {
    // Reflexive Indefinido-Formen („me mudé“, „nos casamos“): Das Pronomen bleibt, nur die Verbform wird zu „he mudado“
    const refl = it.trap === 'perfecto' && /^(me|te|se|nos|os) \S+$/i.test(it.gap);
    if (!it.gap || (it.gap.includes(' ') && !refl) || !it.hint) return;
    // Je nach Lesart ist beides richtig, also kein eindeutiger Fehler: Relativsätze („un piso que tiene/tenga“, „alguien que me ayuda/ayude“,
    // „lo que te gusta/guste“) und aunque („aunque no me crees“ als Tatsache, „aunque no me creas“ als Annahme)
    if (/\b(un|una|unos|unas) \S+ que\b|\balguien que\b|\blo que\b|\baunque\b/i.test(it.target)) return;
    const inf = it.hint.replace(/[()]/g, '').split(',')[0].trim().replace(refl ? /se$/ : /$^/, '');
    if (!/^[a-zñ]+(ar|er|ir)$/.test(inf)) return;
    const verb = refl ? it.gap.split(' ')[1] : it.gap;
    const toks = it.target.split(' '), idx = toks.findIndex(t => punctKey(t) === verb);
    if (idx < 0) return;
    const swapAt = (form, extra) => { const w = toks.slice(); w[idx] = toks[idx].replace(verb, form); if (extra) w.splice(idx + 1, 0, extra); return w; };
    if (it.trap === 'subjuntivo') {
      // yo und él/ella haben im Subjuntivo dieselbe Form: im Zweifel dritte Person, außer der deutsche Satz sagt „ich“
      const cands = [0, 1, 2, 3, 4].filter(k => conjugate(inf, 'subj', k) === it.gap);
      if (!cands.length) return;
      const p = cands.includes(2) && cands.includes(0) ? (/\b(dass|wenn|bevor|damit|ob) ich\b/.test(it.de) ? 0 : 2) : cands[0];
      // Unpersönliches haber (para que no haya malentendidos): Indikativ hay, nicht ha; ha nur vor einem Partizip (haya llamado)
      const nx = punctKey(toks[idx + 1] || '').toLowerCase(), e = lookupWord('es', nx);
      const part = /(ado|ido|ído)$/.test(nx) || ES_PART_IRR.includes(nx) || (e && /\(Partizip/.test(e.de));
      const ind = inf === 'haber' && p === 2 && !part ? 'hay' : conjugate(inf, 'pres', p);
      if (!ind || ind === it.gap) return;
      const why = SUBJ_WHY.find(([re]) => re.test(it.target));
      const note = it.note || (why ? `${why[1]}: ${it.gap}, nicht ${ind}.` : 'Hier verlangt der Satz den Subjuntivo, etwa nach querer que, es importante que, ojalá, para que oder cuando mit Zukunftsbezug.');
      out.push(withTrap('subjuntivo', () => spotData(it.de, swapAt(ind), [idx], it.target, note, 'subjuntivo', it.gapAlts.length ? it.gapAlts : [it.gap])));
    }
    if (it.trap === 'perfecto' && /\b(ayer|pasado|pasada|anoche|en \d{4}|\d{4}|hace (un|una|unos|unas|dos|tres|cuatro|cinco|seis|diez|\d+) (años?|mes|meses|semanas?|días?))\b/i.test(it.target)) {
      const when = (it.target.match(PAST_POINT_ES) || [])[0];
      const p = [0, 1, 2, 3, 4].find(k => conjugate(inf, 'indef', k) === verb);
      if (p == null) return;
      // Mit erkanntem Zeitpunkt eine Erklärung, die beide Formen nennt; sonst die des Satzes
      const pron = refl ? it.gap.split(' ')[0].toLowerCase() + ' ' : '';
      const note = when ? `Mit „${when.toLowerCase()}“ (abgeschlossen) steht Indefinido: ${pron}${verb}, nicht ${pron}${HABER[p]} ${participle(inf)}.` : it.note || 'Mit einem abgeschlossenen Zeitpunkt (ayer, la semana pasada, 2015) steht Indefinido, nicht Perfecto.';
      out.push(withTrap('perfecto', () => spotData(it.de, swapAt(HABER[p], participle(inf)), [idx, idx + 1], it.target, note, 'perfecto', refl ? [verb, it.gap] : it.gapAlts.length ? it.gapAlts : [it.gap])));
    }
  });
  // gustar & Co. richten sich nach dem, was gefällt: Einzahl und Mehrzahl vertauscht (me gusta los libros). Nur einzelne Verbformen;
  // „da“ (me da igual) bleibt draußen, weil „me dan igual“ mit einem Bezug in der Mehrzahl auch richtig wäre.
  BANK.es.forEach(it => {
    if (it.trap !== 'gustar' || it.tat || it.own || !it.gap || it.gap.includes(' ') || it.gap.length < 4) return;
    const g = it.gap, wrongForm = /ían$/.test(g) ? g.slice(0, -1) : /ía$/.test(g) ? g + 'n' : /[ae]n$/.test(g) ? g.slice(0, -1) : /[ae]$/.test(g) ? g + 'n' : null;
    if (!wrongForm || it.gapAlts.includes(wrongForm)) return;
    const toks = it.target.split(' '), idx = toks.findIndex(t => punctKey(t) === g);
    if (idx < 0) return;
    const w = toks.slice(); w[idx] = toks[idx].replace(g, wrongForm);
    out.push(withTrap('gustar', () => spotData(it.de, w, [idx], it.target, it.note, 'gustar')));
  });
  return out;
}
const withTrap = (trap, f) => Object.assign(f, { trap });
// Genus eines schwedischen Nomens nur mit Beleg (seit 24.129.0, für svArtWhy): Nomenlisten der Übungen oder „(ett-Wort)“/„(en-Wort)“
// in der ersten Bedeutung des Wörterbuchs, wenn sie mit einem großen Buchstaben beginnt (ein deutsches Nomen: „Paar (ett-Wort)“,
// nicht „anderes (ett-Wort)“ oder „ein (ett-Wort)“). Sonst null; svNounKind nimmt dagegen „en“ an, wenn nichts dasteht.
function svGenus(w){
  const n = NOUNS.find(x => x[3] === w); if (n) return n[4];
  const p = PLURAL_SV.find(x => x[0] === w); if (p) return p[1];
  const g = GENUS.sv.find(x => x[0] === w); if (g) return g[1];
  const e = lookupWord('sv', w), first = e && !e.multi ? String(e.de).split(';')[0] : '';
  const m = /^\p{Lu}.*\((en|ett)-Wort\)/u.exec(first);
  return m ? m[1] : null;
}
// Schwedisch aus der Satzbank: hans/hennes/deras/dess, wo „sin“ nicht stehen kann. Das ist der Fall im Subjekt („Lisa och hennes man“,
// „… att hennes bror är sjuk“, „om hans pappa“) und bei jag/du/vi/ni als Subjekt. Umgekehrt (sin → hans) wäre es nicht eindeutig falsch:
// „Anna ringer hennes mamma“ geht auch, dann ist es die Mutter einer anderen.
function svNounKind(w){
  const e = lookupWord('sv', w); if (!e) return null;
  if (/\(Plural\)/.test(e.de)) return 'pl';
  const ett = NOUNS.some(n => n[3] === w && n[4] === 'ett') || PLURAL_SV.some(n => n[0] === w && n[1] === 'ett') || GENUS.sv.some(g => g[0] === w && g[1] === 'ett') || /ett-Wort/.test(e.de);
  return ett ? 'ett' : 'en';
}
function bankSpotsSv(){
  const out = [];
  BANK.sv.forEach(it => {
    if (it.trap !== 'sin' || it.tat || it.own || !['hans', 'hennes', 'deras', 'dess'].includes(it.gap)) return;
    const toks = it.target.split(' '), idx = toks.findIndex(t => punctKey(t) === it.gap);
    if (idx < 1) return;
    const prev = toks[idx - 1].toLowerCase(), first = toks[0].toLowerCase();
    if (!(prev === 'och' || prev === 'att' || (prev === 'om' && /\bob\b/.test(it.de)) || ['jag', 'du', 'vi', 'ni'].includes(first))) return;
    const kind = toks[idx + 1] && svNounKind(punctKey(toks[idx + 1]));
    if (!kind) return;
    const w = toks.slice(); w[idx] = { pl:'sina', ett:'sitt', en:'sin' }[kind];
    out.push(withTrap('sin', () => spotData(it.de, w, [idx], it.target, it.note, 'sin', it.gapAlts.length ? it.gapAlts : [it.gap])));
  });
  return out;
}
let BANK_SPOTS_SV = null;
// Typische Fehler aus „falsch:“ in der Satzbank: Feste Verbindungen (Vi måste träffa ett beslut, hacer un error), seit 24.124.0 auch
// Relativsätze (det vad, cuya libros, la mujer quien vive), seit 24.146.0 in jedem Thema außer der Vermutung (dort ist das Präsens
// richtiges Spanisch, nur ohne „wohl“): Wortstellung (Idag jag jobbar, att han kommer inte, Lo te doy), Zeitform mit Zeitpunkt
// (Igår har jag träffat), seit mit Präsens (Jag bor här i två år), por/para, ser/estar, falsche Freunde, Präpositionen. Die richtige
// Fassung ist der Zielsatz oder die Alternative mit den wenigsten Abweichungen; die Erklärung ist die des Satzes, darum nur Fehler
// an der Stelle, um die es im Satz geht. Abweichungen: bei gleich vielen Wörtern Stelle für Stelle (eine Vertauschung markiert
// beide Wörter), sonst über die längste gemeinsame Wortfolge (har träffat statt träffade). Höchstens zwei Wörter im Fehler, höchstens
// drei in der Verbesserung. Fehlt im Fehler nur ein Wort (vad hände statt vad som hände), gibt es keine Aufgabe: Antippen lässt sich nur
// ein Wort, das dasteht (gemessen am Zielsatz). Eintippen: die Lücke, wenn der Fehler genau dort liegt, sonst die geänderten Wörter; nur getauschte Wörter
// (Wortstellung) brauchen kein Eintippen.
const SPOT_NO_WRONG = ['conjetura'];
function spotAlign(words, full){
  const K = x => punctKey(x).toLowerCase(), a = full.split(' '), b = words;
  if (a.length === b.length) {
    const d = b.map((_, i) => i).filter(i => K(a[i]) !== K(b[i]));
    return { wrong:d, right:d.slice(), same:true };
  }
  const pairs = lcsPairs(b.map(K), a.map(K)), wi = new Set(pairs.map(p => p[0])), ai = new Set(pairs.map(p => p[1]));
  return { wrong:b.map((_, i) => i).filter(i => !wi.has(i)), right:a.map((_, i) => i).filter(i => !ai.has(i)), same:false };
}
const WRONG_SPOTS = new WeakMap();
const bankSpotsWrong = lang => BANK[lang].flatMap(wrongSpots);
// Fertig gerechnet je Satz; in der Pause nach dem Start Satz für Satz (spotSteps), denn hier entstehen alle Fassungen eines Satzes
function* spotSteps(lang){ for (const it of BANK[lang]) if (it.wrong && it.wrong.length) { wrongSpots(it); yield; } bankSpots(lang); }
function wrongSpots(it){
  if (SPOT_NO_WRONG.includes(it.trap) || it.tat || it.own || !it.wrong || !it.wrong.length) return [];
  let out = WRONG_SPOTS.get(it);
  if (!out) {
    WRONG_SPOTS.set(it, out = []); const K = x => punctKey(x).toLowerCase();
    it.wrong.forEach(w => {
      const b = w.split(' ');
      // Die nächste richtige Fassung: wenigste Änderungen, eine Vertauschung zählt als eine, bei Gleichstand der Zielsatz. Eintippen
      // gilt jede Verbesserung derselben Stelle aus einer anderen Fassung, wenn sie zusammenhängt (Av måndag: från, från och med)
      const cands = [];
      let missing = false;
      [it.target].concat(it.alts || []).forEach(full => {
        const al = spotAlign(b, full), span = x => (x.length ? x[x.length - 1] - x[0] : 0);
        if (!al.wrong.length && full === it.target) missing = true;
        // Nur eine Stelle: Fehler und Verbesserung je höchstens vier Wörter weit (nicht „som … tavlan“ aus einer Alternative mit anderem Wort)
        if (!al.wrong.length || al.wrong.length > 2 || al.right.length > 3 || span(al.wrong) > 3 || span(al.right) > 3) return;
        const a = full.split(' '), rightWords = al.right.map(i => wordCore(a[i])), wrongWords = al.wrong.map(i => K(b[i]));
        const swapped = al.same && rightWords.map(x => x.toLowerCase()).sort().join(' ') === wrongWords.slice().sort().join(' ');
        const inGap = it.gap && K(rightWords.join(' ')) === K(it.gap);
        const fix = swapped ? null : inGap || (!rightWords.length && it.gap) ? (it.gapAlts.length ? it.gapAlts : [it.gap]) : rightWords.length ? [rightWords.join(' ')] : null;
        // Ohne Ersatz (nur ein Wort zu viel) zählt eins mehr: ¡No le lo cuentes! verbessert sich zu se lo, nicht zu „No lo cuentes“
        const near = al.right.every((x, k) => !k || x === al.right[k - 1] + 1);
        cands.push({ full, al, fix, swapped, near, score:swapped ? 1 : al.wrong.length + al.right.length + (al.right.length ? 0 : 1) });
      });
      if (missing || !cands.length) return;
      const best = cands.reduce((x, y) => (y.score < x.score ? y : x)), { full, al } = best, key = al.wrong.join();
      const fix = best.swapped ? null : [...new Set((best.fix || []).concat(cands.filter(c => c !== best && c.near && c.al.wrong.join() === key && c.fix).flatMap(c => c.fix)))];
      out.push(withTrap(it.trap, () => spotData(it.de, b, al.wrong, full, it.note, it.trap, fix)));
    });
  }
  return out;
}
// Aus Auswahlaufgaben (Präpositionen, Konnektoren): Eine der falschen Optionen steht im Satz. Diese Listen haben genau eine richtige Option,
// auch ohne den deutschen Satz, also ist die eingesetzte sicher falsch. Welche von zwei anderen richtig ist, folgt nicht aus dem Finden: eintippen.
function spotChoice(list, trap){
  const [p, a, opts, de, note] = pick(list), wrongOpt = pick(opts.filter(o => o.toLowerCase() !== a.toLowerCase()));
  const [before, after] = p.split('___'), fit = o => (before ? o.toLowerCase() : capFirst(o.toLowerCase()));
  const words = (before + fit(wrongOpt) + after).split(' '), start = before ? before.trim().split(' ').length : 0;
  return spotData(de, words, wrongOpt.split(' ').map((_, k) => start + k), before + fit(a) + after, note, trap, [a.toLowerCase()]);
}
let BANK_SPOTS_ES = null;
function bankSpots(lang){
  if (lang === 'es') return BANK_SPOTS_ES || (BANK_SPOTS_ES = bankSpotsEs().concat(bankSpotsWrong('es')));
  return BANK_SPOTS_SV || (BANK_SPOTS_SV = bankSpotsSv().concat(bankSpotsWrong('sv')));
}
const fromBank = (lang, trap) => () => pick(bankSpots(lang).filter(f => f.trap === trap))();
// Arten mit Generator und Sätzen aus der Satzbank (seit 24.146.0): erzeugte Sätze sind unbegrenzt, die Satzbank echter; bis zur Hälfte
// aus der Satzbank, bei wenigen Sätzen anteilig weniger (je Satz 1/24)
const mixSpot = (lang, trap, gen) => () => { const n = bankSpots(lang).filter(f => f.trap === trap).length; return n && Math.random() < Math.min(0.5, n / 24) ? fromBank(lang, trap)() : gen(); };
// Fehlerarten je Sprache. Arten nur aus der Satzbank kommen bei wenigen Sätzen seltener (Gewicht = Sätze / 12), damit sich nicht
// dieselben vier Sätze häufen.
const SPOT_CATS = {
  sv:{ bisats:mixSpot('sv', 'bisats', () => spotInteSv('bisats')), inversion:mixSpot('sv', 'inversion', () => spotInteSv('inv')), tempus:mixSpot('sv', 'tempus', spotTempusSv),
    species:mixSpot('sv', 'species', spotNpSv), sin:fromBank('sv', 'sin'), prep:mixSpot('sv', 'prep', () => spotChoice(PREP_SV, 'prep')), verbind:() => spotChoice(VERB_SV, 'verbind'), kollok:fromBank('sv', 'kollok'),
    relativ:fromBank('sv', 'relativ'), vergleich:fromBank('sv', 'vergleich'), tid:fromBank('sv', 'tid'), falska:fromBank('sv', 'falska'), framtid:fromBank('sv', 'framtid'), idiom:fromBank('sv', 'idiom'),
    partikel:fromBank('sv', 'partikel') },
  es:{ serestar:mixSpot('es', 'serestar', () => spotSwapEs(genSerEstar, a => SE_SWAP[a] || a, 'serestar')),
    porpara:mixSpot('es', 'porpara', () => spotSwapEs(genPorPara, a => (a === 'por' ? 'para' : 'por'), 'porpara')), subjuntivo:fromBank('es', 'subjuntivo'),
    perfecto:fromBank('es', 'perfecto'), gustar:fromBank('es', 'gustar'), prep:mixSpot('es', 'prep', () => spotChoice(PREP_ES, 'prep')), verbind:() => spotChoice(VERB_ES, 'verbind'),
    kollok:fromBank('es', 'kollok'), relativ:fromBank('es', 'relativ'), vergleich:fromBank('es', 'vergleich'), pronombres:fromBank('es', 'pronombres'), preposiciones:fromBank('es', 'preposiciones'),
    falsos:fromBank('es', 'falsos'), pasado:fromBank('es', 'pasado'), condicional:fromBank('es', 'condicional'), idiom:fromBank('es', 'idiom') }
};
const BANK_CATS = { sv:['sin', 'kollok', 'relativ', 'vergleich', 'tid', 'falska', 'framtid', 'idiom', 'partikel'],
  es:['subjuntivo', 'perfecto', 'gustar', 'kollok', 'relativ', 'vergleich', 'pronombres', 'preposiciones', 'falsos', 'pasado', 'condicional', 'idiom'] };
function spotWeight(lang, k){
  if (!BANK_CATS[lang].includes(k)) return 1;
  return Math.min(1, bankSpots(lang).filter(f => f.trap === k).length / 12);
}
// Welche Fehlerart kommt: nur Wahrscheinlichkeiten, keine festen Regeln, die man mit der Zeit durchschaut. Jede Art kann jederzeit kommen,
// auch zweimal hintereinander. Gewicht = Grundgewicht (Satzbank-Arten mit wenigen Sätzen seltener) × Schätzung des Themas aus dem
// Fehlermodell geteilt durch deinen Schnitt, begrenzt auf ½ bis 2 (sichere Arten bis halb so oft, wacklige bis doppelt so oft;
// ohne Daten 1; bis 24.72 eigene Formel (Fehler + 1)/(Aufgaben + 5)) × REPEAT_DAMP für die Art der letzten Aufgabe
// (mischt, ohne zu verbieten; dieselbe Regel ordnet die Themen im Tagwerk, siehe spreadTopics).
// Richtig oder fehlerhaft entscheidet jedes Mal unabhängig der Zufall (40 %): Aus den vorigen Sätzen lässt sich nichts ablesen.
function spotWeights(lang){
  const M = topicModel(lang), last = ((DB.used || {}).spotLast || {})[lang];
  const w = {};
  Object.keys(SPOT_CATS[lang]).forEach(k => {
    const x = M.topics.find(t => t.id === k), rel = x && M.mu > 0 ? x.mean / M.mu : 1;
    w[k] = spotWeight(lang, k) * Math.min(2, Math.max(0.5, rel)) * (k === last ? REPEAT_DAMP : 1);
  });
  return w;
}
function genSpot(lang){
  const w = spotWeights(lang), cat = pickWeighted(Object.keys(w), k => w[k]);
  return Object.assign(spotVariant(SPOT_CATS[lang][cat]()), { cat });
}
// Gedächtnis für das halbe Gewicht: schreibt makeFresh über seen(), erst wenn die Aufgabe wirklich gezeigt wird
function spotSeen(lang, d){ const u = DB.used = DB.used || {}; (u.spotLast = u.spotLast || {})[lang] = d.cat; }
const genSpotSv = () => genSpot('sv'), genSpotEs = () => genSpot('es');
// Schwerpunkt der Woche im Tagwerk (seit 24.163.0, makeFresh mit ex.focus): eine Aufgabe aus diesem Thema, wenn es welche gibt, sonst null
function spotFor(lang, t){
  const gen = SPOT_CATS[lang][t]; if (!gen) return null;
  for (let k = 0; k < 40; k++) { const d = gen(); if (d.trap === t) return Object.assign(spotVariant(d), { cat:t }); }
  return null;
}

/* ---------- 2) Umbauen: einen Satz umformen, ohne Deutsch ----------
   Seit 24.154.0 verrät der Auslöser nicht mehr, was sich ändert. Dieselbe Art Auslöser (Satzanfang, Zitat, Frage, anderes Nomen)
   verlangt je nach Satz eine, zwei oder drei Anpassungen und manchmal weniger, als man erwartet: nach „säger att“ bleibt die Zeitform,
   nach „creo que“ der Indikativ, nach „mañana“ geht das Präsens, ein Nomen mit demselben Genus ändert nichts. Gemischt nach Zufall.
   parts: die einzelnen Anpassungen (l: Bezeichnung, t: Thema oder '', s: Wortfolgen, von denen eine in der Antwort stehen muss).
   Ist die Antwort falsch, nennt die Rückmeldung, was schon stimmt; den Fehler bekommt das Thema der ersten fehlenden Anpassung. */
const transData = (src, start, answers, note, trap, aim, parts) => ({ kind:'trans', src, start, answers:[...new Set(answers)], full:answers[0], note, trap, aim, parts, label:'Bau den Satz um' });
const tPart = (l, t, s) => ({ l, t, s:[].concat(s) });
const restOf = r => (r ? ' ' + r : '');
const SV_PRES = { äta:'äter', dricka:'dricker', skriva:'skriver', läsa:'läser', se:'ser', gå:'går', komma:'kommer', göra:'gör', ta:'tar', köpa:'köper', träffa:'träffar', springa:'springer', flyga:'flyger', simma:'simmar', vinna:'vinner', glömma:'glömmer', ringa:'ringer', hitta:'hittar', sjunga:'sjunger', få:'får', sova:'sover', åka:'åker' };
// Präteritum zu den Präsensformen aus VP_SV (und ihren weiteren Fassungen)
const SV_PAST = { kommer:'kom', förstår:'förstod', jobbar:'jobbade', gillar:'gillade', sover:'sov', svarar:'svarade', dricker:'drack', äter:'åt', läser:'läste', cyklar:'cyklade',
  tränar:'tränade', lyssnar:'lyssnade', pratar:'pratade', promenerar:'promenerade', lagar:'lagade', kör:'körde', betalar:'betalade', skriver:'skrev', badar:'badade', åker:'åkte',
  plockar:'plockade', spelar:'spelade', tar:'tog', glömmer:'glömde', hittar:'hittade', vet:'visste', ser:'såg', hinner:'hann', har:'hade' };
const SV_WHO = [['Lisa', 'hon'], ['Erik', 'han'], ['Sara', 'hon'], ['Johan', 'han']];
// Ohne Zeitbezug im Rest (idag, på fredag): in der Rede in der Vergangenheit würde er schief
const vpTold = () => VP_SV.filter(v => !/\b(idag|fredag)\b/.test(v[1]));
const vpForms = vp => [[vp[0], vp[1]]].concat(vp[8] || []);
function svBisats(){
  const vp = pick(VP_SV), adv = pick(vp[2]), s = pick(SUBJ_INTE), rest = restOf(vp[1]);
  const intro = pick(INTRO_SV.filter(x => x[2].split(' ').includes(adv) && !(x[3] === 0 && s[3] === 0)));
  return transData(`${capFirst(s[0])} ${vp[0]} ${adv}${rest}.`, intro[0] + ' ', svIdag(`${intro[0]} ${s[0]} ${adv} ${vp[0]}${rest}.`), `Im Nebensatz rückt „${adv}“ vor das Verb: … ${s[0]} ${adv} ${vp[0]}.`, 'bisats', '',
    [tPart('Wortstellung', 'bisats', `${adv} ${vp[0]}`)]);
}
function svFront(){
  const vp = pick(VP_SV), adv = pick(vp[2]), s = pick(SUBJ_INTE), rest = restOf(vp[1]);
  return transData(`${capFirst(s[0])} ${vp[0]} ${adv}${rest}.`, vp[6] + ' ', svIdag(`${vp[6]} ${vp[0]} ${s[0]} ${adv}${rest}.`), `Das Verb bleibt an zweiter Stelle, das Subjekt rückt dahinter: ${vp[6]} ${vp[0]} ${s[0]}.`, 'inversion', '',
    [tPart('Wortstellung', 'inversion', `${vp[0]} ${s[0]} ${adv}`)]);
}
// Zeitangabe vorn (seit 24.165.0 mehrere): „igår“ und „förra veckan“ verlangen Präteritum und Inversion, „i morgon“ und „varje dag“
// nur die Inversion. Bis dahin stand immer „Igår“ da, und der Anfang sagte, was zu tun war. Mit „i morgon“ gelten Präsens, ska
// und kommer att. „Varje dag“ nur mit Verben, die als Gewohnheit passen (nicht: varje dag köper hon en ny mobil).
const SV_WHEN = [['Igår', 'past', 35, ['I går']], ['Förra veckan', 'past', 15, []], ['I morgon', 'fut', 28, ['Imorgon']], ['Varje dag', 'now', 22, []]];
const SV_HABIT = new Set(['äta', 'dricka', 'skriva', 'gå', 'komma', 'göra', 'ta', 'träffa', 'springa', 'simma', 'glömma', 'sjunga', 'sova', 'åka']);
function svWhen(){
  const s = pick(SUBJ_SV), [lead, kind, , also] = transPick(SV_WHEN.map(w => [() => w, w[2]]));
  const v = pick(VERBS_SV.filter(x => kind !== 'now' || SV_HABIT.has(x[0]))), pres = SV_PRES[v[0]], src = `${capFirst(s[1])} ${pres} ${v[4]}.`;
  const leads = [lead].concat(also), mk = body => leads.map(l => `${l} ${body}.`);
  if (kind === 'past') {
    return transData(src, lead + ' ', mk(`${v[1]} ${s[1]} ${v[4]}`), `Zwei Dinge ändern sich: Präteritum (${v[1]}) und Inversion, weil „${lead.toLowerCase()}“ vorn steht.`, 'tempus', '',
      [tPart('Zeitform', 'tempus', v[1]), tPart('Wortstellung', 'inversion', `${v[1]} ${s[1]}`)]);
  }
  if (kind === 'fut') {
    const answers = mk(`${pres} ${s[1]} ${v[4]}`).concat(mk(`ska ${s[1]} ${v[0]} ${v[4]}`), mk(`kommer ${s[1]} att ${v[0]} ${v[4]}`));
    return transData(src, lead + ' ', answers, `Mit „i morgon“ geht wie im Deutschen das Präsens (${pres}); ska ${v[0]} und kommer att ${v[0]} auch. Es bleibt die Inversion: ${pres} ${s[1]}.`, 'inversion', '',
      [tPart('Wortstellung', 'inversion', [`${pres} ${s[1]}`, `ska ${s[1]}`, `kommer ${s[1]}`])]);
  }
  return transData(src, lead + ' ', mk(`${pres} ${s[1]} ${v[4]}`), `Eine Gewohnheit: Das Präsens bleibt (${pres}), nur das Verb rückt vor das Subjekt.`, 'inversion', '',
    [tPart('Wortstellung', 'inversion', `${pres} ${s[1]}`)]);
}
// Begründung: „eftersom“ und „därför att“ leiten einen Nebensatz ein (inte vor das Verb), „för“ (denn) verbindet zwei Hauptsätze, die
// Wortstellung bleibt (seit 24.165.0). Derselbe Sinn, verschiedene Stellung: Der Anfang allein sagt nicht mehr, was sich ändert.
const SV_CAUSE = [['Jag frågar, eftersom', 1], ['Jag frågar, för', 0], ['Jag frågar, därför att', 1], ['Jag vet det, eftersom', 1], ['Jag vet det, för', 0]];
function svCause(){
  const vp = pick(VP_SV), adv = pick(vp[2]), s = pick(SUBJ_INTE), rest = restOf(vp[1]), [lead, sub] = pick(SV_CAUSE);
  const conj = lead.split(', ')[1];
  if (sub) {
    const note = conj === 'därför att' ? `„därför att“ (weil) leitet einen Nebensatz ein, anders als „därför“ (deshalb) allein: „${adv}“ vor das Verb, … ${s[0]} ${adv} ${vp[0]}.`
      : `„eftersom“ leitet einen Nebensatz ein: „${adv}“ rückt vor das Verb, … ${s[0]} ${adv} ${vp[0]}. Nach „för“ bliebe die Wortstellung.`;
    return transData(`${capFirst(s[0])} ${vp[0]} ${adv}${rest}.`, lead + ' ', svIdag(`${lead} ${s[0]} ${adv} ${vp[0]}${rest}.`), note, 'bisats', '',
      [tPart('Wortstellung', 'bisats', `${adv} ${vp[0]}`)]);
  }
  return transData(`${capFirst(s[0])} ${vp[0]} ${adv}${rest}.`, lead + ' ', svIdag(`${lead} ${s[0]} ${vp[0]} ${adv}${rest}.`),
    `„för“ (denn) verbindet zwei Hauptsätze: Die Wortstellung bleibt, „${adv}“ steht nach dem Verb. Anders nach „eftersom“: … ${s[0]} ${adv} ${vp[0]}.`, 'bisats', '',
    [tPart('Wortstellung', 'bisats', `${vp[0]} ${adv}`)]);
}
// Wiedergegebene Rede: aus „jag“ wird „hon“ oder „han“ (aus „du“ wird „jag“), im att-Satz Nebensatzstellung, nach sa oder
// berättade meist Präteritum. Nach säger und skriver bleibt die Zeitform: Der Rahmen sieht gleich aus, verlangt aber weniger.
// Mit „du“ nennt der Satzanfang, zu wem gesprochen wurde (sa till mig att), wie im Spanischen „me pide que“ (seit 24.160.0):
// Ohne das war „Lisa säger att du …“ ebenso richtig (du gibst Lisas Satz an die Person weiter, zu der sie sprach). Ohne „till mig“
// gilt die Antwort weiter, wenn „jag“ stimmt.
const SV_REPORT = [['sa att', 1, 'sa till mig att'], ['säger att', 0, 'säger till mig att'], ['berättade att', 1, 'berättade för mig att'], ['skriver att', 0, 'skriver till mig att']];
function svTold(){
  const vp = pick(vpTold()), adv = pick(vp[2]), [name, pron] = pick(SV_WHO), [frame0, past, frameMe] = pick(SV_REPORT), you = Math.random() < 0.35;
  const subj = you ? 'jag' : pron, frame = you ? frameMe : frame0, lead = `${name} ${frame}`, forms = vpForms(vp);
  const mk = (f, ld = lead) => forms.map(([p, r]) => `${ld} ${subj} ${adv} ${f(p)}${restOf(r)}.`);
  const mkAll = f => mk(f).concat(you ? mk(f, `${name} ${frame0}`) : []);
  const answers = past ? mkAll(p => SV_PAST[p]).concat(mkAll(p => p)) : mkAll(p => p);
  const v0 = past ? SV_PAST[vp[0]] : vp[0];
  const note = `${you ? 'Aus „du“ wird „jag“' : `Aus „jag“ wird „${pron}“`}, und im att-Satz steht „${adv}“ vor dem Verb: att ${subj} ${adv} ${v0}.`
    + (past ? ` Nach „${frame0.split(' ')[0]}“ meist Präteritum; ${vp[0]} geht auch, wenn es noch gilt.` : ' Die Zeitform bleibt.');
  return transData(`${name}: ”${you ? 'Du' : 'Jag'} ${vp[0]} ${adv}${restOf(vp[1])}.”`, lead + ' ', answers, note, 'bisats', '',
    [tPart('Pronomen', '', `att ${subj}`), tPart('Wortstellung', 'bisats', forms.flatMap(([p]) => [`${adv} ${p}`].concat(past ? [`${adv} ${SV_PAST[p]}`] : [])))]);
}
// Indirekte Frage: om (ob) oder das Fragewort, dann Nebensatzstellung (Subjekt, Adverb, Verb), aus „du“ wird „jag“. Der Satzanfang
// nennt, wen Lisa fragt (frågar mig, seit 24.160.0); vorher war „Lisa frågar om du …“ ebenso richtig (Bildschirmfoto vom 15.12.).
// Ohne „mig“ gilt die Antwort weiter, wenn „jag“ stimmt.
function svAsked(){
  const vp = pick(vpTold()), adv = pick(vp[2]), [name] = pick(SV_WHO), past = Math.random() < 0.5, why = Math.random() < 0.4;
  const frame = past ? 'frågade' : 'frågar', w = why ? 'varför' : 'om', lead = `${name} ${frame} mig`, forms = vpForms(vp);
  const q = `${why ? `Varför ${vp[0]}` : capFirst(vp[0])} du ${adv}${restOf(vp[1])}?`;
  const mk = f => [lead, `${name} ${frame}`].flatMap(ld => forms.map(([p, r]) => `${ld} ${w} jag ${adv} ${f(p)}${restOf(r)}.`));
  const answers = past ? mk(p => SV_PAST[p]).concat(mk(p => p)) : mk(p => p);
  const v0 = past ? SV_PAST[vp[0]] : vp[0];
  const note = `Indirekte Frage: ${why ? '„varför“ bleibt vorn' : '„om“ (ob) leitet sie ein'}, dann wie im Nebensatz Subjekt, „${adv}“, Verb: ${w} jag ${adv} ${v0}. Aus „du“ wird „jag“.`
    + (past ? ` Nach „frågade“ meist Präteritum; ${vp[0]} geht auch.` : '');
  return transData(`${name}: ”${q}”`, lead + ' ', answers, note, 'bisats', '',
    (why ? [] : [tPart('om', '', [`${frame} mig om`, `${frame} om`])]).concat([tPart('Pronomen', '', `${w} jag`), tPart('Wortstellung', 'bisats', forms.flatMap(([p]) => [`${adv} ${p}`].concat(past ? [`${adv} ${SV_PAST[p]}`] : [])))]));
}
// Antwort mit Pronomen: den, det oder dem nach Genus und Zahl. Verneint mit einfachem Verb rückt das Pronomen meist vor „inte“
// (jag läser den inte), mit har nicht (jag har inte läst den). „jag läser inte den“ geht auch, betont.
// Seit 24.165.0 nach einem Genitiv (Lisas cykel): Bis dahin stand das Nomen in bestimmter Form da (nyckeln, huset), und die Endung
// sagte das Pronomen (-et det, -na dem, sonst den: in 94 % der Aufgaben). Nach dem Genitiv steht die Grundform, das Genus muss man
// wissen. Ett-Wörter nur mit eigener Mehrzahl (äpple, äpplen), sonst ginge auch dem (Eriks brev: einer oder mehrere). Dazu Fallen
// aus dem Deutschen: das Buch, das Fahrrad (en), der Apfel, der Schirm (ett). Keine Personen in der Einzahl (honom, henne).
const SV_IT = { en:'den', ett:'det', pl:'dem' };
const SV_ASKNOUN = [['sett', 'Lisas cykel', 'en', 1], ['lånat', 'Eriks bok', 'en', 1], ['hittat', 'Saras paraply', 'ett', 1], ['sett', 'Johans nya dator', 'en', 1],
  ['ätit', 'Lisas äpple', 'ett', 1], ['sett', 'Saras foto', 'ett', 1], ['hittat', 'Johans plånbok', 'en', 1], ['hittat', 'Eriks nycklar', 'pl', 1],
  ['sett', 'Saras glasögon', 'pl', 1], ['provat', 'Lisas äppelkaka', 'en', 1], ['sparat', 'Johans kvitto', 'ett', 1], ['sett', 'Lisas nya klänning', 'en', 1],
  ['gillar', 'Johans nya lägenhet', 'en', 0], ['behöver', 'Lisas cykel', 'en', 0], ['tar', 'Eriks paraply', 'ett', 0], ['känner', 'Saras grannar', 'pl', 0],
  ['minns', 'Lisas födelsedag', 'en', 0], ['förstår', 'Eriks fråga', 'en', 0], ['har', 'Eriks nycklar', 'pl', 0], ['gillar', 'Saras nya frisyr', 'en', 0],
  ['förstår', 'Johans schema', 'ett', 0]];
function svIt(){
  const [v, phrase, g, perf] = pick(SV_ASKNOUN), n = phrase.split(' ').pop(), it = SV_IT[g], no = Math.random() < 0.55;
  const answers = perf ? [no ? `Nej, jag har inte ${v} ${it}.` : `Ja, jag har ${v} ${it}.`] : no ? [`Nej, jag ${v} ${it} inte.`, `Nej, jag ${v} inte ${it}.`] : [`Ja, jag ${v} ${it}.`];
  const note = `${g === 'pl' ? `${n} ist Plural: dem` : `${n} ist ein ${g}-Wort: ${it}`}.`
    + (!no ? '' : perf ? ` Mit har steht das Pronomen hinter dem Partizip: har inte ${v} ${it}.` : ` Mit einfachem Verb rückt das Pronomen meist vor „inte“: jag ${v} ${it} inte.`);
  return transData(perf ? `Har du ${v} ${phrase}?` : `${capFirst(v)} du ${phrase}?`, no ? 'Nej, jag ' : 'Ja, jag ', answers, note, no ? 'inversion' : g === 'pl' ? '' : 'genus', 'Mit Pronomen statt Nomen',
    // Die Stellung von inte prüft jedes der drei Pronomen: Ein falsches Genus (den statt det) ist kein Stellungsfehler
    [tPart('Pronomen', g === 'pl' ? '' : 'genus', it)].concat(no ? [tPart('Verneinung', 'inversion', perf ? `har inte ${v}` : ['den', 'det', 'dem'].flatMap(p => [`${v} ${p} inte`, `${v} inte ${p}`]))] : []));
}
// Anderes Nomen: Begleiter und Adjektive richten sich nach Genus und Zahl (en, ett, Mehrzahl). Hat das neue Nomen dasselbe Genus,
// bleibt alles; gamla und nya nach min oder vår haben nur eine Form. Das Nomen wird nie nach seinem Genus gewählt.
// Seit 24.165.0 steht das neue Nomen in der Grundform (nach min, vår, hans, Lisas oder einem Adjektiv): Vorher kam es in 70 % der
// Aufgaben in bestimmter Form (huset, affären), und die Endung sagte das Genus. Ein ett-Wort ohne eigene Mehrzahl (kök, rum,
// bibliotek) kann auch Mehrzahl sein: Dann gilt die Mehrzahl auch (Våra nya kök är fina).
const SV_AGREE_W = { min:['min', 'mitt', 'mina'], vår:['vår', 'vårt', 'våra'], ny:['ny', 'nytt', 'nya'], dyr:['dyr', 'dyrt', 'dyra'],
  fin:['fin', 'fint', 'fina'], öppen:['öppen', 'öppet', 'öppna'], stängd:['stängd', 'stängt', 'stängda'], stor:['stor', 'stort', 'stora'] };
const SV_G = { en:0, ett:1, pl:2 };
const SV_AGREE = [
  ['{min} {N} är {ny} men ganska {dyr}.', 'jacka:en paraply:ett skor:pl väska:en täcke:ett mobil:en cykel:en'],
  ['Eriks {N} är {fin} men lite för {stor}.', 'lägenhet:en kök:ett skor:pl jacka:en rum:ett tröja:en'],
  ['Var är {min} gamla {N}?', 'jacka:en paraply:ett skor:pl mössa:en väska:en cykel:en'],
  ['{vår} nya {N} är {fin}.', 'lägenhet:en kök:ett hus:ett soffa:en grannar:pl'],
  ['{vår} {N} är {öppen} till nio i kväll.', 'affär:en kafé:ett butiker:pl bibliotek:ett restaurang:en museum:ett'],
  ['Hans {N} var {stängd} hela dagen.', 'affär:en kafé:ett butiker:pl bibliotek:ett restaurang:en museum:ett']
];
// ett-Wörter, deren Mehrzahl gleich lautet
const SV_ZERO_PL = new Set(['kök', 'rum', 'hus', 'bibliotek']);
const SV_AGREE_ADJ = new Set(['ny', 'dyr', 'fin', 'öppen', 'stängd', 'stor']);
function svAgreeRender(tpl, n, g){
  const words = [], keys = [];
  const text = tpl.replace(/\{([^}]+)\}/g, (m, w) => { if (w === 'N') return n; const f = SV_AGREE_W[w][SV_G[g]]; words.push(f); keys.push(w); return f; });
  return { text:capFirst(text), words, keys };
}
function svAgreeTask(i, from, to){
  const [tpl, list] = SV_AGREE[i], G = Object.fromEntries(list.split(' ').map(x => x.split(':'))), A = svAgreeRender(tpl, from, G[from]), B = svAgreeRender(tpl, to, G[to]);
  const what = G[to] === 'pl' ? `${to} ist Plural` : `${to} ist ein ${G[to]}-Wort`;
  const fixed = /gamla|nya/.exec(tpl), poss = B.keys[0];
  const note = (G[to] === G[from] ? `${what} wie ${from}: Es bleibt alles, wie es ist.` : `${what}: ${B.words.join(', ')}.`) + (fixed ? ` Nach ${SV_AGREE_W[poss].join(', ')} heißt es immer ${fixed[0]}.` : '');
  const P = SV_ZERO_PL.has(to) && G[to] === 'ett' ? svAgreeRender(tpl, to, 'pl') : null;
  return { kind:'trans', src:A.text, start:'', answers:[B.text].concat(P ? [P.text] : []), full:B.text, swap:[from, to], note, trap:'species', label:'Tausch das Nomen aus und pass den Satz an',
    parts:B.words.map((w, k) => tPart(`„${w}“`, SV_AGREE_ADJ.has(B.keys[k]) ? 'species' : 'genus', P ? [w, P.words[k]] : w)), rep:'svagree' + i };
}
function svAgree(){
  const i = Math.floor(Math.random() * SV_AGREE.length), ns = SV_AGREE[i][1].split(' ').map(x => x.split(':')[0]);
  const from = pick(ns);
  return svAgreeTask(i, from, pick(ns.filter(w => w !== from)));
}
// Verneinung (seit 26.12.7): ingen, inget, inga geht als Objekt nur bei einem einfachen Verb im Hauptsatz (Vi hittade inget hotell).
// Steht ein zweites Verb davor (har hittat, kan hitta) oder ist es ein Nebensatz, heißt es inte … någon. Als Subjekt bleibt ingen
// überall. Dieselben Satzanfänge verlangen also Verschiedenes, und rückwärts (I går …) wird aus inte någon wieder ingen; dort gilt
// „inte någon“ auch. bare: auch ganz ohne någon üblich (inte fått svar), art: auch mit en oder ett.
// [Präteritum, Supinum, Infinitiv, Genus, Rest, Subjekt, Hilfsverb für den Infinitiv oder '', art, bare]
const SV_NO = [['hittade', 'hittat', 'hitta', 'en', 'ledig parkeringsplats', 'vi', 'kan', 1, 0], ['hittade', 'hittat', 'hitta', 'ett', 'bra hotell', 'vi', 'kan', 1, 0],
  ['såg', 'sett', 'se', 'en', 'skillnad', 'jag', 'kan', 0, 0], ['fick', 'fått', 'få', 'en', 'hjälp', 'vi', 'kan', 0, 1], ['fick', 'fått', 'få', 'ett', 'svar', 'jag', '', 0, 1],
  ['köpte', 'köpt', 'köpa', 'pl', 'biljetter', 'vi', 'ska', 0, 1], ['hörde', 'hört', 'höra', 'ett', 'konstigt', 'jag', 'kan', 0, 0], ['gjorde', 'gjort', 'göra', 'pl', 'ändringar', 'vi', 'ska', 0, 1],
  ['ställde', 'ställt', 'ställa', 'pl', 'frågor', 'jag', 'ska', 0, 1], ['såg', 'sett', 'se', 'pl', 'älgar', 'vi', '', 0, 0], ['läste', 'läst', 'läsa', 'pl', 'tidningar', 'jag', 'brukar', 0, 1],
  ['tog', 'tagit', 'ta', 'pl', 'bilder', 'jag', 'ska', 0, 1], ['beställde', 'beställt', 'beställa', 'en', 'efterrätt', 'vi', 'ska', 0, 1]];
// Präsens: [Subjekt, Verb, Genus, Rest, bare, Satzanfang]
const SV_NO_NOW = [['jag', 'har', 'en', 'aning', 0, 'Tyvärr'], ['jag', 'har', 'pl', 'syskon', 1, 'Tyvärr'], ['jag', 'har', 'en', 'bil', 1, 'Tyvärr'], ['jag', 'har', 'ett', 'körkort', 1, 'Tyvärr'],
  ['jag', 'känner', 'en', 'här', 0, 'Tyvärr'], ['det', 'finns', 'en', 'hiss i huset', 1, 'Tyvärr'], ['det', 'finns', 'pl', 'biljetter kvar', 1, 'Tyvärr'], ['jag', 'har', 'pl', 'planer för helgen', 1, 'Än så länge'],
  ['jag', 'äter', 'ett', 'kött', 1, 'Numera']];
// Begründung: [Satz, Anfang, Subjekt, Verb, Genus, Rest, bare]
const SV_NO_WHY = [['Vi hade ingen mat hemma.', 'Vi åt ute eftersom', 'vi', 'hade', 'en', 'mat hemma', 1], ['Det fanns inga platser kvar.', 'Vi fick stå eftersom', 'det', 'fanns', 'pl', 'platser kvar', 1],
  ['Jag hade inget paraply.', 'Jag blev blöt eftersom', 'jag', 'hade', 'ett', 'paraply', 1], ['Det gick inga bussar.', 'Han kom för sent eftersom', 'det', 'gick', 'pl', 'bussar', 1],
  ['Vi fick ingen hjälp.', 'Det tog lång tid eftersom', 'vi', 'fick', 'en', 'hjälp', 1], ['Jag hittade inga skor i min storlek.', 'Jag gick hem igen eftersom', 'jag', 'hittade', 'pl', 'skor i min storlek', 0]];
// ingen als Subjekt: bleibt im Nebensatz. [Satz ohne Punkt, Anfang für die Begründung oder '']
const SV_NO_SUBJ = [['ingen har ringt', ''], ['ingen vet svaret', 'Vi får gissa eftersom'], ['inga butiker är öppna', 'Vi får vänta eftersom'], ['ingen i familjen dricker kaffe', ''],
  ['ingen öppnade', 'Vi gick hem igen eftersom'], ['ingen förstod frågan', 'Hon frågade igen eftersom'], ['inget är klart än', '']];
const SV_NEG = { en:['ingen', 'någon'], ett:['inget', 'något'], pl:['inga', 'några'] };
// Was nach „inte“ und dem Verb v stehen darf: någon hjälp, auch en hjälp (art) oder hjälp (bare); mit v davor als Wortfolge für parts
function svSome(g, rest, art, bare){
  return [`${SV_NEG[g][1]} ${rest}`].concat(rest === 'konstigt' ? ['någonting konstigt'] : [], art && g !== 'pl' ? [`${g} ${rest}`] : [], bare ? [rest] : []);
}
// Zwei Anpassungen: inte an seiner Stelle und danach kein „ingen“ (jede Form von någon zählt, damit ein falsches Genus nicht auch die
// Verneinung falsch macht), dann någon, något oder några
const svNoParts = (t, before, v, g, some) => [tPart('Verneinung', t, ['någon', 'något', 'några', 'någonting'].concat(some).map(x => `${before} ${v} ${x}`)),
  tPart(`„${SV_NEG[g][1]}“`, g === 'pl' ? '' : 'genus', some.map(x => `${v} ${x}`))];
function svIngen(){
  const r = Math.random() * 100;
  if (r < 37 || r >= 90) {
    const [past, sup, inf, g, rest, s, aux, art, bare] = pick(SV_NO.filter(x => r < 25 || r >= 90 || x[6])), [no, some1] = SV_NEG[g], some = svSome(g, rest, art, bare);
    if (r >= 90) {
      const lead = ['beställde', 'hörde'].includes(past) ? 'I går' : pick(['I går', 'Förra veckan']), leads = [lead].concat(lead === 'I går' ? ['Igår'] : []), objs = [`${no} ${rest}`].concat(rest === 'konstigt' ? ['ingenting konstigt'] : [], some.map(x => `inte ${x}`));
      return transData(`${capFirst(s)} har inte ${sup} ${some[0]}.`, lead + ' ', leads.flatMap(l => objs.map(o => `${l} ${past} ${s} ${o}.`)),
        `Ein einfaches Verb: ${no} geht wieder, inte ${some1} auch. Dazu Präteritum und Inversion, weil „${lead}“ vorn steht: ${past} ${s}.`, 'tempus', '',
        [tPart('Zeitform', 'tempus', past), tPart('Wortstellung', 'inversion', `${past} ${s}`), tPart('Verneinung', '', objs)]);
    }
    const verb = r < 25 ? sup : inf, hv = r < 25 ? 'har' : aux, lead = `${capFirst(s)} ${hv}`;
    return transData(`${capFirst(s)} ${past} ${no} ${rest}.`, lead + ' ', some.map(x => `${lead} inte ${verb} ${x}.`),
      `${no} geht nur bei einem einfachen Verb. Mit ${hv} steht ${verb} dazwischen: inte ${verb} ${some1}.`, 'inversion', r < 25 ? 'Dieselbe Aussage im Perfekt.' : '',
      svNoParts('inversion', `${hv} inte`, verb, g, some));
  }
  if (r < 57) {
    // Wiedergegeben: nur Sätze mit jag oder det (aus „vi“ könnte „de“ oder „vi“ werden)
    const [s, v, g, rest, art, bare] = pick(SV_NO_NOW.map(x => [x[0], x[1], x[2], x[3], 0, x[4]]).concat(SV_NO.filter(x => x[5] === 'jag').map(x => [x[5], x[0], x[3], x[4], x[7], x[8]])));
    const [name, pron] = pick(SV_WHO), subj = s === 'jag' ? pron : s, some = svSome(g, rest, art, bare), lead = `${name} säger att`, [no, some1] = SV_NEG[g];
    return transData(`${name}: ”${capFirst(s)} ${v} ${no} ${rest}.”`, lead + ' ', some.map(x => `${lead} ${subj} inte ${v} ${x}.`),
      `Im Nebensatz steht die Verneinung vor dem Verb, das Objekt dahinter. Darum nicht ${no}, sondern inte ${v} ${some1}.${s === 'jag' ? ` Aus „jag“ wird „${pron}“.` : ''}`, 'bisats', '',
      (s === 'jag' ? [tPart('Pronomen', '', `att ${subj}`)] : []).concat(svNoParts('bisats', 'inte', v, g, some)));
  }
  if (r < 68) {
    const [src, lead, s, v, g, rest, bare] = pick(SV_NO_WHY), some = svSome(g, rest, 0, bare), [no, some1] = SV_NEG[g];
    return transData(src, lead + ' ', some.map(x => `${lead} ${s} inte ${v} ${x}.`), `„eftersom“ leitet einen Nebensatz ein: Verneinung vor dem Verb, Objekt dahinter. Darum nicht ${no}, sondern inte ${v} ${some1}.`, 'bisats', '',
      svNoParts('bisats', 'inte', v, g, some));
  }
  if (r < 79) {
    const [s, v, g, rest, bare, lead] = pick(SV_NO_NOW), [no, some1] = SV_NEG[g], objs = [`${no} ${rest}`].concat(svSome(g, rest, 0, bare).map(x => `inte ${x}`));
    return transData(`${capFirst(s)} ${v} ${no} ${rest}.`, lead + ' ', objs.map(o => `${lead} ${v} ${s} ${o}.`), `Ein einfaches Verb im Hauptsatz: ${no} bleibt (inte ${some1} geht auch). Nur das Verb rückt vor das Subjekt: ${v} ${s}.`, 'inversion', '',
      [tPart('Wortstellung', 'inversion', `${v} ${s}`), tPart('Verneinung', '', objs)]);
  }
  const [txt, why] = pick(SV_NO_SUBJ), [name] = pick(SV_WHO), lead = why && Math.random() < 0.6 ? why : `${name} säger att`, no = txt.split(' ')[0];
  return transData(lead === why ? `${capFirst(txt)}.` : `${name}: ”${capFirst(txt)}.”`, lead + ' ', [`${lead} ${txt}.`], `${no} gehört hier zum Subjekt und bleibt auch im Nebensatz. Nur als Objekt wird es dort zu inte … ${SV_NEG[no === 'ingen' ? 'en' : no === 'inget' ? 'ett' : 'pl'][1]}.`,
    'bisats', '', [tPart('Verneinung', 'bisats', txt.split(' ').slice(0, 2).join(' '))]);
}
const svIdag = x => (/\bidag\b/.test(x) ? [x, x.replace('idag', 'i dag')] : [x]);
// Anteile: Satzanfänge (Nebensatz, Begründung, vorangestellt, Zeitangabe) zusammen gut ein Drittel, die übrigen je etwa ein Sechstel;
// nur die Wortstellung ändert sich in gut einem Viertel der Aufgaben (Test: unter 30 %)
const TRANS_SV = [[svBisats, 6], [svCause, 8], [svFront, 6], [svWhen, 13], [svTold, 17], [svAsked, 15], [svIt, 16], [svAgree, 15], [svIngen, 15]];
const transPick = list => { let r = Math.random() * list.reduce((a, x) => a + x[1], 0); for (const [f, w] of list) { r -= w; if (r <= 0) return f(); } return list[0][0](); };
const genTransSv = () => transPick(TRANS_SV);
// Aufgabe zum Thema t aus einem gemischten Generator, sonst null. Bis zum ersten Treffer 400 Züge (seit 26.12.10, vorher 60): Seltene
// Themen kommen nur in 7 % der Züge vor, nach 60 blieb in rund 1 % der Fälle nichts, und es kam still eine Aufgabe zu einem anderen
// Thema. Hat ein Thema dort gar keine Aufgaben, merkt sich none das und sucht nicht noch einmal.
function seekFor(make, hit){
  const none = new Set();
  return t => {
    if (none.has(t)) return null;
    for (let k = 0; k < 400; k++) { const d = make(); if (hit(d, t)) return d; }
    none.add(t); return null;
  };
}
// Umbauen mit einer Anpassung aus dem Thema t (Schwerpunkt der Woche)
const transFor = list => seekFor(() => transPick(list), (d, t) => d.trap === t || (d.parts || []).some(p => p.t === t));

// Spanisch: Modus nach dem Auslöser. Neben den Auslösern mit Subjuntivo stehen solche mit Indikativ (creo que, sé que):
// Der Satzanfang sieht gleich aus, die Entscheidung muss man treffen.
const ES_VP = [['venir', 'mañana'], ['llegar', 'a tiempo'], ['estudiar', 'más'], ['tener', 'paciencia'], ['hacer', 'los deberes'], ['estar', 'en casa'], ['decir', 'la verdad'], ['salir', 'temprano'], ['llamar', 'a los abuelos'], ['volver', 'pronto'],
  ['escribir', 'más a menudo'], ['comer', 'mejor'], ['trabajar', 'menos'], ['aprender', 'a nadar'], ['viajar', 'en verano'], ['ayudar', 'en casa']];
const ES_SUBJ = [['', 1], ['Ana', 2], ['', 3], ['Los niños', 4]];
// Seit 24.165.0 dazu Paare, die gleich aussehen und Verschiedenes verlangen: para que und porque, cuando mit Kommendem und mit
// Gewohnheit, es cierto que und no es cierto que. third: nur mit Ana oder los niños (te aviso cuando vengas wäre schief),
// habit: nicht mit „mañana“ (siempre … cuando viene mañana).
const ES_MOOD = [['Quiero que', 1], ['Es importante que', 1], ['Ojalá', 1], ['Espero que', 1], ['No creo que', 1], ['Dudo que', 1], ['Creo que', 0], ['Sé que', 0], ['Es verdad que', 0], ['Me parece que', 0],
  ['Te lo digo para que', 1], ['Te lo digo porque', 0], ['Te aviso cuando', 1, 'third'], ['Siempre me alegro cuando', 0, 'habit'], ['Es cierto que', 0], ['No es cierto que', 1]];
const ES_MOOD_WHY = {
  'Creo que':'Nach „creo que“ (Überzeugung) steht der Indikativ; erst „no creo que“ verlangt den Subjuntivo',
  'Sé que':'Nach „sé que“ (Wissen, eine Tatsache) steht der Indikativ',
  'Es verdad que':'Nach „es verdad que“ (eine Tatsache) steht der Indikativ; erst „no es verdad que“ verlangt den Subjuntivo',
  'Me parece que':'Nach „me parece que“ (eine Meinung) steht der Indikativ; verneint, „no me parece que“, der Subjuntivo',
  'Te lo digo porque':'Nach „porque“ (weil, ein Grund) steht der Indikativ; „para que“ (damit) verlangt den Subjuntivo',
  'Siempre me alegro cuando':'„cuando“ mit etwas, das immer wieder so ist: Indikativ. Bei etwas, das erst kommt („te aviso cuando …“), stünde der Subjuntivo',
  'Es cierto que':'Nach „es cierto que“ (eine Tatsache) steht der Indikativ; erst „no es cierto que“ verlangt den Subjuntivo',
  'Te lo digo para que':'Nach „para que“ (damit, ein Zweck) folgt der Subjuntivo; „porque“ (weil) hätte den Indikativ',
  'Te aviso cuando':'„cuando“ mit etwas, das erst noch kommt, verlangt den Subjuntivo; bei etwas, das immer wieder so ist („siempre … cuando“), stünde der Indikativ',
  'No es cierto que':'Eine verneinte Tatsache (no es cierto que) verlangt den Subjuntivo; „es cierto que“ hätte den Indikativ'
};
// Das Subjektpronomen darf im Spanischen dastehen (betont): „Quiero que tú vengas“, „Ayer yo trabajé“ sind auch richtig
const ES_PRON = ['yo', 'tú', '', 'nosotros'];
const withPron = (list, lead, p) => (ES_PRON[p] ? list.concat(list.map(a => a.replace(lead + ' ', `${lead} ${ES_PRON[p]} `))) : list);
function esMood(){
  const [trig, subjMood, lim] = pick(ES_MOOD), [inf, comp] = pick(ES_VP.filter(v => lim !== 'habit' || v[1] !== 'mañana'));
  const [subj, p] = pick(ES_SUBJ.filter(x => lim !== 'third' || x[1] === 2 || x[1] === 4));
  const pres = conjugate(inf, 'pres', p), subjF = conjugate(inf, 'subj', p), form = subjMood ? subjF : pres;
  const src = `${subj ? subj + ' ' : ''}${subj ? pres : capFirst(pres)} ${comp}.`;
  const ans = `${trig} ${subj ? subj.toLowerCase() === 'los niños' ? 'los niños ' : subj + ' ' : ''}${form} ${comp}.`;
  const answers = withPron([ans], trig, subj ? 2 : p);
  if (trig === 'Ojalá') answers.slice().forEach(a => answers.push(a.replace('Ojalá ', 'Ojalá que ')));
  const note = subjMood ? `${ES_MOOD_WHY[trig] || `Nach „${trig.toLowerCase()}“ folgt der Subjuntivo`}: ${subjF}.` : `${ES_MOOD_WHY[trig]}: ${pres}.`;
  return transData(src, trig + ' ', answers, note, 'subjuntivo', '', [tPart('Modus', 'subjuntivo', form)]);
}
// Zustände gehen mit „ayer“ auch im Imperfecto: „Ayer Ana estaba en casa“ ist richtig, wenn es den Rahmen beschreibt (Screenshot vom
// 18.12., galt als falsch). Darum hat estar einen abgeschlossenen Zeitraum (todo el día: nur Indefinido), und tener kommt mit „ayer“
// nicht vor (tuve tiempo und tenía tiempo gehen beide), nur mit „de niño“ und „mañana“.
const ES_DAY = [['trabajar', 'mucho'], ['comer', 'en casa'], ['salir', 'temprano'], ['ver', 'una película'], ['leer', 'el periódico'], ['estar', 'en casa todo el día'], ['tener', 'tiempo'], ['dormir', 'bien'], ['hacer', 'deporte'], ['ir', 'al cine'],
  ['escribir', 'un correo largo'], ['correr', 'por el parque'], ['comprar', 'fruta en el mercado'], ['estudiar', 'para el examen'], ['escuchar', 'la radio'], ['viajar', 'en tren'], ['cocinar', 'para todos'], ['bailar', 'salsa'], ['recibir', 'un paquete'], ['aprender', 'algo nuevo'], ['llamar', 'a la abuela'], ['ayudar', 'a los vecinos']];
// Was als Gewohnheit eines Kindes passt (de niño …): nicht „una película“, „un paquete“ oder „para el examen“
const ES_HABIT = new Set(['trabajar', 'comer', 'salir', 'leer', 'tener', 'dormir', 'hacer', 'ir', 'correr', 'escuchar', 'viajar', 'bailar', 'llamar', 'ayudar']);
const IR_ES = ['voy', 'vas', 'va', 'vamos', 'van'];
// Zeitangabe vorn: ayer (Indefinido), de niño (Imperfecto: Gewohnheit), mañana (Präsens, ir a oder Futur, alles richtig)
function esWhen(){
  const [inf, comp] = pick(ES_DAY), p = pick([0, 2, 3]), who = p === 2 ? 'Ana ' : '', r = Math.random();
  const src = `Hoy ${who}${conjugate(inf, 'pres', p)} ${comp}.`;
  if ((r < 0.4 || !ES_HABIT.has(inf) && r < 0.75) && inf !== 'tener') {
    // Seit 24.165.0 auch „el lunes pasado“: derselbe Fall, anderer Anfang
    const lead = Math.random() < 0.3 ? 'El lunes pasado' : 'Ayer', f = conjugate(inf, 'indef', p), ans = `${lead} ${who}${f} ${comp}.`;
    const note = inf === 'estar' ? `${lead}, todo el día: ein abgeschlossener Zeitraum, darum Indefinido: ${f}. „${conjugate(inf, 'imp', p)}“ beschriebe nur, wie es war, während etwas anderes geschah.` : `Mit „${lead.toLowerCase()}“ steht Indefinido: ${f}.`;
    return transData(src, lead + ' ', withPron([ans], lead, p), note, 'pasado', '', [tPart('Zeitform', 'pasado', f)]);
  }
  if (r < 0.75) {
    // Seit 24.165.0 auch „antes“ (früher), für jede Person
    const lead = Math.random() < 0.35 ? 'Antes' : p === 2 ? 'De niña' : p === 3 ? 'De niños' : pick(['De niño', 'De niña']), f = conjugate(inf, 'imp', p);
    const what = lead === 'Antes' ? 'antes = früher' : `${lead.toLowerCase()} = als Kind`;
    return transData(src, lead + ' ', withPron([`${lead} ${who}${f} ${comp}.`], lead, p), `Was früher regelmäßig so war (${what}): Imperfecto, ${f}. Ein einzelnes Ereignis (ayer) stünde im Indefinido.`,
      'pasado', '', [tPart('Zeitform', 'pasado', f)]);
  }
  const pres = conjugate(inf, 'pres', p), fut = conjugate(inf, 'fut', p), ira = `${IR_ES[p]} a ${inf}`;
  const answers = withPron([`Mañana ${who}${ira} ${comp}.`, `Mañana ${who}${pres} ${comp}.`, `Mañana ${who}${fut} ${comp}.`], 'Mañana', p);
  return transData(src, 'Mañana ', answers, `Mit „mañana“ geht wie im Deutschen das Präsens (${pres}); ${ira} und das Futur (${fut}) auch.`, '', '', [tPart('Zeitform', '', [ira, pres, fut])]);
}
function esToday(){
  const [inf, comp] = pick(ES_DAY), p = pick([0, 2, 3]), who = p === 2 ? 'Ana ' : '';
  const pf = `${HABER[p]} ${participle(inf)}`, ind = conjugate(inf, 'indef', p), perf = `Hoy ${who}${pf} ${comp}.`;
  // Seit 24.165.0 „wie in Spanien“ wie bei den Sätzen: Vorher galt das Indefinido auch, und wer nur „ayer“ durch „hoy“ ersetzte und
  // das Verb abschrieb, hatte immer recht. Das Indefinido ist jetzt „Richtig in Lateinamerika“ (fast richtig, zählt beim Thema als Fehler).
  return Object.assign(transData(`Ayer ${who}${ind} ${comp}.`, 'Hoy ', withPron([perf], 'Hoy', p),
    `Mit „hoy“ nimmt man in Spanien das Perfecto (${pf}). In Lateinamerika ist auch Indefinido üblich.`, 'perfecto', 'Es ist heute schon passiert.',
    [tPart('Zeitform', 'perfecto', pf)]), { norm:'es', other:withPron([`Hoy ${who}${ind} ${comp}.`], 'Hoy', p), nf:{ want:pf, mine:ind } });
}
// Wiedergegebene Rede: Aussage (1. → 3. Person; nach dijo que Imperfecto) oder Bitte (pedir que + Subjuntivo, nach pidió que -ra/-se)
const ES_WHO = [['Ana', 'a', 0], ['Luis', 'o', 0], ['Mis padres', 'os', 1]];
// {P}: Possessiv [ich, wir, berichtet] – aus „mi piso“ wird „su piso“, aus „nuestros hijos“ „sus hijos“
const ES_SAID = [['estar', 'muy cansad{}'], ['tener', 'mucho trabajo'], ['vivir', 'cerca del centro'], ['poder', 'venir', 1], ['trabajar', 'en un hospital'],
  ['estar', 'muy content{} con {P} piso nuevo', 0, ['mi', 'nuestro', 'su']], ['tener', 'tiempo', 1], ['querer', 'cambiar de trabajo'],
  ['vivir', 'cerca de {P} hijos', 0, ['mis', 'nuestros', 'sus']], ['buscar', '{P} llaves', 0, ['mis', 'nuestras', 'sus']], ['querer', 'vender {P} coche', 0, ['mi', 'nuestro', 'su']]];
const ES_ASKED = [['cerrar', 'la ventana'], ['traer', 'pan'], ['apagar', 'la luz'], ['venir', 'pronto'], ['hacer', 'los deberes'], ['llamar', 'a tu hermano'], ['hacer', 'ruido', 1], ['ser', 'puntual']];
function esTold(){
  const [name, end, pl] = pick(ES_WHO), past = Math.random() < 0.5;
  if (Math.random() < 0.5) {
    const [inf, rest1, neg, P] = pick(ES_SAID), rest0 = rest1.replace('{}', end), no = neg ? 'no ' : '';
    const restQ = P ? rest0.replace('{P}', P[pl ? 1 : 0]) : rest0, rest = P ? rest0.replace('{P}', P[2]) : rest0;
    const p1 = conjugate(inf, 'pres', pl ? 3 : 0), p3 = conjugate(inf, 'pres', pl ? 4 : 2), i3 = conjugate(inf, 'imp', pl ? 4 : 2);
    const frame = pl ? (past ? 'dijeron que' : 'dicen que') : past ? 'dijo que' : 'dice que', lead = `${name} ${frame}`;
    const answers = past ? [`${lead} ${no}${i3} ${rest}.`, `${lead} ${no}${p3} ${rest}.`] : [`${lead} ${no}${p3} ${rest}.`];
    const own = P ? rest0.match(/\{P\} (\S+)/)[1] : '';
    const note = `Aus der 1. Person wird die 3.: ${p1} → ${p3}${P ? `, ${P[pl ? 1 : 0]} ${own} → ${P[2]} ${own}` : ''}.` + (past ? ` Nach „${frame}“ rückt das Präsens meist ins Imperfecto: ${i3}; ${p3} geht auch, wenn es noch gilt.` : ` Nach „${frame}“ bleibt das Präsens.`);
    return transData(`${name}: «${capFirst(no + p1)} ${restQ}.»`, lead + ' ', answers, note, 'konjugation', '',
      [tPart('Person', 'konjugation', past ? [i3, p3] : p3)].concat(P ? [tPart('Possessiv', '', `${P[2]} ${own}`)] : []));
  }
  const [inf, rest, neg] = pick(ES_ASKED), C = esConj(inf), mine = rest.replace(/\btu\b/, 'mi');
  const said = neg ? `No ${C.subj[1]}` : capFirst(ES_IMPV_IRR[inf] || C.impv[0]);
  const frame = pl ? (past ? 'me pidieron que' : 'me piden que') : past ? 'me pidió que' : 'me pide que', lead = `${name} ${frame}`, no = neg ? 'no ' : '';
  const forms = past ? [C.ra[0], C.se[0]] : [C.subj[0]];
  const answers = forms.map(f => `${lead} ${no}${f} ${mine}.`);
  const note = `Eine Bitte (pedir que) verlangt den Subjuntivo: ${C.subj[0]}` + (past ? `; nach „${frame.split(' ')[1]}“ in der Vergangenheit: ${C.ra[0]} (oder ${C.se[0]}).` : '.') + (mine !== rest ? ' Aus „tu hermano“ wird „mi hermano“.' : '');
  return transData(`${name}: «${said} ${rest}.»`, lead + ' ', answers, note, 'subjuntivo', '',
    [tPart('Modus', 'subjuntivo', forms)].concat(mine !== rest ? [tPart('Possessiv', '', 'mi hermano')] : []));
}
// Antwort mit Objektpronomen: Genus und Zahl (lo, la, los, las), vor dem konjugierten Verb oder an den Infinitiv gehängt,
// le vor lo/la wird se. Bei Personen männlich ist le statt lo in Spanien üblich (Leísmo, von der RAE zugelassen).
// [Verb, Objekt, Pronomen, indirektes Objekt, Infinitiv mit beiden Pronomen]
// Seit 24.165.0 mit Possessiv statt Artikel: Vorher stand das Pronomen schon im Artikel (el pan → lo, las llaves → las, in allen
// Aufgaben ohne Person). tu, mi, tus und mis zeigen das Genus nicht; dazu Nomen, deren Endung es auch nicht zeigt (coche, llave,
// reloj) oder in die Irre führt (la foto, la moto, el mapa, el problema, el paraguas als Einzahl). Einige mit -o/-a bleiben dabei.
const ES_OBJ = [['traer', 'tu pasaporte', 'lo'], ['encontrar', 'tu llave', 'la'], ['ver', 'mis llaves', 'las'], ['lavar', 'tu coche', 'lo'], ['comprar', 'tu billete', 'lo'],
  ['ver', 'mi foto', 'la'], ['traer', 'tu mapa', 'lo'], ['arreglar', 'tu moto', 'la'], ['resolver', 'tu problema', 'lo'], ['leer', 'mi mensaje', 'lo'],
  ['hacer', 'tus deberes', 'los'], ['encontrar', 'tu paraguas', 'lo'], ['buscar', 'tu reloj', 'lo'], ['cerrar', 'tu maleta', 'la'], ['pagar', 'tus facturas', 'las'],
  ['regar', 'mis plantas', 'las'], ['ver', 'a Luis', 'lo'], ['llamar', 'a Ana', 'la'],
  ['dar', 'tus llaves', 'las', 'a Marta', 'dárselas'], ['enviar', 'tu paquete', 'lo', 'a tu madre', 'enviárselo']];
const ES_IT_ART = { lo:'el', la:'la', los:'los', las:'las' };
const ES_IT_WHY = { foto:'Kurz für la fotografía, darum weiblich.', moto:'Kurz für la motocicleta, darum weiblich.', mapa:'Endet auf -a, ist aber männlich.',
  problema:'Viele Wörter auf -ma sind männlich.', paraguas:'Sieht aus wie ein Plural, ist aber Singular: el paraguas, los paraguas.' };
function esIt(){
  const [inf, obj, pr, io, both] = pick(ES_OBJ), no = Math.random() < 0.45, fut = Math.random() < 0.35, yes = no ? 'No, no' : 'Sí,';
  const cl = io ? `se ${pr}` : pr, ioMine = io ? io.replace(/\btu\b/, 'mi') : '', le = obj === 'a Luis';
  const verb = fut ? `vas a ${inf}` : `has ${participle(inf)}`, q = io ? `¿Le ${verb} ${obj} ${io}?` : `¿${capFirst(verb)} ${obj}?`;
  const tail = x => [x + '.'].concat(io ? [`${x} ${ioMine}.`] : []);
  let answers = fut ? tail(`${yes} voy a ${both || inf + pr}`).concat(tail(`${yes} ${cl} voy a ${inf}`)) : tail(`${yes} ${cl} he ${participle(inf)}`);
  if (le) answers = answers.concat(answers.map(a => a.replace(/\blo\b/, 'le').replace('verlo', 'verle')));
  const what = { lo:'männlich, Singular', la:'weiblich, Singular', los:'männlich, Plural', las:'weiblich, Plural' }[pr];
  // Das Genus steht nicht da: Possessiv und ein Nomen, dessen Endung es nicht oder falsch zeigt. Dann zählt ein falsches Pronomen beim Genus
  const noun = obj.split(' ').pop(), poss = /^(tu|tus|mi|mis) /.test(obj), hidden = poss && (!/[oa]s?$/.test(noun) || !!ES_IT_WHY[noun]);
  const note = `${poss ? `${ES_IT_ART[pr]} ${noun}` : obj.replace(/^a /, '')} → ${pr} (${what})${io ? `, ${io} → le, und vor ${pr} wird le zu se: se ${pr}` : ''}.${ES_IT_WHY[noun] ? ' ' + ES_IT_WHY[noun] : ''}`
    + (fut ? ` Bei voy a + Infinitiv vorn oder angehängt: ${cl} voy a ${inf} oder voy a ${both || inf + pr}.` : ` Vor dem konjugierten Verb: ${cl} he ${participle(inf)}.`)
    + (le ? ' Bei einem Mann ist in Spanien auch le üblich.' : '');
  // Zwei Anpassungen: wohin das Pronomen kommt (lo he, no lo he, voy a comprarlo; nicht: he lo, lo no he) und welches (lo, la, los, las).
  // Die Stellung prüft jede Form, damit ein falsches Genus nicht auch die Stellung falsch macht. Fehlt das Pronomen ganz, fehlt die Stellung zuerst.
  const any = ['lo', 'la', 'los', 'las', 'le'], n0 = no ? 'no ' : '', se = io ? 'se ' : '';
  const encl = p => (both ? both.replace(new RegExp(pr + '$'), p) : inf + p);
  const where = any.flatMap(p => (fut ? [`${n0}${se}${p} voy a`, `${n0}voy a ${encl(p)}`] : [`${n0}${se}${p} he`]));
  const which = [cl].concat(le ? ['le'] : [], fut ? [encl(pr)].concat(le ? [encl('le')] : []) : []);
  return transData(q, no ? 'No, ' : 'Sí, ', answers, note, 'pronombres', 'Mit Pronomen statt Nomen',
    [tPart('Stellung', 'pronombres', where), tPart('Pronomen', hidden ? 'genus' : 'concord', which)]);
}
// Andere Person: Begleiter, Verb und Adjektiv richten sich nach Genus und Zahl. amable hat für beide Geschlechter eine Form.
const ES_PEOPLE = { hermano:['hermano', 'hermana', 'hermanos', 'hermanas'], vecino:['vecino', 'vecina', 'vecinos', 'vecinas'], profesor:['profesor', 'profesora', 'profesores', 'profesoras'], amigo:['amigo', 'amiga', 'amigos', 'amigas'] };
const ES_AGREE_W = { Mi:['Mi', 'Mi', 'Mis', 'Mis'], El:['El', 'La', 'Los', 'Las'], Nuestro:['Nuestro', 'Nuestra', 'Nuestros', 'Nuestras'], Este:['Este', 'Esta', 'Estos', 'Estas'],
  está:['está', 'está', 'están', 'están'], es:['es', 'es', 'son', 'son'], vive:['vive', 'vive', 'viven', 'viven'], trabaja:['trabaja', 'trabaja', 'trabajan', 'trabajan'], amable:['amable', 'amable', 'amables', 'amables'] };
const ES_AGREE = [['{Mi} {N} {está} muy {cansado}.', 'hermano'], ['{El} {N} {nuevo} {es} muy {simpático}.', 'vecino'], ['{Nuestro} {N} {vive} en Sevilla y {es} muy {amable}.', 'profesor'],
  ['{Este} {N} {trabaja} en un hospital y {está} siempre {ocupado}.', 'amigo']];
const esAgreeForm = (w, k) => (ES_AGREE_W[w] ? ES_AGREE_W[w][k] : w.replace(/o$/, ['o', 'a', 'os', 'as'][k]));
function esAgreeRender(tpl, n, k){
  const words = [];
  const text = tpl.replace(/\{([^}]+)\}/g, (m, w) => { if (w === 'N') return n; const f = esAgreeForm(w, k); words.push(f); return f; });
  return { text, words };
}
function esAgreeTask(i, a, b){
  const [tpl, fam] = ES_AGREE[i], F = ES_PEOPLE[fam], A = esAgreeRender(tpl, F[a], a), B = esAgreeRender(tpl, F[b], b);
  const what = `${F[b]} ist ${b % 2 ? 'weiblich' : 'männlich'}, ${b > 1 ? 'Plural' : 'Singular'}`;
  const changed = B.words.filter((w, k) => w !== A.words[k]);
  const extra = [];
  if (tpl.includes('{amable}') && (a % 2) !== (b % 2)) extra.push(`amable hat für beide Geschlechter nur eine Form${b > 1 ? ': amables' : ''}.`);
  if (tpl.includes('{Mi}') && (a % 2) !== (b % 2)) extra.push(`mi bleibt für beide Geschlechter gleich${b > 1 ? ': mis' : ''}.`);
  if (fam === 'profesor' && b === 2) extra.push('profesor bildet den Plural auf -es.');
  const note = `${what}: ${changed.length ? changed.map(w => w.toLowerCase()).join(', ') : 'nichts ändert sich'}.${extra.length ? ' ' + extra.join(' ') : ''}`;
  return { kind:'trans', src:A.text, start:'', answers:[B.text], full:B.text, swap:[F[a], F[b]], note, trap:'concord', label:'Tausch das Nomen aus und pass den Satz an',
    parts:B.words.map(w => tPart(`„${w.toLowerCase()}“`, 'concord', w)), rep:'esagree' + i };
}
function esAgree(){
  const i = Math.floor(Math.random() * ES_AGREE.length), a = Math.floor(Math.random() * 4);
  return esAgreeTask(i, a, pick([0, 1, 2, 3].filter(k => k !== a)));
}
// si-Satz (seit 24.175.0): ein wirklicher Fall wird unwirklich, jetzt (si tuviera …, iría) oder in der Vergangenheit (si hubiera
// tenido …, habría ido), oder er bleibt wirklich und rückt auf morgen (Si mañana …): Dort bleibt nach si das Präsens, die Verwechslung
// „si tendré“ ist die Prüfstelle. Zwei Formen zugleich, je eine Anpassung im si-Satz und im Hauptsatz.
// [si: Verb, Person, Subjekt, Rest] [Hauptsatz: Verb, Person, Pronomen davor, Rest, mit angehängtem Pronomen (bei ir a)]; nm: nicht mit „mañana“
const ES_IF = [
  [['tener', 0, '', 'tiempo'], ['ir', 0, '', 'al cine']], [['llover', 2, '', ''], ['quedar', 3, 'nos ', 'en casa', 'quedarnos']],
  [['tener', 3, '', 'más dinero'], ['comprar', 3, '', 'una casa más grande'], 'nm'], [['hacer', 2, '', 'buen tiempo'], ['ir', 3, '', 'a la playa']],
  [['estar', 2, 'Ana ', 'en casa'], ['visitar', 3, 'la ', '', 'visitarla']], [['saber', 0, '', 'la respuesta'], ['decir', 0, 'te la ', '', 'decírtela'], 'nm'],
  [['poder', 0, '', ''], ['ayudar', 0, 'te ', '', 'ayudarte']], [['dormir', 4, 'los niños ', 'bien'], ['estar', 4, '', 'de buen humor'], 'nm'],
  [['salir', 3, '', 'temprano'], ['llegar', 3, '', 'a tiempo']], [['venir', 2, 'Luis ', ''], ['cocinar', 0, '', 'para todos']],
  [['tener', 1, '', 'hambre'], ['preparar', 0, 'te ', 'algo', 'prepararte'], 'nm'], [['llegar', 2, 'el tren ', 'tarde'], ['perder', 3, '', 'la conexión']]];
const ES_IF_AIM = { now:'Unwirklich: Es ist nicht so.', past:'Unwirklich, in der Vergangenheit: Es war nicht so.' };
function esIf(){
  const [[si, sp, who, sRest], [mv, mp, pre, mRest, encl], nm] = pick(ES_IF), r = Math.random();
  const sent = (s, m) => `Si ${who}${s}${restOf(sRest)}, ${pre}${m}${restOf(mRest)}.`;
  const src = sent(conjugate(si, 'pres', sp), conjugate(mv, 'pres', mp));
  // „Si yo tuviera …“ gilt auch, außer bei Namen und unpersönlichem llover, hacer (buen tiempo)
  const pron = list => (who || ['llover', 'hacer'].includes(si) ? list : withPron(list, 'Si', sp));
  if (r < 0.2 && !nm) {
    const ps = conjugate(si, 'pres', sp), fs = conjugate(si, 'fut', sp), mains = [conjugate(mv, 'pres', mp), conjugate(mv, 'fut', mp)], ira = `${IR_ES[mp]} a ${mv}`;
    const answers = withPron(mains.map(m => `Si mañana ${who}${ps}${restOf(sRest)}, ${pre}${m}${restOf(mRest)}.`)
      .concat(`Si mañana ${who}${ps}${restOf(sRest)}, ${pre}${ira}${restOf(mRest)}.`, encl ? [`Si mañana ${who}${ps}${restOf(sRest)}, ${IR_ES[mp]} a ${encl}${restOf(mRest)}.`] : []), 'Si mañana', who || ['llover', 'hacer'].includes(si) ? -1 : sp);
    return transData(src, 'Si mañana ', answers, `Der Fall bleibt wirklich, nur morgen: Nach si bleibt das Präsens (${ps}), nie das Futur (si ${fs}). Im Hauptsatz geht Präsens, Futur oder ir a.`,
      'condicional', '', [tPart('si-Satz', 'condicional', ps), tPart('Hauptsatz', '', mains.concat(ira, encl ? [`${IR_ES[mp]} a ${encl}`] : []))]);
  }
  if (r < 0.6) {
    const hs = ['ra', 'se'].map(t => `${conjugate('haber', t, sp)} ${participle(si)}`), pm = participle(mv), hm = [`${conjugate('haber', 'cond', mp)} ${pm}`, `${conjugate('haber', 'ra', mp)} ${pm}`];
    const answers = pron(hs.flatMap(s => hm.map(m => sent(s, m))));
    return transData(src, 'Si ', answers, `Unwirklich in der Vergangenheit: si mit hubiera und Partizip (${hs[0]}), im Hauptsatz habría und Partizip (${hm[0]}); ${hm[1]} geht auch.`,
      'condicional', ES_IF_AIM.past, [tPart('si-Satz', 'condicional', hs), tPart('Hauptsatz', 'condicional', hm)]);
  }
  const ss = ['ra', 'se'].map(t => conjugate(si, t, sp)), cm = conjugate(mv, 'cond', mp);
  return transData(src, 'Si ', pron(ss.map(s => sent(s, cm))), `Unwirklich: si mit Imperfecto de subjuntivo (${ss[0]}), im Hauptsatz Konditional (${cm}).`,
    'condicional', ES_IF_AIM.now, [tPart('si-Satz', 'condicional', ss), tPart('Hauptsatz', 'condicional', cm)]);
}
// Imperativ mit Pronomen (seit 26.12.7): bejaht hängen sie am Verb (dímelo), verneint stehen sie davor, und statt des Imperativs steht
// der Subjuntivo (no me lo digas). Mit usted auch bejaht die Form des Subjuntivo (dígamelo), aus te wird se. Alle Richtungen gemischt.
// [Infinitiv, Pronomen (tú), Pronomen (usted), tú mit Pronomen, usted mit Pronomen, Rest]
const ES_ORDER = [['decir', 'me lo', 'me lo', 'dímelo', 'dígamelo', ''], ['decir', 'se lo', 'se lo', 'díselo', 'dígaselo', 'a Marta'], ['dar', 'me lo', 'me lo', 'dámelo', 'démelo', ''],
  ['poner', 'te lo', 'se lo', 'póntelo', 'póngaselo', ''], ['poner', 'lo', 'lo', 'ponlo', 'póngalo', 'en la mesa'], ['hacer', 'lo', 'lo', 'hazlo', 'hágalo', 'ahora'],
  ['traer', 'me la', 'me la', 'tráemela', 'tráigamela', 'mañana'], ['llevar', 'te lo', 'se lo', 'llévatelo', 'lléveselo', ''], ['quedar', 'te', 'se', 'quédate', 'quédese', 'aquí'],
  ['ir', 'te', 'se', 'vete', 'váyase', ''], ['sentar', 'te', 'se', 'siéntate', 'siéntese', 'ahí'], ['levantar', 'te', 'se', 'levántate', 'levántese', ''],
  ['esperar', 'me', 'me', 'espérame', 'espéreme', 'en la puerta'], ['llamar', 'me', 'me', 'llámame', 'llámeme', 'esta noche'], ['contar', 'me lo', 'me lo', 'cuéntamelo', 'cuéntemelo', ''],
  ['enviar', 'se lo', 'se lo', 'envíaselo', 'envíeselo', 'al jefe'], ['comer', 'te lo', 'se lo', 'cómetelo', 'cómaselo', ''], ['tirar', 'lo', 'lo', 'tíralo', 'tírelo', 'a la basura'],
  ['abrir', 'la', 'la', 'ábrela', 'ábrala', ''], ['cerrar', 'la', 'la', 'ciérrala', 'ciérrela', 'con llave'], ['enseñar', 'me las', 'me las', 'enséñamelas', 'enséñemelas', ''],
  ['comprar', 'lo', 'lo', 'cómpralo', 'cómprelo', 'en el mercado'], ['despertar', 'me', 'me', 'despiértame', 'despiérteme', 'a las siete'], ['explicar', 'se lo', 'se lo', 'explícaselo', 'explíqueselo', 'a los niños'],
  ['prestar', 'le', 'le', 'préstale', 'préstele', 'el coche a Luis'], ['olvidar', 'lo', 'lo', 'olvídalo', 'olvídelo', '']];
function esOrder(){
  const [inf, cl, clU, pos, posU, rest0] = pick(ES_ORDER), r = Math.random(), f = conjugate(inf, 'subj', 1), fU = conjugate(inf, 'subj', 2), rest = restOf(rest0), one = !cl.includes(' ');
  const pron = one ? 'das Pronomen steht' : 'die Pronomen stehen', hang = one ? 'hängt das Pronomen' : 'hängen die Pronomen';
  if (r < 0.34) return transData(`${capFirst(pos)}${rest}.`, 'No ', [`No ${cl} ${f}${rest}.`], `Verneint: Subjuntivo statt Imperativ (${f}), und ${pron} davor: no ${cl} ${f}.`, 'pronombres', '',
    [tPart('Stellung', 'pronombres', `no ${cl}`), tPart('Form', 'subjuntivo', f)]);
  if (r < 0.58) return transData(`No ${cl} ${f}${rest}.`, 'Al contrario: ', [`Al contrario: ${pos}${rest}.`], `Bejaht ${hang} am Imperativ: ${pos}.${/[áéíóú]/.test(pos) ? ' Der Akzent hält die Betonung an ihrer Stelle.' : ''}`, 'pronombres', '',
    [tPart('Imperativ mit Pronomen', 'pronombres', pos)]);
  const se = cl !== clU ? ' Aus „te“ wird „se“.' : '';
  if (r < 0.72) return transData(`${capFirst(pos)}${rest}.`, 'Señora, ', [`Señora, ${posU}${rest}.`], `Mit usted nimmt der Imperativ die Form des Subjuntivo (${fU}), und bejaht ${hang} daran: ${posU}.${se}`, 'pronombres', 'Höflich, mit usted.',
    [tPart('Imperativ mit Pronomen', 'pronombres', posU)]);
  if (r < 0.84) return transData(`No ${cl} ${f}${rest}.`, 'Señora, ', [`Señora, no ${clU} ${fU}${rest}.`], `Mit usted: ${fU}. Verneint ${pron.replace(/(das|die) Pronomen (steht|stehen)/, '$2 $1 Pronomen')} davor: no ${clU} ${fU}.${se}`, 'pronombres', 'Höflich, mit usted.',
    [tPart('Stellung', 'pronombres', `no ${clU}`), tPart('Form', 'subjuntivo', fU)]);
  return transData(`${capFirst(pos)}${rest}.`, 'Quiero que ', withPron([`Quiero que ${cl} ${f}${rest}.`], 'Quiero que', 1), `Nach „quiero que“ steht der Subjuntivo (${f}), und ${pron} vor dem Verb: ${cl} ${f}.`, 'pronombres', '',
    [tPart('Stellung', 'pronombres', [`que ${cl}`, `tú ${cl}`]), tPart('Modus', 'subjuntivo', f)]);
}
const TRANS_ES = [[esMood, 20], [esWhen, 20], [esToday, 10], [esTold, 18], [esIt, 16], [esAgree, 16], [esIf, 14], [esOrder, 15]];
const genTransEs = () => transPick(TRANS_ES);

/* ---------- 3) Uhrzeiten, Zahlen, Datum (Datum in datum.js) ---------- */
const SV_H = ['tolv', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
const ES_H = ['doce', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
function timeWords(lang, h, m){
  const n = h % 12 || 12, nx = (h % 12) + 1;
  if (lang === 'sv') {
    const H = SV_H[n], X = SV_H[nx];
    const map = { 0:[`klockan ${H}`, H], 5:[`fem över ${H}`], 10:[`tio över ${H}`], 15:[`kvart över ${H}`], 20:[`tjugo över ${H}`, `tio i halv ${X}`], 25:[`fem i halv ${X}`], 30:[`halv ${X}`], 35:[`fem över halv ${X}`], 40:[`tjugo i ${X}`, `tio över halv ${X}`], 45:[`kvart i ${X}`], 50:[`tio i ${X}`], 55:[`fem i ${X}`] };
    // „klockan kvart över tre“ und „klockan är kvart över tre“ sind genauso richtig
    const forms = map[m];
    return [...new Set(forms.concat(forms.map(f => `klockan ${f.replace(/^klockan /, '')}`), forms.map(f => `klockan är ${f.replace(/^klockan /, '')}`)))];
  }
  const art = k => (k === 1 ? 'la' : 'las'), verb = k => (k === 1 ? 'Es' : 'Son');
  const H = `${art(n)} ${ES_H[n]}`, X = `${art(nx)} ${ES_H[nx]}`;
  const map = { 0:[H], 5:[`${H} y cinco`], 10:[`${H} y diez`], 15:[`${H} y cuarto`], 20:[`${H} y veinte`], 25:[`${H} y veinticinco`], 30:[`${H} y media`], 35:[`${X} menos veinticinco`], 40:[`${X} menos veinte`], 45:[`${X} menos cuarto`], 50:[`${X} menos diez`], 55:[`${X} menos cinco`] };
  // Auch richtig: „las tres en punto“ und die Digitalform „las tres y cuarenta“ (in Lateinamerika und bei Ansagen üblich)
  const ES_MIN = { 5:'cinco', 10:'diez', 15:'quince', 20:'veinte', 25:'veinticinco', 30:'treinta', 35:'treinta y cinco', 40:'cuarenta', 45:'cuarenta y cinco', 50:'cincuenta', 55:'cincuenta y cinco' };
  const withVerb = (fs, v) => fs.concat(fs.map(f => `${v.toLowerCase()} ${f}`));
  const main = withVerb(map[m], m >= 35 ? verb(nx) : verb(n));
  // Bei 5, 10, 20 und 25 ist die Digitalform dieselbe wie die übliche
  const extra = m === 0 ? [`${H} en punto`] : m === 15 || m >= 30 ? [`${H} y ${ES_MIN[m]}`] : [];
  return main.concat(withVerb(extra, verb(n)));
}
const TIME_NOTE = {
  sv:{ 25:'fem i halv … heißt „fünf vor halb …“, also 25 nach der vollen Stunde.', 30:'halv åtta = halb acht, genau wie im Deutschen: 7:30.', 35:'fem över halv … heißt „fünf nach halb …“.', 45:'kvart i … = Viertel vor …', 15:'kvart över … = Viertel nach …' },
  es:{ 45:'menos cuarto: die nächste Stunde minus eine Viertelstunde.', 30:'y media = halb, aber von der vollen Stunde aus: las siete y media = 7:30.', 0:'Bei ein Uhr heißt es es la una, sonst son las …' }
};
const SV_UNITS = ['', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio'], SV_TEENS = { 13:'tretton', 14:'fjorton', 15:'femton', 16:'sexton', 17:'sjutton', 18:'arton', 19:'nitton' }, SV_TENS = ['', '', 'tjugo', 'trettio', 'fyrtio', 'femtio', 'sextio', 'sjuttio', 'åttio', 'nittio'];
const ES_TEENS = { 13:'trece', 14:'catorce', 15:'quince', 16:'dieciséis', 17:'diecisiete', 18:'dieciocho', 19:'diecinueve', 20:'veinte', 22:'veintidós', 23:'veintitrés', 24:'veinticuatro', 25:'veinticinco', 26:'veintiséis', 27:'veintisiete', 28:'veintiocho', 29:'veintinueve' };
const ES_TENS = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'], ES_UNITS = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
function numWords(lang, n){
  if (lang === 'sv') return SV_TEENS[n] || SV_TENS[Math.floor(n / 10)] + SV_UNITS[n % 10];
  if (ES_TEENS[n]) return ES_TEENS[n];
  return ES_TENS[Math.floor(n / 10)] + (n % 10 ? ' y ' + ES_UNITS[n % 10] : '');
}
// only: 'zeit', 'zahl' oder 'datum' für „Thema üben“ (seit 24.109.0), sonst gemischt wie im Tagwerk. Bis 26.12.26 halb Uhrzeiten, halb
// Zahlen; seit 26.12.27 dazu Datum und Ordnungszahlen (datum.js), je höher die Stufe, desto seltener die leichten Uhrzeiten. Das ist
// der Anteil, solange alle drei gleich gut sitzen: Dazu zählt die Fehlerquote der letzten 30 Antworten je Teil (ohne Antworten ein Viertel)
const TIME_MIX = { grund:{ zeit:45, zahl:35, datum:20 }, mittel:{ zeit:35, zahl:35, datum:30 }, fort:{ zeit:25, zahl:38, datum:37 } };
function genTime(lang, only){
  const mix = TIME_MIX[topNiv(lang)], need = k => { const [n, bad] = topicTail(lang, k, 30); return mix[k] * (bad + 1) / (n + 4); };
  const kind = only || pickWeighted(Object.keys(mix), need), isTime = kind === 'zeit';
  const canHear = canSpeak() && voiceFor(lang);
  const dirRoll = Math.random(), dir = dirRoll < 0.5 ? 'read' : dirRoll < 0.72 && canHear ? 'hear' : 'write';
  if (isTime) {
    const h = 1 + Math.floor(Math.random() * 12), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    const words = timeWords(lang, h, m), clock = `${h}:${String(m).padStart(2, '0')}`;
    const say = lang === 'sv' ? `Klockan är ${words[0].replace(/^klockan /, '')}.` : `${m >= 35 ? (((h % 12) + 1) === 1 ? 'Es' : 'Son') : (h % 12 === 1 ? 'Es' : 'Son')} ${words[0]}.`;
    const note = (TIME_NOTE[lang] || {})[m] || '';
    if (dir === 'write') return { kind:'time', mode:'write', clock, answers:words, full:say, note, label:'Schreib die Uhrzeit in Worten', trap:'zeit' };
    return { kind:'time', mode:dir, say, clock, h, m, answers:[clock], full:say, note, label:dir === 'hear' ? 'Hör zu und schreib die Uhrzeit als Zahl' : 'Schreib die Uhrzeit als Zahl', trap:'zeit' };
  }
  return kind === 'datum' ? genDate(lang, dir, canHear) : genNum(lang, dir, canHear);
}

/* ----- Zahlen (seit 26.12.13 neu) -----
   Bis 26.12.12: nur 13 bis 99, immer „Det kostar … kronor“ oder „Cuesta … euros“. Jetzt fünf Größen (zweistellig, Hunderter, Tausender,
   Jahreszahlen, Zehn- und Hunderttausender) in über zwanzig Sätzen je Sprache: Preise, Alter, Jahre, Entfernungen, Mengen, Hausnummern.
   Was dazu gehört und vorher nie vorkam: schwedisch Jahreszahlen und runde Hunderter in Hundertern (nittonhundraåttiosju, femtonhundra),
   spanisch quinientos, setecientos, novecientos, die weiblichen Hunderter (doscientas páginas), un und una vor dem Nomen (veintiún años). */
const SV_SMALL = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
const ES_SMALL = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const ES_HUND = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
const sv99 = n => (n < 13 ? SV_SMALL[n] : numWords('sv', n));
// one: „ett“ vor hundra bei 100 bis 199 (etthundra)
const sv999 = (n, one) => { const h = Math.floor(n / 100), r = n % 100; return (h ? (h === 1 && !one ? '' : SV_SMALL[h]) + 'hundra' : '') + (r ? sv99(r) : ''); };
// Formen einer Zahl bis 999 999, die gewöhnliche zuerst. In einem Wort, auch nach „tusen“ (tvåtusenfemhundra; so die schwedische
// Schreibregel für ausgeschriebene Zahlen; beim Prüfen zählen Leerzeichen nicht). Runde Hunderter von 1100 bis 9900 auch in Hunderten: femtonhundra, tjugofemhundra.
// every: dazu die Formen, die nur stillschweigend gelten (etthundra, tusen statt ettusen).
function svNum(n, every){
  if (n < 100) return [sv99(n)];
  if (n < 200) return [sv999(n)].concat(every ? sv999(n, true) : []);
  if (n < 1000) return [sv999(n)];
  // ett + tusen wird ettusen (nie drei gleiche Buchstaben); genau 1000 heißt meist nur „tusen“
  const t = Math.floor(n / 1000), r = n % 1000, join = x => (x + 'tusen').replace('ttt', 'tt');
  const heads = t === 1 ? (r ? ['ettusen', 'tusen'] : ['tusen', 'ettusen']).slice(0, every ? 2 : 1) : [join(sv999(t))].concat(every && t >= 100 && t < 200 ? join(sv999(t, true)) : []);
  const tails = !r ? [''] : r >= 100 && r < 200 ? [sv999(r, true)].concat(every ? sv999(r) : []) : [sv999(r)];
  const out = heads.flatMap(h => tails.map(x => h + x));
  // In Hunderten: genannt und gesagt nur, wo es geläufig ist (nicht tjugoetthundra, femtioetthundra); gelten tut es immer
  const odd = Math.floor(n / 100) % 10 === 1 && n !== 1100;
  return n < 10000 && r && n % 100 === 0 && (!odd || every) ? out.concat(sv99(n / 100) + 'hundra') : out;
}
// Jahreszahl: bis 1999 in Hundertern; ab 2000 „tvåtusen…“ und „tjugohundra…“, ab 2010 auch kurz (tjugotjugofyra)
function svYear(y){
  const r = y % 100, tail = r ? sv99(r) : '', h = sv99(Math.floor(y / 100)) + 'hundra' + tail;
  if (y < 2000) return [h];
  const t = 'tvåtusen' + tail;
  return y < 2010 ? [t, h] : [h, t, 'tjugo' + tail];
}
const es99 = n => (n < 13 ? ES_SMALL[n] : n === 21 ? 'veintiuno' : numWords('es', n));
const es999 = (n, fem) => { const h = Math.floor(n / 100), r = n % 100; return n === 100 ? 'cien' : [h ? (fem && h > 1 ? ES_HUND[h].replace(/os$/, 'as') : ES_HUND[h]) : '', r ? es99(r) : ''].filter(Boolean).join(' '); };
// fem: vor einem weiblichen Nomen (doscientas). noun: die Zahl steht vor einem Nomen, dann wird „uno“ zu „un“ oder „una“
// (veintiún años, treinta y una páginas). Tausender, die auf 1 enden (veintiún mil), erzeugt die Übung nicht.
function esNum(n, fem, noun){
  // Vor „mil“ immer die kurze Form: veintiún mil, treinta y un mil
  const t = Math.floor(n / 1000), r = n % 1000, w = [t ? (t === 1 ? 'mil' : es999(t, fem).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un') + ' mil') : '', r ? es999(r, fem) : ''].filter(Boolean).join(' ');
  return noun ? w.replace(/veintiuno$/, fem ? 'veintiuna' : 'veintiún').replace(/uno$/, fem ? 'una' : 'un') : w;
}
// Ziffern, wie man sie schreibt: schwedisch 2 500, spanisch 2500 und 45 000, Jahreszahlen ohne Lücke
const numDigits = (lang, n, year) => (year || n < 1000 || (lang === 'es' && n < 10000) ? String(n) : String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0'));
// Größen: [von, bis, Schritt] oder eine Auswahl davon
const NUM_SIZE = {
  zehn:() => 13 + Math.floor(Math.random() * 87),
  hundert:() => (Math.random() < 0.5 ? 10 * (11 + Math.floor(Math.random() * 89)) : 101 + Math.floor(Math.random() * 899)),
  tausend:() => (Math.random() < 0.65 ? 100 * (11 + Math.floor(Math.random() * 89)) : 1001 + Math.floor(Math.random() * 8999)),
  gross:() => (Math.random() < 0.7 ? 1000 * (12 + Math.floor(Math.random() * 88)) : 10000 * (11 + Math.floor(Math.random() * 85))),
  // Jahre, wie man sie hört: meist aus den letzten hundert Jahren, seltener ältere
  jahr:() => { const r = Math.random(); return r < 0.55 ? 1900 + Math.floor(Math.random() * 130) : r < 0.8 ? 1700 + Math.floor(Math.random() * 200) : 1200 + Math.floor(Math.random() * 500); }
};
// Wie oft welche Größe kommt, je Stufe (die höhere aus Einstellung und gemessenem Stand)
const NUM_MIX = { grund:{ zehn:70, hundert:30 }, mittel:{ zehn:35, hundert:35, tausend:15, jahr:15 }, fort:{ zehn:15, hundert:25, tausend:20, jahr:22, gross:18 } };
function topNiv(lang){ const rank = { grund:0, mittel:1, fort:2 }, a = tlPref(lang), b = measuredNiv(lang); return rank[a] >= rank[b] ? a : b; }
// Sätze: [Satz mit # für die Zahl, Größen, Nomen hinter der Zahl ('' = die Zahl steht hinter dem Nomen oder allein), von, bis, Zeichen
// neben dem Zahlenfeld, Besonderheit]. Besonderheit: f = weibliches Nomen (doscientas), x = keine Zahl, die auf 1 endet (spanisch
// nach einem weiblichen Nomen und vor „por ciento“ schwankt der Gebrauch). Schwedisch kommt vor einem Nomen nie eine Zahl auf 1
// (tjugoen und tjugoett kronor gehen beide). Neue Sätze hinten anfügen: die Nummer des Satzes steht in offenen Aufgaben.
const NUM_FRAMES = {
  sv:[['Det kostar # kronor.', 'zehn hundert', 'kronor', 13, 990, 'kr'], ['Kaffet kostar # kronor.', 'zehn', 'kronor', 25, 65, 'kr'], ['Biljetten kostar # kronor.', 'zehn hundert', 'kronor', 30, 950, 'kr'],
    ['Jackan kostar # kronor.', 'hundert tausend', 'kronor', 300, 3900, 'kr'], ['Cykeln kostar # kronor.', 'tausend', 'kronor', 2000, 9900, 'kr'], ['Hyran är # kronor i månaden.', 'tausend gross', 'kronor', 4000, 16000, 'kr'],
    ['Bilen kostar # kronor.', 'gross', 'kronor', 20000, 950000, 'kr'], ['Hon är # år.', 'zehn', 'år', 13, 99], ['Min mormor är # år.', 'zehn', 'år', 62, 99], ['Han fyller # i år.', 'zehn', '', 13, 99],
    ['Huset byggdes #.', 'jahr', '', 1850, 2020], ['Hon är född #.', 'jahr', '', 1930, 2015], ['Kyrkan är från #.', 'jahr', '', 1200, 1890], ['Det hände #.', 'jahr', '', 1520, 2024],
    ['Det är # kilometer dit.', 'zehn hundert', 'kilometer', 13, 900], ['Skolan har # elever.', 'hundert', 'elever', 110, 990], ['Boken har # sidor.', 'hundert', 'sidor', 110, 890],
    ['Det bor # personer i byn.', 'hundert', 'personer', 110, 990], ['Det bor # personer på ön.', 'tausend', 'personer', 1100, 9900], ['Staden har # invånare.', 'gross', 'invånare', 12000, 950000],
    ['Vi bor på nummer #.', 'zehn hundert', '', 13, 199], ['Ta buss #.', 'zehn hundert', '', 13, 199], ['Slå upp sidan #.', 'zehn hundert', '', 13, 480], ['Hon bor i rum #.', 'hundert', '', 101, 599],
    ['Priset har stigit med # procent.', 'zehn', 'procent', 13, 60],
    ['Resan kostar # kronor.', 'tausend', 'kronor', 1500, 9900, 'kr'], ['Berget är # meter högt.', 'tausend', 'meter', 1100, 8800], ['Företaget har # anställda.', 'tausend gross', 'anställda', 1100, 45000],
    ['Det kom # personer till konserten.', 'tausend gross', 'personer', 1200, 60000], ['Universitetet har # studenter.', 'gross', 'studenter', 12000, 45000], ['Hon tjänar # kronor i månaden.', 'gross', 'kronor', 22000, 65000, 'kr'],
    ['De gifte sig #.', 'jahr', '', 1950, 2023], ['Boken kom ut #.', 'jahr', '', 1850, 2024], ['Jag har bott här sedan #.', 'jahr', '', 1980, 2024]],
  es:[['Cuesta # euros.', 'zehn hundert', 'euros', 13, 990, '€'], ['El menú cuesta # euros.', 'zehn', 'euros', 13, 45, '€'], ['El billete cuesta # euros.', 'zehn hundert', 'euros', 13, 450, '€'],
    ['La chaqueta cuesta # euros.', 'zehn hundert', 'euros', 40, 390, '€'], ['La bicicleta cuesta # euros.', 'hundert tausend', 'euros', 200, 2900, '€'], ['El alquiler es de # euros al mes.', 'hundert tausend', 'euros', 500, 1900, '€'],
    ['El coche cuesta # euros.', 'gross', 'euros', 12000, 95000, '€'], ['Tiene # años.', 'zehn', 'años', 13, 99], ['Mi abuela tiene # años.', 'zehn', 'años', 62, 99],
    ['Nació en #.', 'jahr', '', 1930, 2015], ['La casa se construyó en #.', 'jahr', '', 1850, 2020], ['La iglesia es de #.', 'jahr', '', 1200, 1890], ['Ocurrió en #.', 'jahr', '', 1520, 2024],
    ['Está a # kilómetros.', 'zehn hundert', 'kilómetros', 13, 900], ['El colegio tiene # alumnos.', 'hundert', 'alumnos', 110, 990], ['El libro tiene # páginas.', 'hundert', 'páginas', 110, 890, '', 'f'],
    ['En el pueblo viven # personas.', 'hundert tausend', 'personas', 110, 4900, '', 'f'], ['La ciudad tiene # habitantes.', 'gross', 'habitantes', 12000, 950000],
    ['Vivimos en el número #.', 'zehn hundert', '', 13, 199], ['Toma el autobús #.', 'zehn hundert', '', 13, 199], ['Abre el libro por la página #.', 'zehn hundert', '', 13, 199, '', 'x'],
    ['Está en la habitación #.', 'hundert', '', 101, 199, '', 'x'], ['El precio ha subido un # por ciento.', 'zehn', 'por ciento', 13, 60, '', 'x'],
    ['El viaje cuesta # euros.', 'tausend', 'euros', 1100, 9900, '€'], ['La moto cuesta # euros.', 'tausend', 'euros', 2000, 9900, '€'], ['La montaña tiene # metros de altura.', 'tausend', 'metros', 1100, 8800],
    ['El pueblo tiene # habitantes.', 'tausend', 'habitantes', 1100, 9900], ['La empresa tiene # empleados.', 'tausend gross', 'empleados', 1100, 45000], ['Al concierto fueron # personas.', 'tausend gross', 'personas', 1200, 60000, '', 'f'],
    ['La universidad tiene # estudiantes.', 'gross', 'estudiantes', 12000, 85000], ['Gana # euros al año.', 'gross', 'euros', 18000, 95000, '€'],
    ['Se casaron en #.', 'jahr', '', 1950, 2023], ['El libro se publicó en #.', 'jahr', '', 1850, 2024], ['Vivo aquí desde #.', 'jahr', '', 1980, 2024]]
};
// Zuletzt benutzte Sätze je Sprache (nur für diese Sitzung): Ein Satz kommt erst wieder, wenn sechs andere dran waren
const NUM_LAST = {};
function numFrame(lang, size){
  const F = NUM_FRAMES[lang], last = NUM_LAST[lang] = NUM_LAST[lang] || [], fits = F.map((f, i) => i).filter(i => F[i][1].split(' ').includes(size));
  const fresh = fits.filter(i => !last.slice(-6).includes(i)), fi = fresh.length ? pick(fresh) : fits.slice().sort((x, y) => last.lastIndexOf(x) - last.lastIndexOf(y))[0];
  last.push(fi); if (last.length > 12) last.shift();
  return fi;
}
// Eine Erklärung, die zur Zahl passt. Zum Hören und Lesen nur, was beim Verstehen hilft; die Schreibregeln nur beim Schreiben.
function numNote(lang, n, o){
  const r = n % 1000, h = Math.floor(r / 100), femH = o.fem && (h > 1 || Math.floor(n / 100000) > 1);
  if (lang === 'sv') {
    if (o.year) return n >= 2000 ? 'Ab 2000 geht beides: ‹tjugohundra…› und ‹tvåtusen…›.' : 'Jahreszahlen zählt man in Hunderten: ‹nittonhundra› ist 1900.';
    if (o.hund) return 'Runde Hunderter zählt man im Alltag oft in Hunderten: ‹femtonhundra› ist 1500.';
    if (!o.write) return '';
    if (n > 1000 && r) return 'Zahlwörter schreibt man in einem Wort, auch nach ‹tusen›, und ohne „und“: ‹tretusenfemhundra›.';
    return n > 100 && n % 100 ? 'Zahlwörter schreibt man zusammen, ohne „und“: ‹trehundrafemtio›.' : n > 20 && n < 100 && n % 10 ? 'Zusammengeschrieben, Zehner zuerst: fyrtiosju.' : '';
  }
  if (o.noun && n % 10 === 1 && n % 100 !== 11) return 'Vor einem männlichen Nomen ‹un›, vor einem weiblichen ‹una›: ‹veintiún años›, ‹treinta y una páginas›.';
  if (femH) return 'Vor einem weiblichen Nomen: ‹doscientas›, ‹quinientas›.';
  if ([5, 7, 9].includes(h)) return 'Unregelmäßig: ‹quinientos›, ‹setecientos›, ‹novecientos›.';
  if (!o.write) return '';
  if (o.year) return 'Jahreszahlen schreibt man wie jede andere Zahl: ‹mil novecientos ochenta y siete›.';
  if (r >= 100 && r < 200) return '‹cien› für genau 100, sonst ‹ciento›: ‹ciento cinco›.';
  if (n >= 1000 && n < 2000) return '‹mil› steht ohne ‹un›: ‹mil doscientos›.';
  if (h && r % 100) return 'Nur zwischen Zehnern und Einern steht ‹y›: ‹doscientos treinta y dos›.';
  return n > 30 && n < 100 && n % 10 ? 'Ab 31 schreibt man die Zahlen getrennt mit y: treinta y dos.' : n > 15 && n < 30 && n !== 20 ? 'Bis 29 schreibt man die Zahlen in einem Wort: ‹dieciocho›, ‹veintitrés›.' : '';
}
function genNum(lang, dir0, canHear){
  // Bei „Fortgeschritten“ vor allem hören: Zahlen zu lesen ist leicht, sie im Sprechtempo zu verstehen nicht
  const niv = topNiv(lang), roll = Math.random(), dir = niv !== 'fort' ? dir0 : canHear ? (roll < 0.45 ? 'hear' : roll < 0.67 ? 'read' : 'write') : (roll < 0.5 ? 'read' : 'write');
  const mix = NUM_MIX[niv], size = pickWeighted(Object.keys(mix), k => mix[k]), fi = numFrame(lang, size);
  const [, , unit, lo, hi, , flag = ''] = NUM_FRAMES[lang][fi], year = size === 'jahr';
  // Zahlen auf 1: schwedisch nur hinter dem Nomen oder allein, spanisch auch vor dem Nomen (un, una), aber nicht bei „x“
  const one = n => n % 10 === 1 && n % 100 !== 11, badT = n => n >= 2000 && one(Math.floor(n / 1000));
  let n, tries = 0;
  do { n = NUM_SIZE[size](); tries++; } while (tries < 400 && (n < lo || n > hi || (!year && (badT(n) || (one(n) && (lang === 'sv' ? !!unit : flag === 'x'))))));
  if (n < lo || n > hi) n = lo;
  return numTask(lang, fi, n, year, dir);
}
// Die Aufgabe zu Satz, Zahl und Richtung
function numTask(lang, fi, n, year, dir){
  const [tpl, , unit, , , sym = '', flag = ''] = NUM_FRAMES[lang][fi], fem = flag === 'f', noun = !!unit && flag !== 'x';
  // In Hunderten (tjugofemhundra) nennt die Aufgabe nur bei Preisen und bis 1900 (femtonhundra meter); gelten tut es überall
  const hundW = x => /hundra$/.test(x) && !/tusen/.test(x);
  const forms = lang === 'sv' ? (year ? svYear(n) : svNum(n).filter(x => n < 1100 || sym || n < 2000 || !hundW(x))) : [esNum(n, fem, noun)];
  // Gesagt wird meist die gewöhnliche Form. Schwedisch genauso oft die zweite, die man im Alltag ebenso hört: bei Preisen mit runden
  // Hundertern (femtonhundra kronor; bei Einwohnern oder Seiten sagt man das kaum) und bei Jahren ab 2001 (tvåtusen…, tjugohundra…)
  const hundAt = lang === 'sv' && !year && sym && n >= 1100 ? forms.findIndex(hundW) : -1;
  const si = hundAt > 0 && Math.random() < 0.5 ? hundAt : lang === 'sv' && year && n > 2000 && Math.random() < 0.5 ? 1 : 0;
  const w = forms[si], say = tpl.replace('#', w), o = { year, fem, noun, hund:si > 0 && si === hundAt, write:dir === 'write' };
  /** @type {any} */
  const base = { kind:'time', fr:fi, num:n, dig:numDigits(lang, n, year), sym, tpl, full:say, trap:'zahl', rep:`${fi}:${n}`, note:numNote(lang, n, o) };
  if (year) base.yr = 1;
  if (dir === 'write') {
    // Richtig ist jede übliche Form: allein, mit dem Nomen dahinter oder als ganzer Satz. also: die anderen, die man nennen sollte
    const also = forms.filter(x => x !== w), all = [w].concat(also, lang === 'sv' && !year ? svNum(n, true).filter(x => !forms.includes(x)) : []);
    return Object.assign(base, { mode:'write', answers:all.concat(unit ? all.map(x => `${x} ${unit}`) : [], all.map(x => tpl.replace('#', x))), also, label:'Schreib die Zahl in Worten' });
  }
  return Object.assign(base, { mode:dir, say, answers:[String(n)], label:dir === 'hear' ? 'Hör zu und schreib die Zahl in Ziffern' : 'Schreib die Zahl in Ziffern' });
}
// Eine als Ziffern getippte Zahl in Worten, so wie sie in diesem Satz hieße (Jahr, weibliches Nomen, un und una): für den Vergleich
// nach einer falschen Antwort (1978 getippt, 1987 gesagt: sjuttioåtta gegen åttiosju)
function numSaid(lang, d, n){
  if (!(n >= 1 && n <= 999999) || d.fr == null) return '';
  const f = NUM_FRAMES[lang][d.fr] || [];
  return lang === 'sv' ? (d.yr && n >= 1100 && n < 2100 ? svYear(n)[0] : svNum(n)[0]) : esNum(n, f[6] === 'f', !!f[2] && f[6] !== 'x');
}
// „Ohne Ton“: aus der Hörvariante wird die Lesevariante mit derselben Uhrzeit oder Zahl
function timeQuiet(d){
  if (!d || d.kind !== 'time' || d.mode !== 'hear') return d;
  d.mode = 'read'; d.label = d.clock ? 'Schreib die Uhrzeit als Zahl' : d.ds ? DATE_LABEL[d.mon ? 'dat' : d.ds === 'sek' ? 'sek' : 'zahl'].read : d.fr != null ? 'Schreib die Zahl in Ziffern' : 'Schreib den Preis als Zahl';
  return d;
}
// Uhrzeit-Eingabe tolerant prüfen: 7:45, 7.45, 7,45, „7 45“, 7h45 und 745 oder 0745 ohne Trennzeichen sind gleich.
// Die Zifferntastatur auf dem Handy hat oft keinen Doppelpunkt, darum zählt jedes übliche Trennzeichen.
function timeMatches(input, h, m){
  const v = String(input).trim();
  const x = v.match(/^(\d{1,2})\s*[:.,h ]\s*(\d{2})$/) || v.match(/^(\d{1,2})(\d{2})$/) || v.match(/^(\d{1,2})$/);
  if (!x) return false;
  const hh = Number(x[1]), mm = x[2] != null ? Number(x[2]) : 0;
  return mm === m && (hh % 12 || 12) === (h % 12 || 12);
}

/* ---------- 4) Genus: en oder ett, el oder la ---------- */
// [Wort, Genus, deutsches Wort mit Artikel, Hinweis]
const GENUS = {
  sv: [
    ['hus', 'ett', 'das Haus'], ['bil', 'en', 'das Auto'], ['barn', 'ett', 'das Kind'], ['bok', 'en', 'das Buch'], ['bord', 'ett', 'der Tisch'], ['stol', 'en', 'der Stuhl'],
    ['äpple', 'ett', 'der Apfel'], ['lampa', 'en', 'die Lampe'], ['fönster', 'ett', 'das Fenster'], ['dörr', 'en', 'die Tür'], ['rum', 'ett', 'das Zimmer'], ['stad', 'en', 'die Stadt'],
    ['land', 'ett', 'das Land'], ['gata', 'en', 'die Straße'], ['tåg', 'ett', 'der Zug'], ['buss', 'en', 'der Bus'], ['flygplan', 'ett', 'das Flugzeug'], ['båt', 'en', 'das Boot'],
    ['flicka', 'en', 'das Mädchen'], ['pojke', 'en', 'der Junge'], ['namn', 'ett', 'der Name'], ['dag', 'en', 'der Tag'], ['år', 'ett', 'das Jahr'], ['vecka', 'en', 'die Woche'],
    ['ord', 'ett', 'das Wort'], ['fråga', 'en', 'die Frage'], ['svar', 'ett', 'die Antwort'], ['brev', 'ett', 'der Brief'], ['tidning', 'en', 'die Zeitung'], ['papper', 'ett', 'das Papier'],
    ['penna', 'en', 'der Stift'], ['glas', 'ett', 'das Glas'], ['kopp', 'en', 'die Tasse'], ['bröd', 'ett', 'das Brot'], ['ost', 'en', 'der Käse'], ['ägg', 'ett', 'das Ei'],
    ['fisk', 'en', 'der Fisch'], ['kök', 'ett', 'die Küche'], ['säng', 'en', 'das Bett'], ['badrum', 'ett', 'das Badezimmer'], ['soffa', 'en', 'das Sofa'], ['problem', 'ett', 'das Problem'],
    ['idé', 'en', 'die Idee'], ['jobb', 'ett', 'der Job'], ['vän', 'en', 'der Freund'], ['djur', 'ett', 'das Tier'], ['hund', 'en', 'der Hund'], ['katt', 'en', 'die Katze'],
    ['hjärta', 'ett', 'das Herz'], ['kyrka', 'en', 'die Kirche'], ['museum', 'ett', 'das Museum'], ['sjö', 'en', 'der See'], ['hav', 'ett', 'das Meer'], ['skog', 'en', 'der Wald'],
    ['berg', 'ett', 'der Berg'], ['blomma', 'en', 'die Blume'], ['träd', 'ett', 'der Baum'], ['väder', 'ett', 'das Wetter'], ['klocka', 'en', 'die Uhr'], ['möte', 'ett', 'das Treffen'],
    ['present', 'en', 'das Geschenk'], ['paket', 'ett', 'das Paket'], ['nyckel', 'en', 'der Schlüssel'], ['kort', 'ett', 'die Karte'], ['biljett', 'en', 'die Fahrkarte'], ['pass', 'ett', 'der Pass'],
    ['väska', 'en', 'die Tasche'], ['paraply', 'ett', 'der Regenschirm'], ['tröja', 'en', 'der Pullover'], ['spegel', 'en', 'der Spiegel'], ['mobil', 'en', 'das Handy'], ['ögonblick', 'ett', 'der Augenblick'],
    ['körkort', 'ett', 'der Führerschein'], ['sjukhus', 'ett', 'das Krankenhaus'], ['restaurang', 'en', 'das Restaurant'], ['hotell', 'ett', 'das Hotel'], ['flygplats', 'en', 'der Flughafen'], ['torg', 'ett', 'der Platz'],
    ['bro', 'en', 'die Brücke'], ['slott', 'ett', 'das Schloss']
  ],
  es: [
    ['problema', 'el', 'das Problem', 'Viele Wörter auf -ma sind männlich: el problema, el tema, el idioma.'], ['día', 'el', 'der Tag', 'Ausnahme: endet auf -a, ist aber männlich.'], ['mapa', 'el', 'die Landkarte', 'Ausnahme: endet auf -a, ist aber männlich.'],
    ['idioma', 'el', 'die Sprache', 'Viele Wörter auf -ma sind männlich.'], ['tema', 'el', 'das Thema', 'Viele Wörter auf -ma sind männlich.'], ['sistema', 'el', 'das System', 'Viele Wörter auf -ma sind männlich.'],
    ['clima', 'el', 'das Klima', 'Viele Wörter auf -ma sind männlich.'], ['sofá', 'el', 'das Sofa'], ['planeta', 'el', 'der Planet', 'Ausnahme: endet auf -a, ist aber männlich.'],
    ['mano', 'la', 'die Hand', 'Ausnahme: endet auf -o, ist aber weiblich.'], ['foto', 'la', 'das Foto', 'Kurz für la fotografía, darum weiblich.'], ['moto', 'la', 'das Motorrad', 'Kurz für la motocicleta, darum weiblich.'],
    ['agua', 'el', 'das Wasser', 'Eigentlich weiblich (el agua fría), aber vor betontem a steht el.'],
    ['leche', 'la', 'die Milch'], ['sal', 'la', 'das Salz'], ['coche', 'el', 'das Auto'], ['noche', 'la', 'die Nacht'], ['clase', 'la', 'der Unterricht'], ['gente', 'la', 'die Leute', 'Im Spanischen Singular: la gente es simpática (die Leute sind nett).'],
    ['puente', 'el', 'die Brücke'], ['sangre', 'la', 'das Blut'], ['color', 'el', 'die Farbe'], ['crisis', 'la', 'die Krise'], ['viaje', 'el', 'die Reise'], ['calle', 'la', 'die Straße'],
    ['carne', 'la', 'das Fleisch'], ['lunes', 'el', 'der Montag'], ['ciudad', 'la', 'die Stadt', 'Wörter auf -dad sind weiblich.'], ['nube', 'la', 'die Wolke'], ['diente', 'el', 'der Zahn'],
    ['pared', 'la', 'die Wand'], ['reloj', 'el', 'die Uhr'], ['llave', 'la', 'der Schlüssel'], ['café', 'el', 'der Kaffee'], ['verdad', 'la', 'die Wahrheit', 'Wörter auf -dad sind weiblich.'], ['flor', 'la', 'die Blume'],
    ['árbol', 'el', 'der Baum'], ['nariz', 'la', 'die Nase'], ['viento', 'el', 'der Wind'], ['luz', 'la', 'das Licht'], ['lápiz', 'el', 'der Bleistift'], ['cama', 'la', 'das Bett'],
    ['hospital', 'el', 'das Krankenhaus'], ['estación', 'la', 'der Bahnhof', 'Wörter auf -ción sind weiblich.'], ['aeropuerto', 'el', 'der Flughafen'], ['playa', 'la', 'der Strand'], ['billete', 'el', 'die Fahrkarte'], ['maleta', 'la', 'der Koffer'],
    ['pasaporte', 'el', 'der Pass'], ['mesa', 'la', 'der Tisch'], ['silla', 'la', 'der Stuhl'], ['sol', 'el', 'die Sonne'], ['luna', 'la', 'der Mond'], ['cuchillo', 'el', 'das Messer'],
    ['cuchara', 'la', 'der Löffel'], ['tenedor', 'el', 'die Gabel'], ['razón', 'la', 'der Grund'], ['corazón', 'el', 'das Herz'], ['lugar', 'el', 'der Ort'], ['vez', 'la', 'das Mal'],
    ['pie', 'el', 'der Fuß'], ['piel', 'la', 'die Haut'], ['papel', 'el', 'das Papier'], ['canción', 'la', 'das Lied', 'Wörter auf -ción sind weiblich.'], ['examen', 'el', 'die Prüfung'], ['imagen', 'la', 'das Bild'],
    ['miedo', 'el', 'die Angst']
  ]
};
// Wo führt das Deutsche in die Irre? Schwedisch: das → ett, der/die → en (Faustregel, die oft trügt). Spanisch: der → el, die → la
function genusHint(lang, item){
  const [w, g, de, extra] = item, dart = de.split(' ')[0];
  if (lang === 'sv') {
    const guess = dart === 'das' ? 'ett' : 'en';
    return guess !== g ? `Deutsch ${de}, aber ${g} ${w}.` : '';
  }
  const guess = dart === 'der' ? 'el' : dart === 'die' ? 'la' : '';
  const contrast = guess && guess !== g ? `Deutsch ${de}, aber ${g} ${w}.` : '';
  return [contrast, extra || ''].filter(Boolean).join(' ');
}
// Genus aus deinen Sätzen (seit 24.142.0). Bis dahin nur die Liste oben (80 und 67 Grundwörter), zufällig gezogen. Jetzt dazu jedes
// Nomen aus der Satzbank mit Beleg fürs Genus: im Schwedischen „(en-Wort)“/„(ett-Wort)“ im Wörterbuch oder die Nomenlisten
// (svGenus), im Spanischen der Artikel davor in den Sätzen (el, la, un, una), überall derselbe. Gefragt werden nur Nomen aus Sätzen,
// die du schon geübt hast, und nur, wo sie dort als Nomen stehen (bestimmte oder Mehrzahlform, Begleiter davor); so kommt nach der
// Antwort ein eigener Satz mit dem Wort. Nicht im Spanischen: Wörter mit beiden Artikeln je nach Bedeutung oder Person
// (la gerente, el/la policía, el orden/la orden) und weibliche Wörter mit el vor betontem a (el área); die stehen, wo nötig, oben.
const GENUS_ES_SKIP = new Set(['orden', 'capital', 'cometa', 'corte', 'cura', 'frente', 'papa', 'parte', 'pendiente', 'radio', 'final', 'coma', 'guía', 'policía', 'margen', 'mar', 'arte', 'azúcar', 'calor', 'internet', 'maratón', 'sartén', 'ave', 'hambre', 'modelo', 'tema', 'génesis', 'mañana', 'vocal', 'clave', 'editorial', 'génera', 'pez', 'canal', 'cólera', 'doble', 'cámara', 'líder', 'joven', 'estudiante', 'cantante', 'paciente', 'cliente', 'presidente', 'representante', 'turista', 'periodista', 'artista', 'colega', 'testigo', 'bebé', 'pianista', 'dentista', 'deportista', 'especialista', 'economista', 'socialista', 'atleta', 'policía', 'agente', 'adolescente', 'habitante', 'pariente', 'familiar', 'militar', 'compañero']);
// Begleiter, nach denen ein Nomen steht, mit dem Genus, das sie verlangen (null: beide). Nicht den und det: Sie sind oft Pronomen
// („det man säger“). Passt das Genus nicht, ist das Wort dort kein Nomen („en kort promenad“, nicht ett kort)
const SV_DET = { en:'en', ett:'ett', min:'en', mitt:'ett', din:'en', ditt:'ett', sin:'en', sitt:'ett', vår:'en', vårt:'ett', er:'en', ert:'ett', någon:'en', något:'ett', ingen:'en', inget:'ett', denna:'en', detta:'ett', vilken:'en', vilket:'ett', hans:null, hennes:null, deras:null, dess:null, varje:null };
const genusMemo = {};
// Deutsch zum Nomen ohne Vermerke: im Schwedischen die Bedeutung mit „(en-Wort)“/„(ett-Wort)“, sonst die erste mit großem Anfang
// (fråga: „fragen; Frage (en-Wort)“), im Spanischen nur die erste, und nur, wenn sie ein deutsches Nomen ist (nicht „nuevo“:
// „neu; Año Nuevo = Neujahr“)
function genusDe(de, lang){
  const segs = String(de || '').split(';').map(x => x.trim());
  const seg = lang === 'es' ? (/^\p{Lu}/u.test(segs[0]) ? segs[0] : '') : segs.find(x => /\((?:en|ett)-Wort\)/.test(x) && /^\p{Lu}/u.test(x)) || segs.find(x => /^\p{Lu}/u.test(x));
  return seg ? seg.replace(/\s*\((?:en|ett)-Wort\)/g, '').replace(/\s*\([^)]*\)/g, '').split(' = ')[0].trim() : '';
}
// Gemerkt je Sprache, bis sich die Satzbank ändert oder das Wörterbuch neu gebaut wird (buildGloss legt ein neues Objekt an). Bis
// 24.169.0 zählte der Schlüssel die Einträge des Wörterbuchs; das waren nach dem Nachschlagen 32 000 Schlüssel, 5 ms je Aufgabe.
function genusPool(lang){
  const key = BANK[lang].length, m = genusMemo[lang];
  if (m && m.key === key && m.gloss === GLOSS[lang]) return m.list;
  const map = new Map(), cur = new Map(GENUS[lang].map(x => [x[0], x]));
  const add = (w, g, de, id, tok, rev) => {
    const e = map.get(w) || { w, g, de, items:[] };
    if (e.g !== g) { e.bad = true; map.set(w, e); return; }
    if (!e.items.some(x => x.id === id)) e.items.push(rev ? { id, tok, rev:1 } : { id, tok });
    map.set(w, e);
  };
  BANK[lang].forEach(it => {
    if (it.tat || it.own) return;
    const T = String(it.target).split(/[^\p{L}-]+/u).filter(Boolean);
    T.forEach((tok, i) => {
      const t = tok.toLowerCase(), prev = i ? T[i - 1].toLowerCase() : '';
      if (tok.length > 1 && tok === tok.toUpperCase()) return; // Abkürzungen (IVA)
      if (lang === 'sv') {
        const e = lookupWord('sv', t); if (!e || e.multi) return;
        const base = e.l || t, g = cur.has(base) ? cur.get(base)[1] : svGenus(base); if (!g) return;
        // Als Nomen: bestimmte oder Mehrzahlform (das Wörterbuch nennt dort ein deutsches Nomen) oder ein Begleiter davor
        const det = prev in SV_DET, asNoun = (e.l && e.l !== t && /^(?:der |die |das |den )?\p{Lu}/u.test(String(e.de))) || (det && t === base && (!SV_DET[prev] || SV_DET[prev] === g));
        if (det && SV_DET[prev] && SV_DET[prev] !== g) return;
        const de = cur.has(base) ? cur.get(base)[2] : genusDe((lookupWord('sv', base) || {}).de, 'sv');
        // Der Satz zeigt das Genus, wenn ein Begleiter es verlangt (ett avtal, mitt hus) oder die bestimmte Einzahl (bilen, huset)
        const rev = !!SV_DET[prev] || (t !== base && (g === 'en' ? /n$/ : /t$/).test(t) && !/na$/.test(t));
        if (asNoun && de) add(base, g, de, it.id, tok, rev);
      } else {
        const A = { el:'el', la:'la', un:'el', una:'la' }[prev]; if (!A) return;
        const e = lookupWord('es', t); if (!e || e.multi || (e.l && e.l !== t)) return;
        // Grundwörter: Beispielsatz, wo der Artikel zu ihnen passt (el agua, el problema)
        if (cur.has(t)) { if (A === cur.get(t)[1]) add(t, A, cur.get(t)[2], it.id, tok, true); return; }
        if (GENUS_ES_SKIP.has(t) || /\b(?:el|la) /.test(String(e.de)) || /(\p{Lu}\p{Ll}+), \1in\b/u.test(String(e.de))) return;
        // el vor betontem a: el área ist weiblich. Mit la steht das Genus fest; mit el nur, wenn das Wort nicht auf -a endet
        if (/^h?[aá]/.test(t) && A === 'el' && /a$/.test(t)) return;
        const de = genusDe(e.de, 'es');
        if (de) add(t, A, de, it.id, tok, true);
      }
    });
  });
  // Die Grundwörter bleiben, auch ohne Satz; aus den Sätzen kommt bei ihnen nur der Beispielsatz
  GENUS[lang].forEach(x => { const e = map.get(x[0]); if (e && !e.bad) Object.assign(e, { g:x[1], de:x[2], cur:x }); else map.set(x[0], { w:x[0], g:x[1], de:x[2], cur:x, items:e && !e.bad ? e.items : [] }); });
  const list = [...map.values()].filter(e => !e.bad);
  genusMemo[lang] = { key, gloss:GLOSS[lang], list };
  return list;
}
// Faustregel nach der Endung, nur wo sie für das Wort stimmt (oder als Ausnahme lehrreich ist)
function genusRule(lang, w, g){
  if (lang === 'sv') {
    if (/(het|ing|ion)$/.test(w) && w.length > 5) return g === 'en' ? `Auf -${w.match(/(het|ing|ion)$/)[1]} fast immer en.` : '';
    if (/(eri|um)$/.test(w) && w.length > 4) return g === 'ett' ? `Auf -${w.match(/(eri|um)$/)[1]} fast immer ett.` : '';
    return '';
  }
  if (/(ción|sión|dad|tad|tud)$/.test(w)) return g === 'la' ? `Wörter auf -${w.match(/(ción|sión|dad|tad|tud)$/)[1]} sind weiblich.` : '';
  if (/aje$/.test(w)) return g === 'el' ? 'Wörter auf -aje sind männlich.' : '';
  if (/ma$/.test(w) && g === 'el') return 'Viele Wörter auf -ma sind männlich.';
  if (/a$/.test(w) && g === 'el') return 'Ausnahme: endet auf -a, ist aber männlich.';
  if (/o$/.test(w) && g === 'la') return 'Ausnahme: endet auf -o, ist aber weiblich.';
  return '';
}
// Abstand je Wort nach richtigen Antworten in Folge (c): falsch sofort wieder, dann 1, 3, 7, 21, 60 Tage
const GENUS_GAP = [0, 1, 3, 7, 21, 60];
function genusDue(s, t){
  if (!s) return true;
  if (s.last === 0) return true;
  const c = s.c != null ? s.c : (s.last === 1 ? 1 : 0);
  return !s.d || dayDiff(t, s.d) >= GENUS_GAP[Math.min(GENUS_GAP.length - 1, c)];
}
// Genus überall (seit 24.165.0): Das Genus steckt nicht nur im Artikel. Je Frage ein Träger: Artikel (en/ett, el/la), Possessiv
// (min/mitt), ingen/inget, Ausruf mit Adjektiv (Vilken fin/Vilket fint), Demonstrativ (este/esta), otro/otra, mucho/mucha bei
// Stoffnamen. Bis dahin nur der Artikel am nackten Wort: 43 von 43 richtig im Schwedischen, 65 von 70 im Spanischen (Backup vom
// 18.12.). Den Artikel kann man auswendig wissen; ob das Genus sitzt, zeigt sich an den anderen Formen. Gespeichert wird wie bisher
// je Wort (DB.genus), der Träger wechselt. only: nur Grundwörter (konkrete Dinge, der Satz passt), skip: Wörter, zu denen er nicht passt.
// el agua: el nur direkt vor dem Nomen, sonst weiblich (esta agua, otra agua, mucha agua).
// Seit 26.12.1 (Rückmeldung vom 20.12.: „egal, was kommt, links el, rechts la“): Welches Wort passt (pick) mit zwei Nomen
// verschiedenen Genus statt zwei Formen, dazu weniger otro (vorher „Es otro pie.“, ein Viertel der Fragen, oft schief).
const GENUS_CARRY = {
  sv:[{ k:'art', w:25, opts:['en', 'ett'] }, { k:'poss', w:20, opts:['min', 'mitt'], frame:'___ {w}' },
    { k:'ingen', w:15, opts:['ingen', 'inget'], frame:'Det finns ___ {w} här.', only:1, skip:['dag', 'år', 'vecka', 'ögonblick', 'väder', 'hjärta', 'land'] },
    { k:'vilken', w:15, opts:['Vilken fin', 'Vilket fint'], frame:'___ {w}!', only:1, skip:['problem'] }, { k:'pick', w:25 }],
  es:[{ k:'art', w:25, opts:['el', 'la'] }, { k:'dem', w:20, opts:['este', 'esta'], frame:'___ {w}' }, { k:'otro', w:10, opts:['otro', 'otra'], frame:'___ {w}' },
    { k:'mucho', w:15, opts:['mucho', 'mucha'], mass:1 }, { k:'pick', w:30 }]
};
// Welches Wort passt (pick): Der Begleiter steht fest (otra ___, mitt ___), zur Wahl stehen zwei Nomen mit verschiedenem Genus,
// in alphabetischer Folge, also ohne feste Seite für männlich und weiblich. Am liebsten Paare mit derselben Endung (el pie, la piel;
// ett paket, en biljett), sonst eins mit demselben letzten Buchstaben: Dann hilft die Endung nicht, man muss beide Wörter kennen.
const GENUS_PAIRS = {
  sv:[['hjärta', 'kyrka'], ['möte', 'pojke'], ['glas', 'buss'], ['bröd', 'stad'], ['paket', 'biljett'], ['ägg', 'skog'], ['fönster', 'spegel'], ['papper', 'nyckel'], ['land', 'sjö'],
    ['äpple', 'lampa'], ['hav', 'båt'], ['torg', 'säng'], ['kort', 'present'], ['problem', 'idé']],
  es:[['pie', 'piel'], ['mano', 'día'], ['mapa', 'foto'], ['problema', 'crisis'], ['tema', 'moto'], ['sofá', 'cama'], ['color', 'flor'], ['lápiz', 'nariz'], ['examen', 'imagen'],
    ['corazón', 'razón'], ['puente', 'noche'], ['diente', 'nube'], ['coche', 'calle'], ['billete', 'llave'], ['pasaporte', 'clase'], ['árbol', 'piel'], ['papel', 'pared']]
};
const GENUS_PICK = { sv:[['en', 'ett'], ['min', 'mitt']], es:[['el', 'la'], ['este', 'esta'], ['otro', 'otra']] };
// Deutsch ohne Artikel: In der Aufgabe verriete „der“, „die“, „das“ das Genus oft schon (der Fuß → el pie)
const genusBare = de => String(de || '').replace(/^(der|die|das) /, '');
function genusPartner(lang, e, pool){
  const other = pool.filter(x => x.g !== e.g && x.w !== e.w && !GENUS_FEM_EL.has(x.w)), byW = new Map(other.map(x => [x.w, x]));
  const pair = GENUS_PAIRS[lang].filter(p => p.includes(e.w)).map(p => byW.get(p[0] === e.w ? p[1] : p[0])).filter(Boolean);
  if (pair.length) return pick(pair);
  const same = other.filter(x => x.w.slice(-1) === e.w.slice(-1));
  return same.length ? pick(same) : other.length ? pick(other) : null;
}
const GENUS_MASS = { agua:'Bebe ___ agua.', leche:'Bebe ___ leche.', café:'Bebe ___ café.', carne:'Come ___ carne.', gente:'Hay ___ gente.', luz:'Hay ___ luz.',
  viento:'Hace ___ viento.', miedo:'Tengo ___ miedo.', papel:'Gastamos ___ papel.', sal:'Le pone ___ sal.' };
const GENUS_FEM_EL = new Set(['agua']);
// Zusammengesetzte Nomen im Schwedischen: Das letzte Glied bestimmt das Genus (ett hus → ett sjukhus). Nur wenn das letzte Glied
// selbst im Vorrat steht, dasselbe Genus hat und der Anfang ein Wort ist (sjuk, bad, kör, flyg; nicht „fruk“ in frukost)
// Nicht: Vorsilben und Wörter, die nur so aussehen (för-svar, per-son), und die Nachsilbe -dom (barndom)
const GENUS_NOT_HEAD = new Set(['för', 'per', 'be', 'an']), GENUS_NOT_LAST = new Set(['dom']);
function genusCompound(w, g){
  const pool = genusPool('sv');
  for (let i = 3; i <= w.length - 3; i++) {
    const head = w.slice(0, i), last = w.slice(i), e = pool.find(x => x.w === last);
    if (!e || e.g !== g || GENUS_NOT_HEAD.has(head) || GENUS_NOT_LAST.has(last)) continue;
    if (lookupWord('sv', head) || (/s$/.test(head) && head.length > 3 && lookupWord('sv', head.slice(0, -1)))) return `Zusammengesetzt: Das letzte Glied bestimmt das Genus, ${g} ${last} → ${g} ${w}.`;
  }
  return '';
}
function genusCarrier(lang, e, k){
  const list = GENUS_CARRY[lang].filter(c => (!k || c.k === k) && (!c.only || e.cur) && !(c.skip || []).includes(e.w) && (!c.mass || GENUS_MASS[e.w]) && !(c.k === 'pick' && GENUS_FEM_EL.has(e.w)));
  return list.length ? transPick(list.map(c => [() => c, c.w])) : GENUS_CARRY[lang][0];
}
function genGenus(lang, carry){
  const st = (DB.genus && DB.genus[lang]) || {}, t = today();
  const mine = e => e.items.some(x => stOf(x.id));
  const pool = genusPool(lang).filter(e => e.cur || mine(e));
  // Gewichte: zuletzt falsch 3, neu aus deinen Sätzen 2, wieder fällig 2, neues Grundwort 1; ist nichts fällig, alle
  const wt = e => { const s = st[e.w]; if (s && s.last === 0) return 3; if (!s) return e.cur && !mine(e) ? 1 : 2; return genusDue(s, t) ? 2 : 0; };
  let W = pool.map(e => [e, wt(e)]).filter(x => x[1] > 0);
  if (!W.length) W = pool.map(e => [e, 1]);
  let r = Math.random() * W.reduce((a, x) => a + x[1], 0), e = W[0][0];
  for (const [x, w] of W) { r -= w; if (r <= 0) { e = x; break; } }
  const opts = lang === 'sv' ? ['en', 'ett'] : ['el', 'la'];
  // Ein eigener Satz mit dem Wort: zuerst einer, der das Genus zeigt (huset, ett avtal; nicht söndagar), dann der jüngst geübte
  const ex = e.items.filter(x => stOf(x.id)).sort((a, b) => (b.rev || 0) - (a.rev || 0) || String(stOf(b.id).last || '').localeCompare(String(stOf(a.id).last || '')))[0];
  const it = ex && itemById(ex.id);
  const base = e.cur ? genusHint(lang, e.cur) : genusRule(lang, e.w, e.g), comp = lang === 'sv' ? genusCompound(e.w, e.g) : '';
  const c = genusCarrier(lang, e, carry), exm = it ? { target:it.target, tok:ex.tok, de:it.de } : null;
  const mate = c.k === 'pick' ? genusPartner(lang, e, pool) : null;
  if (mate) {
    const [m, f] = pick(GENUS_PICK[lang]), carrier = e.g === opts[0] ? m : f, two = [e, mate].sort((a, b) => a.w.localeCompare(b.w, lang));
    const kind = lang === 'sv' ? `${e.g}-Wort` : e.g === 'el' ? 'männlichen Nomen' : 'weiblichen Nomen';
    const note = `${carrier} passt nur zu einem ${kind}: ${e.g} ${e.w}, aber ${mate.g} ${mate.w}.`;
    return { kind:'genus', word:e.w, g:e.g, carry:'pick', mate:mate.w, frame:`${carrier} ___`, answer:e.w, options:two.map(x => x.w), deLine:e.de,
      optDe:two.map(x => genusBare(x.de)).join(' · '), answers:[e.w], full:`${carrier} ${e.w}`, note:[note, base, comp].filter(Boolean).join(' '),
      label:'Welches Wort passt?', trap:'genus', ex:exm };
  }
  if (c.k === 'art') return { kind:'genus', word:e.w, g:e.g, answer:e.g, options:opts, deLine:e.de, answers:[e.g], full:`${e.g} ${e.w}`, note:[base, comp].filter(Boolean).join(' '),
    label:lang === 'sv' ? 'en oder ett?' : 'el oder la?', trap:'genus', ex:exm };
  const fem = GENUS_FEM_EL.has(e.w), first = fem ? false : e.g === opts[0], ans = c.opts[first ? 0 : 1];
  const frame = (c.mass ? GENUS_MASS[e.w] : c.frame).replace('{w}', e.w), whole = endsSentence(frame), full = (whole ? capFirst : x => x)(frame.replace('___', ans));
  const a = ans.toLowerCase(), what = lang === 'sv' ? `${e.w} ist ein ${e.g}-Wort: ${a}.` : fem ? `${e.w} ist weiblich: ${a} ${e.w}. Nur direkt davor steht el (el ${e.w}), weil das betonte a am Anfang steht.`
    : `${e.w} ist ${first ? 'männlich' : 'weiblich'} (${e.g} ${e.w}): ${a}.`;
  return { kind:'genus', word:e.w, g:e.g, carry:c.k, frame:whole ? capFirst(frame) : frame, answer:ans, options:c.opts, deLine:e.de, answers:[ans], full, note:[what, fem ? '' : base, comp].filter(Boolean).join(' '),
    label:`${c.opts[0]} oder ${c.opts[1]}?`, trap:'genus', ex:exm };
}

/* ---------- 4) Zeitstrahl (seit 24.166.0) ----------
   Ein gezeichneter Strahl statt eines deutschen Satzes: wann etwas war, wie lange, ob es noch andauert oder sich wiederholt.
   Das Bild trägt die Bedeutung, der Satz hat eine Lücke. Im Bild steht nur Zielsprache (nu, idag, 2 år, Verben), kein Deutsch.
   Schwedisch (Thema tid, eine Familie tempus): för … sedan (Punkt davor), om (Punkt danach), i + Zeitraum (Strecke bis jetzt
   oder vorbei), i måndags, på måndag, på måndagar (Wochenleiste), i somras, i sommar, på somrarna (Jahreszeiten), dazu bodde
   gegen har bott an derselben Strecke. Spanisch (pasado, perfecto): Punkt (Indefinido), wiederholt (Imperfecto), Hintergrund
   mit Ereignis darin (Imperfecto und Indefinido im selben Satz), abgeschlossene Dauer (Indefinido), ein Punkt im Kasten „hoy“
   (Perfecto wie in Spanien, das Indefinido ist Andere Norm). Nicht dabei, weil beides richtig sein kann: på für eine Dauer bis
   zum Ziel (på två timmar oder i två timmar, je nach Sicht) und verneint (inte på/i tre år).
   tl: Bild (t: point, span, days, seasons, habit, bg, closed, today; nach dem Prüfen ans unter dem Gefragten, f und f2 statt der
   Infinitive), alt: Beschreibung für Bildschirmleser. STRAHL_SHEET: dieselben Bilder als Übersicht im Themenblatt (seit 24.167.0). */
const SV_NUMW = { 2:'två', 3:'tre', 4:'fyra', 5:'fem', 6:'sex', 10:'tio', 20:'tjugo' };
const SV_UNIT = { år:['år', 'år', 'ett'], månad:['månad', 'månader', 'en'], vecka:['vecka', 'veckor', 'en'], dag:['dag', 'dagar', 'en'], timme:['timme', 'timmar', 'en'], minut:['minut', 'minuter', 'en'] };
// Menge in Worten und als Ziffer (beides gilt), dazu die Beschriftung im Bild
function svAmount(n, u){
  const [sg, pl, g] = SV_UNIT[u], unit = n === 1 ? sg : pl;
  return { words:`${n === 1 ? (g === 'ett' ? 'ett' : 'en') : SV_NUMW[n]} ${unit}`, digits:`${n} ${unit}`, label:`${n} ${unit}` };
}
// Sätze mit {T} und passenden Mengen [Zahl, Einheit]
const SV_TL = {
  past:[['Jag flyttade hit {T}.', [[2, 'år'], [3, 'månad'], [10, 'år']]], ['Vi träffades {T}.', [[5, 'år'], [2, 'vecka'], [1, 'år']]], ['Hon slutade röka {T}.', [[2, 'år'], [6, 'månad']]],
    ['Tåget gick {T}.', [[5, 'minut'], [10, 'minut']]], ['Han ringde {T}.', [[1, 'timme'], [20, 'minut']]]],
  fut:[['Vi flyttar {T}.', [[2, 'månad'], [1, 'år'], [3, 'vecka']]], ['Tåget går {T}.', [[5, 'minut'], [10, 'minut']]], ['Filmen börjar {T}.', [[20, 'minut'], [1, 'timme']]],
    ['Jag är tillbaka {T}.', [[10, 'minut'], [2, 'dag']]], ['Hon fyller år {T}.', [[2, 'vecka'], [3, 'dag']]]],
  now:[['Jag har bott här {T}.', [[2, 'år'], [6, 'månad'], [10, 'år']]], ['Vi har väntat {T}.', [[20, 'minut'], [1, 'timme']]], ['Hon har jobbat där {T}.', [[3, 'år'], [5, 'månad']]],
    ['Jag har läst svenska {T}.', [[1, 'år'], [4, 'månad']]]],
  done:[['Vi bodde i Lund {T}.', [[3, 'år'], [6, 'månad']]], ['Han jobbade i Norge {T}.', [[2, 'år'], [5, 'månad']]], ['Det regnade {T}.', [[3, 'dag'], [4, 'timme']]],
    ['Hon sov {T}.', [[10, 'timme']]]]
};
const SV_TL_NOTE = {
  past:'Ein Zeitpunkt vor jetzt, von jetzt aus gezählt: för … sedan (vor). Nicht „i“: i två år hieße zwei Jahre lang.',
  fut:'Ein Zeitpunkt nach jetzt, von jetzt aus gezählt: om (in). Nicht „i“: i två månader hieße zwei Monate lang.',
  now:'Eine Dauer bis jetzt: i + Zeitraum, mit Perfekt (har bott i två år). Deutsch „seit zwei Jahren“, aber nicht „sedan två år“.',
  done:'Eine Dauer, die vorbei ist: i + Zeitraum (i tre år = drei Jahre lang). Ein Zeitpunkt wäre för … sedan.'
};
const SV_DAYS = ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag', 'söndag'], SV_DAY_SHORT = ['må', 'ti', 'on', 'to', 'fr', 'lö', 'sö'];
const DE_DAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
// Wochenleiste: diese und nächste Woche, heute ist Donnerstag. Vorbei: Montag bis Mittwoch dieser Woche; kommend: Montag bis
// Mittwoch der nächsten (der Donnerstag wäre heute, Freitag bis Sonntag dieser Woche hießen auch på fredag); jede Woche: beide
const SV_TL_DAY = { past:['Jag var hos tandläkaren {T}.', 'Vi åt middag hos Lisa {T}.', 'Det snöade {T}.'], fut:['Jag ska till tandläkaren {T}.', 'Vi äter middag hos Lisa {T}.', 'Hon kommer hem {T}.'],
  habit:['Jag tränar {T}.', 'Vi äter middag hos Lisa {T}.', 'Hon jobbar hemifrån {T}.'] };
// Jahreszeiten: Sommer bis Winter des letzten Jahres, jetzt, Frühling bis Winter dieses Jahres (sieben Felder, seit 24.167.0; der
// erste Frühling wurde nie gefragt und machte die Felder zu schmal für „sommar“). Der letzte, der kommende, jeder (Frühling nicht:
// jetzt beginnt er)
const SV_SEASONS = ['vår', 'sommar', 'höst', 'vinter'], SV_YEAR = ['sommar', 'höst', 'vinter', 'vår', 'sommar', 'höst', 'vinter'];
const SV_SEASON = { sommar:['i somras', 'i sommar', ['på somrarna', 'på sommaren']], höst:['i höstas', 'i höst', ['på höstarna', 'på hösten']], vinter:['i vintras', 'i vinter', ['på vintrarna', 'på vintern']] };
const SV_TL_SEASON = { past:['Vi var i Italien {T}.'], fut:['Vi åker till Italien {T}.'], habit:['Vi bor i stugan {T}.'],
  sommar:{ past:['Vi badade i sjön varje dag {T}.'], fut:['Vi ska bada mycket {T}.'], habit:['Vi badar i sjön {T}.'] },
  vinter:{ past:['Vi åkte skidor {T}.'], fut:['Vi ska åka skidor {T}.'], habit:['Vi åker skidor {T}.'] } };
// bodde oder har bott an derselben Strecke; der vorbei-Satz endet mit einem Ereignis danach
const SV_TL_TENSE = [['Vi {V} i Lund i tre år', 'bo', 'bodde', 'bott', 'sedan flyttade vi', 3, 'år'], ['Hon {V} på banken i fem år', 'jobba', 'jobbade', 'jobbat', 'sedan bytte hon jobb', 5, 'år'],
  ['Jag {V} henne i tio år', 'känna', 'kände', 'känt', 'sedan tappade vi kontakten', 10, 'år'], ['De {V} gifta i tjugo år', 'vara', 'var', 'varit', 'sedan skilde de sig', 20, 'år']];
const tlData = (prompt, answers, note, trap, tl, alt, extra) => Object.assign({ prompt, answers:[...new Set(answers)], label:'Ergänze nach dem Zeitstrahl', note, gap:true,
  full:capFirst(prompt.replace('___', answers[0])), trap, tl, alt }, extra || {});
function strahlSv(){
  const kind = transPick([['past', 18], ['fut', 16], ['now', 14], ['done', 10], ['day', 16], ['season', 12], ['tense', 14]].map(([k, w]) => [() => k, w]));
  if (kind === 'day') {
    const sub = pick(['past', 'fut', 'habit']), d = Math.floor(Math.random() * (sub === 'habit' ? 7 : 3)), day = SV_DAYS[d], de = DE_DAYS[d];
    const ans = sub === 'past' ? [`i ${day}s`] : sub === 'fut' ? [`på ${day}`] : [`på ${day}ar`, `på ${day}arna`];
    const note = { past:`Letzter ${de}: i ${day}s, mit -s wie igår.`, fut:`Kommender ${de}: på ${day}.`, habit:`Jeden ${de}: på ${day}ar (Plural).` }[sub]
      + ' ' + { past:`Der kommende hieße på ${day}, jeder på ${day}ar.`, fut:`Der letzte hieße i ${day}s, jeder på ${day}ar.`, habit:`Nur der kommende hieße på ${day}, der letzte i ${day}s.` }[sub];
    const on = sub === 'past' ? [d] : sub === 'fut' ? [7 + d] : [d, 7 + d];
    return tlData(pick(SV_TL_DAY[sub]).replace('{T}', '___'), ans, note, 'tid', { t:'days', cells:SV_DAY_SHORT.concat(SV_DAY_SHORT), today:3, on, now:'idag', ans:ans[0] },
      { past:`Wochenleiste: ${de} dieser Woche, vor heute`, fut:`Wochenleiste: ${de} der nächsten Woche`, habit:`Wochenleiste: jeder ${de}` }[sub]);
  }
  if (kind === 'season') {
    const sub = pick(['past', 'fut', 'habit']), se = pick(Object.keys(SV_SEASON)), [p, f, h] = SV_SEASON[se], i = SV_SEASONS.indexOf(se);
    const frames = SV_TL_SEASON[sub].concat((SV_TL_SEASON[se] || {})[sub] || []);
    const ans = sub === 'past' ? [p] : sub === 'fut' ? [f] : h;
    const note = `Der letzte ${{ sommar:'Sommer', höst:'Herbst', vinter:'Winter' }[se]}: ${p} (eigene Form auf -as). Der kommende: ${f}. Jeder: ${h.join(' oder ')}.`;
    const on = sub === 'past' ? [i - 1] : sub === 'fut' ? [3 + i] : [i - 1, 3 + i];
    return tlData(pick(frames).replace('{T}', '___'), ans, note, 'tid', { t:'seasons', cells:SV_YEAR, nowAt:3, on, now:'nu', ans:ans[0] },
      { past:'Jahreszeiten: die letzte', fut:'Jahreszeiten: die kommende', habit:'Jahreszeiten: jedes Jahr dieselbe' }[sub]);
  }
  if (kind === 'tense') {
    const [frame, inf, pret, sup, after, n, u] = pick(SV_TL_TENSE), open = Math.random() < 0.5, a = svAmount(n, u);
    const prompt = open ? `${frame.replace('{V}', '___')}.` : `${frame.replace('{V}', '___')}, ${after}.`;
    return tlData(prompt, open ? [`har ${sup}`] : [pret], open ? `Der Zeitraum reicht bis jetzt: Perfekt, har ${sup} (deutsch mit „seit“ und Präsens).` : `Der Zeitraum ist vorbei: Präteritum, ${pret}. „har ${sup}“ hieße, dass es noch andauert.`,
      'tempus', { t:'span', to:open ? 'now' : 'past', label:a.label, now:'nu', ans:open ? `har ${sup}` : pret }, open ? `Eine Strecke von ${a.label} bis jetzt` : `Eine Strecke von ${a.label}, vorbei`, { hint:`(${inf})` });
  }
  const [frame, amounts] = pick(SV_TL[kind]), [n, u] = pick(amounts), a = svAmount(n, u), w = [a.words, a.digits];
  const ans = kind === 'past' ? w.flatMap(x => [`för ${x} sedan`, `för ${x} sen`]) : kind === 'fut' ? w.map(x => `om ${x}`) : w.map(x => `i ${x}`);
  const tl = Object.assign(kind === 'past' || kind === 'fut' ? { t:'point', side:kind === 'past' ? -1 : 1, label:a.label, now:'nu' } : { t:'span', to:kind === 'now' ? 'now' : 'past', label:a.label, now:'nu' }, { ans:ans[0] });
  const alt = { past:`Ein Zeitpunkt, ${a.label} vor jetzt`, fut:`Ein Zeitpunkt, ${a.label} nach jetzt`, now:`Eine Strecke von ${a.label} bis jetzt`, done:`Eine Strecke von ${a.label}, vorbei` }[kind];
  return tlData(frame.replace('{T}', '___'), ans, SV_TL_NOTE[kind], 'tid', tl, alt);
}
// Spanisch. Subjekt immer genannt (sonst wüsste man die Person nicht); Formen von conjugate
const ES_TL_WHO = [['Ana', 2], ['Yo', 0], ['Nosotros', 3], ['Mis padres', 4]];
// Einmal (Punkt) und im Kasten „hoy“: dieselben Handlungen
const ES_TL_ONCE = [['llamar', 'a su madre', 'a mi madre', 'a nuestra madre'], ['perder', 'las llaves'], ['ver', 'a Luis en el mercado'], ['romper', 'un vaso'], ['escribir', 'una carta larga'], ['comprar', 'un coche nuevo']];
const ES_TL_HABIT = [['nadar', 'en el río'], ['visitar', 'a los abuelos'], ['jugar', 'en la calle'], ['leer', 'el periódico'], ['ir', 'al cine'], ['tomar', 'el autobús']];
// Hintergrund mit Ereignis: [Verb, Rest, Ereignis-Verb, Ereignis-Rest, Person des Ereignisses]
const ES_TL_BG = [['leer', '', 'sonar', 'el teléfono', 2], ['cocinar', '', 'llegar', 'los invitados', 4], ['dormir', '', 'empezar', 'la tormenta', 2], ['trabajar', 'en el jardín', 'llamar', 'Luis', 2],
  ['pasear', 'por el parque', 'empezar', 'a llover', 2], ['ver', 'la tele', 'llegar', 'Pedro', 2]];
const ES_TL_SPAN = [['vivir', 'en Madrid', 3, 'tres'], ['trabajar', 'en un banco', 5, 'cinco'], ['estudiar', 'en Salamanca', 4, 'cuatro'], ['vivir', 'en Lima', 2, 'dos']];
const esRest = (x, p) => (x[2] && p === 0 ? x[2] : x[3] && p === 3 ? x[3] : x[1]);
const esSubj = (who, form, rest) => `${who} ${form}${rest ? ' ' + rest : ''}`;
function strahlEs(){
  const kind = transPick([['once', 16], ['habit', 16], ['bg', 26], ['span', 14], ['today', 14]].map(([k, w]) => [() => k, w]));
  const [who, p] = pick(ES_TL_WHO), cap = x => capFirst(x);
  if (kind === 'once' || kind === 'today') {
    const x = pick(ES_TL_ONCE), [inf] = x, rest = esRest(x, p), ind = conjugate(inf, 'indef', p);
    if (kind === 'once') {
      return tlData(cap(esSubj(who, '___', rest)) + '.', [ind], `Ein Ereignis, einmal und abgeschlossen: Indefinido, ${ind}. Wiederholt oder als Hintergrund stünde das Imperfecto (${conjugate(inf, 'imp', p)}).`,
        'pasado', { t:'point', side:-1, verb:inf, now:'ahora', f:ind }, 'Ein einzelnes Ereignis vor jetzt', { hint:`(${inf})` });
    }
    const pf = `${HABER[p]} ${participle(inf)}`;
    return tlData(cap(esSubj(who, '___', rest)) + '.', [pf], `Geschehen heute, der Tag läuft noch: in Spanien Perfecto, ${pf}. In Lateinamerika meist Indefinido (${ind}).`,
      'perfecto', { t:'today', verb:inf, now:'ahora', box:'hoy', f:pf }, 'Ein Ereignis heute, vor jetzt', { hint:`(${inf})`, norm:'es', other:[ind], nf:{ want:pf, mine:ind } });
  }
  if (kind === 'habit') {
    const [inf, rest] = pick(ES_TL_HABIT), imp = conjugate(inf, 'imp', p);
    return tlData(cap(esSubj(who, '___', rest)) + '.', [imp], `Immer wieder, eine Gewohnheit in der Vergangenheit: Imperfecto, ${imp}. Einmal hieße ${conjugate(inf, 'indef', p)}.`,
      'pasado', { t:'habit', verb:inf, now:'ahora', f:imp }, 'Immer wieder vor jetzt, eine Gewohnheit', { hint:`(${inf})` });
  }
  if (kind === 'span') {
    const [inf, rest, n, nw] = pick(ES_TL_SPAN), ind = conjugate(inf, 'indef', p);
    return tlData(cap(esSubj(who, '___', `${nw} años ${rest}`)) + '.', [ind], `Eine abgeschlossene Dauer: Indefinido, auch wenn sie lange dauerte (${ind} ${nw} años). Das Imperfecto (${conjugate(inf, 'imp', p)}) beschriebe nur den Hintergrund.`,
      'pasado', { t:'closed', label:`${n} años`, now:'ahora', ans:ind }, `Eine abgeschlossene Strecke von ${n} años, vor jetzt`, { hint:`(${inf})` });
  }
  const [bg, bgRest, pt, ptRest, pp] = pick(ES_TL_BG), imp = conjugate(bg, 'imp', p), prog = `${conjugate('estar', 'imp', p)} ${esConj(bg).ger}`, ind = conjugate(pt, 'indef', pp);
  const tl = { t:'bg', verb:bg, verb2:pt, now:'ahora', f:imp, f2:ind }, alt = `Eine Strecke vor jetzt (${bg}), darin ein Ereignis (${pt})`;
  if (Math.random() < 0.6) {
    return tlData(cap(esSubj(who, '___', bgRest)) + ` cuando ${ind} ${ptRest}.`, [imp, prog], `Was gerade lief, als etwas geschah: Imperfecto, ${imp} (oder ${prog}). Das Ereignis selbst steht im Indefinido: ${ind}.`,
      'pasado', tl, alt, { hint:`(${bg})` });
  }
  return tlData(cap(esSubj(who, imp, bgRest)) + ` cuando ___ ${ptRest}.`, [ind], `Das Ereignis mitten in einer laufenden Handlung: Indefinido, ${ind}. Was gerade lief, steht im Imperfecto: ${imp}.`,
    'pasado', tl, alt, { hint:`(${pt})` });
}
// Übersicht im Themenblatt: [Bild mit Lösung, Bedeutung auf Deutsch]
const SV_WEEK = SV_DAY_SHORT.concat(SV_DAY_SHORT);
const STRAHL_SHEET = {
  sv:{
    tid:[[{ t:'point', side:-1, label:'2 år', now:'nu', ans:'för två år sedan' }, 'vor zwei Jahren'], [{ t:'point', side:1, label:'2 år', now:'nu', ans:'om två år' }, 'in zwei Jahren'],
      [{ t:'span', to:'now', label:'2 år', now:'nu', ans:'i två år' }, 'seit zwei Jahren, mit Perfekt: har bott i två år'], [{ t:'span', to:'past', label:'2 år', now:'nu', ans:'i två år' }, 'zwei Jahre lang, vorbei: bodde i två år'],
      [{ t:'days', cells:SV_WEEK, today:3, on:[0], now:'idag', ans:'i måndags' }, 'letzten Montag'], [{ t:'days', cells:SV_WEEK, today:3, on:[7], now:'idag', ans:'på måndag' }, 'kommenden Montag'],
      [{ t:'days', cells:SV_WEEK, today:3, on:[0, 7], now:'idag', ans:'på måndagar' }, 'montags, jede Woche'], [{ t:'seasons', cells:SV_YEAR, nowAt:3, on:[0], now:'nu', ans:'i somras' }, 'letzten Sommer; kommenden: i sommar, jeden: på somrarna']],
    tempus:[[{ t:'span', to:'now', label:'3 år', now:'nu', ans:'har bott' }, 'reicht bis jetzt: Perfekt'], [{ t:'span', to:'past', label:'3 år', now:'nu', ans:'bodde' }, 'vorbei: Präteritum']]
  },
  es:{
    pasado:[[{ t:'point', side:-1, verb:'perder', now:'ahora', f:'perdió' }, 'einmal, abgeschlossen: Indefinido'], [{ t:'habit', verb:'tomar', now:'ahora', f:'tomaba' }, 'immer wieder: Imperfecto'],
      [{ t:'bg', verb:'leer', verb2:'sonar', now:'ahora', f:'leía', f2:'sonó' }, 'was gerade lief (Imperfecto), als etwas geschah (Indefinido)'], [{ t:'closed', label:'3 años', now:'ahora', ans:'vivió' }, 'abgeschlossene Dauer, auch lang: Indefinido']],
    perfecto:[[{ t:'today', verb:'perder', now:'ahora', box:'hoy', f:'ha perdido' }, 'heute, der Tag läuft noch: Perfecto (in Spanien)'], [{ t:'point', side:-1, verb:'perder', now:'ahora', f:'perdió' }, 'früher, abgeschlossen: Indefinido']]
  }
};
const tlFor = make => seekFor(make, (d, t) => d.trap === t);

/* ---------- Registrierung: als Generatoren mit Kennzeichen „form“ ---------- */
Object.assign(GENS, {
  spot_sv:{ lang:'sv', form:true, daily:true, label:'Fehler finden', make:genSpotSv, makeFor:t => spotFor('sv', t), seen:d => spotSeen('sv', d) },
  spot_es:{ lang:'es', form:true, daily:true, label:'Fehler finden', make:genSpotEs, makeFor:t => spotFor('es', t), seen:d => spotSeen('es', d) },
  trans_sv:{ lang:'sv', form:true, daily:true, label:'Umbauen', make:genTransSv, makeFor:transFor(TRANS_SV) },
  trans_es:{ lang:'es', form:true, daily:true, label:'Umbauen', make:genTransEs, makeFor:transFor(TRANS_ES) },
  time_sv:{ lang:'sv', form:true, daily:true, label:'Uhrzeiten, Zahlen, Datum', make:() => genTime('sv') },
  time_es:{ lang:'es', form:true, daily:true, label:'Uhrzeiten, Zahlen, Datum', make:() => genTime('es') },
  strahl_sv:{ lang:'sv', trap:'tid', short:'Zeitstrahl', label:'Zeitstrahl', make:strahlSv, makeFor:tlFor(strahlSv) },
  strahl_es:{ lang:'es', trap:'pasado', short:'Zeitstrahl', label:'Zeitstrahl', make:strahlEs, makeFor:tlFor(strahlEs) },
  genus_sv:{ lang:'sv', form:true, label:'en oder ett?', make:() => genGenus('sv') },
  genus_es:{ lang:'es', form:true, label:'el oder la?', make:() => genGenus('es') },
  // Nur für „Thema üben“ bei Uhrzeiten, Zahlen und Datum (nicht im Tagwerk, nicht in den Listen)
  zeit_sv:{ lang:'sv', form:true, label:'Uhrzeiten', make:() => genTime('sv', 'zeit') },
  zahl_sv:{ lang:'sv', form:true, label:'Zahlen', make:() => genTime('sv', 'zahl') },
  datum_sv:{ lang:'sv', form:true, label:'Datum & Ordnungszahlen', make:() => genTime('sv', 'datum') },
  datum_es:{ lang:'es', form:true, label:'Datum & Ordnungszahlen', make:() => genTime('es', 'datum') },
  zeit_es:{ lang:'es', form:true, label:'Uhrzeiten', make:() => genTime('es', 'zeit') },
  zahl_es:{ lang:'es', form:true, label:'Zahlen', make:() => genTime('es', 'zahl') }
});
