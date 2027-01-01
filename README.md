# Tagwerk

Eine Lern-App für **Schwedisch und Spanisch**, die jeden Tag ein kurzes „Tagwerk“ zusammenstellt: neue Sätze, fällige Wiederholungen und gemischte Grammatik. Sie läuft offline auf dem Handy, braucht kein Konto, kommt beim Üben ohne KI aus und speichert alles nur auf dem Gerät. Lesetexte gibt es auch als Aufnahme, vorab mit einer Computerstimme erzeugt.

<p>
<img src="docs/screenshots/heute.png" width="190" alt="Startseite mit Tagesplan">
<img src="docs/screenshots/fortschritt.png" width="190" alt="Themen mit geschätzter Fehlerquote und Pfeil für die Veränderung">
<img src="docs/screenshots/schreiben.png" width="190" alt="Textprofil mit Hinweisen">
<img src="docs/screenshots/land-und-leute.png" width="190" alt="Land und Leute mit Karte">
</p>

## Was die App kann

- **Sätze statt Vokabeln**, geplant mit FSRS-6 (dem Verfahren aus Anki), geprüft gegen die offizielle Referenz.
- **Übungsformen:** Wortkästchen, Lücken, freies Übersetzen, Hördiktat, Nachsprechen (hören, mitsprechen, aufnehmen; Tempo und Stocken werden auf dem Gerät ausgewertet, dazu Aussprachehilfen), Fehler finden (richtig oder falsch, dann verbessern), Umbauen, Zeitstrahl (ein Bild statt eines deutschen Satzes), Uhrzeiten, Zahlen, Datum, Genus. Grammatik-Generatoren erzeugen beliebig viele neue Aufgaben, ohne sich zu wiederholen.
- **Gezielt zu typischen Fehlern** deutschsprachiger Lernender: Inversion, „inte“ im Nebensatz, Präteritum oder Perfekt, ser oder estar, Subjuntivo, por oder para und mehr. Zu jedem Thema ein Blatt mit Regel, Übersicht (bei der Wortstellung als Satzbau), Beispielen und typischem Fehler; Fachbegriffe sind antippbar.
- **Schreiben** mit Textprofil (Zeitformen, Nebensätze, Satzlänge, LIX), treffsicheren Offline-Hinweisen, freiwilligen Extra-Aufgaben und Archiv. Online-Prüfung mit LanguageTool auf Wunsch.
- **Wörterbuch** für jedes angezeigte Wort, offline, mit Beispielen aus den eigenen Sätzen.
- **Land & Leute:** Sprachvarianten, Geografie, Alltag und Gesellschaft, nach Kategorie filterbar, viele mit Karte; Beispielsätze lassen sich in die Wiederholung übernehmen, passende Lesetexte sind verlinkt. Feste mit berechneten Terminen, falsche Freunde.
- **Fortschritt:** Serie mit einem Pausetag pro Woche, Kalender, Lernminuten, Tageszeit, Behalten, Themen (Fehlerquote je Thema geschätzt, mit Pfeil für die Veränderung gegenüber den vier Wochen davor; Themenblatt mit „Deine Zahlen“), wie du Fehler machst (Übungsart und Wortart, je Zeile aufklappbar mit Themen und Art der Fehler; hartnäckige Sätze), „Dein Weg“ mit Etappen, „Jahr für Jahr“ und ein Rückblick auf jeden Monat und jedes Jahr, Entwicklung der eigenen Texte.
- **Lesen und Hören:** kurze Texte zu allem Möglichen, zum Lesen oder nur Hören, mit Verständnisfragen, auf Wunsch als Aufnahme; dazu ein ausgezeichneter Wikipedia-Artikel, bevorzugt mit Bezug zum Land, auch als Lückentext (online).
- **Hörrunde:** geübte Sätze nebenbei hören, Satz, Deutsch, langsam, ohne Antippen.
- **Nachschub** von Tatoeba, sobald die eingebauten Sätze zur Neige gehen: gezielt zu schwachen Themen, bei „Fortgeschritten“ nach B2-Mustern, ohne Sätze, die vorhandenen zu sehr ähneln (online, abschaltbar).

## Auf dem Handy installieren

Siehe [docs/INSTALL.md](docs/INSTALL.md). Kurz: Die sechs Dateien aus `dist/` auf GitHub Pages hochladen, den Link in Chrome oder Firefox öffnen, „App installieren“. Vom Handy mit Termux geht auch das ganze Repository samt automatischer Veröffentlichung (Weg C); Updates kommen dann als eine `.patch`-Datei.

## Entwickeln

Voraussetzung: Node.js 22 oder neuer.

```bash
npm install                 # Entwicklungswerkzeuge (Playwright, ESLint, Kartenwerkzeuge)
npm run build               # → dist/
npm test                    # Einheitstests samt ESLint-Prüfung, ohne Browser, auf allen Kernen
npx playwright install chromium
npm run test:e2e            # Browser-Tests in Handygröße über lokalen Server
npm run serve               # lokal unter http://localhost:8080 ansehen
npm run sicht -- --vs origin/main   # Bildschirmfotos aller Ansichten, vorher/nachher
npm run sicht -- --fassungen 27.1.5,27.1.9 --nur heute   # alte Versionen und die jetzige in einem Bild
node tools/tempo.js --vs origin/main   # Hänger messen: erstes Bild, Prüfen, Weiter, alt gegen neu
npm run sicht -- --niveau fort      # dieselben Ansichten mit Zielsprache „Alles“ (Feld heißt noch niveau)
```

Eigenes Chromium statt Download: `CHROMIUM_PATH=/pfad/zu/chrome npm run test:e2e`. Zusätzlich in Firefox: `npx playwright install firefox`, dann `PW_FIREFOX=1 npx playwright test --project=firefox`, ein eigener mit `FIREFOX_PATH=/pfad/zu/firefox` (Nachsprechen mit vorgetäuschtem Mikrofon nur in Chromium). Die CI prüft Chromium und Firefox, je auf zwei Rechner verteilt; alle vier Jobs müssen grün sein.

Weitere Befehle: `npm run icons -- <name>` erzeugt die App-Symbole aus einem Entwurf in `design/icons/`, `npm run geo` erzeugt die Kartendaten neu, `npm run screenshots` die Bilder oben, `npm run lint` die ESLint-Prüfung allein, `node tools/vielfalt.js` die Abwechslung neuer Sätze gegenüber `origin/main`, `node tools/kombinationen.js` die erzeugten Fassungen (Kombinationen von Alternativen, -se zu -ra), `node tools/reihe.js es guerralarga 23` prüft neue Teile einer Reihe (Wörterbuch, Antwortlängen, Fragen zu früheren Teilen, Verbformen), `node tools/themen-etappen.js` simuliert die Themen-Etappen, `python3 tools/fsrs_reference.py` die FSRS-Referenz (braucht `pip install fsrs==6.3.3`).

## Aufbau

```
src/
  index.html          Gerüst mit Platzhaltern für CSS und JavaScript
  style.css           alle Stile, helles und dunkles Farbschema
  data/               Inhalte: Satzbank, Wörterbuch, Begriffe, Feste, Land & Leute, Kartendaten
  js/                 Logik: Generatoren, Übungsformen, Wiederholung, Prüfung, Statistik, Schreiben, Ansichten
public/               Manifest, Service Worker, Symbole (aus design/icons/, siehe tools/icons.js)
design/icons/         App-Symbol: alle Entwürfe als SVG und ihre Geschichte (README.md); AKTIV nennt den verwendeten
tools/                Build, ESLint-Prüfung, lokaler Server, Sichtprüfung, Symbole, Kartendaten, FSRS-Referenz, Bildschirmfotos, einspielen.sh (Updates per Termux)
tests/
  unit/               Node-Tests ohne Browser
  e2e/                Playwright-Tests
  helpers/, fixtures/ Lader für die VM, FSRS-Referenzdaten
docs/                 Installation, Architektur, Inhalte, Forschungsgrundlagen, Ideen
CLAUDE.md             Arbeitsweise am Repo: Tests, Lieferung als Patch, Code-Landkarte, festgelegte Entscheidungen
.github/workflows/    CI (Tests), Pages (Veröffentlichung), Vertonen (Aufnahmen zu Lesetexten)
```

Details: [Architektur](docs/ARCHITECTURE.md) · [Inhalte pflegen](docs/CONTENT.md) · [Forschungsgrundlagen](docs/RESEARCH.md) · [Ideen](docs/IDEEN.md) · [Befunde](docs/BEFUNDE.md) · [Zurückgestellt](docs/ZURUECKGESTELLT.md) · [Änderungen](CHANGELOG.md) · [Arbeitsweise am Repo](CLAUDE.md)

## Daten und Datenschutz

Der gesamte Lernstand liegt im Speicher des Browsers auf dem Handy. Es gibt kein Konto, keinen eigenen Server, keine Tracker, keine Cookies und keine fremden Schriften. Aufnahmen beim Nachsprechen bleiben im Arbeitsspeicher des Handys und verschwinden beim Verlassen.

Wer eine Datei von einem fremden Server lädt, übermittelt ihm dabei seine IP-Adresse. Das betrifft:

- **GitHub Pages:** die App selbst, ihre Updates und die Aufnahmen.
- **Wikimedia Commons:** die Bilder der Postkarten, beim ersten Zeigen; danach liegen sie auf dem Handy.
- **Tatoeba:** neue Beispielsätze, auf Suche oder nach dem Tagwerk als Nachschub (abschaltbar in den Einstellungen). Gesendet wird das Suchwort bzw. die Sprache.
- **Wikipedia:** ein Artikel, nur bei „Wikipedia-Fundstück“.
- **Wiktionary:** das nachgeschlagene Wort, nur wenn es im eingebauten Wörterbuch fehlt und du online nachschlägst.
- **LanguageTool:** dein Text, nur bei „Online prüfen“.
- **Spracherkennung von Chrome:** deine Stimme, nur bei „Versteht dich die Spracherkennung?“.

## Quellen und Lizenzen

- Beispielsätze und Aufnahmen von [Tatoeba](https://tatoeba.org) werden zur Laufzeit geladen und mit Urheber und Lizenz angezeigt (CC BY 2.0 FR bzw. CC0; Aufnahmen nach Lizenz der Sprecher).
- Das Wikipedia-Fundstück und Einträge aus dem englischen [Wiktionary](https://en.wiktionary.org) werden zur Laufzeit geladen und mit Link gezeigt (CC BY-SA 4.0).
- Postkarten: gemeinfreie Gemälde von [Wikimedia Commons](https://commons.wikimedia.org), zur Laufzeit geladen. Die Karten, ihre Absenderinnen und deren Geschichte sind erfunden.
- Aufnahmen (Zweig `ton`): eigene Texte, gelesen von **Computerstimmen**, erzeugt mit der Gemini API von Google. Es spricht kein Mensch, und keine Stimme ahmt eine bestimmte Person nach. Die App sagt das unter Einstellungen, „Stimmen“.
- Kartendaten: [Natural Earth](https://www.naturalearthdata.com) (gemeinfrei), aufbereitet über [world-atlas](https://github.com/topojson/world-atlas).
- FSRS: Verfahren des Projekts [open-spaced-repetition](https://github.com/open-spaced-repetition); die Umsetzung hier ist eigenständig.
- Satzbank, Wörterbuch, Texte, Dialoge, Zeichnungen und Code dieser App: eigene Inhalte.

**Nutzung:** Für dieses Repository ist keine Lizenz vergeben. Ansehen und auf GitHub forken ist nach den Nutzungsbedingungen von GitHub erlaubt, jede weitere Nutzung braucht eine Zustimmung. Für die Inhalte Dritter gelten die oben genannten Lizenzen.
