/* ---------- Generatoren: regelbasiert, immer korrekt ---------- */
const pick = a => a[Math.floor(Math.random() * a.length)];
// Zufallsauswahl nach Gewicht (Gewicht 0 = nie). Für Fehlerarten, Satzrahmen und die Reihenfolge im Tagwerk.
function pickWeighted(list, weightOf){
  const w = list.map(weightOf);
  let r = Math.random() * w.reduce((a, x) => a + x, 0);
  for (let i = 0; i < list.length; i++) { if (w[i] > 0 && (r -= w[i]) < 0) return list[i]; }
  for (let i = list.length - 1; i >= 0; i--) if (w[i] > 0) return list[i];
  return list[list.length - 1];
}
// Mischen ohne Verbot: Was gerade dran war (Fehlerart, Thema), kommt als Nächstes nur mit halbem Gewicht. Es bleibt möglich,
// damit sich keine Regel ablesen lässt („gerade war X, also kommt X sicher nicht“).
const REPEAT_DAMP = 0.5;
const capFirst = s => s.charAt(0).toUpperCase() + s.slice(1);

/* Schwedisch: Adjektiv + Substantiv (en/ett, bestimmte Form, Doppelbestimmung) */
// [de, deGenus, dePlural, sv, en|ett, bestimmt, Plural, bestimmter Plural, erlaubte Adjektive, Plural auch]
// „Plural auch“: wo der deutsche Plural noch etwas anderes heißt, [Plural, bestimmter Plural, Bedeutung] (Kleider: auch kläder)
const NOUNS = [
  ['Haus','n','Häuser','hus','ett','huset','hus','husen','gknastbrwvclmy'],
  ['Auto','n','Autos','bil','en','bilen','bilar','bilarna','gknastbrwvc'],
  ['Buch','n','Bücher','bok','en','boken','böcker','böckerna','gknasutbi'],
  ['Zimmer','n','Zimmer','rum','ett','rummet','rum','rummen','gknastbvclmy'],
  ['Stadt','f','Städte','stad','en','staden','städer','städerna','gknasyi'],
  ['Tisch','m','Tische','bord','ett','bordet','bord','borden','gknastbrwvc'],
  ['Stuhl','m','Stühle','stol','en','stolen','stolar','stolarna','gknastbrwvc'],
  ['Apfel','m','Äpfel','äpple','ett','äpplet','äpplen','äpplena','gkasur'],
  ['Wohnung','f','Wohnungen','lägenhet','en','lägenheten','lägenheter','lägenheterna','gknastbclmy'],
  ['Jacke','f','Jacken','jacka','en','jackan','jackor','jackorna','gknastbrwvc'],
  ['Fenster','n','Fenster','fönster','ett','fönstret','fönster','fönstren','gknasc'],
  ['Tasche','f','Taschen','väska','en','väskan','väskor','väskorna','gknastbrwvcl'],
  ['Hund','m','Hunde','hund','en','hunden','hundar','hundarna','gkasuwv'],
  ['Zug','m','Züge','tåg','ett','tåget','tåg','tågen','gknasclm'],
  ['Film','m','Filme','film','en','filmen','filmer','filmerna','nasui'],
  ['Restaurant','n','Restaurants','restaurang','en','restaurangen','restauranger','restaurangerna','gknastby'],
  ['Glas','n','Gläser','glas','ett','glaset','glas','glasen','gknasclt'],
  ['Bett','n','Betten','säng','en','sängen','sängar','sängarna','gknastbvc'],
  ['Brief','m','Briefe','brev','ett','brevet','brev','breven','nasi'],
  ['Straße','f','Straßen','gata','en','gatan','gator','gatorna','gknascl'],
  ['Problem','n','Probleme','problem','ett','problemet','problem','problemen','gknai'],
  ['Kleid','n','Kleider','klänning','en','klänningen','klänningar','klänningarna','gknastbrwvc',['kläder','kläderna','Kleidung']],
  ['Frage','f','Fragen','fråga','en','frågan','frågor','frågorna','gknaui'],
  ['Bild','n','Bilder','bild','en','bilden','bilder','bilderna','gknasti'],
  ['Land','n','Länder','land','ett','landet','länder','länderna','gknasi']
];
// key: [de Grundform, de Stamm zum Deklinieren, [sv grund, t-Form, a-Form, bestimmt Sg (falls anders), Plural (falls anders)], Alternativen]
const ADJS = {
  g:['groß','groß',['stor','stort','stora']],
  k:['klein','klein',['liten','litet','små','lilla','små']],
  n:['neu','neu',['ny','nytt','nya']],
  a:['alt','alt',['gammal','gammalt','gamla']],
  s:['schön','schön',['fin','fint','fina'],[['vacker','vackert','vackra']]],
  u:['gut','gut',['bra','bra','bra']],
  t:['teuer','teur',['dyr','dyrt','dyra']],
  b:['billig','billig',['billig','billigt','billiga']],
  r:['rot','rot',['röd','rött','röda']],
  w:['schwarz','schwarz',['svart','svart','svarta']],
  v:['weiß','weiß',['vit','vitt','vita']],
  c:['sauber','sauber',['ren','rent','rena']],
  l:['leer','leer',['tom','tomt','tomma']],
  m:['kalt','kalt',['kall','kallt','kalla']],
  y:['gemütlich','gemütlich',['mysig','mysigt','mysiga']],
  i:['interessant','interessant',['intressant','intressant','intressanta']]
};
const DE_ART = { m:['ein','der','er'], f:['eine','die','e'], n:['ein','das','es'] };
function svForms(f){ return { base:f[0], t:f[1], a:f[2], defSg:f[3] || f[2], pl:f[4] || f[2] }; }
function genNP(){
  const N = pick(NOUNS);
  const [de, g, dePl, sv, art, def, pl, defPl, allowed, also] = N;
  const key = pick(allowed.split(''));
  const A = ADJS[key];
  const forms = [A[2]].concat(A[3] || []).map(svForms);
  const ett = art === 'ett';
  const type = pick(['indef', 'def', 'def', 'pl', 'defpl', 'defpl', 'pred', 'predpl']);
  const da = DE_ART[g];
  // Mehrdeutiger deutscher Plural: dieselbe Aufgabe mit dem anderen Wort gilt auch, die Erklärung nennt es
  const plAlso = (make, form) => (also ? { answers:forms.map(f => make(f, also[0], also[1])), note:` „${dePl}“ als ${also[2]}: ${form(also)}.` } : { answers:[], note:'' });
  let prompt, answers, note;
  switch (type) {
    case 'indef':
      prompt = `${da[0]} ${A[1]}${da[2]} ${de}`;
      answers = forms.map(f => `${art} ${ett ? f.t : f.base} ${sv}`);
      note = `${sv} ist ein ${art}-Wort, also ${ett ? 't-Form des Adjektivs' : 'Grundform des Adjektivs'}.`;
      break;
    case 'def':
      prompt = `${da[1]} ${A[1]}e ${de}`;
      answers = forms.map(f => `${ett ? 'det' : 'den'} ${f.defSg} ${def}`);
      note = `Doppelte Bestimmtheit: ${ett ? 'det' : 'den'} + Adjektiv auf -a + bestimmte Form (${def}).`;
      break;
    case 'pl': {
      const make = (f, p) => `${f.pl} ${p}`, x = plAlso(make, a => a[0]);
      prompt = `${A[1]}e ${dePl}`;
      answers = forms.map(f => make(f, pl)).concat(x.answers);
      note = `Plural unbestimmt: Adjektiv auf -a, Nomen im Plural (${pl}).${x.note}`;
      break;
    }
    case 'defpl': {
      const make = (f, p, dp) => `de ${f.pl} ${dp}`, x = plAlso(make, a => a[1]);
      prompt = `die ${A[1]}en ${dePl}`;
      answers = forms.map(f => make(f, pl, defPl)).concat(x.answers);
      note = `Doppelte Bestimmtheit im Plural: de + Adjektiv auf -a + ${defPl}.${x.note}`;
      break;
    }
    case 'pred':
      prompt = `${capFirst(da[1])} ${de} ist ${A[0]}.`;
      answers = forms.map(f => `${capFirst(def)} är ${ett ? f.t : f.base}.`);
      note = `Auch nach „är“ passt sich das Adjektiv an: ${sv} ist ein ${art}-Wort.`;
      break;
    default: {
      const make = (f, p, dp) => `${capFirst(dp)} är ${f.pl}.`, x = plAlso(make, a => a[1]);
      prompt = `Die ${dePl} sind ${A[0]}.`;
      answers = forms.map(f => make(f, pl, defPl)).concat(x.answers);
      note = `Nach „är“ im Plural: Adjektiv auf -a (${forms[0].pl}).${x.note}`;
    }
  }
  return { prompt, answers, note, label:'Übersetze ins Schwedische' };
}

/* Schwedisch: Präteritum vs. Perfekt (deutsches Perfekt als Falle) */
// [inf, prät, supinum, de Objekt, sv Objekt, de Partizip, Hilfsverb h/s, langer Zeitraum ok, Erfahrung ok, Frage ok, de Erfahrungsobjekt, sv Erfahrungsobjekt]
/** @type {any[][]} */
const VERBS_SV = [
  ['äta','åt','ätit','Pizza','pizza','gegessen','h',0,1,1],
  ['dricka','drack','druckit','Kaffee','kaffe','getrunken','h',0,0,0],
  ['skriva','skrev','skrivit','einen Brief','ett brev','geschrieben','h',0,1,1],
  ['läsa','läste','läst','das Buch','boken','gelesen','h',0,0,1],
  ['se','såg','sett','den Film','filmen','gesehen','h',0,1,1,'einen Horrorfilm','en skräckfilm'],
  ['gå','gick','gått','früh nach Hause','hem tidigt','gegangen','s',0,0,0],
  ['komma','kom','kommit','zu spät','för sent','gekommen','s',0,1,0],
  ['göra','gjorde','gjort','die Hausaufgaben','läxorna','gemacht','h',0,0,1],
  ['ta','tog','tagit','den Bus','bussen','genommen','h',0,0,0],
  ['köpa','köpte','köpt','ein neues Handy','en ny mobil','gekauft','h',1,0,0],
  ['träffa','träffade','träffat','Anna','Anna','getroffen','h',1,0,0],
  ['springa','sprang','sprungit','zehn Kilometer','tio kilometer','gelaufen','s',0,1,0],
  ['flyga','flög','flugit','nach Island','till Island','geflogen','s',1,1,0],
  ['simma','simmade','simmat','im Meer','i havet','geschwommen','s',1,1,0],
  ['vinna','vann','vunnit','das Spiel','matchen','gewonnen','h',0,1,0,'einen Preis','ett pris'],
  ['glömma','glömde','glömt','den Schlüssel','nyckeln','vergessen','h',0,0,0],
  ['ringa','ringde','ringt','den Arzt','läkaren','angerufen','h',0,0,0],
  ['hitta','hittade','hittat','eine Wohnung','en lägenhet','gefunden','h',1,0,0],
  ['sjunga','sjöng','sjungit','Karaoke','karaoke','gesungen','h',0,1,0],
  ['få','fick','fått','ein Paket','ett paket','bekommen','h',0,0,0],
  ['sova','sov','sovit','schlecht','dåligt','geschlafen','h',0,0,0],
  ['åka','åkte','åkt','nach Stockholm','till Stockholm','gefahren','s',1,1,0]
];
const SUBJ_SV = [['ich','jag','habe','bin'], ['wir','vi','haben','sind'], ['sie','hon','hat','ist'], ['er','han','hat','ist']];
const TIME_SHORT = [['Gestern','Igår'], ['Gestern Abend','Igår kväll'], ['Am Samstag','I lördags'], ['Letzte Woche','Förra veckan'], ['Heute Morgen','I morse']];
const TIME_LONG = [['Letzten Sommer','I somras'], ['Vor zwei Jahren','För två år sedan'], ['Letztes Jahr','Förra året']];
// „seit“: Im Deutschen Präsens, im Schwedischen Perfekt mit i + Zeitraum
const SINCE_SV = [
  ['wohne','wohnen','bott','in Malmö','i Malmö',[['seit zwei Jahren','i två år'],['seit drei Monaten','i tre månader'],['seit einem Jahr','i ett år']]],
  ['arbeite','arbeiten','jobbat','hier','här',[['seit zwei Jahren','i två år'],['seit drei Monaten','i tre månader']],'arbetat'],
  ['lerne','lernen','läst','Schwedisch','svenska',[['seit einem Jahr','i ett år'],['seit drei Monaten','i tre månader']],'pluggat'],
  ['warte','warten','väntat','','',[['seit einer Stunde','i en timme'],['seit zwanzig Minuten','i tjugo minuter']]],
  ['kenne','kennen','känt','Anna','Anna',[['seit Jahren','i flera år'],['seit zehn Jahren','i tio år']],null,true]
];
function genSince(){
  const v = pick(SINCE_SV), t = pick(v[5]), we = Math.random() < 0.4;
  const de = v[7] ? `${we ? 'Wir' : 'Ich'} ${we ? v[1] : v[0]} ${v[3]} ${t[0]}.` : `${we ? 'Wir' : 'Ich'} ${we ? v[1] : v[0]} ${t[0]}${v[3] ? ' ' + v[3] : ''}.`;
  const subj = we ? 'Vi' : 'Jag';
  const objs = [v[4]].filter(Boolean).join(' ');
  const forms = [v[2]].concat(v[6] ? [v[6]] : []);
  const answers = [];
  forms.forEach(f => { answers.push(`${subj} har ${f}${objs ? ' ' + objs : ''} ${t[1]}.`); answers.push(`${subj} har ${f} ${t[1]}${objs ? ' ' + objs : ''}.`); });
  return { prompt:de, answers, label:'Übersetze ins Schwedische', note:`Dauert bis heute an: Perfekt mit „i“ + Zeitraum (${subj.toLowerCase()} har ${v[2]} … ${t[1]}). Im Deutschen steht hier Präsens mit „seit“.`, key:['har', v[2]], keyLabel:'Die Zeitform stimmt' };
}
function genTempus(){
  if (Math.random() < 0.22) return genSince();
  const v = pick(VERBS_SV);
  const [, pret, sup, deObj, svObj, part, aux, long, exp, q, deExp, svExp] = v;
  const frames = ['past', 'past', 'past'];
  if (exp) frames.push('exp', 'exp');
  if (q) frames.push('q');
  const frame = pick(frames);
  const s = pick(SUBJ_SV);
  const auxDe = aux === 'h' ? s[2] : s[3];
  if (frame === 'past') {
    const T = pick(long ? TIME_SHORT.concat(TIME_LONG) : TIME_SHORT);
    const answers = [`${T[1]} ${pret} ${s[1]} ${svObj}.`];
    if (T[1].includes('sedan')) answers.push(`${T[1].replace('sedan', 'sen')} ${pret} ${s[1]} ${svObj}.`);
    answers.push(`${capFirst(s[1])} ${pret} ${svObj} ${T[1].toLowerCase()}.`);
    return { prompt:`${T[0]} ${auxDe} ${s[0]} ${deObj} ${part}.`, answers, label:'Übersetze ins Schwedische',
      note:`Zeitpunkt in der Vergangenheit („${T[1].toLowerCase()}“), also Präteritum: ${pret}, nicht „har ${sup}“.`, key:[pret], keyLabel:'Die Zeitform stimmt' };
  }
  if (frame === 'exp') {
    const o = deExp ? [deExp, svExp] : [deObj, svObj];
    return { prompt:`${capFirst(s[0])} ${auxDe} noch nie ${o[0]} ${part}.`, answers:[`${capFirst(s[1])} har aldrig ${sup} ${o[1]}.`, `${capFirst(s[1])} har inte ${sup} ${o[1]} någon gång.`], label:'Übersetze ins Schwedische',
      note:`Erfahrung ohne Zeitpunkt („noch nie“), also Perfekt: har aldrig ${sup}.`, key:['har', sup], keyLabel:'Die Zeitform stimmt' };
  }
  return { prompt:`Hast du schon ${deObj} ${part}?`, answers:[`Har du ${sup} ${svObj}?`, `Har du redan ${sup} ${svObj}?`, `Har du ${sup} ${svObj} än?`, `Har du ${sup} ${svObj} ännu?`], label:'Übersetze ins Schwedische',
    note:`Kein Zeitpunkt, es geht ums Ergebnis, also Perfekt: har … ${sup}.`, key:['har', sup], keyLabel:'Die Zeitform stimmt' };
}

/* Spanisch: Konjugation mit Kontext-Signal */
// Personen: yo, tú, él/ella/usted, nosotros, ellos/ellas. Die Formen bildet conjugate (verbformen.js)
const REG_ES = [['hablar','sprechen'],['llegar','ankommen'],['trabajar','arbeiten'],['comprar','kaufen'],['escuchar','hören'],['viajar','reisen'],['cocinar','kochen'],['bailar','tanzen'],['estudiar','lernen'],['llamar','anrufen'],['tomar','nehmen'],['cenar','zu Abend essen'],['ayudar','helfen'],['comer','essen'],['beber','trinken'],['aprender','lernen'],['vender','verkaufen'],['correr','rennen'],['comprender','verstehen'],['vivir','wohnen'],['escribir','schreiben'],['abrir','öffnen'],['recibir','bekommen'],['subir','hochgehen'],['decidir','entscheiden']];
const IRR_ES = {
  ser:['sein', { pres:'soy eres es somos son', indef:'fui fuiste fue fuimos fueron', imp:'era eras era éramos eran', subj:'sea seas sea seamos sean' }],
  estar:['sein (Zustand, Ort)', { pres:'estoy estás está estamos están', indef:'estuve estuviste estuvo estuvimos estuvieron', subj:'esté estés esté estemos estén' }],
  ir:['gehen, fahren', { pres:'voy vas va vamos van', indef:'fui fuiste fue fuimos fueron', imp:'iba ibas iba íbamos iban', subj:'vaya vayas vaya vayamos vayan' }],
  tener:['haben', { pres:'tengo tienes tiene tenemos tienen', indef:'tuve tuviste tuvo tuvimos tuvieron', subj:'tenga tengas tenga tengamos tengan' }],
  hacer:['machen', { pres:'hago haces hace hacemos hacen', indef:'hice hiciste hizo hicimos hicieron', subj:'haga hagas haga hagamos hagan' }],
  poder:['können', { pres:'puedo puedes puede podemos pueden', indef:'pude pudiste pudo pudimos pudieron', subj:'pueda puedas pueda podamos puedan' }],
  querer:['wollen', { pres:'quiero quieres quiere queremos quieren', indef:'quise quisiste quiso quisimos quisieron', subj:'quiera quieras quiera queramos quieran' }],
  decir:['sagen', { pres:'digo dices dice decimos dicen', indef:'dije dijiste dijo dijimos dijeron', subj:'diga digas diga digamos digan' }],
  venir:['kommen', { pres:'vengo vienes viene venimos vienen', indef:'vine viniste vino vinimos vinieron', subj:'venga vengas venga vengamos vengan' }],
  saber:['wissen', { pres:'sé sabes sabe sabemos saben', indef:'supe supiste supo supimos supieron', subj:'sepa sepas sepa sepamos sepan' }],
  poner:['stellen, legen', { pres:'pongo pones pone ponemos ponen', indef:'puse pusiste puso pusimos pusieron', subj:'ponga pongas ponga pongamos pongan' }],
  salir:['ausgehen', { pres:'salgo sales sale salimos salen', subj:'salga salgas salga salgamos salgan' }],
  ver:['sehen', { pres:'veo ves ve vemos ven', indef:'vi viste vio vimos vieron', imp:'veía veías veía veíamos veían', subj:'vea veas vea veamos vean' }],
  dar:['geben', { pres:'doy das da damos dan', indef:'di diste dio dimos dieron', subj:'dé des dé demos den' }],
  pensar:['denken', { pres:'pienso piensas piensa pensamos piensan', subj:'piense pienses piense pensemos piensen' }],
  volver:['zurückkommen', { pres:'vuelvo vuelves vuelve volvemos vuelven', subj:'vuelva vuelvas vuelva volvamos vuelvan' }],
  dormir:['schlafen', { pres:'duermo duermes duerme dormimos duermen', indef:'dormí dormiste durmió dormimos durmieron', subj:'duerma duermas duerma durmamos duerman' }],
  pedir:['bestellen, bitten', { pres:'pido pides pide pedimos piden', indef:'pedí pediste pidió pedimos pidieron', subj:'pida pidas pida pidamos pidan' }],
  conocer:['kennen', { pres:'conozco conoces conoce conocemos conocen', subj:'conozca conozcas conozca conozcamos conozcan' }],
  traer:['bringen', { pres:'traigo traes trae traemos traen', indef:'traje trajiste trajo trajimos trajeron', subj:'traiga traigas traiga traigamos traigan' }],
  empezar:['anfangen', { pres:'empiezo empiezas empieza empezamos empiezan', indef:'empecé empezaste empezó empezamos empezaron', subj:'empiece empieces empiece empecemos empiecen' }],
  leer:['lesen', { pres:'leo lees lee leemos leen', indef:'leí leíste leyó leímos leyeron', subj:'lea leas lea leamos lean' }],
  jugar:['spielen', { pres:'juego juegas juega jugamos juegan', indef:'jugué jugaste jugó jugamos jugaron', subj:'juegue juegues juegue juguemos jueguen' }]
};
// Sieben Zeitformen (bis 26.12.11 die ersten vier), jede mit einem Signalwort. w: Gewicht bei der Auswahl
const TENSES_ES = [
  { id:'pres', w:2, de:'Präsens', frame:p => `Normalmente ${p} ___` },
  { id:'indef', w:3, de:'Indefinido', frame:p => `Ayer ${p} ___` },
  { id:'imp', w:2, de:'Imperfecto', frame:p => `Antes ${p} siempre ___` },
  { id:'subj', w:3, de:'Subjuntivo', frame:p => `Es importante que ${p} ___` },
  { id:'fut', w:2, de:'Futur', frame:p => `Mañana ${p} ___` },
  { id:'cond', w:2, de:'Konditional', frame:p => `En ese caso, ${p} ___` },
  { id:'ra', w:3, de:'Imperfecto de subjuntivo', frame:p => `Ojalá ${p} ___` }
];
// Ergänzung je Verb, damit ein ganzer Satz entsteht (vorher „ayer ellas estuvieron“). Jede passt zu allen vier Zeitformen
// (normalmente, ayer, antes siempre, es importante que, mañana, en ese caso, ojalá) und allen Personen: ohne mi/su und ohne Reflexivpronomen.
// Eine Funktion bekommt Personenindex und Zeitform (ser: Einzahl/Mehrzahl, bailar: einmalig/gewohnheitsmäßig).
const CONJ_COMP = {
  ser:p => (p >= 3 ? 'puntuales' : 'puntual'), estar:'en casa', ir:'a clase', tener:'paciencia', hacer:'la compra', poder:'venir', querer:'ayudar',
  decir:'la verdad', venir:'en tren', saber:'la respuesta', poner:'la mesa', salir:'temprano', ver:'las noticias', dar:'las gracias', pensar:'en el futuro',
  volver:'a casa', dormir:'ocho horas', pedir:'ayuda', conocer:'a mucha gente', traer:'el pan', empezar:'a las ocho', leer:'el periódico', jugar:'al fútbol',
  hablar:'por teléfono', llegar:'a tiempo', trabajar:'desde casa', comprar:'fruta', escuchar:'la radio', viajar:'en tren', cocinar:'para todos',
  bailar:(p, t) => (t === 'pres' || t === 'imp' ? 'en las fiestas' : 'en la fiesta'), estudiar:'mucho', llamar:'a los abuelos', tomar:'el autobús', cenar:'en casa',
  ayudar:'en casa', comer:'verdura', beber:'agua', aprender:'algo nuevo', vender:'en el mercado', correr:'diez kilómetros', comprender:'las instrucciones', vivir:'cerca del centro',
  escribir:'a la abuela', abrir:'la ventana', recibir:'a los clientes', subir:'las escaleras', decidir:'rápido',
  tocar:'la guitarra', pagar:'la cuenta', buscar:'trabajo', repetir:'la pregunta', servir:'la cena'
};
const conjComp = (inf, p, t) => { const c = CONJ_COMP[inf]; return typeof c === 'function' ? c(p, t) : c; };
// Die Aufgabe selbst entsteht in part_verb.js (genVerb)


/* ---------- ser oder estar ---------- */
const SER = ['soy', 'eres', 'es', 'somos', 'son'], ESTAR = ['estoy', 'estás', 'está', 'estamos', 'están'], SEIN = ['bin', 'bist', 'ist', 'sind', 'sind'];
const SUBJ_ES = [
  { es:'Yo', de:'Ich', p:0, g:'m' }, { es:'Tú', de:'Du', p:1, g:'m' }, { es:'Ana', de:'Ana', p:2, g:'f' }, { es:'Pablo', de:'Pablo', p:2, g:'m' },
  { es:'Nosotros', de:'Wir', p:3, g:'m' }, { es:'Mis padres', de:'Meine Eltern', p:4, g:'m' }, { es:'Mis hermanas', de:'Meine Schwestern', p:4, g:'f' }
];
const plEs = w => (/[aeiouáéó]$/.test(w) ? w + 's' : w + 'es');
const agree = (m, f, s) => { const sg = s.g === 'f' ? f : m; return s.p >= 3 ? plEs(sg) : sg; };
const SE_STATE = [['cansado', 'cansada', 'müde'], ['enfermo', 'enferma', 'krank'], ['contento', 'contenta', 'zufrieden'], ['nervioso', 'nerviosa', 'nervös', 'Heute, also im Moment: estar nervioso. ser nervioso hieße: ein nervöser Mensch.'], ['preocupado', 'preocupada', 'besorgt'], ['ocupado', 'ocupada', 'beschäftigt'], ['triste', 'triste', 'traurig', 'Heute, also im Moment: estar triste. ser triste hieße: ein trauriger Mensch.']];
const SE_CHAR = [['alto', 'alta', 'groß'], ['simpático', 'simpática', 'nett'], ['inteligente', 'inteligente', 'intelligent'], ['tímido', 'tímida', 'schüchtern'], ['puntual', 'puntual', 'pünktlich'], ['generoso', 'generosa', 'großzügig'], ['divertido', 'divertida', 'lustig']];
const SE_PROF = [['médico', 'médica', 'médicos', 'médicas', 'Arzt', 'Ärztin', 'Ärzte', 'Ärztinnen'], ['profesor', 'profesora', 'profesores', 'profesoras', 'Lehrer', 'Lehrerin', 'Lehrer', 'Lehrerinnen'], ['enfermero', 'enfermera', 'enfermeros', 'enfermeras', 'Krankenpfleger', 'Krankenpflegerin', 'Krankenpfleger', 'Krankenpflegerinnen'], ['estudiante', 'estudiante', 'estudiantes', 'estudiantes', 'Student', 'Studentin', 'Studenten', 'Studentinnen']];
const SE_FROM = [['Alemania', 'Deutschland'], ['Austria', 'Österreich'], ['Suiza', 'der Schweiz'], ['Colombia', 'Kolumbien']];
const KOMMEN = ['komme', 'kommst', 'kommt', 'kommen', 'kommen'];
const SE_LOC = [['en casa', 'zu Hause'], ['en el trabajo', 'bei der Arbeit'], ['en Madrid', 'in Madrid'], ['en el tren', 'im Zug'], ['en la playa', 'am Strand']];
const SE_EVENT = [['La fiesta', 'Die Party', ['en casa de Ana', 'en el parque']], ['El concierto', 'Das Konzert', ['en el parque', 'en el teatro']], ['La reunión', 'Die Besprechung', ['en la oficina', 'en un hotel']], ['La boda', 'Die Hochzeit', ['en un hotel', 'en el parque']]];
const SE_EVLOC = { 'en casa de Ana':'bei Ana', 'en el parque':'im Park', 'en la oficina':'im Büro', 'en un hotel':'in einem Hotel', 'en el teatro':'im Theater' };
const SE_TIME = [['___ las tres.', 'Es ist drei Uhr.', 'son'], ['___ la una.', 'Es ist ein Uhr.', 'es'], ['___ las diez y media.', 'Es ist halb elf.', 'son'], ['Hoy ___ lunes.', 'Heute ist Montag.', 'es'], ['Mañana ___ viernes.', 'Morgen ist Freitag.', 'es'], ['Ya ___ tarde.', 'Es ist schon spät.', 'es']];
const SE_RESULT = [['La puerta', 'Die Tür', 'f', 0, ['abierto', 'cerrado']], ['La tienda', 'Der Laden', 'f', 0, ['abierto', 'cerrado']], ['El banco', 'Die Bank', 'm', 0, ['abierto', 'cerrado']], ['Las ventanas', 'Die Fenster', 'f', 1, ['abierto', 'cerrado']], ['Los platos', 'Die Teller', 'm', 1, ['sucio', 'limpio']]];
const SE_RES_DE = { abierto:'offen', cerrado:'geschlossen', sucio:'schmutzig', limpio:'sauber' };
const SE_SHIFT = [
  ['La película ___ aburrida.', 'Der Film ist langweilig.', 'es', 'aburrido mit ser: langweilig. Mit estar: gelangweilt.'],
  ['Yo ___ aburrido.', 'Ich langweile mich.', 'estoy', 'aburrido mit estar: gelangweilt. Mit ser: langweilig.'],
  ['Ana ___ muy lista.', 'Ana ist sehr klug.', 'es', 'listo mit ser: klug. Mit estar: fertig.'],
  ['Nosotros ___ listos.', 'Wir sind fertig.', 'estamos', 'listo mit estar: fertig. Mit ser: klug.'],
  ['La sopa ___ muy rica.', 'Die Suppe ist sehr lecker.', 'está', 'Von diesem Essen jetzt: estar rico, lecker. Bei Personen heißt ser rico reich.'],
  ['Su tío ___ muy rico.', 'Sein Onkel ist sehr reich.', 'es', 'Bei Personen heißt ser rico reich. estar rico sagt man von Essen: lecker.'],
  ['Pablo ___ muy guapo hoy.', 'Pablo sieht heute sehr gut aus.', 'está', 'guapo mit estar: wie jemand gerade aussieht. Mit ser: wie jemand grundsätzlich ist.', ['se ve', 'luce']]
];
// Andere Verben, die im Satz auch richtig wären, aber nicht zur Wahl stehen (offChoice in part_check.js)
const SE_FIND = ['me encuentro', 'te encuentras', 'se encuentra', 'nos encontramos', 'se encuentran'];
function genSerEstar(){
  const s = pick(SUBJ_ES);
  const frames = [
    [1.4, () => { const a = pick(SE_STATE), today = !!a[3] || Math.random() < 0.5; return [`${s.es} ___ ${agree(a[0], a[1], s)}${today ? ' hoy' : ''}.`, `${s.de} ${SEIN[s.p]}${today ? ' heute' : ''} ${a[2]}.`, ESTAR[s.p], a[3] || 'Zustand, also wie es jemandem gerade geht: estar.']; }],
    [1, () => { const a = pick(SE_CHAR); return [`${s.es} ___ muy ${agree(a[0], a[1], s)}.`, `${s.de} ${SEIN[s.p]} sehr ${a[2]}.`, SER[s.p], 'Eigenschaft, also wie jemand ist: ser.']; }],
    [1, () => { const a = pick(SE_PROF), pl = s.p >= 3, f = s.g === 'f'; return [`${s.es} ___ ${a[(pl ? 2 : 0) + (f ? 1 : 0)]}.`, `${s.de} ${SEIN[s.p]} ${a[4 + (pl ? 2 : 0) + (f ? 1 : 0)]}.`, SER[s.p], 'Beruf: ser, und zwar ohne Artikel.']; }],
    [0.8, () => { const a = pick(SE_FROM); return [`${s.es} ___ de ${a[0]}.`, `${s.de} ${KOMMEN[s.p]} aus ${a[1]}.`, SER[s.p], 'Herkunft: ser de. Auch wenn man im Deutschen „kommen aus“ sagt.']; }],
    [1.4, () => { const a = pick(SE_LOC); return [`${s.es} ___ ${a[0]}.`, `${s.de} ${SEIN[s.p]} ${a[1]}.`, ESTAR[s.p], 'Wo sich jemand befindet: estar.', [SE_FIND[s.p]]]; }],
    [0.9, () => { const e = pick(SE_EVENT), l = pick(e[2]); return [`${e[0]} ___ ${l}.`, `${e[1]} ist ${SE_EVLOC[l]}.`, 'es', 'Wo ein Ereignis stattfindet: ser, nicht estar.', ['se celebra', 'tiene lugar'], ['será']]; }],
    [0.8, () => { const t = pick(SE_TIME); return [t[0], t[1], t[2], 'Uhrzeit, Tag und Datum: ser.']; }],
    [1.3, () => { const t = pick(SE_RESULT), adj = pick(t[4]); const f = t[2] === 'f' ? adj.replace(/o$/, 'a') : adj; return [`${t[0]} ___ ${t[3] ? plEs(f) : f}.`, `${t[1]} ${t[3] ? 'sind' : 'ist'} ${SE_RES_DE[adj]}.`, t[3] ? 'están' : 'está', 'Zustand als Ergebnis (offen, geschlossen, schmutzig): estar.']; }],
    [1, () => pick(SE_SHIFT)]
  ];
  const [es, de, ans, note, also, more = []] = pickWeighted(frames, f => f[0])[1]();
  // Lücke am Satzanfang („___ las tres.“): Der fertige Satz beginnt groß
  return { prompt:es, deLine:de, answers:[ans, ...more], label:'Setz ser oder estar ein', quiet:true, ask:'ser / estar', among:['ser', 'estar'], also, note, gap:true, full:es.startsWith('___') ? capFirst(ans) + es.slice(3) : es.replace('___', ans) };
}

/* ---------- por oder para ---------- */
const PP_PARA = [
  () => pick([['Estudio español ___ trabajar en México.', 'Ich lerne Spanisch, um in Mexiko zu arbeiten.'], ['Ahorro dinero ___ comprar una casa.', 'Ich spare Geld, um ein Haus zu kaufen.'], ['Me levanto temprano ___ llegar a tiempo.', 'Ich stehe früh auf, um pünktlich zu sein.'], ['Necesito gafas ___ leer.', 'Ich brauche eine Brille zum Lesen.'], ['Vamos al mercado ___ comprar fruta.', 'Wir gehen auf den Markt, um Obst zu kaufen.']]).concat('Zweck (um zu): para.'),
  () => { const t = pick([['Este regalo es', 'Dieses Geschenk ist'], ['Esta carta es', 'Dieser Brief ist'], ['Estas flores son', 'Diese Blumen sind']]), w = pick([['ti', 'dich'], ['Ana', 'Ana'], ['mi madre', 'meine Mutter'], ['los niños', 'die Kinder']]); return [`${t[0]} ___ ${w[0]}.`, `${t[1]} für ${w[1]}.`, 'Für wen etwas bestimmt ist: para. Nach Präpositionen heißt es ti, nicht tú.']; },
  () => { const d = pick([['el lunes', 'Montag'], ['el viernes', 'Freitag'], ['mañana', 'morgen']]); return [`Necesito el informe ___ ${d[0]}.`, `Ich brauche den Bericht bis ${d[1]}.`, 'Frist (bis zu einem Zeitpunkt): para.']; },
  () => { const c = pick(['Sevilla', 'Valencia', 'Bilbao', 'Málaga']), h = pick([['diez', 'zehn'], ['ocho', 'acht'], ['cinco', 'fünf']]); return [`El tren ___ ${c} sale a las ${h[0]}.`, `Der Zug nach ${c} fährt um ${h[1]} ab.`, 'Ziel einer Fahrt: para.', ['a']]; },
  () => pick([['___ mí, es demasiado caro.', 'Für mich ist das zu teuer.'], ['___ mí, la película fue aburrida.', 'Für mich war der Film langweilig.'], ['___ ella, el español es fácil.', 'Für sie ist Spanisch leicht.']]).concat('Meinung oder Sicht (für mich): para.')
];
const PP_POR = [
  () => { const g = pick([['la lluvia', 'wegen des Regens'], ['el frío', 'wegen der Kälte'], ['la huelga', 'wegen des Streiks']]); return [`No salimos ___ ${g[0]}.`, `Wir gehen ${g[1]} nicht raus.`, 'Grund (wegen): por.']; },
  () => { const g = pick([['la ayuda', 'die Hilfe'], ['todo', 'alles'], ['el regalo', 'das Geschenk'], ['la invitación', 'die Einladung']]); return [`Gracias ___ ${g[0]}.`, `Danke für ${g[1]}.`, 'Dank für etwas: gracias por.']; },
  () => { const i = pick([['el libro', 'das Buch'], ['la chaqueta', 'die Jacke'], ['la bici', 'das Fahrrad']]), n = pick([15, 20, 50, 80]); return [`Compré ${i[0]} ___ ${n} euros.`, `Ich habe ${i[1]} für ${n} Euro gekauft.`, 'Preis oder Tausch (für 20 Euro): por.']; },
  () => { const w = pick([['el parque', 'durch den Park'], ['el centro', 'durch das Zentrum'], ['la playa', 'am Strand entlang']]); return [`Paseamos ___ ${w[0]}.`, `Wir spazieren ${w[1]}.`, 'Durch oder entlang: por.']; },
  () => pick([['Te lo mando ___ correo.', 'Ich schicke es dir per Post.'], ['Te lo mando ___ email.', 'Ich schicke es dir per E-Mail.'], ['Hablamos ___ teléfono.', 'Wir sprechen am Telefon.']]).concat('Mittel (per Post, am Telefon): por.'),
  () => pick([['Trabajo ___ la mañana.', 'Ich arbeite morgens.'], ['Te llamo ___ la tarde.', 'Ich rufe dich am Nachmittag an.'], ['Salimos ___ la noche.', 'Wir gehen abends aus.']]).concat('Tageszeit: por la mañana, por la tarde, por la noche.')
];
function genPorPara(){
  const para = Math.random() < 0.5;
  const [es, de, note, also] = pick(para ? PP_PARA : PP_POR)();
  const ans = es.startsWith('___') ? (para ? 'Para' : 'Por') : (para ? 'para' : 'por');
  return { prompt:es, deLine:de, answers:[ans.toLowerCase()], label:'Setz por oder para ein', quiet:true, ask:'por / para', among:['por', 'para'], also, note, gap:true, full:es.replace('___', ans) };
}

/* ---------- Stellung von „inte“ und anderen Satzadverbien ---------- */
const ADV_DE = { inte:'nicht', aldrig:'nie', alltid:'immer', ofta:'oft' };
const SUBJ_INTE = [['jag', 'Ich', 'ich', 0], ['du', 'Du', 'du', 1], ['han', 'Er', 'er', 2], ['hon', 'Sie', 'sie', 2], ['vi', 'Wir', 'wir', 3], ['de', 'Sie', 'sie', 4]];
// v, Rest, Adverbien, deutsche Verbformen, Hauptsatz, Nebensatz, vorn (sv), vorn (de), weitere richtige Fassungen [v, Rest] (optional)
/** @type {any[][]} */
const VP_SV = [
  ['kommer', 'idag', ['inte'], ['komme', 'kommst', 'kommt', 'kommen', 'kommen'], '{S} {V} heute {A}', '{s} heute {A} {V}', 'Tyvärr', 'Leider'],
  ['förstår', 'frågan', ['inte'], ['verstehe', 'verstehst', 'versteht', 'verstehen', 'verstehen'], '{S} {V} die Frage {A}', '{s} die Frage {A} {V}', 'Tyvärr', 'Leider'],
  ['jobbar', 'på fredag', ['inte'], ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeiten'], '{S} {V} am Freitag {A}', '{s} am Freitag {A} {V}', 'Tyvärr', 'Leider'],
  ['gillar', 'filmen', ['inte'], ['mag', 'magst', 'mag', 'mögen', 'mögen'], '{S} {V} den Film {A}', '{s} den Film {A} {V}', 'Tyvärr', 'Leider'],
  ['sover', 'bra', ['inte'], ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlafen'], '{S} {V} {A} gut', '{s} {A} gut {V}', 'Just nu', 'Im Moment'],
  ['svarar', '', ['inte', 'aldrig', 'alltid'], ['antworte', 'antwortest', 'antwortet', 'antworten', 'antworten'], '{S} {V} {A}', '{s} {A} {V}', 'På jobbet', 'Bei der Arbeit'],
  ['dricker', 'kaffe', ['aldrig', 'alltid', 'ofta'], ['trinke', 'trinkst', 'trinkt', 'trinken', 'trinken'], '{S} {V} {A} Kaffee', '{s} {A} Kaffee {V}', 'På morgonen', 'Morgens'],
  ['äter', 'kött', ['aldrig', 'ofta'], ['esse', 'isst', 'isst', 'essen', 'essen'], '{S} {V} {A} Fleisch', '{s} {A} Fleisch {V}', 'Hemma', 'Zu Hause'],
  ['kommer', 'för sent', ['aldrig', 'alltid', 'ofta'], ['komme', 'kommst', 'kommt', 'kommen', 'kommen'], '{S} {V} {A} zu spät', '{s} {A} zu spät {V}', 'Till jobbet', 'Zur Arbeit'],
  // Alltag, Arbeit, Natur, Freizeit: damit nicht jede Runde dieselben Bausteine bringt
  ['läser', 'nyheterna', ['aldrig', 'alltid', 'ofta'], ['lese', 'liest', 'liest', 'lesen', 'lesen'], '{S} {V} {A} die Nachrichten', '{s} {A} die Nachrichten {V}', 'På morgonen', 'Morgens'],
  ['cyklar', 'till jobbet', ['aldrig', 'alltid', 'ofta'], ['fahre', 'fährst', 'fährt', 'fahren', 'fahren'], '{S} {V} {A} mit dem Rad zur Arbeit', '{s} {A} mit dem Rad zur Arbeit {V}', 'På sommaren', 'Im Sommer'],
  ['tränar', 'på gymmet', ['aldrig', 'alltid', 'ofta'], ['trainiere', 'trainierst', 'trainiert', 'trainieren', 'trainieren'], '{S} {V} {A} im Fitnessstudio', '{s} {A} im Fitnessstudio {V}', 'Efter jobbet', 'Nach der Arbeit', [['tränar', 'i gymmet']]],
  ['lyssnar', 'på radio', ['aldrig', 'alltid', 'ofta'], ['höre', 'hörst', 'hört', 'hören', 'hören'], '{S} {V} {A} Radio', '{s} {A} Radio {V}', 'I bilen', 'Im Auto'],
  ['pratar', 'svenska', ['aldrig', 'alltid', 'ofta'], ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprechen'], '{S} {V} {A} Schwedisch', '{s} {A} Schwedisch {V}', 'Med grannarna', 'Mit den Nachbarn'],
  ['promenerar', 'i skogen', ['aldrig', 'alltid', 'ofta'], ['gehe', 'gehst', 'geht', 'gehen', 'gehen'], '{S} {V} {A} im Wald spazieren', '{s} {A} im Wald spazieren {V}', 'På helgerna', 'Am Wochenende'],
  ['lagar', 'mat', ['inte', 'aldrig', 'alltid', 'ofta'], ['koche', 'kochst', 'kocht', 'kochen', 'kochen'], '{S} {V} {A}', '{s} {A} {V}', 'På vardagarna', 'Unter der Woche'],
  ['kör', 'bil', ['aldrig', 'alltid', 'ofta'], ['fahre', 'fährst', 'fährt', 'fahren', 'fahren'], '{S} {V} {A} Auto', '{s} {A} Auto {V}', 'I stan', 'In der Stadt'],
  ['betalar', 'kontant', ['aldrig', 'alltid', 'ofta'], ['zahle', 'zahlst', 'zahlt', 'zahlen', 'zahlen'], '{S} {V} {A} bar', '{s} {A} bar {V}', 'I Sverige', 'In Schweden'],
  ['skriver', 'dagbok', ['aldrig', 'alltid', 'ofta'], ['schreibe', 'schreibst', 'schreibt', 'schreiben', 'schreiben'], '{S} {V} {A} Tagebuch', '{s} {A} Tagebuch {V}', 'På kvällen', 'Abends'],
  ['badar', 'i sjön', ['aldrig', 'alltid', 'ofta'], ['bade', 'badest', 'badet', 'baden', 'baden'], '{S} {V} {A} im See', '{s} {A} im See {V}', 'På sommaren', 'Im Sommer'],
  ['åker', 'skidor', ['aldrig', 'alltid', 'ofta'], ['fahre', 'fährst', 'fährt', 'fahren', 'fahren'], '{S} {V} {A} Ski', '{s} {A} Ski {V}', 'På vintern', 'Im Winter'],
  ['plockar', 'svamp', ['aldrig', 'alltid', 'ofta'], ['sammle', 'sammelst', 'sammelt', 'sammeln', 'sammeln'], '{S} {V} {A} Pilze', '{s} {A} Pilze {V}', 'På hösten', 'Im Herbst'],
  ['spelar', 'innebandy', ['aldrig', 'alltid', 'ofta'], ['spiele', 'spielst', 'spielt', 'spielen', 'spielen'], '{S} {V} {A} Unihockey', '{s} {A} Unihockey {V}', 'På onsdagar', 'Mittwochs'],
  ['jobbar', 'hemifrån', ['aldrig', 'alltid', 'ofta'], ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeiten'], '{S} {V} {A} von zu Hause', '{s} {A} von zu Hause {V}', 'På måndagar', 'Montags'],
  ['tar', 'semester i juli', ['aldrig', 'alltid', 'ofta'], ['mache', 'machst', 'macht', 'machen', 'machen'], '{S} {V} {A} im Juli Urlaub', '{s} {A} im Juli Urlaub {V}', 'Numera', 'Inzwischen', [['åker', 'på semester i juli'], ['har', 'semester i juli']]],
  ['glömmer', 'nycklarna', ['aldrig', 'alltid', 'ofta'], ['vergesse', 'vergisst', 'vergisst', 'vergessen', 'vergessen'], '{S} {V} {A} die Schlüssel', '{s} {A} die Schlüssel {V}', 'På morgonen', 'Morgens'],
  ['hittar', 'glasögonen', ['inte'], ['finde', 'findest', 'findet', 'finden', 'finden'], '{S} {V} die Brille {A}', '{s} die Brille {A} {V}', 'Just nu', 'Gerade'],
  ['vet', 'svaret', ['inte'], ['weiß', 'weißt', 'weiß', 'wissen', 'wissen'], '{S} {V} die Antwort {A}', '{s} die Antwort {A} {V}', 'Ärligt talat', 'Ehrlich gesagt'],
  ['ser', 'skillnaden', ['inte'], ['sehe', 'siehst', 'sieht', 'sehen', 'sehen'], '{S} {V} den Unterschied {A}', '{s} den Unterschied {A} {V}', 'Faktiskt', 'Tatsächlich'],
  ['hinner', 'med allt', ['inte', 'aldrig', 'alltid'], ['schaffe', 'schaffst', 'schafft', 'schaffen', 'schaffen'], '{S} {V} {A} alles', '{s} {A} alles {V}', 'Före jul', 'Vor Weihnachten']
];
// Einleitung sv, de, passende Adverbien, Person der Einleitung (0 = ich)
/** @type {any[][]} */
const INTRO_SV = [['Jag vet att', 'Ich weiß, dass', 'inte aldrig alltid ofta', 0], ['Hon säger att', 'Sie sagt, dass', 'inte aldrig alltid ofta', 2], ['Jag tror att', 'Ich glaube, dass', 'inte aldrig alltid ofta', 0], ['Han berättar att', 'Er erzählt, dass', 'inte aldrig alltid ofta', 2], ['Det är synd att', 'Es ist schade, dass', 'inte aldrig', -1], ['Jag undrar om', 'Ich frage mich, ob', 'aldrig alltid ofta', 0]];
const SV_SENT_ADV = ['Tyvärr', 'Ärligt talat', 'Faktiskt', 'Numera'];
function genInte(){
  const vp = pick(VP_SV), adv = pick(vp[2]), s = pick(SUBJ_INTE);
  const fill = (t, cap) => t.replace('{S}', s[1]).replace('{s}', s[2]).replace('{V}', vp[3][s[3]]).replace('{A}', ADV_DE[adv]);
  const roll = Math.random();
  // pos: die geprüfte Stellung als Wortfolge, * = ein beliebiges Wort (das Verb). Stimmt sie, liegt ein Fehler woanders.
  let mk, de, note, pos;
  if (roll < 0.5) {
    const intro = pick(INTRO_SV.filter(x => x[2].split(' ').includes(adv) && !(x[3] === 0 && s[3] === 0)));
    mk = (v, r) => `${intro[0]} ${s[0]} ${adv} ${v}${r ? ' ' + r : ''}.`;
    de = `${intro[1]} ${fill(vp[5])}.`;
    note = `Im Nebensatz steht „${adv}“ vor dem Verb: … ${s[0]} ${adv} ${vp[0]}.`;
    pos = [intro[0].split(' ').pop().toLowerCase(), s[0], adv];
  } else if (roll < 0.75) {
    mk = (v, r) => `${s[0][0].toUpperCase() + s[0].slice(1)} ${v} ${adv}${r ? ' ' + r : ''}.`;
    de = `${fill(vp[4])}.`;
    note = `Im Hauptsatz steht „${adv}“ direkt nach dem Verb: ${s[0]} ${vp[0]} ${adv}.`;
    pos = [s[0], '*', adv];
  } else {
    mk = (v, r) => `${vp[6]} ${v} ${s[0]} ${adv}${r ? ' ' + r : ''}.`;
    de = `${vp[7]} ${fill(vp[4].replace('{S} {V}', '{V} {s}'))}.`;
    note = `Steht etwas anderes vorn, folgt erst das Verb, dann das Subjekt, dann „${adv}“: ${vp[6]} ${vp[0]} ${s[0]} ${adv}.`;
    pos = [vp[6].split(' ').pop().toLowerCase(), '*', s[0], adv];
  }
  const answers = [mk(vp[0], vp[1])].concat((vp[8] || []).map(([v, r]) => mk(v, r)));
  // Steht im Deutschen eine Angabe vorn, darf sie im Schwedischen auch hinten stehen, das Subjekt dann vorn: Du glömmer ofta
  // nycklarna på morgonen (seit 24.154.0; vorher falsch). Satzadverbien wie tyvärr und faktiskt stehen dann hinter dem Verb.
  if (roll >= 0.75) {
    const lead = vp[6][0].toLowerCase() + vp[6].slice(1), mid = SV_SENT_ADV.includes(vp[6]);
    [[vp[0], vp[1]]].concat(vp[8] || []).forEach(([v, r]) => answers.push(`${capFirst(s[0])} ${v} ${mid ? lead + ' ' : ''}${adv}${r ? ' ' + r : ''}${mid ? '' : ' ' + lead}.`));
  }
  answers.slice().forEach(a => { if (/\bidag\b/.test(a)) answers.push(a.replace('idag', 'i dag')); });
  return { prompt:de, answers, label:'Übersetze ins Schwedische', note, pos, posLabel:`Die Stellung von „${adv}“ stimmt` };
}


/* ---------- Konnektoren (B1–B2): Satzlogik. Feste Verbindungen (fatta ett beslut) sind seit 24.88.0 ein Satzbank-Thema (kollok) ---------- */
// [Satz mit ___, Lösung, drei Optionen, Deutsch, Erklärung, was sonst noch richtig ist]
// Die Auswahl steht seit 26.12.41 erst auf Tippen da (d.tip). Darum gilt alles, was im Satz dasselbe heißt; „~när: wenn“ passt in den
// Satz, heißt aber etwas anderes als im Deutschen und zählt als fast richtig, mit dieser Bedeutung (d.loose).
const VERB_SV = [
  ['Det regnade hela dagen. ___ stannade vi inne.', 'Därför', ['Därför', 'Dessutom', 'Däremot'], 'Es regnete den ganzen Tag. Deshalb blieben wir drinnen.', 'därför = deshalb (Folge). Danach Inversion: Därför stannade vi.', ['Följaktligen', 'Alltså', 'Således', 'Av den anledningen', 'På grund av det']],
  ['Lägenheten är billig. ___ ligger den nära stationen.', 'Dessutom', ['Dessutom', 'Däremot', 'Därför'], 'Die Wohnung ist billig. Außerdem liegt sie nah am Bahnhof.', 'dessutom = außerdem (Zusatz).', ['Därtill', 'Därutöver', 'Utöver det']],
  ['Min bror älskar fotboll. Jag ___ tycker att det är tråkigt.', 'däremot', ['däremot', 'dessutom', 'därför'], 'Mein Bruder liebt Fußball. Ich dagegen finde es langweilig.', 'däremot = dagegen (Gegensatz).', ['å andra sidan']],
  ['Vi gick ut ___ det regnade.', 'trots att', ['trots att', 'eftersom', 'så att'], 'Wir gingen raus, obwohl es regnete.', 'trots att = obwohl, danach Nebensatz-Wortstellung.', ['fast', 'fastän', 'även om']],
  ['Jag tar bussen ___ jag inte har något körkort.', 'eftersom', ['eftersom', 'fast', 'medan'], 'Ich nehme den Bus, weil ich keinen Führerschein habe.', 'eftersom = weil. fast = obwohl, medan = während.', ['därför att', 'för att', 'då', 'i och med att', 'emedan']],
  ['Hon pratade tyst ___ barnen inte skulle vakna.', 'så att', ['så att', 'trots att', 'eftersom'], 'Sie sprach leise, damit die Kinder nicht aufwachten.', 'så att = damit, sodass.', ['för att', 'så']],
  ['___ jag lagade mat dukade han bordet.', 'Medan', ['Medan', 'Innan', 'Eftersom'], 'Während ich kochte, deckte er den Tisch.', 'medan = während (gleichzeitig).', ['Samtidigt som', 'Under tiden som', 'Under tiden', '~När: als']],
  ['Ring mig ___ du kommer fram.', 'när', ['när', 'om', 'innan'], 'Ruf mich an, wenn du ankommst.', 'när = wenn (zeitlich, es passiert sicher). om = falls.', ['då', '~så fort: sobald', '~så snart: sobald', '~om: falls']],
  ['Han är inte bara snäll ___ också rolig.', 'utan', ['utan', 'men', 'och'], 'Er ist nicht nur nett, sondern auch witzig.', 'Nach Verneinung heißt „sondern“ utan, nicht men.'],
  ['Tåget var försenat. ___ missade vi mötet.', 'Följaktligen', ['Följaktligen', 'Däremot', 'Dessutom'], 'Der Zug hatte Verspätung. Folglich verpassten wir das Treffen.', 'följaktligen = folglich (gehoben). Danach Inversion: Följaktligen missade vi.', ['Därför', 'Alltså', 'Således', 'Därmed', 'Av den anledningen', 'På grund av det']],
  ['Han har bott här i tio år. ___ pratar han nästan ingen svenska.', 'Ändå', ['Ändå', 'Därför', 'Alltså'], 'Er wohnt seit zehn Jahren hier. Trotzdem spricht er kaum Schwedisch.', 'ändå = trotzdem. Danach Inversion: Ändå pratar han.', ['Trots det', 'Trots detta', 'Likväl', 'Icke desto mindre', 'Inte desto mindre']],
  ['___ jag vet har ingen ringt.', 'Såvitt', ['Såvitt', 'Såsom', 'Sålunda'], 'Soweit ich weiß, hat niemand angerufen.', 'såvitt jag vet = soweit ich weiß.', ['Så vitt', 'Vad', 'Efter vad']],
  ['Du får låna bilen ___ du kör försiktigt.', 'förutsatt att', ['förutsatt att', 'trots att', 'så att'], 'Du darfst dir das Auto leihen, vorausgesetzt, du fährst vorsichtig.', 'förutsatt att = vorausgesetzt, dass.', ['under förutsättning att', 'bara', 'så länge', 'på villkor att', '~om: wenn']],
  ['Vi åker ___ det regnar eller inte.', 'oavsett om', ['oavsett om', 'eftersom', 'medan'], 'Wir fahren, egal ob es regnet oder nicht.', 'oavsett om = egal ob.', ['vare sig', 'antingen', 'oberoende av om']],
  ['___ priserna har stigit handlar folk mindre.', 'I och med att', ['I och med att', 'Trots att', 'Innan'], 'Da die Preise gestiegen sind, kaufen die Leute weniger ein.', 'i och med att = dadurch dass, da. Nach dem Nebensatz folgt Inversion: handlar folk.', ['Eftersom', 'Då', 'Därför att', 'På grund av att']],
  ['Hon pluggar ___ hon arbetar heltid.', 'samtidigt som', ['samtidigt som', 'innan', 'sedan'], 'Sie studiert und arbeitet gleichzeitig Vollzeit.', 'samtidigt som = gleichzeitig, während.', ['medan', 'på samma gång som']],
  ['Det var kallt ute. ___ var det soligt.', 'Å andra sidan', ['Å andra sidan', 'Därför', 'Följaktligen'], 'Draußen war es kalt. Andererseits war es sonnig.', 'å andra sidan = andererseits. Danach Inversion: var det.', ['Däremot', '~Samtidigt: gleichzeitig', '~Dessutom: außerdem']],
  ['Vi ses klockan sju, ___ du inte hör något annat från mig.', 'såvida', ['såvida', 'eftersom', 'därför'], 'Wir sehen uns um sieben, sofern du nichts anderes von mir hörst.', 'såvida inte = sofern nicht, es sei denn. „inte“ steht im Nebensatz vor dem Verb.', ['om', 'ifall', 'så länge']],
  ['___ hon var sjuk gick hon till jobbet.', 'Fastän', ['Fastän', 'Eftersom', 'Sedan'], 'Obwohl sie krank war, ging sie zur Arbeit.', 'fastän = obwohl (wie trots att).', ['Trots att', 'Fast', 'Även om']],
  ['Det var mörkt, ___ vi tände ljus.', 'så', ['så', 'för', 'men'], 'Es war dunkel, also zündeten wir Kerzen an.', 'så = also, deshalb (Folge).', ['varför']],
  ['Jag kan inte komma, ___ jag är sjuk.', 'för', ['för', 'så', 'fast'], 'Ich kann nicht kommen, denn ich bin krank.', 'för = denn, danach normale Wortstellung.', ['eftersom', 'därför att', 'för att', 'då', 'ty']],
  ['Ta på dig jackan, ___ fryser du.', 'annars', ['annars', 'därför', 'dessutom'], 'Zieh dir die Jacke an, sonst frierst du.', 'annars = sonst. Danach Inversion: annars fryser du.', ['i annat fall', 'eljest']],
  ['Bussen kom aldrig. ___ tog vi en taxi.', 'I stället', ['I stället', 'Dessutom', 'Annars'], 'Der Bus kam nie. Stattdessen nahmen wir ein Taxi.', 'i stället = stattdessen. Danach Inversion: I stället tog vi.', ['Istället']],
  ['Lägenheten är ___ liten, men den har en stor balkong.', 'visserligen', ['visserligen', 'dessutom', 'därför'], 'Die Wohnung ist zwar klein, aber sie hat einen großen Balkon.', 'visserligen … men = zwar … aber.', ['förvisso', 'i och för sig', '~visst: anscheinend']],
  ['Vi kan ___ ta tåget eller flyga.', 'antingen', ['antingen', 'både', 'medan'], 'Wir können entweder den Zug nehmen oder fliegen.', 'antingen … eller = entweder … oder. varken … eller = weder … noch.'],
  ['Han dricker ___ kaffe eller te, bara vatten.', 'varken', ['varken', 'antingen', 'både'], 'Er trinkt weder Kaffee noch Tee, nur Wasser.', 'varken … eller = weder … noch.', ['vare sig']],
  ['Hon talar ___ spanska och portugisiska.', 'både', ['både', 'varken', 'antingen'], 'Sie spricht sowohl Spanisch als auch Portugiesisch.', 'både … och = sowohl … als auch.'],
  ['Tvätta händerna ___ du äter.', 'innan', ['innan', 'tills', 'sedan'], 'Wasch dir die Hände, bevor du isst.', 'innan = bevor. sedan = seit, nachdem; tills = bis.'],
  ['Vänta här ___ jag kommer tillbaka.', 'tills', ['tills', 'innan', 'medan'], 'Warte hier, bis ich zurückkomme.', 'tills = bis (zeitlich).', ['till dess att', 'tills dess att', 'till dess']],
  ['___ hon flyttade hit har hon bytt jobb två gånger.', 'Sedan', ['Sedan', 'Innan', 'Tills'], 'Seit sie hierhergezogen ist, hat sie zweimal die Stelle gewechselt.', 'sedan = seit, mit Perfekt im Hauptsatz: har hon bytt.', ['Sen', 'Ända sedan', 'Alltsedan']],
  ['Ring mig ___ du vet något!', 'så fort', ['så fort', 'trots att', 'så att'], 'Ruf mich an, sobald du etwas weißt!', 'så fort = sobald.', ['så snart', 'så fort som', 'så snart som', '~när: wenn']],
  ['Matchen spelas ___ det regnar.', 'även om', ['även om', 'eftersom', 'så att'], 'Das Spiel findet statt, auch wenn es regnet.', 'även om = auch wenn, selbst wenn.', ['även ifall', 'till och med om', '~trots att: obwohl', '~fast: obwohl', '~fastän: obwohl']],
  ['___ mer jag läser om saken, desto mindre förstår jag.', 'Ju', ['Ju', 'Så', 'Än'], 'Je mehr ich darüber lese, desto weniger verstehe ich.', 'ju … desto = je … desto.'],
  ['Du får stanna ___ du vill.', 'så länge', ['så länge', 'så att', 'trots att'], 'Du darfst bleiben, solange du willst.', 'så länge = solange.', ['så länge som']],
  ['Han lämnade festen ___ säga hej då till någon.', 'utan att', ['utan att', 'så att', 'eftersom'], 'Er verließ die Party, ohne sich von jemandem zu verabschieden.', 'utan att = ohne zu.'],
  ['Hon sparar varje månad ___ kunna resa till Japan.', 'för att', ['för att', 'så att', 'eftersom'], 'Sie spart jeden Monat, um nach Japan reisen zu können.', 'för att = um zu.', ['i syfte att']],
  ['Han beter sig ___ ingenting har hänt.', 'som om', ['som om', 'även om', 'så att'], 'Er benimmt sich, als ob nichts passiert wäre.', 'som om = als ob, mit normaler Zeitform: som om ingenting har hänt.', ['precis som om', 'som att', 'såsom om']],
  ['Tåget var försenat, ___ gjorde att vi missade mötet.', 'vilket', ['vilket', 'som', 'vad'], 'Der Zug hatte Verspätung, was dazu führte, dass wir die Besprechung verpassten.', 'vilket = was, bezogen auf den ganzen Satz davor. som bezieht sich nur auf ein Wort.', ['något som', 'och det']],
  ['Jag kan inte komma i morgon. Jag ska ___ till tandläkaren.', 'nämligen', ['nämligen', 'däremot', 'annars'], 'Ich kann morgen nicht kommen. Ich muss nämlich zum Zahnarzt.', 'nämligen = nämlich; steht nach dem Verb.', ['~ju: ja']],
  ['Butiken stänger om tio minuter. Vi måste ___ skynda oss.', 'alltså', ['alltså', 'däremot', 'visserligen'], 'Der Laden schließt in zehn Minuten. Wir müssen uns also beeilen.', 'alltså = also, folglich.', ['därför', 'således', 'följaktligen']],
  ['Planen är bra. Den är ___ ganska dyr.', 'dock', ['dock', 'därför', 'alltså'], 'Der Plan ist gut. Er ist allerdings ziemlich teuer.', 'dock = jedoch, allerdings (gehoben); steht nach dem Verb.', ['däremot', 'emellertid']],
  ['Först tvättar man grönsakerna, ___ skär man dem i bitar.', 'sedan', ['sedan', 'innan', 'medan'], 'Zuerst wäscht man das Gemüse, dann schneidet man es in Stücke.', 'sedan = dann, danach, mit Inversion: sedan skär man. Umgangssprachlich: sen.', ['sen', 'därefter', 'därpå', 'efter det']]
];
const VERB_ES = [
  ['Estudió mucho; ___, suspendió el examen.', 'sin embargo', ['sin embargo', 'por lo tanto', 'además'], 'Er hat viel gelernt; trotzdem ist er durchgefallen.', 'sin embargo = trotzdem, jedoch (Gegensatz).', ['no obstante', 'aun así', 'a pesar de ello', 'a pesar de eso', 'a pesar de todo', 'pese a ello', 'con todo']],
  ['No tenía dinero; ___, no fue al concierto.', 'por lo tanto', ['por lo tanto', 'sin embargo', 'en cambio'], 'Er hatte kein Geld; deshalb ging er nicht zum Konzert.', 'por lo tanto = deshalb, folglich.', ['por tanto', 'por consiguiente', 'en consecuencia', 'por eso', 'por ello', 'por esa razón', 'por esta razón', 'por ese motivo', 'por este motivo']],
  ['El hotel es barato y, ___, está en el centro.', 'además', ['además', 'en cambio', 'sin embargo'], 'Das Hotel ist günstig und liegt außerdem im Zentrum.', 'además = außerdem.', ['encima', 'aparte', 'asimismo']],
  ['A mí me encanta el frío; mi hermana, ___, prefiere el verano.', 'en cambio', ['en cambio', 'además', 'por eso'], 'Ich liebe die Kälte; meine Schwester dagegen mag lieber den Sommer.', 'en cambio = dagegen.', ['por el contrario', 'por su parte', 'sin embargo']],
  ['Te lo explico ___ lo entiendas.', 'para que', ['para que', 'porque', 'aunque'], 'Ich erkläre es dir, damit du es verstehst.', 'para que = damit, immer mit Subjuntivo.', ['a fin de que', 'con el fin de que', 'de modo que', 'de manera que', 'de forma que']],
  ['___ hacía frío, salimos a pasear.', 'Aunque', ['Aunque', 'Porque', 'Como'], 'Obwohl es kalt war, gingen wir spazieren.', 'aunque = obwohl.', ['Si bien', 'A pesar de que', 'Pese a que', 'Aun cuando']],
  ['___ no contestabas, te dejé un mensaje.', 'Como', ['Como', 'Porque', 'Aunque'], 'Da du nicht geantwortet hast, habe ich dir eine Nachricht hinterlassen.', 'Am Satzanfang heißt „da, weil“ como, nicht porque.', ['Ya que', 'Puesto que', 'Dado que', 'Visto que', 'En vista de que']],
  ['No es caro, ___ barato.', 'sino', ['sino', 'pero', 'sin embargo'], 'Es ist nicht teuer, sondern billig.', 'Nach Verneinung heißt „sondern“ sino.'],
  ['Llámame en ___ llegues.', 'cuanto', ['cuanto', 'cuando', 'mientras'], 'Ruf mich an, sobald du ankommst.', 'en cuanto = sobald; bei Zukünftigem mit Subjuntivo.'],
  ['Iremos a la playa ___ que no llueva.', 'siempre', ['siempre', 'aunque', 'ya'], 'Wir fahren an den Strand, sofern es nicht regnet.', 'siempre que + Subjuntivo = sofern, vorausgesetzt dass.', ['con tal de', 'a condición de', 'con la condición de', '~en caso de: falls']],
  ['Llovía a cántaros; ___, el partido se jugó.', 'no obstante', ['no obstante', 'por consiguiente', 'además'], 'Es regnete in Strömen; dennoch wurde das Spiel ausgetragen.', 'no obstante = dennoch, jedoch (gehoben).', ['sin embargo', 'aun así', 'a pesar de ello', 'a pesar de eso', 'a pesar de todo', 'pese a ello', 'con todo']],
  ['Ha subido el precio de la gasolina; ___, la gente usa más el tren.', 'por consiguiente', ['por consiguiente', 'no obstante', 'en cambio'], 'Der Benzinpreis ist gestiegen; folglich nutzen die Leute mehr den Zug.', 'por consiguiente = folglich.', ['por lo tanto', 'por tanto', 'en consecuencia', 'por eso', 'por ello', 'por esa razón', 'por esta razón', 'por ese motivo', 'por este motivo']],
  ['Te presto el coche ___ me lo devuelvas mañana.', 'con tal de que', ['con tal de que', 'a pesar de que', 'ya que'], 'Ich leihe dir das Auto, vorausgesetzt, du gibst es mir morgen zurück.', 'con tal de que = vorausgesetzt, dass; immer mit Subjuntivo.', ['siempre que', 'siempre y cuando', 'a condición de que', 'con la condición de que', 'mientras']],
  ['No iré ___ me lo pidas tú.', 'a no ser que', ['a no ser que', 'puesto que', 'así que'], 'Ich gehe nicht hin, es sei denn, du bittest mich darum.', 'a no ser que = es sei denn; immer mit Subjuntivo.', ['a menos que', 'salvo que', 'excepto que']],
  ['___ estás aquí, ayúdame con esto.', 'Ya que', ['Ya que', 'Aunque', 'Para que'], 'Wo du schon hier bist, hilf mir dabei.', 'ya que = da ja, wo schon (bekannter Grund).', ['Puesto que', 'Como', 'Dado que', 'Visto que', '~Ahora que: jetzt, wo']],
  ['___ de que estaba cansado, siguió trabajando.', 'A pesar', ['A pesar', 'En vez', 'Antes'], 'Obwohl er müde war, arbeitete er weiter.', 'a pesar de que = obwohl.'],
  ['No solo no me ayudó, ___ se rio de mí.', 'sino que', ['sino que', 'pero', 'sin embargo'], 'Er hat mir nicht nur nicht geholfen, sondern mich sogar ausgelacht.', 'Vor einem konjugierten Verb heißt „sondern“ sino que.', ['sino que encima', 'sino que además', 'sino que incluso']],
  ['Hacía mucho calor, ___ nos quedamos en casa.', 'así que', ['así que', 'aunque', 'para que'], 'Es war sehr heiß, also blieben wir zu Hause.', 'así que = also, deshalb (Folge).', ['de modo que', 'de manera que', 'de forma que', 'por lo que', 'conque', 'por eso', 'por lo tanto', 'por tanto']],
  ['Mi hermano es muy ordenado, ___ yo soy un desastre.', 'mientras que', ['mientras que', 'ya que', 'así que'], 'Mein Bruder ist sehr ordentlich, während ich ein Chaot bin.', 'mientras que = während (Gegensatz).', ['mientras', 'en tanto que', 'en cambio', '~pero: aber', '~y: und']],
  ['___ a la economía, el informe es optimista.', 'En cuanto', ['En cuanto', 'A pesar', 'Por lo tanto'], 'Was die Wirtschaft betrifft, ist der Bericht optimistisch.', 'en cuanto a = was … betrifft.', ['Respecto', 'Con respecto', 'En lo que respecta', 'Por lo que respecta', 'En lo referente']],
  ['___ lo que dices, mañana hará buen tiempo.', 'Según', ['Según', 'Mientras', 'Aunque'], 'Nach dem, was du sagst, wird das Wetter morgen schön.', 'según = laut, nach.', ['De acuerdo con', 'Conforme a', 'Por', 'A juzgar por']],
  ['Estudia mucho ___ aprobar.', 'con el fin de', ['con el fin de', 'a pesar de', 'en lugar de'], 'Er lernt viel, um zu bestehen.', 'con el fin de + Infinitiv = um zu (gehoben).', ['para', 'a fin de', 'con el objetivo de', 'con el propósito de', 'con la intención de', 'con objeto de']],
  ['Llegó tarde; ___, perdió el tren.', 'por eso', ['por eso', 'sin embargo', 'en cambio'], 'Er kam spät; deshalb verpasste er den Zug.', 'por eso = deshalb, alltäglicher als por lo tanto.', ['por lo tanto', 'por tanto', 'por consiguiente', 'en consecuencia', 'por ello', 'por esa razón', 'por esta razón', 'por ese motivo', 'por este motivo']],
  ['Es una persona muy discreta; ___, no habla mucho de sí misma.', 'es decir', ['es decir', 'sin embargo', 'aunque'], 'Sie ist ein sehr zurückhaltender Mensch, das heißt, sie spricht nicht viel über sich.', 'es decir = das heißt.', ['o sea', 'esto es', 'en otras palabras', 'dicho de otro modo']],
  ['___ llegues a casa, mándame un mensaje.', 'Cuando', ['Cuando', 'Si', 'Porque'], 'Wenn du zu Hause ankommst, schick mir eine Nachricht.', 'cuando + Subjuntivo für die Zukunft: cuando llegues. si steht nie mit Subjuntivo Präsens.', ['~En cuanto: sobald', '~Apenas: sobald', '~Tan pronto como: sobald']],
  ['Salimos ___ de que empezara a llover.', 'antes', ['antes', 'en vez', 'por'], 'Wir gingen los, bevor es zu regnen begann.', 'antes de que + Subjuntivo = bevor.'],
  ['Hablaba ___ si nada hubiera pasado.', 'como', ['como', 'aunque', 'porque'], 'Er sprach, als ob nichts passiert wäre.', 'como si + Subjuntivo Imperfecto = als ob.', ['igual que']],
  ['Lo hizo ___ que nadie se diera cuenta.', 'sin', ['sin', 'aunque', 'porque'], 'Er tat es, ohne dass es jemand merkte.', 'sin que + Subjuntivo = ohne dass.'],
  ['Trabaja muchísimo; ___, nunca tiene dinero.', 'aun así', ['aun así', 'por eso', 'es decir'], 'Er arbeitet sehr viel; trotzdem hat er nie Geld.', 'aun así = trotzdem, dennoch.', ['sin embargo', 'no obstante', 'a pesar de ello', 'a pesar de eso', 'a pesar de todo', 'pese a ello', 'con todo', 'así y todo']],
  ['___ estudies, sin práctica no aprobarás.', 'Por mucho que', ['Por mucho que', 'Ya que', 'Para que'], 'So viel du auch lernst, ohne Übung wirst du nicht bestehen.', 'por mucho que + Subjuntivo = so sehr auch, wie viel auch.', ['Por más que', '~Aunque: auch wenn']],
  ['Hay muchas opciones; ___, podemos ir en tren o en autobús.', 'por ejemplo', ['por ejemplo', 'sin embargo', 'en cambio'], 'Es gibt viele Möglichkeiten; zum Beispiel können wir mit dem Zug oder mit dem Bus fahren.', 'por ejemplo = zum Beispiel.'],
  ['Primero lava las verduras y ___ córtalas en trozos.', 'luego', ['luego', 'antes', 'mientras'], 'Wasch zuerst das Gemüse und schneide es dann in Stücke.', 'luego = dann, danach; auch: después.', ['después', 'a continuación', 'seguidamente', '~entonces: dann, in dem Fall', '~más tarde: später']],
  ['No he terminado el informe; ___ lo he empezado.', 'ni siquiera', ['ni siquiera', 'por eso', 'además'], 'Ich habe den Bericht nicht fertig; ich habe ihn nicht einmal angefangen.', 'ni siquiera = nicht einmal.', ['ni', 'ni tan siquiera']],
  ['Iré a la fiesta ___ esté cansado.', 'aunque', ['aunque', 'porque', 'para que'], 'Ich gehe zur Party, auch wenn ich müde bin.', 'aunque + Subjuntivo = auch wenn (offen, ob es so kommt).', ['aun cuando', 'a pesar de que', 'pese a que']],
  ['Se quedó en casa ___ estaba enfermo.', 'porque', ['porque', 'aunque', 'para que'], 'Er blieb zu Hause, weil er krank war.', 'porque = weil, mit Indikativ.', ['ya que', 'puesto que', 'dado que', 'pues', 'debido a que']],
  ['___ la lluvia, el vuelo salió puntual.', 'A pesar de', ['A pesar de', 'Debido a', 'Gracias a'], 'Trotz des Regens startete der Flug pünktlich.', 'a pesar de + Nomen = trotz.', ['Pese a', 'Aun con']],
  ['El tren no funcionaba, ___ fuimos en coche.', 'de modo que', ['de modo que', 'aunque', 'mientras'], 'Der Zug fuhr nicht, also fuhren wir mit dem Auto.', 'de modo que = sodass, also (Folge).', ['así que', 'de manera que', 'de forma que', 'por lo que', 'conque', 'por eso', 'por lo tanto', 'por tanto']],
  ['___ terminó la reunión, todos se fueron a casa.', 'En cuanto', ['En cuanto', 'Aunque', 'Para que'], 'Sobald die Besprechung zu Ende war, gingen alle nach Hause.', 'en cuanto = sobald; über Vergangenes mit Indikativ: en cuanto terminó.', ['Apenas', 'Tan pronto como', 'Una vez que', 'No bien', '~Cuando: als', '~Una vez: einmal, nachdem']],
  ['Me encanta esta ciudad. ___, es demasiado cara.', 'Eso sí', ['Eso sí', 'Por eso', 'Es decir'], 'Ich liebe diese Stadt. Allerdings ist sie zu teuer.', 'eso sí = allerdings (Einschränkung, umgangssprachlich).', ['Ahora bien', 'Sin embargo', 'No obstante', '~Aun así: trotzdem']],
  ['Ponte el abrigo, ___ hace mucho frío.', 'que', ['que', 'aunque', 'para que'], 'Zieh den Mantel an, denn es ist sehr kalt.', 'que = denn, umgangssprachlich nach einer Aufforderung.', ['porque', 'pues', 'ya que', 'puesto que']],
  ['A ___ que pasaban los años, se volvía más tranquilo.', 'medida', ['medida', 'causa', 'menos'], 'Je mehr Jahre vergingen, desto ruhiger wurde er.', 'a medida que = in dem Maße, wie; je mehr.'],
  ['Iremos de excursión, ___ llueva.', 'a menos que', ['a menos que', 'para que', 'porque'], 'Wir machen einen Ausflug, es sei denn, es regnet.', 'a menos que + Subjuntivo = es sei denn.', ['a no ser que', 'salvo que', 'excepto que']],
  ['Ya no fuma; ___, hace deporte todos los días.', 'es más', ['es más', 'sin embargo', 'aun así'], 'Er raucht nicht mehr; mehr noch, er treibt jeden Tag Sport.', 'es más = mehr noch, ja sogar.', ['más aún', '~de hecho: tatsächlich', '~además: außerdem', '~incluso: sogar']]
];
// cue: Anfang des gesuchten Worts in der Lücke („y…“), wenn du beim letzten Mal ein anderes richtiges geschrieben hast (wordTask, part_head.js)
const verbindTask = ([p, a, opts, de, note, more = []], cue) => {
  const low = t => t.toLowerCase();
  const loose = Object.fromEntries(more.filter(x => x[0] === '~').map(x => { const [w, m] = x.slice(1).split(': '); return [low(w), m]; }));
  return Object.assign({ prompt:p, deLine:de, answers:[a, ...more.filter(x => x[0] !== '~')].map(low), label:'Welches Wort passt?', quiet:true, hint:opts.slice().sort(() => Math.random() - 0.5).join(' / '), tip:'Auswahl', note, gap:true, full:p.replace('___', a) }, Object.keys(loose).length ? { loose } : {}, cue ? { cue } : {});
};
const genVerbind = list => () => verbindTask(pick(list));

/* ---------- Verben mit Präposition: tänka på, vänta på, soñar con, depender de ---------- */
const PREP_SV = [
  ['Jag tänker ofta ___ dig.', 'på', ['på', 'om', 'över'], 'Ich denke oft an dich.', 'tänka på = denken an.'],
  ['Vi väntar ___ bussen.', 'på', ['på', 'för', 'till'], 'Wir warten auf den Bus.', 'vänta på = warten auf.'],
  ['Hon är rädd ___ hundar.', 'för', ['för', 'av', 'över'], 'Sie hat Angst vor Hunden.', 'rädd för = Angst haben vor.'],
  ['Han är intresserad ___ historia.', 'av', ['av', 'för', 'i'], 'Er interessiert sich für Geschichte.', 'intresserad av = interessiert an.'],
  ['Jag är trött ___ regnet.', 'på', ['på', 'med', 'över'], 'Ich habe den Regen satt.', 'trött på = etwas satthaben.'],
  ['Det beror ___ vädret.', 'på', ['på', 'från', 'om'], 'Das hängt vom Wetter ab.', 'bero på = abhängen von.'],
  ['Vi skrattade ___ skämtet.', 'åt', ['åt', 'på', 'om'], 'Wir lachten über den Witz.', 'skratta åt = lachen über.'],
  ['Hon är stolt ___ sina barn.', 'över', ['över', 'av', 'på'], 'Sie ist stolz auf ihre Kinder.', 'stolt över = stolz auf.'],
  ['Jag drömmer ___ en resa till Japan.', 'om', ['om', 'på', 'av'], 'Ich träume von einer Reise nach Japan.', 'drömma om = träumen von.'],
  ['Han är kär ___ henne.', 'i', ['i', 'på', 'med'], 'Er ist in sie verliebt.', 'kär i = verliebt in.'],
  ['Hon är gift ___ en svensk.', 'med', ['med', 'till', 'åt'], 'Sie ist mit einem Schweden verheiratet.', 'gift med = verheiratet mit.'],
  ['Jag letar ___ mina nycklar.', 'efter', ['efter', 'på', 'för'], 'Ich suche meine Schlüssel.', 'leta efter = suchen nach.'],
  ['Tack ___ hjälpen!', 'för', ['för', 'på', 'om'], 'Danke für die Hilfe!', 'tack för = danke für.'],
  ['Han är bra ___ matte.', 'på', ['på', 'för', 'med'], 'Er ist gut in Mathe.', 'bra på = gut in.', ['i']],
  ['Jag har vant mig ___ kylan.', 'vid', ['vid', 'med', 'på'], 'Ich habe mich an die Kälte gewöhnt.', 'vänja sig vid = sich gewöhnen an.'],
  ['Jag bryr mig inte ___ vad andra tycker.', 'om', ['om', 'för', 'på'], 'Es ist mir egal, was andere denken.', 'bry sig om = sich kümmern um, Wert legen auf.'],
  ['Vi måste ta hand ___ barnen.', 'om', ['om', 'på', 'för'], 'Wir müssen uns um die Kinder kümmern.', 'ta hand om = sich kümmern um.'],
  ['Hon är arg ___ sin bror.', 'på', ['på', 'för', 'av'], 'Sie ist wütend auf ihren Bruder.', 'arg på någon = wütend auf jemanden.'],
  ['Han är orolig ___ provet.', 'för', ['för', 'på', 'med'], 'Er macht sich Sorgen wegen der Prüfung.', 'orolig för = besorgt um, wegen (auch: orolig över).', ['över', 'inför']],
  ['Jag längtar ___ dig.', 'efter', ['efter', 'på', 'om'], 'Ich sehne mich nach dir.', 'längta efter = sich sehnen nach.'],
  ['Det handlar ___ kärlek.', 'om', ['om', 'på', 'av'], 'Es geht um Liebe.', 'handla om = handeln von, gehen um.'],
  ['Hon är duktig ___ att sjunga.', 'på', ['på', 'för', 'av'], 'Sie kann gut singen.', 'duktig på = gut in, begabt für.'],
  ['Jag tror ___ dig.', 'på', ['på', 'för', 'av'], 'Ich glaube an dich.', 'tro på = glauben an.'],
  ['Grattis ___ födelsedagen!', 'på', ['på', 'för', 'om'], 'Herzlichen Glückwunsch zum Geburtstag!', 'grattis på födelsedagen ist fest; sonst grattis till.'],
  ['Han deltar ___ mötet.', 'i', ['i', 'för', 'av'], 'Er nimmt an der Besprechung teil.', 'delta i = teilnehmen an.', ['vid', 'på']],
  ['Jag ber ___ ursäkt.', 'om', ['om', 'på', 'av'], 'Ich bitte um Entschuldigung.', 'be om = bitten um.'],
  ['Hon skäms ___ sitt misstag.', 'över', ['över', 'på', 'med'], 'Sie schämt sich für ihren Fehler.', 'skämmas över (oder för) = sich schämen für.', ['för']],
  ['Jag är säker ___ det.', 'på', ['på', 'om', 'av'], 'Da bin ich mir sicher.', 'säker på = sicher sein.'],
  ['Vi litar ___ dig.', 'på', ['på', 'i', 'om'], 'Wir vertrauen dir.', 'lita på = vertrauen, sich verlassen auf.'],
  ['Han klagar alltid ___ maten.', 'på', ['på', 'för', 'med'], 'Er beschwert sich immer über das Essen.', 'klaga på (oder över) = sich beschweren über.', ['över']],
  ['Hon påminner ___ sin mamma.', 'om', ['om', 'på', 'av'], 'Sie erinnert an ihre Mutter.', 'påminna om = erinnern an.'],
  ['Jag är beroende ___ kaffe.', 'av', ['av', 'på', 'för'], 'Ich bin abhängig von Kaffee.', 'beroende av = abhängig von.'],
  ['Hon var nöjd ___ resultatet.', 'med', ['med', 'på', 'av'], 'Sie war mit dem Ergebnis zufrieden.', 'nöjd med = zufrieden mit.', ['över']],
  ['Jag är van ___ det.', 'vid', ['vid', 'med', 'på'], 'Ich bin daran gewöhnt.', 'van vid = gewöhnt an.'],
  ['Hon blev förvånad ___ beskedet.', 'över', ['över', 'på', 'med'], 'Sie war über die Nachricht überrascht.', 'förvånad över = überrascht über.'],
  ['Han är känd ___ sina böcker.', 'för', ['för', 'av', 'på'], 'Er ist für seine Bücher bekannt.', 'känd för = bekannt für.'],
  ['Vilket lag håller du ___?', 'på', ['på', 'med', 'för'], 'Für welche Mannschaft bist du?', 'hålla på ett lag = Fan sein; hålla med = zustimmen.'],
  ['Jag ser fram ___ semestern.', 'emot', ['emot', 'på', 'till'], 'Ich freue mich auf den Urlaub.', 'se fram emot = sich freuen auf.', ['mot']],
  ['Hon tackade ___ presenten.', 'för', ['för', 'på', 'om'], 'Sie bedankte sich für das Geschenk.', 'tacka för = danken für.'],
  ['Han är ansvarig ___ projektet.', 'för', ['för', 'av', 'på'], 'Er ist für das Projekt verantwortlich.', 'ansvarig för = verantwortlich für.'],
  ['Det består ___ tre delar.', 'av', ['av', 'i', 'med'], 'Es besteht aus drei Teilen.', 'bestå av = bestehen aus.'],
  ['Hon ansökte ___ jobbet.', 'om', ['om', 'till', 'för'], 'Sie bewarb sich um die Stelle.', 'ansöka om = sich bewerben um, beantragen.'],
  ['Jag tvivlar ___ det.', 'på', ['på', 'om', 'över'], 'Ich bezweifle das.', 'tvivla på = zweifeln an.'],
  ['Han hörde ___ sig till kommunen.', 'av', ['av', 'på', 'till'], 'Er meldete sich bei der Gemeinde.', 'höra av sig = sich melden.'],
  ['Vi kom överens ___ priset.', 'om', ['om', 'på', 'med'], 'Wir einigten uns auf den Preis.', 'komma överens om = sich einigen auf; komma överens med någon = sich mit jemandem verstehen.'],
  ['Han skyllde ___ sin bror.', 'på', ['på', 'över', 'åt'], 'Er schob die Schuld auf seinen Bruder.', 'skylla på = die Schuld schieben auf.'],
  ['Hon tog avstånd ___ uttalandet.', 'från', ['från', 'av', 'mot'], 'Sie distanzierte sich von der Äußerung.', 'ta avstånd från = sich distanzieren von.'],
  ['Det är typiskt ___ honom.', 'för', ['för', 'av', 'på'], 'Das ist typisch für ihn.', 'typiskt för = typisch für.'],
  ['Han är skyldig ___ brottet.', 'till', ['till', 'för', 'av'], 'Er ist des Verbrechens schuldig.', 'skyldig till = schuldig an.'],
  ['Hon brinner ___ miljöfrågor.', 'för', ['för', 'av', 'på'], 'Sie setzt sich leidenschaftlich für Umweltfragen ein.', 'brinna för = für etwas brennen.'],
  ['Vi har brist ___ lärare.', 'på', ['på', 'av', 'för'], 'Wir haben einen Mangel an Lehrern.', 'brist på = Mangel an.'],
  ['Jag fick nys ___ planen.', 'om', ['om', 'på', 'av'], 'Ich bekam Wind von dem Plan.', 'få nys om = Wind bekommen von.'],
  ['Han hämnades ___ sin fiende.', 'på', ['på', 'över', 'mot'], 'Er rächte sich an seinem Feind.', 'hämnas på = sich rächen an.'],
  ['Det rör sig ___ stora summor.', 'om', ['om', 'på', 'av'], 'Es handelt sich um große Summen.', 'det rör sig om = es handelt sich um.'],
  ['Hon gratulerade honom ___ examen.', 'till', ['till', 'för', 'på'], 'Sie gratulierte ihm zum Abschluss.', 'gratulera till = gratulieren zu (aber: grattis på födelsedagen).'],
  ['Han är misstänkt ___ mord.', 'för', ['för', 'av', 'om'], 'Er steht unter Mordverdacht.', 'misstänkt för = verdächtigt wegen.'],
  ['Jag har fått nog ___ dina ursäkter.', 'av', ['av', 'på', 'med'], 'Ich habe genug von deinen Ausreden.', 'få nog av = genug haben von.']
];
const PREP_ES = [
  ['Sueño ___ vivir junto al mar.', 'con', ['con', 'de', 'en'], 'Ich träume davon, am Meer zu leben.', 'soñar con = träumen von.'],
  ['Pienso mucho ___ ti.', 'en', ['en', 'de', 'a'], 'Ich denke viel an dich.', 'pensar en = denken an. pensar de = halten von.'],
  ['Se enamoró ___ su vecina.', 'de', ['de', 'con', 'en'], 'Er verliebte sich in seine Nachbarin.', 'enamorarse de = sich verlieben in.'],
  ['Me acuerdo ___ aquel verano.', 'de', ['de', 'en', 'con'], 'Ich erinnere mich an jenen Sommer.', 'acordarse de = sich erinnern an.'],
  ['Tardamos una hora ___ llegar.', 'en', ['en', 'de', 'para'], 'Wir brauchten eine Stunde, bis wir ankamen.', 'tardar en = brauchen (Zeit), um.'],
  ['Dejé ___ fumar hace años.', 'de', ['de', 'a', 'con'], 'Ich habe vor Jahren aufgehört zu rauchen.', 'dejar de = aufhören zu.'],
  ['Empezó ___ llover.', 'a', ['a', 'de', 'en'], 'Es fing an zu regnen.', 'empezar a = anfangen zu.'],
  ['Confío ___ ti.', 'en', ['en', 'a', 'con'], 'Ich vertraue dir.', 'confiar en = vertrauen.'],
  ['Me alegro ___ verte.', 'de', ['de', 'a', 'por'], 'Ich freue mich, dich zu sehen.', 'alegrarse de = sich freuen über.'],
  ['Insistió ___ pagar la cuenta.', 'en', ['en', 'a', 'de'], 'Er bestand darauf, die Rechnung zu bezahlen.', 'insistir en = bestehen auf.'],
  ['Mi ventana da ___ la plaza.', 'a', ['a', 'en', 'de'], 'Mein Fenster geht auf den Platz hinaus.', 'dar a = hinausgehen auf (Fenster, Zimmer, Haus).'],
  ['Me fijé ___ sus zapatos.', 'en', ['en', 'a', 'de'], 'Mir sind seine Schuhe aufgefallen.', 'fijarse en = achten auf.'],
  ['Se negó ___ firmar.', 'a', ['a', 'de', 'en'], 'Er weigerte sich zu unterschreiben.', 'negarse a = sich weigern zu.'],
  ['Me olvidé ___ llamarte.', 'de', ['de', 'a', 'en'], 'Ich habe vergessen, dich anzurufen.', 'olvidarse de = vergessen.'],
  ['Aprendí ___ nadar de pequeño.', 'a', ['a', 'de', 'en'], 'Ich habe als Kind schwimmen gelernt.', 'aprender a = lernen zu.'],
  ['Tengo ganas ___ verte.', 'de', ['de', 'a', 'por'], 'Ich freue mich darauf, dich zu sehen.', 'tener ganas de = Lust haben auf.'],
  ['Depende ___ ti.', 'de', ['de', 'en', 'a'], 'Das hängt von dir ab.', 'depender de = abhängen von.'],
  ['Me quejé ___ ruido.', 'del', ['del', 'al', 'en'], 'Ich habe mich über den Lärm beschwert.', 'quejarse de = sich beschweren über; de + el = del.', ['por el']],
  ['Se parece mucho ___ su madre.', 'a', ['a', 'de', 'con'], 'Sie sieht ihrer Mutter sehr ähnlich.', 'parecerse a = ähneln.'],
  ['Nos despedimos ___ nuestros amigos.', 'de', ['de', 'a', 'con'], 'Wir verabschiedeten uns von unseren Freunden.', 'despedirse de = sich verabschieden von.'],
  ['Me encargo ___ la comida.', 'de', ['de', 'en', 'a'], 'Ich kümmere mich um das Essen.', 'encargarse de = sich kümmern um.'],
  ['Vamos a jugar ___ fútbol.', 'al', ['al', 'en', 'con'], 'Lass uns Fußball spielen.', 'jugar a (+ el = al) für Spiele und Sport; in Lateinamerika oft ohne.'],
  ['Me di cuenta ___ mi error.', 'de', ['de', 'en', 'a'], 'Ich habe meinen Fehler bemerkt.', 'darse cuenta de = bemerken.'],
  ['Voy ___ casa de mi abuela.', 'a', ['a', 'en', 'de'], 'Ich gehe zu meiner Großmutter.', 'ir a = gehen, fahren zu.'],
  ['Consiste ___ tres partes.', 'en', ['en', 'de', 'con'], 'Es besteht aus drei Teilen.', 'consistir en = bestehen aus.'],
  ['Me preocupo ___ ti.', 'por', ['por', 'en', 'a'], 'Ich mache mir Sorgen um dich.', 'preocuparse por = sich Sorgen machen um.'],
  ['Ella se dedica ___ la enseñanza.', 'a', ['a', 'en', 'de'], 'Sie arbeitet als Lehrerin.', 'dedicarse a = sich widmen, beruflich machen.'],
  ['No me atrevo ___ decírselo.', 'a', ['a', 'de', 'en'], 'Ich traue mich nicht, es ihm zu sagen.', 'atreverse a = sich trauen zu.'],
  ['Cuento ___ vosotros.', 'con', ['con', 'en', 'de'], 'Ich zähle auf euch.', 'contar con = zählen auf.'],
  ['Nos reímos ___ sus chistes.', 'de', ['de', 'en', 'a'], 'Wir lachten über seine Witze.', 'reírse de = lachen über.', ['con']],
  ['Se casó ___ un actor.', 'con', ['con', 'de', 'a'], 'Sie heiratete einen Schauspieler.', 'casarse con = heiraten.'],
  ['Me cuesta acostumbrarme ___ horario.', 'al', ['al', 'en', 'con'], 'Es fällt mir schwer, mich an die Zeiten zu gewöhnen.', 'acostumbrarse a = sich gewöhnen an.'],
  ['Trato ___ entenderte.', 'de', ['de', 'a', 'en'], 'Ich versuche, dich zu verstehen.', 'tratar de = versuchen zu.'],
  ['Quedamos ___ las ocho.', 'a', ['a', 'con', 'de'], 'Wir haben uns für acht Uhr verabredet.', 'quedar a una hora = sich verabreden für.', ['para']],
  ['Me equivoqué ___ número.', 'de', ['de', 'en', 'con'], 'Ich habe mich verwählt.', 'equivocarse de = das Falsche nehmen (Nummer, Zug, Tür).'],
  ['Se convirtió ___ un problema.', 'en', ['en', 'a', 'de'], 'Es wurde zu einem Problem.', 'convertirse en = werden zu.'],
  ['Volví ___ casa tarde.', 'a', ['a', 'en', 'para'], 'Ich kam spät nach Hause.', 'volver a casa = nach Hause zurückkommen.'],
  ['Vuelve ___ intentarlo.', 'a', ['a', 'de', 'en'], 'Versuch es noch einmal.', 'volver a + Infinitiv = etwas noch einmal tun.'],
  ['Acabo ___ llegar.', 'de', ['de', 'a', 'en'], 'Ich bin gerade angekommen.', 'acabar de + Infinitiv = gerade etwas getan haben.'],
  ['Estoy de acuerdo ___ tu propuesta.', 'con', ['con', 'de', 'en'], 'Ich bin mit deinem Vorschlag einverstanden.', 'estar de acuerdo con = einverstanden sein mit.'],
  ['Huele ___ café.', 'a', ['a', 'de', 'con'], 'Es riecht nach Kaffee.', 'oler a = riechen nach.'],
  ['Sabe ___ limón.', 'a', ['a', 'de', 'con'], 'Es schmeckt nach Zitrone.', 'saber a = schmecken nach.'],
  ['Se fía ___ su instinto.', 'de', ['de', 'con', 'por'], 'Er verlässt sich auf seinen Instinkt.', 'fiarse de = vertrauen, sich verlassen auf (seltener auch fiarse en).', ['en']],
  ['Siempre presume ___ su coche.', 'de', ['de', 'con', 'en'], 'Er gibt immer mit seinem Auto an.', 'presumir de = angeben mit.'],
  ['Me arrepiento ___ lo que dije.', 'de', ['de', 'en', 'a'], 'Ich bereue, was ich gesagt habe.', 'arrepentirse de = bereuen.'],
  ['Se empeñó ___ comprar la casa.', 'en', ['en', 'de', 'a'], 'Er bestand darauf, das Haus zu kaufen.', 'empeñarse en = darauf bestehen, sich in den Kopf setzen.'],
  ['El libro trata ___ la guerra.', 'de', ['de', 'en', 'con'], 'Das Buch handelt vom Krieg.', 'tratar de = handeln von (auch: tratar sobre).', ['sobre']],
  ['Se burlan ___ él.', 'de', ['de', 'con', 'a'], 'Sie machen sich über ihn lustig.', 'burlarse de = sich lustig machen über.'],
  ['Ha optado ___ estudiar medicina.', 'por', ['por', 'a', 'de'], 'Sie hat sich entschieden, Medizin zu studieren.', 'optar por = sich entscheiden für.'],
  ['Se conformó ___ un empate.', 'con', ['con', 'de', 'en'], 'Er gab sich mit einem Unentschieden zufrieden.', 'conformarse con = sich zufriedengeben mit.'],
  ['Carece ___ experiencia.', 'de', ['de', 'en', 'sin'], 'Es fehlt ihm an Erfahrung.', 'carecer de = nicht haben, Mangel haben an.'],
  ['Abusa ___ su poder.', 'de', ['de', 'con', 'en'], 'Er missbraucht seine Macht.', 'abusar de = missbrauchen.'],
  ['Me harté ___ esperar.', 'de', ['de', 'a', 'con'], 'Ich hatte es satt zu warten.', 'hartarse de = etwas satthaben.'],
  ['Están obligados ___ pagar.', 'a', ['a', 'de', 'en'], 'Sie sind verpflichtet zu zahlen.', 'estar obligado a = verpflichtet sein zu.'],
  ['Se acercó ___ la ventana.', 'a', ['a', 'de', 'en'], 'Er ging ans Fenster.', 'acercarse a = sich nähern, hingehen zu.', ['hacia']],
  ['Me comprometo ___ ayudarte.', 'a', ['a', 'de', 'en'], 'Ich verpflichte mich, dir zu helfen.', 'comprometerse a = sich verpflichten zu.'],
  ['Se interesa ___ la política.', 'por', ['por', 'de', 'a'], 'Er interessiert sich für Politik.', 'interesarse por (oder en) = sich interessieren für.', ['en']],
  ['Huyó ___ la policía.', 'de', ['de', 'a', 'en'], 'Er floh vor der Polizei.', 'huir de = fliehen vor.']
];
const genPrep = list => () => { const d = genVerbind(list)(); d.label = 'Welche Präposition?'; return d; };
/* ---------- Lücken aus Lesetexten: ein Wort aus einem Satz eines gelesenen Textes, die deutsche Bedeutung als Hinweis ---------- */
// Die Bedeutung legt fest, welches Wort fehlt; die Form ergibt sich aus dem Satz. Die Grundform gibt es zusätzlich (bei
// „Fortgeschritten“ erst auf Tipp). Anfangsbuchstaben nur noch bei nachgeschlagenen Wörtern ohne Wörterbucheintrag.
// Häufige Wörter üben hier nichts mehr: Funktionswörter und Grundwortschatz fallen heraus, dazu alles aus den A2-Sätzen
// der Satzbank. Gebeugte Verbformen bleiben (consiguieron, tände), dort steckt die Übung in der Form; nur Hilfsverben nicht.
const GAP_COMMON = {
  sv:new Set(`i och på som en ett med av det den de för att till men om inte man ut från sedan sig efter upp under all alla allt någon något några eller när därför först så där också samma ofta hur bara då över ändå nästan fram sin sitt sina två tre ingen inget inga flera varje länge mellan mot bland genom hos utan vid åt bakom framför innan medan eftersom fast fastän trots även redan aldrig alltid nu här hit dit hem borta inne ute igen kanske ju väl nog mycket lite litet mer mest mindre minst många fler flest jag du han hon vi ni dom mig dig honom henne oss er dem min mitt mina din ditt dina hans hennes vår vårt våra ert era deras vem vad vilken vilket vilka var varför denna detta dessa sådan själv annan andra halv tusen hundra
    år dag gång tid liv värld hus land del sätt fråga barn människa kvinna mamma pappa familj vän stad arbete jobb sak vecka månad natt kväll morgon vatten namn problem bok bil skola mat pengar exempel
    ny gammal stor liten lång kort hög låg bra dålig god bättre bäst sämre sämst första sista hel egen viktig vanlig
    vara ha bli få kunna vilja ska skola måste göra säga gå komma se ta ge veta stå ligga sitta finnas tycka tro tänka leva bo heta börja sluta prata läsa skriva äta dricka sova köpa`.split(/\s+/)),
  es:new Set(`a al ante bajo con contra de del desde durante en entre hacia hasta mediante para por según sin sobre tras y e o u ni pero sino aunque porque pues que si como cuando donde mientras ya todavía aún muy más menos mucho poco tan tanto bastante demasiado casi solo sólo siempre nunca jamás ahora antes después luego entonces hoy ayer mañana aquí allí ahí allá acá bien mal así sí no quizá quizás también tampoco además incluso algo alguien nada nadie alguno ninguno otro mismo todo cada cualquiera varios este ese aquel esto eso aquello mi tu su nuestro vuestro mío tuyo suyo yo tú él ella ello nosotros vosotros ellos ellas usted ustedes me te se nos os lo la le les los las el un uno una qué quién cuál cuánto cómo dónde cuándo cual quien cuyo cuanto mil cien ciento millón
    año día vez vida tiempo mundo casa parte país persona gente hombre mujer niño hijo madre padre familia amigo ciudad trabajo cosa forma manera momento caso lugar hora semana mes noche tarde agua nombre problema idea historia grupo punto mano palabra libro calle coche escuela comida dinero ejemplo verdad número final lado señor
    nuevo grande gran pequeño bueno malo mejor peor mayor menor viejo joven largo corto alto primero segundo último propio importante posible difícil fácil igual cierto claro único
    ser estar haber tener hacer poder decir ir ver dar saber querer llegar pasar deber poner parecer quedar creer hablar llevar dejar seguir encontrar llamar venir pensar salir volver tomar conocer vivir sentir mirar contar empezar esperar buscar entrar trabajar escribir perder entender pedir recibir recordar terminar comer beber dormir comprar gustar necesitar usar leer abrir cerrar jugar estudiar`.split(/\s+/))
};
const GAP_AUX = { sv:new Set('vara ha bli få kunna vilja ska skola måste finnas göra'.split(' ')), es:new Set('ser estar haber tener ir poder hacer'.split(' ')) };
const GAP_VERBFORM = /\((Präteritum|Supinum|Präsens|Indefinido|Imperfecto|Subjuntivo|Partizip|Futur|Konditional|Gerundium|Imperativ)/;
// Vor einem Artikel, Begleiter oder einer Präposition steht kein gebeugtes Verb: Dort ist die Form ein Nomen
// (el vino, la cocina, de lucha, nya lagar), und die Verbbedeutung aus dem Wörterbuch wäre falsch.
const GAP_NOUNCUE = {
  sv:new Set('en ett den det de denna detta dessa min mitt mina din ditt dina sin sitt sina hans hennes deras vår vårt våra alla flera många några inga nya två tre i på av med för till från om'.split(' ')),
  es:new Set('el la los las un una unos unas su sus mi mis tu tus este esta estos estas ese esa esos esas aquel aquella del al nuestro nuestra nuestros nuestras cada otro otra de en con por para sin sobre entre'.split(' '))
};
// Bedeutungen ohne Grammatik-Angaben und Artikel: „verteidigen (Indefinido, él)“ → „verteidigen“, „Dorf; Volk“ → „Dorf, Volk“.
// Alle Bedeutungen (bis 40 Zeichen), damit auch die im Satz gemeinte dabei ist; Wendungen mit „=“ fallen weg.
function gapMeaning(de){
  // Erklärungen nach Doppelpunkt fallen weg („Sameby: Gemeinschaft für …“ → „Sameby“). Klein geschrieben steht vor dem Doppelpunkt
  // ein Etikett, die Bedeutung folgt („auch: Gesetz“, „im Bergbau: Schacht“, „umgangssprachlich: …“ → Gesetz, Schacht).
  const head = x => { const [a, ...b] = x.split(': '); return b.length && /^[a-zäöüß]/.test(a.trim()) ? b.join(': ') : a; };
  const seg = [...new Set(String(de || '').split(';').filter(x => !x.includes('=')).map(x => head(x.replace(/\([^)]*\)/g, '').trim()).replace(/^\s*(der|die|das) /, '').replace(/\s+/g, ' ').replace(/\s+,/g, ',').trim()).filter(Boolean))];
  let out = '';
  for (const x of seg) { const next = out ? out + ', ' + x : x; if (out && next.length > 40) break; out = next; }
  return out;
}
const GAP_A2 = {};
function gapA2(lang){
  if (GAP_A2[lang]) return GAP_A2[lang];
  const s = new Set();
  BANK[lang].filter(i => !i.own && !i.tat && (i.lvl || 1) === 1).forEach(i => i.target.split(/\s+/).forEach(t => {
    const w = t.replace(/[^a-zà-ÿ]/gi, '').toLowerCase(), e = w && lookupWord(lang, w);
    if (w) s.add(e && !e.multi && e.l ? e.l.toLowerCase() : w);
  }));
  return GAP_A2[lang] = s;
}
// Nie als Lücke, auch nicht nachgeschlagen (seit 24.122.0): Wörter, die man so nicht braucht. Alte Schreibungen (die Bedeutung im
// Wörterbuch beginnt mit „alte Schreibung“: hvad, lefva; wer sie übt, lernt falsch schreiben), Wörter einer anderen Sprache
// (finnisch in „Två mammor“, acres in „Mot Amerika“) und Namen für genau eine Sache (der Spottname stavningsukasen, ein Ministeramt,
// das es seit 1967 nicht mehr gibt, Umzugszeugnis und Landamt der Auswanderer, Zusammensetzungen mit dakota). Nachschlagen geht
// weiter. Neue Kandidaten: Wortschatz einer Reihe durchsehen, der nur dort vorkommt (docs/REIHEN.md).
const GAP_NEVER = { sv:new Set(['stavningsukasen', 'ecklesiastikministern', 'äiti', 'hyvää', 'yötä', 'acres', 'flyttningsbetyg', 'landkontoret', 'dakotafolket', 'dakotafolkets', 'dakotakrigare', 'dakotamän']), es:new Set(['dictablanda', 'adar', 'purim', 'haketía', 'agora', 'crio']) };
const gapNever = (lang, w) => GAP_NEVER[lang].has(w) || /^alte Schreibung/.test((lookupWord(lang, w) || {}).de || '');
const gapToken = t => punctKey(t);
const gapWordOk = (w, i) => w.length >= 4 && /^[a-zà-ÿ]+$/i.test(w) && (i === 0 || w[0] === w[0].toLowerCase());
// Ein Wort als mögliche Lücke: Bedeutung, Grundform, ob gebeugtes Verb. own = nachgeschlagen (kommt auch ohne Bedeutung dran).
function gapInfo(lang, w, i, own, toks, here){
  const prev = i && toks ? gapToken(toks[i - 1]) : '';
  const lw = w.toLowerCase();
  if (gapNever(lang, lw)) return null;
  const e = lookupWord(lang, lw), bare = own ? { w, i, own, mean:'', lemma:null, verb:false } : null;
  if (!e || e.multi) return bare;
  // Ist die Grundform selbst eine Form eines anderen Wortes (droger → drog, das auch „zog“ heißt; känns → kännas → känna), gilt die
  // Bedeutung des Eintrags selbst: „Drogen“, nicht „zog“
  const lemma = (e.l || lw).toLowerCase(), lb = e.l ? lookupWord(lang, e.l) : e, base = lb && !lb.multi && lb.l && lb.l.toLowerCase() !== lemma && !e.gen ? e : lb;
  // Ohne Eintrag der Grundform wäre die Bedeutung die einer Einzelform („trato“ = ich versuche): lieber keine Lücke
  if (!base || base.multi) return bare;
  // Spanische Partizipien als Adjektiv (querida, conocidas) bedeuten oft etwas anderes als das Verb
  if (lang === 'es' && /\(Partizip/.test(e.de) && !GLOSS.es[lw]) return bare;
  const verb = !!e.l && GAP_VERBFORM.test(e.de);
  if (verb && !/Partizip|Supinum/.test(e.de) && GAP_NOUNCUE[lang].has(String(prev || '').toLowerCase())) return bare;
  // Spanisch: erste Person Präsens ist in Lesetexten fast immer ein gleich lautendes Nomen (juego, camino, paso)
  if (verb && lang === 'es' && /Präsens, yo\)/.test(e.de)) return bare;
  // Schwedisch: Plural eines Nomens, das genauso aussieht wie ein Verb (lagar = Gesetze oder kocht): lieber keine Lücke
  if (lang === 'sv' && /(ar|er|or)$/.test(lw) && !verb) { const n = GLOSS.sv[lw.slice(0, -2)]; if (n && !n.l && lw.slice(0, -2) !== lemma && /^[A-ZÄÖÜ]/.test(n.de)) return bare; }
  let mean = gapMeaning(base.de);
  // Feste Wendung aus dem Wörterbuch im Satz (så fort = sobald): deren Bedeutung gilt
  const ctx = ' ' + (toks || []).map(t => gapToken(t).toLowerCase()).join(' ') + ' ';
  const phrase = (e.de + ';' + base.de).split(';').map(x => x.split('=')).find(p => p.length === 2 && p[0].trim().split(' ').length > 1 && p[0].trim().split(' ').includes(lw) && ctx.includes(' ' + p[0].trim().toLowerCase() + ' '));
  if (phrase) mean = gapMeaning(phrase[1]);
  // Bedeutung an dieser Stelle des Textes (data/hier.js, seit 24.136.0) geht vor
  if (here && here[lw]) mean = gapMeaning(here[lw]);
  // Weibliche Form auf die männliche zurückgeführt: bei Adjektiven richtig (famosa → famoso), bei Nomen nicht (partida ≠ partido)
  if (lang === 'es' && !GLOSS.es[lw] && /as?$/.test(lw) && /o$/.test(lemma) && /^[A-ZÄÖÜ]/.test(mean)) return bare;
  // Mit se/me/te davor ist es oft ein anderes Verb (se llama = heißt): Bedeutung nur, wenn das Wörterbuch die rückbezügliche Form kennt
  if (lang === 'es' && /^(se|me|te|nos|os)$/i.test(prev || '') && /(ar|er|ir)$/.test(lemma)) { const r = lookupWord('es', lemma + 'se'); if (!r || r.multi) return bare; mean = gapMeaning(r.de); }
  const words = mean.toLowerCase().split(/[\s,]+/);
  // Kein Hinweis, der die Lösung verrät („Radio“ → radio) oder nur eine Zahl ist
  if (!mean || /\d/.test(mean) || words.includes(lw) || words.includes(lemma)) return bare;
  if (!own && (verb ? GAP_AUX[lang].has(lemma) : GAP_COMMON[lang].has(lemma) || gapA2(lang).has(lemma))) return null;
  return { w, i, own, mean, lemma:lemma !== lw ? lemma : null, verb };
}
// opts.prefer: nachgeschlagene Wörter (klein geschrieben), die zuerst drankommen; opts.looked: Eintrag zum Abhaken;
// opts.lenient: direkt nach dem Lesen auch ohne Wörterbucheintrag (dann wie früher mit Grundform oder Anfangsbuchstaben)
function textGapData(lang, sentence, title, /** @type {any} */ opts = {}){
  const toks = sentence.split(' '), prefer = opts.prefer || new Set();
  const cand = toks.map((t, i) => ({ w:gapToken(t), i })).filter(x => gapWordOk(x.w, x.i));
  let pool = cand.map(x => gapInfo(lang, x.w, x.i, prefer.has(x.w.toLowerCase()), toks, opts.here)).filter(Boolean);
  if (!pool.length && opts.lenient) pool = cand.filter(x => x.w.length >= 5).map(x => { const e = lookupWord(lang, x.w), l = e && !e.multi && e.l; return { w:x.w, i:x.i, own:false, mean:'', lemma:l && l.toLowerCase() !== x.w.toLowerCase() ? l : null, lenient:true }; });
  if (!pool.length) return null;
  const own = pool.filter(x => x.own);
  // Gebeugte Verben doppelt im Topf: Zeitform und Modus aus dem Zusammenhang sind für Fortgeschrittene die eigentliche Arbeit
  const x = own.length ? pick(own) : pick(pool.reduce((a, y) => a.concat(y.verb ? [y, y] : [y]), []));
  const prompt = toks.map((t, i) => (i === x.i ? t.replace(x.w, '___') : t)).join(' ');
  // Anfangsbuchstabe als Platzhalter in der Lücke: Mit der Bedeutung zusammen ist das Wort eindeutig (Sprache, l… = lengua, nicht idioma).
  // Ohne Bedeutung zwei Buchstaben, wie bisher.
  /** @type {any} */
  const d = { prompt, answers:[x.w.toLowerCase()], label:title ? `${x.own ? 'Nachgeschlagen in' : 'Aus'} „${title}“` : 'Ergänze aus dem Text', deLine:x.mean, mean:x.mean,
    hint:x.lemma ? `Grundform: ${x.lemma}` : '', ph:x.w.slice(0, x.mean ? 1 : 2).toLowerCase() + '…', gap:true, full:sentence, note:'' };
  if (x.own && opts.looked) d.looked = opts.looked;
  return d;
}
const gapSentences = t => t.body.replace(/\n+/g, ' ').split(new RegExp(`(?<=${rxSet(P_STOP)})\\s+`)).filter(x => x.split(' ').length >= 5);
// Gelesen = die Fragen zum Text beantwortet (Schlüssel „sv:vasa“)
// Seit 24.97.0 auch Teile von Reihen; label ist dann der Name der Reihe („Aus „Natten på Sveavägen““)
const readTexts = lang => { const done = (DB.used && DB.used.texts) || {}; return allTexts(lang).filter(t => done[lang + ':' + t.id]); };
// Nachgeschlagene Wörter aus gelesenen Texten, frühestens am Tag danach, ohne die zuletzt gezeigten Sätze
function lookedDue(lang, texts, recent){
  const all = (DB.used && DB.used.looked) || {}, t0 = today(), out = [];
  texts.forEach(t => {
    const key = lang + ':' + t.id, m = all[key]; if (!m) return;
    Object.keys(m).filter(w => m[w] < t0 && !gapNever(lang, w)).forEach(w => {
      const s = gapSentences(t).find(x => x.split(' ').some((tok, i) => gapToken(tok).toLowerCase() === w && gapWordOk(gapToken(tok), i)));
      if (s && !recent.includes(hash(s.toLowerCase()))) out.push({ t, s, w, key });
    });
  });
  return out;
}
function genTextGap(lang){
  return () => {
    // Ohne gelesenen Text wird die Übung nicht angeboten (avail); alle Texte nur als Sicherheitsnetz
    const ts = readTexts(lang), list = ts.length ? ts : TEXTS[lang];
    const recent = (DB.used && DB.used.genRecent && DB.used.genRecent['textgap_' + lang]) || [];
    const due = lookedDue(lang, ts, recent);
    if (due.length) { const o = pick(due), d = textGapData(lang, o.s, o.t.label || o.t.title, { prefer:new Set([o.w]), looked:{ k:o.key, w:o.w }, here:hereMap(textHereKey(lang, o.t)) }); if (d) return d; }
    for (let k = 0; k < 30; k++) { const t = pick(list), d = textGapData(lang, pick(gapSentences(t)), t.label || t.title, { here:hereMap(textHereKey(lang, t)) }); if (d && (k > 20 || !recent.includes(hash(d.full.toLowerCase())))) return d; }
    for (const t of list) for (const s of gapSentences(t)) { const d = textGapData(lang, s, t.label || t.title, { here:hereMap(textHereKey(lang, t)) }); if (d) return d; }
    for (const t of list) for (const s of gapSentences(t)) { const d = textGapData(lang, s, t.label || t.title, { lenient:true, here:hereMap(textHereKey(lang, t)) }); if (d) return d; }
    return null;
  };
}
// Nachgeschlagenes Wort an einem späteren Tag richtig ergänzt: abgehakt. Falsch oder am selben Tag: bleibt.
function lookedDone(lk){
  const m = DB.used && DB.used.looked && DB.used.looked[lk.k];
  if (!m || !m[lk.w] || m[lk.w] >= today()) return;
  delete m[lk.w]; if (!Object.keys(m).length) delete DB.used.looked[lk.k];
}
// Beim Lesen nachgeschlagen: merken (höchstens 300 je Sprache, die ältesten fallen heraus)
function rememberLooked(lang, id, w){
  const lw = wordCore(String(w || '').toLowerCase());
  if (!id || !gapWordOk(lw, 0) || gapNever(lang, lw)) return;
  DB.used = DB.used || {}; const all = DB.used.looked = DB.used.looked || {};
  const m = all[lang + ':' + id] = all[lang + ':' + id] || {};
  if (!m[lw]) m[lw] = today();
  const mine = Object.keys(all).filter(k => k.startsWith(lang + ':')).flatMap(k => Object.keys(all[k]).map(x => [k, x, all[k][x]]));
  if (mine.length > 300) mine.sort((a, b) => (a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : 0)).slice(0, mine.length - 300).forEach(([k, x]) => { delete all[k][x]; if (!Object.keys(all[k]).length) delete all[k]; });
}

/* ---------- Begleiter: min/mitt/mina, den här + bestimmte Form ---------- */
// „mitt väder“, „ditt ögonblick“: richtig gebeugt, aber so sagt es niemand
const NO_POSS_SV = ['väder', 'ögonblick'];
const POSS_SV = [['mein', 'min', 'mitt', 'mina'], ['dein', 'din', 'ditt', 'dina'], ['unser', 'vår', 'vårt', 'våra']];
function genDetSv(){
  const type = pick(['poss', 'poss', 'possnoun', 'posspl', 'dem', 'demnoun', 'dempl']);
  if (type === 'poss' || type === 'possnoun') {
    const [w, g, de] = pick(GENUS.sv.filter(x => !NO_POSS_SV.includes(x[0]))), parts = de.split(' '), P = pick(POSS_SV), det = g === 'ett' ? P[2] : P[1];
    const deL = `${P[0]}${parts[0] === 'die' ? 'e' : ''} ${parts.slice(1).join(' ')}`;
    if (type === 'poss') return { prompt:`___ ${w}`, deLine:deL, answers:[det], label:'Welches Possessivpronomen?', quiet:true, gap:true, full:`${det} ${w}`, note:`${w} ist ein ${g}-Wort, also ${det} ${w}.` };
    return { prompt:`${det} ___`, deLine:deL, answers:[w], label:'Welche Form nach dem Possessivpronomen?', quiet:true, hint:w, gap:true, full:`${det} ${w}`, note:`Nach min, mitt und mina steht die unbestimmte Form: ${det} ${w}.` };
  }
  const [de, gde, dePl, sv, art, def, pl, defPl] = pick(NOUNS), d = art === 'ett' ? 'det' : 'den', da = { m:'dieser', f:'diese', n:'dieses' }[gde];
  if (type === 'posspl') { const P = pick(POSS_SV); return { prompt:`___ ${pl}`, deLine:`${P[0]}e ${dePl}`, answers:[P[3]], label:'Welches Possessivpronomen?', quiet:true, gap:true, full:`${P[3]} ${pl}`, note:`Im Plural immer ${P[3]}, ob en- oder ett-Wort.` }; }
  if (type === 'dem') return { prompt:`___ här ${def}`, deLine:`${da} ${de} hier`, answers:[d], label:'den, det oder de?', quiet:true, ask:'den / det / de', among:['den', 'det', 'de'], gap:true, full:`${d} här ${def}`, note:`${sv} ist ein ${art}-Wort, also ${d} här ${def}.` };
  if (type === 'dempl') return { prompt:`___ här ${defPl}`, deLine:`diese ${dePl} hier`, answers:['de'], label:'den, det oder de?', quiet:true, ask:'den / det / de', among:['den', 'det', 'de'], gap:true, full:`de här ${defPl}`, note:'Im Plural: de här und die bestimmte Pluralform.' };
  return { prompt:`${d} här ___`, deLine:`${da} ${de} hier`, answers:[def], label:'Welche Form nach den/det här?', quiet:true, hint:sv, gap:true, full:`${d} här ${def}`, note:`Anders als im Deutschen steht nach den/det här die bestimmte Form: ${d} här ${def}.` };
}
/* ---------- Nomen tauschen (Spanisch): Begleiter, Adjektive, Partizipien und Pronomen richten sich nach dem Nomen ---------- */
// Ein Satz, ein Nomen wird ersetzt, alles, was sich danach richtet, muss mit. Geprüft wird beides zugleich: das Geschlecht des
// Nomens kennen (Wortschatz) und es im Satz durchhalten, auch nach ser/estar und beim Pronomen. Kein Hinweis, kein deutsches Stichwort.
// Nomen: Geschlecht (m/f, á = weiblich mit betontem a: el agua, aber esta agua, fría), Deutsch mit Artikel für die Erklärung
// („Deutsch die Karte, aber el mapa“). Bei „das“ gibt es keinen Kontrast.
const SWAP_N_ES = {
  café:'m der Kaffee', té:'m der Tee', vino:'m der Wein', agua:'fá das Wasser', leche:'f die Milch', cerveza:'f das Bier',
  chocolate:'m die Schokolade', infusión:'f der Kräutertee', sopa:'f die Suppe', queso:'m der Käse', pan:'m das Brot', fruta:'f das Obst',
  salsa:'f die Soße', tortilla:'f die Tortilla', arroz:'m der Reis', aceite:'m das Öl', harina:'f das Mehl', sal:'f das Salz',
  paella:'f die Paella', cocido:'m der Eintopf', flan:'m der Karamellpudding', gazpacho:'m der Gazpacho', melón:'m die Melone',
  sandía:'f die Wassermelone', piña:'f die Ananas', mango:'m die Mango', aguacate:'m die Avocado', pera:'f die Birne', tomate:'m die Tomate',
  lechuga:'f der Salat',
  problema:'m das Problem', asunto:'m die Angelegenheit', conflicto:'m der Konflikt', dilema:'m das Dilemma', cuestión:'f die Frage',
  situación:'f die Lage', crisis:'f die Krise', duda:'f der Zweifel', tema:'m das Thema', punto:'m der Punkt', propuesta:'f der Vorschlag',
  farmacia:'f die Apotheke', supermercado:'m der Supermarkt', bar:'m die Kneipe', restaurante:'m das Restaurant', tienda:'f der Laden',
  panadería:'f die Bäckerei', museo:'m das Museum', biblioteca:'f die Bibliothek', cine:'m das Kino', teatro:'m das Theater',
  mercado:'m der Markt', librería:'f die Buchhandlung', piscina:'f das Schwimmbad', barrio:'m das Viertel', pueblo:'m das Dorf',
  parque:'m der Park', ciudad:'f die Stadt', plaza:'f der Platz', calle:'f die Straße', playa:'f der Strand', edificio:'m das Gebäude',
  casa:'f das Haus', estadio:'m das Stadion', puente:'m die Brücke', iglesia:'f die Kirche', estación:'f der Bahnhof',
  catedral:'f die Kathedrale', castillo:'m die Burg', torre:'f der Turm', palacio:'m der Palast', muralla:'f die Stadtmauer',
  hotel:'m das Hotel', zona:'f die Gegend', piso:'m die Wohnung', aula:'fá der Unterrichtsraum', despacho:'m das Büro', sala:'f der Saal',
  laboratorio:'m das Labor', cocina:'f die Küche', gimnasio:'m die Turnhalle', área:'fá der Bereich', espacio:'m der Raum',
  aparcamiento:'m der Parkplatz', terraza:'f die Terrasse', baño:'m das Bad', suelo:'m der Boden', habitación:'f das Zimmer',
  ducha:'f die Dusche', clima:'m das Klima', aire:'m die Luft', tierra:'f die Erde', verano:'m der Sommer', invierno:'m der Winter',
  primavera:'f der Frühling',
  sofá:'m das Sofa', sillón:'m der Sessel', colchón:'m die Matratze', coche:'m das Auto', cama:'f das Bett', silla:'f der Stuhl',
  mochila:'f der Rucksack', almohada:'f das Kissen', reloj:'m die Uhr', móvil:'m das Handy', mapa:'m die Karte', paraguas:'m der Regenschirm',
  billete:'m die Fahrkarte', pasaporte:'m der Pass', llave:'f der Schlüssel', cartera:'f der Geldbeutel', cámara:'f die Kamera',
  bolso:'m die Handtasche', abrigo:'m der Mantel', jersey:'m der Pullover', chaqueta:'f die Jacke', maleta:'f der Koffer', camisa:'f das Hemd',
  moto:'f das Motorrad', bici:'f das Fahrrad', toalla:'f das Handtuch', sombrilla:'f der Sonnenschirm', sitio:'m der Platz', mesa:'f der Tisch',
  libro:'m das Buch', cuaderno:'m das Heft', bolígrafo:'m der Kugelschreiber', lápiz:'m der Bleistift', mando:'m die Fernbedienung',
  periódico:'m die Zeitung', revista:'f die Zeitschrift', goma:'f der Radiergummi', carpeta:'f die Mappe', calculadora:'f der Taschenrechner',
  cuadro:'m das Bild', lámpara:'f die Lampe', planta:'f die Pflanze', jarrón:'m die Vase', espejo:'m der Spiegel', alfombra:'f der Teppich',
  grifo:'m der Wasserhahn', horno:'m der Backofen', nevera:'f der Kühlschrank', ventana:'f das Fenster', enchufe:'m die Steckdose',
  puerta:'f die Tür', armario:'m der Schrank', ordenador:'m der Computer', impresora:'f der Drucker', lavadora:'f die Waschmaschine',
  cafetera:'f die Kaffeemaschine', secador:'m der Föhn', batidora:'f der Mixer', microondas:'m die Mikrowelle', cuchillo:'m das Messer',
  cuchara:'f der Löffel', olla:'f der Topf', taza:'f die Tasse', vaso:'m das Glas', plato:'m der Teller', tenedor:'m die Gabel',
  bandeja:'f das Tablett', falda:'f der Rock', pantalón:'m die Hose', vestido:'m das Kleid', gorra:'f die Kappe',
  día:'m der Tag', mes:'m der Monat', año:'m das Jahr', semana:'f die Woche', noche:'f die Nacht', clase:'f die Unterrichtsstunde',
  examen:'m die Prüfung', viaje:'m die Reise', tarde:'f der Nachmittag', fiesta:'f das Fest', concierto:'m das Konzert', boda:'f die Hochzeit',
  partido:'m das Spiel', cena:'f das Abendessen', momento:'m der Moment', época:'f die Zeit', temporada:'f die Saison',
  película:'f der Film', documental:'m der Dokumentarfilm', serie:'f die Serie', programa:'m das Programm', vídeo:'m das Video',
  obra:'f das Theaterstück', novela:'f der Roman', canción:'f das Lied', disco:'m das Album',
  hambre:'fá der Hunger', sed:'f der Durst', miedo:'m die Angst', sueño:'m die Müdigkeit', frío:'m die Kälte', calor:'m die Hitze', rabia:'f die Wut',
  sistema:'m das System', método:'m die Methode', juego:'m das Spiel', aplicación:'f die App', regla:'f die Regel', norma:'f die Vorschrift',
  plataforma:'f die Plattform',
  águila:'fá der Adler', pájaro:'m der Vogel', gato:'m die Katze', perro:'m der Hund', tortuga:'f die Schildkröte', ardilla:'f das Eichhörnchen',
  zorro:'m der Fuchs', rana:'f der Frosch', lagarto:'m die Eidechse',
  espalda:'f der Rücken', cabeza:'f der Kopf', mano:'f die Hand', pie:'m der Fuß', brazo:'m der Arm', rodilla:'f das Knie', cuello:'m der Hals',
  oído:'m das Ohr', garganta:'f der Hals', estómago:'m der Magen',
  oportunidad:'f die Gelegenheit', tren:'m der Zug', vuelo:'m der Flug'
};
// Vorlage und die Nomen, die inhaltlich hineinpassen. {N} das Nomen; {w} richtet sich nach ihm (in der männlichen Form geschrieben,
// wie sie vor oder nach einem männlichen Nomen steht: buen, primer, ningún); {=w} bleibt gleich und wird in der Erklärung genannt.
// Regeln: Pronomen nur für Sachen (bei Personen ginge auch le), keine Periphrase mit Pronomen (lo vamos a / vamos a …lo),
// Wörter mit betontem a nur, wo direkt davor el, del, al oder ein Begleiter steht, der weiblich bleibt (esta agua, mucha hambre),
// nicht nach un, algún, ningún und nicht mit todo (dort ist beides üblich). Jede Liste hat beide Geschlechter.
const SWAP_ES = [
  ['¿{El} {N}? Está {frío}, no {lo} bebo.', 'café té agua leche chocolate infusión'],
  ['{Este} {N} está muy {bueno}; ¿dónde {lo} has comprado?', 'pan queso vino café tortilla salsa fruta agua cerveza aceite'],
  ['{Ese} {N} es bastante {complicado}, pero {lo} resolveremos.', 'problema asunto conflicto dilema cuestión situación crisis duda'],
  ['No hay {ningún} {N} {abierto} a estas horas.', 'farmacia supermercado bar restaurante tienda panadería museo biblioteca'],
  ['{El} {primer} {N} fue {duro}, pero luego todo mejoró.', 'día mes año semana noche clase examen'],
  ['Fue {un} {buen} {N}, {tranquilo} y sin prisas.', 'día viaje verano año noche semana tarde'],
  ['{El} {N} {nuevo} es mucho más {cómodo} que {el} {viejo}.', 'sofá sillón colchón coche cama silla mochila almohada'],
  ['No encuentro {el} {N}; ¿{lo} has visto?', 'reloj móvil mapa paraguas billete pasaporte llave cartera mochila cámara'],
  ['{Aquel} {N} era {precioso}, pero {lo} cerraron hace años.', 'cine teatro mercado bar restaurante tienda librería panadería piscina'],
  ['{Nuestro} {N} está {lleno} de gente los fines de semana.', 'barrio pueblo parque ciudad plaza calle playa'],
  ['Me duele {=mucho} {el} {N} desde ayer.', 'espalda cabeza mano pie brazo rodilla cuello oído garganta estómago'],
  ['Tengo {mucho} {N}; ¿podemos parar un momento?', 'hambre sed sueño frío calor'],
  ['Tenía {tanto} {N} que no podía pensar en otra cosa.', 'hambre sed miedo frío calor rabia'],
  ['{Este} {N} me gusta, pero prefiero {el} {otro}; es más {práctico}.', 'bolso abrigo reloj jersey chaqueta mochila maleta camisa'],
  ['¿Has visto {el} {N} que te recomendé? Me pareció {buenísimo}.', 'película documental serie programa vídeo obra'],
  ['{Ese} {N} no es {el} que te dije; {el} {mío} es {rojo}.', 'coche moto bici abrigo chaqueta paraguas bolso mochila'],
  ['¿Me pasas {el} {N}? {Lo} necesito un momento.', 'libro cuaderno bolígrafo lápiz mando periódico revista goma carpeta calculadora'],
  ['{Este} {N} ha sido {el} más {largo} de mi vida.', 'año viaje verano semana invierno noche mes'],
  ['Me han regalado {un} {N} {precioso}, pero no sé dónde poner{lo}.', 'cuadro lámpara planta jarrón espejo alfombra reloj'],
  ['{El} {N} del hotel estaba {sucio} y nadie {lo} limpió.', 'baño suelo habitación piscina cocina terraza ducha'],
  ['¿{Cuánto} {N} necesitas para la receta?', 'agua leche harina arroz aceite sal queso'],
  ['{El} {N} del segundo piso está {cerrado} hoy.', 'aula despacho sala laboratorio cocina gimnasio biblioteca'],
  ['{Este} {N} está {reservado} para los socios.', 'área zona espacio aparcamiento sala terraza'],
  ['{El} {N} que vimos ayer era {pequeño}, pero muy {bonito}.', 'águila pájaro gato perro tortuga ardilla zorro rana lagarto'],
  ['{El} {N} fue {construido} hace más de cien años.', 'puente iglesia estación catedral castillo mercado teatro torre palacio muralla'],
  ['A esa hora, {todo} {el} {N} estaba {vacío}.', 'edificio casa barrio playa pueblo calle restaurante estadio plaza'],
  ['Llevas {el} {mismo} {N} que ayer.', 'jersey camisa chaqueta abrigo falda pantalón vestido gorra'],
  ['¿Me traes {otro} {N}? {Este} está {frío}.', 'café té sopa chocolate infusión'],
  ['{Este} {N} es {=importante}, pero no {=urgente}; {lo} trataremos mañana.', 'tema asunto problema cuestión punto propuesta'],
  ['{El} {N} que compramos en el mercado estaba {podrido}.', 'melón sandía piña mango aguacate pera tomate lechuga'],
  ['Me encanta {este} {N}; es {tranquilo} y está muy bien {situado}.', 'barrio pueblo hotel calle plaza zona piso casa'],
  ['Necesito {un} {N} {nuevo}; {el} {mío} ya no funciona.', 'ordenador móvil impresora lavadora nevera cafetera secador batidora microondas'],
  ['Todavía me acuerdo de {aquel} {N}; fue {=inolvidable}.', 'viaje verano noche fiesta concierto boda partido cena'],
  ['¿Dónde está {el} {N} {pequeño}? {Lo} dejé aquí ayer.', 'cuchillo cuchara olla taza vaso plato tenedor bandeja'],
  ['{El} {N} de mi abuela era {famoso} en todo el pueblo.', 'tortilla paella sopa cocido flan gazpacho'],
  ['Es {un} {=gran} {N}, aunque poco {conocido}.', 'libro película novela canción disco museo ciudad'],
  ['Ya es {el} {tercer} {N} que perdemos este mes.', 'partido tren vuelo paraguas llave oportunidad'],
  ['Fue {un} {mal} {N} para todos, sobre todo para los niños.', 'momento año época semana día temporada verano'],
  ['{Este} {N} es {nuevo} y todavía no {lo} entiendo bien.', 'sistema programa método juego aplicación regla norma plataforma'],
  ['{El} {N} de esta región es muy {seco}.', 'clima aire tierra verano invierno primavera'],
  ['{El} {N} de la cocina está {roto} desde el lunes.', 'grifo horno nevera lámpara ventana enchufe puerta armario'],
  ['{Este} {N} es {nuestro}; {el} {vuestro} está allí.', 'mesa sitio coche toalla sombrilla bici']
];
const FEM_ES = { el:'la', del:'de la', al:'a la', un:'una', algún:'alguna', ningún:'ninguna', buen:'buena', mal:'mala', primer:'primera', tercer:'tercera', este:'esta', ese:'esa', aquel:'aquella', lo:'la', mío:'mía' };
const APOC_ES = ['buen', 'mal', 'primer', 'tercer', 'algún', 'ningún'];
function femEs(w){
  const lw = w.toLowerCase(), f = FEM_ES[lw] || (/o$/.test(lw) ? lw.slice(0, -1) + 'a' : '');
  if (!f) throw new Error('femEs: ' + w);
  return w[0] !== lw[0] ? f[0].toUpperCase() + f.slice(1) : f;
}
const swapNoun = w => { const [fl, ...de] = SWAP_N_ES[w].split(' '); return { w, fem:fl[0] === 'f', a:fl.includes('á'), de:de.join(' ') }; };
// Satz mit diesem Nomen und die Wörter, die sich nach ihm richten (in der Form, die dort steht)
function swapRender(tpl, n){
  const words = [];
  const text = tpl.replace(/\{(=?)([^}]+)\}/g, (m, inv, w, at) => {
    if (w === 'N') return n.w;
    if (inv) return w;
    // el, del, al direkt vor betontem a: el agua, del aula. Alles andere bleibt weiblich.
    const keep = n.a && /^(el|del|al)$/i.test(w) && tpl.startsWith(' {N}', at + m.length);
    const out = n.fem && !keep ? femEs(w) : w;
    words.push(out);
    return out;
  });
  return { text, words };
}
// Endungen, die in die Irre führen, und Regeln, die helfen (Zusatz zur Zeile über das Geschlecht)
function swapEnd(n){
  if (n.w === 'foto' || n.w === 'moto') return `, kurz für la ${n.w === 'foto' ? 'fotografía' : 'motocicleta'}`;
  if (!n.fem && /ma$/.test(n.w)) return ', wie viele Wörter auf -ma';
  if (!n.fem && /a$/.test(n.w)) return ', obwohl es auf -a endet';
  if (n.fem && /o$/.test(n.w)) return ', obwohl es auf -o endet';
  if (n.fem && /[cs]ión$/.test(n.w)) return ', wie die Wörter auf -ción und -sión';
  if (n.fem && /[dt]ad$/.test(n.w)) return ', wie die Wörter auf -dad und -tad';
  return '';
}
// Erklärung: das Geschlecht des neuen Nomens (mit dem deutschen Artikel, wo er in die Irre führt), bei betontem a die Ausnahme beim
// Artikel, und wenn sich das Geschlecht ändert, was dabei leicht schiefgeht: Verkürzung (buen/buena), Wörter, die gleich bleiben.
function swapNote(tpl, A, B, words){
  const dArt = B.de.split(' ')[0], contrast = (dArt === 'der' && B.fem) || (dArt === 'die' && !B.fem), out = [];
  if (B.a) {
    const rest = [...new Set(words.map(w => w.toLowerCase()).filter(w => !/^(el|del|al)$/.test(w)))];
    out.push(`${contrast ? `Deutsch ${B.de}, aber ` : ''}${B.w} ist weiblich; el ${B.w} nur wegen des betonten a.${rest.length ? ` Also ${rest.join(', ')}.` : ''}`);
  } else out.push(`${contrast ? `Deutsch ${B.de}, aber ${B.fem ? 'la' : 'el'} ${B.w}` : `${B.w} ist ${B.fem ? 'weiblich' : 'männlich'}`}${swapEnd(B)}.`);
  if (A.fem !== B.fem) {
    const apo = APOC_ES.filter(w => tpl.toLowerCase().includes(`{${w}}`));
    if (apo.length) out.push(B.fem ? `Weiblich ohne Verkürzung: ${apo.map(femEs).join(', ')}.` : `Vor einem männlichen Nomen verkürzt: ${apo.join(', ')}.`);
    const inv = [...tpl.matchAll(/\{=([^}]+)\}/g)].map(m => m[1]);
    if (inv.includes('gran')) out.push('gran bleibt vor beiden Geschlechtern gleich.');
    if (inv.includes('mucho')) out.push('mucho gehört hier zum Verb und bleibt gleich.');
    const adj = inv.filter(w => w !== 'gran' && w !== 'mucho');
    if (adj.length) out.push(`${adj.join(' und ')} ${adj.length > 1 ? 'haben' : 'hat'} nur eine Form.`);
  }
  return out.join(' ');
}
// Das Nomen wird nach der Vorlage gewählt, nie nach seinem Geschlecht: Sonst verriete schon die Auswahl die Lösung.
// Wörter, die bei „el oder la?“ zuletzt falsch waren, kommen dreimal so oft.
function genSwapEs(){
  const i = Math.floor(Math.random() * SWAP_ES.length), ns = SWAP_ES[i][1].split(' '), st = (DB.genus && DB.genus.es) || {};
  const from = pick(ns), to = pickWeighted(ns.filter(w => w !== from), w => (st[w] && st[w].last === 0 ? 3 : 1));
  return swapTask(i, from, to);
}
function swapTask(i, from, to){
  const tpl = SWAP_ES[i][0], A = swapNoun(from), B = swapNoun(to), r = swapRender(tpl, B);
  return { kind:'trans', src:swapRender(tpl, A).text, start:'', answers:[r.text], full:r.text, swap:[from, to], key:[...new Set(r.words)], keyLabel:'Die Anpassung stimmt',
    note:swapNote(tpl, A, B, r.words), trap:'concord', label:'Tausch das Nomen aus und pass den Satz an', rep:'swap' + i };
}
/* ---------- Pluralklassen: flickor, bilar, datorer, äpplen, hus, böcker, män ---------- */
// [Einzahl, en/ett, Mehrzahl, Mehrzahl bestimmt, deutsch Einzahl, deutsch Mehrzahl, Klasse, Rahmen: m = beweglich (auch „Var är …?“), t = Zeit (nur unbestimmt)]
const PLURAL_SV = [
  ['flicka', 'en', 'flickor', 'flickorna', 'Mädchen', 'Mädchen', 'or', 'm'], ['klocka', 'en', 'klockor', 'klockorna', 'Uhr', 'Uhren', 'or', 'm'], ['gata', 'en', 'gator', 'gatorna', 'Straße', 'Straßen', 'or', ''],
  ['kvinna', 'en', 'kvinnor', 'kvinnorna', 'Frau', 'Frauen', 'or', 'm'], ['lampa', 'en', 'lampor', 'lamporna', 'Lampe', 'Lampen', 'or', 'm'], ['ros', 'en', 'rosor', 'rosorna', 'Rose', 'Rosen', 'or2', 'm'],
  ['våg', 'en', 'vågor', 'vågorna', 'Welle', 'Wellen', 'or2', ''], ['bil', 'en', 'bilar', 'bilarna', 'Auto', 'Autos', 'ar', 'm'], ['pojke', 'en', 'pojkar', 'pojkarna', 'Junge', 'Jungen', 'ar_e', 'm'],
  ['nyckel', 'en', 'nycklar', 'nycklarna', 'Schlüssel', 'Schlüssel', 'ar_x', 'm'], ['sjö', 'en', 'sjöar', 'sjöarna', 'See', 'Seen', 'ar', ''], ['fågel', 'en', 'fåglar', 'fåglarna', 'Vogel', 'Vögel', 'ar_x', 'm'],
  ['dag', 'en', 'dagar', 'dagarna', 'Tag', 'Tage', 'ar', 't'], ['sommar', 'en', 'somrar', 'somrarna', 'Sommer', 'Sommer', 'ar_x', 't'], ['vinter', 'en', 'vintrar', 'vintrarna', 'Winter', 'Winter', 'ar_x', 't'],
  ['morgon', 'en', 'morgnar', 'morgnarna', 'Morgen', 'Morgen', 'ar_x', 't'], ['syster', 'en', 'systrar', 'systrarna', 'Schwester', 'Schwestern', 'ar_x', 'm'], ['dotter', 'en', 'döttrar', 'döttrarna', 'Tochter', 'Töchter', 'uml_ar', 'm'],
  ['dator', 'en', 'datorer', 'datorerna', 'Computer', 'Computer', 'er', 'm'], ['telefon', 'en', 'telefoner', 'telefonerna', 'Telefon', 'Telefone', 'er', 'm'], ['restaurang', 'en', 'restauranger', 'restaurangerna', 'Restaurant', 'Restaurants', 'er', ''],
  ['park', 'en', 'parker', 'parkerna', 'Park', 'Parks', 'er', ''], ['idé', 'en', 'idéer', 'idéerna', 'Idee', 'Ideen', 'er', 't'], ['museum', 'ett', 'museer', 'museerna', 'Museum', 'Museen', 'um', ''],
  ['sko', 'en', 'skor', 'skorna', 'Schuh', 'Schuhe', 'r', 'm'], ['ko', 'en', 'kor', 'korna', 'Kuh', 'Kühe', 'r', 'm'], ['bro', 'en', 'broar', 'broarna', 'Brücke', 'Brücken', 'bro', ''],
  ['äpple', 'ett', 'äpplen', 'äpplena', 'Apfel', 'Äpfel', 'n', 'm'], ['hjärta', 'ett', 'hjärtan', 'hjärtana', 'Herz', 'Herzen', 'n', ''], ['öga', 'ett', 'ögon', 'ögonen', 'Auge', 'Augen', 'on', ''],
  ['öra', 'ett', 'öron', 'öronen', 'Ohr', 'Ohren', 'on', ''], ['hus', 'ett', 'hus', 'husen', 'Haus', 'Häuser', 'zero', ''], ['barn', 'ett', 'barn', 'barnen', 'Kind', 'Kinder', 'zero', 'm'],
  ['bord', 'ett', 'bord', 'borden', 'Tisch', 'Tische', 'zero', 'm'], ['rum', 'ett', 'rum', 'rummen', 'Zimmer', 'Zimmer', 'zero_mm', ''], ['program', 'ett', 'program', 'programmen', 'Programm', 'Programme', 'zero_mm', ''],
  ['fönster', 'ett', 'fönster', 'fönstren', 'Fenster', 'Fenster', 'zero_er', ''], ['lärare', 'en', 'lärare', 'lärarna', 'Lehrer', 'Lehrer', 'zero_p', 'm'], ['läkare', 'en', 'läkare', 'läkarna', 'Arzt', 'Ärzte', 'zero_p', 'm'],
  ['finger', 'ett', 'fingrar', 'fingrarna', 'Finger', 'Finger', 'finger', ''], ['bok', 'en', 'böcker', 'böckerna', 'Buch', 'Bücher', 'uml_er', 'm'], ['fot', 'en', 'fötter', 'fötterna', 'Fuß', 'Füße', 'uml_er', ''],
  ['hand', 'en', 'händer', 'händerna', 'Hand', 'Hände', 'uml_er', ''], ['stad', 'en', 'städer', 'städerna', 'Stadt', 'Städte', 'uml_er', ''], ['natt', 'en', 'nätter', 'nätterna', 'Nacht', 'Nächte', 'uml_er', 't'],
  ['tand', 'en', 'tänder', 'tänderna', 'Zahn', 'Zähne', 'uml_er', ''], ['son', 'en', 'söner', 'sönerna', 'Sohn', 'Söhne', 'uml_er', 'm'], ['bonde', 'en', 'bönder', 'bönderna', 'Bauer', 'Bauern', 'uml_er', 'm'],
  ['land', 'ett', 'länder', 'länderna', 'Land', 'Länder', 'uml_er', ''], ['bror', 'en', 'bröder', 'bröderna', 'Bruder', 'Brüder', 'uml_er', 'm'], ['man', 'en', 'män', 'männen', 'Mann', 'Männer', 'uml', 'm'],
  ['mus', 'en', 'möss', 'mössen', 'Maus', 'Mäuse', 'uml', 'm'], ['gås', 'en', 'gäss', 'gässen', 'Gans', 'Gänse', 'uml', 'm']
];
const PLURAL_NOTE = {
  or:'en-Wörter auf -a: aus -a wird -or.', or2:'Einige en-Wörter ohne -a gehen auch auf -or.', ar:'Viele einsilbige en-Wörter bekommen -ar.',
  ar_e:'Bei en-Wörtern auf -e fällt das e weg, dann -ar.', ar_x:'Das unbetonte e, a oder o vor l, r oder n fällt weg, dann -ar.',
  er:'Lehnwörter und Wörter mit betonter Endsilbe bekommen -er.', um:'Wörter auf -um verlieren es, dann -er.', r:'en-Wörter auf betonten Vokal bekommen nur -r.',
  bro:'Hier -ar trotz betontem Vokal. Nicht verwechseln mit bror (Bruder).', n:'ett-Wörter auf Vokal bekommen -n, bestimmt -na.', on:'Alte Pluralform auf -on.',
  zero:'ett-Wörter auf Konsonant bleiben gleich, bestimmt kommt -en dazu.', zero_mm:'Bleibt gleich; bestimmt wird das m verdoppelt.', zero_er:'ett-Wörter auf -er bleiben gleich; bestimmt fällt das e weg.',
  zero_p:'Personen auf -are bleiben gleich; bestimmt -arna, das e fällt weg.', finger:'ett finger geht wie die en-Wörter auf -er: e fällt weg, dann -ar.',
  uml_er:'Umlaut und -er, ähnlich wie im Deutschen.', uml:'Nur Umlaut, keine Endung, ähnlich wie im Deutschen.', uml_ar:'Umlaut und -ar.'
};
// Rahmen: unbestimmt (två, många, några) oder bestimmt (de här, Var är …?)
const PLURAL_FRAMES = [
  ['två ___', 'zwei {p}', 0, ''], ['många ___', 'viele {p}', 0, ''], ['några ___', 'einige {p}', 0, ''],
  ['de här ___', 'diese {p} hier', 1, 'nt'], ['Var är ___?', 'Wo sind die {p}?', 1, 'm']
];
function genPluralSv(){
  const n = pick(PLURAL_SV), [sg, art, pl, defPl, , dePl, cls, fl] = n;
  const frames = PLURAL_FRAMES.filter(f => !f[3] || (f[3] === 'm' ? fl === 'm' : fl !== 't'));
  const f = pick(frames.concat(frames.filter(x => !x[2])));
  const ans = f[2] ? defPl : pl, prompt = f[0];
  return { prompt, deLine:f[1].replace('{p}', dePl), answers:[ans], label:f[2] ? 'Setz den bestimmten Plural ein' : 'Setz den Plural ein', quiet:true, ask:f[2] ? 'bestimmter Plural' : 'Plural', hint:`${art} ${sg}`,
    note:`${sg} → ${pl}, bestimmt ${defPl}. ${PLURAL_NOTE[cls]}`, gap:true, full:prompt.replace('___', ans) };
}

/* ---------- Verbalperiphrasen: llevar + Gerundium, acabar de, volver a, soler, ponerse a, dejar de, estar a punto de, seguir … ---------- */
// [Satz mit ___, richtige Formen, Muster, Deutsch, Erklärung]
// Bei „Fortgeschritten“ ist das Muster verdeckt (erst auf Tipp). Darum zählt jede richtige Füllung, die zum deutschen Satz passt,
// auch ohne das Muster (he estado, ha parado, seguía); die erste Form ergibt die gezeigte Lösung.
const PERI_ES = [
  ['___ dos horas esperando.', ['Llevo', 'He estado'], 'llevar + Gerundium', 'Ich warte schon seit zwei Stunden.', 'llevar + Zeitraum + Gerundium = seit … etwas tun: llevo dos horas esperando.'],
  ['¿Cuánto tiempo ___ estudiando español?', ['llevas'], 'llevar + Gerundium', 'Wie lange lernst du schon Spanisch?', 'Wie lange schon: ¿cuánto tiempo llevas + Gerundium?'],
  ['___ un año viviendo allí cuando nació nuestra hija.', ['Llevábamos'], 'llevar + Gerundium', 'Wir wohnten schon ein Jahr dort, als unsere Tochter geboren wurde.', 'Dauer bis zu einem Punkt in der Vergangenheit: llevar im Imperfecto (llevábamos).'],
  ['___ toda la mañana intentando llamarte.', ['Llevo', 'He estado'], 'llevar + Gerundium', 'Ich versuche schon den ganzen Vormittag, dich anzurufen.', 'llevar + Zeitraum + Gerundium: llevo toda la mañana intentando.'],
  ['___ treinta años casados.', ['Llevan'], 'llevar + Partizip', 'Sie sind seit dreißig Jahren verheiratet.', 'llevar + Zeitraum + Partizip oder Adjektiv: llevan treinta años casados.'],
  ['___ de hablar con ella.', ['Acabo'], 'acabar de + Infinitiv', 'Ich habe gerade mit ihr gesprochen.', 'acabar de + Infinitiv = gerade etwas getan haben: acabo de hablar.'],
  ['___ de llegar.', ['Acabamos'], 'acabar de + Infinitiv', 'Wir sind gerade angekommen.', 'acabar de + Infinitiv = gerade etwas getan haben: acabamos de llegar.'],
  ['Cuando llamaste, ___ de salir.', ['acababa'], 'acabar de + Infinitiv', 'Als du angerufen hast, war ich gerade gegangen.', 'In der Vergangenheit: acababa de + Infinitiv = war gerade …'],
  ['___ de empezar a nevar.', ['Acaba'], 'acabar de + Infinitiv', 'Es hat gerade angefangen zu schneien.', 'Zwei Periphrasen hintereinander: acaba de (gerade) + empezar a (anfangen).'],
  ['___ a llover.', ['Vuelve'], 'volver a + Infinitiv', 'Es regnet wieder.', 'volver a + Infinitiv = wieder, noch einmal etwas tun: vuelve a llover.'],
  ['No ___ a hacerlo.', ['vuelvas'], 'volver a + Infinitiv', 'Mach das nie wieder.', 'Verneinter Imperativ: no vuelvas a hacerlo = tu das nicht noch einmal.'],
  ['___ a leer el libro el verano pasado.', ['Volví'], 'volver a + Infinitiv', 'Letzten Sommer habe ich das Buch noch einmal gelesen.', 'volver a + Infinitiv, mit el verano pasado im Indefinido: volví a leer.'],
  ['Hoy ___ a olvidar las llaves.', ['he vuelto', 'volví'], 'volver a + Infinitiv', 'Heute habe ich schon wieder die Schlüssel vergessen.', 'volver a = schon wieder; mit hoy in Spanien he vuelto, in Lateinamerika volví.'],
  ['Ya no ___ a confiar en él.', ['vuelvo', 'volveré'], 'volver a + Infinitiv', 'Ich werde ihm nie wieder vertrauen.', 'no volver a + Infinitiv = nie wieder etwas tun.'],
  ['___ desayunar en casa.', ['Suelo'], 'soler + Infinitiv', 'Normalerweise frühstücke ich zu Hause.', 'soler + Infinitiv = gewöhnlich etwas tun: suelo desayunar.'],
  ['Los domingos ___ comer con mis padres.', ['solemos'], 'soler + Infinitiv', 'Sonntags essen wir meistens mit meinen Eltern.', 'soler + Infinitiv = gewöhnlich, meistens: solemos comer.'],
  ['De pequeño ___ pasar los veranos en el pueblo.', ['solía'], 'soler + Infinitiv', 'Als Kind verbrachte ich die Sommer meistens im Dorf.', 'Gewohnheit in der Vergangenheit: solía + Infinitiv (Imperfecto).'],
  ['En invierno ___ oscurecer muy pronto.', ['suele'], 'soler + Infinitiv', 'Im Winter wird es meist sehr früh dunkel.', 'soler + Infinitiv = gewöhnlich: suele oscurecer.'],
  ['___ llegar tarde, pero hoy ha llegado pronto.', ['Suele'], 'soler + Infinitiv', 'Meistens kommt er zu spät, aber heute war er früh da.', 'soler + Infinitiv = gewöhnlich, meistens: suele llegar tarde.'],
  ['___ ir a la playa todos los fines de semana.', ['Solíamos'], 'soler + Infinitiv', 'Früher sind wir jedes Wochenende an den Strand gefahren.', 'Gewohnheit in der Vergangenheit: solíamos + Infinitiv.'],
  ['De repente ___ a llover.', ['se puso', 'empezó', 'comenzó', 'rompió'], 'ponerse a + Infinitiv', 'Plötzlich fing es an zu regnen.', 'ponerse a + Infinitiv = (plötzlich) anfangen zu; auch empezar a.'],
  ['Cuando le conté la noticia, ___ a llorar.', ['se puso', 'se echó', 'rompió', 'empezó', 'comenzó'], 'ponerse a + Infinitiv', 'Als ich ihr die Nachricht erzählte, fing sie an zu weinen.', 'ponerse a oder echarse a llorar = anfangen zu weinen.'],
  ['___ a trabajar en cuanto llego a la oficina.', ['Me pongo', 'Empiezo', 'Comienzo'], 'ponerse a + Infinitiv', 'Ich mache mich an die Arbeit, sobald ich ins Büro komme.', 'ponerse a + Infinitiv = sich an etwas machen, anfangen zu.'],
  ['___ a estudiar a las ocho y no paré hasta medianoche.', ['Me puse', 'Empecé', 'Comencé'], 'ponerse a + Infinitiv', 'Ich habe um acht angefangen zu lernen und bis Mitternacht nicht aufgehört.', 'ponerse a + Infinitiv = anfangen zu, hier im Indefinido: me puse a estudiar.'],
  ['Al ver la escena, todos ___ a reír.', ['se echaron', 'se pusieron', 'rompieron', 'empezaron', 'comenzaron'], 'echarse a + Infinitiv', 'Als sie die Szene sahen, fingen alle an zu lachen.', 'echarse a reír, llorar, correr = plötzlich anfangen zu …'],
  ['___ de fumar hace cinco años.', ['Dejé'], 'dejar de + Infinitiv', 'Ich habe vor fünf Jahren aufgehört zu rauchen.', 'dejar de + Infinitiv = aufhören zu: dejé de fumar.'],
  ['¿Por qué ___ de venir a clase?', ['has dejado', 'dejaste'], 'dejar de + Infinitiv', 'Warum kommst du nicht mehr zum Unterricht?', 'dejar de + Infinitiv = nicht mehr tun; in Spanien has dejado, in Lateinamerika dejaste.'],
  ['No ___ de llover desde ayer.', ['deja', 'para', 'ha dejado', 'ha parado'], 'dejar de + Infinitiv', 'Es hört seit gestern nicht auf zu regnen.', 'no dejar de (oder no parar de) + Infinitiv = nicht aufhören zu; mit desde ayer auch im Perfecto: no ha parado de llover.'],
  ['___ de vernos cuando ella se mudó.', ['Dejamos'], 'dejar de + Infinitiv', 'Wir hörten auf, uns zu treffen, als sie umzog.', 'dejar de + Infinitiv = aufhören zu: dejamos de vernos.'],
  ['___ a punto de llamarte.', ['Estaba'], 'estar a punto de + Infinitiv', 'Ich wollte dich gerade anrufen.', 'estar a punto de + Infinitiv = gleich etwas tun, kurz davor sein; hier im Imperfecto.'],
  ['El tren ___ a punto de salir.', ['está'], 'estar a punto de + Infinitiv', 'Der Zug fährt gleich ab.', 'estar a punto de + Infinitiv = gleich, kurz davor.'],
  ['___ a punto de perder el avión.', ['Estuvimos'], 'estar a punto de + Infinitiv', 'Wir hätten beinahe den Flug verpasst.', 'estar a punto de im Indefinido: estuvimos a punto de = beinahe hätten wir …'],
  ['___ a punto de cerrar la tienda.', ['Están'], 'estar a punto de + Infinitiv', 'Sie schließen gleich den Laden.', 'estar a punto de + Infinitiv = gleich etwas tun.'],
  ['___ a punto de irnos cuando llegaste.', ['Estábamos'], 'estar a punto de + Infinitiv', 'Wir wollten gerade gehen, als du kamst.', 'Kurz davor in der Vergangenheit: estábamos a punto de; das Ereignis im Indefinido (llegaste).'],
  ['___ lloviendo.', ['Sigue', 'Continúa'], 'seguir + Gerundium', 'Es regnet immer noch.', 'seguir + Gerundium = immer noch, weiterhin: sigue lloviendo.'],
  ['¿___ trabajando en la misma empresa?', ['Sigues', 'Continúas'], 'seguir + Gerundium', 'Arbeitest du immer noch bei derselben Firma?', 'seguir + Gerundium = immer noch: ¿sigues trabajando …?'],
  ['A pesar del ruido, ___ durmiendo.', ['siguió', 'continuó', 'seguía', 'continuaba'], 'seguir + Gerundium', 'Trotz des Lärms schlief er weiter.', 'seguir + Gerundium = weiter etwas tun: siguió durmiendo.'],
  ['¿___ viviendo tu hermano en Berlín?', ['Sigue', 'Continúa'], 'seguir + Gerundium', 'Wohnt dein Bruder immer noch in Berlin?', 'seguir + Gerundium = immer noch: ¿sigue viviendo …?'],
  ['___ mejorando poco a poco.', ['Va', 'Está'], 'ir + Gerundium', 'Es wird nach und nach besser.', 'ir + Gerundium = allmählich, nach und nach: va mejorando.'],
  ['___ diciéndolo desde hace meses.', ['Vengo', 'Llevo', 'Estoy', 'He estado'], 'venir + Gerundium', 'Das sage ich schon seit Monaten.', 'venir + Gerundium = schon seit einiger Zeit (bis jetzt) etwas tun: vengo diciéndolo.'],
  ['___ aceptando su propuesta.', ['Acabé', 'Terminé'], 'acabar + Gerundium', 'Am Ende habe ich seinen Vorschlag angenommen.', 'acabar oder terminar + Gerundium = am Ende doch etwas tun: acabé aceptando.'],
  ['___ de ser las nueve.', ['Deben'], 'deber de + Infinitiv', 'Es wird wohl neun Uhr sein.', 'deber de + Infinitiv = Vermutung (dürfte, wird wohl). deber ohne de heißt eigentlich müssen.']
];
function genPerifrasis(){
  const [p, ans, pat, de, note] = pick(PERI_ES);
  return { prompt:p, deLine:de, answers:ans.map(a => a.toLowerCase()), label:'Setz die passende Form ein', quiet:true, hint:`(${pat})`, tip:'Muster', note, gap:true, full:p.replace('___', ans[0]) };
}

/* „werden“: ponerse, quedarse, hacerse, volverse, convertirse en, llegar a ser (seit 24.168.0)
   Ein Satz mit Lücke für Verb samt Pronomen (se puso, me quedé, llegó a ser) und der deutsche Satz. Je Satz alle Verben, die dort
   richtig sind (rico: hacerse und volverse; directora: llegar a ser und convertirse en; pálido: ponerse und quedarse), Maßstab sind
   die Lösungen der Satzbank (se volvió vegetariano gilt dort neben se hizo). Zeiten: Indefinido, Präsens oder Perfecto; wo das
   Deutsche „ist … geworden“ sagt, gilt Perfecto und Indefinido (Spanien und Lateinamerika). Personen: 0 yo … 4 ellos.
   [Satz, Deutsch, Person, Zeiten, Verben]; Verben: Schlüssel aus CAMBIO_V, das erste ist die Lösung, die oben steht. */
const CAMBIO_V = { ponerse:[1, 'poner', ''], quedarse:[1, 'quedar', ''], hacerse:[1, 'hacer', ''], volverse:[1, 'volver', ''], convertirse:[1, 'convertir', ' en'], llegar:[0, 'llegar', ' a ser'], caer:[0, 'caer', ''] };
const CAMBIO_REFL = ['me', 'te', 'se', 'nos', 'se'];
const CAMBIO_WHY = {
  ponerse:'ponerse + Adjektiv: ein Zustand, der kommt und geht (Gefühl, Farbe, Gesundheit, Stimmung).',
  quedarse:'quedarse: die Folge eines Ereignisses, oft ein Verlust oder ein Zustand, der bleibt (sin trabajo, viuda, ciego, callados, dormido).',
  hacerse:'hacerse: allmählich oder mit eigenem Zutun (Beruf, Überzeugung, rico, amigos, mayor; se hace tarde).',
  volverse:'volverse: eine tiefe Veränderung des Wesens, oft unerwartet (loco, arrogante, desconfiado).',
  convertirse:'convertirse en + Nomen: zu etwas anderem werden.',
  llegar:'llegar a ser: ein Ziel nach langer Zeit oder Mühe.'
};
const CAMBIO = [
  ['Cuando la vio, Pablo ___ rojo.', 'Als er sie sah, wurde Pablo rot.', 2, ['indef'], ['ponerse']],
  ['Antes de un examen siempre ___ nerviosa.', 'Vor einer Prüfung werde ich immer nervös.', 0, ['pres'], ['ponerse']],
  ['Cuando hablo en público, ___ muy nervioso.', 'Wenn ich vor Leuten spreche, werde ich sehr nervös.', 0, ['pres'], ['ponerse']],
  ['Mi abuela ___ muy contenta con la noticia.', 'Meine Oma hat sich sehr über die Nachricht gefreut.', 2, ['indef', 'perf'], ['ponerse']],
  ['Los niños ___ enfermos después de la excursión.', 'Die Kinder wurden nach dem Ausflug krank.', 4, ['indef'], ['ponerse', 'caer']],
  ['El cielo ___ gris y empezó a llover.', 'Der Himmel wurde grau, und es fing an zu regnen.', 2, ['indef'], ['ponerse']],
  ['El jefe ___ furioso al ver los números.', 'Der Chef wurde wütend, als er die Zahlen sah.', 2, ['indef'], ['ponerse']],
  ['¿Por qué ___ tan serio de repente?', 'Warum bist du plötzlich so ernst geworden?', 1, ['indef', 'perf'], ['ponerse']],
  ['Al oír su nombre, Ana ___ pálida.', 'Als sie ihren Namen hörte, wurde Ana blass.', 2, ['indef'], ['ponerse', 'quedarse']],
  ['Lucía ___ muy triste cuando murió su gato.', 'Lucía wurde sehr traurig, als ihre Katze starb.', 2, ['indef'], ['ponerse', 'quedarse']],
  ['Con la crisis, mi padre ___ sin trabajo.', 'Mit der Krise wurde mein Vater arbeitslos.', 2, ['indef'], ['quedarse']],
  ['Después del accidente, el conductor ___ ciego de un ojo.', 'Nach dem Unfall erblindete der Fahrer auf einem Auge.', 2, ['indef'], ['quedarse']],
  ['Mi tía ___ viuda muy joven.', 'Meine Tante wurde sehr jung Witwe.', 2, ['indef'], ['quedarse']],
  ['Todos ___ callados cuando entró la directora.', 'Alle verstummten, als die Direktorin hereinkam.', 4, ['indef'], ['quedarse']],
  ['Ana ___ embarazada a los treinta años.', 'Ana wurde mit dreißig schwanger.', 2, ['indef'], ['quedarse']],
  ['La sopa ___ fría mientras hablábamos.', 'Die Suppe wurde kalt, während wir redeten.', 2, ['indef'], ['quedarse']],
  ['___ muy sorprendidos con su respuesta.', 'Wir waren sehr überrascht von seiner Antwort.', 3, ['indef'], ['quedarse']],
  ['Anoche ___ dormido en el sofá.', 'Gestern Abend bin ich auf dem Sofa eingeschlafen.', 0, ['indef'], ['quedarse']],
  ['A final de mes ___ sin dinero.', 'Am Monatsende hatten wir kein Geld mehr.', 3, ['indef'], ['quedarse']],
  ['Esta casa ___ pequeña para nosotros.', 'Dieses Haus ist zu klein für uns geworden.', 2, ['perf', 'indef'], ['quedarse']],
  ['Después de la carrera, Marta ___ médica.', 'Nach dem Studium wurde Marta Ärztin.', 2, ['indef'], ['hacerse', 'llegar']],
  ['Mi hermano ___ vegetariano el año pasado.', 'Mein Bruder wurde letztes Jahr Vegetarier.', 2, ['indef'], ['hacerse', 'volverse', 'convertirse']],
  ['Con los años, ___ muy amigos.', 'Mit den Jahren wurden wir sehr gute Freunde.', 3, ['indef'], ['hacerse']],
  ['Ya ___ tarde, me voy a casa.', 'Es ist schon spät geworden, ich gehe nach Hause.', 2, ['perf', 'indef'], ['hacerse']],
  ['Con ese negocio, mi vecino ___ rico en pocos años.', 'Mit diesem Geschäft wurde mein Nachbar in wenigen Jahren reich.', 2, ['indef'], ['hacerse', 'volverse']],
  ['Los niños ___ mayores muy rápido.', 'Die Kinder sind sehr schnell groß geworden.', 4, ['perf', 'indef'], ['hacerse']],
  ['Mis padres ___ socios del club de tenis.', 'Meine Eltern sind Mitglieder im Tennisclub geworden.', 4, ['perf', 'indef'], ['hacerse']],
  ['Desde que ganó la lotería, ___ muy arrogante.', 'Seit er im Lotto gewonnen hat, ist er sehr arrogant geworden.', 2, ['perf', 'indef'], ['volverse']],
  ['El perro ___ loco con los fuegos artificiales.', 'Der Hund drehte beim Feuerwerk völlig durch.', 2, ['indef'], ['volverse']],
  ['Con la edad, mi abuelo ___ desconfiado.', 'Mit dem Alter wurde mein Großvater misstrauisch.', 2, ['indef'], ['volverse', 'hacerse']],
  ['En pocos días, la situación ___ insoportable.', 'In wenigen Tagen wurde die Lage unerträglich.', 2, ['indef'], ['volverse', 'hacerse', 'ponerse']],
  ['Mi hija ___ muy independiente en Madrid.', 'Meine Tochter ist in Madrid sehr selbstständig geworden.', 2, ['perf', 'indef'], ['volverse', 'hacerse']],
  ['Con los años, ___ más tranquila.', 'Mit den Jahren bin ich ruhiger geworden.', 0, ['perf', 'indef'], ['volverse', 'hacerse']],
  ['El pequeño pueblo ___ una ciudad turística.', 'Das kleine Dorf wurde zu einer Touristenstadt.', 2, ['indef', 'perf'], ['convertirse']],
  ['Su hobby ___ su profesión.', 'Sein Hobby wurde zu seinem Beruf.', 2, ['indef', 'perf'], ['convertirse']],
  ['La pequeña discusión ___ una pelea.', 'Der kleine Streit wurde zu einer Schlägerei.', 2, ['indef'], ['convertirse']],
  ['En el cuento, el príncipe ___ rana.', 'Im Märchen wurde der Prinz in einen Frosch verwandelt.', 2, ['indef'], ['convertirse']],
  ['Con el frío, el agua ___ hielo.', 'Bei der Kälte wurde das Wasser zu Eis.', 2, ['indef'], ['convertirse']],
  ['Mis padres ___ abuelos el año pasado.', 'Meine Eltern sind letztes Jahr Großeltern geworden.', 4, ['indef'], ['convertirse']],
  ['Después de veinte años en la empresa, Carmen ___ directora.', 'Nach zwanzig Jahren in der Firma wurde Carmen Direktorin.', 2, ['indef'], ['llegar', 'convertirse']],
  ['Nunca ___ famoso, pero vivió de su música.', 'Er wurde nie berühmt, aber er lebte von seiner Musik.', 2, ['indef'], ['llegar', 'hacerse']],
  ['Con mucho esfuerzo, el joven ___ campeón del mundo.', 'Mit viel Mühe wurde der junge Mann Weltmeister.', 2, ['indef'], ['llegar', 'convertirse']]
];
function cambioChunk(lemma, tense, p){
  const [refl, inf, tail] = CAMBIO_V[lemma], pre = refl ? CAMBIO_REFL[p] + ' ' : '';
  return tense === 'perf' ? `${pre}${HABER[p]} ${participle(inf)}${tail}` : `${pre}${conjugate(inf, tense, p)}${tail}`;
}
function genCambio(){
  const [es, de, p, tenses, lemmas] = pick(CAMBIO);
  const answers = lemmas.flatMap(l => tenses.map(t => cambioChunk(l, t, p)));
  const others = lemmas.slice(1).map(l => cambioChunk(l, tenses[0], p));
  const note = CAMBIO_WHY[lemmas[0]] + (others.length ? ` Hier geht auch: ${others.join(', ')}.` : '') + (tenses.length > 1 ? ` Auch ${cambioChunk(lemmas[0], tenses[1], p)}.` : '');
  return { prompt:es, deLine:de, answers, label:'Welches Verb für „werden“?', quiet:true, note, gap:true, full:capFirst(es.replace('___', answers[0])) };
}

const GENS = {
  // Abwechslung: Adjektivendungen und Begleiter (min/mitt/mina, den här + bestimmte Form) im selben Thema
  plural_sv:{ lang:'sv', trap:'plural', short:'Pluralformen', label:'Pluralklassen', make:genPluralSv },
  np:{ lang:'sv', trap:'species', short:'Adjektivendungen', label:'Adjektivendungen & bestimmte Form', make:() => (Math.random() < 0.4 ? genDetSv() : genNP()) },
  tempus:{ lang:'sv', trap:'tempus', short:'Zeitformen', label:'Präteritum oder Perfekt', make:genTempus },
  inte:{ lang:'sv', trap:'bisats', short:'Wortstellung', label:'Stellung von „inte“, „aldrig“ & Co.', make:genInte },
  conj:{ lang:'es', trap:'konjugation', short:'Verbformen', label:'Verbformen', vf:true, make:() => genVerb('es'), makeFor:k => verbFor('es', k) },
  verb_sv:{ lang:'sv', trap:'verbform', short:'Verbformen', label:'Verbformen', vf:true, make:() => genVerb('sv'), makeFor:k => verbFor('sv', k) },
  serestar:{ lang:'es', trap:'serestar', short:'ser/estar', label:'ser oder estar', make:genSerEstar },
  perifrasis:{ lang:'es', trap:'perifrasis', short:'Periphrasen', label:'Verbalperiphrasen', make:genPerifrasis },
  porpara:{ lang:'es', trap:'porpara', short:'por/para', label:'por oder para', make:genPorPara },
  cambio_es:{ lang:'es', trap:'cambio', short:'werden', label:'„werden“: ponerse & Co.', make:genCambio },
  det_es:{ lang:'es', trap:'concord', short:'Übereinstimmung', label:'Nomen tauschen', make:genSwapEs },
  verbind_sv:{ lang:'sv', trap:'verbind', short:'Konnektoren', label:'Konnektoren', make:genVerbind(VERB_SV), rows:VERB_SV },
  verbind_es:{ lang:'es', trap:'verbind', short:'Konnektoren', label:'Konnektoren', make:genVerbind(VERB_ES), rows:VERB_ES },
  prep_sv:{ lang:'sv', trap:'prep', short:'Präpositionen', label:'Verben mit Präposition', make:genPrep(PREP_SV), rows:PREP_SV },
  prep_es:{ lang:'es', trap:'prep', short:'Präpositionen', label:'Verben mit Präposition', make:genPrep(PREP_ES), rows:PREP_ES },
  textgap_sv:{ lang:'sv', trap:'lesen', short:'Lesetext-Lücken', label:'Lücken aus Lesetexten', make:genTextGap('sv'), noGloss:true, avail:() => readTexts('sv').length > 0, unavail:'Lies zuerst einen Text und beantworte die Fragen dazu. Danach kommen Lücken aus diesem Text.' },
  textgap_es:{ lang:'es', trap:'lesen', short:'Lesetext-Lücken', label:'Lücken aus Lesetexten', make:genTextGap('es'), noGloss:true, avail:() => readTexts('es').length > 0, unavail:'Lies zuerst einen Text und beantworte die Fragen dazu. Danach kommen Lücken aus diesem Text.' }
};
