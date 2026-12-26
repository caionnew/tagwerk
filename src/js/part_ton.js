/* ---------- Aufnahmen zu Lesetexten (seit 26.12.50) ----------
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
/* Beim Öffnen eines Textes: T.tonWait läuft, solange noch offen ist, ob es eine Aufnahme gibt (höchstens vier Sekunden, dann fängt die
   Stimme des Geräts an). Kommt die Aufnahme später, gilt sie ab dem nächsten Start: readPlay wechselt nicht mitten im Vorlesen. */
function tonOpen(T, body){
  if (!tonCan()) return;
  const key = T.lang + ':' + T.id, n = flatSents(T).length;
  if (TON.list && !tonEntry(key, body)) return;
  const got = tonList().then(() => { const e = tonEntry(key, body); return e && e.t.length === n + 1 ? tonBlob(e).then(b => {
    if (S.text !== T) return;
    const el = new Audio(); el.preload = 'auto'; el.src = URL.createObjectURL(b); T.ton = { el, t:e.t };
  }) : null; }).catch(() => {});
  T.tonWait = Promise.race([got, new Promise(r => setTimeout(r, TON_WAIT))]).then(() => { T.tonWait = null; });
}
function tonClose(T){ if (!T || !T.ton) return; try { T.ton.el.pause(); URL.revokeObjectURL(T.ton.el.src); } catch (e) {} T.ton = null; }
const tonRate = T => (T.slow ? 0.78 : 1);
// Ab dem Satz T.si bis zum Schluss abspielen. tok: gehört dieser Lauf noch zum letzten Tippen? (wie bei der Stimme des Geräts)
function tonRun(T, tok){
  const { el, t } = T.ton, n = t.length - 1, live = () => tok === readToken && S.text === T && T.playing;
  const back = () => { if (!live()) return; tonClose(T); readPlay('tts'); };
  const step = () => {
    if (!live()) return;
    let i = T.si; while (i < n - 1 && el.currentTime >= t[i + 1] - 0.03) i++;
    if (i !== T.si) { T.si = i; T.startedAt = Date.now(); if (S.view === 'text') { render(); if (!T.quiz) followSentence(); } }
    clearTimeout(readTimer); readTimer = setTimeout(step, Math.min(400, Math.max(40, (t[i + 1] - el.currentTime) * 1000 / el.playbackRate)));
  };
  el.onended = () => { if (live()) { T.si = n; readPlay(); } };
  el.onerror = back;
  // Von außen angehalten (Anruf, Kopfhörer, Sperrbildschirm). Nach „Satz noch einmal“ läuft sie schon wieder, dann nicht
  el.onpause = () => { if (live() && el.paused && !el.ended) { stopReading(); if (S.view === 'text') render(); } };
  el.playbackRate = tonRate(T); el.currentTime = t[T.si];
  try { const x = textById(T.lang, T.id); if (x && navigator.mediaSession && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title:x.title, artist:'Tagwerk' }); } catch (e) {}
  const p = el.play(); if (p && p.then) p.then(step, e => { if (e && e.name === 'AbortError') return; back(); }); else step();
}
// Hinweis unter „Stimmen“: was Aufnahme ist und dass kein Mensch liest
function tonNote(){
  const n = TON.list ? Object.keys(TON.list).length : 0;
  return n ? `<p class="setl-n">${n === 1 ? 'Einen Lesetext gibt' : `${n} Lesetexte gibt`} es als Aufnahme, gelesen von Computerstimmen von Google. Alles andere liest die Stimme des Geräts.</p>` : '';
}
