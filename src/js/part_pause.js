/* ---------- Vorarbeit in der Pause (seit 27.1.14) ----------
   Manches ist teuer und wird einmal je Start gebraucht: die Formen aller Verben, „Fehler finden“ aus der Satzbank, die deutschen
   Wörter für die Erklärungen. Bis 27.1.13 rechnete die App es am Stück, kurz nach dem ersten Bild oder mitten in der Runde, und
   antwortete so lange nicht (auf einem Mittelklasse-Handy rund eine halbe bis eine Sekunde). Jetzt ist jede dieser Vorarbeiten ein
   Generator: In der Pause kommt sie in Häppchen voran (inRest), und wer sie vorher braucht, rechnet nur den Rest (all). */
function inSteps(gen){
  let it = null, done = false, busy = false;
  // busy: Die Vorarbeit fragt unterwegs selbst nach ihrem Ergebnis (lookupWord in glossSteps); dann gilt, was schon da ist
  const step = () => { if (done || busy) return true; busy = true; try { it = it || gen(); done = !!it.next().done; } catch (e) { done = true; throw e; } finally { busy = false; } return done; };
  return { step, all(){ while (!step()); } };
}
const REST_MS = 8;
// Arbeitet die Liste ab, sobald der Browser nichts zu tun hat: je Pause höchstens REST_MS, dann ist wieder Platz für einen Tipp
function inRest(jobs){
  const rest = typeof requestIdleCallback === 'function' ? f => requestIdleCallback(f, { timeout:1000 }) : f => setTimeout(f, 20);
  const go = () => {
    // Nicht nach der gemeldeten Restzeit: Sie ist unter Last oft 0, dann käme nichts voran
    const end = performance.now() + REST_MS;
    // Ein Fehler wirft nur seine eigene Vorarbeit hinaus
    try { do if (jobs[0].step()) jobs.shift(); while (jobs.length && performance.now() < end); }
    catch (e) { jobs.shift(); throw e; }
    finally { if (jobs.length) rest(go); }
  };
  if (jobs.length) rest(go);
}
