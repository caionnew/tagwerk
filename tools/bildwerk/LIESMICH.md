# Bildwerk: Vorlage in 3D, Druck in den Farben der App

Probe vom 27.12. (Mångata und Fika), noch nicht in der App. Regeln und Entscheidung: docs/CONTENT.md, „Bilder“.

    pip install bpy numpy opencv-python-headless      # Blender als Python-Modul, rechnet auf zwei Kernen in ein bis zwei Minuten
    mkdir -p /tmp/bildwerk && cd /tmp/bildwerk
    python3 -I <repo>/tools/bildwerk/mangata_szene.py 1920 48     # Flächen, Mondlicht, Fensterlicht, Spiegelung
    PYTHONPATH=<repo>/tools/bildwerk python3 <repo>/tools/bildwerk/mangata_druck.py

- `*_szene.py`: Szene in Blender. Gibt keine fertige Farbe aus, sondern je Fläche eine Kennzahl und das Licht auf mattem Weiß.
- `druck.py`: Raster wie `dots` in src/data/bilder.js. `*_druck.py`: welche Druckfarbe wohin, Schatten und Licht als Punkte.
- `auto.py`: derselbe Druck aus einem beliebigen Bild (Bildmodell, Foto). Rät die Flächen, `nur` hilft nach, wo zwei Farben sich ähneln.
- Platz in der App: Flächen als PNG mit Kennzahlen 3 KB, Licht 1 bis 2 KB. Das fertige Bild wären 40 bis 60 KB je Helligkeit.
