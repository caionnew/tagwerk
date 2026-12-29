/* ---------- Prüfen ---------- */
function closest(input, answers, lang, forms = false){
  const a = norm(input, lang).split(' ');
  // Beim Übersetzen (forms) und gleich vielen gleichen Wörtern gewinnt die Fassung, in der mehr deiner übrigen Wörter nur eine andere
  // Form eines Wortes der Lösung sind (seit 24.138.0), sonst wie bisher die erste; in Lücken bleibt es bei der ersten. Zu „Området
  // … är känd för sina bergsjöar“ stand bis dahin die erste Fassung da („Trakten … känd … fjällsjöar“), und die Rückmeldung nannte
  // området und bergsjöar falsch statt des falschen känd.
  const fine = s => { const B = s.split(' '); let n = 0; altEdits(B, a).forEach(r => { if (r.a1 - r.a0 !== r.b1 - r.b0) return; for (let k = 0; k < r.a1 - r.a0; k++) { const x = B[r.a0 + k], y = a[r.b0 + k]; if (lev(x, y) <= Math.max(1, Math.floor(Math.max(x.length, y.length) / 4))) n++; } }); return n; };
  let best = answers[0], bestN = '', score = -1, bestF = null;
  answers.forEach(ans => {
    const nb = norm(ans, lang), b = nb.split(' ');
    const sc = lcsPairs(a, b).length / Math.max(a.length, b.length);
    if (sc > score) { score = sc; best = ans; bestN = nb; bestF = null; return; }
    if (sc < score || !forms) return;
    if (bestF == null) bestF = fine(bestN);
    const f = fine(nb);
    if (f > bestF) { best = ans; bestN = nb; bestF = f; }
  });
  return best;
}
// Gleichwertige Schreibweisen: Zahlen als Ziffern oder Wort, „arbeta“ und „jobba“, „mej“ und „mig“, „sen“ für „sedan“.
// Nicht bei Aufgaben, in denen genau das geübt wird (Uhrzeit ausschreiben, Lückenwort).
const NUM_EQUIV = {
  sv:{ noll:0, två:2, tre:3, fyra:4, fem:5, sex:6, sju:7, åtta:8, nio:9, tio:10, elva:11, tolv:12, tretton:13, fjorton:14, femton:15, sexton:16, sjutton:17, arton:18, nitton:19, tjugo:20 },
  es:{ cero:0, dos:2, tres:3, cuatro:4, cinco:5, seis:6, siete:7, ocho:8, nueve:9, diez:10, once:11, doce:12, trece:13, catorce:14, quince:15, dieciséis:16, diecisiete:17, dieciocho:18, diecinueve:19, veinte:20 }
};
// Seit 24.144.2 auch die Zehner, im Schwedischen jede Zahl bis 99 (ein Wort: tjugoett, fyrtiofem), im Spanischen 21 bis 29
// (veintiuno, ein Wort; treinta y cinco bleibt drei Wörter), dazu hundra/tusen, cien/mil. Bis dahin galt „i 40 år“ nicht für
// „i fyrtio år“ (Vorab-Prüfung vom 13.12.). Ett, en, uno, una bleiben Wörter: Sie sind meist Artikel.
(() => {
  const T = { tjugo:20, trettio:30, fyrtio:40, femtio:50, sextio:60, sjuttio:70, åttio:80, nittio:90 }, U = { ett:1, en:1, två:2, tre:3, fyra:4, fem:5, sex:6, sju:7, åtta:8, nio:9 };
  Object.entries(T).forEach(([t, v]) => { NUM_EQUIV.sv[t] = v; Object.entries(U).forEach(([u, w]) => { NUM_EQUIV.sv[t + u] = v + w; }); });
  Object.assign(NUM_EQUIV.sv, { hundra:100, tusen:1000 });
  Object.assign(NUM_EQUIV.es, { veintiuno:21, veintiún:21, veintiuna:21, veintidós:22, veintitrés:23, veinticuatro:24, veinticinco:25, veintiséis:26, veintisiete:27, veintiocho:28, veintinueve:29,
    treinta:30, cuarenta:40, cincuenta:50, sesenta:60, setenta:70, ochenta:80, noventa:90, cien:100, mil:1000 });
})();
// Mutter und Vater: mor und mamma, far und pappa, madre und mamá, padre und papá gelten gleich (padres bleibt Eltern).
const KIN_EQUIV = { sv:{ mor:'mamma', mors:'mammas', far:'pappa', fars:'pappas' }, es:{ madre:'mamá', padre:'papá' } };
// spazieren gehen: ta oder gå en promenad (auch på promenad) gilt wie promenera, in jeder Zeit. Dazwischen höchstens zwei Wörter
// (tar vi, tar aldrig, tog han ofta). Steht ein Satzadverb erst hinter „en promenad“, bleibt der Satz, wie er ist: Das ist die falsche Stellung.
const PROMENERA = { tar:'promenerar', går:'promenerar', tog:'promenerade', gick:'promenerade', tagit:'promenerat', gått:'promenerat', ta:'promenera', gå:'promenera' };
function equiv(t, lang){
  const N = NUM_EQUIV[lang] || {}, K = KIN_EQUIV[lang] || {}, own = (o, w) => Object.prototype.hasOwnProperty.call(o, w);
  let x = t.split(' ').map(w => (own(N, w) ? String(N[w]) : own(K, w) ? K[w] : w)).join(' ');
  if (lang === 'sv') {
    x = x.replace(/\barbet(a|ar|ade|at)\b/g, 'jobb$1').replace(/\b(m|d|s)ej\b/g, '$1ig').replace(/\bmail(et|en|a|ar|ade|at)?\b/g, 'mejl$1')
      .replace(/\bsen dess\b/g, 'sedan dess').replace(/\b(för \S+ \S+) sen\b/g, '$1 sedan').replace(/^sen /, 'sedan ')
      .replace(/\b(tar|går|tog|gick|tagit|gått|ta|gå)((?: \S+){0,2}?) (?:en|på) promenad\b(?! (?:inte|aldrig|alltid|ofta|sällan|redan|också|bara|nog|gärna|kanske|ju|väl)\b)/g, (m, v, mid) => PROMENERA[v] + mid);
  }
  // „wohl“, „wahrscheinlich“: seguramente gilt wie probablemente; „nur“: solamente wie solo; Film: peli wie película (seit 26.12.25)
  if (lang === 'es') x = x.replace(/\bseguramente\b/g, 'probablemente').replace(/\bsolamente\b/g, 'solo').replace(/\bpeli(s?)\b/g, 'película$1');
  return x;
}
// Gleichwertige Wörter in der Lösung so, wie du sie geschrieben hast: Mit „arbeta“ steht „arbetar“ da, nicht „jobbar“. Die Korrektur
// zeigt dann nur, was wirklich falsch war (hier die Endung), und nicht ein Wort, das genauso richtig ist.
// [in der Lösung, in deiner Antwort, Ersatz]; die Endungen wie in equiv
const OWN_WORDS = { sv:[
  ['\\bjobb(?=(?:a|ar|ade|at)\\b)', '\\barbet(?:a|ar|ade|at)\\b', 'arbet'], ['\\barbet(?=(?:a|ar|ade|at)\\b)', '\\bjobb(?:a|ar|ade|at)\\b', 'jobb'],
  ['\\bmig\\b', '\\bmej\\b', 'mej'], ['\\bdig\\b', '\\bdej\\b', 'dej'], ['\\bsig\\b', '\\bsej\\b', 'sej'],
  ['\\bmejl(?=(?:et|en|a|ar|ade|at)?\\b)', '\\bmail', 'mail'],
  // „Kleider“ heißt auch Kleidung: Wer kläder schreibt, sieht die Lösung mit kläder (de billiga kläderna)
  ['\\bklänningar(?=(?:na)?\\b)', '\\bkläder', 'kläder'],
  ['\\bmamma(?=s?\\b)', '\\bmors?\\b', 'mor'], ['\\bmor(?=s?\\b)', '\\bmammas?\\b', 'mamma'],
  ['\\bpappa(?=s?\\b)', '\\bfars?\\b', 'far'], ['\\bfar(?=s?\\b)', '\\bpappas?\\b', 'pappa']
], es:[
  ['\\bprobablemente\\b', '\\bseguramente\\b', 'seguramente'], ['\\bsolo\\b', '\\bsolamente\\b', 'solamente'],
  ['(?<![a-záéíóúñü])película(?=s?\\b)', '\\bpelis?\\b', 'peli'],
  // ohne u-Flag: Wortgrenzen um á von Hand
  ['(?<![a-záéíóúñü])mamá(?![a-záéíóúñü])', '(?<![a-záéíóúñü])madre(?![a-záéíóúñü])', 'madre'], ['(?<![a-záéíóúñü])madre(?![a-záéíóúñü])', '(?<![a-záéíóúñü])mamá(?![a-záéíóúñü])', 'mamá'],
  ['(?<![a-záéíóúñü])papá(?![a-záéíóúñü])', '(?<![a-záéíóúñü])padre(?![a-záéíóúñü])', 'padre'], ['(?<![a-záéíóúñü])padre(?![a-záéíóúñü])', '(?<![a-záéíóúñü])papá(?![a-záéíóúñü])', 'papá']
] };
function ownWords(lang, input, text){
  let out = String(text);
  (OWN_WORDS[lang] || []).forEach(([want, typed, rep]) => {
    const has = new RegExp(typed, 'i');
    if (!has.test(input || '') || has.test(out)) return;
    out = out.replace(new RegExp(want, 'gi'), m => (m[0] !== m[0].toLowerCase() ? rep[0].toUpperCase() + rep.slice(1) : rep));
  });
  return out;
}
// Spanisch: dasselbe Wort mit anderer Endung für Geschlecht und Zahl (tenso, tensa, tensos, tensas)
const ES_GN = { o:'männliche Form', a:'weibliche Form', os:'männlicher Plural', as:'weiblicher Plural' };
function esGenderNum(x, m){
  const a = deacc(String(x).toLowerCase()).match(/^(.+?)(os|as|o|a)$/), b = deacc(String(m).toLowerCase()).match(/^(.+?)(os|as|o|a)$/);
  return a && b && a[1] === b[1] && a[2] !== b[2] ? [ES_GN[a[2]], ES_GN[b[2]]] : null;
}
// Die eine Stelle, an der deine Antwort von der Lösung abweicht (seit 24.129.0): Wortbereiche wie bei den Kombinationen (altEdits),
// nur wenn es genau einer ist, auf jeder Seite höchstens drei Wörter; eine Seite darf leer sein (zu viel oder fehlt). Für die
// benannten Fehler darunter und den Zähler bei „Doch gewusst“; den Vergleich in der Rückmeldung baut diffSpots (part_diff.js).
function spotAt(input, best){
  const I = String(input || '').split(/\s+/).filter(Boolean), B = String(best || '').split(/\s+/).filter(Boolean);
  if (!I.length || !B.length) return null;
  const e = altEdits(B.map(altKey), I.map(altKey));
  // Zwei Änderungen mit höchstens einem gleichen Wort dazwischen sind eine Stelle (seit 24.130.1): „último invierno“ statt
  // „invierno pasado“ (davor eingefügt, dahinter gelöscht)
  if (e.length === 2 && e[1].a0 - e[0].a1 <= 1 && e[1].b0 - e[0].b1 <= 1) e.splice(0, 2, { a0:e[0].a0, a1:e[1].a1, b0:e[0].b0, b1:e[1].b1 });
  if (e.length !== 1) return null;
  const r = e[0];
  return r.a1 - r.a0 + r.b1 - r.b0 > 0 && r.a1 - r.a0 <= 3 && r.b1 - r.b0 <= 3 ? Object.assign({ I, B }, r) : null;
}
// [deine Wörter, richtige Wörter] an dieser Stelle, ohne Satzzeichen: „borde“ statt „ska“; ['al final', ''] ist zu viel, ['', 'ya'] fehlt
const spotPair = s => [s.I.slice(s.b0, s.b1).map(wordCore).join(' '), s.B.slice(s.a0, s.a1).map(wordCore).join(' ')];
const oneSpot = (input, best) => { const s = spotAt(input, best); return s ? spotPair(s) : null; };
// en oder ett (seit 24.129.0): Ist genau ein Artikel vertauscht und sonst alles richtig, und ist das Nomen dahinter (höchstens ein
// Wort dazwischen, etwa ein Adjektiv) sicher ein ett- oder en-Wort, sagt die Rückmeldung das: „par“ ist ein ett-Wort: ett par.
// Vorher erklärte sie bei „om en par dagar“ die Präposition om, die stimmte.
function svArtWhy(input, best){
  const s = spotAt(input, best);
  if (!s || s.a1 - s.a0 !== 1 || s.b1 - s.b0 !== 1) return '';
  const want = altKey(s.B[s.a0]), typed = altKey(s.I[s.b0]);
  if (![want, typed].every(w => w === 'en' || w === 'ett')) return '';
  for (let k = s.a0 + 1; k < Math.min(s.B.length, s.a0 + 3); k++) {
    const g = svGenus(altKey(s.B[k]));
    if (g) return g === want ? `„${wordCore(s.B[k])}“ ist ein ${want}-Wort: ${want} ${s.B.slice(s.a0 + 1, k + 1).map(wordCore).join(' ')}.` : '';
  }
  return '';
}
// Adjektiv nach är, var, blir … (seit 24.138.0): Ist genau ein Wort anders, die t-Form gegen die Grundform (känt statt känd, stor
// statt stort), und beginnt der Satz mit einem Nomen, dessen Genus zur richtigen Form passt, sagt die Rückmeldung das:
// „området“ ist ein ett-Wort: området … är känt. Passt das Genus des ersten Nomens nicht zur Lösung, ist es nicht das Subjekt
// (Mannen sa att huset är stort), dann keine Zeile. Wie bei svArtWhy ist das Genus nur belegt, nicht geraten.
const SV_COPULA = /^(är|var|blir|blev|blivit|bli|vara|varit|verkar|verkade|känns|kändes)$/;
// Themen, die nur die Stellung prüfen (Verb an zweiter Stelle, Adverb im Nebensatz): Eine falsche Form ist dort ein anderer Fehler
const SV_POS_TRAPS = new Set(['bisats', 'inversion']);
const SV_NP_LEAD = /^(den|det|de|denna|detta|min|mitt|din|ditt|sin|sitt|vår|vårt|er|ert|hans|hennes|deras|dess|hela|samma)$/;
const SV_CLAUSE = /^(att|och|men|eller|för|så|eftersom|när|medan|om|innan|sedan|fast|trots|tills|då|fastän|ifall)$/;
// t-Form eines Adjektivs: känd → känt, glad → glatt, förvånad → förvånat, rädd → rätt, ny → nytt, vit → vitt, öppen → öppet,
// stor → stort, svart → svart
function svTForm(a){
  const syl = (a.match(/[aeiouyåäö]+/g) || []).length;
  if (/dd$/.test(a)) return a.slice(0, -2) + 'tt';
  if (/[aeiouyåäö]d$/.test(a)) return a.slice(0, -1) + (syl === 1 ? 'tt' : 't');
  if (/d$/.test(a)) return a.slice(0, -1) + 't';
  if (/[aeiouyåäö]$/.test(a)) return a + 'tt';
  if (/[aeiouyåäö]t$/.test(a)) return a + 't';
  if (/t$/.test(a)) return a;
  if (/[^aeiouyåäö]en$/.test(a) && syl > 1) return a.slice(0, -1) + 't';
  return a + 't';
}
function svAgreeWhy(input, best){
  const s = spotAt(input, best);
  if (!s || s.a1 - s.a0 !== 1 || s.b1 - s.b0 !== 1 || s.a0 < 2) return '';
  const want = altKey(s.B[s.a0]), typed = altKey(s.I[s.b0]), cop = altKey(s.B[s.a0 - 1]);
  if (!SV_COPULA.test(cop) || want === typed) return '';
  const g = svTForm(typed) === want ? 'ett' : svTForm(want) === typed ? 'en' : '';
  if (!g) return '';
  // Subjekt: das erste Nomen am Satzanfang, davor höchstens Begleiter und schwache Adjektive (Det nya huset), kein Nebensatz bis zum Verb
  for (let k = 0; k < Math.min(3, s.a0 - 1); k++) {
    const w = altKey(s.B[k]), e = lookupWord('sv', w), gk = svGenus(w) || (e && e.l ? svGenus(e.l) : null);
    if (gk) {
      if (gk !== g || s.B.slice(k + 1, s.a0 - 1).some(x => SV_CLAUSE.test(altKey(x)))) return '';
      const n = wordCore(s.B[k]).toLowerCase();
      return `„${n}“ ist ein ${g}-Wort: ${n}${k + 1 < s.a0 - 1 ? ' …' : ''} ${wordCore(s.B[s.a0 - 1])} ${wordCore(s.B[s.a0])}.`;
    }
    if (!SV_NP_LEAD.test(w) && !/a$/.test(w)) return '';
  }
  return '';
}
// Das Alter wie im Deutschen mit „mit“ (seit 26.12.62): „först med trettio“ statt „först vid trettio“ oder „när han var trettio“
const SV_AGE = /^(tio|elva|tolv|tretton|fjorton|femton|sexton|sjutton|arton|nitton|(tjugo|trettio|fyrtio|femtio|sextio|sjuttio|åttio|nittio)(ett|en|två|tre|fyra|fem|sex|sju|åtta|nio)?|hundra)$/;
function svAgeWhy(input, best){
  const I = diffWords(input).map(altKey), B = diffWords(best).map(altKey), k = I.findIndex((w, i) => w === 'med' && SV_AGE.test(I[i + 1] || '') && (!I[i + 2] || I[i + 2] === 'år' || isFunc('sv', I[i + 2])));
  if (k < 0 || B.some((w, i) => w === 'med' && B[i + 1] === I[k + 1]) || !B.some((w, i) => (w === 'vid' || w === 'var' || w === 'som') && String(B[i + 1] || '').startsWith(I[k + 1]))) return '';
  return `Beim Alter steht „vid“, nicht „med“: „vid ${I[k + 1]}“ oder „när … var ${I[k + 1]}“.`;
}
// Lücke falsch beantwortet (seit 24.129.0): die richtige Füllung, die deiner Antwort am nächsten ist (c.best: „om ett par dagar“ zu
// „om en par dagar“), wenn es nicht die erste ist, sonst ''. Sie steht dann in der Lücke und wird vorgelesen; die erste steht als
// „Auch richtig“ darunter. Vorher stand immer die erste da („om några dagar“), und der Unterschied wirkte größer, als er war.
function clozeFix(ex, c){
  if (!ex || ex.type !== 'cloze' || !c || c.result !== 'bad' || c.gaveUp || !c.best) return '';
  const item = itemById(ex.id), cz = clozeOf(ex);
  return item && cz.pos >= 0 && norm(c.best, item.lang) !== norm(cz.gap, item.lang) ? c.best : '';
}
// Tippfehler auf einer Tastatur: zwei Buchstaben vertauscht, ein Nachbarbuchstabe getroffen, ein Buchstabe doppelt oder zu wenig doppelt.
// Nur in einem Wort, nicht am Wortanfang oder in den letzten zwei Buchstaben (Endungen sind Grammatik), nicht im geprüften Wort.
const KB_ROWS = ['qwertyuiopå', 'asdfghjklöä', 'zxcvbnm'];
function kbNear(a, b){
  if (a === b) return true;
  if ('yz'.includes(a) && 'yz'.includes(b)) return true; // deutsche und schwedische Tastatur
  for (let r = 0; r < KB_ROWS.length; r++) {
    const i = KB_ROWS[r].indexOf(a); if (i < 0) continue;
    const near = [KB_ROWS[r][i - 1], KB_ROWS[r][i + 1], (KB_ROWS[r - 1] || '')[i], (KB_ROWS[r - 1] || '')[i + 1], (KB_ROWS[r + 1] || '')[i], (KB_ROWS[r + 1] || '')[i - 1]];
    return near.includes(b);
  }
  return false;
}
function typoKind(x, y){
  if (y.length < 5 || x[0] !== y[0] || x.slice(-2) !== y.slice(-2)) return null;
  if (x.length === y.length) {
    const d = [...x].map((ch, i) => (ch !== y[i] ? i : -1)).filter(i => i >= 0);
    if (d.length === 2 && d[1] === d[0] + 1 && x[d[0]] === y[d[1]] && x[d[1]] === y[d[0]]) return 'swap';
    if (d.length === 1 && kbNear(y[d[0]], x[d[0]])) return 'key';
    return null;
  }
  const [lo, hi] = x.length < y.length ? [x, y] : [y, x];
  if (hi.length !== lo.length + 1) return null;
  for (let i = 0; i < hi.length; i++) {
    if (hi.slice(0, i) + hi.slice(i + 1) === lo) return (hi[i] === hi[i - 1] || hi[i] === hi[i + 1]) ? 'double' : null;
  }
  return null;
}
// Weitere richtige Fassungen, die für jeden übersetzten Satz gelten (nicht im Diktat und nicht bei Lücken):
// Schwedisch: „har“/„hade“ vor dem Supinum darf im Nebensatz fehlen (… att han aldrig fått mejlet).
const HA_SUPINE = new Set(('sett setts träffats träffat ringt ätit fått vetat varit haft gjort sagt kommit gått hört läst skrivit köpt glömt hittat tänkt bott jobbat arbetat pratat ' +
  'flyttat börjat slutat hunnit kunnat velat blivit tagit gett givit sovit druckit sprungit vunnit förlorat missat lärt förstått betalat bokat hänt sålt lovat svarat frågat väntat ' +
  'stannat rest åkt flugit simmat lagat städat tvättat öppnat stängt tappat lämnat skickat mejlat fyllt försökt bestämt hämtat ätits stulits byggts skrivits').split(' '));
const SV_SUB = /^(att|som|om|eftersom|när|innan|förrän|fast|medan|ifall|tills|sedan|varför|vad|vem|hur|vilken|vilket|vilka)$/;
function svHaDrop(ans){
  const w = ans.split(' '), out = [], bare = t => wordCore(t.toLowerCase());
  for (let i = 1; i < w.length - 1; i++) {
    const sup = bare(w[i + 1]);
    // Supinum laut Wörterbuch, auch im Passiv („(Passiv, Supinum)“: att avtalet aldrig godkänts; bis 24.144.1 nur „(Supinum“)
    if (!/^(har|hade)$/i.test(w[i]) || !(HA_SUPINE.has(sup) || /\((?:[^()]*, )?Supinum/.test((lookupWord('sv', sup) || {}).de || ''))) continue;
    // Nebensatz: ein einleitendes Wort davor ohne Satzgrenze dazwischen. Fragewörter am Satzanfang leiten einen Hauptsatz ein (Vad har hänt?).
    for (let j = i - 1; j >= 0; j--) {
      const t = bare(w[j]);
      if (/^(och|men|eller)$/.test(t) || (j < i - 1 && new RegExp(`${rxSet(P_PAUSE)}$`).test(w[j]))) break;
      if (SV_SUB.test(t)) { if (!(j === 0 && /^(varför|vad|vem|hur|vilken|vilket|vilka|sedan)$/.test(t))) out.push(w.slice(0, i).concat(w.slice(i + 1)).join(' ')); break; }
    }
  }
  return out;
}
// müssen = måste oder behöver (seit 24.128.3): Zu jeder Fassung mit „måste“ gilt dieselbe mit „behöver“, wenn der deutsche Satz
// im Präsens „muss“, „musst“, „müssen“ oder „müsst“ sagt („Vi behöver flytta mötet“ für „Wir müssen das Treffen verschieben“).
// Nicht bei Vermutungen (måste ha tappat, måste vara), nicht verneint („muss nicht“ heißt behöver inte, „måste inte“ ist mehrdeutig)
// und nicht bei „musste“ (das wäre behövde). Steht in answersFor, damit Lösung, Rückmeldung und Fehlerart dieselben Fassungen sehen.
const SV_NEED_DE = /\bm(?:uss|usst|üssen|üsst)\b/i;
function svNeed(ans, de){
  if (!SV_NEED_DE.test(de || '') || /\bmusste/i.test(de)) return [];
  const w = String(ans).split(' '), bare = t => wordCore(String(t || '').toLowerCase());
  let hit = false;
  const out = w.map((t, i) => {
    if (bare(t) !== 'måste') return t;
    if (/^(ha|vara)$/.test(bare(w[i + 1])) || [w[i + 1], w[i + 2]].some(x => /^(inte|aldrig)$/.test(bare(x))) || bare(w[i - 1]) === 'inte') return t;
    hit = true;
    return t.replace('måste', 'behöver').replace('Måste', 'Behöver');
  });
  return hit ? [out.join(' ')] : [];
}
// Spanisch: ein betontes Subjektpronomen ist auch richtig, wenn der deutsche Satz dieselbe Person nennt (er, nicht sie; das große
// Sie mitten im Satz ist usted, nicht ella) und die Verbform passt (nicht „Tú estoy“). Wo es stehen darf:
// - am Satzanfang (Yo creo, Tú qué harías): Das streicht norm(); esLeadPro prüft danach die Person. Als Person zählen dort auch
//   Objekt und Possessiv (Mir ist kalt = Yo tengo frío); ohne erkennbares Verb danach entscheidet der deutsche Satz allein,
//   dann nur mit dem Subjekt (ich, du, er …).
// - im Satz vor dem Verb (Creo que él tiene razón, Quiero que tú vengas), nur über no, Objektpronomen und Adverbien hinweg,
//   nicht nach no, Objektpronomen, Artikel oder Präposition (nicht „No tú te preocupes“);
// - direkt nach dem Verb (¿Qué harías tú?, Lo hizo él, ¿Me diría usted …?).
// Personen wie in esConj: 0 yo, 1 tú, 2 él/ella/usted, 3 nosotros, 4 vosotros, 5 ellos/ellas/ustedes.
const ES_PRO_P = { yo:0, tú:1, él:2, ella:2, usted:2, nosotros:3, nosotras:3, vosotros:4, vosotras:4, ellos:5, ellas:5, ustedes:5 };
// Deutsche Wörter je Pronomen: zuerst das Subjekt, danach Objekt und Possessiv (* = auch mit Endung: meine, Ihrem).
// f: Höflichkeitsform, groß geschrieben; s: sie, ihr klein. Am Satzanfang ist beides möglich (Sie kommen = sie oder Sie).
/** @type {Record<string, string[]>} */
const ES_PRO_DE = { yo:['ich', 'mich', 'mir', 'mein*'], tú:['du', 'dich', 'dir', 'dein*'], él:['er', 'ihn', 'ihm'], ella:['s:sie', 's:ihr*'],
  nosotros:['wir', 'uns', 'unser*'], vosotros:['s:ihr', 'euch', 'euer', 'eure*'], ellos:['s:sie', 's:ihnen', 's:ihr*'], usted:['f:sie', 'f:ihnen', 'f:ihr*'],
  ustedes:['f:sie', 's:ihr', 'f:ihnen', 'f:ihr*', 'euch', 'euer', 'eure*'] };
ES_PRO_DE.nosotras = ES_PRO_DE.nosotros; ES_PRO_DE.vosotras = ES_PRO_DE.vosotros; ES_PRO_DE.ellas = ES_PRO_DE.ellos;
// subj: nur das Subjekt (ich, du, er, sie, wir, ihr, Sie). „Sie“ am Satzanfang: mit Verb auf -en (Sie sind, Sie haben) Plural
// oder Höflichkeitsform, sonst sie = ella (Sie ist, Sie kann). Gedankenstriche zählen nicht als Wort (Wo ist Marta? – Sie …).
function esProDe(p, de, subj){
  const toks = String(de || '').split(/\s+/).filter(t => /\p{L}/u.test(t)), forms = (ES_PRO_DE[p] || []).slice(0, subj ? (p === 'ustedes' ? 2 : 1) : undefined);
  return toks.some((tok, i) => {
    const w = wordCore(tok), lw = w.toLowerCase(), start = i === 0 || endsSentence(toks[i - 1]), big = w[0] !== lw[0];
    const pl = /^sind$|(en|rn|ln)$/.test(wordCore(toks[i + 1] || '').toLowerCase());
    return forms.some(x => {
      const [k, f] = x.includes(':') ? x.split(':') : ['', x], form = f.replace('*', '');
      if (!(f.endsWith('*') ? lw.startsWith(form) : lw === form)) return false;
      if (form === 'sie' && start && big) return p === 'ella' ? !pl : pl;
      return k === 'f' ? big : k === 's' ? start || !big : true;
    });
  });
}
// Personen einer spanischen Verbform (Menge von 0 bis 5) oder null, wenn das Wort keine gebeugte Form ist. Grundlage: alle Verben
// des Wörterbuchs (auch fue: ser oder ir). Führt das Wörterbuch das Wort (auch) als Nomen, Adjektiv oder Präposition (casa, nada,
// enferma, para), ist es kein Verb.
let ES_FORM_P = null;
const esVerbBase = l => String(l || '').toLowerCase().replace(/([aeií]r)se$/, '$1');
function esFormAdd(m, inf){ const c = esConj(inf); ES_TENSES.forEach(t => (c[t] || []).forEach((f, k) => { if (f) { if (!m.has(f)) m.set(f, new Set()); m.get(f).add(k); } })); }
function esPersons(w){
  if (!ES_FORM_P) { glossForms(); ES_FORM_P = new Map(); GLOSS_VERBS.es.forEach(v => esFormAdd(ES_FORM_P, esVerbBase(v[0]))); }
  const e = lookupWord('es', w);
  if (e && !e.multi) {
    const l = esVerbBase(e.l);
    if (/[aeií]r$/.test(l)) { const m = new Map(); esFormAdd(m, l); if (m.has(w)) return m.get(w); }
    else return null;
  }
  if (e && e.multi && !String(e.de).split(';').every(x => /\((Präsens|Indefinido|Imperfecto|Futur|Konditional|Subjuntivo)/.test(x))) return null;
  return ES_FORM_P.get(w) || null;
}
// Zwischen Pronomen und Verb: no, Objektpronomen, Adverbien (Cuando yo por fin encontré …, Yo de niño tenía …)
const ES_PRO_SKIP = /^(no|me|te|se|lo|la|le|nos|os|los|las|les|ya|siempre|nunca|jamás|también|tampoco|todavía|aún|solo|casi|apenas|por|fin|a|de|veces|repente|ahora|hoy|ayer|mañana|luego|entonces|sí|\S+mente)$/;
// Davor nicht: no, Objektpronomen, Artikel, Possessiv, Präposition (nicht „No tú te preocupes“, „la nosotros sala“, „de yo niño“)
const ES_PRO_NOT_AFTER = /^(no|me|te|se|lo|la|le|nos|os|los|las|les|el|un|una|unos|unas|mi|mis|tu|tus|su|sus|de|a|en|con|por|para|sin|sobre|entre)$/;
// Verbform nach Stelle i, über no, Objektpronomen und kleine Adverbien hinweg. far (am Satzanfang): auch über bis zu drei
// andere Wörter (Tú qué harías, Yo hace un año dejé de fumar: hace, hay unpersönlich), nicht über einen Nebensatz hinaus.
function esVerbAfter(w, i, far){
  let other = 0;
  for (let j = i; j < w.length; j++) {
    if (ES_PRO_SKIP.test(w[j]) || (far && /^(hace|hacía|hay|había)$/.test(w[j]))) continue;
    if (far && /^(que|cuando|si|porque|aunque|mientras|donde|como|y|o|pero|para|sin)$/.test(w[j])) return null;
    const v = esPersons(w[j]);
    if (v || !far || ++other > 3) return v;
  }
  return null;
}
// Pronomen p an Stelle i im Satz ohne es (Wörter w)
function esProOk(p, w, i, de){
  const k = ES_PRO_P[p];
  if (i === 0) { const v = esVerbAfter(w, 0, true); return esProDe(p, de, !v) && (!v || v.has(k)); }
  if (!esProDe(p, de, true)) return false;
  const before = esPersons(w[i - 1]);
  if (before) return before.has(k);
  if (ES_PRO_NOT_AFTER.test(w[i - 1])) return false;
  const after = esVerbAfter(w, i);
  return !!after && after.has(k);
}
function esProDrop(n, de){
  const w = n.split(' ');
  return w.map((t, i) => {
    if (i === 0 || !(t in ES_PRO_P)) return null;
    const rest = w.slice(0, i).concat(w.slice(i + 1));
    return esProOk(t, rest, i, de) ? rest.join(' ') : null;
  }).filter(Boolean);
}
// Am Satzanfang hat norm() das Pronomen gestrichen. Passt es nicht (Tú estoy cansado, Ella es … zu „Er ist …“), zählt die Antwort
// mit Pronomen: Rückgabe die Antwort samt Pronomen, sonst ''.
function esLeadPro(input, n, de){
  const full = norm(input, 'es', true);
  if (full === n) return '';
  return esProOk(full.split(' ')[0], n.split(' '), 0, de) ? '' : full;
}
// Spanisch: Reflexivpronomen vergessen (quedamos statt nos quedamos). Reflexiv ist das Verb, wenn das Wörterbuch die Form unter
// einer Grundform auf -se führt; bei nos, os und te muss zudem die Person passen (nos llamó = er rief uns an, nicht reflexiv).
// Bei diesen Verben heißt die Form ohne Pronomen etwas anderes: [mit Pronomen, ohne Pronomen]. Sonst die Bedeutung aus dem Wörterbuch.
const ES_REFL = { quedar:['bleiben', 'sich verabreden oder übrig sein'], acordar:['sich erinnern', 'vereinbaren'], parecer:['ähneln', 'scheinen'],
  llamar:['heißen', 'rufen, anrufen'], dormir:['einschlafen', 'schlafen'], despedir:['sich verabschieden', 'entlassen'], negar:['sich weigern', 'leugnen'],
  levantar:['aufstehen', 'hochheben'], acostar:['schlafen gehen', 'ins Bett bringen'], poner:['sich anziehen, werden', 'legen, stellen'],
  volver:['werden, sich umdrehen', 'zurückkommen'], encontrar:['sich befinden, sich fühlen', 'finden'], llevar:['mitnehmen, sich verstehen', 'tragen, bringen'],
  fijar:['bemerken, achten auf', 'befestigen, festlegen'], casar:['heiraten', 'trauen'], ir:['weggehen', 'gehen, fahren'], marchar:['weggehen', 'marschieren'],
  preguntar:['sich fragen', 'fragen'], conocer:['sich (gegenseitig) kennenlernen', 'jemanden kennen oder kennenlernen'] };
// „ya no“ und „todavía no“ verwechselt (seit 24.131.0): „Ya no he tenido tiempo“ heißt „Ich hatte keine Zeit mehr“. Nur, wenn deine
// Antwort das eine hat und die Lösung das andere; todavía und aún auch hinter dem Verb (No he tenido tiempo todavía).
function esYaNoWhy(input, solution){
  const t = ' ' + deacc(norm(input, 'es')) + ' ', s = ' ' + deacc(norm(solution, 'es')) + ' ';
  const ya = x => / ya no /.test(x), still = x => / (todavia|aun) no /.test(x) || / no .*\b(todavia|aun) /.test(x);
  if (ya(t) && !still(t) && still(s) && !ya(s)) return '„ya no“ heißt „nicht mehr“; „noch nicht“ ist todavía no oder aún no.';
  if (still(t) && !ya(t) && ya(s) && !still(s)) return '„todavía no“ heißt „noch nicht“; „nicht mehr“ ist ya no.';
  return '';
}
function esReflexWhy(input, solution){
  const s = norm(solution, 'es').split(' '), t = norm(input, 'es').split(' ');
  for (let i = 0; i < s.length - 1; i++) {
    const p = s[i], v = s[i + 1];
    if (!/^(me|te|se|nos|os)$/.test(p) || t.includes(p) || !t.includes(v)) continue;
    if ((p === 'nos' && !/mos$/.test(v)) || (p === 'os' && !/is$/.test(v)) || (p === 'te' && !/(s|ste)$/.test(v))) continue;
    const l = (lookupWord('es', v) || {}).l || '';
    if (!/[aeií]rse$/.test(l)) continue;
    const base = l.slice(0, -2), pair = ES_REFL[deacc(base)];
    const mean = pair ? pair[0] : ((lookupWord('es', l) || {}).de || '').split(/[;(]/)[0].trim();
    return `„${p}“ fehlt: ${l}${mean ? ` = ${mean}` : ''}; ${pair ? `${base} allein heißt meist ${pair[1]}` : 'hier gehört das Pronomen dazu'}.`;
  }
  return '';
}
// Spanisch, si-Satz: Subjuntivo und Konditional am falschen Platz (si no lloviera, diéramos un paseo; si tendría tiempo).
// Nur dasselbe Verb wie in der Lösung, in derselben Person, sonst keine Behauptung. Formen ohne Akzente je Person aus
// esCondForms, esCondParse und esPastSubjForms (verbformen.js); Konditional erkannt an der Form selbst (quería ist Imperfecto, querría Konditional).
// hubiera, quisiera, pudiera, debiera gehen im Hauptsatz auch: dort kein Hinweis.
// Feste Verbindungen: ein anderes Verb als das der Verbindung (göra statt fatta ett beslut, hacer statt cometer un error). pairs:
// [getippt, erwartet]; das erwartete Wort steht in der Lücke. Nur, wenn das Getippte ein Verb ist, das das Wörterbuch kennt (sonst
// eher ein Tippfehler oder ein ganz anderer Satz). Die Verbindung steht vorn in der Erklärung: „fatta ett beslut = …“. Rückgabe: die
// Grundform des falschen Verbs oder ''. Nur zum Einordnen (Fehler des Themas); was es heißt, zeigt der Vergleich.
function kollokVerb(lang, item, pairs){
  if (!item || item.trap !== 'kollok') return '';
  const m = /^(.+?) = /.exec(item.note || '');
  if (!m) return '';
  glossForms();
  const verbs = new Set(GLOSS_VERBS[lang].map(v => v[0]));
  const base = w => String(w).toLowerCase().replace(/([aeií]r)se$/, '$1');
  const lem = w => { const e = lookupWord(lang, w); return e && !e.multi ? base(e.l || punctKey(w)) : ''; };
  const words = m[1].trim().split(/\s+/), verb = words.find(w => verbs.has(base(w)));
  if (!verb) return '';
  const gap = item.gap.split(/\s+/).map(w => punctKey(w).toLowerCase());
  // Verben, die auch richtig sind (ta ett beslut neben fatta ett beslut): nur in falscher Form, kein falsches Verb
  const ok = new Set([base(verb)].concat((item.gapAlts || []).flatMap(g => g.split(/\s+/).map(lem))));
  for (const [x, w] of pairs) {
    if (!gap.includes(punctKey(w).toLowerCase())) continue;
    const lx = lem(x);
    if (!lx || ok.has(lx) || !verbs.has(lx)) continue;
    return lx;
  }
  return '';
}
function esCondWhy(input, solution){
  const s = norm(solution, 'es').split(' '), t = norm(input, 'es').split(' '), S = s.map(deacc), T = t.map(deacc);
  const si = S.indexOf('si');
  if (si < 0) return '';
  // Zählt, nicht nur „kommt vor“: In „Si fuera rico, fuera feliz“ steht fuera einmal zu viel; in „Si fuera rico, estaría feliz“ nicht
  const more = (x, A, B) => A.filter(y => y === x).length > B.filter(y => y === x).length;
  // In der Lösung Konditional, bei dir dasselbe Verb auf -ra oder -se
  for (const w of s) {
    const c = esCondParse(w);
    if (!c || !more(deacc(w), S, T) || ['haber', 'querer', 'poder', 'deber'].includes(c.inf)) continue;
    const f = esPastSubjForms(c.inf), k = T.findIndex(x => (x === f[c.p] || x === f[c.p + 6]) && more(x, T, S));
    if (k >= 0) return `„${t[k]}“ ist Subjuntivo, hier steht der Konditional: ${w}. Die Form auf -ra statt des Konditionals ist nur regional üblich (allgemein nur hubiera, quisiera, debiera).`;
  }
  // Bei dir Konditional, in der Lösung dasselbe Verb im Subjuntivo, beide im si-Satz selbst (höchstens zwei Wörter nach si: si no lloviera,
  // si me lo dijeras). Sonst wäre „habría cogido“ neben der Fassung „hubiera cogido“ ein Fehler.
  const tsi = T.indexOf('si');
  for (let k = tsi + 1; tsi >= 0 && k <= tsi + 3 && k < t.length; k++) {
    const u = t[k], c = esCondParse(u);
    if (!c || !more(deacc(u), T, S)) continue;
    const f = esPastSubjForms(c.inf), i = S.findIndex((x, j) => j > si && j - si <= 3 && (x === f[c.p] || x === f[c.p + 6]) && more(x, S, T));
    if (i >= 0) return `„${u}“ ist Konditional. Nach si steht der Subjuntivo: ${s.slice(si, i + 1).join(' ')}.`;
  }
  return '';
}
function judgeX(input, answers, lang, opt){
  const o = Object.assign({ equiv:true, typo:true, protect:[] }, opt || {});
  let n = norm(input, lang);
  if (!n) return null;
  const E = t => (o.equiv ? equiv(t, lang) : t);
  // Pronomen am Satzanfang, das nicht passt (Tú estoy cansado): Es zählt mit, gilt also nur, wenn eine Lösung genau so beginnt
  const lead = lang === 'es' && o.de && o.equiv ? esLeadPro(input, n, o.de) : '';
  if (lead) {
    if (answers.some(a => E(norm(a, lang, true)) === E(lead))) return { res:'ok' };
    n = lead;
  }
  const ne = E(n);
  if (answers.some(a => norm(a, lang) === n || E(norm(a, lang)) === ne)) return { res:'ok' };
  if (o.de && o.equiv) {
    if (lang === 'sv' && answers.some(a => svHaDrop(a).some(v => E(norm(v, lang)) === ne))) return { res:'ok' };
    if (lang === 'es' && esProDrop(n, o.de).some(v => answers.some(a => E(norm(a, lang)) === E(v)))) return { res:'ok' };
  }
  if (answers.some(a => deacc(E(norm(a, lang))) === deacc(ne))) return { res:'near', why:{ kind:'accent' } };
  // „Tu eres …“: das Pronomen tú ohne Akzent. Fast richtig wie jeder fehlende Akzent (norm lässt „tu“ stehen, es ist sonst das Possessiv).
  if (lang === 'es' && /^tu /.test(n) && answers.some(a => E(norm(a, lang)) === E(norm(String(input).replace(/(^|[¿¡\s])tu(?=\s)/i, '$1tú'), lang)))) return { res:'near', why:{ kind:'accent' } };
  // Schwedisch: alles stimmt, nur zusammen oder getrennt ist falsch (till sammans, hem ifrån). Fast richtig wie ein Tippfehler (seit 26.12.75)
  if (o.typo && lang === 'sv') for (const ans of answers) {
    const B = norm(ans, lang).split(' '), A = n.split(' '); if (A.join('') !== B.join('')) continue;
    let i = 0; while (A[i] === B[i]) i++;
    let a = i + 1, b = i + 1; const len = (L, k) => L.slice(i, k).join('').length;
    while (len(A, a) !== len(B, b)) if (len(A, a) < len(B, b)) a++; else b++;
    return { res:'near', why:{ kind:'soft', text:`${b > i + 1 ? 'Getrennt geschrieben' : 'Zusammengeschrieben'}: ‹${B.slice(i, b).join(' ')}›.` } };
  }
  if (o.typo) {
    const protect = new Set(o.protect.flatMap(p => deacc(norm(p, lang)).split(' ')));
    const A = deacc(ne).split(' ');
    for (const ans of answers) {
      const B = deacc(E(norm(ans, lang))).split(' ');
      if (A.length !== B.length) continue;
      const diff = A.map((w, i) => (w !== B[i] ? i : -1)).filter(i => i >= 0);
      if (diff.length !== 1 || protect.has(B[diff[0]])) continue;
      const k = typoKind(A[diff[0]], B[diff[0]]);
      if (k) {
        const typed = n.split(' ')[diff[0]] || A[diff[0]], want = (norm(ans, lang).split(' ')[diff[0]]) || B[diff[0]];
        return { res:'near', why:{ kind:'typo', typed, want } };
      }
    }
  }
  return { res:'bad' };
}
// Wort der Lösung, bei dem nur Punkte oder Akzente fehlten: die betroffenen Buchstaben hervorgehoben (sv‹å›r), sonst das ganze Wort
function nearHtml(w, typed){
  const m = wordParts(w), a = [...m.core], t = [...wordCore(String(typed || '').toLowerCase())];
  const inner = a.length === t.length ? a.map((ch, i) => (ch.toLowerCase() === t[i] ? esc(ch) : `<b>${esc(ch)}</b>`)).join('') : `<b>${esc(m.core)}</b>`;
  return `<span class="w-near" data-a="lookup" data-w="${esc(m.core)}">${esc(m.pre)}${inner}${esc(m.post)}</span>`;
}
function diffHtml(target, typed, lang){
  const T = String(target).split(/\s+/).filter(Boolean);
  const tb = T.map(w => deacc(norm(w, lang))), te = T.map(w => norm(w, lang));
  // Zusammengeschrieben wie „imorgon“ zählt wie „i morgon“ (norm macht beides gleich): getippte Form an die Lösung anpassen
  const Y = [];
  norm(typed, lang).split(' ').filter(Boolean).forEach(y => { const k = tb.findIndex((w, i) => w && tb[i + 1] && w + tb[i + 1] === deacc(y)); if (k >= 0) Y.push(te[k], te[k + 1]); else Y.push(y); });
  const yb = Y.map(deacc);
  const idx = tb.map((w, i) => (w ? i : -1)).filter(i => i >= 0);
  const m = idx.length;
  /** @type {string[]} */
  const st = T.map((_, k) => (tb[k] ? 'miss' : 'ok'));
  let hit = 0; const mine = {};
  // Gleich viele Paare: lieber das genau gleiche Wort als eines, das nur ohne Akzente gleich ist (seit 24.138.0). In „Sedan jag bor
  // här har jag …“ stand „har“ der Lösung sonst bei „här“ und war gelb, als fehlte ein Akzent.
  lcsPairsW(idx.length, yb.length, (i, j) => (tb[idx[i]] !== yb[j] ? 0 : te[idx[i]] === Y[j] ? 1001 : 1000)).forEach(([i, j]) => { st[idx[i]] = te[idx[i]] === Y[j] ? 'ok' : 'near'; mine[idx[i]] = Y[j]; if (st[idx[i]] === 'ok') hit++; });
  return { html:T.map((w, k) => st[k] === 'near' ? nearHtml(w, mine[k]) : `<span class="w-${st[k]}" data-a="lookup" data-w="${esc(wordCore(w))}">${esc(w)}</span>`).join(' '), score:m ? hit / m : 0 };
}
// Kommt die Wortfolge pat (mit * als beliebigem Wort) zusammenhängend in den Wörtern t vor?
// Wie oft eine Wortfolge in einer Wortliste vorkommt (Wörter wie aus norm)
function seqCount(t, pat){
  let n = 0;
  for (let i = 0; i + pat.length <= t.length; i++) if (pat.every((p, k) => t[i + k] === p)) n++;
  return n;
}
function seqIn(t, pat){
  for (let i = 0; i + pat.length <= t.length; i++) if (pat.every((p, k) => p === '*' || deacc(t[i + k]) === deacc(p))) return true;
  return false;
}
// Was bei dieser Aufgabe streng geprüft wird: das Lückenwort, die ausgeschriebene Uhrzeit, das Schlüsselwort der Grammatik
function judgeOpts(ex){
  if (ex.type === 'cloze') return { equiv:false, typo:false };
  if (ex.type === 'gen') {
    const d = ex.data;
    if (d.gap || d.kind === 'time') return { equiv:false, typo:false };
    return { protect:(d.key || []).concat(ex.gen === 'np' ? (d.answers[0] || '').split(' ') : []), de:d.deLine || (d.kind ? '' : d.prompt) || '' };
  }
  const item = ex.id ? itemById(ex.id) : null;
  return { protect:item ? (item.gapAlts.length ? item.gapAlts : item.gap ? [item.gap] : []) : [], de:item ? item.de : '' };
}
// Der geprüfte Teil einer Aufgabe: Lückenwort, Schlüsselwort der Grammatik oder die knifflige Stelle im Satz
function testedPart(ex){
  if (ex.type === 'gen') { const d = ex.data; return d.gap || d.kind === 'time' ? d.answers : (d.key || []); }
  if (ex.sp) return clozeOf(ex).ok;
  const it = ex.id ? itemById(ex.id) : null;
  return it ? (it.gapAlts.length ? it.gapAlts : it.gap ? [it.gap] : []) : [];
}
// Norm einer Aufgabe bei Sätzen mit markierten Formen (Perfecto/Indefinido): 'es' = wie in Spanien, 'la' = wie in Lateinamerika.
// Je Aufgabe ausgelost, sobald sie dran ist (prepCur), und mit der Aufgabe gespeichert; die Wiederholung übernimmt sie.
// Nur Übersetzen und Lücke: Diktat und Nachsprechen prüfen den gehörten Satz.
// Sätze, in denen Lateinamerika beides zulässt (Erfahrung, Andauerndes: nur LA-Formen markiert), fragen immer „wie in Spanien“:
// Dort änderte „wie in Lateinamerika“ nichts, und ein Hinweis, der oft folgenlos bleibt, wird überlesen (Bewertung vom 27.11.).
// Erzeugte Aufgaben mit Norm (seit 24.165.0: Umbauen „Hoy …“): data.norm, data.other (Fassungen der anderen Norm), data.nf (die Formen)
function exNorm(ex){
  if (ex && ex.type === 'gen') return (ex.data && ex.data.norm) || '';
  if (!ex || !ex.id || !['free', 'cloze'].includes(ex.type)) return '';
  const item = itemById(ex.id);
  if (!item || !item.norms) return '';
  if (!Object.values(item.norms).includes('es')) ex.norm = 'es';
  else if (ex.norm !== 'es' && ex.norm !== 'la') ex.norm = Math.random() < 0.5 ? 'es' : 'la';
  return ex.norm;
}
const otherNorm = ex => ({ es:'la', la:'es' })[exNorm(ex)] || '';
// Norm eines Satzes oder einer Lückenform: die der markierten Form, die er enthält ('' = beide oder keine Markierung)
function normOf(item, text){
  if (!item || !item.norms) return '';
  const t = ' ' + norm(text, item.lang) + ' ', hit = new Set(Object.keys(item.norms).filter(k => t.includes(' ' + k + ' ')).map(k => item.norms[k]));
  return hit.size === 1 ? [...hit][0] : '';
}
// Lückensatz: bei „wie in Lateinamerika“ und einem Zielsatz in spanischer Form der erste Satz dieser Norm mit seiner Form als Lücke,
// damit der Rest des Satzes passt (Hoy ___ con mi socio y cancelé dos reuniones, nicht „… y he cancelado“).
// ok: Lückenformen, die gelten; other: die Formen der anderen Norm (fast richtig).
// pos: Stelle der Lücke. Im Satz der anderen Norm dort, wo sie im Zielsatz steht (gleicher Anfang), sonst das erste Vorkommen.
function clozeOf(ex){
  if (ex.sp) { const g = ex.sp.g, f = againFills(itemById(ex.id), ex.sp.q); return { target:ex.sp.q.replace('___', () => g), gap:g, pos:ex.sp.q.indexOf('___'), ok:g ? [g].concat(f.filter(x => x !== g)) : f, other:[] }; }
  const item = itemById(ex.id), n = exNorm(ex), o = otherNorm(ex);
  let target = item.target, gap = item.gap, pos = gapPos(target, gap);
  if (n && normOf(item, target) === o) {
    const pre = pos >= 0 ? item.target.slice(0, pos) : null;
    for (const a of item.alts) {
      const g = normOf(item, a) === n && item.gapAlts.find(x => normOf(item, x) === n && gapPos(a, x) >= 0);
      if (g) { target = a; gap = g; pos = pre != null && a.startsWith(pre + g) ? pre.length : gapPos(a, g); break; }
    }
  }
  const forms = [gap].concat(item.gapAlts.filter(x => x !== gap));
  return { target, gap, pos, ok:forms.filter(x => !o || normOf(item, x) !== o), other:o ? forms.filter(x => normOf(item, x) === o) : [] };
}
// Übersetzen: Steht ein richtiger geprüfter Teil in deiner Antwort („habría cogido“), kommt die Lösung aus den Fassungen mit genau
// diesem Teil (seit 24.131.0). Vorher zeigte sie die nächste Fassung überhaupt („más temprano … habría tomado“) und sagte zugleich
// „Der knifflige Teil stimmt: „habría cogido““ und „„cogido“ statt „tomado““. Gezählt wie bei keyOk: so oft wie in der Fassung.
function keyAnswers(ex, input, lang){
  const all = answersFor(ex), item = ex.type === 'free' && ex.id ? itemById(ex.id) : null;
  if (!item || !item.gapAlts || item.gapAlts.length < 2) return all;
  const o = otherNorm(ex), words = x => norm(x, lang).split(' ').filter(Boolean), mine = words(input);
  // Längere Füllung zuerst: In „desde hace tres años que …“ stecken „desde hace“ und „hace“; die Lösung soll „desde hace“ haben
  const keys = item.gapAlts.filter(g => !(o && normOf(item, g) === o) && seqCount(mine, words(g)) > 0).map(words).sort((x, y) => y.length - x.length);
  for (const k of keys) {
    const pick = all.filter(a => { const n = seqCount(words(a), k); return n > 0 && seqCount(mine, k) >= n; });
    if (pick.length) return pick;
  }
  return all;
}
function answersFor(ex){
  if (ex.type === 'gen') return ex.data.answers;
  const item = itemById(ex.id);
  const st = stOf(item.id), o = otherNorm(ex), keep = x => !o || normOf(item, x) !== o;
  if (ex.sp) return clozeOf(ex).ok;
  if (ex.type === 'cloze') return (item.gapAlts.length ? clozeOf(ex).ok : [item.gap]).concat(((st && st.gapAlts) || []).filter(keep));
  const list = [item.target].concat(item.alts, (st && st.alts) || []).filter(keep);
  if (ex.type !== 'free' || item.lang !== 'sv') return list;
  return [...new Set(list.concat(list.flatMap(a => svNeed(a, item.de))))];
}
// Zielsatz einer Aufgabe in der gefragten Norm: Lücke im Satz dieser Norm (clozeOf), Übersetzen mit der ersten Fassung dieser
// Norm, sonst der Zielsatz. Für Lösung, Vorlesen und die Liste am Rundenende (bis 24.107 dort immer der Zielsatz, bei
// „wie in Lateinamerika“ also das Perfecto aus Spanien).
function taskTarget(ex){
  const item = ex && ex.id ? itemById(ex.id) : null;
  if (!item) return '';
  if (ex.type === 'cloze') return clozeOf(ex).target;
  if (ex.type === 'free' && otherNorm(ex) && normOf(item, item.target) === otherNorm(ex)) return answersFor(ex)[0] || item.target;
  return item.target;
}
// Die Fassungen der anderen Norm: richtiges Spanisch, aber nicht gefragt
function otherAnswers(ex){
  const o = otherNorm(ex);
  if (!o) return [];
  if (ex.type === 'gen') return ex.data.other || [];
  const item = itemById(ex.id);
  return ex.type === 'cloze' ? clozeOf(ex).other : [item.target].concat(item.alts).filter(x => normOf(item, x) === o);
}
// Rückmeldung, wenn die Form der anderen Norm kam
// Signalwort aus dem Satz, das der Lücke am nächsten steht, davor bevorzugt: Gelernt wird, was man am Satz bemerkt, nicht die allgemeine Regel.
/** @type {any[][]} */
const NORM_CUES = [
  ['gehört zu heute', ['esta mañana', 'esta tarde', 'esta noche', 'este mediodía', 'hace un rato', 'hace un momento', 'hace una hora', 'hace media hora', 'hace unos minutos']],
  // hoy hier, nicht bei „gehört zu heute“ (das wäre ein Zirkel)
  ['läuft noch', ['hoy', 'esta semana', 'este mes', 'este año', 'este verano', 'este invierno', 'este trimestre', 'últimamente']],
  ['reicht bis jetzt', ['ya', 'todavía no', 'aún no', 'nunca', 'jamás', 'alguna vez', 'en toda mi vida', 'en mi vida', 'desde que', 'cuántas veces']]
];
function normCue(sentence, forms){
  const s = String(sentence || ''), low = s.toLowerCase(), L = 'a-zà-öø-ÿ';
  const at = forms.map(f => gapPos(s, f)).filter(i => i >= 0).sort((a, b) => a - b)[0];
  if (at == null) return null;
  let best = null;
  NORM_CUES.forEach(([why, cues]) => cues.forEach(cue => {
    const re = new RegExp(`(?<![${L}])${cue}(?![${L}])`, 'g');
    for (let m; (m = re.exec(low));) {
      const d = m.index < at ? at - (m.index + cue.length) : m.index - at + 10;
      if (!best || d < best.d) best = { d, cue:s.slice(m.index, m.index + cue.length), why };
    }
  }));
  return best;
}
const NORM_NAME = { es:'Spanien', la:'Lateinamerika' };
// Ein Satz Begründung zum Formenpaar in der Rückmeldung, mit dem Signalwort aus dem Satz
function normReason(ex, c){
  const gen = ex.type === 'gen' ? ex.data : null, item = gen ? null : itemById(ex.id), cz = ex.type === 'cloze' ? clozeOf(ex) : null;
  const cue = gen ? normCue(gen.full, [gen.nf.want]) : cz ? normCue(cz.target, [cz.gap]) : normCue(c.best || item.target, item.gapAlts);
  if (c.why.norm === 'es') return cue ? `‹${cue.cue}› ${cue.why}, darum in Spanien Perfecto.` : 'Der Zeitraum reicht bis jetzt, darum in Spanien Perfecto.';
  return `In Lateinamerika steht für Abgeschlossenes meist Indefinido${cue ? `, auch mit ‹${cue.cue}›` : ''}.`;
}
// Die beiden Formen nebeneinander: gefragt (Norm der Aufgabe) und deine (andere Norm). Bei der Lücke deine Eingabe,
// beim Übersetzen die markierte Form aus deinem Satz und die passende aus der gezeigten Lösung.
function normForms(ex, c){
  if (ex.type === 'gen') { const f = ex.data.nf, inp = ' ' + norm(c.input || '', 'es') + ' '; return { want:f.want, mine:inp.includes(' ' + norm(f.mine, 'es') + ' ') ? f.mine : '' }; }
  const item = itemById(ex.id), o = otherNorm(ex);
  if (ex.type === 'cloze') return { want:clozeOf(ex).gap, mine:String(c.input || '').trim() };
  const has = t => x => (' ' + norm(t || '', item.lang) + ' ').includes(' ' + norm(x, item.lang) + ' ');
  return { want:item.gapAlts.find(x => normOf(item, x) !== o && has(c.best || item.target)(x)) || '', mine:item.gapAlts.find(x => normOf(item, x) === o && has(c.input)(x)) || '' };
}
const NORM_LABEL = { es:'wie in Spanien', la:'wie in Lateinamerika' };
// Autokorrektur und Wischtippen (seit 24.155.0): Die Tastatur setzt ein echtes Wort ein, das anfängt und aufhört wie das gemeinte
// (corrupción statt construcción, gömmer statt glömmer). Erkennen lässt sich das nicht sicher, darum wertet die App nicht gleich:
// Ist das die einzige andere Stelle, ein Wort aus dem Wörterbuch mit anderer Grundform, nicht im geprüften Teil, und passt seine
// Bedeutung nicht zur Aufgabe, steht es mit seiner Bedeutung da, und du änderst es oder lässt so prüfen. Einmal je Aufgabe.
// Die Lösung bleibt verborgen; zögert die App bei einem echten Fehler, erfährst du nur, welches Wort nicht passt.
const DE_STOP = new Set(('der die das des dem den ein eine einen einem einer eines und oder aber auch nicht kein keine keinen ist sind war waren hat haben ' +
  'hatte wird werden mit von für auf aus bei nach über unter vor zu zum zur im in am an als wie wenn dass ich du er sie es wir ihr man sich mich dich ' +
  'uns euch mein dein sein was wer noch schon sehr nur mehr doch so da hier dort').split(' '));
// Bedeutung eines einzelnen Wortes ohne Zusätze in Klammern; nichts, wenn das Wort fehlt oder mehrdeutig ist
function spotMeaning(lang, w){
  if (!w || /\s/.test(w)) return '';
  const e = lookupWord(lang, w);
  return e && !e.multi && e.de ? String(e.de).split(';')[0].replace(/\s*\([^()]*\)/g, '').trim() : '';
}
const deStem = w => { const v = w.length > 6 && w.startsWith('ge') ? w.slice(2) : w; return v.length > 5 ? v.slice(0, -2) : v; };
const deWords = t => String(t || '').toLowerCase().replace(/\([^()]*\)/g, ' ').split(/[^\p{L}]+/u).filter(w => w.length >= 3 && !DE_STOP.has(w)).map(deStem);
function meaningFits(gloss, de){
  const G = deWords(gloss), D = deWords(de);
  return G.some(g => D.some(d => g.startsWith(d) || d.startsWith(g)));
}
function slipSuspect(ex, input, lang){
  const d = ex.type === 'gen' ? ex.data : null;
  if (ex.type !== 'free' && !(d && !d.gap && !['spot', 'genus', 'time', 'pair'].includes(d.kind))) return null;
  const best = closest(input, keyAnswers(ex, input, lang), lang, ex.type === 'free'), s = oneSpot(input, best);
  if (!s || !s[0] || !s[1] || /\s/.test(s[0] + s[1])) return null;
  const [x, y] = s, a = deacc(x.toLowerCase()), b = deacc(y.toLowerCase());
  if (a === b || a.length < 4 || b.length < 4 || a[0] !== b[0] || a.slice(-1) !== b.slice(-1)) return null;
  const wx = lookupWord(lang, x), wy = lookupWord(lang, y), known = !!(wx && wx.de && !wx.multi);
  const lemY = deacc(String((wy && wy.l) || y).toLowerCase());
  // Dieselbe Grundform (vengo statt vienes): eine Formfrage, kein fremdes Wort
  if (known && deacc(String(wx.l || x).toLowerCase()) === lemY) return null;
  // Kennt das Wörterbuch das Wort nicht (seit 24.156.0; es hat je Sprache rund 4700 Einträge, contratación fehlt), zögert die App
  // ohne Bedeutung, aber strenger: mindestens zwei Änderungen (eine ist ein Tippfehler) und kein gemeinsamer Wortanfang über die
  // halbe Länge mit dem gemeinten Wort oder seiner Grundform (pongó für puso: ein Versuch mit poner, kein fremdes Wort)
  if (!known) {
    const pre = (u, v) => { let k = 0; while (k < u.length && k < v.length && u[k] === v[k]) k++; return k; };
    const same = v => pre(a, v) * 2 >= Math.min(a.length, v.length);
    if (a.length < 5 || b.length < 5 || lev(a, b) < 2 || same(b) || same(lemY)) return null;
  }
  // Im geprüften Teil wäre schon der Hinweis die halbe Lösung
  const nw = t => norm(t, lang).split(' ').map(deacc), yn = deacc(norm(y, lang));
  const item = ex.type === 'free' ? itemById(ex.id) : null;
  const tested = item ? item.gapAlts.concat(item.gap ? [item.gap] : []) : [].concat(d.key || [], (d.pos || []).filter(w => w !== '*'), (d.parts || []).flatMap(p => p.s));
  if (tested.some(t => nw(t).includes(yn))) return null;
  // Umbauen: Steht das Wort im Ausgangssatz, ist es abgeschrieben, nicht ersetzt
  if (d && d.src && nw(d.src).includes(deacc(norm(x, lang)))) return null;
  // Passt die Bedeutung zur Aufgabe (obra für „Bau“), ist es eine Wortwahl
  const de = item ? item.de : d && d.kind !== 'trans' ? d.deLine || d.prompt : '';
  if (known && de && meaningFits(wx.de, de)) return null;
  return { typed:x, mean:known ? spotMeaning(lang, x) : '' };
}
// Aufgabe mit fester Auswahl (d.among: ser oder estar, por oder para, den/det/de; seit 26.12.41 steht sie grau in der Lücke): Steht
// etwas ganz anderes in der Lücke, ist die Frage noch nicht beantwortet. Dann fragt die App einmal nach, statt zu werten (seit
// 26.12.40, Screenshot vom 26.12.: „Pablo se ve muy guapo“ ist gutes Spanisch, galt aber als falsch). Eine Form der Auswahl,
// auch eine falsche oder vertippte, ist eine Antwort und wird gewertet. d.also: was im Satz auch richtig wäre. Lücken aus der
// Satzbank mit dem Hinweis „ser/estar“ oder „por/para“ (gapChoice) verhalten sich genauso.
const gapChoice = item => (item.hint.includes('/') ? item.hint.replace(/[()]/g, '').split('/').map(x => x.trim()) : []);
function offChoice(ex, input, lang){
  const g = ex.type === 'gen' ? ex.data : null, own = ex.type === 'cloze' && !ex.sp ? gapChoice(itemById(ex.id)) : [];
  const d = g || { gap:true, among:own.length ? own : null };
  if (!d.gap || !d.among) return null;
  const n = t => deacc(norm(t, lang)), w = n(input), W = w.split(' ');
  const forms = d.among.flatMap(a => (lang === 'es' && IRR_ES[a] && /^(ser|estar)$/.test(a) ? [a, a === 'ser' ? 'sido' : 'estado'].concat(TENSES_ES.flatMap(t => [0, 1, 2, 3, 4].map(p => conjugate(a, t.id, p)))) : [a])).map(n);
  if (!w || forms.some(f => f === w || W.includes(f) || (lev(f, w) <= 1 && w.length > 1) || (f.length > 3 && w.startsWith(f.slice(0, 3))))) return null;
  return { among:d.among, typed:String(input).trim(), also:(d.also || []).some(a => n(a) === w) };
}
// Das verdächtige Wort im Eingabefeld markieren: Antippen, dann gleich überschreiben (oder neu wischen)
function selectSlip(){
  const box = $('#answer'), h = S.run && S.run.cur && S.run.cur.hesit;
  if (!box || !h) return;
  const v = box.value, low = v.toLowerCase(), w = h.typed.toLowerCase(), isL = ch => !!ch && /\p{L}/u.test(ch);
  for (let i = low.indexOf(w); i >= 0; i = low.indexOf(w, i + 1)) {
    if (!isL(v[i - 1]) && !isL(v[i + w.length])) { box.focus(); box.setSelectionRange(i, i + w.length); return; }
  }
}
// Zählerstand für die spätere Durchsicht (IDEEN.md, „Nach echter Nutzung nachstellen“): gezögert, danach richtig, unverändert geprüft; „Vertippt“
function slipCount(k){ DB.used = DB.used || {}; const v = DB.used.slips = DB.used.slips || { hes:0, fixed:0, same:0, slip:0 }; v[k] = (v[k] || 0) + 1; }
function check(){
  const r = S.run, ex = r.queue[r.idx], c = r.cur;
  if (!c || c.state !== 'answer') return;
  if (ex.type === 'tiles') {
    const item = itemById(ex.id);
    const built = ex.picked.map(i => ex.pool.find(p => p.i === i).t.toLowerCase()).join(' ');
    const keys = [item.target].concat(item.alts).map(tileKey).concat((stOf(item.id) && stOf(item.id).tileAlts) || []);
    c.result = keys.includes(built) ? 'ok' : 'bad'; markSeen(c, item.id);
    c.input = ex.picked.map(i => ex.pool.find(p => p.i === i).t).join(' ');
  } else if (ex.type === 'dict') {
    // Diktat: Es zählt, was zu hören war. Alternativen (andere Wortstellung, Synonyme) sind hier falsch gehört (part_dict.js).
    const box = $('#answer'); c.input = box ? box.value : c.input;
    if (!dictCheck(r, ex, c)) return;
  } else if (ex.type === 'gen' && ex.data.kind === 'spot') {
    // Zweiter Schritt bei „Fehler finden“: die richtige Form zur gefundenen Stelle (oder der ganze verbesserte Satz)
    const box = $('#answer'); c.input = box ? box.value : c.input;
    if (!c.fixing || !c.input.trim()) return;
    const d = ex.data, j = judgeX(c.input, d.fix, r.lang, { equiv:false, typo:false }), whole = judgeX(c.input, [d.full], r.lang, { typo:false });
    c.result = [j, whole].some(x => x && x.res === 'ok') ? 'ok' : [j, whole].some(x => x && x.res === 'near') ? 'near' : 'bad';
    if (c.result === 'bad') c.fixBad = true;
  } else if (ex.type === 'gen' && ex.data.kind === 'time' && ex.data.mode !== 'write') {
    const box = $('#answer'); c.input = box ? box.value : c.input;
    if (!c.input.trim()) return;
    const d = ex.data;
    c.result = d.clock ? (timeMatches(c.input, d.h, d.m) ? 'ok' : 'bad') : d.ds ? (dateMatches(r.lang, d, c.input) ? 'ok' : 'bad') : (Number(c.input.replace(/\D/g, '')) === d.num ? 'ok' : 'bad');
  } else {
    const box = $('#answer'); c.input = box ? box.value : c.input;
    // Schwedische Zahl in Worten (seit 26.12.13): Leerzeichen zählen nicht (tvåtusenfemhundra, tvåtusen femhundra)
    const numW = r.lang === 'sv' && ex.type === 'gen' && ex.data.kind === 'time' && ex.data.fr != null && ex.data.mode === 'write', sq = t => String(t).replace(/[\s-]+/g, '');
    /** @type {any} */
    let j = numW ? judgeX(sq(c.input), answersFor(ex).map(sq), r.lang, judgeOpts(ex)) : judgeX(c.input, answersFor(ex), r.lang, judgeOpts(ex));
    if (!j) return;
    // Verbformen: Ohne Akzent eine andere Form desselben Verbs (hablo statt habló) ist die falsche Form, kein fehlender Akzent
    if (j.res === 'near' && ex.type === 'gen' && ex.data.vf && verbOther(ex.data.vf, c.input)) j = { res:'bad' };
    if (j.res === 'bad' && ex.sp) j = againJudge(ex, c.input);
    // Form der anderen Norm (perdí bei „wie in Spanien“): fast richtig, zählt beim Thema aber als Fehler (recordAnswer)
    if (j.res === 'bad' && otherNorm(ex)) { const o = judgeX(c.input, otherAnswers(ex), r.lang, judgeOpts(ex)); if (o && o.res !== 'bad') j = { res:'near', why:{ kind:'norm', norm:exNorm(ex) } }; }
    if (j.res === 'bad' && ex.type === 'free') { const text = softWhy(itemById(ex.id), c.input); if (text) j = { res:'near', why:{ kind:'soft', text } }; }
    // Konnektoren (seit 26.12.41): Was in den Satz passt, aber etwas anderes heißt als im Deutschen (när statt så fort), ist fast richtig.
    // Mit offener Auswahl gelöst ebenso.
    const pickT = ex.type === 'gen' && ex.data.tip === 'Auswahl';
    if (pickT && j.res === 'bad' && ex.data.loose && ex.data.loose[c.input.trim().toLowerCase()]) j = { res:'near', why:{ kind:'loose', mean:ex.data.loose[c.input.trim().toLowerCase()] } };
    if (pickT && j.res === 'ok' && c.tip) j = { res:'near', why:{ kind:'pick' } };
    // Der Anfang des gesuchten Worts steht in der Lücke (y…), geschrieben ist ein anderes richtiges (porque): einmal nachfragen, dann fast richtig
    const cued = pickT && !!ex.data.cue && j.res !== 'bad' && !(j.why && j.why.kind === 'loose') && !cueMet(ex.data, c.input, r.lang);
    if (cued && c.hesitDone) j = { res:'near', why:{ kind:'cue' } };
    // Erst einmal zögern, wenn ein Wort nach Autokorrektur aussieht (slipSuspect)
    // Nach dem Zögern: richtig geändert zählt als richtig (seit 24.156.0; vorher fast richtig). Ob der Hinweis geholfen hat, weißt
    // nur du: „Hinweis gebraucht“ macht daraus fast richtig. Unverändert geprüft heißt „so gemeint“: kein „Vertippt“ für das Wort.
    if (c.hesit) {
      const h = c.hesit; c.hesit = null; c.hesitKept = c.input === h.input;
      if (!h.among && !h.cue) slipCount(j.res !== 'bad' ? 'fixed' : c.hesitKept ? 'same' : 'other');
      if (j.res === 'ok' && !h.among && !h.cue) j = { res:'ok', why:{ kind:'hesit', typed:h.typed } };
    }
    else if (cued && !c.hesitDone) { c.hesit = { cue:ex.data.cue, typed:String(c.input).trim(), input:c.input }; c.hesitDone = true; save(); kbHold(); render(); return; }
    else if (j.res === 'bad' && !c.hesitDone) {
      const off = offChoice(ex, c.input, r.lang), h = off || slipSuspect(ex, c.input, r.lang);
      if (h) { c.hesit = Object.assign(h, { input:c.input }); c.hesitDone = true; if (!off) slipCount('hes'); save(); kbHold(); render(); return; }
    }
    const res = j.res;
    c.result = res; c.why = j.why; markSeen(c, ex.id); againOff(ex, c);
    if (res !== 'ok') {
      // Erzeugte Aufgaben: bei falscher Antwort die Standardlösung zeigen (passend zur Erklärung und zum Vorlesen).
      // Satzbank: die richtige Fassung, die deiner Antwort am nächsten ist, damit die Korrektur klein bleibt.
      const best = ownWords(r.lang, c.input, res === 'bad' && ex.type === 'gen' && !ex.data.parts ? answersFor(ex)[0] : closest(c.input, keyAnswers(ex, c.input, r.lang), r.lang, ex.type === 'free')); c.best = best; c.diff = diffHtml(best, c.input, r.lang);
      // Form der anderen Norm: nichts durchstreichen, sie ist richtiges Spanisch; das Formenpaar zeigt den Unterschied
      if (ex.type !== 'cloze' && !(ex.type === 'gen' && ex.data.gap) && !(j.why && j.why.kind === 'norm')) c.mine = mineHtml(c.input, best, r.lang);
      const toks = ' ' + norm(c.input, r.lang) + ' ';
      if (ex.type === 'gen' && ex.data.key) c.keyOk = ex.data.key.every(k => toks.includes(' ' + norm(k, r.lang) + ' ')) ? ex.data.keyLabel : '';
      // Umbauen mit mehreren Anpassungen (seit 24.154.0): welche stimmen schon? Den Fehler bekommt das Thema der ersten fehlenden.
      // Fehlt nur eine ohne Thema (das Pronomen nach „sa att“) oder stimmen alle, liegt der Fehler außerhalb des Themas.
      if (ex.type === 'gen' && ex.data.parts && res === 'bad') {
        const has = p => p.s.some(s => toks.includes(' ' + norm(s, r.lang) + ' '));
        const ok = ex.data.parts.filter(has), miss = ex.data.parts.filter(p => !has(p)), first = miss.find(p => p.t);
        c.parts = { ok:ok.map(p => p.l), miss:miss.map(p => p.l) };
        if (first) c.partTrap = first.t; else c.posOk = true;
      }
      if (ex.type === 'gen' && ex.data.pos && seqIn(toks.trim().split(' '), ex.data.pos.map(w => (w === '*' ? w : norm(w, r.lang))))) { c.keyOk = ex.data.posLabel; c.posOk = true; }
      // Der geprüfte Teil gilt als getroffen, wenn er mindestens so oft dasteht wie in der Lösung: In „Pienso a menudo en mi época
      // en Sevilla“ steht „en“ zweimal, ein einzelnes „en“ (das aus „en Sevilla“) sagt nichts über die Lücke
      if (ex.type === 'free') {
        const item = itemById(ex.id), o = otherNorm(ex), words = x => norm(x, r.lang).split(' ').filter(Boolean), mine = words(c.input), sol = words(best);
        const g = item.gapAlts.find(x => { if (o && normOf(item, x) === o) return false; const p = words(x); return seqCount(mine, p) >= Math.max(1, seqCount(sol, p)); });
        if (g) c.keyOk = g;
        // Umgeht die nächste richtige Fassung, was der Satz übt, steht die Fassung damit darunter (aimFor, seit 24.160.0)
        c.aim = res === 'bad' ? aimFor(ex, best, c.input, r.lang) : null;
      }
      // en oder ett vor dem Nomen, sonst alles richtig: beim Namen genannt (beim Übersetzen und in Lücken); beim Übersetzen auch das
      // Adjektiv nach är (seit 24.138.0: „området“ ist ein ett-Wort: området … är känt)
      if (res === 'bad' && r.lang === 'sv' && (ex.type === 'free' || ex.type === 'cloze')) c.refl = svArtWhy(c.input, best) || (ex.type === 'free' ? svAgreeWhy(c.input, best) || svAgeWhy(c.input, best) : '');
      // Ganzer Satz getippt: fehlt nur ein Reflexivpronomen, sagt der Hinweis, was das Verb ohne es bedeutet; steht im si-Satz
      // Subjuntivo statt Konditional (oder umgekehrt), nennt er das. c.refl heißt aus alten Ständen so: der konkrete, benannte Fehler.
      if (res === 'bad' && r.lang === 'es' && ex.type !== 'cloze' && !(ex.type === 'gen' && ex.data.gap)) {
        const cw = esCondWhy(c.input, best);
        c.refl = esReflexWhy(c.input, best) || cw || esYaNoWhy(c.input, best); c.cond = !!cw && c.refl === cw;
      }
      // Lücke: dieselbe Prüfung im ganzen Satz, mit deiner Antwort an der Stelle der Lücke
      if (res === 'bad' && r.lang === 'es' && ex.type === 'cloze') {
        const cz = clozeOf(ex), at = cz.pos;
        if (at >= 0) c.refl = esCondWhy(cz.target.slice(0, at) + c.input.trim() + cz.target.slice(at + cz.gap.length), cz.target);
      }
    }
    // Feste Verbindung mit falschem Verb: Fehler des Themas, die Erklärung bringt die richtige Verbindung
    if (res === 'bad' && ex.type === 'cloze' && c.best) {
      const a = c.input.trim().split(/\s+/), b = c.best.trim().split(/\s+/);
      c.kollok = !c.refl && !!kollokVerb(r.lang, itemById(ex.id), a.length === b.length ? a.map((x, i) => [x, b[i]]) : [[c.input.trim(), c.best.trim()]]);
    }
    if (res === 'bad' && ex.type !== 'cloze') {
      const m = mistakeFor(ex, c.input, r.lang, ex.type === 'free' ? c.best : null);
      c.kind = m ? m.kind : null;
      // Benannter Grammatikfehler (diéramos statt daríamos): eine falsche Form, kein anderes Wort. Das Wörterbuch kennt diéramos nicht,
      // darum hielt die Einteilung es für Wortschatz („Die Grammatik passt …“), und das Thema bekam den Fehler nicht.
      if (c.cond && c.kind === 'vocab') c.kind = 'word';
      // Stellung des Verbs im Schwedischen (Nebensatz, Inversion): Steht jedes Wort an seinem Platz und ist nur ein anderes Wort oder
      // eine andere Form da (har talats statt har talat, seit 26.12.6 auch ringde statt har ringt), belastet das das Thema nicht
      if (['word', 'missing'].includes(c.kind) && ex.type === 'free' && r.lang === 'sv' && SV_POS_TRAPS.has(exTrap(ex)) && c.best) {
        const sp = diffSpots('sv', c.input, c.best);
        const n = t => t.split(' ').length, lem = t => wordSense('sv', t).lemma;
        if (sp.length && sp.length <= 3 && sp.every(x => x.m && x.w && (n(x.m) === n(x.w) || (lem(x.m) && lem(x.m) === lem(x.w))) && ![x.m, x.w].some(t => t.split(' ').some(w => SV_ADV.test(w.toLowerCase()))))) c.posOk = true;
      }
      const kw = ex.type === 'free' && (c.kind === 'vocab' || c.kind === 'word') ? kollokVerb(r.lang, itemById(ex.id), m.pairs || []) : '';
      if (kw) { c.kollok = true; c.refl = ''; c.kind = 'vocab'; }
      // In Grammatik-Übungen nur, wo Grammatik zu sehen ist (seit 24.163.1): „zzz qqq“ zu „gamla böcker“ war dort „fast richtig“ mit
      // „Die Grammatik passt“ (CI vom 18.12., etwa jede zehnte Aufgabe „Adjektiv und Nomen“ im Plural). Jedes andere Wort ist ein Wort
      // des Wörterbuchs oder endet wie das ersetzte (snygga für fina: die Endung stimmt), sonst falsch
      const sameEnd = (x, w) => { const a = deacc(String(x).toLowerCase()), b = deacc(String(w).toLowerCase()); return a.length > 1 && a.slice(-1) === b.slice(-1); };
      if (c.kind === 'vocab' && ex.type === 'gen' && !(m.pairs || []).every(([x, w]) => lookupWord(r.lang, x) || sameEnd(x, w))) c.kind = 'word';
      // Umbauen: Fehlt eine verlangte Anpassung, ist es kein anderes Wort, sondern die falsche Form (seit 24.175.0): „si tuviera …, iría“
      // statt „si hubiera tenido …, habría ido“ hieß „Die Grammatik passt, nur zwei Wörter sind anders“ und war fast richtig
      if (c.kind === 'vocab' && ex.type === 'gen' && ex.data.kind === 'trans' && c.parts && c.parts.miss.length) c.kind = 'word';
      if (c.kind === 'vocab') {
        c.vocabTopic = !!m.topic || !!kw;
        // In Grammatik-Übungen zählt die Grammatik: ein anderes Inhaltswort bei richtiger Form und Stellung ist „fast richtig“
        if (ex.type === 'gen' && !ex.data.gap && ex.data.kind !== 'time') { c.result = 'near'; c.why = { kind:'vocab' }; }
      }
    }
  }
  c.slipPair = c.result === 'bad' ? slipOffer(ex, c, r.lang) : null;
  finishAnswer(r, ex, c);
}
// Antwort per Antippen: Fehler finden (Wort) und Genus (Artikel)
function choose(value){
  const r = S.run, ex = r && r.queue[r.idx], c = r && r.cur;
  if (!c || c.state !== 'answer' || !ex || ex.type !== 'gen') return;
  const d = ex.data;
  if (d.kind === 'spot') {
    if (c.fixing) return;
    if (value === 'none') { c.pick = null; c.none = true; c.input = 'Kein Fehler'; c.result = d.wrong.length ? 'bad' : 'ok'; }
    else {
      c.pick = Number(value); c.input = d.words[c.pick];
      // Richtige Stelle gefunden: Wo die Verbesserung nicht von selbst folgt, kommt die richtige Form dazu
      if (d.wrong.includes(c.pick) && d.fix) { c.fixing = true; c.input = ''; S.focus = true; render(); return; }
      c.result = d.wrong.includes(c.pick) ? 'ok' : 'bad';
    }
  }
  else if (d.kind === 'genus') { c.input = value; c.result = value === d.answer ? 'ok' : 'bad'; }
  else if (d.kind === 'pair') { stopSound(); c.input = value; c.result = value === d.full ? 'ok' : 'bad'; }
  else return;
  finishAnswer(r, ex, c);
}
function finishAnswer(r, ex, c){
  c.state = 'done'; c.enter = true; buzz(c.result === 'bad' ? 'bad' : 'ok');
  // Serie in der Runde: zählt nur erste Versuche
  if (!ex.requeue) { c.combo0 = r.combo || 0; r.combo = c.result === 'bad' ? 0 : (r.combo || 0) + 1; r.best = Math.max(r.best || 0, r.combo); c.combo = r.combo; }
  answered(r, c); kbHold(); render(); scrollFb(); autoSpeak(r, ex);
}
// Nach der Antwort: Bedenkzeit merken und das Tagwerk mit der Rückmeldung speichern (Pause oder Neustart verlieren sie nicht)
function answered(r, c){
  c.took = Math.min(120, Math.max(0, Math.round((Date.now() - (r.shownAt || Date.now())) / 1000)));
  if (r.kind === 'daily') persistRun();
}
// Spielt die Aufgabe beim Erscheinen selbst ab? Das Hördiktat unter „Üben“ immer (man hat es gewählt). Uhrzeit und Preis hören und das
// Diktat im Tagwerk nur bei „Lösung vorlesen“: Dann spricht die App ohnehin nach jedem Prüfen, und das Abspielen macht es nicht lauter. Nach „Ohne Ton“ nie.
function selfPlays(r, ex){
  if (!r || !ex) return '';
  if (ex.type === 'dict') return dictSelf(r) ? 'item' : '';
  // „Genau hinhören“ selbst gewählt: immer, wie das Hördiktat
  if (ex.type === 'gen' && ex.data && ex.data.kind === 'pair') return !r.quiet && (r.kind !== 'daily' || DB.settings.autoplay) ? 'say' : '';
  return ex.type === 'gen' && ex.data && ex.data.kind === 'time' && ex.data.mode === 'hear' && DB.settings.autoplay && !r.quiet ? 'say' : '';
}
// „Ohne Ton“ (unterwegs, ohne Kopfhörer): diese Aufgabe als Lesevariante, für den Rest der Runde keine Hörvarianten und kein Vorlesen
function goQuiet(r){
  r.quiet = true; stopSound();
  const ex = r.queue[r.idx]; if (ex && (ex.type === 'dict' || (ex.type === 'gen' && GENS[ex.gen].hear))) prepCur(); else if (ex && ex.type === 'gen') timeQuiet(ex.data);
  persistRun();
}
function autoSpeak(r, ex){
  if (!DB.settings.autoplay || r.quiet) return;
  // Diktat: nach einem Fehler einmal der ganze Satz, jetzt zum Mitlesen
  if (ex.type === 'dict') { if (r.cur && r.cur.result !== 'ok') dictPlay(); return; }
  // Vorlesen, was als Lösung dasteht: immer der ganze Satz, nie nur die Lücke (vorher bei „fast richtig“ in Lückenaufgaben)
  const sol = solShown(r.lang, ex, r.cur || {}), item = ex.id ? itemById(ex.id) : null;
  if (item && sol === item.target) playItem(item); else speak(sol, r.lang);
}
// Kannte die App den Satz schon, und war er fällig? Entscheidet, ob er als neuer Satz, als Wiederholung und als Rückfall zählt.
function markSeen(c, id){ const st = id && DB.st[id]; c.wasSeen = !!st; c.wasDue = !!(st && st.due <= today()); }
function giveUp(){
  const r = S.run, c = r.cur; if (!c || c.state !== 'answer') return;
  const box = $('#answer'); if (box) c.input = box.value;
  if (c.dk && !c.dk.re) { dictGive(r, r.queue[r.idx], c); return; }
  dictPart(r, r.queue[r.idx], c);
  // Auch „Weiß ich nicht“: Vorher fehlte das hier, ein aufgegebener fälliger Satz zählte als neuer Satz und nicht als Rückfall
  c.result = 'bad'; c.gaveUp = true; c.state = 'done'; markSeen(c, r.queue[r.idx].id); againOff(r.queue[r.idx], c);
  if (!r.queue[r.idx].requeue) r.combo = 0;
  answered(r, c); kbHold(); render(); scrollFb();
}
// Reparatur nach falscher Wertung (seit 24.134.0). Je Satz der Satzbank ab dem ersten Fehler der letzten 30 Tage: der Lernstand davor
// (h0) und jede Wertung danach (h: Tag d, Note g, Übungsform t, bei Fehlern die Eingabe i, Norm n, Fehler bei einer Wiederholung l).
// Nach einem Update prüft rejudgeStored die gespeicherten Eingaben gegen die neuen Alternativen; gilt eine jetzt, rechnet replayHist
// den Satz von h0 an neu, mit derselben Regel wie beim Üben (FSRS ohne Zufallsstreuung, erste freie Übersetzung am nächsten Tag).
// Neu gerechnet werden der Plan und die Zähler am Satz und seit 26.12.9 die Zahlen zum Behalten an den Tagen dieser Wiederholungen
// (relogHist): Was die Prüfung zu streng wertete, ist kein Vergessen. Fehlerprotokoll, Rundenergebnisse und Etappen bleiben,
// wie sie waren. Ältere Fehler fallen nach 30 Tagen heraus (pruneHist): Was davor lag, geht in h0 ein, ohne Fehler im Fenster
// entfällt beides. So wächst der Speicher nicht mit der Zeit (etwa 30 KB bei täglichem Üben in zwei Sprachen).
const HIST_DAYS = 30;
const HIST_KEYS = ['s', 'd', 'last', 'ivl', 'due', 'reps', 'ok', 'bad', 'lapses', 'fp', 'rw', 'w'];
const histSnap = st => Object.fromEntries(HIST_KEYS.filter(k => st[k] != null).map(k => [k, st[k]]));
// step(e, z, card), falls angegeben: vor jeder Wiederholung mit dem Stand davor
function replayHist(st, h, step){
  const z = Object.assign({ reps:0, ok:0, bad:0, lapses:0 }, st.h0), fa = freeAfter(st);
  let card = { s:z.s, d:z.d, last:z.last };
  for (const e of h) {
    if (step) step(e, z, card);
    const good = e.g > 1, r = FSRS.review(card, e.g, e.d, true), r0 = z.reps;
    card = { s:r.s, d:r.d, last:r.last }; z.ivl = r.ivl; z.due = r.due;
    z.reps = r0 + (good ? 1 : 0);
    if (good && e.t !== 'f' && r0 < fa && z.reps >= fa) { z.ivl = 1; z.due = addDays(e.d, 1); if (!z.rw) z.fp = 1; }
    if (e.t === 'f') { delete z.fp; delete z.rw; }
    if (good) { z.ok++; if (!e.s) delete z.w; } else { z.bad++; z.w = 1; if (e.l) z.lapses++; }
  }
  return Object.assign(z, card);
}
// In welcher Lage kommt eine Wiederholung (seit 26.12.9)? 'e' nach einem Fehler: Beim letzten Mal war der Satz falsch (st.w, für Stände
// davor die letzte Note in h). 'n' erstmals frei: Bisher kam er nur als Lücke oder Wortkästchen. 'k' gewusst: Beim letzten Mal richtig.
// Nur die dritte misst das Behalten, das FSRS plant. Zurückgerechnet aus dem Backup vom 23.12. (letzte 30 Tage): gewusst 87 % bei
// erwarteten 89, nach einem Fehler 69 % bei 79, erstmals frei 59 % bei 91, und zwar nach zwei Tagen so oft wie nach zwölf; das ist Können, nicht Vergessen.
const lastWrong = st => st.w === 1 || !!(st.h && st.h.length && st.h[st.h.length - 1].g === 1);
const lageOf = (st, free) => (lastWrong(st) ? 'e' : free && (st.reps || 0) <= freeAfter(st) ? 'n' : 'k');
// Eintrag für DB.log (lg): [erstmals frei, davon gewusst, erwartet in Tausendsteln, nach einem Fehler, gewusst, erwartet]; der Rest
// der Wiederholungen des Tages ist die dritte Lage. Eine Reihe statt sechs Namen: 25 statt 80 Zeichen je Tag und Sprache.
const lageLog = (k, good, R) => { const v = good ? 1 : 0; return k === 'n' ? [1, v, R, 0, 0, 0] : k === 'e' ? [0, 0, 0, 1, v, R] : [0, 0, 0, 0, 0, 0]; };
// Die Zahlen zum Behalten nach einer Reparatur: jede Wiederholung des Verlaufs mit dem alten Stand abziehen und mit dem neuen
// dazuzählen. So wandert auch die nächste Wiederholung von „nach einem Fehler“ zu „gewusst“. Nur Tage mit lg; nicht, was nicht
// fällig war (u) und darum nie als Wiederholung zählte.
function relogHist(st, lang, h0, before, after){
  const run = (h, sign) => replayHist(Object.assign({}, st, { h0 }), h, (e, z, card) => {
    const L = DB.log[e.d] && DB.log[e.d][lang]; if (!L || !L.lg || !L.rev || e.u || card.s == null) return;
    const free = e.t === 'f', good = e.g > 1, R = Math.round(FSRS.retrievability(card, e.d) * 1000), ok = good ? 1 : 0;
    /** @type {any} */
    const f = { revOk:ok, revR:R, revFOk:free ? ok : 0, revFR:free ? R : 0, lg:lageLog(lageOf(Object.assign({ c:st.c }, z), free), good, R) };
    if ((z.ivl || 0) >= MATURE && L.revM) f.revMOk = ok;
    Object.keys(f).forEach(k => { L[k] = logSum(L[k], Array.isArray(f[k]) ? f[k].map(v => v * sign) : f[k] * sign); });
  });
  run(before, -1); run(after, 1);
}
function pruneHist(st, t){
  if (!st.h) return;
  const lim = addDays(t || today(), -HIST_DAYS), k = st.h.findIndex(e => e.g === 1 && e.i != null && e.d >= lim);
  if (k < 0) { delete st.h; delete st.h0; return; }
  if (k > 0) { st.h0 = histSnap(replayHist(st, st.h.slice(0, k))); st.h = st.h.slice(k); }
}
// Nach jeder gezählten Antwort auf einen Satz der Satzbank (next): pre ist der Lernstand vor der Wiederholung
function noteHist(st, pre, e){
  if (st.h) st.h.push(e);
  else if (e.g === 1 && e.i != null) { st.h0 = pre; st.h = [e]; }
  pruneHist(st, e.d);
}
// Grammatisch möglich, aber nicht, was man hier sagt („fast:“ in der Satzbank): der Grund, sonst ''. Zählt als fast richtig
function softWhy(item, input){
  const s = ((item && item.soft) || []).find(([t]) => { const j = judgeX(input, [t], item.lang, { de:item.de }); return j && j.res !== 'bad'; });
  return s ? s[1] : '';
}
// Gilt eine gespeicherte Eingabe heute? Dieselbe Prüfung wie beim Üben (check), ohne Rückmeldung
function rejudgeEntry(item, e){
  /** @type {any} */
  const ex = { type:{ c:'cloze', f:'free', t:'tiles' }[e.t], id:item.id };
  if (!ex.type) return 'bad';
  if (e.n) ex.norm = e.n;
  if (typeof e.s === 'string') ex.sp = { q:e.s, g:'' };
  if (ex.type === 'tiles') {
    const keys = [item.target].concat(item.alts).map(tileKey).concat((stOf(item.id) && stOf(item.id).tileAlts) || []);
    return keys.includes(String(e.i).toLowerCase()) ? 'ok' : 'bad';
  }
  let j = judgeX(e.i, answersFor(ex), item.lang, judgeOpts(ex));
  if (j && j.res === 'bad' && ex.sp) j = againJudge(ex, e.i);
  if (j && j.res === 'bad' && otherNorm(ex)) { const o = judgeX(e.i, otherAnswers(ex), item.lang, judgeOpts(ex)); if (o && o.res !== 'bad') j = { res:'near' }; }
  if (j && j.res === 'bad' && ex.type === 'free' && softWhy(item, e.i)) j = { res:'near' };
  return j ? j.res : 'bad';
}
// Die geübte Form (seit 24.160.0): Fehlt der nächsten richtigen Fassung, was der Satz übt, steht unter der Lösung die Fassung damit.
// Geübt ist die Lücke des Satzes (Fassungen ohne sie gelten, umgehen aber die Form: „se alegraron“ statt „se pusieron contentos“)
// oder, bei Sätzen ohne Lücke, die Wendung, die die Erklärung nennt („kolla“ statt „ta reda på“, Bildschirmfotos vom 15.12.).
// Bis dahin stand nur die nächste Fassung da, und die Erklärung darunter sprach von einer Form, die im Lösungssatz fehlte.
// Rückgabe { text, hit } (Satz und geübter Teil darin) oder null.
function aimFor(ex, best, input, lang){
  const item = ex.type === 'free' && ex.id ? itemById(ex.id) : null;
  if (!item || item.own || item.tat || !best) return null;
  const o = otherNorm(ex), words = x => norm(x, lang).split(' ').filter(Boolean), has = (t, p) => seqCount(words(t), words(p)) > 0;
  const nt = ' ' + norm(noteOf(item), lang) + ' ', lem = w => { const e = lookupWord(lang, w); return e && e.l && !/\s/.test(e.l) ? norm(e.l, lang) : w; };
  const named = w => nt.includes(' ' + w + ' ') || (lem(w).length >= 4 && nt.includes(' ' + lem(w)));
  // Nennt die Erklärung schon ein Wort der Fassung, das der geübten fehlt („flytta mötet geht auch“, „gilla heißt dasselbe“),
  // passen Lösung und Erklärung zusammen: keine Zeile
  const covered = text => { const T = new Set(words(text)); return words(best).some(w => w.length >= 4 && !T.has(w) && named(w)); };
  const gaps = (item.gapAlts || []).filter(g => g && !(o && normOf(item, g) === o));
  if (gaps.length) {
    if (gaps.some(g => has(best, g))) return null;
    // Nur, wenn ein Wort der Lücke in der Fassung ganz fehlt (auch nicht in anderer Form) und die Erklärung es oder seine
    // Grundform nennt (pusieron: „ponerse contento“). Umgestellte Fassungen (Filmen har jag aldrig sett) und Synonyme bei
    // Zeit- oder Stellungsthemen (stötte på statt träffade, die Erklärung spricht vom Präteritum) bleiben ohne Zeile.
    const B = words(best), BL = new Set(B.concat(B.map(lem)));
    if (!gaps.some(g => words(g).some(w => w.length >= 3 && !BL.has(w) && !BL.has(lem(w)) && named(w)))) return null;
    const pool = answersFor(ex).filter(a => gaps.some(g => has(a, g)));
    if (!pool.length) return null;
    const text = closest(input, pool, lang, true);
    return covered(text) ? null : { text, hit:gaps.find(g => has(text, g)) };
  }
  // Ohne Lücke: Beginnt die Erklärung mit einer Wendung und ihrer Bedeutung („ta reda på = herausfinden“, so bei den
  // Partikelverben), ist sie das Geübte. Fehlen der Fassung ihre Partikeln (reda, på), die der Zielsatz hat, steht er darunter.
  // Erklärungen zur Wortstellung beginnen mit einer Regel und lösen nichts aus.
  const target = taskTarget(ex), m = noteOf(item).match(/^(?:Feste Verbindung:\s*)?([^=;:,.()„“]+?)\s*(?:\([^()]*\)\s*)?=/);
  if (!m) return null;
  // ner und ned sind dieselbe Partikel (läggas ned)
  const pw = x => words(x).map(w => (w === 'ned' ? 'ner' : w)), def = pw(m[1]), rest = def.slice(1), T = pw(target), B = pw(best);
  if (def.length < 2 || !rest.every(w => T.includes(w)) || rest.every(w => B.includes(w))) return null;
  return covered(target) ? null : { text:target, hit:m[1].trim() };
}
// Nach einem Update einmal je Version (DB.rjv): gespeicherte falsche Antworten neu prüfen. Rückgabe: wie viele jetzt gelten.
// Gezählt je Sprache und Monat in DB.rj, für die Auswertung, wie oft die Prüfung zu streng war.
function rejudgeStored(force){
  if (!force && DB.rjv === APP_VERSION) return 0;
  DB.rjv = APP_VERSION;
  let n = 0;
  Object.keys(DB.st).forEach(id => {
    const st = DB.st[id], item = st && st.h ? itemById(id) : null;
    if (!item || item.own || item.tat) return;
    let changed = 0;
    const h = st.h.map(e => {
      if (e.g !== 1 || e.i == null) return e;
      const res = rejudgeEntry(item, e);
      if (res === 'bad') return e;
      changed++;
      const x = Object.assign({}, e, { g:res === 'near' ? 2 : 3, x:1 }); delete x.i; delete x.l; return x;
    });
    if (!changed) return;
    relogHist(st, item.lang, st.h0, st.h, h);
    delete st.w; Object.assign(st, replayHist(st, h)); if (st.fp == null) delete st.fp;
    st.h = h; n += changed;
    const R = DB.rj = DB.rj && typeof DB.rj === 'object' ? DB.rj : {}, L = R[item.lang] = R[item.lang] || {}, m = today().slice(0, 7);
    L[m] = (L[m] || 0) + changed;
    pruneHist(st);
  });
  if (n) save();
  return n;
}
function selfAccept(){
  const r = S.run, ex = r.queue[r.idx], c = r.cur;
  if (!c || c.result !== 'bad' || !c.input) return;
  if (ex.id) {
    const st = DB.st[ex.id] || (DB.st[ex.id] = { ok:0, bad:0, alts:[], due:today() });
    const add = (key, v) => { st[key] = st[key] || []; if (!st[key].includes(v)) st[key].push(v); };
    if (ex.type === 'free') add('alts', c.input.trim());
    if (ex.sp) add('alts', ex.sp.q.replace('___', () => c.input.trim()));
    else if (ex.type === 'cloze') add('gapAlts', c.input.trim());
    if (ex.type === 'tiles') add('tileAlts', c.input.toLowerCase());
  }
  c.result = 'ok'; c.accepted = true; keepCombo(r, ex, c); next();
}
// Die eine Stelle, die anders ist (seit 24.162.0 nur noch für den Zähler und die Begründung): Gemessen an der nächsten richtigen
// Fassung, bei erzeugten Aufgaben an der nächsten Lösung, nicht an der gezeigten. Bis 24.161.0 bot sie „Vertippt“ an (seit 24.156.0
// überall, wo genau eine Stelle anders war, nach „So gemeint“ beim Zögern nicht); das ist in „Doch gewusst“ aufgegangen.
function slipOffer(ex, c, lang){
  const d = ex.type === 'gen' ? ex.data : null;
  if (!c.input || c.gaveUp || c.hesitKept) return null;
  if (!['free', 'cloze'].includes(ex.type) && !(d && !['spot', 'genus', 'pair'].includes(d.kind) && !(d.kind === 'time' && d.mode !== 'write'))) return null;
  const best = d ? closest(c.input, answersFor(ex), lang) : c.best;
  return (best && oneSpot(c.input, best)) || null;
}
// „Doch gewusst“ (seit 24.162.0, statt „Vertippt“): Nach jeder falschen Antwort sagst du, dass du es gewusst hast, gleich warum
// (Autokorrektur, ein abgeschnittenes Wort, zu früh auf Prüfen, verrutscht bei einer Auswahl). Nur nicht nach „Weiß ich nicht“.
// Die Rückmeldung bleibt stehen, das Urteil wird „Doch gewusst“, noch einmal Antippen nimmt es zurück: Ein Fehlgriff auf dem Knopf
// selbst kostet nichts. Gezählt wird erst bei „Weiter“ (next), als richtig; deine Fassung kommt nicht zu den Lösungen (dafür
// „Meine ist auch richtig“, das erst jetzt erscheint). Die Selbstauskunft gilt (CLAUDE.md). Bis 24.161.0 „Vertippt“: nur bei
// genau einer anderen Stelle und gleich weiter.
// Seit 26.12.81 auch nach „fast richtig“ (die Autokorrektur macht aus einem Wort leicht einen Tippfehler oder nimmt den Akzent, und
// „fast“ plant den Satz früher wieder). Nicht, wo die Wertung dein eigener Schritt war: mit der Auswahl gelöst, „Hinweis gebraucht“,
// im Diktat beim zweiten Hören.
const canKnow = c => !c.gaveUp && (c.result === 'bad' || (c.result === 'near' && !(c.why && /^(pick|hesit)$/.test(c.why.kind)) && !(c.dk && !c.dk.re)));
function knewToggle(){
  const r = S.run, ex = r && r.queue[r.idx], c = r && r.cur;
  if (!c || c.state !== 'done' || !canKnow(c)) return;
  c.knew = !c.knew;
  // Serie: wie bei einer richtigen Antwort weiter, beim Zurücknehmen wieder bei null. „Fast richtig“ hält sie ohnehin
  if (c.result === 'bad' && !ex.requeue && c.combo0 != null) {
    if (c.knew) { c.comboBest0 = r.best || 0; keepCombo(r, ex, c); }
    else { r.combo = 0; c.combo = 0; if (c.comboBest0 != null) r.best = c.comboBest0; }
  }
  if (r.kind === 'daily') persistRun();
  render();
}
// „Hinweis gebraucht“: Nach dem Zögern richtig, aber erst durch den Hinweis. Dann fast richtig (bleibt auf dem Bildschirm).
function hesitHelped(){
  const c = S.run && S.run.cur;
  if (!c || c.state !== 'done' || c.result !== 'ok' || !c.why || c.why.kind !== 'hesit') return;
  c.result = 'near'; slipCount('help'); render();
}
// Serie: Galt die Antwort zuerst als falsch und dann doch (Meine ist auch richtig, Doch gewusst), läuft sie weiter
function keepCombo(r, ex, c){
  if (ex.requeue || c.combo0 == null) return;
  r.combo = c.combo0 + 1; r.best = Math.max(r.best || 0, r.combo); c.combo = r.combo;
}
function mineHtml(typed, target, lang){
  // „I fjol“ ist für norm ein Wort (svJoin): hier auch, sonst wäre es neben der Lösung „I fjol …“ durchgestrichen
  const W = String(typed).split(/\s+/).filter(Boolean), Y = []; for (let i = 0; i < W.length;) { let k = Math.min(3, W.length - i); while (k > 1 && norm(W.slice(i, i + k).join(' '), lang).includes(' ')) k--; Y.push(W.slice(i, i + k).join(' ')); i += k; }
  const yb = Y.map(w => deacc(norm(w, lang)));
  const tb = norm(target, lang).split(' ').filter(Boolean).map(deacc);
  const keep = new Array(Y.length).fill(false);
  lcsPairs(yb, tb, (x, y) => !!x && x === y).forEach(([i]) => { keep[i] = true; });
  if (keep.every((k, x) => k || !yb[x])) return '';
  return Y.map((w, x) => (keep[x] || !yb[x] ? esc(w) : `<span class="w-extra">${esc(w)}</span>`)).join(' ');
}
// Für die Themen am Rundenende (Felder neu in 24.68, ältere Runden haben sie nicht): q die Aufgabe (meist der deutsche Satz),
// ans deine Antwort, gu aufgegeben, best die richtige Fassung, die deiner Antwort am nächsten ist, why oder cmp der Grund (roundWhy),
// off falsch, aber der geprüfte Teil des Themas stimmt (zählt wie in den Fehlerquellen nicht gegen das Thema), again der zweite Versuch
function resDetail(x, ex, c, ra, lang){
  const d = ex.type === 'gen' ? ex.data : null, item = ex.id ? itemById(ex.id) : null;
  x.ty = d ? (d.kind || (d.gap ? 'cloze' : 'free')) : ex.type;
  // Lesetext-Lücke: das gesuchte Wort mit Bedeutung, nicht die Bedeutung allein (sähe aus wie eine Übersetzung)
  const q = item ? item.de : d.kind === 'trans' ? d.src : d.mean ? `${d.answers[0]} = ${d.mean}` : d.deLine || (d.gap ? '' : d.prompt);
  if (q) x.q = String(q).slice(0, 240);
  // Zeitstrahl (seit 24.167.0): das Bild als Frage, am Rundenende klein gezeichnet
  if (d && d.tl) { x.tl = d.tl; x.alt = d.alt; }
  // Verbformen: Kennung der Form, damit die zweite Aufgabe zum Muster hierher findet (verbLink)
  if (d && d.vf) x.vk = d.rep;
  if (c.gaveUp) x.gu = 1; else if (c.input) x.ans = String(c.input).slice(0, 240);
  // Diktat: je Wort gehört oder nicht (tr) und die Stellen, für das Hörbild am Rundenende
  if (x.ty === 'dict') { if (c.al) Object.assign(x, { tr:dictTr(c) }, x.good && !x.near ? {} : { sp:c.al.sp, nr:c.al.near }); return x; }
  if (x.good && !x.near) return x;
  // Fehler finden, falsch beantwortet (seit 26.12.4): der gezeigte Satz mit dem Fehler und ein angetipptes falsches Wort
  if (x.ty === 'spot' && !x.good) {
    if (d.wrong.length) x.shown = d.words.join(' ').slice(0, 240);
    if (c.pick != null && !d.wrong.includes(c.pick)) x.tap = 1;
  }
  // Form der anderen Norm: zählt in der Runde nicht als „auf Anhieb richtig“ (die Frage nannte die Norm)
  if (c.why && c.why.kind === 'norm') x.nrm = 1;
  if (c.best && c.best !== x.target) x.best = c.best;
  // Ein anderes richtiges Wort als das gesuchte: nicht streichen, die Erklärung nennt es (roundWhy)
  if (c.why && c.why.kind === 'cue') delete x.ans;
  // Lücke (seit 26.12.6): der ganze Satz mit der gezeigten Füllung (full) und wo sie steht (at), damit deine Antwort am Rundenende
  // gestrichen an ihrem Platz steht
  if (x.ty === 'cloze') {
    const cz = ex.type === 'cloze' ? clozeOf(ex) : null, fix = cz ? clozeFix(ex, c) || cz.gap : '', at = cz ? cz.pos : d.prompt ? d.prompt.indexOf('___') : -1;
    if (at >= 0) { x.full = cz ? solShown(lang, ex, c) : genFull(ex, c); x.at = at; x.fix = cz ? fix : x.full.slice(at, x.full.length - (d.prompt.length - at - 3)); }
  }
  if (!x.good && ra.topicOk) x.off = 1;
  Object.assign(x, roundWhy(lang, ex, c));
  if (x.why) x.why = cutText(x.why, 260);
  return x;
}
// Kürzt an der Wortgrenze (gespeichert mit dem offenen Tagwerk)
const cutText = (t, n) => { const s = t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + ' …'; return s.lastIndexOf('‹') > s.lastIndexOf('›') ? s.replace(/ …$/, '› …') : s; };
// Was am Rundenende unter einer Aufgabe steht, aus derselben Quelle wie die Rückmeldung (fixInfo): eine Erklärung (why) oder der
// Vergleich der Wörter (cmp), dazu das Thema des Fehlers (tp)
function roundWhy(lang, ex, c){
  if (c.result === 'near') {
    const k = c.why && c.why.kind;
    if (k === 'norm') return { why:`${normVerdict(c.why.norm)}, gefragt war ${NORM_NAME[c.why.norm]}` };
    if (k === 'hesit') return { why:`Nach dem Hinweis auf „${c.why.typed}“` };
    if (k === 'typo') return { why:'Tippfehler' };
    if (k === 'pick') return { why:'Mit der Auswahl gelöst' };
    if (k === 'cue') return { why:`‹${String(c.input).trim()}› ist auch richtig, gesucht war ‹${ex.data.answers[0]}›` };
    if (k === 'soft') return { why:c.why.text };
    if (k === 'loose') return { why:`‹${String(c.input).trim()}› heißt „${c.why.mean}“` };
    if (k === 'vocab') return { cmp:fixInfo(lang, ex, c).rows };
    return { why:lang === 'sv' ? 'Achte auf å, ä und ö.' : 'Achte auf die Akzente.' };
  }
  const F = fixInfo(lang, ex, c), out = {};
  if (F.why && !c.gaveUp) out.why = F.why; else if (F.rows.length) out.cmp = F.rows;
  // Gehört der Fehler zu einem anderen Thema als dem des Satzes (Sin statt Hennes), führt ein Verweis zu dessen Regel
  if (F.topic && !F.own) out.tp = F.topic;
  return out;
}
function next(){
  const r = S.run, ex = r.queue[r.idx], c = r.cur;
  if (c && c.state === 'done') {
    // „Doch gewusst“ (knewToggle): zählt als richtig. Das Thema der Aufgabe bekommt die Antwort, nicht das der fehlenden Anpassung
    // (Umbauen). Zähler: knew immer, slip dazu, wenn genau eine Stelle anders war (wie „Vertippt“ bis 24.161.0, für die Durchsicht),
    // knewNear, wenn es vorher „fast richtig“ war.
    if (c.knew && canKnow(c)) {
      if (c.result === 'near') slipCount('knewNear');
      c.result = 'ok'; c.why = Object.assign({ kind:'knew' }, c.slipPair ? { typed:c.slipPair[0], want:c.slipPair[1] } : {}); delete c.partTrap;
      slipCount('knew'); if (c.slipPair) slipCount('slip');
    }
    const good = c.result === 'ok' || c.result === 'near';
    // Für die Fortschrittsleiste: Ergebnis an der Aufgabe merken (auch beim zweiten Versuch)
    ex.got = good ? c.result : 'bad';
    // Das Rundenergebnis zählt nur den ersten Versuch. Der zweite kommt kurz nach der Lösung und sagt wenig.
    const counts = !ex.requeue;
    if (counts) { if (good) r.ok++; else r.bad++; }
    // Nach einem Neustart fehlt shownAt: dann die Zeit bis zur Antwort (took)
    /** @type {any} */
  const f = { n:1, a:1, ok:good ? 1 : 0, secs:r.shownAt ? Math.min(120, Math.max(0, Math.round((Date.now() - r.shownAt) / 1000))) : (c.took || 0) };
    r.secs = (r.secs || 0) + f.secs;
    // Eigenes Tempo je Übungsart für die Zeitschätzung (nur erste Versuche, wie sie im Plan stehen)
    if (counts) notePace(r.lang, ex.type, f.secs);
    // Behalten nach Übungsform und gegen die Erwartung (seit 24.141.0): die Abrufwahrscheinlichkeit des Plans (FSRS) vor dieser
    // Wiederholung in Tausendsteln, damit die Summen ganze Zahlen bleiben; revF frei übersetzt (Lücke und Wortkästchen sind der Rest).
    // Immer gesetzt, auch als 0: Ein Tag mit revR ist vollständig (Tage davor haben die Felder nicht). Hat der Tag schon
    // Wiederholungen ohne die Felder (Tagwerk vor dem Update begonnen, Backup einer älteren Version), bleibt er ohne sie.
    const R0 = ex.id && c.wasDue && DB.st[ex.id] ? Math.round(FSRS.retrievability(DB.st[ex.id], today()) * 1000) : 0;
    const day0 = dayLog(today(), r.lang), mixed = day0.rev > 0 && day0.revR == null, mixedLg = day0.rev > 0 && !day0.lg;
    const lage = ex.id && c.wasDue && DB.st[ex.id] ? lageOf(DB.st[ex.id], ex.type === 'free') : 'k';
    if (ex.id && ex.type !== 'dict' && counts) {
      if (!c.wasSeen) f.fresh = 1;
      else if (c.wasDue) { const free = ex.type === 'free'; Object.assign(f, { rev:1, revOk:good ? 1 : 0 }, mixed ? {} : { revR:R0, revF:free ? 1 : 0, revFOk:free && good ? 1 : 0, revFR:free ? R0 : 0 }, mixedLg ? {} : { lg:lageLog(lage, good, R0) }); noteHour(lage, good); }
    }
    logDay(r.lang, f);
    // Oberste Sprosse beim ersten Kontakt: vor recordAnswer feststellen, denn dort rückt die Leiter schon weiter (stairStep)
    const top = counts && ex.id && !c.wasSeen && ex.type !== 'free' && ex.type !== 'dict' && topRungFor(r.lang, ex.id);
    if (counts) {
      const ra = recordAnswer(r.lang, ex, c, good);
      const item = ex.id ? itemById(ex.id) : null;
      (r.res = r.res || []).push(resDetail({ good, near:c.result === 'near', fresh:!!f.fresh, id:ex.id || null, gen:ex.type === 'gen' ? ex.gen : undefined, trap:ex.type === 'gen' && ex.data ? c.partTrap || ex.data.trap : undefined, target:item ? taskTarget(ex) : (ex.data && genFull(ex, c)) || '' }, ex, c, ra, r.lang));
    } else if (ex.vk) verbLink(r, ex, good);
    else if (ex.id) {
      // Zweiter Versuch eines falschen Satzes: am Rundenende „beim zweiten Mal richtig“
      const first = (r.res || []).slice().reverse().find(x => x.id === ex.id && !x.good && x.again == null);
      if (first) first.again = good ? 1 : 0;
    }
    if (ex.id && ex.type !== 'dict') {
      const prev = DB.st[ex.id] || { ok:0, bad:0, alts:[] };
      if (counts) {
        const g = !good ? 1 : (c.result === 'near' ? 2 : 3);
        // Neu auf der obersten Sprosse: eine Lücke reicht, danach frei (freeAfter)
        if (top) prev.c = 1;
        const wasMature = (prev.ivl || 0) >= MATURE, oldIvl = prev.ivl || 0, prevReps = prev.reps || 0, fa = freeAfter(prev);
        // Für die Reparatur nach falscher Wertung (noteHist): Lernstand vor der Wiederholung, nur Sätze der Satzbank
        const it0 = itemById(ex.id), hist = it0 && !it0.own && !it0.tat && ['free', 'cloze', 'tiles'].includes(ex.type), pre = hist ? histSnap(prev) : null;
        // Erster freier Versuch: vor der Wiederholung zählen, solange prev noch der alte Stand ist (review schreibt hinein). Seit
        // 24.173.0 misst er auch die Leiter des Themas (stairStep): Die Lücke allein traf die Stufe (im Dezember 81 % auf B2), der
        // Schritt zur freien Übersetzung misslang mehr als jedes zweite Mal (Simulation in tools/zweiteleiter.js, docs/RESEARCH.md).
        if (ex.type === 'free') { if (isFirstFree(prev) && it0 && !it0.own && !it0.tat) stairStep(r.lang, it0, good); noteFirstFree(r.lang, ex.id, prev, good); }
        const st = Object.assign(prev, FSRS.review(prev, g, today()));
        st.reps = (st.reps || 0) + (good ? 1 : 0);
        // Letzte Lücke geschafft: Die erste freie Übersetzung kommt morgen (freeAfter, part_head.js), markiert für noteFirstFree
        // Nach dem Ruhen (st.rw) ist der nächste freie Versuch nicht der erste: nicht als solcher markieren (noteFirstFree)
        if (good && ex.type !== 'free' && prevReps < fa && st.reps >= fa) { st.ivl = 1; st.due = addDays(today(), 1); if (!st.rw) st.fp = 1; }
        if (ex.type === 'free') { delete st.fp; delete st.rw; }
        if (!good && c.wasSeen) st.lapses = (st.lapses || 0) + 1;
        if (good) st.ok = (st.ok || 0) + 1; else st.bad = (st.bad || 0) + 1;
        if (good && !ex.sp) delete st.w; else st.w = 1;
        if (hist) noteHist(st, pre, Object.assign({ d:today(), g, t:ex.type[0] }, !good && c.input && !c.gaveUp ? { i:String(c.input).trim().slice(0, 240) } : {}, ex.norm ? { n:ex.norm } : {}, !good && c.wasSeen ? { l:1 } : {}, c.wasSeen && !c.wasDue ? { u:1 } : {}, ex.sp ? { s:good ? 1 : ex.sp.q } : {}));
        if (!st.matured && st.ivl >= MATURE) { st.matured = true; logDay(r.lang, { mat:1 }); }
        if (c.wasDue && wasMature) logDay(r.lang, Object.assign({ revM:1, revMOk:good ? 1 : 0 }, mixed ? {} : { revMR:R0 }));
        DB.st[ex.id] = st;
        if (r.res && r.res.length) Object.assign(r.res[r.res.length - 1], { ivl:st.ivl, pivl:oldIvl });
        const item = itemById(ex.id);
        // Zweiter Versuch: meist die Lücke. Stimmte sie beim Übersetzen schon (keyOk), lag der Fehler woanders;
        // die Lücke prüfte dann nichts, und der verbesserte Rest stünde schon da. Dann noch einmal der ganze Satz.
        // Form der anderen Norm: auch gleich noch einmal, als Lücke mit derselben Norm. Erst der zweite Abruf nach der Korrektur setzt sie fest.
        if (!good || (c.why && c.why.kind === 'norm')) r.queue.push(Object.assign({ type:item.kind === 'order' ? 'tiles' : ex.type === 'free' && c.keyOk && !c.gaveUp ? 'free' : 'cloze', id:ex.id, requeue:true }, ex.norm ? { norm:ex.norm } : {}, ex.sp ? { type:'cloze', sp:ex.sp } : {}));
      }
    }
    if (ex.type === 'dict' && counts && !good) r.queue.push(dictAgain(ex, c));
    if (ex.type === 'gen' && good && ex.data.looked) lookedDone(ex.data.looked);
    // Verbformen: je Muster mitschreiben, und nach einem Fehler das Muster noch einmal. In der Endlosrunde mit zwei Aufgaben Abstand.
    if (ex.type === 'gen' && counts && ex.data.vf) {
      verbNote(ex.data.vf, good);
      if (!good) { if (r.endless) r.queue.push({ type:'gen', gen:r.gen }, { type:'gen', gen:r.gen }); r.queue.push(verbAgain(ex)); }
    }
    if (ex.type === 'gen'  && counts) {
      const g = DB.gen[ex.gen] || (DB.gen[ex.gen] = { ok:0, bad:0 });
      if (good) g.ok++; else g.bad++;
      // Mit der Auswahl gelöst oder etwas anderes gesagt: noch nicht aus dem Kopf gewusst, also kein Schritt zu „sitzt“
      g.recent = (g.recent || []).concat(good && !(ex.data.tip === 'Auswahl' && (c.tip || (c.why && /^(loose|cue)$/.test(c.why.kind)))) ? 1 : 0).slice(-50); if (!ex.word) g.d = today(); if (ex.data.tip === 'Auswahl') g.o = 1;
      if (ex.data.unit) wordNote(r.lang, ex, c, good);
      if (ex.data.kind === 'genus') {
        DB.genus = DB.genus || {}; const gl = DB.genus[r.lang] = DB.genus[r.lang] || {};
        const w = gl[ex.data.word] = gl[ex.data.word] || { ok:0, bad:0 };
        if (good) w.ok++; else w.bad++; w.last = good ? 1 : 0;
        // Seit 24.142.0: richtig in Folge (Abstand bis zur nächsten Frage, genusDue), Tag und Genus (Wörter aus deinen Sätzen
        // stehen nicht in der Liste GENUS; „Genus-Fallen“ im Fortschritt nennt sie mit Artikel)
        w.c = good ? (w.c != null ? w.c : w.ok - 1) + 1 : 0; w.d = today(); w.g = ex.data.g || ex.data.answer;
      }
    }
  }
  runStep(r);
}
// Weiter zur nächsten Aufgabe oder zum Ende. Das Hörstück bleibt die letzte, auch wenn zweite Versuche dazukommen; „Ohne Ton“ lässt es weg
function runStep(r){
  r.idx++;
  if (r.endless && r.idx >= r.queue.length) r.queue.push({ type:'gen', gen:r.gen });
  while (r.queue[r.idx] && r.queue[r.idx].type === 'hoer' && (r.quiet || !pieceById(r.lang, r.queue[r.idx].t) || r.idx < r.queue.length - 1)) { const [h] = r.queue.splice(r.idx, 1); if (!r.quiet && pieceById(r.lang, h.t)) r.queue.push(h); }
  if (r.idx >= r.queue.length) { finishRun(); return; }
  prepCur(); persistRun(); if (S.view === 'text' || S.view === 'dlg') S.view = 'run'; render(); window.scrollTo(0, 0);
}
function finishRun(){
  const r = S.run;
  r.finished = true;
  // Ergebnis des Tagwerks für die Leiste auf „Heute“ (seit 24.171.0): nur die ersten Versuche, nur für heute (DB.tagRes)
  if (r.kind === 'daily') { const g = { ok:0, near:0, bad:0 }; r.queue.forEach(ex => { if (!ex.requeue && g[ex.got] != null) g[ex.got]++; });
    DB.tagRes = Object.assign(DB.tagRes && DB.tagRes.d === today() ? DB.tagRes : { d:today() }, { [r.lang]:[g.ok, g.near, g.bad] }); }
  if (r.kind === 'daily') { r.post = postAfterDaily(r.lang); DB.done[today()] = true; DB.doneLang = DB.doneLang || {}; DB.doneLang[today()] = Object.assign({}, DB.doneLang[today()], { [r.lang]:true }); S.justDone = today(); S.dailyRun = null; DB.run = null; setTimeout(() => refill(r.lang), 500); }
  snapshot();
  // Etappen dieser Runde: was nach der Runde in „Dein Weg“ steht und vorher nicht (A2), dazu Themen-Etappen und die Sätze,
  // die in dieser Runde gefestigt oder verankert wurden. Einmal berechnet, damit die Ansicht beim Neuzeichnen gleich bleibt.
  checkTopics(r.lang);
  r.miles = r.wayBefore ? (() => { const before = new Set(r.wayBefore); return wayEvents().done.filter(e => !before.has(wayKey(e))); })() : [];
  r.crossed = { mature:crossedIn(r, MATURE), anchored:crossedIn(r, ANCHORED) };
  persistWay(); S.mileAll = false; S.topicOpen = null;
  if (r.kind === 'daily') { r.month = monthCard(); keepEnd(r); }
  dictAfter(r);
  if (r.miles.length) buzz('mile');
  // Ruhen nach dem Stand der Leiter (seit 24.135.0; der Vorschlag zum Niveau ist mit 24.173.0 entfallen)
  syncRest(r.lang);
  save(); S.view = 'runDone'; render(); window.scrollTo(0, 0);
}
// Sätze, deren Abstand in dieser Runde die Schwelle überschritten hat; der mit den meisten Fehlern zuerst
function crossedIn(r, th){
  const seen = new Set();
  return (r.res || []).filter(x => x.id && x.ivl != null && (x.pivl || 0) < th && x.ivl >= th && !seen.has(x.id) && seen.add(x.id))
    .map(x => ({ id:x.id, ivl:x.ivl, bad:(DB.st[x.id] && DB.st[x.id].bad) || 0, lapses:(DB.st[x.id] && DB.st[x.id].lapses) || 0 }))
    .sort((a, b) => b.bad - a.bad || b.lapses - a.lapses);
}
// Monatsbilanz beim ersten Tagwerk eines Monats: der Vormonat in drei Zahlen und als Kalender. Einmal je Monat;
// danach verschwindet auch die Monatszeile auf „Heute“. Im Januar dazu das Vorjahr in einer Zeile.
function monthCard(){
  const t = today(), ym = t.slice(0, 7);
  DB.used = DB.used || {};
  if ((DB.used.monthShown || '') >= ym) return null;
  if (Object.keys(DB.done || {}).some(d => DB.done[d] && d.slice(0, 7) === ym && d < t)) return null;
  const [Y, M] = ym.split('-').map(Number), pm = M === 1 ? `${Y - 1}-12` : `${Y}-${String(M - 1).padStart(2, '0')}`;
  const all = Object.keys(DB.log || {}).sort(), days = all.filter(d => d.slice(0, 7) === pm && ['sv', 'es'].some(l => dayPracticed(d, l)));
  if (!days.length) return null;
  DB.used.monthShown = ym;
  const tw = Object.keys(DB.done || {}).filter(d => DB.done[d] && d.slice(0, 7) === pm).length;
  // Neu gefestigt: Bestand am Monatsende minus Bestand davor, je Sprache, mindestens 0
  const gain = l => { const by = matureByDay(all, l), inM = all.filter(d => d.slice(0, 7) === pm), before = all.filter(d => d.slice(0, 7) < pm); return Math.max(0, (inM.length ? by[inM[inM.length - 1]] : 0) - (before.length ? by[before[before.length - 1]] : 0)); };
  /** @type {any} */
  const out = { ym:pm, tw, days:days.length, gain:{ sv:gain('sv'), es:gain('es') }, et:wayEvents().done.filter(e => e.d.slice(0, 7) === pm).length };
  if (M === 1) {
    const yd = all.filter(d => d.slice(0, 4) === String(Y - 1) && ['sv', 'es'].some(l => dayPracticed(d, l)));
    const sumY = k => yd.reduce((a, d) => a + (dayLog(d, 'sv')[k] || 0) + (dayLog(d, 'es')[k] || 0), 0);
    if (yd.length) out.year = { y:Y - 1, days:yd.length, n:sumY('n'), secs:sumY('secs') };
  }
  return out;
}
/* ---------- Vibration als leise Rückmeldung (Android) ---------- */
function buzz(kind){
  if (DB.settings.haptics === false || !navigator.vibrate) return;
  // Etappe: kurz, kurz, lang; falsch: zweimal kurz; richtig: ein Tick
  try { navigator.vibrate(kind === 'mile' ? [14, 70, 14, 70, 60] : kind === 'bad' ? [16, 70, 16] : 10); } catch (e) {}
}
