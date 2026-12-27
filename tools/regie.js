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
  'sv:grannenslon':['Achird', 'conversational, amused, quick'],
  'sv:kiruna':['Gacrux', 'thoughtful documentary, a little melancholy'],
  'sv:samer':['Schedar', 'serious documentary, respectful'],
  'sv:friskolor':['Erinome', 'balanced current-affairs report, attentive, brisk'],
  'sv:nato':['Alnilam', 'sober history programme, measured'],
  'sv:systembolaget':['Callirrhoe', 'easy-going, wry, quick'],
  'sv:miljonprogrammet':['Umbriel', 'reflective documentary, matter-of-fact'],
  'sv:dagenh':['Laomedeia', 'cheerful retelling, sense of occasion, brisk'],
  'sv:kalleanka':['Autonoe', 'cosy, fond, slightly amused'],
  'sv:studentflak':['Zephyr', 'bright and energetic, fast'],
  'sv:almedalen':['Sadaltager', 'knowledgeable summer radio, brisk'],
  'sv:vargen':['Algenib', 'nature documentary, low and intent'],
  'sv:vasaloppet':['Fenrir', 'gripping sports history, spirited, fast'],
  'sv:alvamyrdal':['Despina', 'thoughtful portrait, balanced'],
  'sv:meankieli':['Achernar', 'soft, personal, quietly proud'],
  // Spanisch
  'es:sevendepueblo':['Iapetus', 'curious reportage, slightly ironic'],
  'es:irulegi':['Sadaltager', 'intrigued, savouring a mystery'],
  'es:inocentes':['Puck', 'playful, conspiratorial, quick'],
  'es:casco':['Aoede', 'vivid reportage, admiring'],
  'es:flechas':['Achird', 'warm storyteller, light humour'],
  'es:diego':['Callirrhoe', 'amused nature story, tender'],
  'es:lizarraga':['Charon', 'quiet irony, unhurried, intimate radio story', { 16:'<short pause>' }],
  'es:desfile':['Laomedeia', 'lively, tongue-in-cheek, quick'],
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
/* Alltagssprache (seit 26.12.53): je Päckchen aus ALLTAG eine Stimme. Spanisch bekommt die Stimme verschliffen zu lesen („cansao“) und
   dazu eine zweite, deutliche Fassung; Schwedisch verschleift sie bei normaler Schreibung von selbst (Hörtest vom 27.12.). min: Das
   zweite Modell schreibt „dom“ und „de“ durcheinander, darum reicht bei den verschliffenen weniger Übereinstimmung. */
const ALLTAG = {
  sv:[['Zubenelgenubi', 'fast casual chat with a close friend, relaxed'], ['Laomedeia', 'fast casual chat with a close friend, lively']],
  es:[['Laomedeia', 'fast casual chat with a close friend, lively'], ['Zubenelgenubi', 'fast casual chat with a close friend, relaxed']],
  deutlich:{ es:[['Laomedeia', 'friendly, clear and unhurried'], ['Zubenelgenubi', 'friendly, clear and unhurried']] },
  min:0.6
};
/* Postkarten (seit 26.12.54): je Absenderin eine Stimme, die sonst nirgends liest (Test) und die ganze Geschichte über bleibt. Ausgesucht
   hat er sie am 27.12. aus je zweien. Zweiter Eintrag: Ersatz, falls die Schnittstelle die Kennung aus der größeren Bibliothek nicht annimmt. */
const POSTKARTEN = {
  sv:{ stimme:['Leda'], ton:'reading her own postcard to a friend, warm, a smile in the voice' },
  es:{ stimme:['es-es-techagent-5', 'Pulcherrima'], ton:'reading her own postcard to a friend, warm, direct, a little dry' }
};
// Die Probe: je Sprache ein trockener Spaß und eine ernstere Geschichte, zwei Stimmen, damit sich die Sprachen vergleichen lassen
const PROBE = ['sv:burken', 'sv:vasaforhoret', 'es:entierrotomate', 'es:lizarraga'];
module.exports = { MODEL, CHECK, LANGS, REGIE, NACHERZAEHLEN, REIHEN, ALLTAG, POSTKARTEN, PROBE };
