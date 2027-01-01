# Hören und Sprechen: ein Konzept für alles

Seit 26.12.56. Vorher hatte jede Hörübung ihre eigenen Zahlen: neun feste Tempi, fünf davon für „Langsam“, eine Stufe nur fürs Hördiktat, Texte mit einer Stufe, die vom Vortrag nichts wusste. Sein Wunsch vom 27.12.: ein zusammenhängender Ansatz für Stimmen, Tempo, Umgangssprache und Aussprache, aus einem Guss, mit allen Kombinationen, als Matrix. Wer hier etwas baut oder ändert, liest zuerst dieses Dokument.

Code: `src/js/part_hoer.js` (Skala, Hörstufe, Anzeige, Tempo), `tools/stufen.js` (Texte einstufen, Bestand zählen), `tools/regie.js` (Stimmen, Ton, Tempo der Aufnahmen). Belege: [RESEARCH.md](RESEARCH.md), „Stufe eines Textes und Tempo“.

## Eine Stufe aus zwei Zutaten

**Gezeigt wird immer nur eine Stufe,** auf den Karten, im Tagwerk und in „Fortschritt“. Wie etwas gesagt wird, steckt schon darin: Ein B2-Text, ruhig gelesen, heißt B1+, schnell gelesen B2+. Text und Tempo stehen nirgends als zwei Angaben nebeneinander. Sein Einwand vom 27.12. gegen die frühere Tabelle: Er dachte, die Sprechweise zähle bei der Stufe mit. Sie tat es, nur die Tabelle zeigte es anders.

- **Sprache (s):** was gesagt wird. Wörter, Satzlänge, Thema. Bei Texten die Handstufe, innerhalb der Stufe verfeinert (`STUFEN`); bei einzelnen Sätzen zählt die Länge (`sayDiff`).
- **Vortrag (v):** wie es gesagt wird. Tempo, gemessen in Silben je Sekunde mit allen Pausen, gegen normales Sprechen (`TON_NORM`), dazu die Sprechweise (`STYLE`): deutlich 0, locker +¼, verschliffen +½ Stufe.
- **Stufe = s + v**, auf der Skala des Referenzrahmens (2 A2, 3 B1, 4 B2, 5 C1; die obere Hälfte heißt B1+, B2+). Ein Fünftel schneller ist eine halbe Stufe schwerer. Langsamer hilft höchstens eine halbe Stufe, denn unbekannte Wörter bleiben unbekannt.

**Im Hintergrund bleiben die Zutaten getrennt** (`hearCell`, `g`), aus zwei Gründen: Ein schwerer Text ruhig übt Wörter, ein leichter schnell übt das Ohr, obwohl beide dieselbe Stufe haben. Und wer alle Wörter kennt, aber schnelles Spanisch nicht versteht, braucht leichtere Sprache im selben Tempo; mit einer einzigen Zahl wäre das nicht zu erkennen.

**Grundregel: möglichst nur eines von beidem schwer.** Beides zugleich kommt erst, wenn beides einzeln sitzt. Das ergibt sich von selbst, weil jede Übung nimmt, was zusammen zu deiner Stufe passt (`hearFit`).

Zwei Dinge kommen dazu:

- **Form:** einer erzählt oder zwei reden. Zwei Stimmen, halbe Sätze, Rückfragen und Füllwörter machen Dialoge schwerer (+¼, `DLG_TWO`).
- **Hilfe,** überall in derselben Reihenfolge: noch einmal hören, langsam hören, den Text sehen. Gewertet wird immer nur das erste Hören.

## Was die App über dich lernt

Je Sprache zwei Werte (`DB.ear`), getrennt für Schwedisch und Spanisch:

- **h, deine Hörstufe** auf derselben Skala. Bei passender Schwierigkeit kommen beim ersten Hören etwa 87 % der Wörter an.
- **g, was schwerer Vortrag dich mehr kostet als üblich.** Wer Texte gut versteht, aber schnelles Spanisch nicht, hat ein hohes g. Dann wählt die App bei schwerem Vortrag leichtere Sprache.

Jede Antwort, die sich werten lässt, schiebt beide Werte um den Unterschied zwischen gehört und erwartet (`hearNote`). In „Fortschritt“ steht je Sprache eine Zeile von A2+ bis C1 mit dem geschätzten Anteil, den du verstehst (`hearLevelsHtml`), ab zwölf Antworten. Kostet schneller Vortrag spürbar mehr als üblich (mindestens fünf Prozentpunkte, mindestens zehn schnelle Stücke), sagt das ein Satz darunter (`hearFastHtml`).

## Welche Übung wo steht

| Übung | Sprache | Vortrag | Stimme | Aufgabe | zählt für h und g |
|---|---|---|---|---|---|
| Genau hinhören | leicht | Tempo des Alltags | Aufnahme, zwei je Sprache, wo die Hörprobe beide Sätze erkennt; sonst Gerät | einen Laut unterscheiden | nein, misst einzelne Laute |
| Hördiktat | Satzlänge nach h | kurze Sätze schneller, lange ruhiger (`sentRate`) | Gerät, Tatoeba | aufschreiben | ja |
| Alltagssprache | leicht | Spanisch deutlich oder verschliffen, was besser passt; Schwedisch locker | Aufnahme | aufschreiben | ja |
| Lesetexte und Reihen, „Nur hören“ | B1 bis C1 | nach Plan in der Regie | Aufnahme, sonst Gerät | Fragen beantworten | ja, beim ersten Mal ohne Aufdecken |
| Lesetexte, „Lesen und hören“ | B1 bis C1 | wie oben | wie oben | mitlesen | nein, der Text hilft |
| Dialoge, „Zuhören“ | B1 und B2 | leicht: schnell und locker; schwerer: ruhig | Aufnahme, zwei Stimmen | Fragen beantworten | ja, beim ersten Mal ohne den Text |
| Dialoge, „Reagieren“ | wie oben | wie oben | wie oben | von drei Sätzen den passenden wählen | nein, geprüft wird das Verstehen der Lage |
| Dialoge, „Deine Rolle“ | wie oben | wie oben | wie oben | nach einem deutschen Auftrag sprechen oder schreiben | nein, kein Urteil möglich |
| Nacherzählen | B1+ bis B2+ | gemessen | Aufnahme, sonst Gerät | aus dem Kopf aufschreiben | nein, kein Urteil möglich; gewählt wird nach h |
| Zahlen und Uhrzeiten hören | Zahl im Satz | `voiceRate` | Gerät | Ziffern tippen | nein, eigene Fähigkeit |
| Hörrunde | geübte Sätze | `voiceRate` | Gerät | nebenbei | nein, keine Antwort |
| Postkarten | B1/B2 | ruhig, persönlich | Aufnahme, je Absenderin eine eigene Stimme | Freude | nein |
| Nachsprechen | geübte Sätze, Alltagssprache, deine Zeilen aus einem Dialog | immer ruhig (`SH_RATE`) | Gerät, Tatoeba, Aufnahme | sprechen | nein |

## Im Tagwerk

Seit 26.12.58, weil es ihm am meisten fehlte (858 freie Übersetzungen, 9 Hördiktate in 30 Tagen).

- **An Tagen mit Hörstück** (`hearDue`) steht zum Schluss ein Lesetext, ein Dialog oder der nächste Teil einer Reihe, nur gehört, mit seinen Fragen. Je Sprache alle zwei Tage, drei, wenn die andere Sprache heute schon eines hatte: Wer beide übt, hört etwa jeden Tag eines, abwechselnd.
- **Dafür entfallen** an diesem Tag die gemischten Übungsformen und das Diktat. Die Übung des Tages und alle Wiederholungen bleiben. Das Tagwerk wird etwa zwei Minuten länger.
- **Auswahl** (`hearPool`): nur mit Aufnahme, einzelne Texte bis zweieinhalb Minuten (für Reihen gilt die Grenze seit 26.12.76 nicht: Ein zu langer Teil hielte alle nach ihm auf), was am besten zur Hörstufe passt, eine begonnene Reihe zuerst. Nichts zweimal, bis alles gehört ist. Von einem Dialog gehört nur „Zuhören“ zum Tagwerk, die beiden anderen Schritte sind danach freiwillig.
- **Ohne Druck:** zählt nicht zum Ergebnis des Tagwerks, wohl aber für h und g. „Heute nicht“ beendet das Tagwerk, dann kommt morgen wieder eines. „Ohne Ton“ lässt es weg. Von der Auswertung aus lässt sich das Stück noch einmal ansehen; „Zurück“ führt dorthin zurück (`back:'runDone'`), nicht in die Übersicht.
- **Wenn alles gehört ist** (mit allen Aufnahmen täglich geübt: Schwedisch Ende März 2027, Spanisch Anfang Juni), kommt das am längsten Vergangene wieder: Texte und Dialoge nach 60 Tagen, fertige Reihen nach einem halben Jahr von vorn, Teil für Teil (`seriesAgain`, seit 26.12.76).
- **An den anderen Tagen** bleibt ein Diktatsatz, jeder zweite aus der Alltagssprache, je Sprache gezählt (`talTurn`). Nicht nach dem Kalendertag: Hörstücke kommen selbst alle zwei Tage, und so bekam bis 26.12.75 eine Sprache nie Alltagssprache.

## Dialoge

Seit 26.12.59, zwei je Sprache (`src/data/dialoge.js`, `src/js/part_dialog.js`, Regeln für neue in [CONTENT.md](CONTENT.md)). Sein Auftrag vom 27.12.; davor zweimal nachgefragt, wie viel man frei schreibt. Drei Schritte, jeder für sich wählbar, nach jedem kann man aufhören:

1. **Zuhören.** Text verborgen, danach drei Fragen, danach das Gespräch zum Nachlesen, jede Zeile einzeln anhörbar.
2. **Reagieren.** Das Gespräch hält an, bevor du dran bist. Drei Sätze, alle richtig gebaut, einer passt. Ein falscher zeigt seinen Grund, dann wählst du noch einmal; es zählt der erste Versuch. Den letzten Satz des anderen zeigt die App nur auf Wunsch.
3. **Deine Rolle.** Ein deutscher Auftrag je Zeile, damit das Gespräch weitergehen kann. Du sprichst oder schreibst, danach kommt das Original daneben.

**Warum Schritt 3 nicht wertet:** Sein Einwand vom 27.12.: Man kann alles Mögliche schreiben, und es kann richtig sein; zehntausend Fassungen vorherzusehen bringt nichts. Darum vergleicht die App wie beim Nacherzählen: Kräftig ist, was nur in einer Fassung steht, dazu die sicheren Hinweise aus „Prüf mal“ (`textHints`). Geschriebenes wird nicht gespeichert.

**Aufnahme:** eine Anfrage je Dialog, zwei Sprecher, die je Zeile wechseln (`cast`, `turns` in tools/vertonen.js; Stimmen unter `DIALOGE` in tools/regie.js). Zeitmarken je Zeile, nicht je Satz: Zwischen zwei Stimmen liegt immer eine Pause, mitten in einer schnellen Zeile nicht. Ohne Aufnahme ist ein Dialog nicht zu sehen.

## Aussprache

- **Verstehen auch verschliffen, sprechen deutlich.** Nach einer Runde Alltagssprache geht es mit denselben Sätzen ins Nachsprechen: auf Spanisch in der deutlichen Fassung („cansado“, nicht „cansao“), auf Schwedisch so, wie alle sprechen („å“ für att und och, „dom“ für de und dem), denn das ist dort die normale Aussprache.
- **Dieselben Zeichen beim Hören und beim Sprechen:** Was im Hördiktat als überhört erklärt wird (å, verschluckter Vokal, verschmolzenes r), steht im Nachsprechen über dem Wort (`shHints`, `dictNearWhy` nutzen dieselben Regeln).
- **Misslungenes fällt weg** (seit 26.12.79). Verschliffen heißt schwer zu hören, nicht falsch: Klingt ein Satz wie ein anderer, den es auch gibt („Le he echao“ wie „Le echo“, also „ich tue“ statt „ich habe getan“), lernt man aus der Auflösung etwas Falsches: Man hat richtig gehört und bekommt einen Fehler. Dann steht der Satz in `TAL_AUS` (`part_tal.js`, je Datei) und kommt nur in der anderen Fassung. Nach jeder neuen Aufnahme der Alltagssprache `tools/gegenhoeren.py` laufen lassen, denn die Sperre gilt nur für die alte Datei; ein Verdacht zählt erst, wenn der Klang ihn bestätigt. Seit 27.1.8 genügt dafür `tools/hoerprobe.py --frage`: Passt der andere Satz um 5 oder mehr besser (ln, also 150-mal), wird gesperrt.
- **Das Original wird vermessen,** auch die Aufnahme der Alltagssprache (`shClip`): Tempo und Pausen im Vergleich zu deiner Aufnahme.
- **Kein Urteil über einzelne Laute.** Das bräuchte einen Dienst mit Schlüssel im Betrieb (IDEEN.md, 6d) oder eine Spracherkennung auf dem Gerät (offen).

## Wer spricht was

- **Aufnahmen** (Google, vorab auf GitHub): alles Zusammenhängende und alles, wobei der Vortrag zählt. Verschiedene Stimmen, damit das Ohr nicht nur eine lernt; je Reihe ein Erzähler, je Postkarten-Absenderin eine Stimme, die sonst niemand hat.
- **Stimme des Geräts:** einzelne Wörter, Beispielsätze, Lösungen, Zahlen, Lautpaare und alle Sätze der Satzbank. Sie spricht jedes Wort aus und nie verschliffen; Umgangssprache gibt es darum nur als Aufnahme.
- **Tatoeba:** echte Menschen, wo es eine Aufnahme gibt; gilt als normales Tempo.
- **Tempo des Geräts:** überall `voiceRate` (0,85 um A2+, 1 ab B2). **„Langsam“:** überall `VOICE_SLOW`, bei Aufnahmen `TON_SLOW`.

## Aufnahmen planen

Neue Hörstücke werden nach der **fertigen Stufe** geplant, nicht nach Sprache und Tempo getrennt. `TEMPO`, `PLAN` und `PLAN_REIHEN` in `tools/regie.js` geben jedem Lesetext und jeder Reihe ein Tempo; Vorgabe ist nicht Ergebnis. `node tools/stufen.js --bestand <Ordner mit index.json>` misst, was auf welcher Stufe liegt, und ob das verlangte Tempo getroffen ist.

## Was noch fehlt

Stand 27.12., aufgenommen und geplant zusammen (`--bestand`), ohne Alltagssprache und Postkarten:

| | A2+ | B1 | B1+ | B2 | B2+ | C1 | davon wie unter Freunden |
|---|---|---|---|---|---|---|---|
| **Schwedisch** | 6 | 10 | 14 | 17 | 11 | 6 | 1 |
| **Spanisch** | 0 | 5 | 19 | 34 | 30 | 7 | 1 |

Bis 26.12.64 zählte dieses Dokument Sprache und Vortrag als Tabelle und sah in jeder leeren Zelle eine Lücke. Nach der fertigen Stufe gezählt ist fast nichts davon eine: Dünn sind nur Spanisch bis B1 und C1 in beiden Sprachen. Extra gezählt wird „wie unter Freunden“, denn verschliffene Aussprache lernt man nur durch Hören, egal auf welcher Stufe.

**Inhalte**, in dieser Reihenfolge:

1. **Mehr Dialoge.** Zwei je Sprache reichen zum Ausprobieren. Richtwert etwa zehn je Sprache, die meisten wie unter Freunden, zwei bis drei auf C1. Erst weiterschreiben, wenn er die ersten vier gehört hat. Themen, die noch fehlen: Arzt, Werkstatt oder Reklamation, Arbeit, Streit und Versöhnung, Smalltalk, Telefon mit einem Amt.
2. **C1 zum Hören,** beide Sprachen: am ehesten als Dialog mit schwerem Inhalt im Alltagston, sonst B2-Texte schnell.
3. **Spanisch bis B1:** vier bis sechs kurze, leichte Texte, zwei davon ruhig (dann A2+). Schwedisch braucht keine.
4. **Fragen zu den Geschichten zum Nacherzählen.** 24 Aufnahmen gibt es schon, mit zwei bis drei Fragen wären sie auch Hörstücke für das Tagwerk.
5. **Haltung hören** („Wie ist es gemeint?“, IDEEN.md, 6d): derselbe Satz ehrlich, genervt, ironisch.
6. **Satzbank mit Aufnahmen:** Dann hängt das Hördiktat nicht mehr an der Stimme des Geräts.

**Zu prüfen, sobald es Aufnahmen gibt:**

- Wirkt die Tempo-Vorgabe? `--bestand`, letzte Spalte. Wirkt „fast“ nicht, denselben Text mit anderer Stimme oder stärkerer Vorgabe.
- Klingen zwei Stimmen in einer Anfrage getrennt, und sitzen die Grenzen je Zeile? Der Bericht nennt die Abweichung („Satzgrenzen prüfen“).
- Nimmt die Schnittstelle zwei Stimmen aus der größeren Bibliothek zusammen (`es-es-…`)? Sonst nimmt sie die Ersatzstimmen, dann steht das unter „Stimme“ im Bericht.
- Lässt der Vortrag bei fünf Minuten in einer Anfrage nach?
- Klingt das Spanisch nach Spanien? Sein Urteil steht aus.

**Zu prüfen, sobald er zwei bis drei Wochen gehört hat** (Backup): Passt die Hörstufe zu den Antworten, oder wählt sie zu leicht oder zu schwer? Wie oft drückt er „Heute nicht“? Reichen +¼ für die zweite Stimme und +½ für „wie unter Freunden“?

## Wer etwas Neues baut

- Schwierigkeit als `{ s, v }` angeben: `textDiff` für Texte, `sayDiff` für Sätze. Keine eigenen Tempi und Stufen (ein Test sucht danach).
- Auswählen mit `hearFit`, zeigen mit `textLevel` oder `levelName`.
- Lässt sich die Antwort werten: `hearNote`, nur beim ersten Hören, bei Auswahlfragen mit dem geratenen Anteil.
- In die Tabelle oben eintragen. Dem Nutzer nur die fertige Stufe zeigen, nie Text und Tempo als zwei Angaben.
- Reihenfolge der Hilfe einhalten: noch einmal, langsam, Text.
