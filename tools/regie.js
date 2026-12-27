// Wer liest welchen Lesetext, und wie (für tools/vertonen.js, seit 26.12.50). Je Text: Stimme und Ton in wenigen englischen Worten.
// Stimmen: die 30 aus der Doku der Gemini API (Kore, Charon, Puck …), auch Kennungen aus deren größerer Bibliothek.
// Der Ton beschreibt die Haltung über den ganzen Text. Laut Doku kurz halten, keine Eigenschaften der Person (Alter, Akzent) und keine
// Mahnungen („gleichmäßig sprechen“), die machen es schlechter. vor: Zeichen vor einem Satz (Nummer ab 0), nur <short pause>, <chuckle> …
// Ändert sich eine Zeile, nimmt der nächste Lauf genau diesen Text neu auf. Die Erzähler wechseln, benachbarte Texte haben verschiedene.
const MODEL = 'gemini-3.8-flash-tts', CHECK = 'gemini-3.8-flash';
const LANGS = { sv:'sv-SE', es:'es-ES' };
const REGIE = {
  // Schwedisch
  'sv:barplockarna':['Iapetus', 'calm investigative radio report, controlled indignation'],
  'sv:vasaforhoret':['Charon', 'true-crime storyteller, quiet tension, unhurried', { 19:'<short pause>' }],
  'sv:tvattstugan':['Sulafat', 'dry humour, affectionate, observant'],
  'sv:pomperipossa':['Aoede', 'lively anecdote, a little mischievous'],
  'sv:burken':['Kore', 'deadpan comic story told among friends, relaxed', { 21:'<short pause>' }],
  'sv:algtestet':['Orus', 'brisk and curious, building suspense'],
  'sv:hoahoa':['Vindemiatrix', 'warm portrait, gentle smile'],
  'sv:offentlighet':['Rasalgethi', 'clear explanation, engaged'],
  'sv:grannenslon':['Achird', 'conversational, amused'],
  'sv:kiruna':['Gacrux', 'thoughtful documentary, a little melancholy'],
  'sv:samer':['Schedar', 'serious documentary, respectful'],
  'sv:friskolor':['Erinome', 'balanced current-affairs report, attentive'],
  'sv:nato':['Alnilam', 'sober history programme, measured'],
  'sv:systembolaget':['Callirrhoe', 'easy-going, wry'],
  'sv:miljonprogrammet':['Umbriel', 'reflective documentary, matter-of-fact'],
  'sv:dagenh':['Laomedeia', 'cheerful retelling, sense of occasion'],
  'sv:kalleanka':['Autonoe', 'cosy, fond, slightly amused'],
  'sv:studentflak':['Zephyr', 'bright and energetic'],
  'sv:almedalen':['Sadaltager', 'knowledgeable, relaxed summer radio'],
  'sv:vargen':['Algenib', 'nature documentary, low and intent'],
  'sv:vasaloppet':['Fenrir', 'gripping sports history, spirited'],
  'sv:alvamyrdal':['Despina', 'thoughtful portrait, balanced'],
  'sv:meankieli':['Achernar', 'soft, personal, quietly proud'],
  // Spanisch
  'es:sevendepueblo':['Iapetus', 'curious reportage, slightly ironic'],
  'es:irulegi':['Sadaltager', 'intrigued, savouring a mystery'],
  'es:inocentes':['Puck', 'playful, conspiratorial'],
  'es:casco':['Aoede', 'vivid reportage, admiring'],
  'es:flechas':['Achird', 'warm storyteller, light humour'],
  'es:diego':['Callirrhoe', 'amused nature story, tender'],
  'es:lizarraga':['Charon', 'quiet irony, unhurried, intimate radio story', { 16:'<short pause>' }],
  'es:desfile':['Laomedeia', 'lively, tongue-in-cheek'],
  'es:entierrotomate':['Kore', 'mock-solemn comic story, relaxed', { 19:'<short pause>' }],
  'es:hora':['Zubenelgenubi', 'casual, puzzled amusement'],
  'es:memoria':['Schedar', 'grave documentary, restrained'],
  'es:marmenor':['Erinome', 'concerned environmental report, clear'],
  'es:once':['Sulafat', 'warm, respectful'],
  'es:chile':['Alnilam', 'serious current-affairs report, measured'],
  'es:uruguay':['Umbriel', 'relaxed explanation, curious'],
  'es:bolivia':['Despina', 'attentive documentary, even-handed'],
  'es:barcelona':['Autonoe', 'engaged city report'],
  'es:eccehomo':['Vindemiatrix', 'fond, gently comic'],
  'es:uvas':['Zephyr', 'festive, bright'],
  'es:silbo':['Algieba', 'soft wonder'],
  'es:lince':['Algenib', 'nature documentary, low and hopeful'],
  'es:cholitas':['Sadachbia', 'spirited, crowd excitement kept under control'],
  'es:campoamor':['Gacrux', 'dignified portrait, underlying urgency'],
  'es:ratonperez':['Autonoe', 'fairy-tale tone, playful'],
  'es:mate':['Rasalgethi', 'sociable, relaxed']
};
/* Nacherzählen (seit 26.12.52): kurze Geschichten, drei je Anfrage, denn gezählt werden Anfragen, nicht Zeichen (ohne Kosten zehn am Tag).
   Was zusammen aufgenommen wird, hat eine Stimme und einen Ton, darum nach Stimmung sortiert: [Stimme, Ton, Kennungen]. */
const NACHERZAEHLEN = {
  sv:[['Gacrux', 'quiet suspense, thoughtful', ['gruva', 'ballong', 'gisslan']],
    ['Achird', 'dry anecdotes, amused', ['viking', 'ran', 'kung']],
    ['Iapetus', 'matter-of-fact, lightly surprised', ['balte', 'ubat', 'kamera']],
    ['Aoede', 'light and curious, smiling', ['kaffe', 'skala', 'potatis']]],
  es:[['Sulafat', 'warm anecdotes, amused', ['sodeto', 'novela', 'dali']],
    ['Achird', 'dry irony, relaxed', ['codice', 'lijar', 'torero']],
    ['Despina', 'attentive, quietly admiring', ['reiche', 'meninas', 'vacuna']],
    ['Umbriel', 'relaxed storyteller, lightly ironic', ['korda', 'baler', 'ecuador']]]
};
// Reihen: ein Erzähler je Reihe, zwei Teile je Anfrage
const REIHEN = {
  'sv:palme':['Orus', 'restrained documentary, quiet tension'],
  'sv:tvamammor':['Sulafat', 'tender and restrained'],
  'sv:beredskap':['Alnilam', 'sober wartime documentary, close to people'],
  'sv:hvad':['Callirrhoe', 'light and curious, wry'],
  'sv:amerika':['Vindemiatrix', 'warm storyteller, unhurried'],
  'es:los33':['Aoede', 'humane reportage, quiet urgency'],
  'es:transistores':['Algieba', 'late-night radio, low and tense'],
  'es:cuenca':['Charon', 'true-crime storyteller, measured'],
  'es:guerracasa':['Despina', 'intimate, thoughtful'],
  'es:guerralarga':['Schedar', 'history documentary, clear and restrained'],
  'es:sefarad':['Gacrux', 'reflective, gently melancholy']
};
/* Alltagssprache (seit 26.12.53): je Päckchen aus ALLTAG eine Stimme. Der Text für die Stimme steht dort schon verschliffen („Va ska ru
   göra“). min: Das zweite Modell schreibt „dom“ und „de“ durcheinander, darum reicht hier weniger Übereinstimmung. */
const ALLTAG = {
  sv:[['Zubenelgenubi', 'fast casual chat with a close friend, relaxed'], ['Laomedeia', 'fast casual chat with a close friend, lively']],
  es:[['Laomedeia', 'fast casual chat with a close friend, lively'], ['Zubenelgenubi', 'fast casual chat with a close friend, relaxed']],
  min:0.6,
  // Erst nach dem Hörtest aufnehmen (sein Einwand, 27.12.: Verwirrt „å“ für „att“ die Stimme, oder verschleift sie von selbst?). Bis dahin
  // lässt „Alles“ diese Sätze aus. Nach seiner Antwort: Schreibung in src/data/alltag.js anpassen, dann frei:true
  frei:false
};
/* Hörtest dazu: derselbe Satz in mehreren Schreibungen hintereinander, eine Stimme. Nur zum Anhören im Chat, die App benutzt ihn nicht.
   Je Satz: normal, dann mit üblichen gesprochenen Formen, im Schwedischen dann so weit wie möglich verschliffen. */
const HOERTEST = {
  voice:'Zubenelgenubi', style:'fast casual chat with a close friend, relaxed',
  sv:[['Vad ska du göra i kväll?', 'Va ska du göra ikväll?', 'Va ska ru göra ikväll?'],
    ['Jag orkar inte gå ut och handla nu.', 'Jag orkar inte gå ut å handla nu.', 'Ja orkar inte gå ut å handla nu.'],
    ['Har du sett någon av dem?', 'Har du sett nån av dom?', 'Ha ru sett nån av dom?'],
    ['Glöm inte att låsa när du går.', 'Glöm inte å låsa när du går.', 'Glöm inte å låsa när ru går.'],
    ['De sa att de skulle komma vid sju.', 'Dom sa att dom skulle komma vid sju.', 'Dom sa att dom sku komma vid sju.'],
    ['Det är något konstigt med bilen.', 'Det är nåt konstigt med bilen.', 'Det e nåt konstigt me bilen.']],
  es:[['¿Qué ha pasado? Tienes mala cara.', '¿Qué ha pasao? Tienes mala cara.'],
    ['Estoy cansado de decírselo.', 'Estoy cansao de decírselo.'],
    ['No hay nada para cenar.', 'No hay na pa cenar.'],
    ['He estado todo el fin de semana en el sofá.', 'He estao to el fin de semana en el sofá.'],
    ['Se me ha olvidado el móvil.', 'Se me ha olvidao el móvil.'],
    ['¿Dónde has dejado el coche?', '¿Dónde has dejao el coche?']]
};
/* Postkarten (seit 26.12.54): je Absenderin eine Stimme, die sonst nirgends liest (Test) und die ganze Geschichte über bleibt. Zuerst ein
   Vorsprechen: zwei Stimmen lesen denselben erfundenen Kartentext, er sucht aus. Danach stimme eintragen und frei:true.
   Zweiter Eintrag einer Stimme: Ersatz, falls die Schnittstelle die Kennung aus der größeren Bibliothek nicht annimmt (der Ersatz liest auch anderswo: Bliebe es dabei, dort tauschen). */
const POSTKARTEN = {
  frei:false,
  sv:{ stimme:['Leda'], ton:'reading her own postcard to a friend, warm, a smile in the voice',
    vorsprechen:{ stimmen:[['Leda'], ['Pulcherrima']], text:'Hej! Jag sitter på ett kafé vid hamnen och väntar på bussen. Det blåser så mycket att måsarna flyger baklänges. I morse köpte jag en kanelbulle, och innan jag hann betala hade en mås snott den. Kvinnan i kassan skrattade och gav mig en ny. Så nu vet jag: här äter man inomhus. Kram!' } },
  es:{ stimme:['es-es-commercial-3', 'Zephyr'], ton:'reading her own postcard to a friend, warm, direct, a little dry',
    vorsprechen:{ stimmen:[['es-es-commercial-3', 'Zephyr'], ['es-es-techagent-5', 'Laomedeia']], text:'¡Hola! Te escribo desde una terraza del puerto. Hace tanto viento que las servilletas salen volando y el camarero corre detrás de ellas. He pedido un café solo y me ha traído también un trozo de tortilla: «Para que no te lleve el viento». Creo que me voy a quedar un rato más. ¡Un abrazo!' } }
};
// Die Probe: je Sprache ein trockener Spaß und eine ernstere Geschichte, zwei Stimmen, damit sich die Sprachen vergleichen lassen
const PROBE = ['sv:burken', 'sv:vasaforhoret', 'es:entierrotomate', 'es:lizarraga'];
module.exports = { MODEL, CHECK, LANGS, REGIE, NACHERZAEHLEN, REIHEN, ALLTAG, HOERTEST, POSTKARTEN, PROBE };
