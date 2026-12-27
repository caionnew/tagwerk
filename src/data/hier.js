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
  'text:es:hora':`queda = liegt (España queda en … = Spanien liegt in …)
sale = geht auf (el sol sale = die Sonne geht auf)
pone = geht unter (el sol se pone = die Sonne geht unter)
cuesta = fällt schwer (cuesta tanto = es ist so schwer)`,
  'text:es:once':`once = ONCE: Organización Nacional de Ciegos Españoles (once = elf)
críticas = Kritik (las críticas)`,
  'text:es:chile':`subió = erhöhte (subió treinta pesos = um dreißig Pesos)
partidos = Parteien
sigue = bleibt (sigue con = bleibt bei)
hace = vor (hace treinta años = vor dreißig Jahren)`,
  'text:es:uruguay':`fija = legt fest (el precio lo fija el Estado = den Preis legt der Staat fest)
pesan = haben Gewicht, wirken sich aus`,
  'text:es:bolivia':`partido = Partei
sigue = immer noch (sigue dominando = dominiert immer noch)
mandando = das Sagen haben (sigue mandando = hat weiter das Sagen)`,
  'text:es:barcelona':`cuenta = zählt (cada piso cuenta = jede Wohnung zählt)
volverán = werden wieder (volver a ser = wieder sein)`,
  'text:es:eccehomo':`mapa = (poner en el mapa = bekannt machen)
vino = kam
mandó = ließ (mandó reconstruir = ließ wiederherstellen)`,
  'text:es:uvas':`siguen = verfolgen (las siguen en directo = verfolgen sie live)`,
  'text:es:silbo':`pasó = ging über (pasó a reproducir = gab dann … wieder)
castellanos = die Kastilier`,
  'text:es:lince':`daban = gaben (daban la especie por perdida = gaben die Art verloren)
pasó = stufte (lo pasó de … a … = stufte ihn von … auf … herab)
sigue = immer noch (sigue dependiendo = ist immer noch abhängig)`,
  'text:es:cholitas':`alto = El Alto: Stadt oberhalb von La Paz
hace = vor (hace décadas = vor Jahrzehnten)
llaves = Griffe (beim Ringen)
valor = Wert (dar valor a algo = etwas wertschätzen)`,
  'text:es:campoamor':`partido = Partei (Partido Radical)`,
  'text:es:ratonperez':`lleva = nimmt mit, führt
curioso = merkwürdig
recuerda = erinnert an`,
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
golpe = Putsch
puesto = Stelle, Posten`,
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
  'text:sv:dlg-buss':`ses = sich treffen (vi skulle ju ses = wir wollten uns doch treffen)
fick = musste (jag fick gå = ich musste laufen)
om = in (om tio minuter = in zehn Minuten)
lugnt = det är lugnt = alles gut, keine Sorge
länge = så länge = solange, inzwischen
fast = aber, allerdings
får = då får det bli = dann nehme ich eben
fixar = det fixar jag = mache ich
längst = längst in = ganz hinten
sen = zu spät dran, verspätet
slut = aus, alle (fisken är slut = der Fisch ist aus)
fel = tog fel på tiden = hat sich in der Uhrzeit vertan; på fel tunnelbana = in die falsche U-Bahn
till = für (till sig själv = für sich selbst)`,
  'text:sv:dlg-stugan':`skjuta = skjuta upp = aufschieben
läggas = läggas om = neu gedeckt werden
hel = en hel del = ziemlich viel
precis = genau
händer = Hände (med egna händer = mit eigenen Händen)
mår = mår bra av = tut gut
lösa = lösa ut = auszahlen
löser = löser ut = auszahlt
ställer = stellt
stället = i stället = stattdessen
råd = ha råd med = sich leisten können
tanke = med tanke på = angesichts
gång = på en gång = auf einmal
låter = om vi låter någon = wenn wir jemanden … lassen; det låter = das klingt
talar = talar för = spricht für
hyr = hyr ut = vermieten
rätt = det har du rätt i = da hast du recht
läggs = läggs om = neu gedeckt wird`,
  'text:es:dlg-cena':`oye = hör mal, du
siempre = los de siempre = die übliche Runde
hecho = estoy hecho polvo = ich bin völlig erledigt
polvo = estoy hecho polvo = ich bin völlig erledigt
curro = Arbeit (umgangssprachlich)
venga = komm schon
que = denn, weil (que no te vemos = denn wir sehen dich nicht); sonst: dass
hace = hace un montón que = es ist ewig her, dass
montón = hace un montón = seit einer Ewigkeit
si = betont: Ya, si tienes razón = Ja, du hast ja recht
razón = tienes razón = du hast recht
quedado = habéis quedado = seid ihr verabredet
paso = me paso = ich komme vorbei
pasado = me he pasado = ich bin zu weit gegangen
serio = va en serio = es ist ernst gemeint
va = va en serio = es ist ernst gemeint
casa = a casa = nach Hause
cierto = por cierto = übrigens
trae = bring mit
otro = el otro día = neulich
debo = te debo una = ich schulde dir was
debes = me debes una = du schuldest mir was
verdad = es verdad = stimmt
luego = y luego = und dann; hasta luego = tschüss
nada = de nada = gern geschehen
duda = zögert
llevar = mitbringen
cree = no se lo cree = glaubt es ihm nicht
ofende = se ofende = ist beleidigt`,
  'text:es:dlg-alquiler':`vence = läuft ab
apuntado = notiert (lo tenía apuntado = ich hatte es mir notiert)
parte = por mi parte = von mir aus
subirle = subirle el alquiler = Ihnen die Miete erhöhen
subir = erhöhen
caldera = Gastherme, Heizkessel
lleva = lleva fallando = spinnt schon die ganze Zeit
fallando = lleva fallando = spinnt schon die ganze Zeit
razón = tiene razón = Sie haben recht
pido = le pido disculpas = ich bitte Sie um Entschuldigung
largas = dar largas = hinhalten
dado = me ha dado largas = hat mich hingehalten
cambiada = ausgetauscht
parece = me parece = ich finde, das ist
justo = fair, gerecht
siempre = siempre que = vorausgesetzt, dass; sonst: immer
retrase = se retrase = sich verspätet (zu spät zahlt)
retrasado = me he retrasado = ich war zu spät dran
cierto = es cierto = das stimmt
mando = schicke
importa = si no le importa = wenn es Ihnen nichts ausmacht
escrito = por escrito = schriftlich
falta = no hace falta = das ist nicht nötig
hace = no hace falta = das ist nicht nötig
retrasa = se retrasa = hat Verspätung
retraso = me retraso = ich verspäte mich
hecho = no ha hecho más que = hat immer nur
pago = zahle
mudo = me mudo = ich ziehe um
cara = teuer
acuerdo = Einigung
avisó = meldete`,
  'text:sv:miljonprogrammet':`programmet = das Bauprogramm`,
  'text:sv:almedalen':`belagt = belegt, nachgewiesen`,
  'text:sv:amerika-5':`jorden = das Land, der Boden`,
  'text:es:marmenor':`aprobara = verabschiedet wurde (aprobar una ley = ein Gesetz verabschieden)`,
  'text:es:guerralarga-2':`rendido = ergeben (rendirse = sich ergeben)`,
  'text:es:guerralarga-8':`Viejas = Casas Viejas: Dorf in Andalusien
Casas = Casas Viejas: Dorf in Andalusien
oficiales = Offiziere`,
  'text:es:guerralarga-7':`Primo = Primo de Rivera: Nachname`,
  'text:es:guerralarga-12':`Primo = Primo de Rivera: Nachname`,
  'text:es:guerralarga-26':`Primo = Primo de Rivera: Nachname`,
  'text:es:guerralarga-15':`oficiales = Offiziere`,
  'text:es:guerralarga-17':`Rojo = Vicente Rojo, General`,
  'text:es:guerralarga-20':`Rojo = Vicente Rojo, General`,
  'text:es:guerralarga-22':`Casado = Segismundo Casado, Oberst
oficiales = Offiziere`,
  'text:es:guerralarga-23':`Serrano = Ramón Serrano Suñer
vale = gilt`,
  'text:es:guerralarga-24':`tiendas = Zelte`,
  'text:es:sefarad-1':`baja = geht (bajar a tierra = an Land gehen)`,
  'text:sv:barplockarna':`svenska = schwedisch (de svenska skogarna = die schwedischen Wälder)
steg = standen auf (stiga upp = aufstehen)
händer = Hände (ont om händer = zu wenig Hände)
gott = reichlich (gott om bär = reichlich Beeren)
fick = bekamen
bär = Beeren
passade = nutzten die Zeit (passa på = die Gelegenheit nutzen)
grov = schwer (vor Gericht: grovt brott = schweres Verbrechen)
ont = knapp (ont om händer = zu wenig Hände)
meningen = der Satz (sista meningen = der letzte Satz)`,
  'text:sv:vasaforhoret':`hunnit = geschafft (innan kläderna hade hunnit torka = noch bevor die Kleider trocken waren)
full = betrunken
fram = heraus (det kom fram = es kam heraus)
väg = los (i väg = los, fort)
skulle = sollte (Vasa skulle i väg = die Vasa sollte auslaufen)
ingen = niemand
torka = trocknen
mått = Maße (ett mått = ein Maß)
flytt = geflohen (fly = fliehen)`,
  'text:sv:tvattstugan':`svenska = schwedisch
slog = setzte sich durch (slå igenom = sich durchsetzen)
delar = teilen (dela på maskinerna = sich die Maschinen teilen)
bygger = beruht (bygga på = beruhen auf)
kom = komm (kom i tid = komm pünktlich)
bryter = verstößt (bryta mot en regel = gegen eine Regel verstoßen)
får = bekommt (får höra = bekommt zu hören)
ställt = ausgestellt (ställa ut = ausstellen)
ingen = niemand
tavla = Tafel (zum Eintragen)
driver = macht sich lustig (driva med något = sich über etwas lustig machen)`,
  'text:sv:pomperipossa':`fick = bekam (fick höra = bekam zu hören)
bäst = am besten (det hon var bäst på = was sie am besten konnte)
räknar = rechnet nach (räkna efter = nachrechnen)
sträng = Sträng (Nachname des Ministers)
visade = stellte heraus (det visade sig = es stellte sich heraus)
få = dazu bringen (få någon att räkna = jemanden dazu bringen zu rechnen)
irriterad = verärgert
begrep = verstand etwas (begripa sig på något = sich mit etwas auskennen)
fälla = stürzen, zu Fall bringen`,
  'text:sv:burken':`över = übrig (en blev över = eine blieb übrig)
svenska = schwedisch
rätt = der richtige
tog = setzte auf (ta på sig = anziehen, aufsetzen)
rena = rein (rena dumheterna = der reine Unsinn)
löst = aufgelöst (lösa upp sig = sich auflösen)
håller = stimmt zu (hålla med någon = jemandem recht geben)
nog = wohl
inge = Inge (norwegischer Vorname)
jäst = vergoren
försvarets = der Armee
tryck = Druck (under tryck = unter Druck)`,
  'text:sv:algtestet':`svenska = schwedisch
åt = nach (åt vänster = nach links)
fram = heraus (det kom fram = es kam heraus)
byggdes = wurde umgebaut (bygga om = umbauen)
fick = bekamen
krav = Pflicht (det är krav på = … ist vorgeschrieben)
mest = vor allem
ingen = niemand`,
  'text:sv:hoahoa':`någon = jemand
ställa = mitmachen (ställa upp = mitmachen)
just = genau (just det = genau das)
sedan = seit (sedan 1995 = seit 1995)
fick = bekam
ingen = niemand`,
  'text:es:sevendepueblo':`portal = Portal (portal inmobiliario = Immobilienportal im Internet)
ni = und auch kein (no … ni = weder … noch)
hasta = sogar
presa = Staudamm
falta = nötig (dejar de hacer falta = nicht mehr gebraucht werden)
llevaba = war schon (llevaba treinta años vacío = stand seit dreißig Jahren leer)
consiguió = schaffte
pidió = verlangte (als Preis)
bajó = senkte (bajar el precio = den Preis senken)
gracia = lustig (hacer gracia = lustig wirken)
anuncio = Anzeige, Inserat
salto = Teil des Ortsnamens (ein salto ist auch ein Wasserkraftwerk)
levantó = baute, errichtete
marcharon = zogen weg (marcharse = weggehen)
visitas = Aufrufe (einer Internetseite)
volvía = wieder (volver a estar = wieder sein)`,
  'text:es:irulegi':`cosa = Besonderes (no parecía gran cosa = sah nach nichts Besonderem aus)
comienzos = Anfang (a comienzos del siglo = am Anfang des Jahrhunderts)
antes = vor (antes de Cristo = vor Christus)
habla = Sprache (dejar sin habla = sprachlos machen)
parece = ähnelt (parecerse a = ähneln)
parecido = Ähnlichkeit (el parecido)
ciertas = bestimmte (ciertas reglas = bestimmte Regeln)
sigue = befolgt (no las sigue = hält sie nicht ein)
hecho = geworden (se ha hecho popular = ist beliebt geworden)
popular = beliebt
colgaba = hing
colgada = hängend (colgada del cuello = um den Hals)
advirtieron = gaben zu bedenken`,
  'text:es:inocentes':`español = spanisch
inocentes = die Unschuldigen Kinder: Fest am 28. Dezember
inocente = der Arglose, der alles glaubt
mandó = ließ (mandó matar = ließ töten)
mandaban = hatten das Sagen
mandan = das Sagen haben
mandar = das Sagen haben (vuelve a mandar = hat wieder das Sagen)
pasó = wurde (pasó a ser = wurde zu)
llega = geht (llegar lejos = weit gehen)
cumple = befolgt (cumplir una ley = ein Gesetz befolgen)
causa = Zweck (una buena causa = ein guter Zweck)
firma = schließt (firmar la paz = Frieden schließen)
paz = Frieden
vuelve = wieder (vuelve a mandar = hat wieder das Sagen)
gastan = macht man (gastar bromas = Streiche spielen)
pintada = bemalt`,
  'text:es:casco':`llevan = seit (llevan doscientos años levantando = sie bauen seit zweihundert Jahren)
cuenta = zählt (cada kilo cuenta = jedes Kilo zählt)
pisos = Stockwerke
hacia = um (hacia 1980 = um 1980)
razón = recht (dar la razón a alguien = jemandem recht geben)
llevaba = seit (llevaba tiempo hablando = sprach schon länger davon)
acabaron = waren vorbei (se acabaron las dudas = die Zweifel waren vorbei)
pidió = bat um
esperaba = erwartete
fija = achtet (fijarse en = achten auf)
estado = gewesen (estar)
levantando = errichten, bauen
altas = hoch
probando = ausprobieren
bajas = niedrig`,
  'text:es:flechas':`bote = Dose, Eimer (un bote de pintura = ein Eimer Farbe)
pintura = Farbe
mismo = selbst (él mismo = er selbst)
real = echt, wirklich
llegó = kam dazu (no llegó a verlo = er hat es nicht mehr erlebt)
lleva = führt
perdían = verliefen sich (perderse = sich verlaufen)
contado = erzählt
volvería = würde wieder (volver a hacer algo = etwas wieder tun)`,
  'text:es:diego':`hijos = Kinder
española = Española: Insel im Süden der Galápagos
acabó = landete
pasó = verbrachte
dieron = stießen (dar con = stoßen auf)
puso = fing an (ponerse a trabajar = anfangen zu arbeiten)
llamaron = nannten
estado = gewesen (estar)
fuera = weg, fort
crías = Jungtiere
contaron = erzählten
llevaban = nahmen mit (llevarse = mitnehmen)`,
  'text:es:lizarraga':`profesor = Dozent, Professor
pasó = ging ein (pasar a la historia = in die Geschichte eingehen)
tierras = Land, Felder
encontrado = gestoßen (encontrarse con = stoßen auf)
varias = mehrere
diario = Tagebuch
primero = als Erster
mandó = ließ (mandó limpiar = ließ säubern)
acabaron = landeten
reclamó = forderte zurück
pasan = kommen vorbei
línea = Zeile
enseñó = zeigte
apuntó = notierte`,
  'text:es:desfile':`pasan = verbringt man
parecido = Ähnliches (nada parecido = nichts Ähnliches)
estreno = Premiere, Kinostart
varias = mehrere
partes = überall (en todas partes = überall)
hace = vor (hace un siglo = vor einem Jahrhundert)
llegó = brachte es (llegó a reunir = brachte es auf)
agente = Agent
preferida = Lieblings- (la comida preferida = das Lieblingsessen)
recorrió = zog durch
mexicanos = Mexikaner
reunir = versammeln`,
  'text:es:entierrotomate':`iba = lag (dentro iba = darin lag)
medio = Mitte (meterse en medio = sich dazwischendrängen)
puesto = Stand (un puesto de verduras = ein Gemüsestand)
policía = Polizei
santo = Heiliger
ni = und ohne
hasta = sogar
muerto = Toter
puso = stellte auf (poner reglas = Regeln aufstellen)
fama = Ruhm
extranjeros = Ausländer
entrada = Eintrittskarte
doble = das Doppelte
banda = Musikkapelle
tocaba = spielte (ein Instrument)
marchas = Märsche
meterse = sich hineindrängen
mandaba = das Sagen hatte
amenazas = Drohungen
marca = zeigt an`,
  'text:sv:offentlighet':`lagar = Gesetze (Plural von en lag)`,
  'text:sv:grannenslon':`går = lässt sich (går att få fram = lässt sich ermitteln)
fram = (få fram = ermitteln)`,
  'text:sv:kiruna':`ju = je (ju längre … desto mer = je weiter … desto mehr)
står = kommt auf (står för = trägt, übernimmt)
under = während (under två dagar = zwei Tage lang)`,
  'text:sv:samer':`under = während (under 1900-talet = im 20. Jahrhundert)`,
  'text:sv:friskolor':`uppgifterna = die Aufgaben
svenska = schwedisch
klart = deutlich (klart bättre = deutlich besser)`,
  'text:sv:nato':`sedan = seit
fram = (växa fram = entstehen)
in = ein (lämna in = einreichen)
tog = dauerte (det tog två år = es dauerte zwei Jahre)`,
  'text:sv:dagenh':`stanna = anhalten
höll = hielt an (höll i sig = hielt an)
under = in, während (under de följande veckorna = in den folgenden Wochen)`,
  'text:sv:kalleanka':`stannar = steht still
sedan = seit
under = während
gav = gab nach (ge sig = nachgeben)`,
  'text:sv:studentflak':`ut = (gå ut gymnasiet = das Gymnasium abschließen)
under = während
lagar = Gesetze`,
  'text:sv:vargen':`få = wenige (få djur = wenige Tiere)
dagens = heutigen (dagens stam = der heutige Bestand)
får = Schafe (ett får = ein Schaf)
tal = Zahl
saknades = fehlte`,
  'text:sv:vasaloppet':`hann = holten ein (hinna upp = einholen)
åt = in (åt motsatt håll = in die entgegengesetzte Richtung)`,
  'text:sv:alvamyrdal':`gav = gab heraus (ge ut = herausgeben)
ut = heraus (ge ut = herausgeben)
fråga = Frage, Thema`,
  'text:sv:meankieli':`fick = mussten (fick skämmas = mussten sich schämen)`,
  'text:sv:palme-1':`stannar = bleiben stehen (stannar framför = bleiben vor … stehen)`,
  'text:sv:palme-2':`uppgifter = Aufgaben (tar över statsministerns uppgifter = übernimmt die Aufgaben des Ministerpräsidenten)
tagit = (vart han har tagit vägen = wo er geblieben ist)
slut = zu Ende (är slut = ist vorbei)`,
  'text:sv:palme-3':`Hans = Hans: Vorname (Hans Holmér)
sköts = erschossen wurde (skjuta, Präteritum Passiv)
släpps = wird freigelassen (släpps … fri)`,
  'text:sv:palme-4':`Hans = Hans: Vorname (Hans Holmér)
slår = schlägt zu (slå till = zuschlagen)
släpps = werden freigelassen`,
  'text:sv:palme-5':`ser = sieht … aus (ser det annorlunda ut = sieht es anders aus)
ut = aus (se ut = aussehen)
fram = heraus (det kommer fram att = es stellt sich heraus, dass)
avgå = zurücktreten
saknas = fehlt`,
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
in = ein (lämna in = einreichen)
avgå = zurücktreten`,
  'text:sv:hvad-2':`bror = Bror: Vorname (bror = Bruder)`,
  'text:sv:hvad-3':`sedan = seit (sedan den 1 juli = seit dem 1. Juli)
räcker = hebt (räcka upp handen = sich melden)
skiljer = unterscheidet`,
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
