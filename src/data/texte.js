/* Lesetexte: eigene Texte (keine Übernahmen), Fakten geprüft. Je Text drei Verständnisfragen auf Deutsch,
   die erste Antwort ist die richtige (die App mischt die Reihenfolge), dazu die Textstelle mit der Antwort (wörtlich), und zwei Sätze zum Übernehmen mit Übersetzung.
   Absätze im Text mit Leerzeile trennen. Jeder Satz endet mit . ! oder ?, damit Vorlesen und Antippen satzweise gehen. */
const TEXTS = {
sv:[
{ id:'allemansratten', topic:'Natur', level:'B1', title:'Allemansrätten',
  body:`I Sverige får alla röra sig fritt i naturen, även på mark som någon annan äger. Det kallas allemansrätten. Du får vandra i skogen, bada i sjöar och plocka bär och svamp. Du får också tälta ett eller två dygn på samma ställe, om du inte är för nära ett hus.

Men rätten kommer med ansvar. Man ska inte störa djur eller människor, och man får inte skada träd eller lämna skräp efter sig. Att göra upp eld är ofta förbjudet på sommaren, när det är torrt. Regeln är enkel: inte störa, inte förstöra.

Allemansrätten är ingen vanlig lag med många paragrafer. Den är en gammal sedvänja som nämns i grundlagen.`,
  q:[['Worauf beruht die Allemansrätten?', ['Auf altem Brauch, nicht auf einem Gesetzbuch', 'Auf einem eigenen Gesetz mit vielen genauen Paragrafen', 'Auf Verträgen mit den Landbesitzern'], 'Den är en gammal sedvänja som nämns i grundlagen.'],
     ['Wann ist Feuermachen oft verboten?', ['Im trockenen Sommer', 'Auf fremdem Land im Winter', 'Nachts in der Nähe von Seen'], 'Att göra upp eld är ofta förbjudet på sommaren, när det är torrt.'],
     ['Was gilt beim Zelten?', ['Ein, zwei Tage, nicht zu nah an einem Haus', 'Nur mit Erlaubnis des Landbesitzers vorab', 'Nur auf ausgewiesenen Zeltplätzen'], 'Du får också tälta ett eller två dygn på samma ställe, om du inte är för nära ett hus.']],
  keep:[['Du får vandra i skogen, bada i sjöar och plocka bär och svamp.', 'Du darfst im Wald wandern, in Seen baden und Beeren und Pilze sammeln.'],
        ['Regeln är enkel: inte störa, inte förstöra.', 'Die Regel ist einfach: nicht stören, nicht zerstören.']] },
{ id:'vasa', topic:'Geschichte', level:'B2', title:'Regalskeppet Vasa',
  body:`Den 10 augusti 1628 seglade det nya krigsskeppet Vasa ut från Stockholm. Skeppet var stort, vackert och fullt av kanoner. Kungen, Gustav II Adolf, ville visa hela Europa hur mäktigt Sverige var. Men efter bara drygt tusen meter kom en vindby. Vasa lutade, vatten forsade in genom kanonportarna och skeppet sjönk mitt i hamnen.

Skeppet var helt enkelt för smalt och för högt. Det låg kvar på botten i 333 år. I Östersjöns kalla vatten, som bara innehåller lite salt, kan skeppsmasken inte leva, och därför var träet väl bevarat. År 1961 lyftes Vasa upp. I dag står skeppet i Vasamuseet, ett av de mest besökta museerna i Skandinavien.`,
  q:[['Warum wurde die Vasa so prächtig gebaut?', ['Der König wollte Europa Schwedens Macht zeigen', 'Sie sollte die Königin nach Deutschland bringen', 'Sie sollte als Handelsschiff Geld einbringen'], 'Kungen, Gustav II Adolf, ville visa hela Europa hur mäktigt Sverige var.'],
     ['Was war der eigentliche Grund für das Sinken?', ['Die Bauweise: zu schmal und zu hoch', 'Ein Felsen im Hafen, der den Rumpf aufriss', 'Ein ungewöhnlich heftiger Sturm vor der Küste'], 'Skeppet var helt enkelt för smalt och för högt.'],
     ['Warum ist die Vasa so gut erhalten?', ['Im salzarmen Wasser fehlt der Schiffsbohrwurm', 'Das Holz war besonders dick geteert worden', 'Sie lag tief im Schlamm vergraben'], 'kan skeppsmasken inte leva']],
  keep:[['Skeppet var helt enkelt för smalt och för högt.', 'Das Schiff war einfach zu schmal und zu hoch.'],
        ['År 1961 lyftes Vasa upp.', '1961 wurde die Vasa gehoben.']] },
{ id:'midnattssol', topic:'Natur', level:'B1', title:'Midnattssol och mörkertid',
  body:`Norr om polcirkeln är året fullt av kontraster. På sommaren går solen inte ner på flera veckor. I Kiruna kan man se midnattssolen från slutet av maj till mitten av juli. Många har svårt att sova och sätter upp mörka gardiner.

På vintern är det tvärtom. Då kommer solen inte upp över horisonten, och det kallas mörkertid. Helt mörkt är det ändå inte. Mitt på dagen blir himlen blå och rosa i några timmar, och snön lyser upp landskapet.

Den som bor i norr lär sig att leva med ljuset. På sommaren grillar folk mitt i natten, och på vintern tänder man levande ljus och letar efter norrsken.`,
  q:[['Warum hängen viele im Sommer dunkle Vorhänge auf?', ['Weil es nachts hell bleibt', 'Gegen die Hitze der Mitternachtssonne', 'Um im Winter die Kälte abzuhalten'], 'Många har svårt att sova och sätter upp mörka gardiner.'],
     ['Ist es in der „mörkertid“ ganz dunkel?', ['Nein, mittags wird der Himmel für Stunden hell', 'Ja, wochenlang ist es rund um die Uhr dunkel', 'Nur in Kiruna, weiter südlich nicht'], 'Helt mörkt är det ändå inte.'],
     ['Wie gehen die Menschen im Norden mit dem Licht um?', ['Sie richten ihr Leben danach ein', 'Sie ziehen im Winter in den Süden', 'Sie meiden das Licht draußen, so gut sie können'], 'Den som bor i norr lär sig att leva med ljuset.']],
  keep:[['På sommaren går solen inte ner på flera veckor.', 'Im Sommer geht die Sonne mehrere Wochen lang nicht unter.'],
        ['På vintern är det tvärtom.', 'Im Winter ist es umgekehrt.']] },
{ id:'astrid', topic:'Kultur', level:'B1', title:'Astrid Lindgren',
  body:`Astrid Lindgren föddes 1907 på en gård utanför Vimmerby i Småland. Som barn lekte hon mycket ute, och många av hennes berättelser handlar om fria barn i naturen.

Hon började skriva på allvar när hennes dotter Karin var sjuk och ville höra en saga. Karin hittade själv på namnet Pippi Långstrump. Boken kom ut 1945 och blev en succé. Pippi är starkare än alla vuxna, bor ensam med en häst och en apa och bestämmer själv över sitt liv.

Astrid Lindgren skrev också om Emil i Lönneberga, Ronja Rövardotter och bröderna Lejonhjärta. Hennes böcker är översatta till över hundra språk.`,
  q:[['Was brachte Astrid Lindgren zum ernsthaften Schreiben?', ['Ihre kranke Tochter wollte eine Geschichte', 'Ein Verlag suchte Kinderbücher', 'Erinnerungen an ihre Kindheit auf dem Hof'], 'Hon började skriva på allvar när hennes dotter Karin var sjuk och ville höra en saga.'],
     ['Was macht Pippi zu einer besonderen Figur?', ['Sie bestimmt ihr Leben selbst', 'Sie lebt bei ihren Großeltern auf dem Land', 'Sie gehorcht den Erwachsenen aufs Wort'], 'Pippi är starkare än alla vuxna, bor ensam med en häst och en apa och bestämmer själv över sitt liv.'],
     ['Was verbindet viele ihrer Geschichten mit ihrer Kindheit?', ['Kinder, die frei in der Natur spielen', 'Das Leben in einer großen Stadt', 'Reisen in ferne Länder'], 'Som barn lekte hon mycket ute, och många av hennes berättelser handlar om fria barn i naturen.']],
  keep:[['Hon började skriva på allvar när hennes dotter Karin var sjuk och ville höra en saga.', 'Sie begann ernsthaft zu schreiben, als ihre Tochter Karin krank war und ein Märchen hören wollte.'],
        ['Hennes böcker är översatta till över hundra språk.', 'Ihre Bücher sind in über hundert Sprachen übersetzt.']] },
{ id:'surstromming', topic:'Kurioses', level:'B1', title:'Surströmming',
  body:`Surströmming är strömming från Östersjön som får jäsa i flera månader. Fisken läggs först i saltlake och sedan i burkar. Under jäsningen bildas gaser, och därför kan burkarna bli runda och buckliga.

Lukten är berömd, och många tycker att den är fruktansvärd. Därför öppnar man burken utomhus, gärna under vatten eller i en hink. Den som vågar smaka äter fisken på tunnbröd med potatis, lök och gräddfil.

Traditionen är starkast i Norrland, särskilt längs Höga kusten. Säsongen börjar i augusti, och då bjuder många in till surströmmingsfest. Några älskar det, andra flyr så fort burken öppnas.`,
  q:[['Warum öffnet man die Dose draußen, gern unter Wasser?', ['Wegen des berüchtigten Geruchs', 'Weil es so Brauch an der Küste ist', 'Damit der Fisch frisch und kalt bleibt'], 'Därför öppnar man burken utomhus, gärna under vatten eller i en hink.'],
     ['Was zeigt eine gewölbte Dose?', ['Dass der Fisch darin noch gärt', 'Dass der Fisch verdorben ist', 'Dass die Dose zu warm gelagert wurde'], 'Under jäsningen bildas gaser, och därför kan burkarna bli runda och buckliga.'],
     ['Wie stehen die Schweden zum Surströmming?', ['Die Meinungen gehen weit auseinander', 'Fast alle essen ihn regelmäßig gern', 'Er ist überall im Land beliebt'], 'Några älskar det, andra flyr så fort burken öppnas.']],
  keep:[['Lukten är berömd, och många tycker att den är fruktansvärd.', 'Der Geruch ist berühmt, und viele finden ihn furchtbar.'],
        ['Några älskar det, andra flyr så fort burken öppnas.', 'Manche lieben es, andere fliehen, sobald die Dose geöffnet wird.']] },
{ id:'ishotellet', topic:'Reisen', level:'B1', title:'Ett hotell av is',
  body:`I Jukkasjärvi, inte långt från Kiruna, byggs ett hotell av is varje vinter. Isen tas från Torne älv på våren, sparas i kalla hallar och används när det blir kallt igen.

Konstnärer från hela världen formar rummen. Det finns sängar, stolar och lampor av is, och varje rum ser annorlunda ut. Inne är det runt minus fem grader. Gästerna sover i varma sovsäckar på renfällar.

På våren smälter hotellet och vattnet rinner tillbaka till älven. Sedan några år finns det också en del som är öppen hela året, med kylning som drivs av solenergi.`,
  q:[['Warum kann das Hotel jeden Winter neu entstehen?', ['Eis aus dem Fluss wird über den Sommer gelagert', 'Das Eis kommt aus großen Kühlhallen in Kiruna', 'Künstler gießen es aus Leitungswasser'], 'Isen tas från Torne älv på våren, sparas i kalla hallar och används när det blir kallt igen.'],
     ['Wie schläft man bei minus fünf Grad?', ['In Schlafsäcken auf Rentierfellen', 'In beheizten Holzbetten mit Wolldecken', 'In einem warmen Nebengebäude aus Holz'], 'Gästerna sover i varma sovsäckar på renfällar.'],
     ['Was ist am ganzjährigen Teil besonders?', ['Seine Kühlung läuft mit Sonnenenergie', 'Er besteht aus Glas statt aus Eis', 'Er liegt tief unter der Erde im Permafrost'], 'med kylning som drivs av solenergi']],
  keep:[['Inne är det runt minus fem grader.', 'Drinnen sind es etwa minus fünf Grad.'],
        ['Gästerna sover i varma sovsäckar på renfällar.', 'Die Gäste schlafen in warmen Schlafsäcken auf Rentierfellen.']] },
{ id:'foraldraledig', topic:'Gesellschaft', level:'B2', title:'Föräldraledighet',
  body:`I Sverige har föräldrar rätt till 480 dagar med föräldrapenning per barn. Dagarna kan delas mellan föräldrarna, men 90 dagar är reserverade för var och en av dem. Om en förälder inte tar sina dagar, försvinner de.

Systemet infördes 1974, och Sverige blev då det första landet i världen där även pappor kunde vara föräldralediga med ersättning. I dag är det vanligt att se pappor med barnvagn mitt på dagen. De kallas ibland lattepappor.

Ändå tar mammor fortfarande ut de flesta dagarna. Debatten handlar därför ofta om hur ledigheten ska delas mer jämnt.`,
  q:[['Wozu sind für jeden Elternteil 90 Tage reserviert?', ['Damit beide Eltern einen Teil nehmen', 'Damit der Staat dabei Geld spart', 'Damit Großeltern einen Teil übernehmen können'], 'men 90 dagar är reserverade för var och en av dem'],
     ['Was zeigt das Wort „lattepappor“?', ['Väter mit Kinderwagen sind Alltag', 'Väter in Elternzeit jobben in Cafés', 'Väter nehmen inzwischen die meisten Tage'], 'I dag är det vanligt att se pappor med barnvagn mitt på dagen.'],
     ['Worum geht es in der Debatte bis heute?', ['Mütter nehmen noch immer die meisten Tage', 'Väter bekommen weniger Geld als Mütter', 'Die 480 Tage reichen nicht aus'], 'Ändå tar mammor fortfarande ut de flesta dagarna.']],
  keep:[['Om en förälder inte tar sina dagar, försvinner de.', 'Wenn ein Elternteil seine Tage nicht nimmt, verfallen sie.'],
        ['I dag är det vanligt att se pappor med barnvagn mitt på dagen.', 'Heute sieht man oft Väter mit Kinderwagen mitten am Tag.']] },
{ id:'offentlighet', topic:'Politik', level:'B2', title:'Offentlighetsprincipen',
  body:`Redan 1766 fick Sverige en tryckfrihetsförordning, en av världens första lagar om pressfrihet. Den gav också alla rätt att läsa myndigheternas handlingar. Principen gäller fortfarande och kallas offentlighetsprincipen.

I praktiken betyder det att vem som helst kan vända sig till en kommun eller ett departement och begära ut brev, avtal eller mejl. Man behöver inte berätta vem man är eller varför man vill ha uppgifterna. Myndigheten får inte heller försöka ta reda på det. Handlingarna ska lämnas ut skyndsamt, ofta samma dag.

Det finns undantag. Uppgifter om någons hälsa, om försvaret eller om pågående brottsutredningar kan beläggas med sekretess. Men huvudregeln är öppenhet, och det är sekretessen som måste motiveras.

För journalister är principen ett viktigt verktyg. Många granskningar av slöseri och maktmissbruk har börjat med en enkel begäran om att få se ett dokument. Dessutom gäller meddelarfriheten: den som är anställd i offentlig sektor får i regel berätta för medierna om missförhållanden, och chefen får inte leta efter källan.

För utländska besökare kan det verka märkligt. För de flesta svenskar är det självklart att makten ska tåla insyn.`,
  q:[['Wer muss nach der Grundregel etwas begründen?', ['Die Behörde, die etwas geheim halten will', 'Wer ein Dokument einsehen möchte', 'Der Journalist, der darüber schreibt'], 'Men huvudregeln är öppenhet, och det är sekretessen som måste motiveras.'],
     ['Was schützt die meddelarfrihet?', ['Informanten aus Behörden', 'Journalisten bekommen jede Akte noch am selben Tag', 'Chefs müssen Missstände selbst melden'], 'den som är anställd i offentlig sektor får i regel berätta för medierna om missförhållanden, och chefen får inte leta efter källan'],
     ['Was ist für die meisten Schweden selbstverständlich?', ['Dass die Macht Einblick aushalten muss', 'Dass Behörden ihre Akten selbst auswählen', 'Dass auch Gesundheitsdaten öffentlich sind'], 'För de flesta svenskar är det självklart att makten ska tåla insyn.']],
  keep:[['Man behöver inte berätta vem man är eller varför man vill ha uppgifterna.', 'Man muss nicht sagen, wer man ist oder warum man die Angaben haben will.'],
        ['Men huvudregeln är öppenhet, och det är sekretessen som måste motiveras.', 'Aber die Grundregel ist Offenheit, und begründen muss man die Geheimhaltung.'],
        ['För de flesta svenskar är det självklart att makten ska tåla insyn.', 'Für die meisten Schweden ist es selbstverständlich, dass sich die Macht in die Karten schauen lassen muss.']] },
{ id:'grannenslon', topic:'Gesellschaft', level:'B2', title:'Grannens lön',
  body:`I många länder är lönen en privatsak. I Sverige har det länge varit annorlunda. Eftersom deklarationerna hamnar hos en myndighet, Skatteverket, räknas de som allmänna handlingar, och vem som helst har kunnat ringa och fråga vad en person tjänar.

Förr såldes till och med tjocka böcker, så kallade taxeringskalendrar, där man kunde slå upp grannar, kolleger och kändisar. I dag sköts det mesta av webbtjänster som Ratsit och Merinfo. Där kan man för en liten summa se inkomst, adress och ålder på nästan vem som helst. Tjänsterna har ett utgivningsbevis, och då gäller EU:s dataskyddsregler i stort sett inte.

Kritikerna tycker att det har gått för långt. Uppgifterna kan användas av bedragare, och den som blir hotad kan lättare hittas. Försvararna menar att öppenheten motverkar fusk och gör löneskillnader synliga.

Ett litet steg mot mer integritet togs 2024. Skatteverket bedömer sedan dess att inkomst av tjänst och inkomst av näringsverksamhet var för sig inte längre är offentliga, från och med inkomståret 2023. Den sammanlagda förvärvsinkomsten går däremot fortfarande att få fram.`,
  q:[['Warum konnte man das Einkommen anderer erfragen?', ['Steuererklärungen sind öffentliche Akten', 'Arbeitgeber mussten Löhne veröffentlichen', 'Ein altes Gesetz verlangt es ausdrücklich'], 'Eftersom deklarationerna hamnar hos en myndighet, Skatteverket, räknas de som allmänna handlingar'],
     ['Warum gilt der EU-Datenschutz für Ratsit kaum?', ['Sie haben eine Herausgeberbescheinigung', 'Sie haben ihren Sitz außerhalb der EU', 'Sie zeigen nur, was Nutzer freigeben'], 'Tjänsterna har ett utgivningsbevis, och då gäller EU:s dataskyddsregler i stort sett inte.'],
     ['Was änderte sich ab dem Einkommensjahr 2023?', ['Einzelne Einkommensarten sind nicht mehr öffentlich', 'Alle Einkommensangaben sind seitdem vollständig geheim', 'Ratsit und Merinfo wurden verboten'], 'Skatteverket bedömer sedan dess att inkomst av tjänst och inkomst av näringsverksamhet var för sig inte längre är offentliga']],
  keep:[['I många länder är lönen en privatsak.', 'In vielen Ländern ist das Gehalt Privatsache.'],
        ['Kritikerna tycker att det har gått för långt.', 'Die Kritiker finden, dass es zu weit gegangen ist.'],
        ['Försvararna menar att öppenheten motverkar fusk och gör löneskillnader synliga.', 'Die Befürworter meinen, dass die Offenheit Betrug entgegenwirkt und Lohnunterschiede sichtbar macht.']] },
{ id:'kiruna', topic:'Orte', level:'B2', title:'En stad som flyttar',
  body:`Kiruna, långt norr om polcirkeln, byggdes kring en järnmalmsgruva. Statliga LKAB bryter malmen djupt under jorden, i en av världens största underjordiska gruvor. Men ju längre ner man bryter, desto mer rör sig marken ovanför. Sprickor kryper närmare husen i den gamla stadskärnan.

Därför bestämdes det för drygt tjugo år sedan att en stor del av staden skulle flytta några kilometer österut. Ett nytt centrum med stadshus, torg och affärer har vuxit fram. Tusentals bostäder har rivits och ersatts, och LKAB står för en stor del av kostnaden.

Vissa byggnader var för värdefulla för att rivas. Den röda träkyrkan från 1912, som en gång röstades fram till Sveriges vackraste byggnad, lyftes upp på fjärrstyrda specialvagnar i augusti 2025. Under två dagar rullade den fem kilometer genom staden, en halv kilometer i timmen, medan folk stod längs vägen och SVT sände direkt.

Flytten väcker blandade känslor. Gruvan ger jobb och skatteintäkter, och utan den skulle Kiruna knappast finnas. Men många invånare sörjer kvarter där de har vuxit upp, och för samebyarna i området innebär nya gruvplaner mindre betesmark för renarna.`,
  q:[['Warum muss Kiruna umziehen?', ['Der Bergbau bringt den Boden in Bewegung', 'Die Stadt liegt in einem Überschwemmungsgebiet', 'Die Grube ist leer, LKAB baut woanders'], 'Men ju längre ner man bryter, desto mer rör sig marken ovanför.'],
     ['Wer bezahlt einen großen Teil des Umzugs?', ['Die Bergbaufirma LKAB', 'Die Stadt mit ihren Steuern', 'Die Bewohner über höhere Mieten'], 'LKAB står för en stor del av kostnaden'],
     ['Warum sind die Gefühle gemischt?', ['Die Grube sichert die Stadt, kostet aber Heimat', 'Die umgesetzte Kirche gefällt kaum jemandem', 'Die Samen bekommen dafür neues Weideland'], 'Gruvan ger jobb och skatteintäkter, och utan den skulle Kiruna knappast finnas.']],
  keep:[['Sprickor kryper närmare husen i den gamla stadskärnan.', 'Risse kriechen näher an die Häuser im alten Stadtkern heran.'],
        ['Vissa byggnader var för värdefulla för att rivas.', 'Manche Gebäude waren zu wertvoll, um sie abzureißen.'],
        ['Flytten väcker blandade känslor.', 'Der Umzug weckt gemischte Gefühle.']] },
{ id:'samer', topic:'Minderheiten', level:'C1', title:'Samernas rättigheter',
  body:`Samerna är Sveriges urfolk. De levde i Sápmi, som i dag sträcker sig över Norge, Sverige, Finland och Ryssland, långt innan det fanns några nationsgränser. Renskötseln är fortfarande en viktig del av kulturen, även om de flesta samer i dag har helt andra yrken.

Under 1900-talet förde staten en hård politik. Samiska barn skickades till nomadskolor, språket trycktes undan, och vid ett statligt institut för rasbiologi mätte forskare samers skallar. Sametinget, som är både ett folkvalt organ och en statlig myndighet, inrättades först 1993.

År 2020 kom en dom som fick stor betydelse. Högsta domstolen slog fast att Girjas sameby, och inte staten, har rätt att upplåta småviltsjakt och fiske på sitt område ovanför odlingsgränsen, alltså bestämma vem som får jaga och fiska där. Skälet var att samerna har använt marken sedan urminnes tider. Domen hyllades av många samer men väckte ilska hos en del jägare, och flera samer berättade efteråt om hot och trakasserier.

I september 2026 lämnade en sanningskommission sin slutrapport om statens politik mot samerna och dess följder. Kommissionen föreslår bland annat att staten ska be det samiska folket om ursäkt. Hur regeringen och riksdagen svarar är ännu inte avgjort.`,
  q:[['Was entschied das Oberste Gericht 2020?', ['Girjas, nicht der Staat, vergibt Jagd und Fischerei', 'Der Staat muss sich bei den Samen entschuldigen', 'Die Samen dürfen in ganz Schweden ohne Genehmigung jagen'], 'Högsta domstolen slog fast att Girjas sameby, och inte staten, har rätt att upplåta småviltsjakt och fiske på sitt område ovanför odlingsgränsen'],
     ['Was zeigt die Reaktion auf das Urteil?', ['Es spaltete: Jubel bei Samen, Wut bei Jägern', 'Fast alle Seiten begrüßten das Urteil am Ende', 'Die Regierung hob das Urteil kurz darauf wieder auf'], 'Domen hyllades av många samer men väckte ilska hos en del jägare'],
     ['Wie steht es um eine Entschuldigung des Staates?', ['Vorgeschlagen, aber noch nicht entschieden', 'Der König hat sie 2026 ausgesprochen', 'Das Parlament hat sie abgelehnt'], 'Hur regeringen och riksdagen svarar är ännu inte avgjort.']],
  keep:[['Samerna är Sveriges urfolk.', 'Die Samen sind Schwedens indigenes Volk.'],
        ['Under 1900-talet förde staten en hård politik.', 'Im 20. Jahrhundert verfolgte der Staat eine harte Politik.'],
        ['Skälet var att samerna har använt marken sedan urminnes tider.', 'Der Grund war, dass die Samen das Land seit unvordenklichen Zeiten genutzt haben.']] },
{ id:'friskolor', topic:'Bildung', level:'B2', title:'Skolor med vinst',
  body:`År 1992 genomförde regeringen Bildt en skolreform som har gjort Sverige ganska unikt. Sedan dess följer en skolpeng med varje elev, och familjen väljer skola. Pengarna går dit, oavsett om skolan drivs av kommunen, av en stiftelse eller av ett privat företag.

Det ovanliga är att aktiebolag får driva skolor och dela ut vinst till ägarna. Internationellt är det sällsynt att skattefinansierade skolor får gå med vinst. I Sverige är friskolorna avgiftsfria för familjerna, och den största skolkoncernen är börsnoterad.

Friskolorna har vuxit snabbt. Läsåret 2025/26 gick ungefär var sjätte grundskoleelev och nästan var tredje gymnasieelev i en fristående skola.

Anhängarna menar att valfriheten har gett fler alternativ och tvingat de kommunala skolorna att bli bättre. Kritikerna pekar på att vinstdrivande skolor ofta har färre behöriga lärare och att betygen har stigit snabbare än kunskaperna. De varnar också för att elever med välutbildade föräldrar samlas i vissa skolor, medan andra skolor får de tyngsta uppgifterna.

Forskningen ger inget entydigt svar, och frågan har delat riksdagen i årtionden.`,
  q:[['Was ist am schwedischen System international ungewöhnlich?', ['Schulen auf Steuerkosten dürfen Gewinn machen', 'Freie Schulen dürfen Schulgeld verlangen', 'Familien können die Schule frei wählen'], 'Internationellt är det sällsynt att skattefinansierade skolor får gå med vinst.'],
     ['Was spricht laut den Anhängern für das System?', ['Mehr Auswahl und Druck auf kommunale Schulen', 'Bessere Noten bei gleichem Wissen', 'Weniger Kosten für den Staat und die Familien'], 'Anhängarna menar att valfriheten har gett fler alternativ och tvingat de kommunala skolorna att bli bättre.'],
     ['Was sagt die Forschung?', ['Keine eindeutige Antwort', 'Freie Schulen sind klar besser', 'Kommunale Schulen schneiden klar besser ab'], 'Forskningen ger inget entydigt svar']],
  keep:[['Sedan dess följer en skolpeng med varje elev, och familjen väljer skola.', 'Seitdem bekommt jedes Kind einen Schulgutschein mit, und die Familie wählt die Schule.'],
        ['Friskolorna har vuxit snabbt.', 'Die freien Schulen sind schnell gewachsen.'],
        ['Forskningen ger inget entydigt svar, och frågan har delat riksdagen i årtionden.', 'Die Forschung gibt keine eindeutige Antwort, und die Frage spaltet den Reichstag seit Jahrzehnten.']] },
{ id:'nato', topic:'Politik', level:'B2', title:'Från alliansfrihet till Nato',
  body:`Sverige har inte varit i krig sedan 1814. Under den långa freden växte bilden av ett neutralt land fram, en medlare mellan öst och väst. Under kalla kriget samarbetade Sverige visserligen i hemlighet med västmakterna, men officiellt stod landet utanför alla allianser.

Efter Rysslands fullskaliga invasion av Ukraina i februari 2022 svängde opinionen snabbt. Socialdemokraterna, som länge hade sagt nej, ändrade ståndpunkt, och i maj samma år lämnade Sverige in sin ansökan. Turkiet och Ungern dröjde med att godkänna den, så det tog nästan två år. Den 7 mars 2024 blev Sverige Natos 32:a medlem.

Försvaret byggs nu upp igen. Värnplikten, som hade vilat sedan 2010, aktiverades på nytt 2017 och gäller både kvinnor och män. I november 2024 fick alla hushåll en broschyr om hur man förbereder sig för kris och krig, med råd om vatten, mat och radio.

Kritiker menar att Sverige har gett upp en roll som fredsmäklare. Anhängarna svarar att neutraliteten aldrig var så neutral som den såg ut och att ett litet land behöver allierade.`,
  q:[['Was sagen die Befürworter über die frühere Neutralität?', ['Sie war nie so neutral, wie sie aussah', 'Sie hat Schweden 200 Jahre Frieden gebracht', 'Sie war ein Vorbild für Europa'], 'Anhängarna svarar att neutraliteten aldrig var så neutral som den såg ut'],
     ['Warum drehte sich die Meinung 2022 so schnell?', ['Russland überfiel die Ukraine', 'Die Türkei drängte Schweden zum Beitritt', 'Die Wehrpflicht wurde wieder eingeführt'], 'Efter Rysslands fullskaliga invasion av Ukraina i februari 2022 svängde opinionen snabbt.'],
     ['Was tat Schweden schon im Kalten Krieg?', ['Heimlich mit dem Westen zusammenarbeiten', 'Offiziell einem Bündnis beitreten', 'Offen mit der Sowjetunion verhandeln'], 'Under kalla kriget samarbetade Sverige visserligen i hemlighet med västmakterna']],
  keep:[['Efter Rysslands fullskaliga invasion av Ukraina i februari 2022 svängde opinionen snabbt.', 'Nach Russlands Großangriff auf die Ukraine im Februar 2022 schlug die öffentliche Meinung schnell um.'],
        ['Försvaret byggs nu upp igen.', 'Die Verteidigung wird jetzt wieder aufgebaut.'],
        ['Kritiker menar att Sverige har gett upp en roll som fredsmäklare.', 'Kritiker meinen, Schweden habe eine Rolle als Friedensvermittler aufgegeben.']] },
{ id:'systembolaget', topic:'Alltag', level:'B2', title:'Systembolaget',
  body:`Den som vill köpa vin, sprit eller starköl i en svensk butik måste gå till Systembolaget. Det statliga bolaget har ensamrätt på att sälja alkohol till privatpersoner, och man måste vara 20 år för att handla där. Butikerna har begränsade öppettider och är stängda på söndagar.

Bakgrunden är en lång kamp mot supandet. År 1922 röstade svenskarna om ett totalförbud mot alkohol, och förbudet föll knappt: 51 procent röstade nej. I stället fortsatte man med motboken, som redan hade införts några år tidigare. Den gav varje köpare en personlig ranson av sprit, och gifta kvinnor fick sällan någon egen motbok. Systemet avskaffades först 1955.

När Sverige gick med i EU 1995 fick monopolet finnas kvar, eftersom det motiveras med folkhälsan. Butikerna får inte locka till köp: det finns inga extrapriser, och personalen ska be om legitimation om kunden ser ut att vara under 25.

Många utländska besökare tycker att reglerna är krångliga. Ändå är monopolet populärt. I mätningar vill en klar majoritet av svenskarna behålla det, delvis för att sortimentet är stort och personalen kunnig.`,
  q:[['Womit wird das Monopol begründet?', ['Mit der Volksgesundheit', 'Mit Einnahmen für den Staat', 'Mit dem Schutz kleiner Brauereien'], 'När Sverige gick med i EU 1995 fick monopolet finnas kvar, eftersom det motiveras med folkhälsan.'],
     ['Was zeigt die Abstimmung von 1922?', ['Das Land war in der Alkoholfrage gespalten', 'Eine knappe Mehrheit wollte ein Verbot', 'Alkohol war damals kaum ein Thema'], 'År 1922 röstade svenskarna om ett totalförbud mot alkohol, och förbudet föll knappt: 51 procent röstade nej.'],
     ['Was war an der Motbok ungerecht?', ['Verheiratete Frauen bekamen selten eine eigene', 'Sie galt nur in den großen Städten', 'Junge Männer bekamen die größte Ration überhaupt'], 'gifta kvinnor fick sällan någon egen motbok']],
  keep:[['Butikerna har begränsade öppettider och är stängda på söndagar.', 'Die Läden haben eingeschränkte Öffnungszeiten und sind sonntags geschlossen.'],
        ['Systemet avskaffades först 1955.', 'Das System wurde erst 1955 abgeschafft.'],
        ['Ändå är monopolet populärt.', 'Trotzdem ist das Monopol beliebt.']] },
{ id:'miljonprogrammet', topic:'Wohnen', level:'B2', title:'Miljonprogrammet',
  body:`I mitten av 1960-talet var bostadsbristen akut. Folk flyttade från landsbygden till städerna, och många bodde trångt i gamla lägenheter utan badrum. Riksdagen beslutade därför att en miljon bostäder skulle byggas på tio år, och mellan 1965 och 1974 blev det faktiskt drygt en miljon.

Bilden av miljonprogrammet domineras av grå betonghus i förorter som Rinkeby, Rosengård eller Hammarkullen. Men ungefär en tredjedel av bostäderna var villor och radhus. För sin tid var lägenheterna dessutom moderna, med rymliga kök, balkong och grönområden mellan husen.

Redan efter några år fick en del områden dåligt rykte. De som hade råd flyttade vidare, och lägenheterna gick till dem som hade svårast att få bostad någon annanstans, ofta nyanlända. I dag finns flera av områdena på polisens lista över utsatta områden, med hög arbetslöshet och problem med kriminella nätverk.

Samtidigt bor ungefär var fjärde invånare i Sverige i en bostad från de här åren, och många trivs. Husen behöver renoveras, men kraftiga hyreshöjningar efter renoveringar tvingar ibland ut de boende. Frågan är hur man rustar upp utan att driva bort dem som bor där.`,
  q:[['Warum wurde das Programm beschlossen?', ['Akute Wohnungsnot durch Zuzug in die Städte', 'Alte Häuser mussten Autobahnen weichen', 'Die Industrie brauchte neue Fabriken'], 'I mitten av 1960-talet var bostadsbristen akut.'],
     ['Was stimmt am Bild der grauen Betonvorstädte nicht ganz?', ['Etwa ein Drittel waren Villen und Reihenhäuser', 'Die meisten Häuser waren aus Holz', 'Fast alle Wohnungen entstanden in den alten Innenstädten'], 'Men ungefär en tredjedel av bostäderna var villor och radhus.'],
     ['Wie entstand der schlechte Ruf mancher Viertel?', ['Wer es sich leisten konnte, zog weg', 'Die Wohnungen waren von Anfang an veraltet', 'Die Polizei setzte sie auf eine Liste'], 'De som hade råd flyttade vidare']],
  keep:[['I mitten av 1960-talet var bostadsbristen akut.', 'Mitte der 1960er-Jahre war die Wohnungsnot akut.'],
        ['Redan efter några år fick en del områden dåligt rykte.', 'Schon nach wenigen Jahren bekamen manche Viertel einen schlechten Ruf.'],
        ['Frågan är hur man rustar upp utan att driva bort dem som bor där.', 'Die Frage ist, wie man saniert, ohne die Menschen zu vertreiben, die dort wohnen.']] },
{ id:'dagenh', topic:'Geschichte', level:'B2', title:'Dagen H',
  body:`Fram till hösten 1967 körde svenskarna på vänster sida av vägen, trots att grannländerna sedan länge hade högertrafik. De flesta bilar hade dessutom ratten till vänster, vilket gjorde omkörningar på smala landsvägar riskabla.

År 1955 fick folket säga sitt i en folkomröstning. Svaret var tydligt: nästan 83 procent röstade nej till högertrafik. Ändå beslutade riksdagen åtta år senare att byta sida. Omröstningen hade bara varit rådgivande.

Förberedelserna tog fyra år. Omkring 350 000 vägskyltar skulle flyttas eller bytas ut, korsningar byggas om och bussar förses med dörrar på höger sida. En stor informationskampanj nådde varenda hushåll, och tv ordnade till och med en tävling om den bästa låten om högertrafik.

Själva bytet skedde en söndagsmorgon, den 3 september. Mellan klockan ett och sex fick bara nödvändiga fordon köra. Tio minuter före fem skulle alla stanna, försiktigt byta körfält och stanna igen. Klockan fem prick rullade Sverige vidare på höger sida.

Under de följande veckorna sjönk antalet olyckor kraftigt, troligen för att alla körde ovanligt försiktigt. Effekten höll dock inte i sig. År 1969 var olyckstalen tillbaka på samma nivå som före omläggningen.`,
  q:[['Warum konnte der Reichstag trotz 83 Prozent Nein umstellen?', ['Die Abstimmung war nur beratend', 'Eine zweite Abstimmung ergab ein Ja', 'Die Nachbarländer verlangten es per Vertrag'], 'Omröstningen hade bara varit rådgivande.'],
     ['Was machte den Linksverkehr gefährlich?', ['Mit Lenkrad links war Überholen riskant', 'Busse hatten Türen auf der falschen Seite', 'Die Schilder standen auf der falschen Straßenseite'], 'De flesta bilar hade dessutom ratten till vänster, vilket gjorde omkörningar på smala landsvägar riskabla.'],
     ['Warum gab es zuerst weniger Unfälle?', ['Alle fuhren ungewöhnlich vorsichtig', 'Viele ließen das Auto ganz stehen', 'Es galt ein Tempolimit von 30'], 'troligen för att alla körde ovanligt försiktigt']],
  keep:[['Ändå beslutade riksdagen åtta år senare att byta sida.', 'Trotzdem beschloss der Reichstag acht Jahre später, die Seite zu wechseln.'],
        ['Klockan fem prick rullade Sverige vidare på höger sida.', 'Um Punkt fünf rollte Schweden auf der rechten Seite weiter.'],
        ['Effekten höll dock inte i sig.', 'Die Wirkung hielt allerdings nicht an.']] },
{ id:'kalleanka', topic:'Bräuche', level:'B2', title:'Kalle Anka klockan tre',
  body:`I Sverige firas julen på julafton, den 24 december, och mitt på eftermiddagen stannar landet. Klockan tre sätter sig miljontals människor framför tv:n för att se Kalle Anka och hans vänner önskar god jul, en timme med gamla Disneyfilmer som SVT har visat varje julafton sedan 1960.

Programmet består av korta tecknade filmer och klipp ur långfilmer som Askungen och Lady och Lufsen. Nästan allt är sig likt år efter år, och just det är poängen. Många kan replikerna utantill och skrattar på samma ställen som alltid.

Att traditionen slog rot har en enkel förklaring. När programmet började sändas fanns det bara en tv-kanal i Sverige, och tecknad film från USA var en sällsynthet. På 1970-talet kritiserades programmet för att vara reklam för ett amerikanskt storföretag, men när SVT ville ta bort det blev protesterna så kraftiga att planerna lades ner.

Under den timmen får larmcentralerna märkbart färre samtal, något som kallas Kalle Anka-effekten. Rekordet sattes 2020, då drygt 4,5 miljoner såg programmet. Sedan dess har siffrorna sjunkit, men 2025 tittade ändå nästan 3 miljoner, närmare var tredje svensk.`,
  q:[['Warum schlug die Tradition Wurzeln?', ['Ein einziger Sender, Trickfilme waren selten', 'Disney bezahlte SVT für die Sendezeit', 'Die Kirche empfahl die Sendung'], 'När programmet började sändas fanns det bara en tv-kanal i Sverige, och tecknad film från USA var en sällsynthet.'],
     ['Warum stört es niemanden, dass sich jedes Jahr alles wiederholt?', ['Gerade das Gleichbleibende ist der Reiz', 'Neue Filme wären zu teuer', 'SVT darf aus Lizenzgründen nichts ändern'], 'Nästan allt är sig likt år efter år, och just det är poängen.'],
     ['Was geschah, als SVT die Sendung streichen wollte?', ['Proteste stoppten den Plan', 'Sie lief ein Jahr lang auf einem anderen Sender', 'Man kürzte sie auf eine halbe Stunde'], 'när SVT ville ta bort det blev protesterna så kraftiga att planerna lades ner']],
  keep:[['Nästan allt är sig likt år efter år, och just det är poängen.', 'Fast alles bleibt Jahr für Jahr gleich, und genau darum geht es.'],
        ['Att traditionen slog rot har en enkel förklaring.', 'Dass die Tradition Wurzeln schlug, hat eine einfache Erklärung.'],
        ['Sedan dess har siffrorna sjunkit, men 2025 tittade ändå nästan 3 miljoner, närmare var tredje svensk.', 'Seitdem sind die Zahlen gesunken, aber 2025 sahen trotzdem fast 3 Millionen zu, beinahe jeder dritte Schwede.']] },
{ id:'studentflak', topic:'Bräuche', level:'B2', title:'Studentflaket',
  body:`I början av juni hör man dem långt innan man ser dem: lastbilar och traktorer med släp, fulla av sjungande ungdomar i vita mössor. Det är elever som just har tagit studenten, alltså gått ut gymnasiet, och som nu firar på ett studentflak.

Dagen börjar ofta med champagnefrukost. Sedan kommer utspringet: klassen rusar ut ur skolan, där släkt och vänner väntar med stora skyltar som visar studentens barnbild. Därefter kliver klassen upp på flaket, pyntat med ballonger och en banderoll med en skämtsam slogan, och åker runt i stan med hög musik.

Egentligen får man inte åka på ett flak, men för studentfiranden finns ett undantag med stränga villkor. Flaket får köra högst 20 kilometer i timmen och bara på vägar där hastighetsgränsen är högst 70. Räcket bör vara minst 110 centimeter högt, föraren ska ha fyllt 21 år och polisen ska meddelas i förväg.

Reglerna har vuxit fram efter flera olyckor där studenter har ramlat av och skadats, i enstaka fall dödligt. Polisen rekommenderar därför flakvärdar, personer som inte själva firar och som håller kontakt med föraren.

Under pandemin 2020 och 2021 var flaken förbjudna, och en del studenter protesterade. Sedan 2022 rullar de igen.`,
  q:[['Warum gelten so strenge Regeln?', ['Es gab Unfälle mit Verletzten und Toten', 'Anwohner beschwerten sich jahrelang über den Lärm', 'Die Pandemie brachte neue Gesetze'], 'Reglerna har vuxit fram efter flera olyckor där studenter har ramlat av och skadats, i enstaka fall dödligt.'],
     ['Wer ist ein „flakvärd“?', ['Wer nicht mitfeiert und den Fahrer erreicht', 'Der Lehrer, der die Klasse begleitet', 'Ein Polizist, der auf dem Flak mitfährt'], 'Polisen rekommenderar därför flakvärdar, personer som inte själva firar och som håller kontakt med föraren.'],
     ['Ist das Mitfahren auf einem Flak eigentlich erlaubt?', ['Nein, es gibt nur eine Ausnahme', 'Ja, auf allen Straßen bis Tempo 70', 'Ja, wenn die Polizei es vorher genehmigt'], 'Egentligen får man inte åka på ett flak, men för studentfiranden finns ett undantag med stränga villkor.']],
  keep:[['Dagen börjar ofta med champagnefrukost.', 'Der Tag beginnt oft mit einem Champagnerfrühstück.'],
        ['Egentligen får man inte åka på ett flak, men för studentfiranden finns ett undantag med stränga villkor.', 'Eigentlich darf man nicht auf einer Ladefläche mitfahren, aber für Abifeiern gibt es eine Ausnahme mit strengen Auflagen.'],
        ['Sedan 2022 rullar de igen.', 'Seit 2022 rollen sie wieder.']] },
{ id:'almedalen', topic:'Politik', level:'B2', title:'Almedalsveckan',
  body:`En julidag 1968 klev utbildningsministern Olof Palme upp på ett lastbilsflak i parken Almedalen i Visby, åtminstone enligt berättelsen, och talade till semesterfirare. Han tillbringade somrarna på Gotland, och mötet var improviserat. Ingen kunde ana att det var början på en av Sveriges största politiska traditioner.

I dag samlas politiker, myndigheter, företag, organisationer och journalister i Visby en vecka i slutet av juni. Varje riksdagsparti får en halv dag, och partiledarnas tal i parken sänds direkt i tv. Runt omkring pågår seminarier, debatter och mingel i den medeltida staden innanför ringmuren.

Veckan har vuxit kraftigt. År 1998 hölls sex seminarier, men före pandemin var det över 4 000 programpunkter. År 2026 genomfördes drygt 3 100 evenemang med omkring 1 800 arrangörer.

Alla är inte förtjusta. Kritiker menar att veckan har blivit en mässa för lobbyister och pr-byråer, och Skattebetalarnas förening har ifrågasatt att kommuner och myndigheter lägger skattepengar på resor till Gotland. Anhängarna svarar att det är unikt att vem som helst kan gå fram till en minister och ställa en fråga.

Traditionen har inte alltid varit självklar. Sommaren efter mordet på Palme 1986 kom bara två partier. Sedan dess har liknande veckor startats i Norge, Danmark och Estland.`,
  q:[['Wie sicher ist die Geschichte vom Anfang 1968?', ['So wird es erzählt, belegt ist es nicht', 'Ganz sicher, es gibt Fernsehbilder davon', 'Sicher, Palme sprach dort als Ministerpräsident'], 'åtminstone enligt berättelsen'],
     ['Was kritisiert der Steuerzahlerverband?', ['Steuergeld für Reisen von Behörden nach Gotland', 'Dass Lobbyisten den Ministern Geld anbieten', 'Dass die Parteien für ihre Reden Eintritt verlangen'], 'Skattebetalarnas förening har ifrågasatt att kommuner och myndigheter lägger skattepengar på resor till Gotland'],
     ['Was halten die Befürworter dagegen?', ['Jeder kann einen Minister direkt ansprechen', 'Die Woche bringt Gotland viele Touristen', 'Die Seminare sind alle kostenlos'], 'Anhängarna svarar att det är unikt att vem som helst kan gå fram till en minister och ställa en fråga.']],
  keep:[['Ingen kunde ana att det var början på en av Sveriges största politiska traditioner.', 'Niemand konnte ahnen, dass das der Anfang einer der größten politischen Traditionen Schwedens war.'],
        ['Alla är inte förtjusta.', 'Nicht alle sind begeistert.'],
        ['Traditionen har inte alltid varit självklar.', 'Die Tradition war nicht immer selbstverständlich.']] },
{ id:'vargen', topic:'Natur', level:'C1', title:'Vargen delar Sverige',
  body:`Få djur väcker så starka känslor i Sverige som vargen. I mitten av 1800-talet fanns den i nästan hela landet, men den förföljdes hårt, och när den fredades 1966 fanns bara en handfull kvar. I början av 1980-talet fick ett invandrat par valpar i Värmland. Nästan hela dagens stam härstammar från ett fåtal djur, och inaveln är ett av de största problemen.

Vintern 2025/26 räknades omkring 355 vargar i Sverige, de flesta i mellersta delen av landet. För många på landsbygden är det alldeles för många, eftersom vargar river får och dödar jakthundar. Andra ser vargen som en självklar del av naturen och menar att konflikterna kan minskas med stängsel och ersättning.

Politiskt handlar striden om ett tal, referensvärdet, alltså det minsta antal vargar som behövs för att stammen ska anses livskraftig. Tidigare låg det på 300. År 2025 sänkte regeringen det till 170, men EU-kommissionen menade att siffran saknade vetenskapligt stöd. Domstolarna stoppade därför all licensjakt vintern 2026.

I augusti 2026 höjde regeringen värdet till 220. I oktober beslutade länsstyrelserna att 72 vargar får fällas under vintern 2027, vilket skulle bli den näst största vargjakten hittills. Naturskyddsföreningen anser att jakten äventyrar stammens framtid. Jägareförbundet hade å sin sida kritiserat skarpt att förra vinterns jakt stoppades.`,
  q:[['Warum ist Inzucht ein großes Problem?', ['Fast alle stammen von wenigen Tieren ab', 'Die Wölfe leben alle in Värmland', 'Die Jagd trifft vor allem gesunde Tiere'], 'Nästan hela dagens stam härstammar från ett fåtal djur, och inaveln är ett av de största problemen.'],
     ['Worum dreht sich der politische Streit eigentlich?', ['Um die Mindestzahl für einen lebensfähigen Bestand', 'Um die Höhe der Entschädigung für gerissene Schafe', 'Um Zäune um alle Weiden auf dem Land'], 'Politiskt handlar striden om ett tal, referensvärdet, alltså det minsta antal vargar som behövs för att stammen ska anses livskraftig.'],
     ['Warum stoppten die Gerichte die Jagd im Winter 2026?', ['Der Wert 170 war nicht wissenschaftlich gestützt', 'Die EU hatte jede Wolfsjagd in Schweden grundsätzlich verboten', 'Es gab weniger als 300 Wölfe im ganzen Land'], 'men EU-kommissionen menade att siffran saknade vetenskapligt stöd']],
  keep:[['Få djur väcker så starka känslor i Sverige som vargen.', 'Kaum ein Tier weckt in Schweden so starke Gefühle wie der Wolf.'],
        ['Nästan hela dagens stam härstammar från ett fåtal djur, och inaveln är ett av de största problemen.', 'Fast der ganze heutige Bestand stammt von wenigen Tieren ab, und die Inzucht ist eines der größten Probleme.'],
        ['Tidigare låg det på 300.', 'Früher lag er bei 300.']] },
{ id:'vasaloppet', topic:'Sport', level:'B2', title:'Vasaloppet',
  body:`Vintern 1520–21 försökte den unge adelsmannen Gustav Eriksson få männen i Mora att resa sig mot den danske kungen. De vägrade, och han flydde på skidor västerut mot Norge. Kort därefter ångrade sig moraborna och skickade två skickliga skidlöpare, Engelbrekt och Lars, efter honom. Enligt berättelsen hann de upp honom i Sälen. Två år senare valdes han till kung och gick till historien som Gustav Vasa.

År 1922 föreslog en tidningsredaktör från Mora ett skidlopp till minne av flykten, och den 19 mars samma år stod 119 åkare på startlinjen. Av praktiska skäl gick loppet åt motsatt håll, från Sälen till Mora, och så är det fortfarande.

I dag räknas Vasaloppet som världens äldsta och största längdskidlopp. Den första söndagen i mars startar närmare 15 000 åkare samtidigt i Berga by utanför Sälen, och sträckan är 90 kilometer i klassisk stil. Över målportalen i Mora står loppets motto: I fäders spår för framtids segrar.

Kvinnorna fick vänta länge. År 1923 åkte Margit Nordin hela sträckan och hyllades i mål, men kort därefter förbjöds kvinnor att delta. Förbudet hävdes först 1981, och sedan 1997 koras även en officiell vinnare bland damerna.

Ingen har vunnit fler gånger än Nils Karlsson, känd som Mora-Nisse, med nio segrar.`,
  q:[['Warum führt das Rennen von Sälen nach Mora?', ['Aus praktischen Gründen, umgekehrt zur Flucht', 'Weil Gustav von Sälen nach Mora floh', 'Weil die Läufer aus Mora ihn bis nach Norwegen verfolgten'], 'Av praktiska skäl gick loppet åt motsatt håll, från Sälen till Mora, och så är det fortfarande.'],
     ['Warum schickten die Männer aus Mora Gustav Läufer hinterher?', ['Sie hatten es sich anders überlegt', 'Sie wollten ihn an die Dänen ausliefern', 'Der dänische König hatte es befohlen'], 'Kort därefter ångrade sig moraborna och skickade två skickliga skidlöpare, Engelbrekt och Lars, efter honom.'],
     ['Was zeigt die Geschichte der Frauen beim Vasaloppet?', ['Nach Nordins Lauf 1923 wurden Frauen ausgeschlossen', 'Frauen liefen von Anfang an mit eigener Wertung', 'Margit Nordin gewann 1923 das ganze Rennen'], 'År 1923 åkte Margit Nordin hela sträckan och hyllades i mål, men kort därefter förbjöds kvinnor att delta.']],
  keep:[['Enligt berättelsen hann de upp honom i Sälen.', 'Der Überlieferung nach holten sie ihn in Sälen ein.'],
        ['Kvinnorna fick vänta länge.', 'Die Frauen mussten lange warten.'],
        ['Förbudet hävdes först 1981, och sedan 1997 koras även en officiell vinnare bland damerna.', 'Das Verbot wurde erst 1981 aufgehoben, und seit 1997 wird auch eine offizielle Siegerin bei den Frauen gekürt.']] },
{ id:'alvamyrdal', topic:'Persönlichkeiten', level:'C1', title:'Alva Myrdal',
  body:`Alva Myrdal, född 1902 i Uppsala, hör till 1900-talets mest inflytelserika svenskar. Tillsammans med sin man, nationalekonomen Gunnar Myrdal, gav hon 1934 ut boken Kris i befolkningsfrågan. Födelsetalen sjönk, och paret menade att samhället måste ta ett större ansvar för barnfamiljerna, bland annat genom förskolor, så att kvinnor kunde förvärvsarbeta och ändå bilda familj. Boken satte frågan på den politiska dagordningen, och många av idéerna blev senare en del av välfärdsstaten.

Boken har också en mörk sida. Den förordade sterilisering av människor som ansågs olämpliga som föräldrar, en tanke som då hade brett stöd men som senare har fått hård kritik.

Efter andra världskriget gick Alva Myrdal ut i världen. År 1949 blev hon chef för en avdelning inom FN, som första kvinna på en så hög post, och därefter ledde hon Unescos samhällsvetenskapliga avdelning. Åren 1955–1961 var hon Sveriges ambassadör i Indien.

Hennes stora fråga blev nedrustningen. Från 1962 ledde hon den svenska delegationen vid förhandlingarna i Genève, och 1966–1973 var hon statsråd med ansvar för nedrustning. Hon kritiserade både USA och Sovjetunionen för kapprustningen. År 1982 fick hon Nobels fredspris tillsammans med mexikanen Alfonso García Robles.`,
  q:[['Warum forderten die Myrdals Vorschulen?', ['Damit Frauen arbeiten und Familien gründen konnten', 'Damit der Staat die Erziehung bestimmen konnte', 'Damit Kinder früher lesen lernten'], 'så att kvinnor kunde förvärvsarbeta och ändå bilda familj'],
     ['Wie sieht man ihre Forderung nach Sterilisierung heute?', ['Damals breit getragen, heute scharf kritisiert', 'Sie war schon damals ein Skandal', 'Sie gilt bis heute als vernünftige Gesundheitspolitik'], 'en tanke som då hade brett stöd men som senare har fått hård kritik'],
     ['Wen kritisierte sie wegen des Wettrüstens?', ['Die USA und die Sowjetunion', 'Vor allem die Sowjetunion und ihre Verbündeten', 'Nur die Atommächte in Westeuropa'], 'Hon kritiserade både USA och Sovjetunionen för kapprustningen.']],
  keep:[['Boken har också en mörk sida.', 'Das Buch hat auch eine dunkle Seite.'],
        ['Efter andra världskriget gick Alva Myrdal ut i världen.', 'Nach dem Zweiten Weltkrieg ging Alva Myrdal hinaus in die Welt.'],
        ['Hennes stora fråga blev nedrustningen.', 'Ihr großes Thema wurde die Abrüstung.']] },
{ id:'meankieli', topic:'Sprache', level:'C1', title:'Meänkieli – vårt språk',
  body:`I Tornedalen, längs älven som skiljer Sverige från Finland, talar många ett språk som de flesta svenskar aldrig har hört. Det heter meänkieli, vilket betyder vårt språk. Det är nära släkt med finskan men har tagit upp många ord från svenskan.

Länge kallades det finska eller tornedalsfinska. När staten byggde skolor i Tornedalen i slutet av 1800-talet blev svenska det enda undervisningsspråket, trots att de flesta barn talade finska. Många äldre har berättat att de fick skämmas för sitt modersmål, och i många familjer fördes språket inte vidare till barnen. Det finns till och med ett ord för den som inte talar sitt eget språk: ummikko.

År 2000 blev meänkieli ett av Sveriges fem nationella minoritetsspråk, tillsammans med samiska, finska, romani chib och jiddisch. Det ger bland annat rätt att använda språket hos myndigheter i vissa kommuner. Hur många som talar det vet ingen säkert, och uppskattningarna går kraftigt isär.

Hösten 2023 lämnade en sannings- och försoningskommission sin slutrapport, Som om vi aldrig funnits. Den beskriver hur statens försvenskningspolitik nedvärderade minoritetens språk och kultur, och föreslår bland annat en offentlig ursäkt.

För en bred publik blev Tornedalen känt genom Mikael Niemis roman Populärmusik från Vittula, som utspelar sig i Pajala och fick Augustpriset år 2000.`,
  q:[['Warum wurde die Sprache in vielen Familien nicht weitergegeben?', ['Die Schule ließ Kinder sich für sie schämen', 'Die Kinder sprachen lieber Finnisch', 'Der Staat hatte sie zu Hause ausdrücklich verboten'], 'Många äldre har berättat att de fick skämmas för sitt modersmål, och i många familjer fördes språket inte vidare till barnen.'],
     ['Was ist ein „ummikko“?', ['Wer seine eigene Sprache nicht spricht', 'Ein Lehrer, der im Tornedal nur Schwedisch unterrichtet', 'Jemand, der Finnisch und Schwedisch mischt'], 'Det finns till och med ett ord för den som inte talar sitt eget språk: ummikko.'],
     ['Wie viele sprechen Meänkieli?', ['Niemand weiß es, die Schätzungen gehen auseinander', 'Fast nur noch einige Hundert ältere Menschen', 'Mehr als alle anderen Minderheitensprachen'], 'Hur många som talar det vet ingen säkert, och uppskattningarna går kraftigt isär.']],
  keep:[['Länge kallades det finska eller tornedalsfinska.', 'Lange nannte man es Finnisch oder Tornedal-Finnisch.'],
        ['Det finns till och med ett ord för den som inte talar sitt eget språk: ummikko.', 'Es gibt sogar ein Wort für jemanden, der seine eigene Sprache nicht spricht: ummikko.'],
        ['Hur många som talar det vet ingen säkert, och uppskattningarna går kraftigt isär.', 'Wie viele es sprechen, weiß niemand genau, und die Schätzungen gehen weit auseinander.']] }
],
es:[
{ id:'espanavaciada', topic:'Gesellschaft', level:'B2', title:'La España vaciada',
  body:`En las últimas décadas, miles de pueblos del interior de España han ido perdiendo a sus habitantes. Los jóvenes se marchan a las ciudades en busca de trabajo, y en muchos lugares solo quedan personas mayores. En algunas comarcas viven menos de diez personas por kilómetro cuadrado.

Para describir este fenómeno se habla de la España vaciada. El término no es casual: sugiere que el campo no se ha quedado vacío por sí solo, sino que lo han ido dejando atrás la economía y la política.

Sin embargo, hay señales de cambio. Desde que se extendió el teletrabajo, algunas familias han decidido instalarse en pueblos donde la vivienda es barata y la vida más tranquila. Que esta tendencia se mantenga dependerá, sobre todo, de que lleguen la fibra óptica, los médicos y las escuelas.`,
  q:[['Was legt der Begriff „España vaciada“ nahe?', ['Wirtschaft und Politik haben das Land zurückgelassen', 'Die Menschen auf dem Land sind freiwillig gegangen', 'Das Land war schon immer dünn besiedelt'], 'sugiere que el campo no se ha quedado vacío por sí solo, sino que lo han ido dejando atrás la economía y la política'],
     ['Was bringt manche Familien zurück aufs Land?', ['Homeoffice und billiges Wohnen', 'Neue Fabriken und Jobs in den Dörfern', 'Staatliche Prämien für jeden Umzug'], 'Desde que se extendió el teletrabajo, algunas familias han decidido instalarse en pueblos donde la vivienda es barata y la vida más tranquila.'],
     ['Wovon hängt ab, ob der Trend anhält?', ['Von Internet, Ärzten und Schulen', 'Von noch billigeren Häusern', 'Von Jobs in der Landwirtschaft vor Ort'], 'Que esta tendencia se mantenga dependerá, sobre todo, de que lleguen la fibra óptica, los médicos y las escuelas.']],
  keep:[['Los jóvenes se marchan a las ciudades en busca de trabajo, y en muchos lugares solo quedan personas mayores.', 'Die Jungen ziehen auf der Suche nach Arbeit in die Städte, und an vielen Orten bleiben nur ältere Menschen.'],
        ['Que esta tendencia se mantenga dependerá, sobre todo, de que lleguen la fibra óptica, los médicos y las escuelas.', 'Ob dieser Trend anhält, hängt vor allem davon ab, dass Glasfaser, Ärzte und Schulen kommen.']] },
{ id:'lenguas', topic:'Sprache', level:'B2', title:'Las lenguas de España',
  body:`Aunque mucha gente piensa que en España solo se habla español, el país tiene varias lenguas oficiales. Además del castellano, el catalán, el gallego y el euskera son cooficiales en sus comunidades autónomas.

El euskera, la lengua del País Vasco, es un caso especial: no está emparentado con ninguna otra lengua conocida y ya se hablaba en la región mucho antes de que llegaran los romanos. Durante la dictadura de Franco, el uso público de estas lenguas estuvo muy limitado, por lo que muchas familias dejaron de transmitirlas a sus hijos.

Hoy, en cambio, se enseñan en las escuelas, y en Barcelona, Santiago o Bilbao es habitual que los carteles estén en dos idiomas. Para quien aprende español conviene saberlo: a veces la lengua de la calle no es la que uno espera.`,
  q:[['Welche verbreitete Annahme korrigiert der Text?', ['Dass in Spanien nur Spanisch gesprochen wird', 'Dass Baskisch mit Spanisch verwandt ist', 'Dass Katalanisch nur ein Dialekt des Spanischen ist'], 'Aunque mucha gente piensa que en España solo se habla español, el país tiene varias lenguas oficiales.'],
     ['Warum gaben viele Familien ihre Sprache nicht weiter?', ['Unter Franco war sie öffentlich kaum erlaubt', 'Die Kinder wollten lieber Englisch lernen', 'Sie galt als Sprache der Römer'], 'Durante la dictadura de Franco, el uso público de estas lenguas estuvo muy limitado, por lo que muchas familias dejaron de transmitirlas a sus hijos.'],
     ['Was sollte man als Spanischlernender in Barcelona oder Bilbao wissen?', ['Auf der Straße hört man oft eine andere Sprache', 'Dort sprechen die Menschen besonders langsam Spanisch', 'Schilder gibt es dort nur auf Spanisch und Englisch'], 'a veces la lengua de la calle no es la que uno espera']],
  keep:[['Aunque mucha gente piensa que en España solo se habla español, el país tiene varias lenguas oficiales.', 'Obwohl viele denken, dass in Spanien nur Spanisch gesprochen wird, hat das Land mehrere Amtssprachen.'],
        ['Hoy, en cambio, se enseñan en las escuelas, y en Barcelona, Santiago o Bilbao es habitual que los carteles estén en dos idiomas.', 'Heute dagegen werden sie in den Schulen unterrichtet, und in Barcelona, Santiago oder Bilbao sind Schilder meist zweisprachig.']] },
{ id:'siesta', topic:'Alltag', level:'A2', title:'La siesta',
  body:`Mucha gente cree que en España todo el mundo duerme la siesta. No es verdad. La mayoría de los españoles trabaja por la tarde y no tiene tiempo para dormir.

Lo que sí es típico es una pausa larga a mediodía. En muchos pueblos las tiendas cierran entre las dos y las cinco. La gente come tranquilamente, a veces con la familia, y la comida de mediodía es la más importante del día.

En verano, cuando hace mucho calor, una siesta corta es una buena idea. Algunos médicos dicen que veinte minutos son suficientes. Si duermes más, puedes despertarte cansado.`,
  q:[['Welches Klischee widerlegt der Text?', ['Dass alle Spanier Siesta halten', 'Dass Spanier spät zu Abend essen', 'Dass das Mittagessen die wichtigste Mahlzeit ist'], 'Mucha gente cree que en España todo el mundo duerme la siesta.'],
     ['Was ist tatsächlich typisch?', ['Eine lange Pause am Mittag', 'Mittagsschlaf für alle', 'Ein schnelles Essen im Stehen'], 'Lo que sí es típico es una pausa larga a mediodía.'],
     ['Warum reichen laut einigen Ärzten zwanzig Minuten?', ['Wer länger schläft, wacht oft müde auf', 'Sonst schläft man nachts schlecht', 'Dann öffnen die Geschäfte wieder'], 'Si duermes más, puedes despertarte cansado.']],
  keep:[['En muchos pueblos las tiendas cierran entre las dos y las cinco.', 'In vielen Dörfern schließen die Geschäfte zwischen zwei und fünf.'],
        ['Algunos médicos dicen que veinte minutos son suficientes.', 'Einige Ärzte sagen, dass zwanzig Minuten genügen.']] },
{ id:'castells', topic:'Kultur', level:'B1', title:'Los castells',
  body:`En Cataluña, en las fiestas de muchos pueblos, grupos de personas construyen torres humanas. Se llaman castells, que significa castillos en catalán.

Abajo, cientos de personas forman la pinya, una base fuerte que sostiene la torre. Encima suben los demás, de pie sobre los hombros de los otros. Cuanto más alto, más ligeros son. Arriba del todo sube un niño o una niña, que lleva casco y levanta la mano para saludar. En ese momento el castell está completo.

Esta tradición tiene más de doscientos años. Desde 2010 es Patrimonio Cultural Inmaterial de la Humanidad.`,
  q:[['Wer trägt den ganzen Turm?', ['Hunderte Menschen in der „pinya“', 'Die stärksten Männer ganz oben', 'Ein Gerüst aus Holz unter den Leuten'], 'Abajo, cientos de personas forman la pinya, una base fuerte que sostiene la torre.'],
     ['Wann ist ein castell vollständig?', ['Wenn das Kind oben die Hand hebt', 'Wenn alle wieder unten sind', 'Wenn die Musik aufhört'], 'En ese momento el castell está completo.'],
     ['Wie sind die Menschen im Turm verteilt?', ['Je höher, desto leichter', 'Die Kinder stehen unten', 'Je höher, desto stärker und schwerer'], 'Cuanto más alto, más ligeros son.']],
  keep:[['Cuanto más alto, más ligeros son.', 'Je höher, desto leichter sind sie.'],
        ['Esta tradición tiene más de doscientos años.', 'Diese Tradition ist über zweihundert Jahre alt.']] },
{ id:'camino', topic:'Reisen', level:'A2', title:'El Camino de Santiago',
  body:`Cada año, cientos de miles de personas caminan hacia Santiago de Compostela, una ciudad en Galicia, en el noroeste de España. Es el Camino de Santiago.

Hay muchos caminos diferentes. El más famoso, el Camino Francés, empieza en los Pirineos y tiene unos ochocientos kilómetros. Por la noche, los peregrinos duermen en albergues baratos.

Cada peregrino tiene una credencial, un pequeño pasaporte. En los albergues, bares e iglesias le ponen sellos. Quien camina por lo menos los últimos cien kilómetros recibe al final la Compostela, un certificado. Muchos dicen que lo más bonito no es la meta, sino la gente que conocen por el camino.`,
  q:[['Was ist für viele Pilger das Schönste am Weg?', ['Die Menschen, die man unterwegs trifft', 'Die Ankunft in der Kathedrale', 'Die Urkunde, die man am Ende in Santiago bekommt'], 'Muchos dicen que lo más bonito no es la meta, sino la gente que conocen por el camino.'],
     ['Wer bekommt die Compostela?', ['Wer mindestens die letzten 100 km geht', 'Wer den ganzen Camino Francés geht', 'Wer in allen Herbergen geschlafen hat'], 'Quien camina por lo menos los últimos cien kilómetros recibe al final la Compostela, un certificado.'],
     ['Wozu dient die „credencial“?', ['Für Stempel unterwegs', 'Als Eintrittskarte für Kirchen', 'Als Rabattkarte für Herbergen'], 'En los albergues, bares e iglesias le ponen sellos.']],
  keep:[['Hay muchos caminos diferentes.', 'Es gibt viele verschiedene Wege.'],
        ['Por la noche, los peregrinos duermen en albergues baratos.', 'Nachts schlafen die Pilger in günstigen Herbergen.']] },
{ id:'galapagos', topic:'Natur', level:'B1', title:'Las islas Galápagos',
  body:`Las islas Galápagos están en el océano Pacífico, a unos mil kilómetros de la costa de Ecuador. Son islas volcánicas, y algunas todavía tienen volcanes activos.

Muchos animales de las islas no existen en ningún otro lugar del mundo. Hay tortugas gigantes que pueden vivir más de cien años, iguanas que nadan en el mar y pájaros con patas azules. Como casi no tienen enemigos, muchos animales no tienen miedo de las personas.

En 1835 llegó Charles Darwin. Lo que observó allí le ayudó más tarde a desarrollar su teoría de la evolución. Hoy casi todo el archipiélago es parque nacional, y muchas zonas solo se pueden visitar con un guía.`,
  q:[['Warum haben viele Tiere keine Angst vor Menschen?', ['Sie haben kaum natürliche Feinde', 'Sie werden von den Führern gefüttert', 'Sie sind seit Darwin an Menschen gewöhnt'], 'Como casi no tienen enemigos, muchos animales no tienen miedo de las personas.'],
     ['Welche Rolle spielten die Inseln für Darwin?', ['Seine Beobachtungen halfen später bei seiner Theorie', 'Er entwickelte dort sofort seine ganze Theorie', 'Er entdeckte die Inseln als erster Europäer überhaupt'], 'Lo que observó allí le ayudó más tarde a desarrollar su teoría de la evolución.'],
     ['Was macht die Tierwelt besonders?', ['Viele Arten gibt es nirgendwo sonst', 'Alle Tiere stammen aus Ecuador', 'Die Tiere sind alle sehr klein'], 'Muchos animales de las islas no existen en ningún otro lugar del mundo.']],
  keep:[['Muchos animales de las islas no existen en ningún otro lugar del mundo.', 'Viele Tiere der Inseln gibt es nirgendwo sonst auf der Welt.'],
        ['En 1835 llegó Charles Darwin.', '1835 kam Charles Darwin.']] },
{ id:'machupicchu', topic:'Geschichte', level:'B1', title:'Machu Picchu',
  body:`Machu Picchu es una ciudad inca construida en el siglo quince en las montañas de Perú, a unos dos mil cuatrocientos metros de altura. Los incas la construyeron con piedras tan bien cortadas que entre ellas no cabe ni un cuchillo.

Cuando llegaron los españoles, la ciudad ya estaba abandonada, y nunca la encontraron. Por eso se conservó tan bien. En 1911 el explorador estadounidense Hiram Bingham la dio a conocer al mundo, aunque los campesinos de la zona siempre supieron que estaba allí.

Hoy es Patrimonio de la Humanidad y una de las ruinas más visitadas de América. Para protegerla, el número de visitantes por día está limitado.`,
  q:[['Warum blieb die Stadt so gut erhalten?', ['Die Spanier haben sie nie gefunden', 'Sie wurde 1911 restauriert', 'Die Steine waren mit Mörtel verbunden'], 'Cuando llegaron los españoles, la ciudad ya estaba abandonada, y nunca la encontraron.'],
     ['Was ist an der „Entdeckung“ von 1911 zu relativieren?', ['Die Bauern der Gegend kannten sie schon immer', 'Bingham fand nur einen Teil der Stadt', 'Die Spanier hatten sie schon beschrieben'], 'aunque los campesinos de la zona siempre supieron que estaba allí'],
     ['Wie genau bauten die Inkas?', ['Kein Messer passt zwischen die Steine', 'Sie bauten nur mit Holz und viel Lehm', 'Sie nutzten Eisenwerkzeuge der Spanier'], 'entre ellas no cabe ni un cuchillo']],
  keep:[['Cuando llegaron los españoles, la ciudad ya estaba abandonada, y nunca la encontraron.', 'Als die Spanier kamen, war die Stadt schon verlassen, und sie fanden sie nie.'],
        ['Por eso se conservó tan bien.', 'Deshalb blieb sie so gut erhalten.']] },
{ id:'muertos', topic:'Kultur', level:'A2', title:'El Día de Muertos',
  body:`En México, el 1 y el 2 de noviembre se celebra el Día de Muertos. No es un día triste. Las familias recuerdan a las personas que han muerto y creen que esos días vuelven a visitarlas.

En casa preparan una ofrenda, una especie de altar con fotos, velas y flores naranjas de cempasúchil. También ponen la comida favorita de los muertos y el pan de muerto, un pan dulce que solo se hace en esta época.

Muchas familias pasan la noche en el cementerio. Limpian las tumbas, las decoran con flores, comen juntos y a veces hay música. Las calaveras de azúcar, de muchos colores, son uno de los símbolos más conocidos de la fiesta.`,
  q:[['Wie ist die Stimmung an diesen Tagen?', ['Nicht traurig: Man erinnert sich gemeinsam', 'Still und ernst, wie bei einer Beerdigung', 'Ausgelassen, mit Masken und Umzügen'], 'No es un día triste.'],
     ['Was glauben die Familien über diese Tage?', ['Die Toten kommen zu Besuch', 'Die Toten bringen Glück für das Jahr', 'Man darf nicht auf den Friedhof gehen'], 'creen que esos días vuelven a visitarlas'],
     ['Was stellt man auf die ofrenda?', ['Fotos, Kerzen, Blumen und Lieblingsessen', 'Nur Blumen und brennende Kerzen', 'Briefe an die Toten und Geschenke für Kinder'], 'También ponen la comida favorita de los muertos y el pan de muerto']],
  keep:[['No es un día triste.', 'Es ist kein trauriger Tag.'],
        ['Muchas familias pasan la noche en el cementerio.', 'Viele Familien verbringen die Nacht auf dem Friedhof.']] },
{ id:'tomatina', topic:'Kurioses', level:'A2', title:'La Tomatina',
  body:`Cada año, el último miércoles de agosto, el pueblo de Buñol, cerca de Valencia, se pone rojo. Es la Tomatina, una batalla de tomates.

Llegan a la plaza camiones llenos de tomates maduros, y durante una hora miles de personas se los tiran unos a otros. Las reglas son pocas: hay que aplastar los tomates antes de tirarlos, para no hacer daño, y no se puede romper la ropa de otros.

Cuando termina la batalla, las calles están cubiertas de una salsa roja. Los bomberos limpian todo con agua, y los participantes se lavan en duchas o en el río. Nadie sabe exactamente cómo empezó, pero la primera Tomatina fue en 1945.`,
  q:[['Warum zerdrückt man die Tomaten vor dem Werfen?', ['Damit sich niemand verletzt', 'Damit sie besser und weiter fliegen', 'Damit die Straßen leichter sauber werden'], 'hay que aplastar los tomates antes de tirarlos, para no hacer daño'],
     ['Was weiß man über den Ursprung?', ['Kaum etwas, nur das erste Jahr 1945', 'Sie geht auf ein Erntefest zurück', 'Sie erinnert an eine alte Schlacht'], 'Nadie sabe exactamente cómo empezó, pero la primera Tomatina fue en 1945.'],
     ['Was passiert nach der Schlacht?', ['Die Feuerwehr spritzt alles ab', 'Die Reste werden zu Soße verkocht', 'Jeder räumt seine Straße auf'], 'Los bomberos limpian todo con agua']],
  keep:[['Cuando termina la batalla, las calles están cubiertas de una salsa roja.', 'Wenn die Schlacht vorbei ist, sind die Straßen mit einer roten Soße bedeckt.'],
        ['Nadie sabe exactamente cómo empezó, pero la primera Tomatina fue en 1945.', 'Niemand weiß genau, wie es anfing, aber die erste Tomatina war 1945.']] },
{ id:'hora', topic:'Alltag', level:'B2', title:'La hora equivocada',
  body:`Si se mira un mapa, España queda en la misma franja de longitud que el Reino Unido y Portugal. El meridiano de Greenwich incluso atraviesa el este del país. Sin embargo, sus relojes marcan la misma hora que Berlín o Varsovia.

El cambio tiene fecha exacta. La noche del 16 de marzo de 1940, a las once, los relojes saltaron directamente a medianoche. Suele contarse como un gesto de Franco hacia la Alemania nazi, aunque varios países de Europa occidental también adelantaron sus relojes durante la guerra y tampoco volvieron atrás. Canarias, en cambio, va una hora por detrás, y de ahí la famosa frase de la radio: «una hora menos en Canarias».

La consecuencia es que el sol sale y se pone tarde. En Galicia, en pleno verano, todavía hay luz pasadas las diez de la noche. Muchos expertos relacionan este desfase con los horarios españoles: se come a las dos, se cena a las diez y, según varios estudios, se duerme menos que en otros países europeos. Otros recuerdan que esos horarios tienen también otras raíces, como las largas jornadas partidas de la posguerra.

Volver a la hora de Greenwich se ha propuesto varias veces, pero el cambio nunca ha llegado. Al final, cambiar la hora es fácil; cambiar las costumbres, no tanto.`,
  q:[['Was ist an Spaniens Uhrzeit merkwürdig?', ['Es liegt westlich, hat aber die Zeit Berlins', 'Es stellt die Uhr im Sommer nicht um', 'Jede Region hat ihre eigene Uhrzeit'], 'Sin embargo, sus relojes marcan la misma hora que Berlín o Varsovia.'],
     ['Wie sieht der Text die Erzählung von Francos Geste an Hitler?', ['Sie greift zu kurz, andere Länder taten es auch', 'Sie ist durch Briefe Francos belegt', 'Sie wurde 1940 im Radio verkündet und so begründet'], 'aunque varios países de Europa occidental también adelantaron sus relojes durante la guerra y tampoco volvieron atrás'],
     ['Warum ist die Rückkehr zur Greenwich-Zeit so schwer?', ['Die Gewohnheiten ändern sich nicht so leicht', 'Die EU verbietet Spanien eine eigene Zeitzone', 'Die Kanaren müssten dann ganze zwei Stunden zurück'], 'Al final, cambiar la hora es fácil; cambiar las costumbres, no tanto.']],
  keep:[['Sin embargo, sus relojes marcan la misma hora que Berlín o Varsovia.', 'Dennoch zeigen seine Uhren dieselbe Zeit wie in Berlin oder Warschau.'],
        ['La consecuencia es que el sol sale y se pone tarde.', 'Die Folge ist, dass die Sonne spät auf- und untergeht.'],
        ['Al final, cambiar la hora es fácil; cambiar las costumbres, no tanto.', 'Letztlich ist es leicht, die Uhrzeit zu ändern; die Gewohnheiten zu ändern, weniger.']] },
{ id:'memoria', topic:'Geschichte', level:'C1', title:'La memoria que divide',
  body:`Durante décadas, el Valle de los Caídos, en la sierra, a unos cincuenta kilómetros de Madrid, fue la tumba de Francisco Franco. El monumento se construyó en parte con el trabajo de presos políticos, y en sus criptas reposan además más de treinta mil víctimas de la guerra civil, de ambos bandos, muchas trasladadas allí sin permiso de sus familias.

Tras la muerte de Franco en 1975, la Transición apostó por mirar hacia delante. La Ley de Amnistía de 1977 liberó a presos políticos, pero también impidió juzgar los crímenes del régimen. Muchos lo llaman el pacto del olvido.

Las cosas empezaron a cambiar en el siglo XXI. Asociaciones de familiares abrieron fosas comunes con voluntarios, porque decenas de miles de personas siguen desaparecidas. En octubre de 2019, el Gobierno de Pedro Sánchez exhumó a Franco y lo trasladó a un cementerio de El Pardo. La Ley de Memoria Democrática de 2022 rebautizó el lugar como Valle de Cuelgamuros y convirtió en tarea del Estado la búsqueda de los desaparecidos.

Para sus defensores, se trata de justicia y de dignidad para las víctimas. El Partido Popular y Vox la consideran una ley que reabre heridas y divide a los españoles, y han prometido derogarla. Mientras tanto, los forenses ya han sacado cientos de cuerpos de las criptas del valle.`,
  q:[['Warum ist der Ort für viele Familien schmerzhaft?', ['Angehörige wurden ohne Erlaubnis dorthin gebracht', 'Dort liegen nur Soldaten von Francos Seite', 'Der Ort ist für Besucher ganz gesperrt'], 'muchas trasladadas allí sin permiso de sus familias'],
     ['Was hatte das Amnestiegesetz von 1977 auch zur Folge?', ['Die Verbrechen des Regimes blieben ungesühnt', 'Nur die Gefangenen Francos kamen frei', 'Die Täter des Regimes kamen alle vor ein Sondergericht'], 'La Ley de Amnistía de 1977 liberó a presos políticos, pero también impidió juzgar los crímenes del régimen.'],
     ['Was werfen PP und Vox dem Gesetz vor?', ['Es reiße Wunden auf und spalte', 'Es gehe zu milde mit den Tätern um', 'Es koste den Staat zu viel Geld'], 'El Partido Popular y Vox la consideran una ley que reabre heridas y divide a los españoles']],
  keep:[['Tras la muerte de Franco en 1975, la Transición apostó por mirar hacia delante.', 'Nach Francos Tod 1975 setzte die Transición darauf, nach vorn zu schauen.'],
        ['Las cosas empezaron a cambiar en el siglo XXI.', 'Im 21. Jahrhundert begann sich etwas zu ändern.'],
        ['Para sus defensores, se trata de justicia y de dignidad para las víctimas.', 'Für die Befürworter geht es um Gerechtigkeit und Würde für die Opfer.']] },
{ id:'marmenor', topic:'Umwelt', level:'B2', title:'Una laguna con derechos',
  body:`El Mar Menor, en Murcia, es la mayor laguna salada de Europa. Una estrecha franja de arena, La Manga, la separa del Mediterráneo. Durante décadas fue un paraíso para bañistas y familias.

Pero el agua se fue enfermando. Los fertilizantes de la agricultura intensiva del Campo de Cartagena llegaban a la laguna y alimentaban algas que dejaban el fondo sin oxígeno. En 2016 el agua se volvió verde y turbia, y en 2019 y 2021 aparecieron toneladas de peces muertos en las playas.

Entonces una profesora de Filosofía del Derecho, Teresa Vicente, propuso algo inédito: darle a la laguna personalidad jurídica, como si fuera una persona. Más de 600.000 ciudadanos firmaron la iniciativa popular, y en 2022 las Cortes la aprobaron con el apoyo de todos los grupos salvo Vox. Así, el Mar Menor se convirtió en el primer ecosistema de Europa con derechos propios: a existir, a evolucionar de forma natural y a ser protegido y restaurado.

En la práctica, cualquier ciudadano puede ahora defender la laguna ante los tribunales en su nombre. En 2024 el Tribunal Constitucional confirmó la ley. Los agricultores temen nuevas restricciones y critican que se les culpe solo a ellos. Lo que nadie discute es que el Mar Menor necesitará años para recuperarse.`,
  q:[['Wie schadete die Landwirtschaft der Lagune?', ['Dünger ließ Algen wachsen, die den Sauerstoff nahmen', 'Bauern pumpten zu viel Wasser aus der Lagune', 'Pestizide vergifteten die Fische direkt'], 'Los fertilizantes de la agricultura intensiva del Campo de Cartagena llegaban a la laguna y alimentaban algas que dejaban el fondo sin oxígeno.'],
     ['Was war an Teresa Vicentes Idee neu?', ['Ein Ökosystem erhält eigene Rechte', 'Bürger dürfen über Gesetze abstimmen', 'Bauern müssen künftig für alle Schäden zahlen'], 'darle a la laguna personalidad jurídica, como si fuera una persona'],
     ['Was kritisieren die Landwirte?', ['Dass man nur ihnen die Schuld gibt', 'Dass Touristen nicht zahlen', 'Dass das Gesetz ohne jede Abstimmung durchkam'], 'Los agricultores temen nuevas restricciones y critican que se les culpe solo a ellos.']],
  keep:[['Durante décadas fue un paraíso para bañistas y familias.', 'Jahrzehntelang war sie ein Paradies für Badegäste und Familien.'],
        ['Pero el agua se fue enfermando.', 'Aber das Wasser wurde nach und nach krank.'],
        ['Lo que nadie discute es que el Mar Menor necesitará años para recuperarse.', 'Unbestritten ist, dass das Mar Menor Jahre brauchen wird, um sich zu erholen.']] },
{ id:'once', topic:'Gesellschaft', level:'B2', title:'La ONCE',
  body:`En muchas calles españolas hay un pequeño quiosco donde se venden los cupones de la ONCE, la Organización Nacional de Ciegos Españoles. Detrás de esta lotería hay una historia poco común.

La ONCE nació el 13 de diciembre de 1938, día de Santa Lucía, patrona de los ciegos, en plena guerra civil. Un grupo de personas ciegas rechazó una pensión y prefirió unir las pequeñas rifas que muchos ya vendían para ganarse la vida. Pocos meses después empezó a venderse el cupón.

Desde entonces, la lotería financia casi todo lo que hace la organización: escuelas, perros guía, libros en braille y apoyo para encontrar trabajo. Muchos vendedores son personas ciegas o con otra discapacidad, y para ellos el quiosco es un empleo estable.

Con los años, la ONCE amplió su labor a todas las personas con discapacidad. En 1988 creó una fundación, y hoy el grupo, que tiene también empresas de lavandería, hoteles y limpieza, emplea a más de 70.000 personas, la mayoría con alguna discapacidad.

Algunos critican que una organización social dependa del juego. La ONCE responde que su lotería es pública y está regulada, y que todo el beneficio vuelve a la sociedad.`,
  q:[['Was ist an der Gründung der ONCE ungewöhnlich?', ['Blinde wollten lieber verkaufen als eine Rente', 'Sie entstand erst nach dem Bürgerkrieg', 'Eine Kirche gründete sie zu Santa Lucía'], 'Un grupo de personas ciegas rechazó una pensión y prefirió unir las pequeñas rifas que muchos ya vendían para ganarse la vida.'],
     ['Was bedeutet der Kiosk für viele Verkäufer?', ['Eine feste Stelle', 'Einen Nebenjob am Wochenende', 'Eine Spende der Organisation'], 'para ellos el quiosco es un empleo estable'],
     ['Wie antwortet die ONCE auf Kritik am Glücksspiel?', ['Die Lotterie ist öffentlich, der Gewinn geht zurück', 'Ohne Lotterie gäbe es keine Blindenhunde', 'Die Kunden spielen nur um sehr kleine Beträge, ohne Risiko'], 'La ONCE responde que su lotería es pública y está regulada, y que todo el beneficio vuelve a la sociedad.']],
  keep:[['Detrás de esta lotería hay una historia poco común.', 'Hinter dieser Lotterie steckt eine ungewöhnliche Geschichte.'],
        ['Muchos vendedores son personas ciegas o con otra discapacidad, y para ellos el quiosco es un empleo estable.', 'Viele Verkäufer sind blind oder haben eine andere Behinderung, und für sie ist der Kiosk eine feste Stelle.'],
        ['Algunos critican que una organización social dependa del juego.', 'Manche kritisieren, dass eine soziale Organisation vom Glücksspiel abhängt.']] },
{ id:'chile', topic:'Politik', level:'C1', title:'Chile y sus dos constituciones fallidas',
  body:`En octubre de 2019, el Gobierno chileno subió treinta pesos el billete de metro en Santiago. Los estudiantes empezaron a saltarse los torniquetes, y en pocos días el país vivió las mayores protestas desde el fin de la dictadura. El lema lo resumía todo: «No son treinta pesos, son treinta años».

Las protestas apuntaban a la desigualdad, a las pensiones privadas y a una Constitución redactada en 1980, bajo Pinochet, aunque reformada muchas veces. Para calmar la crisis, los partidos acordaron abrir un proceso constituyente. En 2020, casi el 80 % votó a favor de escribir una nueva Constitución.

Una convención elegida, paritaria y con escaños reservados para los pueblos indígenas, redactó un texto muy progresista. En septiembre de 2022, con voto obligatorio, el 62 % lo rechazó. Sus críticos lo veían demasiado largo y radical; sus defensores culparon a las campañas de desinformación.

Se intentó de nuevo, esta vez con un consejo dominado por la derecha. En diciembre de 2023, el 56 % rechazó también esa propuesta. Chile sigue, por tanto, con la Constitución de 1980. Muchos chilenos hablan hoy de cansancio constitucional.`,
  q:[['Was meint „No son treinta pesos, son treinta años“?', ['Es ging um viel mehr als den Fahrpreis', 'Die Metro hatte den Preis seit dreißig Jahren nie erhöht', 'Der Fahrpreis war in dreißig Jahren verdoppelt worden'], '«No son treinta pesos, son treinta años»'],
     ['Warum scheiterte der erste Entwurf laut seinen Kritikern?', ['Er war zu lang und zu radikal', 'Er war zu konservativ', 'Er hätte die Rechte der Indigenen beschnitten'], 'Sus críticos lo veían demasiado largo y radical'],
     ['Was ist die Ironie des Ergebnisses?', ['Es gilt weiter die Verfassung aus Pinochets Zeit', 'Chile hat jetzt zwei Verfassungen zugleich', 'Die Rechte bekam ihren Entwurf durch'], 'Chile sigue, por tanto, con la Constitución de 1980.']],
  keep:[['El lema lo resumía todo: «No son treinta pesos, son treinta años».', 'Der Slogan fasste alles zusammen: „Es geht nicht um dreißig Pesos, sondern um dreißig Jahre.“'],
        ['Se intentó de nuevo, esta vez con un consejo dominado por la derecha.', 'Man versuchte es erneut, diesmal mit einem von der Rechten dominierten Rat.'],
        ['Muchos chilenos hablan hoy de cansancio constitucional.', 'Viele Chilenen sprechen heute von Verfassungsmüdigkeit.']] },
{ id:'uruguay', topic:'Gesellschaft', level:'B2', title:'Cannabis en la farmacia',
  body:`En diciembre de 2013, Uruguay se convirtió en el primer país del mundo en regular por ley todo el mercado del cannabis, desde el cultivo hasta la venta. La ley se aprobó bajo el Gobierno de José Mujica, conocido por su vida austera. El argumento era sencillo: si el Estado controla el mercado, se lo quita a los narcotraficantes.

La ley ofrece tres caminos. Se pueden cultivar unas pocas plantas en casa, entrar en un club cannábico o comprar en una farmacia. En todos los casos hay que ser ciudadano o residente y estar inscrito en un registro estatal. Los turistas, por tanto, no pueden comprar.

La venta en farmacias empezó en julio de 2017. Cada persona puede comprar como máximo diez gramos por semana y cuarenta al mes, y la compra se confirma con la huella dactilar. El precio lo fija el Estado.

Al principio hubo un problema inesperado: varios bancos amenazaron con cerrar las cuentas de las farmacias por miedo a las normas de Estados Unidos, y algunas dejaron de vender. Hoy el sistema funciona, aunque son pocas las farmacias que participan. Los críticos señalan que el consumo no ha bajado; los defensores, que el mercado legal ha quitado clientes a los traficantes.`,
  q:[['Mit welcher Logik begründete man das Gesetz?', ['Kontrolliert der Staat den Markt, verlieren Dealer ihn', 'Cannabis ist harmloser als Alkohol und Tabak', 'Der Verkauf sollte Touristen ins Land holen'], 'si el Estado controla el mercado, se lo quita a los narcotraficantes'],
     ['Warum dürfen Touristen nicht kaufen?', ['Man muss Bürger oder Einwohner und registriert sein', 'Die USA haben es Uruguay vertraglich verboten', 'Touristen dürfen nur in Clubs kaufen, nicht in Apotheken'], 'En todos los casos hay que ser ciudadano o residente y estar inscrito en un registro estatal.'],
     ['Was zeigt das Problem mit den Banken?', ['Auch US-Regeln wirkten in Uruguay', 'Die Apotheken verdienten zu wenig daran', 'Die Banken wollten selbst Cannabis verkaufen'], 'varios bancos amenazaron con cerrar las cuentas de las farmacias por miedo a las normas de Estados Unidos']],
  keep:[['La ley ofrece tres caminos.', 'Das Gesetz bietet drei Wege.'],
        ['Los turistas, por tanto, no pueden comprar.', 'Touristen können also nicht kaufen.'],
        ['El precio lo fija el Estado.', 'Den Preis legt der Staat fest.']] },
{ id:'bolivia', topic:'Sprache', level:'B2', title:'Un Estado plurinacional',
  body:`Desde 2009, el nombre oficial de Bolivia es Estado Plurinacional de Bolivia. La nueva Constitución, aprobada en referéndum durante el primer Gobierno de Evo Morales, el primer presidente indígena del país, reconoce que en Bolivia conviven muchas naciones.

Su artículo quinto declara oficiales el castellano y las lenguas de 36 pueblos indígenas, desde el aimara y el quechua hasta idiomas que hablan solo unos cientos de personas. El Gobierno central y los departamentales deben usar al menos dos lenguas oficiales, y para trabajar en la administración pública se exige, en teoría, hablar dos de ellas.

También los símbolos cambiaron. Junto a la bandera roja, amarilla y verde, la wiphala, una bandera de cuadros de colores de los pueblos andinos, es ahora símbolo del Estado. La Constitución reconoce además la justicia indígena, que las comunidades aplican según sus propias normas.

Para muchos indígenas, que durante siglos fueron excluidos, fue un reconocimiento histórico. Sus críticos, sobre todo en las tierras bajas del oriente, vieron en el cambio un proyecto político del partido de Morales. En la práctica, el castellano sigue dominando en las escuelas, los tribunales y los medios.`,
  q:[['Was drückt der Name „Estado Plurinacional“ aus?', ['In Bolivien leben viele Nationen zusammen', 'Bolivien besteht aus mehreren Staaten', 'Bolivien gehört zu einem Staatenbund der Anden'], 'reconoce que en Bolivia conviven muchas naciones'],
     ['Was sehen Kritiker im Osten in der Reform?', ['Ein politisches Projekt von Morales’ Partei', 'Einen Schritt zur Unabhängigkeit des Ostens', 'Eine Bevorzugung des Spanischen in den Schulen'], 'vieron en el cambio un proyecto político del partido de Morales'],
     ['Wie weit reicht die Reform in der Praxis?', ['Spanisch dominiert weiter in Schule, Gericht und Medien', 'Alle Beamten sprechen jetzt zwei Sprachen fließend', 'Die Wiphala hat die alte Flagge ersetzt'], 'En la práctica, el castellano sigue dominando en las escuelas, los tribunales y los medios.']],
  keep:[['También los símbolos cambiaron.', 'Auch die Symbole änderten sich.'],
        ['Para muchos indígenas, que durante siglos fueron excluidos, fue un reconocimiento histórico.', 'Für viele Indigene, die jahrhundertelang ausgeschlossen waren, war es eine historische Anerkennung.'],
        ['En la práctica, el castellano sigue dominando en las escuelas, los tribunales y los medios.', 'In der Praxis dominiert Spanisch weiterhin in Schulen, Gerichten und Medien.']] },
{ id:'barcelona', topic:'Wohnen', level:'B2', title:'Barcelona contra los pisos turísticos',
  body:`Barcelona recibe cada año millones de turistas, y muchos se alojan en pisos alquilados a través de plataformas como Airbnb. Para los vecinos de barrios como la Barceloneta o el Gòtic, eso significa maletas en la escalera, ruido y, sobre todo, alquileres cada vez más altos.

En junio de 2024, el alcalde Jaume Collboni anunció una medida drástica: la ciudad no renovará ninguna de las 10.101 licencias de pisos turísticos. Cuando caduquen, en noviembre de 2028, esas viviendas deberán volver al uso residencial. Un decreto de la Generalitat de 2023 permite a los ayuntamientos hacerlo.

Unas semanas después, miles de personas se manifestaron con pistolas de agua contra el turismo masivo. Las imágenes de turistas mojados en las terrazas dieron la vuelta al mundo.

El PP y el sector recurrieron el decreto, pero en 2025 el Tribunal Constitucional lo avaló. Los críticos recuerdan que los pisos turísticos son apenas un uno por ciento de las viviendas de la ciudad y temen que crezca el alquiler ilegal. El Ayuntamiento responde que cada piso cuenta en una ciudad donde, según sus datos, el alquiler ha subido alrededor de un setenta por ciento en una década.`,
  q:[['Was soll mit den 10.101 Ferienwohnungen geschehen?', ['Ab 2028 wieder Wohnungen für Einwohner', 'Sie werden 2024 sofort geschlossen und versiegelt', 'Sie werden in kleine Hotels umgewandelt'], 'Cuando caduquen, en noviembre de 2028, esas viviendas deberán volver al uso residencial.'],
     ['Was halten Kritiker der Maßnahme entgegen?', ['Nur ein Prozent der Wohnungen ist betroffen', 'Die Touristen bringen der Stadt viel Geld und Arbeit', 'Die Mieten sind gar nicht gestiegen'], 'Los críticos recuerdan que los pisos turísticos son apenas un uno por ciento de las viviendas de la ciudad'],
     ['Wie rechtfertigt die Stadt den Schritt?', ['Die Mieten stiegen in zehn Jahren um rund 70 Prozent', 'Die Anwohner stimmten in einem Referendum dafür', 'Die Proteste mit Wasserpistolen erzwangen es'], 'el alquiler ha subido alrededor de un setenta por ciento en una década']],
  keep:[['Cuando caduquen, en noviembre de 2028, esas viviendas deberán volver al uso residencial.', 'Wenn sie im November 2028 auslaufen, müssen diese Wohnungen wieder normal bewohnt werden.'],
        ['Unas semanas después, miles de personas se manifestaron con pistolas de agua contra el turismo masivo.', 'Wenige Wochen später demonstrierten Tausende mit Wasserpistolen gegen den Massentourismus.'],
        ['Las imágenes de turistas mojados en las terrazas dieron la vuelta al mundo.', 'Die Bilder von nassen Touristen auf den Terrassen gingen um die Welt.']] },
{ id:'eccehomo', topic:'Kurioses', level:'B2', title:'El Ecce Homo de Borja',
  body:`En 1930, el pintor Elías García Martínez pintó un Ecce Homo, un Cristo coronado de espinas, en una pared del Santuario de la Misericordia, cerca de Borja, un pueblo de Zaragoza. Con los años, la humedad fue deteriorando la pintura.

En el verano de 2012, Cecilia Giménez, una vecina de más de ochenta años y pintora aficionada, decidió restaurarla por su cuenta. El resultado se parecía poco al original. En agosto, la noticia dio la vuelta al mundo, y aquel rostro desfigurado se convirtió en un fenómeno viral.

Lo que parecía una catástrofe resultó ser un golpe de suerte. Miles de curiosos empezaron a llegar al santuario, que desde entonces cobra entrada. En 2016 se abrió un centro de interpretación, y hasta se estrenó una ópera sobre el caso. Según el alcalde, a finales de 2025 el santuario rozaba los 300.000 visitantes, con unos ingresos de más de 600.000 euros.

Cecilia Giménez sufrió burlas durante años, aunque también recibió mucho cariño. Siempre dijo que la obra no estaba terminada cuando se hizo pública. Murió en diciembre de 2025, a los 94 años, y Borja la despidió como a una vecina querida que, sin quererlo, había puesto al pueblo en el mapa.`,
  q:[['Wie wurde aus der Panne ein Glücksfall?', ['Besucher kamen in Massen und zahlen Eintritt', 'Die Kirche ließ das Original rekonstruieren', 'Ein Museum kaufte das Bild für eine hohe Summe'], 'Miles de curiosos empezaron a llegar al santuario, que desde entonces cobra entrada.'],
     ['Was sagte Cecilia Giménez immer?', ['Das Werk war noch nicht fertig', 'Sie habe den Auftrag vom Pfarrer bekommen', 'Das Original sei schon zerstört gewesen'], 'Siempre dijo que la obra no estaba terminada cuando se hizo pública.'],
     ['Warum musste das Bild überhaupt restauriert werden?', ['Die Feuchtigkeit hatte es beschädigt', 'Es war bei einem Brand verrußt', 'Vandalen hatten es zerkratzt'], 'Con los años, la humedad fue deteriorando la pintura.']],
  keep:[['Con los años, la humedad fue deteriorando la pintura.', 'Mit den Jahren setzte die Feuchtigkeit dem Bild immer mehr zu.'],
        ['Lo que parecía una catástrofe resultó ser un golpe de suerte.', 'Was nach einer Katastrophe aussah, erwies sich als Glücksfall.'],
        ['Siempre dijo que la obra no estaba terminada cuando se hizo pública.', 'Sie sagte immer, die Arbeit sei noch nicht fertig gewesen, als sie bekannt wurde.']] },
{ id:'uvas', topic:'Bräuche', level:'B2', title:'Las doce uvas',
  body:`En España, la última noche del año tiene un ritual muy preciso. Poco antes de las doce, millones de personas se colocan delante del televisor con doce uvas preparadas. Con cada campanada del reloj de la Puerta del Sol, en Madrid, hay que comerse una. Quien termina a tiempo, dicen, tendrá un año de suerte.

El reloj, inaugurado en 1866 en la Real Casa de Correos, se ha convertido en un símbolo nacional. Desde 1962, las campanadas se retransmiten por televisión, y miles de personas las siguen en directo en la propia plaza.

Sobre el origen de la costumbre hay dos versiones. Según la más conocida, en 1909 los agricultores de Alicante tuvieron una cosecha excepcional y, para vender lo que sobraba, ofrecieron las uvas de la suerte. Sin embargo, ya en la década de 1880 algunos periódicos mencionan la costumbre. La burguesía madrileña había copiado de Francia la moda de tomar uvas con champán en Nochevieja, y un grupo de madrileños fue a la Puerta del Sol a imitarla en tono de burla.

Probablemente la cosecha de 1909 solo dio el empujón definitivo a una costumbre que ya existía. Hoy muchas de esas uvas vienen del Vinalopó, en Alicante, donde maduran dentro de una bolsa de papel. La tradición ha llegado también a varios países de América Latina.`,
  q:[['Was spricht gegen die bekannte Erklärung von 1909?', ['Zeitungen kannten den Brauch schon um 1880', 'In Alicante wachsen gar keine Trauben', 'Die Uhr an der Puerta del Sol schlug erst ab 1962'], 'Sin embargo, ya en la década de 1880 algunos periódicos mencionan la costumbre.'],
     ['Wie entstand der Brauch nach der älteren Version?', ['Als Spott über eine französische Mode der Reichen', 'Als Geschenk der Königin an das Volk von Madrid', 'Als Werbung der Weinbauern aus Alicante'], 'un grupo de madrileños fue a la Puerta del Sol a imitarla en tono de burla'],
     ['Was ist wahrscheinlich die Wahrheit?', ['1909 gab nur den letzten Anstoß', '1909 war der Brauch noch ganz unbekannt', 'Der Brauch kam aus Lateinamerika'], 'Probablemente la cosecha de 1909 solo dio el empujón definitivo a una costumbre que ya existía.']],
  keep:[['Quien termina a tiempo, dicen, tendrá un año de suerte.', 'Wer rechtzeitig fertig wird, so heißt es, hat ein glückliches Jahr.'],
        ['Sobre el origen de la costumbre hay dos versiones.', 'Über den Ursprung des Brauchs gibt es zwei Versionen.'],
        ['Probablemente la cosecha de 1909 solo dio el empujón definitivo a una costumbre que ya existía.', 'Wahrscheinlich gab die Ernte von 1909 einem Brauch, den es schon gab, nur den letzten Anstoß.']] },
{ id:'silbo', topic:'Sprache', level:'B2', title:'El silbo gomero',
  body:`La Gomera, en las islas Canarias, es una isla de barrancos profundos. Dos casas pueden estar a un kilómetro en línea recta y a horas de camino. Para entenderse de una ladera a otra, sus habitantes se comunicaban silbando, y con la llegada de los castellanos el silbo pasó a reproducir el español. Un buen silbador se oye a varios kilómetros.

El silbo no es un idioma distinto, sino una forma de silbar el español. Las cinco vocales se reducen a dos silbidos diferentes, y las consonantes, a cuatro. Con tan pocos sonidos, el contexto lo es todo, pero los buenos silbadores mantienen conversaciones enteras.

A mediados del siglo XX estuvo a punto de desaparecer. Muchos gomeros emigraron, y con las carreteras y el teléfono el silbo dejó de ser necesario. Los jóvenes ya no lo aprendían.

La recuperación llegó desde la escuela. Desde 1999, el silbo es asignatura obligatoria en primaria y secundaria en toda la isla, y en 2009 la UNESCO lo declaró Patrimonio Cultural Inmaterial de la Humanidad. Según la organización, es el único lenguaje silbado del mundo plenamente desarrollado y practicado por una comunidad numerosa. Hoy lo entienden casi todos los gomeros, y lo silban sobre todo los mayores y los jóvenes.`,
  q:[['Warum pfiffen die Bewohner von La Gomera?', ['Um sich über die Schluchten zu verständigen', 'Weil die Kastilier ihre Sprache verboten hatten', 'Um sich vor Piraten an der Küste gegenseitig zu warnen'], 'Para entenderse de una ladera a otra, sus habitantes se comunicaban silbando'],
     ['Was ist das Silbo eigentlich?', ['Gepfiffenes Spanisch, keine eigene Sprache', 'Ein Code aus festen Signalen für Hirten', 'Die Sprache der Ureinwohner der Insel'], 'El silbo no es un idioma distinto, sino una forma de silbar el español.'],
     ['Warum wäre es fast verschwunden?', ['Straßen und Telefon machten es überflüssig', 'Franco verbot es in den Schulen', 'Die Schulen verboten es als Störung im Unterricht'], 'con las carreteras y el teléfono el silbo dejó de ser necesario']],
  keep:[['El silbo no es un idioma distinto, sino una forma de silbar el español.', 'Das Silbo ist keine eigene Sprache, sondern eine Art, Spanisch zu pfeifen.'],
        ['A mediados del siglo XX estuvo a punto de desaparecer.', 'Mitte des 20. Jahrhunderts wäre es beinahe verschwunden.'],
        ['La recuperación llegó desde la escuela.', 'Die Rettung kam aus der Schule.']] },
{ id:'lince', topic:'Natur', level:'C1', title:'El regreso del lince ibérico',
  body:`A comienzos de este siglo, el lince ibérico era el felino más amenazado del planeta. En 2002 apenas quedaban 94 ejemplares, repartidos en dos zonas de Andalucía, Doñana y Sierra Morena. Muchos daban la especie por perdida.

Su problema principal tenía nombre: el conejo. El lince se alimenta casi solo de conejos, y dos enfermedades, la mixomatosis y la enfermedad hemorrágica vírica, habían diezmado sus poblaciones. A eso se sumaban la caza ilegal, los cepos y la pérdida de hábitat.

La recuperación se considera uno de los grandes éxitos de la conservación en Europa. España y Portugal criaron linces en cautividad y los soltaron en nuevas zonas, repoblaron conejos y firmaron acuerdos con fincas privadas. Según el último censo oficial, en 2025 había 2.663 linces, un 11 % más que el año anterior. En 2024, la UICN lo pasó de especie en peligro a vulnerable.

El peligro hoy está en el asfalto. Los atropellos causan casi ocho de cada diez muertes registradas, por lo que se construyen pasos de fauna y vallas en las carreteras que cruzan su territorio. Además, el lince sigue dependiendo de una presa tan frágil como el conejo.`,
  q:[['Warum hing das Schicksal des Luchses am Kaninchen?', ['Er frisst fast nur Kaninchen', 'Kaninchen übertrugen Krankheiten auf ihn', 'Jäger lockten ihn mit Kaninchen in Fallen'], 'El lince se alimenta casi solo de conejos'],
     ['Was zeigt die neue Einstufung von 2024?', ['Gerettet ist er nicht, nur weniger gefährdet', 'Die Art gilt seitdem als gar nicht mehr gefährdet', 'Er darf jetzt wieder gejagt werden'], 'En 2024, la UICN lo pasó de especie en peligro a vulnerable.'],
     ['Warum baut man Wildbrücken und Zäune?', ['Die meisten toten Luchse wurden überfahren', 'Damit Luchse die Fincas nicht verlassen', 'Damit Wilderer nicht an sie herankommen'], 'Los atropellos causan casi ocho de cada diez muertes registradas']],
  keep:[['Muchos daban la especie por perdida.', 'Viele hielten die Art für verloren.'],
        ['Su problema principal tenía nombre: el conejo.', 'Sein Hauptproblem hatte einen Namen: das Kaninchen.'],
        ['El peligro hoy está en el asfalto.', 'Die Gefahr liegt heute auf dem Asphalt.']] },
{ id:'cholitas', topic:'Sport', level:'C1', title:'Las cholitas luchadoras',
  body:`Los domingos por la tarde, en un polideportivo de El Alto, la ciudad que se extiende por encima de La Paz a más de 4.000 metros, el público grita, ríe y abuchea. En el ring pelean mujeres aimaras con trenzas, sombrero bombín y pollera, la falda amplia de varias capas que llevan muchas mujeres indígenas de los Andes.

La lucha libre llegó a Bolivia desde México hace décadas, pero hasta 2001 solo peleaban hombres. Ese año, con el público en descenso, el promotor Juan Mamani tuvo una idea: subir al ring a mujeres de pollera. Muchos luchadores se burlaron. Según ellos, una cholita servía para la cocina, no para el cuadrilátero.

El espectáculo funcionó. Hoy acuden familias de El Alto y también turistas extranjeros. Las peleas están coreografiadas, como en la lucha libre mexicana, con buenas y malas, llaves aparatosas y mucho humor.

Detrás del show hay algo más. Durante mucho tiempo, las mujeres de pollera sufrieron discriminación en Bolivia, y la palabra chola se usaba como insulto. Para muchas luchadoras, pelear con la ropa de sus madres es una forma de reivindicarla. Una antropóloga que las estudió observa que los turistas las ven como algo tradicional y exótico, aunque la lucha libre vino de fuera, y que ellas aprovechan esa mirada para ganar dinero y prestigio.`,
  q:[['Warum holte Mamani 2001 Frauen in den Ring?', ['Es kamen immer weniger Zuschauer', 'Die Frauen hatten es jahrelang gefordert', 'Ein Gesetz verlangte gleiche Chancen'], 'Ese año, con el público en descenso, el promotor Juan Mamani tuvo una idea'],
     ['Was bedeutet der Kampf in Pollera für viele Ringerinnen?', ['Sie werten die Kleidung ihrer Mütter auf', 'Sie kämpfen so nur für die Touristen', 'Sie wollen zeigen, dass die Pollera unpraktisch ist'], 'Para muchas luchadoras, pelear con la ropa de sus madres es una forma de reivindicarla.'],
     ['Was ist am Blick der Touristen widersprüchlich?', ['Sie halten für traditionell, was aus Mexiko kam', 'Sie zahlen mehr Eintritt als Einheimische', 'Sie halten die Kämpfe für echt'], 'los turistas las ven como algo tradicional y exótico, aunque la lucha libre vino de fuera']],
  keep:[['Muchos luchadores se burlaron.', 'Viele Ringer machten sich lustig.'],
        ['El espectáculo funcionó.', 'Die Show kam an.'],
        ['Detrás del show hay algo más.', 'Hinter der Show steckt mehr.']] },
{ id:'campoamor', topic:'Persönlichkeiten', level:'C1', title:'Clara Campoamor y el voto femenino',
  body:`En las elecciones de junio de 1931, las primeras de la Segunda República, las mujeres españolas podían ser elegidas, pero no votar. Tres consiguieron escaño. Una de ellas era Clara Campoamor, abogada madrileña de 43 años y diputada del Partido Radical.

Campoamor defendió que la nueva Constitución reconociera el voto de las mujeres sin condiciones. El debate dividió a la izquierda republicana. Su rival más conocida fue otra diputada, la abogada Victoria Kent, del Partido Radical Socialista, que pidió aplazarlo: temía que las mujeres, muy influidas por la Iglesia, votaran a la derecha.

El 1 de octubre de 1931, tras un debate que hizo historia, el Congreso aprobó el sufragio femenino por 161 votos a favor y 121 en contra. Las mujeres votaron por primera vez en las elecciones generales del 19 de noviembre de 1933.

Aquellas elecciones las ganó la derecha, y muchos culparon a las mujeres y, sobre todo, a Campoamor. Ella perdió su escaño y quedó aislada políticamente. Al comenzar la Guerra Civil se marchó de España, y murió en el exilio, en Lausana, en 1972. Hoy muchas calles y colegios de España llevan su nombre.`,
  q:[['Warum war ein Teil der Linken gegen das sofortige Frauenwahlrecht?', ['Man fürchtete Stimmen für die Rechte', 'Man hielt Frauen für zu wenig gebildet', 'Die Kirche hatte heftig dagegen protestiert'], 'temía que las mujeres, muy influidas por la Iglesia, votaran a la derecha'],
     ['Wie ging die Abstimmung vom 1. Oktober 1931 aus?', ['161 zu 121 für das Frauenwahlrecht', 'Einstimmig für das Wahlrecht', 'Abgelehnt mit 161 gegen 121 Stimmen'], 'el Congreso aprobó el sufragio femenino por 161 votos a favor y 121 en contra'],
     ['Was ist an Campoamors Schicksal bitter?', ['Man gab ihr die Schuld am Sieg der Rechten', 'Victoria Kent setzte sich am Ende durch', 'Die Frauen durften 1933 doch nicht wählen'], 'Aquellas elecciones las ganó la derecha, y muchos culparon a las mujeres y, sobre todo, a Campoamor.']],
  keep:[['Tres consiguieron escaño.', 'Drei bekamen einen Sitz.'],
        ['Las mujeres votaron por primera vez en las elecciones generales del 19 de noviembre de 1933.', 'Frauen wählten zum ersten Mal bei der Parlamentswahl am 19. November 1933.'],
        ['Ella perdió su escaño y quedó aislada políticamente.', 'Sie verlor ihren Sitz und war politisch isoliert.']] },
{ id:'ratonperez', topic:'Kultur', level:'B2', title:'El ratoncito Pérez',
  body:`Cuando a un niño español se le cae un diente de leche, lo pone debajo de la almohada. Por la noche llega el ratoncito Pérez, se lo lleva y deja a cambio una moneda o un pequeño regalo. La figura es popular también en América Latina, donde muchos lo llaman simplemente ratón Pérez.

Pocos saben que el personaje tiene un origen concreto. En 1894, al pequeño rey Alfonso XIII, que tenía ocho años, se le cayó un diente. Su madre, la reina regente María Cristina, encargó un cuento al padre Luis Coloma, un jesuita y escritor cercano a la corte.

En la historia, el protagonista es el rey Buby, como llamaba la reina a su hijo. Una noche, el ratón Pérez lo lleva por las cañerías de Madrid hasta su casa: una caja de galletas en el sótano de la confitería Prast, en la calle del Arenal. Por el camino, el pequeño rey descubre cómo viven los niños pobres de su ciudad.

El manuscrito original se guarda en la Biblioteca del Palacio Real. Desde 2003, una placa en el número 8 de la calle del Arenal recuerda que allí vivió el famoso ratón, y en el mismo edificio hay hoy un pequeño museo dedicado a él. La casa de un personaje inventado se ha convertido así en una parada más para las familias que visitan Madrid.`,
  q:[['Warum entstand die Geschichte?', ['Dem jungen König war ein Zahn ausgefallen', 'Eine Konditorei wollte Werbung machen', 'Die Kirche wollte armen Kindern Geld schenken'], 'En 1894, al pequeño rey Alfonso XIII, que tenía ocho años, se le cayó un diente.'],
     ['Was entdeckt der kleine König unterwegs?', ['Wie arme Kinder in Madrid leben', 'Wie man sich die Zähne richtig putzt', 'Wie die Kanalisation von Madrid gebaut ist'], 'Por el camino, el pequeño rey descubre cómo viven los niños pobres de su ciudad.'],
     ['Was ist an der Gedenktafel in der Calle del Arenal kurios?', ['Sie ehrt das Haus einer erfundenen Figur', 'Dort lebte der Jesuit Luis Coloma', 'Dort liegt das Originalmanuskript'], 'La casa de un personaje inventado se ha convertido así en una parada más para las familias que visitan Madrid.']],
  keep:[['Cuando a un niño español se le cae un diente de leche, lo pone debajo de la almohada.', 'Wenn ein spanisches Kind einen Milchzahn verliert, legt es ihn unter das Kopfkissen.'],
        ['Pocos saben que el personaje tiene un origen concreto.', 'Nur wenige wissen, dass die Figur einen ganz bestimmten Ursprung hat.'],
        ['El manuscrito original se guarda en la Biblioteca del Palacio Real.', 'Das Originalmanuskript wird in der Bibliothek des Königspalasts aufbewahrt.']] },
{ id:'mate', topic:'Bräuche', level:'B2', title:'El mate',
  body:`En Argentina y Uruguay es habitual ver a alguien con un termo bajo el brazo y un pequeño recipiente en la mano, en la oficina, en el parque o en la playa. Es el equipo del mate, la infusión más popular de la región.

El mate se prepara con yerba mate, las hojas secas y molidas de un árbol originario de la cuenca de los ríos Paraná, Paraguay y Uruguay. Los guaraníes ya la consumían antes de la llegada de los europeos. Se toma caliente con una bombilla, una especie de pajita de metal con un filtro en la punta, desde un recipiente que también se llama mate y que tradicionalmente era una calabaza.

Lo más importante es que se comparte. Una persona, el cebador, echa el agua, toma el primero y va pasando el mate a los demás, uno por uno, siempre con la misma bombilla. Quien no quiere más dice simplemente gracias; decirlo antes de tiempo puede dejarte sin el siguiente.

En Argentina, una ley de 2013 declaró el mate infusión nacional, y la yerba está presente en más del 90 % de los hogares. Aun así, los uruguayos consumen todavía más: unos 10 kilos de yerba por persona al año, frente a unos 6 en Argentina. En Paraguay, en cambio, se bebe mucho tereré, la versión fría.`,
  q:[['Was ist beim Mate das Wichtigste?', ['Man teilt ihn', 'Die richtige Wassertemperatur', 'Eine echte Kalebasse als Gefäß'], 'Lo más importante es que se comparte.'],
     ['Warum sagt man nicht zu früh „gracias“?', ['Es heißt, dass man keinen mehr will', 'Es gilt als unhöflich', 'Dann muss man selbst den nächsten Aufguss machen'], 'Quien no quiere más dice simplemente gracias; decirlo antes de tiempo puede dejarte sin el siguiente.'],
     ['Wo trinkt man am meisten Yerba pro Kopf?', ['In Uruguay, nicht in Argentinien', 'In Paraguay, wegen des Tereré', 'In Argentinien, wo es Nationalgetränk ist'], 'Aun así, los uruguayos consumen todavía más']],
  keep:[['Lo más importante es que se comparte.', 'Das Wichtigste ist, dass man ihn teilt.'],
        ['Los guaraníes ya la consumían antes de la llegada de los europeos.', 'Die Guaraní tranken ihn schon vor der Ankunft der Europäer.'],
        ['Quien no quiere más dice simplemente gracias; decirlo antes de tiempo puede dejarte sin el siguiente.', 'Wer nicht mehr will, sagt einfach „danke“; sagt man es zu früh, kann man den nächsten verpassen.']] }
]
};
const textSentences = body => body.split(/\n\s*\n/).map(p => p.trim().split(new RegExp(`(?<=${rxSet(P_STOP)})\\s+(?=[A-ZÅÄÖÁÉÍÓÚÑ¿¡0-9])`)));
