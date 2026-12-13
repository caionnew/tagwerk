# Inhalte pflegen

Alle Inhalte liegen als Daten in `src/data/` und sind ohne Programmierkenntnisse erweiterbar. Nach jeder Änderung: `npm run build && npm test`. Die Tests prüfen Format, Doppelungen und ob jedes angezeigte Wort im Wörterbuch steht.

## Satzbank (`src/data/content.js`)

Je Sprache und Thema ein Textblock, eine Zeile pro Satz:

```
Deutsch | Zielsprache | Lücke | Hinweis | Alternativen
Ich weiß, dass er heute nicht kommt. | Jag vet att han inte kommer idag. | | |
Ich bleibe zu Hause, weil … | Jag stannar hemma eftersom jag inte mår bra. | | | Jag stannar hemma för att jag inte mår bra.
```

- **Lücke**: Wort für Lückenaufgaben; weitere richtige Füllungen mit `/` (`gick/for`). Muss im Zielsatz vorkommen. Jede Füllung muss in den Lückensatz passen, und der Satz, der so entsteht, gilt auch beim Übersetzen (Test seit 24.131.0): „skrivs“ in „Hur ___ det?“ braucht „Hur skrivs det?“ in den Alternativen; „Nos olvidamos“ passt nicht in „___ por completo su cumpleaños“ (dort fehlte das de) und steht darum nicht in der Lücke.
  - **Norm (nur Perfecto/Indefinido):** `ES:` vor einer Form heißt „gilt nur in Spanien“, `LA:` „nur in Lateinamerika“, ohne Zeichen gilt sie in beiden (`ES:he perdido/LA:perdí`, `he estado/LA:estuve`). Ein Satz mit solchen Formen fragt bei jeder Aufgabe eine Norm ab („wie in Spanien“, „wie in Lateinamerika“), die Form der anderen ist „fast richtig“ und zählt beim Thema als Fehler. Ganze Alternativen bekommen die Norm der markierten Form, die sie enthalten; jede markierte Form muss darum in mindestens einer Fassung vorkommen, und eine Alternative darf nicht Formen beider Normen mischen. Markieren nur mit klarem Zeitrahmen: `ES:` für das Perfecto bei hoy, esta mañana, ya (in Lateinamerika meist Indefinido), ohne Zeichen für Erfahrung und Andauerndes (nunca, alguna vez, todavía no, este año: in Lateinamerika beides), `LA:` für das Indefinido in beiden Fällen. Sätze ohne Zeitangabe (He perdido mis llaves, Ya te lo he dicho) nicht markieren: Auch in Spanien geht dort beides, je nachdem, wann es war. Sätze nur mit `LA:` (Erfahrung) fragen immer „wie in Spanien“ ab, in Lateinamerika gälte dort beides. **Sätze mit zwei Zeitrahmen** (Ayer llovió todo el día, pero hoy ha salido el sol): die Lücke in der Hälfte mit Norm; in den beiden Hälften verschiedene Verben, sonst stünde die markierte Form der einen Norm (salió) auch in der anderen Hälfte, und die Fassung bekäme keine Norm (ein Test prüft das). Wörter so wählen, dass sie in Spanien und Lateinamerika gleich heißen (kein coche, móvil, coger), denn die Fassung für Lateinamerika entsteht nur durch die Zeitform; darum bringen solche Pakete wenige neue Wörter (`tools/vielfalt.js` meldet das, hier mit Absicht).
- **Hinweis**: nur, wenn er die Lösung nicht verrät (etwa die Grundform). Bei „Fortgeschritten“ erscheint er erst auf Tipp. Gleiches gilt für das Muster der Verbalperiphrasen (`PERI_ES`): Weil es dann verdeckt ist, zählt dort jede richtige Füllung, die zum deutschen Satz passt (no ha parado de llover, seguía durmiendo, rompió a llorar), nicht nur die mit dem Muster.
- **Alternativen**: weitere richtige Übersetzungen, getrennt mit `;;`. Was für jeden Satz gilt, prüft die App selbst und gehört nicht hierher: Groß- und Kleinschreibung, Satzzeichen, „i dag“/„idag“, Zahlen als Wort oder Ziffer, „jobba“/„arbeta“, „mejl“/„mail“, „mor“/„mamma“, „far“/„pappa“, „madre“/„mamá“, „padre“/„papá“, „ta“ oder „gå en promenad“ statt „promenera“, ein fehlendes „har“/„hade“ vor dem Supinum im schwedischen Nebensatz (att han aldrig fått mejlet), „behöver“ statt „måste“, wenn der deutsche Satz im Präsens „muss“ oder „müssen“ sagt (nicht bei Vermutungen wie måste ha tappat, måste vara, nicht verneint; als Lücke im Thema Modalverben dagegen als Lückenfassung „måste/behöver“) und ein betontes spanisches Subjektpronomen, wenn der deutsche Satz dieselbe Person nennt und die Verbform passt, am Satzanfang, vor dem Verb oder direkt danach (Creo que él tiene razón, ¿Qué harías tú?, ¿Me diría usted …?; das große Sie mitten im Satz ist usted, nicht ella). Ebenso Doppelschreibungen, die beide richtig sind (i stället/istället, över huvud taget/överhuvudtaget, en seguida/enseguida, sólo/solo; seit 24.130.0 in `norm`) und „el pasado invierno“ für „el invierno pasado“ bei Zeitangaben (seit 24.130.1). Gehören dagegen hierher: Was das Deutsche offenlässt, in jeder Lesart (Oma = mormor und farmor, ihr = vosotros und ustedes); andere Wortstellungen (auch die Zeitangabe vorn oder hinten: Ayer no dormí bien / No dormí bien ayer; im Schwedischen vorn nur mit dem Verb an zweiter Stelle: I morgon ringer jag; ya vorn oder nach dem Verb: Ya se lo he dicho / Se lo he dicho ya; por favor an jeder Stelle, an der es stehen kann, vor allem dort, wo der deutsche Satz „bitte“ hat), Synonyme, Varianten aus Lateinamerika, wo sie dort üblich sind (perdí statt he perdido, carro, celular). Ändern zwei Alternativen dieselbe Stelle auf verschiedene Weise, eine die Form, die andere das Wort (te planteaste, has pensado en), gehört auch die Verbindung dazu (pensaste en); aus der Lücke allein kann die App sie nicht ableiten.
  - **Gleichwertige Wörter finden (seit 24.130.0):** `node tools/gleichwertig.js sv|es [Thema]` setzt in Zielsatz und Alternativen Wörter aus festen Klassen ein (bör/borde, eftersom/därför att, trots att/fast/även om, läkare/doktor, tala/prata; completamente/totalmente/por completo/del todo, todavía/aún, empezar/comenzar, después de/luego de/tras, nach Lateinamerika coche → carro, piso → departamento) und listet, was nicht gilt. Viele Klassen passen nur in manchen Sätzen (mycket heißt auch viel, luego auch später), darum jede Zeile lesen. Nicht als Alternative: Wörter mit anderer Nuance (bastante ist ziemlich, nicht sehr; faktiskt ist tatsächlich, nicht wirklich), gehobene Seltenheiten (närapå, emellanåt) und Vereinfachungen der Zeitenfolge (que no me invitaran für „eingeladen hatten“).
  - **Kombinationen bildet die App selbst (seit 24.83.0):** Ändern zwei Alternativen verschiedene Stellen, die sich nicht berühren (lyfta frågan / under mötet), gilt auch beides zusammen; dafür reicht je eine Alternative pro Stelle. Was eine Alternative zusammen ändert, bleibt zusammen (la sesión … tensa). Eine Alternative mit mehr als zwei geänderten Stellen kombiniert sie nicht. Ebenso im Spanischen die Form auf -se zu jeder auf -ra (lloviese, hubiésemos, auch hubiese im Hauptsatz einer Bedingung in der Vergangenheit, das lässt die RAE zu); die -se-Fassungen müssen darum nicht mehr in den Alternativen stehen. Seit 24.137.0 stellt die App im Spanischen außerdem Nebensatz und Zeitangabe um: „Si no lloviera, saldríamos a pasear.“ gilt auch als „Saldríamos a pasear si no lloviera.“, „Se quedó ciego después del accidente.“ auch als „Después del accidente, se quedó ciego.“, ebenso jede Alternative und Kombination. Diese Fassungen gehören nicht in die Alternativen. Seit 24.145.0 auch „hace“ und „desde hace“ mit Zeitspanne vorn oder hinten (Nos casamos hace dos años / Hace dos años, nos casamos; Desde hace años se dedica …), nicht aber „Hace tres años que …“. Nicht erfasst und darum weiter als Alternative: Adverbien in der Mitte (No he tenido tiempo todavía), Angaben mit por (por el calor), Umstellung über y, pero oder einen Nebensatz hinweg und alles in Fragen. Ist eine erzeugte Fassung falsch, steht sie mit `nicht:` in den Alternativen (`nicht: Quisiese un café.`, `nicht: Fuese está lloviendo a cántaros.`: quisiera als Bitte und fuera als „draußen“ haben keine Form auf -se). Nach jeder Änderung an Sätzen oder Alternativen meldet `tests/unit/kombinationen.test.js` neue Fassungen; alle lesen, falsche ausschließen, dann `node tools/kombinationen.js --write`. Bei Sätzen, die als Wortkästchen kommen (Themen mit Wortstellung), zählt das doppelt: Dort gibt es kein „Meine ist auch richtig“, also gehört jede richtige Reihenfolge der gegebenen Wörter hierher, im Schwedischen bei einem Nebensatz vorn auch der Hauptsatz vorn (Test; im Spanischen nicht, wenn ein Pronomen dann vor seinem Bezugswort stünde), und ein Adverb wie länge im Nebensatz vor dem Verb wie hinter dem Partizip (trots att hon länge har bott, har bott länge).
  - **Deutsches Perfekt im Schwedischen (seit 24.125.0):** Ohne feste Zeitangabe gilt die schwedische Fassung mit har neben dem Präteritum (Zum Glück hat niemand etwas gemerkt: märkte ingen, har ingen märkt); beide in die Alternativen. Mit fester Zeitangabe (gestern, 2019, när?) oder in einer Erzählung im Präteritum nur das Präteritum. Fehlt die Fassung mit har, vergleicht die Rückmeldung mit dem Präteritum und nennt bei „hade märkt“ das richtige „märkt“ als Fehler.
  - **Typischer Fehler (seit 24.88.0):** `falsch:` vor einem Satz in den Alternativen nennt einen Fehler, den man wirklich macht (`falsch: Styrelsen måste träffa ett beslut …`). Er weicht vom Zielsatz nur in der Lücke ab und ist eindeutig falsch, nicht bloß seltener. Daraus wird eine Aufgabe „Finde den Fehler“; `tests/unit/kollok.test.js` prüft, dass er beim Übersetzen nicht gilt. Bisher nur im Thema „Feste Verbindungen“.
  Im Hördiktat zählen die Alternativen nicht, dort gilt nur der Zielsatz, den man hört.
- **Niveau** (optional, sechste Spalte): `A2`, `B1` oder `B2`. Fehlt es, schätzt `estLevel()` nach Länge, Nebensätzen und anspruchsvollen Formen. Für „Fortgeschritten“ zählt diese Angabe.
- **Erklärung** (siebte Spalte; die sechste darf dafür leer bleiben): erscheint bei falscher Antwort statt der allgemeinen Regel des Themas. Jeder Satz hat eine (`tests/unit/content.test.js` prüft das). Sie nennt die Regel am Satz selbst (… att han inte kommer, nicht nur „inte vor dem Verb“), höchstens etwa 160 Zeichen. Sie geht auch der allgemeinen Diagnose („Perfekt mit har“) vor, weil die nur sieht, ob „har“ fehlt.
- **Feste Wendungen**: Weicht das Bild vom Deutschen ab (Ende der Welt → hela världen), steht es in der Erklärung als `(wörtlich: nicht die ganze Welt)`, ohne weitere Klammern darin. Beim ersten Kontakt erscheint es als Hinweis zur Lücke (bei „Fortgeschritten“ auf Tipp), danach nicht mehr; sonst ließe sich die Lücke nur raten. Steht das Bild schon im deutschen Satz (zwei Fliegen → två flugor), braucht es keins. `tests/unit/content.test.js` prüft das für alle Redewendungen über das Wörterbuch: Die Bedeutung des Lückenworts muss im deutschen Satz stehen, sonst braucht die Erklärung „wörtlich:“. Das gilt in jedem Thema, nicht nur bei den Redewendungen (nu en gång = halt, wörtlich: nun einmal).
- **Herkunft einer Wendung**: nur, wo sie belegt ist und sich in einem Satz erklären lässt, als `(Herkunft: …)` ganz am Ende der Erklärung, ohne Klammern darin, höchstens etwa 190 Zeichen. Sie erscheint als eigene Zeile unter der Lösung, beim ersten Kontakt auch bei richtiger Antwort, danach bei falscher. Keine Volksetymologie und keine Legenden: Wo die Quellen mehrere Theorien nennen oder nur eine Geschichte erzählen (el quinto pino, tomar el pelo, hablar por los codos), bleibt sie weg. Bisher bei ingen ko på isen, ana ugglor i mossen, buscarle tres pies al gato, dar gato por liebre, un cero a la izquierda.
- Die Kennung eines Satzes ist ein Hash des Zielsatzes. **Einen Zielsatz zu ändern, setzt seinen Lernstand zurück.** Tippfehler im Deutschen sind unkritisch.

Themen (Schlüssel wie `bisats`, `subjuntivo`) und ihre Regeltexte stehen in `TRAPS` in `src/js/part_head.js`. `short` ist die fette Einleitung im Themenblatt und bleibt kurz (etwa ein Satz); wo mehrere Formen nebeneinanderstehen, zeigt `table` sie als kleine Übersicht (Zeilen aus Form, Gebrauch, Beispiel; bisher bei „werden“ und den Verbalperiphrasen), `rule` ergänzt danach nur noch, was nicht in die Übersicht passt.

### Neue Satzpakete: Abwechslung

Neue B2-Sätze kommen in Paketen (Fahrplan in [IDEEN.md](IDEEN.md#inhalte-satzpakete-ab-2456)). Damit nicht wieder dieselben Alltagswörter dominieren: je Paket eine Liste fehlender Wörter aus Häufigkeitslisten (Rang 1500 bis 8000), jeder Satz enthält mindestens eines; Sachgebiete mischen; eher 9 bis 16 Wörter; Subjekte abwechseln (nicht meist „jag“/„yo“). Nach dem Einfügen `node tools/build.js && node tools/vielfalt.js` (misst gegen `origin/main`: neue Inhaltswörter, Länge, Satzanfänge). `tests/unit/content.test.js` prüft dauerhaft: kein Zwei-Wort-Anfang unter den B2-Sätzen öfter als achtmal, höchstens ein Fünftel beginnt mit der ersten Person.

Aus Paket 6 („wohl“: Futur der Vermutung, `conjetura`): Die Lücke ist immer die Form der Vermutung (será, habrá llovido, serían, habría salido), der Hinweis die Grundform. Zu jedem Satz gehören als Alternativen deber de mit Infinitiv (debe de ser, debía de estar) und probablemente mit Präsens oder Perfekt; seguramente gilt von selbst wie probablemente. Der deutsche Satz sagt „wohl“, „dürfte“ oder „mag ja“, damit das bloße Präsens falsch ist (Es el cartero sagt nicht „wohl“). Im Thema gibt es kein „Fehler finden“: Das Präsens statt des Futurs ist richtiges Spanisch, nur ohne Vermutung.

„Fehler finden“ nimmt Sätze aus der Satzbank auf: im Spanischen jeden Satz im Thema Subjuntivo, dessen Lücke ein Subjuntivo Präsens ist (eingesetzt wird der Indikativ), und Indefinido mit Zeitpunkt im Thema Perfecto (eingesetzt wird das Perfecto). Darum dort nur Auslöser, nach denen der Indikativ sicher falsch ist (para que, ojalá, antes de que, dudo que, no … ningún …); nicht als Lücke: Relativsätze in Fragen (¿Conoces a alguien que …?) oder el hecho de que, die beide Modi zulassen. Indikativ-Gegenbeispiele (aunque mit Tatsache, está claro que) dürfen ins Thema; sie werden nicht zu Fehlern.

Zwei Fallen aus Paket 4: Eine Lücke aus mehreren Wörtern (ska inte behöva) darf keine Inversion enthalten, sonst steht sie nicht zusammenhängend im Satz; das Subjekt dann nach vorn stellen. Und Formen mit zwei Bedeutungen prüfen, was das Wörterbuch anzeigt (händer erscheint als „Hände“, nicht als „geschieht“); passt es nicht, den Satz umbauen oder einen eigenen Eintrag anlegen. Falsche Freunde nur, wo die ähnliche Form wirklich in die Irre führt (Tal/tal, Laden/lada), nicht bei Wörtern, die dasselbe bedeuten (also/alltså).

Aus Paket 9 (Relativsätze, `relativ`): Die Lücke ist das Relativwort (som, vars, vilket, där; que, la que, lo que, cuyo) und steht genau einmal im Satz; ein zweites „som“ oder „på“ (… på hela gymnasiet) macht sie mehrdeutig (Test). Jedes andere richtige Relativwort in die Alternativen (que, el que, el cual, donde; som mit Präposition am Ende, als Objekt ganz ohne som), den typischen Fehler als `falsch:` (vad statt vilket oder som, quien statt que ohne Komma, que ohne Präposition, cuyo nach dem Besitzer). „Finde den Fehler“ entsteht daraus nur bei gleich vielen Wörtern (`bankSpotsWrong`, `WRONG_TOPICS`): „vad hände“ statt „vad som hände“ zählt beim Übersetzen als falsch, gibt aber keine Aufgabe. Kein Hinweis, der die Lösung nennt: „Grundform: cuyo“ verriete „cuyo jardín“, darum ohne Hinweis. Rechtschreibung nach der Ortografía von 2010 (crie, crio, guion ohne Akzent); die alte Form (crié) als Alternative mit Wörterbucheintrag „alte Schreibung“. Gleiche Grundform, verschiedene Verben (sticka: stricken schwach, stechen stark in `SV_STRONG`): die Formen der schwachen Bedeutung von Hand eintragen (stickade, stickat), sonst leitet das Wörterbuch stack und stuckit als „stricken“ ab. Der erste Entwurf kam auf 28 % neue Inhaltswörter: Relativsätze brauchen viele Alltagsrahmen (der Film, den …; das, was du sagst). 40 % erst, nachdem je 31 Sätze genauere Nomen bekamen (förort, frisersalong, jordbävning; cerrajero, faro, desprendimiento).

Aus Paket 8 (Feste Verbindungen, `kollok`, Wortschatz-Thema): Die Lücke ist das Verb der Verbindung, gebeugt wie im Satz (tog, cometió, äger rum). Die Erklärung beginnt mit der Verbindung im Infinitiv, einem Gleichheitszeichen und dem Deutschen („fatta ett beslut = eine Entscheidung treffen.“); daraus nennt die Prüfung ein anderes Verb beim Namen („„ett beslut“ geht nicht mit göra.“). Darum jedes andere richtige Verb in die Alternativen (ta ett beslut, presentar una denuncia), sonst hieße es „geht nicht mit ta“. Die deutsche Lehnübersetzung (träffa ett beslut, tirar conclusiones) steht als `falsch:` da, wo sie sich als ein Wort in der Lücke einsetzen lässt. Das Verb ist fast immer ein Alltagswort; die 40 % neuen Inhaltswörter kamen erst mit genaueren Nomen und Ergänzungen (om sammanslagningen, till kräftskivan, malecón, ensayo clínico), und auch die 41 Verbindungen aus dem Generator bekamen dabei längere Sätze.

Aus Paket 7: In den Wortstellungs-Themen (bisats, inversion, partikel) kommt ein neuer Satz als Wortkästchen; jede Umstellung derselben Wörter, die richtig ist (Nebensatz vorn: Eftersom … bytte hon bransch; Zeitangabe, Ort oder Objekt vorn: I Stockholm har hyrorna …, Om äldreomsorgen pratar …), gehört in die Alternativen. Im Thema Präteritum oder Perfekt muss die Lücke zusammenhängend im Satz stehen: bei Inversion das Subjekt mit hinein (har vi knappt använt) oder den Satz so bauen, dass Hilfsverb und Supinum beisammenstehen (Taket hade redan rasat när …). Ins Wörterbuch kommen nur Grundformen von Verben (ärva, inviga, anlägga); die Formen leitet es ab, die Gruppe steht in `src/js/verbformen.js`, wenn das Wörterbuch noch keine Form kennt (tests/fixtures/verbformen.txt zeigt sie).

Aus Paket 5: Bei Objektpronomen (Wörter legen) kommt „le“ als Ablenkwort dazu, sobald lo/la/los/las im Satz steht; darum kein lo für eine männliche Person, sonst wäre le (Leísmo) auch richtig. Steht im Deutschen „ihn“, das Bezugswort in Klammern nennen (Ich kann ihn (den Schlüssel) nicht finden). Bei gustar & Co. setzt „Fehler finden“ die andere Zahl ein; darum keine Sammelnamen (la mayoría de) und keine Subjekte aus zwei Teilen, bei denen beide Zahlen gingen. Verwandtschaftswörter wie tía, hija, prima ohne Grundform eintragen (Tante ist ein anderes Wort als Onkel), sonst zählt eine Verwechslung als Formfehler. Erklärungen im Wörterbuch, die nicht als Lückenhinweis erscheinen sollen, in Klammern setzen (cocina = Küche (auch: kocht)).

Plural im Wörterbuch kennzeichnen (`hyror|hyra|Mieten (Plural)`): „Fehler finden“ setzt bei hans/hennes/deras im Nebensatz die falsche Form sin/sitt/sina nach Genus und Zahl des folgenden Nomens ein und erkennt die Mehrzahl an diesem Vermerk.

## Wörterbuch (`src/data/gloss.js`)

Eine Zeile pro Form: `Form|Grundform|Deutsch`. Verbformen der Generatoren erzeugt `buildGloss()` selbst; Konjugationstabellen stehen in `src/js/generators.js`. Fehlt ein Wort, nennt `tests/unit/dictionary.test.js` es beim Namen.

## Weitere Inhalte

| Datei | Inhalt |
|---|---|
| `src/data/kultur.js` | Land & Leute: Kategorie, Titel (Zielsprache), Text, Beispielsatz, optional Varianten mit Flagge, Karte und passende Lesetexte (`txt`) |
| `src/data/terms.js` | Grammatik- und App-Begriffe zum Antippen; Suchmuster als regulärer Ausdruck, Erklärung und Beispiel je Sprache |
| `src/data/fundstueck.js` | Feste mit Datumsfunktion (bewegliche Feste über `easter()`), falsche Freunde, Begrüßungen |
| `src/js/forms.js` | Genus-Wörter, Fehler-finden-Rahmen, Umbauen, Uhrzeiten |
| `src/js/generators.js` | Grammatik-Generatoren (Adjektivendungen, Pluralklassen `PLURAL_SV`, Zeitformen, Konjugation, ser/estar, Verbalperiphrasen `PERI_ES`, por/para, Konnektoren `VERB_SV`/`VERB_ES` (feste Verbindungen seit 24.88.0 in der Satzbank, Thema `kollok`), Verben mit Präposition `PREP_SV`/`PREP_ES`, Nomen tauschen `SWAP_ES`/`SWAP_N_ES`). Jeder Generator braucht mindestens 36 verschiedene Aufgaben, dreimal die Wiederholungssperre; `tests/unit/variety.test.js` prüft das |
| `src/data/geo.js` | Kartendaten, **nicht von Hand bearbeiten**: `npm run geo` erzeugt sie aus Natural Earth |

## Karten

Karten hängen an Einträgen in `kultur.js`: `map:{ v:'hisp' | 'nord' | 'iber', g:[[…Ländercodes Gruppe 1], [… Gruppe 2]], ctx:[…], pts:[…], soft:[Gruppen heller], half:[einzelne Gebiete heller] }`. Gruppe *i* bekommt dieselbe Farbe wie der Punkt an Variante *i*. Ländercodes und Orte stehen in `tools/build_geo.js`; neue Orte dort ergänzen und `npm run geo` ausführen.

Der Ausschnitt `iber` zeigt Spanien mit seinen autonomen Gemeinschaften, Schlüssel nach ISO 3166-2 (`ES-CT` Katalonien, `ES-GA` Galicien, `ES-PV` Baskenland, `ES-NC` Navarra, `ES-CE` Ceuta usw.), dazu `AND` für Andorra; die Kanaren (`ES-CN`) stehen im Kasten unten links. Grundlage sind die Provinzen aus Natural Earth „admin 1“ (10m, gemeinfrei), zusammengelegt mit topojson. Die Datei ist rund 40 MB groß und bleibt außerhalb von Git; den Befehl zum Laden nennt der Kopf von `tools/build_geo.js`. `half` färbt ein Gebiet heller, wenn die Aussage dort nur für einen Teil gilt (Baskisch im Norden Navarras).

Eine Region innerhalb eines Landes auf den anderen Karten (bisher Schonen) färbt `clip:{ k:'SWE', p:'skaneClip', g:0 }`: das Land, beschnitten auf ein grobes Polygon aus `build_geo.js`, in der Farbe von Gruppe *g*. Das Polygon im Uhrzeigersinn angeben, sonst deutet d3-geo es als „alles außer“. Für ganze Länder reicht `g`; Regionen nur, wenn ihre Grenze für die Aussage zählt und auf der Karte noch sichtbar ist.

### Projektionen

Gewählt nach Messung, nicht nach Gewohnheit: `node tools/projection_check.js` berechnet für alle Grenzpunkte der dargestellten Länder die Tissot-Indikatrix aus der numerischen Jacobi-Matrix (Flächenfaktor σ = ab, Winkelverzerrung ω = 2·arcsin((a − b)/(a + b))).

| Ausschnitt | Projektion | Flächenfehler max/min | ω max | Begründung |
|---|---|---|---|---|
| Amerika und Spanien | Lambert flächentreu azimutal, Mitte 57,5° W 10° N | 1,00 | 22° | Die Karte färbt Länder ein, also flächentreu. Der Ausschnitt ist ungefähr kreisförmig; Mittelpunkt per Minimax über ω, jedes Land gleich gewichtet (`--search`). Bisher Plattkarte: Flächenfehler 1,78, ω max 33°. |
| Norden | Transversale Mercator, Mittelmeridian 15° O (wie SWEREF 99 TM) | 1,018 | 0° | Winkeltreu und deckungsgleich mit schwedischen Karten; der Flächenfehler von 1,8 % ist nicht sichtbar. |

Mercator scheidet für beide aus: Über den amerikanischen Ausschnitt beträgt sein Flächenfehler 3,18.

## Qualitätsregeln für Texte

Ruhig und sachlich, keine Ausrufezeichen, keine Füllwörter, Fakten nur, wenn sie stabil sind (keine Tagespolitik). Kulturkarten verknüpfen immer Sprache mit Inhalt und haben einen übernehmbaren Beispielsatz ohne deutsche Klammerzusätze im Zielsatz.

### Land & Leute: was hinein gehört

- **Ein Gedanke je Karte, den es sonst in der App nicht gibt.** Neue Wortvarianten nach Land (coche, carro, auto) bringen ab der fünften wenig; besser sind andere Arten von Unterschied: gleiches Wort mit anderer Bedeutung (tortilla), anderer Stilebene (coger), anderer Aussprache (seseo, skånska).
- **Abgrenzung:** Falsche Freunde (Deutsch–Zielsprache) stehen in `fundstueck.js`, Redewendungen in der Satzbank (Thema „Redewendungen“), längere Geschichten in den Lesetexten. Eine Karte wiederholt keinen dieser Einträge; gibt es einen passenden Lesetext, verlinkt sie ihn mit `txt`.
- **Karte nur, wenn sie etwas zeigt:** regionale Verteilung, die man sich über das Bild merkt. Länder, für die die Quellen nicht übereinstimmen, bleiben grau statt geraten.
- **Quellen:** Regionalangaben aus dem DLE (Länderkürzel der Bedeutung) oder der RAE-Ortografía, Geschichte aus Fachliteratur. Im Text steht nur, was die Quelle trägt.

### Grammatik-Begriffe

Ein Begriff bekommt eine Fassung für jede Sprache, in deren Erklärungen er vorkommt (Themen, Satzbank, Wörterbuch), mit Beispiel in dieser Sprache. `tests/unit/terms.test.js` meldet Begriffe, die in einer Sprache vorkommen, aber dort keine Fassung haben. Die Liste unter „Üben“ zeigt nur die Begriffe der gewählten Sprache.

## Bausteine der Generatoren

Wortstellung (`inte`), Fehler finden und Umbauen auf Schwedisch ziehen aus `VP_SV` in `src/js/generators.js`.

Fehler finden (`src/js/forms.js`): Jede Aufgabe entsteht als fehlerhafter Satz mit genau einer Fehlerstelle und dem richtigen Satz dazu. Rund 40 % kommen als richtiger Satz (`spotVariant`), damit man das kritische Wort prüfen muss, statt es nur zu suchen; die Erklärung muss deshalb für beide Fälle passen (sie beschreibt die Regel am richtigen Satz). `fix` nur, wo die Verbesserung nicht aus dem Finden folgt (Subjuntivo, Indefinido, Präteritum, bestimmte Form, sin/hans, Präposition, Konnektor); bei Paaren (ser/estar, por/para, en/ett, gusta/gustan, Stellung) bleibt es beim Antippen.

Die Fehlerarten stehen in `SPOT_CATS`, je Sprache sieben. Neue Arten nur aus Quellen, bei denen der eingesetzte Fehler sicher falsch ist: Generatoren mit festem Gegenstück (ser/estar, por/para), Auswahllisten mit genau einer richtigen Option (`PREP_*`, `VERB_*`, über `spotChoice`) oder Sätze der Satzbank mit eindeutiger Regel (Subjuntivo nach festen Auslösern, Indefinido mit Zeitpunkt, gustar in Einzahl/Mehrzahl, hans/hennes dort, wo „sin“ nicht stehen kann). Nicht eindeutig und deshalb nicht dabei: sin → hans (geht auch, dann mit anderem Besitzer), „me da igual“ → „me dan igual“. Auswahl (`spotWeights`) nur über Wahrscheinlichkeiten, keine festen Regeln (die durchschaut man): Grundgewicht 1, Satzbank-Arten mit weniger als 12 Sätzen anteilig weniger; mal 0,5 bis 2 nach der eigenen Fehlerquote im Thema (30 Tage, geglättet); mal ½ für die Art der letzten Aufgabe (`DB.used.spotLast`, geschrieben von `makeFresh` über `seen()`). Richtig oder fehlerhaft entscheidet jedes Mal unabhängig der Zufall.

Eine Zeile aus `VP_SV`:

```
['plockar', 'svamp', ['aldrig', 'alltid', 'ofta'], ['sammle', 'sammelst', 'sammelt', 'sammeln', 'sammeln'],
 '{S} {V} {A} Pilze', '{s} {A} Pilze {V}', 'På hösten', 'Im Herbst']
```

Verb im Präsens, Rest des Satzes, erlaubte Adverbien, deutsche Verbformen (ich, du, er/sie, wir, sie), deutscher Hauptsatz, deutscher Nebensatz (Verb am Ende), Satzanfang auf Schwedisch und Deutsch für die Inversion. Regeln: nur Verben aus einem Wort (keine Partikelverben wie „tycker om“), deutsches Verb in beiden Vorlagen dieselbe Form (kein „kaufe … ein“ / „einkaufe“), „inte“ nur, wo „nicht“ im Deutschen passt (bei unbestimmten Objekten wäre es „kein“). Spanisch: `ES_DAY` und `ES_VP` in `src/js/forms.js`, Infinitiv und Ergänzung; unregelmäßige Formen kommen aus `IRR_ES` und `PART_IRR`. Die Ergänzung muss zu jeder Person passen (also „a los abuelos“, nicht „a su madre“, das bei tú schief wäre). Dasselbe gilt für `CONJ_COMP` in `src/js/generators.js` (Verbformen): Jedes Verb aus `IRR_ES` und `REG_ES` braucht dort eine Ergänzung, die mit allen vier Signalen einen sinnvollen Satz ergibt (Normalmente …, Ayer …, Antes … siempre …, Es importante que …). Hängt sie von Zahl oder Zeitform ab, ist sie eine Funktion (ser: puntual/puntuales); passt eine Zeitform gar nicht (ayer + vivir), wird sie im Generator ausgelassen.

Weitere richtige Fassungen gehören in die Lösungen: bei `VP_SV` als neuntes Feld (`[['åker', 'på semester i juli'], ['har', 'semester i juli']]`), bei `NOUNS` (Adjektivendungen) ein deutscher Plural mit zweiter Bedeutung als zehntes Feld (Kleider: `['kläder', 'kläderna', 'Kleidung']`; die Erklärung nennt es, `OWN_WORDS` zeigt die Lösung dann in deinem Wort), beim Umbauen auf Spanisch kommen das betonte Subjektpronomen (Quiero que tú vengas) und „Ojalá que“ von selbst dazu, bei Uhrzeiten „klockan är …“, „en punto“ und die Digitalform (las tres y cuarenta). Auswahlaufgaben (`VERB_SV`, `VERB_ES`, `PREP_SV`, `PREP_ES`) haben genau eine richtige Option, auch ohne den deutschen Satz: Eine seltene, aber korrekte Variante (fiarse en) gehört nicht unter die falschen Optionen. Wörter mit zwei richtigen Genera (radio, mar) stehen nicht in `GENUS`.

### Nomen tauschen (`SWAP_ES` in `src/js/generators.js`)

Eine Zeile je Vorlage: der Satz und die Nomen, die inhaltlich hineinpassen. `{N}` ist das Nomen, `{w}` richtet sich nach ihm und steht in der Form, die bei einem männlichen Nomen dort stünde (`{buen}`, `{primer}`, `{ningún}`, `{lo}`, `{frío}`); die weibliche Form bildet `femEs()` (Endung -o → -a, dazu el, del, al, un, este, ese, aquel, lo, mío und die verkürzten Formen). `{=w}` bleibt gleich und wird in der Erklärung genannt, wenn sich das Geschlecht ändert (`{=gran}`, `{=importante}`, `{=mucho}` als Adverb). Nomen stehen in `SWAP_N_ES` mit Geschlecht und Deutsch samt Artikel; `á` markiert weibliche Wörter mit betontem a (agua, aula, área, hambre, águila).

Regeln, die `tests/unit/swap.test.js` prüft oder die beim Schreiben gelten:
- Jede Nomenliste hat beide Geschlechter und mindestens fünf Wörter; jeder Satz muss mit jedem Nomen der Liste idiomatisch sein (alle Fassungen mit `node -e` ausgeben und lesen, nicht nur eine).
- Genau eine richtige Lösung: Pronomen nur für Sachen (bei Personen ginge auch le), keine Periphrase mit Pronomen (lo vamos a resolver / vamos a resolverlo), kein lo, das auch „es“ (neutral) heißen könnte.
- Betontes a nur nach el, del, al oder einem Begleiter, der weiblich bleibt (esta agua, mucha hambre, cuánta agua). Nicht nach un, algún, ningún und nicht mit todo: Dort sind beide Formen üblich (un/una águila, todo/toda el agua).
- Kein Nomen, dessen Geschlecht schwankt (mar, radio, azúcar, calor als la calor gilt nicht).
- Das Nomen wird nach der Vorlage gewählt, nie nach seinem Geschlecht; sonst verrät schon die Auswahl die Lösung.

## Lesetipps (`READING` in `src/js/part_views.js`)

Je Sprache drei Quellen, vom leichten Einstieg bis zur normalen Zeitung. Bedingungen: frei lesbar ohne Konto und Bezahlschranke, Texte auch außerhalb des Landes erreichbar, redaktionell verantwortet. Derzeit 8 Sidor, SVT Nyheter, Svenska Yle sowie Noticias fácil (Discapnet), RTVE Noticias, BBC Mundo.

## Lesetexte (`src/data/texte.js`)

Ideen für weitere Themen stehen unten unter [Themen für später](#lesetexte-themen-für-später), Ideen für die App in [IDEEN.md](IDEEN.md).

Je Text: Kennung, Thema, Niveau (A2, B1, B2, C1), Titel, Text (Absätze mit Leerzeile), drei Fragen auf Deutsch mit drei Antworten (die erste ist richtig, die App mischt) und der Textstelle, die die Antwort belegt (wörtlich aus dem Text) und mindestens zwei Sätze zum Übernehmen mit Übersetzung. Regeln: eigene Texte, keine übernommenen Absätze aus Zeitungen, Büchern oder Wikipedia; Fakten vorher prüfen; 70 bis 260 Wörter; jeder Satz endet mit Satzzeichen (Vorlesen und Hervorheben gehen satzweise); übernehmbare Sätze stehen wörtlich als ganzer Satz im Text. `tests/unit/texts.test.js` prüft das. Für die Fragen gelten dieselben Leitlinien wie bei den Reihen (docs/REIHEN.md, „Fragen“), und derselbe Test: Die richtige Antwort verrät sich nicht durch ihre Länge (`tests/helpers/fragen.js`; bis 24.119 war sie in 100 von 144 Fragen die längste). Seit 24.120.0 sind alle Fragen der Lesetexte danach neu geschrieben.

### Lücken aus Lesetexten (`textGapData` in `src/js/generators.js`)

Die Übung nimmt nur Texte, deren Fragen beantwortet sind. Hinweis ist die deutsche Bedeutung aus dem Wörterbuch (alle Bedeutungen der Grundform bis 40 Zeichen, ohne Grammatik-Angaben), dazu der Anfangsbuchstabe als Platzhalter in der Lücke, damit Synonyme ausscheiden (Sprache, l… = lengua, nicht idioma). Die Grundform ist ein zweiter Hinweis, bei „Fortgeschritten“ auf Tipp.

Lücke werden kann nur ein Wort, dessen Grundform einen eigenen Wörterbucheintrag hat. Es fallen heraus: `GAP_COMMON` (Funktionswörter und Grundwortschatz, von Hand gepflegt), alle Grundformen aus A2-Sätzen der Satzbank, Hilfsverben (`GAP_AUX`), Zahlen und Hinweise, die die Lösung enthalten. Nie eine Lücke, auch nicht nachgeschlagen (`GAP_NEVER`, seit 24.122.0): alte Schreibungen (Bedeutung im Wörterbuch beginnt mit „alte Schreibung“, das gilt von selbst), Wörter einer anderen Sprache im Text (äiti) und Namen für genau eine Sache (stavningsukasen, ecklesiastikministern); nachschlagen lassen sie sich weiter. Im Hinweis gilt bei „Etikett: Bedeutung“ mit kleinem Etikett die Bedeutung (auch: Gesetz, im Bergbau: Schacht), bei großem das Wort vor dem Doppelpunkt (Sameby: …); ist die Grundform selbst eine Form eines anderen Wortes (droger → drog, das auch „zog“ heißt), gilt die Bedeutung des Eintrags selbst. Gebeugte Verbformen bleiben auch bei häufigen Verben (consiguieron, gick), sie zählen doppelt. Stolperstellen, die als Regel abgefangen werden: Verbform direkt nach Artikel oder Präposition ist ein Nomen (la cocina), spanische 1. Person Präsens ebenso (juego), weibliche Nomen nicht auf die männliche Form zurückführen (partida), spanische Partizipien als Adjektiv (querida), schwedische Plurale, die wie Verben aussehen (lagar), mit se davor nur die rückbezügliche Bedeutung, feste Wendungen aus dem Wörterbuch (så fort = sobald). Wörter, die beim Lesen nachgeschlagen wurden, kommen ab dem Tag danach zuerst dran, auch ohne Wörterbucheintrag (dann mit zwei Anfangsbuchstaben), und sind abgehakt, sobald sie an einem späteren Tag richtig ergänzt sind.

**Bedeutung im Zusammenhang** (seit 24.136.0): Ein Eintrag gilt für alle Stellen der App, darum die häufige Bedeutung zuerst (vela = Kerze, nicht Segel); bei Verben zählt der erste Teil vor dem Semikolon, denn nur der steht an den abgeleiteten Formen, und kein Semikolon in Klammern (Test). Was eine Stelle anders meint, geht in dieser Reihenfolge: 1. als feste Wendung in den Eintrag eines ihrer Wörter (`en cubierta = an Deck`, `mitt i natten = mitten in der Nacht`); sie gilt dann überall, auch gebeugt. Nur mehrwortige linke Seiten zählen, die rechte Seite endet am Semikolon oder an einer Klammer, darum keine Klammer mit „=“ in der Bedeutung einer Wendung. 2. Sonst, wenn die Wörter nicht zusammenstehen (ser … ut) oder es ein Name ist (Hans Holmér), eine Zeile in `src/data/hier.js` beim Ort (`post:es-tarifa`, `text:sv:palme-3`): `wort = Bedeutung (Beispiel aus der Stelle)`; großgeschrieben gilt nur fürs großgeschriebene Wort. Der Test prüft, dass es Ort und Wort gibt. Neue Texte und Karten mit `node tools/wortbedeutung.js <sv|es> post|text|reihe [id] [--kurz]` durchlesen: Hinter jedem Wort steht, was das Fenster zuerst zeigt ([H …] hier, [W …] Wendung, sonst die erste Bedeutung).

**Wörterbuch für Postkarten** (seit 24.135.1): wie bei Lesetexten jedes Wort nachschlagbar (Test), dazu ein Test für Bedeutungen im Zusammenhang. Ein Wort hat nur einen Eintrag für alle Stellen der App: Passt die erste Bedeutung nicht, die gemeinte dazuschreiben (helado: Eis; als Adjektiv: eisig), bei Verben in den ersten Teil vor dem Semikolon, denn nur der steht an den abgeleiteten Formen (enseñé = lehren, beibringen, zeigen).

**Wörterbuch für Lesetexte:** Jedes Wort eines Lesetextes, auch Namen, muss nachschlagbar sein (Test), und gebeugte Formen brauchen einen Eintrag ihrer Grundform (Test; Ausnahmen in `NO_BASE`, wenn die vorhandene Grundform im Text etwas anderes meint). Neue Texte also gleich mit ihren Wörtern in `src/data/gloss.js` eintragen: Form | Grundform | Deutsch, die im Text gemeinte Bedeutung zuerst, weitere nach Semikolon. Zeitformen in Klammern mit den Begriffen der Sprache (Schwedisch: Präsens, Präteritum, Supinum, Passiv, t-Form; Spanisch: Präsens, Indefinido, Imperfecto, Subjuntivo, Futur, Partizip, Gerundio), feste Wendungen mit „=“ (så fort = sobald). Eine Grundform, die schon mit anderer Bedeutung im Wörterbuch steht (vår = unser), nicht als Grundform angeben, sondern die Form mit eigener Bedeutung eintragen (våren||der Frühling).

Das Wikipedia-Fundstück lädt zur Laufzeit über `w/api.php` (generator=categorymembers, TextExtracts) und zeigt Quelle, Auszeichnung und Lizenz (CC BY-SA 4.0). Es nimmt nur Artikel, die die Wikipedia-Gemeinschaft ausgezeichnet hat (`WIKI_CATS` in `part_read.js`: schwedisch „Utmärkta“ und „Bra artiklar“, spanisch „Artículos destacados“ und „Artículos buenos“), bevorzugt solche mit Bezug zum Kulturraum (`WIKI_NEAR`, Abgleich von Titel und Einleitung) und merkt sich die zuletzt gezeigten 400 Titel je Sprache (`DB.used.wikiSeen`), damit nichts wiederkommt. Zufällig ist nur der Einstieg in die alphabetische Liste der Kategorie. Vom Artikeltext wird nichts gespeichert. „Lückentext üben“ gibt den geladenen Text an die Lückentext-Runde weiter (`startRun('textgap', { body, title })`).

### Leitlinien für Themen

- Für Erwachsene, die fortgeschritten sind: B2 oder C1, etwa 170 bis 230 Wörter, drei Fragen, drei Sätze fürs Tagwerk.
- Nicht das Erwartbare. Astrid Lindgren, Vasa, Surströmming, Siesta und Tomatina sind abgedeckt. Gesucht ist, was für Ausländer wirklich neu ist.
- Breite Mischung: Gesellschaft, Bräuche, Lokales, Sport, Persönlichkeiten, Tiere und Pflanzen, Anekdoten. Politik und Nachrichten nur als Teil davon, nicht als Schwerpunkt.
- Objektiv statt krampfhaft neutral: Tatsachen klar benennen. Wo etwas wirklich umstritten ist, die Lesarten nennen, ohne jede Aussage auszubalancieren.
- Jede Zahl, jedes Datum und jedes Urteil vor dem Schreiben an Quellen prüfen (Behörden, Gesetzblätter, Gerichte, Statistikämter, seriöse Presse). Zeitgebundenes mit Jahr nennen.
- Keine Doppelungen im Kern: zum Beispiel nur ein Lotterie-Thema (La ONCE), deshalb kein Text über El Gordo.

### Geschrieben

Damit sich nichts im Kern doppelt.

- 24.46.0 (B2/C1): eccehomo, uvas, silbo, lince, cholitas, campoamor, ratonperez, mate.
- 24.44.0 (B2/C1): dagenh, kalleanka, studentflak, almedalen, vargen, vasaloppet, alvamyrdal, meankieli.
- 24.24.0 (B2/C1): offentlighet, grannenslon, kiruna, samer, friskolor, nato, systembolaget, miljonprogrammet; hora, memoria, marmenor, once, chile, uruguay, bolivia, barcelona.
- Frühere Texte (A2 bis B2): allemansratten, vasa, midnattssol, astrid, surstromming, ishotellet, foraldraledig; espanavaciada, lenguas, siesta, castells, camino, galapagos, machupicchu, muertos, tomatina.

### Lesetexte: Themen für später

Fakten noch nicht geprüft; vor dem Schreiben an Quellen prüfen (Leitlinien [oben](#leitlinien-für-themen)).

Schwedisch:
- Tvättstugan: die Waschküche im Mietshaus, Buchungslisten und Zettelkriege. (Alltag)
- Kräftskivan: Krebsessen im August, Lieder und Papierhüte. (Brauch)
- Namnsdagar: Namenstage im Kalender. (Brauch)
- Göteborgsvitsar: der Göteborger Wortwitz. (Lokales)
- Älgtestet 1997: Ein schwedisches Ausweichmanöver bringt die Mercedes A-Klasse zum Kippen. (Anekdote)
- Bandy: Hockey auf Natureis mit Ball, ein schwedischer Wintersport. (Sport)
- Sofja Kovalevskaja: 1889 erste Professorin für Mathematik in Stockholm. (Persönlichkeit)
- Fjällräven: der Polarfuchs in den Bergen, vom Aussterben bedroht. (Natur)

Spanisch:
- El Día de los Inocentes: Streiche am 28. Dezember. (Brauch)
- Las Fallas: riesige Figuren, die in Valencia verbrannt werden. (Brauch)
- Santiago Ramón y Cajal: Nobelpreis 1906 für die Erforschung der Nervenzellen. (Persönlichkeit)
- El ajolote: der Axolotl von Xochimilco. (Natur)
- Doñana: Erdbeeren, Brunnen und ein Feuchtgebiet in Not. (Natur, Umwelt)
- Castrillo Mota de Judíos: Ein Dorf ändert 2014 seinen Namen. (Anekdote, Geschichte)
- El Hierro: eine Insel, die mit Wind und Wasser Strom erzeugt. (Lokales)
- La pelota vasca: Frontón und Jai alai. (Sport)

## Aussprachehilfen beim Nachsprechen

Regeln in `src/js/part_shadow.js`, nur was sicher gilt (`tests/unit/shadow.test.js` prüft Beispiele):
- Schwedisch: r verschmilzt mit d, t, n, s, l zu einem Laut (Mittelschweden), auch über die Wortgrenze (`svMarks`, `shHints`). sj-Laut bei sj, skj, stj am Wortanfang und bei -tion, -sion, -ssion; tj-Laut bei tj, kj am Wortanfang (sk, k, g vor hellem Vokal bleiben unmarkiert: zu viele Ausnahmen). Stumme Buchstaben: dj-, gj-, hj-, lj- am Wortanfang, g in -igt, Endungen von jag, det, vad. Alltagsformen in `SV_SAY` (mig → mej, de/dem → dom, och → å, någon → nån …); neue nur mit standardsprachlicher Aussprache, nicht mit Dialekt.
- Spanisch: betonter Vokal nach den Regeln der Rechtschreibung (`esStress`: Akzent, sonst vorletzte Silbe bei Vokal, n, s am Ende, sonst letzte). Einsilbige und unbetonte Wörter (`ES_ATONE`: Präpositionen, Konjunktionen, Relativwörter) bleiben unmarkiert. Bindung zwischen Wörtern vor Vokal oder stummem h, nicht vor hie-/hue- (Gleitlaut) und nicht über Satzzeichen.

## Nachschub von Tatoeba

`refill()` in `src/js/part_online.js` holt höchstens alle sechs Stunden neue Sätze, sobald weniger ungelernte übrig sind als für drei Tagwerke (bei „Fortgeschritten“ zählen nur Sätze, die dort auch drankommen). `tatPlan()` legt fest, wonach gesucht wird: zuerst das Thema mit den meisten Fehlern (`focusTrap`), dann Themen im Tageswechsel, zusammen drei, und ein Sachthema aus `TAT_THEMES`. Suchwörter je Thema stehen in `TAT_Q`, bei „Fortgeschritten“ die B2-Muster aus `TAT_ADV` (Anführungszeichen = genaue Wortfolge, `^` = Satzanfang). Die Satzlänge wächst mit dem Lernstand. `tatSamey()` sortiert aus: Standardnamen (Tom, Mary …), Sätze mit mindestens 60 % gleichen Inhaltswörtern (Grundformen) wie ein vorhandener, Zwei-Wort-Anfänge, die schon viermal vorkommen. Neue Suchwörter: ein Wort oder eine Wendung, die das Thema sicher trifft und auf Tatoeba genug Sätze hat; `tests/unit/tatoeba.test.js` prüft die Mindestzahl.
