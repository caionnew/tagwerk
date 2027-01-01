#!/usr/bin/env python3
"""Hörprobe für „Genau hinhören“ (seit 27.1.8): Ist in beiden Aufnahmen eines Satzpaars zu hören, welcher Satz es ist?

Ein freies Modell (Whisper large-v3-turbo) schreibt nicht auf, was es hört, sondern bewertet beide Sätze eines Paars gegen den Ton:
  u = ln P(Satz A | Ton) − ln P(Satz B | Ton)
Ein Paar besteht, wenn u beim Ton von A um mindestens MIN größer ist als beim Ton von B und beide Töne überhaupt zu dem Paar passen (FIT).
Der Unterschied zweier Töne, nicht das Vorzeichen: So hebt sich heraus, welcher Satz dem Modell ohnehin geläufiger ist.
Gemessen an allen Paaren mit fünf freien Stimmen in zwei Tempi (docs/BEFUNDE.md): erkannt 96 % (sv) und 83 % (es); sagt eine Stimme
zweimal denselben Satz, kommt das Paar in 3 bis 4 % der Fälle trotzdem durch.

  pip install onnxruntime numpy; ffmpeg; Modell (564 MB) auspacken von
  https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-turbo.tar.bz2
  python3 tools/hoerprobe.py ton <Ordner des Modells> [--alle]          prüft neue Satzpaare, schreibt ok in index.json und den Bericht
  python3 tools/hoerprobe.py ton <Ordner> --frage es:tal-2 6 "Le he echado demasiada sal." "Le echo demasiada sal."   eine einzelne Stelle
"""
import argparse, base64, json, pathlib, re, subprocess
import numpy as np, onnxruntime as ort

ROOT, RATE, PAD, MIN, FIT = pathlib.Path(__file__).resolve().parent.parent, 16000, 10, 5, -18
JS = '''const a = require(process.argv[1]).loadApp(), J = x => JSON.parse(a.run('JSON.stringify(' + x + ')')), out = {};
for (const l of ['sv', 'es']) for (let v = 1; v <= J('PAR_V'); v++) for (let g = 0; g * J('PAR_G') < J(`PAIRS.${l}.length`); g++) { const s = J(`parSents('${l}', ${g})`);
  out[J(`parKey('${l}', ${v}, ${g})`)] = { h:J(`hash(parSents('${l}', ${g}).join('\\\\n'))`), paare:Array.from({ length:J(`parSize('${l}', ${g})`) }, (_, n) => [0, 1].map(side => { const k = J(`parPos('${l}', ${g} * PAR_G + ${n}, ${side})`); return [k, s[k]]; })) }; }
console.log(JSON.stringify(out));'''


def mel_filters(n):
    """Die Mel-Filter von Whisper (Slaney), ohne weitere Pakete"""
    f = np.linspace(0, RATE / 2, 201)
    to = lambda h: h / (200 / 3) if h < 1000 else 15 + np.log(h / 1000) / (np.log(6.4) / 27)
    back = lambda m: np.where(m >= 15, 1000 * np.exp((np.log(6.4) / 27) * (m - 15)), m * 200 / 3)
    p = back(np.linspace(to(0), to(RATE / 2), n + 2)); d = np.diff(p); ramp = p[:, None] - f[None]
    return (np.maximum(0, np.minimum(-ramp[:-2] / d[:-1, None], ramp[2:] / d[1:, None])) * (2 / (p[2:] - p[:-2]))[:, None]).astype(np.float32)


class Whisper:
    def __init__(self, folder):
        one = lambda end: str(next(pathlib.Path(folder).rglob('*' + end))); load = lambda end: ort.InferenceSession(one(end), providers=['CPUExecutionProvider'])
        self.enc, self.dec = load('encoder.int8.onnx'), load('decoder.int8.onnx'); m = self.enc.get_modelmeta().custom_metadata_map
        num = lambda k: int(m[k]); self.eot, self.head, self.task = num('eot'), num('sot'), [num('transcribe'), num('no_timestamps')]
        self.lang = dict(zip(m['all_language_codes'].split(','), map(int, m['all_language_tokens'].split(','))))
        self.empty = np.zeros((num('n_text_layer'), 1, num('n_text_ctx'), num('n_text_state')), np.float32); self.filters, self.window = mel_filters(num('n_mels')), np.hanning(401)[:-1].astype(np.float32)
        self.rank = {}
        for line in open(one('tokens.txt'), encoding='utf8'):
            x = line.split()
            if len(x) == 2 and int(x[1]) < self.eot: self.rank[base64.b64decode(x[0])] = int(x[1])

    def tokens(self, text):
        """Byte-Paare zusammenfassen wie beim Training: immer das häufigste Paar zuerst"""
        out = []
        for word in re.findall(r' ?[^\W\d_]+| ?\d+| ?[^\s\w]+', ' ' + text):
            p = [bytes([b]) for b in word.encode()]
            while len(p) > 1:
                best = min(range(len(p) - 1), key=lambda i: self.rank.get(p[i] + p[i + 1], 1 << 30))
                if p[best] + p[best + 1] not in self.rank: break
                p[best:best + 2] = [p[best] + p[best + 1]]
            out += [self.rank[x] for x in p]
        return out

    def hear(self, x):
        # Zehn Sekunden Stille dahinter: Kürzere Eingaben kennt das Modell nicht, dann hört es Gespenster
        x = np.pad(np.concatenate([x, np.zeros(PAD * RATE, np.float32)]), 200, mode='reflect'); n = (len(x) - 400) // 320 * 2
        power = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x, 400)[::160][:n] * self.window, axis=1)) ** 2
        mel = np.log10(np.maximum(self.filters @ power.T, 1e-10)); return self.enc.run(None, {'mel': ((np.maximum(mel, mel.max() - 8) + 4) / 4)[None].astype(np.float32)})

    def fit(self, heard, lang, text):
        """ln P(Text | Ton)"""
        pre, t = [self.head, self.lang[lang], *self.task], self.tokens(text) + [self.eot]
        y = self.dec.run(['logits'], {'tokens': np.array([pre + t[:-1]], np.int64), 'in_n_layer_self_k_cache': self.empty, 'in_n_layer_self_v_cache': self.empty,
                                      'n_layer_cross_k': heard[0], 'n_layer_cross_v': heard[1], 'offset': np.zeros(1, np.int64)})[0][0][len(pre) - 1:].astype(np.float64)
        y -= y.max(1, keepdims=True); return float(sum(y[i, k] - np.log(np.exp(y[i]).sum()) for i, k in enumerate(t)))


def pcm(file):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(file), '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-'], check=True, capture_output=True).stdout, np.float32)


def passes(a, b):
    """a, b: je Ton (ln P(Satz A), ln P(Satz B)); a ist der Ton von A"""
    return (a[0] - a[1]) - (b[0] - b[1]) >= MIN and max(a) >= FIT and max(b) >= FIT


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ton'); ap.add_argument('modell'); ap.add_argument('--alle', action='store_true'); ap.add_argument('--frage', nargs='+', metavar='X')
    o = ap.parse_args(); ton = pathlib.Path(o.ton); file = ton / 'index.json'; index = json.loads(file.read_text('utf8')); texte = index['texte']
    cut = lambda e, k, x: x[int(e['t'][k] * RATE):int(e['t'][k + 1] * RATE)]
    if o.frage:
        key, k, *sents = o.frage; e = texte[key]; w = Whisper(o.modell); heard = w.hear(cut(e, int(k), pcm(ton / e['f'])))
        for s in sents: print(f'{w.fit(heard, key[:2], s):7.1f}  {s}')
        return
    want = json.loads(subprocess.run(['node', '-e', JS, str(ROOT / 'tests/helpers/load.js')], check=True, capture_output=True, text=True).stdout)
    todo = [k for k, x in want.items() if k in texte and texte[k]['h'] == x['h'] and (o.alle or 'ok' not in texte[k])]
    if not todo: print('Keine neuen Satzpaare zu prüfen.'); return
    w = Whisper(o.modell); rows = []
    for key in todo:
        e, lang = texte[key], key[:2]; x = pcm(ton / e['f']); pairs = want[key]['paare']; ok, out = [], []
        for n, ((ka, a), (kb, b)) in enumerate(pairs):
            at = lambda k: (lambda y: (w.fit(y, lang, a), w.fit(y, lang, b)))(w.hear(cut(e, k, x))); pa, pb = at(ka), at(kb); good = passes(pa, pb); (ok if good else out).append(n)
            print(f'{key} {"  " if good else "--"} {(pa[0] - pa[1]) - (pb[0] - pb[1]):6.1f}  {a} | {b}', flush=True)
        e['ok'] = ok; rows.append(f'| {key} | {e["v"]} | {len(ok)} von {len(pairs)} | {"; ".join(f"{pairs[n][0][1]} / {pairs[n][1][1]}" for n in out)} |')
        file.write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')) + '\n', 'utf8')
    note = '\n## Genau hinhören\n\nWelcher Satz eines Paars es ist, hört ein freies Modell in beiden Aufnahmen. Was es nicht unterscheidet, liest weiter das Gerät.\n\n| Datei | Stimme | Eindeutig | Nicht eindeutig |\n|---|---|---|---|\n' + '\n'.join(rows) + '\n'
    with open(ton / 'bericht.md', 'a', encoding='utf8') as f: f.write(note)
    print(note)


if __name__ == '__main__': main()
