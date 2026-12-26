/* Lesetexte: eigene Texte (keine Übernahmen), Fakten geprüft. Je Text drei Verständnisfragen auf Deutsch,
   die erste Antwort ist die richtige (die App mischt die Reihenfolge), dazu die Textstelle mit der Antwort (wörtlich), danach dieselbe
   Frage mit denselben Antworten in derselben Folge in der Zielsprache (gezeigt bei „Alles“, seit 26.12.48), und zwei Sätze zum Übernehmen mit Übersetzung.
   Absätze im Text mit Leerzeile trennen. Jeder Satz endet mit . ! oder ?, damit Vorlesen und Antippen satzweise gehen. */
const TEXTS = {
sv:[
{ id:'barplockarna', topic:'Arbeit', level:'B2', title:'Vem plockar blåbären?',
  body:`Varje sommar står de svenska skogarna fulla av blåbär. Tack vare allemansrätten får vem som helst plocka dem, även i någon annans skog, och till och med sälja dem. Ändå ruttnar det mesta där det växer.

Svenskarna själva plockar mest till den egna frysen. Den stora skörden sköttes länge av thailändare. Tusentals kom varje sommar, många av dem bönder som passade på mellan sina egna skördar. De lånade till resan, steg upp före gryningen och gick i skogen hela dagen. Var säsongen dålig åkte de hem med skulder i stället för pengar.

Sommaren 2023 slog plockare i Åsele i Västerbotten larm. De berättade om långa arbetsdagar, för lite mat och löner som aldrig kom. För första gången åtalades svenska bärföretagare för människohandel. Paret dömdes till slut för grov människoexploatering, till två och ett halvt års fängelse.

Efter det granskade Migrationsverket villkoren hårdare och sa nej till de flesta ansökningar. Sommaren 2025 fick bara drygt åttio thailändska plockare arbetstillstånd. Resultatet märktes direkt: gott om bär, ont om händer och rekordhöga priser.

Kanske var blåbären aldrig så billiga som de såg ut. Det var bara någon annan som hade betalat mellanskillnaden.`,
  q:[['Warum durften die Thailänder in fremden Wäldern pflücken?', ['Das Jedermannsrecht erlaubt es allen', 'Der Staat hatte die Wälder an Firmen verpachtet', 'Die Waldbesitzer bekamen Geld dafür'], 'Tack vare allemansrätten får vem som helst plocka dem, även i någon annans skog',
       'Varför fick de thailändska plockarna plocka bär i andras skogar?', ['Allemansrätten gäller för alla', 'Staten hade arrenderat ut skogarna till företag', 'Skogsägarna fick betalt för det']],
     ['Wofür wurde das Unternehmerpaar am Ende verurteilt?', ['Wegen schwerer Ausbeutung von Menschen', 'Wegen Menschenhandels, wie es die Anklage wollte', 'Wegen nicht bezahlter Steuern'], 'Paret dömdes till slut för grov människoexploatering',
       'Vad dömdes paret för till slut?', ['För grovt utnyttjande av människor', 'För människohandel, precis som åklagaren ville', 'För att inte ha betalat skatt']],
     ['Was meint der letzte Satz?', ['Billig waren die Beeren auf Kosten der Pflücker', 'Der Staat hat den Preis der Beeren gestützt', 'Die Kunden haben die Beeren zu teuer bezahlt'], 'Det var bara någon annan som hade betalat mellanskillnaden.',
       'Vad menas med sista meningen?', ['Det låga priset gick ut över plockarna', 'Staten höll nere priset med bidrag', 'Kunderna betalade för mycket för bären']]],
  keep:[['Ändå ruttnar det mesta där det växer.', 'Trotzdem verfault das meiste dort, wo es wächst.'],
        ['Kanske var blåbären aldrig så billiga som de såg ut.', 'Vielleicht waren die Blaubeeren nie so billig, wie sie aussahen.'],
        ['Sommaren 2023 slog plockare i Åsele i Västerbotten larm.', 'Im Sommer 2023 schlugen Pflücker in Åsele in Västerbotten Alarm.']] },
{ id:'vasaforhoret', topic:'Geschichte', level:'B2', title:'Förhöret efter Vasa',
  body:`Den 10 augusti 1628 sjönk Sveriges stoltaste krigsskepp mitt i Stockholm, efter ungefär 1 300 meter och inför en stor publik. Historien om Vasa brukar sluta där. Men redan nästa dag började en annan: jakten på den skyldige.

Kaptenen, Söfring Hansson, greps innan kläderna hade hunnit torka. Hade han varit full? Hade kanonerna rullat? Han svarade att alla var nyktra och att kanonerna satt fast. Skeppet hade helt enkelt varit för rankt.

Då kom det fram att man hade vetat. Före avfärden hade kaptenen låtit trettio man springa fram och tillbaka över däcket för att testa skeppet. Efter tre vändor gungade det så kraftigt att amiralen avbröt provet. Han lär ha suckat att han önskade att kungen var hemma. Men kungen låg i krig och skickade brev efter brev om att Vasa skulle i väg.

Skeppsbyggmästaren kunde inte svara, för han hade dött året innan. Hans efterträdare sa att skeppet hade de mått som kungen själv hade godkänt. Längre än så kom man inte. Ingen dömdes. Den som hade drivit på hårdast bar krona, och honom kunde ingen förhöra.

Så småningom glömdes Vasa bort. Först 1956 drog en envis amatörforskare upp en bit svart ek från botten och förstod vad han hade hittat.`,
  q:[['Woran hätte man die Gefahr vorher erkennen können?', ['An einem Versuch mit dreißig laufenden Männern', 'An den Warnungen des alten Schiffbauers', 'An einer kurzen Probefahrt im Hafen'], 'Före avfärden hade kaptenen låtit trettio man springa fram och tillbaka över däcket',
       'Hur kunde man ha upptäckt faran i förväg?', ['Den märktes vid ett prov med trettio man', 'Den gamle skeppsbyggmästaren hade varnat', 'Den märktes vid en kort provtur i hamnen']],
     ['Warum wurde niemand verurteilt?', ['Die Spur führte zum König', 'Der Kapitän war geflohen und wurde nie gefunden', 'Alle Zeugen waren mit dem Schiff ertrunken'], 'Den som hade drivit på hårdast bar krona, och honom kunde ingen förhöra.',
       'Varför blev ingen dömd?', ['Spåren ledde till kungen själv', 'Kaptenen hade flytt och hittades aldrig', 'Alla vittnen hade drunknat med skeppet']],
     ['Wer hat die Vasa 1956 gefunden?', ['Ein hartnäckiger Amateurforscher', 'Ein Taucher der schwedischen Marine', 'Fischer, deren Netz hängen blieb'], 'Först 1956 drog en envis amatörforskare upp en bit svart ek',
       'Vem hittade Vasa 1956?', ['En envis man som forskade på sin fritid', 'En dykare från den svenska marinen', 'Några fiskare vars nät hade fastnat']]],
  keep:[['Men redan nästa dag började en annan: jakten på den skyldige.', 'Doch schon am nächsten Tag begann eine andere: die Jagd nach dem Schuldigen.'],
        ['Längre än så kom man inte.', 'Weiter kam man nicht.'],
        ['Så småningom glömdes Vasa bort.', 'Mit der Zeit geriet die Vasa in Vergessenheit.']] },
{ id:'tvattstugan', topic:'Alltag', level:'B2', title:'Kriget i källaren',
  body:`I källaren på många svenska hyreshus finns ett rum där det bråkas mer än någon annanstans. Det kallas tvättstugan.

Idén var vacker. Att tvätta för hand var ett tungt arbete, och det gjordes nästan alltid av kvinnor. När folkhemmet byggdes skulle alla få tillgång till moderna maskiner, inte bara de rika. På 1950-talet slog den gemensamma tvättstugan igenom i flerfamiljshusen. Sedan dess delar grannarna på maskinerna och bokar sin tid på en tavla.

Systemet bygger på tre regler: kom i tid, gå i tid och ta bort luddet. Den som bryter mot dem får sällan höra det direkt. I stället hänger det en lapp på väggen nästa morgon, anonym och med många utropstecken. De arga lapparna har blivit ett begrepp. Nordiska museet i Stockholm har till och med ställt ut dem, en hel vägg full.

En forskare i Lund har beskrivit tvättstugan som en plats mellan smutstvätt och social kontroll. Man vet knappt vad grannarna heter, men man vet att de på tredje våningen lämnar ludd efter sig.

I dag har allt fler en egen maskin, och tiden bokas ofta i en app. Ändå lever tvättstugan kvar. Kanske säger den något om landet: allt är gemensamt, alla är lika, och ingen säger vad han tycker förrän han har hittat en penna.`,
  q:[['Was war die Idee hinter der gemeinsamen Waschküche?', ['Alle sollten moderne Maschinen nutzen können', 'Die Nachbarn sollten sich besser kennenlernen', 'Die Wohnungen sollten kleiner und billiger werden'], 'skulle alla få tillgång till moderna maskiner, inte bara de rika',
       'Vad var tanken med den gemensamma tvättstugan?', ['Alla skulle kunna använda moderna maskiner', 'Grannarna skulle lära känna varandra bättre', 'Lägenheterna skulle bli mindre och billigare']],
     ['Wie erfährt man, dass man etwas falsch gemacht hat?', ['Durch einen anonymen Zettel an der Wand', 'Durch einen Anruf vom Vermieter', 'Der Nachbar klingelt und beschwert sich'], 'I stället hänger det en lapp på väggen nästa morgon',
       'Hur får man veta att man har gjort fel?', ['Någon sätter upp en anonym lapp', 'Hyresvärden ringer och säger till', 'Grannen ringer på och klagar']],
     ['Worüber macht sich der Schluss lustig?', ['Kritik äußert man lieber schriftlich', 'Niemand liest die Zettel in der Waschküche', 'In der Waschküche fehlt immer ein Stift'], 'ingen säger vad han tycker förrän han har hittat en penna',
       'Vad driver författaren med i slutet?', ['Att man hellre skriver än säger vad man tycker', 'Att ingen läser lapparna i tvättstugan', 'Att det aldrig finns en penna i tvättstugan']]],
  keep:[['Den som bryter mot dem får sällan höra det direkt.', 'Wer gegen sie verstößt, bekommt das selten direkt zu hören.'],
        ['De arga lapparna har blivit ett begrepp.', 'Die wütenden Zettel sind zu einem Begriff geworden.'],
        ['Ändå lever tvättstugan kvar.', 'Trotzdem gibt es die Waschküche noch.']] },
{ id:'pomperipossa', topic:'Persönlichkeiten', level:'B2', title:'Pomperipossa och 102 procent',
  body:`I början av 1976 fick Astrid Lindgren höra något som hon först inte trodde på. Hennes marginalskatt det året skulle bli 102 procent. För varje ny krona hon tjänade skulle hon alltså betala mer än en krona i skatt. Orsaken var att den som hade eget företag betalade både inkomstskatt och sociala avgifter.

Hon gjorde det hon var bäst på. Den 3 mars publicerade kvällstidningen Expressen en saga om Pomperipossa, som bor i landet Monismanien och skriver barnböcker. Pomperipossa är stolt över sitt land och betalar gärna sin skatt. Men när hon räknar efter upptäcker hon att hon förlorar på varje bok hon säljer.

Finansministern Gunnar Sträng blev irriterad. I riksdagen lät han förstå att Lindgren var duktig på att berätta men inte begrep sig på skatter. Hon svarade att han borde byta jobb med henne: berätta sagor kunde han ju, men inte räkna. Det visade sig nämligen att hennes siffra stämde.

Hela landet skrattade, och reglerna ändrades snabbt. I september förlorade Socialdemokraterna valet, efter mer än fyrtio år vid makten. Sagan var inte hela förklaringen, striden om kärnkraften spelade också en stor roll. Men det är Pomperipossa som folk minns.

Det märkligaste är kanske vad Lindgren själv tyckte. Hon var socialdemokrat och fortsatte att vara det. Hon hade aldrig velat fälla partiet, bara få det att räkna rätt.`,
  q:[['Wie kamen 102 Prozent zustande?', ['Selbstständige zahlten Steuer und Sozialabgaben', 'Ein Beamter hatte sich um zwei Prozent verrechnet', 'Für Bücher galt damals eine eigene Steuer'], 'den som hade eget företag betalade både inkomstskatt och sociala avgifter',
       'Hur kunde skatten bli 102 procent?', ['Egenföretagare betalade både skatt och avgifter', 'En tjänsteman hade räknat fel på två procent', 'Böcker hade en egen skatt på den tiden']],
     ['Was stellte sich nach dem Streit mit dem Finanzminister heraus?', ['Lindgrens Zahl war richtig', 'Beide hatten falsch gerechnet', 'Sie hatte die neue Regel falsch verstanden'], 'Det visade sig nämligen att hennes siffra stämde.',
       'Vad visade sig efter grälet med finansministern?', ['Att Lindgren hade räknat rätt', 'Att båda hade räknat fel', 'Att hon hade missförstått den nya regeln']],
     ['Wie stand Lindgren zu den Sozialdemokraten?', ['Sie blieb ihnen trotz allem treu', 'Sie trat aus Protest aus der Partei aus', 'Sie hatte sie noch nie leiden können'], 'Hon var socialdemokrat och fortsatte att vara det.',
       'Hur såg Lindgren på Socialdemokraterna efteråt?', ['Hon stod kvar på deras sida', 'Hon lämnade partiet i protest', 'Hon hade aldrig tyckt om dem']]],
  keep:[['Hon gjorde det hon var bäst på.', 'Sie tat das, was sie am besten konnte.'],
        ['Men det är Pomperipossa som folk minns.', 'Aber woran sich die Leute erinnern, ist Pomperipossa.'],
        ['Hon hade aldrig velat fälla partiet, bara få det att räkna rätt.', 'Sie hatte die Partei nie stürzen wollen, nur dazu bringen, richtig zu rechnen.']] },
{ id:'burken', topic:'Kurioses', level:'B1', title:'Burken under taket',
  body:`I mars 1990 hade Inge Haugen och hans fru fest i sin stuga i Trysil i Norge. De bjöd på surströmming, jäst fisk från Sverige med en lukt som man aldrig glömmer. De hade köpt tre burkar, men en blev över. Den hamnade under taket, och där låg den kvar.

Surströmming fortsätter att jäsa i burken. Det bildas gas, och efter en tid blir burken rund som en boll. Den här låg i nästan tjugofem år. En dag upptäckte paret att taket hade lyft sig två centimeter. Det var burken som tryckte upp det.

Vad gör man med en fisk som kanske exploderar? Inge frågade försvarets experter på bomber. Till slut hittade han rätt man, Ruben Madsen från Surströmmingsakademien i Sverige. Han lovade att komma. Om det fanns någon fisk kvar skulle han äta upp den.

I februari 2014 stod journalister från flera länder utanför stugan. Madsen tog på sig hjälm och öppnade försiktigt burken. Det pyste, och lukten spred sig snabbt, men någon explosion blev det inte. Fisken var borta. Den hade löst upp sig helt.

Flera flygbolag har förbjudit surströmming ombord, eftersom en burk under tryck är farlig. Svenska tillverkare tyckte att det var rena dumheterna. I Trysil håller man nog med flygbolagen.`,
  q:[['Warum hat sich das Dach gehoben?', ['Die Dose blähte sich immer weiter auf', 'Im Winter hatte zu viel Schnee darauf gelegen', 'Das Holz war durch die Feuchtigkeit gequollen'], 'Det var burken som tryckte upp det.',
       'Varför hade taket lyft sig?', ['Burken svällde mer och mer', 'Det hade legat för mycket snö på det', 'Träet hade svällt av fukten']],
     ['Was wollte Ruben Madsen mit dem Fisch machen?', ['Ihn essen', 'Ihn im Labor untersuchen', 'Ihn in ein Museum bringen'], 'Om det fanns någon fisk kvar skulle han äta upp den.',
       'Vad ville Ruben Madsen göra med fisken?', ['Äta den', 'Undersöka den i ett labb', 'Ge den till ett museum']],
     ['Was war nach fast 25 Jahren in der Dose?', ['Kein Fisch mehr, er hatte sich aufgelöst', 'Ein erstaunlich gut erhaltener Hering', 'Gar nichts, sie war völlig ausgetrocknet'], 'Den hade löst upp sig helt.',
       'Vad fanns i burken efter nästan 25 år?', ['Ingen fisk, den hade lösts upp', 'En sill i förvånansvärt gott skick', 'Ingenting, den var helt uttorkad']]],
  keep:[['De hade köpt tre burkar, men en blev över.', 'Sie hatten drei Dosen gekauft, aber eine blieb übrig.'],
        ['I Trysil håller man nog med flygbolagen.', 'In Trysil gibt man den Fluggesellschaften wohl recht.'],
        ['Den hade löst upp sig helt.', 'Er hatte sich völlig aufgelöst.']] },
{ id:'algtestet', topic:'Technik', level:'B2', title:'Bilen som välte',
  body:`I oktober 1997 testade tidningen Teknikens Värld nya bilar på en bana utanför Stockholm. En av dem var en liten Mercedes, den nya A-klassen, som hade kostat miljarder att utveckla. Journalisten Robert Collin körde i ungefär sextio kilometer i timmen, svängde snabbt åt vänster och sedan tillbaka igen. Bilen lyfte från marken och välte.

Provet var inget nytt. Varje år krockar tusentals svenska bilister med älgar, och en älg kan väga lika mycket som en häst. Den som måste väja behöver en bil som står kvar på hjulen. Namnet kom däremot från Tyskland. Det var en tysk tidning som skrev om älgtestet.

Mercedes försökte först skylla på däcken och menade att ingen kör på det viset. Värre blev det när det kom fram att en gammal Trabant från Östtyskland hade klarat samma manöver. Skämten spred sig över hela Tyskland.

Efter några veckor gav företaget upp. Försäljningen stoppades i tre månader, bilen byggdes om, och alla fick ett antisladdsystem som tidigare mest hade funnits i dyra modeller. Det kostade hundratals miljoner.

I efterhand blev katastrofen till nytta. När en liten bil hade systemet kunde de andra inte vara sämre, och i dag är det krav på alla nya bilar i EU. Hur många liv en journalist på en provbana har räddat vet ingen.`,
  q:[['Woher kommt der Name „Elchtest“?', ['Aus einer deutschen Zeitung', 'Von der Zeitschrift, die den Test erfunden hat', 'Von Mercedes, das den Test lächerlich machen wollte'], 'Det var en tysk tidning som skrev om älgtestet.',
       'Var kommer namnet ”älgtestet” ifrån?', ['Från en tysk tidning', 'Från Teknikens Värld, som hittade på testet', 'Från Mercedes, som ville förlöjliga testet']],
     ['Was machte die Sache für Mercedes besonders peinlich?', ['Ein alter Trabant hatte den Test bestanden', 'Der eigene Testfahrer hatte vorher gewarnt', 'Der Wagen war kurz vorher Auto des Jahres geworden'], 'en gammal Trabant från Östtyskland hade klarat samma manöver',
       'Vad var särskilt pinsamt för Mercedes?', ['En gammal Trabant hade klarat testet', 'Den egna testföraren hade varnat i förväg', 'Bilen hade just blivit Årets bil']],
     ['Welche Folge hatte der Unfall auf lange Sicht?', ['Das Schleuderschutzsystem wurde Pflicht', 'Kleine Autos müssen seitdem breiter sein', 'Zeitschriften dürfen solche Tests nicht mehr machen'], 'i dag är det krav på alla nya bilar i EU',
       'Vad ledde olyckan till på lång sikt?', ['Antisladdsystem blev obligatoriska', 'Små bilar måste numera vara bredare', 'Tidningar får inte längre göra sådana test']]],
  keep:[['Den som måste väja behöver en bil som står kvar på hjulen.', 'Wer ausweichen muss, braucht ein Auto, das auf den Rädern bleibt.'],
        ['I efterhand blev katastrofen till nytta.', 'Im Nachhinein war die Katastrophe zu etwas gut.'],
        ['Provet var inget nytt.', 'Der Test war nichts Neues.']] },
{ id:'hoahoa', topic:'Gesellschaft', level:'B2', title:'Tyngdlyftaren med bebisen',
  body:`Affischen är en av de mest kända i Sverige. En enorm man i blågul tröja håller en bebis på sin muskulösa arm. Under bilden står det: Barnledig pappa!

År 1974 blev Sverige det första landet i världen där även pappor kunde vara hemma med barnen och få betalt. Men papporna kom inte. Fyra år senare tog männen ut mindre än fem procent av dagarna. En man som tog hand om småbarn ansågs omanlig, nästan löjlig. Myndigheten behövde någon som ingen vågade skratta åt.

Valet föll på tyngdlyftaren Lennart Dahlgren, kallad Hoa-Hoa. Kampanjen blev en succé, åtminstone som bild. I dag finns affischen på museum.

Bakom kulisserna var det krångligare. Bebisen var inte hans. Själv tog han aldrig ut någon pappaledighet. Och när SVT intervjuade honom nästan fyrtio år senare sa han att han aldrig skulle ställa upp igen. Staten vet inte bättre än familjerna hur dagarna ska delas, tyckte han.

Men det var just det staten hade börjat bestämma. Sedan 1995 är en del av dagarna reserverade för var och en av föräldrarna. Den som inte tar sina förlorar dem. Det hjälpte mer än någon affisch. I dag tar papporna ut omkring trettio procent, och ingen vänder sig om efter en man med barnvagn.

Bebisen på bilden då? Han växte upp, fick egna barn och tog pappaledigt.`,
  q:[['Warum wählte man gerade einen Gewichtheber?', ['Über ihn traute sich niemand zu lachen', 'Er war als liebevoller Vater bekannt', 'Er arbeitete selbst bei der Behörde'], 'Myndigheten behövde någon som ingen vågade skratta åt.',
       'Varför valde man just en tyngdlyftare?', ['Ingen skulle våga göra narr av honom', 'Han var känd som en kärleksfull pappa', 'Han jobbade själv på myndigheten']],
     ['Was dachte Dahlgren später über die Sache?', ['Die Familien sollen selbst entscheiden', 'Väter müssten noch viel mehr Tage nehmen', 'Er hätte für das Bild mehr Geld verlangen sollen'], 'Staten vet inte bättre än familjerna hur dagarna ska delas, tyckte han.',
       'Vad tyckte Dahlgren om saken senare i livet?', ['Familjerna borde få bestämma själva', 'Papporna borde ta ut många fler dagar', 'Han borde ha fått mer betalt för bilden']],
     ['Was hat laut Text am meisten bewirkt?', ['Tage, die nur ein Elternteil nehmen kann', 'Das Plakat mit dem Baby auf dem Arm', 'Höhere Löhne für junge Väter'], 'Det hjälpte mer än någon affisch.',
       'Vad har enligt texten haft störst effekt?', ['Dagar som bara den ena föräldern kan ta ut', 'Affischen med tyngdlyftaren och bebisen', 'Högre löner för unga pappor']]],
  keep:[['Men papporna kom inte.', 'Aber die Väter kamen nicht.'],
        ['Den som inte tar sina förlorar dem.', 'Wer seine nicht nimmt, verliert sie.'],
        ['Bakom kulisserna var det krångligare.', 'Hinter den Kulissen war es komplizierter.']] },
{ id:'offentlighet', topic:'Politik', level:'B2', title:'Offentlighetsprincipen',
  body:`Redan 1766 fick Sverige en tryckfrihetsförordning, en av världens första lagar om pressfrihet. Den gav också alla rätt att läsa myndigheternas handlingar. Principen gäller fortfarande och kallas offentlighetsprincipen.

I praktiken betyder det att vem som helst kan vända sig till en kommun eller ett departement och begära ut brev, avtal eller mejl. Man behöver inte berätta vem man är eller varför man vill ha uppgifterna. Myndigheten får inte heller försöka ta reda på det. Handlingarna ska lämnas ut skyndsamt, ofta samma dag.

Det finns undantag. Uppgifter om någons hälsa, om försvaret eller om pågående brottsutredningar kan beläggas med sekretess. Men huvudregeln är öppenhet, och det är sekretessen som måste motiveras.

För journalister är principen ett viktigt verktyg. Många granskningar av slöseri och maktmissbruk har börjat med en enkel begäran om att få se ett dokument. Dessutom gäller meddelarfriheten: den som är anställd i offentlig sektor får i regel berätta för medierna om missförhållanden, och chefen får inte leta efter källan.

För utländska besökare kan det verka märkligt. För de flesta svenskar är det självklart att makten ska tåla insyn.`,
  q:[['Wer muss nach der Grundregel etwas begründen?', ['Die Behörde, die etwas geheim halten will', 'Wer ein Dokument einsehen möchte', 'Der Journalist, der darüber schreibt'], 'Men huvudregeln är öppenhet, och det är sekretessen som måste motiveras.',
       'Vem måste enligt huvudregeln motivera sig?', ['Myndigheten som vill hemlighålla något', 'Den som vill läsa en handling', 'Journalisten som skriver om saken']],
     ['Was schützt die meddelarfrihet?', ['Informanten aus Behörden', 'Journalisten bekommen jede Akte noch am selben Tag', 'Chefs müssen Missstände selbst melden'], 'den som är anställd i offentlig sektor får i regel berätta för medierna om missförhållanden, och chefen får inte leta efter källan',
       'Vem skyddas av meddelarfriheten?', ['Offentligt anställda som berättar för medierna', 'Journalister som vill ha handlingar samma dag', 'Chefer som själva anmäler missförhållanden']],
     ['Was ist für die meisten Schweden selbstverständlich?', ['Dass die Macht Einblick aushalten muss', 'Dass Behörden ihre Akten selbst auswählen', 'Dass auch Gesundheitsdaten öffentlich sind'], 'För de flesta svenskar är det självklart att makten ska tåla insyn.',
       'Vad är självklart för de flesta svenskar?', ['Att man får granska dem som har makten', 'Att myndigheterna själva väljer vad de lämnar ut', 'Att även uppgifter om hälsa är offentliga']]],
  keep:[['Man behöver inte berätta vem man är eller varför man vill ha uppgifterna.', 'Man muss nicht sagen, wer man ist oder warum man die Angaben haben will.'],
        ['Men huvudregeln är öppenhet, och det är sekretessen som måste motiveras.', 'Aber die Grundregel ist Offenheit, und begründen muss man die Geheimhaltung.'],
        ['För de flesta svenskar är det självklart att makten ska tåla insyn.', 'Für die meisten Schweden ist es selbstverständlich, dass sich die Macht in die Karten schauen lassen muss.']] },
{ id:'grannenslon', topic:'Gesellschaft', level:'B2', title:'Grannens lön',
  body:`I många länder är lönen en privatsak. I Sverige har det länge varit annorlunda. Eftersom deklarationerna hamnar hos en myndighet, Skatteverket, räknas de som allmänna handlingar, och vem som helst har kunnat ringa och fråga vad en person tjänar.

Förr såldes till och med tjocka böcker, så kallade taxeringskalendrar, där man kunde slå upp grannar, kolleger och kändisar. I dag sköts det mesta av webbtjänster som Ratsit och Merinfo. Där kan man för en liten summa se inkomst, adress och ålder på nästan vem som helst. Tjänsterna har ett utgivningsbevis, och då gäller EU:s dataskyddsregler i stort sett inte.

Kritikerna tycker att det har gått för långt. Uppgifterna kan användas av bedragare, och den som blir hotad kan lättare hittas. Försvararna menar att öppenheten motverkar fusk och gör löneskillnader synliga.

Ett litet steg mot mer integritet togs 2024. Skatteverket bedömer sedan dess att inkomst av tjänst och inkomst av näringsverksamhet var för sig inte längre är offentliga, från och med inkomståret 2023. Den sammanlagda förvärvsinkomsten går däremot fortfarande att få fram.`,
  q:[['Warum konnte man das Einkommen anderer erfragen?', ['Steuererklärungen sind öffentliche Akten', 'Arbeitgeber mussten Löhne veröffentlichen', 'Ein altes Gesetz verlangt es ausdrücklich'], 'Eftersom deklarationerna hamnar hos en myndighet, Skatteverket, räknas de som allmänna handlingar',
       'Varför har man kunnat fråga vad andra tjänar?', ['Den som vill får läsa andras deklarationer', 'Arbetsgivare var tvungna att publicera löner', 'En gammal lag kräver det uttryckligen']],
     ['Warum gilt der EU-Datenschutz für Ratsit kaum?', ['Sie haben eine Herausgeberbescheinigung', 'Sie haben ihren Sitz außerhalb der EU', 'Sie zeigen nur, was Nutzer freigeben'], 'Tjänsterna har ett utgivningsbevis, och då gäller EU:s dataskyddsregler i stort sett inte.',
       'Varför gäller EU:s dataskydd knappast för Ratsit?', ['Sajten har ett utgivningsbevis', 'Företaget ligger utanför EU', 'Sajten visar bara det man själv godkänner']],
     ['Was änderte sich ab dem Einkommensjahr 2023?', ['Einzelne Einkommensarten sind nicht mehr öffentlich', 'Alle Einkommensangaben sind seitdem vollständig geheim', 'Ratsit und Merinfo wurden verboten'], 'Skatteverket bedömer sedan dess att inkomst av tjänst och inkomst av näringsverksamhet var för sig inte längre är offentliga',
       'Vad ändrades från och med inkomståret 2023?', ['Vissa typer av inkomster är inte längre offentliga', 'Alla uppgifter om inkomst är numera hemliga', 'Ratsit och Merinfo blev förbjudna']]],
  keep:[['I många länder är lönen en privatsak.', 'In vielen Ländern ist das Gehalt Privatsache.'],
        ['Kritikerna tycker att det har gått för långt.', 'Die Kritiker finden, dass es zu weit gegangen ist.'],
        ['Försvararna menar att öppenheten motverkar fusk och gör löneskillnader synliga.', 'Die Befürworter meinen, dass die Offenheit Betrug entgegenwirkt und Lohnunterschiede sichtbar macht.']] },
{ id:'kiruna', topic:'Orte', level:'B2', title:'En stad som flyttar',
  body:`Kiruna, långt norr om polcirkeln, byggdes kring en järnmalmsgruva. Statliga LKAB bryter malmen djupt under jorden, i en av världens största underjordiska gruvor. Men ju längre ner man bryter, desto mer rör sig marken ovanför. Sprickor kryper närmare husen i den gamla stadskärnan.

Därför bestämdes det för drygt tjugo år sedan att en stor del av staden skulle flytta några kilometer österut. Ett nytt centrum med stadshus, torg och affärer har vuxit fram. Tusentals bostäder har rivits och ersatts, och LKAB står för en stor del av kostnaden.

Vissa byggnader var för värdefulla för att rivas. Den röda träkyrkan från 1912, som en gång röstades fram till Sveriges vackraste byggnad, lyftes upp på fjärrstyrda specialvagnar i augusti 2025. Under två dagar rullade den fem kilometer genom staden, en halv kilometer i timmen, medan folk stod längs vägen och SVT sände direkt.

Flytten väcker blandade känslor. Gruvan ger jobb och skatteintäkter, och utan den skulle Kiruna knappast finnas. Men många invånare sörjer kvarter där de har vuxit upp, och för samebyarna i området innebär nya gruvplaner mindre betesmark för renarna.`,
  q:[['Warum muss Kiruna umziehen?', ['Der Bergbau bringt den Boden in Bewegung', 'Die Stadt liegt in einem Überschwemmungsgebiet', 'Die Grube ist leer, LKAB baut woanders'], 'Men ju längre ner man bryter, desto mer rör sig marken ovanför.',
       'Varför måste Kiruna flytta?', ['Gruvan får marken att röra sig', 'Staden ligger i ett område som översvämmas', 'Gruvan är tom och LKAB bygger på annat håll']],
     ['Wer bezahlt einen großen Teil des Umzugs?', ['Die Bergbaufirma LKAB', 'Die Stadt mit ihren Steuern', 'Die Bewohner über höhere Mieten'], 'LKAB står för en stor del av kostnaden',
       'Vem betalar en stor del av flytten?', ['Gruvbolaget LKAB', 'Kommunen med skattepengar', 'Invånarna genom höjda hyror']],
     ['Warum sind die Gefühle gemischt?', ['Die Grube sichert die Stadt, kostet aber Heimat', 'Die umgesetzte Kirche gefällt kaum jemandem', 'Die Samen bekommen dafür neues Weideland'], 'Gruvan ger jobb och skatteintäkter, och utan den skulle Kiruna knappast finnas.',
       'Varför är känslorna blandade?', ['Gruvan ger jobb men kostar folk deras kvarter', 'Nästan ingen tycker om kyrkans nya plats', 'Samerna får nya betesmarker i utbyte']]],
  keep:[['Sprickor kryper närmare husen i den gamla stadskärnan.', 'Risse kriechen näher an die Häuser im alten Stadtkern heran.'],
        ['Vissa byggnader var för värdefulla för att rivas.', 'Manche Gebäude waren zu wertvoll, um sie abzureißen.'],
        ['Flytten väcker blandade känslor.', 'Der Umzug weckt gemischte Gefühle.']] },
{ id:'samer', topic:'Minderheiten', level:'C1', title:'Samernas rättigheter',
  body:`Samerna är Sveriges urfolk. De levde i Sápmi, som i dag sträcker sig över Norge, Sverige, Finland och Ryssland, långt innan det fanns några nationsgränser. Renskötseln är fortfarande en viktig del av kulturen, även om de flesta samer i dag har helt andra yrken.

Under 1900-talet förde staten en hård politik. Samiska barn skickades till nomadskolor, språket trycktes undan, och vid ett statligt institut för rasbiologi mätte forskare samers skallar. Sametinget, som är både ett folkvalt organ och en statlig myndighet, inrättades först 1993.

År 2020 kom en dom som fick stor betydelse. Högsta domstolen slog fast att Girjas sameby, och inte staten, har rätt att upplåta småviltsjakt och fiske på sitt område ovanför odlingsgränsen, alltså bestämma vem som får jaga och fiska där. Skälet var att samerna har använt marken sedan urminnes tider. Domen hyllades av många samer men väckte ilska hos en del jägare, och flera samer berättade efteråt om hot och trakasserier.

I september 2026 lämnade en sanningskommission sin slutrapport om statens politik mot samerna och dess följder. Kommissionen föreslår bland annat att staten ska be det samiska folket om ursäkt. Hur regeringen och riksdagen svarar är ännu inte avgjort.`,
  q:[['Was entschied das Oberste Gericht 2020?', ['Girjas, nicht der Staat, vergibt Jagd und Fischerei', 'Der Staat muss sich bei den Samen entschuldigen', 'Die Samen dürfen in ganz Schweden ohne Genehmigung jagen'], 'Högsta domstolen slog fast att Girjas sameby, och inte staten, har rätt att upplåta småviltsjakt och fiske på sitt område ovanför odlingsgränsen',
       'Vad beslutade Högsta domstolen 2020?', ['Girjas bestämmer över jakt och fiske, inte staten', 'Staten måste be samerna om ursäkt för sin politik', 'Samer får jaga i hela Sverige utan tillstånd']],
     ['Was zeigt die Reaktion auf das Urteil?', ['Es spaltete: Jubel bei Samen, Wut bei Jägern', 'Fast alle Seiten begrüßten das Urteil am Ende', 'Die Regierung hob das Urteil kurz darauf wieder auf'], 'Domen hyllades av många samer men väckte ilska hos en del jägare',
       'Vad visar reaktionerna på domen?', ['Den gladde samer men retade upp jägare', 'Nästan alla var till slut nöjda med den', 'Regeringen upphävde den kort därefter']],
     ['Wie steht es um eine Entschuldigung des Staates?', ['Vorgeschlagen, aber noch nicht entschieden', 'Der König hat sie 2026 ausgesprochen', 'Das Parlament hat sie abgelehnt'], 'Hur regeringen och riksdagen svarar är ännu inte avgjort.',
       'Hur är det med en ursäkt från staten?', ['Föreslagen, men ännu inte beslutad', 'Kungen framförde den 2026', 'Riksdagen har sagt nej till den']]],
  keep:[['Samerna är Sveriges urfolk.', 'Die Samen sind Schwedens indigenes Volk.'],
        ['Under 1900-talet förde staten en hård politik.', 'Im 20. Jahrhundert verfolgte der Staat eine harte Politik.'],
        ['Skälet var att samerna har använt marken sedan urminnes tider.', 'Der Grund war, dass die Samen das Land seit unvordenklichen Zeiten genutzt haben.']] },
{ id:'friskolor', topic:'Bildung', level:'B2', title:'Skolor med vinst',
  body:`År 1992 genomförde regeringen Bildt en skolreform som har gjort Sverige ganska unikt. Sedan dess följer en skolpeng med varje elev, och familjen väljer skola. Pengarna går dit, oavsett om skolan drivs av kommunen, av en stiftelse eller av ett privat företag.

Det ovanliga är att aktiebolag får driva skolor och dela ut vinst till ägarna. Internationellt är det sällsynt att skattefinansierade skolor får gå med vinst. I Sverige är friskolorna avgiftsfria för familjerna, och den största skolkoncernen är börsnoterad.

Friskolorna har vuxit snabbt. Läsåret 2025/26 gick ungefär var sjätte grundskoleelev och nästan var tredje gymnasieelev i en fristående skola.

Anhängarna menar att valfriheten har gett fler alternativ och tvingat de kommunala skolorna att bli bättre. Kritikerna pekar på att vinstdrivande skolor ofta har färre behöriga lärare och att betygen har stigit snabbare än kunskaperna. De varnar också för att elever med välutbildade föräldrar samlas i vissa skolor, medan andra skolor får de tyngsta uppgifterna.

Forskningen ger inget entydigt svar, och frågan har delat riksdagen i årtionden.`,
  q:[['Was ist am schwedischen System international ungewöhnlich?', ['Schulen auf Steuerkosten dürfen Gewinn machen', 'Freie Schulen dürfen Schulgeld verlangen', 'Familien können die Schule frei wählen'], 'Internationellt är det sällsynt att skattefinansierade skolor får gå med vinst.',
       'Vad är ovanligt med det svenska systemet?', ['Ägare får tjäna pengar på skattebetalda skolor', 'Friskolor får ta ut avgifter av familjerna', 'Familjerna får själva välja skola']],
     ['Was spricht laut den Anhängern für das System?', ['Mehr Auswahl und Druck auf kommunale Schulen', 'Bessere Noten bei gleichem Wissen', 'Weniger Kosten für den Staat und die Familien'], 'Anhängarna menar att valfriheten har gett fler alternativ och tvingat de kommunala skolorna att bli bättre.',
       'Vad talar enligt anhängarna för systemet?', ['Fler val och press på kommunens skolor', 'Högre betyg trots samma kunskaper', 'Lägre kostnader för stat och familjer']],
     ['Was sagt die Forschung?', ['Keine eindeutige Antwort', 'Freie Schulen sind klar besser', 'Kommunale Schulen schneiden klar besser ab'], 'Forskningen ger inget entydigt svar',
       'Vad säger forskningen?', ['Den ger inget tydligt svar', 'Friskolor är klart bättre', 'Kommunala skolor är klart bättre']]],
  keep:[['Sedan dess följer en skolpeng med varje elev, och familjen väljer skola.', 'Seitdem bekommt jedes Kind einen Schulgutschein mit, und die Familie wählt die Schule.'],
        ['Friskolorna har vuxit snabbt.', 'Die freien Schulen sind schnell gewachsen.'],
        ['Forskningen ger inget entydigt svar, och frågan har delat riksdagen i årtionden.', 'Die Forschung gibt keine eindeutige Antwort, und die Frage spaltet den Reichstag seit Jahrzehnten.']] },
{ id:'nato', topic:'Politik', level:'B2', title:'Från alliansfrihet till Nato',
  body:`Sverige har inte varit i krig sedan 1814. Under den långa freden växte bilden av ett neutralt land fram, en medlare mellan öst och väst. Under kalla kriget samarbetade Sverige visserligen i hemlighet med västmakterna, men officiellt stod landet utanför alla allianser.

Efter Rysslands fullskaliga invasion av Ukraina i februari 2022 svängde opinionen snabbt. Socialdemokraterna, som länge hade sagt nej, ändrade ståndpunkt, och i maj samma år lämnade Sverige in sin ansökan. Turkiet och Ungern dröjde med att godkänna den, så det tog nästan två år. Den 7 mars 2024 blev Sverige Natos 32:a medlem.

Försvaret byggs nu upp igen. Värnplikten, som hade vilat sedan 2010, aktiverades på nytt 2017 och gäller både kvinnor och män. I november 2024 fick alla hushåll en broschyr om hur man förbereder sig för kris och krig, med råd om vatten, mat och radio.

Kritiker menar att Sverige har gett upp en roll som fredsmäklare. Anhängarna svarar att neutraliteten aldrig var så neutral som den såg ut och att ett litet land behöver allierade.`,
  q:[['Was sagen die Befürworter über die frühere Neutralität?', ['Sie war nie so neutral, wie sie aussah', 'Sie hat Schweden 200 Jahre Frieden gebracht', 'Sie war ein Vorbild für Europa'], 'Anhängarna svarar att neutraliteten aldrig var så neutral som den såg ut',
       'Vad säger anhängarna om den tidigare neutraliteten?', ['Den var aldrig helt på riktigt', 'Den gav Sverige tvåhundra år av fred', 'Den var en förebild för Europa']],
     ['Warum drehte sich die Meinung 2022 so schnell?', ['Russland überfiel die Ukraine', 'Die Türkei drängte Schweden zum Beitritt', 'Die Wehrpflicht wurde wieder eingeführt'], 'Efter Rysslands fullskaliga invasion av Ukraina i februari 2022 svängde opinionen snabbt.',
       'Varför svängde opinionen så snabbt 2022?', ['Ryssland gick in i Ukraina', 'Turkiet pressade Sverige att gå med', 'Värnplikten infördes på nytt']],
     ['Was tat Schweden schon im Kalten Krieg?', ['Heimlich mit dem Westen zusammenarbeiten', 'Offiziell einem Bündnis beitreten', 'Offen mit der Sowjetunion verhandeln'], 'Under kalla kriget samarbetade Sverige visserligen i hemlighet med västmakterna',
       'Vad gjorde Sverige redan under kalla kriget?', ['Samarbetade med väst i hemlighet', 'Gick officiellt med i en allians', 'Förhandlade öppet med Sovjetunionen']]],
  keep:[['Efter Rysslands fullskaliga invasion av Ukraina i februari 2022 svängde opinionen snabbt.', 'Nach Russlands Großangriff auf die Ukraine im Februar 2022 schlug die öffentliche Meinung schnell um.'],
        ['Försvaret byggs nu upp igen.', 'Die Verteidigung wird jetzt wieder aufgebaut.'],
        ['Kritiker menar att Sverige har gett upp en roll som fredsmäklare.', 'Kritiker meinen, Schweden habe eine Rolle als Friedensvermittler aufgegeben.']] },
{ id:'systembolaget', topic:'Alltag', level:'B2', title:'Systembolaget',
  body:`Den som vill köpa vin, sprit eller starköl i en svensk butik måste gå till Systembolaget. Det statliga bolaget har ensamrätt på att sälja alkohol till privatpersoner, och man måste vara 20 år för att handla där. Butikerna har begränsade öppettider och är stängda på söndagar.

Bakgrunden är en lång kamp mot supandet. År 1922 röstade svenskarna om ett totalförbud mot alkohol, och förbudet föll knappt: 51 procent röstade nej. I stället fortsatte man med motboken, som redan hade införts några år tidigare. Den gav varje köpare en personlig ranson av sprit, och gifta kvinnor fick sällan någon egen motbok. Systemet avskaffades först 1955.

När Sverige gick med i EU 1995 fick monopolet finnas kvar, eftersom det motiveras med folkhälsan. Butikerna får inte locka till köp: det finns inga extrapriser, och personalen ska be om legitimation om kunden ser ut att vara under 25.

Många utländska besökare tycker att reglerna är krångliga. Ändå är monopolet populärt. I mätningar vill en klar majoritet av svenskarna behålla det, delvis för att sortimentet är stort och personalen kunnig.`,
  q:[['Womit wird das Monopol begründet?', ['Mit der Volksgesundheit', 'Mit Einnahmen für den Staat', 'Mit dem Schutz kleiner Brauereien'], 'När Sverige gick med i EU 1995 fick monopolet finnas kvar, eftersom det motiveras med folkhälsan.',
       'Hur motiveras monopolet?', ['Med att det är bra för folkhälsan', 'Med att staten behöver inkomsterna', 'Med att små bryggerier ska skyddas']],
     ['Was zeigt die Abstimmung von 1922?', ['Das Land war in der Alkoholfrage gespalten', 'Eine knappe Mehrheit wollte ein Verbot', 'Alkohol war damals kaum ein Thema'], 'År 1922 röstade svenskarna om ett totalförbud mot alkohol, och förbudet föll knappt: 51 procent röstade nej.',
       'Vad visar folkomröstningen 1922?', ['Landet var delat i alkoholfrågan', 'En knapp majoritet ville ha förbud', 'Alkohol var knappast någon stor fråga']],
     ['Was war an der Motbok ungerecht?', ['Verheiratete Frauen bekamen selten eine eigene', 'Sie galt nur in den großen Städten', 'Junge Männer bekamen die größte Ration überhaupt'], 'gifta kvinnor fick sällan någon egen motbok',
       'Vad var orättvist med motboken?', ['Gifta kvinnor fick sällan en egen', 'Den gällde bara i de stora städerna', 'Unga män fick den största ransonen']]],
  keep:[['Butikerna har begränsade öppettider och är stängda på söndagar.', 'Die Läden haben eingeschränkte Öffnungszeiten und sind sonntags geschlossen.'],
        ['Systemet avskaffades först 1955.', 'Das System wurde erst 1955 abgeschafft.'],
        ['Ändå är monopolet populärt.', 'Trotzdem ist das Monopol beliebt.']] },
{ id:'miljonprogrammet', topic:'Wohnen', level:'B2', title:'Miljonprogrammet',
  body:`I mitten av 1960-talet var bostadsbristen akut. Folk flyttade från landsbygden till städerna, och många bodde trångt i gamla lägenheter utan badrum. Riksdagen beslutade därför att en miljon bostäder skulle byggas på tio år, och mellan 1965 och 1974 blev det faktiskt drygt en miljon.

Bilden av miljonprogrammet domineras av grå betonghus i förorter som Rinkeby, Rosengård eller Hammarkullen. Men ungefär en tredjedel av bostäderna var villor och radhus. För sin tid var lägenheterna dessutom moderna, med rymliga kök, balkong och grönområden mellan husen.

Redan efter några år fick en del områden dåligt rykte. De som hade råd flyttade vidare, och lägenheterna gick till dem som hade svårast att få bostad någon annanstans, ofta nyanlända. I dag finns flera av områdena på polisens lista över utsatta områden, med hög arbetslöshet och problem med kriminella nätverk.

Samtidigt bor ungefär var fjärde invånare i Sverige i en bostad från de här åren, och många trivs. Husen behöver renoveras, men kraftiga hyreshöjningar efter renoveringar tvingar ibland ut de boende. Frågan är hur man rustar upp utan att driva bort dem som bor där.`,
  q:[['Warum wurde das Programm beschlossen?', ['Akute Wohnungsnot durch Zuzug in die Städte', 'Alte Häuser mussten Autobahnen weichen', 'Die Industrie brauchte neue Fabriken'], 'I mitten av 1960-talet var bostadsbristen akut.',
       'Varför beslutade man om programmet?', ['Det fanns för få bostäder i städerna', 'Gamla hus måste ge plats åt motorvägar', 'Industrin behövde nya fabriker']],
     ['Was stimmt am Bild der grauen Betonvorstädte nicht ganz?', ['Etwa ein Drittel waren Villen und Reihenhäuser', 'Die meisten Häuser waren aus Holz', 'Fast alle Wohnungen entstanden in den alten Innenstädten'], 'Men ungefär en tredjedel av bostäderna var villor och radhus.',
       'Vad stämmer inte riktigt i bilden av grå betongförorter?', ['Ungefär var tredje bostad var ett småhus', 'De flesta husen var av trä', 'Nästan alla lägenheter byggdes i innerstaden']],
     ['Wie entstand der schlechte Ruf mancher Viertel?', ['Wer es sich leisten konnte, zog weg', 'Die Wohnungen waren von Anfang an veraltet', 'Die Polizei setzte sie auf eine Liste'], 'De som hade råd flyttade vidare',
       'Hur fick vissa områden dåligt rykte?', ['De som hade pengar flyttade därifrån', 'Lägenheterna var omoderna från början', 'Polisen satte upp dem på en lista']]],
  keep:[['I mitten av 1960-talet var bostadsbristen akut.', 'Mitte der 1960er-Jahre war die Wohnungsnot akut.'],
        ['Redan efter några år fick en del områden dåligt rykte.', 'Schon nach wenigen Jahren bekamen manche Viertel einen schlechten Ruf.'],
        ['Frågan är hur man rustar upp utan att driva bort dem som bor där.', 'Die Frage ist, wie man saniert, ohne die Menschen zu vertreiben, die dort wohnen.']] },
{ id:'dagenh', topic:'Geschichte', level:'B2', title:'Dagen H',
  body:`Fram till hösten 1967 körde svenskarna på vänster sida av vägen, trots att grannländerna sedan länge hade högertrafik. De flesta bilar hade dessutom ratten till vänster, vilket gjorde omkörningar på smala landsvägar riskabla.

År 1955 fick folket säga sitt i en folkomröstning. Svaret var tydligt: nästan 83 procent röstade nej till högertrafik. Ändå beslutade riksdagen åtta år senare att byta sida. Omröstningen hade bara varit rådgivande.

Förberedelserna tog fyra år. Omkring 350 000 vägskyltar skulle flyttas eller bytas ut, korsningar byggas om och bussar förses med dörrar på höger sida. En stor informationskampanj nådde varenda hushåll, och tv ordnade till och med en tävling om den bästa låten om högertrafik.

Själva bytet skedde en söndagsmorgon, den 3 september. Mellan klockan ett och sex fick bara nödvändiga fordon köra. Tio minuter före fem skulle alla stanna, försiktigt byta körfält och stanna igen. Klockan fem prick rullade Sverige vidare på höger sida.

Under de följande veckorna sjönk antalet olyckor kraftigt, troligen för att alla körde ovanligt försiktigt. Effekten höll dock inte i sig. År 1969 var olyckstalen tillbaka på samma nivå som före omläggningen.`,
  q:[['Warum konnte der Reichstag trotz 83 Prozent Nein umstellen?', ['Die Abstimmung war nur beratend', 'Eine zweite Abstimmung ergab ein Ja', 'Die Nachbarländer verlangten es per Vertrag'], 'Omröstningen hade bara varit rådgivande.',
       'Hur kunde riksdagen byta sida trots 83 procent nej?', ['Folkomröstningen var inte bindande', 'En andra omröstning gav ett ja', 'Grannländerna krävde det i ett avtal']],
     ['Was machte den Linksverkehr gefährlich?', ['Mit Lenkrad links war Überholen riskant', 'Busse hatten Türen auf der falschen Seite', 'Die Schilder standen auf der falschen Straßenseite'], 'De flesta bilar hade dessutom ratten till vänster, vilket gjorde omkörningar på smala landsvägar riskabla.',
       'Vad gjorde vänstertrafiken farlig?', ['Med vänsterratt var det svårt att köra om', 'Bussarna hade dörrar på fel sida', 'Skyltarna stod på fel sida av vägen']],
     ['Warum gab es zuerst weniger Unfälle?', ['Alle fuhren ungewöhnlich vorsichtig', 'Viele ließen das Auto ganz stehen', 'Es galt ein Tempolimit von 30'], 'troligen för att alla körde ovanligt försiktigt',
       'Varför blev olyckorna först färre?', ['Alla tog det ovanligt lugnt', 'Många lät bilen stå helt och hållet', 'Man fick köra i högst 30']]],
  keep:[['Ändå beslutade riksdagen åtta år senare att byta sida.', 'Trotzdem beschloss der Reichstag acht Jahre später, die Seite zu wechseln.'],
        ['Klockan fem prick rullade Sverige vidare på höger sida.', 'Um Punkt fünf rollte Schweden auf der rechten Seite weiter.'],
        ['Effekten höll dock inte i sig.', 'Die Wirkung hielt allerdings nicht an.']] },
{ id:'kalleanka', topic:'Bräuche', level:'B2', title:'Kalle Anka klockan tre',
  body:`I Sverige firas julen på julafton, den 24 december, och mitt på eftermiddagen stannar landet. Klockan tre sätter sig miljontals människor framför tv:n för att se Kalle Anka och hans vänner önskar god jul, en timme med gamla Disneyfilmer som SVT har visat varje julafton sedan 1960.

Programmet består av korta tecknade filmer och klipp ur långfilmer som Askungen och Lady och Lufsen. Nästan allt är sig likt år efter år, och just det är poängen. Många kan replikerna utantill och skrattar på samma ställen som alltid.

Att traditionen slog rot har en enkel förklaring. När programmet började sändas fanns det bara en tv-kanal i Sverige, och tecknad film från USA var en sällsynthet. På 1970-talet kritiserades programmet för att vara reklam för ett amerikanskt storföretag, men när SVT ville ta bort det blev protesterna så kraftiga att planerna lades ner.

Under den timmen får larmcentralerna märkbart färre samtal, något som kallas Kalle Anka-effekten. Rekordet sattes 2020, då drygt 4,5 miljoner såg programmet. Sedan dess har siffrorna sjunkit, men 2025 tittade ändå nästan 3 miljoner, närmare var tredje svensk.`,
  q:[['Warum schlug die Tradition Wurzeln?', ['Ein einziger Sender, Trickfilme waren selten', 'Disney bezahlte SVT für die Sendezeit', 'Die Kirche empfahl die Sendung'], 'När programmet började sändas fanns det bara en tv-kanal i Sverige, och tecknad film från USA var en sällsynthet.',
       'Hur blev programmet en tradition?', ['Det fanns en enda kanal och få tecknade filmer', 'Disney betalade SVT för sändningstiden', 'Kyrkan rekommenderade programmet']],
     ['Warum stört es niemanden, dass sich jedes Jahr alles wiederholt?', ['Gerade das Gleichbleibende ist der Reiz', 'Neue Filme wären zu teuer', 'SVT darf aus Lizenzgründen nichts ändern'], 'Nästan allt är sig likt år efter år, och just det är poängen.',
       'Varför stör det ingen att allt upprepas varje år?', ['Det är just det som är charmen', 'Nya filmer skulle bli för dyra', 'SVT får inte ändra något enligt avtalet']],
     ['Was geschah, als SVT die Sendung streichen wollte?', ['Proteste stoppten den Plan', 'Sie lief ein Jahr lang auf einem anderen Sender', 'Man kürzte sie auf eine halbe Stunde'], 'när SVT ville ta bort det blev protesterna så kraftiga att planerna lades ner',
       'Vad hände när SVT ville lägga ner programmet?', ['Folk protesterade och SVT gav sig', 'Det gick ett år i en annan kanal', 'Det kortades till en halvtimme']]],
  keep:[['Nästan allt är sig likt år efter år, och just det är poängen.', 'Fast alles bleibt Jahr für Jahr gleich, und genau darum geht es.'],
        ['Att traditionen slog rot har en enkel förklaring.', 'Dass die Tradition Wurzeln schlug, hat eine einfache Erklärung.'],
        ['Sedan dess har siffrorna sjunkit, men 2025 tittade ändå nästan 3 miljoner, närmare var tredje svensk.', 'Seitdem sind die Zahlen gesunken, aber 2025 sahen trotzdem fast 3 Millionen zu, beinahe jeder dritte Schwede.']] },
{ id:'studentflak', topic:'Bräuche', level:'B2', title:'Studentflaket',
  body:`I början av juni hör man dem långt innan man ser dem: lastbilar och traktorer med släp, fulla av sjungande ungdomar i vita mössor. Det är elever som just har tagit studenten, alltså gått ut gymnasiet, och som nu firar på ett studentflak.

Dagen börjar ofta med champagnefrukost. Sedan kommer utspringet: klassen rusar ut ur skolan, där släkt och vänner väntar med stora skyltar som visar studentens barnbild. Därefter kliver klassen upp på flaket, pyntat med ballonger och en banderoll med en skämtsam slogan, och åker runt i stan med hög musik.

Egentligen får man inte åka på ett flak, men för studentfiranden finns ett undantag med stränga villkor. Flaket får köra högst 20 kilometer i timmen och bara på vägar där hastighetsgränsen är högst 70. Räcket bör vara minst 110 centimeter högt, föraren ska ha fyllt 21 år och polisen ska meddelas i förväg.

Reglerna har vuxit fram efter flera olyckor där studenter har ramlat av och skadats, i enstaka fall dödligt. Polisen rekommenderar därför flakvärdar, personer som inte själva firar och som håller kontakt med föraren.

Under pandemin 2020 och 2021 var flaken förbjudna, och en del studenter protesterade. Sedan 2022 rullar de igen.`,
  q:[['Warum gelten so strenge Regeln?', ['Es gab Unfälle mit Verletzten und Toten', 'Anwohner beschwerten sich jahrelang über den Lärm', 'Die Pandemie brachte neue Gesetze'], 'Reglerna har vuxit fram efter flera olyckor där studenter har ramlat av och skadats, i enstaka fall dödligt.',
       'Varför är reglerna så stränga?', ['Folk har skadats och några har dött', 'Grannar klagade i åratal på ljudet', 'Pandemin ledde till nya lagar']],
     ['Wer ist ein „flakvärd“?', ['Wer nicht mitfeiert und den Fahrer erreicht', 'Der Lehrer, der die Klasse begleitet', 'Ein Polizist, der auf dem Flak mitfährt'], 'Polisen rekommenderar därför flakvärdar, personer som inte själva firar och som håller kontakt med föraren.',
       'Vad är en flakvärd?', ['Någon som inte firar och kan nå föraren', 'Läraren som följer med klassen på flaket', 'En polis som åker med på flaket']],
     ['Ist das Mitfahren auf einem Flak eigentlich erlaubt?', ['Nein, es gibt nur eine Ausnahme', 'Ja, auf allen Straßen bis Tempo 70', 'Ja, wenn die Polizei es vorher genehmigt'], 'Egentligen får man inte åka på ett flak, men för studentfiranden finns ett undantag med stränga villkor.',
       'Får man egentligen åka på ett flak?', ['Nej, men studenter har ett undantag', 'Ja, på alla vägar upp till 70', 'Ja, om polisen först har godkänt det']]],
  keep:[['Dagen börjar ofta med champagnefrukost.', 'Der Tag beginnt oft mit einem Champagnerfrühstück.'],
        ['Egentligen får man inte åka på ett flak, men för studentfiranden finns ett undantag med stränga villkor.', 'Eigentlich darf man nicht auf einer Ladefläche mitfahren, aber für Abifeiern gibt es eine Ausnahme mit strengen Auflagen.'],
        ['Sedan 2022 rullar de igen.', 'Seit 2022 rollen sie wieder.']] },
{ id:'almedalen', topic:'Politik', level:'B2', title:'Almedalsveckan',
  body:`En julidag 1968 klev utbildningsministern Olof Palme upp på ett lastbilsflak i parken Almedalen i Visby, åtminstone enligt berättelsen, och talade till semesterfirare. Han tillbringade somrarna på Gotland, och mötet var improviserat. Ingen kunde ana att det var början på en av Sveriges största politiska traditioner.

I dag samlas politiker, myndigheter, företag, organisationer och journalister i Visby en vecka i slutet av juni. Varje riksdagsparti får en halv dag, och partiledarnas tal i parken sänds direkt i tv. Runt omkring pågår seminarier, debatter och mingel i den medeltida staden innanför ringmuren.

Veckan har vuxit kraftigt. År 1998 hölls sex seminarier, men före pandemin var det över 4 000 programpunkter. År 2026 genomfördes drygt 3 100 evenemang med omkring 1 800 arrangörer.

Alla är inte förtjusta. Kritiker menar att veckan har blivit en mässa för lobbyister och pr-byråer, och Skattebetalarnas förening har ifrågasatt att kommuner och myndigheter lägger skattepengar på resor till Gotland. Anhängarna svarar att det är unikt att vem som helst kan gå fram till en minister och ställa en fråga.

Traditionen har inte alltid varit självklar. Sommaren efter mordet på Palme 1986 kom bara två partier. Sedan dess har liknande veckor startats i Norge, Danmark och Estland.`,
  q:[['Wie sicher ist die Geschichte vom Anfang 1968?', ['So wird es erzählt, belegt ist es nicht', 'Ganz sicher, es gibt Fernsehbilder davon', 'Sicher, Palme sprach dort als Ministerpräsident'], 'åtminstone enligt berättelsen',
       'Hur säker är berättelsen om 1968?', ['Så brukar det berättas, men det är inte belagt', 'Helt säker, det finns tv-bilder från dagen', 'Säker, Palme talade där som statsminister']],
     ['Was kritisiert der Steuerzahlerverband?', ['Steuergeld für Reisen von Behörden nach Gotland', 'Dass Lobbyisten den Ministern Geld anbieten', 'Dass die Parteien für ihre Reden Eintritt verlangen'], 'Skattebetalarnas förening har ifrågasatt att kommuner och myndigheter lägger skattepengar på resor till Gotland',
       'Vad kritiserar Skattebetalarnas förening?', ['Att skattepengar går till resor dit', 'Att lobbyister erbjuder ministrar pengar', 'Att partierna tar inträde till talen']],
     ['Was halten die Befürworter dagegen?', ['Jeder kann einen Minister direkt ansprechen', 'Die Woche bringt Gotland viele Touristen', 'Die Seminare sind alle kostenlos'], 'Anhängarna svarar att det är unikt att vem som helst kan gå fram till en minister och ställa en fråga.',
       'Vad svarar anhängarna?', ['Vem som helst kan prata med en minister', 'Veckan lockar många turister till Gotland', 'Alla seminarier är gratis']]],
  keep:[['Ingen kunde ana att det var början på en av Sveriges största politiska traditioner.', 'Niemand konnte ahnen, dass das der Anfang einer der größten politischen Traditionen Schwedens war.'],
        ['Alla är inte förtjusta.', 'Nicht alle sind begeistert.'],
        ['Traditionen har inte alltid varit självklar.', 'Die Tradition war nicht immer selbstverständlich.']] },
{ id:'vargen', topic:'Natur', level:'C1', title:'Vargen delar Sverige',
  body:`Få djur väcker så starka känslor i Sverige som vargen. I mitten av 1800-talet fanns den i nästan hela landet, men den förföljdes hårt, och när den fredades 1966 fanns bara en handfull kvar. I början av 1980-talet fick ett invandrat par valpar i Värmland. Nästan hela dagens stam härstammar från ett fåtal djur, och inaveln är ett av de största problemen.

Vintern 2025/26 räknades omkring 355 vargar i Sverige, de flesta i mellersta delen av landet. För många på landsbygden är det alldeles för många, eftersom vargar river får och dödar jakthundar. Andra ser vargen som en självklar del av naturen och menar att konflikterna kan minskas med stängsel och ersättning.

Politiskt handlar striden om ett tal, referensvärdet, alltså det minsta antal vargar som behövs för att stammen ska anses livskraftig. Tidigare låg det på 300. År 2025 sänkte regeringen det till 170, men EU-kommissionen menade att siffran saknade vetenskapligt stöd. Domstolarna stoppade därför all licensjakt vintern 2026.

I augusti 2026 höjde regeringen värdet till 220. I oktober beslutade länsstyrelserna att 72 vargar får fällas under vintern 2027, vilket skulle bli den näst största vargjakten hittills. Naturskyddsföreningen anser att jakten äventyrar stammens framtid. Jägareförbundet hade å sin sida kritiserat skarpt att förra vinterns jakt stoppades.`,
  q:[['Warum ist Inzucht ein großes Problem?', ['Fast alle stammen von wenigen Tieren ab', 'Die Wölfe leben alle in Värmland', 'Die Jagd trifft vor allem gesunde Tiere'], 'Nästan hela dagens stam härstammar från ett fåtal djur, och inaveln är ett av de största problemen.',
       'Varför är inaveln ett så stort problem?', ['Nästan alla härstammar från några få djur', 'Alla vargar lever i Värmland', 'Jakten drabbar framför allt friska djur']],
     ['Worum dreht sich der politische Streit eigentlich?', ['Um die Mindestzahl für einen lebensfähigen Bestand', 'Um die Höhe der Entschädigung für gerissene Schafe', 'Um Zäune um alle Weiden auf dem Land'], 'Politiskt handlar striden om ett tal, referensvärdet, alltså det minsta antal vargar som behövs för att stammen ska anses livskraftig.',
       'Vad handlar den politiska striden egentligen om?', ['Hur många vargar som minst behövs', 'Hur mycket ersättning fårägare ska få', 'Om alla betesmarker ska få stängsel']],
     ['Warum stoppten die Gerichte die Jagd im Winter 2026?', ['Der Wert 170 war nicht wissenschaftlich gestützt', 'Die EU hatte jede Wolfsjagd in Schweden grundsätzlich verboten', 'Es gab weniger als 300 Wölfe im ganzen Land'], 'men EU-kommissionen menade att siffran saknade vetenskapligt stöd',
       'Varför stoppade domstolarna jakten vintern 2026?', ['Det saknades forskning bakom siffran 170', 'EU hade förbjudit all vargjakt i Sverige', 'Det fanns färre än 300 vargar i landet']]],
  keep:[['Få djur väcker så starka känslor i Sverige som vargen.', 'Kaum ein Tier weckt in Schweden so starke Gefühle wie der Wolf.'],
        ['Nästan hela dagens stam härstammar från ett fåtal djur, och inaveln är ett av de största problemen.', 'Fast der ganze heutige Bestand stammt von wenigen Tieren ab, und die Inzucht ist eines der größten Probleme.'],
        ['Tidigare låg det på 300.', 'Früher lag er bei 300.']] },
{ id:'vasaloppet', topic:'Sport', level:'B2', title:'Vasaloppet',
  body:`Vintern 1520–21 försökte den unge adelsmannen Gustav Eriksson få männen i Mora att resa sig mot den danske kungen. De vägrade, och han flydde på skidor västerut mot Norge. Kort därefter ångrade sig moraborna och skickade två skickliga skidlöpare, Engelbrekt och Lars, efter honom. Enligt berättelsen hann de upp honom i Sälen. Två år senare valdes han till kung och gick till historien som Gustav Vasa.

År 1922 föreslog en tidningsredaktör från Mora ett skidlopp till minne av flykten, och den 19 mars samma år stod 119 åkare på startlinjen. Av praktiska skäl gick loppet åt motsatt håll, från Sälen till Mora, och så är det fortfarande.

I dag räknas Vasaloppet som världens äldsta och största längdskidlopp. Den första söndagen i mars startar närmare 15 000 åkare samtidigt i Berga by utanför Sälen, och sträckan är 90 kilometer i klassisk stil. Över målportalen i Mora står loppets motto: I fäders spår för framtids segrar.

Kvinnorna fick vänta länge. År 1923 åkte Margit Nordin hela sträckan och hyllades i mål, men kort därefter förbjöds kvinnor att delta. Förbudet hävdes först 1981, och sedan 1997 koras även en officiell vinnare bland damerna.

Ingen har vunnit fler gånger än Nils Karlsson, känd som Mora-Nisse, med nio segrar.`,
  q:[['Warum führt das Rennen von Sälen nach Mora?', ['Aus praktischen Gründen, umgekehrt zur Flucht', 'Weil Gustav von Sälen nach Mora floh', 'Weil die Läufer aus Mora ihn bis nach Norwegen verfolgten'], 'Av praktiska skäl gick loppet åt motsatt håll, från Sälen till Mora, och så är det fortfarande.',
       'Varför går loppet från Sälen till Mora?', ['Av praktiska skäl, tvärtemot flykten', 'För att Gustav flydde från Sälen till Mora', 'För att löparna från Mora följde honom till Norge']],
     ['Warum schickten die Männer aus Mora Gustav Läufer hinterher?', ['Sie hatten es sich anders überlegt', 'Sie wollten ihn an die Dänen ausliefern', 'Der dänische König hatte es befohlen'], 'Kort därefter ångrade sig moraborna och skickade två skickliga skidlöpare, Engelbrekt och Lars, efter honom.',
       'Varför skickade moraborna skidlöpare efter Gustav?', ['De hade ändrat sig', 'De ville lämna ut honom till danskarna', 'Den danske kungen hade befallt det']],
     ['Was zeigt die Geschichte der Frauen beim Vasaloppet?', ['Nach Nordins Lauf 1923 wurden Frauen ausgeschlossen', 'Frauen liefen von Anfang an mit eigener Wertung', 'Margit Nordin gewann 1923 das ganze Rennen'], 'År 1923 åkte Margit Nordin hela sträckan och hyllades i mål, men kort därefter förbjöds kvinnor att delta.',
       'Vad visar historien om kvinnorna i Vasaloppet?', ['Efter Nordins lopp 1923 fick de inte vara med', 'De hade en egen klass redan från början', 'Margit Nordin vann hela loppet 1923']]],
  keep:[['Enligt berättelsen hann de upp honom i Sälen.', 'Der Überlieferung nach holten sie ihn in Sälen ein.'],
        ['Kvinnorna fick vänta länge.', 'Die Frauen mussten lange warten.'],
        ['Förbudet hävdes först 1981, och sedan 1997 koras även en officiell vinnare bland damerna.', 'Das Verbot wurde erst 1981 aufgehoben, und seit 1997 wird auch eine offizielle Siegerin bei den Frauen gekürt.']] },
{ id:'alvamyrdal', topic:'Persönlichkeiten', level:'C1', title:'Alva Myrdal',
  body:`Alva Myrdal, född 1902 i Uppsala, hör till 1900-talets mest inflytelserika svenskar. Tillsammans med sin man, nationalekonomen Gunnar Myrdal, gav hon 1934 ut boken Kris i befolkningsfrågan. Födelsetalen sjönk, och paret menade att samhället måste ta ett större ansvar för barnfamiljerna, bland annat genom förskolor, så att kvinnor kunde förvärvsarbeta och ändå bilda familj. Boken satte frågan på den politiska dagordningen, och många av idéerna blev senare en del av välfärdsstaten.

Boken har också en mörk sida. Den förordade sterilisering av människor som ansågs olämpliga som föräldrar, en tanke som då hade brett stöd men som senare har fått hård kritik.

Efter andra världskriget gick Alva Myrdal ut i världen. År 1949 blev hon chef för en avdelning inom FN, som första kvinna på en så hög post, och därefter ledde hon Unescos samhällsvetenskapliga avdelning. Åren 1955–1961 var hon Sveriges ambassadör i Indien.

Hennes stora fråga blev nedrustningen. Från 1962 ledde hon den svenska delegationen vid förhandlingarna i Genève, och 1966–1973 var hon statsråd med ansvar för nedrustning. Hon kritiserade både USA och Sovjetunionen för kapprustningen. År 1982 fick hon Nobels fredspris tillsammans med mexikanen Alfonso García Robles.`,
  q:[['Warum forderten die Myrdals Vorschulen?', ['Damit Frauen arbeiten und Familien gründen konnten', 'Damit der Staat die Erziehung bestimmen konnte', 'Damit Kinder früher lesen lernten'], 'så att kvinnor kunde förvärvsarbeta och ändå bilda familj',
       'Varför ville paret Myrdal ha förskolor?', ['Kvinnor skulle kunna ha både jobb och barn', 'Staten skulle kunna styra uppfostran', 'Barn skulle lära sig läsa tidigare']],
     ['Wie sieht man ihre Forderung nach Sterilisierung heute?', ['Damals breit getragen, heute scharf kritisiert', 'Sie war schon damals ein Skandal', 'Sie gilt bis heute als vernünftige Gesundheitspolitik'], 'en tanke som då hade brett stöd men som senare har fått hård kritik',
       'Hur ser man på bokens tankar om sterilisering?', ['De var accepterade då men kritiseras hårt nu', 'De väckte skandal redan när boken kom ut', 'De anses fortfarande vara god hälsopolitik']],
     ['Wen kritisierte sie wegen des Wettrüstens?', ['Die USA und die Sowjetunion', 'Vor allem die Sowjetunion und ihre Verbündeten', 'Nur die Atommächte in Westeuropa'], 'Hon kritiserade både USA och Sovjetunionen för kapprustningen.',
       'Vilka kritiserade hon för kapprustningen?', ['Båda supermakterna', 'Framför allt Sovjetunionen och dess allierade', 'Bara kärnvapenmakterna i Västeuropa']]],
  keep:[['Boken har också en mörk sida.', 'Das Buch hat auch eine dunkle Seite.'],
        ['Efter andra världskriget gick Alva Myrdal ut i världen.', 'Nach dem Zweiten Weltkrieg ging Alva Myrdal hinaus in die Welt.'],
        ['Hennes stora fråga blev nedrustningen.', 'Ihr großes Thema wurde die Abrüstung.']] },
{ id:'meankieli', topic:'Sprache', level:'C1', title:'Meänkieli – vårt språk',
  body:`I Tornedalen, längs älven som skiljer Sverige från Finland, talar många ett språk som de flesta svenskar aldrig har hört. Det heter meänkieli, vilket betyder vårt språk. Det är nära släkt med finskan men har tagit upp många ord från svenskan.

Länge kallades det finska eller tornedalsfinska. När staten byggde skolor i Tornedalen i slutet av 1800-talet blev svenska det enda undervisningsspråket, trots att de flesta barn talade finska. Många äldre har berättat att de fick skämmas för sitt modersmål, och i många familjer fördes språket inte vidare till barnen. Det finns till och med ett ord för den som inte talar sitt eget språk: ummikko.

År 2000 blev meänkieli ett av Sveriges fem nationella minoritetsspråk, tillsammans med samiska, finska, romani chib och jiddisch. Det ger bland annat rätt att använda språket hos myndigheter i vissa kommuner. Hur många som talar det vet ingen säkert, och uppskattningarna går kraftigt isär.

Hösten 2023 lämnade en sannings- och försoningskommission sin slutrapport, Som om vi aldrig funnits. Den beskriver hur statens försvenskningspolitik nedvärderade minoritetens språk och kultur, och föreslår bland annat en offentlig ursäkt.

För en bred publik blev Tornedalen känt genom Mikael Niemis roman Populärmusik från Vittula, som utspelar sig i Pajala och fick Augustpriset år 2000.`,
  q:[['Warum wurde die Sprache in vielen Familien nicht weitergegeben?', ['Die Schule ließ Kinder sich für sie schämen', 'Die Kinder sprachen lieber Finnisch', 'Der Staat hatte sie zu Hause ausdrücklich verboten'], 'Många äldre har berättat att de fick skämmas för sitt modersmål, och i många familjer fördes språket inte vidare till barnen.',
       'Varför fördes språket inte vidare i många familjer?', ['Barnen hade fått skämmas för det i skolan', 'Barnen talade hellre finska', 'Staten hade uttryckligen förbjudit det hemma']],
     ['Was ist ein „ummikko“?', ['Wer seine eigene Sprache nicht spricht', 'Ein Lehrer, der im Tornedal nur Schwedisch unterrichtet', 'Jemand, der Finnisch und Schwedisch mischt'], 'Det finns till och med ett ord för den som inte talar sitt eget språk: ummikko.',
       'Vad är en ”ummikko”?', ['En som inte kan sitt eget språk', 'En lärare som bara undervisar på svenska', 'En som blandar finska och svenska']],
     ['Wie viele sprechen Meänkieli?', ['Niemand weiß es, die Schätzungen gehen auseinander', 'Fast nur noch einige Hundert ältere Menschen', 'Mehr als alle anderen Minderheitensprachen'], 'Hur många som talar det vet ingen säkert, och uppskattningarna går kraftigt isär.',
       'Hur många talar meänkieli?', ['Det är oklart, siffrorna varierar mycket', 'Nästan bara några hundra äldre människor', 'Fler än som talar de andra minoritetsspråken']]],
  keep:[['Länge kallades det finska eller tornedalsfinska.', 'Lange nannte man es Finnisch oder Tornedal-Finnisch.'],
        ['Det finns till och med ett ord för den som inte talar sitt eget språk: ummikko.', 'Es gibt sogar ein Wort für jemanden, der seine eigene Sprache nicht spricht: ummikko.'],
        ['Hur många som talar det vet ingen säkert, och uppskattningarna går kraftigt isär.', 'Wie viele es sprechen, weiß niemand genau, und die Schätzungen gehen weit auseinander.']] }
],
es:[
{ id:'sevendepueblo', topic:'Gesellschaft', level:'B2', title:'Se vende pueblo',
  body:`En noviembre de 2022 apareció un anuncio extraño en un portal inmobiliario. No se vendía un piso ni una finca, sino un pueblo entero: 44 viviendas, iglesia, escuela, bar, piscina y hasta un cuartel de la Guardia Civil. Costaba 260.000 euros, menos que un piso normal en Barcelona.

Salto de Castro, en la provincia de Zamora, junto a la frontera portuguesa, nunca fue un pueblo como los demás. Lo levantó una compañía eléctrica a mediados del siglo pasado para los obreros de una presa. Cuando dejaron de hacer falta, las familias se marcharon. Llevaba más de treinta años vacío.

Un hombre lo había comprado con la idea de convertirlo en un hotel, pero nunca lo consiguió. Durante un tiempo pidió 6,5 millones. Al final, con más de ochenta años, bajó el precio, y en una semana el anuncio recibió unas 50.000 visitas. Pocos días después, un empresario de Toledo pagó 300.000 euros. Un año más tarde, el pueblo volvía a estar en venta, más caro.

Fuera de España el caso hizo gracia. Dentro, menos. En el interior del país hay cientos de pueblos que se vacían de verdad, sin anuncio y sin comprador. Sus vecinos no hablan de la España vacía, sino de la España vaciada. Es solo una sílaba más, pero cambia la pregunta: ya no se trata de cómo está el campo, sino de quién lo dejó así.`,
  q:[['Wer hat Salto de Castro gebaut?', ['Eine Stromfirma für die Arbeiter eines Staudamms', 'Die Guardia Civil für die Familien ihrer Beamten', 'Ein Unternehmer, der ein Hotel daraus machen wollte'], 'Lo levantó una compañía eléctrica a mediados del siglo pasado para los obreros de una presa.',
       '¿Quién construyó Salto de Castro?', ['Una compañía de la luz, para sus trabajadores', 'La Guardia Civil, para las familias de sus agentes', 'Un empresario que quería hacer un hotel']],
     ['Warum war der Ort plötzlich so gefragt?', ['Der Besitzer hatte den Preis drastisch gesenkt', 'Die Regierung zahlte Käufern einen Zuschuss', 'Ein Film hatte ihn bekannt gemacht'], 'bajó el precio, y en una semana el anuncio recibió unas 50.000 visitas',
       '¿Por qué interesó de pronto a tanta gente?', ['El dueño había bajado mucho el precio', 'El Gobierno daba ayudas a los compradores', 'Una película lo había hecho famoso']],
     ['Was drückt „vaciada“ im Gegensatz zu „vacía“ aus?', ['Jemand ist für die Leere verantwortlich', 'Die Dörfer füllen sich allmählich wieder', 'Die Dörfer waren schon immer menschenleer'], 'sino de quién lo dejó así',
       '¿Qué expresa «vaciada» que no diga «vacía»?', ['Que alguien tiene la culpa', 'Que los pueblos se van llenando otra vez', 'Que allí nunca ha vivido nadie']]],
  keep:[['Fuera de España el caso hizo gracia.', 'Außerhalb Spaniens fand man den Fall lustig.'],
        ['Llevaba más de treinta años vacío.', 'Es stand seit über dreißig Jahren leer.'],
        ['Cuando dejaron de hacer falta, las familias se marcharon.', 'Als man sie nicht mehr brauchte, zogen die Familien weg.']] },
{ id:'irulegi', topic:'Sprache', level:'C1', title:'La mano de Irulegi',
  body:`En junio de 2021, unos arqueólogos excavaban un poblado antiguo cerca de Pamplona. Junto a la entrada de una casa encontraron una lámina de bronce con forma de mano. Estaba cubierta de tierra y no parecía gran cosa. Pasaron meses hasta que, al limpiarla, aparecieron unas letras.

Eran unos cuarenta signos en cuatro líneas, escritos a comienzos del siglo primero antes de Cristo. La primera palabra dejó a los expertos sin habla: sorioneku. En el euskera de hoy, zorioneko significa afortunado, de buena suerte. Probablemente la mano colgaba en la puerta para proteger la casa.

El euskera no se parece a ninguna otra lengua conocida, y nadie sabe con certeza de dónde viene. Además, se creía que sus antepasados apenas escribían. Cuando la mano se presentó en noviembre de 2022, muchos periódicos hablaron del texto más antiguo en euskera.

Luego llegaron las dudas. Algunos lingüistas advirtieron que el parecido puede engañar: las palabras cambian con los siglos siguiendo ciertas reglas, y esta no las sigue. Las demás palabras del texto siguen sin traducción. Hoy los especialistas prefieren hablar de lengua vascónica, una pariente antigua del euskera.

Mientras ellos discuten, la mano se ha hecho popular, y hay quien la lleva colgada del cuello. Conviene recordar un detalle: el poblado acabó ardiendo en una guerra de los romanos. Buena suerte, lo que se dice buena suerte, no trajo.`,
  q:[['Wann hat man die Schrift entdeckt?', ['Erst Monate später, beim Reinigen', 'Sofort, als man die Hand aus der Erde zog', 'Als ein Museum die Hand ausstellen wollte'], 'Pasaron meses hasta que, al limpiarla, aparecieron unas letras.',
       '¿Cuándo se descubrieron las letras?', ['Meses después, al limpiar la pieza', 'En cuanto sacaron la mano de la tierra', 'Cuando un museo quiso exponerla']],
     ['Warum zweifeln manche Sprachforscher?', ['Die Ähnlichkeit passt nicht zu den üblichen Lautregeln', 'Sie halten die Hand für eine moderne Fälschung', 'Das Wort kommt auch in lateinischen Texten vor'], 'las palabras cambian con los siglos siguiendo ciertas reglas, y esta no las sigue',
       '¿Por qué dudan algunos lingüistas?', ['El parecido no encaja con cómo cambian las lenguas', 'Creen que la mano es una falsificación moderna', 'La palabra aparece también en textos latinos']],
     ['Worauf spielt der Schluss an?', ['Der Glücksbringer hat die Siedlung nicht gerettet', 'Die Forscher haben sich mit dem Fund blamiert', 'Die Hand ist heute wieder verschwunden'], 'el poblado acabó ardiendo en una guerra de los romanos',
       '¿Qué insinúa el final?', ['Que el amuleto no salvó el poblado', 'Que los expertos hicieron el ridículo', 'Que la mano ha vuelto a desaparecer']]],
  keep:[['Estaba cubierta de tierra y no parecía gran cosa.', 'Sie war voller Erde und sah nach nichts Besonderem aus.'],
        ['Luego llegaron las dudas.', 'Dann kamen die Zweifel.'],
        ['Las demás palabras del texto siguen sin traducción.', 'Die übrigen Wörter des Textes sind bis heute nicht übersetzt.']] },
{ id:'inocentes', topic:'Bräuche', level:'B2', title:'El día en que todo es mentira',
  body:`Si el 28 de diciembre lees en un periódico español una noticia demasiado buena, desconfía. Es el día de los Santos Inocentes, y se gastan bromas como en otros países el primero de abril.

El origen tiene poco de gracioso. La fecha recuerda a los niños de Belén que, según la Biblia, mandó matar el rey Herodes. Con el tiempo se mezcló con antiguas fiestas de invierno en las que, por un día, mandaban los que nunca mandan. Así, el inocente dejó de ser una víctima y pasó a ser el que se lo cree todo.

La broma clásica consiste en pegarle a alguien un muñeco de papel en la espalda sin que se dé cuenta. En México, además, conviene no prestar nada: según la costumbre, lo que se presta ese día no se devuelve.

Donde más lejos llega la broma es en Ibi, un pueblo de Alicante conocido por sus juguetes. Por la mañana, un grupo de vecinos con la cara pintada y uniformes ridículos da un golpe de Estado, nombra a su propio alcalde y dicta leyes absurdas. Quien no las cumple paga una multa, que va a una buena causa. La oposición se defiende, y la plaza termina cubierta de harina, huevos y petardos.

Por la tarde se firma la paz y se baila. Al día siguiente vuelve a mandar el alcalde de verdad, que lo primero que hace es llamar a los de la limpieza.`,
  q:[['Woran erinnert der Tag ursprünglich?', ['An die ermordeten Kinder von Bethlehem', 'An einen mittelalterlichen König, der gern scherzte', 'An einen Aufstand gegen den Bürgermeister von Ibi'], 'La fecha recuerda a los niños de Belén',
       '¿Qué conmemora este día en su origen?', ['La matanza de los niños de Belén', 'Las bromas de un rey medieval', 'Una revuelta contra el alcalde de Ibi']],
     ['Warum sollte man in Mexiko an diesem Tag nichts verleihen?', ['Man bekommt es nach altem Brauch nicht zurück', 'Wer etwas verleiht, gilt als geizig', 'Verliehenes bringt dem Besitzer Unglück'], 'lo que se presta ese día no se devuelve',
       '¿Por qué no conviene prestar nada ese día en México?', ['Por costumbre, no te lo devuelven', 'Quien presta algo queda como un tacaño', 'Lo prestado trae mala suerte a su dueño']],
     ['Was passiert mit den Bußgeldern in Ibi?', ['Sie kommen einem guten Zweck zugute', 'Davon werden Mehl und Eier gekauft', 'Sie werden am Abend zurückgezahlt'], 'paga una multa, que va a una buena causa',
       '¿Qué se hace con las multas de Ibi?', ['Se dan a una causa solidaria', 'Se compran harina y huevos', 'Se devuelven por la noche']]],
  keep:[['El origen tiene poco de gracioso.', 'Der Ursprung ist wenig lustig.'],
        ['Por la tarde se firma la paz y se baila.', 'Am Nachmittag wird Frieden geschlossen und getanzt.'],
        ['Quien no las cumple paga una multa, que va a una buena causa.', 'Wer sie nicht befolgt, zahlt eine Strafe, die einem guten Zweck zugutekommt.']] },
{ id:'casco', topic:'Kultur', level:'B2', title:'El casco de los castells',
  body:`En Cataluña llevan más de doscientos años levantando torres humanas, y más de doscientos años viéndolas caer. La base, formada por cientos de personas apretadas, sostiene la torre y a la vez sirve de colchón.

Arriba del todo sube siempre un niño, porque cada kilo cuenta. Al llegar, levanta la mano un instante, y solo entonces el castell se considera completo. Las torres más altas tienen diez pisos.

Durante mucho tiempo solo subieron hombres. Cuando las mujeres empezaron a entrar en los grupos, hacia 1980, algunos veteranos protestaron. Pero la plaza les dio la razón a ellas: muchas eran más ligeras y más flexibles, y con ellas volvieron torres que no se veían desde el siglo XIX.

El 23 de julio de 2006, en Mataró, se cayó un castell de nueve pisos. Mariona Galindo, de doce años, se golpeó la cabeza y murió unos días después. El mundo casteller llevaba tiempo hablando de un casco para los niños. Ya existía un modelo y algunos grupos lo estaban probando, pero muchos dudaban. Después de Mataró se acabaron las dudas. En pocas semanas lo llevaban todos.

La familia de Mariona pidió entonces algo que nadie esperaba: que no dejaran de hacer castells.

Desde aquel verano ningún niño ha sufrido una lesión de cabeza con secuelas. Quien ve hoy un castell por primera vez apenas se fija en el casco. Parece que siempre hubiera estado ahí.`,
  q:[['Wozu dient die Basis außer zum Tragen?', ['Sie fängt die Stürzenden auf', 'Sie gibt mit Rufen den Takt vor', 'Sie hält die Zuschauer auf Abstand'], 'sostiene la torre y a la vez sirve de colchón',
       '¿Para qué más sirve la base?', ['Para amortiguar las caídas', 'Para marcar el ritmo a gritos', 'Para mantener lejos al público']],
     ['Wie veränderten die Frauen die Türme?', ['Es gelangen wieder besonders schwierige Türme', 'Die Türme wurden niedriger, aber sicherer', 'Seitdem gibt es getrennte Gruppen für Frauen'], 'con ellas volvieron torres que no se veían desde el siglo XIX',
       '¿Qué cambió con la entrada de las mujeres?', ['Se volvieron a hacer torres muy difíciles', 'Las torres pasaron a ser más bajas y seguras', 'Se crearon grupos solo para mujeres']],
     ['Worum bat Marionas Familie?', ['Weiterhin Türme zu bauen', 'Keine Kinder mehr klettern zu lassen', 'Den Helm nach ihr zu benennen'], 'que no dejaran de hacer castells',
       '¿Qué pidió la familia de Mariona?', ['Que siguieran haciendo castells', 'Que no subieran más niños', 'Que le pusieran su nombre al casco']]],
  keep:[['Después de Mataró se acabaron las dudas.', 'Nach Mataró war es mit den Zweifeln vorbei.'],
        ['Parece que siempre hubiera estado ahí.', 'Es ist, als wäre er schon immer da gewesen.'],
        ['Durante mucho tiempo solo subieron hombres.', 'Lange Zeit kletterten nur Männer hinauf.']] },
{ id:'flechas', topic:'Reisen', level:'B1', title:'El cura de las flechas',
  body:`En 1984, la Guardia Civil encontró a un hombre sospechoso en los Pirineos. Llevaba un bote de pintura amarilla y pintaba flechas en los árboles y en las piedras. Los agentes le preguntaron qué estaba haciendo. Preparo una invasión, contestó él.

El hombre se llamaba Elías Valiña y era el cura de O Cebreiro, un pueblo pequeño de Galicia. Conocía muy bien el Camino de Santiago, que en la Edad Media llevaba peregrinos de media Europa. En aquellos años casi nadie lo hacía ya. Los pocos que lo intentaban se perdían, porque no había señales.

Valiña decidió marcar el camino él mismo, desde los Pirineos hasta Santiago, casi ochocientos kilómetros. Se fue con unos sobrinos y unos amigos. El color no tiene ningún misterio. Según la versión más conocida, era pintura barata que sobraba de las carreteras.

La escena con la Guardia Civil se ha contado tantas veces que quizá esté un poco adornada. La invasión, en cambio, fue real. En 1985 llegaron a Santiago con certificado menos de mil peregrinos. Hoy son alrededor de medio millón al año. Valiña murió en 1989 y no llegó a verlo.

Las flechas siguen siendo amarillas, y muchas las pintan voluntarios. De vez en cuando aparece una falsa, que lleva a la gente por donde no es. Entonces la Guardia Civil tiene que buscar otra vez a un hombre con un bote de pintura.`,
  q:[['Warum war der Pilgerweg damals schwer zu gehen?', ['Es gab keine Wegweiser', 'Die Polizei hatte ihn aus Sicherheitsgründen gesperrt', 'Die Herbergen waren alle geschlossen'], 'Los pocos que lo intentaban se perdían, porque no había señales.',
       '¿Por qué era difícil hacer el Camino entonces?', ['No había nada que indicara la ruta', 'La policía lo había cerrado por seguridad', 'Todos los albergues estaban cerrados']],
     ['Warum sind die Pfeile gelb?', ['Die Farbe war vom Straßenbau übrig', 'Gelb ist die Farbe des Apostels Jakobus', 'Die Fahne Galiciens hat dieselbe Farbe'], 'era pintura barata que sobraba de las carreteras',
       '¿Por qué son amarillas las flechas?', ['Era la pintura que había sobrado', 'El amarillo es el color del apóstol', 'Es el color de la bandera gallega']],
     ['Womit hatte der Pfarrer recht behalten?', ['Es kamen tatsächlich Massen von Menschen', 'Die Polizei hat ihn nie wieder angehalten', 'Alle Pfeile sind bis heute von ihm'], 'La invasión, en cambio, fue real.',
       '¿En qué acertó el cura?', ['En que llegaría muchísima gente', 'En que la policía no volvería a pararlo', 'En que todas las flechas serían suyas']]],
  keep:[['El color no tiene ningún misterio.', 'Die Farbe hat nichts Geheimnisvolles.'],
        ['Valiña murió en 1989 y no llegó a verlo.', 'Valiña starb 1989 und hat es nicht mehr erlebt.'],
        ['La invasión, en cambio, fue real.', 'Die Invasion dagegen war echt.']] },
{ id:'diego', topic:'Natur', level:'B1', title:'Diego vuelve a casa',
  body:`Diego pesa ochenta kilos, tiene más de cien años y unos ochocientos hijos. Es una tortuga gigante, y durante mucho tiempo nadie supo lo valiosa que era.

En los años treinta, unos científicos estadounidenses se la llevaron de Española, una isla de las Galápagos. Acabó en el zoo de San Diego, en California, y allí pasó unos treinta años.

Mientras tanto, su especie desaparecía. Los marineros habían llenado sus barcos de tortugas vivas, porque aguantan meses sin comer. Además, las cabras que llevaron a la isla se comían todas las plantas. Al final quedaban en Española doce hembras y dos machos, tan lejos unos de otros que ya no se encontraban.

Los científicos los llevaron a otra isla para que tuvieran crías y buscaron más machos por todo el mundo. Así dieron con Diego, que volvió a las Galápagos en 1976. Se puso a trabajar enseguida. Los periódicos lo llamaron el playboy que salvó a su especie.

Pero los análisis contaron otra historia. Diego era el padre de cuatro de cada diez crías. Las otras seis eran de un macho tranquilo del que casi nadie habla. Ni siquiera tiene nombre: en los papeles se llama E5.

En junio de 2020 ya vivían en la isla unas dos mil tortugas, y el programa terminó. Los guardas del parque llevaron a los quince padres a casa, a la espalda, en mochilas. Diego había estado fuera más de ochenta años.`,
  q:[['Warum nahmen Seeleute früher Schildkröten mit?', ['Als Proviant, der lange am Leben bleibt', 'Um sie an Zoos in Amerika zu verkaufen', 'Weil sie Glück auf See bringen sollten'], 'porque aguantan meses sin comer',
       '¿Por qué se llevaban tortugas los marineros?', ['Como comida que se mantenía viva', 'Para venderlas a zoos de América', 'Porque traían suerte en el mar']],
     ['Was zeigten die Untersuchungen?', ['Ein anderes Männchen hatte mehr Nachwuchs', 'Diego gehörte gar nicht zu dieser Art', 'Fast alle Jungtiere stammten von Diego ab'], 'Las otras seis eran de un macho tranquilo del que casi nadie habla.',
       '¿Qué descubrieron los análisis?', ['Que otro macho había tenido más crías', 'Que Diego era de otra especie', 'Que casi todas las crías eran de Diego']],
     ['Wie kamen die alten Tiere zurück auf ihre Insel?', ['Männer trugen sie in Rucksäcken', 'Man flog sie mit dem Hubschrauber hin', 'Sie schwammen das letzte Stück selbst'], 'Los guardas del parque llevaron a los quince padres a casa, a la espalda, en mochilas.',
       '¿Cómo volvieron los padres a su isla?', ['Los cargaron en mochilas', 'Los llevaron en helicóptero', 'Nadaron solos el último tramo']]],
  keep:[['Se puso a trabajar enseguida.', 'Er machte sich gleich an die Arbeit.'],
        ['Pero los análisis contaron otra historia.', 'Aber die Untersuchungen erzählten eine andere Geschichte.'],
        ['Mientras tanto, su especie desaparecía.', 'Inzwischen verschwand seine Art.']] },
{ id:'lizarraga', topic:'Geschichte', level:'B2', title:'Un nombre en la pared',
  body:`En julio de 1911, el profesor estadounidense Hiram Bingham llegó a Machu Picchu y pasó a la historia como su descubridor. Había un pequeño problema. En una pared del templo de las Tres Ventanas, alguien había escrito con carbón un apellido y un año: Lizárraga, 1902.

Agustín Lizárraga era un agricultor de la zona. Nueve años antes que Bingham había subido la montaña en busca de tierras para cultivar y se había encontrado con la ciudad cubierta de selva. En realidad, tampoco él la había descubierto. Cuando llegó el profesor, allí arriba vivían varias familias de campesinos, y fue un niño quien le enseñó las ruinas.

Bingham apuntó el nombre en su diario y reconoció que Lizárraga había llegado primero. Un año después mandó limpiar las paredes, y el nombre desapareció. Con el tiempo desapareció también de sus libros. Lizárraga no pudo protestar: en febrero de 1912 se ahogó en el río Urubamba.

No fue lo único que se perdió de vista. Las expediciones de Bingham sacaron del país miles de objetos, que acabaron en la Universidad de Yale. Perú los reclamó durante décadas. Los últimos volvieron en 2012, un siglo más tarde.

La carretera que sube a las ruinas lleva hoy el nombre de Hiram Bingham, y por ella pasan cada día miles de visitantes. Lizárraga tiene una línea en el diario de otro.`,
  q:[['Warum war Lizárraga auf den Berg gestiegen?', ['Er suchte Land für seine Felder', 'Er hatte von einem Schatz der Inka gehört', 'Er sollte für Bingham einen Weg finden'], 'había subido la montaña en busca de tierras para cultivar',
       '¿Qué buscaba Lizárraga en la montaña?', ['Un sitio donde sembrar', 'Un tesoro de los incas', 'Un camino para Bingham']],
     ['Warum war auch Lizárraga nicht der Entdecker?', ['Dort oben lebten schon Bauernfamilien', 'Ein Spanier hatte die Stadt schon beschrieben', 'Er war gar nicht bis nach oben gekommen'], 'allí arriba vivían varias familias de campesinos',
       '¿Por qué tampoco Lizárraga fue el descubridor?', ['Ya vivía gente allí arriba', 'Un español ya había descrito la ciudad', 'No había llegado hasta la cima']],
     ['Was wurde aus der Inschrift?', ['Bingham ließ sie entfernen', 'Der Regen hat sie langsam abgewaschen', 'Sie hängt heute in der Universität Yale'], 'Un año después mandó limpiar las paredes, y el nombre desapareció.',
       '¿Qué fue del nombre escrito en la pared?', ['Lo borraron por orden de Bingham', 'La lluvia lo fue borrando poco a poco', 'Hoy se conserva en la Universidad de Yale']]],
  keep:[['En realidad, tampoco él la había descubierto.', 'In Wirklichkeit hatte auch er sie nicht entdeckt.'],
        ['Con el tiempo desapareció también de sus libros.', 'Mit der Zeit verschwand er auch aus seinen Büchern.'],
        ['Perú los reclamó durante décadas.', 'Peru forderte sie jahrzehntelang zurück.']] },
{ id:'desfile', topic:'Kultur', level:'B2', title:'Gracias, James Bond',
  body:`Una película de James Bond, Spectre, empieza en Ciudad de México. El agente camina entre miles de personas disfrazadas de esqueleto y calaveras gigantes. Es el gran desfile del Día de Muertos. Solo tenía un defecto: no existía.

En México, los primeros días de noviembre se pasan sobre todo en casa y en el cementerio. Las familias montan altares con flores, velas, fotos y la comida preferida de sus muertos. Limpian las tumbas y comen juntas al lado. También había procesiones, y en algunos barrios la gente se disfrazaba, pero nada parecido a lo que se veía en el cine. Aquello era cosa de los guionistas.

Tras el estreno, en 2015, las autoridades se dieron cuenta de que los turistas iban a venir a ver algo que no había. Así que lo hicieron. El 29 de octubre de 2016 recorrió el centro el primer gran desfile, con más de mil actores y bailarines y con varias figuras que habían sobrado del rodaje.

No le gustó a todo el mundo. Para muchos mexicanos, Hollywood les estaba devolviendo su propia fiesta convertida en espectáculo. Otros respondieron que el Día de Muertos siempre ha sido una mezcla. La Catrina, esa calavera elegante con sombrero que hoy está en todas partes, nació hace poco más de un siglo como caricatura.

El desfile llegó a reunir a más de un millón de personas. Muchos niños creen que existe desde siempre. Dentro de cien años tendrán razón.`,
  q:[['Woher stammt die Idee zu dem Umzug?', ['Drehbuchautoren hatten ihn sich ausgedacht', 'Aus einem alten Brauch der Azteken', 'Studenten hatten ihn als Protest begonnen'], 'Aquello era cosa de los guionistas.',
       '¿De dónde salió la idea del desfile?', ['De la imaginación de unos guionistas', 'De una antigua costumbre azteca', 'De una protesta de estudiantes']],
     ['Warum organisierte die Stadt ihn dann wirklich?', ['Sie rechnete mit Touristen, die ihn suchen würden', 'Die Filmfirma hatte es im Vertrag verlangt', 'Die Bewohner hatten Unterschriften gesammelt'], 'los turistas iban a venir a ver algo que no había',
       '¿Por qué decidió hacerlo la ciudad?', ['Los turistas lo iban a buscar', 'Lo exigía el contrato de la película', 'Los vecinos habían reunido firmas']],
     ['Wofür steht die Catrina im Text?', ['Auch Altbekanntes war einmal neu', 'Der Film hat die Figur falsch dargestellt', 'Die Figur ist älter als das Fest'], 'nació hace poco más de un siglo como caricatura',
       '¿Qué demuestra el ejemplo de la Catrina?', ['Que lo tradicional también fue nuevo un día', 'Que la película se equivocó con la figura', 'Que la figura es anterior a la fiesta']]],
  keep:[['Solo tenía un defecto: no existía.', 'Er hatte nur einen Fehler: Es gab ihn nicht.'],
        ['No le gustó a todo el mundo.', 'Nicht allen hat es gefallen.'],
        ['Dentro de cien años tendrán razón.', 'In hundert Jahren werden sie recht haben.']] },
{ id:'entierrotomate', topic:'Kurioses', level:'B2', title:'El entierro del tomate',
  body:`En agosto de 1957, los vecinos de Buñol, un pueblo cerca de Valencia, acompañaron un ataúd por las calles. La banda tocaba marchas fúnebres. Dentro iba un tomate enorme.

Todo había empezado doce años antes, durante un desfile de gigantes y cabezudos. Unos jóvenes quisieron meterse en medio, hubo empujones y alguien acabó en el suelo. Al lado, por desgracia o por suerte, había un puesto de verduras. Cuando llegó la policía, la plaza era una ensalada.

Al año siguiente, los jóvenes volvieron el mismo día, esta vez con tomates traídos de casa. Las autoridades lo prohibieron una y otra vez. Era la España de Franco, y una batalla sin santo ni motivo no podía gustar a quien mandaba. Hubo amenazas de multa y hasta de cárcel. La gente siguió tirando tomates.

El entierro fue la respuesta más elegante: a nadie se le puede prohibir llorar a un muerto. Poco después, el Ayuntamiento cedió y puso reglas. Antes de tirar un tomate hay que aplastarlo, y un cohete marca el principio y el final.

La fama llegó con la televisión, en los años ochenta. Vinieron tantos extranjeros que desde 2013 hay que comprar entrada. Caben unas veinte mil personas, más del doble de los habitantes del pueblo.

Una hora después del primer tomate, los bomberos limpian la plaza con mangueras. Los vecinos aseguran que ningún otro día del año está tan limpia.`,
  q:[['Warum trugen die Leute 1957 einen Tomatensarg durchs Dorf?', ['Aus Protest gegen das Verbot der Schlacht', 'Weil die Tomatenernte ausgefallen war', 'Weil bei der Schlacht jemand gestorben war'], 'El entierro fue la respuesta más elegante',
       '¿Por qué llevaron un tomate en un ataúd en 1957?', ['Para protestar contra la prohibición', 'Porque se había perdido la cosecha', 'Porque había muerto alguien en la batalla']],
     ['Wie hatte alles angefangen?', ['Mit einem Gerangel neben einem Gemüsestand', 'Mit einem Streit unter den Bauern um die Preise', 'Mit einer Wette zwischen zwei Nachbarorten'], 'hubo empujones y alguien acabó en el suelo',
       '¿Cómo había empezado todo?', ['Con empujones junto a un puesto de verduras', 'Con una pelea entre agricultores por los precios', 'Con una apuesta entre dos pueblos vecinos']],
     ['Was gilt seit 2013?', ['Man braucht eine Eintrittskarte', 'Nur Einwohner dürfen noch mitmachen', 'Die Schlacht dauert nur noch halb so lang'], 'desde 2013 hay que comprar entrada',
       '¿Qué cambió en 2013?', ['Hay que pagar para entrar', 'Solo pueden participar los vecinos', 'La batalla dura la mitad que antes']]],
  keep:[['La gente siguió tirando tomates.', 'Die Leute warfen weiter Tomaten.'],
        ['Cuando llegó la policía, la plaza era una ensalada.', 'Als die Polizei kam, war der Platz ein einziger Salat.'],
        ['Dentro iba un tomate enorme.', 'Darin lag eine riesige Tomate.']] },
{ id:'hora', topic:'Alltag', level:'B2', title:'La hora equivocada',
  body:`Si se mira un mapa, España queda en la misma franja de longitud que el Reino Unido y Portugal. El meridiano de Greenwich incluso atraviesa el este del país. Sin embargo, sus relojes marcan la misma hora que Berlín o Varsovia.

El cambio tiene fecha exacta. La noche del 16 de marzo de 1940, a las once, los relojes saltaron directamente a medianoche. Suele contarse como un gesto de Franco hacia la Alemania nazi, aunque varios países de Europa occidental también adelantaron sus relojes durante la guerra y tampoco volvieron atrás. Canarias, en cambio, va una hora por detrás, y de ahí la famosa frase de la radio: «una hora menos en Canarias».

La consecuencia es que el sol sale y se pone tarde. En Galicia, en pleno verano, todavía hay luz pasadas las diez de la noche. Muchos expertos relacionan este desfase con los horarios españoles: se come a las dos, se cena a las diez y, según varios estudios, se duerme menos que en otros países europeos. Otros recuerdan que esos horarios tienen también otras raíces, como las largas jornadas partidas de la posguerra.

Volver a la hora de Greenwich se ha propuesto varias veces, pero el cambio nunca ha llegado. Al final, cambiar la hora es fácil; cambiar las costumbres, no tanto.`,
  q:[['Was ist an Spaniens Uhrzeit merkwürdig?', ['Es liegt westlich, hat aber die Zeit Berlins', 'Es stellt die Uhr im Sommer nicht um', 'Jede Region hat ihre eigene Uhrzeit'], 'Sin embargo, sus relojes marcan la misma hora que Berlín o Varsovia.',
       '¿Qué tiene de raro la hora española?', ['Va con Berlín aunque está al oeste', 'No cambia los relojes en verano', 'Cada región tiene su propia hora']],
     ['Wie sieht der Text die Erzählung von Francos Geste an Hitler?', ['Sie greift zu kurz, andere Länder taten es auch', 'Sie ist durch Briefe Francos belegt', 'Sie wurde 1940 im Radio verkündet und so begründet'], 'aunque varios países de Europa occidental también adelantaron sus relojes durante la guerra y tampoco volvieron atrás',
       '¿Qué dice el texto sobre el supuesto gesto de Franco hacia Hitler?', ['Que no lo explica todo: otros países hicieron lo mismo', 'Que hay cartas de Franco que lo demuestran con claridad', 'Que se anunció así por la radio en 1940']],
     ['Warum ist die Rückkehr zur Greenwich-Zeit so schwer?', ['Die Gewohnheiten ändern sich nicht so leicht', 'Die EU verbietet Spanien eine eigene Zeitzone', 'Die Kanaren müssten dann ganze zwei Stunden zurück'], 'Al final, cambiar la hora es fácil; cambiar las costumbres, no tanto.',
       '¿Por qué cuesta tanto volver a la hora de Greenwich?', ['Las costumbres no cambian tan fácilmente', 'La Unión Europea no deja elegir a España', 'Canarias tendría que atrasarse dos horas']]],
  keep:[['Sin embargo, sus relojes marcan la misma hora que Berlín o Varsovia.', 'Dennoch zeigen seine Uhren dieselbe Zeit wie in Berlin oder Warschau.'],
        ['La consecuencia es que el sol sale y se pone tarde.', 'Die Folge ist, dass die Sonne spät auf- und untergeht.'],
        ['Al final, cambiar la hora es fácil; cambiar las costumbres, no tanto.', 'Letztlich ist es leicht, die Uhrzeit zu ändern; die Gewohnheiten zu ändern, weniger.']] },
{ id:'memoria', topic:'Geschichte', level:'C1', title:'La memoria que divide',
  body:`Durante décadas, el Valle de los Caídos, en la sierra, a unos cincuenta kilómetros de Madrid, fue la tumba de Francisco Franco. El monumento se construyó en parte con el trabajo de presos políticos, y en sus criptas reposan además más de treinta mil víctimas de la guerra civil, de ambos bandos, muchas trasladadas allí sin permiso de sus familias.

Tras la muerte de Franco en 1975, la Transición apostó por mirar hacia delante. La Ley de Amnistía de 1977 liberó a presos políticos, pero también impidió juzgar los crímenes del régimen. Muchos lo llaman el pacto del olvido.

Las cosas empezaron a cambiar en el siglo XXI. Asociaciones de familiares abrieron fosas comunes con voluntarios, porque decenas de miles de personas siguen desaparecidas. En octubre de 2019, el Gobierno de Pedro Sánchez exhumó a Franco y lo trasladó a un cementerio de El Pardo. La Ley de Memoria Democrática de 2022 rebautizó el lugar como Valle de Cuelgamuros y convirtió en tarea del Estado la búsqueda de los desaparecidos.

Para sus defensores, se trata de justicia y de dignidad para las víctimas. El Partido Popular y Vox la consideran una ley que reabre heridas y divide a los españoles, y han prometido derogarla. Mientras tanto, los forenses ya han sacado cientos de cuerpos de las criptas del valle.`,
  q:[['Warum ist der Ort für viele Familien schmerzhaft?', ['Angehörige wurden ohne Erlaubnis dorthin gebracht', 'Dort liegen nur Soldaten von Francos Seite', 'Der Ort ist für Besucher ganz gesperrt'], 'muchas trasladadas allí sin permiso de sus familias',
       '¿Por qué es doloroso este lugar para muchas familias?', ['Llevaron allí a los suyos sin preguntarles', 'Solo están enterrados allí soldados de Franco', 'No se permite la entrada a los visitantes']],
     ['Was hatte das Amnestiegesetz von 1977 auch zur Folge?', ['Die Verbrechen des Regimes blieben ungesühnt', 'Die politischen Gefangenen blieben in Haft', 'Die Täter des Regimes kamen alle vor ein Sondergericht'], 'La Ley de Amnistía de 1977 liberó a presos políticos, pero también impidió juzgar los crímenes del régimen.',
       '¿Qué otra consecuencia tuvo la Ley de Amnistía de 1977?', ['Nadie respondió por los crímenes del régimen', 'Los presos políticos siguieron en la cárcel', 'Un tribunal especial juzgó a los culpables']],
     ['Was werfen PP und Vox dem Gesetz vor?', ['Es reiße Wunden auf und spalte', 'Es gehe zu milde mit den Tätern um', 'Es koste den Staat zu viel Geld'], 'El Partido Popular y Vox la consideran una ley que reabre heridas y divide a los españoles',
       '¿Qué le reprochan el PP y Vox a la ley de 2022?', ['Que reabre heridas y divide al país', 'Que trata con suavidad a los culpables', 'Que le cuesta demasiado dinero al Estado']]],
  keep:[['Tras la muerte de Franco en 1975, la Transición apostó por mirar hacia delante.', 'Nach Francos Tod 1975 setzte die Transición darauf, nach vorn zu schauen.'],
        ['Las cosas empezaron a cambiar en el siglo XXI.', 'Im 21. Jahrhundert begann sich etwas zu ändern.'],
        ['Para sus defensores, se trata de justicia y de dignidad para las víctimas.', 'Für die Befürworter geht es um Gerechtigkeit und Würde für die Opfer.']] },
{ id:'marmenor', topic:'Umwelt', level:'B2', title:'Una laguna con derechos',
  body:`El Mar Menor, en Murcia, es la mayor laguna salada de Europa. Una estrecha franja de arena, La Manga, la separa del Mediterráneo. Durante décadas fue un paraíso para bañistas y familias.

Pero el agua se fue enfermando. Los fertilizantes de la agricultura intensiva del Campo de Cartagena llegaban a la laguna y alimentaban algas que dejaban el fondo sin oxígeno. En 2016 el agua se volvió verde y turbia, y en 2019 y 2021 aparecieron toneladas de peces muertos en las playas.

Entonces una profesora de Filosofía del Derecho, Teresa Vicente, propuso algo inédito: darle a la laguna personalidad jurídica, como si fuera una persona. Más de 600.000 ciudadanos firmaron la iniciativa popular, y en 2022 las Cortes la aprobaron con el apoyo de todos los grupos salvo Vox. Así, el Mar Menor se convirtió en el primer ecosistema de Europa con derechos propios: a existir, a evolucionar de forma natural y a ser protegido y restaurado.

En la práctica, cualquier ciudadano puede ahora defender la laguna ante los tribunales en su nombre. En 2024 el Tribunal Constitucional confirmó la ley. Los agricultores temen nuevas restricciones y critican que se les culpe solo a ellos. Lo que nadie discute es que el Mar Menor necesitará años para recuperarse.`,
  q:[['Wie schadete die Landwirtschaft der Lagune?', ['Dünger ließ Algen wachsen, die den Sauerstoff nahmen', 'Bauern pumpten zu viel Wasser aus der Lagune', 'Pestizide vergifteten die Fische direkt'], 'Los fertilizantes de la agricultura intensiva del Campo de Cartagena llegaban a la laguna y alimentaban algas que dejaban el fondo sin oxígeno.',
       '¿Cómo dañó la agricultura a la laguna?', ['Los abonos hicieron crecer algas que quitan el oxígeno', 'Los campesinos sacaban demasiada agua de la laguna', 'Los pesticidas envenenaron directamente a los peces']],
     ['Was war an Teresa Vicentes Idee neu?', ['Ein Ökosystem erhält eigene Rechte', 'Bürger dürfen über Gesetze abstimmen', 'Bauern müssen künftig für alle Schäden zahlen'], 'darle a la laguna personalidad jurídica, como si fuera una persona',
       '¿Qué tenía de nuevo la idea de Teresa Vicente?', ['Que un ecosistema tuviera derechos', 'Que los ciudadanos votaran las leyes', 'Que los agricultores pagaran los daños']],
     ['Was kritisieren die Landwirte?', ['Dass man nur ihnen die Schuld gibt', 'Dass Touristen nicht zahlen', 'Dass das Gesetz ohne jede Abstimmung durchkam'], 'Los agricultores temen nuevas restricciones y critican que se les culpe solo a ellos.',
       '¿De qué se quejan los agricultores?', ['De que solo les echen la culpa a ellos', 'De que los turistas no paguen nada', 'De que la ley se aprobara sin votación']]],
  keep:[['Durante décadas fue un paraíso para bañistas y familias.', 'Jahrzehntelang war sie ein Paradies für Badegäste und Familien.'],
        ['Pero el agua se fue enfermando.', 'Aber das Wasser wurde nach und nach krank.'],
        ['Lo que nadie discute es que el Mar Menor necesitará años para recuperarse.', 'Unbestritten ist, dass das Mar Menor Jahre brauchen wird, um sich zu erholen.']] },
{ id:'once', topic:'Gesellschaft', level:'B2', title:'La ONCE',
  body:`En muchas calles españolas hay un pequeño quiosco donde se venden los cupones de la ONCE, la Organización Nacional de Ciegos Españoles. Detrás de esta lotería hay una historia poco común.

La ONCE nació el 13 de diciembre de 1938, día de Santa Lucía, patrona de los ciegos, en plena guerra civil. Un grupo de personas ciegas rechazó una pensión y prefirió unir las pequeñas rifas que muchos ya vendían para ganarse la vida. Pocos meses después empezó a venderse el cupón.

Desde entonces, la lotería financia casi todo lo que hace la organización: escuelas, perros guía, libros en braille y apoyo para encontrar trabajo. Muchos vendedores son personas ciegas o con otra discapacidad, y para ellos el quiosco es un empleo estable.

Con los años, la ONCE amplió su labor a todas las personas con discapacidad. En 1988 creó una fundación, y hoy el grupo, que tiene también empresas de lavandería, hoteles y limpieza, emplea a más de 70.000 personas, la mayoría con alguna discapacidad.

Algunos critican que una organización social dependa del juego. La ONCE responde que su lotería es pública y está regulada, y que todo el beneficio vuelve a la sociedad.`,
  q:[['Was ist an der Gründung der ONCE ungewöhnlich?', ['Blinde wollten lieber verkaufen als eine Rente', 'Sie entstand erst nach dem Bürgerkrieg', 'Eine Kirche gründete sie zu Santa Lucía'], 'Un grupo de personas ciegas rechazó una pensión y prefirió unir las pequeñas rifas que muchos ya vendían para ganarse la vida.',
       '¿Qué tiene de especial el origen de la ONCE?', ['Unos ciegos prefirieron vender a cobrar una pensión', 'Nació cuando ya había terminado la guerra civil', 'La fundó una iglesia el día de Santa Lucía']],
     ['Was bedeutet der Kiosk für viele Verkäufer?', ['Eine feste Stelle', 'Einen Nebenjob am Wochenende', 'Eine Spende der Organisation'], 'para ellos el quiosco es un empleo estable',
       '¿Qué significa el quiosco para muchos vendedores?', ['Un trabajo fijo', 'Un empleo de fin de semana', 'Una ayuda de la organización']],
     ['Wie antwortet die ONCE auf Kritik am Glücksspiel?', ['Die Lotterie ist öffentlich, der Gewinn geht zurück', 'Ohne Lotterie gäbe es keine Blindenhunde', 'Die Kunden spielen nur um sehr kleine Beträge, ohne Risiko'], 'La ONCE responde que su lotería es pública y está regulada, y que todo el beneficio vuelve a la sociedad.',
       '¿Cómo responde la ONCE a las críticas por el juego?', ['Que es pública y que el beneficio vuelve a la sociedad', 'Que sin lotería no habría perros guía', 'Que la gente solo juega cantidades pequeñas, sin riesgo']]],
  keep:[['Detrás de esta lotería hay una historia poco común.', 'Hinter dieser Lotterie steckt eine ungewöhnliche Geschichte.'],
        ['Muchos vendedores son personas ciegas o con otra discapacidad, y para ellos el quiosco es un empleo estable.', 'Viele Verkäufer sind blind oder haben eine andere Behinderung, und für sie ist der Kiosk eine feste Stelle.'],
        ['Algunos critican que una organización social dependa del juego.', 'Manche kritisieren, dass eine soziale Organisation vom Glücksspiel abhängt.']] },
{ id:'chile', topic:'Politik', level:'C1', title:'Chile y sus dos constituciones fallidas',
  body:`En octubre de 2019, el Gobierno chileno subió treinta pesos el billete de metro en Santiago. Los estudiantes empezaron a saltarse los torniquetes, y en pocos días el país vivió las mayores protestas desde el fin de la dictadura. El lema lo resumía todo: «No son treinta pesos, son treinta años».

Las protestas apuntaban a la desigualdad, a las pensiones privadas y a una Constitución redactada en 1980, bajo Pinochet, aunque reformada muchas veces. Para calmar la crisis, los partidos acordaron abrir un proceso constituyente. En 2020, casi el 80 % votó a favor de escribir una nueva Constitución.

Una convención elegida, paritaria y con escaños reservados para los pueblos indígenas, redactó un texto muy progresista. En septiembre de 2022, con voto obligatorio, el 62 % lo rechazó. Sus críticos lo veían demasiado largo y radical; sus defensores culparon a las campañas de desinformación.

Se intentó de nuevo, esta vez con un consejo dominado por la derecha. En diciembre de 2023, el 56 % rechazó también esa propuesta. Chile sigue, por tanto, con la Constitución de 1980. Muchos chilenos hablan hoy de cansancio constitucional.`,
  q:[['Was meint „No son treinta pesos, son treinta años“?', ['Es ging um viel mehr als den Fahrpreis', 'Die Metro hatte den Preis seit dreißig Jahren nie erhöht', 'Der Fahrpreis war in dreißig Jahren verdoppelt worden'], '«No son treinta pesos, son treinta años»',
       '¿Qué quiere decir «No son treinta pesos, son treinta años»?', ['Que el problema iba mucho más allá del billete', 'Que el metro llevaba treinta años sin subir el precio', 'Que el billete costaba el doble que hace treinta años']],
     ['Warum scheiterte der erste Entwurf laut seinen Kritikern?', ['Er war zu lang und zu radikal', 'Er war zu konservativ', 'Er hätte die Rechte der Indigenen beschnitten'], 'Sus críticos lo veían demasiado largo y radical',
       '¿Por qué fracasó el primer texto, según sus críticos?', ['Era demasiado largo y radical', 'Era demasiado conservador', 'Quitaba derechos a los pueblos indígenas']],
     ['Was ist die Ironie des Ergebnisses?', ['Es gilt weiter die Verfassung aus Pinochets Zeit', 'Chile hat jetzt zwei Verfassungen zugleich', 'Die Rechte bekam ihren Entwurf durch'], 'Chile sigue, por tanto, con la Constitución de 1980.',
       '¿Cuál es la ironía del resultado?', ['Sigue en vigor la Constitución de Pinochet', 'Chile tiene ahora dos constituciones a la vez', 'La derecha logró aprobar su propio texto']]],
  keep:[['El lema lo resumía todo: «No son treinta pesos, son treinta años».', 'Der Slogan fasste alles zusammen: „Es geht nicht um dreißig Pesos, sondern um dreißig Jahre.“'],
        ['Se intentó de nuevo, esta vez con un consejo dominado por la derecha.', 'Man versuchte es erneut, diesmal mit einem von der Rechten dominierten Rat.'],
        ['Muchos chilenos hablan hoy de cansancio constitucional.', 'Viele Chilenen sprechen heute von Verfassungsmüdigkeit.']] },
{ id:'uruguay', topic:'Gesellschaft', level:'B2', title:'Cannabis en la farmacia',
  body:`En diciembre de 2013, Uruguay se convirtió en el primer país del mundo en regular por ley todo el mercado del cannabis, desde el cultivo hasta la venta. La ley se aprobó bajo el Gobierno de José Mujica, conocido por su vida austera. El argumento era sencillo: si el Estado controla el mercado, se lo quita a los narcotraficantes.

La ley ofrece tres caminos. Se pueden cultivar unas pocas plantas en casa, entrar en un club cannábico o comprar en una farmacia. En todos los casos hay que ser ciudadano o residente y estar inscrito en un registro estatal. Los turistas, por tanto, no pueden comprar.

La venta en farmacias empezó en julio de 2017. Cada persona puede comprar como máximo diez gramos por semana y cuarenta al mes, y la compra se confirma con la huella dactilar. El precio lo fija el Estado.

Al principio hubo un problema inesperado: varios bancos amenazaron con cerrar las cuentas de las farmacias por miedo a las normas de Estados Unidos, y algunas dejaron de vender. Hoy el sistema funciona, aunque son pocas las farmacias que participan. Los críticos señalan que el consumo no ha bajado; los defensores, que el mercado legal ha quitado clientes a los traficantes.`,
  q:[['Mit welcher Logik begründete man das Gesetz?', ['Kontrolliert der Staat den Markt, verlieren Dealer ihn', 'Cannabis ist harmloser als Alkohol und Tabak', 'Der Verkauf sollte Touristen ins Land holen'], 'si el Estado controla el mercado, se lo quita a los narcotraficantes',
       '¿Con qué argumento se defendió la ley?', ['El control del Estado perjudica a los traficantes', 'El cannabis hace menos daño que el alcohol y el tabaco', 'La venta iba a atraer a los turistas']],
     ['Warum dürfen Touristen nicht kaufen?', ['Man muss Bürger oder Einwohner und registriert sein', 'Die USA haben es Uruguay vertraglich verboten', 'Touristen dürfen nur in Clubs kaufen, nicht in Apotheken'], 'En todos los casos hay que ser ciudadano o residente y estar inscrito en un registro estatal.',
       '¿Por qué no pueden comprar los turistas?', ['Hay que vivir en el país y estar registrado', 'Lo prohíbe un acuerdo con Estados Unidos', 'Solo se les vende en los clubes, no en farmacias']],
     ['Was zeigt das Problem mit den Banken?', ['Auch US-Regeln wirkten in Uruguay', 'Die Apotheken verdienten zu wenig daran', 'Die Banken wollten selbst Cannabis verkaufen'], 'varios bancos amenazaron con cerrar las cuentas de las farmacias por miedo a las normas de Estados Unidos',
       '¿Qué demuestra el problema con los bancos?', ['Que las normas de Estados Unidos pesan también allí', 'Que las farmacias ganaban muy poco con la venta', 'Que los bancos querían vender cannabis ellos mismos']]],
  keep:[['La ley ofrece tres caminos.', 'Das Gesetz bietet drei Wege.'],
        ['Los turistas, por tanto, no pueden comprar.', 'Touristen können also nicht kaufen.'],
        ['El precio lo fija el Estado.', 'Den Preis legt der Staat fest.']] },
{ id:'bolivia', topic:'Sprache', level:'B2', title:'Un Estado plurinacional',
  body:`Desde 2009, el nombre oficial de Bolivia es Estado Plurinacional de Bolivia. La nueva Constitución, aprobada en referéndum durante el primer Gobierno de Evo Morales, el primer presidente indígena del país, reconoce que en Bolivia conviven muchas naciones.

Su artículo quinto declara oficiales el castellano y las lenguas de 36 pueblos indígenas, desde el aimara y el quechua hasta idiomas que hablan solo unos cientos de personas. El Gobierno central y los departamentales deben usar al menos dos lenguas oficiales, y para trabajar en la administración pública se exige, en teoría, hablar dos de ellas.

También los símbolos cambiaron. Junto a la bandera roja, amarilla y verde, la wiphala, una bandera de cuadros de colores de los pueblos andinos, es ahora símbolo del Estado. La Constitución reconoce además la justicia indígena, que las comunidades aplican según sus propias normas.

Para muchos indígenas, que durante siglos fueron excluidos, fue un reconocimiento histórico. Sus críticos, sobre todo en las tierras bajas del oriente, vieron en el cambio un proyecto político del partido de Morales. En la práctica, el castellano sigue dominando en las escuelas, los tribunales y los medios.`,
  q:[['Was drückt der Name „Estado Plurinacional“ aus?', ['In Bolivien leben viele Nationen zusammen', 'Bolivien besteht aus mehreren Staaten', 'Bolivien gehört zu einem Staatenbund der Anden'], 'reconoce que en Bolivia conviven muchas naciones',
       '¿Qué expresa el nombre «Estado Plurinacional»?', ['Que en el país conviven muchas naciones', 'Que Bolivia está formada por varios Estados', 'Que Bolivia pertenece a una unión andina']],
     ['Was sehen Kritiker im Osten in der Reform?', ['Ein politisches Projekt von Morales’ Partei', 'Einen Schritt zur Unabhängigkeit des Ostens', 'Eine Bevorzugung des Spanischen in den Schulen'], 'vieron en el cambio un proyecto político del partido de Morales',
       '¿Cómo ven la reforma los críticos del oriente?', ['Como un plan político del partido de Morales', 'Como un paso hacia la independencia del oriente', 'Como una ventaja para el español en las escuelas']],
     ['Wie weit reicht die Reform in der Praxis?', ['Spanisch dominiert weiter in Schule, Gericht und Medien', 'Alle Beamten sprechen jetzt zwei Sprachen fließend', 'Die Wiphala hat die alte Flagge ersetzt'], 'En la práctica, el castellano sigue dominando en las escuelas, los tribunales y los medios.',
       '¿Hasta dónde llega la reforma en la práctica?', ['El castellano sigue mandando en la vida pública', 'Todos los funcionarios hablan ya dos lenguas', 'La wiphala ha sustituido a la bandera antigua']]],
  keep:[['También los símbolos cambiaron.', 'Auch die Symbole änderten sich.'],
        ['Para muchos indígenas, que durante siglos fueron excluidos, fue un reconocimiento histórico.', 'Für viele Indigene, die jahrhundertelang ausgeschlossen waren, war es eine historische Anerkennung.'],
        ['En la práctica, el castellano sigue dominando en las escuelas, los tribunales y los medios.', 'In der Praxis dominiert Spanisch weiterhin in Schulen, Gerichten und Medien.']] },
{ id:'barcelona', topic:'Wohnen', level:'B2', title:'Barcelona contra los pisos turísticos',
  body:`Barcelona recibe cada año millones de turistas, y muchos se alojan en pisos alquilados a través de plataformas como Airbnb. Para los vecinos de barrios como la Barceloneta o el Gòtic, eso significa maletas en la escalera, ruido y, sobre todo, alquileres cada vez más altos.

En junio de 2024, el alcalde Jaume Collboni anunció una medida drástica: la ciudad no renovará ninguna de las 10.101 licencias de pisos turísticos. Cuando caduquen, en noviembre de 2028, esas viviendas deberán volver al uso residencial. Un decreto de la Generalitat de 2023 permite a los ayuntamientos hacerlo.

Unas semanas después, miles de personas se manifestaron con pistolas de agua contra el turismo masivo. Las imágenes de turistas mojados en las terrazas dieron la vuelta al mundo.

El PP y el sector recurrieron el decreto, pero en 2025 el Tribunal Constitucional lo avaló. Los críticos recuerdan que los pisos turísticos son apenas un uno por ciento de las viviendas de la ciudad y temen que crezca el alquiler ilegal. El Ayuntamiento responde que cada piso cuenta en una ciudad donde, según sus datos, el alquiler ha subido alrededor de un setenta por ciento en una década.`,
  q:[['Was soll mit den 10.101 Ferienwohnungen geschehen?', ['Ab 2028 wieder Wohnungen für Einwohner', 'Sie werden 2024 sofort geschlossen und versiegelt', 'Sie werden in kleine Hotels umgewandelt'], 'Cuando caduquen, en noviembre de 2028, esas viviendas deberán volver al uso residencial.',
       '¿Qué pasará con los 10.101 pisos turísticos?', ['Volverán a ser viviendas en 2028', 'Se cerrarán de inmediato en 2024', 'Se convertirán en hoteles pequeños']],
     ['Was halten Kritiker der Maßnahme entgegen?', ['Nur ein Prozent der Wohnungen ist betroffen', 'Die Touristen bringen der Stadt viel Geld und Arbeit', 'Die Mieten sind gar nicht gestiegen'], 'Los críticos recuerdan que los pisos turísticos son apenas un uno por ciento de las viviendas de la ciudad',
       '¿Qué objetan los críticos?', ['Que solo afecta al uno por ciento de las viviendas', 'Que los turistas dejan mucho dinero en la ciudad', 'Que los alquileres no han subido']],
     ['Wie rechtfertigt die Stadt den Schritt?', ['Die Mieten stiegen in zehn Jahren um rund 70 Prozent', 'Die Anwohner stimmten in einem Referendum dafür', 'Die Proteste mit Wasserpistolen erzwangen es'], 'el alquiler ha subido alrededor de un setenta por ciento en una década',
       '¿Cómo justifica la medida el Ayuntamiento?', ['Los alquileres han subido un 70 % en diez años', 'Los vecinos la aprobaron en un referéndum', 'Las protestas con pistolas de agua la impusieron']]],
  keep:[['Cuando caduquen, en noviembre de 2028, esas viviendas deberán volver al uso residencial.', 'Wenn sie im November 2028 auslaufen, müssen diese Wohnungen wieder normal bewohnt werden.'],
        ['Unas semanas después, miles de personas se manifestaron con pistolas de agua contra el turismo masivo.', 'Wenige Wochen später demonstrierten Tausende mit Wasserpistolen gegen den Massentourismus.'],
        ['Las imágenes de turistas mojados en las terrazas dieron la vuelta al mundo.', 'Die Bilder von nassen Touristen auf den Terrassen gingen um die Welt.']] },
{ id:'eccehomo', topic:'Kurioses', level:'B2', title:'El Ecce Homo de Borja',
  body:`En 1930, el pintor Elías García Martínez pintó un Ecce Homo, un Cristo coronado de espinas, en una pared del Santuario de la Misericordia, cerca de Borja, un pueblo de Zaragoza. Con los años, la humedad fue deteriorando la pintura.

En el verano de 2012, Cecilia Giménez, una vecina de más de ochenta años y pintora aficionada, decidió restaurarla por su cuenta. El resultado se parecía poco al original. En agosto, la noticia dio la vuelta al mundo, y aquel rostro desfigurado se convirtió en un fenómeno viral.

Lo que parecía una catástrofe resultó ser un golpe de suerte. Miles de curiosos empezaron a llegar al santuario, que desde entonces cobra entrada. En 2016 se abrió un centro de interpretación, y hasta se estrenó una ópera sobre el caso. Según el alcalde, a finales de 2025 el santuario rozaba los 300.000 visitantes, con unos ingresos de más de 600.000 euros.

Cecilia Giménez sufrió burlas durante años, aunque también recibió mucho cariño. Siempre dijo que la obra no estaba terminada cuando se hizo pública. Murió en diciembre de 2025, a los 94 años, y Borja la despidió como a una vecina querida que, sin quererlo, había puesto al pueblo en el mapa.`,
  q:[['Wie wurde aus der Panne ein Glücksfall?', ['Besucher kamen in Massen und zahlen Eintritt', 'Die Kirche ließ das Original rekonstruieren', 'Ein Museum kaufte das Bild für eine hohe Summe'], 'Miles de curiosos empezaron a llegar al santuario, que desde entonces cobra entrada.',
       '¿Cómo se convirtió el desastre en un golpe de suerte?', ['Vino muchísima gente y paga por entrar', 'La Iglesia mandó reconstruir el original', 'Un museo compró el cuadro por mucho dinero']],
     ['Was sagte Cecilia Giménez immer?', ['Das Werk war noch nicht fertig', 'Sie habe den Auftrag vom Pfarrer bekommen', 'Das Original sei schon zerstört gewesen'], 'Siempre dijo que la obra no estaba terminada cuando se hizo pública.',
       '¿Qué repetía siempre Cecilia Giménez?', ['Que la obra estaba sin terminar', 'Que se lo había encargado el cura', 'Que el original ya estaba destruido']],
     ['Warum musste das Bild überhaupt restauriert werden?', ['Die Feuchtigkeit hatte es beschädigt', 'Es war bei einem Brand verrußt', 'Vandalen hatten es zerkratzt'], 'Con los años, la humedad fue deteriorando la pintura.',
       '¿Por qué hacía falta restaurar la pintura?', ['La humedad la había estropeado', 'Un incendio la había ennegrecido', 'Unos gamberros la habían rayado']]],
  keep:[['Con los años, la humedad fue deteriorando la pintura.', 'Mit den Jahren setzte die Feuchtigkeit dem Bild immer mehr zu.'],
        ['Lo que parecía una catástrofe resultó ser un golpe de suerte.', 'Was nach einer Katastrophe aussah, erwies sich als Glücksfall.'],
        ['Siempre dijo que la obra no estaba terminada cuando se hizo pública.', 'Sie sagte immer, die Arbeit sei noch nicht fertig gewesen, als sie bekannt wurde.']] },
{ id:'uvas', topic:'Bräuche', level:'B2', title:'Las doce uvas',
  body:`En España, la última noche del año tiene un ritual muy preciso. Poco antes de las doce, millones de personas se colocan delante del televisor con doce uvas preparadas. Con cada campanada del reloj de la Puerta del Sol, en Madrid, hay que comerse una. Quien termina a tiempo, dicen, tendrá un año de suerte.

El reloj, inaugurado en 1866 en la Real Casa de Correos, se ha convertido en un símbolo nacional. Desde 1962, las campanadas se retransmiten por televisión, y miles de personas las siguen en directo en la propia plaza.

Sobre el origen de la costumbre hay dos versiones. Según la más conocida, en 1909 los agricultores de Alicante tuvieron una cosecha excepcional y, para vender lo que sobraba, ofrecieron las uvas de la suerte. Sin embargo, ya en la década de 1880 algunos periódicos mencionan la costumbre. La burguesía madrileña había copiado de Francia la moda de tomar uvas con champán en Nochevieja, y un grupo de madrileños fue a la Puerta del Sol a imitarla en tono de burla.

Probablemente la cosecha de 1909 solo dio el empujón definitivo a una costumbre que ya existía. Hoy muchas de esas uvas vienen del Vinalopó, en Alicante, donde maduran dentro de una bolsa de papel. La tradición ha llegado también a varios países de América Latina.`,
  q:[['Was spricht gegen die bekannte Erklärung von 1909?', ['Zeitungen kannten den Brauch schon um 1880', 'In Alicante wachsen gar keine Trauben', 'Die Uhr an der Puerta del Sol schlug erst ab 1962'], 'Sin embargo, ya en la década de 1880 algunos periódicos mencionan la costumbre.',
       '¿Qué contradice la explicación de 1909?', ['La costumbre ya salía en la prensa hacia 1880', 'En Alicante no se cultivan uvas', 'El reloj no dio las campanadas hasta 1962']],
     ['Wie entstand der Brauch nach der älteren Version?', ['Als Spott über eine französische Mode der Reichen', 'Als Geschenk der Königin an das Volk von Madrid', 'Als Werbung der Weinbauern aus Alicante'], 'un grupo de madrileños fue a la Puerta del Sol a imitarla en tono de burla',
       '¿Cómo nació la costumbre según la versión más antigua?', ['Como burla de una moda francesa de los ricos', 'Como regalo de la reina al pueblo de Madrid', 'Como publicidad de los agricultores de Alicante']],
     ['Was ist wahrscheinlich die Wahrheit?', ['1909 gab nur den letzten Anstoß', '1909 war der Brauch noch ganz unbekannt', 'Der Brauch kam aus Lateinamerika'], 'Probablemente la cosecha de 1909 solo dio el empujón definitivo a una costumbre que ya existía.',
       '¿Qué es lo más probable?', ['Que 1909 solo diera el último empujón', 'Que en 1909 nadie conociera la costumbre', 'Que la costumbre viniera de América Latina']]],
  keep:[['Quien termina a tiempo, dicen, tendrá un año de suerte.', 'Wer rechtzeitig fertig wird, so heißt es, hat ein glückliches Jahr.'],
        ['Sobre el origen de la costumbre hay dos versiones.', 'Über den Ursprung des Brauchs gibt es zwei Versionen.'],
        ['Probablemente la cosecha de 1909 solo dio el empujón definitivo a una costumbre que ya existía.', 'Wahrscheinlich gab die Ernte von 1909 einem Brauch, den es schon gab, nur den letzten Anstoß.']] },
{ id:'silbo', topic:'Sprache', level:'B2', title:'El silbo gomero',
  body:`La Gomera, en las islas Canarias, es una isla de barrancos profundos. Dos casas pueden estar a un kilómetro en línea recta y a horas de camino. Para entenderse de una ladera a otra, sus habitantes se comunicaban silbando, y con la llegada de los castellanos el silbo pasó a reproducir el español. Un buen silbador se oye a varios kilómetros.

El silbo no es un idioma distinto, sino una forma de silbar el español. Las cinco vocales se reducen a dos silbidos diferentes, y las consonantes, a cuatro. Con tan pocos sonidos, el contexto lo es todo, pero los buenos silbadores mantienen conversaciones enteras.

A mediados del siglo XX estuvo a punto de desaparecer. Muchos gomeros emigraron, y con las carreteras y el teléfono el silbo dejó de ser necesario. Los jóvenes ya no lo aprendían.

La recuperación llegó desde la escuela. Desde 1999, el silbo es asignatura obligatoria en primaria y secundaria en toda la isla, y en 2009 la UNESCO lo declaró Patrimonio Cultural Inmaterial de la Humanidad. Según la organización, es el único lenguaje silbado del mundo plenamente desarrollado y practicado por una comunidad numerosa. Hoy lo entienden casi todos los gomeros, y lo silban sobre todo los mayores y los jóvenes.`,
  q:[['Warum pfiffen die Bewohner von La Gomera?', ['Um sich über die Schluchten zu verständigen', 'Weil die Kastilier ihre Sprache verboten hatten', 'Um sich vor Piraten an der Küste gegenseitig zu warnen'], 'Para entenderse de una ladera a otra, sus habitantes se comunicaban silbando',
       '¿Por qué silbaban los habitantes de La Gomera?', ['Para hablarse de un barranco a otro', 'Porque los castellanos habían prohibido su lengua', 'Para avisarse de la llegada de piratas']],
     ['Was ist das Silbo eigentlich?', ['Gepfiffenes Spanisch, keine eigene Sprache', 'Ein Code aus festen Signalen für Hirten', 'Die Sprache der Ureinwohner der Insel'], 'El silbo no es un idioma distinto, sino una forma de silbar el español.',
       '¿Qué es en realidad el silbo?', ['Español silbado, no una lengua propia', 'Un código de señales fijas para pastores', 'La lengua de los primeros habitantes']],
     ['Warum wäre es fast verschwunden?', ['Straßen und Telefon machten es überflüssig', 'Franco verbot es in den Schulen', 'Die Schulen verboten es als Störung im Unterricht'], 'con las carreteras y el teléfono el silbo dejó de ser necesario',
       '¿Por qué estuvo a punto de perderse?', ['Las carreteras y el teléfono lo hicieron innecesario', 'Franco lo prohibió en las escuelas', 'Las escuelas lo prohibieron porque molestaba en clase']]],
  keep:[['El silbo no es un idioma distinto, sino una forma de silbar el español.', 'Das Silbo ist keine eigene Sprache, sondern eine Art, Spanisch zu pfeifen.'],
        ['A mediados del siglo XX estuvo a punto de desaparecer.', 'Mitte des 20. Jahrhunderts wäre es beinahe verschwunden.'],
        ['La recuperación llegó desde la escuela.', 'Die Rettung kam aus der Schule.']] },
{ id:'lince', topic:'Natur', level:'C1', title:'El regreso del lince ibérico',
  body:`A comienzos de este siglo, el lince ibérico era el felino más amenazado del planeta. En 2002 apenas quedaban 94 ejemplares, repartidos en dos zonas de Andalucía, Doñana y Sierra Morena. Muchos daban la especie por perdida.

Su problema principal tenía nombre: el conejo. El lince se alimenta casi solo de conejos, y dos enfermedades, la mixomatosis y la enfermedad hemorrágica vírica, habían diezmado sus poblaciones. A eso se sumaban la caza ilegal, los cepos y la pérdida de hábitat.

La recuperación se considera uno de los grandes éxitos de la conservación en Europa. España y Portugal criaron linces en cautividad y los soltaron en nuevas zonas, repoblaron conejos y firmaron acuerdos con fincas privadas. Según el último censo oficial, en 2025 había 2.663 linces, un 11 % más que el año anterior. En 2024, la UICN lo pasó de especie en peligro a vulnerable.

El peligro hoy está en el asfalto. Los atropellos causan casi ocho de cada diez muertes registradas, por lo que se construyen pasos de fauna y vallas en las carreteras que cruzan su territorio. Además, el lince sigue dependiendo de una presa tan frágil como el conejo.`,
  q:[['Warum hing das Schicksal des Luchses am Kaninchen?', ['Er frisst fast nur Kaninchen', 'Kaninchen übertrugen Krankheiten auf ihn', 'Jäger lockten ihn mit Kaninchen in Fallen'], 'El lince se alimenta casi solo de conejos',
       '¿Por qué dependía tanto el lince del conejo?', ['Casi no come otra cosa', 'Los conejos le contagiaban enfermedades', 'Los cazadores lo atraían con conejos']],
     ['Was zeigt die neue Einstufung von 2024?', ['Gerettet ist er nicht, nur weniger gefährdet', 'Die Art gilt seitdem als gar nicht mehr gefährdet', 'Er darf jetzt wieder gejagt werden'], 'En 2024, la UICN lo pasó de especie en peligro a vulnerable.',
       '¿Qué indica la nueva categoría de 2024?', ['Que corre menos peligro, pero no está a salvo', 'Que la especie ya no se considera amenazada', 'Que se puede volver a cazar']],
     ['Warum baut man Wildbrücken und Zäune?', ['Die meisten toten Luchse wurden überfahren', 'Damit Luchse die Fincas nicht verlassen', 'Damit Wilderer nicht an sie herankommen'], 'Los atropellos causan casi ocho de cada diez muertes registradas',
       '¿Por qué se construyen pasos de fauna y vallas?', ['Los coches causan la mayoría de las muertes', 'Para que los linces no salgan de las fincas', 'Para que los furtivos no se acerquen a ellos']]],
  keep:[['Muchos daban la especie por perdida.', 'Viele hielten die Art für verloren.'],
        ['Su problema principal tenía nombre: el conejo.', 'Sein Hauptproblem hatte einen Namen: das Kaninchen.'],
        ['El peligro hoy está en el asfalto.', 'Die Gefahr liegt heute auf dem Asphalt.']] },
{ id:'cholitas', topic:'Sport', level:'C1', title:'Las cholitas luchadoras',
  body:`Los domingos por la tarde, en un polideportivo de El Alto, la ciudad que se extiende por encima de La Paz a más de 4.000 metros, el público grita, ríe y abuchea. En el ring pelean mujeres aimaras con trenzas, sombrero bombín y pollera, la falda amplia de varias capas que llevan muchas mujeres indígenas de los Andes.

La lucha libre llegó a Bolivia desde México hace décadas, pero hasta 2001 solo peleaban hombres. Ese año, con el público en descenso, el promotor Juan Mamani tuvo una idea: subir al ring a mujeres de pollera. Muchos luchadores se burlaron. Según ellos, una cholita servía para la cocina, no para el cuadrilátero.

El espectáculo funcionó. Hoy acuden familias de El Alto y también turistas extranjeros. Las peleas están coreografiadas, como en la lucha libre mexicana, con buenas y malas, llaves aparatosas y mucho humor.

Detrás del show hay algo más. Durante mucho tiempo, las mujeres de pollera sufrieron discriminación en Bolivia, y la palabra chola se usaba como insulto. Para muchas luchadoras, pelear con la ropa de sus madres es una forma de reivindicarla. Una antropóloga que las estudió observa que los turistas las ven como algo tradicional y exótico, aunque la lucha libre vino de fuera, y que ellas aprovechan esa mirada para ganar dinero y prestigio.`,
  q:[['Warum holte Mamani 2001 Frauen in den Ring?', ['Es kamen immer weniger Zuschauer', 'Die Frauen hatten es jahrelang gefordert', 'Ein Gesetz verlangte gleiche Chancen'], 'Ese año, con el público en descenso, el promotor Juan Mamani tuvo una idea',
       '¿Por qué subió Mamani a mujeres al ring en 2001?', ['Cada vez venía menos gente', 'Las mujeres lo pedían desde hacía años', 'Una ley exigía igualdad de oportunidades']],
     ['Was bedeutet der Kampf in Pollera für viele Ringerinnen?', ['Sie werten die Kleidung ihrer Mütter auf', 'Sie kämpfen so nur für die Touristen', 'Sie wollen zeigen, dass die Pollera unpraktisch ist'], 'Para muchas luchadoras, pelear con la ropa de sus madres es una forma de reivindicarla.',
       '¿Qué significa para muchas luchar con pollera?', ['Dar valor a la ropa de sus madres', 'Luchar solo para los turistas', 'Demostrar que la pollera no es práctica']],
     ['Was ist am Blick der Touristen widersprüchlich?', ['Sie halten für traditionell, was aus Mexiko kam', 'Sie zahlen mehr Eintritt als Einheimische', 'Sie halten die Kämpfe für echt'], 'los turistas las ven como algo tradicional y exótico, aunque la lucha libre vino de fuera',
       '¿Qué contradicción hay en la mirada de los turistas?', ['Creen tradicional algo que vino de fuera', 'Pagan más entrada que la gente de allí', 'Piensan que las peleas son de verdad']]],
  keep:[['Muchos luchadores se burlaron.', 'Viele Ringer machten sich lustig.'],
        ['El espectáculo funcionó.', 'Die Show kam an.'],
        ['Detrás del show hay algo más.', 'Hinter der Show steckt mehr.']] },
{ id:'campoamor', topic:'Persönlichkeiten', level:'C1', title:'Clara Campoamor y el voto femenino',
  body:`En las elecciones de junio de 1931, las primeras de la Segunda República, las mujeres españolas podían ser elegidas, pero no votar. Tres consiguieron escaño. Una de ellas era Clara Campoamor, abogada madrileña de 43 años y diputada del Partido Radical.

Campoamor defendió que la nueva Constitución reconociera el voto de las mujeres sin condiciones. El debate dividió a la izquierda republicana. Su rival más conocida fue otra diputada, la abogada Victoria Kent, del Partido Radical Socialista, que pidió aplazarlo: temía que las mujeres, muy influidas por la Iglesia, votaran a la derecha.

El 1 de octubre de 1931, tras un debate que hizo historia, el Congreso aprobó el sufragio femenino por 161 votos a favor y 121 en contra. Las mujeres votaron por primera vez en las elecciones generales del 19 de noviembre de 1933.

Aquellas elecciones las ganó la derecha, y muchos culparon a las mujeres y, sobre todo, a Campoamor. Ella perdió su escaño y quedó aislada políticamente. Al comenzar la Guerra Civil se marchó de España, y murió en el exilio, en Lausana, en 1972. Hoy muchas calles y colegios de España llevan su nombre.`,
  q:[['Warum war ein Teil der Linken gegen das sofortige Frauenwahlrecht?', ['Man fürchtete Stimmen für die Rechte', 'Man hielt Frauen für zu wenig gebildet', 'Die Kirche hatte heftig dagegen protestiert'], 'temía que las mujeres, muy influidas por la Iglesia, votaran a la derecha',
       '¿Por qué parte de la izquierda no quería dar el voto a las mujeres todavía?', ['Temía que favoreciera a la derecha', 'Creía que las mujeres sabían demasiado poco', 'La Iglesia había protestado con fuerza']],
     ['Wie ging die Abstimmung vom 1. Oktober 1931 aus?', ['161 zu 121 für das Frauenwahlrecht', 'Einstimmig für das Wahlrecht', 'Abgelehnt mit 161 gegen 121 Stimmen'], 'el Congreso aprobó el sufragio femenino por 161 votos a favor y 121 en contra',
       '¿Cómo acabó la votación del 1 de octubre de 1931?', ['Con 161 votos a favor y 121 en contra', 'Con un sí por unanimidad', 'Con 161 votos en contra y 121 a favor']],
     ['Was ist an Campoamors Schicksal bitter?', ['Man gab ihr die Schuld am Sieg der Rechten', 'Victoria Kent setzte sich am Ende durch', 'Die Frauen durften 1933 doch nicht wählen'], 'Aquellas elecciones las ganó la derecha, y muchos culparon a las mujeres y, sobre todo, a Campoamor.',
       '¿Qué tiene de amargo el destino de Campoamor?', ['La culparon de la victoria de la derecha', 'Al final se impuso Victoria Kent', 'Las mujeres no pudieron votar en 1933']]],
  keep:[['Tres consiguieron escaño.', 'Drei bekamen einen Sitz.'],
        ['Las mujeres votaron por primera vez en las elecciones generales del 19 de noviembre de 1933.', 'Frauen wählten zum ersten Mal bei der Parlamentswahl am 19. November 1933.'],
        ['Ella perdió su escaño y quedó aislada políticamente.', 'Sie verlor ihren Sitz und war politisch isoliert.']] },
{ id:'ratonperez', topic:'Kultur', level:'B2', title:'El ratoncito Pérez',
  body:`Cuando a un niño español se le cae un diente de leche, lo pone debajo de la almohada. Por la noche llega el ratoncito Pérez, se lo lleva y deja a cambio una moneda o un pequeño regalo. La figura es popular también en América Latina, donde muchos lo llaman simplemente ratón Pérez.

Pocos saben que el personaje tiene un origen concreto. En 1894, al pequeño rey Alfonso XIII, que tenía ocho años, se le cayó un diente. Su madre, la reina regente María Cristina, encargó un cuento al padre Luis Coloma, un jesuita y escritor cercano a la corte.

En la historia, el protagonista es el rey Buby, como llamaba la reina a su hijo. Una noche, el ratón Pérez lo lleva por las cañerías de Madrid hasta su casa: una caja de galletas en el sótano de la confitería Prast, en la calle del Arenal. Por el camino, el pequeño rey descubre cómo viven los niños pobres de su ciudad.

El manuscrito original se guarda en la Biblioteca del Palacio Real. Desde 2003, una placa en el número 8 de la calle del Arenal recuerda que allí vivió el famoso ratón, y en el mismo edificio hay hoy un pequeño museo dedicado a él. La casa de un personaje inventado se ha convertido así en una parada más para las familias que visitan Madrid.`,
  q:[['Warum entstand die Geschichte?', ['Dem jungen König war ein Zahn ausgefallen', 'Eine Konditorei wollte Werbung machen', 'Die Kirche wollte armen Kindern Geld schenken'], 'En 1894, al pequeño rey Alfonso XIII, que tenía ocho años, se le cayó un diente.',
       '¿Por qué se escribió el cuento?', ['Al joven rey se le había caído un diente', 'Una confitería quería hacerse publicidad', 'La Iglesia quería dar dinero a los niños pobres']],
     ['Was entdeckt der kleine König unterwegs?', ['Wie arme Kinder in Madrid leben', 'Wie man sich die Zähne richtig putzt', 'Wie die Kanalisation von Madrid gebaut ist'], 'Por el camino, el pequeño rey descubre cómo viven los niños pobres de su ciudad.',
       '¿Qué descubre el pequeño rey por el camino?', ['La vida de los niños pobres de Madrid', 'La forma correcta de lavarse los dientes', 'La construcción de las cañerías de Madrid']],
     ['Was ist an der Gedenktafel in der Calle del Arenal kurios?', ['Sie ehrt das Haus einer erfundenen Figur', 'Dort lebte der Jesuit Luis Coloma', 'Dort liegt das Originalmanuskript'], 'La casa de un personaje inventado se ha convertido así en una parada más para las familias que visitan Madrid.',
       '¿Qué tiene de curioso la placa de la calle del Arenal?', ['Recuerda la casa de alguien que no existió', 'Allí vivió el jesuita Luis Coloma', 'Allí se guarda el manuscrito original']]],
  keep:[['Cuando a un niño español se le cae un diente de leche, lo pone debajo de la almohada.', 'Wenn ein spanisches Kind einen Milchzahn verliert, legt es ihn unter das Kopfkissen.'],
        ['Pocos saben que el personaje tiene un origen concreto.', 'Nur wenige wissen, dass die Figur einen ganz bestimmten Ursprung hat.'],
        ['El manuscrito original se guarda en la Biblioteca del Palacio Real.', 'Das Originalmanuskript wird in der Bibliothek des Königspalasts aufbewahrt.']] },
{ id:'mate', topic:'Bräuche', level:'B2', title:'El mate',
  body:`En Argentina y Uruguay es habitual ver a alguien con un termo bajo el brazo y un pequeño recipiente en la mano, en la oficina, en el parque o en la playa. Es el equipo del mate, la infusión más popular de la región.

El mate se prepara con yerba mate, las hojas secas y molidas de un árbol originario de la cuenca de los ríos Paraná, Paraguay y Uruguay. Los guaraníes ya la consumían antes de la llegada de los europeos. Se toma caliente con una bombilla, una especie de pajita de metal con un filtro en la punta, desde un recipiente que también se llama mate y que tradicionalmente era una calabaza.

Lo más importante es que se comparte. Una persona, el cebador, echa el agua, toma el primero y va pasando el mate a los demás, uno por uno, siempre con la misma bombilla. Quien no quiere más dice simplemente gracias; decirlo antes de tiempo puede dejarte sin el siguiente.

En Argentina, una ley de 2013 declaró el mate infusión nacional, y la yerba está presente en más del 90 % de los hogares. Aun así, los uruguayos consumen todavía más: unos 10 kilos de yerba por persona al año, frente a unos 6 en Argentina. En Paraguay, en cambio, se bebe mucho tereré, la versión fría.`,
  q:[['Was ist beim Mate das Wichtigste?', ['Man teilt ihn', 'Die richtige Wassertemperatur', 'Eine echte Kalebasse als Gefäß'], 'Lo más importante es que se comparte.',
       '¿Qué es lo más importante del mate?', ['Tomarlo en compañía', 'La temperatura exacta del agua', 'Una calabaza auténtica como recipiente']],
     ['Warum sagt man nicht zu früh „gracias“?', ['Es heißt, dass man keinen mehr will', 'Es gilt als unhöflich', 'Dann muss man selbst den nächsten Aufguss machen'], 'Quien no quiere más dice simplemente gracias; decirlo antes de tiempo puede dejarte sin el siguiente.',
       '¿Por qué no hay que decir «gracias» demasiado pronto?', ['Significa que ya no quieres más', 'Se considera de mala educación', 'Tienes que preparar tú el siguiente']],
     ['Wo trinkt man am meisten Yerba pro Kopf?', ['In Uruguay, nicht in Argentinien', 'In Paraguay, wegen des Tereré', 'In Argentinien, wo es Nationalgetränk ist'], 'Aun así, los uruguayos consumen todavía más',
       '¿Dónde se consume más yerba por persona?', ['En Uruguay, por delante de Argentina', 'En Paraguay, por el tereré', 'En Argentina, donde es bebida nacional']]],
  keep:[['Lo más importante es que se comparte.', 'Das Wichtigste ist, dass man ihn teilt.'],
        ['Los guaraníes ya la consumían antes de la llegada de los europeos.', 'Die Guaraní tranken ihn schon vor der Ankunft der Europäer.'],
        ['Quien no quiere más dice simplemente gracias; decirlo antes de tiempo puede dejarte sin el siguiente.', 'Wer nicht mehr will, sagt einfach „danke“; sagt man es zu früh, kann man den nächsten verpassen.']] }
]
};
const textSentences = body => body.split(/\n\s*\n/).map(p => p.trim().split(new RegExp(`(?<=${rxSet(P_STOP)})\\s+(?=[A-ZÅÄÖÁÉÍÓÚÑ¿¡0-9])`)));
