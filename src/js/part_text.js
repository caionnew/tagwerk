/* ---------- Satzzeichen und Wortgrenzen ----------
   Eine Stelle für Prüfung, Wörterbuch, Wortkästchen und Anzeige. Beim Vergleichen zählen Satzzeichen nicht; der Doppelpunkt
   nur am Wortende, denn im Schwedischen gehört er ins Wort (tv:n, USA:s). Apostroph und Bindestrich gehören immer zum Wort. */
const P_OPEN = '¿¡"„“”«»(';        // vor einem Wort (Schwedisch öffnet mit ” oder », seit 24.136.0)
const P_CLOSE = '.!?,;:"„“”»)…';   // nach einem Wort
const P_INV = '¿¡';                // spanische Frage und Ausruf am Satzanfang
const P_STOP = '.!?';              // Satzende
const P_END = P_STOP + '…';        // Satzende, auch mit Auslassungszeichen
const P_PAUSE = ',;:–—';           // Pause im Satz (Komma, Doppelpunkt, Gedankenstrich)
const rxSet = s => `[${s.replace(/[\\\]^-]/g, '\\$&')}]`;
const RX_PUNCT = new RegExp(`${rxSet('.!?¡¿,;"„“”«»()…–—')}|:(?=\\s|$)`, 'g');
const RX_EDGE = new RegExp(`^${rxSet(P_OPEN)}+|${rxSet(P_CLOSE)}+$`, 'g');
const RX_PARTS = new RegExp(`^(${rxSet(P_OPEN)}*)([^]*?)(${rxSet(P_CLOSE)}*)$`);
const RX_ENDS = new RegExp(`${rxSet(P_END)}$`);
const str = s => (s == null ? '' : String(s));
// Ergebnis je Wort merken (seit 27.1.14): Die Satzbank hat rund 15 000 verschiedene Wörter, gefragt wird beim Erzeugen der Fassungen
// einige Hunderttausend Mal. Voll heißt leeren, dann wächst nichts
const perWord = (fn, max = 20000) => { let m = new Map(); return w => { const k = str(w); let v = m.get(k); if (v === undefined) { if (m.size >= max) m = new Map(); m.set(k, v = fn(k)); } return v; }; };
// Satz ohne Satzzeichen, an ihrer Stelle ein Leerzeichen (Vergleiche, Wortlisten)
const unpunct = s => str(s).replace(RX_PUNCT, ' ');
// Wort ohne Satzzeichen, auch innen (Schlüssel für den Vergleich einzelner Wörter)
const punctKey = w => str(w).replace(RX_PUNCT, '');
// Wort ohne Satzzeichen davor und danach (Nachschlagen, Anzeige)
const wordCore = perWord(w => w.replace(RX_EDGE, ''));
// Wort in Zeichen davor, Kern und Zeichen danach (¿Qué → ¿ · Qué, tv:n. → tv:n · .)
const wordParts = perWord(w => { const m = RX_PARTS.exec(w); return Object.freeze({ pre:m[1], core:m[2], post:m[3] }); });
// Abkürzungen mit Punkt beenden keinen Satz (Vi åker kl. sex.)
const ABBREV = new Set(['kl.', 't.ex.', 'bl.a.', 'ca.', 'p.g.a.', 'dvs.', 'sr.', 'sra.', 'dr.', 'dra.', 'aprox.']);
const endsSentence = w => RX_ENDS.test(str(w)) && !ABBREV.has(str(w).toLowerCase());
