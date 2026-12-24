/* ---------- Verbformen (seit 26.12.12 neu gebaut; Spanisch vorher genConj in generators.js, Schwedisch neu) ----------
   Bis 26.12.11: ein zufälliges Verb in einer von vier Zeiten, nach der Antwort eine Zeile „tener, Indefinido, ellos: tuvieron“.
   Jetzt übt die Aufgabe Muster statt einzelner Formen. Jede Form gehört zu einem Muster (Indefinido mit starkem Stamm, Subjuntivo von
   der yo-Form, Reihe i – a – u). Nach einem Fehler stehen die Formenreihe da, was deine Form ist (die tú-Form, das Imperfecto,
   regelmäßig gebildet) und woher die richtige kommt (tengo → tenga). Dann kommt das Muster noch einmal: mit einem anderen Verb, wo
   eine Regel dahinter steht, mit einer anderen Person, wo der Stamm zu lernen ist, sonst dieselbe Form. Was öfter falsch war, kommt
   öfter. Alles wird aus den Formentabellen gerechnet (verbformen.js); wo sich nichts Sicheres sagen lässt, steht nichts. */

/* ----- Spanisch: Muster je Zeitform ----- */
// Person im Satz und ihre Stelle in der Formenreihe (yo, tú, él, nosotros, vosotros, ellos). Bis 26.12.11 ohne vosotros und ustedes.
const VF_PERS = [['yo', 0], ['tú', 1], ['él', 2], ['ella', 2], ['usted', 2], ['nosotros', 3], ['vosotros', 4], ['ellos', 5], ['ellas', 5], ['ustedes', 5]];
// Zeitformen je Stufe (die höhere aus Einstellung und gemessenem Stand); „Fortgeschritten“ alle sieben
const VF_TENSES = { grund:['pres', 'indef', 'imp'], mittel:['pres', 'indef', 'imp', 'subj', 'fut'] };
function vfTenses(lang){ const rank = { grund:0, mittel:1, fort:2 }, a = tlPref(lang), b = measuredNiv(lang); return VF_TENSES[rank[a] >= rank[b] ? a : b]; }
// Verben nur für diese Übung, damit auch kleine Muster mehrere Verben haben (c → qu, g → gu; e → i). Formen aus esConj.
const VF_ES_MORE = { tocar:'spielen (Instrument)', pagar:'bezahlen', buscar:'suchen', repetir:'wiederholen', servir:'servieren' };
const VF_REG = { ar:{ pres:'o as a amos áis an', indef:'é aste ó amos asteis aron', imp:'aba abas aba ábamos abais aban', subj:'e es e emos éis en', ra:'ara aras ara áramos arais aran' },
  er:{ pres:'o es e emos éis en', indef:'í iste ió imos isteis ieron', imp:'ía ías ía íamos íais ían', subj:'a as a amos áis an', ra:'iera ieras iera iéramos ierais ieran' },
  inf:{ fut:'é ás á emos éis án', cond:'ía ías ía íamos íais ían' } };
// So hieße die Form, wäre das Verb regelmäßig
function esReg(inf, t, i){
  if (VF_REG.inf[t]) return inf + VF_REG.inf[t].split(' ')[i];
  const ir = /ir$/.test(inf), e = VF_REG[/ar$/.test(inf) ? 'ar' : 'er'][t].split(' ')[i];
  return inf.slice(0, -2) + (ir && t === 'pres' && i === 3 ? 'imos' : ir && t === 'pres' && i === 4 ? 'ís' : e);
}
// Stamm mit Wechsel in der letzten Stammsilbe, mit dem neuen Vokal: pens → piens (ie) und pins (i), volv → vuelv, jug → jueg, dorm → durm
function esShiftPairs(inf){
  const st = inf.slice(0, -2), k = Math.max(st.lastIndexOf('e'), st.lastIndexOf('o'), st.lastIndexOf('u'));
  if (k < 0) return [];
  const rep = x => [st.slice(0, k) + x + st.slice(k + 1), x];
  return st[k] === 'e' ? [rep('ie'), rep('i')] : [rep('ue')].concat(st[k] === 'o' ? [rep('u')] : []);
}
const esShift = inf => esShiftPairs(inf).map(x => x[0]);
const VF_OWN = new Set(['ser', 'ir', 'estar', 'haber']);
const esYoIrr = inf => { const yo = esConj(inf).pres[0]; return yo !== esReg(inf, 'pres', 0) && !esShift(inf).some(s => s + 'o' === yo); };
const esChanger = inf => !VF_OWN.has(inf) && esConj(inf).pres[1] !== esReg(inf, 'pres', 1);
const esEI = inf => ES_EI.has(inf) || inf === 'decir';
// Muster einer Form. Was sich vom Regelmäßigen nur durch einen Akzent unterscheidet (dais, veis), zählt als regelmäßig.
// Präsens und Subjuntivo: Verben mit Stammwechsel ganz, auch nosotros und vosotros (wo der Wechsel aufhört, gehört zum Muster).
function esSkill(inf, t, i){
  const C = esConj(inf), f = C[t][i], reg = esReg(inf, t, i), same = deacc(f) === deacc(reg);
  if (t === 'fut' || t === 'cond') return same ? 'reg' : 'stamm';
  if (t === 'imp') return same ? 'reg' : 'eigen';
  if (t === 'indef' || t === 'ra') {
    if (t === 'indef' && ['ser', 'ir', 'dar', 'ver'].includes(inf)) return 'eigen';
    if (same) return f !== reg && /í/.test(f) ? 'schreib' : 'reg';
    if (!/[éí]$/.test(C.indef[0])) return 'stark';
    return t === 'ra' ? '3' : (i === 2 || i === 5) && !/y/.test(f) ? '3' : 'schreib';
  }
  if (VF_OWN.has(inf) || (t === 'subj' && ['saber', 'dar'].includes(inf))) return 'eigen';
  if (esYoIrr(inf) && (t === 'subj' || i === 0)) return 'yo';
  if (esChanger(inf)) return esEI(inf) ? 'ei' : 'dipht';
  return t === 'subj' && /[cgz]ar$/.test(inf) ? 'schreib' : 'reg';
}
const VF_ES_LABEL = { 'pres:dipht':'e → ie, o → ue (pienso, vuelvo)', 'pres:ei':'e → i (pido)', 'pres:yo':'yo-Form (tengo, conozco)', 'pres:eigen':'ser, ir, estar',
  'indef:stark':'starker Stamm (tuve, dije)', 'indef:eigen':'fui, di, vi', 'indef:3':'3. Person (pidió, durmió)', 'indef:schreib':'Schreibung (llegué, leyó)',
  'imp:eigen':'era, iba, veía', 'subj:yo':'von der yo-Form (tenga)', 'subj:dipht':'mit Stammwechsel (piense, durmamos)', 'subj:ei':'e → i (pida)', 'subj:schreib':'Schreibung (llegue)',
  'subj:eigen':'sea, vaya, sepa, dé, esté', 'fut:stamm':'eigener Stamm (tendré)', 'cond:stamm':'eigener Stamm (tendría)', 'ra:stark':'starker Stamm (tuviera)', 'ra:3':'wie die 3. Person (pidiera, leyera)' };
// Kurz für den Vergleich nach einer regelmäßig gebildeten Form
const VF_ES_SHORT = { stark:'starker Stamm', stamm:'eigener Stamm', eigen:'eigene Form', yo:'eigene yo-Form', dipht:'Stammwechsel', ei:'Stammwechsel', 3:'Stammwechsel', schreib:'andere Schreibung' };
// Bei „Fortgeschritten“ heißt die Zeitform wie in der Sprache
const VF_TL = { es:{ pres:'presente', indef:'indefinido', imp:'imperfecto', subj:'presente de subjuntivo', fut:'futuro', cond:'condicional', ra:'imperfecto de subjuntivo' },
  sv:{ pres:'presens', past:'preteritum', sup:'supinum' } };

/* ----- Schwedisch: starke Reihen und schwache Gruppen ----- */
// [Grundform, Deutsch, Ergänzung, Reihe oder Gruppe, weitere Formen]. Gefragt sind Präteritum und Supinum, mit r auch das Präsens
// (kör, bär, kan); stehen p oder s da, nur diese. Jede Ergänzung passt zu „Igår … hon …“, „Hon har …“ und „Hon …“, das Subjekt ist
// immer eine einzelne dritte Person (sig, sin, sjuk).
const VF_SV = [
  ['dricka', 'trinken', 'kaffe', 'iau'], ['springa', 'laufen', 'fem kilometer', 'iau'], ['vinna', 'gewinnen', 'matchen', 'iau'], ['hinna', 'es schaffen', 'med tåget', 'iau'],
  ['sitta', 'sitzen', 'i soffan hela kvällen', 'iau'], ['slippa', 'nicht müssen', 'städa', 'iau'],
  ['skriva', 'schreiben', 'ett brev', 'iei'], ['stiga', 'steigen (stiga upp: aufstehen)', 'upp tidigt', 'iei'], ['skrika', 'schreien', 'högt', 'iei'], ['bli', 'werden', 'sjuk', 'iei'], ['kliva', 'steigen', 'på bussen', 'iei'], ['tiga', 'schweigen', 'hela kvällen', 'iei'],
  ['flyga', 'fliegen', 'till Umeå', 'yöu'], ['frysa', 'frieren', 'hela dagen', 'yöu'], ['bryta', 'brechen', 'armen', 'yöu'], ['bjuda', 'einladen', 'grannarna på middag', 'yöu'],
  ['njuta', 'genießen', 'av solen', 'yöu'], ['ljuga', 'lügen', 'om sin ålder', 'yöu'], ['sjunga', 'singen', 'i kören', 'yöu'],
  ['bära', 'tragen', 'väskan', 'äau', 'r'], ['skära', 'schneiden', 'bröd', 'äau', 'r'], ['stjäla', 'stehlen', 'en cykel', 'äau', 'r'],
  ['ta', 'nehmen', 'bussen', 'aoa'], ['dra', 'ziehen', 'för gardinerna', 'aoa'], ['slå', 'schlagen', 'rekord', 'aoa'],
  ['äta', 'essen', 'frukost', 'egen'], ['se', 'sehen', 'en bra film', 'egen'], ['ge', 'geben', 'barnen en present', 'egen'], ['ligga', 'liegen', 'i sängen hela dagen', 'egen'],
  ['be', 'bitten', 'om hjälp', 'egen'], ['le', 'lächeln', 'mot barnen', 'egen'], ['gråta', 'weinen', 'av glädje', 'egen'], ['låta', 'klingen', 'trött', 'egen'],
  ['hålla', 'halten', 'ett tal', 'egen'], ['falla', 'fallen', 'på isen', 'egen'], ['komma', 'kommen', 'för sent', 'egen'], ['sova', 'schlafen', 'länge', 'egen'],
  ['gå', 'gehen', 'hem tidigt', 'egen'], ['få', 'bekommen', 'ett brev', 'egen'], ['stå', 'stehen', 'i kö', 'egen'], ['förstå', 'verstehen', 'allt', 'egen'],
  ['vara', 'sein', 'hemma', 'hilf'], ['ha', 'haben', 'mycket att göra', 'hilf'], ['kunna', 'können', 'komma', 'hilf', 'r'], ['vilja', 'wollen', 'hjälpa till', 'hilf', 'r'],
  ['veta', 'wissen', 'svaret', 'hilf', 'rp'],
  ['göra', 'machen', 'läxorna', 'misch', 'r'], ['säga', 'sagen', 'sanningen', 'misch'], ['lägga', 'legen', 'nycklarna på bordet', 'misch'], ['sätta', 'setzen, stellen', 'blommorna i vatten', 'misch'],
  ['sälja', 'verkaufen', 'bilen', 'misch'], ['välja', 'wählen', 'den röda', 'misch'],
  ['prata', 'reden', 'med grannen', 1], ['jobba', 'arbeiten', 'hemifrån', 1], ['städa', 'putzen', 'köket', 1], ['laga', 'kochen', 'mat', 1], ['titta', 'schauen', 'på tv', 1],
  ['vänta', 'warten', 'på bussen', 1], ['träna', 'trainieren', 'på gymmet', 1], ['handla', 'einkaufen', 'mat', 1],
  ['ringa', 'anrufen', 'mormor', 2], ['stänga', 'schließen', 'fönstret', 2], ['bygga', 'bauen', 'en altan', 2], ['ställa', 'stellen', 'en fråga', 2],
  ['följa', 'begleiten', 'barnen till skolan', 2], ['använda', 'benutzen', 'bilen', 2], ['glömma', 'vergessen', 'nycklarna', 2], ['känna', 'fühlen', 'sig trött', 2],
  ['köra', 'fahren', 'till jobbet', 2, 'r'], ['höra', 'hören', 'nyheten', 2, 'r'],
  ['köpa', 'kaufen', 'en ny cykel', 2], ['läsa', 'lesen', 'tidningen', 2], ['åka', 'fahren', 'till landet', 2], ['tänka', 'denken', 'på semestern', 2], ['hjälpa', 'helfen', 'grannen', 2],
  ['möta', 'treffen', 'en gammal vän', 2], ['resa', 'reisen', 'till Norge', 2], ['söka', 'suchen', 'jobb', 2],
  ['bo', 'wohnen', 'hos en vän', 3], ['må', 'sich fühlen', 'bra', 3], ['sy', 'nähen', 'en klänning', 3], ['tro', 'glauben', 'på honom', 3], ['nå', 'erreichen', 'fram i tid', 3],
  ['klä', 'kleiden (klä på: anziehen)', 'på barnen', 3]
];
const VF_SV_SLOT = { pres:'Präsens', past:'Präteritum', sup:'Supinum' };
const VF_SV_LABEL = { 1:'Gruppe 1: -ade, -at', '2a':'Gruppe 2: -de, -t', '2b':'Gruppe 2: -te, -t', 3:'Gruppe 3: -dde, -tt', misch:'schwach mit Vokalwechsel (sålde, gjorde)',
  iau:'i – a – u (drack, druckit)', iei:'i – e – i (skrev, skrivit)', 'yöu':'y, u – ö – u (flög, flugit)', 'äau':'ä – a – u (bar, burit)', aoa:'tog, tagit und slog, slagit',
  egen:'eigene Reihen (åt, såg, gick)', hilf:'Hilfs- und Modalverben (var, kunde)', pres:'Präsens ohne -er (kör, bär, kan)' };
// Übersicht der Muster in Gruppen (Themenblatt)
const VF_GROUPS = { sv:[['Schwache Verben', ['1', '2a', '2b', '3', 'misch']], ['Starke Verben', ['iau', 'iei', 'yöu', 'äau', 'aoa', 'egen']], ['Dazu', ['hilf', 'pres']]] };
// Zwei Verben mit derselben eigenen Reihe: Das eine erklärt das andere
const VF_TWIN = { 'gråta':'låta', 'låta':'gråta', 'hålla':'falla', falla:'hålla', 'gå':'få', 'få':'gå', 'stå':'förstå', 'förstå':'stå', komma:'sova', sova:'komma', 'säga':'lägga', 'lägga':'säga' };
const VF_ETT = ['be', 'le', 'se', 'ge'];
const vfSv = c => svConj(c.inf, c.g);
const vfForms = c => (c.l === 'es' ? (C => (c.t === 'ra' ? [C.ra[c.i], C.se[c.i]] : [C[c.t][c.i]]))(esConj(c.inf)) : (C => (c.t === 'pres' ? [C.pres] : c.t === 'past' ? C.past : C.sups || [C.sup]))(vfSv(c)));
const vfSlotName = (c, tl) => (tl ? VF_TL[c.l][c.t] : c.l === 'es' ? ES_TENSE_NAME[c.t] : VF_SV_SLOT[c.t]);
// Name eines Musters. Spanisch ohne die Zeitform (sie steht als Überschrift darüber), mit „full“ davor
function vfLabel(lang, k, full){
  if (lang === 'sv') return VF_SV_LABEL[k] || k;
  const [t, s] = k.split(':'), l = s === 'reg' ? 'regelmäßig' : VF_ES_LABEL[k] || s;
  return full ? `${ES_TENSE_NAME[t]}: ${l}` : l;
}

/* ----- Alle Formen, die gefragt werden können: { l, inf, de, t, i, k (Muster), g (Gruppe, nur Schwedisch) } ----- */
const VF_CELLS = {};
function vfCells(lang){
  if (VF_CELLS[lang]) return VF_CELLS[lang];
  const out = [];
  if (lang === 'es') Object.keys(CONJ_COMP).forEach(inf => {
    const de = IRR_ES[inf] ? IRR_ES[inf][0] : VF_ES_MORE[inf] || (REG_ES.find(r => r[0] === inf) || [])[1]; if (!de) return;
    // „Ayer vivieron cerca del centro“ und „Mañana vivirán cerca del centro“ ergeben keinen Sinn: vivir ohne Indefinido und Futur
    TENSES_ES.forEach(T => { if (inf === 'vivir' && (T.id === 'indef' || T.id === 'fut')) return; for (let i = 0; i < 6; i++) out.push({ l:'es', inf, de, t:T.id, i, k:`${T.id}:${esSkill(inf, T.id, i)}` }); });
  });
  else VF_SV.forEach(([inf, de, , cls, fl = '']) => {
    const g = typeof cls === 'number' ? cls : 0, C = svConj(inf, g), slots = /[ps]/.test(fl) ? fl : 'ps' + fl;
    const k = g === 2 ? (/te$/.test(C.past[0]) ? '2b' : '2a') : String(cls);
    [...slots].forEach(s => out.push({ l:'sv', inf, de, t:{ r:'pres', p:'past', s:'sup' }[s], i:0, k:s === 'r' ? 'pres' : k, g }));
  });
  return (VF_CELLS[lang] = out);
}
const vfSame = (a, b) => a.inf === b.inf && a.t === b.t && a.i === b.i;
const vfKeys = lang => [...new Set(vfCells(lang).map(c => c.k))];
// Muster in Gruppen für die Übersicht: Spanisch je Zeitform, Regelmäßiges zuerst
function vfGroups(lang){
  if (lang === 'sv') return VF_GROUPS.sv;
  const K = vfKeys('es');
  return TENSES_ES.map(T => [ES_TENSE_NAME[T.id], K.filter(k => k.split(':')[0] === T.id).sort((a, b) => /reg$/.test(b) - /reg$/.test(a))]);
}
// Die yo-Formen auf -go sind eine Familie (tengo, pongo, salgo); conozco, sé, doy und veo stehen für sich
const esGo = c => /go$/.test(esConj(c.inf).pres[0]);
// Familie innerhalb eines Musters: Verben, für die dieselbe Regel gilt. '' heißt das ganze Muster, die Grundform: das Verb steht für sich.
function vfFam(c){
  if (c.l === 'sv') {
    if (VF_TWIN[c.inf]) return [c.inf, VF_TWIN[c.inf]].sort().join('+');
    if (c.k === 'egen' && c.t === 'sup' && VF_ETT.includes(c.inf)) return 'ett';
    if (['egen', 'hilf', 'misch'].includes(c.k)) return c.inf;
    if (c.k === 'yöu') return /y/.test(c.inf) ? 'y' : 'u';
    return c.k === 'pres' ? (/r$/.test(c.inf.replace(/a$/, '')) ? 'r' : c.inf) : '';
  }
  const s = c.k.split(':')[1];
  if (c.k === 'pres:yo') return esGo(c) ? 'go' : c.inf;
  // jugar ist das einzige Verb mit u → ue; im Subjuntivo wechseln nur Verben auf -ir auch in nosotros und vosotros (durmamos)
  if (s === 'dipht') return c.inf === 'jugar' ? c.inf : (esConj(c.inf).pres[1].includes('ie') ? 'ie' : 'ue') + (c.t === 'subj' && /ir$/.test(c.inf) ? '-ir' : '');
  return s === '3' ? (/o/.test(c.inf.slice(0, -2)) ? 'u' : 'i') : '';
}
// Andere Verben derselben Familie, höchstens drei, in fester Folge
const vfSiblings = c => { const f = vfFam(c); return [...new Set(vfCells(c.l).filter(x => x.k === c.k && x.inf !== c.inf && vfFam(x) === f).map(x => x.inf))].slice(0, 3); };

/* ----- Woher die Form kommt: ein Satz, Zielsprache in ‹…› (ruleHtml). Leer, wo die Formenreihe alles sagt ----- */
function esWhy(c){
  const { inf, t, i } = c, C = esConj(inf), f = C[t][i], s = c.k.split(':')[1], ar = /ar$/.test(inf), unstressed = i === 3 || i === 4;
  const sp = /car$/.test(inf) ? 'Vor ‹e› wird ‹c› zu ‹qu›, damit der Laut bleibt' : /gar$/.test(inf) ? 'Vor ‹e› wird ‹g› zu ‹gu›, damit der Laut bleibt' : /zar$/.test(inf) ? 'Vor ‹e› schreibt man ‹c› statt ‹z›' : '';
  const vow = /o/.test(inf.slice(0, -2)) ? '‹o› zu ‹u›' : '‹e› zu ‹i›';
  if (t === 'ra') return `Aus der Form für ‹ellos› im Indefinido, ‹-ron› wird ‹-ra›: ‹${C.indef[5]}› → ‹${C.ra[0]}›.${i === 3 ? ` Bei ‹nosotros› mit Akzent: ‹${C.ra[3]}›.` : ''}`;
  if (t === 'fut' || t === 'cond') return s === 'stamm' ? `Stamm ‹${C.fut[0].slice(0, -1)}-› statt der Grundform, im Futur und im Konditional.` : `Grundform und Endung: ‹${inf}› + ‹-${f.slice(inf.length)}›.`;
  if (t === 'imp') return s === 'eigen' ? 'Nur ‹ser›, ‹ir› und ‹ver› sind im Imperfecto unregelmäßig.' : ar ? 'Verben auf ‹-ar› bilden das Imperfecto mit ‹-aba›.' : 'Verben auf ‹-er› und ‹-ir› bilden das Imperfecto mit ‹-ía›.';
  if (t === 'indef') {
    const stem = C.indef[0].slice(0, -1);
    if (s === 'stark') return `Starker Stamm ‹${stem}-›, Endungen ohne Akzent: ‹${C.indef[0]}›, ‹${C.indef[2]}›.${i === 5 && /j$/.test(stem) ? ' Nach ‹j› heißt es ‹-eron›.' : inf === 'hacer' && i === 2 ? ' In ‹hizo› steht ‹z›, damit der Laut bleibt.' : ''}`;
    if (s === 'eigen') return inf === 'dar' ? '‹dar› nimmt die Endungen von ‹-er›, ohne Akzent: ‹di›, ‹dio›.' : inf === 'ver' ? 'Einsilbig, darum ohne Akzent: ‹vi›, ‹vio›.' : '‹ser› und ‹ir› haben dasselbe Indefinido: ‹fui›, ‹fue›.';
    if (s === '3') return `Nur in der 3. Person wird ${vow}: ‹${C.indef[2]}›, ‹${C.indef[5]}›.`;
    if (s === 'schreib') return sp ? `${sp}: ‹${C.indef[0]}›.` : /y/.test(f) ? `Zwischen zwei Vokalen wird ‹i› zu ‹y›: ‹${C.indef[2]}›, ‹${C.indef[5]}›.` : `Mit Akzent, damit ‹e› und ‹i› getrennt klingen: ‹${f}›.`;
    return '';
  }
  if (t === 'pres') {
    if (s === 'yo') return esGo(c) ? `Die ‹yo›-Form endet auf ‹-go›: ‹${C.pres[0]}›.` : inf === 'conocer' ? 'Nach Vokal wird ‹-cer› in der ‹yo›-Form zu ‹-zco›: ‹conozco›, wie ‹parezco›.' : `Die ‹yo›-Form ist unregelmäßig: ‹${C.pres[0]}›.`;
    if (s === 'dipht' || s === 'ei') {
      const to = s === 'ei' ? 'e› wird ‹i' : C.pres[1].includes('ie') ? 'e› wird ‹ie' : inf === 'jugar' ? 'u› wird ‹ue' : 'o› wird ‹ue';
      return unstressed ? `Unbetonter Stamm, darum ohne Wechsel: ‹${C.pres[1]}›, aber ‹${f}›.` : `Betonter Stamm: ‹${to}›. ‹${C.pres[3]}› und ‹${C.pres[4]}› bleiben.`;
    }
    if (s === 'eigen') return inf === 'estar' && [1, 2, 5].includes(i) ? `Betont ist die Endung: ‹${C.pres[1]}›, ‹${C.pres[2]}›, ‹${C.pres[5]}›.` : '';
    return '';
  }
  if (s === 'yo') return `Von der ‹yo›-Form des Präsens: ‹${C.pres[0]}› → ‹${C.subj[0]}›.`;
  if (s === 'eigen') return 'Sechs Verben haben einen eigenen Subjuntivo: ‹sea›, ‹vaya›, ‹haya›, ‹sepa›, ‹dé›, ‹esté›.';
  if (s === 'schreib') return `${sp}: ‹${f}›.`;
  if (s === 'ei') return `‹e› wird ‹i›, in allen Personen: ‹${C.subj[0]}›, ‹${C.subj[3]}›.`;
  if (s === 'dipht') return unstressed ? (/ir$/.test(inf) ? `In ‹nosotros› und ‹vosotros› wird ${vow}: ‹${C.subj[3]}›, ‹${C.subj[4]}›.` : `Unbetonter Stamm, darum ohne Wechsel: ‹${C.subj[0]}›, aber ‹${f}›.`)
    : `Stammwechsel wie im Präsens: ‹${C.pres[0]}› → ‹${C.subj[0]}›.${sp ? ` ${sp}.` : ''}`;
  return ar ? 'Verben auf ‹-ar› bekommen im Subjuntivo ‹e›.' : 'Verben auf ‹-er› und ‹-ir› bekommen im Subjuntivo ‹a›.';
}
function svWhy(c){
  const C = vfSv(c), stem = c.inf.replace(/a$/, ''), last = stem.slice(-1), k = c.k, tw = VF_TWIN[c.inf];
  if (k === 'pres') return /r$/.test(stem) ? 'Der Stamm endet auf ‹r›: Präsens ohne ‹-er›.' : c.inf === 'stjäla' ? 'Präsens ohne ‹-er›, wie ‹tål› und ‹mal›.' : c.inf === 'veta' ? 'Präsens ohne Endung.' : 'Modalverben haben im Präsens keine Endung: ‹kan›, ‹vill›, ‹ska›, ‹måste›.';
  if (k === 'iau') return 'Reihe ‹i – a – u›.';
  if (k === 'iei') return 'Reihe ‹i – e – i›.';
  if (k === 'yöu') return `Reihe ‹${/y/.test(c.inf) ? 'y' : 'u'} – ö – u›.`;
  if (k === 'äau') return 'Reihe ‹ä – a – u›.';
  if (k === 'aoa') return 'Präteritum auf ‹-og›, Supinum auf ‹-agit›.';
  if (tw) { const T = svConj(tw, 0); return `Wie ‹${tw}›: ‹${T.past[0]}›, ‹${T.sup}›.`; }
  if (k === 'misch') return 'Schwache Endung, aber der Vokal wechselt.';
  if (k === 'egen') return c.t === 'sup' && VF_ETT.includes(c.inf) ? `Kurze Verben auf ‹-e›: Supinum auf ‹-ett›. Genauso: ${VF_ETT.filter(x => x !== c.inf).map(x => `‹${x}›`).join(', ')}.` : '';
  if (k === '1') return 'Präsens auf ‹-ar›: Präteritum auf ‹-ade›, Supinum auf ‹-at›.';
  if (k === '3') return 'Einsilbig auf Vokal: Präteritum auf ‹-dde›, Supinum auf ‹-tt›.';
  if (k === '2a') return last === 'r' ? 'Der Stamm endet auf ‹r›: Präsens ohne Endung, dann ‹-de› und ‹-t›.'
    : `Präsens auf ‹-er›: Präteritum auf ‹-de›, Supinum auf ‹-t›.${/[^aeiouyåäö]d$/.test(stem) ? ' Der Stamm endet schon auf ‹d›.' : /(mm|nn)$/.test(stem) ? ` Vor ‹d› und ‹t› nur ein ‹${last}›.` : ''}`;
  if (k === '2b') return last === 't' ? `Der Stamm endet auf ‹t›: ‹${C.past[0]}›, ‹${C.sup}›.` : `Nach ‹${last}› steht ‹-te› statt ‹-de›.`;
  return '';
}
// Mit „Genauso: …“, wo hinter dem Muster eine Regel für mehrere Verben steht und der Satz sie nicht schon für alle sagt
function verbWhy(c){
  const why = c.l === 'es' ? esWhy(c) : svWhy(c), s = c.k.split(':').pop();
  const fam = c.l === 'es' ? c.t !== 'ra' && ['stark', 'stamm', 'dipht', 'ei', '3', 'yo'].includes(s) : ['iau', 'iei', 'yöu', 'äau', 'aoa'].includes(c.k);
  const sib = fam ? vfSiblings(c) : [];
  return why && sib.length ? `${why} Genauso: ${sib.map(x => `‹${x}›`).join(', ')}.` : why;
}

/* ----- Was deine Form ist: nur, was die Tabellen sicher hergeben ----- */
const VF_PRON = /^(yo|tú|él|ella|usted|nosotros|vosotros|ellos|ellas|ustedes) /;
const vfTyped = (c, typed) => { const y = norm(typed || '', c.l); return c.l === 'es' ? y.replace(VF_PRON, '') : y; };
// Eine andere Form desselben Verbs (hablo statt habló): Dann ist der fehlende Akzent kein Versehen, sondern die falsche Form
function verbOther(c, typed){
  if (c.l !== 'es') return false;
  const y = vfTyped(c, typed), C = esConj(c.inf);
  return !vfForms(c).includes(y) && (ES_TENSES.some(t => (C[t] || []).includes(y)) || y === C.part || y === C.ger || y === c.inf);
}
// Vergleich für Formen, die es nicht gibt (das Wörterbuch kennt sie nicht, pairLabels sagt nichts): regelmäßig gebildet, Stammwechsel
// an der falschen Stelle, Stamm richtig und Endung nicht; schwedisch schwach gebildet oder wie eine andere Gruppe
function verbRows(c, typed){
  const y = vfTyped(c, typed), want = vfForms(c)[0], row = (a, b) => [[['m', y, a], ['w', want, b]]];
  if (!y || /\s/.test(y) || vfForms(c).includes(y)) return [];
  if (c.l === 'sv') {
    const slot = w => (c.t === 'past' ? w.past : c.t === 'sup' ? [w.sup] : [w.pres]), as = g => { const w = svWeak(c.inf, g); return !!w && slot(w).includes(y); };
    if (!c.g) return [1, 2, 3].some(as) ? (c.k === 'misch' ? row('ohne Vokalwechsel', 'mit Vokalwechsel') : row('schwach gebildet', c.k === 'hilf' ? 'unregelmäßig' : 'starkes Verb')) : [];
    const g = [1, 2, 3].find(x => x !== c.g && as(x));
    return g ? row(`wie Gruppe ${g}`, `Gruppe ${c.g}`) : [];
  }
  const C = esConj(c.inf), s = c.k.split(':')[1], reg = esReg(c.inf, c.t, c.i), plain = c.inf.slice(0, -2);
  // Eine andere Form desselben Verbs, die sich nur im Akzent unterscheidet (hablo, habló): Person in derselben Zeitform, sonst die Zeitform
  if (verbOther(c, typed)) {
    const hits = ES_TENSES.flatMap(t => (C[t] || []).map((f, i) => ({ t:t === 'se' ? 'ra' : t, i, f }))).filter(h => h.f === y);
    const h = hits.find(x => x.t === c.t) || hits.find(x => x.i === c.i) || hits[0];
    return !h ? row(y === C.part ? 'Partizip' : y === C.ger ? 'Gerundium' : 'Grundform', ES_TENSE_NAME[c.t]) : h.t === c.t ? row(ES_PERS6[h.i], ES_PERS6[c.i]) : row(ES_TENSE_NAME[h.t], ES_TENSE_NAME[c.t]);
  }
  // Stamm mit oder ohne Wechsel: penso, piensamos, pedió, duermamos
  const P = esShiftPairs(c.inf), V = [plain].concat(P.map(x => x[0])), vw = V.filter(v => want.startsWith(v)).sort((a, b) => b.length - a.length)[0];
  const name = v => (v === plain ? 'ohne Wechsel' : `mit ‹${P.find(x => x[0] === v)[1]}›`);
  if (vw) { const vy = V.find(v => v !== vw && y === v + want.slice(vw.length)); if (vy) return row(name(vy), name(vw)); }
  if (reg !== want && deacc(y) === deacc(reg)) return row('regelmäßig gebildet', c.k === 'subj:yo' ? 'von der yo-Form' : VF_ES_SHORT[s] || '');
  if (c.k === 'indef:stark') {
    const stem = C.indef[0].slice(0, -1), end = ['e', 'iste', 'o', 'imos', 'isteis', /j$/.test(stem) ? 'eron' : 'ieron'][c.i];
    if (y.startsWith(want.slice(0, want.length - end.length)) || y.startsWith(stem)) return row('der Stamm stimmt', `Endung ‹-${end}›`);
  }
  return [];
}

/* ----- Aufgabe ----- */
const VF_SUBJ = ['hon', 'han', 'Anna', 'Erik'];
function vfTask(c){
  const forms = vfForms(c), f = forms[0], base = { gap:true, label:'Setz die passende Verbform ein', deLine:`${c.inf} (${c.de.replace(/ \(.*$/, '')}), ${vfSlotName(c)}`, note:verbWhy(c), vf:c };
  if (c.l === 'es') {
    const p = pick(VF_PERS.filter(x => x[1] === c.i))[0], fr = `${TENSES_ES.find(T => T.id === c.t).frame(p)} ${conjComp(c.inf, c.i, c.t)}.`;
    return Object.assign(base, { prompt:fr, answers:forms.concat(forms.map(x => `${p} ${x}`)), full:fr.replace('___', f), rep:`${c.inf}:${c.t}:${c.i}` });
  }
  const s = pick(VF_SUBJ), S = s[0].toUpperCase() + s.slice(1), comp = VF_SV.find(v => v[0] === c.inf)[2];
  const fr = c.t === 'past' ? `Igår ___ ${s} ${comp}.` : c.t === 'sup' ? `${S} har ___ ${comp}.` : `${S} ___ ${comp}.`;
  return Object.assign(base, { prompt:fr, answers:forms.slice(), full:fr.replace('___', f), rep:`${c.inf}:${c.t}` });
}
// Die letzten zwölf Antworten je Muster als Zeichenkette (1 richtig, 0 falsch), nur erste Versuche: DB.vf[sprache][muster]
const VF_KEEP = 12;
const vfLog = lang => { const V = DB.vf = DB.vf && typeof DB.vf === 'object' ? DB.vf : {}; return (V[lang] = V[lang] && typeof V[lang] === 'object' ? V[lang] : {}); };
function verbNote(c, good){ const L = vfLog(c.l); L[c.k] = (String(L[c.k] || '') + (good ? '1' : '0')).replace(/[^01]/g, '').slice(-VF_KEEP); }
const vfRecent = (lang, k) => String(((DB.vf || {})[lang] || {})[k] || '').replace(/[^01]/g, '').slice(-VF_KEEP);
const vfStat = (lang, k) => { const r = vfRecent(lang, k); return { n:r.length, bad:r.split('0').length - 1 }; };
// Auswahl: erst das Muster, dann eine Form daraus. Gewicht eines Musters: deine Fehler unter den letzten Antworten (ungeübt wie ein
// Drittel falsch), mal die Wurzel aus der Zahl seiner Verben (ein Muster, das viele Verben trägt, kommt etwas öfter), Regelmäßiges
// mit einem Viertel. only: nur dieses Muster, ohne Rücksicht auf die Stufe.
function verbPick(lang, only){
  const lv = lang === 'es' && !only ? vfTenses(lang) : null, cells = vfCells(lang).filter(c => (only ? c.k === only : !lv || lv.includes(c.t)));
  if (!cells.length) return null;
  const by = {}; cells.forEach(c => (by[c.k] = by[c.k] || []).push(c));
  const tw = k => (lang === 'es' ? (TENSES_ES.find(T => T.id === k.split(':')[0]) || { w:2 }).w / 2 : 1);
  const w = k => { const s = vfStat(lang, k); return (0.5 + 3 * (s.bad + 1) / (s.n + 3)) * Math.sqrt(new Set(by[k].map(c => c.inf)).size) * (/reg$|^[123]/.test(k) ? 0.25 : 1) * tw(k); };
  return pick(by[pickWeighted(Object.keys(by), w)]);
}
const genVerb = lang => vfTask(verbPick(lang));
const verbFor = (lang, k) => { const c = verbPick(lang, k); return c ? vfTask(c) : null; };
// Nach einem Fehler dasselbe Muster noch einmal. Steht eine Regel dahinter, mit einem anderen Verb in derselben Form (erst das zeigt,
// ob die Regel sitzt und nicht nur die eben gelesene Form); ist der Stamm zu lernen (tuv-, tendr-, era), dasselbe Verb in einer
// anderen Person; sonst dieselbe Form.
const VF_STEM = new Set(['indef:stark', 'ra:stark', 'fut:stamm', 'cond:stamm', 'pres:eigen', 'indef:eigen', 'imp:eigen', 'subj:eigen']);
function verbRetry(v){
  const all = vfCells(v.l), self = all.find(c => vfSame(c, v)) || v, ofK = all.filter(c => c.k === v.k && !vfSame(c, v));
  if (VF_STEM.has(v.k)) { const own = ofK.filter(c => c.inf === v.inf); return own.length ? pick(own) : self; }
  const f = vfFam(v), fam = ofK.filter(c => c.inf !== v.inf && vfFam(c) === f), same = fam.filter(c => c.t === v.t && c.i === v.i);
  return same.length ? pick(same) : fam.length ? pick(fam) : self;
}
function verbAgain(ex){
  const v = ex.data.vf, c = verbRetry(v);
  return Object.assign({ type:'gen', gen:ex.gen, data:vfTask(c), requeue:true, vk:ex.data.rep }, c.inf !== v.inf ? { sib:1 } : {});
}
// Ergebnis der zweiten Aufgabe an die erste im Rundenergebnis hängen; mit einem anderen Verb dessen Grundform dazu
function verbLink(r, ex, good){
  const first = (r.res || []).slice().reverse().find(x => x.vk === ex.vk && !x.good && x.again == null);
  if (!first) return;
  first.again = good ? 1 : 0;
  if (ex.sib) first.sib = ex.data.vf.inf;
}

/* ----- Anzeige ----- */
function verbBody(ex, c, lang, done){
  const d = ex.data, v = d.vf, pos = d.prompt.indexOf('___'), want = d.full.slice(pos, d.full.length - (d.prompt.length - pos - 3)), tl = tlTask(c, lang);
  const field = done ? gapDone(c, want, lang) : `<input type="text" id="answer" class="gapin" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="${esc(c.input)}" aria-label="Lücke">`;
  // Bei „Fortgeschritten“ ohne die deutsche Bedeutung: Antippen der Grundform schlägt sie nach
  return `<p class="kicker">${kick(d.label, lang, c)}</p>
    <p class="vline"><b lang="${lang}" data-a="lookup" data-w="${esc(v.inf)}">${esc(v.inf)}</b>${tl ? '' : `<span class="vl-de" lang="de">${esc(v.de)}</span>`}<span class="vl-t"${tl ? ` lang="${lang}"` : ''}>${esc(vfSlotName(v, tl))}</span></p>
    <div class="ex-a"><p class="cloze" lang="${lang}">${gapText(d.prompt.slice(0, pos), lang, done)}${field}${gapText(d.prompt.slice(pos + 3), lang, done)}</p>${done ? '' : charbar(lang)}</div>`;
}
// Formenreihe: Spanisch die sechs Personen der Zeitform (links Einzahl, rechts Mehrzahl), Schwedisch die vier Stammformen; die
// gefragte kräftig. Jede Form lässt sich wie die Wörter im Satz antippen.
function verbTable(v){
  const word = f => `<span data-a="lookup" data-w="${esc(f)}">${esc(f)}</span>`;
  const cell = (k, fs, on) => `<div${on ? ' class="on"' : ''}><dt>${esc(k)}</dt><dd lang="${v.l}">${fs.map(word).join(', ')}</dd></div>`;
  if (v.l === 'es') { const C = esConj(v.inf); return `<dl class="vtab v6">${['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'].map((p, i) => cell(p, [C[v.t][i]], i === v.i)).join('')}</dl>`; }
  const C = vfSv(v);
  return `<dl class="vtab v4">${cell('Grundform', [v.inf])}${cell('Präsens', [C.pres], v.t === 'pres')}${cell('Präteritum', C.past, v.t === 'past')}${cell('Supinum', C.sups || [C.sup], v.t === 'sup')}</dl>`;
}
// Ein Muster als Zeile: Name und die letzten Antworten als Striche (richtig zurückgenommen, falsch rot, noch offen leer).
// Antippen übt genau dieses Muster.
function vfRowHtml(lang, gen, k, full){
  const r = vfRecent(lang, k), bad = r.split('0').length - 1;
  const ticks = Array.from({ length:VF_KEEP }, (x, j) => `<i class="${r[j] === '1' ? 'ok' : r[j] === '0' ? 'bad' : ''}"></i>`).join('');
  return `<button type="button" class="vfr" data-a="vfgo" data-g="${esc(gen)}" data-k="${esc(k)}"><span class="vfr-l">${esc(vfLabel(lang, k, full))}</span><span class="vfr-t" role="img" aria-label="${r.length ? `${bad} von ${r.length} falsch` : 'noch nicht geübt'}">${ticks}</span></button>`;
}
// Rundenende einer Runde Verbformen: die Muster mit den meisten Fehlern unter den letzten Antworten, ab vier Antworten
function verbRoundHtml(r){
  const X = (r.res || []).filter(x => x.vk), lang = r.lang;
  if (!X.length || r.kind === 'daily') return '';
  const rows = vfKeys(lang).map(k => Object.assign({ k }, vfStat(lang, k))).filter(x => x.n >= 4 && x.bad).sort((a, b) => b.bad / b.n - a.bad / a.n || b.n - a.n).slice(0, 5);
  if (!rows.length) return '';
  return `<h2 class="grp">Wo es hakt</h2><section class="chart vfmap"><p class="vf-h">Die letzten ${VF_KEEP} Antworten je Muster</p>${rows.map(x => vfRowHtml(lang, X[0].gen, x.k, true)).join('')}</section>`;
}
// Themenblatt, „Deine Zahlen“: alle Muster
function verbMapHtml(lang, gen){
  return `<p class="pop-sub">Muster</p><div class="vfmap"><p class="vf-h">Die letzten ${VF_KEEP} Antworten je Muster</p>${vfGroups(lang).map(([h, K]) => `<p class="vf-g">${esc(h)}</p>${K.map(k => vfRowHtml(lang, gen, k, false)).join('')}`).join('')}</div>`;
}
