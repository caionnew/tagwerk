// Lädt die App-Quellen ohne Browser in eine VM. Oberflächenfunktionen werden durch leere Platzhalter ersetzt,
// damit Logik (Generatoren, Auswahl, Prüfung, Statistik) direkt testbar ist.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { ORDER } = require('../../tools/build.js');
const SRC = path.join(__dirname, '..', '..', 'src');
function loadApp({ voices = false, exclude = ['js/part_events.js'] } = {}){
  const store = {};
  const speech = voices ? { getVoices:() => [{ lang:'sv-SE' }, { lang:'es-ES' }], speak(){}, cancel(){} } : undefined;
  const Utter = voices ? function(){} : undefined;
  const sandbox = {
    console, Math, Date, URL, setTimeout:() => 0, clearTimeout(){},
    window:{ scrollTo(){}, speechSynthesis:speech, SpeechSynthesisUtterance:Utter, matchMedia:() => ({ matches:false, addEventListener(){} }) },
    speechSynthesis:speech, SpeechSynthesisUtterance:Utter,
    document:{ getElementById:() => null, querySelector:() => null, querySelectorAll:() => [], addEventListener(){}, documentElement:{ classList:{ add(){}, remove(){} }, scrollHeight:0 } },
    localStorage:{ getItem:k => (k in store ? store[k] : null), setItem:(k, v) => { store[k] = String(v); }, removeItem:k => { delete store[k]; } },
    navigator:{ onLine:false }, location:{ search:'' }
  };
  vm.createContext(sandbox);
  const code = ORDER.filter(f => !exclude.includes(f)).map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
  const stubs = 'function render(){} function renderPopup(){} function goView(v){ S.view = v; } function note(){}';
  vm.runInContext(`${code}\n${stubs}\nbuildGloss(); buildBank();\nglobalThis.__get = n => eval(n); globalThis.__setDB = d => { DB = d; };`, sandbox, { filename:'tagwerk-test-bundle.js' });
  return {
    get:name => sandbox.__get(name),
    run:code => vm.runInContext(code, sandbox),
    setDB:d => sandbox.__setDB(d),
    store
  };
}
// Vergleich der Stellen in Rückmeldung oder Rundenende: „− getippt: …“, „+ richtig: …“
const plain = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
const cmpRows = html => [...html.matchAll(/<dt class="(w-extra|w-fix)[^>]*>(.*?)<\/dt><dd[^>]*>(.*?)<\/dd>/g)].map(m => `${m[1] === 'w-extra' ? '−' : '+'} ${plain(m[2])}: ${plain(m[3])}`);
// Regel oder Thema am Fuß der Karte: ['Regel', id] nach einem Fehler, ['Thema', id] klein nach einer richtigen Antwort
const ruleOf = html => { const m = html.match(/<button[^>]*class="fbrule"[^>]*data-t="([^"]+)"><span class="fbr-k">([^<]+)</); if (m) return [m[2], m[1]]; const n = html.match(/<p class="src">Thema: <button[^>]*data-t="([^"]+)"/); return n ? ['klein', n[1]] : null; };
module.exports = { loadApp, SRC, cmpRows, ruleOf };
