/* ---------- Datum und Ordnungszahlen (seit 26.12.27) ----------
   Dritter Teil der Übung „Uhrzeiten, Zahlen, Datum“ (genTime in forms.js); vorher kam beides nirgends vor. Fünf Sorten:
   dat   Tag und Monat          den sjuttonde mars · el diecisiete de marzo
   voll  Tag, Monat, Jahr       nur hören und lesen
   ord   Ordnungszahl im Satz   på tredje våningen · en el tercer piso, la cuarta planta
   sek   Jahrhundert            på sjuttonhundratalet = 18. Jahrhundert · siglo dieciocho
   kung  Könige und Päpste      Karl den tolfte · Felipe sexto, aber Alfonso trece
   Die beiden Sprachen sind hier spiegelverkehrt: Schwedisch braucht überall Ordnungszahlen, Spanisch beim Datum gar keine und sonst nur
   bis zehn. Spanische Regeln nach der RAE (Los ordinales, buen uso del español), nachgelesen am 25.12.2026. */
const DATE_MON = {
  sv:['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'],
  es:['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  de:['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember']
};
const MONTH_LEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const SV_ORD = ['', 'första', 'andra', 'tredje', 'fjärde', 'femte', 'sjätte', 'sjunde', 'åttonde', 'nionde', 'tionde', 'elfte', 'tolfte', 'trettonde', 'fjortonde', 'femtonde', 'sextonde', 'sjuttonde', 'artonde', 'nittonde'];
const ES_ORD = ['', 'primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo'];
const DATE_ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
// tjugotredje, trettionde: Nur die Einer werden zur Ordnungszahl
const svOrd = n => (n < 20 ? SV_ORD[n] : SV_TENS[Math.floor(n / 10)] + (SV_ORD[n % 10] || 'nde'));
// form: m vor männlichem Nomen (primer, tercer), f weiblich, '' allein (el tercero)
const esOrd = (n, form) => (form === 'f' ? ES_ORD[n].replace(/o$/, 'a') : form === 'm' && (n === 1 || n === 3) ? ES_ORD[n].replace(/o$/, '') : ES_ORD[n]);
// 1:a, 2:a, 3:e · 1.er, 2.º, 4.ª
const ordDig = (lang, n, form) => (lang === 'sv' ? `${n}:${n % 10 < 3 && n % 10 > 0 && n !== 11 && n !== 12 ? 'a' : 'e'}` : `${n}.${form === 'f' ? 'ª' : form === 'm' && (n === 1 || n === 3) ? 'er' : 'º'}`);
// Sätze: [Satz mit #, Sorte, von, bis, Form]. ord: Grenzen, in denen der Satz glaubwürdig ist, oder eine Liste. sek: erstes und letztes
// Jahrhundert. kung: die Zahl steht fest. Neue Sätze hinten anfügen: die Nummer steht in offenen Aufgaben
const DATE_FRAMES = {
  sv:[['Hon fyller år den #.', 'dat'], ['Mötet är den #.', 'dat'], ['Vi åker den #.', 'dat'], ['Kursen börjar den #.', 'dat'], ['Räkningen ska betalas senast den #.', 'dat'],
    ['Bröllopet är den #.', 'dat'], ['Utställningen öppnar den #.', 'dat'], ['Vi flyttar in den #.', 'dat'], ['Affären är stängd den #.', 'dat'], ['Ansökan ska vara inne senast den #.', 'dat'],
    ['I dag är det den #.', 'dat'], ['Vi ses den #.', 'dat'], ['Konserten har flyttats till den #.', 'dat'], ['Semestern börjar den #.', 'dat'], ['Biljetterna släpps den #.', 'dat'],
    ['Han är född den #.', 'voll', 1950, 2010], ['De gifte sig den #.', 'voll', 1960, 2023], ['Avtalet skrevs under den #.', 'voll', 1990, 2025], ['Huset såldes den #.', 'voll', 1970, 2025],
    ['Vi bor på # våningen.', 'ord', 1, 12], ['Det är # gången jag är här.', 'ord', 1, 10], ['Hon kom på # plats.', 'ord', 1, 20], ['Ta # gatan till höger.', 'ord', 1, 4], ['De väntar sitt # barn.', 'ord', 1, 6],
    ['Vi har kommit till # kapitlet.', 'ord', 2, 12], ['Vi sitter på # raden.', 'ord', 1, 25], ['Han firade sin # födelsedag i lördags.', 'ord', [18, 20, 25, 30, 40, 50, 60, 70, 80, 90]], ['Det är # veckan i rad.', 'ord', 2, 12], ['Hon sprang sitt # maraton i år.', 'ord', 1, 30],
    ['Kyrkan är från #.', 'sek', 13, 20], ['Slottet byggdes på #.', 'sek', 16, 19], ['Romanen utspelar sig på #.', 'sek', 14, 20], ['Staden grundades på #.', 'sek', 13, 18], ['Tavlan målades på #.', 'sek', 15, 20], ['Ordet kom in i svenskan på #.', 'sek', 14, 20], ['Huset är från slutet av #.', 'sek', 17, 20],
    ['Karl # dog i Norge.', 'kung', 12], ['Gustav # sköts på en maskeradbal.', 'kung', 3], ['Erik # fängslades av sin egen bror.', 'kung', 14], ['Karl # tog mark från adeln.', 'kung', 11], ['Unionen med Norge upplöstes under Oscar #.', 'kung', 2],
    ['Carl # Gustaf gifte sig med Silvia.', 'kung', 16], ['Gustav # Adolf stupade vid Lützen.', 'kung', 2], ['Karl # Johan föddes i Frankrike.', 'kung', 14], ['Gustav # Adolf avsattes av sina officerare.', 'kung', 4]],
  es:[['Su cumpleaños es el #.', 'dat'], ['La reunión es el #.', 'dat'], ['Salimos de viaje el #.', 'dat'], ['El curso empieza el #.', 'dat'], ['Hay que pagar el recibo antes del #.', 'dat'],
    ['La boda es el #.', 'dat'], ['La exposición se inaugura el #.', 'dat'], ['Nos mudamos el #.', 'dat'], ['La tienda estará cerrada el #.', 'dat'], ['El plazo termina el #.', 'dat'],
    ['Hoy es #.', 'dat'], ['Nos vemos el #.', 'dat'], ['Han aplazado el concierto al #.', 'dat'], ['Las vacaciones empiezan el #.', 'dat'], ['Las entradas salen a la venta el #.', 'dat'], ['Estamos a #.', 'dat'],
    ['Nació el #.', 'voll', 1950, 2010], ['Se casaron el #.', 'voll', 1960, 2023], ['Firmaron el contrato el #.', 'voll', 1990, 2025], ['Vendieron la casa el #.', 'voll', 1970, 2025],
    ['Vivimos en el # piso.', 'ord', 1, 9, 'm'], ['La oficina está en la # planta.', 'ord', 1, 10, 'f'], ['Es la # vez que vengo.', 'ord', 1, 10, 'f'], ['Quedó en # lugar.', 'ord', 1, 10, 'm'], ['Toma la # calle a la derecha.', 'ord', 1, 4, 'f'],
    ['Esperan su # hijo.', 'ord', 1, 6, 'm'], ['Voy por el # capítulo.', 'ord', 1, 10, 'm'], ['Nos sentamos en la # fila.', 'ord', 1, 10, 'f'], ['Estudia # de Medicina.', 'ord', 1, 6, ''], ['Vive en el #, sin ascensor.', 'ord', 2, 6, ''],
    ['Es la # semana seguida de lluvia.', 'ord', 2, 10, 'f'], ['Ya es su # novela.', 'ord', 2, 10, 'f'],
    ['La iglesia es del siglo #.', 'sek', 12, 19], ['El castillo se construyó en el siglo #.', 'sek', 11, 16], ['La novela se desarrolla en el siglo #.', 'sek', 14, 20], ['La ciudad se fundó en el siglo #.', 'sek', 11, 18], ['El cuadro es de finales del siglo #.', 'sek', 15, 20],
    ['La palabra entró en el español en el siglo #.', 'sek', 12, 20], ['Vivió a principios del siglo #.', 'sek', 13, 20], ['El palacio es de mediados del siglo #.', 'sek', 15, 19],
    ['Felipe # nació en Madrid.', 'kung', 6], ['Felipe # mandó construir El Escorial.', 'kung', 2], ['Alfonso # murió en Roma.', 'kung', 13], ['A Alfonso # lo llaman el Sabio.', 'kung', 10], ['El emperador Carlos # se retiró a Yuste.', 'kung', 5],
    ['Fernando # abolió la Constitución de Cádiz.', 'kung', 7], ['Isabel # murió en París.', 'kung', 2, 2, 'f'], ['Goya retrató a la familia de Carlos #.', 'kung', 4], ['Luis # hizo ampliar Versalles.', 'kung', 14], ['El papa Benedicto # renunció al cargo.', 'kung', 16],
    ['Juan Pablo # nació en Polonia.', 'kung', 2], ['Alfonso # conquistó Toledo.', 'kung', 6], ['Enrique # se casó seis veces.', 'kung', 8]]
};
// Wie oft welche Sorte kommt, je Stufe
const DATE_MIX = { grund:{ dat:65, ord:35 }, mittel:{ dat:45, ord:30, sek:15, kung:10 }, fort:{ dat:32, voll:13, ord:25, sek:17, kung:13 } };
// Alle üblichen Formen, die gewöhnliche zuerst; every: dazu, was nur stillschweigend gilt
function dateForms(lang, sort, o, every){
  const { n, m, y, form = '' } = o;
  if (lang === 'sv') {
    // Im Alltag auch mit der Zahl des Monats: den sjuttonde i tredje
    if (sort === 'dat') return [`${svOrd(n)} ${DATE_MON.sv[m - 1]}`, `${svOrd(n)} i ${svOrd(m)}`].concat(every && n % 10 === 1 && n !== 11 ? `${svOrd(n).replace(/a$/, 'e')} ${DATE_MON.sv[m - 1]}` : []);
    if (sort === 'voll') return svYear(y).slice(0, 1).map(j => `${svOrd(n)} ${DATE_MON.sv[m - 1]} ${j}`);
    if (sort === 'ord') return [svOrd(n)];
    if (sort === 'sek') return [sv99(n - 1) + 'hundratalet'];
    // Bei einem Mann ‹andre›; ‹den andra› ist auch zu hören
    return n < 3 ? [`den ${svOrd(n).replace(/a$/, 'e')}`, `den ${svOrd(n)}`].slice(0, every ? 2 : 1) : [`den ${svOrd(n)}`];
  }
  const mon = m ? DATE_MON.es[m - 1] : '', days = n === 1 ? ['uno', 'primero'] : [es99(n)];
  if (sort === 'dat') return days.map(d => `${d} de ${mon}`).concat(every && m === 9 ? days.map(d => `${d} de setiembre`) : []);
  if (sort === 'voll') return [`${days[0]} de ${mon} de ${esNum(y)}`];
  if (sort === 'ord') return [esOrd(n, form)];
  if (sort === 'sek') return [es99(n)];
  return n === 10 ? ['décimo', 'diez'] : [n < 10 ? esOrd(n, form) : es99(n)];
}
// Eine Erklärung, die zur Aufgabe passt: beim Schreiben die Bildung; beim Hören und Lesen nur, was man verwechselt, sonst keine
function dateNote(lang, sort, o, write){
  const { n, form = '' } = o;
  if (lang === 'sv') {
    if (sort === 'sek') return `‹${sv99(n - 1)}hundratalet› sind die Jahre ${n - 1}00 bis ${n - 1}99, also das ${n}. Jahrhundert.`;
    if (o.short) return `Im Alltag oft mit der Zahl des Monats: ‹${svOrd(n)} i ${svOrd(o.m)}› ist der ${n}.${o.m}.`;
    if (!write) return [7, 17, 20].includes(n) ? 'Nicht verwechseln: ‹sjunde› (7.), ‹sjuttonde› (17.), ‹tjugonde› (20.).' : [3, 13, 30].includes(n) ? 'Nicht verwechseln: ‹tredje› (3.), ‹trettonde› (13.), ‹trettionde› (30.).' : '';
    if (sort === 'kung') return 'Die römische Zahl liest man als Ordnungszahl mit ‹den›: ‹Karl den tolfte›. Bei Männern heißt es ‹förste› und ‹andre›.';
    if (n > 20 && n % 10) return 'Nur die Einer werden zur Ordnungszahl, alles in einem Wort: ‹tjugotredje›.';
    if (n > 12) return 'Ab 13 an die Zahl ‹-de› oder ‹-nde›: ‹femtonde›, ‹tjugonde›, ‹trettionde›.';
    return 'Bis zwölf einzeln zu lernen: ‹fjärde›, ‹femte›, ‹sjätte›, ‹sjunde›, ‹åttonde›, ‹nionde›, ‹tionde›, ‹elfte›, ‹tolfte›.';
  }
  if (o.m && n === 1) return 'Der Erste: in Spanien meist ‹el uno›, in Lateinamerika ‹el primero›. Alle anderen Tage sind Grundzahlen.';
  if (!write) return '';
  if (sort === 'dat') return 'Beim Datum stehen Grundzahlen, keine Ordnungszahlen: ‹el tres de mayo› (der dritte Mai).';
  if (sort === 'sek') return 'Jahrhunderte liest man ab dem elften als Grundzahl: ‹siglo dieciocho›.';
  if (sort === 'kung') return n === 10 ? 'Bei der Zahl X geht beides: ‹décimo› und ‹diez›.' : n < 10 ? 'Könige und Päpste bis neun mit Ordnungszahl: ‹Felipe sexto›. Ab elf mit Grundzahl: ‹Alfonso trece›.' : 'Könige und Päpste ab elf mit Grundzahl: ‹Alfonso trece›. Bis neun mit Ordnungszahl: ‹Felipe sexto›.';
  if (n === 1 || n === 3) return 'Vor einem männlichen Nomen kurz: ‹el primer piso›, ‹el tercer piso›. Sonst voll: ‹el tercero›, ‹la tercera planta›.';
  return form === 'f' ? 'Ordnungszahlen richten sich nach dem Nomen: ‹la cuarta planta›, ‹el cuarto piso›.' : 'Bis zehn einzeln zu lernen: ‹cuarto›, ‹quinto›, ‹sexto›, ‹séptimo›, ‹octavo›, ‹noveno›, ‹décimo›.';
}
// Wie die Zahl geschrieben dasteht: 17/3 (so in Schweden und in Spanien), 3:e, 1700-talet, XVIII
const dateDig = (lang, sort, o) => (sort === 'dat' ? `${o.n}/${o.m}` : sort === 'ord' ? ordDig(lang, o.n, o.form) : sort === 'sek' ? (lang === 'sv' ? `${o.n - 1}00-talet` : DATE_ROM[o.n]) : sort === 'kung' ? DATE_ROM[o.n] : `${o.n}/${o.m} ${o.y}`);
// Dieselbe Angabe, wie man sie eintippt: 17.3., 17.3.1987, 3., 18. Jh.
const dateIn = (sort, o) => (sort === 'dat' ? `${o.n}.${o.m}.` : sort === 'voll' ? `${o.n}.${o.m}.${o.y}` : sort === 'sek' ? `${o.n}. Jh.` : `${o.n}.`);
// Auf Deutsch unter einem Beispielsatz im Themenblatt; Könige mit römischer Zahl
const dateDe = d => (d.ds === 'kung' ? DATE_ROM[d.num] : dateIn(d.ds, { n:d.num, m:d.mon, y:d.jr }));
// Zuletzt benutzte Sätze je Sprache (nur für diese Sitzung), wie bei den Zahlen
const DATE_LAST = {};
function dateFrame(lang, sort){
  const F = DATE_FRAMES[lang], last = DATE_LAST[lang] = DATE_LAST[lang] || [], fits = F.map((f, i) => i).filter(i => F[i][1] === sort);
  const fresh = fits.filter(i => !last.slice(-6).includes(i)), fi = fresh.length ? pick(fresh) : fits.slice().sort((x, y) => last.lastIndexOf(x) - last.lastIndexOf(y))[0];
  last.push(fi); if (last.length > 12) last.shift();
  return fi;
}
function genDate(lang, dir0, canHear){
  const niv = topNiv(lang), mix = DATE_MIX[niv], sort = pickWeighted(Object.keys(mix), k => mix[k]), fi = dateFrame(lang, sort), [, , lo, hi, form = ''] = DATE_FRAMES[lang][fi], span = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  // Lesen ist hier leicht (außer beim Jahrhundert): bei „Fortgeschritten“ hören oder schreiben. Ein volles Datum schreibt niemand in Worten
  const roll = Math.random(); let dir = niv !== 'fort' ? dir0 : canHear && roll < 0.5 ? 'hear' : sort === 'sek' && roll < 0.65 ? 'read' : 'write';
  if (sort === 'voll' && dir === 'write') dir = canHear ? 'hear' : 'read';
  const m = span(1, 12), o = sort === 'dat' || sort === 'voll' ? { n:span(1, MONTH_LEN[m - 1]), m, y:sort === 'voll' ? span(lo, hi) : 0 } : { n:Array.isArray(lo) ? pick(lo) : sort === 'kung' ? lo : span(lo, hi), form };
  return dateTask(lang, fi, o, dir);
}
// Die Aufgabe zu Satz, Angabe und Richtung
function dateTask(lang, fi, o, dir){
  const [tpl, sort] = DATE_FRAMES[lang][fi], write = dir === 'write', forms = dateForms(lang, sort, o);
  // Gesagt wird meist die gewöhnliche Form, manchmal die andere (el primero de mayo; den sjuttonde i tredje)
  const w = !write && forms[1] && Math.random() < 0.25 ? forms[1] : forms[0], say = tpl.replace('#', w), short = lang === 'sv' && sort === 'dat' && w === forms[1];
  const dig = write ? dateDig(lang, sort, o) : dateIn(sort, o);
  /** @type {any} */
  const base = { kind:'time', fr:fi, ds:sort, num:o.n, dig, sym:'', tpl, full:say, trap:'datum', rep:`d${fi}:${o.n}${o.m ? `/${o.m}` : ''}${o.y ? `/${o.y}` : ''}`, note:dateNote(lang, sort, Object.assign({ short }, o), write) };
  if (o.m) base.mon = o.m;
  if (o.y) base.jr = o.y;
  if (o.form) base.form = o.form;
  if (!write) return Object.assign(base, { mode:dir, say, answers:[dig], label:DATE_LABEL[sort === 'dat' || sort === 'voll' ? 'dat' : sort === 'sek' ? 'sek' : 'zahl'][dir] });
  // Richtig ist jede übliche Form: allein, mit dem Artikel davor oder als ganzer Satz
  const all = [w].concat(dateForms(lang, sort, o, true).filter(x => x !== w)), art = lang === 'sv' ? (sort === 'dat' || sort === 'ord' ? ['den'] : sort === 'sek' ? ['på'] : []) : sort === 'dat' ? ['el', 'del', 'al'] : sort === 'sek' ? ['siglo', 'el siglo', 'del siglo', 'en el siglo'] : [];
  // Bei Königen auch ohne ‹den›
  const bare = lang === 'sv' && sort === 'kung' ? all.map(x => x.replace(/^den /, '')) : [];
  return Object.assign(base, { mode:'write', answers:all.concat(bare, art.flatMap(a => all.map(x => `${a} ${x}`)), all.map(x => tpl.replace('#', x))), also:forms.filter(x => x !== w), label:DATE_LABEL[sort === 'dat' ? 'dat' : 'zahl'].write });
}
const DATE_LABEL = {
  dat:{ write:'Schreib das Datum in Worten', read:'Schreib das Datum in Ziffern', hear:'Hör zu und schreib das Datum in Ziffern' },
  sek:{ read:'Das wievielte Jahrhundert?', hear:'Hör zu: das wievielte Jahrhundert?' },
  zahl:{ write:'Schreib die Zahl in Worten', read:'Schreib die Zahl in Ziffern', hear:'Hör zu und schreib die Zahl in Ziffern' }
};
// Was getippt wurde, als Angabe: 17.3., 17/3, 17-3, „17 3“, 1703, 17. März, 17 mars, 17 de marzo; mit Jahr auch zweistellig. Beim
// Jahrhundert 18, XVIII oder 1700. null, wenn sich nichts herauslesen lässt
function dateParse(lang, d, input){
  const v = String(input).trim().toLowerCase().replace(/\s+/g, ' '), roman = DATE_ROM.indexOf(v.replace(/[.\s]/g, '').toUpperCase());
  if (d.ds !== 'dat' && d.ds !== 'voll') {
    if (roman > 0) return { n:roman };
    const x = v.match(/^(\d{1,4})(?:[.:]?\s?(?:a|e|er|º|ª|jh\.?|jahrhundert|-?talet|århundradet)?)\.?$/); if (!x) return null;
    const n = Number(x[1]);
    return d.ds === 'sek' && n >= 1000 && n % 100 === 0 ? { n:n / 100 + 1 } : { n };
  }
  const name = v.match(/^(?:den |el )?(\d{1,2})[.:]?(?:a|e|º)? ?(?:de )?([a-zäåö]{3,})\.?(?: ?(?:de |del )?(\d{4}|\d{2}))?$/);
  const mon = name && [lang, 'de'].map(l => DATE_MON[l].findIndex(w => w === name[2] || (name[2].length === 3 && w.startsWith(name[2])))).find(i => i >= 0);
  const x = name ? (mon == null ? null : [0, name[1], mon + 1, name[3]]) : v.match(/^(\d{1,2})\s?[./,\- ]\s?(\d{1,2})\s?[./,\- ]?\s?(\d{4}|\d{2})?\.?$/) || v.match(/^(\d{2})(\d{2})(\d{4})?$/);
  if (!x) return null;
  const n = Number(x[1]), m = Number(x[2]), y = x[3] == null ? 0 : Number(x[3]), jr = d.jr || 0;
  return { n, m, y:x[3] && String(x[3]).length === 2 && jr % 100 === y ? jr : y };
}
const dateMatches = (lang, d, input) => { const p = dateParse(lang, d, input); return !!p && p.n === d.num && (!d.mon || p.m === d.mon) && (!d.jr || p.y === d.jr); };
// Nach einer falschen Antwort in Ziffern: das Getippte in Worten neben dem Gesagten, beim vollen Datum nur der Teil, der nicht stimmt.
// null, wenn sich daraus nichts Mögliches ergibt
function dateDiff(lang, d, input){
  const p = dateParse(lang, d, input); if (!p || !p.n) return null;
  if (!d.mon) {
    if (p.n > (lang === 'es' && d.ds === 'ord' ? 10 : d.ds === 'sek' ? 21 : 99) || (d.ds === 'sek' && p.n < 11)) return null;
    return [p.n, d.num].map(n => [dateForms(lang, d.ds, { n, form:d.form || '' })[0], dateIn(d.ds, { n })]);
  }
  if (p.m < 1 || p.m > 12 || p.n > 31 || (d.jr && p.y && (p.y < 1000 || p.y > 2100))) return null;
  const day = p.n !== d.num || p.m !== d.mon, year = !!d.jr && p.y !== d.jr;
  if (year && !p.y) return null;
  const sort = day && year ? 'voll' : 'dat', two = [p, { n:d.num, m:d.mon, y:d.jr }];
  return day ? two.map(o => [dateForms(lang, sort, o)[0], dateIn(sort, o)]) : two.map(o => [lang === 'sv' ? svYear(o.y)[0] : esNum(o.y), String(o.y)]);
}
// Beispiel im leeren Feld, nie die Lösung selbst
const dateEg = d => (d.jr ? ['24.12.1987', '6.7.1995'] : d.mon ? ['24.12.', '6.7.'] : d.ds === 'sek' ? ['21'] : ['4', '5']).find(x => x.replace(/\.$/, '') !== d.dig.replace(/\.$/, ''));
