/* Bedeutung an dieser Stelle (seit 24.136.0). Das Wörterbuch hat je Wortform einen Eintrag für die ganze App; was ein Wort in einem
   festen Text meint, kann eine andere Bedeutung sein als die erste dort (Su patrona me habló: Skipperin, nicht Chefin). Je Postkarte
   und Lesetext stehen hier die Wörter, deren gemeinte Bedeutung weder die erste des Eintrags ist noch aus einer Wendung im Eintrag
   folgt (phraseAt in gloss.js). Das Wörterbuch zeigt sie über dem Eintrag als „Hier“, Lesetext-Lücken nehmen sie als Hinweis.
   Schlüssel: post:<Karte>, text:<Sprache>:<Text oder Teil einer Reihe>. Zeile: Wort (wie im Text, klein) = Bedeutung hier. */
const HERE_RAW = {
  'post:es-barcelona':`esperanza = Esperanza: Name des Segelboots (esperanza = Hoffnung)
llevar = bringen, überführen (ein Boot von einem Hafen zum anderen)`,
  'post:es-tarragona':`sobre = Briefumschlag (un sobre)
guardó = steckte ein (lo guardó en la chaqueta = steckte ihn in die Jacke)
puesto = aufgesetzt (con el gorro puesto = mit aufgesetzter Mütze)`,
  'post:es-peniscola':`luna = Beiname von Pedro de Luna, als Benedikt XIII. Gegenpapst; er starb 1423 in seiner Burg in Peñíscola
ordenando = beim Aufräumen (ordenar un armario = einen Schrank aufräumen)
letras = Handschriften (zwei verschiedene Schreiber)
papa = Papst (sin dejar de llamarse papa = ohne aufzuhören, sich Papst zu nennen)`,
  'post:es-valencia':`casco = Rumpf (des Schiffs)
esperanza = Esperanza: Name des Segelboots (esperanza = Hoffnung)
grada = Helling: Rampe, auf der man Schiffe an Land zieht
subimos = zogen hinauf (subir el barco = das Boot hinaufziehen)
limpio = klar, wolkenlos (cielo limpio = klarer Himmel)`,
  'post:es-javea':`para = hält an (parar: si paramos, para = halten wir an, hält er an)
solo = allein`,
  'post:es-cartagena':`solo = allein
cubierta = das Deck
tierra = Land (bajar a tierra = an Land gehen)`,
  'post:es-malaga':`letra = Handschrift
sonar = klappern (hacía sonar las drizas contra los mástiles = ließ die Fallen gegen die Masten schlagen)`,
  'post:es-malaga2':`enseñé = zeigte
velas = Segel (revisar las velas = die Segel prüfen)`,
  'post:es-tarifa':`patrona = Skipperin: sie führt das Segelboot
levante = der Levante: Ostwind an der Straße von Gibraltar, oft tagelang
romper = sich brechen (ver romper las olas = zusehen, wie die Wellen brechen)`,
  'post:es-tarifa2':`levante = der Levante: Ostwind an der Straße von Gibraltar
para = hört auf (no para = hört nicht auf)
esperanza = Esperanza: Name des Segelboots (esperanza = Hoffnung)
abrigadas = warm angezogen`,
  'post:es-cadiz':`llevó = führte (se llevó la mano al pecho = griff sich an die Brust)
sobre = Briefumschlag (el sobre de Tarragona)`,
  'post:es-cadiz2':`temporal = Sturm, Unwetter
seguir = weiterfahren
tiró = sprang (se tiró a por él = sprang hinterher, um ihn zu holen)`,
  'post:es-cadiz3':`puesto = angezogen (con el abrigo puesto = mit angezogenem Mantel)`,
  'post:es-huelva':`palos = Palos de la Frontera: Hafen bei Huelva, von dem Kolumbus 1492 ablegte`,
  'post:es-mar':`echaré = werde einwerfen (eine Postkarte in den Briefkasten)
reconocer = erkennen (los faros por su ritmo de luz = die Leuchttürme an ihrem Lichtrhythmus)`,
  'post:es-baiona':`brazo = Arm (iba de su brazo = ging bei ihr untergehakt)`,
  'post:es-f-reyes':`toca = bekommt (a quien le toca la figurita = wer die Figur findet)`,
  'post:es-f-jueves':`pasos = Prozessionsfiguren: große Bilder und Figuren, die in der Karwoche durch die Straßen getragen werden
hombros = Schultern (a hombros = auf den Schultern)`,
  'post:sv-goteborg':`vinden = der Dachboden`,
  'post:sv-arvika':`kort = Karte (Postkarte)`,
  'post:sv-orebro':`vår = Frühling (det var vår = es war Frühling)
fick = durfte (fick jag bläddra = durfte ich blättern)
säger = sagt (säger namnet dig något? = sagt dir der Name etwas?)`,
  'post:sv-falun':`vände = drehte um (vände på den = drehte sie um)`,
  'post:sv-ostersund':`kort = Karte (Postkarte)
fram = hervor (tog … fram = holte hervor)
märkt = beschriftet (en låda märkt … = eine Kiste mit der Aufschrift …)`,
  'post:sv-kiruna':`tomt = Grundstück (en tom tomt = ein leeres Grundstück)
längre = nicht mehr (som inte finns längre = das es nicht mehr gibt)`,
  'post:sv-kiruna2':`tomten = das Grundstück
runt = herum (ringde runt = telefonierte herum)`,
  'post:sv-abisko':`ljusa = hell (i det ljusa = in der hellen Nacht)`,
  'post:sv-goteborg3':`vinden = der Dachboden
ljus = hell (en ljus sommarkväll = ein heller Sommerabend)`,
  'post:sv-f-lucia':`bjöd = spendierten (bjöd på = luden ein zu, gaben aus)`,
  'post:sv-f-julafton':`klockan = um (klockan tre = um drei Uhr)`,
  'post:sv-f-valborg':`sig = (ha … på sig = anhaben, tragen: har vita mössor på sig = tragen weiße Mützen)
rasat = vorbeigestürmt („Vintern rasat“ = „Der Winter ist vorbeigestürmt“, Frühlingslied)`,
  'text:es:espanavaciada':`ido = nach und nach (han ido perdiendo = haben nach und nach verloren)`,
  'text:es:muertos':`vuelven = kommen wieder (vuelven a visitarlas = besuchen sie wieder)`,
  'text:es:tomatina':`pone = wird (se pone rojo = wird rot)`,
  'text:es:hora':`queda = liegt (España queda en … = Spanien liegt in …)
sale = geht auf (el sol sale = die Sonne geht auf)
pone = geht unter (el sol se pone = die Sonne geht unter)`,
  'text:es:once':`once = ONCE: Organización Nacional de Ciegos Españoles (once = elf)`,
  'text:es:chile':`subió = erhöhte (subió treinta pesos = um dreißig Pesos)
partidos = Parteien
sigue = bleibt (sigue con = bleibt bei)`,
  'text:es:uruguay':`fija = legt fest (el precio lo fija el Estado = den Preis legt der Staat fest)`,
  'text:es:bolivia':`partido = Partei
sigue = immer noch (sigue dominando = dominiert immer noch)`,
  'text:es:barcelona':`cuenta = zählt (cada piso cuenta = jede Wohnung zählt)`,
  'text:es:eccehomo':`mapa = (poner en el mapa = bekannt machen)`,
  'text:es:uvas':`siguen = verfolgen (las siguen en directo = verfolgen sie live)`,
  'text:es:silbo':`pasó = ging über (pasó a reproducir = gab dann … wieder)`,
  'text:es:lince':`daban = gaben (daban la especie por perdida = gaben die Art verloren)
pasó = stufte (lo pasó de … a … = stufte ihn von … auf … herab)
sigue = immer noch (sigue dependiendo = ist immer noch abhängig)`,
  'text:es:cholitas':`alto = El Alto: Stadt oberhalb von La Paz
hace = vor (hace décadas = vor Jahrzehnten)
llaves = Griffe (beim Ringen)`,
  'text:es:campoamor':`partido = Partei (Partido Radical)`,
  'text:es:ratonperez':`lleva = nimmt mit, führt`,
  'text:es:mate':`toma = trinkt (se toma = man trinkt)`,
  'text:es:los33-1':`dura = hart (la roca es dura = der Fels ist hart)`,
  'text:es:los33-2':`pasó = kam hinaus (pasó de los 700 metros = kam über 700 Meter hinaus)
pintura = Farbe
llevan = sind seit (llevan diecisiete días = sind seit siebzehn Tagen)`,
  'text:es:los33-3':`cumple = wird (cumple doscientos años = wird zweihundert Jahre alt)
baja = kommt hinunter (todo baja por agujeros = alles kommt durch Löcher hinunter)
lista = fertig (está lista)`,
  'text:es:los33-5':`baja = fährt hinunter`,
  'text:es:transistores-1':`pasan = fliegen (pasan por encima = fliegen über … hinweg)`,
  'text:es:transistores-2':`sigue = weiter (sigue de pie = bleibt stehen; sigue en el aire = ist weiter auf Sendung; sigue grabando = filmt weiter)
vuelve = wieder (vuelve a sentarse = setzt sich wieder)
sigues = weiter (sigues contando = erzählst weiter)`,
  'text:es:transistores-3':`armada = Armada: Nachname (Alfonso Armada, General)
entre = hineingeht (no entre en el palacio = nicht in den Palast kommt; entrar, Subjuntivo)`,
  'text:es:transistores-4':`armada = Armada: Nachname (Alfonso Armada, General)
salida = Ausweg
llevan = sind seit (llevan más de siete horas allí = sind seit über sieben Stunden dort)`,
  'text:es:transistores-5':`armada = Armada: Nachname (Alfonso Armada, General)
solo = allein
bajo = niedrig (de rango más bajo = mit niedrigerem Rang)
golpe = Putsch`,
  'text:es:cuenca-1':`cuenca = Cuenca: Stadt und Provinz in Kastilien-La Mancha
león = León: Vorname (león = Löwe)
van = nach und nach (se van acumulando = sammeln sich nach und nach an)
sigue = weiter (sigue hablando = redet weiter)`,
  'text:es:cuenca-2':`cuenca = Cuenca: Stadt und Provinz in Kastilien-La Mancha
león = León: Vorname (león = Löwe)
cepa = el Cepa: Spitzname von José María Grimaldos (cepa = Rebstock)
vuelve = wieder (vuelve a insistir = besteht wieder darauf)`,
  'text:es:cuenca-3':`cuenca = Cuenca: Stadt und Provinz in Kastilien-La Mancha
león = León: Vorname (león = Löwe)
cuesta = fällt schwer (les cuesta encontrar = es fällt ihnen schwer, … zu finden)`,
  'text:es:cuenca-4':`león = León: Vorname (león = Löwe)
cepa = el Cepa: Spitzname von José María Grimaldos (cepa = Rebstock)
mira = Mira: Dorf in der Provinz Cuenca
cuenta = erzählt
salen = werden (salen absueltos = werden freigesprochen)`,
  'text:es:cuenca-5':`cuenca = Cuenca: Stadt und Provinz in Kastilien-La Mancha
miró = Pilar Miró (1940–1997), Filmregisseurin
cuenta = wird erzählt (se cuenta)`,
  'text:es:guerracasa-1':`partida = geteilt (quedó partida en dos = war in zwei Teile geteilt)
golpe = Putsch (golpe militar = Militärputsch)`,
  'text:es:guerracasa-2':`quinta = Jahrgang (Wehrpflichtige; la quinta del biberón = „Jahrgang der Babyflasche“)
cuenta = erzählt
llamaron = beriefen ein (lo llamaron al ejército = beriefen ihn zur Armee ein)`,
  'text:es:guerracasa-3':`camino = ich gehe (caminar)
volvieron = wieder (volvieron a cruzar = überquerten wieder)
cuenta = erzählt`,
  'text:es:guerracasa-4':`fondo = Bestand (eines Archivs)
responde = bürgt (responde por él = bürgt für ihn)
llamaron = beriefen ein`,
  'text:sv:vasa':`kalla = kalt (Östersjöns kalla vatten = das kalte Wasser der Ostsee)
väl = gut (väl bevarat = gut erhalten)`,
  'text:sv:astrid':`hittade = erfand (hitta på = erfinden)
på = (hittade på = erfand)`,
  'text:sv:surstromming':`under = während
in = ein (bjuda in = einladen)`,
  'text:sv:ishotellet':`runt = ungefähr, etwa
sedan = seit (sedan några år = seit einigen Jahren)
ser = sieht (ser annorlunda ut = sieht anders aus)
ut = aus (se ut = aussehen)`,
  'text:sv:foraldraledig':`ut = (ta ut dagar = Tage nehmen)`,
  'text:sv:offentlighet':`lagar = Gesetze (Plural von en lag)`,
  'text:sv:grannenslon':`går = lässt sich (går att få fram = lässt sich ermitteln)
fram = (få fram = ermitteln)`,
  'text:sv:kiruna':`ju = je (ju längre … desto mer = je weiter … desto mehr)
står = kommt auf (står för = trägt, übernimmt)
under = während (under två dagar = zwei Tage lang)`,
  'text:sv:samer':`under = während (under 1900-talet = im 20. Jahrhundert)`,
  'text:sv:friskolor':`uppgifterna = die Aufgaben`,
  'text:sv:nato':`sedan = seit
fram = (växa fram = entstehen)
in = ein (lämna in = einreichen)
tog = dauerte (det tog två år = es dauerte zwei Jahre)`,
  'text:sv:dagenh':`stanna = anhalten
höll = hielt an (höll i sig = hielt an)
under = in, während (under de följande veckorna = in den folgenden Wochen)`,
  'text:sv:kalleanka':`stannar = steht still
sedan = seit
under = während`,
  'text:sv:studentflak':`ut = (gå ut gymnasiet = das Gymnasium abschließen)
under = während`,
  'text:sv:vargen':`få = wenige (få djur = wenige Tiere)
dagens = heutigen (dagens stam = der heutige Bestand)
får = Schafe (ett får = ein Schaf)
tal = Zahl`,
  'text:sv:vasaloppet':`hann = holten ein (hinna upp = einholen)
åt = in (åt motsatt håll = in die entgegengesetzte Richtung)`,
  'text:sv:alvamyrdal':`gav = gab heraus (ge ut = herausgeben)
ut = heraus (ge ut = herausgeben)
fråga = Frage, Thema`,
  'text:sv:meankieli':`fick = mussten (fick skämmas = mussten sich schämen)`,
  'text:sv:palme-1':`stannar = bleiben stehen (stannar framför = bleiben vor … stehen)`,
  'text:sv:palme-2':`uppgifter = Aufgaben (tar över statsministerns uppgifter = übernimmt die Aufgaben des Ministerpräsidenten)
tagit = (vart han har tagit vägen = wo er geblieben ist)`,
  'text:sv:palme-3':`Hans = Hans: Vorname (Hans Holmér)
sköts = erschossen wurde (skjuta, Präteritum Passiv)
släpps = wird freigelassen (släpps … fri)`,
  'text:sv:palme-4':`Hans = Hans: Vorname (Hans Holmér)
slår = schlägt zu (slå till = zuschlagen)
släpps = werden freigelassen`,
  'text:sv:palme-5':`ser = sieht … aus (ser det annorlunda ut = sieht es anders aus)
ut = aus (se ut = aussehen)
fram = heraus (det kommer fram att = es stellt sich heraus, dass)`,
  'text:sv:palme-6':`runt = (komma runt = umgehen, vorbeikommen an)
läggs = wird eingestellt (läggs ner)`,
  'text:sv:tvamammor-1':`sedan = seit (sedan förra sommaren = seit letztem Sommer)
var = seid (Imperativ von vara: var snälla = seid lieb)`,
  'text:sv:tvamammor-2':`fick = durfte (fick åka tåg = durfte mit dem Zug fahren)
åt = aß (äta, Präteritum)`,
  'text:sv:tvamammor-4':`under = (skriva under = unterschreiben)`,
  'text:sv:tvamammor-5':`släkt = verwandt
fick = musste (fick komma över = musste herüberkommen)
än = noch (inte … än = noch nicht)`,
  'text:sv:beredskap-1':`kalla = kalte (kalla tält = kalte Zelte)
fick = durfte (fick komma in i Sverige = durfte nach Schweden einreisen)`,
  'text:sv:beredskap-2':`sedan = seit (sedan förra sommaren = seit letztem Sommer)
gick = willigte ein (gick … med på = willigte ein)
spåret = das Gleis`,
  'text:sv:beredskap-6':`fick = durfte (fick aldrig se = durfte nie erleben)`,
  'text:sv:hvad-1':`lund = Lund: Nachname der Lehrerin
berg = Berg: Nachname (Fridtjuv Berg, Minister)
ser = sieht … aus (ser naket ut = sieht nackt aus)
ut = aus (se ut = aussehen)
in = ein (lämna in = einreichen)`,
  'text:sv:hvad-2':`bror = Bror: Vorname (bror = Bruder)`,
  'text:sv:hvad-3':`sedan = seit (sedan den 1 juli = seit dem 1. Juli)
räcker = hebt (räcka upp handen = sich melden)`,
  'text:sv:hvad-4':`sedan = seit (sedan 1874)`,
};
let HERE_MAP = null;
function hereMap(key){
  if (!HERE_MAP) {
    HERE_MAP = {};
    Object.entries(HERE_RAW).forEach(([k, raw]) => {
      const m = HERE_MAP[k] = {};
      // Großgeschrieben (Hans = Vorname) gilt nur für das großgeschriebene Wort, sonst jede Schreibung
      raw.split('\n').forEach(line => { const i = line.indexOf(' = '); if (i > 0) { const w = line.slice(0, i).trim(); m[w === w.toLowerCase() ? w : '^' + w] = line.slice(i + 3).trim(); } });
    });
  }
  return HERE_MAP[key] || null;
}
const hereAt = (key, w) => { const m = key && hereMap(key); if (!m) return null; const c = wordCore(String(w)); return m['^' + c] || m[c.toLowerCase()] || null; };
const textHereKey = (lang, t) => (t && t.id ? `text:${lang}:${t.id}` : null);
