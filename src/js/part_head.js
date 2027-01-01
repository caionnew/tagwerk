/* ---------- Themen ---------- */
const LANG = {
  es:{ name:'Español', deName:'Spanisch', deAcc:'ins Spanische', tts:'es-ES', chars:['á','é','í','ó','ú','ñ','ü','¿','¡'], ph:'Escribe aquí …' },
  sv:{ name:'Svenska', deName:'Schwedisch', deAcc:'ins Schwedische', tts:'sv-SE', chars:['å','ä','ö','é'], ph:'Skriv här …' }
};
const FALSE_FRIEND = 'Falscher Freund: Das ähnliche Wort bedeutet etwas anderes.';
const TRAPS = {
  sv:[
    // Regeltexte (neu gefasst in 24.174.0): short ist der Kernsatz, schema der Satzbau, table die Übersicht, rule die Punkte
    // darunter. ‹…› markiert Wörter der Zielsprache (siehe ruleHtml), Beispiele stehen als zweites Element eines Punkts.
    { id:'bisats', label:'Wortstellung im Nebensatz', kind:'order', gen:'inte', short:'Im Nebensatz stehen ‹inte›, ‹aldrig›, ‹alltid› und ähnliche Wörter vor dem Verb. Das Verb wandert nicht ans Ende.',
      schema:{ cols:['Einleitung', 'Subjekt', 'inte & Co.', 'Verb', 'Rest'], hi:2, rows:[['att', 'han', 'inte', 'kommer', ''], ['eftersom', 'jag', 'alltid', 'glömmer', 'det'], ['om', 'du', 'inte', 'vill', 'åka hem']] },
      rule:['Gilt nach ‹att›, ‹eftersom›, ‹om›, ‹när›, ‹som›, ‹fast›, ‹innan› und anderen Wörtern, die einen Nebensatz einleiten.',
        'Vor das Verb rücken auch ‹kanske›, ‹ofta›, ‹redan›, ‹verkligen›.',
        ['Im Hauptsatz steht ‹inte› dagegen hinter dem Verb.', 'Han kommer inte. · …att han inte kommer.'],
        ['‹ingen› als Objekt wird im Nebensatz zu ‹inte … någon›.', 'Hon har ingen bil. · …att hon inte har någon bil.']] },
    { id:'inversion', label:'Inversion & „inte“', kind:'order', short:'Das Verb steht an zweiter Stelle. Steht etwas anderes vorn, folgt das Subjekt erst nach dem Verb.',
      schema:{ cols:['Vorfeld', 'Verb', 'Subjekt', 'inte', 'Rest'], hi:1, rows:[['Jag', 'jobbar', '', 'inte', 'idag'], ['Idag', 'jobbar', 'jag', 'inte', ''], ['Därför', 'kommer', 'hon', 'inte', 'hem']] },
      rule:[['Vorn kann auch ein ganzer Nebensatz stehen. Er zählt als eine Stelle.', 'När jag kommer hem lagar jag mat.'],
        ['‹och›, ‹men›, ‹eller› zählen nicht mit: Danach geht es ohne Umstellung weiter.', 'Men jag kommer inte.'],
        ['Auch in Fragen kommt das Verb vor das Subjekt.', 'Kommer du i morgon? · Var bor du?'],
        ['‹ingen› als Objekt nur bei einem einfachen Verb. Mit Hilfsverb: ‹inte … någon›.', 'Jag såg ingen. · Jag har inte sett någon.']] },
    { id:'tempus', label:'Präteritum oder Perfekt', kind:'form', gen:'tempus', short:'Mit Zeitpunkt in der Vergangenheit: Präteritum. Ohne Zeitpunkt, als Erfahrung oder bis heute: Perfekt.',
      table:[['igår, förra året', 'Zeitpunkt genannt: Präteritum', 'Vi träffades förra året.'], ['aldrig, någon gång', 'Erfahrung, Ergebnis: Perfekt', 'Jag har aldrig varit i Kiruna.'], ['i två år', 'reicht bis jetzt: Perfekt, im Deutschen oft Präsens', 'Jag har bott här i två år.']],
      rule:[['Mit Zeitpunkt Präteritum, auch wo man im Deutschen „habe gegessen“ sagt.', 'Igår åt jag pizza.'],
        ['Perfekt bildet man mit ‹har› und dem Supinum.', 'har ätit, har varit, har skrivit']] },
    { id:'verbform', label:'Verbformen', kind:'gen', gen:'verb_sv', short:'Schwache Verben folgen ihrer Gruppe, starke wechseln den Vokal in wenigen Reihen.',
      table:[['-ar', 'Gruppe 1: Präteritum ‹-ade›, Supinum ‹-at›', 'pratar · pratade · pratat'], ['-er', 'Gruppe 2: ‹-de› und ‹-t›; nach ‹k›, ‹p›, ‹s›, ‹t› steht ‹-te›', 'ringer · ringde · ringt, köper · köpte · köpt'],
        ['-r', 'Gruppe 3, einsilbig auf Vokal: ‹-dde› und ‹-tt›', 'bor · bodde · bott'], ['stark', 'Vokalwechsel, Präteritum ohne Endung, Supinum auf ‹-it›', 'dricker · drack · druckit']],
      rule:[['Die häufigsten Reihen starker Verben.', 'i – a – u: dricka, drack, druckit · i – e – i: skriva, skrev, skrivit · y – ö – u: flyga, flög, flugit'],
        ['Nach ‹har› steht das Supinum. Das Partizip richtet sich wie ein Adjektiv nach dem Nomen.', 'Hon har skrivit brevet. · Brevet är skrivet.'],
        ['Endet der Stamm auf ‹r›, hat das Präsens kein ‹-er›.', 'kör, hör, bär, gör']] },
    { id:'prep', label:'Verben mit Präposition', kind:'form', gen:'prep_sv', short:'Viele Verben und Adjektive haben eine feste Präposition, oft eine andere als im Deutschen.',
      table:[['tänka på', 'denken an', 'Jag tänker på dig.'], ['vänta på', 'warten auf', 'Vi väntar på bussen.'], ['rädd för', 'Angst vor', 'Hon är rädd för hundar.'], ['intresserad av', 'interessiert an', 'Han är intresserad av musik.'], ['stolt över', 'stolz auf', 'Jag är stolt över dig.'], ['vänja sig vid', 'sich gewöhnen an', 'Jag har vant mig vid kylan.'], ['skratta åt', 'lachen über', 'Alla skrattade åt skämtet.'], ['be om', 'bitten um', 'Hon bad om hjälp.'], ['vänlig mot', 'freundlich zu', 'Han är vänlig mot alla.']],
      rule:[['In Fragen und Relativsätzen bleibt die Präposition hinten, beim Verb.', 'Vad tänker du på? · bussen som vi väntar på'],
        ['Vor ‹att› bleibt sie stehen, wo es im Deutschen „daran, dass“ oder „darauf, zu“ heißt.', 'Vi räknar med att hon kommer. · Jag är trött på att vänta.'],
        ['Um wen es geht, steht zwischen Verb und Präposition.', 'be någon om hjälp, påminna mig om mötet'],
        ['Manche Verben brauchen gar keine.', 'Det luktar fisk.', 'Es riecht nach Fisch.']] },
    { id:'lesen', vocab:true, label:'Lücken aus Lesetexten', kind:'gen', gen:'textgap_sv', short:'Ein Wort aus einem gelesenen Text ergänzen. Die deutsche Bedeutung sagt, welches.',
      rule:['Was du beim Lesen nachgeschlagen hast, kommt zuerst.', 'So holst du Wörter zurück, die du im Zusammenhang schon verstanden hast: Abrufen festigt mehr als noch einmal lesen.'] },
    { id:'verbind', label:'Konnektoren', kind:'gen', gen:'verbind_sv', short:'Konnektoren zeigen Folge, Grund oder Gegensatz. Welche Wortstellung folgt, hängt vom Konnektor ab.',
      table:[['därför, alltså', 'Folge: deshalb, also', 'Därför stannade vi inne.'], ['dessutom', 'Zusatz: außerdem', 'Dessutom ligger den nära stationen.'], ['däremot, å andra sidan', 'Gegensatz: dagegen, andererseits', 'Jag däremot tycker att det är tråkigt.'], ['ändå, dock', 'Einschränkung: trotzdem, jedoch', 'Det regnade, men vi gick ändå.'], ['eftersom, för', 'Grund: weil, denn', 'eftersom jag inte har tid'], ['trots att, även om', 'obwohl, auch wenn', 'trots att det regnade'], ['annars', 'sonst', 'Skynda dig, annars missar vi tåget.']],
      rule:[['‹därför›, ‹dessutom›, ‹däremot›, ‹ändå› zählen als erste Stelle: Danach folgt Inversion.', 'Därför stannade vi inne.'],
        ['‹eftersom›, ‹trots att›, ‹även om›, ‹när›, ‹innan› leiten einen Nebensatz ein: ‹inte› vor das Verb.', 'eftersom jag inte har tid'],
        ['‹och›, ‹men›, ‹eller›, ‹för›, ‹så› verbinden nur, ohne Umstellung.', 'Det regnade, så vi stannade inne.']] },
    { id:'species', label:'Adjektivendungen & bestimmte Form', kind:'form', gen:'np', short:'Das Adjektiv richtet sich nach Genus, Zahl und Bestimmtheit.',
      table:[['stor', 'en-Wort, unbestimmt', 'en stor bil'], ['stort', 'ett-Wort, unbestimmt', 'ett stort hus'], ['stora', 'Plural und alles Bestimmte', 'stora bilar, den stora bilen'],
        ['litet, lilla, små', '‹liten› hat eigene Formen', 'ett litet hus, den lilla byn, små barn'], ['rött, nytt, stängt', 't-Form von ‹röd›, ‹ny›, ‹stängd›', 'ett rött hus, ett nytt rum, badhuset är stängt']],
      rule:[['Bestimmt mit Adjektiv steht es doppelt: ‹den›, ‹det› oder ‹de› vorn und die Endung am Nomen.', 'det stora huset, de nya böckerna'],
        ['Nach ‹min›, ‹mitt›, ‹mina› und ‹Annas› hat das Adjektiv ‹-a›, das Nomen bleibt unbestimmt. Nur ‹egen› bleibt, wie es ist.', 'min nya bil, mitt stora hus · mitt eget rum'],
        ['Nach ‹den här› und ‹det där› ist das Nomen bestimmt, nach ‹denna› und ‹detta› (geschrieben) nicht.', 'den här bilen, det där huset · detta beslut'],
        ['Bestimmt, aber ohne ‹den› davor: nach ‹hela›, ‹halva›, ‹båda›, ‹förra›, ‹sista›. Unbestimmt nach ‹samma›, ‹nästa›, ‹varje›.', 'hela dagen, förra veckan · samma dag, nästa vecka']] },
    { id:'plural', label:'Pluralformen', kind:'gen', gen:'plural_sv', short:'Fünf Endungen im Plural: ‹-or›, ‹-ar›, ‹-er›, ‹-n› oder keine. Endung und Genus geben einen Hinweis.',
      table:[['-or', 'en-Wörter auf -a', 'flicka → flickor'], ['-ar', 'viele en-Wörter, auch auf -e', 'bil → bilar, pojke → pojkar'], ['-er', 'oft Lehnwörter, manche mit Umlaut', 'dator → datorer, bok → böcker'], ['-n', 'ett-Wörter auf Vokal', 'äpple → äpplen'], ['–', 'ett-Wörter auf Konsonant, Personen auf -are', 'hus → hus, lärare → lärare']],
      rule:[['Bestimmt: ‹-na› nach ‹-or›, ‹-ar›, ‹-er›; ‹-a› nach ‹-n›; ‹-en› bei ett-Wörtern ohne Endung.', 'flickorna, bilarna, äpplena, husen'],
        ['Einige ändern nur den Vokal.', 'man → män, mus → möss, fot → fötter']] },
    { id:'partikel', label:'Partikelverben', kind:'order', short:'Die Partikel gehört zum Verb und trägt die Betonung. ‹inte› steht zwischen Verb und Partikel.',
      schema:{ cols:['Subjekt', 'Verb', 'inte', 'Partikel', 'Rest'], hi:3, rows:[['Jag', 'tycker', 'inte', 'om', 'kaffe'], ['Hon', 'kommer', 'inte', 'ihåg', 'namnet'], ['Vi', 'tar', '', 'med', 'maten']] },
      rule:[['Mit Partikel ändert sich oft die Bedeutung.', 'tycka = meinen · tycka om = mögen'],
        ['Im Nebensatz rückt ‹inte› vor das Verb, die Partikel bleibt dahinter.', '…att jag inte tycker om kaffe']] },
    { id:'modal', label:'Modalpartikeln', kind:'form', short:'Kleine Wörter, die den Ton färben. Im Hauptsatz stehen sie nach dem Verb, im Nebensatz davor.',
      table:[['ju', 'doch, ja: das ist bekannt', 'det vet du ju'], ['väl', 'doch, oder? (Zustimmung)', 'du kommer väl?'], ['nog', 'wohl, vermutlich', 'han kommer nog snart'], ['visst', 'doch, sicher, klar', 'visst är det fint här?'], ['då', 'denn (in Fragen)', 'vad gör du här då?'], ['nämligen', 'nämlich: der Grund folgt', 'jag är nämligen sjuk'], ['bara', 'einfach (Aufforderung)', 'ring bara!'], ['egentligen', 'eigentlich', 'jag vet egentligen inte'], ['ändå', 'trotzdem, immerhin', 'det gick ändå bra'], ['faktiskt', 'tatsächlich, übrigens', 'det är faktiskt sant'], ['alltså', 'also', 'du kommer alltså inte?'], ['nu en gång', 'nun einmal', 'så är det nu en gång']],
      rule:[['Im Nebensatz vor dem Verb, wie ‹inte›.', 'eftersom han ju är sjuk'],
        ['Widerspruch auf eine verneinte Frage: ‹jo›, nicht ‹ja›.', 'Kommer du inte? – Jo!']] },
    { id:'sin', label:'sin/sitt/sina oder hans/hennes', kind:'form', short:'‹sin›, ‹sitt›, ‹sina› zeigen zurück auf das Subjekt. Im Subjekt selbst stehen sie nie: dort ‹hans›, ‹hennes›, ‹deras›.',
      table:[['sin', 'im Objekt: ihr eigener Bruder', 'Anna ringer sin bror.'], ['hennes', 'im Objekt: der Bruder einer anderen Frau', 'Anna ringer hennes bror.'], ['hennes', 'im Subjekt: immer, auch beim eigenen Bruder', 'Anna och hennes bror bor i Lund.']],
      rule:[['In „Anna och hennes bror“ sind beide zusammen das Subjekt. ‹sin› kann nicht auf ein Subjekt zeigen, in dem es selbst steht.', 'Hennes bror ringer. · Anna och hennes bror ringer.'],
        ['Jeder Nebensatz hat sein eigenes Subjekt. Nach ‹att› ist es hier der Bruder, darum wieder ‹hennes›.', 'Anna säger att hennes bror är sjuk.'],
        ['‹sin› bei en-Wörtern, ‹sitt› bei ett-Wörtern, ‹sina› im Plural.', 'sin bil, sitt hus, sina barn']] },
    { id:'tid', label:'Präpositionen bei Zeit & Ort', kind:'form', gen:'strahl_sv', short:'Dauer: ‹i två år›. Vor zwei Jahren: ‹för två år sedan›. In zwei Jahren: ‹om två år›.',
      rule:[['Verneinte Dauer mit ‹på›: seit … nicht mehr.', 'Jag har inte sett honom på flera veckor.'],
        ['‹i› für Städte, Länder und Räume, ‹på› für Inseln, Arbeit und Veranstaltungen, ‹hos› bei Menschen.', 'i Lund · på Gotland, på jobbet · hos läkaren']] },
    { id:'framtid', label:'Zukunft & Modalverben', kind:'form', short:'Zukunft: ‹ska› für Pläne, ‹kommer att› für Vorhersagen. „Muss nicht“ heißt ‹behöver inte›.',
      table:[['ska', 'Plan, Absicht', 'Vi ska åka till Lund i helgen.'], ['kommer att', 'Vorhersage, ohne Absicht', 'Det kommer att regna i morgon.'], ['behöver inte', 'muss nicht; ‹måste inte› ist mehrdeutig', 'Du behöver inte komma.'], ['får inte', 'darf nicht', 'Du får inte röka här.'], ['får', 'darf', 'Får jag sitta här?'], ['måste', 'muss', 'Jag måste gå nu.']],
      rule:[['Oft reicht das Präsens mit einer Zeitangabe.', 'Jag ringer dig i morgon.'],
        ['„werden“ als Veränderung heißt ‹bli›, „bleiben“ heißt ‹stanna›.', 'Det blir kallt. · Jag stannar hemma.']] },
    { id:'passiv', label:'s-Passiv, „man“ & „det finns“', kind:'form', short:'Passiv mit ‹-s› am Verb: ‹öppnas›, ‹byggdes›. „Es gibt“ heißt ‹det finns›.',
      rule:[['Im Präsens wird ‹-r› zu ‹-s›, im Präteritum hängt ‹-s› an die Form.', 'öppnar → öppnas, läser → läses · byggde → byggdes, skrev → skrevs'],
        ['Allgemeine Aussagen oft mit ‹man›.', 'Här talar man svenska.'],
        ['„Es gibt“ heißt ‹det finns›, nie ‹det ger›.', 'Det finns ett kafé här.'],
        ['Für eine Veränderung auch ‹bli› mit einer Form wie ‹såld›.', 'Huset blev sålt.']] },
    { id:'vergleich', label:'Vergleichen & Steigern', kind:'form', short:'Ungleich: ‹varmare än›. Gleich: ‹lika varm som›. Gesteigert wird mit ‹-are› und ‹-ast›.',
      table:[['varmare än', 'wärmer als', 'Idag är det varmare än igår.'], ['lika … som', 'so … wie', 'Hon är lika lång som jag.'], ['inte så … som', 'nicht so … wie, auch ‹inte lika … som›', 'Den är inte så dyr som din.'], ['varmast', 'am wärmsten, nach ‹är› ohne Artikel', 'I juli är det varmast.'], ['den varmaste', 'der, die, das wärmste', 'den varmaste dagen på året'], ['ju … desto', 'je … desto, danach gleich das Verb', 'Ju fler vi är, desto roligare blir det.'], ['allt varmare', 'immer wärmer', 'Det blir allt varmare.'], ['fler, färre, flest', 'mehr, weniger, die meisten: was man zählt', 'fler stolar, färre bilar'], ['mer, mindre, mest', 'mehr, weniger, das meiste: Mengen', 'mer tid, mindre stress']],
      rule:[['Unregelmäßig: ‹bra, bättre, bäst› und ‹dålig, sämre, sämst›; ‹gammal, äldre, äldst› und ‹ung, yngre, yngst›; ‹stor, större, störst› und ‹liten, mindre, minst›.', 'Han är äldre än jag.'],
        ['Mit ‹mer› und ‹mest› steigern Adjektive auf ‹-ad›, ‹-ande› und ‹-isk›.', 'mer intresserad, mest spännande, mer praktisk'],
        ['Vor der Steigerung steht ‹mycket› oder ‹betydligt›; noch besser heißt ‹ännu bättre›.', 'mycket billigare'],
        ['Vor ‹möjligt› und nach ‹dubbelt› steht ‹så›, nicht ‹lika›.', 'så fort som möjligt, dubbelt så dyr som']] },
    { id:'relativ', label:'Relativsätze', kind:'form', short:'‹som› heißt der, die, das, ohne Fall; eine Präposition rückt ans Ende: ‹staden som hon bor i›.',
      table:[['som', 'der, die, das; als Objekt weglassbar', 'boken (som) jag läser'], ['som … i, på, med', 'Präposition am Ende', 'staden som hon bor i'], ['vars', 'dessen, deren; danach ohne Artikel', 'grannen vars hund skäller'], ['vilket', 'was, bezogen auf den ganzen Satz', 'han ljög, vilket alla visste'], ['där, dit, då', 'wo, wohin, als (Zeit)', 'byn där hon föddes'], ['det som, allt som, något som', 'das, was; alles, was; etwas, was', 'allt som hände'], ['den som', 'wer (jeder, der)', 'den som väntar'], ['vad som, vem som', 'was, wer als Subjekt im Nebensatz', 'jag vet inte vad som hände'], ['varav', 'von denen (Teil einer Menge)', 'tio sökande, varav tre']],
      rule:['„was“ heißt nie ‹vad›, wenn es sich auf etwas davor bezieht: ‹vilket›, ‹det som› oder ‹något som›.',
        ['Im Relativsatz Nebensatz-Wortstellung: ‹inte› vor das Verb.', 'en film som jag inte har sett'],
        ['Gehoben steht die Präposition vorn, dann ‹vilken› oder ‹vilket›.', 'staden i vilken hon bor']] },
    { id:'kollok', vocab:true, label:'Feste Verbindungen', kind:'form', short:'Verb und Nomen gehören fest zusammen. Das deutsche Verb führt oft in die Irre.',
      table:[['fatta ett beslut', 'eine Entscheidung treffen', 'Vi måste fatta ett beslut.'], ['vidta åtgärder', 'Maßnahmen ergreifen', 'Regeringen vidtar åtgärder.'], ['ta körkort', 'den Führerschein machen', 'Hon tog körkort i somras.'], ['äga rum', 'stattfinden', 'Mötet äger rum i Lund.'], ['ta hänsyn till', 'Rücksicht nehmen auf', 'Ta hänsyn till andra!'], ['göra ett misstag', 'einen Fehler machen', 'Alla gör misstag.']],
      rule:['Am besten als Ganzes lernen, mit Präposition.'] },
    { id:'idiom', vocab:true, label:'Redewendungen', kind:'form', short:'Feste Bilder, die man nicht Wort für Wort übersetzt: ‹ta det lugnt›, ‹kosta skjortan›.',
      table:[['ta det lugnt', 'ruhig bleiben, sich entspannen', 'Ta det lugnt, vi hinner.'], ['kosta skjortan', 'ein Vermögen kosten (wörtlich: das Hemd)', 'Bilen kostade skjortan.'], ['ha tummen mitt i handen', 'zwei linke Hände haben', 'Jag har tummen mitt i handen.'], ['ingen ko på isen', 'kein Grund zur Sorge', 'Det är ingen ko på isen.'], ['slå två flugor i en smäll', 'zwei Fliegen mit einer Klappe schlagen', 'Då slår vi två flugor i en smäll.'], ['inte ha alla hästar hemma', 'nicht alle Tassen im Schrank haben', 'Han har inte alla hästar hemma.']],
      rule:['Manche Bilder gibt es auch im Deutschen, andere nur im Schwedischen. Am besten als Ganzes lernen.'] },
    { id:'falska', vocab:true, label:'Falsche Freunde', kind:'form', short:FALSE_FRIEND,
      table:[['stanna', 'bleiben (‹bli› heißt werden)', 'Jag stannar hemma.'], ['rolig', 'lustig (‹lustig› heißt seltsam)', 'en rolig film'], ['semester', 'Urlaub', 'Vi har semester i juli.'], ['termin', 'Semester', 'Terminen börjar i augusti.'], ['tid', 'Termin (beim Arzt, beim Friseur)', 'Jag har en tid hos läkaren.'], ['resa', 'Fahrt, Reise (‹fart› heißt Tempo)', 'en lång resa'], ['kjol', 'Rock (‹rock› heißt Mantel)', 'en röd kjol'], ['snäll', 'brav, lieb', 'Var snäll mot din syster!'], ['få', 'bekommen (‹bekomma› heißt stören)', 'Jag fick ett brev.']] },
    // Seit 24.109.0 eigene Zeilen: Die Aufgaben zählten schon vorher im Fehlermodell (und damit im Schnitt), nur ohne Zeile
    { id:'genus', label:'en oder ett', kind:'gen', gen:'genus_sv', short:'Etwa drei von vier Nomen sind en-Wörter. Am sichersten lernt man das Genus mit dem Wort: ‹en bil›, ‹ett hus›.',
      table:[['-het, -ing, -ion', 'fast immer en', 'en frihet, en tidning, en station'], ['-eri, -um', 'fast immer ett', 'ett bageri, ett museum'], ['-ande', 'Handlung: ett; Person: en', 'ett leende, en sökande']],
      rule:[['Personen sind meist en-Wörter.', 'en lärare, en kvinna'],
        ['Das Genus bestimmt die bestimmte Form und die Endung des Adjektivs.', 'bilen, huset · en stor bil, ett stort hus']] },
    { id:'laute', label:'Genau hinhören', kind:'gen', gen:'pair_sv', short:'Ein Laut macht den Unterschied: ‹Jag hyr en båt› oder ‹Jag hör en båt›.',
      table:[['ful, full', 'langer Vokal vor einem Konsonanten, kurzer vor zweien', 'Han är ful. · Han är full.'], ['hyr, hör', '‹y› ist ein ü, ‹ö› vor ‹r› offener', 'Jag hyr en båt. · Jag hör en båt.'], ['sång, säng', '‹å› wie o, ‹ä› wie ein offenes e', 'Sången var kort. · Sängen var kort.'], ['skära, köra', '‹sk› und ‹sj› weit hinten, ‹k› und ‹tj› vorn wie in „ich“', 'Ska jag skära? · Ska jag köra?'], ['log, ljög', '‹lj› klingt wie j', 'Han log. · Han ljög.'], ['-et, -en', 'eins, mehrere', 'Barnet sover. · Barnen sover.'], ['-ton, -tio', '13 bis 19, die Zehner', 'sjutton, sjuttio']],
      rule:[['‹o› klingt oft wie u, ‹å› wie o.', 'min stol, min skål'], ['Vor ‹ä, ö, i, y› ändern ‹k, sk› und ‹g› ihren Klang.', 'köra, skära, göra']] },
    { id:'zeit', label:'Uhrzeiten', kind:'gen', gen:'zeit_sv', short:'‹halv tre› ist 2:30: ‹halv› zählt wie im Deutschen zur nächsten Stunde.',
      table:[['2:10', 'zehn nach', 'tio över två'], ['2:15', 'Viertel nach', 'kvart över två'], ['2:25', 'fünf vor halb', 'fem i halv tre'], ['2:30', 'halb (zur nächsten Stunde)', 'halv tre'], ['2:35', 'fünf nach halb', 'fem över halv tre'], ['2:45', 'Viertel vor', 'kvart i tre']],
      rule:[['Im Alltag zählt man zwölf Stunden, in Fahrplänen 24.', 'klockan 14.30']] },
    { id:'zahl', label:'Zahlen', kind:'gen', gen:'zahl_sv', short:'‹tjugoett›, ‹trettiofem›: erst die Zehner, dann die Einer, ohne „und“.',
      table:[['256', 'zusammengeschrieben', 'tvåhundrafemtiosex'], ['1987', 'Jahreszahl: in Hunderten', 'nittonhundraåttiosju'], ['2024', 'beides geht', 'tjugohundratjugofyra, tvåtusentjugofyra'],
        ['1500', 'im Alltag oft in Hunderten', 'femtonhundra kronor'], ['45 000', 'Tausender wie jede Zahl davor', 'fyrtiofemtusen']],
      rule:[['Die Zehner enden auf ‹-tio›, nur ‹tjugo› nicht.', 'tjugo, trettio, fyrtio, femtio, sextio, sjuttio, åttio, nittio'],
        'Gesprochen oft kürzer: ‹fyrtio› klingt wie „förti“, ‹sjuttio› wie „sjutti“.',
        ['Hundert und tausend, auch mit ‹ett› davor.', '(ett) hundra, tvåhundra, (ett) tusen']] },
    { id:'datum', label:'Datum & Ordnungszahlen', kind:'gen', gen:'datum_sv', short:'‹den sjuttonde mars›: Tage, Stockwerke und Könige stehen mit Ordnungszahl, wie im Deutschen.',
      table:[['1 bis 6', 'einzeln lernen', 'första, andra, tredje, fjärde, femte, sjätte'], ['7 bis 12', 'einzeln lernen', 'sjunde, åttonde, nionde, tionde, elfte, tolfte'], ['13 bis 30', '‹-de› oder ‹-nde›', 'trettonde, artonde, tjugonde, trettionde'], ['23.', 'nur die Einer, in einem Wort', 'tjugotredje'],
        ['18. Jh.', 'nach den Hundertern, nicht nach der Nummer', 'på sjuttonhundratalet (1700-talet)'], ['XII', 'Könige mit ‹den›', 'Karl den tolfte']],
      rule:[['Beim Datum steht ‹den›, der Monat klein.', 'den sjätte juni'],
        ['Im Alltag nennt man oft die Zahl des Monats.', 'den sjuttonde i tredje = 17.3.'],
        ['Mit Ziffern: ‹17/3›, ‹den 17 mars›; kurz ‹1:a›, ‹2:a›, ‹3:e›.', 'på 3:e våningen'],
        ['Bei Männern ‹förste› und ‹andre›.', 'Oscar den andre']] }
  ],
  es:[
    { id:'prep', label:'Verben mit Präposition', kind:'form', gen:'prep_es', short:'Viele Verben und Adjektive haben eine feste Präposition, oft eine andere als im Deutschen.',
      table:[['soñar con', 'träumen von', 'Sueño con viajar a Chile.'], ['pensar en', 'denken an', 'Pienso en ti.'], ['acordarse de', 'sich erinnern an', 'No me acuerdo de su nombre.'], ['dejar de', 'aufhören zu', 'Dejé de fumar.'], ['empezar a', 'anfangen zu', 'Empieza a llover.'], ['confiar en', 'vertrauen', 'Confío en ti.'], ['tener ganas de', 'Lust haben auf', 'Tengo ganas de verte.'], ['reírse de', 'lachen über', 'Se rieron de mí.'], ['enfadado con', 'sauer auf', 'Está enfadado conmigo.'], ['cambiar por', 'tauschen gegen', 'Lo cambié por otro.']],
      rule:[['In Fragen und Relativsätzen steht die Präposition vorn, nie am Ende.', '¿Con qué sueñas? · la amiga en la que confío'],
        ['Vor ‹que› bleibt sie stehen, wo es im Deutschen „daran, dass“ oder „darauf, dass“ heißt.', 'Me di cuenta de que mentía. · Insiste en que vayamos.'],
        ['Ein Verb danach steht im Infinitiv.', 'Te ayudo a buscarlo. · Dejé de fumar.'],
        ['Manche Verben brauchen gar keine.', 'Espero el autobús. · Te agradezco la ayuda.', 'Ich warte auf den Bus. · Ich danke dir für die Hilfe.']] },
    { id:'lesen', vocab:true, label:'Lücken aus Lesetexten', kind:'gen', gen:'textgap_es', short:'Ein Wort aus einem gelesenen Text ergänzen. Die deutsche Bedeutung sagt, welches.',
      rule:['Was du beim Lesen nachgeschlagen hast, kommt zuerst.', 'So holst du Wörter zurück, die du im Zusammenhang schon verstanden hast: Abrufen festigt mehr als noch einmal lesen.'] },
    { id:'concord', label:'Übereinstimmung im Satz', kind:'gen', gen:'det_es', short:'Begleiter, Adjektive, Partizipien und Pronomen richten sich nach dem Geschlecht des Nomens.',
      table:[['el agua, el aula', 'weiblich; ‹el› nur direkt vor betontem ‹a›', 'esta agua fría, mucha hambre'], ['buen, primer, ningún', 'verkürzt nur vor männlichem Nomen', 'un buen día, una buena noche'], ['gran', 'vor dem Nomen für beide gleich', 'una gran novela'], ['-e, -z, -ista', 'eine Form für beide', 'importante, feliz, optimista'], ['lo, la', 'Pronomen nach dem Nomen', '¿La leche? No la bebo.']],
      rule:[['Das Geschlecht gehört zum Wort und weicht oft vom Deutschen ab.', 'el mapa, el problema, la mano, la llave'],
        ['Achte besonders auf Adjektiv und Partizip am Satzende.', 'La sopa está fría. · Las puertas están cerradas.']] },
    { id:'verbind', label:'Konnektoren', kind:'gen', gen:'verbind_es', short:'Konnektoren zeigen, wie Sätze zusammenhängen. Manche verlangen danach den Subjuntivo.',
      table:[['por lo tanto, por eso, así que', 'Folge: deshalb, also', 'No tenía dinero; por lo tanto, no fue.'], ['además, es más', 'Zusatz: außerdem, mehr noch', 'Además, está en el centro.'], ['sin embargo, no obstante', 'Gegensatz: trotzdem, jedoch', 'Estudió mucho; sin embargo, suspendió.'], ['en cambio, mientras que', 'Kontrast: dagegen, während', 'Yo trabajo; él, en cambio, descansa.'], ['porque, ya que, como', 'Grund: weil, da; ‹como› am Satzanfang', 'Como llovía, nos quedamos.'], ['aunque, a pesar de que', 'obwohl', 'Aunque llueve, salimos.'], ['es decir', 'das heißt', 'el lunes, es decir, mañana']],
      rule:[['‹para que›, ‹antes de que›, ‹sin que›, ‹con tal de que›, ‹a no ser que› verlangen immer Subjuntivo.', 'Te lo explico para que lo entiendas.'],
        ['‹cuando›, ‹en cuanto›, ‹hasta que› mit Bezug auf die Zukunft: Subjuntivo.', 'En cuanto llegue, te llamo.'],
        ['‹aunque› mit Indikativ für eine Tatsache, mit Subjuntivo für eine Annahme.', 'aunque llueve · aunque llueva', 'obwohl es regnet · selbst wenn es regnet'],
        ['Nach Verneinung heißt „sondern“ ‹sino›, vor einem Verb ‹sino que›.', 'No es rojo, sino azul.']] },
    { id:'konjugation', label:'Verbformen', kind:'gen', gen:'conj', short:'Wenige Muster tragen fast alle Formen: der Stammwechsel, die ‹yo›-Form, die starken Stämme.',
      table:[['normalmente', 'Präsens: was gewöhnlich gilt', 'Normalmente comemos en casa.'], ['ayer', 'Indefinido: einmal, abgeschlossen', 'Ayer comimos en casa.'], ['antes … siempre', 'Imperfecto: früher, gewohnheitsmäßig', 'Antes siempre comíamos en casa.'], ['es importante que', 'Subjuntivo', 'Es importante que comamos bien.'],
        ['mañana', 'Futur: Grundform und Endung', 'Mañana comeremos en casa.'], ['en ese caso', 'Konditional: was dann wäre', 'En ese caso, comeríamos en casa.'], ['ojalá', 'Imperfecto de subjuntivo: ein Wunsch, der kaum wahr wird', 'Ojalá comiéramos en casa.']],
      rule:[['Präsens: Im betonten Stamm wird ‹e› zu ‹ie› oder ‹i›, ‹o› zu ‹ue›. ‹nosotros› und ‹vosotros› bleiben.', 'pienso, piensas, piensa, pensamos, pensáis, piensan'],
        ['Indefinido mit starkem Stamm: eigene Endungen ohne Akzent.', 'tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron'],
        ['Subjuntivo: von der ‹yo›-Form des Präsens, mit getauschtem Vokal. Das Imperfecto de subjuntivo kommt aus der Form für ‹ellos› im Indefinido.', 'tengo → tenga · tuvieron → tuviera, tuviese'],
        ['Futur und Konditional: zwölf Verben mit eigenem Stamm.', 'tendré, pondré, vendré, saldré, valdré, podré, sabré, cabré, querré, habré, haré, diré']] },
    { id:'serestar', label:'ser oder estar', kind:'form', gen:'serestar', short:'‹ser› für Identität und Eigenschaften, ‹estar› für Zustand und Ort.',
      rule:[['Auch ‹ser›: Uhrzeit, Datum und wo ein Ereignis stattfindet.', 'Son las tres. · La fiesta es en casa de Ana.'],
        ['Auch ‹estar›: ein Ergebnis und ‹estar› mit Gerundium.', 'La puerta está cerrada. · Está lloviendo.'],
        'Manche Adjektive ändern ihre Bedeutung: ‹es aburrido› heißt langweilig, ‹está aburrido› gelangweilt.'] },
    { id:'pasado', label:'Indefinido oder Imperfecto', kind:'form', gen:'strahl_es', short:'Indefinido für abgeschlossene Ereignisse, Imperfecto für Hintergrund und Gewohnheit.',
      rule:[['Was gerade lief, im Imperfecto; was dazwischenkam, im Indefinido.', 'Estaba leyendo cuando sonó el teléfono.'],
        ['Auch eine lange, aber begrenzte Dauer steht im Indefinido.', 'Estuvo tres años en Berlín.'],
        ['Beschreibungen in der Vergangenheit, etwa Wetter, Alter und Uhrzeit, im Imperfecto.', 'Hacía frío y eran las diez.']] },
    { id:'perfecto', label:'Perfecto oder Indefinido', kind:'form', short:'Die Zeitangabe entscheidet. Spanien und Lateinamerika unterscheiden sich nur, wo die Zeit bis jetzt reicht.',
      table:[['ayer, en 2018', 'abgeschlossen: überall Indefinido', 'ayer perdí el autobús'], ['hoy, ya', 'Spanien Perfecto, Lateinamerika meist Indefinido', 'hoy he perdido · hoy perdí'],
        ['nunca, este año', 'Spanien Perfecto, Lateinamerika beides', 'nunca he ido · nunca fui']],
      rule:['Die Aufgabe sagt, welche Form gefragt ist: „wie in Spanien“ oder „wie in Lateinamerika“.',
        'Mit der Form der anderen Region kommt der Satz gleich noch einmal und zählt beim Thema als Fehler.',
        'Galicien, Asturien und die Kanaren sprechen eher wie Lateinamerika.'] },
    { id:'subjuntivo', label:'Subjuntivo oder Indikativ', kind:'form', short:'Nach Wunsch, Gefühl, Zweifel und ‹cuando› mit Zukunftsbezug: Subjuntivo.',
      table:[['quiero que, espero que', 'Wunsch', 'Quiero que vengas.'], ['me alegro de que, siento que', 'Gefühl', 'Me alegro de que estés aquí.'], ['no creo que, dudo que', 'Zweifel', 'No creo que tenga razón.'], ['es importante que, es mejor que', 'Bewertung', 'Es mejor que te quedes.'], ['para que, antes de que, sin que', 'Zweck und Umstand: immer', 'Te lo digo para que lo sepas.'], ['cuando, en cuanto', 'mit Bezug auf die Zukunft', 'Cuando llegues, llámame.'], ['ojalá', 'hoffentlich', 'Ojalá haga sol.']],
      rule:[['Bei Meinung, Tatsache und Vergangenem steht der Indikativ.', 'Creo que tiene razón. · Aunque es rico, … · Cuando llegué, …'],
        ['Steht der Hauptsatz in der Vergangenheit, folgt das Imperfecto de subjuntivo.', 'Quería que vinieras.'],
        ['‹como si› immer mit Imperfecto de subjuntivo.', 'Habla como si lo supiera.'],
        ['Auch der verneinte Imperativ und der Imperativ mit ‹usted› nehmen die Form des Subjuntivo.', 'No lo hagas. · Hágalo usted.']] },
    { id:'perifrasis', label:'Verbalperiphrasen', kind:'form', gen:'perifrasis', short:'Ein Hilfsverb mit Infinitiv oder Gerundium sagt, wann, wie lange oder wie oft etwas geschieht.',
      table:[['llevar + Zeit', 'seit, bis jetzt; mit ‹sin›: seit … nicht mehr', 'llevo dos horas esperando'], ['acabar de', 'gerade eben; verneint: nicht so recht', 'acabo de llegar'], ['volver a', 'wieder', 'vuelve a llover'], ['soler', 'gewöhnlich', 'suelo ir andando'], ['ponerse a, echarse a', 'anfangen zu', 'se puso a llorar'], ['dejar de', 'aufhören zu', 'dejé de fumar'], ['estar a punto de', 'gleich, beinahe', 'estoy a punto de salir'], ['seguir', 'immer noch; mit ‹sin›: immer noch nicht', 'sigue lloviendo'], ['ir', 'allmählich (mit Gerundium)', 'va mejorando'], ['terminar por', 'am Ende doch', 'terminó por aceptar'], ['llegar a', 'sogar so weit gehen', 'llegó a amenazarme'], ['tener + Partizip', 'fertig haben', 'tengo escritas dos cartas']],
      rule:[['Konjugiert wird nur das Hilfsverb. Danach steht der Infinitiv, das Gerundium oder bei ‹tener› das Partizip, das sich nach dem Objekt richtet.', 'acabo de llegar · sigo esperando · tengo escritas dos cartas']] },
    { id:'porpara', label:'por oder para', kind:'form', gen:'porpara', short:'‹para› = Zweck, Ziel, Frist. ‹por› = Grund, Preis, Weg, Mittel.',
      table:[['para', 'Zweck: um zu, für', 'para trabajar, un regalo para ti'], ['para', 'Ziel, Frist', 'el tren para Madrid, para el viernes'], ['por', 'Grund: wegen, für', 'gracias por todo, por eso'], ['por', 'Preis, Tausch', 'por 200 euros'], ['por', 'Weg, Mittel: durch, per', 'por el parque, por correo']],
      rule:[['„für“ kann beides sein: ‹para› für Empfänger und Zweck, ‹por› für Grund und Tausch.', 'un regalo para ti · gracias por el regalo'],
        ['Tageszeiten und ungefähre Orte mit ‹por›.', 'por la mañana, por aquí']] },
    { id:'pronombres', label:'Objektpronomen', kind:'order', short:'Vor dem konjugierten Verb: ‹te lo doy›. Angehängt an Infinitiv, Gerundium und bejahten Imperativ: ‹dámelo›.',
      rule:[['Auch beim verneinten Imperativ stehen sie davor.', 'No me lo digas.'],
        ['Angehängt oft mit Akzent, damit die Betonung bleibt.', 'explicármelo, diciéndolo, dámelo'],
        ['Bei Verb mit Infinitiv geht beides.', 'Te lo puedo explicar. · Puedo explicártelo.'],
        ['Das indirekte Objekt kommt zuerst. Aus ‹le› oder ‹les› vor ‹lo›, ‹la› wird ‹se›.', 'Se lo doy a Ana.']] },
    { id:'gustar', label:'gustar & Co.', kind:'form', short:'Das Verb richtet sich nach dem, was gefällt: ‹me gusta el libro›, ‹me gustan los libros›.',
      rule:[['Wem es gefällt, steht als Pronomen davor: ‹me›, ‹te›, ‹le›, ‹nos›, ‹os›, ‹les›.', 'A Ana le gusta bailar.'],
        ['Mit Infinitiv immer Singular.', 'Me gusta leer y nadar.'],
        ['Genauso ‹encantar›, ‹interesar›, ‹doler›, ‹faltar›, ‹parecer›, ‹quedar›, ‹molestar›.', 'Me duelen los pies.']] },
    { id:'condicional', label:'Konditional & si-Sätze', kind:'form', short:'Irreal: ‹si› mit Imperfecto de subjuntivo, dann Konditional: ‹si tuviera tiempo, viajaría›.',
      table:[['si + Präsens', 'real, möglich', 'Si llueve, nos quedamos.'], ['si + tuviera', 'irreal, jetzt', 'Si tuviera tiempo, viajaría.'], ['si + hubiera + Partizip', 'irreal, früher', 'Si hubiera sabido, habría venido.']],
      rule:[['Nach ‹si› nie Futur oder Konditional, also nicht ‹si tendré›.', 'Si tengo tiempo, te llamo.'],
        ['Höflich mit Konditional.', 'me gustaría · ¿podrías …? · deberías']] },
    { id:'conjetura', label:'„wohl“: Futur der Vermutung', kind:'form', short:'Was man nur vermutet, steht im Futur: ‹estará en casa›, er ist wohl zu Hause. Für früher im Konditional.',
      table:[['Futur', 'Vermutung über jetzt', 'estará en casa'], ['habrá + Partizip', 'über eben, heute, bis jetzt', 'habrá llovido'], ['Konditional', 'über früher', 'serían las diez'], ['habría + Partizip', 'über noch früher', 'ya habría salido'], ['deber de', 'ziemlich sicher, für jede Zeit', 'debe de estar cansado']],
      rule:[['Auch in offenen Fragen.', '¿Qué hora será?', 'Wie spät es wohl ist?'],
        ['Zum Einräumen.', 'Será verdad, pero …', 'Das mag ja stimmen, aber …'],
        'Beim Übersetzen gilt auch ‹probablemente› mit Präsens.'] },
    { id:'reflexivo', label:'Reflexivverben & „se“', kind:'form', short:'Bei reflexiven Verben gehört das Pronomen dazu und passt zur Person: ‹me levanto›, ‹te levantas›.',
      rule:[['Oft reflexiv, wo das Deutsche es nicht ist.', 'quedarse, irse, dormirse', 'bleiben, gehen, einschlafen'],
        ['Was einem ungewollt passiert: ‹se› und das Pronomen der Person.', 'Se me olvidó. · Se me cayó el vaso.'],
        ['Unpersönlich mit ‹se›: man.', 'Aquí se habla español.']] },
    { id:'cambio', label:'„werden“: ponerse & Co.', kind:'form', gen:'cambio_es', short:'Für „werden“ gibt es fünf Verben. Welches passt, hängt von der Art der Veränderung ab.',
      table:[['ponerse', 'kurz: Gefühl, Aussehen', 'se puso rojo'], ['volverse', 'bleibend: Charakter', 'se volvió desconfiado'], ['hacerse', 'allmählich, oft mit eigenem Zutun: Beruf, Zeit', 'se hizo médico, se hace tarde'], ['quedarse', 'Folge, oft ein Verlust', 'se quedó ciego, sin trabajo'], ['convertirse en', 'vor einem Nomen', 'se convirtió en un problema']],
      rule:[['Ein Ziel nach langem Weg: ‹llegar a ser›.', 'Llegó a ser ministro.'],
        ['Für kurze Gefühle nie ‹volverse›.', 'Se puso nervioso.'],
        ['Mit ‹me›, ‹te›, ‹le› sagt ‹hacerse›, wie es dir vorkommt.', 'se me hace difícil', 'es fällt mir schwer']] },
    { id:'preposiciones', label:'Präpositionen & „a“', kind:'form', short:'Feste Präposition oder persönliches ‹a›: nicht wörtlich aus dem Deutschen übersetzen.',
      table:[['a + Person', 'vor einer bestimmten Person als Objekt', 'Veo a mi hermana.'], ['pensar en', 'denken an', 'Pienso en ti.'], ['casarse con', 'heiraten', 'Se casó con Ana.'], ['enamorarse de', 'sich verlieben in', 'Se enamoró de él.'], ['depender de', 'abhängen von', 'Depende de ti.'], ['tardar en', 'brauchen, um zu', 'Tardé una hora en llegar.'], ['desde hace', 'seit (Dauer bis jetzt)', 'Vivo aquí desde hace dos años.'], ['hace', 'vor (Zeit)', 'Llegué hace dos años.']],
      rule:[['Kein persönliches ‹a› nach ‹tener› und vor unbestimmten Personen.', 'Tengo dos hijos. · Busco un médico.']] },
    { id:'vergleich', label:'Vergleichen & Steigern', kind:'form', short:'Ungleich: ‹más … que›. Gleich: ‹tan … como›, vor Nomen ‹tanto, tanta … como›.',
      table:[['más, menos … que', 'mehr, weniger … als', 'Es más alta que yo.'], ['más de', 'mehr als, vor Zahlen', 'más de cien euros'], ['de lo que', 'als, vor einem ganzen Satz', 'Es mayor de lo que parece.'], ['tan … como', 'so … wie, vor Adjektiven', 'tan rápido como tú'], ['tanto … como', 'so viel … wie; richtet sich nach dem Nomen', 'tantas horas como tú'], ['el más … de', 'der …ste, danach ‹de›', 'el bar más antiguo de la ciudad'], ['cuanto más, más', 'je …, desto …', 'Cuanto más practico, más me gusta.'], ['cada vez más', 'immer mehr, immer …er', 'Es cada vez más caro.'], ['el mismo … que', 'derselbe … wie', 'Tengo el mismo móvil que tú.']],
      rule:[['Vier haben eigene Formen: ‹mejor, peor, mayor, menor›. ‹más› steht nie davor.', 'Este es mejor que el otro.'],
        ['Vor ‹más, menos, mejor› und ‹peor› steht ‹mucho›, nie ‹muy›.', 'mucho más barato, mucho mejor'],
        ['Im Vergleich stehen ‹nunca, nadie› und ‹nada› ohne ‹no›.', 'más que nunca', 'mehr als je zuvor'],
        ['Mit ‹a› stehen ‹preferir, inferior› und ‹superior›.', 'Prefiero el té al café.']] },
    { id:'relativ', label:'Relativsätze', kind:'form', short:'‹que› passt fast immer; nach Präposition mit Artikel (‹para la que›), für einen ganzen Satz ‹lo que›.',
      table:[['que', 'der, die, das ohne Präposition', 'el libro que leo'], ['el que, la que, los que, las que', 'nach Präposition', 'la casa en la que vivo'], ['quien, quienes', 'Personen nach Präposition oder zwischen Kommas', 'la amiga con quien viajo'], ['lo que, lo cual', 'was, bezogen auf den ganzen Satz; das, was', 'llegó tarde, lo que molestó a todos'], ['cuyo, cuya, cuyos, cuyas', 'dessen, deren; wie das Besessene', 'la autora cuyos libros leo'], ['donde, adonde', 'wo, wohin', 'el pueblo donde nací'], ['el cual, la cual', 'gehoben; nach längerer Präposition, zum Unterscheiden', 'el acuerdo según el cual'], ['quien, el que', 'wer (jeder, der)', 'quien busca, encuentra']],
      rule:[['Ohne Präposition kein Artikel.', 'el libro que leo'],
        ['Als Subjekt ohne Komma nie ‹quien›.', 'la mujer que vive al lado'],
        ['Die Präposition des Verbs steht vor dem Relativwort.', 'el chico con el que hablé'],
        '‹todo lo que› heißt alles, was; ‹algo que› etwas, was.'] },
    { id:'kollok', vocab:true, label:'Feste Verbindungen', kind:'form', short:'Verb und Nomen gehören fest zusammen. Das deutsche Verb führt oft in die Irre.',
      table:[['tomar una decisión', 'eine Entscheidung treffen', 'Hay que tomar una decisión.'], ['cometer un error', 'einen Fehler machen', 'Todos cometemos errores.'], ['dar un paso', 'einen Schritt machen', 'Dimos un paso importante.'], ['sacar conclusiones', 'Schlüsse ziehen', 'No saques conclusiones precipitadas.'], ['tener lugar', 'stattfinden', 'La reunión tiene lugar el lunes.'], ['hacer una pregunta', 'eine Frage stellen', '¿Puedo hacer una pregunta?']],
      rule:['Am besten als Ganzes lernen.'] },
    { id:'idiom', vocab:true, label:'Redewendungen', kind:'form', short:'Feste Bilder, die man nicht Wort für Wort übersetzt: ‹meter la pata›, ‹tomar el pelo›.',
      table:[['costar un ojo de la cara', 'ein Vermögen kosten (wörtlich: ein Auge)', 'Este coche cuesta un ojo de la cara.'], ['meter la pata', 'ins Fettnäpfchen treten', 'Metí la pata.'], ['tomar el pelo', 'auf den Arm nehmen', '¿Me estás tomando el pelo?'], ['tirar la toalla', 'das Handtuch werfen', 'No tires la toalla.'], ['no tener pelos en la lengua', 'kein Blatt vor den Mund nehmen', 'Ana no tiene pelos en la lengua.'], ['hablar por los codos', 'wie ein Wasserfall reden', 'Mi tío habla por los codos.']],
      rule:['Manche Bilder gibt es auch im Deutschen, andere nur im Spanischen. Am besten als Ganzes lernen.'] },
    { id:'falsos', vocab:true, label:'Falsche Freunde', kind:'form', short:FALSE_FRIEND,
      table:[['empresa', 'Firma (‹firma› heißt Unterschrift)', 'Trabajo en una empresa pequeña.'], ['abrigo', 'Mantel (‹mantel› heißt Tischdecke)', 'Ponte el abrigo.'], ['instituto', 'Gymnasium (‹gimnasio› heißt Fitnessstudio)', 'Voy al instituto.'], ['pensión', 'Rente (‹renta› heißt Einkommen)', 'Cobra una pensión.'], ['competencia', 'Konkurrenz (‹concurrencia› heißt Andrang)', 'Hay mucha competencia.'], ['folleto', 'Prospekt (‹prospecto› heißt Beipackzettel)', 'Lee el folleto.']] },
    // Seit 24.109.0 eigene Zeilen: Die Aufgaben zählten schon vorher im Fehlermodell (und damit im Schnitt), nur ohne Zeile
    { id:'genus', label:'el oder la', kind:'gen', gen:'genus_es', short:'Auf ‹-o› meist männlich, auf ‹-a› meist weiblich, aber nicht immer: ‹el día›, ‹el mapa›, ‹la mano›.',
      table:[['-ción, -sión, -dad, -tad, -tud', 'fast immer weiblich', 'la canción, la ciudad, la juventud'], ['-aje, -or', 'meist männlich', 'el viaje, el color; aber la flor'], ['-ma', 'oft männlich (aus dem Griechischen)', 'el problema, el tema, el sistema']],
      rule:[['Vor betontem ‹a-› steht ‹el›; das Wort bleibt weiblich.', 'el agua fría, las aguas']] },
    { id:'laute', label:'Genau hinhören', kind:'gen', gen:'pair_es', short:'Ein Laut macht den Unterschied: ‹Llego tarde› oder ‹Llegó tarde›.',
      table:[['hablo, habló', 'ich spreche; er sprach', 'Hablo con Ana. · Habló con Ana.'], ['firme, firmé', 'unterschreiben Sie; ich unterschrieb', 'Firme aquí. · Firmé aquí.'], ['vive, viven', 'er wohnt; sie wohnen', 'Vive aquí. · Viven aquí.'], ['comes, come', 'du isst; er isst', '¿Comes carne? · ¿Come carne?'], ['pero, perro', '‹r› schlägt einmal an, ‹rr› rollt', 'Hay un pero. · Hay un perro.'], ['cana, caña', '‹ñ› wie gn in „Kognak“', 'Tiene una cana. · Tiene una caña.']],
      rule:[['Der Akzent zeigt, welche Silbe betont ist. Ohne ihn liegt die Betonung vorn.', 'pago, pagó'], ['Am Anfang rollt auch ein einfaches ‹r›.', 'la rosa, el río']] },
    { id:'zeit', label:'Uhrzeiten', kind:'gen', gen:'zeit_es', short:'‹Es la una›, aber ‹son las dos›: Die Stunde steht mit Artikel, ab zwei im Plural.',
      table:[['3:10', 'zehn nach', 'las tres y diez'], ['3:15', 'Viertel nach', 'las tres y cuarto'], ['3:30', 'halb, ab der vollen Stunde', 'las tres y media'], ['3:40', 'zwanzig vor', 'las cuatro menos veinte'], ['3:45', 'Viertel vor', 'las cuatro menos cuarto']],
      rule:[['‹y media› zählt ab der vollen Stunde, anders als das deutsche „halb vier“.', 'las tres y media = 3:30'],
        ['Ab :35 zählt man meist von der nächsten Stunde zurück.', 'las cuatro menos diez = 3:50'],
        ['„Um“ heißt ‹a›.', 'a las ocho']] },
    { id:'zahl', label:'Zahlen', kind:'gen', gen:'zahl_es', short:'Bis 29 zusammengeschrieben: ‹dieciséis›, ‹veintitrés›. Ab 31 getrennt mit ‹y›: ‹treinta y cinco›.',
      table:[['105', '‹y› nur zwischen Zehnern und Einern', 'ciento cinco'], ['500, 700, 900', 'unregelmäßig', 'quinientos, setecientos, novecientos'], ['1200', '‹mil› ohne ‹un›', 'mil doscientos'],
        ['1987', 'Jahreszahl wie jede Zahl', 'mil novecientos ochenta y siete'], ['45 000', 'Tausender wie jede Zahl davor', 'cuarenta y cinco mil']],
      rule:[['Einige tragen einen Akzent.', 'dieciséis, veintidós, veintitrés, veintiséis'],
        ['Vor einem männlichen Nomen ‹veintiún›, vor einem weiblichen ‹veintiuna›.', 'veintiún años, veintiuna personas'],
        ['‹cien› für genau 100, sonst ‹ciento›.', 'cien euros, ciento uno, ciento cincuenta'],
        ['Hunderter ab 200 richten sich nach dem Geschlecht.', 'doscientos libros, doscientas casas']] },
    { id:'datum', label:'Datum & Ordnungszahlen', kind:'gen', gen:'datum_es', short:'‹el tres de mayo›: Beim Datum steht die Grundzahl. Ordnungszahlen braucht man fast nur bis zehn.',
      table:[['3.5.', 'Grundzahl, zweimal ‹de› mit Jahr', 'el tres de mayo de mil novecientos ochenta'], ['1.5.', 'Spanien · Lateinamerika', 'el uno de mayo · el primero de mayo'], ['1 bis 5', 'einzeln lernen', 'primero, segundo, tercero, cuarto, quinto'], ['6 bis 10', 'einzeln lernen', 'sexto, séptimo, octavo, noveno, décimo'],
        ['1. und 3.', 'vor männlichem Nomen kurz', 'el primer piso, el tercer piso'], ['18. Jh.', 'ab elf Grundzahl', 'el siglo dieciocho (XVIII)'], ['VI, XIII', 'Könige: bis neun Ordnungszahl, ab elf Grundzahl', 'Felipe sexto, Alfonso trece']],
      rule:[['Ordnungszahlen richten sich nach dem Nomen.', 'el cuarto piso, la cuarta planta'],
        ['Ohne Nomen die volle Form.', 'Vive en el tercero.'],
        ['„Heute ist der …“ ohne Artikel oder mit ‹estar a›.', 'Hoy es tres de mayo. · Estamos a tres de mayo.'],
        ['Mit Ziffern: ‹3/5›; kurz ‹1.º›, ‹1.ª›, ‹1.er›.', 'el 3.er piso']] }
  ]
};
const SIZES = {
  kurz:{ label:'Kurz', newPer:3, maxRev:10, gen:4 },
  normal:{ label:'Normal', newPer:6, maxRev:20, gen:6 },
  lang:{ label:'Lang', newPer:10, maxRev:35, gen:8 }
};
const SECS = { tiles:30, cloze:25, free:45, gen:20, dict:30, hoer:170 };
const NAMES = ['anna','peter','lisa','jonas','juan','ana','pablo','madrid','göteborg','sverige','uppsala','lund','stockholm','norge','méxico','barcelona','berlín','colonia','sevilla','perú','chile','españa'];

/* ---------- Hilfsfunktionen ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
// Knopf und folgendes Satzzeichen zusammenhalten: Nach einem Knopf (inline-block) darf die Zeile sonst vor dem Punkt umbrechen
const nobr = html => `<span class="nobr">${html}</span>`;
// Namen wie „Konditional & si-Sätze“ oder „s-Passiv“ nicht am Bindestrich umbrechen: geschützter Bindestrich (U+2011)
const keepHyph = s => String(s).replace(/(\p{L})-(\p{L})/gu, '$1\u2011$2');
// Bewegung nur, wenn das System sie nicht abgeschaltet hat (Bewegung reduzieren)
const calmMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
// Dieselben Stufen wie --dur-1, --dur-2 und --ease in style.css, für Bewegung aus dem Skript
const MOTION = { fast:120, base:200, ease:'cubic-bezier(.2,.7,.3,1)' };
// Längste gemeinsame Teilfolge zweier Listen: die Paare [i, j] gleicher Glieder, von vorn nach hinten. Bei Gleichstand rückt a
// weiter. Die eine Stelle für Antwortabgleich, getippte Zusatzwörter, Wortstellung und Finde den Fehler.
function lcsPairs(a, b, eq = (x, y) => x === y){
  const m = a.length, n = b.length, dp = Array.from({ length:m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = eq(a[i], b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const pairs = []; let i = 0, j = 0;
  while (i < m && j < n) { if (eq(a[i], b[j])) { pairs.push([i, j]); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  return pairs;
}
// Wie lcsPairs, aber mit Gewicht je Paar (w(i, j), 0 = kein Paar): die Paare mit der größten Summe (seit 24.138.0)
function lcsPairsW(m, n, w){
  const dp = Array.from({ length:m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) { const x = w(i, j); dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1], x ? dp[i + 1][j + 1] + x : 0); }
  const pairs = []; let i = 0, j = 0;
  while (i < m && j < n) {
    const x = w(i, j);
    if (x && dp[i][j] === dp[i + 1][j + 1] + x) { pairs.push([i, j]); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return pairs;
}
const pad = n => String(n).padStart(2, '0');
const fmt = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => fmt(new Date());
const addDays = (ds, n) => { const [y, m, d] = ds.split('-').map(Number); return fmt(new Date(y, m - 1, d + n)); };
/* ---------- Datum und Prozent im Text: die eine Stelle dafür ---------- */
const dateOf = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
const MONTHS_FULL = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const WDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const WDAYS_FULL = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
// „19. Nov“, aus einem anderen Jahr „19. Nov 2025“ (Etappen, Tageskarten, Dein Weg)
const fmtDM = ds => { const x = dateOf(ds); return `${x.getDate()}. ${MONTHS[x.getMonth()]}${ds.slice(0, 4) !== today().slice(0, 4) ? ' ' + ds.slice(0, 4) : ''}`; };
const fmtDayLong = ds => { const d = dateOf(ds); return `${WDAYS_FULL[d.getDay()]}, ${d.getDate()}. ${MONTHS_FULL[d.getMonth()]}`; };
const fmtDayShort = ds => { const d = dateOf(ds); return `${d.getDate()}. ${MONTHS_FULL[d.getMonth()]}`; };
// Prozent mit geschütztem Leerzeichen („94 %“ bricht nicht um); fine: unter 10 % mit einer Nachkommastelle („4,5 %“)
const pct = (r, fine) => (fine && r > 0 && r < 0.1 ? (Math.round(r * 1000) / 10).toLocaleString('de-DE') : String(Math.round(r * 100))) + '\u00a0%';
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
const deacc = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Schwedisch: was zusammen und getrennt richtig ist (i fjol/ifjol, framför allt/framförallt). Nur Paare, die SAOL beide nennt. Alles andere
// (till sammans) ist ein Schreibfehler und zählt als fast richtig (judgeX)
// (erst nachsehen, ob es überhaupt etwas zu tun gibt: in neun von zehn Sätzen nicht)
const SV_JOIN = /(?:^| )(?:i |över huvud |nu för |framför |allt |timma)/;
const svJoin = t => !SV_JOIN.test(t) ? t : t.replace(/(^| )i (dag|morgon|går|kväll|morse|natt|fjol|förrgår|övermorgon|stället|väg|gång|kapp)(?= |$)/g, '$1i$2').replace(/(^| )(över) (huvud) (taget)(?= |$)/g, '$1$2$3$4')
  .replace(/(^| )(nu) (för) (tiden)(?= |$)/g, '$1$2$3$4').replace(/(^| )(framför) (allt)(?= |$)/g, '$1$2$3').replace(/(^| )(allt) (mer)(?= |$)/g, '$1$2$3')
  // timma steht in SAOL neben timme
  .replace(/(^| )timma(n?)(?= |$)/g, '$1timme$2');
// Spanisch: „A mí me molesta“ ist „Me molesta“ mit Betonung, bei allen Verben wie gustar richtig. Nur in der dritten Person, sonst fiele
// auch „A mí me alegro“ darunter; ohne le und les, denn dort sagt „a él“ oder „a ella“ erst, wer gemeint ist
const ES_AMI = /^a (?:mí(?= (?:no )?me )|ti(?= (?:no )?te )|nosotr[oa]s(?= (?:no )?nos )|vosotr[oa]s(?= (?:no )?os )) (?=(?:no )?(?:me|te|nos|os) (?:(?:gust|encant|interes|molest|fastidi|import|alegr|extrañ|falt|qued|preocup|cuest|cost)(?:a|an|ó|aron|aba|aban|aría|arían)|(?:duel|dol|apetec|convien|conven|sorprend|parec)(?:e|en|ió|ieron|ía|ían|ería|erían)|da|dan|daba|dio|hace) )/;
// keep: das spanische Pronomen am Anfang stehen lassen (Prüfung, ob es passt: esLeadPro)
function norm(s, lang, keep){
  let t = unpunct(String(s || '').toLowerCase().replace(/[’`´]/g, "'")).replace(/\s+/g, ' ').trim();
  // Doppelformen, die beide richtig sind (svJoin; en seguida/enseguida,
  // sólo/solo: Den Akzent auf solo empfiehlt die RAE seit 2010 nicht mehr, falsch ist er nicht)
  if (lang === 'sv') t = svJoin(t);
  if (lang === 'es') t = t.replace(ES_AMI, ''); if (lang === 'es' && /en seguida|sólo|pasad[oa]/.test(t)) t = t.replace(/(^| )en seguida(?= |$)/g, '$1enseguida').replace(/(^| )sólo(?= |$)/g, '$1solo')
    // „el pasado invierno“ ist dasselbe wie „el invierno pasado“ (seit 24.130.1), ebenso bei Jahr, Monat, Woche und Wochentagen
    .replace(/(^| )(el|la) (pasado|pasada) (año|mes|semana|invierno|verano|otoño|primavera|lunes|martes|miércoles|jueves|viernes|sábado|domingo|fin de semana)(?= |$)/g, '$1$2 $4 $3');
  // Spanisch: betontes Subjektpronomen am Anfang zählt nicht (Yo tengo = Tengo). Nicht „tu“ ohne Akzent: das ist das Possessiv
  // (Tu prima …); und nicht in „yo que tú“, wo das Pronomen zur Wendung gehört. Ob es zur Person passt, prüft judgeX (esLeadPro).
  if (lang === 'es' && !keep) t = t.replace(/^(yo|tú|él|ella|nosotros|nosotras|vosotros|vosotras|ellos|ellas|usted|ustedes) (?!que )(?=\S+ \S)/, '');
  return t;
}
// Niveau eines Satzes, grob geschätzt: Länge, Nebensätze, anspruchsvolle Formen (Plusquamperfekt, Konditional, Subjuntivo, Passiv).
// 1 = Grundlagen (etwa A2), 2 = Mittelstufe (B1), 3 = Fortgeschritten (B2). Gleiche Regel wie in tests/unit/level.test.js.
const LVL_SUB = { sv:/(?:^|\s)(att|som|eftersom|om|när|medan|innan|fast|trots|så att|för att|ifall|än|vilket|hur|varför)(?=\s)/g, es:/(?:^|\s)(que|cuando|porque|aunque|si|mientras|donde|como|cual|quien)(?=\s)/g };
// Geprüft wird der Satz ohne Satzzeichen (estLevel), darum reicht Leerzeichen oder Ende
const LVL_HARD = { sv:/(?:^|\s)(skulle|hade|lär|borde|\S+(?:ades|ades|des|tes|ogs|ass|sades)|\S+as(?= (?:av|efter|innan|senast|i|på)\b))(?=\s|$)/, es:/(?:^|\s)(\S+ría[ns]?|\S+(?:ara|iera|ase|iese)[ns]?|haya[ns]?|hubiera[ns]?|hubiese[ns]?|habría[ns]?|se (?:lo|la|le|los|las|me|te|nos)|me (?:lo|la|las|los)|te (?:lo|la|las|los)|llevábamos|ocurrirá)(?=\s|$)/ };
function estLevel(lang, t){
  const x = ' ' + unpunct(String(t).toLowerCase()) + ' ';
  const w = String(t).split(/\s+/).length, sub = (x.match(LVL_SUB[lang]) || []).length, hard = LVL_HARD[lang].test(x) ? 1 : 0;
  const sc = w + 3 * sub + 3 * hard;
  return sc <= 8 ? 1 : sc <= 13 ? 2 : 3;
}
function tokens(s){ return unpunct(s).split(/\s+/).filter(Boolean); }

/* ---------- Satzbank ---------- */
let BANK = { sv:[], es:[] };
// Position der Lücke im Zielsatz: nur ganze Wörter. Eine reine Zeichensuche fände „en“ zuerst in „Pienso“
// und „es“ in „fiesta“; dann stünde die Lücke im falschen Wort.
function gapPos(target, gap){
  if (!gap) return -1;
  const L = 'A-Za-zÀ-ÖØ-öø-ÿ', re = new RegExp(`(?<![${L}])${gap.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![${L}])`);
  const m = re.exec(target);
  return m ? m.index : target.indexOf(gap);
}
// Kombinationen von Alternativen: Jede Alternative ist eine Änderung am Zielsatz, als Wortbereiche, die nach der längsten
// gemeinsamen Folge abweichen. Alternativen mit höchstens zwei geänderten Stellen, deren Bereiche sich nicht berühren
// (auch nicht angrenzen), gelten auch zusammen: „lyfta frågan på mötet“ und „ta upp frågan under mötet“ ergeben
// „lyfta frågan under mötet“. Was eine Alternative zusammen ändert, bleibt zusammen (la sesión … tensa).
const altKey = perWord(w => punctKey(w.toLowerCase()));
// Bereiche [a0, a1) in A, ersetzt durch [b0, b1) aus B (A, B: Schlüssel der Wörter). Gleicher Anfang und gleiches Ende
// gehören immer zur längsten gemeinsamen Folge; gerechnet wird nur die Mitte.
function altEdits(A, B){
  let p = 0, q = 0;
  while (p < A.length && p < B.length && A[p] === B[p]) p++;
  while (q < A.length - p && q < B.length - p && A[A.length - 1 - q] === B[B.length - 1 - q]) q++;
  const n = A.length - q, m = B.length - q, w = m - p + 1;
  const L = new Uint16Array((n - p + 1) * w), at = (i, j) => (i - p) * w + (j - p);
  for (let i = n - 1; i >= p; i--) for (let j = m - 1; j >= p; j--) L[at(i, j)] = A[i] === B[j] ? L[at(i + 1, j + 1)] + 1 : Math.max(L[at(i + 1, j)], L[at(i, j + 1)]);
  const out = [];
  let i = p, j = p, cur = null;
  while (i < n || j < m) {
    if (i < n && j < m && A[i] === B[j]) { if (cur) { out.push(Object.assign(cur, { a1:i, b1:j })); cur = null; } i++; j++; continue; }
    if (!cur) cur = { a0:i, b0:j };
    if (j < m && (i === n || L[at(i, j + 1)] >= L[at(i + 1, j)])) j++; else i++;
  }
  if (cur) out.push(Object.assign(cur, { a1:i, b1:j }));
  return out;
}
const caseFirst = (w, up) => { const p = wordParts(w); return /^\p{L}/u.test(p.core) ? p.pre + (up ? p.core[0].toUpperCase() : p.core[0].toLowerCase()) + p.core.slice(1) + p.post : w; };
function altCombos(target, alts){
  if (alts.length < 2) return [];
  const T = target.split(/\s+/), TK = T.map(altKey), all = [target].concat(alts);
  const eds = alts.map(a => { const b = a.split(/\s+/), e = altEdits(TK, b.map(altKey)); return e.length && e.length <= 2 ? { b, e } : null; }).filter(Boolean);
  if (eds.length < 2) return [];
  const touch = (x, y) => x.e.some(r => y.e.some(s => !(r.a1 < s.a0 || s.a1 < r.a0)));
  // Satzzeichen und Großschreibung: Ein Wort, das in seiner Fassung einen Satz begann (am Anfang oder nach ? . !) und jetzt
  // mitten im Satz steht, wird klein, außer es steht irgendwo mitten im Satz groß (Namen). Nach ? . ! groß.
  const word = (ws, k) => ({ w:ws[k], start:k === 0, sent:k === 0 || endsSentence(ws[k - 1]), last:k === ws.length - 1 });
  let inner = null;
  const innerCap = w => (inner || (inner = new Set(all.flatMap(s => { const ws = s.split(/\s+/); return ws.filter((x, k) => k && !endsSentence(ws[k - 1]) && /^\p{Lu}/u.test(wordCore(x))); }).map(altKey)))).has(altKey(w));
  const trail = w => wordParts(w).post, bare = w => { const p = wordParts(w); return p.pre + p.core; };
  const lead = w => w.slice(0, w.length - w.replace(new RegExp(`^${rxSet(P_INV)}+`), '').length);
  const open = lead(T[0]), close = trail(T[T.length - 1]).replace(new RegExp(`^${rxSet(P_PAUSE)}+`), '');
  const out = [];
  const make = set => {
    const words = T.map((w, k) => word(T, k));
    set.flatMap(x => x.e.map(r => ({ r, b:x.b }))).sort((p, q) => q.r.a0 - p.r.a0).forEach(({ r, b }) => {
      // Das Wort vor der Änderung trägt die Satzzeichen der Alternative (år, i Göteborg → år i Göteborg,)
      if (r.a0 > 0 && r.b0 > 0) Object.assign(words[r.a0 - 1], { w:bare(words[r.a0 - 1].w) + trail(b[r.b0 - 1]), last:r.b0 === b.length });
      words.splice(r.a0, r.a1 - r.a0, ...b.slice(r.b0, r.b1).map((w, k) => word(b, r.b0 + k)));
    });
    const ws = [];
    words.forEach((x, k) => {
      let w = x.w;
      if (x.start) w = w.slice(lead(w).length);
      if (x.last) w = bare(w);
      ws.push(k === 0 ? open + caseFirst(w, true) : endsSentence(ws[k - 1]) ? caseFirst(w, true) : x.sent && !innerCap(w) ? caseFirst(w, false) : w);
    });
    ws[ws.length - 1] = bare(ws[ws.length - 1]) + close;
    return ws.join(' ');
  };
  // alle Gruppen aus mindestens zwei Alternativen, die sich paarweise nicht berühren
  const grow = (set, from) => {
    for (let k = from; k < eds.length; k++) {
      if (set.some(x => touch(x, eds[k]))) continue;
      const next = set.concat([eds[k]]);
      if (next.length >= 2) out.push(make(next));
      grow(next, k + 1);
    }
  };
  grow([], 0);
  return out;
}
// Subjuntivo auf -se wie auf -ra: lloviese wie lloviera. Erkannt werden nur Formen, die esPastSubjForms aus einem Verb
// des Wörterbuchs bildet: nicht ahora, para, era. Die Formen auf -ra aller Verben einmal je Wörterbuch.
let RA_FORMS = null, RA_RUN = null;
function raRun(){ void GLOSS.es; if (!RA_RUN || RA_RUN.g !== GLOSS) RA_RUN = { g:GLOSS, ...inSteps(raSteps) }; return RA_RUN; }
function esRaForms(){ if (!RA_FORMS || RA_FORMS.g !== GLOSS) raRun().all(); return RA_FORMS.set; }
function* raSteps(){
  glossForms();
  const set = new Set(); let n = 0;
  // Nomen auf -ar und -er stehen mit Artikel im Wörterbuch (das Paar, el par): Aus par würde sonst para
  const verbs = new Set();
  for (const [k, e] of Object.entries(GLOSS.es)) {
    if (!(++n % 200)) yield;
    if (!e.l && /^(der|die|das) /.test(e.de)) continue;
    const x = (e.l || k).replace(/(ar|er|ir)se$/, '$1'); if (/^[a-zñ]+(ar|er|ir)$/.test(x)) verbs.add(x);
  }
  for (const inf of verbs) { if (!(++n % 20)) yield; esPastSubjForms(inf).slice(0, 6).forEach(f => set.add(f)); }
  RA_FORMS = { g:GLOSS, set };
}
function esSeForm(w){
  const m = /^([^\p{L}]*)(\p{L}+?)ra(s|mos|is|n)?([^\p{L}]*)$/u.exec(w);
  if (!m || !esRaForms().has(deacc((m[2] + 'ra' + (m[3] || '')).toLowerCase()))) return '';
  return m[1] + m[2] + 'se' + (m[3] || '') + m[4];
}
// „fuera“ heißt auch draußen (fuera hace frío, cenar fuera, fuera de la nevera). Verb ist es nur in einem Nebensatz mit si, que, aunque …
// und nicht vor einem Verb (que fuera hace un frío helador). Bis 26.12.24 entstand „fuese hace frío“, je Satz von Hand ausgeschlossen
const esOutside = (ws, k) => wordCore(ws[k]).toLowerCase() === 'fuera' && (!/(?:^|\s)(?:si|que|aunque|ojalá|cuando|como|quizás?)\s(?:[^,;.:]*\s)?$/i.test(ws.slice(0, k).join(' ') + ' ') || /^(?:hac|est|llue|llov|hay|había)/i.test(ws[k + 1] || ''));
function esSeVariants(s){
  const ws = s.split(/\s+/), at = ws.map((w, k) => (esSeForm(w) && !esOutside(ws, k) ? k : -1)).filter(k => k >= 0), out = [];
  for (let mask = 1; mask < 1 << Math.min(at.length, 3); mask++) out.push(ws.map((w, k) => (at.indexOf(k) >= 0 && mask & (1 << at.indexOf(k)) ? esSeForm(w) : w)).join(' '));
  return out;
}
// Spanisch: Nebensatz und Zeitangabe vorn oder hinten (seit 24.137.0). „Si no lloviera, saldríamos a pasear.“ gilt auch als
// „Saldríamos a pasear si no lloviera.“, „Se quedó ciego después del accidente.“ auch als „Después del accidente, se quedó ciego.“
// Nur mit Wörtern, die einen Nebensatz oder eine Angabe sicher beginnen, nur in Sätzen ohne Frage, Ausruf und weitere Pausen;
// der Vergleich übergeht Satzzeichen, das Komma also auch. Nicht: indirekte Frage (No sé si viene), Hervorhebung (Fue entonces
// cuando …), de vez en cuando, en cuanto a, mientras tanto, como si; Diskursmarker vorn (sin embargo, por eso, en cambio).
const ES_SUB = ['si', 'cuando', 'aunque', 'mientras', 'en cuanto', 'hasta que', 'desde que', 'antes de que', 'después de que', 'ya que', 'puesto que',
  'siempre que', 'cada vez que', 'a menos que', 'por mucho que', 'por más que', 'aun si', 'incluso si', 'aun cuando', 'incluso cuando'].map(x => x.split(' '));
const ES_TIME_ADV = ['ayer', 'hoy', 'mañana', 'anoche', 'anteayer', 'ahora', 'finalmente', 'últimamente', 'de repente', 'de pronto',
  'al final', 'al principio', 'por fin', 'a veces', 'de niño', 'de niña', 'de pequeño', 'de pequeña', 'de joven'].map(x => x.split(' '));
const ES_TIME_N = new Set(['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'sábados', 'domingo', 'domingos', 'día', 'días', 'semana',
  'semanas', 'mes', 'meses', 'año', 'años', 'verano', 'invierno', 'otoño', 'primavera', 'noche', 'noches', 'mañana', 'mañanas', 'tarde', 'tardes',
  'mediodía', 'fin']);
const ES_TIME_DET = new Set(['el', 'la', 'los', 'las', 'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'aquel', 'aquella', 'cada']);
const ES_DET = new Set(['el', 'la', 'los', 'las', 'mi', 'tu', 'su', 'mis', 'tus', 'sus', 'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'un',
  'una', 'nuestro', 'nuestra', 'nuestros', 'nuestras']);
const ES_FRONT_PREP = new Set(['tras', 'durante', 'con', 'en', 'a', 'por', 'sin', 'para', 'según', 'desde', 'gracias', 'pese', 'debido']);
const ES_FRONT_NOT = ['sin embargo', 'por eso', 'por lo tanto', 'por tanto', 'por un lado', 'por otro lado', 'por una parte', 'por otra parte',
  'en fin', 'en cambio', 'en resumen', 'en primer lugar', 'en segundo lugar', 'a ver', 'a lo mejor', 'con todo', 'desde luego', 'por lo visto',
  'es decir', 'o sea', 'en mi vida', 'en la vida', 'en toda mi vida', 'en tu vida', 'en su vida', 'antes de que se me olvide'].map(x => x.split(' '));
// Satzglieder verbunden mit y, pero, o: Eine Angabe vorn gilt oft nur für das erste (La semana pasada perdí … y esta mañana …)
const ES_COORD = new Set(['y', 'e', 'pero', 'o', 'u', 'ni', 'sino']);
// Steht im übrigen Teil ein Nebensatz, gehört die Angabe vielleicht zu ihm (Lucía ha dado la presentación que preparó la semana pasada)
const ES_EMBED = new Set(['que', 'donde', 'quien', 'quienes', 'cuyo', 'cuya', 'cuyos', 'cuyas', 'cual', 'cuales', 'cuando', 'si', 'porque', 'aunque', 'mientras', 'ojalá']);
// Vor dem Nebensatz: gehört mit nach vorn (justo cuando, incluso si); vor antes und después auch poco, mucho (poco después de la boda)
const ES_SUB_LEAD = new Set(['justo', 'solo', 'sólo', 'incluso', 'aun', 'precisamente']);
const ES_TIME_LEAD = new Set(['justo', 'poco', 'mucho', 'inmediatamente']);
// Davor eine Dauer (poco tiempo después, dos días antes): Wo sie beginnt, ist unsicher, darum keine Umstellung
const ES_SPAN = new Set(['tiempo', 'rato', 'minutos', 'horas', 'días', 'semanas', 'meses', 'años', 'momento', 'instante']);
// Zweite Zeitangabe im Rest: Die verschobene käme neben sie (… después de cuarenta años en la empresa la semana pasada)
const ES_TIME_IN = new Set(['después', 'luego', 'antes', 'tras', 'durante', 'desde', 'hasta', 'ayer', 'hoy', 'anoche', 'mañana', 'pasado', 'pasada']);
// „hace“ mit Zeitspanne (vor drei Monaten), auch „desde hace“ (seit Wochen), seit 24.145.0: hace tres meses, hace un rato, hace
// más de diez años, hace ya dos años, hace un par de semanas, hace años, hace poco, hace mucho tiempo. Nicht: Hace tres años que …
// (Hauptsatz mit que), hace frío, hace buen tiempo (Wetter: kein Zahlwort davor).
const ES_HACE_Q = new Set(['un', 'una', 'unos', 'unas', 'medio', 'media', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
  'once', 'doce', 'quince', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'cien', 'mil', 'varios', 'varias', 'muchos', 'muchas', 'pocos', 'pocas',
  'algunos', 'algunas', 'bastantes', 'tantos', 'tantas']);
const ES_HACE_U = new Set(['segundo', 'segundos', 'minuto', 'minutos', 'hora', 'horas', 'día', 'días', 'semana', 'semanas', 'mes', 'meses', 'año',
  'años', 'siglo', 'siglos', 'década', 'décadas', 'rato', 'momento', 'instante', 'tiempo']);
const ES_HACE_BARE = new Set(['minutos', 'horas', 'días', 'semanas', 'meses', 'años', 'siglos', 'tiempo']);
// Länge der Angabe ab k (bei „hace“ oder „desde“), sonst 0; bare: nur „hace poco“, „hace mucho“ (dahinter könnte ein Nomen stehen: hace mucho frío)
function esHace(low, k){
  let i = k;
  if (low[i] === 'desde') i++;
  if (low[i] !== 'hace') return 0;
  i++;
  if (low[i] === 'ya') i++;
  if (/^(casi|apenas|solo|sólo)$/.test(low[i])) i++;
  else if (/^(más|menos)$/.test(low[i]) && low[i + 1] === 'de') i += 2;
  const q = low[i];
  if (q === 'poco' || q === 'mucho') { i++; if (low[i] === 'tiempo') i++; }
  else if (ES_HACE_Q.has(q) || /^\d+$/.test(q || '')) {
    i++;
    if (low[i] === 'par' && low[i + 1] === 'de') i += 2;
    if (!ES_HACE_U.has(low[i])) return 0;
    i++;
  } else if (ES_HACE_BARE.has(q)) i++;
  else return 0;
  return low[i] === 'que' ? 0 : i - k;
}
const esHaceBare = (low, k, len) => /^(poco|mucho)$/.test(low[k + len - 1]);
// Vor si: indirekte Frage; vor cuando: Hervorhebung oder feste Wendung
const ES_SI_ASK = new Set(['saber', 'preguntar', 'preguntarse', 'ver', 'decidir', 'comprobar', 'dudar', 'depender', 'importar', 'averiguar',
  'mirar', 'decir', 'recordar', 'acordarse', 'olvidar', 'notar', 'consultar', 'confirmar', 'entender', 'pensar', 'imaginar', 'imaginarse']);
const ES_SI_NOT = new Set(['como', 'por', 'que', 'claro', 'seguro', 'sí', 'qué']);
// mañana am Ende nur als „morgen“, nicht „por la mañana“, „pasado mañana“
const ES_MANANA_NOT = new Set(['la', 'por', 'de', 'esta', 'cada', 'una', 'toda', 'pasado', 'en', 'media']);
const ES_CUANDO_NOT = new Set(['en', 'de', 'que', 'entonces', 'ahí', 'allí', 'ahora', 'así', 'es', 'fue', 'era', 'será', 'sido', 'hasta', 'desde']);
// Wort am Anfang des Hauptsatzes nach einer Angabe ohne Komma: Pronomen, Begleiter, Verneinung, Satzadverb oder ein Verb
const ES_MAIN_START = new Set(['me', 'te', 'se', 'nos', 'os', 'lo', 'la', 'los', 'las', 'le', 'les', 'no', 'ya', 'nunca', 'siempre', 'también',
  'tampoco', 'todavía', 'aún', 'jamás', 'yo', 'tú', 'él', 'ella', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'usted',
  'ustedes', ...ES_DET]);
function esVerbForm(w){
  const e = lookupWord('es', w);
  if (!e) return false;
  const l = e.l || w, le = GLOSS.es[l] || GLOSS.es[l + 'se'];
  return !!le && esVerbEntry(GLOSS.es[l] ? l : l + 'se', le.de);
}
const esInfinitive = w => /(ar|er|ir|ír)(me|te|se|nos|os|lo|la|los|las|le|les)?$/.test(w) && esVerbForm(w);
// Gebeugtes Verb (nicht Infinitiv, Gerundium, Partizip): Dann ist ein Stück vor dem Komma ein Satz, keine Angabe
const esFinite = w => esVerbForm(w) && !esInfinitive(w) && !/(ndo|ado|ido|ada|ida|ados|idos|adas|idas)$/.test(w);
function esReorder(s, keepCap){
  const W = s.trim().split(/\s+/), n = W.length;
  if (n < 4) return [];
  const P = W.map(wordParts), low = P.map(p => p.core.toLowerCase());
  // Nur ein Aussagesatz: am Ende höchstens ein Punkt, innen nur Kommas
  if (P.some(p => p.pre) || !['', '.'].includes(P[n - 1].post) || P.slice(0, -1).some(p => p.post && !/^,$/.test(p.post))) return [];
  const commas = P.slice(0, -1).map((p, k) => (p.post ? k : -1)).filter(k => k >= 0);
  const starts = (k, list) => list.find(x => x.every((w, i) => low[k + i] === w));
  const cap = (w, up) => (up || !keepCap(w) ? caseFirst(w, up) : w);
  const join = (front, back, comma) => {
    const f = front.map(w => wordParts(w).core), b = back.map(w => wordParts(w).core);
    f[0] = cap(f[0], true); b[0] = cap(b[0], false);
    return `${f.join(' ')}${comma ? ',' : ''} ${b.join(' ')}${P[n - 1].post}`;
  };
  const out = [];
  // Der Teil, der stehen bleibt: ohne y, pero …, ohne eigenen Nebensatz (auch nicht „es que …“), nicht mit „como“ am Anfang
  // „más o menos“, „una y otra vez“ und Zahlen (treinta y cinco) verbinden keine Sätze
  const coord = k => ES_COORD.has(low[k]) && !(low[k - 1] === 'más' && low[k + 1] === 'menos') && !(low[k + 1] === 'otra' && low[k + 2] === 'vez')
    && !/^(veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa)$/.test(low[k - 1] || '');
  const rest = (a, b) => low.slice(a, b).some((w, i) => coord(a + i) || ES_EMBED.has(w)) || /^como$/.test(low[a]);
  // Angabe oder Nebensatz vorn → hinten. Mit Komma: bis zum Komma; ohne: nur feste Formen (Zeitangabe, Präposition mit Begleiter)
  const frontLen = () => {
    // mientras más …, más …: je …, desto … bleibt in dieser Folge
    if (starts(0, ES_FRONT_NOT) || (low[0] === 'mientras' && /^(más|menos)$/.test(low[1]))) return 0;
    const sub = starts(0, ES_SUB), adv = starts(0, ES_TIME_ADV);
    if (commas.length === 1) {
      const c = commas[0] + 1;
      // hace tres meses, …: „hace“ ist ein Verb, darum eigens; die Angabe muss bis zum Komma reichen
      if (esHace(low, 0) === c) return n - c >= 2 && !rest(c, n) ? c : 0;
      const phrase = adv || (low[0] === 'al' && esInfinitive(low[1])) || ES_FRONT_PREP.has(low[0]) || (ES_TIME_DET.has(low[0]) && ES_TIME_N.has(low[1]))
        || (/^(después|antes)$/.test(low[0]) && /^(de|del)$/.test(low[1]));
      // Nach einem Begleiter ist ein Wort ein Nomen, auch wenn es wie ein Verb aussieht (el cierre, un cambio)
      const ok = sub || (phrase && !low.slice(0, c).some((w, k) => esFinite(w) && !(ES_DET.has(low[k - 1]) || /^(del|al)$/.test(low[k - 1] || ''))));
      return ok && n - c >= 2 && !rest(c, n) ? c : 0;
    }
    if (commas.length) return 0;
    let c = 0;
    const h = esHace(low, 0);
    if (h) {
      // hace poco, hace mucho: nur vor Pronomen, Begleiter, Verneinung (Hace poco me mudé, nicht Hace mucho frío hoy)
      if (esHaceBare(low, 0, h) && !ES_MAIN_START.has(low[h])) return 0;
      c = h;
    } else if (adv) c = adv.length;
    else if (ES_TIME_DET.has(low[0]) && ES_TIME_N.has(low[1])) c = /^(pasado|pasada|siguiente|anterior)$/.test(low[2]) ? 3 : low[2] === 'que' && low[3] === 'viene' ? 4 : 2;
    else if (/^(después|antes)$/.test(low[0]) && low[1] === 'del') c = 3;
    else if (/^(después|antes)$/.test(low[0]) && low[1] === 'de') c = ES_DET.has(low[2]) ? 4 : esInfinitive(low[2]) ? 3 : 0;
    else if (/^(tras|durante|en|con|desde|sin)$/.test(low[0]) && ES_DET.has(low[1])) c = 3;
    else if (low[0] === 'a' && low[1] === 'los' && low[3] === 'años') c = 4;
    return c && n - c >= 2 && (ES_MAIN_START.has(low[c]) || esVerbForm(low[c])) && !rest(c, n) && !low.slice(c).some(x => ES_TIME_IN.has(x)) ? c : 0;
  };
  const f = frontLen();
  if (f) out.push(join(W.slice(f), W.slice(0, f), false));
  // Nebensatz oder Zeitangabe hinten → vorn, mit Komma. Ein Komma darf nur direkt vor dem Nebensatz stehen (Llegó a ser ministro, aunque …)
  const sc = commas.length === 1 && starts(commas[0] + 1, ES_SUB) && low.slice(0, commas[0] + 1).some(esFinite) ? commas[0] + 1 : 0;
  if (!commas.length || sc) {
    let k = -1, lead = null, time = false, hz = false;
    // Hauptsatz aus einem Wort nur, wenn es ein Verb ist (Leía cuando sonó el teléfono)
    for (let i = sc || (esFinite(low[0]) ? 1 : 2); i < n && k < 0 && (!sc || i === sc); i++) {
      const sub = i < n - 1 && starts(i, ES_SUB);
      lead = /^(después|antes)$/.test(low[i]) ? ES_TIME_LEAD : sub ? ES_SUB_LEAD : null;
      time = !sub;
      if (sub) {
        const w = low[i], prev = low[i - 1];
        const ask = low.slice(0, i).some(x => ES_SI_ASK.has(x) || ES_SI_ASK.has((lookupWord('es', x) || {}).l || x));
        if (sub.length === 1 && w === 'si' && (ES_SI_NOT.has(prev) || ask || (prev === 'ver' && low[i - 2] === 'a'))) continue;
        if (sub.length === 1 && w === 'cuando' && ES_CUANDO_NOT.has(prev)) continue;
        if (w === 'mientras' && /^(tanto|más|menos)$/.test(low[i + 1])) continue;
        if (w === 'en' && /^(a|al)$/.test(low[i + 2])) continue;
        k = i;
      } else if (sc) continue;
      else if (i === n - 1) { if (/^(ayer|hoy|anoche|anteayer)$/.test(low[i]) || (low[i] === 'mañana' && !ES_MANANA_NOT.has(low[i - 1]))) k = i; }
      // hace … am Ende; nicht nach einem Objektpronomen oder no (lo hace poco = er macht es selten)
      else if (esHace(low, i) && i + esHace(low, i) === n && !(low[i] === 'hace' && /^(lo|la|los|las|le|les|me|te|se|nos|os|no|desde)$/.test(low[i - 1]))) { k = i; hz = true; }
      else if (low[i] === 'al' && esInfinitive(low[i + 1])) k = i;
      else if (/^(después|antes)$/.test(low[i]) && /^(de|del)$/.test(low[i + 1]) && n - i <= 6) k = i;
      else if (/^(tras|durante)$/.test(low[i]) && ES_DET.has(low[i + 1]) && n - i <= 5) k = i;
      else if (low[i] === 'a' && low[i + 1] === 'los' && low[i + 3] === 'años' && i + 4 === n) k = i;
      // Nicht im Vergleich: tantos incendios como este verano
      else if (/^(este|esta|cada)$/.test(low[i]) && low[i - 1] !== 'como' && ES_TIME_N.has(low[i + 1]) && i + 2 === n) k = i;
      else if (ES_TIME_DET.has(low[i]) && ES_TIME_N.has(low[i + 1]) && /^(pasado|pasada|siguiente|anterior)$/.test(low[i + 2]) && i + 3 === n) k = i;
    }
    // Zeitangabe nach einem Infinitiv gehört zu ihm (Sería mejor ir mañana): bleibt hinten; „hace …“ liegt zurück und gehört
    // zum gebeugten Verb (Dejé de fumar hace un año)
    if (k >= 1 && time && !hz && esInfinitive(low[k - 1])) k = -1;
    if (k === n - 1 && /^(ayer|hoy|anoche|anteayer|mañana)$/.test(low[k]) && n >= 3) { if (!rest(0, k) && !low.slice(0, k).some(x => ES_TIME_IN.has(x))) out.push(join(W.slice(k), W.slice(0, k), false)); }
    else if (k >= 1) {
      if (ES_SPAN.has(low[k - 1])) k = -1;
      else if (lead && !sc && lead.has(low[k - 1]) && k >= 3) k--;
      // sobre todo cuando …, y cuando …: gehört zum Satz davor
      if (k >= 1 && !/^(y|pero|o|que|todo)$/.test(low[k - 1]) && !rest(0, k) && !(time && low.slice(0, k).some(x => ES_TIME_IN.has(x)))) out.push(join(W.slice(k), W.slice(0, k), true));
    }
  }
  return out;
}
// Raster (seit 27.1.11): Gelten „p x“, „p y“ und „q x“, gilt auch „q y“ (Me cuesta cada vez más madrugar; Cada vez me cuesta más madrugar /
// levantarme temprano → Me cuesta cada vez más levantarme temprano). altCombos sieht das nicht, wenn die Änderungen aneinanderstoßen.
// Damit kein Unsinn entsteht: Die Nahtstelle kommt so in einer geltenden Fassung vor, kein Wort öfter als in allen Fassungen, und
// was in jeder steht, fehlt nicht.
function altGrid(target, alts){
  if (alts.length < 2) return [];
  const own = [target].concat(alts).map(s => s.split(/\s+/)), K = own.map(w => w.map(altKey)), heads = new Map(), tails = new Map(), ids = new Map(), out = [];
  // Anfänge und Enden als Nummern statt als Text (seit 27.1.14): gleicher Anfang, gleiche Nummer
  const no = k => { let v = ids.get(k); if (!v) ids.set(k, v = ids.size + 1); return v; };
  K.forEach((ks, r) => { const n = ks.length, X = new Array(n); let p = 0;
    for (let i = n - 1, x = 0; i > 0; i--) X[i] = x = no(`${ks[i]}>${x}`);
    for (let i = 1; i < n; i++) {
      p = no(`${p}<${ks[i - 1]}`);
      const x = X[i]; let P = heads.get(p), T = tails.get(x);
      if (!P) heads.set(p, P = { r, i, tails:new Map() }); P.tails.set(x, r);
      if (!T) tails.set(x, T = new Set()); T.add(p);
    } });
  // Erst wenn es etwas zu prüfen gibt: welche Wörter an einer Naht stehen dürfen, wie oft jedes vorkommt, welche nie fehlen
  const seen = new Set(), count = ks => ks.reduce((c, k) => { c[k] = (c[k] || 0) + 1; return c; }, {}); let R = null;
  const rules = () => { const seam = new Map(), most = {}, N = K.map(count);
    K.forEach((ks, r) => { for (let i = 1; i < ks.length; i++) { const at = ks[i - 1] + ' ' + ks[i]; if (!seam.has(at)) seam.set(at, []); seam.get(at).push(wordParts(own[r][i - 1]).post); } });
    N.forEach(c => Object.keys(c).forEach(k => { most[k] = Math.max(most[k] || 0, c[k]); }));
    return { seam, most, must:Object.keys(N[0]).filter(k => N.every(c => c[k])) }; };
  heads.forEach((P, p) => { if (P.tails.size < 2) return; P.tails.forEach((rx, x) => tails.get(x).forEach(q => { if (q === p) return; const Q = heads.get(q); P.tails.forEach((ry, y) => {
    const y0 = K[ry][P.i]; if (y0 === K[rx][P.i] || Q.tails.has(y)) return;
    if (!R) R = rules();
    const qk = K[Q.r].slice(0, Q.i), ks = qk.concat(K[ry].slice(P.i)), full = ks.join(' '), at = R.seam.get(qk[qk.length - 1] + ' ' + y0);
    if (seen.has(full) || !at) return;
    seen.add(full);
    const qw = own[Q.r].slice(0, Q.i), w = own[ry].slice(P.i);
    if (endsSentence(qw[qw.length - 1]) !== endsSentence(own[P.r][P.i - 1])) return;
    const c = count(ks); if (Object.keys(c).some(k => c[k] > R.most[k]) || R.must.some(k => !c[k])) return;
    // Das Satzzeichen am Ende kommt vom Anfang: Er sagt, ob es eine Frage ist
    // An der Naht bleibt das Zeichen vom Anfang, wenn es dort in einer Fassung steht, sonst gilt deren (… tierras, nicht desprendimiento, de)
    const z = wordParts(w[w.length - 1]), n = wordParts(qw[qw.length - 1]), end = own[Q.r];
    out.push([...qw.slice(0, -1), n.pre + n.core + (at.includes(n.post) ? n.post : at[0]), ...w.slice(0, -1), z.pre + z.core + wordParts(end[end.length - 1]).post].join(' '));
  }); })); });
  return out;
}
// Erzeugte Fassungen eines Satzes: Kombinationen und Raster, dann -se zu jeder Fassung mit -ra. Ohne Doppelte, ohne „nicht:“,
// ohne Fassungen, die Formen beider Normen mischen (he perdido … salí).
const ES_RA = /\p{L}ra(s|mos|is|n)?(?!\p{L})/u;
function altsMade(lang, target, alts, not, marks){
  const se = s => (lang === 'es' && ES_RA.test(s) ? esSeVariants(s) : []);
  const own = [target].concat(alts), combos = altCombos(target, alts).concat(altGrid(target, alts)), ownSe = own.map(se);
  if (!combos.length && !ownSe.some(x => x.length) && lang !== 'es') return [];
  const key = s => norm(s, lang), seen = new Set(own.map(key)), bad = new Set(not.map(key)), out = [];
  const add = s => {
    const k = key(s), t = ' ' + k + ' ';
    if (seen.has(k) || bad.has(k)) return;
    if (new Set(Object.keys(marks).filter(f => t.includes(' ' + f + ' ')).map(f => marks[f])).size > 1) return;
    seen.add(k); out.push(s);
  };
  combos.forEach(add);
  const fromCombos = out.slice();
  ownSe.forEach(x => x.forEach(add));
  fromCombos.forEach(s => se(s).forEach(add));
  // Spanisch: jede Fassung auch mit Nebensatz oder Zeitangabe auf der anderen Seite; groß bleibt, was mitten im Satz groß steht (Namen)
  if (lang === 'es') {
    const all = own.concat(out), capSeen = new Set(all.flatMap(x => x.split(/\s+/).slice(1).filter(w => /^\p{Lu}/u.test(wordCore(w))).map(wordCore)));
    const keepCap = w => capSeen.has(wordCore(w)) || !lookupWord('es', wordCore(w).toLowerCase());
    all.forEach(x => esReorder(x, keepCap).forEach(add));
  }
  return out;
}
// Alternativen eines Satzes: eigene und erzeugte; Lückenfüllungen, die sich aus den Fassungen ergeben (gleicher Anfang und
// gleiches Ende wie der Zielsatz, also auch lloviese aus der Fassung auf -se)
function altsFill(lang, target, gaps, own, not, marks){
  const made = altsMade(lang, target, own, not, marks), alts = own.concat(made), gapAlts = gaps.slice();
  if (gapAlts[0]) {
    const pos = gapPos(target, gapAlts[0]);
    const pre = target.slice(0, pos), post = target.slice(pos + gapAlts[0].length);
    alts.forEach(a => { if (pos >= 0 && a.startsWith(pre) && a.endsWith(post) && a.length > pre.length + post.length) { const fill = a.slice(pre.length, a.length - post.length).trim(); if (fill && !gapAlts.includes(fill)) gapAlts.push(fill); } });
  }
  return { alts, gapAlts, made };
}
// Die Sätze der App entstehen einmal je Start; danach kommen nur die eigenen und die aus dem Nachschub neu dazu (seit 27.1.14)
const BANK_APP = { sv:null, es:null };
function bankApp(lang){
  const out = [];
  TRAPS[lang].forEach(tr => {
    const raw = CONTENT[lang][tr.id];
    if (!raw) return;
    raw.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
      const p = line.split('|').map(x => x.trim());
      if (p.length < 2) return;
      const [de, target, gap = '', hint = '', alts = '', level = '', note = ''] = p;
      // Niveau: angegeben in der sechsten Spalte (A2, B1, B2), sonst geschätzt
      // Norm (Perfecto/Indefinido): „ES:he perdido/LA:perdí“ in der Lücke. ES gilt nur für Spanien, LA nur für Lateinamerika,
      // eine Form ohne Zeichen für beide. Ein Satz mit solchen Formen fragt bei jeder Aufgabe eine der beiden Normen ab (exNorm).
      const marks = {};
      const gaps = gap ? gap.split('/').map(x => x.trim()).filter(Boolean).map(x => { const m = /^(ES|LA):\s*(.+)$/.exec(x); if (!m) return x; marks[norm(m[2], lang)] = m[1].toLowerCase(); return m[2]; }) : [];
      // Alternativen; „nicht:“ davor heißt: Diese erzeugte Fassung ist falsch (siehe altsMade). „falsch:“ davor: ein typischer Fehler,
      // der nur in der Lücke abweicht (wörtlich übersetztes Verb: göra ett beslut); daraus wird „Fehler finden“ (bankSpotsWrong, Feste Verbindungen und Relativsätze)
      const own = [], tags = { nicht:[], falsch:[], fast:[], sinn:[], still:[] };
      if (alts) alts.split(';;').forEach(x => { x = x.trim(); if (!x) return; const k = x.indexOf(':'), T = k > 0 && Object.hasOwn(tags, x.slice(0, k)) ? tags[x.slice(0, k)] : null; if (T) T.push(x.slice(k + 1).trimStart()); else own.push(x); });
      // „fast:“ davor: grammatisch möglich, aber nicht, was man hier sagt; gilt als fast richtig, dahinter „= Grund“
      const soft = tags.fast.map(x => { const k = x.indexOf(' = '); return [x.slice(0, k).trim(), x.slice(k + 3).trim()]; });
      // „sinn:“ davor: die Lesart eines Teils, wo der deutsche Satz mehrere zulässt (viel los: viele Leute, viel zu tun); steht unter „Auch richtig“. „still:“ davor: ein Teil, der gilt,
      // dort aber nicht als Muster erscheint (selten, steif oder eine Spur daneben)
      const sense = tags.sinn.map(x => x.split(' = ').map(y => y.trim()));
      // Alternativen samt erzeugten Fassungen und Lückenfüllungen erst beim ersten Zugriff: Beim Start braucht sie kaum ein Satz
      let got = null;
      const fill = () => got || (got = altsFill(lang, target, gaps, own, tags.nicht, marks));
      out.push({ id:lang + ':' + hash(target), lang, trap:tr.id, kind:tr.kind === 'order' ? 'order' : 'form', de, target, gap:gaps[0] || '', hint, not:tags.nicht, wrong:tags.falsch, soft, sense, mute:tags.still, lvl:{ A2:1, B1:2, B2:3 }[level] || estLevel(lang, target), note, norms:Object.keys(marks).length ? marks : null,
        get alts(){ return fill().alts; }, get gapAlts(){ return fill().gapAlts; }, get made(){ return fill().made; } });
    });
  });
  return out;
}
function buildBank(){
  BANK = { sv:[], es:[] };
  ['sv', 'es'].forEach(lang => {
    BANK[lang] = (BANK_APP[lang] || (BANK_APP[lang] = bankApp(lang))).slice();
    (DB.own[lang] || []).forEach(o => BANK[lang].push({ id:o.id, lang, trap:'eigene', kind:'order', de:o.de, target:o.target, gap:'', gapAlts:[], hint:'', alts:[], own:true, lvl:estLevel(lang, o.target) }));
    (DB.tat[lang] || []).forEach(o => BANK[lang].push({ id:o.id, lang, trap:o.trap, kind:'order', de:o.de, target:o.target, gap:'', gapAlts:[], hint:'', alts:[], own:o.trap === 'eigene' && !o.auto, tat:o, lvl:estLevel(lang, o.target) }));
  });
}
// Verzeichnis der Satzbank (seit 27.1.14): Satz je Kennung, und je Thema und Stufe die Sätze der App. Entsteht neu, wenn die Satzbank
// wächst (eigene Sätze, Nachschub); vorher suchte jeder Aufruf alle 1 800 Sätze durch
const bankDir = { sv:null, es:null };
function bankIdx(lang){
  const B = BANK[lang], x = bankDir[lang];
  if (x && x.b === B && x.n === B.length) return x;
  const ids = new Map(), groups = new Map();
  B.forEach(i => { if (!ids.has(i.id)) ids.set(i.id, i); if (i.own || i.tat || !i.trap) return; const g = groups.get(i.trap) || new Map(), l = itemLvl(i); if (!groups.has(i.trap)) groups.set(i.trap, g); if (!g.has(l)) g.set(l, []); g.get(l).push(i); });
  return (bankDir[lang] = { b:B, n:B.length, ids, groups });
}
const itemById = id => bankIdx('sv').ids.get(id) || bankIdx('es').ids.get(id) || talItem(id) || dlgItem(id);
function trapMeta(lang, id){
  if (id === 'eigene') return { id, label:'Gesammelte Sätze', kind:'order', short:'', rule:'' };
  return TRAPS[lang].find(t => t.id === id);
}

// Versionsnummer, setzt tools/build.js aus package.json ein
const APP_VERSION = '@VERSION@';
/* ---------- Speicher ---------- */
const KEY = 'tagwerk-offline-v1';
const freshDB = () => ({ v:3, settings:{ size:'normal', lang:'sv', refill:true }, used:{}, tatFetch:{}, st:{}, own:{ sv:[], es:[] }, tat:{ sv:[], es:[] }, log:{}, done:{}, gen:{}, run:null, stairBase:{ sv:1, es:1 } });
/** @type {Daten} */
let DB = freshDB();
function load(){
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) adoptDB(JSON.parse(raw));
  } catch (e) {
    // Unlesbaren Stand zur Seite legen, bevor ein späteres Speichern ihn überschreibt
    try { const raw = localStorage.getItem(KEY); if (raw) localStorage.setItem(KEY + '-unlesbar', raw); } catch (e2) {}
    note('Gespeicherte Daten ließen sich nicht lesen. Spiel ein Backup ein, falls du eines hast.', 'warn');
  }
}
// Gespeicherten Stand oder Backup übernehmen, auch aus alten Versionen: fehlende Teile ergänzen, alte Einstellungen und
// Wiederholungsdaten umrechnen. Gleiche Regeln für den Start und fürs Einspielen eines Backups.
function adoptDB(d){
  DB = Object.assign(freshDB(), d);
  DB.settings = Object.assign(freshDB().settings, d.settings || {});
  if (!d.settings || !d.settings.size) DB.settings.size = d.settings && d.settings.newPerDay === 3 ? 'kurz' : d.settings && d.settings.newPerDay === 10 ? 'lang' : 'normal';
  DB.own = Object.assign({ sv:[], es:[] }, d.own || {});
  DB.tat = Object.assign({ sv:[], es:[] }, d.tat || {});
  migrateStates();
  migrateTopics();
  // Konnektoren und Präpositionen fragen seit 26.12.41 ohne sichtbare Auswahl. Die alten Treffer (27 von 29) kamen vom Ausschließen und
  // sagen über die neue Aufgabe nichts: „sitzt“ zählt von vorn (o: seitdem gezählt).
  ['verbind_sv', 'verbind_es', 'prep_sv', 'prep_es'].forEach(g => { const x = DB.gen[g]; if (x && !x.o) { delete x.recent; x.o = 1; } });
  // Leiter-Basis (seit 24.173.0): Stände ohne sie haben ihre Leitern relativ zur alten Niveau-Einstellung gespeichert; die wird
  // einmal festgeschrieben, damit die Einstellung (jetzt nur noch die Zielsprache der Aufgaben) die Leitern nicht mehr verschiebt.
  if (!d.stairBase || typeof d.stairBase !== 'object') DB.stairBase = { sv:NIV_RUNG[tlPref('sv')] ?? 1, es:NIV_RUNG[tlPref('es')] ?? 1 };
  // Vorschlag zum Niveau (24.135.0 bis 24.172): entfallen
  delete DB.nivS;
}
// Themen-Etappen bis 24.63.0: Anfangswert (tbase) entfällt, die Blöcke entstehen aus dem Fehlerprotokoll. Ältere Etappen
// bleiben; der Vergleich beginnt für ihr Thema beim letzten vollen Block, damit dieselbe Verbesserung nicht zweimal kommt.
function migrateTopics(){
  delete DB.tbase;
  if (DB.tblk) return;
  DB.tblk = blocksFromTlog(DB.tlog);
  (Array.isArray(DB.etap) ? DB.etap : []).forEach(e => { if (e.i == null) { const x = DB.tblk[e.l] && DB.tblk[e.l][e.k]; e.i = x ? Math.max(0, x.b.length - 1) : 0; } });
}
function migrateStates(){
  const old = [0, 1, 2, 4, 8, 16, 32, 64];
  Object.values(DB.st).forEach(st => {
    if (st.s != null) return;
    const ivl = old[Math.min(st.lv || 0, 7)] || 1;
    st.s = Math.max(0.5, ivl); st.d = Math.min(10, Math.max(1, 5 + 0.5 * ((st.bad || 0) - (st.ok || 0))));
    st.ivl = ivl; st.last = addDays(st.due || today(), -ivl); st.reps = st.ok || 0; st.lapses = st.bad || 0;
  });
}
// Backup: genau das gespeicherte Objekt, lesbar über alle Versionen hinweg
const backupName = () => `tagwerk-backup-${today()}.json`;
const backupText = () => JSON.stringify(DB, null, 1);
function backupFile(){
  const name = backupName(), text = backupText();
  try { return new File([text], name, { type:'application/json' }); } catch (e) { return null; }
}
function canShareBackup(){
  try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files:[new File(['{}'], 'tagwerk.json', { type:'application/json' })] })); } catch (e) { return false; }
}
function parseBackup(text){
  try {
    const d = JSON.parse(String(text).replace(/^\uFEFF/, '').trim());
    if (!d || typeof d !== 'object' || Array.isArray(d) || !d.st || typeof d.st !== 'object') return null;
    return d;
  } catch (e) { return null; }
}
// Ein Backup aus einer älteren Version: gespeicherte falsche Antworten gleich gegen die Alternativen dieser Version prüfen
function applyBackup(d){ adoptDB(d); buildBank(); applyNachtrag(); rejudgeStored(true); syncRestAll(); flushSave(); runsFromDB(); }
// Nach Einspielen oder Rückgängig: Ein offenes Tagwerk kommt aus dem neuen Stand, nicht aus dem Arbeitsspeicher von vorher
// (sonst ginge „Fortsetzen“ ins alte Tagwerk, und das nächste Speichern schriebe es über das eingespielte).
// Nach Einspielen oder Rückgängig: offene Runden aus dem neuen Stand und die Sprache des Tages wie beim Start
// (sonst zeigte „Heute“ bis zum Neustart die vorher gewählte Sprache, ein offenes Tagwerk der anderen fehlte dort)
function runsFromDB(){ S.run = null; S.dailyRun = null; S.end = null; restoreRun(); S.lang = dayLang(); }
function backupSummary(){
  const n = Object.keys(DB.st || {}).length, days = Object.keys(DB.log || {}).length;
  return `${n === 1 ? '1 Satz' : `${n} Sätze`}, ${days === 1 ? '1 Übungstag' : `${days} Übungstage`}`;
}
let saveTimer = null;
// Speicherbedarf in Zeichen (≈ Byte): eigener Lernstand, Aufgehobenes der App (kept, part_reset.js) und alles andere unter derselben Adresse.
// Firefox erlaubt pro Adresse etwa 5 MB localStorage, alle Seiten unter caionnew.github.io teilen sich das.
const STORE = { own:0, kept:0, other:0, limit:5 * 1024 * 1024, persisted:null };
function measureStore(){
  let own = 0, kept = 0, other = 0;
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), n = k.length + (localStorage.getItem(k) || '').length; if (k === KEY) own = n; else if (k.startsWith(KEY)) kept += n; else other += n; } } catch (e) {}
  STORE.own = own; STORE.kept = kept; STORE.other = other;
}
const storeUsed = () => STORE.own + STORE.kept + STORE.other;
const STORE_WARN = 3 * 1024 * 1024;
function save(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const json = JSON.stringify(DB); STORE.own = json.length;
    try { localStorage.setItem(KEY, json); }
    catch (e) { note('Speichern ist fehlgeschlagen. Exportier zur Sicherheit ein Backup unter Einstellungen.', 'warn'); render(); }
  }, 150);
}
// Sofort speichern, wenn die App in den Hintergrund geht oder geschlossen wird (Android beendet Apps oft ohne Vorwarnung)
function flushSave(){ clearTimeout(saveTimer); try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
// Tagesstand je Sprache (für den Verlauf): geübt, gefestigt, verankert (seit 24.106.0), geschätzt abrufbar
function snapshot(){
  const t = today(), snap = {};
  ['sv', 'es'].forEach(l => {
    let n = 0, m = 0, k = 0, a = 0;
    BANK[l].forEach(i => { const st = stOf(i.id); if (!st) return; n++; if ((st.ivl || 0) >= MATURE) m++; if ((st.ivl || 0) >= ANCHORED) a++; k += FSRS.retrievability(st, t); });
    if (n) { snap[l] = { n, m, k:Math.round(k) }; if (a) snap[l].a = a; }
    // Bestand am Tagesende auch im Tagesprotokoll: daraus entstehen die Etappen „gefestigt“ und „verankert“ (seit 24.63).
    // Das Protokoll bleibt 400 Tage, Tagesstände werden nach 120 Tagen ausgedünnt; so behalten Etappen ihr genaues Datum.
    const x = DB.log[t] && DB.log[t][l];
    if (n && x && typeof x === 'object') { x.mc = m; if (a) x.ac = a; else delete x.ac; }
  });
  snapshotExtra(snap);
  DB.snap = DB.snap || {};
  if (Object.keys(snap).length) { DB.snap[t] = snap; save(); }
}
// Beantwortet, aber noch nicht „Weiter“: Die Rückmeldung kommt mit (cur), damit „Fortsetzen“ auch nach einem Neustart der App dort
// weitermacht, statt dieselbe Aufgabe noch einmal zu stellen. Gezählt wird weiter erst bei „Weiter“ („Meine ist auch richtig“ bleibt).
function persistRun(){
  const r = S.run;
  if (r && r.kind === 'daily') {
    const c = r.cur, done = c && c.state === 'done' ? Object.assign({}, c, { enter:false, intro:false }) : undefined;
    // Eine laufende Prüfung mit LanguageTool nicht: Nach einem Neustart käme die Antwort nie an
    if (done && done.lt === 'loading') delete done.lt;
    DB.run = r.finished ? null : { date:today(), lang:r.lang, queue:r.queue, idx:r.idx, ok:r.ok, bad:r.bad, wayBefore:r.wayBefore, wayV:WAY_V, est0:r.est0, clear0:r.clear0, res:r.res, secs:r.secs, combo:r.combo, best:r.best, quiet:!!r.quiet, cur:done };
  }
  save();
}
function dayLog(d, lang){ const x = DB.log[d] && DB.log[d][lang]; return typeof x === 'number' ? { n:x } : (x || {}); }
// Zahlen und kleine Reihen von Zahlen (lg, seit 26.12.9) gleich zusammenzählen
const logSum = (a, b) => (Array.isArray(b) ? b.map((v, i) => ((a && a[i]) || 0) + v) : (a || 0) + b);
function logDay(lang, f){
  const d = today();
  DB.log[d] = DB.log[d] || {};
  const x = dayLog(d, lang);
  Object.keys(f).forEach(k => { x[k] = logSum(x[k], f[k]); });
  DB.log[d][lang] = x;
  pruneLog();
}
// Das Protokoll behält 400 Tage. Was herausfällt, bleibt als Monatssumme erhalten (DB.logArch.m, je Sprache Aufgaben,
// Sekunden, neue und gefestigte Sätze, dazu die Übungstage), die Etappen bis dahin stehen vorher in DB.way. So behalten
// „Dein Weg“, die Gesamtzahlen und „Jahr für Jahr“ nach mehr als einem Jahr ihren Anfang. Seit 24.141.0 auch die Zahlen zum Behalten
// (Wiederholungen, gewusst, gefestigt, frei übersetzt, erwartet), damit sie nach Jahren noch je Monat vorliegen.
// Seit 27.1.6 je Sprache auch die Minuten je Tag (q: zwei Zeichen zur Basis 36 je Tag, höchstens 1295): „Minuten je Tag“ im Rückblick und die
// Tageskarte kennen sie weiter, rund 1,5 KB im Jahr.
const qPut = (q, i, v) => { const s = (q || '').padEnd(62, '0'); return s.slice(0, i * 2) + Math.min(1295, v).toString(36).padStart(2, '0') + s.slice(i * 2 + 2); };
const qGet = (q, i) => (q ? parseInt(q.slice(i * 2, i * 2 + 2), 36) || 0 : 0);
const qSum = q => (q ? q.match(/../g).reduce((a, x) => a + parseInt(x, 36), 0) : 0);
// Sekunden eines Tages je Sprache, auch aus den Monatssummen (dort auf Minuten gerundet)
function daySecs(ds, l){
  if (DB.log[ds]) return dayLog(ds, l).secs || 0;
  const M = DB.logArch && DB.logArch.m && DB.logArch.m[ds.slice(0, 7)];
  return M && M[l] ? qGet(M[l].q, Number(ds.slice(8)) - 1) * 60 : 0;
}
const ARCH_KEYS = ['n', 'secs', 'fresh', 'mat', 'rev', 'revOk', 'revM', 'revMOk', 'revR', 'revF', 'revFOk', 'revFR', 'revMR', 'lg'];
function pruneLog(){
  const keys = Object.keys(DB.log).sort();
  if (keys.length <= 400) return;
  persistWay();
  const A = DB.logArch = DB.logArch || { m:{} };
  while (keys.length > 400) {
    const k = keys.shift(), M = A.m[k.slice(0, 7)] = A.m[k.slice(0, 7)] || { days:0 };
    const sv = dayPracticed(k, 'sv'), es = dayPracticed(k, 'es');
    if (sv || es) {
      M.days++; if (!A.first || k < A.first) A.first = k;
      // Seit 24.143.0 je Tag die Sprache (Zeichen 1 bis 31: 0, s, e, b): Kalender und Dein Weg kennen den Tag weiter
      const i = Number(k.slice(8)) - 1, p = (M.p || '').padEnd(31, '0');
      M.p = p.slice(0, i) + (sv && es ? 'b' : sv ? 's' : 'e') + p.slice(i + 1);
    }
    ['sv', 'es'].forEach(l => { const x = dayLog(k, l); if (!x.n && !x.secs) return; const a = M[l] = M[l] || {}; ARCH_KEYS.forEach(f => { if (x[f]) a[f] = logSum(a[f], x[f]); }); if (x.secs >= 30) a.q = qPut(a.q, Number(k.slice(8)) - 1, Math.round(x.secs / 60)); });
    delete DB.log[k];
  }
}
// Summe eines Feldes über die herausgefallenen Monate (l: Sprache oder beide), optional nur ein Jahr
function archSum(f, l, year){
  const m = (DB.logArch && DB.logArch.m) || {};
  return Object.keys(m).filter(k => !year || k.startsWith(year)).reduce((a, k) => a + (f === 'days' ? m[k].days || 0 : (l ? [l] : ['sv', 'es']).reduce((b, x) => b + ((m[k][x] && m[k][x][f]) || 0), 0)), 0);
}
const logAct = (lang, n) => logDay(lang, { n:n || 1 });
const dayDiff = (a, b) => Math.round((+new Date(a.slice(0, 4), a.slice(5, 7) - 1, a.slice(8, 10)) - +new Date(b.slice(0, 4), b.slice(5, 7) - 1, b.slice(8, 10))) / 86400000);
// Serie: Ein Tag zählt, wenn ein Tagwerk erledigt wurde. Ein ausgelassener Tag pro 7 Tage unterbricht sie nicht.
// Ein ausgelassener Tag ist ein Pausetag, wenn die Serie läuft, am Tag danach ein Tagwerk folgt (oder er gestern war) und der
// letzte Pausetag mindestens 7 Tage zurückliegt; sonst endet die Serie. Dieselbe Regel für Anzeige, „Dein Weg“ und Jahresbilanz.
// onDone(tag, serie) für jeden Tag mit Tagwerk, onFree(tag) für jeden Pausetag. Rückgabe: Serie am Ende.
function streakWalk(from, to, onDone, onFree){
  const t = today(); let cur = 0, lastFree = null;
  for (let x = from; x <= to; x = addDays(x, 1)) {
    if (DB.done[x]) { cur++; if (onDone) onDone(x, cur); continue; }
    if (x === t) break;
    const nx = addDays(x, 1);
    if (cur > 0 && (DB.done[nx] || nx === t) && (!lastFree || dayDiff(x, lastFree) >= 7)) { lastFree = x; if (onFree) onFree(x); }
    else { cur = 0; lastFree = null; }
  }
  return cur;
}
function streakData(){
  const days = Object.keys(DB.done).filter(x => DB.done[x]).sort(), free = new Set();
  if (!days.length) return { current:0, longest:0, free };
  let best = 0;
  const current = streakWalk(days[0], today(), (x, c) => { best = Math.max(best, c); }, x => free.add(x));
  return { current, longest:best, free };
}
const streak = () => streakData().current;
function sumLog(lang, days, key){ let n = 0; for (let k = 0; k < days; k++) n += dayLog(addDays(today(), -k), lang)[key] || 0; return n; }
function mondayOf(ds){ const [y, m, d] = ds.split('-').map(Number); const dt = new Date(y, m - 1, d); const wd = (dt.getDay() + 6) % 7; return addDays(ds, -wd); }
const MATURE = 21, ANCHORED = 365;
const matureCount = lang => BANK[lang].filter(i => { const s = stOf(i.id); return s && (s.ivl || 0) >= MATURE; }).length;
const anchoredCount = lang => BANK[lang].filter(i => { const s = stOf(i.id); return s && (s.ivl || 0) >= ANCHORED; }).length;
// Etappen: eine Schwellenliste je Art, dieselbe für Rundenende, Fortschritt und „Dein Weg“ (bis 24.62 hatten Rundenende und
// „Dein Weg“ verschiedene). Am Anfang dicht, später in größeren Schritten, ohne Ende.
function milestoneList(upTo){
  const out = [10, 25, 50, 100, 150, 200, 300, 400, 500, 750, 1000];
  for (let m = 1500; m <= Math.max(upTo, 1500) + 500; m += 500) out.push(m);
  return out;
}
const nextMilestone = n => milestoneList(n).find(m => m > n);
const prevMilestone = n => [0].concat(milestoneList(n)).filter(m => m <= n).pop();
// Tage in Folge: bis ein Jahr fest, danach alle 100 Tage und jedes volle Jahr
function streakList(upTo){
  const out = [7, 14, 30, 50, 100, 150, 200, 250, 300, 365];
  for (let n = 366; n <= upTo + 400; n++) if (n % 100 === 0 || n % 365 === 0) out.push(n);
  return out;
}
// Verankerte Sätze (Abstand ab einem Jahr): der erste zählt schon
function anchoredList(upTo){
  const out = [1, 10, 25, 50, 100, 250, 500, 1000];
  for (let m = 1500; m <= Math.max(upTo, 1500) + 500; m += 500) out.push(m);
  return out;
}
const knownEstimate = lang => BANK[lang].reduce((a, i) => a + FSRS.retrievability(stOf(i.id), today()), 0);

/* ---------- Zustand ---------- */
/** @type {Zustand} */
const S = { lang:'sv', view:'home', run:null, dailyRun:null, notice:null, armed:null, shadow:null, write:null, own:null, tat:null };
function note(text, kind){ S.notice = text ? { text, kind:kind || 'ok' } : null; }
const size = () => SIZES[DB.settings.size] || SIZES.normal;

function stOf(id){ return DB.st[id]; }
// Nach der letzten Lücke (der zweiten richtigen Antwort) kommt die erste freie Übersetzung am nächsten Tag, nicht nach dem
// Abstand, den FSRS aus den Lücken errechnet (rund zwei Wochen; seit 24.132.0, Simulation in docs/RESEARCH.md und tools/erstfrei.js).
const FREE_AFTER = 2;
function stage(item){
  const st = stOf(item.id);
  if (st && (st.reps || 0) >= freeAfter(st)) return 'free';
  return item.kind === 'order' ? 'tiles' : 'cloze';
}
// Wörtliches Bild einer festen Wendung aus der Erklärung („(wörtlich: nicht die ganze Welt)“). Beim ersten Kontakt ist es der
// Hinweis zur Lücke: Eine Wendung, deren Bild im Deutschen fehlt, lässt sich sonst nur raten (Ende der Welt → hela världen).
const literalOf = item => { const m = item && item.note && /\(wörtlich: ([^()]+)\)/.exec(item.note); return m ? m[1].trim() : ''; };
// Herkunft einer Wendung („(Herkunft: …)“ am Ende der Erklärung), nur wo sie belegt ist. Sie steht als eigene Zeile unter der
// Lösung: beim ersten Kontakt auch bei richtiger Antwort, danach bei falscher. noteOf ist die Erklärung ohne diesen Teil.
const originOf = item => { const m = item && item.note && /\(Herkunft: ([^()]+)\)/.exec(item.note); return m ? m[1].trim() : ''; };
const noteOf = item => (item && item.note ? item.note.replace(/\s*\(Herkunft: [^()]+\)/, '').trim() : '');
// Sprache des Tages: beim ersten Start des Tages die Sprache, die es nötiger hat (fällige Wiederholungen im Verhältnis
// zur Tagwerk-Länge, dazu Tage seit dem letzten Üben). Bleibt für den Tag fest; ein Wechsel von Hand gilt bis morgen.
// Tagwerk je Sprache: DB.doneLang[datum][sprache]. Die Serie zählt weiter je Tag (DB.done), egal in welcher Sprache.
// Ältere Tage ohne Angabe: Sprache aus dem Tagesprotokoll (die mit den meisten Aufgaben).
// Ein Tag zählt als geübt, wenn Aufgaben gelöst oder mindestens eine halbe Minute gelernt wurde (Lesetext, Hörrunde): wie die
// Lernminuten, die unter 30 s „<1“ zeigen. Bis 24.118 zählten nur Aufgaben, ein gelesener Text hieß „Noch nicht geübt“.
// Ältere Tage als 400 (nicht mehr im Protokoll): aus den Zeichen je Tag in logArch (seit 24.143.0), für früher gefasste Monate
// aus dem Tagwerk (DB.done). Bis 24.142 galten sie als nicht geübt: Nach drei Jahren stand im Kalender „400 von 1091 Tagen geübt“.
const dayPracticed = (ds, l) => { if (DB.log[ds]) { const x = dayLog(ds, l); return (x.n || 0) > 0 || (x.secs || 0) >= 30; } return archPracticed(ds, l); };
function archPracticed(ds, l){
  const M = DB.logArch && DB.logArch.m && DB.logArch.m[ds.slice(0, 7)]; if (!M) return false;
  if (M.p) { const c = M.p[Number(ds.slice(8)) - 1]; return c === 'b' || c === (l === 'sv' ? 's' : 'e'); }
  return !!(DB.done && DB.done[ds]) && doneIn(ds, l);
}
// Nur noch in den Monatssummen: kein Eintrag im Protokoll, aber geübt
const archDay = ds => !DB.log[ds] && (archPracticed(ds, 'sv') || archPracticed(ds, 'es'));
function doneIn(ds, l){
  const x = DB.doneLang && DB.doneLang[ds];
  if (x) return !!x[l];
  if (!DB.done || !DB.done[ds]) return false;
  const a = dayLog(ds, 'sv').n || 0, b = dayLog(ds, 'es').n || 0;
  return (a >= b ? 'sv' : 'es') === l;
}
function tagwerkCount(l, from, to){ return Object.keys(DB.done || {}).filter(d => DB.done[d] && (!from || d >= from) && (!to || d <= to) && doneIn(d, l)).length; }
function activeLangs(){ return ['sv', 'es'].filter(l => BANK[l].some(i => stOf(i.id)) || Object.keys(DB.log || {}).some(d => dayPracticed(d, l))); }
function langNeed(l){
  const t = today(), due = dueItems(l).length, cap = Math.max(1, size().maxRev);
  const last = Object.keys(DB.log || {}).filter(d => d < t && (dayLog(d, l).n || 0) > 0).sort().pop();
  const since = last ? dayDiff(t, last) : 7;
  return { due, since, score:Math.min(due, cap) / cap + 0.6 * Math.min(since, 7) };
}
function dayLang(){
  const t = today(); DB.dayLang = DB.dayLang || {};
  if ((DB.settings.langMode || 'auto') !== 'auto') return DB.settings.lang || 'sv';
  if (DB.dayLang.d === t && DB.dayLang.l) return DB.dayLang.l;
  const act = activeLangs();
  let l = act.length === 1 ? act[0] : !act.length ? (DB.settings.lang || 'sv') : null;
  if (!l) { const a = langNeed('sv'), b = langNeed('es'); l = a.score === b.score ? (DB.dayLang.l === 'sv' ? 'es' : 'sv') : a.score > b.score ? 'sv' : 'es'; }
  DB.dayLang = { d:t, l };
  return l;
}
function dueItems(lang){
  const t = today();
  return BANK[lang].filter(i => { const s = stOf(i.id); return s && !s.rest && s.due <= t; }).sort((a, b) => stOf(a.id).due.localeCompare(stOf(b.id).due));
}
// Leiter je Thema (seit 24.133.0): Auf welcher Stufe neue Sätze eines Themas kommen. Vier Sprossen: A2, B1 und B2 mit je zwei
// Lücken, oben B2 mit nur einer Lücke und danach frei. Gemessen wird an zwei Stellen, immer an einem Satz auf der Stufe der Sprosse
// (stairStep): beim ersten Kontakt (Lücke oder Kacheln, gewertet wie das Thema) und seit 24.173.0 beim ersten freien Versuch.
// Ein Fehler eine Sprosse tiefer, drei Treffer in Folge eine höher. Diese Staircase-Regel (Levitt 1971) pendelt sich bei p³ = ½
// ein, also bei etwa 79 % richtig (docs/RESEARCH.md). Gespeichert wird je Thema der Abstand o zur Basis der Sprache und die Treffer
// in Folge k (DB.stair). Die Basis (DB.stairBase) stand bis 24.172 im Niveau der Einstellungen; seit 24.173.0 ist sie fest, und die
// Einstellung sagt nur noch, wie viel der Aufgabe in der Zielsprache steht. Themen ohne Messung beginnen beim Stand der gemessenen
// (stairPool), Themen klar über Schnitt eine Sprosse tiefer. Bis 24.132: Fortgeschritten B2 und B1 zuerst, A2 nur in Themen klar
// über Schnitt (weakTraps, levelOrder).
const RUNGS = [{ lvl:1, cloze:2 }, { lvl:2, cloze:2 }, { lvl:3, cloze:2 }, { lvl:3, cloze:1 }], RUNG_TOP = RUNGS.length - 1, STAIR_UP = 3;
const NIV_RUNG = { grund:0, mittel:1, fort:2 };
const stairBase = lang => { const b = DB.stairBase && DB.stairBase[lang]; return Number.isInteger(b) && b >= 0 && b <= RUNG_TOP ? b : NIV_RUNG[tlPref(lang)] ?? 1; };
const itemLvl = i => (i.own || i.tat ? 2 : i.lvl || 1);
const LVL_LABEL = { 1:'A2', 2:'B1', 3:'B2' };
// Stufen, die ein Thema an neuen Sätzen noch hat; fehlt die Stufe einer Sprosse, gilt die nächste vorhandene, bei gleichem Abstand
// die leichtere (partikel hat kein B1: dort heißt die Sprosse B1 A2). So bleibt die Leiter in Bewegung, wenn eine Stufe aufgebraucht
// ist (viele Themen haben nur 1 bis 5 B1-Sätze). Ein Satz im ersten Kontakt ist hier noch neu: Sein Lernstand entsteht erst danach.
function topicLvls(lang){
  const v = {}; bankIdx(lang).groups.forEach((g, trap) => g.forEach((L, lvl) => { if (L.some(i => !stOf(i.id))) (v[trap] = v[trap] || new Set()).add(lvl); }));
  return v;
}
const nearestLvl = (have, want) => (!have || !have.size ? want : [...have].sort((a, b) => Math.abs(a - want) - Math.abs(b - want) || a - b)[0]);
// Sprosse und Stufe je Thema einer Sprache, auf einmal (clearSet nur einmal je Aufruf)
// Start für Themen ohne Messung (seit 24.173.0): das Mittel der gemessenen Sprossen derselben Sprache, zur Basis hin gezogen, als
// zählte die Basis wie drei gemessene Themen (partielles Pooling). Bei Gleichstand die leichtere Sprosse. Ohne Messung die Basis.
const STAIR_POOL = 3;
function stairPool(lang){
  const base = stairBase(lang), T = (DB.stair && DB.stair[lang]) || {};
  const rs = TRAPS[lang].filter(t => T[t.id] && Number.isFinite(T[t.id].o)).map(t => Math.min(RUNG_TOP, Math.max(0, base + T[t.id].o)));
  if (!rs.length) return base;
  const x = (rs.reduce((a, r) => a + r, 0) + STAIR_POOL * base) / (rs.length + STAIR_POOL);
  return Math.min(RUNG_TOP, Math.max(0, Math.round(x - 0.01)));
}
function stairFor(lang){
  const base = stairBase(lang), T = (DB.stair && DB.stair[lang]) || {}, have = topicLvls(lang), out = {}, pool = stairPool(lang);
  const clear = pool > 0 && typeof topicModel === 'function' ? clearSet(lang) : new Set();
  TRAPS[lang].forEach(t => {
    const x = T[t.id], r = Math.min(RUNG_TOP, Math.max(0, x && Number.isFinite(x.o) ? base + x.o : pool - (clear.has(t.id) ? 1 : 0)));
    out[t.id] = { r, lvl:nearestLvl(have[t.id], RUNGS[r].lvl), measured:!!x };
  });
  return out;
}
// Gemessene Stufe einer Sprache (seit 24.173.0, statt der Einstellung): Mittel der Stufen, auf denen neue Sätze ihrer Themen kommen,
// als „grund“ (um A2), „mittel“ (um B1) oder „fort“ (um B2). Danach richten sich Lesetexte und Länge der Sätze von Tatoeba.
function measuredNiv(lang){
  const sx = stairFor(lang), ids = TRAPS[lang].map(t => t.id).filter(id => sx[id] && bankIdx(lang).groups.has(id));
  if (!ids.length) return 'mittel';
  const m = ids.reduce((a, id) => a + RUNGS[sx[id].r].lvl, 0) / ids.length;
  return m >= 2.5 ? 'fort' : m >= 1.5 ? 'mittel' : 'grund';
}
function stairStep(lang, item, ok){
  if (!item || item.own || item.tat || !item.trap) return;
  const x0 = stairFor(lang)[item.trap];
  // Ein Satz einer anderen Stufe (auf der Sprosse war keiner mehr übrig) sagt nichts über die Sprosse
  if (!x0 || itemLvl(item) !== x0.lvl) return;
  const r = x0.r, base = stairBase(lang), L = DB.stair = DB.stair && typeof DB.stair === 'object' ? DB.stair : {}, T = L[lang] = L[lang] || {};
  const x = T[item.trap] = T[item.trap] || { o:r - base, k:0 };
  // Auf der obersten Sprosse die letzten zehn Ergebnisse (h, 1 richtig, 0 falsch), seit 26.12.2: daraus topicsDone
  if (r === RUNG_TOP) x.h = (String(x.h || '') + (ok ? '1' : '0')).slice(-DONE_KEEP);
  if (!ok) { x.o = r - base - (r > 0 ? 1 : 0); x.k = 0; }
  else if (++x.k >= STAIR_UP) { x.o = r - base + (r < RUNG_TOP ? 1 : 0); x.k = 0; }
}
// Für neue Sätze erledigt (seit 26.12.2, Frage vom 20.12.: „irgendwann sollte ein Thema erledigt sein“): Das Thema steht auf der
// obersten Sprosse (neue B2-Sätze nach einer Lücke frei), von seinen letzten Messungen dort (mindestens 8, gezählt die letzten 10)
// sind mindestens 80 % richtig, und es liegt nicht klar über dem Schnitt. Dann bringen neue Sätze kaum noch etwas: Die Grammatik
// sitzt auch an Sätzen, die man nie gesehen hat. Neue Sätze des Themas kommen erst, wenn die anderen Themen keine mehr haben
// (pickNew); die Wiederholungen laufen weiter. Misslingt ein Satz auf der Sprosse, rutscht die Leiter eine Sprosse tiefer, und das
// Thema ist wieder offen; ebenso, wenn es bei den Wiederholungen klar über den Schnitt steigt.
const DONE_N = 8, DONE_KEEP = 10, DONE_P = 0.8;
const doneShare = h => { const s = String(h || ''); return s.length ? (s.split('1').length - 1) / s.length : 0; };
function topicsDone(lang){
  const T = (DB.stair && DB.stair[lang]) || {}, sx = stairFor(lang), cl = typeof topicModel === 'function' ? clearSet(lang) : new Set();
  return new Set(TRAPS[lang].filter(t => { const x = T[t.id], h = x && String(x.h || '');
    return !!(h && sx[t.id] && sx[t.id].r === RUNG_TOP && !cl.has(t.id) && h.length >= DONE_N && doneShare(h) >= DONE_P); }).map(t => t.id));
}
// Kommt ein neuer Satz auf der obersten Sprosse, reicht eine Lücke (st.c = 1), danach frei
const freeAfter = st => (st && st.c) || FREE_AFTER;
function topRungFor(lang, id){
  const it = itemById(id), x = it && !it.own && !it.tat && it.trap ? stairFor(lang)[it.trap] : null;
  return !!(x && x.r === RUNG_TOP && itemLvl(it) === x.lvl);
}
// Ruhen (seit 24.135.0): Ein Satz über dem Stand seines Themas, der bei Wiederholungen mindestens zweimal nicht saß und noch nicht
// gefestigt ist (wie hardSentences), kommt nicht mehr dran, solange neue Sätze des Themas auf einer tieferen Stufe kommen (die
// Stufe, die stairFor nennt: hat ein Thema auf der Sprosse keine Sätze mehr, die nächste vorhandene). Er wartet (st.rest: seit
// wann), bis neue Sätze wieder auf seiner Stufe oder darüber kommen, oder bis das Thema keine neuen Sätze mehr hat (dann kann
// die Leiter nicht steigen). Danach beginnt er neu mit Lücken (reps 0; st.rw, damit sein erster freier Versuch nicht als erster zählt)
// und ist am selben Tag fällig. Sonst füllen gerade die Sätze über dem eigenen Stand die Wiederholungen: Der Rückstand nimmt dann
// die neuen Sätze weg, und ohne neue Sätze bleibt die Leiter stehen. Nur Sätze der Satzbank; eigene und Tatoeba-Sätze haben keine Stufe.
const restOk = (it, st, sx, fresh) => !!(it && st && !it.own && !it.tat && it.trap && sx && fresh && (st.lapses || 0) >= 2 && (st.ivl || 0) < MATURE && itemLvl(it) > sx.lvl);
function syncRest(lang){
  const sx = stairFor(lang), fresh = new Set(), t = today(); let n = 0, w = 0;
  BANK[lang].forEach(i => { if (!i.own && !i.tat && i.trap && !stOf(i.id)) fresh.add(i.trap); });
  BANK[lang].forEach(i => {
    const st = stOf(i.id); if (!st) return;
    const on = restOk(i, st, sx[i.trap], fresh.has(i.trap));
    if (on && !st.rest) { st.rest = t; n++; }
    else if (!on && st.rest) {
      delete st.rest; w++;
      if ((st.lapses || 0) >= 2 && (st.ivl || 0) < MATURE) { st.reps = 0; st.rw = 1; st.due = t; delete st.c; delete st.fp; delete st.h; delete st.h0; }
    }
  });
  return { n, w };
}
const syncRestAll = () => ['sv', 'es'].reduce((a, l) => { const x = syncRest(l); return { n:a.n + x.n, w:a.w + x.w }; }, { n:0, w:0 });
const restCount = (lang, trap) => BANK[lang].filter(i => (!trap || i.trap === trap) && stOf(i.id) && stOf(i.id).rest).length;
// Zielsprache der Aufgaben wechseln (seit 24.135.0 je Sprache, bis 24.172 als „Niveau“): ändert nur, wie viel der Aufgabe in der
// Zielsprache steht, keine Leiter. Beim ersten Wechsel bekommt die andere Sprache den bisher gemeinsamen Wert fest, damit sie bleibt.
function setTlPref(lang, v){
  if (!NIVS.includes(v) || tlPref(lang) === v) return false;
  const m = DB.settings.nivL = DB.settings.nivL && typeof DB.settings.nivL === 'object' ? DB.settings.nivL : {};
  ['sv', 'es'].forEach(l => { if (!NIVS.includes(m[l])) m[l] = tlPref(l); });
  m[lang] = v;
  return true;
}
// Schwerpunkt der Woche: ein Thema je Sprache, montags neu gewählt (Reihenfolge siehe focusCandidates)
function focusTrap(lang){
  const mo = mondayOf(today()); DB.focus = DB.focus || {};
  const f = DB.focus[lang];
  if (f && f.week === mo && TRAPS[lang].some(t => t.id === f.trap)) return f.trap;
  const cands = focusCandidates(lang); if (!cands.length) return null;
  DB.focus[lang] = { trap:cands[0], week:mo }; return cands[0];
}
// Reihenfolge der Kandidaten: Themen mit Daten (ab 3 gewichteten Aufgaben) und offenen Sätzen per Thompson-Sampling aus dem
// Fehlermodell, mit der Woche als Startwert; ein Thema steht so oft vorn, wie wahrscheinlich es dein schwächstes ist.
// Danach Themen ohne Daten, nach offenen Sätzen ab Mittelstufe. „Ändern“ nimmt das nächste der Reihe.
function focusCandidates(lang){
  const open = t => BANK[lang].filter(i => i.trap === t && !stOf(i.id) && (i.lvl || 1) >= 2).length;
  const ids = TRAPS[lang].filter(t => t.kind !== 'gen' && BANK[lang].some(i => i.trap === t.id)).map(t => t.id);
  const has = new Set(typeof topicModel === 'function' ? topicModel(lang).topics.filter(x => x.n >= MODEL.MIN_N).map(x => x.id) : []);
  const data = ids.filter(id => has.has(id) && BANK[lang].some(i => i.trap === id && !stOf(i.id)));
  const rest = ids.filter(id => !data.includes(id)).map(id => ({ id, open:open(id) })).sort((a, b) => b.open - a.open).map(x => x.id);
  return (data.length ? thompsonOrder(lang, data, focusSeed(lang, mondayOf(today()))) : []).concat(rest);
}
// Eigene Übung des Schwerpunkts (Satzthema mit Generator), wenn es sie gerade gibt und sie nicht schon sitzt (genDone)
function focusGen(lang){
  const ft = focusTrap(lang), tr = ft && trapMeta(lang, ft);
  return tr && tr.gen && GENS[tr.gen] && GENS[tr.gen].lang === lang && !GENS[tr.gen].form && genOk(tr.gen) && !genDone(tr.gen) ? tr.gen : null;
}
// Aufgaben im Schwerpunkt seit Montag ([Aufgaben, Fehler] aus tlog, wie „Deine Zahlen“) für Heute nach dem Tagwerk
function focusWeek(lang){
  const ft = focusTrap(lang), out = { trap:ft, n:0, k:0 }; if (!ft) return out;
  for (let d = mondayOf(today()); d <= today(); d = addDays(d, 1)) { const x = DB.tlog && DB.tlog[d] && DB.tlog[d][lang] && DB.tlog[d][lang]['p:' + ft]; if (Array.isArray(x)) { out.n += x[0]; out.k += x[1]; } }
  return out;
}
function pickNew(lang, n, onlyTrap){
  // Nach der Sprosse des Themas: erst die passende Stufe, dann die Nachbarstufen (bei gleichem Abstand die leichtere);
  // zwei Stufen daneben erst, wenn sonst nichts mehr da ist
  const stair = stairFor(lang), want = i => (stair[i.trap] ? stair[i.trap].lvl : RUNGS[stairPool(lang)].lvl);
  const dist = i => (i.own || i.tat ? 0 : Math.abs(itemLvl(i) - want(i)));
  let unseen = BANK[lang].filter(i => !stOf(i.id) && (!onlyTrap || i.trap === onlyTrap)).sort((a, b) => dist(a) - dist(b) || itemLvl(a) - itemLvl(b));
  // Schwerpunkt der Woche: bis zu einem Drittel der neuen Sätze aus diesem Thema, vorn eingereiht
  const ft = !onlyTrap && focusTrap(lang);
  let fx = [];
  if (ft) {
    fx = unseen.filter(i => i.trap === ft).slice(0, Math.ceil(n / 3));
    unseen = fx.concat(unseen.filter(i => !fx.includes(i)));
  }
  // Fest dabei: eigene Sätze, von Hand geholte Tatoeba-Sätze und der Schwerpunkt (nur das Drittel, vorher bis zur Hälfte)
  const out = unseen.filter(i => i.own || (i.tat && !i.tat.auto) || fx.includes(i)).slice(0, Math.max(1, Math.ceil(n / 2)));
  const count = {}, now = {}, done = onlyTrap ? new Set() : topicsDone(lang);
  BANK[lang].forEach(i => { if (stOf(i.id)) count[i.trap] = (count[i.trap] || 0) + 1; });
  out.forEach(i => { now[i.trap] = (now[i.trap] || 0) + 1; });
  while (out.length < n) {
    // Erledigte Themen (topicsDone) erst, wenn die übrigen nichts mehr haben
    const all = unseen.filter(i => !out.includes(i)), open = all.filter(i => !done.has(i.trap)), rest = open.length ? open : all;
    if (!rest.length) break;
    const near = rest.filter(i => dist(i) <= 1), pool = near.length ? near : rest;
    // Das Thema mit den wenigsten geübten Sätzen, aber höchstens zwei neue Sätze je Thema, solange andere da sind
    const tps = [...new Set(pool.map(i => i.trap))].sort((a, b) => +((now[a] || 0) >= 2) - +((now[b] || 0) >= 2) || (count[a] || 0) - (count[b] || 0) || Math.random() - 0.5);
    const tr = tps[0], item = pool.find(i => i.trap === tr);
    out.push(item); count[tr] = (count[tr] || 0) + 1; now[tr] = (now[tr] || 0) + 1;
  }
  return out;
}
// avail: Übung gerade möglich (Lesetext-Lücken erst nach einem gelesenen Text)
const genOk = g => !GENS[g].avail || GENS[g].avail();
const genIds = lang => Object.keys(GENS).filter(g => GENS[g].lang === lang && !GENS[g].form && genOk(g));
const formIds = lang => Object.keys(GENS).filter(g => GENS[g].lang === lang && GENS[g].form && genOk(g));
// Übung des Tages (seit 26.12.28 nach Bedarf, vorher stur reihum nach dem Kalendertag; wer die Sprache täglich wechselt, sah bei
// gerader Zahl immer dieselbe Hälfte). Eine Übung sitzt, wenn von ihren letzten 20 Antworten, mindestens 15, 90 % richtig sind: Dann
// kommt sie nur noch zur Kontrolle, 28 Tage nach dem letzten Mal. Die übrigen teilen sich die Tage: Wartezeit mal Bedarf, der Bedarf
// ist die geglättete Fehlerquote (ohne Antworten ein Viertel), und keine kommt öfter als jeden dritten Tag. Rechnung: tools/erledigt.js
// Steht keine Kontrolle an und keine offene bereit, null: Dann hat der Tag keine (seit 26.12.29, planDrills).
const GEN_WIN = 20, GEN_MIN = 15, GEN_SURE = 0.9, GEN_KEEP = 28, GEN_GAP = 3;
// „Genau hinhören“ mit Aufnahmen ist schwerer als mit der Stimme des Geräts (seit 27.1.8): Seine Antworten zählen dafür eigens (rt), sonst gälte
// die Übung als gekonnt und käme nur alle vier Wochen
const genRecent = g => { const x = DB.gen[g] || {}; return (/^pair_/.test(g) && parReady(GENS[g].lang) ? x.rt : x.recent) || []; };
const genLast = g => genRecent(g).slice(-GEN_WIN), genOkN = a => a.reduce((x, y) => x + y, 0);
const genDone = g => { const a = genLast(g); return a.length >= GEN_MIN && genOkN(a) / a.length >= GEN_SURE; };
// Tage seit dem letzten Mal (d, seit 26.12.28); ohne Tag so, als läge es eine Kontrolle zurück
const genWait = g => { const d = (DB.gen[g] || {}).d; return d ? Math.max(0, dayDiff(today(), d)) : GEN_KEEP; };
const genNeed = g => { const a = genLast(g); return (a.length - genOkN(a) + 1) / (a.length + 4); };
function dayGen(lang){
  const ids = genIds(lang), off = ids.length ? Math.floor(Date.now() / 86400000) % ids.length : 0;
  // Gleichstand (am Anfang alle): reihum nach dem Tag
  const g = ids.slice(off).concat(ids.slice(0, off)), top = (list, f) => list.reduce((b, x) => (b == null || f(x) > f(b) ? x : b), null);
  return top(g.filter(x => genDone(x) && genWait(x) >= GEN_KEEP), genWait)
    || top(g.filter(x => !genDone(x) && genWait(x) >= GEN_GAP), x => genWait(x) * genNeed(x));
}
// Zweimal an derselben Stelle falsch übersetzt: diese Stelle als Lücke (part_again.js), danach wieder der ganze Satz
const exFor = item => { const type = stage(item), sp = type === 'free' ? againGap(item) : null; return sp ? { type:'cloze', id:item.id, sp } : { type, id:item.id }; };
// Grammatikthema einer Aufgabe. Eigene und Tatoeba-Sätze haben keins und zählen je für sich.
function taskTopic(ex){
  if (ex.id) { const it = itemById(ex.id); return it && it.trap && it.trap !== 'eigene' ? it.trap : 'eigene:' + ex.id; }
  return (GENS[ex.gen] && GENS[ex.gen].trap) || ex.gen;
}
// Wiederholungen fürs Tagwerk: erst je Thema höchstens ein Viertel der Plätze, damit nicht ein Thema das Tagwerk füllt und man vorher
// weiß, was kommt. Bleiben danach Plätze frei, füllen die übrigen Fälligen sie auf, die am längsten fälligen zuerst (seit 26.12.29;
// vorher erst ab zwei Tagen Verspätung, dann kamen 17 von 20, und 6 warteten). Es wartet also nur, was über der Obergrenze liegt.
// Schwerpunkt der Woche (seit 24.163.0): seine fälligen Sätze zuerst, bis zu einem Drittel der Plätze statt einem Viertel. Er ändert,
// welche Fälligen heute drankommen, nie wie viele.
function pickDue(lang, max){
  const list = dueItems(lang), ft = focusTrap(lang);
  return pickFrom(list, max, i => taskTopic({ id:i.id }), ft && list.some(i => i.trap === ft) ? ft : null);
}
// list: fällige Sätze, nach Fälligkeit sortiert; topicOf: Thema (auch für die Vorschau, reviewPlan, dort ohne Schwerpunkt: Er verschiebt
// nur, welche warten)
function pickFrom(list, max, topicOf, focus){
  const cap = Math.max(3, Math.ceil(max / 4)), capF = Math.max(cap, Math.ceil(max / 3)), n = {}, out = new Set();
  const seq = focus ? list.filter(i => topicOf(i) === focus).concat(list.filter(i => topicOf(i) !== focus)) : list;
  seq.forEach(i => { const k = topicOf(i); if (out.size < max && (k.startsWith('eigene:') || (n[k] || 0) < (k === focus ? capF : cap))) { out.add(i); n[k] = (n[k] || 0) + 1; } });
  list.forEach(i => { if (out.size < max) out.add(i); });
  return [...out];
}
// Wiederholungen der nächsten Tagwerke (seit 24.109.0), ab from für days Tage: Erwartungswert über PLAN_SIMS Läufe mit festem
// Startwert, damit die Säulen beim Neuzeichnen stehen bleiben. Jeder Tag wählt wie pickDue (Obergrenze, je Thema
// zuerst ein Viertel); was nicht drankommt, wartet (wait). Was drankommt, plant FSRS neu: gewusst mit der
// Abrufwahrscheinlichkeit des Tages, sonst falsch (dann meist am nächsten Tag wieder). Erstmals frei und nach einem Fehler gilt
// seit 26.12.9 statt dessen deine Quote der letzten 30 Tage in dieser Lage (planLage): Mit der des Plans (91 statt 60 % beim ersten
// freien Versuch) rechnete die Vorschau den Rückstand zu klein. Dazu jeden Tag die neuen Sätze des
// Tagwerks (newToday, nach dem Rückstand des Tages), beim ersten Mal richtig mit 1 − dein Schnitt; sie kommen nach ein bis
// zwei Tagen wieder. Neue Sätze zählen im Lauf zu keinem Thema: Das Tagwerk nimmt höchstens zwei neue je Thema, die Grenze je Thema liegt bei drei und mehr.
// Angenommen ist ein Tagwerk an jedem Tag. Der erste Tag hängt von keinem Zufall ab: Er ist genau, was das Tagwerk bringt.
const PLAN_SIMS = 64, planMemo = {};
// Anteil richtig je Lage, letzte 30 Tage; unter 20 Antworten null (dann rechnet die Vorschau mit dem Plan)
const PLAN_LAGE_MIN = 20;
function planLage(lang){
  const z = Array.from({ length:30 }, (_, k) => dayLog(addDays(today(), -k), lang).lg).filter(Boolean).reduce((a, b) => logSum(a, b), [0, 0, 0, 0, 0, 0]);
  return { n:z[0] >= PLAN_LAGE_MIN ? z[1] / z[0] : null, e:z[3] >= PLAN_LAGE_MIN ? z[4] / z[3] : null, k:null };
}
function reviewPlan(lang, from, days){
  // Plätze ausgefallener Übungen kommen dazu, gerechnet mit dem Stand von heute (planDrills)
  const sz = size(), max = sz.maxRev + planDrills(lang).free, last = addDays(from, days - 1), M = topicModel(lang);
  const pNew = 1 - (M.mu != null ? M.mu : 0.2), pL = planLage(lang);
  const items = BANK[lang].filter(i => { const s = stOf(i.id); return s && !s.rest && s.due <= last; });
  const unseen = BANK[lang].filter(i => !stOf(i.id)).length;
  // Gleiche Eingaben, gleiches Ergebnis: Fortschritt zeichnet oft neu, ohne dass sich etwas geändert hat
  const sig = [from, days, max, sz.newPer, unseen, pNew.toFixed(4), pL.n, pL.e].join('|') + '|' + items.map(i => { const c = stOf(i.id); return i.id + c.due + c.last + c.s + c.d + (c.reps || 0) + (c.c || ''); }).join();
  if (planMemo[lang] && planMemo[lang].sig === sig) return planMemo[lang].v.map(x => Object.assign({}, x));
  // Tagesnummern ab from (negativ: vorher); FSRS.step rechnet ohne Kalender
  const base = items.map(i => { const c = stOf(i.id); return { k:taskTopic({ id:i.id }), s:c.s, d:c.d, last:c.last ? dayDiff(c.last, from) : null, due:dayDiff(c.due, from), reps:c.reps || 0, fa:freeAfter(c), w:lastWrong(c) }; });
  const rnd = rng32(parseInt(hash(lang + from), 36)), sum = Array.from({ length:days }, () => [0, 0, 0]), topicOf = x => x.k;
  // Wie im Tagwerk: Nach der letzten Lücke kommt die erste freie Übersetzung am nächsten Tag (FREE_AFTER)
  const review = (x, g, d) => { const y = FSRS.step(x.s, x.d, g, x.last == null ? 0 : d - x.last), r0 = x.reps || 0; x.s = y.s; x.d = y.d; x.last = d; x.w = g === 1; x.reps = r0 + (g > 1 ? 1 : 0); const fa = x.fa || FREE_AFTER; x.due = d + (r0 < fa && x.reps >= fa ? 1 : FSRS.interval(y.s)); return x; };
  for (let r = 0; r < PLAN_SIMS; r++) {
    const pool = base.map(x => Object.assign({}, x));
    let fresh = unseen;
    for (let d = 0; d < days; d++) {
      const cand = pool.filter(x => x.due <= d).sort((a, b) => a.due - b.due), pick = pickFrom(cand, max, topicOf);
      sum[d][0] += pick.length; sum[d][1] += cand.length - pick.length;
      pick.forEach(x => { const p = pL[x.w ? 'e' : x.reps === (x.fa || FREE_AFTER) ? 'n' : 'k']; review(x, rnd() < (p != null ? p : x.s && x.last != null ? FSRS.recallP(d - x.last, x.s) : 0) ? 3 : 1, d); });
      const nn = Math.min(newToday(sz.newPer, cand.length - pick.length), fresh); fresh -= nn; sum[d][2] += nn;
      for (let j = 0; j < nn; j++) pool.push(review({ k:`neu:${d}:${j}`, s:null, d:null, last:null, reps:0 }, rnd() < pNew ? 3 : 1, d));
    }
  }
  const dates = Array.from({ length:days }, (_, d) => addDays(from, d));
  // fresh (seit 24.127.0): neue Sätze des Tagwerks; am ersten Tag genau, danach Erwartungswert (sie hängen am Rückstand)
  const v = sum.map(([n, w, f], d) => ({ ds:dates[d], n:Math.round(n / PLAN_SIMS), wait:Math.round(w / PLAN_SIMS), fresh:Math.round(f / PLAN_SIMS), max }));
  planMemo[lang] = { sig, v };
  return v.map(x => Object.assign({}, x));
}
// Reihenfolge im Tagwerk: eine Zufallsreihe, in der das Thema der letzten Aufgabe nur mit halbem Gewicht weiterkommt
// (REPEAT_DAMP, dieselbe Regel wie bei den Fehlerarten von „Fehler finden“). Blöcke werden selten, verboten ist nichts:
// Nach Thema X kann X wieder kommen, man kann es also nicht ausschließen. Zuerst eine Wiederholung zum Einstieg.
function spreadTopics(tasks){
  const rest = tasks.slice(), out = [], topic = new Map(tasks.map(ex => [ex, taskTopic(ex)]));
  let last = null;
  const take = ex => { rest.splice(rest.indexOf(ex), 1); out.push(ex); last = topic.get(ex); };
  const opener = rest.filter(ex => ex.id && stOf(ex.id)), sent = rest.filter(ex => ex.id);
  if (opener.length || sent.length) take(pick(opener.length ? opener : sent));
  while (rest.length) take(pickWeighted(rest, ex => (topic.get(ex) === last ? REPEAT_DAMP : 1)));
  return out;
}
// Neue Sätze nach dem Rückstand (seit 24.110.0): je NEW_PER_WAIT Wiederholungen, die heute nicht ins Tagwerk passen, ein neuer
// Satz weniger, bis keiner. Bei fester Zahl wächst die Last über jede Obergrenze: Ein Satz kommt im ersten halben Jahr gut
// sechsmal wieder, die Last ist Zufluss mal diese Zahl und wächst mit dem Alter der Sätze weiter. So pendeln sich die
// Wiederholungen bei der Obergrenze ein, die neuen je Sprache nach Fehlerquote (Simulation mit echten Daten vom 28.11.:
// Schwedisch 3 bis 4, Spanisch 1 bis 3 am Tag, um 10 wartend). Seit 24.135.0 mindestens einer: Ohne neue Sätze steht die Leiter
// je Thema still (sie misst am ersten Kontakt), und ein Rückstand aus zu schweren Sätzen hielte sich selbst fest.
const NEW_PER_WAIT = 2;
const newToday = (max, wait) => (max > 0 ? Math.max(1, max - Math.ceil(wait / NEW_PER_WAIT)) : 0);
// Übungsform, die dem Diktat Platz macht: die mit den meisten richtigen unter den letzten Antworten (im Dezember die Uhrzeiten, 92 %).
// Jeden fünften Tag die zweitbeste, damit auch die beste wiederkommt. Unter zehn Antworten zählt sie als halb gekonnt.
// Solange ein Teil der Uhrzeiten noch keine zehn Antworten hat (seit 26.12.27: das Datum), macht die Form nur an zwei von vier Tagen Platz (je zwei am Stück, damit es auch bei täglich wechselnder Sprache stimmt);
// sonst käme Neues darin alle fünf Tage dran, weil Uhrzeiten und Zahlen schon sitzen.
function formOut(fx, day){
  const rate = f => { const a = genRecent(f); return a.length >= 10 ? a.reduce((x, y) => x + y, 0) / a.length : 0.5; };
  // Bei gleicher Quote weicht, was am kürzesten her ist (fx kommt nach Wartezeit)
  const rank = fx.slice().reverse().sort((a, b) => rate(b) - rate(a));
  return rank[(day % 5 === 0 || (timeYoung(rank[0]) && day % 4 > 1)) && rank.length > 1 ? 1 : 0];
}
// Hat ein Teil der Uhrzeiten (Uhrzeit, Zahl, Datum) noch keine zehn Antworten?
const timeYoung = f => /^time_/.test(f) && Object.keys(TIME_MIX.fort).some(id => topicTail(f.slice(5), id, 10)[0] < 10);
// Die letzten Antworten zu einem Thema aus dem Tagesprotokoll, vom jüngsten Tag zurück, bis want beisammen sind: [Antworten, Fehler]
function topicTail(lang, id, want){
  const sum = [0, 0];
  Object.keys(DB.tlog || {}).sort().reverse().some(d => { const L = DB.tlog[d] && DB.tlog[d][lang], x = L && L['p:' + id]; if (Array.isArray(x)) { sum[0] += x[0]; sum[1] += x[1]; } return sum[0] >= want; });
  return sum;
}
// Die Übungen eines Tagwerks. Die Hälfte der Plätze gehört der Übung des Tages (Schwerpunkt der Woche oder dayGen), der Rest „Fehler
// finden“, „Umbauen“, „Uhrzeiten, Zahlen, Datum“, „Genau hinhören“ (seit 26.12.44, nur mit Stimme) und einem Diktat (seit 26.12.11). Seit 26.12.29 hängt die Zahl daran, was sitzt: Braucht
// keine Übung den Tag, fällt sie aus, und eine Form, die sitzt, kommt nur jeden dritten Tag. free zählt die leeren Plätze; sie gehen im
// Tagwerk an wartende Sätze. Zwei Übungen bleiben immer.
function planDrills(lang){
  const sz = size(), ft = focusTrap(lang), fg = focusGen(lang), g = fg || dayGen(lang), day = Math.floor(Date.now() / 86400000);
  const fx = formIds(lang).filter(f => GENS[f].daily), nForm = fx.length ? Math.floor(sz.gen / 2) : 0;
  // An einem Tag mit Hörstück (part_hoer.js) macht die andere Hälfte dafür Platz, das Diktat auch: Beides ist Hören
  const hoer = hearDue(lang), dict = !hoer && !!nForm && dictDaily(lang);
  /** @type {any[]} */
  const out = g ? Array.from({ length:sz.gen - nForm }, () => Object.assign({ type:'gen', gen:g }, fg && GENS[fg].makeFor ? { focus:ft } : {})) : [];
  // Ein Wort, das noch fehlt (Konnektor, Präposition), bekommt je Tagwerk einen dieser Plätze. word: zählt nicht als Übung des Tages (next)
  const wg = wordGen(lang);
  if (wg && wg !== g) out.splice(Math.max(0, out.length - 1), 1, { type:'gen', gen:wg, word:true });
  // „Fehler finden“ und „Umbauen“ aus dem Schwerpunkt, wo es welche gibt (makeFresh mit ex.focus, sonst wie immer)
  const task = f => (ft && GENS[f].makeFor ? { type:'gen', gen:f, focus:ft } : { type:'gen', gen:f });
  // Die am längsten wartende zuerst, bei Gleichstand reihum nach dem Tag
  const turn = fx.length ? fx.slice(day % fx.length).concat(fx.slice(0, day % fx.length)).sort((a, b) => genWait(b) - genWait(a)) : [];
  const due = turn.filter(f => !genDone(f) || timeYoung(f) || genWait(f) >= GEN_GAP), slots = nForm - (dict ? 1 : 0);
  // Reicht der Platz nicht für alle, macht die beste dem Diktat Platz (formOut)
  const cut = dict && due.length > slots ? formOut(due, day) : null, pool = due.filter(f => f !== cut);
  const n = due.length === fx.length ? slots : Math.min(slots, pool.length);
  const forms = pool.length ? Array.from({ length:n }, (_, i) => pool[i % pool.length]) : [];
  turn.forEach(f => { if (out.length + forms.length + (dict ? 1 : 0) < 2 && !forms.includes(f)) forms.push(f); });
  if (!hoer) forms.forEach(f => out.push(task(f)));
  // alt: was „Ohne Ton“ aus dem Diktat macht
  if (dict) out.push({ type:'dict', alt:task(cut || turn.find(f => !forms.includes(f)) || turn[0]) });
  return { drills:out, gen:g, free:hoer ? 0 : Math.max(0, sz.gen - out.length), hoer };
}
function dailyPlan(lang){
  const sz = size(), D = planDrills(lang), drills = D.drills;
  const due = pickDue(lang, sz.maxRev + D.free);
  const fresh = pickNew(lang, newToday(sz.newPer, dueItems(lang).length - due.length));
  const base = due.map(exFor).concat(fresh.map(exFor));
  // Sätze (Wiederholungen und neue) und Übungen in einer Reihe, nach Thema gemischt
  const queue = spreadTopics(base.concat(drills));
  if (D.hoer) queue.push({ type:'hoer' });
  const genLabels = [...new Set(drills.filter(x => x.gen).sort((a, b) => (GENS[a.gen].form ? 1 : 0) - (GENS[b.gen].form ? 1 : 0)).map(x => GENS[x.gen].short || GENS[x.gen].label))].concat(drills.some(x => x.type === 'dict') ? 'Diktat' : []);
  if (D.hoer) genLabels.unshift('Zuhören');
  return { queue, due:due.length, fresh:fresh.length, gen:D.gen, genN:drills.length + (D.hoer ? 1 : 0), genLabels, hoer:D.hoer };
}
// Zeitschätzung aus dem eigenen Tempo. DB.pace[sprache][übungsart]: Sekunden der letzten 20 ersten Versuche (ohne Pausen
// über zwei Minuten). Ab 5 Werten einer Übungsart zählen sie selbst; ab 8 Werten insgesamt werden die Richtwerte (SECS)
// im selben Verhältnis angepasst; sonst gilt das Tempo der letzten 30 Übungstage (Sekunden je Aufgabe, Median).
// Ohne alles die Richtwerte. Aufschlag 10 % für zweite Versuche.
const PACE_KEEP = 20;
function notePace(lang, type, secs){
  if (!SECS[type] || !(secs >= 1 && secs < 120)) return;
  DB.pace = DB.pace && typeof DB.pace === 'object' ? DB.pace : {};
  const p = DB.pace[lang] = DB.pace[lang] && typeof DB.pace[lang] === 'object' ? DB.pace[lang] : {};
  const a = p[type] = Array.isArray(p[type]) ? p[type] : [];
  a.push(secs); if (a.length > PACE_KEEP) a.splice(0, a.length - PACE_KEEP);
}
// Mittelwert ohne die langsamsten 10 % (ein abgelenkter Moment soll die Schätzung nicht verschieben)
const trimMean = a => { const s = a.slice().sort((x, y) => x - y), k = s.slice(0, s.length - Math.floor(s.length / 10)); return k.reduce((x, y) => x + y, 0) / k.length; };
function histPace(lang){
  const from = addDays(today(), -30), v = [];
  Object.keys(DB.log || {}).filter(d => d >= from && d < today()).forEach(d => { const x = dayLog(d, lang); if ((x.n || 0) >= 10 && x.secs > 0) v.push(x.secs / x.n); });
  if (v.length < 3) return null;
  v.sort((a, b) => a - b);
  return Math.min(90, Math.max(4, v[Math.floor(v.length / 2)]));
}
function paceFn(lang){
  const raw = (DB.pace && DB.pace[lang]) || {}, by = {}, ratios = [];
  Object.keys(SECS).forEach(t => { by[t] = (Array.isArray(raw[t]) ? raw[t] : []).filter(x => typeof x === 'number' && x >= 1 && x < 120); by[t].forEach(x => ratios.push(x / SECS[t])); });
  const own = t => (by[t] && by[t].length >= 5 ? trimMean(by[t]) : null);
  if (ratios.length >= 8) { const f = Math.min(2, Math.max(0.2, trimMean(ratios))); return t => own(t) || (SECS[t] || 25) * f; }
  const h = histPace(lang);
  return h ? t => own(t) || h : t => own(t) || SECS[t] || 25;
}
const minutes = (queue, lang) => { const f = paceFn(lang || S.lang); return Math.max(1, Math.round(queue.reduce((s, ex) => s + f(ex.type), 0) * 1.1 / 60)); };

function startRun(kind, opts){
  const lang = S.lang;
  /** @type {any[]} */
  let queue = [];
  let empty = 'Dafür gibt es gerade nichts zu üben.';
  if (kind === 'daily') { queue = dailyPlan(lang).queue; dictFill(lang, queue); hearFill(lang, queue); }
  else if (kind === 'quick') {
    // Seit 24.160.0 gemischt wie das Tagwerk: höchstens zwei Sätze je Thema. Nach dem Tagwerk sind die fälligen Sätze genau die
    // wartenden, und die liegen oft in wenigen Themen (pickFrom nimmt aus einem zuerst höchstens ein Viertel). Bis dahin kamen die sechs am längsten
    // fälligen am Stück, oft aus einem Thema: geblockt, leichter als im Tagwerk, und FSRS plante danach zu lange Abstände.
    // Reihenfolge: Fällige (die am längsten fälligen zuerst), Schwache aus anderen Themen, weitere Fällige, dann Grammatik.
    const QUICK = 6, CAP_Q = 2, t = today(), n = {}, out = [], topicOf = i => taskTopic({ id:i.id });
    const fits = i => topicOf(i).startsWith('eigene:') || (n[topicOf(i)] || 0) < CAP_Q;
    const take = i => { out.push(i); n[topicOf(i)] = (n[topicOf(i)] || 0) + 1; };
    const due = dueItems(lang);
    due.forEach(i => { if (out.length < QUICK && fits(i)) take(i); });
    if (out.length < QUICK) {
      const weak = BANK[lang].filter(i => { const s = stOf(i.id); return s && !s.rest && s.due > t && s.last !== t; })
        .sort((a, b) => FSRS.retrievability(stOf(a.id), t) - FSRS.retrievability(stOf(b.id), t));
      weak.forEach(i => { if (out.length < QUICK && fits(i)) take(i); });
      due.forEach(i => { if (out.length < QUICK && !out.includes(i)) take(i); });
    }
    queue = out.map(exFor);
    const g = genIds(lang);
    while (queue.length < QUICK && g.length) queue.push({ type:'gen', gen:pick(g) });
    queue = spreadTopics(queue);
  } else if (kind === 'trap') {
    const tr = trapMeta(lang, opts.trap);
    // Verbformen mit opts.k: nur dieses Muster, höchstens so viele Aufgaben, wie es Formen hat
    const nK = opts.k ? Math.min(10, vfCells(lang).filter(c => c.k === opts.k).length) : 10;
    if (tr.kind === 'gen') { if (genOk(tr.gen)) for (let i = 0; i < nK; i++) queue.push(Object.assign({ type:'gen', gen:tr.gen }, opts.k ? { focus:opts.k } : {})); else empty = GENS[tr.gen].unavail; }
    else {
      const items = BANK[lang].filter(i => i.trap === tr.id && !(stOf(i.id) && stOf(i.id).rest));
      const t = today();
      const due = items.filter(i => stOf(i.id) && stOf(i.id).due <= t);
      // Heute schon Geübtes nach hinten, sonst brächte ein zweites „Thema üben“ dieselben Sätze
      const mem = DB.used.recentPick = DB.used.recentPick || {}, recent = mem['trap_' + tr.id] || [];
      const seen = items.filter(i => stOf(i.id) && !due.includes(i)).sort((a, b) => (+recent.includes(a.id) - +recent.includes(b.id)) || (+(stOf(a.id).last === t) - +(stOf(b.id).last === t)) || (FSRS.retrievability(stOf(a.id), t) - FSRS.retrievability(stOf(b.id), t)));
      const fresh = pickNew(lang, 10, tr.id);
      const nGen = tr.gen ? 3 : 0;
      queue = due.concat(fresh, seen).slice(0, 10 - nGen).map(exFor);
      mem['trap_' + tr.id] = queue.map(x => x.id);
      // Generatoren mit Aufgaben aus mehreren Themen (Zeitstrahl: tid und tempus) liefern hier die des Themas (makeFor)
      for (let i = 0; i < nGen; i++) queue.splice(Math.round((i + 1) * queue.length / (nGen + 1)) + i, 0, Object.assign({ type:'gen', gen:tr.gen }, GENS[tr.gen].makeFor ? { focus:tr.id } : {}));
    }
  } else if (kind === 'gen') { if (genOk(opts.gen)) queue = [{ type:'gen', gen:opts.gen }]; else empty = GENS[opts.gen].unavail; }
  else if (kind === 'form') queue = Array.from({ length:10 }, () => ({ type:'gen', gen:opts.gen }));
  else if (kind === 'textgap') {
    // Eigener Lesetext oder Wikipedia-Fundstück (Text kommt dann mit)
    const t = opts.body ? { body:opts.body, title:opts.title } : textById(lang, opts.text);
    // Direkt nach dem Lesen: eben nachgeschlagene Wörter zuerst; reichen die Wörter mit Bedeutung nicht, wie früher auffüllen
    if (t) {
      const prefer = new Set(((S.text && S.text.looked) || []).map(w => w.toLowerCase()).concat(t.id ? Object.keys((DB.used.looked || {})[lang + ':' + t.id] || {}) : []));
      const has = s => s.split(' ').some(w => prefer.has(gapToken(w).toLowerCase()));
      const sents = shuffle(gapSentences(t)).sort((a, b) => has(b) - has(a));
      const here = hereMap(textHereKey(lang, t));
      let items = sents.map(x => textGapData(lang, x, t.label || t.title, { prefer, here })).filter(Boolean);
      if (items.length < 8) items = items.concat(sents.filter(x => !items.some(d => d.full === x)).map(x => textGapData(lang, x, t.label || t.title, { lenient:true, here })).filter(Boolean));
      queue = items.slice(0, 8).map(data => ({ type:'gen', gen:'textgap_' + lang, data }));
    }
  }
  else if (kind === 'dict') queue = (opts && opts.tal ? talPick(lang, 10) : dictPick(lang)).map(i => ({ type:'dict', id:i.id }));
  else if (kind === 'extraNew') queue = pickNew(lang, (opts && opts.n) || size().newPer).map(exFor);
  if (!queue.length) { note(empty, 'warn'); render(); return; }
  if (S.run && !S.run.finished && S.run.kind === 'daily' && kind !== 'daily') S.dailyRun = S.run;
  if (kind === 'daily') S.dailyRun = null;
  S.notice = null;
  S.run = { kind, lang, queue, idx:0, ok:0, bad:0, endless:kind === 'gen', gen:opts && opts.gen, trap:opts && opts.trap, tal:!!(opts && opts.tal), h0:hearLvl(lang), vfk:(opts && opts.k) || undefined, text:opts && opts.text, wiki:opts && opts.body ? { body:opts.body, title:opts.title } : null, cur:null, wayBefore:wayKeys(), est0:estSnap(lang), clear0:clearSnap(lang), res:[], secs:0, combo:0, best:0 };
  S.view = 'run'; prepCur(); persistRun(); render(); window.scrollTo(0, 0);
}
// Zufallsauswahl ohne Wiederholung der letzten Runden: zuletzt Gewähltes kommt nach hinten, solange es genug anderes gibt
// prefer: unter den länger nicht gezeigten zuerst diese (etwa Sätze mit echter Aufnahme)
function freshFirst(items, slot, n, prefer){
  const mem = DB.used.recentPick = DB.used.recentPick || {};
  const recent = mem[slot] || [];
  const out = shuffle(items).sort((a, b) => (recent.includes(a.id) ? 1 : 0) - (recent.includes(b.id) ? 1 : 0) || (prefer ? (prefer(b) ? 1 : 0) - (prefer(a) ? 1 : 0) : 0)).slice(0, n);
  mem[slot] = recent.concat(out.map(i => i.id)).slice(-30);
  return out;
}
/* ---------- Konnektoren und Präpositionen gezielt üben (seit 26.12.42) ----------
   Jedes passende Wort gilt. Wer immer porque schreibt, bekäme es also immer richtig und schriebe ya que nie. Darum merkt sich die App je
   Wort, ob du es selbst geschrieben hast: DB.words[sprache][wort] = { c: Mal in Folge, d: Tag, o: Buchstaben als Vorgabe }. c 0 heißt offen:
   nicht gewusst oder nur mit geöffneter Auswahl (kommt nach drei Tagen wie zuvor wieder), oder mit einem anderen richtigen Wort gelöst (o:
   kommt nach drei Tagen mit dem Anfang des gesuchten Worts in der Lücke wieder, jedes weitere Mal ein Buchstabe mehr). Bei Präpositionen
   zählt der Satz: „tänka på“ ist das Gelernte, nicht „på“. Rund 40 Zeichen je Wort, zusammen höchstens 9 KB. */
const WORD_WAIT = 3, WORD_GAPS = [14, 45, 120];
const wordKey = (g, row) => (GENS[g].trap === 'prep' ? 'p:' + hash(row[0]) : row[1].toLowerCase());
const wordsOf = lang => { const W = DB.words = DB.words && typeof DB.words === 'object' ? DB.words : {}; return W[lang] = W[lang] || {}; };
const wordDue = w => dayDiff(today(), w.d) >= (w.c ? WORD_GAPS[Math.min(w.c, WORD_GAPS.length) - 1] : WORD_WAIT);
// Gleichwertige Fassungen desselben Worts (så fort, så fort som) erfüllen die Vorgabe beide
const oneWord = (a, b, lang) => { const x = norm(a, lang), y = norm(b, lang); return x === y || x.startsWith(y + ' ') || y.startsWith(x + ' '); };
// So viele Buchstaben, dass kein anderes richtiges Wort so anfängt (pu… für puesto que neben porque), und n − 1 dazu, aber nie das
// ganze Wort. Fängt doch noch eines so an (till dess att bei till… für tills), erfüllt es die Vorgabe auch: Mehr stand nicht da.
function wordCue(row, n, lang){
  const a = row[1], low = a.toLowerCase(), rest = (row[5] || []).filter(x => x[0] !== '~' && !oneWord(x, a, lang)).map(x => x.toLowerCase());
  let k = 1;
  while (k < a.length - 1 && rest.some(x => x.startsWith(low.slice(0, k)))) k++;
  return a.slice(0, Math.max(k, Math.min(k + n - 1, a.length - 2))) + '…';
}
const wordsOpen = g => { const W = wordsOf(GENS[g].lang); return GENS[g].rows.filter(row => { const w = W[wordKey(g, row)]; return w && !w.c && wordDue(w); }); };
// Welche Übung heute ein offenes Wort hat: die mit dem am längsten wartenden
function wordGen(lang){
  const day = g => wordsOpen(g).map(row => wordsOf(lang)[wordKey(g, row)].d).sort()[0];
  return genIds(lang).filter(g => GENS[g].rows && day(g)).sort((a, b) => (day(a) < day(b) ? -1 : day(a) > day(b) ? 1 : 0))[0] || null;
}
// Die nächste Aufgabe: zuerst Offenes (das älteste), dann neue Wörter und gekonnte nach 14, 45 oder 120 Tagen, sonst das am längsten vergangene
function wordTask(g, seen){
  const G = GENS[g], W = wordsOf(G.lang), st = row => W[wordKey(g, row)], open = wordsOpen(g);
  const task = row => { const w = st(row), d = Object.assign(verbindTask(row, w && !w.c && w.o ? wordCue(row, w.o, G.lang) : ''), { unit:wordKey(g, row) }); if (G.trap === 'prep') d.label = 'Welche Präposition?'; return d; };
  // Gezeigt, aber nicht beantwortet (Runde abgebrochen): erst die anderen
  const top = (rows, f) => { const m = Math.max(...rows.map(f)); return pick(rows.filter(r => f(r) === m)); }, last = row => -seen(task(row));
  if (open.length) return task(top(open, r => dayDiff(today(), st(r).d)));
  const next = G.rows.filter(r => !st(r) || (st(r).c && wordDue(st(r))));
  if (next.length) return task(top(next, last));
  const old = Math.max(...G.rows.map(r => dayDiff(today(), st(r).d)));
  return task(top(G.rows.filter(r => dayDiff(today(), st(r).d) === old), last));
}
// Nach der Antwort. Zählt für das Wort, das du geschrieben hast; ein anderes als das gesuchte lässt dieses offen
function wordNote(lang, ex, c, good){
  const d = ex.data, W = wordsOf(lang), k = d.unit, w = W[k], kind = (c.why && c.why.kind) || '';
  const known = key => { const x = W[key]; if (!x || !x.c || wordDue(x)) W[key] = { c:((x && x.c) || 0) + 1, d:today() }; };
  const open = o => { W[k] = Object.assign({ c:0, d:today() }, o ? { o } : {}); }, o = (w && w.o) || 0;
  if (!good || c.tip) { open(o); return; }
  if (kind === 'loose' || kind === 'cue') { open(o + 1); return; }
  const mine = wordUsed(d, c.input, lang);
  if (/^p:/.test(k) || d.cue || (mine && oneWord(mine, d.answers[0], lang))) { known(k); return; }
  // Ein anderes richtiges: gekonnt, wenn es selbst geübt wird; das gesuchte bleibt offen, sofern es nicht gerade erst dran war
  if (mine && GENS[ex.gen].rows.some(r => r[1].toLowerCase() === mine)) known(mine);
  if (!w || !w.c || wordDue(w)) open(o + 1);
}
const cueMet = (d, input, lang) => { const w = wordUsed(d, input, lang) || String(input).trim().toLowerCase(); return oneWord(w, d.answers[0], lang) || w.startsWith(d.cue.replace('…', '').toLowerCase()); };
// Welche der richtigen Lösungen du geschrieben hast (Tippfehler zählt mit), sonst ''
const wordUsed = (d, input, lang) => { const x = norm(input, lang); return d.answers.find(a => norm(a, lang) === x) || d.answers.find(a => { const y = norm(a, lang); return y.length > 3 && lev(deacc(y), deacc(x)) <= 1; }) || ''; };
// Erzeugte Aufgaben ohne Wiederholung: Jeder Generator merkt sich seine letzten Aufgaben, auch über Runden hinweg.
// 40 statt 12 seit 26.12.28: So viele Aufgaben braucht eine Übung bei 90 % richtig, bis sie sitzt (genDone), und bis dahin soll keine
// wiederkommen. Gemerkt wird eine Prüfsumme, der Platz bleibt damit bei rund 300 Byte je Übung.
const GEN_MEMORY = 40, GEN_TRIES = 160;
// rep: gleiche Vorlage mit anderen Wörtern zählt als Wiederholung (Nomen tauschen)
const genKey = d => String(d.rep || d.word || d.full || (d.answers && d.answers[0]) || d.prompt || '').toLowerCase();
// focus: Thema des Schwerpunkts (Tagwerk, seit 24.163.0); gibt es dazu keine Aufgabe, wie immer
function makeFresh(g, focus){
  const mem = DB.used.genRecent = DB.used.genRecent || {};
  const list = mem[g] = mem[g] || [], G = GENS[g], make = () => G.rows ? wordTask(g, x => list.lastIndexOf(hash(genKey(x)))) : (focus && G.makeFor && G.makeFor(focus)) || G.make();
  // Die erste, die nicht gemerkt ist; ist alles gemerkt (Teil einer Übung, ein einziger Lesetext), die am längsten vergangene
  let d = null, k = '', at = Infinity;
  for (let tries = 0; tries < (G.rows ? 1 : GEN_TRIES) && at >= 0; tries++) { const x = make(), h = hash(genKey(x)), i = list.lastIndexOf(h); if (i < at) { d = x; k = h; at = i; } }
  list.push(k); if (list.length > GEN_MEMORY) list.splice(0, list.length - GEN_MEMORY);
  if (GENS[g].seen) GENS[g].seen(d);
  return d;
}
function prepCur(){
  const r = S.run; let ex = r.queue[r.idx];
  r.shownAt = Date.now();
  if (!ex) { r.cur = null; return; }
  if (r.quiet && ex.type === 'dict') ex = r.queue[r.idx] = dictQuiet(ex);
  if (r.quiet && ex.type === 'gen' && GENS[ex.gen].hear) ex = r.queue[r.idx] = pairQuiet(r.lang);
  if (ex.type === 'gen' && !ex.data) ex.data = makeFresh(ex.gen, ex.focus);
  if (ex.type === 'gen' && ex.data.kind === 'pair') pairLoad(ex.data, r.lang);
  // Nach „Ohne Ton“ für den Rest der Runde keine Hörvarianten, auch nicht bei der Wiederholung einer falschen Aufgabe
  if (r.quiet && ex.type === 'gen') timeQuiet(ex.data);
  exNorm(ex);
  if (ex.type === 'tiles' && !ex.pool) {
    const item = itemById(ex.id);
    // Inversion: Das erste Wort bleibt groß. Sonst ginge auch die Wortstellung mit dem Subjekt vorn („jag träffar honom inte ikväll“),
    // und geübt werden soll die Umstellung nach dem Satzanfang.
    const toks = tileTokens(item.target, item.trap === 'inversion');
    const extra = distractorFor(item, toks);
    ex.extra = !!extra;
    // Nie schon gelöst hinlegen: auch keine Reihenfolge, die als Alternative gilt („jag jobbar inte Idag“ zu „Idag jobbar jag inte.“
    // ist „Jag jobbar inte idag.“). Das Ablenkwort zählt dabei nicht mit, man ließe es einfach liegen.
    const keys = new Set([item.target].concat(item.alts).map(tileKey).concat((stOf(item.id) && stOf(item.id).tileAlts) || []));
    const solved = pool => keys.has(pool.filter(x => !x.extra).map(x => x.t.toLowerCase()).join(' '));
    ex.pool = shuffle([...toks.map((t, i) => ({ t, i })), ...(extra ? [{ t:extra, i:toks.length, extra:true }] : [])]);
    // Liegt es gelöst da, um eine Stelle weiterdrehen, bis es nicht mehr passt (ohne neuen Zufall, darum immer endlich)
    for (let k = 1; k < ex.pool.length && solved(ex.pool); k++) ex.pool.push(ex.pool.shift());
    ex.picked = [];
  }
  if (ex.type === 'tiles') ex.picked = [];
  r.cur = { input:ex.type === 'gen' && ex.data && ex.data.start ? ex.data.start : '', state:'answer', result:null, intro:true };
  // Hördiktat, zweiter Versuch: gleich als Lücken
  if (ex.type === 'dict' && ex.gaps) r.cur.dk = { re:1, k:0, sp:ex.gaps.map(x => Object.assign({}, x)) };
  S.focus = true;
}
// Ein gezieltes Ablenkwort an der Stelle, um die es im Thema geht (falsche Partikel, le statt se)
const PART_SWAP = { om:'på', på:'om', med:'till', till:'med', upp:'ut', ut:'upp', av:'på', bort:'upp', fram:'upp', ihåg:'om' };
function distractorFor(item, toks){
  const low = toks.map(t => t.toLowerCase());
  if (item.trap === 'partikel') { for (const t of low.slice().reverse()) if (PART_SWAP[t] && !low.includes(PART_SWAP[t])) return PART_SWAP[t]; }
  if (item.trap === 'pronombres' && low.some(t => ['lo', 'la', 'los', 'las'].includes(t)) && !low.includes('le')) return 'le';
  return null;
}
function tileTokens(sentence, keepFirst){
  const t = tokens(sentence);
  if (t.length && !keepFirst && !NAMES.includes(t[0].toLowerCase())) t[0] = t[0].toLowerCase();
  return t;
}
const tileKey = s => tileTokens(s).map(x => x.toLowerCase()).join(' ');
function openDaily(){
  if (S.run && !S.run.finished && S.run.kind === 'daily') return S.run;
  if (S.dailyRun && !S.dailyRun.finished) return S.dailyRun;
  return null;
}
function restoreRun(){
  const d = DB.run;
  if (!d || d.date !== today() || !Array.isArray(d.queue) || d.idx >= d.queue.length) { DB.run = null; return; }
  // Sätze, die ein Update ersetzt hat: offene fallen weg, das Tagwerk geht weiter (seit 26.12.21; vorher war es ganz verloren)
  const gone = ex => ex.id && !itemById(ex.id);
  if (d.queue.some(gone)) {
    const seen = d.idx + (d.cur && d.cur.state === 'done' ? 1 : 0);
    d.queue = d.queue.filter((ex, i) => i < seen || !gone(ex));
    if (d.idx >= d.queue.length || d.queue.some(gone)) { DB.run = null; return; }
  }
  // Eine beantwortete Aufgabe (seit 24.77) nur, wenn sie vollständig ist; ältere Stände haben keine
  const c = d.cur, cur = c && typeof c === 'object' && c.state === 'done' && ['ok', 'near', 'bad'].includes(c.result) ? c : null;
  S.dailyRun = { kind:'daily', lang:d.lang, queue:d.queue, idx:d.idx, ok:d.ok || 0, bad:d.bad || 0, cur, wayBefore:d.wayV === WAY_V ? d.wayBefore : null, est0:d.est0 && typeof d.est0 === 'object' ? d.est0 : undefined, clear0:d.clear0, res:d.res || [], secs:d.secs || 0, combo:d.combo || 0, best:d.best || 0, quiet:!!d.quiet };
}
function resumeDaily(){
  const d = openDaily(); if (!d) return false;
  S.run = d; S.lang = d.lang; S.view = 'run';
  if (!d.cur) prepCur();
  return true;
}
