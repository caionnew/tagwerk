#!/usr/bin/env python3
"""Aufnahmen der Alltagssprache gegenhören (seit 26.12.79): Klingt ein Wort wie ein anderes?

Der Abgleich beim Vertonen übersieht das: Das Modell von Google schreibt, was gemeint ist („postro“ ergab 100 % wiedererkannt).
Hier hören zwei freie Spracherkennungen jeden Satz einzeln, je dreimal (normal, 15 und 25 % langsamer), ohne Schlüssel und ohne Kosten.
Gezeigt wird, was in mindestens --ab von sechs Läufen fehlt. Das ist ein Verdacht, kein Urteil: Zusammengezogenes (lo has = los has) ist
normal. Fällt ein ganzes Wort auf ein anderes, dieselbe Stelle in der anderen Fassung vergleichen und in TAL_AUS (part_tal.js) eintragen.
Schwedisch: nur ein Anhalt, die Modelle verstehen schnelles Schwedisch schlecht.

Einrichten (gut 1 GB, je Archiv ein eigener leerer Ordner):
  pip install sherpa-onnx soundfile numpy
  https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2
  https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8.tar.bz2
Ton holen: git fetch origin ton && mkdir ../ton && git archive FETCH_HEAD | tar -x -C ../ton
Aufruf: python3 tools/gegenhoeren.py ../ton <Ordner mit beiden Modellen> es:tal-2 es:tald-2 [--ab 5]
"""
import argparse, collections, json, pathlib, re, subprocess, tempfile
import numpy as np, soundfile as sf, sherpa_onnx

ROOT = pathlib.Path(__file__).resolve().parent.parent
RATE = 24000
JS = '''const a = require(process.argv[1]).loadApp(), A = a.get('ALLTAG'), P = a.get('talParse');
console.log(JSON.stringify(Object.fromEntries(Object.keys(A).map(l => [l, A[l].map(p => p.map(x => { const y = P(x[0], l); return [y.target, [...y.say]]; }))]))));'''
words = lambda s: re.findall(r'\w+', s.lower())


def pcm(file, tempo=1):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(file), '-af', f'atempo={tempo}', '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return np.frombuffer(out, dtype=np.float32)


def models(folder, lang):
    one = lambda name: str(next(pathlib.Path(folder).rglob(name)))
    pk = pathlib.Path(one('joiner.int8.onnx')).parent
    return [sherpa_onnx.OfflineRecognizer.from_whisper(encoder=one('small-encoder.int8.onnx'), decoder=one('small-decoder.int8.onnx'), tokens=one('small-tokens.txt'), language=lang, task='transcribe', num_threads=2),
            sherpa_onnx.OfflineRecognizer.from_transducer(encoder=str(pk / 'encoder.int8.onnx'), decoder=str(pk / 'decoder.int8.onnx'), joiner=str(pk / 'joiner.int8.onnx'), tokens=str(pk / 'tokens.txt'), model_type='nemo_transducer', num_threads=2)]


def hear(model, x):
    s = model.create_stream(); s.accept_waveform(RATE, x); model.decode_stream(s)
    return s.result.text.strip()


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ton'); ap.add_argument('modelle'); ap.add_argument('stueck', nargs='+'); ap.add_argument('--ab', type=int, default=5)
    o = ap.parse_args(); ton = pathlib.Path(o.ton); index = json.loads((ton / 'index.json').read_text('utf8'))['texte']
    text = json.loads(subprocess.run(['node', '-e', JS, str(ROOT / 'tests/helpers/load.js')], check=True, capture_output=True, text=True).stdout); ready = {}
    for key in o.stueck:
        lang, pack = re.fullmatch(r'(sv|es):tald?-(\d+)', key).groups(); e = index[key]; ready[lang] = ready.get(lang) or models(o.modelle, lang)
        print(f'{key} ({e["f"]})'); full = pcm(ton / e['f']); found = 0
        for k, (target, say) in enumerate(text[lang][int(pack) - 1]):
            cut = full[int(e['t'][k] * RATE):int(e['t'][k + 1] * RATE)]; x = np.concatenate([np.zeros(RATE // 4, np.float32), cut, np.zeros(RATE // 2, np.float32)]); heard = []
            with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
                sf.write(tmp.name, x, RATE)
                for tempo in (1, 0.85, 0.75):
                    y = x if tempo == 1 else pcm(tmp.name, tempo); heard += [hear(m, y) for m in ready[lang]]
            say = dict(say); miss = collections.Counter(w for h in heard for w in set(words(target)) if not {w, say.get(w, w)} & set(words(h))); bad = {w: n for w, n in miss.items() if n >= o.ab}
            if bad:
                found += 1; print(f'  {k}  {target}  fehlt: {", ".join(f"{w} {n}/6" for w, n in bad.items())}'); [print(f'       {n}x {h}') for h, n in collections.Counter(heard).most_common()]
        print(f'  {found} von {len(text[lang][int(pack) - 1])} Sätzen auffällig')


if __name__ == '__main__':
    main()
