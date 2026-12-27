/* ---------- Vorlesen & Aufnahme ---------- */
const canSpeak = () => !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
/* Stimmen einer Sprache, die passendste zuerst (seit 26.12.48): erst die aus dem Land der Sprache (Spanien vor Mexiko), darunter die
   neuronalen vor den alten (Edge am Rechner nennt sie „Natural“). Firefox auf Android meldet ISO-Kürzel mit drei Buchstaben und einem
   Anhang („swe-SE-f000“ statt „sv-SE“, github.com/HadrienGardeur/web-speech-recommended-voices/issues/17), andere Browser „sv_SE“.
   Bis 26.12.47 fand die App dort keine Stimme, und die erste spanische gewann, auch eine aus den USA. */
const VOICE_TAGS = { sv:[['sv', 'swe'], ['se', 'swe']], es:[['es', 'spa'], ['es', 'esp']], de:[['de', 'deu', 'ger'], ['de', 'deu']] };
const voiceTag = v => str(v.lang).toLowerCase().split(/[-_]/);
const voiceHome = (v, lang) => VOICE_TAGS[lang][1].includes(voiceTag(v)[1]);
function voicesFor(lang){
  if (!canSpeak()) return [];
  const rank = v => (voiceHome(v, lang) ? 2 : 0) + (/natural|neural|premium|enhanced|erweitert/i.test(str(v.name)) ? 1 : 0);
  return Array.from(speechSynthesis.getVoices()).filter(v => VOICE_TAGS[lang][0].includes(voiceTag(v)[0])).map((v, i) => ({ v, i, r:rank(v) })).sort((a, b) => b.r - a.r || a.i - b.i).map(x => x.v);
}
// Die gewählte Stimme (Einstellungen, je Sprache der Name), sonst die passendste
function voiceFor(lang){
  const vs = voicesFor(lang), own = DB && DB.settings.voice && DB.settings.voice[lang];
  return (own && vs.find(v => v.name === own)) || vs[0] || null;
}
const VOICE_TRY = { sv:'Hej! Så här låter jag när jag läser en text för dig.', es:'¡Hola! Así sueno cuando te leo un texto.' };
function voiceRows(){
  if (!canSpeak()) return '';
  const row = l => { const vs = voicesFor(l), v = voiceFor(l), names = [...new Set(vs.map(x => str(x.name)))];
    const pick = names.length > 1 ? `<select data-voice="${l}" aria-label="Stimme für ${LANG[l].deName}">${names.map(n => `<option${v.name === n ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>` : `<span class="rd">${v ? esc(v.name || 'Stimme des Geräts') : 'Keine Stimme gefunden'}</span>`;
    return `<div class="row static vrow"><span class="txt"><span class="rt">${LANG[l].deName}</span>${pick}</span>${v ? speakBtn(VOICE_TRY[l], l) : ''}</div>`; };
  const phone = /android/i.test(navigator.userAgent || '');
  return `<h2 class="grp">Stimmen</h2><div class="rows">${row('sv')}${row('es')}</div>${phone ? '<p class="setl-n">Eine andere Stimme je Sprache wählst du in den Einstellungen des Handys unter „Sprachausgabe“.</p>' : ''}${tonNote()}`;
}
/* Was gerade klingt (seit 26.12.16): der Text und ob langsam. Jede Taste, die genau diesen Text vorliest (data-text), trägt
   solange .on: einen Hof in der Sprachfarbe, am Lautsprecher bewegen sich die Wellen (style.css, „Ton“). Vorher zeigte keine
   Vorlese-Taste, dass gesprochen wird, auch nicht bei der vorgelesenen Lösung. Gemalt wird nach jedem Zeichnen neu (renderPopup),
   weil die Tasten dabei neu entstehen. soundOn gibt die Funktion zurück, die genau diesen Ton wieder abmeldet; ein späterer
   Ton lässt sich von einem früheren nicht abmelden. Manche Stimmen melden kein Ende: Darum sieht ein Wächter alle 300 ms nach,
   ob die Sprachausgabe noch spricht (setTimeout statt setInterval: Die Testumgebung kennt nur das eine). */
const SND = { text:'', slow:false, n:0, watch:0 };
function paintSound(){
  document.querySelectorAll('button[data-text]').forEach(b => {
    b.classList.toggle('on', !!SND.text && b.dataset.text === SND.text && (b.dataset.rate == null || (Number(b.dataset.rate) < 0.8) === SND.slow));
  });
}
function soundOn(text, slow){
  const n = ++SND.n; SND.text = text || ''; SND.slow = !!slow; clearTimeout(SND.watch); paintSound();
  const off = () => { if (SND.n !== n) return; SND.n++; SND.text = ''; clearTimeout(SND.watch); paintSound(); };
  off.live = () => SND.n === n;
  return off;
}
function soundOff(){ SND.n++; SND.text = ''; clearTimeout(SND.watch); paintSound(); }
// Jeden laufenden Ton beenden, Aufnahme wie Sprachausgabe
function stopSound(){ pauseClip(); if (S.text && S.text.ton && S.text.playing) { stopReading(); setTimeout(() => { if (S.view === 'text') render(); }, 0); }
  if (S.tell && S.tell.ton && S.tell.playing) { tellStop(); setTimeout(() => { if (S.view === 'tell') render(); }, 0); }
  if (S.dlg && S.dlg.playing) { dlgStop(); setTimeout(dlgDraw, 0); }
  try { if (canSpeak()) speechSynthesis.cancel(); } catch (e) {} soundOff(); }
// ev (optional): start(), end(fehler), word(Zeichenposition) für Messung und Mitlesen
function speak(text, lang, rate, ev){
  if (!canSpeak()) { if (ev) ev.end(true); return; }
  try {
    stopSound();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LANG[lang].tts; u.rate = rate || voiceRate(lang);
    const v = voiceFor(lang); if (v) u.voice = v;
    const off = soundOn(text, u.rate < 0.8);
    // Wächter: Hat die Stimme begonnen, heißt dreimal Stille hintereinander (900 ms) fertig. Bis dahin darf sie gut vier Sekunden
    // brauchen (Stimmen laden beim ersten Mal), danach gilt der Versuch als gescheitert
    let started = false, idle = 0;
    const look = () => { if (!off.live()) return; idle = speechSynthesis.speaking || speechSynthesis.pending ? 0 : idle + 1; if (idle >= (started ? 3 : 14)) off(); else SND.watch = setTimeout(look, 300); };
    SND.watch = setTimeout(look, 300);
    u.onstart = () => { started = true; idle = 0; if (ev) ev.start('tts'); };
    u.onend = () => { off(); if (ev) ev.end(false); };
    u.onerror = () => { off(); if (ev) ev.end(true); };
    if (ev) u.onboundary = e => { if (!e.name || e.name === 'word') ev.word(e.charIndex); };
    speechSynthesis.speak(u);
  } catch (e) { soundOff(); if (ev) ev.end(true); }
}
const ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path class="sw1" d="M16.3 8.6a4.8 4.8 0 0 1 0 6.8"/><path class="sw2" d="M18.9 6a8.4 8.4 0 0 1 0 12"/></g></svg>';
const speakItemBtn = item => (item.tal || (item.tat && item.tat.audio) ? `<button type="button" class="speak native" data-a="speakItem" data-id="${esc(item.id)}" data-text="${esc(item.target)}" aria-label="Aufnahme abspielen">${ICON}</button>` : speakBtn(item.target, item.lang));
const speakBtn = (text, lang) => (canSpeak() ? `<button type="button" class="speak" data-a="speak" data-lang="${lang}" data-text="${esc(text)}" aria-label="Vorlesen">${ICON}</button>` : '');
const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
/* ---------- Spracherkennung (Chrome, online): beim Nachsprechen und zum Sprechen von Antworten ---------- */
const SRec = window.SpeechRecognition || window.webkitSpeechRecognition;
const canListen = () => !!SRec;
let activeRec = null;
// onInterim (optional): Zwischenstand beim Sprechen, für Rückmeldung in Echtzeit
function listen(lang, done, onInterim){
  if (!SRec) return done({ ok:false, err:'unsupported' });
  if (activeRec) { try { activeRec.abort(); } catch (e) {} }
  const rec = new SRec();
  rec.lang = LANG[lang].tts; rec.interimResults = !!onInterim; rec.maxAlternatives = 4; rec.continuous = false;
  let fin = false;
  const end = r => { if (fin) return; fin = true; activeRec = null; done(r); };
  rec.onresult = e => {
    const r = e.results[0];
    if (onInterim && !r.isFinal) { try { onInterim(r[0].transcript); } catch (x) {} return; }
    end({ ok:true, alts:Array.from(r).map(a => a.transcript) });
  };
  rec.onerror = e => end({ ok:false, err:e.error || 'error' });
  rec.onend = () => end({ ok:false, err:'no-speech' });
  try { rec.start(); activeRec = rec; } catch (e) { end({ ok:false, err:'busy' }); }
}
// Gesperrtes Mikrofon: eine Meldung für Diktieren, Spracherkennung und Nachsprechen (MIC_ERR in part_shadow.js)
const MIC_BLOCKED = 'Das Mikrofon ist für Tagwerk gesperrt. Erlaube es in den Einstellungen der Seite (Symbol links neben der Adresse) und tipp dann noch einmal.';
const LISTEN_ERR = {
  'not-allowed':MIC_BLOCKED,
  'service-not-allowed':'Die Spracherkennung ist hier nicht verfügbar.',
  network:'Die Spracherkennung braucht Internet.',
  'no-speech':'Nichts gehört. Tipp noch einmal und sprich direkt los.',
  'audio-capture':'Kein Mikrofon gefunden.',
  unsupported:'Dieser Browser hat keine Spracherkennung. In Chrome geht es.'
};
// Zahlen als Ziffer oder Wort gelten gleich (die Erkennung schreibt oft „3“ statt „tre“)
const NUM_WORDS = {
  sv:{ 1:['en', 'ett'], 2:['två'], 3:['tre'], 4:['fyra'], 5:['fem'], 6:['sex'], 7:['sju'], 8:['åtta'], 9:['nio'], 10:['tio'], 11:['elva'], 12:['tolv'], 15:['femton'], 20:['tjugo'], 30:['trettio'], 100:['hundra'] },
  es:{ 1:['uno', 'un', 'una'], 2:['dos'], 3:['tres'], 4:['cuatro'], 5:['cinco'], 6:['seis'], 7:['siete'], 8:['ocho'], 9:['nueve'], 10:['diez'], 11:['once'], 12:['doce'], 15:['quince'], 20:['veinte'], 30:['treinta'], 100:['cien'] }
};
const numSame = (a, b, lang) => a === b || Object.values(NUM_WORDS[lang]).some(ws => ws.includes(a) && ws.includes(b));
