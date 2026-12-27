/* ---------- Alltagssprache (seit 26.12.53) ----------
   Sätze, wie man sie unter Freunden spricht: och und att wie å, de und dem wie dom, cansao statt cansado. Gehört wird eine Aufnahme
   (tools/vertonen.js), geschrieben wird normal. {geschrieben|gesprochen}: links, was dasteht, rechts, was die Stimme zu lesen bekommt.
   {geschrieben~klingt}: Die Stimme liest links und spricht von selbst wie rechts (sein Urteil nach dem Hörtest vom 27.12.: Schwedisch
   verschleift sie von allein, Spanisch erst, wenn es so dasteht). Darum gibt es Spanisch zweimal, deutlich und verschliffen.
   Ohne Klammern reicht der Satz selbst: Er enthält Wörter, die gleich klingen und verschieden geschrieben werden (a ver, tuvo, haya).
   Je Sprache zwei Päckchen zu 20 für zwei Stimmen. Ein geänderter Satz macht die Aufnahme seines Päckchens ungültig, also gesammelt
   ändern; Neues als eigenes Päckchen anhängen (und in tools/regie.js eine Stimme dafür). */
const ALLTAG = {
  sv:[[
    ['{Vad~Va} ska du göra i kväll?', 'Was machst du heute Abend?'],
    ['Jag orkar inte gå ut {och~å} handla nu.', 'Ich habe jetzt keine Kraft mehr, einkaufen zu gehen.'],
    ['Har du sett {någon|nån} av {dem~dom}?', 'Hast du jemanden von ihnen gesehen?'],
    ['Det var {någon|nån} som ringde {och~å} frågade efter {dig~dej}.', 'Da hat jemand angerufen und nach dir gefragt.'],
    ['Vi satt {och~å} pratade halva natten.', 'Wir haben die halbe Nacht geredet.'],
    ['Glöm inte {att~å} låsa när du går.', 'Vergiss nicht abzuschließen, wenn du gehst.'],
    ['{De~Dom} sa att {de~dom} skulle komma vid sju.', 'Sie haben gesagt, dass sie gegen sieben kommen.'],
    ['Jag vet inte {vad~va} jag ska säga till {dem~dom}.', 'Ich weiß nicht, was ich ihnen sagen soll.'],
    ['Det är {något|nåt} konstigt med bilen.', 'Mit dem Auto stimmt etwas nicht.'],
    ['{Är~Ä} du säker på att det var i dag?', 'Bist du sicher, dass das heute war?'],
    ['Vi får se {vad~va} som händer {i morgon|imorron}.', 'Mal sehen, was morgen passiert.'],
    ['Den filmen är värd {att~å} se.', 'Der Film ist sehenswert.'],
    ['Hon har rest över hela världen.', 'Sie ist um die ganze Welt gereist.'],
    ['Det är svårt {att~å} sluta när man har börjat.', 'Es ist schwer aufzuhören, wenn man einmal angefangen hat.'],
    ['Ska vi ta {och~å} äta {något|nåt} först?', 'Sollen wir erst mal was essen?'],
    ['Hon bara skrattade {och~å} gick därifrån.', 'Sie hat nur gelacht und ist gegangen.'],
    ['Det finns inget {att~å} göra åt det.', 'Da kann man nichts machen.'],
    ['Vill du ha hjälp med {något|nåt}?', 'Brauchst du bei irgendwas Hilfe?'],
    ['Jag har inte sagt {något|nåt} till {dem~dom} än.', 'Ich habe ihnen noch nichts gesagt.'],
    ['Vi ses {sedan|sen}, jag måste springa.', 'Bis später, ich muss los.']
  ], [
    ['Har du hunnit prata med {dem~dom}?', 'Bist du schon dazu gekommen, mit ihnen zu reden?'],
    ['Jag håller på {att~å} bli tokig på grannarna.', 'Die Nachbarn machen mich noch wahnsinnig.'],
    ['{De~Dom} två har känt {varandra|varann} {sedan|sen} skolan.', 'Die beiden kennen sich seit der Schule.'],
    ['Det var inte så {roligt~rolit} som jag trodde.', 'Es war nicht so lustig, wie ich dachte.'],
    ['Ring {mig~mej} när du är inne i stan.', 'Ruf mich an, wenn du in der Stadt bist.'],
    ['{Vad~Va} är det för {något|nåt}?', 'Was ist das denn?'],
    ['Jag tror inte han kommer i dag, han lät trött.', 'Ich glaube nicht, dass er heute kommt, er klang müde.'],
    ['Kom {och~å} sätt {dig~dej}, det finns kaffe.', 'Komm, setz dich, es gibt Kaffee.'],
    ['Hon sa att det inte var {någon|nån} fara.', 'Sie sagte, es sei nicht schlimm.'],
    ['Vi hade {mycket~mycke} {att~å} göra förra veckan.', 'Wir hatten letzte Woche viel zu tun.'],
    ['{Någon|Nån} måste ju säga det till {dem~dom}.', 'Irgendjemand muss es ihnen ja sagen.'],
    ['Det blir bra, ska du se.', 'Das wird schon, du wirst sehen.'],
    ['Jag stod {och~å} väntade i en halvtimme.', 'Ich habe eine halbe Stunde dagestanden und gewartet.'],
    ['{Vad~Va} tycker du om den nya chefen?', 'Wie findest du den neuen Chef?'],
    ['Skulle du kunna hjälpa {mig~mej} {att~å} flytta på lördag?', 'Könntest du mir am Samstag beim Umzug helfen?'],
    ['Några av {dem~dom} har redan gått hem.', 'Einige von ihnen sind schon nach Hause gegangen.'],
    ['Det gick inte {att~å} få tag på honom.', 'Er war nicht zu erreichen.'],
    ['Vi kan väl höras {i morgon|imorron}?', 'Wir hören uns dann morgen, ja?'],
    ['Det är {sådant|sånt} man lätt glömmer.', 'So etwas vergisst man leicht.'],
    ['Jag hörde att {de~dom} ska skiljas.', 'Ich habe gehört, dass sie sich scheiden lassen.']
  ]],
  es:[[
    ['A ver si quedamos un día de estos.', 'Lass uns bald mal treffen.'],
    ['¿Qué ha {pasado|pasao}? Tienes mala cara.', 'Was ist passiert? Du siehst nicht gut aus.'],
    ['Estoy {cansado|cansao} de decírselo.', 'Ich bin es leid, es ihm zu sagen.'],
    ['No hay {nada|na} {para|pa} cenar.', 'Es ist nichts zum Abendessen da.'],
    ['¿{Para|Pa} qué lo has {comprado|comprao}?', 'Wozu hast du das gekauft?'],
    ['Se ha {quedado|quedao} en casa {todo|to} el día.', 'Er ist den ganzen Tag zu Hause geblieben.'],
    ['Ya te lo he dicho mil veces.', 'Das habe ich dir schon tausendmal gesagt.'],
    ['Te echo mucho de menos.', 'Du fehlst mir sehr.'],
    ['¿Has hecho la compra o voy yo?', 'Hast du eingekauft, oder gehe ich?'],
    ['Tuvo que irse antes de tiempo.', 'Er musste früher gehen.'],
    ['Vaya, se me ha {olvidado|olvidao} el móvil.', 'Mist, ich habe mein Handy vergessen.'],
    ['Ahí hay un sitio {para|pa} aparcar.', 'Da ist ein Platz zum Parken.'],
    ['Si no vienes, me voy a enfadar.', 'Wenn du nicht kommst, werde ich sauer.'],
    ['No fue él, sino su hermano.', 'Das war nicht er, sondern sein Bruder.'],
    ['Nunca lo había {pasado|pasao} tan bien.', 'Ich hatte noch nie so viel Spaß.'],
    ['¿Te has {enterado|enterao} de lo de Marta?', 'Hast du das von Marta gehört?'],
    ['Va a hacer un frío que pela.', 'Es wird saukalt.'],
    ['He {estado|estao} {todo|to} el fin de semana en el sofá.', 'Ich war das ganze Wochenende auf dem Sofa.'],
    ['Espero que haya sitio {para|pa} todos.', 'Ich hoffe, es ist Platz für alle.'],
    ['O sea, que al final no vas a ir.', 'Das heißt, du gehst am Ende doch nicht hin.']
  ], [
    ['A lo mejor ha habido un malentendido.', 'Vielleicht gab es ein Missverständnis.'],
    ['¿Dónde has {dejado|dejao} el coche?', 'Wo hast du das Auto abgestellt?'],
    ['Hoy he {llegado|llegao} tarde por el atasco.', 'Heute bin ich wegen des Staus zu spät gekommen.'],
    ['¿A que no sabes a quién he visto?', 'Rate mal, wen ich gesehen habe.'],
    ['Venga, vamos {para|pa} casa, que es tarde.', 'Komm, wir gehen nach Hause, es ist spät.'],
    ['Eso está hecho, no te preocupes.', 'Das ist so gut wie erledigt, keine Sorge.'],
    ['Le he {echado|echao} demasiada sal.', 'Ich habe zu viel Salz drangetan.'],
    ['Cállate ya, que no oigo {nada|na}.', 'Sei jetzt still, ich höre nichts.'],
    ['Se cayó por la escalera y ni se quejó.', 'Er ist die Treppe hinuntergefallen und hat nicht einmal geklagt.'],
    ['¿Y si vamos a ver a tu madre?', 'Und wenn wir deine Mutter besuchen?'],
    ['Por lo visto, ya han {cerrado|cerrao}.', 'Anscheinend haben sie schon zu.'],
    ['Está al {lado|lao} del bar de siempre.', 'Das ist neben unserer Stammkneipe.'],
    ['No lo he hecho a propósito.', 'Das war keine Absicht.'],
    ['¿Te vas a acabar el postre?', 'Isst du den Nachtisch noch auf?'],
    ['Me da igual, haz lo que quieras.', 'Mir egal, mach, was du willst.'],
    ['Hasta ahora no ha {llamado|llamao} nadie.', 'Bis jetzt hat niemand angerufen.'],
    ['Que vaya él, yo fui la última vez.', 'Soll er doch gehen, ich war letztes Mal dran.'],
    ['Hace un montón que no nos vemos.', 'Wir haben uns ewig nicht gesehen.'],
    ['Estaba {todo|to} {mojado|mojao} y no había toallas.', 'Alles war nass, und es gab keine Handtücher.'],
    ['Me he {levantado|levantao} con dolor de cabeza.', 'Ich bin mit Kopfschmerzen aufgestanden.']
  ]]
};
