// Feste Uhr für die Einheitstests (seit 28.12.): Jeder Lauf beginnt am 29.12.2026 um 12 Uhr in Berlin und läuft von da normal weiter, hier wie
// auf GitHub. Vorher hing am Kalender, ob ein Test grün war (Monatsanfang, Neujahr, „jeden fünften Tag“), und ein roter hält die
// Veröffentlichung auf. Geladen nur von tools/unit.js: Browser-Tests und Werkzeuge laden dieselbe App-Hilfe, brauchen aber die echte Uhr. Soll ein anderer Tag geprüft werden, steht er im Test (Regeln nehmen den Tag als Wert, etwa formOut).
process.env.TZ = 'Europe/Berlin';
const Real = Date, off = Real.parse('2026-12-29T12:00:00+01:00') - Real.now();
globalThis.Date = class Date extends Real { constructor(...a){ if (a.length) super(...a); else super(Real.now() + off); } static now(){ return Real.now() + off; } };
