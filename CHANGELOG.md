# Änderungsverlauf

Versionen entsprechen der Cache-Version des Service Workers. Ab 24.0.0 setzt der Build sie automatisch. Seit 26.12.1 heißen sie Jahr.Monat.Nummer im Monat (26.12.1 ist die erste Version im Dezember 2026 nach diesem Schema), vorher 24.x.y.

## 27.1.15
**Kein verschluckter Mausklick beim Vorlesen:** Liest die App vor, zeichnet sie bei jeder Zeile neu. Fiel das genau zwischen Drücken und Loslassen der Maustaste, geschah nichts. Mit dem Finger kam der Tipp in Chromium auch vorher immer an.
**Tests:** Der rote Lauf zu 27.1.14 kam von einem Test, der nur am Monatsersten grün war. Browser-Tests lassen sich jetzt auf jeden Tag stellen (`TAG=2027-02-01`), und geänderte laufen vor jeder Lieferung auch an zwei anderen Tagen.

## 27.1.14
**Keine Hänger mehr nach dem Start und in der Runde:** Kurz nach dem Öffnen antwortete die App knapp eine halbe Sekunde nicht, und je Runde stockte einmal „Weiter“ und einmal „Prüfen“. Diese Vorarbeit läuft jetzt in kleinen Stücken, wenn das Handy gerade nichts zu tun hat. Das längste Warten bei „Weiter“ sinkt von 0,7 auf 0,1 Sekunden (gemessen mit gebremstem Rechner).
**Start:** In Firefox steht das erste Bild rund ein Fünftel früher.
**Updates laden nur noch 1,2 MB:** Bisher holte die App jede neue Version bis zu dreimal, zusammen 4 MB, und schrieb die ganze Seite bei jedem Öffnen neu in den Speicher.
**Startzeit im Backup:** Die App merkt sich die letzten 30 Startzeiten dieses Geräts. Sie stehen nur im Backup.
**Tests und Werkzeuge:** Einheitstests ein Drittel schneller, Browser-Tests auf GitHub auf vier Rechner verteilt, Node 26, Playwright 1.66 mit aktuellem Firefox. Neu: `tools/tempo.js` misst Hänger alt gegen neu, `tools/liefern.js` prüft und verpackt ein Update, `npm run sicht -- --fassungen` legt alte Versionen nebeneinander.

## 27.1.13
**Neues App-Symbol:** Ring und Welle bleiben, jetzt deutlich größer und in den Farben der App, Gelb für Spanisch und Blau für Schwedisch gleich stark. Auf einem Handy, auf dem Tagwerk schon installiert ist, erscheint es erst nach dem Neuinstallieren (docs/INSTALL.md, „Neues Symbol“).
**Alle Entwürfe im Repo:** `design/icons/README.md` sagt, welches Symbol wann eingebaut war und warum, mit dem allerersten (å und ñ auf zwei Farben) und den zehn Entwürfen beider Runden samt Noten.

## 27.1.12
**Präsens für die Zukunft:** „Si sigues trabajando así, al final acabas enfermo“ zählte als falsch, obwohl man das genau so sagt. Jetzt gilt das Präsens in 34 weiteren Sätzen, in denen es wie im Deutschen für die Zukunft steht (La boda se celebra en …, I sommar hyr vi en husbil …), und umgekehrt das Futur in 38 Sätzen, in denen bisher nur das Präsens galt (Nos veremos mañana, Vi ska åka till Göteborg i morgon).
**Nicht überall:** Bei Vermutungen („Er wird wohl Hunger haben“) bleibt das Futur nötig, sonst wird aus der Vermutung eine Feststellung.

## 27.1.11
**„Me cuesta cada vez más levantarme temprano“ zählte als falsch,** obwohl es richtig ist. „Me cuesta cada vez más madrugar“ und „Cada vez me cuesta más levantarme temprano“ galten schon, nur beides zusammen nicht.
**Derselbe Fehler steckte in 376 Sätzen.** Die App setzt solche Hälften jetzt selbst zusammen, wenn beide in geltenden Fassungen stehen. Dadurch gelten rund 2.700 richtige Übersetzungen mehr, jede neue ist gelesen. Was dabei falsch herauskam, etwa „Simhallen är stängt“, zählt weiter als falsch.

## 27.1.10
**Kalender „Übungstage“:** Am 1. Januar hing ein graues L am Kästchen von heute. Das war die Linie zwischen 2026 und 2027; sie kommt jetzt erst am 7. Januar, wenn auf beiden Seiten überall Tage stehen. Der Jahreswechsel steht ab dem ersten Montag im Januar als „Jan 27“ darüber.
**Ränder nicht mehr abgeschnitten:** Der helle Rand um heute war in der letzten Spalte rechts und sonntags auch unten abgeschnitten, im Monatsblatt ebenso der Rand um den gewählten Tag. Bei geteilten Kästchen ragt das Orange nicht mehr als kleine Spitze über die runden Ecken.

## 27.1.9
**„Fortschritt“ ist neu geordnet, in Gruppen und überall von heute zurück bis zum Anfang.** In „Alle“ stehen die beiden Sprachen gleich unter der Serie statt nach gut zwei Bildschirmen. Darunter folgt „Gewohnheit“ mit Kalender, Lernzeit und Uhrzeit, dann „Auf lange Sicht“ mit „Jahr für Jahr“ und „Dein Weg“.
**Im Sprach-Tab** heißen die Gruppen „Sätze und Wörter“, „Grammatik und Fehler“ und „Hören und Schreiben“. „Jahr für Jahr“ steht ganz am Ende, denn es fasst zusammen, was darüber einzeln steht. Die Fehlerquote hat eine eigene Überschrift, vorher stand sie unter „Themen“.
**Wischen vergleicht die Sprachen:** Von Schwedisch zu Spanisch bleibt derselbe Abschnitt an seiner Stelle stehen, auch wenn die Seiten verschieden lang sind.
**Außerdem:** Der Browser-Test, der bei 27.1.8 auf GitHub in Firefox rot war, hängt nicht mehr davon ab, wie schnell dort der Ton läuft. An der App lag es nicht.

## 27.1.8
**„Genau hinhören“ bekommt Aufnahmen.** Die Stimme des Geräts spricht jedes Wort so deutlich, dass die Übung zu leicht war. Künftig lesen zwei Stimmen je Sprache die Sätze im Tempo des Alltags. Nach der Antwort hörst du beide Sätze in derselben Stimme. Aufgenommen wird mit dem nächsten täglichen Lauf von „Vertonen“, du musst nichts starten.
**Gespielt wird nur, was eindeutig ist:** Ein freies Programm prüft nach jeder Aufnahme, ob in beiden Sätzen eines Paars zu hören ist, welcher es ist. Alles andere liest weiter dein Gerät, auch wenn eine Aufnahme nicht lädt.
**„Sitzt“ zählt für die Aufnahmen neu,** sonst käme die Übung wegen der leichten Fassung nur alle vier Wochen. Deine bisherigen Antworten bleiben gespeichert.
**Außerdem:** „¿Vienes solo?“ und „¿Viene solo?“ klingen wirklich gleich und sind ersetzt. In der verschliffenen Alltagssprache kommt auch „Hasta ahora no ha llamado nadie“ nur noch deutlich: Es klang wie „no llamó“, das hatte 27.1.7 übersehen. Sätze mit „Está …“ verlieren ihr leises e am Anfang nicht mehr.

## 27.1.7
**Neue Statistik: neue Sätze auf Anhieb.** Im Sprach-Tab steht, wie oft dir ein Satz gelingt, den du noch nie gesehen hast. Das misst die Grammatik ohne das Gedächtnis. Gezählt wird das seit November, ab dem dritten Monat kommt eine Kurve dazu. Der Rückblick nennt den Wert je Monat und im Jahr vorher und danach.
**Umgerechnet auf B2:** Der gezählte Anteil allein führt in die Irre, denn wirst du besser, bekommst du schwerere Sätze. Die App rechnet darum Stufe und Thema heraus und zeigt dazu, wie genau die Schätzung ist.
**Alltagssprache:** Die neue spanische Aufnahme ist gegengehört. „Le he echao demasiada sal“ klingt darin wie „Le echo …“ und kommt nur noch deutlich gesprochen. Die drei Sätze, die in der alten Aufnahme misslungen waren, sind wieder in beiden Fassungen da.

## 27.1.6
**Deine Hörstufe bekommt ein Gedächtnis.** Die App kannte bisher nur die Stufe von heute. Ab jetzt steht sie in jedem Tagesstand, und der Rückblick zeigt sie vorher und danach. Der heutige Wert zählt auch für deinen letzten Tag davor, damit 2027 einen Anfang hat. Im Sprach-Tab steht daneben, wo du vor etwa 30 Tagen warst, wenn sich die Stufe geändert hat.
**Minuten je Tag und Übungszeiten bleiben erhalten.** Bisher wären die Minuten je Tag nach 400 Tagen und die Uhrzeiten nach 120 Tagen verschwunden. „Minuten je Tag“ gibt es damit auch in alten Monaten, und der Rückblick sagt, zu welcher Zeit du meistens geübt hast.
**Im Rückblick sind die Tage eines Monats antippbar,** mit derselben Karte wie im Kalender. Von dort und von den Lernminuten führt „Ganzer Dezember“ in den Monat. Seitlich wischen blättert zum Monat oder Jahr davor und danach.
**Bewegung, wo sie etwas zeigt:** Beim Umschalten in „Jahr für Jahr“ wachsen die Säulen von der alten zur neuen Höhe, bei der Lernzeit vom Boden. Beim Blättern kommt der Inhalt aus der Richtung, in die es geht. Der Kalender füllt sich beim Öffnen einmal Woche für Woche. Bei „Bewegung reduzieren“ steht alles sofort da.
**Außerdem:** Vor dem ersten Üben im neuen Jahr blättert der Rückblick nicht mehr in ein leeres Blatt. Die vier Werte unter „Verlauf“ brechen auf schmaleren Handys nicht mehr um, und die Spalten von „Jahr für Jahr“ im Sprach-Tab haben gleichmäßig Abstand. „Schwerpunkt“ steht in der Themenliste bündig, wenn es in die zweite Zeile rutscht.

## 27.1.5
**Die Karte auf „Heute“ zum Monats- und Jahreswechsel sagt, was sie zählt.** „Dein Dezember“ und „Dein Jahr 2026“ nennen Tage, Stunden und wieder die gefestigten Sätze, die in 27.1.4 fehlten. Statt der Säulen ohne Erklärung stehen die Tage des Monats als Kacheln da, wie im Wochenstreifen darunter. Am Rundenende steht das Jahr genauso.
**Im Rückblick kommt zuerst, was du kannst:** der Stand vorher und danach, Themen, die klar besser geworden sind, und der hart erarbeitete Satz. Säulen, Übungstage und Aufgaben stehen darunter.
**„Minuten je Tag“:** Der Wert des längsten Tags steht jetzt über seiner Säule, statt „höchstens 18“ in der Überschrift.

## 27.1.4
**Rückblick auf jedes Jahr und jeden Monat.** Ein Blatt zeigt den Zeitraum als Kalender, daneben Übungstage, Stunden und Aufgaben mit dem Zeitraum davor, je Sprache den Stand vorher und nachher, die Etappen und den Satz, der dich die meisten Anläufe gekostet hat. Im Jahr kommen die Themen dazu, bei denen sich die Fehlerquote klar bewegt hat. Was noch läuft, wird bis zum selben Tag verglichen. Du kommst hin über „Jahr für Jahr“, einen Monat in „Lernzeit“, die Zeile auf „Heute“ zum Monatsanfang und das Rundenende.
**„Jahr für Jahr“ steht in einer Karte:** je Jahr eine Zeile mit zwölf Monatssäulen, gleiche Monate untereinander, umschaltbar auf Aufgaben und gefestigte Sätze. Sie steht jetzt gleich nach der Lernzeit und schon am 1. Januar, bevor du geübt hast. Im Tab der Sprache steht darunter, was du am Ende jedes Jahres konntest.
**Lernzeit je Monat:** höchstens zwölf Monate ohne Wischen, mit einem Strich für denselben Monat im Jahr davor. Der laufende Monat steht neben dem letzten bis zum selben Tag.
**Jahreswechsel:** „Jan 27“ ist im Kalender nicht mehr abgeschnitten, zwischen den Jahren läuft eine feine Stufe. Verläufe über mehrere Jahre haben einen Strich je Jahreswechsel.
**Außerdem:** „1.573 von 1.733 Tagen“ hat seinen Punkt, die „24“ unter „Wann du übst“ ist ganz zu sehen, die Tagwerke je Sprache bleiben auch vierstellig in einer Zeile, und „Fortschritt“ baut sich nach Jahren doppelt so schnell auf.

## 27.1.3
**Die längste Serie eines Jahres zählt über Neujahr weiter.** Bisher hätte die Karte 2027 am 1. Januar „1“ gezeigt.
**Der Jahresrückblick geht nicht mehr verloren,** wenn du im Dezember nicht geübt hast. Im Januar stehen Dezember und Vorjahr auf „Heute“ in einer Karte nebeneinander.
**„Jahr für Jahr“ zeigt Können:** je Jahr gefestigte und verankerte Sätze, Wörter, Fehlerquote und Behalten. Ältere Jahre sind zugeklappt.
**Lernzeit je Monat:** Der angetippte Monat nennt auch Aufgaben und neu gefestigte Sätze.

## 27.1.2
**Die Zurück-Geste führt aus dem Hörtext wieder an dieselbe Stelle im Tagwerk-Ende.** Vorher sprang die Seite an den Anfang; der Pfeil in der App machte es schon richtig.
**Für die Entwicklung:** Zwei Browser-Tests erwarten nach dem Jahreswechsel auch Daten mit Jahreszahl.

## 27.1.1
**Die Rückblicke auf „Heute“ und am Rundenende nennen dieselben Zahlen.** Neu gefestigt waren im Dezember an einer Stelle 132 Sätze, an der anderen 138. Jetzt zählen beide die erstmals gefestigten Sätze, wie „Jahr für Jahr“, und dieselben Übungstage.
**Außerdem:** Die Jahreszeile am Rundenende nennt die gefestigten Sätze, steht ohne Kasten im Kasten und endet nicht mehr auf „Min..“. „2.297 Aufgaben“ hat auf „Heute“ den Tausenderpunkt.

## 26.12.82
**Dein Schnitt bleibt neben der geschätzten Fehlerquote sichtbar.** Im Themenblatt unter „Deine Zahlen“ lag die Schätzung samt Bereich über der gestrichelten Linie des Schnitts, im Balken darüber der Punkt über seinem Strich. Der Schnitt liegt jetzt obenauf und ist kräftiger, auch wenn beide Werte gleich sind. Derselbe Balken auf „Heute“ und in der Themenliste zeigt den Strich ebenso.

## 26.12.81
**„Doch gewusst“ gibt es jetzt auch bei „Fast richtig“,** etwa wenn die Autokorrektur einen Akzent entfernt oder einen Tippfehler hineingesetzt hat. Die Antwort zählt dann ganz als richtig und der Satz kommt erst so spät wieder wie nach einem Richtig. Nicht angeboten wird es, wenn du mit der Auswahl gelöst, „Hinweis gebraucht“ getippt oder im Diktat noch einmal gehört hast. Beim Tippfehler steht nicht mehr „zählt als richtig“: Das stimmte nur halb, der Satz wurde wie „fast richtig“ geplant.

## 26.12.80
**Das zweite spanische Päckchen der Alltagssprache wird neu aufgenommen,** in beiden Fassungen und mit lebhafterem Ton. Die Stimme hatte darin ‹llamao› verschluckt und ‹postro› statt ‹postre› gesagt. Bis die neue Aufnahme da ist, bleibt die alte, ohne die misslungenen Stellen.

## 26.12.79
**‹Hasta ahora no ha llamao nadie› klang wie ‹ha llevado›.** Die Stimme hatte das Wort zu ‹llavo› verschluckt, zu verstehen war es nicht. Der Satz kommt jetzt nur noch deutlich gesprochen.
**Zwei weitere Stellen:** ‹Me da igual, haz lo que quieras› klang unter Freunden wie „igualazo“ und kommt ebenfalls nur noch deutlich. Bei ‹¿Te vas a acabar el postre?› sagte die deutliche Stimme ‹postro›, dort bleibt die andere Fassung. Alle 80 spanischen Aufnahmen der Alltagssprache sind dafür gegengehört.

## 26.12.78
**Geht ein Satz zweimal an derselben Stelle daneben, kommt er beim nächsten Mal als Lücke genau dort.** Aus „Mot alla förväntningar vann lagen …“ wird „Mot alla förväntningar vann ___ matchen till slut“. Der Rest steht so da, wie du ihn geschrieben hast, wenn er stimmte. Sitzt die Lücke, folgt nach ein paar Tagen wieder der ganze Satz, sonst kommt sie noch einmal.
**Beim Thema** zählt so eine Lücke nur, wenn sie den Teil trifft, den der Satz übt.

## 26.12.77
**Rund 280 richtige Übersetzungen mehr.** Die nächsten 50 neuen Sätze je Sprache sind gegengelesen, dazu deine letzten falschen Antworten: ‹tal vid bröllopsmiddagen›, ‹din anställningsintervju med reklambyrån›, ‹Se fracturó la pierna› und andere gelten jetzt. Betroffene Sätze rechnet die App nach dem Update neu.
**Fast richtig mit Grund:** Fehlt nur ein „doch“ oder steht ‹nog› für „bestimmt“, sagt die App das, statt die Antwort ganz falsch zu nennen.
**„A mí me molesta“** gilt überall, wo „Me molesta“ gilt, auch bei gustar, doler und faltar. ‹Timma› gilt wie ‹timme›.
**lagen oder laget:** Bei beiden Sätzen steht jetzt der Unterschied dabei, ‹en lag› ist das Gesetz, ‹ett lag› die Mannschaft.

## 26.12.76
**Reihen zum Zuhören bleiben nicht mehr stecken.** Teile über zweieinhalb Minuten ließ das Tagwerk aus, und damit auch alle danach. „La guerra larga“ wäre so nach Teil 9 stehen geblieben.
**Fertige Reihen kommen wieder,** ein halbes Jahr nach dem letzten Teil, von vorn und Teil für Teil. Neues geht immer vor.
**Alltagssprache in beiden Sprachen.** Jeder zweite Diktatsatz im Tagwerk ist jetzt Alltagssprache. Bisher traf es bei täglichem Üben immer dieselbe Sprache, die andere bekam nie einen.
**„Themen dieser Runde“:** Bei Gleichstand steht das Thema mit der höheren geschätzten Fehlerquote oben, vorher galt die Reihenfolge der Runde.

## 26.12.75
**‹Ifjol› gilt wie ‹i fjol›.** Zusammen und getrennt sind jetzt auch gleich: ‹i förrgår›, ‹i övermorgon›, ‹i väg›, ‹i gång›, ‹i kapp›, ‹framför allt›, ‹nu för tiden› und ‹allt mer›. Bisher ging das nur bei ‹i dag›, ‹i stället› und wenigen anderen.
**Nur falsch zusammen- oder getrennt geschrieben zählt als fast richtig.** ‹Till sammans› war bisher ganz falsch. Jetzt steht darunter „Zusammengeschrieben: ‹tillsammans›“.
**„… also fangen wir jetzt mit der Jahresversammlung an“:** ‹så vi sätter igång … nu› gilt jetzt auch. Fehlt nur ‹nu›, ist es fast richtig, mit dem Hinweis, wo es steht.

## 26.12.74
**Zuhören ist auf „Heute“ zu sehen.** An Tagen mit einem Hörstück zum Schluss ist das letzte Feld der Leiste ein Strich, denn es dauert so lang wie mehrere Übungen. Darunter steht „Zum Schluss: zuhören“, auch wenn das Tagwerk schon läuft. Gezählt wird es wie bisher als eine Übung.

## 26.12.73
**Bild zu ‹madrugar› neu.** So früh auf, dass sogar der Hahn noch schläft: Eine Frau schleicht barfuß an ihm vorbei, die Schuhe in der Hand. Ihre Laterne flackert, im Dorf auf dem Hügel ist noch alles dunkel. Bisher stand hier ein Wetterhahn vor der aufgehenden Sonne.
**Kein Einatmen mehr vor dem Satz.** Die schwedische Stimme holt vor vielen Sätzen hörbar Luft. Bei „Alltagssprache“ und in den Dialogen beginnt der Ton jetzt mit dem ersten Wort, und die lange Stille am Ende ist kürzer.
**Der Strich im Abspieler beginnt beim ersten Balken.** Bisher erschien er erst nach einer halben Sekunde und dann mitten im Satz, bei kurzen Sätzen beim dritten Balken.
**„Deine Rolle“ im Dialog:** Vor deiner Zeile klingt jetzt wirklich die davor. Bisher blieb es beim Start still, danach kam eine Zeile von vorher.

## 26.12.72
**Bild zu ‹merendar› neu.** Drei Kinder laufen über ein riesiges belegtes Brot vom Mittag in den Abend: Links dampft der Topf in der Sonne, rechts wartet der andere unter dem Mond, der Deckel ist noch zu. Zum ersten Mal kommt ein ganzes Bild aus einer erzeugten Vorlage; gedruckt ist es in unseren Farben und Punkten, Himmel, Sonne, Mond und Dampf sind von hier.

## 26.12.71
**Kein Rest vom nächsten Satz mehr.** Bei „Alltagssprache“, beim Nachsprechen und in den Dialogen konnte am Ende noch der Anfang des nächsten Satzes anklingen. Jeder Satz wird jetzt aus der Aufnahme herausgeschnitten, statt sie dort anzuhalten.
**Der Vergleich zeigt die Bedeutung, um die es geht.** Hat ein Wort mehrere, zählt die aus dem deutschen Satz: ‹tarde› bei „Wie spät …“ heißt „spät“, nicht „Nachmittag“, und bei ‹hora› steht die Wendung ‹qué hora›.
**Erklärungen brechen nicht mehr mitten in der Klammer ab,** wenn darin ein Frage- oder Ausrufezeichen steht. Betroffen waren sechs. „Wie spät es wohl ist?“ erklärt jetzt auch, warum nicht ‹tarde›, und nimmt ‹Me pregunto qué hora será› an.

## 26.12.70
**Bild zu ‹sobremesa› neu.** Ein Lokal spät am Abend, die Stühle stehen schon auf den Tischen. Nur unter der letzten Lampe sitzen noch vier und reden, der Kellner wartet auf seinen Besen gestützt. Um die Lampe flattert eine Motte.

## 26.12.69
**Zurück zur Auswertung.** Wer am Ende des Tagwerks unter „Zugehört“ den Text oder das Gespräch noch einmal öffnet, kommt mit „Zurück“ wieder zur Auswertung, an dieselbe Stelle. Vorher landete man bei den Lesetexten. Der Text öffnet sich dort zum Lesen, auch wenn „Nur hören“ eingestellt ist.

## 26.12.68
**Bild zu ‹friolero›:** Auch die beiden anderen sind neu, nach einer erzeugten Vorlage: er im T-Shirt, sie mit Sonnenhut und Eistee.
**Hintergrund:** Festgehalten, welche Teile eines Bilds aus einem Prompt kommen und welche hier gebaut werden (docs/CONTENT.md, „Wer macht was“).

## 26.12.67
**Bild zu ‹friolero›:** Die Frierende ist neu, mit einer Hand, die den Becher wirklich hält. Umrisse und Licht kommen aus einem erzeugten Bild, gedruckt ist sie in unseren Punkten. Die Strandstühle haben jetzt alle Querstreifen.

## 26.12.66
**Bild zu ‹friolero›:** Der Becher liegt jetzt richtig in der linken Hand, Henkel nach außen, Becher zum Körper, Daumen oben auf dem Henkel.

## 26.12.65
**Hören: nur noch eine Stufe.** „Fortschritt“ zeigt je Sprache eine Zeile von A2+ bis C1 mit dem Anteil der Wörter, die du beim ersten Hören verstehst, statt einer Tabelle aus Text und Sprechweise. In der Stufe steckt beides, wie schon auf den Karten. Kostet dich schnelles Sprechen mehr als üblich, steht das in einem Satz darunter.
**Bild zu ‹friolero›:** Der Becher wird am Henkel gehalten.
**Hintergrund:** Neue Hörstücke werden nach der fertigen Stufe geplant (`node tools/stufen.js --bestand`).

## 26.12.64
**Bild zu ‹friolero› neu.** Abendsonne am Strand, drei Liegestühle von hinten: Zwei sitzen mit Sonnenhut und kaltem Getränk unterm Schirm, eine in Daunenjacke, Schal und Bommelmütze mit dampfendem Becher. Körper, Stoff und Schatten kommen wie bei Mångata aus einer 3D-Szene. (26.12.63 war ein Entwurf und ist entfallen.)

## 26.12.62
**Zwei Antworten aus deinem Tagwerk, und was dahintersteckte.**
- ‹först vid trettio› gilt jetzt für „erst mit dreißig“. Wer ‹med trettio› schreibt, bekommt gesagt, dass das Alter mit ‹vid› steht.
- ‹Lisa lånar ofta kläderna av sin syster› ist fast richtig statt falsch: Der Satz geht, meint aber bestimmte Kleider. Das steht jetzt darunter.
- **Erklärung passend zum Fehler:** Stimmte nur die Form eines Worts nicht (‹kläderna› statt ‹kläder›), erschien manchmal eine Erklärung zu etwas, das du richtig hattest. Das kommt nicht mehr vor.

## 26.12.61
**Zwei Bilder zu Land & Leute neu.**
- **Mångata:** Ein Steg führt als Straße ins Mondlicht. Dazu ein richtiges Haus mit hellen Fenstern, ein Ruderboot an der Leine und Spiegelungen im Wasser. Der Strich vor dem Mond ist weg. Lichtstraße und Mondphase bewegen sich wie bisher.
- **Merendar:** Das Schokoladenbrot liegt als Brücke zwischen Mittag- und Abendessen, drei Schulkinder laufen hinüber.

## 26.12.60
**Nicht in Suchmaschinen.** Die App bittet Google und andere, sie nicht aufzunehmen. Der Link funktioniert wie bisher.

## 26.12.59
**Dialoge: zuhören, reagieren, eine Rolle übernehmen.** Zwei Gespräche je Sprache, gesprochen von zwei Stimmen. Du findest sie unter Üben, „Hören und Sprechen“, sobald ihre Aufnahmen da sind.
- **Zuhören:** Der Text bleibt verborgen, danach kommen drei Fragen. Ein Dialog kann auch das Hörstück im Tagwerk sein.
- **Reagieren:** Das Gespräch hält an, wenn du dran bist. Drei Sätze stehen zur Wahl, alle richtig gebaut, einer passt. Bei den anderen steht, warum nicht.
- **Deine Rolle:** Du bekommst einen Auftrag auf Deutsch und sprichst oder schreibst. Danach steht das Original neben deiner Fassung. Bewertet wird nichts.
- Nach jedem Schritt kannst du aufhören. Zum Schluss lassen sich deine Zeilen nachsprechen.
- **Vertonen auf GitHub:** Dialoge kommen gleich nach der Alltagssprache dran; neu ist auch die Auswahl „Nur Dialoge“.

**Quellen und Datenschutz vollständig.** Das README nennt jetzt alle Quellen, die Computerstimmen und jeden Dienst, an den die App etwas sendet. In den Einstellungen führt ein Link dorthin. Einträge aus dem Wiktionary zeigen Link und Lizenz.

## 26.12.58
**Zuhören gehört jetzt zum Tagwerk.** Alle zwei bis drei Tage steht zum Schluss ein kurzer Text, nur zum Hören, mit seinen Fragen. Übst du beide Sprachen, wechseln sie sich ab.
- Dafür entfallen an dem Tag die gemischten Übungen („Fehler finden“, „Umbauen“ und andere) und das Diktat. Wiederholungen, neue Sätze und die Übung des Tages bleiben.
- Es kommt, was zu deiner Hörstufe passt und eine Aufnahme hat, höchstens zweieinhalb Minuten lang. Eine begonnene Reihe geht mit dem nächsten Teil weiter.
- Die Fragen zählen für deine Hörstufe, nicht für das Ergebnis des Tagwerks. „Heute nicht“ beendet das Tagwerk ohne den Text, dann kommt morgen wieder einer. Mit „Ohne Ton“ entfällt er.

## 26.12.57
**Auch die Reihen haben ihren Platz in der Matrix.** Jede Reihe bekommt für die Aufnahme ein Tempo, das zu ihrem Ton passt. Damit ist alles eingeplant, was noch aufgenommen wird. Die leichten schwedischen Reihen sprechen ruhig, normal und schnell und füllen so die Stufe B1.

## 26.12.56
**Hören und Sprechen aus einem Guss.** Statt eigener Zahlen in jeder Übung gibt es jetzt zwei Achsen für alles: Sprache (was gesagt wird) und Vortrag (wie es gesagt wird). Das Konzept mit allen Kombinationen steht in `docs/HOEREN.md`.
- **Eine Stufe statt Etiketten daneben:** B1, B1+, B2, B2+ oder C1 ergibt sich beim Hören aus Text und Vortrag. Ein B2-Text, ruhig gelesen, kann B1+ sein, eine leichte Geschichte, schnell erzählt, B2+. „Ruhig“ und „zügig“ aus 26.12.55 stehen nicht mehr extra da.
- **Deine Hörstufe je Sprache:** gelernt aus Hördiktat, Alltagssprache und den Fragen zu Texten, die du nur gehört hast. Schneller und verschliffener Vortrag zählt getrennt. Danach richten sich alle Hörübungen: Satzlänge und Tempo im Hördiktat, deutliche oder verschliffene Alltagssätze, die nächste Geschichte, die Reihenfolge der Lesetexte bei „Nur hören“, das Tempo der Stimme.
- **Möglichst nur eines schwer:** Im Hördiktat kommen kurze Sätze schneller und lange ruhiger.
- **Fortschritt:** je Sprache eine Matrix aus Sprache und Vortrag mit dem Anteil der Wörter, die du beim ersten Hören verstehst, ab zwölf Antworten.
- **Aussprache:** Nach einer Runde Alltagssprache kannst du dieselben Sätze nachsprechen, auf Spanisch in der deutlichen Fassung.
- **„Langsam“** ist überall gleich langsam.
- **Aufnahmen nach Plan:** Die noch fehlenden Lesetexte bekommen ein Tempo, sodass jede Sprachstufe ruhig, normal und schnell vorkommt.

## 26.12.55
**Tempo als Schwierigkeit, und die Stimmen stehen fest.** Elin liest Stimme 1, Marta Stimme 2; ab jetzt werden Postkarten und Alltagssprache aufgenommen.
- **Alltagssprache auf Spanisch in zwei Fassungen:** Jeder Satz kommt erst deutlich. Hast du ihn beim ersten Hören ganz verstanden, kommt er beim nächsten Mal wie unter Freunden (‹¿qué ha pasao?›). Nach der Lösung spielt eine Taste die andere Fassung zum Vergleich.
- **Alltagssprache auf Schwedisch:** Die Stimme spricht ‹att› und ‹och› von selbst wie ‹å›, darum liest sie die Sätze normal geschrieben.
- **Lesetexte:** Bei Aufnahmen steht „ruhig“ oder „zügig“, gemessen in Silben je Sekunde. Von den Texten, die noch aufgenommen werden, sprechen einige absichtlich schneller, auf Schwedisch mehr als auf Spanisch.
- **Nacherzählen:** Die nächste Geschichte passt im Tempo zu deiner Stufe im Hördiktat, je Sprache getrennt.

## 26.12.54
**Postkarten mit eigener Stimme.** Elin und Marta bekommen je eine Stimme, die sonst nirgends in der App liest und die ganze Geschichte über bleibt.
- **Zuerst ein Vorsprechen:** „Vertonen“ nimmt je Sprache zwei Stimmen mit demselben erfundenen Kartentext auf. Ist eine ausgesucht, kommen alle Karten dran, in jeder Fassung nach Jahreszeit. Für Marta stehen zwei Stimmen aus Spanien zur Wahl.
- Die Taste unter der Karte spielt dann die Aufnahme, mit dem Gruß am Schluss. Noch einmal tippen hält sie an. Ohne Aufnahme liest wie bisher die Stimme des Geräts.
- Der Bericht nennt Postkarten nur als Summe, ohne Orte und Wörter, damit er nichts von der Geschichte verrät.
- „Vertonen“: „Nur …“ bricht ein laufendes „Alles“ nicht mehr ab, sondern zieht nur vor.

## 26.12.53
**Alltagssprache: Hördiktat, wie unter Freunden gesprochen.** Vorbereitet; erscheint unter „Hören und Sprechen“, sobald die Aufnahmen da sind.
- 40 Sätze je Sprache, zwei Stimmen, schnell und verschliffen: ‹och› und ‹att› wie ‹å›, ‹de› und ‹dem› wie ‹dom›, ‹du› wie ‹ru›; ‹cansado› wie ‹cansao›, ‹para› wie ‹pa›. Dazu Wörter, die gleich klingen und anders geschrieben werden: ‹a ver› und ‹haber›, ‹tuvo› und ‹tubo›, ‹haya› und ‹halla›.
- Du schreibst den Satz normal auf. Wer hinschreibt, was klingt, hat richtig gehört: fast richtig, mit Erklärung. Darunter steht, wie der Satz gesprochen war.
- Jeden zweiten Tag kommt der Diktatsatz im Tagwerk von hier. Die Stufe des Hördiktats bleibt davon unberührt.
- **Vorher ein Hörtest:** „Vertonen“ nimmt je Sprache sechs Sätze auf, jeden normal geschrieben und verschliffen geschrieben. Danach entscheidet sich, was die Stimme zu lesen bekommt, und erst dann kommen die 80 Sätze dran.
- Hördiktat: Wer ‹å› für ‹att› schreibt, liest nicht mehr, dass ‹å› „ach“ heißt.

## 26.12.52
**Aufnahmen auch fürs Nacherzählen und für die Reihen,** jede Reihe mit einem festen Erzähler.
- **Mehr Text je Anfrage,** denn Google zählt ohne Kosten zehn Anfragen am Tag, keine Zeichen: drei Geschichten zum Nacherzählen, zwei Lesetexte mit zwei verschiedenen Stimmen, zwei bis drei Teile einer Reihe. Danach schneidet das Skript sie auseinander.
- **Reihenfolge:** erst Nacherzählen, dann die übrigen Lesetexte (beide Sprachen im Wechsel), dann die Reihen. Ein Auftrag „Alle Lesetexte“, der schon läuft, macht von selbst mit allem weiter. Einzeln wählbar unter „Run workflow“.
- **Bericht:** „idag“ statt „i dag“ gilt nicht mehr als Fehler, zu nicht gehörten Wörtern steht jetzt, was stattdessen gehört wurde, und Aufnahmen ohne Kontrolle werden nachgeprüft.
- Beim Nacherzählen wechselt „Langsam“ das Tempo jetzt ohne Neubeginn des Satzes, wenn es eine Aufnahme gibt.

## 26.12.51
**„Vertonen“: sparsamer mit dem Kontingent.** Drei Grenzfälle, beim Durchsehen gefunden:
- Endete das Kontingent beim zweiten Versuch für einen Text, ging auch die erste, brauchbare Aufnahme verloren. Jetzt bleibt sie.
- War das Kontingent des Modells verbraucht, das die Aufnahmen gegenhört, konnte jeder weitere Text minutenlang darauf warten. Jetzt geht es ohne Gegenhören weiter, im Bericht steht dann kein Anteil.
- Der tägliche Lauf versuchte einen Text, der nie gelingt, für immer. Jetzt gibt er nach drei Tagen auf und nennt den Text im Bericht. Nach drei Läufen ohne eine einzige Aufnahme endet der Auftrag.

## 26.12.50
**Aufnahmen für die Lesetexte.** Gelesen von Computerstimmen von Google, jeder Text am Stück, mit eigenem Erzähler und eigenem Ton.
- **Erzeugt wird auf GitHub,** nicht in der App: „Actions“ → „Vertonen“ → „Run workflow“, zuerst eine Probe mit vier Texten. Den Schlüssel dafür legst du einmal an, Anleitung in docs/INSTALL.md unter „Aufnahmen“.
- **In der App** läuft der Text beim Hören weiter mit. „Satz noch einmal“, Antippen und „Langsam“ gehen wie bisher, „Langsam“ jetzt ohne Neubeginn des Satzes. Einmal geöffnet, ist die Aufnahme offline da.
- Solange es nicht für alle Texte eine gibt, stehen die mit Aufnahme oben. Die übrigen liest wie bisher die Stimme des Handys.

## 26.12.49
**Wörter in den Fragen nachschlagen.**
- **In der Frage jederzeit,** bei Lesetexten und Reihen. In den Antworten erst nach der Wahl, vorher zählt ein Tipp darauf als Antwort. Auch der Satz unter „Im Text“ lässt sich antippen.
- Rund 490 neue Wörter im Wörterbuch, dazu an knapp 50 Stellen die Bedeutung, die das Wort genau dort hat (slut: zu Ende, bajas: niedrig).
- Was du aus einer Frage nachschlägst, wird nicht zur Lücke im Lückentext; das bleiben Wörter aus dem Text.
- Zwei Fragen und eine Antwort klarer formuliert.

## 26.12.48
**Fragen zu Lesetexten in der Zielsprache, Ausgang unten, Stimmen.**
- **Fragen und Antworten auf Schwedisch und Spanisch,** wenn „Zielsprache in den Aufgaben“ auf „Alles“ steht. Bei den Reihen war das schon so, bei den 48 Lesetexten fehlten die Fassungen. „Auf Deutsch“ neben der Nummer zeigt eine Frage deutsch, jetzt auch bei den Reihen.
- **„Fertig“ in der Leiste unten,** sobald die Fragen beantwortet sind, an derselben Stelle wie eben noch „Ergebnis“. Vorher ging es nur über den Pfeil ganz oben. Auch beim Nacherzählen und bei Wikipedia-Artikeln; „Online prüfen“ steht beim Nacherzählen jetzt über der Leiste.
- **Stimmen, behoben:** Firefox auf Android kann Sprachen mit drei Buchstaben melden („swe“, „spa“). Die App suchte nur nach „sv“ und „es“, fand dann keine Stimme und bot „Genau hinhören“, das Hördiktat im Tagwerk und Zahlen zum Hören nicht an. Außerdem gewann die erste spanische Stimme, auch eine aus den USA; jetzt geht Spanien vor.
- **Einstellungen, „Stimmen“:** welche Stimme je Sprache liest, mit Hörprobe, und zur Auswahl, wo der Browser mehrere anbietet.

## 26.12.47
**16 neue Lesetexte statt der ältesten.** Die ersten Texte waren kurz, klangen nach Schulbuch und erzählten, was man schon weiß.
- **Dieselben Gegenden, andere Geschichten,** alle wirklich passiert: nicht die Vasa, sondern das Verhör danach, nicht das Rezept für Surströmming, sondern eine Dose, die ein Dach anhebt. Etwa doppelt so lang, meist B2.
- Sie gelten als ungelesen. Was du aus den alten Texten ins Tagwerk übernommen hast, bleibt dort.
- **Nacherzählen:** eine Geschichte ersetzt, die einer Reihe das Ende vorwegnahm.
- Rund 240 neue Wörter im Wörterbuch, dazu an gut 200 Stellen die Bedeutung, die das Wort genau dort hat.

## 26.12.46
**„Nacherzählen“ mit 24 neuen Geschichten.** Die ersten waren erfundene Alltagsszenen, alle nach demselben Muster und ohne dass man etwas erfuhr.
- **Alle neuen sind wirklich passiert,** in Schweden, Spanien und Lateinamerika: Kriminalfälle, Technik, Kriege, Kunst, Wissenschaft, Komisches. Etwas länger, gut 70 Wörter.
- **Hintergrund:** Nach dem Vergleichen steht auf Deutsch dabei, wie es ausging, wer es war und was daran umstritten ist.
- Der Vergleich ordnet Sätze genauer zu: Ein einzelnes gemeinsames Allerweltswort reicht nicht mehr.
- Rund 240 neue Wörter im Wörterbuch, einige falsche Bedeutungen berichtigt (hoppades war „springen“ statt „hoffen“, skär nur „schneiden“ statt auch „Schäre“).

## 26.12.45
**Neu unter „Üben“: „Nacherzählen“.** Eine kurze Geschichte zweimal hören, aus dem Kopf aufschreiben, dann stehen beide Fassungen Satz für Satz untereinander.
- **Zwölf Geschichten je Sprache,** sechs Sätze, gut 60 Wörter. Der Text bleibt beim Hören verborgen; „Lieber lesen“ zeigt ihn, „Langsam“ gibt es auch. Beim Schreiben ist er weg, Stichwörter auf Wunsch.
- **Vergleich:** Kräftig ist, was nur in einer der beiden Fassungen steht (tocaba, tocó; en kaffe, ett kaffe). Was du weggelassen hast, ist benannt, was du dazuerfunden hast, auch. Bei Sätzen, die du ganz frei erzählst, bleibt alles ruhig.
- **Kein Urteil „falsch“:** Ob deine eigene Wendung stimmt, kann die App nicht wissen. Sie zeigt die Hinweise, die du vom freien Schreiben kennst, und „Online prüfen“.
- Dein Entwurf bleibt erhalten, wenn du zwischendurch weggehst. Nicht im Tagwerk, das bleibt so lang wie bisher.
- Im Wörterbuch stand für suegra „Schwiegervater“, für chica „Junge“, für novia „Bräutigam“. Berichtigt, dazu gut 80 neue Wörter.

## 26.12.44
**Neue Übung „Genau hinhören“.** Zu deiner Frage vom 26.12.: Verschliffenes wie och als å sagt die Computerstimme nicht, darum kein Diktat mit Gleichklängen, sondern Satzpaare mit einem hörbaren Unterschied.
- **So geht es:** Du hörst einen Satz und tippst an, was er heißt: Jag hyr en båt oder Jag hör en båt, Llego tarde oder Llegó tarde. Danach stehen beide Sätze untereinander, jeder mit Vorlese-Taste, nach einem Fehler mit einem Hinweis zum Laut.
- **Schwedisch 49 Paare:** langer und kurzer Vokal, y und ö, å, ä und ö, sj und tj, lj, -ton und -tio, barnet und barnen.
- **Spanisch 54 Paare:** Betonung (pago, pagó; firme, firmé), -n und -s am Ende, r und rr, n und ñ, casado und cansado.
- **Im Tagwerk** reihum mit „Fehler finden“, „Umbauen“ und den Zahlen, es wird nicht länger. „Ohne Ton“ macht daraus eine Aufgabe ohne Hören. Einzeln unter „Üben“ bei „Hören und Sprechen“, mit Übersicht im Themenblatt.
- **Planung:** Haben zwei dieser Übungen dieselbe Quote, setzt die aus, die zuletzt dran war. Vorher war es die, die am längsten wartete.
- Im Wörterbuch stand für pera „aber“ und für perra „Hund“. Berichtigt, dazu rund 30 neue Wörter.

## 26.12.43
**Neues Thema „Vergleichen & Steigern“ in beiden Sprachen, je 44 Sätze.** Die größte Lücke aus deiner Frage vom 26.12.
- **Schwedisch:** varmare än, lika … som, ju … desto, allt dyrare, fler oder mer, färre oder mindre, bättre und bäst, störst und största, dubbelt så, än någonsin, det är bäst att.
- **Spanisch:** más … que, más de, de lo que, tan und tanto … como, cuanto más, cada vez menos, mejor und peor, -ísimo, el doble que, más que nadie, inferior a.
- **Themenblatt** mit neun Zeilen Übersicht und vier Punkten, dazu „Fehler finden“ aus den Sätzen.
- **Rückmeldung:** Im Vergleich stehen die kleinen Wörter mit ihrer Bedeutung dort: än „als“ (nicht „noch“), que „als“ (nicht „dass“). Formen, die es nicht gibt, nennt sie beim Namen: gamlare, richtig äldre.
- Das Tagwerk wird nicht länger. Die Sätze kommen dort nach und nach, wie alle neuen; schneller geht es im Themenblatt mit „10 Aufgaben üben“.

## 26.12.42
**Konnektoren und Präpositionen: Was dir fehlt, kommt gezielt wieder.** Teil 2 von 2 zu deinen Fragen vom 26.12.
- **Umgangen:** Löst du einen Satz mit como, ist das richtig. Die App merkt sich, dass „ya que“ noch fehlt, und zeigt nach drei Tagen „Y…“ in der Lücke. Schreibst du dort wieder ein anderes richtiges Wort, fragt sie einmal nach; beim nächsten Mal steht ein Buchstabe mehr da.
- **Nicht gewusst, falsch oder mit Auswahl gelöst:** kommt nach drei Tagen wieder.
- **Selbst geschrieben:** kommt nach 14, 45 und 120 Tagen wieder. Dazwischen kommen Wörter, die noch nie dran waren.
- **Im Tagwerk** höchstens eines am Tag, auf einem Platz der Übung des Tages. Es werden also nicht mehr Aufgaben.
- **Am Satzanfang** steht dein Wort nach dem Prüfen groß, auch wenn du es klein geschrieben hast.
- Zurücksetzen und Backup nehmen den Stand mit. Er braucht höchstens 9 KB.

## 26.12.41
**Was richtig ist, zählt als richtig; was verlangt ist, steht in der Lücke.** Teil 1 von 2 zu deinen Fragen vom 26.12.
- **Konnektoren und Präpositionen:** Die drei Vorgaben stehen nicht mehr offen da, sondern hinter „Auswahl zeigen“. Wer sie öffnet, bekommt höchstens „fast richtig“.
- **Jedes passende Wort gilt,** ohne Nachfrage: „Se quedó en casa ya que estaba enfermo“ ist richtig, darunter steht „Auch richtig: porque, puesto que, dado que“. 269 weitere Lösungen in 200 Sätzen.
- **Passt in den Satz, heißt aber etwas anderes** (när statt så fort für „sobald“): fast richtig, mit der Bedeutung.
- **ser / estar, por / para, den / det / de, bestimmter Plural** stehen grau in der Lücke. Schreibst du etwas anderes, fragt die App einmal nach, jetzt auch bei Sätzen aus der Satzbank.
- **Die Zeile „Übersetze …“ und „Ergänze die Lücke“ ist weg.** Steht oben noch etwas, ist es wichtig.
- **Der Satz bleibt stehen,** wenn du „Grundform zeigen“ oder „Auswahl zeigen“ antippst (rutschte 4 px).
- „Sitzt“ zählt bei Konnektoren und Präpositionen von vorn, weil ein Teil der alten Treffer vom Ausschließen kam. Deine Statistik bleibt.

## 26.12.40
**Aufgaben mit fester Auswahl fragen nach, statt eine andere richtige Lösung als falsch zu werten.** Zu deinem Bildschirmfoto „Pablo se ve muy guapo hoy“ vom 26.12.
- **Neu:** Schreibst du bei „ser oder estar“ ein ganz anderes Verb, kommt erst ein Hinweis („se ve ist auch richtig. Zur Wahl stehen hier aber ser und estar.“). Danach zählt, was du dann schreibst. Ebenso bei por oder para, den/det/de, Konnektoren und Präpositionen mit Vorgaben.
- **Eine Form der Auswahl zählt sofort**, auch eine falsche oder vertippte (es statt está).
- **„La fiesta será en el parque“ gilt.** Bisher galt dort nur „es“.
- **Wörterbuch:** „se ve“ heißt auch „sieht aus“, bisher stand dort nur „man sieht“.

## 26.12.39
**Richtige Antworten, die zu Unrecht falsch waren, und kein leerer Raum mehr über deiner Antwort.** Zu deinem Bildschirmfoto vom 26.12.
- **„La novelista, cuyas novelas …“ gilt.** Falsch bleibt an deinem Satz nur „aislado“ (richtig: aislada).
- **123 weitere Fassungen in 85 Sätzen gelten jetzt einzeln.** Sie galten bisher nur, wenn man zugleich noch etwas anderes änderte: „fueron traducidas“ nur zusammen mit „vive aislada“, „i föreningen“ nur zusammen mit „Först i fjol“.
- **Nach dem Prüfen:** Braucht die Rückmeldung mehr Platz, schrumpft zuerst der Abstand zwischen Aufgabe und Antwort. Bisher blieb er stehen, und der deutsche Satz rollte oben aus dem Bild.

## 26.12.38
**Zwei schwedische Sätze ersetzt, die so kaum jemand sagt.** Deine Entscheidung vom 26.12.
- **s-Passiv:** „Dörrarna stängs när konserten börjar“ statt „Affären öppnas klockan nio“. Türen werden im Schwedischen mit -s geschlossen, Geschäfte öffnen und schließen ohne: Affären öppnar klockan nio.
- **ju:** „Det var ju klart att det skulle regna på midsommar“ statt nur „Det var ju klart“. Allein kann das auch heißen, dass etwas fertig war.
- Beide Sätze kommen als neue. Der erste stand bei dir auf dreimal richtig, der zweite war im Backup vom 23.12. noch nicht dran.

## 26.12.37
**Durchsicht: klarere Texte, gleiche Dinge gleich benannt, 15 deutsche Sätze berichtigt.** Dein Auftrag vom 25.12.
- **Übersetzungen:** Deutsche Sätze, die nach Übersetzung klangen, zum Beispiel „Sie fährt mit ihrem Fahrrad zur Arbeit“ (vorher „nimmt ihr Fahrrad zur Arbeit“), „Es fällt mir immer schwerer, früh aufzustehen“ (vorher „Es wird mir immer schwerer“), „Doktorarbeit“ statt „Abschlussarbeit“ für tesis. Dein Lernstand bleibt.
- **Neue richtige Fassungen:** „löfte om att …“, „Det var ju typiskt“, „Hon cyklar till jobbet“, „Es una pena que …“ und weitere.
- **Ein Name je Sache:** Fehlerquote, Lernzeit, Singular und Plural, Nomen, Online prüfen; „oder“ statt „vs.“ in Themennamen. Kachel und Seite heißen gleich.
- **„Richtig in Lateinamerika“** oder „Richtig in Spanien“ statt „Andere Norm“.
- **Schwedische und spanische Wörter** stehen in deutschen Texten überall kursiv in ihrer eigenen Schrift, auch in Land & Leute, bei falschen Freunden und in den Hinweisen beim Üben.
- **Klarer:** „Deine Zahlen“ im Thema, hartnäckige Sätze, Wiederholungen über der Obergrenze, die Texte der Kacheln unter „Üben“, die Einstellungen (neue Gruppen „Nach dem Prüfen“ und „Neue Sätze“).
- **Karten:** Auf Heute, in Land & Leute und bei den Festen steht der Beispielsatz über seiner Übersetzung, der Lautsprecher immer rechts daneben. Kennzahlen der Lernzeit kleben nicht mehr aneinander, ein Punkt rutscht nicht mehr allein in die nächste Zeile.

## 26.12.36
**Prozentzahlen am Ende des Tagwerks in einer Linie.** Dein Hinweis vom 25.12.
- **Alle mit Nachkommastelle:** Bisher stand 41 % in der Zeile und 41,1 % darunter. Jetzt überall 41,1 %, auch beim Schnitt in der Legende, und die Rechnung geht auf: 40,2 und +0,9 sind 41,1.
- **Zwei feste Spalten:** rechts die Quote, davor die Veränderung oder die Quote von vorher, Komma unter Komma, in der Liste, im aufgeklappten Thema und bei „klar über Schnitt“.
- **Jede Quote nur einmal:** Bei „klar über Schnitt“ stand sie oben gerundet und darunter noch einmal genau. Jetzt steht dort nur noch „28,1 → 25,4 %“.
- **„Schwerpunkt“:** Wird es auf schmalen Bildschirmen eng, rutscht es unter die Punkte. Vorher stapelten sich die Punkte.

## 26.12.35
**Nordlicht flüssig, Fehlerquote über den Sätzen, kürzere Prüfung.** Deine Fotos und Wünsche vom 25.12.
- **Aufleuchten nach dem Tagwerk:** Es ruckelte, weil die App selbst nur etwa 30 Bilder je Sekunde zeichnete und dafür viel rechnete. Jetzt zeichnet sie jedes Bild, das der Bildschirm zeigt, mit weniger als der halben Arbeit. Oben rechts hatte das Polarlicht eine harte Kante, die ist weg.
- **Ende des Tagwerks:** Im aufgeklappten Thema steht die Fehlerquote über deinen Antworten.
- **Neue richtige Fassungen:** „som familjen aldrig pratade om“, „Alla medarbetare får sitt eget skrivbord“, „och nu seglar han i skärgården“, „för din jobbintervju på reklambyrån“.
- **Rückmeldung:** „imorgon“ steht nicht mehr als Fehler neben „i morgon“. Erklärungen dazu, warum gick und nicht har gått, warum byrå und nicht agentur, und welche Präposition nach tiempo steht.
- **Tests:** Vor einer Lieferung laufen nur noch die, die zur Änderung passen; 20 doppelte oder veraltete sind gestrichen (Zahlen in docs/BEFUNDE.md).

## 26.12.34
**Zurücksetzen lässt sich rückgängig machen.**
- **Sieben Tage aufgehoben:** Nach dem Zurücksetzen einer Sprache steht gleich „Rückgängig“ da, danach in den Einstellungen eine Zeile zum Wiederherstellen, auch nach einem Neustart der App. Zurück kommt alles: Sätze, Statistik, Etappen, gesammelte Sätze. Was du seitdem in der Sprache geübt hast, wird ersetzt; davor fragt die App.
- **Blatt statt zweitem Tipp:** Es zeigt, wie viele Sätze und Übungstage gelöscht würden, und bietet vorher ein Backup an. Gelöscht wird erst mit der roten Taste, und die ist eine halbe Sekunde gesperrt, damit ein Doppeltipp nichts anrichtet.
- **Gründlicher:** Auch der Schwerpunkt der Woche und das Gedächtnis für „klar über Schnitt“ werden jetzt mit zurückgesetzt; vorher blieben sie stehen.

## 26.12.33
**Das Ergebnis des Tagwerks lässt sich noch einmal ansehen.** Dein Wunsch vom 25.12.
- **Tipp auf die Leiste** der Tageskarte nach dem Tagwerk (die grünen und roten Felder, jetzt mit Pfeil): Das Rundenende ist wieder da, mit Themen, Fehlern und Bonus-Satz. Es bleibt bis zum Ende des Tages, auch nach einem Neustart der App, für jede Sprache eins.
- Übst du danach weiter, zeigen die Themen den Stand von jetzt gegen den vor dem Tagwerk.

## 26.12.32
**Die Wünsche nach den zwölf Trauben passen auch auf schmale Handys.** Der Test für 320 px war bei GitHub rot (Läufe zu 26.12.30 und 26.12.31): In breiteren Schriften ragte die Liste über den Rand.
- **Jahresblatt statt Tabelle:** drei Monate je Zeile, der Wunsch steht unter dem Monat. Das passt in jeder Schrift.
- **Tests:** `tools/ci-schriften.conf` stellt die Schriften der CI nach. Alle Browser-Tests laufen jetzt vor jeder Lieferung damit.

## 26.12.31
**Die Bilder zu Land & Leute sind neu gezeichnet, und der Himmel antwortet auf dein Tagwerk.**
- **Bilder wie aus einem Druck:** wenige Farben, klare Formen, alle Töne im selben Punktraster wie Sonne und Mond auf der Tageskarte. Sie stehen nicht mehr als bunter Kasten in der Karte, sondern lösen sich nach unten in Punkte auf. Hell und Dunkel haben eigene Farben.
- **Alle zwölf sind neu,** auch im Motiv: bei ‹tretår› wird die Zimtschnecke von Tasse zu Tasse weniger, bei ‹friolero› zeigt das Thermometer 18 Grad.
- **Leicht bewegt auf „Heute“:** Lichtstraße auf dem Wasser, Dampf, Strahlenkranz, der Lichtfleck wandert. In der Sammlung stehen sie still.
- **Aufleuchten nach dem Tagwerk:** Kurz nach dem Stempel leuchtet der Himmel hinter dem Ergebnis auf, gut vier Sekunden lang: Polarlicht, wenn über Stockholm gerade welches stehen kann, sonst nachts Sterne mit einer Sternschnuppe, am Tag und in der Dämmerung Wellen von dort, wo die Sonne steht. Die Schrift bleibt frei.

## 26.12.30
**„Heute“ passt öfter zum Augenblick.** Die drei Ideen, die du ausgesucht hast.
- **Land & Leute zum Moment:** Steht der Mond über Stockholm, kommt ‹mångata›, am Nachmittag ‹merendar›, im Juli ‹smultronställe›. Warum gerade diese Karte, steht darüber. 17 schwedische und 15 spanische Karten haben so eine Regel; dieselbe kommt auf diesem Weg erst nach sechs Wochen wieder, sonst läuft die Reihe weiter wie bisher.
- **Zwölf Bilder dazu,** sechs je Sprache, gezeichnet. Bei ‹mångata› hat der Mond seine Phase von heute, solange er mehr als halb voll ist.
- **Sonne und Mond zum Antippen:** Neben dem Gruß steht jetzt die Sonne oder der Mond, wie er gerade aussieht. Antippen zeigt Aufgang, Untergang und Tageslänge in Stockholm oder Madrid, auf Schwedisch oder Spanisch, dazu den Lauf beider über den Tag. Jedes Wort lässt sich nachschlagen.
- **An Silvester zwölf Trauben:** nur im Spanischen, vom 31. Dezember bis in die Nacht. Jede Traube ist ein Monat mit einem Wunsch, zuerst Wörter aus deinen Sätzen.

## 26.12.29
**Freie Plätze bleiben nicht mehr leer.** Es konnte vorkommen, dass 17 Wiederholungen kamen und trotzdem 6 Sätze warteten: Aus einem Thema kam höchstens ein Viertel, auch wenn noch Platz war.
- **Wiederholungen:** Das Viertel je Thema gilt nur noch, solange der Tag damit voll wird. Sind danach Plätze frei, kommen die wartenden Sätze dran. Weniger wartende heißt auch: mehr neue Sätze.
- **Die Zahl der Übungen richtet sich danach, was sitzt.** Braucht dich keine Grammatik-Übung, fällt sie an dem Tag aus. „Fehler finden“, „Umbauen“ und „Uhrzeiten, Zahlen, Datum“ kommen, wenn sie sitzen, nur jeden dritten Tag. Zwei Übungen bleiben immer.
- **Den Platz** bekommen Sätze, die auf ihre Wiederholung warten; wartet keiner, wird das Tagwerk kürzer.
- **„Sitzt“ erklärt:** Unter „Grammatik-Training“ steht, wie viele Übungen sitzen. Antippen zeigt, was das heißt.

## 26.12.28
**Was sitzt, kommt seltener; was hakt, öfter.** Die Grammatik-Übung des Tages lief bisher stur reihum. Jetzt richtet sie sich danach, was du brauchst.
- **Sitzt** heißt: 90 % der letzten 20 Aufgaben richtig, frühestens nach 15. Dann kommt die Übung nur noch alle vier Wochen zur Kontrolle, und wenn dabei zu viel danebengeht, wieder öfter. Unter „Grammatik-Training“ steht es dabei.
- **Die freien Tage** bekommen die Übungen mit den meisten Fehlern und solche, die du noch nicht kennst, höchstens jeden dritten Tag dieselbe.
- **Weniger Wiederholtes:** Jede Übung merkt sich jetzt die letzten 40 Aufgaben statt 12, ohne mehr Speicher zu brauchen.

## 26.12.27
**Neu: Datum und Ordnungszahlen in beiden Sprachen.** Kein Thema braucht gerade neue Sätze, das hier fehlte ganz. Es kommt im Tagwerk mit den Uhrzeiten und Zahlen dran und hat ein eigenes Thema zum Üben.
- **Schwedisch:** ‹den sjuttonde mars›, ‹på tredje våningen›, ‹på sjuttonhundratalet› (das 18. Jahrhundert), ‹Karl den tolfte›. Zu hören ist vor allem der Unterschied von ‹sjunde›, ‹sjuttonde› und ‹tjugonde› schwer.
- **Spanisch:** ‹el diecisiete de marzo› mit Grundzahl, ‹el tercer piso›, aber ‹la tercera planta›, ‹siglo dieciocho›, ‹Felipe sexto›, aber ‹Alfonso trece›.
- **98 Sätze,** bei „Fortgeschritten“ zur Hälfte zum Hören. Ziffern kannst du tippen, wie du magst: 17.3., 17/3, 17 3 oder 17 mars. Nach einem Fehler steht in Worten da, was du getippt hast; bei einem Datum mit Jahr nur der Teil, der nicht stimmt.
- **Uhrzeiten, Zahlen, Datum kommen wieder öfter:** Seit dem Diktat im Tagwerk machte jeden Tag die Übung Platz, die am besten sitzt, und das waren fast immer die Uhrzeiten. Neues bleibt jetzt an der Hälfte der Tage drin, und in der Übung kommt öfter, was neu ist oder oft falsch.
- **Wörterbuch:** Ordnungszahlen (schwedisch bis 99, spanisch bis zehn), Jahrhunderte mit den Jahren, dazu gut 30 weitere Wörter.

## 26.12.26
**Am Ende der Runde siehst du die alte Quote wieder in der Grafik.** Dein Wunsch vom 24.12.
- **Ring für vorher, Punkt für jetzt:** So war es bis 26.12.19, nur lag der Ring meist unsichtbar unter dem Punkt, weil ein Tagwerk ein Thema im Median um 0,4 Punkte verschiebt. Er ist jetzt größer als der Punkt; schon bei kleinen Änderungen sitzt der Punkt sichtbar außermittig darin. Der Schweif aus 26.12.20 entfällt.
- **„○ 13,8 → ● 13,0 %“ statt „von 13,8 auf 13,0 %“:** Die Zeichen vor den Zahlen sind die der Grafik, eine Legende braucht es nicht. Auch bei den Themen-Etappen steht jetzt „17 % → 5 %“.
- **Tests:** Zwei hatten den 24.12. fest eingetragen; ab dem 25.12. wären sie rot gewesen und hätten jede neue Version aufgehalten. Drei weitere wären im Januar gekippt. Berichtigt; `tools/kalender.js` lässt alle Einheitstests an anderen Tagen laufen.

## 26.12.25
**„Tenía sueño“ gilt für „müde“ jetzt in jedem Satz, und mit ihm gut 350 weitere richtige Fassungen.** Dein Bildschirmfoto vom 24.12.: In „Me di cuenta que tenía sueño“ war nur das fehlende „de“ falsch.
- **Prüfung:** Bei „Estoy cansado“ galt „Tengo sueño“ schon, in vier anderen Sätzen mit „müde“ nicht. Ein neues Werkzeug sucht solche Lücken: Es lernt aus der Satzbank, was gleichwertig ist, und nennt jeden Satz, dem es fehlt. Von 919 Fassungen, die ich danach geschrieben habe, galten 363 als falsch oder als Tippfehler; die guten sind eingetragen. Beispiele: „me da lo mismo“, „se acostó pronto“, „me hace falta“, „Affären öppnar klockan nio“, „firman“ und „bolaget“ für „die Firma“, „räntorna har stigit“.
- **Überall gleich:** „solamente“ gilt wie „solo“, „peli“ wie „película“.
- **Unsinn entfernt:** Die App bildet zu jedem Subjuntivo auf -ra auch den auf -se und hielt „fuera“ (draußen) für ein Verb („fuese hace frío“). Das war bisher Satz für Satz von Hand ausgeschlossen, jetzt erkennt sie es.
- **Erklärung zu „darse cuenta de que“:** Ohne „de“ hört man es oft, es gilt aber als Fehler.
- Dazu 26 Wörter im Wörterbuch.

## 26.12.24
**„Auch richtig“ zeigt dir nicht mehr deine eigenen Wörter, und die Leisten des Handys folgen Hell und Dunkel.**
- **Auch richtig:** Du schreibst „se alegraron mucho cuando vieron la nieve“, richtig, und darunter steht als andere Fassung „se alegraron mucho al ver“. Verglichen wurde nur mit dem Lösungssatz, nicht mit deinem. Was nur Wörter bringt, die du selbst schon geschrieben hast, kommt nach einer richtigen Antwort nicht mehr; hier steht jetzt „muy felices“. Durchgezählt an allen Sätzen: Nach einer anderen richtigen Fassung traf es vorher gut jedes vierte Mal zu. Bleibt nichts Neues übrig, fehlt die Zeile. Nach einem Fehler ändert sich nichts.
- **Leisten oben und unten:** Firefox färbt sie bei einer installierten App nur dann fest ein, wenn die App ihm zwei Farben nennt. Tagwerk nannte zwei helle, darum blieben die Leisten auch abends hell. Eine davon fehlt jetzt, damit gelten die Farben von Firefox: tags hell, abends dunkel, wie dein Handy. Nachgelesen im Quelltext von Firefox 162, auf einem Handy nicht ausprobiert. Firefox merkt sich die Änderung beim ersten Start und zeigt sie beim nächsten.

## 26.12.23
**Die App startet rund ein Viertel schneller, und eine Typprüfung läuft bei jedem Test mit.**
- **Start:** Vor dem ersten Bild zählte die App deinen Wortschatz und erzeugte dafür rund 32.000 Verbformen des Wörterbuchs. Das war seit 24.106.0 so, ohne dass es auffiel; gedacht war es andersherum. Jetzt passiert es zwei Sekunden danach. Mit deinem Backup in Chromium gemessen: erstes Bild nach 0,33 statt 0,46 Sekunden, auf ein Viertel gedrosselt nach 1,3 statt 1,75. Ein Test hält das fest.
- **Typprüfung:** TypeScript liest den vorhandenen Code mit, ohne dass er umgeschrieben wird, und meldet vertippte Felder, zu viele Argumente und unmögliche Vergleiche. Von neun absichtlich eingebauten Fehlern findet sie alle, ESLint allein einen. Dauer: eine halbe Sekunde. In der App ändert sich dadurch nichts.
- **Aufgeräumt:** Dabei fielen drei Reste auf, die nichts mehr taten (zwei Felder, die nur geschrieben wurden, eine Aktion ohne Knopf). Einen echten Fehler fand sie nicht.

## 26.12.22
**Nach einem Fehler: dein Wort → das richtige, und unter jedem, was es ist.** Deine Wahl (B) unter drei Entwürfen.
- **Beide Wörter nebeneinander,** die Erklärung direkt darunter. Mehrere Stellen fluchten wie in einer Tabelle, nur ohne Linien. Fehlt ein Wort oder ist eins zu viel, steht an seiner Stelle ein leeres Feld. Lange Wörter und Zahlen stehen untereinander, statt mitten im Wort umzubrechen.
- **Zusammengesetzte Formen bleiben zusammen:** „är → har … gått“ mit „sein, Präsens“ und „gehen, Perfekt“. Vorher drei Zeilen, und gått stand dort nur als „fehlt (gehen)“.
- **Nur, was sich unterscheidet:** hög → höga heißt jetzt „en-Wort“ und „Mehrzahl, bestimmte Form“ statt zweimal „hoch“; någon → något „jemand“ und „etwas“; hotell → hotellet „Hotel“ und „das Hotel“. Heißen zwei Wörter wirklich dasselbe, steht genau das da: även → också, „heißt beides ‚auch‘“.
- **Mehr Stellen erklärt:** tidig → tidigt; i, om und på bei Zeitangaben (Dauer, von jetzt an); I vinter → På vintern (dieses Jahr, jedes Jahr); hasta → para bei Fristen; puso → hizo und die anderen Verben für „werden“; habrías → hubieras.
- **Beim Übersetzen steht der Vergleich immer da,** auch wenn es zu den Wörtern nichts zu sagen gibt (para → por); die Erklärung darunter nennt dann die Verbindung. Von deinen 117 Fehlern im Backup haben jetzt 114 einen Vergleich, vorher 90.
- „Mit der geübten Form“ steht jetzt unter dem Vergleich, direkt über ihrer Erklärung.
- Gilt überall gleich: Übersetzen, Lücken, Verbformen, Zahlen, Rundenende. Gespeichert wird nichts Neues.

## 26.12.21
**Zeitform-Übungen lassen nur noch eine Zeitform zu, die Themenliste am Tagwerk-Ende bricht nicht mehr um.**
- **Präteritum oder Perfekt, Perfecto oder Indefinido:** Alle 206 Sätze der drei Zeitform-Themen gelesen. Von den Sätzen, die mit 26.12.20 das Präteritum dazubekamen, lag nur einer in einer Zeitform-Übung (Jag har precis ätit); die anderen üben Partikeln, sin, Relativwörter oder Wortschatz, dort stört es nicht. Dafür waren andere Sätze schon länger offen: „Hast du deine Schlüssel gefunden?“ ließ im Spanischen immer beide Zeitformen gelten.
- **Acht Sätze ersetzt,** mit einer Zeitangabe, die entscheidet: „Ich habe diese Woche schon dreimal trainiert“ statt „Ich habe gerade gegessen“, „Das habe ich dir heute schon dreimal gesagt“ statt „Ich habe es dir schon gesagt“. Sie beginnen als neue Sätze; geübt hattest du von den alten laut deinem Backup nur einen („Ich habe meine Schlüssel verloren“, dreimal).
- **Vier Sätze im Deutschen geschärft,** dein Lernstand bleibt: „Hast du das Buch schon zu Ende gelesen?“, „pflegte zu erzählen“ statt „erzählte“.
- **Drei Lücken bei der Norm:** „wie in Lateinamerika“ nahm auch he currado, ha telefoneado und has tomado una decisión. Jetzt zählen sie dort als „Andere Norm“.
- **Ein Test wacht darüber:** Gelten in einer Zeitform-Aufgabe beide Zeitformen, schlägt er an. Zehn Ausnahmen stehen mit Grund darin.
- **Themen am Tagwerk-Ende:** Der Name hat die Zeile für sich, Veränderung und Quote stehen darunter neben den Punkten. Kein Name bricht mehr um; eine Zeile ist 53 px hoch, vorher 60 bis 94.
- **Wort für Wort unter der Lösung:** alle Zeilen im selben Abstand. Vorher stand ein Paar (är, har) enger zusammen als ein einzelnes Wort (gått), was nach einem Versehen aussah.
- **Angefangenes Tagwerk nach einem Update:** Ersetzt das Update einen Satz darin, fällt nur dieser weg. Vorher war das ganze Tagwerk verloren.
- Kleinigkeiten: kein doppelter Punkt mehr nach „gustar & Co.“; die Erklärung zu „i pension“ sagt „gehört zu gå“ statt „steht nur nach gå“.

## 26.12.20
**Ende des Tagwerks: alle Themen, und bei jedem steht, wie sich die Schätzung verändert hat.**
- **Alle Themen der Runde stehen da,** die mit Fehlern zuerst. „und 6 weitere Themen ohne Fehler“ entfällt: Das war weder gezeigt noch versteckt.
- **Je Thema die geschätzte Fehlerquote und davor ihre Veränderung,** etwa „+1,3  15 %“. Aufgeklappt „von 13,4 auf 14,7 %“. Den Ring für vorher gibt es nicht mehr: Er sah dem Punkt für jetzt zu ähnlich, und meist lagen beide aufeinander (in deinem Backup verschiebt ein Tagwerk ein Thema im Median um 0,4 Punkte).
- **Im Streifen läuft ein Schweif von vorher zum Punkt.** Man sieht die Richtung, ohne sich etwas zu merken. Zu sehen ist er vor allem nach „Thema üben“, da bewegt sich mehr.
- **Kein Pfeil an dieser Stelle.** Pfeile stehen in der Themenliste und heißen dort „letzte vier Wochen gegen die vier davor“. Die Erklärung zu „Schätzung“ sagt jetzt beides.
- **Nach einer Pause fehlt nichts mehr:** Der Stand vor dem Tagwerk wird mit gespeichert (rund 400 Zeichen, nur bis zum Ende des Tagwerks).
- **Deine Antworten:** „tog universitetsexamen“ und „som vi pratade med“ gelten jetzt. „är nu i pension“ bleibt falsch, die Erklärung sagt, warum: är pensionerad, aber har gått i pension.
- **Derselbe Fehler woanders:** Das deutsche Perfekt lässt oft offen, ob Schwedisch Präteritum oder Perfekt steht. 118 schwedische Sätze mit Perfekt gelesen; bei 15 weiteren gilt nun auch das Präteritum (Han glömde sina nycklar). Wo es um das Ergebnis jetzt geht, bleibt es beim Perfekt.

## 26.12.19
**„Auch richtig“: Nach dem Prüfen siehst du, wie man es noch sagen kann.** Dein Vorschlag mit dem Satz „Vor Weihnachten ist hier immer viel los“: Mit „viele Leute“ übersetzt, zeigt die App jetzt auch „fullt upp“ (viel zu tun) und „mycket på gång“ (es passiert viel). Gegolten haben diese Fassungen schon lange, zu sehen waren sie nie.
- **Vertreter statt Permutationen.** Höchstens drei, und nur, was sich in der Sache unterscheidet: ein anderes Wort, eine andere Wendung, ein anderer Bau. Andere Endungen, männlich oder weiblich, -ra oder -se und zwei Änderungen auf einmal fallen weg. Verglichen wird mit dem Satz, der dasteht, also möglichst nah an deinem.
- **Nach „Falsch“ bis zu drei Zeilen,** je das andere Stück mit den Wörtern daneben. Antippen klappt den ganzen Satz auf: das Andere kräftig, jedes Wort nachschlagbar, mit Vorlesen.
- **Nach „Richtig“ eine Zeile, jedes Mal eine andere.** Wer eine Fassung kann, schreibt sonst immer dieselbe. Nur, wenn es etwas Neues zu zeigen gibt; „även“ für „också“ zählt nicht.
- **Lesarten beim Namen, wo der deutsche Satz offen ist:** „müde“ als erschöpft oder schläfrig (tengo sueño), „spielt gut“ mit Ball oder Instrument (juega, toca), „fahren“ allgemein oder mit dem Auto (åker, kör), „brav“ als lieb oder gehorsam (snäll, lydig). 55 Sätze. Dazu, wo es das Wörterbuch weiß, umgangssprachlich, gehoben oder die Gegend; was nur in einer Gegend gilt, steht hinten.
- **Bei Lücken** steht in einer Zeile, was sonst noch hineinpasst (nog: auch säkert, troligen). **Bei Wortkästchen** die anderen Reihenfolgen.
- Vier Sätze lassen eine Lesart mehr zu als bisher: „Du musst aufpassen“ auch „vara uppmärksam“, „Wir verstehen uns gut“ auch „förstår varandra“, „läuft fünf Kilometer“ auch „går“, „Wir fahren um sechs los“ auch „kör“. Die Erklärung zu „Es wird morgen regnen“ widersprach einer Fassung, die gilt (ska regna); sie sagt jetzt, wann ska passt.
- Gespeichert wird nichts dazu. Acht neue Tests, sechs neue Ansichten in der Sichtprüfung.

## 26.12.18
**Blätter schließen mit Bewegung, zeigen, dass es weitergeht, und lassen sich sichtbar wegwischen.** Dein Auftrag, der vierte Kandidat aus der Durchsicht. Gilt für alle vier Arten: Thema, Wort, Begriff, Postkarte.
- **Schließen ist die Umkehr des Öffnens:** Das Blatt gleitet nach unten weg und verblasst, der dunkle Grund mit ihm. Die Seite darunter ist trotzdem sofort bedienbar. Wer im System Bewegung reduziert hat, sieht keine.
- **Weicher Rand:** Solange unten Inhalt folgt, läuft er über dem Fuß weich aus; ist man gescrollt, auch oben. Am Ende verschwindet der Rand. Nur der Inhalt scrollt, „Schließen“ und „10 Aufgaben üben“ bleiben stehen; die feste Linie über dem Fuß entfällt.
- **Wegwischen gab es schon, man sah es nur nicht.** Jetzt hat jedes Blatt auf dem Handy oben einen Griff. Daran geht es immer, auch wenn der Inhalt gescrollt ist (bisher nur ganz oben). Losgelassen fällt das Blatt von dort weiter, wo der Finger war; wer es sich anders überlegt und wieder nach oben zieht, behält es offen.
- **Ein Wort aus dem Themenblatt legt sich darüber.** Bisher ersetzte es das Themenblatt, und nach „Schließen“ war beides weg. Jetzt liegt das Themenblatt noch da, an der Stelle, an der du warst. „Schließen“, Wegwischen, Tippen daneben und die Zurück-Geste gehen alle genau einen Schritt zurück (bisher schlossen Wischen und Zurück-Geste alles).
- **Behoben:** Wer neben dem Blatt wischte, scrollte die Seite dahinter. Brach das System eine Wischgeste ab, blieb das Blatt verschoben stehen. Beim Begriffsblatt stand „Schließen“ rechts statt links.
- Sechs neue Browser-Tests, drei neue Ansichten in der Sichtprüfung.

## 26.12.17
**„Verben mit Präposition“: 50 Sätze je Sprache.** Dein Auftrag: dasselbe wie bei „Adjektivendungen & bestimmte Form“ (26.12.14), für beide Sprachen. Bisher gab es nur Auswahlaufgaben mit drei Möglichkeiten, 57 schwedische und 58 spanische. Deine Quote laut Backup vom 23.12.: 3 von 17 falsch auf Schwedisch, 7 von 33 auf Spanisch.
- **Die Lücke ist die Präposition**, zum Eintippen statt zum Auswählen, danach übersetzt du den ganzen Satz frei. Schwedisch 12 Sätze A2, 14 B1, 24 B2; Spanisch 11, 14 und 25.
- **Gewählt ist, was vom Deutschen abweicht:** ‹skratta åt› (über), ‹förtjust i› (von), ‹känna igen på› (an), ‹ägna sig åt› (sich widmen, ohne Präposition), ‹enfadado con› (auf), ‹cambiar por› (gegen), ‹sospechar de› (verdächtigen, ohne Präposition).
- **Was auf B2 schwer bleibt, steht in eigenen Sätzen:**
  - vor einem Nebensatz: ‹räkna med att›, ‹hindra från att›; ‹darse cuenta de que›, ‹insistir en que›, ‹contribuir a que› mit Subjuntivo;
  - am Ende oder vorn: ‹Skörden behöver ingen oroa sig för›, ‹Det pratar vi aldrig om›; ‹La comadrona en la que confiábamos›, ‹De la iluminación se encarga …›;
  - durch ein Objekt getrennt: ‹anklaga fabriken för att›, ‹obligar al piloto a›;
  - verwechselbar: ‹beroende av› und ‹beroende på›, ‹räkna med› und ‹räkna på›, ‹trött på› und ‹trött av›.
- **Jeder Satz hat seine Erklärung und einen typischen Fehler**, der auch unter „Fehler finden“ kommt. Zwei Präpositionen gelten, wo beide üblich sind (‹besviken på› und ‹över›, ‹acusar de› und ‹por›).
- **Falsche Präposition an anderer Stelle im Satz:** Die Rückmeldung nennt jetzt die feste Verbindung (‹vergessen = olvidarse de›), wenn das Wörterbuch sie kennt. Bisher stand da nur, was falsch war. Das gilt in allen Themen; dafür kennt das Wörterbuch rund 90 Verbindungen mehr, auch beim Antippen.
- **Vorab geprüft:** 230 natürliche Übersetzungen nur aus dem Deutschen gelten, 177 typische Fehler gelten nicht (jetzt ein Test). Im ersten Durchgang galten 103 von 282 eigenen Fassungen als falsch; 51 davon waren richtig und stehen jetzt in den Alternativen.
- **Themenblätter:** je drei Verbindungen mehr in der Übersicht und vier Punkte statt einem, auch, wo gar keine Präposition steht (‹Det luktar fisk›, ‹Espero el autobús›).
- **Sechs Auswahlaufgaben berichtigt:** Eine der falschen Möglichkeiten war dort nicht sicher falsch (‹bero av›, ‹trött av›, ‹vänta efter›, ‹skratta över›, ‹volver de casa›, ‹huir por›).
- **Was sich für dich ändert:** Das Thema kann jetzt Schwerpunkt der Woche werden, „Thema üben“ bringt sieben Sätze und drei Auswahlaufgaben. Dein Stand im Thema bleibt. Im Speicher kommen je geübtem Satz rund 260 Zeichen dazu, für alle 100 etwa 26 KB.
- **Nicht zusammengelegt:** Im Spanischen gibt es daneben „Präpositionen & ‚a‘“ mit 44 Sätzen, viele davon auch Verben mit Präposition. Die neuen Sätze nehmen andere Verben oder andere Muster. Ob aus beiden ein Thema werden soll, steht in IDEEN.md.

## 26.12.16
**Abspielen sieht überall gleich aus, und man sieht, wenn gesprochen wird.** Dein Auftrag: „Mach Abspielen“, der dritte Kandidat aus der Durchsicht. Vorher gab es Abspielen als runde Taste, als Pille mit Wort und als eckige Taste mit Lautsprecher, „Langsam“ ebenso in drei Gestalten, und keine Vorlese-Taste zeigte, dass gerade gesprochen wird.
- **Eine Abspiel-Taste:** rund, gefüllt, Dreieck oder Pause. Im Hördiktat war sie schon so; jetzt auch bei Zahlen und Uhrzeiten, beim Lesen und in der Hörrunde. Die Wörter „Vorlesen“ und „Pause“ auf der Taste entfallen.
- **Zahlen und Uhrzeiten hören haben den Abspieler des Hördiktats:** Abspielen links, Schildkröte rechts, dazwischen eine Spur, über die beim Sprechen ein Strich läuft. „Ohne Ton“ steht jetzt darin statt lose unter dem Feld. Die Spur ist ein einziger Balken, sie verrät also nicht, wie lang die Zahl ist.
- **Beim Lesen steht „Langsam“ als runde Schildkröte neben der Abspiel-Taste** und ist gefüllt, solange es eingeschaltet ist.
- **Wer klingt, trägt einen Hof.** Jede Vorlese-Taste an einem Satz leuchtet, solange ihr Satz gesprochen wird, und die Wellen im Lautsprecher bewegen sich; das gilt auch, wenn die Lösung nach dem Prüfen von selbst vorgelesen wird. Im Abspieler leuchtet die Taste, die du angetippt hast: Abspielen oder die Schildkröte (vorher immer Abspielen).
- **Die Tastatur bleibt offen, wenn du beim Schreiben noch einmal hörst.** Im Hördiktat und bei Zahlen nahm jeder Tipp auf Abspielen, Langsam oder ein Wort der Spur dem Feld den Fokus; das fiel erst beim Nachmessen auf.
- **Tasten im Nachsprechen nicht geändert.** Die große Taste ist dort der nächste Schritt und braucht ihr Wort; die vier Pillen zeigen schon, welche Aufnahme läuft.
- **Anders als vorgeschlagen:** „Langsam“ ist nicht überall ein Umschalter. Bei einem einzelnen Satz spielt die Schildkröte sofort einmal langsam (ein Tipp statt zwei), beim Lesen schaltet sie um. Die Taste ist dieselbe.
- Fünf neue Browser-Tests, fünf neue Ansichten in der Sichtprüfung.

**Derselbe Kopf in jeder Runde.** Dein Screenshot aus den Verbformen: oben links „Terminar“, daneben „0 bien, 0 mal“, darunter „Verbformen“, darunter die Anweisung, alles grau, in zwei Größen und mit drei verschiedenen Abständen. Das war nicht neu (endlose Runden sahen seit November so aus), aber es passte nicht zum Rest.
- **Überall die Leiste:** Beenden oder Pause, Fortschritt, Zähler, darunter sofort die Anweisung und die Aufgabe, mit demselben Abstand wie im Tagwerk.
- **Endlose Runden** (Grammatik-Training) haben dieselbe Leiste ohne Ende: Je Aufgabe kommt links ein Feld dazu, in der Farbe des Ergebnisses; rechts steht die Nummer der Aufgabe. Der Text „0 richtig, 0 falsch“ entfällt, die Felder zeigen es.
- **Der Name des Themas steht nicht mehr als eigene Zeile da.** Du hast es gerade gewählt, und die Anweisung sagt dasselbe.
- **„Zweiter Versuch“ und „Gleiches Muster“** stehen als Marke neben der Anweisung. Die Aufgabe beginnt dadurch auf derselben Höhe wie beim ersten Mal, vorher rutschte sie nach unten.
- **Nachsprechen:** Die Zeile mit „Computerstimme“ und „Aussprachehilfen“ saß 14 px dichter an der Leiste als die Anweisung überall sonst. Jetzt gilt derselbe Abstand, der Satz steht entsprechend tiefer.
- Zwei neue Browser-Tests, zwei neue Ansichten in der Sichtprüfung.

**Schwedisch: acht Sätze zu falschen Freunden auf B1.** Dein Vorschlag, beim Warten auf Tests etwas Inhalt zu ergänzen. Das Thema steht bei dir auf B1, und dort gab es genau einen Satz. Neu: Eis (‹glass›, nicht ‹is›), Wange (‹kind›), nass (‹blöt›), schön fürs Auge (‹vacker›, nicht ‹skön›), frei haben (‹ledig›), faul (‹lat›, nicht ‹ful›), Stunde (‹timme›, nicht ‹stund›), kochen (‹laga mat›, nicht ‹koka›). Fünf davon kommen mit ihrem typischen Fehler auch unter „Fehler finden“.

## 26.12.15
**Alles Antippbare antwortet jetzt auf den Finger.** Du wolltest einen Aspekt der Oberfläche, der bisher nachlässig war, auf 10 von 10. Gewählt nach einer Durchsicht aller 173 Ansichten: Drei von vier antippbaren Flächen zeigten beim Drücken nichts (7383 von 9585), darunter die Leiste unten, Vorlesen, Zurück, „Pause“, alle Reiter und alle Links. Was antwortete, schrumpfte in fünf verschiedenen Größen.
- **Drei Antworten, je nachdem, was es ist.** Tasten geben nach (kleine runde etwas mehr, Karten etwas weniger, damit der Rand überall um ein bis drei Pixel rückt). Zeilen, Reiter und Säulen färben sich mit einem Hauch Tinte. Links, Wörter im Satz und Fachbegriffe bekommen einen Marker in der Farbe der Sprache.
- **Sofort hin, weich zurück.** Tinte und Marker sind ohne Übergang da und verblassen beim Loslassen; Tasten geben doppelt so schnell nach, wie sie zurückkommen.
- **„Weiter“, „Prüfen“, die Leiste unten und der Fuß eines Blatts antworten schon beim Aufsetzen des Fingers.** Der Browser wartet sonst rund 100 ms, damit beim Scrollen nichts aufblitzt; bei einem kurzen Tipp war die Ansicht dann schon neu gezeichnet, und die Taste hatte sich nie bewegt.
- **Was nichts zeigt, mit Absicht:** Gesperrtes, der schon gewählte Reiter oder Umschalter, der Grund hinter einem Blatt und die Postkarte (sie dreht sich).
- **Behoben nebenbei:** Die Antworten im Hörverstehen färbten sich beim Drücken in ihre eigene Farbe, man sah also nichts. Doppeltes Tippen vergrößert die Seite nicht mehr.
- **Im Ruhebild ändert sich nichts:** alle 348 Bilder der Sichtprüfung sind gleich geblieben.
- **Damit es so bleibt:** `npm run sicht -- --druck` drückt alles in allen Ansichten (9289 Flächen, alle antworten), ein Browser-Test die wichtigsten bei jedem Lauf.

**Regel zu neuen Wörtern ersetzt.** Du hast gefragt, ob es eine Regel zum Anteil neuer Wörter gibt und ob sie mit der App mitwächst. Es gab sie: je B2-Paket mindestens 40 % neue Inhaltswörter. Sie wächst nicht mit.
- **Befund:** Gezählt wird gegen die ganze Satzbank, und die ist von rund 500 auf 1300 Grundformen je Sprache gewachsen. Die Lesetexte der App, genauso gezählt, brachten am Anfang 54 % (Schwedisch) und 58 % (Spanisch) neue Wörter, heute 34 % und 39 %: 14 Punkte weniger je Verdopplung. Seit November verlangten die 40 % mehr, als natürliche Sprache hergibt; erste Entwürfe lagen bei 28 bis 30 %, und ein Drittel bis zwei Drittel der Sätze jedes Pakets wurden nur für die Zahl umgeschrieben.
- **In deinen Zahlen kein Schaden:** Sätze mit seltenen Wörtern beantwortest du so oft falsch wie die anderen (25 % gegen 25 %, Spanisch 34 % gegen 32 %).
- **Neu:** B2-Sätze sollen so viele neue Wörter bringen wie die Lesetexte, gleich gezählt und gegen dieselbe Satzbank. `tools/vielfalt.js` rechnet den Wert bei jedem Lauf; er sinkt mit der Satzbank von selbst. Das Werkzeug zeigt jetzt jede Stufe einzeln, zählt Eigennamen nicht mehr mit und nennt die Sätze ohne neues Wort.
- **Nicht gestrichen,** weil der Satzbank bei gut 40 % der 2000 häufigsten Wörter noch die Grundform fehlt.
- An den Sätzen ändert sich nichts.

**Weitere Kandidaten aus der Durchsicht** stehen mit Zahlen in docs/BEFUNDE.md und als Vorschläge in docs/IDEEN.md („Oberfläche“): Tippflächen, Abspielen, Blätter, Hörrunde, Zielsprache „Alles“, Stufen der Bewegung, Kleinigkeiten.

## 26.12.14
**Schwedisch: 53 Sätze für „Adjektivendungen & bestimmte Form“.** Du hast mir die Wahl gelassen, welcher Inhalt als Nächstes entsteht. Entschieden nach deinem Backup vom 23.12.: Das Thema hat im Schwedischen deine höchste Fehlerquote (9 von 44 Aufgaben falsch, im Generator 8 von 31) und hatte als einziges Grammatikthema dieser Art keinen einzigen Satz. Geübt wurde es nur als Wortgruppe (‹den röda bilen›), nie in einem ganzen Satz, nie frei übersetzt, nie im Hördiktat.
- **12 Sätze A2, 16 B1, 25 B2.** Die einfachen üben die Grundlagen im Satz (‹den röda cykeln›, ‹ett litet hus›, ‹de små barnen›, ‹min nya granne›). Die schweren gehen dahin, wo es auf B2 noch hakt:
  - bestimmt, aber ohne ‹den›: ‹hela dagen›, ‹halva kören›, ‹själva operationen›, ‹sista bussen›, ‹för första gången›, ‹båda barnen›;
  - unbestimmt, wo man es nicht erwartet: ‹samma gamla invändningar›, ‹följande handlingar›, ‹nästa vecka›, ‹detta lagförslag›, ‹museets mest värdefulla handskrift›;
  - ‹egen› bleibt, wie es ist (‹sitt eget snickeri›), Partizipien nach Possessiv nicht (‹vårt nyrenoverade kök›);
  - t-Formen auf Abstand (‹Utlåtandet som … är förvånansvärt tydligt›) und mit Maßangabe (‹ett tre timmar långt förhör›);
  - ‹de flesta›, ‹allt bagage›, ‹ett sådant oväder›, ‹vart fjärde år›, ‹den ena … den andra›, ‹det vackraste jag någonsin har sett›.
- **Jeder Satz hat seine Erklärung am Satz selbst** und fast jeder einen typischen Fehler für „Fehler finden“ (65 Aufgaben, vorher nur erzeugte nach dem Muster ‹Där är …›).
- **Vorab geprüft:** 146 natürliche Übersetzungen nur aus dem Deutschen gelten, 151 typische Fehler gelten nicht (jetzt ein Test). Von meinen ersten 132 Fassungen waren 31 richtig und galten als falsch; sie stehen in den Alternativen.
- **Wortschatz:** Die B2-Sätze bringen 41 % neue Inhaltswörter (Forstwirtschaft, Gesellenprüfung, Generalprobe, Gutachten, Verhör, Kulissen), im Schnitt 10,7 Wörter. Der erste Entwurf lag bei 30 %; elf Sätze bekamen andere Sachgebiete.
- **Themenblatt:** Die Übersicht zeigt jetzt auch ‹litet, lilla, små› und die t-Formen ‹rött, nytt, stängt›; ein vierter Punkt nennt, wo ‹den› fehlt und wo das Nomen unbestimmt bleibt.
- **Was sich für dich ändert:** Das Thema kann jetzt Schwerpunkt der Woche werden. „Thema üben“ bringt sieben Sätze und drei Aufgaben aus dem Generator statt zehn erzeugter. Dein Stand im Thema bleibt. Im Speicher kommen je geübtem Satz rund 260 Zeichen dazu, für alle 53 etwa 14 KB.
- **Test repariert (kam schon als eigene Datei):** Der Browser-Test zu den Verbformen würfelte drei Aufgaben und kannte nur vier der sieben Signalwörter; bei GitHub fiel „Mañana“. Jetzt sieben feste Aufgaben, eine je Zeitform.

## 26.12.13
**Zahlen: nicht mehr nur zweistellig, und nicht mehr immer „Det kostar … kronor“.** Deine Meldung vom 24.12.: In einem Durchgang war jede Zahl zweistellig und jeder Satz derselbe. So war die Übung gebaut: Zahlen von 13 bis 99, ein Satz je Sprache. Mit 92 % richtigen Antworten gehörte „Uhrzeiten & Zahlen“ auch zu deinen leichtesten Übungen.
- **Fünf Größen:** bis 99, bis 999, Tausender, Jahreszahlen, große Zahlen bis 950 000. Bei „Fortgeschritten“ ist nur noch etwa jede siebte Zahl zweistellig, bei „Mittel“ jede dritte; bei „Grundlagen“ bleibt es bei Zahlen bis 999.
- **34 Sätze je Sprache statt einem:** Preise (Kaffee, Fahrkarte, Jacke, Fahrrad, Reise, Miete, Auto, Gehalt), Alter, Jahre (geboren, gebaut, geheiratet, erschienen), Entfernungen, Höhen, Einwohner, Beschäftigte, Seiten, Hausnummer, Buslinie, Zimmer, Prozent. Ein Satz kommt erst wieder, wenn sechs andere dran waren.
- **Bei „Fortgeschritten“ vor allem hören** (knapp die Hälfte der Zahlen, wenn das Gerät eine Stimme hat): Eine Zahl zu lesen ist leicht, sie im Sprechtempo zu verstehen nicht.
- **Schwedisch, was die Übung bisher nicht kannte:** Jahreszahlen in Hunderten (‹nittonhundraåttiosju›), ab 2000 beides (‹tjugohundratjugofyra›, ‹tvåtusentjugofyra›); runde Preise so, wie man sie hört (‹femtonhundra kronor›, ‹tjugofemhundra›), in der Hälfte der Fälle.
- **Spanisch:** ‹quinientos›, ‹setecientos›, ‹novecientos›; Hunderter vor weiblichen Nomen (‹doscientas páginas›, ‹tres mil trescientas personas›); ‹un› und ‹una› (‹veintiún euros›, ‹trescientos un euros›); ‹cien› und ‹ciento›; ‹mil› ohne ‹un›.
- **Schreiben:** Die Aufgabe zeigt den Satz mit der Zahl in Ziffern (‹Hon är född **1987**.›) statt nur „75 kr“: Ob 1987 ein Jahr oder ein Preis ist, entscheidet über die Form. Es gilt jede übliche Form; schwedisch mit oder ohne Lücke (‹tvåtusenfemhundra›, ‹tvåtusen femhundra›). Die Lösung steht in einem Wort, so wie die schwedische Schreibregel es will.
- **Nach falschen Ziffern steht da, wie deine Zahl hieße:** 1978 getippt, 1987 gesagt: ‹nittonhundrasjuttioåtta› über ‹nittonhundraåttiosju›. Spanisch in der Form des Satzes (‹trescientas cincuenta y tres› über ‹cuatrocientas cincuenta y tres›).
- **Die Erklärung passt zur Zahl** und steht nur noch nach einem Fehler: Jahreszahlen in Hunderten, weibliche Hunderter, ‹cien› und ‹ciento›. Die Regelblätter „Zahlen“ haben dazu je eine Übersicht bekommen.
- In „Uhrzeiten & Zahlen“ ist jetzt jede zweite Aufgabe eine Zahl (vorher jede dritte).
- Ziffern: ‹2500›, ‹2 500› und ‹2.500› gelten gleich. Das Zeichen neben dem Feld (kr, €) steht nur noch bei Preisen.
- Kein neuer Speicher. Aufgaben, die eine ältere Fassung gestellt hat, laufen weiter.

## 26.12.12
**Verbformen, neu gebaut, und jetzt auch auf Schwedisch.** Dein Wunsch vom 24.12.: noch eine Übungsform mit derselben Sorgfalt wie das Hördiktat. Gewählt nach deinen Zahlen: Bei den spanischen Verbformen war jede dritte Antwort falsch, und die Rückmeldung bestand aus einer Zeile („tener, Indefinido, ellos: tuvieron“). Schwedisch hatte keine solche Übung, obwohl dort „Präteritum oder Perfekt“ mit 40 % die höchste Fehlerquote hat.
- **Muster statt einzelner Formen:** Jede Form gehört zu einem Muster, etwa Indefinido mit starkem Stamm, Subjuntivo von der ‹yo›-Form oder die Reihe ‹i – a – u›. Spanisch hat 25 Muster, Schwedisch 13.
- **Nach einem Fehler steht da, was deine Form ist:** die Form für ‹él›, das Präsens, regelmäßig gebildet (‹tenió›), Stammwechsel an der falschen Stelle (‹piensamos›), schwach gebildet (‹drickade›), wie eine andere Gruppe. Nur, was sicher ist.
- **Darunter die Formenreihe,** die gefragte Form kräftig: spanisch die sechs Personen, schwedisch Grundform, Präsens, Präteritum, Supinum. Jede Form lässt sich antippen.
- **Ein Satz, woher die Form kommt:** ‹tengo› → ‹tenga›, ‹tuvieron› → ‹tuviera›, „Nach ‹p› steht ‹-te› statt ‹-de›“, dazu Verben, die es genauso machen.
- **Das Muster kommt noch einmal,** am Ende der Runde: mit einem anderen Verb, wo eine Regel dahintersteht (erst das zeigt, ob die Regel sitzt und nicht nur die eben gelesene Form); mit einer anderen Person, wo der Stamm zu lernen ist (‹tuv-›, ‹tendr-›); sonst dieselbe Form. Am Rundenende steht, wie es ausging.
- **Was öfter falsch war, kommt öfter.** Je Muster zählen die letzten zwölf Antworten. Regelmäßiges kommt selten, etwa jede sechste Aufgabe.
- **Spanisch:** sieben Zeitformen statt vier (neu: Futur, Konditional, Imperfecto de subjuntivo, dort gelten ‹-ra› und ‹-se›), jetzt auch ‹vosotros› und ‹ustedes›, 53 Verben statt 48.
- **Schwedisch, neu:** 84 Verben, gefragt sind Präteritum und Supinum, bei ‹kör›, ‹bär›, ‹kan› auch das Präsens. Dazu das Thema „Verbformen“ mit Regelblatt.
- **‹hablo› ist nicht ‹habló›:** Fehlt nur ein Akzent (‹comio›), bleibt es fast richtig. Ergibt die Antwort ohne Akzent eine andere Form desselben Verbs, ist sie falsch, und es steht da, welche.
- **Ein Muster gezielt üben:** Im Themenblatt unter „Deine Zahlen“ steht jedes Muster mit seinen letzten Antworten; Antippen übt genau dieses. Nach einer Runde Verbformen zeigt „Wo es hakt“ die Muster mit den meisten Fehlern.
- **Behoben, Zeichenleiste bei Lücken:** á, é, ñ, å, ä, ö schrieben bei Lücken nichts ins Feld, nur beim Übersetzen. Das galt für alle Lücken, seit es die Leiste gibt, und fiel erst hier auf.
- Bei „Fortgeschritten“ heißt die Zeitform wie in der Sprache (indefinido, preteritum), die deutsche Bedeutung des Verbs kommt beim Antippen.
- „comprender todo“ heißt jetzt „comprender las instrucciones“: Ohne ‹lo› klingt ‹todo› als Objekt unvollständig.

## 26.12.11
**Richtig und falsch in Ruhe, und ein Diktatsatz im Tagwerk.** Dein Wunsch vom 24.12.
- **Eine Farbe statt fünf:** Farbe sagt nur noch, wie es ausging, und steht am Urteil und seiner Karte. Im Satz zeigt die Form, was anders ist: dein Wort grau gestrichen, das richtige kräftig. Vorher standen für dieselbe Stelle rote Karte, roter Strich und grünes Wort nebeneinander, dazu die Sprachfarbe, im Spanischen fast dieselbe wie „fast richtig“.
- **Fast richtig zeigt den Buchstaben:** Fehlen nur Punkte oder Akzente, sind genau diese Buchstaben hervorgehoben.
- **Auswahl** (Genus, Fehler finden, Fragen zu Lesetexten): Farbe nur auf dem, was du angetippt hast; das Richtige bekommt einen festen Rand.
- **Übersichten** (Leiste, Punkte, Rundenende): Grün zurückgenommen, damit auffällt, was nicht saß.
- **Hördiktat:** In der Klangspur ist gefüllt, was beim ersten Hören ankam, der Rest leer. Dein Wort steht nur noch einmal da, an der Stelle selbst.
- **Diktat im Tagwerk:** ein Satz je Tagwerk, statt der Übungsform, die am besten sitzt (gerade „Uhrzeiten & Zahlen“ mit 92 % richtig; jeden fünften Tag weicht die zweitbeste). Die Zahl der Aufgaben bleibt gleich. „Ohne Ton“ macht daraus die Übung, die sonst dran wäre. Es spielt nur von selbst, wenn „Lösung vorlesen“ an ist.
- Genommen wird kein Satz, der heute oder in den nächsten drei Tagen wiederkommt. Sonst frischte das Hören ihn auf, und „Behalten“ sähe besser aus, als es ist.
- Die Stufe des Diktats zählt jetzt über Runden und Tagwerke hinweg, alle 40 Wörter.
- Auf „Heute“ heißt es „6 Übungen“ statt „6 Grammatik“.

## 26.12.10
**Das Hördiktat, neu gebaut.** Bis jetzt: hören, aufschreiben, Lösung. Dazwischen fehlte der Teil, der das Ohr schult.
- **Noch einmal hinhören:** Was du richtig gehört hast, bleibt stehen. Jede verhörte Stelle wird zur Lücke, und genau diese Stelle spielt noch einmal, mit den Wörtern links und rechts; langsam oder der ganze Satz auf Tipp. Bei mehr als drei Stellen kommt gleich die Lösung.
- **Verhört oder nur anders geschrieben:** Die App vergleicht den Klang. ‹tubo› statt ‹tuvo› ist richtig gehört und fast richtig, ‹pero› statt ‹perro› verhört, ‹hablo› statt ‹habló› auch, denn die Betonung hört man.
- **Warum es schwer war:** Zu jeder Stelle steht, wie sie klingt (‹de› wie ‹dom›, ‹att› wie ‹å›, ‹va a hablar› wie ‹vablar›), mit einem Knopf für genau diese Stelle. Nur nach Regeln, die sicher gelten.
- **Klangspur:** ein Balken je Wort, so breit wie seine Silben. Sie läuft beim Abspielen mit, füllt sich beim Tippen und zeigt danach, was du gehört hast. Ein Tipp auf einen Balken spielt ab dort.
- **Rundenende:** das Hörbild der Runde, die Stellen zum Nachhören und über alle Runden, was du überhörst (etwa ‹och› und ‹att› gegen übrige Wörter). Auch in „Wie du Fehler machst“ unter „Hören“.
- **Länge und Tempo passen sich an:** fünf Stufen von 3 bis 5 Wörtern bis ab 10 Wörtern; ab 95 % gehörter Wörter geht es hoch, unter 80 % herunter. Die Hälfte der Sätze ist danach ausgesucht, was du oft überhörst. Zwei-Wort-Sätze kommen nicht mehr.
- **Verhörtes ist kein Grammatikfehler mehr.** Bisher zählte es beim Thema des Satzes, und das Rundenende riet etwa zu „gustar & Co. üben“. Synonyme gelten im Diktat nicht mehr als gehört (arbetar statt jobbar).
- **Thema üben, behoben:** „Umbauen“ und der Zeitstrahl lieferten bei seltenen Themen in bis zu 1,3 % der Fälle still eine Aufgabe zu einem anderen Thema. Daran scheiterte am 23.12. auch die Veröffentlichung von 26.12.9: Der Test dazu schlug in jedem 29. Lauf fehl.
- **Wortarten, behoben:** ‹como› (von comer) zählte in „Verbformen“ als Bindewort.
- **Speicher:** etwa 100 Byte je Sprache, unabhängig davon, wie lange du übst.

## 26.12.9
**Statistik nach der Analyse vom 23.12.**
- **„Behalten“ misst jetzt Behalten.** Die große Zahl, die Säulen und das Urteil zählen nur Sätze, die beim letzten Mal saßen (86 % Schwedisch, 87 % Spanisch, erwartet 89 und 88). „Erstmals frei“ und „Nach einem Fehler“ stehen als eigene Zeilen in der Tabelle, dazu „davon gefestigt“, sobald gefestigte Sätze fällig waren. Vorher mischte die Zahl alles: 73 %, „deutlich unter dem Ziel“.
- **Auch rückwirkend:** Für die Tage bis zum 23.12. sind die Zahlen aus dem Backup zurückgerechnet und werden einmal nachgetragen.
- **Freies Übersetzen:** in der Zeile der Anteil richtiger Wörter (95 und 96 %), aufgeklappt die Fehler nach Satzlänge.
- **Vorschau der Wiederholungen** rechnet mit deiner Trefferquote bei neuen und zuletzt falschen Sätzen statt mit der des Plans; der Rückstand kommt damit höher heraus.
- Unter „Wiederholungen und neue Sätze“ heißt es „davon falsch“ statt „davon vergessen“.
- **Nachträglich richtig:** Gilt eine Antwort nach einem Update doch, zählt der Tag sie auch bei „Behalten“ als gewusst.
- Vier spanische Sätze mit neuen Lösungen, darunter deine drei: „se me ocurrirá algo“ ohne „ya“, „era de una familia humilde“, „Se me perdieron las llaves“.
- Mitgeschrieben, noch ohne Anzeige: Treffer je Stunde, um den Abend zu prüfen.
- **Speicher:** heute 175 KB, davon 6 KB durch diese Version; nach drei Jahren mit beiden Sprachen etwa 1 MB, davon 44 KB. Der Browser erlaubt etwa 5 MB.

## 26.12.8
**Neue Reihe auf Spanisch: „La lengua que se fue“, B2, sieben Teile.** Dein Ja vom 23.12. zum nächsten Reihen-Paket. Die Form hatte noch keine Reihe; Inhalt hier bewusst nicht beschrieben.
- Nichts erfunden, jeder Teil mit Quellen. Was nur Legende ist, sagt der Text.
- Je Teil drei Fragen in beiden Sprachen, ab Teil 3 eine zu einem früheren Teil.
- **Wörterbuch:** rund 150 neue Einträge. Dabei berichtigt: „leyenda“ zeigte „lesend“, „plata“ zeigte „Teller“, „Castilla“ zeigte „Burg“.
- **Tastatur:** Stockt das Zugehen, merkte sich die App die halb geschlossene Tastatur als ihre Höhe, und der nächste Satz rückte wieder nach. Jetzt gilt nur noch die Höhe beim Tippen.

## 26.12.7
**Mond und Sternenhimmel wie die Sonne, zwei neue Übungen beim Umbauen, 26 Karten „Ohne deutsches Wort“, der Satz rückt beim Öffnen der Tastatur nicht mehr nach.** Deine Punkte vom 23.12.
- **Mond:** Er klemmte klein zwischen den Zahlen und dem Rand der Karte. Jetzt zieht er groß und hinter der Schrift über die Karte wie tagsüber die Sonne, Osten links, Westen rechts, an seinem echten Platz über Madrid, in echter Phase und Neigung (die Sichel liegt dort am Abend fast auf dem Rücken). Tief am Horizont ist er orange. Hinter der Schrift wird er schwächer, statt Löcher zu bekommen.
- **Nächte ohne Mond:** Gut die Hälfte aller Abende ist er nicht aufgegangen. Dann stehen dort Milchstraße und die 78 hellsten Sterne, wie sie gerade über Madrid stehen: im Winter Orion, im Sommer das Zentrum der Milchstraße im Süden.
- **Dämmerung:** Zwischen Sonnenuntergang und Nacht war die Karte leer. Jetzt kommt der Mond schon, während die Sonne noch nachglüht.
- **Satz und Tastatur:** Die neue Aufgabe legte sich gleich so hin wie mit Tastatur, rechnete den Abstand beim Öffnen aber noch einmal. Jetzt bleibt er, wie er zuerst war. Die App merkt sich die Höhe der Tastatur auf dem Gerät, darum stimmt es auch bei der ersten Aufgabe nach dem Öffnen (ab dem zweiten Mal).
- **Umbauen, Schwedisch: ingen oder inte … någon.** „Vi hittade ingen ledig parkeringsplats.“ wird mit „Vi har …“ zu „Vi har inte hittat någon ledig parkeringsplats.“, ebenso im Nebensatz. Als Subjekt bleibt ingen (Lisa säger att ingen har ringt), und rückwärts wird aus inte någon wieder ingen. 155 verschiedene Aufgaben.
- **Umbauen, Spanisch: Imperativ mit Pronomen.** Dímelo → No me lo digas, zurück, mit usted (Señora, dígamelo) und nach „quiero que“. 26 Verben, 130 verschiedene Aufgaben.
- **Regeln:** Beides steht jetzt auch in den Regeln (Inversion, Nebensatz, Subjuntivo). Fehlt beim Umbauen eine Anpassung, führt „Regel“ zu ihrem Thema: „något hjälp“ zum Genus, „inte fått ingen“ zur Verneinung.
- **Land & Leute, neue Gruppe „Ohne deutsches Wort“:** 13 Karten je Sprache, etwa gökotta, mångata, solkatt, hinna, dygn und madrugar, friolero, consuegros, me da pereza, estar de rodríguez. Sie kommen auf „Heute“ dran, der Beispielsatz geht mit „Ins Tagwerk“ zum Üben.
- **Karten auf „Heute“:** Bei Listen mit gerader Länge erschien die Hälfte der Karten nie (spanische falsche Freunde, Land & Leute, sobald es alte Sätze zum Erinnern gab). Jetzt kommt jede dran, bevor sich eine wiederholt.

## 26.12.6
**Rückmeldung bei Fehlern neu, Regel nach jeder Antwort, Rundenende aufgeräumt, kein Flackern mehr.** Deine Screenshots und Punkte vom 23.12.
- **Rückmeldung:** Kein Satz beschreibt mehr, was gestrichen und markiert schon dasteht („Der knifflige Teil stimmt …“, „Nur eine Stelle ist anders …“, „Der Unterschied liegt woanders“ sind weg). Stattdessen je Stelle dein Wort und das richtige, daneben was sie heißen oder welche Form sie sind: „täcka – bedecken, zudecken / duka – decken (den Tisch)“, „stängde – Präteritum / har stängt – Perfekt“. Das kommt aus Wörterbuch und Verbformen und gilt darum für jede Fehlerart. Eine Erklärung folgt nur, wenn sie genau diese Stelle trifft.
- **Farben:** In der Lösung ist das Richtige grün, bisher war es rot gewellt und sah aus wie ein Fehler. Rot ist nur noch, was von dir falsch war.
- **Regel:** Nach jedem Fehler steht am Fuß der Karte die Regel zum Antippen, und zwar die zum Fehler: bei „Sin debattartikel väckte …“ sin/hennes, nicht „Feste Verbindungen“. Lag der Fehler neben dem Thema des Satzes und ist keiner Regel zuzuordnen, steht dort „Thema“. Nach einer richtigen Antwort steht das Thema klein darunter.
- **Erklärungen lesbarer:** Schwedische und spanische Wörter stehen in allen Erklärungen in der Schrift der Beispiele, wie schon in den Regeln.
- **sin/hennes:** Die Regel sagt jetzt zuerst, worauf es ankommt: sin zeigt auf das Subjekt zurück und steht nie selbst darin. Dazu eine Übersicht mit drei Sätzen. Der typische Fehler hat eine Erklärung, hier und in allen anderen Themen.
- **Rundenende:** Je Aufgabe ein Satz mit beidem, deins gestrichen und das Richtige grün an seiner Stelle, statt „Du: …“ und darunter fast derselbe Satz. Links das Zeichen des Ergebnisses, darunter Erklärung oder Vergleich, der zweite Versuch und die Regel, wenn der Fehler zu einem anderen Thema gehört. Die Schätzung steht unter den Antworten, ohne Legende. Punkt und Ring sind erklärt. „2 von 3 Fehlern“ passte nicht zu den vier roten Zeichen daneben, jetzt „Die meisten Fehler: …“. Beim Aufklappen kommen die Aufgaben nacheinander, dann färbt sich das Falsche.
- **Flackern:** Beim Prüfen und bei der nächsten Aufgabe bleiben Aufgabe und Antwort an ihrer Stelle, während die Tastatur zu- und aufgeht. Vorher sprang die Antwort beim Prüfen zweimal.
- **Jetzt richtig:** „eftersom hennes pojkvän inte ringde henne“, „det behöver man inte skämmas för“, „ett ämne som det aldrig talades om“, „så nu startar vi årsmötet“, „seglar numera i skärgården“.
- **Erklärung, warum es falsch bleibt:** rätt und ordentligt, alltså und så, börja med, tema und ämne, behövs, stängde ohne Zeitpunkt.
- **Zählung:** In den Themen zur Wortstellung zählt eine falsche Zeitform an richtiger Stelle nicht mehr als Fehler des Themas (ringde statt har ringt).

## 26.12.5
**Neues Urteil in der Rückmeldung.** Du hast am 23.12. die Variante „sanfter Verlauf“ gewählt.
- **Zeichen und Wort statt Pille:** ✕, ✓ oder ≈ vor „Falsch“, „Richtig“ oder „Fast richtig“, bündig mit dem Text darunter.
- **Verlauf:** Die Karte ist oben zart in Rot, Grün oder Gelb getönt und läuft nach unten aus.

## 26.12.4
**Rundenende zeigt den übersehenen Fehler.** Dein Screenshot vom 22.12.
- **Fehler finden:** Statt „Du: „Kein Fehler““ steht dort „Übersehen“ und der Satz mit dem falschen Wort gestrichen, das richtige daneben, darunter die Erklärung. Bei einem falsch angetippten Wort steht „Angetippt: …“. Runden von vor dem Update bleiben wie bisher.
- **Wiederholungen:** Nach dem Tagwerk steht „Nächste Wiederholung: …“ nicht mehr über „Morgen kommen … Sätze“; beides zusammen wirkte widersprüchlich.

## 26.12.3
**Mehr gültige Übersetzungen.** Deine Screenshots vom 22.12.
- **Jetzt richtig:** „om några dagar när jag vet mer“, „sluta med snus(et)“, „fusionen“, „mycket på gång“ vor Weihnachten und „man behöver inte skämmas för det“.
- **Erklärung:** Bei „Zum Glück hat niemand etwas gemerkt“ steht jetzt der Unterschied zwischen något (Sache) und någon (Person).

## 26.12.2
**Wann ein Thema fertig ist, 16 neue Sätze für „werden“.** Deine Frage vom 20.12.: „irgendwann sollte ein Thema ja erledigt sein“.
- **Erledigt für neue Sätze:** Ein Thema ist fertig, wenn neue B2-Sätze schon nach einer Lücke frei kommen (oberste Stufe der Leiter) und dort mindestens 80 % der ersten Versuche richtig sind (die letzten 10, mindestens 8), solange das Thema bei den Wiederholungen nicht klar über deinem Fehlerschnitt liegt. Dann kommen seine neuen Sätze erst, wenn andere Themen keine mehr haben; die Wiederholungen laufen weiter. Ein Fehler oben öffnet das Thema wieder. Das Themenblatt sagt unter „Deine Zahlen“, wie weit es ist.
- **Wie viele Sätze ein Thema braucht:** durchgerechnet mit den Regeln der App (`tools/erledigt.js`). Gelingen Lücke und erster freier Versuch zu 90 %, ist ein Thema nach 16 neuen B2-Sätzen fast immer fertig, bei 80 % in der Hälfte der Fälle, nach 72 fast immer. Daraus die Regel: ein Paket von 16 Sätzen nur, wenn ein Thema nicht fertig ist und auf seiner Stufe weniger als 8 neue Sätze hat, höchstens etwa 72 B2-Sätze je Thema. Ein Thema, das dann noch nicht fertig ist, braucht eine bessere Erklärung oder Übung, keine weiteren Sätze. `tools/bestand.js` zeigt, wo ein Paket fällig ist.
- **16 neue B2-Sätze für „werden“ (cambio):** ponerse, volverse, hacerse, quedarse, convertirse en und llegar a ser, aus Gericht, Bergbau, Sport, Mode, Familie und Arbeit; 43 % Wörter, die die Satzbank noch nicht hatte, im Schnitt 13 Wörter. Konditional, Reflexivverben und Schwedisch Zeit & Ort bekommen nach der Regel noch nichts, sie haben 19, 20 und 15 neue B2-Sätze. Vorgeschlagen waren je 24 für drei Themen.
- **Wörterbuch:** Wendungen wie poner de moda, quedar en silencio und volver loco erkennt das Antippen jetzt auch gebeugt und mit se (se han puesto de moda, me voy a volver loco); dazu se nota que, hacerse realidad und die Wörter der neuen Sätze.
- **Dein Stand:** Die Leiter merkt sich je Thema die letzten 10 Ergebnisse auf der obersten Stufe. Alte Stände und Backups laden wie bisher; fertig kann ein Thema erst nach neuen Messungen dort sein.

## 26.12.1
**Genus mit neuer Frage „Welches Wort passt?“, neues Versionsschema, Bestand und Abwechslung durchgezählt.** Deine Rückmeldung vom 20.12.
- **Genus:** Bisher fragte jeder Träger dieselbe Entscheidung (el/la, este/esta, otro/otra: links männlich, rechts weiblich), nur in anderer Verpackung. Neu ist „Welches Wort passt?“: Der Begleiter steht fest, zur Wahl stehen zwei Nomen mit verschiedenem Genus, alphabetisch sortiert, am liebsten mit derselben Endung (otra ___: pie oder piel; ett ___: biljett oder paket). Dann hilft weder die Seite noch die Endung, man muss beide Wörter kennen. Im Schwedischen ist jetzt etwa jede vierte Genus-Frage so, im Spanischen jede dritte. Die Knöpfe bloß zu mischen hätte nur Unruhe gebracht, wie du schon vermutet hast.
- **otro seltener und natürlicher:** Statt in einem Viertel der Fragen kommt otro/otra in etwa jeder neunten, als „otro pie“ statt „Es otro pie.“ (Sätze wie „Es otra gente“ klangen schief).
- **Deutsch ohne Artikel:** Unter dem Wort stand „der Fuß“, und der deutsche Artikel verriet das spanische Genus oft schon. Jetzt steht dort nur „Fuß“; die Rückmeldung nennt weiter, wo das Deutsche in die Irre führt. Bei „Welches Wort passt?“ stehen beide Bedeutungen in der Folge der Knöpfe.
- **Im Tagwerk** kommt die Genus-Übung nicht vor, nur unter „Üben“ und im Themenblatt. Im Tagwerk steckt das Genus im Umbauen (im Schwedischen ein Viertel der Aufgaben, im Spanischen ein Zehntel). Mehr lohnt bei deinen Zahlen (0 von 53 und 5 von 80 falsch) nicht; die Idee, deine Genus-Fallen einmal am Tag zu bringen, steht in IDEEN.md.
- **Versionsschema:** Jahr.Monat.Nummer im Monat. 26.12.1 ist die erste Version im Dezember 2026 nach diesem Schema, die nächste ist 26.12.2, im Januar beginnt es mit 27.1.1. Vorher 24.x.y; die 24 stand schon im ersten Commit und bedeutete nichts.
- **Bestand und Abwechslung:** Was es je Thema und Stufe gibt, was du geübt hast, welche Übungsarten wie oft kommen und wie viel Abwechslung jeder Generator bringt, mit deinem Backup durchgezählt (docs/BEFUNDE.md, neues Werkzeug `tools/bestand.js`). Wichtigstes Ergebnis: Spanisch „werden“ hat keine neuen B2-Sätze mehr, Konditional noch 19, Reflexivverben 20, Schwedisch Präpositionen bei Zeit & Ort 15; ein Satzpaket ist fällig. Vorschläge mit Bewertung in IDEEN.md.
- **Kleinigkeit:** Bei la gente stand „Spanisch Einzahl: …“, jetzt „Im Spanischen Einzahl: la gente es simpática (die Leute sind nett)“.

## 24.175.0
**Leiste unten nach dem Wischen wieder richtig, neue Übung: si-Satz wirklich → unwirklich.** Dein Foto und Auftrag vom 20.12.
- **Leiste unten:** Beim Wischen zwischen den Sprachen ragt die Ansicht seitlich über den Rand. Auf dem Telefon wurde die Seite dadurch für einen Moment breiter (im Test 507 und 650 statt 390 Pixel), alles brach neu um, und die Markierung unter dem Reiter maß genau dann. Danach war sie zu breit und verschoben wie auf deinem Foto. Jetzt schneidet die Seite seitlich ab, die Breite bleibt gleich, und ändert sie sich doch (Drehen, geteilter Bildschirm), misst die Markierung neu. Nebenbei behoben: Bei jedem Neuzeichnen glitt die Markierung kurz vom linken Rand herein, auf „Üben“ und „Fortschritt“ deutlich zu sehen.
- **si-Satz umbauen (Spanisch, Thema Konditional & si-Sätze):** Aus „Si tengo tiempo, voy al cine.“ wird „Si tuviera tiempo, iría al cine.“ (unwirklich, jetzt) oder „Si hubiera tenido tiempo, habría ido al cine.“ (unwirklich, früher; hubiera ido gilt auch). Als Prüfstelle kommt „Si mañana …“: Dort bleibt der Fall wirklich, und nach si steht das Präsens, nie „si tendré“. 12 Satzpaare; etwa jede achte Umbauen-Aufgabe im Tagwerk, gezielt, wenn das Thema Schwerpunkt der Woche ist. Die Rückmeldung nennt, was im si-Satz und im Hauptsatz schon stimmt.
- **Umbauen:** Fehlte eine verlangte Anpassung, konnte die Antwort als „fast richtig“ gelten, weil die Prüfung ein anderes Wort sah („tuviera“ statt „hubiera“: „Die Grammatik passt, nur zwei Wörter sind anders“). Jetzt ist das falsch und zählt als Form.

## 24.174.0
**Alle 46 Regeln neu durchgesehen, Satzbau bei der Wortstellung, Übungsart klappt auf wie Wortart.** Deine Bitte vom 20.12.
- **Regeln:** Jede Regel hat jetzt denselben Aufbau: oben der Kernsatz, darunter die Übersicht, dann kurze Punkte unter „Gut zu wissen“, jeder mit einem Beispiel in einer eigenen Zeile, wo nötig mit Übersetzung. Bisher stand der Rest in einem Absatz, Erklärung und Beispiele durcheinander. Schwedische und spanische Wörter im Text stehen kursiv in der Schrift der Beispiele, so sieht man auf einen Blick, was Sprache und was Erklärung ist.
- **Neu gefasst oder ergänzt:** 31 von 46 Themen haben jetzt eine Übersicht (vorher 8), etwa Präteritum oder Perfekt, Pluralformen, Adjektivendungen, Konnektoren (mit der Wortstellung, die jeweils folgt), Zukunft & Modalverben, Uhrzeiten, Falsche Freunde, Subjuntivo, por oder para, si-Sätze. Neue Punkte sind zum Beispiel: Die schwedische Präposition bleibt in Fragen hinten (Vad tänker du på?), die spanische steht vorn (¿En qué piensas?); y media zählt ab der vollen Stunde, anders als „halb vier“; nach si nie Futur; kein persönliches a nach tener. Fehler korrigiert: Bei den spanischen Konnektoren stand „Zusatz“, obwohl keiner der genannten einen Zusatz zeigt.
- **Satzbau:** Wortstellung im Nebensatz, Inversion und Partikelverben zeigen den Satz als Tabelle mit den Stellen (Vorfeld, Verb, Subjekt, inte …). Die Stelle, um die es geht, ist farbig.
- **Übungsart klappt auf:** Wie bei Wortart steht dort jetzt, was die Übungsart verlangt, die letzten 30 Tage, in welchen Themen die meisten Fehler lagen und bei Übungsarten mit Tippen die Art der Fehler (Form oder Funktionswort, Wortstellung, Wortschatz, fehlendes Wort, Tippfehler, „Weiß ich nicht“). Themen und Fehlerarten je Übungsart zählt die App erst ab dieser Version; bis genug zusammenkommt, stehen dort nur die 30 Tage.
- **Wortart:** Die aufgeklappte Zeile sagt jetzt, welche Wörter zur Wortart gehören (Präpositionen wie i, på, om, till). Lagen alle Fehler in einem Thema, stand dieselbe Zahl zweimal da („5 von 75“ oben und beim Thema); jetzt steht dort nur „Alle Fehler im Thema …“ mit dem Verweis.
- **Dein Stand:** Neu sind zwei Zähler je Tag im Fehlerprotokoll; alte Stände und Backups laden wie bisher.

## 24.173.0
**Die Stufe misst die App selbst, die Einstellung „Niveau“ wird zur Zielsprache der Aufgaben.** Deine Frage vom 20.12.: Soll ich das Niveau senken, oder kümmert sich die App? Zahlen in docs/BEFUNDE.md, Simulation in docs/RESEARCH.md.
- **Erster freier Versuch zählt für die Leiter:** Bisher maß die Leiter je Thema nur den ersten Kontakt mit einem neuen Satz (die Lücke), und die traf die Stufe: Schwedisch B2 im Dezember 81 % richtig. Die erste freie Übersetzung desselben Satzes gelang aber nur zu 44 % (Schwedisch) und 48 % (Spanisch). Jetzt zählt sie mit: misslungen eine Sprosse tiefer, drei gelungene Messungen in Folge eine höher. Neue Sätze kommen dann öfter auf B1 oder A2, bis du sie frei bildest; in der Simulation sinken die Fehlschläge je neuem Satz um etwa ein Viertel.
- **Mehr Lücken vor der freien Übersetzung: simuliert und verworfen.** Mein Vorschlag war eine zweite Leiter für die Zahl der Lücken. Die Simulation zeigte: Selbst vier statt zwei Lücken heben den ersten freien Versuch kaum (höchstens von 46 auf 59 %), kosten Aufgaben und schieben die freie Übersetzung um Wochen hinaus. Leichtere Sätze wirken dagegen stark: Von deinen B2-Sätzen hatten 53 bis 77 % schon einen Fehlschlag beim freien Übersetzen, von den B1-Sätzen 27 bis 43 %.
- **Themen ohne Messung beginnen beim Stand der gemessenen:** Bisher begannen sie dort, wo das Niveau stand; bei dir waren 18 von 21 schwedischen und 21 von 25 spanischen Themen ungemessen und auf B2. Jetzt zählt das Mittel der gemessenen Themen derselben Sprache, zur bisherigen Stufe hin gezogen. Bei dir beginnt Spanisch neue Themen damit auf B1, Schwedisch bleibt auf B2. Dadurch ruhen 14 weitere spanische B2-Sätze, die bei Wiederholungen schon mindestens zweimal nicht saßen; sie wachen auf, sobald die Leiter ihres Themas wieder auf B2 steht.
- **Einstellung „Zielsprache in den Aufgaben“:** Statt „Mein Niveau“ (Grundlagen, Mittel, Fortgeschritten) heißt sie „Inhalte“, „Mehr“, „Alles“ und bestimmt nur noch, wie viel der Aufgabe in Schwedisch oder Spanisch steht. Dein Wert bleibt („Alles“). Darunter steht nur noch, was die Wahl bewirkt, und ein Satz zur Schwierigkeit; wie die App misst, steht nicht mehr da. Lesetexte und die Länge der Sätze von Tatoeba richten sich nach der gemessenen Stufe; „sitzt der Generator, nur zwei Aufgaben“ gilt auf jeder Stufe.
- **Vorschlag zum Niveau entfällt:** Er sah mit echten Daten nichts (ungemessene Themen zählten als „passt“), und ein Wechsel ist nicht mehr nötig.
- **Dein Stand:** Beim ersten Start schreibt die App die bisherige Stufe deiner Leitern fest, damit nichts springt; alte Stände und Backups laden wie bisher.

## 24.172.3
**Neun richtige Antworten aus deinem Backup gelten jetzt, „Wann du übst“ ohne Sprachfarbe.** Backup und Rückmeldung vom 20.12.
- **Antworten:** Von den 82 gespeicherten falschen freien Übersetzungen waren 9 richtig: „fue solo una broma“, „salir a cenar“ ohne „juntos“, „¿Me pasas la sal?“, „he escogido el apartamento“, „atomkraftsfrågan“, „inte visste om det“ (bis 24.172.2 bewusst als Fehler geführt, aber „inte hade vetat om det“ galt schon), „så snart som“, „måste inte … i morgon bitti“, „fanns här bara skog“. Sie gelten jetzt. Wo sie die geübte Form umgehen (pasarías, decidirse por, behöver inte), steht die Fassung damit wie gewohnt darunter. Die App prüft deine gespeicherten Antworten nach dem Update neu und rechnet die Sätze nach.
- **„Wann du übst“:** Die Säulen hatten die Farbe der zuletzt gewählten Sprache. Die Uhrzeiten zählen beide Sprachen zusammen, darum stehen sie jetzt in der Farbe von „Alle“.

## 24.172.2
**Statusleiste wieder im Himmel, zwei richtige Antworten von deinen Fotos, verschobene Wörter verständlich gesagt.** Deine Fotos und Rückfragen vom 20.12.
- **Statusleiste:** Auf allen deinen Fotos seit dem 18.12. hat die Leiste genau die Farbe des Manifests (`#F3F5F4`), vor 24.172.0 wie danach. Firefox nimmt die Farbe der Seite also gar nicht, die Änderung in 24.172.1 hat dir nichts gebracht. Wie von dir vorgeschlagen, gibt die App wieder die Farbe vom oberen Rand des Himmels weiter: In Chrome wirkt sie, und kann Firefox es eines Tages, ist sie schon da. Der Schalter ist wieder weg.
- **„Cuando la alarma saltó serían …“ gilt jetzt:** Das Subjekt darf im Spanischen auch vor dem Verb stehen (la alarma saltó statt saltó la alarma). Dieselbe Stellung gilt jetzt bei „llegó la grúa“, „llegó la policía“ und „empezó la obra“; mehr Sätze dieser Art gibt es in der Satzbank nicht.
- **„Desde que empezó la construcción …“ gilt jetzt:** „la construcción“ für die Bauarbeiten, neben „la obra“ und „las obras“. „ninguna noche“, „ni una sola noche“ und „no hemos podido dormir“ galten bisher nur zusammen mit „empezaron las obras“ und gelten jetzt auch einzeln.
- **Rückmeldung bei verschobenen Wörtern:** Steht ein Wort an anderer Stelle, hieß es „„saltó“ fehlt und „saltó“ ist zu viel“. Jetzt heißt es „Nur die Wortstellung ist anders: „la alarma saltó“ statt „saltó la alarma““, bei weiter Entfernung „„saltó“ steht an anderer Stelle“. Auch zwei vertauschte Wörter heißen jetzt Wortstellung („har äntligen“ statt „äntligen har“) statt „eine Stelle ist anders“.

## 24.172.1
**Statusleiste wieder in der Grundfarbe der App.** Deine Rückmeldung vom 20.12.: Bei dir blieb die Leiste hell.
- **Statusleiste:** Firefox für Android übernimmt die Farbe der Seite (`theme-color`) in der installierten App nicht. Der Bericht dazu ist seit Jahren offen (Bugzilla 1538943); der alte Bericht von 2017 wurde beim Umzug der Android-Entwicklung zu GitHub nur geschlossen, nicht behoben. Die Leiste bekommt ihre Farbe dort vermutlich aus dem Manifest, und das ist hell. Die App gibt deshalb wieder ihre Grundfarbe weiter, wie vor 24.172.0. Die Himmelsfarbe bleibt im Code und lässt sich mit einem Schalter wieder einschalten (`SKY_STATUSBAR` in `part_sky.js`), sobald Firefox es kann; ihre Rechnung prüft weiter ein Test.
- **Tests:** Drei Himmel-Tests liefen mit fester Uhr am 19.12., ihr Lernstand aber zum echten Datum. Seit dem 20.12. war der Vortag darin schon erledigt, und die Tageskarte fehlte. Am vierten Advent hatte Schwedisch zudem Kerzen und damit Glut, wo der Test keine erwartet. Der Lernstand für die Tests (`richDB`) nimmt jetzt den Tag der festen Uhr; der Glut-Test läuft an einem Tag ohne Fest.

## 24.172.0
**Zwischen den Sprachen wischen, Fortschritt mit der Sprachwahl oben rechts, Ring um „Heute“, gleitende Markierung, Statusleiste im Himmel.** Nach den Entwürfen vom 19.12. mit deiner Wahl; das Wischen auf deinen Wunsch für die ganze Ansicht, damit du nicht oben den kleinen Schalter treffen musst.
- **Wischen:** Auf Heute, Üben und Fortschritt folgt die ganze Ansicht dem Finger zur Seite. Ab einem Viertel der Breite oder mit schnellem Wischen kommt die nächste Sprache von der anderen Seite herein, in beide Richtungen; der Himmel gleitet dabei nach Stockholm oder Madrid. Ein Schild am Rand sagt beim Ziehen, wohin es geht („Español“), und wird größer, sobald Loslassen wechselt. Im Fortschritt geht es der Reihe nach durch Alle, SV und ES. Nicht ausgelöst wird es vom Rand aus (dort ist die Zurück-Geste), auf Diagrammen, über die man mit dem Finger fährt, auf waagrecht scrollenden Streifen (Kalender, Behalten), in Eingabefeldern und Blättern, und auch nicht, solange die Bewegung eher senkrecht ist. Mit reduzierter Bewegung wechselt die Sprache ohne Gleiten.
- **Fortschritt:** Oben rechts steht dieselbe Wahl wie auf Heute und Üben, mit „Alle“ für den Überblick („Alle“ neutral gefärbt). Die Reiterleiste darunter ist weg, der Kopf ist auf allen drei Reitern gleich.
- **Leiste unten:** Ein Ring um „Heute“ zeigt, wie weit das Tagwerk ist, sobald es begonnen hat; ist es erledigt, ist er voll und hat einen Haken. Vorgelesen wird „Heute, Tagwerk zu 40 % erledigt“. Die Markierung des Reiters gleitet in 0,2 s zum neuen, statt zu springen.
- **Statusleiste:** Die App gibt dem Handy die Farbe vom oberen Rand des Himmels statt ihrer Grundfarbe (`theme-color`). Ob Firefox sie in der installierten App unterwegs übernimmt, zeigt erst dein Handy.

## 24.171.0
**„Heute“ neu: Kopf in einer Zeile, Woche auf der Tageskarte, drei Zahlen mit Leiste, Ergebnis nach dem Tagwerk; Mond als Kugel mit Sternen.** Nach zwei Runden Entwürfen vom 19.12. mit deiner Wahl. Leitgedanke: Die Karte ist das Tagwerk von heute.
- **Kopf:** Gruß, SV/ES und Zahnrad stehen in einer Zeile. Das Datum (in der Zielsprache) fällt weg, die Woche wandert auf die Karte. Üben hat dieselben Werkzeuge rechts, links steht „Üben“ wie „Fortschritt“ im Fortschritt.
- **Karte vorher:** Oben links steht „Tagwerk · etwa 5 Min.“, rechts die Woche mit der Serie, deren heutiger Punkt sich mit dem Tagwerk füllt. Darunter stehen drei Zahlen (Wiederholungen, neue Sätze, Grammatik) in den Farben der Leiste darunter, die so ihre Legende sind. Die Leiste zeigt Anteile, nie die Reihenfolge. Die Zeile „Länge: Normal …“ ist weg (die Länge steht in den Einstellungen), der Schwerpunkt ist eine Zeile. Die Karte ist 264 statt 428 px hoch, alle Themen der Liste darunter stehen auf dem ersten Bildschirm.
- **Während des Tagwerks:** „Noch 14 Aufgaben“, darunter die Leiste mit dem Erledigten vorn nach Ergebnis und dem Rest nach Art, blass, auch zweite Versuche; darunter rechts „noch etwa 3 Min.“, an derselben Stelle wie danach das Ergebnis.
- **Danach:** „Tagwerk erledigt“ mit den Zahlen des Tages und der Leiste richtig, fast richtig, falsch in den Farben der Runde. Darunter steht nur das Nicht-Richtige als Wort („1 fast richtig · 2 falsch“, sonst „alles richtig“), weil Rot und Grün nicht für alle zu unterscheiden sind. Die Angebote stehen als eigene Liste unter der Karte („Wenn du noch Zeit hast“). Neu gespeichert: `tagRes`, das Ergebnis des heutigen Tagwerks; ältere Stände laden wie bisher, die Karte steht dann ohne Leiste da.
- **Mond:** Bisher war er ein grobes Raster gleich großer Punkte mit eckigem Hof und sah aus wie eine Raute (dein Hinweis). Jetzt ist er eine Kugel im feineren Sechseckraster mit Punktgröße nach Helligkeit, weicher Grenze zwischen Licht und Schatten, Erdschein, Meeren und einem Hof nur auf der hellen Seite. Er steht rechts neben den Zahlen, oben rechts ist ja die Woche. Im Dunkeln kommen 14 Sterne dazu, die leise funkeln.
- **Himmel:** Die Halbton-Sonne spart auch die Kästchen der Woche und die Felder der Leiste aus. Auf „Heute“ endet der Himmel unter der Karte, die Überschrift darunter lag sonst hell bei 4,4 : 1.
- **Tests:** Kopf und Woche neu vermessen. Die Kontrastprüfung liest jetzt auch Farben aus `color-mix` (sie kommen als `color(srgb …)`).

## 24.170.0
**Technische Durchsicht: Klick-Verteiler als Tabelle, Ansichten aufgeteilt, CSS ohne geteilte Klassen.** Dein Auftrag vom 19.12. (Umbaubedarf, Doppeltes, Wachstum, Vereinfachung, Wartbarkeit). Sichtbar ändert sich nichts: Die Sichtprüfung über alle 133 Ansichten (hell und dunkel, ganze Seite) gegen 24.169.3 zeigt nur drei Bilder anders, und die schwanken auch zwischen zwei Läufen desselben Stands (Aufnahme beim Nachsprechen, Vorlese-Knopf, ein Farbwert Rauschen im See). Befunde mit Noten und Zahlen in BEFUNDE.md.
- **Klicks:** Der Verteiler war eine Funktion von 407 Zeilen mit 124 Fällen in einem `switch`. Jetzt steht je Name ein Handler in der Tabelle `ACTIONS`, gleiche Handler unter mehreren Namen in `ACTION_ALIAS`. Umgebaut über den Syntaxbaum, nicht von Hand. Ein Test prüft, dass jedes feste `data-a` einen Handler hat.
- **Ansichten:** `part_views.js` (1 785 Zeilen, 180 KB) ist nach Ansicht geteilt: `part_run.js` (laufende Runde), `part_rundone.js` (Rundenende), `part_progress.js` (Fortschritt). Reine Verschiebung.
- **CSS:** Vier Klassen trafen zwei Bauteile zugleich, und die spätere Regel galt für beide (`.tl` Zeitstrahl und alte Etappenliste, `.tl-de`, `.kpis.k4`, `.mbar`). Sie sind zusammengeführt, dazu 11 doppelte Regeln; das Aussehen bleibt, wie es war. Ein Test erlaubt je Selektor eine Regel auf oberster Ebene.
- **Tests:** ESLint prüft auch `tests/` und `tools/` (3 unbenutzte Namen entfernt). Das Datum als Text stand 48-mal einzeln in den Browser-Tests, jetzt einmal als `dayStr`.
- **Gemessen, nicht geändert:** Start mit deinem Backup bei vierfach gedrosselter CPU 1,2 s, davon rechnet die App etwa 300 ms, den Rest braucht der Browser, um die 2,9 MB große Seite zu lesen. Auf dem Handy messen steht als Punkt 10 im Fahrplan. Speicher: 144 KB, alles wächst begrenzt.

## 24.169.3
**Tageskarte ohne Trennlinien, Sonne und See weichen den Buchstaben aus, Firefox-Fehler der CI.** Deine Rückfragen vom 19.12.: Sollen die Striche überhaupt da sein? Und die Kästen?
- **Keine Trennlinien mehr auf der Tageskarte:** Sie trennten zwei, drei kurze Zeilen, die der Abstand schon trennt (die Zahlen stehen in einer Spalte), und liefen quer durch Sonne und See. Auch die Linien zwischen den Angeboten nach dem Tagwerk sind weg; dort trennen Abstand und Pfeile.
- **Keine Kästen mehr:** Die Aussparung folgt jetzt der Schrift selbst. Jedes Wort der Karte wird mit seiner Schrift an seiner Stelle unsichtbar nachgezeichnet, dick nachgezogen und weich gemacht; Punkte werden dort kleiner, die Ringe des Sees verblassen. Vorher waren es die Rechtecke der Zeilen, auch mit weichem Rand als Kästen zu sehen. Dabei behoben: Der See ließ seine Ringe durch den Text laufen, weil das Ausradieren mit der Deckkraft des letzten Rings lief.
- **Firefox (CI):** Auf Üben hielt die erste Überschrift den Kontrast nicht (2,9 statt 4,5). Wahrscheinlich rechnete Firefox den Verlauf hinter dem Text über eine sehr lange Strecke (bis 100 000 px) ungenau; er endet jetzt innerhalb der Ebene, und die Lage der Überschrift wird bei jedem Neuberechnen gemessen. Hier ist Firefox nicht installierbar, die CI zeigt es.
- **Kontrastprüfung:** misst jetzt um die Buchstaben (Foto mit und ohne Text, 2 px Umgebung) statt im ganzen Zeilenkasten; Gegenprobe mit zu kräftigem Himmel schlägt weiter an. Doku: ARCHITECTURE.md.

## 24.169.2
**Himmel: weiche Ränder, Trennlinien, gleiche Stärke auf allen Reitern.** Dein Screenshot vom 19.12. (Madrid, 16:49) und deine Fragen.
- **Keine Kästen mehr um den Text:** Die Punkte der Sonne brachen an jeder Zeile hart ab. Jetzt werden sie bis 14 px vor dem Text kleiner; der See im Sommer bekommt einen weichen Saum.
- **Trennlinien:** Die Linien zwischen „Wiederholungen“ und „neuer Satz“ liefen quer durch Sonne und See. Solange das Bild gezeichnet wird, zeichnet es die Linien selbst, blasser, wo es dicht ist; außerhalb bleiben sie wie bisher.
- **Schwedisch oben abgeschnitten:** Das Polarlicht endete hart über dem Gruß. Jetzt reicht es weiter: hinter Gruß und Datum nur ein Hauch, darunter hinter dem Milchglas der Karte wieder sichtbar. Die Farbwolken liegen in beiden Sprachen gleich; in Stockholm sind sie nachmittags im Dezember dunkles Blau (die Sonne ist schon unter), darum wirkte dort nur der Rand.
- **Gleiche Stärke beim Wechsel der Reiter:** Üben und Fortschritt hatten den ganzen Himmel nur zu 40 %, der obere Rand sprang beim Wechsel. Jetzt ist er oben überall gleich stark und erst ab der ersten Überschrift zu 40 %. Fortschritt hat oben den Titel, dort bleibt es ruhiger.
- Die Kontrastprüfung prüft jetzt auch Üben und Fortschritt (nachts mit Polarlicht, mittags). Doku: ARCHITECTURE.md.

## 24.169.1
**Tests und Ablauf schneller, CI wieder grün.** Deine Frage vom 19.12.: Sind die Tests langwierig, was bremst? Gemessen und umgebaut, Zahlen in BEFUNDE.md.
- **CI-Fehler behoben:** Der Test zur Halbton-Sonne zählte die Punkte, während sie noch wuchsen (209 statt über 500 auf dem GitHub-Rechner). Er läuft jetzt ohne Bewegung, da ist das Bild sofort fertig.
- **Genus-Aufgaben 60-mal schneller, auch in der App:** Der Zwischenspeicher der Wortliste zählte bei jedem Aufruf das ganze Wörterbuch (32 000 Einträge), 5 ms je Aufgabe; jetzt 0,08 ms.
- **Einheitstests 101 → 37 s:** alle Kerne statt einem (`tools/unit.js`), der Genus-Speicher, und „Jede Fassung wird erkannt“ prüft Schreibvarianten gegen die eigene Fassung statt gegen alle (vorher quadratisch). Geprüft wird dasselbe.
- **Zeitzonen auf GitHub:** Die CI prüft in UTC, Pages vor dem Veröffentlichen in deiner Zeitzone; lokal reicht damit ein Lauf.
- **Kontrastprüfung des Himmels:** ein Foto je Zeitpunkt statt je Element, acht gezielte Zeitpunkte statt alle drei Stunden, und jetzt jede Zeile von Kopf und Karte: 19 statt 36 s.
- **Sichtprüfung:** Standard eine Größe (390 px, beide mit `--beide`), die zwei Ansichten mit ganzem Tagwerk über ein offenes Tagwerk aus zehn Sätzen (8 statt 25 s je Bild). Halbiert einen vollen Durchlauf.
- **Ablauf (CLAUDE.md):** Beim Arbeiten nur betroffene Testdateien, alle Suiten einmal am Ende, Browser-Tests im Hintergrund während der Doku; Sichtprüfung mit `--nur`, alle Ansichten nur bei gemeinsamem CSS. Testzahlen nicht mehr im README.
- Geblieben: alle Tests (fast alle unter 0,1 s), Trockenlauf, Chromium und Firefox in der CI.

## 24.169.0
**Himmel über Stockholm und Madrid.** Dein Wunsch vom 19.12.: die Oberfläche weniger nüchtern und kalt, gern mit etwas Bewegung, mehrere Ideen klug nach Tageszeit, Jahreszeit und Anlass. Entwürfe in zwei Runden als Bilder und Videos, dann „mach bitte alles“.
- **Der Himmel nach dem echten Sonnenstand:** Hinter „Heute“ steht der Himmel über Stockholm (Schwedisch) oder Madrid (Spanisch), gerechnet aus Datum und Uhrzeit, ohne Internet. Die Farben gleiten mit der Sonnenhöhe von der Nacht über Blaue Stunde, Morgen- oder Abendrot und goldenes Licht zum Tag; drei Farbwolken ziehen langsam. In Stockholm steht die Sonne im Dezember höchstens 7° hoch, das Licht bleibt den ganzen Tag golden, kurz nach 15 Uhr beginnt die Blaue Stunde; in Madrid geht sie im Juli erst um Viertel vor zehn unter.
- **Schwedisch:** Polarlicht von September bis März, sobald es dunkel ist (Vorhänge mit Strahlen über dem Gruß), Morgennebel im Herbst, im Sommer ein See auf der Tageskarte: zwei Kreise von Wellen, deren Überlagerung wandert.
- **Spanisch:** die Sonne als Halbtonraster auf der Tageskarte, an ihrem Ort am Himmel (morgens links, abends rechts, mittags oben); Wellen laufen nach außen, im Sommer flimmert sie vor Hitze. Nachts der Mond in seiner Phase. Text und Knopf bleiben frei, wie im Druck ausgespart.
- **Glut:** Am unteren Rand der Tageskarte wächst ein Feuerschein mit dem Tagwerk und fällt als Schein unter die Karte; eine Glutlinie zeigt den Stand. Geschafft: voller Schein, dann steigen Funken. Nach einer Runde wächst die Glut sichtbar vom alten Stand weiter.
- **Feste:** Kerzenschein an den Adventssonntagen und an Lucia (Schwedisch), Feuer an Valborg, Fallas und San Juan ab Sonnenuntergang, Funken an Silvester und Neujahr, passend zu den Grüßen.
- **Überall ein wenig:** auf Üben und Fortschritt schwächer, in der Aufgabe nur ein schmaler Streifen oben; dort schimmert der laufende Abschnitt des Fortschritts, fertige leuchten leicht. Beim Sprachwechsel gleitet der Himmel von Stockholm nach Madrid, und kommst du nach Stunden zurück, steht er sofort richtig.
- **Lesbar zu jeder Stunde:** Hinter Gruß und Datum steht der Himmel nur zu 40 %, die Farben sind so gemischt, dass kleine Schrift mindestens 4,5 : 1 behält. Geprüft alle drei Stunden im Dezember und im Juli, beide Sprachen, hell und dunkel, dazu die Karte mit Glut und Feuer: niedrigster Wert hell 4,9, dunkel 5,8. Im Dunkeln satte, dunkle Farben statt grauer Pastelltöne, Gelb wird Bernstein (dunkles Gelb wirkt oliv); vom goldenen Licht zum Tag über blasse Töne statt durch Grau.
- **Sparsam:** Bewegt wird nur Lage und Deckkraft, weiche Formen sind Verläufe statt Weichzeichner; die Leinwand zeichnet höchstens 20-mal je Sekunde und nur, solange die Karte zu sehen ist. Beim ersten Öffnen blendet der Himmel ein und das Bild wächst einmal. Bei „Bewegung reduzieren“ bleibt ein Standbild.
- Die Tageskarte ist jetzt Milchglas statt Farbverlauf.
- Sichtprüfung: neun neue Ansichten (Stockholm nachts und mittags, Madrid mittags und nachts mit Glut, See im Sommer, Lucia, Valborg, Aufgabe und Üben nachts). Doku: ARCHITECTURE.md (Gestaltungssystem, Bewegung), IDEEN.md, ZURUECKGESTELLT.md, CLAUDE.md.
- Tests: 776 Einheitstests (neu `himmel.test.js`: Sonnenauf- und -untergang gegen Sonnentabellen, Mondalter, Farben, Mischung, Feste), 147 Browser-Tests (neu `himmel.spec.js` mit Kontrastprüfung über den Tag, auch in Firefox). `rueckmeldung.spec.js` wartet nur noch auf Bewegungen, die enden.

## 24.168.0
**Neue Übung „werden“: ponerse, quedarse, hacerse, volverse, convertirse en, llegar a ser.** Punkt 3 aus meiner Einschätzung vom 19.12.: neue B2-Sätze zu diesem Thema waren beim ersten Versuch zu 9 von 12 falsch, und bisher gab es dazu nur die 36 Sätze.
- **42 Sätze mit Lücke** für Verb samt Pronomen (se puso, nos quedamos, se convirtió en, llegó a ser), dazu der deutsche Satz. In Präsens, Indefinido und Perfecto, mit verschiedenen Personen.
- **Jedes richtige Verb gilt:** rico mit hacerse oder volverse, directora mit llegar a ser oder convertirse en, pálida mit ponerse oder quedarse, enfermos auch mit caer; wo das Deutsche „ist … geworden“ sagt, Perfecto und Indefinido. Maßstab sind die Lösungen der Satzbank.
- **Wo sie kommt:** als Generator des Tages im Wechsel, mit drei Aufgaben in „Thema üben“ bei „werden“: ponerse & Co. und als Übung des Schwerpunkts, wenn das Thema dran ist.
- Wörterbuch: 5 spanische Einträge; „el cuento“ zeigt beim Antippen „die Erzählung, das Märchen“ statt „ich zähle“.
- Doku: CONTENT.md (Regeln für neue Sätze), ARCHITECTURE.md, IDEEN.md.
- Tests: 769 Einheitstests (neu `cambio.test.js`), 142 Browser-Tests.

## 24.167.0
**Feinschliff an Zeitstrahl und Genus.** Dein Wunsch vom 19.12.: noch eine Runde UI, UX und Details zu den jüngsten Änderungen, Animationen wo sie helfen.
- **Zeitstrahl direkt über dem Satz:** Das Bild stand oben, der Satz mit der Lücke unten im Daumenbereich, dazwischen viel Leere. Jetzt gehören beide sichtbar zusammen.
- **Das Bild baut sich auf, wie man es lesen soll:** Die Strecke wächst von links bis zu ihrem Ende (bis „nu“ oder davor), wiederholte Punkte erscheinen nacheinander, das Ereignis fällt zuletzt in die laufende Handlung; Felder der Wochen- und Jahreszeitenleiste füllen sich der Reihe nach. Unter einer halben Sekunde, nur beim ersten Zeichnen, nicht bei „Bewegung reduzieren“.
- **Lösung im Bild:** Nach dem Prüfen werden aus den Infinitiven die Formen (leer → leía, sonar → sonó), im Schwedischen steht die Zeitangabe unter dem Punkt oder der Strecke (för tre år sedan, på måndagar).
- **Jahreszeitenleiste:** sieben statt acht Felder; „sommar“ passte nicht in die Felder, und der erste Frühling wurde nie gefragt.
- **Rundenende:** Zeitstrahl-Aufgaben zeigen das Bild klein als Frage, statt einer leeren Zeile.
- **Themenblatt „Am Zeitstrahl“:** bei Präpositionen bei Zeit & Ort, Präteritum oder Perfekt, Indefinido vs. Imperfecto und Perfecto vs. Indefinido die Bilder mit Lösung und Bedeutung, als Übersicht zum Nachschlagen.
- **Genus:** Nach der Antwort füllt die richtige Form die Lücke (min söndag, Vilket fint bord!), beim Artikel steht sie vor dem Wort.
- Sichtprüfung: drei neue Ansichten (beide Themenblätter, Zeitstrahl mit Rückmeldung). Doku: CONTENT.md, ARCHITECTURE.md.
- Tests: 765 Einheitstests, 142 Browser-Tests (neu `zeitstrahl.spec.js`, auch in Firefox).

## 24.166.0
**Zeitstrahl: ein Bild statt eines deutschen Satzes.** Punkt 2 aus meiner Einschätzung vom 19.12., deine Freigabe „Richtung mehr und besserer Content“. Er trifft deine schwächsten Stellen: schwedische Zeit-Präpositionen (8 von 14 neuen Sätzen beim ersten Versuch falsch), Präteritum oder Perfekt (41 % Fehler), im Spanischen Indefinido und Imperfecto.
- **Das Bild trägt die Bedeutung:** eine Achse mit „nu“/„ahora“, darauf ein Punkt, eine Strecke bis jetzt oder eine vorbei, wiederholte Punkte, eine laufende Handlung mit einem Ereignis darin, ein Kasten „hoy“, eine Wochen- oder Jahreszeitenleiste. Beschriftet nur in der Zielsprache (2 år, 20 minuter, leer, llegar), kein Deutsch. Darunter der Satz mit Lücke.
- **Schwedisch:** för två år sedan, om tjugo minuter, i tre år (bis jetzt mit Perfekt oder vorbei); i måndags, på måndag, på måndagar; i somras, i sommar, på somrarna; dazu bodde oder har bott an derselben Strecke. Die Zahl gilt als Wort oder Ziffer.
- **Spanisch:** einmal (perdió), immer wieder (tomaba), was gerade lief, als etwas geschah (leía oder estaba leyendo, und sonó), eine abgeschlossene Dauer (vivió tres años) und heute wie in Spanien (ha perdido; das Indefinido ist Andere Norm).
- **Wo er kommt:** als Generator des Tages im Wechsel mit den anderen, in „Thema üben“ bei „Präpositionen bei Zeit & Ort“ und „Indefinido vs. Imperfecto“ (je drei Aufgaben des Themas) und als Übung des Schwerpunkts, wenn eines dieser Themen dran ist.
- Bewusst nicht: på für eine Dauer bis zum Ziel und verneinte Dauer, weil dort oft auch i richtig ist.
- Wörterbuch: 14 schwedische Einträge. Sichtprüfung: sieben neue Ansichten, eine je Bildart.
- Doku: CONTENT.md (Regeln für neue Bilder und Sätze), ARCHITECTURE.md, IDEEN.md.
- Tests: 760 Einheitstests (neu `zeitstrahl.test.js`), 140 Browser-Tests.

## 24.165.0
**Umbauen ohne Abkürzungen, Genus überall.** Deine Fragen vom 19.12.: Verraten sich Aufgaben selbst, und gibt es bei „el oder la?“ genug Stoff? Nachgezählt an je 4000 Aufgaben.
- **Pronomen ohne Artikel:** Im Spanischen stand das Pronomen im Artikel (el pan → lo), im Schwedischen sagte die bestimmte Form das Genus (nyckeln → den, in 94 % richtig geraten). Jetzt mit Possessiv oder Genitiv: ¿Has visto mi foto? → la, Har du sett Saras paraply? → det. Dazu Fallen wie la foto, el mapa, el paraguas, en bok, ett äpple. Ein falsches Pronomen zählt dort beim Genus.
- **Nomen tauschen, Schwedisch:** Das neue Nomen kommt in der Grundform (Hans kafé, Eriks lägenhet), nicht mehr in bestimmter Form (huset), die das Genus zeigte. Bei kök, rum, hus und bibliotek gilt auch die Mehrzahl.
- **Gleiche Anfänge, verschiedene Folgen:** eftersom und därför att (Nebensatz) gegen för (nichts ändert sich); igår und förra veckan gegen i morgon und varje dag (nur Inversion, mit i morgon auch ska und kommer att). Spanisch: para que gegen porque, te aviso cuando gegen siempre me alegro cuando, no es cierto que gegen es cierto que; dazu el lunes pasado und antes.
- **„Hoy …“ wie in Spanien:** Bisher galt das Indefinido immer, „ayer“ ersetzen und abschreiben reichte. Jetzt nennt die Aufgabe die Norm wie bei den Sätzen; das Indefinido ist „Andere Norm“ mit beiden Formen und dem Grund („Hoy“ läuft noch).
- **Genus überall:** Stoff gibt es genug (Spanisch 121 Wörter jetzt fragbar, Schwedisch 133), aber der Artikel am nackten Wort war zu leicht (43 von 43 richtig). Jetzt steckt das Genus mal im Artikel, mal in min/mitt, ingen/inget, Vilken fin/Vilket fint, este/esta, otro/otra oder mucho/mucha (Bebe mucha agua: el agua ist weiblich). Gespeichert wird weiter je Wort. Bei schwedischen Zusammensetzungen ein Hinweis: ett hus → ett sjukhus.
- Wörterbuch: 4 schwedische Einträge, „prova“ in den Verbformen. Sichtprüfung: drei neue Ansichten (Genus mit Rahmen, Rückmeldung, Umbauen mit Norm).
- Doku: BEFUNDE.md (Zahlen und was fehlt), IDEEN.md (Zeitstrahl, „werden“, weitere Umbau-Familien), RESEARCH.md, CONTENT.md, ARCHITECTURE.md.
- Tests: 753 Einheitstests (neue Fälle in `umbauen.test.js` und `genus.test.js`), 140 Browser-Tests.

## 24.164.0
**Neue Reihe auf Schwedisch: „Mot Amerika“, B1, sechs Teile, als Reisetagebuch.** Dein Wunsch vom 19.12.: neuer Inhalt. Die Form hatte noch keine Reihe; Inhalt hier bewusst nicht beschrieben.
- Fakten je Teil an zwei bis vier Quellen geprüft (Stand 19.12.), erfundene Personen in „Was ist echt?“ genannt. Sechs statt der geplanten fünf Teile, Grund in REIHEN.md.
- Wörterbuch: 163 schwedische Einträge, damit jedes Wort der Reihe nachschlagbar ist; neun neue Verben in `tests/fixtures/verbformen.txt`, alle gelesen. Sieben Wörter kommen nie als Lücke (englische Maßeinheit, Namen für genau eine Sache).
- Doku: REIHEN.md (Abwägung Paket 6, vergebene Formen, Themenliste), IDEEN.md.
- Tests: 747 Einheitstests, 140 Browser-Tests.

## 24.163.1
**Vorab-Prüfung, sechster Durchgang: 209 richtige Übersetzungen als Alternativen; Unsinn in Grammatik-Übungen nicht mehr „fast richtig“ (CI vom 18.12.).**
- **Die nächsten 50 neuen Sätze je Sprache** in deiner Reihenfolge aus dem Backup vom 18.12.: je Satz meine Übersetzungen nur aus dem Deutschen, gewertet wie beim Üben. Schwedisch 226 Fassungen, 142 galten als falsch, 101 davon richtig (112 Alternativen in 44 Sätzen); Spanisch 232, 135 als falsch, 88 richtig (97 Alternativen in 40 Sätzen). Darunter zwei Zielsätze, die mehr verlangten als das Deutsche: „Bei diesen Verhandlungen“ galt nur in der Einzahl, „bringt sie uns gerade“ nur mit „ahora mismo“. Einzelheiten in BEFUNDE.md.
- **Firefox-Fehler der CI:** In „Adjektiv und Nomen“ galt „zzz qqq“ für „gamla böcker“ als „fast richtig“ (zwei andere Wörter sahen aus wie ein anderes Wort bei richtiger Grammatik), etwa bei jeder zehnten Aufgabe im Plural. Jetzt nur, wenn jedes andere Wort im Wörterbuch steht oder wie das ersetzte endet (snygga für fina).
- Wörterbuch: 30 schwedische und 11 spanische Einträge; „hälla“ bildet die Formen der Gruppe 2 (häller, hällde, hällt). 344 neue Kombinationen, alle gelesen.
- Neu: `tools/vorab.js` für die nächsten Durchgänge (Reihenfolge aus dem Backup, Wertung, Eintrag). Doku: CLAUDE.md, CONTENT.md, ARCHITECTURE.md, BEFUNDE.md, IDEEN.md.
- Tests: 747 Einheitstests, 140 Browser-Tests.

## 24.163.0
**Schwerpunkt der Woche: sichtbar nach dem Üben, mehr Gewicht im Tagwerk bei gleicher Zahl Aufgaben.** Deine Fragen vom 18.12. Bisher nahm er nur bis zu einem Drittel der neuen Sätze, und seit der Rückstand die neuen bremst, war das ein Satz am Tag.
- **Zusammenstellung, nicht mehr Aufgaben:** Gezählt wird wie bisher, dann gewählt mit Schwerpunkt. Seine fälligen Sätze kommen zuerst, bis zu einem Drittel der Wiederholungen statt einem Viertel; dafür warten andere fällige Sätze einen Tag länger, früher als geplant kommt keiner. „Fehler finden“ und „Umbauen“ fragen nach dem Thema, wo es solche Aufgaben gibt, und hat das Thema eine eigene Übung (Wortstellung im Nebensatz, Präteritum oder Perfekt, ser/estar, Perífrasis, por/para), ist sie die Übung des Tages. Mit deinem Backup: Schwedisch „Feste Verbindungen“ 7 statt 5 Wiederholungen plus „Fehler finden“, Spanisch „Perfecto“ zusätzlich „Fehler finden“ und „Umbauen“; je 27 Aufgaben wie vorher.
- **Sichtbar:** nach dem Tagwerk auf Heute als Zeile „Schwerpunkt der Woche: …“ mit den Aufgaben seit Montag (gezählt wie in „Deine Zahlen“), antippen übt 10 Aufgaben; am Rundenende und in der Themenliste ein Kennzeichen „Schwerpunkt“ am Thema (am Rundenende immer aufgeklappt); im Themenblatt „Thema · Schwerpunkt der Woche“. Vor dem Tagwerk wie bisher mit „Ändern“.
- Erklärung „Schwerpunkt der Woche“ angepasst. Geprüft mit einem offenen Tagwerk aus 24.162.1 (einspielen, weiterüben, exportieren, wieder einspielen).
- Tests: 746 Einheitstests (neu `schwerpunkt.test.js`), 140 Browser-Tests. Doku: ARCHITECTURE.md, RESEARCH.md, BEFUNDE.md, IDEEN.md.

## 24.162.1
**Farbe in Fortschritt, rote CI vom 18.12., Legende zu „vos“.**
- **Fortschritt in der falschen Farbe** (dein Screenshot vom 18.12.): Reiter Schwedisch, auf Heute Spanisch gewählt, zurück in Fortschritt stand Schwedisch in der Farbe von Spanisch. Jetzt folgt der Reiter der Sprache, die überall gilt; „Überblick“ bleibt Überblick.
- **CI rot bei „Nachsprechen“:** Mit Aussprachehilfen brauchten 49 von 1516 Sätzen eine Zeile mehr (die betonte Silbe war fett, der Bogen zwischen zwei Wörtern breiter als ein Leerzeichen), beim Umschalten sprang der Satz. Der Test nimmt einen zufälligen Satz und traf in etwa 1 von 40 Läufen einen davon, schon vor 24.162.0. Jetzt kosten die Hilfen keine Breite: Kontur statt Fett, der Bogen liegt über dem echten Leerzeichen. Ein neuer Browser-Test prüft alle Sätze in zwei Breiten.
- **Legende der vos-Karte:** Dreimal „vos sos“, der Unterschied stand nur im Text. Jetzt vorn in jeder Zeile: „landesweit: Argentinien, Uruguay, Paraguay“, „neben tú, usted: Mittelamerika“, „regional: Bolivien, Kolumbien, Ecuador“.
- Befund zum Schwerpunkt der Woche (wirkt nur auf neue Sätze, zurzeit einer am Tag) in BEFUNDE.md, Vorschlag in IDEEN.md, Fahrplan 9.
- Tests: 740 Einheitstests, 140 Browser-Tests (zwei neue: Reiter und Farbe in Fortschritt, Aussprachehilfen über alle Sätze).

## 24.162.0
**„Doch gewusst“ nach jeder falschen Antwort, „Meine ist auch richtig“ dahinter.** Dein Wunsch vom 18.12.: immer sagen können „ich hatte doch recht“, auch wenn ein Wort abgeschnitten war oder der Finger zu früh auf „Prüfen“ kam.
- **Knopf unten links:** „Doch gewusst“ (bei „Fortgeschritten“ „Det kunde jag“, „Lo sabía“) bei allen Aufgabenarten, auch Auswahl, Wortkästchen und Diktat; nur nach „Weiß ich nicht“ nicht. Er ersetzt „Vertippt“ (bisher nur bei genau einer anderen Stelle).
- **Ein Schalter statt eines Sprungs:** Antippen färbt das Urteil grün („Doch gewusst“), Lösung und Erklärung bleiben stehen, noch einmal Antippen nimmt es zurück. Gezählt wird bei „Weiter“, als richtig, die Serie läuft weiter; deine Fassung wird keine Lösung. Übersteht Pause und Neustart.
- **„Meine ist auch richtig“** erscheint erst nach „Doch gewusst“, als Verweis in der Rückmeldung (neben „Mit LanguageTool prüfen“), und macht deine Fassung zur Lösung wie bisher. Gilt auch für Uhrzeiten und Preise in Worten (dort fehlte der Verweis zuerst, der Browser-Test fand es); nicht bei Lücken mit einer Lösung, Fehler finden, Genus, Diktat, Wortkästchen und Zahlen nach Gehör.
- **Zähler:** `knew` für „Doch gewusst“, `slip` weiter für genau eine andere Stelle (Durchsicht der Autokorrektur-Regel, IDEEN.md).
- Geprüft mit offenem Tagwerk: Export aus 24.161.0 mitten in einer falschen Antwort, Einspielen auf leerem Gerät, weiterüben mit „Doch gewusst“, erneut exportieren und einspielen.
- Tests: `vertippt.test.js` heißt jetzt `gewusst.test.js` (740 Einheitstests), Browser-Test „Meine ist auch richtig“ angepasst, Sichtprüfung mit zwei neuen Bildern. Doku: CLAUDE.md (Regel), ARCHITECTURE.md, RESEARCH.md, IDEEN.md, ZURUECKGESTELLT.md.

## 24.161.0
**Screenshots vom 18.12.: zwei richtige Antworten galten als falsch, das ¿ hing nicht, die Karte zu vos war zu grob. Dazu die Fehlerquote über die Zeit genauer.**
- **Umbauen mit „ayer“:** „Ayer Ana estaba en casa“ galt als falsch, ist aber richtig (der Zustand als Rahmen). estar kommt jetzt mit abgeschlossenem Zeitraum („Ayer Ana estuvo en casa todo el día“, dort nur Indefinido, die Erklärung sagt warum), tener mit „ayer“ gar nicht mehr.
- **„Die Lage im Büro wurde unhaltbar“:** insoportable gilt (unhaltbare Zustände sind unerträglich), mit volverse, hacerse und im Perfecto; „se puso“ als Grenzfall mit der Zeile „Mit der geübten Form“. Erzeugte Fassungen alle gelesen.
- **hade statt har:** Die Rückmeldung nennt die Zeitform („„hade“ ist Plusquamperfekt (hatte …), hier passt Perfekt: „har ingen märkt““), ebenso umgekehrt. Vorher stand nur die Bedeutung von har da; im Backup dreimal dieselbe Antwort.
- **¿ und ¡ vor der Kante** auch im Beispielsatz von Land & Leute und im Fundstück (Fest, „Erinnerst du dich?“).
- **Karte zu vos:** regionales Voseo in Bolivien, Kolumbien und Ecuador als eigene, hellere Gruppe, Venezuela (Zulia) und Chile im Text; die Legende sagt, was die Farben trennt (Mittelamerika „neben tú, usted“). Karten können zwei Gruppen dieselbe Farbe geben (`col`).
- **Fehlerquote über die Zeit:** Der 50-%-Bereich ist auf einem feinen Gitter gerechnet (vorher Stufen von 0,59 Punkten), und „vor 4 Wochen“ zeigt einen Bereich, solange der Schnitt damals unsicher war (am 18.12.: 11–17 % statt „13 %“). Ob die Bereiche immer schmaler werden: nein, sie nähern sich bei gleichem Pensum gut 2 Punkten und werden nach Pausen wieder breiter (Zahlen in BEFUNDE.md).
- **Sprachen-Kachel:** „Wörter, +356 in 30 Tagen“ statt „Wörter +356“.
- **Geprüft und bewusst nicht:** ein eigener Abstand für die freie Übersetzung. Die Lücke beim Behalten stammt aus ersten freien Versuchen nach altem Abstand und aus Sätzen nach einem Fehler; Nachprüfung im Januar, getrennt nach beidem (BEFUNDE.md, IDEEN.md).
- Tests: 6 neue (737 Einheitstests), Sichtprüfung mit einem neuen Bild (Karte zu vos). Doku: BEFUNDE.md, IDEEN.md, CONTENT.md.

## 24.160.0
**Screenshots vom 15.12.: eine richtige Antwort galt als falsch, vier Übersetzungen fehlten, und die Lösung passte zweimal nicht zur Erklärung. Dazu eine gemischte Kurze Runde und zwei Zahlen im Fortschritt.**
- **Umbauen, „du“ in der Rede:** „Lisa frågar om du ofta kommer för sent“ galt als falsch, war aber richtig gelesen (du gibst Lisas Frage an die Person weiter, die sie meinte). Der Satzanfang nennt jetzt wie im Spanischen, zu wem gesprochen wurde: „Lisa frågar mig …“, „sa till mig att“, „berättade för mig att“. Ohne „mig“ gilt die Antwort weiter, wenn „jag“ stimmt.
- **Neue Alternativen:** Oroa dig inte, det gör ingenting (und inget); se echó a ladrar, rompió a ladrar, El perro de pronto …; Aunque llueva mañana, salimos a la excursión (Grenzfall, aufgenommen). „Ingen oro“ bleibt falsch. Erzeugte Fassungen alle gelesen.
- **Die geübte Form unter der Lösung:** Ist die nächste richtige Fassung eine, die umgeht, was der Satz übt, steht darunter „Mit der geübten Form:“ und der Satz damit, was anders ist fett. „hitta ut“ zeigte „Kan du kolla …“, die Erklärung sprach von „ta reda på“; „se alegraban“ zeigte „se alegraron“, die Erklärung von „ponerse contento“. Keine Zeile bei Umstellungen, Synonymen in Zeit- und Stellungsthemen und wenn die Erklärung die andere Fassung selbst nennt.
- **Kurze Runde gemischt:** höchstens zwei Sätze je Thema, aufgefüllt aus anderen Themen. Nach dem Tagwerk übt sie die wartenden Sätze; die lagen meist in einem Thema und kamen bisher am Stück.
- **Fortschritt:** Im Sprach-Tab oben „neue Sätze übrig“ mit der Reichweite nach deinem Tempo statt der Minuten der letzten 14 Tage (die zeigt die Lernzeit im Überblick). In der Sprachen-Kachel der Zuwachs an gefestigten Sätzen in 7 Tagen statt „heute geübt“ (das zeigt der Kalender).
- Geprüft und bewusst nicht: Lernminuten mit geplanten Tagen (D), ein Knopf „Wartende üben“ (C+), beides mit Gründen in ZURUECKGESTELLT.md; Zahlen in BEFUNDE.md.
- Tests: 5 neue (731 Einheitstests), Sichtprüfung mit zwei neuen Bildern (geübte Form, Sprachen-Kachel). Doku: ARCHITECTURE.md, CONTENT.md, RESEARCH.md, IDEEN.md, BEFUNDE.md, ZURUECKGESTELLT.md.

## 24.159.0
**„La guerra larga“ ist fertig: die letzten drei Teile.** Ohne Inhaltsangabe, damit nichts vorweggenommen wird.
- **Teile 27 bis 29:** je 390 bis 420 Wörter, Fragen nach den Regeln von 24.148.0 (je Teil eine zu einem früheren Teil), Quellen je Teil. Wo Zahlen oder Deutungen umstritten sind, stehen die Positionen mit Namen da; Zahlen, die sich noch ändern, nennen ihren Stand.
- **Abschluss:** Die Ankündigung eines nächsten Teils ist weg. Geprüft mit allen Teilen gelesen: Die Karte zeigt „Alle 29 Teile gelesen“, die Übersicht „29 Teile“ und „Von vorn lesen“, der letzte Teil endet mit „Ende der Reihe“.
- **Wörterbuch:** 65 neue Einträge, 10 neue Verben (jetzt 616 spanische). Drei Verben, deren erste Bedeutung im Satz falsch gewirkt hätte, sind im Text ersetzt.
- Doku: REIHEN.md (Stand, Erfahrungen, Pflege), IDEEN.md, CLAUDE.md (Verweis auf REIHEN.md).

## 24.158.0
**„La guerra larga“: Buch IV beginnt mit vier neuen Teilen.** Ohne Inhaltsangabe, damit nichts vorweggenommen wird.
- **Teile 23 bis 26:** je 375 bis 415 Wörter, Fragen nach den Regeln von 24.148.0 (je Teil eine zu einem früheren Teil), Quellen je Teil. Wo Zahlen umstritten sind, steht die Spanne mit den Quellen da; wo eine verbreitete Erzählung nicht belegt ist, sagt der Text das.
- **Teil 8** hat jetzt wie alle Teile ab 3 eine Frage zu einem früheren Teil; sie ersetzt eine der drei bisherigen Fragen.
- **Wörterbuch:** 108 neue Einträge, 15 neue Verben (jetzt 606 spanische). Einige Substantive, die das Wörterbuch bisher als Verbform las, zeigen jetzt die gemeinte Bedeutung; ein Satz ist umformuliert, weil die erste Bedeutung im Wörterbuch nicht passte.
- Doku: REIHEN.md, IDEEN.md.

## 24.157.0
**Vorab-Prüfung, fünfter Durchgang: 256 richtige Übersetzungen galten als falsch und gelten jetzt.** Die nächsten 50 ungeprüften neuen Sätze je Sprache in deiner Reihenfolge (aus dem Backup vom 13.12.), Schwedisch Rang 166 bis 222, Spanisch 168 bis 233.
- **Schwedisch:** 284 eigene Fassungen nur aus dem Deutschen, 204 galten als falsch, 134 davon richtig und jetzt Alternativen in 48 Sätzen. Drei Redewendungen hatten bisher gar keine Alternative (ana ugglor i mossen, kasta in handduken, prata i nattmössan).
- **Spanisch:** 290 Fassungen, 214 galten als falsch, 122 davon richtig, in 45 Sätzen. Ohne Alternative waren bisher ¿Cómo te llamas? und ¿Para cuándo necesitas la traducción?.
- Nicht aufgenommen: echte Fehler (sin/hans, tablett, sedan tio år; cuya hijo, para si llueve, le lo) und Fassungen, die umgehen, was der Satz übt (gav upp statt kastade in handduken, no fuma desde hace statt lleva … sin fumar).
- **Erzeugte Fassungen:** alle gelesen, zwei mit „nicht:“ ausgeschlossen (apenas und recién am Satzende).
- **Wörterbuch:** 57 schwedische und 29 spanische Einträge. brinna steht jetzt bei den starken Verben (brann, brunnit) und colar bei den Verben mit Stammwechsel (cuelo); vorher hätte die Formenliste brinde und colo gebildet.
- Doku: BEFUNDE.md (Zahlen und Beispiele), IDEEN.md (Stand der Vorab-Prüfung).

## 24.156.0
**Autokorrektur: Die App zögert auch bei Wörtern, die ihr Wörterbuch nicht kennt, und deine Selbstauskunft gilt.**
- **Unbekannte Wörter:** Das Wörterbuch hat je Sprache rund 4700 Einträge; contratación, tröttnar oder hänger fehlen. Auch bei solchen Wörtern zögert die App jetzt, ohne Bedeutung („contratación“: so gemeint?). Die Regel ist dafür strenger: mindestens zwei Änderungen und kein gemeinsamer Wortanfang über die halbe Länge mit dem gemeinten Wort oder seiner Grundform. Ein Tippfehler im selben Wort (construccón) oder eine erfundene Form (pongó für puso) löst kein Zögern aus.
- **Nach dem Zögern richtig** zählt als richtig, nicht mehr als fast richtig. Hat der Hinweis geholfen, macht „Hinweis gebraucht“ daraus fast richtig.
- **„Vertippt“** gibt es jetzt überall, wo genau eine Stelle anders ist, auch bei einer Form desselben Wortes (die Autokorrektur setzt gern tenso statt tensa ein), im geprüften Teil und in Lücken. Es zählt als richtig, nicht mehr als fast richtig. Nur nach „So gemeint“ beim Zögern gibt es es für dieses Wort nicht.
- Grund: Die Einschränkungen von 24.155.0 schützten vor Selbsttäuschung; du hast entschieden, dass deine Auskunft gilt (es geht ums Lernen). Die Zähler in `DB.used.slips` bleiben.
- Tests angepasst und ergänzt (726). Doku: RESEARCH.md, CLAUDE.md, ARCHITECTURE.md, IDEEN.md, ZURUECKGESTELLT.md.

## 24.155.1
**Umbauen, Antwort mit Pronomen: Ein falsches Pronomen zählt nicht mehr auch als falsche Stellung von „inte“.** Gefunden beim Durchsehen der Bildschirmfotos: „Nej, jag tar den inte“ (statt det) hieß „Noch nicht: Pronomen, Verneinung“, obwohl inte richtig stand. Die Stellung wird jetzt mit jedem der drei Pronomen geprüft, wie im Spanischen schon seit 24.154.0. Unit-Test ergänzt (jetzt 726).

## 24.155.0
**Autokorrektur: Die App zögert bei verdächtigen Wörtern, und nach dem Prüfen gibt es „Vertippt“.** Screenshot vom 13.12.: „La corrupción del aeropuerto …“, gewusst war „construcción“.
- **Erst zögern:** Ist das einzige andere Wort ein echtes Wort mit gleichem Anfangs- und Endbuchstaben wie das gemeinte, mit anderer Grundform, außerhalb des geprüften Teils und mit einer Bedeutung, die nicht zum deutschen Satz passt, wertet die App noch nicht. Sie nennt das Wort mit Bedeutung („corrupción“ heißt „Korruption“. So gemeint?), Antippen markiert es im Eingabefeld, der Knopf heißt „So prüfen“. Einmal je Aufgabe; die Lösung bleibt verborgen. Danach richtig zählt als fast richtig (die App weiß nicht, ob die Tastatur schuld war oder der Hinweis geholfen hat).
- **„Vertippt“:** Ist nach dem Prüfen genau ein Wort anders und sieht das nach Tastatur aus (gleicher oder benachbarter erster Buchstabe, andere Grundform, außerhalb des geprüften Teils, kein benannter Grammatikfehler), macht der Knopf aus falsch fast richtig, wie ein erkannter Tippfehler. Bei „tenso“ statt „tensa“ oder „volver“ statt „ir“ gibt es ihn nicht: Das ist der Fehler, den die Übung zeigen soll. Deine Fassung kommt nicht zu den richtigen Lösungen (dafür bleibt „Meine ist auch richtig“). Wer nach dem Zögern unverändert prüfen ließ, bekommt für dieses Wort kein „Vertippt“.
- **Serie:** Läuft nach „Vertippt“ und „Meine ist auch richtig“ weiter, statt auf null zu fallen.
- **Zähler** in `DB.used.slips` für die spätere Durchsicht der Regel (IDEEN.md, „Nach echter Nutzung nachstellen“).
- Wie andere Apps das lösen und warum so: RESEARCH.md; Verworfenes (Rückgängig, automatisch annehmen) in ZURUECKGESTELLT.md, die Regel in CLAUDE.md. Tests: 6 neue (jetzt 725), Sichtprüfung mit zwei neuen Bildern. Doku: ARCHITECTURE.md, IDEEN.md.
- **Rückmeldung (gefunden in der Sichtprüfung):** Die Stelle stand seit 24.154.0 doppelt da, wenn sie schon als andere Wendung genannt war (por las buenas statt sin problema), und die Regel des Satzes neben einem benannten Fehler (ya no). Beides behoben, mit Test.
- Browser-Test „Umbauen: Marke am Ende“ überspringt Aufgaben ohne Satzanfang; seit 24.154.0 kann Umbauen auch Nomen tauschen, dann schlug er zufällig fehl.

## 24.154.0
**Umbauen: Die Aufgabe verrät nicht mehr, was zu ändern ist, und meist ist mehr als eine Sache zu ändern.** Bisher übte jede Art von Umbauen auf Schwedisch nur die Wortstellung, und der vorgegebene Satzanfang nannte schon die Regel.
- **Neue Familien, gemischt nach Gewicht.** Schwedisch: wiedergegebene Rede (Pronomen, Wortstellung, nach „sa att“ Präteritum oder Präsens), indirekte Frage (om oder varför, Pronomen, Wortstellung), Antwort mit Pronomen (den, det, dem und die Stellung von inte), Nomen tauschen mit Übereinstimmung im ganzen Satz (den här … min, ny … dyr, öppen/öppet/öppna), igår mit Zeitform und Inversion. Spanisch: Modus mit Auslösern für den Indikativ (creo que, sé que, es verdad que, me parece que), Zeit (ayer, de niño mit Imperfecto, mañana mit Präsens, voy a oder Futur), wiedergegebene Rede (Person und Possessiv, Bitten mit Subjuntivo, nach „pidió“ -ra oder -se), Antwort mit Objektpronomen (lo, la, los, las, se lo, leísmo, beide Stellungen bei voy a), Nomen tauschen mit Personen (hermano, vecina, profesores, amigas).
- **Prüfstellen ohne Änderung:** en-Wort gegen en-Wort, „creo que“ mit Indikativ. Man muss entscheiden, ob sich etwas ändert, nicht nur wie.
- **Rückmeldung je Anpassung:** „Stimmt schon: Pronomen. Noch nicht: Wortstellung.“ Stimmt alles Geprüfte, steht die eine andere Stelle da. Der Fehler zählt beim Thema der ersten fehlenden Anpassung (eine falsche Wortstellung bei „bisats“, ein falsches Pronomen bei keinem Thema).
- **Screenshots:** „Du glömmer ofta nycklarna på morgonen“ ist jetzt richtig (beim Übersetzen mit „inte“, „aldrig“ & Co. darf eine vorn stehende Angabe nach hinten, das Subjekt dann vorn). „Inte konstigt att folk inte åker tåg längre …“ ist richtig. „Sedan jag har bott här …“ bleibt falsch, die Erklärung sagt jetzt warum (sedan nennt den Zeitpunkt, an dem es anfing) und steht auch bei „Der knifflige Teil stimmt“ da. „världens slut“ bleibt falsch, die Erklärung nennt jetzt die feste Wendung mit undergång. Ohne geprüften Teil steht die eine andere Stelle vor der Regel des Satzes, wenn sie nicht schon benannt ist.
- **Wörterbuch:** tränade, gillade, promenerade, substantiv, anpassa, pronombre, sustantivo.
- Tests: 10 neue (jetzt 719), darunter `tests/unit/umbauen.test.js`. Doku: RESEARCH.md (Gründe aus der Forschung zum Mischen von Grammatik), CONTENT.md, ARCHITECTURE.md, IDEEN.md (weitere Familien mit Noten).

## 24.153.0
**CLAUDE.md auf den Stand gebracht.** Keine Änderung an der App.
- Stand holen ohne `git reset --hard`: Ist alles angekommen, ein neuer Zweig ab `origin/main` (die Arbeitsumgebung blockiert das Zurücksetzen zum Teil, der Zweig verwirft nichts).
- Wissen für die nächste Sitzung gehört ins Repo, keine Erinnerungen des Assistenten zu Tagwerk.
- Reihen: Spoiler-Regel für docs/REIHEN.md (in Antworten, CHANGELOG und Commits nichts vom Inhalt, nur Teilnummern), `tools/reihe.js` bei den Prüfungen und in der Code-Landkarte, nächste Schritte der Sachbuch-Reihe in REIHEN.md; part_series.js mit Büchern und angekündigtem Teil beschrieben.
- Sichtprüfung: die zwei Abweichungen ohne Bedeutung genannt (Versionsnummer in den Einstellungen, schwankendes Nachsprechen-Ergebnis).

## 24.152.0
**Nächste Schritte der Sachbuch-Reihe im Repo festgehalten, dazu ein Prüfskript für neue Teile.** Keine Änderung an der App.
- **`tools/reihe.js`:** zeigt für eine Reihe Wörter je Teil, Wörter ohne Wörterbucheintrag, die Antwortlängen mit den Grenzen der Tests, die Fragen zu früheren Teilen je Teil und ab einem Teil alle Wörter, die das Wörterbuch als Verbform liest. Bisher lag das als Hilfsskript außerhalb des Repos.
- **REIHEN.md:** Erfahrungen aus Buch II und III, Stand nach 24.151.0 (eine Lücke: ein früher Teil hat keine Frage zu einem früheren Teil), Plan für Buch IV in zwei Lieferungen und die Arbeitsweise je Lieferung.
- README: das Skript bei den weiteren Befehlen.

## 24.151.0
**„La guerra larga“: Buch III ist fertig, mit fünf weiteren Teilen.** Ohne Inhaltsangabe, damit nichts vorweggenommen wird.
- **Teile 18 bis 22:** je 370 bis 425 Wörter, Fragen nach den Regeln von 24.148.0 (je Teil eine zu einem früheren Teil), Quellen je Teil. Wo Zahlen oder Deutungen umstritten sind, stehen die Positionen mit Namen da; wo eine verbreitete Erzählung den Quellen nicht standhält, sagt der Text das.
- **Wörterbuch:** 102 neue Einträge, 10 neue Verben (jetzt 583 spanische). „junta“, „juntas“ und „bajas“ zeigen jetzt auch die Bedeutung, die in der Reihe gemeint ist; ein mehrdeutiges Wort ist im Text umformuliert.
- **Übersicht:** Wer alle erschienenen Teile gelesen hat und der angekündigte Teil ein neues Buch beginnt, sah dessen Titel schon vorab; jetzt steht dort nur „Libro IV“, bis der erste Teil erschienen ist. Unit-Test ergänzt.
- Doku: REIHEN.md, IDEEN.md.

## 24.150.0
**„La guerra larga“: Buch III beginnt mit fünf neuen Teilen.** Ohne Inhaltsangabe, damit nichts vorweggenommen wird.
- **Teile 13 bis 17:** je 390 bis 430 Wörter, Fragen nach den Regeln von 24.148.0 (je Teil eine zu einem früheren Teil), Quellen je Teil. Wo die Forschung streitet, steht beides mit Namen da und was unstrittig ist; wo die Belege eindeutig sind, steht es ohne Abschwächung da.
- **Wörtlich zitiert** werden jetzt auch einzelne kurze, belegte Sätze; die Angabe zur Reihe sagt das.
- **Wörterbuch:** 147 neue Einträge, 15 neue Verben (jetzt 573 spanische). Mehrdeutige Wörter, die im Text etwas anderes heißen als das erste Wort im Wörterbuch (etwa Mehrzahlformen, die auch Verbformen sind), haben eigene Einträge bekommen oder sind im Text umformuliert.
- **Satzbau:** fünf weitere anerkannte Umstellungen bei zwei Sätzen mit „avísame“, weil das Wörterbuch das Verb jetzt kennt; alle gelesen.
- Doku: REIHEN.md, IDEEN.md.

## 24.149.0
**„La guerra larga“: vier neue Teile, Buch II ist fertig.** Ohne Inhaltsangabe, damit nichts vorweggenommen wird.
- **Teile 9 bis 12:** je 380 bis 410 Wörter, Fragen nach den Regeln von 24.148.0 (je Teil eine zu einem früheren Teil), Quellen je Teil. Wo die Forschung streitet, steht beides mit Namen da und was unstrittig ist.
- **Wörterbuch:** 142 neue Einträge, 23 neue Verben.
- Doku: REIHEN.md, IDEEN.md.

## 24.148.0
**„La guerra larga“: drei neue Teile (Buch I fertig, Buch II begonnen), schwerere Fragen und eine Übersicht, die für lange Reihen taugt.** Ohne Inhaltsangabe, damit nichts vorweggenommen wird.
- **Teile 6 bis 8:** je 360 bis 410 Wörter, Quellen je Teil, 80 neue Wörterbucheinträge, 20 neue Verben.
- **Fragen neu (alle 24):** Bis 24.147 ließen sich viele über ein Stichwort im Text finden, und die falschen Antworten waren zu leicht als falsch zu erkennen. Jetzt fragen sie nach dem Warum und nach dem, was ein Satz meint. Die falschen Antworten nehmen Dinge aus dem Text, die hier nicht passen, oder Fehlannahmen, die naheliegen. Ab Teil 3 fragt fast jeder Teil auch nach einem früheren, wenn ein Strang wiederkommt.
- **Bücher:** In der Übersicht stehen die Teile nach Büchern, mit eigener Überschrift. Der Titel eines Buchs erscheint erst, wenn sein erster Teil offen ist. Die Personen sind nach dem Buch gruppiert, in dem sie zuerst vorkommen, und der nächste geplante Teil steht als „folgt“ in der Schiene.
- **Karte:** statt eines Strichs je Teil (29 hätten nicht in die Karte gepasst) ein Abschnitt je Buch, so breit wie seine Teile, gefüllt mit den gelesenen.
- **Kopf im Leser und Übersicht:** „Libro II“ und „Teil 7 von 29“, in der Übersicht „8 von 29 Teilen“.
- Neuer Test für Bücher in der Übersicht (709 Einheitstests).
- Doku: REIHEN.md (Fragen beim Sachbuch, Bücher), ARCHITECTURE.md, IDEEN.md.

## 24.147.0
**Neue Reihe „La guerra larga“: der Spanische Bürgerkrieg als Sachbuch in Fortsetzungen, Buch I mit fünf Teilen.** Auf deinen Wunsch vom 13.12.: wahr, tief, spannend erzählt, ohne erfundene Figur. (Eintrag am 13.12. ohne Inhaltsangabe neu gefasst, damit er nichts vorwegnimmt.)
- **Teile:** je 360 bis 410 Wörter, drei Fragen auf Deutsch und Spanisch, Quellen je Teil.
- **Neue Erzählform `sachbuch`:** 300 bis 450 Wörter je Teil, beliebig viele Teile in Büchern. Gliederung in REIHEN.md (enthält die ganze Handlung).
- **Reihe im Entstehen:** Am Ende des letzten erschienenen Teils steht der nächste geplante mit „Noch nicht erschienen.“ statt „Ende der Reihe“.
- **Regel zu Umstrittenem** nach deinem Hinweis: je nach Stoff und Form mehrere Perspektiven oder Sachbuch mit klarer Einordnung, in jedem Fall objektiv.
- **Wörterbuch:** 175 Einträge, el parte = Heeresbericht, retirada = Rückzug. Verbformen: 36 neue Verben, desterrar mit Stammwechsel.
- Doku: REIHEN.md, IDEEN.md, ARCHITECTURE.md.

## 24.146.0
**Fehler finden aus deinen vorhandenen Sätzen: 426 statt 159 Aufgaben aus echten Sätzen, 14 und 15 Fehlerarten statt je 9.** Auf deinen Wunsch vom 13.12.
- **Neue typische Fehler (`falsch:`) in vorhandenen Sätzen, 265 Stück:** Wortstellung (Idag jag jobbar inte, att han kommer inte), Zeiten (Igår har jag träffat, Jag bor här i två år), ser/estar, por/para, Pronomen (Lo te doy, le lo), dazu die eindeutigen Fehler aus den Vorab-Prüfungen (ta slutsatser, I min åsikt, Av måndag, pensé a, de mi época, el acta für den Aktenordner …). Jeder Satz von Hand gelesen; weggelassen, wo eine Lesart den Satz rettet (es rica, por sus hijos, sin statt hans, Vermutungen).
- **Neue Fehlerarten:** Schwedisch tid, falska vänner, framtid, idiom, partikel; Spanisch pronombres, preposiciones, falsos amigos, pasado, condicional, idiom. Wortstellung, Zeiten, ser/estar und por/para mischen den Generator mit echten Sätzen (bis zur Hälfte).
- **Vertauschungen und Fehler außerhalb der Lücke** findet die App jetzt selbst (`spotAlign`): Bei „Idag jag jobbar inte“ sind beide Wörter markiert, verbessert wird der ganze Satz; bei „le lo“ nur das eine Wort.
- **Reihen:** Nachholbedarf bei langen wahren Geschichten ohne Rahmenfigur; Plan für „La guerra larga“ (28 Teile, vier Bücher, 1921 bis heute) in REIHEN.md. Regel „aus mehreren Perspektiven“ ersetzt durch „objektiv, nicht ausgewogen“.
- Neuer Test `fehlerfinden.test.js` (708 Einheitstests). Wörterbuch: 9 Einträge (överta, kaputt, floden, arma …; paño, acta, donado).
- Doku: CONTENT.md, ARCHITECTURE.md, BEFUNDE.md, IDEEN.md, REIHEN.md.

## 24.145.1
**Vorab-Prüfung: die nächsten 50 ungeprüften Sätze je Sprache in deiner Reihenfolge (Backup vom 13.12.), 247 Alternativen neu.**
- **Reihenfolge:** wie in 24.144.3 aus Leiter und Wochenthema deines Backups, jetzt Rang 116 bis 168 im Schwedischen und 125 bis 180 im Spanischen.
- **Schwedisch:** 50 Sätze, 334 Fassungen, 213 galten als falsch, 124 richtig und jetzt Alternativen (åkt bort, återfanns, efter två dygn, i knipa, passade på, utnyttjade tillfället, inte se skogen för bara träd …), 89 nicht (står tomt sedan tio år, att sina kollegor, kastar upp frågor, gick kaputt, manteln für den Mantel).
- **Spanisch:** 50 Sätze, 342 Fassungen, 218 galten als falsch, 123 richtig und jetzt Alternativen (llueve a mares, caen chuzos de punta, más ciego que un topo, me quedé helado, se me agotan las ideas, librero, boletos …), 95 nicht (Tenía que volver a hacer, Es brillante ohne Vermutung, el aula für die Aula, cartas für Eintrittskarten).
- **Erzeugte Fassungen** gelesen (rund 420 neue), 6 mit „nicht:“ ausgeschlossen: „fuera“ (draußen) wurde wieder zu „fuese“, „så att vi hann inte“ hat im Nebensatz die falsche Stellung, „Este film … apta“ passt nicht zusammen.
- **Wörterbuch:** 61 neue Einträge (ytterligare, huruvida, såväl … som, vara i knipa, på silverfat; caen chuzos de punta, no ver ni torta, librero, anteojos …). Verbformen: entrenar.
- Doku: BEFUNDE.md, IDEEN.md.

## 24.145.0
**Wortstellung im Spanischen: „hace tres meses“ und „desde hace años“ dürfen vorn oder hinten stehen.** „Nos casamos hace dos años.“ gilt jetzt auch als „Hace dos años, nos casamos.“, „Desde hace años se dedica a …“ auch mit der Angabe am Ende, für jede Fassung eines Satzes. Punkt 2 im Fahrplan, auf dein „Ja“ vom 13.12.
- **Warum eigens:** Die Regel für Nebensatz und Zeitangabe (seit 24.137.0) kannte „hace“ nicht als Zeitangabe, weil „hace“ selbst ein Verb ist; sie hielt den Teil darum für einen Satz. Die Vorab-Prüfung vom 13.12. fand 3 Fassungen, die nur daran scheiterten.
- **Was erkannt wird:** hace oder desde hace mit Zahlwort und Einheit (hace tres meses, hace un rato, hace medio año), auch hace más de diez años, hace ya dos años, hace un par de semanas, dazu hace años, hace tiempo, hace poco, hace mucho (tiempo).
- **Was nicht umgestellt wird:** „Hace tres años que vivo aquí“ (ein eigener Satz mit que), Wetter (hace frío, hace buen tiempo, hace un tiempo horrible), „lo hace poco“ (macht es selten), „hace mucho frío“, eine Angabe in der Mitte oder vor y. Nach einem Infinitiv wechselt „hace …“ trotzdem nach vorn (Dejé de fumar hace un año), anders als andere Zeitangaben, weil sie zurückliegt und zum gebeugten Verb gehört.
- **Wirkung:** 24 Fassungen mehr in 10 Sätzen, alle gelesen. Eine ausgeschlossen: Aus „Vivo aquí hace tres años“ (lateinamerikanisch für „seit drei Jahren“) würde vorn „Hace tres años, vivo aquí“, das hieße „vor drei Jahren“. Zwei Alternativen entfallen, weil die App sie jetzt selbst bildet (Dejé de fumar hace un año, Abrieron un nuevo restaurante en mi calle hace tres meses).
- **Tests:** 10 Umstellungen, 9 Fälle ohne, Prüfung beim Übersetzen samt dem ausgeschlossenen Fall.
- Doku: ARCHITECTURE.md, CONTENT.md, IDEEN.md.

## 24.144.3
**Vorab-Prüfung mit deinem Backup vom 13.12.: deine 29 gespeicherten falschen Antworten neu gewertet, 19 noch ungeprüfte geübte Sätze und die nächsten 50 neuen je Sprache in deiner echten Reihenfolge, 194 Alternativen neu.**
- **Deine falschen Antworten:** 28 von 29 sind echte Fehler und bleiben es (länge statt långa, Läget statt Lagen, stå upp, hitta ut, listo hasta el viernes, recogido a la estación …). Eine war richtig und gilt ab dem Update: „Cuando al final encontré las llaves …“. Die App wertet sie beim ersten Start selbst neu. Wo deine Antwort an anderer Stelle falsch war, die Nachbarfassung aber richtig, steht diese jetzt in den Alternativen (Säg till mig ifall …, som om han inte hade vetat om det, en el invierno pasado, Después de la pelea).
- **Reihenfolge:** aus Leiter und Wochenthema im Backup. Die nächsten 50 hatten frühere Durchgänge großteils schon geprüft (36 schwedische, 49 spanische); jetzt sind es die nächsten 50 ungeprüften, Rang 15 bis 118 im Schwedischen, 50 bis 127 im Spanischen.
- **Schwedisch:** 54 Sätze (4 geübte, 50 neue), 313 Fassungen, 181 galten als falsch, 89 richtig und jetzt Alternativen, 92 echte Fehler oder am Thema vorbei (Det ösregnar statt einer Redewendung, Valet äger rum ohne Passiv, var fjärde år).
- **Spanisch:** 65 Sätze (15 geübte, 50 neue), 371 Fassungen, 212 galten als falsch, 100 richtig und jetzt Alternativen, 112 nicht (Aunque llueva, ¿Te molesta si …? ohne Konditional, Hemos salido … a las siete). Im Thema Vermutung gelten probablemente und seguramente wie vereinbart.
- **Erzeugte Fassungen** gelesen (rund 300 neue), 2 mit „nicht:“ ausgeschlossen: Aus „en el invierno pasado“ wurde beim Umstellen „El invierno pasado, mi abuela se puso enferma en.“
- **Wörterbuch:** 27 neue Einträge (i motsats till, ha för avsikt, det står som spön i backen, varefter; buscarle el pelo al huevo, hablar como un loro, arrojar la toalla …). Verbformen: uttrycka in Gruppe 2 (uttryckte).
- **Tests:** ein Einheitstest mit deinen echten Antworten: die Fehler bleiben Fehler, die richtigen Nachbarn gelten.
- Doku: BEFUNDE.md, IDEEN.md.

## 24.144.2
**Vorab-Prüfung für die nächsten 50 neuen Sätze je Sprache: 224 Alternativen neu, zwei allgemeine Lücken in der Prüfung geschlossen (Zahlen über 20, „hade“ vor einem Supinum im Passiv).**
- **Verfahren wie bisher:** je Satz drei bis sechs Übersetzungen nur aus dem Deutschen, wie man sie auf B1/B2 schreibt, mit derselben Prüfung wie beim Üben gewertet. Die Sätze in der Reihenfolge, in der die Leiter sie bringt, nachgestellt ohne Backup.
- **Schwedisch:** 50 Sätze, 248 Fassungen, 121 galten als falsch. 3 decken jetzt die Regeln (unten), 112 sind richtig und jetzt Alternativen, 6 nicht aufgenommen (sedan fyrtio år, sedan flera år, har slagit … i söndags und andere). Auffällig: Alle fünf Fassungen mit „frågade“ für „fragte“ galten als falsch, der Satz hatte nur „undrade“.
- **Spanisch:** 50 Sätze, 244 Fassungen, 120 galten als falsch, 112 richtig und jetzt Alternativen, 8 nicht aufgenommen (Nos hemos casado hace dos años, lo hice para ti, Se volvió rico und andere).
- **Zahlen über 20:** Als Ziffer oder Wort galten nur Zahlen bis 20 gleich. Jetzt auch die Zehner, im Schwedischen jede Zahl bis 99 (tjugoett, fyrtiofem), im Spanischen 21 bis 29 (veinticinco), dazu hundra/tusen und cien/mil. „Mina föräldrar har varit gifta i 40 år“ galt bisher als falsch. Treinta y cinco bleibt drei Wörter und gilt nicht für 35; ett, en, uno, una bleiben Artikel.
- **„hade“ im Nebensatz:** darf fehlen, wie bisher vor einem aktiven Supinum (att han aldrig läst), jetzt auch vor einem Supinum im Passiv (att avtalet aldrig godkänts). Das Wörterbuch schreibt dort „(Passiv, Supinum)“, die Prüfung suchte nur „(Supinum“.
- **Erzeugte Fassungen** gelesen (rund 290 neue), 5 mit „nicht:“ ausgeschlossen: „fuera“ (draußen) wurde wie der Subjuntivo zu „fuese“.
- **Wörterbuch:** 63 neue Einträge (befinna, gå i stöpet, gå av stapeln, inte riktigt klok, i själva verket; telefonear, dispararse, aprieto, habituarse …). Verbformen: helar mit Stammwechsel (hiela), habituar mit Akzent (habitúo).
- **Tests:** Einheitstests für Zahlen über 20 (auch: andere Zahl bleibt falsch, en bleibt Artikel) und „hade“ vor dem Passiv (im Hauptsatz bleibt es Pflicht).
- Doku: BEFUNDE.md, IDEEN.md.

## 24.144.1
**IDEEN.md geteilt: Fahrplan und Lohnendes bleiben dort, Befunde, Zurückgestelltes, Reihen und Lesetext-Themen stehen jetzt in eigenen Dateien.**
- **Warum:** IDEEN.md war auf 92 KB gewachsen (am 28.11. bei 45 KB schon als B bewertet) und wird vor jeder Arbeit gelesen. Gut die Hälfte waren Zahlen abgeschlossener Analysen und geprüfte, nicht gewählte Varianten.
- **docs/IDEEN.md** (29 KB): Lagebild, Fahrplan mit acht offenen Punkten (in Arbeit die Vorab-Prüfung; Nachprüfen mit Backup um den 7. Januar, dazu der Schnitt im Fehlermodell bei gleichen Themen), Satzpakete, Danach, Bewertet: lohnend, Nach echter Nutzung nachstellen. Was erledigt war, ist heraus.
- **docs/BEFUNDE.md** (neu): Analysen, Proben und Durchsichten mit Zahlen, die neuesten oben (Statistiken und Genus vom 13.12., Vorab-Prüfung, Analyse vom 10.12., Durchsichten vom 28. und 22.11.), dazu die erledigten Punkte aus „Bewertet: lohnend“.
- **docs/ZURUECKGESTELLT.md** (neu): „Geprüft und zurückgestellt“ und „Bewusst nicht“, unverändert.
- **Reihen:** Konzept, Formen und Themen jetzt am Ende von REIHEN.md. **Lesetexte:** die Themen für später in CONTENT.md unter den Leitlinien.
- Kein Satz ging verloren: Jede Zeile der alten Datei steht wörtlich in einer der neuen, bis auf Überschriften, Verweise und den neu geschriebenen Fahrplan. CLAUDE.md und README nennen die neuen Dateien.

## 24.144.0
**Statistiken über Jahre, Teil 2: Lernzeit je Monat seit Beginn, „Jahr für Jahr“ als Tabelle, der Kalender vor dem ersten Übungstag blass.**
- **Lernzeit je Monat:** Langfristig gab es die Lernzeit nur als Satz („Stärkster Monat: August mit 10 Std. 26 Min.“). Nach acht Wochen hat der Abschnitt „Lernzeit“ zwei Reiter, „Letzte 14 Tage“ wie bisher und „Je Monat“. Dort stehen Stunden je Monat seit dem ersten, nach Sprachen gestapelt, wie die Lernminuten. Darüber: Stunden seit Beginn, Monate geübt, Schnitt pro Monat (nur volle Monate, auch als Linie). Über zwölf Monate wischt man, der jüngste Monat ist im Bild, Januar trägt die Jahreszahl. Antippen zeigt den Monat: Übungstage, je Sprache Tage, Tagwerke, Stunden, neue Sätze. Gilt auch für Monate, die schon zu Monatssummen gefasst sind.
- **Jahr für Jahr als Tabelle:** Sprachen als Spalten, Tagwerke, neue Sätze, gefestigt, Aufgaben, Lernzeit als Zeilen. Vorher je Sprache eine Textzeile, schwer zu vergleichen, mit „0 neue Sätze, 0 gefestigt“, sobald die Satzbank durch ist. Nullen stehen jetzt als Strich da.
- **Kalender:** Wochen vor dem ersten Übungstag sind blass wie bei Lernminuten und Behalten, vorher grau wie ein Tag ohne Übung. Beginnt der nächste Monat eine Woche nach dem linken Rand, steht in der ersten Spalte kein Name mehr; vorher stand dort „JulAug“ ineinander.
- **Tests:** Einheitstests für die Monatssummen (Protokoll und gefasste Monate, Tage je Sprache, Tagwerke), Umschalter, Schnitt, Monatskarte, Tabelle und blasse Wochen; Browser-Test mit drei Jahren Nutzung. Sichtprüfung mit `lernzeit-monate`, `jahr-fuer-jahr` und `kalender-jahre` (Testprofil `jahreDB`).
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.143.0
**Statistiken über Jahre, Teil 1: Der Kalender kennt jeden Tag auch nach 400 Tagen und zeigt alles seit Beginn, der Verlauf bricht an Pausetagen nicht mehr ab.**
- **Kalender nach 400 Tagen:** Das Protokoll fasst ältere Tage zu Monatssummen zusammen, der Kalender las nur das Protokoll. Im Drei-Jahres-Profil stand „400 von 1091 Tagen geübt“, und Tage, an denen du nur etwas geübt hast, waren grau. Jetzt bleibt je Tag die Sprache als ein Zeichen in den Monatssummen (31 Zeichen je Monat). Für Monate, die schon vorher zusammengefasst wurden, zählen die Tage mit Tagwerk. Ein alter Tag zeigt beim Antippen Sprache und Tagwerk („Geübt: Schwedisch mit Tagwerk, Spanisch.“), Zahlen des Tages gibt es dort nicht mehr.
- **Kalender seit Beginn:** bisher höchstens drei Jahre, danach passte die Zahl darunter nicht mehr zu „Übungstage“ oben. Jetzt alle Wochen seit dem ersten Tag, zum Wischen.
- **Verlauf ohne Lücken:** An jedem Tag ohne Tagesstand (Pausetag, App nicht geöffnet) brachen die Flächen ab, kurzfristig sah das zerrissen aus. Ohne Üben ändert sich der Bestand nicht: gefestigt, verankert, Wörter und Behaltensdauer gehen weiter wie am Tag davor, „abrufbar“ ist dazwischen eine Gerade. Vor dem ersten Stand bleibt es leer.
- **Wischstellen:** Kalender und Behalten je Woche merken sich die Stelle vom rechten Rand aus. Nach einer Größenänderung (Drehen, Schriftgröße) stand sonst eine andere Woche am Rand.
- **Tests:** Einheitstests für die Tage nach 400 Tagen (Zeichen je Tag, Tagwerk als Ersatz, Kalender zählt alle, Tageskarte), den Kalender nach fünf Jahren und den Verlauf über Tage ohne Stand; Browser-Test für die Wischstelle.
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.142.0
**Genus aus deinen Sätzen: „en oder ett?“ und „el oder la?“ fragen jetzt auch die Nomen der Sätze, die du geübt hast, mit Abstand je Wort, und zeigen danach einen deiner Sätze mit dem Wort. Dazu die Wochenleiste oben rechts auf Heute repariert.**
- **Woher die Wörter kamen:** nur aus einer festen Liste in forms.js, 80 schwedische und 67 spanische Grundwörter (hus, bil, el día, la mano), zufällig gezogen, die letzten zwölf ausgenommen. Nach acht Runden kannte man alle, und mit B2-Wortschatz hatten sie wenig zu tun.
- **Jetzt dazu:** jedes Nomen der Satzbank mit Beleg fürs Genus, 247 schwedische und 330 spanische. Schwedisch: „(en-Wort)“/„(ett-Wort)“ im Wörterbuch oder die Nomenlisten der Übungen, und das Wort steht im Satz als Nomen (avtalet, ett avtal, mitt hus; nicht „en kort promenad“ für ett kort). Spanisch: der Artikel davor (el, la, un, una), überall derselbe. Nicht dabei sind Wörter mit beiden Artikeln (la gerente, el/la policía, el orden/la orden) und weibliche Wörter mit el vor betontem a (el área). Gefragt werden nur Nomen aus Sätzen, die du schon geübt hast, solange keine geübt sind, nur die Grundwörter.
- **Abstand je Wort:** falsch heißt in der nächsten Runde wieder, sonst nach 1, 3, 7, 21 und 60 Tagen mit richtigen Antworten in Folge. Neue Wörter aus deinen Sätzen kommen doppelt so oft wie neue Grundwörter.
- **Nach der Antwort ein eigener Satz** mit dem Wort, die Form im Satz fett, dazu Deutsch und Vorlesen. Zuerst einer, der das Genus zeigt (huset, ett avtal), sonst der zuletzt geübte. Bei Wörtern aus der Satzbank dazu die Faustregel, wo sie passt (auf -het, -ing, -ion fast immer en; -ción, -dad weiblich; „endet auf -a, ist aber männlich“).
- **Genus-Fallen** im Sprach-Tab nennen auch diese Wörter mit Artikel.
- **Wochenleiste:** Das Kästchen für „beide Sprachen, nur etwas geübt“ stand rechts unterhalb der Reihe (dein Screenshot von heute). Die Regel für die Rückseite der Postkarten hieß auch `.pb` und gab ihm 14 und 16 px Innenabstand. Dazu schnitt die Maske des geteilten Rands den Ring für heute ab; der Ring liegt jetzt am Platz, nicht am Kästchen.
- **Wörter im Sprach-Tab:** Lag der Wortschatz vor 30 Tagen höher, stand „Wörter +-394“ da. Jetzt steht ein Zuwachs nur, wenn es einer ist.
- **Tests:** Einheitstests für die Wortliste (Beleg, Deutsch als Nomen, Ausschlüsse, Sätze nur mit passendem Begleiter), Auswahl und Abstände, Antwort und Rückmeldung; Browser-Test für die Wochenleiste mit allen Arten von Tagen. Sichtprüfung mit `genus-satz-sv` und `genus-satz-es`. Testprofil `jahreDB` (drei Jahre, beide Sprachen) für die Durchsicht der Statistiken.
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.141.0
**„Behalten“ im Sprach-Tab ohne Textwand: das Urteil als Zeile neben der Zahl, die Wochen seit Beginn zum Antippen, darunter eine Tabelle nach Übungsform und Stand mit dem, was der Plan erwartet hätte.**
- **Urteil als Zeile:** „73 % unter dem Ziel von 90 %“, darunter „329 von 450 fälligen Sätzen beim ersten Versuch gewusst.“ Vorher ein Absatz mit Gründen („Oft fallen wenige Sätze immer wieder …“, „Galt eine richtige Antwort als falsch …“), der bei jedem Wert fast gleich lautete. Die Gründe stehen jetzt als Zahlen in der Tabelle. Geblieben ist nur „Ein längeres Tagwerk würde dich nicht überfordern.“, wenn du deutlich darüber liegst.
- **Tabelle:** frei übersetzt gegen Lücke und Wortkästchen, gefestigt gegen im Aufbau, je fällig, gewusst und **erwartet**. „Erwartet“ ist die mittlere Abrufwahrscheinlichkeit, die der Plan (FSRS) jedem Satz vor der Wiederholung gab: 90 %, wenn alles pünktlich kommt, weniger bei überfälligen Sätzen. Liegt „gewusst“ weit darunter, passt der Plan zu dieser Übungsform nicht; liegt beides gleich tief, waren die Sätze überfällig. Im Testprofil: frei übersetzt 63 % bei 93 % erwartet, Lücken 87 % bei 86 %. Die Tabelle fehlt, wenn sie nur die Zahl oben wiederholen würde.
- **Neu im Protokoll:** je Tag die Erwartung (Tausendstel, damit die Summen ganz bleiben) und die frei übersetzten Wiederholungen. Gilt ab dem Tag des Updates; solange nicht alle 30 Tage die Felder haben, steht über der Tabelle „Seit“ mit diesem Datum. Ein Tag, der vor dem Update schon Wiederholungen hatte (oder aus dem Backup einer älteren Version kommt), bleibt ohne die Felder, sonst stünde „erwartet“ über einen Teil der Wiederholungen da.
- **Wochen seit Beginn:** Säulen ab der ersten Woche mit Wiederholungen, davor blass wie bei den Lernminuten (vorher vier leere Wochen mit „–“). Ab neun Wochen zum Wischen, die jüngste im Bild, links ragt die vorige halb herein. Antippen zeigt die Woche in der Tabelle, noch einmal zurück zu den 30 Tagen. In jeder Säule ein Strich für „erwartet“, sobald die Woche die Felder hat.
- **Nach Jahren:** Das Protokoll behält 400 Tage, danach bleiben Monatssummen. Die Zahlen zum Behalten gehen jetzt mit in die Monatssummen (`ARCH_KEYS`), vorher fielen sie nach 400 Tagen weg.
- **Begriff „erwartet“** mit Rechenbeispiel (20 pünktliche mit je 90 %, 10 überfällige mit je 70 %: erwartet 83 %).
- **Backup:** geprüft mit einem offenen Tagwerk aus 24.140.0, auf leerem Gerät eingespielt, weitergeübt, wieder exportiert und eingespielt: gleicher Stand, alte Tage unverändert.
- **Tests:** Einheitstests für Tabelle, „Seit“, Wochenwahl, Strich „erwartet“, Wischen, Erfassung mit Erwartung und Übungsform, Tag von vor dem Update, Monatssummen; Browser-Test für Wischen, Woche antippen und zurück, Begriff. Sichtprüfung mit drei neuen Ansichten (`behalten-neu`, `behalten-woche`, `behalten-lang`).
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.140.0
**„Deine Zahlen“ im Themenblatt neu gegliedert: die Zahlen zur Schätzung als Tabelle, die Veränderung als zwei Zeiträume, der Verlauf seit Beginn zum Antippen, der Stand als Balken. Auf Heute stehen nur noch Themen über deinem Schnitt.**
- **Zahlen zur Schätzung als Tabelle:** 95-%-Bereich, dein Schnitt, Wahrscheinlichkeit darüber, letzte 30 Tage und seit Beginn, Begriff links, Zahl rechts. Vorher zwei Sätze in verschiedenen Farben („Wahrscheinlich 6 % bis 23 %; mit 28 % Wahrscheinlichkeit …“, darunter „In den letzten 30 Tagen …“). „Seit“ steht da, sobald es mehr ist als 30 Tage, nach 120 Tagen mit Monat und Jahr.
- **Veränderung:** die vier Wochen davor und die letzten vier untereinander, je „k von n falsch · Quote“, darunter das Urteil mit Pfeil. Vorher ein langer Satz.
- **Verlauf seit Beginn statt zwölf Wochen:** Bei dir waren zwei Drittel des Bilds leer, nach einem Jahr hätte es nur das letzte Quartal gezeigt. Jetzt vom ersten Tag des Themas an, mit denselben Stützstellen wie die Fehlerquote im Sprach-Tab: täglich, wöchentlich, später alle acht Wochen und jedes Quartal (die beiden sind neu, damit es auch nach Jahren bei höchstens 20 Stellen bleibt; ältere Tage zählen über die Wochensummen mit). Rot die Schätzung mit 50-%-Bereich, gestrichelt dein Schnitt, darunter die Aufgaben je Abschnitt als Säulen, die Fehler rot von unten. Antippen und Ziehen zeigt einen Abschnitt („24.–30. Sep“) mit Schätzung, Bereich, Schnitt und „14 von 21 falsch“, wie die Diagramme im Sprach-Tab. Die rohen Wochenquoten als Punkte sind weg: 1 von 3 falsch stand als 33 % weit über allem. Die Achse hat an jeder Zahl „%“ (vorher „50 %“, „25“, „0“).
- **Stand als Balken** in den Farben des Verlaufs „Sätze“: verankert, gefestigt, im Aufbau, noch nicht geübt, die Zahlen darunter, dazu „+2 gefestigt in 30 Tagen“ (vorher „2 mehr als vor 30 Tagen“, ohne zu sagen, wovon; jetzt auch ein Rückgang).
- **Nicht gewusste Sätze:** die Zahl („3×“) rechts neben dem Satz statt hinten an der Übersetzung.
- **Bewegung:** Verlauf und Stand bauen sich einmal von links auf, wenn sie ins Bild kommen; vorher lief das ab, bevor man hinscrollte. Ein Reiterwechsel lässt das Blatt stehen; bisher glitt es bei jedem Tipp auf „Regel“ oder „Deine Zahlen“ von unten neu herein.
- **„Höchste Fehlerquoten“ nicht mehr fest drei:** bis zu drei Themen über deinem Schnitt, dazu jedes klar darüber. Vorher stand auch ein Thema unter dem Schnitt als „höchste“ da, und lagen alle gleich, waren die drei Zufall. Liegt keins darüber, heißt der Abschnitt „Fehlerquoten“, und alle stehen in der Punktzeile. Ebenso oben in „Thema üben“.
- **Tests:** Einheitstests für den Verlauf über Jahre (Schritte bis zum Quartal, jede Aufgabe in genau einem Abschnitt, auch nach dem Verschieben in Wochensummen; letzte Stelle = Schätzung oben), für die Tabelle und die neue Zeilenregel; Browser-Test für Antippen, Einblenden und Reiterwechsel. Sichtprüfung mit vier neuen Ansichten des Themenblatts und dem Testprofil `yearsDB` (zweieinhalb Jahre).
- **Sichtprüfung schneller:** Ein ganzer Durchlauf je Stand dauert gut 4½ statt knapp 10 Minuten, byte-gleiche Bilder. Je Kern ein Bild gleichzeitig (1,55-mal so schnell); statt fest 300 ms je Bild wartet sie, bis Schriften und Bilder stehen, und zwei Frames (ein Drittel der Zeit). Der Zwischenspeicher hängt je Ansicht nur noch an den Hilfen und Testprofilen, die sie nennt: Bisher machte jede neue Hilfe in tools/sicht.js oder jedes neue Testprofil alle Bilder beider Stände ungültig, so kam der Lauf zu diesem Update auf zweimal zehn Minuten. Zwei Ansichten hingen an der Laufzeit (Bonus wartete nicht auf LanguageTool, „Deine Zahlen“ angetippt scrollte je nach Zeit anders); beide warten jetzt auf den Zustand.
- Doku: ARCHITECTURE.md, IDEEN.md, CLAUDE.md.

## 24.139.0
**„Höchste Fehlerquoten“ auf Heute: Die übrigen Themen stehen jetzt als eine Zeile mit Punkten darunter und führen zur ganzen Themenliste. Ein Thema klar über Schnitt fehlt dort nie mehr, und die Streifen haben eine Achse.**
- **Übrige Themen:** Unter den Zeilen steht etwa „9 weitere Themen“ mit der Spanne ihrer Schätzungen (3–23 %) und je Thema einem kleinen Punkt, auf derselben Skala und mit demselben Schnitt wie die Streifen darüber. So sieht man auf einen Blick, ob die oberen weit vorn liegen oder dicht bei den anderen. Antippen öffnet im Fortschritt den Reiter der Sprache bei „Themen“: alle Themen mit Bereich und Pfeilen, die Fehlerquote im Verlauf, darunter „Wie du Fehler machst“ (Übungsart, Wortart, Sätze).
- **Klar über Schnitt immer oben:** Die Zeilen kamen nach der Schätzung allein. Ein Thema mit vielen Aufgaben kann klar über dem Schnitt liegen und trotzdem niedriger geschätzt sein als eins mit wenigen (im Test: Konditional, 16 von 40 falsch, 39 %, klar darüber; Verben mit Präposition, 10 von 24, 40 %, noch nicht). Dann stand es auf Platz 4 und fehlte, obwohl sich „Als Nächstes“ und die Leiter danach richten. Jetzt steht jedes Thema klar über Schnitt mit oben, in „Thema üben“ ebenso.
- **Achse** unter den Streifen wie in der Themenliste: Die Skala reicht bis 50, 75 oder 100 %, und ohne Achse war nicht zu sehen, bis wohin.
- **Bewusst nicht auf Heute:** Pfeile, die Fehlerquote im Verlauf, Übungsart und Wortart; alles einen Tipp weiter. Noten der Varianten in IDEEN.md.
- **Tests:** Einheitstest für Heute neu (Platz 4, übrige Themen, Skala, Achse, Einzahl), zwei Browser-Tests (Streifen, Punkte und Achse gleich breit, Schnitt an derselben Stelle, Weg zur Themenliste; klares Thema auf Platz 4, auch in „Thema üben“). Sichtprüfung mit drei neuen Ansichten (`heute-fehlerquoten-lang`, `heute-fehlerquoten-klar`, `heute-alle-fehlerquoten`) und dem Testprofil `klar4DB`.
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.138.0
**Deine Screenshots vom 12.12.: zwei richtige Antworten galten als falsch, in vier weiteren nannte die Rückmeldung richtige Wörter als Fehler. Dazu genauere Rückmeldungen: das Adjektiv nach är mit en/ett, zwei Stellen beim Namen, ein Wort zu viel mit seiner Bedeutung.**
- **Gelten jetzt:** „Jag är glad att vi äntligen har talat ut“ (tala ut wie prata ut, auch talade ut); „Utställningen är öppen tills slutet av mars“ (tills geht als Präposition vor Zeitangaben, umgangssprachlicher als till, Språkrådet), in der Lücke auch tills und fram till; bergsjöar neben fjällsjöar; „en sådan kall vinter“ neben „en så kall vinter“; deras neben hennes für „ihrer langen Verhandlungserfahrung“ (der Satz sagt nicht, wessen).
- **„Området dit de flyttade är känd för sina bergsjöar“:** Die Lösung zeigte „Trakten … känd … fjällsjöar“ und nannte området und bergsjöar falsch, beide richtig. Falsch war nur känd: Bei gleich vielen gleichen Wörtern nimmt die Lösung jetzt die Fassung, in der deine übrigen Wörter nur eine andere Form sind („Området … känt …“). Dazu neu: „„området“ ist ein ett-Wort: området … är känt.“ und umgekehrt „„trakten“ ist ein en-Wort: trakten … är känd.“ für ein Adjektiv nach är, var, blir, wenn das Nomen am Satzanfang ein belegtes Genus hat, das zur Lösung passt (sonst ist es nicht das Subjekt, und es kommt keine Zeile).
- **„Sedan jag bor här … en sådan kall vinter“:** zu Recht falsch (sedan nennt einen Zeitpunkt: sedan jag flyttade hit), aber die Rückmeldung sagte nur „Der Unterschied liegt woanders“. Jetzt „Nur eine Stelle ist anders: „bor här“ statt „flyttade hit“.“ Zwei Stellen nennt sie seit dieser Version beide („Zwei Stellen sind anders: … und …“), ab drei bleibt es bei „woanders“. Die Erklärung des Satzes sagt jetzt auch „seit ich hier wohne = sedan jag flyttade hit“. Und „har“ in der Lösung war gelb, als fehlte ein Akzent: Die Markierung hatte es deinem „här“ zugeordnet. Jetzt gehen gleiche Wörter vor solchen, die nur ohne Akzente gleich sind.
- **„talats ut“:** verglichen mit pratat („Die Grammatik passt, nur ein Wort ist anders“), jetzt mit talat: „„talat“ (gesprochen) statt „talats“.“ Eine falsche Form an richtiger Stelle zählt in den Themen, die nur die Stellung prüfen (Wortstellung im Nebensatz, Inversion), nicht mehr als Fehler des Themas.
- **„emellertid“ für „inzwischen“:** „Nur „emellertid“ ist zu viel“ klang, als wäre nichts zu übersetzen. Jetzt „Nur „emellertid“ (jedoch, allerdings) ist zu viel.“: Ein Wort zu viel steht mit seiner Bedeutung aus dem Wörterbuch da.
- **profitieren:** Die Lösung zeigte utnyttja, die Erklärung nannte nur dra nytta av und ha nytta av. Jetzt „Auch: ha nytta av, utnyttja. ihrer = hennes oder deras.“
- **„Nur Wörter sind anders“** heißt jetzt „Nur zwei Wörter sind anders“, ab drei „einige …, etwa“.
- **Test, der am Datum hing:** „Vorschau: ein Satz auf der obersten Sprosse …“ (leiter.test.js) schlug heute fehl. Die Vorschau würfelt mit dem Tag als Startwert, und neue Sätze, die am ersten Tag schiefgehen, kommen am zweiten wieder; je nach Tag rundete „morgen“ auf 2 statt 1. Der Test läuft jetzt ohne neue Sätze und hängt nicht mehr am Tag (geprüft mit festgesetztem Datum an acht Tagen zwischen 10.12.2026 und 30.6.2027; der alte Test fiel am 11., 12. und 13.12. durch).
- **Wörterbuch:** bergsjö, trakt, sådan, emellertid; tills auch als Präposition.
- **Tests:** 3 neue Fälle zu den Screenshots, Grenzen der en/ett-Zeile (Mannen sa att huset är stort: keine Zeile), zwei Stellen. Falsche Antworten seit 24.134.0 prüft die App nach dem Update neu (Reparatur, 30 Tage); talat ut und tills gelten dann rückwirkend.
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.137.3
**Vorab-Prüfung für die neuen Sätze, die die Leiter als Nächstes bringt: je 50 in beiden Sprachen. 222 Alternativen neu, zwei kleine Lücken in der Regel für die Wortstellung geschlossen.**
- **Spanisch:** 50 neue Sätze in der Reihenfolge, in der sie kommen; 207 Fassungen, 129 galten als falsch. 2 davon deckt jetzt die Regel (unten), die übrigen 127 sind richtig und jetzt Alternativen. 8 lagen nur an der Wortstellung, meist ein Adverb in der Mitte (Mi hijo enseguida se pone celoso, era solo una broma).
- **Schwedisch:** 50 neue Sätze; 189 Fassungen, 95 galten als falsch, alle richtig und jetzt Alternativen. 5 nur Wortstellung (Vi bodde i tre år på Gotland, Barnen har själva städat).
- **Wortstellung im Spanischen:** desde que leitet jetzt auch einen Nebensatz ein („Desde que es famoso, se ha vuelto insoportable.“ auch als „Se ha vuelto insoportable desde que es famoso.“). Nach einem Begleiter (el, un, del …) ist ein Wort ein Nomen, auch wenn es wie ein Verb aussieht: „Con el cierre de la fábrica, …“ wurde nicht umgestellt, weil cierre auch eine Form von cerrar ist.
- **Erzeugte Fassungen** gelesen (rund 430 neue), 4 mit „nicht:“ ausgeschlossen (doppeltes längre, Quisiese saber als höfliche Bitte). Drei Kombinationen verloren das ¿ der Frage; sie stehen jetzt richtig als Alternativen.
- **Wörterbuch:** 37 neue Einträge (medge, lyckas, skjutsa, tvärtemot, biosalong, enterarse, embarazarse, sin cesar, paseo marítimo …); betalt als eigenes Wort, damit betala in Gruppe 1 bleibt.
- **Tests:** 2 weitere Fälle zur Wortstellung. Der Browser-Test „Nomen tauschen“ schlug in der CI unter Firefox fehl (Lauf #183 zu 24.137.2): Er schloss das Wörterbuch mit einem Tipp in die Mitte des Bildschirms, und bei einem zufällig gewählten Nomen mit zwei langen Beispielsätzen reicht das Blatt bis dorthin. Jetzt tippt er oben ins Abgedunkelte und prüft, dass das Blatt zu ist. Ein Fehler der App war es nicht; mit kleinerem Fenster ließ er sich in Chromium nachstellen (2 von 6 Läufen), danach 6 von 6 grün.
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.137.2
**Vorab-Prüfung für alle übrigen geübten Sätze beider Sprachen. 188 Alternativen neu, die Regel für die Wortstellung im Spanischen etwas weiter.**
- **Spanisch:** die 39 übrigen geübten Sätze und die 10, die gerade ruhen; 165 Fassungen, 86 galten als falsch, 85 davon richtig. Nicht aufgenommen: „¿Alguna vez comiste paella?“ (der Satz übt das Perfecto). Bei Redewendungen nur Fassungen mit einer Redewendung (nicht „costó una fortuna“).
- **Schwedisch:** die 56 übrigen geübten Sätze, fällig bis Ende Januar; 198 Fassungen, 103 als falsch, 102 davon richtig. Nicht aufgenommen: „Jag kan komma lite senare“ (heißt auch „ich kann später kommen“).
- **Wortstellung im Spanischen:** Ein Nebensatz hinten nach einem Komma kommt jetzt auch nach vorn („Llegó a ser ministro, aunque venía de una familia humilde.“ auch als „Aunque venía de una familia humilde, llegó a ser ministro.“), wenn vor dem Komma ein Verb steht; ebenso mañana am Satzende („Mañana te lo daré.“). Nicht nach einem Infinitiv („Sería mejor ir mañana“: mañana gehört zu ir) und nicht nach ojalá. „nada“ vor antes de gehört zum Hauptsatz (Fehler gefunden in „Nada antes de leerlo, …“).
- **Abkürzungen:** kl., t.ex., bl.a. und ähnliche beenden keinen Satz mehr; erzeugte Fassungen schrieben bis jetzt „kl. Nio“.
- **Erzeugte Fassungen** gelesen (rund 450 neue), 5 mit „nicht:“ ausgeschlossen (men han ändå följer med im Hauptsatz, doppeltes nog).
- **Wörterbuch:** 28 neue Einträge (currar, montón, receloso, regn, huvudsäte, sticka …).
- **Tests:** 7 weitere Fälle zur Wortstellung.
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.137.1
**Vorab-Prüfung Schwedisch: alle 84 Sätze, die in den nächsten 14 Tagen frei übersetzt fällig sind. 203 Alternativen neu.**
- **Verfahren** wie im Spanischen: je Satz nur aus dem Deutschen bis zu sechs natürliche Übersetzungen, zusammen 386, mit derselben Prüfung wie beim Üben gewertet.
- **215 galten als falsch, 203 davon sind richtig** und jetzt Alternativen. Nicht aufgenommen, weil der Satz genau das übt oder es falsch ist: „Det var verkligen lustigt!“ (lustig heißt schwedisch seltsam, das Thema falsche Freunde), Umschreibungen statt der Redewendung (Det angår inte mig für „inte mitt bord“, Oroa dig inte für „ingen fara“, Det är väl ingen katastrof), „skjuta fram“ und „flytta fram“ (heißt oft auch vorverlegen), „Knappt hade jag kommit hem innan …“ (die Wendung ist knappt … förrän), „Du borde ringt mig“ (ohne ha nur gesprochen), „Jag frågar mig om“ (deutsche Wendung).
- **Woran es lag:** 16 nur an der Wortstellung, meist eine Angabe vorn mit Verb an zweiter Stelle (I två år har jag bott i Stockholm, Om tio minuter går tåget). Der Rest: andere Wörter und Wendungen (nyss, jättekul, klubbades igenom, vid det här laget, inte undra på), Perfekt statt Präteritum und umgekehrt, kleine Ergänzungen (nu, redan nu, hemma hos).
- **Erzeugte Fassungen** gelesen (rund 260 neue Kombinationen); 2 mit „nicht:“ ausgeschlossen (allra mest av allt; ni und du im selben Satz).
- **Wörterbuch:** 30 neue Einträge für Wörter der Alternativen (nyss, jämt, friår, näthat, brorsa, huvudvärk, undergång …); gnälla und råda richtig gebeugt (gnäller, rådde).
- Doku: IDEEN.md.

## 24.137.0
**Wortstellung im Spanischen: Nebensatz und Zeitangabe dürfen vorn oder hinten stehen.** „Si no lloviera, saldríamos a pasear.“ gilt jetzt auch als „Saldríamos a pasear si no lloviera.“, „Después del accidente se quedó ciego.“ auch als „Se quedó ciego después del accidente.“, für jede Fassung eines Satzes, auch für Alternativen und ihre Kombinationen. Auf deine Wahl vom 10.12. („Regel“) nach der Vorab-Prüfung.
- **Was umgestellt wird:** Nebensätze mit si, cuando, aunque, mientras, en cuanto, hasta que, antes/después de que, ya que, siempre que, cada vez que, por mucho/más que, al mit Infinitiv (al ver la nieve); Zeitangaben und Angaben mit Präposition vorn (con los años, en el examen, el invierno pasado, de repente) und Zeitangaben hinten (después del accidente, a los treinta años, ayer).
- **Was nicht umgestellt wird,** weil es dann falsch oder mehrdeutig wäre: indirekte Frage (No sé si viene), Hervorhebung (Fue entonces cuando …), de vez en cuando, como si, en mi vida, sin embargo und ähnliche Wörter vorn, Fragen und Ausrufe, Sätze mit y oder pero (La semana pasada perdí el pasaporte y esta mañana lo encontré: die Zeitangabe gilt nur für den ersten Teil) oder mit einem Nebensatz im übrigen Teil (… la presentación que preparó la semana pasada).
- **Wirkung:** rund 870 Fassungen mehr in 140 Sätzen; alle 482 aus Zielsätzen und eigenen Alternativen gelesen, dazu die knapp 400 aus Kombinationen. Mit dem Stand vor 24.136.1 hätte die Regel allein 17 der 158 falschen Wertungen der Vorab-Prüfung vermieden, 17 der 31, die nur an der Wortstellung lagen. Offen bleiben Adverbien in der Mitte (No he tenido tiempo todavía, de repente, con gusto) und Angaben mit por; die stehen weiter als Alternativen.
- **Nur Spanisch:** Im Schwedischen ändert sich dabei die Stellung von Verb und Subjekt (Inversion), das wäre eine eigene Regel.
- **Tests:** 15 Umstellungen, 13 Fälle ohne, 9 Grenzfälle (y, pero, Nebensatz im Rest, Dauer davor, zweite Zeitangabe), Prüfung beim Übersetzen samt Kombination; Lückenfüllungen unverändert.
- Doku: ARCHITECTURE.md, CONTENT.md, IDEEN.md, CLAUDE.md.

## 24.136.1
**Vorab-Prüfung, erster Durchgang: alle spanischen Sätze, die in den nächsten 14 Tagen frei übersetzt fällig sind. 154 Alternativen neu.**
- **Verfahren** wie bei der Probe in 24.135.1: Für die übrigen 60 der 75 Sätze (15 hatte die Probe schon) habe ich nur aus dem Deutschen drei bis sechs natürliche Übersetzungen geschrieben, zusammen 292, und mit derselben Prüfung wie beim Üben gewertet.
- **158 galten als falsch, 154 davon sind richtig** und jetzt Alternativen. Nicht aufgenommen: volverse statt ponerse bei einer plötzlichen Änderung (der Himmel, der Hund; darum geht es im Thema), Präsens statt höflichem Konditional (¿Te importa …?) und me invitaran statt me hubieran invitado.
- **Woran es lag:** 31 nur an der Wortstellung: Nebensatz vor oder nach dem Hauptsatz (Saldríamos a pasear si no lloviera) 11, Angabe vorn oder hinten (Se quedó ciego después del accidente) 9, Stellung von Adverbien (todavía, de repente, al final) 11. Der Rest: andere Wörter und Wendungen (testarudo, echar una mano, salta a la vista, reventado), Perfecto statt Indefinido und umgekehrt, kleine Ergänzungen (se abrigue bien, cajas de cartón).
- **Erzeugte Fassungen** gelesen (332 neue Kombinationen); 10 unsinnige mit „nicht:“ ausgeschlossen (el salón … la cual, zweimal de repente, la prueba fue facilísimo).
- **Wörterbuch:** 19 neue Einträge für Wörter der Alternativen (testarudo, sonrojarse, ruborizarse, peli, reventado …).
- Doku: IDEEN.md.

## 24.136.0
**Nachschlagen mit Zusammenhang: Das Fenster zeigt zuerst, was ein Wort an dieser Stelle heißt, und erkennt feste Wendungen an den Nachbarwörtern.** Auf deine Frage vom 10.12., ob das Problem nicht ist, dass die App nur ein Wort ansieht (patrona allein heißt nicht Skipperin). Ja: Ein Eintrag gilt für alle Stellen der App, und welche Bedeutung gemeint ist, steht im Satz.
- **Wendung:** Steht das Wort in einer festen Wendung aus dem Wörterbuch, steht sie oben: „Wendung: helt enkelt = einfach, schlicht“, auch vom zweiten Wort aus, auch gebeugt (se levanta = steht auf, i natt → mitt i natten), nie über Satzzeichen hinweg. Die längste Wendung gewinnt, bei gleicher Länge die genaue Form vor der gebeugten (sonst wäre „i morse“ zu „i morgon“ geworden). Rund 190 Wendungen neu, jetzt 598 schwedische und 742 spanische.
- **Hier:** Was eine Wendung nicht erfasst, steht je Postkarte, Lesetext und Teil einer Reihe in `data/hier.js`: patrona auf der Karte aus Tarifa = Skipperin, levante = Ostwind, „Hans Holmér“ = Vorname (hans sonst sein), Cuenca = die Stadt, „vargar river får“ = Schafe, „Östersjöns kalla vatten“ = kalt. 218 Bedeutungen an 100 Orten (30 Postkarten, 70 Lesetexte und Teile). Großgeschrieben gilt nur für das großgeschriebene Wort.
- **Darunter „Im Wörterbuch“** der Eintrag für alle Stellen wie bisher. Die Lücken im Lesetext nehmen als Hinweis ebenfalls die Bedeutung hier.
- **Durchsicht:** alle Postkarten, Lesetexte und Reihen beider Sprachen Wort für Wort im Zusammenhang (`tools/wortbedeutung.js`). Einträge, die eine seltene Bedeutung zuerst nannten, nennen jetzt die häufige zuerst: vela = Kerze, casco = Helm, entrada = Eingang, suelo = Boden, medio = halb, än = als, låter = klingt, rätt = richtig, händer = passiert, lag = Gesetz; neu unter anderem ve (sieht, nicht nur „geh!“), dura (dauert), vivir, levanta, duras (hart). Rund 180 Einträge geändert, 60 neu.
- **Schwedische Anführungszeichen:** ”Det und »Hej» lassen sich jetzt nachschlagen; bis 24.135 gehörte das Zeichen zum Wort.
- **Tests:** patrona an drei Stellen, Regeln der Wendungen, „Hier“ vor dem Eintrag, jede Zeile in hier.js (Ort und Wort gibt es), Großschreibung, kein Semikolon in Klammern (was nur die erste Bedeutung zeigt, Verbformen und Hinweise, schnitt sonst mitten in der Klammer ab: „Vasa (Kriegsschiff von 1628“; 20 Einträge berichtigt); im Browser das Fenster im Lesetext. Sichtprüfung: `lesen-wort-hier`, `lesen-wendung`.
- Doku: ARCHITECTURE.md, CONTENT.md, IDEEN.md, CLAUDE.md.

## 24.135.1
**Wörterbuch der Postkarten: jedes Wort nachschlagbar und mit der Bedeutung, die die Karte meint. Dazu 33 Alternativen für die spanischen Sätze, die als Nächstes fällig sind.**
- **Deine Meldung:** „viento helado“ zeigte helado als Speiseeis, „patrona de barco“ als Schutzheilige. Jetzt: helado = Eis; als Adjektiv eisig, eiskalt; patrona = Skipperin, Kapitänin eines kleinen Schiffs, auch Chefin, Schutzheilige.
- **Durchsicht aller Postkarten** (34 Karten und die Festkarten, Wort für Wort im Zusammenhang): Rund 50 Bedeutungen passten im Zusammenhang nicht, darunter cubierta (bedeckt statt Deck), levante (heben statt Ostwind), sobre (über statt Briefumschlag), velas (Kerzen statt Segel), este (dieser statt Osten), cara (teuer statt Gesicht), cometas (begehen statt Drachen), alta (hoch statt Entlassung), Ordenando (befehlen statt aufräumen), enseñé (lehren statt zeigen), solo (nur statt allein); Schwedisch tyska (deutsche statt Deutsch), vår (unser statt Frühling), mitt i (mitten in), tomt und tomten (Grundstück, Weihnachtsmann), högt (laut), märkt (beschriftet). Über 300 Wörter der Karten fehlten ganz (vinden, kortet, flickan, otoño, bahía, timón …); sie stehen jetzt drin, Orte und Namen mit einer kurzen Erklärung.
- **Test:** Jedes Wort der Postkarten ist nachschlagbar, wie schon bei Satzbank, Lesetexten und Reihen; dazu ein Test für 20 Bedeutungen im Zusammenhang.
- **Alternativen:** Probe für die Vorab-Prüfung auf falsch gewertete Antworten (IDEEN.md): Für die 15 spanischen Sätze, die in den nächsten Tagen frei übersetzt fällig sind, habe ich nur aus dem Deutschen 78 natürliche Übersetzungen geschrieben und mit der Prüfung der App gewertet. 33 galten als falsch, 31 davon sind richtig (etwa „Serían alrededor de las diez cuando llegó“, „Tras la discusión enmudeció el resto de la noche“, „Con la edad uno se vuelve más cuidadoso“, „Te habría recogido en la estación si me hubieras avisado“). Alle 33 sind jetzt Alternativen, dazu 9 Ausschlüsse für erzeugte Fassungen, die nicht stimmen (das Adverb fuera wurde zu „fuese“, doppeltes „más o menos“). Neue Wörter darin (recoger, callarse, enmudecer, velada …) stehen im Wörterbuch.
- Doku: IDEEN.md (Probe und Plan), CONTENT.md, POSTKARTEN.md, CLAUDE.md.

## 24.135.0
**Wenn das Niveau zu hoch ist: Zu schwere Sätze ruhen, jeden Tag kommt mindestens ein neuer Satz, das Niveau gilt je Sprache, und „Heute“ schlägt ein anderes vor, wenn die Leiter es zeigt.** Auf deine Frage vom 10.12., ob das jetzt geregelt ist. Bis 24.134 nur zum Teil: Die Leiter senkt neue Sätze nur am ersten Kontakt, und bei Überforderung gab es den kaum (Rückstand, Bremse, keine neuen Sätze); zu schwere Sätze blieben in den Wiederholungen.
- **Ruhen:** Ein Satz, der bei Wiederholungen mindestens zweimal nicht saß, noch nicht gefestigt ist und über der Stufe liegt, auf der neue Sätze seines Themas inzwischen kommen, kommt vorerst nicht mehr dran: nicht im Tagwerk, nicht in der kurzen Runde, nicht bei „Thema üben“, nicht in der Vorschau. Kommen neue Sätze des Themas wieder auf seiner Stufe (oder hat das Thema keine neuen mehr), wacht er auf und beginnt neu mit Lücken, am selben Tag. Sein erster freier Versuch danach zählt nicht als erster (`ff`).
- **Mit deinem Backup:** 10 spanische Sätze ruhen (reflexivo 5, cambio 4, kollok 1, alle B2), kein schwedischer: In Inversion kommen neue Sätze schon wieder auf B2, weil darunter keine mehr offen sind. Das spanische Tagwerk hat dann 11 statt 15 Wiederholungen bei 5 neuen Sätzen. Beim ersten Start steht einmal „10 schwere Sätze ruhen, bis neue Sätze ihres Themas wieder auf ihrer Stufe kommen.“
- **Wo du es siehst:** im Themenblatt unter „Stand“ („2 Sätze auf B2 ruhen, bis neue wieder auf B2 kommen.“), unter „Wie du Fehler machst“ im Reiter „Sätze“ mit „· ruht“, und unter „Behalten“.
- **Mindestens ein neuer Satz am Tag**, auch bei großem Rückstand (bis 24.134 bei zwölf wartenden keiner mehr). Ohne neue Sätze stand die Leiter still, und ein Rückstand aus zu schweren Sätzen hielt sich selbst fest. Kostet im eingeschwungenen Zustand rund sechs Plätze im Tagwerk.
- **Niveau je Sprache:** in den Einstellungen eine Wahl für Schwedisch und eine für Spanisch. Beim ersten Wechsel behält die andere Sprache das bisherige gemeinsame Niveau. Zielsprache der Aufgabe, Lesereihen, Lesetexte, Nachschub und der Start der Leiter folgen der Sprache der Aufgabe.
- **Ein Wechsel lässt jedes Thema auf seiner Stufe** (bis 24.134 verschob er alle Themen mit). Das Niveau ist damit der Start für Themen ohne Messung und die Sprache der Oberfläche; die Leiter je Thema ist die Messung. Sonst senkte der Vorschlag doppelt: Er kommt erst, wenn die Leiter schon tiefer steht.
- **Vorschlag auf „Heute“:** Steht die Leiter einer Sprache im Mittel ihrer Themen deutlich unter oder über dem Start des Niveaus, an 14 Übungstagen in Folge, steht dort zum Beispiel „Spanisch: In 12 von 17 Themen kommen neue Sätze inzwischen auf B1 oder A2. Mit „Mittel“ stehen die Aufgaben auf Deutsch, und neue Themen beginnen auf B1. Jedes Thema bleibt auf seiner Stufe.“ mit „Auf „Mittel“ wechseln“ und „Nein“ (dann vier Wochen Ruhe). Grenzen aus einer Simulation (`tools/niveauvorschlag.js`, RESEARCH.md): Fortgeschritten senken ab einer Sprosse im Mittel, Mittel senken ab einer halben, Mittel heben ab drei Vierteln, Grundlagen heben ab einer. Wenn das Niveau passt, kam der Vorschlag in 0 bis 1 % der Läufe; bei B2 zur Hälfte falsch immer, im Median nach 24 bis 37 Tagen. Mit deinem Backup heute: Schwedisch −0,08, Spanisch −0,18, also kein Vorschlag; die Leiter läuft erst seit gestern.
- **„Behalten“ urteilt mit der Wahrscheinlichkeit:** „darunter“ und „darüber“, sobald es mit 95 % stimmt (Beta-Verteilung gegen 90 %), „deutlich“ unter 80 und über 95 %. Bis 24.134 stand bei 81 % aus 368 Wiederholungen (dein Schwedisch) „Du liegst im Plan“. Statt „Ein kürzeres Tagwerk hilft“ steht jetzt, woran es meist liegt: Am Umfang kaum (FSRS plant jeden Satz auf 90 %), oft an wenigen Sätzen, die immer wieder fallen (die über deinem Stand ruhen), und an falsch gewerteten Antworten („Meine ist auch richtig“). Darüber: „Ein längeres Tagwerk würde dich nicht überfordern. Schwerere Sätze kommen je Thema von selbst.“, auf jedem Niveau.
- **Speicher:** am Satz `rest` (seit wann er ruht) und `rw` (nach dem Ruhen neu begonnen), `settings.nivL` (Niveau je Sprache), `nivS` (Vorschlag: Richtung, Übungstage, „Nein“). Ältere Versionen übergehen die Felder; ruhende Sätze wären dort wieder fällig. Geprüft mit deinem Backup in beiden Sprachen: im Stand 24.134.0 angefangen und exportiert, im neuen auf leerem Gerät eingespielt, geübt, exportiert und wieder eingespielt, ohne Unterschied und ohne Fehler.
- **Tests:** Ruhen und Aufwachen, was nicht ruht (eigene Stufe, ein Fehler, gefestigt, keine neuen Sätze, neue schon auf B2), Rundenende, Backup, Anzeigen; mindestens ein neuer Satz; Niveau je Sprache, Wechsel mit gleicher Sprosse, Grenzen des Vorschlags, 14 Übungstage, Karte auf „Heute“ samt „Nein“, Einstellungen; im Browser Wahl je Sprache und die Karte. Sichtprüfung mit sechs neuen Ansichten (Karte auf „Heute“, ruhende Sätze auf „Heute“, Themenblatt und unter „Wie du Fehler machst“, Niveau in den Einstellungen, „Behalten“ bei 81 %).
- Doku: ARCHITECTURE.md, RESEARCH.md, IDEEN.md.

## 24.134.0
**Falsch gewertete Antworten werden nach einem Update nachgeprüft: Gilt eine jetzt, rechnet die App den Satz neu, als wäre sie richtig gewertet worden.** Aus der Analyse vom 10.12. (IDEEN.md), kleiner gefasst nach deiner Rückmeldung.
- **Warum:** Eine falsche Wertung kostet im Mittel 7 bis 8 Wiederholungen im halben Jahr, und FSRS hält den Satz danach dauerhaft für schwer (Schwierigkeit 7,4 statt 2,1). Deine 14 falsch gewerteten Antworten seit dem 6.12. kosten so rund 100 Wiederholungen.
- **Was gespeichert wird:** je Satz ab dem ersten Fehler der letzten 30 Tage der Lernstand davor, die falsche Eingabe und die Wertungen danach. Was älter ist, geht in den Lernstand ein; ohne Fehler im Fenster bleibt nichts. Mit deinem Übungspensum etwa 30 bis 50 KB, die nicht mit den Jahren wachsen.
- **Was nach einem Update passiert:** Beim ersten Start prüft die App jede gespeicherte Eingabe mit derselben Prüfung wie beim Üben, auch nach dem Einspielen eines Backups. Gilt eine, rechnet sie den Satz von dem Stand davor an neu: Abstand, Schwierigkeit, nächster Termin, Zähler am Satz (auch „Bei Wiederholungen nicht gewusst“). Auf „Heute“ steht einmal „1 frühere Antwort gilt nach dem Update als richtig.“
- **Was bleibt:** Tagesverlauf, Fehlerquote und Fehlerprotokoll, Rundenergebnisse, zweite Versuche am selben Tag, erster Kontakt, Leiter und Etappen bleiben, wie sie waren. Die Geschichte zeigt, was damals gewertet wurde.
- **Ab wann:** für falsche Antworten ab diesem Update. Ältere, auch die aus deinen Screenshots, haben keine gespeicherte Eingabe. „Weiß ich nicht“ speichert nichts zum Nachprüfen.
- **Speicher:** am Satz `h0` und `h`, dazu `rjv` (zuletzt geprüft mit Version) und `rj` (je Monat, wie viele danach galten; zeigt, wie oft die Prüfung zu streng war). Geprüft mit deinem Backup: im Stand 24.133.0 ein Tagwerk angefangen und exportiert, im neuen auf leerem Gerät eingespielt, fortgesetzt, exportiert und wieder eingespielt, ohne Unterschied und ohne Fehler.
- **Tests:** Speichern ab dem Fehler, Neuberechnung wie bei richtiger Wertung (Verlauf und Statistik unverändert), Kette aus falsch und richtig, was falsch bleibt, Lücke beim ersten Kontakt mit dem Schritt zur freien Übersetzung, Fenster von 30 Tagen, einmal je Version und nach dem Einspielen, Kacheln. Sichtprüfung mit einer neuen Ansicht (Hinweis auf „Heute“).
- Doku: ARCHITECTURE.md, RESEARCH.md, IDEEN.md.

## 24.133.0
**Neue Sätze passen sich je Thema an: eine Leiter von A2 bis B2, ein Fehler beim ersten Kontakt eine Sprosse tiefer, drei Treffer in Folge eine höher.** Aus der Analyse vom 10.12. (IDEEN.md): Bisher kannte die Auswahl nur Ja oder Nein („klar über Schnitt“: dann Grundlagensätze), und nur bei „Fortgeschritten“.
- **Die Sprossen:** A2, B1 und B2 mit je zwei Lücken, ganz oben B2 mit nur einer Lücke und am nächsten Tag frei übersetzt. Start ist die Sprosse deines Niveaus (Fortgeschritten: B2); Themen, die heute klar über Schnitt liegen, beginnen eine tiefer, wie bisher die Grundlagensätze dort.
- **Warum diese Regel:** Sie stammt aus der Psychophysik (Levitt 1971) und pendelt sich dort ein, wo drei Treffer in Folge die Wahrscheinlichkeit ½ haben: bei etwa 79 % beim ersten Mal richtig, nah an der „wünschenswerten Schwierigkeit“ (Bjork). Sie braucht keine Schwellen und je Thema nur zwei Zahlen. Gezählt wird nur der erste Kontakt, weil die Fehlerquote insgesamt an der Mischung der Übungsformen hängt (RESEARCH.md).
- **Fehlende Stufen:** Viele Themen haben nur wenige B1-Sätze, partikel und pronombres keine. Dann gilt die nächste Stufe, die das Thema an neuen Sätzen noch hat, bei gleichem Abstand die leichtere.
- **Wo du es siehst:** Im Themenblatt unter „Deine Zahlen“, Stand: „Neue Sätze kommen auf B1.“ (oben: „B2, frei übersetzt schon nach einer Lücke“). Die Aufgabe selbst hat kein Niveau-Etikett; das hatte ich vorher falsch beschrieben. In den Einstellungen steht unter dem Niveau, dass sich neue Sätze je Thema anpassen; „Mittel“ heißt jetzt „Sätze der Mittelstufe zuerst“ statt gemischt.
- **Auswahl neuer Sätze** (`pickNew`): erst die Stufe der Sprosse, dann die Nachbarstufen, zwei Stufen daneben erst, wenn nichts anderes da ist. Der Tatoeba-Nachschub zählt Sätze höchstens eine Stufe daneben. `weakTraps` und `levelOrder` entfallen; „klar über Schnitt“ bestimmt nur noch „Als Nächstes“ und den Start der Leiter.
- **Speicher:** `stair[sprache][thema]` (Abstand zur Start-Sprosse, Treffer in Folge), am Satz `c:1` für eine Lücke. Ein anderes Niveau verschiebt alle Themen mit. Geprüft mit deinem Backup: im Stand 24.132.0 ein Tagwerk angefangen und exportiert, im neuen Stand auf leerem Gerät eingespielt, fortgesetzt, neue Sätze gelernt (die Leiter bewegte sich), exportiert und wieder eingespielt, ohne Unterschied und ohne Fehler.
- **Tests:** Start je Niveau und ohne B1, runter und hoch, Sätze anderer Stufen zählen nicht, Grenzen und Niveauwechsel, oberste Sprosse mit einer Lücke bis zum ersten freien Versuch, Auswahl nach der Sprosse, Start klar über Schnitt, Themenblatt und Einstellungen, Vorschau, Backup. Sichtprüfung mit einer neuen Ansicht (Themenblatt eines Satz-Themas).
- Doku: ARCHITECTURE.md, RESEARCH.md, IDEEN.md.

## 24.132.0
**Die erste freie Übersetzung kommt am Tag nach der zweiten richtigen Lücke, nicht erst nach rund zwei Wochen.** Aus der Analyse vom 10.12. (IDEEN.md): Frei übersetzt gingen viele Sätze beim ersten Mal schief, weil FSRS den Abstand nach den Lücken bemaß.
- **Warum der nächste Tag und nicht drei Tage:** Simuliert mit `tools/erstfrei.js` (RESEARCH.md). Je Satz über ein halbes Jahr, bei der mittleren Annahme: nach 11 Tagen beim ersten Mal 62 % richtig, 5,6 Wiederholungen, 0,85 Fehlschläge; nach 3 Tagen 74 %, 6,0 und 0,75; am nächsten Tag 85 %, 5,4 und 0,59. Ein Fehlschlag kostet im Mittel 7 bis 8 Wiederholungen, weil FSRS den Satz danach dauerhaft für schwer hält.
- **Was du merkst:** Nach der zweiten richtigen Lücke steht der Satz morgen als Übersetzung im Tagwerk. In den nächsten zwei Wochen kommen dadurch etwa drei Wiederholungen am Tag dazu. Sätze, deren zweite Lücke vor diesem Update lag, kommen noch zum alten Termin.
- **Nachprüfen:** Der erste freie Versuch wird je Monat und Abstand gezählt (`ff`, unsichtbar). Die Sätze mit altem Termin sind die Vergleichsgruppe; mit deinem Backup in drei bis vier Wochen lässt sich sehen, ob die Simulation stimmt.
- **Vorschau** der Wiederholungen rechnet mit der neuen Regel.
- **IDEEN.md:** Vorschläge nach deiner Rückmeldung überarbeitet: Leiter je Thema (A−) und Reparatur nach falscher Wertung, kleiner gefasst (B+), sind beauftragt; „Prüfen lassen“ verworfen; Niveau je Sprache für dich C+.
- **Speicher:** `fp` am Satz bis zum ersten freien Versuch, `ff` je Sprache und Monat. Geprüft mit deinem Backup: im alten Stand ein Tagwerk angefangen und exportiert, im neuen auf leerem Gerät eingespielt, fortgesetzt, wieder exportiert und eingespielt, ohne Unterschied und ohne Fehler.
- **Tests:** Schritt zur freien Übersetzung, falsche zweite Lücke, Zählung des ersten freien Versuchs (einmal, auch falsch, nicht der zweite Versuch der Runde), ältere Stände, Vorschau, Backup.
- Doku: ARCHITECTURE.md, RESEARCH.md, IDEEN.md.

## 24.131.2
**Screenshots vom 10.12.: Drei richtige Antworten gelten jetzt, ein Mustersatz folgt der Ortografía von 2010. Die Sprachen stehen auf „Heute“ in derselben Reihenfolge wie in „Fortschritt“. Dazu eine Analyse deiner Fehlerquote mit Vorschlägen (IDEEN.md).**
- **Auch richtig:**
  - „Se quedó viuda con treinta“: Das Alter geht mit a los treinta und con treinta, mit und ohne años, auch „a sus treinta años“; dazu „Quedó viuda …“ ohne se und „Enviudó …“. Die Erklärung nennt enviudar und beide Altersangaben. „con las treinta“ bleibt falsch.
  - „Aunque llueva mañana iremos a la excursión“: Für „machen wir den Ausflug“ gelten jetzt neun Hauptsätze (saldremos, iremos de excursión, iremos a la excursión, haremos und hacemos la excursión, vamos a hacer la excursión, vamos und nos vamos de excursión, salimos de excursión), jeder mit sechs Nebensätzen (aunque llueva mañana, aunque mañana llueva, a pesar de que, incluso si llueve, je in beiden Wortstellungen), vorn und hinten: alle 107 Fassungen einzeln, weil die Kombinationen umgestellte Sätze nicht verbinden. „Aunque llueve mañana“ (obwohl es regnet) und „incluso si llueva“ bleiben falsch.
  - „Si me hubiera levantado más temprano habría agarrado el tren“: agarrar (Lateinamerika) und alcanzar (rechtzeitig erreichen, überall) neben coger, pillar und tomar, mit antes, más temprano und más pronto (Spanien), habría und hubiera. Die Erklärung nennt sie; „si me habría“ bleibt falsch.
- **Zu Recht falsch, aber Mustersatz falsch geschrieben:** „No solo no me ayudó, sino que se rio de mí“: rio ist einsilbig und hat nach der Ortografía von 2010 keinen Akzent (vorher „rió“). Die App schrieb sonst schon so (rio, crie); jetzt auch dieser Satz in „Konnektoren“ und das Wörterbuch.
- **Sprachen in einer Reihenfolge:** Der Umschalter auf „Heute“ zeigte Español vor Svenska, „Fortschritt“ mit Reitern, Sprachen und Kalender Schwedisch vor Spanisch. Jetzt überall Schwedisch zuerst.
- **Analyse der Fehlerquote (IDEEN.md, Fahrplan):** mit deinem Backup vom 10.12. gerechnet, Befund und elf bewertete Vorschläge, darunter falsche Wertungen nachträglich korrigieren (A), „Prüfen lassen“ (A−), die erste freie Übersetzung nach höchstens drei Tagen (A−) und die Stufe neuer Sätze je Thema nach deinem ersten Kontakt (A−). Noch nichts davon umgesetzt.
- Neue Alternativen: 123 (davon 103 für den Ausflug), erzeugte Fassungen: 50 neue, alle gelesen; `tools/gleichwertig.js` für die drei Themen, übernommen „a pesar de que“ hinten. Wörterbuch: enviudar (Formen gelesen), agarrar und alcanzar mit „den Zug erwischen“.
- **Tests:** die Antworten aus den Screenshots und Verwandtes, was falsch bleibt, „se rio“ und keine alte Schreibung einsilbiger Formen in Sätzen und Konnektoren, dieselbe Reihenfolge der Sprachen auf „Heute“ und in „Fortschritt“.
- Doku: IDEEN.md.

## 24.131.1
**Screenshots vom 9.12.: Zwei richtige Antworten gelten jetzt, bei zwei weiteren wird nur noch der echte Fehler angestrichen. Drei Korrekturen waren richtig; eine Erklärung nennt jetzt die Zeitform.**
- **Auch richtig:**
  - „Priserna har ökat starkt“: stark = kraftigt oder starkt, mit ökat und stigit. „gått upp starkt“ bleibt falsch, dazu passt nur kraftigt.
  - „La construcción del aeropuerto nuevo costó …“: „aeropuerto nuevo“ neben „nuevo aeropuerto“, mit costó und ha costado.
- **Nur der Fehler angestrichen:**
  - „Ya esperábamos una hora cuando al fin el tren llegó“: „esperábamos una hora“ bleibt falsch (llevábamos … esperando oder hacía una hora que esperábamos). „el tren llegó“ war aber richtig und wurde angestrichen: Das Subjekt vor dem Verb stand nur mit nachgestelltem „por fin“ oder „finalmente“ in den Alternativen. Jetzt gilt das Subjekt vor dem Verb mit por fin, al fin und finalmente an jeder Stelle, ebenso „llegó por fin el tren“; die Lösung zeigt deine Wortstellung.
  - „Ya se lo había explicado tres veces y todavía no lo entiende“: „había“ bleibt falsch (Plusquamperfekt neben dem Präsens entiende). „todavía no lo entiende“ war richtig; statt „„entenderlo“ statt „entiende““ heißt es jetzt „„he“ (habe, Hilfsverb) statt „había““. Neu gelten todavía no lo entiende, aún no lo entiende, no lo entiende todavía und no lo entiende aún.
- **Zu Recht falsch:**
  - „Märkte du att hon klippte sig“: Der Haarschnitt war vor dem Bemerken, darum hade klippt (oder har klippt). Die Erklärung sprach nur von „lägga märke till“; jetzt sagt sie das.
  - „se volvió muy sospechoso“ (sospechoso heißt verdächtig) und „con las treinta“ (años ist männlich) bleiben falsch.
- Neue Alternativen: 18, erzeugte Fassungen: 42 neue, alle gelesen. Aus `tools/gleichwertig.js` übernommen: „no lo entiende aún“.
- **Tests:** die Antworten aus den Screenshots und ihre Varianten, die Lösung mit deiner Wortstellung, „había“ statt „entiende“, die Erklärung zur Zeitform, was falsch bleibt.

## 24.131.0
**Screenshots vom 7.12.: Sechs richtige Antworten gelten jetzt, drei Korrekturen waren richtig und sagen jetzt genauer, warum. Dazu 16 Lückenfüllungen, deren ganzer Satz beim Übersetzen als falsch galt.** Die acht Screenshots vom 5. und 6.12. waren schon behoben (24.129.0, 24.130.1); noch einmal geprüft, alle gelten oder zeigen „ett par“.
- **Auch richtig:**
  - „Hade jag vetat det tidigare skulle jag ha agerat annorlunda“: agerat und handlat jetzt auch mit „skulle ha“ und in der umgestellten Fassung, dazu „vetat om det“. Die Erklärung nennt beide Hauptsätze (hade jag gjort oder skulle jag ha gjort).
  - „Badrummet är uppe, strax bredvid sovrummet“: oben = på övervåningen, uppe oder en trappa upp; gleich neben = precis, strax oder alldeles bredvid; mit ligger und är. Alle 18 Fassungen einzeln, weil die Kombinationen aneinanderstoßende Stellen nicht verbinden.
  - „Si sigues trabajando así, al final vas a ponerte enfermo“: „al final“ vor jeder Wendung, dazu acabarás, terminarás, te pondrás und „Como sigas trabajando así …“ (Spanien). Die Erklärung sagt, dass „am Ende“ schon in acabar steckt.
  - „Si me hubiera levantado más temprano, habría cogido el tren“: „más temprano“ stand nur zusammen mit tomado da. Jetzt mit cogido, tomado und pillado (erwischen, umgangssprachlich in Spanien), mit habría und hubiera.
  - „¿Te molestaría si enciendo la radio?“: encender wie poner, mit „que encendiera“ und „si“, auch mit importaría.
  - „Märkte du att hon har klippt sig?“: Das Schwedische hält die Zeitenfolge nicht streng; gilt der Inhalt noch (die Haare sind kurz), steht nach dem Präteritum auch das Perfekt. „Har du märkt att hon hade klippt sig“ bleibt falsch.
- **Zu Recht falsch, jetzt mit Grund:**
  - „Ya no he tenido tiempo …“: Statt „Nur ein Wort ist anders: „Ya“ statt „Todavía““ heißt es „Aber „ya no“ heißt „nicht mehr“; „noch nicht“ ist todavía no oder aún no.“, umgekehrt ebenso (`esYaNoWhy`). Neu gilt „Todavía no me ha dado tiempo a/de leer tu mensaje“.
  - „Om två veckor börjar jag en ny anställning“: „meine“ fehlt. Statt „Der Unterschied liegt woanders“ jetzt „Nur eine Stelle ist anders: „en ny“ statt „min nya““. Neu gelten „min nya anställning“, „min nya tjänst“, „tillträder jag min nya tjänst“ und „mitt nya jobb“ ohne på.
  - „Ya esperábamos una hora cuando venía el tren“: bleibt falsch (llevábamos … esperando, llegó). Neu gilt „Ya llevábamos una hora esperando …“ und „Ya hacía una hora que esperábamos …“.
- **Rückmeldung:**
  - **Nur etwas zu viel:** „Nur „muy“ ist zu viel.“ statt „Der Unterschied liegt woanders“; fehlen an einer Stelle mehrere Wörter, „Aber „… …“ fehlt.“ (`spotAt` erlaubt eine leere Seite, Text aus `spotSay`, auch am Rundenende). Nachgezählt über alle Sätze mit einem eingefügten Wort: vorher 8 976-mal „woanders“, jetzt keinmal.
  - **Lösung mit dem richtigen geprüften Teil:** Beim Screenshot mit „más temprano“ hieß es „Der knifflige Teil stimmt: „habría cogido““ und zugleich „„cogido“ statt „tomado““. Die Lösung kommt jetzt aus den Fassungen, die den richtigen geprüften Teil deiner Antwort enthalten (`keyAnswers`). Nachgezählt über alle Fassungen mit einer anderen richtigen Lückenfüllung: vorher 277 solche Widersprüche, jetzt keiner. Bei den übrigen Antworten ändert sich die gezeigte Lösung nicht (18 682 erzeugte Fehler gegengeprüft).
  - **Form nur zum Teil erklärt:** Erklärte die Rückmeldung nur „ny“ → „nya“, obwohl auch „en“ statt „min“ dastand, nennt sie jetzt die ganze Stelle.
- **Lücke und Übersetzen stimmen überein (neuer Test):** Was die Lücke annimmt, muss als ganzer Satz auch beim Übersetzen gelten. 16 Fälle: 14 jetzt Alternativen („Hur skrivs det?“, en el cual, al cual, a la cual, con lo cual, en la cual, en donde, „os van a hacer falta“, „se ha vuelto muy desconfiado“, „colegas de trabajo“, „tengo hora con/en el dentista“). Zwei Füllungen aus der Lücke genommen, weil der Satz damit falsch wurde: „Nos olvidamos por completo su cumpleaños“ (ohne de) und „Eran las diez cuando llegó“ (ohne „dürfte etwa“); dafür gilt „Debían de ser las diez cuando llegó“.
- **Bewertet, nicht umgesetzt:** Durchsicht aller Fassungen mit einer anderen richtigen Lückenfüllung (826 abgelehnte Sätze zu lesen, IDEEN.md, B+).
- Neue Alternativen: 75, erzeugte Fassungen: 101 neue, alle gelesen. Wörterbuch: tillträda (Formen wie träda, jetzt in `SV_STRONG`), anställning; Verbformen gelesen.
- **Tests:** alle Fälle der Screenshots, was falsch bleibt samt Grund, die Lösung mit dem geprüften Teil (scheitert mit dem alten Code), „zu viel“ und „fehlt“, Lücke gegen Übersetzen. Sichtprüfung mit zwei neuen Ansichten (zu viel, ya no).
- Doku: ARCHITECTURE.md, CONTENT.md, IDEEN.md.

## 24.130.1
**Screenshots vom 6.12.: „De repente el cielo se puso completamente oscuro“, „Ya salimos“ und „Mi abuela se puso enferma el último invierno“ gelten.**
- **Himmel:** „ganz dunkel“ geht auch mit completamente und totalmente, ebenso „se oscureció por completo/completamente/totalmente“; mit „De pronto“ und nachgestelltem „de repente“ kombiniert.
- **Lücke „Ya ___.“ (Grundform irse):** „salimos“ gilt jetzt. Die Grundform ist ein Hinweis, keine Bedingung; wie schon „había salido“ für irse und „comenzó“ für empezar zählt jede richtige Füllung, die als Satz eine Alternative ist („Ya salimos.“).
- **Durchgesehen: alle Sätze mit „ganz“, „völlig“, „komplett“, „total“.** Dazu „se puso muy pálida“ und „se quedó pálida“, „con una falta muy clara“ und „ante una falta clarísima“, „A tu tío le falta un tornillo“. Im Schwedischen war schon alles da („alldeles tyst“, „ganska trevlig“ für „ganz nett“).
- **Letzten Winter, letztes Jahr:** „el último invierno/verano“ gilt in den vier Sätzen mit einer Jahreszeit; beim Jahr nicht, denn „el último año“ sind die letzten zwölf Monate. „el pasado invierno“, „el pasado año“, „la pasada semana“ gelten überall, auch bei Monat und Wochentagen (norm). Schwedisch: „förra vintern/sommaren“ neben „i vintras/i somras“, „i fjol“ neben „förra året“.
- **Rückmeldung:** Zwei Änderungen mit höchstens einem gleichen Wort dazwischen sind eine Stelle. Statt „Der Unterschied liegt woanders“ heißt es dann etwa „Nur eine Stelle ist anders: „anterior invierno“ statt „invierno pasado“.“
- Erzeugte Fassungen: 28 neue, alle gelesen. Wörterbuch: tornillo. Tests: die Fälle oben, die Lücke mit salimos, el pasado/el último, i fjol, die zusammengefasste Stelle.

## 24.130.0
**Durchsicht der Satzbank: 356 neue Alternativen in 260 Sätzen, dazu 555 erzeugte Fassungen, alle gelesen.** Auf deine Bitte vom 5.12., damit falsche „Falsch“-Wertungen gar nicht erst vorkommen.
- **Gleichwertige Wörter:** Ein neues Werkzeug (`tools/gleichwertig.js`) setzte in jeden Satz Wörter aus festen Klassen ein und listete, was die Prüfung ablehnte: 551 Vorschläge, davon 275 übernommen. Schwedisch etwa därför att, även om, genast/med en gång, troligen/troligtvis, doktor, just, speciellt, dessvärre, talar; Spanisch etwa por ello, al fin, finalmente, todavía/aún, a pesar de que, ya que/puesto que, comenzar, acabar, regresar, de pronto, luego de (Lateinamerika), departamento, carro. Abgelehnt, weil es nicht passt: väldigt für „viel“, endast für das abtönende „bara“ (Kom bara in), bastante für „sehr“ (heißt ziemlich), faktiskt für „wirklich“, prácticamente für „fast“, und alles Gehobene wie närapå.
- **Jeder Satz gelesen:** Alle 1.516 Sätze habe ich gelesen und, wo es sich anbot, aufgeschrieben, was man auf deinem Niveau anders schreiben würde, und es gegen die Prüfung gehalten. Von 262 Fassungen galten 197 schon; 64 der übrigen sind jetzt Alternativen, etwa „Om vi inte skyndar oss missar vi sista bussen“, „Vad handlar filmen om?“, „Affären öppnar klockan nio“, „Han har slutat röka …“, „Me aburro“, „Quedamos a las ocho delante del cine“, „No te enfades, solo era una broma“, „Busco un piso con balcón“. Nicht übernommen: „Me sorprendió que no me invitaran“ für „eingeladen hatten“ (die Zeitenfolge verlangt hubieran invitado).
- **Was das Deutsche offenlässt:** Oma, Opa und Großeltern gelten mütter- wie väterlicherseits (mormor und farmor, morfar und farfar, mor- und farföräldrar), „ihr“ auch mit ustedes (No se preocupen por mí, Les conviene reservar …).
- **Doppelschreibungen** gelten überall: i stället/istället, över huvud taget/överhuvudtaget, en seguida/enseguida und sólo mit Akzent.
- **Fehlerart:** Schwedische Verbformen kommen für den Vergleich „dieselbe Form eines Wortes“ jetzt aus dem Wörterbuch (bis 24.129 nur starke Verben): „talade“ statt „talar“ ist ein Formfehler, kein anderes Wort.
- **Ausgeschlossen:** eine erzeugte Fassung, „Quisiese acompañaros …“ (quisiera als Bitte hat keine Form auf -se).
- **Wörterbuch:** troligtvis, dessvärre, speciellt, fullständigt, avböja, stranda, familjens; doctor, doctora, doctores, ello, frecuentemente, especialmente, deprisa, preocupen. Verbformen von avböja (Gruppe 2) und stranda (ohne Passiv) gelesen.
- **Zweiter Lauf des Werkzeugs** mit den Klassen Großeltern und después de/luego de/tras: 14 weitere. **Kombinationen an angrenzenden Stellen:** ein dritter Fall („Doktorn sa“), wieder je Satz gelöst; die Bewertung in IDEEN.md bleibt.
- **Tests:** Stichproben der neuen Alternativen beider Sprachen, was falsch bleiben muss (väldigt kaffe, Kom endast in, bastante simpática, quisiese, invitaran), Doppelschreibungen, schwedische Verbformen.
- Doku: CLAUDE.md (Werkzeug, offene Lesarten), CONTENT.md, ARCHITECTURE.md, IDEEN.md.

## 24.129.0
**Falsche Korrekturen aus den Screenshots vom 5.12.: vier richtige Antworten gelten, die Lücke zeigt die nächste richtige Füllung und nennt en/ett, die Rückmeldung spricht von der gezeigten Lösung.**
- **Auch richtig:** „Man borde inte dra alla över en kam“ (borde für „sollte“, ebenso in zwei weiteren Sätzen mit „sollte“), „Trots att hon länge har bott i Sverige talar hon knappt svenska“ (talar und das vorgezogene länge standen je einzeln in den Alternativen, aber direkt nebeneinander, und solche Änderungen verbinden die Kombinationen nicht; jetzt fünf Fassungen mit talar), „Se nos olvidó completamente su cumpleaños“ (auch totalmente, del todo, mit „Nos olvidamos … de“), „Si necesitas el carro te lo presto con gusto“ (con gusto ist das wörtlichste „gern“). Wörterbuch: gusto.
- **Lücke, nah an einer anderen richtigen Füllung:** Bei „om en par dagar“ stand „om några dagar“ als Lösung da, obwohl „om ett par dagar“ gilt und nur ein Wort anders ist. Jetzt steht die nächste richtige Füllung in der Lücke und wird vorgelesen, die erste darunter als „Auch richtig“.
- **en oder ett beim Namen:** Ist nur der Artikel vertauscht und belegt das Wörterbuch das Genus des Nomens dahinter, sagt die Rückmeldung „„par“ ist ein ett-Wort: ett par.“, beim Übersetzen und in Lücken; mit Adjektiv dazwischen ebenso (ett stort hus). Vorher erklärte sie nur die Präposition om, die stimmte.
- **Fehlerart gegen die gezeigte Lösung:** Die Einteilung suchte sich die ähnlichste Fassung selbst und fand bei „… länge har bott … talar“ die mit denselben Wörtern in anderer Reihenfolge; Ergebnis: Wortstellung, die Erklärung zur Wortstellung, und „Wortstellung im Nebensatz“ bekam einen Fehler. Beim Übersetzen vergleicht sie jetzt nur mit der Lösung, die dasteht. Nachgerechnet über alle Zielsätze: Fehlt ein Wort, wird es jetzt in 12 483 von 12 499 Fällen genannt (vorher 12 415); sind zwei Wörter vertauscht, heißt es in 11 111 von 11 120 Fällen Wortstellung (vorher 11 059). Dazu trägt bei, dass „i morgon“ und Verwandte getrennt verglichen werden: „invigs i äntligen morgon“ ist ein Stellungsfehler.
- **Andere Wendung ist Wortschatz:** „por las buenas“ statt „sin problema“ galt wegen „por“ als Grammatik, und die Objektpronomen bekamen den Fehler. Ist genau eine Stelle anders (je Seite höchstens drei Wörter) und stehen auf beiden Seiten verschiedene Inhaltswörter, heißt es jetzt „Die Grammatik passt, nur eine Stelle ist anders: …“, und das Thema zählt es nicht. Kauderwelsch und unbekannte Wörter bleiben, was sie waren. Bei einem anderen Wort außerhalb des geprüften Teils fehlt auch die Zeile „Thema:“, wie schon bei „Der knifflige Teil stimmt“.
- **Statt „Der Unterschied liegt woanders“:** Stimmt der geprüfte Teil und ist ohne benannten Fehler genau eine Stelle anders, steht sie da: „Nur ein Wort ist anders: „måste“ statt „ska“.“ Auch am Rundenende.
- **Form desselben Verbs:** „gusto“ steht jetzt als Nomen im Wörterbuch, ist aber auch „ich gefalle“; „Yo gusto el café“ bleibt ein Formfehler. Ein Wort gilt als Form eines Verbs, wenn es unter dessen Formen steht (`verbForms`), nicht schon bei gleichem Anfang (kommun ist keine Form von komma).
- **Bewertet, nicht umgesetzt:** Kombinationen auch an angrenzenden Stellen brächten 561 bis 1158 neue Fassungen zum Lesen (IDEEN.md, C+).
- **Erzeugte Fassungen:** 11 neue, alle gelesen.
- **Tests:** die vier Fälle und ihre Varianten, die Lücke samt Vorlesen und „Weiß ich nicht“, en/ett mit und ohne Beleg, die eine Stelle, die andere Wendung mit Thema, Fehlerart gegen die gezeigte Lösung, Kauderwelsch, gusto, i morgon. Sichtprüfung mit zwei neuen Ansichten (Lücke mit naher Füllung, andere Wendung).
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.128.3
**Schwedisch: „behöver“ gilt für „müssen“ wie „måste“.** Fall aus dem Screenshot vom 4.12. abends.
- **„Wir müssen das Treffen auf nächste Woche verschieben“:** „Vi behöver flytta mötet till nästa vecka“ galt als falsch. Von den 21 schwedischen Sätzen mit „måste“ für „müssen“ nahm nur einer „behöver“ an.
- **Als Regel statt als Fassungen:** Je Satz hätte es 48 zusätzliche Fassungen gebraucht, darunter genau deine, weil die Kombinationen eine Änderung an „måste“ nicht mit einer direkt daneben verbinden. Jetzt gilt zu jeder Fassung mit „måste“ dieselbe mit „behöver“, wenn der deutsche Satz im Präsens „muss“, „musst“, „müssen“ oder „müsst“ sagt; das gilt auch für Sätze von Tatoeba. Nicht bei Vermutungen (Han måste ha tappat mobilen, Det måste vara han), nicht verneint (dafür ist behöver inte schon da) und nicht bei „musste“. Die neuen Fassungen der 22 betroffenen Sätze sind alle gelesen.
- **Rückmeldung:** Ist daneben etwas anderes falsch, zeigt die Lösung „behöver“ so, wie du es getippt hast, und streicht nur den Fehler an.
- **Thema Zukunft & Modalverben:** In den Lücken von „Ich muss jetzt gehen“ und „Ab nächster Woche müssen alle Besucher …“ gilt „behöver“ auch; die Erklärung nennt es.
- **Tests:** dein Fall, Passiv und Inversion, die Lücke, Vermutung, Verneinung und „musste“, Lösung in deinen Wörtern.
- Doku: CONTENT.md, ARCHITECTURE.md.

## 24.128.2
**Rundenende: Ein angetipptes Thema bleibt im Bild, auch wenn darüber eins zuklappt.** Gefunden über den Test, an dem die CI zu 24.128.1 scheiterte.
- **Fehler behoben:** War ein Thema aufgeklappt und du hast eins darunter angetippt, klappte das obere zu, die Seite rutschte um dessen Höhe hoch, und die angetippte Zeile landete über dem oberen Bildrand (im Test bis 77 px darüber). Das Hereinholen schob nur nach unten. Jetzt bleibt die Zeile, wo dein Finger war, dann rückt die Liste darunter ganz ins Bild.
- **Test zum Tagwerk-Ende:** Er verlangte, dass eine lange Liste höchstens 130 px unter dem oberen Rand beginnt. Bei einem zweizeiligen Themennamen („Adjektivendungen & bestimmte Form“, Kopf 68 statt 46 px) beginnt sie bei 138 px, obwohl der Kopf richtig oben steht; daran scheiterte die CI, wenn dieses Thema mit vielen Aufgaben vorn stand. Geprüft wird jetzt der Kopf, und zwar für jedes Thema der Runde. Mit dem alten Code scheiterte der Test so in 12 von 12 Läufen, jetzt in keinem von 16.
- Doku: ARCHITECTURE.md.

## 24.128.1
**CI wieder grün, „planeado“ und „Está claro que“ gelten, die Rückmeldung vergleicht mit der gezeigten Lösung, neue Redewendung „aus dem Ruder laufen“ in beiden Sprachen.** Aus dem Screenshot vom 4.12. und der CI zu 24.128.0.
- **Satzanfang beim Umbauen:** War das Feld nicht fokussiert und wurde alles markiert und überschrieben, fiel die Markierung beim Fokussieren in sich zusammen, und das Getippte landete hinter dem vorgegebenen Anfang („Jag tror att zzz qqq“). Die Schreibmarke rückt jetzt nur ans Ende, wenn nichts markiert ist. Daran scheiterte in der CI der Test zum Tagwerk-Ende in Chromium, je nachdem, ob das Zufallstagwerk eine Umbau-Aufgabe brachte.
- **Test in Firefox:** „Schließen“ im Wörterbuch gezielt antippen. Der Klick traf die Abdeckung hinter dem Fenster, deren Mitte das Fenster verdeckte (Schreibaufgabe; zwei Stellen in der Rückmeldung ebenso).
- **„Es ist offensichtlich, dass das Projekt nicht gut geplant ist“:** Auch richtig sind jetzt planeado (planear = Pläne machen), „Está claro que …“ und „Es claro que …“. „Es aparente que …“ bleibt falsch: aparente heißt scheinbar, im Sinn von „offensichtlich“ ist es eine Lehnbedeutung von engl. apparent. Die Rückmeldung nannte dazu „„planificado“ statt „planeado““; jetzt „Nur ein Wort ist anders: „aparente“ statt „evidente“.“
- **Durchgesehen:** die übrigen Sätze mit „offensichtlich“ und „klar, dass“ in beiden Sprachen. Neu gelten „Det är klart att politikerna …“ und „Es evidente que viene hoy“, „Es obvio que viene hoy“.
- **Fehlerart gegen die richtige Lösung:** Die Einteilung (`mistake`) suchte die ähnlichste Lösung, zählte aber jedes „de“, „la“ oder „a“ der Lösung, auch wenn die Antwort es nur einmal hatte. Lange Fassungen gewannen, und die Rückmeldung verglich mit einer anderen Lösung als der gezeigten: „Der Unterschied liegt woanders“ statt „Aber „completamente“ fehlt“. Jetzt zählen die gemeinsamen Wörter als Mehrfachmenge. Nachgezählt über alle Sätze mit je einem weggelassenen Wort (4207 Fälle): Ein anderes Wort als fehlend genannt wurde vorher 73-mal, jetzt 3-mal.
- **Neue Redewendung „aus dem Ruder laufen“,** je ein B2-Satz: spåra ur (wörtlich: entgleisen; auch gå överstyr, urarta) und irse de las manos (wörtlich: aus den Händen gehen; auch escaparse de las manos). Wörterbuch: spåra, spårade, urarta, överstyr, styr, totalt, planear, escapar, escapó, mano mit Wendungen, completamente, totalmente.
- **Erzeugte Fassungen:** 22 neue, alle gelesen.
- **Tests:** markiertes Feld mit Satzanfang (Umbauen, beide Sprachen), der Fall vom Screenshot samt Rückmeldung, beide Redewendungen, „completamente“ fehlt.
- Doku: IDEEN.md (eigene Übungsart für Redewendungen: bewusst nicht), ARCHITECTURE.md.

## 24.128.0
**Säulen einheitlich wie die Lernminuten: „Wiederholungen und neue Sätze“ und „Behalten je Woche“.** Auf deine Rückmeldung zu 24.127.0.
- **Rundung:** Die Linie der Obergrenze steckte als erstes Element in der Säule und bekam die runden Ecken; Säulen mit Linie waren oben eckig, die anderen rund. Jetzt ist immer das oberste Segment gerundet, die Linie liegt quer über allen Säulen wie der Schnitt bei den Lernminuten.
- **Skala:** Voll ist ein volles Tagwerk, die Obergrenze plus die neuen Sätze der Länge (bei „Normal“ 20 + 6); höher nur, wenn ein Tag mehr hatte. Vorher richtete sie sich nach der höchsten Säule samt Wartenden, gekappt beim Dreifachen der Obergrenze.
- **Wartende** stehen nicht mehr in der Säule (sie kommen an dem Tag nicht dran) und nicht mehr als „+N“ darüber, sondern als Zeile darunter: „Fällig, aber noch nicht dran: heute keine Sätze, am Samstag etwa 80, am Dienstag noch etwa 35.“ Der Tag mit den meisten steht dabei, wenn er zwischen dem ersten und dem letzten liegt. Nicht mehr „über der Obergrenze“: Auch das Viertel je Thema hält Sätze zurück, dann kommen weniger als 20 dran, obwohl welche warten. Die Zeile „+N“ ragte in der CI über die letzte Säule hinaus (Test rot zu 24.127.0).
- **Begriff „Obergrenze“**, antippbar in der Legende („Obergrenze 20 Wiederholungen“): Längen, ein Viertel je Thema, zwei Tage Überfällige, je zwei wartende ein neuer Satz weniger. Ein Test hält die Zahlen im Text an SIZES, pickFrom und newToday.
- **Neu** als schwächerer Ton der Sprachfarbe statt als Umriss. Geplante Säulen nicht blasser (sah im Dunkeln aus wie „neu“); geübt und geplant trennt die gestrichelte Linie, jetzt etwas kräftiger.
- **Antippen** öffnet eine Tageskarte wie bei den Lernminuten: Titel, Datum und „geübt“ oder „geplant, geschätzt“, darunter wiederholt, davon vergessen, neu oder wiederholt, neu, warten.
- **Behalten je Woche:** Säulen ab 0 % statt ab 50 % (73 sah aus wie die Hälfte von 99), Wert über der Säule statt darin, Ziel 90 % als Linie, Wochen mit zu wenig Wiederholungen als leere Bahn mit „–“.
- **Tests:** Skala, Reihenfolge der Segmente, Linie, Rückstand mit Spitze und „keine mehr“, Tageskarte geübt und geplant, Behalten ab 0; im Browser keine Zahl breiter als ihre Säule. Sichtprüfung mit Profil aus acht Wochen Wiederholungen.
- Doku: CLAUDE.md (Säulen wie die Lernminuten), ARCHITECTURE.md, IDEEN.md.

## 24.127.0
**Wiederholungen und neue Sätze: eine Woche zurück und eine voraus.** Statt „Wiederholungen der nächsten Tage“ im Sprach-Tab eine Säulenreihe mit 14 Tagen.
- **Links geübt, rechts geplant,** getrennt durch eine gestrichelte Linie; heute steht links, wenn das Tagwerk erledigt ist, sonst rechts. Gestapelt von unten: wiederholt, davon vergessen (rot, nur links), neu (Umriss), wartet (blass, nur rechts); die Obergrenze gestrichelt, nur rechts und nur, wenn etwas wartet.
- **Neue Sätze jetzt in beiden Hälften:** links aus dem Tageslog, rechts aus der Vorschau, die dafür die neuen Sätze je Tag mitzählt (am ersten Tag genau, danach Erwartungswert). Bremst der Rückstand die neuen Sätze, sieht man es an den Säulen.
- **Zahl über der Säule:** die Sätze des Tages, wiederholt und neu; darüber blass „+N“ die Wartenden.
- **Antippen** zeigt den Tag in Zahlen, etwa „Gestern: 18 Wiederholungen, davon 3 vergessen; 4 neue Sätze“ oder „Freitag: etwa 20 Wiederholungen, 8 warten“; ein zweiter Tipp schließt. Säulen wie bei den Lernminuten.
- **Tests:** beide Hälften, Trennlinie, Obergrenze nur rechts, Zahlen, Text beim Antippen, heute erledigt; im Browser 14 Säulen ohne Überlauf, Antippen ohne Springen der Seite. Sichtprüfung mit zwei neuen Ansichten.
- Doku: ARCHITECTURE.md, IDEEN.md.

## 24.126.1
**„Gerade keine neuen Sätze“ nur, wenn keine mehr da sind; drei spanische Übersetzungen; fehlendes Wort benannt.** Fälle aus den Screenshots vom 3.12. abends.
- **Heute:** „Gerade keine neuen Sätze, neue kommen, sobald du online bist“ stand da, sobald der Rückstand die neuen Sätze bremste (seit 24.110.0: je zwei Wiederholungen, die nicht ins Tagwerk passen, ein neuer weniger), auch mit Hunderten offener Sätze und online; ohne Nachschub hieß es ebenso falsch „Alle Sätze sind eingeführt“. Beides jetzt nur, wenn kein Satz mehr offen ist; beim Rückstand steht nichts da.
- **Auch richtig:** „Tengo sueño“ für „Ich bin müde“ (müde im Sinn von schläfrig), „¿Te molestaría cerrar la ventana?“, „Me di cuenta demasiado tarde de que estaba (iba) en el tren equivocado“ (saß im falschen Zug).
- **Fehlt genau ein Wort und stimmt der geprüfte Teil,** nennt die Rückmeldung es: „Der knifflige Teil stimmt: „Me di cuenta“. Aber „de“ fehlt.“ statt „Der Unterschied liegt woanders“. „darse cuenta que“ ohne de bleibt falsch.
- **Vorschau der nächsten Tage geprüft:** stimmt mit nachgespielten Tagwerken auf weniger als eine Wiederholung überein; Erweiterungen bewertet in IDEEN.md.
- **Test in Firefox:** Lösungszeile und Vorlese-Knopf in einem Schritt messen, nachdem die Rückmeldung steht (CI zu 24.126.0: 3,18 statt höchstens 3 px, gemessen während des Einblendens).
- **Tests:** Hinweis bei Rückstand und bei aufgebrauchten Sätzen, die drei spanischen Fälle, das fehlende „de“.

## 24.126.0
**Feinschliff der Oberfläche: Tinte beim Prüfen, Grafik zur Fehlerquote, Etiketten als Text, flache Auswahl auf „Heute“.** Aus der Durchsicht aller 66 Ansichten vom 3.12. (dunkel, 411 px, „Fortgeschritten“).
- **Tinte beim Prüfen:** Direkt nach dem Prüfen färbt sich Falsches mit seinem Strich rot ein, dann zieht sich die Unterstreichung der Lösung von links nach rechts, auch bei richtig. Einmal, 0,2 s, ohne Bewegungseinstellung wie bisher. Der Strich selbst wird nicht gezogen: Gezeichnet hinge seine Höhe an der Schrift und säße bei Noto Serif womöglich neben der Wortmitte.
- **Geschätzte Fehlerquote:** Ein beschriftetes Beispiel des Balkens (dein Schnitt, Schätzung, wahre Quote zu 50 % und zu 95 % im Bereich) steht vor dem Text; der Text in drei Absätzen statt einem Block, zwei Sätze übernimmt das Bild.
- **Etiketten als eine Zeile Text (Variante A1):** „Geschichte · B2 · 10 Sätze“ bei Lesetexten, Reihen und Fundstück, „Computerstimme“ beim Nachsprechen; „Nur hören“ in der Sprachfarbe. Eine Pille heißt jetzt: antippbar. Der Schalter „Aussprachehilfen“ ist eine eigene Pille und mit 30 px Höhe leichter zu treffen (vorher 24 px).
- **„Heute“ nach dem Tagwerk (Variante B1):** „Weiter üben“, „Weitere neue Sätze“ und „Post von …“ ohne eigenen Rahmen in der Karte, die Zeilen fluchten mit ihrem Text.
- **Themen am Rundenende:** Der Name bricht um, statt neben vielen Punkten abgeschnitten zu werden („Wortstellung im Nebens…“). Die Punkte bleiben, sie zeigen die Reihenfolge von richtig und falsch.
- **Zahlenfelder bei „Fortgeschritten“:** „t.ex. 47“ und „p. ej. 47“ statt „z. B. 47“, der letzte deutsche Rest in der Aufgabe.
- **Tests:** Etiketten sind Text und kein Knopf trägt die Klasse; Themenname ohne Abschneiden; Platzhalter je Niveau und Sprache; Tinte nur in der ersten Ansicht nach dem Prüfen; Grafik und drei Absätze im Begriff.
- Doku: ARCHITECTURE.md (Bewegung, Gestaltungssystem), CLAUDE.md (Pillen nur für Antippbares), IDEEN.md (geprüfte Varianten).

## 24.125.0
**Prüfung im Schwedischen: Perfekt ohne feste Zeitangabe, „under kvällens lopp“, „länge“ im trots att-Satz.** Fälle aus den Screenshots vom 3.12.
- **„Zum Glück hat niemand etwas gemerkt“:** „Som tur var har ingen märkt något“, die wörtliche Übersetzung, galt als falsch, mit der Begründung „„märkte“ statt „märkt““. Bei „Som tur var hade ingen märkt …“ war die Inversion richtig und „märkt“ auch; falsch ist „hade“ (hatte gemerkt). Jetzt gilt har märkt wie märkte, und bei hade heißt es „„har“ (hat, habe) statt „hade““.
- **„Im Laufe des Abends“:** „under kvällens lopp“ gilt wie „under kvällens gång“, in der Lücke und beim Übersetzen; das Wörterbuch kennt es bei kvällens und lopp.
- **Wortkästchen „Obwohl sie schon lange in Schweden wohnt …“:** „trots att hon länge har bott“ galt als falsch. Die Erklärung sprach nur von „pratar hon“ und „knappt“, auch wenn „länge“ der Fehler war; jetzt: „Im trots att-Satz steht „länge“ vor har (länge har bott) oder nach bott, nicht dazwischen.“
- **Durchgesehen: alle 59 schwedischen Sätze,** deren deutscher Satz wie ein Perfekt aussieht und die keine Fassung mit har haben. Ohne feste Zeitangabe gilt jetzt auch das Perfekt, in 9 Sätzen: zwei Fliegen mit einer Klappe (Därmed har vi slagit …), die Gegend, in die sie gezogen sind, alles, worüber wir gestritten haben, die Oma mit dem Tablet, das Öl in der Werkstatt, das Kissen im Hotel, das Angebot, der Umzug wegen der Miete und der Satz vom Screenshot. Mit fester Zeitangabe (gestern, 2019, letztes Jahr, als Kind, wann?) oder im Präteritum erzählt bleibt nur das Präteritum richtig, darunter alle 16 Sätze im Thema Präteritum oder Perfekt.
- **Wortkästchen mit Nebensatz vorn:** Auch der Hauptsatz vorn gilt („Hon pratar knappt svenska trots att …“), in den 5 Sätzen, in denen er fehlte. Im Spanischen nicht: Dort stünde das Pronomen vor seinem Bezugswort (Te lo dejo … si necesitas el coche).
- **Erzeugte Fassungen:** 23 neue, alle gelesen.
- **Tests:** die drei Fälle samt Rückmeldung (bei hade nicht mehr „statt „märkt““), Wortkästchen mit länge an jeder Stelle, Perfekt mit und ohne Zeitangabe, und dauerhaft: jeder schwedische Wortkästchen-Satz mit Nebensatz vorn hat eine Fassung mit Hauptsatz vorn.
- Doku: CONTENT.md (Perfekt ohne Zeitangabe, Hauptsatz vorn), IDEEN.md.

## 24.124.0
**Paket 9: neues Thema „Relativsätze“, je 48 Sätze (16 B1, 32 B2).** Schwedisch: som (als Objekt auch weggelassen), die Präposition am Ende (staden som hon bor i), vars, vilket für einen ganzen Satz, där, dit und då, det som, den som, vad som und vem som, varav, varpå. Spanisch: que, mit Präposition el que oder quien (para la que, con quien), lo que und lo cual, cuyo in der Form des Besessenen (cuya mujer), donde und adonde, el cual nach längeren Präpositionen (según el cual), quien und el que für „wer“.
- **Auch richtig:** jedes andere passende Relativwort (que, en el que, el cual, donde; som mit Präposition am Ende, als Objekt ohne som) und übliche Varianten der Sätze. Alle 322 erzeugten Fassungen gelesen.
- **Typischer Fehler** in 8 schwedischen und 9 spanischen Sätzen: vad statt vilket oder som („Det vad du säger“), vem ringde ohne som; quien statt que, que ohne Präposition („El pueblo que nací“), cuyo nach dem Besitzer („cuya jardín“). Er gilt beim Übersetzen nie und kommt als „Finde den Fehler“, wo er gleich viele Wörter hat (5 und 9 Aufgaben).
- **Themenblatt** mit Tabelle (9 und 8 Zeilen) und Regel, Nachschub von Tatoeba mit eigenen Suchmustern. Bei cuyo kein Hinweis: „Grundform: cuyo“ hätte bei cuyo jardín die Lösung verraten.
- **Wortschatz:** 40 % neue Inhaltswörter (106 und 104 neue Grundformen), im Schnitt 10,2 und 12,1 Wörter; alle Wörter samt Alternativen nachschlagbar.
- **Verbformen:** criar, guiar und fiar nach der Ortografía von 2010 ohne Akzent (crie, crio, criais statt crié, crió, criáis); crié gilt weiter und steht im Wörterbuch als alte Schreibung. Schwedisch: Passiv von stödja jetzt stöds statt „stödjs“, von sprida auch spreds; tiga (teg) und undvika (undvek) als starke Verben, skälla, söka und uppröra in Gruppe 2, misstro in Gruppe 3.
- **Tests:** `tests/unit/relativ.test.js` (Zahl und Niveau, Lücke eindeutig, kein Hinweis mit der Lösung, typischer Fehler, Fehler finden, Alternativen, Wörterbuch), Verbformen (crie, stöds, spreds), der Test zur Mischung der Wiederholungen hängt nicht mehr an der Zahl der Themen; Sichtprüfung „thema-relativ“, „thema-relativ-es“, „luecke-relativ“.
- Doku: CONTENT.md (Lehren aus Paket 9), IDEEN.md (Lagebild, Paket 9 erledigt), ARCHITECTURE.md, CLAUDE.md.

## 24.123.0
**Zielsprache je Niveau: eine Regel, je Stufe ein Satz.** Bisher lief die Grenze bei „Fortgeschritten“ mitten durch die Aufgabe: „Uppslaget i …“ über „Weiß ich nicht“ und „Prüfen“, „Incorrecto“ neben „Meine ist auch richtig“, „Felfritt!“ zwischen „Runde beendet“ und „Alle 10 auf Anhieb richtig“, und bei „Fehler finden“ verwies die schwedische Anweisung auf einen deutschen Knopf („Stämmer meningen: ”Kein Fehler”“).
- **Grundlagen:** Inhalte (Sätze, Texte) und der Gruß in der Zielsprache. Datum und Zuruf am Rundenende jetzt deutsch („Mittwoch, 2. Dezember“, „Fehlerfrei!“).
- **Mittel:** dazu Datum, Serie im Kopf, Zuruf und die Einleitungen der Reihen (wie bisher).
- **Fortgeschritten:** dazu die ganze Aufgabe. Neu in der Zielsprache: Knöpfe (Kontrollera, Vet inte, Fortsätt, Inget fel, Mitt är också rätt, Börja om, Spela upp, Långsamt; Comprobar, No lo sé, Continuar, No hay error, La mía también vale), Pause und Beenden, „Andra försöket“, der Zähler in endlosen Runden, Platzhalter bei den Wortkästchen, Etiketten der Hinweise (Visa grundform, ordagrant, Ver patrón, Forma base), die Norm („como en España“), „Statt …“ beim Verbessern, „Mit … statt …“ und „Beginne mit …“ beim Umbauen, der Hinweis zur Uhrzeit, Knöpfe des Bonus-Satzes, und im Kopf des Rundenendes Titel und Ergebnis („Dagsverket klart“, „Alla 10 rätt på första försöket.“, „Ronda terminada“, „7 de 10 bien a la primera.“). Tipp auf die Anweisung zeigt wie bisher alles deutsch.
- **Immer deutsch:** Erklärungen, Zahlen und Auswertung (auch alles unter dem Kopf des Rundenendes), Namen der Themen, die Leiste unten, Einstellungen.
- **Wörterbuch:** die neuen Wörter (avsluta, ljud, ordning, mellanslag, ordagrant, mönster, dagsverke, omgång; despacio, literal, patrón, expresión, ronda und andere) sind nachschlagbar.
- **Tests:** Knöpfe je Niveau und nach Tipp auf die Anweisung, „Fehler finden“ nennt den Knopf, wie er dasteht, Kopf des Rundenendes und Datum je Niveau, jedes neue Wort nachschlagbar; die Tests zu Hinweisen, Norm und Rundenende auf die neuen Texte angepasst.

## 24.122.0
**Lesetext-Lücken: keine Wörter mehr, die man nicht braucht; richtige Hinweise.** Aus dem Screenshot vom 2.12. („Rechtschreib-Ukas“).
- **Nie als Lücke, auch nicht nachgeschlagen:** der Spottname stavningsukasen, das Ministeramt ecklesiastikministern (gibt es seit 1967 nicht mehr), die finnischen Wörter in „Två mammor“ (äiti, hyvää, yötä) und alle alten Schreibungen. Aus „Från hvad till hen“ kamen hvad, hvem, hvit, lefva und godt bisher als gewöhnliche Lücke mit dem Hinweis „alte Schreibung für leva“: Damit übte man, falsch zu schreiben. Alte Schreibungen erkennt die App am Wörterbuch, auch in künftigen Texten. Nachschlagen geht weiter; nachgeschlagen gemerkt werden sie nicht, und schon Gemerktes kommt nicht mehr dran.
- **Durchgesehen:** alle 783 Lückenwörter, die nur in einer der acht Reihen vorkommen. Fachwörter, die es heute gibt (Totschlag, Untersuchungshaft, Einberufungsbefehl, Bataillon), bleiben: Sie sind seltener, aber echt.
- **Falsche Hinweise behoben:** „droger“ hatte den Hinweis „zog“ (über drog, das auch Präteritum von dra ist), jetzt „Drogen“; „känns“ hatte „kennen“, jetzt „fühlt sich an“. Wo im Wörterbuch ein Etikett vor der Bedeutung steht, war das Etikett der Hinweis: „Mannschaft, auch“ für lagen, „Kamin, Schornstein, im Bergbau“ für chimeneas, „Taube, in der Mine San José“, „Fräulein, in der Schule“, „Wächter, auch“. Jetzt die Bedeutung: „Mannschaft, Gesetz“, „Kamin, Schornstein, Schacht“, „Fräulein, Lehrerin“ und so weiter, an 22 Wörtern. „cambio“ war im Wörterbuch nur „ich ziehe mich um; auch: Wechsel“ und hatte den Hinweis „ändern, wechseln“; jetzt Wechsel, Änderung, Wandel, mit „en cambio = dagegen, hingegen“ und „a cambio = dafür“.
- **Tests:** keine dieser Lücken in allen Texten, jede alte Schreibung im Wörterbuch ausgeschlossen, die Liste ohne Tippfehler, Nachgeschlagenes nicht gemerkt und nicht mehr dran; Hinweise mit Etikett, Grundform als Form, „en cambio“.

## 24.121.0
**Prüfung: richtige Fassungen, Pronomen, eine Rückmeldung statt zwei. Themenblatt ohne Ankündigungen.** Fälle aus den Screenshots vom 2.12.
- **Auch richtig:** „Sería guay verte“ (auch „Estaría guay“, „Sería fantástico“) zu „Es wäre toll, dich zu sehen“; „Sería mejor salir mañana“, „irse“ und „marcharse“ zu „Es wäre besser, morgen zu gehen“ (gehen heißt dort auch weggehen); „por favor“ an jeder richtigen Stelle in „¿Me diría qué hora es?“ (auch mit podría) und in „Firma aquí“. „Me diría por favor que hora es“ ist jetzt fast richtig (Akzent auf qué), nicht falsch. Keine allgemeine Regel für „por favor“: Sie ließe auch falsche Stellen durch.
- **Betontes Pronomen im Spanischen:** „¿Qué harías tú?“ galt als falsch, weil das Pronomen am Satzende stand; jetzt gilt es direkt nach dem Verb (¿Me diría usted …?, Lo hizo él), vor dem Verb im Satz auch über Adverbien hinweg (Cuando yo por fin encontré …), und „vosotros“ am Anfang wie die anderen.
- **Falsches Pronomen galt als richtig:** Am Satzanfang wurde jedes Pronomen gestrichen, auch das falsche: „Tú estoy cansado“ zu „Ich bin müde“, „Ella es inteligente“ zu „Er ist intelligent“, „Yo me gusta el libro“. Und das höfliche „Sie“ zählte wie „sie“: „¿Me diría ella …?“ zu „Würden Sie …“. Jetzt muss der deutsche Satz die Person nennen und die Verbform passen. „Sie“ am Satzanfang ist mit einem Verb auf -en Plural oder Höflichkeitsform (Sie sind), sonst ella (Sie ist). Am Anfang zählen auch Objekt und Possessiv als Person (Mir ist kalt = Yo tengo frío).
- **Eine Rückmeldung statt zwei:** Stimmt der geprüfte Teil und ist nur ein Wort anders, hieß es „Die Grammatik passt, nur ein Wort ist anders: …“ und darunter noch „Der knifflige Teil stimmt: „Sería“. Der Unterschied liegt woanders.“ Jetzt in einem: „Der knifflige Teil stimmt: „Sería“. Nur ein Wort ist anders: „volver“ statt „ir“.“ Ebenso im Rundenende.
- **„Ayer visité a mi abuela“ im Thema Perfecto vs. Indefinido** statt Indefinido vs. Imperfecto: Der Fehler, den der deutsche Satz nahelegt, ist „he visitado“, und dort zählt er jetzt auch. Die Erklärung nennt ihn. Dein Lernstand bleibt.
- **Themenblatt „Deine Zahlen“:** Etappen stehen erst da, wenn es eine gibt; „Geprüft wird alle 60 Aufgaben …“ war ein Verfahren, keine Auskunft. Vor acht Wochen fehlt „Veränderung“ samt Ankündigung („Ab 11. Januar vergleicht die App …“); unter der Schätzung steht stattdessen „In den letzten 30 Tagen 0 von 13 Aufgaben falsch.“ Ohne genug Aufgaben für den Vergleich: „Zu wenige Aufgaben für einen Vergleich.“
- **Tests:** Pronomen vor, nach und am Anfang, mit falscher Person, Verbform und Sie/sie (`tests/unit/pronomen.test.js`); die neuen Fassungen, eine Zeile Rückmeldung, Thema des Abuela-Satzes, Themenblatt ohne Etappen und Ankündigung; Sichtprüfung „uebersetzung-ein-wort“.

## 24.120.0
**Fragen der Lesetexte: Verständnis statt Fundstellen.**
- **Alle 144 Fragen der 48 Lesetexte neu,** nach denselben Leitlinien wie die Reihen: lieber warum, was ein Satz meint, was ein Klischee nicht trifft, als Zahlen und Namen. Falsche Antworten sind plausibel, oft aus dem Text selbst oder eine verbreitete Annahme. Auch bei den A2-Texten bleibt es einfach genug.
- **Die richtige Antwort verrät sich nicht mehr durch ihre Länge.** Bisher war sie in 100 von 144 Fragen die längste. Jetzt ist sie je Sprache etwa gleich oft die längste, die kürzeste oder dazwischen. Derselbe Test wie bei den Reihen (gemeinsamer Helfer `tests/helpers/fragen.js`).
- **Leitlinien statt Regeln** in docs/REIHEN.md: Spannung darf sein, auch eine Szene nur um der Spannung willen. Tiefe, Warum-Fragen und spätere Einordnung sind Richtschnur, keine Checkliste. Fest ist nur, was die Tests prüfen.

## 24.119.0
**Fragen der Reihen: Verständnis statt Fundstellen. Gelesen zählt als geübt.**
- **Alle 123 Fragen der acht Reihen neu,** deutsch und in der Zielsprache: Warum etwas geschah, wer verantwortlich war, wer welches Interesse hatte, was ein Satz meint, was sich später als falsch herausstellte. Falsche Antworten sind jetzt plausibel: Dinge, die im Text vorkommen, aber nicht passen, oder verbreitete Fehlannahmen.
- **Die richtige Antwort verrät sich nicht mehr durch ihre Länge.** Bisher war sie in 101 von 123 Fragen die längste. Jetzt ist sie etwa gleich oft die längste, die kürzeste oder dazwischen, und nie deutlich länger als beide anderen. Ein Test hält das je Sprache fest.
- **„Erinnerst du dich?“:** Ab Teil 3 fragt höchstens eine Frage je Teil nach einem früheren Teil. Die Textstelle steht nach der Antwort mit „In Teil …“.
- **Regeln für neue Reihen** (docs/REIHEN.md): Tiefe vor Handlung. Jeder Teil erklärt mindestens ein Warum, jede Reihe sagt, was man heute darüber denkt. Szenen, die nur Spannung machen, fallen weg.
- **Gelesen zählt als geübt:** Ein Tag mit mindestens einer halben Minute Lesen oder Hören, aber ohne Aufgaben, hieß in der Tageskarte „Noch nicht geübt“. Er fehlte auch bei „Tagen geübt“ unter den Lernminuten, obwohl der Kalender ihn als „nur etwas geübt“ zeigte. Jetzt zählt er überall gleich: Tageskarte (Minuten, 0 Aufgaben), Lernminuten, Kalender, Woche auf „Heute“, Monatsbilanz, Pausen in „Dein Weg“. Die Serie hängt weiter am Tagwerk.
- **Testsuite durchgesehen:** Der Wortkästchen-Test übersprang sich, wenn im Zufallstagwerk keine Wortkästchen kamen; jetzt gibt er seine Runde fest vor. Postkarten- und Monatsbilanz-Tests spielen kein ganzes Tagwerk mehr, sondern ein fast fertiges. Die Browser-Tests laufen mit zwei Browsern gleichzeitig, 1:50 statt 3:40 Minuten. Keine Einheitstests ohne Prüfung, keine mit einem Datum, das abläuft (geprüft mit +200, +400 und +1100 Tagen), keine doppelten.
- **Sichtprüfung schneller:** festes Datum und ein Zwischenspeicher je Ansicht. Unveränderte Stände kommen in Sekunden. Ein Durchlauf ohne Speicher dauert 4 bis 5 statt über 7 Minuten, weil die Postkarten-Ansichten kein ganzes Tagwerk mehr durchspielen.
- **Tests:** nur gelesen in Tageskarte, Lernminuten und Kalender, unter 30 Sekunden nicht; Längen der Antworten je Sprache; frühere Textstelle im Leser und in der Prüfung (höchstens eine je Teil, nicht vor Teil 3).

## 24.118.0
**Postkarten: Kapitel 2 beider Geschichten.**
- **Je neun neue Karten** für Elin und Marta, im selben Rhythmus wie Kapitel 1 (im Mittel 45 Tagwerke je Etappe, nach Entfernung und Handlung gewichtet). Jede Karte in vier Jahreszeit-Fassungen, gemeinfreie Bilder, sieben neue Briefmarken, ein neuer Ort auf der Karte.
- **Rechtzeitig:** Simuliert mit den Gewichten erreicht 1 % der Leser das Ende von Kapitel 1 schon nach etwa 90 Tagwerken (Median 250). Für Kapitel 2 liegt diese Schwelle bei 320 Tagwerken (Median 650); bis dahin kommt Kapitel 3.
- **Tests:** jede Zusammensetzung 50 bis 70 Wörter, Jahreszeiten lückenlos, Bildpfade, Orte und Marken; Sichtprüfung einer Karte aus Kapitel 2 und der Reise in beiden Sprachen.

## 24.117.0
**Uhrzeit und Preis hören: spielt von selbst, geht auch ohne Ton. Drei richtige Antworten galten als falsch.**
- **Von selbst abspielen,** wenn „Lösung nach dem Prüfen vorlesen“ an ist: Dann spricht die App ohnehin nach jedem Prüfen, und die Hörvariante wird nicht lauter als der Rest. Ist es aus, bleibt es still bis zum Antippen, wie bisher.
- **„Ohne Ton“** unter dem Eingabefeld, für unterwegs: Die Aufgabe wird zur Lesevariante mit derselben Zahl, ohne Fehler. Für den Rest dieses Tagwerks gibt es keine Hörvarianten und kein Vorlesen mehr, auch nach einem Neustart der App. Das nächste Tagwerk beginnt wieder mit Ton: Unterwegs ist eine Lage, keine Vorliebe. Ob gerade Ton geht, verrät der Browser nicht (weder stumm noch Kopfhörer).
- **Ein Ton zur Zeit:** Spielt die nächste Aufgabe selbst ab (Hörvariante, Hördiktat), endet die noch laufende vorgelesene Lösung beim Tipp auf „Weiter“ sofort, der neue Ton kommt nach 0,4 s. So ist klar, welcher Ton zur Aufgabe gehört. Vor anderen Aufgaben läuft die Lösung zu Ende. Tatoeba-Aufnahme und Computerstimme beendeten sich bisher nicht gegenseitig; im Hördiktat lief dann beides übereinander.
- **ta oder gå en promenad = promenera,** in jeder Zeit: „Jag tar aldrig en promenad i skogen“ und „Efter maten promenerar vi“ galten als falsch. Die Stellung von „aldrig“ bleibt geprüft (falsch bleibt „tar en promenad aldrig“).
- **Mutter und Vater:** mor und mamma, far und pappa gelten überall gleich, im Spanischen madre und mamá, padre und papá (padres bleibt „Eltern“). „Anna ringer sin mor“ galt als falsch. Die Lösung zeigt dann dein Wort.
- **„Den här filmen har jag redan sett“** für „Den Film habe ich schon gesehen“, dazu „Filmen har jag redan sett“.
- **Tests:** Abspielen je nach Einstellung, Stille sofort bei „Weiter“, „Ohne Ton“ für die ganze Runde und über einen Neustart, kein Vorlesen danach; promenera in allen Zeiten mit falscher Adverbstellung als Gegenprobe, Verwandtschaftswörter in beide Richtungen, Aufnahme und Vorlesen stoppen einander.

## 24.116.0
**Postkarten: Feinschliff.**
- **Ohne „Auf Deutsch“.** Jedes Wort der Karte lässt sich antippen; die ganze Übersetzung daneben verführte zum Mitlesen statt zum Lesen. Der Satz zum Mitnehmen behält seine Übersetzung.
- **Ankunft, wenn man hinsieht:** Steht die Karte am Rundenende weiter unten, landet sie erst, wenn sie ins Bild kommt; vorher lief die Bewegung ungesehen ab. Danach drückt der Poststempel auf die Karte, wie der Stempel am Tagesende.
- **Umdrehen:** Vorn reicht ein Tipp aufs Bild, um zurückzudrehen. Nur die sichtbare Seite nimmt Tipps an. Der Knopf meldet Screenreadern, welche Seite oben liegt.
- **Bedienung unter der Karte rechts,** über dem Vorlesen des Satzes: beide Lautsprecher in einer Spalte.
- **„Heute“:** Am Tag der Ankunft steht unter „Tagwerk erledigt“ eine Zeile „Post von Elin“ mit dem Ort, falls das Rundenende schnell weggetippt wurde.
- **Album über Jahre:** eine Seite je Jahr, sobald es Karten aus mehr als einem Jahr gibt. Karten im Album geben beim Antippen nach wie Land-&-Leute-Karten, im Dunkeln mit demselben Papier wie die Karte selbst.
- **Tests:** ohne Übersetzung der Karte, Zurückdrehen per Tipp, Wort nachschlagen auf der Rückseite, Zeile auf „Heute“, Album je Jahr.

## 24.115.0
**Postkarten werden zur Geschichte.**
- **Zwei Geschichten statt loser Karten:** Elin schreibt aus Schweden, Marta aus Spanien, jede mit einem Anfang, einem roten Faden und offenen Fragen. Kapitel 1 ist da (je acht Karten), die weiteren folgen, bevor jemand dort ankommt.
- **Beginn irgendwann nach dem Update,** auch bei schon laufendem Lernen: nicht vor dem dritten Tagwerk, dann mit Wahrscheinlichkeit 0,1 je Tagwerk, im Mittel nach 12. Schwedisch und Spanisch unabhängig. Bisher angekommene Karten aus 24.114 entfallen, die Geschichte beginnt neu.
- **Seltener und an die Reise gekoppelt:** im Mittel 45 Tagwerke zwischen zwei Karten, je Etappe länger oder kürzer nach Entfernung und Handlung (Aufenthalt, Wetter, Suche), dazu Zufall: Auch eine kurze Etappe kann dauern. Ohne Obergrenze, ohne erkennbares Muster. Bei täglichem Üben in beiden Sprachen etwa alle drei Wochen eine Karte.
- **Jede Karte passt zur Jahreszeit,** egal wann die Geschichte beginnt und wie lange Pausen dauern: Eine Stelle im Text gibt es in mehreren Fassungen, die aus der Jahreszeit heraus zur selben Lage führen; der Rest der Karte knüpft daran an.
- **Festkarten als seltene Extras:** Lucia, Heiligabend, Walpurgis, Mittsommer; Silvester, Dreikönig, Aschermittwoch, Gründonnerstag. Nur am Tag selbst, nur während die Geschichte läuft, mit Wahrscheinlichkeit 0,4, jede einmal; der Poststempel zeigt den Ort der letzten Karte.
- **Neue Briefmarken:** Anker, Brief, Schallplatte, Kamera, Leuchtturm, Blume, Welle, Feuer.
- **Tests:** Abstand gegen die exakte Verteilung bei Gewicht 1 (500 000 Tage), Unabhängigkeit, Wochentage, Beginn, Festkarten (Tage, Anteil, einmal, Zähler), alter Stand, drei Jahre in Reihenfolge, jede Zusammensetzung 50 bis 70 Wörter mit lückenlosen Jahreszeiten; im Browser Karte der Geschichte und Festkarte am Rundenende, Album, Blatt, ohne Bild, erster Tag.

## 24.114.1
**Postkarte verrutscht nicht mehr beim Laden des Bildes; Browser-Tests in Firefox wieder grün.**
- **Vorder- und Rückseite gleich groß.** Das Gemälde lag bisher im Fluss und durfte bis 64 % der Bildschirmhöhe hoch werden: Kam es nach dem Rundenende an, wuchs die Karte von 350 auf 575 px, und alles darunter rutschte nach unten, auch ein gerade aufgeklapptes Thema. Jetzt passt sich das Bild in die Fläche der Rückseite ein. So fiel in Firefox „Tagwerk-Ende: Themen der Runde“ durch (dort luden in der CI die echten Bilder).
- **Tests:** In Firefox gibt `route()` die Anfragen des Service Workers nicht weiter, und eine Route im Kontext leitet das Neuladen am Service Worker vorbei; daran scheiterten der Offline-Start und „Ohne Bild“. Bilder werden darum nur in Chromium für alle Tests abgefangen; die Postkarten-Tests laufen ohne Service Worker. Neu: Die Karte ist vor und nach dem Laden eines Hochformats gleich hoch (schlug mit 24.114.0 fehl).

## 24.114.0
**Postkarten: Elin schreibt aus Schweden, Marta aus Spanien.**
- **Ab und zu Post am Ende des Tagwerks,** unabhängig davon, wie die Runde lief, ohne erkennbares Muster. Nie vor dem vierten Tagwerk nach einer Karte, danach jeden Tag mit derselben Wahrscheinlichkeit; die ist je Abstand anders (mal schreibt sie bald wieder, mal wochenlang nicht). Im Schnitt nach 13 Tagwerken, Median 9, 30 und mehr in 7,5 % der Abstände, ohne Obergrenze; Pausen zählen nicht. Feste wie Lucia, Heiligabend, Silvester oder Dreikönig kommen am Tag, wenn an dem Tag ein Tagwerk gemacht wird. Bei täglichem Üben um 28 Karten im Jahr, sobald es für jede Jahreszeit Karten gibt.
- **Die Karte:** hinten Text in der Zielsprache (50 bis 70 Wörter) mit Briefmarke, Poststempel mit Ort und Datum, Unterschrift und Bildangabe; Wörter antippbar, Vorlesen, „Auf Deutsch“. Umdrehen zeigt vorn ein gemeinfreies Gemälde von Wikimedia Commons. Darunter ein Satz aus der Karte mit „Ins Tagwerk“.
- **Album** unter Üben, „Lesen und Hören“, sobald die erste Karte da ist: Karten mit Fotoecken, neueste zuerst, Antippen öffnet die Karte; Reiter „Reise“ mit den Orten auf der Karte, verbunden in der Reihenfolge der Ankunft.
- **Bilder offline:** einmal geladen, bleiben sie im Service Worker (eigener Cache, übersteht Updates). Ohne Netz und noch nicht geladen stehen Ort und Motiv da.
- **Für den Anfang** je 10 Karten von November bis Februar.
- **Gespeichert** wird `post` je Sprache (Zähler und angekommene Karten); ältere Stände und Backups bleiben lesbar.
- **Tests:** Rhythmus über 400 000 Tage gegen die exakte Verteilung, unabhängige Abstände (Rangkorrelation), Wochentage (χ²), Pausen, erste Karte, Feste, Zeiträume über Neujahr und um Ostern, ein ganzer Winter, Daten (Länge, Satz im Text, Bildpfad per MD5), Karte, Album, Reise; im Browser Ankunft an Lucia, Umdrehen, Deutsch, Übernehmen, Album, Blatt mit Rückweg, Bild ohne Netz, Sommer ohne Karte.

## 24.113.1
**Stimmt der geprüfte Teil, zählt ein Fehler daneben nicht beim Thema.**
- **Statistik passt zur Rückmeldung.** „Nach dem Umzug sind die Bücher immer noch in den Kartons“ mit „… todavía quedan en las cajas“: „cajas“ (Falsche Freunde) stimmt, die Rückmeldung sagt „Der knifflige Teil stimmt“. Gebucht wurde der Fehler trotzdem bei „Falsche Freunde“, weil „están“ ein Funktionswort ist und der Fehler darum als Grammatik galt. Jetzt zählt er wie bei der richtig gesetzten Stellung (seit 24.34.1) außerhalb des Themas, am Rundenende als „Fehler außerhalb des Themas“. Gilt ebenso für „Die Zeitform stimmt“ und „Die Anpassung stimmt“ bei erzeugten Aufgaben. Ältere Tage bleiben, wie sie gebucht sind.
- **Keine Zeile „Thema:“, wenn der geprüfte Teil stimmt.** Sie las sich wie die Zuordnung des Fehlers.
- **„Der knifflige Teil stimmt“ nur bei sicherem Treffer.** Steht das Lückenwort in der Lösung zweimal („Pienso a menudo en mi época en Sevilla“), muss es auch in der Antwort zweimal stehen; ein einzelnes „en“ aus „en Sevilla“ sagt nichts über „pensar en“. Betrifft 4 von 1 177 Sätzen.
- **Tests:** Fall aus dem Screenshot (Rückmeldung, Thema, Rundenende), falsches Wort im geprüften Teil, doppeltes Lückenwort, erzeugte Aufgabe mit richtiger Zeitform.

## 24.113.0
**Reiter „Wortart“: gleiche Zeilen, genaue Namen, Aufklappen ohne Umbruchsalat; Test unabhängig vom Tag.**
- **Nur echte Wortarten:** Verben, Präpositionen, Artikel & Pronomen, Nomen & Adjektive, Konjunktionen & Partikeln. Wortwahl und Wortstellung (24.112.0) sind keine Wortarten und fallen weg: Wortschatz-Themen fragen das Wort, Wortkästchen die Reihenfolge; beides steht schon bei den Themen und Übungsarten.
- **Gleiche Zeilen:** keine Unterzeilen mehr (vorher bei zwei von vier Zeilen, „Feste Wendungen, falsche Freunde, Lesetext-Lücken“ brach um), jede Zeile gleich hoch, Namen passen auch bei 360 px in eine Zeile.
- **Jede Zeile klappt auf**, mit Pfeil wie am Rundenende (› zu, ˅ offen), auch ohne Fehler; vorher nur manche, ohne Hinweis. Aufgeklappt ohne Linie zwischen Zeile und Inhalt: „Letzte 30 Tage: 12 von 40 falsch“ und darunter bis zu drei Themen als Zeilen, Name links (bricht dort um), Anzahl rechts. Vorher ein Satz, der nach „Am häufigsten falsch:“ und vor „letzte 30 Tage.“ umbrach.
- **CI:** Der Test „Reihenfolge über viele Tagwerke“ schlug seit 24.110.0 je nach Tag fehl (am 29.11. mit 0,77 statt höchstens 0,75): Mit dem Rückstand im Testbestand kamen keine neuen Sätze mehr, das Tagwerk war kürzer, und das Verhältnis hing an der Grammatik-Aufgabe des Tages. Jetzt ohne Rückstand wie vorher; über 30 Tage geprüft 0,53 bis 0,63.

## 24.112.0
**Fehlerquote je Wortart statt Fehlerarten als Anzahl.** Der Reiter „Fehlerart“ zeigte, wie sich die getippten Fehler verteilen; in den echten Daten vom 28.11. waren 83 bis 85 % „Form oder Funktionswort“, und die Anzahlen spiegelten vor allem, welche Aufgaben kamen (Lücken fragen meist eine Form ab). Der Reiter heißt jetzt „Wortart“ und zeigt eine Fehlerquote mit Nenner: Verbformen, Präpositionen, Artikel & Pronomen, Endungen (Nomen und Adjektive), Wortwahl (in den Wortschatz-Themen), Konjunktionen & kleine Wörter, Wortstellung, mit Schätzung und Bereich wie Themen und Übungsarten. Gewertet wird wie beim Thema, gruppiert nach der Wortart der geprüften Wörter: Bei „på flera år“ zählt die Aufgabe für Präposition und Endung, falsch ist nur die Wortart, deren Wort fehlt. Wortkästchen und getippte Sätze zählen für die Wortstellung, „en oder ett?“ für die Artikel; Uhrzeiten, Zahlen und „Fehler finden“ nicht. Eine Zeile mit Fehlern in den letzten 30 Tagen klappt auf und nennt die Themen, in denen die Wortart am häufigsten falsch war („Präteritum oder Perfekt 9 von 25“), mit Weg zum Themenblatt.
- Erfasst ab dieser Fassung; der Reiter erscheint, sobald mindestens drei Wortarten genug Aufgaben haben. Die alten Fehlerarten lassen sich nicht nachträglich aufteilen.
- Wortart: Wortlisten je Sprache (Präpositionen, Artikel und Pronomen, Hilfs- und Modalverben, kleine Wörter), Verben über das Wörterbuch; in Themen mit Verbformen gilt ein unbekanntes Wort als Verb, in Konnektoren und Modalpartikeln die ganze Lücke als kleines Wort.
- Tests: Wortart je Wort, Erfassung (Lücke, Übersetzung, „Weiß ich nicht“, Wortkästchen, Genus), Karte mit Aufklappen; im Browser der Reiter.

## 24.111.0
**Feinschliff: weniger Text, ein Rahmen weniger, Thema antippbar.**
- **Rückmeldung:** „Thema: …“ öffnet das Themenblatt, wenn nicht schon „Regel und Beispiele“ dasteht (also vor allem bei Grammatik-Aufgaben). In der Runde ohne „10 Aufgaben üben“, wie bisher.
- **LanguageTool ohne Fund:** eine Zeile „Geprüft von LanguageTool: nichts gefunden.“ statt zweier.
- **„Behalten, letzte 30 Tage“** erscheint erst mit Quote (ab 10 Wiederholungen); vorher stand dort „Noch keine Wiederholungen.“ oder „Ab 10 gibt es hier eine Quote.“
- **Lesetext, „Zum Merken“:** ohne eigenen Rahmen in der Karte „Verstanden?“, nur Trennlinien.
- **Sprachen im Überblick:** Die Kachel zeigt mit einem Pfeil, dass sie zur Sprache führt; allein steht sie in voller Breite.
- **Ohne Bedienhinweise:** Land & Leute ohne „‚Ins Tagwerk‘ übernimmt …“; Nachsprechen ohne „Hör es dir an, dann steht es hier zum Vergleich.“ (die Spur des Originals erscheint, sobald es da ist) und ohne „Original anhören zum Vergleich“.
- Tests: Thema-Knopf, Behalten erst mit Quote, Kachel, Land & Leute.

## 24.110.0
**Neue Sätze nach dem Rückstand.** Je zwei Wiederholungen, die heute nicht ins Tagwerk passen, kommt ein neuer Satz weniger, bis keiner. Mit festen 6 neuen am Tag wuchs der Rückstand bei jeder Länge: Ein Satz kommt im ersten halben Jahr gut sechsmal wieder, bei 6 neuen am Tag braucht das nach drei Monaten etwa 26 (Schwedisch) bis über 40 (Spanisch) Wiederholungen am Tag. Mit der Regel bleiben es in der Simulation mit echten Daten 19 bis 20, um 10 warten, die neuen pendeln sich je Sprache ein (Schwedisch 3 bis 4, Spanisch 1 bis 3), am Anfang mehr. Die Vorschau rechnet die Regel mit. Einstellungen nennen „bis zu 6 neue Sätze“, unter dem Startknopf steht „Länge: Normal, bis zu 6 neue Sätze Ändern“ (wie beim Schwerpunkt der Woche, passt in eine Zeile). „Neue Sätze extra“ bleibt, wie gewählt.
- Tests: Zahl der neuen je Rückstand und Länge, ohne Rückstand höchstens zwei je Thema.

## 24.109.1
**Abstand um den Zuruf unabhängig von der Schrift.** Chrome und Safari beschneiden die drei Zeilen des Kopfs am Rundenende auf Versalhöhe und Grundlinie (`text-box`); unter jeder Zeile stehen 4 px Luft plus ihre Unterlänge. Vorher hing die Balance an den Maßen der Schrift: In Firefox in der CI (andere Ersatzschriften) lagen 2,3 px zwischen oben und unten, der neue Test schlug fehl. Firefox kann `text-box` noch nicht und behält die festen Ränder; der Test erlaubt dort 3 px (der behobene Fehler waren 8 px). README mit aktuellen Testzahlen.

## 24.109.0
**Vorschau der Wiederholungen mit allem, was wiederkommt; Genus, Uhrzeiten und Zahlen als eigene Themen.**
- **Wiederholungen der nächsten Tage:** Die Säulen zeigen, was die nächsten sieben Tagwerke bringen: höchstens die Obergrenze (bei „Normal“ 20), je Thema höchstens ein Viertel, wie das Tagwerk wählt. Was nicht drankommt, steht blass darüber und wartet auf den nächsten Tag, mit der Zahl („+25“); die Obergrenze ist gestrichelt, sobald etwas wartet. Mitgerechnet wird, was in diesen Tagen erst fällig wird: Sätze, die wiederholt werden und nach FSRS wiederkommen (vergessen meist am nächsten Tag), und die neuen Sätze jedes Tagwerks, die nach ein bis zwei Tagen zum ersten Mal wiederkommen. Vorher zählten nur die heute geplanten Fälligkeiten, das lag bei vollem Plan schon nach drei Tagen weit zu niedrig. Erwartungswert aus 64 Läufen mit festem Zufall (gewusst mit der Abrufwahrscheinlichkeit aus FSRS, neue Sätze beim ersten Mal mit 1 − dein Schnitt); der erste Tag ist genau. Ist das heutige Tagwerk erledigt, beginnt die Vorschau morgen.
- **„Morgen kommen … Sätze zur Wiederholung“** nach dem Tagwerk nennt, was das Tagwerk morgen bringt (vorher alles Fällige, etwa 45 statt 20).
- **Genus, Uhrzeiten und Zahlen** sind eigene Themen mit Themenblatt (Regel, Beispiele, bei Uhrzeiten und Zahlen mit Ziffern), „10 Aufgaben üben“ nur aus diesem Thema und eigener Zeile am Rundenende. Ihre Aufgaben zählten schon vorher im Fehlermodell und standen in der Themenliste; jetzt öffnet die Zeile das Themenblatt statt sofort eine gemischte Übung, und sie können unter „Höchste Fehlerquoten“ stehen. Im Tagwerk bleiben Uhrzeiten und Zahlen gemischt.
- **Säulen gleich breit:** Die Spalte „morgen“ war breiter als die anderen, weil die Beschriftung länger ist.
- **Rundenende, Kopf:** Unter dem Zuruf („¡Genial!“) war fast dreimal so viel Luft wie darüber. Jetzt beidseits gleich, gemessen von der Unterlänge der Schrift bis zur Versalhöhe der nächsten Zeile.
- Tests: Vorschau (erster Tag wie das Tagwerk, Wiederkehrer, neue Sätze, fester Zufall, Obergrenze), Säulen, Zeile nach dem Tagwerk, die drei Themen in beiden Sprachen; im Browser gleich breite Säulen und gleicher Abstand um den Zuruf.

## 24.108.0
**Norm auch am Rundenende, Länge des Tagwerks vollständig, Firefox-Test stabil.**
- **„wie in Lateinamerika“ am Rundenende:** Die Liste der Aufgaben zeigte bei richtigen Antworten den Zielsatz aus Spanien (Perfecto). Jetzt steht dort, wie in der Rückmeldung, der Satz der gefragten Norm, beim Übersetzen und bei der Lücke. Eine Stelle (`taskTarget`) liefert ihn für Lösung, Vorlesen und Liste. Geprüft, ohne weiteren Fehler: Lücke, Vorlesen nach dem Prüfen, Korrektur bei falscher Antwort, zweiter Versuch in der Runde.
- **Länge des Tagwerks:** Die Knöpfe nennen die Obergrenze aller Aufgaben (Kurz bis 17, Normal bis 32, Lang bis 53), darunter steht, woraus sie besteht: neue Sätze, Wiederholungen, Grammatik-Aufgaben, und dass Falsches in der Runde noch einmal kommt. Vorher stand dort nur „6 neue Sätze, höchstens 20 Wiederholungen“.
- **Test der Hörrunde in Firefox:** misst erst, wenn Pause und Zurück verarbeitet sind (in Firefox kehrt der Klick früher zurück; CI vom 28.11. zählte einen Satz zu viel). Die App selbst war richtig.

## 24.107.0
**Fehlerquote über die Zeit, ruhigere Rückmeldung, zwei Prüffehler behoben.**
- **Themen:** oben eine Karte mit deiner Fehlerquote im Schnitt über die Zeit, rot mit 50-%-Bereich, darüber der Vergleich mit vor 4 Wochen. Dasselbe Modell wie die Themenliste (jedes Thema zählt gleich, der Schwerpunkt der Woche verschiebt nichts), der letzte Wert ist „dein Schnitt“. Kurze Verläufe zeigen jeden Tag, lange jede Woche oder alle vier Wochen; Antippen und Ziehen wie im Verlauf. Damit das über Monate trägt, wandern Tage, die nach 120 Tagen aus dem Fehlerprotokoll fallen, vorher in Wochensummen (etwa 20 KB im Jahr).
- **Rückmeldung:** kein „übermorgen wieder“ oder „gleich noch einmal, dann morgen wieder“ mehr; „Thema: …“ nur noch bei falschen und fast richtigen Antworten. Das Wort in der Pille („Correcto“, „Incorrecto“) fluchtet jetzt mit dem Text darunter, die Fläche hängt links heraus.
- **„wie in Lateinamerika“:** Nach einer richtigen Antwort stand die Lösung im Perfecto („Hoy he trabajado mucho.“); jetzt steht die Fassung der gefragten Norm da („Hoy trabajé mucho.“).
- **Inhalt:** „Die Besprechung findet im großen Saal statt …“ nimmt jetzt auch tiene lugar, tendrá lugar, se celebra und se celebrará und „la gran sala“; „está en la sala“ bleibt falsch.
- Tests: Verlauf der Fehlerquote (letzter Wert gleich dem Schnitt, Bereich, Stützstellen, Wochensummen ohne Verlust), Rückmeldung, Norm, Alternativen; im Browser Ziehen in der Karte und die Ausrichtung der Pille.

## 24.106.0
**Verlauf mit drei Reitern: Sätze, Wörter, Gedächtnis.**
- **Sätze:** Flächen statt Linien, von hell (im Aufbau) über die Sprachfarbe (gefestigt) bis dunkel (verankert, sobald es verankerte gibt), dazu gestrichelt „abrufbar“. Darüber der Zuwachs („+92 gefestigt, +124 geübt in 30 Tagen“, bei kürzerem Verlauf „seit …“). Ersetzt den Balken „Stand der Sätze“.
- **Wörter:** Grundformen in geübten Sätzen, dunkel die in gefestigten Sätzen (erfasst ab jetzt).
- **Gedächtnis:** Behaltensdauer, also wie lange du einen Satz nach der letzten Wiederholung noch mit mindestens 90 % weißt (die Stabilität aus FSRS). Median als Linie, unteres bis oberes Viertel als Band, logarithmische Achse in Tagen. Erfasst ab jetzt; bis eine Woche zusammenkommt, zeigt der Reiter die Verteilung nach Dauer (unter 1 Woche bis über 1 Jahr). Begriff „Behaltensdauer“ und „Wörter“ auf Tipp erklärt.
- **Detail:** Antippen oder Ziehen zeigt die Werte eines Tages mit Fadenkreuz, Pfeiltasten gehen Punkt für Punkt, ohne Neuaufbau. Unter dem Diagramm stehen Datum und je Reihe Zahl, Farbe und Name. Kurven monoton geglättet, gestapelte Kanten schneiden sich nie; senkrechtes Wischen scrollt weiter. Kurzes Aufziehen beim Reiterwechsel, bei „Bewegung reduzieren“ ohne.
- **Tagesstand** speichert zusätzlich verankert, Wörter in gefestigten Sätzen und die Viertel der Behaltensdauer (abwärtskompatibel, etwa 30 Zeichen je Tag und Sprache).
- Tests: Quartile, Monotonie, Stapel, Reiter, Kopfzeilen, Verteilung; im Browser Ziehen, Pfeiltasten, Antippen auf dem Handy, Begriff.

## 24.105.0
**Heute: mehr Luft zwischen „Schwerpunkt der Woche“ und dem Startknopf** (16 px wie unter dem Plan, Zeilenabstand 1,5).

## 24.104.0
**Weniger Text: Hinweise und Erklärungen, die niemand braucht, sind raus.**
- **Reihen:** Personen erscheinen erst nach dem Teil, in dem sie vorkommen; vor Teil 1 gibt es den Abschnitt nicht. Gesperrte Teile haben statt der Zeitangabe einen grauen Balken, ohne Legende.
- **Bedienhinweise entfernt:** „Tipp auf einen Tag“, „Tipp auf ein Thema“, „Tipp auf ein Wort der Lösung“, „Meine ist auch richtig“, „Tipp an, was du übernehmen möchtest“, Mikrofon-Tipp, Hinweise beim Nachsprechen und in der Hörrunde.
- **Ankündigungen entfernt:** Statt „Erscheint, sobald …“ fehlt eine Karte, bis sie etwas zeigt (Verlauf, Themen, Wie du Fehler machst, Schreiben); kein „Ab … zeigen Pfeile“.
- **Implementierungsdetails entfernt:** FSRS und Zeitmessung unter „Über Tagwerk“, „Höchstens … je Tagwerk“, „Falsche Sätze kommen morgen wieder“, „werden seit … erfasst“, „Zählt nicht für den Wiederholungsplan“, Erklärungen unter Einstellungen, Nachschlagen und „Thema üben“; Meldungen nach dem Übernehmen kurz („Gespeichert.“).
- Bleiben: Fehler, Warnungen zu Backup und Speicher, Datenschutz (LanguageTool, Aufnahmen), Lizenzangaben, Legenden zu Grafiken. Regel dazu in CLAUDE.md.
- Tests angepasst. Speicherstand unverändert.

## 24.103.0
**Zwei neue Reihen: „Från hvad till hen“ (Schwedisch, B1, vier Teile) und „La guerra en casa“ (Spanisch, B2, fünf Teile). Die Erzählform bleibt intern.**
- **Från hvad till hen:** hundert Jahre schwedische Sprachgeschichte an einer Familie aus Småland. Familie erfunden, Reformen, Gesetze und Daten belegt.
- **La guerra en casa:** der Spanische Bürgerkrieg und das Schweigen danach, von heute aus erzählt. Familie erfunden, Ereignisse, Archive, Gesetze und Zahlen belegt.
- **Unvoreingenommen hineinlesen:** Karte und Übersicht zeigen die Erzählform nicht mehr, gesperrte Teile auch kein Datum mehr, nur „Teil 2“, „Teil 3“ … „Was ist echt?“ ohne Hinweis auf Quellen oder Form, Vorschau und Einleitung verraten sie ebenfalls nicht. Die Formen stehen in docs/REIHEN.md und IDEEN.md (Abwägung Paket 5, je drei mit Noten).
- **Wörterbuch:** 120 neue schwedische und 66 neue spanische Einträge, neue Verben mit geprüften Formen (zuhören, ähneln, kämpfen, wählen, verfolgen …). Spanisch: reunir und prohibir mit betontem Vokal (reúno, prohíbe). Genauer im Kontext: lista auch „Liste“, recuerdo auch „Erinnerung“, Llevo auch „ich trage“, juntos „zusammen“, låter auch „klingt“, Bror und Lund auch als Namen, h:et ist das h und nicht „heiß“.
- Tests: Beide Reihen halten alle Regeln aus docs/REIHEN.md ein; Karte ohne Form, gesperrte Teile ohne Datum. Speicherstand unverändert.

## 24.102.0
**Zwei neue Reihen in zwei neuen Formen: „Beredskap“ (Schwedisch, B2, viele Stimmen) und „El crimen de Cuenca“ (Spanisch, B2, ein Gegenstand erzählt).**
- **Beredskap:** Schweden 1940 bis 1945 in sechs Teilen, jeder aus einer anderen Sicht. Erzählende erfunden, Ereignisse und reale Personen belegt.
- **El crimen de Cuenca:** ein Fall aus der Provinz Cuenca ab 1910 in fünf Teilen, erzählt von der Gerichtsakte. Akte als Erzählerin erfunden, alles andere belegt.
- **Formen abgewogen**, je drei mit Noten, in IDEEN.md; alle sechs Reihen haben jetzt verschiedene Formen.
- **Wörterbuch:** 181 neue schwedische und 85 neue spanische Einträge; neue Verben mit geprüften Formen (überleben, kämpfen, gestehen, freisprechen …). Genauer: spår auch „Gleis“, satt auch „saß“, rykte auch „Gerücht“, Namen wie Mira, Retiro, Ponte und Miró im Kontext; „verschieden“ gilt nicht mehr als Verb.
- Tests: Beide Reihen halten alle Regeln aus docs/REIHEN.md ein. Speicherstand unverändert.

## 24.101.0
**Zwei neue Reihen, jede in einer eigenen Form: „La noche de los transistores“ (Spanisch, B2) und „Två mammor“ (Schwedisch, B1).**
- **La noche de los transistores (23-F, „Du entscheidest“, fünf Teile):** der Putschversuch vom 23. Februar 1981, von 18.23 Uhr bis zum „pacto del capó“ am Mittag danach, den Demonstrationen vom 27. Februar und der Freigabe der Geheimdokumente am 25. Februar 2026, dem Todestag Tejeros. Jeder Teil endet an einer echten Entscheidung („¿Qué haces tú?“: am Boden oder sitzen bleiben, weitersenden oder abschalten, im Fernsehen sprechen oder abwarten, bei Tejero bleiben oder gehen), der nächste erzählt, was geschah. Keine erfundenen Figuren.
- **Två mammor (finnische Kriegskinder, „Briefe und Dokumente“, fünf Teile):** Briefe zwischen Aili in Helsinki, die nur Finnisch kann und schreiben lässt, und Greta auf einem Hof bei Mora, 1942 bis 1946: Zug über Haparanda mit dem Zettel um den Hals, die ersten schwedischen Wörter, Aino schreibt selbst und vergisst ihr Finnisch, Bomben auf Helsinki im Februar 1944, Waffenstillstand, Heimkehr zu einer Mutter, mit der sie nicht mehr sprechen kann. Familien und Briefe erfunden, Zahlen, Wege und Daten belegt (rund 70 000 Kinder, etwa 7 000 blieben).
- **Formen abgewogen**, je drei mit Noten, in IDEEN.md; die Reihen unterscheiden sich jetzt alle in der Form.
- **Wörterbuch:** 103 neue spanische Einträge (Putsch, Militär, Radio: golpista, capitán general, emisora, todoterreno …), 81 schwedische (Krieg und Briefe: lapp, karantän, vapenstillestånd, hälsningar …), neue Verben mit geprüften Formen (ocupar, detener, obedecer, gömma, tystna …). Genauer: suelo, estado, fuera, duda, firma und juzgados im Kontext (Boden, Staat, draußen, Zweifel, unterschreibt, vor Gericht gestellt), sätt als „Art, Weise“, åt auch als „für“, andra auch „zweite“.
- Tests: Beide Reihen halten alle Regeln aus docs/REIHEN.md ein. Speicherstand unverändert.

## 24.100.0
**„Was ist echt?“ kürzer.**
- Bei beiden Reihen höchstens zwei Sätze: was erfunden ist, dass der Rest belegt ist (Quellen unter jedem Teil), wie Gesagtes wiedergegeben wird. Los 33 von 347 auf 170 Zeichen, Natten på Sveavägen von 211 auf 112.
- Regel in docs/REIHEN.md und in der Prüfung jedes Pakets: höchstens 200 Zeichen.

## 24.99.0
**Zweite Reihe: „Los 33“ (Spanisch, B1, fünf Teile).**
- **Das Grubenunglück von San José 2010, erzählt von einer erfundenen Reporterin:** Camila arbeitet bei einem kleinen Radiosender in Copiapó und schreibt ihr Notizbuch oben bei den Familien. Setecientos metros (7.8.2010, zweiter Einsturz im Lüftungsschacht, fehlende Leitern), Un papel (22.8., Tag 17: „Estamos bien en el refugio los 33“), Campamento Esperanza (18.9., 200 Jahre Chile im Lager; palomas, Rationen vor dem Kontakt, Plan A bis C), El Fénix (11.10., Plan B ist durch, die Kapsel), Uno por uno (12. und 13.10., die Rettung, 69 Tage). Je Teil 200 bis 260 Wörter, Ich-Form, Datumszeile, „Bisher“, Vorschau, drei Fragen auf Deutsch und Spanisch, zwei Sätze zum Übernehmen, Quellen.
- **Was ist echt:** Erfunden ist nur Camila. Uhrzeiten, Zahlen und Personen geprüft an Wikipedia, Revista Minería Chilena, Diario Financiero, Cooperativa, Diario de Cuyo, El Litoral, RPP und weiteren chilenischen Berichten; wo die Quellen sich widersprechen (Länge der Verrohrung, Breite des Schachts, Alter von Byron Ávalos), steht keine Zahl. Echte Personen ohne erfundene Zitate; die Nachricht der Bergleute im Original.
- **Spanisch wie in Chile, wo es zur Erzählerin passt** (auto, carpa, cerro), sonst neutral (en promedio statt de media).
- **Wörterbuch:** 109 neue Einträge (Bergbau und Rettung: mina, derrumbe, sonda, pozo, rescatista, cápsula …; Namen), neue Verben mit geprüften Formen (mover, medir, mostrar, contener, repartir …). Genauer: vivos ist „lebendig“ statt „ich wohne“, muestra „zeigt“ statt „ich zeige“, vino auch „Wein“, bajar zuerst „hinuntergehen“, contar „zählen, erzählen“, refugio auch „Schutzraum“.
- Tests: Die Reihe hält alle Regeln aus docs/REIHEN.md ein; die Prüfung „ohne Reihen kein Abschnitt“ leert dafür ausdrücklich die Liste, der Browsertest zum Niveau sortiert nur die Einzeltexte (die Karte der Reihe steht darüber). Speicherstand unverändert.

## 24.98.0
**Erste Reihe: „Natten på Sveavägen“ (Schwedisch, B2, sechs Teile).**
- **Der Mord an Olof Palme, erzählt wie es geschah:** Fredag kväll (28.2.1986), Natten, 33-åringen, Spåret (die PKK-Spur unter Hans Holmér), Rättegången (Christer Pettersson, verurteilt und freigesprochen 1989), Ett namn (Stig Engström, benannt am 10. Juni 2020). Je Teil 180 bis 205 Wörter, Präsens, Datumszeile, „Bisher“, Vorschau auf den nächsten Teil, drei Fragen auf Deutsch und Schwedisch, zwei Sätze zum Übernehmen, Quellen.
- **Stand von heute:** Am 18. Dezember 2025 hat Oberstaatsanwalt Lennart Guné entschieden, dass die Beweise nicht reichen, um Engström als Täter zu benennen; die Ermittlung bleibt eingestellt. Der letzte Teil endet damit: Der Mord ist ungeklärt.
- **Fakten geprüft** an Polizei (Palmeutredningen), Wikipedia (Zeitleiste der Nacht nach dem Bericht der Juristenkommission), SVT, Sveriges Radio und Göteborgs universitet; keine erfundenen Figuren, keine erfundenen Zitate.
- **Wörterbuch:** 212 neue Einträge (Straßen und Namen, Recht und Ermittlung: åklagare, tingsrätt, hovrätt, häkte, vittneskonfrontation …); neue Verben mit geprüften Formen (döma, släppa, misstänka, begrava, räcka, utlysa in Gruppe 2; frikänna; hämnas).
- Personen und Wörter der Reihe erscheinen Teil für Teil; Titel späterer Teile bleiben bis dahin verdeckt.
- Tests: Die Reihe hält alle Regeln aus docs/REIHEN.md ein; Browsertest mit Testreihe neben der echten. Speicherstand unverändert.

## 24.97.0
**Rahmen für Reihen: Lesetexte in Fortsetzungen. Inhalte kommen in Paketen.**
- **Reihen in „Lesen und Hören“:** über den Einzeltexten, je Reihe eine Karte mit Thema, Niveau, Erzählform („Wie es geschah“, „Mit erfundener Figur“ …) und Fortschritt als Striche. Tipp auf eine begonnene Reihe öffnet gleich den nächsten Teil, sonst die Übersicht.
- **Übersicht:** Einleitung in der Zielsprache mit „Auf Deutsch“ (bei „Grundlagen“ deutsch), „Was ist echt?“, die Teile als Schiene wie in „Dein Weg“, Personen und Wörter der Reihe. Titel späterer Teile, Personen und Wörter erscheinen erst, wenn du so weit bist. Gelesene Teile lassen sich jederzeit noch einmal lesen, die Fragen noch einmal beantworten; das beste Ergebnis bleibt.
- **Teil:** der gewohnte Leser (Vorlesen, „Nur hören“, Antippen, Fragen, „Ins Tagwerk“, Lückentext), dazu Datumszeile, ab Teil 2 „Bisher“ (zwei Sätze, bei „Grundlagen“ deutsch), am Ende „Im nächsten Teil“ mit einem Satz Vorschau und die Quellen. Fragen bei „Fortgeschritten“ in der Zielsprache, wenn der Teil sie mitbringt.
- **Reihenfolge:** Ein Teil gilt als gelesen, sobald du zu den Fragen gehst (Knopf oder Ende des Vorlesens); dann öffnet sich der nächste. Keine Wartezeit.
- **Heute:** Fortsetzung statt Fundstück, solange eine Reihe offen ist, in den letzten sieben Tagen gelesen wurde und heute noch kein Teil dran war.
- Gelesene Teile liefern Lesetext-Lücken wie Einzeltexte, beschriftet mit dem Namen der Reihe.
- Noch ohne Inhalte: Der Abschnitt erscheint mit dem ersten Paket. Konzept, Erzählformen und Themen mit Noten in IDEEN.md, Aufbau und Regeln für die Pakete in docs/REIHEN.md.
- Tests: Regeln für jedes Paket (Aufbau, Länge, Textstellen, Nachschlagbarkeit, Personen und Wörter je Teil), Rahmen mit einer Testreihe im Node und im Browser. Speicherstand unverändert (Fortschritt im vorhandenen Speicher der Lesetexte).

## 24.96.0
**Kopf am Rundenende: Abstände neu gemessen.**
- **Titel und Zuruf:** „Tagwerk erledigt“ steht enger am Zuruf (7 statt 13 px von der Grundlinie zur Versalhöhe), es gehört zu ihm und schwebte vorher. Das Ergebnis bleibt etwas weiter weg (14 px), dort brauchen die Unterlängen des Zurufs (p, g, y) Luft. Der Textblock ist damit 63 statt 70 px hoch und steht mittig zum Stempel.
- **Leiste je Aufgabe:** gehört zum Ergebnis und steht jetzt näher am Kopf (16 px) als an der Etappe darunter (22 px). Vorher klebte die Etappe mit 12 px an der Leiste.
- **Siegel:** Der Text steht 18 px von den Zacken (vorher 14). Ein hängendes ¡ hat so 9 statt 5 px Luft.
- Größen bleiben: Titel 14 px grau, Zuruf 28 px, Ergebnis 16 px dunkel. Geprüft auch mit 15 und 14 px in Grau: eleganter, aber das Ergebnis tritt zu weit zurück.
- Test: Leiste näher am Kopf als an der Etappe, Titel enger am Zuruf als das Ergebnis. Speicherstand unverändert.

## 24.95.0
**Bei „Fortgeschritten“ die ganze Aufgabe in der Zielsprache; Ergebnis im Kopf des Rundenendes.**
- **Ergebnis am Rundenende:** „7 von 12 auf Anhieb richtig.“ steht jetzt im Kopf unter dem Zuruf, in derselben Textspalte wie „Tagwerk erledigt“, und nicht mehr unter der Etappe an der Seitenkante. Der Zuruf antwortet auf genau diese Zahl. Danach folgen die Leiste je Aufgabe und die Etappe. Ohne beantwortete Aufgabe bleibt es beim großen Titel.
- **Urteil nach dem Prüfen** bei „Fortgeschritten“: Rätt, Nästan rätt, Fel, Lösning; Correcto, Casi correcto, Incorrecto, Solución; Treffer in Folge „3 i rad“, „3 seguidas“. Die Farbe trägt die Bedeutung, das Deutsche steht im title. „Andere Norm“ bleibt deutsch. Ein Tipp auf die Anweisung zeigt auch das Urteil deutsch.
- **Schreibaufgabe** bei „Fortgeschritten“: alle 44 Aufgaben in beiden Sprachen („Vad äter och dricker du till frukost, och har det alltid varit så?“, „¿Qué harías si te tocara la lotería?“), Wörter antippbar, ¿ hängt vor der Kante. „Auf Deutsch“ stellt die deutsche Fassung darunter, die zielsprachige bleibt als Wortvorrat stehen; der angefangene Text bleibt. Anweisung „Skriv 4–6 meningar på svenska“, „Escribe de 4 a 6 frases en español“. Entwürfe und gespeicherte Texte behalten ihre Aufgabe (das Deutsche bleibt Schlüssel).
- **Bonus am Rundenende:** „Skriv en egen mening med …“, „Escribe una frase propia con …“.
- Wörterbuch: 41 neue Einträge (frukost, humör, missöde, hittegodsavdelningen, recension, infancia, percance, reseña, objetos perdidos …), Wendungen bei lär, stället, cuenta, habla, marcado, tocar, dejar, hábito.
- Sichtprüfung: `npm run sicht -- --niveau fort` zeigt alle Ansichten mit diesem Niveau.
- Tests: Urteil je Niveau und Sprache, alle Schreibaufgaben übersetzt und nachschlagbar, Ansicht mit und ohne Deutsch, „Auf Deutsch“ im Browser behält den Text, Ergebnis im Kopf in einer Spalte mit dem Titel.
- Doku: ARCHITECTURE.md, IDEEN.md, CLAUDE.md, README.md. Speicherstand unverändert.

## 24.94.0
**¡ und ¿ hängen vor der Kante; Durchsicht: was in die Zielsprache gehört.**
- **Ausrichtung:** Beginnt eine große Zeile mit ¡ oder ¿, steht das Zeichen links vor der Kante, und die Buchstaben fluchten mit der Zeile darüber oder darunter, wie Anführungszeichen im Satz. Vorher stand „¡Poco a poco!“ 9 px rechts von „Tagwerk erledigt“, „¿Qué tal?“ 13 px rechts vom Datum (Noto Serif). Gilt für Gruß, Zuruf, Hörrunde und Titel der Lesetexte, nicht für Fließtext und Aufgaben. Die Breite wird in der Schrift des Geräts gemessen; das Zeichen bleibt im antippbaren Wort.
- **Zielsprache je Niveau:** die ganze App durchgesehen, Vorschläge mit Noten und eine Regel für die Stufen in IDEEN.md. Die Woche auf „Heute“ bekommt keine Kürzel, die gemeinsamen Kalender bleiben deutsch.
- Tests: ¡ und ¿ nur am Zeilenanfang, im antippbaren Wort, im Zuruf; im Browser fluchtet „F“ von „¡Feliz Nochebuena!“ mit dem Datum, auch in breiter Schrift.
- Doku: ARCHITECTURE.md, IDEEN.md, CLAUDE.md. Speicherstand unverändert.

## 24.93.0
**Zuruf am Rundenende in der Zielsprache, neben dem Stempel.**
- **Was oben steht:** links der Stempel, rechts daneben klein „Tagwerk erledigt“ oder „Runde beendet“ und groß ein Zuruf in der Zielsprache, antippbar. Der große deutsche Titel entfällt, ebenso „Fehlerfrei“: Das sagen schon Ergebnis und Zuruf. Wesentliches bleibt deutsch („1 von 12 auf Anhieb richtig.“), der Zuspruch steht nur einmal da, in der Zielsprache. Das spart eine Zeile und nutzt den Platz rechts vom Stempel.
- **Zurufe nach dem Ergebnis auf Anhieb:** fehlerfrei „Felfritt!“, „Klockrent!“ / „¡Impecable!“, „¡De diez!“; ab 80 % „Bra jobbat!“, „Snyggt!“, „Starkt!“ / „¡Bien hecho!“, „¡Muy bien!“, „¡Genial!“; ab 50 % „Det går framåt!“, „Helt okej!“ / „¡Vas bien!“, „¡Poco a poco!“; darunter „Bra kämpat!“, „Ge inte upp!“ / „¡Ánimo!“, „¡A seguir!“. Antworten in der anderen Norm zählen nicht als fehlerfrei.
- **Abstände:** Textblock mittig zum Stempel, 16 px daneben; das Siegel an Etappentagen steht mit seinem Kreis genau dort, wo sonst der Stempel steht, und hält Abstand zur Karte darunter. Ohne Stempel (Runde ohne Etappe) steht der Textblock allein.
- **CI:** Der Test mit breiter Schrift erlaubt jetzt bis 12 px (Untergrenze von fitGreeting); DejaVu Serif auf dem GitHub-Server landete bei 13,9 px.
- Kalenderkürzel: alle Varianten als Bild gezeigt, noch angehalten (IDEEN.md).
- Wörterbuch: 11 neue Einträge (felfritt, klockrent, framåt, kämpat, impecable, ánimo …), Wendungen bei upp, helt, diez, seguir.
- Doku: ARCHITECTURE.md, IDEEN.md. Tests: Zuruf je Ergebnis, alle Wörter nachschlagbar, Kopf am Rundenende, Etappe direkt darunter, andere Norm kein „fehlerfrei“.
- Speicherstand unverändert.

## 24.92.0
**Mehr Zielsprache je nach Niveau: Serie im Kopf ab „Mittel“, Anweisungen der Aufgaben bei „Fortgeschritten“.**
- **Serie im Kopf** (ab „Mittel“, das ist auch die Vorgabe): „5 dagar i rad“, „5 días seguidos“; am ersten Tag „Serien börjar i dag“ bzw. „Hoy empieza la racha“; wenn nach dem Pausetag heute ein Tagwerk nötig ist „Öva i dag!“ bzw. „¡Hoy toca!“. Bei „Grundlagen“ bleibt es deutsch, vorgelesen wird immer deutsch.
- **Anweisungen** (bei „Fortgeschritten“): „Fyll i luckan“, „Översätt till svenska“, „Sätt orden i rätt ordning“, „Hitta felet“; „Completa el hueco“, „Traduce al español“, „Ordena las palabras“, „Encuentra el error“ und so fort für alle Aufgabenarten, auch Uhrzeiten, Preise und Lesetext-Lücken („Ur ”Vasaloppet”“, „Del texto «La siesta»“). Gepunktet unterstrichen; ein Tipp zeigt die Anweisung dieser Aufgabe deutsch.
- Was deutsch bleibt (Leiste, Knöpfe, Statistik, Regeln, Erklärungen), steht jetzt als Grundsatz in CLAUDE.md.
- Kalenderkürzel angehalten: Einzelne Buchstaben sind mehrdeutig (auch das schwedische M T O T F L S), das spanische X für miércoles ist nicht zu erraten; Vorschlag in IDEEN.md: zwei Buchstaben.
- Doku: CLAUDE.md, ARCHITECTURE.md, IDEEN.md. Tests: Serie je Niveau, Anweisungen je Niveau mit Tipp, jede mögliche Anweisung hat eine Übersetzung.
- Speicherstand unverändert.

## 24.91.0
**Datum im Kopf in der Zielsprache, Fenster nach unten wegziehen, Gruß passt auch in breiten Schriften.**
- **Datum:** „lördag 28 november“ bzw. „sábado, 28 de noviembre“ statt „Samstag, 28. November“, Wochentag und Monat antippbar. Acht fehlende Namen im Wörterbuch ergänzt (tisdag, onsdag, januari, april; jueves, febrero, abril, mayo).
- **Fenster wegziehen:** Wörterbuch, Themenblatt und die anderen Fenster folgen dem Finger nach unten und schließen ab 80 px oder bei schnellem Wischen; ein kurzer Zug federt zurück. Bisher lud der Browser dabei die Seite neu. Solange ein Fenster offen ist, gibt es kein Neuladen durch Herunterziehen, und Scrollen im Fenster läuft nicht auf die Seite darunter über.
- **Behoben (CI rot nach 24.90.0):** „¡Feliz Nochebuena!“ mit Stern brach in der CI (Linux mit DejaVu Serif, deutlich breiter als die Schriften auf Handys) trotz zwei kleinerer Stufen um. Der Gruß bricht jetzt nie um und wird im Verhältnis kleiner, wenn er zu breit ist. Der Browser-Test prüft die tatsächliche Textbreite und läuft zusätzlich mit DejaVu Serif.
- Vorschläge, was je nach Niveau noch in die Zielsprache kann, bewertet in IDEEN.md; dazu die Vorschau des Zurufs am Rundenende (drei Varianten), deine Wahl.
- Doku: ARCHITECTURE.md, IDEEN.md. Tests: Datum je Sprache, alle Namen nachschlagbar, die Zahl nicht antippbar; Fenster wegziehen (kurz, lang, nach oben) im Browser.
- Speicherstand unverändert.

## 24.90.0
**Feiertagsgrüße je Sprache mit kleinem Zeichen, Stempel wie von Hand, Funken nach fehlerfreien Runden.**
- **Feiertage:** 15 schwedische und 16 spanische Grüße, an manchen über mehrere Tage. Schwedisch: Semmeldags! (Fettisdagen), Våffeldags!, Glad påsk! (Påskafton bis Annandag), Glad valborg!, Glad nationaldag!, Glad midsommar!, Håll för näsan! (Surströmming), Kanelbulle?, Mårtensgås?, Trevlig advent! an allen vier Adventssonntagen, Glad lucia!, Lillejulafton!, God jul! (24. bis 26.), God fortsättning! (27. bis 30.), Gott nytt år! (31. bis 6. Januar). Spanisch: ¡Feliz Año Nuevo!, ¡Feliz año!, ¡Felices Reyes!, ¡Feliz Carnaval!, ¡Felices Fallas!, ¡Feliz Pascua!, ¡Feliz Sant Jordi!, ¡Feliz San Juan!, ¡Viva México!, ¡Viva Chile!, ¡Hoy es fiesta! (12. Oktober), ¡Feliz Nochebuena!, ¡Feliz Navidad!, ¡No te fíes hoy! (Inocentes), ¡Felices fiestas!, ¡Feliz Nochevieja!.
- Bisher stand am Festtag der Beispielsatz aus dem Fundstück als Gruß da, darunter „una batalla de tomates“ und „el Día de Muertos“. Feste ohne passenden Gruß (La Tomatina, Día de Muertos, Alla helgons dag) bekommen jetzt den gewöhnlichen. Fällt Lucia auf einen Adventssonntag, gilt Lucia (2026 der dritte Advent).
- **Zeichen zum Gruß:** Kerze (Advent, Lucia), Stern (Weihnachten, Reyes), Feuerwerk (Silvester, Neujahr), Sonne (Mittsommer), Feuer (Valborg, Fallas, San Juan). Beim ersten Öffnen von „Heute“ am Tag bewegt es sich einmal: Die Flamme flackert, der Stern funkelt auf, die Strahlen gehen auf.
- **Passt in eine Zeile:** Wie breit ein Gruß ist, hängt an der Schrift des Geräts. Bricht er um, wird er eine Stufe kleiner, höchstens zwei („¡Feliz Nochebuena!“ mit Stern auf 360 px).
- **Stempel wie von Hand:** Jeden Tag ein wenig anders gedreht (−6° bis +6°), beim Rundenende setzt er mit leichtem Druck auf. Nach einer fehlerfreien Runde (ab drei Aufgaben) und an Etappentagen springen danach kurz acht Funken in der Sprachfarbe vom Rand.
- Alles Bewegte ist aus, wenn das System „Bewegung reduzieren“ meldet.
- Wörterbuch: 16 neue Einträge (semmeldags, lillejulafton, fortsättning, nochebuena, fiarse …), darunter viva und fallas in der Bedeutung des Grußes; håll ergänzt (håll för näsan!).
- Doku: CLAUDE.md (deine Linie: kleine Freuden und leichte Bewegung gern, kein Konfettiregen), ARCHITECTURE.md, IDEEN.md. Tests: Grüße je Datum und Vorrang, alle Wörter nachschlagbar, Zeichen nur beim ersten Mal bewegt, Stempel und Funken; im Browser „¡Feliz Nochebuena!“ in einer Zeile auf 360 px.
- Speicherstand unverändert.

## 24.89.0
**Gruß auf „Heute“ jeden Tag anders, Thema öffnet zuerst das Themenblatt.**
- **Gruß:** Bisher stand je Tageszeit immer derselbe da. Jetzt kommt jeden Tag ein anderer, innerhalb der Tageszeit derselbe: 30 schwedische und 27 spanische, etwa Morrn!, Kaffe först?, Tjena!, Nattuggla?; ¡Buen día!, ¿Un cafecito?, ¿Qué tal?, ¡Qué tarde es!. Dazu die Wochentage (Måndag igen!, Glad lillördag! am Mittwochabend, Fredagsmys!, ¡Ya es viernes!, ¡Buen finde!), am frühen Nachmittag jeden zweiten Tag Dags för fika? bzw. ¿Ya has comido?, sehr früh Tidigt ute! bzw. ¡Qué madrugón!.
- **Je nach Anlass:** nach drei und mehr Tagen ohne Üben Länge sen! bzw. ¡Cuánto tiempo!, nach dem Tagwerk Bra jobbat! bzw. ¡Bien hecho!, beim zweiten Besuch am Tag Hej igen! bzw. ¡Hola de nuevo!, am allerersten Tag Nu kör vi! bzw. ¡Empezamos!. Feste gehen weiter vor (Glad lucia!).
- **Jedes Wort ist antippbar,** Wendungen stehen beim tragenden Wort im Wörterbuch (länge sen = lange nicht gesehen, ¿qué tal? = wie geht's?, ¡arriba! = auf geht's). 20 neue Einträge, 10 ergänzte. Auf schmalen Geräten (360 px) ist der Gruß eine Stufe kleiner und bleibt in einer Zeile.
- **Thema auf „Heute“:** Antippen unter „Höchste Fehlerquoten“ öffnet jetzt das Themenblatt mit Regel, Beispielen und typischem Fehler, von dort „10 Aufgaben üben“. Bisher ging es gleich in die Übung.
- **Behoben:** Im Spanischen stand der Wochenstreifen neben dem Gruß 16 px zu hoch. Die Felder mit spanischem Tagwerk heißen intern „de“, und dieselbe Klasse trägt der deutsche Satz in den Aufgaben, samt Abstand darunter. Der Browser-Test zum Kopf läuft jetzt in beiden Sprachen.
- Vorschläge für mehr Charakter (Zuruf am Rundenende, unübersetzbare Wörter, Datum in der Zielsprache, Stempel wie von Hand und andere) bewertet in IDEEN.md, deine Entscheidung.
- Doku: ARCHITECTURE.md, IDEEN.md. Tests: Gruß je Tag und Tageszeit, Wochentage, Vorrang der Anlässe, alle Wörter nachschlagbar, höchstens 16 Zeichen; Thema auf „Heute“ öffnet das Themenblatt.
- Speicherstand unverändert.

## 24.88.0
**Paket 8: neues Thema „Feste Verbindungen“, je 49 Sätze (18 B1, 31 B2), mit benanntem Verbfehler.**
- **Warum:** Verb und Nomen gehören fest zusammen, und das deutsche Verb führt oft in die Irre: eine Entscheidung treffen heißt fatta ett beslut und tomar una decisión, nicht träffa und nicht hacer. Bisher standen solche Verbindungen als Auswahl unter den Konnektoren; dort wählte man zwischen drei Wörtern, statt das Verb selbst zu finden.
- **Was geübt wird:** im Schwedischen etwa ta körkort, vidta åtgärder, äga rum, utgöra ett hot, dra slutsatser, hålla tummarna, slå rekord, ge upphov till; im Spanischen etwa cometer un error, dar un paso, sacar conclusiones, prestar atención, tener lugar, echar un vistazo, hacer hincapié, plantear un problema. Die 21 schwedischen und 20 spanischen Verbindungen aus den Konnektoren sind darin aufgegangen, als ganze Sätze. Wortschatz-Thema wie Redewendungen und falsche Freunde: Ein anderes Wort in der Lücke zählt beim Thema als Fehler.
- **Falsches Verb beim Namen:** Steht in der Lücke oder in deiner Übersetzung ein anderes Verb, heißt es zuerst „„ett beslut“ geht nicht mit göra.“, danach die richtige Verbindung aus der Erklärung. Verben, die auch gehen (ta ett beslut, presentar una denuncia), stehen in den Alternativen und gelten.
- **Fehler finden:** 14 schwedische und 15 spanische neue Aufgaben aus den typischen Lehnübersetzungen (Han gjorde körkort, El árbitro hizo un error, Konferensen tar plats). Sie stehen mit dem neuen Zeichen `falsch:` in den Alternativen; ein Test prüft, dass sie nie als richtig gelten.
- **Konnektoren** heißen jetzt nur so und haben je 21 neue Fälle statt der Verbindungen (annars, i stället, antingen … eller, ju … desto, utan att, nämligen; por eso, como si, sin que, por mucho que, a menos que, a medida que), je Sprache 42 und 43.
- **Abwechslung:** 40 % neue Inhaltswörter im Schwedischen, 41 % im Spanischen, im Schnitt 9,3 und 11,6 Wörter. Dafür bekamen 22 schwedische und 44 spanische Sätze genauere Wörter (om sammanslagningen, till kräftskivan, i skärgården; malecón, ensayo clínico, ermita románica). Alle 96 neuen erzeugten Fassungen gelesen.
- **Wörterbuch:** 168 schwedische und 144 spanische Einträge, dazu die Nomen-Lesart von acuerdo (Abkommen) und estudio (Studie), die bisher nur als Verbform erschienen. 18 schwedische und 31 spanische Verben mehr mit abgeleiteten Formen; zusammengesetzt mit vid- (vidta wie ta), klippa, täcka und framställa nach Gruppe 2, bete nach Gruppe 3. frös bekommt kein erfundenes Passiv „fröss“ mehr.
- Doku: CONTENT.md (Zeichen `falsch:`, Lehren aus Paket 8), ARCHITECTURE.md, CLAUDE.md, IDEEN.md (Lagebild, Paket 8 erledigt, Relativsätze als Nächstes).
- Tests: Anzahl und Niveau, Erklärung beginnt mit der Verbindung, `falsch:` nur in der Lücke und nie richtig, Aufgaben „Finde den Fehler“, benanntes Verb bei Lücke und Übersetzen, keine Verbindungen mehr unter den Konnektoren.
- Speicherstand unverändert. Was du unter „Konnektoren“ geübt hast, bleibt dort gezählt.

## 24.87.0
**Paket 7: 72 neue schwedische B2-Sätze in sechs Themen (Durchsicht vom 28.11.).**
- **Warum:** Schwedisch hatte seit Paket 4 (24.59) keine neuen Sätze bekommen und wäre zuerst leergelaufen, rechnerisch Ende März 2027. Mit 461 statt 389 Sätzen auf B1/B2 reicht es jetzt bis Ende April, Spanisch bis Mitte Mai.
- **Je 12 Sätze** in Wortstellung im Nebensatz, Inversion & „inte“, Präteritum oder Perfekt, Partikelverben, sin/sitt/sina und Zukunft & Modalverben. Sachgebiete gemischt: Arbeit und Gewerkschaft, Wohnen, Gesundheit und Versicherung, Medien, Politik und Gemeinde, Polizei und Gericht, Natur (allemansrätt, Fjäll). Im Schnitt 9,9 Wörter, 40 % neue Inhaltswörter (150 neue Grundformen), nur ein Satz beginnt mit „jag“.
- **Für die Wortkästchen** (Nebensatz, Inversion, Partikelverben) stehen alle richtigen Reihenfolgen derselben Wörter in den Alternativen. Alle 174 neuen erzeugten Fassungen gelesen.
- **Fehler finden** bekommt vier neue Aufgaben aus „sin/sitt/sina“ (Lena och sin bror, Läraren och sina kollegor, att sin sambo, om sin forskargrupp).
- **Wörterbuch:** 233 schwedische Einträge, fast nur Grundformen und Nomen mit bestimmter Form; die Verbformen leitet es seit 24.86 selbst ab (28 Verben mehr, darunter die starken sprida, dyka, anlägga, inse). Eine Wendung als Bedeutung (Müll trennen) zählt jetzt auch als Verb.
- Doku: IDEEN.md (Lagebild, Paket 7 erledigt, Kollokationen als Nächstes), CONTENT.md (Lehren aus Paket 7).
- Speicherstand unverändert.

## 24.86.0
**Das Wörterbuch leitet Verbformen ab, der Wörterbuch-Test prüft auch Alternativen und erzeugte Fassungen (Durchsicht vom 28.11.).**
- **Vorher** bildete das Wörterbuch Formen nur für die 48 spanischen Verben der Übungsformen, in vier Zeiten, und für die 22 schwedischen Verben aus „Präteritum oder Perfekt“; alles andere stand von Hand da oder fehlte. 170 schwedische und 209 spanische Wörter aus Alternativen und erzeugten Fassungen ließen sich nicht nachschlagen, obwohl sie nach dem Prüfen unter „Auch richtig“ stehen.
- **Jetzt** bildet es die Formen aller Verben, die es kennt: 330 spanische mit allen einfachen Zeiten in sechs Personen (auch Futur, Konditional, Subjuntivo auf -ra und -se, Gerundium, Imperativ, vosotros), mit Stammwechsel (sintió, durmamos), Rechtschreibung (busqué, conozco, sigo, construyo, envío) und Zusammensetzungen (mantuve, devuelto); 320 schwedische mit Präsens, Präteritum, Supinum, Partizip und Passiv, die Gruppe aus den Formen, die schon dastehen, starke Verben aus einer Liste, auch zusammengesetzt (förstod, översatte). Dazu Verben mit angehängten Pronomen (explicártelo, dígame, concentrarme). Neues Modul `src/js/verbformen.js`, das auch Prüfung und Übungsformen nutzen: Eine Konjugation statt drei.
- **Neu von Hand:** 95 spanische und 154 schwedische Einträge, vor allem Grundformen (aclarar, enviar, sentir, prata, fixa, tänka), Nomen und Adverbien. Verbformen trägt man nicht mehr von Hand ein, nur die Grundform.
- **Zwei Lesarten:** Ist eine abgeleitete Verbform zugleich Mehrzahl eines Wortes (unas: una oder unir; cuentas: cuenta oder contar), zeigt das Wörterbuch beide. Bedeutet die Form mit se etwas anderes, steht es dabei (llama: anrufen; llamarse = heißen).
- **Nebenbei behoben:** Verben auf -estar galten als Zusammensetzung von estar (contestar → „contestuviera“), darum fehlte dort die Fassung auf -se. madrugar hatte „madrugé“. In „Finde den Fehler“ wurde aus „para que no haya malentendidos“ der Fehler „no ha“ statt „no hay“. Neun doppelte Wörterbuch-Schlüssel zusammengeführt (es galt stillschweigend nur der erste).
- **Mehr Aufgaben:** „Finde den Fehler“ kennt jetzt auch Verben mit Stammwechsel (encuentre, consiga, resuelva, llueva, haya), sieben Aufgaben mehr; Lesetext-Lücken finden rund 30 Wörter mehr mit Bedeutung. Eine neue erzeugte Fassung (lo notase).
- **Start:** Die rund 20 000 Formen entstehen kurz nach dem ersten Bild oder beim ersten Nachschlagen, nicht beim Start (sonst 25 ms mehr).
- Tests: alle Wörter aus Alternativen und erzeugten Fassungen nachschlagbar; Formen aller Verben gelesen (`tests/fixtures/verbformen.txt`, `node tools/verbformen.js --write`); Stammwechsel, Rechtschreibung, Zusammensetzungen, schwedische Gruppen, angehängte Pronomen, keine doppelten Schlüssel.
- Doku: ARCHITECTURE.md, CLAUDE.md (neues Modul, neuer Arbeitsschritt), IDEEN.md.
- Speicherstand unverändert.

## 24.85.0
**Satzzeichen und Wortgrenzen an einer Stelle (Durchsicht vom 28.11.).**
- **Vorher** gab es rund zwanzig eigene Zeichenlisten in Prüfung, Wörterbuch, Wortkästchen, Kombinationen, Schreiben, Nachsprechen und Anzeige, jede etwas anders: Die eine nahm den Doppelpunkt mit, die andere den Gedankenstrich, eine dritte nur Punkt, Komma, Ausrufe- und Fragezeichen.
- **Jetzt** stehen sie in `src/js/part_text.js`, das im Build zuerst kommt: Satz ohne Satzzeichen, Wort ohne Satzzeichen, Wort ohne Zeichen davor und danach, Wort in seine Teile zerlegt, Satzende. Ein Test meldet neue eigene Listen in anderen Dateien.
- **Geändert hat sich dabei nur:** Ein Doppelpunkt am Wortende und ein freistehender Gedankenstrich zählen jetzt überall als Satzzeichen. Im Wort bleibt der Doppelpunkt (tv:n, USA:s), wie es im Schwedischen sein muss. Alle Sätze, Alternativen, erzeugten Fassungen, Lesetexte und 40 Aufgaben je Generator vorher und nachher verglichen: Abweichungen nur bei den deutschen Sätzen mit Doppelpunkt, einem spanischen Satz mit Gedankenstrich und beim Nachschlagen von Wörtern mit Doppelpunkt am Ende (enkel:, köp:), die jetzt ohne Umweg gefunden werden.
- Doku: ARCHITECTURE.md, CLAUDE.md (neues Modul), IDEEN.md.
- Tests: Vergleich ohne Satzzeichen, Doppelpunkt im Wort, Wortkern und Wortteile, Satzende, Nachschlagen mit Satzzeichen, keine eigenen Zeichenlisten außerhalb von part_text.js.
- Speicherstand unverändert.

## 24.84.0
**Paket 6: neues Thema Spanisch „wohl“: Futur der Vermutung, 36 Sätze (12 B1, 24 B2).**
- **Warum:** Deutsches „wohl“ und „dürfte“ heißt im Spanischen oft Futur oder Konditional: Será el cartero (das wird wohl der Postbote sein), serían las cuatro (es war wohl vier). Bisher gab es dazu zwei Sätze. Im Schwedischen sind nog, väl und lär mit 17 Sätzen schon gut abgedeckt; darum nur Spanisch.
- **Was geübt wird:** Vermutung über jetzt im Futur (estará en la oficina, tendrá unos cuarenta años, estarán jugando), über gerade Geschehenes mit habrá + Partizip (habrá llovido, le habrá tocado la lotería, se habrán ido de vacaciones), über früher im Konditional (serían las cuatro, estaría nerviosa, sabría lo de …) und noch früher mit habría + Partizip (ya se habría marchado). Dazu offene Fragen (¿Qué hora será?, ¿Dónde se habrá metido?, ¡Lo que habrá costado!), die Sorge (¿No tendrá la gripe?), das Futur zum Einräumen (Será verdad, pero …) und unregelmäßige Formen (cabrán).
- **Beim Übersetzen gilt auch:** deber de mit Infinitiv (debe de ser, debía de estar) und probablemente mit Präsens; seguramente gilt überall wie probablemente. Das bloße Präsens bleibt falsch, weil der deutsche Satz „wohl“ sagt. Varianten aus Lateinamerika, wo sie üblich sind (feriado, alberca, embotellamiento, municipalidad).
- **Themenblatt** mit Übersicht in fünf Zeilen (Futur, habrá + Partizip, Konditional, habría + Partizip, deber de), Kachel unter „Fortschritt“, eigene Runde, Suchmuster für den Nachschub (¿qué hora será?, se habrá olvidado, serían las …). Kein „Fehler finden“: Das Präsens statt des Futurs ist richtiges Spanisch, nur ohne Vermutung.
- **Abwechslung** (`tools/vielfalt.js`): 33 % neue Inhaltswörter, die B2-Sätze 39 %, im Schnitt 10,4 Wörter (Paket 3, auch ein neues Thema: 32 %). Wortschatz aus Verwaltung, Arbeit, Gesundheit, Verkehr und Natur (talar, liquidez, matrícula, gestoría, atasco, tuberías, orilla …). Der erste Entwurf lag bei 15 %; die B2-Sätze sind darum neu geschrieben.
- **Erzeugte Fassungen:** 387 aus den neuen Alternativen, alle gelesen, keine falsch. Dabei fiel ein Fehler im Kombinieren auf: Ein Komma vor einer angehängten Stelle ging verloren („… la madrugada más o menos“). Behoben; in den Fassungen aus 24.83.0 kam der Fall nicht vor.
- Wörterbuch: 107 neue Einträge; aprobado heißt jetzt auch „bestanden“, dirección auch „Leitung“, campo auch „Fachgebiet“, pienso auch „Tierfutter“; será, estará, tendrá mit der Bedeutung als Vermutung.
- Doku: CONTENT.md (Regeln für das Thema), ARCHITECTURE.md, IDEEN.md (Paket 6 erledigt, als Nächstes Paket 7).
- Tests: Thema mit 36 Sätzen und Übersicht, jede Lücke eine Form der Vermutung, deber de, probablemente und seguramente gelten, das Präsens nicht, Lückenfüllungen aus den Alternativen; Komma vor angehängter Stelle.
- Speicherstand unverändert.

## 24.83.0
**Kombinationen von Alternativen gelten von selbst, -se wie -ra, ESLint 10.**
- **Kombinationen:** Bisher musste jede Kombination von Alternativen einzeln dastehen. „Det var hans idé att lyfta frågan under mötet“ war falsch, obwohl „lyfta frågan på mötet“ und „ta upp frågan under mötet“ galten. Jetzt liest die App jede Alternative als Änderung am Zielsatz und lässt Alternativen, die verschiedene Stellen ändern, auch zusammen gelten. Was eine Alternative zusammen ändert, bleibt zusammen (la sesión … tensa); Stellen, die sich berühren, und Alternativen mit mehr als zwei geänderten Stellen kombiniert sie nicht. Schwedisch: 242 neue Fassungen in 137 Sätzen.
- **-se wie -ra:** Zu jeder Fassung mit Subjuntivo auf -ra gilt die auf -se: lloviese, llegasen, hubiésemos, auch hubiese im Hauptsatz einer Bedingung in der Vergangenheit (Si me hubieras avisado, te hubiese recogido; die RAE lässt das zu und bevorzugt -ra). Erkannt werden nur Formen, die sich aus einem Verb des Wörterbuchs bilden lassen, nicht para, ahora oder era. Spanisch mit den Kombinationen: 282 neue Fassungen in 150 Sätzen.
- **Alle 536 erzeugten Fassungen gelesen, 12 falsch und ausgeschlossen:** „Har du redan ätit än?“ (redan und än doppelt), fuese als „draußen“ (Fuera llueve a cántaros, fuera de la nevera) und quisiese als höfliche Bitte (Quisiera un café). Sie stehen mit `nicht:` in den Alternativen. Ändern sich Sätze, listet ein Test die neuen Fassungen zum Lesen.
- **Start so schnell wie vorher:** Gerechnet wird je Satz beim ersten Zugriff, nicht beim Start für alle. Das Wörterbuch wird jetzt vor der Satzbank aufgebaut, weil die -se-Formen das Verb daraus brauchen.
- **ESLint 10.16.0 statt 9.39.5:** Version 9 wird nicht mehr gepflegt. Nur ein Werkzeug für die Tests; gleiche Regeln, keine Funde.
- Doku: CONTENT.md (Kombinationen, -se, `nicht:`), ARCHITECTURE.md, IDEEN.md (Ideen 5 und 5a umgesetzt), CLAUDE.md (Arbeitsweise bei geänderten Inhalten).
- Tests: Kombination an verschiedenen Stellen, gemeinsam Geändertes bleibt zusammen, berührende und zu große Änderungen nicht; Großschreibung und Satzzeichen erzeugter Sätze; -se gilt, auch hubiese im Hauptsatz; keine -se-Form aus para, ahora, era; jeder `nicht:`-Eintrag trifft eine Fassung; keine Fassung mischt Normen oder wiederholt eine vorhandene; Liste aller erzeugten Fassungen (`tests/fixtures/kombinationen.txt`, `tools/kombinationen.js`).
- Speicherstand unverändert.

## 24.82.0
**Feinschliff Perfecto/Indefinido: „Andere Norm“ statt „fast richtig“, beide Formen nebeneinander statt Fließtext, nichts mehr rot bei richtigem Spanisch, Regelblatt nach Signalwort.**
- **Normangabe als Teil der Frage:** „wie in Spanien“ steht mit Rahmen und kräftig neben der Anweisung, nicht mehr in derselben Fläche wie die Hinweise („Grundform: ver“). Wer sie übersieht, beantwortet eine andere Frage.
- **„Andere Norm“ statt „Fast richtig“.** Die Antwort ist richtiges Spanisch, nur nicht das Gefragte; „fast richtig“ hieße, an der Form fehle etwas.
- **Beide Formen nebeneinander statt zweier Sätze:** Spanien *he perdido* (gefragt), darunter Lateinamerika *perdí* (deine), dann ein Satz: „„Esta mañana“ gehört zu heute, darum in Spanien Perfecto.“ Für hoy jetzt „„Hoy“ läuft noch“ statt des Zirkels „„Hoy“ gehört zu heute“.
- **Nichts mehr rot bei richtigem Spanisch:** Beim Übersetzen war deine Form durchgestrichen und die Lösung rot unterkringelt. Jetzt steht deine Antwort unverändert da und die Lösung der gefragten Norm ohne Markierung; den Unterschied zeigt das Formenpaar.
- **Rundenende ehrlich:** Eine Antwort in der anderen Norm war „Fehlerfrei, alle 10 auf Anhieb richtig“. Jetzt: „9 von 10 auf Anhieb richtig, 1 in der anderen Norm.“ Beim Thema steht „Andere Norm, gefragt war Spanien“.
- **Regelblatt nach Signalwort statt nach Region:** drei Zeilen (ayer, en 2018 · hoy, ya · nunca, este año) mit beiden Normen je Zeile, statt „Lateinamerika“ zweimal; kürzere Einleitung („Die Zeitangabe entscheidet …“), Beispiel ohne Umbruch mitten in der Wendung (nunca he ido · nunca fui).
- Doku: ARCHITECTURE.md.
- Tests: Formenpaar und Begründung, keine Streichung und keine Markierung, „Hoy“ läuft noch, Rundenende ohne „Fehlerfrei“, Grund am Rundenende, Regelblatt nach Signalwort.

## 24.81.0
**Perfecto/Indefinido nach der lerntheoretischen Prüfung überarbeitet: jede Normangabe zählt, das Signalwort steht in der Erklärung, zweiter Versuch nach der falschen Norm, 24 Sätze mit zwei Zeitrahmen.**
- **Normangabe nur, wo sie etwas ändert.** In 20 Erfahrungssätzen (nunca, alguna vez, todavía no) gilt in Lateinamerika beides; dort änderte „wie in Lateinamerika“ nichts. Das waren 32 % aller Normangaben, und ein Hinweis, der oft folgenlos bleibt, wird überlesen. Diese Sätze fragen jetzt immer „wie in Spanien“ ab, „wie in Lateinamerika“ kommt nur noch bei Sätzen mit klarem Gegensatz. Gespeicherte Aufgaben aus 24.80.0 werden beim Laden umgestellt.
- **Signalwort statt allgemeiner Regel:** „„perdí“ ist die Form aus Lateinamerika. In Spanien steht hier Perfecto: „Esta mañana“ gehört zu heute.“ Ebenso „„Este verano“ läuft noch“, „„nunca“ reicht bis jetzt“ und für Lateinamerika „auch mit „esta tarde““. Genommen wird das Signalwort, das der Lücke am nächsten steht, davor bevorzugt.
- **Zweiter Versuch:** Eine Antwort der anderen Norm kommt wie eine falsche gleich noch einmal, als Lücke mit derselben Norm („gleich noch einmal, dann morgen wieder“). Erst der Abruf nach der Korrektur setzt sie fest. Sie bleibt „fast richtig“, für die Wiederholung „knapp“.
- **24 neue Sätze mit zwei Zeitrahmen** (12 B1, 12 B2): eine Hälfte abgeschlossen (ayer, el lunes, en 2015), die andere bis jetzt (hoy, esta mañana, hace un rato, nunca). Ayer llovió todo el día, pero hoy por fin ha salido el sol; Esta mañana Lucía ha dado la presentación que preparó la semana pasada. 19 mit klarem Gegensatz, 5 mit Erfahrung. Der Gegensatz steckt in einer Aufgabe: Wer nur eine Zeit kennt, kommt nicht durch. Bei „wie in Lateinamerika“ kommt die Lücke im Satz dieser Norm, an derselben Stelle. Die Wörter heißen in Spanien und Lateinamerika gleich; darum nur 13 % neue Inhaltswörter (`tools/vielfalt.js` will 40 %, hier mit Absicht).
- Wörterbuch: 25 neue Einträge (sonado, acostamos, sucursales, maratón, comprometido, empatamos …); pasó, pasado und encuentra mit der Bedeutung aus den neuen Sätzen (verbringen, se encuentra mejor), salido mit „ha salido el sol“.
- Stand des Themas: 93 Sätze, 30 mit klarem Gegensatz, 25 mit Erfahrung, 31 mit abgeschlossener Zeit, 7 ohne Norm.
- Lerntheoretische Bewertung und nächster Schritt (Fehler der anderen Norm getrennt zählen, B) in IDEEN.md.
- Doku: CONTENT.md (Regeln für Sätze mit zwei Zeitrahmen), ARCHITECTURE.md, IDEEN.md.
- Tests: Erfahrungssätze nur „wie in Spanien“, auch aus gespeicherten Aufgaben; Signalwort für Spanien und Lateinamerika, das nähere gewinnt; zweiter Versuch mit derselben Norm, keiner bei richtiger Antwort; Lückensatz der Norm bei zwei Zeitrahmen; keine Fassung mit Formen beider Normen.

## 24.80.0
**Perfecto/Indefinido: beide Normen lernen. Jede Aufgabe sagt, ob „wie in Spanien“ oder „wie in Lateinamerika“ gefragt ist.**
- Vorher galt überall beides, und wer immer Indefinido schrieb, hatte 67 von 69 Sätzen richtig; geübt wurde nur „kein Perfecto bei ayer“. Du wolltest dich nicht auf eine Norm festlegen. Jetzt fragt jede Übersetzungs- und Lückenaufgabe aus 31 Sätzen eine der beiden ab, ausgelost, neben der Anweisung sichtbar.
  - **11 Sätze mit klarem Gegensatz** (hoy, esta mañana, esta tarde, ya, hace un momento): in Spanien Perfecto, in Lateinamerika meist Indefinido. Bei „wie in Lateinamerika“ kommt die Lücke im Satz dieser Norm (Hoy ___ con mi socio y cancelé dos reuniones).
  - **20 Sätze mit Erfahrung oder Andauerndem** (nunca, alguna vez, todavía no, este año): in Spanien Perfecto, in Lateinamerika gilt beides.
  - **Die Form der anderen Norm ist „fast richtig“**, mit Grund: „„vi“ ist die Form aus Lateinamerika. In Spanien steht hier Perfecto, weil der Zeitraum bis jetzt reicht.“ Für die Wiederholung zählt das als „knapp“, beim Thema als Fehler: Genau das prüft es jetzt.
  - Unverändert: 31 Sätze mit abgeschlossener Zeit (überall Indefinido) und 7 ohne Zeitangabe, wo auch in Spanien beides geht (He perdido mis llaves, Ya te lo he dicho) oder nur das Perfecto (Desde que empezó la obra …). Diktat und Nachsprechen prüfen den gehörten Satz, ohne Norm.
- Regelblatt neu: überall, Spanien, Lateinamerika in einer Übersicht, dazu, wie die Abfrage funktioniert. Auch in Spanien sprechen Galicien, Asturien und die Kanaren eher wie Lateinamerika.
- Inhalt: Normzeichen `ES:`/`LA:` in der Lücke (CONTENT.md); bei 3 Sätzen kam die Form aus Lateinamerika neu in die Lücke (discutí, te mudaste, advertí); bei den übrigen stand sie schon da.
- Nächste Schritte in IDEEN.md: Sätze mit zwei Zeitrahmen (A−), „Fehler finden“ mit Norm (B).
- Doku: CONTENT.md, ARCHITECTURE.md, IDEEN.md.
- Tests: Jede Fassung jedes markierten Satzes in beiden Normen, beim Übersetzen und in der Lücke; Rückmeldung, Themenzählung, Lückensatz der Norm, Auslosung, Wiederholung mit derselben Norm, Regelblatt.
- Speicherstand: Aufgaben eines offenen Tagwerks tragen die Norm (`norm`), eine Antwort der anderen Norm `why.kind = 'norm'`. Ältere Fassungen übergehen beides; ein Tagwerk aus 24.79 bekommt die Norm, sobald die Aufgabe dran ist.

## 24.79.0
**Deine Punkte vom 27.11.: die Rückmeldung zu „diéramos“, „se me hace difícil“ passend zur Regel; dazu Antworten auf „morgen wieder“, „Fehler finden“, Serien und Perfecto/Indefinido.**
- **„Si no lloviera diéramos un paseo“:** zu Recht falsch. Im Hauptsatz steht der Konditional (daríamos); die Form auf -ra gilt dort nur regional, allgemein nur bei hubiera, quisiera, debiera. Die Rückmeldung führte aber in die Irre: „dar un paseo“ stand nicht in den Alternativen, also verglich die App mit „saldríamos a pasear“, strich „un paseo“ durch und erklärte den Stamm von salir; den eigentlichen Fehler nannte sie nicht. „Si no lloviera, daríamos un paseo“ wäre ebenso falsch gewertet worden.
  - Der Satz lässt jetzt dar un paseo, ir a pasear, salir a dar un paseo, pasear und salir a caminar gelten, je mit lloviera und lloviese; die Lücke auch iríamos.
  - **Neu: Subjuntivo und Konditional im si-Satz beim Namen genannt:** „„diéramos“ ist Subjuntivo, hier steht der Konditional: daríamos.“ und umgekehrt „„tendría“ ist Konditional. Nach si steht der Subjuntivo: si tuviera.“ Beim Übersetzen und bei Lücken, nur bei demselben Verb in derselben Person; bei hubiera, quisiera, pudiera, debiera im Hauptsatz sagt die App nichts, die gehen dort. Ein so benannter Fehler zählt als Formfehler beim Thema; ohne das hielte die Fehlerart diéramos neben daríamos für ein anderes Wort („Die Grammatik passt …“), weil das Wörterbuch diéramos nicht kennt. Geprüft gegen alle 6446 Paare richtiger Fassungen der spanischen Satzbank: kein Hinweis.
- **„Es wird mir immer schwerer, früh aufzustehen“:** Die Erklärung („Eindruck, der wächst“) passte nicht zur Regel („hacerse: eigenes Zutun, Beruf, Zeit“), und die Regel war zu eng: Auch „La situación se hizo insostenible“ und „uno se hace más prudente“ geschehen ohne eigenes Zutun. Jetzt in der Regel „hacerse: allmählich, oft mit eigenem Zutun: Beruf, Zeit“ und dazu „Mit me, te, le sagt hacerse, wie es dir vorkommt: se me hace difícil (es fällt mir schwer)“; die Erklärung des Satzes sagt dasselbe. me resulta und me es gelten in der Lücke und im Satz.
- **„Richtig – morgen wieder“ beim Regensatz:** kein Fehler. Der Satz hatte drei Rückfälle (das fehlende nos, gemeldet am 21.11.), dabei steigt die Schwierigkeit in FSRS fast auf das Maximum (9,7 von 10) und sinkt mit „gewusst“ nicht mehr. Darum wachsen die Abstände langsam: 1, 2, 3, 5, 8, 12, 18, 27 Tage, bei einem unbelasteten Satz 2, 11, 46. Bewertung in IDEEN.md.
- **„Fehler finden“ nur mit richtigen Sätzen:** In beiden Sprachen sind 40 % der Sätze richtig, unabhängig gewürfelt (gemessen mit deinem Stand: 39,5 und 40,5 %). Bei einer Aufgabe je Sprache und Tagwerk sind 8 richtige von 12 Zufall mit 5,7 % je Sprache. Unverändert.
- **Serien richtiger Antworten als Etappe:** geprüft und nicht gewählt (C+, über Runden hinweg C), Rechnung in IDEEN.md.
- **Perfecto/Indefinido:** Befund und vier Varianten in IDEEN.md; was davon kommt, hängt an deiner Antwort, welche Norm gelten soll.
- Doku: ARCHITECTURE.md (`esCondWhy`), IDEEN.md.
- Tests: Hinweis in beide Richtungen und die Fälle ohne Behauptung (anderes Verb, fuera schon im si-Satz, quería, hubiera, pudiera); keine richtige Fassung der Satzbank löst ihn aus; beide Sätze mit Alternativen, Rückmeldung und Fehlerart.
- Speicherstand unverändert bis auf ein Feld in der gespeicherten Rückmeldung eines offenen Tagwerks (`cond`, wahr oder fehlt); ältere Fassungen übergehen es.

## 24.78.2
**Deine Fragen zur Legende bei „Jetzt klar über Schnitt“, dazu die CI in Firefox wieder grün (zwei Tests, nicht die App).**
- **Legende:** Bei „Jetzt klar über Schnitt“ fehlte sie nicht aus Versehen. Sie sollte einmal für beide Abschnitte gelten und stand darum nur im letzten, las sich aber, als gehöre sie nur zu „Nicht mehr klar über Schnitt“. Jetzt hat jeder Abschnitt dieselbe Legende.
- **Wie oft „klar über Schnitt“ dasteht:** Mit beiden Richtungen stand es viermal da, zweimal in den Überschriften und zweimal in der Legende samt Schwellen („ab 90 % Wahrscheinlichkeit darüber, heraus erst unter 60 %“). Jetzt einmal je Abschnitt, in der Überschrift. Die Legende ist wieder die kurze aus der Themenliste („Schätzung, Bereich, Schnitt“, eine Zeile): Die rote Quote steht direkt unter „Jetzt klar über Schnitt“ und braucht keinen eigenen Eintrag. Die Schwellen sind ein Umsetzungsdetail. Wer sie wissen will, findet sie einen Tipp weiter, unter „Schätzung“ in derselben Legende; dort standen sie schon.
- **Runde mit einem Thema:** Steht „Jetzt klar über deinem Schnitt.“ unter der Überschrift, wiederholt die Legende es nicht.
- **CI rot in Firefox (24.78.1):**
  - Der Test „Thema rein und raus“ begann ein neues Tagwerk. Was es an neuen Sätzen und erzeugten Aufgaben dazu bringt, verschiebt den Schnitt mit, gerechnet bis von 26 auf 41 %; dann kam Inversion nicht über 90 %. In Firefox war das so. Jetzt besteht das Tagwerk im Test nur aus je fünf Sätzen beider Themen, als fortgesetztes Tagwerk; die Profilwerte sind so gewählt, dass schon diese Antworten den Wechsel sicher auslösen (Nebensätze 67 → 46 %, Inversion 78 → 98 %).
  - Der Test „Urteil und ‚wann wieder‘ auf einer Höhe“ (seit 24.77) maß Pille, Text und Knopf in drei Schritten, während die Karte noch 8 px heraufgleitet. In Firefox lag ein Stück Bewegung dazwischen (1,9 statt höchstens 1,5 px); schon die Doku-Änderung vom 25.11. war daran rot, mit demselben Code wie das grüne 24.77.0. Jetzt in einem Schritt, nach dem Einblenden.
  - In der App war nichts falsch.
- Doku: ARCHITECTURE.md, IDEEN.md.
- Tests: zwei Abschnitte mit derselben kurzen Legende, „klar über Schnitt“ einmal je Abschnitt, bei einer Runde mit einem Thema ohne Eintrag in der Legende.
- Speicherstand unverändert.

## 24.78.1
**Deine Punkte zu 24.78.0: je Richtung eine eigene Überschrift, das aufgeklappte Thema überarbeitet (Text, Ausrichtung, Abstände).**
- **Überschrift:** „Klar über Schnitt“ stand auch über einem Thema, das es nicht mehr ist. Jetzt je Richtung ein Abschnitt, „Jetzt klar über Schnitt“ und „Nicht mehr klar über Schnitt“, beide vor „Themen dieser Runde“. In der Zeile steht dafür nur noch „geschätzte Fehlerquote, ○ vor dem Tagwerk 32 %“ (vorher dazu „jetzt klar über deinem Schnitt;“, zwei Zeilen).
- **Was „klar“ heißt,** steht einmal, in der Legende beim Zeichen: „klar über Schnitt: ab 90 % Wahrscheinlichkeit darüber, heraus erst unter 60 %“. Das Zeichen steht auf der ersten Zeile des Texts, nicht zwischen beiden.
- **Runde mit einem Thema:** Der Wechsel steht als Satz unter „Thema dieser Runde“ („Jetzt klar über deinem Schnitt.“), die Zeile bleibt wie vorher.
- **Aufgeklapptes Thema:** gebaut wie eine Zeile der Themenliste, nur ohne Namen (der steht darüber): links „Geschätzte Fehlerquote“, rechts die Quote auf derselben Linie, darunter „○ vor dem Tagwerk 32 %“, dann der Streifen. Vorher stand ein zweizeiliger Satz neben der Quote. Die Pfeilspitze steht genau unter der des Themas, ein Tipp öffnet „Deine Zahlen“; der eigene Link dafür entfällt, darunter bleiben „Regel und Beispiele“ und „Thema üben“ auf einer Zeile (vorher brachen drei Links bei 390 px um).
- **Kleinigkeiten:** Der Ring am Zeilenanfang steht bündig mit dem Text darüber (vorher 2 px eingerückt). „○ vor dem Tagwerk 32 %“ bricht als Ganzes um (bei 390 px stand vorher „32 %“ allein in der zweiten Zeile). Abstände: 14 px oben, 8 px bis zum Streifen (wie in den Zeilen der Themenliste), 8 px bis zur Legende, 12 px bis zur Linie vor den Aufgaben.
- Doku: ARCHITECTURE.md, IDEEN.md (Überschrift: geprüfte Varianten).
- Tests: Überschrift je Richtung, beide Richtungen zugleich (zwei Abschnitte, Legende nur im letzten), Schwellen in der Legende, Satz bei einer Runde mit einem Thema, aufgeklapptes Thema als Zeile; im Browser Reihenfolge der Abschnitte, Legende einmal, Zeichen auf der ersten Zeile, Pfeilspitzen untereinander, Ring bündig, Tipp öffnet „Deine Zahlen“.
- Speicherstand unverändert.

## 24.78.0
**Deine Punkte vom 26.11.: kein leerer Streifen unter „Richtig“, „Auch richtig“ bei Lücken; am Rundenende der Wechsel bei „klar über Schnitt“ und die Schätzung im aufgeklappten Thema. Dazu ein Browser-Test, der donnerstags rot war.**
- **Der Fall aus deinem Screenshot („te acostumbras“ im Thema-Üben):** Unter „Richtig“ stand ein leerer Streifen. Die Zeile mit dem Urteil hielt 10 px Abstand für eine Zeile darunter, die im Thema-Üben nicht kommt (dort fehlt „Thema: …“, es steht oben): oben 16, unten 26 px. Jetzt gleich.
- **„Auch richtig“:** Oben stand deine Fassung „te acostumbras“, vorgelesen wurde aber die Hauptlösung „te acostumbrarás“, die nirgends zu sehen war. Jetzt steht sie darunter („Auch richtig: te acostumbrarás“, zum Nachschlagen antippbar), vorgelesen wird, was oben steht. Nur bei Lücken, deren Antwort eine Alternative war; beim Übersetzen steht die Hauptlösung ohnehin als Lösungssatz da.
- **„se me cortó el dedo“:** zu Recht falsch, auf deinen Wunsch unverändert; die Bewertung steht in IDEEN.md.
- **Rundenende, „Klar über Schnitt“:** Ist ein Thema der Runde durch sie klar über deinen Schnitt gekommen oder nicht mehr, steht es oben, vor „Themen dieser Runde“: die Zeile aus der Themenliste mit Schätzung, Streifen und dem Stand vor dem Tagwerk als Ring, dazu „jetzt klar über deinem Schnitt“ oder „nicht mehr klar über deinem Schnitt“. Tipp öffnet „Deine Zahlen“. Gilt für Tagwerk und Kurze Runde; bei einer Runde mit einem Thema steht der Zusatz in ihrer Zeile. Etwa zweimal im Monat, und ein Wechsel ändert, was die App tut (Grundlagensätze bei „Fortgeschritten“, „Als Nächstes“).
- **Warum nicht vorher und nachher bei jedem Thema:** Gerechnet mit deinem Volumen (13 bis 16 Themen je Tagwerk, etwa 2 Aufgaben je Thema): Ein Fehler hebt die Schätzung im Median um 3 Punkte, eine richtige Antwort senkt sie um gut 1; mit zwei Monaten Daten ist es die Hälfte. Ein Ring je Thema zeigte fast nur die Punkte noch einmal (RESEARCH.md).
- **Aufgeklapptes Thema:** über den Aufgaben die Schätzung mit dem Stand vor dem Tagwerk als Ring und der Legende, unten „Deine Zahlen“ zwischen „Regel und Beispiele“ und „Thema üben“. Fünf andere Darstellungen geprüft (Wahrscheinlichkeit mit den Schwellen 60/90, Verlauf, nur Zahlen, Pfeil, zwei Streifen; IDEEN.md); der Streifen bleibt, weil er überall gleich aussieht.
- **Fortgesetztes Tagwerk:** Den Stand beim Start merkt sich die App nur in der Sitzung, wie die Schätzung vorher. Nach einem Neustart vergleicht sie mit dem Stand vom letzten früheren Tag, ohne Ring. Ist der unbekannt, behauptet sie keinen Wechsel.
- **Browser-Test „Lernminuten“ donnerstags rot:** Er tippt auf den Tag vor drei Tagen und erwartete die Klasse „mc sel“. Ist dieser Tag ein Montag, trägt die Säule zusätzlich „mon“ (Wochentrenner); das ist jeden Donnerstag so. Jetzt ohne „mon“ verglichen. In der App war nichts falsch.
- **Speicherstand:** In `clear` ist `prev` jetzt `null`, wenn es keinen früheren Tag gab (vorher leer); sonst hätte ein fortgesetztes Tagwerk am ersten Tag jedes klare Thema als neu gemeldet. Abwärtskompatibel, im Rundlauf geprüft: offenes Tagwerk aus 24.77.0 exportiert, in 24.78.0 auf leerem Gerät eingespielt, fertig geübt (Wechsel aus dem Stand vom Vortag, ohne Ring), exportiert, in 24.77.0 eingespielt; 24.77.0 liest `null` wie leer.
- Doku: ARCHITECTURE.md (Rückmeldung, Rundenende, Feld `clear`), RESEARCH.md (Verschiebung je Tagwerk), IDEEN.md (Varianten vom 26.11.), CLAUDE.md.
- `npm run sicht`: neue Ansichten luecke-alternative, tagwerk-klar und tagwerk-klar-auf. Profil `klarDB`: gestern „Wortstellung im Nebensatz“ klar über Schnitt, Inversion knapp darunter; im Tagwerk die Nebensätze richtig, der Rest falsch.
- Tests: „Auch richtig“ (Alternative, Hauptlösung, falsch, fast richtig, Übersetzen, Vorlesen), Wechsel rein und raus mit Stand beim Start, aus dem Vortag, unbekannt und für Themen außerhalb der Runde, aufgeklapptes Thema mit und ohne Stand vorher; im Browser Abstand der Karte, „Auch richtig“ zum Nachschlagen, Tagwerk mit Wechsel rein und raus (fester Zufall), Ring und Punkt auf einer Höhe, „Deine Zahlen“.

## 24.77.0
**Deine Punkte vom 25.11.: „einen Blackout“, die Sitzung mit sesión und surgió, der zweite Versuch, Pause nach der Antwort, Rückmeldung ohne doppelten Satz und auf einer Höhe.**
- **Blackout:** Duden führt „der oder das Blackout“, „der“ zuerst, mit dem Beispiel „hatte ich wohl einen Blackout“. „ein Blackout“ war nicht falsch, aber unüblich. Jetzt „hatte ich plötzlich einen Blackout“, ebenso in Erklärung und Wörterbuch (quedarse en blanco). Die Kennung des Satzes hängt am spanischen Satz, dein Stand bleibt.
- **Die Sitzung:** „La sesión se puso tenso cuando surgió el tema de los sueldos“ war falsch, aber nur wegen „tenso“: Das Adjektiv richtet sich nach la sesión, also tensa. „sesión“ und „surgió“ sind richtig, die App strich sie trotzdem. Jetzt gelten alle acht Fassungen aus reunión/sesión, salió/surgió, sueldos/salarios; markiert ist nur noch tensa.
- **Erklärung:** Statt „„tenso“ ist die Grundform (angespannt), hier braucht es „tensa“ (angespannt)“ steht die Bedeutung einmal da, im Spanischen mit dem, was sich ändert: „„tenso“ ist die männliche Form (angespannt), hier braucht es die weibliche Form: „tensa“.“ Gilt für jede Form auf -o, -a, -os, -as, die das Wörterbuch mit ihrer Grundform kennt (pálida, cansada …).
- **Zweiter Versuch:** Nach einem falschen Satz kam immer die Lücke, hier „La reunión ___ tensa …“: „se puso“ hattest du schon richtig, und „tensa“ stand fertig da. Stimmte die Lücke beim Übersetzen schon („Der knifflige Teil stimmt“), kommt jetzt der ganze Satz noch einmal, sonst wie bisher die Lücke. Er zählt weiter nicht als eigene Aufgabe.
- **LanguageTool** fand in deinem Satz nichts, und neben „Falsch“ stand grün „Keine Fehler gefunden“. Jetzt grau „LanguageTool hat nichts gefunden.“, darunter „Es findet nicht jeden Grammatikfehler und prüft nicht, ob die Bedeutung passt.“ Beim Bonus „Eigener Satz“ bleibt das Grün, dort steht kein Urteil daneben.
- **Pause nach der Antwort:** Deine Vermutung stimmt zur Hälfte. Gezählt wird erst bei „Weiter“, damit „Meine ist auch richtig“ noch geht; beim Pausieren gespeichert war aber nur, welche Aufgabe dran ist, nicht deine Antwort. In der laufenden App kam die Rückmeldung zurück, nach einem Neustart der App (Android beendet sie im Hintergrund oft) dieselbe Frage. Jetzt speichert das Tagwerk die Rückmeldung gleich nach dem Prüfen: „Fortsetzen“ zeigt sie wieder, mit „Weiter“ und „Meine ist auch richtig“, gezählt wird einmal. Das gilt auch, wenn die App ohne Pause geschlossen wird.
- **Lücke beantwortet:** Der Satz stand zweimal da, oben mit der Lösung und in der Rückmeldung. Jetzt nur oben, und dort ist nach dem Prüfen jedes Wort zum Nachschlagen antippbar, auch die Lösung in der Lücke. Der Knopf zum Vorlesen steht rechts neben „Richtig“. Übersetzen, Wortkästchen und Umbauen zeigen den Lösungssatz wie bisher, oben steht dort deine Antwort.
- **Ausrichtung:** „Richtig“ und „in etwa 6 Tagen wieder“ standen nicht auf einer Höhe: Die Pille trug ihren Abstand nach unten selbst und saß 5 px zu hoch. Jetzt auf einer Mittellinie, auch „3 in Folge“. Der Knopf zum Vorlesen neben einem Lösungssatz sitzt mittig zur ersten Zeile statt oben bündig.
- Nebenbei: „Wenn du so weiterarbeitest, wirst du am Ende noch krank“ ließ beim Übersetzen „te vas a poner enfermo“ gelten, als Lücke („vas a ___ enfermo“) aber nicht „ponerte“; jetzt beides.
- **Speicherstand:** neues Feld `cur` im offenen Tagwerk (die beantwortete Aufgabe). Abwärtskompatibel, im Rundlauf mit deinem Backup geprüft: offenes Tagwerk aus 24.76.0 exportiert, in 24.77.0 auf leerem Gerät eingespielt (die pausierte Aufgabe kommt neu, wie bisher), beantwortet, pausiert, exportiert, wieder eingespielt (Rückmeldung da, einmal gezählt). Ein neues Backup lädt auch in 24.76.0, dort kommt die Aufgabe neu.
- Doku: ARCHITECTURE.md (Rückmeldung, zweiter Versuch, Feld `cur`), IDEEN.md (drei geprüfte Varianten).
- `npm run sicht`: neue Ansichten luecke-richtig, luecke-falsch und uebersetzung-falsch mit den Sätzen aus den Screenshots.
- Tests: Satz aus dem Screenshot (Fassungen, Markierung, Erklärung), Formfehler mit gleicher Bedeutung, zweiter Versuch je Fall, LanguageTool ohne Fund, Lücke ohne wiederholten Satz und mit Links, Rückmeldung gespeichert und nach einem Neustart zurück (einmal gezählt, Zeit, „Meine ist auch richtig“, alte und kaputte Stände); im Browser Pause und Neuladen, Ausrichtung von Pille, Text und Knopf, der Satz aus dem Screenshot mit LanguageTool und ganzem zweitem Versuch.

## 24.76.0
**Rundenende mit einem Thema: Schätzung vor und nach der Runde, die Fehler gleich offen. Dazu zwei Browser-Tests, die beim Hören zufällig rot wurden.**
- **Der Fall aus deinem Screenshot:** Nach „Thema üben“ Adjektivendungen (9 von 10) standen unter „Thema dieser Runde“ zehn Punkte, dieselben wie in der Leiste darüber, und die falsche Aufgabe erst nach einem Tipp.
- **Jetzt, bei Runden mit nur einem Thema** („Thema üben“, Grammatik-Training, auch eine kurze Runde, die zufällig nur ein Thema hatte): die Zeile aus der Themenliste mit Schätzung, Streifen, Schnitt und „klar über Schnitt“, darunter „geschätzte Fehlerquote, ○ vor der Runde 29 %“; der Stand vor der Runde steht als Ring im Streifen. Tipp öffnet das Themenblatt auf „Deine Zahlen“. Darunter die falschen und fast richtigen Aufgaben offen, wie aufgeklappt (deine Antwort, Lösung in deinem Wort, Grund), dazu „Regel und Beispiele“; „Thema üben“ nur, wenn die Runde nicht schon dieses Thema war. Fehlerfrei bleibt die Schätzung stehen, ohne Aufgaben.
- **Ehrlich gelesen:** Der Unterschied ist die neue Schätzung nach zehn Aufgaben, kein gesicherter Fortschritt. Mit den Zahlen vom 24.11. (Adjektivendungen 5 von 13, Schnitt 17 %) verschiebt eine Runde die Schätzung von 25 % auf etwa 20 % ohne Fehler, 22 % mit einem und 27 % mit dreien. Darum stehen nur die beiden Zahlen da, ohne „besser“ (RESEARCH.md).
- Genus und Uhrzeiten haben kein Themenblatt: Dort steht die Zeile ohne Tipp; mischt eine Runde Uhrzeiten und Zahlen, sind es zwei Themen im Modell und keine Schätzung.
- **Ohne Schätzung** (das Modell rechnet erst ab drei Themen mit Daten): nur die Aufgaben; fehlerfrei dann nichts, die Leiste sagt alles. Den Stand vor der Runde merkt sich die App beim Start, nur in der laufenden Sitzung; ein fortgesetztes Tagwerk zeigt deshalb kein „vor der Runde“. Runden mit mehreren Themen bleiben, wie sie sind.
- **Browser-Tests beim Hören:** Zwei Tests maßen die Lage von Leiste und Frage mit `$eval`, das in zwei Schritten sucht und misst. Solange der Text läuft, zeichnet die App die Seite etwa alle 0,6 s neu; lag das dazwischen, maß der Test ein abgehängtes Element (oben 0). Heute rot in 10 von 16 Läufen, auch ohne diese Änderung. Jetzt in einem Schritt gemessen: 24 von 24 grün. In der App war nichts falsch.
- Doku: ARCHITECTURE.md (Rundenende mit einem Thema), RESEARCH.md (vor und nach einer Runde), IDEEN.md (umgesetzt heraus, die übrigen Punkte vom 25.11. unter „Geprüft und zurückgestellt“).
- `npm run sicht`: neue Ansichten rundenende-thema und rundenende-thema-fehlerfrei; sie beantworten „Thema üben“ Adjektivendungen richtig, mit Lösungen aus demselben Generator in Node.
- Tests: Rundenende mit einem Thema (Schätzung vorher und nachher, „klar über Schnitt“, offene Fehler, Links je Rundenart, fehlerfrei, ohne Stand vorher, ohne Modell, Genus ohne Themenblatt); im Browser „Thema üben“ mit Ring und Punkt auf einer Höhe und „Deine Zahlen“ auf Tipp.
- Speicherstand unverändert.

## 24.75.2
**Roter Build behoben (Test, nicht die App). „die billigen Kleider“ gilt auch mit kläderna, bei „kläder“ nennt die Rückmeldung die fehlende Endung.**
- **Roter Build von 24.75.1:** Der Browser-Test zum Aufklappen am Rundenende prüfte nur die erste Antwort im ersten Thema und erwartete dort eine getippte („zzz qqq“). Welche Aufgaben ein Tagwerk bringt und welche vorn steht, ist zufällig; stand eine Wortkästchen-Aufgabe vorn, lautete die Antwort „Du: inte arbetslösheten har …“, und der Test war rot. Nachgestellt: 8 von 40 Läufen rot, möglich seit 24.69.0. Der Test klappt jetzt jedes Thema auf und prüft jede Antwort nach ihrer Übungsart (getippt, Lücke und Auswahl, Wortkästchen, aufgegeben): 40 von 40 grün. In der App war nichts falsch.
- **Der Fall aus deinem Screenshot:** Zu „die billigen Kleider“ war deine Antwort „de billiga kläder“ wirklich falsch, nach „de“ braucht auch das Nomen die bestimmte Form. Die Rückmeldung zeigte aber nur „de billiga klänningarna“ und strich „kläder“ ganz, als wäre das Wort falsch. „Kleider“ heißt auch Kleidung, so übersetzt die Satzbank selbst „die Kleider ihrer Schwester“ (sin systers kläder).
- **Jetzt:** In den Pluralaufgaben zu „Kleider“ gelten klänningar und kläder (billiga kläder, de billiga kläderna, Kläderna är billiga), die Erklärung sagt „„Kleider“ als Kleidung: kläderna.“ Wer kläder schreibt, sieht die Lösung in seinem Wort: „de billiga kläderna“ und dazu „„kläder“ ist die Grundform (Kleider, Kleidung), hier braucht es „kläderna““. Vorher galt „de billiga kläderna“ nur als „fast richtig“ mit „kläderna statt klänningarna“. Im Singular bleibt es bei klänning (Kleid). Alle 66 Fassungen mit Kleid gelesen.
- Neu im Wörterbuch: kläderna. CONTENT.md nennt das neue zehnte Feld in `NOUNS` (zweite Bedeutung im Plural).
- Sprachausgabe geprüft: Das Vorlesen ist seit 24.26.0 (16.11.) unverändert. Mit einer Teststimme lesen der Knopf in der Rückmeldung und der am Rundenende den Satz vor (sv-SE, schwedische Stimme gewählt). Was auf dem Handy hakt, ist noch offen (IDEEN.md, „Offen“).
- IDEEN.md: Rundenende bei Runden mit einem Thema bewertet.
- Tests: Fall aus dem Screenshot mit festgelegtem Zufall (alle Pluralfälle, Singular unverändert, Lösung in deinem Wort).
- Speicherstand unverändert.

## 24.75.1
**Roter Build von 24.75.0 behoben (Test, nicht die App).**
- Der Browser-Test zum Bonus „Eigener Satz“ las den Tageszähler zweimal aus dem Speicher. Die App speichert 150 ms nach der letzten Änderung; direkt nach dem Rundenende fehlte dort noch die letzte Aufgabe. Auf GitHub lief der Test schnell genug, dass „vorher“ eine Aufgabe zu wenig zählte (12 erwartet, 13 gefunden). Nachgestellt: Unmittelbar nach dem Rundenende steht im Speicher 11, nach sofortigem Speichern 12. Der Test löst jetzt vor jedem Lesen das Speichern aus, wie es die App beim Schließen tut. In der App ging nichts verloren: Beim Schließen oder Wechseln wird sofort gespeichert.
- Die Seite blieb bis hierhin auf 24.74.0.

## 24.75.0
**Eine Themenliste mit Veränderungspfeilen, Themenblatt mit „Deine Zahlen“, Karte „Wie du Fehler machst“, Farben in Fortschritt.**
- **Themenliste im Sprach-Tab** statt Themenraster und Reiter „Thema“: Themen standen bisher dreimal da, mit verschiedenen Zahlen. Jetzt alle Themen mit Schätzung, nach Schätzung sortiert, je Zeile Quote und Streifen; Themen ohne Schätzung darunter als Verweise. „Geübt“ und „gefestigt“ je Thema stehen im Themenblatt: Sie sagen, was der Plan schon gebracht hat, nicht, wo du Fehler machst.
- **Veränderungspfeil je Thema:** die letzten vier Wochen gegen die vier davor, getrennte Daten, neu an jedem Montag. Zickzack-Pfeil, steigend = mehr Fehler; die Kräftigkeit zeigt die Sicherheit (blass ab 60 %, mittel ab 80 %, kräftig ab 95 %), bei kaum Unterschied kein Pfeil statt eines waagrechten, ohne Farbe. Pfeil und Quote stehen in festen Spalten, auch neben einer rot hinterlegten Quote. Ehrlich gerechnet (neu: `tools/pfeile.js`): Ohne Veränderung zeigt ein Thema mit 10 bis 13 % einen kräftigen Pfeil, bei 19 Themen also im Schnitt etwa zwei; von 20 auf 10 % bekommt bei 1,2 Aufgaben am Tag ein Drittel einen kräftigen Pfeil. Die Pfeile erscheinen, wenn das Protokoll acht volle Wochen zurückreicht, bei dir ab Montag, 11. Januar; bis dahin nennt die Liste das Datum.
- **Themenblatt mit zwei Reitern:** „Regel“ wie bisher und „Deine Zahlen“: Schätzung mit Bereich und Wahrscheinlichkeit über dem Schnitt, die Veränderung mit den rohen Zahlen beider Zeiträume (die Quelle des Pfeils), ein Verlauf über zwölf Wochen (Schätzung mit 50-%-Bereich, Schnitt gestrichelt, Wochenquoten als Punkte nach Anzahl), Stand der Sätze mit gefestigt, Etappen des Themas und Sätze, die du bei Wiederholungen nicht wusstest. Aus der Themenliste öffnet es auf „Deine Zahlen“, sonst auf „Regel“. Wahrscheinlichkeiten nie als 100 % oder 0 %.
- **„Klar über Schnitt“ als rot hinterlegte Quote** statt roten Textes, gleich auf Heute, in der Themenliste, in „Thema üben“ und im Themenblatt; die Legende nennt es, wo es vorkommt.
- **Karte „Wie du Fehler machst“** (vorher „Fehler“): Übungsart mit demselben Fehlermodell wie die Themen (Vergessen, Streifen, Schnitt der Übungsarten) statt roher Quoten über 30 Tage; Fehlerart als grau gestapelter Anteil mit Anzahlen, nicht rot, weil es keine Fehlerquote ist; Sätze wie bisher.
- **„Thema üben“:** Der Balken zeigt den geübten Anteil (wo es noch Neues gibt) statt des gefestigten.
- **Farben:** Rot nur für Fehlerquoten, Grau für Anteile, die Sprachfarbe für Fortschritt: „gefestigt“ im Verlauf jetzt in der Sprachfarbe statt Grün, „abrufbar“ heller gestrichelt, der Zuwachs bei den Wörtern ebenso.
- **README-Bilder** neu aufgenommen (vorher aus 24.4.0); das Bild zu Fortschritt zeigt die Themenliste mit Pfeilen.
- Doku: RESEARCH.md (Veränderungspfeil mit Zahlen, Übungsarten im Modell), ARCHITECTURE.md (Themenliste und Themenblatt, Farben), IDEEN.md („Themen dreimal“ entschieden, Pfeile nachprüfen, zurückgestellte Varianten), CLAUDE.md, README.
- `npm run sicht`: neue Ansichten themenliste, themenliste-unten, fehler-karte, fehler-fehlerart, thema-zahlen, thema-zahlen-unten; Testprofil `longDB` mit zehn Wochen Protokoll.
- Tests: Pfeile (Zeiträume bis Sonntag, Stufen, kein Pfeil bei kaum Unterschied, erst ab acht Wochen), `pLess` gegen scipy auch für Zeiträume ohne Fehler, Themenliste, Themenblatt mit beiden Reitern, Verlauf, Etappen, Übungsart im Modell, Fehlerart grau gestapelt, „Thema üben“ mit geübtem Anteil, Spalten von Pfeil und Quote im Browser.

## 24.74.0
**Fehlerquoten zeigen, nur bei „klar über Schnitt“ handeln; Hysterese 90/60; Karte „Fehler“ aufgeräumt.**
- **Anzeigen und Handeln getrennt:** Heute zeigt „Höchste Fehlerquoten“, immer die drei höchsten Schätzungen übbarer Themen, sobald das Modell rechnet (mindestens drei Themen mit Daten). Auch wenn du überall gleich viele Fehler machst, siehst du es: Alle Streifen liegen über dem Strich für den Schnitt. Bis 24.73 standen dort nur „Fehlerquellen“ (P ≥ 75 %) und erst ab 8 Fehlern in 30 Tagen. „Thema üben“ zeigt oben dieselben drei, darunter den Rest in fester Reihenfolge.
- **„Klar über Schnitt“ mit Hysterese:** rot unter dem Namen markiert, wenn ein Thema mit mindestens 90 % Wahrscheinlichkeit über deinem Schnitt liegt; die Markierung bleibt, bis es unter 60 % fällt. Nur dort kommen bei „Fortgeschritten“ leichtere Sätze, nur dorthin schlägt „Als Nächstes“ vor. Simuliert mit deinem Volumen (neu: `tools/fehlerquoten-schwelle.js`): fast so viele klar schwere Themen erkannt wie mit 75 % (48 gegen 50 %), ein Fünftel der Fehlalarme, 1,7 statt 15 Wechsel im Monat. Preis: Eine neue Schwäche wird im Median nach knapp vier Wochen markiert (27 statt 12 Tage). Bei dir ist derzeit kein Thema markiert (Adjektivendungen 82 %, Perfecto 78 %). Ohne Gedächtnis fiel Konditional am 25.11. allein durchs Vergessen heraus (75,6 → 74,6 %).
- **Speicherstand:** neues Feld `clear` je Sprache (Stand vom Vortag für die Hysterese). Ältere Stände funktionieren weiter, nur ohne Gedächtnis; Backups nehmen das Feld mit.
- **Karte „Fehler“ im Sprach-Tab** (vorher „Fehlerquellen“, denn sie zeigt auch Themen, die keine sind): Reiter „Thema“ erscheint, sobald das Modell rechnet, Übungsart und Fehlerart weiter ab 8 Fehlern. Legende unter der Achse statt darüber. Übungsart auf derselben Skala wie Thema (bis 50, 75 oder 100 %) mit Achse; vorher stand dieselbe Quote verschieden weit rechts. Uhrzeiten und Genus führen zu ihrer Übung statt ins Leere. Der Reiter „Sätze“ im selben Zeilenaufbau wie die anderen.
- **Erklärung „Schätzung“:** was „klar über Schnitt“ heißt; dass alle Aufgaben zählen, „Behalten“ dagegen nur Wiederholungen (deshalb 97 % neben einem Schnitt von 16 %); dass der Schnitt jedes Thema gleich zählt.
- **Weitere Analysepunkte:** Minuten im Sprach-Tab über 14 statt 7 Tage, wie im Überblick. Ein Hinweistext für das Themenblatt („für Regel, Beispiele und Zahlen“) statt zwei verschiedener. Legende auf Heute innen unter den Zeilen. Lernminuten erklären den gestrichelten Pausetag. „Fehlerquelle“ kommt in der Oberfläche nicht mehr vor; die Einstellung „Fortgeschritten“ sagt „Einfache nur in Themen klar über deinem Schnitt“.
- Doku: RESEARCH.md (Anzeigen/Handeln, Hysterese mit Zahlen), ARCHITECTURE.md (neues Feld, Karte „Fehler“, „Thema üben“), IDEEN.md (Themen dreimal für Runde 3, zurückgestellte Analysepunkte, Hysterese nachprüfen), CLAUDE.md, README.
- Tests: Hysterese (Vortag, gleicher Tag, alter Stand ohne Feld, Eintritt ab 90 %), höchste Quoten auf Heute auch bei wenigen oder gleichen Fehlern, „Thema üben“ ohne Doppelung, Karte „Fehler“ (Reiter, Legende, Uhrzeiten, Skala), Minuten über 14 Tage, Pausetag, Erklärtexte.

## 24.73.0
**Eine Regel für „Fehlerquelle“, Grundlagensätze wieder an, „Thema üben“ mit Schätzung, doppelte Quoten weg. Dazu der rote Build von 24.72.1.**
- **Roter Build auf GitHub (24.72.1):** Der neue Test „kein Trend“ verbot „besser“ im ganzen Themenblatt; dessen Beispielsätze sind zufällig, und einer heißt „Ich hoffe, dass du dich bald besser fühlst“. Lokal zufällig grün, auf GitHub rot, die Seite blieb auf 24.72.0. Der Test prüft jetzt nur die Zahlen. Bei der Suche nach weiteren Zufalls- und Datumsfehlern (25 Läufe, sechs verschobene Daten in zwei Zeitzonen) zwei Tests gefunden, die ab dem 1. Januar rot geworden wären (Testdaten über den Jahreswechsel); beide korrigiert.
- **Grundlagensätze bei „Fortgeschritten“ kommen wieder:** 24.72 verlangte eine Schätzung ab 25 %. Durch das Ziehen zum Schnitt erreichte das in deinem Backup kein Thema, leichtere Sätze kamen nirgends mehr.
- **Fehlerquelle, eine Definition:** ein Thema, das mit mindestens 75 % Wahrscheinlichkeit über deinem Schnitt liegt. Gilt für Heute, „Als Nächstes“, „Thema üben“, die Grundlagensätze und den Tatoeba-Nachschub (vorher vier verschiedene Regeln). Heute zeigt dadurch nur noch, was sich wirklich abhebt: bei dir Schwedisch Adjektivendungen, Spanisch Perfecto und Konditional. Die Erklärung zu „Schätzung“ nennt die Regel.
- **Fehler finden** wählt die Fehlerarten nach der Schätzung im Verhältnis zu deinem Schnitt (½ bis 2), nicht mehr nach eigener Formel.
- **„Thema üben“:** je Thema „geschätzt 19 % falsch“, oben eine Gruppe „Fehlerquellen“. Erzeugte Themen ohne den grünen Balken „Anteil richtig“: Der kam nur aus dem Generator und widersprach dem Themenblatt (Adjektivendungen „6 Aufgaben, 3 richtig“ gegen „5 von 13 falsch“). Das Grammatik-Training zählt weiter je Generator.
- **Doppelte Quoten weg:** „Erzeugte Aufgaben, zuletzt richtig: …“ unter dem Themenraster und „zuletzt 77 % richtig“ im Themenblatt erzeugter Themen. Die Genus-Fallen bleiben.
- **Schwerpunkt der Woche** ist antippbar und erklärt das Los nach Fehlerquote.
- **„Alle Begriffe“** zeigt am Ende eine Gruppe „Begriffe der App“ (Gefestigt, Verankert, Geschätzt abrufbar, Geschätzte Fehlerquote, Schwerpunkt der Woche, LIX). Vorher führte der Link aus diesen Erklärungen in eine Liste ohne sie.
- **Behalten:** „deutlich darüber/darunter“ nur noch, wenn es mit 95 % Wahrscheinlichkeit stimmt (10 von 10 reichen nicht, 20 von 20 schon); sonst „Für ein sicheres Urteil sind 10 Wiederholungen noch zu wenige.“
- Spanische Kurznamen auf Deutsch wie bei Schwedisch: „Konnektoren“ statt „Konectores“ (auch falsch geschrieben), „Präpositionen“ statt „Preposiciones“.
- Doku: ARCHITECTURE.md (Fehlerquelle, „Thema üben“), RESEARCH.md (Regel und Begründung, Gewichte, „Behalten“), IDEEN.md (Schreiben-Pfeil zurückgestellt, README-Bilder für Runde 3 vorgemerkt), CLAUDE.md.
- `npm run sicht`: neue Ansicht „thema-ueben“; Testprofil um ein klar schwaches und ein sicheres Thema ergänzt, damit es eine Fehlerquelle gibt.
- Tests: Fehlerquelle in Heute, „Als Nächstes“, Grundlagensätzen und „Thema üben“; Gewichte bei „Fehler finden“; „Behalten“ mit und ohne sicheres Urteil; keine Generator-Quote mehr; Kurznamen; Schwerpunkt-Begriff und App-Begriffe; Jahreswechsel.
- Speicherstand unverändert.

## 24.72.1
**Kein Trend je Thema mehr; Themen-Etappen mit echtem Volumen nachgeprüft.**
- **Trend entfernt:** „besser“ und „schlechter“ (14 gegen 28 Tage) sind wieder raus. Exakt nachgerechnet mit dem Volumen aus deinem Backup (je Thema im Median 1,2 Aufgaben am Tag): Ein Thema bei 20 % hätte bei 1,2 am Tag selbst bei 0 % nie „besser“ gezeigt; bei 3,7 am Tag hätte es auf 9 % fallen müssen, beim Schwerpunkt (7,3) auf 12 %. Ohne jede Änderung zeigten dagegen 3 bis 10 % der Themen einen Trend, am häufigsten beim Schwerpunkt (ungleiches Schrumpfen der beiden Abschnitte, Regression zur Mitte nach der Auswahl), und die Wörter hätten mit dem täglich verschobenen Fenster geflackert. Fortschritt zeigt die Schätzung mit Vergessen selbst; gesicherte Verbesserungen bleiben Sache der Themen-Etappen.
- Die Erklärung zu „Schätzung“ sagt jetzt: Wird ein Thema leichter, wandert der Punkt über die Wochen nach links; gesicherte Fortschritte zeigt „Dein Weg“ als Etappe. Das Themenblatt nennt keinen Trend mehr.
- **Themen-Etappen geprüft, Regel bleibt:** `tools/themen-etappen.js` rechnet jetzt mit deinem Volumen (0,6 bis 7,3 Aufgaben je Thema und Tag, dazu Schwerpunkt-Wochen). Falsche Halbierungen bei gleichbleibender Quote: etwa eine je 150 Themenjahre im Median-Volumen, eine je 25 im Schwerpunkt-Volumen. Echte Verbesserungen brauchen Geduld: von 30 auf 8 % „halbiert“ nach etwa 90 Tagen, von 20 auf 10 % nach etwa 200 Tagen bei gut einem Drittel der Themen, sonst später als „sitzt“. Das ist das Volumen, nicht die Regel: Schon ein einzelner idealer Test bräuchte für 20 → 10 % rund 310 Aufgaben.
- Doku: RESEARCH.md (Rechnung zum Trend, Etappen nachgeprüft), ARCHITECTURE.md, CLAUDE.md, IDEEN.md (Ersatzformen für den Trend und sequenzielle Etappen bewertet und zurückgestellt), Kommentar in `part_stats.js` mit den neuen Zahlen.
- Tests: Der Trend-Test wird zu „kein Trend, auch bei starkem Rückgang“; die Prüfung der dafür nötigen Beta-Vergleichsfunktion entfällt mit ihr.
- Speicherstand unverändert.

## 24.72.0
**Fehlerquellen mit echter Statistik: ein Fehlermodell je Thema mit Vergessen, Schätzung und Bereich, Trend, Schwerpunkt per Thompson-Sampling.**
- **Modell:** hierarchisches Beta-Binomial-Modell je Sprache. Die Fehlerquote eines Themas kommt aus einer gemeinsamen Verteilung Beta(μm, (1−μ)m); nach deinen Antworten ist sie Beta(μm + k, (1−μ)m + n − k). Schätzung = Posterior-Mittel, dazu der 50- und der 95-%-Bereich und die Wahrscheinlichkeit, über deinem Schnitt μ zu liegen. Wenige Antworten rücken die Schätzung zum Schnitt, viele zählen fast voll; die Mindestzahl von 10 Aufgaben entfällt, ein Thema braucht 3 gewichtete Aufgaben.
- **μ und m aus deinen Daten:** Modus der Posterior mit der Hyperprior p(μ, m) ∝ m^(−3/2) (Gelman u. a., *Bayesian Data Analysis*, Kap. 5). Ohne sie läge m bei deinem Backup vom 24.11. bei ∞: Nach zehn Tagen streuen deine Themen nicht mehr, als der Zufall erklärt. Mit ihr: Schwedisch m ≈ 20, Spanisch m ≈ 17. Ehrliche Folge: Deine schwedischen Themen liegen zwischen 11 und 24 %, mit stark überlappenden Bereichen; vorn stehen Adjektivendungen (5 von 13), Präpositionen bei Zeit & Ort und Wortstellung im Nebensatz.
- **Vergessen statt 30-Tage-Fenster:** Eine Antwort von vor a Tagen zählt 2^(−a/14). Halbwertszeit 14 Tage, gewählt am Volumen deines Backups (rund 30 Themen-Aufgaben je Sprache und Tag, im Median 1,2 je Thema): Ein typisches Thema behält gut 20 gewichtete Aufgaben, das meistgeübte rund 150. Nach einer Pause werden die Bereiche breiter.
- **Trend:** letzte 14 Tage gegen die 28 davor; „besser“ oder „schlechter“ erscheint ab 95 % Wahrscheinlichkeit und 8 Aufgaben in beiden Abschnitten. Bei dir frühestens Anfang Dezember.
- **Schwerpunkt der Woche per Thompson-Sampling:** je Thema eine Fehlerquote aus der Posterior gezogen, die höchste gewinnt; ein Thema wird so oft gewählt, wie wahrscheinlich es dein schwächstes ist. Startwert ist die Woche. Themen ohne Daten folgen wie bisher nach offenen Sätzen.
- **Eine Rechnung für alles Thematische:** Heute, Fehlerquellen nach Thema, Themenblatt, Schwerpunkt, „Als Nächstes“ (jetzt: höchste Schätzung, mit mindestens 80 % über dem Schnitt) und die Grundlagensätze bei „Fortgeschritten“ (geschätzt mindestens 25 % falsch statt roher Quote ab 4 Aufgaben). Übungsart und Fehlerart bleiben bei den letzten 30 Tagen und sagen das jetzt oben.
- **Anzeige:** je Thema Name und Schätzung oben, darunter ein Streifen mit Punkt (Schätzung), dunklem und hellem Bereich und einem Strich bei deinem Schnitt; Skala bis 50, 75 oder 100 % mit Achse. Statt erklärender Sätze eine Legende mit Zeichen: „Schätzung · Bereich · Schnitt 17 %“. „Schätzung“ ist antippbar und erklärt das Modell; kein ≈. Das Themenblatt nennt die Zahlen: „Fehlerquote geschätzt 24 %, wahrscheinlich 11 bis 40 %; mit 82 % Wahrscheinlichkeit über deinem Schnitt von 17 %. Letzte 30 Tage: 5 von 13 falsch.“ Heute hat dieselben Streifen, die Überschrift heißt an beiden Stellen „Fehlerquellen“.
- **Übungsart und Fehlerart** im Muster aus Entwurf G: Name und Zahl oben, Balken über die volle Breite darunter.
- **Rechnung:** unvollständige Betafunktion (Kettenbruch), Quantile per Bisektion, lnΓ nach Lanczos, Hyperparameter per goldenem Schnitt; gegen scipy geprüft, Abweichung unter 10⁻⁴. Rund 30 ms je Sprache, zwischengespeichert bis zur nächsten Antwort.
- Code: neues Modul `part_model.js`; `topicStats` aus 24.71.0 entfällt. Doku: RESEARCH.md mit Modell und Festlegungen, ARCHITECTURE.md, CLAUDE.md, IDEEN.md (Perfecto vs. Indefinido zurückgestellt; weitere Schritte des Modells bewertet; Halbwertszeit im Mai 2027 an echten Daten nachstellen).
- `npm run sicht`: neue Ansichten „fehlerquellen-schaetzung“ (Erklärung) und „fehlerquellen-uebungsart“. Sichtprüfung zusätzlich mit deinem Backup vom 24.11.
- Tests: neue Datei `modell.test.js` (Mathematik und Modell gegen scipy, Vergessen, Rückfall bei wenigen Themen, Trend, Thompson-Häufigkeiten, Schwerpunkt, Grundlagensätze, Themenblatt, „Als Nächstes“); Fehlerquellen, Heute und Schwerpunkt auf das Modell umgestellt, der Schwerpunkt-Test mit festem Startwert.
- Speicherstand unverändert: Das Modell rechnet aus dem vorhandenen Fehlerprotokoll.

## 24.71.1
**Feinschliff der Fehlerquellen: Themennamen brechen nicht mehr am Bindestrich, die Einleitung passt in eine Zeile, die Namensspalte ist breiter.**
- **Bindestrich:** „Konditional & si-Sätze“ brach als „si-“ / „Sätze“ um, „s-Passiv“ hätte als „s-“ / „Passiv“ umbrechen können. Themennamen haben jetzt einen geschützten Bindestrich, überall wo sie stehen: Fehlerquellen auf Heute und im Sprach-Tab, Themenraster, Themenblatt, Rundenende, „Als Nächstes“, „Thema:“ unter einer Aufgabe, Tagesdetails, „Thema üben“. Der Schwerpunkt der Woche bleibt als Ganzes zusammen: „Schwerpunkt der Woche:“, darunter „Konditional & si-Sätze Ändern“.
- **Reiter „Thema“:** Die Einleitung heißt „Anteil falscher Antworten, ab 10 Aufgaben:“ und passt auch bei 360 px in eine Zeile; vorher stand „Aufgaben:“ allein in der zweiten. Die Zahlenspalte ist 44 statt 64 px breit, sie zeigt nur noch „38 %“; die Namen bekommen 20 px mehr. Gilt ebenso für „Übungsart“ und „Fehlerart“.
- **Tagwerk-Karte:** „Normal, 6 neue Sätze pro Tag“ war 4 px eingerückt und stand nicht bündig mit dem Text darüber.
- **Geprüft und gelassen:** Die neuen Zeilen auf Heute haben dieselben Maße wie die übrigen (Titel 16/24 halbfett, Unterzeile 14/21, Innenabstand 13/16 px), Balken und Prozent stehen genau mittig. Lange Namen brechen bei 360 bis 390 px auf zwei Zeilen um; der Balken bleibt so breit wie bei „Thema üben“ (28 % der Zeile).
- Tests: geschützter Bindestrich in den Fehlerquellen, auf Heute und beim Schwerpunkt.
- Speicherstand unverändert.

## 24.71.0
**Fehlerquellen nach Anteil statt nach Anzahl: Das schwächste Thema steht vorn. Dazu fehlende Verbindungen in der Satzbank, darunter „¿Alguna vez pensaste en …?“ aus deinem Screenshot.**
- **Der Fall:** Auf „Heute“ stand „Inversion & inte“ mit 7 von 73 (10 %) vor „Adjektivendungen“ mit 5 von 13 (38 %). Sortiert war nach der Zahl der Fehler, und die zählt vor allem, wie oft ein Thema drankommt. Der Balken zeigte die Aufgaben auf gemeinsamer Skala; der Anteil steckte nur im Verhältnis Rot zu Grau und war nicht ablesbar.
- **Jetzt:** Reihenfolge nach geglätteter Quote, (Fehler + 10 × deine Quote über alle Themen) / (Aufgaben + 10). Wenige Aufgaben ziehen zu deiner eigenen Quote hin, viele zählen fast voll; so steht 15 von 40 (38 %) vor 4 von 10 (40 %). Gezählt ab 10 Aufgaben je Thema, wie die Prozent bei erzeugten Bereichen. Mit deinen Zahlen: Adjektivendungen, Wortstellung im Nebensatz, Inversion.
- **Anzeige:** Der Balken ist der Anteil falscher Antworten auf einer Spur, die für 100 % steht. Auf „Heute“ steht darunter „38 % falsch, 5 von 13“; im Sprach-Tab (Reiter „Thema“) wie bei „Übungsart“ die Prozent rechts, die Anzahl unter dem Namen, oben „Anteil falscher Antworten je Thema, ab 10 Aufgaben“.
- **Eine Rechnung für vier Stellen** (`topicStats`): Heute, Fehlerquellen nach Thema, Schwerpunkt der Woche und „Als Nächstes“ nach einer fehlerfreien Runde. Bisher zählten Heute und Fortschritt Fehler, Schwerpunkt und „Als Nächstes“ die rohe Quote ab 4 bzw. 5 Aufgaben; so konnten zwei Stellen verschiedene Themen als schwächstes nennen. Der Schwerpunkt braucht jetzt 10 Aufgaben im Thema (IDEEN Nr. 11, am 20.11. hätten 2 von 4 gereicht).
- **Satzbank, der Fall:** Zu „Hast du jemals darüber nachgedacht, im Ausland zu leben?“ galten „has pensado en“ (anderes Verb) und „te planteaste“ (Indefinido), aber nicht beides zusammen. „pensaste en“ war falsch und zählte als Formfehler gegen „Perfecto vs. Indefinido“, obwohl die Erklärung das Indefinido für Lateinamerika nennt.
- **Durchgesehen:** alle 67 Lücken mit mindestens drei richtigen Füllungen und alle Sätze, in denen zwei Alternativen dieselbe Stelle verschieden ändern (Form und Wort). 52 neue Alternativen in 30 Sätzen, darunter: se celebrará, ella vivió, ¿ya encontraste?, ¿ya lo decidiste?, aumentaron, ha renunciado, pudiesen, hubiera tomado, iba a perjudicar, se ha hecho daño, se acostumbró, se volvió vegetariano, se volvieron amarillas, hemos paseado, ir con ustedes; im Schwedischen nästan inte setts, skulle ha ringt till, blev byggt år, blev översatt, har talat, vi ska nog klara det.
- **„Se me olvidó escribirte“:** Ohne Zeitangabe ist in Spanien das Perfecto üblich. „Se me ha olvidado“, „He olvidado“ und „Me he olvidado de“ galten bisher als falsch; die Erklärung nennt das jetzt.
- **Geprüft und gelassen:** Verbindungen, die verschiedene Stellen ändern (Wortstellung und Synonym), fehlen in 732 Sätzen, fast alle beim freien Übersetzen. Bewertet in IDEEN.md (automatisch bilden, B).
- Doku: CONTENT.md verlangt bei zwei Varianten an derselben Stelle auch ihre Verbindung. IDEEN.md: Nr. 11 umgesetzt, die verworfenen Reihenfolgen unter „Geprüft und zurückgestellt“, offen deine Antwort zu Perfecto vs. Indefinido.
- `npm run sicht`: neue Ansichten „heute-fehlerquellen“ und „fehlerquellen“.
- Tests: Reihenfolge und Anzeige mit den Zahlen aus dem Screenshot, geglättete Quote mit derselben Reihenfolge auf Heute, im Reiter „Thema“ und beim Schwerpunkt, Schwerpunkt erst ab 10 Aufgaben; Heute und Fortschritt im Browser mit Anteil.
- Speicherstand unverändert.

## 24.70.2
**Wortkästchen: Richtige Wortstellungen, die als falsch galten, zählen jetzt, darunter „Se lo he explicado ya tres veces …“ aus deinem Screenshot.**
- **Der Fall:** Zu „Ich habe es ihm schon dreimal erklärt …“ kannte die App nur „Ya se lo he explicado …“. „ya“ nach dem Partizip ist genauso richtig. Bei Wortkästchen gibt es kein „Meine ist auch richtig“, also blieb deine Antwort falsch. Das übrige Wort war „le“, das hattest du richtig liegen lassen.
- **Durchgesehen:** alle 205 Sätze, die als Wortkästchen kommen (Objektpronomen; Nebensatz, Inversion, Partikelverben), dazu alle spanischen Sätze, die mit „ya“ beginnen. 21 neue Alternativen in 18 Sätzen; bei 14 davon lehnten die Kästchen bisher eine richtige Reihenfolge ab:
  - Spanisch: ya nach dem Partizip (Se lo he dicho ya); por favor dort, wo der deutsche Satz „bitte“ hat (Devuélveme los libros, por favor, cuando …); die Zeitangabe vorn (Hasta ayer no nos lo comunicaron, Por su cumpleaños le regalamos …, Ahora mismo el camarero …); das indirekte Objekt vor dem direkten, wie im deutschen Satz (Le regalo a mi madre flores, Le hicimos a la vecina un bizcocho …).
  - Schwedisch: … kände jag direkt igen henne; … inte längre åker tåg när tågen är försenade hela tiden; … hade gått bra trots allt; Jag står inte längre ut med det här oljudet; Till hösten ska regeringen …
  - Nur fürs freie Übersetzen, die Kästchen haben dort andere Wörter: Era ya tarde …, Te lo he dicho ya, ¿Habéis reservado ya …?, Se lo dije ya (cien veces), Se lo expliqué ya …
- **Ablenkwort „le“:** „Ich kann ihn nicht finden“ ließ offen, ob ein Mann gemeint ist. Dann wäre „No le puedo encontrar“ (Leísmo) auch richtig, und genau das „le“ liegt als übriges Wort dabei. Der deutsche Satz nennt jetzt „(den Schlüssel)“.
- **Geprüft und gelassen:** Haupt- und Nebensatz tauschen (Eftersom jag inte mår bra stannar jag hemma). Das ist richtig, aber die Reihenfolge der Teilsätze gibt der deutsche Satz vor, und so legt man die Kästchen auch. Für Satzadverbien wie inte und alltid gibt es im Schwedischen nur eine richtige Stelle; genau das wird geübt.
- Doku: CONTENT.md nennt ya und por favor bei den Wortstellungen und verlangt bei Wortkästchen jede richtige Reihenfolge; bei „ihn“ steht das Bezugswort in Klammern.
- Kein neuer Test: Geändert sind nur Inhalte, und die vorhandenen Tests prüfen Format und Wörterbuch.
- Speicherstand unverändert. Die Kennung eines Satzes hängt am Zielsatz, und der bleibt gleich; dein Lernstand zu diesen Sätzen bleibt erhalten.

## 24.70.1
**Nach dem Einspielen eines Backups zeigt „Heute“ gleich die richtige Sprache. Die Arbeitsanleitung liegt jetzt im Repo.**
- **Backup:** Nach dem Einspielen blieb „Heute“ bis zum Neustart in der Sprache, die vorher gewählt war. Ein offenes spanisches Tagwerk aus dem Backup war dort nicht zu sehen, wenn vorher Schwedisch eingestellt war (verloren ging nichts). Jetzt gilt sofort die Sprache des Tages aus dem Backup, wie beim Start; ebenso nach „Rückgängig“. Gefunden beim Prüfen von Export und Einspielen über die Versionsgrenze 24.69.1 → 24.70.0, der Fehler war älter.
- **CLAUDE.md:** die Anleitung für die Arbeit am Repo (Arbeitsweise, Tests, Lieferung als Patch, Code-Landkarte, festgelegte Entscheidungen), ohne Versions- und Testzahlen. Überarbeitet: Prüfung, ob ein Patch angekommen ist, mit `git cherry` vor dem Zurücksetzen; Einheitstests in UTC und in Ortszeit statt zweimal gleich; Version über `npm version`; Backup-Prüfung über die Versionsgrenze bei Änderungen an Speicher oder Aufgabenarten; veraltete Hinweise (file://, Satzbank ohne Erklärung, Fahrplan) entfernt.
- Tests: `anleitung.test.js` (jede in CLAUDE.md genannte Datei existiert, jedes Modul steht in der Code-Landkarte, keine Versionsnummer), Sprache nach dem Einspielen als Einheits- und Browser-Test.
- Speicherstand unverändert.

## 24.70.0
**Spanisch: „Nomen tauschen“ ersetzt „Begleiter & Adjektive anpassen“. Ein Satz, ein neues Nomen, und alles, was sich danach richtet, muss mit.**
- **Warum:** Die alte Übung fragte einen Begleiter vor einem einzelnen Nomen ab, mit deutschem Stichwort („dieser da“). Die Zahl stand schon am Nomen, mi/tu hatten nichts anzupassen, und übrig blieb das Geschlecht, das „el oder la?“ ohnehin übt. Dazu trennte „dieser da“ nicht zwischen ese und aquel, und die Erklärung nannte bei „aquel sol“ das Geschlecht als Grund, obwohl es stimmte (deine Meldung vom 23.11.).
- **Die Aufgabe:** „¿El **café**? Está frío, no lo bebo.“ Mit *agua* statt *café*: „¿El agua? Está fría, no la bebo.“ Du schreibst den ganzen Satz. Geprüft wird beides: das Geschlecht des neuen Nomens kennen und es durch den Satz tragen, über Begleiter, Adjektiv nach ser und estar, Partizip und Pronomen. Kein Stichwort, kein Hinweis. Das neue Nomen lässt sich antippen.
- **42 Vorlagen, 228 Nomen, gut 2.100 Aufgaben,** darunter die Fallen für Fortgeschrittene: el agua, aber esta agua, fría und mucha hambre; buen, primer, ningún nur vor männlichen Nomen (una buena noche); gran, importante und mucho beim Verb bleiben gleich (me duele mucho la mano); el problema, el mapa, la mano.
- **Erklärung beim Fehler:** das Geschlecht, der deutsche Artikel, wo er in die Irre führt („Deutsch die Karte, aber el mapa, obwohl es auf -a endet.“), und was sich mit dem Geschlecht ändert („Weiblich ohne Verkürzung: buena.“). Stimmen alle angepassten Wörter, aber etwas anderes nicht: „Die Anpassung stimmt. Der Unterschied liegt woanders.“
- **Kein Verraten:** Welches Nomen kommt, hängt nur von der Vorlage ab, nie von seinem Geschlecht. Mal ändert sich alles, mal nur das Nomen. Wörter, die du bei „el oder la?“ zuletzt falsch hattest, kommen dreimal so oft. Dieselbe Vorlage kommt frühestens nach zwölf anderen wieder.
- **Thema** heißt jetzt „Übereinstimmung im Satz“, mit Übersicht der Sonderfälle im Themenblatt. Statistik und Lernstand laufen unter derselben Kennung weiter.
- **Prüfung:** Die Fehlerart zählt Wörter jetzt mit ihrer Anzahl. Vorher galt „Este agua está …“ als Wortschatzfehler und damit als „fast richtig“, weil „esta“ (aus „está“) schon einmal vorkam; jetzt ist es ein Formfehler.
- Wörterbuch: 113 neue Einträge. `npm run sicht`: neue Ansichten „nomen-tauschen“ und „nomen-tauschen-falsch“.
- Tests: neue Dateien `swap.test.js` (Vorlagen, alle Formen, betontes a, Prüfung, Erklärung, Auswahl) und `swap.spec.js` im Browser; die Tests der alten Übung entfallen.
- Speicherstand unverändert. Eine offene Runde mit einer Aufgabe der alten Art lädt weiter.

## 24.69.1
**„Wann du übst“ ist wieder eine eigene Karte mit dem Stundendiagramm.**
- Der Satz in den Lernminuten aus 24.69.0 nannte nur die zwei häufigsten Stunden; das Diagramm zeigt die Verteilung über den ganzen Tag, etwa ob abends ein zweiter Schwerpunkt liegt. Karte und Platz wie vor 24.69.0, nach den Lernminuten.
- Bleibt aus 24.69.0: Bei Gleichstand beginnt das genannte Zeitfenster mit einer Stunde, in der du geübt hast, und „Jahr für Jahr“ steht erst ab dem zweiten Jahr da. Der Überblick ist mit zwei Sprachen etwa 3 statt 3,4 Bildschirme lang.
- Speicherstand unverändert.

## 24.69.0
**Aufräumen, Schritt 3: Fortschritt ohne Wiederholungen. Der Überblick ist ein Fünftel kürzer, der Sprach-Tab bleibt.**
- **„Jahr für Jahr“ erst ab dem zweiten Jahr.** Im ersten Jahr standen dort dieselben Zahlen wie in der Kopfkarte darüber: Übungstage, Minuten, längste Serie, Aufgaben und die Tagwerke je Sprache. Ab Januar steht das Vorjahr neben dem laufenden.
- **„Wann du übst“ ist ein Satz in den Lernminuten:** „Am häufigsten geübt zwischen 7 und 9 Uhr, letzte 60 Tage.“ Die eigene Karte mit dem Stundendiagramm entfällt; gesagt hat sie dasselbe. Bei Gleichstand beginnt das Zeitfenster mit einer Stunde, in der du geübt hast (vorher „zwischen 6 und 8 Uhr“, wenn du nur um 7 geübt hast).
- Überblick mit zwei Sprachen jetzt etwa 2,8 statt 3,4 Bildschirme. Geprüft und gelassen: „Stand der Sätze“ in die Kopfkarte des Sprach-Tabs zu ziehen (spart kaum Platz und nähme den Balken zum nächsten Ziel), Fehlerquellen ins Themenraster (dann fehlte die Liste nach Fehlern wie auf „Heute“).
- Code: totes CSS des Stundendiagramms und eine doppelte Regel entfernt.
- Tests: Der Browser-Test zum Aufklappen am Rundenende (24.68.0) schlug in etwa jedem vierten Lauf fehl, wenn eine Lücke statt eines getippten Satzes vorn stand. Er prüft jetzt beide Fälle. Neu: „Jahr für Jahr“ und die Tageszeit in `einheitlich.test.js`.
- Speicherstand unverändert.

## 24.68.0
**Rundenende: Fehler beim Thema zum Aufklappen. Rückmeldung: die Lösung in deinen Wörtern, Formfehler beim Namen.**
- **Themen dieser Runde aufklappen:** Ein Tipp auf ein Thema zeigt seine Aufgaben aus dieser Runde: was gefragt war, deine Antwort mit gestrichenen Wörtern, die richtige Fassung mit markierten Stellen (zum Anhören) und den Grund. Falsche und fast richtige stehen zuerst, die richtigen kurz mit Haken darunter; bei Sätzen, die in der Runde wiederkamen, „Beim zweiten Mal richtig“. Darunter „Regel und Beispiele“ und „Thema üben“. Es ist immer nur ein Thema offen; es rückt über die Knöpfe ins Bild. Bisher öffnete der Tipp gleich die Regel.
- **„Noch nicht sicher“ entfällt:** Die Fehler stehen bei ihrem Thema, auch wenn eine Runde nur ein Thema hatte (dann „Thema dieser Runde“ mit einer Zeile). Fehler ohne Thema stehen unter „Weitere Fehler“.
- **Punkte wie in den Fehlerquellen:** War der geprüfte Teil richtig und der Fehler woanders (etwa „inte“ richtig gestellt, aber „arbeta“ statt „arbetar“), steht ein Ring statt eines roten Punkts. Er zählt nicht als Fehler des Themas, auch nicht im Hinweis „2 von 3 Fehlern: … Thema üben“. Bisher empfahl das Rundenende dann ein Thema, das saß.
- **Lösung in deinen Wörtern:** Gelten zwei Wörter gleich („arbeta“ und „jobba“, „mej“ und „mig“, „mail“ und „mejl“), nimmt die gezeigte Lösung deins. Bei „jag vet att vi inte arbeta på fredag“ steht jetzt „… inte arbetar på fredag“, nicht „jobbar“; markiert ist nur die Endung, die wirklich fehlte.
- **Formfehler beim Namen:** Statt „Der Unterschied liegt woanders“ steht, was falsch war, mit der Bedeutung aus dem Wörterbuch: „Die Stellung von „inte“ stimmt. Aber „arbeta“ ist die Grundform (arbeiten), hier braucht es „arbetar“ (arbeitet).“ Ebenso ohne Stellungsübung vor der Regel des Satzes und bei Lücken mit einem Wort, etwa: „stor“ ist die Grundform (groß), hier braucht es „stort“ (groß, bei ett-Wörtern). Nur bei zwei Formen desselben Wortes; bei verschiedenen Wörtern bleibt es bei der Regel.
- **Deine Antwort steht einmal:** Nach dem Prüfen steht sie an ihrem Platz, überzählige oder falsche Wörter gestrichen. Die Zeile „Du: …“ in der Rückmeldung darunter entfällt; sie wiederholte das Feld direkt darüber.
- Speicherstand: Das Ergebnis eines offenen Tagwerks hat je Aufgabe neue Felder (Aufgabe, Antwort, Lösung, Grund), die Liste `missed` wird nicht mehr geschrieben. Ältere Stände laden weiter; ihre Aufgaben zeigen beim Aufklappen Satz und Lösung ohne deine Antwort.
- `npm run sicht`: neue Ansicht „tagwerk-thema“ (Tagwerk-Ende mit aufgeklapptem Thema).
- Tests: neue Datei `themen-runde.test.js` (der Fall aus dem Screenshot, eigene Wörter, Formfehler, Ring, Aufklappen, zweiter Versuch und Aufgeben); Rundenende-Tests im Browser klappen auf und zu.

## 24.67.0
**Aufräumen, Schritt 2b: ein Gestaltungssystem mit festen Stufen. Die App sieht fast gleich aus, nur ruhiger.**
- **Schrift:** 13 Größen statt 32. Halbe Pixel entfallen: Nebentext 13,5 und 14,5 werden 14, Marken und Daten 12,5 werden 13, Bedienelemente 15,5 werden 15, Diagrammbeschriftungen 10 bis 11,5 werden 11 (der Kalender 10,5 auch). Größer: der deutsche Satz in der Aufgabe (23 auf 24), Wortkästchen (19 auf 20), Satz in Hörrunde und Nachsprechen (27 auf 28). Kleiner: Titel eines Lesetexts (31 auf 28), große Kennzahl im Sprach-Tab (30 auf 28). Die Angaben unter Kurz, Normal und Lang bleiben bei 12, damit „Wiederholungen“ in die Spalte passt.
- **Schriftstärke:** vier statt sieben. Knöpfe, Reiter und Marken 600 statt 650, große Zahlen und Titel 700 statt 750. Auf Handys mit fester Systemschrift ändert sich nichts Sichtbares; bisher konnten große Zahlen dort ganz schwarz (900) erscheinen.
- **Radien:** sechs Stufen statt 22 Werten. Flächen 18, Bedienelemente 14, darin liegende 10, Markierungen im Text 6, Balken und Legenden 4, Pillen ganz rund (auch der Schalter, die Fortschrittsleiste und der Stapelbalken).
- **Bewegung:** zwei Dauern (0,12 s für Druck und Farbe, 0,2 s fürs Erscheinen) und eine Kurve, in CSS und im Skript gleich. Bisher 0,08 bis 0,25 s mit drei Kurven. Länger bleiben nur der Stempel am Tagesende, Füllstände und das Abblenden beim Vorlesen.
- **Abstände:** 21 feste Abstände aus den Vorlagen (`style="margin…"`) sind Klassen auf einem 4er-Raster. Einige Abstände ändern sich dabei um 2 px (etwa unter dem Hinweis beim Lesen 12 statt 10).
- **Totes CSS entfernt:** 31 Regeln für Klassen, die keine Vorlage mehr benutzt (alte Kalenderstufen, alte Balken und Verläufe, eine frühere Zeilenform).
- Code: Die Stufen stehen als Variablen in `:root`; `MOTION` im Skript nimmt dieselben Werte. Die Schätzung, wie viele Zeilen die Wortkästchen brauchen, rechnet mit der neuen Größe.
- Tests: neue Datei `gestaltung.test.js` (nur Stufen bei Schrift, Stärke, Radius und Bewegung; keine toten Klassen; keine festen Abstände in den Vorlagen).
- Speicherstand unverändert.

## 24.66.2
**Aufräumen, Schritt 2a: je eine Stelle für dieselbe Rechnung. Fast nichts sieht anders aus.**
- **Nächste Etappe:** Rundenende, Dein Weg und der Sprach-Tab rechnen das nächste Ziel an einer Stelle aus, immer über dem höchsten bisher erreichten Stand. Bisher rechnete das Rundenende Serie, Aufgaben, Stunden und Übungstage selbst; nach dem Zurücksetzen einer Sprache konnten die drei Stellen verschiedene Ziele nennen. Der Rest steht überall gleich da, ab 1.000 mit Tausenderpunkt.
- **Prozent** stehen überall mit geschütztem Leerzeichen („94 %“ bricht nicht mehr zwischen Zahl und Zeichen um).
- Code: Gesamtsummen nur noch in `lifeTotals` (`totals` mit seiner nie gelesenen Jahresaufteilung entfällt). Der Abgleich nach längster gemeinsamer Folge (Antwort prüfen, getippte Zusatzwörter, Wortstellung, Finde den Fehler) steht einmal in `lcsPairs` statt fünfmal. Monats- und Wochentagsnamen, Datumsformate und Prozent stehen zusammen in `part_head.js`, „Bewegung reduzieren“ fragt nur `calmMotion` ab. `part_modern.js` ist nach Inhalt aufgeteilt: Spracherkennung zu Vorlesen und Aufnahme (`part_speech.js`), Symbole in `part_icons.js`, Begrüßung und Start über Teilen in `part_start.js`, Vibration zum Prüfen. Versionsangaben in Kommentaren zu Funktionen stehen nur noch hier im Verlauf; die zu alten Speicherständen bleiben im Code.
- `npm run sicht`: Fundstück wartet vor dem Scrollen auf Schriften und Bilder, Nachsprechen auf das Ende des Vorlesens. Beide Bilder wichen bisher bei jedem Lauf ab.
- Tests: zwei neue in `einheitlich.test.js` (dasselbe nächste Ziel an allen drei Stellen; je eine Stelle im Quelltext für Abgleich, Bewegung, Monatsnamen, Gesamtsummen, Prozent).
- Speicherstand unverändert.

## 24.66.1
**Aufräumen, Schritt 1: zwei Fehler behoben, gleiche Dinge sehen gleich aus und heißen gleich.**
- **Fehler behoben, Etappen am Rundenende:** Überschritt eine Runde zwei Schwellen derselben Art, stand „25 gefestigte Sätze, noch 1“ und darunter „Außerdem: 25 gefestigte Sätze“. Jetzt steht die höchste als erreicht, die niedrigere darunter mit „heute“, die nächste mit dem richtigen Rest; „Außerdem“ nennt nur andere Etappen.
- **Fehler behoben, Fragen beim Lesen:** Jedes Antippen einer Antwort blendete die ganze Fragekarte neu ein. Sie blendet jetzt nur bei einer neuen Frage und beim Ergebnis ein.
- **Zeit:** In einer Karte eine Einheit. „Jahr für Jahr“ zeigt die Summe in Minuten, darunter die Sprachen und den stärksten Monat jetzt auch in Minuten (bisher „426 Minuten“ über „5 Std. 7 Min.“). „Min.“ steht überall mit Punkt, auch in Dein Weg („noch 3 Std. 10 Min.“). Im Sprach-Tab „45 Minuten, letzte 7 Tage“ wie die übrigen Kennzahlen statt „45 Min“.
- **Verhältnisse überall als „20 von 22“:** Heute bei den Wiederholungen, in den Fehlerquellen nach Thema (bisher „20/22“, „20/75“).
- **Ein Name je Sache:**
  - Heute heißt die Liste wie auf Fortschritt: „Fehlerquellen, letzte 30 Tage“ (bisher „Meiste Fehler“).
  - Hinweise sagen „Tipp auf …“ (bisher auch „Antippen für …“, „Tippe … an“).
  - „Ins Tagwerk“ ist im Lesen derselbe Knopf wie bei Land & Leute, danach „✓ Im Tagwerk“ (bisher ein Link).
  - „Schließen“ steht im Wortblatt links wie im Themenblatt, der Verweis zum Wörterbuch rechts.
- **Üben:** Eigene Symbole für Wikipedia-Fundstück (Artikel), Grammatik kurz erklärt (Glühbirne) und Hörrunde (Radio). Bisher teilten sich drei Einträge das Buch und zwei die Kopfhörer.
- **Lesbarkeit:** Achsen in „Wann du übst“, „Verlauf“ und „Behalten“ 11 px statt 9 bis 9,5, Monate und Wochentage im Kalender 10,5 statt 9. „Etappen“ ohne Großbuchstaben, wie alle übrigen Kopfzeilen.
- Tests: neue Datei `einheitlich.test.js` hält diese Regeln fest (keine Schrägstrich-Verhältnisse, eine Zeitregel, „Schließen“ links, ein Symbol je Eintrag in Üben, Etappen ohne Widerspruch).
- Speicherstand unverändert.

## 24.66.0
**Dein Weg: Zeit auf einen Blick, der Anfang als Startpunkt, Schätzung für die nächsten Ziele.**
- **Abstände nach Zeit deutlich stärker:** Am selben Tag liegen Etappen dicht, ein Tag sind 16 px, eine Woche 48, ein Monat 79, ab etwa einem halben Jahr 120 (bisher 7, 19, 38, höchstens 84). Die Zeilen sind etwas knapper (34 px). Neben ihnen lagen ein Tag und ein Monat bisher kaum sichtbar auseinander.
- **Gefaltete Jahre** sind so hoch wie ihre Zeitspanne (54 bis 96 px) und haben davor und danach Abstände nach Zeit, samt Jahreswechsel. Die Spuren laufen durch die gefaltete Zeit, Pausen darin gestrichelt.
- **Der Anfang:** Die Spuren, die am ersten Übungstag beginnen, laufen in einem Startpunkt mit Ring zusammen. Darunter steht, wie lange es her ist („vor 7 Tagen“), das Datum immer mit Jahr.
- **Später begonnene Sprache:** Sie zweigt wie ein Gleis an einer Weiche von der gemeinsamen Spur ab.
- **Nächste Ziele:** Unter jedem Ziel steht grob, wann es voraussichtlich so weit ist: „beim nächsten Üben“, „in etwa 3 Tagen“, „in etwa 2 Wochen“. Grundlage ist dieselbe Schätzung, die schon die Reihenfolge bestimmt: das Tempo der letzten 14 Tage, bei gefestigten Sätzen die Fälligkeiten. Serien stehen mit „noch 6 Tage“ schon genau da und bekommen keine Schätzung, Ziele ohne Tempo auch nicht.
- Speicherstand unverändert.

## 24.65.0
**Lernminuten überarbeitet: Schnitt über alle Tage statt nur über Übungstage, Zahlen, die zusammenpassen, Sprachen mit Fuge übereinander, jeder Zustand eines Tages klar zu sehen, Antippen mit kleiner Bewegung.**
- **Fehler behoben, Schnitt:** „Minuten pro Übungstag“ ließ Tage ohne Übung weg. Wer täglich 10 Minuten übt und einen Tag aussetzt, lag damit vor jemandem, der täglich 10 Minuten übt und einmal nur 9. Jetzt „Minuten pro Tag“: Summe geteilt durch alle Tage seit deinem ersten Übungstag (höchstens 14), Pausetage eingeschlossen. Heute zählt erst, wenn du geübt hast, weil der Tag noch läuft; morgens steht also „7 von 7“, nicht „7 von 8“. Der Kalender zählt jetzt genauso. Die gestrichelte Linie heißt „Schnitt pro Tag“ und zeigt dieselbe Zahl.
- **Zahlen passen zusammen:** Die Zahlen über den Säulen ergeben die Summe oben, die Minuten in der Tageskarte die Zahl über ihrer Säule. Bisher wurde jede Zahl für sich aus den Sekunden gerundet (etwa 112 über den Säulen, 111 oben). Gerundet wird jetzt je Tag und Sprache, alles andere ist die Summe davon (unter 30 Sekunden „<1“, zählt nicht mit), auch bei „Die 14 Tage davor“.
- **Säulen:**
  - Die Sprachen stehen mit einer schmalen Fuge übereinander statt nahtlos; die obere hat runde Ecken.
  - Kleine Anteile sind mindestens 3 px hoch, statt als Haarstrich auf der Säule zu kleben.
  - Die Skala reicht mindestens bis 15 Minuten: Sechs Minuten am ersten Tag füllen nicht mehr die ganze Höhe.
- **Leere Tage:** Jeder Tag behält seine Bahn: leer ohne Übung, gestrichelt am Pausetag (wie im Kalender), blass vor deinem ersten Übungstag (zählt nicht mit, nicht antippbar, kein Wochenstrich). Vierzehn Tage ohne Übung zeigen 0 statt „–“, keine Legende und „In den letzten 14 Tagen nicht geübt.“
- **Kennzahlen in einer Zeile:** „Minuten“, „Tagen geübt“, „Minuten pro Tag“. „In 14 Tagen“ steht schon in der Überschrift.
- **Antippen:** Die Karte blendet mit einer kleinen Bewegung nach oben ein (0,2 s), beim Wechsel zu einem anderen Tag blendet nur ihr Inhalt kurz auf; die Markierung der Säule blendet mit ein. Schließen ohne Bewegung, bei „Bewegung reduzieren“ gar keine. Liegt die Karte unter der Leiste unten, rollt die Ansicht so weit, dass sie ganz zu sehen ist.
- **„Tipp auf einen Tag für Details“** steht nur noch, bis du zum ersten Mal einen Tag angetippt hast, in den Lernminuten und im Kalender.
- **Tageskarte (auch im Kalender):** Bei weniger als 10 Aufgaben „3 von 3“ statt „100 %“. Fehler behoben: Der Punkt nach dem letzten Thema rutschte allein in eine neue Zeile; ebenso bei den Verweisen unter den Fehlerquellen.
- Speicherstand: neuer Merker `used.dayTap`; ältere Stände laden unverändert.

## 24.64.1
**Rundenende: Jedes Thema mit Fehler steht in „Themen dieser Runde“, die fehlerfreien lassen sich aufklappen.**
- **Fehler behoben:** Die Liste zeigte höchstens fünf Themen. Hakte es in mehr Themen, verschwanden die übrigen mit ihren Fehlern hinter „und 4 weitere Themen“. Jetzt steht jedes Thema mit Fehler da; sind es weniger als fünf, wird wie bisher mit fehlerfreien Themen auf fünf Zeilen aufgefüllt, die meisten Aufgaben zuerst.
- **„und 8 weitere Themen ohne Fehler“** sagt jetzt, was die Zahl zählt, und klappt auf, wie die Liste bei den Etappen; „Weniger zeigen“ klappt wieder zu. Nach jeder Runde ist sie wieder zugeklappt.
- Speicherstand unverändert.

## 24.64.0
**„Dein Weg“ zeigt die Zeit: Der Abstand zwischen zwei Etappen wächst mit der Zeit dazwischen, Pausen sind gestrichelt, ältere Etappen klappen je Jahr auf. Dazu bei fünf Redewendungen die belegte Herkunft.**
- **Abstände nach Zeit:** Die Höhe zwischen zwei Etappen wächst mit der Wurzel der Zeit, gedeckelt: 1 Tag 7 px, 1 Woche 19, 1 Monat 38, 3 Monate 66, ab etwa 5 Monaten 84. Etappen eines Tages stehen ohne Abstand. So bleibt ein Tag von einem Monat und ein Monat von einem halben Jahr unterscheidbar, und die Liste wird nach einem Jahr nur gut ein Viertel länger.
- **Dauer als Text:** ab 2 Wochen rechts in der Datumsspalte („3 Wochen“, ab 9 Wochen „2 Monate“, ab 2 Jahren „2,5 Jahre“). Kürzere Abstände zeigt nur die Höhe.
- **Pausen:** Ab 3 Tagen ohne Üben ist die Spur gestrichelt, wie der freie Tag im Kalender; ruht nur eine Sprache, nur ihre Spur. Der Text dazu: „7 Wochen, davon 16 Tage Pause“ oder „7 Wochen Pause“. Tage, die schon aus dem Protokoll gefallen sind (seit 24.63.3 als Monatssumme), gelten nicht als Pause.
- **Jahreswechsel** als Trennlinie über die ganze Breite, darunter das ältere Jahr. Daten im laufenden Jahr ohne Jahreszahl („16. Mai“), ältere mit.
- **„heute“** trennt die nächsten Ziele von den erreichten Etappen.
- **Nächste Ziele in der Reihenfolge, in der sie voraussichtlich kommen,** das nächste direkt über „heute“. Bisher stand die Reihenfolge fest; „500 Aufgaben, noch 13“ stand mitten im Block, obwohl es als Nächstes kam. Geschätzt wird nach dem Tempo der letzten 14 Tage (in den ersten Tagen seit dem Anfang), Serien nach dem Kalender, gefestigte Sätze nach den Fälligkeiten der Sätze, die beim nächsten Richtigen 21 Tage erreichen. Angezeigt wird weiter nur der Abstand („noch 13“).
- **Ältere Etappen je Jahr gefaltet statt „Ganzen Weg zeigen“:** Die letzten fünf Etappen stehen einzeln; liegt der Schnitt mitten in einem Tag, bleibt der Tag zusammen. Ältere stehen je Jahr in einer Zeile („Jan – Aug 2028 · 11 Etappen“), Punkte auf den Spuren zeigen, wo etwas gefaltet ist. Antippen klappt das Jahr an Ort und Stelle auf, mit denselben Abständen und einer kurzen Bewegung (nicht bei „Bewegung reduzieren“); die Jahreszeile bleibt im Blick. Ein Jahr mit höchstens zwei älteren Etappen steht ohne Faltung da. Der erste Übungstag bleibt immer ganz unten.
- **Herkunft bei Redewendungen:** Wo sie belegt ist und sich kurz erklären lässt, steht sie als eigene Zeile unter der Lösung, beim ersten Kontakt auch bei richtiger Antwort, danach bei falscher: ingen ko på isen (verkürzt aus „… så länge rumpan är i land“), ana ugglor i mossen (dänisch, Wölfe statt Eulen), buscarle tres pies al gato (ursprünglich cinco), dar gato por liebre (Gasthäuser im Siglo de Oro), un cero a la izquierda. Geprüft wurden alle 72 Wendungen; wo es nur unsichere oder legendenhafte Erklärungen gibt (el quinto pino, tomar el pelo, hablar por los codos, inte ha alla hästar hemma …), steht keine.
- Speicherstand unverändert. Welche Jahre aufgeklappt sind, gilt nur bis zum Verlassen der Ansicht.

## 24.63.3
**Etappen durchgesehen: Nach mehr als einem Jahr hätte „Dein Weg“ seinen Anfang verloren, Serien zählten dort in Einzelfällen anders als die Serienanzeige, dazu kleinere Unstimmigkeiten.**
- **Fehler behoben, nach 400 Übungstagen:** Das Tagesprotokoll behält 400 Tage. Was herausfiel, fehlte bisher überall, wo daraus gezählt wird: Der „Erste Übungstag“ wanderte mit, „2 Jahre mit Tagwerk“ und „500 Übungstage“ wären nie gekommen, Übungstage, Aufgaben und Zeit im Überblick und in „Jahr für Jahr“ wären gesunken, und eine Etappe wie „25.000 Aufgaben“ hätte beim erneuten Überschreiten ein zweites Mal kommen können. Jetzt:
  - Erreichte Etappen werden mit Datum gespeichert und bleiben, auch wenn die Zahl dahinter wieder sinkt. Ein zweites Mal kommen sie nicht.
  - Herausfallende Tage bleiben als Monatssumme erhalten (Übungstage, Aufgaben, Zeit, neue und gefestigte Sätze je Sprache) und zählen überall mit.
  - Nebenbei bleiben so auch die Daten der Wortschatz-Etappen stabil; die Tagesstände werden nach 120 Tagen ausgedünnt, wodurch das Datum sonst später auf den nächsten erhaltenen Tag gerutscht wäre.
- **Fehler behoben, Serien:** „Dein Weg“ und „Jahr für Jahr“ (längste Serie) zählten Serien mit einer eigenen, leicht anderen Regel. Nach einer gerissenen Serie konnte ein späterer Pausetag dort die neue Serie beenden, obwohl die Serienanzeige sie weiterzählte; dann kam etwa „7 Tage in Folge“ nicht. Jetzt gilt überall dieselbe Regel.
- **„Dein Weg“, als Nächstes:** auch die nächste Serie („14 Tage in Folge, noch 7 Tage“) und die nächste Aufgaben-Etappe, wie am Rundenende. Die nächsten Ziele richten sich nach dem höchsten erreichten Wert. „1 Stunden geübt“ heißt jetzt „1 Stunde geübt“.
- **Themen:** „Thema „Zahlen“ sitzt“ statt „„Zahlen“ sitzt“, das passt auch bei Themennamen in der Mehrzahl. Eine nächste Halbierung steht nur noch da, solange die Fehlerquote über 2 % liegt; darunter bräuchte der Nachweis Tausende Aufgaben je Thema.
- **Rundenende:** Eine Etappe aus einem anderen Jahr trägt die Jahreszahl („18. Nov 2026“). Steht eine Etappe nicht von heute im Kasten (Runde über Mitternacht), steht ihr Datum statt „heute“. „Und N weitere“ ist bei jeder Runde wieder zugeklappt.
- **Jahrestag** bei einem ersten Übungstag am 29. Februar: in Jahren ohne diesen Tag am 1. März.
- Ein Tagwerk, das vor dem Update angefangen und danach beendet wird, zeigt keine Etappen-Liste, statt alle Etappen als neu (die Kennungen haben sich geändert).
- Speicherstand: neue Felder `way` (erreichte Etappen) und `logArch` (Monatssummen herausgefallener Tage). Beim ersten Start werden die bisherigen Etappen gespeichert; „Sprache zurücksetzen“ entfernt die Etappen dieser Sprache und ihren Teil der Monatssummen.

## 24.63.2
**Themen-Etappe am Rundenende aufgeräumt: das Thema einmal als Überschrift, darunter die Stufen mit der Fehlerquote vorher und nachher.**
- Bisher stand der Themenname dreimal im Kasten („„Konditional & si-Sätze“: Fehler halbiert“, „… wieder halbiert“, „… wieder halbiert“), und die Sprache rutschte ans Zeilenende. Jetzt: „Konditional & si-Sätze · Spanisch“ als Überschrift, in der Leiste „Fehler halbiert, von 24 % auf 10 %“, „Fehler wieder halbiert, von 10 % auf 4,4 %“, „Nächste Halbierung: auf unter 2,2 %“.
- Die Zählung darunter in einem kurzen Satz: „Je 480 Aufgaben: vorher 48 falsch, zuletzt 21.“
- „Themenblatt“ und „Dein Weg“ stehen gemeinsam am Ende des Kastens.
- Veröffentlichen: Findet GitHub das eben hochgeladene Paket beim ersten Versuch nicht (so bei 24.63.1), versucht es der Lauf nach einer halben Minute ein zweites Mal.

## 24.63.1
**Themen-Etappen messen Verbesserung gegenüber jeder früheren Zeit, nicht nur gegenüber den ersten 40 Aufgaben. Jede Halbierung zählt, auch eine langsame über Jahre, etwa von 10 % auf 5 %.**
- **Blöcke statt Anfangswert:** Die Antworten eines Themas liegen in Blöcken zu 60 Aufgaben. Ist ein Block voll, vergleicht die App gleich große Abschnitte: 60, 120, 240, 480, 960 … Aufgaben. Kurze Abschnitte erkennen schnelles Lernen, lange den langsamen Rückgang; ab 480 Aufgaben reicht der Vergleich bis zur letzten Etappe des Themas zurück.
- **„Fehler halbiert“, beliebig oft:** höchstens halb so viele Fehler wie in einem früheren Abschnitt, und statistisch klar. Danach ist der neue Stand der Bezug; jede weitere Halbierung kommt als „Fehler wieder halbiert“. „Dein Weg“ zeigt als Nächstes die nächste Halbierung mit Ziel („unter 4 %“).
- **„Sitzt“ (einmal je Thema):** irgendwann sicher über 15 % falsch, jetzt sicher darunter; praktisch von über 20 % auf unter 8 %.
- **Kein Rauschen:** Ein voller Block ändert sich nicht mehr, geprüft wird nur beim Vollwerden. So gibt es nicht bei jeder Runde einen neuen Wurf. Die Schwellen sind per Simulation gewählt (`tools/themen-etappen.js`): Bei gleichbleibender Quote kommt etwa eine falsche Halbierung je 60 Themenjahre; ein Wechsel aus 1 von 3 und 2 von 3 falsch löst nie etwas aus. Der Preis: Eine Halbierung von 10 % auf 5 % braucht Abschnitte von 480 bis 960 Aufgaben, also Monate.
- Speicherstand: neues Feld `tblk` (Fehler je Block, etwa 2 Zeichen je 60 Aufgaben), `tbase` entfällt. Beim Laden entstehen die Blöcke aus dem Fehlerprotokoll; bisherige Themen-Etappen bleiben und kommen nicht doppelt.

## 24.63.0
**Etappen zeigen sich in dem Moment, in dem du sie erreichst: am Rundenende direkt unter dem Titel, mit Siegel am Stempel. Dazu neue Etappen für Themen, deren Fehlerquote deutlich gesunken ist, für verankerte Sätze und eine Monatsbilanz.**
- **Jede Etappe im Moment:** Bisher kamen nur gefestigte Sätze und Serien als kleiner Hinweis am Rundenende; 100 Aufgaben, Wortschatz, Übungszeit standen still in „Dein Weg“. Jetzt erscheint jede Etappe, die in der Runde erreicht wurde. Erkannt wird sie, indem die App „Dein Weg“ vor und nach der Runde vergleicht; so gibt es keine Etappe doppelt, auch wenn ein Satz aus „gefestigt“ herausfällt und wiederkommt.
- **Eine Liste je Art:** Serien und gefestigte Sätze hatten zwei verschiedene Schwellenlisten (Rundenende und „Dein Weg“). Jetzt gilt je Art eine: Serie 7, 14, 30, 50, 100, 150, 200, 250, 300, 365 Tage, danach jede 100 und jedes Jahr; gefestigt wie bisher in „Dein Weg“. „Zur Hälfte gefestigt“ fällt weg.
- **Ausschnitt aus „Dein Weg“ unter dem Titel:** die vorige Etappe derselben Art mit Datum, die heutige, die nächste mit Abstand („noch 15“). Fallen mehrere zusammen, steht eine vorn (was über Können spricht vor dem, was über Fleiß spricht), die übrigen in einer Zeile. „Dein Weg“ führt zur ganzen Liste.
- **Die Sätze selbst:** Bei „gefestigt“ und „verankert“ stehen die Sätze, die in dieser Runde die Schwelle überschritten haben, zum Anhören; die mit den meisten Fehlern zuerst („dreimal falsch, jetzt 22 Tage Abstand“), ab vier Sätzen „und N weitere“.
- **Siegel:** An Etappentagen bekommt der grüne Haken einen gezackten Rand in der Sprachfarbe, der sich nach dem Haken zeichnet (bei „Bewegung reduzieren“ steht er gleich da). Außerhalb des Tagwerks steht an Etappentagen ein Siegel mit Punkt statt Haken; sonst bleibt es ohne Stempel.
- **Themen-Etappen:** „„Konditional & si-Sätze“: Fehler halbiert“ und später „… sitzt“. Verglichen werden die ersten 40 Aufgaben eines Themas mit den letzten 40 bis 60. „Halbiert“ heißt: Fehlerquote höchstens halb so hoch, mindestens 10 Prozentpunkte niedriger und statistisch klar (z ≥ 2). „Sitzt“ heißt: am Anfang mindestens 20 % falsch, jetzt höchstens 3 von 60. Jede Stufe einmal je Thema. Ob du an einem Tag 1 von 3 oder 2 von 3 falsch hast, ändert daran nichts. Unter dem Ausschnitt stehen die Zahlen und der Weg zum Themenblatt.
- **Verankert:** „Erster Satz verankert“, dann 10, 25, 50 … verankerte Sätze (Abstand ab einem Jahr), frühestens im Frühjahr 2027.
- **Monatsbilanz:** Beim ersten Tagwerk eines Monats steht am Ende der Vormonat: Tagwerke, neu gefestigte Sätze, Etappen und ein Monatskalender in der Kodierung von „Übungstage“; im Januar dazu das Vorjahr in einer Zeile. Danach verschwindet die Monatszeile auf „Heute“.
- **Kalender:** Die Tageskarte nennt die Etappen dieses Tages.
- **Vibration:** Etappen kurz, kurz, lang; abschaltbar wie bisher.
- **Fehler behoben:** „Sprache zurücksetzen“ ließ die Fehlerquellen dieser Sprache stehen. Jetzt werden sie mit gelöscht, ebenso die Themen-Etappen.
- Speicherstand: neue Felder `log.mc`, `log.ac`, `tbase`, `etap`, `used.monthShown`, `run.wayBefore`; `run.strongBefore` entfällt. Ältere Stände laden unverändert, Etappen aus der Zeit davor bleiben mit ihrem Datum.

## 24.62.1
**Satzbank durchgesehen: Zeitangaben an anderer Stelle zählen jetzt, in beiden Sprachen. Dazu drei Stellen, an denen Falsches als richtig galt.**
- **Zeitangaben:** Alle 216 Sätze mit Zeitangaben durchgesehen (hoy, mañana, ayer, anoche, siempre, esta semana, en 2015 …; idag, i morgon, igår, nu, i somras, klockan sju, nästa år …). In 110 davon fehlte eine übliche Stellung, 181 Fassungen sind neu, zum Beispiel No dormí bien ayer, Le buscas siempre tres pies al gato, Quedamos delante del cine a las ocho, I morgon ringer jag, Nu måste jag gå, Sedan i söndags har det snöat oavbrutet.
  - Aufgenommen nur, was natürlich klingt. Nicht aufgenommen: gezwungene Stellungen (¿La semana pasada dónde fue la fiesta?) und Umstellungen, die den Bezug ändern (hoy nur im ersten von zwei Sätzen).
  - Schwedisch: vorn nur mit dem Verb an zweiter Stelle. „Nu jag måste gå“ und „Igår jag träffade …“ bleiben falsch, ein Test hält das fest.
  - Die Lückenfüllungen ändern sich dadurch nicht (geprüft für alle Sätze).
- **Fehler behoben, Hördiktat:** Es zählten auch die Alternativen eines Satzes. „Visité a mi abuela ayer“ galt als richtig gehört, obwohl „Ayer visité a mi abuela“ zu hören war, ebenso Synonyme. Jetzt zählt nur der Satz, der vorgelesen wird.
- **Fehler behoben, Spanisch:** Beim Vergleich fiel ein „tu“ am Satzanfang weg, gedacht für „tú“ ohne Akzent. Es ist aber das Possessiv: „Prima me cayó genial …“ galt als richtig für „Tu prima me cayó genial …“. Jetzt bleibt „tu“ stehen; „Tu eres …“ für „Eres …“ ist „fast richtig“ mit Hinweis auf den Akzent, wie jeder fehlende Akzent.
- **Fehler behoben, Spanisch:** Ebenso fiel „yo“ in „Yo que tú, no lo haría“ weg, „Que tú, no lo haría“ galt als richtig. In dieser Wendung gehört yo dazu.
- Wörterbuch: 22 Wörter aus den Alternativen ergänzt (fattar, kompis, uppehåll, framme, respondiste, muestro, acordarme …), damit sie sich nachschlagen lassen, wenn eine Alternative als Lösung erscheint.

## 24.62.0
**Verbalperiphrasen bei „Fortgeschritten“ ohne verratenes Muster, und genauere Rückmeldung bei vier gemeldeten Aufgaben.**
- **Periphrasen:** Das Muster neben der Aufgabe („acabar de + Infinitiv“) nannte das gesuchte Verb; übrig blieb nur die Endung. Bei „Fortgeschritten“ steht jetzt „Muster zeigen“, wie schon bei der Grundform. Was gesucht ist, ergibt sich aus dem deutschen Satz (gerade, wieder, seit).
- **Ohne Muster zählt jede richtige Füllung,** nicht nur die mit dem Muster. Neu als richtig: no ha parado / ha dejado de llover desde ayer, a pesar del ruido seguía durmiendo, rompió a llover, rompió a llorar, rompieron a reír, comienzo a trabajar, he estado toda la mañana intentando llamarte, he estado dos horas esperando, llevo / estoy diciéndolo desde hace meses. Die gezeigte Lösung bleibt die Periphrase. Gleiche Formen ohne Periphrase, die etwas anderes sagen, bleiben falsch (están treinta años casados, empieza a llover für „Es regnet wieder“).
- **Fehlendes Reflexivpronomen wird erklärt:** „Si llueve mañana quedamos en casa“ ist zu Recht falsch, die Rückmeldung sagte aber nur „Der Unterschied liegt woanders“. Jetzt: „„nos“ fehlt: quedarse = bleiben; quedar allein heißt meist sich verabreden oder übrig sein.“ Gilt für alle spanischen Sätze, wenn das Wörterbuch die Form als reflexiv führt; bei nos, os und te muss die Person passen (nos llamó bleibt außen vor).
- **Satzbank, Wortstellung:** „Si mañana llueve, nos quedamos en casa“ galt als falsch, ebenso „Suelo ir al trabajo a pie“. Beide Stellungen zählen jetzt.
- **Erklärungen passend zum Fehler:**
  - Se convirtió en …: Die Erklärung sagt jetzt, warum se volvió hier nicht geht (volverse steht ohne en und meint eher den Charakter).
  - Suelo ir andando …: Statt „auch normalmente + Präsens“, das nach der falschen Antwort „normalmente“ wie ein Widerspruch klang: normalmente voy, nicht normalmente ir.
- Wörterbuch: quedamos = wir bleiben, wir blieben (vorher nur „wir blieben“), ohne nos meist „wir verabreden uns“.

## 24.61.2
**Thema üben: Die erzeugten Themen haben wieder einen Balken, jetzt grün und erst ab 10 Aufgaben.**
- Ein Balken ist schneller verglichen als „45 von 67“ gegen „34 von 45“. Er zeigt den Anteil richtiger Antworten der letzten bis zu 50 Aufgaben, dieselbe Zahl wie der Text daneben.
- Grün statt in der Sprachfarbe, damit er nicht wie der Fortschrittsbalken der Satz-Themen aussieht. Die Erklärung steht über der Gruppe.
- Unter 10 Aufgaben bleibt es beim Text („3 Aufgaben, 2 richtig“): Ein voller Balken nach drei Versuchen wäre Scheingenauigkeit.

## 24.61.1
**Thema üben und Heute: Balken und Zahlen zeigen, was sie messen.**
- **Fehler behoben, „Thema üben“:** Gleich aussehende Balken maßen zwei verschiedene Dinge. Bei Satz-Themen den gefestigten Anteil, bei erzeugten Themen (Verben mit Präposition, Verbformen und andere) die Trefferquote. So war „Begleiter & Adjektive“ nach 3 von 3 richtigen Aufgaben voll und „Konditional“ mit 27 geübten, noch nicht gefestigten Sätzen leer. Der Satz oben („wie viel davon gefestigt ist“) stimmte für die erzeugten Themen nicht.
- **Jetzt:** zwei Gruppen. „Sätze“ mit Balken für den gefestigten Anteil, die Erklärung steht direkt darüber. „Immer neu erzeugt“ ohne Balken, nur Text: unter 10 Aufgaben als Anzahl („3 Aufgaben, 2 richtig“), danach Prozent über die letzten bis zu 50 Aufgaben. Dasselbe im Grammatik-Training, das bisher schon nach 3 Versuchen „67 % richtig“ zeigte.
- **Fehler behoben, Heute:** „Schwächste Themen“ sortierte nach derselben gemischten Zahl. Solange noch kein Satz gefestigt sein kann (die ersten drei Wochen), standen dort einfach die ersten drei Satz-Themen der Liste, unabhängig von den Fehlern.
- **Jetzt:** „Meiste Fehler, letzte 30 Tage“ mit denselben Zahlen und derselben Reihenfolge wie „Fehlerquellen nach Thema“, Balken grau für Aufgaben und rot für Fehler. Erst ab 8 Fehlern in 30 Tagen (wie dort) und nur Themen mit mindestens 2 Fehlern. Genus, Uhrzeiten und Zahlen fehlen, weil sie eigene Übungen haben.

## 24.61.0
**Neu gezählt, noch ohne Anzeige: wie oft du einen neuen Satz beim ersten Mal richtig hast, je Thema und Monat.**
- **Warum:** „Gefestigt“ zählt Sätze, die du dir gemerkt hast, und wächst vor allem mit der Zeit. Ob die Grammatik sitzt, zeigt sich bei Sätzen, die du noch nie gesehen hast. Daraus wird ab Januar eine Anzeige wie „Konditional, neue B2-Sätze: November 14 von 20, Januar 26 von 30“; sie ersetzt die geplante Wochenbilanz zum Schwerpunkt.
- **Was zählt:** nur der erste Versuch an einem neuen Satz, in der Form, in der neue Sätze immer kommen (Lücke oder Kacheln), gewertet wie in den Fehlerquellen. Getrennt nach Stufe (A2, B1, B2) und Tatoeba, damit leichtere Sätze in schwachen Themen den Vergleich nicht schönen. Eigene Sätze und Grammatik-Generatoren zählen nicht mit.
- **Speicher:** neues Feld `first`, je Monat ein paar Zahlen, ohne Löschfrist. Ältere Stände und Backups laden unverändert; „Sprache zurücksetzen“ löscht auch diesen Teil.
- Fahrplan und Ideenliste nachgetragen: die Ideen zur Zahl „gefestigt“ mit Noten, dazu Schwerpunkt erst ab 10 Aufgaben (B) und „verankert“ ausblenden (B−).

## 24.60.1
**Fehlerquellen nach Thema: Der Balken zeigt jetzt dasselbe wie die Zahl daneben.**
- **Fehler behoben:** Der Balken maß die Fehler im Verhältnis zum Thema mit den meisten Fehlern, die Zahl daneben aber Fehler von Aufgaben. So war „12/58“ (ein Fünftel falsch) ganz voll und „2/4“ (die Hälfte) ein Sechstel davon; das Schwerpunktthema stand fast immer mit vollem Balken oben, weil es die meisten Aufgaben bekommt.
- **Jetzt:** grau alle Aufgaben im Thema, rot die falschen, beide auf einer Skala. Die Länge zeigt die Menge, der rote Teil im Grau den Anteil. Themen mit wenigen Aufgaben sehen klein aus statt wie eine sichere Quote. Die Erklärung oben nennt beide Farben.
- **Reihenfolge:** wie bisher nach Anzahl der Fehler; bei Gleichstand zuerst das Thema mit mehr Aufgaben, dort ist die Aussage belastbarer. Vorher entschied bei Gleichstand der Zufall der Speicherreihenfolge.

## 24.60.0
**Paket 5: 84 neue spanische B2-Sätze für Objektpronomen, gustar & Co., Reflexivverben, Präpositionen, Verbalperiphrasen, Redewendungen und falsche Freunde.**
- Je 12 Sätze pro Thema, jeder mit Erklärung, jedes Wort im Wörterbuch.
- Neu geübt werden unter anderem:
  - Pronomen: das vorangestellte Objekt (El portátil no te lo puedo prestar), lo für ein Adjektiv (no lo es), Pronomen am Gerundium (trayéndonoslas)
  - gustar & Co.: importar, fastidiar, sobrar, tocar, convenir, caer bien
  - Reflexivverben: atreverse, negarse, arrepentirse, das Passiv mit se (se alquilan) und das unpersönliche se (se tarda)
  - Präpositionen: oponerse a, consistir en, carecer de, influir en, apostar por
  - Periphrasen: llevar sin, no acabar de, andar + Gerundium, tener + Partizip, terminar por, llegar a, romper a, seguir sin, hay que
- Zwölf neue Redewendungen mit wörtlicher Bedeutung, darunter estar en el quinto pino, dar gato por liebre und ser harina de otro costal.
- Zwölf neue falsche Freunde, etwa Aula/aula, Torte/torta, Termin/término, Kamin/camino, Tempo/tiempo, Konkurs/concurso.
- „Fehler finden“ bekommt sieben neue gustar-Sätze. Jeder dort eingesetzte Fehler ist sicher falsch: keine Sammelnamen, keine Subjekte aus zwei Teilen.
- Abwechslung gemessen mit `tools/vielfalt.js`: 41 % neue Inhaltswörter, im Schnitt 12,3 Wörter je Satz.
- Themenblatt Verbalperiphrasen um terminar por, llegar a und tener + Partizip ergänzt; die Regel nennt jetzt auch das Partizip.
- Wörterbuch berichtigt, auch bei älteren Sätzen:
  - os = euch (vorher „oder“), tía = Tante, hija = Tochter (vorher Onkel, Sohn)
  - consistir en = bestehen in (vorher „bestehen aus“)
  - como = wie (vorher „ich esse“), cocina = Küche (vorher „kocht“), bebidas = Getränke, la cuesta = der Hang
  - un trabajo = eine Stelle, el departamento = die Abteilung

## 24.59.0
**Paket 4: 68 neue schwedische Sätze für Zeit & Ort, Zukunft & Modalverben, Modalpartikeln, falsche Freunde und Redewendungen.**
- Je 16 Sätze für Zeit & Ort und Zukunft, je 12 für die übrigen drei Themen, fast alle B2. Jeder Satz hat eine Erklärung, jedes Wort steht im Wörterbuch.
- Neu geübt werden unter anderem i vintras, i somras, inom, från och med, vid sjutiden, var tjugonde minut, lär (soll), fick (musste), måste ha + Supinum, slippa sowie die Partikeln ändå und minsann.
- Zwölf neue Redewendungen, darunter glida in på en räkmacka, ana ugglor i mossen, gå över ån efter vatten und ha is i magen, jede mit der wörtlichen Bedeutung.
- Zwölf neue falsche Freunde, etwa Tal/tal, Flug/fluga, Laden/lada, Kiste/kista, Rente/ränta, Tablett/tablett.
- Abwechslung gemessen mit `tools/vielfalt.js`: 43 % neue Inhaltswörter, im Schnitt 10,6 Wörter je Satz.
- Themenblatt Modalpartikeln als Übersicht: ein Satz Einleitung, zehn Zeilen mit Partikel, Bedeutung und Beispiel. Ein Test prüft, dass jede Partikel, die mindestens zweimal geübt wird, dort eine Zeile hat.

## 24.58.2
**Themenblatt Verbalperiphrasen als Übersicht.**
- Vorher vier fette Zeilen und eine Regel über sieben Zeilen. Jetzt ein Satz Einleitung und neun Zeilen mit Form, Bedeutung und Beispiel (llevar + Zeit, acabar de, volver a, soler, ponerse a, dejar de, estar a punto de, seguir, ir), danach ein Satz, was konjugiert wird.
- Ein Test hält alle Themenblätter mit Übersicht knapp: höchstens ein Satz Einleitung, jede Zeile vollständig.

## 24.58.1
**Themenblatt aufgeräumt: „werden“ als kleine Übersicht, Hauptknopf immer sichtbar, Beispiele mit verschiedenen Lösungen.**
- **„werden“:** Die fette Einleitung hatte sechs Zeilen, die Regel war eine Aufzählung mit Punkten über sieben Zeilen. Jetzt: ein Satz Einleitung, darunter die fünf Verben als Übersicht (Verb, wann, Beispiel), danach zwei Zeilen zu llegar a ser und „für kurze Gefühle nicht volverse“.
- **Alle Themenblätter:** „10 Aufgaben üben“ und „Schließen“ bleiben unten stehen, wenn das Blatt länger ist als der Bildschirm; vorher lag der Knopf bei langen Blättern unter dem Rand.
- **Beispiele:** Die drei Beispiele waren zufällig aus den kürzesten Sätzen gewählt, bei „werden“ zeigten sie oft dreimal quedarse. Jetzt zeigen sie möglichst verschiedene Lösungen: bei „werden“ drei verschiedene Verben (se quedó und me quedé zählen als eines), bei por/para beide, bei ser/estar beide.

## 24.58.0
**Neues Thema Spanisch: „werden“ mit ponerse, volverse, hacerse, quedarse und convertirse en (Inhaltspaket 3 von 8).**
- **Warum:** Deutsches „werden“ hat im Spanischen kein einzelnes Gegenstück, und wer es wörtlich nimmt, greift daneben (se hizo rojo statt se puso rojo). Bisher gab es dazu einen einzigen Satz.
- **36 Sätze** von A2 bis B2 (8, 14, 14): ponerse für kurze Gefühle und Aussehen (se puso pálida, me pongo nerviosa), volverse für bleibende Veränderungen im Wesen (se ha vuelto desconfiado), hacerse für eigenes Zutun, Beruf und Zeit (se hizo médico, se hace tarde), quedarse für Folgen und Verluste (se quedó ciego, sin trabajo, en blanco, embarazada), convertirse en + Nomen, llegar a ser, se me hace difícil, acabar enfermo. Wo zwei Verben gehen (se vuelve/se hace más prudente), sind beide richtig.
- **Themenblatt** mit Regel und Beispielen, Kachel unter „Fortschritt“, eigene Runde unter „Thema üben“; der Nachschub von Tatoeba sucht mit eigenen Mustern (se puso, se volvió, llegó a ser …). Einen „typischen Fehler“ gibt es für dieses Thema nicht: Ein eingesetztes falsches Verb wäre oft nicht eindeutig falsch.

## 24.57.0
**96 neue spanische Sätze auf B2, länger und mit Wörtern, die der Satzbank fehlten (Inhaltspaket 2 von 8).**
- **Je 16 neue B2-Sätze** in Konditional & si-Sätze, Subjuntivo oder Indikativ, Indefinido vs. Imperfecto, Perfecto vs. Indefinido, por oder para, ser oder estar. Jeder mit Erklärung am Satz und Alternativen, bei Perfecto/Indefinido und im Wortschatz (plomero, mesero, enojado, refrigerador) auch die in Lateinamerika übliche Fassung. Jedes dieser Themen hat jetzt 32 bis 44 B2-Sätze statt 16 bis 28.
- **Mehr Wortschatz:** Die spanische Satzbank kennt jetzt 808 statt 613 Grundformen; 42 % der Inhaltswörter im Paket sind neu, im Schnitt hat ein neuer Satz 10,9 Wörter (bisherige B2-Sätze: 7,3). Für die Quote bekamen 24 Sätze aus dem ersten Entwurf frischere Wörter (dimitir, plantilla, sequía, cláusula abusiva, trimestre …).
- **Neue Fälle:** Konditional für unbestätigte Meldungen (el virus habría llegado), gemischte si-Sätze (si … hubiera tenido, ahora estaríamos), de haberlo sabido, Zukunft aus Sicht der Vergangenheit; Indikativ als Gegenbeispiel (aunque mit Tatsache, está claro que); conocer und lograr mit Bedeutungswechsel im Indefinido; ser/estar mit Bedeutungswechsel (estar rico, ser listo/estar listo, estar malo, ser orgulloso), estar de camarero, estar de baja; por/para in festen Wendungen (por lo visto, para colmo, salir por).
- **„Fehler finden“:** Neue Sätze erweitern die Aufgaben aus der Satzbank. Zwei Entwürfe hätten Fehler erzeugt, die nicht eindeutig falsch sind (Relativsatz in einer Frage, el hecho de que); sie verlangen den Subjuntivo jetzt sicher (no conozco a ningún …, no significa que). Die Regel steht in docs/CONTENT.md.
- **Messwerkzeug:** `tools/vielfalt.js` zählt Hilfsverben und Kopula (haber, ser, estar; ha, vara, bli) nicht mehr als Wortschatz.

## 24.56.0
**96 neue schwedische Sätze auf B2, länger und mit Wörtern, die der Satzbank fehlten (Inhaltspaket 1 von 8).**
- **Je 16 neue B2-Sätze** in Inversion & „inte“, Wortstellung im Nebensatz, Präteritum oder Perfekt, Partikelverben, sin/hans und Passiv. Jeder mit Erklärung am Satz, deutschen Fassungen und Alternativen. Damit hat jedes dieser Themen 32 B2-Sätze statt 16; bei „Fortgeschritten“ reicht ein Thema als Schwerpunkt der Woche jetzt rund zwei Wochen statt einer.
- **Mehr Wortschatz:** Ausgewählt nach Häufigkeitslisten unter den Wörtern, die der Satzbank fehlten, quer durch Arbeit, Gesellschaft, Gesundheit, Medien und Gefühle (vårdcentral, utsläpp, styrelse, reseräkning, sjukskriven, eftertraktad …). Die Satzbank kennt jetzt 797 statt 590 Grundformen; 44 % der Inhaltswörter im Paket sind neu. Die neuen Sätze haben im Schnitt 10 Wörter, die bisherigen B2-Sätze 7,8.
- **Neue Fälle für Fortgeschrittene:** „inte förrän“ und „hur … än“ vorn, mehrere Satzadverbien im Nebensatz (eftersom bussen ändå inte går), „schon lange“ mit Perfekt statt Präsens, hans im Subjekt eines om-Satzes, var sitt (je ein), s-Passiv unregelmäßiger Verben (stals), „wird geduzt“ als duar man.
- **„Fehler finden“:** Bei sin/hans aus der Satzbank wird die falsche Form jetzt auch vor Mehrzahl-Nomen richtig gebildet (sina hyror statt sin hyror); das Wörterbuch kennzeichnet dafür Plural.
- **Werkzeug:** `node tools/vielfalt.js` misst neue Sätze gegenüber dem letzten Stand (neue Inhaltswörter, Länge, Satzanfänge). Ein Test hält die B2-Sätze abwechslungsreich: kein Zwei-Wort-Anfang öfter als achtmal, höchstens ein Fünftel beginnt mit der ersten Person. Ein Plan-Test hing an der Reihenfolge der Satzbank und verteilt seine Fälligen jetzt reihum über die Themen.
- **Fahrplan** für die Inhalte in docs/IDEEN.md: acht Pakete, als Nächstes 96 spanische B2-Sätze.

## 24.55.2
**„Fortschritt“ durchgesehen: Jede Zahl sagt, was sie zählt.**
- **Fehler behoben, Überblick:** Unter 10 Stunden Lernzeit stand die Zeit in ganzen Stunden, bei 81 Minuten also „1 Stunden“. Jetzt „81 Minuten“, ab 10 Stunden mit Komma, wie bei den Lernminuten; ebenso in „Jahr für Jahr“. Bei einem einzigen Tag heißt es „1 Übungstag“, „1 Tagwerk“, „1 Aufgabe“.
- **Themen:** „Inversion & „inte“ 0/36“ stand neben einem zu zwei Dritteln gefüllten Balken. Die Zahl zählte die gefestigten Sätze, der helle Balken die geübten, erklärt erst unter dem ganzen Raster. Jetzt steht beides da: „24 geübt · 0 gefestigt“, bei unberührten Themen „36 Sätze, neu“.
- **Fehlerquellen:** Wie schon bei „Fehlerart“ sagen jetzt auch „Thema“ („Fehler je Thema, von allen Aufgaben im Thema“) und „Übungsart“ („Anteil falscher Antworten je Übungsart“) oben, was die Zahl ist, statt es erst darunter zu erklären.
- **Sprachen:** „Behalten 98 %, heute“ las sich wie eine Quote von heute. Gemeint war, wann zuletzt geübt wurde; das steht jetzt in eigener Zeile: „heute geübt“.
- **Behalten:** Liegt die Quote deutlich über dem Plan, riet die App zu einem längeren Tagwerk. Ist das Niveau nicht „Fortgeschritten“, verweist sie jetzt zuerst darauf, mit Link zu den Einstellungen: Leichte Sätze erklären eine hohe Quote besser als ein zu kurzes Tagwerk.
- **Anzeige:** „Lesetext-Lücken 91 %“ bricht nicht mehr zwischen Zahl und Prozentzeichen um.
- Nachgerechnet und richtig: Serie, Übungstage, Tagwerke je Sprache, Aufgaben, Lernminuten je Tag, Uhrzeit, Dein Weg samt Daten, Behalten, Stand der Sätze, Wiederholungen der nächsten Tage, Fehlerquellen, Tageskarten. „Abrufbar“ ist die Summe der FSRS-Wahrscheinlichkeiten; direkt nach dem Üben zählt auch ein eben falsch beantworteter Satz fast voll, das ist so gewollt und steht in der Erklärung zum Begriff.

## 24.55.1
**Fehlerart zeigt Anzahlen statt Prozent; Wortschatzfehler in Redewendungen, Falschen Freunden und Lesetext-Lücken zählen als Wortschatz.**
- **Anzeige:** „Form oder Funktionswort 94 %“ ließ sich als „94 % falsch“ lesen, mit demselben roten Balken wie die Fehlerquote unter „Übungsart“. Es war aber der Anteil an allen getippten Fehlern. Jetzt steht oben „So verteilen sich deine 18 getippten Fehler:“, rechts die Anzahl, und unten führt ein Verweis zur Fehlerquote unter „Übungsart“.
- **Fehler behoben, Fehlerart:** Ein falsches Wort in einer Lücke zählte immer als „Form oder Funktionswort“, auch wenn die Lücke das Wort selbst abfragt. „kjolen“ statt „skjortan“ (kosta skjortan) oder „blir“ statt „stannar“ (bleiben) waren so Formfehler, „Wortschatz“ kam bei Lücken nie vor. Themen mit `vocab:true` (Redewendungen, Falsche Freunde, Lesetext-Lücken) prüfen jetzt das Wort: dieselbe Wortfamilie in anderer Form bleibt Grammatik („skjorta“ statt „skjortan“), ein anderes Wort ist Wortschatz und belastet weiter das Thema. Ein Ausrutscher außerhalb des geprüften Teils belastet das Thema nicht.
- **Wortfamilie:** Kennt das Wörterbuch nur eines der beiden Wörter, gilt das andere als Form davon, wenn es mit der Grundform beginnt („bilarnas“ zu „bilen“).
- Bereits gespeicherte Fehler behalten ihre Einordnung und fallen nach 30 Tagen aus der Ansicht. Am Speicherformat ändert sich nichts.

## 24.55.0
**Feste Wendungen beim ersten Kontakt mit ihrem wörtlichen Bild als Hinweis; „Weiß ich nicht“ zählt bei Wiederholungen richtig; Kacheln liegen nie schon gelöst da.**
- **Redewendungen:** „Das ist doch nicht das Ende der Welt. → Det är väl inte hela ___.“ kam als erste Begegnung mit der Wendung. Ohne sie zu kennen, war die Lücke nur zu raten, das Deutsche führt nicht zu „världen“. Jetzt zeigt die Lücke beim ersten Kontakt das wörtliche Bild („wörtlich: nicht die ganze Welt“), bei „Fortgeschritten“ hinter „Wörtlich zeigen“ wie die Grundform. So baut man die Wendung selbst aus dem Bild. Beim zweiten Versuch in derselben Runde und ab dem zweiten Kontakt gibt es das Bild nicht mehr, dann ist es Abruf. Wendungen, deren Bild schon im Deutschen steht (zwei Fliegen mit einer Klappe), bleiben ohne Hinweis. Warum nicht „erst zeigen, dann abfragen“: siehe docs/RESEARCH.md.
- **Inhalte:** Das wörtliche Bild fehlte bei ingen fara (keine Gefahr), ta det lugnt (nimm es ruhig), no pasa nada (es passiert nichts), estar en las nubes (in den Wolken sein), echar una mano (eine Hand werfen), dazu nu en gång (nun einmal) bei den Modalpartikeln. Ein Test prüft jetzt jede Redewendung: Entweder steht die Bedeutung des Lückenworts im deutschen Satz, oder die Erklärung nennt das Bild.
- **„Er kommt wohl bald.“** nimmt jetzt auch „Han kommer väl snart.“ an, wie schon „Hon har väl glömt det.“ für „Sie hat es wohl vergessen.“ Die Erklärung sagt den Unterschied: väl klingt nach „doch wohl“, man erwartet Zustimmung.
- **Fehler behoben, „Weiß ich nicht“:** Die App stellte dabei nicht fest, ob der Satz schon bekannt und fällig war. Eine aufgegebene Wiederholung zählte im Tagesprotokoll als neuer Satz statt als nicht gewusste Wiederholung, und sie zählte nicht als Rückfall. Dadurch fehlten solche Sätze bei „Hartnäckige Sätze“, und die Behaltensquote auf „Fortschritt“ war zu gut. Ab jetzt richtig; ältere Tage bleiben, wie sie sind.
- **Fehler behoben, Kacheln:** Vermieden wurde nur, dass die Kacheln in der Reihenfolge des Zielsatzes liegen. Eine Alternative („jag jobbar inte Idag“ zu „Idag jobbar jag inte.“) oder der Zielsatz mit Ablenkwort dazwischen (Partikelverben, bei drei Wörtern in jedem sechsten Fall) lagen gelegentlich schon gelöst da. Jetzt nie; gelöst Liegendes wird ohne neuen Zufall weitergedreht. Daran scheiterte auch ab und zu ein Browser-Test.
- **Anzeige:** Bricht ein langer Hinweis um, beginnt er links bündig statt eingerückt.
- **Tests:** Die Regeln zum Mischen der Themen (24.54.0) gelten für beide Sprachen und werden jetzt auch für Schwedisch geprüft.
- 10 neue Einheitstests (296), 1 neuer Browser-Test (90).

## 24.54.0
**Zeitschätzung nach deinem Tempo, Themen im Tagwerk gemischt statt in Blöcken, Verbformen als ganze Sätze, vorgelesen wird immer der ganze Lösungssatz.**
- **Zeitschätzung:** „etwa 15 Min.“ stand da, gebraucht waren 5. Die Schätzung nahm feste 20 bis 45 Sekunden je Aufgabe. Jetzt misst die App beim „Weiter“ die Sekunden je erstem Versuch und Übungsart (die letzten 20, ohne Pausen ab zwei Minuten) und schätzt daraus. Solange es noch keine eigenen Werte gibt, gilt das Tempo der letzten 30 Übungstage aus dem Tagesprotokoll, damit die Zahl sofort stimmt. Neues Feld `pace`, ältere Stände und Backups laden unverändert.
- **Themen im Tagwerk:** Bei vielen fälligen Sätzen eines Themas kamen bis zu 17 von 32 Aufgaben aus demselben Thema, oft vier, fünf hintereinander, und die Lösung war absehbar. Jetzt je Thema höchstens 5 Wiederholungen (ein Viertel der Plätze); der Rest bleibt fällig und kommt morgen zuerst, nach zwei Tagen Verzug auch über die Grenze. Neue Sätze höchstens zwei je Thema, der Schwerpunkt der Woche wie gedacht ein Drittel (vorher bis zur Hälfte). Die Reihenfolge ist eine Zufallsreihe, in der das Thema der letzten Aufgabe nur mit halbem Gewicht wiederkommt, nach derselben Regel wie die Fehlerarten bei „Fehler finden“: Blöcke werden selten (Dreierblock in 6 statt 17 % der Tagwerke), aber nichts ist verboten, aus der letzten Aufgabe lässt sich also nicht ablesen, was sicher nicht kommt. Neue Sätze stehen nicht mehr gesammelt am Ende. Zuerst kommt eine Wiederholung.
- **Aufgeräumt:** Die gewichtete Zufallsauswahl stand dreimal einzeln im Code (Fehlerarten, Satzrahmen bei ser oder estar, Reihenfolge); jetzt eine Funktion `pickWeighted`, dazu `REPEAT_DAMP` als gemeinsamer Wert für „zuletzt dran, halbes Gewicht“.
- **Vorlesen:** Bei „fast richtig“ in Lückenaufgaben (etwa ein fehlender Akzent) las die App nur das eingesetzte Wort oder „ellas estuvieron“ ohne Satzanfang. Jetzt wird immer genau der Lösungssatz vorgelesen, der dasteht, automatisch und über den Knopf. Gilt auch für Satzbank-Sätze, wenn deine nächstliegende richtige Fassung angezeigt wird.
- **Uhrzeit und Preis in Worten:** Der Vorlese-Knopf in der Rückmeldung las nichts vor. Die Lösung steht jetzt als ganzer Satz mit dem Gesuchten fett („75 kr = Det kostar **sjuttiofem** kronor.“), Knopf und Automatik lesen ihn.
- **Verbformen (Spanisch):** Statt Bruchstücken wie „ayer ellas estuvieron“ ganze Sätze mit Ergänzung: „Ayer ellas estuvieron en casa.“, „Es importante que él pida ayuda.“ Jede Ergänzung passt zu allen vier Signalen und allen Personen; vivir kommt nicht mit „ayer“.
- **ser oder estar:** Lücke am Satzanfang ergab „son las tres.“ mit kleinem Anfang, jetzt „Son las tres.“
- **Wörterbuch:** verdura, respuesta, futuro.
- **Test repariert:** „Zurück schließt ein offenes Fenster“ hing vom Fundstück des Tages ab und scheiterte an jedem Tag mit „Falscher Freund“ oder „Erinnerst du dich?“. Er nutzt jetzt einen Lesetext.
- 15 neue Einheitstests (286), 2 neue und 2 erweiterte Browser-Tests (89), darunter Backup, Einspielen auf leerem Gerät, Rückgängig und Zurücksetzen mit dem neuen Feld. Tests zur Reihenfolge legen den Zufall fest, statt von ihm abzuhängen.

## 24.53.0
**Jedes Wort der Lesetexte steht im Wörterbuch; Lücken aus Lesetexten kommen jetzt aus fast jedem Satz.**
- **Wörterbuch:** 2.800 neue Einträge für die 48 Lesetexte, mit der im Text gemeinten Bedeutung zuerst (vindby = Windböe, diputada = Abgeordnete, så fort = sobald). Antippen im Text zeigt die deutsche Bedeutung jetzt auch offline; vorher fehlten 1.098 schwedische und 1.004 spanische Wörter. Gebeugte Formen verweisen auf ihre Grundform, die selbst einen Eintrag hat.
- **Lesetext-Lücken:** Statt 40 % der schwedischen und 55 % der spanischen Sätze geben jetzt 262 von 263 und 256 von 260 eine Lücke her, mit gut 900 verschiedenen Wörtern je Sprache statt 83 und 149. Die seltenen Wörter, um die es beim Lesen geht, sind jetzt dabei. Hinweise ohne Erklärung nach dem Doppelpunkt („Sameby“ statt „Sameby: Gemeinschaft für …“).
- **Bedeutungen ergänzt:** cuenta auch Konto, skada auch verletzen, subir auch erhöhen, llamar auch nennen, llamarse = heißen. Wo die vorhandene Grundform ein anderes Wort meint (vår = unser, kalla = kalt, ren = sauber, acordar = sich erinnern), haben die Formen im Text eine eigene Bedeutung (våren = der Frühling).
- **Nachschlagen:** Ein Doppelpunkt nach dem Wort („pocas:“) verhindert nicht mehr, dass Mehrzahl und weibliche Formen gefunden werden.
- **Zurücksetzen einer Sprache** löscht auch deren beim Lesen nachgeschlagene Wörter.
- **Backup:** Nachgeschlagene Wörter, gelesene Texte und eine offene Lesetext-Lücke im Tagwerk überstehen Export, Einspielen auf einem leeren Gerät und Rückgängig; danach wirken sie wie vorher. Neue Tests dafür.
- **Doku:** Regeln für Wörterbucheinträge zu neuen Texten in docs/CONTENT.md.
- Die App wird dadurch rund 95 KB größer (1.138 KB).
- 5 neue Einheitstests (271), 1 neuer und 1 erweiterter Browser-Test (87).

## 24.52.0
**Lücken aus Lesetexten neu: nur aus gelesenen Texten, deutsche Bedeutung als Hinweis, nachgeschlagene Wörter zuerst.**
- **Fehler behoben:** Die Übung sollte nur gelesene Texte nehmen, suchte aber unter „vasa“, während unter „sv:vasa“ gespeichert wird. Der Filter griff nie, die Lücken kamen aus allen Texten. Ohne gelesenen Text wird die Übung jetzt gar nicht angeboten; das Thema nennt den Grund.
- **Hinweis ist die deutsche Bedeutung**, groß über dem Satz, dazu der Anfangsbuchstabe als Platzhalter in der Lücke (Sprache, l… = lengua, nicht idioma). Die Grundform bleibt zweiter Hinweis, bei „Fortgeschritten“ auf Tipp. Vorher half entweder die Grundform (madre → madres, nur Endung anhängen) oder es gab nur zwei Anfangsbuchstaben (di… → raten). Im Spanischen waren 28 % der Lücken Raten und 34 % nur eine Endung.
- **Wortwahl:** nur Wörter, deren Grundform im Wörterbuch steht. Funktionswörter, Grundwortschatz und alles aus A2-Sätzen fallen heraus, gebeugte Verben kommen doppelt so oft (pidió, volvieron, gick), Hilfsverben nie. Abgefangen werden gleich lautende Nomen (la cocina, lagar), weibliche Nomen (partida ≠ partido), Partizipien als Adjektiv, se-Verben und feste Wendungen (så fort = sobald).
- **Beim Lesen nachgeschlagene Wörter** werden gemerkt und kommen ab dem Tag danach zuerst dran, „Nachgeschlagen in …“. Richtig ergänzt an einem späteren Tag: abgehakt. Falsch: bleibt. Ohne Wörterbucheintrag mit zwei Anfangsbuchstaben. Neues Feld `used.looked`, ältere Stände laden unverändert.
- **„Lückentext üben“ nach dem Lesen** bringt eben nachgeschlagene Wörter zuerst; reichen die Wörter mit Bedeutung nicht für acht Lücken, füllt es wie bisher auf.
- **Rundenende:** Bei einer verpassten Lücke steht unter dem Satz „pidió = bestellen, bitten“ statt der Bedeutung allein, die wie eine Übersetzung aussah.
- **Grenze:** Nur 26 % der Textwörter ab fünf Buchstaben stehen im Wörterbuch. Eine Lücke hergeben derzeit 40 % der schwedischen und 55 % der spanischen Textsätze.
- 8 neue Einheitstests (266), zwei Browser-Tests erweitert.

## 24.51.0
**„Schwierigste Sätze“ wird zum Reiter „Sätze“ unter „Fehlerquellen“; der Knopf zum Extra-Üben entfällt.**
- **Neuer Reiter „Sätze“** neben Thema, Übungsart und Fehlerart. Er zeigt bis zu 6 hartnäckige Sätze: bei Wiederholungen mindestens zweimal nicht gewusst, noch nicht gefestigt, in den letzten 30 Tagen geübt. Fehler beim ersten Kontakt mit einem neuen Satz zählen nicht mehr mit; vorher reichten zwei Fehler insgesamt.
- **Thema je Satz:** Unter jedem Satz steht sein Thema, ein Tipp öffnet die Regel mit „10 Aufgaben üben“. Teilen sich mindestens zwei Sätze ein Thema, nennt die Zeile darunter das Muster, etwa „Konditional & si-Sätze steckt in 2 von 3 Sätzen“.
- **Knopf „Diese Sätze üben“ entfernt.** Die Lösungen standen direkt darüber, die Runde prüfte also kaum Abruf, zählte aber als Wiederholung und verschob die nächste planmäßige. Die Sätze kommen im Tagwerk ohnehin öfter.
- Bei weniger als 8 Fehlern in 30 Tagen öffnet der Abschnitt direkt mit „Sätze“, sofern es welche gibt.

## 24.50.2
- **Fortschritt, „Schwierigste Sätze“:** Die Sätze standen in einer schmalen Spalte, ein Wort je Zeile, und „2× falsch“ ragte hinein. Ursache: Die Variantenzeilen von „Land & Leute“ nutzten denselben Klassennamen `kv` mit festem Raster (28 px für die Flagge). Sie heißen jetzt `kvar`; der Satz nimmt wieder die volle Breite, die Zahl steht rechts. Neuer Browser-Test prüft das für beide Sprachen.

## 24.50.1
- **Üben, Zeile „Land & Leute“:** „22 Einblicke in Sprache, Alltag und Gesellschaft“ statt „22 Einblicke, 13 davon mit Karte“. Die Zeile sagt jetzt, worum es geht; die Zahl der Karten half bei der Entscheidung nicht, und die Karten sieht man drinnen ohnehin.

## 24.50.0
**Neue Spanienkarte mit den autonomen Gemeinschaften; Regionalsprachen auf der Karte, vos-Karte korrigiert.**
- **Neue Karte „Spanien“** aus Natural Earth (gemeinfrei): 17 autonome Gemeinschaften, Ceuta, Melilla und Andorra. Die Kanaren stehen verkleinert im Kasten unten links.
- **catalán, gallego, euskera** hat jetzt eine Karte, und der Text ist vollständig. Vorher nannte er nur Katalonien, Galicien und das Baskenland. Jetzt: Katalanisch ist auch auf den Balearen und in Valencia Amtssprache (dort valenciano genannt), in Andorra die einzige. Baskisch gilt auch im Norden Navarras, nur in der zona vascófona; auf der Karte ist Navarra deshalb heller.
- **las comunidades autónomas** hat eine Karte: Andalusien als bevölkerungsreichste Gemeinschaft, rund 8,7 Millionen Einwohner (INE, 1. Januar 2025), Ceuta und Melilla als Punkte.
- **vos sos: Karte korrigiert.** Sie färbte Paraguay und ganz Mittelamerika als „tú“. Laut Diccionario panhispánico de dudas ist vos in Argentinien, Uruguay und Paraguay allgemein üblich und in den meisten Ländern Mittelamerikas verbreitet. Jetzt steht Paraguay bei Argentinien und Uruguay, Mittelamerika ist heller eingefärbt. Der Text sagt dasselbe.
- Varianten ohne Flagge rücken nicht mehr ein.
- **Werkzeug:** Für die Spanienkarte braucht `npm run geo` Natural Earth „admin 1“ (rund 40 MB, bleibt außerhalb von Git; Befehl im Kopf von build_geo.js) und topojson-server.
- **Wörterbuch:** Ceuta und Melilla.
- 1 neuer Einheitstest (255).

## 24.49.0
**Land & Leute neu gegliedert, vier neue Karten; Grammatik-Begriffe je Sprache.**
- **Land & Leute:**
  - Oben ein Filter nach Kategorie, mit Anzahl: Alle, Sprache, Geografie, Alltag, Gesellschaft. „Sprache“ steht jetzt vorn, dort sind die meisten Karten.
  - „Ins Tagwerk“ ist ein kleiner Knopf neben dem Titel statt einer eigenen Zeile unter jeder Karte. Was er tut, steht einmal in der Einleitung.
  - Karten mit passendem Lesetext verlinken ihn: allemansrätten, Systembolaget, föräldraledig, Sápmi, Norrland, Essenszeiten, Mate, Sprachen Spaniens. „Zurück“ führt wieder nach Land & Leute, der Filter bleibt.
  - Die Nordkarte hat oben keinen leeren Streifen mehr: niedriger und etwas breiter.
- **Vier neue Karten, Fakten an Quellen geprüft:**
  - **skånska:** Schonen gehörte bis 1658 zu Dänemark (Frieden von Roskilde). Schonisch hat das r hinten im Rachen und Doppellaute. Die Karte färbt Schonen als Teil Schwedens.
  - **el seseo:** z und c vor e und i klingen im größten Teil Spaniens wie englisches th, in Lateinamerika, auf den Kanaren und in großen Teilen Andalusiens wie s (RAE, Ortografía).
  - **¿Qué tortilla?:** in Spanien ein Omelett, in Mexiko, Mittelamerika, Puerto Rico, der Dominikanischen Republik und Bolivien ein Maisfladen (DLE, 3. Bedeutung).
  - **¿coger o tomar?:** in Spanien „nehmen“, in Mexiko, Argentinien, Uruguay, Paraguay, Venezuela und Bolivien derb für Sex. Dort sagt man tomar oder agarrar.
  - **Geprüft und weggelassen:** „rolig“ (schwedisch lustig, norwegisch und dänisch ruhig) steht schon bei den falschen Freunden. „piso, departamento, apartamento“ wäre die sechste Wortvariante ohne neuen Gedanken.
- **Grammatik-Begriffe:**
  - Die Liste zeigt nur die Begriffe der gewählten Sprache, je 27. Supinum erscheint nicht mehr im Spanischen, Subjuntivo nicht mehr im Schwedischen.
  - 17 Begriffe gelten für beide Sprachen, etwa Perfekt, Präsens, Infinitiv und Nebensatz. Sie haben je eine eigene Erklärung mit eigenem Beispiel statt eines Satzes für beide Sprachen.
  - Neu: Plusquamperfekt, Modalverb, Objekt, Relativsatz. Sie stehen in Erklärungen, waren aber nicht antippbar. Auch „Reflexivpronomen“ und „Reflexives Verb“ sind jetzt antippbar.
  - Imperativ, Hilfsverb und Reflexivverb gibt es jetzt auch fürs Schwedische, weil Satzbank und Wörterbuch sie dort verwenden. Partizip, Konditional und Konjugation bleiben spanisch, Supinum, Inversion und die Begriffe zur Bestimmtheit schwedisch. Ein Test prüft, dass kein Begriff in den Erklärungen einer Sprache vorkommt, für die er keine Fassung hat.
- **Wörterbuch:** 10 neue Einträge, darunter „cena“ als Abendessen. Bisher stand dort nur die Verbform von cenar.
- 5 neue Einheitstests (254), 4 neue Browser-Tests (85).

## 24.48.0
**Mehr Indefinido, Doku zusammengeführt.**
- **19 neue Sätze im Thema „Perfecto vs. Indefinido“, alle mit Indefinido und klarem Zeitpunkt.** Darunter ayer llamé, anoche vimos, el lunes pasado empezó, hace tres meses abrieron, en 1992 Barcelona organizó. Vorher hatte das Thema fast nur Perfecto, und „Fehler finden“ hatte für Indefinido nur 4 Quellsätze.
- **„Fehler finden“ nutzt jetzt 25 Indefinido-Sätze statt 4.** Neu erkannt werden auch „hace dos años“, „el sábado pasado“ und reflexive Formen: „nos casamos“ wird zu „nos hemos casado“, das Pronomen bleibt stehen. Die Erklärung nennt beide Formen, zum Beispiel „Mit „el lunes pasado“ (abgeschlossen) steht Indefinido: empezó, nicht ha empezado.“
- **Doku:**
  - THEMEN.md ist aufgelöst. Die Themen für weitere Lesetexte und alle offenen Ideen stehen in IDEEN.md, die Leitlinien für Themen und die Liste der geschriebenen Texte in CONTENT.md.
  - IDEEN.md hat ein neues Lagebild, einen Fahrplan mit drei Schritten und die heute verworfenen Varianten von „Fehler finden“ unter „zurückgestellt“.
  - RESEARCH.md begründet, warum „Fehler finden“ richtige Sätze enthält und den Zufall nicht mit festen Regeln steuert.
- **Wörterbuch:** 24 neue Einträge.
- 1 neuer Einheitstest (249).

## 24.47.0
**„Fehler finden“: sieben Fehlerarten je Sprache statt vier, Auswahl nach Wahrscheinlichkeit.**
- **Warum:** Im Schwedischen war jede zweite Aufgabe Wortstellung, im Spanischen 70 % ser/estar oder por/para. Bei so wenigen Arten kam dieselbe oft zwei-, dreimal hintereinander.
- **Neu, Schwedisch:**
  - **sin/hans:** aus der Satzbank, nur wo „sin“ nicht stehen kann, etwa „Lisa och sin man bor i Lund“ oder „… att sin bror är sjuk“. Danach den richtigen Besitzer eintippen (hennes, hans, deras, dess).
  - **Präpositionen** (blev förvånad på → över) und **feste Verbindungen** (göra ett beslut → fatta) aus den Auswahllisten. Danach das richtige Wort eintippen.
  - Wortstellung ist jetzt zwei getrennte Arten: Stellung von inte & Co. und Inversion.
- **Neu, Spanisch:**
  - **gustar & Co.:** Einzahl und Mehrzahl vertauscht, aus der Satzbank (me gusta los libros, me duele los pies).
  - **Präpositionen** (me olvidé en llamarte → de) und **Konnektoren** (por lo tanto → sin embargo, auch aus mehreren Wörtern). Danach das richtige Wort eintippen.
- **Nicht aufgenommen:** sin → hans („Anna ringer hennes mamma“ ist auch richtig, dann mit anderem Besitzer) und „me da igual“ → „me dan igual“. In beiden Fällen wäre der Fehler nicht eindeutig.
- **Auswahl nach Wahrscheinlichkeit, ohne feste Regeln.** Feste Regeln wie „nie zweimal dieselbe Art“ oder „höchstens drei richtige Sätze in Folge“ durchschaut man mit der Zeit, und dann verraten die vorigen Aufgaben die nächste.
  - **Richtig oder fehlerhaft:** Das entscheidet jedes Mal unabhängig der Zufall (40 % richtig). Aus den vorigen Sätzen lässt sich nichts ablesen.
  - **Welche Fehlerart:**
    - Eigene Fehler zählen: Themen, in denen in den letzten 30 Tagen viel danebenging, kommen bis doppelt so oft, sichere halb so oft.
    - Die Art der letzten Aufgabe hat halbes Gewicht. Sie bleibt möglich (rund 8 % statt 14 %), nur mischt es sich besser.
    - Arten mit wenigen Sätzen in der Satzbank (Indefinido: 4) kommen seltener, damit sich nicht dieselben Sätze häufen.
- **Themenblatt:** Den „typischen Fehler“ gibt es jetzt auch für sin/hans, gustar, Präpositionen und Konnektoren.
- **Wörterbuch:** 18 neue Einträge für die eingesetzten falschen Formen (encantan, städa, såsom …).
- 5 neue Einheitstests (248).

## 24.46.0
**8 neue spanische Lesetexte auf B2/C1**, jeder mit drei Fragen und drei Sätzen fürs Tagwerk.
- **El Ecce Homo de Borja:** die missglückte Restaurierung von 2012, die dem Ort fast 300.000 Besucher brachte; Cecilia Giménez starb im Dezember 2025.
- **Las doce uvas:** die Trauben zu den Glockenschlägen der Puerta del Sol. Beide Erklärungen für den Ursprung stehen im Text: Madrid in den 1880er-Jahren und die Ernte in Alicante 1909.
- **El silbo gomero:** gepfiffenes Spanisch auf La Gomera, Pflichtfach seit 1999, UNESCO-Kulturerbe seit 2009.
- **El regreso del lince ibérico:** von 94 Tieren im Jahr 2002 auf 2.663 laut Zählung 2025; heute sterben die meisten im Straßenverkehr.
- **Las cholitas luchadoras:** Wrestlerinnen in Pollera in El Alto seit 2001, zwischen Selbstbehauptung und Touristenblick.
- **Clara Campoamor y el voto femenino:** die Abstimmung vom 1. Oktober 1931 (161 zu 121), der Streit mit Victoria Kent, die erste Wahl 1933 und was danach kam.
- **El ratoncito Pérez:** die Zahnmaus, 1894 von Luis Coloma für den achtjährigen Alfons XIII. erfunden.
- **El mate:** Zubereitung, die Regeln beim Teilen, das Gesetz von 2013 in Argentinien, Verbrauch in Uruguay und Argentinien.

Alle Zahlen und Daten sind vorher an Quellen geprüft. Zeitgebundenes steht mit Jahr im Text.
- **Doku:** Unter „Bewertet“ steht neu die Idee „Fehler finden mit zwei Kandidaten“ (B).

## 24.45.0
**„Fehler finden“ neu: richtig oder falsch, dann verbessern.**
- **Warum:** Bisher steckte in jedem Satz genau ein Fehler, und jede Sorte hatte nur einen Kandidaten. Das einzige ser/estar, por/para oder Adverb im Satz war also immer die Antwort. Man suchte, statt zu prüfen.
- **Rund 40 % der Sätze sind jetzt richtig.** Neben „Weiß ich nicht“ steht „Kein Fehler“. Wer im richtigen Satz ein Wort antippt, sieht „Der Satz war richtig.“ (das Wort rot hinterlegt, nicht durchgestrichen) und die Regel dazu. Wer bei einem fehlerhaften Satz „Kein Fehler“ wählt, sieht die übersehene Stelle.
- **Formfehler werden verbessert.** Bei Subjuntivo, Indefinido statt Perfecto, schwedischem Präteritum statt „har …“ und der bestimmten Form („det stora hus“) folgt dem Finden ein Eingabefeld: „Statt „he ido“:“. Gilt als richtig mit der Form („fui“) oder dem ganzen verbesserten Satz. Bei fehlendem Akzent fast richtig; bei falscher Form falsch mit „Fehler gefunden, aber richtig heißt es „fui““.
- **Paare** (ser/estar, por/para, en/ett, den/det, Stellung von inte und Inversion) bleiben beim Antippen. Dort folgt die Verbesserung aus dem Finden.
- **Kleinigkeiten:**
  - Schwedische Sätze in der Übung enden mit Punkt wie die Lösung.
  - In der Lösung ist nur das Geänderte markiert, auch wenn die Verbesserung kürzer ist (vorher war bei „he ido“ → „fui“ der Rest des Satzes mitmarkiert).
- **Ende einer Übungsrunde:**
  - Erzeugte Aufgaben zählen unter ihrem Thema (ser oder estar, Subjuntivo …), nicht mehr pauschal als „Fehler finden“. Damit erscheinen auch nach „Fehler finden“ die „Themen dieser Runde“.
  - **Nach einer fehlerfreien Runde** steht neu „Als Nächstes“: das Thema, das in den letzten 30 Tagen am häufigsten danebenging (ab 5 Aufgaben, mindestens jede fünfte falsch), mit „Thema üben“.
- 7 neue Einheitstests (243), 2 neue Browser-Tests (81).

## 24.44.0
**8 neue schwedische Lesetexte auf B2/C1**, jeder mit drei Fragen und drei Sätzen fürs Tagwerk.
- **Dagen H:** der Wechsel zum Rechtsverkehr 1967, gegen eine Volksabstimmung mit fast 83 Prozent Nein.
- **Kalle Anka klockan tre:** die Disney-Stunde an Heiligabend seit 1960, mit den Zuschauerzahlen von 2020 und 2025.
- **Studentflaket:** Abifeiern auf der Ladefläche und die Regeln dafür (20 km/h, Geländer, Fahrer ab 21).
- **Almedalsveckan:** von Palmes Rede 1968 bis zu gut 3 100 Veranstaltungen 2026, mit der Kritik daran.
- **Vargen delar Sverige:** Bestand 2025/26, Referenzwert 170 und dann 220, die gestoppte Jagd 2026, die Beschlüsse für 2027.
- **Vasaloppet:** Gustav Vasas Flucht, das erste Rennen 1922, das Frauenverbot von 1923 bis 1981.
- **Alva Myrdal:** Familienpolitik, auch die Befürwortung der Sterilisierung, dann UN, Abrüstung und Friedensnobelpreis 1982.
- **Meänkieli – vårt språk:** Minderheitensprache im Tornedal, Assimilierung in der Schule, Wahrheitskommission 2023.

Alle Zahlen und Daten sind vorher an Quellen geprüft (Behörden, Gerichte, Statistik, seriöse Presse). Zeitgebundenes steht mit Jahr im Text. Die 8 spanischen Texte folgen mit 24.45.

## 24.43.0
**Redewendungen als neues Thema in beiden Sprachen.**
- **Je 24 Sätze, 12 auf B1 und 12 auf B2.** Die Lücke sitzt auf dem Schlüsselwort des Bildes. Die Erklärung nennt die deutsche Entsprechung und die wörtliche Bedeutung, etwa „ha tummen mitt i handen = zwei linke Hände haben (wörtlich: den Daumen mitten in der Hand)“.
- **Schwedisch, zum Beispiel:**
  - ta det lugnt, ingen fara, kosta skjortan, det är inte mitt bord, slå två flugor i en smäll, gå som smort.
  - Dazu dra alla över en kam, ingen ko på isen, gå som katten kring het gröt, inte ha alla hästar hemma, lägga näsan i blöt, det regnar småspik, ta någon på sängen, ha skinn på näsan, sitta i klistret.
- **Spanisch, zum Beispiel:**
  - no pasa nada, estar hecho polvo, costar un ojo de la cara, ser pan comido, tomar el pelo, meter la pata, ponerse las pilas, dar en el clavo.
  - Dazu no tener pelos en la lengua, andarse por las ramas, buscarle tres pies al gato, hablar por los codos, ser uña y carne, no ver tres en un burro, quedarse de piedra, no pegar ojo.
- **Weitere richtige Fassungen:** Neben dem Bild zählt auch die schlichte Fassung, wo sie dasselbe sagt (kostar en förmögenhet, Det öser ner, costó una fortuna, me quedé helado).
- Der Nachschub von Tatoeba sucht für das Thema eigene Muster.
- **Wörterbuch:** 67 neue Einträge.
- 1 neuer Einheitstest (236).

## 24.42.0
**Modalpartikeln (Schwedisch) als neues Thema, Subjuntivo im Satzgefüge (Spanisch).**
- **Modalpartikeln:** 24 Sätze, 12 auf B1 und 12 auf B2, mit Erklärung je Satz.
  - Abgedeckt sind ju, väl, nog, visst, då, nämligen, alltså, faktiskt, egentligen, bara, nu en gång und das Widerspruchs-jo.
  - Die Lücke ist die Partikel. Die Erklärung nennt die deutsche Entsprechung und die Stellung, etwa „Im Nebensatz steht ju vor dem Verb: eftersom du ju ändå ska åka.“
  - Einen Generator gibt es nicht, weil die Bedeutung am Zusammenhang hängt.
  - Wo zwei Partikeln dasselbe sagen, zählen beide (väl und ju im Einwand, nog und säkert als Vermutung).
- **Subjuntivo im Satzgefüge:** 12 neue Sätze auf B2 im Thema Subjuntivo.
  - aunque mit Annahme (aunque no me creas) und mit Tatsache (aunque es rico, Indikativ).
  - como si mit Imperfecto und Pluscuamperfecto de subjuntivo.
  - Ein que-Satz als Subjekt (que no haya llamado me preocupa), no es que.
  - Zeitenfolge: quería que vinieras, me pidió que la ayudara, fue una pena que no pudierais venir.
  - Als Gegenbeispiel cuando mit Vergangenheit im Indikativ (cuando llegué).
  - Die Regel des Themas nennt jetzt auch como si und die Zeitenfolge.
- **Fehler finden (Spanisch):** Sätze mit aunque kommen dort nicht mehr vor. „Aunque no me crees“ ist als Tatsache auch richtig, also kein eindeutiger Fehler.
- **Wörterbuch:** 23 neue Einträge.
- 1 neuer Einheitstest (235); ein Test zur Auswahl nach Niveau zählt die Themen jetzt selbst, statt eine feste Liste zu haben.

## 24.41.0
**Neue Themen: Pluralklassen (Schwedisch) und Verbalperiphrasen (Spanisch).**
- **Pluralklassen (Schwedisch):** Neuer Generator im Grammatik-Training und im Tagwerk.
  - 52 Wörter aus allen Klassen: -or (flickor), -ar (bilar, nycklar, somrar), -er (datorer, museer), -r (skor), -n (äpplen, ögon), ohne Endung (hus, lärare, fönster) und mit Umlaut (böcker, män, möss, döttrar).
  - Gefragt ist die Mehrzahl, unbestimmt („två ___“, „zwei Bücher“) oder bestimmt („de här ___“, „diese Bücher hier“). Zeitwörter wie dag, natt oder sommar kommen nur unbestimmt vor, damit kein schiefer Satz entsteht.
  - Die Erklärung nennt beide Formen und die Regel der Klasse, etwa „lärare → lärare, bestimmt lärarna. Personen auf -are bleiben gleich; bestimmt -arna, das e fällt weg.“
- **Verbalperiphrasen (Spanisch):** neues Thema mit Generator (42 Aufgaben) und 24 Sätzen (12 auf B1, 12 auf B2).
  - Formen: llevar + Gerundium, acabar de, volver a, soler, ponerse a und echarse a, dejar de, estar a punto de, seguir + Gerundium, ir und venir + Gerundium, acabar + Gerundium, deber de.
  - Wo ein anderes Hilfsverb auch passt, zählt es (empezó a llover, continúa lloviendo, no para de llover).
  - Bei den Sätzen zählen auch Fassungen ohne Periphrase, wenn sie dasselbe sagen: hace tres años que estudio, todavía vive con sus padres, otra vez.
  - Der Nachschub von Tatoeba sucht für das Thema eigene Muster.
- **Wörterbuch:** 64 neue Einträge; die Formen der Pluralwörter kommen von selbst dazu.
- 4 neue Einheitstests (234).

## 24.40.0
**132 neue Sätze Spanisch auf B2/C1.**
- **Neue Sätze:** 12 je Thema, alle mit Erklärung am Satz und weiteren richtigen Fassungen, alle als B2 markiert. Spanisch hat jetzt 364 Sätze, davon 172 auf B2 (vorher 40). Bei „Fortgeschritten“ und 6 neuen Sätzen am Tag reicht das etwa vier Wochen.
- **Beispiele je Thema:**
  - ser/estar: Ereignis und Zustand im selben Satz (la conferencia es en el ayuntamiento, que está en obras), Passiv mit ser, maduro und verde mit beiden Bedeutungen.
  - Indefinido und Imperfecto: supe (erfuhr) und sabía, begrenzte Dauer (vivimos diez años).
  - Perfecto: desde que vivo aquí, este verano, en toda mi vida; dazu Sätze, in denen auch in Spanien das Indefinido steht (hace dos años).
  - Subjuntivo nach en cuanto, sin que, hasta que, dudar que und im Perfekt (hayáis tenido); dazu Gegenbeispiele mit Indikativ (aunque llueve, si te apetece, sé que).
  - por/para: para ser principiante, por si llueve, pasar por, trabajar para.
  - Objektpronomen bei Imperativ, Infinitiv und acabar de.
  - gustar & Co.: costar, quedar bien, dar igual, alcanzar, se me acaban.
  - Konditional Perfekt und gemischte si-Sätze, Vermutung über die Vergangenheit (habría unas cien personas).
  - Reflexivverben wie darse prisa, hacerse pasar por, ponerse de acuerdo.
  - Präpositionen wie constar de, contar con, cuidar de.
  - Falsche Freunde wie Karton, Milliarde, Chef, eventuell, Salat, Schal, Akte, Vase, Kollege, Notiz, Mappe, Regal.
- **Lateinamerika:** Wo dort etwas anderes üblich ist, zählt es mit, etwa Indefinido statt Perfecto, carro, mesero, apurarse, tomar statt coger.
- **Wörterbuch:** 180 neue Einträge, damit jedes Wort der neuen Sätze nachschlagbar ist.
- **Fehler finden:** Relativsätze mit „alguien que“ und „lo que“ kommen dort nicht mehr vor. „Busco a alguien que me ayuda“ und „Elige lo que más te gusta“ sind je nach Lesart auch richtig, also kein eindeutiger Fehler.
- 1 neuer Einheitstest (230).

## 24.39.0
**108 neue Sätze Schwedisch auf B2/C1, Firefox-Tests verbindlich, Anki-Anbindung entfernt.**
- **Neue Sätze:** 12 je Thema, alle mit Erklärung am Satz und weiteren richtigen Fassungen; 106 als B2 markiert, 2 als B1. Schwedisch hat jetzt 317 Sätze, davon 138 auf B2 (vorher 32). Bei „Fortgeschritten“ und 6 neuen Sätzen am Tag reicht das gut drei Wochen.
- **Beispiele je Thema:**
  - Wortstellung im Nebensatz: „inte ens“, „inte längre“, „som om“.
  - Inversion nach „knappt“, „först efter“, „ju … desto“.
  - Präteritum und Perfekt im selben Satz.
  - Partikelverben wie „stå ut med“, „ställa in“, „gå ut på“, „se till att“, „säga upp sig“.
  - sin, dess und deras im Infinitivsatz.
  - Zeitangaben mit „inom“, „under kvällens gång“, „före jul“.
  - Modalverben wie „lär“, „borde ha“, „höll på att“.
  - s-Passiv im Perfekt und bei Partikelverben.
  - Falsche Freunde wie eventuell, Bad, rar, Rat, Kissen, Öl, Ende, Hochzeit, Ansicht, arm, Büro.
- **Wörterbuch:** 180 neue Einträge, damit jedes Wort der neuen Sätze nachschlagbar ist.
- **Firefox:** Der Firefox-Job in GitHub Actions ist jetzt verbindlich wie Chromium; nach zwei grünen Läufen gab es keinen Grund mehr, ihn nur zur Information laufen zu lassen.
- **Anki-Anbindung entfernt:** „An Anki“ im Wörterbuch-Fenster und „Sätze aus Anki übernehmen“ in den Einstellungen. Beides wurde nicht genutzt. Früher übernommene Sätze bleiben, wie sie sind.
- Einheitstests 229 (3 zu Anki entfallen), Browser-Tests 79 (2 zu Anki entfallen).

## 24.38.0
**Satzbank durchgesehen: Erklärung zu jedem Satz, mehr richtige Fassungen.**
Alle 441 Sätze nach Regeln je Thema geprüft, ohne Nutzerdaten.
- **Erklärung zu jedem Satz:** 226 Sätze hatten keine eigene und zeigten bei einem Fehler nur die allgemeine Regel des Themas. Jetzt hat jeder Satz eine, und sie nennt die Regel am Satz selbst („Im att-Satz steht „inte“ vor dem Verb: att han inte kommer.“, „gustar richtet sich nach los libros (Mehrzahl), also gustan.“). Ein Test hält das für neue Sätze fest.
- **Fehler behoben:** Bei einem Satz zur Wortstellung erschien „Ohne Zeitpunkt, als Erfahrung oder bis heute andauernd: Perfekt mit „har …““, sobald in der Antwort kein „har“ stand, auch wenn es um etwas ganz anderes ging. Die eigene Erklärung des Satzes geht jetzt vor.
- **128 weitere richtige Fassungen,** zum Beispiel:
  - Schwedisch: „förrän“ nach Verneinung, „gå en promenad“, „Det är filmen jag aldrig har sett“, „Vi träffade varandra 2019“, „Jag minns inte hans namn“, „akta dig“.
  - Spanisch: Indefinido, wo es in Lateinamerika üblich ist („Nunca estuve en México“), „Ojalá que …“, „Antes de irte, apaga la luz“, „Puede que venga“, „Hace tres años que vivo aquí“, carro und auto.
  - Füllungen, die bisher nur in der Lückenaufgabe galten, gelten jetzt auch beim freien Übersetzen (etwa „Hon är på arbetet“, „Mi compañía está en Madrid“).
- **Zwei Regeln für alle Sätze** statt einzelner Alternativen:
  - Schwedisch: „har“/„hade“ darf im Nebensatz vor dem Supinum fehlen („… att han aldrig fått mejlet“). Nicht im Hauptsatz und nicht im Hördiktat.
  - Spanisch: Ein betontes Subjektpronomen mitten im Satz ist richtig, wenn der deutsche Satz dieselbe Person nennt („Creo que él tiene razón“ zu „… dass er recht hat“). Mit „ella“ bleibt es falsch.
  - Dazu „mail“ gleich „mejl“.
- **Doppelte deutsche Sätze aufgelöst:** „Plötzlich ging das Licht aus.“ stand zweimal; der zweite heißt jetzt „Plötzlich war der Strom weg.“ (se fue la luz). „An deiner Stelle würde ich das nicht machen.“ ebenso; der zweite heißt jetzt „Wenn ich du wäre, …“ (yo que tú). Die Lernstände bleiben, weil die Zielsätze gleich sind.
- 3 neue Einheitstests (232).

## 24.37.0
**Erzeugte Aufgaben durchgesehen, Browser-Tests auch in Firefox.**
Alle Ausgaben aller 21 Generatoren aufgelistet und von Hand geprüft.
- **Fehler behoben:** „Estoy de acuerdo con ti“ war falsch (richtig: contigo). Der Satz heißt jetzt „Estoy de acuerdo con tu propuesta“.
- **Weitere richtige Fassungen:**
  - Uhrzeiten: „klockan är kvart över tre“ und „klockan kvart över tre“, „las tres en punto“ und die Digitalform („las doce y cuarenta“, „las tres y quince“), wie in Lateinamerika und bei Ansagen üblich.
  - Umbauen Spanisch: das betonte Subjektpronomen („Quiero que tú vengas“, „Ayer nosotros dormimos bien“) und „Ojalá que …“.
  - Wortstellung: „har semester i juli“ neben „tar semester“ und „åker på semester“.
- **Genau eine richtige Option:** Sechs Auswahlaufgaben hatten eine zweite vertretbare Antwort unter den falschen. Ersetzt wurden:
  - „fiarse en“ (selten, aber korrekt)
  - „kostar tid“
  - „me da ilusión“
  - „quedamos en las ocho“
  - „tvätta tänderna“, dafür jetzt „städa“ als typische Falle für „putzen“
  - „fick examen“
- **Keine Wörter mit zwei richtigen Genera bei „el oder la?“:** radio (Spanien la, Lateinamerika el) und mar (la mar bei Seeleuten und Dichtern). Die Schreibprüfung markiert sie auch nicht mehr; im Wörterbuch stehen beide mit Hinweis.
- **ser/estar:** „nervioso“ und „triste“ kommen nur noch mit „hoy“, weil ohne Zeitangabe auch ser richtig wäre (ein nervöser Mensch). Die Erklärung sagt das. Bei „rico“ ist die Erklärung genauer: ser rico heißt bei Personen reich, bei Essen allgemein lecker.
- **Adjektive, die passen:** „Begleiter & Adjektive“ (Spanisch) kombiniert nur noch sinnvolle Paare (la playa bonita, el día perfecto), nicht mehr „la sangre bonita“ oder „el miedo viejo“. Ohne passendes Adjektiv gibt es zu einem Wort nur Begleiter-Aufgaben. Auf Schwedisch kein „mitt väder“ mehr.
- **Erklärungen auf den Satz zugeschnitten:**
  - Fehler finden Spanisch nennt den Auslöser im Satz („Nach querer que … steht der Subjuntivo: vengas, nicht vienes.“, „Mit „la semana pasada“ (abgeschlossen) steht Indefinido: perdí, nicht he perdido.“) und nimmt die Erklärung des Satzes, wo es eine gibt.
  - Wortstellung und Umbauen Schwedisch zeigen die richtige Stellung am Satz.
- **Deutsch geglättet:**
  - „Wir brauchten eine Stunde, bis wir ankamen.“
  - „Nach dem, was du sagst, wird das Wetter morgen schön.“
  - „Ich habe nicht gemerkt, wie spät es war.“
  - „Du darfst dir das Auto leihen, vorausgesetzt, du fährst vorsichtig.“
  - „Sie war über die Nachricht überrascht.“
  - Beim Umbauen „Llamas a los abuelos“ statt „Llamas a su madre“.
- **Firefox:** Die Browser-Tests laufen auch in Firefox (`PW_FIREFOX=1 npx playwright test --project=firefox`). In GitHub Actions ist das ein eigener Job zur Information: Fehler dort stehen im Bericht, halten das Update aber nicht auf. Nachsprechen mit vorgetäuschtem Mikrofon bleibt Chromium vorbehalten.
- 7 neue Einheitstests (229).

## 24.36.2
**Kopf von „Heute“: zwei Zeilen, gemeinsame Grundlinien.**
- Oben Gruß und Woche: Die sieben Quadrate stehen auf der Grundlinie des Grußes, etwa in Höhe seiner Kleinbuchstaben. Unten Datum und Serie („3 in Folge“) auf derselben Grundlinie und in derselben Schrift (14 px; die Serie war 12 px). Vorher hatte die rechte Seite drei Zeilen, deren Grundlinien zwischen denen links lagen; „3 in Folge“ stand knapp 6 px tiefer als das Datum.
- Die Wochentagsbuchstaben unter den Quadraten entfallen. „M D F S S M D“ war mehrdeutig (Mo/Mi, Di/Do, Sa/So) und machte die dritte Zeile; die Reihe endet immer mit heute, und heute ist umrandet. Ein Tipp auf die Quadrate oder die Serie führt wie bisher zum Kalender.
- Rechte Kante: Die Umrandung von heute, der Text der Serie und das Zahnrad enden auf derselben Linie, 4 px innerhalb der Karten, wie links Gruß und Datum. Auf „Üben“ und „Fortschritt“ sitzt das Zahnrad ebenso; der Titel „Fortschritt“ steht auf der Linie der Abschnittsüberschriften (vorher 4 px weiter links).
- Ein Layout-Test hält Grundlinien und Kanten fest.

## 24.36.1
**Lernminuten ruhiger und einheitlich mit dem Kalender.**
- **Tageskarte neu aufgebaut:** Titel („Heute“, „Gestern“ oder das Datum), darunter eine Zeile mit Datum und Uhrzeit, dann eine kleine Tabelle je Sprache mit festen Spalten: Min., Aufgaben, richtig (auf Anhieb), neu. Vorher standen bis zu fünf Angaben als Fließtext je Sprache, mit farbigen Schildchen und unterstrichenen Links. Ob das Tagwerk erledigt ist, zeigt das Quadrat vor der Sprache wie im Kalender: gefüllt = Tagwerk, Rand = nur geübt. Wiederholungen und gefestigte Sätze stehen nicht mehr in der Karte (sie stehen auf der Seite der Sprache). Die Gesamtminuten stehen über der gewählten Säule, nicht noch einmal in der Karte.
- **Fehlerthemen in einer Zeile** für beide Sprachen, die zwei häufigsten, gepunktet unterstrichen wie die Grammatik-Begriffe; antippen öffnet das Themenblatt in der Sprache des Themas.
- **Wie im Kalender:** Nichts ist vorgewählt, darunter steht „Tipp auf einen Tag für Details.“ Ein Tipp öffnet die Karte, ein zweiter auf dieselbe Säule schließt sie. Im Kalender und bei den Lernminuten steht die Karte jetzt an derselben Stelle: unter dem Diagramm und seiner Legende.
- **Kein Umschalter mehr für Wochen.** Er erschien erst ab drei Wochen Übung, versteckte Inhalt hinter einem Tipp und doppelte den langen Blick, den „Verlauf“ und „Jahr für Jahr“ schon geben. Die Lernminuten zeigen wieder die letzten 14 Tage.
- **Kürzer:** Legende in einer Zeile („Durchschnitt“), Vergleich nur noch „Die 14 Tage davor: 196 Minuten.“

## 24.36.0
**Lernminuten neu gestaltet.**
- **Tag antippen:** Jede Säule ist antippbar. Darunter steht, was an dem Tag lief, je Sprache: Minuten, ob das Tagwerk erledigt ist, Aufgaben, Anteil auf Anhieb richtig, neue Sätze, gewusste Wiederholungen, gefestigte Sätze, die Themen mit Fehlern (antippbar, öffnet das Themenblatt in der richtigen Sprache) und zu welcher Uhrzeit geübt wurde. Vorgewählt ist heute oder, wenn heute noch nichts war, der letzte Übungstag. Pausetage und nicht geübte Tage sagen das.
- **Wochen:** Ab drei Wochen Übung schaltet „14 Tage | 12 Wochen“ auf Wochensäulen (seit Beginn, höchstens 12). Eine Woche antippen zeigt dasselbe für die Woche, dazu die Zahl der Tagwerke je Sprache und an wie vielen Tagen geübt wurde.
- **Kennzahlen über dem Diagramm:** Minuten im Zeitraum, Übungstage (11 von 14), Minuten pro Übungstag bzw. pro Woche und beste Woche. Darunter der Vergleich mit den 14 Tagen davor, sobald es die gab („Die 14 Tage davor: 196 Minuten, jetzt 11 weniger.“).
- **Diagramm:** gestrichelte Linie für den Durchschnitt, feine Trenner vor jedem Montag, Pausetage gestrichelt wie im Kalender, höhere Säulen, gewählter Tag hinterlegt. Bildschirmleser lesen je Säule Datum und Minuten.
- **Kalender:** Ein Tipp auf einen Tag zeigt jetzt dieselbe Karte statt einer Textzeile, für jeden Tag seit Beginn (Treffer, Themen und Uhrzeit, soweit die Fehlerquellen noch gespeichert sind, also 120 Tage).
- **Fehler behoben:** „10 Aufgaben üben“ im Themenblatt einer anderen Sprache als der gerade gewählten startete die Übung in der falschen Sprache.
- Keine neuen gespeicherten Daten; alles kommt aus dem Tagesprotokoll und den Fehlerquellen, die es schon gibt.

## 24.35.0
- **Erklärungen passen zum Satz, in allen Themen.** Alle 20 Themen in beiden Sprachen geprüft: Die allgemeine Regel des Themas passte bei rund der Hälfte der Sätze nicht oder nur ungefähr. Beispiele: Im Thema ser/estar hieß es „estar für Ort“ auch bei „La fiesta es en casa de Ana“ (Ort eines Ereignisses: ser) und bei der Uhrzeit. Bei „¡No se lo digas!“ stand „an den Imperativ hängen“, beim verneinten Imperativ stehen die Pronomen aber davor. Bei Plusquamperfekt-Sätzen (hade gått, se había ido) war nur von Präteritum und Perfekt bzw. Indefinido und Imperfecto die Rede, bei „Lisa och hennes man“ hätte die Regel sogar „sin“ nahegelegt. 193 Sätze haben jetzt eine eigene Erklärung (mit den 22 aus 24.34.3 sind es 215 von 441). Bei den Falschen Freunden steht jeweils, was das ähnliche Wort wirklich heißt (mantel = Tischdecke, termin = Semester). Alle Lösungen wurden dabei mitgeprüft.
- **Zwei Themenregeln korrigiert:** Wortstellung im Nebensatz nennt jetzt inte, aldrig, alltid und ähnliche Wörter (vorher nur „inte“). Objektpronomen: angehängt an Infinitiv, Gerundium und **bejahten** Imperativ.
- **Neue richtige Fassung:** „… när tågen är försenade hela tiden“ gilt neben „när tågen hela tiden är försenade“.
- **Fehler behoben, Backup mit offenem Tagwerk:** Nach dem Einspielen blieb ein offenes Tagwerk aus dem Stand vorher im Arbeitsspeicher. „Fortsetzen“ öffnete dann das alte Tagwerk, und das nächste Speichern schrieb es über das eingespielte. Auf einem neuen Gerät begann statt des eingespielten Tagwerks ein neues. Jetzt kommt das offene Tagwerk nach dem Einspielen und nach „Rückgängig“ aus dem neuen Stand, mit den Farben der Fortschrittsleiste. Ein Tagwerk von einem anderen Tag wird wie beim Start nicht fortgesetzt.
- **Tests:** Backup mit offenem Tagwerk (Rundlauf, Backup ohne Tagwerk, Tagwerk von gestern, alte Form ohne Ergebnis je Aufgabe), im Browser: Export mit offenem Tagwerk, auf leerem Gerät einspielen, mit denselben Farben fortsetzen.

## 24.34.3
- **Erklärung passt zum Satz (Konditional & si-Sätze).** Bei falscher Antwort kam für jeden Satz des Themas dieselbe Regel „Irreal: si + tuviera, dann Konditional (viajaría)“, auch bei höflichen Bitten („¿Me pasarías la sal?“), Ratschlägen („Yo que tú, no lo haría“), der Vermutung „Serían las diez“ und sogar beim realen si-Satz „Si llueve mañana …“, wo die Lösung Präsens ist. Jetzt hat jeder der 22 Sätze seine eigene Erklärung, bei unregelmäßigen Formen mit dem Stamm (har-, dir-, saldr-, podr-). „pases“ bei „¿Me ___ la sal?“ bleibt falsch (Subjuntivo, kein korrektes Spanisch).
- **Satzbank: neue, optionale siebte Spalte „Erklärung“** (docs/CONTENT.md). Sie steht bei falscher Antwort statt der allgemeinen Themenregel; eine Erklärung zur erkannten Verwechslung geht weiter vor.

## 24.34.2
- **Fehler behoben:** „Me quejé ___ el ruido.“ mit der Lösung „de“ ergab „Me quejé de el ruido“, richtig ist „del“. Jetzt „Me quejé ___ ruido.“ mit der Lösung „del“ (Auswahl del, al, en). Ein Test prüft alle spanischen Lückensätze auf „a el“ und „de el“.
- **„dar a“ idiomatisch auf Deutsch:** „Mein Haus geht auf den Platz hinaus“ war schief; „hinausgehen auf“ sagt man von Fenstern und Zimmern. Jetzt „Mi ventana da ___ la plaza.“ – „Mein Fenster geht auf den Platz hinaus.“

## 24.34.1
Strenger nach Richtigkeit: Was falsch ist, bleibt falsch; was richtig ist, zählt als richtig.
- **Stellungs-Übung: kein „Fast richtig“ mehr, nur weil das Adverb richtig steht.** „Fast richtig“ zählt als richtig, und 24.34.0 gab es auch bei echten Fehlern neben der richtigen Stellung, etwa „samla“ (Infinitiv) statt „plockar“ oder „jag är på semester“ statt „jag tar semester“. Jetzt ist das wieder „Falsch“. Es bleibt bei der passenden Erklärung („Die Stellung von „alltid“ stimmt. Der Unterschied liegt woanders.“) statt der Regel, die man richtig angewandt hat. Das Grammatikthema in der Fehlerstatistik belastet so ein Fehler nicht, wie schon bei Wortschatz- und Tippfehlern.
- **„i gymmet“ ist richtig.** „Vi tränar alltid i gymmet“ ist korrektes Schwedisch (so schreiben es etwa die Stadt Malmö und Friskis&Svettis) und gilt jetzt neben „på gymmet“ als Lösung. 24.34.0 hatte es fälschlich als Fehlerbeispiel genannt.
- **„åker på semester“ ist richtig.** „Ich mache immer im Juli Urlaub“ geht auch als „Jag åker alltid på semester i juli“. „har semester“ (Urlaub haben) und „är på semester“ (im Urlaub sein) bleiben falsch, wie in der Satzbank („Ich habe nächste Woche Urlaub“ – „Jag har semester nästa vecka“).
- **Inversion: Subjekt vorn ist auch richtig.** „Heute Abend sehe ich ihn nicht“ – „Jag träffar honom inte ikväll“ ist richtiges Schwedisch, galt beim freien Übersetzen und bei Wortkästchen aber als falsch. 19 Sätze im Thema Inversion haben jetzt die Fassung mit dem Subjekt vorn als Alternative (einige hatten sie schon). Das große erste Wortkästchen aus 24.34.0 bleibt als Hinweis, worum es geht. Ausgenommen ist „Först när det blev mörkt märkte vi …“: Dort ist „först när“ vorn die Konstruktion, umgestellt klingt es nicht natürlich.
- **Unverändert, bewusst:** In Grammatik-Übungen bleibt ein anderes Inhaltswort bei richtiger Form und Stellung „Fast richtig“ mit dem Hinweis, welches Wort anders ist (etwa „samlar“ statt „plockar“; üblich ist „plocka svamp“).
- **Tests:** Stellung richtig, anderer Fehler bleibt falsch; Statistik; „i gymmet“ und „åker på semester“ als Lösungen; Inversion mit Subjekt vorn.

## 24.34.0
- **Fortschrittsleiste zeigt, wie es läuft.** Jedes Feld trägt das Ergebnis seiner Aufgabe in den Farben der Auswertung am Ende: grün richtig, gelb fast richtig, rot falsch. Das Feld färbt sich schon beim Prüfen, zusammen mit dem Schild „Richtig“ oder „Falsch“, nicht erst bei „Weiter“. Bisher war alles Erledigte einheitlich blau. Die Farben bleiben über Pause und Fortsetzen erhalten (das Ergebnis steht jetzt an der Aufgabe im gespeicherten Tagwerk; ein Tagwerk aus der Vorversion übernimmt es aus dem Rundenergebnis).
- **Zweite Versuche als eigene Gruppe.** Eine falsch beantwortete Satzaufgabe kommt am Ende noch einmal; bisher wuchs dann nur die Zahl (25 → 26), ohne sichtbaren Grund. Jetzt hängt sich ein eigenes Feld mit etwas Abstand an, rötlich getönt, solange es offen ist. Bei langen Runden (Länge „Lang“, über 40 Aufgaben) rücken die Felder enger zusammen. Für Bildschirmleser beschreibt die Leiste den Stand in Worten („Aufgabe 9 von 25: 6 richtig, 2 falsch, 1 zweiter Versuch folgt“).
- **Stellung von „inte“, „alltid“ & Co.: Erklärung passt zum Fehler.** Stand das Adverb richtig und der Fehler lag woanders (etwa „i gymmet“ statt „på gymmet“), hieß es „Falsch“ mit der Regel zur Stellung, die man gerade richtig angewandt hatte. Jetzt: „Fast richtig. Die Stellung von „alltid“ stimmt. Der Unterschied liegt woanders.“, die Abweichung ist in der Lösung markiert. Steht das Adverb falsch, bleibt es „Falsch“ mit der Regel.
- **„Die Grammatik passt“ nur, wenn sie passt.** „samla“ statt „plockar“ galt als anderes Wort bei richtiger Grammatik; es ist aber die Grundform statt des Präsens. Grundform gegen gebeugte Form zählt jetzt als Formfehler, auch bei verschiedenen Wörtern. Und ein anderes Wort an der falschen Stelle („att vi samlar alltid“) ist ein Stellungsfehler, kein reiner Wortschatzfehler.
- **Inversion mit Wortkästchen eindeutig.** Das erste Wort bleibt groß („Ikväll“). Vorher war es klein geschrieben, und „jag träffar honom inte ikväll“ ist ebenfalls richtiges Schwedisch, galt aber als falsch. Geübt werden soll die Umstellung nach dem Satzanfang.
- **Satz korrigiert:** „Ich mache immer Urlaub.“ war ohne Zusatz schief (und lud zu „jag är alltid på semester“ ein). Jetzt „Ich mache immer im Juli Urlaub.“ – „Jag tar alltid semester i juli.“, vorn mit „Inzwischen“ – „Numera“.
- **Tests:** Leiste (Farben, aktuelles Feld, zweite Versuche, Dichte, ältere Runde), Prüfung der Stellungs-Übung in allen drei Satzarten, Fehlerart Grund- gegen gebeugte Form, Wortkästchen bei Inversion; im Browser: Feld färbt sich beim Prüfen, zweiter Versuch hängt sich an, Farben bleiben nach Pause.

## 24.33.0
- **Zurück-Geste geht innerhalb der App zurück.** Bisher kannte die App den Browserverlauf nicht: Die Zurück-Geste verließ sie sofort, in Firefox auf eine leere, schwarze Seite. Jetzt schließt sie ein offenes Fenster (Nachschlagen, Thema), führt aus Unterseiten zurück (etwa Text → Textliste → Üben → Heute), pausiert ein laufendes Tagwerk, beendet eine Runde wie „Beenden“ und bricht eine laufende Aufnahme ab. Erst auf „Heute“ verlässt sie die App wie gewohnt.
- **Backup aus alten Versionen vollständig übernommen:** Beim Einspielen wird die alte Einstellung „neue Sätze pro Tag“ jetzt in die Länge (Kurz, Normal, Lang) umgerechnet, wie es beim Start schon geschah; vorher kam ein altes „Kurz“ als „Normal“ zurück. Start und Einspielen nutzen dafür dieselbe Regel.
- **Mehr Backup-Tests:** Der ganze Stand kommt zurück, auch was später dazukam (Tagwerk je Sprache, Entwürfe, Schreibarchiv, eigene und Tatoeba-Sätze mit Aufnahme, Einstellungen). Ein Backup in alter Form (Wiederholung nach Stufen, ohne neuere Teile) wird übernommen, umgerechnet, und die App läuft damit.

## 24.32.0
UI-Feinschliff.
- **Fehler behoben:** Am Ende eines Lesetexts waren die Sätze mit den Antworten (grün unterstrichen) viel kleiner als der übrige Text. Ursache: Die Zahl in den Fehlerquellen und die Belegsätze teilten sich einen Klassennamen.
- **Einheitliche Rundungen:** Flächen 18 px (Diagramme, Fundstück, Einführung, Sprachkarte, Schreibprofil hatten 16), Bedienelemente 14 px (Eingabefelder, Wortkästchen, Auswahl bei Genus, Knöpfe in Hinweisen). Wortchips waren doppelt und widersprüchlich definiert, jetzt einmal.
- **Rückmeldung ohne farbigen Seitenstreifen:** Das Schild „Richtig“, „Fast“, „Falsch“ trägt die Farbe; der Kasten bleibt ruhig.
- **Antippen spürbar:** Listenzeilen hellen kurz auf, kleine Knöpfe (Abspielen, Chips, Schritte) geben nach. Bewegung nur als Antwort aufs Tippen, bei reduzierter Bewegung aus.
- **Tagwerk-Karte:** „12 Aufgaben“ groß, „etwa 5 Min.“ klein daneben (brach vorher um). Schwerpunkt der Woche und Länge je eine kurze Zeile.
- **Kürzer, ohne Offensichtliches:** „Tippen zum Üben“ und „Tippen für die Regel“ entfallen (die Pfeile zeigen es); kürzere Beschreibungen bei „Weiter üben“, „Weitere neue Sätze lernen“, Grammatik-Training, Thema üben, Lesetexten, Fehlerquellen, Wiederholungen, „Wann du übst“ (ohne Ratschlag), Einstellungen (Sprache beim Start, Anki), Land & Leute.
- **Einheitlich „Ins Tagwerk“:** auch in Land & Leute und auf „Heute“ statt „Satz zum Üben übernehmen“; übernommen heißt „Im Tagwerk“.
- **„(online)“ nur noch, wenn es zählt:** Wikipedia-Fundstück und Beispielsätze suchen zeigen „Braucht eine Internetverbindung“, solange keine besteht, und sonst ihre Beschreibung. Wechselt die Verbindung, aktualisiert sich das Menü.
- **Lesetexte:** kein „Neu“ an jedem ungelesenen Text mehr, nur der Stand bei gelesenen.
- **Pop-ups:** Beim Nachschlagen „Bei dict.cc“ und „An Anki“ in einer Zeile (brachen um). Im Themenblatt ist „10 Aufgaben üben“ der Hauptknopf rechts, „Schließen“ links.
- **Kleinigkeiten:** Fortschrittsbalken der Sprachseite nicht mehr direkt an der Überschrift; Lernminuten-Farbschlüssel nur bei zwei Sprachen und als eigene Zeile; Sprachkachel „90 Sätze geübt, zuletzt gestern“ statt doppeltem „geübt“; „Langsam“ beim Diktat mit demselben Symbol wie überall; Abstand über „Kopieren, um ihn Muttersprachlern zu zeigen“; „Lückentext üben“ und „Nächster Text“ in einer Reihe.
- **Sichtprüfung** (`npm run sicht`) zeigt jetzt auch ersten Start, Schreiben, Hörrunde, Diktat, Grammatik, Land & Leute, Nachschlagen und Themenblatt.

## 24.31.0
- **„Heute“: die andere Sprache erst nach dem Tagwerk, als Angebot.** Die Zeile „Spanisch · 9 fällig · heute geübt · Tagwerk starten“ unter dem Tagwerk ist weg. Vor dem Tagwerk brachte sie wenig: Die App wählt die Sprache des Tages ohnehin nach Bedarf (fällige Wiederholungen, Tage seit dem letzten Üben), wechseln geht oben über „Español | Svenska“, und ein zweites „Tagwerk starten“ machte dem Hauptknopf Konkurrenz. „9 fällig · heute geübt“ las sich zudem widersprüchlich. Nach dem Tagwerk steht die andere Sprache jetzt als erste Wahl unter „Wenn du noch Zeit hast“, mit Dauer und Inhalt, etwa „Spanisch-Tagwerk zusätzlich: Etwa 12 Minuten: 9 Wiederholungen, 6 neue Sätze, 4 Grammatik-Aufgaben“. Ist sie heute schon erledigt, entfällt das Angebot.

## 24.30.0
- **„Pausetag“ statt „freier Tag“.** Gemeint ist ein ausgelassener Tag, der die Serie nicht unterbricht (einer pro Woche); „frei“ ließ sich als „leer“ lesen. Legende: „Pausetag, Serie hält“. Ebenso in der Serienerklärung („ein Pausetag pro Woche hält die Serie“), im Tagesdetail im Kalender und im Hinweis der Wochenleiste.
- **Legende der Übungstage aufgeräumt:** „nur etwas geübt“ ohne den Zusatz „(Rand in Sprachfarbe)“, den das Symbol schon zeigt. Die Einträge stehen in zwei gleichen Spalten statt unregelmäßig umzubrechen; bricht ein Eintrag auf schmalen Geräten doch um, steht das Symbol neben der ersten Zeile.
- **Serienkachel aufgeräumt:** Die Aufteilung der Tagwerke nach Sprache steht nicht mehr unter der Zahl „Tagwerke“, sondern in einer eigenen Zeile darunter („Tagwerke: ■ Schwedisch 22 ■ Spanisch 12“). Die vier Zahlen stehen dadurch wieder auf einer Höhe, und der große Abstand vor „seit …“ ist weg.

## 24.29.0
- **Kalender: „an beiden Sprachen nur etwas geübt“ hat jetzt einen geteilten Rand** in beiden Sprachfarben (oben links Schwedisch, unten rechts Spanisch, wie die gefüllte Kachel „beide Sprachen“). Vorher war der Rand grau, obwohl die Legende „Rand in Sprachfarbe“ sagt. Gilt auch für die Legende und die Wochenleiste auf „Heute“.
- **Schreiben: Wörter zum Einbauen leichter unterzubringen.** Fünf statt drei Vorschläge, in der Grundform („ayudar“ statt „ayudarme“; gebeugt zählt weiter), dazu „Andere Wörter“ für neue Vorschläge (dein Text bleibt stehen). Eigennamen wie Anna, Uppsala, Madrid werden nicht mehr vorgeschlagen; vorher erschienen sie sogar kleingeschrieben.

## 24.28.0
- **Fehler behoben: Bonus „Eigener Satz“ blieb auf „Wird geprüft“ hängen.** Tippte man weiter, während LanguageTool noch prüfte, wurde die Antwort verworfen, „Prüfen“ blieb gesperrt und die Zeile „Wird geprüft“ stand für immer da (auf GitHub fiel deshalb der Browsertest durch). Jetzt zählt nur die neueste Prüfung, „Prüfen“ ist nie gesperrt, eine veraltete Antwort entfernt nur die Zeile, ohne die Seite neu zu zeichnen (die Tastatur bleibt offen), und Markierungen beziehen sich immer auf den geprüften Text. Der Test spielt den Fall jetzt mit verzögerter Antwort fest nach.
- **Nachsprechen: Der Satz spielt von selbst**, sobald er erscheint (nach „Nachsprechen“, „Nächster Satz“ oder „Überspringen“, also immer als Folge eines Antippens). Der Haken bei „Hören“ kommt erst, wenn der Satz zu Ende gehört ist, bei „Mitsprechen“ nach dem ersten ganzen Durchgang. Der Hauptknopf zeigt währenddessen schon den nächsten Schritt.
- **„Versuch N“ zählt je Satz.** Vorher zählte es über die ganze Runde. Die Übersicht am Ende nennt weiter alle Versuche zusammen.

## 24.27.0
- **Nachsprechen: Mitsprechen in Schleife.** Ein Antippen auf „Mitsprechen“ spielt das Original wieder und wieder (gut eine Sekunde Pause dazwischen, höchstens zehnmal), bis du es noch einmal antippst. Die Zeile darunter zählt die Durchgänge mit. Den Knopf gibt es jetzt auch nach der Aufnahme, neben „Original“, „Du“ und „Im Wechsel“ (zwei Reihen, gleich breit).
- **Abspielposition im Wellenbild:** Beim Abspielen läuft eine Linie mit, dahinter füllt sich der gespielte Teil; beim Balken der Computerstimme füllt sich der Balken selbst. „Im Wechsel“ zeigt erst das Original, dann deine Spur. Die Bewegung rechnet der Browser selbst (Web Animations), sie läuft gleichmäßig; die Verzögerung der Tonausgabe (etwa über Bluetooth) wird berücksichtigt, soweit der Browser sie meldet. Auch in der Übersicht am Ende.
- **Knöpfe unten gleich hoch:** „Nochmal“, „Langsam“, „Verwerfen“ haben dieselbe Höhe wie der Hauptknopf.
- **Aussprachehilfen springen nicht mehr:** gleicher Zeilenabstand mit und ohne Hilfen; die gesprochene Form schwebt über dem Wort, ohne die Zeile zu verschieben (und wird beim Kopieren nicht mitkopiert). Hat ein Satz nichts Besonderes, steht das darunter, statt dass das Antippen scheinbar nichts tut.
- **Neu in den Aussprachehilfen (Schwedisch):** sj-Laut bei sj, skj, stj am Wortanfang und bei -tion, -sion (station, passion); tj-Laut bei tj, kj am Wortanfang (tjugo, kjol).

## 24.26.0
- **Nachsprechen neu gebaut.** Drei Schritte als Leiste: Hören, Mitsprechen, Allein. Der Hauptknopf rechts unten führt hindurch (Anhören, Mitsprechen, Aufnehmen, Nächster Satz), jeder Schritt lässt sich auch direkt antippen. Beim Vorlesen ist das gerade gesprochene Wort markiert, wenn die Stimme Wortgrenzen meldet. Ein Schild zeigt, ob eine Tatoeba-Aufnahme oder die Computerstimme spricht.
- **Rückmeldung beim Sprechen:** Während der Aufnahme läuft die Lautstärke als Wellenbild mit, darüber eine Klammer, so lang wie das Original. Hinweise „Sprich jetzt“, „Ich höre dich“, „Sehr leise“. Die Aufnahme stoppt von selbst nach gut einer Sekunde Stille.
- **Auswertung auf dem Gerät, ohne Netz:** dein Wellenbild unter dem Original (Länge der Computerstimme als Balken, bei Tatoeba-Aufnahmen deren Wellenbild, wenn der Server es erlaubt). Kacheln für Tempo (wie das Original, etwas oder deutlich langsamer, schneller; mit Sekunden) und Fluss (Stockungen; Pausen an Komma oder Semikolon zählen nicht). Hinweis bei zu leiser oder übersteuerter Aufnahme. Ab dem zweiten Versuch der Vergleich mit dem davor.
- **Vergleichen:** „Original“, „Du“, „Im Wechsel“ (erst das Original, dann du). Antippen der eigenen Spur spielt ab der Stelle. Die eigene Aufnahme wird ohne Stille am Anfang und Ende und in angeglichener Lautstärke abgespielt.
- **Aussprachehilfen (abschaltbar):** Schwedisch: r verschmilzt mit d, t, n, s, l, auch über die Wortgrenze (in Mittelschweden); stumme Buchstaben (hjälp, ljus, det, konstigt); Alltagsformen klein darüber (mig → mej, de → dom, och → å). Spanisch: betonte Silbe, Bindung zwischen Wörtern (película‿está, dos‿horas).
- **Übersicht am Ende:** Sätze, Versuche, Tempo im Schnitt; je Satz das Wellenbild und „Original und du im Wechsel“; „Alle im Wechsel“ und „Nur meine“ hintereinander.
- **Spracherkennung (Chrome, online) als Zugabe:** verstandene Wörter werden schon beim Sprechen grün; ein fehlender Akzent in der Erkennung zählt nicht als Fehler.
- **Mikrofon:** ohne automatische Lautstärkeregelung (sie glättet Betonung und hebt leise Stimmen bis zur Übersteuerung an), nach jeder Aufnahme, beim Verlassen und wenn die App in den Hintergrund geht sofort frei (wichtig für Bluetooth-Kopfhörer und die Lautstärke). Gesperrtes oder belegtes Mikrofon wird erklärt. Aufnahmen bleiben nur im Arbeitsspeicher.
- **Bonus „Eigener Satz“: Prüfen fragt gleich LanguageTool.** Ein Antippen prüft, ob der Ausdruck vorkommt, und lässt Grammatik und Rechtschreibung prüfen. Ohne Netz bleibt es bei der Grundprüfung, mit Hinweis.
- **Tests:** Browsertests mit vorgetäuschtem Mikrofon (Testsignal mit Pause) und einer Test-Stimme; Einheitstests für Auswertung, Pausen am Satzzeichen, Aussprachehilfen und Worterkennung. Die Sichtprüfung zeigt Nachsprechen vor und nach der Aufnahme.

## 24.25.0
- **Nachschub von Tatoeba gezielter und abwechslungsreicher.** Ein Abruf sucht jetzt viermal statt einmal: zuerst im Thema mit den meisten Fehlern, dann in zwei Themen, die täglich wechseln, zuletzt zu einem Sachthema (Gesellschaft, Wahlen, Wald, Vögel, Spiel, Mannschaft, Roman, Gemeinde, Nachbarn und mehr). Bei „Fortgeschritten“ suchen die Themen nach B2-Mustern, etwa „trots att“, „i och med att“, Satzanfang mit „följaktligen“, „hade hunnit“ oder „como si“, „por mucho que“, „ojalá hubiera“, „de haberlo sabido“. Je Thema 6 bis 10 Suchwörter statt 3 bis 7; die falschen Freunde suchen nach allen Wörtern ihrer Liste. Je Suche höchstens vier Sätze, die mit Aufnahme zuerst.
- **Weniger Ähnliches aus Tatoeba:** Aussortiert werden Sätze mit den Tatoeba-Standardnamen (Tom, Mary, John …), Sätze, die einem vorhandenen zu ähnlich sind (mindestens 60 % gleiche Inhaltswörter), und Sätze mit einem Anfang aus zwei Wörtern, der schon viermal vorkommt (etwa „Jag har“).
- **Konnektoren & feste Verbindungen: je 42 Fälle statt 18 (Schwedisch) und 20 (Spanisch)**, vor allem B2. Schwedisch: följaktligen, ändå, såvitt, förutsatt att, oavsett om, i och med att, såvida inte, å andra sidan; lägga märke till, hålla tal, begå ett brott, ställa krav, dra nytta av, ta ställning, lägga fram. Spanisch: no obstante, por consiguiente, con tal de que, a no ser que, sino que, mientras que, en cuanto a; echar de menos, tener en cuenta, llevar a cabo, darse cuenta, dar vergüenza, caer bien. Vorher kam dieselbe Aufgabe nach wenigen Runden wieder.
- **Verben mit Präposition: 57 statt 41 (Schwedisch) und 58 statt 42 (Spanisch).** Neu etwa ansöka om, tvivla på, ta avstånd från, skylla på, brist på; fiarse de, empeñarse en, optar por, conformarse con, carecer de.
- **Lückentext aus dem Wikipedia-Fundstück:** Unter dem Artikel stehen „Lückentext üben“ und „Nächster Artikel“ (vorher „Noch ein Fundstück“).
- **Fehler behoben:** „Noch eine Runde“ nach einem Lückentext tat nichts, weil der Text nicht mitkam. Jetzt geht es mit demselben Text weiter, auch beim Wikipedia-Artikel.
- **Tests:** Ein neuer Test prüft, dass jeder Generator mindestens 36 verschiedene Aufgaben liefert (dreimal so viele, wie die Wiederholungssperre sich merkt). Dazu Tests für Suchplan und Filter des Nachschubs und ein Browsertest für den Lückentext. Die Sichtprüfung (`npm run sicht`) zeigt jetzt auch das Wikipedia-Fundstück, mit fester Antwort statt Netz.

## 24.24.1
- **Hören: Text bei den Fragen noch einmal von vorn.** Ist der Text zu Ende gehört, spielt „Abspielen“ ihn wieder ab dem ersten Satz (vorher kam beim Hören nur der letzte Satz). Während der Fragen springt die Seite dabei nicht mehr zum gerade gelesenen Satz, die Frage bleibt im Bild. Der Pfeil links spielt weiterhin den aktuellen Satz noch einmal.
- **Themenliste für Lesetexte:** `docs/THEMEN.md` sammelt Leitlinien, die nächste Runde Themen (El Gordo ersetzt durch „Las doce uvas“, weil La ONCE schon das Lotterie-Thema hat), weitere Ideen und was schon geschrieben ist.

## 24.24.0
- **16 neue Lesetexte auf B2/C1**, je acht auf Schwedisch und Spanisch, mit drei Fragen und drei Sätzen fürs Tagwerk. Schwedisch: Offentlighetsprincipen, Grannens lön (öffentliche Einkommen, seit 2023 nur noch als Summe), En stad som flyttar (Kiruna, die Kirche zog im August 2025 um), Samernas rättigheter (Girjas-Urteil, Wahrheitskommission 2026), Skolor med vinst, Från alliansfrihet till Nato, Systembolaget, Miljonprogrammet. Spanisch: La hora equivocada, La memoria que divide, Una laguna con derechos (Mar Menor), La ONCE, Chile y sus dos constituciones fallidas, Cannabis en la farmacia (Uruguay), Un Estado plurinacional (Bolivien), Barcelona contra los pisos turísticos. Fakten vorher an Quellen geprüft (Behörden, Gesetzblätter, Gerichte, Statistikämter). Bei „Fortgeschritten“ stehen C1-Texte oben.
- **Wikipedia-Fundstück nach Kriterien:** nur Artikel, die die Wikipedia-Gemeinschaft als exzellent oder gut ausgezeichnet hat, solche mit Bezug zum Norden bzw. zum spanischsprachigen Raum zuerst, schon gezeigte nicht noch einmal. Die Auszeichnung steht als Schild über dem Titel. Vorher war es ein zufälliger Artikel, oft ein kurzer Eintrag zu einem Dorf oder einer Käferart.
- **„Text zeigen“ lässt sich zurücknehmen:** Beim Hören (auch beim Wikipedia-Fundstück) wird der Knopf nach dem Aufdecken zu „Verbergen“.
- **Hördiktat: „imorgon“ nicht mehr rot.** „imorgon“ und „i morgon“ (ebenso idag, igår, ikväll …) galten schon als gleichwertig, die Lösungsanzeige markierte aber „i morgon“ als fehlend. Jetzt passt die Anzeige zum Urteil.

## 24.23.1
- **Hören ohne Scrollen:** Sind die Fragen dran, klappt der verdeckte Text auf drei Zeilen zusammen, und die Frage steht oben. Nach dem Antworten steht „Nächste Frage“ (bzw. „Ergebnis“) rechts in der Leiste unten statt unter der Frage, und die Fundstelle im Text rückt ins Bild. Gilt auch beim Lesen.
- **„Ins Tagwerk“ statt „Übernehmen“:** Nach den Fragen erklärt eine Zeile, was mit den angebotenen Sätzen passiert: Sie kommen als neue Sätze in die nächsten Tagwerke und werden danach wiederholt. Übernommene zeigen „Im Tagwerk“.
- **„Lückentext üben“ statt „Lücken aus dem Text“.**
- **Themen dieser Runde:** Die Punkte stehen bündig, auch in Zeilen ohne Pfeil (Themen ohne Regelseite).

## 24.23.0
- **Themen dieser Runde:** Das Rundenende zeigt, welche Themen dran waren, je Thema ein Punkt pro Aufgabe (grün richtig, gelb fast, rot falsch). Antippen öffnet die Regel mit Beispielen und „10 Aufgaben üben“. Die Liste erscheint ab zwei Themen, höchstens fünf, Themen mit Fehlern zuerst.
- **Fehler gebündelt:** Liegt ein Thema mit mindestens zwei Fehlern klar vorn, steht darüber etwa „2 von 3 Fehlern: Wortstellung im Nebensatz. Thema üben“. Das übt andere Sätze zur selben Regel, nicht dieselben Aufgaben noch einmal. Bei Gleichstand bleibt der Hinweis weg.
- **Bonus „Eigener Satz“:** Am Rundenende, eingeklappt: einen eigenen Satz mit einem Ausdruck aus der Runde schreiben. Bei Sätzen mit Lücke ist es der geübte Grammatikpunkt (etwa „sina“), sonst das seltenste Inhaltswort des Satzes mit Bedeutung (etwa „promenad – Spaziergang“). Zuerst kommen Sätze, die du gerade neu gelernt oder gewusst hast. Die Prüfung ohne Netz achtet darauf, dass es ein ganzer Satz ist, nicht der Übungssatz, und dass der Ausdruck vorkommt (Inhaltswörter auch in anderer Form). Danach auf Wunsch LanguageTool. Zählt einmal als Aufgabe des Tages. „Anderer Ausdruck“ wechselt den Vorschlag.

## 24.22.0
- **Speicher im Blick:** Unter Einstellungen → Daten zeigt ein Balken, wie viel von den etwa 5 MB belegt ist, die Firefox einer Adresse erlaubt. Mitgezählt werden auch andere Seiten unter derselben Adresse (alle GitHub-Seiten unter caionnew.github.io teilen sich die Grenze). Dazu steht dort, ob der Browser die Daten dauerhaft behält oder bei Platzmangel löschen darf; im zweiten Fall fragt „Dauerhaft speichern“ ihn erneut. Ab 3 MB warnt auch „Heute“.
- **Aufgeräumt:** Eine ESLint-Prüfung über das ganze Skript fand einen doppelten Schlüssel (`slow` beim Lesen, ohne Folgen) und neun Variablen, die berechnet, aber nie benutzt wurden, darunter ein unnötiger Tagesplan auf „Heute“ nach erledigtem Tagwerk. Alles entfernt; sichtbar ändert sich nichts.
- **Werkzeuge:** Die ESLint-Prüfung läuft als Einheitstest mit. Die Browser-Tests laufen über einen lokalen Server statt `file://`, also mit Service Worker und echtem Neuladen; neu ist ein Test für den Offline-Start. `tools/sicht.js` macht Bildschirmfotos aller Hauptansichten in Handygröße, hell und dunkel, mit `--vs <Stand>` auch vorher/nachher.

## 24.21.0
- **Tagesbilanz auf „Heute“:** Nach dem Tagwerk zeigt die Karte unter „Tagwerk erledigt“, was heute in dieser Sprache passiert ist: Minuten, neue Sätze und wie viele Wiederholungen du gewusst hast (etwa „20/22“), dazu „2 Sätze heute gefestigt“, wenn welche dazukamen. Weiteres Üben am selben Tag zählt mit. Ohne Zeit oder Neues steht dort die Zahl der Aufgaben.
- **„Gleich nochmal üben“ entfällt:** Falsche Sätze kommen schon in derselben Runde ein zweites Mal, und die Lösung stand eben noch da. Eine weitere Runde direkt danach prüfte nur das Kurzzeitgedächtnis. Die Liste „Noch nicht sicher“ bleibt zum Nachlesen und Anhören; die Sätze kommen wie bisher morgen wieder.

## 24.20.2
- **Kachel „Tagwerke“ lesbar:** Zahl und Beschriftung wie bei den anderen Kacheln, darunter die Aufteilung nach Sprache (■ 2  ■ 1) in einer Zeile. Vorher brach „■ 2 ■ / 1 Tagwerke“ mitten zwischen Farbpunkt und Zahl um.

## 24.20.1
- **Genaue Erklärung statt allgemeiner:** Bei erzeugten Aufgaben mit eigener Erklärung verdrängte eine allgemeine Diagnose den passenden Text. Bei „Ich warte seit zwanzig Minuten“ stand deshalb nur „Ohne Zeitpunkt … Perfekt mit har“ statt „Dauert bis heute an: Perfekt mit „i“ + Zeitraum (jag har väntat … i tjugo minuter). Im Deutschen steht hier Präsens mit „seit“.“ Jetzt hat die eigene Erklärung Vorrang.

## 24.20.0
- **Woche im Kopf von „Heute“:** Die großen Wochenpunkte mitten in der Seite sind ein kompakter Streifen rechts neben dem Gruß: die letzten sieben Tage bis heute (auch montags aussagekräftig), darunter nur „5 in Folge“ bzw. „heute nötig“, wenn gestern der freie Tag war. Antippen führt zum Kalender.
- **Gleiche Kodierung wie die Übungstage:** gefüllt = Tagwerk, Farbe = Sprache (Schwedisch blau, Spanisch gelb, beide geteilt), Rand = nur geübt, gestrichelt = freier Tag. Die erklärenden Sätze und die Legende darunter entfallen.
- **Andere Sprache in einer Zeile:** Farbpunkt, Name, Kurzstand („1 fällig · gestern“ bzw. „Tagwerk heute erledigt“) und „Tagwerk starten“ (nach erledigtem Tag „Zusätzlich starten“); die Begründung der Sprachwahl steht in den Einstellungen.
- **Überblick in Zahlen statt Satz:** vier Kacheln (Übungstage, Tagwerke je Sprache mit Farbpunkt, Aufgaben, Stunden). Die alte Jahrestabelle entfällt, weil „Jahr für Jahr“ dasselbe ausführlicher zeigt. Kalendertext gekürzt.

## 24.19.0
- **Tagwerk je Sprache:** Die App merkt sich jetzt, in welcher Sprache ein Tagwerk gemacht wurde. Die Serie zählt weiter je Tag, egal welche Sprache. Ältere Tage werden der Sprache mit den meisten Aufgaben zugeordnet.
- **„Heute“ zeigt die Einheit klar:** Die Karte heißt „Heute · Schwedisch-Tagwerk“ mit „Schwedisch-Tagwerk starten“. „Tagwerk erledigt“ steht nur noch bei der Sprache, deren Tagwerk geschafft ist. Ist der Tag mit der anderen Sprache schon erledigt, heißt die Karte „Zusätzlich · Schwedisch-Tagwerk“ und sagt, dass es freiwillig ist. Vorher stand auch bei Schwedisch „erledigt“, und ein schwedisches Tagwerk ließ sich gar nicht mehr starten.
- **Die andere Sprache:** Der Kasten startet ihr Tagwerk direkt („Spanisch-Tagwerk“, nach erledigtem Tag „… zusätzlich“; ein pausiertes geht dort weiter) oder meldet „Spanisch-Tagwerk heute erledigt“. „Zuletzt gestern“ obwohl heute geübt ist behoben, jetzt „heute geübt“.
- **Statistik:** Überblick nennt die Tagwerke je Sprache, „Jahr für Jahr“ ebenso, der Kalender färbt erledigte Tage nach der Sprache des Tagwerks (beide geteilt), und das Tagesdetail sagt, welches Tagwerk erledigt wurde.

## 24.18.3
- **Lücke nach dem Prüfen ohne Doppelung:** Statt Eingabefeld plus Lösung daneben („¿ podrias Podrías ayudarme?“) steht die Lücke jetzt als Text im Satz: richtig grün unterstrichen; fast richtig zeigt die richtige Form gelb unterstrichen, weil sie als richtig zählt (¿Podrías ayudarme?); falsch zeigt deine Antwort durchgestrichen und die Lösung grün daneben. Gilt für Lücken aus der Satzbank und alle erzeugten Lücken.
- Test „Sprache des Tages“ wartet vor dem Neuladen auf das Speichern (die App speichert beim Verlassen ohnehin sofort).

## 24.18.2
- **Wochenpunkt unten in der Mitte behoben:** Der Punkt für heute, der sich nach dem Tagwerk füllt, trug denselben Klassennamen wie das Wörterbuch-Fenster und rutschte deshalb als schwebende Pille über die Tab-Leiste; in der Wochenreihe fehlte er dafür.
- **Adjektiv anpassen ohne geschenkte Aufgaben:** Bei männlichen Nomen auf -o in der Einzahl stand die Lösung schon als Hinweis da (el cuchillo + bonito → bonito). Solche Aufgaben kommen nicht mehr; männliche Nomen auf -a bleiben (el problema bonito), weil genau dort die Falle liegt.
- **Grundform bei „Fortgeschritten“ erst auf Tipp:** Statt „Grundform: deber“ steht „Grundform zeigen“; ein Tipp blendet sie ein, das Getippte bleibt stehen. Auswahl-Hinweise wie „ser oder estar“ oder die drei Optionen bleiben immer sichtbar, weil die Aufgabe sonst mehrdeutig wäre.

## 24.18.1
- **Umbauen „Ayer → Hoy“ eindeutig:** „Beginne mit Hoy …“ ließ auch das Präsens zu (Hoy vemos una película ist ein korrekter Satz). Jetzt steht dabei: „Dieselbe Handlung, nur heute schon passiert (nicht: passiert gerade).“
- **Lösung, Erklärung und Vorlesen passen zusammen:** Bei erzeugten Aufgaben zeigt eine falsche Antwort jetzt die Standardlösung (hier Perfecto: Hoy hemos visto …), so wie Erklärung und Vorlesen sie nennen. Vorher stand die lateinamerikanische Variante (Hoy vimos …) da, während die Stimme die spanische las. Bei „fast richtig“ und bei Sätzen aus der Satzbank bleibt es bei der Fassung, die deiner Antwort am nächsten ist; vorgelesen wird immer, was angezeigt wird.

## 24.18.0
- **Ein Tagwerk am Tag, Sprache nach Bedarf:** Beim ersten Öffnen des Tages wählt die App die Sprache, die es nötiger hat: fällige Wiederholungen im Verhältnis zur Tagwerk-Länge plus Tage seit dem letzten Üben. Die Wahl bleibt für den Tag; ein Wechsel von Hand gilt bis morgen. Wer nur eine Sprache lernt, merkt davon nichts.
- **Die andere Sprache bleibt sichtbar:** Auf „Heute“ steht unter dem Tagwerk ihr Stand („Spanisch: 14 Wiederholungen fällig, zuletzt vor 2 Tagen“), warum heute die andere dran ist, und „Stattdessen üben“ bzw. nach dem Tagwerk „Auch üben“.
- **Einstellung „Sprache beim Start“:** „Nach Bedarf“ (Standard) oder „Zuletzt gewählte“ wie bisher.

## 24.17.0
- **Begleiter im Schwedischen:** Die Übung „Adjektivendungen & bestimmte Form“ wechselt jetzt ab mit min/mitt/mina, din/ditt/dina, vår/vårt/våra (nach en/ett und Plural), der unbestimmten Form nach Possessivpronomen (mitt hus, nicht mitt huset) und den här/det här/de här mit bestimmter Form (det här huset). Nutzt die 80 Wörter der en/ett-Übung, dadurch deutlich mehr Abwechslung.
- **Neue Übung im Spanischen „Begleiter & Adjektive anpassen“:** nuestro/nuestra/nuestros/nuestras, este/esta/estos/estas, ese/esa, mi/mis, tu/tus und Adjektive (nuevo, viejo, pequeño, bonito, perfecto, típico) nach Geschlecht und Zahl, mit den Ausnahmen aus der el/la-Übung (el problema, la mano, la foto). Erklärung nennt Geschlecht, Zahl und die Ausnahme.
- **Wörterbuch Spanisch:** Mehrzahl und weibliche Formen werden auf die Grundform zurückgeführt (casas → casa, ciudades → ciudad, pequeñas → pequeño). Hilft auch beim Lesen und bei Wikipedia-Texten.

## 24.16.0
- **Verben mit Präposition erweitert:** Schwedisch von 15 auf 41 Fälle (u. a. bry sig om, ta hand om, längta efter, lita på, påminna om, beroende av, nöjd med, se fram emot, bestå av), Spanisch von 16 auf 42 (u. a. depender de, parecerse a, encargarse de, contar con, atreverse a, tratar de, convertirse en, volver a, acabar de, oler a). Nur eine Option ist jeweils richtig; wo zwei Präpositionen gehen (orolig för/över, quejarse de/por), steht die zweite nicht zur Wahl und die Erklärung nennt sie. Alle Wörter im Wörterbuch.
- Test: mindestens dreimal so viele Fälle wie die Wiederholungssperre sich merkt.

## 24.15.1
- **Zwei wackelige Tests behoben, die die Veröffentlichung von 24.15.0 stoppten:** Die Wiederholungssperre der Übungen gab bei kleinen Listen (15 Fälle, 12 gemerkt) nach 30 Zufallsversuchen auf; jetzt 200, die Präpositions-Übung wiederholt sich damit innerhalb einer Runde praktisch nie. Und ist der Schwerpunkt der Woche bei „Fortgeschritten“ ein schwaches Thema, kommen dort die einfachen Sätze zuerst, wie es für schwache Themen ohnehin gilt; vorher hing das vom Zufall ab.
- Geprüft mit 40 Durchläufen aller Einheitstests, auch in UTC wie auf GitHub.

## 24.15.0
- **Sätze aus Anki übernehmen:** Unter Einstellungen › Nachschub eine Datei aus AnkiDroid einlesen (Stapel exportieren als „Notizen als Klartext“). Die App liest Kopfzeilen, Tabulator oder Semikolon, Anführungszeichen, entfernt HTML, Tonverweise und Lückentext-Klammern, erkennt Sprache und Übersetzungsspalte (auch Englisch), zeigt eine Vorschau und übernimmt bis zu 1.500 Sätze je Datei in Stapelreihenfolge; Vorhandenes wird übersprungen, erneutes Einlesen holt die nächsten.
- **An Anki senden:** Im Wörterbuch-Fenster „An Anki“: Wort als Vorderseite, Grundform und Bedeutung plus der Satz aus dem Text als Rückseite, über das Teilen-Menü an AnkiDroid.
- **Neue Übung „Verben mit Präposition“:** tänka på, vänta på, rädd för, vänja sig vid; soñar con, pensar en, acordarse de, dejar de, tener ganas de. Lücke mit drei Optionen und Erklärung.
- **Lücken aus Lesetexten:** Nach den Fragen „Lücken aus dem Text“: acht Sätze des gerade gelesenen Textes mit je einem fehlenden, möglichst gebeugten Wort und der Grundform als Hilfe. Läuft auch im Wechsel der Grammatik-Übungen mit Sätzen aus bereits gelesenen Texten.

## 24.14.0
- **Nachschub für Fortgeschrittene:** Tatoeba-Nachschub zählt bei „Fortgeschritten“ nur Sätze, die auch drankommen (ab Mittelstufe oder schwaches Thema), und holt dann längere Sätze (6–14, später 7–18 Wörter). Vorher hätte die App nach etwa zwei Wochen auf Grundlagen-Sätze zurückgegriffen. Bei „Fortgeschritten“ ohne Nachschub weist die Einstellung darauf hin.
- **Neue Übung „Konnektoren & feste Verbindungen“ (B1–B2):** därför/dessutom/däremot, trots att, utan; sin embargo, por lo tanto, en cambio, para que, sino, en cuanto; dazu Kollokationen wie *fatta ett beslut*, *ta hänsyn till*, *tomar una decisión*, *hacer caso*, *dar miedo*. Lücke mit drei Optionen, Erklärung nach der Antwort, alle Wörter im Wörterbuch. Läuft im Wechsel mit den anderen Grammatik-Übungen und unter „Grammatik kurz erklärt“.
- **Schwerpunkt der Woche:** je Sprache ein Thema, montags automatisch gewählt (das mit den meisten Fehlern der letzten 30 Tage, sonst das mit den meisten offenen Sätzen ab Mittelstufe). Ein Drittel der neuen Sätze kommt daraus; auf „Heute“ sichtbar und mit „Anderes Thema“ wechselbar.

## 24.13.0
- **Etappen gehen nie aus:** Nach dem Ende der Listen geht es in gleichmäßigen Schritten weiter (Aufgaben je 25.000, Stunden je 250, gefestigte Sätze und Wörter je 500). Serien zählen nach zwei Jahren in ganzen Jahren weiter („3 Jahre in Folge“, dazwischen „1.000 Tage in Folge“). Neu: Übungstage insgesamt (10, 50, 100, 250, 500, 1.000, dann je 500), verzeihender als Serien, und Jahrestage („2 Jahre mit Tagwerk“).
- **Gleisplan mit Jahrestrennern:** Beim ganzen Weg stehen die Jahre zwischen den Etappen.
- **Jahr für Jahr:** Karte je Jahr mit Übungstagen (davon mit Tagwerk), Lernzeit, längster Serie, stärkstem Monat und je Sprache neue und gefestigte Sätze, Aufgaben und Zeit. So bleiben auch frühe Jahre sichtbar, wenn der Kalender sie nicht mehr zeigt.
- **Verlauf nach über 400 Tagen:** Umschalter „Letztes Jahr“ und „Seit Beginn“; die Zählung der geübten Sätze beginnt dabei richtig beim Stand vor dem Zeitraum.
- **Speicher für Jahre:** Tagesstände älter als 120 Tage werden auf Sonntage und Monatsenden zusammengefasst; nach fünf Jahren täglicher Nutzung bleiben die Daten deutlich unter 1,5 MB (Browser erlauben meist etwa 5 MB). Unter Einstellungen steht, wie viel gespeichert ist, mit Hinweis ab 3,5 MB.
- Test simuliert fünf Jahre Nutzung: Etappen, Jahreskarten, Speichergröße.

## 24.12.0
- **Übungstage neu kodiert:** Form zeigt den Einsatz (gefüllt: Tagwerk, Rand: nur etwas geübt, gestrichelt: freier Tag), Farbe die Sprache (Schwedisch blau, Spanisch gelb, beide geteilt). Die Stufe „Tagwerk und mehr“ entfällt: Sie hing an 25 Aufgaben und damit an der Länge des Tagwerks; die Menge zeigt das Minutendiagramm genauer.
- **Dein Weg als Gleisplan:** links Schwedisch, in der Mitte Gemeinsames (Serien, Aufgaben, Stunden), rechts Spanisch, alles auf derselben Zeitachse. Jede Spur beginnt am ersten Übungstag ihrer Sprache; die nächsten Ziele stehen oben als offene Punkte in ihrer Spur. So sieht man, wo die Sprachen gleich laufen und wo eine vorne liegt.

## 24.11.1
- **Veröffentlichung robust bei Wiederholung:** „Re-run jobs“ lud ein zweites Artefakt „github-pages“ in denselben Lauf, deploy-pages brach mit „Multiple artifacts named github-pages“ ab. Das Artefakt heißt jetzt je Versuch anders (`github-pages-<Versuch>`).
- **Aktionen auf Node 24:** checkout v7, setup-node v7, upload-pages-artifact v5, deploy-pages v5, upload-artifact v7; die Warnung zu Node 20 entfällt. Läufe fest auf Ubuntu 24.04 statt „ubuntu-latest“, das ab Oktober 2026 auf Ubuntu 26 wechselt.

## 24.11.0
- **Abstand Aufgabe–Antwort begrenzt:** Auf großen Handys lagen bis zu 560 px zwischen deutschem Satz und Lückensatz. Die Antwortzone sitzt jetzt höchstens 30 % der Bildhöhe unter der Aufgabe und immer in der unteren Hälfte; auf kleinen Handys weiter direkt über der Leiste.
- **Hörrunde wie Lesen und Übungen:** Zurück, Wiedergabe und Vor stehen unten in der Leiste statt mitten im Bild.
- **Tagesplan ruhiger:** Die Beschreibungen („gezielt zu typischen Fehlern“) stehen unter der Zeile statt rechtsbündig in schmalen Spalten umbrochen.
- **Einheitliche Ecken und Innenabstände:** Flächen 18 px Radius, Bedienelemente 14 px; Rückmeldung, Hinweise und Hörrunden-Karte angeglichen.
- **Bewegung, wo sie etwas erklärt:** Wortkästchen gleiten an ihren Platz in der Antwort und zurück; das gerade geschaffte Stück im Fortschrittsbalken füllt sich; nach dem Tagwerk füllt sich auf „Heute“ der Punkt für heute. Alles kurz, alles als Antwort auf eine Handlung, und bei „Bewegung reduzieren“ aus.

## 24.10.1
- **Rundenende wie die Übungen:** „Fertig“ und „Noch eine Runde“ bzw. „Weiter üben“ stehen unten in der Leiste (Nebenweg links, Hauptweg rechts), die Tab-Leiste ist auf diesem Bildschirm ausgeblendet. Vorher hingen die Knöpfe mitten im Bild über einer leeren Fläche.
- **Ehrlicher Text:** „Sitzt: 3 Sätze …“ versprach nach einem einzigen Treffer zu viel. Jetzt „Nächste Wiederholung: 3 Sätze kommen übermorgen wieder“, Spannen als „in 2 bis 3 Wochen“.
- **Keine doppelte Zahl:** „richtig in Folge“ erscheint nur noch, wenn die Runde nicht fehlerfrei war; sonst sagt „Alle 3 auf Anhieb richtig“ schon dasselbe.

## 24.10.0
- **Aufgabe oben, Antwort unten, bei allen Übungen gleich:** Die Antwortzone (Wortkästchen, Wörter zum Antippen, Auswahl, Eingabefeld, Lückensatz, Abspielen beim Hördiktat) sitzt direkt über der Knopfleiste, die Rückmeldung erscheint zwischen Antwort und „Weiter“. Antippen, Prüfen und Weiter liegen damit im Daumenbereich, und mit Tastatur sitzt das Feld direkt über ihr. Vorher lag bei „Fehler finden“ und Genus das Antippen oben und „Weiter“ ganz unten.
- **Kein Sonderfall mehr:** Genus schaltete nach richtiger Antwort als einzige Übung von selbst weiter. Jetzt geht es überall mit „Weiter“ (oder Enter) weiter.
- Browser-Test: Abstand zwischen Antwortzone und Leiste und Lage der Rückmeldung für jede Übungsart eines Tagwerks.

## 24.9.0
- **Modi ehrlich benannt:** „Lesen und hören“ und „Nur hören“. Beim Lesen heißt der Knopf unten „Vorlesen“ statt nur ▶, damit klar ist, dass es Ton gibt. Ein dritter Modus „nur lesen“ wäre derselbe Bildschirm ohne Antippen und entfällt.
- **Niveau:** Einstellung „Grundlagen / Mittel / Fortgeschritten“. Fortgeschritten: schwere Sätze zuerst, Grundlagen-Sätze nur in Themen mit vielen Fehlern der letzten 30 Tage (dort dann bewusst die einfachsten zuerst) oder wenn sonst nichts mehr da ist; sitzt die Grammatik-Übung des Tages (85 % der letzten 15+), kommen davon nur zwei Aufgaben; Lesetexte nach Schwierigkeit sortiert.
- **Mehr Stoff auf B2:** 32 schwedische und 40 spanische Sätze in allen Themen außer den falschen Freunden (Plusquamperfekt, irreale Bedingungen, Subjuntivo nach aunque/cuando/Relativsatz, Konditional der Vermutung, Passiv mit -s, Partikelverben wie *hålla med*, *ta reda på*), alle Wörter im Wörterbuch. Zwei spanische Lesetexte auf B2 (*La España vaciada*, *Las lenguas de España*).
- **Satzbank:** optionale sechste Spalte für das Niveau (A2, B1, B2); ohne Angabe schätzt die App nach Länge, Nebensätzen und anspruchsvollen Formen.

## 24.8.0
- **Lesen oder nur hören wird vorher gewählt:** Umschalter oben in der Übersicht, gemerkt für alle Texte. Wer hören will, sieht den Text vorher nicht; im Text selbst gibt es dafür keinen Umschalter mehr, beim Hören nur „Text zeigen“.
- **Leiste unten:** Noch einmal (aktueller Satz, in der ersten Sekunde der davor), Wiedergabe, „Langsam“ mit Schildkröte als klarer Ein/Aus-Schalter statt „1×“ (gemerkt). Vor/Zurück entfallen, Sätze springt man durch Antippen an.
- **Satz antippen:** Beim Lesen öffnet ein Wort wie überall das Wörterbuch, dort gibt es jetzt „Ganzen Satz anhören“. Beim Hören spielt ein verschwommener Satz beim ersten Antippen noch einmal, beim zweiten wird er sichtbar.
- **Fragen erst nach dem Text:** Beim Lesen über „Gelesen, zu den Fragen“, beim Hören kommen sie von selbst nach dem letzten Satz („Fragen jetzt“ geht immer). Nach jeder Antwort steht die Textstelle mit der Lösung darunter, am Ende sind diese Stellen im Text unterstrichen. Weiter geht es per Knopf, nicht mehr automatisch, damit die Textstelle gelesen werden kann.

## 24.7.0
- **Lesen neu gestaltet:** Der Text steht vorn, nicht die Knöpfe. Kopf mit Thema, Niveau, Satzzahl, Titel in der Schrift der Zielsprache und einem schmalen Fortschrittsbalken. Die Steuerung sitzt als ruhige Leiste unten (zurück, Wiedergabe, vor, Tempo, „Nur hören“) und bleibt beim Scrollen erreichbar.
- **Mitlesen:** Der vorgelesene Satz ist hervorgehoben, und die Ansicht folgt ihm sanft, nur wenn er aus dem Bild rutscht.
- **Nur hören statt zweier Reiter:** Der Text wird verschwommen statt versteckt. Antippen deckt einen einzelnen Satz auf, nach der letzten Frage wird alles scharf.
- **Fragen einzeln:** Frage 1 von 3 mit Punkten; nach einer richtigen Antwort geht es von selbst weiter, nach einer falschen bleibt die Lösung stehen, bis man „Nächste Frage“ tippt. Danach Ergebnis, Sätze zum Übernehmen und **Nächster Text** (der nächste ungelesene).
- **Nachgeschlagen:** Wörter, die man im Text antippt, sammeln sich am Ende mit ihrer Bedeutung.
- **Übersicht als Karten** mit Thema, Niveau, erstem Satz als Vorschau und Stand („Neu“, „2 von 3“, „gehört“).

## 24.6.0
- **Lesen und Hören:** sieben eigene Texte je Sprache, quer durch Natur, Geschichte, Kultur, Gesellschaft, Reisen und Kurioses (Schwedisch B1–B2, Spanisch A2–B1). Jeder Text lässt sich lesen (Wörter antippbar, Vorlesen mit Hervorhebung) oder nur hören (Text verdeckt, Satz für Satz, langsam, Satz wiederholen). Danach drei Verständnisfragen und zwei Sätze, die man in die Wiederholung übernehmen kann. Ergebnis und „gehört“ stehen in der Liste.
- **Wikipedia-Fundstück (online):** ein zufälliger Artikel aus der schwedischen bzw. spanischen Wikipedia über die offizielle API, mit Quelle und Lizenzhinweis, ebenfalls zum Lesen oder Hören. Die Texte der App selbst sind eigene Texte und brauchen kein Internet.
- **Termux:** `tagwerk` wird als echter Befehl angelegt statt als Alias, `docs/INSTALL.md` entsprechend.

## 24.5.0
- **Rundenende neu:** Leiste mit einem Feld je Aufgabe (richtig, fast richtig, falsch), Kennzahlen nur wenn aussagekräftig (Minuten, neue Sätze, richtig in Folge), „Sitzt: … kommen erst in … wieder“, „Noch nicht sicher“ mit **Gleich nochmal üben** (ändert den Wiederholungsplan nicht), Hinweis auf ein offenes Tagwerk, „Noch eine Runde“ als Hauptknopf außerhalb des Tagwerks, „Fehlerfrei“ bei einer perfekten Runde.
- **Serie in der Runde:** bei 3, 5, 10 … ersten Versuchen in Folge ein kurzer Hinweis.
- **Richtige Antworten werden erkannt:** Ziffern und Zahlwörter, *arbeta*/*jobba*, *mej*/*mig*, *sen*/*sedan* gelten als gleich. Tippfehler (vertauscht, Nachbartaste, Doppelbuchstabe) zählen als „fast richtig“ mit Hinweis; nicht bei Endungen, Stammwechsel, Lückenwort oder ausgeschriebener Uhrzeit. Test über alle Musterlösungen und Alternativen.
- **Grammatik oder Wortschatz:** Funktionswörter und andere Formen desselben Wortes sind Grammatik, ein anderes Inhaltswort ist Wortschatz. Wortschatzfehler belasten nicht mehr das Grammatikthema (Fehlerquellen), erscheinen als eigene Fehlerart „Wortschatz“, und die Rückmeldung sagt „Die Grammatik passt, nur … statt …“. In Grammatik-Übungen zählt so ein Fehler als „fast richtig“, in der Satzbank weiter als falsch.
- **Hörrunde:** geübte Sätze nebenbei hören (Satz, Deutsch, Satz langsam), läuft von allein, Bildschirm bleibt an, zählt als Lernzeit.
- **Inhalt:** Satzbank Schwedisch 177 statt 131, Spanisch 192 statt 163 Sätze, nur in dünnen Themen; alle neuen Wörter im Wörterbuch.
- **Aufgeräumt:** ungenutzte Hilfsfunktionen, doppelte Speicher-Anfrage und zusammengehörige CSS-Regeln zusammengeführt (Darstellung unverändert).

## 24.4.1
- **Neues Symbol kam nicht an:** Firefox merkt sich Symbole pro Dateiname; bei gleichem Namen (`icon-512.png`) zeigte es nach Neuinstallation weiter das alte. Der Build hängt jetzt einen Inhalts-Hash an (`icon-512.89186482.png`) und setzt die Namen in Manifest, Service Worker und Seite ein. Jedes geänderte Symbol hat damit eine neue Adresse.
- **Updates ohne Umweg über den Browser-Zwischenspeicher:** GitHub Pages erlaubt 10 Minuten Zwischenspeicher. Der Service Worker lädt beim Installieren jetzt am Zwischenspeicher vorbei und fragt im Hintergrund beim Server nach, sonst konnten alte Dateien im neuen Cache landen.
- **Versionsnummer** unter Einstellungen › Über Tagwerk.
- Lässt sich der gespeicherte Stand nicht lesen, legt die App ihn unter `tagwerk-offline-v1-unlesbar` ab, bevor etwas überschrieben wird.
- Einheitstest für den Build (Version, Symbolnamen, Verweise).

## 24.4.0
- **Knopfleiste im Dunkelmodus:** In Firefox für Android waren „Prüfen“ und „Weiter“ im Dunkelmodus unsichtbar, ließen sich aber antippen. Die Leiste ist jetzt kein festes Element mehr (`position:fixed`), sondern steht unten im Fluss und bleibt beim Scrollen sichtbar (`sticky`); Aussehen und Platz sind gleich. Wechselt das System zwischen hell und dunkel, zeichnet die App neu und färbt die Statusleiste passend. Nachgestellt in echtem Firefox (Gecko 160, Desktop) in hell und dunkel; das Verhalten auf Android ließ sich hier nicht nachstellen.
- **Hördiktat spielt von selbst:** Der Satz kommt beim Erscheinen einmal, ohne „Abspielen“, auch nach „Weiter“. Verweigert der Browser den Ton (etwa nach einem Neustart mitten in der Runde), bleibt es still, und eine Aufnahme wird deshalb nicht mehr fälschlich als gesperrt gemerkt.
- **Symbol:** Die Sonne sinkt tiefer in die Welle, das Motiv sitzt mittiger.
- **Updates per Termux:** `tools/einspielen.sh` und Weg C in `docs/INSTALL.md`: Repository vom Handy aus einrichten, danach ist jedes Update eine `.patch`-Datei und ein Befehl.
- Browser-Tests: Hördiktat ohne Antippen, Knopfleiste unten im Bild (31 Tests).

## 24.3.0
- **Schreibmarke beim Umbauen:** Das Feld mit vorgegebenem Satzanfang („Tyvärr …“) bekam den Fokus, die Marke stand aber vor dem ersten Wort; auch die Knöpfe å, ä, ö fügten dort ein. Jetzt steht sie am Ende, beim Öffnen und beim erneuten Antippen. Ein Browser-Test prüft beides für Schwedisch und Spanisch (mit der alten Fassung schlägt er fehl).
- **Mehr Abwechslung:** Wortstellung, Fehler finden und Umbauen auf Schwedisch teilten sich 9 Bausteine, „dricker kaffe“ kam fast jede Runde. Jetzt 30 (Pilze sammeln, Unihockey, bar zahlen, Ski fahren, im See baden, Urlaub im Juli …). Spanisch Umbauen: 22 statt 10 Bausteine für Zeiten, 16 statt 10 für den Subjuntivo. Alle neuen Wörter stehen im Wörterbuch.
- **Lesetipps nach dem Tagwerk:** Schwedisch 8 Sidor, SVT Nyheter, Svenska Yle; Spanisch Noticias fácil, RTVE Noticias, BBC Mundo. Alle frei lesbar, ohne Bezahlschranke. Klartext und Dreaming Spanish entfallen.
- **Backup zuverlässiger:** Die Download-Adresse blieb nur 1,5 Sekunden gültig; Firefox für Android fragt vorher nach und konnte dann ins Leere laden. Jetzt 2 Minuten. Die Dateiauswahl filtert nicht mehr nach JSON (Android graut solche Dateien teils aus), stattdessen wird der Inhalt geprüft; dieselbe Datei lässt sich mehrfach wählen. Nach dem Einspielen steht da, wie viele Sätze und Übungstage übernommen wurden. Wo der Browser Dateien teilen kann, gibt es „Backup teilen“. Browser-Tests: Export, Import auf einem leeren Gerät, Neustart, Rückgängig, fremde Datei.
- **Neues Symbol „Ring und Welle“:** Der Ring des å als Sonne, die Tilde des ñ als Welle. Rund mit durchsichtigen Ecken (`any`) und randlos für Android-Masken (`maskable`), damit es nicht mehr als Quadrat zwischen runden Symbolen steht. Zehn Entwürfe in `design/icons/`, Wechsel mit `npm run icons -- <name>`.
- „Morgen kommt 1 Satz“ statt „Morgen kommen 1 Satz“; ebenso beim Übernehmen eines einzelnen Satzes.

## 24.2.0
- **Lücke im falschen Wort:** Die Lücke wurde per Zeichensuche gesetzt und traf das erste Vorkommen, auch mitten in einem Wort: „Pi[en]so mucho en ti“ statt „Pienso mucho [en] ti“ und „La fi[es]ta es en casa de Ana“ statt „La fiesta [es] en casa“. Jetzt zählen nur ganze Wörter; ein Test prüft alle 233 Lückensätze.
- **Übersetzung:** „Ich denke oft an dich“ hieß „Pienso mucho en ti“ (mucho = viel). Jetzt „Ich denke viel an dich“. Ein Abgleich bedeutungstragender Wörter (oft, immer, nie, viel, heute, gestern, morgen) über die ganze Satzbank fand keinen weiteren Fall.
- **Land & Leute:** Die Karte „patata, papa, palta“ mischte zwei Themen. Jetzt „¿aguacate o palta?“: zwei Namen aus Nahuatl und Quechua, mit Karte der beiden Verbreitungsgebiete und passendem Beispielsatz.

## 24.1.0
- **Uhrzeiten und Preise:** Die Zifferntastatur am Handy hat keinen Doppelpunkt und kein €. Uhrzeiten gelten jetzt auch mit Komma oder ganz ohne Trennzeichen (7,45 und 745), der Platzhalter lautet „z. B. 7.45“ und ein Hinweis nennt die Trennzeichen. Beim Preis steht die Währung sichtbar im Feld; eingegeben wird nur die Zahl.
- **Amerika-Karte flächentreu:** Lambert flächentreu azimutal mit Mittelpunkt 57,5° W 10° N statt Plattkarte. Vorher erschienen Patagonien und Spanien bis zu 78 % zu groß. Begründung und Messwerte in `docs/CONTENT.md`, nachrechenbar mit `tools/projection_check.js`.

## 24.0.0
- **Keine Wiederholungen mehr:** Jeder Generator merkt sich seine letzten 12 Aufgaben, auch über Runden hinweg (vorher z. B. bei por/para fast jede Runde eine Doppelung). Hördiktat, Nachsprechen und „Thema üben“ bevorzugen Sätze, die zuletzt nicht dran waren. Das Fundstück zeigt nie zweimal hintereinander dieselbe Karte.
- **Fortschritt ruhiger:** Sprachkarte mit drei Kennzahlen statt vier Absätzen, antippbare Begriffe „gefestigt“, „verankert“, „abrufbar“, Themenraster statt Liste, „Stand der Sätze“ in einer Zeile. Behoben: Pfeil in der Themenliste brach in eine eigene Zeile um.
- **Langfristig sichtbar:** „Dein Weg“ mit Etappen, rückwirkend aus den Tagesdaten; Wortschatz und gefestigte Sätze je Thema im Tagesstand; Zuwachs über 30 Tage.
- **Schreiben:** Textprofil offline (Zeitformen, Nebensätze, Verbindungswörter, Satzlänge, LIX, neu Gelerntes), treffsichere Hinweise zu den Fallen der App, freiwillige Extra-Aufgabe, Wörter zum Einbauen, Textarchiv, Verlauf in der Statistik.
- **Karten:** Natural-Earth-Karten bei spanischen Wortvarianten, „Spanisch in der Welt“, Finnlandschwedisch, Norrland mit Polarkreis, Skandinavien.
- Tagesplan auf „Heute“ kürzer, Bezeichnungen brechen nicht mehr um.
- Repository mit Node-Build, 98 Einheitstests, 25 Browser-Tests, CI und automatischer Veröffentlichung.

## 23
Fehlerquellen nach Thema, Übungsart und Fehlerart; Tageszeit; Wortschatz; Land & Leute mit Übernahme von Beispielsätzen; „Meine ist auch richtig“ nicht mehr bei eindeutigen Lückenaufgaben; verweigerte Tatoeba-Aufnahmen werden gemerkt, Namensnennung mit Link.

## 22
Fachbegriffe antippbar, Liste „Grammatik-Begriffe“; Kalender mit fester Kästchengröße zum Wischen bis zum ersten Übungstag; 3, 6 oder 10 weitere neue Sätze.

## 21
Fortschritt in Reiter geteilt (Überblick, Schwedisch, Spanisch); Übungsseite nach Zweck gruppiert; Themenblatt mit Regel, Beispielen und typischem Fehler; Beispiele aus eigenen Sätzen im Wörterbuch; Nachschlagelisten für Regeln, falsche Freunde und Feste; Regeltexte korrigiert („måste inte“, Partikelverben).

## 20
Neue Übungsformen: Fehler finden, Umbauen, Uhrzeiten & Zahlen, en/ett und el/la; Konjugation mit Rechtschreibregeln.

## 19
Aussprache prüfen mit Spracherkennung, Vibration, Teilen an die App, Schnellzugriffe, Stempel nach dem Tagwerk.

## 16 bis 18
Rundenergebnis zählt nur den ersten Versuch, Symbole, Begrüßung, Fundstück, eigene Einstellungsseite, Rundenlänge, Langzeitstatistik, Jahrestabelle.

## 13 bis 15
Wortkästchen mit festen Plätzen, Verlaufsdiagramm, Wochenbalken mit Ziel-Linie.

## 10 bis 12
Abbrechen-Hinweise, Wortstellung, Wörterbuch-Fenster.

## 5 bis 9
Lückenbreite, Zeitformen, Übungslogik; Umstieg von Leitner auf FSRS-6.
