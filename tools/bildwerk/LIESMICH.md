# Bildwerk: Dinge in 3D bauen, Umrisse und Licht an die App geben

Nur für Bilder, die räumlich sind (Regeln: docs/CONTENT.md, „Bild nur, wenn das Wort ein Bild ist“). Heraus kommt kein fertiges Bild, sondern `src/data/bildvorlagen.js`: Umrisse und ein grobes Lichtnetz. Farben, Punkte, Himmel, Mond und Bewegung macht weiter `src/data/bilder.js`.

    pip install bpy numpy opencv-python-headless scikit-image          # Blender als Python-Modul, kein Konto
    mkdir -p /tmp/bildwerk/mangata /tmp/bildwerk/merendar /tmp/bildwerk/friolero
    cd tools/bildwerk
    python3 -I mangata_szene.py 1920 48 && python3 mangata_vorlage.py       # rund eine Minute
    python3 -I merendar_szene.py && python3 merendar_vorlage.py
    python3 -I friolero_szene.py 1920 64 88 && python3 friolero_vorlage.py   # knapp zwei Minuten
    python3 eintragen.py mangata merendar friolero        # immer alle nennen, die Datei wird neu geschrieben
    node ../bilder.js mangata,merendar,friolero 2.6                # ansehen

- `*_szene.py`: das Modell. Rechnet je Fläche eine Kennzahl und das Licht auf mattem Weiß.
- `*_vorlage.py`: welche Flächen als Umriss mitkommen und wie genau. `vorlage.py`: gemeinsame Teile.
- Körper aus Abstandsfunktionen (`kapsel`, `ell`, `weich` in `friolero_szene.py`): nur noch für den Schatten, den die Leute in den Sand werfen. Zu sehen sind sie nicht.

## Menschen aus einem Bildmodell

Prompt von hier, Bild vom Nutzer (Gemini-App). Beispiel: `friolero_figur.jpg`, `friolero_paar.jpg` und `friolero_figur.py`:

1. Nur die Figur bestellen, nicht die Szene. Einfarbiger heller Hintergrund, keine Schrift, quadratisch, ganze Figur im Bild.
2. Jede Fläche in einer eigenen, klar anderen Farbe verlangen (rote Jacke, cremefarbener Schal, blau-weißer Stoff), dann trennt sie die Farbe allein. Weißes auf hellem Grund (der Becher) braucht ein Vieleck von Hand; besser gleich eine andere Farbe bestellen.
3. Was die Hand tut, ausdrücklich sagen und frei stellen: „fingers through the handle, thumb resting on top, empty background around the hand“.
4. Weitere Figuren zum selben Bild im selben Chat bestellen („same render style, same camera as the previous image“), dann passen Stuhl und Blickwinkel.
5. Die Lichtrichtung kommt trotz Prompt oft falsch. In `paar()` steht, wie man sie dreht: eine Seite abdunkeln, auf der anderen einen Lichtsaum setzen.
6. `figur()` und `paar()` liefern Masken und Licht in der Größe der Szene. `K`, `KP` und `LAGE`, `LAGEP` setzen Größe und Lage. Ihr Schatten im Sand kommt weiter aus der 3D-Szene (dort unsichtbar gestellt).

Die Prompts zu friolero, erst sie, dann die beiden anderen:

> Realistic 3D render of one person sitting in a low folding beach chair, seen from directly behind, camera at seated eye level. The person wears a thick red down puffer jacket, a red knitted beanie with a cream pompom and a chunky cream scarf wrapped around the neck, one end hanging down over the back of the chair. The left arm is raised, elbow bent, the bare left hand holding a plain white coffee mug by its handle in a natural, relaxed, anatomically correct grip: fingers through the handle, thumb resting on top. The mug is upright and clearly separated from the head and body, with empty background around the hand and mug. The right arm rests on the armrest. The chair has blue and white striped fabric and a dark metal frame. Warm low sunlight from the front left, creating a soft rim light. Plain light gray background, no shadows on the background, no other objects, no text, no logo. Whole figure and chair in frame, square format.

> Same render style, same type of chair, same camera height and distance as the previous image, but two different people. A man and a woman sitting side by side in two low folding beach chairs, seen from directly behind, with a clear empty gap between the two chairs. It is a warm summer day for them. The man on the left has short dark brown hair and wears an olive green T-shirt, both bare forearms resting relaxed on the armrests. The woman on the right wears a wide straw hat with a dark band and a turquoise sundress with thin straps, shoulders bare. Her right arm is raised, elbow bent, the right hand holding a tall glass of orange iced tea with a straw in a natural, relaxed, anatomically correct grip: fingers wrapped around the glass, thumb on the near side. The glass is clearly separated from her head and body, with empty background around the hand and glass. Both chairs have blue and white striped fabric and dark metal frames. Warm low sunlight from the front right, creating a soft rim light. Plain light gray background, no shadows on the background, no other objects, no red clothing, no text, no logo. Both people and both chairs completely in frame, wide 3:2 format.
