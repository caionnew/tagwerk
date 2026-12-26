/* Reihen: Lesetexte, die aufeinander aufbauen und in fester Reihenfolge gelesen werden (Rahmen seit 24.97.0, Inhalte in
   Paketen). Aufbau, Erzählformen und Regeln für den Inhalt in docs/REIHEN.md. Kurz:
   { id, title, topic, level, form, teaser, intro:[Zielsprache, Deutsch], real, cast:[[Name, Beschreibung, ab Teil]],
     words:[[Wort, ab Teil]], parts:[{ title, when, date, hook, recap:[Zielsprache, Deutsch], body, q, keep, src }] }
   Jeder Teil hat dieselben Felder wie ein Lesetext (body, q, keep); Kennung, Thema und Niveau kommen von der Reihe. */
const SERIES = {
sv:[
// Paket 1 (24.98.0): Palme-Mord, „Wie es geschah“. Fakten geprüft am 28.11.2026 an den Quellen je Teil; Stand der Ermittlung
// nach dem Beschluss vom 18.12.2025 (Oberstaatsanwalt Guné: Engström nicht mehr benannt, Ermittlung bleibt eingestellt).
{ id:'palme', title:'Natten på Sveavägen', topic:'Geschichte', level:'B2', form:'live',
  teaser:'Mordet på Olof Palme, från skotten på Sveavägen till i dag.',
  intro:['Den 28 februari 1986 skjuts statsminister Olof Palme ihjäl på väg hem från bion. Det här är berättelsen om natten, spåren och frågan som Sverige fortfarande saknar svar på.',
    'Am 28. Februar 1986 wird Ministerpräsident Olof Palme auf dem Heimweg vom Kino erschossen. Die Geschichte der Nacht, der Spuren und der Frage, auf die Schweden bis heute keine Antwort hat.'],
  real:'Alles belegt, keine erfundenen Figuren. Was Beteiligte sagten, steht sinngemäß da.',
  cast:[['Olof Palme', 'Ministerpräsident, Sozialdemokrat', 1], ['Lisbet Palme', 'seine Frau', 1], ['Mårten Palme', 'der Sohn, mit seiner Freundin im Kino', 1],
    ['Ingvar Carlsson', 'stellvertretender Ministerpräsident, übernimmt in der Nacht', 2], ['Hans Holmér', 'Polizeichef von Stockholm, leitet die Ermittlung', 3],
    ['„33-åringen“', 'der erste Verdächtige, nach wenigen Tagen frei', 3], ['Christer Pettersson', '1989 verurteilt, im selben Jahr freigesprochen', 5],
    ['Krister Petersson', 'Chefankläger, stellt 2020 die Ermittlung ein', 6], ['Stig Engström', 'der „Skandia-Mann“, 2020 benannt, gestorben 2000', 6],
    ['Lennart Guné', 'Oberstaatsanwalt, prüft 2025 den Beschluss', 6]],
  words:[['livvakt', 1], ['biograf', 1], ['skott', 2], ['gärningsman', 2], ['utredning', 3], ['vittne', 3], ['bevis', 3], ['åklagare', 3], ['spår', 4], ['tingsrätt', 5], ['hovrätt', 5], ['åtala', 6]],
  parts:[
    { title:'Fredag kväll', when:'28 feb 1986', date:'Stockholm, fredag 28 februari 1986',
      body:`Klockan är åtta på fredagskvällen den 28 februari 1986. I lägenheten i Gamla stan bestämmer sig Olof och Lisbet Palme för att gå på bio. Deras son Mårten och hans flickvän ska se en ny svensk film, ”Bröderna Mozart”, på biografen Grand på Sveavägen. Föräldrarna följer med.

Några livvakter har statsministern inte med sig. Han har redan sagt att han inte behöver dem mer i dag. Palme vill kunna röra sig fritt i sin stad, och i Sverige är det inte ovanligt att en politiker går omkring utan skydd.

Strax efter halv nio tar paret tunnelbanan från Gamla stan till Rådmansgatan. Vid biografen träffar de sonen och hans flickvän, och Palme köper biljetterna själv i kassan. Filmen börjar kvart över nio. Den handlar om en regissör som sätter upp en opera av Mozart på sitt eget sätt.

Strax efter elva är filmen slut. En stund står de fyra kvar på trottoaren och pratar. Sedan säger föräldrarna hej då och börjar gå söderut längs Sveavägen, mot Hötorget. Vid Adolf Fredriks kyrka går de över gatan. De stannar framför ett skyltfönster och fortsätter sedan på den östra sidan.

Det är nästan tomt på gatan. Vid hörnet av Tunnelgatan är klockan 23.21. En man kommer gående bakom dem.`,
      q:[['Warum war Palme an diesem Abend ohne Leibwächter unterwegs?', ['Er hatte sie für den Tag selbst abbestellt', 'Die Säpo hatte den Schutz kurz zuvor gestrichen', 'Sie sollten erst später am Kino zu ihm stoßen'], 'Han har redan sagt att han inte behöver dem mer i dag.', 'Varför har Palme inga livvakter med sig den här kvällen?', ['Han har själv avböjt dem för dagen', 'Säkerhetspolisen har nyss dragit in skyddet', 'De ska möta honom vid biografen']],
         ['Was sagt der Text über Schweden in dieser Zeit?', ['Politiker ohne Schutz waren dort nichts Besonderes', 'Der Regierungschef hatte stets Polizisten an seiner Seite', 'Politiker mieden aus Angst die Innenstadt'], 'i Sverige är det inte ovanligt att en politiker går omkring utan skydd', 'Vad säger texten om Sverige vid den här tiden?', ['Politiker utan skydd var inget ovanligt', 'Statsministern hade alltid poliser med sig', 'Politiker undvek city av rädsla']],
         ['Was taten die Palmes direkt nach dem Film?', ['Sie standen noch eine Weile auf dem Gehweg', 'Sie fuhren mit der U-Bahn nach Hause', 'Sie gingen mit dem Sohn Richtung Hötorget'], 'En stund står de fyra kvar på trottoaren och pratar.', 'Vad gör paret Palme direkt efter filmen?', ['De står kvar en stund på trottoaren', 'De tar tunnelbanan hem igen', 'De går med sonen mot Hötorget']]],
      keep:[['Föräldrarna följer med.', 'Die Eltern gehen mit.'], ['Det är nästan tomt på gatan.', 'Die Straße ist fast leer.']],
      src:['Wikipedia (englisch), „Assassination of Olof Palme“', 'Polisen, „Palmeutredningen – polisens arbete“'] },
    { title:'Natten', when:'1 mars 1986', date:'Stockholm, natten till lördag 1 mars 1986',
      hook:'Två skott på Sveavägen, och en man som springer.',
      recap:['Fredag kväll, 28 februari 1986: Olof och Lisbet Palme går hem från bion utan livvakter. Vid hörnet av Tunnelgatan kommer en man gående bakom dem.',
        'Freitagabend, 28. Februar 1986: Olof und Lisbet Palme gehen ohne Leibwächter vom Kino nach Hause. An der Ecke Tunnelgatan kommt ein Mann hinter ihnen her.'],
      body:`Mannen lyfter en revolver och skjuter Olof Palme i ryggen på nära håll. Sedan skjuter han en gång till. Kulan träffar Lisbet Palme, men hon skadas bara lätt. Statsministern faller ihop på trottoaren. Gärningsmannen springer in på Tunnelgatan och uppför trapporna mot Malmskillnadsgatan. Sedan försvinner han.

Allt har gått på några sekunder. En taxichaufför har sett skotten och ropar ut det i taxiradion. Två unga kvinnor i en bil i närheten springer fram och försöker hjälpa. Efter ett par minuter kommer en polisbil, och en ambulans som råkar köra förbi stoppas. Klockan 23.28 åker den mot Sabbatsbergs sjukhus. Lisbet vägrar att lämna sin man.

På sjukhuset kan läkarna inte rädda honom. Klockan 00.06, natten till lördagen, förklaras Olof Palme död. Han blev 59 år.

Vice statsminister Ingvar Carlsson får beskedet och åker till regeringskansliet Rosenbad. Klockan 00.45 är han där och tar över statsministerns uppgifter. Klockan 01.10 kommer nyheten i radio. De flesta svenskar sover och får veta det först på morgonen. Klockan 05.15 håller regeringen presskonferens.

Polisen letar efter mannen från Sveavägen. Men ingen vet vem han är, och ingen vet vart han har tagit vägen.`,
      q:[['Warum erfuhren die meisten Schweden erst am Morgen vom Mord?', ['Sie schliefen schon, als es im Radio kam', 'Die Regierung hielt die Nachricht bis morgens zurück', 'Das Radio sendete in der Nacht keine Nachrichten'], 'De flesta svenskar sover och får veta det först på morgonen.', 'Varför får de flesta svenskar veta det först på morgonen?', ['De sover redan när det kommer i radio', 'Regeringen håller inne nyheten till morgonen', 'Radion sänder inte på natten']],
         ['Wie kam Palme ins Krankenhaus?', ['Mit einem Krankenwagen, der zufällig vorbeikam', 'Mit dem Taxi, dessen Fahrer die Schüsse sah', 'Im ersten Polizeiwagen am Tatort'], 'en ambulans som råkar köra förbi stoppas', 'Hur kommer Palme till sjukhuset?', ['Med en ambulans som råkar köra förbi', 'Med taxin vars chaufför såg skotten', 'I den första polisbilen på platsen']],
         ['Was ist am Ende dieser Nacht offen?', ['Wer der Täter ist und wohin er floh', 'Ob Palme den Anschlag auf der Straße überlebt', 'Wer jetzt die Regierung führt'], 'Men ingen vet vem han är, och ingen vet vart han har tagit vägen.', 'Vad är oklart när natten är slut?', ['Vem gärningsmannen är och vart han flydde', 'Om Palme kommer att överleva skotten på gatan', 'Vem som nu leder regeringen']]],
      keep:[['Allt har gått på några sekunder.', 'Alles ist in wenigen Sekunden passiert.'], ['Lisbet vägrar att lämna sin man.', 'Lisbet weigert sich, ihren Mann zu verlassen.']],
      src:['Wikipedia (englisch), „Assassination of Olof Palme“ (Zeitleiste der Nacht nach dem Bericht der Juristenkommission, SOU 1987:14)', 'Sveriges Radio, „Natten då Sverige väcktes ur sin Törnrosasömn“', 'Polisen, „Palmeutredningen – polisens arbete“'] },
    { title:'33-åringen', when:'mars 1986', date:'Stockholm, mars 1986',
      hook:'Sverige sörjer, och polisen griper en misstänkt.',
      recap:['Olof Palme skjuts på Sveavägen och dör strax efter midnatt. Gärningsmannen försvinner, och ingen vet vem han är.',
        'Olof Palme wird auf der Sveavägen erschossen und stirbt kurz nach Mitternacht. Der Täter verschwindet, niemand weiß, wer er ist.'],
      body:`Dagen efter mordet ligger blommor på trottoaren vid Tunnelgatan. Hela dagen kommer människor dit, och många gråter. Ett mord på en statsminister har Sverige aldrig varit med om. Även utomlands sörjer man. Flera länder, bland andra Indien och Portugal, utlyser landssorg.

Utredningen leds av länspolismästaren i Stockholm, Hans Holmér. Hundratals poliser arbetar med fallet, och tusentals tips kommer in. Ungefär en vecka efter mordet sprider polisen en fantombild av gärningsmannen. Den finns i alla tidningar och på tv. Men vittnet som bilden bygger på har troligen inte sett mördaren.

Den 12 mars grips en 33-årig man. Enligt polisen är han känd i högerextrema kretsar och fientlig mot Palme. Tidningarna kallar honom ”33-åringen”.

Den 15 mars hålls en minnesceremoni i Stockholms stadshus, och gäster från hela världen kommer dit. Omkring 150 000 människor går i sorgetåget genom staden. Olof Palme begravs på Adolf Fredriks kyrkogård, bara några hundra meter från platsen där han sköts.

Kort därefter släpps 33-åringen fri. Bevisen är svaga, och polisen och åklagaren är inte överens. Mördaren är fortfarande okänd. Men Hans Holmér misstänker redan något helt annat.`,
      q:[['Warum war das Phantombild wenig wert?', ['Wer es beschrieb, hatte den Täter wohl nie gesehen', 'Es erschien erst Wochen nach der Tat in den Zeitungen', 'Es zeigte nur einen Mann von hinten'], 'Men vittnet som bilden bygger på har troligen inte sett mördaren.', 'Varför är fantombilden inte mycket värd?', ['Vittnet har troligen aldrig sett mördaren', 'Den kommer först flera veckor efter mordet', 'Den visar bara en man bakifrån']],
         ['Was zeigt die Freilassung des „33-Jährigen“ über die Ermittlung?', ['Polizei und Anklage waren sich nicht einig', 'Er hatte für die Tatnacht ein Alibi', 'Ein Zeuge nahm seine Aussage zurück'], 'Bevisen är svaga, och polisen och åklagaren är inte överens.', 'Vad visar det om utredningen att 33-åringen släpps?', ['Polisen och åklagaren är inte överens', 'Han har ett säkert alibi för mordnatten', 'Ett vittne tar tillbaka sitt vittnesmål']],
         ['Warum traf der Mord Schweden so hart?', ['Ein Regierungschef war dort nie ermordet worden', 'Palme war erst seit wenigen Wochen wieder im Amt', 'Es war der erste politische Mord in Europa seit 1945'], 'Ett mord på en statsminister har Sverige aldrig varit med om.', 'Varför drabbar mordet Sverige så hårt?', ['Aldrig förut har en svensk statsminister mördats', 'Palme har bara varit statsminister i några veckor', 'Det är Europas första politiska mord sedan kriget']]],
      keep:[['Hela dagen kommer människor dit, och många gråter.', 'Den ganzen Tag kommen Menschen dorthin, und viele weinen.'], ['Mördaren är fortfarande okänd.', 'Der Mörder ist weiterhin unbekannt.']],
      src:['Wikipedia (englisch), „Assassination of Olof Palme“ (Phantombild, Beerdigung)', 'Wikipedia (englisch), „Victor Gunnarsson“', 'Sveriges Radio, Übersicht der Verdächtigen (sverigesradio.se, Artikel 7491047)'] },
    { title:'Spåret', when:'1986–1987', date:'Stockholm, vintern 1986–1987',
      hook:'Polischefen har ett eget spår, och han är säker på sin sak.',
      recap:['Den första misstänkte, ”33-åringen”, släpps efter några dagar. Hans Holmér, som leder utredningen, misstänker redan något helt annat.',
        'Der erste Verdächtige, der „33-Jährige“, kommt nach wenigen Tagen frei. Hans Holmér, der die Ermittlung leitet, hat schon etwas ganz anderes im Verdacht.'],
      body:`Hans Holmér tror att mordet är en politisk handling, planerad av en organisation. Holmér misstänker PKK, en kurdisk organisation som den svenska regeringen har stämplat som terroristisk. Enligt hans teori ville PKK hämnas för terroriststämpeln. Under hela året arbetar utredningen mest med det spåret. Holmér syns ofta i tv, och på en presskonferens visar han upp en revolver av samma typ som mordvapnet.

Alla är inte övertygade. Flera poliser och åklagare tycker att bevisen är tunna, och att andra spår glöms bort. Men Holmér står fast. I december 1986 säger han i tv att han är 95 procent säker på att PKK ligger bakom mordet.

I januari 1987 slår polisen till. Ett tjugotal kurder grips i en stor razzia, och tidningarna skriver stora rubriker. Men förhören ger ingenting. Efter några dagar släpps de, eftersom bevisen inte räcker.

Nu blir konflikten mellan Holmér och åklagarna öppen. Regeringen försöker medla, men i februari 1987 måste Holmér lämna utredningen. En månad senare avgår han också som länspolismästare.

Snart har ett helt år gått. Polisen har kontrollerat tusentals tips. Mördaren är fortfarande okänd, och många undrar om polisen har letat på fel ställe från början.`,
      q:[['Welches Motiv unterstellte Holmér der PKK?', ['Rache für die Einstufung als Terrorgruppe', 'Rache für Palmes Politik gegenüber der Türkei', 'Druck, um inhaftierte Kurden in Schweden freizupressen'], 'Enligt hans teori ville PKK hämnas för terroriststämpeln.', 'Vilket motiv tror Holmér att PKK har?', ['Hämnd för terroriststämpeln', 'Hämnd för Palmes politik mot Turkiet', 'Att pressa fram frigivning av fängslade kurder']],
         ['Was warfen Polizisten und Staatsanwälte Holmér vor?', ['Dünne Beweise, andere Spuren blieben liegen', 'Er gebe Ermittlungsdetails an die PKK weiter', 'Er informiere die Regierung zu spät'], 'Flera poliser och åklagare tycker att bevisen är tunna, och att andra spår glöms bort.', 'Vad kritiserar poliser och åklagare Holmér för?', ['Tunna bevis och att andra spår glöms bort', 'Att han läcker detaljer ur utredningen till PKK', 'Att han informerar regeringen för sent']],
         ['Was zeigt Holmérs „95 Prozent sicher“ im Rückblick?', ['Er war sicherer, als die Beweise erlaubten', 'Die Razzia bestätigte seinen Verdacht', 'Ein Kurde hatte die Tat bereits gestanden'], 'Men förhören ger ingenting.', 'Vad visar Holmérs ”95 procent säker” i efterhand?', ['Han var säkrare än bevisen tillät', 'Razzian bekräftade misstanken', 'En kurd hade redan erkänt mordet']]],
      keep:[['Alla är inte övertygade.', 'Nicht alle sind überzeugt.'], ['Men förhören ger ingenting.', 'Aber die Verhöre bringen nichts.']],
      src:['Wikipedia (englisch), „Hans Holmér“', 'Andersson u. a., Göteborgs universitet (Holmérs Aussage in „Magasinet“, 9.12.1986, und „Operation Alpha“)', 'Sveriges Radio, Podcast über Hans Holmér (Operation Alfa, Vermittlung der Regierung)'] },
    { title:'Rättegången', when:'1988–1989', date:'Stockholm, sommaren 1988 till hösten 1989',
      hook:'Nästan tre år efter mordet har polisen en ny misstänkt.',
      recap:['PKK-spåret leder ingenstans, och Hans Holmér lämnar utredningen i februari 1987. Mördaren är fortfarande okänd.',
        'Die PKK-Spur führt ins Leere, Hans Holmér verlässt im Februar 1987 die Ermittlung. Der Mörder ist weiter unbekannt.'],
      body:`Sommaren 1988 skakas utredningen av en skandal. Förläggaren Ebbe Carlsson har bedrivit en egen, hemlig utredning med stöd av justitieministern Anna-Greta Leijon. När det blir känt måste hon avgå.

Nästan tre år efter mordet riktar polisen in sig på en ny man. Han heter Christer Pettersson, är 41 år och har länge haft problem med alkohol och droger. Han har tidigare dömts för dråp. Bekanta berättar att han var i närheten den kvällen. Den 14 december 1988 grips han.

Kort därefter får Lisbet Palme se honom i en vittneskonfrontation. Hon pekar ut honom som mannen hon såg på Sveavägen. Själv säger Pettersson att han är oskyldig. Polisen hittar inget vapen.

I juli 1989 döms han av Stockholms tingsrätt till livstids fängelse. Fallet verkar vara löst. Men försvaret överklagar, och i hovrätten ser det annorlunda ut. Mordvapnet har aldrig hittats, och det finns inget tydligt motiv. Det kommer också fram att Lisbet Palme hade fått veta saker om den misstänkte innan hon pekade ut honom. Kan man lita på hennes vittnesmål?

Hösten 1989 frikänns Christer Pettersson av hovrätten och släpps fri. Senare får han ett skadestånd för tiden i häktet.

Utredningen står nästan där den började.`,
      q:[['Warum musste Justizministerin Leijon zurücktreten?', ['Sie hatte eine geheime Privatermittlung gestützt', 'Sie hatte Holmér gegen die Ankläger verteidigt', 'Sie hatte Pettersson ohne Beweise verhaften lassen'], 'Ebbe Carlsson har bedrivit en egen, hemlig utredning med stöd av justitieministern Anna-Greta Leijon.', 'Varför måste justitieministern Leijon avgå?', ['Hon har stött en hemlig privat utredning', 'Hon har försvarat Holmér mot åklagarna', 'Hon har låtit gripa Pettersson för tidigt']],
         ['Warum war Lisbet Palmes Aussage angreifbar?', ['Sie kannte vorab Details über den Verdächtigen', 'Sie hatte zuerst einen anderen Mann benannt', 'Sie war bei der Gegenüberstellung gar nicht dabei'], 'Det kommer också fram att Lisbet Palme hade fått veta saker om den misstänkte innan hon pekade ut honom.', 'Varför går det att ifrågasätta Lisbet Palmes vittnesmål?', ['Hon visste redan saker om den misstänkte', 'Hon hade tidigare pekat ut en helt annan man', 'Hon var inte med vid konfrontationen']],
         ['Was fehlte der Anklage gegen Pettersson?', ['Tatwaffe und ein erkennbares Motiv', 'Eine Zeugin, die ihn erkannte', 'Hinweise, dass er in der Nähe war'], 'Mordvapnet har aldrig hittats, och det finns inget tydligt motiv.', 'Vad saknas i fallet mot Pettersson?', ['Mordvapnet och ett tydligt motiv', 'Ett vittne som pekar ut honom', 'Uppgifter om att han var i närheten']]],
      keep:[['Själv säger Pettersson att han är oskyldig.', 'Pettersson selbst sagt, er sei unschuldig.'], ['Kan man lita på hennes vittnesmål?', 'Kann man ihrer Zeugenaussage trauen?']],
      src:['SVT, „Allt du behöver veta om mordet på Olof Palme“', 'Sveriges Radio, Übersicht der Verdächtigen (sverigesradio.se, Artikel 7491047)', 'Wikipedia (norwegisch), „Christer Pettersson“ (Daten der Festnahme und der Urteile)'] },
    { title:'Ett namn', when:'2020–2025', date:'Stockholm, juni 2020 och december 2025',
      hook:'34 år efter skotten kallar åklagaren till presskonferens.',
      recap:['Christer Pettersson döms för mordet 1989 men frikänns samma år av hovrätten. Mördaren är fortfarande okänd.',
        'Christer Pettersson wird 1989 verurteilt, aber im selben Jahr vom Berufungsgericht freigesprochen. Der Mörder ist weiter unbekannt.'],
      body:`Åren går, och utredningen växer. Till slut är den troligen den största mordutredningen i världen. Christer Pettersson dör 2004 utan att ha blivit dömd. Över hundra personer erkänner mordet, men ingen av dem är mördaren.

Den 10 juni 2020, 34 år efter skotten, kallar chefsåklagare Krister Petersson till presskonferens. Hela Sverige följer den. Petersson pekar ut en man som kallas Skandiamannen, Stig Engström. Han arbetade på försäkringsbolaget Skandia, vars kontor låg vid Sveavägen, och han var på platsen den kvällen. Själv sa han att han var ett vittne som försökte hjälpa. Enligt åklagaren går det inte att komma runt honom som misstänkt. Men Engström dog år 2000 och kan inte åtalas. Därför läggs utredningen ner.

Många är inte övertygade. Det finns inga direkta bevis, inget vapen och inget erkännande.

Den 18 december 2025 kommer ett nytt besked. Överåklagare Lennart Guné har granskat beslutet. Utredningen ska inte öppnas igen, säger han, men det var fel att peka ut Engström. Bevisningen räcker inte.

Nästan fyrtio år efter natten på Sveavägen finns det alltså inget svar. Vem sköt Olof Palme? Frågan lever kvar.`,
      q:[['Warum wurde die Ermittlung nach der Benennung Engströms eingestellt?', ['Ein Toter kann nicht angeklagt werden', 'Engström hatte die Tat vor Gericht gestanden', 'Die Tatwaffe wurde bei ihm gefunden'], 'Men Engström dog år 2000 och kan inte åtalas.', 'Varför läggs utredningen ner när Engström pekas ut?', ['Den som är död kan inte åtalas', 'Engström har erkänt mordet', 'Mordvapnet har hittats hos honom']],
         ['Was folgt aus den über hundert Geständnissen?', ['Ein Geständnis allein beweist nichts', 'Der Täter war unerkannt darunter', 'Die Polizei prüfte nie alle'], 'Över hundra personer erkänner mordet, men ingen av dem är mördaren.', 'Vad visar de över hundra erkännandena?', ['Ett erkännande bevisar ingenting i sig', 'Mördaren fanns bland dem', 'Polisen hann aldrig kontrollera alla']],
         ['Was beanstandete Guné 2025?', ['Engström hätte nicht benannt werden dürfen', 'Die Ermittlung hätte weiter offen bleiben müssen', 'Pettersson sei am Ende doch der Täter gewesen'], 'Utredningen ska inte öppnas igen, säger han, men det var fel att peka ut Engström.', 'Vad kritiserar Guné 2025?', ['Att Engström pekades ut', 'Att utredningen lades ner', 'Att Pettersson aldrig dömdes']]],
      keep:[['Många är inte övertygade.', 'Viele sind nicht überzeugt.'], ['Frågan lever kvar.', 'Die Frage bleibt.']],
      src:['Polisen, „Palmeutredningen – polisens arbete“ (Beschlüsse vom 10. Juni 2020 und 18. Dezember 2025)', 'SVT, „Världens största mordutredning: beskedet om mordet på Olof Palme“ (2020)'] }
  ] },
// Paket 3 (24.101.0): finnische Kriegskinder, „Briefe und Dokumente“. Familien und Briefe erfunden; Zahlen, Wege und Daten geprüft
// am 28.11.2026 an den Quellen je Teil.
{ id:'tvamammor', title:'Två mammor', topic:'Geschichte', level:'B1', form:'briefe',
  teaser:'En flicka från Helsingfors, två mammor och ett krig emellan.',
  intro:['Under andra världskriget skickas ungefär 70 000 barn från Finland till Sverige för att komma bort från kriget. En av dem är Aino, sex år, som får två mammor: en i Helsingfors och en i Dalarna.',
    'Im Zweiten Weltkrieg werden rund 70 000 Kinder aus Finnland nach Schweden geschickt, weg vom Krieg. Eines davon ist Aino, sechs Jahre alt, die zwei Mütter bekommt: eine in Helsinki und eine in Dalarna.'],
  real:'Die Familien sind erfunden. Belegt sind die Geschichte der rund 70 000 Kriegskinder, ihre Wege und die Daten des Krieges.',
  cast:[['Aili Virtanen', 'erfunden: Mutter in Helsinki, spricht nur Finnisch', 1], ['Aino', 'erfunden: ihre Tochter, sechs Jahre alt', 1],
    ['fröken Holm', 'erfunden: Nachbarin, Finnlandschwedin, schreibt und liest die Briefe für Aili', 1], ['Veikko', 'erfunden: Ainos Vater, an der Front', 1],
    ['Greta Lindqvist', 'erfunden: Pflegemutter auf einem Hof bei Mora', 2], ['Erik', 'erfunden: ihr Mann', 2], ['Nils', 'erfunden: ihr Sohn', 3]],
  words:[['krig', 1], ['front', 1], ['gräns', 1], ['lapp', 1], ['glömma', 1], ['karantän', 2], ['förstå', 2], ['saknad', 3], ['bomb', 3], ['vapenstillestånd', 4], ['adoptera', 4], ['hemma', 5]],
  parts:[
    { title:'Kära okända familj', when:'sep 1942', date:'Helsingfors, 14 september 1942',
      body:`Kära okända familj i Sverige!

Jag vet inte vem ni är, men i morgon reser min dotter Aino till er. Min granne, fröken Holm, skriver det här brevet åt mig på svenska. Själv kan jag bara finska.

Aino är sex år. Hon har ljust hår och är rädd för hundar, men hon älskar katter och sjunger hela dagarna. Hon kan inte ett enda ord svenska.

Varför skickar jag bort henne? Det är krig igen. Hennes pappa Veikko har varit vid fronten sedan förra sommaren, och vi har nästan ingen mat. Många mammor här gör samma sak. Vi tror att barnen får det bättre hos er.

Tåget går norrut till Torneå. Där går barnen över gränsen till Haparanda, och svenska lottor tar emot dem. Det sägs att resan över havet är farlig på grund av minorna. Alla barn får en lapp om halsen med namn och nummer, så att ingen kommer bort.

I kväll har jag packat hennes lilla väska: två klänningar, ett par strumpor och en docka. Jag har också lagt ner ett fotografi av oss tre.

Var snälla mot henne. Hon gråter ofta på kvällen, men en sång brukar hjälpa. Och skriv till mig, jag ber er. Låt henne inte glömma oss.

Många hälsningar från Aili Virtanen.`,
      q:[['Warum schickt Aili ihre Tochter fort?', ['Es herrscht Krieg, und es gibt kaum zu essen', 'Der Vater verlangt es in einem Brief von der Front', 'Die Schulen in Helsinki sind geschlossen'], 'Hennes pappa Veikko har varit vid fronten sedan förra sommaren, och vi har nästan ingen mat.', 'Varför skickar Aili bort sin dotter?', ['Det är krig och nästan ingen mat', 'Pappan vill det i ett brev från fronten', 'Skolorna i Helsingfors är stängda']],
         ['Warum fahren die Kinder wohl mit dem Zug über Torneå?', ['Die Fahrt übers Meer gilt wegen Minen als gefährlich', 'Schweden nimmt nur dort Kinder aus Finnland auf', 'Die Schiffe werden für Soldaten gebraucht'], 'Det sägs att resan över havet är farlig på grund av minorna.', 'Varför åker barnen troligen tåg via Torneå?', ['Resan över havet är farlig på grund av minor', 'Sverige tar bara emot finska barn där', 'Båtarna behövs till soldaterna vid fronten']],
         ['Worum bittet Aili am Ende vor allem?', ['Dass Aino ihre Familie nicht vergisst', 'Dass Aino schnell Schwedisch lernt', 'Dass man Aino von Hunden fernhält'], 'Låt henne inte glömma oss.', 'Vad ber Aili framför allt om i slutet?', ['Att Aino inte ska glömma dem', 'Att Aino snabbt ska lära sig svenska', 'Att Aino ska slippa träffa hundar']]],
      keep:[['Hon kan inte ett enda ord svenska.', 'Sie kann kein einziges Wort Schwedisch.'], ['Låt henne inte glömma oss.', 'Lasst sie uns nicht vergessen.']],
      src:['Riksarkivet, „Finska krigsbarn“ (rund 70 000 Kinder, Wege per Schiff, Flugzeug und Bahn über Haparanda)', 'Norwegian SciTech News, „Norway’s history has forgotten the 80 000 Finnish war children“ (Namensschilder um den Hals, Bahn über Haparanda)', 'Yle, „Om de stumma krigsbarnen“ (Bahn über Torneå wegen der Minen auf See)', 'Arvidsjaur kommun, „Krigsbarn från Finland“ (Lottor holen 1942 Kinder in Haparanda ab)'] },
    { title:'Ett svar från Dalarna', when:'okt 1942', date:'Mora, 10 oktober 1942',
      hook:'Ett brev kommer tillbaka från Sverige.',
      recap:['September 1942: Aili Virtanen i Helsingfors skickar sin dotter Aino, sex år, med tåg till Sverige. Hon ber den okända familjen att skriva och att inte låta Aino glömma dem.',
        'September 1942: Aili Virtanen in Helsinki schickt ihre sechsjährige Tochter Aino mit dem Zug nach Schweden. Sie bittet die unbekannte Familie, zu schreiben und Aino ihre Familie nicht vergessen zu lassen.'],
      body:`Kära fru Virtanen!

Nu är Aino hos oss, och hon mår bra. Jag heter Greta Lindqvist, och min man Erik och jag har en gård utanför Mora i Dalarna. Vi har två söner, Nils och Olle.

Resan var lång. Efter några dagar i karantän fick Aino åka tåg söderut, och Erik hämtade henne på stationen. Hon hade lappen om halsen och sin lilla väska i handen. Hon sa inte ett ord på hela vägen hem.

De första dagarna åt hon nästan ingenting. På kvällen grät hon och ropade ”äiti”. Vi förstod inte vad hon sa, men vi förstod ändå. Då sjöng jag för henne, fast jag inte kan några finska sånger.

Nu går det bättre. Vi pratar med händerna, och hon har redan lärt sig några ord: mjölk, katt och god natt. Vår katt Missan sover i hennes säng varje natt. Hundar har vi inga, så det behöver ni inte oroa er för.

Fotografiet står på bordet bredvid hennes säng. Varje kväll pekar hon på er och säger era namn.

Jag lovar att vi tar hand om henne som om hon vore vår egen. Fröken Holm får gärna läsa det här brevet för er. Skriv snart, så läser jag era ord för Aino.

Hälsningar från Greta Lindqvist.`,
      q:[['Wie verstand Greta das Mädchen, ohne Finnisch zu können?', ['Ainos Weinen sagte genug', 'Ein Nachbar übersetzte für sie', 'Aino konnte schon ein paar Wörter Schwedisch'], 'Vi förstod inte vad hon sa, men vi förstod ändå.', 'Hur förstod Greta flickan utan att kunna finska?', ['Gråten sa tillräckligt', 'En granne översatte för dem', 'Aino kunde redan några svenska ord']],
         ['Was geschah, bevor Aino nach Mora kam?', ['Sie war einige Tage in Quarantäne', 'Sie wohnte bei den Lottas in Haparanda', 'Sie fuhr mit dem Schiff nach Stockholm'], 'Efter några dagar i karantän fick Aino åka tåg söderut', 'Vad hände innan Aino kom till Mora?', ['Hon var några dagar i karantän', 'Hon bodde hos lottorna i Haparanda', 'Hon åkte båt till Stockholm']],
         ['Wie geht Greta mit Ailis Sorgen aus dem ersten Brief um?', ['Sie geht auf jede einzelne ein', 'Sie hält sie für übertrieben', 'Sie schreibt nur über das Essen'], 'Hundar har vi inga, så det behöver ni inte oroa er för.', 'Hur svarar Greta på Ailis oro från det första brevet?', ['Hon svarar på varje sak', 'Hon tycker att den är överdriven', 'Hon skriver bara om maten']]],
      keep:[['Vi förstod inte vad hon sa, men vi förstod ändå.', 'Wir verstanden nicht, was sie sagte, aber wir verstanden trotzdem.'], ['Nu går det bättre.', 'Jetzt geht es besser.']],
      src:['Norwegian SciTech News (Namensschilder, Ankunft über Haparanda)', 'Malin Ekebom, „Bästa föreståndarinna!“, Helsingfors universitet (Quarantäne nach der Ankunft)', 'Johanna Sköld und Ingrid Söderlind, „Finska barn i svenska hem“, Scandia (Pflegefamilien in ganz Schweden)', 'Siirtolaisuus-Migration, Erinnerungen eines Kriegskindes (keine gemeinsame Sprache, Gesten)'] },
    { title:'Kära mamma', when:'mars 1944', date:'Mora, 12 mars 1944',
      hook:'Aino skriver ett brev, alldeles själv.',
      recap:['Aino har kommit till familjen Lindqvist i Dalarna. I början förstår de inte varandra, men hon lär sig snabbt de första svenska orden.',
        'Aino ist bei Familie Lindqvist in Dalarna angekommen. Anfangs verstehen sie sich nicht, aber sie lernt schnell die ersten schwedischen Wörter.'],
      body:`Kära mamma!

Nu kan jag skriva själv. Jag går i skolan, och fröken säger att jag läser bäst i klassen. Vi har så mycket snö att den går upp till fönstret. Nils har lärt mig åka skidor, och jag ramlar nästan aldrig.

Missan har fått fyra ungar. En är grå, och den får jag ha. Jag har kallat den Veikko, som pappa.

Erik har läst i tidningen att det har fallit bomber på Helsingfors. Har det fallit bomber på vårt hus? Är du rädd? Du kan komma hit, det finns plats. Greta säger att du kan sova i mitt rum.

Kram från din Aino!

PS. Kära fru Virtanen, Aino ville skriva alldeles själv, så jag har inte ändrat något. Hon pratar nästan bara svenska nu. I går frågade hon mig hur man säger god natt på finska. Hon hade glömt det, och hon blev så ledsen att hon grät länge. Jag vet inte vad jag ska göra. Kan ni skriva ner några finska ord åt henne?

Vi läste om de tre stora bombnätterna i februari, och vi har tänkt på er varje dag. Saknaden efter er finns här också, även om Aino inte alltid kan säga det.

Hälsningar från Greta.`,
      q:[['Was ist die Kehrseite von Ainos Erfolg in der Schule?', ['Ihr Finnisch geht nach und nach verloren', 'Sie hat kaum noch Zeit zum Spielen', 'Die anderen Kinder sind neidisch auf sie'], 'Hon pratar nästan bara svenska nu.', 'Vad är baksidan av att det går så bra för Aino i skolan?', ['Hon tappar sin finska mer och mer', 'Hon har nästan ingen tid att leka', 'De andra barnen är avundsjuka på henne']],
         ['Worum bittet Greta im Nachsatz?', ['Um finnische Wörter für Aino', 'Um Erlaubnis, Aino zu adoptieren', 'Um Nachricht, ob das Haus noch steht'], 'Kan ni skriva ner några finska ord åt henne?', 'Vad ber Greta om i efterskriften?', ['Några finska ord till Aino', 'Lov att adoptera Aino', 'Besked om huset står kvar']],
         ['Was meint Greta mit dem letzten Absatz?', ['Aino vermisst ihre Familie, auch wenn sie es nicht sagt', 'Aino hat ihre Familie fast schon ganz vergessen', 'Greta wird Aino sehr vermissen, wenn sie geht'], 'Saknaden efter er finns här också, även om Aino inte alltid kan säga det.', 'Vad menar Greta med det sista stycket?', ['Aino saknar dem, fast hon inte säger det', 'Aino har nästan glömt bort hela sin familj', 'Greta kommer att sakna Aino när hon reser']]],
      keep:[['Nu kan jag skriva själv.', 'Jetzt kann ich selbst schreiben.'], ['Hon pratar nästan bara svenska nu.', 'Sie spricht jetzt fast nur noch Schwedisch.']],
      src:['Stadt Helsinki, „The great raids against Helsinki 1944“ (die Nächte 6./7., 16./17. und 26./27. Februar)', 'Yle, „Om de stumma krigsbarnen“ (die Kinder vergessen ihr Finnisch)', 'Jyväskylä universitet, Urpelainen, „Språklig och nationell identitet: Finska krigsbarn i Sverige“'] },
    { title:'Veikko lever', when:'okt 1944', date:'Helsingfors, 2 oktober 1944, och Mora, 20 oktober 1944',
      hook:'Vapnen tystnar, och någon måste bestämma var Aino hör hemma.',
      recap:['Aino går i skolan i Dalarna och pratar nästan bara svenska. När hon glömmer hur man säger god natt på finska, ber Greta mamman om hjälp.',
        'Aino geht in Dalarna zur Schule und spricht fast nur noch Schwedisch. Als sie vergisst, wie man auf Finnisch „gute Nacht“ sagt, bittet Greta die Mutter um Hilfe.'],
      body:`Kära fru Lindqvist!

Kriget mot Sovjetunionen är slut. I början av september tystnade vapnen vid fronten, och den 19 september skrev Finland under vapenstilleståndet i Moskva. Veikko lever. Han kom hem i förra veckan, mager och tyst, men han lever.

Nu vill vi ha hem vår dotter. Jag vet att det inte går i morgon, men så snart det går. Jag har skrivit ner tjugo finska ord åt henne. Läs dem för henne, är ni snäll.

Tack för allt ni har gjort.

Många hälsningar från Aili Virtanen.

Kära fru Virtanen!

Vilken glädje att er man har kommit hem! Vi har gråtit av lycka här i köket.

Men jag måste vara ärlig mot er. När jag berättade för Aino att hon skulle åka hem, sprang hon ut och gömde sig i ladan. Hon säger att hon vill stanna. Hon minns er, men hon minns inte Finland.

Erik och jag har pratat länge. Vi skulle gärna adoptera henne, om ni gick med på det. Men hon är er dotter, inte vår. Om ni vill ha hem henne, så ska hon komma hem. Det lovar jag.

Era tjugo ord sitter på väggen i hennes rum. Hon kan redan fem.

Hälsningar från Greta Lindqvist.`,
      q:[['Was zeigt Ainos Flucht in die Scheune?', ['Schweden ist für sie inzwischen das Zuhause', 'Sie fürchtet ihren fremden Vater', 'Sie will die Katze nicht zurücklassen'], 'Hon minns er, men hon minns inte Finland.', 'Vad visar det att Aino gömmer sig i ladan?', ['Sverige har blivit hennes hem', 'Hon är rädd för sin pappa', 'Hon vill inte lämna katten']],
         ['In welchem Zwiespalt steckt Greta?', ['Sie würde Aino gern behalten, aber sie gehört den Eltern', 'Sie will Aino behalten, egal was die Eltern sagen', 'Sie will Aino nicht mehr, weil der Krieg vorbei ist'], 'Men hon är er dotter, inte vår.', 'Vilket dilemma har Greta?', ['Hon vill behålla Aino, men Aino är deras dotter', 'Hon vill behålla Aino vad föräldrarna än säger', 'Hon vill inte ha kvar Aino när kriget är slut']],
         ['Wie kam der Vater aus dem Krieg zurück?', ['Abgemagert und schweigsam', 'Verwundet, aber fröhlich', 'Gar nicht, er gilt als vermisst'], 'Han kom hem i förra veckan, mager och tyst, men han lever.', 'Hur kom pappan hem från kriget?', ['Mager och tyst', 'Skadad men glad', 'Inte alls, han är försvunnen']]],
      keep:[['Veikko lever.', 'Veikko lebt.'], ['Hon minns er, men hon minns inte Finland.', 'Sie erinnert sich an Sie, aber nicht an Finnland.']],
      src:['finland100.fi, „Important dates 1944“ (Waffenruhe am 4.9.1944 um 7 Uhr)', 'Wikipedia (englisch), „Continuation War“ (Waffenstillstand von Moskau am 19.9.1944)', 'Doria, „Att få ett gott hem…“: finska krigsbarnsadoptioner i Stockholm 1946–1947 (Pflegeeltern adoptieren)', 'Yle, „Om de stumma krigsbarnen“ (Adoptionen durch die schwedischen Familien)'] },
    { title:'Hemma', when:'juni 1946', date:'Helsingfors, 8 juni 1946',
      hook:'Aino kommer hem till en mamma som hon inte kan prata med.',
      recap:['Kriget mot Sovjetunionen är slut, och Aili vill ha hem sin dotter. Aino vill stanna i Sverige, men Greta lovar att hon ska komma hem om föräldrarna vill det.',
        'Der Krieg gegen die Sowjetunion ist aus, und Aili will ihre Tochter zurück. Aino will in Schweden bleiben, aber Greta verspricht, dass sie heimkommt, wenn die Eltern es wollen.'],
      body:`Kära Greta!

Får jag kalla dig Greta nu? Jag tycker att vi är släkt på något sätt.

Aino kom hem i maj. Jag stod på kajen när båten från Stockholm kom in, och jag kände igen henne direkt. Hon var lång nu, och hon hade en lapp om halsen igen. Men hon kände inte igen mig. Hon tog min hand som man tar en främlings hand.

Nu är hon hemma, men hemma betyder inte samma sak för henne som för mig. De första veckorna var svåra. Hon pratade svenska, och jag pratade finska. Fröken Holm fick komma över varje kväll och översätta mellan mor och dotter. Tänk dig det. På natten pratar Aino svenska i sömnen, och ibland ropar hon på dig.

Men nu händer något. I går sa hon ”hyvää yötä” till mig, god natt, utan att jag bad om det. Jag var tvungen att gå ut i köket så att hon inte skulle se mig gråta.

Fröken Holm säger att ungefär 70 000 finska barn har varit i Sverige. Några tusen av dem kommer aldrig tillbaka. Jag förstår deras svenska föräldrar bättre nu.

Tack för att du gav henne ett hem när vi inte kunde. Du är också hennes mamma. Skriv till henne. Dina brev kan hon läsa själv. Mina kan hon inte läsa än.

Hälsningar från Aili.`,
      q:[['Warum nahm Aino die Hand ihrer Mutter wie die einer Fremden?', ['Sie erkannte ihre Mutter nicht', 'Sie war wütend, weil sie fortmusste', 'Sie war von der Überfahrt seekrank'], 'Men hon kände inte igen mig.', 'Varför tog Aino sin mammas hand som en främlings?', ['Hon kände inte igen sin mamma', 'Hon var arg för att hon måste resa', 'Hon var sjösjuk efter resan']],
         ['Was meint Aili mit „hemma betyder inte samma sak“?', ['Für Aino ist Finnland noch kein Zuhause', 'Die Wohnung in Helsinki ist zerstört', 'Aino wohnt jetzt bei der Großmutter'], 'Nu är hon hemma, men hemma betyder inte samma sak för henne som för mig.', 'Vad menar Aili med att ”hemma betyder inte samma sak”?', ['För Aino är Finland inte hemma än', 'Lägenheten i Helsingfors är förstörd', 'Aino bor nu hos sin mormor']],
         ['Welche schwedischen Eltern versteht Aili jetzt besser?', ['Die, deren Pflegekind nie zurückkam', 'Die, die nie ein Kind aufnehmen wollten', 'Die, die ihr Pflegekind gleich zurückgaben'], 'Några tusen av dem kommer aldrig tillbaka.', 'Vilka svenska föräldrar förstår Aili bättre nu?', ['De vars fosterbarn aldrig kom tillbaka', 'De som aldrig ville ta emot ett barn', 'De som genast lämnade tillbaka sitt fosterbarn']]],
      keep:[['De första veckorna var svåra.', 'Die ersten Wochen waren schwer.'], ['Du är också hennes mamma.', 'Du bist auch ihre Mutter.']],
      src:['Riksarkivet, „Finska krigsbarn“ (rund 70 000 Kinder, etwa 7 000 blieben in Schweden)', 'Doria, „Att få ett gott hem…“ (Transporte bis 1. Oktober 1948, 1949 noch über 15 000 Kinder in Schweden)', 'Yle, „Om de stumma krigsbarnen“ (Mutter und Kind ohne gemeinsame Sprache)'] }
  ] },
// Paket 4 (24.102.0): Schweden im Zweiten Weltkrieg, „Viele Stimmen“. Erzählende erfunden; Ereignisse, Daten und reale Personen
// geprüft am 28.11.2026 an den Quellen je Teil.
{ id:'beredskap', title:'Beredskap', topic:'Geschichte', level:'B2', form:'stimmen',
  teaser:'Sverige under andra världskriget: neutralt, men inte oberört.',
  intro:['Sverige håller sig utanför andra världskriget, men kriget kommer ändå nära: vid gränsen, på järnvägen, i tidningarna och på stränderna i Skåne. Människor i olika delar av landet berättar om åren 1940 till 1945.',
    'Schweden hält sich aus dem Zweiten Weltkrieg heraus, aber der Krieg kommt trotzdem nahe: an der Grenze, auf der Eisenbahn, in den Zeitungen und an den Stränden von Schonen. Menschen in verschiedenen Teilen des Landes erzählen von den Jahren 1940 bis 1945.'],
  real:'Wer erzählt, ist erfunden. Ereignisse, Daten, Zahlen und alle realen Personen sind belegt.',
  cast:[['Sven', 'erfunden: Wehrpflichtiger an der norwegischen Grenze', 1], ['Karin', 'erfunden: arbeitet am Bahnhof an der Strecke nach Norwegen', 2],
    ['Elsa', 'erfunden: junge Journalistin in Göteborg', 3], ['Torgny Segerstedt', 'Chefredakteur der Göteborgs Handels- och Sjöfartstidning', 3],
    ['Anna', 'erfunden: Fischersfrau am Öresund', 4], ['Gunnar', 'erfunden: Busfahrer des Schwedischen Roten Kreuzes', 5], ['Folke Bernadotte', 'Vizepräsident des Schwedischen Roten Kreuzes', 5]],
  words:[['beredskap', 1], ['gräns', 1], ['flykting', 1], ['neutral', 1], ['permission', 2], ['regering', 2], ['censur', 3], ['tidning', 3], ['ockuperad', 4], ['fånge', 5], ['kapitulera', 6], ['järnmalm', 6]],
  parts:[
    { title:'Gränsen', when:'april 1940', date:'Värmland, april 1940',
      body:`Jag heter Sven, jag är tjugoett år och jag fryser. I några dagar har mitt kompani legat i ett läger i skogen, några kilometer från norska gränsen. Det ligger fortfarande snö mellan granarna.

Det började på tisdagsmorgonen, den 9 april. Mamma väckte mig och sa att radion hade något viktigt. Tyskland hade gått in i Danmark och Norge, samma natt, på en gång. Danmark gav upp nästan direkt. I Norge strider de fortfarande.

Sverige är neutralt, men regeringen har höjt beredskapen. Två dagar senare fick jag min inkallelseorder. Nu sitter vi här och väntar. Vi har kalla tält och ingen aning om vad som händer. Ibland hör vi flygplan över skogen, men vi vet inte vems de är.

På andra sidan gränsen är det krig. Nästan varje dag kommer det flyktingar över till oss, ofta på skidor: unga män, familjer, en gång bara ett barn med en ryggsäck. Vi ger dem kaffe och skickar dem vidare.

Radion säger att Norges kung inte fick komma in i Sverige. Sverige vill inte dras in i kriget. Det förstår jag. Men när jag ser norrmännen komma ut ur skogen, frusna och trötta, känns det ändå konstigt. Vi är ju grannar.

Löjtnanten säger att vi ska vara beredda. På vad, frågar ingen. Alla tänker samma sak. Kommer tyskarna hit också?`,
      q:[['Warum durfte Norwegens König nicht nach Schweden?', ['Schweden wollte nicht in den Krieg hineingezogen werden', 'Er wollte selbst lieber in Norwegen bei seinem Volk bleiben', 'Die Grenze war wegen des Schnees gesperrt'], 'Sverige vill inte dras in i kriget.', 'Varför fick Norges kung inte komma in i Sverige?', ['Sverige ville inte dras in i kriget', 'Han ville själv stanna i Norge', 'Gränsen var stängd för snön']],
         ['Wie erlebt Sven die Neutralität an der Grenze?', ['Er versteht sie, aber sie fühlt sich falsch an', 'Er hält sie für feige und will in Norwegen kämpfen', 'Er findet sie selbstverständlich'], 'känns det ändå konstigt', 'Hur upplever Sven neutraliteten vid gränsen?', ['Han förstår den, men den känns fel', 'Han tycker att den är feg och vill strida i Norge', 'Han tycker att den är självklar']],
         ['Was verrät das Lager über die schwedische Bereitschaft?', ['Die Soldaten wissen kaum, was vor sich geht', 'Die Armee ist auf einen Angriff vorbereitet', 'Die Soldaten schicken Flüchtlinge zurück'], 'Vi har kalla tält och ingen aning om vad som händer.', 'Vad säger lägret om den svenska beredskapen?', ['Soldaterna vet knappt vad som händer', 'Armén är redo för ett anfall', 'De skickar flyktingarna tillbaka']]],
      keep:[['Vi är ju grannar.', 'Wir sind doch Nachbarn.'], ['Kommer tyskarna hit också?', 'Kommen die Deutschen auch hierher?']],
      src:['Wikipedia (englisch), „Timeline of Sweden during World War II“ (9.4.1940)', 'Wikipedia (englisch), „Operation Weserübung’s effects on Sweden“ (Dänemark und Norwegen, 62 Tage Kampf in Norwegen, König Haakon am 12.4. abgewiesen)'] },
    { title:'Tågen', when:'juni 1941', date:'En station vid linjen mot Norge, midsommar 1941',
      hook:'På järnvägen rullar tåg som ingen vill prata om.',
      recap:['April 1940: Tyskland går in i Danmark och Norge. Sven ligger med sitt kompani vid norska gränsen och ser flyktingar komma över.',
        'April 1940: Deutschland marschiert in Dänemark und Norwegen ein. Sven liegt mit seiner Kompanie an der norwegischen Grenze und sieht Flüchtlinge herüberkommen.'],
      body:`Jag heter Karin och jag har arbetat på stationen i tolv år. Jag säljer biljetter, skriver fraktsedlar och vet när varje tåg ska komma. Men sedan förra sommaren går det tåg här som inte står i någon tidtabell för vanligt folk.

Det är tyska soldater. I juli förra året gick regeringen med på att tyska soldater med permission får resa genom Sverige, mellan Norge och Tyskland. Vi kallar dem permittenter. Tågen går nästan varje dag. Soldaterna sitter i våra vagnar och tittar ut på våra skogar.

Vi pratar inte om det. Inte på stationen, inte i affären. Man vet aldrig vem som lyssnar.

Vid midsommar händer något nytt. Det är inte längre soldater på väg hem till sina familjer. Det är en hel tysk division, med vapen och utrustning, som ska genom Sverige från Norge till Finland. Regeringen har sagt ja efter långa och hårda diskussioner.

Några av mina grannar står vid spåret och vinkar. Soldaterna vinkar tillbaka. Andra står tysta med armarna i kors. Själv står jag i biljettluckan och räknar vagnar. Jag räknar för att slippa tänka.

Min bror säger att vi köper oss fria från kriget, tåg för tåg. Jag vet inte om han har rätt. Men jag vet att varje tåg som rullar förbi här tar kriget lite närmare.`,
      q:[['Was änderte sich zu Mittsommer 1941 grundlegend?', ['Statt Urlaubern fuhr eine bewaffnete Division', 'Die Züge fuhren nun auch nach Dänemark', 'Die Soldaten durften jetzt in Schweden aussteigen'], 'Det är en hel tysk division, med vapen och utrustning, som ska genom Sverige från Norge till Finland.', 'Vad är nytt vid midsommar 1941?', ['En hel division med vapen', 'Tågen går nu också till Danmark', 'Soldaterna får nu kliva av i Sverige']],
         ['Was meint Karins Bruder mit „wir kaufen uns frei“?', ['Schweden hält sich mit Zugeständnissen aus dem Krieg', 'Schweden verdient gut an den Fahrkarten', 'Schweden zahlt Deutschland Geld für den Frieden'], 'Min bror säger att vi köper oss fria från kriget, tåg för tåg.', 'Vad menar Karins bror med att ”vi köper oss fria”?', ['Sverige slipper kriget genom eftergifter', 'Sverige tjänar mycket pengar på biljetterna', 'Sverige betalar Tyskland för freden']],
         ['Wie ist die Stimmung im Ort?', ['Geteilt; offen redet kaum jemand', 'Alle winken den Soldaten freundlich zu', 'Viele protestieren laut am Bahnsteig'], 'Vi pratar inte om det.', 'Hur är stämningen på orten?', ['Delad, och få pratar öppet', 'Alla vinkar vänligt till soldaterna', 'Många protesterar högt vid spåret']]],
      keep:[['Vi pratar inte om det.', 'Wir reden nicht darüber.'], ['Man vet aldrig vem som lyssnar.', 'Man weiß nie, wer zuhört.']],
      src:['Wikipedia (englisch), „Timeline of Sweden during World War II“ (Abkommen vom 8.7.1940 über die Urlaubertransporte)', 'SVT, „70 år sedan tysktågen rullade genom Sverige“ (Engelbrecht-Division zu Mittsommer 1941, Menschen winken)'] },
    { title:'Tidningen', when:'hösten 1942', date:'Göteborg, hösten 1942',
      hook:'I Göteborg skriver en tidning det som andra inte vågar.',
      recap:['Sedan 1940 får tyska soldater på permission resa genom Sverige. Vid midsommar 1941 rullar en hel tysk division med vapen genom landet.',
        'Seit 1940 dürfen deutsche Soldaten auf Urlaub durch Schweden reisen. Zu Mittsommer 1941 rollt eine ganze deutsche Division mit Waffen durch das Land.'],
      body:`Jag heter Elsa, jag är tjugofem år och jag arbetar på Göteborgs Handels- och Sjöfartstidning. Vår chefredaktör heter Torgny Segerstedt. Han är över sextio, ofta trött och alltid arg på Hitler.

Redan 1933, när Hitler just hade kommit till makten, skrev han i tidningen: ”Herr Hitler är en förolämpning.” Hermann Göring blev rasande. Sedan dess har Segerstedt skrivit mot nazismen nästan varje dag.

Det är inte populärt i Stockholm. Regeringen vill inte reta Tyskland. Kungen har till och med kallat Segerstedt till slottet för att varna honom. Det hjälpte inte.

Det finns censur nu, fast ingen vill använda det ordet. Tidningar som skriver för hårt om Tyskland kan beslagtas, och vissa har fått transportförbud. Ibland står vi på redaktionen och diskuterar ett enda ord i en rubrik i en timme.

På spårvagnen hem ser jag affischen med den blågula tigern. ”En svensk tiger”, står det. Det betyder två saker: en svensk tiger, och en svensk som tiger, alltså håller tyst. Det är meningen att vi ska tänka på spioner. Jag tänker på något annat.

Till redaktionen kommer brev från Norge och Danmark, och ibland rykten om vad som händer med judarna i öst. Vi vet inte vad som är sant, och det som kanske är sant är för hemskt för att tro på.

I kväll ligger en artikel på mitt skrivbord. Jag tror att den är sann, men den är farlig. Ska vi trycka den?`,
      q:[['Warum war Segerstedt in Stockholm unbeliebt?', ['Die Regierung wollte Deutschland nicht reizen', 'Er griff den König immer wieder in der Zeitung an', 'Er verriet militärische Geheimnisse'], 'Regeringen vill inte reta Tyskland.', 'Varför är Segerstedt impopulär i Stockholm?', ['Regeringen vill inte reta Tyskland', 'Han angriper kungen i tidningen', 'Han avslöjar militära hemligheter']],
         ['Wie wirkte die Zensur, die keiner so nennen wollte?', ['Durch Beschlagnahme und Transportverbote', 'Ein Zensor las jede Ausgabe vor dem Druck', 'Zeitungen durften Deutschland gar nicht erwähnen'], 'Tidningar som skriver för hårt om Tyskland kan beslagtas, och vissa har fått transportförbud.', 'Hur fungerar censuren som ingen vill kalla så?', ['Genom beslag och transportförbud', 'En censor läser varje nummer före tryckning', 'Tidningar får inte nämna Tyskland alls']],
         ['Woran denkt Elsa bei „En svensk tiger“, wenn nicht an Spione?', ['An das Schweigen über das, was Deutschland tut', 'An die Gefahr durch deutsche Spione', 'An den Mut der Soldaten an der Grenze'], 'Jag tänker på något annat.', 'Vad tänker Elsa på vid ”En svensk tiger”, om inte på spioner?', ['På tystnaden om vad Tyskland gör', 'På faran med tyska spioner', 'På soldaternas mod vid gränsen']]],
      keep:[['Det hjälpte inte.', 'Es half nichts.'], ['Ska vi trycka den?', 'Sollen wir ihn drucken?']],
      src:['torgnysegerstedt.se, „Who was Torgny Segerstedt?“ (Kolumne vom 3.2.1933, Görings Reaktion)', 'Dagbladet, „Uredd redaktør“ (der König bestellt Segerstedt ins Schloss)', 'Forum för levande historia, „In what ways was freedom of the press challenged“ (Beschlagnahmen, Transportverbote)', 'Wikipedia (englisch), „En svensk tiger“ (Plakat von Bertil Almqvist, 1941, Statens informationsstyrelse; Doppelbedeutung)'] },
    { title:'Över sundet', when:'okt 1943', date:'Ett fiskeläge vid Öresund, oktober 1943',
      hook:'En natt i oktober hörs motorer ute på sundet.',
      recap:['I Göteborg skriver Torgny Segerstedts tidning mot Hitler, trots varningar och censur. Överallt sitter affischer: ”En svensk tiger”.',
        'In Göteborg schreibt Torgny Segerstedts Zeitung gegen Hitler, trotz Warnungen und Zensur. Überall hängen Plakate: „En svensk tiger“.'],
      body:`Jag heter Anna. Min man är fiskare, och vi bor i ett litet fiskeläge vid Öresund. När det är klart väder ser vi Danmark på andra sidan. I tre och ett halvt år har landet varit ockuperat av tyskarna.

Natten till den 2 oktober började tyskarna leta efter de danska judarna. Men många hade blivit varnade och hunnit gömma sig. Samma dag sa svensk radio att Sverige är berett att ta emot alla danska judar. Jag satt vid radion med min man. Han sa ingenting, men han gick ner till hamnen och stannade där hela natten.

Sedan började båtarna komma. Nästan varje natt kommer de nu: små fiskebåtar från den danska sidan, fulla av människor. Barn som sover i sina mammors armar. Gamla som inte kan gå själva. En kvinna som bara har en väska och ett fotografi.

Vi tar emot dem vid stranden, ger dem filtar och varm soppa och följer dem till polisen. I skolan har man ställt fram sängar. Ingen frågar vem som ska betala.

Tidningarna skriver att det redan är flera tusen. De flesta har betalat danska fiskare för att komma över, och många har förlorat allt de ägde. Men de lever.

Min man säger att han inte gör något märkvärdigt. ”Det är ju bara över sundet”, säger han.

I natt hör jag motorer igen, långt ute på vattnet. Hur många kommer i natt?`,
      q:[['Warum konnten viele dänische Juden entkommen?', ['Sie waren gewarnt worden und hatten sich versteckt', 'Die Deutschen begannen ihre Suche erst Wochen später', 'Schweden schickte Kriegsschiffe hinüber'], 'Men många hade blivit varnade och hunnit gömma sig.', 'Varför kunde många danska judar komma undan?', ['De hade blivit varnade och hunnit gömma sig', 'Tyskarna började leta först flera veckor senare', 'Sverige skickade krigsfartyg dit']],
         ['Was erfährt man über die Überfahrt, das nicht nach Heldentum klingt?', ['Die meisten mussten dänische Fischer bezahlen', 'Die schwedische Polizei schickte viele zurück', 'Viele Boote wurden von Deutschen versenkt'], 'De flesta har betalat danska fiskare för att komma över', 'Vad får man veta om överfarten som inte låter hjältemodigt?', ['De flesta har betalat danska fiskare', 'Svensk polis skickar tillbaka många av dem', 'Många båtar sänks av tyskarna']],
         ['Was zeigt der Satz „Det är ju bara över sundet“ über Annas Mann?', ['Er hält seine Hilfe für selbstverständlich', 'Er findet die Fahrt harmlos', 'Er will für die Überfahrt kein Geld'], 'Min man säger att han inte gör något märkvärdigt.', 'Vad säger ”Det är ju bara över sundet” om Annas man?', ['Han tycker att hjälpen är självklar', 'Han tycker att resan är ofarlig och tråkig', 'Han vill inte ha betalt för resan']]],
      keep:[['Men de lever.', 'Aber sie leben.'], ['Ingen frågar vem som ska betala.', 'Niemand fragt, wer das bezahlen soll.']],
      src:['Wikipedia (englisch), „Rescue of the Danish Jews“ (Razzia in der Nacht zum 2.10.1943, Erklärung Schwedens am 2.10., Fahrt über den Öresund)', 'USHMM, „Danish Jews Escape“ (rund 7 200 Menschen von September bis Oktober 1943)', 'Humanity in Action (Bezahlung der Fischer, über 7 000 Menschen in wenigen Wochen)'] },
    { title:'De vita bussarna', when:'april 1945', date:'Norra Tyskland, april 1945',
      hook:'Vita bussar kör in i ett land som håller på att falla samman.',
      recap:['Hösten 1943 säger Sverige att landet tar emot de danska judarna. Natt efter natt kommer båtarna över Öresund, och flera tusen räddas.',
        'Im Herbst 1943 erklärt Schweden, es nehme die dänischen Juden auf. Nacht für Nacht kommen die Boote über den Öresund, und mehrere Tausend werden gerettet.'],
      body:`Jag heter Gunnar, och jag kör buss för Svenska Röda korset. Bussen är vitmålad, med den svenska flaggan på sidorna och röda kors på taket. Det är för att flygarna ska se vilka vi är.

Vi är i norra Tyskland, och landet faller sönder. Vägarna är fulla av flyktingar, trasiga bilar och soldater som går åt alla håll. Greve Folke Bernadotte från Röda korset har förhandlat med Heinrich Himmler, chefen för SS. Först gällde det bara fångar från Norge och Danmark. Nu får vi hämta fler.

I går körde vi till kvinnolägret Ravensbrück. Jag kan inte beskriva vad jag såg, och jag tänker inte försöka. Kvinnorna var så magra att vi kunde lyfta in dem i bussen som barn.

På vägen norrut blev en av kolonnerna beskjuten av allierade flygplan, trots de röda korsen. Flera kvinnor dog, efter allt de hade överlevt i lägret.

I morgon ska vi ta färjan från Köpenhamn till Malmö. Där väntar läkare och sjuksköterskor, varma bad och rena lakan.

En kvinna i min buss frågar hela tiden på tyska om det verkligen är Sverige vi åker till. Ja, säger jag, varje gång. Snart. Hon nickar och frågar igen en stund senare.

Jag är ingen hjälte. Jag kör bara bussen. Men jag kommer aldrig att glömma de här ansiktena.`,
      q:[['Wen durfte das Rote Kreuz zuerst holen?', ['Nur Häftlinge aus Norwegen und Dänemark', 'Nur die Frauen aus dem Lager Ravensbrück', 'Nur Gefangene mit einem schwedischen Pass'], 'Först gällde det bara fångar från Norge och Danmark.', 'Vilka fick Röda korset hämta först?', ['Bara fångar från Norge och Danmark', 'Bara kvinnorna i lägret Ravensbrück', 'Bara fångar som har ett svenskt pass']],
         ['Was zeigt der Angriff auf eine der Kolonnen?', ['Die roten Kreuze schützten nicht sicher', 'Die SS wollte die Rettung im letzten Moment verhindern', 'Die Busse fuhren ohne erkennbare Kennzeichen'], 'På vägen norrut blev en av kolonnerna beskjuten av allierade flygplan, trots de röda korsen.', 'Vad visar anfallet mot en av kolonnerna?', ['De röda korsen skyddade inte säkert', 'SS ville stoppa räddningen i sista stund', 'Bussarna körde helt utan några märken']],
         ['Warum fragt die Frau immer wieder, ob es nach Schweden geht?', ['Sie kann ihre Rettung noch nicht glauben', 'Sie versteht Gunnars Antwort nicht', 'Sie möchte eigentlich zurück nach Hause'], 'Hon nickar och frågar igen en stund senare.', 'Varför frågar kvinnan om och om igen om de åker till Sverige?', ['Hon kan inte tro att hon är räddad', 'Hon förstår inte Gunnars svar', 'Hon vill egentligen åka hem']]],
      keep:[['Jag är ingen hjälte.', 'Ich bin kein Held.'], ['Nu får vi hämta fler.', 'Jetzt dürfen wir mehr holen.']],
      src:['Malmö museer, „Vad är de Vita bussarna?“ (weiße Busse mit Flagge und roten Kreuzen, Verhandlungen Bernadottes mit Himmler)', 'The Local, „The Swedish expedition that rescued thousands…“ (ab 21. April alle Nationalitäten, Beschuss am 25. April, Ankunft in Malmö am 28. April)', 'Svenska Röda korset, Aufstellung der Geretteten (15 345 aus den Lagern)'] },
    { title:'Freden', when:'maj 1945', date:'Stockholm, 7 maj 1945',
      hook:'En dag i maj fylls gatorna med människor.',
      recap:['April 1945: Svenska Röda korsets vita bussar hämtar fångar ur de tyska lägren och kör dem till Sverige.',
        'April 1945: Die weißen Busse des Schwedischen Roten Kreuzes holen Häftlinge aus den deutschen Lagern und bringen sie nach Schweden.'],
      body:`Det är jag igen, Sven. Jag är tjugosex nu, och jag har inte frusit på länge. I dag är jag i Stockholm, och hela staden är ute på gatorna.

På morgonen kom nyheten: Tyskland har kapitulerat. Kriget i Europa är slut. På Kungsgatan regnar det konfetti från fönstren, och människor som aldrig har sett varandra förut kramas.

Jag tänker på allt som har hänt de här åren. Norrmännen som kom ut ur skogen 1940. Tågen med tyska soldater, som stoppades först i augusti 1943, efter mer än två miljoner resor. De danska judarna, över 7 000, som kom över sundet på en enda höst. De vita bussarna, som har räddat över 15 000 människor ur lägren.

Och Torgny Segerstedt, han i Göteborg som skrev mot Hitler i tolv år. Han dog den 31 mars. Han fick aldrig se den här dagen.

Sverige har klarat sig. Vi har inte haft krig på över hundra år, och vi slapp den här gången också. Men jag kan inte bara jubla. Vi sålde järnmalm till Tyskland, vi lät deras soldater åka på våra tåg, och vi tittade ofta bort. Till slut hjälpte vi också. Var det tillräckligt?

En flicka ger mig en liten flagga. Jag viftar med den, som alla andra. I dag får vi vara glada. I morgon får vi fundera.`,
      q:[['Wie viele Fahrten deutscher Soldaten gab es bis August 1943?', ['Über zwei Millionen', 'Etwas mehr als 7 000 Fahrten', 'Ungefähr 15 000 Fahrten'], 'Tågen med tyska soldater, som stoppades först i augusti 1943, efter mer än två miljoner resor.', 'Hur många resor gjorde tyska soldater fram till augusti 1943?', ['Över två miljoner', 'Drygt 7 000 stycken', 'Ungefär 15 000 resor']],
         ['Erinnerst du dich: Was sagte Karins Bruder über die Transitzüge?', ['Man kaufe sich vom Krieg frei', 'Jeder Zug bringe den Krieg ein Stück näher', 'Die Züge würden schon bald gestoppt werden'], 'Min bror säger att vi köper oss fria från kriget, tåg för tåg.', 'Minns du: Vad sa Karins bror om tågen?', ['Att Sverige köper sig fritt', 'Att varje tåg tar kriget lite närmare', 'Att tågen snart skulle stoppas helt']],
         ['Warum kann Sven nicht einfach jubeln?', ['Ihn quält, wie viel Schweden Deutschland zugestand', 'Er trauert um gefallene Kameraden', 'Er fürchtet einen Krieg mit der Sowjetunion'], 'Vi sålde järnmalm till Tyskland, vi lät deras soldater åka på våra tåg, och vi tittade ofta bort.', 'Varför kan Sven inte bara jubla?', ['Han plågas av allt Sverige gick med på', 'Han sörjer kamrater som har stupat', 'Han är rädd för Sovjetunionen']]],
      keep:[['Kriget i Europa är slut.', 'Der Krieg in Europa ist vorbei.'], ['I morgon får vi fundera.', 'Morgen dürfen wir nachdenken.']],
      src:['Sveriges Radio, „Tidslinje: Vägen till fred“ (Kapitulation am 7.5.1945, Konfetti auf der Kungsgatan)', 'Wikipedia (englisch), „Transit of German troops through Finland and Sweden“ (Ende am 15.8.1943, über zwei Millionen Fahrten)', 'Wikipedia (englisch), „Torgny Segerstedt“ (gestorben am 31.3.1945)', 'Wikipedia (englisch), „Sweden during World War II“ (Eisenerz für Deutschland); Svenska Röda korset (15 345 Gerettete)'] }
  ] },
// Paket 5 (24.103.0): Sprachwandel in vier Generationen, „Familienchronik“. Familie erfunden; Reformen, Daten und Gesetze geprüft am
// 28.11.2026 an den Quellen je Teil.
{ id:'hvad', title:'Från hvad till hen', topic:'Sprache', level:'B1', form:'chronik',
  teaser:'En familj, fyra generationer och ett språk som aldrig står still.',
  intro:['Svenskan har ändrats mycket på hundra år: hur man stavar, hur man tilltalar varandra och vilka ord som finns i ordlistan. En familj från Småland är med varje gång.',
    'Das Schwedische hat sich in hundert Jahren stark verändert: wie man schreibt, wie man einander anredet und welche Wörter im Wörterbuch stehen. Eine Familie aus Småland ist jedes Mal dabei.'],
  real:'Die Familie ist erfunden. Reformen, Gesetze, Daten und Zahlen sind belegt.',
  cast:[['Elin', 'erfunden: Schulmädchen in Småland, 1907', 1], ['fröken Lund', 'erfunden: ihre Lehrerin', 1], ['Fridtjuv Berg', 'Kultusminister, unterschreibt 1906 die Rechtschreibreform', 1],
    ['Gösta', 'erfunden: Elins Sohn, Büroangestellter in Stockholm', 2], ['Bror Rexed', 'Generaldirektor des Medizinalamts', 2],
    ['Maria', 'erfunden: Göstas Tochter, Lehrerin für Schwedisch', 3], ['Love', 'erfunden: Marias Kind', 4]],
  words:[['stava', 1], ['reform', 1], ['regel', 1], ['bokstav', 1], ['titel', 2], ['förnamn', 2], ['respekt', 2], ['språklag', 3], ['huvudspråk', 3], ['minoritetsspråk', 3], ['ordlista', 4], ['pronomen', 4]],
  parts:[
    { title:'Hvad blir vad', when:'1907', date:'En byskola i Småland, hösten 1907',
      body:`Elin är nio år och går i byskolan. En morgon i september skriver fröken Lund ett ord på svarta tavlan: hvad. Sedan suddar hon ut bokstaven h.

– Från och med i år skriver vi så här, säger hon. Vad.

Barnen tittar på varandra. I alla böcker i skolan står det hvad, hvem och hvit. I mormors psalmbok står det likadant.

Fröken förklarar att ecklesiastikministern Fridtjuv Berg bestämde nya regler förra våren. Nu ska ett v-ljud alltid stavas med v. Därför blir hvit till vit och lefva till leva. Och godt ska stavas gott, eftersom det låter så.

– Det är logiskt, säger fröken. Man ska skriva som man säger.

Elin tycker att vad ser naket ut utan sitt h. Men hon lär sig snabbt, och hon tycker om att reglerna är enkla.

Hemma blir pappa arg. Han läser tidningen varje kväll och är stolt över att han stavar rätt.

– Ska en minister bestämma hur vi stavar? säger han.

Han är inte ensam. I tidningarna kallar många reformen för stavningsukasen. Året därpå lämnar 40 000 människor in en protest till regeringen. Det hjälper inte.

På kvällen sitter Elin vid köksbordet och skriver sin läxa. Hon skriver vad, vem och vit. I marginalen ritar hon ett litet h, så att det inte ska känna sig ensamt.`,
      q:[['Welcher Gedanke steckt hinter der Reform?', ['Man soll schreiben, wie man spricht', 'Schwedisch soll weniger deutsch aussehen', 'Die Schreibung der Bibel wird übernommen'], 'Man ska skriva som man säger.', 'Vilken tanke ligger bakom reformen?', ['Man ska skriva som man säger', 'Svenskan ska se mindre tysk ut', 'Man ska stava som i Bibeln']],
         ['Was ärgert den Vater an der Reform?', ['Dass ein Minister über die Schreibung bestimmt', 'Dass er die neuen Wörter nicht lesen kann', 'Dass seine Zeitung nicht mitmacht'], 'Ska en minister bestämma hur vi stavar?', 'Vad gör pappan arg med reformen?', ['Att en minister bestämmer hur man stavar', 'Att han inte kan läsa de nya orden', 'Att hans tidning inte är med']],
         ['Was bewirkte der Protest der 40 000?', ['Nichts, die Reform blieb', 'Das h kam in „hvad“ zurück', 'Der Minister musste zurücktreten'], 'Det hjälper inte.', 'Vad blir resultatet av protesten från 40 000 personer?', ['Ingenting, reformen står kvar', 'H:et får komma tillbaka i ”hvad”', 'Ministern måste avgå efter protesten']]],
      keep:[['Man ska skriva som man säger.', 'Man soll schreiben, wie man spricht.'], ['Det hjälper inte.', 'Es hilft nichts.']],
      src:['Wikipedia (englisch), „Svenska Akademiens ordlista“ (Erlass vom 7.4.1906, Schulen ab 1907, Protest mit 40 000 Unterschriften 1908)', 'Elon, „A Short History of the Swedish Language“ (v statt f, fv, hv; t statt dt)', 'Hans Högman, „Orthography reform in Sweden“ („stafningsukasen“)'] },
    { title:'Säg du', when:'juli 1967', date:'Stockholm, juli 1967',
      hook:'Sextio år senare handlar det inte om bokstäver, utan om ett litet ord.',
      recap:['Hösten 1907 lär sig Elin den nya stavningen i skolan: vad i stället för hvad. Hennes pappa och många andra är arga på reformen.',
        'Im Herbst 1907 lernt Elin in der Schule die neue Rechtschreibung: vad statt hvad. Ihr Vater und viele andere ärgern sich über die Reform.'],
      body:`Gösta, Elins son, är fyrtiotvå år och arbetar på ett försäkringsbolag i Stockholm. Han har arbetat där i tjugo år, men han har aldrig sagt du till sin chef. Man säger ”direktören”: ”Vill direktören ha kaffe?” Att säga ni till chefen är nästan oartigt, och du är otänkbart.

En morgon i juli läser Gösta i tidningen om Bror Rexed, den nya chefen för Medicinalstyrelsen. På måndagen har han hållit ett välkomsttal för personalen. Där bad han alla att kalla honom Bror. Själv tänker han säga du och förnamn till alla.

– Han är galen, säger kollegan Berit.

– Eller modig, säger Gösta.

Två veckor senare kommer direktör Holmgren in på kontoret. Han harklar sig och säger: ”Jag heter Lennart. Vi säger du här från och med nu.” Ingen vet vad man ska svara. Till slut frågar Berit: ”Vill du ha kaffe, Lennart?” Alla skrattar.

På söndagen åker Gösta hem till Småland och hälsar på sin mamma. Elin är sextionio år nu.

– På kontoret säger vi du till chefen, berättar han.

Elin tittar upp från stickningen.

– Det låter ohyfsat. Hur ska man då visa respekt?

– Kanske med det man gör, mamma, och inte med titlar.

Elin tänker en stund. Sedan ler hon.

– Det var likadant med h:et, säger hon. Folk blev arga då också.`,
      q:[['Warum war „ni“ zum Chef keine Lösung?', ['„Ni“ galt als beinahe unhöflich', '„Ni“ sagte man nur zu Frauen', '„Ni“ war im Büro verboten'], 'Att säga ni till chefen är nästan oartigt, och du är otänkbart.', 'Varför var ”ni” till chefen ingen lösning?', ['”Ni” var nästan oartigt', '”Ni” sa man bara till kvinnor', '”Ni” var förbjudet på kontoret']],
         ['Wie kam das Du in Göstas Büro an?', ['Der Chef führte es selbst ein', 'Die Angestellten setzten es durch', 'Ein neues Gesetz schrieb es vor'], 'Vi säger du här från och med nu.', 'Hur kom duet till Göstas kontor?', ['Direktören införde det', 'De anställda drev igenom det', 'En ny lag krävde det']],
         ['Wie kann man nach Gösta Respekt zeigen?', ['Durch das, was man tut, nicht mit Titeln', 'Indem man beim „ni“ bleibt', 'Indem man den Chef immer zuerst und mit Titel grüßt'], 'Kanske med det man gör, mamma, och inte med titlar.', 'Hur kan man visa respekt enligt Gösta?', ['Med det man gör, inte med titlar', 'Genom att fortsätta säga ni', 'Genom att hälsa på chefen först']]],
      keep:[['Elin tänker en stund.', 'Elin denkt eine Weile nach.'], ['Folk blev arga då också.', 'Die Leute haben sich damals auch geärgert.']],
      src:['SVT, „Tramsigt att nia kunder“ (Montag, 3. Juli 1967: Bror Rexed, Willkommensrede, „Bror“ und Vornamen)', 'Wikipedia (englisch), „Du-reformen“ (vorher Titel, „ni“ wenig respektvoll)', 'SVT, „Experterna: du-reformen är Sveriges största språkhändelse“'] },
    { title:'Huvudspråk', when:'2009', date:'Stockholm, augusti 2009',
      hook:'Fyrtio år senare får svenskan för första gången en egen lag.',
      recap:['Sommaren 1967 börjar Gösta och hans kollegor säga du till chefen. Hans mamma Elin tycker först att det låter ohyfsat.',
        'Im Sommer 1967 fangen Gösta und seine Kollegen an, den Chef zu duzen. Seine Mutter Elin findet das zuerst unhöflich.'],
      body:`Maria, Göstas dotter, är fyrtiosju år och lärare i svenska för invandrare. Den första dagen efter sommaren skriver hon en mening på tavlan: Svenska är huvudspråk i Sverige.

– Det står i en ny lag, förklarar hon. Språklagen. Den gäller sedan den 1 juli.

I klassrummet sitter tjugo vuxna från tolv länder. Amina kommer från Somalia, Jorge från Chile och Hevin från Irak.

– Varför behövs en lag? frågar Jorge. Alla i Sverige pratar ju svenska.

– Inte alla, säger Maria. Lagen säger också att Sverige har fem nationella minoritetsspråk: finska, jiddisch, meänkieli, romani chib och samiska. De har talats här länge, och samhället ska skydda dem. Teckenspråket får också ett särskilt skydd.

– Vad är meänkieli? frågar Amina.

– Ett språk i Tornedalen, längst upp i norr. Det liknar finska.

Hevin räcker upp handen.

– Och kurdiska? Mitt språk?

– Lagen säger att alla som har ett annat modersmål ska få möjlighet att utveckla det, svarar Maria. Men huvudspråket är svenska. Det är det ni är här för.

På kvällen äter hon middag hos sin pappa. Gösta är åttiofyra år nu.

– När jag var ung trodde vi att alla i Sverige talade svenska, säger han.

– Det har aldrig varit sant, pappa, säger Maria. Vi har bara inte lyssnat.`,
      q:[['Was meint Maria mit „Vi har bara inte lyssnat“?', ['Andere Sprachen gab es immer, man überhörte sie', 'Die Älteren hörten einfach schon damals schlecht', 'Früher sprach man wirklich nur Schwedisch'], 'Vi har bara inte lyssnat.', 'Vad menar Maria med ”Vi har bara inte lyssnat”?', ['Andra språk fanns, men man hörde dem inte', 'De äldre hörde helt enkelt dåligt', 'Förr talade alla i landet verkligen bara svenska']],
         ['Was unterscheidet Kurdisch von den fünf Minderheitensprachen?', ['Es hat nur ein Recht auf Förderung', 'Es darf in Schulen nicht gesprochen werden', 'Es gilt in Schweden als Dialekt des Persischen'], 'Lagen säger att alla som har ett annat modersmål ska få möjlighet att utveckla det', 'Vad skiljer kurdiska från de fem minoritetsspråken?', ['Den har bara rätt att utvecklas', 'Den får inte talas i skolan', 'Den räknas som en persisk dialekt']],
         ['Warum stehen gerade diese fünf Sprachen unter Schutz?', ['Sie werden seit Langem in Schweden gesprochen', 'Sie haben in Schweden die meisten Sprecher', 'Sie sind alle mit dem Schwedischen verwandt'], 'De har talats här länge, och samhället ska skydda dem.', 'Varför skyddas just de här fem språken?', ['De har talats i Sverige länge', 'De har flest talare i landet', 'De är alla släkt med svenskan']]],
      keep:[['Det liknar finska.', 'Es ähnelt dem Finnischen.'], ['Vi har bara inte lyssnat.', 'Wir haben nur nicht zugehört.']],
      src:['Riksdagen, Språklag (2009:600) (§ 4 Hauptsprache, § 7 Minderheitensprachen, Gebärdensprache, Muttersprache; in Kraft ab 1.7.2009)', 'Regeringen, Prop. 2008/09:153 „Språk för alla“', 'Lagen.nu, Språklag (2009:600) (Minderheitensprachen seit 2000 anerkannt)'] },
    { title:'Hen', when:'april 2015', date:'Stockholm, april 2015',
      hook:'Ett nytt ord i ordlistan, och en gammal skrivbok i ett skåp.',
      recap:['Sommaren 2009 får Sverige en språklag: svenska blir huvudspråk, och fem språk blir nationella minoritetsspråk. Maria berättar om lagen för sina elever.',
        'Im Sommer 2009 bekommt Schweden ein Sprachgesetz: Schwedisch wird Hauptsprache, und fünf Sprachen werden nationale Minderheitensprachen. Maria erzählt ihren Schülern von dem Gesetz.'],
      body:`Love är tolv år och Marias yngsta barn. I april 2015 pratar alla i klassen om samma bok: Svenska Akademiens ordlista, som har kommit i en ny upplaga. Det är den fjortonde sedan 1874. Ungefär 13 000 nya ord har kommit in, och ett av dem har det skrivits mest om: pronomenet hen.

Läraren skriver ordet på tavlan.

– Hen kan man använda om en person när man inte vet eller inte vill säga om det är en kvinna eller en man, förklarar hon. Till exempel: Om någon ringer, be hen ringa igen.

Några i klassen tycker att det är praktiskt. Andra skrattar. En pojke säger att hans pappa blir arg av ordet. Love tänker att det låter bekant.

På söndagen hjälper Love sin mamma att städa ur ett gammalt skåp. Längst in ligger en skrivbok med mörkblått omslag. På första sidan står det med snirkliga bokstäver: Elin, 1907.

– Det var din gammelmormor, säger Maria. Min farmor.

Love bläddrar. Där står vad, vem och vit, med noggrann handstil. Och i marginalen, på nästan varje sida, ett litet ritat h.

– Varför har hon ritat dem? frågar Love.

– Hon brukade säga att h:et inte skulle behöva känna sig ensamt, säger Maria och skrattar.

Love tar en penna och skriver något längst ner på den sista sidan. Ett litet h, och bredvid det: hen.`,
      q:[['Wofür ist „hen“ gedacht?', ['Für jemanden, ohne das Geschlecht zu nennen', 'Als neues, kindgerechtes Wort für alle Kinder', 'Als höfliche Anrede wie früher „ni“'], 'Hen kan man använda om en person när man inte vet eller inte vill säga om det är en kvinna eller en man', 'Vad är ”hen” till för?', ['För en person, utan att säga kön', 'Som ett nytt ord bara för små barn', 'Som artigt tilltal, som förr ordet ”ni”']],
         ['Warum klingt der Streit um „hen“ für Love vertraut?', ['Die Familie hat solche Sprachstreite schon erlebt', 'Love hat das Wort schon in Elins altem Heft gelesen', 'Seine Großmutter benutzte es schon früher'], 'Love tänker att det låter bekant.', 'Varför låter grälet om ”hen” bekant för Love?', ['Familjen har grälat om språk förr', 'Love har läst ordet i Elins skrivbok', 'Hans mormor använde det redan förr']],
         ['Erinnerst du dich: Was sagte Elin 1967 über das Du?', ['Beim h seien die Leute auch wütend gewesen', 'Das Du klinge freundlich und modern', 'Ein Minister habe das Du eingeführt'], 'Det var likadant med h:et, säger hon.', 'Minns du: Vad sa Elin 1967 om duet?', ['Att folk blev arga för h:et också', 'Att du låter vänligt och modernt', 'Att en minister hade infört duet']]],
      keep:[['Läraren skriver ordet på tavlan.', 'Die Lehrerin schreibt das Wort an die Tafel.'], ['Love tänker att det låter bekant.', 'Love denkt, dass das bekannt klingt.']],
      src:['LexicoNordica, Silén, „Den fjortonde upplagan av SAOL“ (April 2015, mehr als 13 000 neue Wörter)', 'Sveriges Radio, „Hen in i Svenska Akademiens ordlista“ (23.3.2015)', 'SVT, „Hen med i Akademiens ordlista“', 'Göteborgs universitet, „Svenska Akademiens ordlista får tusentals nya ord“ (erste Ausgabe 1874)'] }
  ] },
// Paket 6 (24.164.0): Auswanderung nach Minnesota 1868–1869, „Reisetagebuch“. Familie, Onkel und Nachbar erfunden; Hungerjahre,
// Reiseweg, Castle Garden, Heimstättengesetz und der Krieg von 1862 geprüft am 19.12.2026 an den Quellen je Teil.
{ id:'amerika', title:'Mot Amerika', topic:'Geschichte', level:'B1', form:'reise',
  teaser:'Från ett torp i Småland till prärien i Minnesota, 1868–1869.',
  intro:['Mellan 1850 och 1930 lämnar över en miljon svenskar sitt land, de flesta för att resa till Amerika. Den första stora vågen kommer efter nödåren 1867–1869. Hanna, nitton år, skriver dagbok på vägen.',
    'Zwischen 1850 und 1930 verlassen über eine Million Schweden ihr Land, die meisten, um nach Amerika zu gehen. Die erste große Welle kommt nach den Hungerjahren 1867–1869. Hanna, neunzehn, führt unterwegs Tagebuch.'],
  real:'Hanna, ihre Familie, Onkel Anders und der Nachbar Lars Månsson sind erfunden. Belegt sind Hungerjahre, Reiseweg, Castle Garden, Heimstättengesetz und der Krieg von 1862.',
  cast:[['Hanna', 'erfunden: Tochter eines Kätners in Småland, neunzehn Jahre alt, schreibt das Tagebuch', 1], ['Far', 'erfunden: Hannas Vater, Kätner', 1],
    ['Mor', 'erfunden: Hannas Mutter', 1], ['Johan', 'erfunden: Hannas kleiner Bruder', 1], ['Mormor', 'erfunden: Hannas Großmutter, zu alt für die Reise', 1],
    ['Morbror Anders', 'erfunden: Hannas Onkel, seit fünf Jahren in Minnesota', 1], ['Lars Månsson', 'erfunden: Nachbar in Minnesota, Siedler seit 1861', 5]],
  words:[['torka', 1], ['skörd', 1], ['odla', 1], ['jord', 1], ['brev', 1], ['biljett', 2], ['flyttningsbetyg', 2], ['ångbåt', 2], ['mellandäck', 3], ['sjösjuk', 3],
    ['bondfångare', 4], ['nybyggare', 5], ['landkontor', 5], ['rättegång', 6]],
  parts:[
    { title:'Torkan', when:'aug 1868', date:'Ett torp i Småland, 9 augusti 1868',
      body:`Mormor gav mig den här boken i dag. ”Skriv ner allt”, sa hon, ”så att jag får veta hur ni har det.” Jag förstod inte vad hon menade förrän i kväll.

Det har knappt regnat på hela sommaren. Säden på våra små åkrar är gul och torr, och korna hittar inget gräs. Mormor säger att det är den värsta torkan hon minns. Förra sommaren var kall och skörden dålig. Nu blir skörden dålig igen, och mjölet räcker inte till jul. I socknen har några redan börjat baka bröd av bark.

Vi är torpare. Far arbetar tre dagar i veckan åt bonden på gården, och resten av tiden sköter han vårt torp. Men vad hjälper det, när jorden inte ger något?

I söndags kom ett brev från morbror Anders. Han reste till Amerika för fem år sedan och bor nu i Minnesota. Far läste brevet högt vid bordet. Där borta får man jord nästan gratis, skrev morbror: 160 acres till den som bor på jorden och odlar den i fem år. Det är mer jord än hela vår by har. Allt är bättre i Amerika, skrev han: maten, lönerna och folket.

Mor sa ingenting. Hon tittade bara på mormor, som är för gammal för en så lång resa.

I kväll satt far länge ute på trappan. Sedan kom han in och sa: ”Vi kan inte bo kvar här. Till våren reser vi.”

Johan, min lillebror, hoppade av glädje. Jag gjorde inte det. Jag tänkte på mormor.`,
      q:[['Warum will der Vater Småland verlassen?', ['Die Ernte fällt das zweite Jahr in Folge aus', 'Der Bauer will ihm das Torp wegnehmen', 'Onkel Anders braucht Hilfe auf seinem Hof'], 'Nu blir skörden dålig igen, och mjölet räcker inte till jul.', 'Varför vill far lämna Småland?', ['Skörden blir dålig för andra året', 'Bonden vill ta torpet från honom', 'Morbror Anders behöver hjälp på gården']],
         ['Was verspricht der Brief des Onkels?', ['Land fast umsonst, wenn man es bebaut', 'Gut bezahlte Arbeit für die ganze Familie', 'Eine Fahrkarte, die er schon bezahlt hat'], 'Där borta får man jord nästan gratis', 'Vad lovar morbrors brev?', ['Jord nästan gratis om man odlar den', 'Bra betalt arbete åt hela familjen', 'En biljett som han redan har betalat']],
         ['Warum freut sich Hanna nicht wie Johan?', ['Die Großmutter bleibt zurück', 'Sie fürchtet sich vor der langen Seereise', 'Sie glaubt dem Brief des Onkels nicht'], 'Jag tänkte på mormor.', 'Varför blir Hanna inte glad som Johan?', ['Mormor ska stanna kvar', 'Hon är rädd för den långa resan över havet', 'Hon tror inte på morbrors brev']]],
      keep:[['Det har knappt regnat på hela sommaren.', 'Es hat den ganzen Sommer kaum geregnet.'], ['Jag tänkte på mormor.', 'Ich dachte an Großmutter.']],
      src:['SMHI, „1868 – ett av nödåren“ (Dürresommer 1868 auch in Teilen Smålands, Brot mit Rinde)', 'SVT, „150 år sedan Sverige svalt“ (kalter Sommer 1867, Dürre 1868, die letzte Hungersnot in Schweden)', 'National Archives (USA), „Homestead Act (1862)“ (160 Acres nach fünf Jahren Wohnen und Bebauen)', 'Augustana College, Swenson Center, Dauerausstellung (Amerikabriefe, oft zu rosig, ziehen Verwandte nach)'] },
    { title:'Tåget', when:'april 1869', date:'Göteborg, 22 april 1869',
      hook:'Familjen lämnar torpet, och Hanna åker tåg för första gången.',
      recap:['Sommaren 1868 regnar det knappt i Småland, och skörden blir dålig igen. Ett brev från morbror Anders i Minnesota lovar jord nästan gratis, och far bestämmer att familjen ska resa.',
        'Im Sommer 1868 regnet es in Småland kaum, und die Ernte fällt wieder schlecht aus. Ein Brief von Onkel Anders aus Minnesota verspricht Land fast umsonst, und der Vater beschließt, dass die Familie auswandert.'],
      body:`Vintern var den värsta jag minns. Vi åt gröt utan mjölk och bröd med bark i, och på vägarna gick tiggare från gård till gård. Far sålde kon, och mor sålde sin kista. Resten av pengarna till biljetterna skickade morbror.

Pass behöver man inte längre, men prästen måste skriva ett flyttningsbetyg. Utan det får man ingen biljett. Prästen suckade när han skrev. Halva socknen vill till Amerika nu, sa han.

I måndags åkte vi till stationen i Alvesta med grannens häst och vagn. Mormor följde oss till grinden, längre orkade hon inte. Hon höll min hand länge och sa bara: ”Glöm inte boken.”

Sedan åkte jag tåg för första gången i mitt liv. Det gick så fort att träden flög förbi. Johan stod vid fönstret hela dagen och räknade kor.

Nu är vi i Göteborg. Staden är full av folk som ska till Amerika, från Värmland, från Dalarna, från hela landet. Vi bor i ett härbärge nära hamnen, tjugo personer i samma rum. I går köpte far biljetterna av en agent. Agenten skrev in våra namn och vår socken i en stor bok och gav far ett kontrakt.

I morgon går ångbåten. Men den går inte till Amerika, utan till England. Det finns ingen båt härifrån direkt till Amerika, sa agenten. Först två dagar till Hull, sedan tåg till Liverpool och därifrån ett stort skepp över havet.

Jag har aldrig sett havet förut. Det är grått och tar aldrig slut.`,
      q:[['Warum braucht die Familie ein Papier vom Pfarrer?', ['Ohne Umzugszeugnis gibt es keine Fahrkarte', 'Ohne Pass darf man Schweden nicht verlassen', 'Die Kirche verlangt Geld für die Ausreise'], 'Utan det får man ingen biljett.', 'Varför behöver familjen ett papper från prästen?', ['Utan flyttningsbetyg får man ingen biljett', 'Utan pass får man inte lämna Sverige', 'Kyrkan tar betalt när man reser ut']],
         ['Was zeigt die Bemerkung des Pfarrers?', ['Viele wollen damals fort', 'Die halbe Gemeinde ist verarmt', 'Er möchte selbst nach Amerika'], 'Halva socknen vill till Amerika nu, sa han.', 'Vad visar prästens ord?', ['Många vill resa nu', 'Halva socknen har blivit fattig', 'Han vill själv resa till Amerika']],
         ['Wie kommt die Familie nach Amerika?', ['Über England, weil kein Schiff direkt fährt', 'Mit einem Segelschiff direkt von Göteborg', 'Mit dem Zug nach Hamburg, dann per Schiff'], 'Det finns ingen båt härifrån direkt till Amerika, sa agenten.', 'Hur kommer familjen till Amerika?', ['Via England, för ingen båt går direkt', 'Med ett segelfartyg direkt från Göteborg', 'Med tåg till Hamburg och sedan båt']]],
      keep:[['Utan det får man ingen biljett.', 'Ohne das bekommt man keine Fahrkarte.'], ['Jag har aldrig sett havet förut.', 'Ich habe das Meer noch nie gesehen.']],
      src:['Hans Högman, „The Emigrant Journey“ (Umzugszeugnis vom Pfarrer als Bedingung für die Fahrkarte, Agenten in Göteborg)', 'Hans Högman, „Domestic travel certificates“ (Passpflicht im Inland und ins Ausland am 21.9.1860 abgeschafft)', 'Wikipedia (schwedisch), „Södra stambanan“ (über Alvesta, 1864 bis Falköping, Anschluss nach Göteborg)', 'Port of Gothenburg, Geschichte des Hafens (seit Ende der 1860er Jahre meist über Hull, keine direkte Linie nach Amerika)'] },
    { title:'Mellandäcket', when:'maj 1869', date:'Atlanten, maj 1869',
      hook:'Först Nordsjön, sedan England och till sist det stora havet.',
      recap:['Efter en vinter med svält lämnar familjen torpet och mormor och åker tåg till Göteborg. Där väntar de på en ångbåt till England, eftersom ingen båt går direkt till Amerika.',
        'Nach einem Hungerwinter verlässt die Familie das Torp und die Großmutter und fährt mit dem Zug nach Göteborg. Dort wartet sie auf einen Dampfer nach England, weil kein Schiff direkt nach Amerika fährt.'],
      body:`Två dagar på Nordsjön. Båten luktade fisk och olja, och nästan alla var sjösjuka. Mor låg stilla hela tiden och sa inte ett ord.

I Hull gick vi i en lång rad från hamnen till stationen, med kistor och knyten. Folk på gatan stod och tittade på oss. Tåget gick tvärs över England på en dag, och jag har aldrig sett så många skorstenar.

I Liverpool låg vårt skepp och väntade, större än en kyrka. Vi bor i mellandäcket, under däck, där det är mörkt nästan hela dagen. Hundratals människor sover i kojer längs väggarna, från Sverige, Norge, Irland och Tyskland. Vi förstår inte varandra, men alla har samma oro i blicken.

Vi får mat varje dag, mer än vi fick hemma i vintras. Johan säger att han gärna stannar på båten för alltid.

Men nätterna är svåra. När det stormar kastas allt omkring, barn gråter, och luften blir så tung att man knappt kan andas. En natt trodde jag att skeppet skulle gå under. Far satt uppe och höll Johan i famnen tills det blev ljust.

Mor har börjat äta igen. På dagarna sitter hon på däck med en kvinna från Irland. De har inget språk gemensamt, men de stickar tillsammans och skrattar.

I dag har vi varit till sjöss i tolv dagar. En sjöman sa att vi ser land om två eller tre dagar. Jag har stått vid relingen sedan i morse.

Mormor, du skulle se det här havet. Det är så stort att jag inte kan tänka på något annat, och ändå längtar jag hem till vår lilla sjö.`,
      q:[['Erinnerst du dich: Worum bat die Großmutter Hanna am Tor?', ['Das Buch nicht zu vergessen', 'Bald wieder heimzukommen', 'Ihr oft Briefe zu schreiben'], 'Glöm inte boken.', 'Minns du: Vad bad mormor Hanna om vid grinden?', ['Att inte glömma boken', 'Att snart komma hem igen', 'Att skriva brev ofta']],
         ['Was überrascht Hanna am Essen auf dem Schiff?', ['Es gibt mehr als zu Hause im Winter', 'Es gibt nur Fisch und Brot', 'Man muss es selbst mitbringen'], 'Vi får mat varje dag, mer än vi fick hemma i vintras.', 'Vad är överraskande med maten på skeppet?', ['Det är mer än hemma i vintras', 'Det är bara fisk och bröd', 'Man måste ta med den själv']],
         ['Was zeigt die Szene mit der Frau aus Irland?', ['Nähe geht auch ohne gemeinsame Sprache', 'Die Mutter lernt an Bord Englisch', 'Iren und Schweden streiten unter Deck'], 'De har inget språk gemensamt, men de stickar tillsammans och skrattar.', 'Vad visar det som händer med kvinnan från Irland?', ['Man kan komma nära varandra utan språk', 'Mor lär sig engelska på skeppet', 'Irländare och svenskar bråkar under däck']]],
      keep:[['Vi förstår inte varandra, men alla har samma oro i blicken.', 'Wir verstehen einander nicht, aber alle haben dieselbe Sorge im Blick.'], ['Men nätterna är svåra.', 'Aber die Nächte sind schwer.']],
      src:['Hans Högman, „The Emigrant Journey 1880“ (zwei Tage nach Hull, Zug nach Liverpool, dort die großen Linien nach New York)', 'Port of Gothenburg, Geschichte des Hafens (Wilson Line nach Hull)', 'Norway Heritage, „Port of Hull“ (Verhältnisse an Bord und der Weg durch Hull)', 'Saints by Sea, Dampferfahrten Liverpool–New York 1869 (13 bis 15 Tage)'] },
    { title:'Castle Garden', when:'maj 1869', date:'New York och Chicago, maj 1869',
      hook:'Land i sikte, men i New York väntar inte bara vänner.',
      recap:['Familjen åker ångbåt till Hull, tåg genom England och sedan över Atlanten i mellandäcket på ett stort skepp från Liverpool. Efter nästan två veckor till sjöss väntar de på att se land.',
        'Die Familie fährt mit dem Dampfer nach Hull, mit dem Zug durch England und dann im Zwischendeck eines großen Schiffes von Liverpool über den Atlantik. Nach fast zwei Wochen auf See warten sie darauf, Land zu sehen.'],
      body:`Vi kom fram till New York en morgon i regn. Ingen fick gå direkt ut i staden. Alla fördes först till Castle Garden, ett stort runt hus vid vattnet.

Där inne var det fullt av människor och kistor. En läkare tittade på oss, och en man vid ett bord skrev in våra namn. Vid ett annat bord växlade far våra pengar, och vid ett tredje köpte vi biljetter till tåget västerut. En svensk som arbetade där sa: ”Lita inte på någon utanför dörren, inte ens om de pratar svenska.”

Han hade rätt. Utanför väntade män som ville bära våra kistor och visa oss till billiga hotell. En av dem talade svenska och kallade far för bror. Han sa att våra biljetter var falska och att han kunde byta dem mot riktiga. Far hade redan tagit fram plånboken när jag drog honom i armen. Hemma skulle man kalla en sådan man för bondfångare.

Sedan satt vi två dygn på tåget till Chicago, på hårda bänkar av trä. Genom fönstret såg jag skogar, städer och floder, större än något i Småland.

I Chicago bor tusentals svenskar. Vi hörde vårt eget språk på gatan och köpte bröd av en kvinna från Östergötland. Hon sa att resten av resan är lätt: tåg till floden Mississippi och sedan båt uppför floden till Saint Paul.

Morbror har skrivit att han möter oss där rälsen tar slut, väster om Saint Paul. Om en vecka har vi kommit hela vägen.

Johan frågar varje dag hur Amerika ser ut. ”Det här är Amerika”, säger jag. Men jag vet vad han menar. Han väntar på landet i morbrors brev.`,
      q:[['Warum warnt der Schwede in Castle Garden auch vor Landsleuten?', ['Betrüger gewinnen so leichter Vertrauen', 'Viele Schweden in New York sind Diebe', 'Er will selbst an den Neuen verdienen'], 'Lita inte på någon utanför dörren, inte ens om de pratar svenska.', 'Varför varnar svensken även för folk som pratar svenska?', ['Med språket vinner bedragare förtroende', 'Många svenskar i New York är tjuvar', 'Han vill själv tjäna pengar på dem']],
         ['Wie rettet Hanna das Geld der Familie?', ['Sie hält den Vater zurück', 'Sie versteckt die Fahrkarten im Kleid', 'Sie ruft einen Polizisten zu Hilfe'], 'Far hade redan tagit fram plånboken när jag drog honom i armen.', 'Hur räddar Hanna familjens pengar?', ['Hon hindrar far', 'Hon gömmer biljetterna i klänningen', 'Hon ropar på en polis']],
         ['Worauf wartet Johan?', ['Auf das Land aus den Briefen des Onkels', 'Auf das Meer, das er vermisst', 'Auf die Großmutter, die nachkommt'], 'Han väntar på landet i morbrors brev.', 'Vad väntar Johan på?', ['På landet i morbrors brev', 'På havet som han saknar', 'På mormor som ska komma efter']]],
      keep:[['Han hade rätt.', 'Er hatte recht.'], ['Han väntar på landet i morbrors brev.', 'Er wartet auf das Land aus Onkels Briefen.']],
      src:['National Park Service, „Castle Garden“ (Einwanderungsstation 1855 bis 1890, Untersuchung, Registrierung, Geldwechsel und Bahnfahrkarten im Haus, Schutz vor Betrügern)', 'Encyclopedia of Chicago, „Swedes“ (6 154 Schweden in Chicago 1870)', 'MNHS, MNopedia, „Swedish Immigration to Minnesota“ (Bahn nach Chicago und an den Mississippi, Dampfer nach St. Paul)', 'MNHS, MNopedia, „St. Paul and Pacific Railroad“ (Bau der Strecke nach Westen)'] },
    { title:'Hundrasextio acres', when:'juli 1869', date:'Kandiyohi County, Minnesota, juli 1869',
      hook:'Jorden blir deras, men vems var den förut?',
      recap:['I New York blir far nästan lurad av en bondfångare. Sedan reser familjen med tåg och båt till Minnesota, där morbror Anders ska möta dem.',
        'In New York fällt der Vater fast auf einen Betrüger herein. Dann reist die Familie mit Zug und Schiff nach Minnesota, wo Onkel Anders sie abholen will.'],
      body:`Morbror Anders väntade där rälsen tog slut, med en oxkärra. Han har blivit gammal på fem år, och händerna är hårda som trä. Men han skrattade när han såg mor, och mor grät.

I förra veckan for far och morbror till landkontoret. Far skrev sitt namn på ett papper och betalade en liten avgift. Nu har vi 160 acres vid en sjö, en halv dags väg från morbror. Om vi bor här och odlar jorden i fem år, blir den vår för alltid.

Här finns ingenting, bara gräs så högt att Johan försvinner i det och några träd vid sjön. Far och morbror bygger en stuga av stockar. Mor och jag gräver upp jorden för potatis. Det är för sent att så säd i år.

I söndags kom grannen Lars Månsson på besök. Han kom hit från Västergötland redan 1861. På kvällen pekade han mot sjön i väster och berättade.

Hela landet här var dakotafolkets. De hade sålt det mesta till USA mot löften om pengar och varor varje år. Men sommaren 1862 kom pengarna för sent, handlarna ville inte ge dem mat på kredit, och barnen svalt. Då började kriget. På sex veckor dödade dakotakrigare fler än femhundra nybyggare, bland dem tretton svenskar vid sjön där borta. Lars och hans familj flydde och kom tillbaka först efter fyra år.

”Alla dakota var inte med”, sa han. ”Några gömde sina vita grannar.”

Jag frågade vad som hände med dakotafolket efter kriget. Lars tittade ner i marken och svarade inte.

Morbror har bott här i fem år. Han skrev aldrig ett ord om det här.`,
      q:[['Was muss die Familie tun, damit das Land ihr gehört?', ['Fünf Jahre darauf wohnen und es bebauen', 'Es in Raten an den Staat abbezahlen', 'Den Onkel als Bürgen eintragen lassen'], 'Om vi bor här och odlar jorden i fem år, blir den vår för alltid.', 'Vad måste familjen göra för att jorden ska bli deras?', ['Bo där och odla jorden i fem år', 'Betala staten lite i taget', 'Skriva in morbror som borgensman']],
         ['Warum kam es laut Lars 1862 zum Krieg?', ['Die Dakota hungerten, weil Versprochenes ausblieb', 'Die Dakota wollten die Schweden vertreiben', 'Die Siedler hatten die Dakota angegriffen'], 'Men sommaren 1862 kom pengarna för sent, handlarna ville inte ge dem mat på kredit, och barnen svalt.', 'Varför blev det krig 1862, enligt Lars?', ['Dakota svalt när det som lovats inte kom', 'Dakota ville driva bort svenskarna', 'Nybyggarna hade anfallit dakotafolket']],
         ['Erinnerst du dich: Wie beschrieb der Onkel Amerika im ersten Brief?', ['Dort sei alles besser', 'Dort werde jeder schnell reich', 'Die Reise sei leicht und billig'], 'Allt är bättre i Amerika, skrev han', 'Minns du: Hur beskrev morbror Amerika i sitt första brev?', ['Allt var bättre där', 'Där blev alla snabbt rika', 'Resan var lätt och billig']]],
      keep:[['Det är för sent att så säd i år.', 'Für die Aussaat ist es dieses Jahr zu spät.'], ['Lars tittade ner i marken och svarade inte.', 'Lars sah zu Boden und antwortete nicht.']],
      src:['MNHS, „The US-Dakota War of 1862“ (Verträge, verspätete Zahlungen, Händler ohne Kredit, Hunger)', 'MNHS, MNopedia, „Ramsey, Alexander“ (sechs Wochen Krieg, rund 530 getötete Zivilisten, etwa 70 Soldaten, ungezählte Dakota)', 'MNHS, „The West Lake Attack“ (13 Schweden der Familien Broberg und Lundborg am 20.8.1862, die Siedler kamen 1861 aus Västergötland)', 'History.com, Dakota-Prozesse 1862 (manche Dakota verschonten oder schützten Siedler, die sie kannten)'] },
    { title:'Boken', when:'dec 1869', date:'Kandiyohi County, december 1869',
      hook:'Vintern kommer, och Hanna måste bestämma vad hon ska skriva hem.',
      recap:['Familjen får 160 acres vid en sjö i Minnesota och börjar bygga en stuga. Grannen Lars berättar att landet var dakotafolkets och att det var krig här 1862, men morbror har aldrig skrivit om det.',
        'Die Familie bekommt 160 Acres an einem See in Minnesota und beginnt, eine Hütte zu bauen. Der Nachbar Lars erzählt, dass das Land den Dakota gehörte und dass hier 1862 Krieg war, doch der Onkel hat nie darüber geschrieben.'],
      body:`Snön kom i november, och nu är det så kallt att bläcket fryser om jag inte håller det nära elden. Stugan är liten, men den är vår. Vi har potatis till våren och en ko som morbror har lånat oss.

I går kväll frågade jag morbror om dakotafolket. Först ville han inte svara. Sedan berättade han.

Efter kriget dömde en domstol av soldater över trehundra dakotamän till döden. Några rättegångar tog bara fem minuter, och ingen fick en advokat. Presidenten ändrade de flesta domarna, men den 26 december 1862 hängdes trettioåtta män i Mankato, alla på samma dag. Kvinnor, barn och gamla hölls fångna i ett läger vid Fort Snelling hela vintern, och många dog där. Sedan fördes de bort från Minnesota. Guvernören hade sagt att dakotafolket skulle utrotas eller drivas bort för alltid.

”Därför var jorden fri”, sa morbror. ”Ingen här pratar om det.”

”Och dina brev?” frågade jag. ”Du skrev att allt är bättre här.”

Han var tyst länge. ”Man skriver om det som går bra”, sa han till slut. ”Ingen vill läsa om resten. Och jag ville att ni skulle komma.”

I kväll har jag läst hela den här boken, från torkan hemma till snön här. Mormor, nu skickar jag den till dig. Jag har inte strukit något. Här finns mat och jord, och Johan har blivit stark. Men allt är inte bättre i Amerika, och jorden var inte fri. Den var någon annans.`,
      q:[['Was erfährt Hanna über die Prozesse nach dem Krieg?', ['Sie waren hastig und ohne Verteidiger', 'Der Präsident ließ alle Verurteilten hängen', 'Nur die Anführer wurden angeklagt'], 'Några rättegångar tog bara fem minuter, och ingen fick en advokat.', 'Vad får Hanna veta om rättegångarna efter kriget?', ['De gick fort och utan advokat', 'Presidenten lät hänga alla som dömdes', 'Bara ledarna ställdes inför rätta']],
         ['Warum schrieb der Onkel nur Gutes?', ['Er wollte, dass die Familie nachkommt', 'Seine Briefe wurden von Beamten gelesen', 'Er wusste damals nichts vom Krieg'], 'Och jag ville att ni skulle komma.', 'Varför skrev morbror bara om det som var bra?', ['Han ville att familjen skulle komma', 'Hans brev lästes av tjänstemän', 'Han visste inget om kriget då']],
         ['Was meint Hanna mit dem letzten Satz?', ['Man hat das Land den Dakota genommen', 'Es gehört eigentlich noch dem Onkel', 'Es gehört der Eisenbahngesellschaft'], 'Den var någon annans.', 'Vad menar Hanna med den sista meningen?', ['Den togs från dakotafolket', 'Den tillhör egentligen morbror', 'Den tillhör järnvägsbolaget']]],
      keep:[['Stugan är liten, men den är vår.', 'Die Hütte ist klein, aber sie gehört uns.'], ['Jag har inte strukit något.', 'Ich habe nichts gestrichen.']],
      src:['MNHS, Historic Fort Snelling, „The US-Dakota War of 1862“ (392 Angeklagte, 303 Todesurteile, manche Prozesse nicht länger als fünf Minuten)', 'Equal Justice Initiative, 5. November 1862 (keine Anwälte, Lincoln wandelt die meisten Urteile um, 26.12.1862 größte Massenhinrichtung der USA)', 'MNHS, „Alexander Ramsey“ (Rede vom 9.9.1862: die Dakota seien auszurotten oder für immer zu vertreiben)', 'Star Tribune, Zeittafel zum Krieg von 1862 (Winterlager bei Fort Snelling, viele Tote, danach Vertreibung aus Minnesota)'] }
  ] }
],
es:[
// Paket 2 (24.99.0): Bergwerksunglück von San José, „Mit erfundener Figur“. Fakten geprüft am 28.11.2026 an den Quellen je Teil.
{ id:'los33', title:'Los 33', topic:'Geschichte', level:'B1', form:'figur',
  teaser:'Sesenta y nueve días bajo el desierto de Atacama, contados por una joven reportera.',
  intro:['El 5 de agosto de 2010, una mina se derrumba en el norte de Chile y 33 hombres quedan atrapados a 700 metros de profundidad. Camila, una joven reportera de Copiapó, cuenta lo que vive arriba, junto a las familias.',
    'Am 5. August 2010 stürzt im Norden Chiles ein Bergwerk ein, 33 Männer sind in 700 Metern Tiefe eingeschlossen. Camila, eine junge Reporterin aus Copiapó, erzählt, was sie oben bei den Familien erlebt.'],
  real:'Erfunden ist nur die Erzählerin Camila, alles andere ist belegt. Die Nachricht der Bergleute steht im Original, alles andere Gesagte sinngemäß.',
  cast:[['Camila', 'erfunden: junge Reporterin bei einem Radiosender in Copiapó, erzählt die Reihe', 1], ['Laurence Golborne', 'Bergbauminister', 1],
    ['Sebastián Piñera', 'Präsident Chiles', 2], ['María Segovia', '„la Alcaldesa“ des Lagers, Schwester des Bergmanns Darío Segovia', 3],
    ['Luis Urzúa', 'Schichtleiter, 54, teilt unten das Essen ein', 3], ['Carlos Mamani', 'der einzige Bolivianer unter den 33', 3],
    ['Manuel González', 'Retter, fährt als Erster hinunter', 5], ['Florencio Ávalos', 'Bergmann, 31, kommt als Erster herauf', 5], ['Mario Sepúlveda', 'kommt als Zweiter herauf', 5]],
  words:[['mina', 1], ['minero', 1], ['derrumbe', 1], ['atrapado', 1], ['profundidad', 1], ['sonda', 1], ['perforar', 1], ['refugio', 2], ['campamento', 2], ['pozo', 3], ['rescate', 3], ['cápsula', 4]],
  parts:[
    { title:'Setecientos metros', when:'7 ago 2010', date:'Mina San José, sábado 7 de agosto de 2010',
      body:`Es sábado por la noche y escribo en mi auto, delante de la entrada de la mina San José. Estoy en pleno desierto de Atacama, a unos 45 kilómetros de Copiapó. Trabajo en una pequeña radio de la ciudad, y esta es mi primera gran noticia.

El jueves, poco después de las dos de la tarde, un enorme bloque de roca se movió dentro de la mina y cerró el único camino hacia la salida. Treinta y tres hombres quedaron atrapados. Están a unos 700 metros de profundidad, y nadie sabe si siguen vivos.

Desde el jueves llegan las familias: mujeres, padres, hermanos, hijos. Muchos duermen en sus autos, porque no quieren irse. De día el sol quema, y de noche hace mucho frío.

El ministro de Minería, Laurence Golborne, volvió ayer de un viaje a Ecuador y ya está aquí. Hoy los rescatistas intentaron entrar por una chimenea de ventilación. Pero dentro hubo otro derrumbe, y casi termina en una nueva tragedia. Además, en las chimeneas faltan las escaleras que exigen las normas. Por eso los mineros no pueden subir por ahí.

Delante de las familias, el ministro no pudo contener las lágrimas. Mucha gente está furiosa con la empresa. Según el sindicato, los trabajadores pidieron muchas veces a las autoridades que cerraran la mina, porque no era segura.

Ahora el plan es perforar la montaña con sondas, unos tubos largos y finos, para buscar a los hombres. Pero la mina es enorme y la roca es dura. ¿Cuántos días puede vivir alguien allá abajo?`,
      q:[['Was zeigen die fehlenden Leitern in den Schächten?', ['Die Mine hielt die Vorschriften nicht ein', 'Der Einsturz am Donnerstag hatte sie zerstört', 'Die Retter hatten sie entfernt'], 'Además, en las chimeneas faltan las escaleras que exigen las normas.', '¿Qué muestra que falten escaleras en las chimeneas?', ['Que la mina no cumplía las normas', 'Que el derrumbe las destruyó', 'Que los rescatistas las quitaron']],
         ['Was wirft die Gewerkschaft den Behörden indirekt vor?', ['Sie hatten Warnungen vor der Mine überhört', 'Sie hatten die Rettung zu spät begonnen', 'Sie hatten den Familien Auskünfte verweigert'], 'Según el sindicato, los trabajadores pidieron muchas veces a las autoridades que cerraran la mina, porque no era segura.', '¿Qué les reprocha el sindicato a las autoridades?', ['No escucharon las advertencias sobre la mina', 'Empezaron el rescate demasiado tarde', 'No dieron información a las familias']],
         ['Warum ist die Suche mit Sonden so unsicher?', ['Die Mine ist riesig und das Gestein hart', 'Die Sonden reichen nicht bis 700 Meter', 'Niemand darf mehr auf das Gelände'], 'Pero la mina es enorme y la roca es dura.', '¿Por qué es tan difícil buscar con sondas?', ['La mina es enorme y la roca es dura', 'Las sondas no llegan a 700 metros', 'Nadie puede entrar ya en la zona']]],
      keep:[['Muchos duermen en sus autos, porque no quieren irse.', 'Viele schlafen in ihren Autos, weil sie nicht weggehen wollen.'], ['Pero la mina es enorme y la roca es dura.', 'Aber die Mine ist riesig, und der Fels ist hart.']],
      src:['Wikipedia (englisch), „2010 Copiapó mining accident“', 'Revista Minería Chilena, „Los hitos en el rescate de San José“ (Felsblock, Versuch durch den Schacht am Samstag)', 'Diario Financiero, 6.8.2010 (Golborne kehrt aus Ecuador zurück; Gewerkschaft zur Sicherheit der Mine)', 'CNN Chile, „Rescate 33 mineros: detalles desconocidos 10 años después“'] },
    { title:'Un papel', when:'22 ago 2010', date:'Mina San José, domingo 22 de agosto de 2010',
      hook:'Diecisiete días después, una sonda vuelve de la profundidad con algo.',
      recap:['Jueves 5 de agosto de 2010: un derrumbe deja a 33 mineros atrapados a 700 metros de profundidad en la mina San José. El camino por la chimenea está cerrado, y ahora buscan a los hombres con sondas.',
        'Donnerstag, 5. August 2010: Ein Einsturz schließt in der Mine San José 33 Bergleute in 700 Metern Tiefe ein. Der Weg durch den Schacht ist versperrt, jetzt sucht man die Männer mit Sonden.'],
      body:`Hoy es el día diecisiete. Las últimas dos semanas fueron muy duras. Las sondas bajaban y bajaban, pero no encontraban a nadie. El jueves, una pasó de los 700 metros sin llegar al refugio. Mucha gente ya había perdido la esperanza. Las familias no.

Esta mañana, muy temprano, la sonda número ocho atraviesa la roca a 688 metros. Los técnicos notan golpes en el tubo. ¿Son ellos? Durante horas sacan el tubo de la montaña, metro a metro. Cuando por fin sale la punta, tiene manchas de pintura. Y trae un papel.

Es un mensaje escrito con letras rojas: «Estamos bien en el refugio los 33».

Por la tarde, el presidente Sebastián Piñera está en la mina y muestra el papel a las cámaras. En el campamento de las familias, la gente grita, llora y se abraza. Yo también lloro, y casi no puedo hablar por teléfono con la radio.

Más tarde bajan una cámara por el agujero. Las imágenes son malas, en blanco y negro y sin sonido, pero se ve a hombres vivos. Los 33 llevan diecisiete días en un refugio de cincuenta metros cuadrados, y ya casi no les queda comida.

Están vivos. Pero, ¿cómo vamos a sacarlos de ahí?`,
      q:[['Wer hatte nach zwei Wochen die Hoffnung nicht aufgegeben?', ['Die Familien', 'Die meisten Fachleute', 'Die Techniker an der Sonde'], 'Las familias no.', '¿Quién no había perdido la esperanza después de dos semanas?', ['Las familias', 'Casi todos los expertos', 'Los técnicos de la sonda']],
         ['Woran merkte man zuerst, dass die Sonde etwas erreicht hatte?', ['An Schlägen gegen das Rohr', 'An Farbe an der Spitze', 'An dem Zettel mit roter Schrift'], 'Los técnicos notan golpes en el tubo.', '¿Cómo se notó primero que la sonda había llegado a algo?', ['Por unos golpes en el tubo', 'Por la pintura en la punta', 'Por el papel con letras rojas']],
         ['Was ist nach der guten Nachricht das große Problem?', ['Wie man die Männer herausholt', 'Ob wirklich alle 33 noch leben', 'Wie man überhaupt Kontakt bekommt'], 'Pero, ¿cómo vamos a sacarlos de ahí?', 'Después de la buena noticia, ¿cuál es el gran problema?', ['Cómo sacar a los hombres', 'Si de verdad viven los 33', 'Cómo establecer contacto con ellos']]],
      keep:[['Las familias no.', 'Die Familien nicht.'], ['¿Son ellos?', 'Sind sie es?']],
      src:['Wikipedia (englisch), „2010 Copiapó mining accident“ (achte Bohrung, 688 Meter, Schutzraum, erste Bilder)', 'Diario Financiero, 19.8.2010 („Piñera confirma falla de sonda“)', 'Büro Sebastián Piñera, Mitteilung vom 22.8.2010', 'Diario de Cuyo, „17 días de desolación“ (Klopfen, Farbe, rote Schrift)'] },
    { title:'Campamento Esperanza', when:'18 sep 2010', date:'Campamento Esperanza, sábado 18 de septiembre de 2010',
      hook:'Arriba crece una pequeña ciudad, y abajo esperan 33 hombres.',
      recap:['El 22 de agosto, después de diecisiete días, una sonda llega al refugio. Los mineros envían un papel: «Estamos bien en el refugio los 33».',
        'Am 22. August, nach siebzehn Tagen, erreicht eine Sonde den Schutzraum. Die Bergleute schicken einen Zettel: „Uns 33 geht es gut im Schutzraum.“'],
      body:`Hoy es 18 de septiembre, la fiesta nacional, y este año es especial: Chile cumple doscientos años. En todo el país hay empanadas, música y cueca. Aquí la celebración es tranquila. El campamento es «zona seca», sin alcohol, y la idea de enviar un poco de vino a la mina se descartó.

El Campamento Esperanza ya parece un pueblo. Al principio, las familias dormían en sus autos. Después llegaron las carpas, y hoy hay cocina, policías, soldados y hasta una escuela para los niños. A María Segovia, la hermana mayor del minero Darío Segovia, todos la llaman aquí «la Alcaldesa». En el cerro hay 33 banderas, una por cada hombre: 32 chilenas y una boliviana, por Carlos Mamani.

Abajo la vida también cambió. Desde el contacto, todo baja por agujeros estrechos, dentro de unos tubos azules de metro y medio que aquí llaman «palomas»: agua, comida, medicinas y cartas. Cada viaje dura más o menos una hora.

Ahora sabemos cómo sobrevivieron los primeros diecisiete días. El jefe de turno, Luis Urzúa, organizó al grupo y repartió la poca comida que había: cada 48 horas, dos cucharadas de atún, medio vaso de leche y media galleta por persona. En promedio, cada hombre perdió ocho kilos.

Dos máquinas ya perforan un pozo de rescate: el Plan A y el Plan B. La tercera, el Plan C, está casi lista. A finales de agosto, el presidente dijo que los mineros estarían con nosotros para Navidad. ¿Será antes?`,
      q:[['Warum feiert man im Lager nur leise?', ['Im Lager gilt ein Alkoholverbot', 'Die Familien trauern um einen Toten', 'Die Regierung hat Feste verboten'], 'El campamento es «zona seca», sin alcohol', '¿Por qué la fiesta es tranquila en el campamento?', ['Es una zona sin alcohol', 'Las familias lloran a un muerto', 'El gobierno prohibió las fiestas']],
         ['Wie überlebten die Männer die ersten 17 Tage?', ['Urzúa teilte die wenigen Vorräte streng ein', 'Sie bekamen Essen durch die Sonde', 'Sie fanden tiefer im Berg ein Lager'], 'El jefe de turno, Luis Urzúa, organizó al grupo y repartió la poca comida que había', '¿Cómo sobrevivieron los primeros diecisiete días?', ['Urzúa repartió la poca comida con disciplina', 'Recibieron comida a través de la sonda', 'Encontraron un almacén de comida más abajo']],
         ['Was hatte der Präsident Ende August versprochen?', ['Die Rettung bis Weihnachten', 'Die Rettung bis zum Nationalfeiertag', 'Die Rettung innerhalb von zwei Wochen'], 'A finales de agosto, el presidente dijo que los mineros estarían con nosotros para Navidad.', '¿Qué prometió el presidente a finales de agosto?', ['El rescate para Navidad', 'El rescate para la fiesta nacional', 'El rescate en dos semanas']]],
      keep:[['El Campamento Esperanza ya parece un pueblo.', 'Das Campamento Esperanza sieht schon aus wie ein Dorf.'], ['Abajo la vida también cambió.', 'Auch unten hat sich das Leben verändert.']],
      src:['Wikipedia (englisch), „2010 Copiapó mining accident“ (Lager, Fahnen, palomas, Rationen, Plan A bis C)', 'Diario de Cuyo, 18.9.2010, „Chile celebra su Bicentenario“ (zona seca, kein Wein)', 'Cooperativa, 23.8.2010, „Así sobrevivieron los mineros atrapados bajo tierra en San José“', 'El Tiempo / El Mercurio (Urzúa teilt die Rationen ein); eju.tv (Piñera: zu Weihnachten zurück)'] },
    { title:'El Fénix', when:'11 oct 2010', date:'Mina San José, lunes 11 de octubre de 2010',
      hook:'Una de las tres máquinas está a punto de llegar.',
      recap:['Arriba, el Campamento Esperanza ya parece un pueblo. Abajo, los 33 reciben comida y cartas por las «palomas», mientras tres máquinas perforan un pozo de rescate.',
        'Oben ist das Campamento Esperanza schon fast ein Dorf. Unten bekommen die 33 Essen und Briefe über die „palomas“, während drei Maschinen einen Rettungsschacht bohren.'],
      body:`El sábado, a las ocho y cinco de la mañana, la máquina del Plan B por fin llegó a los mineros. Era el día 65. En el campamento la gente salió de las carpas, gritó y se abrazó. Hoy todavía se ven sonrisas por todas partes.

El Plan B empezó con un agujero pequeño y lo hizo cada vez más ancho. Ahora el pozo tiene más de 600 metros de largo y es lo bastante ancho para un hombre. Los técnicos solo ponen tubos de acero en la parte de arriba. Más abajo, la roca es firme.

Por este pozo va a viajar el Fénix 2, una cápsula de acero que construyó la Armada de Chile con ideas de la NASA. Dentro, un hombre va de pie, con oxígeno, un micrófono y un altavoz para hablar con la superficie. Cada viaje va a durar unos quince minutos.

Esta tarde vi la cápsula de cerca. Es blanca, azul y roja, como la bandera. Mide casi cuatro metros de alto, pero solo 54 centímetros de ancho. Cuesta creer que 33 hombres vayan a subir en ella.

El rescate empieza mañana por la noche. Según el plan, saldrán por grupos: primero los más hábiles, que pueden ayudar si hay problemas; después los más débiles; y al final los más fuertes. Pero, ¿quién va a ser el primero?`,
      q:[['Warum braucht der Schacht nur oben Stahlrohre?', ['Weiter unten ist das Gestein fest', 'Es gibt nicht genug Stahlrohre', 'Unten wären sie zu schwer für die Kapsel'], 'Más abajo, la roca es firme.', '¿Por qué solo hay tubos de acero en la parte de arriba?', ['Más abajo la roca es firme', 'No hay suficientes tubos de acero', 'Abajo serían demasiado pesados para la cápsula']],
         ['Warum sollen die Geschicktesten zuerst hinauf?', ['Sie können bei Problemen helfen', 'Sie sind die Leichtesten', 'Sie haben am längsten gewartet'], 'primero los más hábiles, que pueden ayudar si hay problemas', '¿Por qué suben primero los más hábiles?', ['Pueden ayudar si hay problemas', 'Son los que menos pesan', 'Son los que más tiempo esperaron']],
         ['Was macht die Fahrt in der Kapsel so beklemmend?', ['Sie ist nur 54 Zentimeter breit', 'Es gibt keine Verbindung nach oben', 'Die Fahrt dauert mehrere Stunden'], 'Mide casi cuatro metros de alto, pero solo 54 centímetros de ancho.', '¿Qué hace tan angustioso el viaje en la cápsula?', ['Solo mide 54 centímetros de ancho', 'No hay comunicación con la superficie', 'El viaje dura varias horas']]],
      keep:[['Más abajo, la roca es firme.', 'Weiter unten ist der Fels fest.'], ['Pero, ¿quién va a ser el primero?', 'Aber wer wird der Erste sein?']],
      src:['Wikipedia (englisch), „2010 Copiapó mining accident“ (Plan B am 9.10. um 8.05 Uhr, Verrohrung oben, Fahrzeit, Reihenfolge der Gruppen)', 'El Litoral, „Fénix, la cápsula metálica que izará a los mineros“ (ASMAR, NASA, Sauerstoff)', 'Redimin, „Cómo sacaron a los 33 mineros de San José por un pozo tan estrecho“ (Maße, Mikrofon und Lautsprecher)', 'Diario de Cuyo, 15.10.2010 (Farben der Fahne)'] },
    { title:'Uno por uno', when:'13 oct 2010', date:'Mina San José, 12 y 13 de octubre de 2010',
      hook:'La noche más larga del desierto: 33 viajes hacia la luz.',
      recap:['El Plan B llega a los mineros el 9 de octubre. La cápsula Fénix 2, de solo 54 centímetros de ancho, está lista para subirlos uno por uno.',
        'Plan B erreicht die Bergleute am 9. Oktober. Die Kapsel Fénix 2, nur 54 Zentimeter breit, ist bereit, sie einen nach dem anderen heraufzuholen.'],
      body:`Poco después de las once de la noche del martes empieza el rescate. Hace frío, pero nadie se va. Hay más de mil periodistas de todo el mundo, y millones de personas lo miran en directo. Primero baja un rescatista, Manuel González. Unos minutos después lo vemos en una pantalla, abajo, entre los mineros.

A las doce y diez, el Fénix vuelve a la superficie. Dentro está Florencio Ávalos, de 31 años, con gafas oscuras para proteger los ojos de la luz. Su hijo pequeño, Byron, llora y corre a abrazarlo. El presidente Piñera también lo abraza. Yo no puedo escribir; solo miro.

Después, la cápsula baja y sube, una y otra vez, toda la noche y todo el día. Cada vez que sale un minero, la gente grita: «¡Chi, chi, chi! ¡Le, le, le!». Sale Mario Sepúlveda, el segundo, que reparte abrazos y piedras de la mina como regalo. Sale Carlos Mamani, el boliviano. Salen el más joven, Jimmy Sánchez, de 19 años, y el mayor, Mario Gómez, de 63.

A las diez menos cinco de la noche sale el último: Luis Urzúa, el jefe de turno, de 54 años. Habla con el presidente y le entrega el turno, como al final de un día normal de trabajo. Han pasado 69 días.

Abajo, los rescatistas levantan un cartel: «Misión cumplida Chile». Mañana, por fin, voy a dormir en mi cama. Pero antes escribo una última frase en este cuaderno: «Están bien en la superficie los 33».`,
      q:[['Wie beendet Urzúa die 69 Tage?', ['Er übergibt dem Präsidenten die Schicht', 'Er hält eine Rede an die Presse', 'Er verschenkt Steine aus der Mine'], 'Habla con el presidente y le entrega el turno, como al final de un día normal de trabajo.', '¿Cómo termina Urzúa los 69 días?', ['Le entrega el turno al presidente', 'Da un largo discurso ante la prensa', 'Regala piedras de la mina']],
         ['Erinnerst du dich: Woran erinnert Camilas letzter Satz?', ['An den Zettel aus der Tiefe', 'An das Plakat der Retter', 'An die Worte des Präsidenten'], 'Estamos bien en el refugio los 33', '¿Te acuerdas? ¿Qué recuerda la última frase de Camila?', ['El papel que salió de la mina', 'El cartel de los rescatistas', 'Las palabras del presidente']],
         ['Wozu trägt Ávalos eine dunkle Brille?', ['Gegen das ungewohnte Licht', 'Gegen die Kameras der Presse', 'Gegen den Staub aus dem Schacht'], 'con gafas oscuras para proteger los ojos de la luz', '¿Para qué lleva Ávalos gafas oscuras?', ['Para protegerse de la luz', 'Para esconderse de las cámaras', 'Para protegerse del polvo del pozo']]],
      keep:[['Hace frío, pero nadie se va.', 'Es ist kalt, aber niemand geht.'], ['Han pasado 69 días.', '69 Tage sind vergangen.']],
      src:['Wikipedia (englisch), „2010 Copiapó mining accident“ (Uhrzeiten der Rettung, Banner „Misión cumplida Chile“)', 'El Litoral, Chronologie der Rettung (González, Ávalos und Byron, Sepúlveda)', 'RPP, „Minero Florencio Ávalos volvió a nacer“ (dunkle Brille, 15 Minuten)', 'Vanguardia, „Sebastián Piñera y el histórico rescate de los 33 mineros chilenos“ (Urzúa, 54)'] }
  ] },
// Paket 3 (24.101.0): 23-F, „Du entscheidest“. Fakten geprüft am 28.11.2026 an den Quellen je Teil; Stand nach der Freigabe der
// Geheimdokumente am 25.2.2026.
{ id:'transistores', title:'La noche de los transistores', topic:'Geschichte', level:'B2', form:'wahl',
  teaser:'23 de febrero de 1981: guardias civiles armados entran en el Congreso. ¿Qué habrías hecho tú?',
  intro:['El 23 de febrero de 1981, guardias civiles armados asaltan el Congreso de los Diputados en Madrid. Durante unas dieciocho horas, la joven democracia española depende de lo que deciden unas pocas personas.',
    'Am 23. Februar 1981 stürmen bewaffnete Guardias Civiles das spanische Parlament in Madrid. Etwa achtzehn Stunden lang hängt die junge Demokratie davon ab, was wenige Menschen entscheiden.'],
  real:'Keine erfundenen Figuren. Tejeros Ruf steht im Original, alles andere Gesagte sinngemäß.',
  cast:[['Antonio Tejero', 'Oberstleutnant der Guardia Civil, stürmt das Parlament', 1], ['Manuel Gutiérrez Mellado', 'General, stellvertretender Regierungschef', 1],
    ['Adolfo Suárez', 'scheidender Regierungschef', 1], ['Leopoldo Calvo-Sotelo', 'soll an diesem Tag Regierungschef werden', 1],
    ['Santiago Carrillo', 'Chef der Kommunisten', 2], ['Emilio Olabarrieta', 'Techniker der Cadena SER', 2], ['Jaime Milans del Bosch', 'Generalkapitän in Valencia', 2],
    ['José María García', 'Sportreporter, berichtet in der Nacht live', 3], ['Francisco Laína', 'leitet die Übergangsregierung', 3], ['Juan Carlos I', 'König', 3],
    ['Alfonso Armada', 'General, dem König nahe', 3]],
  words:[['diputado', 1], ['escaño', 1], ['guardia', 1], ['disparo', 1], ['golpe', 2], ['tanque', 2], ['emisora', 2], ['ocupar', 2], ['golpista', 3], ['mensaje', 4], ['rendirse', 4], ['manifestación', 5]],
  parts:[
    { title:'Las seis y veintitrés', when:'23 feb 1981', date:'Madrid, lunes 23 de febrero de 1981, por la tarde',
      body:`Es lunes por la tarde y el Congreso de los Diputados está lleno. Hace casi un mes que Adolfo Suárez anunció su dimisión como presidente del Gobierno, y hoy los diputados votan si Leopoldo Calvo-Sotelo será su sucesor. España vive tiempos difíciles: hay crisis económica, los atentados de ETA son constantes y en los cuarteles hay militares que no aceptan la democracia. Franco murió hace poco más de cinco años.

En el salón hay periodistas, fotógrafos y cámaras de Televisión Española. La radio retransmite la sesión en directo.

A las seis y veintitrés de la tarde se oyen ruidos en la puerta. Entra un teniente coronel de la Guardia Civil con una pistola en la mano: Antonio Tejero. Con él entran varios guardias con metralletas. En total, más de un centenar de guardias civiles ocupan el edificio. Tejero sube a la tribuna.

El vicepresidente del Gobierno, el general Manuel Gutiérrez Mellado, de 68 años, se levanta de su escaño y le ordena que se detenga. Los guardias intentan tirarlo al suelo. Entonces Tejero grita: «¡Quieto todo el mundo!». Y empiezan los disparos contra el techo.

Imagina que estás allí, en tu escaño. Las balas pasan por encima de tu cabeza, el ruido es terrible y no sabes qué va a pasar. ¿Qué haces: te tiras al suelo o te quedas sentado?`,
      q:[['Warum war die Lage in Spanien so angespannt?', ['Krise, ETA und putschbereite Militärs', 'Der König hatte kurz zuvor überraschend abgedankt', 'Franco war damals erst seit wenigen Wochen tot'], 'hay crisis económica, los atentados de ETA son constantes y en los cuarteles hay militares que no aceptan la democracia', '¿Por qué era tan tensa la situación en España?', ['Crisis, ETA y militares contra la democracia', 'El rey acababa de abdicar por sorpresa', 'Franco había muerto hacía solo unas semanas']],
         ['Wie reagiert der Vizepräsident auf Tejero?', ['Er befiehlt ihm, stehen zu bleiben', 'Er wirft sich als Erster zu Boden', 'Er versucht, durch eine Tür zu fliehen'], 'se levanta de su escaño y le ordena que se detenga', '¿Cómo reacciona el vicepresidente ante Tejero?', ['Le ordena que se detenga', 'Es el primero en tirarse al suelo', 'Intenta huir por una puerta']],
         ['Warum konnte der Überfall kaum verborgen bleiben?', ['Radio und Fernsehen waren im Saal', 'Ein Abgeordneter rief die Presse an', 'Tejero hatte Journalisten eingeladen'], 'En el salón hay periodistas, fotógrafos y cámaras de Televisión Española.', '¿Por qué era difícil ocultar el asalto?', ['Había radio y televisión en el salón', 'Un diputado llamó a la prensa', 'Tejero había invitado a periodistas']]],
      keep:[['Tejero sube a la tribuna.', 'Tejero steigt ans Rednerpult.'], ['Y empiezan los disparos contra el techo.', 'Und die Schüsse in die Decke beginnen.']],
      src:['Wikipedia (spanisch), „Golpe de Estado en España de 1981“ (18.23 Uhr, Abstimmung über Calvo-Sotelo)', 'Ara, „¡Quieto todo el mundo!: el 23-F, en 8 instantes“ (Gutiérrez Mellado, Schüsse, Ruf)', 'Fundación Juan March, Zeitungsarchiv 1981 (Radio überträgt die Abstimmung live)'] },
    { title:'Tres hombres sentados', when:'23 feb 1981', date:'Madrid y Valencia, lunes 23 de febrero de 1981, por la tarde',
      hook:'Lo que hicieron de verdad los diputados, y lo que pasa mientras tanto en Valencia.',
      recap:['Lunes 23 de febrero de 1981: mientras el Congreso vota al nuevo presidente del Gobierno, el teniente coronel Antonio Tejero entra con guardias civiles armados. Hay disparos contra el techo.',
        'Montag, 23. Februar 1981: Während das Parlament über den neuen Regierungschef abstimmt, dringt Oberstleutnant Antonio Tejero mit bewaffneten Guardias Civiles ein. Es fallen Schüsse in die Decke.'],
      body:`Casi todos hacen lo mismo: se tiran al suelo y se esconden detrás de los escaños. Solo tres hombres no lo hacen. Gutiérrez Mellado sigue de pie frente a los guardias, con los brazos en jarras. Adolfo Suárez, que se había levantado para ayudarlo, vuelve a sentarse en su escaño. Y el líder comunista Santiago Carrillo se queda sentado, inmóvil.

Pronto se sabe algo más: la radio sigue en el aire. Un técnico de la Cadena SER, Emilio Olabarrieta, ha dejado un micrófono abierto sin que los guardias lo noten, y muchos españoles oyen en directo los gritos y las metralletas. La cámara de Televisión Española apunta al techo, pero sigue grabando.

Un capitán anuncia a los diputados que pronto llegará una autoridad militar. Nadie sabe quién es.

Mientras tanto, en Valencia, el capitán general Jaime Milans del Bosch declara el estado de excepción, y decenas de tanques salen a las calles. Ya no hay duda: es un golpe de Estado. A las ocho menos cuarto, soldados ocupan también los estudios de Televisión Española en Madrid.

Ahora imagina que trabajas en una emisora de radio de Madrid. La televisión está ocupada, y nadie sabe si los soldados vendrán también a por vosotros. ¿Sigues contando lo que pasa o apagas los micrófonos?`,
      q:[['Wer blieb neben Gutiérrez Mellado aufrecht?', ['Suárez und der Kommunist Carrillo', 'Suárez und Calvo-Sotelo', 'Carrillo und der Präsident des Parlaments'], 'Y el líder comunista Santiago Carrillo se queda sentado, inmóvil.', '¿Quiénes no se tiraron al suelo, además de Gutiérrez Mellado?', ['Suárez y el comunista Carrillo', 'Suárez y Calvo-Sotelo', 'Carrillo y el presidente del Congreso']],
         ['Wie hörten viele Spanier die Schüsse live?', ['Ein Techniker ließ heimlich ein Mikrofon an', 'Das Fernsehen zeigte die Szene live', 'Ein Abgeordneter telefonierte mit dem Radio'], 'ha dejado un micrófono abierto sin que los guardias lo noten', '¿Cómo oyeron muchos españoles los disparos en directo?', ['Un técnico dejó un micrófono abierto', 'La televisión emitió la escena en directo', 'Un diputado llamó por teléfono a la radio']],
         ['Was machte klar, dass es um mehr als den Überfall ging?', ['Panzer und Ausnahmezustand in Valencia', 'Tejeros Rede an die Abgeordneten', 'Die Besetzung des Königspalasts'], 'Ya no hay duda: es un golpe de Estado.', '¿Qué dejó claro que era más que un asalto?', ['Los tanques y el estado de excepción en Valencia', 'El discurso que Tejero dio a los diputados en la tribuna', 'La ocupación del palacio del rey']]],
      keep:[['Solo tres hombres no lo hacen.', 'Nur drei Männer tun es nicht.'], ['Nadie sabe quién es.', 'Niemand weiß, wer das ist.']],
      src:['Ara, „¡Quieto todo el mundo!: el 23-F, en 8 instantes“ (die drei auf ihren Plätzen, SER und TVE)', 'The Objective, „23F: la improvisación que salvó a España“ und „Cien años de radio en España“ (Olabarrieta, offenes Mikrofon)', 'Wikipedia (spanisch), „Golpe de Estado en España de 1981“ (Valencia)', 'Diario de León, 25.2.2026 (TVE in Prado del Rey besetzt gegen 19.45 Uhr)'] },
    { title:'La noche de los transistores', when:'23 feb 1981', date:'España, noche del lunes 23 de febrero de 1981',
      hook:'Toda España con la radio pegada a la oreja, y un rey que tiene que decidir.',
      recap:['Casi todos los diputados se tiran al suelo; solo Gutiérrez Mellado, Suárez y Carrillo siguen en sus escaños. En Valencia salen los tanques, y en Madrid los soldados ocupan la televisión.',
        'Fast alle Abgeordneten werfen sich zu Boden; nur Gutiérrez Mellado, Suárez und Carrillo bleiben auf ihren Plätzen. In Valencia fahren Panzer auf, in Madrid besetzen Soldaten das Fernsehen.'],
      body:`Las radios siguen emitiendo. La Cadena SER, Radio Intercontinental y otras emisoras informan toda la noche, aunque los periodistas tienen miedo. A las diez y media, el periodista deportivo José María García se sube a una unidad móvil de la SER junto al Congreso y empieza a contar en directo lo que ve. En millones de casas nadie se acuesta: la gente escucha el transistor en la cocina, en el coche o en la cama. Por eso aquella noche se llama «la noche de los transistores». Dentro del Congreso, algunos diputados también tienen una pequeña radio y escuchan a escondidas lo que pasa fuera.

Como todo el Gobierno está secuestrado, los secretarios de Estado y los subsecretarios forman un gobierno provisional, dirigido por Francisco Laína, director de la Seguridad del Estado.

En el Palacio de la Zarzuela, el rey Juan Carlos pasa la noche al teléfono con los militares. Hacia las siete de la tarde ha decidido que el general Alfonso Armada, un hombre muy cercano a él, no entre en el palacio. A las diez y veinticinco envía un télex a todos los capitanes generales: quiere que se mantenga el orden constitucional. Pero los golpistas dicen que actúan en su nombre.

Ahora eres el rey. Un equipo de televisión puede venir a grabar un mensaje. Si hablas y los capitanes generales no te obedecen, lo pierdes todo. ¿Sales en televisión o esperas a saber quién está contigo?`,
      q:[['Warum heißt die Nacht „la noche de los transistores“?', ['Millionen verfolgten sie am Radio', 'Die Putschisten störten alle Sender', 'Das Militär beschlagnahmte die Radios'], 'En millones de casas nadie se acuesta: la gente escucha el transistor en la cocina, en el coche o en la cama.', '¿Por qué se llama «la noche de los transistores»?', ['Millones la siguieron por la radio', 'Los golpistas bloquearon las emisoras', 'Los militares requisaron las radios']],
         ['Welche Entscheidung des Königs fällt in Bezug auf Armada auf?', ['Er ließ ihn nicht in den Palast', 'Er machte ihn zum Chef der Übergangsregierung', 'Er schickte ihn zum Fernsehen'], 'Hacia las siete de la tarde ha decidido que el general Alfonso Armada, un hombre muy cercano a él, no entre en el palacio.', '¿Qué decide el rey sobre Armada?', ['Que no entre en el palacio', 'Que dirija el gobierno provisional', 'Que vaya a la televisión']],
         ['Warum genügte das Fernschreiben des Königs nicht?', ['Die Putschisten beriefen sich auf ihn', 'Es kam bei den Generälen zu spät an', 'Es trug keine Unterschrift'], 'Pero los golpistas dicen que actúan en su nombre.', '¿Por qué no bastaba el télex del rey?', ['Los golpistas decían actuar en su nombre', 'Llegó demasiado tarde a los capitanes generales', 'No llevaba firma']]],
      keep:[['Las radios siguen emitiendo.', 'Die Radiosender senden weiter.'], ['Pero los golpistas dicen que actúan en su nombre.', 'Aber die Putschisten sagen, sie handelten in seinem Namen.']],
      src:['The Objective, „Cien años de radio en España“ (die Sender der Nacht)', 'Fundación Juan March, Zeitungsarchiv 1981 („La noche de los transistores“: García um 22.30 Uhr, Radios im Saal)', 'Público, „¿Quién es quién en el 23-F?“ (Laína und die Kommission der Staatssekretäre)', 'El Español, 26.2.2026, nach den freigegebenen Dokumenten (Armada nicht in die Zarzuela, Fernschreiben um 22.25 Uhr)'] },
    { title:'La una y catorce', when:'24 feb 1981', date:'Madrid, madrugada del martes 24 de febrero de 1981',
      hook:'Un mensaje grabado en el palacio, y un general en el Congreso.',
      recap:['Durante la noche, toda España escucha la radio. El rey Juan Carlos pasa horas al teléfono con los militares, mientras los golpistas dicen que actúan en su nombre.',
        'In der Nacht hört ganz Spanien Radio. König Juan Carlos telefoniert stundenlang mit den Militärs, während die Putschisten behaupten, in seinem Namen zu handeln.'],
      body:`El rey decide hablar. A las once y media de la noche, un equipo de Televisión Española llega por fin a la Zarzuela. Graba el mensaje del rey, que lleva el uniforme de capitán general del Ejército, y una hora después sale del palacio con la cinta.

Mientras tanto, el general Alfonso Armada ha ido al Congreso. Habla a solas con Tejero y le propone una salida: un gobierno presidido por el propio Armada, con políticos de casi todos los partidos. Tejero la rechaza. En ese gobierno habría socialistas y comunistas, y él no ha asaltado el Congreso para eso.

A la una y catorce, el rey aparece en las pantallas. Dice que la Corona no tolerará a quienes quieran interrumpir por la fuerza el proceso democrático. Catorce minutos después, Armada sale del Congreso sin nada. Poco después, Milans del Bosch ordena que los tanques vuelvan a los cuarteles de Valencia.

Pero Tejero no se rinde. Dentro, los diputados siguen en sus escaños, cansados y en silencio. Llevan más de siete horas allí.

Imagina que eres uno de los guardias civiles del Congreso. Te dijeron que todo se hacía en nombre del rey, y acabas de oír lo contrario por la radio. ¿Te quedas con Tejero o te vas?`,
      q:[['Warum lehnte Tejero Armadas Vorschlag ab?', ['Es hätte Linke in der Regierung gegeben', 'Er wollte selbst Regierungschef werden', 'Er misstraute dem König und seinen Generälen'], 'En ese gobierno habría socialistas y comunistas, y él no ha asaltado el Congreso para eso.', '¿Por qué rechaza Tejero la propuesta de Armada?', ['Habría socialistas y comunistas', 'Quería ser él mismo presidente', 'No se fiaba del rey ni de sus generales']],
         ['Was verrät Armadas Vorschlag über seine Ziele?', ['Er wollte selbst die Regierung führen', 'Er wollte Tejero verhaften lassen', 'Er sprach im Namen der Abgeordneten'], 'un gobierno presidido por el propio Armada, con políticos de casi todos los partidos', '¿Qué revela la propuesta de Armada sobre sus planes?', ['Quería presidir él mismo el gobierno', 'Quería que detuvieran a Tejero', 'Hablaba en nombre de los diputados']],
         ['Was bewirkte die Fernsehansprache zuerst?', ['Milans holte die Panzer zurück', 'Tejero gab sofort auf', 'Die Abgeordneten kamen frei'], 'Poco después, Milans del Bosch ordena que los tanques vuelvan a los cuarteles de Valencia.', '¿Qué consiguió primero el mensaje del rey?', ['Milans retiró los tanques', 'Tejero se rindió enseguida', 'Los diputados quedaron libres']]],
      keep:[['El rey decide hablar.', 'Der König entscheidet sich zu sprechen.'], ['Pero Tejero no se rinde.', 'Aber Tejero gibt nicht auf.']],
      src:['El Independiente, 25.2.2026, nach dem „Sucinto relato“ des Cesid (TVE in der Zarzuela um 23.30 Uhr, Uniform)', 'Wikipedia (spanisch), „Golpe de Estado en España de 1981“ (Armada bei Tejero, „chapuza“; Botschaft um 1.14 Uhr)', 'Diari de Tarragona, „Guía para no perderse en los papeles del 23-F“ (Armada geht 14 Minuten später, Rückzug in Valencia)', 'ABC, 24.2.1981 (Wortlaut der Botschaft)'] },
    { title:'Las doce del mediodía', when:'24 feb 1981', date:'Madrid, 24 y 27 de febrero de 1981; 25 de febrero de 2026',
      hook:'Una mañana fría y, cuarenta y cinco años después, unos papeles.',
      recap:['A la una y catorce, el rey defiende la Constitución en televisión. Milans del Bosch retira los tanques de Valencia, pero Tejero sigue en el Congreso con sus guardias.',
        'Um 1.14 Uhr verteidigt der König im Fernsehen die Verfassung. Milans del Bosch zieht die Panzer aus Valencia ab, aber Tejero bleibt mit seinen Guardias im Parlament.'],
      body:`Por la mañana, muchos guardias deciden por su cuenta: salen del Congreso por una ventana y se entregan. Tejero se queda cada vez más solo. A las once y veinticinco firma su rendición sobre el capó de un todoterreno, junto al edificio; por eso se habla del «pacto del capó». Los guardias de rango más bajo no serán juzgados. Hacia las doce salen los diputados, cansados, a una mañana fría. Han pasado unas dieciocho horas.

Tres días después, el viernes 27 de febrero, un millón y medio de personas llenan las calles de Madrid bajo el lema «Por la libertad, la democracia y la Constitución». Hay manifestaciones en toda España.

Un año después empieza el juicio. Al final, Tejero, Milans del Bosch y Armada son condenados a treinta años de cárcel.

El 25 de febrero de 2026, cuarenta y cinco años después, el Gobierno publica los documentos secretos del golpe. Confirman en lo esencial lo que ya se sabía. Ese mismo día muere Antonio Tejero, a los 93 años.

Ahora conoces el final. Pero piensa en aquella noche, cuando nadie sabía cómo iba a terminar. ¿Qué habrías hecho tú?`,
      q:[['Wie brach die Besetzung zusammen?', ['Viele Guardias gingen von sich aus', 'Soldaten stürmten das Parlament', 'Der König verhandelte mit Tejero'], 'Por la mañana, muchos guardias deciden por su cuenta: salen del Congreso por una ventana y se entregan.', '¿Cómo terminó la ocupación?', ['Muchos guardias se fueron por su cuenta', 'Unos soldados asaltaron el Congreso', 'El rey negoció con Tejero']],
         ['Was regelte der „pacto del capó“ für die einfachen Guardias?', ['Sie wurden nicht angeklagt', 'Sie bekamen dreißig Jahre Haft', 'Sie wurden aus dem Dienst entlassen'], 'Los guardias de rango más bajo no serán juzgados.', '¿Qué decidía el «pacto del capó» para los guardias de rango bajo?', ['No serían juzgados', 'Tendrían treinta años de cárcel', 'Perderían su puesto']],
         ['Was ergaben die Geheimdokumente von 2026?', ['Im Kern nichts Neues', 'Der König war eingeweiht', 'Armada war unschuldig'], 'Confirman en lo esencial lo que ya se sabía.', '¿Qué mostraron los documentos secretos en 2026?', ['Nada esencialmente nuevo', 'Que el rey estaba al tanto', 'Que Armada era inocente']]],
      keep:[['Tejero se queda cada vez más solo.', 'Tejero ist immer mehr allein.'], ['Han pasado unas dieciocho horas.', 'Etwa achtzehn Stunden sind vergangen.']],
      src:['Ara, „¡Quieto todo el mundo!“ (Guardias gehen am Morgen durchs Fenster); Economist & Jurist, „1982: los responsables del 23-F responden ante la Justicia“ (Pakt auf der Motorhaube)', 'Wikipedia (spanisch), „Golpe de Estado en España de 1981“ (11.25 Uhr, Urteile)', 'BOE, 19.2.2026, Ort der demokratischen Erinnerung (Demonstrationen vom 27.2.1981)', 'Ara, 25.2.2026 (Freigabe der Dokumente, Tod Tejeros)'] }
  ] },
// Paket 4 (24.102.0): Fall Grimaldos, „Ein Gegenstand erzählt“ (die Akte). Fakten geprüft am 28.11.2026 an den Quellen je Teil.
{ id:'cuenca', title:'El crimen de Cuenca', topic:'Geschichte', level:'B2', form:'ding',
  teaser:'Agosto de 1910: un pastor de La Mancha vende sus ovejas y no vuelve.',
  intro:['En agosto de 1910, un pastor desaparece cerca de Tresjuncos, en la provincia de Cuenca. Su familia acude al juzgado de Belmonte, y empieza un caso que nadie en la comarca olvidará.',
    'Im August 1910 verschwindet bei Tresjuncos in der Provinz Cuenca ein Schäfer. Seine Familie geht zum Gericht in Belmonte, und es beginnt ein Fall, den in der Gegend niemand vergessen wird.'],
  real:'Wer erzählt, ist erfunden. Personen, Orte, Daten und Urteile sind belegt; was Beteiligte sagten, steht sinngemäß da.',
  cast:[['José María Grimaldos', '„el Cepa“, Schäfer aus Tresjuncos', 1], ['León Sánchez', 'Vorarbeiter auf dem Gut, aus Osa de la Vega', 1], ['Gregorio Valero', 'Wächter auf dem Gut, aus Osa de la Vega', 1],
    ['Emilio Isasa Echenique', 'neuer Richter in Belmonte', 2], ['Galo Ponte', 'Minister', 4], ['Lola Salvador', 'Autorin', 5], ['Pilar Miró', 'Filmregisseurin', 5]],
  words:[['expediente', 1], ['juzgado', 1], ['denuncia', 1], ['acusar', 1], ['prueba', 1], ['archivar', 1], ['detención', 2], ['confesar', 2], ['culpable', 2], ['jurado', 3], ['indulto', 3], ['inocente', 4]],
  parts:[
    { title:'Una denuncia', when:'1910–1911', date:'Juzgado de Belmonte (Cuenca), 1910 y 1911',
      body:`Nazco en 1910, en el juzgado de Belmonte, un pueblo de la provincia de Cuenca. Soy un expediente: unas hojas de papel dentro de una carpeta, con un número en la tapa. Todo lo que sé es lo que escriben en mí.

Mi primera hoja es una denuncia. Un pastor de Tresjuncos, José María Grimaldos López, de 28 años, ha desaparecido. Lo llaman «el Cepa». El 20 de agosto vendió sus ovejas, fue a bañarse a la laguna de La Celadilla y no volvió.

Su familia acusa a dos hombres de Osa de la Vega, un pueblo cercano: León Sánchez, el mayoral de la finca donde trabajaba el Cepa, y Gregorio Valero, el guarda. Dicen que lo mataron para quedarse con el dinero de las ovejas.

Los dos hombres son detenidos. Pero no hay cuerpo, no hay testigos y no hay pruebas. El juez los deja libres.

En mis hojas se van acumulando declaraciones, sellos y firmas. Luego, nada. En septiembre de 1911 el caso se archiva, y a mí me guardan en una estantería, entre otros expedientes que ya nadie lee.

Desde allí oigo poco. Pero algo oigo. En Tresjuncos la gente sigue hablando, y la familia del Cepa no se rinde. En los pueblos pequeños, una sospecha no se archiva tan fácilmente como un papel.

¿Me abrirá alguien otra vez?`,
      q:[['Warum verdächtigt die Familie gerade diese beiden Männer?', ['Sie wollten angeblich das Geld der Schafe', 'Sie hatten mit dem Cepa Streit um eine Frau', 'Ein Zeuge hatte sie an der Lagune gesehen'], 'Dicen que lo mataron para quedarse con el dinero de las ovejas.', '¿Por qué sospecha la familia de esos dos hombres?', ['Querrían el dinero de las ovejas', 'Tenían problemas con el Cepa por una mujer', 'Un testigo los vio en la laguna']],
         ['Was meint die Akte mit „una sospecha no se archiva“?', ['Im Dorf bleibt der Verdacht auch ohne Verfahren', 'Das Gericht öffnet den Fall bald wieder', 'Die Familie hat neue Beweise gefunden'], 'En los pueblos pequeños, una sospecha no se archiva tan fácilmente como un papel.', '¿Qué quiere decir el expediente con «una sospecha no se archiva»?', ['En el pueblo la sospecha sigue sin juicio', 'El juzgado pronto abrirá otra vez el caso', 'La familia ha encontrado nuevas pruebas']],
         ['Was fehlte 1911 für eine Anklage?', ['Leiche, Zeugen und Beweise', 'Ein Geständnis der beiden Männer', 'Eine Anzeige der Familie'], 'Pero no hay cuerpo, no hay testigos y no hay pruebas.', '¿Qué faltaba en 1911 para un juicio?', ['Cuerpo, testigos y pruebas', 'Una confesión de los dos hombres', 'Una denuncia de la familia']]],
      keep:[['Todo lo que sé es lo que escriben en mí.', 'Alles, was ich weiß, ist das, was man in mich hineinschreibt.'], ['El juez los deja libres.', 'Der Richter lässt sie frei.']],
      src:['Wikipedia (spanisch), „Crimen de Cuenca“ (Verschwinden am 20.8.1910, Anzeige in Belmonte, Einstellung im September 1911)', 'SensaCine, „Qué fue de Gregorio Valero y León Sánchez…“ (Verdacht wegen des Geldes für die Schafe)'] },
    { title:'Un juez nuevo', when:'1913', date:'Belmonte, 1913',
      hook:'Dos años en una estantería, y entonces llega alguien nuevo al juzgado.',
      recap:['En 1910 desaparece el pastor José María Grimaldos, «el Cepa». Su familia acusa a dos hombres de Osa de la Vega, pero no hay pruebas, y en 1911 el caso se archiva.',
        '1910 verschwindet der Schäfer José María Grimaldos, „el Cepa“. Seine Familie beschuldigt zwei Männer aus Osa de la Vega, aber es gibt keine Beweise, und 1911 wird der Fall eingestellt.'],
      body:`En 1913 me sacan del polvo. Ha llegado a Belmonte un juez nuevo, Emilio Isasa Echenique, y la familia del Cepa vuelve a insistir. El juez me lee entero, hoja por hoja. Después firma dos órdenes de detención: otra vez León Sánchez y Gregorio Valero.

La Guardia Civil se los lleva. Durante días están en el cuartel. Lo que ocurre allí no lo escribe nadie en mis hojas. Años más tarde se sabrá: los torturan para que confiesen y para que digan dónde está el cuerpo.

Y confiesan. Las declaraciones llegan a mí con letra limpia y ordenada, como si fueran verdad. Cada uno dice que el culpable es el otro. Sobre el cuerpo cuentan una historia, luego otra, luego otra distinta. Lo buscan donde ellos dicen, y no lo encuentran nunca.

A mí eso no me preocupa. Yo no busco cuerpos: yo guardo papeles. Y mis papeles dicen que hay un crimen y dos culpables.

El 11 de noviembre de 1913 me añaden una hoja especial: un certificado de defunción. Según ese papel, José María Grimaldos murió el 21 de agosto de 1910, asesinado por los dos hombres.

Ahora soy más grueso, más serio y más importante. Algún día me llevarán a Cuenca, ante un tribunal de verdad.`,
      q:[['Warum sind die Geständnisse nichts wert?', ['Sie wurden durch Folter erzwungen', 'Die Männer widerriefen sie vor Gericht', 'Ein Dolmetscher übersetzte sie falsch'], 'los torturan para que confiesen y para que digan dónde está el cuerpo', '¿Por qué no valen nada las confesiones?', ['Las consiguieron con torturas', 'Los hombres se retractaron ante el juez', 'Un intérprete las tradujo mal']],
         ['Was hätte den Richter stutzig machen müssen?', ['Die Leiche wurde nie gefunden', 'Beide gestanden genau dasselbe', 'Die Familie zog die Anzeige zurück'], 'Lo buscan donde ellos dicen, y no lo encuentran nunca.', '¿Qué debería haber hecho dudar al juez?', ['Nunca encontraron el cuerpo', 'Los dos confesaron exactamente lo mismo', 'La familia retiró la denuncia']],
         ['Was ist das Tückische an den sauber geschriebenen Aussagen?', ['Sie wirken glaubwürdig, sind es aber nicht', 'Ein Schreiber hatte sie frei erfunden', 'Sie passten genau zueinander'], 'Las declaraciones llegan a mí con letra limpia y ordenada, como si fueran verdad.', '¿Qué tienen de engañoso las declaraciones tan limpias?', ['Parecen verdad, pero no lo son', 'Un escribiente se las inventó', 'Coincidían en todo']]],
      keep:[['Y confiesan.', 'Und sie gestehen.'], ['Yo no busco cuerpos: yo guardo papeles.', 'Ich suche keine Leichen: Ich bewahre Papiere auf.']],
      src:['Wikipedia (spanisch), „Crimen de Cuenca“ (Wiederaufnahme 1913, Richter Isasa, Folter, Geständnisse, Totenschein vom 11.11.1913)'] },
    { title:'El juicio', when:'1918–1925', date:'Audiencia Provincial de Cuenca, 1918',
      hook:'Cinco años después, el expediente viaja a Cuenca.',
      recap:['En 1913, un juez nuevo reabre el caso. León Sánchez y Gregorio Valero confiesan tras días en el cuartel de la Guardia Civil, y el Cepa es declarado muerto.',
        '1913 rollt ein neuer Richter den Fall wieder auf. León Sánchez und Gregorio Valero gestehen nach Tagen in der Kaserne der Guardia Civil, und el Cepa wird für tot erklärt.'],
      body:`En 1918 me ponen sobre una mesa larga, en la Audiencia Provincial de Cuenca. Delante hay un jurado popular: hombres de la provincia que tienen que decidir si dos vecinos son asesinos.

El juicio dura unas siete horas. En la sala se leen mis hojas: la denuncia, las confesiones, el certificado de defunción. Los abogados de los acusados casi no discuten si son culpables. Lo que intentan, sobre todo, es salvarlos del garrote, la pena de muerte.

El jurado delibera solo media hora. Culpables. León Sánchez y Gregorio Valero son condenados a dieciocho años de cárcel. Valero va a la prisión de San Miguel de los Reyes, en Valencia; Sánchez, a la de Cartagena.

Después vuelvo a una estantería, esta vez en Cuenca. Pasan los años. A veces llegan papeles nuevos y me los añaden al final: traslados, informes de la cárcel, peticiones de las familias.

En 1925 llegan dos indultos. El 4 de julio de 1925, después de doce años y dos meses presos, los dos hombres salen libres. Pero en mis hojas siguen siendo asesinos, y en sus pueblos también. Les cuesta encontrar trabajo, y mucha gente no quiere saber nada de ellos.

Yo creía que mi historia había terminado. Me equivocaba.`,
      q:[['Worauf zielten die Verteidiger vor allem?', ['Die Todesstrafe abzuwenden', 'Einen Freispruch, weil die Leiche fehlte', 'Die Folter in der Kaserne aufzudecken'], 'Lo que intentan, sobre todo, es salvarlos del garrote, la pena de muerte.', '¿Qué buscaban sobre todo los abogados?', ['Evitar la pena de muerte', 'La absolución, porque no había cuerpo', 'Denunciar las torturas del cuartel']],
         ['Was zeigt die kurze Beratung der Jury?', ['An der Schuld zweifelte kaum jemand', 'Die Jury hatte die Akte nicht gelesen', 'Die Jury wollte die Sache vertagen'], 'El jurado delibera solo media hora.', '¿Qué muestra que el jurado deliberara tan poco?', ['Casi nadie dudaba de la culpa', 'El jurado no había leído el expediente', 'El jurado quería aplazar el caso']],
         ['Was änderte die Begnadigung von 1925 nicht?', ['Sie galten weiter als Mörder', 'Sie mussten zurück ins Gefängnis', 'Sie verloren ihr Land und ihr Haus'], 'Pero en mis hojas siguen siendo asesinos, y en sus pueblos también.', '¿Qué no cambió con el indulto de 1925?', ['Seguían siendo asesinos para todos', 'Tuvieron que volver a la cárcel', 'Perdieron sus tierras y su casa']]],
      keep:[['Culpables.', 'Schuldig.'], ['Me equivocaba.', 'Ich irrte mich.']],
      src:['Wikipedia (spanisch), „Crimen de Cuenca“ (Prozess 1918, Gefängnisse, Begnadigung am 4.7.1925)', 'SensaCine, „Qué fue de Gregorio Valero y León Sánchez…“ (Geschworene, 18 Jahre)'] },
    { title:'Una carta de Mira', when:'1926–1935', date:'Tresjuncos y Madrid, 1926',
      hook:'Una carta llega a la parroquia de Tresjuncos.',
      recap:['En 1918, un jurado declara culpables a León Sánchez y Gregorio Valero, que pasan doce años en la cárcel. En 1925 salen libres, pero para todos siguen siendo asesinos.',
        '1918 erklärt eine Jury León Sánchez und Gregorio Valero für schuldig, sie sitzen zwölf Jahre im Gefängnis. 1925 kommen sie frei, aber für alle bleiben sie Mörder.'],
      body:`El 8 de febrero de 1926, el cura de Tresjuncos recibe una carta del cura de Mira, un pueblo a más de cien kilómetros. Le pide una partida de bautismo, porque alguien quiere casarse. El novio se llama José María Grimaldos López.

El cura de Tresjuncos esconde la carta. Pero poco después el propio Cepa aparece en el pueblo, vivo, dieciséis años mayor. El juez de Belmonte ordena detenerlo. Cuando le preguntan, cuenta que en 1910 llevaba el dinero de las ovejas en los bolsillos, tuvo un presentimiento y se marchó. Dice que nunca oyó hablar del juicio.

De repente, todas mis hojas mienten. El ministro Galo Ponte pide que se revise el caso. El 10 de julio de 1926, el Tribunal Supremo anula la sentencia de 1918, declara inocentes a León Sánchez y Gregorio Valero y anula también el certificado de defunción. El Estado tendrá que indemnizarlos.

Me miro y no me reconozco. Tengo dos confesiones de un crimen que nunca existió y el certificado de defunción de un hombre vivo que quiere casarse.

En 1935, el Estado da a los dos hombres una pensión de 3.000 pesetas al año. Se van a Madrid y trabajan como guardas en el parque del Retiro. Ese mismo año se juzga en Cuenca a guardias civiles, al secretario del juzgado y a los médicos forenses del caso. Todos salen absueltos.`,
      q:[['Wie kam ans Licht, dass der Cepa lebte?', ['Durch die Bitte um seine Taufurkunde', 'Durch eine Zeitungsmeldung aus Mira', 'Durch das Geständnis eines Gendarmen'], 'Le pide una partida de bautismo, porque alguien quiere casarse.', '¿Cómo se supo que el Cepa estaba vivo?', ['Por la petición de su partida de bautismo', 'Por una noticia en un periódico de Mira', 'Por la confesión de un guardia civil']],
         ['Wie verhielt sich der Pfarrer von Tresjuncos?', ['Er versteckte den Brief', 'Er ging sofort zum Richter', 'Er stellte die Urkunde einfach aus'], 'El cura de Tresjuncos esconde la carta.', '¿Qué hizo el cura de Tresjuncos?', ['Escondió la carta', 'Fue enseguida al juez', 'Envió la partida sin más']],
         ['Wer wurde für das Unrecht zur Rechenschaft gezogen?', ['Niemand, alle wurden freigesprochen', 'Die Guardias Civiles, die gefoltert hatten', 'Der Richter, der die Haftbefehle unterschrieb'], 'Todos salen absueltos.', '¿Quién pagó por la injusticia?', ['Nadie, todos fueron absueltos', 'Los guardias civiles que torturaron', 'El juez que firmó las detenciones']]],
      keep:[['De repente, todas mis hojas mienten.', 'Plötzlich lügen alle meine Blätter.'], ['Me miro y no me reconozco.', 'Ich sehe mich an und erkenne mich nicht wieder.']],
      src:['Wikipedia (spanisch), „Crimen de Cuenca“ (Brief vom 8.2.1926, Urteil des Supremo vom 10.7.1926, Rente 1935, Prozess gegen die Beamten 1935)', 'eldiario.es, „El crimen de Cuenca, vigente cuarenta años después de su secuestro“ (Mira, gut hundert Kilometer von Tresjuncos)'] },
    { title:'Una película', when:'1979–1981', date:'Cuenca y Madrid, 1979 a 1981',
      hook:'Más de cincuenta años después, alguien quiere contar la historia con una cámara.',
      recap:['En 1926 se sabe la verdad sobre el Cepa. El Tribunal Supremo declara inocentes a León Sánchez y Gregorio Valero y anula el certificado de defunción.',
        '1926 kommt die Wahrheit über el Cepa ans Licht. Das Oberste Gericht erklärt León Sánchez und Gregorio Valero für unschuldig und hebt den Totenschein auf.'],
      body:`Pasan más de cincuenta años. Franco muere en 1975, y España empieza a vivir en democracia. Una escritora, Lola Salvador, escribe un libro sobre mi historia, y la directora de cine Pilar Miró decide hacer una película con él.

En el verano de 1979 ruedan en los mismos lugares donde empezó todo: Osa de la Vega, Tresjuncos, Belmonte, la laguna de La Celadilla. Por fin se cuenta lo que nunca se escribió en mis hojas: las torturas en el cuartel.

La película se llama «El crimen de Cuenca», y también hace historia. El Ministerio de Cultura no deja estrenarla. La jurisdicción militar la secuestra y procesa a Pilar Miró por injurias a la Guardia Civil. En febrero de 1980 la película se presenta en el Festival de Berlín, pero en España nadie puede verla.

Pilar Miró es la última persona civil juzgada por un tribunal militar en España. Al final, el Tribunal Supremo la absuelve, y en agosto de 1981 la película se estrena por fin en los cines. Es la única película prohibida en la España democrática.

Yo sigo en un archivo, con mis hojas amarillas. Todo lo que hay en mí está bien escrito, firmado y sellado. Y casi nada es verdad.`,
      q:[['Was zeigte der Film, das nie in der Akte stand?', ['Die Folter in der Kaserne', 'Den Brief aus Mira', 'Das spätere Leben des Cepa'], 'Por fin se cuenta lo que nunca se escribió en mis hojas: las torturas en el cuartel.', '¿Qué contó la película que nunca estuvo en el expediente?', ['Las torturas en el cuartel', 'La carta que llegó de Mira', 'La vida posterior del Cepa']],
         ['Was zeigt der Prozess gegen Pilar Miró über die junge Demokratie?', ['Ein Militärgericht verfolgte noch Zivilisten', 'Franco ließ den Film persönlich verbieten', 'Der Film durfte in Spanien nie laufen'], 'Pilar Miró es la última persona civil juzgada por un tribunal militar en España.', '¿Qué muestra el juicio a Pilar Miró sobre la joven democracia?', ['Un tribunal militar aún juzgaba a civiles', 'Franco prohibió la película en persona', 'La película nunca se pudo ver en España']],
         ['Was ist die Pointe des letzten Satzes?', ['Ordentlich beurkundet heißt nicht wahr', 'Die Akte wurde später gefälscht', 'Die Akte ist inzwischen verloren'], 'Y casi nada es verdad.', '¿Qué quiere decir la última frase?', ['Bien firmado y sellado no significa verdadero', 'El expediente se falsificó años después', 'El expediente se ha perdido en el archivo']]],
      keep:[['Pasan más de cincuenta años.', 'Mehr als fünfzig Jahre vergehen.'], ['Y casi nada es verdad.', 'Und fast nichts davon ist wahr.']],
      src:['Wikipedia (spanisch), „Crimen de Cuenca“ (Buch und Drehbuch von Lola Salvador, Verbot, Militärjustiz)', 'eldiario.es (Dreh im Sommer 1979 an den Originalschauplätzen)', 'Economist & Jurist, „Inicia el juicio contra Pilar Miró…“ (15.4.1980, letzte Zivilistin vor einem Militärgericht, Freispruch)', 'SensaCine (Drehorte; einziger verbotener Film der Demokratie; Kinostart 17.8.1981)'] }
  ] },
// Paket 5 (24.103.0): Bürgerkrieg, „Ermittlung“. Familie erfunden; Ereignisse, Archive, Gesetze und Zahlen geprüft am 28.11.2026
// an den Quellen je Teil.
{ id:'guerracasa', title:'La guerra en casa', topic:'Geschichte', level:'B2', form:'spuren',
  teaser:'Una caja de zapatos, dos fotos de 1938 y una familia que nunca habló de la guerra.',
  intro:['Cuando muere su abuela, Lucía encuentra en un armario de Zaragoza una caja con fotos y cartas de la Guerra Civil. En su familia nadie habló nunca de aquellos años, y ella decide preguntar.',
    'Als ihre Großmutter stirbt, findet Lucía in einem Schrank in Zaragoza eine Schachtel mit Fotos und Briefen aus dem Bürgerkrieg. In ihrer Familie hat nie jemand über diese Jahre gesprochen, und sie beschließt nachzufragen.'],
  real:'Lucía und ihre Familie sind erfunden. Belegt sind die Ereignisse, die Archive, die Gesetze und die Zahlen.',
  cast:[['Lucía', 'erfunden: erzählt, lebt in Zaragoza', 1], ['Carmen', 'erfunden: ihre Großmutter', 1], ['Julián', 'erfunden: Carmens Vater, Lucías Urgroßvater', 1],
    ['Tomás', 'erfunden: Juliáns jüngerer Bruder', 1], ['Asunción', 'erfunden: Nachbarin im Dorf', 5]],
  words:[['guerra', 1], ['bando', 1], ['uniforme', 1], ['frente', 2], ['archivo', 2], ['soldado', 2], ['batalla', 3], ['censura', 3], ['prisionero', 4], ['batallón', 4], ['silencio', 5], ['amnistía', 5]],
  parts:[
    { title:'Una caja', when:'2025', date:'Zaragoza, octubre de 2025',
      body:`Mi abuela Carmen murió en septiembre, a los noventa y cinco años. Esta semana, mientras vaciamos su piso de Zaragoza, encuentro en el fondo de un armario una caja de zapatos atada con una cinta. Dentro hay cartas amarillas, una medalla y dos fotos pequeñas.

En la primera foto hay un chico muy joven con uniforme y gorra. En la segunda, otro chico, un poco mayor, también de uniforme. Pero los uniformes no son iguales. Detrás de cada foto, alguien ha escrito a lápiz un nombre y un año: «Tomás, 1938» y «Julián, 1938».

Julián era el padre de mi abuela, mi bisabuelo. Murió antes de que yo naciera. De Tomás no sé nada.

Llamo a mi padre y le pregunto quién era Tomás. Se queda callado un momento.

—Un hermano del abuelo Julián. Vivía en el pueblo. En casa no se hablaba de la guerra, Lucía. Nunca.

Esa noche leo sobre aquellos años. La Guerra Civil empezó en julio de 1936, con un golpe militar contra el Gobierno de la República. España quedó partida en dos. Zaragoza cayó en manos de los sublevados el 19 de julio. Muchos pueblos del este de Aragón, como el de mi familia, quedaron al principio en la zona republicana.

Miro otra vez las dos fotos. Dos hermanos, dos uniformes distintos, el mismo año. ¿En qué bando estaba cada uno?`,
      q:[['Wie war Aragón im Juli 1936 geteilt?', ['Zaragoza aufständisch, der Osten republikanisch', 'Ganz Aragón stand in den ersten Monaten zur Republik', 'Zaragoza republikanisch, die Dörfer ringsum bei Franco'], 'Muchos pueblos del este de Aragón, como el de mi familia, quedaron al principio en la zona republicana.', '¿Cómo quedó dividido Aragón en julio de 1936?', ['Zaragoza sublevada, el este republicano', 'Todo Aragón quedó al principio con la República', 'Zaragoza con la República, los pueblos con Franco']],
         ['Wie begann der Bürgerkrieg?', ['Mit einem Militärputsch gegen die Republik', 'Mit einer Revolution gegen den spanischen König', 'Mit einem Angriff aus dem Ausland'], 'La Guerra Civil empezó en julio de 1936, con un golpe militar contra el Gobierno de la República.', '¿Cómo empezó la Guerra Civil?', ['Con un golpe militar contra la República', 'Con una revolución contra el rey de España', 'Con un ataque desde el extranjero']],
         ['Was verrät die Antwort des Vaters?', ['Man schwieg über den Krieg', 'Er kennt Tomás selbst nicht', 'Er will die Fotos nicht sehen'], 'En casa no se hablaba de la guerra, Lucía.', '¿Qué revela la respuesta del padre?', ['Se callaba la guerra', 'Él tampoco conoce a Tomás', 'No quiere ver las fotos']]],
      keep:[['De Tomás no sé nada.', 'Über Tomás weiß ich nichts.'], ['España quedó partida en dos.', 'Spanien war in zwei Teile gespalten.']],
      src:['Wikipedia (englisch), „Aragon front“ (Zaragoza am 19.7.1936 in der Hand der Aufständischen, Ostaragonien republikanisch)', 'Público, „80 años del Consejo de Aragón“ (die Front bricht im März 1938 zusammen)'] },
    { title:'Salamanca', when:'2025', date:'Salamanca, noviembre de 2025',
      hook:'Un archivo en Salamanca guarda papeles reunidos con otro fin.',
      recap:['Al vaciar el piso de su abuela en Zaragoza, Lucía encuentra dos fotos de 1938: su bisabuelo Julián y su hermano Tomás, con uniformes distintos. En su familia nunca se habló de la guerra.',
        'Beim Ausräumen der Wohnung ihrer Großmutter in Zaragoza findet Lucía zwei Fotos von 1938: ihr Urgroßvater Julián und sein Bruder Tomás, in verschiedenen Uniformen. In ihrer Familie wurde nie über den Krieg gesprochen.'],
      body:`En noviembre viajo a Salamanca, al Centro Documental de la Memoria Histórica. La archivera me explica algo que no sabía: muchos de estos papeles los reunió el bando de Franco a partir de 1938 para perseguir a sus enemigos. Hoy sirven para lo contrario, para que las familias sepan qué pasó.

Pido al archivo todo lo que haya sobre Tomás. Dos días después me traen una lista de soldados del Ejército Popular de la República. Allí está: Tomás, nacido en 1920, llamado a filas en la primavera de 1938, con diecisiete años.

—La quinta del biberón —dice la archivera—. Así los llamaban, porque eran casi niños.

La República, que estaba perdiendo la guerra, movilizó en 1938 a los chicos nacidos en 1920. Fueron unos veintisiete mil.

En el hotel leo otra carta de la caja. Es de Julián a su madre, de abril de 1938. Por fin puede escribirle: las tropas de Franco acaban de ocupar el pueblo, y ya no hay un frente entre los dos. Cuenta que en julio de 1936 estaba en Zaragoza, de aprendiz en una panadería, y que allí lo llamaron al ejército. Al final añade una frase: «Me dicen que Tomás se ha ido con los republicanos que se retiraban a Cataluña».

Ninguno de los dos eligió su bando. Lo decidió el lugar donde estaba cada uno.`,
      q:[['Welche Ironie steckt in den Akten von Salamanca?', ['Zur Verfolgung gesammelt, heute zur Aufklärung genutzt', 'Die Republik legte sie an, Franco vernichtete sie', 'Sie wurden erst vor Kurzem gefunden'], 'Hoy sirven para lo contrario, para que las familias sepan qué pasó.', '¿Qué tienen de irónico los papeles de Salamanca?', ['Se reunieron para perseguir y hoy sirven para saber', 'La República los reunió y Franco los destruyó', 'Se encontraron hace muy poco']],
         ['Warum zog die Republik 1938 schon 17-Jährige ein?', ['Sie war dabei, den Krieg zu verlieren', 'Die Jungen meldeten sich freiwillig', 'Ein neues Gesetz senkte das Mindestalter für alle'], 'La República, que estaba perdiendo la guerra, movilizó en 1938 a los chicos nacidos en 1920.', '¿Por qué llamó la República a chicos de diecisiete años en 1938?', ['Estaba perdiendo la guerra', 'Los chicos se presentaron voluntarios', 'Una nueva ley bajó la edad mínima para todos']],
         ['Was entschied, auf welcher Seite die Brüder kämpften?', ['Wo jeder bei Kriegsbeginn war', 'Ihre politische Überzeugung', 'Der Wunsch ihrer Mutter'], 'Lo decidió el lugar donde estaba cada uno.', '¿Qué decidió en qué bando luchaba cada hermano?', ['Dónde estaba cada uno', 'Sus ideas políticas', 'Lo que quería su madre']]],
      keep:[['Fueron unos veintisiete mil.', 'Es waren etwa siebenundzwanzigtausend.'], ['Ninguno de los dos eligió su bando.', 'Keiner der beiden hat sich seine Seite ausgesucht.']],
      src:['Wikipedia (englisch), „Salamanca Papers“; Gredos, Universidad de Salamanca (Delegación del Estado para Recuperación de Documentos, 1938, zur Verfolgung)', 'Diari de Tarragona, „Víctor Amela y el recuerdo de la Quinta del Biberón“ (Jahrgang 1920, rund 27 000 Rekruten)', 'Público, „80 años del Consejo de Aragón“ (Zusammenbruch der Aragonfront im März 1938)'] },
    { title:'El río', when:'1938', date:'Corbera d\'Ebre (Tarragona), diciembre de 2025',
      hook:'En el verano de 1938, un río separa a muchos españoles.',
      recap:['En Salamanca, Lucía descubre que Tomás fue soldado de la República con diecisiete años. Julián, que estaba en Zaragoza en 1936, luchaba en el ejército de Franco.',
        'In Salamanca entdeckt Lucía, dass Tomás mit siebzehn Jahren Soldat der Republik war. Julián, der 1936 in Zaragoza war, kämpfte in Francos Armee.'],
      body:`En diciembre conduzco hasta Corbera d'Ebre, en Tarragona. La parte alta del pueblo está en ruinas desde 1938. No la reconstruyeron: la dejaron así, como recuerdo. Camino entre casas sin techo y calles vacías. Hace viento y no hay nadie.

Aquí se luchó la batalla del Ebro, la más larga de la guerra. El 25 de julio de 1938, el ejército de la República cruzó el río por sorpresa. Después, durante casi cuatro meses, los dos ejércitos lucharon por cada colina. El 16 de noviembre, los últimos republicanos volvieron a cruzar el río. Murieron decenas de miles de soldados; las cifras cambian según quién las cuente.

Llevo en el bolsillo una carta de Julián de agosto de 1938, escrita cerca de Gandesa, a pocos kilómetros de aquí. Algunas líneas están tachadas por la censura. Pero una frase se lee bien: «Dicen que al otro lado hay chicos de diecisiete años. Madre, reza por Tomás».

Julián sabía que su hermano podía estar al otro lado.

En el bar del pueblo, un señor mayor me cuenta que durante años, cada 25 de julio, venían a la comarca supervivientes de los dos bandos. Algunos se daban la mano. Hoy ya casi no queda ninguno.

Me siento en un muro y miro hacia el río. ¿Llegaron a estar los dos hermanos aquí, tan cerca y tan lejos?`,
      q:[['Warum sind die Opferzahlen der Ebro-Schlacht unsicher?', ['Sie hängen davon ab, wer zählt', 'Die Akten verbrannten 1938', 'Die Armeen zählten ihre Toten nicht'], 'las cifras cambian según quién las cuente', '¿Por qué no se sabe bien cuántos murieron en el Ebro?', ['Depende de quién cuente', 'Los papeles se quemaron en 1938', 'Los ejércitos no contaban a sus muertos']],
         ['Was ahnte Julián im August 1938?', ['Sein Bruder könnte ihm gegenüberstehen', 'Die Republik würde die Schlacht gewinnen', 'Tomás war schon in Gefangenschaft'], 'Julián sabía que su hermano podía estar al otro lado.', '¿Qué sospechaba Julián en agosto de 1938?', ['Que su hermano podía estar enfrente', 'Que la República ganaría la batalla', 'Que Tomás ya estaba preso']],
         ['Was bedeuteten die Treffen der Überlebenden?', ['Versöhnung früherer Gegner', 'Siegesfeiern der Franco-Seite', 'Gedenken allein für die Republikaner'], 'Algunos se daban la mano.', '¿Qué significaban los encuentros de supervivientes?', ['Reconciliación entre antiguos enemigos', 'Fiestas de la victoria de Franco', 'Homenajes solo a los republicanos']]],
      keep:[['Hace viento y no hay nadie.', 'Es ist windig, und niemand ist da.'], ['Hoy ya casi no queda ninguno.', 'Heute ist kaum noch einer übrig.']],
      src:['Wikipedia (englisch), „Corbera d’Ebre“ (Altstadt zerstört und als Mahnmal erhalten; Schlacht vom 25.7. bis 16.11.1938)', 'Público / Rebelión, „80 años de la batalla del Ebro“ (114 Tage, Zahl der Toten je nach Schätzung)', 'Diari de Tarragona, „Víctor Amela y el recuerdo de la Quinta del Biberón“ (Treffen von Überlebenden beider Seiten am 25. Juli)'] },
    { title:'Los papeles del campo', when:'1938–1941', date:'Zaragoza, enero de 2026',
      hook:'Noviembre de 1938: la batalla termina, pero para muchos no termina la guerra.',
      recap:['En Corbera d\'Ebre, Lucía lee una carta de Julián de agosto de 1938: sabía que su hermano Tomás podía estar al otro lado del río Ebro.',
        'In Corbera d’Ebre liest Lucía einen Brief Juliáns vom August 1938: Er wusste, dass sein Bruder Tomás auf der anderen Seite des Ebro sein konnte.'],
      body:`En enero me escribe la archivera de Salamanca. Ha encontrado el nombre de Tomás en otro fondo: el de los campos de concentración y los batallones de trabajadores.

Tomás fue capturado en noviembre de 1938, en los últimos días de la batalla, y lo llevaron a un campo de concentración. Franco tuvo unos trescientos campos, y por ellos pasaron entre medio millón y un millón de personas, según los historiadores.

En los campos se clasificaba a los prisioneros. Para decidir, se pedían informes al alcalde, al cura, a la Guardia Civil o a la Falange de su pueblo. Los «afectos» pasaban al ejército de Franco. Los «desafectos» y los dudosos iban a batallones de trabajadores, a construir carreteras y pantanos.

En la caja hay un papel que antes no entendía: el borrador de una carta, con la letra de Julián, dirigida al jefe de un campo. Dice que su hermano es un muchacho trabajador, sin ideas políticas, que solo tenía diecisiete años cuando lo llamaron, y que él responde por él.

Según el archivo, Tomás pasó dos años en un batallón de trabajadores, construyendo una carretera en el Pirineo. Volvió al pueblo en 1941.

No sé si la carta de Julián sirvió de algo. Pero sé que la escribió. Y que la guardó toda su vida.`,
      q:[['Wovon hing ab, was mit einem Gefangenen geschah?', ['Von Berichten aus seinem Heimatort', 'Vom Urteil eines Militärgerichts', 'Von seinem Dienstgrad in der Armee'], 'Para decidir, se pedían informes al alcalde, al cura, a la Guardia Civil o a la Falange de su pueblo.', '¿De qué dependía lo que pasaba con un prisionero?', ['De los informes de su pueblo', 'De la sentencia de un tribunal militar', 'De su grado en el ejército']],
         ['Was geschah mit den „desafectos“?', ['Sie mussten Zwangsarbeit leisten', 'Sie kamen in Francos Armee', 'Sie wurden nach Hause geschickt'], 'Los «desafectos» y los dudosos iban a batallones de trabajadores, a construir carreteras y pantanos.', '¿Qué pasaba con los «desafectos»?', ['Hacían trabajos forzados', 'Pasaban al ejército de Franco', 'Volvían a su casa']],
         ['Wie versuchte Julián, seinem Bruder zu helfen?', ['Er bürgte schriftlich für ihn', 'Er versteckte ihn im Dorf', 'Er bestach den Leiter des Lagers'], 'y que él responde por él', '¿Cómo intentó Julián ayudar a su hermano?', ['Respondió por él por escrito', 'Lo escondió en el pueblo', 'Sobornó al jefe del campo']]],
      keep:[['Volvió al pueblo en 1941.', 'Er kehrte 1941 ins Dorf zurück.'], ['Pero sé que la escribió.', 'Aber ich weiß, dass er ihn geschrieben hat.']],
      src:['Wikipedia (englisch), „Francoist concentration camps“ (rund 300 Lager, 500 000 bis eine Million Gefangene nach Rodrigo und Hernández de Miguel)', 'Todos los Nombres, Marta Borraz, „El trabajo esclavo al servicio del franquismo“ (Einstufung, Berichte aus dem Heimatort, Arbeitsbataillone)', 'Ministerio de Cultura, Fondo „Batallones de Trabajadores y Campos de Concentración“ im Centro Documental de la Memoria Histórica'] },
    { title:'Lo que no se contaba', when:'1941–2026', date:'Un pueblo del este de Aragón, febrero de 2026',
      hook:'En el pueblo, alguien todavía se acuerda de los dos hermanos.',
      recap:['Tomás estuvo prisionero en un campo de concentración y pasó dos años en un batallón de trabajadores. En la caja, Lucía encuentra el borrador de una carta de Julián en defensa de su hermano.',
        'Tomás war Gefangener in einem Konzentrationslager und verbrachte zwei Jahre in einem Arbeitsbataillon. In der Schachtel findet Lucía den Entwurf eines Briefes, in dem Julián seinen Bruder verteidigt.'],
      body:`En febrero voy por fin al pueblo. Quedan pocos vecinos. Una de ellas, Asunción, tiene noventa y siete años y una memoria perfecta.

—Julián y Tomás —dice—. Vivieron cincuenta años pared con pared. Trabajaban juntos en el campo, y los domingos jugaban al guiñote en el bar. Pero de la guerra no hablaban nunca. Ni ellos ni nadie.

Franco murió en 1975, y llegó la democracia. En 1977, una ley de amnistía puso fin a los procesos por los delitos políticos de aquellos años. Durante mucho tiempo, el silencio pareció la única manera de vivir juntos.

Mucho después llegaron otras leyes: la de Memoria Histórica, en 2007, y la de Memoria Democrática, en octubre de 2022. Hoy los archivos están abiertos, y muchas familias, como la mía, empiezan a preguntar.

Antes de irme, Asunción me da una foto que tenía guardada. Son dos hombres viejos sentados en un banco, al sol, en la plaza del pueblo. No se miran, pero están muy cerca.

—Esto fue en 1985 —dice—. Ya no les quedaba mucho.

En casa pongo las tres fotos juntas: Tomás en 1938, Julián en 1938 y los dos en el banco. Mi abuela no habló nunca de todo esto. Ahora hablo yo.`,
      q:[['Wie ging man nach 1977 lange mit der Vergangenheit um?', ['Man schwieg, um zusammenleben zu können', 'Man stellte die Täter vor Gericht', 'Man öffnete sofort alle Archive'], 'Durante mucho tiempo, el silencio pareció la única manera de vivir juntos.', '¿Cómo se vivió con el pasado después de 1977?', ['Callando, para poder vivir juntos', 'Juzgando a los culpables', 'Abriendo enseguida todos los archivos']],
         ['Was zeigt das Foto von 1985?', ['Nähe ohne Worte', 'Eine späte Aussprache der Brüder', 'Einen offenen Streit der Brüder'], 'No se miran, pero están muy cerca.', '¿Qué muestra la foto de 1985?', ['Cercanía sin palabras', 'Una conversación tardía entre los hermanos', 'Una pelea entre los hermanos']],
         ['Was ändert sich mit Lucía?', ['Das Schweigen in der Familie endet', 'Die Familie zieht zurück ins Dorf', 'Lucía gibt die Fotos dem Archiv'], 'Ahora hablo yo.', '¿Qué cambia con Lucía?', ['Se rompe el silencio de la familia', 'La familia vuelve al pueblo', 'Lucía da las fotos al archivo']]],
      keep:[['Ni ellos ni nadie.', 'Weder sie noch sonst jemand.'], ['Ahora hablo yo.', 'Jetzt rede ich.']],
      src:['Wikipedia (englisch), „Political prisoners in Francoist Spain“ (Amnestiegesetz 46/1977 vom 15. Oktober 1977)', 'Govern de les Illes Balears, Normativa estatal (Ley 52/2007)', 'BOE, Ley 20/2022, de 19 de octubre, de Memoria Democrática'] }
  ] },
// Paket 6 (24.147.0): La guerra larga, „Sachbuch in Fortsetzungen“, Buch I (Teile 1–5, 1921–1931). Nichts erfunden; Fakten geprüft
// am 13.12.2026 an den Quellen je Teil. Gliederung aller 29 Teile in docs/REIHEN.md, „more“ ist der nächste geplante Teil.
{ id:'guerralarga', title:'La guerra larga', topic:'Geschichte', level:'B2', form:'sachbuch',
  teaser:'De Annual a las fosas: la Guerra Civil española, con todo lo que vino antes y después.',
  intro:['El 1 de abril de 1939, Franco anuncia por radio el final de la Guerra Civil. Esta serie cuenta cómo se llegó hasta ahí, desde una derrota en Marruecos en 1921, y todo lo que vino después, hasta hoy.',
    'Am 1. April 1939 verkündet Franco im Radio das Ende des Bürgerkriegs. Diese Reihe erzählt, wie es dazu kam, von einer Niederlage in Marokko 1921 an, und alles, was danach kam, bis heute.'],
  real:'Nichts ist erfunden. Wörtlich zitiert sind nur kurze, belegte Sätze wie der Heeresbericht; alles andere Gesagte steht sinngemäß da.',
  cast:[['Francisco Franco', 'Offizier des Afrika-Heers, unterzeichnet 1939 den letzten Heeresbericht', 1],
    ['Fernando Fernández de Córdoba', 'Schauspieler, Sprecher von Radio Nacional', 1],
    ['Alfonso XIII', 'König von Spanien seit 1902', 2],
    ['Manuel Fernández Silvestre', 'General, Kommandant von Melilla', 2],
    ['Abd el-Krim', 'früher Übersetzer, Richter und Journalist im spanischen Melilla, dann Anführer im Rif', 2],
    ['Felipe Navarro', 'General, ergibt sich in Monte Arruit', 2],
    ['Juan Picasso González', 'General, untersucht Annual; Cousin der Mutter des Malers', 3],
    ['Dámaso Berenguer', 'General, Hochkommissar in Marokko, Silvestres Vorgesetzter', 3],
    ['Indalecio Prieto', 'sozialistischer Abgeordneter aus Bilbao', 3],
    ['Horacio Echevarrieta', 'Unternehmer aus Bilbao, holt 1923 die Gefangenen heim', 3],
    ['Miguel Primo de Rivera', 'General aus Jerez, Generalkapitän von Katalonien', 3],
    ['Miguel de Unamuno', 'Schriftsteller, Professor in Salamanca', 4],
    ['Francisco Largo Caballero', 'Gewerkschaftsführer der UGT', 4],
    ['Fermín Galán', 'Hauptmann in Jaca', 5],
    ['Ángel García Hernández', 'Hauptmann in Jaca', 5],
    ['Antonio Machado', 'Dichter, Französischlehrer in Segovia', 5],
    ['Clara Campoamor', 'Abgeordnete der Radikalen Partei', 7],
    ['Victoria Kent', 'radikalsozialistische Abgeordnete', 7],
    ['Manuel Azaña', 'Kriegsminister, ab Oktober 1931 Regierungschef', 7],
    ['Federico García Lorca', 'Dichter aus Granada, leitet die Theatergruppe La Barraca', 7],
    ['José Sanjurjo', 'General, „Marqués del Rif“', 8],
    ['Manuel Rojas', 'Hauptmann der Guardia de Asalto', 8],
    ['Seisdedos', 'Spitzname von Francisco Cruz, Bauer in Casas Viejas', 8],
    ['José María Gil-Robles', 'Führer der katholischen CEDA', 9],
    ['Alejandro Lerroux', 'Chef der Radikalen Partei, Regierungschef', 9],
    ['José Antonio Primo de Rivera', 'Sohn des Diktators, Gründer der Falange', 9],
    ['Lluís Companys', 'Präsident der katalanischen Generalitat', 10],
    ['Domingo Batet', 'General in Barcelona', 10],
    ['Eduardo López Ochoa', 'republikanischer General', 10],
    ['Juan Yagüe', 'Afrikanist, Offizier der Legion', 10],
    ['Lisardo Doval', 'Kommandant der Guardia Civil', 10],
    ['Manuel Goded', 'General, nach Baleares versetzt', 11],
    ['Emilio Mola', 'General, Afrikanist, nach Pamplona versetzt', 11],
    ['José Calvo Sotelo', 'monarchistischer Abgeordneter, früher Finanzminister', 11],
    ['Niceto Alcalá-Zamora', 'Präsident der Republik bis 1936', 11],
    ['Luis Bolín', 'Londoner Korrespondent der Zeitung ABC', 12],
    ['Juan March', 'Unternehmer und Bankier aus Mallorca', 12],
    ['José del Castillo', 'Leutnant der Guardia de Asalto', 12],
    ['Fernando Condés', 'Hauptmann der Guardia Civil', 12],
    ['Diego Martínez Barrio', 'Präsident der Cortes, Republikaner aus Sevilla', 13],
    ['José Giral', 'Marineminister, Vertrauter Azañas', 13],
    ['Johannes Bernhardt', 'deutscher Kaufmann in Spanisch-Marokko', 14],
    ['Léon Blum', 'sozialistischer Ministerpräsident Frankreichs', 14],
    ['Mário Neves', 'Reporter des Diário de Lisboa', 15],
    ['Melchor Rodríguez', 'Anarchist aus Sevilla, Leiter der Gefängnisse in Madrid', 15],
    ['Santiago Carrillo', 'junger Kommunist, zuständig für die öffentliche Ordnung in Madrid', 15],
    ['Juan Negrín', 'Arzt und Physiologe aus Las Palmas, Finanzminister', 16],
    ['Torkild Rieber', 'früherer Kapitän aus Norwegen, Chef von Texaco', 16],
    ['José Miaja', 'General, leitet die Verteidigungsjunta von Madrid', 17],
    ['Vicente Rojo', 'Generalstabschef in Madrid', 17],
    ['Buenaventura Durruti', 'Anarchistenführer aus León, kämpft in Aragón', 17],
    ['Pablo Picasso', 'Maler in Paris', 17],
    ['George Steer', 'britischer Reporter der Times', 18],
    ['Andreu Nin', 'Führer der POUM', 19],
    ['Alexander Orlov', 'Chef der sowjetischen Geheimpolizei in Spanien', 19],
    ['George Orwell', 'englischer Schriftsteller, Milizionär der POUM', 19],
    ['Dolores Ibárruri', 'Kommunistin, genannt Pasionaria', 20],
    ['Segismundo Casado', 'Oberst, Befehlshaber der Zentrumsarmee', 22],
    ['Julián Besteiro', 'Sozialist, früher Präsident der Cortes', 22],
    ['Cipriano Mera', 'anarchistischer Truppenführer', 22],
    ['Archibald Dickson', 'Kapitän aus Wales', 22],
    ['Ramón Serrano Suñer', 'Francos Schwager, Innen-, dann Außenminister', 23],
    ['Francisco Boix', 'Fotograf aus Barcelona, Häftling in Mauthausen', 24],
    ['Lázaro Cárdenas', 'Präsident Mexikos', 25],
    ['Pablo Neruda', 'chilenischer Dichter, Konsul in Paris', 25],
    ['Manuel und Antonio Ramiro Lapeña', 'Brüder aus der Provinz Zaragoza, 1936 erschossen', 26],
    ['Juan Carlos de Borbón', 'von Franco bestimmter Nachfolger, ab 1975 König', 27],
    ['Adolfo Suárez', 'Regierungschef ab 1976', 27],
    ['Marcelino Camacho', 'Gewerkschafter, kommunistischer Abgeordneter', 27],
    ['Roland Dumas', 'Picassos Anwalt in Paris', 28],
    ['Emilio Silva', 'Journalist, sucht seinen Großvater', 29],
    ['Baltasar Garzón', 'Untersuchungsrichter in Madrid', 29]],
  words:[['derrota', 1], ['tropa', 1], ['posición', 2], ['retirada', 2], ['rendición', 2], ['prisionero', 2], ['expediente', 3],
    ['responsabilidad', 3], ['dictador', 4], ['sublevación', 5], ['concejal', 5], ['ayuntamiento', 5], ['jornalero', 6], ['latifundio', 6],
    ['propietario', 6], ['diputado', 7], ['reforma', 7], ['expropiar', 8], ['indemnización', 8], ['escaño', 9], ['huelga', 10], ['minero', 10], ['conspiración', 11],
    ['alzamiento', 11], ['asesinato', 12], ['conjurado', 13], ['incumplir', 14], ['retaguardia', 15], ['cuneta', 15], ['reserva', 16],
    ['crédito', 16], ['asedio', 17], ['asalto', 17], ['boceto', 18],
    ['barricada', 19], ['ofensiva', 20], ['éxodo', 21], ['alambre', 21], ['muelle', 22],
    ['condena', 23], ['depuración', 23], ['apátrida', 24], ['cantera', 24], ['exilio', 25], ['acoger', 25], ['cripta', 26], ['fosa', 26],
    ['amnistía', 27], ['impunidad', 27], ['exiliado', 28], ['culpa', 28], ['desaparecido', 29], ['forense', 29]],
  books:[['Raíces', 6], ['La República', 6], ['La guerra', 10], ['Después', 7]],
  parts:[
    { title:'El último parte', when:'1 abr 1939', date:'Burgos, 1 de abril de 1939',
      body:`Burgos, sábado 1 de abril de 1939, once y cuarto de la noche. Radio Nacional interrumpe su programa y un locutor, el actor Fernando Fernández de Córdoba, lee un texto muy breve. Lo ha firmado ese mismo día el general Francisco Franco.

«En el día de hoy, cautivo y desarmado el Ejército Rojo, han alcanzado las tropas nacionales sus últimos objetivos militares. La guerra ha terminado.»

Son veinticuatro palabras. Detrás de ellas hay casi mil días de guerra, cientos de miles de muertos y casi medio millón de personas que en los dos últimos meses han huido a Francia, la mayoría a pie. Ese mismo día, Estados Unidos reconoce al Gobierno de Franco. Francia y el Reino Unido lo habían hecho ya a finales de febrero, cuando todavía se combatía.

El parte dice que la guerra ha terminado. Es verdad solo a medias. Terminan los combates, pero el estado de guerra seguirá vigente hasta 1948, y los tribunales militares seguirán juzgando a los vencidos. Una estimación muy aceptada habla de unas cincuenta mil ejecuciones en los diez años siguientes. Para muchos españoles, el 1 de abril no fue el final de nada, sino el comienzo de otra cosa.

Esta serie intenta responder a una pregunta sencilla: ¿cómo se llegó hasta aquí? Durante casi cuarenta años, la dictadura dio una respuesta corta: la República había sido un caos y el Ejército había salvado a España. La respuesta larga es más interesante, y bastante más incómoda.

Una guerra así no empieza un día. Empieza muchas veces, en muchos lugares, a veces lejos de España. Muchos de los militares que dirigieron el golpe de julio de 1936 se conocían desde hacía quince o veinte años. Habían hecho carrera en Marruecos, en una guerra colonial muy dura, donde se ascendía deprisa y donde la violencia contra la población civil se convirtió en un método.

La Guerra Civil empezó en Melilla, en la tarde del 17 de julio de 1936. No fue una casualidad. A unos cien kilómetros de esa ciudad, quince años antes, el Ejército español había sufrido la peor derrota de su historia moderna. El lugar se llamaba Annual.`,
      q:[['Was meint der Text mit „nur halb wahr“?', ['Die Kämpfe enden, die Verfolgung nicht', 'Die USA erkennen Franco noch nicht an', 'In Madrid wird noch wochenlang gekämpft'], 'Es verdad solo a medias.', '¿Por qué el parte es verdad solo a medias?', ['Acaban los combates, no la represión', 'Estados Unidos aún no reconoce a Franco', 'En Madrid se lucha todavía semanas']],
         ['Welche Erklärung des Krieges stellt der Text in Frage?', ['Dass das Heer Spanien vor dem Chaos rettete', 'Dass der Krieg 1936 in Melilla begann', 'Dass sich die Offiziere aus Marokko kannten'], 'la República había sido un caos y el Ejército había salvado a España', '¿Qué explicación de la guerra pone en duda el texto?', ['Que el Ejército salvó a España del caos', 'Que la guerra empezó en Melilla', 'Que los militares se conocían de Marruecos']],
         ['Was lernten die Offiziere in Marokko laut Text außer dem Kriegshandwerk?', ['Gewalt gegen Zivilisten als Methode', 'Respekt vor der einheimischen Bevölkerung', 'Gehorsam gegenüber Madrid'], 'la violencia contra la población civil se convirtió en un método', '¿Qué aprendieron en Marruecos, según el texto?', ['A usar la violencia contra civiles', 'A respetar a la población local', 'A obedecer al Gobierno de Madrid']]],
      keep:[['Son veinticuatro palabras.', 'Es sind vierundzwanzig Wörter.'], ['Es verdad solo a medias.', 'Das stimmt nur zur Hälfte.']],
      src:['El Faro de Ceuta, 2.4.1939 (Fernández de Córdoba verliest den Bericht um 23.15 Uhr), La Almudaina, 3.4.1939 (Wortlaut, Bericht Nr. 982 nach 988 Kriegstagen), beide in der Hemeroteca Digital des Kulturministeriums',
        'Daily Racing Form, 3.4.1939 (Anerkennung durch die USA am 1. April); Hansard, House of Lords, 28.2.1939 (Großbritannien am 27. Februar, zusammen mit Frankreich)',
        'Muy Interesante, Represión franquista (rund 50 000 Hinrichtungen in zehn Jahren, Schätzung); Universität Edinburgh, „A Spanish Genocide? Reflections on the post-war Francoist repression“ (Kriegszustand bis April 1948)',
        'Sebastian Balfour, „Abrazo mortal“ (2002), nach der Besprechung in Reviews in History (die Afrikanisten und ihre Methoden)'] },
    { title:'Annual', when:'jul 1921', date:'Annual, Marruecos, 22 de julio de 1921',
      hook:'Un general impaciente, un antiguo funcionario de Melilla y tres semanas de julio que España no olvidará.',
      recap:['El 1 de abril de 1939, Franco anuncia por radio el final de la guerra, aunque la represión seguirá durante años. Para entender cómo se llegó hasta ahí, hay que volver a Marruecos, donde se formaron muchos militares del golpe de 1936.',
        'Am 1. April 1939 verkündet Franco im Radio das Kriegsende, doch die Verfolgung geht noch jahrelang weiter. Um zu verstehen, wie es dazu kam, muss man zurück nach Marokko, wo viele Offiziere des Putsches von 1936 geprägt wurden.'],
      body:`En 1912, Francia y España se reparten Marruecos. Francia se queda con casi todo el país. A España le toca una franja estrecha en el norte, sobre todo montañas. Al este de esa franja está el Rif, una región pobre, de tribus que el sultán nunca había controlado del todo.

En 1921 manda allí el general Manuel Fernández Silvestre, comandante general de Melilla. Es valiente, impulsivo y tiene la confianza del rey Alfonso XIII. Su idea fija es llegar a la bahía de Alhucemas, en el corazón del Rif. En un año avanza unos 130 kilómetros y abre cuarenta y seis posiciones nuevas. Muchas son pequeñas y están aisladas, y algunas no tienen agua propia. Los soldados son casi todos hijos de familias pobres, porque quien tiene dinero puede pagar para librarse de ir a África.

Enfrente hay un hombre que conoce muy bien a los españoles. Mohamed ben Abd el-Krim ha trabajado años para ellos en Melilla: como traductor en la Oficina de Asuntos Indígenas, como juez islámico y como periodista de El Telegrama del Rif, donde defendía las ventajas de la técnica europea. En 1915, los españoles lo encarcelan por sus contactos con Alemania. Intenta escapar por la muralla del fuerte, cae y se rompe una pierna. Cojeará el resto de su vida. Cuando vuelve al Rif, sabe exactamente lo débiles que son las líneas españolas.

El 1 de junio de 1921, los rifeños toman la posición de Abarrán. El 21 de julio cae Igueriben. Al día siguiente, Silvestre ordena abandonar Annual, y la retirada se convierte en una huida. En unas tres semanas se pierde todo lo ocupado desde 1912. Silvestre muere ese día, y su cuerpo no aparecerá nunca. En total morirán entre ocho mil y diez mil soldados españoles; las cifras cambian según quién cuente.

Lo peor llega después. En Monte Arruit, a unos treinta y cinco kilómetros de Melilla, unos tres mil hombres resisten doce días. El 9 de agosto, el general Felipe Navarro acuerda la rendición a cambio de sus vidas. Pero cuando salen sin armas, más de dos mil son asesinados. Navarro y algunos oficiales quedan prisioneros, y Abd el-Krim pedirá dinero por ellos.

Melilla casi no tiene tropas y está a punto de caer. Entre los primeros refuerzos llega una unidad creada el año anterior: la Legión. Su segundo jefe es un comandante de veintiocho años, bajo, serio, con fama de no tener miedo. Se llama Francisco Franco.`,
      q:[['Warum war Abd el-Krim ein so gefährlicher Gegner?', ['Er kannte die Schwächen der Spanier von innen', 'Er hatte moderne Waffen aus Deutschland', 'Er befehligte die Truppen des Sultans'], 'sabe exactamente lo débiles que son las líneas españolas', '¿Por qué era Abd el-Krim un enemigo tan peligroso?', ['Sabía dónde fallaban los españoles', 'Tenía armas modernas de Alemania', 'Mandaba las tropas del sultán']],
         ['Was sagt „las cifras cambian según quién cuente“?', ['Die Zahl der Toten ist umstritten', 'Die Toten wurden nie richtig gezählt', 'Spanien verschwieg seine Toten lange'], 'las cifras cambian según quién cuente', '¿Qué quiere decir «las cifras cambian según quién cuente»?', ['Que el número de muertos se discute', 'Que nunca se contó a los muertos', 'Que España ocultó a sus muertos']],
         ['Was macht Monte Arruit schlimmer als eine Niederlage?', ['Getötet wurden Männer, die sich ergeben hatten', 'Die Stellung fiel schon am ersten Tag der Belagerung', 'Navarro floh und ließ seine Männer im Stich'], 'Pero cuando salen sin armas, más de dos mil son asesinados.', '¿Qué hace de Monte Arruit algo peor que una derrota?', ['Mataron a hombres que ya se habían rendido', 'La posición cayó ya el primer día del asedio', 'Navarro huyó y abandonó a sus hombres']]],
      keep:[['Lo peor llega después.', 'Das Schlimmste kommt danach.'], ['Cojeará el resto de su vida.', 'Er wird für den Rest seines Lebens hinken.']],
      src:['Vozpópuli, „Annual 1921: el colapso militar en el Rif“ (130 km und 46 Stellungen, 100 km von Melilla, Dar Quebdani, 3000 Mann in Monte Arruit)',
        'Wikipedia (englisch), „Massacre of Monte Arruit“ (35 km von Melilla, 12 Tage, über 2000 Tote nach der Kapitulation, Navarro als Geisel)',
        'El Faro de Ceuta, „Centenario del desastre de Annual“ (Abd el-Krim: Übersetzer, Richter, El Telegrama del Rif, Haft 1915, Beinbruch); Wikipedia (englisch), „Abd el-Krim“; Centro de Historia y Cultura Militar de Melilla (Tote: 7875 bis 8668 nach Prieto)',
        'Alejandro Quiroga in Vozpópuli (Freikauf vom Kriegsdienst); Wikipedia (spanisch), „Legión Española“ (gegründet 1920, Franco führt die I. Bandera und ist zweiter Kommandeur)'] },
    { title:'El expediente', when:'1921–1923', date:'Madrid, 1921–1923',
      hook:'En Madrid empieza otra batalla, la de las culpas, y un general con un apellido famoso recibe un encargo incómodo.',
      recap:['En el verano de 1921, el Ejército español se hunde en Annual y pierde en tres semanas todo lo que había ocupado en el Rif. Miles de soldados mueren, y Abd el-Krim tiene cientos de prisioneros.',
        'Im Sommer 1921 bricht das spanische Heer bei Annual zusammen und verliert in drei Wochen alles, was es im Rif besetzt hatte. Tausende Soldaten sterben, und Abd el-Krim hält Hunderte Gefangene.'],
      body:`Mientras la Legión combate en Melilla, en Madrid empieza otra batalla: la de las culpas. El 4 de agosto de 1921, el ministro de la Guerra encarga una investigación al general Juan Picasso González, de sesenta y tres años, un militar con fama de íntegro. Su apellido hoy suena a otra cosa, y no por casualidad. Era primo hermano de la madre de un pintor que vivía en París y que firmaba con el apellido materno: Pablo Picasso.

El general viaja a Melilla, interroga a supervivientes y pide documentos. No todos colaboran. El alto comisario, el general Dámaso Berenguer, no le entrega los planes de operaciones. Desde Madrid, una real orden le recuerda que las decisiones del alto mando quedan fuera de su investigación. Picasso protesta y consigue que la corrijan. En abril de 1922 entrega 2.433 folios.

Lo que describen es una catástrofe anunciada: posiciones levantadas deprisa, sin agua ni víveres suficientes, tropas mal armadas y desmoralizadas, un avance sin reservas. El Consejo Supremo de Guerra y Marina procesa a decenas de militares, con Berenguer a la cabeza. A ningún político: el encargo de Picasso era solo militar.

Ese silencio lo llenan otros. En el Congreso, el diputado socialista Indalecio Prieto acusa al Gobierno y va más lejos. Dice que Berenguer debía su cargo a la influencia de «cierta personalidad», y que esa misma persona había autorizado a Silvestre. Todo el mundo entiende de quién habla: del rey.

Mientras tanto, cientos de prisioneros siguen en manos de Abd el-Krim, que pide cuatro millones de pesetas. Durante meses, el Gobierno se niega a pagar, porque el dinero serviría para comprar armas. Casi la mitad de los prisioneros muere en el cautiverio. En enero de 1923, un empresario vasco, Horacio Echevarrieta, cierra el trato en una playa del Rif y vuelve con 357 supervivientes.

En julio de 1923, el Congreso nombra una nueva comisión para estudiar el expediente. Las Cortes se van de vacaciones con una fecha en el calendario: el 20 de septiembre empezarán a discutir las responsabilidades. Ese debate nunca llega. El 13 de septiembre, el capitán general de Cataluña, Miguel Primo de Rivera, da un golpe de Estado en Barcelona. Al día siguiente, el rey lo acepta. Las Cortes se cierran y el expediente se archiva.

Para varios historiadores, una de las razones del rey fue precisamente esa: que el debate sobre Annual no llegara hasta él.`,
      q:[['Woher kamen die Gefangenen, die 1923 freikommen?', ['Sie hatten sich in Monte Arruit ergeben', 'Sie waren Legionäre, gefangen vor Melilla', 'Sie waren spanische Beamte aus Alhucemas'], 'Navarro y algunos oficiales quedan prisioneros', '¿De dónde venían los prisioneros liberados en 1923?', ['Se habían rendido en Monte Arruit', 'Eran legionarios capturados ante Melilla', 'Eran funcionarios españoles de Alhucemas']],
         ['Warum traf Picassos Bericht keinen Politiker?', ['Sein Auftrag galt nur dem Militär', 'Der König verbot ihm die Ermittlung', 'Berenguer hielt die Akten zurück'], 'el encargo de Picasso era solo militar', '¿Por qué el informe de Picasso no alcanzó a ningún político?', ['Su encargo era solo militar', 'El rey le prohibió investigar', 'Berenguer se quedó con los papeles']],
         ['Was legen manche Historiker über König und Putsch nahe?', ['Er entging so der Debatte über Annual', 'Der Putsch kam für ihn völlig überraschend', 'Er wollte damit Berenguer bestrafen'], 'que el debate sobre Annual no llegara hasta él', '¿Qué sugieren varios historiadores sobre el rey y el golpe?', ['Que le ahorró el debate sobre Annual', 'Que el golpe lo pilló por sorpresa', 'Que con el golpe quería castigar a Berenguer']]],
      keep:[['No todos colaboran.', 'Nicht alle arbeiten mit.'], ['Ese debate nunca llega.', 'Diese Debatte kommt nie.']],
      src:['El Debate, 15.7.2022, „Expediente Picasso“ (Auftrag, Berenguers Weigerung, Königliche Order vom 24.8.1921, 2433 Blatt, Verfahren gegen 76 Offiziere, kein Politiker)',
        'Junta de Andalucía, Archivo Histórico Provincial de Málaga, „Otros Picassos“ (Verwandtschaft mit dem Maler); María Rosa de Madariaga, „El desastre de Annual a través del Expediente Picasso“ (2022)',
        'Hispanopedia, „Expediente Picasso“ (Prieto: „cierta personalidad“); Fundación Juan March, Zeitschrift (Kommission vom 11.7.1923, Beratung ab 20.9.); Francisco Alía Miranda, Studia Historica 2022 (Rolle des Königs)',
        'El Faro de Ceuta, „Sargento Bassallo y prisioneros de Annual“ (vier Millionen Peseten, 357 Befreite) und „Axdir, 1921“ (etwa die Hälfte stirbt); eldiario.es, 29.1.2023 (Echevarrieta am 27.1.1923 am Strand von Axdir)'] },
    { title:'El dictador', when:'1923–1930', date:'Madrid, 1923–1930',
      hook:'Un general simpático promete un paréntesis breve.',
      recap:['El general Picasso investiga el desastre de Annual, y en el Congreso las preguntas llegan hasta el rey. Antes de que empiece el debate, Primo de Rivera da un golpe de Estado y el rey lo acepta.',
        'General Picasso untersucht die Katastrophe von Annual, und im Parlament reichen die Fragen bis zum König. Bevor die Debatte beginnt, putscht Primo de Rivera, und der König nimmt es hin.'],
      body:`Miguel Primo de Rivera tiene cincuenta y tres años, es de Jerez, habla mucho y cae simpático. Promete que su gobierno será un paréntesis breve: el tiempo justo para curar al enfermo y volver a los cuarteles. Durará más de seis años.

Suspende la Constitución, disuelve las Cortes y pone a militares al frente de las provincias. Al principio casi nadie protesta. Los partidos del viejo sistema estaban desacreditados, y muchos ven en el general al «cirujano de hierro» que había pedido años antes el pensador Joaquín Costa. Quien protesta, lo paga. En febrero de 1924, el escritor Miguel de Unamuno, catedrático en Salamanca, es desterrado a la isla de Fuerteventura por sus ataques al rey y al dictador. De allí se marcha a Francia, y no vuelve hasta 1930.

Una parte de la izquierda, en cambio, colabora. El sindicato socialista UGT, dirigido por Francisco Largo Caballero, acepta sentarse en los comités que negocian salarios y condiciones de trabajo. Indalecio Prieto se opone. Es la primera gran grieta entre dos hombres que volverán a chocar muchas veces.

El mayor éxito del dictador llega en Marruecos. En 1925, Abd el-Krim ataca también la zona francesa, y Francia y España se unen contra él. El 8 de septiembre de 1925, miles de soldados desembarcan en la bahía de Alhucemas, el objetivo con el que soñaba Silvestre. En la primera ola va una columna mandada por el coronel Francisco Franco. En mayo de 1926, Abd el-Krim se rinde a los franceses, que lo envían a una isla del océano Índico.

Para Franco es la consagración. En enero de 1926, con treinta y tres años, lo ascienden a general: el más joven de Europa. Dos años después, el dictador le encarga dirigir la nueva Academia General Militar de Zaragoza, donde se formará una generación entera de oficiales.

Pero la economía se complica, los estudiantes salen a la calle y una parte del Ejército se cansa del dictador. En enero de 1930, Primo de Rivera pregunta a los capitanes generales si todavía lo apoyan. Las respuestas son frías. El 28 de enero presenta su dimisión. Se va a París, enfermo, y muere allí siete semanas después, en la habitación de un hotel.

Alfonso XIII quiere volver al sistema anterior como si nada hubiera pasado. Pero fue él quien aceptó el golpe de 1923, y muchos españoles ya no separan la corona del dictador.`,
      q:[['Warum protestierte anfangs kaum jemand gegen die Diktatur?', ['Die alten Parteien hatten keinen Kredit mehr', 'Der Diktator ließ sofort alle Gegner verhaften', 'Der Krieg in Marokko war schon gewonnen'], 'Los partidos del viejo sistema estaban desacreditados', '¿Por qué casi nadie protestó al principio?', ['Los viejos partidos estaban desacreditados', 'El dictador detuvo enseguida a todos sus rivales', 'La guerra de Marruecos ya estaba ganada']],
         ['Was zeigt die Haltung der UGT über die Linke?', ['Sie war sich über die Diktatur uneins', 'Sie kämpfte geschlossen gegen den Diktator', 'Sie unterstützte Abd el-Krim'], 'Es la primera gran grieta entre dos hombres', '¿Qué muestra la actitud de la UGT sobre la izquierda?', ['Que estaba dividida ante la dictadura', 'Que luchaba unida y sin fisuras contra él', 'Que apoyaba en secreto a Abd el-Krim']],
         ['Was war Franco 1921, bevor er General wurde?', ['Zweiter Kommandeur der Legion', 'Adjutant von General Silvestre', 'Ermittler im Fall Annual'], 'Su segundo jefe es un comandante de veintiocho años', '¿Qué cargo tenía Franco en 1921?', ['Segundo jefe de la Legión', 'Ayudante del general Silvestre', 'Investigador del desastre de Annual']]],
      keep:[['Durará más de seis años.', 'Sie wird mehr als sechs Jahre dauern.'], ['Las respuestas son frías.', 'Die Antworten sind kühl.']],
      src:['Wikipedia (englisch), „Dictatorship of Primo de Rivera“ und „Fall of the dictatorship of Primo de Rivera“ (Putsch, Militärgouverneure, Rücktritt am 28.1.1930); UNED, Kurs Geschichte Spaniens („paréntesis“); encyclopedia.com, „Primo de Rivera, Miguel“ (Umfrage bei den Generalkapitänen, Tod in Paris am 16.3.1930)',
        'Cambridge, „A Companion to Miguel de Unamuno“, Kap. 3 (Verbannung im Februar 1924 und ihr Grund); Wikipedia (englisch), „Civil Directory of Primo de Rivera“ (UGT, Largo Caballero, Prieto)',
        'Wikipedia (englisch), „Alhucemas landing“ und „Military career and honours of Francisco Franco“ (General am 31.1.1926 mit 33, Akademie ab Januar 1928); meer.com (Franco führt die erste Kolonne)'] },
    { title:'Catorce de abril', when:'1930–1931', date:'Eibar, Segovia y Madrid, 14 de abril de 1931',
      hook:'Dos capitanes que no quieren esperar y unas elecciones municipales que acaban con una monarquía.',
      recap:['Primo de Rivera gobierna más de seis años, gana la guerra de Marruecos con Francia y hace de Franco el general más joven de Europa. En 1930 se queda sin apoyos y dimite, y la corona queda tocada.',
        'Primo de Rivera regiert mehr als sechs Jahre, gewinnt mit Frankreich den Krieg in Marokko und macht Franco zum jüngsten General Europas. 1930 verliert er den Rückhalt und tritt zurück, und die Krone ist beschädigt.'],
      body:`Para sustituir a Primo de Rivera, el rey elige a un viejo conocido: Dámaso Berenguer, el alto comisario de Annual. Lo habían condenado en 1924, pero pocos días después una amnistía borró la condena, y el rey se lo llevó a su Casa Militar. Ahora debe devolver España a la normalidad constitucional. La prensa llama a su gobierno la «dictablanda».

No funciona. En agosto de 1930, republicanos de varias tendencias y nacionalistas catalanes se reúnen en San Sebastián y se ponen de acuerdo en un objetivo: acabar con la monarquía. Poco después se suman los socialistas. Preparan una sublevación militar para diciembre. Pero en Jaca, en el Pirineo, dos capitanes, Fermín Galán y Ángel García Hernández, no esperan. El 12 de diciembre, a las cinco de la mañana, sacan a la tropa a la calle y proclaman la República. Al día siguiente todo ha terminado. Un consejo de guerra los condena a muerte, y el domingo 14 de diciembre los fusilan en Huesca. Los dos tienen treinta y un años. La República todavía no existe, pero ya tiene sus primeros mártires.

El Gobierno convoca elecciones municipales para el 12 de abril de 1931. Sobre el papel son elecciones locales, pero el país las vive como un referéndum sobre el rey. En el conjunto de España, los monárquicos sacan más concejales, sobre todo en los pueblos, donde los caciques todavía controlan el voto. En las ciudades ganan los republicanos: en 41 de las 50 capitales de provincia.

El martes 14 de abril, a las seis de la mañana, el ayuntamiento de Eibar, en el País Vasco, proclama la República e iza la bandera tricolor. A lo largo del día lo siguen otras ciudades. En Segovia, un profesor de francés de cincuenta y cinco años ayuda a colgar la bandera en el balcón del ayuntamiento. Se llama Antonio Machado, y es uno de los grandes poetas de la lengua.

Por la tarde, Alfonso XIII comprende que ha perdido. No abdica, pero se marcha. Esa noche sale de Madrid en coche hacia Cartagena, y desde allí en barco hacia Francia. En la Puerta del Sol, una multitud celebra la República sin violencia.

Machado escribirá después que aquella República llegó con las primeras hojas de los chopos. Ocho años más tarde, él cruzará los Pirineos, enfermo, junto a medio millón de españoles que huyen.`,
      q:[['Warum zählte es wenig, dass die Monarchisten mehr Gemeinderäte hatten?', ['Auf dem Land lenkten Kaziken die Stimmen', 'Die Sozialisten liefen zu den Republikanern über', 'Der König erkannte das Ergebnis nicht an'], 'donde los caciques todavía controlan el voto', '¿Por qué importaba poco que los monárquicos tuvieran más concejales?', ['En los pueblos los caciques dirigían el voto', 'Los socialistas se pasaron a los republicanos', 'El rey no reconoció el resultado']],
         ['Was heißt es, dass die Republik schon Märtyrer hat?', ['Der Tod der beiden stärkte ihre Sache', 'Es waren die ersten Soldaten der Republik', 'Die Kirche sprach sie später heilig'], 'pero ya tiene sus primeros mártires', '¿Qué quiere decir que la República ya tiene mártires?', ['Que su muerte dio fuerza a la causa', 'Que fueron los primeros soldados republicanos', 'Que la Iglesia los hizo santos']],
         ['Wohin floh Machado 1939?', ['Nach Frankreich, wie so viele', 'Nach Mexiko, mit der Regierung', 'Nach Marokko, über Melilla'], 'han huido a Francia, la mayoría a pie', '¿Adónde huyó Machado en 1939?', ['A Francia, como tantos otros', 'A México, con el Gobierno', 'A Marruecos, por Melilla']]],
      keep:[['No funciona.', 'Es funktioniert nicht.'], ['No abdica, pero se marcha.', 'Er dankt nicht ab, aber er geht.']],
      src:['El Debate, 26.6.2024, „Cien años de las responsabilidades de Annual“ (Urteil am 26.6.1924, Amnestie am 4.7.1924); buscabiografias, „Dámaso Berenguer“ (Casa Militar des Königs, Regierungschef ab Januar 1930)',
        'Wikipedia (englisch), „Pact of San Sebastián“ und „Jaca uprising“ (Erschießung am 14.12.1930 in Huesca); El Faro de Ceuta, „Sublevación de Jaca“ (5 Uhr früh)',
        'El Cronista (22 150 monarchistische und 5875 republikanische Gemeinderäte, 41 Hauptstädte); BOE vom 14.4.2025, Eibar als Erinnerungsort (Protokoll von 6 Uhr früh); Público, „La Puerta del Sol y las proclamaciones“ (Machado und die Fahne in Segovia)',
        'Rebelión, „12 de abril de 1931“ (Machados Satz über Pappeln und Mandelblüten); Presentació „La proclamació de la República“ (Abreise des Königs über Cartagena und Marseille)'] },
    { title:'La tierra', when:'1931', date:'Membrío, Cáceres, 1931',
      hook:'En los latifundios del sur, los jornaleros esperan de la República una sola cosa: tierra.',
      recap:['En abril de 1931, unas elecciones municipales acaban con la monarquía: Alfonso XIII se marcha y la República llega sin violencia. Sus primeros mártires habían sido dos capitanes fusilados en Huesca.',
        'Im April 1931 beenden Kommunalwahlen die Monarchie: Alfons XIII. geht, und die Republik kommt ohne Gewalt. Ihre ersten Märtyrer waren zwei in Huesca erschossene Hauptleute.'],
      body:`Membrío es un pueblo de la provincia de Cáceres, cerca de la frontera con Portugal. Según el censo de 1930 tiene 2.294 habitantes, y más de la mitad no sabe leer ni escribir. En su término municipal, cuatro señores que viven en Madrid poseen 18.753 hectáreas. Todos los vecinos juntos tienen 1.881. Los cuatro dueños tienen, por tanto, diez veces más tierra que el pueblo entero, y casi nunca la pisan.

Membrío no es una excepción. En Andalucía, Extremadura y La Mancha dominan los latifundios, y la tierra está en pocas manos desde los repartos que siguieron a la Reconquista. Cuando la República prepara su reforma agraria, los técnicos descubren que en Andalucía cuarenta propietarios tienen 600.000 hectáreas solo en fincas de más de cinco mil, y que unas veinticinco familias son dueñas de un tercio de la tierra cultivada de Badajoz.

Los que trabajan esas tierras no son sus dueños. Son jornaleros: hombres que cada mañana, antes del amanecer, esperan en la plaza del pueblo a que el capataz los elija para un día de trabajo. Si hay siega o aceituna, se trabaja de sol a sol. Si no, no hay jornal, y en muchas casas no hay pan. Durante meses, el hambre es parte del calendario.

Por eso, para muchas familias del sur, la República no es una cuestión de banderas ni de constituciones. Es una cuestión de tierra. Muchos jornaleros están afiliados a sindicatos anarquistas o socialistas, y esperan algo muy concreto: el reparto.

El primero que tiene que responder es un viejo conocido. Francisco Largo Caballero, el sindicalista que había colaborado con el dictador, es ahora ministro de Trabajo. En pocas semanas firma dos decretos que cambian el campo: los propietarios deben contratar primero a los jornaleros de su propio municipio, y los salarios se negocian en jurados mixtos de patronos y obreros. Otro decreto del Gobierno obliga a cultivar las tierras que sus dueños dejan sin labrar.

Para los jornaleros, es poco y llega tarde. Para muchos propietarios, es un ataque intolerable: los salarios suben, ya no pueden contratar a quien quieren y, dicen, el Gobierno se ha puesto del lado de los sindicatos. Mientras tanto, desde Membrío llega al ministerio una carta que pide trabajo «para poder ganar el pan».

La gran ley de reforma agraria tardará más de un año. Y cuando por fin se apruebe, será gracias a alguien que quería exactamente lo contrario.`,
      q:[['Was zeigt das Beispiel Membrío?', ['Wie ungleich das Land verteilt war', 'Wie arm die Grenzregion zu Portugal war', 'Wie viele Bauern nicht lesen konnten'], 'Los cuatro dueños tienen, por tanto, diez veces más tierra que el pueblo entero', '¿Qué muestra el ejemplo de Membrío?', ['Lo desigual que era el reparto de la tierra', 'Lo pobre que era la frontera con Portugal', 'Cuántos campesinos no sabían leer']],
         ['Warum ärgerte viele Eigentümer das neue Dekret über die Gemeinden?', ['Sie durften keine Leute von auswärts mehr holen', 'Sie mussten ihr Land an Tagelöhner abgeben', 'Sie verloren ihr Stimmrecht im Dorf'], 'ya no pueden contratar a quien quieren', '¿Por qué el decreto sobre los municipios irritó a muchos propietarios?', ['Ya no podían traer jornaleros de fuera', 'Tenían que repartir sus tierras', 'Perdían el voto en su pueblo']],
         ['Was hatte Largo Caballero unter der Diktatur getan?', ['Er saß in ihren Lohnausschüssen', 'Er saß im Gefängnis des Diktators', 'Er war Bürgermeister von Madrid'], 'acepta sentarse en los comités que negocian salarios', '¿Qué hizo Largo Caballero durante la dictadura?', ['Participó en sus comités de salarios', 'Estuvo preso por orden del dictador', 'Fue alcalde de Madrid']]],
      keep:[['Membrío no es una excepción.', 'Membrío ist keine Ausnahme.'], ['Es una cuestión de tierra.', 'Es ist eine Frage des Landes.']],
      src:['Revista de Estudios Extremeños 2015, „La reforma agraria de 1932“ (Membrío: 18 753 gegen 1881 Hektar, 2294 Einwohner, mehr als die Hälfte Analphabeten, Brief an den Arbeitsminister; 40 Eigentümer in Andalusien mit 600 000 Hektar, 25 Familien mit einem Drittel des Ackerlands von Badajoz)',
        'Junta de Andalucía, „Atlas de Historia Económica de Andalucía“, Kapitel Grundbesitz (Ursprung in der Reconquista); Antonio Miguel Bernal, „Latifundios, jornaleros y paro agrícola“ (Anwerben auf dem Platz)',
        'Gaceta de Madrid, 15.4.1931 (Largo Caballero Arbeitsminister) und 8.5.1931 (Jurados mixtos); IUSLabor 3/2016, Dekret über die Gemeindegrenzen vom 28.4.1931; Ministerio de Agricultura, Bibliothek (Löhne 1930 und 1932, Zwangsbewirtschaftung)'] },
    { title:'Reformas', when:'1931–1932', date:'Madrid, 1931–1932',
      hook:'Una Constitución nueva, un ejército más pequeño y una frase que nadie olvidará.',
      recap:['En el sur, la tierra está en pocas manos y los jornaleros esperan de la República el reparto. Largo Caballero, ahora ministro de Trabajo, firma los primeros decretos, pero la gran reforma agraria se hace esperar.',
        'Im Süden gehört das Land wenigen, und die Tagelöhner erwarten von der Republik die Verteilung. Largo Caballero, jetzt Arbeitsminister, unterschreibt die ersten Dekrete, doch die große Agrarreform lässt auf sich warten.'],
      body:`En junio de 1931, los españoles eligen unas Cortes Constituyentes. Ganan con claridad los republicanos y los socialistas, y en otoño se discute la nueva Constitución, que se aprobará el 9 de diciembre. Por el camino hay tres debates que dicen mucho de lo que vendrá.

El primero es sobre las mujeres. En las Cortes solo hay tres diputadas, y dos de ellas, Clara Campoamor y Victoria Kent, se enfrentan el 1 de octubre. Kent, de izquierdas, pide aplazar el voto femenino: teme que muchas mujeres voten lo que les diga el cura. Campoamor responde que la libertad solo se aprende ejerciéndola. Gana Campoamor, por 161 votos contra 121. Desde entonces, en España votan las mujeres mayores de veintitrés años.

El segundo debate es sobre la Iglesia. En mayo, en Madrid y en otras ciudades, grupos de exaltados habían quemado conventos, y el Gobierno había tardado en intervenir. Ahora la Constitución separa la Iglesia del Estado, prepara la disolución de los jesuitas y prohíbe enseñar a las órdenes religiosas. El 13 de octubre, Manuel Azaña pronuncia una frase que lo perseguirá siempre: «España ha dejado de ser católica». Quería decir que la sociedad había cambiado, no que hubiera que perseguir a los católicos. Pero muchos creyentes la oyen como una declaración de guerra. Al día siguiente, Azaña es presidente del Gobierno.

El tercero no pasa por las Cortes. Es la reforma del Ejército, y la hace el propio Azaña como ministro de la Guerra. Hay demasiados oficiales para tan pocos soldados. Azaña ofrece a quien no quiera servir a la República retirarse con el sueldo entero, y miles aceptan. También cierra la Academia General Militar de Zaragoza. Su director se despide de los cadetes el 14 de julio de 1931 con un discurso lleno de reproches al Gobierno, apenas disimulados. Azaña lo reprende por escrito. El director se llama Francisco Franco.

Mientras tanto, la República abre miles de escuelas y manda a los pueblos más pobres maestros, libros, cine y teatro. Uno de esos grupos de teatro, La Barraca, recorre Castilla en camiones con obras del Siglo de Oro. Lo dirige un poeta de Granada que ya es famoso: Federico García Lorca.`,
      q:[['Warum war Victoria Kent gegen das Frauenwahlrecht?', ['Sie fürchtete den Einfluss der Pfarrer', 'Sie hielt Frauen für zu ungebildet', 'Ihre Partei wollte es ganz verbieten'], 'teme que muchas mujeres voten lo que les diga el cura', '¿Por qué Victoria Kent se oponía al voto femenino?', ['Temía la influencia de los curas', 'Creía que las mujeres eran incultas', 'Su partido quería prohibirlo del todo']],
         ['Wie meinte Azaña seinen Satz über die Kirche?', ['Als Befund über eine veränderte Gesellschaft', 'Als Aufruf, die Kirchen zu schließen', 'Als Kampfansage an die Gläubigen'], 'Quería decir que la sociedad había cambiado', '¿Qué quería decir Azaña con su frase?', ['Que la sociedad había cambiado', 'Que había que cerrar las iglesias', 'Que declaraba la guerra a los creyentes']],
         ['Wer hatte Franco die Akademie anvertraut, die Azaña schließt?', ['Der Diktator Primo de Rivera', 'König Alfons XIII. persönlich', 'General Berenguer'], 'el dictador le encarga dirigir la nueva Academia General Militar de Zaragoza', '¿Quién había puesto a Franco al frente de la Academia?', ['El dictador Primo de Rivera', 'El rey Alfonso XIII en persona', 'El general Berenguer']]],
      keep:[['Gana Campoamor, por 161 votos contra 121.', 'Campoamor gewinnt mit 161 zu 121 Stimmen.'], ['Hay demasiados oficiales para tan pocos soldados.', 'Es gibt zu viele Offiziere für so wenige Soldaten.']],
      src:['El Español, 1.10.2019, und Universität des Baskenlands, „El error histórico que no se cometió“ (Debatte Campoamor–Kent, 161 zu 121, ab 23 Jahren, drei Abgeordnete, Sorge um den Einfluss der Kirche)',
        'Wikipedia (englisch), „Military reform of Manuel Azaña“ (Schließung der Akademie, verfügt am 1.7., vollzogen am 14.7.1931); El Faro de Ceuta, „La Reforma Militar de la Ley Azaña“ (Ruhestand bei vollem Sold)',
        'Wikipedia (spanisch), „Constitución española de 1931“, „Quema de conventos de 1931“ und „La Barraca“; Diario de Sesiones, 13.10.1931 (Azañas Satz)'] },
    { title:'Sanjurjo y Casas Viejas', when:'1932–1933', date:'Sevilla y Casas Viejas, 1932–1933',
      hook:'Un general muy popular se subleva en Sevilla, y en un pueblo de Cádiz una choza arde toda la noche.',
      recap:['Las Cortes aprueban una Constitución con voto femenino y separación de Iglesia y Estado. Azaña, presidente del Gobierno, reduce el Ejército y cierra la academia que dirigía Franco.',
        'Das Parlament beschließt eine Verfassung mit Frauenwahlrecht und Trennung von Kirche und Staat. Azaña, jetzt Regierungschef, verkleinert das Heer und schließt die Akademie, die Franco leitete.'],
      body:`José Sanjurjo es el general más popular de España. Ha mandado tropas en Marruecos durante veinte años, el rey lo hizo marqués del Rif, y muchos oficiales africanistas lo ven como su jefe natural. El 10 de agosto de 1932, de madrugada, se subleva en Sevilla. Declara el estado de guerra en Andalucía y detiene al gobernador civil y al alcalde. Dice que no va contra la República, solo contra su Gobierno.

El golpe fracasa en menos de un día. En Madrid, el intento fracasa en pocas horas, y en Sevilla los obreros declaran la huelga general. Sanjurjo huye hacia Portugal, pero lo detienen en la provincia de Huelva antes de llegar a la frontera. Un tribunal lo condena a muerte, y el Gobierno le conmuta la pena por la de cadena perpetua.

La consecuencia es la contraria de la que buscaba. En septiembre, las Cortes aprueban dos leyes que llevaban meses atascadas: el Estatuto de Autonomía de Cataluña y la ley de reforma agraria. Las tierras de la vieja aristocracia se expropiarán sin indemnización. Parece el comienzo del reparto. No lo es. La reforma avanza muy despacio, con poco dinero y muchos trámites, y en los pueblos del sur la paciencia se acaba.

En enero de 1933, los anarquistas llaman a la revolución. En Casas Viejas, un pueblo pobre de la provincia de Cádiz, los jornaleros proclaman el comunismo libertario y atacan el cuartel de la Guardia Civil. Mueren un sargento y un guardia. El Gobierno envía a la Guardia de Asalto, un cuerpo creado por la República, al mando del capitán Manuel Rojas. Los rebeldes se refugian en la choza de un campesino al que llaman Seisdedos. Por la noche, los guardias la ametrallan y le prenden fuego, y dentro mueren ocho personas. Al amanecer, Rojas hace sacar de sus casas a una docena de vecinos, los lleva ante las ruinas humeantes y los fusila. En total mueren veintidós vecinos, entre ellos dos mujeres y un niño, y tres guardias.

Rojas declarará después que cumplía órdenes de Madrid de no hacer prisioneros. Azaña lo negó siempre, y esa orden nunca se probó. Rojas fue condenado a prisión. Pero el daño ya estaba hecho: la República que había prometido tierra a los jornaleros había fusilado a jornaleros desarmados. La derecha y la izquierda sacaron, por razones opuestas, la misma conclusión: Azaña había fracasado.

En noviembre de 1933 habrá elecciones. Por primera vez votarán las mujeres.`,
      q:[['Was bewirkte Sanjurjo mit seinem Putsch, ohne es zu wollen?', ['Die Agrarreform kam schneller durch', 'Die Monarchie kehrte kurz zurück', 'Azaña trat sofort zurück'], 'La consecuencia es la contraria de la que buscaba.', '¿Qué consiguió Sanjurjo sin quererlo?', ['Que la reforma agraria se aprobara antes', 'Que volviera la monarquía por un tiempo', 'Que Azaña dimitiera enseguida']],
         ['Warum ist Casas Viejas mehr als ein niedergeschlagener Aufstand?', ['Wehrlose Gefangene wurden erschossen', 'Die Aufständischen töteten Dutzende Guardias', 'Das ganze Dorf wurde niedergebrannt'], 'los lleva ante las ruinas humeantes y los fusila', '¿Por qué Casas Viejas es más que una revuelta aplastada?', ['Fusilaron a presos desarmados', 'Los rebeldes mataron a decenas de guardias', 'Quemaron el pueblo entero']],
         ['Was hatte Azaña 1931 Offizieren angeboten, die der Republik nicht dienen wollten?', ['Den Abschied bei vollem Sold', 'Eine Beförderung in Marokko', 'Eine Amnestie für frühere Putsche'], 'retirarse con el sueldo entero', '¿Qué había ofrecido Azaña en 1931 a los oficiales que no querían servir a la República?', ['Retirarse con el sueldo entero', 'Un ascenso en Marruecos', 'Una amnistía por golpes anteriores']]],
      keep:[['El golpe fracasa en menos de un día.', 'Der Putsch scheitert in weniger als einem Tag.'], ['No lo es.', 'Ist es nicht.']],
      src:['El Debate, 10.8.2024, „La Sanjurjada, el primer intento de golpe de Estado contra la II República“ (Ablauf, Festnahmen, Flucht, Folgen: Statut und Agrarreform); UC3M, Kurs Geschichte Spaniens, „Sanjurjada“ (Kriegsrecht, Todesurteil umgewandelt); Wikipedia (englisch), „José Sanjurjo“ (Marqués del Rif)',
        'Ministerio de Agricultura, Bibliothek (Gesetz vom 15.9.1932, entschädigungslose Enteignung der Grandeza)',
        'Público, „La matanza de Casas Viejas“ (Ramón J. Sender: 19 Männer, zwei Frauen, ein Kind, drei Guardias); El Debate, 10.1.2023 (Sergeant und Guardia am Posten, Befehl der Regierung, Rojas); Público, „Masacre de Casas Viejas“ (acht Tote in der Hütte)',
        'Enciclopèdia Catalana, „fets de Casas Viejas“ (Rojas verurteilt); Moncloa.com, 25.8.2025 (ein Dutzend Gefangene erschossen)'] },
    { title:'Las urnas', when:'nov 1933', date:'Madrid, noviembre de 1933',
      hook:'Por primera vez votan las mujeres, y el resultado sorprende incluso a quienes lo celebran.',
      recap:['El general Sanjurjo fracasa en su golpe de 1932, y en Casas Viejas los guardias de asalto fusilan a campesinos desarmados. El escándalo hunde la confianza en el Gobierno de Azaña.',
        'General Sanjurjo scheitert 1932 mit seinem Putsch, und in Casas Viejas erschießen Sturmgardisten wehrlose Bauern. Der Skandal zerstört das Vertrauen in Azañas Regierung.'],
      body:`El 19 de noviembre de 1933, casi siete millones de mujeres pueden votar por primera vez en unas elecciones generales. El resultado es un vuelco. La CEDA, una coalición católica de derechas dirigida por José María Gil-Robles, consigue 115 diputados y se convierte en el partido más grande de las Cortes. Los radicales de Alejandro Lerroux, republicanos de centro, sacan 102. Los socialistas caen de 115 a 59.

Muchos culparon enseguida a las mujeres, como había temido Victoria Kent. Los historiadores lo ven de otra manera. La izquierda se presentó dividida, republicanos por un lado y socialistas por otro, con una ley electoral que premiaba a las coaliciones. Los anarquistas pidieron no votar. Y dos años de gobierno habían desgastado a todos. Un detalle irónico: ni Campoamor ni Kent consiguen escaño.

Los historiadores discuten si la CEDA era fascista. Lo que está claro es que Gil-Robles nunca había declarado su lealtad a la República. Su plan lo explica en público: primero apoyar al Gobierno, después entrar en él y al final presidirlo para cambiar la Constitución. Sus juventudes hablan cada vez con más dureza. A su derecha, monárquicos y carlistas van más lejos: piden dinero y armas a la Italia de Mussolini.

Pocas semanas antes de las elecciones, en el Teatro de la Comedia de Madrid, un abogado de treinta años había fundado un partido nuevo. Se llama José Antonio Primo de Rivera y es el hijo mayor del dictador. Su partido, Falange Española, quiere un Estado autoritario y jerárquico, y en el discurso de fundación defiende «la dialéctica de los puños y de las pistolas» cuando se ofende a la Patria. En noviembre sale elegido diputado por Cádiz.

Lerroux gobierna con los votos de la CEDA. Muchas reformas se frenan o se deshacen, y en abril de 1934 una amnistía saca de la cárcel a Sanjurjo, que se instala en Estoril, en Portugal.

En la izquierda crece el miedo, y no solo por lo que pasa en España. En Alemania gobierna Hitler desde enero de 1933. En febrero de 1934, en Austria, el canciller católico Engelbert Dollfuss aplasta a los socialistas con el ejército y prohíbe los partidos. Muchos socialistas españoles miran a Gil-Robles y ven a un Dollfuss. Largo Caballero, el antiguo colaborador del dictador, habla ahora abiertamente de revolución.`,
      q:[['Was sehen Historiker als Hauptgrund für die Niederlage der Linken?', ['Ihre Spaltung bei einem Wahlrecht für Bündnisse', 'Die Stimmen der Frauen, die dem Pfarrer folgten', 'Einen Wahlbetrug der Regierung in den Provinzen'], 'La izquierda se presentó dividida', '¿Qué ven los historiadores como causa principal de la derrota de la izquierda?', ['La división, con una ley que premiaba coaliciones', 'El voto de las mujeres a favor de la Iglesia', 'Un fraude electoral del Gobierno en provincias']],
         ['Was machte Gil-Robles für Republikaner verdächtig?', ['Er bekannte sich nie zur Republik', 'Er wollte den König zurückholen', 'Er hatte die Falange gegründet'], 'Gil-Robles nunca había declarado su lealtad a la República', '¿Qué hacía sospechoso a Gil-Robles para los republicanos?', ['Nunca se declaró leal a la República', 'Quería traer de vuelta al rey', 'Había fundado la Falange']],
         ['Wer war der Vater des Gründers der Falange?', ['Der General, der 1923 putschte', 'Der General, der Annual untersuchte', 'Der Hochkommissar in Marokko'], 'el capitán general de Cataluña, Miguel Primo de Rivera, da un golpe de Estado en Barcelona', '¿Quién era el padre del fundador de Falange?', ['El general que dio el golpe de 1923', 'El general que investigó Annual', 'El alto comisario en Marruecos']]],
      keep:[['El resultado es un vuelco.', 'Das Ergebnis ist ein Umschwung.'], ['Los historiadores lo ven de otra manera.', 'Die Historiker sehen das anders.']],
      src:['Wikipedia (englisch), „1933 Spanish general election“ (CEDA 115, Radikale 102, PSOE 59, Wahlrecht begünstigt Bündnisse); Muy Interesante, „Gil-Robles y la CEDA“ (6,8 Millionen Wählerinnen, kein Bekenntnis zur Republik, Plan in drei Schritten, Monarchisten und Karlisten bitten Italien um Geld und Waffen)',
        'UC3M, Kurs Geschichte Spaniens, „Las elecciones de noviembre de 1933“ (Spaltung der Linken, Aufruf der CNT zur Enthaltung); Revista Historia Autónoma 11 (2017), zum Frauenwahlrecht 1933; Ana Pujol-Soliano, Historia Digital 2018 (Campoamor und Kent ohne Sitz)',
        'Wikipedia (englisch), „José Antonio Primo de Rivera“ und „Falange Española“ (Gründung am 29.10.1933 im Teatro de la Comedia, Abgeordneter für Cádiz); Álvaro de Diego, Universität San Pablo-CEU (Satz aus der Gründungsrede)',
        'Fernando del Rey, CEPC 2013 (Sanjurjo ab April 1934 in Estoril); Jot Down, „Asturias, octubre 1934“ (Dollfuss im Februar 1934); UC3M, „La Revolución de Octubre de 1934“ (Largo Caballero spricht von Revolution)'] },
    { title:'Asturias', when:'oct 1934', date:'Asturias y Barcelona, octubre de 1934',
      hook:'Tres ministros entran en el Gobierno, y en las minas de Asturias empieza una revolución.',
      recap:['En 1933 gana la derecha católica de Gil-Robles, que no se declara republicana, y nace la Falange de José Antonio Primo de Rivera. En la izquierda crece el miedo a un fascismo español.',
        'Ende 1933 gewinnt die katholische Rechte von Gil-Robles, die sich nicht zur Republik bekennt, und José Antonio Primo de Rivera gründet die Falange. Auf der Linken wächst die Angst vor einem spanischen Faschismus.'],
      body:`El 4 de octubre de 1934, Gil-Robles da el segundo paso de su plan: tres ministros de la CEDA entran en el Gobierno de Lerroux. Es legal, porque la CEDA es el partido con más diputados. Pero para la izquierda es la antesala del fascismo. Esa misma noche, la UGT convoca una huelga general revolucionaria.

En casi toda España, la huelga se apaga en pocos días. En Barcelona, el presidente de la Generalitat, Lluís Companys, proclama el 6 de octubre el «Estado Catalán de la República Federal Española». A medianoche, las tropas del general Domingo Batet rodean el palacio de la Generalitat, y Companys se rinde de madrugada. El Estado Catalán dura unas diez horas. Companys y su Gobierno acaban en la cárcel, y la autonomía catalana queda suspendida.

En Asturias es otra cosa. Allí socialistas, anarquistas y comunistas se han unido, y los mineros saben usar la dinamita. En tres días controlan el centro de la región: las cuencas mineras, las fábricas de armas y buena parte de Oviedo. La revolución también tiene su violencia. Al final se cuentan 58 iglesias destruidas y 34 sacerdotes y religiosos asesinados, entre ellos los profesores de un colegio de Turón.

En Madrid, el ministro de la Guerra recurre a un general en quien confía: Francisco Franco. Desde el ministerio, Franco dirige las operaciones a distancia. Su consejo es traer tropas de Marruecos, porque los reclutas jóvenes no podrán con los mineros. El presidente de la República, que desconfía de Franco, pone al frente sobre el terreno a un general republicano, Eduardo López Ochoa. Pero la fuerza de choque es la Legión y los Regulares marroquíes, con un viejo africanista, Juan Yagüe. Tropas coloniales luchan en la Península contra obreros españoles.

El 19 de octubre, los últimos mineros se rinden. Mueren entre 1.400 y casi 2.000 personas, la gran mayoría del lado revolucionario. Después llega la represión: fusilamientos sin juicio, torturas en los cuarteles, de las que se hace tristemente famoso un comandante de la Guardia Civil, Lisardo Doval, y entre quince mil y treinta mil detenidos. Entre ellos, Largo Caballero.

Octubre de 1934 dejó a España con dos relatos opuestos. Para la derecha, la izquierda había demostrado que no aceptaba perder unas elecciones. Para la izquierda, el Ejército de África había hecho en Asturias una guerra colonial contra los obreros. Los dos relatos tenían parte de verdad. Y casi todos los que dirigieron la represión volverán a aparecer en esta historia.`,
      q:[['Was meint der Satz über die zwei Deutungen?', ['Jede Seite sah nur die Schuld der anderen', 'Die Historiker sind sich heute einig', 'Beide Seiten gaben eigene Fehler zu'], 'Octubre de 1934 dejó a España con dos relatos opuestos.', '¿Qué quiere decir lo de los dos relatos opuestos?', ['Que cada lado solo veía la culpa del otro', 'Que hoy los historiadores están de acuerdo', 'Que los dos lados reconocieron sus errores']],
         ['Welche Rolle spielte Franco im Oktober 1934?', ['Er lenkte den Einsatz von Madrid aus', 'Er führte die Truppen in Oviedo selbst an', 'Er verhandelte mit den Bergleuten'], 'Franco dirige las operaciones a distancia', '¿Qué papel tuvo Franco en octubre de 1934?', ['Dirigió las operaciones desde Madrid', 'Mandó en persona las tropas en Oviedo', 'Negoció la rendición con los mineros']],
         ['Welche Methode aus Marokko kehrt in Asturien wieder?', ['Gewalt gegen die Zivilbevölkerung', 'Die Landung von Truppen von See aus', 'Der Freikauf von Gefangenen gegen Geld'], 'la violencia contra la población civil se convirtió en un método', '¿Qué método aprendido en Marruecos reaparece en Asturias?', ['La violencia contra la población civil', 'El desembarco de tropas desde el mar', 'El pago de rescates por los prisioneros']]],
      keep:[['En Asturias es otra cosa.', 'In Asturien ist es etwas anderes.'], ['Los dos relatos tenían parte de verdad.', 'Beide Deutungen waren zum Teil wahr.']],
      src:['Wikipedia (englisch), „Revolution of 1934“ und „Asturian Revolution of 1934“ (Regierung vom 4.10. mit drei CEDA-Ministern, Generalstreik der UGT, in drei Tagen das Zentrum Asturiens, Franco als Berater des Kriegsministers, López Ochoa, Afrika-Heer, 1700 und 260 Tote, 15 000 bis 30 000 Gefangene)',
        'Jorge Vilches, UCM, „Companys: el Estado catalán duró una noche“ (Kriegsrecht um 21 Uhr, Belagerung um Mitternacht); El Debate, 30.1.2022 (zehn Stunden); Diari de Tarragona, 6.10.2017 (Autonomie ausgesetzt)',
        'John F. Coverdale, „La fundación del Opus Dei“, Kapitel „La revolución de 1934“ (58 Kirchen, 34 Priester und Ordensleute); Wikipedia (englisch), „Revolution of 1934“ (Angriff auf die Schule der Brüder in Turón); Jot Down, „Asturias, octubre 1934“ (rund 1400 Tote)',
        'Liverpool University Press, „Unite, Proletarian Brothers!“ (Lisardo Doval und die Folter); El Salto, „Asturies 1934, el sangriento laboratorio de una guerra colonial“ (Afrikanisten in der Niederschlagung); Hispanopedia, „Revolución de 1934“ (Casanova und Ranzato zur Wirkung)'] },
    { title:'Febrero', when:'feb–jun 1936', date:'Madrid, febrero a junio de 1936',
      hook:'Unas elecciones muy reñidas, un país cada vez más dividido y unos generales que ya hacen planes.',
      recap:['En octubre de 1934, la entrada de la CEDA en el Gobierno desata una huelga revolucionaria. En Asturias, los mineros resisten dos semanas, y Franco dirige desde Madrid una represión con tropas de África.',
        'Im Oktober 1934 löst der Eintritt der CEDA in die Regierung einen revolutionären Streik aus. In Asturien halten die Bergleute zwei Wochen durch, und Franco lenkt von Madrid aus die Niederschlagung mit Truppen aus Afrika.'],
      body:`El 8 de febrero de 1936, ocho días antes de las elecciones, varios militares se reúnen en un restaurante de Madrid. Hablan de lo que harán si gana la izquierda. Es un dato importante: la idea de un golpe no nace del resultado, sino que ya lo está esperando.

El 16 de febrero, la izquierda se presenta unida en el Frente Popular: republicanos, socialistas y comunistas. Gana, y la ley electoral, que premia al vencedor, convierte una ventaja pequeña en votos en una mayoría amplia de escaños. Cuánto de esa mayoría salió limpio de las urnas es otra cuestión. En 2017, dos historiadores documentaron actas falsificadas en varias provincias y decisiones de las nuevas Cortes que quitaron escaños a la oposición. Según ellos, la votación fue en general limpia y el recuento no. Sus críticos creen que exageran. Los propios autores insisten en que nada de eso justifica un golpe.

Al día siguiente de las elecciones, el general Franco, jefe del Estado Mayor, intenta que el Gobierno declare el estado de guerra. No lo consigue. Azaña vuelve a presidir el Gobierno, y una amnistía saca de la cárcel a Companys y a miles de presos de octubre de 1934.

El nuevo Gobierno aleja de Madrid a los generales sospechosos: Franco a Canarias, Manuel Goded a Baleares y Emilio Mola a Pamplona. El 8 de marzo, antes de partir, varios de ellos se reúnen en una casa de Madrid y acuerdan preparar un alzamiento. Mola, otro africanista, se convierte en el «Director» de la conspiración. Su primera instrucción secreta, del 25 de mayo, advierte que «la acción ha de ser en extremo violenta».

Mientras tanto, el país se calienta. Hay huelgas, ocupaciones de fincas y de ayuntamientos, iglesias quemadas y atentados de pistoleros de uno y otro lado. Tras un ataque falangista contra el socialista Luis Jiménez de Asúa, el Gobierno ilegaliza la Falange y encarcela a José Antonio Primo de Rivera. Entre febrero y julio, la violencia política causa entre 384 y unos 480 muertos, según los recuentos más recientes. En abril, las Cortes destituyen al presidente de la República, Niceto Alcalá-Zamora, y en mayo Azaña ocupa su puesto.

En las Cortes, la voz más dura de la derecha ya no es Gil-Robles, sino un monárquico que fue ministro de Hacienda de Primo de Rivera: José Calvo Sotelo. Ha rechazado la República desde el primer día, y cada vez que denuncia el desorden, la izquierda le acusa de llamar a los cuarteles.`,
      q:[['Was zeigt das Treffen vom 8. Februar?', ['Der Gedanke an einen Putsch war älter als die Wahl', 'Die Generäle wollten die Wahl verschieben', 'Die Rechte rechnete fest mit dem Sieg'], 'la idea de un golpe no nace del resultado', '¿Qué muestra la reunión del 8 de febrero?', ['Que la idea del golpe era anterior al resultado', 'Que los generales querían aplazar las elecciones', 'Que la derecha daba por segura su victoria']],
         ['Was behaupten die Autoren der Studie von 2017?', ['Gewählt wurde sauber, gezählt nicht', 'Eigentlich hatte die Rechte gewonnen', 'Ein Putsch war damit gerechtfertigt'], 'la votación fue en general limpia y el recuento no', '¿Qué sostienen los autores del estudio de 2017?', ['Que se votó limpio, pero se contó mal', 'Que en realidad había ganado la derecha', 'Que eso justificaba un golpe']],
         ['Was hatte Franco 1934 für die Regierung getan?', ['Er lenkte die Niederschlagung in Asturien', 'Er öffnete die Militärakademie in Saragossa wieder', 'Er nahm General Sanjurjo in Huelva fest'], 'Franco dirige las operaciones a distancia', '¿Qué había hecho Franco para el Gobierno en 1934?', ['Dirigir la represión de Asturias', 'Reabrir la Academia de Zaragoza', 'Detener a Sanjurjo en Huelva']]],
      keep:[['No lo consigue.', 'Es gelingt ihm nicht.'], ['Mientras tanto, el país se calienta.', 'Unterdessen heizt sich das Land auf.']],
      src:['Dialnet, Aufsatz zur Militärverschwörung von 1936 (Treffen im Restaurant Cuevas am 8.2.1936); core.ac.uk, „Navarra y País Vasco, 1936: conspiración contra la República“ (Treffen am 8.3. bei José Delgado, Franco reist am Tag darauf ab); El Debate, 18.7.2024 (Versetzungen von Franco, Goded und Mola)',
        'Vozpópuli, 16.2.2026, und Diario de Avisos, 2017, zu Manuel Álvarez Tardío und Roberto Villa García, „1936. Fraude y violencia en las elecciones del Frente Popular“ (2017); Historia Contemporánea 58 (2018), „Revisando el revisionismo“ (Kritik); Arbor, Dezember 2017 (keine Rechtfertigung des Putsches)',
        'UC3M, Kurs Geschichte Spaniens, „Conspiración antirrepublicana“ (Franco und Goded drängen die Regierung, Mola als „Director“); VSCW, „General Mola’s Secret Instructions“; Xunta de Galicia, Unterrichtsmaterial (Wortlaut der Anweisung)',
        'Araucaria 56 (2024), „Fuego cruzado: la primavera de 1936“ (384 Tote nach González Calleja, andere Zählungen gut ein Viertel mehr); Julián Casanova, „The Spanish Republic and Civil War“, Zeittafel (Amnestie, Anschlag auf Jiménez de Asúa, Verbot der Falange); Wikipedia (englisch), „Assassination of José Calvo Sotelo“'] },
    { title:'Julio', when:'11–16 jul 1936', date:'Londres y Madrid, julio de 1936',
      hook:'Un avión despega de Londres con turistas que no lo son, y en Madrid una noche de venganza lo cambia todo.',
      recap:['El Frente Popular gana las elecciones de febrero de 1936, con un recuento que todavía se discute. Los generales alejados de Madrid preparan un golpe, la violencia política crece y Calvo Sotelo se convierte en la voz más dura de la derecha.',
        'Die Volksfront gewinnt die Wahl vom Februar 1936, mit einer Auszählung, über die noch heute gestritten wird. Die aus Madrid versetzten Generäle bereiten einen Putsch vor, die politische Gewalt wächst, und Calvo Sotelo wird zur härtesten Stimme der Rechten.'],
      body:`Londres, sábado 11 de julio de 1936. En el aeródromo de Croydon despega un pequeño avión de pasajeros, un De Havilland Dragon Rapide. Oficialmente lleva a tres turistas británicos que van de caza. Quien ha organizado el viaje es Luis Bolín, corresponsal en Londres del diario monárquico ABC. Y quien lo paga es Juan March.

Merece la pena detenerse en él. Juan March empezó en Mallorca con el contrabando de tabaco y llegó a ser el hombre más rico de España. Durante la monarquía consiguió el monopolio del tabaco en Marruecos, y la República lo acusó de haberlo obtenido con sobornos. Pasó diecisiete meses en la cárcel de Alcalá de Henares esperando juicio, y en noviembre de 1933 desapareció con ayuda de un carcelero y cruzó a Gibraltar. Ahora paga un avión que debe recoger en Canarias a un general.

Mientras el avión vuela hacia el sur, Madrid vive su peor semana. El domingo 12 de julio, por la noche, unos pistoleros de extrema derecha asesinan en la calle al teniente José del Castillo, un oficial de la Guardia de Asalto que entrenaba a las milicias socialistas. Sus compañeros quieren venganza.

Pocas horas después, a las tres de la madrugada, una camioneta de la Guardia de Asalto se detiene ante la casa de José Calvo Sotelo. La manda un capitán de la Guardia Civil cercano a los socialistas, Fernando Condés. Calvo Sotelo alega su inmunidad de diputado, pero acepta acompañarlos. En la camioneta, un militante socialista, Luis Cuenca, escolta de Indalecio Prieto, le dispara dos tiros en la nuca. Dejan el cuerpo en el cementerio.

Es un crimen sin precedentes: entre los asesinos había agentes del Estado, y la víctima era el jefe de la oposición monárquica. La reacción del Gobierno es lenta. Para muchos conservadores que no querían un golpe, es la prueba de que el Estado ya no los protege.

Durante cuarenta años, la dictadura contó que este crimen provocó el alzamiento. Las fechas dicen otra cosa. El avión de Croydon había despegado dos días antes, Mola llevaba meses preparando el golpe y los monárquicos estaban en contacto con la Italia fascista desde mucho antes. El asesinato no causó la sublevación. Le dio una justificación y ayudó a decidirse a algunos que todavía dudaban.

El 14 de julio, el Dragon Rapide aterriza en Gran Canaria. El general que debe recoger es el comandante militar de las islas.`,
      q:[['Warum widerlegt das Flugzeug die alte Erklärung des Putsches?', ['Es startete schon vor dem Mord', 'Es gehörte der Regierung in Madrid', 'Es sollte Calvo Sotelo außer Landes bringen'], 'El avión de Croydon había despegado dos días antes', '¿Por qué el avión desmiente la vieja explicación del golpe?', ['Despegó antes del asesinato', 'Era del Gobierno de Madrid', 'Debía sacar del país a Calvo Sotelo']],
         ['Was machte den Mord an Calvo Sotelo beispiellos?', ['Unter den Tätern waren Beamte des Staates', 'Er war damals Chef der Regierung in Madrid', 'Er wurde mitten im Parlament erschossen'], 'entre los asesinos había agentes del Estado', '¿Qué hizo del asesinato de Calvo Sotelo algo sin precedentes?', ['Entre los asesinos había agentes del Estado', 'Era en ese momento el jefe del Gobierno', 'Lo mataron en plena sesión de las Cortes']],
         ['Unter wem war Calvo Sotelo Minister gewesen?', ['Unter dem Diktator Primo de Rivera', 'Unter Lerroux in der Republik', 'Unter Azaña nach 1931'], 'un monárquico que fue ministro de Hacienda de Primo de Rivera', '¿Con quién había sido ministro Calvo Sotelo?', ['Con el dictador Primo de Rivera', 'Con Lerroux, ya en la República', 'Con Azaña después de 1931']]],
      keep:[['Merece la pena detenerse en él.', 'Es lohnt sich, bei ihm innezuhalten.'], ['Las fechas dicen otra cosa.', 'Die Daten sagen etwas anderes.']],
      src:['Asociación de Amigos del Museo del Aire, „El histórico vuelo del Dragon Rapide“ (Start in Croydon am 11.7., Landung in Gando am 14.7., Juan March zahlt, Bolín); Paul Preston, „Franco“ (angebliche Jagdreise der drei Passagiere); VSCW, „Dragon Rapide airplane“ (das Flugzeug startete zwei Tage vor dem Mord)',
        'Biografías y Vidas, „Juan March“ (Tabakmonopol in Marokko, Schmuggel); Papers Past: Star (Christchurch), 4.11.1933, und Hawera Star, 6.11.1933 (18 Monate Haft in Alcalá, Vorwurf der Bestechung, Flucht nach Gibraltar); Evening Star, 16.5.1934 („Spain’s richest man“); Time, 1933 (Hilfe eines Wärters)',
        'Wikipedia (englisch), „José Castillo (police officer)“ und „Assassination of José Calvo Sotelo“; Dialnet, Aufsatz nach Ian Gibson und Hugh Thomas (Condés, Cuenca, zwei Schüsse, 3 Uhr früh); El Debate, 11.7.2024 (Cuenca, Pontejos)',
        'eldiario.es, zu Ángel Viñas (frühe Kontakte der Monarchisten mit Italien, Mola als „Director“)'] },
    { title:'Dragon Rapide', when:'17–20 jul 1936', date:'Melilla, Canarias, Pamplona y Estoril, julio de 1936',
      hook:'En Melilla, una tarde de julio, alguien se adelanta un día.',
      recap:['Un avión pagado por Juan March despega de Londres hacia Canarias. En Madrid son asesinados el teniente Castillo y, horas después, el diputado Calvo Sotelo, pero el golpe estaba preparado desde mucho antes.',
        'Ein von Juan March bezahltes Flugzeug startet in London Richtung Kanaren. In Madrid werden Leutnant Castillo und Stunden später der Abgeordnete Calvo Sotelo ermordet, doch der Putsch war längst vorbereitet.'],
      body:`Melilla, viernes 17 de julio de 1936. El golpe está fijado para el día siguiente, pero uno de los conjurados es un confidente y avisa a un teniente de alcalde republicano. Al verse descubiertos, los oficiales se adelantan. Por la tarde sacan a la Legión y a los Regulares a la calle, detienen al general Manuel Romerales, que se niega a sumarse, y toman la ciudad. En pocas horas caen Ceuta y Tetuán. Romerales será fusilado, y también el alcalde de Melilla. Quince años después de Annual, todo vuelve a empezar en Melilla.

En Canarias, Franco tiene un problema: el avión lo espera en Gran Canaria, pero él vive en Tenerife. El 16 de julio muere de un disparo el general Amado Balmes, comandante militar de Gran Canaria. La versión oficial habla de un accidente; el historiador Ángel Viñas sostiene que fue un asesinato. El entierro da a Franco la excusa para viajar a Las Palmas sin despertar sospechas. El 18 por la mañana declara el estado de guerra en las islas, a mediodía sube al Dragon Rapide y, tras una noche en Casablanca, el 19 aterriza en Tetuán.

En la Península, el 18 de julio se sublevan Sevilla, Cádiz y Córdoba. Casares Quiroga dimite, y Azaña encarga a Diego Martínez Barrio un Gobierno capaz de negociar. Martínez Barrio llama por teléfono a Mola, que le contesta que es demasiado tarde. El 19, el nuevo presidente del Gobierno, José Giral, entrega armas a los sindicatos y partidos obreros, algo que sus antecesores se habían negado a hacer.

Ese día se subleva Mola en Pamplona. En Burgos, el general Domingo Batet, el mismo que en 1934 había detenido a Companys, se niega a sumarse, y sus propios oficiales lo detienen. Tres días antes, Mola le había dado su palabra de honor de que no se sublevaría.

El 20 de julio, en Estoril, Sanjurjo, el jefe previsto del alzamiento, sube a una avioneta para volar a Burgos. Según el piloto, el aparato lleva demasiado peso: en el equipaje van los uniformes de gala del general. La avioneta se estrella al despegar. Sanjurjo muere y el piloto se salva.

En Barcelona, el general Goded se ha rendido la tarde anterior. En Madrid cae ese día, tras un asalto sangriento, el cuartel de la Montaña. La sublevación ha fracasado en las grandes ciudades y en las regiones industriales. Ha triunfado en Navarra, Castilla la Vieja, Galicia, Sevilla, Zaragoza y Marruecos. Como golpe, ha fracasado. Como guerra, acaba de empezar.`,
      q:[['Warum begann der Aufstand in Melilla einen Tag zu früh?', ['Die Verschwörer fühlten sich entdeckt', 'Franco gab den Befehl dazu aus Kanarien', 'Die Regierung griff die Kasernen an'], 'Al verse descubiertos, los oficiales se adelantan.', '¿Por qué empezó la sublevación de Melilla un día antes?', ['Los conjurados se vieron descubiertos', 'Franco dio la orden desde Canarias', 'El Gobierno atacó los cuarteles']],
         ['Was zeigt die Geschichte von General Batet über Mola?', ['Er brach sein Ehrenwort', 'Er wollte Batet für sich gewinnen', 'Er zögerte bis zuletzt'], 'Mola le había dado su palabra de honor de que no se sublevaría', '¿Qué muestra la historia del general Batet sobre Mola?', ['Que rompió su palabra de honor', 'Que quería ganarse a Batet', 'Que dudó hasta el último momento']],
         ['Was hatte Batet im Oktober 1934 getan?', ['Er beendete den katalanischen Staat', 'Er führte die Truppen in Asturien', 'Er verhaftete Largo Caballero'], 'las tropas del general Domingo Batet rodean el palacio de la Generalitat', '¿Qué había hecho Batet en octubre de 1934?', ['Acabar con el Estado Catalán', 'Mandar las tropas en Asturias', 'Detener a Largo Caballero']]],
      keep:[['Como golpe, ha fracasado.', 'Als Putsch ist er gescheitert.'], ['Como guerra, acaba de empezar.', 'Als Krieg hat er gerade erst begonnen.']],
      src:['Libertad Digital, 19.7.2019 (ein Spitzel warnt den Stellvertreter des Bürgermeisters); Wikipedia (englisch), „July 1936 military uprising in Melilla“; La Nación, 2026, „Ceuta y Melilla, donde comenzó la Guerra Civil“ (Romerales und der Bürgermeister erschossen)',
        'Wikipedia (englisch), „Spanish coup of July 1936“ (Tod von Balmes, Montaña, Goded); UC3M, Kurs Geschichte Spaniens, „La sublevación militar de julio de 1936“ (Viñas zu Balmes); Universitat de València, Chronik 1936 (Franco nach Las Palmas, Anruf bei Mola, Batet in Burgos verhaftet); El Faro de Ceuta, 28.4.2019 (Flug über Agadir und Casablanca, Mola am 19.)',
        'VSCW, „Monumento a la memoria del general Mola“ (Ehrenwort an Batet am 16.7.); Muy Interesante, „Sanjurjo, un vuelo breve y mortal“ (Pilot Ansaldo, Gepäck); The Objective, 29.12.2024 (Martínez Barrio gegen die Waffenausgabe)'] },
    { title:'Puente aéreo', when:'jul–sep 1936', date:'Tetuán, Bayreuth y Londres, verano de 1936',
      hook:'El mejor ejército de los sublevados está atrapado al otro lado del Estrecho.',
      recap:['El 17 de julio de 1936 el golpe empieza en Melilla. Franco vuela a Tetuán, Sanjurjo muere en un accidente y la sublevación fracasa en Madrid y Barcelona: el golpe se convierte en guerra.',
        'Am 17. Juli 1936 beginnt der Putsch in Melilla. Franco fliegt nach Tetuán, Sanjurjo stirbt bei einem Unfall, und in Madrid und Barcelona scheitert der Aufstand: Aus dem Putsch wird ein Krieg.'],
      body:`Franco tiene en Marruecos las mejores tropas de España, la Legión y los Regulares, pero no puede llevarlas a la Península. La mayor parte de la Armada sigue con la República, y sus barcos vigilan el Estrecho. Hacen falta aviones.

Pocos días después del golpe, Franco pide aviones de transporte a Hitler y a Mussolini. Para llegar a Alemania usa un medio poco común: un avión correo de la Lufthansa que había hecho escala en Canarias y que sus hombres han retenido. En él viajan a Berlín un capitán español y dos alemanes que viven en Marruecos. Uno de ellos, el comerciante Johannes Bernhardt, tiene amigos en el partido nazi.

Hitler está en Bayreuth, en el festival de Wagner. La noche del 25 de julio, al volver de la ópera, recibe a los enviados y lee la carta de Franco. Esa misma noche decide ayudar, y más de lo que le piden: en vez de diez aviones Junkers, manda veinte, y además seis aviones de caza. La operación recibe un nombre sacado de Wagner: Feuerzauber, «fuego mágico».

Mussolini duda un poco más, pero en cuarenta y ocho horas decide lo mismo. Sus primeros bombarderos salen de Cerdeña el 30 de julio. No todos llegan: algunos caen al mar o aterrizan en territorio francés, y la intervención italiana queda al descubierto el primer día.

Desde el 29 de julio, los Junkers cruzan el Estrecho una y otra vez. En dos meses llevan a la Península a más de catorce mil soldados y quinientas toneladas de material. Es el primer gran puente aéreo militar de la historia. Sin él, la sublevación habría tenido muy difícil salir de Marruecos y del norte.

¿Y la República? Pide ayuda a Francia, gobernada por el socialista Léon Blum, que al principio quiere venderle aviones. Pero su Gobierno está dividido, la derecha francesa protesta y el Gobierno británico no quiere riesgos. Blum cambia de idea y propone un acuerdo: nadie enviará armas a España. Lo firman veintisiete países, entre ellos Alemania, Italia, Portugal y la Unión Soviética, y un comité en Londres debe vigilar su cumplimiento. Alemania e Italia lo incumplen desde el primer día, mientras aseguran a los británicos lo contrario; la Unión Soviética, desde octubre. Para el embajador de Estados Unidos, la no intervención es una farsa. Para la República significa algo muy concreto: las democracias no le venderán armas.`,
      q:[['Warum brauchte Franco ausgerechnet Flugzeuge?', ['Die Flotte blieb größtenteils bei der Republik', 'Seine Truppen hatten keine Lastwagen', 'Der Landweg über Frankreich war gesperrt'], 'La mayor parte de la Armada sigue con la República', '¿Por qué necesitaba Franco precisamente aviones?', ['Casi toda la Armada era aún republicana', 'Sus tropas no tenían camiones suficientes', 'El paso por Francia le estaba cerrado']],
         ['Was bedeutete die Nichteinmischung praktisch für die Republik?', ['Sie konnte bei Demokratien keine Waffen kaufen', 'Deutschland und Italien zogen ihre Flugzeuge ab', 'Frankreich schloss die Grenze für Flüchtlinge'], 'las democracias no le venderán armas', '¿Qué significó en la práctica la no intervención para la República?', ['No podía comprar armas a las democracias', 'Alemania e Italia retiraron sus aviones', 'Francia cerró la frontera a los refugiados']],
         ['Wo hatten Legion und Regulares schon einmal gegen Spanier gekämpft?', ['1934 gegen die Bergarbeiter in Asturien', '1932 beim Aufstand Sanjurjos in Sevilla', '1930 bei der Erhebung in Jaca'], 'Tropas coloniales luchan en la Península contra obreros españoles.', '¿Dónde habían luchado ya la Legión y los Regulares contra españoles?', ['En 1934, contra los mineros de Asturias', 'En 1932, en la sublevación de Sevilla', 'En 1930, en la sublevación de Jaca']]],
      keep:[['Hacen falta aviones.', 'Es braucht Flugzeuge.'], ['Es el primer gran puente aéreo militar de la historia.', 'Es ist die erste große militärische Luftbrücke der Geschichte.']],
      src:['Wikipedia (englisch), „Spanish airlift of 1936“ (Lufthansa-Maschine, Zusage vom 25.7., Mussolini in 48 Stunden, erste SM.81 am 30.7. in Nador); Muy Interesante, „Hitler y la guerra civil española“ (Hauptmann Arranz, Bitte um zehn Ju 52); Público, „España vendida al fascismo“ (Franco empfängt Bernhardt am 21.7.)',
        'Pen & Sword, Norman Ridley, „Hitler’s Air War in Spain“ (Bernhardt, Bayreuth, nach der Oper); Air & Space Forces Magazine, Februar 2013 (20 Ju 52 und 6 He 51); VSCW, „Germany“ (Feuerzauber); afterburner.com.pl (ab 29.7., über 14 000 Soldaten und 500 Tonnen in zwei Monaten)',
        'University of Nevada, Basque Library, „Non-Intervention Committee“ (Blum, Baldwin; Botschafter Bowers: „dishonest farce“); Junta de Andalucía, Unterrichtsmaterial (27 Staaten); Dialnet, Aufsatz zur Nichteinmischung (britischer Einfluss, geteilte Regierung Blum); Wikipedia (englisch), „German involvement in the Spanish Civil War“ (falsche Zusicherung vom 9.8.)'] },
    { title:'Terror', when:'jul–dic 1936', date:'Badajoz, Granada y Madrid, 1936',
      hook:'Lejos del frente, en las dos retaguardias, empieza otra guerra: la de los paseos al amanecer.',
      recap:['Hitler y Mussolini envían aviones, y el ejército de África cruza el Estrecho por el aire. Las democracias firman la no intervención, que Alemania e Italia incumplen desde el principio.',
        'Hitler und Mussolini schicken Flugzeuge, und das Afrika-Heer überquert die Meerenge auf dem Luftweg. Die Demokratien unterzeichnen die Nichteinmischung, die Deutschland und Italien von Anfang an brechen.'],
      body:`En el verano de 1936, muchos de los muertos no caen en el frente. Caen en la retaguardia, a menudo de madrugada, en una cuneta o junto a la tapia de un cementerio. Lo llaman «dar un paseo». Ocurre en las dos zonas. Pero no de la misma manera, ni en la misma cantidad.

En la zona sublevada, el terror es un método decidido desde arriba. Mola lo había escrito en mayo: la acción tiene que ser «en extremo violenta». En julio lo repite: todo el que defienda al Frente Popular «debe ser fusilado». El 14 de agosto, la columna de Yagüe, con legionarios y regulares, toma Badajoz. Los prisioneros, en su mayoría civiles, son encerrados en la plaza de toros, y allí empiezan los fusilamientos. Las estimaciones van de dos mil a cuatro mil muertos. Un periodista portugués, Mário Neves, lo cuenta en el Diário de Lisboa, y la censura de Salazar corta su crónica. A un periodista estadounidense, Yagüe le responde: «Por supuesto que los matamos».

Dos días después, el 16 de agosto, detienen en Granada a Federico García Lorca. Lo matan de madrugada, en el camino entre Víznar y Alfacar. Su cuerpo no se ha encontrado nunca.

En la zona republicana, el golpe ha hundido al Estado, y durante semanas el poder está en manos de los comités y las milicias. Su violencia se dirige sobre todo contra la Iglesia: en toda la guerra son asesinados unos 6.800 sacerdotes, religiosos y monjas, entre ellos trece obispos. En Madrid, los paseos alcanzan su máximo en agosto y septiembre. El peor crimen llega en noviembre, con las tropas de Franco a las puertas de la ciudad. Entre el 7 de noviembre y el 4 de diciembre, unos 2.500 presos sacados de las cárceles son fusilados en Paracuellos y Torrejón. El anarquista Melchor Rodríguez, al frente de las prisiones, consigue parar los fusilamientos y salva a miles de presos. Qué responsabilidad tuvo el joven Santiago Carrillo, encargado del orden público en Madrid, se discute todavía.

Los historiadores calculan unas 50.000 víctimas en la retaguardia republicana y al menos 130.000 en la sublevada, contando la posguerra. La diferencia no es solo de número. En la zona republicana, la mayor parte de los asesinatos se concentra en los primeros meses, y el Gobierno, con retraso, consigue frenarlos. En la sublevada, el terror fue una política, y no terminó con la guerra.`,
      q:[['Worin unterschied sich die Gewalt der beiden Seiten außer in der Zahl?', ['Auf einer Seite war sie dauerhafte Politik', 'Nur eine Seite tötete unbewaffnete Zivilisten', 'Nur eine Seite tötete Priester und Nonnen'], 'En la sublevada, el terror fue una política, y no terminó con la guerra.', '¿En qué se diferenciaba la violencia de los dos lados, además del número?', ['En un lado fue una política y siguió', 'Solo un lado mató a civiles desarmados', 'Solo un lado mató a curas y monjas']],
         ['Gegen wen richtete sich die Gewalt im republikanischen Gebiet vor allem?', ['Gegen die Kirche', 'Gegen die Grundbesitzer', 'Gegen die Offiziere'], 'Su violencia se dirige sobre todo contra la Iglesia', '¿Contra quién se dirigió sobre todo la violencia en la zona republicana?', ['Contra la Iglesia', 'Contra los terratenientes', 'Contra los oficiales']],
         ['Was hatte Lorca in den ersten Jahren der Republik gemacht?', ['Er leitete eine Wanderbühne', 'Er hisste in Segovia die Fahne', 'Er saß als Abgeordneter in den Cortes'], 'Lo dirige un poeta de Granada que ya es famoso', '¿Qué había hecho Lorca en los primeros años de la República?', ['Dirigir un teatro ambulante', 'Izar la bandera en Segovia', 'Ser diputado en las Cortes']]],
      keep:[['Ocurre en las dos zonas.', 'Es geschieht in beiden Zonen.'], ['Su cuerpo no se ha encontrado nunca.', 'Sein Leichnam wurde nie gefunden.']],
      src:['Público, „Un posible genocidio de más de 135.000 víctimas“ und Revista Baetica (Molas Instrucción reservada Nr. 1 vom 25.5.1936); Universitat de València, Chronik 1936 (Molas Rundschreiben im Juli); Wikipedia (englisch), „Badajoz massacre“ und „Battle of Badajoz (1936)“ (Stierkampfarena, meist Zivilisten, Neves zensiert); Dialnet, Aufsatz zur portugiesischen Presse (2000 nach Preston bis 4000 nach Allen); Público, 2012, „76 años después de la matanza de Badajoz“ (Yagüe)',
        'Infobae, 19.8.2023 (Lorca am 16.8. verhaftet); Ara, „Las últimas horas de Lorca“ (18. oder 19.8., zwischen Víznar und Alfacar); Demócrata, „Lorca, 90 años después“ (Grab nicht gefunden)',
        'El Debate, 11.12.2024, nach Antonio Montero (6832 Geistliche, 13 Bischöfe); Razón y Fe, Januar 2011, nach Francisco Espinosa (mindestens 130 000 und rund 50 000 Opfer); Javier Cervera, Studia Historica 1995, „Los paseos“ (Höhepunkt August und September)',
        'Wikipedia (englisch), „Paracuellos massacres“ (7.11. bis 4.12., Melchor Rodríguez); Muy Interesante, „Melchor Rodríguez, el Ángel Rojo“ (rund 2500 Tote, Tausende gerettet, Ende der Willkür nach den ersten Monaten); Dialnet, Aufsatz zur Rolle Santiago Carrillos'] },
    { title:'El oro', when:'sep–nov 1936', date:'Madrid, Cartagena y Odesa, otoño de 1936',
      hook:'En los sótanos del Banco de España hay algo que los dos bandos necesitan.',
      recap:['En las dos retaguardias se mata de madrugada: en Badajoz, en Granada, en Paracuellos. Pero el terror no es igual: en una zona se frena tras los primeros meses, en la otra es una política.',
        'In beiden Hinterländern wird im Morgengrauen getötet: in Badajoz, in Granada, in Paracuellos. Doch der Terror ist nicht gleich: In einer Zone wird er nach den ersten Monaten gebremst, in der anderen ist er Politik.'],
      body:`Las guerras modernas se pagan en oro o a crédito. En julio de 1936, la reserva de oro del Banco de España, guardada en Madrid, es de unas setecientas toneladas, una de las mayores del mundo. Los sublevados tienen las mejores tropas. La República tiene el dinero.

Pero un lingote no dispara. Hay que convertirlo en armas, y las democracias no las venden. La República vende parte del oro en París y busca fusiles por toda Europa, en un mercado lleno de intermediarios que cobran mucho y entregan poco.

El 13 de septiembre, con el ejército de África avanzando hacia Madrid, el Gobierno de Largo Caballero autoriza al ministro de Hacienda a sacar el oro de la capital. El ministro es un canario de cuarenta y cuatro años, médico y catedrático de fisiología, que habla varios idiomas: Juan Negrín. Las cajas viajan en tren hasta Cartagena y se guardan en un polvorín de la Armada, junto al mar.

A mediados de octubre llegan a Cartagena los primeros barcos soviéticos con tanques y aviones. El 25 de octubre salen del mismo puerto otros cuatro barcos soviéticos, esta vez cargados de oro: 510 toneladas, casi tres cuartas partes de la reserva. A principios de noviembre llegan a Odesa, y desde allí el oro viaja a Moscú.

Durante cuarenta años, la propaganda franquista lo contó como un robo: el oro de los españoles, regalado a Stalin. Los documentos dicen otra cosa. El historiador Ángel Viñas, que estudió los archivos, demostró que el oro se vendió por orden del Gobierno español y que se gastó en armas, comida y combustible. Otro historiador, Gerald Howson, mostró que los soviéticos cobraron precios muy altos y que muchas armas eran viejas. Las dos cosas son ciertas: la República pagó, y pagó demasiado.

¿Y Franco? No tiene oro, pero tiene crédito. Alemania e Italia le mandan armas y le dejan pagar más tarde. Bernhardt, el comerciante que viajó a Bayreuth, monta una empresa, la HISMA, que cobra la ayuda alemana en minerales españoles: hierro, cobre y piritas. Y un antiguo marino noruego que preside la petrolera estadounidense Texaco, Torkild Rieber, le vende petróleo a crédito durante toda la guerra, sin cobrarle el transporte. La ley de Estados Unidos prohíbe venderle armas, pero el petróleo no cuenta como arma.

Negrín morirá en París, en el exilio, en noviembre de 1956. Un mes después, su hijo entregará al cónsul español los papeles del depósito de Moscú, como el padre quería: para el Estado español, dirá la familia, no para Franco. Para entonces hará casi veinte años que del oro no queda nada.`,
      q:[['Warum half das viele Gold der Republik zunächst wenig?', ['Die Demokratien verkauften ihr keine Waffen', 'Die Bank weigerte sich, es herauszugeben', 'Franco hatte die Hälfte davon erobert'], 'Hay que convertirlo en armas, y las democracias no las venden.', '¿Por qué tanto oro ayudaba poco a la República al principio?', ['Las democracias no le vendían armas', 'El banco se negaba a entregarlo', 'Franco había conquistado la mitad']],
         ['Zu welchem Schluss kommt der Text mit Viñas und Howson zusammen?', ['Das Gold wurde ausgegeben, aber zu teuer', 'Stalin behielt das Gold ohne Gegenleistung', 'Das Gold liegt bis heute in Moskau'], 'la República pagó, y pagó demasiado', '¿A qué conclusión llega el texto con Viñas y Howson juntos?', ['Se gastó el oro, pero a precios altos', 'Stalin se quedó el oro sin dar nada', 'El oro sigue hoy guardado en Moscú']],
         ['Wie war Bernhardt im Juli 1936 zu Hitler gelangt?', ['In einer festgehaltenen Lufthansa-Maschine', 'Mit dem Dragon Rapide über Casablanca', 'In einem italienischen Bomber'], 'un avión correo de la Lufthansa que había hecho escala en Canarias', '¿Cómo había llegado Bernhardt hasta Hitler en julio de 1936?', ['En un avión de la Lufthansa retenido', 'En el Dragon Rapide, por Casablanca', 'En un bombardero italiano']]],
      keep:[['Pero un lingote no dispara.', 'Aber ein Goldbarren schießt nicht.'], ['Los documentos dicen otra cosa.', 'Die Dokumente sagen etwas anderes.']],
      src:['Wikipedia (englisch), „Moscow gold“ (510 Tonnen, 72,6 % der Reserven); VSCW, „El oro español en Moscú“ (vier sowjetische Schiffe über Odessa, rund 194 Tonnen nach Frankreich, Franco rund 700 Millionen Dollar auf Kredit); Fundación Juan March, Zeitungsarchiv (Abfahrt aus Cartagena am 25.10.1936, Ankunft in Odessa 2. bis 6.11., Pulvermagazin Algameca)',
        'GMIC, „Moscow gold“ (Ermächtigung vom 13.9.1936); Wikiwand, „Juan Negrín“ (geboren 1892 in Las Palmas, Sprachen, gestorben 12.11.1956 in Paris); Pressbooks, „La guerra civil española para estudiantes“ (erstes sowjetisches Schiff Mitte Oktober)',
        'Ángel Viñas, „El oro de Moscú“ (1979) und „Oro, guerra, diplomacia“; Magdalena Garrido, Vetas 2008 (das „Gold von Moskau“ in Francos Propaganda); Gerald Howson, „Arms for Spain“ (1998), Besprechung im Spectator, 19.9.1998, und Harvard CES Working Paper 79 (unbrauchbare Waffen, überhöhte Preise)',
        'London Review of Books, 5.11.2015 (HISMA, Erze nach Deutschland); eldiario.es, „España, colonia del III Reich“ (Eisen, Kupfer, Pyrit, Wolfram); VSCW, „Texaco and Ford“ (Kredit, Fracht erlassen); Diari de Tarragona, Gespräch mit Guillem Martínez (Öl fiel nicht unter das Waffenverbot)',
        'Fundación Juan March, Zeitungsarchiv (Übergabe an den Konsul in Paris am 18.12.1956); Dialnet, Aufsatz zu Negrín (Belege an den „Estado español“, nicht an Franco)'] },
    { title:'Madrid', when:'sep–nov 1936', date:'Toledo, Burgos y Madrid, otoño de 1936',
      hook:'A setenta kilómetros de Madrid, Franco toma un desvío.',
      recap:['La República envía a Moscú la mayor parte del oro del Banco de España y lo gasta en armas soviéticas. Franco no tiene oro, pero recibe armas a crédito de Alemania e Italia y petróleo de Texaco.',
        'Die Republik schickt den größten Teil des Goldes der Bank von Spanien nach Moskau und gibt es für sowjetische Waffen aus. Franco hat kein Gold, bekommt aber Waffen auf Kredit aus Deutschland und Italien und Öl von Texaco.'],
      body:`A finales de septiembre, las columnas de África están a unos setenta kilómetros de Madrid. Allí Franco toma una decisión que se discute todavía: en vez de seguir hacia la capital, se desvía hacia Toledo. En el Alcázar de la ciudad resisten desde julio más de mil guardias civiles, militares y falangistas, con sus familias.

El 27 de septiembre, legionarios y regulares levantan el asedio. La prensa de medio mundo lo cuenta como una hazaña. ¿Le costó Madrid aquel desvío? Unos historiadores creen que sí; otros, que la capital no habría caído de todos modos. Lo que el desvío le dio a Franco está claro: prestigio. El 1 de octubre, en Burgos, es proclamado Generalísimo y jefe del Estado. Mola, que había organizado el golpe, queda por debajo.

Mientras tanto, la República gana tiempo. Por Cartagena llegan tanques y aviones soviéticos, y en Albacete se forman las Brigadas Internacionales, voluntarios de unos cincuenta países, muchos de ellos comunistas.

A principios de noviembre, las tropas de Franco llegan a los barrios del sur. El 6 de noviembre, el Gobierno se marcha a Valencia y deja la ciudad en manos de una Junta de Defensa presidida por el general José Miaja, con una sola orden: resistir. Casi nadie cree que Madrid aguante.

El 7 de noviembre, en la guerrera de un oficial italiano muerto en un tanque, los republicanos encuentran el plan completo del ataque del día siguiente. El jefe de Estado Mayor, el teniente coronel Vicente Rojo, coloca a sus mejores hombres justo donde va a llegar el golpe. El 8 empieza el asalto por la Casa de Campo, y la XI Brigada Internacional cruza la ciudad hacia el frente.

Durante dos semanas se lucha en los parques y en la Ciudad Universitaria, edificio por edificio. El 20 de noviembre muere el anarquista Buenaventura Durruti, herido el día anterior por un disparo cuyo origen se discute todavía. Ese mismo día, en la cárcel de Alicante, es fusilado José Antonio Primo de Rivera, el hijo del dictador, condenado por un tribunal popular.

Aviones alemanes e italianos bombardean la ciudad. El 16 de noviembre caen bombas incendiarias sobre el Museo del Prado. Su director, nombrado por la República en septiembre, vive en París y no pisará el museo como director. Se llama Pablo Picasso. Los cuadros empiezan a salir de Madrid en camiones, hacia Valencia.

El 23 de noviembre, Franco renuncia al asalto directo. Madrid no ha caído. La guerra corta ya no es posible.`,
      q:[['Was brachte der Umweg über Toledo Franco sicher ein?', ['Ansehen und die Führung der Aufständischen', 'Einen schnellen Sieg in Madrid', 'Die Hilfe der Internationalen Brigaden'], 'Lo que el desvío le dio a Franco está claro: prestigio.', '¿Qué le dio a Franco con seguridad el desvío a Toledo?', ['Prestigio y el mando de los sublevados', 'Una victoria rápida en Madrid', 'La ayuda de las Brigadas Internacionales']],
         ['Warum wusste Rojo, wo der Angriff kommen würde?', ['Man hatte den Angriffsplan gefunden', 'Die Brigaden hatten ihn gewarnt', 'Ein Überläufer hatte ihn gewarnt'], 'los republicanos encuentran el plan completo del ataque del día siguiente', '¿Por qué sabía Rojo dónde iba a llegar el ataque?', ['Se había encontrado el plan de ataque', 'Las Brigadas le habían avisado', 'Un desertor del otro bando le había avisado']],
         ['Was verband den Maler mit dem General, der Annual untersuchte?', ['Der General war ein Cousin seiner Mutter', 'Der General war sein Onkel väterlicherseits', 'Beide hatten in Málaga studiert'], 'Era primo hermano de la madre de un pintor', '¿Qué unía al pintor con el general que investigó Annual?', ['El general era primo de su madre', 'El general era tío por parte de padre', 'Los dos habían estudiado en Málaga']]],
      keep:[['Madrid no ha caído.', 'Madrid ist nicht gefallen.'], ['Casi nadie cree que Madrid aguante.', 'Kaum jemand glaubt, dass Madrid standhält.']],
      src:['Wikipedia (englisch), „1936 in the Spanish Civil War“ (Alcázar am 27.9. befreit, Franco Generalísimo, Regierung am 6.11. nach Valencia, Angriff vom 8. bis 23.11. abgewehrt); Ler História (Openedition), Aufsatz zu den portugiesischen Berichten aus Badajoz und Toledo (Toledo am 27.9.1936)',
        'Público, „Ocho lugares para recorrer la defensa de Madrid“ (Junta unter Miaja, einzige Weisung: standhalten); Muy Interesante, „La batalla de Madrid“ (Angriffsplan bei einem toten italienischen Panzeroffizier, Brigaden auf der Gran Vía, Durruti und José Antonio am 20.11., Franco gibt am 23.11. den Sturm auf); Docta UCM, Raúl Cancio, „Del Manzanares al Clínico“ (erste T-26 im Oktober)',
        'Wikipedia (englisch), „Battle of Ciudad Universitaria“ (Luftangriffe auf die Zivilbevölkerung); The Art Newspaper, 2016 (neun Brandbomben auf den Prado am 16.11.1936); Museo Reina Sofía, Archiv „Repensar Guernica“ (Ernennung Picassos zum Direktor des Prado, Urkunde vom 26.9.1936); The Objective, 3.7.2022 (Renau und die Räumung des Prado)'] },
    { title:'Gernika', when:'mar–jun 1937', date:'Guadalajara, Durango y Gernika, primavera de 1937',
      hook:'Un lunes de mercado, en una pequeña villa vasca, se oyen motores en el cielo.',
      recap:['Franco se desvía hacia Toledo y es proclamado jefe del Estado. En noviembre, Madrid resiste el asalto con ayuda de las Brigadas Internacionales, y la guerra corta ya no es posible.',
        'Franco macht den Umweg über Toledo und wird zum Staatschef ausgerufen. Im November hält Madrid dem Angriff stand, auch dank der Internationalen Brigaden, und ein kurzer Krieg ist nicht mehr möglich.'],
      body:`Después de Madrid, Franco intenta rodear la capital. En febrero de 1937 ataca en el Jarama, al sureste, y en marzo los italianos de Mussolini avanzan hacia Guadalajara, al noreste. Las dos ofensivas fracasan, y la de Guadalajara termina en una derrota italiana. Franco cambia de plan: primero el norte, con sus minas, sus fábricas y el puerto de Bilbao.

El 31 de marzo empieza la ofensiva contra Vizcaya. Mola avisa a los vascos de que, si no se rinden pronto, arrasará la provincia. Ese mismo día, aviones italianos y alemanes bombardean Durango: mueren unos 250 civiles. La radio de los sublevados habla de objetivos militares.

Gernika es una villa pequeña, pero no una villa cualquiera. Allí están la Casa de Juntas y el árbol bajo el que se juraban los fueros vascos. El lunes 26 de abril es día de mercado. Las autoridades lo han suspendido por miedo a los aviones, pero muchos campesinos ya han bajado a vender. Hacia las cuatro y veinte empiezan a caer las bombas. Durante unas tres horas, aviones de la Legión Cóndor alemana y de la aviación italiana lanzan bombas explosivas e incendiarias, y los aviones de caza disparan contra la gente que huye. El centro de la villa arde. El árbol y la Casa de Juntas quedan en pie.

¿Cuántos murieron? Una investigación local contó primero 126 víctimas con nombre y apellido, y después subió la cifra a 153; otros historiadores calculan unas trescientas. Como era día de mercado y había mucha gente de fuera, el número exacto no se sabrá nunca.

El 28 de abril, el periodista británico George Steer cuenta en The Times lo que ha visto: una villa destruida desde el aire por aviones alemanes. El cuartel general de Franco responde que Gernika la han quemado los propios republicanos al retirarse. Esa versión será la oficial en España durante décadas.

En París, Picasso lleva meses sin saber qué pintar para el pabellón de la República en la Exposición Internacional. Lee las noticias, y el 1 de mayo hace los primeros bocetos. El 4 de junio termina un lienzo de casi ocho metros, en blanco, negro y gris. Lo llama Guernica.

El 3 de junio, Mola muere al estrellarse su avión en un monte de Burgos. El 19 de junio cae Bilbao. Mola no llega a verlo.`,
      q:[['Warum wird man die genaue Zahl der Toten nie kennen?', ['Am Markttag waren viele Auswärtige in der Stadt', 'Die Akten der Legion Condor wurden alle verbrannt', 'Die Basken zählten nur die gefallenen Soldaten'], 'Como era día de mercado y había mucha gente de fuera, el número exacto no se sabrá nunca.', '¿Por qué no se sabrá nunca el número exacto de muertos?', ['Era día de mercado y había gente de fuera', 'Se quemaron los papeles de la Legión Cóndor', 'Los vascos solo contaron a sus soldados']],
         ['Was behauptete Francos Hauptquartier über Gernika?', ['Die Republikaner hätten es angezündet', 'Es sei ein deutsches Manöver gewesen', 'Nur die Brücke sei angegriffen worden'], 'Gernika la han quemado los propios republicanos al retirarse', '¿Qué dijo el cuartel general de Franco sobre Gernika?', ['Que la quemaron los republicanos', 'Que fue una maniobra solo alemana', 'Que solo se atacó el puente']],
         ['Welches Amt hatte Picasso, als er Guernica malte?', ['Er war Direktor des Prado', 'Er leitete den spanischen Pavillon', 'Er war Kulturattaché in Paris'], 'Su director, nombrado por la República en septiembre, vive en París', '¿Qué cargo tenía Picasso cuando pintó Guernica?', ['Era director del Prado', 'Dirigía el pabellón español', 'Era agregado cultural en París']]],
      keep:[['El centro de la villa arde.', 'Die Mitte des Städtchens brennt.'], ['Mola no llega a verlo.', 'Mola erlebt es nicht mehr.']],
      src:['Wikipedia (englisch), „Battle of Jarama“, „Battle of Guadalajara“ und „Bombing of Guernica“ (Legion Condor überzeugt Franco vom Nordfeldzug); Wikipedia (englisch), „Biscay Campaign“ (Molas Drohung) und „Bombing of Durango“ (rund 250 Tote, Queipo de Llano); Deia, 22.3.2026 (italienische Luftwaffe über Durango)',
        'El Debate, 9.4.2026 (Delegierter Lazcano sagt den Markt ab); Rebelión, „Gernika“ (Bauern kamen trotzdem); Infobae, 26.4.2024, und Vozpópuli (Beginn gegen 16.20 Uhr, rund drei Stunden, Spreng- und Brandbomben, Jagdflugzeuge; Franco lässt die Basken beschuldigen); VSCW, „La Legión Cóndor y los otros Guernicas“ (Casa de Juntas und Baum, rund 300 Tote, Markttag)',
        'Wikipedia (englisch), „Bombing of Guernica“ (126, später 153 Opfer); Walther L. Bernecker, Historia Contemporánea 35, 2007 (Debatte um Verantwortung und Leugnung); Wikipedia (englisch), „Guernica (Picasso)“ (Steers Bericht am 28.4. in The Times); National Geographic, 2018 (Picasso suchte monatelang ein Thema); Museo Reina Sofía, Sammlung (1. Mai bis 4. Juni 1937, 349 × 777 cm)',
        'Libertad Digital, „La muerte de Mola“ (Absturz am 3.6.1937 bei Burgos, Bilbao fällt am 19.6.)'] },
    { title:'Mayo de 1937', when:'may–jun 1937', date:'Barcelona, Alcalá de Henares y Huesca, 1937',
      hook:'En Barcelona, una central de teléfonos se convierte en un campo de batalla.',
      recap:['Mola ataca el País Vasco, y la aviación alemana e italiana destruye Gernika en un día de mercado. Picasso pinta su gran cuadro, Mola muere en un accidente y Bilbao cae en junio.',
        'Mola greift das Baskenland an, und deutsche und italienische Flugzeuge zerstören Gernika an einem Markttag. Picasso malt sein großes Bild, Mola stirbt bei einem Absturz, und Bilbao fällt im Juni.'],
      body:`Barcelona, lunes 3 de mayo de 1937, tres de la tarde. Unos camiones de guardias de asalto se detienen ante la Telefónica, en la plaza de Cataluña. Desde julio de 1936, el edificio, un punto clave para las comunicaciones, lo controla un comité de la CNT y la UGT. El comisario de orden público, Eusebio Rodríguez Salas, del PSUC comunista, trae una orden de la Generalitat para ocuparlo. Desde los pisos de arriba le disparan.

En pocas horas, Barcelona se llena de barricadas. De un lado están los anarquistas de la CNT y el pequeño partido marxista POUM, que quieren seguir con la revolución de 1936. Del otro, la Generalitat, los comunistas y los socialistas, que quieren un Estado y un ejército fuertes para ganar primero la guerra. Para los comunistas es una insurrección; para los anarquistas, una provocación. Lo que está documentado es quién ordenó ocupar el edificio: el consejero de la Generalitat responsable del orden público.

Los combates duran cinco días y causan unos quinientos muertos. Terminan cuando llegan de Valencia miles de guardias de asalto. La Generalitat pierde el control del orden público. El 17 de mayo, Largo Caballero tiene que dejar el Gobierno, y lo sustituye Juan Negrín.

El 16 de junio, el POUM es declarado ilegal. Ese día, en la Rambla, la policía detiene a su dirigente, Andreu Nin. La orden la ha dado Alexander Orlov, el jefe de la policía secreta soviética en España, sin que lo sepa el Gobierno. A Nin lo llevan a Alcalá de Henares y lo interrogan para que confiese que trabaja para Franco. No confiesa. Lo matan unos días después, y su cuerpo no ha aparecido nunca. En las paredes de Barcelona alguien pinta: «¿Dónde está Nin?». Debajo, la propaganda comunista responde: «En Salamanca o en Berlín».

Entre los milicianos del POUM hay un escritor inglés, George Orwell, que llegó a esas milicias casi por casualidad. Ha pasado los días de mayo en Barcelona y ha vuelto al frente. El 20 de mayo, a las cinco de la mañana, un francotirador le atraviesa el cuello cerca de Huesca. Sobrevive. Cuando sale del hospital, el POUM ya es ilegal, y la policía ha registrado la habitación de su mujer, Eileen. Orwell pasa varios días escondido. El 23 de junio, los dos cruzan la frontera en tren.

Un año después publica Homenaje a Cataluña. El historiador Paul Preston ha señalado errores en su relato de mayo. Pero lo que cuenta de las acusaciones falsas contra el POUM lo confirmaron, décadas más tarde, los archivos soviéticos.`,
      q:[['Was sollte die Antwort „En Salamanca o en Berlín“ nahelegen?', ['Nin sei ein Agent der Faschisten gewesen', 'Nin sei zu Franco übergelaufen und frei', 'Niemand wisse, wo Nin begraben liege'], 'Debajo, la propaganda comunista responde: «En Salamanca o en Berlín».', '¿Qué quería sugerir la respuesta «En Salamanca o en Berlín»?', ['Que Nin era un agente de los fascistas', 'Que Nin se había pasado a Franco y vivía', 'Que nadie sabía dónde estaba enterrado']],
         ['Warum musste Orwell Spanien heimlich verlassen?', ['Die POUM war verboten und wurde verfolgt', 'Seine Wunde musste in England heilen', 'Großbritannien rief alle Freiwilligen zurück'], 'Cuando sale del hospital, el POUM ya es ilegal', '¿Por qué tuvo que salir Orwell de España a escondidas?', ['El POUM estaba prohibido y perseguido', 'Su herida tenía que curarse en Inglaterra', 'Gran Bretaña llamó a todos sus voluntarios']],
         ['Was hatte Negrín getan, bevor er Regierungschef wurde?', ['Das Gold aus Madrid geschafft', 'Als Arzt die Internationalen Brigaden versorgt', 'Als Botschafter in Moskau verhandelt'], 'autoriza al ministro de Hacienda a sacar el oro de la capital', '¿Qué había hecho Negrín antes de presidir el Gobierno?', ['Sacar el oro de Madrid', 'Atender como médico a las Brigadas', 'Negociar en Moscú como embajador']]],
      keep:[['Desde los pisos de arriba le disparan.', 'Aus den oberen Stockwerken wird auf ihn geschossen.'], ['No confiesa.', 'Er gesteht nicht.']],
      src:['Gran Enciclopèdia Catalana, „Fets de Maig“ (Rodríguez Salas mit schriftlichem Befehl von Artemi Aiguader, Generalitat verliert die öffentliche Ordnung, Negrín am 17.5.); El Temps, Mai 2007 (Komitee aus CNT und UGT, Schüsse aus den oberen Stockwerken); Marxists.org, Felix Morrow (15 Uhr, drei Lastwagen)',
        'VSCW, „Los enfrentamientos de mayo de 1937 en Barcelona“ (fünf Tage, rund 500 Tote, 3000 Sturmgardisten aus Valencia, Ziele beider Seiten); Manuel Aguilera Povedano, Hispania 245, 2013 (Opferzahlen je Seite); Andreu Nin, „El significado y alcance de las jornadas de mayo“ (Sicht der POUM)',
        'El Salto, 25.6.2022 (Orlov lässt ohne Wissen der Regierung verhaften, „¿Dónde está Nin?“); Gran Enciclopèdia Catalana, „Operació Nikolai“ (Festnahme am 16.6. auf der Rambla, gefälschte Beweise); eldiario.es, Gespräch mit Andreu Navarra (Mord in Alcalá durch sowjetische Agenten, kein Geständnis); Libertad Digital (Antwort „En Salamanca o en Berlín“); Pelai Pagès, Ebre 38 (Ort des Grabes ungeklärt)',
        'El País, Begleitheft „Orwell“, 2014 (Mai in Barcelona, Schuss am 20.5.); Hektoen International (5 Uhr früh); Literary Hub (Durchsuchung von Eileens Zimmer am 16.6.); Marxists.org, „Orwell in the Maze of Memory“ (Zug nach Portbou am 23.6.); Paul Preston, „Engaños y errores en el Homenaje a Cataluña“, Hispania Nova 16, 2018'] },
    { title:'Ebro y Múnich', when:'dic 1937–nov 1938', date:'Teruel, Barcelona, el Ebro y Múnich, 1938',
      hook:'Una noche sin luna, miles de soldados cruzan un río en barcas.',
      recap:['En Barcelona, anarquistas y comunistas luchan entre sí durante cinco días. Negrín sustituye a Largo Caballero, el POUM es prohibido, Andreu Nin desaparece y Orwell huye a Francia.',
        'In Barcelona kämpfen Anarchisten und Kommunisten fünf Tage lang gegeneinander. Negrín löst Largo Caballero ab, die POUM wird verboten, Andreu Nin verschwindet, und Orwell flieht nach Frankreich.'],
      body:`En el otoño de 1937, todo el norte es ya de Franco. Para frenarlo, la República ataca Teruel en diciembre, con un frío terrible, y toma la ciudad; en febrero la pierde. Tres semanas después, Franco lanza una gran ofensiva en Aragón. El 15 de abril de 1938, sus tropas llegan al Mediterráneo en Vinaròs, y la zona republicana queda partida en dos: Cataluña por un lado, Madrid y Valencia por otro.

Desde noviembre de 1937, la capital de la República es Barcelona, y allí la guerra llega desde el aire. Entre el 16 y el 18 de marzo, por decisión de Mussolini, aviones italianos bombardean la ciudad cada tres horas. Mueren más de mil personas.

Negrín tiene una consigna: resistir. Cree que pronto habrá guerra en Europa, y que entonces Francia y Gran Bretaña tendrán que ayudar a la República. Mientras tanto, propone en abril una paz basada en trece puntos. Franco no quiere negociar nada.

La noche del 24 al 25 de julio, sin luna, a las doce y cuarto, el Ejército Popular empieza a cruzar el Ebro en cientos de barcas. Muchos soldados no saben nadar. El plan es del general Vicente Rojo, y los primeros días salen bien. Para Negrín, la ofensiva es también un mensaje a Europa: la República todavía puede luchar. Pero Franco no busca otro frente; decide destruir allí al ejército republicano. La batalla dura casi cuatro meses y deja unas cien mil bajas entre los dos bandos.

En plena batalla, el 30 de septiembre, Francia y Gran Bretaña firman en Múnich un acuerdo con Hitler y Mussolini: Checoslovaquia tiene que entregar a Alemania los Sudetes. No habrá guerra en Europa, por ahora. Para la República es la peor noticia posible: las democracias no van a pelear por nadie.

Nueve días antes, Negrín ha anunciado ante la Sociedad de Naciones, en Ginebra, la retirada de las Brigadas Internacionales. El 28 de octubre, unos seis mil voluntarios desfilan por la Diagonal de Barcelona, y más de doscientas mil personas los despiden. Durante décadas se contó que allí Pasionaria pronunció su famoso discurso de despedida. Su biógrafo Mario Amorós leyó la prensa del día siguiente y comprobó que aquel día no hubo discursos: el texto es de unos días después.

El 16 de noviembre, los últimos soldados republicanos vuelven a cruzar el río. La República ha perdido su mejor ejército.`,
      q:[['Warum war das Münchner Abkommen für die Republik eine so schlechte Nachricht?', ['Die Demokratien würden für niemanden kämpfen', 'Deutschland schickte danach mehr Flugzeuge', 'Frankreich schloss die Grenze zu Katalonien'], 'las democracias no van a pelear por nadie', '¿Por qué fue el acuerdo de Múnich tan mala noticia para la República?', ['Las democracias no lucharían por nadie', 'Alemania envió después más aviones', 'Francia cerró la frontera con Cataluña']],
         ['Was fand der Biograf von Pasionaria heraus?', ['Beim Abschied wurden gar keine Reden gehalten', 'Die Rede hatte in Wahrheit Negrín geschrieben', 'Der Umzug fand eigentlich in Valencia statt'], 'comprobó que aquel día no hubo discursos', '¿Qué descubrió el biógrafo de Pasionaria?', ['Que en el desfile no hubo discursos', 'Que el discurso lo escribió Negrín', 'Que el desfile fue en Valencia']],
         ['Was hatte Rojo im November 1936 in Madrid getan?', ['Er wusste, wo der Angriff kommen würde', 'Er brachte die Regierung sicher nach Valencia', 'Er verhandelte mit Franco über die Übergabe'], 'coloca a sus mejores hombres justo donde va a llegar el golpe', '¿Qué había hecho Rojo en Madrid en noviembre de 1936?', ['Saber dónde iba a llegar el ataque', 'Acompañar al Gobierno hasta Valencia', 'Negociar con Franco la entrega de la ciudad']]],
      keep:[['Muchos soldados no saben nadar.', 'Viele Soldaten können nicht schwimmen.'], ['La República ha perdido su mejor ejército.', 'Die Republik hat ihre beste Armee verloren.']],
      src:['VSCW, „Soldados franquistas en el Mediterráneo“ (Aragón-Offensive drei Wochen nach Teruel, Vinaròs am 15.4.1938, Bombardierung Barcelonas vom 16. bis 18.3. auf Mussolinis Entscheidung, über 1000 Tote); Wikipedia (englisch), „Bombing of Barcelona“ (Angriffe alle drei Stunden); Docta UCM (Regierungssitz Valencia bis Oktober 1937, dann Barcelona)',
        'El Salto, 25.7.2019 (mondlose Nacht, Offensive als Zeichen an Europa, 13 Punkte vom April 1938); Muy Interesante, „La batalla del Ebro, los 115 días más crueles“ (0.15 Uhr, Boote, viele konnten nicht schwimmen); VSCW, „Brigadistas canadienses cruzando el Ebro“ (Plan von Rojo, rund 100 000 Ausfälle, München am 30.9.); El Independiente, „La República que se consumió a orillas del Ebro“ (113 Tage); El Independiente, „El final de la Guerra Civil: la traición de Casado“ (Negrín: nur Widerstand kann etwas erreichen)',
        'Wikipedia (englisch), „1938–1939 in the Spanish Civil War“ (Ankündigung vor dem Völkerbund, Ende am 16.11.); Beteve, 2013 (37 Tage nach der Ankündigung); El Independiente, 21.10.2018 (rund 6000 Freiwillige, über 200 000 Zuschauer, Avenida 14 de Abril, heute Diagonal); Rebelión, Gespräch mit Mario Amorós über seine Biografie der Pasionaria (keine Rede beim Umzug)'] },
    { title:'La Retirada', when:'ene–feb 1939', date:'Barcelona, la frontera y Collioure, invierno de 1939',
      hook:'En enero de 1939, todas las carreteras de Cataluña llevan al mismo sitio.',
      recap:['La República cruza el Ebro y pierde la batalla después de casi cuatro meses. En Múnich, las democracias ceden ante Hitler, y las Brigadas Internacionales se despiden en Barcelona.',
        'Die Republik überquert den Ebro und verliert die Schlacht nach fast vier Monaten. In München geben die Demokratien Hitler nach, und die Internationalen Brigaden verabschieden sich in Barcelona.'],
      body:`El 23 de diciembre de 1938, Franco ataca Cataluña. El ejército republicano, agotado después del Ebro, ya no puede detenerlo. El 26 de enero de 1939, las tropas de Franco entran en una Barcelona medio vacía y en silencio. Desde días antes, las carreteras hacia Francia están llenas de soldados, mujeres, ancianos, niños, carros y camiones, y los aviones los bombardean por el camino.

El mismo 26 de enero, Francia cierra la frontera. La abre la noche del 27 al 28, pero solo para civiles y heridos. Los soldados tienen que esperar hasta el 5 de febrero, cuando por fin pueden pasar, desarmados. Entre finales de enero y mediados de febrero cruzan casi medio millón de personas. Es el mayor éxodo de la historia de España, y se le conoce como la Retirada.

A muchos hombres los llevan a las playas de Argelès-sur-Mer y Saint-Cyprien. Allí no hay nada preparado: solo arena y alambre de espino. En las primeras semanas, unas cien mil personas viven en la playa de Argelès, en pleno invierno y sin ningún refugio.

Entre los que huyen va un viejo profesor de francés, enfermo, con su madre de casi ochenta y cinco años. Antonio Machado ha salido de Barcelona el 22 de enero con su hermano José y la mujer de este. Llegan a la frontera en coche, pasan la noche en un vagón abandonado en la estación de Cerbère y el 28 de enero bajan del tren en Collioure, un pueblo de la costa. Se alojan en un pequeño hotel. Machado casi no sale de su habitación.

Muere el 22 de febrero de 1939. Tres días después muere su madre. En el bolsillo del abrigo, su hermano José encuentra un papel con un verso: «Estos días azules y este sol de la infancia». Lo entierran en Collioure, envuelto en la bandera republicana.

El 5 de febrero ha cruzado también la frontera el presidente de la República, Manuel Azaña. El 27 de febrero, Francia y Gran Bretaña reconocen al Gobierno de Franco, y al día siguiente Azaña dimite. La República ya no tiene presidente. Le queda, sin embargo, casi un tercio de España, con Madrid, Valencia y Alicante. Y un jefe de Gobierno que quiere seguir resistiendo.`,
      q:[['Warum mussten die Soldaten noch tagelang vor der Grenze warten?', ['Frankreich ließ zuerst nur Zivilisten durch', 'Francos Truppen hatten die Straßen gesperrt', 'Die Republik verbot ihnen, das Land zu verlassen'], 'pero solo para civiles y heridos', '¿Por qué tuvieron que esperar los soldados días ante la frontera?', ['Francia dejó pasar primero solo a civiles', 'Las tropas de Franco cortaron las carreteras', 'La República les prohibió salir del país']],
         ['Was erwartete viele Männer auf der französischen Seite?', ['Strände mit Stacheldraht, ohne Dach', 'Kasernen der französischen Armee', 'Schiffe, die sie nach Mexiko brachten'], 'solo arena y alambre de espino', '¿Qué esperaba a muchos hombres al otro lado de la frontera?', ['Playas cercadas, sin ningún refugio', 'Cuarteles vacíos del ejército francés', 'Barcos que los llevaban a México']],
         ['Was hatte Machado am 14. April 1931 in Segovia getan?', ['Er half beim Aufhängen der Fahne', 'Er las ein Gedicht vor dem Rathaus', 'Er wurde zum Bürgermeister gewählt'], 'ayuda a colgar la bandera en el balcón del ayuntamiento', '¿Qué había hecho Machado en Segovia el 14 de abril de 1931?', ['Ayudar a colgar la bandera republicana', 'Leer un poema ante el ayuntamiento', 'Ser elegido alcalde de la ciudad']]],
      keep:[['Machado casi no sale de su habitación.', 'Machado verlässt sein Zimmer kaum.'], ['La República ya no tiene presidente.', 'Die Republik hat keinen Präsidenten mehr.']],
      src:['Wikipedia (englisch), „1938–1939 in the Spanish Civil War“ (Angriff auf Katalonien ab 23.12.1938); VSCW, „Retirada de Cataluña a Francia“ (Barcelona am 26.1. halb leer und still); Ministerio de la Presidencia, Begleitheft zur Ausstellung der BNE über das Exil 1939 (Anerkennung am 27.2., Rücktritt Azañas am Tag darauf)',
        'eldiario.es, „El indigno recibimiento de los republicanos españoles en Francia“ (Grenze am 26.1. geschlossen, Soldaten ab 5.2., Azaña); eTwinning-Dossier und inkl, „Franco refugees still haunted by the past“ (Öffnung in der Nacht vom 27. auf den 28.1. für Zivilisten und Verletzte); Wikipedia (englisch), „La Retirada“ (fast 500 000 vom 28.1. bis 15.2.); Universidad de Zaragoza, Abschlussarbeit 2015 (größter Exodus der spanischen Geschichte); ALBA, 2019 (Strände, nur Stacheldraht, rund 100 000 in Argelès)',
        'Semanario Universidad, „Días azules, sol de infancia“ (Ankunft in Collioure am 28.1. mit Mutter, Bruder José und dessen Frau, der Vers im Mantel, Mutter stirbt drei Tage später); Público, „Los últimos días de Antonio Machado“ (Waggon in Cerbère, kleines Hotel); Revista de la Universidad de México (Abfahrt am 22.1., Sarg mit der Fahne der Republik); El Día, „Machado y sus días azules“ (Alter der Mutter)'] },
    { title:'Casado y el Stanbrook', when:'mar 1939', date:'Madrid y Alicante, marzo de 1939',
      hook:'En el puerto de Alicante, miles de personas miran al mar y esperan un barco.',
      recap:['Cataluña cae, y casi medio millón de personas huyen a Francia, donde muchos acaban en campos junto al mar. Machado muere en Collioure, y Azaña dimite cuando Francia y Gran Bretaña reconocen a Franco.',
        'Katalonien fällt, und fast eine halbe Million Menschen flieht nach Frankreich, wo viele in Lagern am Meer landen. Machado stirbt in Collioure, und Azaña tritt zurück, als Frankreich und Großbritannien Franco anerkennen.'],
      body:`En febrero de 1939, Negrín vuelve de Francia a la zona centro. Teme que una rendición sin condiciones traiga una represión feroz, y cree que solo resistiendo se puede conseguir algo: un perdón para los vencidos, o tiempo.

Muchos ya no lo creen. El coronel Segismundo Casado, jefe del Ejército del Centro, lleva semanas en contacto con el cuartel general de Franco. Piensa que, entre militares, se puede pactar una paz sin venganzas. La noche del 5 de marzo, con el apoyo del socialista Julián Besteiro y del anarquista Cipriano Mera, anuncia por la radio un Consejo Nacional de Defensa y declara depuesto al Gobierno de Negrín.

Las unidades comunistas de Madrid se resisten, y durante una semana se combate en la capital entre republicanos: mueren cerca de dos mil personas. Negrín y los dirigentes comunistas salen en avión hacia Francia desde un aeródromo cerca de Elda. Casado gana su pequeña guerra. Pero Franco no le ofrece nada más que una rendición sin condiciones.

El 28 de marzo, las tropas de Franco entran en Madrid sin combatir. Besteiro se queda en la ciudad y espera a los vencedores. Casado y los suyos huyen hacia la costa.

En el puerto de Alicante se juntan miles de personas: soldados, políticos, familias enteras. Esperan los barcos que el Consejo de Defensa ha pedido a Francia y Gran Bretaña. Solo hay uno que nadie esperaba: el Stanbrook, un viejo carbonero inglés que ha venido a cargar naranjas y azafrán. Su capitán, el galés Archibald Dickson, deja subir a muchos más de los que caben. A las once de la noche del 28 de marzo sale del puerto con 2.638 personas a bordo. Al día siguiente llega a Orán, en Argelia, donde los refugiados pasarán semanas en el barco y después irán a campos.

En el muelle se quedan unas quince mil personas. Algunas se quitan la vida. Las tropas de Franco y una división italiana los llevan a un campo de almendros cercado con alambre de espino.

En noviembre de ese año, ya en la Segunda Guerra Mundial, un submarino alemán hundirá el Stanbrook en el mar del Norte. Dickson morirá con toda su tripulación. Según un testigo, en los campos de Argelia los refugiados españoles guardarán un minuto de silencio.

El 1 de abril de 1939, por la noche, Radio Nacional interrumpe su programa. Un actor lee un parte de veinticuatro palabras.`,
      q:[['Was erhoffte sich Casado von seinem Putsch?', ['Frieden unter Militärs, ohne Rache', 'Mehr Waffen aus der Sowjetunion', 'Azañas Rückkehr als Präsident'], 'se puede pactar una paz sin venganzas', '¿Qué esperaba conseguir Casado con su golpe?', ['Una paz entre militares sin venganzas', 'La ayuda de la Unión Soviética', 'Que Azaña volviera a su cargo']],
         ['Was bot Franco dem Verteidigungsrat an?', ['Nur die bedingungslose Kapitulation', 'Pässe für alle Offiziere', 'Schiffe für die Flucht übers Meer'], 'Franco no le ofrece nada más que una rendición sin condiciones', '¿Qué ofreció Franco al Consejo de Defensa?', ['Solo una rendición sin condiciones', 'Pasaportes para los oficiales', 'Barcos para huir por mar']],
         ['Wer verlas den Heeresbericht vom 1. April 1939?', ['Ein Schauspieler im Radio', 'General Franco persönlich', 'Ein Oberst seines Stabes'], 'un locutor, el actor Fernando Fernández de Córdoba', '¿Quién leyó el parte del 1 de abril de 1939?', ['Un actor, en la radio', 'El propio general Franco', 'Un oficial en Madrid']]],
      keep:[['Muchos ya no lo creen.', 'Viele glauben es nicht mehr.'], ['En el muelle se quedan unas quince mil personas.', 'Am Kai bleiben etwa fünfzehntausend Menschen zurück.']],
      src:['El Independiente, „El final de la Guerra Civil: la traición de Casado“ (Negrín fürchtet die Repression; Casados Kontakt zu Franco seit Anfang 1939); Universidad Pontificia Comillas, Manuel Aguilera Povedano, „El golpe de Casado en Madrid“ (2019) (Frieden unter Berufsmilitärs, Rolle der Anarchisten); Wikipedia (englisch), „Spanish coup of March 1939“ und „National Defence Council (Spain)“ (5.3., Besteiro, Mera, Rundfunk)',
        'Rebelión, Rundfunkgeschichte zum Ende des Krieges (rund 2000 Tote); Wikipedia (englisch), „Final offensive of the Spanish Civil War“ (Flug von Monóvar bei Elda); Ebre 38, „La huida imposible“, 2011 (Franco verlangt bedingungslose Kapitulation, Besteiro bleibt, Schiffe, die nie kamen); Muy Interesante, „El golpe de Casado“',
        'Juan B. Vilar, Anales de Historia Contemporánea, Passagierliste (2638 Personen); Universitat de València, Ausstellungstext (Abfahrt in der Nacht des 28.3.); Ajuntament de Barcelona, La Virreina (englischer Kohlenfrachter, viel mehr als vorgesehen); Gran Enciclopèdia Catalana, „Stanbrook“ (Ankunft in Mers-el-Kébir am Abend darauf); El Español, 4.7.2024 (über 15 000 zurückgeblieben, Division Littorio, Lager Los Almendros mit Stacheldraht); La Marea, 30.3.2014 (über 50 Selbsttötungen); esdiario (Wochen an Bord, dann Lager)',
        'uboat.net (U-57, keine Überlebenden); VSCW, „Archibald Dickson’s Letter from Oran“ (Schweigeminute in den Lagern in Algerien)'] },
    { title:'Represión', when:'1939–1948', date:'Toda España, 1939–1948',
      hook:'El parte dice que la guerra ha terminado. Para cientos de miles de personas, lo peor empieza ahora.',
      recap:['Casado se subleva contra Negrín, pero Franco solo le ofrece una rendición sin condiciones. Besteiro se queda en Madrid, y desde Alicante zarpa el Stanbrook, mientras miles de personas se quedan en el muelle.',
        'Casado putscht gegen Negrín, doch Franco bietet nur die bedingungslose Kapitulation an. Besteiro bleibt in Madrid, und in Alicante legt die Stanbrook ab, während Tausende am Kai zurückbleiben.'],
      body:`Para los vencedores, la guerra no había empezado en julio de 1936, sino antes. La Ley de Responsabilidades Políticas, de febrero de 1939, castiga a quien haya contribuido a la «subversión» desde el 1 de octubre de 1934 y a quien se haya opuesto al alzamiento, aunque sea con «pasividad grave». Es una ley que mira hacia atrás: castiga lo que era legal cuando se hizo.

Los delitos los juzgan consejos de guerra sumarísimos. En Madrid, cada tribunal ve entre diez y treinta juicios al día, y el defensor es siempre un militar, a menudo un oficial joven sin formación jurídica. La acusación más frecuente es «adhesión a la rebelión». Es decir: a quienes defendieron al Gobierno legal los juzgan por rebeldes los que se rebelaron contra él. Años después, el cuñado de Franco, Ramón Serrano Suñer, lo llamará «justicia al revés».

Julián Besteiro, que esperó en Madrid a los vencedores, pasa por un consejo de guerra. El fiscal pide la muerte, y en julio de 1939 el tribunal lo condena a treinta años. Morirá enfermo en la cárcel de Carmona, en septiembre de 1940. En agosto de ese año, la policía alemana detiene en la Francia ocupada a Lluís Companys, el presidente de la Generalitat, y lo entrega a Franco. Lo juzgan en el castillo de Montjuïc, en Barcelona, y lo fusilan allí al amanecer del 15 de octubre.

Las cárceles no dan abasto. Según las cifras oficiales, a comienzos de 1940 hay más de 270.000 presos. Por los casi trescientos campos de concentración de Franco pasaron, de 1936 a 1947, entre 700.000 y un millón de personas, según el periodista Carlos Hernández. En las cárceles se muere de hambre y de enfermedades. El régimen ofrece una salida, la «redención de penas por el trabajo»: cada día trabajado descuenta de la condena entre medio día y cinco.

La represión no siempre mata. Todos los maestros de la escuela pública pasan por un expediente de depuración. De unos 61.000, alrededor de una cuarta parte recibe alguna sanción, y unos 6.000 pierden su plaza para siempre. La gran mayoría de los sancionados había apoyado la reforma educativa de la República.

¿Cuántos murieron? Las ejecuciones de la posguerra se calculan en unas cincuenta mil. Otros, que cuentan a todos los opositores muertos hasta los años cincuenta, llegan a unos 125.000. El 7 de abril de 1948, Franco levanta el estado de guerra. La justicia militar seguirá juzgando a opositores hasta el final de la dictadura.`,
      q:[['Was meint der Text damit, dass das Gesetz „zurückblickt“?', ['Es bestraft, was damals erlaubt war', 'Es erinnert an die Toten des Krieges', 'Es gilt nur für Taten vor 1931'], 'Es una ley que mira hacia atrás', '¿Qué quiere decir que la ley «mira hacia atrás»?', ['Castiga lo que era legal al hacerse', 'Recuerda a los muertos de la guerra', 'Solo vale para hechos de antes de 1931']],
         ['Warum nannte Serrano Suñer diese Justiz „verkehrt“?', ['Die Putschisten richteten die Treuen als Rebellen', 'Die Richter hatten selbst für die Republik gekämpft', 'Die Urteile wurden alle schon 1940 aufgehoben'], 'los juzgan por rebeldes los que se rebelaron contra él', '¿Por qué hablaba Serrano Suñer de «justicia al revés»?', ['Los sublevados juzgaban a los leales', 'Los jueces habían luchado por la República', 'Las condenas se anularon ya en 1940']],
         ['Was hatte Companys im Oktober 1934 getan?', ['Einen katalanischen Staat ausgerufen', 'Die Generalitat aufgelöst', 'Den Bergleuten in Asturien Waffen geschickt'], 'proclama el 6 de octubre el «Estado Catalán de la República Federal Española»', '¿Qué había hecho Companys en octubre de 1934?', ['Proclamar el Estado Catalán', 'Disolver la Generalitat', 'Mandar armas a los mineros de Asturias']]],
      keep:[['Las cárceles no dan abasto.', 'Die Gefängnisse sind überfüllt.'], ['La represión no siempre mata.', 'Die Repression tötet nicht immer.']],
      src:['BOE vom 13.2.1939, Ley de Responsabilidades Políticas vom 9. Februar, nach Equipo Nizkor (Artikel 1 mit Rückwirkung bis 1.10.1934 und „pasividad grave“); Fernando Peña Rambla, Millars 2009 (Rückwirkung)',
        'Juan José del Águila Torres, „Las supuestas defensas en los consejos de guerra sumarísimos del Franquismo“ (2013) (Verteidiger immer ein Offizier, 10 bis 30 Verfahren täglich nach dem Anwaltskollegium Madrid, November 1939); Revista Minius, Universidade de Vigo („adhesión“ und „auxilio a la rebelión“); Fundación Juan March, Artikel über Serrano Suñers Erinnerungen („justicia al revés“)',
        'Fundación Pablo Iglesias, Besteiros parlamentarische Laufbahn (Kriegsgericht, Ankläger fordert den Tod); Otago Daily Times, 12.7.1939 (30 Jahre Haft); Wikipedia (englisch), „Julián Besteiro“ (Tod in Carmona am 27.9.1940); Universitat Autònoma de Barcelona, Chronik nach Josep M. Solé i Sabaté (Festnahme am 13.8.1940 durch deutsche Militärpolizei); Público, 2015, und Ara (Kriegsgericht in Montjuïc, Erschießung am 15.10.1940 im Morgengrauen)',
        'Historia Contemporánea 51, „Morir de hambre en las cárceles de Franco“ (270 719 Gefangene Anfang 1940, Hunger und Krankheiten); eldiario.es und Público, Carlos Hernández (296 Lager, 700 000 bis eine Million Menschen); Mirta Núñez Díaz-Balart, Historia y Comunicación Social, 1999 (ein Arbeitstag gleich einem halben bis fünf Tagen Strafe)',
        'Francisco Morente Valero, „La Escuela y el Estado Nuevo“ (1997), zitiert von der Universidad de La Laguna (61 000 Verfahren, ein Viertel bestraft, rund 6000 entlassen, vor allem Lehrer der Reform); Julián Casanova nach Muy Interesante und Universidad de Zaragoza (rund 50 000 Hinrichtungen); Público, „Más de 50.000 personas fueron asesinadas durante la posguerra“ (Reig Tapia und Núñez: rund 125 000 bis Mitte der Fünfzigerjahre); Wikipedia (englisch), „First Francoism“ (Kriegszustand bis 7.4.1948); Dialnet, Militärjustiz von April 1939 bis November 1975'] },
    { title:'Mauthausen', when:'1939–1946', date:'Francia, Austria y Núremberg, 1939–1946',
      hook:'En agosto de 1940, un tren de mercancías se detiene junto al Danubio.',
      recap:['Una ley castiga hacia atrás, hasta 1934, y los consejos de guerra juzgan por rebelión a quienes defendieron la República. Besteiro muere en la cárcel, Companys es fusilado, y las cárceles y los campos se llenan.',
        'Ein Gesetz straft rückwirkend bis 1934, und Kriegsgerichte verurteilen die Verteidiger der Republik wegen Rebellion. Besteiro stirbt im Gefängnis, Companys wird erschossen, und Gefängnisse und Lager füllen sich.'],
      body:`En la primavera de 1939, Francia no sabe qué hacer con tantos refugiados. A los hombres de los campos les ofrece tres salidas: volver a la España de Franco, alistarse en la Legión Extranjera o entrar en las Compañías de Trabajadores Extranjeros, que trabajan para el ejército francés. Unos sesenta mil españoles eligen las compañías. Muchos acaban construyendo fortificaciones cerca de la frontera alemana.

En junio de 1940, Alemania derrota a Francia en seis semanas, y miles de esos españoles caen prisioneros. Al principio están en campos para prisioneros de guerra, como los franceses. Pero en verano empiezan a salir trenes hacia Mauthausen, un campo de concentración en Austria, junto a una cantera de granito. El primero llega el 6 de agosto, con unos cuatrocientos españoles.

El 24 de agosto llega otro tren. Ha salido de un campo de refugiados de Angulema, en Francia, con 927 españoles: hombres, mujeres y niños, casi todos civiles. Es el primer convoy de civiles deportados desde Europa occidental. En Mauthausen bajan los hombres y los chicos de más de catorce años. A las mujeres y a los niños los devuelven a la España de Franco.

En el campo, los españoles llevan el triángulo azul de los apátridas, con una S de Spanier, «español». La dictadura los trata como apátridas y no hace nada por ellos. Quién decidió ese destino se discute todavía. Unos historiadores ven pruebas de que Madrid lo pidió, y otros dicen que no hay ningún documento que lo demuestre.

Los presos suben bloques de piedra por los 186 peldaños de la cantera, la «escalera de la muerte». Por Mauthausen y sus campos pasan unos 7.200 españoles, y mueren entre 4.400 y 4.800, según los recuentos. La mayoría muere en 1941 y 1942, en Gusen, un campo vecino aún más mortífero.

Francisco Boix, un fotógrafo de Barcelona de veinte años, trabaja en el laboratorio fotográfico de las SS. Cuando los nazis ordenan destruir las fotos, él y otros presos esconden miles de negativos, y una vecina del pueblo los guarda en su casa.

El 5 de mayo de 1945 llegan los soldados estadounidenses. Sobre la entrada los espera una pancarta de los presos: «Los españoles antifascistas saludan a las fuerzas libertadoras». Para ellos no hay vuelta a casa. España sigue siendo de Franco. En enero de 1946, Boix declara como testigo en Núremberg. Sus fotos muestran en el campo a jefes nazis que decían no conocerlo.`,
      q:[['Warum trugen die Spanier in Mauthausen ein blaues Dreieck?', ['Man behandelte sie als Staatenlose', 'Sie galten als Kriegsgefangene', 'Sie hatten für Frankreich gearbeitet'], 'el triángulo azul de los apátridas', '¿Por qué llevaban los españoles un triángulo azul?', ['Los trataban como apátridas', 'Eran prisioneros de guerra', 'Habían trabajado para Francia']],
         ['Warum waren Boix’ Fotos in Nürnberg wichtig?', ['Sie zeigten Nazigrößen im Lager', 'Sie zeigten die Ankunft der Amerikaner', 'Sie enthielten die Namen aller Toten'], 'jefes nazis que decían no conocerlo', '¿Por qué importaban las fotos de Boix en Núremberg?', ['Mostraban a jefes nazis en el campo', 'Mostraban la llegada de los americanos', 'Daban los nombres de todos los muertos']],
         ['Wie lebten im Februar 1939 rund hunderttausend Menschen in Argelès?', ['Am Strand, im Winter, ohne Dach', 'In Baracken der französischen Armee', 'In Zelten des Roten Kreuzes'], 'unas cien mil personas viven en la playa de Argelès, en pleno invierno y sin ningún refugio', '¿Cómo vivían en Argelès unas cien mil personas en 1939?', ['En la playa, sin refugio, en invierno', 'En barracones del ejército francés', 'En tiendas de la Cruz Roja']]],
      keep:[['Quién decidió ese destino se discute todavía.', 'Wer über dieses Schicksal entschied, ist bis heute umstritten.'], ['Para ellos no hay vuelta a casa.', 'Für sie gibt es keine Heimkehr.']],
      src:['Público, „Republicanos españoles en campos de concentración nazis“ (Rückkehr, Fremdenlegion oder CTE); Universidad Carlos III, Hispania Nova (rund 60 000 Spanier in den CTE); Museu del Ferrocarril, Ausstellungstext (Befestigungen an der Grenze); VSCW, „The Transfer of Spanish Prisoners“ (Stalags, Ankunft am 6.8.1940); Universidad Francisco de Vitoria (392 Gefangene im ersten Transport)',
        'Diario de León, Besprechung von Armengou und Belis, „El convoy de los 927“ (erster Transport von Zivilisten aus Westeuropa, Frauen und Kinder nach Spanien zurück); Département Charente, Lebensläufe der Deportierten (Abfahrt am 20.8., Ankunft am 24.8., Männer über 14 Jahren)',
        'El Salto, „Mauthausen, el campo de los españoles“ (blaues Dreieck mit S, 186 Stufen) und „La caja negra“ (nach franquistischem Recht staatenlos); David Wingeate Pike, „Spaniards in the Holocaust“ (kein Beleg für ein Gesuch Serrano Suñers); eldiario.es, Carlos Hernández (Verantwortung Francos belegt); Diario de León, 2025 (7251 Spanier, 4761 Tote); Ministerio de la Presidencia, Liste der Toten (Gusen 3959); Diego Martínez López, Historia y Política 54, 2025 (Morde vor allem 1941 und 1942)',
        'El Independiente, 2017 (Boix, geboren 1920, Ankunft am 27.1.1941, fast 20 000 Negative, versteckt bei einer Nachbarin, Zeuge in Dachau und Nürnberg); IMDb und Wikipedia (englisch), „Francisco Boix“ (Aussage am 28. und 29.1.1946); USHMM, Enzyklopädie (Befreiung am 5.5.1945); Público, 2016 (Spruchband, keine Heimkehr nach Spanien)'] },
    { title:'Exilio', when:'1939–1957', date:'México, Chile, Argelia y la Unión Soviética, 1939–1957',
      hook:'Al otro lado del Atlántico, un país abre sus puertas a los vencidos.',
      recap:['Miles de republicanos que trabajaban para el ejército francés caen prisioneros en 1940. Unos 7.200 acaban en Mauthausen, donde muere la mayoría, y el fotógrafo Francisco Boix salva las pruebas.',
        'Tausende Republikaner, die für die französische Armee arbeiten, geraten 1940 in Gefangenschaft. Rund 7200 kommen nach Mauthausen, wo die meisten sterben, und der Fotograf Francisco Boix rettet die Beweise.'],
      body:`El presidente de México, Lázaro Cárdenas, había apoyado a la República durante toda la guerra. Ahora abre las puertas de su país a los vencidos, y en Francia el diplomático Gilberto Bosques organiza, por orden suya, el viaje de muchos de ellos. El 13 de junio de 1939, el vapor Sinaia llega a Veracruz con unos 1.600 refugiados. Detrás vendrán otros barcos. En total, México acoge a casi 25.000 republicanos: maestros, médicos, obreros, científicos, poetas. Muchos darán clase en la universidad mexicana. Durante casi cuarenta años, México no tendrá relaciones con la España de Franco.

En Chile, el poeta Pablo Neruda, enviado a París como cónsul para la inmigración española, consigue un viejo carguero, el Winnipeg. El 3 de septiembre de 1939, el día en que Francia y Gran Bretaña declaran la guerra a Alemania, desembarcan en Valparaíso más de 2.200 españoles. Neruda lo consideró siempre su mejor poema.

No todos los barcos llevan a la libertad. Los pasajeros del Stanbrook pasan semanas encerrados en el barco, en el puerto de Orán, y después van a campos en el interior de Argelia. Con el régimen de Vichy, unos dos mil refugiados españoles acaban en campos de trabajo de Argelia y Marruecos, construyendo una vía de tren a través del desierto, el Transahariano. Algunos saldrán de allí para luchar contra Hitler. La Nueve, una compañía de la división del general Leclerc formada casi solo por republicanos españoles, es la primera unidad que entra en París, la noche del 24 de agosto de 1944. Sus vehículos se llaman Guadalajara, Teruel, Ebro y Guernica.

Hay también un exilio de niños. En 1937 y 1938, la República había enviado a la Unión Soviética a 2.895 niños, la mayoría vascos y asturianos, para protegerlos de la guerra. Creían que volverían en unos meses. La guerra mundial, y después la dictadura, lo impiden. Los primeros regresan en 1956 y 1957, ya adultos, a un país que no conocen.

La República sigue existiendo en el exilio, aunque dividida. Negrín se considera todavía jefe del Gobierno. En agosto de 1945, ante las Cortes republicanas reunidas en México, presenta su dimisión, y José Giral forma un nuevo Gobierno. México lo reconoce enseguida.

Muchos exiliados creían que Franco caería con Hitler y Mussolini, y que el regreso sería cuestión de meses. Franco no cayó.`,
      q:[['Warum blieben viele der Kinder fast zwanzig Jahre in der Sowjetunion?', ['Krieg und Diktatur ließen es nicht zu', 'Sie hatten in Moskau Familien gegründet', 'Ihre Eltern lebten nicht mehr in Spanien'], 'La guerra mundial, y después la dictadura, lo impiden', '¿Por qué se quedaron casi veinte años en la Unión Soviética muchos niños?', ['La guerra y la dictadura lo impidieron', 'Se habían casado y tenían hijos en Moscú', 'Sus padres ya no vivían en España']],
         ['Woran zeigt sich, dass Mexiko Franco nie anerkannte?', ['Keine Beziehungen, fast vierzig Jahre lang', 'Es schloss seine Grenze für alle Spanier', 'Es verkaufte Franco nie wieder Öl'], 'México no tendrá relaciones con la España de Franco', '¿En qué se ve que México no aceptó a Franco?', ['Casi cuarenta años sin relaciones', 'Cerró la frontera a los españoles', 'Nunca más le vendió petróleo']],
         ['Wozu war die Stanbrook eigentlich nach Alicante gekommen?', ['Um Orangen und Safran zu laden', 'Um Flüchtlinge abzuholen', 'Um Waffen für Madrid zu bringen'], 'un viejo carbonero inglés que ha venido a cargar naranjas y azafrán', '¿A qué había ido el Stanbrook a Alicante?', ['A cargar naranjas y azafrán', 'A recoger a los refugiados', 'A llevar armas a Madrid']]],
      keep:[['Detrás vendrán otros barcos.', 'Weitere Schiffe werden folgen.'], ['Franco no cayó.', 'Franco fiel nicht.']],
      src:['Comisión Nacional de los Derechos Humanos (México), Gedenkblatt zum 13. Juni (Sinaia in Veracruz, 1599 Passagiere); Gaceta UNAM, 2019 (fast 25 000 Flüchtlinge, Gilberto Bosques, Beitrag zur Universität); El Colegio de México und Revista Complutense de Historia de América (Beziehungen erst am 28.3.1977, zuvor fast 40 Jahre mit der Exilregierung)',
        'Memoria Chilena (Neruda als Konsul für die spanische Einwanderung, Abfahrt am 4.8., Ankunft am 3.9.1939 mit über 2200 Flüchtlingen); Equipo Nizkor, „70 años del mejor poema de Neruda“; Universitat de València, Ausstellung „Chemins de fer, chemins de sable“ (rund 2000 Spanier in Arbeitslagern für den Transsaharabahn-Bau, darunter Passagiere der Stanbrook); Historia del Presente, UNED (Wochen an Bord, dann Camp Morand und Suzzoni)',
        'Público, „Stanbrook, los últimos exiliados de la República“ (Spanier aus den Lagern in Algerien, viele von der Stanbrook, in der neunten Kompanie); La Moncloa, 2024, und Ara, 2024 (La Nueve als erste Einheit am Abend des 24.8.1944 in Paris, Namen der Fahrzeuge); eldiario.es, „La Nueve“ (man hoffte, als Nächster falle Franco)',
        'Wikipedia (englisch), „Niños de Rusia“ (2895 Kinder in vier Transporten 1937 und 1938, vor allem aus dem Baskenland und Asturien, kurzer Aufenthalt erwartet); Público, 2017, und Pablo Aguirre Herráinz, „¿Extraños en casa?“ (Rückkehr 1956 und 1957, als Erwachsene)',
        'Wikipedia (englisch), „Spanish Republican government in exile“ (Negrín bis 17.8.1945, Nachfolger Giral); Público, „Tenían un plan oculto“ (Rücktritt vor den Cortes in Mexiko); Dialnet, Anerkennung durch Mexiko am 28.8.1945; Universidad Complutense, Hinweis auf Jorge de Hoyos Puente, „La utopía del regreso“ (2012)'] },
    { title:'Cuelgamuros', when:'1940–1975', date:'Sierra de Guadarrama, 1940–1975',
      hook:'En la sierra, cerca de Madrid, Franco elige una montaña para sus muertos.',
      recap:['México acoge a casi 25.000 republicanos, y el Winnipeg lleva a más de 2.200 a Chile. Otros acaban en campos de Argelia, y los niños enviados a la Unión Soviética no vuelven hasta 1956.',
        'Mexiko nimmt fast 25 000 Republikaner auf, und die Winnipeg bringt über 2200 nach Chile. Andere landen in Lagern in Algerien, und die Kinder, die in die Sowjetunion geschickt wurden, kehren erst 1956 zurück.'],
      body:`El 1 de abril de 1940, primer aniversario de la victoria, Franco firma un decreto. En la finca de Cuelgamuros, en la sierra de Guadarrama, cerca de El Escorial, se construirá una basílica excavada en la roca, un monasterio y, encima, una cruz de 150 metros, que se verá desde muy lejos. El decreto explica para quién: para «perpetuar la memoria de los que cayeron en nuestra gloriosa Cruzada». Los muertos del otro bando no cuentan.

Las obras empiezan en 1941 y duran casi dieciocho años. Entre 1943 y 1950 trabajan en ellas, junto a obreros libres, presos que redimen así su condena: cada día de trabajo les descuenta varios de pena. Algunas familias construyen chabolas junto a las obras para estar cerca de ellos. ¿Cuántos presos fueron? No se sabe con exactitud: las cifras publicadas van de unos dos mil a veinte mil, y los registros que se conservan no permiten contarlos.

El 1 de abril de 1959, veinte años después del último parte, Franco inaugura el monumento. La víspera llegan los restos de José Antonio Primo de Rivera, el fundador de Falange, que descansará junto al altar mayor.

Pero las criptas están medio vacías. En algunas provincias, las familias de los caídos franquistas no quieren que sus muertos se vayan a Madrid. El régimen cambia entonces el discurso. Una circular de 1958 pide enterrar en el Valle a los caídos «sin distinción del campo en que combatieron», siempre que fueran españoles y católicos. El monumento de la Cruzada se presenta ahora como un lugar de reconciliación.

Desde 1959 hasta 1983 llegan a Cuelgamuros cajas con los restos de 33.833 personas, sacados de cementerios y fosas comunes de casi toda España. Más de 12.000 no tienen nombre. Las normas pedían el permiso de las familias para los restos identificados. Para los demás, ni siquiera eso. Muchas veces nadie preguntó. Así llegaron, en abril de 1959, los restos de los hermanos Manuel y Antonio Ramiro Lapeña, dos republicanos de un pueblo de Zaragoza fusilados por los sublevados en 1936. Su familia no supo nada.

Franco muere el 20 de noviembre de 1975. Tres días después lo entierran en Cuelgamuros, junto al altar mayor, a pocos metros de José Antonio. Debajo, en las criptas, siguen las cajas.`,
      q:[['Warum kamen ab 1959 auch Tote der Republik nach Cuelgamuros?', ['Die Krypten waren halb leer', 'Die Familien hatten darum gebeten', 'Ein neues Gesetz verlangte es'], 'las criptas están medio vacías', '¿Por qué llevaron también muertos republicanos a Cuelgamuros?', ['Las criptas estaban medio vacías', 'Sus familias lo habían pedido', 'Lo exigía una ley nueva']],
         ['Was weiß man über die Zahl der Häftlinge, die dort arbeiteten?', ['Sie ist nicht genau bekannt', 'Es waren genau zwanzigtausend', 'Es arbeiteten dort keine Häftlinge'], 'No se sabe con exactitud', '¿Qué se sabe del número de presos que trabajaron allí?', ['Que no se conoce con exactitud', 'Que fueron veinte mil exactos', 'Que allí no trabajó ningún preso']],
         ['Wie war José Antonio Primo de Rivera 1936 gestorben?', ['Erschossen im Gefängnis von Alicante', 'Gefallen an der Front vor Madrid', 'Bei einem Flugzeugabsturz nahe Burgos'], 'en la cárcel de Alicante, es fusilado José Antonio Primo de Rivera', '¿Cómo había muerto José Antonio Primo de Rivera?', ['Fusilado en la cárcel de Alicante', 'En el frente, cerca de Madrid', 'En un accidente de avión en Burgos']]],
      keep:[['Muchas veces nadie preguntó.', 'Oft fragte niemand.'], ['Debajo, en las criptas, siguen las cajas.', 'Darunter, in den Krypten, stehen noch immer die Kisten.']],
      src:['Público, „Diez preguntas y respuestas sobre el Valle de los Caídos“ (Dekret vom 1.4.1940, Einweihung am 1.4.1959); Kommission der Sachverständigen für die Zukunft des Valle de los Caídos, Bericht 2011 (Wortlaut des Dekrets, Bauzeit ab 1941, Rundschreiben von 1958 und 1959, Zustimmung nur bei identifizierten Toten); Muy Interesante (nur die Toten der eigenen Seite gemeint); Universidad de Valladolid, Abschlussarbeit (Kreuz von 150 Metern); Aciprensa nach Alberto Bárcena (mehrere Tage Strafnachlass je Arbeitstag)',
        'Luis Antonio Ruiz Casero, „Con la Cruz (de los Caídos) a cuestas“, Cuadernos de Historia Contemporánea 45, 2023 (Strafkommandos 1943 bis 1950, Gesamtzahl nicht feststellbar); El Salto, „La historia perdida del valle de los presos“ (Hütten der Familien); Libertad Digital (rund 2000 Häftlinge in acht Jahren) und Isaías Lafuente, „Esclavos por la patria“ (2002), nach derselben Quelle (20 000); Ministerio de la Presidencia, „Arqueología del Valle de los Caídos“ (genaue Zahl unbekannt)',
        'El Independiente, 2019, und The Objective, 2023 (Überführung José Antonios am 30. und 31.3.1959); Público, „Franco gastó 226 millones“, und Universidad de Valladolid nach La Vanguardia, 30.5.1958 (Weigerung franquistischer Familien, Rundschreiben „sin distinción del campo en que combatieron“, spanisch und katholisch); Dialnet, Burbano Trimiño, 2015 (Wandel zur „Versöhnung“)',
        'Ministerio de Política Territorial und Público (11 060 Kisten, 33 833 Tote von 1959 bis 1983, 12 410 ohne Namen); eldiario.es (ohne Zustimmung, oft ohne Wissen der Familien); La Moncloa, 2019, und Público (Brüder Lapeña, am 8.4.1959 aus Calatayud überführt, ohne Wissen der Familie); VSCW und 3Cat (Franco am 23.11.1975 vor dem Hauptaltar beigesetzt, wenige Meter von José Antonio)'] },
    { title:'Transición y amnistía', when:'1975–1977', date:'Madrid, 1975–1977',
      hook:'Franco ha muerto. Ahora el país tiene que decidir qué hace con cuarenta años de pasado.',
      recap:['Franco manda construir en Cuelgamuros un monumento a los caídos de su bando, en parte con presos. Para llenar las criptas llegan también restos de republicanos, muchas veces sin que sus familias lo sepan, y en 1975 entierran allí a Franco.',
        'Franco lässt in Cuelgamuros ein Denkmal für die Gefallenen seiner Seite bauen, zum Teil von Häftlingen. Um die Krypten zu füllen, kommen auch Gebeine von Republikanern dorthin, oft ohne Wissen der Familien, und 1975 wird Franco dort beigesetzt.'],
      body:`Franco muere el 20 de noviembre de 1975. Dos días después, las Cortes proclaman rey a Juan Carlos de Borbón, el sucesor que el propio dictador había elegido en 1969. Nadie sabe todavía si habrá democracia.

En julio de 1976, el rey nombra presidente del Gobierno a Adolfo Suárez, un político que viene del Movimiento, el partido único del régimen. Suárez consigue que las Cortes franquistas voten su propio final: la Ley para la Reforma Política. El 15 de diciembre de 1976, el 94 % de los votantes vota sí en el referéndum.

Desde febrero de 1976 vive en Madrid, escondido bajo una peluca, Santiago Carrillo, el secretario general del Partido Comunista, que sigue siendo ilegal. El 22 de diciembre lo detiene la policía, y ocho días después sale en libertad bajo fianza. Para buena parte de la derecha, Carrillo es el hombre de Paracuellos. Él siempre negó cualquier responsabilidad. Los historiadores no coinciden. Para Paul Preston, es imposible que no supiera nada. Según Julius Ruiz, no dio la orden, pero conocía la operación y apoyó a quienes la llevaron a cabo.

El 24 de enero de 1977, unos pistoleros de extrema derecha matan a cinco personas en un despacho de abogados laboralistas de la calle Atocha, en Madrid, vinculado al Partido Comunista. Más de cien mil personas acompañan los féretros en silencio. El 9 de abril, un Sábado Santo, Suárez legaliza el partido. El 15 de junio se celebran las primeras elecciones libres desde 1936. Entre los diputados está Dolores Ibárruri, la Pasionaria, que ha vuelto en mayo tras casi cuarenta años de exilio.

La primera gran ley de las nuevas Cortes es la de amnistía, de octubre de 1977. Perdona los delitos de intención política anteriores al 15 de diciembre de 1976, el día del referéndum. La pedía sobre todo la izquierda, para vaciar las cárceles. Recibe 296 votos a favor y dos en contra. El comunista Marcelino Camacho, que había pasado años en prisión, dice en el Congreso: «hemos enterrado nuestros muertos y nuestros rencores».

Pero la ley perdona también los delitos de las autoridades, los funcionarios y los policías contra los derechos de las personas. Con los años, los tribunales la invocarán para no investigar los crímenes de la dictadura. Para unos, fue el precio de una transición en paz. Para otros, el comienzo de la impunidad.`,
      q:[['Warum gilt die Amnestie gerade bis zum 15. Dezember 1976?', ['An dem Tag stimmte Spanien der Reform zu', 'An dem Tag wurde Carrillo verhaftet', 'An dem Tag starb Franco'], 'el día del referéndum', '¿Por qué la amnistía llega justo hasta el 15 de diciembre de 1976?', ['Ese día se votó la reforma política', 'Ese día detuvieron a Carrillo', 'Ese día murió Franco']],
         ['Warum sehen manche in der Amnestie den Beginn der Straflosigkeit?', ['Sie schützte auch Beamte und Polizisten', 'Sie galt nur für kommunistische Häftlinge', 'Sie wurde ohne jede Abstimmung beschlossen'], 'los delitos de las autoridades, los funcionarios y los policías', '¿Por qué algunos ven en la amnistía el comienzo de la impunidad?', ['Perdonaba a los agentes del régimen', 'Solo valía para presos comunistas', 'Se aprobó en el Congreso sin votación']],
         ['Wer konnte die Erschießungen von Paracuellos stoppen?', ['Der Anarchist Melchor Rodríguez', 'Der junge Santiago Carrillo', 'General José Miaja'], 'El anarquista Melchor Rodríguez, al frente de las prisiones, consigue parar los fusilamientos', '¿Quién consiguió parar los fusilamientos de Paracuellos?', ['El anarquista Melchor Rodríguez', 'El joven Santiago Carrillo', 'El general José Miaja']]],
      keep:[['Nadie sabe todavía si habrá democracia.', 'Noch weiß niemand, ob es eine Demokratie geben wird.'], ['Los historiadores no coinciden.', 'Die Historiker sind sich nicht einig.']],
      src:['Biblioteca Virtual Miguel de Cervantes, Biografie Juan Carlos I (Proklamation am 22.11.1975) und Diario 16, 23.7.1979 (Nachfolger seit Juli 1969); El Debate, 2025, und Universität Sheffield, History Matters (Suárez ab Juli 1976); Universidad Carlos III, OpenCourseWare, Rosario Ruiz Franco (Gesetz über die politische Reform, 94,2 % am 15.12.1976)',
        'El Independiente (Carrillo seit Februar 1976 mit Perücke im Land); Arriba, 23.12.1976, und Amnesty International, 1977 (Festnahme am 22.12., gegen Kaution frei am 30.12.1976); Público (Fraga zum Groll wegen Paracuellos); Público, 2011 (Paul Preston: Carrillo lügt); Universität Edinburgh, REF 2021, Julius Ruiz (nicht der Befehl, aber Kenntnis und Unterstützung)',
        'eldiario.es, 2017 (fünf Tote in der Calle Atocha 55, über 100 000 beim Begräbnis, Schweigen); Universidad Carlos III, OpenCourseWare (Legalisierung am Karsamstag, 9.4.1977); Wikipedia (englisch), „1977 Spanish general election“ (15.6.1977); Universidad Complutense, Estudios sobre el Mensaje Periodístico, 2016 (Rückkehr der Pasionaria am 13.5.1977)',
        'BOE vom 17.10.1977, Gesetz 46/1977 (Stichtag 15.12.1976, Artikel 2 e und f); Maldita, 2023, und El País, 15.10.1977 (296 Ja, 2 Nein, 18 Enthaltungen); Público, „Ley de Amnistía, no de impunidad“ (Forderung der Linken); eldiario.es, 2017 (Camacho im Kongress); Tribunal Supremo, Urteil 101/2012, nach dem Consejo General del Poder Judicial (Amnestiegesetz gilt weiter); Eduardo Ranz Alonso, Historia y Comunicación Social, 2018 („soporte para la impunidad“)'] },
    { title:'Guernica vuelve', when:'1937–2026', date:'Nueva York, Madrid y Gernika, 1937–2026',
      hook:'Desde 1939, el cuadro más famoso de la guerra vive en Nueva York.',
      recap:['Tras la muerte de Franco, Suárez desmonta la dictadura desde dentro, legaliza el Partido Comunista y convoca elecciones. La ley de amnistía de 1977 abre las cárceles, pero también protege a los funcionarios de la dictadura.',
        'Nach Francos Tod baut Suárez die Diktatur von innen ab, legalisiert die Kommunistische Partei und lässt wählen. Das Amnestiegesetz von 1977 öffnet die Gefängnisse, schützt aber auch die Beamten der Diktatur.'],
      body:`En realidad, el Guernica no vuelve a España en 1981. Llega por primera vez. Picasso lo pintó en París en 1937 para el pabellón de la República, y en 1939 el cuadro viajó a Nueva York para una exposición. Cuando estalló la Segunda Guerra Mundial, Picasso pidió al Museo de Arte Moderno, el MoMA, que lo guardara. Allí se quedó más de cuarenta años.

En 1969, el régimen de Franco quiere traerlo a Madrid. La dictadura que durante décadas ha culpado a los republicanos de la destrucción de Gernika pide ahora el cuadro que la denuncia. Picasso se niega. A través de su abogado, Roland Dumas, deja por escrito su voluntad: el cuadro pertenece al pueblo español, pero solo irá a España cuando se hayan restablecido «las libertades públicas».

Picasso muere en 1973, y Franco dos años y medio después. Empieza entonces otra discusión: ¿qué quería decir el pintor? Algunos sostienen que esperaba una república. Dumas aclara que hablaba de libertades individuales, no de una forma de Estado. En 1978 acepta que las condiciones se cumplen.

El 23 de febrero de 1981, un grupo de guardias civiles asalta el Congreso. El golpe fracasa en menos de un día, pero quienes negocian con Nueva York temen perder el cuadro para siempre.

El 9 de septiembre de 1981, el Guernica sube en Nueva York a un vuelo normal de Iberia. Ninguno de los 319 pasajeros lo sabe. A las cinco y media de la mañana siguiente aterriza en Madrid, y a bordo les dan la noticia: han viajado con el Guernica. Los pasajeros aplauden. El cuadro se instala en el Casón del Buen Retiro, junto al Prado, detrás de un cristal blindado. Algunos lo llaman el último exiliado.

En 1992 pasa al Museo Reina Sofía, y allí sigue. Desde el País Vasco se ha pedido varias veces llevarlo a Bilbao, por ejemplo en 1997 y en 2026, para el noventa aniversario del bombardeo. El museo se ha negado siempre: dice que el cuadro está demasiado frágil para viajar.

Gernika esperaba también otra cosa. En 1997, el presidente alemán Roman Herzog escribió a los supervivientes y reconoció la culpa de los aviadores alemanes. Al año siguiente lo hizo el Parlamento alemán. En noviembre de 2025, otro presidente alemán, Frank-Walter Steinmeier, visitó la villa. Con ese motivo, el presidente vasco pidió que también el Estado español reconociera el daño causado.`,
      q:[['Warum sagt der Text, das Guernica sei 1981 nicht „zurückgekehrt“?', ['Es war nie zuvor in Spanien gewesen', 'Es war bis dahin in Paris geblieben', 'Es kam erst 1992 nach Madrid ins Museum'], 'Llega por primera vez', '¿Por qué dice el texto que el Guernica no «vuelve» en 1981?', ['Nunca había estado en España', 'Se había quedado en París hasta entonces', 'Llegó a Madrid solo en 1992']],
         ['Welche Bedingung stellte Picasso für die Reise nach Spanien?', ['Die Wiederherstellung der Freiheiten', 'Eine Ausstellung zuerst in Gernika', 'Die Rückkehr der Republik als Staatsform'], 'cuando se hayan restablecido «las libertades públicas»', '¿Qué condición puso Picasso para que el cuadro fuera a España?', ['Que volvieran las libertades públicas', 'Que se expusiera primero en Gernika', 'Que volviera la República como Estado']],
         ['Wie war General Juan Picasso mit dem Maler verwandt?', ['Er war ein Cousin seiner Mutter', 'Er war ein Onkel seines Vaters', 'Er war sein älterer Bruder'], 'Era primo hermano de la madre de un pintor que vivía en París', '¿Qué parentesco tenía el general Juan Picasso con el pintor?', ['Era primo de su madre', 'Era tío de su padre', 'Era su hermano mayor']]],
      keep:[['Picasso se niega.', 'Picasso lehnt ab.'], ['Los pasajeros aplauden.', 'Die Passagiere applaudieren.']],
      src:['Ara, 2026, „Los excesos que ha sufrido el Guernica“ (erst 1981 in Spanien, Ankunft im MoMA, Leihgabe bis zur Wiederherstellung der Freiheiten, Panzerglas); History.com (Bitte Picassos bei Kriegsausbruch); Museo Reina Sofía, Repensar Guernica (The New York Times, 29.10. und 14.11.1969: Franco will das Bild, Picasso lehnt ab, Brief von Roland Dumas vom 12.11.1969)',
        'Perfil, 2025 (Brief Picassos an das MoMA von 1970, „libertades públicas“); Público, „Picasso, 80 años del Guernica“ (schriftlicher Wille); Fundación Juan March, Pressearchiv (Dumas: individuelle Freiheiten statt Republik); El Espectador, 2024 (1978 Zustimmung von Dumas, 23. Februar 1981 und die Sorge der Verhandler); KCH Comunicación (Ansage an Bord)',
        'Iberia, 2021 (Linienflug am 9.9.1981, 319 Passagiere, Ankunft um 5.27 Uhr); Universidad Complutense, Violeta Izquierdo (Casón del Buen Retiro, 1992 Reina Sofía); Xataka, 2026 („último exiliado“); The Art Newspaper, 2026, und Deia, 2026 (Anfragen aus dem Baskenland 1997 und 2026 abgelehnt, Zustand des Bildes)',
        'Rheinpfalz, 2025, und Deutsches Historisches Museum (Herzogs Botschaft 1997, Bundestag 1998); Orain, 28.11.2025 (Besuch Steinmeiers); Última Hora, 29.11.2025 (Lehendakari Imanol Pradales an den spanischen Staat)'] },
    { title:'Las fosas', when:'2000–2026', date:'El Bierzo, Madrid y Alfacar, 2000–2026',
      hook:'En una cuneta del Bierzo, un nieto busca a su abuelo.',
      recap:['El Guernica llega a España por primera vez en 1981, cuando Picasso ya ha muerto, y se queda en Madrid. Alemania pide perdón a Gernika en 1997.',
        'Das Guernica kommt 1981 zum ersten Mal nach Spanien, als Picasso schon tot ist, und bleibt in Madrid. Deutschland bittet Gernika 1997 um Vergebung.'],
      body:`En marzo de 2000, el periodista Emilio Silva viaja al Bierzo, en León, para preparar una novela. Allí un hombre le dice que sabe dónde está enterrado su abuelo. Emilio Silva Faba, dueño de una tienda en Villafranca del Bierzo, había sido asesinado por falangistas el 16 de octubre de 1936, junto con otros doce hombres. Sus cuerpos estaban en una cuneta, a la entrada de Priaranza.

En octubre de 2000, un equipo de arqueólogos y forenses abre la fosa. Es la primera vez que en España se busca así a víctimas del franquismo, con métodos científicos, y el abuelo de Silva será el primer desaparecido identificado por su ADN. Días antes, Silva ha publicado en un periódico de León un artículo con una palabra que hasta entonces se usaba para Argentina y Chile: «Mi abuelo también fue un desaparecido». De esa fosa nace la Asociación para la Recuperación de la Memoria Histórica.

En los años siguientes se abren cientos de fosas, casi siempre por iniciativa de familias y asociaciones. La Ley de Memoria Histórica de 2007 reconoce a las víctimas, pero el Estado no asume la búsqueda. En octubre de 2008, el juez Baltasar Garzón se declara competente para investigar los crímenes del franquismo. El Tribunal Supremo lo juzga por ello. En 2012 lo absuelve, pero deja claro que esos crímenes no se pueden juzgar: lo impiden la ley de amnistía y la prescripción.

El 24 de octubre de 2019, tras una sentencia del Supremo, Franco sale de Cuelgamuros. Un helicóptero lleva su ataúd al cementerio de Mingorrubio, en El Pardo, donde está enterrada su mujer. La Ley de Memoria Democrática, de 2022, cambia el reparto: la búsqueda de los desaparecidos, unos 114.000, pasa a ser tarea del Estado, con un mapa de fosas y un banco de ADN. El Valle de los Caídos se llama desde entonces Valle de Cuelgamuros.

En junio de 2023 entran en las criptas los forenses, para buscar a las víctimas que piden sus familias, y las primeras han vuelto ya a sus pueblos. Manuel Lapeña, hijo de uno de los dos hermanos, no llegó a verlo: murió en 2021, a los 97 años, con su padre todavía en las criptas.

A Federico García Lorca no lo ha encontrado nadie. Se ha excavado en Alfacar en 2009 y entre 2014 y 2016, sin hallar sus restos, y su familia nunca ha apoyado esas búsquedas.

El último parte decía que la guerra había terminado. Para las familias que todavía buscan, no ha terminado del todo.`,
      q:[['Warum war die Grabung in Priaranza ein Wendepunkt?', ['Erstmals suchte man wissenschaftlich', 'Erstmals zahlte der Staat dafür', 'Erstmals wurde ein Täter verurteilt'], 'Es la primera vez que en España se busca así a víctimas del franquismo', '¿Por qué la fosa de Priaranza marcó un antes y un después?', ['Fue la primera búsqueda científica', 'Fue la primera pagada por el Estado', 'Acabó con un culpable condenado']],
         ['Was stellte der Oberste Gerichtshof 2012 klar?', ['Sie können nicht verfolgt werden', 'Garzón soll weiter ermitteln dürfen', 'Es waren gar keine Verbrechen gewesen'], 'esos crímenes no se pueden juzgar', '¿Qué dejó claro el Tribunal Supremo en 2012?', ['Que esos crímenes no se pueden juzgar', 'Que Garzón debía seguir investigando', 'Que aquellos hechos no fueron crímenes']],
         ['Was war der 1. April 1939 laut dem Anfang der Reihe für viele Spanier?', ['Der Anfang von etwas anderem', 'Das Ende aller Gewalt im Land', 'Ein Tag der Versöhnung für alle'], 'el 1 de abril no fue el final de nada, sino el comienzo de otra cosa', 'Según el comienzo de la serie, ¿qué fue el 1 de abril para muchos españoles?', ['El comienzo de otra cosa', 'El final de toda violencia', 'Un día de reconciliación']]],
      keep:[['A Federico García Lorca no lo ha encontrado nadie.', 'Federico García Lorca hat niemand gefunden.'], ['Para las familias que todavía buscan, no ha terminado del todo.', 'Für die Familien, die noch suchen, ist er nicht ganz vorbei.']],
      src:['eldiario.es, 20.10.2025 (März 2000, Roman, der Hinweis auf das Grab, 13 Republikaner aus Villafranca, Priaranza als erste wissenschaftliche Grabung); Diario de León (Laden La Preferida, Artikel in La Crónica de León); RTVC, 2025 (Beginn am 21.10.2000, erste genetische Identifizierung, Falangisten); Público, „La fosa de las fosas“ (Silva: bewusst das Wort aus Argentinien und Chile, Gründung der ARMH)',
        'Ministerio de la Presidencia, Begründung zum Entwurf des Gesetzes über das demokratische Gedächtnis (Lücken des Gesetzes 52/2007 bei der Suche); Tribunal Supremo, Urteil 101/2012, nach Público und dem Consejo General del Poder Judicial (Freispruch, Amnestie und Verjährung)',
        'La Moncloa, 21.10.2019, und El Independiente (Exhumierung am 24.10.2019 nach dem Urteil vom 30.9., Hubschrauber nach Mingorrubio); Gesetz 20/2022, BOE vom 20.10.2022, nach La Moncloa und Orain (Suche als Aufgabe des Staates, 114 000 Verschwundene, Karte und DNA-Bank); Deia, 2023 (Umbenennung in Valle de Cuelgamuros)',
        'Público, 2023 (Beginn der Arbeiten in den Krypten am 12.6.2023); La Moncloa, 12.3.2025, und Ministerio de Política Territorial, 30.1.2026 (erste Tote an die Familien übergeben); Público, 2021 (Tod von Manuel Lapeña mit 97 Jahren); Equipo Nizkor, 2009, Público, 2016, und Crónica, 2026 (Grabungen in Alfacar ohne Ergebnis, die Familie unterstützt die Suche nicht)'] }
  ] },
// Paket 7 (26.12.8): „Ein Tag, der alles änderte“, sieben Tage zwischen 1492 und heute, ein Faden. Nichts erfunden; Fakten geprüft am
// 23.12.2026 an den Quellen je Teil, Legenden als solche benannt.
{ id:'sefarad', title:'La lengua que se fue', topic:'Sprache', level:'B2', form:'tage',
  teaser:'Un idioma que salió de España en 1492 y siguió hablándose a miles de kilómetros.',
  intro:['En 1492, los judíos de España tuvieron que marcharse y se llevaron su lengua. Esta es la historia de lo que pasó con ella durante más de quinientos años.',
    '1492 mussten die Juden Spanien verlassen und nahmen ihre Sprache mit. Das ist die Geschichte dessen, was in mehr als fünfhundert Jahren aus ihr wurde.'],
  real:'Alles belegt: Personen, Orte, Daten und Zahlen. Nichts ist erfunden. Wo etwas nur Legende ist, sagt es der Text.',
  cast:[['Ángel Pulido', 'Arzt und Senator aus Madrid', 1], ['Enrique Bejarano', 'leitet eine jüdische Schule in Bukarest', 1],
    ['Isabel und Fernando', 'die Katholischen Könige', 2], ['Ferrand Martínez', 'Geistlicher in Sevilla', 2], ['Isaac Abravanel', 'verwaltet Geld der Könige, jüdisch', 2], ['Tomás de Torquemada', 'Großinquisitor', 2],
    ['Yom Tob Atias', 'Drucker in Ferrara, auch Jerónimo de Vargas', 4], ['Abraham Usque', 'Drucker in Ferrara, auch Duarte Pinel', 4], ['Gracia Nasi', 'Geschäftsfrau aus Portugal', 4],
    ['Pedro Antonio de Alarcón', 'Schriftsteller, mit dem Heer in Marokko', 5], ['Isaac Revah', 'Kind aus Saloniki', 6], ['Sebastián de Romero Radigales', 'spanischer Konsul in Athen', 6], ['Felipe VI', 'König von Spanien seit 2014', 7]],
  words:[['antepasado', 1], ['barco', 1], ['edicto', 2], ['judío', 2], ['converso', 2], ['bautizar', 2], ['frontera', 3], ['llave', 3], ['imprenta', 4], ['hebreo', 4], ['prejuicio', 5], ['decreto', 5], ['nacionalidad', 6], ['campamento', 6], ['academia', 7]],
  parts:[
    { title:'¿Es usted español?', when:'1903', date:'En el Danubio, lunes 24 de agosto de 1903',
      body:`Son las cinco de la mañana cuando el barco sale de Belgrado. A bordo va el médico y senador Ángel Pulido, de Madrid, con su familia. Quieren llegar a Constantinopla, pero en Macedonia hay una revuelta, así que han elegido el camino del río.

Cerca de ellos, una mujer de pelo gris mira el agua sin decir nada. Su marido, un hombre pequeño y muy delgado, intenta consolarla. Habla en voz baja, y los Pulido entienden cada palabra. Es español. Un español extraño, antiguo, que no se parece al de Madrid.

A Pulido no le sorprende del todo. Veinte años antes, en otro barco de este mismo río, un anciano de barba gris se le acercó con el sombrero en la mano y le preguntó: «¿Es usted español?». Pulido dijo que sí. El anciano contestó que él también lo era, pero de Oriente.

Aquella vez, Pulido contó el encuentro en un periódico. Esta vez quiere saber más.

El hombre del barco se llama Enrique Bejarano y dirige una escuela judía en Bucarest. Viaja para distraer a su mujer: se les ha muerto una hija. Conoce más de diez lenguas, pero en su escuela la religión se enseña en esta. Durante diez horas le cuenta a Pulido leyendas, canciones y refranes que sus antepasados se llevaron de España.

A las cuatro de la tarde, el barco llega a Orsova y las dos familias se despiden. Pulido baja a tierra con una pregunta que ya no lo dejará en paz. Hay gente que lleva más de cuatro siglos lejos de España y sigue hablando español. ¿Cómo es posible que en España casi nadie lo sepa?

Para entender por qué se fueron, hay que volver al día en que alguien firmó un papel.`,
      q:[['Warum überrascht Pulido das Spanisch auf dem Schiff nicht völlig?', ['Er ist solchen Leuten schon einmal begegnet', 'Er hat in Madrid ein Buch über sie gelesen und sucht sie', 'Er weiß, dass viele Spanier am Fluss leben'], 'Veinte años antes, en otro barco de este mismo río, un anciano de barba gris se le acercó con el sombrero en la mano y le preguntó: «¿Es usted español?».', '¿Por qué no se sorprende del todo Pulido al oír español en el barco?', ['Ya se había encontrado una vez con gente así', 'Había leído en Madrid un libro sobre ellos y los busca', 'Sabe que muchos españoles viven junto al río']],
         ['Was meint der alte Mann, als er sich „Spanier aus dem Orient“ nennt?', ['Seine Vorfahren kamen aus Spanien, er selbst nicht', 'Er ist in Spanien geboren und später ausgewandert', 'Er hat im Orient Spanisch gelernt'], 'El anciano contestó que él también lo era, pero de Oriente.', '¿Qué quiere decir el anciano con que es español «de Oriente»?', ['Sus antepasados vinieron de España, él no', 'Nació en España y emigró más tarde, ya de mayor', 'Aprendió español en Oriente']],
         ['Welche Frage nimmt Pulido mit an Land?', ['Warum man in Spanien nichts von diesen Leuten weiß', 'Ob er doch noch nach Konstantinopel weiterreisen soll', 'Wie Bejarano so viele Sprachen gelernt hat'], '¿Cómo es posible que en España casi nadie lo sepa?', '¿Con qué pregunta baja Pulido a tierra?', ['Por qué en España no se sabe nada de esta gente', 'Si debe seguir de todos modos hasta Constantinopla', 'Cómo aprendió Bejarano tantas lenguas']]],
      keep:[['Esta vez quiere saber más.', 'Diesmal will er mehr wissen.'], ['Habla en voz baja, y los Pulido entienden cada palabra.', 'Er spricht leise, und die Pulidos verstehen jedes Wort.']],
      src:['Ángel Pulido, „Españoles sin patria y la raza sefardí“ (Madrid 1905, Internet Archive): Abfahrt in Belgrad am 24.8.1903, das Ehepaar Bejarano, Orsova', 'Global Literature in Libraries Initiative, Auszug aus „Sephardic Jews and the Spanish Language“ (Begegnung vom 31.8.1883, Gespräch von sechs bis vier Uhr, Bejaranos Sprachen, seine Schule)'] },
    { title:'Un papel en Granada', when:'1492', date:'Granada, 31 de marzo de 1492',
      hook:'Un edicto se firma en marzo, pero nadie habla de él hasta un mes después.',
      recap:['En 1903, el senador Ángel Pulido oye en un barco del Danubio un español muy antiguo. Lo habla Enrique Bejarano, un judío de Bucarest, y Pulido se pregunta cómo llegó esa lengua hasta allí.',
        '1903 hört der Senator Ángel Pulido auf einem Donauschiff ein sehr altes Spanisch. Enrique Bejarano spricht es, ein Jude aus Bukarest, und Pulido fragt sich, wie diese Sprache dorthin kam.'],
      body:`Hace tres meses que Isabel y Fernando entraron en Granada, el último reino musulmán de la Península. Hoy firman un edicto: todos los judíos de sus reinos tienen que marcharse antes de que termine julio. Al que se quede, o vuelva, lo espera la muerte.

No es una decisión de un día. En junio de 1391, un clérigo de Sevilla, Ferrand Martínez, lanzó a la gente contra el barrio judío. La violencia pasó de ciudad en ciudad, hasta Valencia y Barcelona, y miles de judíos se bautizaron para salvar la vida. A ellos y a sus hijos los llamaron conversos.

Muchos fueron desde entonces cristianos sinceros. Otros siguieron rezando como siempre, a escondidas. Como desde fuera no se podía distinguir a unos de otros, la sospecha cayó sobre todos. Para ellos se creó la Inquisición, que no perseguía a los judíos, sino a los conversos.

De ahí sale la razón que da el edicto. Mientras haya judíos en el país, dice, los conversos nunca olvidarán su antigua religión. Queda una salida, aunque sea amarga: quien se bautice puede quedarse.

Una leyenda muy conocida cuenta que Isaac Abravanel, que llevaba asuntos de dinero de los reyes, les ofreció una fortuna si rompían el papel. Entonces habría entrado el inquisidor Torquemada con una cruz en la mano para recordarles que Judas vendió a Cristo por treinta monedas. La escena es magnífica. Pruebas no hay.

Lo que sí se sabe es más frío. Los reyes firman y callan. Durante casi un mes, el edicto no se hace público. A finales de abril lo leen por fin en las plazas, y a los judíos les quedan tres meses para deshacer una vida entera.`,
      q:[['Wen verfolgte die Inquisition?', ['Getaufte Juden, die man der Heimlichkeit verdächtigte', 'Alle Juden, die sich nicht taufen lassen wollten', 'Die Muslime von Granada nach der Eroberung'], 'Para ellos se creó la Inquisición, que no perseguía a los judíos, sino a los conversos.', '¿A quién perseguía la Inquisición?', ['A los bautizados sospechosos de seguir siendo judíos', 'A todos los judíos que no querían bautizarse nunca', 'A los musulmanes de Granada tras la conquista']],
         ['Wie begründet das Edikt die Ausweisung?', ['Der Kontakt halte die Getauften bei ihrem alten Glauben', 'Die Juden hätten im Krieg um Granada dem Feind geholfen', 'Die Könige bräuchten das Vermögen der Juden'], 'Mientras haya judíos en el país, dice, los conversos nunca olvidarán su antigua religión.', '¿Cómo justifica el edicto la expulsión?', ['El contacto mantiene a los conversos en su antigua fe', 'Los judíos ayudaron al enemigo en la guerra de Granada', 'Los reyes necesitan el dinero de los judíos']],
         ['Was hält der Text von der Szene mit Torquemada?', ['Sie ist gut erzählt, aber nicht belegt', 'Sie erklärt, warum die Könige zögerten', 'Sie steht so in einem Bericht der Könige'], 'Pruebas no hay.', '¿Cómo valora el texto la escena con Torquemada?', ['Está bien contada, pero sin pruebas', 'Explica por qué dudaron los reyes', 'Aparece así en un informe de los reyes']]],
      keep:[['No es una decisión de un día.', 'Diese Entscheidung ist nicht an einem Tag gefallen.'], ['Durante casi un mes, el edicto no se hace público.', 'Fast einen Monat lang wird das Edikt nicht bekannt gemacht.']],
      src:['Wikipedia (englisch), „Expulsion of Jews from Spain“ (Begründung des Edikts, Pogrome ab Juni 1391 unter Ferrand Martínez, Abravanel und Torquemada als bekannte Legende)', 'Sefarad (CSIC), Aufsatz zur Vertreibung (Edikt vom 31. März, erst Ende April bekannt gemacht, Frist bis 31. Juli, Einfluss auf die Conversos)'] },
    { title:'El último día', when:'jul 1492', date:'En los caminos de Castilla, 31 de julio de 1492',
      hook:'Una casa por un burro, una viña por un trozo de tela.',
      recap:['En marzo de 1492, Isabel y Fernando ordenan que todos los judíos dejen sus reinos o se bauticen. El edicto se hace público a finales de abril y da tiempo hasta el final de julio.',
        'Im März 1492 befehlen Isabella und Ferdinand, dass alle Juden ihre Reiche verlassen oder sich taufen lassen. Das Edikt wird Ende April bekannt und lässt ihnen Zeit bis Ende Juli.'],
      body:`Van a pie, en burro o en carro, hacia Portugal y hacia los puertos. Un cronista que los ve pasar escribe que unos caen y otros se levantan, que unos mueren y otros nacen por el camino. Los rabinos hacen cantar a las mujeres para dar ánimo a los demás.

Han tenido tres meses para vender lo que tenían, y todo el mundo lo sabía. Para comprar barato bastaba con esperar. Hubo quien dio una casa por un burro y una viña por un trozo de tela. Además, está prohibido sacar del país oro, plata y monedas. Algunos consiguen papeles para cobrar su dinero en el extranjero, pero los banqueros se los hacen pagar muy caros.

¿Cuántos se van? Durante siglos se habló de cientos de miles. Hoy los historiadores calculan entre cuarenta mil y doscientos mil, y siguen sin ponerse de acuerdo. Muchos otros se bautizan para quedarse. Y en los años siguientes algunos vuelven: si aceptan el bautismo, pueden recuperar lo que vendieron por el mismo precio.

Portugal los deja entrar, y cinco años más tarde los obliga a bautizarse. A Italia y al norte de África llegan muchos. Donde mejor los reciben es en el Imperio otomano, en ciudades como Constantinopla o Salónica.

La tradición judía cuenta que el último día cayó en el nueve del mes de av, la fecha en que se llora la destrucción del Templo de Jerusalén. Si se hace la cuenta, no sale: faltan dos días. También la memoria redondea.

Se dice que muchos se llevan la llave de su casa, por si algún día vuelven. Más adelante habrá que hablar de esa llave.

Hay algo, en cambio, que ningún guardia puede quitarles en la frontera, porque no saben que lo llevan. Cuando se pierden, preguntan el camino. Cuando tienen miedo, cantan. Y lo hacen en la lengua del país que los echa.`,
      q:[['Warum bekamen die Juden für ihren Besitz so wenig?', ['Die Käufer wussten, dass die Zeit für sie arbeitete', 'Die Könige hatten für alle Verkäufe Höchstpreise festgelegt', 'Die Häuser waren nach dem Krieg nichts mehr wert'], 'Para comprar barato bastaba con esperar.', '¿Por qué recibieron tan poco los judíos por sus bienes?', ['Los compradores sabían que el tiempo jugaba a su favor', 'Los reyes habían fijado un precio máximo para todas las ventas', 'Las casas ya no valían nada después de la guerra']],
         ['Was zeigt die Rechnung zum neunten Av?', ['Die Überlieferung hat das Datum passend gemacht', 'Die Frist wurde in letzter Minute um zwei Tage verkürzt', 'Die Könige wählten den Tag mit Absicht'], 'También la memoria redondea.', '¿Qué muestra la cuenta sobre el nueve de av?', ['La tradición ha ajustado un poco la fecha', 'El plazo se acortó dos días en el último momento', 'Los reyes eligieron ese día a propósito']],
         ['Erinnerst du dich: Welchen Ausweg ließ das Edikt den Juden?', ['Sich taufen zu lassen', 'Eine hohe Summe zu zahlen', 'In ein eigenes Viertel zu ziehen'], 'Queda una salida, aunque sea amarga: quien se bautice puede quedarse.', '¿Recuerdas qué salida les dejaba el edicto a los judíos?', ['Recibir el bautismo', 'Pagar una gran cantidad', 'Irse a un barrio aparte']]],
      keep:[['Para comprar barato bastaba con esperar.', 'Um billig zu kaufen, brauchte man nur zu warten.'], ['También la memoria redondea.', 'Auch die Erinnerung rundet.']],
      src:['Wikipedia (englisch), „Expulsion of Jews from Spain“ (Bedingungen, Schätzungen von 40 000 bis 200 000, Rückkehrer, Portugal 1497, Aufnahme im Osmanischen Reich, der Zug nach Bernáldez)', 'Revista Atenea, „A 500 años de la expulsión“ (Haus gegen Esel, Weinberg gegen Tuch)', 'Der 31. Juli 1492 war nach dem jüdischen Kalender der 7. Av 5252 (nachgerechnet)'] },
    { title:'Palabra por palabra', when:'1553', date:'Ferrara, 28 de febrero de 1553',
      hook:'Dos hombres con dos nombres cada uno imprimen un libro con dos caras.',
      recap:['En el verano de 1492, los judíos de Castilla y Aragón venden sus casas por casi nada y se marchan a Portugal, a Italia, al norte de África y al Imperio otomano. Se llevan su lengua.',
        'Im Sommer 1492 verkaufen die Juden Kastiliens und Aragoniens ihre Häuser fast umsonst und gehen nach Portugal, nach Italien, nach Nordafrika und ins Osmanische Reich. Ihre Sprache nehmen sie mit.'],
      body:`En una imprenta de Ferrara, en el norte de Italia, está casi listo un libro de cuatrocientas hojas. Es la Biblia hebrea entera, y está en español.

Los hombres que la imprimen tienen dos nombres cada uno. Para los cristianos son Jerónimo de Vargas y Duarte Pinel. Para los judíos, Yom Tob Atias y Abraham Usque. Son conversos que en Italia han vuelto a la religión de sus abuelos.

También el libro tiene dos caras. Unos ejemplares van dedicados al duque de Ferrara. Otros están dedicados a Gracia Nasi, una mujer de negocios portuguesa, muy rica y conversa como ellos. En estos, la última página lleva la fecha judía: 14 de adar de 5313, la fiesta de Purim. En el calendario cristiano es el 28 de febrero de 1553.

¿Quién necesita una Biblia judía en español? Los que han sido cristianos durante dos o tres generaciones y ya no entienden el hebreo. Quieren volver a su fe, y para hacerlo solo tienen la lengua del país que los echó.

Pero es un español raro, y la portada lo avisa: «traducida palabra por palabra». Las palabras son españolas; el orden es el del hebreo. Así empieza: «En principio crio el Dio a los cielos y a la tierra». Dice «el Dio», sin la ese final. La explicación más conocida es que «Dios» les sonaba a plural, y Dios solo hay uno.

A esta lengua para leer y rezar, los expertos la llaman ladino. La que se habla en casa es otra cosa. En Salónica o en Constantinopla se le van pegando palabras turcas y griegas, mientras que las viejas se conservan como en una caja cerrada. En España la gente deja de decir «agora» y empieza a decir «ahora». Aquí no se entera nadie.

Pasarán tres siglos hasta que las dos lenguas vuelvan a oírse. Y será en medio de una guerra.`,
      q:[['Für wen ist diese Bibel gedacht?', ['Für Rückkehrer zum Judentum ohne Hebräisch', 'Für Rabbiner, die das Hebräische prüfen wollten', 'Für Christen in Ferrara, die Spanisch lernten'], 'Los que han sido cristianos durante dos o tres generaciones y ya no entienden el hebreo.', '¿Para quién es esta Biblia?', ['Para los que vuelven al judaísmo sin saber hebreo', 'Para rabinos que querían comprobar el texto hebreo', 'Para cristianos de Ferrara que aprendían español']],
         ['Warum klingt der Text seltsam?', ['Er folgt Wort für Wort dem Satzbau einer anderen Sprache', 'Die Drucker aus Portugal konnten nur wenig Spanisch und machten viele Fehler', 'Er mischt türkische und griechische Wörter hinein'], 'Las palabras son españolas; el orden es el del hebreo.', '¿Por qué suena raro el texto?', ['Sigue palabra por palabra el orden de otra lengua', 'Los impresores portugueses sabían poco español y se equivocaban', 'Mezcla palabras turcas y griegas']],
         ['Erinnerst du dich: Welches Land zwang die Vertriebenen später zur Taufe?', ['Portugal', 'Italien', 'Das Osmanische Reich'], 'Portugal los deja entrar, y cinco años más tarde los obliga a bautizarse.', '¿Recuerdas qué país obligó más tarde a los expulsados a bautizarse?', ['Portugal', 'Italia', 'El Imperio otomano']]],
      keep:[['La que se habla en casa es otra cosa.', 'Die, die man zu Hause spricht, ist etwas anderes.'], ['Aquí no se entera nadie.', 'Hier bekommt das niemand mit.']],
      src:['National Library of Israel, Katalog (Ferrara, 400 Blatt, Schlussvermerk „14 de Adar de 5313“, Widmung an Gracia Nasi) und „The Bible of the Conversos“ (zwei Fassungen, für wen, wörtlich übersetzt; ein Forscher bezweifelt eine eigene christliche Ausgabe)', 'Biblia de Ferrara (1553), Internet Archive (Titel, erster Vers)', 'University of Glasgow, Special Collections (Usque ist Pinel, Atias ist Vargas)', '14. Adar 5313 = 28. Februar 1553 nach dem julianischen Kalender (nachgerechnet)'] },
    { title:'Bienvenidos', when:'1860', date:'Tetuán, 6 de febrero de 1860',
      hook:'Los soldados esperan disparos y oyen vivas a la reina.',
      recap:['En 1553 se imprime en Ferrara una Biblia en español para conversos que han vuelto al judaísmo. En el Imperio otomano, la lengua de los expulsados sigue su propio camino.',
        '1553 wird in Ferrara eine Bibel auf Spanisch gedruckt, für getaufte Juden, die zu ihrem Glauben zurückgekehrt sind. Im Osmanischen Reich geht die Sprache der Vertriebenen ihren eigenen Weg.'],
      body:`España está en guerra con Marruecos. Dos días después de ganar una batalla, sus soldados entran en Tetuán. Esperan silencio, o disparos. Desde el barrio judío les llegan gritos: «¡Bienvenidos! ¡Viva la reina! ¡Vivan los señores!».

Los que gritan tienen motivos para alegrarse. Las tropas marroquíes, al retirarse, han saqueado sus casas. Hay entre veinte y setenta muertos, según quién lo cuente. En la ciudad viven unos seis mil judíos, y muchos descienden de los que salieron de España en 1492.

Con el ejército viaja un escritor de veintiséis años, Pedro Antonio de Alarcón. Al principio cree que esas palabras las han aprendido el día anterior para quedar bien con los vencedores. Luego comprende que es su lengua de siempre. En el norte de Marruecos la llaman haketía, y lleva dentro mucho árabe.

Parece el principio de una bonita historia: dos hermanos que se encuentran después de casi cuatro siglos. No lo es. Alarcón escribe sobre los judíos de Tetuán con un desprecio que hoy cuesta leer. También los prejuicios habían sobrevivido.

La ocupación dura algo más de dos años. Por primera vez, los judíos participan en el gobierno de la ciudad con los mismos derechos que los demás. Después los soldados se marchan, y en España casi nadie vuelve a pensar en aquella lengua.

Hasta que un senador toma un barco en el Danubio. En 1905, Pulido publica un libro con un título que llama la atención: «Españoles sin patria». Calcula que son más de medio millón, y pide a su país que no los olvide.

En 1924 llega un decreto. Quien tenga un viejo documento de protección española puede pedir la nacionalidad, pero solo hasta 1930. Apenas tres mil personas lo hacen. A muchos les parece un papel sin importancia. En Salónica, trece años después, valdrá una vida.`,
      q:[['Was glaubt Alarcón zuerst?', ['Die Leute hätten die Rufe eben erst gelernt', 'Die Leute seien spanische Soldaten in Verkleidung', 'Die Leute wollten sich über die Sieger lustig machen'], 'Al principio cree que esas palabras las han aprendido el día anterior para quedar bien con los vencedores.', '¿Qué cree Alarcón al principio?', ['Que acaban de aprenderse los gritos', 'Que son soldados españoles disfrazados', 'Que se están riendo de los vencedores']],
         ['Warum ist es für den Text keine schöne Geschichte?', ['Der gemeinsamen Sprache folgt keine Achtung', 'Der Krieg geht für Spanien am Ende verloren', 'Die Juden von Tetuán lehnen die Soldaten ab'], 'También los prejuicios habían sobrevivido.', '¿Por qué no es una historia bonita, según el texto?', ['Comparten la lengua, pero no hay respeto', 'España acaba perdiendo la guerra', 'Los judíos de Tetuán rechazan a los soldados']],
         ['Erinnerst du dich: Wen traf Pulido 1903 auf dem Schiff?', ['Den Leiter einer jüdischen Schule', 'Einen Drucker, der alte Bibeln sammelte', 'Einen spanischen Konsul auf Reisen'], 'El hombre del barco se llama Enrique Bejarano y dirige una escuela judía en Bucarest.', '¿Recuerdas a quién encontró Pulido en el barco en 1903?', ['Al director de una escuela judía', 'A un impresor que coleccionaba biblias', 'A un cónsul español de viaje']]],
      keep:[['También los prejuicios habían sobrevivido.', 'Auch die Vorurteile hatten überlebt.'], ['Esperan silencio, o disparos.', 'Sie rechnen mit Stille oder mit Schüssen.']],
      src:['Juan Bautista Vilar, in Miscelánea de Estudios Árabes y Hebraicos, Universidad de Granada (Plünderung, 20 oder 70 Tote, die Rufe, rund 6 000 Juden, Besatzung gut zwei Jahre, gleiche Rechte)', 'Rilce, Universidad de Navarra (Alarcóns Satz über das Spanisch der Juden, Haketía)', 'Anales de Historia Contemporánea, Universidad de Murcia (Empfang am 6.2.1860, Alarcóns Judenfeindschaft)', 'BOE, Ley 12/2015, Präambel (Dekret von 1924, Frist bis 1930, knapp 3 000 Einbürgerungen)'] },
    { title:'Port Bou', when:'1944', date:'Port Bou, domingo 13 de febrero de 1944',
      hook:'Un tren llega a la frontera con pasajeros que España no quería.',
      recap:['En 1860, los soldados españoles descubren en Tetuán a judíos que hablan su lengua. En 1924, un decreto permite a algunos de ellos hacerse españoles, pero apenas tres mil lo aprovechan.',
        '1860 entdecken spanische Soldaten in Tetuán Juden, die ihre Sprache sprechen. 1924 erlaubt ein Dekret einigen von ihnen, Spanier zu werden, aber nur knapp dreitausend nutzen es.'],
      body:`Un tren se para en Port Bou, el primer pueblo de España. Bajan familias enteras, enfermas y muy delgadas. Uno de los niños se llama Isaac Revah. Viene de un campo de concentración alemán, y sus padres tienen pasaporte español.

Hasta el verano pasado vivía en Salónica, en el norte de Grecia. Cuando llegaron los alemanes, en 1941, había allí unos cincuenta mil judíos. La lengua que salió de España en 1492 se oía en el puerto, en el mercado y en las cocinas. Tenía sus propios periódicos.

En marzo de 1943 empezaron a llegar a Auschwitz los trenes de Salónica. Fueron unos veinte en cinco meses, con casi cuarenta y cuatro mil personas. A la mayoría la mataron nada más llegar.

Quedaba un grupo pequeño: 367 personas con nacionalidad española. Los alemanes preferían que España se las llevara. Madrid lo sabía, dudó y dejó pasar los meses. El cónsul en Atenas, Sebastián de Romero Radigales, insistió una y otra vez, casi siempre en vano.

El 2 de agosto los metieron en vagones de ganado, sin agua ni comida. Doce días después estaban en Bergen-Belsen, en una zona aparte para ciudadanos de países neutrales. No les tatuaron un número, pero pasaron hambre, y muchos enfermaron. Allí estuvieron medio año, hasta que Madrid, bajo la presión de los Aliados, los aceptó.

Hoy entran en el país del que echaron a sus antepasados. Pero España no los deja quedarse. En junio, un barco los llevará de Cádiz a un campamento en Marruecos.

En 1945 quedan en Salónica menos de dos mil judíos. Tampoco queda el cementerio, que tenía casi quinientos años: sus piedras sirvieron para construir otras cosas.

Una lengua puede sobrevivir a una expulsión. Lo que no puede es seguir viva cuando ya no hay nadie con quien hablarla.`,
      q:[['Wie verhielt sich Madrid 1943 zu den 367?', ['Man zögerte, obwohl man Bescheid wusste', 'Man holte sie so schnell heim, wie es im Krieg ging', 'Man erfuhr erst nach dem Transport davon'], 'Madrid lo sabía, dudó y dejó pasar los meses.', '¿Cómo actuó Madrid en 1943 con los 367?', ['Dudó, aunque estaba al corriente', 'Los trajo a casa tan rápido como lo permitía la guerra', 'Se enteró después del transporte']],
         ['Was meint der letzte Satz?', ['Mit den Menschen starb auch die Sprache der Stadt', 'Die Überlebenden sprachen aus Angst nur noch Griechisch', 'Die Vertreibung von 1492 schadete der Sprache mehr'], 'Lo que no puede es seguir viva cuando ya no hay nadie con quien hablarla.', '¿Qué quiere decir la última frase?', ['Con la gente murió también la lengua de la ciudad', 'Los supervivientes solo hablaban griego por miedo', 'La expulsión de 1492 le hizo más daño a la lengua']],
         ['Erinnerst du dich: Bis wann konnte man nach dem Dekret von 1924 Spanier werden?', ['Bis 1930', 'Bis 1936', 'Bis 1943'], 'Quien tenga un viejo documento de protección española puede pedir la nacionalidad, pero solo hasta 1930.', '¿Recuerdas hasta cuándo se podía pedir la nacionalidad con el decreto de 1924?', ['Hasta 1930', 'Hasta 1936', 'Hasta 1943']]],
      keep:[['Pero España no los deja quedarse.', 'Aber Spanien lässt sie nicht bleiben.'], ['Una lengua puede sobrevivir a una expulsión.', 'Eine Sprache kann eine Vertreibung überleben.']],
      src:['Isaac Revah, Aussage für Yad Vashem, eSefarad (2.8.1943 in Viehwaggons, zwölf Tage, „neutrale“ Zone, Port Bou am 13.2.1944, vier Monate in Barcelona, von Cádiz nach Casablanca)', 'Yad Vashem, „Salónica“ (rund 50 000 Juden 1941, 43 850 Deportierte in etwa 20 Transporten vom 20. März bis 18. August 1943, 1 950 im Jahr 1945, der Friedhof)', 'Emilio Sáenz-Francés, Universidad Pontificia Comillas (Haltung der spanischen Diplomatie, Druck der Alliierten)', 'Wikipedia (englisch), „Sebastián de Romero Radigales“ (Deutsche für die Heimholung, seine Bitten)'] },
    { title:'Examen de español', when:'2019', date:'Madrid, jueves 3 de octubre de 2019',
      hook:'En la misma semana se cierra una puerta y se abre otra.',
      recap:['En 1943, casi todos los judíos de Salónica mueren en Auschwitz. 367 con nacionalidad española pasan medio año en Bergen-Belsen y cruzan España en 1944, sin permiso para quedarse.',
        '1943 sterben fast alle Juden Salonikis in Auschwitz. 367 mit spanischer Staatsangehörigkeit verbringen ein halbes Jahr in Bergen-Belsen und durchqueren 1944 Spanien, ohne bleiben zu dürfen.'],
      body:`A principios de esta semana ha terminado el plazo de una ley. Hoy, jueves, se reúne la Real Academia Española. Las dos cosas no tienen nada que ver, o quizá sí.

La ley es de 2015. Ofrecía la nacionalidad a los descendientes de los expulsados. Aquel otoño, el rey Felipe VI los recibió en el Palacio Real y les dijo: «¡Cuánto os hemos echado de menos!».

No bastaba con el cariño. Había que demostrar el origen y aprobar dos exámenes: uno de cultura y otro de lengua. Así, una familia de Estambul que llevaba quinientos años guardando el español tenía que probar que sabía español. El de ahora, claro. Portugal hizo una ley parecida sin examen de idioma, y hubo quien prefirió esa puerta.

En cuatro años llegaron más de ciento treinta mil solicitudes, más de la mitad en el último mes. La mayoría venía de América Latina, donde casi nadie tenía que examinarse de español. En 2024, unas setenta y dos mil personas habrán recibido un sí.

Y hoy, pocos días después de cerrarse esa puerta, la Academia vota por unanimidad que el judeoespañol tenga su propia academia, con sede en Israel. Para Pulido habría sido una fiesta. Llega tarde: la UNESCO cuenta esta lengua entre las que están en peligro. La hablan sobre todo personas mayores.

Queda la llave. Se dice que muchas familias guardan todavía la de su casa de Toledo. Los especialistas lo dudan, y sospechan que el número de llaves ha crecido con los años. Es una historia bonita, y por eso se cuenta tanto.

Pero algo sí pasó de padres a hijos durante cinco siglos, de barco en barco, sin que nadie tuviera que guardarlo en una caja. Una mañana de agosto, en el Danubio, un señor de Madrid lo oyó y entendió cada palabra.`,
      q:[['Was findet der Text an der Sprachprüfung absurd?', ['Sie prüft gerade die Hüter der Sprache', 'Sie war für Leute aus Lateinamerika viel zu schwer', 'Sie fragte nur nach altem Spanisch'], 'Así, una familia de Estambul que llevaba quinientos años guardando el español tenía que probar que sabía español.', 'Según el texto, ¿qué tiene de absurdo el examen de lengua?', ['Examina justo a quienes guardaron la lengua', 'Era demasiado difícil para la gente de América Latina', 'Solo preguntaba por el español antiguo']],
         ['Was ist mit dem gemeint, was „von den Eltern zu den Kindern“ ging?', ['Die Sprache selbst', 'Der Schlüssel zum alten Haus', 'Der Wunsch, eines Tages zurückzukehren'], 'Una mañana de agosto, en el Danubio, un señor de Madrid lo oyó y entendió cada palabra.', '¿Qué es lo que «pasó de padres a hijos»?', ['La propia lengua', 'La llave de la antigua casa', 'El deseo de volver algún día a Toledo']],
         ['Erinnerst du dich: Wozu sollen die Vertriebenen ihre Schlüssel mitgenommen haben?', ['Für den Fall einer Rückkehr', 'Um das Haus später zu verkaufen', 'Als Beweis an der Grenze'], 'Se dice que muchos se llevan la llave de su casa, por si algún día vuelven.', '¿Recuerdas para qué se habrían llevado las llaves?', ['Por si un día volvían', 'Para vender la casa más tarde', 'Como prueba en la frontera']]],
      keep:[['No bastaba con el cariño.', 'Zuneigung allein genügte nicht.'], ['Es una historia bonita, y por eso se cuenta tanto.', 'Es ist eine schöne Geschichte, und darum erzählt man sie so oft.']],
      src:['El Derecho, Oktober 2019 (132 226 Anträge bis 1.10.2019, fast 72 000 im September, meist aus Lateinamerika), und Centro Virtual Cervantes, Anuario 2022 (Prüfungen, wer von der Sprachprüfung befreit war)', 'La Prensa (Panama), 2019 (Portugal ohne Sprachprüfung, Sefarden aus der Türkei)', 'The Objective, 10.11.2024 (72 033 Anträge bis 31.10.2024 bewilligt, 7 106 abgelehnt); Diari de Tarragona, 9.12.2015 (der Satz des Königs)', 'Universität Bern, Aufsatz von 2023 (Plenum der RAE am 3.10.2019, einstimmig), und Pilar Romeu Ferré, „En «clavemanía»“, Sefarad 80, 2020 (die Schlüssel)'] }
  ] }
]
};
