// „Auch richtig“ (26.12.19): andere Fassungen des Satzes nach dem Prüfen. Höchstens drei Vertreter statt aller Permutationen, mit der
// Lesart, wo der deutsche Satz mehrere zulässt; nach „Richtig“ eine Zeile, jedes Mal eine andere; bei Lücken, was sonst noch hineinpasst.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp({ voices:true });
app.run('buildBank()');
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const item = (l, target) => { const it = app.get('BANK')[l].find(i => i.target === target); assert.ok(it, target); return it; };
const all = (l, target, type = 'free', shown = target, typed = '') => run(`alsoAll({ type:'${type}', norm:'es', id:${JSON.stringify(item(l, target).id)} }, ${JSON.stringify(shown)}, ${JSON.stringify(typed)})`);
const short = L => L.slice(0, 3).map(x => [x.pre, x.frag, x.post].filter(Boolean).join(' ') + (x.de ? ' = ' + x.de : ''));
const JUL = 'Före jul är det alltid fullt upp här.';
const fb = (l, target, type, input, st = {}, up = false) => run(`(() => { DB = freshDB(); const id = ${JSON.stringify(item(l, target).id)}, ex = { type:'${type}', id }; if (${JSON.stringify(st)}.ok) DB.st[id] = Object.assign({ ok:0, bad:0, alts:[], due:today() }, ${JSON.stringify(st)});
  S.run = { kind:'quick', lang:'${l}', queue:[ex], idx:0, ok:0, bad:0, res:[], combo:0, best:0 }; S.view = 'run'; S.run.cur = { input:${JSON.stringify(input)}, state:'answer' }; ${up ? 'giveUp()' : 'check()'}; const c = S.run.cur;
  const h = feedbackHtml(S.run, ex, c); return { result:c.result, h, again:feedbackHtml(S.run, ex, c) === h }; })()`);
const rows = h => [...h.matchAll(/<button type="button" class="al-r"[^>]*>(.*?)<\/button>/g)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());

test('Fall aus dem Screenshot: „viel los“ als viel zu tun und als es passiert viel, nahe an deinem Satz', () => {
  const a = fb('sv', JUL, 'free', 'Inför jul är alltid mycket folk här');
  assert.equal(a.result, 'bad');
  assert.deepEqual(rows(a.h), ['alltid fullt upp här viel zu tun', 'mycket på gång här es passiert viel', 'Innan jul']);
  // Der ganze Satz steht darunter, mit deinem Anfang, das Andere kräftig, die Wörter nachschlagbar
  assert.match(a.h, /id="also-1"[\s\S]*?data-w="Inför"[\s\S]*?<b><span data-a="lookup" data-w="på">på<\/span><\/b> <b><span data-a="lookup" data-w="gång">gång<\/span><\/b>/);
  assert.ok(a.again, 'zweimal gezeichnet, gleich');
});

test('Nach „Richtig“ eine Zeile, mit jeder Wiederholung eine andere; deine eigene Fassung kommt nicht', () => {
  const seen = [0, 1, 2, 3].map(n => { const a = fb('sv', JUL, 'free', JUL, { ok:n }); assert.equal(a.result, 'ok'); const r = rows(a.h); assert.equal(r.length, 1); return r[0]; });
  assert.equal(new Set(seen).size, 4, seen.join(' / '));
  for (const n of [0, 1, 2, 3, 4]) assert.ok(!rows(fb('sv', JUL, 'free', 'Före jul är det alltid mycket folk här.', { ok:n }).h).join().includes('mycket folk'), 'eigene Fassung');
  // Weiß ich nicht: erst einmal die Lösung, dazu ebenfalls nur eine
  assert.ok(rows(fb('sv', JUL, 'free', '', {}, true).h).length <= 1);
});

// Bildschirmfoto vom 24.12.: „se alegraron mucho cuando vieron“ geschrieben, „se alegraron mucho al ver“ als andere Fassung gezeigt
test('Nach „Richtig“ nichts, was nur deine eigenen Wörter wiederholt; nach einem Fehler schon', () => {
  const NIEVE = 'Los niños se pusieron muy contentos al ver la nieve.', TAXI = 'Vi hann inte med tåget, så vi fick ta taxi.';
  for (const [l, t, input, none, want] of [['es', NIEVE, 'Los niños se alegraron mucho cuando vieron la nieve', /alegr/, /muy felices al ver/], ['es', 'Se puso rojo cuando ella lo miró.', 'Se sonrojó cuando ella lo miró', /sonroj/, /ruborizó|colorado/], ['sv', TAXI, 'Vi hann inte till tåget, så vi var tvungna att ta en taxi', /tvungna/, /missade/]]) {
    for (const n of [0, 1, 2, 3]) { const a = fb(l, t, 'free', input, { ok:n }), r = rows(a.h).join(); assert.equal(a.result, 'ok', input); assert.doesNotMatch(r, none, input); assert.match(r, want, input); }
  }
  // Wer den Lösungssatz schreibt, sieht die andere Fassung weiterhin
  assert.ok([0, 1].some(n => /se alegraron mucho/.test(rows(fb('es', NIEVE, 'free', NIEVE, { ok:n }).h).join())));
  // Auch ein kleines Wort an der geübten Stelle zählt als deins (Innan jul)
  assert.ok(all('sv', JUL, 'free', JUL, 'Innan jul är det alltid mycket folk här').some(x => x.own && x.frag === 'Innan'));
  assert.ok(all('es', NIEVE, 'free', NIEVE, 'Los niños se alegraron mucho cuando vieron la nieve').some(x => x.own), 'nach einem Fehler bleibt die Zeile');
});

test('Vertreter statt Permutationen: keine Umstellungen, Endungen und Zusammenzählungen', () => {
  for (const [l, t, want] of [['sv', 'Bröllopet hölls på en liten ö.', ['Bröllopet ägde rum på en liten']], ['sv', 'Hunden är väldigt snäll.', ['väldigt lydig = gehorsam']],
    ['es', 'Estoy cansado.', ['Tengo sueño = schläfrig']], ['es', 'Se puso rojo cuando ella lo miró.', ['Se sonrojó cuando', 'Se ruborizó cuando', 'puso colorado cuando']]]) assert.deepEqual(short(all(l, t)), want, t);
  // Männlich und weiblich, -ra und -se sind keine andere Fassung
  assert.deepEqual(all('es', 'Estoy seguro de que tiene razón.'), []);
  for (const l of ['sv', 'es']) for (const it of app.get('BANK')[l]) {
    const L = all(l, it.target), words = L.flatMap(x => x.fresh);
    assert.equal(new Set(words).size, words.length, `${it.target}: ein neues Wort nur in einer Fassung`);
    L.forEach(x => { assert.ok([it.target, ...it.alts].includes(x.text) || l === 'sv', x.text); assert.ok(x.frag && x.frag.split(' ').length <= 6, `${it.target}: ${x.frag}`); });
  }
});

test('Gebrauch und Gegend stehen dabei, was nur in einer Gegend gilt, zuletzt', () => {
  assert.deepEqual(short(all('es', 'Hoy he trabajado mucho.')).slice(0, 1), ['he currado mucho = umgangssprachlich']);
  const S = all('es', 'La película acaba de empezar.'), at = S.findIndex(x => x.text.includes('recién empezó'));
  assert.equal(S[at].de, 'Lateinamerika'); assert.ok(at > 1 && S.slice(at).every(x => /^(Lateinamerika|Mexiko|Spanien)/.test(x.de)), 'dahinter nur Regionales');
  // Die Angabe gehört zur Bedeutung im Satz: piso ist hier das Stockwerk, extrañar befremden
  assert.ok(all('es', 'La casa consta de tres plantas.').every(x => !x.de));
  assert.ok(all('es', 'Me sorprendió que no me hubieran invitado.').every(x => x.de !== 'Lateinamerika'));
  assert.equal(all('sv', 'Vi hälsar på min mormor i morgon.').find(x => x.frag === 'farmor').de, 'Mutter des Vaters');
});

test('„sinn:“ und „still:“ in der Satzbank treffen eine geltende Fassung; Stilles gilt, steht aber nicht da', () => {
  let n = 0;
  for (const l of ['sv', 'es']) for (const it of app.get('BANK')[l]) {
    const has = (t, f) => run(`(' ' + norm(${JSON.stringify(t)}, '${l}') + ' ').includes(' ' + norm(${JSON.stringify(f)}, '${l}') + ' ')`), L = () => [it.target, ...it.alts];
    for (const x of it.sense || []) { n++; assert.equal(x.length, 2, `${it.target}: ${x}`); assert.ok(x[1].length <= 30, x[1]); assert.ok(L().some(t => has(t, x[0])), `${it.target}: „sinn: ${x[0]}“ trifft keine Fassung`); }
    for (const x of it.mute || []) { n++; assert.ok(it.alts.some(t => has(t, x)), `${it.target}: „still: ${x}“ trifft keine Fassung`); assert.ok(all(l, it.target).every(y => !has(y.text, x)), x); }
    assert.ok(!it.alts.some(t => /^(sinn|still|falsch|fast|nicht):/.test(t)), it.target);
  }
  assert.ok(n > 90, String(n));
  const a = fb('sv', 'Museet byggs om just nu.', 'free', 'Museet ombyggs just nu.'); assert.equal(a.result, 'ok');
});

test('Lücke: in einer Zeile, was sonst noch hineinpasst; Kästchen: andere Reihenfolgen derselben Wörter', () => {
  const a = fb('sv', 'Han kommer nog snart.', 'cloze', 'nog');
  assert.match(a.h.replace(/<[^>]+>/g, ''), /Auch richtig: säkert \(bestimmt\), troligen/); assert.deepEqual(rows(a.h), []);
  const T = all('sv', 'I morgon åker vi till Göteborg.', 'tiles'); assert.deepEqual(T.map(x => x.text), ['Vi åker till Göteborg i morgon.']); assert.equal(T[0].frag, 'Vi åker till Göteborg …');
  // Erzeugte Aufgaben, Diktat und gesammelte Sätze haben den Abschnitt nicht
  assert.deepEqual(run(`alsoAll({ type:'dict', id:${JSON.stringify(item('sv', JUL).id)} }, ${JSON.stringify(JUL)}, '')`), []);
});
