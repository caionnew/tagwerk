/* ---------- Aufnahmen: Lesetexte (seit 26.12.50), Reihen und Nacherzählen (seit 26.12.52) ----------
   Vorab erzeugt (tools/vertonen.js auf GitHub), hier nur abgespielt. ton/index.json nennt je Text die Datei, den Hash des Textes
   (stimmt er nicht mehr, liest die Stimme des Geräts) und den Anfang jedes Satzes. Die Aufnahme läuft am Stück durch; der Leser folgt
   ihr Satz für Satz. Geladen wird eine Datei beim ersten Öffnen des Textes, danach liegt sie im Speicher „tagwerk-ton“, der bei neuen
   Fassungen bleibt (public/sw.js). Geht irgendetwas schief, übernimmt immer die Stimme des Geräts. */
const TON = { list:null, load:null }, TON_CACHE = 'tagwerk-ton', TON_DIR = 'ton/', TON_WAIT = 4000;
const tonCan = () => { try { return typeof fetch === 'function' && typeof Audio === 'function' && !!new Audio().canPlayType('audio/ogg; codecs="opus"'); } catch (e) { return false; } };
const tonStore = () => { try { return window.caches ? caches.open(TON_CACHE).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
// Verzeichnis: das gespeicherte sofort, das neue im Hintergrund. Ohne gespeichertes warten; ohne Netz später noch einmal
function tonList(){
  if (!tonCan()) return Promise.resolve({});
  if (TON.load) return TON.load;
  const url = TON_DIR + 'index.json', take = j => { TON.list = (j && j.texte) || {}; return TON.list; };
  return TON.load = tonStore().then(c => {
    const net = fetch(url, { cache:'no-cache' }).then(r => { if (r.status === 404) return take(null); if (!r.ok) throw new Error(String(r.status)); if (c) c.put(url, r.clone()); return r.json().then(take); });
    return (c ? c.match(url) : Promise.resolve(null)).then(hit => {
      if (hit) { net.catch(() => {}); return hit.json().then(j => TON.list || take(j)); }
      return net.catch(() => { TON.load = null; return {}; });
    });
  }).catch(() => { TON.load = null; return {}; });
}
const tonEntry = (key, body) => { const e = TON.list && TON.list[key]; return e && e.h === hash(body) && Array.isArray(e.t) ? e : null; };
// Datei aus dem Speicher, sonst laden und ablegen; frühere Aufnahmen desselben Textes gehen dabei
function tonBlob(e){
  const url = TON_DIR + e.f, stem = url.replace(/\.[^.]+\.ogg$/, '.');
  return tonStore().then(c => (c ? c.match(url) : Promise.resolve(null)).then(hit => hit || fetch(url).then(r => {
    if (!r.ok) throw new Error(String(r.status));
    if (c) c.put(url, r.clone()).then(() => c.keys()).then(ks => ks.forEach(k => { if (k.url.includes('/' + stem) && !k.url.endsWith(url)) c.delete(k); })).catch(() => {});
    return r;
  })).then(r => r.blob()));
}
/* Beim Öffnen: T.tonWait läuft, solange noch offen ist, ob es eine Aufnahme gibt (höchstens vier Sekunden, dann fängt die Stimme des
   Geräts an). Kommt sie später, gilt sie ab dem nächsten Start: Mitten im Vorlesen wechselt die Stimme nicht. T ist S.text oder S.tell,
   on() sagt, ob es noch offen ist. */
function tonOpen(T, key, body, n, on, ready){
  if (!tonCan() || (TON.list && !tonEntry(key, body))) return;
  const got = tonList().then(() => { const e = tonEntry(key, body); return e && e.t.length === n + 1 ? tonBlob(e).then(b => {
    if (!on()) return;
    const el = new Audio(); el.preload = 'auto'; el.src = URL.createObjectURL(b); T.ton = { el, t:e.t }; if (ready) ready();
  }) : null; }).catch(() => {});
  T.tonWait = Promise.race([got, new Promise(r => setTimeout(r, TON_WAIT))]).then(() => { T.tonWait = null; });
}
function tonClose(T){ if (!T || !T.ton) return; try { T.ton.el.pause(); URL.revokeObjectURL(T.ton.el.src); } catch (e) {} T.ton = null; }
const tonPause = T => { if (T && T.ton) T.ton.el.pause(); };
const tonRate = T => (T.slow ? TON_SLOW : 1);
/* Ab Satz T.si bis zum Schluss abspielen. h: live() gehört dieser Lauf noch zum letzten Tippen; step(i) ein neuer Satz beginnt; end();
   lost() Fehler, die Stimme des Geräts soll übernehmen; halt() von außen angehalten (Anruf, Kopfhörer, Sperrbildschirm) */
let tonTimer = null;
function tonRun(T, title, h){
  const { el, t } = T.ton, n = t.length - 1, back = () => { if (!h.live()) return; tonClose(T); h.lost(); };
  const step = () => {
    if (!h.live()) return;
    let i = T.si; while (i < n - 1 && el.currentTime >= t[i + 1] - 0.03) i++;
    if (i !== T.si) { T.si = i; h.step(i); }
    clearTimeout(tonTimer); tonTimer = setTimeout(step, Math.min(400, Math.max(40, (t[i + 1] - el.currentTime) * 1000 / el.playbackRate)));
  };
  el.onended = () => { if (h.live()) { T.si = n; h.end(); } };
  el.onerror = back;
  // Nach „Satz noch einmal“ läuft sie schon wieder, wenn die Meldung vom Anhalten eintrifft, dann nicht
  el.onpause = () => { if (h.live() && el.paused && !el.ended) h.halt(); };
  el.playbackRate = tonRate(T); el.currentTime = t[T.si];
  try { if (navigator.mediaSession && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title, artist:'Tagwerk' }); } catch (e) {}
  const p = el.play(); if (p && p.then) p.then(step, e => { if (e && e.name === 'AbortError') return; back(); }); else step();
}
/* ----- Ein kurzer Text als Ganzes: Postkarten (seit 26.12.54) ----- */
// Die Kennung folgt aus dem Text, denn jede Karte hat Fassungen je Jahreszeit. Noch einmal tippen hält an
const postTon = (lang, text) => tonEntry(`${lang}:pk-${hash(text)}`, text);
const postSpeakBtn = (lang, text) => (canSpeak() || postTon(lang, text) ? `<button type="button" class="speak" data-a="postsay" data-lang="${lang}" data-text="${esc(text)}" aria-label="Vorlesen">${ICON}</button>` : '');
function postSay(lang, text){
  const again = SND.text === text; stopSound(); if (again) return;
  const off = soundOn(text), dev = () => { if (off.live()) { off(); speak(text, lang); } };
  const got = tonList().then(() => { const e = postTon(lang, text); return e ? tonBlob(e) : null; });
  Promise.race([got, new Promise(r => setTimeout(r, TON_WAIT))]).then(b => {
    if (!b || !off.live()) { dev(); return; }
    const el = audioEl = new Audio(), url = URL.createObjectURL(b), end = () => { off(); URL.revokeObjectURL(url); };
    el.src = url; el.onended = end; el.onpause = () => { if (el.paused) end(); }; el.onerror = dev; return el.play();
  }).catch(err => { if (err && err.name === 'AbortError') off(); else dev(); });
}
// Hinweis unter „Stimmen“: was Aufnahme ist und dass kein Mensch liest
function tonNote(){
  const ks = Object.keys(TON.list || {}).map(k => k.slice(3)).filter(k => !/^(hoertest|vorsprechen)/.test(k)), dlg = ks.filter(k => k.startsWith('dlg-')).length, cards = ks.some(k => k.startsWith('pk-')), tell = ks.filter(k => k.startsWith('nz-')).length, talk = ks.filter(k => k.startsWith('tal-')).length, twin = ['sv', 'es'].reduce((n, l) => n + PAIRS[l].filter((_, i) => TON.list && parVoices(l, i).length).length, 0), part = ks.filter(k => /^(?!nz-|tald?-|par-).*-\d+$/.test(k)).length, text = ks.filter(k => !/^(pk|tald|dlg|par)-/.test(k)).length - tell - part - talk;
  const has = [text ? plural(text, 'Lesetext', 'Lesetexte') : '', part ? plural(part, 'Teil', 'Teile') + ' von Reihen' : '', tell ? plural(tell, 'Geschichte', 'Geschichten') + ' zum Nacherzählen' : '', talk ? `${talk * 20} Sätze Alltagssprache` : '', dlg ? plural(dlg, 'Dialog', 'Dialoge') : '', twin ? `${plural(twin, 'Satzpaar', 'Satzpaare')} zum genauen Hinhören` : '', cards ? 'die Postkarten' : ''].filter(Boolean);
  return has.length ? `<p class="setl-n">Als Aufnahme, gelesen von Computerstimmen von Google: ${has.length > 1 ? has.slice(0, -1).join(', ') + ' und ' + has[has.length - 1] : has[0]}. Alles andere liest die Stimme des Geräts.</p>` : '';
}
