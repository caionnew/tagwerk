/* ---------- Derselbe Fehler (seit 26.12.78): die Stelle, an der es hakt, einmal als Lücke ----------
   Geht ein Satz beim freien Übersetzen zweimal an derselben Stelle daneben, kommt er beim nächsten Mal als Lücke genau dort, in der
   richtigen Fassung, die deiner Antwort am nächsten ist („Som tur var ___ ingen märkt något“). Sitzt sie, folgt wieder der ganze Satz,
   sonst noch einmal die Lücke. Anlass: Im Backup vom 28.12. stand in 17 von 35 schwedischen Wiederholungsfehlern dasselbe falsche Wort
   (docs/BEFUNDE.md). Nichts Neues im Stand: Die Stelle folgt aus dem Verlauf des Satzes (st.h, 30 Tage). Die Aufgabe trägt sie als
   ex.sp = { q:Satz mit ___, g:Lücke, k:1, wenn sie die geübte Lücke des Satzes berührt }, clozeOf macht daraus die Lückenaufgabe.
   Im Verlauf steht an der Antwort s: nach einem Fehler der Satz mit ___, sonst 1. Eine gewusste Lücke dieser Art heißt noch nicht, dass
   der Satz sitzt: st.w bleibt, der nächste freie Versuch zählt weiter als „nach einem Fehler“ (lageOf). */
const AGAIN_WORDS = 4;
// Wo eine freie Antwort von der nächsten richtigen Fassung abweicht: Fassung, ihre Wörter mit Stelle im Text, Bereiche mit deinen Wörtern
function slipsOf(item, input){
  const ex = { type:'free', id:item.id }, text = closest(input, keyAnswers(ex, input, item.lang), item.lang, true), B = [], mine = diffWords(input).map(diffKey); let at = 0;
  diffWords(text).forEach(w => { const p = text.indexOf(w, at), c = wordCore(w), q = p + w.indexOf(c); B.push({ k:diffKey(w), a:q, b:q + c.length }); at = p + w.length; });
  return { text, B, e:altEdits(B.map(x => x.k), mine).map(r => ({ a0:r.a0, a1:r.a1, want:B.slice(r.a0, r.a1).map(x => x.k), got:mine.slice(r.b0, r.b1) })) };
}
const sharesOne = (a, b) => a.some(x => b.includes(x));
// Gleiche Stelle: dasselbe falsche Wort oder dasselbe Wort verfehlt
const sameSlip = (x, y) => sharesOne(x.got, y.got) || sharesOne(x.want, y.want);
const gapSp = (item, text, a, b) => { const g = text.slice(a, b), n = t => ` ${norm(t, item.lang)} `; return Object.assign({ q:`${text.slice(0, a)}___${text.slice(b)}`, g }, item.gapAlts.some(x => x && (n(x).includes(n(g)) || n(g).includes(n(x)))) ? { k:1 } : {}); };
function againFind(item, st){
  const h = st.h, last = h[h.length - 1];
  if (last.g !== 1) return null;
  // Schon die Lücke ging daneben: noch einmal dieselbe, solange sie eine richtige Füllung hat
  if (typeof last.s === 'string') { const g = againFills(item, last.s)[0], p = last.s.indexOf('___'); return g ? gapSp(item, last.s.replace('___', () => g), p, p + g.length) : null; }
  const free = h.filter(e => e.g === 1 && e.t === 'f' && e.i != null);
  if (last.t !== 'f' || last.i == null || free.length < 2) return null;
  const now = slipsOf(item, last.i), old = free.slice(0, -1).flatMap(e => slipsOf(item, e.i).e);
  // Ein Wort zu viel hat in der richtigen Fassung keine Stelle; dort bleibt es beim ganzen Satz
  const hit = now.e.filter(x => x.a1 > x.a0 && old.some(y => sameSlip(x, y)));
  if (!hit.length) return null;
  const all = [hit[0].a0, hit[hit.length - 1].a1], [a, b] = all[1] - all[0] <= AGAIN_WORDS ? all : [hit[0].a0, hit[0].a1];
  if (b - a > AGAIN_WORDS || (b - a) * 2 > now.B.length) return null;
  return gapSp(item, now.text, now.B[a].a, now.B[b - 1].b);
}
const AGAIN = new Map();
// Nur Sätze der Satzbank; solche mit zwei Normen (Perfecto in Spanien, Indefinido in Lateinamerika) bleiben beim ganzen Satz
function againGap(item){
  const st = stOf(item.id), h = st && st.h;
  if (!h || !h.length || h[h.length - 1].g !== 1 || item.own || item.tat || item.norms) return null;
  // Die Tageskarte plant bei jedem Zeichnen neu: je Satz nur einmal rechnen, solange der Verlauf derselbe ist
  const key = `${h.length} ${h[h.length - 1].d} ${h[h.length - 1].i}`, c = AGAIN.get(item.id);
  if (c && c.key === key) return c.sp;
  const sp = againFind(item, st); AGAIN.set(item.id, { key, sp }); return sp;
}
// Was in die Lücke passt: jede richtige Fassung mit demselben Anfang und Ende
function againFills(item, q){
  const [P, Q] = q.split('___').map(diffWords), PK = P.map(diffKey), QK = Q.map(diffKey), out = new Map();
  answersFor({ type:'free', id:item.id }).forEach(t => {
    const W = diffWords(t), K = W.map(diffKey), n = W.length - Q.length;
    if (n <= P.length || !PK.every((x, i) => x === K[i]) || !QK.every((x, i) => x === K[n + i])) return;
    const g = W.slice(P.length, n).join(' '), f = g.slice(g.indexOf(wordCore(W[P.length])), g.lastIndexOf(wordCore(W[n - 1])) + wordCore(W[n - 1]).length); if (!out.has(norm(f, item.lang))) out.set(norm(f, item.lang), f);
  });
  return [...out.values()];
}
// Passt deine Füllung nicht zu den Fassungen, der ganze Satz mit ihr aber doch (gleichwertiges Wort, Tippfehler), zählt er wie beim Übersetzen
function againJudge(ex, input){
  const item = itemById(ex.id), res = rejudgeEntry(item, { t:'f', i:ex.sp.q.replace('___', () => String(input).trim()) }), text = res === 'near' ? softWhy(item, ex.sp.q.replace('___', () => String(input).trim())) : '';
  return { res, why:text ? { kind:'soft', text } : res === 'near' ? { kind:'typo' } : undefined };
}
// Liegt die Lücke neben dem geübten Teil, gehört der Fehler nicht zum Thema des Satzes, und seine Erklärung steht nur da, wenn sie dein Wort nennt
const againOff = (ex, c) => { if (ex.sp && !ex.sp.k && c.result === 'bad') c.posOk = true; };
