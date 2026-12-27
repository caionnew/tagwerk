# Bildwerk: Dinge in 3D bauen, Umrisse und Licht an die App geben

Nur für Bilder, die räumlich sind (Regeln: docs/CONTENT.md, „Bild nur, wenn das Wort ein Bild ist“). Heraus kommt kein fertiges Bild, sondern `src/data/bildvorlagen.js`: Umrisse und ein grobes Lichtnetz. Farben, Punkte, Himmel, Mond und Bewegung macht weiter `src/data/bilder.js`.

    pip install bpy numpy opencv-python-headless          # Blender als Python-Modul, kein Konto, kein Bildmodell
    mkdir -p /tmp/bildwerk/mangata /tmp/bildwerk/merendar
    cd tools/bildwerk
    python3 -I mangata_szene.py 1920 48 && python3 mangata_vorlage.py       # rund eine Minute
    python3 -I merendar_szene.py && python3 merendar_vorlage.py
    python3 eintragen.py mangata merendar
    node ../bilder.js mangata,merendar 2.6                # ansehen

- `*_szene.py`: das Modell. Rechnet je Fläche eine Kennzahl und das Licht auf mattem Weiß.
- `*_vorlage.py`: welche Flächen als Umriss mitkommen und wie genau. `vorlage.py`: gemeinsame Teile.
