# Bildwerk: Dinge in 3D bauen, Umrisse und Licht an die App geben

Nur für Bilder, die räumlich sind (Regeln: docs/CONTENT.md, „Bild nur, wenn das Wort ein Bild ist“). Heraus kommt kein fertiges Bild, sondern `src/data/bildvorlagen.js`: Umrisse und ein grobes Lichtnetz. Farben, Punkte, Himmel, Mond und Bewegung macht weiter `src/data/bilder.js`.

    pip install bpy numpy opencv-python-headless scikit-image          # Blender als Python-Modul, kein Konto
    mkdir -p /tmp/bildwerk/mangata /tmp/bildwerk/merendar /tmp/bildwerk/friolero /tmp/bildwerk/sobremesa /tmp/bildwerk/madrugar
    cd tools/bildwerk
    python3 -I mangata_szene.py 1920 48 && python3 mangata_vorlage.py       # rund eine Minute
    python3 merendar_bild.py && python3 madrugar_bild.py             # ganze erzeugte Bilder, wenige Sekunden
    python3 -I friolero_szene.py 1920 64 88 && python3 friolero_vorlage.py   # knapp zwei Minuten
    python3 -I sobremesa_szene.py 1920 64 && python3 sobremesa_vorlage.py    # rund drei Minuten
    python3 eintragen.py mangata merendar friolero sobremesa madrugar        # immer alle nennen, die Datei wird neu geschrieben
    node ../bilder.js mangata,merendar,friolero,sobremesa,madrugar 2.6                # ansehen

- `*_szene.py`: das Modell. Rechnet je Fläche eine Kennzahl und das Licht auf mattem Weiß.
- `*_vorlage.py`: welche Flächen als Umriss mitkommen und wie genau. `vorlage.py`: gemeinsame Teile.
- Körper aus Abstandsfunktionen (`kapsel`, `ell`, `weich` in `friolero_szene.py`): nur noch für den Schatten, den die Leute in den Sand werfen. Zu sehen sind sie nicht.

## Ein ganzes Bild aus einem Bildmodell

`ganz.py` zerlegt ein erzeugtes Bild in Druckfarben, Punkte und Umrisslinien, `bDruck` in `src/data/bilder.js` druckt sie. Beispiel: `merendar_bild.py` mit `merendar_bild.jpg`. Regeln für den Prompt: docs/CONTENT.md.

1. Himmel abtrennen: Punkte in den Himmel setzen (`saat`), auch zwischen Beine und Henkel. Gefüllt wird bis zur Umrisslinie; dunkle Dinge vor dunklem Himmel brauchen ein Vieleck (`fest`). Mond, Sterne, Sonne und Dampf fallen weg und kommen in `bilder.js` neu.
2. `licht` stellt nach, was nicht stimmt: Das Brot läuft nach rechts in den Abend, Mondlicht liegt am Rand, Haut wird fast glatt.
3. Farben, die im Druck schmutzig aussehen, stehen nicht in `PAAR` oder werden mit `ohne` und `nicht` ausgeschlossen (grüne und rote Sprenkel).
4. Feine Züge wie Augen setzt man in `linien` von Hand.
5. Größe: rund 60 KB je Bild, davon gut zwei Drittel Umrisse. `eps` macht sie gröber und kleiner.

Der Prompt zu merendar (dreimal gelaufen, das dritte ist es):

> Wide illustration, 16:9, about the Spanish word "merendar": the afternoon snack that carries children from a late lunch to an even later dinner. The idea: a giant sandwich is the bridge between the two, and children cross it. Find the strongest picture for this yourself: viewpoint, place, light, what the children are doing. It should be witty at first glance.
>
> Important, because it will be shown very small, about 6 cm wide on a phone, and printed in few flat colours with coarse dots: Two or three children, no more. Each child is about one third of the picture height, with a clear, readable pose. They do not overlap each other. The children stand out against a plain, calm background: dark against light or light against dark. Lunch and dinner are each shown by one single large, simple object or place, not by many small things. At most five things in the whole picture. The background consists of two or three large calm shapes, without small details. Nothing important near the edges or in the bottom sixth of the picture.
>
> Style: hand-painted poster, large clear shapes with dark outlines, few strong colours (night blue, warm red, orange, golden yellow, cream), strong light and shadow, natural bodies and movement. The painting fills the whole picture right to the edges, without any painted border or paper margin. No text, no numbers, no clocks, no logos, no halftone dots, no grain.

Der Prompt zu madrugar (zweimal gelaufen, das zweite ist es); Vorgaben zur Größe und Stil wie oben, dazu: eine Person und ein Hahn, jeder mindestens ein Drittel der Höhe, der Hahn erkennbar im Tiefschlaf, eine einzige warme Lichtquelle, sonst Nachtblau:

> Wide illustration, 16:9, about the Spanish word "madrugar": getting up very early, before everyone else. The idea: someone is up so early that even the rooster is still asleep. Find your own scene for this: who the person is, where they are, what they are about to do, how they get past the rooster, the viewpoint. Surprise me and avoid the most obvious solution. It should be funny at first glance, with charm rather than slapstick.

Hier fiel der ganze Hintergrund weg (`saat` auch in Hügel, Boden und Scheune); Nacht, Dorf und Licht kommen aus `bilder.js`. Das Licht liegt zwischen `grund` und `davor`, damit es flackern kann. Ist die Figur zu hoch für 2:1, `schnitt` breiter nehmen als das Bild (1500 statt 1344).

## Menschen aus einem Bildmodell

Prompt von hier, Bild vom Nutzer (Gemini-App). Beispiel: `friolero_figur.jpg`, `friolero_paar.jpg` und `friolero_figur.py`, `sobremesa_*.jpg` und `sobremesa_figur.py`; gemeinsame Handgriffe in `ausschnitt.py`:

1. Nur die Figur bestellen, nicht die Szene. Einfarbiger heller Hintergrund, keine Schrift, quadratisch, ganze Figur im Bild.
2. Jede Fläche in einer eigenen, klar anderen Farbe verlangen (rote Jacke, cremefarbener Schal, blau-weißer Stoff), dann trennt sie die Farbe allein. Weißes auf hellem Grund (der Becher) braucht ein Vieleck von Hand; besser gleich eine andere Farbe bestellen.
3. Was die Hand tut, ausdrücklich sagen und frei stellen: „fingers through the handle, thumb resting on top, empty background around the hand“.
4. Weitere Figuren zum selben Bild im selben Chat bestellen („same render style, same camera as the previous image“), dann passen Stuhl und Blickwinkel.
5. Die Lichtrichtung kommt trotz Prompt oft falsch. In `paar()` steht, wie man sie dreht: eine Seite abdunkeln, auf der anderen einen Lichtsaum setzen.
6. Das Bildmodell liefert manchmal einen Raum statt des einfarbigen Grunds. `freistellen()` trennt trotzdem sauber, wenn `sicher` und `nie` ein paar Rechtecke bekommen.
7. Erst die Bilder, dann die Szene: Kamerahöhe und Maßstab der 3D-Szene richten sich nach den Figuren (Pixel je Meter an Tisch oder Körpergröße ablesen; `sobremesa_szene.py`).
8. `figur()` und `paar()` liefern Masken und Licht in der Größe der Szene. `K`, `KP` und `LAGE`, `LAGEP` setzen Größe und Lage. Ihr Schatten im Sand kommt weiter aus der 3D-Szene (dort unsichtbar gestellt).

Die Prompts zu friolero, erst sie, dann die beiden anderen:

> Realistic 3D render of one person sitting in a low folding beach chair, seen from directly behind, camera at seated eye level. The person wears a thick red down puffer jacket, a red knitted beanie with a cream pompom and a chunky cream scarf wrapped around the neck, one end hanging down over the back of the chair. The left arm is raised, elbow bent, the bare left hand holding a plain white coffee mug by its handle in a natural, relaxed, anatomically correct grip: fingers through the handle, thumb resting on top. The mug is upright and clearly separated from the head and body, with empty background around the hand and mug. The right arm rests on the armrest. The chair has blue and white striped fabric and a dark metal frame. Warm low sunlight from the front left, creating a soft rim light. Plain light gray background, no shadows on the background, no other objects, no text, no logo. Whole figure and chair in frame, square format.

> Same render style, same type of chair, same camera height and distance as the previous image, but two different people. A man and a woman sitting side by side in two low folding beach chairs, seen from directly behind, with a clear empty gap between the two chairs. It is a warm summer day for them. The man on the left has short dark brown hair and wears an olive green T-shirt, both bare forearms resting relaxed on the armrests. The woman on the right wears a wide straw hat with a dark band and a turquoise sundress with thin straps, shoulders bare. Her right arm is raised, elbow bent, the right hand holding a tall glass of orange iced tea with a straw in a natural, relaxed, anatomically correct grip: fingers wrapped around the glass, thumb on the near side. The glass is clearly separated from her head and body, with empty background around the hand and glass. Both chairs have blue and white striped fabric and dark metal frames. Warm low sunlight from the front right, creating a soft rim light. Plain light gray background, no shadows on the background, no other objects, no red clothing, no text, no logo. Both people and both chairs completely in frame, wide 3:2 format.

Die Prompts zu sobremesa, erst der Tisch, dann der Kellner:

> Realistic 3D render of four friends sitting around a small square restaurant table late in the evening, long after the meal, deep in lively conversation. Camera straight on at seated eye level, whole group in frame. One older man sits at the left end of the table in profile facing right, leaning in and gesturing with one open hand. One older woman sits at the right end in profile facing left, elbow on the table, chin resting on her hand, listening. Behind the table, facing the camera, a young woman laughs and leans back slightly, and a young man leans forward with both forearms on the table. Natural, relaxed, anatomically correct hands, clearly visible, not overlapping other hands. Clothing in plain solid colors: older man navy blue shirt, older woman burgundy blouse, young woman orange top, young man olive green shirt. The table has a plain mustard yellow tablecloth hanging down at the sides, with only a few empty coffee cups and small glasses on it. Simple dark wooden bistro chairs. Warm light from a single lamp directly above the table, not visible in the picture, faces and tabletop lit from above, legs and floor in shadow. Plain light gray background, no other furniture, no other people, no text, no logo. Complete chairs and feet in frame, wide 3:2 format.

> Same render style, same camera height and distance as the previous image, but only one person: a middle-aged waiter standing alone, waiting patiently to close up. He leans on an upright broom, both hands resting one on top of the other on the end of the broom handle, weight on one leg, the other foot crossed in front. Three-quarter view turned to the left, head tilted slightly, looking to the left. He wears a pale yellow shirt with rolled-up sleeves, a long dark navy apron down to the knees, dark trousers and black shoes. Wooden broom handle, bristles on the floor. Natural, relaxed, anatomically correct hands, with empty background around the hands and the broom handle. Warm light from the upper left. Plain light gray background, no other objects, no text, no logo. Whole figure from head to shoes and the whole broom in frame, vertical 2:3 format.
