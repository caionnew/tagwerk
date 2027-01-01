/* Eingebautes Wörterbuch. Zeile: Form | Grundform (leer = gleich) | Deutsch */
const GLOSS_RAW = {
sv: `pastan|pasta|die Pasta, die Nudeln
betalningen|betalning|die Zahlung
rimligt|rimlig|vernünftig, angemessen (t-Form)
gud||Gott; men gud = ach du meine Güte
pasta||Pasta, Nudeln (en-Wort)
toppen||super, spitze
baren|bar|die Bar
värdera||schätzen, bewerten (den Wert)
betalning||Zahlung (en-Wort)
rimlig||vernünftig, angemessen
förutsättning||Voraussetzung, Bedingung (en-Wort)
rådet|råd|der Rat, der Ratschlag
tokig||verrückt; bli tokig på = verrückt werden von
drunkna||ertrinken
hyresvärd||Vermieter (en-Wort)
text||Text (en-Wort)
innerstad||Innenstadt (en-Wort)
erbjuda||anbieten
drabba||treffen (Unglück, Schaden)
mörda||ermorden
detalj||Einzelheit, Detail (en-Wort)
tillåta||erlauben, zulassen
bekräfta||bestätigen
försvara||verteidigen
baksida||Rückseite (en-Wort)
tappa||verlieren, fallen lassen
uppleva||erleben
armé||Armee (en-Wort)
stämning||Stimmung (en-Wort)
militär||Militär; Soldat (en-Wort); militärisch
fungera||funktionieren
räddning||Rettung (en-Wort)
kamrat||Kamerad, Freund (en-Wort)
svälta||hungern
ledare||Anführer, Leiter (en-Wort)
plockarna|plockare|die Pflücker
faran|fara|die Gefahr
tanken|tanke|der Gedanke, die Idee
tankar|tanke|Gedanken (Plural)
författaren|författare|der Autor, die Autorin
grälet|gräl|der Streit
gräl||Streit (ett-Wort)
pinsamt|pinsam|peinlich
pinsam||peinlich
sikt||Sicht (en-Wort); på lång sikt = auf lange Sicht
texten|text|der Text
dataskydd||Datenschutz (ett-Wort)
känslorna|känsla|die Gefühle
reaktionerna|reaktion|die Reaktionen
reaktion||Reaktion (en-Wort)
folkomröstningen|folkomröstning|die Volksabstimmung
orättvist|orättvis|ungerecht
orättvis||ungerecht
betongförorter|betongförort|Betonvorstädte (Plural)
betongförort||Betonvorstadt (en-Wort)
vänstertrafiken|vänstertrafik|der Linksverkehr
vänstertrafik||Linksverkehr (en-Wort)
olyckorna|olycka|die Unfälle
upprepas|upprepa|sich wiederholen, wiederholt werden (Präsens)
upprepa||wiederholen
bokens|bok|des Buches (Genitiv)
oklart|oklar|unklar
oklar||unklar
fantombilden|fantombild|das Phantombild
värd||wert; Wirt, Gastgeber (en-Wort)
holmérs|holmér|von Holmér (Genitiv)
palmes|palme|von Palme (Genitiv)
erkännandena|erkännande|die Geständnisse
ailis|aili|von Aili (Genitiv)
efterskriften|efterskrift|das Postskriptum, der Nachsatz im Brief
efterskrift||Postskriptum, Nachwort (en-Wort)
stycket|stycke|der Absatz (Text); das Stück
stycken|stycke|Stück (nach Zahlen); Absätze, Stücke (Plural)
stycke||Stück; Absatz im Text (ett-Wort)
dilemma||Dilemma, Zwickmühle (ett-Wort)
pappan|pappa|der Vater
karins|karin|von Karin (Genitiv)
impopulär||unbeliebt
censuren|censur|die Zensur
överfarten|överfart|die Überfahrt
överfart||Überfahrt (en-Wort)
hjältemodigt|hjältemodig|heldenhaft
hjältemodig||heldenhaft
annas|anna|von Anna (Genitiv)
anfallet|anfall|der Angriff
anfall||Angriff; Anfall (ett-Wort)
protesten|protest|der Protest
duet|du|das Du (als Anrede)
minoritetsspråken|minoritetsspråk|die Minderheitensprachen
språken|språk|die Sprachen
prästens|präst|des Pfarrers (Genitiv)
rättegångarna|rättegång|die Gerichtsverhandlungen, die Prozesse
arrenderat|arrendera|gepachtet; arrendera ut = verpachten (Supinum)
arrendera||pachten; arrendera ut = verpachten
skogsägarna|skogsägare|die Waldbesitzer
skogsägare||Waldbesitzer (en-Wort)
grovt|grov|grob; bei Straftaten: schwer
utnyttjande||Ausnutzung, Ausbeutung (ett-Wort)
kunderna|kund|die Kunden
bären|bär|die Beeren
gamle|gammal|der alte (Mann)
provtur||Probefahrt (en-Wort)
vittnen|vittne|Zeugen (Plural)
drunknat|drunkna|ertrunken (Supinum)
fritid||Freizeit (en-Wort)
dykare||Taucher (en-Wort)
marinen|marin|die Marine
marin||Marine (en-Wort); marin, Meeres-
billigare|billig|billiger
egenföretagare||Selbstständiger, Selbstständige (en-Wort)
tjänsteman||Beamter, Angestellter (en-Wort)
tjänstemän|tjänsteman|Beamte, Angestellte (Plural)
missförstått|missförstå|missverstanden (Supinum)
missförstå||missverstehen
svällde|svälla|anschwellen, sich aufblähen (Präteritum)
svällt|svälla|gequollen, angeschwollen (Supinum)
svälla||anschwellen, aufquellen
fukten|fukt|die Feuchtigkeit
fukt||Feuchtigkeit (en-Wort)
undersöka||untersuchen
labb||Labor (ett-Wort)
skick||Zustand (ett-Wort); i gott skick = in gutem Zustand
uttorkad||ausgetrocknet
testet|test|der Test
test||Test, Tests (ett-Wort)
förlöjliga||lächerlich machen
testföraren|testförare|der Testfahrer
testförare||Testfahrer (en-Wort)
obligatoriska|obligatorisk|vorgeschrieben, Pflicht
obligatorisk||vorgeschrieben, obligatorisch
bredare|bred|breiter
narr||Narr (en-Wort); göra narr av = sich lustig machen über
kärleksfull||liebevoll
föräldern|förälder|der Elternteil
hemlighålla||geheim halten
offentligt|offentlig|öffentlich
chefer|chef|Chefs (Plural)
myndigheterna|myndighet|die Behörden
deklarationer|deklaration|Steuererklärungen (Plural)
uttryckligen||ausdrücklich
sajten|sajt|die Website
sajt||Website (en-Wort)
typer|typ|Arten, Typen (Plural)
inkomster|inkomst|Einkommen, Einkünfte (Plural)
inkomsterna|inkomst|die Einnahmen, die Einkünfte
gruvbolaget|gruvbolag|die Bergbaufirma
gruvbolag||Bergbaufirma (ett-Wort)
kyrkans|kyrka|der Kirche (Genitiv)
betesmarker|betesmark|Weiden, Weideflächen (Plural)
utbyte||Austausch (ett-Wort); i utbyte = dafür, im Tausch
tillstånd||Erlaubnis; Zustand (ett-Wort)
gladde|glädja|erfreuen (Präteritum)
glädja||erfreuen, Freude machen
nöjda|nöjd|zufrieden (Plural)
upphävde|upphäva|aufheben, für ungültig erklären (Präteritum)
upphäva||aufheben, für ungültig erklären
skattebetalda|skattebetald|aus Steuern bezahlt
skattebetald||aus Steuern bezahlt
kommunens|kommun|der Gemeinde (Genitiv)
kunskaper|kunskap|Kenntnisse, Wissen (Plural)
lägre|låg|niedriger
kostnader|kostnad|Kosten (Plural)
förebild||Vorbild (en-Wort)
pressade|pressa|drängen, unter Druck setzen (Präteritum)
pressa||drängen, unter Druck setzen; pressen
bryggerier|bryggeri|Brauereien (Plural)
bryggeri||Brauerei (ett-Wort)
alkoholfrågan|alkoholfråga|die Alkoholfrage
alkoholfråga||Alkoholfrage (en-Wort)
knapp||knapp; Knopf (en-Wort)
ransonen|ranson|die Ration
motorvägar|motorväg|Autobahnen (Plural)
motorväg||Autobahn (en-Wort)
industrin|industri|die Industrie
industri||Industrie (en-Wort)
fabriker|fabrik|Fabriken (Plural)
fabrik||Fabrik (en-Wort)
småhus||Einfamilienhaus, Reihenhaus (ett-Wort)
omoderna|omodern|veraltet
omodern||veraltet, unmodern
bindande||bindend
vänsterratt||Lenkrad auf der linken Seite (en-Wort)
skyltarna|skylt|die Schilder
kanal||Kanal, Fernsehsender (en-Wort)
disney||Disney
sändningstiden|sändningstid|die Sendezeit
sändningstid||Sendezeit (en-Wort)
charmen|charm|der Reiz, der Charme
charm||Reiz, Charme (en-Wort)
kortades|korta|gekürzt werden (Präteritum)
tv-bilder|tv-bild|Fernsehbilder (Plural)
tv-bild||Fernsehbild (en-Wort)
erbjuder|erbjuda|anbieten (Präsens)
ministrar|minister|Minister (Plural)
inträde||Eintritt, Eintrittsgeld (ett-Wort)
talen|tal|die Reden; die Zahlen
turister|turist|Touristen (Plural)
turist||Tourist, Touristin (en-Wort)
friska|frisk|gesund (Plural)
fårägare||Schafhalter (en-Wort)
löparna|löpare|die Läufer
löpare||Läufer (en-Wort)
danskarna|dansk|die Dänen
befallt|befalla|befohlen (Supinum)
befalla||befehlen
nordins||von Nordin (Genitiv)
styra||lenken, steuern, bestimmen
uppfostran||Erziehung (en-Wort)
accepterade|accepterad|akzeptiert (Plural); akzeptierte
accepterad||akzeptiert, anerkannt
hälsopolitik||Gesundheitspolitik (en-Wort)
supermakterna|supermakt|die Supermächte
supermakt||Supermacht (en-Wort)
kärnvapenmakterna|kärnvapenmakt|die Atommächte
kärnvapenmakt||Atommacht (en-Wort)
västeuropa||Westeuropa
undervisar|undervisa|unterrichten (Präsens)
undervisa||unterrichten
blandar|blanda|mischen (Präsens)
blanda||mischen
varierar|variera|schwanken, verschieden sein (Präsens)
variera||schwanken, abwechseln
säkerhetspolisen||die schwedische Sicherheitspolizei (Säpo)
skyddet|skydd|der Schutz
rädsla||Angst (en-Wort)
taxin|taxi|das Taxi
chaufför||Fahrer, Chauffeur (en-Wort)
polisbilen|polisbil|das Polizeiauto
bakifrån||von hinten
alibi||Alibi (ett-Wort)
mordnatten|mordnatt|die Mordnacht
mordnatt||Mordnacht (en-Wort)
mördats|mörda|ermordet worden (Supinum)
europas||Europas (Genitiv)
hämnd||Rache (en-Wort)
frigivning||Freilassung (en-Wort)
fängslade|fängsla|inhaftiert; nahm fest
fängsla||festnehmen, inhaftieren; fesseln
läcker|läcka|durchsickern lassen, weitergeben (Präsens); lecker
läcka||durchsickern lassen; Leck (en-Wort)
säkrare|säker|sicherer
tillät|tillåta|erlauben, zulassen (Präteritum)
razzian|razzia|die Razzia
bekräftade|bekräfta|bestätigen (Präteritum)
misstanken|misstanke|der Verdacht
misstanke||Verdacht (en-Wort)
försvarat|försvara|verteidigt (Supinum)
konfrontationen|konfrontation|die Gegenüberstellung
konfrontation||Gegenüberstellung, Konfrontation (en-Wort)
minor|mina|Minen (Plural)
gråten|gråt|das Weinen
gråt||Weinen (en-Wort)
lottorna|lotta|die Lottas (freiwillige Helferinnen im Militär)
överdriven||übertrieben
tappar|tappa|verlieren, fallen lassen (Präsens)
avundsjuka|avundsjuk|neidisch (Plural)
avundsjuk||neidisch
fosterbarn||Pflegekind, Pflegekinder (ett-Wort)
feg||feige
armén|armé|die Armee
redo||bereit
flyktingarna|flykting|die Flüchtlinge
eftergifter|eftergift|Zugeständnisse (Plural)
eftergift||Zugeständnis (en-Wort)
vänligt|vänlig|freundlich
angriper|angripa|angreifen (Präsens)
angripa||angreifen
militära|militär|militärisch (Plural)
hemligheter|hemlighet|Geheimnisse (Plural)
beslag||Beschlagnahme; Beschlag (ett-Wort)
censor||Zensor (en-Wort)
tryckning||Druck einer Zeitung oder eines Buchs (en-Wort)
soldaternas|soldat|der Soldaten (Genitiv)
mod||Mut (ett-Wort)
krigsfartyg||Kriegsschiff, Kriegsschiffe (ett-Wort)
båtar|båt|Boote, Schiffe (Plural)
ofarlig||ungefährlich
tråkig||langweilig
svenskt|svensk|schwedisch
räddningen|räddning|die Rettung
märken|märke|Zeichen, Kennzeichen (Plural)
gunnars|gunnar|von Gunnar (Genitiv)
plågas|plåga|sich quälen, gequält werden (Präsens)
plåga||quälen; Qual (en-Wort)
kamrater|kamrat|Kameraden (Plural)
stupat|stupa|im Krieg gefallen (Supinum)
stupa||im Krieg fallen
bibeln|bibel|die Bibel
bibel||Bibel (en-Wort)
persisk||persisch
talare||Sprecher, Redner (en-Wort)
kön||Geschlecht (ett-Wort); die Schlange (beim Anstehen)
artigt|artig|höflich
artig||höflich
tilltal||Anrede (ett-Wort)
modernt|modern|modern
segelfartyg||Segelschiff (ett-Wort)
hamburg||Hamburg
engelska||Englisch; englisch
irländare||Ire, Iren (en-Wort)
tjuvar|tjuv|Diebe (Plural)
tjuv||Dieb (en-Wort)
borgensman||Bürge (en-Wort)
nybyggarna|nybyggare|die Siedler
anfallit|anfalla|angegriffen (Supinum)
anfalla||angreifen
ledarna|ledare|die Anführer
rätta||korrigieren; ställas inför rätta = vor Gericht gestellt werden
järnvägsbolaget|järnvägsbolag|die Eisenbahngesellschaft
järnvägsbolag||Eisenbahngesellschaft (ett-Wort)
1950-tal||die Fünfzigerjahre (på 1950-talet = in den Fünfzigern)
gemensam||gemeinsam
orsak||Ursache, Grund (en-Wort)
tak||Dach, Zimmerdecke (ett-Wort)
hjul||Rad (ett-Wort)
vis||Art, Weise (ett-Wort)
kuliss||Kulisse (en-Wort)
blåbären|blåbär|die Blaubeeren
blåbär||Blaubeere, Blaubeeren (ett-Wort)
skogarna|skog|die Wälder
vare||sei; tack vare = dank
ruttnar|ruttna|verfaulen (Präsens)
ruttna||verfaulen, verrotten
frysen|frys|die Tiefkühltruhe, der Gefrierschrank
frys||Tiefkühltruhe, Gefrierschrank (en-Wort)
thailändare||Thailänder (en-Wort)
thailändska|thailändsk|thailändisch
thailändsk||thailändisch
skördar|skörd|Ernten (Plural); ernten (Präsens von skörda)
gryningen|gryning|die Morgendämmerung
gryning||Morgendämmerung (en-Wort)
plockare||Pflücker (en-Wort)
åsele||Åsele (Ort in Lappland)
västerbotten||Västerbotten (Provinz in Nordschweden)
arbetsdagar|arbetsdag|Arbeitstage (Plural)
bärföretagare||Unternehmer im Beerengeschäft (en-Wort)
människohandel||Menschenhandel (en-Wort)
grov||grob; bei Straftaten: schwer
människoexploatering||Ausbeutung von Menschen (en-Wort)
migrationsverket||die schwedische Einwanderungsbehörde
villkoren|villkor|die Bedingungen
ansökningar|ansökan|Anträge, Bewerbungen (Plural)
arbetstillstånd||Arbeitserlaubnis (ett-Wort)
ont||weh; ont om = knapp an
rekordhöga|rekordhög|rekordhoch
rekordhög||rekordhoch
priser|pris|Preise (Plural)
mellanskillnaden|mellanskillnad|die Differenz, der Unterschiedsbetrag
mellanskillnad||Differenz, Unterschiedsbetrag (en-Wort)
förhöret|förhör|das Verhör
stoltaste|stolt|der, die, das stolzeste
skyldige|skyldig|der Schuldige
söfring||Söfring (Name)
hansson||Hansson (Name)
kanonerna|kanon|die Kanonen
nyktra|nykter|nüchtern
nykter||nüchtern
rankt|rank|rank, leicht kippend (vom Schiff)
rank||rank, leicht kippend (vom Schiff); rank, schlank
avfärden|avfärd|die Abfahrt
avfärd||Abfahrt (en-Wort)
däcket|däck|das Deck
däcken|däck|die Reifen; die Decks
vändor|vända|Durchgänge, Runden (Plural)
gungade|gunga|schaukeln, schwanken (Präteritum)
gunga||schaukeln, schwanken; Schaukel (en-Wort)
amiralen|amiral|der Admiral
amiral||Admiral (en-Wort)
skeppsbyggmästaren|skeppsbyggmästare|der Schiffbaumeister
skeppsbyggmästare||Schiffbaumeister (en-Wort)
efterträdare||Nachfolger (en-Wort)
hårdast|hård|am härtesten, am stärksten
krona||Krone (en-Wort), auch die Währung
förhöra||verhören
småningom||allmählich; så småningom = mit der Zeit
amatörforskare||Hobbyforscher (en-Wort)
ek||Eiche, Eichenholz (en-Wort)
hyreshus||Mietshaus (ett-Wort)
tvättstugan|tvättstuga|die Waschküche
tvättstuga||Waschküche (en-Wort)
tungt|tung|schwer
folkhemmet|folkhem|das „Volksheim“, der schwedische Wohlfahrtsstaat
folkhem||„Volksheim“, Bild für den Wohlfahrtsstaat (ett-Wort)
tillgång||Zugang (en-Wort)
maskiner|maskin|Maschinen (Plural)
maskinerna|maskin|die Maschinen
maskin||Maschine (en-Wort)
gemensamma|gemensam|gemeinsam
flerfamiljshusen|flerfamiljshus|die Mehrfamilienhäuser
flerfamiljshus||Mehrfamilienhaus (ett-Wort)
luddet|ludd|die Fusseln
ludd||Fusseln (ett-Wort)
anonym||anonym
utropstecken||Ausrufezeichen (ett-Wort)
lapparna|lapp|die Zettel (Plural)
begrepp||Begriff (ett-Wort)
nordiska|nordisk|nordisch
nordisk||nordisch
smutstvätt||Schmutzwäsche (en-Wort)
social||sozial
sociala|social|sozial
kontroll||Kontrolle (en-Wort)
app||App (en-Wort)
pomperipossa||Pomperipossa (Figur von Astrid Lindgren)
marginalskatt||Grenzsteuersatz, Steuer auf jede zusätzlich verdiente Krone (en-Wort)
orsaken|orsak|die Ursache, der Grund
inkomstskatt||Einkommensteuer (en-Wort)
avgifter|avgift|Abgaben, Gebühren (Plural)
kvällstidningen|kvällstidning|die Abendzeitung, das Boulevardblatt
kvällstidning||Abendzeitung, Boulevardblatt (en-Wort)
expressen||Expressen (schwedische Boulevardzeitung)
monismanien||Monismanien (erfundenes Land)
barnböcker|barnbok|Kinderbücher (Plural)
barnbok||Kinderbuch (en-Wort)
finansministern|finansminister|der Finanzminister
finansminister||Finanzminister (en-Wort)
skatter|skatt|Steuern (Plural); Schätze
sagor|saga|Märchen (Plural)
sagan|saga|das Märchen
förklaringen|förklaring|die Erklärung
märkligaste|märklig|der, die, das merkwürdigste
haugen||Haugen (Name)
trysil||Trysil (Ort in Norwegen)
boll||Ball (en-Wort)
exploderar|explodera|explodieren (Präsens)
explodera||explodieren
försvarets|försvar|der Streitkräfte (Genitiv); der Verteidigung
ruben||Ruben (Name)
madsen||Madsen (Name)
surströmmingsakademien||die Surströmming-Akademie (Verein der Liebhaber)
hjälm||Helm (en-Wort)
pyste|pysa|zischen, entweichen (Präteritum)
pysa||zischen, entweichen (Luft, Gas)
explosion||Explosion (en-Wort)
flygbolag||Fluggesellschaft (ett-Wort)
flygbolagen|flygbolag|die Fluggesellschaften
dumheterna|dumhet|die Dummheiten; rena dumheterna = der reine Unsinn
dumhet||Dummheit (en-Wort)
välte|välta|umkippen (Präteritum)
välta||umkippen
teknikens|teknik|der Technik (Genitiv)
bana||Bahn, Strecke (en-Wort)
mercedes||Mercedes (Automarke)
a-klassen||die A-Klasse (Automodell)
robert||Robert (Name)
collin||Collin (Name)
krockar|krocka|zusammenstoßen, einen Unfall haben (Präsens)
krocka||zusammenstoßen
bilister|bilist|Autofahrer (Plural)
bilist||Autofahrer (en-Wort)
väga||wiegen
väja||ausweichen
hjulen|hjul|die Räder
älgtestet|älgtest|der Elchtest
älgtest||Elchtest (ett-Wort)
skylla||die Schuld geben; skylla på = die Schuld schieben auf
viset|vis|die Art; på det viset = so, auf diese Weise
trabant||Trabant (Auto aus der DDR)
östtyskland||Ostdeutschland, DDR
manöver||Manöver (en-Wort)
skämten|skämt|die Witze
försäljningen|försäljning|der Verkauf
försäljning||Verkauf (en-Wort)
antisladdsystem||Schleuderschutz, ESP (ett-Wort)
modeller|modell|Modelle (Plural)
modell||Modell (en-Wort)
katastrofen|katastrof|die Katastrophe
katastrof||Katastrophe (en-Wort)
provbana||Teststrecke (en-Wort)
tyngdlyftaren|tyngdlyftare|der Gewichtheber
tyngdlyftare||Gewichtheber (en-Wort)
bebisen|bebis|das Baby
bebis||Baby (en-Wort)
enorm||enorm, riesig
muskulösa|muskulös|muskulös
muskulös||muskulös
barnledig||in Elternzeit
papporna|pappa|die Väter
småbarn||Kleinkind, kleine Kinder (ett-Wort)
omanlig||unmännlich
dahlgren||Dahlgren (Name)
hoa-hoa||Hoa-Hoa (Spitzname)
kampanjen|kampanj|die Kampagne
kampanj||Kampagne (en-Wort)
krångligare|krånglig|umständlicher, komplizierter
pappaledighet||Elternzeit des Vaters (en-Wort)
intervjuade|intervjua|interviewen (Präteritum)
intervjua||interviewen
pappaledigt|pappaledig|in Vaterzeit; ta pappaledigt = Vaterzeit nehmen
pappaledig||in Vaterzeit
släppas|släppa|freigelassen werden, losgelassen werden (Passiv)
besök||Besuch (ett-Wort); besuch!
växt||Pflanze (en-Wort); gewachsen (Supinum von växa)
skär||Schäre, Felseninsel (ett-Wort); schneidet (skära)
hoppades|hoppas|hoffen (Präteritum)
falu||von Falun (Falu gruva, Falu rödfärg)
fästman||Verlobter (en-Wort)
kroppen|kropp|der Körper
kropp||Körper (en-Wort)
toronto||Toronto (Name)
vinterkväll||Winterabend (en-Wort)
nittiotalet|nittiotal|die Neunzigerjahre
ingenjör||Ingenieur (en-Wort)
pub||Kneipe (en-Wort)
sladd||Kabel, Schnur (en-Wort)
öl||Bier (ett-Wort), ein Glas oder eine Flasche: en öl
vikingar|viking|Wikinger (Plural)
svensken|svensk|der Schwede
tipsade|tipsa|einen Tipp geben, empfehlen (Präteritum)
tipsa||einen Tipp geben, empfehlen
harald||Harald (Name)
blåtand||Blauzahn (Beiname), englisch Bluetooth
enade|ena|einigen, vereinen (Präteritum)
amerikanen|amerikan|der Amerikaner
amerikan||Amerikaner (en-Wort)
tekniken|teknik|die Technik
teknik||Technik (en-Wort)
kräva||fordern, verlangen
krävde|kräva|fordern, verlangen (Präteritum)
kontanter||Bargeld (Plural)
banker|bank|Banken (Plural)
fattig||arm
rånades|råna|wurden überfallen (Passiv, Präteritum)
råna||ausrauben, überfallen
rånarna|rånare|die Räuber (Plural)
rånare||Räuber (en-Wort)
bankrånare||Bankräuber (en-Wort)
idén|idé|die Idee
bohlin||Bohlin (Name)
konstruerat|konstruera|konstruiert (Supinum)
konstruera||konstruieren, entwerfen
katapultstolar|katapultstol|Schleudersitze (Plural)
katapultstol||Schleudersitz (en-Wort)
stridsflygplan||Kampfflugzeug (ett-Wort)
volvo||Volvo (Name)
anställa||einstellen (jemanden für eine Arbeit)
anställde|anställa|einstellen (Präteritum)
piloten|pilot|der Pilot
pilot||Pilot (en-Wort)
bältet|bälte|der Gurt
bälte||Gurt, Gürtel (ett-Wort)
spänna||spannen; spänna fast = festschnallen
uppfinning||Erfindung (en-Wort)
patentet|patent|das Patent
patent||Patent (ett-Wort)
biltillverkare||Autohersteller (en-Wort)
löjtnantens|löjtnant|des Leutnants (Genitiv)
påhitt||Einfall, Idee (ett-Wort)
tronföljare||Thronfolger (en-Wort)
paris||Paris (Name)
erbjöd|erbjuda|anbieten (Präteritum)
tronen|tron|der Thron
fransk||französisch
marskalk||Marschall (en-Wort)
marskalken|marskalk|der Marschall
arresterad|arrestera|verhaftet (Partizip)
arrestera||verhaften
dum||dumm
napoleon||Napoleon (Name)
ättlingar|ättling|Nachkommen (Plural)
ättling||Nachkomme (en-Wort)
farliga|farlig|gefährlich
drycken|dryck|das Getränk
1700-talet||das 18. Jahrhundert
1740-talet||die 1740er-Jahre
importen|import|der Import
import||Import, Einfuhr (en-Wort)
smugglade|smuggla|schmuggeln (Präteritum)
smuggla||schmuggeln
bönor|böna|Bohnen (Plural)
böna||Bohne (en-Wort)
smyg||i smyg = heimlich
böta||Strafe zahlen
bevisa||beweisen
dödsdömd||zum Tode verurteilt
nordpolen|nordpol|der Nordpol
ballongen|ballong|der Ballon
tunga|tung|schwer (Plural); Zunge (en-Wort)
slädar|släde|Schlitten (Plural)
släde||Schlitten (en-Wort)
norsk||norwegisch
expedition||Expedition (en-Wort)
öde||verlassen, öde; Schicksal (ett-Wort)
dagböcker|dagbok|Tagebücher (Plural)
kamera||Kamera (en-Wort)
kameror|kamera|Kameras (Plural)
kamerorna|kamera|die Kameras (Plural)
framkalla||entwickeln (Film); hervorrufen
valvet|valv|der Tresorraum, das Gewölbe
valv||Gewölbe, Tresorraum (ett-Wort)
beväpnad||bewaffnet
gisslan||Geisel, Geiseln (en-Wort)
fängelset|fängelse|das Gefängnis
instängda|instängd|eingeschlossen (Plural)
instängd||eingeschlossen, eingesperrt
dramat|drama|das Drama
drama||Drama (ett-Wort)
sprutade|spruta|spritzen, sprühen (Präteritum)
spruta||spritzen, sprühen; Spritze (en-Wort)
tårgas||Tränengas (en-Wort)
stockholmssyndromet|stockholmssyndrom|das Stockholm-Syndrom
astronomen|astronom|der Astronom
astronom||Astronom (en-Wort)
celsius||Celsius (Name)
temperaturskala||Temperaturskala (en-Wort)
kokande||kochend
skalan|skala|die Skala
skala||Skala (en-Wort); schälen
von||von (in Namen)
linné||Linné (Name); Leinen, Unterhemd (ett-Wort)
oktobermorgon||Oktobermorgen (en-Wort)
ubåt||U-Boot (en-Wort)
ubåten|ubåt|das U-Boot
karlskrona||Karlskrona (Stadt)
sovjetisk||sowjetisch
militärt|militär|militärisch (t-Form)
kaptenen|kapten|der Kapitän
kapten||Kapitän (en-Wort)
kärnvapen||Atomwaffe, Atomwaffen (ett-Wort)
ombord||an Bord
andan||hålla andan = den Atem anhalten
bogserades|bogsera|wurde abgeschleppt (Passiv, Präteritum)
bogsera||abschleppen, schleppen
grevinnans|grevinna|der Gräfin (Genitiv)
grevinnan|grevinna|die Gräfin
grevinna||Gräfin (en-Wort)
experiment||Experiment (ett-Wort)
experimentera||experimentieren
rika|rik|reich (Plural)
människors|människa|der Menschen (Genitiv, Plural)
trädgårdar|trädgård|Gärten (Plural)
eva||Eva (Name)
ekeblad||Ekeblad (Name)
gods||Gutshof, Gut (ett-Wort)
brännvin||Branntwein, Schnaps (ett-Wort)
spriten|sprit|der Alkohol, der Schnaps
vetenskapsakademien|vetenskapsakademi|die Akademie der Wissenschaften
nöja||nöja sig med = sich begnügen mit
hederstitel||Ehrentitel (en-Wort)
ledamöter|ledamot|Mitglieder (Plural)
ledamot||Mitglied, Abgeordneter (en-Wort)
astronauten|astronaut|der Astronaut
astronaut||Astronaut (en-Wort)
astronauterna|astronaut|die Astronauten (Plural)
walter||Walter (Name)
schirra||Schirra (Name)
fotoaffär||Fotogeschäft (en-Wort)
houston||Houston (Name)
hasselblad||Hasselblad (Kameramarke)
kollegerna|kollega|die Kollegen (Plural)
fotona|foto|die Fotos (Plural)
rymden|rymd|der Weltraum
rymd||Weltraum (en-Wort)
nasa||Nasa (Name)
hemresan|hemresa|die Heimreise
hemresa||Heimreise (en-Wort)
kilo||Kilo (ett-Wort)
stenar|sten|Steine (Plural)
dussin||Dutzend (ett-Wort)
stressad||gestresst
halvtimme||halbe Stunde (en-Wort)
veckans|vecka|der Woche (Genitiv)
köksfönster||Küchenfenster (ett-Wort)
hemlös||herrenlos, obdachlos
matade|mata|füttern (Präteritum)
mata||füttern
damen|dam|die Dame
bottenvåningen|bottenvåning|das Erdgeschoss
bottenvåning||Erdgeschoss (en-Wort)
paraplyet|paraply|der Regenschirm
lina||Lina (Name)
utgången|utgång|der Ausgang
utgång||Ausgang (en-Wort)
kantareller|kantarell|Pfifferlinge (Plural)
kantarell||Pfifferling (en-Wort)
våras||i våras = letzten Frühling
johans|johan|Johans (Name, Genitiv)
anmälde|anmäla|anzeigen, melden (Präteritum)
anmäla||anzeigen, melden; anmäla sig = sich anmelden
repa||Kratzer (en-Wort)
ramen|ram|der Rahmen
ram||Rahmen (en-Wort)
säljaren|säljare|der Verkäufer
säljare||Verkäufer (en-Wort)
sten||Stein (en-Wort)
fastnade|fastna|stecken bleiben, hängen bleiben (Präteritum)
fastna||stecken bleiben, hängen bleiben
formen|form|die Form
fredags||i fredags = letzten Freitag
våning||Stockwerk, Etage (en-Wort)
kvällar|kväll|Abende (Plural)
mulet|mulen|bewölkt (t-Form)
mulen||bewölkt
pyjamas||Schlafanzug (en-Wort)
överraskningen|överraskning|die Überraschung
vardagsrummet|vardagsrum|das Wohnzimmer
tårta||Torte (en-Wort)
ljudet|ljud|das Geräusch
hantverkare||Handwerker (en-Wort)
bokhyllan|bokhylla|das Bücherregal
bokhylla||Bücherregal (en-Wort)
väckarklocka||Wecker (en-Wort)
batteriet|batteri|die Batterie
batteri||Batterie (ett-Wort)
amir||Amir (Name)
mopp||Wischmopp (en-Wort)
spillt|spilla|verschüttet (Supinum)
spilla||verschütten; spilla ut = verschütten
damm||Teich (en-Wort); Staub (ett-Wort)
skryter|skryta|prahlen, angeben (Präsens)
skryta||prahlen, angeben
sången|sång|das Lied
låst|låsa|abgeschlossen
låsa||abschließen
uppgiften|uppgift|die Aufgabe
skål||Schüssel, Schale (en-Wort); Prost
tjuter|tjuta|heulen (Präsens)
tjuta||heulen
älgarna|älg|die Elche
viskade|viska|flüstern (Präteritum)
viska||flüstern
hoppar|hoppa|springen (Präsens)
hoppa||springen, hüpfen
döv||taub, gehörlos
ris||Reis (ett-Wort)
panna||Pfanne (en-Wort); Stirn
blont|blond|blond (t-Form)
blond||blond
fågeln|fågel|der Vogel
lös||lose, frei
brorsan|brorsa|der Bruder (umgangssprachlich)
yngre|ung|jünger (Komparativ)
sämst|dålig|am schlechtesten (Superlativ)
värre||schlimmer (Komparativ)
närmast|nära|am nächsten (Superlativ)
envisare|envis|sturer (Komparativ)
pendlarna|pendlare|die Pendler
ständiga|ständig|ständig (bestimmte Form, Plural)
förseningar|försening|Verspätungen (Plural)
konstanta|konstant|konstant, ständig (bestimmte Form, Plural)
eviga|evig|ewig (bestimmte Form, Plural)
snickaren|snickare|der Tischler, der Schreiner
gamlare|gammal|falsche Form (richtig: äldre)
hellre|gärna|lieber (Komparativ)
föredrar|föredra|vorziehen (Präsens); föredra framför = vorziehen vor
gärnare|gärna|falsche Form (richtig: hellre)
kortast|kort|am kürzesten (Superlativ)
kortaste|kort|kürzeste (Superlativ)
yngst|ung|am jüngsten (Superlativ)
yngste|ung|jüngste (Superlativ, bei Männern)
ungast|ung|falsche Form (richtig: yngst)
sämre|dålig|schlechter (Komparativ)
mera||mehr (wie mer)
enklare|enkel|einfacher (Komparativ)
dubbelt||doppelt; dubbelt så = doppelt so
max||höchstens, maximal
maximalt||höchstens, maximal
ryms|rymmas|Platz haben, hineinpassen (Präsens)
rymmer|rymma|fassen, Platz bieten für (Präsens)
kocken|kock|der Koch, die Köchin
kock||Koch, Köchin (en-Wort)
duktigaste|duktig|beste, tüchtigste (Superlativ)
favoritglass||Lieblingseis (en-Wort)
sorts|sort|Art (en sorts = eine Art)
frun|fru|die Frau (Ehefrau)
bokhandlar|bokhandel|Buchhandlungen (Plural)
bokhandlarna|bokhandel|die Buchhandlungen
bokaffärer|bokaffär|Buchläden (Plural)
envis||stur, hartnäckig
tjurig||stur, bockig
tjurskallig||dickköpfig, stur
likadan||gleich, genauso beschaffen
avsevärt||beträchtlich, erheblich
väsentligt||wesentlich
skandinaviens||Skandinaviens
sökande||Bewerber, Bewerberin (en-Wort, Plural gleich)
yrkeserfarenhet||Berufserfahrung (en-Wort)
yrkeserfarenheten|yrkeserfarenhet|die Berufserfahrung
arbetslivserfarenhet||Berufserfahrung (en-Wort)
yrket|yrke|der Beruf
samtliga||sämtliche, alle
kandidater|kandidat|Kandidaten, Bewerber (Plural)
kandidaten|kandidat|der Kandidat, die Kandidatin
röster|röst|Stimmen (Plural)
rösterna|röst|die Stimmen
oväntat||unerwartet; oväntat nog = überraschenderweise
isolerade|isolerad|isoliert, gedämmt (Plural)
isolering||Isolierung, Dämmung (en-Wort)
nybyggen|nybygge|Neubauten (Plural)
nybyggda|nybyggd|neu gebaut (Plural)
vanligen||gewöhnlich, meistens
engagerade|engagerad|engagiert (Plural)
intresseradare|intresserad|falsche Form (richtig: mer intresserad)
romanens|roman|des Romans
uppföljare||Fortsetzung, Nachfolger (en-Wort)
uppföljaren|uppföljare|die Fortsetzung, der Nachfolger
fortsättningen|fortsättning|die Fortsetzung
spännandare|spännande|falsche Form (richtig: mer spännande)
nattskift||Nachtschicht (ett-Wort)
nattpass||Nachtschicht (ett-Wort)
kommissarien|kommissarie|der Kommissar, die Kommissarin
snarare||eher; snarare än = eher als
argt|arg|wütend (bei ett-Wörtern)
argast|arg|am wütendsten (Superlativ)
ilsken||wütend, zornig
förbannad||stinksauer (derb); verdammt
nätters|natt|Nächte (Genitiv Plural: tre nätters arbete = die Arbeit von drei Nächten)
haglet|hagel|der Hagel (ett-Wort)
hagel||Hagel (ett-Wort)
hagelstormen|hagelstorm|der Hagelsturm
hagelovädret|hageloväder|das Hagelunwetter
förargar|förarga|ärgern (Präsens)
affärerna|affär|die Läden, die Geschäfte
glaciären|glaciär|der Gletscher
sport||Sport, Sportart (en-Wort)
idrott||Sport, Sportart (en-Wort)
omtyckt||beliebt
fotbollen|fotboll|der Fußball
herre||Herr (en-Wort)
barnvagnen|barnvagn|der Kinderwagen
köerna|kö|die Warteschlangen
akuten||die Notaufnahme
akutmottagningen|akutmottagning|die Notaufnahme
nånsin||jemals (gesprochen für någonsin)
väntetiderna|väntetid|die Wartezeiten
kartan|karta|die Karte, der Stadtplan
stadskartan|stadskarta|der Stadtplan
centralstationen|centralstation|der Hauptbahnhof
fiket|fik|das Café (umgangssprachlich)
försenat|försenad|verspätet
följaktligen|följaktligen|folglich
missade|missa|verpassen (Präteritum)
ändå|ändå|trotzdem, dennoch
såvitt|såvitt|soweit; såvitt jag vet = soweit ich weiß
låna|låna|leihen, ausleihen
förutsatt|förutsatt|vorausgesetzt; förutsatt att = vorausgesetzt, dass
försiktigt|försiktig|vorsichtig
oavsett|oavsett|unabhängig von; oavsett om = egal ob
eller|eller|oder; eller så = oder aber
mindre|liten|weniger, kleiner
pluggar|plugga|lernen, studieren (umgangssprachlich)
samtidigt|samtidigt|gleichzeitig; samtidigt som = während
heltid|heltid|Vollzeit
ute|ute|draußen; tidigt ute = früh dran; vara ute efter = es abgesehen haben auf
å|å|ach; å ena sidan … å andra sidan = einerseits … andererseits
sidan|sida|die Seite
soligt|solig|sonnig
ses|ses|sich sehen; vi ses = bis bald
såvida|såvida|sofern; såvida inte = es sei denn
annat|annan|anderes
från|från|von, aus
fastän|fastän|obwohl
tände|tända|anzünden (Präteritum)
lägger|lägga|legen; lägga märke till = bemerken, lägga fram = vorlegen
märke|märke|das Zeichen, die Marke; lägga märke till = bemerken
bruden|brud|die Braut
höll|hålla|halten (Präteritum); hålla tal = eine Rede halten
tal|tal|die Rede; auch: die Zahl
bröllopet|bröllop|die Hochzeit
begick|begå|begehen (Präteritum)
brott|brott|das Verbrechen
brottet|brott|das Verbrechen
förslag|förslag|der Vorschlag
förslaget|förslag|der Vorschlag
väckte|väcka|wecken; erregen (Präteritum)
uppmärksamhet|uppmärksamhet|die Aufmerksamkeit
chefen|chef|der Chef, die Chefin
ställer|ställa|stellen; ställa krav = Anforderungen stellen
höga|hög|hoch
krav|krav|die Anforderung, die Forderung
dra|dra|ziehen; dra nytta av = Nutzen ziehen aus
nytta|nytta|der Nutzen
erfarenhet|erfarenhet|die Erfahrung
partiet|parti|die Partei
ställning|ställning|die Stellung; ta ställning = Stellung beziehen
regeringen|regering|die Regierung
plötsligt|plötslig|plötzlich
syn|syn|die Sicht; få syn på = erblicken
älg|älg|der Elch
pappa|pappa|Papa, Vater
pension|pension|die Rente; gå i pension = in Rente gehen
slut|slut|das Ende; till slut = schließlich; göra slut = Schluss machen
sätter|sätta|setzen; sätta igång = loslegen
igång|igång|in Gang; sätta igång = loslegen
ansökte|ansöka|beantragen, sich bewerben (Präteritum)
tvivlar|tvivla|zweifeln
hörde|höra|hören (Präteritum); höra av sig = sich melden
kommunen|kommun|die Gemeinde
priset|pris|der Preis
skyllde|skylla|die Schuld geben (Präteritum); skylla på = die Schuld schieben auf
avstånd|avstånd|der Abstand; ta avstånd från = sich distanzieren von
uttalandet|uttalande|die Äußerung
typiskt|typisk|typisch
skyldig|skyldig|schuldig; auch: etwas schulden
brinner|brinna|brennen; brinna för = sich leidenschaftlich einsetzen für
miljöfrågor|miljöfråga|Umweltfragen
brist|brist|der Mangel
lärare|lärare|der Lehrer, die Lehrerin; auch Plural
nys|nys|få nys om = Wind bekommen von
planen|plan|der Plan
hämnades|hämnas|sich rächen (Präteritum)
fiende|fiende|der Feind
rör|röra|berühren; det rör sig om = es handelt sich um
summor|summa|Summen
gratulerade|gratulera|gratulieren (Präteritum)
misstänkt|misstänkt|verdächtig, verdächtigt
mord|mord|der Mord
nog|nog|genug; auch: wohl
ursäkter|ursäkt|Ausreden, Entschuldigungen
sara|Sara|Sara (Name)
orka|orka|die Kraft oder Lust haben
be|be|bitten; be om ursäkt = sich entschuldigen
ursäkt|ursäkt|Entschuldigung; be om ursäkt = sich entschuldigen
swisha|swisha|per Swish (App) Geld schicken
systembolaget|Systembolaget|staatliches Alkoholgeschäft
allemansrätten|allemansrätt|das Jedermannsrecht
jantelagen|jantelag|das Gesetz von Jante (ungeschriebene Bescheidenheitsregel)
sápmi|Sápmi|Sápmi (Siedlungsgebiet der Samen)
finlandssvenska|finlandssvenska|Finnlandschwedisch
norrland|Norrland|Norrland (Nordschweden)
du-reformen|du-reform|die Du-Reform (Ende der 1960er)
senast|senast|zuletzt; tack för senast = danke für neulich
mötet|möte|das Treffen, das Meeting
laga|laga|zubereiten; laga mat = kochen; auch: reparieren
typ|typ|Typ; umgangssprachlich: so, ungefähr
förlåt|förlåta|Entschuldigung!, verzeih
lugnt|lugn|ruhig; det är lugnt = kein Problem
sjukt|sjuk|krank; umgangssprachlich: mega, total
fredagsmys|fredagsmys|gemütlicher Freitagabend zu Hause
tacos|taco|Tacos
swishar|swisha|per Swish (App) Geld schicken
pengarna|pengar|das Geld
vad|vad|was
heter|heta|heißen
plocka||pflücken, sammeln; plocka ut = herausnehmen
skogen|skog|der Wald
systemet|system|das System; umgangssprachlich: Systembolaget
stänger|stänga|schließen
lördagar|lördag|samstags (Plural: Samstage)
föräldraledig|föräldraledig|in Elternzeit
sambo|sambo|Lebensgefährte, Lebensgefährtin (unverheiratet zusammenlebend)
erik|Erik|Erik (Name)
tro|tro|glauben
kiruna|Kiruna|Kiruna (Stadt in Lappland)
hör|höra|hören
samiska|samiska|Samisch
finska|finska|Finnisch (die Sprache); finnische (Plural und bestimmte Form)
helsingfors|Helsingfors|Helsinki (schwedischer Name)
gatuskyltarna|gatuskylt|die Straßenschilder
språk|språk|Sprache, Sprachen
åland|Åland|Åland (Inselgruppe)
juni|juni|Juni
solen|sol|die Sonne
ner|ner|hinunter; går ner = geht hinunter; solen går ner = die Sonne geht unter
norska|norska|Norwegisch
lättare|lätt|leichter
förstå|förstå|verstehen
danska|danska|Dänisch (die Sprache); dänische (Plural und bestimmte Form)
anden|and|die Ente; anden (anderer Ton) = der Geist
sjön|sjö|der See
allt|all|alles; hinna med allt = alles schaffen
badar|bada|badet (baden, schwimmen gehen)
betalar|betala|zahlt (bezahlen)
cyklar|cykla|fährt Rad (Rad fahren)
dagbok||Tagebuch
faktiskt||tatsächlich, eigentlich
före||vor; före jul = vor Weihnachten
glasögonen|glasögon|die Brille
grannarna|granne|die Nachbarn
gymmet|gym|das Fitnessstudio
hemifrån||von zu Hause aus
hinner|hinna|schafft rechtzeitig; hinna med = schaffen
hösten|höst|der Herbst; på hösten = im Herbst
innebandy||Unihockey
juli||Juli
kontant||bar; betala kontant = bar zahlen
numera||inzwischen, heutzutage
emellertid||jedoch, allerdings
kvällen|kväll|der Abend; på kvällen = abends
kör|köra|fährt (ein Fahrzeug); köra bil = Auto fahren; nu kör vi! = los geht's!
lyssnar|lyssna|hört zu; lyssna på radio = Radio hören
måndagar|måndag|montags (Plural: Montage)
nycklarna|nyckel|die Schlüssel
nyheterna|nyhet|die Nachrichten
onsdagar|onsdag|mittwochs (Plural: Mittwoche)
plockar|plocka|pflückt, sammelt
promenerar|promenera|geht spazieren
radio||Radio
skidor|skida|Skier; åka skidor = Ski fahren
skillnaden|skillnad|der Unterschied
spelar|spela|spielt
stan|stad|die Stadt (umgangssprachlich); i stan = in der Stadt
svamp||Pilz, Pilze
svaret|svar|die Antwort
talat|tala|gesprochen; ärligt talat = ehrlich gesagt
tränar|träna|trainiert
vardagarna|vardag|die Werktage; på vardagarna = unter der Woche
ärligt|ärlig|ehrlich; ärligt talat = ehrlich gesagt
följa|följa|folgen; följa med = mitkommen
lust|lust|Lust; ha lust = Lust haben
tur|tur|Glück; som tur var = zum Glück
märkte|märka|merkte, bemerkte (märka)
ingen|ingen|kein, keine; niemand
bitti|bitti|früh; i morgon bitti = morgen früh
jobba|jobba|arbeiten
förrgår|förrgår|i förrgår = vorgestern
regnade|regna|regnete (regnen)
hela|hel|ganz; hela dagen = den ganzen Tag; hela kvällen = den ganzen Abend
dagen|dag|der Tag
umeå|Umeå|Umeå (Stadt in Nordschweden)
hand|hand|Hand; ta hand om = sich kümmern um
saknar|sakna|vermisst (vermissen); fehlt
fru|fru|Ehefrau; Frau (Anrede)
maria|Maria|Maria (Name)
trasig|trasig|kaputt
mars|mars|März
gånger|gång|Male; tre gånger = dreimal
resa|resa|reisen; die Reise; resa bort = verreisen; resa sig = aufstehen, sich erheben
säga|säga|sagen
bron|bro|die Brücke
paketet|paket|das Paket
levereras|leverera|wird geliefert (leverera = liefern)
öppnades|öppna|wurde geöffnet (öppna = öffnen)
räkningen|räkning|die Rechnung
betalas|betala|wird bezahlt (betala = bezahlen)
bryr|bry|kümmert; bry sig om = sich kümmern um
andra|annan|andere; zweite (andra världskriget = der Zweite Weltkrieg)
arg||wütend; arg på = wütend auf
orolig||besorgt; orolig för = besorgt um
längtar|längta|sehnt sich; längta efter = sich sehnen nach
handlar|handla|handelt; handla om = gehen um; auch: einkaufen
kärlek||Liebe
duktig||tüchtig, gut; duktig på = gut in
grattis||Glückwunsch
födelsedagen|födelsedag|der Geburtstag
deltar|delta|nimmt teil; delta i = teilnehmen an
ber|be|bittet; be om = bitten um
skäms|skämmas|schämt sich
säker||sicher; säker på = sicher sein
litar|lita|vertraut; lita på = vertrauen
klagar|klaga|beschwert sich; klaga på = sich beschweren über
påminner|påminna|erinnert; påminna om = erinnern an
beroende||abhängig; beroende av = abhängig von
nöjd||zufrieden; nöjd med = zufrieden mit
resultatet|resultat|das Ergebnis
van||gewohnt; van vid = gewöhnt an
förvånad||überrascht; förvånad över = überrascht über
beskedet|besked|die Nachricht, der Bescheid
känd||bekannt; känd för = bekannt für
vilket|vilken|welches
lag||Gesetz (en lag); Mannschaft (ett lag)
emot||gegen; se fram emot = sich freuen auf
semestern|semester|der Urlaub
presenten|present|das Geschenk
ansvarig||verantwortlich; ansvarig för = verantwortlich für
projektet|projekt|das Projekt
består|bestå|besteht; bestå av = bestehen aus
delar|del|Teile
ditt|din|dein (bei ett-Wörtern)
dina|din|deine (Plural)
vår||unser (bei en-Wörtern); als Nomen: der Frühling (det är vår = es ist Frühling)
vårt|vår|unser (bei ett-Wörtern)
våra|vår|unsere (Plural)
väntar|vänta|wartet; vänta på = warten auf
rädd||ängstlich; rädd för = Angst vor
intresserad||interessiert; intresserad av = interessiert an
historia||Geschichte
trött||müde; trött på = etwas satthaben
regnet|regn|der Regen
beror|bero|hängt ab; bero på = abhängen von
skrattade|skratta|lachte; skratta åt = lachen über
skämtet|skämt|der Witz
stolt||stolz; stolt över = stolz auf
drömmer|drömma|träumt; drömma om = träumen von
japan|Japan|Japan
kär||verliebt; kär i = verliebt in
gift||verheiratet; gift med = verheiratet mit
svensk||Schwede; schwedisch
letar|leta|sucht; leta efter = suchen nach
mina|min|meine (Plural); Mine (en-Wort)
hjälpen|hjälp|die Hilfe
matte||Mathe
vant|vänja|gewöhnt; vänja sig vid = sich gewöhnen an
vid||bei, an
kylan|kyla|die Kälte
därför||deshalb
stannade|stanna|blieb (stanna = bleiben, anhalten)
inne||drinnen
dessutom||außerdem
ligger|ligga|liegt
nära||nah
stationen|station|der Bahnhof
älskar|älska|liebt
fotboll||Fußball
däremot||dagegen
tråkigt|tråkig|langweilig
pratade|prata|sprach, redete
tyst||leise, still
vakna||aufwachen
medan||während
lagade|laga|kochte; laga mat = kochen
dukade|duka|deckte (den Tisch)
utan||ohne; nach Verneinung: sondern
rolig||lustig, witzig
fatta||fassen; fatta ett beslut = eine Entscheidung treffen
beslut||Entscheidung
ställa||stellen
misstag||Fehler
provet|prov|die Prüfung, der Test
hänsyn||Rücksicht; ta hänsyn till = Rücksicht nehmen auf
gav|ge|gab
löfte||Versprechen
roll||Rolle
glöm|glömma|vergiss
borsta||bürsten; borsta tänderna = Zähne putzen
tänderna|tand|die Zähne
examen||Abschluss, Examen
lära|lära|lehren; lära sig = lernen
hade|ha|hatte (ha); hade + Supinum = Plusquamperfekt
setts|ses|gesehen (ses = sich sehen, sich treffen)
kände|känna|kannte, fühlte; känna igen = wiedererkennen
direkt||sofort, direkt
påstår|påstå|behauptet (behaupten)
mejlet|mejl|die E-Mail
vetat|veta|gewusst (veta = wissen)
ensam||allein
konstigt|konstig|seltsam; det är inte konstigt = kein Wunder
folk||Leute
längre|lång|länger; inte … längre = nicht mehr
tiden|tid|die Zeit; hela tiden = ständig
försenade|försenad|verspätet (Plural)
tidigare||früher, vorher
annorlunda||anders
först||erst, zuerst; först när = erst als
dåliga|dålig|schlecht (bestimmte Form)
vädret|väder|das Wetter
festen|fest|das Fest, die Party
mest||am meisten; meistens (sitter mest tyst = sitzt meist still da)
långa|lång|lang (Plural und bestimmte Form)
sommarkvällarna|sommarkväll|die Sommerabende
flyttade|flytta|zog um (umziehen); flyttade in = zog ein
hit||hierher
upplevt|uppleva|erlebt (erleben)
så||so; also, deshalb; så kall = so kalt
vinter||Winter
förr||früher
skjuta|skjuta|schieben, schießen; skjuta upp = verschieben
riktigt|riktig|richtig; inte riktigt = nicht ganz; på riktigt = wirklich, echt
reda|reda|ta reda på = herausfinden
priserna|pris|die Preise
kraftigt|kraftig|stark, kräftig
företaget|företag|das Unternehmen, die Firma
flyttat|flytta|verlegt, umgezogen (Supinum)
huvudkontor||Hauptsitz, Zentrale
bära||tragen
eget|egen|eigen (bei ett-Wörtern)
bagage||Gepäck
lena|Lena|Lena (Name)
berättade|berätta|erzählte (erzählen)
kanada|Kanada|Kanada
föräldrarna|förälder|die Eltern
lämnat|lämna|überlassen, verlassen; lämna över = übergeben
känns|kännas|fühlt sich an
mitt|min|mein (bei ett-Wörtern); mitt i = mitten in (mitt i stan = mitten in der Stadt); mitt på = mitten auf, mitten am (mitt på dagen = mitten am Tag)
förhandlingarna|förhandling|die Verhandlungen
pågick|pågå|dauerte an (andauern)
natten|natt|die Nacht; sent på natten = spät in der Nacht
sabbatsår||Sabbatjahr
skyndar|skynda|eilt; skynda sig = sich beeilen
missa||verpassen
sista|sist|letzte; sista bussen = der letzte Bus
lär|lära|dürfte, soll wohl (Vermutung); auch: lehren; lär sig = lernt (lära sig = lernen); lär dig = lernst; lär mig = lerne
varmare|varm|wärmer
lagen|lag|das Gesetz
antogs|anta|wurde angenommen (anta = annehmen)
lång||lang
debatt||Debatte
sägs|säga|man sagt, es heißt
rivas|riva|abgerissen werden (riva = abreißen)
patienten|patient|der Patient
opereras|operera|operiert werden
omedelbart|omedelbar|sofort, unverzüglich
renoverades|renovera|wurde renoviert
in||hinein; flytta in = einziehen

affären|affär|das Geschäft, der Laden
aldrig||nie
alla|all|alle
alltid||immer
anna||Anna (Name)
arbetar|arbeta|arbeitet (arbeiten)
att||dass; zu (vor dem Infinitiv)
augusti||August
av||von, aus; stänga av = ausschalten
bara||nur
barn||Kind, Kinder
barnen|barn|die Kinder
behöver|behöva|braucht; inte behöva = nicht müssen
beställa||bestellen
bil||Auto
blev|bli|wurde (werden)
bli||werden; bli av med = loswerden
blir|bli|wird (werden)
bodde|bo|wohnte (wohnen)
bor|bo|wohnt (wohnen)
borde|böra|sollte
bort||weg; tappa bort = verlieren
bott|bo|gewohnt (Supinum)
bra||gut; bra på = gut in
brev||Brief
bror||Bruder; auch Vorname (Bror)
bröd||Brot
butiken|butik|der Laden
byggdes|bygga|wurde gebaut
bär|bära|trägt (tragen)
bättre|bra|besser
bör|böra|sollte
börjar|börja|beginnt (beginnen)
café||Café
chef||Chef, Chefin
cykel||Fahrrad
de||sie (Plural); die (vor Adjektiv im Plural)
den||der, die, das (en-Wort); es
det||es; das (ett-Wort)
dig|du|dich, dir
din||dein, deine (en-Wort)
dricker|dricka|trinkt (trinken)
du||du
där||da, dort
dörren|dörr|die Tür
dörrarna|dörr|die Türen (Plural)
efter||nach
eftersom||weil, da
en||ein, eine (en-Wort)
erbjudandet|erbjudande|das Angebot
ett||ein (ett-Wort)
farmor||Oma (Mutter des Vaters)
fast||obwohl; auch: fest; slå fast = feststellen; sitta fast = feststecken
filmen|film|der Film
finns|finnas|det finns = es gibt
flera||mehrere
flytta||umziehen
flyttar|flytta|zieht um (umziehen)
fram||vor, nach vorn; komma fram = ankommen; fram till = bis (zeitlich); se fram emot = sich freuen auf
fredag||Freitag
frågar|fråga|fragt (fragen)
får|få|darf; bekommt (dürfen, bekommen); als Nomen: Schaf, Schafe (ett får)
fått|få|bekommen (Supinum)
fönstret|fönster|das Fenster
för||für; för sent = zu spät; för … sedan = vor …
förra||letzte, vorige
förstår|förstå|versteht (verstehen)
föräldrar|förälder|Eltern
gammal||alt
ge||geben; ge upp = aufgeben; ge ut = herausgeben
gillar|gilla|mag (mögen)
glad||froh
glömt|glömma|vergessen (Supinum)
gå||gehen; går att = lässt sich, ist möglich; gå med i = beitreten; gå med på = einwilligen; gå ut på = darum gehen
går|gå|geht; fährt (Zug); i går = gestern; i går kväll = gestern Abend
göteborg||Göteborg (Stadt)
ha||haben
han||er
hans||sein, seine (von ihm); Hans = Vorname
har|ha|hat, habe (haben)
helg||Wochenende
helgen|helg|das Wochenende; i helgen = am Wochenende
helgerna|helg|die Wochenenden
hem||nach Hause
hemma||zu Hause
henne|hon|sie, ihr (Objekt)
hennes||ihr, ihre (von ihr)
historien|historia|die Geschichte
hittade|hitta|fand; hitta på = sich ausdenken
hittat|hitta|gefunden; hittat på = ausgedacht
hon||sie
honom|han|ihn, ihm
hoppas||hoffe, hofft (hoffen)
hos||bei
hunden|hund|der Hund
hur||wie
hus||Haus
huset|hus|das Haus
hälsar|hälsa|grüßt; hälsa på = besuchen
här||hier
håller|hålla|hält; hålla med = zustimmen
i||in; i två år = seit, für zwei Jahre
idag||heute
igår||gestern
ihåg||komma ihåg = sich erinnern
ikväll||heute Abend
inget||kein, nichts
innan||bevor; vorher (sommaren innan = im Sommer davor)
inte||nicht
jag||ich
jobbar|jobba|arbeitet (arbeiten)
jobbet|jobb|die Arbeit; på jobbet = bei der Arbeit
jonas||Jonas (Name)
just||gerade, eben
kaffe||Kaffee
kafé||Café
kallt|kall|kalt
kan|kunna|kann (können)
kanske||vielleicht
kjol||Rock (Kleidungsstück)
klockan|klocka|die Uhr; klockan sex = um sechs Uhr
kom|komma|kam (kommen)
komma||kommen; komma bort = verloren gehen
kommer|komma|kommt; kommer att = wird (Zukunft)
kompisar|kompis|Freunde, Kumpel
kursen|kurs|der Kurs
kvar||übrig, noch da
lagar|laga|kocht, repariert (lagar mat = kocht); als Nomen: Gesetze (Plural von en lag)
lampan|lampa|die Lampe
landet|land|das Land; på landet = auf dem Land
ledig||frei (nicht arbeiten müssen)
ledsen||traurig
leker|leka|spielt (Kinder)
lisa||Lisa (Name)
ljuset|ljus|das Licht
lund||Lund (Stadt); auch Nachname
läkare||Arzt, Ärztin
läkaren|läkare|der Arzt, die Ärztin
läkartid||Arzttermin
länge||lange
lånar|låna|leiht sich (leihen)
mamma||Mama, Mutter
man||man; Mann, Ehemann
mat||Essen
maten|mat|das Essen
med||mit; ta med = mitbringen; hålla med = zustimmen
meddelande||Nachricht
mer||mehr
mig|jag|mich, mir
min||mein, meine (en-Wort)
minuter|minut|Minuten
mobil||Handy
morgnarna|morgon|på morgnarna = morgens
morgon||Morgen; i morgon = morgen
morgonen|morgon|på morgonen = am Morgen
mormor||Oma (Mutter der Mutter)
mycket||viel; sehr
månad||Monat
måndag||Montag
måndags|måndag|i måndags = letzten Montag
mår|må|fühlt sich; mår bra = geht es gut (jag mår bra = mir geht es gut)
måste||muss, müssen
mörkt|mörk|dunkel
namn||Name
nej||nein; tacka nej = ablehnen
nio||neun
norge||Norwegen
normalt||normalerweise
nu||jetzt
nycklar|nyckel|Schlüssel (Plural)
när||wann; wenn, als
nästa||nächste
något||etwas; irgendein (ett-Wort)
och||und
också||auch
om||ob; wenn; om tio minuter = in zehn Minuten
orkar|orka|hat die Kraft, schafft es
peter||Peter (Name)
planerar|planera|plant (planen)
pojkvän||Freund (Partner)
pratar|prata|spricht, redet
precis||gerade; genau
promenad||Spaziergang
på||auf, an; på måndag = am Montag
redan||schon
regna||regnen
regnar|regna|regnet
resan|resa|die Reise, die Fahrt
restaurangen|restaurang|das Restaurant
ring|ringa|ruf an!
ringa||anrufen
ringer|ringa|ruft an
ringt|ringa|angerufen (Supinum)
roligt|rolig|lustig, macht Spaß
röd||rot
röka||rauchen
sedan||dann, danach; seit; för … sedan = vor …; år sedan = vor … Jahren; sedan dess = seitdem; sedan länge = seit langem
semester||Urlaub
sen||spät; umgangssprachlich für sedan; länge sen! = lange nicht gesehen!
senare|sen|später
sent|sen|spät; för sent = zu spät; sent uppe? = noch wach?
serveras|servera|wird serviert
sett|se|gesehen (Supinum); i stort sett = im Großen und Ganzen
sex||sechs
sig||sich
sin||sein, ihr (eigener, en-Wort)
sina||seine, ihre (eigenen, Plural)
sitt||sein, ihr (eigenes, ett-Wort)
sjuk||krank
ska||soll; wird (Plan)
skickade|skicka|schickte (schicken)
skriver|skriva|schreibt (schreiben)
skulle|ska|würde; skulle vilja = möchte gern
släck|släcka|mach aus! (Licht)
slå||schlagen; slå på = einschalten; slå upp = nachschlagen; slå fast = feststellen
snart||bald
snäll||nett, lieb, brav
som||der, die, das (Relativpronomen); wie; som om = als ob
sommar||Sommer; i sommar = diesen Sommer
sommaren|sommar|der Sommer; på sommaren = im Sommer
sova||schlafen
sover|sova|schläft
spanien||Spanien
stannar|stanna|bleibt; hält an
stavar|stava|buchstabiert, schreibt
stavas|stava|wird geschrieben
stockholm||Stockholm
stress||Stress (en-Wort)
stäng|stänga|schließ!; stäng av = schalte aus
stängas|stänga|geschlossen werden
svarar|svara|antwortet
svenska||Schwedisch (die Sprache); schwedische (Plural und bestimmte Form)
sverige||Schweden
syster||Schwester
säg|säga|sag!; säg till = sag Bescheid
säger|säga|sagt
säljer|sälja|verkauft
sätt||Art, Weise (ett-Wort); på något sätt = irgendwie; på samma sätt = auf dieselbe Weise; auch: setz! (sätta)
ta||nehmen; ta med = mitbringen; ta bort = entfernen, wegnehmen; ta upp = aufnehmen, ansprechen; ta över = übernehmen; ta emot = empfangen, entgegennehmen
tack||danke
tackade|tacka|dankte; tackade nej = lehnte ab
tackat|tacka|tackat nej = abgelehnt (Supinum)
talar|tala|spricht
talas|tala|wird gesprochen
tandläkaren|tandläkare|der Zahnarzt
tappat|tappa|verloren, fallen lassen (Supinum)
tar|ta|nimmt; dauert
terminen|termin|das Semester
tid||Zeit; Termin
till||zu, nach; säg till = sag Bescheid; till och med = sogar
timmar|timme|Stunden
tio||zehn
tre||drei
tror|tro|glaubt
trots||trots att = obwohl
träffade|träffa|traf (treffen)
träffades|träffas|trafen sich, lernten sich kennen
träffar|träffa|trifft
tv||Fernseher
tv:n|tv|der Fernseher
tvättar|tvätta|wäscht
två||zwei
tycker|tycka|findet, meint; tycker om = mag
tyvärr||leider
tänker|tänka|denkt; hat vor
tåget|tåg|der Zug
upp||auf, hoch; ge upp = aufgeben; ge inte upp! = gib nicht auf!
uppsala||Uppsala (Stadt)
ut||hinaus, heraus; flytta ut = ausziehen; se ut = aussehen; komma ut = herauskommen, erscheinen
vald|välja|gewählt
valdes|välja|wurde gewählt
vanligtvis||normalerweise
var|vara|war (sein); var? = wo?; var och en = jeder; var tredje = jeder dritte
varför||warum
varje||jeder, jede, jedes
vecka||Woche
veckor|vecka|Wochen
verkligen||wirklich
vet|veta|weiß (wissen)
vi||wir
vilja||wollen; skulle vilja = möchte gern
vill|vilja|will
vintern|vinter|der Winter; på vintern = im Winter
väldigt||sehr
vän||Freund, Freundin
vänner|vän|Freunde
är|vara|ist, bin, sind (sein)
ätit|äta|gegessen (Supinum)
åker|åka|fährt (fahren)
åkte|åka|fuhr
år||Jahr, Jahre
året|år|das Jahr; förra året = letztes Jahr; året runt = das ganze Jahr
åtta||acht
öppen||offen, geöffnet
öppet|öppen|offen; har öppet = hat geöffnet
öppna||öffnen
öppnar|öppna|öffnet
öppnas|öppna|wird geöffnet
överens||einig (vara överens = sich einig sein); komma överens = sich verstehen
pizza||Pizza
läxorna|läxa|die Hausaufgaben
bussen|buss|der Bus
ny||neu; på nytt = erneut
tidigt||früh
kilometer||Kilometer
island||Island
havet|hav|das Meer
matchen|match|das Spiel
pris||Preis
nyckeln|nyckel|der Schlüssel
lägenhet||Wohnung
karaoke||Karaoke
paket||Paket
dåligt|dålig|schlecht
skräckfilm||Horrorfilm
gång||Mal; en gång = einmal; en gång till = noch einmal; på en gång = auf einmal, gleichzeitig; någon gång = schon einmal
ännu||noch; schon (in Fragen)
än||als (Vergleich: större än = größer als); noch; schon (in Fragen)
kväll||Abend; i kväll = heute Abend; igår kväll = gestern Abend
lördags|lördag|i lördags = letzten Samstag
somras|sommar|i somras = letzten Sommer
morse|morgon|i morse = heute Morgen
veckan|vecka|die Woche; förra veckan = letzte Woche
jobbat|jobba|gearbeitet (Supinum); bra jobbat! = gut gemacht!
arbetat|arbeta|gearbeitet (Supinum)
läst|läsa|gelesen; läst svenska = Schwedisch gelernt
pluggat|plugga|gelernt (Supinum)
väntat|vänta|gewartet (Supinum)
känt|känna|bekannt (t-Form von känd); gekannt (Supinum)
malmö||Malmö (Stadt)
månader|månad|Monate
timme||Stunde
tjugo||zwanzig
berättar|berätta|erzählt
kött||Fleisch
ofta||oft
synd||det är synd = es ist schade
undrar|undra|fragt sich
äter|äta|isst (essen)
kvart||Viertel; kvart över/i = Viertel nach/vor
halv|halv|halb; halv åtta = halb acht (7:30)
över||über; nach (bei Uhrzeiten)
kostar|kosta|kostet
kronor|krona|Kronen
skog||Wald
uppe||auf, wach
hej||hallo
badade|bada|badete, schwamm
betala||bezahlen
bio||Kino; gå på bio = ins Kino gehen
fem||fünf
frisk||gesund (nicht frisch, das heißt meist färsk)
förbi||vorbei; titta förbi = vorbeikommen
första|först|erste
ger|ge|gibt; ge upp = aufgeben
gifta|gifta sig|gifta sig = heiraten; als Adjektiv: verheiratet (gifta kvinnor = verheiratete Frauen)
gärna||gern
gås||Gans
hämtas|hämta|abgeholt werden
igen||wieder
imorgon||morgen (Schreibweise von i morgon)
klara||schaffen; klara sig = zurechtkommen; auch Plural von klar = fertig
konserten|konsert|das Konzert
kostym||Herrenanzug
luktar|lukta|riecht
många|mycket|viele
nyckel||Schlüssel
nästan||fast, beinahe
oss|vi|uns
ost||Käse
renoveras|renovera|wird renoviert
räntan|ränta|die Zinsen
sjöar|sjö|Seen
skickades|skicka|wurde geschickt
slips||Krawatte
springer|springa|läuft, rennt
stanna||bleiben; anhalten
starkt|stark|stark (bei ett-Wörtern); starkt! = stark!, beeindruckend!
stigit|stiga|gestiegen (Supinum)
stänga||schließen; stänga av = ausschalten
stängs|stänga|wird geschlossen; stängs av = wird gesperrt
svår||schwierig
säkert|säker|sicher, bestimmt
tittar|titta|schaut; titta förbi = vorbeikommen
vägen|väg|die Straße, der Weg
våfflor|våffla|Waffeln
semlor|semla|Semlor (Hefebrötchen mit Mandelmasse und Sahne)
påsk||Ostern
valborg||Walpurgisnacht (30. April)
nationaldag||Nationalfeiertag
midsommar||Mittsommer
midsommaren|midsommar|Mittsommer
midsommarafton||Tag vor Mittsommer, an dem gefeiert wird (en-Wort)
fika||Kaffeepause (mit etwas Süßem); fika = Kaffee trinken gehen
tänder|tända|zündet an
ljus||Licht; Kerze; als Adjektiv: hell
lucia||Luciafest (13. Dezember)
god|god|gut; lecker; God jul = Frohe Weihnachten
jul||Weihnachten
gott|god|gut (ett-Form); Gott nytt år = Frohes neues Jahr
någon||irgendein (en-Wort); jemand; någon gång = schon einmal
bett|be|gebeten (Supinum); be om ursäkt = sich entschuldigen
förvånande|förvånande|erstaunlich, überraschend
ens|ens|einmal; inte ens = nicht einmal
frågade|fråga|fragte (Präteritum)
förstått|förstå|verstanden (Supinum)
kunde|kunna|konnte (Präteritum)
hyran|hyra|die Miete
sällan|sällan|selten
egentligen|egentligen|eigentlich
men|men|aber
följer|följa|folgt; följa med = mitkommen
äntligen|äntligen|endlich
pratat|prata|geredet (Supinum); prata ut = sich aussprechen
knappt|knappt|kaum
låtsas|låtsas|so tun, als ob
tydligt|tydlig|deutlich, klar
hinna|hinna|rechtzeitig schaffen; hinna med tåget = den Zug erreichen
efterhand|efterhand|i efterhand = im Nachhinein
hjälp|hjälp|Hilfe
klarat|klara|geschafft (Supinum)
älgar|älg|Elche (Plural)
förrän|förrän|bevor, erst als; inte … förrän = erst wenn
började|börja|begann (Präteritum)
helst|helst|am liebsten
ju|ju|ja, doch; ju … desto = je … desto
desto|desto|desto
osäkrare|osäker|unsicherer
gången|gång|das Mal; för första gången = zum ersten Mal
syskon|syskon|Geschwister
samlade|samlad|versammelt, beisammen (Plural)
viktigaste|viktig|das Wichtigste
växte|växa|wuchs (Präteritum); växa upp = aufwachsen
inga|ingen|keine (Plural)
affärer|affär|Läden, Geschäfte (Plural)
naturligtvis|naturligtvis|natürlich
erkänt|erkänna|zugegeben (Supinum)
skolan|skola|die Schule
tittade|titta|schaute (Präteritum); titta på = ansehen, besichtigen
uthyrd|uthyrd|vermietet
hittills|hittills|bisher, bis jetzt
hört|höra|gehört (Supinum); höra av sig = sich melden
gotland|Gotland|Gotland (Insel in der Ostsee)
någonsin|någonsin|jemals
funderat|fundera|nachgedacht (Supinum)
emigrera|emigrera|auswandern
halvår|halvår|Halbjahr; ett halvår = ein halbes Jahr
barnet|barn|das Kind
reser|resa|reist
fortfarande|fortfarande|immer noch
slutet|slut|das Ende
stått|stå|gestanden (Supinum)
veta|veta|wissen; få veta = erfahren
gravid|gravid|schwanger
studerade|studera|studierte (Präteritum)
sagt|säga|gesagt (Supinum); säga hej då = sich verabschieden
då|då|dann, da; hej då = tschüss
ställde|ställa|stellte (Präteritum); ställa en fråga = eine Frage stellen
brutit|bryta|gebrochen (Supinum); bryta samman = zusammenbrechen
samman|samman|zusammen
står|stå|steht; stå ut med = aushalten; står fast = bleibt dabei; står för = steht für, übernimmt
oljudet|oljud|der Lärm
ställdes|ställa|wurde gestellt (Passiv); ställa in = absagen
grund|grund|Grund; på grund av = wegen
stormen|storm|der Sturm
räknat|räkna|gerechnet (Supinum); räkna med = rechnen mit
sa|säga|sagte (Präteritum); säga upp sig = kündigen
fabriken|fabrik|die Fabrik
läggas|lägga|gelegt werden (Passiv); läggas ner = stillgelegt werden
lade|lägga|legte (Präteritum); lägga märke till = bemerken
ur|ur|aus; gå ut ur = hinausgehen aus
läraren|lärare|der Lehrer, die Lehrerin
bad|be|bat (Präteritum); als Nomen: Bad, Bäder (ett bad = ein Bad)
eleverna|elev|die Schüler
lägga|lägga|legen; lägga undan = weglegen; lägga fram = vorlegen, hinlegen
undan|undan|weg, beiseite; komma undan = entkommen
mobiler|mobil|Handys (Plural)
anställd|anställd|angestellt; en anställd = ein Mitarbeiter
skrivbord|skrivbord|Schreibtisch
systers|syster|der Schwester (Genitiv)
kläder|kläder|Kleider, Kleidung
kläderna|kläder|die Kleider, die Kleidung
städade|städa|räumte auf, putzte (Präteritum)
själva|själv|selbst (Plural)
dess|dess|dessen, deren (bei Sachen und Firmen); im Vergleich wie desto
kunder|kund|Kunden (Plural)
lever|leva|lebt; en lever = eine Leber
åsikt|åsikt|Meinung, Ansicht
vek|vika|wich (Präteritum); vika från någons sida = nicht von jemandes Seite weichen
ägares|ägare|des Besitzers (Genitiv)
sida|sida|Seite; å sin sida = seinerseits, ihrerseits; å ena sidan = einerseits
deras|deras|ihr (mehreren gehörend, nicht dem Subjekt)
planer|plan|Pläne (Plural)
rest|resa|gereist (Supinum); resa bort = verreisen
kollegor|kollega|Kollegen (Plural)
utställningen|utställning|die Ausstellung
ni|ni|ihr; Sie (höflich)
sågs|ses|sahen sich (Präteritum)
beställer|beställa|bestellt
inom|inom|innerhalb
dagar|dag|Tage (Plural)
väntade|vänta|wartete (Präteritum)
klaga|klaga|sich beschweren, klagen
nuförtiden|nuförtiden|heutzutage
tillbaka|tillbaka|zurück
under|under|unter; während
kvällens|kväll|des Abends (Genitiv); under kvällens gång, under kvällens lopp = im Laufe des Abends
stämningen|stämning|die Stimmung
fullt|full|voll; fullt upp = viel zu tun
några|någon|einige, ein paar
fort|fort|schnell; så fort = sobald
hundra|hundra|hundert
fanns|finnas|gab es (Präteritum); det fanns = es gab
torsdag|torsdag|Donnerstag
stämma|stämma|stimmen
själv|själv|selbst
vara|vara|sein
rik|rik|reich
flyget|flyg|der Flug, das Flugzeug
vänta|vänta|warten
hända|hända|geschehen; det kan hända att = es kann sein, dass
tänkte|tänka|dachte, hatte vor (Präteritum)
emellan|emellan|dazwischen
klart|klar|fertig, klar
blanketten|blankett|das Formular
fungerar|fungera|funktioniert
fel|fel|Fehler; falsch; minnas fel = sich falsch erinnern; det var inte ditt fel = es war nicht deine Schuld; ta fel på = sich irren in
gärningsmannen|gärningsman|der Täter
greps|gripa|wurde gefasst (Passiv, Präteritum)
förväntas|förvänta|wird erwartet (Passiv)
fortsätter|fortsätta|macht weiter, setzt fort
stiga|stiga|steigen
beslutet|beslut|die Entscheidung, der Beschluss
fattas|fatta|getroffen werden (Passiv); fatta ett beslut = eine Entscheidung treffen
röks|röka|wird geraucht (Passiv)
översatts|översätta|übersetzt worden (Passiv, Supinum)
färre|få|weniger (zählbar); allt färre = immer weniger
bondgårdar|bondgård|Bauernhöfe (Plural)
valet|val|die Wahl
hålls|hålla|wird abgehalten (Passiv)
vart|vart|wohin; vart fjärde år = alle vier Jahre
fjärde|fjärde|vierte
felet|fel|der Fehler
upptäcktes|upptäcka|wurde entdeckt (Passiv, Präteritum)
sträng|sträng|streng
museet|museum|das Museum
byggs|bygga|wird gebaut (Passiv); byggas om = umgebaut werden
försvunna|försvunnen|verschwundenen, vermissten (bestimmt, Plural)
hittades|hitta|wurde gefunden (Passiv, Präteritum)
grundades|grunda|wurde gegründet (Passiv, Präteritum)
1200-talet|1200-tal|das 13. Jahrhundert
tyska|tysk|Deutsch (die Sprache: lära sig tyska = Deutsch lernen); deutsche (Plural und bestimmte Form)
köpmän|köpman|Kaufleute
lite|lite|ein bisschen, etwas
ifall|ifall|falls
badrummet|badrum|das Badezimmer
övervåningen|övervåning|das Obergeschoss
bredvid|bredvid|neben
sovrummet|sovrum|das Schlafzimmer
sådana|sådan|solche
sådan||solch, so ein; vor einem Adjektiv verstärkend: en sådan kall vinter = so ein kalter Winter
växter|växt|Pflanzen
blivit|bli|geworden (Supinum)
sällsynta|sällsynt|selten (Plural)
råd|råd|Rat, Ratschlag; ha råd = sich leisten können
förbereda|förbereda|vorbereiten
hotellet|hotell|das Hotel
extra|extra|zusätzlich, extra
kudde|kudde|Kissen
verkstaden|verkstad|die Werkstatt
bytte|byta|wechselte, tauschte (Präteritum)
olja|olja|Öl
grät|gråta|weinte (Präteritum)
salongen|salong|der Saal, hier: Kinosaal
varit|vara|gewesen (Supinum); varit med om = erlebt
hölls|hålla|wurde abgehalten, fand statt (Passiv, Präteritum)
ö|ö|Insel
enligt|enligt|laut, nach; enligt min åsikt = meiner Ansicht nach
agerat|agera|gehandelt (Supinum)
familjer|familj|Familien
trakten|trakt|die Gegend
trakt||Gegend (en-Wort)
fattiga|fattig|arm (Plural)
kontoret|kontor|das Büro
väl|väl|wohl, doch (erwartet Zustimmung); gut
jo|jo|doch (Widerspruch auf eine verneinte Frage)
stämmer|stämma|stimmt
nämligen|nämligen|nämlich
farligt|farlig|gefährlich; det är inte så farligt = das ist nicht so schlimm
alltså|alltså|also
visst|visst|doch, sicher; visst …? = ist … nicht?
betalat|betala|bezahlt (Supinum)
ganska|ganska|ziemlich
trevlig|trevlig|nett, angenehm
sena|sen|spät (Plural); vi är sena = wir sind spät dran
ville|vilja|wollte (Präteritum)
höra|höra|hören; höra om = nachfragen, ob; höra till = gehören zu
lycka|lycka|Glück; lycka till = viel Glück
fixar|fixa|kriegt hin, macht (umgangssprachlich)
fara|fara|Gefahr; ingen fara = keine Sorge
ingenting|ingenting|nichts
världen|värld|die Welt
innerstaden|innerstad|die Innenstadt
skjortan|skjorta|das Hemd; kosta skjortan = ein Vermögen kosten
slog|slå|schlug (Präteritum)
flugor|fluga|Fliegen
smäll|smäll|Knall, Schlag; i en smäll = mit einer Klappe
korten|kort|die Karten
sitter|sitta|sitzt
samma|samma|derselbe, dieselbe, dasselbe
lura|lura|reinlegen, täuschen
född|född|geboren
smort|smord|geschmiert; det går som smort = es läuft wie geschmiert
konst|konst|Kunst
kam|kam|Kamm
isen|is|das Eis
tummen|tumme|der Daumen
handen|hand|die Hand
sluta|sluta|aufhören
katten|katt|die Katze
kring|kring|um … herum
het|het|heiß
gröt|gröt|Brei
droppen|droppe|der Tropfen
bägaren|bägare|der Becher
rinna|rinna|fließen, rinnen; rinna över = überlaufen
hästar|häst|Pferde
bita|bita|beißen; bita ihop = die Zähne zusammenbeißen
ihop|ihop|zusammen
lägg|lägga|leg (Imperativ)
näsan|näsa|die Nase
blöt|blöt|nass; i blöt = ins Nasse
småspik|småspik|kleine Nägel; det regnar småspik = es schüttet
skinn|skinn|Haut, Fell
klistret|klister|der Kleister; sitta i klistret = in der Patsche sitzen
mot|mot|gegen, nach (Richtung)
städa|städa|aufräumen, putzen
putsa|putsa|putzen, polieren
såsom|såsom|wie, so wie (gehoben)
fattade|fatta|fasste (Präteritum); fatta ett beslut = eine Entscheidung treffen
sålunda|sålunda|so, auf diese Weise (gehoben)
satte|sätta|setzte (Präteritum)
skånska|skånska|Schonisch, der Dialekt aus Skåne (Schonen)
hörs|höras|ist zu hören; det hörs = das hört man
röra||bewegen, berühren; röra sig = sich bewegen
fritt|fri|frei (t-Form)
naturen|natur|die Natur
natur||Natur (en-Wort)
även||auch, sogar
mark||Boden, Land (en-Wort)
annan||anderer, andere; någon annan = jemand anderes; som ingen annan = wie kein anderer
äger|äga|besitzen (Präsens)
äga||besitzen
kallas||genannt werden, heißen (Passiv)
vandra||wandern
bada||baden
tälta||zelten
dygn||Tag und Nacht, 24 Stunden (ett-Wort)
ställe||Stelle, Ort (ett-Wort)
rätten||das Recht; auch: das Gericht (Gerichtshof oder Speise)
ansvar||Verantwortung (ett-Wort)
störa||stören
människor|människa|Menschen (Plural)
människa||Mensch (en-Wort)
skada||schaden, verletzen, beschädigen; Schaden (en-Wort)
lämna||lassen, verlassen, hinterlassen; lämna in = einreichen, abgeben
skräp||Müll, Abfall (ett-Wort)
eld||Feuer (en-Wort); göra upp eld = Feuer machen
förbjudet|förbjuden|verboten (t-Form)
förbjuden||verboten
torrt|torr|trocken (t-Form)
torr||trocken
regeln|regel|die Regel
regel||Regel (en-Wort)
enkel||einfach
förstöra||zerstören
vanlig||gewöhnlich, üblich
paragrafer|paragraf|Paragrafen (Plural)
paragraf||Paragraf (en-Wort)
sedvänja||Brauch, Gewohnheitsrecht (en-Wort)
nämns|nämna|erwähnt werden (Passiv)
nämna||erwähnen, nennen
grundlagen|grundlag|das Grundgesetz, die Verfassung
grundlag||Grundgesetz, Verfassung (en-Wort)
regalskeppet|regalskepp|das königliche Kriegsschiff
regalskepp||königliches Kriegsschiff (ett-Wort)
vasa||Vasa (Kriegsschiff von 1628, Königshaus)
seglade|segla|segeln (Präteritum)
segla||segeln
krigsskeppet|krigsskepp|das Kriegsschiff
krigsskepp||Kriegsschiff (ett-Wort)
skeppet|skepp|das Schiff
skepp||Schiff (ett-Wort)
kanoner|kanon|Kanonen (Plural)
kanon||Kanone (en-Wort)
kungen|kung|der König
kung||König (en-Wort)
gustav||Gustav (Vorname)
ii||II, der Zweite (bei Herrschernamen)
adolf||Adolf (Vorname)
visa||zeigen
europa||Europa
mäktigt|mäktig|mächtig (t-Form)
mäktig||mächtig
drygt||gut, knapp über (vor Zahlen)
tusen||tausend
meter||Meter
vindby||Windböe (en-Wort)
lutade|luta|sich neigen, Schlagseite haben (Präteritum)
luta||sich neigen, lehnen
vatten||Wasser (ett-Wort)
forsade|forsa|strömen, rauschen (Präteritum)
forsa||strömen, rauschen
genom||durch
kanonportarna|kanonport|die Kanonenpforten
kanonport||Kanonenpforte (en-Wort)
sjönk|sjunka|sinken (Präteritum)
sjunka||sinken
hamnen|hamn|der Hafen
hamn||Hafen (en-Wort)
helt||ganz, völlig; helt enkelt = einfach, schlicht; helt okej = ganz in Ordnung
enkelt|enkel|einfach (t-Form); helt enkelt = einfach, schlicht
smalt|smal|schmal (t-Form)
smal||schmal
högt|hög|hoch (t-Form); als Adverb auch: laut (prata högt = laut sprechen)
låg|ligga|liegen (Präteritum); auch: niedrig
botten||Boden, Grund (en-Wort)
östersjöns|östersjön|der Ostsee (Genitiv)
östersjön||die Ostsee
innehåller|innehålla|enthalten (Präsens)
innehålla||enthalten
salt||Salz (ett-Wort); salzig
skeppsmasken|skeppsmask|der Schiffsbohrwurm
skeppsmask||Schiffsbohrwurm (en-Wort)
leva||leben
träet|trä|das Holz
trä||Holz (ett-Wort)
bevarat|bevara|bewahrt, erhalten (t-Form)
bevara||bewahren, erhalten
lyftes|lyfta|heben (Präteritum Passiv)
lyfta||heben
vasamuseet||das Vasa-Museum (Stockholm)
besökta|besöka|besucht (Plural)
besöka||besuchen
skandinavien||Skandinavien
midnattssol||Mitternachtssonne (en-Wort)
mörkertid||Polarnacht, dunkle Jahreszeit (en-Wort)
norr||Norden; norr om = nördlich von
polcirkeln|polcirkel|der Polarkreis
polcirkel||Polarkreis (en-Wort)
kontraster|kontrast|Gegensätze, Kontraste (Plural)
kontrast||Gegensatz, Kontrast (en-Wort)
midnattssolen|midnattssol|die Mitternachtssonne
maj||Mai
mitten||Mitte; i mitten av = Mitte (zeitlich)
svårt|svår|schwer, schwierig (t-Form); ha svårt att = sich schwertun
mörka|mörk|dunkel (Plural und bestimmte Form)
mörk||dunkel
gardiner|gardin|Vorhänge (Plural)
gardin||Vorhang, Gardine (en-Wort)
tvärtom||umgekehrt
horisonten|horisont|der Horizont
horisont||Horizont (en-Wort)
himlen|himmel|der Himmel
himmel||Himmel (en-Wort)
blå||blau
rosa||rosa
snön|snö|der Schnee
snö||Schnee (en-Wort)
lyser|lysa|leuchten (Präsens); lysa upp = erhellen
lysa||leuchten
landskapet|landskap|die Landschaft
landskap||Landschaft; historische Provinz (ett-Wort)
grillar|grilla|grillen (Präsens)
grilla||grillen
levande||lebendig; levande ljus = Kerzen
norrsken||Polarlicht, Nordlicht (ett-Wort)
astrid||Astrid (Vorname)
lindgren||Lindgren (Familienname)
föddes|födas|geboren werden (Präteritum)
födas||geboren werden
gård||Hof, Bauernhof (en-Wort)
utanför||außerhalb, vor
vimmerby||Vimmerby (Stadt in Småland)
småland||Småland (Landschaft in Südschweden)
lekte|leka|spielen (Präteritum)
leka||spielen (Kinder)
berättelser|berättelse|Erzählungen, Geschichten (Plural)
berättelse||Erzählung, Geschichte (en-Wort)
fria|fri|frei (Plural und bestimmte Form)
fri||frei
allvar||Ernst (ett-Wort); på allvar = ernsthaft, richtig
karin||Karin (Vorname)
saga||Märchen (en-Wort)
namnet|namn|der Name
pippi||Pippi (Name)
långstrump||Langstrumpf; Pippi Långstrump = Pippi Langstrumpf
succé||Erfolg (en-Wort)
starkare|stark|stärker (Komparativ)
vuxna|vuxen|Erwachsene (Plural)
vuxen||erwachsen; Erwachsener
häst||Pferd (en-Wort)
apa||Affe (en-Wort)
bestämmer|bestämma|bestimmen, entscheiden (Präsens)
bestämma||bestimmen, entscheiden
liv||Leben (ett-Wort)
emil||Emil (Vorname); Emil i Lönneberga = Michel aus Lönneberga
lönneberga||Lönneberga (Ort in Småland)
ronja||Ronja (Vorname)
rövardotter||Räubertochter; Ronja Rövardotter = Ronja Räubertochter
lejonhjärta||Löwenherz; bröderna Lejonhjärta = die Brüder Löwenherz
översatta|översätta|übersetzt (Plural)
översättning||die Übersetzung
översätta||übersetzen; översätta till = übersetzen in
surströmming||Surströmming, gesäuerter Ostseehering (en-Wort)
strömming||Ostseehering (en-Wort)
jäsa||gären
fisken|fisk|der Fisch
läggs|lägga|gelegt werden (Präsens Passiv)
saltlake||Salzlake (en-Wort)
burkar|burk|Dosen (Plural)
burk||Dose (en-Wort)
jäsningen|jäsning|die Gärung
jäsning||Gärung (en-Wort)
bildas|bilda|entstehen, sich bilden (Präsens Passiv)
bilda||bilden, gründen
gaser|gas|Gase (Plural)
gas||Gas (en-Wort)
burkarna|burk|die Dosen
runda|rund|rund (Plural und bestimmte Form)
rund||rund
buckliga|bucklig|verbeult, gewölbt (Plural und bestimmte Form)
bucklig||verbeult, gewölbt
lukten|lukt|der Geruch
lukt||Geruch (en-Wort)
berömd||berühmt
fruktansvärd||furchtbar, schrecklich
burken|burk|die Dose
utomhus||draußen, im Freien
hink||Eimer (en-Wort)
vågar|våga|wagen, sich trauen (Präsens)
våga||wagen, sich trauen
smaka||schmecken, probieren
tunnbröd||dünnes Fladenbrot (ett-Wort)
potatis||Kartoffel (en-Wort)
lök||Zwiebel (en-Wort)
gräddfil||saure Sahne, Schmand (en-Wort)
traditionen|tradition|die Tradition
tradition||Tradition (en-Wort)
starkast|stark|am stärksten (Superlativ)
särskilt||besonders
längs||entlang
kusten|kust|die Küste; Höga kusten = die Hohe Küste (Landschaft in Nordschweden)
kust||Küste (en-Wort)
säsongen|säsong|die Saison
säsong||Saison (en-Wort)
bjuder|bjuda|einladen, anbieten (Präsens); bjuda in = einladen
bjuda||einladen, anbieten; bjuda på = spendieren, auftischen
surströmmingsfest||Surströmming-Fest (en-Wort)
flyr|fly|fliehen (Präsens)
fly||fliehen
is||Eis (en-Wort)
jukkasjärvi||Jukkasjärvi (Ort bei Kiruna)
långt|lång|weit (Adverb); lång = lang
tas|ta|genommen werden (Präsens Passiv)
torne||Torne; Torne älv = der Fluss Torne
älv||Fluss, Strom (en-Wort)
våren||der Frühling; på våren = im Frühling
sparas|spara|aufbewahrt werden (Präsens Passiv)
spara||sparen, aufbewahren
hallar|hall|Hallen (Plural)
hall||Halle (en-Wort)
används|använda|verwendet werden (Präsens Passiv)
använda||verwenden, benutzen
konstnärer|konstnär|Künstler (Plural)
konstnär||Künstler (en-Wort)
formar|forma|formen, gestalten (Präsens)
forma||formen, gestalten
runt||rund um, ringsum; ungefähr
minus||minus
grader|grad|Grad (Plural)
grad||Grad (en-Wort)
gästerna|gäst|die Gäste
gäst||Gast (en-Wort)
varma|varm|warm (Plural und bestimmte Form)
sovsäckar|sovsäck|Schlafsäcke (Plural)
sovsäck||Schlafsack (en-Wort)
renfällar|renfäll|Rentierfelle (Plural)
renfäll||Rentierfell (en-Wort)
smälter|smälta|schmelzen (Präsens)
smälta||schmelzen
vattnet|vatten|das Wasser
rinner|rinna|fließen, rinnen (Präsens)
älven|älv|der Fluss
del||Teil (en-Wort)
kylning||Kühlung (en-Wort)
drivs|driva|betrieben werden (Präsens Passiv)
driva||treiben, betreiben
solenergi||Sonnenenergie (en-Wort)
föräldraledighet||Elternzeit (en-Wort)
rätt||richtig; Recht, Anspruch (en-Wort); ha rätt = recht haben; rätt till = Recht auf, Anspruch auf; rätt att = das Recht zu; ha rätt att = das Recht haben zu
föräldrapenning||Elterngeld (en-Wort)
per||pro, je
delas|dela|geteilt werden (Präsens Passiv)
dela||teilen; dela med sig av = etwas mit anderen teilen
mellan||zwischen
reserverade|reservera|reserviert (Plural)
reservera||reservieren
dem||sie, ihnen (Objektform von de)
förälder||Elternteil (en-Wort)
försvinner|försvinna|verschwinden (Präsens)
försvinna||verschwinden
infördes|införa|eingeführt werden (Präteritum Passiv)
införa||einführen
pappor|pappa|Väter (Plural)
föräldralediga|föräldraledig|in Elternzeit (Plural)
ersättning||Entschädigung, Vergütung, Ersatz (en-Wort)
vanligt|vanlig|üblich, gewöhnlich (t-Form)
barnvagn||Kinderwagen (en-Wort)
ibland||manchmal
lattepappor|lattepappa|Latte-Papas (Plural)
lattepappa||Latte-Papa: Vater in Elternzeit, oft mit Kinderwagen im Café (en-Wort)
mammor|mamma|Mütter (Plural)
flesta|flest|die meisten; de flesta = die meisten
debatten|debatt|die Debatte
ledigheten|ledighet|die freie Zeit, die Elternzeit
ledighet||freie Zeit, Urlaub (en-Wort)
jämnt|jämn|gleichmäßig (Adverb)
jämn||gleichmäßig, eben
offentlighetsprincipen|offentlighetsprincip|das Öffentlichkeitsprinzip
offentlighetsprincip||Öffentlichkeitsprinzip: Akten der Behörden sind öffentlich (en-Wort)
tryckfrihetsförordning||Pressefreiheitsverordnung (en-Wort)
världens|värld|der Welt (Genitiv)
pressfrihet||Pressefreiheit (en-Wort)
myndigheternas|myndighet|der Behörden (Genitiv Plural)
myndighet||Behörde (en-Wort)
handlingar|handling|Unterlagen, Akten (Plural); auch: Handlungen
handling||Unterlage, Akte; Handlung (en-Wort)
principen|princip|das Prinzip
princip||Prinzip (en-Wort)
gäller|gälla|gelten (Präsens)
gälla||gelten
praktiken|praktik|die Praxis; i praktiken = in der Praxis
praktik||Praxis (en-Wort)
betyder|betyda|bedeuten (Präsens)
betyda||bedeuten
vem||wer; vem som helst = jeder (Beliebige)
vända||wenden; vända på = umdrehen; vända sig till = sich wenden an
kommun||Gemeinde, Kommune (en-Wort)
departement||Ministerium (ett-Wort)
begära||verlangen, beantragen; begära ut = anfordern
avtal||Vertrag, Abkommen (ett-Wort)
mejl||E-Mail (ett-Wort)
berätta||erzählen
uppgifterna|uppgift|die Angaben, die Daten; die Aufgaben
uppgift||Angabe; Aufgabe (en-Wort)
myndigheten|myndighet|die Behörde
heller||auch nicht; inte heller = auch nicht
försöka||versuchen
handlingarna|handling|die Unterlagen, die Akten
lämnas|lämna|herausgegeben, abgegeben werden (Präsens Passiv); lämnas ut = herausgegeben werden
skyndsamt|skyndsam|zügig, umgehend (Adverb)
skyndsam||zügig, umgehend
undantag||Ausnahme (ett-Wort)
uppgifter|uppgift|Angaben, Daten (Plural)
någons|någon|von jemandem, jemandes (Genitiv)
hälsa||Gesundheit (en-Wort); grüßen
försvaret|försvar|die Verteidigung, das Militär
försvar||Verteidigung (ett-Wort)
pågående||laufend, andauernd
brottsutredningar|brottsutredning|Ermittlungen in Strafsachen (Plural)
brottsutredning||strafrechtliche Ermittlung (en-Wort)
beläggas|belägga|belegt werden (Passiv); beläggas med sekretess = unter Geheimhaltung gestellt werden
belägga||belegen, versehen mit
sekretess||Geheimhaltung, Verschwiegenheit (en-Wort)
huvudregeln|huvudregel|die Grundregel
huvudregel||Grundregel, Hauptregel (en-Wort)
öppenhet||Offenheit, Transparenz (en-Wort)
sekretessen|sekretess|die Geheimhaltung
motiveras|motivera|begründet werden (Präsens Passiv)
motivera||begründen; motivieren
journalister|journalist|Journalisten (Plural)
journalist||Journalist (en-Wort)
viktigt|viktig|wichtig (t-Form)
verktyg||Werkzeug (ett-Wort)
granskningar|granskning|Recherchen, Prüfungen (Plural)
granskning||Prüfung, kritische Recherche (en-Wort)
slöseri||Verschwendung (ett-Wort)
maktmissbruk||Machtmissbrauch (ett-Wort)
börjat|börja|anfangen (Supinum)
begäran||Antrag, Ersuchen (en-Wort)
dokument||Dokument (ett-Wort)
meddelarfriheten|meddelarfrihet|die Informantenfreiheit
meddelarfrihet||Informantenfreiheit: Recht von Angestellten, den Medien Auskunft zu geben (en-Wort)
offentlig||öffentlich
sektor||Sektor (en-Wort)
medierna|medium|die Medien
medium||Medium (ett-Wort)
missförhållanden|missförhållande|Missstände (Plural)
missförhållande||Missstand (ett-Wort)
leta||suchen; leta efter = suchen nach
källan|källa|die Quelle
källa||Quelle (en-Wort)
utländska|utländsk|ausländisch (Plural und bestimmte Form)
utländsk||ausländisch
besökare||Besucher (en-Wort)
verka||wirken, scheinen
märkligt|märklig|merkwürdig (t-Form)
märklig||merkwürdig
svenskar|svensk|Schweden (Plural, Personen)
självklart|självklar|selbstverständlich (t-Form)
självklar||selbstverständlich
makten|makt|die Macht
makt||Macht (en-Wort)
tåla||ertragen, aushalten, vertragen
insyn||Einblick, Transparenz (en-Wort)
grannens|granne|des Nachbarn (Genitiv)
granne||Nachbar (en-Wort)
lön||Lohn, Gehalt (en-Wort)
lönen|lön|der Lohn, das Gehalt
privatsak||Privatsache (en-Wort)
deklarationerna|deklaration|die Steuererklärungen
deklaration||Steuererklärung (en-Wort)
hamnar|hamna|landen, geraten (Präsens)
hamna||landen, geraten
skatteverket||das Skatteverket (schwedische Steuerbehörde)
räknas|räkna|gelten als, gezählt werden (Präsens Passiv)
räkna||rechnen, zählen; räkna med = rechnen mit
allmänna|allmän|öffentlich, allgemein (Plural und bestimmte Form); allmänna handlingar = öffentliche Akten
allmän||allgemein, öffentlich
kunnat|kunna|können (Supinum)
person||Person (en-Wort)
tjänar|tjäna|verdienen (Präsens)
tjäna||verdienen; dienen
såldes|sälja|verkauft werden (Präteritum Passiv)
tjocka|tjock|dick (Plural und bestimmte Form)
tjock||dick
kallade||genannt (Plural); så kallade = sogenannte
taxeringskalendrar|taxeringskalender|Steuerkalender (Plural): Bücher mit den Einkommen aller Steuerzahler
taxeringskalender||Steuerkalender: Buch mit den Einkommen aller Steuerzahler (en-Wort)
grannar|granne|Nachbarn (Plural)
kolleger|kollega|Kollegen (Plural)
kollega||Kollege (en-Wort)
kändisar|kändis|Prominente (Plural)
kändis||Promi, Prominente (en-Wort)
sköts|sköta|erledigt, betrieben werden (Präsens Passiv); auch: wurde erschossen (skjuta, Präteritum Passiv)
sköta||erledigen, sich kümmern um
mesta|mest|das meiste; det mesta = das meiste
webbtjänster|webbtjänst|Webdienste (Plural)
webbtjänst||Webdienst (en-Wort)
ratsit||Ratsit (schwedischer Auskunftsdienst)
merinfo||Merinfo (schwedischer Auskunftsdienst)
summa||Summe, Betrag (en-Wort)
inkomst||Einkommen (en-Wort)
adress||Adresse (en-Wort)
ålder||Alter (en-Wort)
tjänsterna|tjänst|die Dienste
tjänst||Dienst; Stelle; inkomst av tjänst = Einkommen aus Anstellung (en-Wort)
utgivningsbevis||Herausgeberbescheinigung, die einem Dienst den Schutz der Pressefreiheit gibt (ett-Wort)
eu:s|eu|der EU (Genitiv)
eu||EU, Europäische Union
dataskyddsregler|dataskyddsregel|Datenschutzregeln (Plural)
dataskyddsregel||Datenschutzregel (en-Wort)
kritikerna|kritiker|die Kritiker
kritiker||Kritiker (en-Wort)
användas|använda|verwendet werden (Passiv)
bedragare||Betrüger (en-Wort)
hotad|hota|bedroht
hota||drohen, bedrohen
hittas|hitta|gefunden werden (Präsens Passiv)
försvararna|försvarare|die Verteidiger, die Befürworter
försvarare||Verteidiger, Befürworter (en-Wort)
menar|mena|meinen (Präsens)
mena||meinen
öppenheten|öppenhet|die Offenheit, die Transparenz
motverkar|motverka|entgegenwirken (Präsens)
motverka||entgegenwirken
fusk||Schummeln, Betrug (ett-Wort)
löneskillnader|löneskillnad|Lohnunterschiede (Plural)
löneskillnad||Lohnunterschied (en-Wort)
synliga|synlig|sichtbar (Plural und bestimmte Form)
synlig||sichtbar
steg||Schritt (ett-Wort)
integritet||Privatsphäre, Integrität (en-Wort)
togs|ta|genommen werden (Präteritum Passiv)
bedömer|bedöma|beurteilen, einschätzen (Präsens)
bedöma||beurteilen, einschätzen
näringsverksamhet||Gewerbe, selbstständige Tätigkeit (en-Wort)
offentliga|offentlig|öffentlich (Plural und bestimmte Form)
inkomståret|inkomstår|das Einkommensjahr
inkomstår||Einkommensjahr (ett-Wort)
sammanlagda|sammanlagd|gesamt (Plural und bestimmte Form)
sammanlagd||gesamt, insgesamt
förvärvsinkomsten|förvärvsinkomst|das Erwerbseinkommen
förvärvsinkomst||Erwerbseinkommen (en-Wort)
järnmalmsgruva||Eisenerzgrube (en-Wort)
statliga|statlig|staatlich (Plural und bestimmte Form)
statlig||staatlich
lkab||LKAB (staatlicher schwedischer Bergbaukonzern)
bryter|bryta|brechen; abbauen (Erz) (Präsens)
bryta||brechen; abbauen (Erz)
malmen|malm|das Erz
malm||Erz (en-Wort)
djupt|djup|tief (Adverb)
djup||tief
jorden|jord|die Erde; under jorden = unter Tage, unter der Erde
jord||Erde (en-Wort)
största|stor|größte (Superlativ)
underjordiska|underjordisk|unterirdisch (Plural und bestimmte Form)
underjordisk||unterirdisch
gruvor|gruva|Gruben, Bergwerke (Plural)
gruva||Grube, Bergwerk (en-Wort)
marken|mark|der Boden
ovanför||oberhalb, über
sprickor|spricka|Risse (Plural)
spricka||reißen, platzen, scheitern (Verhandlungen); Riss (en-Wort)
kryper|krypa|kriechen (Präsens)
krypa||kriechen
närmare|nära|näher (Komparativ)
stadskärnan|stadskärna|der Stadtkern
stadskärna||Stadtkern (en-Wort)
bestämdes|bestämma|beschlossen werden (Präteritum Passiv)
österut||nach Osten, ostwärts
centrum||Zentrum (ett-Wort)
stadshus||Rathaus (ett-Wort)
vuxit|växa|wachsen (Supinum); vuxit fram = entstanden; vuxit upp = aufgewachsen
växa||wachsen
tusentals||Tausende
bostäder|bostad|Wohnungen (Plural)
bostad||Wohnung (en-Wort)
rivits|riva|abgerissen werden (Supinum Passiv)
riva||abreißen
ersatts|ersätta|ersetzt werden (Supinum Passiv)
ersätta||ersetzen; ersätta med = ersetzen durch
kostnaden|kostnad|die Kosten
kostnad||Kosten (en-Wort)
vissa|viss|gewisse, manche (Plural)
viss||gewiss, bestimmt
byggnader|byggnad|Gebäude (Plural)
byggnad||Gebäude (en-Wort)
värdefulla|värdefull|wertvoll (Plural und bestimmte Form)
värdefull||wertvoll
träkyrkan|träkyrka|die Holzkirche
träkyrka||Holzkirche (en-Wort)
röstades|rösta|gewählt werden (Präteritum Passiv); röstas fram = gekürt werden
rösta||abstimmen, wählen
sveriges|sverige|Schwedens (Genitiv)
vackraste|vacker|schönste (Superlativ)
fjärrstyrda|fjärrstyrd|ferngesteuert (Plural und bestimmte Form)
fjärrstyrd||ferngesteuert
specialvagnar|specialvagn|Spezialwagen (Plural)
specialvagn||Spezialwagen (en-Wort)
rullade|rulla|rollen (Präteritum)
rulla||rollen
timmen|timme|die Stunde; i timmen = pro Stunde
stod|stå|stehen (Präteritum)
svt||SVT (öffentlich-rechtliches schwedisches Fernsehen)
sände|sända|senden (Präteritum); sända direkt = live übertragen
sända||senden, übertragen
flytten|flytt|der Umzug
flytt||Umzug (en-Wort)
väcker|väcka|wecken, hervorrufen (Präsens)
väcka||wecken, hervorrufen
blandade|blandad|gemischt (Plural und bestimmte Form)
blandad||gemischt
känslor|känsla|Gefühle (Plural)
känsla||Gefühl (en-Wort)
gruvan|gruva|die Grube, das Bergwerk
skatteintäkter|skatteintäkt|Steuereinnahmen (Plural)
skatteintäkt||Steuereinnahme (en-Wort)
knappast||kaum
finnas||vorhanden sein, existieren; det finns = es gibt
invånare||Einwohner (en-Wort)
sörjer|sörja|trauern (Präsens); sörja = trauern um
sörja||trauern
kvarter||Viertel, Häuserblock (ett-Wort)
samebyarna|sameby|die Samendörfer
sameby||Samendorf: Gemeinschaft für die Rentierhaltung in einem Gebiet (en-Wort)
området|område|das Gebiet
område||Gebiet, Bereich (ett-Wort)
innebär|innebära|bedeuten, mit sich bringen (Präsens)
innebära||bedeuten, mit sich bringen
gruvplaner|gruvplan|Bergbaupläne (Plural)
gruvplan||Bergbauplan (en-Wort)
betesmark||Weideland (en-Wort)
renarna||die Rentiere
samernas|same|der Samen (Genitiv Plural)
same||Same: Angehöriger des samischen Volkes (en-Wort)
rättigheter|rättighet|Rechte (Plural)
rättighet||Recht (en-Wort)
samerna|same|die Samen
urfolk||indigenes Volk (ett-Wort)
levde|leva|leben (Präteritum)
sträcker|sträcka|strecken (Präsens); sträcka sig = sich erstrecken
sträcka||strecken; sträcka sig = sich erstrecken; Strecke (en-Wort)
finland||Finnland
ryssland||Russland
nationsgränser|nationsgräns|Staatsgrenzen (Plural)
nationsgräns||Staatsgrenze (en-Wort)
renskötseln|renskötsel|die Rentierhaltung
renskötsel||Rentierhaltung (en-Wort)
viktig||wichtig
kulturen|kultur|die Kultur
kultur||Kultur (en-Wort)
samer|same|Samen (Plural)
yrken|yrke|Berufe (Plural)
yrke||Beruf (ett-Wort)
1900-talet||das 20. Jahrhundert
förde|föra|führen (Präteritum)
föra||führen
staten|stat|der Staat
stat||Staat (en-Wort)
hård||hart
politik||Politik (en-Wort)
samisk||samisch
skicka||schicken
nomadskolor|nomadskola|Nomadenschulen (Plural)
nomadskola||Nomadenschule: Sonderschule für samische Kinder (en-Wort)
språket|språk|die Sprache
trycktes|trycka|gedrückt werden (Präteritum Passiv); tryckas undan = unterdrückt werden
trycka||drücken; drucken
statligt|statlig|staatlich (t-Form)
institut||Institut (ett-Wort)
rasbiologi||Rassenbiologie (en-Wort)
mätte|mäta|messen (Präteritum)
mäta||messen
forskare||Forscher (en-Wort)
samers|same|der Samen (Genitiv Plural)
skallar|skalle|Schädel (Plural)
skalle||Schädel (en-Wort)
sametinget|sameting|das Sameting, das samische Parlament
sameting||samisches Parlament (ett-Wort)
både||sowohl; både … och = sowohl … als auch
folkvalt|folkvald|vom Volk gewählt (t-Form)
folkvald||vom Volk gewählt
organ||Organ (ett-Wort)
inrättades|inrätta|eingerichtet werden (Präteritum Passiv)
inrätta||einrichten, gründen
dom||Urteil (en-Wort); dom = umgangssprachlich auch für de, dem (sie, ihnen)
betydelse||Bedeutung (en-Wort)
högsta|hög|höchste (Superlativ); Högsta domstolen = der Oberste Gerichtshof
domstolen|domstol|das Gericht
domstol||Gericht (en-Wort)
girjas||Girjas (Samendorf in Norrbotten)
upplåta||überlassen, vergeben (Rechte)
småviltsjakt||Niederwildjagd (en-Wort)
fiske||Fischerei, Angeln (ett-Wort)
odlingsgränsen|odlingsgräns|die Kulturgrenze: Grenze, oberhalb der früher kein Ackerbau betrieben wurde
odlingsgräns||Kulturgrenze: Grenze, oberhalb der früher kein Ackerbau betrieben wurde (en-Wort)
jaga||jagen
fiska||fischen, angeln
skälet|skäl|der Grund
skäl||Grund (ett-Wort)
använt|använda|verwenden (Supinum)
urminnes||uralt; sedan urminnes tider = seit Urzeiten
tider|tid|Zeiten (Plural)
domen|dom|das Urteil
hyllades|hylla|gefeiert werden (Präteritum Passiv)
hylla||feiern, ehren; Regal (en-Wort)
ilska||Wut (en-Wort)
jägare||Jäger (en-Wort)
efteråt||danach, hinterher
hot||Drohung (ett-Wort)
trakasserier||Schikanen, Belästigungen (Plural)
september||September
lämnade|lämna|abgeben, verlassen (Präteritum)
sanningskommission||Wahrheitskommission (en-Wort)
slutrapport||Abschlussbericht (en-Wort)
statens|stat|des Staates (Genitiv)
följder|följd|Folgen (Plural)
följd||Folge (en-Wort)
kommissionen|kommission|die Kommission
kommission||Kommission (en-Wort)
föreslår|föreslå|vorschlagen (Präsens)
föreslå||vorschlagen
bland||unter; bland annat = unter anderem
folket||das Volk
riksdagen|riksdag|der Reichstag, das schwedische Parlament
riksdag||Reichstag, Parlament (en-Wort)
avgjort|avgöra|entschieden (t-Form)
avgöra||entscheiden
skolor|skola|Schulen (Plural)
vinst||Gewinn (en-Wort); gå med vinst = Gewinn machen
genomförde|genomföra|durchführen (Präteritum)
genomföra||durchführen
bildt||Bildt (Carl Bildt, Ministerpräsident 1991–1994)
skolreform||Schulreform (en-Wort)
unikt|unik|einzigartig (t-Form)
unik||einzigartig
skolpeng||Schulgeld je Schüler, das die Schule vom Staat bekommt (en-Wort)
elev||Schüler (en-Wort)
familjen|familj|die Familie
väljer|välja|wählen (Präsens)
välja||wählen
dit||dorthin
stiftelse||Stiftung (en-Wort)
privat||privat
företag||Unternehmen (ett-Wort)
ovanliga|ovanlig|ungewöhnlich (Plural und bestimmte Form); det ovanliga = das Ungewöhnliche
ovanlig||ungewöhnlich
aktiebolag||Aktiengesellschaft (ett-Wort)
ägarna|ägare|die Eigentümer
ägare||Eigentümer (en-Wort)
internationellt|internationell|international (Adverb)
internationell||international
sällsynt||selten
skattefinansierade|skattefinansierad|steuerfinanziert (Plural und bestimmte Form)
skattefinansierad||steuerfinanziert
friskolorna|friskola|die freien Schulen
friskola||freie Schule (staatlich finanziert, privat betrieben) (en-Wort)
avgiftsfria|avgiftsfri|gebührenfrei (Plural und bestimmte Form)
avgiftsfri||gebührenfrei
familjerna|familj|die Familien
skolkoncernen|skolkoncern|der Schulkonzern
skolkoncern||Schulkonzern (en-Wort)
börsnoterad||börsennotiert
snabbt|snabb|schnell (Adverb)
läsåret|läsår|das Schuljahr
läsår||Schuljahr (ett-Wort)
ungefär||ungefähr
sjätte||sechste
femte||fünfte
sjunde||siebte
åttonde||achte
nionde||neunte
tionde||zehnte
elfte||elfte
tolfte||zwölfte
trettonde||dreizehnte
femtonde||fünfzehnte
sextonde||sechzehnte
sjuttonde||siebzehnte
artonde||achtzehnte
nittonde||neunzehnte
trettionde||dreißigste
förste|första|erste (bei einem Mann: den förste)
våningen|våning|das Stockwerk, die Etage
kapitlet|kapitel|das Kapitel
raden|rad|die Reihe; i rad = hintereinander
romanen|roman|der Roman
maskeradbal||Maskenball (en-Wort)
fängslades|fängsla|wurde eingesperrt (fängsla)
adeln|adel|der Adel
unionen|union|die Union
upplöstes|upplösa|wurde aufgelöst (upplösa)
stupade|stupa|fiel, im Krieg (stupa)
avsattes|avsätta|wurde abgesetzt (avsätta)
officerare||Offizier, Offiziere (en-Wort)
karl||Kerl, Mann; auch Vorname: Karl
carl||Vorname; Carl XVI Gustaf, schwedischer König seit 1973
oscar||Vorname; Oscar II, schwedischer König 1872–1907
silvia||Silvia, Königin von Schweden
lützen||Lützen bei Leipzig, Schlacht 1632
frankrike||Frankreich
grundskoleelev||Schüler der Grundschule (Klasse 1–9) (en-Wort)
tredje||dritte
gymnasieelev||Gymnasiast (en-Wort)
fristående||frei, unabhängig; fristående skola = freie Schule
anhängarna|anhängare|die Anhänger, die Befürworter
anhängare||Anhänger, Befürworter (en-Wort)
valfriheten|valfrihet|die Wahlfreiheit
valfrihet||Wahlfreiheit (en-Wort)
gett|ge|geben (Supinum)
fler||mehr (zählbar); allt fler = immer mehr
alternativ||Alternative (ett-Wort)
alternativen|alternativ|die Alternativen, die Möglichkeiten zur Wahl
tvingat|tvinga|zwingen (Supinum)
tvinga||zwingen
kommunala|kommunal|kommunal (Plural und bestimmte Form)
kommunal||kommunal
skolorna|skola|die Schulen
pekar|peka|zeigen (Präsens); peka på = hinweisen auf; peka ut = identifizieren, beschuldigen
peka||zeigen; peka ut = identifizieren, beschuldigen
vinstdrivande||gewinnorientiert
behöriga|behörig|qualifiziert, ausgebildet (Plural und bestimmte Form)
behörig||qualifiziert, befugt
betygen|betyg|die Noten
betyg||Note, Zeugnis (ett-Wort)
snabbare|snabb|schneller (Komparativ)
kunskaperna|kunskap|die Kenntnisse
kunskap||Wissen, Kenntnis (en-Wort)
varnar|varna|warnen (Präsens)
varna||warnen
elever|elev|Schüler (Plural)
välutbildade|välutbildad|gut ausgebildet (Plural und bestimmte Form)
välutbildad||gut ausgebildet
samlas|samla|sich sammeln (Präsens Passiv)
samla||sammeln
tyngsta|tung|schwerste (Superlativ)
forskningen|forskning|die Forschung
forskning||Forschung (en-Wort)
entydigt|entydig|eindeutig (t-Form)
entydig||eindeutig
delat|dela|teilen, spalten (Supinum)
årtionden|årtionde|Jahrzehnte (Plural)
årtionde||Jahrzehnt (ett-Wort)
alliansfrihet||Bündnisfreiheit (en-Wort)
nato||NATO
krig||Krieg (ett-Wort)
freden|fred|der Frieden
fred||Frieden (en-Wort)
neutralt|neutral|neutral (t-Form)
neutral||neutral
medlare||Vermittler (en-Wort)
öst||Osten
väst||Westen
kriget|krig|der Krieg; kalla kriget = der Kalte Krieg
samarbetade|samarbeta|zusammenarbeiten (Präteritum)
samarbeta||zusammenarbeiten
visserligen||zwar
hemlighet||Geheimnis (en-Wort); i hemlighet = heimlich
västmakterna|västmakt|die Westmächte
västmakt||Westmacht (en-Wort)
officiellt|officiell|offiziell (Adverb)
officiell||offiziell
allianser|allians|Bündnisse (Plural)
allians||Bündnis, Allianz (en-Wort)
rysslands|ryssland|Russlands (Genitiv)
fullskaliga|fullskalig|umfassend, in vollem Umfang (Plural und bestimmte Form)
fullskalig||umfassend, in vollem Umfang
invasion||Invasion (en-Wort)
ukraina||die Ukraine
februari||Februar
svängde|svänga|umschwenken, sich drehen (Präteritum)
svänga||schwenken, abbiegen
opinionen|opinion|die öffentliche Meinung
opinion||öffentliche Meinung (en-Wort)
socialdemokraterna|socialdemokrat|die Sozialdemokraten
socialdemokrat||Sozialdemokrat (en-Wort)
ändrade|ändra|ändern (Präteritum)
ändra||ändern
ståndpunkt||Standpunkt (en-Wort)
ansökan||Antrag, Bewerbung (en-Wort)
turkiet||die Türkei
ungern||Ungarn
dröjde|dröja|zögern, dauern (Präteritum); dröja med = zögern mit
dröja||zögern, auf sich warten lassen
godkänna||genehmigen, billigen
natos|nato|der NATO (Genitiv)
32:a||32. (zweiunddreißigste)
medlem||Mitglied (en-Wort)
värnplikten|värnplikt|die Wehrpflicht
värnplikt||Wehrpflicht (en-Wort)
vilat|vila|ruhen (Supinum)
vila||ruhen; Ruhe (en-Wort)
aktiverades|aktivera|aktiviert werden (Präteritum Passiv)
aktivera||aktivieren
november||November
hushåll||Haushalt (ett-Wort)
broschyr||Broschüre (en-Wort)
förbereder|förbereda|vorbereiten (Präsens)
kris||Krise (en-Wort)
fredsmäklare||Friedensvermittler (en-Wort)
neutraliteten|neutralitet|die Neutralität
neutralitet||Neutralität (en-Wort)
allierade|allierad|Verbündete (Plural); verbündet
allierad||verbündet; Verbündeter
vin||Wein (ett-Wort)
sprit||Spirituosen, Schnaps (en-Wort)
starköl||Starkbier (über 3,5 % Alkohol) (ett-Wort)
butik||Geschäft, Laden (en-Wort)
bolaget|bolag|die Gesellschaft, das Unternehmen
bolag||Gesellschaft, Unternehmen (ett-Wort)
ensamrätt||Alleinrecht, Monopol (en-Wort)
sälja||verkaufen
alkohol||Alkohol (en-Wort)
privatpersoner|privatperson|Privatpersonen (Plural)
privatperson||Privatperson (en-Wort)
handla||einkaufen; handeln; handla om = handeln von
butikerna|butik|die Geschäfte
begränsade|begränsad|begrenzt (Plural und bestimmte Form)
begränsad||begrenzt
öppettider|öppettid|Öffnungszeiten (Plural)
öppettid||Öffnungszeit (en-Wort)
stängda|stängd|geschlossen (Plural)
stängd||geschlossen
söndagar|söndag|Sonntage (Plural)
bakgrunden|bakgrund|der Hintergrund
bakgrund||Hintergrund (en-Wort)
kamp||Kampf (en-Wort)
supandet|supande|das Saufen, der übermäßige Alkoholkonsum
supande||Saufen, Trinkerei (ett-Wort)
röstade|rösta|abstimmen (Präteritum)
svenskarna|svensk|die Schweden
totalförbud||Totalverbot (ett-Wort)
förbudet|förbud|das Verbot
förbud||Verbot (ett-Wort)
föll|falla|fallen (Präteritum); scheitern
falla||fallen
procent||Prozent
stället|ställe|die Stelle, der Ort; i stället = stattdessen; stället där du bor = der Ort, wo du wohnst
fortsatte|fortsätta|fortsetzen, weitermachen (Präteritum)
fortsätta||fortsetzen, weitermachen
motboken|motbok|das Alkoholbuch
motbok||Alkoholbuch: Bezugsheft für Spirituosen (1914–1955) (en-Wort)
införts|införa|eingeführt werden (Supinum Passiv)
köpare||Käufer (en-Wort)
personlig||persönlich
ranson||Ration, Zuteilung (en-Wort)
egen||eigen
avskaffades|avskaffa|abgeschafft werden (Präteritum Passiv)
avskaffa||abschaffen
monopolet|monopol|das Monopol
monopol||Monopol (ett-Wort)
folkhälsan|folkhälsa|die Volksgesundheit
folkhälsa||Volksgesundheit (en-Wort)
locka||locken, verlocken
köp||Kauf (ett-Wort)
extrapriser|extrapris|Sonderangebote (Plural)
extrapris||Sonderangebot, Sonderpreis (ett-Wort)
personalen|personal|das Personal
personal||Personal (en-Wort)
legitimation||Ausweis (en-Wort)
kunden|kund|der Kunde
kund||Kunde (en-Wort)
reglerna|regel|die Regeln
krångliga|krånglig|kompliziert, umständlich (Plural und bestimmte Form)
krånglig||kompliziert, umständlich
populärt|populär|beliebt (t-Form)
populär||beliebt, populär
mätningar|mätning|Umfragen, Messungen (Plural)
mätning||Messung, Umfrage (en-Wort)
klar||klar, deutlich; fertig
majoritet||Mehrheit (en-Wort)
behålla||behalten
delvis||teilweise
sortimentet|sortiment|das Sortiment
sortiment||Sortiment (ett-Wort)
kunnig||kundig, sachkundig
miljonprogrammet|miljonprogram|das Millionenprogramm (Wohnungsbau 1965–1974)
miljonprogram||Millionenprogramm: Wohnungsbauprogramm 1965–1974 (ett-Wort)
1960-talet||die 1960er-Jahre
bostadsbristen|bostadsbrist|die Wohnungsnot
bostadsbrist||Wohnungsnot (en-Wort)
akut||akut
landsbygden|landsbygd|das Land, die ländliche Gegend
landsbygd||ländliche Gegend, Land (en-Wort)
trångt|trång|eng (Adverb)
trång||eng
beslutade|besluta|beschließen (Präteritum)
besluta||beschließen
miljon||Million (en-Wort)
byggas|bygga|gebaut werden (Passiv)
domineras|dominera|beherrscht werden (Präsens Passiv)
dominera||beherrschen, dominieren
grå||grau
betonghus||Betonhaus (ett-Wort)
förorter|förort|Vororte, Vorstädte (Plural)
förort||Vorort, Vorstadt (en-Wort)
rinkeby||Rinkeby (Stadtteil von Stockholm)
rosengård||Rosengård (Stadtteil von Malmö)
hammarkullen||Hammarkullen (Stadtteil von Göteborg)
tredjedel||Drittel (en-Wort)
bostäderna|bostad|die Wohnungen
villor|villa|Einfamilienhäuser (Plural)
villa||Einfamilienhaus (en-Wort)
radhus||Reihenhaus (ett-Wort)
moderna|modern|modern (Plural und bestimmte Form)
modern||modern
rymliga|rymlig|geräumig (Plural und bestimmte Form)
rymlig||geräumig
balkong||Balkon (en-Wort)
grönområden|grönområde|Grünflächen (Plural)
grönområde||Grünfläche (ett-Wort)
områden|område|Gebiete (Plural)
rykte||Ruf; Gerücht (ett-Wort)
vidare||weiter
svårast|svår|am schwersten (Superlativ)
annanstans||anderswo
nyanlända|nyanländ|Neuankömmlinge (Plural); neu angekommen
nyanländ||neu angekommen
områdena|område|die Gebiete
polisens|polis|der Polizei (Genitiv)
lista||Liste (en-Wort)
utsatta|utsatt|benachteiligt, gefährdet (Plural und bestimmte Form); utsatta områden = Problemviertel
utsatt||ausgesetzt, gefährdet
arbetslöshet||Arbeitslosigkeit (en-Wort)
kriminella|kriminell|kriminell (Plural und bestimmte Form)
kriminell||kriminell
nätverk||Netzwerk (ett-Wort)
åren|år|die Jahre
trivs|trivas|sich wohlfühlen (Präsens)
trivas||sich wohlfühlen
kraftiga|kraftig|kräftig, stark (Plural und bestimmte Form)
hyreshöjningar|hyreshöjning|Mieterhöhungen (Plural)
hyreshöjning||Mieterhöhung (en-Wort)
renoveringar|renovering|Renovierungen (Plural)
renovering||Renovierung (en-Wort)
tvingar|tvinga|zwingen (Präsens)
boende||Bewohner; Wohnen (ett-Wort)
rustar|rusta|renovieren, ausrüsten (Präsens); rusta upp = sanieren
rusta||ausrüsten; rusta upp = sanieren
h||H (Buchstabe); Dagen H = Tag der Umstellung auf Rechtsverkehr (1967)
körde|köra|fahren (Präteritum)
köra||fahren (Auto); köra om = überholen
vänster||links; Linke
grannländerna|grannland|die Nachbarländer
grannland||Nachbarland (ett-Wort)
högertrafik||Rechtsverkehr (en-Wort)
ratten|ratt|das Lenkrad
ratt||Lenkrad (en-Wort)
omkörningar|omkörning|Überholmanöver (Plural)
omkörning||Überholen, Überholmanöver (en-Wort)
smala|smal|schmal (Plural und bestimmte Form)
landsvägar|landsväg|Landstraßen (Plural)
landsväg||Landstraße (en-Wort)
riskabla|riskabel|riskant (Plural und bestimmte Form)
riskabel||riskant
folkomröstning||Volksabstimmung (en-Wort)
byta||wechseln, tauschen
omröstningen|omröstning|die Abstimmung
omröstning||Abstimmung (en-Wort)
rådgivande||beratend
förberedelserna|förberedelse|die Vorbereitungen
förberedelse||Vorbereitung (en-Wort)
omkring||ungefär, etwa; um … herum
vägskyltar|vägskylt|Verkehrsschilder (Plural)
vägskylt||Verkehrsschild (en-Wort)
flyttas||versetzt, umgesetzt werden (Passiv)
bytas|byta|ausgetauscht werden (Passiv); bytas ut = ersetzt werden
korsningar|korsning|Kreuzungen (Plural)
korsning||Kreuzung (en-Wort)
bussar|buss|Busse (Plural)
förses|förse|versehen werden (Passiv)
förse||versehen, ausstatten
dörrar|dörr|Türen (Plural)
höger||rechts; Rechte
informationskampanj||Informationskampagne (en-Wort)
nådde|nå|erreichen (Präteritum)
nå||erreichen
varenda||jeder einzelne
ordnade|ordna|organisieren, veranstalten (Präteritum)
ordna||ordnen, organisieren
tävling||Wettbewerb (en-Wort)
bästa|bra|beste (Superlativ); första bästa = das erstbeste
låten|låt|das Lied
låt||Lied (en-Wort); lass
bytet|byte|der Wechsel
byte||Wechsel, Tausch (ett-Wort)
skedde|ske|geschehen (Präteritum)
ske||geschehen
söndagsmorgon||Sonntagmorgen (en-Wort)
nödvändiga|nödvändig|notwendig (Plural und bestimmte Form)
nödvändig||notwendig
fordon||Fahrzeug (ett-Wort)
körfält||Fahrspur (ett-Wort)
prick||Punkt (en-Wort); klockan fem prick = Punkt fünf Uhr
följande||folgend
veckorna|vecka|die Wochen
antalet|antal|die Anzahl
antal||Anzahl (ett-Wort)
olyckor|olycka|Unfälle (Plural)
olycka||Unfall, Unglück (en-Wort)
troligen||wahrscheinlich
ovanligt|ovanlig|ungewöhnlich (Adverb)
effekten|effekt|die Wirkung
effekt||Wirkung, Effekt (en-Wort)
dock||jedoch
olyckstalen|olyckstal|die Unfallzahlen
olyckstal||Unfallzahl (ett-Wort)
nivå||Niveau (en-Wort)
omläggningen|omläggning|die Umstellung
omläggning||Umstellung (en-Wort)
kalle||Kalle (Vorname); Kalle Anka = Donald Duck
anka||Ente (en-Wort); Kalle Anka = Donald Duck
firas|fira|gefeiert werden (Präsens Passiv)
fira||feiern
julen|jul|Weihnachten
julafton||Heiligabend (en-Wort)
december||Dezember
eftermiddagen|eftermiddag|der Nachmittag
eftermiddag||Nachmittag (en-Wort)
miljontals||Millionen von
framför||vor
önskar|önska|wünschen (Präsens)
önska||wünschen
disneyfilmer|disneyfilm|Disneyfilme (Plural)
disneyfilm||Disneyfilm (en-Wort)
visat|visa|zeigen (Supinum)
programmet|program|die Sendung
korta||kurz (Plural und bestimmte Form)
tecknade|tecknad|gezeichnet (Plural und bestimmte Form); tecknad film = Zeichentrickfilm
tecknad||gezeichnet; tecknad film = Zeichentrickfilm
klipp||Ausschnitt, Clip (ett-Wort)
långfilmer|långfilm|Spielfilme (Plural)
långfilm||Spielfilm (en-Wort)
askungen||Aschenputtel
lady||Lady; Lady och Lufsen = Susi und Strolch
lufsen||Strolch; Lady och Lufsen = Susi und Strolch
likt|lik|ähnlich (t-Form); allt är sig likt = alles ist wie immer
lik||ähnlich
poängen|poäng|der Witz, der springende Punkt
poäng||Punkt; Pointe (en-Wort)
replikerna|replik|die Repliken, die Dialogzeilen
replik||Replik, Dialogzeile (en-Wort)
utantill||auswendig
skrattar|skratta|lachen (Präsens)
skratta||lachen; skratta åt = lachen über
ställen|ställe|Stellen (Plural)
rot||Wurzel (en-Wort); slå rot = Wurzeln schlagen
förklaring||Erklärung (en-Wort)
sändas|sända|gesendet werden (Passiv)
tv-kanal||Fernsehsender (en-Wort)
usa||USA
sällsynthet||Seltenheit (en-Wort)
1970-talet||die 1970er-Jahre
kritiserades|kritisera|kritisiert werden (Präteritum Passiv)
kritisera||kritisieren
reklam||Werbung (en-Wort)
amerikanskt|amerikansk|amerikanisch (t-Form)
amerikansk||amerikanisch
storföretag||Großunternehmen, Konzern (ett-Wort)
protesterna|protest|die Proteste
protest||Protest (en-Wort)
planerna|plan|die Pläne
lades|lägga|gelegt werden (Präteritum Passiv); läggas ner = eingestellt werden
larmcentralerna|larmcentral|die Notrufzentralen
larmcentral||Notrufzentrale (en-Wort)
märkbart|märkbar|merklich (Adverb)
märkbar||merklich
samtal||Anruf, Gespräch (ett-Wort)
anka-effekten||Kalle-Anka-Effekt: weniger Notrufe während der Sendung
rekordet|rekord|der Rekord
rekord||Rekord (ett-Wort)
sattes|sätta|gesetzt, aufgestellt werden (Präteritum Passiv)
miljoner|miljon|Millionen (Plural)
siffrorna|siffra|die Zahlen
siffra||Zahl, Ziffer (en-Wort)
sjunkit|sjunka|sinken (Supinum)
studentflaket|studentflak|der Abiturwagen
studentflak||Abiturwagen: Lastwagen mit Ladefläche, auf dem Abiturienten feiern (ett-Wort)
början||Anfang; i början av = Anfang (zeitlich)
lastbilar|lastbil|Lastwagen (Plural)
lastbil||Lastwagen (en-Wort)
traktorer|traktor|Traktoren (Plural)
traktor||Traktor (en-Wort)
släp||Anhänger (ett-Wort)
fulla|full|voll (Plural und bestimmte Form)
sjungande||singend
ungdomar|ungdom|Jugendliche (Plural)
ungdom||Jugend; Jugendlicher (en-Wort)
mössor|mössa|Mützen (Plural)
mössa||Mütze (en-Wort)
studenten|student|das Abitur; der Student; ta studenten = Abitur machen
student||Student; Abiturient (en-Wort)
gymnasiet|gymnasium|das Gymnasium (Oberstufe)
gymnasium||Gymnasium, Oberstufe (ett-Wort)
firar|fira|feiern (Präsens)
champagnefrukost||Champagnerfrühstück (en-Wort)
utspringet|utspring|das Hinausstürmen (der Abiturienten aus der Schule)
utspring||Hinausstürmen der Abiturienten aus der Schule (ett-Wort)
klassen|klass|die Klasse
klass||Klasse (en-Wort)
rusar|rusa|stürmen, rennen (Präsens)
rusa||stürmen, rennen
släkt||Verwandtschaft (en-Wort); als Adjektiv: verwandt (nära släkt = eng verwandt)
skyltar|skylt|Schilder (Plural)
skylt||Schild (en-Wort)
visar|visa|zeigen (Präsens)
studentens|student|des Abiturienten (Genitiv)
barnbild||Kinderfoto (en-Wort)
därefter||danach
kliver|kliva|steigen (Präsens)
kliva||steigen
flaket|flak|die Ladefläche
flak||Ladefläche (ett-Wort)
pyntat|pynta|geschmückt (t-Form)
pynta||schmücken
ballonger|ballong|Luftballons (Plural)
ballong||Ballon (en-Wort)
banderoll||Banner, Spruchband (en-Wort)
skämtsam||scherzhaft
slogan||Slogan (en-Wort)
musik||Musik (en-Wort)
studentfiranden|studentfirande|die Abiturfeiern
studentfirande||Abiturfeier (ett-Wort)
stränga|sträng|streng (Plural und bestimmte Form)
villkor||Bedingung (ett-Wort)
högst||höchstens; am höchsten
vägar|väg|Straßen, Wege (Plural)
hastighetsgränsen|hastighetsgräns|die Geschwindigkeitsbegrenzung
hastighetsgräns||Geschwindigkeitsbegrenzung (en-Wort)
räcket|räcke|das Geländer
räcke||Geländer (ett-Wort)
minst||mindestens; am wenigsten, am kleinsten
centimeter||Zentimeter
föraren|förare|der Fahrer
förare||Fahrer (en-Wort)
fyllt|fylla|füllen (Supinum); fylla år = Geburtstag haben, fyllt 21 år = 21 Jahre alt geworden
fylla||füllen; fylla år = Geburtstag haben
polisen|polis|die Polizei
polis||Polizei; Polizist (en-Wort)
meddelas|meddela|benachrichtigt werden (Präsens Passiv)
meddela||mitteilen, benachrichtigen
förväg||i förväg = im Voraus
studenter|student|Abiturienten, Studenten (Plural)
ramlat|ramla|fallen, stürzen (Supinum)
ramla||fallen, stürzen
skadats|skada|verletzt werden (Supinum Passiv)
enstaka||einzeln, vereinzelt
fall||Fall (ett-Wort)
dödligt|dödlig|tödlich (Adverb)
dödlig||tödlich
rekommenderar|rekommendera|empfehlen (Präsens)
rekommendera||empfehlen
flakvärdar|flakvärd|Aufpasser auf dem Abiturwagen (Plural)
flakvärd||Aufpasser auf dem Abiturwagen (en-Wort)
personer|person|Personen (Plural)
kontakt||Kontakt (en-Wort)
pandemin|pandemi|die Pandemie
pandemi||Pandemie (en-Wort)
flaken|flak|die Abiturwagen, die Ladeflächen
förbjudna|förbjuden|verboten (Plural)
protesterade|protestera|protestieren (Präteritum)
protestera||protestieren
rullar|rulla|rollen (Präsens)
almedalsveckan|almedalsvecka|die Almedalswoche
almedalsvecka||Almedalswoche: politisches Treffen in Visby (en-Wort)
julidag||Julitag (en-Wort)
klev|kliva|steigen (Präteritum)
utbildningsministern|utbildningsminister|der Bildungsminister
utbildningsminister||Bildungsminister (en-Wort)
olof||Olof (Vorname)
palme||Palme (Olof Palme, Ministerpräsident 1969–1976 und 1982–1986)
lastbilsflak||Ladefläche eines Lastwagens (ett-Wort)
parken|park|der Park
almedalen||Almedalen (Park in Visby)
visby||Visby (Hauptort von Gotland)
åtminstone||zumindest
berättelsen|berättelse|die Erzählung, die Geschichte
talade|tala|sprechen, reden (Präteritum)
tala||sprechen, reden
semesterfirare||Urlauber (en-Wort)
tillbringade|tillbringa|verbringen (Präteritum)
tillbringa||verbringen
improviserat|improvisera|improvisiert (t-Form)
improvisera||improvisieren
ana||ahnen
politiska|politisk|politisch (Plural und bestimmte Form)
politisk||politisch
traditioner|tradition|Traditionen (Plural)
politiker||Politiker (en-Wort)
myndigheter|myndighet|Behörden (Plural)
organisationer|organisation|Organisationen (Plural)
organisation||Organisation (en-Wort)
riksdagsparti||im Reichstag vertretene Partei (ett-Wort)
partiledarnas|partiledare|der Parteivorsitzenden (Genitiv Plural)
partiledare||Parteivorsitzender (en-Wort)
sänds|sända|gesendet werden (Präsens Passiv)
pågår|pågå|andauern, stattfinden (Präsens)
pågå||andauern, im Gange sein
seminarier|seminarium|Seminare (Plural)
seminarium||Seminar (ett-Wort)
debatter|debatt|Debatten (Plural)
mingel||Mingeln, zwangloses Treffen (ett-Wort)
medeltida||mittelalterlich
innanför||innerhalb
ringmuren|ringmur|die Stadtmauer
ringmur||Ringmauer, Stadtmauer (en-Wort)
programpunkter|programpunkt|Programmpunkte (Plural)
programpunkt||Programmpunkt (en-Wort)
genomfördes|genomföra|durchgeführt werden (Präteritum Passiv)
evenemang||Veranstaltung (ett-Wort)
arrangörer|arrangör|Veranstalter (Plural)
arrangör||Veranstalter (en-Wort)
förtjusta|förtjust|begeistert (Plural)
förtjust||begeistert, angetan; förtjust i = angetan von, begeistert von
mässa||Messe (en-Wort)
lobbyister|lobbyist|Lobbyisten (Plural)
lobbyist||Lobbyist (en-Wort)
pr-byråer|pr-byrå|PR-Agenturen (Plural)
pr-byrå||PR-Agentur (en-Wort)
skattebetalarnas|skattebetalare|der Steuerzahler (Genitiv Plural); Skattebetalarnas förening = Bund der Steuerzahler
skattebetalare||Steuerzahler (en-Wort)
förening||Verein, Verband (en-Wort)
ifrågasatt|ifrågasätta|infrage stellen (Supinum)
ifrågasätta||infrage stellen
kommuner|kommun|Gemeinden (Plural)
skattepengar||Steuergelder (Plural)
resor|resa|Reisen (Plural)
minister||Minister (en-Wort)
mordet|mord|der Mord
partier|parti|Parteien (Plural)
parti||Partei (ett-Wort)
liknande||ähnlich
startats|starta|gestartet werden (Supinum Passiv)
starta||starten
danmark||Dänemark
estland||Estland
vargen|varg|der Wolf
varg||Wolf (en-Wort)
starka|stark|stark (Plural und bestimmte Form)
1800-talet||das 19. Jahrhundert
förföljdes|förfölja|verfolgt werden (Präteritum Passiv)
förfölja||verfolgen
hårt|hård|hart (Adverb)
fredades|freda|unter Schutz gestellt werden (Präteritum Passiv)
freda||schützen, unter Schutz stellen
handfull||Handvoll (en-Wort)
1980-talet||die 1980er-Jahre
invandrat|invandra|eingewandert (t-Form)
invandra||einwandern
par||Paar (ett-Wort)
valpar|valp|Welpen (Plural)
valp||Welpe (en-Wort)
värmland||Värmland (Landschaft in Westschweden)
dagens|dag|des heutigen, von heute (Genitiv)
stam||Bestand, Stamm (en-Wort)
härstammar|härstamma|abstammen (Präsens)
härstamma||abstammen
fåtal||geringe Anzahl (ett-Wort); ett fåtal = wenige
inaveln|inavel|die Inzucht
inavel||Inzucht (en-Wort)
räknades|räkna|gezählt werden (Präteritum Passiv)
vargar|varg|Wölfe (Plural)
mellersta||mittlere
delen|del|der Teil
alldeles||ganz, völlig; alldeles för = viel zu
river|riva|reißen, töten (Raubtier) (Präsens); abreißen
dödar|döda|töten (Präsens)
döda||töten
jakthundar|jakthund|Jagdhunde (Plural)
jakthund||Jagdhund (en-Wort)
konflikterna|konflikt|die Konflikte
konflikt||Konflikt (en-Wort)
minskas|minska|verringert werden (Passiv)
minska||verringern, abnehmen
stängsel||Zaun (ett-Wort)
politiskt|politisk|politisch (Adverb)
striden|strid|der Streit, der Kampf
strid||Streit, Kampf (en-Wort)
referensvärdet|referensvärde|der Referenzwert
referensvärde||Referenzwert (ett-Wort)
minsta|liten|kleinste (Superlativ)
behövs|behöva|gebraucht werden, nötig sein (Präsens Passiv)
stammen|stam|der Bestand
anses|anse|angesehen werden, gelten als (Präsens Passiv)
anse||meinen, halten für
livskraftig||lebensfähig
sänkte|sänka|senken (Präteritum)
sänka||senken
eu-kommissionen||die EU-Kommission
menade|mena|meinen (Präteritum)
siffran|siffra|die Zahl
saknade|sakna|fehlen, vermissen (Präteritum)
sakna||vermissen; nicht haben
vetenskapligt|vetenskaplig|wissenschaftlich (t-Form)
vetenskaplig||wissenschaftlich
stöd||Unterstützung, Grundlage (ett-Wort)
domstolarna|domstol|die Gerichte
stoppade|stoppa|stoppen (Präteritum)
stoppa||stoppen
licensjakt||Lizenzjagd: genehmigte Jagd auf geschützte Arten (en-Wort)
höjde|höja|erhöhen (Präteritum)
höja||erhöhen
värdet|värde|der Wert
värde||Wert (ett-Wort)
oktober||Oktober
länsstyrelserna|länsstyrelse|die Provinzialregierungen
länsstyrelse||Provinzialregierung (en-Wort)
fällas|fälla|erlegt werden (Passiv)
fälla||fällen, erlegen; Falle (en-Wort)
näst||zweit-; näst största = zweitgrößte
vargjakten|vargjakt|die Wolfsjagd
vargjakt||Wolfsjagd (en-Wort)
naturskyddsföreningen||der schwedische Naturschutzbund
anser|anse|meinen, halten für (Präsens)
jakten|jakt|die Jagd
jakt||Jagd (en-Wort)
äventyrar|äventyra|gefährden (Präsens)
äventyra||gefährden, aufs Spiel setzen
stammens|stam|des Bestands (Genitiv)
framtid||Zukunft (en-Wort)
jägareförbundet||der schwedische Jägerverband
kritiserat|kritisera|kritisieren (Supinum)
skarpt|skarp|scharf (Adverb)
skarp||scharf
vinterns|vinter|des Winters (Genitiv)
stoppades|stoppa|gestoppt werden (Präteritum Passiv)
vasaloppet|vasalopp|der Wasalauf
vasalopp||Wasalauf: Skilanglauf von Sälen nach Mora (ett-Wort)
försökte|försöka|versuchen (Präteritum)
unge|ung|junge (bestimmte Form, männlich)
adelsmannen|adelsman|der Adlige
adelsman||Adliger (en-Wort)
eriksson||Eriksson (Familienname)
mora||Mora (Ort in Dalarna)
danske|dansk|dänisch (bestimmte Form, männlich)
dansk||dänisch
vägrade|vägra|sich weigern (Präteritum)
vägra||sich weigern, verweigern
flydde|fly|fliehen (Präteritum)
västerut||nach Westen, westwärts
ångrade|ångra|bereuen (Präteritum); ångra sig = es sich anders überlegen
ångra||bereuen
moraborna|morabo|die Einwohner von Mora
morabo||Einwohner von Mora (en-Wort)
skickliga|skicklig|geschickt, tüchtig (Plural und bestimmte Form)
skicklig||geschickt, tüchtig
skidlöpare||Skiläufer (en-Wort)
engelbrekt||Engelbrekt (Vorname)
lars||Lars (Vorname)
hann|hinna|es schaffen, rechtzeitig kommen (Präteritum); hinna upp = einholen
sälen||Sälen (Ort in Dalarna)
föreslog|föreslå|vorschlagen (Präteritum)
tidningsredaktör||Zeitungsredakteur (en-Wort)
skidlopp||Skirennen (ett-Wort)
minne||Erinnerung, Gedenken (ett-Wort); till minne av = zur Erinnerung an
flykten|flykt|die Flucht
flykt||Flucht (en-Wort)
åkare||Läufer, Fahrer (bei Skirennen) (en-Wort)
startlinjen|startlinje|die Startlinie
startlinje||Startlinie (en-Wort)
praktiska|praktisk|praktisch (Plural und bestimmte Form)
praktisk||praktisch
loppet|lopp|das Rennen
lopp||Rennen, Lauf (ett-Wort); under kvällens lopp = im Laufe des Abends
motsatt||entgegengesetzt
håll||Richtung (ett-Wort); halt! (Imperativ von hålla); håll för näsan! = halt dir die Nase zu!; åt alla håll = in alle Richtungen; på nära håll = aus nächster Nähe; på annat håll = anderswo
äldsta|gammal|älteste (Superlativ)
längdskidlopp||Skilanglaufrennen (ett-Wort)
söndagen|söndag|der Sonntag
startar|starta|starten (Präsens)
berga||Berga; Berga by = Dorf bei Sälen, Start des Wasalaufs
by||Dorf (en-Wort)
sträckan|sträcka|die Strecke
klassisk||klassisch
stil||Stil (en-Wort)
målportalen|målportal|das Zieltor
målportal||Zieltor (en-Wort)
loppets|lopp|des Rennens (Genitiv)
motto||Motto (ett-Wort)
fäders|fader|der Väter (Genitiv Plural, gehoben); i fäders spår = auf den Spuren der Väter
fader||Vater (gehoben) (en-Wort)
spår||Spur; Gleis (ett-Wort)
framtids|framtid|der Zukunft (Genitiv); för framtids segrar = für künftige Siege
segrar|seger|Siege (Plural)
seger||Sieg (en-Wort)
margit||Margit (Vorname)
nordin||Nordin (Familienname)
mål||Ziel; Tor (ett-Wort)
förbjöds|förbjuda|verboten werden (Präteritum Passiv)
förbjuda||verbieten
delta||teilnehmen
hävdes|häva|aufgehoben werden (Präteritum Passiv)
häva||aufheben
koras|kora|gekürt werden (Präsens Passiv)
kora||küren, wählen
vinnare||Gewinner, Sieger (en-Wort)
damerna|dam|die Damen
dam||Dame (en-Wort)
nils||Nils (Vorname)
karlsson||Karlsson (Familienname)
mora-nisse||Mora-Nisse (Spitzname von Nils Karlsson)
alva||Alva (Vorname)
myrdal||Myrdal (Familienname)
1900-talets||des 20. Jahrhunderts
inflytelserika|inflytelserik|einflussreich (Plural und bestimmte Form)
inflytelserik||einflussreich
tillsammans||zusammen
nationalekonomen|nationalekonom|der Volkswirt
nationalekonom||Volkswirt, Ökonom (en-Wort)
gunnar||Gunnar (Vorname)
befolkningsfrågan|befolkningsfråga|die Bevölkerungsfrage
befolkningsfråga||Bevölkerungsfrage (en-Wort)
födelsetalen|födelsetal|die Geburtenzahlen
födelsetal||Geburtenzahl (ett-Wort)
paret|par|das Paar
samhället|samhälle|die Gesellschaft
samhälle||Gesellschaft (ett-Wort)
större|stor|größer (Komparativ)
barnfamiljerna|barnfamilj|die Familien mit Kindern
barnfamilj||Familie mit Kindern (en-Wort)
förskolor|förskola|Vorschulen, Kitas (Plural)
förskola||Vorschule, Kita (en-Wort)
förvärvsarbeta||erwerbstätig sein
familj||Familie (en-Wort)
dagordningen|dagordning|die Tagesordnung
dagordning||Tagesordnung (en-Wort)
välfärdsstaten|välfärdsstat|der Wohlfahrtsstaat
välfärdsstat||Wohlfahrtsstaat (en-Wort)
förordade|förorda|befürworten (Präteritum)
förorda||befürworten
sterilisering||Sterilisation (en-Wort)
ansågs|anse|angesehen werden, gelten als (Präteritum Passiv)
olämpliga|olämplig|ungeeignet (Plural und bestimmte Form)
olämplig||ungeeignet
tanke||Gedanke (en-Wort)
brett|bred|breit (t-Form)
kritik||Kritik (en-Wort); kritik mot = Kritik an
världskriget|världskrig|der Weltkrieg
världskrig||Weltkrieg (ett-Wort)
avdelning||Abteilung (en-Wort)
fn||UN, Vereinte Nationen
post||Posten; Post (en-Wort)
ledde|leda|leiten, führen (Präteritum)
leda||leiten, führen
unescos|unesco|der UNESCO (Genitiv)
unesco||UNESCO
samhällsvetenskapliga|samhällsvetenskaplig|sozialwissenschaftlich (Plural und bestimmte Form)
samhällsvetenskaplig||sozialwissenschaftlich
ambassadör||Botschafter (en-Wort)
indien||Indien
nedrustningen|nedrustning|die Abrüstung
nedrustning||Abrüstung (en-Wort)
delegationen|delegation|die Delegation
delegation||Delegation (en-Wort)
genève||Genf
statsråd||Minister, Regierungsmitglied (ett-Wort)
kritiserade|kritisera|kritisieren (Präteritum)
sovjetunionen||die Sowjetunion
kapprustningen|kapprustning|das Wettrüsten
kapprustning||Wettrüsten (en-Wort)
nobels|nobel|Nobels (Genitiv); Nobels fredspris = Friedensnobelpreis
nobel||Nobel; vornehm
fredspris||Friedenspreis (ett-Wort)
mexikanen|mexikan|der Mexikaner
mexikan||Mexikaner (en-Wort)
alfonso||Alfonso (Vorname)
garcía||García (Familienname)
robles||Robles (Familienname)
meänkieli||Meänkieli: Sprache der Tornedalfinnen
tornedalen||das Tornedal (an der Grenze zu Finnland)
skiljer|skilja|trennen (Präsens)
skilja||trennen, unterscheiden; skilja sig från = sich scheiden lassen von
finskan|finska|das Finnische
svenskan|svenska|das Schwedische
kallades||genannt werden (Präteritum Passiv)
tornedalsfinska||Tornedalfinnisch (en-Wort)
byggde|bygga|bauen (Präteritum)
enda||einzig
undervisningsspråket|undervisningsspråk|die Unterrichtssprache
undervisningsspråk||Unterrichtssprache (ett-Wort)
äldre|gammal|ältere (Komparativ); Ältere
berättat|berätta|erzählen (Supinum)
skämmas||sich schämen
modersmål||Muttersprache (ett-Wort)
fördes|föra|weitergegeben, geführt werden (Präteritum Passiv)
ummikko||Ummikko: jemand, der die Sprache seiner Familie nicht spricht
nationella|nationell|national (Plural und bestimmte Form)
nationell||national
minoritetsspråk||Minderheitensprache (ett-Wort)
romani||Romani; romani chib = Sprache der Roma
chib||romani chib = Sprache der Roma
jiddisch||Jiddisch
uppskattningarna|uppskattning|die Schätzungen
uppskattning||Schätzung; Wertschätzung (en-Wort)
isär||auseinander
sannings-||Wahrheits- (in: sannings- och försoningskommission)
försoningskommission||Versöhnungskommission (en-Wort)
funnits|finnas|existieren (Supinum)
beskriver|beskriva|beschreiben (Präsens)
beskriva||beschreiben
försvenskningspolitik||Schwedisierungspolitik (en-Wort)
nedvärderade|nedvärdera|abwerten (Präteritum)
nedvärdera||abwerten, herabsetzen
minoritetens|minoritet|der Minderheit (Genitiv)
minoritet||Minderheit (en-Wort)
bred||breit
publik||Publikum (en-Wort)
mikael||Mikael (Vorname)
niemis|niemi|Niemis (Genitiv); Mikael Niemi = schwedischer Schriftsteller
niemi||Niemi (Mikael Niemi, schwedischer Schriftsteller)
roman||Roman (en-Wort)
populärmusik||Popmusik (en-Wort)
vittula||Vittula (Ortsteil von Pajala)
utspelar|utspela|spielen (Präsens); utspela sig = sich abspielen
utspela||utspela sig = sich abspielen
pajala||Pajala (Ort im Tornedal)
augustpriset||der Augustpreis (schwedischer Literaturpreis)
hög||hoch
ligga||liegen
stark||stark
varm||warm
flest||die meisten
värld||Welt (en-Wort)
börja||anfangen, beginnen
kunna||können
stå||stehen
skola||Schule (en-Wort)
snabb||schnell
tung||schwer
söndag||Sonntag (en-Wort)
bygga||bauen
kraftig||kräftig, stark
plan||Plan (en-Wort); Ebene
sätta||setzen; sätta upp = aufstellen, aufhängen, inszenieren
full||voll; betrunken
väg||Weg, Straße (en-Wort)
behöva||brauchen
ung||jung
all||all, ganz; alla = alle, allt = alles
allemansrätt||Jedermannsrecht (en-Wort)
hel||ganz
sol||Sonne (en-Wort)
bo||wohnen
tända||anzünden
tycka||meinen, finden; tycka om = mögen
älska||lieben
system||System (ett-Wort)
lätt||leicht
affär||Geschäft, Laden (en-Wort)
regering||Regierung (en-Wort)
svara||antworten
pengar||Geld (Plural)
dålig||schlecht
renovera||renovieren
höst||Herbst (en-Wort)
vilken||welcher
tydlig||deutlich
minut||Minute (en-Wort)
försiktig||vorsichtig
hålla||halten; hålla fast vid = festhalten an
bestå||bestehen; bestå av = bestehen aus
titta||schauen, gucken
böra||sollen (bör = sollte)
skida||Ski (en-Wort)
förhandling||Verhandlung (en-Wort)
heta||heißen
känna||kennen; fühlen; känna igen = wiedererkennen
abisko||Abisko (Ort in Lappland, bekannt für Polarlichter)
allas|alla|aller (Genitiv); till allas förvåning = zu aller Überraschung
allvarligt|allvarlig|ernst (t-Form)
anade|ana|ahnte (Präteritum); när man minst anar det = wenn man am wenigsten damit rechnet
ankomsten|ankomst|die Ankunft
anställda|anställd|Angestellte (Plural)
ansvarar|ansvara|ist verantwortlich (Präsens); ansvara för = verantwortlich sein für
arbeta||arbeiten
arbetslösheten|arbetslöshet|die Arbeitslosigkeit
avslöja||aufdecken, enthüllen, verraten
avslöjade|avslöja|deckte auf, verriet (Präteritum)
avtalet|avtal|der Vertrag, die Vereinbarung
behövdes|behövas|war nötig, wurde gebraucht (Präteritum)
berlin||Berlin
bestämt|bestämma|entschieden, beschlossen (Supinum); bestämma sig = sich entscheiden
besviken||enttäuscht; besviken på = enttäuscht von
biljetterna|biljett|die Tickets, die Eintrittskarten
boka||buchen
brand||Brand, Feuer
bristen|brist|der Mangel; brist på = Mangel an
brukar|bruka|pflegt zu, meistens (Präsens)
budgeten|budget|das Budget
båda||beide
champagne||Champagner
dags||Zeit (für etwas); det är dags att = es ist Zeit, dass
deltagare||Teilnehmer, Teilnehmerin
dialekt||Dialekt
digitalt|digital|digital (t-Form)
diskuterades|diskutera|wurde diskutiert (Passiv, Präteritum)
dragits|dra|gezogen worden (Passiv, Supinum); dra in körkortet = den Führerschein einziehen
drog|dra|zog (Präteritum); dra ut på tiden = sich in die Länge ziehen
duar|dua|duzt (Präsens); dua = duzen
dumt|dum|dumm (t-Form)
dyrare|dyr|teurer
dök|dyka|tauchte (Präteritum); dyka upp = auftauchen
eftertanke||Nachdenken; vid närmare eftertanke = bei genauerem Nachdenken
eftertraktad||begehrt
egna|egen|eigene (Plural, bestimmte Form)
elbilar|elbil|Elektroautos (Plural)
enkla|enkel|einfache
exemplar||Exemplar, Exemplare
femhundra||fünfhundert
femtiotalet|femtiotal|die Fünfzigerjahre
fest||Fest, Party
finländare||Finne, Finnen
firade|fira|feierte (Präteritum)
fjol||i fjol = letztes Jahr
forskaren|forskare|die Forscherin, der Forscher
forskarna|forskare|die Forscher
friskolor|friskola|freie Schulen (in freier Trägerschaft) (Plural)
främst||vor allem, in erster Linie
fuskat|fuska|betrogen, geschummelt (Supinum)
födelsedag||Geburtstag
förbättra||verbessern
föreläsningen|föreläsning|die Vorlesung, der Vortrag
föreningen|förening|der Verein
förenklas|förenkla|vereinfacht werden (Passiv)
författare||Schriftsteller, Schriftstellerin
förståeligt|förståelig|verständlich (t-Form)
förstördes|förstöra|wurde zerstört (Passiv, Präteritum)
försvarade|försvara|verteidigte (Präteritum)
försök||Versuch, Versuche
förut||vorher, früher
förväntningar|förväntning|Erwartungen (Plural)
förvåning||Überraschung, Erstaunen
gjorts|göra|gemacht, getan worden (Passiv, Supinum)
godkänt|godkänna|genehmigt (Supinum)
godkänts|godkänna|genehmigt worden (Passiv, Supinum)
gården|gård|der Hof
görs|göra|wird getan (Passiv, Präsens)
haft|ha|gehabt (Supinum)
hjärtat|hjärta|das Herz
hundraårsjubileum||hundertjähriges Jubiläum
husdjur||Haustier, Haustiere
hyresgästerna|hyresgäst|die Mieter
hyror|hyra|Mieten (Plural)
hållas|hålla|abgehalten werden (Passiv, Infinitiv)
högre|hög|höher
höjts|höja|erhöht worden (Passiv, Supinum)
igenom||durch; gå igenom = durchgehen
inför||vor (Publikum, einem Ereignis)
insåg|inse|erkannte, sah ein (Präteritum)
johan||Johan (Name)
journalisterna|journalist|die Journalisten
klagade|klaga|beschwerte sich (Präteritum); klaga på = sich beschweren über
klimatet|klimat|das Klima
klubben|klubb|der Klub, der Verein
konferens||Konferenz
kostnaderna|kostnad|die Kosten
kritiserats|kritisera|kritisiert worden (Passiv, Supinum)
kyrkan|kyrka|die Kirche
kö||Schlange (Warteschlange); stå i kö = anstehen
laget|lag|die Mannschaft
lagts|lägga|gelegt worden (Passiv, Supinum); lägga ner = einstellen
landets|land|des Landes
ledigt|ledig|frei (t-Form); få ledigt = freibekommen; ta ledigt = sich freinehmen
ledningen|ledning|die Leitung, die Führung
lovade|lova|versprach (Präteritum)
lyckats|lyckas|geschafft, gelungen (Supinum)
läget|läge|die Lage
lät|låta|ließ (Präteritum); auch: klang
låga||niedrige (Plural und bestimmte Form von låg = niedrig)
lånade|låna|lieh (Präteritum); låna ut = verleihen
löner|lön|Löhne, Gehälter (Plural)
lösning||Lösung
lösningar|lösning|Lösungen (Plural)
medgav|medge|gab zu (Präteritum)
medlemmar|medlem|Mitglieder (Plural)
meningsfullt|meningsfull|sinnvoll (t-Form)
ministern|minister|die Ministerin, der Minister
minnet|minne|das Gedächtnis, die Erinnerung
mobilen|mobil|das Handy
motorvägen|motorväg|die Autobahn
märks|märkas|merkt man, ist spürbar (Präsens)
månaderna|månad|die Monate
noga||genau, sorgfältig
nyfiken||neugierig
operationen|operation|die Operation
ordentligt|ordentlig|ordentlich, gründlich
politikerna|politiker|die Politiker
presenterade|presentera|stellte vor (Präteritum)
påpekade|påpeka|wies darauf hin (Präteritum)
påverkar|påverka|beeinflusst (Präsens)
radion|radio|das Radio
ramlade|ramla|fiel hin (Präteritum)
rapporten|rapport|der Bericht
reformen|reform|die Reform
renoveringen|renovering|die Renovierung
reseräkningar|reseräkning|Reisekostenabrechnungen (Plural)
resultat||Ergebnis, Ergebnisse
räcker|räcka|reicht (Präsens)
räknade|räkna|gezählt (Plural); hans dagar är räknade = seine Tage sind gezählt
sammanfattningen|sammanfattning|die Zusammenfassung
senaste||letzte; de senaste åren = die letzten Jahre
sjukskriven||krankgeschrieben
sjuttiotalet|sjuttiotal|die Siebzigerjahre
skickar|skicka|schickt (Präsens); skicka in = einreichen
skickas|skicka|geschickt werden (Passiv); skickas in = eingereicht werden
skillnad||Unterschied; till skillnad från = anders als
skolresultaten|skolresultat|die Schulergebnisse
skriv|skriva|schreib (Imperativ); skriv under = unterschreib
skönt|skön|schön, angenehm (t-Form)
slocknade|slockna|ging aus (Licht, Feuer – Präteritum)
sparar|spara|spart (Präsens)
spännande||spannend
stals|stjäla|wurde gestohlen (Passiv, Präteritum)
styrelsen|styrelse|der Vorstand
stängt|stänga|geschlossen (Supinum)
såld|sälja|verkauft
sålt|sälja|verkauft (Supinum)
sömnbrist||Schlafmangel
sönder||kaputt; gå sönder = kaputtgehen
tidningen|tidning|die Zeitung
tillbringar|tillbringa|verbringt (Präsens)
trygg||sicher, geborgen
tonåringar|tonåring|Teenager, Jugendliche (Plural)
träffats|träffas|sich getroffen (Supinum)
underskrivet|underskriven|unterschrieben (t-Form)
undrade|undra|fragte sich, wollte wissen (Präteritum)
utredningen|utredning|die Untersuchung
utrustning||Ausrüstung
utsläppen|utsläpp|die Emissionen, der Ausstoß
vaknar|vakna|wacht auf (Präsens)
varandra||einander
vars||dessen, deren
vd||Geschäftsführer, Geschäftsführerin (verkställande direktör)
visste|veta|wusste (Präteritum)
vårdcentraler|vårdcentral|Gesundheitszentren mit Hausärzten (Plural)
ändras|ändra|geändert werden (Passiv)
ångrat|ångra|bereut (Supinum)
ökat|öka|zugenommen, gestiegen (Supinum)
ökningen|ökning|der Anstieg, die Zunahme
akta||aufpassen; akta dig för = hüte dich vor
arter|art|Arten (Plural)
avgiften|avgift|die Gebühr
bakom||hinter
bar|bära|trug (Präteritum); bära in = hereintragen
besked||Bescheid, Auskunft
beställt|beställa|bestellt (Supinum)
biblioteket|bibliotek|die Bibliothek
bricka||Tablett (Servierbrett)
bygge||Bau, Bauvorhaben, Baustelle (ett-Wort)
bytt|byta|gewechselt (Supinum)
dans||Tanz
diskuterat|diskutera|diskutiert (Supinum)
finstilta|finstilt|das Kleingedruckte (det finstilta)
fjällen|fjäll|die Berge (das schwedische Fjäll)
fredagar|fredag|Freitage (Plural); på fredagar = freitags
frös|frysa|fror (Präteritum); sjön frös = der See fror zu
färdig||fertig
förluster|förlust|Niederlagen, Verluste (Plural)
försäkringsbolaget|försäkringsbolag|die Versicherung (Firma)
gardinen|gardin|der Vorhang, die Gardine
glidit|glida|geglitten (Supinum); glida in på en räkmacka = alles ohne Mühe bekommen
grunderna|grund|die Grundlagen
gröna|grön|grüne
guld||Gold
handduken|handduk|das Handtuch
hjulet|hjul|das Rad
hjälper|hjälpa|hilft (Präsens); hjälpa till = mithelfen
höjs|höja|wird erhöht (Passiv, Präsens)
hörnet|hörn|die Ecke
inställt|inställd|abgesagt, fällt aus (t-Form)
kaffet|kaffe|der Kaffee
kastade|kasta|warf (Präteritum)
käppar|käpp|Stöcke (Plural); sätta käppar i hjulet = Steine in den Weg legen
lappland||Lappland
leverantör||Lieferant
livet|liv|das Leben
lägen|läge|Lagen, Situationen (Plural)
lärde|lära|lernte (Präteritum); lära sig = lernen
lådor|låda|Kisten, Schachteln (Plural)
lördag||Samstag
magen|mage|der Bauch, der Magen
marknaden|marknad|der Markt
midnatt||Mitternacht
minsann||wirklich, bestimmt (betont)
mossen|mosse|das Moor
nattmössan|nattmössa|die Schlafmütze; prata i nattmössan = Unsinn reden
nyår||Neujahr
oavbrutet|oavbruten|ununterbrochen
orkidéer|orkidé|Orchideen (Plural)
packade|packa|packte (Präteritum)
parkering||Parken; Parkplatz
partierna|parti|die Parteien
patienter|patient|Patienten (Plural)
presentera||vorstellen, präsentieren
prognosen|prognos|die Prognose
pågått|pågå|angedauert, gelaufen (Supinum)
rad||Reihe; i rad = in Folge
rocken|rock|der Mantel (rock = Mantel, Jacke)
rusningstid||Hauptverkehrszeit
ryggmärgen|ryggmärg|das Rückenmark; det sitter i ryggmärgen = man hat es im Blut
räkmacka||Krabbenbrot; glida in på en räkmacka = alles ohne Mühe bekommen
räv||Fuchs; ha en räv bakom örat = es faustdick hinter den Ohren haben
sjutiden|sjutid|vid sjutiden = gegen sieben
skogar|skog|Wälder (Plural)
skåne||Schonen (Landschaft in Südschweden)
snöat|snöa|geschneit (Supinum)
svarade|svara|antwortete (Präteritum)
söndags||i söndags = letzten Sonntag
taget||i första taget = beim ersten Versuch, so schnell; lite i taget = nach und nach
taxi||Taxi
tjockt|tjock|dick (t-Form)
tjugonde|tjugo|zwanzigste; var tjugonde minut = alle zwanzig Minuten
torget|torg|der Platz, der Marktplatz
trädgården|trädgård|der Garten
tränaren|tränare|der Trainer
tyg||Stoff (Gewebe)
ugglor|uggla|Eulen (Plural); ana ugglor i mossen = Verdacht schöpfen
universitetet|universitet|die Universität
vintras||i vintras = letzten Winter
ån|å|der Bach, der Fluss; gå över ån efter vatten = es sich unnötig schwer machen
öka||steigen, zunehmen
ön|ö|die Insel
örat|öra|das Ohr
ösregna||in Strömen regnen
abonnemang||Abo, Abonnement (ett-Wort)
arena||Arena, Stadion
bestämd||beschlossen, festgelegt
biljettpriserna|biljettpris|die Fahrpreise, Ticketpreise
blommor|blomma|Blumen (Plural)
bokningssystemet|bokningssystem|das Buchungssystem
borrmaskin||Bohrmaschine
byn|by|das Dorf
dal||Tal
detaljer|detalj|Details, Einzelheiten (Plural)
dimma||Nebel
dygnet|dygn|der Tag (24 Stunden); dygnet runt = rund um die Uhr
finalen|final|das Finale
forskat|forska|geforscht (Supinum)
frimärken|frimärke|Briefmarken (Plural)
förklarat|förklara|erklärt (Supinum); förklara för någon = jemandem erklären
förlorade|förlora|verlor (Präteritum)
förrådet|förråd|der Abstellraum, das Lager
församlingshemmet|församlingshem|das Gemeindehaus
försenad||verspätet
gardinerna|gardin|die Vorhänge, die Gardinen
grannarnas|granne|der Nachbarn (Genitiv Plural)
grillfesten|grillfest|das Grillfest
gränsen|gräns|die Grenze
grönsaker|grönsak|Gemüse (Plural)
hantera||umgehen mit, handhaben
hantverkarna|hantverkare|die Handwerker
havsströmmar|havsström|Meeresströmungen (Plural)
hyresvärden|hyresvärd|der Vermieter
järnvägsstationen|järnvägsstation|der Bahnhof
kanelbullarna|kanelbulle|die Zimtschnecken
kollektivtrafiken|kollektivtrafik|der Nahverkehr, öffentliche Verkehrsmittel
konkurs||Konkurs; gå i konkurs = pleitegehen
kontraktet|kontrakt|der Vertrag
kurragömma||Verstecken (Spiel)
köket|kök|die Küche
kören|kör|der Chor
körkortet|körkort|der Führerschein
leveransen|leverans|die Lieferung
ljusblå||hellblau
luleå||Luleå (Stadt in Nordschweden)
medlemsavgiften|medlemsavgift|der Mitgliedsbeitrag
pendla||pendeln
reparationen|reparation|die Reparatur
repetera||proben; wiederholen
riktig||richtig, echt
servitrisen|servitris|die Kellnerin
situationen|situation|die Lage, die Situation
skatteregler|skatteregel|Steuerregeln (Plural)
skjuts||Mitfahrt; ha skjuts = mitgenommen werden
slippa||nicht müssen, verschont bleiben
sms||SMS
soffan|soffa|das Sofa
soporna|sopor|der Müll
sortera||sortieren; sortera sopor = Müll trennen
spela||spielen
surfplattan|surfplatta|das Tablet
sydda|sy|genäht (Plural und bestimmte Form)
taket|tak|das Dach; die Decke
uppkörningen|uppkörning|die Fahrprüfung
utomlands||im Ausland; ins Ausland
vandrarhemmet|vandrarhem|die Jugendherberge
varken||weder; varken … eller = weder … noch
vattenskadan|vattenskada|der Wasserschaden
vattna||gießen, bewässern
ärmar|ärm|Ärmel (Plural)
plats||Stelle, Ort, Sitzplatz; på plats = eingerichtet, vor Ort
fattar|fatta|verstehen, kapieren (umgangssprachlich)
kompis||der Kumpel, Freund (umgangssprachlich)
ned||hinunter, herunter (wie ner)
sade|säga|sagte (Präteritum, auch sa)
skära||schneiden; skära ner på = kürzen, einsparen
måndagen|måndag|der Montag (bestimmt); förra måndagen = letzten Montag
iväg||los, weg; åka iväg = losfahren
framme||angekommen, da; vara framme = ankommen
uppehåll||die Pause; utan uppehåll = ununterbrochen
prata||sprechen, reden
fixa||hinkriegen, erledigen (umgangssprachlich)
kolla||nachsehen, checken (umgangssprachlich)
hävda||behaupten
märka||merken, bemerken; det märks = man merkt es
köa||Schlange stehen, anstehen
funka||funktionieren, klappen (umgangssprachlich)
fundera||nachdenken, überlegen; fundera på = nachdenken über
passa||passen; passa sig = sich in Acht nehmen
plugga||lernen, büffeln (umgangssprachlich)
redovisa||darlegen, vorstellen
släcka||löschen, ausmachen (Licht)
slänga||wegwerfen
studera||studieren
trilla||hinfallen, purzeln
tänka||denken; tänka på = denken an
underteckna||unterschreiben
upptäcka||entdecken
ursäkta||entschuldigen; ursäkta! = Entschuldigung!; ursäkta sig = sich entschuldigen
överraska||überraschen
debattera||debattieren
besvara||beantworten
bruka||pflegen (etwas zu tun), gewöhnlich tun; jag brukade = ich habe früher immer
erkänna||zugeben, gestehen
finna||finden (gehoben); finna sig i = sich abfinden mit
fråga||fragen; Frage (en-Wort); ställa en fråga = eine Frage stellen
förvänta||erwarten; förvänta sig = erwarten
grunda||gründen
hugga||hauen, hacken; hugga ner = fällen
hyra||mieten; Miete (en-Wort)
intressera||interessieren; intressera sig för = sich interessieren für
misslyckas||scheitern, misslingen
minnas||sich erinnern
möta||treffen, begegnen
sopsortera||Müll trennen
spöregna||in Strömen regnen
ösa||schöpfen; det öser ner = es gießt in Strömen
återuppbygga||wieder aufbauen
avgå||abfahren (Zug); zurücktreten
befara||befürchten
begripa||begreifen, verstehen
bry||sich kümmern; bry sig om = sich kümmern um, sich interessieren für
framföra||vorbringen, äußern
påstå||behaupten; det påstås = es heißt
dua||duzen
gripa||greifen; festnehmen
stjäla||stehlen
anta||annehmen; verabschieden (Gesetz)
överlåta||überlassen, übertragen
inställd||abgesagt, ausgefallen
slutsåld||ausverkauft
slutsålda|slutsåld|ausverkauft (Plural)
tvungen||gezwungen; vara tvungen att = müssen
tvungna|tvungen|gezwungen (Plural); vara tvungna att = müssen
bortrest||verreist
bortresta|bortrest|verreist (Plural)
färdiga|färdig|fertig (Plural und bestimmte Form)
lätta|lätt|leicht (Plural und bestimmte Form)
halvt|halv|halb (bei ett-Wörtern)
möjlig||möglich
möjligt|möjlig|möglich (bei ett-Wörtern)
sann||wahr
sant|sann|wahr (bei ett-Wörtern)
uppenbar||offensichtlich
uppenbart|uppenbar|offensichtlich (bei ett-Wörtern)
noggrann||gründlich, sorgfältig
noggrant|noggrann|gründlich, sorgfältig (Adverb)
rejäl||ordentlich, kräftig
rejält|rejäl|ordentlich, kräftig (Adverb); sitta rejält i klistret = ganz schön in der Klemme sitzen
begriplig||verständlich
begripligt|begriplig|verständlich (bei ett-Wörtern)
ansvaret|ansvar|die Verantwortung
arbete||Arbeit (ett-Wort)
arbetet|arbete|die Arbeit
bion|bio|das Kino
bostadskris||Wohnungskrise (en-Wort)
bostadskrisen|bostadskris|die Wohnungskrise
buller||Lärm (ett-Wort)
bullret|buller|der Lärm
city||Innenstadt (en-Wort)
eftermiddan|eftermiddag|der Nachmittag (gesprochen für eftermiddagen)
fjäll||Fjäll, Berg (ett-Wort, Plural gleich)
fuktskada||Feuchtigkeitsschaden (en-Wort)
fuktskadan|fuktskada|der Feuchtigkeitsschaden
försäkring||Versicherung (en-Wort)
försäkringen|försäkring|die Versicherung
förövare||Täter (en-Wort)
förövaren|förövare|der Täter
godkännande||Zustimmung, Genehmigung (ett-Wort)
gym||Fitnessstudio (ett-Wort)
gårdar|gård|Höfe
husse||Herrchen (en-Wort)
husses|husse|des Herrchens
hyrorna|hyra|die Mieten
innergård||Innenhof (en-Wort)
innergården|innergård|der Innenhof
innerstan|innerstad|die Innenstadt (gesprochen für innerstaden)
kappa||Mantel (en-Wort)
kappan|kappa|der Mantel
lärarbrist||Lehrermangel (en-Wort)
lärarbristen|lärarbrist|der Lehrermangel
medarbetare||Mitarbeiter (en-Wort)
mening||Satz; Meinung; Sinn, Absicht (en-Wort); enligt min mening = meiner Meinung nach; det är meningen att = es ist beabsichtigt, dass
namnen|namn|die Namen
norrskenet|norrsken|das Nordlicht
oljan|olja|das Öl
oväder||Unwetter (ett-Wort)
ovädret|oväder|das Unwetter
pappas|pappa|Papas (Genitiv)
patient||Patient (en-Wort)
patienterna|patient|die Patienten
pensionär||Rentner (en-Wort)
press||Presse; Druck (en-Wort)
pressen|press|die Presse; der Druck
resultaten|resultat|die Ergebnisse
ränta||Zins (en-Wort)
räntorna|ränta|die Zinsen
styrelse||Vorstand (en-Wort)
styrelsens|styrelse|des Vorstands
syskonen|syskon|die Geschwister
sömn||Schlaf (en-Wort)
telefon||Telefon (en-Wort)
telefonen|telefon|das Telefon
trappa||Treppe (en-Wort); en trappa upp = ein Stockwerk höher
val||Wahl (ett-Wort); Wal (en-Wort)
åsikter|åsikt|Meinungen
förmögenhet||Vermögen (en-Wort)
1950-talet|1950-tal|die 1950er-Jahre
adjö||auf Wiedersehen; säga adjö = sich verabschieden
allteftersom||in dem Maße, wie; je mehr
allting||alles
allvarlig||ernst
antagligen||wahrscheinlich
därmed||damit
endast||nur
far||Vater (en-Wort)
farväl||Lebewohl; ta farväl = Abschied nehmen
förmodligen||vermutlich
genast||sofort
ifjol||letztes Jahr
illa||schlecht; vara illa ute = schlimm dran sein
ja||ja
kl||Uhr (Abkürzung für klockan); kl. sex = um sechs Uhr
kul||lustig; schön, toll
lyckligtvis||glücklicherweise
lydig||gehorsam
uppmärksam||aufmerksam
möjligen||möglicherweise
mor||Mutter (en-Wort)
närvarande||anwesend; för närvarande = zurzeit
någonting||etwas
osäker||unsicher
ständigt||ständig, dauernd
varann||einander
varsågod||bitte (beim Anbieten); varsågod och kom in = komm bitte herein
vore||wäre (Konjunktiv von vara)
beklaga||bedauern; beklaga sig = sich beklagen
irritera||ärgern, irritieren
källsortera||Müll trennen
tillkomma||hinzukommen (Gebühr, Kosten)
extraknäcka||nebenher jobben
hämta||holen; hämta upp = abholen
parkera||parken
ärva||erben
informera||informieren
oroa||beunruhigen; oroa sig = sich Sorgen machen
finansiera||finanzieren
vänja||gewöhnen; vänja sig vid = sich gewöhnen an
dyka||tauchen; dyka upp = auftauchen
översvämma||überschwemmen
lösa||lösen (Verb); auch Plural von lös = lose, frei: springa lösa = frei herumlaufen
fack||Fach; Gewerkschaft (ett-Wort)
facket|fack|die Gewerkschaft; das Fach
strejk||Streik (en-Wort)
arbetsgivare||Arbeitgeber (en-Wort)
arbetsgivarna|arbetsgivare|die Arbeitgeber
bud||Angebot, Gebot (ett-Wort); Bote
erbjudande||Angebot (ett-Wort)
parkeringsplats||Parkplatz (en-Wort)
sjukhus||Krankenhaus (ett-Wort)
sjukhuset|sjukhus|das Krankenhaus
överhuvudtaget||überhaupt
alls||überhaupt; inte alls = gar nicht
huvud||Kopf (ett-Wort); över huvud taget = überhaupt
jäkt||Hektik, Hetze (ett-Wort)
jäktet|jäkt|die Hektik
stressen|stress|der Stress
undersökning||Untersuchung; Umfrage (en-Wort)
undersökningen|undersökning|die Untersuchung, die Umfrage
unga|ung|jung (Plural und bestimmte Form); många unga = viele junge Leute
tidning||Zeitung (en-Wort)
tidningar|tidning|Zeitungen
enkät||Umfrage, Fragebogen (en-Wort)
enkäten|enkät|die Umfrage
sopor||Müll, Abfall (Plural); sortera sopor = Müll trennen
löneförhandling||Lohnverhandlung (en-Wort)
löneförhandlingarna|löneförhandling|die Lohnverhandlungen
återigen||wieder, noch einmal
kritiken|kritik|die Kritik
faktura||Rechnung (en-Wort)
fakturan|faktura|die Rechnung
påminnelseavgift||Mahngebühr (en-Wort)
demonstration||Demonstration (en-Wort)
demonstrationen|demonstration|die Demonstration
stödet|stöd|die Unterstützung
studier||Studium (Plural)
studierna|studier|das Studium
familjs|familj|der Familie (Genitiv)
familjens|familj|der Familie (Genitiv, bestimmt)
vägkant||Straßenrand (en-Wort)
vägkanten|vägkant|der Straßenrand
bärgningsbil||Abschleppwagen (en-Wort)
bärgningsbilen|bärgningsbil|der Abschleppwagen
bärgare||Abschleppdienst (en-Wort)
bärgaren|bärgare|der Abschleppdienst
giltig||gültig
giltigt|giltig|gültig (bei ett-Wörtern)
kommunfullmäktige||Gemeinderat, Stadtrat (Parlament der Gemeinde)
mammas|mamma|Mamas (Genitiv)
källare||Keller (en-Wort)
källaren|källare|der Keller
kvarteret|kvarter|das Viertel
stadsdel||Stadtteil (en-Wort)
stadsdelen|stadsdel|der Stadtteil
nervös||nervös
presentation||Präsentation, Vortrag (en-Wort)
föredrag||Vortrag (ett-Wort)
arbetslös||arbeitslos
arbetslösa|arbetslös|arbeitslos (Plural)
sushi||Sushi (en-Wort)
morföräldrar||Großeltern (Eltern der Mutter)
farföräldrar||Großeltern (Eltern des Vaters)
dalarna||Dalarna (Landschaft in Mittelschweden)
ström||Strom (en-Wort)
strömmen|ström|der Strom; strömmen gick = der Strom fiel aus
strömavbrott||Stromausfall (ett-Wort)
ordförande||Vorsitzender (en-Wort)
ordföranden|ordförande|der Vorsitzende
sammanträde||Sitzung (ett-Wort)
sammanträdet|sammanträde|die Sitzung
hjärtinfarkt||Herzinfarkt (en-Wort)
rökning||Rauchen (en-Wort)
rökningen|rökning|das Rauchen
sist||zuletzt; als Letzter; till sist = schließlich
hälft||Hälfte (en-Wort)
hälften|hälft|die Hälfte
halva|halv|halb (bestimmte Form); halva personalen = die halbe Belegschaft
arbetskamrat||Arbeitskollege (en-Wort)
spis||Herd (en-Wort)
spisen|spis|der Herd
skadan|skada|der Schaden
prov||Prüfung, Klassenarbeit; Probe (ett-Wort)
proven|prov|die Klassenarbeiten, die Prüfungen
skrivning||Klassenarbeit, Klausur (en-Wort)
skrivningarna|skrivning|die Klassenarbeiten
feber||Fieber (en-Wort)
dottern|dotter|die Tochter
fält||Feld (ett-Wort, Plural gleich)
grannen|granne|der Nachbar
trottoar||Gehweg, Bürgersteig (en-Wort)
trottoaren|trottoar|der Gehweg
föräldrars|föräldrar|der Eltern (Genitiv)
sommarstuga||Sommerhaus, Ferienhaus (en-Wort)
sommarhus||Sommerhaus (ett-Wort)
laptop||Laptop (en-Wort)
dataläcka||Datenleck, Datenpanne (en-Wort)
dataläckan|dataläcka|die Datenpanne
dataintrång||Hackerangriff, unbefugter Zugriff auf Daten (ett-Wort)
dataintrånget|dataintrång|der Hackerangriff
skyldigt|skyldig|schuldig; vara skyldig att = verpflichtet sein (bei ett-Wörtern)
oroliga|orolig|besorgt (Plural)
åratal||Jahre; på åratal = seit Jahren
extrajobb||Nebenjob (ett-Wort)
deltidsjobb||Teilzeitjob (ett-Wort)
bussnät||Busnetz (ett-Wort)
spelare||Spieler (en-Wort)
spelarna|spelare|die Spieler
segern|seger|der Sieg
fans||Fans (Plural)
vinsten|vinst|der Gewinn, der Sieg
supportrar|supporter|Fans, Anhänger
nedskärning||Kürzung (en-Wort)
nedskärningarna|nedskärning|die Kürzungen
besparing||Einsparung (en-Wort)
besparingarna|besparing|die Einsparungen
väderprognos||Wettervorhersage (en-Wort)
väderprognosen|väderprognos|die Wettervorhersage
sak||Sache, Ding (en-Wort)
saken|sak|die Sache
lugn||ruhig; Ruhe; i lugn och ro = in aller Ruhe
ro||Ruhe; i lugn och ro = in aller Ruhe
bokning||Buchung, Reservierung (en-Wort)
byggarbete||Bauarbeiten (ett-Wort)
byggarbetet|byggarbete|die Bauarbeiten
bygget|bygge|der Bau
misstänkte|misstänkt|der Verdächtige (bestimmte Form, männlich)
misstänkta|misstänkt|der, die Verdächtige (bestimmte Form); verdächtig (Plural)
brottsplats||Tatort (en-Wort)
brottsplatsen|brottsplats|der Tatort
tillverkare||Hersteller (en-Wort)
tillverkaren|tillverkare|der Hersteller
testa||testen, ausprobieren
produkt||Produkt (en-Wort)
produkten|produkt|das Produkt
bransch||Branche (en-Wort)
reklambyrå||Werbeagentur (en-Wort)
reklambyrån|reklambyrå|die Werbeagentur
vaktmästare||Hausmeister (en-Wort)
vaktmästaren|vaktmästare|der Hausmeister
fastighetsskötare||Hausmeister (en-Wort)
fastighetsskötaren|fastighetsskötare|der Hausmeister
ventilation||Lüftung (en-Wort)
ventilationen|ventilation|die Lüftung
elcykel||E-Bike, Elektrofahrrad (en-Wort)
inse||einsehen, erkennen
förhandla||verhandeln
elpris||Strompreis (ett-Wort)
elpriserna|elpris|die Strompreise
södra||südlich, Süd- (södra Sverige = Südschweden)
kraftigare|kraftig|stärker (Komparativ)
detaljplan||Bebauungsplan (en-Wort)
detaljplanen|detaljplan|der Bebauungsplan
tystnad||Stille, Schweigen (en-Wort)
tystnaden|tystnad|die Stille
lugnet|lugn|die Ruhe
rök||Rauch (en-Wort)
röken|rök|der Rauch
elden|eld|das Feuer
branden|brand|der Brand
sprida||verbreiten; sprida sig = sich ausbreiten
kandidat||Kandidat (en-Wort)
kandidaterna|kandidat|die Kandidaten
äldreomsorg||Altenpflege (en-Wort)
äldreomsorgen|äldreomsorg|die Altenpflege
äldrevård||Altenpflege (en-Wort)
äldrevården|äldrevård|die Altenpflege
skaffa||anschaffen, sich besorgen
lådcykel||Lastenrad (en-Wort)
brandkår||Feuerwehr (en-Wort)
brandkåren|brandkår|die Feuerwehr
rasa||einstürzen
räddningstjänst||Rettungsdienst, Feuerwehr (en-Wort)
räddningstjänsten|räddningstjänst|der Rettungsdienst, die Feuerwehr
störta||stürzen; störta in = einstürzen
konserthus||Konzerthaus (ett-Wort)
konserthuset|konserthus|das Konzerthaus
inviga||einweihen, eröffnen
ort||Ort, Ortschaft (en-Wort)
orten|ort|der Ort
matpris||Lebensmittelpreis (ett-Wort)
matpriserna|matpris|die Lebensmittelpreise
lågpriskedja||Discounter, Billigkette (en-Wort)
lågpriskedjor|lågpriskedja|Discounter, Billigketten
lågprisbutik||Discounter, Billigladen (en-Wort)
lågprisbutiker|lågprisbutik|Discounter, Billigläden
fritidsgård||Jugendzentrum, Jugendtreff (en-Wort)
fritidsgården|fritidsgård|das Jugendzentrum
anlägga||anlegen; anlägga en brand = einen Brand legen
handledare||Betreuer (Studium), Ausbilder (en-Wort)
forskargrupp||Forschungsgruppe (en-Wort)
konferensen|konferens|die Konferenz
konstnären|konstnär|der Künstler
tavla||Bild, Gemälde; Tafel (en-Wort)
tavlor|tavla|Bilder, Gemälde
målning||Gemälde, Malerei (en-Wort)
målningar|målning|Gemälde
befordra||befördern (im Beruf)
avdelningschef||Abteilungsleiter (en-Wort)
husbil||Wohnmobil (en-Wort)
norrlandskust||Küste Norrlands (en-Wort)
norrlandskusten|norrlandskust|die Küste Norrlands
bostadsrättsförening||Wohnungsgenossenschaft, Eigentümergemeinschaft (en-Wort)
bostadsrättsföreningar|bostadsrättsförening|Wohnungsgenossenschaften
avgift||Gebühr, Beitrag (en-Wort)
avgifterna|avgift|die Gebühren
månadsavgift||Monatsgebühr, Hausgeld (en-Wort)
månadsavgifterna|månadsavgift|die Monatsgebühren
elektriker||Elektriker (en-Wort)
elektrikern|elektriker|der Elektriker
pensionsreform||Rentenreform (en-Wort)
pensionsreformen|pensionsreform|die Rentenreform
surdegsbröd||Sauerteigbrot (ett-Wort)
baka||backen
försäkringskassa||Sozialversicherungskasse (en-Wort)
försäkringskassan|försäkringskassa|die Sozialversicherung (Försäkringskassan, schwedische Behörde)
sjukpenning||Krankengeld (en-Wort)
sjukpenningen|sjukpenning|das Krankengeld
avstängd||gesperrt; abgeschaltet
snöa||schneien
allra||aller- (verstärkt den Superlativ); för allra första gången = zum allerersten Mal
journalisten|journalist|der Journalist, die Journalistin
obekväm||unbequem, unangenehm
besvärlig||lästig, schwierig, unangenehm
kvällarna|kväll|die Abende; på kvällarna = abends
löftet|löfte|das Versprechen
klippa||schneiden (mit der Schere, Haare, Gras)
hår||Haar (ett-Wort)
håret|hår|das Haar
rörande||rührend; betreffend
bröllopsmiddag||Hochzeitsessen (en-Wort)
bröllopsmiddagen|bröllopsmiddag|das Hochzeitsessen
gripande||ergreifend, bewegend
förneka||leugnen, bestreiten
neka||verweigern, ablehnen; neka till = bestreiten
begå||begehen; begå ett brott = ein Verbrechen begehen
debattartikel||Meinungsbeitrag, Debattenartikel (en-Wort)
debattinlägg||Debattenbeitrag (ett-Wort)
team||Team (ett-Wort)
teamet|team|das Team
grupp||Gruppe (en-Wort)
gruppen|grupp|die Gruppe
förhandlingar|förhandling|Verhandlungen (Plural)
förhandlingserfarenhet||Verhandlungserfahrung (en-Wort)
kärnkraft||Atomkraft, Kernkraft (en-Wort)
kärnkraftsfråga||Atomkraftfrage (en-Wort)
kärnkraftsfrågan|kärnkraftsfråga|die Atomkraftfrage
atomkraft||Atomkraft (en-Wort, üblicher ist kärnkraft)
atomkraftsfråga||Atomkraftfrage (en-Wort)
atomkraftsfrågan|atomkraftsfråga|die Atomkraftfrage
budgetförslag||Haushaltsentwurf (ett-Wort)
skogskant||Waldrand (en-Wort)
skogskanten|skogskant|der Waldrand
skogsbryn||Waldrand (ett-Wort)
skogsbrynet|skogsbryn|der Waldrand
vidta||ergreifen (Maßnahmen); vidta åtgärder = Maßnahmen ergreifen
åtgärd||Maßnahme (en-Wort)
åtgärder|åtgärd|Maßnahmen (Plural)
ökande||zunehmend, steigend
trafik||Verkehr (en-Wort)
trafiken|trafik|der Verkehr
växande||wachsend
års|år|des Jahres (Genitiv); vid trettio års ålder = im Alter von dreißig Jahren
tumme||Daumen (en-Wort)
tummarna|tumme|die Daumen; hålla tummarna = die Daumen drücken
intervju||Interview, Vorstellungsgespräch (en-Wort)
intervjun|intervju|das Interview, das Vorstellungsgespräch
anställningsintervju||Vorstellungsgespräch (en-Wort)
anställningsintervjun|anställningsintervju|das Vorstellungsgespräch
jobbintervju||Vorstellungsgespräch (en-Wort)
jobbintervjun|jobbintervju|das Vorstellungsgespräch
världsrekord||Weltrekord (ett-Wort)
världsrekordet|världsrekord|der Weltrekord
maraton||Marathon (ett-Wort)
förhastad||voreilig, übereilt
förhastade|förhastad|voreilig (Plural und bestimmte Form)
slutsats||Schluss, Schlussfolgerung (en-Wort)
slutsatser|slutsats|Schlüsse, Schlussfolgerungen (Plural)
studie||Studie (en-Wort)
studien|studie|die Studie
snabba|snabb|schnell (Plural und bestimmte Form)
utifrån||ausgehend von; von außen
expert||Experte, Expertin (en-Wort)
experterna|expert|die Experten
viruset|virus|das Virus
utgöra||darstellen, bilden; utgöra ett hot = eine Gefahr darstellen
framställa||herstellen; darstellen, schildern
försening||Verspätung, Verzögerung (en-Wort)
förseningarna|försening|die Verspätungen, die Verzögerungen
avhandling||Doktorarbeit, Abhandlung (en-Wort)
paus||Pause (en-Wort)
rast||Pause (en-Wort)
duka||decken (den Tisch); duka av = abräumen
sås||Soße (en-Wort)
såsen|sås|die Soße
färdigt|färdig|fertig (bei ett-Wörtern); göra färdigt = fertig machen
täcka||bedecken, zudecken
upphov||Ursprung (ett-Wort); ge upphov till = auslösen, verursachen
livlig||lebhaft
diskussion||Diskussion (en-Wort)
tillfälle||Gelegenheit; Mal (ett-Wort)
tillfället|tillfälle|die Gelegenheit; ta tillfället i akt = die Gelegenheit nutzen
akt||Akt; ta tillfället i akt = die Gelegenheit nutzen
löneförhöjning||Gehaltserhöhung (en-Wort)
slutändan||i slutändan = letzten Endes, am Ende
protokoll||Protokoll (ett-Wort)
protokollet|protokoll|das Protokoll
policy||Richtlinie, Policy (en-Wort)
policyn|policy|die Richtlinie
riktlinje||Richtlinie (en-Wort)
riktlinjerna|riktlinje|die Richtlinien
pianist||Pianist, Pianistin (en-Wort)
pianisten|pianist|der Pianist, die Pianistin
intryck||Eindruck (ett-Wort)
jury||Jury (en-Wort)
juryn|jury|die Jury
domare||Richter, Richterin; Schiedsrichter (en-Wort)
domarna|domare|die Richter; die Jury (bei einem Wettbewerb)
institutet|institut|das Institut
bedriva||betreiben; bedriva forskning = Forschung betreiben
hav||Meer (ett-Wort)
havets|hav|des Meeres (Genitiv)
ekosystem||Ökosystem (ett-Wort)
forska||forschen
olyckan|olycka|der Unfall, das Unglück
inge||einflößen (gehoben); inge förtroende = Vertrauen einflößen
förtroende||Vertrauen (ett-Wort)
doktor||Doktor; Arzt, Ärztin (en-Wort)
doktorn|doktor|der Doktor, der Arzt
grunden|grund|der Grund, die Grundlage; lägga grunden för = den Grundstein legen für
vaccin||Impfstoff (ett-Wort)
vaccinet|vaccin|der Impfstoff
larm||Alarm (ett-Wort); slå larm = Alarm schlagen
larma||alarmieren, Alarm schlagen
röklukt||Rauchgeruch (en-Wort)
trapphus||Treppenhaus (ett-Wort)
trapphuset|trapphus|das Treppenhaus
tvätta||waschen
spanska||Spanisch (Sprache); Spanierin
portugisiska||Portugiesisch (Sprache); Portugiesin
grönsak||Gemüse (en-Wort)
grönsakerna|grönsak|das Gemüse (die Gemüsesorten)
bit||Stück (en-Wort); skära i bitar = in Stücke schneiden
bitar|bit|Stücke (Plural)
tills||bis (Konjunktion: vänta tills jag kommer); umgangssprachlich auch vor Zeitangaben: tills i morgon, tills slutet av mars
skynda||eilen; skynda sig = sich beeilen
bete||sich benehmen (bete sig); bete sig = sich benehmen, sich verhalten
frysa||frieren; einfrieren
te||Tee (ett-Wort)
annars||sonst, andernfalls
antingen||entweder; antingen … eller = entweder … oder
sammanslagning||Fusion, Zusammenlegung (en-Wort)
sammanslagningen|sammanslagning|die Fusion, die Zusammenlegung
fusion||Fusion (en-Wort)
fusionen|fusion|die Fusion
snuset|snus|der Snus
vapenexport||Waffenexport (en-Wort)
vapenexporten|vapenexport|der Waffenexport
snus||Snus, Lutschtabak (en-Wort)
snusa||Snus nehmen
kräftskiva||Krebsessen (Fest im August, en-Wort)
kräftskivan|kräftskiva|das Krebsessen
fiol||Geige (en-Wort)
infrastruktur||Infrastruktur (en-Wort)
infrastrukturen|infrastruktur|die Infrastruktur
skärgård||Schären, Schärengarten (en-Wort)
skärgården|skärgård|die Schären
årsmöte||Jahresversammlung (ett-Wort)
årsmötet|årsmöte|die Jahresversammlung
misslyckad||gescheitert, misslungen
misslyckade|misslyckad|gescheitert (Plural und bestimmte Form)
uppkörning||praktische Fahrprüfung (en-Wort)
uppkörningar|uppkörning|Fahrprüfungen (Plural)
tunnelbanebygge||U-Bahn-Bau (ett-Wort)
tunnelbanebygget|tunnelbanebygge|der U-Bahn-Bau
viking||Wikinger (en-Wort)
vikingarnas|viking|der Wikinger (Genitiv Plural)
handelsväg||Handelsweg (en-Wort)
handelsvägar|handelsväg|Handelswege (Plural)
bedrägerimål||Betrugsprozess (ett-Wort)
bedrägerimålet|bedrägerimål|der Betrugsprozess
skolbibliotek||Schulbibliothek (ett-Wort)
skolbiblioteket|skolbibliotek|die Schulbibliothek
termos||Thermoskanne (en-Wort)
termosen|termos|die Thermoskanne
rörmokare||Klempner, Installateur (en-Wort)
rörmokaren|rörmokare|der Klempner
avtalsrörelse||Tarifrunde (en-Wort)
avtalsrörelsen|avtalsrörelse|die Tarifrunde
styrelsemöte||Vorstandssitzung (ett-Wort)
festlokal||Festsaal (en-Wort)
bostadsrätt||Eigentumswohnung (mit Nutzungsrecht in einer Genossenschaft, en-Wort)
totalförstörd||völlig zerstört; bilen är totalförstörd = das Auto hat einen Totalschaden
kort||kurz; Karte (ett-Wort)
svärfar||Schwiegervater (en-Wort)
nattuggla||Nachteule (en-Wort)
sömnlös||schlaflos
godmorgon||guten Morgen (auch getrennt: god morgon)
morrn||Morgen! (umgangssprachlicher Gruß)
pigg||munter, wach, fit
hallå||hallo
tjena||hallo (umgangssprachlich)
kvällspass||Abendeinheit; Abendschicht (ett-Wort)
välkommen||willkommen; välkommen åter = willkommen zurück
åter||wieder, zurück
snygg||hübsch, schick, gut aussehend
snyggt|snygg|hübsch, schick (bei ett-Wörtern); snyggt jobbat! = gut gemacht!
skön||schön, angenehm, gemütlich
lillördag||Mittwoch, „kleiner Samstag“, an dem man sich abends etwas gönnt (en-Wort)
lördagskväll||Samstagabend (en-Wort)
semmeldags||Zeit für Semlor (Hefebrötchen mit Mandelmasse und Sahne, am Fettisdagen)
våffeldags||Zeit für Waffeln (am Våffeldagen, 25. März)
kanelbulle||Zimtschnecke (en-Wort)
mårtensgås||Martinsgans (en-Wort)
advent||Advent (en-Wort); trevlig advent! = schönen Advent!
lillejulafton||23. Dezember, „kleiner Heiligabend“
fortsättning||Fortsetzung (en-Wort); god fortsättning! = Gruß zwischen den Jahren: weiterhin schöne Feiertage!
tisdag||Dienstag (en-Wort)
onsdag||Mittwoch (en-Wort)
januari||Januar
april||April
felfri||fehlerfrei
felfritt|felfri|fehlerfrei (bei ett-Wörtern); felfritt! = fehlerfrei!
klockren||glasklar, perfekt (wörtlich: glockenrein)
klockrent|klockren|glasklar, perfekt (bei ett-Wörtern); klockrent! = perfekt!
framåt||vorwärts; det går framåt = es geht voran
okej||okay, in Ordnung
kämpa||kämpfen
kämpat|kämpa|gekämpft (Supinum); bra kämpat! = gut gekämpft!
lotto||Lotto (ett-Wort); vinna på lotto = im Lotto gewinnen
serie||Serie (en-Wort), auch Fernsehserie
vardag||Alltag; Werktag (en-Wort); i vardagen = im Alltag
vardagen|vardag|der Alltag (bestimmte Form); i vardagen = im Alltag
favoritplats||Lieblingsort (en-Wort)
missöde||Missgeschick (ett-Wort); vara med om ett missöde = ein Missgeschick erleben
favoriträtt||Lieblingsgericht (en-Wort)
humör||Laune (ett-Wort); på dåligt humör = schlecht gelaunt
sådant|sådan|solches (bei ett-Wörtern); i sådant väder = bei solchem Wetter
konsert||Konzert (en-Wort)
match||Spiel, Match (en-Wort)
förändras||sich verändern
förändrats|förändras|sich verändert (Supinum)
arbetsdag||Arbeitstag (en-Wort)
hittegodsavdelning||Fundbüro (en-Wort)
hittegodsavdelningen|hittegodsavdelning|das Fundbüro (bestimmte Form)
foto||Foto (ett-Wort)
osynlig||unsichtbar
frukost||Frühstück (en-Wort); till frukost = zum Frühstück
packa||packen
årstid||Jahreszeit (en-Wort)
bäst|bra|am besten; tycka bäst om = am liebsten mögen
recension||Rezension, Besprechung (en-Wort)
sveavägen||Sveavägen (Hauptstraße in Stockholm)
tunnelgatan||Tunnelgatan (Straße in Stockholm)
malmskillnadsgatan||Malmskillnadsgatan (Straße in Stockholm)
rådmansgatan||Rådmansgatan (Straße und U-Bahn-Station in Stockholm)
hötorget||Hötorget (Platz und U-Bahn-Station in Stockholm)
rosenbad||Rosenbad (Sitz der schwedischen Regierung in Stockholm)
sabbatsberg||Sabbatsberg (Stadtteil in Stockholm, früher Krankenhaus)
sabbatsbergs|sabbatsberg|Sabbatsbergs (Genitiv); Sabbatsbergs sjukhus = Krankenhaus Sabbatsberg
stockholms|stockholm|Stockholms (Genitiv); Stockholms stadshus = Stockholmer Rathaus
fredrik||Fredrik (Vorname)
fredriks|fredrik|Fredriks (Genitiv); Adolf Fredriks kyrka = Adolf-Fredrik-Kirche
grand||Grand (Name eines Kinos)
mozart||Mozart (Komponist)
lisbet||Lisbet (Vorname)
mårten||Mårten (Vorname)
ingvar||Ingvar (Vorname)
carlsson||Carlsson (Familienname)
holmér||Holmér (Familienname)
christer||Christer (Vorname)
pettersson||Pettersson (Familienname)
krister||Krister (Vorname)
petersson||Petersson (Familienname)
engström||Engström (Familienname)
lennart||Lennart (Vorname)
guné||Guné (Familienname)
skandia||Skandia (Versicherungsgesellschaft)
skandiamannen||der „Skandia-Mann“ (Beiname von Stig Engström)
pkk||PKK (kurdische Arbeiterpartei)
pkk-spåret||die PKK-Spur
33-åringen||der 33-Jährige (so nannten die Zeitungen den ersten Verdächtigen)
33-årig||33-jährig
statsminister||Ministerpräsident, Regierungschef (en-Wort)
statsministern|statsminister|der Ministerpräsident (bestimmte Form)
statsministerns|statsminister|des Ministerpräsidenten (Genitiv)
ihjäl||zu Tode; skjuta ihjäl = erschießen
skott||Schuss (ett-Wort)
skotten|skott|die Schüsse (bestimmte Form Plural)
spåret|spår|die Spur, das Gleis (bestimmte Form)
spåren|spår|die Spuren (bestimmte Form Plural)
fredagskväll||Freitagabend (en-Wort)
fredagskvällen|fredagskväll|der Freitagabend (bestimmte Form)
flickvän||Freundin, Partnerin (en-Wort)
biograf||Kino (en-Wort); gå på bio = ins Kino gehen
biografen|biograf|das Kino (bestimmte Form)
livvakt||Leibwächter (en-Wort)
livvakter|livvakt|Leibwächter (Plural)
skydd||Schutz (ett-Wort)
strax||gleich, kurz; strax efter = kurz nach
tunnelbana||U-Bahn (en-Wort)
tunnelbanan|tunnelbana|die U-Bahn (bestimmte Form)
sonen|son|der Sohn (bestimmte Form)
kassa||Kasse (en-Wort)
kassan|kassa|die Kasse (bestimmte Form)
regissör||Regisseur (en-Wort)
opera||Oper (en-Wort)
stund||Weile, Moment (en-Wort); en stund = eine Weile; i sista stund = im letzten Moment
söderut||nach Süden
skyltfönster||Schaufenster (ett-Wort)
östra||östlich, Ost-; den östra sidan = die Ostseite
gående|gå|gehend; komma gående = herangegangen kommen
mannen|man|der Mann (bestimmte Form)
revolver||Revolver (en-Wort)
rygg||Rücken (en-Wort)
ryggen|rygg|der Rücken (bestimmte Form); i ryggen = in den Rücken
kula||Kugel (en-Wort)
kulan|kula|die Kugel (bestimmte Form)
uppför||hinauf; uppför trapporna = die Treppe hinauf
trapporna|trappa|die Treppen (bestimmte Form Plural)
sekund||Sekunde (en-Wort)
sekunder|sekund|Sekunden (Plural)
taxichaufför||Taxifahrer (en-Wort)
ropa||rufen; ropa ut = ausrufen, durchgeben
taxiradio||Taxifunk (en-Wort)
taxiradion|taxiradio|der Taxifunk (bestimmte Form)
närhet||Nähe (en-Wort)
närheten|närhet|die Nähe (bestimmte Form); i närheten = in der Nähe
hjälpa||helfen
polisbil||Polizeiauto (en-Wort)
ambulans||Krankenwagen (en-Wort)
råka||geraten; råka göra något = zufällig etwas tun
rädda||retten
lördagen|lördag|der Samstag (bestimmte Form); natten till lördagen = die Nacht zum Samstag
förklara||erklären; förklaras död = für tot erklärt werden
död||tot; Tod (en-Wort)
dö||sterben
vice||stellvertretend, Vize-; vice statsminister = stellvertretender Ministerpräsident
regeringskansli||Regierungskanzlei (ett-Wort)
regeringskansliet|regeringskansli|die Regierungskanzlei (bestimmte Form)
nyhet||Nachricht, Neuigkeit (en-Wort)
nyheten|nyhet|die Nachricht (bestimmte Form)
presskonferens||Pressekonferenz (en-Wort)
gråta||weinen
länspolismästare||Polizeichef einer Provinz (en-Wort)
länspolismästaren|länspolismästare|der Polizeichef (bestimmte Form)
hundratals||Hunderte; hundratals poliser = Hunderte von Polizisten
poliser|polis|Polizisten (Plural)
fallet|fall|der Fall (bestimmte Form)
tips||Tipp, Hinweis (ett-Wort, Plural tips)
fantombild||Phantombild (en-Wort)
vittne||Zeuge, Zeugin (ett-Wort)
vittnet|vittne|der Zeuge (bestimmte Form)
mördare||Mörder (en-Wort)
mördaren|mördare|der Mörder (bestimmte Form)
högerextrem||rechtsextrem
högerextrema|högerextrem|rechtsextrem (Plural, bestimmte Form); i högerextrema kretsar = in rechtsextremen Kreisen
krets||Kreis (en-Wort)
kretsar|krets|Kreise (Plural)
fientlig||feindselig; fientlig mot någon = jemandem feindlich gesinnt
kalla||nennen; rufen; als Adjektiv: kalt (Plural und bestimmte Form von kall)
tidningarna|tidning|die Zeitungen (bestimmte Form Plural)
minnesceremoni||Gedenkfeier (en-Wort)
sorgetåg||Trauerzug (ett-Wort)
sorgetåget|sorgetåg|der Trauerzug (bestimmte Form)
begrava||begraben
kyrkogård||Friedhof, Kirchhof (en-Wort)
platsen|plats|der Ort, die Stelle (bestimmte Form)
släppa||loslassen; släppa fri = freilassen
bevis||Beweis (ett-Wort)
bevisen|bevis|die Beweise (bestimmte Form Plural)
bevisning||Beweislage, Beweise (en-Wort)
bevisningen|bevisning|die Beweislage (bestimmte Form)
svag||schwach
svaga|svag|schwach (Plural, bestimmte Form)
åklagare||Staatsanwalt, Staatsanwältin (en-Wort)
åklagaren|åklagare|der Staatsanwalt (bestimmte Form)
åklagarna|åklagare|die Staatsanwälte (bestimmte Form Plural)
chefsåklagare||Chefankläger (en-Wort)
överåklagare||Oberstaatsanwalt (en-Wort)
okänd||unbekannt
misstänka||verdächtigen
planera||planen
kurdisk||kurdisch
terroristisk||terroristisch
stämpla||abstempeln; stämpla som = brandmarken als
teori||Theorie (en-Wort)
hämnas||sich rächen
terroriststämpel||Terroristenstempel, Einstufung als Terrororganisation (en-Wort)
terroriststämpeln|terroriststämpel|die Einstufung als Terrororganisation (bestimmte Form)
övertygad||überzeugt
övertygade|övertygad|überzeugt (Plural)
tunn||dünn
tunna|tunn|dünn (Plural); tunna bevis = dünne Beweise
tjugotal||etwa zwanzig; ett tjugotal = rund zwanzig
kurd||Kurde, Kurdin (en-Wort)
kurder|kurd|Kurden (Plural)
razzia||Razzia (en-Wort)
rubrik||Schlagzeile, Überschrift (en-Wort)
rubriker|rubrik|Schlagzeilen (Plural)
förhör||Verhör (ett-Wort)
förhören|förhör|die Verhöre (bestimmte Form Plural)
konflikten|konflikt|der Konflikt (bestimmte Form)
medla||vermitteln
kontrollera||kontrollieren, prüfen
polischef||Polizeichef (en-Wort)
polischefen|polischef|der Polizeichef (bestimmte Form)
rättegång||Gerichtsverfahren, Prozess (en-Wort)
rättegången|rättegång|der Prozess (bestimmte Form)
rikta||richten; rikta in sig på = sich konzentrieren auf
droger|drog|Drogen (Plural)
döma||verurteilen
dråp||Totschlag (ett-Wort)
bekant||bekannt; Bekannte(r) (en-Wort)
bekanta|bekant|Bekannte (Plural)
vittneskonfrontation||Gegenüberstellung (en-Wort)
oskyldig||unschuldig
vapen||Waffe (ett-Wort)
tingsrätt||Amtsgericht, erste Instanz (en-Wort)
livstid||Lebenszeit (en-Wort); livstids fängelse = lebenslange Haft
livstids|livstid|lebenslang (Genitiv); livstids fängelse = lebenslange Haft
fängelse||Gefängnis (ett-Wort)
överklaga||Berufung einlegen
hovrätt||Berufungsgericht, zweite Instanz (en-Wort)
hovrätten|hovrätt|das Berufungsgericht (bestimmte Form)
mordvapen||Tatwaffe, Mordwaffe (ett-Wort)
mordvapnet|mordvapen|die Tatwaffe (bestimmte Form)
motiv||Motiv (ett-Wort)
saker|sak|Sachen, Dinge (Plural)
lita||vertrauen; lita på någon = jemandem vertrauen
vittnesmål||Zeugenaussage (ett-Wort)
frikänna||freisprechen
skadestånd||Schadenersatz, Entschädigung (ett-Wort)
häkte||Untersuchungshaft (ett-Wort)
häktet|häkte|die Untersuchungshaft (bestimmte Form)
ingenstans||nirgends, nirgendwo
mordutredning||Mordermittlung (en-Wort)
mordutredningen|mordutredning|die Mordermittlung (bestimmte Form)
kontor||Büro (ett-Wort)
åtala||anklagen
direkta|direkt|direkt (Plural)
erkännande||Geständnis (ett-Wort)
granska||prüfen, untersuchen
gärningsman||Täter (en-Wort)
utredning||Ermittlung, Untersuchung (en-Wort)
hörn||Ecke (ett-Wort)
räcka||reichen; genügen
undra||sich fragen
försäkringsbolag||Versicherungsgesellschaft (ett-Wort)
portugal||Portugal
utlysa||ausrufen, ausschreiben; utlysa landssorg = Staatstrauer ausrufen
landssorg||Staatstrauer (en-Wort)
gäster|gäst|Gäste (Plural)
synas||zu sehen sein, sich zeigen
skaka||schütteln, erschüttern
skandal||Skandal (en-Wort)
förläggare||Verleger (en-Wort)
förläggaren|förläggare|der Verleger (bestimmte Form)
ebbe||Ebbe (Vorname)
hemlig||geheim
justitieminister||Justizminister, Justizministerin (en-Wort)
justitieministern|justitieminister|die Justizministerin, der Justizminister (bestimmte Form)
anna-greta||Anna-Greta (Vorname)
leijon||Leijon (Familienname)
aino||Aino (finnischer Vorname)
kära|kär|liebe, lieber (Anrede im Brief: Kära …)
er||Sie (höflich), ihr, euch; Ihr, euer
era|er|Ihre, eure (Plural)
okända|okänd|unbekannte (bestimmte Form, Plural)
fröken||Fräulein; in der Schule: Lehrerin
holm||Holm (Nachname)
ljust||hell (ett-Form von ljus = hell)
katter|katt|Katzen
veikko||Veikko (finnischer Vorname)
front||Front (en-Wort)
fronten|front|die Front
norrut||nach Norden
torneå||Torneå (finnisch Tornio, Grenzstadt in Finnland)
haparanda||Haparanda (Grenzstadt in Schweden)
lotta||Lotta, Mitglied der Lottakåren (freiwilliges Frauenkorps)
lottor|lotta|Lottas (Frauen der Lottakåren)
farlig||gefährlich
minorna||die Minen (Seeminen)
lapp||Zettel (en-Wort)
lappen|lapp|der Zettel
hals||Hals (en-Wort); om halsen = um den Hals
halsen|hals|der Hals; om halsen = um den Hals
nummer||Nummer (ett-Wort)
strumpa||Strumpf (en-Wort)
strumpor|strumpa|Strümpfe
docka||Puppe (en-Wort)
fotografi||Foto, Fotografie (ett-Wort)
fotografiet|fotografi|das Foto
snälla|snäll|nette (Plural); als Bitte: bitte
sång||Lied, Gesang (en-Wort)
sånger|sång|Lieder
hälsning||Gruß (en-Wort)
hälsningar|hälsning|Grüße; många hälsningar = viele Grüße
aili||Aili (finnischer Vorname)
virtanen||Virtanen (finnischer Nachname)
greta||Greta (Vorname)
lindqvist||Lindqvist (Nachname)
olle||Olle (Vorname)
karantän||Quarantäne (en-Wort)
äiti||finnisch: Mama
mjölk||Milch (en-Wort)
missan||Missan (Name einer Katze)
lova||versprechen
låta||lassen
ungar||Junge (von Tieren), Kinder; unge = Kind, Junges
bomb||Bombe (en-Wort)
bomber|bomb|Bomben
kram||Umarmung (en-Wort); kram från … = Umarmung von … (Briefschluss)
ps||PS (Nachschrift im Brief)
bombnätterna||die Bombennächte (bombnatt = Bombennacht)
saknad||Sehnsucht, Vermissen (en-Wort); auch: vermisst (sakna)
saknaden|saknad|die Sehnsucht, das Vermissen
orden|ord|die Wörter
tystna||verstummen, still werden
vapnen|vapen|die Waffen
vapenstillestånd||Waffenstillstand (ett-Wort)
vapenstilleståndet|vapenstillestånd|der Waffenstillstand
moskva||Moskau
mager||mager, dünn
glädje||Freude (en-Wort)
ärlig||ehrlich
gömma||verstecken; gömma sig = sich verstecken
lada||Scheune (en-Wort)
ladan|lada|die Scheune
adoptera||adoptieren
vägg||Wand (en-Wort)
väggen|vägg|die Wand
mamman|mamma|die Mama, die Mutter
kaj||Kai (en-Wort)
kajen|kaj|der Kai
båten|båt|das Boot, das Schiff
främling||Fremder (en-Wort)
främlings|främling|eines Fremden
svåra|svår|schwierige (bestimmte Form, Plural)
sömnen|sömn|der Schlaf; i sömnen = im Schlaf
hyvää||finnisch: hyvää yötä = gute Nacht
yötä||finnisch: hyvää yötä = gute Nacht
gräns||Grenze (en-Wort)
åt||für, zu (skriva åt någon = für jemanden schreiben); auch: aß (äta)
lärt|lära|gelernt (har lärt sig), gelehrt (Supinum, mit har)
beredskap||Bereitschaft (en-Wort); beredskapen 1939–1945 = die Kriegsbereitschaft Schwedens
beredskapen|beredskap|die Bereitschaft
oberörd||unberührt
oberört|oberörd|unberührt (ett-Form)
järnväg||Eisenbahn (en-Wort)
järnvägen|järnväg|die Eisenbahn
strand||Strand (en-Wort)
stränderna|strand|die Strände
stranden|strand|der Strand
olika||verschieden, unterschiedlich
sven||Sven (Vorname)
kompani||Kompanie (ett-Wort)
läger||Lager (ett-Wort)
lägret|läger|das Lager
lägren|läger|die Lager
gran||Fichte (en-Wort)
granarna|gran|die Fichten
tisdagsmorgonen||der Dienstagmorgen
tyskland||Deutschland
strida||kämpfen
inkallelseorder||Einberufungsbefehl (en-Wort)
tält||Zelt (ett-Wort)
aning||Ahnung (en-Wort); ingen aning = keine Ahnung
vems||wessen
flykting||Flüchtling (en-Wort)
flyktingar|flykting|Flüchtlinge
ryggsäck||Rucksack (en-Wort)
norges||Norwegens (Genitiv von Norge)
norrman||Norweger (en-Wort)
norrmännen|norrman|die Norweger
trötta|trött|müde (Plural, bestimmte Form)
löjtnant||Leutnant (en-Wort)
löjtnanten|löjtnant|der Leutnant
beredd||bereit, vorbereitet
beredda|beredd|bereit (Plural)
berett|beredd|bereit (ett-Form)
tysk||deutsch; Deutscher (en-Wort)
tyskarna|tysk|die Deutschen
biljett||Fahrkarte (en-Wort)
biljetter|biljett|Fahrkarten
fraktsedel||Frachtbrief (en-Wort)
fraktsedlar|fraktsedel|Frachtbriefe
tidtabell||Fahrplan (en-Wort)
soldat||Soldat (en-Wort)
soldater|soldat|Soldaten
soldaterna|soldat|die Soldaten
permission||Heimaturlaub (von Soldaten) (en-Wort)
permittent||Soldat auf Heimaturlaub (en-Wort)
permittenter|permittent|Soldaten auf Heimaturlaub
vagn||Wagen, Waggon (en-Wort)
vagnar|vagn|Wagen, Waggons
division||Division (en-Wort)
diskussioner|diskussion|Diskussionen
vinka||winken
tysta|tyst|still, schweigend (Plural)
arm||Arm (en-Wort); med armarna i kors = mit verschränkten Armen
armar|arm|Arme
armarna|arm|die Arme
kors||Kreuz (ett-Wort); i kors = verschränkt; Röda korset = das Rote Kreuz
korset|kors|das Kreuz
korsen|kors|die Kreuze
korsets|kors|des Kreuzes; Röda korsets = des Roten Kreuzes
biljettlucka||Fahrkartenschalter (en-Wort)
biljettluckan|biljettlucka|der Fahrkartenschalter
elsa||Elsa (Vorname)
göteborgs||Göteborgs (Genitiv von Göteborg)
handels-||Handels- (Göteborgs Handels- och Sjöfartstidning = Zeitung in Göteborg)
sjöfartstidning||Schifffahrtszeitung (im Namen Göteborgs Handels- och Sjöfartstidning)
chefredaktör||Chefredakteur (en-Wort)
torgny||Torgny (Vorname)
segerstedt||Segerstedt (Torgny Segerstedt, 1876–1945, Chefredakteur in Göteborg)
segerstedts|segerstedt|Segerstedts
hitler||Hitler
herr||Herr
förolämpning||Beleidigung (en-Wort)
hermann||Hermann (Vorname)
göring||Göring (Hermann Göring, NS-Politiker)
rasande||rasend, wütend
nazism||Nazismus (en-Wort)
nazismen|nazism|der Nazismus
reta||reizen, ärgern
slott||Schloss (ett-Wort)
slottet|slott|das Schloss
censur||Zensur (en-Wort)
ordet|ord|das Wort
beslagta||beschlagnahmen
transportförbud||Transportverbot (ett-Wort)
redaktion||Redaktion (en-Wort)
redaktionen|redaktion|die Redaktion
diskutera||diskutieren
spårvagn||Straßenbahn (en-Wort)
spårvagnen|spårvagn|die Straßenbahn
affisch||Plakat (en-Wort)
affischen|affisch|das Plakat
affischer|affisch|Plakate
blågul||blau-gelb
blågula|blågul|blau-gelbe (bestimmte Form)
tiger||Tiger (en-Wort); auch: schweigt (tiga)
tigern|tiger|der Tiger
meningen|mening|der Sinn, die Absicht
spion||Spion (en-Wort)
spioner|spion|Spione
rykten|rykte|Gerüchte
jude||Jude (en-Wort)
judar|jude|Juden
judarna|jude|die Juden
hemsk||schrecklich
hemskt|hemsk|schrecklich (ett-Form)
artikel||Artikel (en-Wort)
sund||Sund, Meerenge (ett-Wort)
sundet|sund|der Sund (hier: der Öresund)
fiskare||Fischer (en-Wort)
fiskeläge||Fischerdorf (ett-Wort)
öresund||Öresund (Meerenge zwischen Schweden und Dänemark)
ockuperad||besetzt (von einer fremden Macht)
ockuperat|ockuperad|besetzt (ett-Form)
båtarna|båt|die Boote
fiskebåt||Fischerboot (en-Wort)
fiskebåtar|fiskebåt|Fischerboote
mammors|mamma|der Mütter (Genitiv Plural)
filt||Decke (en-Wort)
filtar|filt|Decken
soppa||Suppe (en-Wort)
förlora||verlieren
märkvärdig||bemerkenswert
märkvärdigt|märkvärdig|Besonderes (ett-Form); inget märkvärdigt = nichts Besonderes
motor||Motor (en-Wort)
motorer|motor|Motoren
varning||Warnung (en-Wort)
varningar|varning|Warnungen
överallt||überall
vitmålad||weiß gestrichen
flagga||Fahne, Flagge (en-Wort)
flaggan|flagga|die Fahne
flygare||Flieger, Pilot (en-Wort)
flygarna|flygare|die Flieger
vilka|vilken|welche (Plural); vilka de är = wer sie sind
norra||nördlich, Nord-
vägarna|väg|die Straßen, die Wege
trasiga|trasig|kaputte (Plural)
greve||Graf (en-Wort)
folke||Folke (Vorname)
bernadotte||Bernadotte (Folke Bernadotte, 1895–1948, Schwedisches Rotes Kreuz)
heinrich||Heinrich (Vorname)
himmler||Himmler (Heinrich Himmler, Chef der SS)
ss||SS (Schutzstaffel)
fånge||Gefangener, Häftling (en-Wort)
fångar|fånge|Gefangene, Häftlinge
kvinnoläger||Frauenlager (ett-Wort)
kvinnolägret|kvinnoläger|das Frauenlager
ravensbrück||Ravensbrück (Konzentrationslager für Frauen nördlich von Berlin)
magra|mager|magere (Plural)
kolonn||Kolonne (en-Wort)
kolonnerna|kolonn|die Kolonnen
beskjuten||beschossen
överleva||überleben
färja||Fähre (en-Wort)
färjan|färja|die Fähre
köpenhamn||Kopenhagen
sjuksköterska||Krankenschwester (en-Wort)
sjuksköterskor|sjuksköterska|Krankenschwestern
lakan||Laken, Bettlaken (ett-Wort)
nicka||nicken
hjälte||Held (en-Wort)
ansikte||Gesicht (ett-Wort)
ansiktena|ansikte|die Gesichter
kapitulera||kapitulieren
kungsgatan||Kungsgatan (Straße in Stockholm)
konfetti||Konfetti (en-Wort)
krama||umarmen
kramas|krama|sich umarmen
jubla||jubeln
järnmalm||Eisenerz (en-Wort)
tillräcklig||ausreichend
tillräckligt|tillräcklig|genug, ausreichend (ett-Form)
vifta||schwenken, winken
bussarna|buss|die Busse
sidorna|sida|die Seiten
glada|glad|froh (Plural)
satt|sitta|saß (Präteritum von sitta); auch: gesetzt (Supinum von sätta)
hårda|hård|harte (Plural, bestimmte Form)
hvad||alte Schreibung (vor 1906) für vad: was
hvem||alte Schreibung (vor 1906) für vem: wer
hvit||alte Schreibung (vor 1906) für vit: weiß
lefva||alte Schreibung (vor 1906) für leva: leben
godt||alte Schreibung (vor 1906) für gott: gut
hen||geschlechtsneutrales Pronomen: er oder sie (seit 2015 im Wörterbuch der Akademie)
generation||Generation (en-Wort)
generationer|generation|Generationen
still||still, ruhig; stå still = stillstehen
tilltala||anreden
ordlista||Wörterbuch, Wortliste (en-Wort)
ordlistan|ordlista|das Wörterbuch
elin||Elin (Vorname)
elins|elin|Elins
byskola||Dorfschule (en-Wort)
byskolan|byskola|die Dorfschule
tavlan|tavla|die Tafel
sudda||radieren, wischen; sudda ut = wegwischen
bokstav||Buchstabe (en-Wort)
bokstaven|bokstav|der Buchstabe
bokstäver|bokstav|Buchstaben
mormors|mormor|der Großmutter (Genitiv)
psalmbok||Gesangbuch (en-Wort)
likadant||gleich, genauso
ecklesiastikministern||der Kultusminister (für Schule und Kirche)
fridtjuv||Fridtjuv (Vorname: Fridtjuv Berg, 1851–1916, Kultusminister)
regler|regel|Regeln
v-ljud||v-Laut (ett-Wort)
v||der Buchstabe v
logisk||logisch
logiskt|logisk|logisch (ett-Form)
naken||nackt
naket|naken|nackt (ett-Form)
stavningsukasen||der „Rechtschreib-Ukas“ (Spottname der Reform von 1906)
därpå||darauf; året därpå = im Jahr darauf
köksbord||Küchentisch (ett-Wort)
köksbordet|köksbord|der Küchentisch
läxa||Hausaufgabe (en-Wort)
marginal||Rand (einer Seite) (en-Wort)
marginalen|marginal|der Rand
rita||zeichnen
ensamt|ensam|allein, einsam (ett-Form)
gösta||Gösta (Vorname)
göstas|gösta|Göstas
direktör||Direktor (en-Wort)
direktören|direktör|der Direktor
oartig||unhöflich
oartigt|oartig|unhöflich (ett-Form)
otänkbar||undenkbar
otänkbart|otänkbar|undenkbar (ett-Form)
rexed||Rexed (Bror Rexed, 1914–2002, Mediziner)
medicinalstyrelsen||das Medizinalamt (Gesundheitsbehörde, bis 1968)
välkomsttal||Willkommensrede (ett-Wort)
förnamn||Vorname (ett-Wort)
galen||verrückt
kollegan|kollega|der Kollege, die Kollegin
berit||Berit (Vorname)
modig||mutig
holmgren||Holmgren (Nachname)
harkla||räuspern; harkla sig = sich räuspern
stickning||Strickzeug; das Stricken (en-Wort)
stickningen|stickning|das Strickzeug
ohyfsad||unhöflich, ungehobelt
ohyfsat|ohyfsad|unhöflich (ett-Form)
respekt||Respekt (en-Wort)
titel||Titel (en-Wort)
titlar|titel|Titel (Plural)
le||lächeln
arga|arg|wütend (Plural)
stavning||Rechtschreibung (en-Wort)
stavningen|stavning|die Rechtschreibung
huvudspråk||Hauptsprache (ett-Wort)
huvudspråket|huvudspråk|die Hauptsprache
invandrare||Einwanderer (en-Wort)
språklag||Sprachgesetz (en-Wort)
språklagen|språklag|das Sprachgesetz
klassrum||Klassenzimmer (ett-Wort)
klassrummet|klassrum|das Klassenzimmer
amina||Amina (Vorname)
somalia||Somalia
jorge||Jorge (Vorname)
chile||Chile
hevin||Hevin (Vorname)
irak||Irak
skydda||schützen
teckenspråk||Gebärdensprache (ett-Wort)
teckenspråket|teckenspråk|die Gebärdensprache
längst||am längsten; ganz; längst upp = ganz oben; längst ner = ganz unten; längst in = ganz hinten
likna||ähneln
kurdiska||Kurdisch
möjlighet||Möglichkeit (en-Wort)
utveckla||entwickeln
middag||Abendessen; Mittag (en-Wort)
lyssna||zuhören
love||Love (schwedischer Vorname)
marias|maria|Marias
yngsta|ung|jüngste (bestimmte Form)
akademiens||der Akademie; Svenska Akademiens ordlista = Wörterbuch der Schwedischen Akademie
upplaga||Auflage, Ausgabe (en-Wort)
fjortonde||vierzehnte
pronomen||Pronomen (ett-Wort)
pronomenet|pronomen|das Pronomen
exempel||Beispiel (ett-Wort); till exempel = zum Beispiel
praktiskt|praktisk|praktisch (ett-Form)
skåp||Schrank (ett-Wort)
skrivbok||Schreibheft (en-Wort)
mörkblå||dunkelblau
mörkblått|mörkblå|dunkelblau (ett-Form)
omslag||Umschlag (ett-Wort)
snirklig||verschnörkelt
snirkliga|snirklig|verschnörkelte (Plural, bestimmte Form)
gammelmormor||Urgroßmutter (Mutter der Großmutter mütterlicherseits) (en-Wort)
bläddra||blättern
handstil||Handschrift (en-Wort)
ritat|rita|gezeichnet (Supinum)
h:et|h|das h (der Buchstabe)
berg||Berg (ett-Wort); auch Nachname (Fridtjuv Berg)
fackförening||Gewerkschaft (en-Wort)
fackföreningen|fackförening|die Gewerkschaft
renoveringsarbete||Renovierungsarbeit (ett-Wort)
renoveringsarbeten|renoveringsarbete|Renovierungsarbeiten
oväsen||Lärm, Krach (ett-Wort)
oväsendet|oväsen|der Lärm, der Krach
haverera||eine Panne haben; verunglücken
havererade|haverera|hatte eine Panne; verunglückte (haverera)
varsitt|varsin|je ein, jeder ein eigenes (vor ett-Wörtern)
varsin||je ein, jeder ein eigener (vor en-Wörtern)
stationsbyggnad||Bahnhofsgebäude (en-Wort)
stationsbyggnaden|stationsbyggnad|das Bahnhofsgebäude
bergen|berg|die Berge (Plural); auch die Stadt Bergen in Norwegen
leg||Ausweis (ett-Wort), umgangssprachlich, kurz für legitimation
betald|betald|bezahlt
arbetskamraten|arbetskamrat|der Arbeitskollege, die Arbeitskollegin
såna|sån|solche (umgangssprachlich)
minusgrader|minusgrad|Minusgrade, Grad unter null
minusgrad||Minusgrad (en-Wort)
låter|låta|klingt; lässt (det låter bra = das klingt gut)
stava||buchstabieren, schreiben (Rechtschreibung)
reform||Reform (en-Wort)
avsluta||beenden, abschließen
långsamt|långsam|langsam (Adverb)
långsam||langsam
ljud||Ton, Laut, Geräusch (ett-Wort); utan ljud = ohne Ton
försöket|försök|der Versuch
nedan||unten (im Text), weiter unten
ordning||Ordnung, Reihenfolge (en-Wort); i rätt ordning = in der richtigen Reihenfolge
punkt||Punkt (en-Wort)
mellanslag||Leerzeichen (ett-Wort)
kolon||Doppelpunkt (ett-Wort)
grundform||Grundform (en-Wort)
form||Form (en-Wort)
plural||Plural, Mehrzahl (en-Wort)
ordagrant||wörtlich, Wort für Wort
ordagrann|ordagrann|wörtlich
mönster||Muster (ett-Wort)
uttryck||Ausdruck (ett-Wort)
dagsverke||Tagwerk, Arbeit eines Tages (ett-Wort)
dagsverket|dagsverke|das Tagwerk
omgång||Runde, Durchgang (en-Wort)
omgången|omgång|die Runde
kvinnan|kvinna|die Frau
barnmorska||Hebamme (en-Wort)
skälla||bellen; skälla på = ausschimpfen
kofta||Strickjacke (en-Wort)
koftan|kofta|die Strickjacke
stickade|sticka|strickte (Präteritum)
stickat|sticka|gestrickt (Supinum)
kaféet|kafé|das Café
caféet|café|das Café
oftast|ofta|meistens, am häufigsten
sommarens|sommar|des Sommers (Genitiv)
varmaste|varm|wärmste (Superlativ)
hetaste|het|heißeste (Superlativ)
publicera||veröffentlichen
utsätta||aussetzen; utsättas för = ausgesetzt sein
hat||Hass (ett-Wort)
hata||hassen
nät||Netz (ett-Wort)
nätet|nät|das Netz; på nätet = im Netz, online
simhall||Schwimmhalle, Hallenbad (en-Wort)
simhallen|simhall|die Schwimmhalle, das Hallenbad
badhus||Hallenbad (ett-Wort)
badhuset|badhus|das Hallenbad
uppröra||empören, aufbringen
barnfamiljer|barnfamilj|Familien mit Kindern (Plural)
skuld||Schuld (en-Wort)
skulder|skuld|Schulden (Plural)
skulderna|skuld|die Schulden (Plural)
ämne||Thema; Fach; Stoff (ett-Wort)
tema||Motto, Leitmotiv; auch Thema einer Reihe oder Ausstellung (ett-Wort)
separera||sich trennen; trennen
stabilitet||Stabilität (en-Wort)
trygghet||Geborgenheit, Sicherheit (en-Wort)
kirurg||Chirurg, Chirurgin (en-Wort)
kirurgen|kirurg|der Chirurg, die Chirurgin
tacka||danken; ha någon att tacka för = jemandem etwas verdanken
pensionerad||pensioniert, im Ruhestand
piano||Klavier (ett-Wort)
söka||suchen; sich bewerben (söka en tjänst = sich um eine Stelle bewerben)
misstro||misstrauen
förvåna||überraschen, wundern
lugna|lugn|ruhig (Plural)
människorna|människa|die Menschen
via||über, per; via mejl = per Mail
tjänsten|tjänst|die Stelle; der Dienst
varav||wovon, von denen; tio sökande, varav tre = zehn Bewerber, davon drei
skattepengarna|skattepengar|die Steuergelder (Plural)
spendera||ausgeben (Geld); verbringen (Zeit)
barndom||Kindheit (en-Wort)
varpå||worauf, woraufhin
sal||Saal (en-Wort)
salen|sal|der Saal
vattenskada||Wasserschaden (en-Wort)
bråka||streiten; Ärger machen
gräla||streiten, sich zanken
löjlig||lächerlich
löjligt|löjlig|lächerlich (ett-Form)
byggande||das Bauen, der Bau (ett-Wort)
ifrån||von, aus (betont, oft am Satzende: flytt ifrån = geflohen aus)
sanning||Wahrheit (en-Wort)
sanningen|sanning|die Wahrheit
tiga||schweigen
stödja||stützen, unterstützen; stödja sig på = sich stützen auf
stödjer|stödja|stützen (Präsens, Nebenform von stöder)
experter|expert|Experten (Plural)
dessa||diese (Plural)
läkemedel||Medikament, Arzneimittel (ett-Wort, auch Plural)
läkemedlen|läkemedel|die Medikamente (Plural)
medicin||Medizin, Medikament (en-Wort)
medicinerna|medicin|die Medikamente (Plural)
avstå||verzichten; avstå från = verzichten auf
undvika||vermeiden
härifrån||von hier; en timme härifrån = eine Stunde von hier
skatt||Steuer; auch: Schatz (en-Wort)
skatten|skatt|die Steuer; auch: der Schatz
krögare||Gastwirt, Gastwirtin (en-Wort)
krögaren|krögare|der Gastwirt, die Gastwirtin
krog||Kneipe, Restaurant (en-Wort)
sextioåring||Sechzigjähriger, Sechzigjährige (en-Wort)
upprörd||aufgebracht, aufgeregt
strängaste|sträng|strengste (Superlativ)
nyheter|nyhet|Nachrichten (Plural)
plattform||Plattform (en-Wort)
plattformen|plattform|die Plattform
falsk||falsch
falska|falsk|falsche (bestimmte Form, Plural)
desinformation||Desinformation (en-Wort)
desinformationen|desinformation|die Desinformation
deckare||Krimi (en-Wort)
deckaren|deckare|der Krimi
ända||bis; ända till = bis ganz zu, bis zum
förorten|förort|der Vorort
flytande||fließend; flüssig
uppväxt||Aufwachsen, Kindheit und Jugend (en-Wort)
fastighetsägare||Hausbesitzer, Hausbesitzerin (en-Wort)
fastighetsägaren|fastighetsägare|der Hausbesitzer, die Hausbesitzerin
målningen|målning|das Gemälde
schäfer||Schäferhund (en-Wort)
frisersalong||Friseursalon (en-Wort)
ordförråd||Wortschatz (ett-Wort)
rikare|rik|reicher (Komparativ)
dokumentär||Dokumentarfilm, Doku (en-Wort)
dokumentären|dokumentär|die Doku, der Dokumentarfilm
jordbävning||Erdbeben (en-Wort)
jordbävningen|jordbävning|das Erdbeben
bokförlag||Buchverlag (ett-Wort)
bokförlaget|bokförlag|der Buchverlag
orkester||Orchester (en-Wort)
orkestern|orkester|das Orchester
öva||üben; öva på = üben, proben
elavbrott||Stromausfall (ett-Wort)
tunnel||Tunnel (en-Wort)
tunneln|tunnel|der Tunnel
kosta||kosten
miljard||Milliarde (en-Wort)
miljarder|miljard|Milliarden (Plural)
utredare||Ermittler, Ermittlerin (en-Wort, auch Plural)
utredarna|utredare|die Ermittler (Plural)
skogsbrand||Waldbrand (en-Wort)
skogsbranden|skogsbrand|der Waldbrand
favorit||Favorit, Favoritin (en-Wort)
favoriten|favorit|der Favorit, die Favoritin
fastboende||ständige Einwohner (auch Plural)
svärson||Schwiegersohn (en-Wort)
ambulanshelikopter||Rettungshubschrauber (en-Wort)
mattlärare||Mathelehrer, Mathelehrerin (en-Wort)
mattläraren|mattlärare|der Mathelehrer, die Mathelehrerin
matteläraren|mattlärare|der Mathelehrer, die Mathelehrerin
nyhetssajt||Nachrichtenseite (en-Wort)
dödsbädd||Sterbebett (en-Wort)
farfar||Opa (Vater des Vaters)
morfar||Opa (Vater der Mutter)
radhuset|radhus|das Reihenhaus
intill||nebenan, daneben; intill något = direkt neben etwas
brudgum||Bräutigam (en-Wort)
brudgummen|brudgum|der Bräutigam
arbetsrum||Arbeitszimmer, Büro (ett-Wort)
flyttbil||Umzugswagen (en-Wort)
flyttbilen|flyttbil|der Umzugswagen
fjällsjö||Bergsee (en-Wort)
fjällsjöar|fjällsjö|Bergseen (Plural)
bergsjö||Bergsee (en-Wort)
bergsjöar|bergsjö|Bergseen (Plural)
kulturminister||Kulturminister, Kulturministerin (en-Wort)
kulturministern|kulturminister|der Kulturminister, die Kulturministerin
klimatforskare||Klimaforscher, Klimaforscherin (en-Wort, auch Plural)
efternamn||Nachname (ett-Wort)
efternamnet|efternamn|der Nachname
skämt||Witz, Scherz (ett-Wort)
rättvis||gerecht
rättvisaste|rättvis|gerechteste (Superlativ)
spåra||aufspüren, verfolgen; spåra ur = entgleisen, aus dem Ruder laufen
spårade|spåra|spårade ur = entgleiste, lief aus dem Ruder (Präteritum); spürte auf
urarta||ausarten, aus dem Ruder laufen
överstyr||gå överstyr = aus dem Ruder laufen, schiefgehen
styr|styra|steuert; gå över styr = aus dem Ruder laufen (wie gå överstyr)
totalt||völlig, total
troligtvis||wahrscheinlich
dessvärre||leider (gehoben)
speciellt||besonders, speziell
fullständigt||völlig, vollständig
avböja||ablehnen (höflich), ausschlagen
tillträda||antreten (eine Stelle, ein Amt); tillträda en tjänst = eine Stelle antreten
anställning||Anstellung, Stelle (en-Wort)
stranda||stranden; scheitern (Verhandlungen)
tandemprogram||Tandemprogramm (Sprachpartnerschaft, ett-Wort)
skokartong||Schuhkarton (en-Wort)
skokartongen|skokartong|der Schuhkarton
vykort||Postkarte, Ansichtskarte (ett-Wort); Postkarten
a||A.: Anfangsbuchstabe (hier: von Acke)
a:s|a|A.s (Genitiv: A:s band = A.s Band)
skridskor|skridsko|Schlittschuhe
vinden|vind|der Wind; auch: der Dachboden (uppe på vinden = oben auf dem Dachboden)
vårstäda||Frühjahrsputz machen
campingstolar|campingstol|Campingstühle
balkongmöblerna|balkongmöbel|die Balkonmöbel
arvika||Arvika (Stadt in Värmland)
dansbanan|dansbana|der Tanzboden (Tanzfläche im Freien)
kometerna|komet|die Kometen (hier: Name der Band)
band||Band (Musikgruppe, ett-Wort); auch: Band, Bänder
bandet|band|die Band (Musikgruppe)
kortet|kort|die Karte (Postkarte)
rackstadmuseet||Rackstadmuseum (Kunstmuseum bei Arvika)
gustaf||Gustaf (Vorname)
fjæstad||Gustaf Fjæstad (1868–1948), Maler, bekannt für Winterbilder
racken||Racken (See bei Arvika)
målade|måla|malte (Präteritum)
frost||Frost, Raureif (en-Wort)
gräs||Gras (ett-Wort)
gräset|gräs|das Gras; klippa gräset = Rasen mähen
brädorna|bräda|die Bretter
höstrusket||das Herbstschmuddelwetter
örebro||Örebro (Stadt in Mittelschweden)
stadsbiblioteket|stadsbibliotek|die Stadtbibliothek
annonserna|annons|die Anzeigen
acke||Acke (Vorname, Kurzform von Axel)
ackes|acke|Ackes (Genitiv)
lind||Lind (Nachname); en lind = eine Linde
saxofon||Saxofon (en-Wort)
saxofonen|saxofon|das Saxofon
saxofonist||Saxofonist (en-Wort)
sax||Sax (kurz für Saxofon)
svartån||Svartån (Fluss durch Örebro)
mikrofilmsläsaren|mikrofilmsläsare|das Mikrofilm-Lesegerät
varmt|varm|warm (t-Form); det var varmt = es war warm
smattrade|smattra|prasselte (Präteritum)
falun||Falun (Stadt in Dalarna, Kupferbergwerk)
nere||unten; långt nere = tief unten
koppargruvan|koppargruva|das Kupferbergwerk
singel||Single (Schallplatte, en-Wort)
b-sidan|b-sida|die B-Seite (einer Single)
birgit||Birgit (Vorname)
värmde|värma|wärmte (Präteritum); värma sig = sich aufwärmen
skivaffär||Plattenladen (en-Wort)
loppis||Flohmarkt (umgangssprachlich, en-Wort)
skivor|skiva|Schallplatten; Scheiben
högtalaren|högtalare|der Lautsprecher
anders||Anders (Vorname)
zorn||Anders Zorn (1860–1920), Maler aus Mora
zorns|zorn|Zorns (Genitiv)
skivspelare||Plattenspieler (en-Wort)
sällskapsrummet|sällskapsrum|der Aufenthaltsraum
ljusa|ljus|hell (Plural und bestimmte Form)
verandan|veranda|die Veranda
siljan||Siljan (See in Dalarna)
glittrade|glittra|glitzerte (Präteritum)
trummade|trumma|trommelte (Präteritum)
östersund||Östersund (Stadt in Jämtland)
skämtade|skämta|scherzte (Präteritum)
sjöodjur||Seeungeheuer (ett-Wort)
storsjön||Storsjön (großer See bei Östersund)
mygg||Mücken; Mücke (en-Wort)
myggen|mygg|die Mücken
baksidan|baksida|die Rückseite
blyerts||Bleistift (med blyerts = mit Bleistift)
bengt||Bengt (Vorname)
nyström||Nyström (Nachname)
trummor|trumma|Trommeln; Schlagzeug
likadana|likadan|gleich, gleichartig (Plural)
kostymer|kostym|Anzüge
snett|sned|schief (Adverb: le snett = schief lächeln)
fotoarkivet|fotoarkiv|das Fotoarchiv
jamtli||Jamtli (Freilichtmuseum in Östersund)
arkivarie||Archivar, Archivarin (en-Wort)
låda||Kiste, Schachtel, Schublade (en-Wort)
märkt|märka|gemerkt, bemerkt (Supinum); gekennzeichnet, beschriftet (en låda märkt … = eine Kiste mit der Aufschrift …)
folkparker|folkpark|Volksparks (Tanz- und Festplätze)
friluftsmuseet|friluftsmuseum|das Freilichtmuseum
timmerhusen|timmerhus|die Blockhäuser
trummisen|trummis|der Schlagzeuger (umgangssprachlich)
trummar|trumma|trommelt (Präsens)
tjej||Mädchen, junge Frau (umgangssprachlich, en-Wort)
kanelbullar|kanelbulle|Zimtschnecken
jordgubbar|jordgubbe|Erdbeeren
björkarna|björk|die Birken
gula|gul|gelb (Plural und bestimmte Form)
gult|gul|gelb (t-Form)
bunt||Bündel, Stapel (en-Wort)
oöppnade|oöppnad|ungeöffnet (Plural)
kuvert||Briefumschlag (ett-Wort)
kuverten|kuvert|die Briefumschläge
blått|blå|blau (t-Form)
bläck||Tinte (ett-Wort)
adressaten|adressat|der Empfänger
adressen|adress|die Adresse
stopp||Halt, Stopp (ett-Wort)
kyrkstaden|kyrkstad|die Kirchstadt (Hütten für Kirchgänger von weit her)
gammelstad||Gammelstad (Kirchstadt bei Luleå, Welterbe)
stugorna|stuga|die Hütten, die Häuschen
pensionat||Pension (Unterkunft, ett-Wort)
pensionatet|pensionat|die Pension
tomt||leer (bei ett-Wörtern); als Nomen: das Grundstück (en tomt)
tomten|tomte|der Weihnachtsmann (tomte); auch: das Grundstück (tomt)
skottade|skotta|schaufelte Schnee (Präteritum)
vårsolen|vårsol|die Frühlingssonne
ved||Brennholz (en-Wort)
gruvarbetare||Bergarbeiter, Bergleute (en-Wort)
harry||Harry (Vorname)
matsalen|matsal|der Speisesaal
flickan|flicka|das Mädchen
spelman||Spielmann, Volksmusiker (en-Wort)
altan||Terrasse (en-Wort)
kvällssolen|kvällssol|die Abendsonne
kamin||Kaminofen (en-Wort)
blåsten|blåst|der Wind, der Sturm
perrongen|perrong|der Bahnsteig
dansa||tanzen
dansade|dansa|tanzte (Präteritum)
lapporten||Lapporten (Bergtor bei Abisko)
torneträsk||Torneträsk (See bei Abisko)
jokkmokk||Jokkmokk (Ort in Lappland)
gifte|gifta|heiratete (Präteritum); gifte sig = heiratete (gifta sig = heiraten)
gifter|gifta|heiratet (Präsens); gifter sig = heiratet (gifta sig = heiraten)
lärarinna||Lehrerin (en-Wort, älter)
disken|disk|die Theke; auch: der Abwasch
blåste|blåsa|blies, wehte (Präteritum); det blåste = es war windig
blåser|blåsa|bläst, weht (Präsens); det blåser = es ist windig
outhärdliga|outhärdlig|unerträglich (Plural)
ruggigt|ruggig|ungemütlich, nasskalt (t-Form)
trähus||Holzhaus (ett-Wort)
frimärkt|frimärka|frankiert, mit Briefmarke
postat|posta|abgeschickt, eingeworfen (Supinum)
inuti||darin, innen
daterat|datera|datiert
vedspisen|vedspis|der Holzherd
köksfönstret|köksfönster|das Küchenfenster
trappan|trappa|die Treppe
nattåget|nattåg|der Nachtzug
yr|yra|stöbert, wirbelt (Präsens); snön yr = der Schnee stöbert
posten|post|die Post
förlovad||verlobt
majorna||Majorna (Stadtteil von Göteborg)
benen|ben|die Beine
ljum||lau, lauwarm
rutan|ruta|die Fensterscheibe; auch: das Kästchen
blåsig||windig
vårkväll||Frühlingsabend (en-Wort)
balkongen|balkong|der Balkon
sommarkväll||Sommerabend (en-Wort)
höstkväll||Herbstabend (en-Wort)
luren|lur|der Hörer (Telefon)
antikvariat||Antiquariat (ett-Wort)
skrapade|skrapa|kratzte (Präteritum)
cykelsadeln|cykelsadel|der Fahrradsattel
bänk||Bank (zum Sitzen, en-Wort)
slottsskogen||Slottsskogen (Park in Göteborg)
klipporna|klippa|die Felsen
saltholmen||Saltholmen (Badestelle in Göteborg)
dopp||Bad, Sprung ins Wasser (ett-Wort); ta ett dopp = baden gehen
cyklade|cykla|fuhr Rad (Präteritum)
korridoren|korridor|der Flur, der Korridor
luciatåg||Luciazug (Umzug am 13. Dezember)
ljuskrona||Lichterkrone (en-Wort)
tärnor|tärna|Begleiterinnen der Lucia
stjärngossar|stjärngosse|Sternknaben (im Luciazug)
lussekatter|lussekatt|Safranbrötchen zum Luciafest
fotot|foto|das Foto
årets|år|des Jahres (Genitiv)
finaste|fin|schönste, feinste (Superlativ)
julbord||Weihnachtsbüfett (ett-Wort)
sill||Hering (en-Wort)
köttbullar|köttbulle|Fleischbällchen
janssons||Janssons frestelse = Auflauf aus Kartoffeln und Sprotten (Weihnachtsgericht)
frestelse||Versuchung (en-Wort)
mandeln|mandel|die Mandel
risgrynsgröten|risgrynsgröt|der Milchreis
brasor|brasa|Feuer (Plural), Lagerfeuer
brasan|brasa|das Feuer
välkomna|välkomna|willkommen (Plural: Välkomna! = Willkommen!); auch: willkommen heißen
körer|kör|Chöre
studenterna|student|die Abiturienten; die Studenten
lycklig||glücklich
midsommarstången|midsommarstång|der Mittsommerbaum
hoppade|hoppa|sprang, hüpfte (Präteritum)
grodor|groda|Frösche
färskpotatis||neue Kartoffeln
dill||Dill
grädde||Sahne (en-Wort)
sorters|sort|Sorten (sju sorters = sieben Sorten)
kudden|kudde|das Kissen
säkerhets|säkerhet|för säkerhets skull = sicherheitshalber
skull||för … skull = um … willen; för säkerhets skull = sicherheitshalber
dag||Tag (en-Wort); i dag = heute
natt||Nacht (en-Wort); i natt = heute Nacht, letzte Nacht; mitt i natten = mitten in der Nacht
händer|hända|passiert, geschieht (Präsens); als Nomen: Hände (Plural von hand)
jämt||immer, ständig (umgangssprachlich)
rett|reda|geklärt (Supinum); reda ut = klären; rett ut saken = die Sache geklärt
middagen|middag|das Abendessen; der Mittag (bestimmte Form)
mörkna||dunkel werden
mörknar|mörkna|wird dunkel (Präsens)
förmiddag||Vormittag (en-Wort); i morgon förmiddag = morgen Vormittag
frukta||fürchten
fruktade|frukta|fürchtete (Präteritum)
exakt||genau, exakt
nyss||gerade eben, vorhin
kommande||kommend, nächste; kommande måndag = kommenden Montag
varade||dauerte (Präteritum von vara = dauern)
gnälla||jammern, meckern, quengeln
friår||Sabbatjahr (ett-Wort)
klubbades||wurde beschlossen (Präteritum Passiv); klubbades igenom = wurde verabschiedet
tydligen||offenbar, anscheinend
operera||operieren
näthat||Hass im Netz (ett-Wort)
framförallt||vor allem (auch: framför allt)
uppmärksammades||wurde beachtet, fand Aufmerksamkeit (Präteritum Passiv)
fördel||Vorteil (en-Wort); dra fördel av = Nutzen ziehen aus
utnyttja||nutzen, ausnutzen
kärnkraften|kärnkraft|die Atomkraft (bestimmte Form)
undergång||Untergang (en-Wort); världens undergång = Weltuntergang
huvudvärk||Kopfschmerzen (en-Wort); inte min huvudvärk = nicht mein Problem
brorsa||Bruder (umgangssprachlich, en-Wort)
jättekul||super, toll (umgangssprachlich)
sortens|sort|der Sorte (Genitiv); den sortens = solche
sort||Sorte, Art (en-Wort)
råda||raten; råda någon = jemandem raten
e-postmeddelande||E-Mail, Nachricht (ett-Wort)
e-postmeddelandet|e-postmeddelande|die E-Mail, die Nachricht (bestimmte Form)
vanliga|vanlig|gewöhnlich, üblich (Plural und bestimmte Form); i vanliga fall = normalerweise
stötte||stieß (Präteritum von stöta); stötte på = traf zufällig
for||fuhr, reiste (Präteritum von fara)
sticka||gehen, abhauen (umgangssprachlich); stechen; stricken
lisas|lisa|Lisas (Genitiv)
mobiltelefon||Handy, Mobiltelefon (en-Wort)
tappade|tappa|verlor, ließ fallen (Präteritum)
huvudsäte||Hauptsitz (ett-Wort)
firma||Firma (en-Wort)
firman|firma|die Firma (bestimmte Form)
regn||Regen (ett-Wort); det blir regn = es gibt Regen
brödet|bröd|das Brot (bestimmte Form)
butiker|butik|Geschäfte, Läden (Plural)
medge||zugeben, einräumen
tvärtemot||entgegen, ganz im Gegensatz zu; tvärtemot alla odds = allen Widrigkeiten zum Trotz
odds||Chancen, Quoten; mot alla odds = allen Widrigkeiten zum Trotz
huvudsakligen||hauptsächlich, vor allem
lyckas||gelingen, schaffen; lyckas med något = etwas schaffen
nödvändigt|nödvändig|notwendig
uppriktig||aufrichtig, ehrlich
uppriktigt|uppriktig|aufrichtig; uppriktigt sagt = offen gesagt
lika||gleich, ebenso; lika mycket = genauso viel
betalt||bezahlt; få betalt = bezahlt werden
skoltid||Schulzeit (en-Wort)
skoltiden|skoltid|die Schulzeit
kontakta||kontaktieren, sich melden bei
skjutsa||mitnehmen, fahren (mit dem Auto)
fredagarna|fredag|die Freitage; på fredagarna = freitags
förlag||Verlag (ett-Wort)
förlaget|förlag|der Verlag
flöda||fließen, strömen; flöda över = überlaufen
biosalong||Kinosaal (en-Wort)
biosalongen|biosalong|der Kinosaal
söndagarna|söndag|die Sonntage; på söndagarna = sonntags
invånarna|invånare|die Einwohner
fågels|fågel|des Vogels (Genitiv)
verkställande||ausführend; verkställande direktör (vd) = Geschäftsführer
betydlig||bedeutend, erheblich
betydligt|betydlig|bedeutend, deutlich (vor Komparativ: betydligt dyrare = deutlich teurer)
verk||Werk (ett-Wort); i själva verket = in Wirklichkeit, tatsächlich
verket|verk|das Werk; i själva verket = in Wirklichkeit, tatsächlich
härlig||herrlich, wunderbar
härligt|härlig|herrlich, schön; det var härligt att höra = es war schön zu hören
slutligen||schließlich, endlich
befinna||befinden; befinna sig = sich befinden
befann|befinna|befand (Präteritum); befann sig = befand sich
utvandra||auswandern
stöp||gå i stöpet = scheitern, ins Wasser fallen
stöpet|stöp|gå i stöpet = scheitern, ins Wasser fallen
slutsatsen|slutsats|die Schlussfolgerung; dra slutsatsen = den Schluss ziehen; komma till slutsatsen = zu dem Schluss kommen
enas||sich einigen
enats|enas|sich geeinigt (Supinum)
överenskommelse||Vereinbarung, Einigung (en-Wort); nå en överenskommelse = sich einigen
återkomma||zurückkommen; sich wieder melden
återkommer|återkomma|meldet sich wieder, kommt zurück (Präsens)
planet|plan|das Flugzeug (ett plan); auch: die Ebene
ungdomarna|ungdom|die Jugendlichen
kant||Rand, Kante (en-Wort)
kanten|kant|der Rand, die Kante; vid kanten av skogen = am Waldrand
stapel||Stapel (en-Wort); gå av stapeln = stattfinden, über die Bühne gehen
stapeln|stapel|der Stapel; gå av stapeln = stattfinden, über die Bühne gehen
klok||klug; inte riktigt klok = nicht ganz bei Trost
andras|annan|anderer (Genitiv); andras saker = die Angelegenheiten anderer
bilverkstad||Autowerkstatt (en-Wort)
bilverkstaden|bilverkstad|die Autowerkstatt
motsats||Gegenteil, Gegensatz (en-Wort); i motsats till = im Gegensatz zu
utbildningen|utbildning|die Ausbildung, das Studium
sydsverige||Südschweden
utlandet|utland|das Ausland; i utlandet = im Ausland
stillheten|stillhet|die Stille, die Ruhe
skogens|skog|des Waldes
grannkvinnan|grannkvinna|die Nachbarin
pensionerades|pensionera|wurde pensioniert (Präteritum Passiv)
uttrycka||ausdrücken
avsikt||Absicht (en-Wort); ha för avsikt att = vorhaben zu
formuläret|formulär|das Formular
misstaget|misstag|der Fehler
varefter||wonach, woraufhin
doktorsavhandling||Doktorarbeit (en-Wort)
investerat|investera|investiert (Supinum)
spön|spö|Ruten; det står som spön i backen = es schüttet wie aus Eimern
backen|backe|der Hang, der Boden; som spön i backen = in Strömen
agera||handeln, agieren
ytterligare||weitere, zusätzlich; ytterligare en fråga = noch eine Frage
hejdå||tschüss (auch hej då)
avsked||Abschied (ett-Wort); ta avsked = sich verabschieden
accepterar|acceptera|akzeptiert (Präsens)
övertog|överta|übernahm (Präteritum)
pajade|paja|ging kaputt (umgangssprachlich, Präteritum)
blommorna|blomma|die Blumen
försenas|försena|verspätet sich, wird verzögert (Passiv)
arbetskamrater|arbetskamrat|Arbeitskollegen
forskarinnan|forskarinna|die Forscherin (veraltet, heute meist forskaren)
huruvida||ob (förmlich)
förlåtelse||Verzeihung, Vergebung (en-Wort); be om förlåtelse = um Verzeihung bitten
jättesträng||sehr streng (umgangssprachlich)
ombyggs|ombygga|wird umgebaut (Passiv, förmlich für byggs om)
ombyggt|ombyggd|umgebaut
återfanns|återfinna|wurde wiedergefunden (Präteritum Passiv)
handlare||Händler (en-Wort)
såväl||sowohl; såväl … som = sowohl … als auch
betvivlas|betvivla|wird angezweifelt (Passiv)
mediciner|medicin|Medikamente
rundan|runda|die Runde
bedrägerirättegången|bedrägerirättegång|der Betrugsprozess
skolans|skola|der Schule (Genitiv)
bibliotek||Bibliothek (ett-Wort)
pressar|pressa|setzt unter Druck (Präsens)
fackförbundet|fackförbund|die Gewerkschaft
utlöst|utlösa|ausgelöst (Supinum)
utlöste|utlösa|löste aus (Präteritum)
avlägga||ablegen (förmlich, etwa eine Prüfung)
avlade|avlägga|legte ab (Präteritum, förmlich)
universitetsexamen||Hochschulabschluss (en-Wort)
universitetsstudier||Hochschulstudium (Plural)
orsakat|orsaka|verursacht (Supinum)
chansen|chans|die Chance; ta chansen = die Gelegenheit nutzen
knipa||Klemme, Patsche (en-Wort); vara i knipa = in der Klemme sitzen
serverat|servera|serviert (Supinum); få något serverat på silverfat = etwas auf dem Silbertablett bekommen
silverfat||Silbertablett (ett-Wort)
detaljerna|detalj|die Details
dalgång||Tal (en-Wort)
dimman|dimma|der Nebel
timmars|timme|Stunden (Genitiv); tre timmars försening = drei Stunden Verspätung
kartonger|kartong|Kartons
flyttkartonger|flyttkartong|Umzugskartons
kaputt||kaputt (umgangssprachlich, standardsprachlich trasig, sönder)
överta||übernehmen (von jemandem: överta ansvaret efter någon)
floden|flod|der Fluss (großer Fluss)
arma||arm, elend (Adjektiv arm, Plural und bestimmte Form, im Sinn von bedauernswert); ohne Geld = fattig
kistor|kista|Truhen, Särge
manteln|mantel|der Umhang, die Ummantelung; der Mantel zum Anziehen = rock, kappa
tränade|träna|trainierte (Präteritum)
gillade|gilla|mochte (Präteritum)
promenerade|promenera|ging spazieren (Präteritum)
substantiv||Substantiv, Nomen (ett-Wort)
substantivet|substantiv|das Substantiv
anpassa||anpassen; anpassa sig till = sich anpassen an
finne||Finne, Finnin (en-Wort); finländare = Bürger Finnlands
finnar|finne|Finnen
avbryta||abbrechen, unterbrechen
avbrutits|avbryta|abgebrochen worden (Supinum Passiv)
ange||angeben, nennen
anger|ange|gibt an, nennt (Präsens)
överraskning||Überraschung (en-Wort)
e-post||E-Mail (en-Wort)
körprov||Fahrprüfung (ett-Wort)
körprovet|körprov|die Fahrprüfung
garanterat||garantiert, mit Sicherheit (Adverb)
ingå||dazugehören, enthalten sein; ingå i = Teil von etwas sein
ingår|ingå|gehört dazu, ist enthalten (Präsens)
deltagarna|deltagare|die Teilnehmer
hustru||Ehefrau (en-Wort, etwas gehoben)
lokaltrafik||Nahverkehr (en-Wort)
lokaltrafiken|lokaltrafik|der Nahverkehr
grillkväll||Grillabend (en-Wort)
grillkvällen|grillkväll|der Grillabend
orkidéart||Orchideenart (en-Wort)
orkidéarter|orkidéart|Orchideenarten
prenumeration||Abonnement (en-Wort, etwa für Zeitungen und Dienste)
beräkna||berechnen, schätzen; beräknas = wird erwartet
beräknas|beräkna|wird erwartet, wird berechnet (Präsens Passiv)
utsåld||ausverkauft
utsålda|utsåld|ausverkauft (Plural)
brinna||brennen; brinna ner = abbrennen
brann|brinna|brannte (Präteritum)
flyga||fliegen
flögs|flyga|wurde geflogen (Präteritum Passiv)
timmes|timme|einer Stunde; en timmes resa = eine Stunde Fahrt
ambulanshelikoptern|ambulanshelikopter|der Rettungshubschrauber
tvista||streiten; tvista om = sich streiten über
tvistat|tvista|gestritten (Supinum)
riktlinjen|riktlinje|die Richtlinie
kännedom||Kenntnis (en-Wort); ta kännedom om = zur Kenntnis nehmen
oråd||Unheil; ana oråd = Verdacht schöpfen
misstänksam||misstrauisch, argwöhnisch
rak||gerade
raka|rak|gerade (Plural); tre raka förluster = drei Niederlagen in Folge
nederlag||Niederlage (ett-Wort)
hinder||Hindernis (ett-Wort); lägga hinder i vägen = Steine in den Weg legen
byggprojekt||Bauprojekt, Bauvorhaben (ett-Wort)
huvudet|huvud|der Kopf; hålla huvudet kallt = die Nerven behalten
situation||Situation, Lage (en-Wort)
situationer|situation|Situationen
nerv||Nerv (en-Wort)
nerverna|nerv|die Nerven; hålla nerverna i styr = die Nerven behalten
strunt||Unsinn; prata strunt = Unsinn reden
nonsens||Unsinn (ett-Wort)
svamla||faseln, wirr reden
svamlar|svamla|faselt, redet wirr (Präsens)
goja||Gefasel (umgangssprachlich); prata goja = Unsinn reden
servitör||Kellner, Bedienung (en-Wort, auch für Frauen)
servitören|servitör|der Kellner, die Bedienung
lördagarna|lördag|die Samstage; på lördagarna = samstags
kortärmad||kurzärmelig
reseersättningarna|reseersättning|die Reisekostenerstattungen
resekostnaderna|resekostnad|die Reisekosten
reseräkningarna|reseräkning|die Reisekostenabrechnungen
bedragarnätverk||das Betrügernetzwerk
tågstationen|tågstation|der Bahnhof
utlovade|utlova|versprechen, in Aussicht stellen (Präteritum)
upplever|uppleva|erleben, empfinden; uppleva något som = etwas als … empfinden
indraget|indragen|eingezogen (Führerschein); körkortet blev indraget = der Führerschein wurde eingezogen
återkallats|återkalla|widerrufen, entzogen (Passiv, Supinum)
förblir|förbli|bleiben (unverändert); förblir stängt = bleibt geschlossen
nyåret|nyår|Neujahr
tag|tag|der Griff; ett tag = eine Weile; få tag på = auftreiben, erreichen; få tag i = auftreiben, erreichen
strömmar|ström|die Ströme; regna i strömmar = in Strömen regnen
hälla|hälla|gießen; det häller ner = es schüttet
lantbruk||die Landwirtschaft, der Bauernhof
betraktas|betrakta|gelten, angesehen werden; betraktas som = gelten als
författarna|författare|die Schriftsteller, die Schriftstellerinnen
fånigt|fånig|albern, lächerlich
omkull|omkull|um, zu Boden; gå omkull = pleitegehen, umfallen
restaurangägaren|restaurangägare|der Restaurantbesitzer
noll|noll|null; börja om från noll = bei null anfangen
hetsar|hetsa|hetzen; hetsa upp sig över = sich aufregen über
rättvisa|rättvis|gerechte; den mest rättvisa = der gerechteste
mattelärare||der Mathelehrer, die Mathelehrerin
strängast|sträng|am strengsten
rättvisast|rättvis|am gerechtesten
nyhetssida||die Nachrichtenseite
termoskannan|termoskanna|die Thermoskanne
festsal||der Festsaal
festvåning||die Festräume (für Feiern zu mieten)
acre||Acre (englisches Flächenmaß, etwa 0,4 Hektar)
acres|acre|Acres (englisches Flächenmaß); 160 acres = etwa 65 Hektar
advokat||Anwalt, Rechtsanwalt (en-Wort)
agent||Agent, Vermittler (en-Wort)
agenten|agent|der Agent, der Vermittler
alvesta||Alvesta (Ort in Småland)
amerika||Amerika
andas||atmen
annans|annan|eines anderen; någon annans = jemand anderem gehörend
armen|arm|der Arm; dra någon i armen = jemanden am Arm ziehen
atlanten||der Atlantik
bark||Rinde, Borke (en-Wort)
blicken|blick|der Blick
bläcket|bläck|die Tinte
bonde||Bauer (en-Wort)
bonden|bonde|der Bauer
bondfångare||Bauernfänger, Betrüger (en-Wort)
borta||weg, fort; där borta = dort drüben
bänkar|bänk|Bänke
castle||Castle (englisch: Burg); Castle Garden = Einwanderungsstation in New York
chicago||Chicago
dakota||Dakota (Volk im Gebiet des heutigen Minnesota)
dakotafolk||das Volk der Dakota (ett-Wort)
dakotafolket|dakotafolk|das Volk der Dakota
dakotafolkets|dakotafolk|des Volkes der Dakota (Genitiv)
dakotakrigare||Dakota-Krieger (en-Wort, Plural gleich)
dakotamän|dakota|Dakota-Männer
däck||Deck, auch Reifen (ett-Wort); under däck = unter Deck, på däck = an Deck
därifrån||von dort, von da aus
döden|död|der Tod; döma till döden = zum Tode verurteilen
england||England
famn||Arme, Schoß (en-Wort); i famnen = in den Armen
famnen|famn|die Arme; hålla någon i famnen = jemanden in den Armen halten
flod||Fluss, Strom (en-Wort)
floder|flod|Flüsse
flyttningsbetyg||Umzugszeugnis (ett-Wort): Bescheinigung des Pfarrers beim Wegzug aus der Gemeinde
garden||Garden (englisch: Garten); Castle Garden = Einwanderungsstation in New York
gemensamt|gemensam|gemeinsam (ett-Form); ha något gemensamt = etwas gemeinsam haben
gratis||umsonst, kostenlos
grind||Tor, Gatter (en-Wort)
grinden|grind|das Tor, das Gatter
gräva||graben; gräva upp = umgraben
gräver|gräva|graben (Präsens); gräva upp = umgraben
grått|grå|grau (ett-Form)
gul||gelb
guvernör||Gouverneur (en-Wort)
guvernören|guvernör|der Gouverneur
handlarna|handlare|die Händler
hanna||Hanna (Vorname)
hull||Hull (Hafenstadt in England)
hundrasextio||hundertsechzig
hängdes|hänga|wurde gehängt, wurden gehängt (Passiv, Präteritum)
härbärge||Herberge, Unterkunft (ett-Wort)
irland||Irland
kastas|kasta|geworfen werden (Passiv, Präsens)
kista||Truhe (en-Wort); auch: Sarg
knyte||Bündel (ett-Wort)
knyten|knyte|die Bündel
koj||Koje (en-Wort)
kojer|koj|Kojen
kon|ko|die Kuh
kontrakt||Vertrag (ett-Wort)
kredit||Kredit (en-Wort); på kredit = auf Kredit, anschreiben lassen
landkontor||Landamt (ett-Wort): Amt, das in den USA Staatsland an Siedler vergab
landkontoret|landkontor|das Landamt
lillebror||kleiner Bruder
liverpool||Liverpool
luften|luft|die Luft
lukta||riechen; lukta fisk = nach Fisch riechen
luktade|lukta|riechen (Präteritum); lukta fisk = nach Fisch riechen
löften|löfte|Versprechen (Plural)
lönerna|lön|die Löhne
mankato||Mankato (Stadt in Minnesota)
mellandäck||Zwischendeck (ett-Wort): billigste Klasse auf Auswandererschiffen
mellandäcket|mellandäck|das Zwischendeck
minnesota||Minnesota (Bundesstaat der USA)
mississippi||Mississippi (Fluss in den USA)
mjöl||Mehl (ett-Wort)
mjölet|mjöl|das Mehl
morbror||Onkel (Bruder der Mutter)
morbrors|morbror|des Onkels (Genitiv)
månsson||Månsson (Familienname)
new||New (englisch: neu); New York
nordsjön||die Nordsee
nybyggare||Siedler, Neusiedler (en-Wort, Plural gleich)
nödår||Notjahr, Hungerjahr (ett-Wort)
nödåren|nödår|die Notjahre, die Hungerjahre
odla||anbauen, bebauen
odlar|odla|anbauen, bebauen (Präsens)
orkade|orka|schaffen, die Kraft haben (Präteritum)
oro||Unruhe, Sorge (en-Wort)
oxkärra||Ochsenkarren (en-Wort)
paul||Paul; Saint Paul = Hauptstadt von Minnesota
plånbok||Brieftasche, Portemonnaie (en-Wort)
plånboken|plånbok|die Brieftasche, das Portemonnaie
president||Präsident (en-Wort)
presidenten|president|der Präsident
prärie||Prärie (en-Wort)
prärien|prärie|die Prärie
präst||Pfarrer, Priester (en-Wort)
prästen|präst|der Pfarrer
reling||Reling (en-Wort)
relingen|reling|die Reling
resten||der Rest; resten av = der Rest von
riktiga|riktig|richtig, echt (Plural)
räls||Schiene, Gleis (en-Wort)
rälsen|räls|die Schienen, das Gleis
rättegångar|rättegång|Gerichtsverfahren, Prozesse
saint||Saint (englisch: heilig); Saint Paul = Hauptstadt von Minnesota
sikte||Sicht (ett-Wort); land i sikte = Land in Sicht
sjöman||Seemann (en-Wort)
sjösjuk||seekrank
sjösjuka|sjösjuk|seekrank (Plural); auch: die Seekrankheit
sjöss|sjö|till sjöss = auf See
skorsten||Schornstein (en-Wort)
skorstenar|skorsten|Schornsteine
skörd||Ernte (en-Wort)
skörden|skörd|die Ernte
snelling||Snelling; Fort Snelling = Fort bei Saint Paul
socken||Kirchspiel, Gemeinde (en-Wort)
socknen|socken|das Kirchspiel, die Gemeinde
stickar|sticka|stricken (Präsens)
stilla||still, ruhig
stock||Baumstamm, Balken (en-Wort)
stockar|stock|Baumstämme, Balken
storma||stürmen; det stormar = es stürmt
stormar|storma|stürmen (Präsens); det stormar = es stürmt
strukit|stryka|gestrichen (Supinum)
stuga||Hütte, Häuschen (en-Wort)
stugan|stuga|die Hütte
sucka||seufzen
suckade|sucka|seufzen (Präteritum)
svalt|svälta|hungerte, hungerten (Präteritum von svälta); auch: kühl (ett-Form von sval)
svält||Hunger, Hungersnot (en-Wort)
säd||Getreide, Saat (en-Wort)
säden|säd|das Getreide
tiggare||Bettler (en-Wort, Plural gleich)
torka||Dürre (en-Wort); auch: trocknen, abtrocknen
torkan|torka|die Dürre
torp||Kate, kleiner Pachthof (ett-Wort)
torpare||Kätner, Häusler (en-Wort): pachtete ein Torp gegen Arbeit beim Bauern
torpet|torp|die Kate, der Pachthof
trehundra||dreihundert
träden|träd|die Bäume
tvärs||quer; tvärs över = quer über
utrota||ausrotten
utrotas|utrota|ausgerottet werden (Passiv)
varor|vara|Waren
väggarna|vägg|die Wände
värsta|värst|schlimmste; den värsta = der, die, das schlimmste
väster||Westen; i väster = im Westen, väster om = westlich von
västergötland||Västergötland (Landschaft in Westschweden)
växla||wechseln; växla pengar = Geld wechseln
växlade|växla|wechseln (Präteritum); växla pengar = Geld wechseln
våg||Welle, Woge (en-Wort)
vågen|våg|die Welle
york||York; New York
åkrar||Äcker, Felder (Plural von åker)
ångbåt||Dampfer, Dampfschiff (en-Wort)
ångbåten|ångbåt|der Dampfer
östergötland||Östergötland (Landschaft in Ostschweden)
fången||der Gefangene; gefangen: hålla någon fången = jemanden gefangen halten
fångna|fången|gefangen (Plural); hållas fångna = gefangen gehalten werden
eriks|erik|Eriks (Genitiv)
täcke||Bettdecke (ett-Wort)
prova||probieren, anprobieren
provat|prova|probiert, anprobiert (Supinum)
banken|bank|die Bank
höstas|höst|i höstas = letzten Herbst
höstarna|höst|die Herbste; på höstarna = jeden Herbst
italien||Italien
kontakten|kontakt|der Kontakt; tappa kontakten = den Kontakt verlieren
måndagarna|måndag|die Montage; på måndagarna = montags
onsdagarna|onsdag|die Mittwoche; på onsdagarna = mittwochs
onsdags|onsdag|i onsdags = letzten Mittwoch
tisdagar|tisdag|Dienstage; på tisdagar = dienstags
tisdagarna|tisdag|die Dienstage; på tisdagarna = dienstags
tisdags|tisdag|i tisdags = letzten Dienstag
torsdagar|torsdag|Donnerstage; på torsdagar = donnerstags
torsdagarna|torsdag|die Donnerstage; på torsdagarna = donnerstags
bank||Bank (Geldinstitut, en-Wort)
hiss||Aufzug, Fahrstuhl (en-Wort)
hissen|hiss|der Aufzug
ändring||Änderung (en-Wort)
ändringar|ändring|Änderungen
efterrätt||Nachtisch (en-Wort)
efterrätten|efterrätt|der Nachtisch
platser|plats|Plätze
gissa||raten; gissa rätt = richtig raten
storlek||Größe (en-Wort)
gökotta||Ausflug im Morgengrauen zum Kuckuck (en-Wort)
gökottan|gökotta|die Gökotta (Ausflug im Morgengrauen zum Kuckuck)
smultronställe||Lieblingsort; wörtlich: Stelle mit Walderdbeeren (ett-Wort)
mångata||Lichtstreifen des Mondes auf dem Wasser (en-Wort)
mångatan|mångata|der Lichtstreifen des Mondes auf dem Wasser
påtår||zweite Tasse Kaffee (en-Wort)
tretår||dritte Tasse Kaffee (en-Wort)
vabba||zu Hause bleiben, weil das Kind krank ist
solkatt||Lichtfleck, etwa von einem Spiegel (en-Wort)
solkatten|solkatt|der Lichtfleck
golvet|golv|der Boden, der Fußboden
lagom||genau richtig, nicht zu viel und nicht zu wenig
mysa||es sich gemütlich machen
kura||kauern; kura skymning = in der Dämmerung sitzen, ohne Licht zu machen
skymning||Abenddämmerung (en-Wort)
sidor|sida|Seiten (Plural)
månaden|månad|der Monat
cykeln|cykel|das Fahrrad
biljetten|biljett|die Fahrkarte
berget|berg|der Berg
lagförslag||der Gesetzentwurf (ett-Wort)
lagförslaget|lagförslag|der Gesetzentwurf
skogsbruket|skogsbruk|die Forstwirtschaft
skogsnäringen|skogsnäring|die Forstwirtschaft, die Holzwirtschaft
skogsindustrin|skogsindustri|die Forstindustrie
lärlingar|lärling|die Lehrlinge
lärlingarna|lärling|die Lehrlinge
gesällprovet|gesällprov|die Gesellenprüfung
genrepet|genrep|die Generalprobe
generalrepetitionen|generalrepetition|die Generalprobe
frånvarande||abwesend
höghus||das Hochhaus (ett-Wort)
höghusen|höghus|die Hochhäuser
avstängda|avstängd|gesperrt (Plural und bestimmt)
spärrade|spärrad|gesperrt (Plural und bestimmt)
lastbilstrafik||der Lastwagenverkehr
handskrift||die Handschrift (en-Wort)
handskriften|handskrift|die Handschrift
dyrbara|dyrbar|kostbar, wertvoll
värdefullaste|värdefull|wertvollste (Superlativ vor dem Nomen)
ridolyckan|ridolycka|der Reitunfall
sadeln|sadel|der Sattel
rida||reiten
småföretag||das Kleinunternehmen, der Kleinbetrieb (ett-Wort)
produktionen|produktion|die Produktion
strypa||drosseln; auch: würgen
elpriser|elpris|die Strompreise
invändningar|invändning|die Einwände
invändningarna|invändning|die Einwände
utmattad||erschöpft
utmattat|utmattad|erschöpft (ett-Wort)
scenen|scen|die Bühne; auch: die Szene
kulisser|kuliss|die Kulissen
kulisserna|kuliss|die Kulissen
belysning||die Beleuchtung (en-Wort)
belysningen|belysning|die Beleuchtung
ljussättningen|ljussättning|die Beleuchtung, die Lichtgestaltung
information||die Information, die Auskunft (en-Wort)
omfattande||umfassend, weitreichend
mogen||reif
mogna|mogen|reif (Plural und bestimmt)
ben||das Bein; der Knochen (ett-Wort)
benet|ben|das Bein
dyraste|dyr|teuerste (Superlativ vor dem Nomen)
dyrast|dyr|am teuersten (Superlativ)
lediga|ledig|frei
måla||malen, streichen
skjorta||das Hemd (en-Wort)
detta||dieses, dies (Schriftsprache); gesprochen: det här
denna||diese, dieser (Schriftsprache); gesprochen: den här
långtgående||weitreichend
branschen|bransch|die Branche
tentan|tenta|die Prüfung an der Uni
tentamen||die Prüfung an der Uni (förmlich)
utsikten|utsikt|die Aussicht
utsikt||die Aussicht (en-Wort)
vyn|vy|die Aussicht, der Ausblick
vackrast|vacker|am schönsten (Superlativ)
influensa||die Grippe (en-Wort)
influensan|influensa|die Grippe
sjukskrivna|sjukskriven|krankgeschrieben (Plural)
återhämtningen|återhämtning|die Erholung, die Genesung
budget||Haushalt, Budget (en-Wort)
trettioåring||Dreißigjährige, Dreißigjähriger (en-Wort)
anlända||ankommen (förmlich)
anlände|anlända|kam an (förmlich)
kvitta||egal sein; det kvittar = das ist egal
likgiltig||gleichgültig, egal
likgiltigt|likgiltig|gleichgültig, egal (t-Form)
tillfrisknande||Genesung (ett-Wort)
tillfrisknandet|tillfrisknande|die Genesung
konvalescens||Genesungszeit (en-Wort)
konvalescensen|konvalescens|die Genesungszeit
återhämta||erholen; återhämta sig = sich erholen
lyse||Licht, Beleuchtung (ett-Wort)
lyset|lyse|das Licht, die Beleuchtung
kriminalroman||Kriminalroman (en-Wort)
kriminalromanen|kriminalroman|der Kriminalroman
uppvuxen||aufgewachsen
allihop||alle zusammen (umgangssprachlich)
allihopa|allihop|alle zusammen (umgangssprachlich)
ena||der, die, das eine (von zweien): den ena … den andra = der eine … der andere; auch: einigen, vereinen
ene|ena|der eine (bei einem Mann)
andre|annan|der andere (bei einem Mann)
brodern|bror|der Bruder
juridik||Jura, die Rechtswissenschaft
sånt|sådan|so ein, solches (gesprochen für sådant)
decennier|decennium|die Jahrzehnte
röntga||röntgen, durchleuchten
skanna||scannen, durchleuchten
avgång||die Abfahrt, der Abflug (en-Wort)
avgången|avgång|die Abfahrt, der Abflug
bagaget|bagage|das Gepäck
handbagaget|handbagage|das Handgepäck
riksdagsvalet|riksdagsval|die Reichstagswahl
valen|val|die Wahlen
sextiotalet|sextiotal|die Sechzigerjahre
60-talet||die Sechzigerjahre
bifoga||beifügen
meritförteckning||der Lebenslauf (en-Wort)
cv||der Lebenslauf (ett-Wort)
intyg||die Bescheinigung, das Zeugnis (ett-Wort)
ansökningen|ansökning|die Bewerbung
personligt|personlig|persönlich
äldst|gammal|am ältesten (Superlativ)
störst|stor|am größten (Superlativ)
blint|blind|blind; lita blint på = blind vertrauen
rådgivare||der Berater (en-Wort)
rådgivaren|rådgivare|der Berater
museets|museum|des Museums (Genitiv)
berömda|berömd|berühmt (Plural und bestimmt)
kändaste|känd|bekannteste (Superlativ vor dem Nomen)
försvunnen|försvinna|verschwunden
cykla||Rad fahren
snickeri||die Tischlerei (ett-Wort)
ryktet|rykte|das Gerücht
spridit|sprida|verbreiten (Supinum, auch spritt); sprida sig = sich verbreiten
spridits|sprida|verbreitet worden (Supinum im Passiv)
vandringen|vandring|die Wanderung
tallrik||der Teller (en-Wort)
skiva||die Scheibe; auch: die Schallplatte (en-Wort)
färsk||frisch
färskt|färsk|frisch
nybakat|nybakad|frisch gebacken
utlåtandet|utlåtande|das Gutachten
förvånansvärt||erstaunlich
överraskande||überraschend
stigande|stiga|steigend
undanflykter|undanflykt|die Ausflüchte, die Ausreden
bortförklaringar|bortförklaring|die Ausreden
ursäkterna|ursäkt|die Ausreden, die Entschuldigungen
inställda|inställd|ausgefallen, abgesagt (Plural)
nyrenoverade|nyrenoverad|frisch renoviert (Plural und bestimmt)
nyrenoverat|nyrenoverad|frisch renoviert (ett-Wort, unbestimmt)
nyligen||kürzlich, neulich
vattenläckan|vattenläcka|der Wasserschaden, das Leck
utmattade|utmattad|erschöpft (Plural und bestimmt)
organisera||organisieren
arrangera||veranstalten, organisieren
inköpen|inköp|die Einkäufe
musiken|musik|die Musik
tillhöra||gehören
nye|ny|neu (bei einem Mann, sonst nya)
alltför||allzu, viel zu
bägge||beide
stans|stad|der Stadt (Genitiv, gesprochen)
stadens|stad|der Stadt (Genitiv)
blåa|blå|blau (Plural und bestimmt, auch blå)
konsekvenser|konsekvens|die Folgen, die Konsequenzen
sitta||sitzen
skrika||schreien
njuta||genießen; njuta av = etwas genießen
ljuga||lügen
träna||trainieren
må||sich fühlen; må bra = sich gut fühlen
sy||nähen
klä||kleiden; klä på = anziehen; klä av = ausziehen
glass||Eis zum Essen (en-Wort); nicht „is“ (gefrorenes Wasser) und nicht „glas“ (Glas)
dagligen||täglich
puss||Küsschen, Kuss (en-Wort)
kind||Wange (en-Wort); nicht das deutsche „Kind“ (barn)
kinden|kind|die Wange
kyss||Kuss (en-Wort)
pussa||küssen (leicht), ein Küsschen geben
kyssa||küssen
blöta|blöt|nass (Plural und bestimmte Form)
våt||nass
våta|våt|nass (Plural und bestimmte Form)
genomblöt||durchnässt
genomblöta|genomblöt|durchnässt (Plural und bestimmte Form)
genomvåt||durchnässt
genomvåta|genomvåt|durchnässt (Plural und bestimmte Form)
jätteblöt||klatschnass (umgangssprachlich)
jätteblöta|jätteblöt|klatschnass (Plural und bestimmte Form)
lat||faul; nicht „ful“ (hässlich)
ful||hässlich; nicht das deutsche „faul“ (lat)
varar|vara|dauert; vara = dauern (varar, varade, varat), nicht nur „sein“
stunder|stund|Weilen, Momente (Plural)
jättegod||sehr lecker (umgangssprachlich)
jättebra||super, sehr gut (umgangssprachlich)
koka||in Wasser kochen, sieden; Essen kochen = laga mat
glasögon||Brille (Plural, ohne Endung)
brillor|brilla|Brille (Plural, umgangssprachlich)
mörker||Dunkelheit (ett-Wort)
mörkret|mörker|die Dunkelheit
mörkrädd||ängstlich im Dunkeln
konstintresserad||kunstinteressiert
stolta|stolt|stolz (Plural und bestimmte Form); stolt över = stolz auf
hänga||hängen; det hänger på = es liegt an, es hängt ab von
läxan|läxa|die Hausaufgabe
läxor|läxa|Hausaufgaben (Plural)
läxläsning||Hausaufgabenmachen (en-Wort)
läxläsningen|läxläsning|das Hausaufgabenmachen
spöke||Gespenst (ett-Wort)
spöken|spöke|Gespenster (Plural)
allergisk||allergisch; allergisk mot = allergisch gegen
nöt||Nuss (en-Wort)
nötter|nöt|Nüsse (Plural)
nötallergi||Nussallergie (en-Wort)
nötallergiker||Nussallergiker, Nussallergikerin (en-Wort)
påminna||erinnern; påminna om = erinnern an
less||überdrüssig (umgangssprachlich); less på = etwas satthaben
tröttna||müde werden; tröttna på = etwas sattbekommen
strunta||pfeifen auf, sich nicht kümmern; strunta i = pfeifen auf
detsamma||dasselbe; det gör mig detsamma = es ist mir gleich
skilsmässa||Scheidung (en-Wort); ta ut skilsmässa = sich scheiden lassen
make||Ehemann (en-Wort)
vänlig||freundlich; vänlig mot = freundlich zu
lov||Erlaubnis; Ferien; få lov att = dürfen
datum||Datum (ett-Wort)
datumet|datum|das Datum
missta||irren (mit sig: sich irren)
misstog|missta|irrte (Präteritum); misstog mig = irrte mich
rederi||Reederei (ett-Wort)
rederiet|rederi|die Reederei
benbrott||Beinbruch, Knochenbruch (ett-Wort)
hindra||hindern; hindra från = hindern an
slutföra||abschließen, zu Ende führen
doktorsavhandlingen|doktorsavhandling|die Doktorarbeit
avhandlingen|avhandling|die Abhandlung, die Doktorarbeit
miljöaktivist||Umweltschützer, Umweltaktivist (en-Wort)
miljöaktivister|miljöaktivist|Umweltschützer (Plural)
miljövänner|miljövän|Umweltfreunde (Plural)
miljökämpar|miljökämpe|Umweltkämpfer (Plural)
anklaga||anklagen, beschuldigen; anklaga för = vorwerfen
beskylla||beschuldigen; beskylla för = vorwerfen
giftigt|giftig|giftig (ett-Form)
avloppsvatten||Abwasser (ett-Wort)
försvararen|försvarare|der Verteidiger
försvarsadvokat||Strafverteidiger (en-Wort)
försvarsadvokaten|försvarsadvokat|der Strafverteidiger
övertyga||überzeugen; övertyga om = überzeugen von
klient||Mandant, Klient (en-Wort)
klienten|klient|der Mandant
klients|klient|des Mandanten
klientens|klient|des Mandanten (bestimmt)
oskuld||Unschuld (en-Wort)
tyda||deuten; tyda på = hindeuten auf
mordbrand||Brandstiftung (en-Wort)
nattsköterska||Nachtschwester (en-Wort)
nattsköterskor|nattsköterska|Nachtschwestern (Plural)
lida||leiden; lida av = leiden unter
sömnstörning||Schlafstörung (en-Wort)
sömnstörningar|sömnstörning|Schlafstörungen (Plural)
sömnproblem||Schlafproblem, Schlafprobleme (ett-Wort)
sömnsvårigheter|sömnsvårighet|Schlafprobleme (Plural)
sömnbesvär||Schlafbeschwerden (ett-Wort)
rävar|räv|Füchse (Plural)
rävarna|räv|die Füchse (Plural)
storstad||Großstadt (en-Wort)
storstaden|storstad|die Großstadt
storstan|storstad|die Großstadt (gesprochen)
häpnadsväckande||verblüffend
pausen|paus|die Pause
miste||gå miste om = verpassen; ta miste på = sich irren in
fiolsolo||Geigensolo (ett-Wort)
fiolsolot|fiolsolo|das Geigensolo
violinsolot|violinsolo|das Geigensolo
fårbonde||Schafzüchter (en-Wort)
fårbönderna|fårbonde|die Schafzüchter (Plural)
fåruppfödarna|fåruppfödare|die Schafzüchter (Plural)
fårfarmarna|fårfarmare|die Schafzüchter (Plural)
bidrag||Zuschuss, Beitrag (ett-Wort)
bidragen|bidrag|die Zuschüsse (Plural)
bryssel||Brüssel
hänvisad||angewiesen; hänvisad till = angewiesen auf
hänvisade|hänvisad|angewiesen (Plural); hänvisad till = angewiesen auf
kardiolog||Kardiologe (en-Wort)
kardiologen|kardiolog|der Kardiologe
hjärtläkaren|hjärtläkare|der Herzarzt
hjärtspecialisten|hjärtspecialist|der Herzspezialist
avråda||abraten; avråda från = abraten von
jogga||joggen
värme||Wärme, Hitze (en-Wort)
värmen|värme|die Hitze, die Wärme
hettan|hetta|die Hitze
hett|het|heiß (ett-Form)
bergsbestigare||Bergsteiger (en-Wort)
bergsbestigarna|bergsbestigare|die Bergsteiger (Plural)
bergsklättrarna|bergsklättrare|die Bergsteiger (Plural)
klättrarna|klättrare|die Kletterer (Plural)
medveten||bewusst; medveten om = sich bewusst
medvetna|medveten|bewusst (Plural); medveten om = sich bewusst
lavin||Lawine (en-Wort)
laviner|lavin|Lawinen (Plural)
lavinrisk||Lawinengefahr (en-Wort)
lavinrisken|lavinrisk|die Lawinengefahr
lavinfaran|lavinfara|die Lawinengefahr
risk||Risiko, Gefahr (en-Wort)
risken|risk|das Risiko, die Gefahr
ägna||widmen; ägna sig åt = sich widmen
biodling||Bienenzucht, Imkerei (en-Wort)
biskötsel||Bienenpflege, Imkerei (en-Wort)
pensionering||Pensionierung (en-Wort)
pensioneringen|pensionering|die Pensionierung
konditor||Konditor (en-Wort)
konditorn|konditor|der Konditor
ogärna||ungern
skidstuga||Skihütte (en-Wort)
skidstugan|skidstuga|die Skihütte
nåt|något|etwas (gesprochen)
besvikelse||Enttäuschung (en-Wort)
huvudsak||Hauptsache (en-Wort); i huvudsak = im Wesentlichen
datumen|datum|die Daten (Plural)
drift||Betrieb (en-Wort); i drift = in Betrieb
dumpa||abladen, illegal entsorgen
storstadsliv||Großstadtleben (ett-Wort)
storstadslivet|storstadsliv|das Großstadtleben
motvilligt|motvillig|widerwillig
vindkraftpark||Windpark (en-Wort)
vindkraftparken|vindkraftpark|der Windpark
bero||abhängen, liegen an; bero på = abhängen von
drömma||träumen; drömma om = träumen von
längta||sich sehnen; längta efter = sich sehnen nach
elak||gemein, böse; elak mot = gemein zu
rostiga|rostig|rostig (Plural und bestimmte Form)
smyckena|smycke|der Schmuck, die Schmuckstücke (Plural)
hemliga|hemlig|geheim (Plural und bestimmte Form)
recept||Rezept (ett-Wort)
vindkraftspark||Windpark (en-Wort)
vindkraftsparken|vindkraftspark|der Windpark
vindparken|vindpark|der Windpark
högljuddare|högljudd|lauter (Komparativ)
hårdare|hård|härter (Komparativ)
arkitekt||Architekt (en-Wort)
arkitekten|arkitekt|der Architekt
plåttak||Blechdach (ett-Wort)
plåttaket|plåttak|das Blechdach
tegel||Ziegel (als Material, ett-Wort)
tegelpanna||Dachziegel (en-Wort)
tegelpannor|tegelpanna|Dachziegel (Plural)
takpannor|takpanna|Dachziegel (Plural)
taktegel||Dachziegel (als Material, ett-Wort)
dikter|dikt|Gedichte (Plural)
isländska||Isländisch (en-Wort)
poesi||Lyrik, Dichtung (en-Wort)
mask||Maske (en-Wort); Wurm
masken|mask|die Maske; der Wurm
röst||Stimme (en-Wort)
rösten|röst|die Stimme
papegoja||Papagei (en-Wort)
veterinär||Tierarzt, Tierärztin (en-Wort)
veterinären|veterinär|der Tierarzt, die Tierärztin
nedflyttning||Abstieg (im Sport, en-Wort)
nedflyttningen|nedflyttning|der Abstieg (im Sport)
degraderingen|degradering|der Abstieg, die Herabstufung
konkursens|konkurs|des Konkurses
brant||steil; Abhang; på konkursens brant = kurz vor dem Konkurs
taktik||Taktik (en-Wort)
rörläggare||Klempner, Installateur (en-Wort)
spelet|spel|das Spiel
inbrottstjuv||Einbrecher (en-Wort)
inbrottstjuvarna|inbrottstjuv|die Einbrecher (Plural)
tjuvarna|tjuv|die Diebe (Plural)
myntsamling||Münzsammlung (en-Wort)
myntsamlingen|myntsamling|die Münzsammlung
sikta||zielen; siktat in sig på = es abgesehen auf
siffror|siffra|Zahlen, Ziffern (Plural); röda siffror = rote Zahlen
utgåva||Ausgabe (en-Wort)
utgåvan|utgåva|die Ausgabe
pappersutgåvan|pappersutgåva|die gedruckte Ausgabe
upplagan|upplaga|die Auflage, die Ausgabe
soluppgång||Sonnenaufgang (en-Wort)
solnedgång||Sonnenuntergang (en-Wort)
månuppgång||Mondaufgang (en-Wort)
månnedgång||Monduntergang (en-Wort)
månen|måne|der Mond
längd||Länge (en-Wort)
nymåne||Neumond (en-Wort)
fullmåne||Vollmond (en-Wort)
tilltagande||zunehmend
avtagande||abnehmend
`,
es: `dani||Dani (Name, Kurzform von Daniel)
andrés||Andrés (Name)
uf||uff
animar||aufmuntern, ermuntern; animarse = sich aufraffen
anímate|animar|gib dir einen Ruck; Kopf hoch
paco||Paco (Name, Kurzform von Francisco)
eh||hm?, ja? (hakt nach)
sensato||vernünftig
retrasar||verzögern; retrasarse = sich verspäten
reparación||Reparatur
aparcar||parken
enfadar||ärgern, verärgern; enfadarse = wütend werden
malentendido||das Missverständnis (el malentendido)
postre||der Nachtisch (el postre)
refugiado||Flüchtling
refugiados|refugiado|Flüchtlinge (Plural)
conquista||Eroberung; erobert (conquistar)
deseo||Wunsch; ich wünsche (desear)
respeto||Respekt; ich respektiere (respetar)
desembarco||Landung (vom Schiff)
pago||Zahlung; ich bezahle (pagar)
llegada||Ankunft
caída||Sturz, Fall
caídas|caída|Stürze (Plural)
bebida||Getränk
opuesto||gegensätzlich, entgegengesetzt
opuestos|opuesto|gegensätzlich, entgegengesetzt (Plural)
encuentros||Treffen, Begegnungen (Plural)
bienes||Besitz, Güter (los bienes)
alga||Alge
algas|alga|Algen (Plural)
acuerdas|acordarse|te acuerdas = du erinnerst dich (Präsens)
interesar||interessieren
invitar||einladen
inventar||erfinden
importar||wichtig sein; importieren
interesó|interesar|interessieren (Indefinido)
expresa|expresar|ausdrücken (Präsens)
expresar||ausdrücken
insinúa|insinuar|andeuten (Präsens)
insinuar||andeuten
conmemora|conmemorar|gedenken, erinnern an (Präsens)
conmemorar||gedenken, erinnern an
acertó|acertar|recht haben, das Richtige treffen (Indefinido)
acertar||das Richtige treffen, recht haben
doloroso||schmerzlich, schmerzhaft
reprochan|reprochar|vorwerfen (Präsens)
reprocha|reprochar|vorwerfen (Präsens)
reprochar||vorwerfen
dañó|dañar|schaden, beschädigen (Indefinido)
dañar||schaden, beschädigen
ironía||Ironie
objetan|objetar|einwenden (Präsens)
objetar||einwenden
indica|indicar|zeigen, angeben (Präsens)
indicara|indicar|zeigen, angeben (Subjuntivo, Vergangenheit)
indicar||zeigen, angeben
categoría||Kategorie
contradicción||Widerspruch
angustioso||beklemmend, beängstigend
reacciona|reaccionar|reagieren (Präsens)
reaccionar||reagieren
ocultar||verbergen, verheimlichen
ocultó|ocultar|verbergen, verheimlichen (Indefinido)
revela|revelar|verraten, offenbaren (Präsens)
revelar||verraten, offenbaren
engañoso||trügerisch, irreführend
injusticia||Ungerechtigkeit, Unrecht
actitud||Haltung, Einstellung
importaba|importar|wichtig sein (Imperfecto)
importaban|importar|wichtig sein (Imperfecto)
irritó|irritar|verärgern (Indefinido)
irritar||verärgern
reaparece|reaparecer|wieder auftauchen (Präsens)
reaparecer||wieder auftauchen
desmiente|desmentir|widerlegen, dementieren (Präsens)
desmentir||widerlegen, dementieren
diferenciaba|diferenciar|unterscheiden (Imperfecto)
diferenciar||unterscheiden; diferenciarse = sich unterscheiden
parentesco||Verwandtschaft
valora|valorar|bewerten, einschätzen (Präsens)
valorar||bewerten, einschätzen; schätzen
exponerla|exponer|sie ausstellen
exponer||ausstellen; darlegen
expusiera|exponer|ausstellen (Subjuntivo, Vergangenheit)
encaja|encajar|passen, zusammenpassen (Präsens)
encajar||passen, zusammenpassen
falsificación||Fälschung
amuleto||Amulett, Glücksbringer
matanza||Massaker, Ermordung; Schlachten
medieval||mittelalterlich
tacaño||Geizhals; geizig
solidaria|solidario|solidarisch; una causa solidaria = ein guter Zweck
solidario||solidarisch
amortiguar||dämpfen, abfedern
apóstol||Apostel
tramo||Strecke, Abschnitt
sembrar||säen
tesoro||Schatz
cima||Gipfel
imaginación||Fantasie
azteca||aztekisch; Azteke, Aztekin
prohibición||Verbot
oeste||Westen
atrasarse||nachgehen, zurückgehen (Uhr); sich verspäten
suavidad||Milde, Sanftheit
abonos|abono|Dünger (Plural); Abonnements
abono||Dünger; Abonnement
envenenaron|envenenar|vergiften (Indefinido)
envenenar||vergiften
atraer||anziehen, anlocken
atraían|atraer|anziehen, anlocken (Imperfecto)
independencia||Unabhängigkeit
inmediato||unmittelbar; de inmediato = sofort
impusieron|imponer|durchsetzen, erzwingen (Indefinido)
impuso|imponer|durchsetzen; se impuso = setzte sich durch (Indefinido)
imponer||durchsetzen, auferlegen; imponerse = sich durchsetzen
estropeado|estropear|beschädigt, kaputt gemacht
estropear||beschädigen, kaputt machen
ennegrecido|ennegrecer|geschwärzt
ennegrecer||schwärzen, schwarz machen
gamberros|gamberro|Rowdys (Plural)
gamberro||Rowdy, Rüpel
rayado|rayar|zerkratzt
rayar||zerkratzen
publicidad||Werbung
piratas|pirata|Piraten (Plural)
pirata||Pirat
código||Code; Gesetzbuch
innecesario||unnötig, überflüssig
contagiaban|contagiar|anstecken (Imperfecto)
contagiar||anstecken
cazadores|cazador|Jäger (Plural)
cazador||der Jäger (el cazador)
furtivos|furtivo|Wilderer (Plural); heimlich
furtivo||Wilderer; heimlich
acerquen|acercar|näher bringen; se acerquen = sich nähern (Subjuntivo)
acercar||näher bringen; acercarse = sich nähern
igualdad||Gleichheit; igualdad de oportunidades = Chancengleichheit
temperatura||Temperatur
auténtica|auténtico|echt
auténtico||echt, authentisch
educación||Bildung, Erziehung; de mala educación = unhöflich
información||Information, Informationen
establecer||herstellen, festlegen; gründen
disciplina||Disziplin
almacén||Lager, Lagerraum
requisaron|requisar|beschlagnahmen (Indefinido)
requisar||beschlagnahmen
esencialmente||im Wesentlichen
retractaron|retractarse|se retractaron = widerriefen (Indefinido)
retractarse||widerrufen, eine Aussage zurücknehmen
escribiente||Schreiber, Schreibkraft
inventó|inventar|erfinden (Indefinido)
evitar||vermeiden, verhindern
absolución||Freispruch
denunciar||anzeigen, öffentlich anprangern
detenciones|detención|Festnahmen (Plural)
posterior||spätere; hintere
falsificó|falsificar|fälschen (Indefinido)
falsificar||fälschen
grado||Rang; Grad
sobornó|sobornar|bestechen (Indefinido)
sobornar||bestechen
cercanía||Nähe
tardía|tardío|spät
tardío||spät
fallaban|fallar|versagen, Fehler machen (Imperfecto)
fallar||versagen, Fehler machen
pilló|pillar|erwischen, überraschen (Indefinido)
pillar||erwischen, überraschen
fisuras|fisura|Risse (Plural)
fisura||Riss
ayudante||Adjutant, Gehilfe
investigador||der Ermittler, der Forscher (el investigador)
desigual||ungleich
incultas|inculto|ungebildet
inculto||ungebildet
ascenso||Beförderung; Aufstieg
fraude||Betrug
leal||treu, loyal
leales|leal|die Treuen (hier: die zur Republik hielten); treu, loyal
terratenientes|terrateniente|Großgrundbesitzer (Plural)
terrateniente||Großgrundbesitzer
ambulante||umherziehend, Wander-
desertor||der Deserteur (el desertor)
maniobra||Manöver
agregado||Attaché; hinzugefügt
inglaterra||England
jueces|juez|Richter (Plural)
americanos|americano|Amerikaner (Plural)
americano||Amerikaner; amerikanisch
barracones|barracón|Baracken (Plural)
barracón||Baracke
musulmanes|musulmán|Muslime (Plural)
ajustado|ajustar|angepasst
ajustar||anpassen, einstellen
propósito||Absicht; a propósito = absichtlich
impresores|impresor|die Drucker (Plural)
impresor||der Drucker, der Buchdrucker (el impresor)
portugueses|portugués|portugiesisch; Portugiesen (Plural)
coleccionaba|coleccionar|sammeln (Imperfecto)
coleccionar||sammeln
costar||kosten
faltar||fehlen
mezclar||mischen
clásico||klassisch
consistir||bestehen; consistir en = bestehen in, darin bestehen
golpear||schlagen, stoßen
ahogarse||ertrinken
procesión||Prozession
copias|copia|Kopien, Abzüge (Plural); kopierst (copiar)
copia||Kopie, Abzug; kopiert (copiar)
segundos||Sekunden; zweite (Plural)
anuncio||Anzeige, Werbung; ich kündige an (anunciar)
marca||Marke; zeigt an, markiert (marcar)
lees|leer|lesen (Präsens, tú)
inmobiliario||Immobilien- (Adjektiv)
castro||Castro (Name)
zamora||Zamora (Stadt und Provinz)
comprador||Käufer
sílaba||Silbe
irulegi||Irulegi (Ort in Navarra)
poblado||Siedlung (el poblado); bewohnt
lámina||Platte, dünnes Blech; Bildtafel (la lámina)
signos|signo|Zeichen (Plural)
signo||Zeichen
sorioneku||Wort auf der Bronzehand, vermutlich „glücklich“
zorioneko||baskisch: glücklich, vom Glück begünstigt
afortunado||glücklich, vom Glück begünstigt
certeza||Gewissheit, Sicherheit
lingüistas|lingüista|Sprachwissenschaftler (Plural)
lingüista||Sprachwissenschaftler, Sprachwissenschaftlerin
engañar||täuschen, betrügen
vascónica|vascónico|vaskonisch, zu den Vasconen gehörig
vascónico||vaskonisch, zu den Vasconen (Volk im Norden Spaniens) gehörig
pariente||Verwandter, Verwandte
belén||Bethlehem; Weihnachtskrippe
herodes||Herodes
mezcló|mezclar|mischen (Indefinido)
muñeco||Puppe, Figur
ibi||Ibi (Ort bei Alicante)
juguetes|juguete|Spielzeuge (Plural)
juguete||Spielzeug
ridículos|ridículo|lächerlich
ridículo||lächerlich
dicta|dictar|diktieren; Gesetze erlassen (Präsens)
dictar||diktieren; Gesetze erlassen, ein Urteil sprechen
absurdas|absurdo|absurd
absurdo||absurd
petardos|petardo|Knallkörper (Plural)
petardo||Knallkörper, Böller
apretadas|apretado|eng gedrängt, dicht an dicht
apretado||eng gedrängt, fest; knapp
veteranos|veterano|Altgediente, alte Hasen (Plural)
veterano||Altgedienter, alter Hase
protestaron|protestar|protestieren (Indefinido)
protestó|protestar|protestieren (Indefinido)
protestar||protestieren, sich beschweren
flexibles|flexible|beweglich, biegsam
flexible||beweglich, biegsam; flexibel
xix||19. (Jahrhundert, römische Zahl)
mataró||Mataró (Stadt bei Barcelona)
mariona||Mariona (Name)
galindo||Galindo (Name)
golpeó|golpear|schlagen, stoßen (Indefinido)
casteller||der Turmbauer (katalanisch, el casteller); el mundo casteller = die Welt der Menschentürme
modelo||Modell
secuelas|secuela|Folgeschäden (Plural)
secuela||Folgeschaden; Fortsetzung (Film)
flechas|flecha|Pfeile (Plural)
flecha||Pfeil
invasión||Invasion, Einmarsch
valiña||Valiña (Name)
cebreiro||O Cebreiro (Dorf in Galicien)
sobrinos|sobrino|Neffen, Neffen und Nichten (Plural)
sobrino||Neffe
adornada|adornado|ausgeschmückt
adornado||geschmückt, ausgeschmückt
valiosa|valioso|wertvoll
valioso||wertvoll
zoo||Zoo
california||Kalifornien
marineros|marinero|Seeleute (Plural)
marinero||Seemann
hembras|hembra|Weibchen (Plural)
hembra||Weibchen (Tier)
machos|macho|Männchen (Plural)
macho||Männchen (Tier)
playboy||Playboy
e5||E5 (Nummer eines Tiers)
descubridor||Entdecker
carbón||Kohle
lizárraga||Lizárraga (Name)
agustín||Agustín (Name)
selva||Urwald, Dschungel
urubamba||Urubamba (Fluss in Peru)
expediciones|expedición|Expeditionen (Plural)
yale||Yale (Universität in den USA)
james||James (Name)
bond||Bond (Name)
spectre||Spectre (Film von 2015)
disfrazadas|disfrazado|verkleidet
disfrazado||verkleidet
esqueleto||Skelett
defecto||Fehler, Mangel
disfrazaba|disfrazar|verkleiden (Imperfecto)
aquello||das da, das damals
guionistas|guionista|Drehbuchautoren (Plural)
guionista||Drehbuchautor, Drehbuchautorin
bailarines|bailarín|Tänzer (Plural)
bailarín||Tänzer
rodaje||Dreharbeiten (Film)
hollywood||Hollywood
mezcla||Mischung; mischt (mezclar)
catrina||die Catrina (elegante Skelettdame, Figur vom Tag der Toten)
elegante||elegant
caricatura||Karikatur
fúnebres|fúnebre|Trauer-, zum Begräbnis gehörig
fúnebre||Trauer-, zum Begräbnis gehörig
cabezudos|cabezudo|Großköpfe (Figuren bei Umzügen, Plural)
cabezudo||Großkopf (Figur mit riesigem Pappkopf bei Umzügen)
empujones|empujón|Stöße, Geschubse (Plural)
desgracia||Unglück; por desgracia = leider
cohete||Rakete
mangueras|manguera|Schläuche (Plural)
manguera||Schlauch
habana||Havanna, in: La Habana
cubano||kubanisch; Kubaner
acto||Veranstaltung, Feier; Tat
boina||Baskenmütze
editor||Verleger
che||Che Guevara, in: el Che
vodka||Wodka
forzada|forzar|aufgebrochen, gezwungen (Partizip)
envío||der Versand, die Sendung (el envío); ich schicke (enviar)
carga||die Ladung, die Fracht (la carga); lädt (cargar)
quito||Quito (Hauptstadt von Ecuador); ich nehme weg (quitar)
unas||einige, ein paar
nazca||Nazca (Stadt in Peru); auch: geboren werden (Subjuntivo von nacer)
sodeto||Sodeto (Dorf in Aragón)
amas|ama|ama de casa = Hausfrau
gordo||dick; el Gordo = Hauptgewinn der Weihnachtslotterie
deudas|deuda|die Schulden (Plural)
deuda||die Schuld, die Schulden (la deuda)
costis||Costis (Name)
costaba|costar|kosten (Imperfecto, él, ella, usted)
faltaba|faltar|fehlen (Imperfecto, él, ella, usted)
garaje||die Garage (el garaje)
efectivo||das Bargeld (el efectivo); en efectivo = bar
escoba||der Besen (la escoba)
reiche||Reiche (Name)
matemática||die Mathematikerin (la matemática)
dresde||Dresden
bruja||die Hexe (la bruja)
insultó|insultar|beschimpfen, beleidigen (Indefinido, él, ella, usted)
insultar||beschimpfen, beleidigen
líjar||Líjar (Dorf bei Almería)
indignado||empört
cálculos|cálculo|die Berechnungen (Plural)
cálculo||die Berechnung (el cálculo)
meninas|menina|die Hofdamen (Plural)
estructura||die Konstruktion, die Struktur (la estructura)
dalí||Dalí (Name)
enric||Enric (Name)
bernat||Bernat (Name)
manchaban|manchar|schmutzig machen (Imperfecto, ellos, ellas)
manchar||schmutzig machen, beflecken
caramelos|caramelo|die Bonbons (Plural)
caramelo||das Bonbon (el caramelo)
palo||der Stiel, der Stock (el palo)
producto||das Produkt (el producto)
logotipo||das Logo (el logotipo)
dibujó|dibujar|zeichnen (Indefinido, él, ella, usted)
dibujo||die Zeichnung (el dibujo); ich zeichne (dibujar)
margarita||die Margerite (la margarita)
encerraron|encerrarse|sich einschließen (Indefinido, ellos, ellas)
encerrarse||sich einschließen
filipinas||die Philippinen
encerrar||einschließen, einsperren
trampa||die Falle (la trampa)
coruña||La Coruña (Stadt in Galicien)
huérfanos|huérfano|Waisen, verwaist (Plural)
huérfano||die Waise, verwaist
vacuna||die Impfung, der Impfstoff (la vacuna)
viruela||die Pocken (la viruela)
transportarla|transportar|sie transportieren
transportar||transportieren
vacunaba|vacunar|impfen (Imperfecto, él, ella, usted)
vacunar||impfen
líquido||die Flüssigkeit (el líquido)
zendal||Zendal (Name)
expedición||die Expedition (la expedición)
estatua||die Statue (la estatua)
torero||der Stierkämpfer (el torero)
toreros|torero|die Stierkämpfer (Plural)
bronce||die Bronze (el bronce)
escocés||schottisch; der Schotte
infección||die Infektion (la infección)
fleming||Fleming (Name)
penicilina||das Penizillin (la penicilina)
cornadas|cornada|die Hornstöße (Plural)
cornada||der Hornstoß des Stiers (la cornada)
hemisferio||die Halbkugel (el hemisferio)
gps||das GPS (el GPS)
suegra||die Schwiegermutter (la suegra)
chica||Mädchen, junge Frau (la chica)
novia||Freundin; Braut (la novia)
ayuda||die Hilfe (la ayuda); hilft (ayudar)
hermanos|hermano|Brüder, Geschwister (Plural)
trompeta||die Trompete (la trompeta)
preocupamos|preocuparse|nos preocupamos = wir machten uns Sorgen
oso||der Bär (el oso)
peluche||der Plüsch (el peluche); oso de peluche = Teddybär
tarjeta||die Karte (la tarjeta)
cafetería||das Café (la cafetería)
intercambiaron|intercambiar|tauschen (Indefinido, ellos, ellas)
intercambiar||tauschen, austauschen
marrón||braun
balcones|balcón|die Balkone (Plural)
elena||Elena (Name)
entrevista||das Vorstellungsgespräch, das Interview (la entrevista)
bibliotecaria||die Bibliothekarin (la bibliotecaria)
par||das Paar (el par); un par de = ein paar
javier||Javier (Name)
invitó|invitar|einladen (Indefinido, él, ella, usted)
invitaron|invitar|einladen (Indefinido, ellos, ellas)
clásica|clásico|klassisch
atajo||die Abkürzung (el atajo)
olivos|olivo|die Olivenbäume (Plural)
olivo||der Olivenbaum (el olivo)
indicó|indicar|zeigen, angeben (Indefinido, él, ella, usted)
cajones|cajón|die Schubladen (Plural)
cajón||die Schublade (el cajón)
ingleses|inglés|englisch (Plural); Engländer
chorizo||die Paprikawurst (el chorizo)
patada||der Fußtritt (la patada)
sonrió|sonreír|lächeln (Indefinido, él, ella, usted)
coro||der Chor (el coro)
cana||graues Haar (la cana)
caña||Angel, Rohr; kleines Bier vom Fass (la caña)
mono||Overall; Affe (el mono)
moño||Dutt (el moño)
pollo||Hähnchen (el pollo)
pescado||Fisch als Essen (el pescado)
pecado||Sünde (el pecado)
beso||Kuss (el beso)
cazar||jagen
pera||Birne (la pera)
perra||Hündin (la perra)
superior||höher; superior a = höher als
mínimo||Minimum; como mínimo = mindestens
peligroso||gefährlich
inscribieron|inscribir|einschreiben; inscribirse = sich anmelden (Indefinido, ellos, ellas)
atracan|atracar|anlegen (Schiff); überfallen (Präsens, ellos, ellas)
protestan|protestar|protestieren (Präsens, ellos, ellas)
atraquen|atracar|anlegen (Schiff); überfallen (Subjuntivo, ellos, ellas)
protestarán|protestar|protestieren (Futur, ellos, ellas)
tuyo||deiner; el tuyo = deiner
superdifícil||superschwer
extremadamente||äußerst, extrem
complicadísimo|complicado|äußerst kompliziert
aparenta|aparentar|aussehen wie, zu sein scheinen (Präsens, él, ella)
profe||Lehrer, Lehrerin (umgangssprachlich)
varones|varón|männlich, Jungen (Plural)
contratista||Bauunternehmer (el contratista)
asistieron|asistir|teilnehmen, besuchen (Indefinido, ellos, ellas)
calurosa|caluroso|heiß (Wetter, Orte)
principalmente||hauptsächlich
encarecen|encarecer|teurer machen; encarecerse = teurer werden (Präsens, ellos, ellas)
facturación||Umsatz (la facturación)
inferior||niedriger, geringer; inferior a = niedriger als
inferiores|inferior|niedriger, geringer (Plural)
considerablemente||beträchtlich
pensionistas|pensionista|Rentner (Plural)
hierbas|hierba|Kräuter, Gräser
medicinales|medicinal|Heil-, medizinisch (Plural); hierbas medicinales = Heilkräuter
carné||Ausweis; Führerschein (el carné de conducir)
carnet||Ausweis; Führerschein (wie carné)
oliva||Olive (la oliva); aceite de oliva = Olivenöl
concede|conceder|gewähren, bewilligen (Präsens, él, ella)
entretenida|entretenido|unterhaltsam
entretenido||unterhaltsam
entretenidísima|entretenido|höchst unterhaltsam
sumamente||äußerst, höchst
amena|ameno|unterhaltsam, kurzweilig
amenísima|ameno|höchst kurzweilig
divertidísima|divertido|äußerst lustig
ponencia||Vortrag, Referat (la ponencia)
estricto||streng
injusto||ungerecht
severo||streng, hart
sumo||äußerster, höchster; a lo sumo = höchstens
exigente||anspruchsvoll, fordernd
riguroso||streng, gründlich
electricidad||Strom, Elektrizität (la electricidad)
murciélagos|murciélago|Fledermäuse
peligrosos|peligroso|gefährlich (Plural)
colecciones|colección|Sammlungen
valiosas|valioso|wertvoll (Plural)
alberga|albergar|beherbergen (Präsens, él, ella)
numismáticas|numismático|Münz- (Plural); colección numismática = Münzsammlung
ambas|ambos|beide
solicitantes|solicitante|Bewerber, Bewerberinnen (Plural)
forestales|forestal|Wald- (Plural); incendio forestal = Waldbrand
tenis||Tennis (el tenis)
independiente||unabhängig, selbstständig
hobby||Hobby (el hobby)
profesión||Beruf (la profesión)
príncipe||Prinz (el príncipe)
accidente||Unfall
afecta|afectar|betrifft (Präsens)
agresivo||aggressiv
blanco||weiß; quedarse en blanco = einen Blackout haben
broma||Witz, Scherz
callado||still, schweigsam; quedarse callado = verstummen
callada|callado|still, schweigsam
celoso||eifersüchtig
cielo||Himmel
desconfiado||misstrauisch
destino||Reiseziel; Schicksal
discusión||Streit; Diskussion
embarazada||schwanger; quedarse embarazada = schwanger werden
enseguida||sofort, gleich
furioso||wütend
fábrica||Fabrik
humilde||einfach, bescheiden
insostenible||unhaltbar
ladrar||bellen
madrugar||früh aufstehen
miró|mirar|sah an (Indefinido); Miró = Pilar Miró, Filmregisseurin (1940–1997)
movimiento||Bewegung
oscuro||dunkel
prudente||vorsichtig, umsichtig
pálido||blass
pálida|pálido|blass
resto||Rest
restos|resto|Überreste (eines Toten); Reste
separación||Trennung
sueldos|sueldo|Gehälter (Plural)
tenso||angespannt
tensa|tenso|angespannt
sesión||Sitzung
salarios|salario|Gehälter, Löhne (Plural)
surgió|surgir|aufkommen, entstehen (Indefinido)
vegetariano||Vegetarier; vegetarisch
viudo||Witwer; quedarse viudo = Witwer werden
viuda|viudo|Witwe
enviudar|enviudar|Witwe oder Witwer werden
voces|voz|Stimmen (Plural)
abusiva|abusivo|missbräuchlich, unfair (Klausel)
aceptó|aceptar|nahm an (Indefinido)
acogió|acoger|war Gastgeber, nahm auf (Indefinido)
admitir||zugeben; aufnehmen
advertido|advertir|gewarnt, hingewiesen (Partizip)
agotada|agotado|ausverkauft, vergriffen; erschöpft
alojamiento||Unterkunft
análisis||Analyse; Laboruntersuchung
asistimos|asistir|wir nahmen teil (Indefinido); asistir a = teilnehmen an, besuchen
avísame|avisar|sag mir Bescheid (Imperativ)
becaria|becario|Praktikantin, Stipendiatin
cláusula||Klausel
contaminación||Verschmutzung, Luftverschmutzung
despedido|despedir|entlassen (Partizip); despedirse = sich verabschieden
dimitido|dimitir|zurückgetreten (Partizip)
discutido|discutir|gestritten; diskutiert (Partizip)
disponible||verfügbar, lieferbar
doble||doppelt; el doble = das Doppelte
documental||Dokumentarfilm; dokumentarisch, Dokumentations-; Centro Documental = Dokumentationszentrum
dueño||Besitzer, Eigentümer
emigrarían|emigrar|würden auswandern (Konditional)
enchufe||Steckdose, Stecker
encuentre|encontrar|(dass) er findet (Subjuntivo)
etiqueta||Etikett
fabricante||Hersteller
firmaremos|firmar|wir werden unterschreiben (Futur)
gasolineras|gasolinera|Tankstellen
gerente||Geschäftsführer, Geschäftsführerin
imprimían|imprimir|druckten (Imperfecto); se imprimían = wurden gedruckt
internet||Internet
logré|lograr|ich schaffte (Indefinido)
negaba|negar|verneinte (Imperfecto); se negaba a = weigerte sich
pieza||Teil, Ersatzteil; Stück
plantilla||Belegschaft (Spanien); Vorlage
portero||Hausmeister, Pförtner; Torwart
pretendía|pretender|hatte vor, beabsichtigte (Imperfecto)
promete|prometer|verspricht (Präsens)
prometió|prometer|versprach (Indefinido)
reclamaciones|reclamación|Reklamationen, Beschwerden
reuniones|reunión|Besprechungen, Sitzungen
riquísimo|rico|sehr lecker; sehr reich
sequía||Dürre
socio||Geschäftspartner; Mitglied
suegro||Schwiegervater
suelto||locker, lose
tesis||Abschlussarbeit, Doktorarbeit; These
transformaron|transformar|verwandelten (Indefinido)
traslado||Versetzung; Umzug
trimestre||Quartal
ganado|ganar|gewonnen (Partizip)
jubilado|jubilar|in Rente gegangen (Partizip); jubilado = Rentner
asistido|asistir|teilgenommen (Partizip)
limita|limitar|begrenzt (Präsens)
contesta|contestar|antwortet (Präsens)
acabar||beenden, fertig werden; acabar de = gerade (getan haben); sigue sin acabar = ist immer noch nicht fertig
acaso||vielleicht; por si acaso = für alle Fälle
acompañaros|acompañar|euch begleiten
afectaría|afectar|würde betreffen, würde treffen (Konditional)
algún|alguno|irgendein, ein (vor männlichem Nomen)
alumnos|alumno|Schüler (Plural)
ambiente||Atmosphäre, Stimmung; Umwelt
antelación||Vorlauf; con antelación = rechtzeitig, im Voraus
apagarlo|apagar|es löschen, ausschalten
aplazado|aplazar|verschoben (Partizip)
aprobarían|aprobar|würden bestehen; würden genehmigen (Konditional)
arreglado|arreglar|repariert (Partizip)
aseguró|asegurar|versicherte (Indefinido)
autopista||Autobahn
avisarnos|avisar|uns Bescheid geben, uns benachrichtigen
calefacción||Heizung
cambió|cambiar|veränderte sich, änderte (Indefinido)
cierre|cerrar|schließt (Subjuntivo)
colmo||Gipfel; para colmo = zu allem Überfluss
conflictos|conflicto|Konflikte
consigan|conseguir|(dass) sie schaffen (Subjuntivo)
consultar||befragen, um Rat fragen
conteste|contestar|(dass) er antwortet (Subjuntivo)
dejes|dejar|(dass) du lässt (Subjuntivo)
derrumbó|derrumbar|stürzte ein (Indefinido); derrumbarse = einstürzen
detalles|detalle|Details, Einzelheiten
difícil||schwierig, schwer
diminuto||winzig
director||Direktor, Leiter
directora|director|Direktorin, Leiterin
documentos|documento|Unterlagen, Dokumente
durado|durar|gedauert (Partizip)
enero||Januar
enfadado||verärgert, wütend (Spanien, in Lateinamerika: enojado); enfadado con = sauer auf
entró|entrar|kam herein, trat ein (Indefinido)
escucharan|escuchar|(wenn) sie zuhören würden (Imperfecto de subjuntivo)
esperábamos|esperar|wir erwarteten, warteten (Imperfecto)
estará|estar|wird sein (Futur); Vermutung: ist wohl
estaría|estar|wäre, würde sein (Konditional)
estaríamos|estar|wir wären (Konditional)
explicaba|explicar|erklärte (Imperfecto)
extraña|extraño|seltsam; me extraña que = es wundert mich, dass
financiado|financiar|finanziert (Partizip)
fontanero||Klempner (Lateinamerika: plomero)
haberlo|haber|es (getan) haben; de haberlo sabido = hätte ich es gewusst
habéis|haber|ihr habt (Hilfsverb, Präsens)
hubiéramos|haber|wir hätten (Imperfecto de subjuntivo)
impuesto||Steuer
impuestos|impuesto|Steuern
incendio||Brand, Feuer
informados|informado|informiert
ingeniero||Ingenieur
ingenieros|ingeniero|Ingenieure
insoportable||unerträglich
inundaciones|inundación|Überschwemmungen
investigadores|investigador|Forscher (Plural)
jubiló|jubilar|ging in Rente (Indefinido); jubilarse = in Rente gehen
juicio||Prozess, Gerichtsverfahren; Urteilsvermögen
limite|limitar|(dass) er begrenzt (Subjuntivo)
maciza|macizo|massiv
madera||Holz
madrugada||früher Morgen, Morgengrauen; de madrugada = in den frühen Morgenstunden
malentendidos|malentendido|Missverständnisse
mandaron|mandar|schickten (Indefinido)
martes||Dienstag
mensajero||Kurier, Bote
ministro||Minister
multa||Geldstrafe, Bußgeld
mundial||weltweit; el Mundial = die Fußballweltmeisterschaft
nevera||Kühlschrank (Lateinamerika: refrigerador)
ofrecieran|ofrecer|(wenn) sie anbieten würden (Imperfecto de subjuntivo)
olvide|olvidar|vergesse (Subjuntivo); antes de que se me olvide = bevor ich es vergesse
opinión||Meinung
oscuras|oscuro|dunkel; a oscuras = im Dunkeln
pagamos|pagar|wir zahlen, wir zahlten
pareja||Partner, Partnerin; Paar
parábamos|parar|wir hielten an (Imperfecto)
pasaba|pasar|verbrachte (Imperfecto)
pediría|pedir|würde bitten (Konditional)
pillado|pillar|erwischt (Partizip)
portugués||portugiesisch; Portugiese
presentarlo|presentar|es vorlegen, vorstellen
presupuesto||Budget, Haushaltsplan; Kostenvoranschlag
primavera||Frühling
probable||wahrscheinlich
protestado|protestar|protestiert (Partizip)
puerto||Hafen
quedarnos|quedar|(dass wir) bleiben; quedarse = bleiben
quedaron|quedar|blieben, waren dann (Indefinido)
reclamar||sich beschweren, reklamieren
resolver||lösen
resuelva|resolver|(dass) es löst (Subjuntivo)
retraso||Verspätung
revisar||prüfen, durchsehen
reviso|revisar|prüfe (Präsens)
separado|separar|getrennt (Partizip)
solicitud||Antrag
subtítulos|subtítulo|Untertitel
sudamérica||Südamerika
taller||Werkstatt
tardaron|tardar|brauchten (Zeit) (Indefinido); tardar en = brauchen, um
terminó|terminar|endete (Indefinido)
tormenta||Gewitter, Unwetter
tráfico||Verkehr
unión||Union, Verbindung
vais|ir|ihr geht (Präsens); vais a = ihr werdet
virus||Virus
vistazo||Blick; echar un vistazo = einen Blick werfen
viviríamos|vivir|wir würden wohnen (Konditional)
votación||Abstimmung
échale|echar|wirf ihm/darauf (Imperativ mit le); échale un vistazo = wirf einen Blick darauf
últimamente||in letzter Zeit
cántaros|cántaro|Krüge; llover a cántaros = in Strömen regnen
obstante|obstante|no obstante = dennoch, jedoch
partido|partido|das Spiel (Sport); auch: die Partei
precio|precio|der Preis
gasolina|gasolina|das Benzin
consiguiente|consiguiente|por consiguiente = folglich
usa|usar|benutzen (Präsens, er/sie)
presto|prestar|leihen (Präsens, ich)
tal|tal|solch; con tal de que = vorausgesetzt, dass; ¿qué tal? = wie geht's?
devuelvas|devolver|zurückgeben (Subjuntivo, du)
iré|ir|gehen (Futur, ich)
ayúdame|ayudar|hilf mir (Imperativ)
pesar|pesar|wiegen; a pesar de = trotz
siguió|seguir|weitermachen, folgen (Indefinido, er/sie)
trabajando|trabajar|arbeitend (Gerundium)
rio|reír|lachen (Indefinido, er/sie); reírse de = auslachen
calor|calor|die Hitze, die Wärme
ordenado|ordenado|ordentlich
desastre|desastre|die Katastrophe; umgangssprachlich: der Chaot
economía|economía|die Wirtschaft
optimista|optimista|optimistisch
según|según|laut, nach, je nach
hará|hacer|machen (Futur, er/sie); hará buen tiempo = es wird schönes Wetter
buen|bueno|gut (vor einem Substantiv)
aprobar|aprobar|bestehen (Prüfung); genehmigen
echo|echar|werfen (Präsens, ich); echar de menos = vermissen
llevó|llevar|tragen, bringen (Indefinido, er/sie); llevar a cabo = durchführen
cabo|cabo|das Ende, das Kap; llevar a cabo = durchführen
reforma|reforma|die Reform; Renovierung, Umbau
prisa|prisa|die Eile; tener prisa = es eilig haben
vergüenza|vergüenza|die Scham; dar vergüenza = peinlich sein
público|público|öffentlich; als Nomen: das Publikum (el público)
paces|paz|der Frieden; hacer las paces = sich versöhnen
loco|loco|verrückt; volver loco = verrückt werden, mit Objekt: verrückt machen
cae|caer|fallen (Präsens, er/sie); caer bien = sympathisch sein
fía|fiarse|vertrauen (Präsens, er/sie)
instinto|instinto|der Instinkt
presume|presumir|angeben (Präsens, er/sie)
arrepiento|arrepentirse|bereuen (Präsens, ich)
empeñó|empeñarse|darauf bestehen (Indefinido, er/sie)
guerra|guerra|der Krieg
burlan|burlarse|sich lustig machen (Präsens, sie)
optado|optar|sich entscheiden (Partizip)
medicina|medicina|die Medizin
conformó|conformarse|sich zufriedengeben (Indefinido, er/sie)
empate|empate|das Unentschieden
carece|carecer|nicht haben, fehlen (Präsens, er/sie)
experiencia|experiencia|die Erfahrung
abusa|abusar|missbrauchen (Präsens, er/sie)
harté|hartarse|satthaben (Indefinido, ich)
esperar|esperar|warten; hoffen
obligados|obligado|verpflichtet
acercó|acercarse|sich nähern (Indefinido, er/sie)
comprometo|comprometerse|sich verpflichten (Präsens, ich)
ayudarte|ayudar|dir helfen
huyó|huir|fliehen (Indefinido, er/sie)
policía|policía|die Polizei; el policía, la policía = Polizist, Polizistin
o|o|oder
algo||etwas
largo||lang
nadar||schwimmen
paquete||Paket
salsa||Salsa (Tanz); auch: Soße
vecinos|vecino|Nachbarn
verano||Sommer
bonito||hübsch, schön
viejo||alt
perfecto||perfekt
típico||typisch
quejé|quejarse|ich beschwerte mich; quejarse de = sich beschweren über
despedimos|despedirse|wir verabschiedeten uns; despedirse de = sich verabschieden von
amigos|amigo|Freunde
encargo||Auftrag; ich bestelle, ich beauftrage (encargar)
error||Fehler
consiste|consistir|besteht; consistir en = bestehen in, darin bestehen
partes|parte|Teile
preocupo|preocuparse|ich mache mir Sorgen; preocuparse por = sich sorgen um
dedica|dedicarse|widmet sich; dedicarse a = beruflich machen
enseñanza||Unterricht, Lehrberuf
atrevo|atreverse|ich traue mich; atreverse a = sich trauen zu
decírselo|decir|es ihm/ihr sagen
cuento|contar|ich zähle; contar con = zählen auf; el cuento = die Erzählung, das Märchen
reímos|reírse|wir lachten; reírse de = lachen über
chistes|chiste|Witze
actor||Schauspieler
acostumbrarme|acostumbrarse|mich gewöhnen; acostumbrarse a = sich gewöhnen an
horario||Zeiten, Stundenplan
trato|tratar|ich versuche; tratar de = versuchen zu
entenderte|entender|dich verstehen
número||Nummer, Zahl
convirtió|convertirse|wurde; convertirse en = werden zu
intentarlo|intentar|es versuchen
acabo|acabar|ich beende; acabar de = gerade getan haben
huele|oler|riecht; oler a = riechen nach
limón||Zitrone
nuestro||unser
nuestra|nuestro|unsere
nuestros|nuestro|unsere (männlich, Plural)
nuestras|nuestro|unsere (weiblich, Plural)
estos|este|diese (männlich, Plural)
ese||dieser (da); la ese = der Buchstabe S
esos|ese|diese (da, männlich, Plural)
esas|ese|diese (da, weiblich, Plural)
vecina|vecino|Nachbarin
aquel||jener
tardamos|tardar|wir brauchten (Zeit); tardar en = brauchen, um
hora||Stunde; Uhrzeit; qué hora = wie spät; a qué hora = um wie viel Uhr; ya es hora = es ist Zeit
fumar||rauchen
llover||regnen
confío|confiar|ich vertraue; confiar en = vertrauen
insistió|insistir|bestand darauf; insistir en = bestehen auf
pagar||bezahlen
plaza||Platz
fijé|fijarse|mir fiel auf; fijarse en = achten auf
sus|su|seine, ihre (Plural)
negó|negarse|weigerte sich; negarse a = sich weigern zu
firmar||unterschreiben
llamarte|llamar|dich anrufen
ganas||Lust; tener ganas de = Lust haben auf
embargo||sin embargo = trotzdem, jedoch
suspendió|suspender|ist durchgefallen; suspender = durchfallen
tanto||so viel; por lo tanto = deshalb; por tanto = deshalb, also; mientras tanto = inzwischen; tanto mejor = umso besser
barato||billig
además||außerdem
prefiere|preferir|bevorzugt, mag lieber
contestabas|contestar|du hast geantwortet (Imperfecto)
sino||sondern (nach Verneinung)
cuanto||en cuanto = sobald; cuanto más = je mehr; cuanto antes = so bald wie möglich
iremos|ir|wir werden gehen, fahren
decisión||Entscheidung
pregunta||Frage
paseo||Spaziergang; dar un paseo = spazieren gehen
abuelo||Großvater
cumple|cumplir|erfüllt; cumplir años = Geburtstag haben, alt werden
cien||hundert
mes||Monat
ilusión||Vorfreude, Hoffnung; hacer ilusión = freuen auf
entrar||hineingehen, eintreten
caso||Fall; hacer caso = beachten, auf jemanden hören
esa|ese|diese
evidente||offensichtlich
proyecto||Projekt
propuesta||Vorschlag
planificado|planificar|geplant
será|ser|wird sein; findet statt (bei Ereignissen); Vermutung: ist wohl
sala||Saal, Raum
reservada|reservar|reserviert
harto||satt; estar harto de = es satthaben
basada|basar|basiert; estar basado en = beruhen auf
novela||Roman
gran|grande|groß (vor Nomen)
éxito||Erfolg
mientras||während
preparaba|preparar|bereitete zu (Imperfecto)
jardín||Garten
encontré|encontrar|ich fand (Indefinido)
había|haber|hatte (Hilfsverb, Plusquamperfekt); es gab
llevábamos|llevar|wir … schon (llevar + Gerundium = seit … tun)
esperando|esperar|wartend
vuelo||Flug
cancelado|cancelar|gestrichen, abgesagt
sentaba|sentarse|setzte mich (Imperfecto)
planteado|plantearse|überlegt; plantearse algo = über etwas nachdenken
extranjero||Ausland; en el extranjero = im Ausland
mensaje||Nachricht; Botschaft (Ansprache)
obra||Werk (Kunstwerk, Buch); Bauarbeiten, Baustelle
ni||nicht einmal; ni una noche = keine einzige Nacht; ni una vez = kein einziges Mal
aunque||obwohl, auch wenn
saldremos|salir|wir werden losgehen; salir de excursión = einen Ausflug machen
excursión||Ausflug
terraza||Terrasse
sorprendió|sorprender|überraschte
hubieran|haber|hätten (Subjuntivo Plusquamperfekt)
invitado|invitar|eingeladen
momento||Moment
reparar||reparieren
reparado|reparar|repariert (Partizip)
presupuestado|presupuestar|veranschlagt (Partizip)
presupuestar||veranschlagen, im Budget vorsehen
instante||Augenblick, Moment
finalizar||enden; abschließen
finaliza|finalizar|endet (finalizar)
intente|intentar|versuche (Subjuntivo); por mucho que lo intente = so sehr ich es auch versuche
consigo|conseguir|ich schaffe es; auch: mit sich
entenderlo|entender|es verstehen
primera|primero|erste; por primera vez = zum ersten Mal
escrita|escribir|geschrieben
cambiaron|cambiar|tauschten, änderten
necesitas|necesitar|du brauchst
dejo|dejar|ich lasse, leihe (dejar)
sin||ohne
explicado|explicar|erklärt
veces|vez|Male; tres veces = dreimal; a veces = manchmal
sigue|seguir|macht weiter, ist immer noch; folgt; sigue siendo = ist immer noch; sigue sin entenderlo = versteht es immer noch nicht
dejé|dejar|ich ließ (liegen)
dímelo|decir|sag es mir
conocerte|conocer|dich kennenlernen
quedan|quedar|bleiben übrig; nos quedan = uns bleiben
solo||nur; allein (está solo = ist allein)
solos|solo|allein (Plural)
vacaciones||Urlaub, Ferien
pena||Kummer; Strafe; pena de muerte = Todesstrafe; me da pena = es tut mir leid; vale la pena = es lohnt sich
tan||so; tan rápido como = so schnell wie
firmaría|firmar|würde unterschreiben
nada||nichts
leerlo|leer|es lesen
hubieras|haber|hättest (Subjuntivo Plusquamperfekt)
avisado|avisar|Bescheid gesagt
habría|haber|hätte (Konditional)
recogido|recoger|abgeholt
serían|ser|wären; dürften gewesen sein (Vermutung)
importaría|importar|würde ausmachen; ¿te importaría …? = würde es dir etwas ausmachen …?
cerrar||schließen
preocupes|preocuparse|(dass) du dir Sorgen machst; no te preocupes = mach dir keine Sorgen
ocurrirá|ocurrir|wird einfallen (ocurrírsele a alguien)
completo||vollständig; por completo = völlig
cumpleaños||Geburtstag
acostumbrarás|acostumbrarse|du wirst dich gewöhnen
ritmo||Rhythmus
esto||das, dies
jefe||Chef
final||Ende; la final = das Finale; al final = am Ende
queja|quejarse|beschwert sich
pero||aber
chico||Junge, junger Mann
restaurante||Restaurant
llovió|llover|es regnete (llover = regnen)
perro||Hund
veranos|verano|Sommer (Plural); todos los veranos = jeden Sommer
encontrado|encontrar|gefunden (encontrar = finden)
tus|tu|deine (Plural)
durante||während, lang (Zeitraum)
edad||Alter; la Edad Media = das Mittelalter
pasas|pasar|reichst, gibst (pasar); ¿me pasas …? = gibst du mir …?
les|les|ihnen (indirektes Objekt)
genial||toll, genial
fantástico||fantastisch, toll
irías|ir|würdest gehen (ir)
conmigo||mit mir
lesionó|lesionarse|verletzte sich (lesionarse)
jugando|jugar|spielend, beim Spielen (jugar)
cambio||Wechsel, Änderung, Wandel; en cambio = dagegen, hingegen; a cambio = dafür, im Gegenzug; auch: ich ändere (cambiar), ich ziehe mich um (cambiarse)
alegré|alegrarse|ich freute mich (alegrarse)
aguacate|aguacate|Avocado (Mexiko, Mittelamerika, Spanien u. a., aus dem Nahuatl)
guacamole|guacamole|Guacamole (Avocadocreme, aus dem Nahuatl)
millones|millón|Millionen
ustedes|ustedes|ihr (Lateinamerika); Sie (Plural)
estrenar|estrenar|zum ersten Mal benutzen oder tragen; uraufführen (Film, Theaterstück)
tutear|tutear|duzen
mundo|mundo|Welt
gallego|gallego|Galicisch; galicisch
euskera|euskera|Baskisch
tenés|tener|du hast (mit vos)
comunidades|comunidad|Gemeinschaften; comunidades autónomas = autonome Regionen
autónomas|autónomo|autonom
celular|celular|Handy (Lateinamerika)
carro|carro|Auto (Mexiko, Kolumbien, Venezuela); sonst: Karren
auto|auto|Auto (Argentinien, Chile, Uruguay)
autobús|autobús|Bus
camión|camión|Lkw; in Mexiko: Bus
colectivo|colectivo|kollektiv; in Argentinien: Bus
guagua|guagua|Bus (Kuba, Puerto Rico, Kanaren)
zumo|zumo|Saft (Spanien)
naranja|naranja|Orange
patata|patata|Kartoffel (Spanien)
papa|papa|Kartoffel (Lateinamerika); el papa = der Papst
jugo|jugo|Saft (Lateinamerika)
palta|palta|Avocado (Peru, Bolivien, Chile, Argentinien, Uruguay)
guay|guay|cool (Spanien)
chido|chido|cool (Mexiko)
chévere|chévere|cool, toll (Kolumbien, Venezuela)
bacán|bacán|cool (Chile, Peru)
vosotros|vosotros|ihr (Spanien)
venís|venir|ihr kommt (Spanien)
vos|vos|du (Argentinien, Uruguay)
sos|ser|du bist (mit vos)
aires|aire|Lüfte; Buenos Aires (Stadt)
sobremesa|sobremesa|Zusammensitzen am Tisch nach dem Essen
duró|durar|dauerte
horas|hora|Stunden
menú|menú|Menü; menú del día = Tagesmenü
vale|vale|okay (Spanien)
ahorita|ahorita|gleich (Mexiko, auch: irgendwann später)
estreno|estrenar|ich benutze/trage zum ersten Mal
unos|uno|einige, ein paar
mates|mate|Mate (Getränk)
tuteamos|tutear|wir duzen uns
catalán|catalán|Katalanisch
castellano|castellano|Spanisch (Kastilisch)
andalucía|Andalucía|Andalusien
comunidad|comunidad|Gemeinschaft; comunidad autónoma = autonome Region
poblada|poblado|bevölkert
lengua|lengua|Sprache; Zunge
oficial|oficial|offiziell; lengua oficial = Amtssprache
países|país|Länder

a||zu, nach; vor Personen als Objekt: persönliches a
abierta|abierto|offen, geöffnet
abrigo||Mantel
abuela||Großmutter
aburrida|aburrido|langweilig (ser); gelangweilt (estar)
aburrido||langweilig (ser); gelangweilt (estar)
aburro|aburrirse|me aburro = ich langweile mich
acostó|acostarse|se acostó = ging ins Bett
acuerdo||Abkommen, Einigung; de acuerdo = einverstanden; me acuerdo = ich erinnere mich (acordarse)
aeropuerto||Flughafen
al||a + el: zum, zur
alegra|alegrar|me alegra = es freut mich
alegro|alegrarse|me alegro = ich freue mich
alguna|alguno|irgendeine; alguna vez = schon einmal
ana||Ana (Name)
antes||vorher, früher; antes de que = bevor
apaga|apagar|mach aus!
apagó|apagarse|se apagó = ging aus
apartamento||Wohnung
aprendo|aprender|ich lerne
aquí||hier
así||so; así que = also; ¡así se hace! = so macht man das!
ayer||gestern
ayudar||helfen
ayudarme|ayudar|mir helfen
año||Jahr; el año que viene = nächstes Jahr
años|año|Jahre
aún||noch
balcón||Balkon
barcelona||Barcelona
berlín||Berlin
bien||gut
buena|bueno|gut
busco|buscar|ich suche
cabeza||Kopf
cada||jeder, jede; cada vez que = jedes Mal, wenn
café||Kaffee; Café
caminado|caminar|gegangen, spaziert
caminamos|caminar|wir gingen, gehen
cansada|cansado|müde
cansado||müde
caro||teuer
carrera||Studium
carta||Brief; Karte (Speisekarte, Spielkarte); carta náutica = Seekarte
casa||Haus; en casa = zu Hause
casó|casarse|heiratete; se casó con = heiratete (jemanden)
cayó|caer|fiel (Indefinido); se me cayó = mir ist … heruntergefallen; me cayó bien = war mir sympathisch
centro||Zentrum
chaqueta||Jacke
chile||Chile
cine||Kino
claro||klar
cobran|cobrar|bekommen (Geld)
colegio||Schule
colonia||Köln
comida||Essen
comido|comer|gegessen
competencia||Konkurrenz
compraría|comprar|ich würde kaufen
compré|comprar|ich kaufte
con||mit
conocimos|conocerse|nos conocimos = wir lernten uns kennen
contestar||antworten
correo||Post; correo electrónico = E-Mail
creo|creer|ich glaube
cuando||wenn, als
cuenta||Rechnung; Konto; darse cuenta = merken; por su cuenta = auf eigene Faust; erzählt, zählt (contar); ¡cuenta! = erzähl!
cómo||wie
de||von, aus
deberías|deber|du solltest
del||de + el: vom, des
demasiado||zu (sehr)
departamento||Abteilung; in Lateinamerika: Wohnung
depende|depender|hängt ab
desde||seit, ab; desde hace = seit
di|dar|me di cuenta = ich merkte; ich gab
dicho|decir|gesagt
diez||zehn; ¡de diez! = erstklassig (wie die Note 10)
digas|decir|no se lo digas = sag es ihm nicht
dije|decir|ich sagte
domingos|domingo|los domingos = sonntags
dormido|dormir|geschlafen
dormir||schlafen
dormí|dormir|ich schlief
dos||zwei
doy|dar|ich gebe
ducha|ducharse|se ducha = duscht
duele|doler|tut weh
duelen|doler|tun weh
dónde||wo
el||der (Artikel)
electrónico||elektronisch; correo electrónico = E-Mail
ella||sie
email||E-Mail
empecé|empezar|ich fing an
empresa||Firma, Unternehmen
en||in, an, auf
enamoró|enamorarse|se enamoró de = verliebte sich in
encanta|encantar|me encanta = ich liebe es
encontrar||finden
encontrarlo|encontrar|ihn, es finden
entiendas|entender|(damit) du verstehst (Subjuntivo)
envíamelo|enviar|schick es mir!
era|ser|war (Imperfecto)
es|ser|ist
escribirte|escribir|dir schreiben
escribiste|escribir|du schriebst
escrito|escribir|geschrieben
eso||das; por eso = deshalb
españa||Spanien
español||Spanisch; spanisch; Spanier
espero|esperar|ich hoffe; ich warte
esta|este|diese
estaba|estar|war (Imperfecto)
estado||Staat; Zustand; golpe de Estado = Putsch (auch: gewesen, von estar)
estamos|estar|wir sind
estar||sein (Zustand, Ort)
estoy|estar|ich bin
estudio||Studie; Studium; Studio (Fernsehen, Radio); Arbeitszimmer; (yo) estudio = ich lerne, studiere (estudiar)
estudios|estudio|Studium; Studien; Studios (Fernsehen, Radio)
estuvo|estar|war (Indefinido)
está|estar|ist (Zustand, Ort)
estás|estar|du bist
estés|estar|(dass) du bist (Subjuntivo)
euros|euro|Euro
explicar||erklären
explico|explicar|ich erkläre
explicármelo|explicar|es mir erklären
faltan|faltar|fehlen
favor||Gefallen; por favor = bitte; a favor = dafür, für; a favor de = für
fiesta||Party, Fest
fin||Ende; fin de semana = Wochenende; por fin = endlich; poner fin a = beenden
firma||Unterschrift (auch: unterschreibt, unterschreib!, von firmar)
flores|flor|Blumen
folleto||Prospekt, Broschüre
fotos|foto|Fotos
fría|frío|kalt
frío||kalt; hace frío = es ist kalt
fuera||draußen; fuera de = außerhalb; si fuera = wenn ich wäre (ser)
fuimos|ir|wir gingen, fuhren
fútbol||Fußball
gimnasio||Fitnessstudio
gracias||danke; gracias a = dank
grande||groß
gusta|gustar|gefällt
gustan|gustar|gefallen
gustaría|gustar|me gustaría = ich hätte gern
ha|haber|hat (Hilfsverb)
habla|hablar|spricht; se habla = man spricht; habla de … = erzähl von … (Imperativ, tú)
hace|hacer|macht; hace frío = es ist kalt; hace viento = es ist windig; hace dos semanas = vor zwei Wochen; hace más de = vor mehr als
haciendo|hacer|machend
haciéndolo|hacer|es machend
hacía|hacer|machte; hacía frío = es war kalt; hacía calor = es war warm; hacía tanto frío = es war so kalt; hacía tanto calor = es war so heiß
haría|hacer|ich würde machen
harías|hacer|du würdest machen
has|haber|hast (Hilfsverb)
hay||es gibt; hay que = man muss
he|haber|habe (Hilfsverb)
hemos|haber|haben (wir, Hilfsverb)
hermana||Schwester
hermano||Bruder
hiciste|hacer|du machtest
hijo||Sohn
hotel||Hotel
hoy||heute
idea||Idee
importante||wichtig
informe||Bericht
instituto||Gymnasium, weiterführende Schule
inteligente||intelligent
interesa|interesar|interessiert
ir||gehen, fahren
juan||Juan (Name)
jugábamos|jugar|wir spielten (Imperfecto)
junto||junto a = neben, bei; junto al = neben dem; junto al mar = am Meer
la||die (Artikel); sie, es (Objekt)
las||die (Plural); sie (Objekt)
le||ihm, ihr (Objekt)
levantado|levantarse|aufgestanden
levanto|levantarse|me levanto = ich stehe auf
levanté|levantarse|me levanté = ich stand auf
leyendo|leer|lesend
leía|leer|ich las (Imperfecto)
libros|libro|Bücher
listas|listo|fertig
listo||fertig (estar); klug (ser)
listos|listo|fertig
llamado|llamar|angerufen; gerufen, genannt; llamado a filas = einberufen
llamas|llamarse|te llamas = du heißt
llamo|llamar|ich rufe an; me llamo = ich heiße
llamó|llamar|rief an
llaves|llave|Schlüssel
llegues|llegar|(wenn) du ankommst (Subjuntivo)
lleva|llevar|trägt, bringt, nimmt mit; lleva tres días aquí = ist seit drei Tagen hier; lleva años = seit Jahren (lleva años buscando = sucht seit Jahren)
llevo|llevar|ich trage, bringe; llevo tres años = ich bin seit drei Jahren
lloviendo|llover|regnend
llovía|llover|es regnete (Imperfecto)
llueva|llover|(dass) es regnet (Subjuntivo)
llueve|llover|es regnet
lluvia||Regen
llámame|llamar|ruf mich an!
llévate|llevarse|nimm mit!
lo||es, ihn (Objekt); mit Adjektiv das: lo peor = das Schlimmste
los||die (Plural); sie (Objekt, Plural)
lugar||Ort; en tu lugar = an deiner Stelle
luz||Licht
madre||Mutter
madrid||Madrid
mamá||Mama
mantel||Tischdecke
mar||das Meer (el mar, la mar sagen Seeleute und Dichter)
radio||das Radio (in Spanien la radio, in Lateinamerika oft el radio)
mañana||morgen; Morgen; esta mañana = heute Morgen; por la mañana = morgens; de la mañana = Morgen- (al sol de la mañana = in der Morgensonne)
mañanas|mañana|todas las mañanas = jeden Morgen
me||mich, mir
mejor||besser; beste (mi mejor amigo = mein bester Freund)
menudo||a menudo = oft
mi||mein, meine
mis|mi|meine (Plural)
molesta|molestar|stört
mucha|mucho|viel
mucho||viel; sehr
muy||sehr
mándamelo|mandar|schick es mir!
más||mehr
médico||Arzt
méxico||Mexiko
mí||mir, mich (nach Präposition)
móvil||Handy (Spanien); beweglich, mobil
música||Musik
niña||Mädchen
niño||Kind, Junge; de niño = als Kind
no||nein; nicht
nombre||Name
nos||uns
nunca||nie
ojalá||hoffentlich
olvidé|olvidar|ich vergaß
olvidó|olvidar|se me olvidó = ich habe vergessen
pablo||Pablo (Name)
padre||Vater
padres|padre|Eltern
paella||Paella
para||für; um zu; para que = damit; auch: hält an (parar: si paramos, para = halten wir, hält er)
parece|parecer|scheint; qué te parece = was hältst du davon
parque||Park
pasado||vergangen; el año pasado = letztes Jahr; hemos pasado = wir haben verbracht (pasar); han pasado = sind vergangen
paseamos|pasear|wir spazierten
película||Film
pensión||Rente
pequeña|pequeño|klein
pequeño||klein
perdido|perder|verloren
perdí|perder|ich verlor
perú||Peru
pienso|pensar|ich denke; auch: das Tierfutter (el pienso)
pies|pie|Füße
piso||Wohnung (Spanien); Stockwerk
playa||Strand
podrías|poder|könntest du
política||Politik
por||durch, wegen, für (Preis), per
posible||möglich
puedes|poder|du kannst
puedo|poder|ich kann
puerta||Tür
puntuales|puntual|pünktlich
que||dass; der, die, das (Relativpronomen)
queda|quedar|bleibt (se queda aquí = bleibt hier); bleibt übrig; steht (Kleidung)
quedamos|quedarse|nos quedamos = wir bleiben, wir blieben (ohne nos meist: wir verabreden uns)
quedaremos|quedarse|wir werden bleiben
queremos|querer|wir wollen
quería|querer|ich wollte; ich hätte gern
quiero|querer|ich will
quisiera|querer|ich hätte gern (höflich)
qué||was; wie; por qué = warum
razón||Grund; tener razón = recht haben
reciben|recibir|bekommen
recuerdo|recordar|ich erinnere mich; als Nomen: Erinnerung, Andenken (como recuerdo = als Erinnerung)
regalo||Geschenk
repente||de repente = plötzlich
responder||antworten
rica|rico|lecker (estar); reich (ser)
rico||reich (ser); lecker (estar)
riquísima|rico|sehr lecker
ruido||Lärm
sabía|saber|ich wusste
sale|salir|fährt ab, geht hinaus
se||sich; man; statt le vor lo, la
seamos|ser|(dass) wir sind (Subjuntivo)
segura|seguro|sicher
seguro||sicher; estar seguro de = sicher sein
semana||Woche
semanas|semana|Wochen
sería|ser|wäre
sevilla||Sevilla
si||wenn, ob
siete||sieben
sillas|silla|Stühle
simpática|simpático|nett, sympathisch
son|ser|sind
sonó|sonar|klingelte
sopa||Suppe
su||sein, ihr
sucio||schmutzig
sueño|soñar|ich träume; Traum; Schlaf, Müdigkeit: tener sueño = müde sein
sé|saber|ich weiß
tarda|tardar|braucht (Zeit)
tarde||spät; Nachmittag; más tarde = später; de la tarde = nachmittags, abends; esta tarde = heute Nachmittag, heute Abend; por la tarde = nachmittags
te||dich, dir
teléfono||Telefon
temprano||früh
tenga|tener|(dass) er, sie hat (Subjuntivo)
tengas|tener|(dass) du hast (Subjuntivo)
tengo|tener|ich habe
terminé|terminar|ich beendete
ti||dich, dir (nach Präposition)
tiempo||Zeit; Wetter; a tiempo = rechtzeitig
tiene|tener|hat; nos tiene amarrados = hält uns fest (im Hafen)
tienes|tener|du hast
todas|todo|alle
todavía||noch
todo||alles; ganz; todo el = der ganze; todo el día = den ganzen Tag; todo el mundo = alle, jeder
toda|todo|ganz; toda la = die ganze; toda la noche = die ganze Nacht
todos|todo|alle
trabajado|trabajar|gearbeitet
trabajar||arbeiten
trabajé|trabajar|ich arbeitete
tren||Zug
tres||drei
tu||dein, deine
tuviera|tener|hätte (si tuviera = wenn ich hätte)
tuviese|tener|hätte (Nebenform von tuviera)
tú||du
un||ein
una||eine
va|ir|geht
vamos|ir|wir gehen
vaso||Glas
vayas|irse|te vayas = (bevor) du gehst (Subjuntivo)
vemos|ver|wir sehen; nos vemos = wir sehen uns
venga|venir|(dass) sie kommt (Subjuntivo)
vengas|venir|(dass) du kommst (Subjuntivo)
venido|venir|gekommen
veo|ver|ich sehe
ver||sehen
verdad||Wahrheit; de verdad = echt, wirklich
verla|ver|sie sehen
vez||Mal; alguna vez = schon einmal; cada vez más = immer mehr; a la vez = gleichzeitig; de vez en cuando = ab und zu
viajamos|viajar|wir reisten
viajaría|viajar|ich würde reisen
viaje||Reise
viene|venir|kommt
viernes||Freitag
vine|venir|ich kam
visité|visitar|ich besuchte
viviendo|vivir|lebend, wohnend
vivió|vivir|lebte, wohnte
vivo||lebendig, am Leben (auch: ich lebe, von vivir)
vivía|vivir|wohnte, lebte (Imperfecto, yo / él, ella, usted)
voy|ir|ich gehe
y||und
ya||schon; jetzt
yo||ich
él||er; ihn (nach Präposition)
siempre||immer
ellas||sie (Plural, weiblich)
ellos||sie (Plural)
usted||Sie (höflich)
nosotros||wir
alemania||Deutschland
austria||Österreich
suiza||die Schweiz
colombia||Kolumbien
banco||Bank
boda||Hochzeit
concierto||Konzert
reunión||Besprechung, Treffen
oficina||Büro
teatro||Theater
tienda||Laden, Geschäft
ventanas|ventana|Fenster (Plural)
platos|plato|Teller (Plural)
hermanas|hermana|Schwestern
tío||Onkel
lunes||Montag
media||halb; y media = halb (bei Uhrzeiten)
guapo||hübsch, gutaussehend
guapa|guapo|hübsch
ahorro||das Sparen, Ersparnis; auch: ich spare (ahorrar)
dinero||Geld
bici||Fahrrad
libro||Buch
fruta||Obst
verdura||Gemüse
respuesta||Antwort
futuro||Zukunft; auch: zukünftig
gafas||Brille
mercado||Markt
huelga||Streik
invitación||Einladung
fácil||leicht, einfach
llegar||ankommen
mando||Führung, Kommando; ich schicke, ich habe das Sagen (mandar)
necesito|necesitar|ich brauche
niños|niño|Kinder
noche||Nacht, Abend; por la noche = nachts, abends; de noche = nachts; de la noche = abends, nachts
este||dieser; als Nomen: der Osten; el este = der Osten; del este = des Ostens; viento del este = Ostwind
estas|este|diese (Plural)
valencia||Valencia
bilbao||Bilbao
málaga||Málaga
ocho||acht
cinco||fünf
lista||Liste; als Adjektiv: klug (ser), fertig (estar)
normalmente||normalerweise
felices|feliz|glückliche, frohe; ¡Felices Reyes! = Schönen Dreikönigstag!
reyes|rey|Könige; los Reyes Magos = die Heiligen Drei Könige
procesiones|procesión|Prozessionen
rosa||Rose; rosa
batalla||Schlacht
tomates|tomate|Tomaten
día||Tag; de día = tagsüber
muertos|muerto|Tote
feliz||glücklich, froh
navidad||Weihnachten
nuevo||neu; Año Nuevo = Neujahr; de nuevo = wieder
menos||weniger; más o menos = ungefähr; por lo menos = mindestens; al menos = mindestens; bei Uhrzeiten: vor (las ocho menos cuarto = 7:45)
cuarto||vierter; Viertel; Zimmer
cuesta|costar|kostet; cuesta creer = es ist kaum zu glauben; la cuesta = der Hang, die Steigung
paciencia||Geduld
deberes||Hausaufgaben
deporte||Sport
periódico||Zeitung
pronto||bald; de pronto = plötzlich
terminado|terminar|beendet (Partizip)
trasnochando|trasnochar|lange aufbleiben; ¿Trasnochando? = Noch wach?
buenos|bueno|gute; ¡Buenos días! = Guten Morgen!
buenas|bueno|gute; ¡Buenas tardes! = Guten Tag!, ¡Buenas noches! = Guten Abend!
días|día|Tage
tardes|tarde|Nachmittage
noches|noche|Nächte, Abende
abuelos|abuelo|Großeltern
aceptaría|aceptar|ich würde annehmen
apetece|apetecer|¿te apetece? = hast du Lust auf?
bombones|bombón|Pralinen
casada|casado|verheiratet
ciudad||Stadt
cola||Warteschlange; hacer cola = anstehen
constipada|constipado|erkältet
constipado||erkältet
control||Kontrolle; control remoto = Fernbedienung
delante||vorn, davor; delante de = vor; delante del = vor dem; poner delante = vorlegen, hinlegen
dirías|decir|du würdest sagen
disfrazar|disfrazarse|disfrazarse = sich verkleiden
distancia||Entfernung; mando a distancia = Fernbedienung
encantaría|encantar|me encantaría = ich würde sehr gern
equivocado|equivocarse|me he equivocado = ich habe mich geirrt
equivoqué|equivocarse|me equivoqué = ich habe mich geirrt
fiestas|fiesta|Feste, Feiertage
ganga||Schnäppchen
gastos|gasto|Ausgaben, Kosten
han|haber|haben (sie, Hilfsverb)
helado||Eis (Speiseeis); als Adjektiv: eisig, eiskalt, gefroren (un viento helado = ein eisiger Wind)
helada|helado|eisig, eiskalt, gefroren; als Nomen: der Frost
igualmente||trotzdem; ebenso, gleichfalls
igual||gleich; me da igual = das ist mir egal
inocente||unschuldig; ¡Inocente! = Reingelegt! (28. Dezember)
larga|largo|lang
lavado|lavarse|gewaschen
lavó|lavarse|se lavó = wusch sich
leído|leer|gelesen
lloviera|llover|(wenn es) regnen würde
lloviese|llover|(wenn es) regnen würde
maestro||Lehrer (vor allem Grundschule)
miedo||Angst; tener miedo a/de = Angst haben vor; dar miedo = Angst machen
mudé|mudarse|me mudé = ich bin umgezogen
necesita|necesitar|braucht
noticias|noticia|Nachrichten
nuevas|nuevo|neue
oferta||Angebot
paciente||geduldig; Patient
pasada|pasado|vergangen; la semana pasada = letzte Woche
pasarías|pasar|würdest du reichen
pasear||spazieren gehen
patrias|patrio|Fiestas Patrias = Nationalfeiertage (Chile)
pelo||Haar
perdimos|perder|wir verloren; nos perdimos = wir haben uns verlaufen
perros|perro|Hunde
pierna||Bein
pilas|pila|Batterien
podríamos|poder|wir könnten
prestar||leihen
prestármelos|prestar|sie mir leihen
remoto||fern; control remoto = Fernbedienung
resfriada|resfriado|erkältet
resfriado||erkältet; Erkältung
rompió|romper|brach, zerbrach (Indefinido); se rompió = brach sich; rompió a llover = es fing heftig an zu regnen
roto|romperse|gebrochen, kaputt
rápidamente||schnell
rápido||schnell
sal||Salz
saldríamos|salir|wir würden hinausgehen
subido|subir|gestiegen
traído|traer|mitgebracht
ventana||Fenster
verte|ver|dich sehen
viajado|viajar|gereist
visito|visitar|ich besuche
visto|ver|gesehen; me visto (vestirse) = ich ziehe mich an
zapatos|zapato|Schuhe
conferencia|conferencia|Konferenz, Vortrag
ayuntamiento|ayuntamiento|Rathaus, Stadtverwaltung
increíble|increíble|unglaublich
cambiado|cambiar|verändert (Partizip)
llena|lleno|voll (weiblich); se llena de = füllt sich mit; luna llena = Vollmond
pescador|pescador|Fischer
vestido|vestido|Kleid; als Partizip: gekleidet, angezogen
vestida|vestido|gekleidet, angezogen (weiblich: vestida de negro = schwarz gekleidet)
llevaba|llevar|trug (Imperfecto)
seda|seda|Seide
pura|puro|rein (weiblich)
dirección|dirección|Adresse; Richtung; Leitung (einer Firma)
correcta|correcto|richtig (weiblich)
resultados|resultado|Ergebnisse
serán|ser|werden sein (Futur)
publicados|publicar|veröffentlicht (Partizip, Plural)
despierta|despierto|wach (weiblich)
maduro|maduro|reif
plátanos|plátano|Bananen
verdes|verde|grün; unreif (Plural)
camarero|camarero|Kellner
esperamos|esperar|wir warteten, wir warten
soleado|soleado|sonnig
llenas|lleno|voll (weiblich, Plural)
timbre|timbre|Klingel
callaron|callarse|verstummten (Indefinido)
cobertura|cobertura|Empfang (Handy), Abdeckung
quién|quién|wer
culpable|culpable|schuldig; der Täter, die Schuldige
contaba|contar|erzählte (Imperfecto)
mismas|mismo|dieselben (weiblich, Plural)
historias|historia|Geschichten
justo|justo|genau, gerade; gerecht
luego|luego|dann, später
oscuridad|oscuridad|Dunkelheit
practicando|practicar|übend (Gerundium)
piano|piano|Klavier
guitarra||Gitarre
nieve|nieve|Schnee
apenas|apenas|kaum
llovido|llover|geregnet (Partizip)
cuántas|cuánto|wie viele (weiblich)
mudado|mudarse|umgezogen (Partizip)
casamos|casarse|wir heirateten
encuentro|encontrarse|ich finde; me encuentro mal = mir geht es schlecht; als Nomen: Begegnung, Treffen (el encuentro)
mal|mal|schlecht
vida|vida|Leben
reído|reírse|gelacht (Partizip)
caí|caerse|ich fiel (Indefinido)
río|río|Fluss
latinoamérica|Latinoamérica|Lateinamerika
alguien|alguien|jemand
mudanza|mudanza|Umzug
normal|normal|normal
escríbeme|escribir|schreib mir (Imperativ)
dudo|dudar|ich bezweifle
nadie|nadie|niemand
hayáis|haber|ihr habt (Subjuntivo)
llegaran|llegar|ankämen (Imperfecto de subjuntivo)
elige|elegir|wähle, such dir aus (Imperativ)
guste|gustar|gefalle (Subjuntivo)
admitirlo|admitir|es zugeben
hasta|hasta|bis
termines|terminar|du beendest, fertig bist (Subjuntivo)
principiante|principiante|Anfänger
sorprendentemente|sorprendente|erstaunlich, überraschend
diseñado|diseñar|entworfen (Partizip)
arquitecto|arquitecto|Architekt
famoso|famoso|berühmt
costa|costa|Küste
cualquier|cualquiera|irgendein, jede beliebige
cosa|cosa|Sache, Ding
mitad|mitad|Hälfte
intérprete|intérprete|Dolmetscher, Dolmetscherin
naciones|nación|Nationen
instrucciones|instrucción|Anweisungen
unidas|unido|vereint (weiblich, Plural); Naciones Unidas = Vereinte Nationen
factura|factura|Rechnung
pasa|pasar|passiert; geht vorbei, fährt durch; pasa la noche = verbringt die Nacht; ¿qué pasa? = was ist los?
zaragoza|Zaragoza|Saragossa (Stadt in Spanien)
cuándo|cuándo|wann
traducción|traducción|Übersetzung
paraguas|paraguas|Regenschirm
mandar|mandar|schicken
receta|receta|Rezept
encuentres|encontrar|du findest (Subjuntivo)
cuentes|contar|du erzählst (Subjuntivo); no se lo cuentes = erzähl es nicht
enseño|enseñar|ich zeige; ich lehre
devuélveme|devolver|gib mir zurück (Imperativ)
hayas|haber|du hast (Subjuntivo)
entere|enterarse|erfahre (Subjuntivo)
otros|otro|andere (Plural)
acostarlos|acostar|sie ins Bett bringen
regalamos|regalar|wir schenkten, wir schenken
bicicleta|bicicleta|Fahrrad
comunicaron|comunicar|teilten mit (Indefinido)
quejarte|quejarse|dich beschweren
levantarme|levantarse|aufstehen (ich)
falta|faltar|fehlt; hacer falta = nötig sein
cosas|cosa|Sachen, Dinge
demás|demás|übrige; los demás = die anderen
historia|historia|Geschichte
acaban|acabar|gehen zu Ende; se me acaban = mir gehen aus; acaban de llegar = sie sind gerade angekommen
después|después|danach, nach; después de = nach
entrenamiento|entrenamiento|Training
músculos|músculo|Muskeln
alegraría|alegrar|würde freuen (Konditional)
vinieras|venir|kämest (Imperfecto de subjuntivo)
alcanza|alcanzar|reicht; erreicht
hubiera|haber|hätte (Imperfecto de subjuntivo)
cogido|coger|genommen, erwischt (Partizip)
diría|decir|würde sagen (Konditional)
ayudaría|ayudar|würde helfen (Konditional)
imaginado|imaginar|vorgestellt (Partizip)
deberíamos|deber|wir sollten (Konditional)
quedarais|quedarse|ihr bliebet (Imperfecto de subjuntivo)
terco|terco|stur
habríamos|haber|wir hätten (Konditional)
molestaría|molestar|würde stören (Konditional)
pusiera|poner|stellte, machte an (Imperfecto de subjuntivo)
avisó|avisar|sagte Bescheid (Indefinido)
personas|persona|Personen, Leute
acabado|acabar|zu Ende gegangen (Partizip)
batería|batería|Akku, Batterie; Schlagzeug
adaptado|adaptarse|eingelebt, angepasst (Partizip)
corté|cortarse|ich schnitt (mich) (Indefinido)
dedo|dedo|Finger
cocinando|cocinar|kochend (Gerundium)
fecha|fecha|Datum, Termin
quitó|quitarse|zog aus (Indefinido)
porque|porque|weil
concentrar|concentrarse|konzentrieren
acordar||vereinbaren, sich einigen auf
quejó|quejarse|beschwerte sich (Indefinido)
date|darse|gib dir; date prisa = beeil dich
pregunto|preguntarse|ich frage (mich)
ten|tener|hab (Imperativ); ten cuidado = pass auf
cuidado|cuidado|Vorsicht, Sorgfalt
resfriarte|resfriarse|dich erkälten
pasar|pasar|vorbeigehen, verbringen, passieren; hacerse pasar por = sich ausgeben als; pasar la mano por = mit der Hand streichen über; le pasó algo = ihm ist etwas passiert
acostumbrado|acostumbrarse|gewöhnt (Partizip)
orgulloso|orgulloso|stolz
acordé|acordarse|ich erinnerte mich (Indefinido)
rato|rato|Weile
insiste|insistir|besteht darauf
época|época|Zeit, Epoche
consta|constar|besteht (aus); constar de = bestehen aus
plantas|planta|Pflanzen; Stockwerke
contar|contar|zählen, erzählen; contar con = sich verlassen auf
propio|propio|eigen; selbst (el propio = selbst); el propio Armada = Armada selbst
supermercado|supermercado|Supermarkt
enteré|enterarse|ich erfuhr (Indefinido)
amigo|amigo|Freund
cuida|cuidar|kümmert sich um, pflegt
siguen|seguir|sind noch, bleiben; folgen, verfolgen
cajas|caja|Kisten, Kartons
construcción|construcción|Bau, Konstruktion
costó|costar|kostete (Indefinido)
mil|mil|tausend; mil millones = eine Milliarde
dejado|dejar|gelassen (Partizip)
quizás|quizás|vielleicht
primero|primero|erste; de primero = als Vorspeise
ensalada|ensalada|Salat
mixta|mixto|gemischt (weiblich)
cebolla|cebolla|Zwiebel
bufanda|bufanda|Schal
helador|helador|eisig
juzgado|juzgado|Gericht
expediente|expediente|Akte
florero|florero|Vase
marchiten|marchitarse|welken (Subjuntivo)
compañeros|compañero|Kollegen, Mitschüler
regalaron|regalar|schenkten (Indefinido)
despedida|despedida|Abschied
nota||Notiz; Note; auch: bemerkt (notar); se nota que = man merkt, dass
olvidarlo|olvidar|es vergessen
contratos|contrato|Verträge
carpeta|carpeta|Mappe
azul|azul|blau
escritorio|escritorio|Schreibtisch
estantería|estantería|Regal
lado|lado|Seite; al lado = nebenan; al lado de = neben; al otro lado = auf der anderen Seite
terminas|terminar|du beendest, du bist fertig
estudiando|estudiar|lernend, studierend (Gerundium)
suelo|soler|der Boden (el suelo); auch: ich pflege zu (soler + Infinitiv); al suelo = auf den Boden
suele|soler|pflegt zu, gewöhnlich (soler + Infinitiv)
solemos|soler|wir pflegen zu, gewöhnlich (soler + Infinitiv)
solía|soler|pflegte zu, früher gewöhnlich (Imperfecto)
solíamos|soler|wir pflegten zu, früher gewöhnlich (Imperfecto)
andando|andar|zu Fuß (Gerundium); ir andando = zu Fuß gehen
nevar|nevar|schneien
punto|punto|Punkt; estar a punto de = kurz davor sein
contrato|contrato|Vertrag
varios|varios|mehrere
parar|parar|aufhören, anhalten; sin parar = ununterbrochen
pelea|pelea|Streit
dejaron|dejar|ließen; dejaron de = hörten auf
hablarse|hablarse|miteinander sprechen
acabó|acabar|endete; acabó cediendo = gab am Ende nach
acabé|acabar|ich beendete; acabé aceptando = am Ende nahm ich an
cediendo|ceder|nachgebend (Gerundium)
situación|situación|Lage, Situation
empeorando|empeorar|schlechter werdend (Gerundium)
mejorando|mejorar|besser werdend (Gerundium)
diciendo|decir|sagend (Gerundium)
diciéndolo|decir|es sagend (Gerundium + lo)
necesitamos|necesitar|wir brauchen
personal|personal|Personal; persönlich
oír|oír|hören
noticia|noticia|Nachricht, Neuigkeit
echó|echarse|warf; se echó a llorar = brach in Tränen aus
echaron|echarse|warfen; se echaron a reír = fingen an zu lachen
llorar|llorar|weinen
reír|reír|lachen; reír de = mit se: lachen über
debe|deber|muss, soll; debe de = dürfte, wird wohl
deben|deber|müssen, sollen; deben de = dürften, werden wohl
terminar|terminar|beenden, fertig werden
cuánto|cuánto|wie viel; ¿cuánto tiempo? = wie lange?; ¡cuánto tiempo! = lange nicht gesehen!
paro|paro|Arbeitslosigkeit; estar en paro = arbeitslos sein
llevan|llevar|tragen; llevan treinta años casados = sind seit dreißig Jahren verheiratet
casados|casado|verheiratet (Plural)
desayunar|desayunar|frühstücken
dejamos|dejar|wir hörten auf (dejar de); wir lassen
vernos|verse|uns sehen, uns treffen
mudó|mudarse|zog um (Indefinido)
escena|escena|Szene
olvidar|olvidar|vergessen; olvidarse de = vergessen
acabamos|acabar|wir beenden; acabamos de llegar = wir sind gerade angekommen
acababa|acabar|beendete; acababa de salir = war gerade gegangen
confiar|confiar|vertrauen; confiar en = vertrauen
perder|perder|verlieren, verpassen
avión|avión|Flugzeug
conté|contar|ich erzählte (Indefinido)
invierno|invierno|Winter
oscurecer|oscurecer|dunkel werden
intentando|intentar|versuchend (Gerundium)
hacerlo|hacer|es tun
irnos|irse|gehen (wir), aufbrechen
allí|allí|dort
nació|nacer|wurde geboren (Indefinido)
paré|parar|ich hörte auf (Indefinido)
medianoche|medianoche|Mitternacht
misma|mismo|dieselbe
pueblo|pueblo|Dorf; Volk
poco|poco|wenig; poco a poco = nach und nach
durmiendo|dormir|schlafend (Gerundium)
aceptando|aceptar|annehmend (Gerundium)
modestia|modestia|Bescheidenheit; con modestia = bescheiden
supiera|saber|wüsste (Imperfecto de subjuntivo)
haya|haber|habe (Subjuntivo); que no haya llamado = dass er nicht angerufen hat
ayudara|ayudar|hülfe, helfen würde (Imperfecto de subjuntivo)
pudierais|poder|ihr könntet (Imperfecto de subjuntivo)
diera|dar|gäbe (Imperfecto de subjuntivo); se diera cuenta = bemerkte
buscábamos|buscar|wir suchten (Imperfecto)
estuviera|estar|wäre, läge (Imperfecto de subjuntivo)
cerca|cerca|nah; cerca de = in der Nähe von; de cerca = aus der Nähe
polvo|polvo|Staub; estar hecho polvo = fix und fertig sein
ojo|ojo|Auge
pan|pan|Brot; ser pan comido = ein Kinderspiel sein
tomando|tomar|nehmend (Gerundium); tomar el pelo = auf den Arm nehmen
metí|meter|ich steckte (Indefinido); meter la pata = ins Fettnäpfchen treten
pata|pata|Pfote, Bein (Tier)
ponerte|ponerse|dich setzen, stellen; ponerse las pilas = sich ranhalten
clavo|clavo|Nagel
pez|pez|Fisch (lebend)
matamos|matar|wir töten; matar dos pájaros de un tiro = zwei Fliegen mit einer Klappe schlagen
pájaros|pájaro|Vögel
tiro|tiro|Schuss
andarte|andarse|dich bewegen; andarse por las ramas = um den heißen Brei herumreden
ramas|rama|Äste, Zweige
gota|gota|Tropfen; gota fría = Unwetter mit Starkregen (Kaltlufttropfen)
colmó|colmar|füllte bis zum Rand (Indefinido)
entre|entre|zwischen
espada|espada|Schwert
gato|gato|Katze, Kater
compañero|compañero|Kollege, Mitschüler
codos|codo|Ellbogen
uña|uña|Fingernagel
tires|tirar|du wirfst (Subjuntivo); no tires la toalla = wirf nicht das Handtuch
toalla|toalla|Handtuch
burro|burro|Esel
oí|oír|ich hörte (Indefinido)
quedé|quedarse|ich blieb, wurde (Indefinido); me quedé de piedra = ich war wie vom Donner gerührt
piedra|piedra|Stein
anoche|anoche|gestern Abend, letzte Nacht
pegué|pegar|ich klebte (Indefinido); no pegar ojo = kein Auge zutun
alegrarían|alegrar|würden freuen (Konditional, Plural)
encantarían|encantar|würden sehr gefallen (Konditional, Plural)
encantan|encantar|gefallen sehr (Plural): me encantan los libros
molestan|molestar|stören (Plural): me molestan los ruidos
parecen|parecer|scheinen (Plural); ¿qué te parecen? = was hältst du davon?
apetecen|apetecer|haben Lust auf (Plural): me apetecen unas tapas
interesan|interesar|interessieren (Plural): me interesan los idiomas
cuestan|costar|kosten, fallen schwer (Plural)
alcanzan|alcanzar|reichen, erreichen (Plural)
sienta|sentar|steht (Kleidung): te sienta bien = steht dir gut
preguntar|preguntar|fragen; preguntar por = fragen nach
curso|curso|Kurs; Schuljahr
visitamos|visitar|wir besuchten / wir besuchen
lisboa|Lisboa|Lissabon
cambié|cambiar|ich wechselte, änderte (Indefinido)
terminamos|terminar|wir beendeten / wir beenden
muchísimo|muchísimo|sehr viel, sehr stark
antigua|antiguo|alt; vor dem Nomen: ehemalig
alquiler|alquiler|Miete
organizó|organizar|organisierte, richtete aus (Indefinido)
olímpicos|olímpico|olympisch; los Juegos Olímpicos = die Olympischen Spiele
sábado|sábado|Samstag
contestaste|contestar|du antwortetest (Indefinido)
cerró|cerrar|schloss (Indefinido)
visitado|visitar|besucht (Partizip)
abierto|abrir|geöffnet, eröffnet (Partizip); offen
olvidado|olvidar|vergessen (Partizip)
aprendido|aprender|gelernt (Partizip)
organizado|organizar|organisiert (Partizip)
cenado|cenar|zu Abend gegessen (Partizip)
contestado|contestar|geantwortet (Partizip)
cerrado|cerrar|geschlossen (Partizip)
empezado|empezar|angefangen (Partizip)
casado|casarse|verheiratet, geheiratet (Partizip)
vendido|vender|verkauft (Partizip)
seseo|seseo|Aussprache von z und c (vor e, i) wie s
tortilla|tortilla|in Spanien Omelett (tortilla de patatas), in Mexiko und Mittelamerika Maisfladen
maíz|maíz|Mais
coger|coger|nehmen (Spanien); in Teilen Lateinamerikas derb für Sex
cogemos|coger|wir nehmen (Spanien)
taxi|taxi|Taxi
agarrar|agarrar|nehmen, greifen, packen; in Lateinamerika auch: (Zug, Bus) nehmen, erwischen
cena|cena|Abendessen; auch: isst zu Abend (cenar)
ceuta|Ceuta|Ceuta, spanische Stadt in Nordafrika
melilla|Melilla|Melilla, spanische Stadt in Nordafrika
vaciada|vaciar|geleert, entleert (Partizip); la España vaciada = das entleerte Spanien (Landflucht)
vaciar||leeren, entleeren
último||letzter
décadas|década|Jahrzehnte
década||Jahrzehnt
interior||Inneres; Landesinnere; innen
perdiendo|perder|verlieren (Gerundio)
habitantes|habitante|Einwohner (Plural)
habitante||Einwohner
joven||jung; junger Mensch
marchan|marchar|gehen (Präsens); marcharse = weggehen
marchar||gehen, marschieren
marcharse||weggehen, fortgehen
mayor||älter, größer; personas mayores = ältere Menschen
comarcas|comarca|Landkreise, Gegenden
comarca||Landkreis, Gegend
kilómetro||Kilometer
cuadrado||quadratisch; Quadrat; kilómetro cuadrado = Quadratkilometer
describir||beschreiben
fenómeno||Phänomen
término||Begriff, Ausdruck; Ende
casual||zufällig
sugiere|sugerir|nahelegen, andeuten (Präsens)
sugerir||nahelegen, vorschlagen
campo||Land (im Gegensatz zur Stadt); Feld; Fachgebiet
quedado|quedar|bleiben (Partizip); quedarse vacío = leer werden
quedarse||bleiben; quedarse con = behalten; quedarse vacío = leer werden
vacío||leer
sí||ja; sich (nach Präposition); por sí solo = von selbst
dejando|dejar|lassen, zurücklassen (Gerundio); dejar atrás = hinter sich lassen
atrás||hinten, zurück; dejar atrás = hinter sich lassen
señales|señal|Zeichen, Anzeichen; Schilder
señal||Zeichen, Signal
extendió|extender|ausbreiten (Indefinido); extenderse = sich ausbreiten
extender||ausbreiten, ausdehnen
extenderse||sich ausbreiten
teletrabajo||Homeoffice, Telearbeit
familia||Familie
instalarse||sich niederlassen, sich einrichten
donde||wo
tranquilo||ruhig
tendencia||Tendenz, Trend
mantenga|mantener|halten (Subjuntivo); mantenerse = sich halten
mantener||halten, aufrechterhalten
mantenerse||sich halten, erhalten bleiben
dependerá|depender|abhängen (Futur)
sobre||über, auf; sobre todo = vor allem; als Nomen: der Briefumschlag (un sobre = ein Briefumschlag)
fibra||Faser; fibra óptica = Glasfaser
óptico||optisch; fibra óptica = Glasfaser
escuela||Schule
país||Land, Staat
vario||verschieden; varios = mehrere
cooficial||mitoffiziell, ebenfalls Amtssprache
vasco||baskisch; País Vasco = Baskenland
especial||besonders, Sonder-
emparentado||verwandt
ninguno||kein, keiner
otro||anderer
región||Region, Gegend
romanos|romano|Römer (Plural)
romano||römisch; Römer
dictadura||Diktatur
franco||Franco (Francisco Franco, Diktator 1939–1975); offen, frei
uso||Gebrauch, Verwendung
limitado||begrenzt, eingeschränkt
transmitirlas|transmitir|sie weitergeben (Infinitiv mit Pronomen)
transmitir||weitergeben, übertragen
enseñan|enseñar|unterrichten, lehren (Präsens)
enseñar||lehren, beibringen, zeigen; unterrichten
santiago||Santiago (Vorname, Santiago de Compostela); Jakobus
habitual||üblich
carteles|cartel|Schilder, Plakate
cartel||Schild, Plakat
quien||wer, derjenige, der
conviene|convenir|ratsam sein, sich lohnen (Präsens)
convenir||ratsam sein, passen
saberlo|saber|es wissen (Infinitiv mit Pronomen)
siesta||Mittagsschlaf, Siesta
cree|creer|glauben (Präsens)
mayoría||Mehrheit
pausa||Pause
mediodía||Mittag
cierran|cerrar|schließen (Präsens)
tranquilamente||in Ruhe, ruhig
corto||kurz
alguno||irgendein; algunos = einige
minutos|minuto|Minuten
minuto||Minute
suficiente||genug, ausreichend
despertarte|despertarse|aufwachen (du, Infinitiv mit Pronomen)
despertarse||aufwachen
castells|castell|Menschentürme (katalanisch, Plural)
castell||Menschenturm (katalanisch: Burg)
cataluña||Katalonien
grupos|grupo|Gruppen
grupo||Gruppe
construyen|construir|bauen (Präsens)
construir||bauen
torres|torre|Türme
torre||Turm
humano||menschlich
significa|significar|bedeuten (Präsens)
significar||bedeuten
castillos|castillo|Burgen, Schlösser
castillo||Burg, Schloss
abajo||unten
cientos||Hunderte
forman|formar|bilden (Präsens)
formar||bilden, formen
pinya||Pinya: der Unterbau aus vielen Menschen bei einem castell (katalanisch)
base||Basis, Grundlage, Sockel
fuerte||stark, fest
sostiene|sostener|tragen, halten (Präsens)
sostener||tragen, halten, stützen
encima||oben, obendrauf
hombros|hombro|Schultern
hombro||Schulter
ligero||leicht
arriba||oben; arriba del todo = ganz oben; ¡arriba! = auf geht's, raus aus den Federn!
casco||Helm; casco antiguo = Altstadt; Rumpf (eines Schiffs)
saludar||grüßen
tradición||Tradition
doscientos||zweihundert
patrimonio||Erbe; Patrimonio de la Humanidad = Welterbe
cultural||kulturell
inmaterial||immateriell
humanidad||Menschheit
camino||Weg; el Camino de Santiago = der Jakobsweg; auch: ich gehe (caminar)
caminan|caminar|gehen, wandern (Präsens)
caminar||gehen, wandern
hacia||nach, in Richtung
compostela||Compostela: Pilgerurkunde; Santiago de Compostela
galicia||Galicien
noroeste||Nordwesten
caminos|camino|Wege
diferente||verschieden, anders
francés||französisch; el Camino Francés = der Französische Weg
pirineos||die Pyrenäen
ochocientos||achthundert
kilómetros|kilómetro|Kilometer (Plural)
peregrinos|peregrino|Pilger (Plural)
peregrino||Pilger
albergues|albergue|Herbergen
albergue||Herberge
credencial||Pilgerausweis
bares|bar|Bars, Kneipen
bar||Bar, Kneipe
e||und (vor i- und hi-)
iglesias|iglesia|Kirchen
iglesia||Kirche
sellos|sello|Stempel
sello||Stempel; Briefmarke
camina|caminar|gehen, wandern (Präsens)
certificado||Bescheinigung, Zertifikat
meta||Ziel
isla||Insel
galápagos||Galápagos (Inseln im Pazifik, zu Ecuador)
océano||Ozean
pacífico||friedlich; el océano Pacífico = der Pazifik
ecuador||Ecuador; Äquator
volcánico||vulkanisch
volcanes|volcán|Vulkane
volcán||Vulkan
activo||aktiv
animales|animal|Tiere
animal||Tier
existen|existir|existieren, vorkommen (Präsens)
existir||existieren
ningún|ninguno|kein (vor männlichem Nomen)
tortugas|tortuga|Schildkröten
tortuga||Schildkröte
gigantes|gigante|riesig (Plural); tortuga gigante = Riesenschildkröte
gigante||riesig; Riese
iguanas|iguana|Leguane
iguana||Leguan
nadan|nadar|schwimmen (Präsens)
casi||fast
enemigos|enemigo|Feinde
enemigo||Feind
charles||Charles (Vorname)
darwin||Darwin (Charles Darwin, Naturforscher)
observó|observar|beobachten (Indefinido)
observar||beobachten
desarrollar||entwickeln
teoría||Theorie
evolución||Evolution, Entwicklung
archipiélago||Inselgruppe, Archipel
nacional||national; parque nacional = Nationalpark
zonas|zona|Zonen, Gebiete
zona||Gebiet, Zone
visitar||besuchen
guía||Führer, Fremdenführer; Reiseführer (Buch); perro guía = Blindenhund
machu||Machu Picchu (Inkastadt in Peru)
picchu||Machu Picchu (Inkastadt in Peru)
inca||Inka; inkaisch
construida|construir|gebaut (Partizip)
siglo||Jahrhundert
montañas|montaña|Berge
montaña||Berg, Gebirge
cuatrocientos||vierhundert
metros|metro|Meter (Plural)
metro||Meter; U-Bahn (el metro); billete de metro = U-Bahn-Fahrschein
altura||Höhe
incas|inca|Inka (Plural)
construyeron|construir|bauen (Indefinido)
cortado||geschnitten
cabe|caber|passen, Platz haben (Präsens)
caber||passen, hineinpassen
abandonado||verlassen
encontraron|encontrar|finden (Indefinido)
conservó|conservar|erhalten, bewahren (Indefinido); conservarse = erhalten bleiben
conservar||erhalten, bewahren
conservarse||erhalten bleiben
explorador||Forscher, Entdecker
estadounidense||US-amerikanisch; US-Amerikaner
hiram||Hiram (Vorname)
bingham||Bingham (Familienname)
campesinos|campesino|Bauern
campesino||Bauer, Landbewohner
ruinas|ruina|Ruinen
ruina||Ruine
américa||Amerika
protegerla|proteger|sie schützen (Infinitiv mit Pronomen)
proteger||schützen
visitantes|visitante|Besucher (Plural)
visitante||Besucher
noviembre||November
celebra|celebrar|feiern (Präsens); celebrarse = gefeiert werden, stattfinden
celebrar||feiern
celebrarse||gefeiert werden, stattfinden
recuerdan|recordar|sich erinnern an, gedenken (Präsens)
muerto||tot; Toter
creen|creer|glauben (Präsens)
visitarlas|visitar|sie besuchen (Infinitiv mit Pronomen)
preparan|preparar|vorbereiten, zubereiten (Präsens)
preparar||vorbereiten, zubereiten
ofrenda||Opfergabe, Gabentisch
especie||Art; una especie de = eine Art
altar||Altar
velas|vela|Kerzen; Segel
vela||Kerze; Segel
cempasúchil||Studentenblume, Totenblume (Mexiko)
también||auch
favorito||Lieblings-
dulce||süß; Süßigkeit
pasan|pasar|vergehen (pasan los años = die Jahre vergehen); verbringen; gehen vorbei (Präsens)
cementerio||Friedhof
limpian|limpiar|putzen, reinigen (Präsens)
limpiar||putzen, reinigen
tumbas|tumba|Gräber
tumba||Grab
decoran|decorar|schmücken (Präsens)
decorar||schmücken, dekorieren
calaveras|calavera|Totenköpfe, Schädel
calavera||Totenkopf, Schädel
azúcar||Zucker
símbolos|símbolo|Symbole
símbolo||Symbol
tomatina||Tomatina: Tomatenschlacht in Buñol
miércoles||Mittwoch
agosto||August
buñol||Buñol (Ort bei Valencia)
rojo||rot
camiones|camión|Lastwagen (Plural)
lleno||voll; lleno de = voller, voll mit
tiran|tirar|werfen (Präsens)
tirar||werfen; wegwerfen
tirarse||sich stürzen, springen; tirarse a por alguien = hinterherspringen, um jemanden zu holen
reglas|regla|Regeln
regla||Regel
aplastar||zerdrücken, zerquetschen
tirarlos|tirar|sie werfen (Infinitiv mit Pronomen)
daño||Schaden; hacer daño = wehtun
romper||zerreißen, kaputt machen
ropa||Kleidung
termina|terminar|enden, aufhören (Präsens)
cubierto||bedeckt
bomberos|bombero|Feuerwehrleute
bombero||Feuerwehrmann
participantes|participante|Teilnehmer
participante||Teilnehmer
lavan|lavar|waschen (Präsens); lavarse = sich waschen
lavar||waschen
lavarse||sich waschen
exactamente||genau
mira|mirar|schaut an, schaut (Präsens); Mira = Dorf in der Provinz Cuenca
franja||Streifen
longitud||Länge; geografische Länge
reino||Königreich; el Reino Unido = das Vereinigte Königreich
unido||vereint; el Reino Unido = das Vereinigte Königreich
portugal||Portugal
meridiano||Meridian, Längengrad
greenwich||Greenwich
incluso||sogar
atraviesa|atravesar|durchqueren (Präsens)
atravesar||durchqueren, überqueren
marcan|marcar|anzeigen; markieren (Präsens)
marcar||anzeigen, markieren
varsovia||Warschau
exacto||genau
marzo||März
saltaron|saltar|springen (Indefinido)
saltar||springen
directamente||direkt
contarse|contar|erzählt werden (Infinitiv mit se)
gesto||Geste
nazi||Nazi-; nationalsozialistisch
europa||Europa
occidental||westlich
adelantaron|adelantar|vorstellen (Uhr), vorziehen (Indefinido)
adelantar||vorstellen (Uhr), vorziehen; überholen; adelantarse = früher handeln, zuvorkommen
tampoco||auch nicht
canarias||die Kanaren
detrás||hinten, hinterher; detrás de = hinter; por detrás = zurück, hinterher
ahí||da, dort
frase||Satz
consecuencia||Folge
pleno||voll; en pleno = mitten in; en pleno verano = mitten im Sommer
expertos|experto|Experten
experto||Experte
relacionan|relacionar|in Verbindung bringen (Präsens)
relacionar||in Verbindung bringen
desfase||Verschiebung, Abweichung
europeo||europäisch; Europäer
raíces|raíz|Wurzeln
raíz||Wurzel
jornadas|jornada|Arbeitstage
jornada||Arbeitstag; jornada partida = geteilter Arbeitstag mit langer Mittagspause; a jornada completa = Vollzeit
posguerra||Nachkriegszeit
propuesto|proponer|vorschlagen (Partizip)
proponer||vorschlagen
cambiar||ändern, wechseln; cambiar por = tauschen gegen
costumbres|costumbre|Gewohnheiten, Bräuche
costumbre||Gewohnheit, Brauch
memoria||Erinnerung, Gedächtnis; memoria histórica = Erinnerungskultur
divide|dividir|spalten, teilen (Präsens)
dividir||teilen, spalten
valle||Tal
caídos|caído|Gefallene; el Valle de los Caídos = Tal der Gefallenen
caído||gefallen; Gefallener
sierra||Gebirge, Bergkette; Säge
francisco||Francisco (Vorname)
monumento||Denkmal
construyó|construir|bauen (Indefinido); construirse = gebaut werden
parte||Teil; el parte = Bericht, Heeresbericht; en parte = teilweise; por todas partes = überall
presos|preso|Gefangene
preso||Gefangener; gefangen
político||politisch; Politiker
criptas|cripta|Krypten, Grüfte
cripta||Krypta, Gruft
reposan|reposar|ruhen (Präsens)
reposar||ruhen
víctimas|víctima|Opfer (Plural)
víctima||Opfer
civil||zivil, bürgerlich; guerra civil = Bürgerkrieg
ambos||beide
bandos|bando|Seiten, Lager
bando||Seite, Lager (im Konflikt)
trasladado||überführt, verlegt
permiso||Erlaubnis
tras||nach
muerte||Tod
transición||Übergang; la Transición = der Übergang zur Demokratie (1975–1982)
apostó|apostar|setzen auf, wetten (Indefinido)
apostar||wetten; apostar por = setzen auf
mirar||schauen; mirar hacia delante = nach vorn schauen
ley||Gesetz
amnistía||Amnestie
liberó|liberar|befreien, freilassen (Indefinido)
liberar||befreien, freilassen
impidió|impedir|verhindern (Indefinido)
impedir||verhindern
juzgar||richten, vor Gericht stellen
crímenes|crimen|Verbrechen (Plural)
crimen||Verbrechen
régimen||Regime
pacto||Pakt; el pacto del olvido = der Pakt des Vergessens
olvido||Vergessen
xxi||21 (römisch); siglo XXI = 21. Jahrhundert
asociaciones|asociación|Verbände, Vereine
asociación||Verband, Verein
familiares|familiar|Angehörige
familiar||Angehöriger; familiär
fosas|fosa|Gruben, Gräber
fosa||Grube; fosa común = Massengrab
común||gemeinsam; fosa común = Massengrab
voluntarios|voluntario|Freiwillige
voluntario||Freiwilliger; freiwillig
decenas|decena|Dutzende, Zehner
decena||Zehnergruppe; decenas de miles = Zehntausende
desaparecido||verschwunden; Verschwundener
octubre||Oktober
gobierno||Regierung
pedro||Pedro (Vorname)
sánchez||Sánchez (Nachname: Pedro Sánchez, spanischer Ministerpräsident seit 2018)
exhumó|exhumar|exhumieren (Indefinido)
exhumar||exhumieren
trasladó|trasladar|überführen, verlegen (Indefinido)
trasladar||überführen, verlegen
pardo||El Pardo (Ort bei Madrid); braun
democrático||demokratisch
rebautizó|rebautizar|umbenennen (Indefinido)
rebautizar||umbenennen
cuelgamuros||Cuelgamuros (Tal nördlich von Madrid)
tarea||Aufgabe
búsqueda||Suche
defensores|defensor|Verteidiger, Befürworter
defensor||Verteidiger, Befürworter
justicia||Gerechtigkeit; Justiz
dignidad||Würde
popular||Volks-; beliebt; Partido Popular = spanische Volkspartei
vox||Vox (spanische Partei)
consideran|considerar|halten für, betrachten (Präsens)
considerar||halten für, betrachten
reabre|reabrir|wieder öffnen (Präsens)
reabrir||wieder öffnen
heridas|herida|Wunden
herida||Wunde
prometido|prometer|versprechen (Partizip)
prometer||versprechen
derogarla|derogar|es aufheben (Infinitiv mit Pronomen)
derogar||aufheben (Gesetz)
forenses|forense|Gerichtsmediziner
forense||Gerichtsmediziner; gerichtsmedizinisch
sacado|sacar|herausholen (Partizip)
sacar||herausholen, herausnehmen
cuerpos|cuerpo|Körper, Leichen
cuerpo||Körper; Leiche
laguna||Lagune
derechos|derecho|Rechte
derecho||Recht; Rechtswissenschaft
menor||kleiner, geringer; el Mar Menor = Lagune in Murcia; jünger (Geschwister)
murcia||Murcia (Region im Südosten Spaniens)
salado||salzig
estrecho||eng, schmal; als Nomen: die Meerenge; el Estrecho = die Straße von Gibraltar; pasar el Estrecho = die Meerenge durchfahren
arena||Sand
manga||Ärmel; en manga corta = kurzärmelig; La Manga = Nehrung am Mar Menor
separa|separar|trennen (Präsens)
separar||trennen
mediterráneo||Mittelmeer; mediterran
paraíso||Paradies
bañistas|bañista|Badegäste
bañista||Badegast
enfermando|enfermar|krank werden (Gerundio)
enfermar||krank werden
fertilizantes|fertilizante|Düngemittel
fertilizante||Düngemittel
agricultura||Landwirtschaft
intensivo||intensiv
cartagena||Cartagena (Stadt in Murcia)
alimentaban|alimentar|ernähren, nähren (Imperfecto)
alimentar||ernähren, nähren
dejaban|dejar|lassen (Imperfecto)
fondo||Grund, Boden; al fondo = hinten, im Hintergrund; en el fondo de = ganz hinten in; en el fondo = im Grunde; mar de fondo = Dünung; Bestand (eines Archivs)
oxígeno||Sauerstoff
verde||grün
turbio||trüb
aparecieron|aparecer|erscheinen, auftauchen (Indefinido)
aparecer||erscheinen, auftauchen
toneladas|tonelada|Tonnen
tonelada||Tonne
peces|pez|Fische
entonces||dann, damals
filosofía||Philosophie
teresa||Teresa (Vorname)
vicente||Vicente (Vorname, Familienname)
propuso|proponer|vorschlagen (Indefinido)
inédito||neuartig, noch nie dagewesen
darle|dar|ihr/ihm geben (Infinitiv mit Pronomen)
personalidad||Persönlichkeit; personalidad jurídica = Rechtspersönlichkeit
jurídico||juristisch, rechtlich
persona||Person, Mensch
ciudadanos|ciudadano|Bürger
ciudadano||Bürger
firmaron|firmar|unterschreiben (Indefinido)
iniciativa||Initiative; iniciativa popular = Volksbegehren
cortes||las Cortes = das spanische Parlament
aprobaron|aprobar|verabschieden, genehmigen (Indefinido)
apoyo||Unterstützung
salvo||außer; a salvo = in Sicherheit
primer|primero|erster (vor männlichem Nomen)
ecosistema||Ökosystem
evolucionar||sich entwickeln
forma||Form; Art und Weise
natural||natürlich
protegido|proteger|geschützt (Partizip)
restaurado|restaurar|wiederhergestellt (Partizip)
restaurar||wiederherstellen, restaurieren
práctica||Praxis; en la práctica = in der Praxis
ahora||jetzt
defender||verteidigen
ante||vor
tribunales|tribunal|Gerichte
tribunal||Gericht; Tribunal Constitucional = Verfassungsgericht
constitucional||Verfassungs-, verfassungsmäßig
confirmó|confirmar|bestätigen (Indefinido)
confirmar||bestätigen
agricultores|agricultor|Landwirte
agricultor||Landwirt
temen|temer|fürchten (Präsens)
temer||fürchten
restricciones|restricción|Einschränkungen
restricción||Einschränkung
critican|criticar|kritisieren (Präsens)
criticar||kritisieren
culpe|culpar|beschuldigen (Subjuntivo)
culpar||beschuldigen, die Schuld geben; culpar de = die Schuld geben an
discute|discutir|bestreiten, diskutieren (Präsens)
discutir||diskutieren, streiten; bestreiten
necesitará|necesitar|brauchen (Futur)
recuperarse||sich erholen
quiosco||Kiosk
cupones|cupón|Lose (der ONCE)
cupón||Los (der ONCE), Coupon
organización||Organisation
ciego||blind; Blinder
lotería||Lotterie
diciembre||Dezember
santo||heilig; Santa Lucía = die heilige Lucia; Jueves Santo = Gründonnerstag; Semana Santa = Karwoche
lucía||Lucía, Lucia (Vorname)
patrona|patrón|Chefin, Arbeitgeberin; Schutzheilige (patrona de los ciegos = Schutzheilige der Blinden); Skipperin, Kapitänin eines kleinen Schiffs (patrona de barco = Skipperin)
rechazó|rechazar|ablehnen (Indefinido)
rechazar||ablehnen
prefirió|preferir|vorziehen (Indefinido)
preferir||vorziehen, lieber wollen
unir||vereinen, zusammenlegen
rifas|rifa|Tombolas, Verlosungen
rifa||Tombola, Verlosung
ganarse||sich verdienen; ganarse la vida = seinen Lebensunterhalt verdienen
venderse|vender|verkauft werden (Infinitiv mit se)
financia|financiar|finanzieren (Präsens)
financiar||finanzieren
braille||Brailleschrift, Blindenschrift
vendedores|vendedor|Verkäufer
vendedor||Verkäufer
discapacidad||Behinderung
empleo||Arbeitsplatz, Beschäftigung
estable||stabil, fest
amplió|ampliar|erweitern (Indefinido)
ampliar||erweitern
labor||Arbeit, Tätigkeit
creó|crear|gründen, schaffen (Indefinido)
crear||schaffen, gründen
fundación||Stiftung
lavandería||Wäscherei
limpieza||Reinigung
emplea|emplear|beschäftigen (Präsens)
emplear||beschäftigen; verwenden
social||sozial, gesellschaftlich
dependa|depender|abhängen (Subjuntivo)
responde|responder|antworten (Präsens)
regulado||geregelt, reguliert
beneficio||Gewinn; Nutzen
sociedad||Gesellschaft
constituciones|constitución|Verfassungen
constitución||Verfassung
fallido||gescheitert
chileno||chilenisch; Chilene
pesos|peso|Pesos (Währung); Gewichte
peso||Peso (Währung); Gewicht
saltarse||überspringen; saltarse los torniquetes = über die Drehkreuze springen (schwarzfahren)
torniquetes|torniquete|Drehkreuze
torniquete||Drehkreuz
protestas|protesta|Proteste
protesta||Protest
lema||Motto, Slogan
resumía|resumir|zusammenfassen (Imperfecto)
resumir||zusammenfassen
apuntaban|apuntar|zielen auf, sich richten gegen (Imperfecto)
apuntar||zielen; notieren
desigualdad||Ungleichheit
pensiones|pensión|Renten
privado||privat
redactado||verfasst
redactó|redactar|verfassen (Indefinido)
redactar||verfassen
bajo||unter; niedrig
pinochet||Pinochet (Augusto Pinochet, Diktator in Chile 1973–1990)
reformado||reformiert, geändert
calmar||beruhigen
acordaron||vereinbarten (Indefinido von acordar)
proceso||Prozess, Verfahren
constituyente||verfassunggebend
votó|votar|stimmen, wählen (Indefinido)
votar||abstimmen, wählen
convención||Konvent, Versammlung
elegido||gewählt
paritario||paritätisch (gleich viele Frauen und Männer)
escaños|escaño|Sitze (im Parlament)
escaño||Parlamentssitz
reservado||reserviert
indígena||indigen; Indigener
texto||Text
progresista||progressiv, fortschrittlich
septiembre||September
voto||Stimme; Wahlrecht
obligatorio||verpflichtend, Pflicht-
críticos|crítico|Kritiker
crítico||Kritiker; kritisch
radical||radikal
culparon|culpar|beschuldigen (Indefinido)
campañas|campaña|Kampagnen
campaña||Kampagne
desinformación||Desinformation
intentó|intentar|versuchen (Indefinido)
intentar||versuchen
consejo||Rat; Ratschlag
dominado||beherrscht
derecha||Rechte (politisch); rechte Seite
cansancio||Müdigkeit, Überdruss
cannabis||Cannabis
farmacia||Apotheke
uruguay||Uruguay
regular||regulieren; regelmäßig
cultivo||Anbau
venta||Verkauf
aprobó|aprobar|verabschieden, genehmigen (Indefinido); aprobarse = verabschiedet werden
josé||José (Vorname)
mujica||Mujica (José Mujica, Präsident Uruguays 2010–2015)
austero||bescheiden, karg
argumento||Argument
sencillo||einfach, schlicht
controla|controlar|kontrollieren (Präsens)
controlar||kontrollieren
quita|quitar|wegnehmen (Präsens)
quitar||wegnehmen
narcotraficantes|narcotraficante|Drogenhändler
narcotraficante||Drogenhändler
ofrece|ofrecer|anbieten (Präsens)
ofrecer||anbieten
cultivar||anbauen
club||Klub, Verein
cannábico||Cannabis-; club cannábico = Cannabis-Klub
residente||Einwohner mit festem Wohnsitz
inscrito||eingetragen, registriert
registro||Register
estatal||staatlich
turistas|turista|Touristen
turista||Tourist
farmacias|farmacia|Apotheken
julio||Juli
máximo||höchstens; Maximum; como máximo = höchstens
gramos|gramo|Gramm (Plural)
gramo||Gramm
confirma|confirmar|bestätigen (Präsens)
huella||Spur, Abdruck; huella dactilar = Fingerabdruck
dactilar||Finger-; huella dactilar = Fingerabdruck
fija|fijo|fest, feststehend (weiblich: una ruta fija = eine feste Route); auch: legt fest (fijar, Präsens)
fijo||fest, feststehend; precio fijo = Festpreis
fijar||festlegen, befestigen
principio||Anfang; Prinzip; al principio = am Anfang
hubo|haber|es gab (Indefinido)
inesperado||unerwartet
amenazaron|amenazar|drohen (Indefinido)
amenazar||drohen, bedrohen; amenazar con = drohen mit, drohen zu
normas|norma|Vorschriften, Normen
norma||Norm, Vorschrift
unidos|unido|vereint (Plural); Estados Unidos = Vereinigte Staaten
funciona|funcionar|funktionieren (Präsens)
funcionar||funktionieren
participan|participar|teilnehmen, mitmachen (Präsens)
participar||teilnehmen; participar en = teilnehmen an
señalan|señalar|hinweisen, darauf hinweisen (Präsens)
señalar||hinweisen, zeigen
consumo||Konsum, Verbrauch
bajado|bajar|sinken, senken (Partizip)
bajar||hinuntergehen, hinunterlassen, sinken; senken; bajar del barco = von Bord gehen; bajar el volumen = leiser stellen
legal||legal
quitado|quitar|wegnehmen (Partizip)
clientes|cliente|Kunden
cliente||Kunde
traficantes|traficante|Händler (Drogen)
traficante||Händler (illegal)
plurinacional||plurinational, mehrere Nationen umfassend
bolivia||Bolivien
aprobado|aprobar|bestanden (Prüfung); verabschiedet, genehmigt (Partizip)
referéndum||Volksabstimmung, Referendum
evo||Evo (Vorname)
morales||Morales (Evo Morales, Präsident Boliviens 2006–2019); moralisch (Plural)
presidente||Präsident
reconoce|reconocer|anerkennen (Präsens)
reconocer||erkennen, wiedererkennen; anerkennen
conviven|convivir|zusammenleben (Präsens)
convivir||zusammenleben
artículo||Artikel
quinto||fünfter
declara|declarar|erklären (Präsens)
declarar||erklären
aimara||Aymara (Sprache und Volk der Anden)
quechua||Quechua (Sprache und Volk der Anden)
central||zentral, Zentral-
departamental||Departements- (Verwaltungseinheit)
usar||benutzen, verwenden
administración||Verwaltung
exige|exigir|verlangen, fordern (Präsens)
exigir||verlangen, fordern
bandera||Flagge, Fahne
amarillo||gelb
wiphala||Wiphala: karierte, bunte Flagge der Andenvölker
cuadros|cuadro|Karos, Vierecke; Bilder
cuadro||Bild, Gemälde; Karo
andino||andin, Anden-
aplican|aplicar|anwenden (Präsens)
aplicar||anwenden
siglos|siglo|Jahrhunderte
excluido||ausgeschlossen
reconocimiento||Anerkennung
histórico||historisch
tierras|tierra|Länder, Gebiete; tierras bajas = Tiefland
tierra||Erde, Land
oriente||Osten
dominando|dominar|vorherrschen, beherrschen (Gerundio)
dominar||beherrschen, vorherrschen
medios|medio|Medien; Mittel
medio||halb; Mitte; Mittel; y medio = einhalb (metro y medio = anderthalb Meter); medios = Medien
contra||gegen; en contra = dagegen
turístico||touristisch; piso turístico = Ferienwohnung
alojan|alojar|unterbringen (Präsens); alojarse = übernachten
alojar||unterbringen
alojarse||übernachten, unterkommen
alquilado||gemietet, vermietet
través||a través de = über, durch
plataformas|plataforma|Plattformen
plataforma||Plattform
airbnb||Airbnb (Vermittlungsplattform)
barrios|barrio|Stadtviertel
barrio||Stadtviertel
barceloneta||Barceloneta (Viertel in Barcelona)
gòtic||Gòtic (Altstadtviertel in Barcelona, katalanisch)
escalera||Treppe, Treppenhaus; Leiter
junio||Juni
alcalde||Bürgermeister
jaume||Jaume (katalanischer Vorname)
collboni||Collboni (Jaume Collboni, Bürgermeister von Barcelona seit 2023)
anunció|anunciar|ankündigen (Indefinido)
anunciar||ankündigen
medida||Maßnahme
drástico||drastisch
renovará|renovar|erneuern, verlängern (Futur)
renovar||erneuern, verlängern
licencias|licencia|Lizenzen
licencia||Lizenz, Genehmigung
caduquen|caducar|ablaufen (Subjuntivo)
caducar||ablaufen, verfallen
deberán|deber|müssen (Futur)
residencial||Wohn-; uso residencial = Wohnnutzung
decreto||Verordnung, Dekret
generalitat||Generalitat: katalanische Regionalregierung
permite|permitir|erlauben (Präsens)
permitir||erlauben
manifestaron|manifestarse|demonstrieren (Indefinido)
manifestarse||demonstrieren
pistolas|pistola|Pistolen; pistola de agua = Wasserpistole
pistola||Pistole
turismo||Tourismus
masivo||Massen-
imágenes|imagen|Bilder
mojado||nass
pp||PP: Partido Popular (spanische Partei)
sector||Branche, Sektor
recurrieron|recurrir|anfechten, Rechtsmittel einlegen (Indefinido)
recurrir||anfechten; zurückgreifen auf; recurrir a = zurückgreifen auf
avaló|avalar|billigen, bestätigen (Indefinido)
avalar||billigen, bestätigen
ciento||hundert; por ciento = Prozent
crezca|crecer|wachsen (Subjuntivo)
crecer||wachsen
ilegal||illegal
datos|dato|Daten, Angaben
dato||Angabe, Information
alrededor||ringsum; alrededor de = ungefähr, etwa
ecce||Ecce Homo: Darstellung Christi mit Dornenkrone (lateinisch)
homo||Ecce Homo: Darstellung Christi mit Dornenkrone (lateinisch)
borja||Borja (Ort in der Provinz Zaragoza)
pintor||Maler
elías||Elías (Vorname)
garcía||García (Familienname)
martínez||Martínez (Familienname)
pintó|pintar|malen (Indefinido)
pintar||malen
cristo||Christus
coronado||gekrönt
espinas|espina|Dornen
espina||Dorn
santuario||Wallfahrtsort, Heiligtum
misericordia||Barmherzigkeit
humedad||Feuchtigkeit
deteriorando|deteriorar|beschädigen, verschlechtern (Gerundio)
deteriorar||beschädigen, verschlechtern
pintura||Malerei, Gemälde; Farbe
cecilia||Cecilia (Vorname)
giménez||Giménez (Familienname)
pintora||Malerin
aficionado||Amateur-; Fan
restaurarla|restaurar|es restaurieren (Infinitiv mit Pronomen)
resultado||Ergebnis
parecía|parecer|scheinen; ähneln (Imperfecto); parecerse a = ähneln
parecerse||ähneln
original||Original; ursprünglich
rostro||Gesicht
desfigurado||entstellt
viral||viral
catástrofe||Katastrophe
resultó|resultar|sich erweisen als (Indefinido)
resultar||sich erweisen als, ergeben
golpe||Schlag; Putsch; golpe de Estado = Staatsstreich, Putsch; golpe militar = Militärputsch; golpe de suerte = Glücksfall
suerte||Glück; dar mala suerte = Unglück bringen
curiosos|curioso|Neugierige
curioso||neugierig; Neugieriger
cobra|cobrar|kassieren, verlangen (Präsens); cobrar entrada = Eintritt verlangen
cobrar||kassieren, verlangen
entrada||Eingang, Eintritt; Eintrittskarte
interpretación||Interpretation; centro de interpretación = Besucherzentrum
estrenó|estrenar|uraufführen (Indefinido); estrenarse = uraufgeführt werden
ópera||Oper
rozaba|rozar|streifen, an etwas heranreichen (Imperfecto)
rozar||streifen
ingresos|ingreso|Einnahmen
ingreso||Einnahme; Aufnahme
sufrió|sufrir|erleiden (Indefinido)
sufrir||leiden, erleiden
burlas|burla|Spott
burla||Spott
cariño||Zuneigung
murió|morir|sterben (Indefinido)
morir||sterben; morir de = sterben an
despidió|despedir|verabschieden (Indefinido)
despedir||verabschieden; entlassen
quererlo|querer|es wollen (Infinitiv mit Pronomen); sin quererlo = ungewollt
querida||lieb, geliebt (weiblich)
uvas|uva|Weintrauben
uva||Weintraube
ritual||Ritual
preciso||genau, präzise
colocan|colocar|stellen, platzieren (Präsens); colocarse = sich hinstellen
colocar||stellen, platzieren
colocarse||sich hinstellen, sich aufstellen
televisor||Fernseher
preparado||vorbereitet, bereit
campanada||Glockenschlag
campanadas|campanada|Glockenschläge
comerse||aufessen, verspeisen
tendrá|tener|wird haben (Futur); Vermutung: hat wohl
inaugurado||eingeweiht, eröffnet
real||königlich; wirklich; Real Casa de Correos = Königliches Posthaus (Madrid)
convertido|convertir|verwandeln (Partizip); convertirse en = werden zu
convertir||verwandeln, umwandeln
convertirse||werden zu, sich verwandeln in
retransmiten|retransmitir|übertragen (Präsens)
retransmitir||übertragen (Radio, Fernsehen)
televisión||Fernsehen
directo||direkt; en directo = live
origen||Ursprung, Herkunft
versiones|versión|Versionen, Fassungen
versión||Version, Fassung
alicante||Alicante (Stadt und Provinz im Osten Spaniens)
cosecha||Ernte
excepcional||außergewöhnlich
sobraba|sobrar|übrig bleiben (Imperfecto)
sobrar||übrig bleiben, zu viel sein
ofrecieron|ofrecer|anbieten (Indefinido)
mencionan|mencionar|erwähnen (Präsens)
mencionar||erwähnen
burguesía||Bürgertum
madrileño||aus Madrid; Madrilene
copiado|copiar|kopieren, abschauen (Partizip)
copiar||kopieren, abschauen
francia||Frankreich
moda||Mode; estar de moda = in Mode sein; poner de moda = in Mode bringen, mit se: modern werden
champán||Champagner, Sekt
nochevieja||Silvester
imitarla|imitar|sie nachahmen (Infinitiv mit Pronomen)
imitar||nachahmen
tono||Ton; en tono de burla = spöttisch
probablemente||wahrscheinlich
empujón||Stoß, Schubs
definitivo||endgültig, entscheidend
existía|existir|existieren (Imperfecto)
vinalopó||Vinalopó (Tal in Alicante)
maduran|madurar|reifen (Präsens)
madurar||reifen
dentro||drinnen; dentro de = in, innerhalb
bolsa||Tüte, Beutel; Börse
latino||lateinisch; América Latina = Lateinamerika
silbo||Pfeifen; el silbo gomero = die Pfeifsprache von La Gomera
gomero||von La Gomera; Gomero (Bewohner)
gomera||La Gomera (Kanarische Insel)
barrancos|barranco|Schluchten
barranco||Schlucht
profundo||tief
línea||Linie; en línea recta = Luftlinie
recto||gerade
entenderse||sich verständigen
ladera||Hang, Abhang
comunicaban|comunicarse|sich verständigen (Imperfecto)
comunicarse||sich verständigen, kommunizieren
silbando|silbar|pfeifen (Gerundio)
silbar||pfeifen
pasó|pasar|vorbeigehen; geschehen; übergehen; verbringen (Zeit) (Indefinido)
reproducir||wiedergeben, nachbilden
silbador||Pfeifer
oye|oír|hören (Präsens); oírse = zu hören sein
oírse||zu hören sein
distinto||verschieden, anders
vocales|vocal|Vokale
vocal||Vokal
reducen|reducir|reduzieren (Präsens)
reducir||reduzieren, verringern
silbidos|silbido|Pfiffe, Pfeiftöne
silbido||Pfiff, Pfeifton
consonantes|consonante|Konsonanten
consonante||Konsonant
sonidos|sonido|Laute, Töne
sonido||Laut, Ton
contexto||Zusammenhang, Kontext
silbadores|silbador|Pfeifer (Plural)
mantienen|mantener|führen, aufrechterhalten (Präsens)
conversaciones|conversación|Gespräche
conversación||Gespräch
entero||ganz, vollständig
mediados||a mediados de = Mitte (zeitlich)
xx||20 (römisch); siglo XX = 20. Jahrhundert
desaparecer||verschwinden
gomeros|gomero|Bewohner von La Gomera
emigraron|emigrar|auswandern (Indefinido)
emigrar||auswandern
carreteras|carretera|Landstraßen
carretera||Landstraße
dejó|dejar|lassen; aufhören (Indefinido); dejar de = aufhören zu
necesario||notwendig
recuperación||Wiederbelebung, Erholung
asignatura||Schulfach
primaria||Grundschule
secundaria||Sekundarstufe
unesco||UNESCO
declaró|declarar|erklären (Indefinido)
único||einzig
lenguaje||Sprache (Ausdrucksweise)
silbado||gepfiffen
plenamente||voll, vollständig
desarrollado||entwickelt
practicado||praktiziert, gepflegt
numeroso||zahlreich
entienden|entender|verstehen (Präsens)
silban|silbar|pfeifen (Präsens)
regreso||Rückkehr
lince||Luchs; lince ibérico = Pardelluchs
ibérico||iberisch
comienzos|comienzo|Anfänge; a comienzos de = Anfang (zeitlich)
comienzo||Anfang, Beginn
felino||Raubkatze; katzenartig
amenazado||bedroht
quedaban|quedar|übrig bleiben (Imperfecto)
ejemplares|ejemplar|Exemplare, Tiere
ejemplar||Exemplar
repartido||verteilt
doñana||Doñana (Nationalpark in Andalusien)
morena||Sierra Morena (Gebirge in Andalusien); dunkelhaarig
principal||Haupt-, wichtigster
conejo||Kaninchen
alimenta|alimentarse|sich ernähren (Präsens)
alimentarse||sich ernähren
conejos|conejo|Kaninchen (Plural)
enfermedades|enfermedad|Krankheiten
enfermedad||Krankheit
mixomatosis||Myxomatose (Kaninchenseuche)
hemorrágico||hämorrhagisch, mit Blutungen
vírico||viral, Virus-
habían|haber|hatten (Imperfecto, Hilfsverb)
diezmado|diezmar|dezimieren (Partizip)
diezmar||dezimieren
poblaciones|población|Bestände, Bevölkerungen
población||Bevölkerung; Bestand
sumaban|sumarse|hinzukommen (Imperfecto)
sumarse||hinzukommen, sich anschließen
caza||Jagd
cepos|cepo|Fallen (Tellereisen)
cepo||Falle, Tellereisen
pérdida||Verlust
hábitat||Lebensraum
considera|considerar|halten für, betrachten (Präsens); considerarse = gelten als
considerarse||gelten als
conservación||Erhaltung, Naturschutz
criaron|criar|züchten, aufziehen (Indefinido)
criar||züchten, aufziehen; criarse = aufwachsen
linces|lince|Luchse
cautividad||Gefangenschaft
soltaron|soltar|freilassen, loslassen (Indefinido)
soltar||freilassen, loslassen
repoblaron|repoblar|wieder ansiedeln (Indefinido)
repoblar||wieder ansiedeln, wieder besiedeln
fincas|finca|Landgüter
finca||Landgut, Grundstück
censo||Zählung, Zensus
anterior||vorherig
uicn||IUCN, Weltnaturschutzunion
peligro||Gefahr; en peligro = gefährdet
vulnerable||gefährdet, verletzlich
asfalto||Asphalt
atropellos|atropello|Verkehrsunfälle mit Tieren, Überfahren
atropello||Überfahren (durch ein Fahrzeug)
causan|causar|verursachen (Präsens)
causar||verursachen
muertes|muerte|Todesfälle
registrado||registriert
pasos|paso|Schritte; Übergänge; in der Karwoche: Prozessionsfiguren (Tragbilder); paso de fauna = Wildtierquerung
paso||Schritt; Durchgang
fauna||Tierwelt
vallas|valla|Zäune
valla||Zaun
cruzan|cruzar|überqueren (Präsens)
cruzar||überqueren
territorio||Gebiet, Territorium
dependiendo|depender|abhängen (Gerundio)
presa||Beute; Stausee
frágil||zerbrechlich, anfällig
cholitas|cholita|Cholitas (Plural)
cholita||Cholita: indigene Frau in traditioneller Kleidung (Bolivien)
luchadoras|luchadora|Kämpferinnen, Ringerinnen
luchadora||Kämpferin, Ringerin
polideportivo||Sporthalle
extiende|extenderse|sich erstrecken (Präsens)
paz||Frieden; La Paz = Regierungssitz Boliviens
grita|gritar|schreien (Präsens)
gritar||schreien
ríe|reír|lachen (Präsens)
abuchea|abuchear|ausbuhen (Präsens)
abuchear||ausbuhen
ring||Ring (Boxen, Wrestling)
pelean|pelear|kämpfen (Präsens)
pelear||kämpfen, streiten
mujer||Frau
aimaras|aimara|Aymara (Plural)
trenzas|trenza|Zöpfe
trenza||Zopf
sombrero||Hut
bombín||Melone (Hut)
pollera||Pollera: weiter Rock der Andenfrauen
falda||Rock
amplio||weit, breit
capas|capa|Schichten
capa||Schicht; Umhang
andes||die Anden
lucha||Kampf; lucha libre = Wrestling
libre||frei; lucha libre = Wrestling
peleaban|pelear|kämpfen (Imperfecto)
hombre||Mann; Mensch
descenso||Rückgang, Abstieg
promotor||Veranstalter, Promoter
mamani||Mamani (Familienname)
luchadores|luchador|Kämpfer, Ringer
luchador||Kämpfer, Ringer
burlaron|burlarse|sich lustig machen (Indefinido)
burlarse||sich lustig machen; burlarse de = sich lustig machen über
servía|servir|dienen, taugen (Imperfecto)
servir||dienen, taugen; servieren
cuadrilátero||Ring (Boxen, Wrestling)
espectáculo||Show, Schauspiel
funcionó|funcionar|funktionieren (Indefinido)
acuden|acudir|kommen, hingehen (Präsens)
acudir||kommen, hingehen
coreografiado||choreografiert
mexicano||mexikanisch
malo||schlecht, böse; las malas = die Bösen
aparatoso||spektakulär, auffällig
humor||Humor
show||Show
sufrieron|sufrir|erleiden (Indefinido)
discriminación||Diskriminierung
palabra||Wort
chola||Chola: Bezeichnung für indigene Frauen, früher als Beleidigung
usaba|usar|benutzen (Imperfecto); usarse = verwendet werden
insulto||Beleidigung
reivindicarla|reivindicar|sie aufwerten, für sie einstehen (Infinitiv mit Pronomen)
reivindicar||einfordern, für etwas einstehen, aufwerten
antropóloga||Anthropologin
observa|observar|beobachten, feststellen (Präsens)
tradicional||traditionell
exótico||exotisch
aprovechan|aprovechar|nutzen (Präsens)
aprovechar||nutzen, ausnutzen
mirada||Blick
ganar||gewinnen; verdienen
prestigio||Ansehen, Prestige
campoamor||Campoamor (Clara Campoamor, 1888–1972, Politikerin und Frauenrechtlerin)
femenino||weiblich, Frauen-; voto femenino = Frauenwahlrecht
elecciones|elección|Wahlen
elección||Wahl
segundo||zweiter; Segunda República = Zweite Republik (1931–1939)
república||Republik
consiguieron|conseguir|erreichen, bekommen (Indefinido)
conseguir||erreichen, bekommen, schaffen
abogada|abogado|Anwältin
abogado||Anwalt, Anwältin
diputada|diputado|Abgeordnete
diputado||Abgeordneter, Abgeordnete
defendió|defender|verteidigen, eintreten für (Indefinido)
reconociera|reconocer|anerkennen (Subjuntivo Imperfecto)
condiciones|condición|Bedingungen
condición||Bedingung
debate||Debatte
dividió|dividir|spalten (Indefinido)
izquierda||Linke (politisch); linke Seite
republicano||republikanisch
rival||Rivalin, Rivale, Gegner
victoria||Victoria (Vorname); Sieg
kent||Kent (Victoria Kent, Politikerin, 1891–1987)
socialista||sozialistisch
aplazarlo|aplazar|es verschieben (Infinitiv mit Pronomen)
aplazar||verschieben, vertagen
temía|temer|fürchten (Imperfecto)
influido||beeinflusst
votaran|votar|wählen (Subjuntivo Imperfecto)
congreso||Kongress; el Congreso = das spanische Parlament (Abgeordnetenhaus)
sufragio||Wahlrecht; sufragio femenino = Frauenwahlrecht
votos|voto|Stimmen
votaron|votar|wählen (Indefinido)
general||allgemein; General (Militär); elecciones generales = Parlamentswahlen
ganó|ganar|gewinnen (Indefinido)
perdió|perder|verlieren (Indefinido)
quedó|quedar|bleiben (Indefinido); quedarse aislado = isoliert dastehen
aislado||isoliert
políticamente||politisch (Adverb)
comenzar||beginnen
marchó|marcharse|weggehen (Indefinido)
exilio||Exil
lausana||Lausanne
ratoncito|ratón|Mäuschen; el ratoncito Pérez = die Zahnmaus (bringt Geld für Milchzähne)
pérez||Pérez (Familienname); el ratoncito Pérez = die Zahnmaus
debajo||unten; debajo de = unter
almohada||Kopfkissen
moneda||Münze; Währung
figura||Figur, Gestalt
simplemente||einfach
ratón||Maus
personaje||Figur (in einer Geschichte); Persönlichkeit
concreto||konkret, bestimmt
rey||König
alfonso||Alfonso (Vorname); Alfonso XIII = spanischer König (1886–1931)
xiii||13 (römisch); Alfonso XIII = Alfons XIII.
reina||Königin
regente||Regentin, Regent
maría||María (Vorname)
cristina||Cristina (Vorname)
encargó|encargar|in Auftrag geben (Indefinido)
encargar||in Auftrag geben, bestellen; se encarga = kümmert sich
luis||Luis (Vorname)
coloma||Coloma (Luis Coloma, Schriftsteller, 1851–1915)
jesuita||Jesuit
escritor||Schriftsteller
cercano||nah, nahestehend
corte||Hof (eines Königs); Schnitt
protagonista||Hauptfigur
buby||Buby (Kosename des jungen Alfons XIII.)
cañerías|cañería|Rohrleitungen, Abwasserrohre
cañería||Rohrleitung
caja||Kasten, Schachtel, Dose; Kasse; caja fuerte = Tresor
galletas|galleta|Kekse
galleta||Keks
sótano||Keller
confitería||Konditorei
prast||Prast (ehemalige Konditorei in Madrid)
arenal||Sandfläche; calle del Arenal = Straße in Madrid
descubre|descubrir|entdecken (Präsens)
descubrir||entdecken
pobre||arm
manuscrito||Manuskript, Handschrift
guarda|guardar|aufbewahren (Präsens); guardarse = aufbewahrt werden; el guarda = der Wächter
guardar||aufbewahren
biblioteca||Bibliothek
palacio||Palast; Palacio Real = Königspalast
placa||Gedenktafel; Platte
mismo||gleich, selbst; lo mismo = dasselbe
edificio||Gebäude
museo||Museum
dedicado||gewidmet
inventado||erfunden
parada||Halt, Station
visitan|visitar|besuchen (Präsens)
mate||Mate (Tee); Mategefäß
argentina||Argentinien
termo||Thermoskanne
brazo||Arm
recipiente||Gefäß, Behälter
equipo||Ausrüstung; Mannschaft, Team; en equipo = im Team
infusión||Aufguss, Tee
prepara|preparar|zubereiten (Präsens); prepararse = zubereitet werden
yerba||Kraut; yerba mate = Mate (getrocknete Blätter)
hojas|hoja|Blätter
hoja||Blatt
seco||trocken
molido||gemahlen
originario||stammend, ursprünglich; originario de = stammend aus
cuenca||Becken (Fluss), Einzugsgebiet; Cuenca = Stadt und Provinz in Kastilien-La Mancha
paraná||Paraná (Fluss in Südamerika)
paraguay||Paraguay
guaraníes|guaraní|Guaraní (Plural): indigenes Volk
guaraní||Guaraní: indigenes Volk und Sprache (Paraguay)
consumían|consumir|konsumieren, zu sich nehmen (Imperfecto)
consumir||konsumieren, verbrauchen
caliente||heiß, warm
bombilla||Trinkhalm für Mate; Glühbirne
pajita||Trinkhalm
metal||Metall
filtro||Filter
tradicionalmente||traditionell
calabaza||Kürbis
comparte|compartir|teilen (Präsens)
compartir||teilen
cebador||der, der den Mate aufgießt
pasando|pasar|vorbeifahren, passieren; verbringen (Gerundium)
decirlo|decir|es sagen (Infinitiv mit Pronomen)
dejarte|dejar|dich lassen (Infinitiv mit Pronomen)
siguiente||nächster, folgender
presente||anwesend, vorhanden
hogares|hogar|Haushalte
hogar||Zuhause, Haushalt
aun||sogar; aun así = trotzdem
uruguayos|uruguayo|Uruguayer
uruguayo||uruguayisch; Uruguayer
consumen|consumir|konsumieren (Präsens)
kilos|kilo|Kilo (Plural)
kilo||Kilo
frente||Front; Stirn; frente a = gegenüber, im Vergleich zu; frente al = gegenüber (dem)
tereré||Tereré: kalt aufgegossener Mate (Paraguay)
quedar||bleiben; übrig bleiben; sich verabreden; quedar bien con alguien = bei jemandem einen guten Eindruck machen
dejar||lassen; verlassen; dejar de = aufhören zu; dejar un hábito = eine Gewohnheit ablegen
depender||abhängen; depender de = abhängen von
creer||glauben
recordar||sich erinnern an; erinnern an
necesitar||brauchen
haber||haben (Hilfsverb); hay = es gibt
deber||müssen, sollen; schulden
parecer||scheinen; parecerse a = ähneln
entender||verstehen
estrenarse||uraufgeführt werden
jóvenes|joven|junge Leute; jung (Plural)
comunes|común|gemeinsam (Plural); fosas comunes = Massengräber
española|español|spanisch (weiblich); Spanierin
españolas|español|spanisch (weiblich, Plural); Spanierinnen
aquella|aquel|jene
aquellas|aquel|jene (Plural)
buscar||suchen; en busca de = auf der Suche nach
autónomo||autonom, selbstständig; comunidad autónoma = autonome Region
bueno||gut
llevar||tragen; bringen; dauern; llevar su nombre = seinen Namen tragen
pájaro||Vogel
tomate||Tomate
soler||pflegen zu (etwas gewöhnlich tun)
seguir||folgen; weitermachen; sigue + Gerundio = immer noch; ¡a seguir! = weiter so!
tratar||behandeln; tratar de = versuchen zu
tratarse||sich handeln um; se trata de = es geht um
cualquiera||jeder (beliebige)
nacer||geboren werden; entstehen
planta||Pflanze; Etage
nación||Nation
millón||Million
vecino||Nachbar; Bewohner
euro||Euro
domingo||Sonntag
caer||fallen
caerse||hinfallen; ausfallen (Zahn)
echar||werfen; gießen (Wasser); hinauswerfen, vertreiben; echar de menos = vermissen
subir||hochgehen, steigen, hinaufbringen; erhöhen; subir el volumen = lauter stellen
llamar||anrufen, rufen, nennen; se llama = heißt
llamarse||heißen
acento||Akzent, Betonung
aceptar||annehmen, akzeptieren
actos|acto|Akte, Veranstaltungen; salón de actos = Aula, Festsaal
acusarme|acusar|mich beschuldigen; acusar de = beschuldigen, vorwerfen
alquilan|alquilar|vermieten, mieten; se alquilan = zu vermieten
anda|andar|geht; anda diciendo = erzählt herum
anfitriona|anfitrión|Gastgeberin
antiguo||alt; casco antiguo = Altstadt
apuesta||Wette; setzt (apostar); apostar por = setzen auf
aseguro|asegurar|ich versichere
atrevió|atreverse|traute sich (Indefinido)
avalista||Bürge
avísenos|avisar|sagen Sie uns Bescheid (Imperativ, usted)
bajaba|bajar|fuhr hinunter (Imperfecto)
bandeja||Tablett
bastante||ziemlich, genug
basura||Müll
bizcocho||Rührkuchen, Biskuit
bola||Kugel, Ball; no dar pie con bola = nichts auf die Reihe kriegen
botas|bota|Stiefel (Plural); ponerse las botas = sich den Bauch vollschlagen
burlaban|burlarse|machten sich lustig (Imperfecto)
cabra||Ziege; estar como una cabra = nicht ganz dicht sein
callejuelas|callejuela|Gassen
campeón||Meister, Sieger
canadá||Kanada
capítulos|capítulo|Kapitel (Plural)
carácter||Charakter
celebrará|celebrar|wird stattfinden, wird gefeiert (Futur)
ceremonia||Feier, Zeremonie
cero||Null; un cero a la izquierda = eine Null
chimenea||Kamin, Schornstein; im Bergbau: Schacht
chocolate||Schokolade
chocó|chocar|prallte (Indefinido); chocar contra = prallen gegen
cita||Termin, Verabredung
clarísima|claro|ganz klar, eindeutig
comenté|comentar|ich erwähnte (Indefinido)
comisiones|comisión|Gebühren
comprarse|comprar|sich kaufen
concedernos|conceder|uns gewähren
conductor||Fahrer
contradecir||widersprechen
costal||Sack; harina de otro costal = ein anderes Paar Schuhe
cuidarme|cuidar|auf mich aufpassen
cumplió|cumplir|wurde (Jahre alt), erfüllte (Indefinido)
declararse|declarar|sich erklären; declararse en quiebra = Konkurs anmelden
dentista||Zahnarzt
deportivo||Sport-; puerto deportivo = Jachthafen
desayunamos|desayunar|wir frühstückten
despedirse||sich verabschieden; despedirse de = sich verabschieden von
dudarlo|dudar|zögern, es bezweifeln
dásela|dar|gib sie ihm/ihr (Imperativ)
déjame|dejar|lass mich (Imperativ)
eches|echar|wirfst (Subjuntivo); no eches = wirf nicht
empanadas|empanada|Teigtaschen (Plural)
energías|energía|Energien
enfades|enfadarse|du dich ärgerst (Subjuntivo)
enfrentará|enfrentarse|wird antreten (Futur); enfrentarse a = antreten gegen
escapado|escaparse|entwischt, abgehauen (Partizip)
escucharlos|escuchar|sie anhören
estropeó|estropearse|ging kaputt (Indefinido)
explique|explicar|erkläre (Subjuntivo)
exámenes|examen|Prüfungen
falla|fallar|versagt, lässt im Stich
fallaron|fallar|versagten (Indefinido)
falsificado|falsificar|gefälscht (Partizip)
fastidia|fastidiar|ärgert, nervt
formulario||Formular
fregar||abwaschen, spülen
frenos|freno|Bremsen
fuego||Feuer
fíjate|fijarse|achte (Imperativ); fijarse en = achten auf
gano|ganar|ich verdiene, ich gewinne
gorda|gordo|dick; hacer la vista gorda = ein Auge zudrücken
graduación||Abschlussfeier
granada||Granada
grúa||Abschleppwagen, Kran
habitaciones|habitación|Zimmer (Plural)
harina||Mehl
harán|hacer|werden machen (Futur); harán falta = werden gebraucht
importa|importar|ist wichtig; no me importa = es ist mir egal
influye|influir|beeinflusst; influir en = beeinflussen
interrumpan|interrumpir|unterbrechen (Subjuntivo)
inunde|inundar|überschwemmt (Subjuntivo); inundarse = unter Wasser stehen
inversores|inversor|Investoren
jefa|jefe|Chefin
jubilaron|jubilarse|gingen in Rente (Indefinido)
ladrones|ladrón|Diebe
leña||Brennholz
liebre||Hase; dar gato por liebre = übers Ohr hauen
llegaré|llegar|ich werde ankommen (Futur)
llevamos|llevar|wir tragen, wir bringen; llevarse bien = sich verstehen
mandamos|mandar|wir schicken
mandato||Amtszeit, Mandat
mango||Griff, Stiel; auch: Mango
mantenerlo|mantener|ihn unterhalten, erhalten
marcado|marcar|markiert (Partizip); un libro que te haya marcado = ein Buch, das dich geprägt hat
marinar||marinieren
marinas|marino|Meeres-; tortugas marinas = Meeresschildkröten
marisco||Meeresfrüchte
mayúsculas|mayúscula|Großbuchstaben
mercadillos|mercadillo|Flohmärkte, Wochenmärkte
mudaron|mudarse|zogen um (Indefinido)
narices|nariz|Nasen, Nasenlöcher; estar hasta las narices = die Nase voll haben
nata||Sahne
negociación||Verhandlung
negra|negro|schwarz
online||online
oponen|oponerse|sind dagegen; oponerse a = sich widersetzen
orquesta||Orchester; director de orquesta = Dirigent
oveja||Schaf
padrinos|padrino|Paten
pase|pasar|vergeht, geht über (Subjuntivo)
pegas|pega|Einwände; poner pegas = Einwände haben
perfectamente||bestens, problemlos
pino||Pinie, Kiefer; en el quinto pino = sehr weit weg
pizarra||Tafel (in der Schule)
portátil||Laptop; tragbar
postres|postre|Nachtische
potable||trinkbar; agua potable = Trinkwasser
pregúntale|preguntar|frag ihn/sie (Imperativ)
preocupéis|preocuparse|ihr euch sorgt (Subjuntivo); no os preocupéis = macht euch keine Sorgen
preocupen|preocuparse|sie/Sie sich sorgen (Subjuntivo); no se preocupen = macht euch (machen Sie sich) keine Sorgen
preparó|preparar|bereitete zu (Indefinido)
presentarse|presentar|kandidieren, sich vorstellen
presté|prestar|ich lieh (Indefinido)
prima||Cousine
protección||Schutz
préstamo||Kredit, Darlehen
página||Seite
quiebra||Konkurs, Pleite
reclamó|reclamar|beschwerte sich (Indefinido)
refugio||Zuflucht, Schutzraum; Hütte, Berghütte
regional||regional
rellenar||ausfüllen
renovables|renovable|erneuerbar
renunció|renunciar|verzichtete (Indefinido); renunciar a = verzichten auf
repartimos|repartir|wir verteilten
reservar||reservieren, buchen
respira|respirar|atmet
reverencia||Verbeugung
revistas|revista|Zeitschriften
roce||Reiberei, Reibung
sacos|saco|Säcke; sacos de dormir = Schlafsäcke
saludó|saludar|grüßte (Indefinido)
salón||Saal, Wohnzimmer; salón de actos = Aula
sartén||Pfanne
secreto||Geheimnis; geheim
sendero||Wanderweg, Pfad
sentarnos|sentarse|uns setzen
servido|servir|serviert (Partizip)
siquiera||ni siquiera = nicht einmal
sobraron|sobrar|blieben übrig (Indefinido)
sorprende|sorprender|überrascht
sorpresa||Überraschung
taladro||Bohrmaschine
tarta||Torte, Kuchen
tercero||dritter; el tercero = der dritte Stock
terminarla|terminar|sie beenden, abschließen
testigos|testigo|Zeugen
toca|tocar|ist dran; te toca = du bist dran
transporte||Verkehr, Transport; transporte público = öffentlicher Verkehr
tratan|tratar|behandeln
trayendo|traer|bringend (Gerundium)
universidad||Universität
vaciando|vaciar|ausräumend, leerend (Gerundium)
velero||Segelboot
velocidad||Geschwindigkeit
volante||Lenkrad, Steuer
volumen||Lautstärke
árbitro||Schiedsrichter
área||Strafraum; Bereich
trabajo||Arbeit, Stelle, Job (auch: ich arbeite)
bebidas|bebida|Getränke
os||euch
invitados|invitado|Gäste; eingeladen
preocupa|preocupar|beunruhigt, macht Sorgen; me preocupa = ich mache mir Sorgen
sola|solo|allein (weiblich)
como||wie, als (auch: ich esse); como si = als ob
vista||Blick, Sicht; hacer la vista gorda = ein Auge zudrücken
tía||Tante
hija||Tochter
cocina||Küche (auch: kocht)
encuentra|encontrar|findet (er, sie, Sie); se encuentra mejor = es geht ihm besser
repite|repetir|wiederholt, erzählt immer wieder
sorprenden|sorprender|überraschen
preocupan|preocupar|beunruhigen
importan|importar|sind wichtig
tocan|tocar|berühren; sind dran
fastidian|fastidiar|ärgern, nerven
fallan|fallar|versagen, lassen im Stich
convienen|convenir|sind ratsam
pagado|pagar|bezahlt (Partizip); bien pagado = gut bezahlt
embajada||Botschaft
viendo|ver|sehend, beim Ansehen (Gerundium)
escritora|escritor|Schriftstellerin
editorial||Verlag
trimestral||Quartals-, vierteljährlich
dáselo|dar|gib es ihm/ihr (Imperativ)
trámite||Behördengang, Formalität
detecta|detectar|entdeckt, bemerkt
enviamos|enviar|wir schicken
corregido|corregir|korrigiert (Partizip)
sindicatos|sindicato|Gewerkschaften
escasez||Mangel, Knappheit
pesquero||Fischer-; pueblo pesquero = Fischerdorf
frontera||Grenze
plazos|plazo|Fristen; plazo de entrega = Abgabetermin
entrega||Abgabe, Lieferung (auch: übergibt, von entregar)
fuga||Leck; Flucht
conseguido|conseguir|bekommen, geschafft (Partizip)
festival||Festival
jazz||Jazz
publicarán|publicar|werden veröffentlichen; se publicarán = werden veröffentlicht
publican|publicar|veröffentlichen; se publican = werden veröffentlicht
bus||der Bus (wie autobús)
aumentado|aumentar|gestiegen, erhöht (Partizip)
renta||die Miete (Lateinamerika); auch das Einkommen
respondiste|responder|du hast geantwortet (Indefinido)
copa||der Pokal, das Glas; la Copa del Mundo = die Weltmeisterschaft
próximo||nächster; el próximo año = nächstes Jahr
firmamos|firmar|wir unterschreiben, wir unterschrieben
muestro|mostrar|ich zeige
comentado|comentar|erwähnt (Partizip)
encontramos|encontrarse|nos encontramos = wir treffen uns (ohne nos: wir finden)
acordarme|acordarse|mich erinnern; acordarse de = sich erinnern an
aceite||Öl
aire||Luft; en el aire = auf Sendung (Radio)
alfombra||Teppich
aparcamiento||Parkplatz
aplicación||App, Anwendung
ardilla||Eichhörnchen
armario||Schrank
arroz||Reis
asunto||Angelegenheit, Sache
aula||Unterrichtsraum, Hörsaal
batidora||Mixer, Stabmixer
baño||Bad, Badezimmer
bolso||Handtasche
bolígrafo||Kugelschreiber
buenísimo|bueno|sehr gut
cafetera||Kaffeemaschine
calculadora||Taschenrechner
camisa||Hemd
cartera||Geldbeutel, Brieftasche
catedral||Kathedrale, Dom
cerraron|cerrar|sie schlossen (Indefinido)
cerveza||Bier
cocido||Eintopf (mit Kichererbsen)
colchón||Matratze
complicado||kompliziert
conflicto||Konflikt
construido|construir|gebaut (Partizip)
cuaderno||Heft
cuello||Hals
cuestión||Frage, Angelegenheit
cámara||Kamera
cómodo||bequem
despacho||Büro, Arbeitszimmer
dilema||Dilemma
disco||Album, Schallplatte
duro||hart, schwer
entiendo|entender|ich verstehe
espacio||Raum, Platz
espalda||Rücken
espejo||Spiegel
estadio||Stadion
estómago||Magen
flan||Karamellpudding
garganta||Hals, Kehle
gazpacho||Gazpacho (kalte Gemüsesuppe)
goma||Radiergummi; Gummi
gorra||Kappe, Schirmmütze
grifo||Wasserhahn
habitación||Zimmer
hambre||Hunger
horno||Backofen
impresora||Drucker
inolvidable||unvergesslich
jarrón||Vase
jersey||Pullover
laboratorio||Labor
lagarto||Eidechse
lavadora||Waschmaschine
lechuga||Salat, Kopfsalat
librería||Buchhandlung
limpió|limpiar|putzte (Indefinido)
lámpara||Lampe
mejoró|mejorar|wurde besser (Indefinido)
melón||Melone
microondas||Mikrowelle
mochila||Rucksack
muralla||Stadtmauer
método||Methode
mío||meiner; el mío = meiner
olla||Topf, Kochtopf
oportunidad||Gelegenheit, Chance
ordenador||Computer
oído||gehört (Partizip von oír); Ohr, Gehör
panadería||Bäckerei
pantalón||Hose
pareció|parecer|schien (Indefinido); me pareció = ich fand
perdemos|perder|wir verlieren, wir verpassen
piscina||Schwimmbad, Schwimmbecken
piña||Ananas
plato||Teller; Gericht
podrido||verfault
ponerlo|poner|es hinstellen, es hinlegen
ponerla|poner|es hinstellen, es hinlegen
precioso||wunderschön
prefiero|preferir|ich ziehe vor, mir ist lieber
programa||Programm; Sendung
práctico||praktisch
queso||Käse
rabia||Wut
rana||Frosch
recomendé|recomendar|ich empfahl
regalado|regalar|geschenkt (Partizip); me han regalado = ich habe geschenkt bekommen
resolveremos|resolver|wir werden lösen (Futur)
revista||Zeitschrift
rodilla||Knie
sandía||Wassermelone
secador||Föhn
sed||Durst
serie||Serie
sillón||Sessel
sitio||Platz, Ort
situado||gelegen
sombrilla||Sonnenschirm
taza||Tasse
temporada||Saison, Zeit
tercer|tercero|dritter (vor männlichem Nomen)
trataremos|tratar|wir werden besprechen (Futur)
té||Tee
urgente||dringend
vuestro||euer; el vuestro = eurer
vídeo||Video
zorro||Fuchs
águila||Adler
acostamos|acostarse|gingen ins Bett (Indefinido, auch Präsens)
acostarse||ins Bett gehen
anunciado|anunciar|angekündigt
aumento||Erhöhung, Anstieg; aumento de sueldo = Gehaltserhöhung
bogotá||Bogotá
comprometerse||sich verloben; sich verpflichten
comprometido|comprometerse|verlobt; verpflichtet
confirmado|confirmar|bestätigt
esquiar||Ski fahren
lima||Lima
maratón||Marathon (el maratón oder la maratón)
nevado|nevar|geschneit
presentación||Präsentation, Vortrag
regalar||schenken
regalaste|regalar|schenktest (Indefinido)
sonado|sonar|geklingelt
sonar||klingeln, läuten; klingen; sonar a plural = nach Plural klingen
sucursal||Filiale, Zweigstelle
sucursales|sucursal|Filialen (Plural)
sueldo||Gehalt, Lohn
volado|volar|geflogen
volar||fliegen
salido|salir|hinausgegangen (Partizip); ha salido el sol = die Sonne ist herausgekommen
empatamos|empatar|spielten unentschieden (Indefinido, auch Präsens)
empatar||unentschieden spielen
cartero||Briefträger, Postbote
marta||Marta (Name)
habrá|haber|wird haben (Futur, Hilfsverb); es wird geben; Vermutung: habrá llovido = es hat wohl geregnet
habré|haber|werde haben (Futur, Hilfsverb); Vermutung: las habré dejado = ich habe sie wohl liegen lassen
habrán|haber|werden haben (Futur, Hilfsverb); Vermutung: se habrán ido = sie sind wohl gefahren
estarán|estar|werden sein (Futur); Vermutung: sind wohl
estaremos|estar|werden sein (Futur); estar a diez bajo cero = minus zehn Grad haben
llamará|llamar|wird anrufen (Futur); Vermutung: ruft wohl an
festivo||Feiertag; día festivo = Feiertag
feriado||Feiertag (Lateinamerika)
motivos|motivo|Gründe, Beweggründe
razones|razón|Gründe
tendría|tener|hätte, würde haben (Konditional); Vermutung: hatte wohl
sabría|saber|würde wissen (Konditional); Vermutung: wusste wohl
tocado|tocar|berührt; gespielt (Partizip); le ha tocado la lotería = er hat im Lotto gewonnen
despediría|despedir|würde entlassen (Konditional)
despidiendo|despedir|entlassend (Gerundium)
costado|costar|gekostet (Partizip)
aspirante||Bewerber, Bewerberin
manifestación||Demonstration, Kundgebung
doscientas|doscientos|zweihundert
habido|haber|gegeben (Partizip von hay); ha habido = es hat gegeben
metido|meterse|hineingesteckt (Partizip); ¿dónde se habrá metido? = wo er wohl abgeblieben ist?
niegue|negar|bestreite, leugne (Subjuntivo)
niega|negar|bestreitet, leugnet (Präsens)
alemán||Deutsch (Sprache); deutsch; der Deutsche; un alemán = ein Deutscher; era alemán = er war Deutscher; en alemán = auf Deutsch
cabrá|caber|wird hineinpassen (Futur); Vermutung: passt wohl hinein
cabrán|caber|werden hineinpassen (Futur)
grados|grado|Grad
suena|sonar|klingelt, klingt (Präsens)
seguirá|seguir|wird weitermachen (Futur); seguirá en la oficina = ist wohl noch im Büro
coge|coger|nimmt (Präsens, Spanien); no coge el teléfono = geht nicht ans Telefon
rondará|rondar|wird ungefähr betragen (Futur); rondará los cuarenta = dürfte um die vierzig sein
llamando|llamar|anrufend (Gerundium)
explicó|explicar|erklärte (Indefinido)
debían|deber|mussten (Imperfecto); debían de ser = es war wohl
debía|deber|musste (Imperfecto); debía de estar = war wohl
debo|deber|muss (Präsens); debo de haber = ich habe wohl
contrario||Gegenteil; gegenteilig; de lo contrario = sonst
abandonó|abandonar|verließ, gab auf (Indefinido)
cierto||wahr; gewiss
adónde||wohin
marchado|marcharse|weggegangen (Partizip)
haberse|haber|sich … haben; deben de haberse ido = sie sind wohl gefahren
charcos|charco|Pfützen
agotado||erschöpft
rendido|rendir|erschöpft, todmüde (Partizip)
talar||fällen (Bäume)
cortar||schneiden; fällen
municipalidad||Stadtverwaltung (Lateinamerika)
alarma||Alarm, Alarmanlage
saltó|saltar|sprang; saltó la alarma = der Alarm ging los
cuñado||Schwager
alberca||Schwimmbecken (Mexiko)
constructora||Baufirma
liquidez||Liquidität
fiebre||Fieber
gripe||Grippe
dolor||Schmerz; dolor de garganta = Halsschmerzen
cargador||Ladegerät
enchufado|enchufar|eingesteckt, an der Steckdose (Partizip)
conectado|conectar|angeschlossen, verbunden (Partizip)
restauración||Restaurierung
testigo||Zeuge, Zeugin
contradijo|contradecir|widersprach (Indefinido); se contradijo = widersprach sich
juez||Richter, Richterin
matrícula||Einschreibung, Studiengebühr; Kennzeichen
concentración||Kundgebung; Konzentration; campo de concentración = Konzentrationslager
parlamento||Parlament
atasco||Stau
embotellamiento||Stau (Lateinamerika)
enorme||riesig, enorm
tremendo||gewaltig, enorm
turnos|turno|Schichten; turnos de noche = Nachtschichten
turno||Schicht; turno de noche = Nachtschicht; jefe de turno = Schichtleiter
descansar||sich ausruhen
cifras|cifra|Zahlen, Ziffern
convencen|convencer|überzeugen (Präsens, ellos, ellas)
brillante||brillant, glänzend
especialidad||Fachgebiet
suyo||sein, ihr (betont); en lo suyo = in seinem Fach
persianas|persiana|Rollläden, Jalousien
inquilinos|inquilino|Mieter
enfrente||gegenüber; de enfrente = von gegenüber
gestoría||Agentur für Steuer- und Behördensachen (Spanien)
asesoría||Beratungsbüro; asesoría fiscal = Steuerberatung
irregularidades|irregularidad|Unregelmäßigkeiten
contables|contable|buchhalterisch; Buchhalter
conocería|conocer|würde kennen (Konditional); Vermutung: kannte wohl
viena||Wien
lago||See
distingue|distinguir|unterscheidet, erkennt (Präsens); se distingue = man erkennt
orilla||Ufer
espectadores|espectador|Zuschauer
entrarán|entrar|werden hineingehen; werden hineinpassen (Futur)
congelado|congelar|gefroren, eingefroren (Partizip)
congelaron|congelar|froren ein (Indefinido)
tuberías|tubería|Rohre, Leitungen
acceso||Zugang; examen de acceso = Aufnahmeprüfung
durísimo|duro|sehr hart, sehr schwer
dificilísimo|difícil|äußerst schwierig
candidato||Bewerber, Kandidat
candidatos|candidato|Bewerber, Kandidaten
pues||denn; also
respondido|responder|geantwortet (Partizip)
contestó|contestar|antwortete (Indefinido)
mail||E-Mail
aclarar||klären, aufklären; quedan detalles por aclarar = es sind noch Einzelheiten zu klären
acompañar||begleiten
acordarse||sich erinnern; acordarse de = sich erinnern an
acostar||ins Bett bringen; acostarse = schlafen gehen
acostumbrarse||sich gewöhnen; acostumbrarse a = sich gewöhnen an
adaptarse||sich anpassen, sich einleben
advertir||warnen; darauf hinweisen
afectar||betreffen; beeinträchtigen
alegrarse||sich freuen; alegrarse de = sich freuen über
apurarse||sich beeilen (Lateinamerika)
arreglar||reparieren, in Ordnung bringen
aumentar||steigen; erhöhen
averiarse||kaputtgehen, eine Panne haben
cancelar||absagen, stornieren
ceder||nachgeben; abtreten
comprobar||prüfen, nachprüfen
concentrarse||sich konzentrieren
concluir||abschließen, beenden
constiparse||sich erkälten (Spanien)
continuar||weitermachen, fortsetzen; continuar + Gerundium = immer noch tun
dedicarse||sich widmen; dedicarse a = beruflich machen, sich beschäftigen mit
derramar||verschütten; la gota que derramó el vaso = der Tropfen, der das Fass zum Überlaufen brachte
diluviar||in Strömen regnen
dimitir||zurücktreten
diseñar||entwerfen
empeorar||schlechter werden
enfriarse||abkühlen, kalt werden; sich erkälten
enojarse||sich ärgern (Lateinamerika)
enojado||verärgert, sauer (Lateinamerika)
enviar||schicken
escoger||auswählen, aussuchen
fingir||vortäuschen, so tun als ob
garantizar||garantieren
lesionarse||sich verletzen
levantar||heben, hochheben
levantarse||aufstehen
lograr||schaffen, erreichen
mudarse||umziehen
notar||bemerken
optar||sich entscheiden; optar por = sich entscheiden für
perjudicar||schaden, benachteiligen
plantearse||sich überlegen, in Erwägung ziehen
practicar||üben; ausüben (Sport, Instrument)
presentar||vorstellen; vorlegen
quejarse||sich beschweren
regresar||zurückkehren (Lateinamerika)
rendirse||aufgeben; ¡no te rindas! = gib nicht auf!
renunciar||zurücktreten; verzichten; renunciar a = verzichten auf
repetir||wiederholen
resfriarse||sich erkälten
sentar||setzen; sentar bien = gut stehen, gut bekommen
sentarse||sich setzen
sentir||fühlen; lo siento = es tut mir leid
sentirse||sich fühlen
solucionar||lösen
sorprender||überraschen
tocar||berühren, spielen, zufallen; anklopfen; me toca = ich bin dran; le tocaron las dos = er bekam beide; te toca la lotería = du gewinnst im Lotto
adobo||Marinade; en adobo = mariniert
afuera||draußen (Lateinamerika)
apto||geeignet; no apta para niños = nicht für Kinder geeignet
banana||Banane (Lateinamerika)
bancarrota||Bankrott; declararse en bancarrota = Insolvenz anmelden
boleto||Eintrittskarte, Fahrkarte (Lateinamerika)
cabezota||Dickkopf; stur
causa||Ursache, Grund; a causa de = wegen
chamarra||Jacke (Mexiko)
chollo||Schnäppchen (Spanien)
colega||Kollege, Kollegin
colorado||rot; ponerse colorado = rot werden
compañía||Firma, Unternehmen; Gesellschaft
conserje||Hausmeister, Pförtner
desempleado||arbeitslos
diario||Tageszeitung; täglich
entrante||Vorspeise (Spanien); la semana entrante = nächste Woche
estante||Regal
estupendo||toll, großartig
excompañero||ehemaliger Mitschüler, ehemaliger Kollege
facilísimo|fácil|sehr leicht, kinderleicht
fila||Reihe, Schlange; hacer fila = anstehen; llamar a filas = zum Militär einberufen
finalmente||schließlich, endlich
fortuna||Vermögen; Glück; costar una fortuna = ein Vermögen kosten
jamás||nie, niemals
jubilación||Rente; Ruhestand
juego||Spiel; Juegos Olímpicos = Olympische Spiele
lentes||Brille (Lateinamerika)
lástima||schade; ¡qué lástima! = wie schade
lógico||logisch
mesero||Kellner (Lateinamerika)
modestamente||bescheiden
obvio||offensichtlich
onu||UNO, Vereinte Nationen (Organización de las Naciones Unidas)
papá||Papa
petición||Antrag, Bitte, Gesuch
plomero||Klempner (Lateinamerika)
propietario||Eigentümer
quizá||vielleicht
refrigerador||Kühlschrank (Lateinamerika)
renovación||Renovierung; Erneuerung
rodeo||Umweg; dar rodeos = um den heißen Brei herumreden
rumbo||Richtung, Kurs; rumbo a = in Richtung
salario||Gehalt, Lohn
sur||Süden; América del Sur = Südamerika
comité||Ausschuss, Komitee
comisión||Kommission, Ausschuss
cumplir||erfüllen; cumplir años = Geburtstag haben; cumplir una promesa = ein Versprechen halten
primo||Cousin
abrigar||wärmen, warm halten; abrigarse = sich warm anziehen
agradecer||danken, dankbar sein für
terror||Schrecken, Terror; película de terror = Horrorfilm
asustar||erschrecken, Angst machen
extrañar||vermissen (Lateinamerika); befremden
plazo||Frist
vencer||siegen, besiegen; ablaufen (Frist)
reestructuración||Umstrukturierung
realizar||durchführen, verwirklichen
perdonar||verzeihen; perdona = entschuldige
reconciliar||versöhnen; reconciliarse = sich versöhnen
regar||gießen (Pflanzen)
adoptar||annehmen, ergreifen (Maßnahmen); adoptieren
conclusión||Schluss, Schlussfolgerung; sacar conclusiones = Schlüsse ziehen
conclusiones|conclusión|Schlüsse, Schlussfolgerungen (Plural)
negociaciones|negociación|Verhandlungen (Plural)
extraer||herausziehen, gewinnen; extraer conclusiones = Schlüsse ziehen
atención||Aufmerksamkeit; prestar atención = aufpassen
explicación||Erklärung
atender||sich kümmern um; aufpassen; bedienen
riesgo||Risiko; correr el riesgo de = Gefahr laufen
arriesgar||riskieren, wagen; arriesgarse a = Gefahr laufen
ola||Welle
contagio||Ansteckung
enfrentar||gegenüberstellen; enfrentarse a = sich stellen
afrontar||sich stellen, bewältigen
servicio||Dienst, Service
alcaldía||Bürgermeisteramt, Stadtverwaltung
lanzar||werfen; starten, auf den Markt bringen
cometer||begehen; cometer un error = einen Fehler machen
grave||schwer, ernst
equivocarse||sich irren, sich vertun; equivocarse de = das Falsche erwischen
gravemente||schwer, ernsthaft
clave||Schlüssel (zu einem Rätsel); entscheidend
charla||Vortrag; Gespräch, Plauderei
empacar||packen, einpacken (Lateinamerika)
catedrático||Professor (Lehrstuhlinhaber); catedrática = Professorin
inteligencia||Intelligenz; inteligencia artificial = künstliche Intelligenz
artificial||künstlich
impartir||erteilen, halten (Unterricht, Vortrag)
alcanzar||erreichen; alcanzar el tren = den Zug noch erwischen
lastimar||verletzen, wehtun (Lateinamerika)
asturias|Asturias|Asturien (Region im Norden Spaniens)
provecho||Nutzen; sacar provecho de = profitieren von; ¡buen provecho! = guten Appetit
semestre||Semester
beneficiar||nützen; beneficiarse de = profitieren von
promesa||Versprechen
electoral||Wahl-; promesa electoral = Wahlversprechen
pretender||beabsichtigen, vorhaben
currículum||Lebenslauf
ojeada||flüchtiger Blick; echar una ojeada = einen Blick werfen
acusado||der Angeklagte; beschuldigt
silencio||Stille, Schweigen; guardar silencio = schweigen; quedar en silencio = still werden, verstummen
permanecer||bleiben
robo||Diebstahl, Raub
comisaría||Polizeiwache, Polizeirevier
denuncia||Anzeige; poner una denuncia = Anzeige erstatten
importancia||Wichtigkeit, Bedeutung; dar importancia a = Wert legen auf
puntualidad||Pünktlichkeit
hincapié||hacer hincapié en = betonen
necesidad||Notwendigkeit, Bedürfnis
ahorrar||sparen
energía||Energie
subrayar||unterstreichen, betonen
recalcar||betonen, hervorheben
serio||ernst, seriös; en serio = im Ernst; tomar en serio = ernst nehmen
advertencia||Warnung
dimisión||Rücktritt
escándalo||Skandal
gemelo||Zwilling
mellizo||zweieiiger Zwilling
esfuerzo||Anstrengung, Mühe; hacer un esfuerzo = sich anstrengen
esforzarse||sich anstrengen
trozo||Stück
modo||Art, Weise; de modo que = sodass
discreto||diskret, zurückhaltend
opción||Möglichkeit, Option
opciones|opción|Möglichkeiten, Optionen (Plural)
ejemplo||Beispiel; por ejemplo = zum Beispiel
ética||Ethik; comité de ética = Ethikkommission
adolescencia||Jugend, Pubertät
adolescente||Jugendlicher, Teenager; jugendlich
juventud||Jugend
malecón||Uferpromenade, Kai
pastelería||Konditorei
inventario||Inventur; Inventar
bisabuelo||Urgroßvater
huerto||Gemüsegarten
lejano||entfernt, fern
abrasador||sengend, glühend heiß
exposición||Ausstellung
cerámica||Keramik
generosidad||Großzügigkeit
espantoso||schrecklich, entsetzlich
croqueta||Krokette
casero||hausgemacht; Vermieter
preinscripción||Voranmeldung
aseguradora||Versicherungsgesellschaft
tirón||Ruck; de un tirón = in einem Zug
auditorio||Saal, Hörsaal; Publikum
abarrotado||überfüllt, brechend voll
disputa||Streit, Auseinandersetzung
herencia||Erbe, Erbschaft
zumbido||Surren, Summen
geranio||Geranie
engreído||eingebildet, arrogant
gracioso||witzig, lustig
autonómico||regional (einer autonomen Region Spaniens); gobierno autonómico = Regionalregierung
desorbitado||maßlos, überzogen (Preise)
ensayo||Versuch; Essay; Probe; ensayo clínico = klinische Studie
clínico||klinisch
teorema||Lehrsatz, Theorem
comarcal||Kreis-, regional; hospital comarcal = Kreiskrankenhaus
patinete||Roller; patinete eléctrico = E-Scooter
eléctrico||elektrisch
decisivo||entscheidend
anatomía||Anatomie
tableta||Tablet; Tafel (Schokolade)
nocturno||nächtlich, Nacht-; tren nocturno = Nachtzug
maratoniano||endlos lang, Marathon-
patronal||Arbeitgeberverband; Arbeitgeber-
laboral||Arbeits-; jornada laboral = Arbeitszeit
callejero||Straßen-; perro callejero = Straßenhund
ermita||Kapelle (meist abgelegen, auf dem Land)
románico||romanisch (Baustil)
ingeniería||Ingenieurwesen
reelegido||wiedergewählt
fronterizo||Grenz-; conflicto fronterizo = Grenzkonflikt
consultora||Beratungsfirma
cortesía||Höflichkeit
vulcanólogo||Vulkanologe
corrupción||Korruption
cesárea||Kaiserschnitt
estadística||Statistik
subida||Anstieg, Erhöhung; Aufstieg
marcha||Gang; Marsch; poner en marcha = in Gang setzen, starten
apunte||Notiz; tomar apuntes = sich Notizen machen
apuntes|apunte|Notizen, Mitschrift (Plural)
culpa||Schuld; echar la culpa a alguien = jemandem die Schuld geben
plantear||aufwerfen, stellen (Frage, Problem)
hola||hallo
cafecito||Käffchen (Verkleinerung von café)
madrugón||frühes Aufstehen; ¡qué madrugón! = so früh schon wach!
finde||Wochenende (umgangssprachlich für fin de semana)
hecho|hacer|gemacht (Partizip); Tatsache; ¡bien hecho! = gut gemacht!
carnaval||Karneval, Fasching
pascua||Ostern; ¡Feliz Pascua! = Frohe Ostern!
sant||Sankt (katalanisch); Sant Jordi = Sankt Georg, 23. April
jordi||Georg (katalanisch); Sant Jordi = Sankt Georg
san||Sankt (vor Namen); San Juan = Johannistag
nochebuena||Heiligabend
fiarse||trauen, sich verlassen; ¡no te fíes! = trau dem nicht!
fallas||Fallas: Fest in Valencia, große Figuren werden verbrannt; auch: du versagst (fallar)
viva|vivo|lebendig; ¡viva! = es lebe!, hoch!
jueves||Donnerstag
febrero||Februar
abril||April
mayo||Mai
impecable||makellos, tadellos
correcto||richtig, korrekt
incorrecto||falsch, nicht korrekt
solución||Lösung
cuál||welche, welcher, welches (fragend); ¿cuál es …? = was ist …?, welches ist …?
planes|plan|Pläne; ¿qué planes tienes? = was hast du vor?
plan||Plan
infancia||Kindheit; en tu infancia = als du Kind warst
percance||Missgeschick, Panne
gustaba|gustar|gefiel (Imperfekt); me gustaba = ich mochte
corriente||üblich, gewöhnlich; Strömung, Strom; normal y corriente = ganz gewöhnlich
objeto||Gegenstand
objetos|objeto|Gegenstände; objetos perdidos = Fundsachen; la oficina de objetos perdidos = das Fundbüro
invisible||unsichtbar
meter||hineinstecken, hineinlegen
metes|meter|steckst, legst hinein (Präsens, tú); meter en la maleta = in den Koffer packen
hábito||Gewohnheit; adoptar un hábito = sich eine Gewohnheit zulegen
reseña||Rezension, Bewertung
tocara|tocar|berühren (Imperfecto de subjuntivo); si te tocara la lotería = wenn du im Lotto gewinnen würdest
ánimo||Mut, Stimmung; ¡ánimo! = Kopf hoch!, nur Mut!
vas|ir|gehst (Präsens, tú); ¡vas bien! = du bist auf gutem Weg!
desierto||Wüste
atacama||Atacama (Wüste im Norden Chiles)
reportero||Reporter; reportera = Reporterin
mina||Bergwerk, Mine
norte||Norden
atrapado|atrapar|eingeschlossen, gefangen; quedar atrapado = eingeschlossen werden
atrapar||fangen, einschließen
profundidad||Tiefe; a 700 metros de profundidad = in 700 Metern Tiefe
camila||Camila (Vorname)
copiapó||Copiapó (Stadt im Norden Chiles)
setecientos||siebenhundert
bloque||Block
roca||Fels, Gestein
mover||bewegen; moverse = sich bewegen
quemar||brennen, verbrennen
minería||Bergbau
laurence||Laurence (Vorname)
golborne||Golborne (Laurence Golborne, chilenischer Bergbauminister 2010–2011)
rescatista||Retter, Retterin
ventilación||Belüftung; chimenea de ventilación = Lüftungsschacht
derrumbe||Einsturz
derrumbarse||einstürzen
tragedia||Tragödie, Unglück
minero||Bergmann; Bergbau-
contener||zurückhalten; enthalten; contener las lágrimas = die Tränen zurückhalten
lágrima||Träne
sindicato||Gewerkschaft
trabajador||Arbeiter, Arbeitnehmer; fleißig
autoridad||Behörde; Autorität
perforar||bohren, durchbohren
sonda||Sonde; Bohrung
tubo||Rohr, Röhre
fino||dünn, fein
allá||dort, da drüben; allá abajo = da unten
esperanza||Hoffnung
técnico||Techniker; technisch
mancha||Fleck
letra||Buchstabe; Schrift; Liedtext
sebastián||Sebastián (Vorname)
piñera||Piñera (Sebastián Piñera, Präsident Chiles 2010–2014 und 2018–2022)
campamento||Lager, Camp
abrazar||umarmen; abrazarse = sich umarmen
abrazo||Umarmung
agujero||Loch
negro||schwarz; en blanco y negro = schwarz-weiß
cueca||Cueca (chilenischer Nationaltanz)
empanada||Empanada (gefüllte Teigtasche)
celebración||Feier
alcohol||Alkohol
descartar||verwerfen, ausschließen
carpa||Zelt (Lateinamerika)
soldado||Soldat
segovia||Segovia (Nachname, Stadt in Spanien)
darío||Darío (Vorname)
alcaldesa||Bürgermeisterin
cerro||Hügel, Berg
boliviano||bolivianisch; Bolivianer
carlos||Carlos (Vorname)
contacto||Kontakt
paloma||Taube; in der Mine San José: Röhre, die Dinge nach unten bringt
sobrevivir||überleben
urzúa||Urzúa (Nachname)
repartir||verteilen
cucharada||Löffel (voll); dos cucharadas = zwei Löffel
atún||Thunfisch
máquina||Maschine
pozo||Schacht; Brunnen
rescate||Rettung
b||B (Buchstabe); Plan B = Plan B
c||C (Buchstabe); Plan C = Plan C
fénix||Phönix; Fénix 2 = die Rettungskapsel von 2010
sonrisa||Lächeln
ancho||breit; Breite; de ancho = breit
acero||Stahl
cápsula||Kapsel
armada||Marine, Kriegsflotte
nasa||NASA (Raumfahrtbehörde der USA)
micrófono||Mikrofon
altavoz||Lautsprecher
superficie||Oberfläche; im Bergbau: über Tage
durar||dauern
medir||messen; mide 54 centímetros = ist 54 Zentimeter groß, breit
centímetro||Zentimeter
hábil||geschickt, fähig
débil||schwach
periodista||Journalist, Journalistin
manuel||Manuel (Vorname)
gonzález||González (Nachname)
pantalla||Bildschirm
florencio||Florencio (Vorname)
ávalos||Ávalos (Nachname)
byron||Byron (Vorname)
chi||Ruf der Chilenen: „¡Chi, chi, chi! ¡Le, le, le!“ (aus Chi-le)
mario||Mario (Vorname)
sepúlveda||Sepúlveda (Nachname)
jimmy||Jimmy (Vorname)
gómez||Gómez (Nachname)
misión||Mission, Auftrag; misión cumplida = Auftrag erfüllt
salida||Ausgang; Abfahrt; salida del sol = Sonnenaufgang
punta||Spitze
promedio||Durchschnitt; en promedio = im Durchschnitt
firme||fest, stabil; unterschreiben Sie (firmar)
mostrar||zeigen
entregar||übergeben, abgeben; entregar el turno = die Schicht übergeben
vino||Wein (auch: kam, von venir)
vive|vivir|lebt, wohnt; erlebt (Präsens, él, ella, usted)
llaman|llamar|rufen an, nennen (Präsens, ellos, ellas); se llaman = heißen
finales|final|Ende (Plural); a finales de agosto = Ende August
pie||der Fuß (el pie); de pie = stehend
transistor||Transistorradio, Kofferradio; Transistor
guardia||Wache; guardia civil = Angehöriger der Guardia Civil (spanische Gendarmerie); la Guardia Civil = die Guardia Civil (spanische Gendarmerie)
armado||bewaffnet
asaltar||stürmen, überfallen
democracia||Demokratie
adolfo||Adolfo (Vorname)
suárez||Suárez (Adolfo Suárez, spanischer Regierungschef 1976–1981)
leopoldo||Leopoldo (Vorname)
calvo-sotelo||Calvo-Sotelo (Leopoldo Calvo-Sotelo, spanischer Regierungschef 1981–1982)
sucesor||Nachfolger
económico||wirtschaftlich
atentado||Anschlag, Attentat
eta||ETA (baskische Terrororganisation, 1959–2018)
constante||ständig, beständig
cuartel||Kaserne
militar||Soldat, Militär; militärisch
fotógrafo||Fotograf
teniente||Leutnant; teniente coronel = Oberstleutnant
coronel||Oberst
antonio||Antonio (Vorname)
tejero||Tejero (Antonio Tejero, Oberstleutnant der Guardia Civil, 1932–2026)
metralleta||Maschinenpistole
total||gesamt; en total = insgesamt
centenar||Hundert (etwa hundert); más de un centenar = über hundert
ocupar||besetzen; einnehmen
tribuna||Rednerpult, Tribüne
vicepresidente||Vizepräsident; stellvertretender Regierungschef
gutiérrez||Gutiérrez (Nachname)
mellado||Mellado (Nachname)
ordenar||ordnen, aufräumen, befehlen
detener||anhalten, festnehmen; detenerse = stehen bleiben
quieto||still, ruhig; ¡quieto! = keine Bewegung!
disparo||Schuss
techo||Decke, Dach
imaginar||sich vorstellen; ¡imagina! = stell dir vor!
bala||Kugel (Geschoss)
terrible||schrecklich
esconder||verstecken; esconderse = sich verstecken
jarra||Krug; con los brazos en jarras = die Hände in die Hüften gestemmt
líder||Anführer, Chef
comunista||kommunistisch; Kommunist
carrillo||Carrillo (Santiago Carrillo, Chef der Kommunisten)
inmóvil||reglos, unbeweglich
cadena||Kette; Senderkette (Cadena SER = Radiosender)
emilio||Emilio (Vorname)
olabarrieta||Olabarrieta (Nachname)
grito||Schrei
grabar||aufnehmen, aufzeichnen
capitán||Kapitän; Hauptmann; capitán general = Generalkapitän (oberster General einer Militärregion)
jaime||Jaime (Vorname)
milans||Milans del Bosch (Jaime Milans del Bosch, Generalkapitän in Valencia)
bosch||Milans del Bosch (Nachname)
excepción||Ausnahme; estado de excepción = Ausnahmezustand
tanque||Panzer
emisora||Radiosender
emitir||senden, ausstrahlen
intercontinental||interkontinental; Radio Intercontinental = Radiosender in Madrid
informar||informieren, berichten
unidad||Einheit; unidad móvil = Übertragungswagen
escondidas||a escondidas = heimlich
secuestrar||entführen, als Geiseln festhalten
secretario||Sekretär; secretario de Estado = Staatssekretär
subsecretario||Unterstaatssekretär
provisional||vorläufig
dirigir||leiten, lenken
laína||Laína (Francisco Laína, Leiter der Staatssicherheit 1981)
seguridad||Sicherheit
zarzuela||Zarzuela (Palast des Königs bei Madrid); spanisches Singspiel
télex||Fernschreiben
orden||Befehl; Ordnung; orden constitucional = verfassungsmäßige Ordnung
golpista||Putschist
actuar||handeln
obedecer||gehorchen
contigo||mit dir
pegado||geklebt; pegado a la oreja = ans Ohr gedrückt
oreja||Ohr
uniforme||Uniform
ejército||Armee, Heer
cinta||Band; Tonband, Videoband
presidir||vorsitzen, leiten
corona||Krone
tolerar||dulden, tolerieren
interrumpir||unterbrechen
fuerza||Kraft; Gewalt; por la fuerza = mit Gewalt
rendición||Kapitulation, Übergabe
capó||Motorhaube
todoterreno||Geländewagen
rango||Rang
llenar||füllen
libertad||Freiheit
condenar||verurteilen
cárcel||Gefängnis
publicar||veröffentlichen
esencial||wesentlich; en lo esencial = im Wesentlichen
retirar||zurückziehen, abziehen
decisiones|decisión|Entscheidungen
manifestaciones|manifestación|Demonstrationen, Kundgebungen
capitanes|capitán|Hauptleute; capitanes generales = Generalkapitäne
juzgados|juzgar|vor Gericht gestellt (Partizip, Plural); los juzgados = die Gerichte
apagar||ausschalten, löschen
sentado||sitzend (Partizip von sentar)
ocupado||besetzt; beschäftigt (Partizip von ocupar)
duda||Zweifel; sin duda = zweifellos
pastor||Hirte, Schäfer; Pfarrer (evangelisch)
judicial||gerichtlich, Gerichts-
tresjuncos||Tresjuncos (Dorf in der Provinz Cuenca)
provincia||Provinz
narrador||Erzähler
belmonte||Belmonte (Ort in der Provinz Cuenca)
tapa||Deckel; Tapa (Häppchen)
grimaldos||Grimaldos (Nachname)
lópez||López (Nachname)
bañarse||baden
celadilla||La Celadilla (Lagune bei Tresjuncos)
acusar||beschuldigen, anklagen; acusar de = beschuldigen, etwas getan zu haben
osa||Bärin; Osa de la Vega = Dorf in der Provinz Cuenca
vega||fruchtbare Flussebene; Osa de la Vega = Dorf in der Provinz Cuenca
león||Löwe; León (Vorname, Stadt in Spanien)
mayoral||Vorarbeiter (auf einem Gut), Oberhirte
gregorio||Gregorio (Vorname)
valero||Valero (Nachname)
matar||töten
prueba||Beweis; Prüfung, Test
acumular||anhäufen, sammeln
declaración||Erklärung; Aussage (vor Gericht)
declaraciones|declaración|Erklärungen; Aussagen
archivar||ablegen, archivieren; einen Fall einstellen
sospecha||Verdacht (auch: vermutet, von sospechar); sospechar de = verdächtigen
fácilmente||leicht, einfach
isasa||Isasa (Nachname)
echenique||Echenique (Nachname)
insistir||darauf bestehen, nicht lockerlassen; insistir en = bestehen auf
órdenes|orden|Befehle; órdenes de detención = Haftbefehle
detención||Festnahme, Haft
ocurrir||geschehen, passieren
torturar||foltern
tortura||Folter
confesar||gestehen
añadir||hinzufügen
defunción||Tod (amtlich); certificado de defunción = Totenschein
asesinar||ermorden
grueso||dick
audiencia||Audienz; Audiencia Provincial = Landgericht
provincial||Provinz-
jurado||Jury, Geschworene; Geschworener
asesino||Mörder; mörderisch
confesión||Geständnis; Beichte
confesiones|confesión|Geständnisse
salvar||retten
garrote||Knüppel; Würgeschraube (Hinrichtungsart, garrote vil)
deliberar||beraten
prisión||Gefängnis
miguel||Miguel (Vorname)
peticiones|petición|Bitten, Gesuche
indulto||Begnadigung
cura||Pfarrer; Heilung
bautismo||Taufe; partida de bautismo = Taufurkunde
casarse||heiraten
novio||Bräutigam; fester Freund
bolsillo||Tasche (an der Kleidung)
presentimiento||Vorahnung
mentir||lügen
galo||Galo (Vorname)
supremo||oberster; Tribunal Supremo = Oberster Gerichtshof
anular||aufheben, für ungültig erklären
sentencia||Urteil
indemnizar||entschädigen
peseta||Peseta (spanische Währung bis 2002)
absolver||freisprechen
parroquia||Pfarrei, Pfarrkirche
lola||Lola (Vorname)
salvador||Retter; Salvador (Vorname)
pilar||Pfeiler; Pilar (Vorname)
rodar||rollen; drehen (einen Film)
ministerio||Ministerium
cultura||Kultur
jurisdicción||Gerichtsbarkeit; jurisdicción militar = Militärgerichtsbarkeit
injuria||Beleidigung
prohibido||verboten (prohibir = verbieten)
archivo||Archiv
sellar||stempeln, versiegeln
cepa||Rebstock; el Cepa = Spitzname von José María Grimaldos
partida||Partie (Spiel); Urkunde (partida de bautismo = Taufurkunde); Abfahrt; auch: geteilt, gespalten (Partizip von partir)
ponte||Ponte (Galo Ponte, Justizminister 1925–1930)
retiro||Rückzug; Ruhestand; el Retiro = großer Park in Madrid (auch: ich ziehe zurück, von retirar)
guardas||Wächter (Plural von el guarda); auch: du bewahrst auf (guardar)
procesar||strafrechtlich verfolgen, anklagen
juzgada|juzgar|vor Gericht gestellt (Partizip, weiblich)
aquellos|aquel|jene (Plural); aquellos años = jene Jahre
carmen||Carmen (Vorname)
atar||binden, zubinden
medalla||Medaille, Orden
tomás||Tomás (Vorname)
julián||Julián (Vorname)
sublevado||Aufständischer; aufständisch
sublevados|sublevado|die Aufständischen (Putschisten von 1936)
aragón||Aragonien (Region im Nordosten Spaniens)
salamanca||Salamanca (Stadt in Kastilien und León)
archivera||Archivarin
reunir||sammeln, zusammentragen
partir||teilen; aufbrechen; a partir de = ab
perseguir||verfolgen
biberón||Babyfläschchen; la quinta del biberón = der „Babyflaschen-Jahrgang“ (1938 eingezogene 17-Jährige)
movilizar||mobilisieren, einberufen
tropa||Truppe; las tropas = die Truppen
aprendiz||Lehrling
elegir||wählen, aussuchen
conducir||fahren (Auto); führen
reconstruir||wieder aufbauen
corbera||Corbera d'Ebre (Ort in Katalonien, Altstadt seit 1938 Ruine)
d'ebre||am Ebro (katalanisch, in Ortsnamen)
tarragona||Tarragona (Stadt und Provinz in Katalonien)
luchar||kämpfen
ebro||Ebro (Fluss im Nordosten Spaniens)
colina||Hügel
gandesa||Gandesa (Ort in Katalonien)
tachar||durchstreichen
censura||Zensur
rezar||beten
señor||Herr; un señor mayor = ein älterer Herr
superviviente||Überlebender
supervivientes|superviviente|Überlebende
muro||Mauer
lejos||weit, weit weg
batallón||Bataillon
batallones|batallón|Bataillone
capturar||gefangen nehmen
historiador||Historiker
clasificar||einstufen, einteilen
prisionero||Gefangener
falange||Falange (Partei des Franco-Regimes)
afecto||Zuneigung; als Einstufung in Francos Lagern: regimetreu
afectos|afecto|die „Regimetreuen“ (Einstufung in Francos Lagern)
desafecto||regimefeindlich (Einstufung in Francos Lagern)
desafectos|desafecto|die „Regimefeinde“ (Einstufung in Francos Lagern)
dudoso||zweifelhaft
pantano||Stausee
borrador||Entwurf
muchacho||Junge, junger Mann
pirineo||Pyrenäen; el Pirineo = die Pyrenäen
asunción||Asunción (Vorname)
guiñote||Guiñote (Kartenspiel, in Aragonien beliebt)
delito||Straftat, Delikt
manera||Art, Weise; no hay manera de = es ist unmöglich zu
defensa||Verteidigung
trescientos||dreihundert
quinta||fünfte; Jahrgang der Einberufenen (la quinta del biberón)
alta|alto|groß, hoch (weiblich); la parte alta = der obere Teil; alta mar = hohe See; als Nomen: el alta = die Entlassung aus dem Krankenhaus (pedir el alta voluntaria = sich auf eigenen Wunsch entlassen lassen)
llevaron|llevar|brachten; trugen (Indefinido, ellos, ellas)
políticas||politische (weiblich, Plural); las políticas = politische Maßnahmen
juntos|junto|zusammen
juntas|junto|zusammen (weiblich); Casa de Juntas = Versammlungshaus der Basken in Gernika
llamaban|llamar|nannten; riefen an (Imperfecto, ellos, ellas)
llamaron|llamar|riefen an; riefen (zum Militär) ein; nannten (Indefinido, ellos, ellas)
despacio||langsam
literal||wörtlich
literalmente||wörtlich
patrón||Muster; auch: Chef, Arbeitgeber; Schutzheiliger; Skipper, Kapitän eines kleinen Schiffs (patrón de barco = Skipper)
expresión||Ausdruck
ronda||Runde
señora||Frau, Dame; la señora de al lado = die Frau von nebenan
comadrona||Hebamme
matrona||Hebamme; auch: Matrone
partera||Hebamme (vor allem Lateinamerika)
molestar||stören, ärgern; me molesta = es stört mich
cuyo||dessen, deren (richtet sich nach dem folgenden Nomen)
cuya|cuyo|dessen, deren (vor weiblichem Nomen)
cuyos|cuyo|dessen, deren (vor männlichem Plural)
cuyas|cuyo|dessen, deren (vor weiblichem Plural)
esposa||Ehefrau
amable||freundlich, nett
amables|amable|freundlich, nett (Plural)
lyon||Lyon
adonde||wohin (als Relativwort: la ciudad adonde vamos)
misterio||Rätsel, Geheimnis
motivo||Grund, Anlass
autora||Autorin
novelista||Romanautorin, Romanautor (la oder el novelista)
recluida||zurückgezogen, abgeschottet (weiblich); vive recluida = lebt zurückgezogen
traducir||übersetzen
encuesta||Umfrage
encuestas|encuesta|Umfragen (Plural)
crié|criar|alte Schreibung von crie (wuchs auf, zog auf)
criarse||aufwachsen
recetar||verschreiben (ein Medikament)
antibiótico||Antibiotikum
antibióticos|antibiótico|Antibiotika (Plural)
frecuencia||Häufigkeit; con frecuencia = oft
investigar||ermitteln (gegen), untersuchen; forschen
fiscalía||Staatsanwaltschaft
acusación||Anschuldigung, Anklage
acusaciones|acusación|Anschuldigungen (Plural)
alquilar||mieten; vermieten
rentar||mieten (Lateinamerika)
filial||Tochtergesellschaft, Niederlassung
filiales|filial|Tochtergesellschaften (Plural)
colección||Sammlung
fotografía||Fotografie, Foto
fotografías|fotografía|Fotografien (Plural)
abarcar||umfassen
cual||welcher, welche; el cual, la cual = der, die; lo cual = was
cuales|cual|welche (Plural); los cuales = die
parcial||Teil-; a tiempo parcial = in Teilzeit
cabecera||Kopfende; médico de cabecera = Hausarzt
jubilar||in den Ruhestand versetzen; jubilarse = in Rente gehen
jubilarse||in Rente gehen
prensa||Presse
ciencia||Wissenschaft
matrimonio||Ehe; Ehepaar
emisión||Ausstoß, Emission; Sendung
emisiones|emisión|Emissionen, Ausstoß (Plural)
rebajar||senken, reduzieren
vigor||Kraft; entrar en vigor = in Kraft treten
suprimir||streichen, abschaffen
eliminar||streichen, beseitigen
calificar||bezeichnen, einstufen; calificar de = bezeichnen als
traición||Verrat
accesible||erreichbar, zugänglich
barco||Schiff, Boot
filmar||filmen, drehen
depresión||Depression
bosque||Wald
testimonio||Aussage, Zeugnis
falso||falsch
panadero||Bäcker
fracasar||scheitern
musical||Musical
testamento||Testament
cerrajero||Schlosser; Schlüsseldienst
electricista||Elektriker, Elektrikerin
crucero||Kreuzfahrt; Kreuzfahrtschiff
marear||schwindlig machen; marearse = seekrank werden
marearse||seekrank werden; schwindlig werden
conexión||Verbindung; vuelo de conexión = Anschlussflug
ferretería||Eisenwarenladen
encender||anzünden, einschalten; encender la calefacción = die Heizung anmachen
faro||Leuchtturm; Scheinwerfer
rastro||Flohmarkt; Spur
mercadillo||Flohmarkt, Wochenmarkt
entrenador||Trainer
mirador||Aussichtspunkt
iva||Mehrwertsteuer (IVA)
portal||Hauseingang; Portal
peluquera||Friseurin
diagnóstico||Diagnose
suspender||ausfallen lassen, absagen; aussetzen
desprendimiento||Erdrutsch, Steinschlag
sirena||Sirene
sirenas|sirena|Sirenen (Plural)
buzón||Briefkasten
posparto||nach der Geburt; depresión posparto = Wochenbettdepression
urbanización||Wohnsiedlung, Neubaugebiet
beca||Stipendium
tertuliano||Talkshowgast, Diskussionsteilnehmer (Radio, Fernsehen)
comentarista||Kommentator, Kommentatorin
cumbre||Gipfel (auch politisch)
fusión||Fusion, Zusammenschluss
cursi||kitschig
difunto||verstorben
pediatra||Kinderarzt, Kinderärztin
caldera||Heizkessel; Kessel
madrina||Patin, Patentante
bodega||Kellerei, Weingut; Weinkeller
exportar||exportieren
continente||Kontinent
continentes|continente|Kontinente (Plural)
menorca||Menorca
planear||planen, Pläne machen; gleiten (Vogel, Flugzeug)
completamente||völlig, vollständig
totalmente||völlig, total
escapar||entkommen, fliehen; escaparse de las manos = entgleiten
escapó|escapar|entkam (Indefinido); se nos escapó de las manos = es entglitt uns
mano||die Hand (la mano); echar una mano = helfen; dar la mano = die Hand geben; irse de las manos = aus dem Ruder laufen
gusto||Geschmack, Vergnügen; con gusto = gern
doctor||Arzt, Doktor
doctora|doctor|Ärztin, Doktorin
doctores|doctor|Ärzte (Plural)
ello||es, das (neutral); por ello = deshalb
frecuentemente||häufig, oft
especialmente||besonders, vor allem
deprisa||schnell, eilig
tornillo||Schraube; le falta un tornillo = er/sie ist nicht ganz dicht
raro||seltsam, merkwürdig; selten
pasaia||Pasaia (Hafen im Baskenland)
ruta||Route, Strecke
postal||Postkarte (la postal)
postales|postal|Postkarten
gaviotas|gaviota|Möwen
náutica|náutico|nautisch (weiblich); carta náutica = Seekarte
canciones|canción|Lieder
gorro||Mütze
timón||Steuer, Ruder (al timón = am Steuer)
olía|oler|roch (Imperfecto); olía a sal = es roch nach Salz
estrellas|estrella|Sterne
vomité|vomitar|ich habe mich übergeben (Indefinido, yo)
peñíscola||Peñíscola (Ort an der Küste von Castellón)
encerrado|encerrar|eingeschlossen (Partizip)
bitácora||cuaderno de bitácora = Logbuch
t||T.: Anfangsbuchstabe (hier: Tomás)
k||K.: Anfangsbuchstabe (hier: Klaus)
cubierta|cubierto|bedeckt (weiblich); als Nomen: das Deck, der Einband; en cubierta = an Deck; a cubierta = an Deck
temporal||vorübergehend, zeitlich; als Nomen: der Sturm, das Unwetter (temporal de levante = Oststurm)
levante|levantar|hebe, hebt (Subjuntivo: que se levante = dass er aufsteht); als Nomen: der Levante, Ostwind an der spanischen Mittelmeerküste (temporal de levante = Oststurm)
amarrados|amarrar|festgemacht, vertäut (Partizip, Plural)
amarrado|amarrar|festgemacht, vertäut (Partizip)
avería||Panne, Schaden (una avería del motor = ein Motorschaden)
motor||Motor
pepe||Pepe (Kurzform von José)
carpintero||Schreiner, Zimmermann; carpintero de ribera = Bootsbauer
ribera||Ufer; carpintero de ribera = Bootsbauer
klaus||Klaus (deutscher Vorname)
grada||Stufe, Tribüne; Helling (Rampe, auf der Schiffe an Land gezogen werden)
grao||El Grao: Hafenviertel von Valencia
chubascos|chubasco|Regenschauer
jávea||Jávea (Xàbia, Ort an der Costa Blanca)
alemana|alemán|deutsch (weiblich); die Deutsche
prismáticos||Fernglas
aprieta|apretar|drückt, presst (Präsens); aprieta la mandíbula = beißt die Zähne zusammen
mandíbula||Kiefer, Unterkiefer
sorolla||Joaquín Sorolla (1863–1923), Maler aus Valencia
bote||Boot (kleines)
fondeado|fondear|vor Anker (Partizip)
bahía||Bucht
balanceándose|balancearse|schaukelnd, sich wiegend (Gerundium)
ramo||Strauß (Blumen)
claveles|clavel|Nelken
almería||Almería (Stadt in Andalusien)
respetar||respektieren, achten
gris||grau
cara||Gesicht; als Adjektiv: teuer (weiblich)
calma||Ruhe, Windstille (en calma = ruhig); auch: beruhigt (calmar, Präsens)
mojaba|mojar|machte nass (Imperfecto)
irreal||unwirklich
cristal||Glas; Kristall
respirara|respirar|atmete (Imperfecto de subjuntivo: como si respirara = als ob es atmete)
becker||Becker (deutscher Nachname)
tuya|tuyo|deine (betont: la tuya = deine)
cabina||Kajüte (auf dem Schiff); Kabine
portillo||Bullauge; kleine Öffnung
suave||sanft, weich, mild
linterna||Taschenlampe; Laterne
drizas|driza|Fallen (Leinen, mit denen man die Segel hochzieht)
mástiles|mástil|Masten
estufa||Ofen, Heizofen
otoño||Herbst
tarifa||Tarifa (südlichster Ort Spaniens); auch: Tarif, Gebühr
extremo||äußerst; als Nomen: das Ende, die Spitze (el extremo sur = die Südspitze)
sopla|soplar|weht, bläst (Präsens)
pantalán||Steg (im Hafen)
cometa||Drachen (zum Steigenlassen, la cometa); Komet (el cometa)
cometas|cometa|Drachen (la cometa); Kometen (el cometa); auch: begehst (cometer, Subjuntivo)
ich||deutsch: ich (im Zitat)
bin||deutsch: bin (ich bin = soy)
anke||Anke (deutscher Vorname)
kitesurfistas|kitesurfista|Kitesurfer
áfrica||Afrika
atrevido|atreverse|getraut (no se ha atrevido = hat sich nicht getraut); als Adjektiv: mutig, gewagt
refugiamos|refugiarse|nos refugiamos = wir suchten Schutz (Indefinido, nosotros)
cádiz||Cádiz (Hafenstadt in Andalusien)
pecho||Brust
recogiendo|recoger|aufsammeln, einpacken (Gerundium)
contrató|contratar|stellte ein, beauftragte (Indefinido, él, ella, usted)
arregui||Arregui (baskischer Nachname)
pesca||Fischerei, Fischfang (barco de pesca = Fischerboot)
recreo||Erholung; Pause (Schule); barco de recreo = Sportboot
vicent||Vicent (valencianisch für Vicente)
ahogó|ahogarse|se ahogó = ertrank (Indefinido)
casualidad||Zufall (por casualidad = zufällig)
muelle||Kai, Mole
caleta||kleine Bucht; La Caleta = Strand in Cádiz
atardecer||Abenddämmerung (al atardecer = bei Sonnenuntergang); Abend werden
poniente||Westwind; Westen (viento de poniente = Westwind)
huelva||Huelva (Hafenstadt in Andalusien)
palos|palo|Stöcke; Palos de la Frontera = Hafen, von dem Kolumbus 1492 ablegte
colón||Cristóbal Colón = Christoph Kolumbus
desconocido||unbekannt; lo desconocido = das Unbekannte
baiona||Baiona (Hafen in Galicien)
enseñándole|enseñar|ihm, ihr beibringen (Gerundium + le)
atlántico||der Atlantik (el Atlántico); atlantisch
mece|mecer|wiegt, schaukelt (Präsens)
cuna||Wiege
frescas|fresco|frisch, kühl (weiblich, Plural)
empuja|empujar|schiebt, drückt (Präsens)
templadas|templado|mild, lau (weiblich, Plural)
alargan|alargar|verlängern (Präsens, ellos); se alargan = werden länger
borrascas|borrasca|Tiefdruckgebiete, Stürme
pinta|pintar|malt (Präsens); la Pinta = eine der drei Karavellen des Kolumbus; tener buena pinta = gut aussehen
gata|gato|Katze; Cabo de Gata = Kap bei Almería
monterreal||Monterreal (Festung in Baiona)
anochecer||Einbruch der Nacht (al anochecer = bei Einbruch der Dunkelheit); dunkel werden
tardan|tardar|brauchen lange (Präsens, ellos: tardan en llegar = brauchen lange, bis sie ankommen)
cíes||Islas Cíes (Inseln vor Vigo)
niebla||Nebel
tele||Fernseher, Fernsehen (umgangssprachlich)
pestañear||blinzeln; sin pestañear = ohne mit der Wimper zu zucken
atraganté|atragantarse|me atraganté = ich verschluckte mich (Indefinido)
séptima|séptimo|siebte
sexto||sechster
sexta|sexto|sechste
séptimo||siebter
octavo||achter
octava|octavo|achte
noveno||neunter
novena|noveno|neunte
décimo||zehnter
décima|décimo|zehnte
setiembre|septiembre|September (Nebenform)
capítulo||Kapitel
ascensor||Aufzug
roma||Rom
sabio||weise; Weiser (Alfonso X el Sabio = Alfons der Weise)
emperador||Kaiser
yuste||Yuste, Kloster in Extremadura
abolir||abschaffen
abolió|abolir|schaffte ab (abolir)
retratar||porträtieren
retrató|retratar|porträtierte (retratar)
versalles||Versailles
benedicto||Benedikt (Vorname)
polonia||Polen
conquistar||erobern
conquistó|conquistar|eroberte (conquistar)
ataque||Angriff, Anfall; ataque de risa = Lachanfall
risa||Lachen
roscón||Dreikönigskuchen (roscón de Reyes, ein Hefekranz)
bordo||a bordo = an Bord
figurita||Figürchen
haba||Saubohne, dicke Bohne (el haba)
coronan|coronar|krönen (Präsens, ellos)
ceniza||Asche; Miércoles de Ceniza = Aschermittwoch
entierran|enterrar|begraben (Präsens, ellos)
sardina||Sardine; entierro de la sardina = Begräbnis der Sardine (Ende des Karnevals)
desfile||Umzug, Parade
mentira||Lüge; de mentira = zum Schein
goya||Francisco de Goya (1746–1828), Maler
costaleros|costalero|Träger der Prozessionsfiguren
saetas|saeta|Saetas: Gesänge an die Prozessionsfiguren; Pfeile
cantadas|cantar|gesungen (Partizip, weiblich Plural)
cirio||große Kerze (Altarkerze)
ponerse||sich anziehen, werden; untergehen (ponerse el sol = die Sonne geht unter); ponerse nervioso = nervös werden
volvió|volver|kam zurück (Indefinido); volvió a ver = sah wieder (volver a + Infinitiv = wieder tun); se volvió = wurde (se volvió verde = wurde grün)
recoger||abholen, aufsammeln, einsammeln; aufräumen
callarse||verstummen, still werden, schweigen
enmudecer||verstummen
aproximadamente||ungefähr, etwa
agradable||angenehm, nett
cuidadoso||vorsichtig, sorgfältig
precavido||vorsichtig, vorausschauend
velada||Abend (gesellig), Abendveranstaltung
uno||eins, einer; man (uno se vuelve = man wird); uno por uno = einer nach dem anderen; auch: vereine (unir, Präsens, yo)
sol||die Sonne (el sol); Puerta del Sol = Platz im Zentrum von Madrid; ponerse el sol = die Sonne geht unter
puede|poder|kann (Präsens, él, ella, usted); puede ser = kann sein, vielleicht
sabe|saber|weiß (Präsens, él, ella, usted); nunca se sabe = man weiß nie; saber a = schmecken nach
otra|otro|andere (weiblich); otra vez = wieder, noch einmal; una y otra vez = immer wieder
calle||die Straße (la calle)
calles|calle|die Straßen
caras|caro|teuer (weiblich, Plural); als Nomen: Gesichter, Seiten
vivienda||Wohnung, Wohnraum
viviendas|vivienda|Wohnungen
españoles|español|die Spanier; spanisch (Plural)
partidos|partido|die Parteien; die Spiele (Sport)
cuentas|cuenta|Konten; Rechnungen; auch: erzählst, zählst (contar)
vuelta||Runde; Rückkehr; dar la vuelta al mundo = um die Welt gehen; dar una vuelta = einen Spaziergang machen
ven|ver|sehen (Präsens, ellos, ellas); auch: komm! (venir, Imperativ)
trata|tratar|behandelt; se trata de = es geht um
dar||geben; dar a conocer = bekannt machen
mapa||die Landkarte (el mapa); poner en el mapa = bekannt machen
vivir||leben, wohnen
levanta|levantar|hebt; se levanta = steht auf
dura|durar|dauert (Präsens); als Adjektiv: hart, schwer (weiblich)
ve|ver|sieht (Präsens, él, ella, usted); se ve = sieht aus, man sieht; auch: geh! (ir, Imperativ)
duras|duro|hart, schwer (weiblich, Plural); auch: dauerst (durar)
peli||Film (umgangssprachlich, kurz für película)
recién||gerade, eben; recién empezó = hat gerade angefangen (Lateinamerika); recién llegado = gerade angekommen
encantado||begeistert, sehr gern (te lo dejo encantado = ich leihe es dir sehr gern); encantado de conocerte = freut mich
encantados|encantado|begeistert (Plural); estarían encantados de = würden sich sehr freuen
testarudo||stur, dickköpfig
obstinado||hartnäckig, stur
seguramente||sicher, wahrscheinlich
descargado||entladen, leer (Akku); heruntergeladen; se me ha descargado la batería = mein Akku ist leer
sonrojarse||rot werden, erröten
ruborizarse||erröten, rot werden
relevante||relevant, wichtig
relevantes|relevante|relevant, wichtig (Plural)
bloqueo||Blockade; bloqueo mental = Blackout
industria||Industrie, Branche
transformar||umwandeln, verwandeln; transformarse en = sich verwandeln in, werden zu
apartada|apartado|abgelegen, zurückgezogen (weiblich); vive apartada = lebt zurückgezogen
apartado||abgelegen, zurückgezogen; als Nomen: Abschnitt
reventado||fix und fertig, kaputt (umgangssprachlich); geplatzt
cartón||Karton, Pappe; caja de cartón = Pappkarton
montón||Haufen; un montón = eine Menge, viel
currar||arbeiten (umgangssprachlich, Spanien)
probado|probar|probiert, gekostet (Partizip)
generalmente||im Allgemeinen, normalerweise
solamente||nur
integrarse||sich einleben, sich integrieren
ruptura||Bruch, Trennung
receloso||misstrauisch
proceder||stammen, herkommen; vorgehen
provenía|provenir|stammte, kam (Imperfecto)
enfermándote|enfermar|dabei krank werdend (Gerundium + te)
desear||wünschen; estar deseando = es kaum erwarten können
reencontrarme|reencontrarse|mich wiedersehen mit (Infinitiv + me)
ubicada||gelegen (weiblich); está ubicada en = liegt in
basarse||beruhen auf, basieren auf; basarse en = beruhen auf
cesar||aufhören; sin cesar = unaufhörlich
lamentar||bedauern; lamento que … = es tut mir leid, dass …
inaguantable||unerträglich
insufrible||unerträglich
solicitado||gefragt, begehrt; muy solicitado = sehr gefragt
enterarse||erfahren, mitbekommen; enterarse de algo = von etwas erfahren
facilidad||Leichtigkeit; con facilidad = leicht, schnell
embarazarse||schwanger werden
miembro||Mitglied; hacerse miembro de = Mitglied werden bei
montañismo||Bergsteigen
alpinismo||Bergsteigen, Alpinismus
bilbaíno||Bilbaíner, aus Bilbao
acerca||acerca de = über, bezüglich
marítimo||See-, Meeres-; paseo marítimo = Strandpromenade
andar||gehen, laufen; andar por las ramas = um den heißen Brei herumreden
repleto||voll, überfüllt
repletas|repleto|voll, überfüllt
telefonear||anrufen, telefonieren
telefoneado|telefonear|angerufen (Partizip)
náusea||Übelkeit; tener náuseas = Übelkeit haben
náuseas|náusea|Übelkeit; tengo náuseas = mir ist übel
disparar||schießen; dispararse = in die Höhe schnellen (Preise)
disparado|disparar|geschossen; los precios se han disparado = die Preise sind in die Höhe geschnellt
inaugurar||eröffnen, einweihen
inauguraron|inaugurar|eröffneten, weihten ein (Indefinido)
ex||ehemalig, Ex-; ex compañera = ehemalige Mitschülerin
sede||Sitz; Austragungsort
clientela||Kundschaft
asombrosamente||erstaunlich (Adverb)
increíblemente||unglaublich (Adverb)
favorecer||begünstigen; gut stehen (Kleidung, Farben)
favorecen|favorecer|stehen gut, begünstigen (Präsens); no te favorecen = stehen dir nicht
habituarse||sich gewöhnen
habitúas|habituarse|gewöhnst dich (Präsens, mit te)
habituado|habituarse|gewöhnt (Partizip); me he habituado = ich habe mich gewöhnt
enriquecerse||reich werden
enriqueció|enriquecerse|wurde reich (Indefinido, mit se)
inscripción||Anmeldung, Einschreibung; inscripción previa = Voranmeldung
previo||vorherig, Vor-
previa|previo|vorherig, Vor-
emprender||unternehmen, in Angriff nehmen
emprendió|emprender|unternahm, nahm in Angriff (Indefinido)
aprieto||Klemme, Notlage; estar en un aprieto = in der Klemme stecken
helar||gefrieren; está helando = es friert
helando|helar|gefrierend; está helando = es friert, es ist eiskalt
glacial||eisig
autor||Urheber, Autor; Täter (el autor del crimen)
peor||schlechter, schlimmer; ponerse peor = schlimmer werden
intereso|interesar|interessiere; me intereso por = ich interessiere mich für
incluye|incluir|umfasst, schließt ein
ardiente||brennend, glühend heiß
perdón||Entschuldigung, Verzeihung
huevo||Ei; buscarle el pelo al huevo = das Haar in der Suppe suchen (Lateinamerika)
loro||Papagei; hablar como un loro = ununterbrochen reden
arrojes|arrojar|wirfst (Subjuntivo); no arrojes la toalla = wirf nicht das Handtuch
film||Film (el film)
narraba|narrar|erzählte (Imperfecto)
acá||hier (Lateinamerika)
agrada|agradar|gefällt
gustarte|gustar|dir gefallen
agotan|agotar|gehen aus; se me agotan = mir gehen … aus
entrenar||trainieren
reporte||Bericht (Lateinamerika)
materia||Fach, Stoff, Materie
etapa||Abschnitt, Etappe
compuesta|compuesto|zusammengesetzt; estar compuesto de = bestehen aus
compone|componer|setzt zusammen; se compone de = besteht aus
deslizamiento||Rutschen; deslizamiento de tierra = Erdrutsch
obligó|obligar|zwang (Indefinido)
chistoso||witzig (Lateinamerika)
arrogante||arrogant, eingebildet
tablet||Tablet (el oder la tablet)
lección||Lektion, Unterrichtsstunde
chuzos|chuzo|Spieße; caen chuzos de punta = es schüttet wie aus Eimern
topo||Maulwurf; más ciego que un topo = blind wie ein Maulwurf
anteojos||Brille (Lateinamerika)
torta||Torte, Kuchen; no ver ni torta = nichts sehen
librero||Bücherregal (Lateinamerika)
paño||Tuch, Lappen
acta||Protokoll, Urkunde (el acta)
donado|donar|gespendet (Partizip)
abandonar||verlassen, aufgeben
abarrán||Abarrán (spanische Stellung im Rif, fiel am 1.6.1921)
abd||Abd (Teil des Namens Abd el-Krim)
el-krim||el-Krim (Abd el-Krim, Anführer im Rif 1921–1926)
abdicar||abdanken
academia||Akademie; Academia General Militar = Militärakademie in Zaragoza
alhucemas||Alhucemas (Bucht an der Küste des Rif, heute Al Hoceima)
annual||Annual (spanisches Feldlager im Rif, Juli 1921)
apellido||Nachname, Familienname
apoyar||unterstützen
arma||Waffe (el arma, las armas)
arruit||Arruit (Monte Arruit, spanische Stellung bei Melilla)
ascender||aufsteigen, befördert werden; ascender a alguien = jemanden befördern
ascienden|ascender|befördern; lo ascienden a general = er wird zum General befördert
atacar||angreifen
avance||Vormarsch, Fortschritt
avanzar||vorrücken, vorankommen
ben||ben (arabisch „Sohn des“, in Namen)
berenguer||Berenguer (Dámaso Berenguer, General, Hochkommissar in Marokko 1919–1922)
borrar||löschen, auslöschen
breve||kurz
burgos||Burgos (Stadt in Kastilien, im Krieg Sitz Francos)
caballero||Herr, Ritter; Largo Caballero = Francisco Largo Caballero, sozialistischer Gewerkschafter
cacique||Kazike, örtlicher Machthaber, der die Stimmen kontrolliert
calendario||Kalender
cansar||ermüden; cansarse de = genug haben von
caos||Chaos
capital||Hauptstadt (la capital); Kapital (el capital)
cargo||Amt, Posten
catalanes|catalán|katalanisch, Katalanen
cautiverio||Gefangenschaft
cautivo||gefangen; Gefangener
chopo||Pappel
cirujano||Chirurg; cirujano de hierro = „eiserner Chirurg“, Joaquín Costas Bild für einen starken Mann, der das Land heilt
cojear||hinken
colaborar||zusammenarbeiten, mitarbeiten
colgar||aufhängen
colonial||kolonial, Kolonial-
columna||Kolonne (militärisch); Säule
comandante||Major (Dienstgrad); Befehlshaber; comandante general = Militärbefehlshaber eines Gebiets
combate||Kampf, Gefecht
combatir||kämpfen; se combatía = es wurde gekämpft
comisario||Kommissar; alto comisario = Hochkommissar, oberster Vertreter Spaniens im Protektorat Marokko
complicar||kompliziert machen; complicarse = schwierig werden
concejal||Gemeinderat, Stadtrat (Person)
confianza||Vertrauen
conjunto||Gesamtheit; en el conjunto de = insgesamt in
consagración||Durchbruch, Krönung einer Laufbahn; Weihe
convocar||einberufen; convocar elecciones = Wahlen ausschreiben
corregir||korrigieren, berichtigen
corrijan|corregir|korrigieren (Subjuntivo); consigue que la corrijan = er erreicht, dass man sie korrigiert
curar||heilen
córdoba||Córdoba (Stadt in Andalusien); Fernández de Córdoba = Nachname
derrota||Niederlage
retirada||Rückzug; Ruhestand
desacreditado||in Verruf geraten, diskreditiert
desarmado||entwaffnet, unbewaffnet
desembarcar||an Land gehen, landen (von Schiffen)
desmoralizado||demoralisiert, entmutigt
desterrar||verbannen
devolver||zurückgeben; devolver el poder = die Macht zurückgeben
dictablanda||„Dictablanda“, weiche Diktatur (Wortspiel: dictadura mit dura = hart, blanda = weich)
dictador||Diktator
disolver||auflösen
disuelve|disolver|löst auf
dámaso||Dámaso (Vorname)
echevarrieta||Echevarrieta (Horacio Echevarrieta, Unternehmer aus Bilbao)
eibar||Eibar (Industriestadt im Baskenland)
ejecución||Hinrichtung; Ausführung
ejecuciones|ejecución|Hinrichtungen
empresario||Unternehmer
encarcelar||einsperren, ins Gefängnis werfen
estimación||Schätzung
fama||Ruf; tener fama de = im Ruf stehen
felipe||Felipe (Vorname)
fermín||Fermín (Vorname)
fernando||Fernando (Vorname)
fernández||Fernández (Nachname)
folio||Blatt (Papier)
francesa|francés|französisch
franceses|francés|Franzosen; französisch
fuerteventura||Fuerteventura (Insel der Kanaren)
funcionario||Beamter
fusilar||erschießen, standrechtlich hinrichten
galán||Galán (Fermín Galán, Hauptmann); Liebhaber, Galan
generación||Generation
grieta||Riss, Spalt
hernández||Hernández (Nachname)
hierro||Eisen
horacio||Horacio (Vorname)
huesca||Huesca (Stadt in Aragonien)
huida||Flucht
huir||fliehen
huido|huir|geflohen (Partizip)
huyen|huir|fliehen
hundir||versenken; hundirse = zusammenbrechen, untergehen
igueriben||Igueriben (spanische Stellung im Rif, fiel am 21.7.1921)
impaciente||ungeduldig
impulsivo||impulsiv
incómodo||unbequem, unangenehm
indalecio||Indalecio (Vorname)
influencia||Einfluss
interesante||interessant
interrogar||befragen, verhören
investigación||Untersuchung, Ermittlung
islámico||islamisch
izar||hissen
jaca||Jaca (Stadt in den Pyrenäen, Aragonien)
jerez||Jerez de la Frontera (Stadt in Andalusien); Sherry
joaquín||Joaquín (Vorname)
jornalero||Tagelöhner; Landarbeiter ohne eigenes Land
latifundio||Latifundium, Großgrundbesitz
legión||Legion; la Legión = die Spanische Legion (gegründet 1920)
librarse||sich befreien; librarse de = um etwas herumkommen
local||örtlich, lokal; Lokal (el local)
locutor||Sprecher, Ansager (Radio)
machado||Machado (Antonio Machado, Dichter)
marruecos||Marokko
materno||mütterlich, Mutter-; apellido materno = Nachname der Mutter
moderno||modern; historia moderna = jüngere Geschichte
mohamed||Mohamed (Vorname)
monarquía||Monarchie
monte||Berg
monárquico||monarchistisch; Monarchist
multitud||Menschenmenge
municipal||städtisch, Gemeinde-; elecciones municipales = Kommunalwahlen
mártir||Märtyrer
nacionalista||Nationalist; nationalistisch
navarro||navarrisch; Navarro (Felipe Navarro, General)
negociar||verhandeln
nombrar||ernennen, einsetzen
normalidad||Normalität
objetivo||Ziel; sachlich, objektiv
operación||Operation, Einsatz
operaciones|operación|Operationen; planes de operaciones = Einsatzpläne
oponerse||sich widersetzen, dagegen sein
opone|oponerse|widersetzt sich; se opone = ist dagegen
paréntesis||Klammer; Zwischenspiel, kurze Pause
parís||Paris
pensador||Denker
picasso||Picasso: Juan Picasso González (General) oder Pablo Picasso (Maler)
poeta||Dichter
posición||Stellung (militärisch), Position
posiciones|posición|Stellungen, Positionen
precisamente||gerade, genau
prieto||Prieto (Indalecio Prieto, sozialistischer Politiker); eng, dicht
proclamar||ausrufen, verkünden
refuerzo||Verstärkung
represión||Unterdrückung, Verfolgung
resistir||Widerstand leisten, standhalten; resistir a = mit se: sich sträuben zu
rif||Rif (Gebirgsregion im Norden Marokkos)
rifeño||aus dem Rif; Rifkabyle
rivera||Rivera (Teil des Namens Primo de Rivera); Flussufer
silvestre||wild (Pflanze, Tier); Silvestre (Manuel Fernández Silvestre, General)
soñar||träumen; soñar con = träumen von
sublevación||Aufstand, Erhebung
sultán||Sultan
sustituir||ersetzen; nachfolgen; sustituir por = ersetzen durch
telegrama||Telegramm; El Telegrama del Rif = Zeitung in Melilla
traductor||Übersetzer
tribu||Stamm (Volksstamm)
tricolor||dreifarbig; la tricolor = die Fahne der Republik, rot, gelb und violett
ugt||UGT (Unión General de Trabajadores, sozialistische Gewerkschaft)
unamuno||Unamuno (Miguel de Unamuno, Schriftsteller)
valiente||mutig, tapfer
ventaja||Vorteil
vigente||geltend, in Kraft
violencia||Gewalt
víveres||Lebensmittel, Proviant
ángel||Engel; Ángel (Vorname)
índico||indisch; océano Índico = Indischer Ozean
íntegro||integer, rechtschaffen; vollständig
responsabilidad||Verantwortung; las responsabilidades = die Schuldfrage (nach Annual)
chocar||zusammenstoßen; aneinandergeraten
autorizar||erlauben, genehmigen; autorizar a alguien = jemandem freie Hand geben
aceituna||Olive; Olivenernte
afiliado||Mitglied; afiliado a = Mitglied in
africanista||Afrikanist, Offizier des spanischen Afrika-Heers
agrario||landwirtschaftlich, Agrar-; reforma agraria = Agrarreform
amanecer||Tagesanbruch; antes del amanecer = vor Sonnenaufgang
ametrallar||mit Maschinengewehren beschießen
anarquista||Anarchist; anarchistisch
arder||brennen
aristocracia||Aristokratie, Adel
atascado||festgefahren, blockiert
autonomía||Autonomie, Selbstverwaltung; Estatuto de Autonomía = Autonomiestatut
azaña||Azaña (Manuel Azaña, republikanischer Politiker)
badajoz||Badajoz (Provinz und Stadt in Extremadura)
barraca||Baracke, Hütte; La Barraca = Wanderbühne der Studenten unter García Lorca
cadete||Kadett
capataz||Vorarbeiter, Aufseher
católico||katholisch; Katholik
choza||Hütte
claridad||Klarheit; con claridad = deutlich
comunismo||Kommunismus; comunismo libertario = Kommunismus ohne Staat, das Ziel der Anarchisten
conmutar||umwandeln; conmutar una pena = eine Strafe umwandeln
contratar||einstellen, anwerben
convento||Kloster
creyente||Gläubiger; gläubig
cáceres||Cáceres (Provinz und Stadt in Extremadura)
discurso||Rede
disimulado||versteckt, verhohlen
disolución||Auflösung
docena||Dutzend
ejercer||ausüben
ejerciéndola|ejercer|indem man sie ausübt
estatuto||Statut; Estatuto de Autonomía = Autonomiestatut
exaltado||Fanatiker, Hitzkopf; erregt
expropiar||enteignen
extremadura||Extremadura (Region im Westen Spaniens)
federico||Federico (Vorname)
gobernador||Gouverneur; gobernador civil = staatlicher Vertreter in einer Provinz
hectárea||Hektar
humeante||rauchend, qualmend
indemnización||Entschädigung
intervenir||eingreifen
intolerable||unerträglich
jornal||Tageslohn
labrar||bestellen, bearbeiten (Land)
libertario||libertär, anarchistisch
lorca||Lorca (Federico García Lorca, Dichter)
marqués||Marquis (Adelstitel)
membrío||Membrío (Dorf in der Provinz Cáceres)
mixto||gemischt; jurado mixto = Schlichtungsausschuss aus Arbeitgebern und Arbeitern
municipio||Gemeinde
obligar||zwingen, verpflichten; obligar a = zwingen zu
obrero||Arbeiter
oro||Gold; Siglo de Oro = Goldenes Zeitalter der spanischen Literatur
patrono||Arbeitgeber
perpetuo||lebenslang, ewig; cadena perpetua = lebenslange Haft
pisar||betreten, treten auf
poseer||besitzen
prender||anzünden, festnehmen; prender fuego a = Feuer legen an
probar||probieren, kosten; beweisen
prohibir||verbieten
prohíbe|prohibir|verbietet
pronunciar||aussprechen; pronunciar una frase = einen Satz sagen
rebelde||Rebell, Aufständischer
reconquista||Reconquista, die Rückeroberung der Halbinsel durch die christlichen Reiche
recorrer||durchreisen, durchqueren
refugiarse||sich flüchten, Schutz suchen
religioso||religiös; Ordensmann
reparto||Verteilung; el reparto = die Landverteilung
reprender||tadeln, zurechtweisen
reproche||Vorwurf
revolución||Revolution
sanjurjo||Sanjurjo (José Sanjurjo, General)
sargento||Sergeant, Feldwebel
seisdedos||Seisdedos, „Sechsfinger“ (Spitzname von Francisco Cruz in Casas Viejas)
siega||Mahd, Getreideernte
sindicalista||Gewerkschafter
sublevarse||sich erheben, putschen
tardar||dauern, brauchen; tardar en = lange brauchen, um
tercio||Drittel; el Tercio = die Legion
urna||Urne, Wahlurne; las urnas = die Wahlen
abiertamente||offen
alejandro||Alejandro (Vorname)
antesala||Vorzimmer; la antesala de = die Vorstufe zu
autoritario||autoritär
batet||Batet (Domingo Batet, General)
canciller||Kanzler
carlista||Karlist, Anhänger einer traditionalistischen Thronlinie
catalana|catalán|katalanisch
coalición||Koalition, Bündnis
coaliciones|coalición|Koalitionen, Bündnisse
colaborador||Mitarbeiter, Kollaborateur
comedia||Komödie; Teatro de la Comedia = Theater in Madrid
companys||Companys (Lluís Companys, katalanischer Politiker)
demostrar||beweisen, zeigen
desconfiar||misstrauen
desgastado||abgenutzt, zermürbt
deshacer||rückgängig machen; deshacerse de = loswerden
destruido||zerstört
detalle||Detail, Einzelheit
dialéctica||Dialektik
dinamita||Dynamit
dollfuss||Dollfuss (Engelbert Dollfuss, österreichischer Bundeskanzler)
doval||Doval (Lisardo Doval, Offizier der Guardia Civil)
dureza||Härte
eduardo||Eduardo (Vorname)
engelbert||Engelbert (Vorname)
estoril||Estoril (Badeort bei Lissabon)
fascismo||Faschismus
fascista||faschistisch; Faschist
federal||föderal, Bundes-
frenar||bremsen
fundar||gründen
fusilamiento||Erschießung
gil-robles||Gil-Robles (José María Gil-Robles, Führer der CEDA)
hitler||Hitler
irónico||ironisch
italia||Italien
jerárquico||hierarchisch
lealtad||Loyalität, Treue
lerroux||Lerroux (Alejandro Lerroux, Chef der Radikalen Partei)
lisardo||Lisardo (Vorname)
lluís||Lluís (katalanischer Vorname)
marroquí||marokkanisch; Marokkaner
mussolini||Mussolini
ochoa||Ochoa (Eduardo López Ochoa, General)
ofender||beleidigen, verletzen
oviedo||Oviedo (Hauptstadt Asturiens)
patria||Vaterland
península||Halbinsel; la Península = das spanische Festland
premiar||belohnen, begünstigen
puño||Faust
recluta||Rekrut
relato||Erzählung, Darstellung
revolucionario||revolutionär; Revolutionär
reñido||umkämpft, knapp
rodear||umzingeln, umgeben; rodeado de = umgeben von
sacerdote||Priester
terreno||Gelände, Boden; sobre el terreno = vor Ort
tristemente||traurig; tristemente famoso = berüchtigt
turón||Turón (Bergbauort in Asturien)
vuelco||Umschwung
yagüe||Yagüe (Juan Yagüe, Offizier der Legion)
abc||ABC (monarchistische Tageszeitung in Madrid)
acción||Handlung, Aktion; Acción Popular = Partei von Gil-Robles
aeródromo||Flugplatz
agente||Beamter, Agent; agentes del Estado = Staatsbeamte
alcalá||Alcalá: Alcalá de Henares (Stadt bei Madrid) oder Alcalá-Zamora (Nachname)
alcalá-zamora||Alcalá-Zamora (Niceto Alcalá-Zamora, Präsident der Republik 1931–1936)
alegar||geltend machen, sich berufen auf
alejar||entfernen, fernhalten
alejado||entfernt, abgeschoben
alzamiento||Erhebung, Aufstand (so nannten die Putschisten ihren Putsch)
asesinato||Mord
asúa||Asúa (Luis Jiménez de Asúa, sozialistischer Jurist)
aterrizar||landen
baleares||Balearen (Inselgruppe im Mittelmeer)
bolín||Bolín (Luis Bolín, Journalist)
británico||britisch; Brite
calentar||erwärmen; calentarse = sich aufheizen
calvo||kahl; Calvo Sotelo = José Calvo Sotelo, monarchistischer Politiker
camioneta||Lieferwagen, kleiner Lastwagen
canaria||Canaria (Gran Canaria, Insel der Kanaren)
carcelero||Gefängniswärter
condés||Condés (Fernando Condés, Hauptmann der Guardia Civil)
conservador||konservativ; Konservativer
conspiración||Verschwörung
contrabando||Schmuggel
corresponsal||Korrespondent
croydon||Croydon (Flugplatz bei London)
desatar||auslösen, entfesseln
desorden||Unordnung
despegar||starten (Flugzeug), abheben
destituir||absetzen, des Amtes entheben
documentar||belegen, dokumentieren
dragon||Dragon (Teil des Flugzeugnamens Dragon Rapide)
dudar||zweifeln, zögern
escolta||Leibwächter; Begleitschutz
exagerar||übertreiben
falangista||Falangist; falangistisch
gibraltar||Gibraltar (britische Kolonie im Süden Spaniens)
goded||Goded (Manuel Goded, General)
havilland||Havilland (De Havilland, britischer Flugzeugbauer)
henares||Henares (Fluss bei Madrid); Alcalá de Henares = Stadt bei Madrid
ilegalizar||verbieten (eine Organisation)
inmunidad||Immunität
instrucción||Anweisung; Ausbildung
jiménez||Jiménez (Nachname)
justificar||rechtfertigen
justificación||Rechtfertigung
lento||langsam
londres||London
mallorca||Mallorca
march||March (Juan March, Unternehmer und Bankier)
merecer||verdienen; merece la pena = es lohnt sich
milicia||Miliz
militante||Mitglied, Aktivist (einer Partei)
mola||Mola (Emilio Mola, General)
monopolio||Monopol
niceto||Niceto (Vorname)
nuca||Nacken, Genick
obtener||erhalten, erlangen
ocupación||Besetzung; Beschäftigung
ocupaciones|ocupación|Besetzungen
oficialmente||offiziell
oposición||Opposition
pamplona||Pamplona (Hauptstadt Navarras)
pasajero||Passagier, Fahrgast
pistolero||bewaffneter Schläger, Revolverheld
precedente||Präzedenzfall; sin precedentes = beispiellos
provocar||hervorrufen, auslösen
rapide||Rapide (Teil des Flugzeugnamens Dragon Rapide)
reacción||Reaktion
reciente||neu, jüngst
recuento||Auszählung, Zählung
soborno||Bestechung
sospechoso||verdächtig
sotelo||Sotelo (José Calvo Sotelo, monarchistischer Politiker)
tabaco||Tabak
vencedor||Sieger
venganza||Rache
violento||gewaltsam, gewalttätig
voz||Stimme; en voz baja = leise
aguantar||aushalten, standhalten
albacete||Albacete (Stadt in der Mancha)
alcázar||Burg, Festung; el Alcázar de Toledo = die Festung von Toledo
alemanes|alemán|Deutsche; deutsch
alfacar||Alfacar (Dorf bei Granada)
amado||geliebt; Amado = Vorname
antecesor||Vorgänger
aparato||Apparat, Gerät; Maschine (Flugzeug)
asedio||Belagerung
asegurar||versichern; sichern
aviones|avión|Flugzeuge
avioneta||Kleinflugzeug
avisar||warnen, benachrichtigen
aéreo||Luft-; puente aéreo = Luftbrücke
balmes||Balmes (Amado Balmes, General)
bayreuth||Bayreuth (Stadt in Bayern, Wagner-Festspiele)
bernhardt||Bernhardt (Johannes Bernhardt, deutscher Kaufmann)
blum||Blum (Léon Blum, französischer Ministerpräsident)
bombardear||bombardieren
bombardero||Bomber
bomba||Bombe; bomba incendiaria = Brandbombe
brigada||Brigade; Brigadas Internacionales = Internationale Brigaden
buenaventura||Buenaventura (Vorname)
calcular||berechnen, schätzen
canario||von den Kanaren, kanarisch; Kanarier
cantidad||Menge, Anzahl
capaz||fähig; capaz de = fähig zu
cargar||laden, beladen
casablanca||Casablanca (Stadt in Marokko)
cerdeña||Sardinien
combustible||Brennstoff, Treibstoff
comerciante||Kaufmann, Händler
confidente||Spitzel, Informant
conjurado||Verschwörer
crédito||Kredit; a crédito = auf Kredit
crónica||Chronik; Bericht (in der Zeitung)
cumplimiento||Einhaltung, Erfüllung
cuneta||Straßengraben
cónsul||Konsul
depósito||Lager, Depot; Einlage (bei einer Bank)
desviar||umleiten, ablenken; desviarse = vom Weg abbiegen
desvío||Umweg, Abzweigung
diego||Diego (Vorname)
diferencia||Unterschied
diário||Diário (portugiesisch: Tageszeitung)
durruti||Durruti (Buenaventura Durruti, Anarchist)
embajador||Botschafter
entierro||Beerdigung
equipaje||Gepäck
escala||Leiter; Zwischenlandung; hacer escala = zwischenlanden
estimaciones|estimación|Schätzungen
estrella||Stern; se estrella = zerschellt, stürzt ab
excusa||Ausrede, Vorwand
farsa||Farce, Posse
feuerzauber||Feuerzauber (deutsch, Name der Operation nach Wagner)
fisiología||Physiologie
franquista||franquistisch; Anhänger Francos
gastar||ausgeben, verbrauchen
generalísimo||Generalissimus, Oberbefehlshaber
gerald||Gerald (Vorname)
gernika||Gernika (baskischer Name von Guernica)
giral||Giral (José Giral, Regierungschef)
gobernar||regieren
guerrera||Uniformjacke
hazaña||Heldentat
herido||verletzt; Verletzter
hisma||HISMA (deutsch-spanische Handelsgesellschaft)
honor||Ehre; palabra de honor = Ehrenwort
howson||Howson (Gerald Howson, britischer Historiker)
incendiario||Brand-; bomba incendiaria = Brandbombe
incumplir||nicht einhalten, brechen
industrial||industriell, Industrie-
intermediario||Vermittler, Zwischenhändler
internacional||international
intervención||Eingreifen, Intervention; no intervención = Nichteinmischung
italiano||italienisch; Italiener
johannes||Johannes (Vorname)
junkers||Junkers (deutscher Flugzeughersteller)
legionario||Legionär
lingote||Barren; lingote de oro = Goldbarren
lufthansa||Lufthansa (deutsche Fluggesellschaft)
léon||Léon (französischer Vorname)
material||Material; material de guerra = Kriegsmaterial
melchor||Melchor (Vorname)
miaja||Miaja (José Miaja, General)
mineral||Mineral, Erz
monja||Nonne
montar||aufbauen, gründen; reiten
moscú||Moskau
mágico||magisch, Zauber-
mário||Mário (portugiesischer Vorname)
negar||verneinen, leugnen; negarse a = sich weigern
negrín||Negrín (Juan Negrín, Finanzminister)
neves||Neves (Mário Neves, portugiesischer Journalist)
noruego||norwegisch; Norweger
obispo||Bischof
odesa||Odessa (Hafen am Schwarzen Meer)
palma||Palme; Las Palmas = Hauptstadt von Gran Canaria
paracuellos||Paracuellos (Paracuellos de Jarama, Ort bei Madrid)
petrolera||Ölgesellschaft
petróleo||Erdöl
piloto||Pilot
pirita||Pyrit, Schwefelkies
polvorín||Pulvermagazin
prado||Wiese; el Prado = das Prado-Museum in Madrid
previsto||vorgesehen, geplant
prisiones|prisión|Gefängnisse
propaganda||Propaganda
quinientas|quinientos|fünfhundert
quiroga||Quiroga (Santiago Casares Quiroga, Regierungschef)
regiones|región|Regionen, Gegenden
reserva||Reserve, Vorrat; Reservierung; reserva de oro = Goldreserve
asalto||Sturm, Angriff; Überfall
gala||Fest, Gala; de gala = Gala-, Parade-
regulares|regular|Regulares (marokkanische Kolonialtruppen); regelmäßige
fusil||Gewehr
fusiles|fusil|Gewehre
cobre||Kupfer
marino||Seemann; Marine-, See-
retaguardia||Hinterland (hinter der Front)
retener||zurückhalten, festhalten
rieber||Rieber (Torkild Rieber, Chef von Texaco)
rodríguez||Rodríguez (Nachname); estar de rodríguez = allein zu Hause sein und arbeiten, während die Familie im Urlaub ist
romerales||Romerales (Manuel Romerales, General)
salazar||Salazar (António de Oliveira Salazar, Diktator Portugals)
sangriento||blutig
setecientas|setecientos|siebenhundert
soviético||sowjetisch; Sowjet-
stalin||Stalin
supuesto||angeblich; por supuesto = selbstverständlich
tapia||Mauer (um ein Grundstück)
tenerife||Teneriffa
tetuán||Tetuán (Hauptstadt von Spanisch-Marokko)
texaco||Texaco (amerikanischer Ölkonzern)
toledo||Toledo (Stadt südlich von Madrid)
torkild||Torkild (norwegischer Vorname)
toro||Stier; plaza de toros = Stierkampfarena
torrejón||Torrejón (Torrejón de Ardoz, Ort bei Madrid)
triunfar||siegen, Erfolg haben
universitario||Universitäts-; Ciudad Universitaria = Universitätsviertel in Madrid
vigilar||bewachen, überwachen
villa||Kleinstadt
viñas||Viñas (Ángel Viñas, Historiker)
víznar||Víznar (Dorf bei Granada)
wagner||Wagner (Richard Wagner, Komponist)
xi||11 (römisch); XI Brigada = XI. Internationale Brigade
alambre||Draht; alambre de espino = Stacheldraht
alexander||Alexander (Vorname)
almendro||Mandelbaum
amorós||Amorós (Mario Amorós, Historiker)
anciano||alt; alter Mensch
andreu||Andreu (katalanischer Vorname)
archibald||Archibald (Vorname)
argelia||Algerien
argelès||Argelès (Argelès-sur-Mer, Ort in Südfrankreich)
argelès-sur-mer||Argelès-sur-Mer (Ort in Südfrankreich)
arrasar||dem Erdboden gleichmachen, verwüsten
aviación||Luftfahrt; Luftwaffe
azafrán||Safran
barricada||Barrikade
besteiro||Besteiro (Julián Besteiro, Sozialist)
biógrafo||Biograf
boceto||Skizze, Entwurf
bretaña||Bretagne; Gran Bretaña = Großbritannien
carbonero||Kohlenfrachter; Köhler
cercar||umzäunen, einkreisen
cerbère||Cerbère (französischer Grenzbahnhof)
checoslovaquia||Tschechoslowakei
cifra||Zahl, Ziffer
cipriano||Cipriano (Vorname)
cnt||CNT (anarchistische Gewerkschaft)
collioure||Collioure (Ort an der französischen Küste)
comunicación||Kommunikation; Verbindung
comunicaciones|comunicación|Verbindungen, Nachrichtenwege
consejero||Berater; consejero de la Generalitat = Minister der katalanischen Regierung
consigna||Parole, Losung
cóndor||Kondor; Legión Cóndor = Legion Condor (deutsche Luftwaffeneinheit)
deponer||absetzen (eine Regierung)
desfilar||vorbeimarschieren, defilieren
destruir||zerstören
diagonal||diagonal; la Diagonal = Prachtstraße in Barcelona
dickson||Dickson (Archibald Dickson, Kapitän)
dirigente||Führer, Leiter (einer Partei)
división||Division; Teilung
durango||Durango (Stadt in Biscaya)
eileen||Eileen (Vorname)
elda||Elda (Stadt bei Alicante)
envolver||einwickeln, einhüllen
espino||Weißdorn; alambre de espino = Stacheldraht
estrellarse||abstürzen, zerschellen
eusebio||Eusebio (Vorname)
explosivo||Spreng-; Sprengstoff
feroz||grausam, wild
francotirador||Heckenschütze, Scharfschütze
fuero||Sonderrecht; los fueros vascos = die alten Rechte der Basken
galés||walisisch; Waliser
george||George (englischer Vorname)
ginebra||Genf; Gin
guadalajara||Guadalajara (Stadt nordöstlich von Madrid)
guernica||Guernica, spanischer Name von Gernika; auch das Bild von Picasso
homenaje||Ehrung, Hommage; Homenaje a Cataluña = Orwells Buch über Katalonien
inglés||englisch; Engländer; Englisch (Sprache)
insurrección||Aufstand
jarama||Jarama (Fluss bei Madrid)
juntar||zusammenbringen; juntarse = sich versammeln
junta||Rat, Ausschuss; Junta de Defensa = Verteidigungsrat
baja||Verlust, Ausfall (Tote und Verwundete); Kündigung
telefónica||Telefongesellschaft; la Telefónica = Telefonzentrale in Barcelona
jurar||schwören
lienzo||Leinwand (Gemälde)
marxista||marxistisch; Marxist
mera||bloß (von mero); Mera = Cipriano Mera, Anarchist
miliciano||Milizionär
múnich||München
nin||Nin (Andreu Nin, Führer der POUM)
noreste||Nordosten
ofensiva||Offensive, Angriff
orlov||Orlov (Alexander Orlov, sowjetischer Geheimdienstchef)
orwell||Orwell (George Orwell, englischer Schriftsteller)
orán||Oran (Hafenstadt in Algerien)
pabellón||Pavillon
pactar||aushandeln, vereinbaren
pasionaria||Pasionaria (Beiname von Dolores Ibárruri)
paul||Paul (Vorname)
poum||POUM (kleine marxistische Partei)
preston||Preston (Paul Preston, britischer Historiker)
provocación||Provokation
psuc||PSUC (Kommunisten Kataloniens)
quinientos||fünfhundert
rambla||Promenade; la Rambla = Flaniermeile in Barcelona
responsable||verantwortlich; Verantwortlicher
saint-cyprien||Saint-Cyprien (Ort an der französischen Küste)
segismundo||Segismundo (Vorname)
stanbrook||Stanbrook (englischer Frachter)
steer||Steer (George Steer, britischer Reporter)
submarino||U-Boot; Unterwasser-
sudetes||Sudetenland (Grenzgebiet der Tschechoslowakei)
sureste||Südosten
teruel||Teruel (Stadt in Aragón)
the||The Times = Londoner Tageszeitung
times||The Times = Londoner Tageszeitung
trescientas|trescientos|dreihundert
tripulación||Besatzung
vagón||Waggon, Eisenbahnwagen; vagón de ganado = Viehwaggon
verso||Vers, Zeile
vinaròs||Vinaròs (Küstenstadt bei Castellón)
vizcaya||Biscaya (baskische Provinz)
éxodo||Auszug, Massenflucht
pronombre||Pronomen
sustantivo||Substantiv, Nomen
excelente||ausgezeichnet, hervorragend
practicante||Praktikant, Praktikantin (in Lateinamerika, in Spanien becario)
ensayar||proben, üben
ensayó|ensayar|probte, übte (Indefinido)
acoger||aufnehmen (Flüchtlinge, Gäste)
alistarse||sich (zum Militär) melden
castigar||bestrafen
contribuir||beitragen; contribuir a = beitragen zu
deportar||deportieren, verschleppen
descontar||abziehen, anrechnen
enterrar||begraben, beerdigen
excavar||ausgraben, aushöhlen
identificar||identifizieren
organizar||organisieren
perpetuar||verewigen, bewahren
rebelarse||sich erheben, rebellieren
redimir||abbüßen, abarbeiten (eine Strafe); erlösen
zarpar||auslaufen (Schiff)
abasto||Versorgung; no dar abasto = nicht nachkommen, überfordert sein
adhesión||Anschluss, Unterstützung; adhesión a la rebelión = Beteiligung an der Rebellion
adulto||erwachsen; Erwachsener
aniversario||Jahrestag
antifascista||antifaschistisch; Antifaschist
apátrida||staatenlos; Staatenloser
apátridas|apátrida|Staatenlose
asturiano||asturisch; Asturier
basílica||Basilika
carguero||Frachter
cantera||Steinbruch
chabola||Hütte, Baracke
circular||Rundschreiben; kreisförmig
científico||wissenschaftlich; Wissenschaftler
científicos|científico|Wissenschaftler (Plural)
condena||Strafe, Verurteilung
convoy||Konvoi, Transport
cruz||Kreuz
cruzada||Kreuzzug (so nannten die Sieger ihren Krieg); auch Partizip von cruzar
depuración||Säuberung (politische Überprüfung und Bestrafung)
diplomático||diplomatisch; Diplomat
distinción||Unterscheidung; sin distinción = ohne Unterschied
documento||Dokument, Urkunde
emigración||Auswanderung, Emigration
inmigración||Einwanderung
educativo||Bildungs-, erzieherisch; reforma educativa = Bildungsreform
sancionar||bestrafen, sanktionieren
víspera||Vortag, Vorabend; la víspera = am Tag davor
exactitud||Genauigkeit; con exactitud = genau
exiliado||im Exil; Exilant
formación||Ausbildung; Bildung
fortificación||Befestigung
fortificaciones|fortificación|Befestigungen
fotográfico||fotografisch, Foto-
frecuente||häufig
fundador||Gründer
glorioso||glorreich
granito||Granit
libertador||befreiend; Befreier
libertadoras|libertador|befreiend (weiblich, Plural); fuerzas libertadoras = Befreiungstruppen
mercancía||Ware; tren de mercancías = Güterzug
mercancías|mercancía|Waren; tren de mercancías = Güterzug
monasterio||Kloster
mortífero||tödlich
negativos|negativo|Negative (Filmnegative)
opositor||Gegner, Oppositioneller
pancarta||Transparent, Spruchband
pasividad||Untätigkeit, Passivität
peldaño||Stufe
poema||Gedicht
rebelión||Rebellion, Aufstand
reconciliación||Versöhnung
redención||Erlösung; redención de penas = Strafnachlass durch Arbeit
relaciones|relación|Beziehungen
revés||Rückseite; al revés = verkehrt herum, umgekehrt
sanción||Strafe, Sanktion
subversión||Umsturz, Subversion
sumarísimo||Schnell- (Verfahren); juicio sumarísimo = Schnellverfahren
triángulo||Dreieck
vapor||Dampfer; Dampf
vehículo||Fahrzeug
vehículos|vehículo|Fahrzeuge
vía||Weg; vía de tren = Gleis, Bahnstrecke
angulema||Angulema, spanisch für Angoulême (Stadt in Frankreich)
boix||Boix (Francisco Boix, Fotograf)
bosques|bosque|Wälder; Bosques = Gilberto Bosques, mexikanischer Diplomat
carmona||Carmona (Stadt bei Sevilla)
cárdenas||Cárdenas (Lázaro Cárdenas, Präsident Mexikos)
danubio||Donau
escorial||El Escorial (Ort mit Kloster bei Madrid)
gilberto||Gilberto (Vorname)
guadarrama||Guadarrama (Gebirge nördlich von Madrid)
gusen||Gusen (Nebenlager von Mauthausen)
lapeña||Lapeña (Familienname)
lázaro||Lázaro (Vorname)
leclerc||Leclerc (französischer General)
mauthausen||Mauthausen (Konzentrationslager in Österreich)
montjuïc||Montjuïc (Burgberg in Barcelona)
neruda||Neruda (Pablo Neruda, chilenischer Dichter)
núremberg||Nürnberg
ramiro||Ramiro (Vorname)
ramón||Ramón (Vorname)
s||S (Buchstabe)
serrano||aus dem Gebirge; Serrano = Ramón Serrano Suñer, Francos Schwager
sinaia||Sinaia (französischer Dampfer)
spanier||Spanier (deutsches Wort auf der Häftlingskleidung)
ss||SS (nationalsozialistische Schutzstaffel)
suñer||Suñer (Ramón Serrano Suñer)
transahariano||Transsaharabahn (Eisenbahn durch die Sahara)
valparaíso||Valparaíso (Hafenstadt in Chile)
veracruz||Veracruz (Hafenstadt in Mexiko)
vichy||Vichy (Sitz der mit Deutschland zusammenarbeitenden französischen Regierung)
winnipeg||Winnipeg (französischer Frachter)
aplaudir||applaudieren, Beifall klatschen
asumir||übernehmen
coincidir||übereinstimmen; zusammenfallen
desmontar||abbauen, zerlegen
hallar||finden
invocar||sich berufen auf; anrufen
legalizar||legalisieren, zulassen
pertenecer||gehören
restablecer||wiederherstellen
vincular||verbinden, verknüpfen
adn||ADN = DNA, Erbgut
arqueólogo||Archäologe
arqueólogos|arqueólogo|Archäologen
arte||Kunst; Museo de Arte Moderno = Museum für moderne Kunst
ataúd||Sarg
aviador||Flieger, Pilot
blindado||gepanzert; cristal blindado = Panzerglas
bombardeo||Bombardierung, Luftangriff
reconoció|reconocer|erkannte an, gestand ein; erkannte (wieder) (Indefinido)
competente||zuständig; fähig
destrucción||Zerstörung
fianza||Kaution
franquismo||Franquismus (Francos Diktatur)
féretro||Sarg
féretros|féretro|Särge
helicóptero||Hubschrauber
imposible||unmöglich
impunidad||Straflosigkeit
individual||individuell, Einzel-
intención||Absicht
laboralista||Arbeitsrechts-; abogado laboralista = Anwalt für Arbeitsrecht
nieto||Enkel
peluca||Perücke
prescripción||Verjährung
realidad||Wirklichkeit; en realidad = eigentlich; hacerse realidad = wahr werden
rencor||Groll
rencores|rencor|Groll (Plural)
voluntad||Wille
votante||Wähler, Wählerin
atocha||Atocha (Straße und Bahnhof in Madrid)
baltasar||Baltasar (Vorname)
bierzo||El Bierzo (Gegend in der Provinz León)
borbón||Borbón (Bourbon, spanisches Königshaus)
camacho||Camacho (Marcelino Camacho, Gewerkschafter)
casón||Casón del Buen Retiro (Nebengebäude des Prado)
dumas||Dumas (Roland Dumas, Picassos Anwalt)
faba||Faba (Familienname)
frank-walter||Frank-Walter (deutscher Vorname)
garzón||Garzón (Baltasar Garzón, Richter)
herzog||Herzog (Roman Herzog, deutscher Bundespräsident)
iberia||Iberia (spanische Fluggesellschaft); Iberische Halbinsel
ibárruri||Ibárruri (Dolores Ibárruri, die Pasionaria)
julius||Julius (Vorname)
marcelino||Marcelino (Vorname)
mingorrubio||Mingorrubio (Friedhof in El Pardo bei Madrid)
moma||MoMA (Museum of Modern Art in New York)
priaranza||Priaranza del Bierzo (Dorf in der Provinz León)
roland||Roland (Vorname)
roman||Roman (deutscher Vorname)
ruiz||Ruiz (Familienname, etwa Julius Ruiz, Historiker)
silva||Silva (Emilio Silva, Journalist)
sofía||Sofía (Vorname); Museo Reina Sofía = Museum für moderne Kunst in Madrid
steinmeier||Steinmeier (Frank-Walter Steinmeier, deutscher Bundespräsident)
villafranca||Villafranca del Bierzo (Kleinstadt in der Provinz León)
york||Nueva York = New York
estallar||explodieren, ausbrechen (Feuer, Krieg)
estalló|estallar|brach aus (Indefinido)
extinguir||löschen (Feuer)
extinguirlo|extinguir|es löschen
horrible||schrecklich, furchtbar
remunerar||bezahlen, vergüten
remunerado|remunerar|bezahlt, vergütet (Partizip)
relación||Beziehung; en relación con = bezüglich
taladradora||Bohrmaschine (weiblich, auch el taladro)
fiscal||steuerlich; asesoría fiscal = Steuerbüro
contabilidad||Buchhaltung
súper||Supermarkt (umgangssprachlich, kurz für supermercado)
cuidar||pflegen, sich kümmern um; cuidar a alguien = jemanden pflegen
sobresaliente||sehr gut (beste Schulnote)
mechero||Feuerzeug; donde Cristo perdió el mechero = am Ende der Welt
colar||durchsieben; colársela a alguien = jemanden übers Ohr hauen
cuelan|colar|jubeln unter (Präsens); te la cuelan = man haut dich übers Ohr
atento||aufmerksam
hornear||backen (im Ofen)
horneó|hornear|backte (Indefinido)
pastel||Kuchen, Torte
crema||Creme; in Lateinamerika auch Sahne (in Spanien nata)
inclinar||neigen; inclinarse = sich verbeugen
inclinó|inclinar|neigte (Indefinido); se inclinó = verbeugte sich
profundamente|profundo|tief (Adverb)
ejercicio||die Übung, die Aufgabe
modesta|modesto|bescheiden; de forma modesta = bescheiden (Adverb)
proyectado|proyectar|entworfen, geplant (Partizip)
entrégaselo|entregar|gib es ihm/ihr, überreiche es ihm/ihr (Imperativ)
hortera||geschmacklos, kitschig (Spanien, umgangssprachlich)
kitsch||Kitsch, kitschig
aldea||das Dorf, der Weiler
fallecido|fallecer|verstorben
enlace||die Verbindung; vuelo de enlace = Anschlussflug
posada||der Gasthof, die Herberge
enigma||das Rätsel
interrogatorio||Verhör, Vernehmung
cantante||Sänger, Sängerin
bufete||Anwaltskanzlei
lectura||Lesen, Lektüre; Verlesung (lectura de la sentencia = Urteilsverkündung)
astillero||Werft
contemporáneo||zeitgenössisch; arte contemporáneo = zeitgenössische Kunst
lesión||Verletzung
capitana|capitán|Kapitänin
selección||Auswahl; Nationalmannschaft (la selección)
interminable||endlos
eterno||ewig; endlos
sección||Abteilung; jefe de sección = Abteilungsleiter
pantalones|pantalón|Hose (meist im Plural: los pantalones); pantalones de campana = Schlaghosen
campana||Glocke; pantalones de campana = Schlaghosen
ladrido||Bellen (Plural: Gebell)
caniche||Pudel
nevada||Schneefall; auch: geschneit (nevar)
visita||Besuch; auch: besucht (visitar)
volverse||werden (dauerhaft, im Wesen)
visiblemente||sichtlich
claramente||deutlich, klar
continuo||ständig, andauernd
jueza|juez|Richterin
notablemente||deutlich, merklich
acortar||kürzen, verkürzen; acortarse = kürzer werden
explosión||Explosion
sordo||taub; Gehörloser
orador||Redner
inquieto||unruhig, besorgt
inquieta|inquieto|unruhig, besorgt; auch: beunruhigt (inquietar, Präsens)
inquietar||beunruhigen; inquietarse = unruhig werden
envejecer||altern, alt werden
incomunicado||abgeschnitten, ohne Verbindung
exterior||äußerer; el exterior = Außenwelt, Ausland
trasnochar||sehr spät ins Bett gehen, die Nacht durchmachen
merendar||am Nachmittag eine Kleinigkeit essen
friolero||jemand, dem schnell kalt wird; kälteempfindlich
friolera|friolero|jemand, der schnell kalt wird; kälteempfindlich (weiblich)
consuegros||die Eltern des Schwiegerkinds
empalagar||zu süß sein
desvelar||enthüllen; desvelarse = nachts wach liegen
desvelarse||nachts wach liegen
ensimismado||in Gedanken versunken
ensimismada|ensimismado|in Gedanken versunken (weiblich)
encariñarse||lieb gewinnen; encariñarse con alguien = jemanden lieb gewinnen
encariñado|encariñarse|lieb gewonnen
pereza||Faulheit; me da pereza = ich habe keine Lust (weil es Mühe macht)
quédate|quedarse|bleib (Imperativ mit te)
cuéntamelo|contar|erzähl es mir (Imperativ mit me und lo)
levántate|levantarse|steh auf (Imperativ mit te)
levántese|levantarse|stehen Sie auf (Imperativ, usted)
siéntate|sentarse|setz dich (Imperativ mit te)
siéntese|sentarse|setzen Sie sich (Imperativ, usted)
vete|irse|geh weg (Imperativ mit te)
llévatelo|llevarse|nimm es mit (Imperativ mit te und lo)
díselo|decir|sag es ihm, ihr (Imperativ mit se und lo)
enséñamelas|enseñar|zeig sie mir (Imperativ mit me und las)
enséñemelas|enseñar|zeigen Sie sie mir (Imperativ, usted)
despiértame|despertar|weck mich (Imperativ mit me)
ciérrela|cerrar|schließen Sie sie (Imperativ, usted)
olvídelo|olvidar|vergessen Sie es (Imperativ, usted)
explíqueselo|explicar|erklären Sie es ihm, ihr (Imperativ, usted)
cómetelo|comerse|iss es auf (Imperativ mit te und lo)
cuéntemelo|contar|erzählen Sie es mir (Imperativ, usted)
llámeme|llamar|rufen Sie mich an (Imperativ, usted)
despiérteme|despertar|wecken Sie mich (Imperativ, usted)
lléveselo|llevarse|nehmen Sie es mit (Imperativ, usted)
váyase|irse|gehen Sie (Imperativ, usted)
merienda||Zwischenmahlzeit am Nachmittag
guiri||ausländischer Tourist (umgangssprachlich, Spanien)
guiris|guiri|ausländische Touristen (umgangssprachlich, Spanien)
abraham||Abraham (Vorname)
abravanel||Abravanel (Familienname)
adar||Adar (Monat im jüdischen Kalender, Februar oder März)
agora||alte Form von ahora: jetzt
alarcón||Alarcón (Familienname)
aliados||die Alliierten; Verbündete
amarga|amargo|bitter (weiblich)
amargo||bitter
antepasado||Vorfahr
antepasados|antepasado|Vorfahren
aparte||getrennt, extra; una zona aparte = ein eigener Bereich
atenas||Athen
atias||Atias (Familienname)
auschwitz||Auschwitz (deutsches Konzentrations- und Vernichtungslager)
av||Aw (Monat im jüdischen Kalender, Juli oder August)
banquero||Bankier
banqueros|banquero|Bankiers
barba||Bart
bastar||genügen, reichen
bautizar||taufen
bautizarse||sich taufen lassen
bejarano||Bejarano (Familienname)
belgrado||Belgrad
bergen-belsen||Bergen-Belsen (deutsches Konzentrationslager)
biblia||Bibel
bienvenido||willkommen
bienvenidos|bienvenido|willkommen (Plural)
bou||Bou; Port Bou = Grenzort in Katalonien
bucarest||Bukarest
cantar||singen
castilla||Kastilien (Landschaft und altes Königreich)
clérigo||Geistlicher
consolar||trösten
consolarla|consolar|sie trösten (Infinitiv mit la)
constantinopla||Konstantinopel (heute Istanbul)
converso||getaufter Jude oder Nachkomme (im Spanien des 15. und 16. Jahrhunderts)
conversos|converso|getaufte Juden und ihre Nachkommen
conversa|converso|getaufte Jüdin oder Nachkommin
crio|criar|zog auf; in alten Texten: schuf
cristiano||christlich; Christ
cristianos|cristiano|Christen; christlich (Plural)
cristiana|cristiano|christlich (weiblich); Christin
cronista||Chronist
cuatrocientas||vierhundert (weiblich)
descender||abstammen; hinuntergehen
descendiente||Nachkomme
descendientes|descendiente|Nachkommen
desprecio||Verachtung
dios||Gott
distinguir||unterscheiden
distraer||ablenken
duarte||Duarte (Vorname)
duque||Herzog
edicto||Erlass, Edikt
enrique||Enrique (Vorname)
especialista||Fachmann, Fachfrau
especialistas|especialista|Fachleute
estambul||Istanbul
examinar||prüfen
examinarse||geprüft werden, eine Prüfung ablegen
expulsar||vertreiben, ausweisen
expulsado||Vertriebener; vertrieben
expulsados|expulsado|Vertriebene
expulsión||Vertreibung, Ausweisung
fe||Glaube
ferrand||Ferrand (alter Vorname)
ferrara||Ferrara (Stadt in Norditalien)
generaciones|generación|Generationen
gracia||Gracia (Vorname); Anmut
grecia||Griechenland
griego||griechisch; Grieche
griegas|griego|griechisch (weiblich, Plural)
gustar||gefallen
haketía||Haketía (Judenspanisch in Nordmarokko)
hebreo||Hebräisch; hebräisch
hebrea|hebreo|hebräisch (weiblich)
imperio||Reich, Imperium
imprenta||Druckerei
imprimir||drucken
inquisición||Inquisition (kirchliches Gericht unter der Krone)
inquisidor||Inquisitor
isaac||Isaac (Vorname)
isabel||Isabel (Vorname); Isabella
israel||Israel
jerusalén||Jerusalem
jerónimo||Jerónimo (Vorname)
judas||Judas
judaísmo||Judentum
judeoespañol||Judenspanisch
judío||jüdisch; Jude
judía|judío|jüdisch (weiblich); Jüdin
judíos|judío|Juden; jüdisch (Plural)
ladino||Ladino (Judenspanisch, vor allem die wörtliche Bibelsprache)
leyenda||Legende, Sage
leyendas|leyenda|Legenden, Sagen
macedonia||Makedonien
magnífico||großartig, prächtig
magnífica|magnífico|großartig, prächtig (weiblich)
marido||Ehemann
musulmán||muslimisch; Muslim
nacionalidad||Staatsangehörigkeit
nasi||Nasi (Familienname)
negocio||Geschäft
negocios|negocio|Geschäfte; mujer de negocios = Geschäftsfrau
neutral||neutral
neutrales|neutral|neutral (Plural)
orsova||Orșova (Stadt an der Donau in Rumänien)
otomano||osmanisch
pegar||kleben; schlagen; pegarse = hängen bleiben, sich übertragen
pinel||Pinel (Familienname)
plata||Silber; Geld (Lateinamerika)
plural||Mehrzahl, Plural
port||Port; Port Bou = Grenzort in Katalonien
portada||Titelseite, Titelblatt
portuguesa|portugués|portugiesisch (weiblich); Portugiesin
prejuicio||Vorurteil
prejuicios|prejuicio|Vorurteile
presión||Druck
principios|principio|Anfang (Plural); Grundsätze; a principios de = Anfang …
pulido||Pulido (Familienname)
purim||Purim (jüdisches Fest im Februar oder März)
rabino||Rabbiner
rabinos|rabino|Rabbiner (Plural)
radigales||Radigales (Familienname)
redondear||runden, abrunden
refrán||Sprichwort
refranes|refrán|Sprichwörter
religión||Religion
revah||Revah (Familienname)
revuelta||Aufstand, Aufruhr
romero||Romero (Familienname); Rosmarin
salónica||Saloniki (Thessaloniki, Hafenstadt in Griechenland)
saquear||plündern
senador||Senator
sincero||aufrichtig
sinceros|sincero|aufrichtig (Plural)
sospechar||vermuten, ahnen; sospechar de = verdächtigen
tatuar||tätowieren
tela||Stoff, Tuch
templo||Tempel
título||Titel
tob||Tob; Yom Tob = hebräischer Vorname
torquemada||Torquemada (Familienname)
turco||türkisch; Türke
turcas|turco|türkisch (weiblich, Plural)
unanimidad||Einstimmigkeit; por unanimidad = einstimmig
usque||Usque (Familienname)
vagones|vagón|Waggons
valer||wert sein, gelten
vargas||Vargas (Familienname)
viña||Weinberg
yom||Yom; Yom Tob = hebräischer Vorname
árabe||arabisch; Arabisch; Araber
adelante||vorwärts; herein; más adelante = später
extraño||seltsam, fremd
delgado||dünn, schlank
delgadas|delgado|dünn, schlank (weiblich, Plural)
vano||vergeblich; en vano = vergeblich, umsonst
vi|ver|ich sah; in Königsnamen VI: der Sechste
ajo||Knoblauch (el ajo)
cabreado||sauer (umgangssprachlich); cabreado con = sauer auf
cabreada|cabreado|sauer (umgangssprachlich, weiblich); cabreado con = sauer auf
felicidades||herzlichen Glückwunsch; felicidades por = Glückwunsch zu
enhorabuena||herzlichen Glückwunsch (Spanien); enhorabuena por = Glückwunsch zu
felicitaciones||herzlichen Glückwunsch (vor allem Lateinamerika); felicitaciones por = Glückwunsch zu
robar||stehlen, rauben
talla||Größe (Kleidung, la talla)
dispuesto||bereit, gewillt; dispuesto a = bereit zu
dispuesta|dispuesto|bereit, gewillt (weiblich); dispuesto a = bereit zu
disculpar||entschuldigen; disculparse con = sich entschuldigen bei
disculparte|disculpar|dich entschuldigen (Infinitiv + te); disculparte con = dich entschuldigen bei
disculpas|disculpa|Entschuldigung (Plural); pedir disculpas = um Entschuldigung bitten
sabor||Geschmack (el sabor)
tabla||Brett; Tabelle (la tabla)
tablas|tabla|Bretter (Plural)
roble||Eiche, Eichenholz (el roble)
reemplazar||ersetzen; reemplazar por = ersetzen durch
convencer||überzeugen; convencer de = überzeugen von
viticultor||Winzer (el viticultor)
viticultores|viticultor|Winzer (Plural)
pesticida||Pestizid, Schädlingsbekämpfungsmittel (el pesticida)
pesticidas|pesticida|Pestizide (Plural)
prescindir||verzichten, auskommen ohne; prescindir de = verzichten auf
verdadero||wahr, echt
suministro||Versorgung (el suministro)
viñador||Winzer, Weinbauer
viñadores|viñador|Winzer (Plural)
vinicultor||Winzer, Weinerzeuger
vinicultores|vinicultor|Winzer (Plural)
verídico||wahr, wahrheitsgetreu
abastecimiento||Versorgung (el abastecimiento)
majo||nett, sympathisch (Spanien)
maja|majo|nett, sympathisch (Spanien)
luces|luz|Lichter (Plural)
hambriento||hungrig
fracturar||brechen (Knochen)
quebrar||brechen, zerbrechen
introvertido||introvertiert, verschlossen
introvertida|introvertido|introvertiert, verschlossen
vacilar||auf den Arm nehmen (Spanien, umgangssprachlich); zögern
babia||estar en Babia = mit den Gedanken woanders sein
hincar||hineinstoßen; hincar los codos = büffeln
excavación||Ausgrabung (la excavación)
excavaciones|excavación|Ausgrabungen (Plural)
topar||stoßen, zufällig treffen; topar con = stoßen auf
mosaico||Mosaik (el mosaico)
intacto||unversehrt, unberührt
tropezar||stolpern; tropezar con = stoßen auf, stolpern über
perito||Gutachter, Sachverständiger (el perito)
padrino||Trauzeuge; Taufpate (el padrino)
brindar||anstoßen (mit Gläsern); bieten; brindar por = anstoßen auf
estibador||Hafenarbeiter (el estibador)
estibadores|estibador|Hafenarbeiter (Plural)
portuario||Hafen-, zum Hafen gehörend
portuarios|portuario|Hafen- (Plural)
paralizar||lahmlegen, lähmen
paralizarlo|paralizar|ihn lahmlegen (Infinitiv + lo)
bloquear||blockieren, sperren
carril||Fahrspur, Gleis (el carril); carril bici = Radweg
producir||herstellen, erzeugen; bewirken (mit se: sich ereignen)
produzcan|producir|herstellen; mit se: sich ereignen (Subjuntivo, ellos, ellas)
ciclovía||Radweg (Lateinamerika, la ciclovía)
chaleco||Weste (el chaleco); chaleco salvavidas = Schwimmweste
salvavidas||Rettungsring, Rettungs- (unveränderlich); chaleco salvavidas = Schwimmweste
avergonzar||beschämen (mit se: sich schämen); avergonzar de = mit se: sich schämen für
ortográfico||die Rechtschreibung betreffend
ortográficos|ortográfico|die Rechtschreibung betreffend (Plural)
ortografía||Rechtschreibung (la ortografía)
trasto||altes Zeug, unnützes Ding (el trasto)
trastos|trasto|Krempel, altes Zeug (Plural)
desván||Dachboden, Speicher (el desván)
humorista||Komiker, Komikerin (el oder la humorista)
escenario||Bühne; Schauplatz (el escenario)
cómico||Komiker; komisch
rió|reír|lachte (alte Schreibung, heute rio)
mofar||spotten (nur mit se); mofar de = mit se: spotten über
limitar||begrenzen, beschränken; limitar a = mit se: sich beschränken auf
encoger||schrumpfen, einlaufen; encogerse de hombros = mit den Schultern zucken
encogerse|encoger|schrumpfen (Infinitiv + se); encogerse de hombros = mit den Schultern zucken
encogió|encoger|schrumpfte (Indefinido); encoger de hombros = mit se: mit den Schultern zucken
asno||Esel (el asno)
asomar||hervorschauen, zum Vorschein kommen; asomar a = mit se: hinausschauen aus
cabalgata||Festumzug, vor allem am Dreikönigstag (la cabalgata)
escalador||Kletterer (el escalador)
escaladores|escalador|Kletterer (Plural)
consciente||bewusst; consciente de = sich bewusst
conscientes|consciente|bewusst (Plural); consciente de = sich bewusst
cuerda||Seil, Schnur; Saite (la cuerda)
apagón||Stromausfall (el apagón)
responsabilizar||verantwortlich machen; responsabilizar de = verantwortlich machen für
vigo||Vigo (Hafenstadt in Galicien)
forzar||zwingen; forzar a = zwingen zu
iluminación||Beleuchtung (la iluminación)
empeñar||verpfänden (mit se: sich etwas in den Kopf setzen); empeñar en = mit se: beharren auf
empeñado|empeñar|fest entschlossen; empeñado en = darauf versessen
tarántula||Vogelspinne, Tarantel (la tarántula)
tuberculosis||Tuberkulose (la tuberculosis)
felicitar||beglückwünschen, gratulieren; felicitar por = gratulieren zu
oler||riechen; oler a = riechen nach
fallecer||sterben (gehoben), versterben
utilizar||benutzen, verwenden
duración||Dauer (la duración)
creciente||zunehmend; luna creciente = zunehmender Mond
menguante||abnehmend; luna menguante = abnehmender Mond
salud||Gesundheit (la salud); ¡salud! = prost!, auch: Gesundheit!
amor||Liebe (el amor)
valor||Mut; Wert (el valor)
aventuras|aventura|Abenteuer
puesta|poner|gestellt, gelegt (Partizip, weiblich); puesta de sol = Sonnenuntergang; puesta de la luna = Monduntergang
`
};

/* Aus den Generator-Daten erzeugte Einträge (Substantive, Adjektive, Verbformen) */
const SV_VERB_DE = { äta:'essen', dricka:'trinken', skriva:'schreiben', läsa:'lesen', se:'sehen', gå:'gehen', komma:'kommen', göra:'machen', ta:'nehmen', köpa:'kaufen', träffa:'treffen', springa:'laufen, rennen', flyga:'fliegen', simma:'schwimmen', vinna:'gewinnen', glömma:'vergessen', ringa:'anrufen', hitta:'finden', sjunga:'singen', få:'bekommen; dürfen', sova:'schlafen', åka:'fahren' };
let GLOSS = { sv:{}, es:{} }, GLOSS_FORMS = null, GLOSS_RUN = null;
// Verben, deren Formen glossForms erzeugt hat: sv [Infinitiv, Gruppe], es [Infinitiv, Grundform] (für tools/verbformen.js)
let GLOSS_VERBS = { sv:[], es:[] };
// v: gebeugte Verbform (nicht Partizip); über solche Einträge führt lookupWord keine Mehrzahl zurück (comes ist nicht come)
function glossPut(lang, form, lemma, de, gen, v){
  form = String(form || '').toLowerCase().trim();
  if (!form) return;
  const cur = GLOSS[lang][form];
  if (!cur) { GLOSS[lang][form] = { l:lemma && lemma.toLowerCase() !== form ? lemma : '', de, gen:!!gen, v:!!v }; return; }
  if (!(cur.gen && gen) || cur.de.includes(de)) return;
  cur.v = cur.v && !!v;
  if (lemma && cur.l && lemma !== cur.l) { cur.de = `${cur.l}: ${cur.de}; ${lemma}: ${de}`; cur.l = ''; cur.multi = true; return; }
  if (cur.multi && lemma) { cur.de += `; ${lemma}: ${de}`; return; }
  // Gleiche Bedeutung, andere Form: „sprechen (Subjuntivo, yo / Subjuntivo, él, ella, usted)“. In der Klammer kein Semikolon:
  // Danach trennen Prüfung, Lückentext und Anzeige die Bedeutungen.
  const x = cur.de.match(/^(.*) \(([^()]*)\)$/), y = de.match(/^(.*) \(([^()]*)\)$/);
  if (!x || !y || x[1] !== y[1]) { cur.de += '; ' + de; return; }
  const what = x[2].split(' / ');
  y[2].split(' / ').forEach(w => { if (!what.includes(w)) what.push(w); });
  cur.de = `${x[1]} (${what.join(' / ')})`;
}
// Gelesen wird das Wörterbuch beim ersten Zugriff (seit 27.1.14): Das erste Bild braucht es nicht
function buildGloss(){
  const late = {}; ['sv', 'es'].forEach(l => Object.defineProperty(late, l, { enumerable:true, get(){ glossRead(); return GLOSS[l]; } }));
  GLOSS = /** @type {any} */ (late); GLOSS_FORMS = null;
}
function glossRead(){
  GLOSS = { sv:{}, es:{} };
  const put = glossPut;
  ['sv', 'es'].forEach(lang => GLOSS_RAW[lang].split('\n').forEach(line => {
    const p = line.split('|');
    if (p.length === 3 && p[0].trim()) put(lang, p[0], p[1].trim(), p[2].trim());
  }));
  const art = { m:'der', f:'die', n:'das' };
  NOUNS.forEach((/** @type {any[]} */ [de, g, dePl, sv, en, def, pl, defPl]) => {
    put('sv', sv, '', `${de} (${en}-Wort)`, true);
    put('sv', def, sv, `${art[g]} ${de}`, true);
    put('sv', pl, sv, `${dePl} (Plural)`, true);
    put('sv', defPl, sv, `die ${dePl}`, true);
  });
  Object.values(ADJS).forEach(([deBase, , forms, alts]) => [forms].concat(alts || []).forEach(f => {
    put('sv', f[0], '', deBase, true);
    put('sv', f[1], f[0], `${deBase} (bei ett-Wörtern)`, true);
    put('sv', f[2], f[0], f[3] ? `${deBase} (Plural)` : `${deBase} (Plural und bestimmte Form)`, true);
    if (f[3]) put('sv', f[3], f[0], `${deBase} (bestimmte Form)`, true);
    if (f[4]) put('sv', f[4], f[0], `${deBase} (Plural)`, true);
  }));
  PLURAL_SV.forEach(([sg, art, pl, defPl, de, dePl]) => {
    put('sv', sg, '', `${de} (${art}-Wort)`, true);
    put('sv', pl, sg, `${dePl} (Plural)`, true);
    put('sv', defPl, sg, `die ${dePl}`, true);
  });
  VERBS_SV.forEach(v => {
    const de = SV_VERB_DE[v[0]] || '';
    put('sv', v[0], '', de, true);
    put('sv', v[1], v[0], `${de} (Präteritum)`, true);
    put('sv', v[2], v[0], `${de} (Supinum, mit har)`, true);
  });
  const adj = (m, f, de) => { put('es', m, '', de, true); put('es', f, m, de, true); put('es', plEs(m), m, `${de} (Plural)`, true); put('es', plEs(f), m, `${de} (Plural)`, true); };
  SE_STATE.concat(SE_CHAR).forEach(([m, f, de]) => adj(m, f, de));
  Object.keys(SE_RES_DE).forEach(m => adj(m, m.replace(/o$/, 'a'), SE_RES_DE[m]));
  SE_PROF.forEach(a => { put('es', a[0], '', a[4], true); put('es', a[1], a[0], a[5], true); put('es', a[2], a[0], a[6], true); put('es', a[3], a[0], a[7], true); });
  // Genus-Wörter, Zahlen, Uhrzeiten und Präsensformen automatisch aus den Daten der Übungsformen
  GENUS.sv.forEach(([w, g, de]) => put('sv', w, '', `${de} (${g}-Wort)`, true));
  GENUS.es.forEach(([w, g, de]) => put('es', w, '', `${de} (${g} ${w})`, true));
  for (let n = 13; n <= 99; n++) { put('sv', numWords('sv', n), '', String(n), true); }
  SV_UNITS.forEach((w, i) => { if (w) put('sv', w, '', String(i), true); }); SV_TENS.forEach((w, i) => { if (w) put('sv', w, '', String(i * 10), true); });
  Object.entries(ES_TEENS).forEach(([n, w]) => put('es', w, '', n, true)); ES_TENS.forEach((w, i) => { if (w) put('es', w, '', String(i * 10), true); }); ES_UNITS.forEach((w, i) => { if (w) put('es', w, '', String(i), true); });
  SV_H.forEach((w, i) => { if (i) put('sv', w, '', String(i), true); }); ES_H.forEach((w, i) => { if (i) put('es', w, '', String(i), true); });
  // Zahlen seit 26.12.13: spanische Hunderter (auch weiblich) und 21 mit seinen Formen vor dem Nomen; zusammengesetzte schwedische
  // Zahlwörter rechnet lookupWord (svNumParse)
  ES_HUND.forEach((w, i) => { if (i > 1) { put('es', w, '', String(i * 100), true); put('es', w.replace(/os$/, 'as'), w, String(i * 100), true); } });
  [['veintiuno', ''], ['veintiún', 'veintiuno'], ['veintiuna', 'veintiuno']].forEach(([w, l]) => put('es', w, l, '21', true));
  Object.entries(SV_PRES).forEach(([inf, pres]) => put('sv', pres, inf, `${SV_VERB_DE[inf] || ''} (Präsens)`, true));
}
// Verbformen beider Sprachen (rund 20 000 Einträge) nach dem ersten Bild in Häppchen (part_pause.js) oder, wenn lookupWord, formWhy
// oder die Statistik früher fragen, der Rest am Stück. Einträge von Hand und die übrigen erzeugten stehen schon da.
function glossRun(){ void GLOSS.sv; if (!GLOSS_RUN || GLOSS_RUN.g !== GLOSS) GLOSS_RUN = { g:GLOSS, ...inSteps(glossSteps) }; return GLOSS_RUN; }
function glossForms(){ if (GLOSS_FORMS !== GLOSS) glossRun().all(); }
function* glossSteps(){
  const verbsOf = GLOSS_VERBS = { sv:[], es:[] };
  const put = glossPut;
  // Schwedisch: Formen der Verben des Wörterbuchs (svConj, verbformen.js); die Gruppe aus den Formen, die schon dastehen (svGroup)
  const svForms = new Map();
  let n = 0;
  for (const [k, e] of Object.entries(GLOSS.sv)) { if (!(++n % 200)) yield; if (!e.l) continue; const l = e.l.toLowerCase(); if (!svForms.has(l)) svForms.set(l, new Set()); svForms.get(l).add(k); }
  for (const [inf, e] of Object.entries(GLOSS.sv)) {
    if (!(++n % 20)) yield;
    // Verben der Übungsformen (SV_VERB_DE) mit ihrer ganzen Bedeutung, wie ihre Formen schon dastehen (fick = bekommen; dürfen)
    const mean = e.l ? '' : e.gen ? (SV_VERB_DE[inf] && svVerbMeaning(inf, e.de) ? e.de : '') : svVerbMeaning(inf, e.de);
    const g = mean ? svGroup(inf, svForms.get(inf) || new Set()) : -1, c = g >= 0 && svConj(inf, g);
    if (!c) continue;
    verbsOf.sv.push([inf, g]);
    const acc = formAcc();
    acc.add(c.pres, 'Präsens');
    c.past.forEach(f => acc.add(f, 'Präteritum'));
    (c.sups || [c.sup]).forEach(f => acc.add(f, 'Supinum, mit har'));
    c.part.forEach(f => acc.add(f, 'Partizip', false));
    c.pass.forEach(f => acc.add(f, 'Passiv'));
    c.passPast.forEach(f => acc.add(f, 'Passiv, Präteritum'));
    if (c.passSup) acc.add(c.passSup, 'Passiv, Supinum');
    if (c.impv && c.impv !== inf) acc.add(c.impv, 'Imperativ');
    acc.put('sv', inf, mean);
  }
  // Spanisch: alle einfachen Formen (esConj, verbformen.js) der Verben aus den Übungsformen und aller Verben des Wörterbuchs.
  // Rückbezügliche Verben (quejarse) nur, wenn das Verb ohne se fehlt; dann mit der Bedeutung und als Grundform die Form mit se.
  const TENSE_DE = { pres:'Präsens', indef:'Indefinido', imp:'Imperfecto', subj:'Subjuntivo', fut:'Futur', cond:'Konditional', ra:'Imperfecto de subjuntivo', se:'Imperfecto de subjuntivo' };
  const verbs = new Map();
  Object.keys(IRR_ES).forEach(v => verbs.set(v, { lemma:v, de:IRR_ES[v][0], fix:true }));
  REG_ES.forEach(([v, de]) => verbs.set(v, { lemma:v, de, fix:true }));
  for (const [k, e] of Object.entries(GLOSS.es)) {
    if (!(++n % 100)) yield;
    if (e.gen || e.l || !esVerbEntry(k, e.de)) continue;
    const inf = k.replace(/(ar|er|ir|ír)se$/, '$1'), cur = verbs.get(inf);
    if (inf === k ? !(cur && cur.fix) : !cur) verbs.set(inf, { lemma:k, de:e.de });
  }
  const first = de => de.split(';')[0].trim();
  for (const [inf, { lemma, de }] of verbs) {
    if (!(++n % 4)) yield;
    verbsOf.es.push([inf, lemma]);
    const c = esConj(inf), refl = lemma !== inf, r = !refl && GLOSS.es[inf + 'se'];
    // Bedeutet die Form mit se etwas anderes (llamar, llamarse), steht das dabei: „anrufen; llamarse = heißen (Präsens, yo)“
    const other = r && !r.gen && !r.l && first(r.de).replace(/^sich /, '') !== first(de) ? `; ${inf}se = ${first(r.de)}` : '';
    const mean = first(de) + other;
    put('es', inf, refl ? lemma : '', refl ? `${mean} (Infinitiv)` : de, true);
    const acc = formAcc();
    ES_TENSES.forEach(t => c[t].forEach((f, p) => acc.add(f, `${TENSE_DE[t]}, ${ES_PERS6[p]}`)));
    acc.add(c.part, 'Partizip', false);
    acc.add(c.ger, 'Gerundium');
    if (c.impv[0]) acc.add(c.impv[0], 'Imperativ, tú');
    if (c.impv[1]) acc.add(c.impv[1], 'Imperativ, vosotros');
    acc.put('es', lemma, mean);
  }
  GLOSS_FORMS = GLOSS;
  // Formen eines Verbs erst sammeln, dann je Form ein Eintrag mit allen Angaben: „sprechen (Subjuntivo, yo / Subjuntivo, él …)“
  function formAcc(){
    const m = new Map();
    return {
      add(f, what, v = true){ if (!f) return; const x = m.get(f); if (x) { if (!x.what.includes(what)) x.what.push(what); x.v = x.v && v; } else m.set(f, { what:[what], v }); },
      put(lang, lemma, mean){ m.forEach((x, f) => put(lang, f, lemma, `${mean} (${x.what.join(' / ')})`, true, x.v)); }
    };
  }
}
// Ein Eintrag auf -ar, -er, -ir ist ein Verb, wenn die Bedeutung eines ist: klein geschrieben (sprechen, sich beschweren) oder
// eine Wendung auf -en (Ski fahren). Nomen schreibt das Deutsche groß (lugar = Ort, mar = das Meer), ayer heißt gestern.
function esVerbEntry(k, de){
  if (!/^[a-zñáéíóú]*(ar|er|ir|ír)(se)?$/.test(k) || k === 'ayer' || /^(der|die|das|ein|eine) /.test(de)) return false;
  const first = String(de).split(/[;(]/)[0].trim();
  return /^[a-zäöüß]/.test(first) || /\s\S+(en|ern|eln)$/.test(first);
}
// Verb mit angehängten Pronomen (explicártelo, dedicándose, échame, dígame, irme): davor steht ein Infinitiv, ein Gerundium oder
// ein Imperativ. Bedeutung des Verbs, bei me/te/se/nos/os die der rückbezüglichen Form, wenn das Wörterbuch sie kennt.
function esCliticWord(k){
  const cl = [];
  let r = k;
  for (let n = 0; n < 2; n++) {
    const m = r.match(/(nos|los|las|les|me|te|se|os|lo|la|le)$/);
    if (!m || r.length - m[1].length < 2) return null;
    r = r.slice(0, -m[1].length); cl.unshift(m[1]);
    const d = deacc(r), e = GLOSS.es[r] || GLOSS.es[d];
    if (!e || e.multi) continue;
    let inf = '', kind = '';
    const w = GLOSS.es[r] ? r : d;
    if (!e.l && esVerbEntry(w, e.de)) { inf = w; kind = 'Infinitiv'; }
    else if (e.l === w + 'se' || (e.l && /\(Infinitiv/.test(e.de))) { inf = e.l; kind = 'Infinitiv'; }
    else if (e.l && /\(Gerundium/.test(e.de)) { inf = e.l; kind = 'Gerundium'; }
    else if (e.l && /Imperativ, tú/.test(e.de)) { inf = e.l; kind = 'Imperativ'; }
    else if (e.l && /Subjuntivo, (él|ellos)/.test(e.de) && d !== r) { inf = e.l; kind = 'Imperativ, usted'; }
    if (!inf) continue;
    const se = /se$/.test(inf) ? inf : inf + 'se', rs = /^(me|te|se|nos|os)$/.test(cl[0]) && GLOSS.es[se];
    const lemma = rs ? se : inf, base = GLOSS.es[lemma];
    if (!base) continue;
    return { l:lemma, de:`${base.de.split(';')[0].trim()} (${kind} + ${cl.join(' + ')})`, gen:true };
  }
  return null;
}
// Wendungen im Zusammenhang (seit 24.136.0). Ein Eintrag gilt für jede Stelle der App; was ein Wort neben anderen heißt, steht in den
// Einträgen als „Wendung = Bedeutung“ (carta náutica = Seekarte bei carta, uppe på vinden = auf dem Dachboden bei vinden). Beim
// Antippen sucht phraseAt die längste solche Wendung, deren Wörter um das angetippte herum stehen, aus den Einträgen der Wörter
// rundherum und ihrer Grundformen (cuaderno de bitácora steht bei bitácora, gilt aber auch beim Antippen von cuaderno).
// Gebeugte Formen zählen (pidió el alta voluntaria passt zu pedir el alta voluntaria), über Satzzeichen hinweg nichts.
const PHRASE_RX = /([^;:(),=…]+?) = ([^;()]+)/g;
function phrasesIn(de){
  const out = []; let m;
  PHRASE_RX.lastIndex = 0;
  while ((m = PHRASE_RX.exec(String(de || '')))) { const words = m[1].trim().toLowerCase().split(/\s+/); if (words.length > 1) out.push({ text:m[1].trim(), words, de:m[2].trim() }); }
  return out;
}
// toks: die angezeigten Wörter mit ihren Satzzeichen, i: das angetippte
function phraseAt(lang, toks, i){
  const core = toks.map(t => wordCore(String(t)).toLowerCase());
  if (!core[i]) return null;
  const memo = new Map(), lem = w => { if (!memo.has(w)) { const e = lookupWord(lang, w); memo.set(w, e && !e.multi && e.l ? String(e.l).toLowerCase() : w); } return memo.get(w); };
  const same = (t, p) => t === p || lem(t) === p || lem(t) === lem(p);
  const cut = k => !!wordParts(toks[k]).post || !!wordParts(toks[k + 1] || '').pre;
  const cands = [];
  for (let k = Math.max(0, i - 5); k <= Math.min(core.length - 1, i + 5); k++) {
    const e = core[k] && lookupWord(lang, core[k]); if (!e) continue;
    const base = e.l && !e.multi ? lookupWord(lang, e.l) : null;
    [e.de, base && base.de].forEach(de => phrasesIn(de).forEach(p => cands.push(p)));
  }
  // Die längste Wendung gewinnt, bei gleicher Länge die mit mehr genau gleichen Wörtern (i morse vor i morgon: morse hat die Grundform morgon)
  /** @type {any} */
  let best = null;
  let bestScore = 0;
  cands.forEach(p => {
    const n = p.words.length;
    for (let s = Math.max(0, i - n + 1); s <= i && s + n <= core.length; s++) {
      let ok = true, exact = 0;
      for (let m = 0; m < n && ok; m++) { ok = same(core[s + m], p.words[m]) && (m === n - 1 || !cut(s + m)); if (core[s + m] === p.words[m]) exact++; }
      if (ok && n * 100 + exact > bestScore) { best = p; bestScore = n * 100 + exact; }
    }
  });
  return best ? { text:best.text, de:best.de } : null;
}
function lookupWord(lang, w){
  glossForms();
  // Auch ein Doppelpunkt am Ende („pocas:“), damit Mehrzahl und weibliche Formen gefunden werden
  const k = wordCore(String(w || '').toLowerCase());
  const hit = GLOSS[lang][k] || GLOSS[lang][k.replace(/:/g, '')];
  if (lang !== 'es') { const n = hit ? null : svNumParse(k); return hit || (n ? { l:'', de:String(n) } : svOrdParse(k)); }
  const pl = esPluralBase(k);
  // Abgeleitete Verbform, die zugleich Mehrzahl oder weibliche Form eines Wortes von Hand ist (unas: una, unir; bajas: bajo, bajar;
  // cuentas: cuenta, contar): beide Lesarten, wie bei zwei Verben mit derselben Form. Nur Nomen und Adjektive, keine Verbform von Hand
  // (llama ist nicht weiblich zu llamo), und weiblich nur zu Adjektiven (trabaja ist nicht weiblich zu trabajo = Arbeit).
  const real = pl && !pl.gen && !/(ar|er|ir|ír)(se)?$/.test(pl.l) && (!pl.fem || /^[a-zäöüß]/.test(pl.de));
  if (hit && hit.gen && hit.v && real) return { l:'', de:`${pl.l}: ${pl.de}; ${hit.l || k}: ${hit.de}`, gen:true, multi:true };
  return hit || pl || esCliticWord(k);
}
// Zusammengesetzte schwedische Zahlwörter (tvåhundrafemtiosex, nittonhundraåttiosju, fyrtiofemtusen, ettusen) stehen nicht im
// Wörterbuch, lassen sich aber rechnen. Nur Wörter mit hundra oder tusen; alles bis 99 ist eingetragen.
let SV_NUMS = null;
function svNumParse(w){
  const U = SV_NUMS || (SV_NUMS = new Map(Array.from({ length:99 }, (x, i) => [sv99(i + 1), i + 1])));
  const part = t => { if (t === '') return 0; const m = t.match(/^(.*?)hundra(.*)$/); if (!m) return U.has(t) ? U.get(t) : null;
    const h = m[1] === '' ? 1 : U.get(m[1]), r = m[2] === '' ? 0 : U.get(m[2]); return h == null || r == null ? null : h * 100 + r; };
  const s = String(w), m = s.match(/^(.*?)tusen(.*)$/);
  if (!m) return /hundra/.test(s) ? part(s) : null;
  // ettusen, tjugoettusen: ein t von „ett“ fällt vor „tusen“ weg
  const t = m[1] === '' ? 1 : part(/et$/.test(m[1]) ? m[1] + 't' : m[1]), r = part(m[2]);
  return t == null || r == null ? null : t * 1000 + r;
}
// Spanisch: Mehrzahl und weibliche Formen auf die Grundform zurückführen (casas → casa, ciudades → ciudad, nuevas → nuevo).
// Nicht über gebeugte Verbformen (comes ist nicht come), wohl über Partizipien (cerradas → cerrado). fem: weiblich auf männlich
function esPluralBase(k){
  for (const [b, fem] of [[k.replace(/s$/, ''), 0], [k.replace(/es$/, ''), 0], [k.replace(/as$/, 'o'), 1], [k.replace(/a$/, 'o'), 1]]) {
    const e = b !== k && GLOSS.es[b];
    if (e && !e.v) return Object.assign({}, e, { l:e.l || b, fem });
  }
  return null;
}
// Schwedische Ordnungszahlen über den eingetragenen (tjugotredje, åttionde) und Jahrhunderte (sjuttonhundratalet), seit 26.12.27
let SV_ORDS = null;
function svOrdParse(w){
  const c = String(w).match(/^(.+)hundratalet?$/), h = c ? svNumParse(c[1] + 'hundra') : 0;
  if (h) return h % 100 || h < 1000 || h > 2000 ? null : { l:'', de:`${/t$/.test(w) ? 'das ' : ''}${h / 100 + 1}. Jahrhundert (${h} bis ${h + 99})` };
  const O = SV_ORDS || (SV_ORDS = new Map(Array.from({ length:99 }, (x, i) => [svOrd(i + 1), i + 1]))), n = O.get(w) || O.get(w.replace(/förste$/, 'första'));
  return n ? { l:'', de:`${n}. (Ordnungszahl)` } : null;
}
async function wiktionary(lang, w){
  const word = String(w).toLowerCase();
  const res = await fetch('https://en.wiktionary.org/api/rest_v1/page/definition/' + encodeURIComponent(word));
  if (!res.ok) throw new Error('http ' + res.status);
  const j = await res.json();
  const out = [];
  (j[lang] || []).forEach(e => (e.definitions || []).forEach(d => {
    const t = String(d.definition || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (t) out.push((e.partOfSpeech ? e.partOfSpeech + ': ' : '') + t);
  }));
  return out.slice(0, 4);
}
