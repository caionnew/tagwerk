// Nur für tools/typen.js, kommt nicht in die App.

// Elemente der Seite sind für die Prüfung offen. Welches Element querySelector findet, weiß TypeScript nicht und meldete sonst jedes
// .dataset und .value; geprüft werden die Daten der App, nicht das DOM. Window gehört dazu (webkitAudioContext).
interface EventTarget { [name: string]: any }

// Der Zustand der Oberfläche (S in part_head.js): alle Felder an einer Stelle. Ein neues Feld gehört hierher, sonst meldet die Prüfung
// jede Stelle, die es benutzt; so fällt auch ein Tippfehler auf (S.lagn). Gespeichert wird S nicht, das ist DB.
interface Zustand {
  // Überall
  lang: string; view: string; notice?: any; armed?: any; pop?: any; undoDB?: any;
  // Üben: laufende Runde, das angefangene Tagwerk, Rundenende
  run?: any; dailyRun?: any; end?: any; endY?: number; focus?: any; hold?: any; listening?: any; justDone?: any; mileAll?: any; topicOpen?: any; topicEnter?: any;
  // Heute, Postkarten, Reihen, Lesen, Nachsprechen, Schreiben, Radio
  greetAnim?: any; postSide?: any; postTab?: any; series?: any; text?: any; wikiErr?: any; shadow?: any; write?: any; tell?: any; dlg?: any; radio?: any;
  // Fortschritt: Reiter, aufgeklappte Teile, gewählte Tage und Wochen, Stelle beim Scrollen
  ptab?: any; errTab?: any; etOpen?: any; wcOpen?: any; colAll?: any; pcAll?: any; pcEnter?: any; pcTab?: any; wayAnim?: any; wayOpen?: any; yrTab?: any;
  calDay?: any; fcDay?: any; minDay?: any; minMode?: any; recapIn?: any; rtWeek?: any; calScroll?: any; rtScroll?: any;
  // Nachschlagen, eigene Sätze, gesammelte Sätze, Einstellungen
  ref?: any; refFrom?: any; kultCat?: any; own?: any; findOpen?: any; tat?: any; settingsFrom?: any;
}

// Was gespeichert wird (DB in part_head.js); was in den Feldern steht, beschreibt docs/ARCHITECTURE.md, „Datenspeicher“. Hier ist ein
// Tippfehler am teuersten: Er legte still ein zweites Feld an, und das richtige bliebe leer.
interface Daten {
  v?: number;
  settings: { size?: any; lang?: any; langMode?: any; refill?: any; autoplay?: any; haptics?: any; niveau?: any; nivL?: any; radio?: any; shHints?: any; slowRead?: any; textMode?: any; voice?: any; wextra?: any };
  // Lernstand, eigene und gesammelte Sätze
  st: any; own: any; tat: any; tatFetch: any;
  // Laufendes Tagwerk und Ergebnis von heute
  run?: any; tagRes?: any; tagEnd?: any; dayLang?: any; doneLang?: any; done: any; draft?: any; focus?: any; words?: any; tell?: any;
  // Protokoll, Tagesstände, Summen
  log: any; logArch?: any; snap?: any; tlog?: any; tweek?: any; tblk?: any; first?: any; ff?: any; hard?: any; hrs?: any; pace?: any; texts?: any;
  // Leitern, Etappen, Themen
  stair?: any; stairBase?: any; nivS?: any; clear?: any; etap?: any; way?: any;
  // Einzelne Übungen
  gen: any; genus?: any; vf?: any; ear?: any; post?: any;
  // Hinweise und Gedächtnis der Oberfläche, Nachprüfung, Umstellungen, Backup
  used: any; rj?: any; rjv?: any; tbase?: any; lastBackup?: any;
}
