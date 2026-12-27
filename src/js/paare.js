/* ---------- Genau hinhören (seit 26.12.44) ----------
   Zwei Sätze, die sich nur um einen Laut unterscheiden und etwas anderes heißen (Jag hyr en båt, Jag hör en båt). Man hört einen und
   tippt an, was er heißt; danach stehen beide zum Vergleichen da. Nur Unterschiede, die man an der Schreibung sieht: Sie spricht auch
   die Computerstimme sicher aus. Gleichklänge (sätt und sett, tuvo und tubo) und Verschliffenes (och wie å) gehören nicht hierher:
   Das eine hört niemand, das andere macht die Stimme nicht. Auch nichts, was nur in einem Teil Spaniens klingt (casa und caza).
   Je Paar: [Art, Satz, Deutsch, Satz, Deutsch, eigener Hinweis]. PAIR_KIND: Hinweis nach einem Fehler, '' = keiner. */
const PAIR_KIND = {
  sv:{ lang:'Vor einem Konsonanten ist der Vokal lang, vor zweien kurz: ‹ful› lang, ‹full› kurz.', y:'‹y› ist ein ü, ‹ö› ein ö. Vor ‹r› wird ‹ö› offener.', i:'‹y› ist ein ü mit vorgeschobenen Lippen, ‹i› ein i.',
    a:'‹å› klingt wie o, ‹ä› wie ein offenes e, ‹ö› wie ö.', lj:'‹lj› klingt wie j: ‹ljus› beginnt mit j.', sj:'‹sj›, ‹skj› und ‹sk› vor ‹ä, ö, i, y› klingen wie ein ch weit hinten, ‹tj› und ‹k› vor diesen Vokalen vorn wie in „ich“.',
    tio:'‹-ton› sind die Zahlen von 13 bis 19, ‹-tio› die Zehner.', et:'‹-et› ist eins, ‹-en› sind mehrere: ‹barnet, barnen›.', arna:'Mit ‹-na› sind bestimmte gemeint: ‹älgar› Elche, ‹älgarna› die Elche.', de:'Mit ‹-de› ist es vorbei: ‹jobbar› jetzt, ‹jobbade› damals.', w:'' },
  es:{ o:'Betont vorn: ich, jetzt. Betont hinten, mit Akzent: er oder sie, vorbei.', e:'Betont vorn: Aufforderung an ‹usted›. Betont hinten, mit Akzent: ich, vorbei.', n:'Das ‹-n› am Ende heißt: mehrere.', s:'Mit ‹-s› ist es ‹tú›, ohne ‹él, ella› oder ‹usted›.',
    rr:'‹rr› rollt, ‹r› schlägt nur einmal an.', nn:'‹ñ› klingt wie gn in „Kognak“.', w:'' }
};
const PAIRS = {
  sv:[
    ['lang', 'Han är ful.', 'Er ist hässlich.', 'Han är full.', 'Er ist betrunken.'],
    ['lang', 'Vägen är lång.', 'Der Weg ist lang.', 'Väggen är lång.', 'Die Wand ist lang.'],
    ['lang', 'Butiken säljer glas.', 'Der Laden verkauft Gläser.', 'Butiken säljer glass.', 'Der Laden verkauft Eis.'],
    ['lang', 'Det är en dam.', 'Das ist eine Dame.', 'Det är en damm.', 'Das ist ein Teich.'],
    ['lang', 'Hon fick en bit.', 'Sie bekam ein Stück.', 'Hon fick en bild.', 'Sie bekam ein Bild.'],
    ['y', 'Jag hyr en båt.', 'Ich miete ein Boot.', 'Jag hör en båt.', 'Ich höre ein Boot.'],
    ['y', 'Vem styr?', 'Wer steuert?', 'Vem stör?', 'Wer stört?'],
    ['i', 'Han skriver mycket.', 'Er schreibt viel.', 'Han skryter mycket.', 'Er gibt viel an.'],
    ['i', 'De bor i en by.', 'Sie wohnen in einem Dorf.', 'De bor i en bil.', 'Sie wohnen in einem Auto.'],
    ['a', 'Vi måste åka.', 'Wir müssen fahren.', 'Vi måste öka.', 'Wir müssen zulegen.'],
    ['a', 'Sängen var för kort.', 'Das Bett war zu kurz.', 'Sången var för kort.', 'Das Lied war zu kurz.'],
    ['a', 'Har du låst?', 'Hast du abgeschlossen?', 'Har du läst?', 'Hast du gelesen?'],
    ['a', 'Kan du läsa uppgiften?', 'Kannst du die Aufgabe lesen?', 'Kan du lösa uppgiften?', 'Kannst du die Aufgabe lösen?'],
    ['a', 'Vi ses på tåget.', 'Wir sehen uns im Zug.', 'Vi ses på torget.', 'Wir sehen uns auf dem Marktplatz.', '‹å› in ‹tåget› ist ein langes o, ‹o› in ‹torget› ein kurzes.'],
    ['a', 'Var är min stol?', 'Wo ist mein Stuhl?', 'Var är min skål?', 'Wo ist meine Schüssel?', '‹o› in ‹stol› klingt wie u, ‹å› in ‹skål› wie o.'],
    ['lj', 'Han log hela tiden.', 'Er lächelte die ganze Zeit.', 'Han ljög hela tiden.', 'Er log die ganze Zeit.', '‹lj› klingt wie j: ‹ljög› beginnt mit j.'],
    ['lj', 'Vilket vackert hus!', 'Was für ein schönes Haus!', 'Vilket vackert ljus!', 'Was für ein schönes Licht!'],
    ['lj', 'Hunden är lös.', 'Der Hund läuft frei herum.', 'Hunden är ljus.', 'Der Hund ist hell.'],
    ['sj', 'De skjuter.', 'Sie schießen.', 'De tjuter.', 'Sie heulen.'],
    ['sj', 'Ska jag köra?', 'Soll ich fahren?', 'Ska jag skära?', 'Soll ich schneiden?'],
    ['sj', 'Det kostar sju kronor.', 'Das kostet sieben Kronen.', 'Det kostar tjugo kronor.', 'Das kostet zwanzig Kronen.'],
    ['sj', 'Katten är sjuk.', 'Die Katze ist krank.', 'Katten är tjock.', 'Die Katze ist dick.'],
    ['sj', 'Hon köpte en kjol.', 'Sie kaufte einen Rock.', 'Hon köpte en stol.', 'Sie kaufte einen Stuhl.', '‹kj› klingt vorn wie ch in „ich“.'],
    ['sj', 'Kan du höra?', 'Kannst du hören?', 'Kan du köra?', 'Kannst du fahren?', '‹k› vor ‹ö› klingt wie ch in „ich“.'],
    ['tio', 'Det kostar sjutton kronor.', 'Das kostet siebzehn Kronen.', 'Det kostar sjuttio kronor.', 'Das kostet siebzig Kronen.'],
    ['tio', 'Hon är tretton.', 'Sie ist dreizehn.', 'Hon är trettio.', 'Sie ist dreißig.'],
    ['tio', 'Bussen går om femton minuter.', 'Der Bus fährt in fünfzehn Minuten.', 'Bussen går om femtio minuter.', 'Der Bus fährt in fünfzig Minuten.'],
    ['tio', 'Han fyller nitton.', 'Er wird neunzehn.', 'Han fyller nittio.', 'Er wird neunzig.'],
    ['et', 'Barnet sover.', 'Das Kind schläft.', 'Barnen sover.', 'Die Kinder schlafen.'],
    ['et', 'Brevet ligger på bordet.', 'Der Brief liegt auf dem Tisch.', 'Breven ligger på bordet.', 'Die Briefe liegen auf dem Tisch.'],
    ['et', 'Stäng fönstret!', 'Mach das Fenster zu!', 'Stäng fönstren!', 'Mach die Fenster zu!'],
    ['arna', 'Vi såg älgar.', 'Wir haben Elche gesehen.', 'Vi såg älgarna.', 'Wir haben die Elche gesehen.'],
    ['arna', 'Har du köpt biljetter?', 'Hast du Karten gekauft?', 'Har du köpt biljetterna?', 'Hast du die Karten gekauft?'],
    ['de', 'Han jobbar hemma.', 'Er arbeitet zu Hause.', 'Han jobbade hemma.', 'Er hat zu Hause gearbeitet.'],
    ['de', 'Hon ringer mormor.', 'Sie ruft Oma an.', 'Hon ringde mormor.', 'Sie hat Oma angerufen.'],
    ['w', 'Jag glömde nyckeln.', 'Ich habe den Schlüssel vergessen.', 'Jag gömde nyckeln.', 'Ich habe den Schlüssel versteckt.'],
    ['w', 'Hon väntade vid bron.', 'Sie wartete an der Brücke.', 'Hon vände vid bron.', 'Sie kehrte an der Brücke um.'],
    ['w', 'Hon viskade till mig.', 'Sie flüsterte mir etwas zu.', 'Hon vinkade till mig.', 'Sie winkte mir zu.'],
    ['w', 'Vi hoppas.', 'Wir hoffen es.', 'Vi hoppar.', 'Wir springen.'],
    ['w', 'De flydde till Norge.', 'Sie flohen nach Norwegen.', 'De flyttade till Norge.', 'Sie zogen nach Norwegen.'],
    ['w', 'Var är kocken?', 'Wo ist der Koch?', 'Var är klockan?', 'Wo ist die Uhr?'],
    ['w', 'Han är död.', 'Er ist tot.', 'Han är döv.', 'Er ist taub.'],
    ['w', 'Vill du ha ris?', 'Möchtest du Reis?', 'Vill du ha is?', 'Möchtest du Eiswürfel?'],
    ['w', 'Han gråter.', 'Er weint.', 'Han gräver.', 'Er gräbt.'],
    ['w', 'Har du te?', 'Hast du Tee?', 'Har du tid?', 'Hast du Zeit?'],
    ['w', 'Jag behöver en penna.', 'Ich brauche einen Stift.', 'Jag behöver en panna.', 'Ich brauche eine Pfanne.'],
    ['w', 'Hon har blont hår.', 'Sie hat blonde Haare.', 'Hon har blått hår.', 'Sie hat blaue Haare.'],
    ['w', 'Fågeln flyr.', 'Der Vogel flieht.', 'Fågeln flyger.', 'Der Vogel fliegt.'],
    ['w', 'Var är mannen?', 'Wo ist der Mann?', 'Var är maten?', 'Wo ist das Essen?']
  ],
  es:[
    ['o', 'Hablo con Ana.', 'Ich spreche mit Ana.', 'Habló con Ana.', 'Er hat mit Ana gesprochen.'],
    ['o', 'Llego tarde.', 'Ich komme zu spät.', 'Llegó tarde.', 'Er kam zu spät.'],
    ['o', 'Pago la cuenta.', 'Ich bezahle die Rechnung.', 'Pagó la cuenta.', 'Er hat die Rechnung bezahlt.'],
    ['o', 'Trabajo en Cádiz.', 'Ich arbeite in Cádiz.', 'Trabajó en Cádiz.', 'Er hat in Cádiz gearbeitet.'],
    ['o', 'Busco las llaves.', 'Ich suche die Schlüssel.', 'Buscó las llaves.', 'Er hat die Schlüssel gesucht.'],
    ['o', 'Preparo la cena.', 'Ich mache das Abendessen.', 'Preparó la cena.', 'Er hat das Abendessen gemacht.'],
    ['o', 'Compro el pan.', 'Ich kaufe das Brot.', 'Compró el pan.', 'Er hat das Brot gekauft.'],
    ['o', 'Canto en un coro.', 'Ich singe in einem Chor.', 'Cantó en un coro.', 'Er hat in einem Chor gesungen.'],
    ['o', 'Dejo el trabajo.', 'Ich kündige.', 'Dejó el trabajo.', 'Er hat gekündigt.'],
    ['o', 'Pienso en ti.', 'Ich denke an dich.', 'Pensó en ti.', 'Er dachte an dich.'],
    ['e', 'Firme aquí.', 'Unterschreiben Sie hier.', 'Firmé aquí.', 'Ich habe hier unterschrieben.'],
    ['e', 'Deje de fumar.', 'Hören Sie auf zu rauchen.', 'Dejé de fumar.', 'Ich habe aufgehört zu rauchen.'],
    ['e', 'Llame a mi hermano.', 'Rufen Sie meinen Bruder an.', 'Llamé a mi hermano.', 'Ich habe meinen Bruder angerufen.'],
    ['e', 'Espere en la puerta.', 'Warten Sie an der Tür.', 'Esperé en la puerta.', 'Ich habe an der Tür gewartet.'],
    ['e', 'Pague en la caja.', 'Zahlen Sie an der Kasse.', 'Pagué en la caja.', 'Ich habe an der Kasse bezahlt.'],
    ['e', 'Baje la música.', 'Machen Sie die Musik leiser.', 'Bajé la música.', 'Ich habe die Musik leiser gemacht.'],
    ['n', 'Vive en el centro.', 'Er wohnt im Zentrum.', 'Viven en el centro.', 'Sie wohnen im Zentrum.'],
    ['n', 'Llega mañana.', 'Er kommt morgen an.', 'Llegan mañana.', 'Sie kommen morgen an.'],
    ['n', 'Quiere pagar.', 'Er will zahlen.', 'Quieren pagar.', 'Sie wollen zahlen.'],
    ['n', 'Tiene razón.', 'Er hat recht.', 'Tienen razón.', 'Sie haben recht.'],
    ['n', 'Está en casa.', 'Er ist zu Hause.', 'Están en casa.', 'Sie sind zu Hause.'],
    ['s', '¿Comes carne?', 'Isst du Fleisch?', '¿Come carne?', 'Isst er Fleisch?'],
    ['s', '¿Vienes solo?', 'Kommst du allein?', '¿Viene solo?', 'Kommt er allein?'],
    ['s', '¿Sabes nadar?', 'Kannst du schwimmen?', '¿Sabe nadar?', 'Kann er schwimmen?'],
    ['s', 'Lo veo mañana.', 'Ich sehe ihn morgen.', 'Los veo mañana.', 'Ich sehe sie morgen.', '‹lo› ist einer, ‹los› sind mehrere.'],
    ['rr', 'Siempre hay un pero.', 'Es gibt immer ein Aber.', 'Siempre hay un perro.', 'Es ist immer ein Hund da.'],
    ['rr', '¿De quién es la pera?', 'Wem gehört die Birne?', '¿De quién es la perra?', 'Wem gehört die Hündin?'],
    ['rr', 'Estaba enterado.', 'Er wusste Bescheid.', 'Estaba enterrado.', 'Er war begraben.'],
    ['rr', 'Es un cero.', 'Das ist eine Null.', 'Es un cerro.', 'Das ist ein Hügel.'],
    ['rr', 'Quería verte.', 'Ich wollte dich sehen.', 'Querría verte.', 'Ich würde dich gern sehen.'],
    ['nn', 'Tiene una cana.', 'Er hat ein graues Haar.', 'Tiene una caña.', 'Er hat eine Angel.'],
    ['nn', 'Lleva un mono.', 'Sie trägt einen Overall.', 'Lleva un moño.', 'Sie trägt einen Dutt.'],
    ['nn', 'Es por la campana.', 'Es liegt an der Glocke.', 'Es por la campaña.', 'Es liegt an der Kampagne.'],
    ['w', 'Se lo digo.', 'Ich sage es ihm.', 'Se lo dijo.', 'Er hat es ihm gesagt.'],
    ['w', 'Hace frío.', 'Es ist kalt.', 'Hizo frío.', 'Es war kalt.'],
    ['w', 'Puede venir.', 'Er kann kommen.', 'Pudo venir.', 'Er konnte kommen.'],
    ['w', 'Está casado.', 'Er ist verheiratet.', 'Está cansado.', 'Er ist müde.'],
    ['w', 'Se casó pronto.', 'Er hat früh geheiratet.', 'Se cansó pronto.', 'Er wurde schnell müde.'],
    ['w', 'No sé nada.', 'Ich weiß nichts.', 'No es nada.', 'Es ist nichts.'],
    ['w', 'Hay pollo en la cocina.', 'In der Küche ist Hähnchen.', 'Hay polvo en la cocina.', 'In der Küche ist Staub.'],
    ['w', 'Voy a la plaza.', 'Ich gehe zum Platz.', 'Voy a la playa.', 'Ich gehe an den Strand.'],
    ['w', 'Quedamos a las dos.', 'Wir treffen uns um zwei.', 'Quedamos a las doce.', 'Wir treffen uns um zwölf.'],
    ['w', 'Somos tres.', 'Wir sind zu dritt.', 'Somos trece.', 'Wir sind dreizehn.'],
    ['w', 'Cuesta sesenta euros.', 'Das kostet sechzig Euro.', 'Cuesta setenta euros.', 'Das kostet siebzig Euro.'],
    ['w', 'Es un pescado.', 'Das ist ein Fisch.', 'Es un pecado.', 'Das ist eine Sünde.'],
    ['w', 'Me cuenta mucho.', 'Er erzählt mir viel.', 'Me cuesta mucho.', 'Das fällt mir schwer.'],
    ['w', 'Me dio un beso.', 'Er gab mir einen Kuss.', 'Me dio un peso.', 'Er gab mir einen Peso.'],
    ['w', 'El barco está cerca.', 'Das Schiff ist in der Nähe.', 'El banco está cerca.', 'Die Bank ist in der Nähe.'],
    ['w', 'Compró una moto.', 'Er kaufte ein Motorrad.', 'Compró una foto.', 'Er kaufte ein Foto.'],
    ['w', 'Lo he oído.', 'Ich habe es gehört.', 'Lo he olido.', 'Ich habe es gerochen.'],
    ['w', 'Quiero verlo.', 'Ich will es sehen.', 'Quiero beberlo.', 'Ich will es trinken.'],
    ['w', 'Voy a casa.', 'Ich gehe nach Hause.', 'Voy a cazar.', 'Ich gehe auf die Jagd.'],
    ['w', 'Es el jueves.', 'Das ist am Donnerstag.', 'Es el juez.', 'Das ist der Richter.'],
    ['w', 'Está abierto.', 'Es ist offen.', 'Está cubierto.', 'Es ist bedeckt.']
  ]
};
// Jedes Paar einmal (rep), welcher der beiden Sätze klingt und wie die Antworten stehen, entscheidet der Zufall
function genPair(lang){
  const i = Math.floor(Math.random() * PAIRS[lang].length), [k, a, da, b, db, own] = PAIRS[lang][i], one = Math.random() < 0.5, both = [{ t:a, de:da }, { t:b, de:db }];
  const said = both[one ? 0 : 1], other = both[one ? 1 : 0];
  return { kind:'pair', rep:`${lang}-paar-${i}`, say:said.t, full:said.t, deLine:said.de, other, options:Math.random() < 0.5 ? both : both.slice().reverse(), answers:[said.t], label:'Was heißt der Satz?', trap:'laute', note:own || PAIR_KIND[lang][k] };
}
Object.assign(GENS, Object.fromEntries(['sv', 'es'].map(lang => [`pair_${lang}`, { lang, form:true, daily:true, hear:true, label:'Genau hinhören', make:() => genPair(lang),
  avail:() => canSpeak() && !!voiceFor(lang), unavail:`Dafür braucht es eine ${lang === 'sv' ? 'schwedische' : 'spanische'} Stimme auf dem Gerät.` }])));
// „Ohne Ton“: stattdessen eine Aufgabe ohne Hören
const pairQuiet = lang => ({ type:'gen', gen:`spot_${lang}` });
// Die Wörter, in denen sich die beiden Sätze unterscheiden, kräftig
function pairMark(t, u){
  const A = t.split(' '), B = u.split(' '), same = A.length === B.length;
  return A.map((w, i) => ((same ? B[i] !== w : !B.includes(w)) ? `<b>${esc(w)}</b>` : esc(w))).join(' ');
}
function pairBody(d, c, lang, quietBtn){
  const done = c.state === 'done';
  return `<p class="kicker">${kick(d.label, lang, c)}</p>
    <div class="ex-a"><div class="dplayer"><button type="button" class="pbtn play" data-a="tplay" data-rate="${voiceRate(lang)}" data-text="${esc(d.say)}" aria-label="${esc(ui('Abspielen', lang, c))}">${PICO.play}</button><div class="dmid"><div class="dtrack"><i class="dp" style="--n:12"></i></div>${done || !quietBtn ? '' : `<p class="dsub"><button type="button" class="link" data-a="tquiet">${ui('Ohne Ton', lang, c)}</button></p>`}</div><button type="button" class="pbtn" data-a="tplay" data-rate="${VOICE_SLOW}" data-text="${esc(d.say)}" aria-label="${esc(ui('Langsam', lang, c))}">${PICO.slow}</button></div>
    <div class="tq-o" lang="de">${d.options.map(o => `<button type="button" class="tq-b${done ? (o.t === d.full ? ' right' : o.t === c.input ? ' wrong' : ' dim') : ''}" data-a="genuspick" data-v="${esc(o.t)}"${done ? ' disabled' : ''}>${esc(o.de)}</button>`).join('')}</div></div>`;
}
// Rückmeldung: beide Sätze untereinander, der gehörte zuerst, jeder mit seiner Taste
function pairFb(d, lang, bad){
  const li = (t, u, de) => `<li>${speakBtn(t, lang)}<span class="pr-t"><span class="pr-s" lang="${lang}">${pairMark(t, u)}</span><span class="pr-de">${esc(de)}</span></span></li>`;
  return `<ul class="prs">${li(d.full, d.other.t, d.deLine)}${li(d.other.t, d.full, d.other.de)}</ul>${bad && d.note ? `<p class="expl">${ruleHtml(d.note, lang)}</p>` : ''}`;
}
