// Spanisch: Nebensatz und Zeitangabe vorn oder hinten (seit 24.137.0, esReorder in part_head.js). Die Vorab-Prüfung vom
// 10.12. fand 31 von 154 richtigen, aber als falsch gewerteten Fassungen, die nur in der Wortstellung abwichen.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
const run = code => { const v = app.run(code); return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const reorder = s => run(`esReorder(${JSON.stringify(s)}, () => false)`);
const judge = (target, input) => run(`(() => { const it = BANK.es.find(i => i.target === ${JSON.stringify(target)});
  const ex = { type:'free', id:it.id, norm:'es' }; const j = judgeX(${JSON.stringify(input)}, answersFor(ex), 'es', judgeOpts(ex)); return j && j.res; })()`);

test('Nebensatz und Zeitangabe wechseln die Seite', () => {
  const cases = [
    ['Si no lloviera, saldríamos a pasear.', 'Saldríamos a pasear si no lloviera.'],
    ['Se puso rojo cuando ella lo miró.', 'Cuando ella lo miró, se puso rojo.'],
    ['Cuando sonó la alarma, serían más o menos las cuatro de la madrugada.', 'Serían más o menos las cuatro de la madrugada cuando sonó la alarma.'],
    ['Por mucho que lo intente, no consigo entenderlo.', 'No consigo entenderlo por mucho que lo intente.'],
    ['Los niños se pusieron muy contentos al ver la nieve.', 'Al ver la nieve, los niños se pusieron muy contentos.'],
    ['Me llamó justo cuando salía de casa.', 'Justo cuando salía de casa, me llamó.'],
    ['Se quedó embarazada poco después de la boda.', 'Poco después de la boda, se quedó embarazada.'],
    // Angabe vorn mit Komma; ohne Komma nur feste Formen, und nur vor Pronomen, Begleiter, Verneinung oder Verb
    ['Con los años, mi padre se ha vuelto muy paciente.', 'Mi padre se ha vuelto muy paciente con los años.'],
    ['Después del accidente se quedó ciego.', 'Se quedó ciego después del accidente.'],
    ['En el examen me quedé en blanco.', 'Me quedé en blanco en el examen.'],
    ['Después del trabajo estoy hecho polvo.', 'Estoy hecho polvo después del trabajo.'],
    ['De repente se apagó la luz.', 'Se apagó la luz de repente.'],
    // Zeitangabe hinten nach vorn
    ['Se quedó viuda a los treinta años.', 'A los treinta años, se quedó viuda.'],
    ['Mi abuela se puso enferma el invierno pasado.', 'El invierno pasado, mi abuela se puso enferma.'],
    ['Visité a mi abuela ayer.', 'Ayer visité a mi abuela.'],
    ['Te lo daré mañana.', 'Mañana te lo daré.'],
    // Komma nur direkt vor dem Nebensatz, davor ein Hauptsatz mit Verb (seit 24.137.2)
    ['Llegó a ser ministro, aunque venía de una familia humilde.', 'Aunque venía de una familia humilde, llegó a ser ministro.'],
    // desde que; nach einem Begleiter ist ein Wort ein Nomen, auch wenn es wie ein Verb aussieht (el cierre) (seit 24.137.3)
    ['Desde que es famoso, se ha vuelto insoportable.', 'Se ha vuelto insoportable desde que es famoso.'],
    ['Con el cierre de la fábrica, cientos de personas se quedaron sin trabajo.', 'Cientos de personas se quedaron sin trabajo con el cierre de la fábrica.']
  ];
  for (const [s, r] of cases) assert.deepEqual(reorder(s), [r], s);
});

test('Nicht umgestellt: indirekte Frage, Hervorhebung, feste Wendungen, Fragen, Diskursmarker', () => {
  [
    'No sé si viene mañana.', 'Pregúntale a tu hermana si las quiere antes de tirar las revistas.', 'A ver si mañana hace sol.',
    'Fue entonces cuando lo entendí.', 'Voy al cine de vez en cuando.', 'Habla como si fuera rico.',
    'Sin embargo, no vino nadie.', 'En mi vida me he reído tanto.', 'Antes de que se me olvide, el lunes la oficina estará cerrada.',
    '¿Qué dirías tú si estuvieras en mi lugar?', 'Antes los periódicos se imprimían cada noche, hoy muchos solo existen en internet.',
    'En el examen de matemáticas me quedé en blanco.', 'Me gusta sobre todo cuando llueve.',
    // vor dem Komma kein Hauptsatz; mañana als Morgen des Tages oder nach einem Infinitiv; ojalá leitet einen Nebensatz ein
    'De niña, siempre que llovía me sentaba a leer junto a la ventana.', 'Me levanto temprano por la mañana.', 'Lo hago pasado mañana.',
    'Sería mejor ir mañana.', 'Ojalá no llueva mañana.'
  ].forEach(s => assert.deepEqual(reorder(s), [], s));
});

test('Nicht über y, pero oder einen Nebensatz hinweg: Die Angabe gilt vielleicht nur für einen Teil', () => {
  [
    'La semana pasada perdí el pasaporte y esta mañana lo he encontrado debajo de la cama.',
    'De repente sonó el timbre y todos se callaron.',
    'Esta mañana Lucía ha dado la presentación que preparó la semana pasada.',
    'Dudo que el ayuntamiento consiga reducir la contaminación antes de 2030.',
    'Me dijo que lo haría cuando pudiera.',
    'Es que el portero no estaba cuando llegó el paquete.',
    // Dauer davor (poco tiempo después): Wo sie beginnt, ist unsicher
    'Se quedó embarazada poco tiempo después de la boda.',
    // zwei Zeitangaben: Die verschobene käme neben die andere
    'La semana pasada se jubiló el director después de cuarenta años en la empresa.',
    // „mucho“ vor cuando gehört zum Hauptsatz
  ].forEach(s => assert.deepEqual(reorder(s), [], s));
  assert.deepEqual(reorder('Los niños se alegraron mucho cuando vieron la nieve.'), ['Cuando vieron la nieve, los niños se alegraron mucho.']);
});

test('Beim Übersetzen: auch umgestellte Kombinationen gelten, Namen bleiben groß, Schwedisch bleibt, wie es ist', () => {
  // Leía … ist eine Alternative, die Umstellung erzeugt die App
  const it = run(`(() => { const i = BANK.es.find(x => x.target === 'Estaba leyendo cuando sonó el teléfono.'); return { made:i.made }; })()`);
  assert.ok(it.made.includes('Cuando sonó el teléfono, leía.'));
  assert.equal(judge('Estaba leyendo cuando sonó el teléfono.', 'Cuando sonó el teléfono leía'), 'ok');
  // Kombination (tras, la discusión) und dann umgestellt
  assert.equal(judge('Después de la pelea dejaron de hablarse.', 'Dejaron de hablarse tras la discusión.'), 'ok');
  assert.equal(judge('Si no fuera tan terco, ya nos habríamos puesto de acuerdo.', 'Ya nos hubiéramos puesto de acuerdo si él no fuese tan obstinado.'), 'ok');
  // Umgestellt, aber falsch bleibt falsch
  assert.equal(judge('Si no lloviera, saldríamos a pasear.', 'Saldríamos a pasear si no llueve.'), 'bad');
  assert.deepEqual(run(`esReorder('Cuando llegó Lucía, empezamos a cenar.', w => wordCore(w) === 'Lucía')`), ['Empezamos a cenar cuando llegó Lucía.']);
  assert.deepEqual(run(`esReorder('Lucía llegó cuando ya cenábamos.', w => wordCore(w) === 'Lucía')`), ['Cuando ya cenábamos, Lucía llegó.']);
  assert.deepEqual(run(`altsMade('sv', 'När jag kom hem, åt vi middag.', ['Vi åt middag när jag kom hem.'], [], {})`), []);
});

// „hace“ mit Zeitspanne (vor drei Monaten) und „desde hace“ (seit), seit 24.145.0: Die Vorab-Prüfung vom 13.12. fand 3 Fassungen,
// die nur daran scheiterten. „hace“ ist selbst ein Verb, darum eigene Erkennung (esHace).
test('hace und desde hace mit Zeitspanne wechseln die Seite', () => {
  const cases = [
    ['Nos casamos hace dos años.', 'Hace dos años, nos casamos.'],
    ['Hace tres meses abrieron un restaurante nuevo en mi calle.', 'Abrieron un restaurante nuevo en mi calle hace tres meses.'],
    ['Hace tres meses, abrieron un restaurante nuevo en mi calle.', 'Abrieron un restaurante nuevo en mi calle hace tres meses.'],
    // nach einem Infinitiv: Die Angabe liegt zurück und gehört zum gebeugten Verb
    ['Dejé de fumar hace un año.', 'Hace un año, dejé de fumar.'],
    ['Está despierta desde hace horas.', 'Desde hace horas, está despierta.'],
    ['Desde hace años se dedica a la protección de las tortugas marinas.', 'Se dedica a la protección de las tortugas marinas desde hace años.'],
    ['Lo vi hace ya un par de semanas.', 'Hace ya un par de semanas, lo vi.'],
    ['Lo vi hace más de diez años.', 'Hace más de diez años, lo vi.'],
    ['Hace poco me mudé a Madrid.', 'Me mudé a Madrid hace poco.'],
    ['Lo dejé hace mucho tiempo.', 'Hace mucho tiempo, lo dejé.']
  ];
  for (const [s, r] of cases) assert.deepEqual(reorder(s), [r], s);
  [
    // Hauptsatz mit que; Wetter; „lo hace poco“ (macht es selten); hace mucho vor einem Nomen; „hace“ mit Komma als eigener Satz
    'Hace dos años que nos casamos.', 'Hace tres años que vivo aquí.', 'Mi hermano lo hace poco.', 'Hace un tiempo horrible.',
    'Hace mucho frío en la calle.', 'Hace frío, abrígate.', 'Llévate un abrigo, hace frío.',
    // Angabe in der Mitte oder nur für einen Teil
    'Se conocieron hace un mes y hoy se han comprometido.', 'Hace un momento ha dimitido el alcalde, según la radio.'
  ].forEach(s => assert.deepEqual(reorder(s), [], s));
  assert.equal(judge('Conocí a mi pareja en un curso de baile hace diez años.', 'Hace diez años conocí a mi pareja en un curso de baile'), 'ok');
  assert.equal(judge('Vivo aquí desde hace tres años.', 'Desde hace tres años vivo aquí'), 'ok');
  // „Vivo aquí hace tres años“ (lateinamerikanisch: seit) vorn hieße „vor drei Jahren“: ausgeschlossen
  assert.equal(judge('Vivo aquí desde hace tres años.', 'Hace tres años, vivo aquí'), 'bad');
});
