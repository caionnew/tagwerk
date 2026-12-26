/* ---------- „Auch richtig“: andere Fassungen desselben Satzes (seit 26.12.19) ----------
   Zu einem Satz gelten oft Dutzende Fassungen; gezeigt wurde nur eine, und die prägt sich ein. Hier werden daraus höchstens drei
   Vertreter, die sich in der Sache unterscheiden: ein anderes Wort, eine andere Wendung, ein anderer Bau. Keine Umstellungen (außer
   im Thema Wortstellung), keine anderen Endungen, nichts, was zwei kleine Änderungen nur zusammenzählt. Verglichen wird mit dem Satz,
   der dasteht (solShown), nicht mit dem Zielsatz. */
const ALSO_MAX = 3, ALSO_MIN = 2.4, ALSO_SE = /[iuj]ese(s|n|mos|is)?$/;
// Wörter ohne eigenen Inhalt für die Auswahl: Funktionswörter, Präpositionen, Hilfsverben und Zeigewörter in jeder Form
const ALSO_SMALL = {
  sv:new Set('få bör borde lär väl nog då nu här där blivit blivet ned varann allting ifjol år kl klockan något någonting nåt sånt sådan sådant mycket väldigt'.split(' ')),
  es:new Set('ex email sido este esta estos estas ese esa esos esas aquel aquella esto eso aquello haya hayas hayamos hayan hubiera hubieras hubieran hubiese hubiesen habria habrian habra habran hubo he tan tanto mucho cosa'.split(' '))
};
const ALSO_ART = { sv:new Set(['en', 'ett', 'den', 'de']), es:new Set(['el', 'la', 'los', 'las', 'un', 'una', 'al', 'del']) };
// Austausch, den jeder kennt und der überall vorkommt (även für också, aún für todavía): hinter allem anderen, nach „Richtig“ gar nicht
const ALSO_PALE = { sv:new Set('ännu annu även aven därför darfor endast arbeta arbete ifall tala sen'.split(' ')), es:new Set('aun aún lueg tras comenzar acabar terminar ell especial especialmente puest pesar cual'.split(' ')) };
// Angaben zu Gebrauch und Gegend stehen im Wörterbuch in Klammern (currar: arbeiten, umgangssprachlich; farmor: Oma, Mutter des Vaters)
/** @type {any[][]} */
const ALSO_USE = [[/umgangssprachlich/, () => 'umgangssprachlich'], [/gehoben|förmlich/, () => 'gehoben'], [/\((Mexiko)\)/, m => m[1]], [/Lateinamerika|\((Argentinien|Mexiko|Kolumbien)/, () => 'Lateinamerika'], [/\(Spanien/, () => 'Spanien'], [/\(((?:Mutter|Vater|Eltern) (?:des Vaters|der Mutter))\)/, m => m[1]]];
// Wörter, deren Angabe zu einer anderen Bedeutung gehört (piso: Stockwerk gibt es überall) oder zu streng ist (regresar), und Wendungen ohne Eintrag
const ALSO_PLAIN = new Set('extranar piso regresar'.split(' ')), ALSO_LA = /(^| )(luego del?|departamento|recién(?! (casad|llegad|nacid)))( |$)/;
function alsoUse(lang, words, near){
  if (lang === 'es' && ALSO_LA.test(near)) return 'Lateinamerika';
  for (const w of words) {
    if (ALSO_PLAIN.has(lemmaOf(lang, w))) continue;
    const e = lookupWord(lang, w), d = e && !e.multi ? String(e.de).split(';').filter(x => !x.includes('='))[0] || '' : '';
    for (const [rx, f] of ALSO_USE) { const m = rx.exec(d); if (m) return f(m); }
  }
  return '';
}
// Lesart eines Teils (sinn: mycket på gång = es passiert viel), wenn sie im deutschen Satz offen ist
function alsoSense(item, text){
  const t = ` ${norm(text, item.lang)} `, hit = (item.sense || []).filter(([f]) => t.includes(` ${norm(f, item.lang)} `)).sort((a, b) => b[0].length - a[0].length)[0];
  return hit ? hit[1] : '';
}
const alsoCache = new WeakMap();
// Alle Vertreter in der Reihenfolge, in der sie sich lohnen: { text, frag, pre, post, de }. shown: der Satz, der dasteht; typed: deiner
function alsoAll(ex, shown, typed){
  const item = ex.id ? itemById(ex.id) : null;
  if (!item || !shown || !['free', 'cloze', 'tiles'].includes(ex.type)) return [];
  const lang = item.lang, key = t => norm(t, lang), A = diffWords(shown), AK = A.map(diffKey), bag = K => K.slice().sort().join(' '), bagA = bag(AK), low = w => wordCore(w).toLowerCase();
  // Für den Vergleich ein Wort: männlich und weiblich (niño, niña), mit und ohne Pronomen (andar, andarte), Partizip und Verb (perdido, perder)
  const lem = w => {
    const l = lemmaOf(lang, wordCore(w)) || deacc(low(w));
    if (lang !== 'es' || l.length < 4) return l;
    const bare = l.replace(/(ar|er|ir|ando|iendo)(?:me|te|se|nos|os|l[aeo]s?)+$/, '$1'), stem = /[ai]d[ao]$/.test(bare) ? bare.slice(0, -3) : '', inf = stem && [`${stem}ar`, `${stem}er`, `${stem}ir`].find(x => lemmaOf(lang, x) === x);
    return inf || bare.replace(/[ao]$/, '');
  };
  // Formen auf -se (hubiese, fuese) sind nur die andere Endung zu -ra
  const real = w => low(w) && !/\d/.test(w) && !(lang === 'es' && ALSO_SE.test(low(w))) && !isFunc(lang, low(w)) && !PREPS[lang].has(low(w)) && !ALSO_SMALL[lang].has(deacc(low(w))) && !ALSO_SMALL[lang].has(low(w));
  // his: deine Wörter; own an einem Vertreter heißt, dass er nur bringt, was du selbst schon geschrieben hast
  const has = new Set(A.map(lem)), his = new Set(diffWords(typed || '').map(lem)), made = new Set(item.made || []), has1 = (t, g) => ` ${key(t)} `.includes(` ${key(g)} `), gaps = (item.gapAlts || []).filter(Boolean).slice().sort((a, b) => b.length - a.length);
  const gapA = gaps.find(g => has1(shown, g)), sense0 = alsoSense(item, shown), cz = ex.type === 'cloze' ? clozeOf(ex) : null;
  // Kästchen: nur andere Reihenfolgen derselben Wörter
  const inGap = new Map(cz ? cz.ok.map(g => [cz.target.slice(0, cz.pos) + g + cz.target.slice(cz.pos + cz.gap.length), g]) : []);
  const pool = cz ? [...inGap.keys()] : ex.type === 'tiles' ? answersFor(ex).filter(t => bag(diffWords(t).map(diffKey)) === bagA) : answersFor(ex);
  // Daneben je ein Wort, damit man die Stelle erkennt; nach einer Präposition oder einem Artikel auch das nächste (estarán de vacaciones,
  // seguirá en la oficina). Nicht über ein Satzzeichen hinweg
  const ends = w => (P_END + P_PAUSE).includes(w.slice(-1)), light = w => PREPS[lang].has(low(w)) || ALSO_ART[lang].has(low(w));
  const after = (B, i) => { if (i >= B.length || ends(B[i - 1])) return ''; let j = i; while (j < i + 2 && B[j + 1] && !ends(B[j]) && light(B[j])) j++; return cores(B.slice(i, j + 1)); };
  const best = new Map();
  pool.forEach(text => {
    if (key(text) === key(shown) || (typed && key(text) === key(typed)) || (item.mute || []).some(m => has1(text, m))) return;
    const B = diffWords(text), e = altEdits(AK, B.map(diffKey)), order = bag(B.map(diffKey)) === bagA;
    // Weggelassenes ist keine andere Fassung, die man sich merken will
    if (!e.length || e.every(x => x.b0 === x.b1)) return;
    const fresh = [...new Set(e.flatMap(x => B.slice(x.b0, x.b1)).filter(real).map(lem).filter(l => !has.has(l)))].sort();
    let b0 = e.find(x => x.b1 > x.b0).b0; const b1 = e.filter(x => x.b1 > x.b0).pop().b1, gapB = gaps.find(g => has1(text, g)), sense = alsoSense(item, text);
    let s = fresh.length ? 3 + Math.min(1, (fresh.length - 1) * .5) : order ? (item.kind === 'order' ? 2.9 : .5) : 1;
    // An der geübten Stelle zählt auch das kleine Wort (före, innan, inför; byggdes, blev byggt), nicht die andere Form (habría, hubiera)
    let small = '';
    if (!fresh.length && gapA && gapB && !e.every(x => x.a0 === x.a1)) { const G = new Set(gapA.split(/\s+/).map(lem)); small = gapB.split(/\s+/).filter(w => !/^(att|kl|sen|ned|ifrån|år|que|en|ett|ha|har|hade|haft|he|has|ha|hemos|habéis|han|había|habían|haber)$/.test(low(w)) && !ALSO_SE.test(low(w)) && !/\d/.test(w)).map(lem).filter(l => !G.has(l)).sort().join(' '); if (small) s += 1.8; }
    // Eine andere Lesart ist das Lohnendste, auch wenn nur ein kleines Wort anders ist (här, där)
    if (sense && sense !== sense0) s = 5;
    else if (fresh.length && fresh.every(l => ALSO_PALE[lang].has(l))) s -= .3;
    if (e.every(x => x.a0 === x.a1)) s -= 1.6;
    s -= (order ? 0 : .9 * (e.length - 1)) + (order ? 0 : .25 * Math.max(0, b1 - b0 - 4)) + (made.has(text) ? .1 : 0);
    // Das „se“ gehört zum Verb: Se sonrojó, nicht nur sonrojó
    if (lang === 'es' && fresh.length && b0 && /^(me|te|se|nos|os)$/.test(low(B[b0 - 1])) && real(B[b0])) b0--;
    // Höchstens fünf Wörter: Was länger ist, zeigt seinen Anfang, der ganze Satz steht darunter. Umgestelltes zeigt vier Wörter ab der Stelle
    const long = order ? B.length > 5 : b1 - b0 > 5, from = (order && b0 < 3) || (long && b0 < 3) ? 0 : b0, to = order ? Math.min(B.length, from + 4) : long ? Math.min(b1, from + 4) : b1;
    const use = alsoUse(lang, e.flatMap(x => B.slice(x.b0, x.b1)).filter(real).map(wordCore), key(B.slice(b0, b1 + 1).join(' ')));
    // Was nur in einer Gegend gilt, steht hinter dem, was überall gilt
    if (/^(Lateinamerika|Mexiko|Spanien)/.test(use)) s -= .55;
    const k = sense && sense !== sense0 ? 'sense ' + sense : fresh.length ? fresh.join(' ') : small ? 'small ' + small : order ? 'order ' + (ex.type === 'tiles' ? key(B.slice(0, 2).join(' ')) : '') : key(cores(B.slice(b0, b1))), cur = best.get(k);
    if (!cur || s > cur.s) best.set(k, { text, s, fresh, own:fresh.length ? fresh.every(l => his.has(l)) : small !== '' && small.split(' ').every(l => his.has(l)), gap:inGap.get(text) || '', i0:b0, i1:b1, frag:(order ? B.slice(from, to).join(' ').replace(/[.,;:]+$/, '') : cores(B.slice(from, to))) + ((long || order) && to < B.length ? ' …' : ''), pre:from === 0 || ends(B[from - 1]) ? '' : wordCore(B[from - 1]), post:long || order ? '' : after(B, to), de:sense && sense !== sense0 ? sense : use });
  });
  // Der Reihe nach, ohne Zusammengezähltes: Was nur Wörter bringt, die schon dastehen oder einzeln vorkommen, fällt weg
  const all = [...best.values()].filter(x => x.s >= ALSO_MIN).sort((x, y) => y.s - x.s || x.text.length - y.text.length), out = [], seen = new Set(), senses = new Set();
  // Zwei Änderungen auf einmal nur, wenn es eine davon nicht auch einzeln gibt (Släck ljuset, sonst Släck lampan und Stäng av ljuset)
  const sum = x => x.fresh.length > 1 && all.some(y => y !== x && y.fresh.length && y.fresh.length < x.fresh.length && y.fresh.every(l => x.fresh.includes(l)) && all.some(z => z !== x && z.fresh.length && z.fresh.every(l => x.fresh.includes(l) && !y.fresh.includes(l)) && y.fresh.length + z.fresh.length === x.fresh.length));
  all.filter(x => !sum(x)).forEach(x => {
    if (x.fresh.length && x.fresh.some(l => seen.has(l))) return;
    if (x.de && alsoSense(item, x.text) === x.de) { if (senses.has(x.de)) return; senses.add(x.de); }
    x.fresh.forEach(l => seen.add(l)); out.push(x);
  });
  return out;
}
// Der Abschnitt in der Rückmeldung. Nach einem Fehler bis zu drei Zeilen, sonst eine, und die jedes Mal eine andere: Wer eine
// richtige Fassung kennt, schreibt sonst immer dieselbe. Eine Zeile zeigt nur das andere Stück mit je einem Wort daneben; angetippt
// steht darunter der ganze Satz, die Wörter nachschlagbar, mit Vorlesen. Was nur deine eigenen Wörter wiederholt (own), kommt nach
// „Richtig“ nicht: Wer „se alegraron mucho cuando vieron“ schreibt, lernt aus „se alegraron mucho al ver“ nichts. c.alsoAt merkt die gewählte Zeile, c.alsoOpen die offene.
function alsoPick(ex, c, shown){
  const hit = alsoCache.get(c);
  if (hit && hit.shown === shown) return hit.list;
  const all = alsoAll(ex, shown, c.gaveUp ? '' : c.input), st = stOf(ex.id) || {};
  let list = all.slice(0, ALSO_MAX);
  if (c.result !== 'bad' || c.gaveUp) { if (c.alsoAt == null) c.alsoAt = (st.ok || 0) + (st.bad || 0); const good = all.filter(x => x.s > 2.7 && !x.own).slice(0, 6); list = good.length ? [good[c.alsoAt % good.length]] : []; }
  alsoCache.set(c, { shown, list });
  return list;
}
// Lücke: Der Satz steht oben schon ganz da, hier nur, was sonst noch hineinpasst, in einer Zeile. first: die Hauptlösung, wenn oben
// eine andere Füllung steht. Was die Erklärung darunter ohnehin nennt, steht hier nicht
function alsoGaps(ex, c, shown, first, lang){
  const list = (first ? [{ gap:first, de:'' }] : []).concat(alsoAll(ex, shown, shown).filter(x => x.s > 2.7 && !(c.result === 'bad' && ` ${norm(itemById(ex.id).note || '', lang)} `.includes(` ${norm(x.gap, lang)} `)) && norm(x.gap, lang) !== norm(first || '', lang) && norm(x.gap, lang) !== norm(c.input || '', lang))).slice(0, c.result === 'bad' ? ALSO_MAX : 2);
  return list.length ? `<p class="legend also">Auch richtig: ${list.map(x => `<span lang="${lang}">${linkWords(x.gap, lang)}</span>${x.de ? ` (${esc(x.de)})` : ''}`).join(', ')}</p>` : '';
}
// Konnektoren und Präpositionen (seit 26.12.41): höchstens drei andere richtige Füllungen, die Hauptlösung zuerst. Nach einem Fehler steht sie schon oben.
function alsoGen(ex, c, lang){
  const k = t => norm(t, lang), mine = k(c.input || ''), list = ex.data.answers.filter((a, i) => k(a) !== mine && (i || (c.result === 'ok' || (c.why && c.why.kind === 'pick')))).slice(0, 3);
  return list.length ? `<p class="legend also">Auch richtig: ${list.map(a => `<span lang="${lang}">${linkWords(a, lang)}</span>`).join(', ')}</p>` : '';
}
function alsoHtml(ex, c, shown, lang){
  if (ex.type === 'cloze') return '';
  const list = alsoPick(ex, c, shown);
  if (!list.length) return '';
  const near = w => (w ? `<span class="al-n">${esc(w)}</span>` : '');
  return `<div class="alsob"><p class="al-h">Auch richtig</p>${list.map((x, i) => { const open = c.alsoOpen === i, de = x.de ? `<span class="al-d">${esc(x.de)}</span>` : '';
    // Zeigt die Zeile schon den ganzen Satz (Tengo sueño), gibt es nichts aufzuklappen: Vorlesen und Nachschlagen gleich hier
    if (norm([x.pre, x.frag, x.post].join(' '), lang) === norm(x.text, lang)) return `<div class="al-r"><span class="al-t" lang="${lang}">${aimHtml(x.text, shown, lang)}</span>${de}${speakBtn(x.text, lang)}</div>`;
    return `<button type="button" class="al-r" data-a="alsoopen" data-i="${i}" aria-expanded="${open}" aria-controls="also-${i}"><span class="al-t" lang="${lang}">${[near(x.pre), `<b>${esc(x.frag)}</b>`, near(x.post)].filter(Boolean).join(' ')}</span>${de}</button>
    <div class="al-x" id="also-${i}"><div class="al-i"><p class="al-s" lang="${lang}">${aimHtml(x.text, shown, lang)}</p>${speakBtn(x.text, lang)}</div></div>`; }).join('')}</div>`;
}
