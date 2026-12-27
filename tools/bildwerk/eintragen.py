# Schreibt die Vorlagen aller Szenen nach src/data/bildvorlagen.js:  python3 eintragen.py mangata merendar
import json,sys,os
Z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../src/data/bildvorlagen.js')
o="""/* Vorlagen aus 3D-Szenen und erzeugten Bildern für die Bilder zu Land & Leute, erzeugt mit tools/bildwerk, nicht von Hand ändern (seit 26.12.61).
   f: Umrisse als Pfade in Vierteln der Bildeinheit; t: Licht als Netz alle zwei Einheiten, 0 bis 9, lange Folgen gekürzt (b = 1, 26er-Zahl).
   Farbe und Raster kommen erst beim Drucken dazu (data/bilder.js, bNetz). Mit „zug“: ein ganzes erzeugtes Bild, t sind dann die Punkte je Farbe (bDruck). */
const BILD_VORLAGE = {
"""
T=[]
for a in sys.argv[1:]:
    n=a; v=json.load(open(f'/tmp/bildwerk/{a}/vorlage.json')); T.append(f"  {n}:{{\n    f:{{ "+',\n      '.join(f"{k}:'{q}'" for k,q in v['f'].items())+" },\n    t:{ "+', '.join(f"{k}:'{q}'" for k,q in v['t'].items())+" }\n  }")
s=o+',\n'.join(T)+"\n};\n"; open(Z,'w').write(s); print(len(s),'Zeichen')
