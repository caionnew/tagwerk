# App-Symbol

Jeder Entwurf ist eine SVG auf 512 × 512. `AKTIV` nennt den eingebauten. Wechseln: `npm run icons -- <name>` schreibt die PNG in `public/`, dann bauen. Auf dem Handy kommt ein neues Symbol erst nach dem Neuinstallieren an (docs/INSTALL.md, „Neues Symbol“), darum nicht nebenbei wechseln.

Das Motiv bleibt im inneren Kreis (80 %, höchstens etwa 205 px von der Mitte), sonst schneiden Android-Masken es an. Auf 48 px und auf hellem wie dunklem Hintergrund ansehen, bevor es eingebaut wird.

## Was eingebaut war

| Fassung | Symbol | Warum |
| --- | --- | --- |
| bis 24.2.0 | `bis-24.2.0.png`: weißes å auf Blau, dunkles ñ auf Safran, als Quadrat | das erste im Repo; von den Fassungen davor ist keins erhalten |
| 24.3.0 bis 27.1.12 | `ring-und-welle`: Der Ring des å ist die Sonne, die Tilde des ñ die Welle | rund statt eckig zwischen runden Symbolen; in 24.4.0 sank die Sonne tiefer und das Motiv rückte zur Mitte (die Form aus 24.3.0 ist nicht erhalten) |
| seit 27.1.13 | `ring-und-welle-2`: dieselbe Idee, größer, in den Farben des dunklen Modus | Das dunkle Blau kam in der dunklen App nicht vor, Spanisch war nur ein kleiner Bogen, und klein sah das Motiv aus wie ein Schwimmer |

## Erste Runde, 24.3.0 (15. November 2026)

Bild: `uebersicht-24.3.0.png`. Gewählt: `ring-und-welle`.

`ring-und-welle`, `t-mit-tilde`, `furchen`, `wachsende-abstaende`, `wortkaestchen`, `sechs-und-eins`, `zwei-sonnenboegen`, `gewebe`, `tagesbogen`, `stempel`

## Zweite Runde, 27.1.13 (1. Januar 2027)

Bild: `uebersicht-27.1.13.png`. Gewählt: `ring-und-welle-2`. Farben: Grund `#151D1A`, Blau `#6FAEE6`, Safran `#F0B33D`, Weiß `#E6ECE9`.

| Entwurf | Note | Dafür und dagegen |
| --- | --- | --- |
| `a-ring-n-tilde` | A | zeigt sofort zwei Sprachen, auch sehr klein lesbar; die Idee des ersten Symbols |
| `ring-und-welle-2` | A− | vertrautes Motiv, jetzt beide Sprachen gleich stark |
| `a-ring-n-tilde-auf-zwei-farben` | A− | fällt am meisten auf, Buchstaben kleiner |
| `zweifarbige-sonne` | B+ | freundlich, könnte eine Wetter-App sein |
| `t-auf-zwei-farben` | B+ | kräftig, sagt nichts über Sprachen |
| `tageskachel` | B+ | das Kästchen aus dem Kalender, für sich allein rätselhaft |
| `anfuehrungszeichen` | B | passt zu den Sätzen, wirkt wie eine Zitate-App |
| `sonne-ueber-dem-see` | B | schön, sieht nach Urlaub aus |
| `kalenderblatt` | B− | klein unruhig |
| `voller-ring` | C+ | sieht aus wie eine Aufgabenliste |

Die Buchstaben und Anführungszeichen sind Umrisse aus Noto Serif Bold (SIL Open Font License 1.1).
