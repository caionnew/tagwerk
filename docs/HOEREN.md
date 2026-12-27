# Hören und Sprechen: ein Konzept für alles

Seit 26.12.56. Vorher hatte jede Hörübung ihre eigenen Zahlen: neun feste Tempi, fünf davon für „Langsam“, eine Stufe nur fürs Hördiktat, Texte mit einer Stufe, die vom Vortrag nichts wusste. Sein Wunsch vom 27.12.: ein zusammenhängender Ansatz für Stimmen, Tempo, Umgangssprache und Aussprache, aus einem Guss, mit allen Kombinationen, als Matrix. Wer hier etwas baut oder ändert, liest zuerst dieses Dokument.

Code: `src/js/part_hoer.js` (Skala, Hörstufe, Matrix, Tempo), `tools/stufen.js` (Texte einstufen, Felder zählen), `tools/regie.js` (Stimmen, Ton, Tempo der Aufnahmen). Belege: [RESEARCH.md](RESEARCH.md), „Stufe eines Textes und Tempo“.

## Die zwei Achsen

| | ruhig | normal | schnell | wie unter Freunden |
|---|---|---|---|---|
| **B1** | Einstieg | | leichte Sprache, schnell | „¿Qué ha pasao?“ |
| **B2** | | | | |
| **C1** | schwere Sprache, ruhig | | | Ziel |

- **Sprache (s):** was gesagt wird. Wörter, Satzlänge, Thema. Bei Texten die Handstufe, innerhalb der Stufe verfeinert (`STUFEN`); bei einzelnen Sätzen zählt die Länge (`sayDiff`).
- **Vortrag (v):** wie es gesagt wird. Tempo, gemessen in Silben je Sekunde mit allen Pausen, gegen normales Sprechen (`TON_NORM`), dazu die Sprechweise (`STYLE`): deutlich 0, locker +¼, verschliffen +½ Stufe.
- **Schwierigkeit = s + v**, in Stufen des Referenzrahmens (2 A2, 3 B1, 4 B2, 5 C1; die obere Hälfte heißt B1+, B2+). Ein Fünftel schneller ist eine halbe Stufe schwerer. Langsamer hilft höchstens eine halbe Stufe, denn unbekannte Wörter bleiben unbekannt.
- **Grundregel: möglichst nur eine Achse schwer.** Schwerer Text ruhig und leichter Text schnell sind gleich schwer und üben Verschiedenes. Beides zugleich kommt erst, wenn beides einzeln sitzt. Das ergibt sich von selbst, weil jede Übung nimmt, was zusammen zu deiner Stufe passt (`hearFit`).

Zwei weitere Achsen ändern nicht die Stufe des Materials, sondern die Aufgabe:

- **Form:** einer erzählt oder zwei reden. Zwei Stimmen, halbe Sätze, Rückfragen und Füllwörter machen Dialoge schwerer (+¼ vorgesehen). Noch nicht gebaut, siehe „Lücken“.
- **Hilfe,** überall in derselben Reihenfolge: noch einmal hören, langsam hören, den Text sehen. Gewertet wird immer nur das erste Hören.

## Was die App über dich lernt

Je Sprache zwei Werte (`DB.ear`), getrennt für Schwedisch und Spanisch:

- **h, deine Hörstufe** auf derselben Skala. Bei passender Schwierigkeit kommen beim ersten Hören etwa 87 % der Wörter an.
- **g, was schwerer Vortrag dich mehr kostet als üblich.** Wer Texte gut versteht, aber schnelles Spanisch nicht, hat ein hohes g. Dann wählt die App bei schwerem Vortrag leichtere Sprache.

Jede Antwort, die sich werten lässt, schiebt beide Werte um den Unterschied zwischen gehört und erwartet (`hearNote`). In „Fortschritt“ steht je Sprache die Matrix mit dem geschätzten Anteil je Feld (`hearMatrixHtml`), ab zwölf Antworten.

## Welche Übung wo steht

| Übung | Sprache | Vortrag | Stimme | Aufgabe | zählt für h und g |
|---|---|---|---|---|---|
| Genau hinhören | leicht | normal | Gerät | einen Laut unterscheiden | nein, misst einzelne Laute |
| Hördiktat | Satzlänge nach h | kurze Sätze schneller, lange ruhiger (`sentRate`) | Gerät, Tatoeba | aufschreiben | ja |
| Alltagssprache | leicht | Spanisch deutlich oder verschliffen, was besser passt; Schwedisch locker | Aufnahme | aufschreiben | ja |
| Lesetexte und Reihen, „Nur hören“ | B1 bis C1 | nach Plan in der Regie | Aufnahme, sonst Gerät | Fragen beantworten | ja, beim ersten Mal ohne Aufdecken |
| Lesetexte, „Lesen und hören“ | B1 bis C1 | wie oben | wie oben | mitlesen | nein, der Text hilft |
| Nacherzählen | B1+ bis B2+ | gemessen | Aufnahme, sonst Gerät | aus dem Kopf aufschreiben | nein, kein Urteil möglich; gewählt wird nach h |
| Zahlen und Uhrzeiten hören | Zahl im Satz | `voiceRate` | Gerät | Ziffern tippen | nein, eigene Fähigkeit |
| Hörrunde | geübte Sätze | `voiceRate` | Gerät | nebenbei | nein, keine Antwort |
| Postkarten | B1/B2 | ruhig, persönlich | Aufnahme, je Absenderin eine eigene Stimme | Freude | nein |
| Nachsprechen | geübte Sätze, Alltagssprache | immer ruhig (`SH_RATE`) | Gerät, Tatoeba, Aufnahme | sprechen | nein |

## Im Tagwerk

Seit 26.12.58, weil es ihm am meisten fehlte (858 freie Übersetzungen, 9 Hördiktate in 30 Tagen).

- **An Tagen mit Hörstück** (`hearDue`) steht zum Schluss ein Lesetext oder der nächste Teil einer Reihe, nur gehört, mit seinen Fragen. Je Sprache alle zwei Tage, drei, wenn die andere Sprache heute schon eines hatte: Wer beide übt, hört etwa jeden Tag eines, abwechselnd.
- **Dafür entfallen** an diesem Tag die gemischten Übungsformen und das Diktat. Die Übung des Tages und alle Wiederholungen bleiben. Das Tagwerk wird etwa zwei Minuten länger.
- **Auswahl** (`hearPool`): nur mit Aufnahme, bis zweieinhalb Minuten, was am besten zur Hörstufe passt, eine begonnene Reihe zuerst. Nichts zweimal, bis alles gehört ist.
- **Ohne Druck:** zählt nicht zum Ergebnis des Tagwerks, wohl aber für h und g. „Heute nicht“ beendet das Tagwerk, dann kommt morgen wieder eines. „Ohne Ton“ lässt es weg.
- **An den anderen Tagen** bleibt ein Diktatsatz, jeden zweiten Tag aus der Alltagssprache.

## Aussprache

- **Verstehen auch verschliffen, sprechen deutlich.** Nach einer Runde Alltagssprache geht es mit denselben Sätzen ins Nachsprechen: auf Spanisch in der deutlichen Fassung („cansado“, nicht „cansao“), auf Schwedisch so, wie alle sprechen („å“ für att und och, „dom“ für de und dem), denn das ist dort die normale Aussprache.
- **Dieselben Zeichen beim Hören und beim Sprechen:** Was im Hördiktat als überhört erklärt wird (å, verschluckter Vokal, verschmolzenes r), steht im Nachsprechen über dem Wort (`shHints`, `dictNearWhy` nutzen dieselben Regeln).
- **Das Original wird vermessen,** auch die Aufnahme der Alltagssprache (`shClip`): Tempo und Pausen im Vergleich zu deiner Aufnahme.
- **Kein Urteil über einzelne Laute.** Das bräuchte einen Dienst mit Schlüssel im Betrieb (IDEEN.md, 6d) oder eine Spracherkennung auf dem Gerät (offen).

## Wer spricht was

- **Aufnahmen** (Google, vorab auf GitHub): alles Zusammenhängende und alles, wobei der Vortrag zählt. Verschiedene Stimmen, damit das Ohr nicht nur eine lernt; je Reihe ein Erzähler, je Postkarten-Absenderin eine Stimme, die sonst niemand hat.
- **Stimme des Geräts:** einzelne Wörter, Beispielsätze, Lösungen, Zahlen, Lautpaare und alle Sätze der Satzbank. Sie spricht jedes Wort aus und nie verschliffen; Umgangssprache gibt es darum nur als Aufnahme.
- **Tatoeba:** echte Menschen, wo es eine Aufnahme gibt; gilt als normales Tempo.
- **Tempo des Geräts:** überall `voiceRate` (0,85 um A2+, 1 ab B2). **„Langsam“:** überall `VOICE_SLOW`, bei Aufnahmen `TON_SLOW`.

## Aufnahmen nach der Matrix planen

`TEMPO`, `PLAN` und `PLAN_REIHEN` in `tools/regie.js` geben jedem Lesetext und jeder Reihe ein Tempo, damit jede Sprachstufe ruhig, normal und schnell vorkommt. Vorgabe ist nicht Ergebnis: `node tools/stufen.js --matrix <Ordner mit index.json>` misst, was in welchem Feld liegt. Stand 27.12.: Die ersten 36 Aufnahmen ohne Vorgabe lagen fast alle bei B2, ruhig bis schnell; B1 und C1 waren leer oder fast leer. Mit Plan (aufgenommen + geplant): Schwedisch B1 7/6/5, B2 14/18/8, C1 2/1/1; Spanisch B1 0/5/2, B2 20/44/16, C1 4/2/0 (ruhig/normal/schnell). Leer bleiben die Spalte „wie unter Freunden“ bei allem, was länger als ein Satz ist, dazu Spanisch B1 ruhig und C1 schnell.

## Lücken, in dieser Reihenfolge

1. **Dialoge** (Form „zwei reden“), zuerst zwei Felder je Sprache: leichte Sprache schnell und locker, schwerere Sprache ruhig. Zwei Sprecher in einer Anfrage gehen (`duo`). Entwurf vom 27.12., ihm als Skizze zum Durchtippen gezeigt, sein Ja steht aus. Etwa acht Zeilen, drei Schritte, nach jedem kann man aufhören: **Zuhören** (Text verborgen, zwei bis drei Fragen), **Reagieren** (der Dialog hält an, drei korrekte Antworten, eine passt), **Deine Rolle** (deutscher Auftrag, damit der Dialog weitergehen kann; deine Zeile sprechen oder schreiben, danach das Original daneben). Sein Einwand vom 27.12.: Man kann alles Mögliche schreiben, und es kann richtig sein; zehntausend Fassungen vorherzusehen bringt nichts. Darum wird Schritt 3 nicht gewertet, sondern verglichen wie beim Nacherzählen: Unterschiede kräftig, dazu nur die sicheren Hinweise aus „Prüf mal“. Gewertet werden nur Schritt 1 und 2.
2. **Nach den ersten Aufnahmen mit Tempo-Vorgabe:** Matrix messen. Wirkt „fast“ nicht, denselben Text mit anderer Stimme oder stärkerer Vorgabe.
3. **B1 ist dünn** (Lesetexte: Schwedisch 1, Spanisch 2; den Rest tragen vier Reihen). Kurze, leichte Texte, schnell gesprochen, füllen das Feld, das zu gutem Wortschatz und schwächerem Ohr passt.
4. **C1 wie unter Freunden:** Umgangssprache mit schwerem Inhalt, als Dialog.
5. **Haltung hören** („Wie ist es gemeint?“, IDEEN.md, 6d): derselbe Satz ehrlich, genervt, ironisch.
6. **Satzbank mit Aufnahmen:** Dann hängt das Hördiktat nicht mehr an der Stimme des Geräts.

## Wer etwas Neues baut

- Schwierigkeit als `{ s, v }` angeben: `textDiff` für Texte, `sayDiff` für Sätze. Keine eigenen Tempi und Stufen (ein Test sucht danach).
- Auswählen mit `hearFit`, zeigen mit `textLevel` oder `levelName`.
- Lässt sich die Antwort werten: `hearNote`, nur beim ersten Hören, bei Auswahlfragen mit dem geratenen Anteil.
- In die Tabelle oben eintragen und sagen, welches Feld der Matrix es füllt.
- Reihenfolge der Hilfe einhalten: noch einmal, langsam, Text.
