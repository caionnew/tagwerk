# Postkarten: Plan der Geschichten

> **Achtung, enthält die ganze Handlung.** Nur zum Weiterschreiben gedacht. Wer die Karten in der App erleben will, liest hier nicht weiter.

Mechanik und Datenformat: `src/js/part_post.js` (Kopfkommentar) und `src/data/post.js` (Kopfkommentar), Überblick in [ARCHITECTURE.md](ARCHITECTURE.md#postkarten).

## Regeln für jede Karte

- **50 bis 70 Wörter** je Zusammensetzung (fester Teil plus jede Jahreszeit-Fassung), B1/B2, idiomatisch, Fakten geprüft. Der Test zählt.
- **Jahreszeit als Scharnier**, nicht als Wettersatz: Die Fassung erklärt aus der Jahreszeit heraus, wie es zu einer Lage kommt (warum man sich trifft, wo man sitzt, was man sieht), alle Fassungen laufen auf dieselbe Lage zu, der feste Teil knüpft daran an. Jede Fassung stimmt für ihren ganzen Zeitraum (Mitternachtssonne nur Juni/Juli, Eis auf dem Siljan nicht im Mai). Fassungen in den festen Teil zu schreiben, wenn sie in allen Zeiträumen gleich wären, spart Text.
- **Keine Dauer, die mit der echten Zeit kollidiert:** Zwischen zwei Karten liegen im Mittel 45 Tagwerke, manchmal Monate. Erzählzeit ist frei („seit Barcelona“ geht, „nach drei Wochen“ nicht).
- **Keine Übersetzung der Karte** (jedes Wort lässt sich antippen; seit 24.135.1 per Test, und die erste Bedeutung im Wörterbuch ist die, die die Karte meint: cubierta = Deck, levante = Ostwind, vinden = Dachboden). Nur der **Satz zum Mitnehmen** aus dem festen Teil hat eine, mit Lernwert (Wendung, Konjunktiv, Satzbau), natürlich übersetzt.
- **Bild:** gemeinfrei auf Commons (Maler in Schweden bis 1955, in Spanien bis 1945 gestorben, siehe Kopf von post.js), Dateiname exakt geprüft, MD5-Präfix per Test. Das Bild ist eine gekaufte Karte; der Text behauptet nie, es zeige das Heute.
- **Gewicht w** je Etappe: Entfernung plus erzählter Grund (Aufenthalt, Wetter, Suche). Über die ganze Geschichte im Mittel etwa 1, lange Etappen dorthin, wo Spannung trägt (nach einem offenen Ende).
- **Festkarten:** nur vom Fest und vom Tag, kein Ort, nichts aus der Handlung, nichts, was die Absenderin über den Empfänger weiß. Personen, die von Anfang an da sind (Mormor, Tomás), dürfen vorkommen.
- **Aufnahme:** Neue Karten brauchen in `tools/regie.js` keinen Eintrag, jede Absenderin behält ihre Stimme (`POSTKARTEN`). Nach dem Veröffentlichen einmal „Vertonen“ → „Nur Postkarten“. Vorgelesen wird der Text samt Unterschrift. Orte und Wörter der Karten stehen nie in Berichten oder Meldungen.
- **Lieferung in Kapiteln:** Kapitel 1 seit 24.115.0, Kapitel 2 seit 24.118.0. Ein neues Kapitel muss da sein, bevor jemand bei täglichem Üben das Ende des vorigen erreicht. Simuliert mit den Gewichten (Tagwerke nach dem Beginn bis zur letzten Karte): Kapitel 1 Median etwa 250, 1 % nach 90; Kapitel 2 Median etwa 650, 5 % nach 390, 1 % nach 320. Kapitel 3 also bis Herbst 2027.
- **Keine Zeitangabe relativ zur vorigen Karte** („gestern“, „der Nachbar von gestern“): Dazwischen liegen für den Leser Wochen. Innerhalb einer Karte geht „gestern“.

## Schwedisch: Elin, „Nio vykort“

**Figuren.** Elin, um die 30, Musiklehrerin aus Göteborg, lernt Deutsch und ist deine Tandempartnerin (darum schreibt sie dir, einfach und auf Schwedisch). Mormor Birgit, 86, Majorna, schlagfertig, verschlossen, 1965 jobbte sie im Sommer an einer Tanzbahn. Elins Mutter Karin, geboren im März 1966. Morfar Sven (gestorben 2010), heiratete Birgit im Dezember 1965. A. = Axel „Acke“ Lind, Jahrgang 1942, Saxofonist der erfundenen Tanzband Kometerna (1963–66). Bengt Nyström, Schlagzeuger, 85, lebt in Umeå.

**Kern.** Neun Karten von A. aus dem Sommer und Herbst 1965, Tourneestationen, die letzte aus Kiruna. Birgit hat ihm geschrieben; ihre Briefe kamen ungeöffnet zurück („Adressaten okänd“). Birgits Mutter fing Ackes Briefe ab und schrieb ihm, Birgit sei verlobt; Acke zog darauf aus dem Pensionat aus, ohne neue Adresse, darum kamen Birgits Briefe als „Adressaten okänd“ zurück (das erzählt Acke selbst in Kapitel 3). Birgit war schwanger, heiratete Sven, der es wusste und Karin wie seine Tochter liebte. Acke blieb im Norden. Karin ist Ackes Tochter.

**Kapitel 1 (Karten 1–8, seit 24.115.0):** Göteborg (Schuhkarton, Elin folgt den Karten) → Arvika (Plakat: Kometerna) → Örebro (Anzeige: Acke Lind, Saxofon; Birgit antwortet nicht) → Falun (Single, B-Seite „Birgit“) → Mora (Birgit am Telefon: „Han skulle komma tillbaka i september.“) → Östersund (Bandfoto mit Namen, Spur zu Bengt) → Umeå (Bengt: Acke blieb in Kiruna, schrieb jede Woche, bekam nie Antwort) → Luleå (Karin findet Birgits zurückgekommene Briefe; nächster Halt Kiruna).

**Kapitel 2 (Karten 9–17, seit 24.118.0):**
9. Kiruna: Das Pensionat auf Birgits Kuverts ist abgerissen (Stadtumzug wegen der Grube), ein Nachbar zeigt die leere Tomte. w 1,4.
10. Kiruna: Harry, 40 Jahre in der Grube: „Han som spelade sax i matsalen!“ Im Oktober kam ein Brief aus Göteborg, „inte från flickan“; danach spielte Acke nie mehr. Bild: Zorns Spielmann. w 0,6.
11. Abisko: Elin allein am Torneträsk, Zweifel. Birgit ruft an: „Jag stod på perrongen varje söndag i september. Han kom aldrig.“ – „Fortsätt, Elin.“ w 0,8.
12. Jokkmokk: Acke heiratete eine Lehrerin von hier. Im Café: „Acke Lind var min pappa. Jag heter Lena.“ (var, nicht är: Elin glaubt ihn tot.) w 1,2.
13. Jokkmokk: Lena zeigt einen frankierten, nie abgeschickten Brief an Birgit, Januar 1966: „Jag har hört att du gifte dig i december …“ Lena gibt ihn Elin, er ist ja an Birgit. w 0,5.
14. Luleå, Warten auf den Nachtzug: Elin rechnet (Hochzeit Dezember 1965, Karin März 1966, der Sommer davor) und sagt es niemandem, nur dir. w 1,0.
15. Göteborg: Elin legt Birgit den Brief hin. „Det var min mamma. Hon tog hand om posten.“ Ackes Briefe verschwanden, die Mutter schrieb ihm, Birgit sei verlobt; Sven wusste alles und heiratete sie trotzdem. w 1,6.
16. Göteborg: Karin erfährt es von beiden, weint, wird wütend, geht. Sie geht nicht ans Telefon, Birgit schweigt am Fenster. w 1,2.
17. Göteborg: Lena ruft an. Sie hatte zwölf Jahre nicht mit ihrem Vater gesprochen, jetzt schon: „Pappa lever, Elin. Han bor på Gotland nu. Han vill träffa dig.“ Bild: Visby, 1889. w 0,8.

**Kapitel 3 (Karten 18–25), geplant:** Stockholm (Nalen, Plattenarchiv, Ackes spätere Aufnahmen) → Fähre → Visby: Elin findet Acke, über achtzig (kein genaues Alter: die Karte kann Jahre später kommen), er spielt Saxofon in einem Café; er hat Birgits Foto behalten, wusste nichts von Karin → Treffen Karin und Acke → Birgit und Acke telefonieren → Göteborg: Acke kommt, spielt „Birgit“ auf einer alten Tanzbahn, Birgit tanzt → letzte Karte (end): Elin dankt dir fürs Lesen, ein Satz auf Deutsch mit einem kleinen Fehler.

## Spanisch: Marta, „La Esperanza“

**Figuren.** Marta Ferrer, 31, Skipperin aus Valencia (El Grao), arbeitslos, seit ihre Charterfirma zugemacht hat. Tomás Arregui, 76, aus Pasaia, wortkarg, kennt jeden Leuchtturm am Rhythmus. Klaus Becker (gestorben 1979), Segler aus Deutschland; seine Adresse von damals ist deine. Anke Becker, Klaus’ Tochter, geboren 1979 nach seinem Tod, segelt das weiße Boot unter deutscher Flagge. Pepe, alter Bootsbauer im Grao. Martas Großvater Vicent, Fischer aus Valencia.

**Kern.** Klaus und Tomás segelten die Esperanza in den Siebzigern; Klaus wollte von jedem Hafen eine Karte („Schick mir eine Karte!“). 1979 planten sie die Küstenfahrt Barcelona–Pasaia. Vor dem Cabo de Gata ging ein Fischer über Bord, Klaus sprang hinterher, rettete ihn und ertrank. Tomás hatte bei Sturm weitersegeln wollen und gibt sich die Schuld. Der Fischer war Martas Großvater Vicent. Der Auftraggeber ist eine Stiftung, hinter der Tomás steht: Er ist herzkrank, will die Fahrt von 1979 zu Ende bringen und das Boot an jemanden geben, der es segelt; er hat Marta gewählt, weil sie Vicents Enkelin ist. Die Karten an Klaus’ alte Adresse sind sein Versprechen.

**Kapitel 1 (Karten 1–8, seit 24.115.0):** Barcelona (Vertrag, Karte aus jedem Hafen an deine Adresse, Tomás) → Tarragona (erste Nacht, Leuchttürme, Umschlag für Tomás) → Peñíscola (festgehalten, Logbuch mit „T.“ und „K.“) → Valencia (Pepe: „la Esperanza de Klaus y Tomás … lo del 79“) → Jávea (weißes Boot mit deutscher Flagge folgt) → Cartagena (Tomás kauft weiße Nelken) → Almería (Nelken vor dem Cabo de Gata: „Aquí murió Klaus … Fue culpa mía.“) → Málaga (Klaus’ Adresse im Logbuch ist deine).

**Kapitel 2 (Karten 9–17, seit 24.118.0):**
9. Málaga: Marta zeigt Tomás die Adresse im Logbuch. „Klaus quería postales.“ Sie weiß nicht mehr, ob sie dir schreibt oder Klaus. w 0,6.
10. Tarifa: Levante, kein Durchkommen. Das weiße Boot macht nebenan fest: „Ich bin Anke Becker. Klaus era mi padre.“ w 1,8 (lange Etappe).
11. Tarifa: Anke kam nach Klaus’ Tod zur Welt, sucht seit Jahren sein Boot; Pepe rief sie an, als er die Esperanza sah. Ihre Mutter gab Tomás die Schuld, Tomás sich selbst. Anke traut sich nicht, ihn anzusprechen. w 0,5.
12. Cádiz: Tomás bricht in der Bucht zusammen (Herz), Anke hilft in den Hafen. Im Umschlag aus Tarragona: Brief der Stiftung, gezeichnet „Tomás Arregui, presidente“. „Ya sé quién paga todo esto. Es él.“ w 1,0.
13. Cádiz, Krankenhaus: die Nacht von 1979. Sturm, Klaus wollte warten, Tomás weiter; vor dem Cabo de Gata ein Fischer im Wasser, Klaus sprang hinterher. „Se llamaba Vicent. Era de Valencia. Como tú.“ Bild: Sorolla, ¡Aún dicen que el pescado es caro! w 0,8.
14. Cádiz: Marta ruft die Mutter an: Der Großvater wurde 1979 vor dem Cabo de Gata von einem Deutschen gerettet, der ertrank. „No fue casualidad.“ w 0,7.
15. Huelva: Tomás nimmt die Entlassung auf eigene Verantwortung („Si me muero, que sea en el mar“), Anke kommt an Bord, ihr Boot bleibt. Palos, Kolumbus 1492. w 1,0.
16. Auf See vor Portugal (Poststempel Baiona): Wachen zu dritt; Tomás bringt Anke die Leuchtfeuer bei, wie Marta. Das erste Mal, dass sie miteinander reden. w 2,2.
17. Baiona (Pinta 1493): Tomás und Anke gehen allein zur Burg Monterreal, kommen schweigend zurück, sie mit roten Augen, er an ihrem Arm. „Hay noticias que tardan mucho en llegar.“ w 0,6.

**Kapitel 3 (Karten 18–25), geplant:** A Coruña (Herkulesturm) → Gijón → Santander → Bilbao (Tomás schwächer, Marta führt das Boot) → Pasaia: Ankunft, die Stiftung übergibt Marta die Esperanza, Anke bekommt das Logbuch → letzte Karte (end): „La última postal. Klaus la esperaba desde 1979.“ Dank an dich, der du die Karten all die Zeit bekommen hast.

## Festkarten

Schweden: Lucia (13.12.), Heiligabend, Walpurgis (30.4.), Mittsommer (Freitag zwischen 19. und 25.6.). Spanien: Silvester, Dreikönig, Aschermittwoch (Begräbnis der Sardine, Ostern −46), Gründonnerstag (Ostern −3). Später denkbar: Sankt Martin oder Kräftskiva (nicht an einem festen Tag, darum nicht), San Juan (nicht überall gefeiert), weitere Fassungen je Fest für spätere Jahre.
