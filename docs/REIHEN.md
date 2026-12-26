# Reihen: Lesetexte in Fortsetzungen

Stand: 13. Dezember 2026 (Rahmen seit 24.97.0, Inhalte folgen in Paketen; Fragen und Tiefe seit 24.119.0, als Leitlinien seit 24.120.0). Konzept, Formen und Themen mit Noten unten.

## Was eine Reihe ist

Mehrere Lesetexte, die aufeinander aufbauen und nur in fester Reihenfolge gelesen werden: eine Geschichte in Teilen, kein Stapel
„Thema 1, Teil 1“. Sie leben in „Lesetexte“ über den Einzeltexten und nutzen denselben Leser (Vorlesen, „Nur hören“, Antippen,
Fragen mit Textstelle, „Ins Tagwerk“, Lückentext). Neu ist die Ebene darüber:

- **Karte** in „Lesetexte“: Thema, Niveau, Fortschritt als Striche; die Erzählform zeigt die App nicht (man soll unvoreingenommen
  hineinlesen), sie steht nur in den Daten und unten unter „Konzept, Formen und Themen“. Tipp auf eine begonnene Reihe öffnet gleich
  den nächsten Teil, sonst die Übersicht.
- **Übersicht:** Einleitung, „Was ist echt?“, die Teile als Schiene (wie „Dein Weg“), Personen und Wörter der Reihe. Titel und Zeitangaben
  späterer Teile erscheinen erst, wenn man so weit ist (statt der Zeit ein geschwärzter Balken), Personen erst nach dem Teil, in dem
  sie vorkommen, Wörter schon vor dem Teil (zum Vorbereiten); kein Vorgriff. Gelesene Teile lassen sich jederzeit noch einmal
  lesen, die Fragen noch einmal beantworten; das beste Ergebnis bleibt.
- **Teil:** Datumszeile unter dem Titel, ab Teil 2 „Bisher“ (zwei Sätze), am Ende „Im nächsten Teil“ mit einem Satz Vorschau und die
  Quellen.
- **Heute:** Fortsetzung statt Fundstück, solange eine Reihe offen ist, in den letzten sieben Tagen gelesen wurde und heute noch kein
  Teil dran war.
- **Reihenfolge:** Ein Teil gilt als gelesen, sobald man zu den Fragen geht (Knopf oder Ende des Vorlesens); dann öffnet sich der
  nächste. Keine Wartezeit.

## Sprache je Niveau

| | Grundlagen | Mittel | Fortgeschritten |
|---|---|---|---|
| Titel, Vorschau, Kartentext | Zielsprache | Zielsprache | Zielsprache |
| Einleitung, „Bisher“ | Deutsch | Zielsprache, „Auf Deutsch“ darunter (Einleitung) | wie Mittel |
| Fragen | Deutsch | Deutsch | Zielsprache, wenn der Teil sie mitbringt; „Auf Deutsch“ je Frage |
| „Was ist echt?“, Personen, Bedienung | Deutsch | Deutsch | Deutsch |

## Aufbau in data/reihen.js

```js
{ id:'palme', title:'Natten på Sveavägen', topic:'Geschichte', level:'B2', form:'live',
  teaser:'Mordet på Olof Palme, från skotten till svaret 34 år senare.',      // Zielsprache, eine Zeile für die Karte
  intro:['Den 28 februari 1986 skjuts …', 'Am 28. Februar 1986 wird …'],          // zwei Sätze: Zielsprache, Deutsch
  real:'Alles belegt: Daten, Orte, Personen. Keine erfundenen Figuren …',          // Deutsch
  cast:[['Olof Palme', 'Ministerpräsident, Sozialdemokrat', 1]],                    // Name, Beschreibung (deutsch), ab Teil
  words:[['livvakt', 1], ['utredning', 3]],                                         // Schlüsselwörter der Reihe, ab Teil
  parts:[{
    title:'Fredag kväll', when:'28 feb 1986', date:'Stockholm, fredag 28 februari 1986',
    hook:'…',                                    // ein Satz Vorschau in der Zielsprache, steht am Ende des vorigen Teils und auf „Heute“
    recap:['…', '…'],                            // ab Teil 2: was bisher geschah, zwei Sätze, Zielsprache und Deutsch
    body:`…`,                                    // wie ein Lesetext: Absätze mit Leerzeile, jeder Satz endet mit . ! ?
    q:[['Frage?', ['richtig', 'falsch', 'falsch'], 'Textstelle wörtlich', 'Fråga?', ['rätt', 'fel', 'fel']]],
    keep:[['Satz aus dem Text.', 'Übersetzung.']],
    src:['Quelle 1', 'Quelle 2'] }] }
```

Kennung eines Teils: `palme-1`, `palme-2` … (Speicher: `DB.used.texts["sv:palme-2"]`, wie bei Einzeltexten). Erzählformen (`form`):
live (Wie es geschah), figur (Mit erfundener Figur), stimmen (Viele Stimmen), chronik (Familienchronik), briefe (Briefe und
Dokumente), spuren (Ermittlung), ding (Ein Gegenstand erzählt), wahl (Du entscheidest), tage (Ein Tag, der alles änderte), reise
(Reisetagebuch), sachbuch (Sachbuch in Fortsetzungen, seit 24.147.0). Lange Reihen haben `books:[[Titel, geplante Teile], …]` (seit
24.148.0): Die Übersicht gliedert Teile und Personen nach Büchern (Titel erst, wenn der erste Teil des Buchs offen ist), die Karte zeigt
einen Abschnitt je Buch statt eines Strichs je Teil, der Kopf im Leser „Libro II“ und „Teil 7 von 29“. Eine Reihe im Entstehen hat `more:{ title, when, hook }`: Am Ende
des letzten Teils steht dann der nächste geplante Teil mit „Noch nicht erschienen.“ statt „Ende der Reihe“.

## Regeln für den Inhalt

- **Länge:** 200 bis 300 Wörter je Teil (zwei bis drei Minuten), 4 bis 7 Teile, eine Reihe auf einem Niveau. Sachbuch: 300 bis 450
  Wörter je Teil (drei bis vier Minuten), so viele Teile, wie der Stoff braucht, in Büchern; der Test lässt 180 bis 330 und beim Sachbuch
  300 bis 450 zu.
- **Tiefe (Leitlinie, keine Checkliste):** Die Erzählform trägt den Stoff. Gut ist, wenn die Teile auch erklären: warum etwas
  geschah, wer welches Interesse hatte, wie die Stimmung war, was damals umstritten war. Viele Stoffe gewinnen, wenn die Reihe
  irgendwo sagt, was man heute darüber denkt, wo man sich etwas schöngeredet hat oder welche verbreitete Annahme nicht stimmt.
  Spannung darf sein, auch eine Szene nur um der Spannung willen; sie soll nur nicht verdrängen, was der Stoff zu erzählen hat. Ein
  Teil darf essayhaft, nacherzählend oder reine Chronik sein. Was davon passt, entscheidet der Stoff, nicht ein Schema.
- **Spannend, nicht lexikalisch:** jede Reihe in einer Erzählform; Teile enden mit einer offenen Frage oder einem Wendepunkt.
  Die Form ist eine kreative Entscheidung je Reihe, kein Standard: mit oder ohne Figur, Stimmen, Dokumente, was der Stoff trägt.
  Die Reihen sollen sich unterscheiden: möglichst jede in einer Form, die noch keine hat, nie zweimal dieselbe hintereinander.
  „Wie es geschah“: Präsens, jeder Teil kennt nur den Stand seines Tages. Das sagt die Form, nicht die Einleitung.
- **Was ist echt:** Kurz, höchstens 200 Zeichen: was erfunden ist, dass der Rest belegt ist, wie Gesagtes wiedergegeben wird.
  Kein Hinweis auf die Quellen (stehen am Ende jedes Teils) und keiner auf die Form („Wer erzählt, ist erfunden“). Jede erfundene Figur wird in „Was ist echt?“ genannt. Echte Personen bekommen keine erfundenen Zitate, nur
  belegte oder sinngemäß wiedergegebene. Unsicheres und Legenden als solche benennen (Nobels zu früher Nachruf).
- **Quellen:** je Teil zwei bis vier, jede Tatsache aus mindestens einer. Daten, Zahlen und Namen gegen die Quellen prüfen.
- **Umstrittenes (Bürgerkrieg, Katalonien, Samen):** je nach Stoff und Form aus mehreren Perspektiven (Viele Stimmen, Ermittlung, Familienchronik: die Sicht der Beteiligten ist dann selbst der Stoff) oder als Sachbuch mit klarer Einordnung (seit 24.147.0, Wunsch vom 13.12.: beides ist richtig, die Geschichte entscheidet). In jedem Fall objektiv, was nicht dasselbe ist wie ausgewogen: Was die Forschung gesichert hat, steht als Tatsache da, auch wenn es einer Seite nicht gefällt (der Juli 1936 war ein Militärputsch gegen eine gewählte Regierung, Gernika bombardierten die Legion Condor und die italienische Luftwaffe). Verbrechen aller Seiten werden genannt, mit dem, was die Forschung über Umfang, Befehl und Dauer weiß, ohne Unterschiede einzuebnen. Eine Figur darf parteiisch sprechen, der Rahmen ordnet ein. Propaganda heißt Propaganda. Zahlen mit Spanne und Quelle, wo die Forschung streitet. Gewalt benennen, nicht ausmalen.
- **Wortschatz:** Schlüsselwörter kommen in mehreren Teilen wieder (dasselbe Thema über viele Texte ist der eigentliche Lerngewinn);
  sie stehen in `words`. Jedes Wort aus Titel, Text, Vorschau, „Bisher“, Einleitung, Fragen und Antworten ist nachschlagbar (wie bei Lesetexten).
- **Fragen:** drei je Teil, erste Antwort richtig, Textstelle wörtlich; gleich in beiden Sprachen schreiben. Fest ist nur, was die
  Tests prüfen: Die richtige Antwort verrät sich nicht durch ihre Länge (über alle Fragen einer Sprache mal die längste, mal die
  kürzeste, mal dazwischen, nie deutlich länger als beide anderen; bis 24.118 war sie in 101 von 123 Fragen die längste), und ab
  Teil 3 fragt höchstens eine Frage je Teil nach einem früheren Teil („Erinnerst du dich?“, nach der Antwort mit „In Teil …“).
  Sonst Leitlinien: lieber nach Verständnis fragen als nach Fundstellen, etwa warum, was ein Satz meint oder was der Text
  nahelegt; eine Detailfrage ist gut, wenn das Detail zählt. Falsche Antworten sind plausibel: etwas aus dem Text, das hier nicht
  passt, eine verbreitete Fehlannahme, das Naheliegende, das nicht stimmt. Die richtige Antwort sagt es gern mit eigenen Worten
  statt im Wortlaut der Textstelle.
  Beim Sachbuch (seit 24.148.0, nach deiner Frage, ob die Fragen noch fordern): keine Frage, die ein Stichwort im Text beantwortet;
  mindestens zwei nach dem Warum oder nach dem, was ein Satz meint; falsche Antworten aus Tatsachen des Textes, die hier nicht passen
  (die Kontakte zu Deutschland als Grund für Abd el-Krims Stärke), oder aus naheliegenden Fehlannahmen; ab Teil 3 eine Frage zu
  einem früheren Teil, wenn ein Strang wiederkommt.
- **Sprache:** idiomatisch, alle Fassungen lesen. Spanisch neutral, wo es geht (casa statt piso, teléfono statt móvil).

## Ablauf je Paket

1. Recherche mit Quellen, Zeitleiste der Fakten.
2. Gliederung: Teile, Wendepunkte, wer wann auftritt, Schlüsselwörter.
3. Text je Teil, dann „Bisher“, Vorschau, Einleitung.
4. Faktenprüfung gegen die Quellen, Sprachprüfung, Niveau.
5. Fragen in beiden Sprachen (siehe „Fragen“), Sätze zum Übernehmen, Wörterbuch ergänzen. Den Wortschatz durchsehen, der nur in dieser Reihe
   vorkommt: Was niemand braucht (alte Schreibungen, Wörter einer anderen Sprache, Namen für genau eine Sache wie stavningsukasen),
   kommt in `GAP_NEVER` (generators.js), damit es nie als Lücke kommt.
6. Tests (Aufbau, Länge, Textstellen, Nachschlagbarkeit) und Sichtprüfung.

## Konzept, Formen und Themen

Konzept vom 28.11., Rahmen seit 24.97.0; bis zum 13.12. in IDEEN.md.

Aufeinander aufbauende Texte in fester Reihenfolge, als Weiterentwicklung von „Lesen und Hören“ (A; eine eigene Übungsform wäre C+:
zweiter Leser, zweiter Ort). Aufbau, Sprache je Niveau, Datenformat und Regeln für den Inhalt oben. Umgesetzt
ist der Rahmen; Inhalte kommen in Paketen, je Paket eine Reihe, abwechselnd die Sprachen. Erste Pakete: **Natten på Sveavägen**
(Schwedisch, „Wie es geschah“, 24.98.0) und **Los 33** (Spanisch, erfundene Erzählerin, 24.99.0), zwei verschiedene Formen zum Erproben.

**Erzählformen:** Wie es geschah, Präsens, jeder Teil kennt nur den Stand seines Tages (A); erfundene Figur in echten Ereignissen,
gekennzeichnet (A); viele Stimmen, jeder Teil eine andere Perspektive (A); Familienchronik über Generationen (A−); ein Tag, der alles
änderte, Landesgeschichte in Stationen (A−); Briefe und Dokumente (B+); Ermittlung, Spur für Spur (B+); ein Gegenstand erzählt (B);
du entscheidest, erst „Was würdest du tun?“, dann was geschah (B); Reisetagebuch (B).

**Form je Geschichte (entschieden 28.11.):** kreative Entscheidung pro Reihe, kein Standard, und die Reihen sollen sich
unterscheiden: möglichst jede in einer Form, die noch keine hat, nie zweimal dieselbe hintereinander. Mit Figur, ohne Figur, viele
Stimmen, Briefe, ein Gegenstand, je nachdem, was der Stoff trägt; bei jedem Thema unten steht die gewählte Form mit Grund. Vergeben:
Wie es geschah (Palme), erfundene Figur (Los 33), du entscheidest (23-F), Briefe (Två mammor), viele Stimmen (Beredskap), ein Gegenstand erzählt (Cuenca),
Familienchronik (Från hvad till hen), Ermittlung (La guerra en casa), Sachbuch (La guerra larga), Reisetagebuch (Mot Amerika), ein Tag, der
alles änderte (La lengua que se fue). Damit ist jede Form einmal vergeben: Ab jetzt eine wiederholen, die lange her ist, oder eine neue erfinden.

**Abwägung Paket 3 (28.11.):**
- 23-F: du entscheidest (A, gewählt: Die Nacht hing an Entscheidungen weniger Menschen, die Frage am Ende jedes Teils macht die
  Ungewissheit spürbar, die der nächste Teil auflöst); ein Gegenstand erzählt, das Kofferradio (B+: passt zum Titel, hört aber nur
  und sieht nichts); viele Stimmen, erfundener Abgeordneter, Soldat, Reporterin (A−: Stimmen sind für Beredskap gedacht).
- Kriegskinder: Briefe (A, gewählt: Der Sprachverlust steht in den Briefen selbst, eine Nachbarin schreibt für die Mutter, das Kind
  schreibt bald nur noch Schwedisch); das Namensschild erzählt (B+: hängt nur auf den Reisen am Hals, dazwischen sieht es nichts);
  erfundene Ich-Erzählerin Aino (A−: dieselbe Form wie Los 33, ein Kind als Erzählerin auf B1 schwer glaubhaft).

**Abwägung Paket 4 (28.11.):**
- Beredskap: viele Stimmen (A, gewählt: Jede Stimme zeigt eine andere Haltung zur Neutralität, die erste kehrt am Ende wieder); ein
  Tag, der alles änderte, sechs Tage als Stationen (A−: klar, aber distanzierter); Familienchronik (B+: zu nah an Två mammor).
- El crimen de Cuenca: ein Gegenstand erzählt, die Gerichtsakte (A, gewählt: Sie weiß nur, was in ihr steht, und das passt zum
  Fall); Ermittlung, Spur für Spur (A−: passt zum Genre, aber die Spuren würden die Leser in die Irre führen); viele Stimmen (B+:
  im selben Paket schon vergeben).

**Abwägung Paket 5 (28.11.):**
- Sprachwandel (Från hvad till hen): Familienchronik (A, gewählt: Jede Generation erlebt eine Reform, die Älteren erinnern sich an die
  vorige, so wird der Wandel an Menschen sichtbar); Briefe über hundert Jahre (B+: vergeben an Två mammor); ein Tag je Reform (A−:
  klar, aber trocken, ohne Faden zwischen den Stationen).
- Bürgerkrieg (La guerra en casa): Ermittlung, eine Urenkelin heute in Archiven (A, gewählt: Das Schweigen der Familie ist selbst
  Thema, die Archive sind echt, und beide Seiten kommen vor, ohne dass die Erzählung Partei ergreift); ein Tag, der alles änderte
  (A−: zu distanziert für eine Familiengeschichte); Familienchronik (B+: im selben Paket schon vergeben).

**Abwägung Paket 6, Schwedisch (19.12.):**
- Mot Amerika: Reisetagebuch (A, gewählt: die einzige noch freie Form außer „ein Tag“, und eine Auswanderung ist eine Reise; die
  Schreiberin weiß nur, was sie unterwegs erfährt, und entscheidet am Ende selbst, was sie nach Hause schreibt); Briefe (B+:
  vergeben an Två mammor, die Amerikabriefe kommen als Stoff vor); ein Tag, der alles änderte (B: Stationen ohne Figur, die Reise
  würde zur Chronik). Sechs statt fünf Teile, weil der Krieg von 1862 nicht in einen halben Teil passt; Fakten geprüft am 19.12. an
  den Quellen je Teil.

**Abwägung Paket 7, Spanisch (23.12., umgesetzt in 26.12.8):**
- Auf der Liste stand „España en diez días“ (A−), zehn Tage von 711 bis heute. Beim Gliedern wurde daraus ein Lexikon: zehn Tage ohne
  gemeinsamen Faden, drei davon schon in La guerra larga und La noche de los transistores. Gewählt: dieselbe Form mit einem einzigen Faden,
  der vertriebenen Sprache (A). Er reicht von 1492 bis 2019, ist noch in keinem Text der App und handelt von der Zielsprache selbst.
- El Oviedo de todos (B+): die Alternative mit leichterem Ton, bleibt für später.
- **La lengua que se fue**, 7 Teile: 1 Donau 1903 (Pulido trifft Bejarano; schon 1883 auf einem anderen Schiff), 2 Granada 31.3.1492,
  3 der 31. Juli 1492, 4 Ferrara 28.2.1553 (Bibel, ladino und Alltagssprache), 5 Tetuán 6.2.1860 (Alarcón, dann Pulidos Kampagne und das Dekret
  von 1924), 6 Port Bou 13.2.1944 (Saloniki, Bergen-Belsen), 7 Madrid 3.10.2019 (Ende der Antragsfrist und Gründung der Akademie in derselben
  Woche). Klammer: der Anfang von Teil 1 kehrt im letzten Satz wieder; der Schlüssel (Teil 3) wird in Teil 7 aufgelöst.
- *Geprüfte Erzählungen:* Abravanel und Torquemada mit dem Kreuz gelten als Legende, der Text sagt es. Der 9. Av als letzter Tag stimmt nicht
  (31. Juli 1492 = 7. Av 5252, nachgerechnet). Die Schlüssel von Toledo: Romeu Ferré (Sefarad 80, 2020) erklärt ihre Zahl mit einer Mode.
  Nicht aufgenommen: der Satz von Bajazet über den König, der sein Land arm macht (kein Beleg gefunden, der ihn prüft). Der Schlussvermerk der
  jüdischen Exemplare aus Ferrara nennt den 14. Adar 5313; das ist der 28. Februar 1553, nicht der 1. März, der oft genannt wird. Einzug in
  Tetuán: Vilar nennt an einer Stelle den 5., an einer anderen den 6. Februar; genommen ist der 6. wie in den übrigen Quellen.
- *Pflege:* Zahl der bewilligten Anträge mit Stand Oktober 2024.

**Lernfunktionen:** dasselbe Thema über viele Texte, Schlüsselwörter kehren wieder (A, der eigentliche Gewinn); „Bisher“ (A);
Cliffhanger und Vorschau (A−); Personen und Wörter der Reihe, ohne Vorgriff (A−); „Erinnerst du dich?“, eine Frage zu einem früheren
Teil (B+, seit 24.119.0: ab Teil 3 eine je Teil, Textstelle „In Teil …“); Fragen in beiden Sprachen, bei „Fortgeschritten“ zielsprachig (B+,
im Rahmen schon vorgesehen); Karte und Zeitleiste (B); Vorhersage vor dem nächsten Teil (C+); ein Teil pro Tag als Einstellung (C+);
verteilte Stimmen beim Vorlesen (C, wenige Stimmen je Sprache).

**Einleitung (entschieden 28.11.):** zwei Sätze in der Zielsprache mit „Auf Deutsch“, bei „Grundlagen“ deutsch, wie „Bisher“. Sie
sagt, worum es geht, nicht wie erzählt wird; die Form zeigt die App nicht (seit 24.103.0), man soll unvoreingenommen hineinlesen. Beispiel Palme: „Den 28 februari 1986 skjuts
statsminister Olof Palme ihjäl på väg hem från bion. Det här är berättelsen om natten, spåren och frågan som Sverige levde med i 34 år.“

**Themen Schwedisch** (Fakten vor dem Schreiben an Quellen prüfen):
- **Natten på Sveavägen (umgesetzt in 24.98.0):** Palme-Mord, Wie es geschah, 6 Teile, B2: die Nacht, der „33-Jährige“, die
  PKK-Spur, Christer Pettersson, Engström benannt (10.6.2020) und wieder nicht (18.12.2025).
- **Krigsbarnen (A, umgesetzt in 24.101.0 als „Två mammor“, Briefe):** zwei Mütter schreiben sich, 5 Teile, B1. Eines von rund
  70 000 finnischen Kriegskindern in Schweden (1939–45): Abschied, Haparanda, Pflegefamilie, die Sprache vergessen, Rückkehr zu
  einer Mutter, die das Kind nicht mehr versteht. Das Schild sieht alles und versteht keine der beiden Sprachen ganz.
- **Tre generationer (A, umgesetzt in 24.103.0 als „Från hvad till hen“, Familienchronik):** 4 Teile, B1: Rechtschreibreform
  1906 (hvad → vad), du-Reform 1967, Sprachgesetz 2009, „hen“ (SAOL 2015). Sprachwandel an der eigenen Zielsprache.
- **Beredskap (A, umgesetzt in 24.102.0):** viele Stimmen, weil jede eine andere Haltung zur Neutralität zeigt, 6 Teile, B2: Rekrut an der norwegischen
  Grenze, Eisenbahner an den deutschen Urlauberzügen, Journalistin unter Zensur, dänische Juden über den Öresund 1943, die Weißen
  Busse 1945.
- **Mot Amerika (A−, umgesetzt in 24.164.0, Reisetagebuch):** erfundene Familie aus Småland, Hungerjahre 1867–1869, Überfahrt,
  Minnesota, 6 Teile, B1.
- **Sverige på tio dagar (A−):** zehn Tage von 1520 bis zum NATO-Beitritt 2024.
- **Ålandsfrågan 1917–21 (B+)** und **Unionen 1905 (B+):** zwei Unabhängigkeitsfragen, beide ohne Krieg gelöst.
- **Spanienfrivilliga (B+):** erfundener Waldarbeiter aus Norrland unter den gut 500 schwedischen Freiwilligen; Schwedisch über
  Spanien.
- **Fortsetzungen vorhandener Texte (B+):** Vasa (Suche und Hebung 1961), Astrid Lindgren (Pomperipossa 1976, seit 26.12.47 ein Lesetext), Systembolaget (das
  Motbok), Kiruna (die Kirche erzählt, Umzug am 19. und 20. August 2025).
- **Nobels testamente (B+):** der zu frühe Nachruf (oft erzählt, dünn belegt: gehört in „Was ist echt?“), Testament, Streit, 1901.
- **B:** Raoul Wallenberg, Dag Hammarskjöld (Absturz 1961), IFK Göteborg 1982, Hammarby und seine Fans über drei Generationen.

**Themen Spanisch:**
- **La noche de los transistores (A, umgesetzt in 24.101.0):** 23-F, du entscheidest, 5 Teile, B2: jeder Teil endet an einer echten Entscheidung („¿Qué
  harías tú?“: der König vor der Fernsehrede, der Rundfunk, der weitersendet, die Abgeordneten am Boden), der nächste erzählt, was
  geschah. Nicht „Wie es geschah“, das hat schon Palme.
- **La guerra en casa (A, umgesetzt in 24.103.0, Ermittlung):** Bürgerkrieg, 5 Teile, B2: eine Urenkelin heute in Archiven und an
  Orten des Krieges, das Schweigen der Familie. Offen für spätere Reihen: Madrid belagert, Guernica, Kinder ins Ausland, Exil 1939.
- **Los 33 (A, umgesetzt in 24.99.0):** Chile 2010, erfundene Reporterin im Campamento Esperanza, 5 Teile, B1, geht gut aus.
- **El crimen de Cuenca (A, umgesetzt in 24.102.0, die Akte erzählt):** 5 Teile, B2: 1910 verschwindet ein Schäfer, 1918 werden zwei Männer zu 18 Jahren
  verurteilt, 1926 taucht er lebend auf.
- **España en diez días (A−):** umgesetzt mit einem Faden statt zehn Stationen als „La lengua que se fue“ (26.12.8, siehe Abwägung Paket 7).
- **El Oviedo de todos (B+):** 2012 kaufen Fans aus aller Welt Aktien, am letzten Tag steigt Carlos Slim ein.
- **B+:** Gaudís Straßenbahnunfall 1926 mit Rückblenden, „Relato de un náufrago“ neu erzählt, der Streit um das ñ und die
  RAE-Reform 2010, Fortsetzungen zu Campoamor und zum Camino (Reisetagebuch).
- **B:** Boca gegen River 2018 in Madrid, Athletic Club mit nur baskischen Spielern.
- **B−:** Katalonien 2017, nur mit vielen Stimmen und später.

**Sachbuch-Reihen (Wunsch vom 13.12., Form seit 24.147.0):** Bisher hat keine Reihe mehr als 6 Teile oder mehr als 250 Wörter je Teil, und
jede wahre Geschichte steckt in einem erzählerischen Rahmen, meist mit erfundener Figur (Los 33, La guerra en casa). Was fehlt: wahre
Geschichte ohne Rahmen, tief und lang, geschrieben wie ein gutes Sachbuch, in vielen Teilen zum Verschlingen. Neue Form `sachbuch`
(Sachbuch in Fortsetzungen): ein Erzähler, der weiß, wie es ausgeht, und es trotzdem spannend erzählt; Stränge, die getrennt beginnen
und später zusammenlaufen; Exkurse, die erst scheinbar nichts mit dem Thema zu tun haben. Teile mit 300 bis 450 Wörtern (drei bis vier
Minuten), gegliedert in Bücher. Abwägung: eigene Form mit längeren Teilen (A, gewählt: Tiefe braucht Platz, und der Leser kann
Teile ohnehin hintereinander lesen); viele kurze Teile im alten Maß (B: 200 Wörter reichen für eine Szene, nicht für Vorlauf und
Folgen); eine erfundene Figur als Klammer (C: lenkt ab, und genau das soll die Reihe nicht haben).

**La guerra larga (A, Spanisch, B2, 29 Teile in vier Büchern, abgeschlossen; Teile 1 bis 5 in 24.147.0, 6 bis 8 in 24.148.0, 9 bis 12 in 24.149.0, 13 bis 17 in 24.150.0, 18 bis 22 in 24.151.0, 23 bis 26 in 24.158.0, 27 bis 29 in 24.159.0):** der Bürgerkrieg mit Vorlauf ab 1921 und Nachlauf bis heute.
Rahmen: der letzte Heeresbericht vom 1. April 1939. Stränge: das Afrika-Heer und Franco (Annual, Asturien, Putsch, Luftbrücke, Badajoz);
der Name Picasso (der General, der Annual untersuchte, war ein Cousin der Mutter des Malers; Guernica 1937 und 1981); Lorca (Mord 1936,
das Grab, das bis heute niemand gefunden hat); Machado (hisst 1931 in Segovia die Fahne, stirbt 1939 in Collioure); das Gold; Mauthausen.
- *Libro I, Raíces:* 1 El último parte (1.4.1939), 2 Annual (1921), 3 El expediente (1921–23: Picasso, Prieto, die Gefangenen, der
  Putsch vor der Debatte), 4 El dictador (1923–30), 5 Catorce de abril (Jaca, Wahlen, Eibar, Machado in Segovia), 6 La tierra
  (Latifundien, Tagelöhner, die ersten Dekrete).
- *Libro II, La República:* 7 Reformas (Frauenwahlrecht, Kirche, Heer, La Barraca), 8 Sanjurjo y Casas Viejas (1932–33), 9 Las urnas
  (1933, Falange, Dollfuss als Schreckbild), 10 Asturias (1934), 11 Febrero (1936, Streit um die Auszählung, Mola),
  12 Julio (Juan March, Castillo, Calvo Sotelo; das Flugzeug war schon gestartet).
- *Libro III, La guerra:* 13 Dragon Rapide (als `more` angekündigt), 14 Puente aéreo (Bayreuth, Nichteinmischung), 15 Terror (Badajoz, Paracuellos, Lorca),
  16 El oro, 17 Madrid, 18 Gernika, 19 Mayo de 1937 (Barcelona, Nin, Orwell), 20 Ebro y Múnich, 21 La Retirada (Machado),
  22 Casado y el Stanbrook.
- *Libro IV, Después:* 23 Represión, 24 Mauthausen (Rotspanier, Francisco Boix), 25 Exilio (México, niños de Rusia), 26 Cuelgamuros,
  27 Transición y amnistía (1977), 28 Guernica vuelve (1981), 29 Las fosas (Emilio Silva 2000, Gesetze 2007 und 2022, Franco exhumiert 2019).
- *Erfahrungen aus Buch I:* Teile mit 360 bis 410 Wörtern; je Teil rund 30 neue Wörterbucheinträge, vor allem Namen und Fachwörter
  (alto comisario, cacique, jornalero). Wörter der Reihe nur mit passender erster Bedeutung (golpe zeigt „Schlag“, parte „Teil“).
- *Erfahrungen aus Buch II und III:* Mehrzahlformen, die zugleich Verbformen sind (cazas, fusiles, reservas, sacas), und Wörter mit
  anderer Hauptbedeutung (gala, regulares, junta) zeigen im Text die falsche Bedeutung: eigener Eintrag oder Satz umformulieren.
  Mehrzahl auf -iones und Wörter mit Akzent (catalanes, aviones) brauchen eigene Formzeilen; kein Semikolon in Klammern.
  Verbreitete Erzählungen an den Quellen prüfen, bevor sie in den Text kommen (Pasionarias Abschiedsrede fiel nicht beim Umzug).
  Quellenangaben ohne Datum, wenn die Quelle keines nennt. CHANGELOG, Commit und Antworten im Chat ohne Inhaltsangabe (Wunsch des Nutzers).
- *Erfahrungen aus Buch IV, erste Lieferung:* Substantive, die das Wörterbuch sonst als Verbform liest (condena, documento,
  relaciones), brauchen eigene Einträge; ebenso Cruzada (sonst Partizip von cruzar) und restos (sonst „Rest“). „comprometido“ zeigt
  zuerst „verlobt“: im Text umformuliert. Verbreitete Erzählungen geprüft: Companys wurde nach Solé i Sabaté von deutscher Militärpolizei
  festgenommen, nicht von der Gestapo (im Text „la policía alemana“); ob Serrano Suñer die Deportation nach Mauthausen erbat, ist
  umstritten (Pike: kein Beleg, Hernández: Verantwortung belegt), der Text sagt das; die Zahl der Häftlinge am Bau von Cuelgamuros ist
  unbekannt (2000 bis 20 000 je nach Quelle, Ruiz Casero 2023: nicht feststellbar).
- *Erfahrungen aus der zweiten Lieferung von Buch IV:* Verben, deren erste Bedeutung im Satz falsch wirkt (aprobar zeigt
  „bestehen“, reclamar „sich beschweren“), im Text ersetzt (vota sí, recibe, piden); „reconoció“ hat eine eigene Formzeile („erkannte an“).
  Zahlen mit Stand und Quelle: Exhumierungen in Cuelgamuros seit Juni 2023, Anfragen aus dem Baskenland 1997 und 2026, Steinmeier in
  Gernika im November 2025. Verbreitete Erzählung geprüft: Das Guernica „kehrte“ 1981 nicht zurück, es war nie in Spanien; der Text sagt das.
- *Stand nach 24.159.0:* Reihe abgeschlossen, 29 Teile, ohne `more`. Karte „Alle 29 Teile gelesen“, Übersicht „29 Teile“ mit
  „Von vorn lesen“, Ende des letzten Teils „Du hast alle 29 Teile gelesen“ (geprüft mit allen Teilen gelesen). Jeder Teil ab 3 hat eine
  Frage zu einem früheren Teil, Teil 29 zum Rahmen in Teil 1. Inhalt der Lieferung: 23 bis 26 wie oben; 27 Transición y amnistía
  (Juan Carlos, Suárez, Reform und Referendum, Carrillo mit Perücke und der Streit um Paracuellos nach Preston und Ruiz, Atocha,
  Legalisierung des PCE, Pasionaria, Wahlen, Amnestiegesetz mit Camacho und Artikel 2 e und f), 28 Guernica vuelve (MoMA, Francos
  Anfrage 1969, Dumas und die „libertades públicas“, 23-F, Flug vom 9.9.1981, Casón, Reina Sofía, Anfragen aus Bilbao, Herzog 1997,
  Bundestag 1998, Steinmeier 2025), 29 Las fosas (Silva und Priaranza 2000, ARMH, Gesetz 2007, Garzón 2008 und Urteil 2012, Franco
  2019 nach Mingorrubio, Gesetz 2022, Krypten seit 2023, Manuel Lapeña gestorben 2021, Lorcas Grab, Schluss mit dem letzten Heeresbericht).
- *Pflege:* Zahlen mit Stand (Exhumierungen in den Krypten, Anfragen für das Guernica, Suche nach Lorca) bei Bedarf nachführen;
  Quellen nennen den Stand. Neue Teile nur, wenn eine Fortsetzung gewünscht ist (dann `books` und `more` wieder setzen).
- *Arbeitsweise je Lieferung (für künftige Reihen):* je Teil mehrere Suchen, Fakten nur mit Quelle; schreiben; `node tools/reihe.js es guerralarga <erster neuer Teil>`
  bis „Ohne Wörterbucheintrag (0)“, keine auffällig lange Antwort und je neuer Teil eine Frage zu einem früheren Teil; die Liste der
  Verbformen lesen; neue Verben mit `node tools/verbformen.js` gegen die Listen prüfen, dann `--write`; ändern sich erzeugte Fassungen,
  lesen und `node tools/kombinationen.js --write`. Der erste neue Teil übernimmt `more.hook` als `hook`, `recap` fasst den Teil davor zusammen.

**Bewusst nicht (D):** Katastrophen als tägliche Lektüre (Estonia, Tsunami), erfundene Geschichten über echte Opfer, erfundene
Zitate echter Personen.
