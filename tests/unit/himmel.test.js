// Himmel über Stockholm und Madrid (24.169.0, part_sky.js): Sonnenstand, Mondstand mit Phase, Sterne und Milchstraße, Farben ohne Oliv, lesbare Mischung, was zu
// welcher Zeit dazukommt, Feste aus den Grüßen, Stärke der Glut.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load');
const app = loadApp();
const sunAt = app.get('sunAt'), moonAt = app.get('moonAt'), skyColors = app.get('skyColors'), skyTint = app.get('skyTint'), skyState = app.get('skyState');
const glutLevel = app.get('glutLevel'), hexRgb = app.get('hexRgb'), lum = app.get('lum'), CITY = app.get('SKY_CITY');
const at = s => Date.parse(s);
// Erste Minute des Tages, in der die Sonne aufgeht bzw. untergeht (Oberrand, mit Brechung: −0,833°), als „HH:MM“ Ortszeit
function riseSet(day, off, lang){
  const t0 = at(`${day}T00:00:00${off}`), out = [];
  let prev = sunAt(t0, ...CITY[lang]).h;
  for (let m = 1; m <= 1440; m++) { const h = sunAt(t0 + m * 6e4, ...CITY[lang]).h; if ((prev < -0.833) !== (h < -0.833)) out.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`); prev = h; }
  return out;
}

// Vergleichswerte aus Sonnentabellen (sunrise-sunset.org, solarwatch.app, time.now; nachgesehen am 19.12.2026)
test('Sonnenstand: Auf- und Untergang in Stockholm und Madrid wie in den Sonnentabellen (±2 min)', () => {
  const near = (a, b) => Math.abs((Number(a.slice(0, 2)) * 60 + Number(a.slice(3))) - (Number(b.slice(0, 2)) * 60 + Number(b.slice(3)))) <= 2;
  const cases = [['2026-12-19', '+01:00', 'sv', ['08:42', '14:47']], ['2026-12-19', '+01:00', 'es', ['08:34', '17:51']], ['2027-06-21', '+02:00', 'sv', ['03:30', '22:08']], ['2027-07-15', '+02:00', 'es', ['06:58', '21:44']]];
  for (const [day, off, lang, want] of cases) {
    const got = riseSet(day, off, lang);
    assert.equal(got.length, 2, `${lang} ${day}: ${got}`);
    got.forEach((g, i) => assert.ok(near(g, want[i]), `${lang} ${day}: ${g} statt ${want[i]}`));
  }
  // Mittag in Stockholm im Dezember: höchstens gut 7°, im Süden
  const noon = sunAt(at('2026-12-19T11:48:00+01:00'), ...CITY.sv);
  assert.ok(noon.h > 6.8 && noon.h < 7.6, String(noon.h));
  assert.ok(Math.abs(noon.az - 180) < 3, String(noon.az));
  // Mittsommernacht: die Sonne sinkt kaum unter −7°
  let low = 99; for (let m = 0; m < 1440; m += 5) low = Math.min(low, sunAt(at('2027-06-21T12:00:00+02:00') + m * 6e4, ...CITY.sv).h);
  assert.ok(low > -8 && low < -6, String(low));
});

// Vergleichswerte aus einer Ephemeride (PyEphem 4.2.1, ohne Brechung): Zeitpunkt, Ort, Höhe, Richtung, beleuchteter Anteil. Über
// 800 zufällige Zeitpunkte bis 2036 lag die Näherung höchstens 0,32° daneben, der Anteil höchstens 0,01.
test('Mondstand: Höhe, Richtung und Phase wie in der Ephemeride (±0,5°)', () => {
  const REF = [[1932178897058, 59.33, 18.07, -3.665, 57.29, 0.047], [1798659325283, 59.33, 18.07, -29.016, 51.497, 0.499], [1952841026911, 59.33, 18.07, -21.631, 86.719, 0.249],
    [1845684767538, 40.42, -3.7, -36.353, 323.482, 0.235], [1995013913774, 40.42, -3.7, -15.422, 259.964, 0.758], [1997236483208, 40.42, -3.7, 23.743, 223.316, 0.983],
    [2002401804974, 40.42, -3.7, 15.794, 131.248, 0.953], [1883847555585, 40.42, -3.7, 8.745, 237.02, 0.158], [at('2026-12-23T21:00:00+01:00'), 40.42, -3.7, 38.85, 85.27, 0.998]];
  for (const [ms, lat, lon, h, az, lit] of REF) {
    const m = moonAt(ms, lat, lon), d = Math.abs(m.az - az);
    assert.ok(Math.abs(m.h - h) < 0.5, `${ms}: Höhe ${m.h} statt ${h}`);
    assert.ok(Math.min(d, 360 - d) * Math.cos(h * Math.PI / 180) < 0.5, `${ms}: Richtung ${m.az} statt ${az}`);
    assert.ok(Math.abs(m.lit - lit) < 0.02, `${ms}: beleuchtet ${m.lit} statt ${lit}`);
  }
  // Zunehmend am Abend: Licht von rechts unten (die Sonne ist im Westen untergegangen); abnehmend am Morgen von links unten
  const eve = moonAt(at('2027-01-12T19:30:00+01:00'), ...CITY.es).L, mor = moonAt(at('2027-01-04T07:00:00+01:00'), ...CITY.es).L;
  assert.ok(eve[0] > 0.3 && eve[1] < -0.3, String(eve));
  assert.ok(mor[0] < -0.3 && mor[1] < 0, String(mor));
});
test('Sterne und Milchstraße stehen, wo sie über Madrid stehen', () => {
  const sid = app.get('skySid'), altAz = app.get('skyAltAz'), milky = app.get('milkyWay'), [lat, lon] = CITY.es, t = at('2026-12-29T21:00:00+01:00');
  // Sirius, Beteigeuze, Aldebaran (Ephemeride)
  for (const [ra, dec, h, az] of [[6.77, -16.8, 5.62, 117.66], [5.94, 7.4, 31.41, 108.76], [4.62, 16.6, 51.64, 118.21]]) {
    assert.ok(app.get('SKY_STARS').some(s => s[0] === ra && s[1] === dec));
    const p = altAz(ra * 15, dec, sid(t, lon), lat);
    assert.ok(Math.abs(p.h - h) < 0.3 && Math.abs(p.az - az) < 0.3, `${p.h} ${p.az} statt ${h} ${az}`);
  }
  // Augustnacht: das Zentrum im Süden hell (neben dem Staubband), 30° daneben dunkel, die Milchstraße steigt nach Osten an
  const s = sid(at('2027-08-03T23:30:00+02:00'), lon), at2 = (h, az) => milky(h, az, s, lat);
  assert.ok(Math.max(...[-6, -4, 4, 6].map(d => at2(20.5, 183.9 + d))) > 0.35);
  assert.ok(at2(31.48, 215.14) < 0.05, String(at2(31.48, 215.14)));
  assert.ok(at2(45.87, 164.33) > 0.12, String(at2(45.87, 164.33)));
});

const hue = rgb => { const [r, g, b] = rgb.map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2;
  if (!d) return [0, 0]; const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, d / (1 - Math.abs(2 * l - 1))]; };
test('Farben: gleiten ohne Sprung, nie Oliv oder Grün, Nacht in beiden Städten gleich', () => {
  for (const lang of ['sv', 'es']) for (const rising of [true, false]) {
    let prev = null;
    for (let h = -25; h <= 40; h += 0.25) {
      const c = skyColors(h, rising, lang);
      assert.equal(c.length, 3);
      c.forEach(x => { const [hh, s] = hue(hexRgb(x)); assert.ok(!(hh > 60 && hh < 150 && s > 0.15), `${lang} ${h}° ${x}`); });
      if (prev) c.forEach((x, i) => { const a = hexRgb(x), b = hexRgb(prev[i]); assert.ok(Math.max(...a.map((v, k) => Math.abs(v - b[k]))) <= 40, `Sprung bei ${h}°`); });
      prev = c;
    }
  }
  assert.deepEqual(skyColors(-30, false, 'sv'), skyColors(-30, true, 'es'));
});

test('Mischung: hinter Text bleibt der Grund hell genug (hell) bzw. dunkel genug (dunkel), auch unter einer Wolke in voller Stärke', () => {
  const zone = app.get('SKY_ZONE'), lim = app.get('SKY_LIMIT');
  for (const [bg, dark] of [[[243, 245, 244], false], [[17, 23, 21], true]]) for (const lang of ['sv', 'es']) for (let h = -25; h <= 40; h += 1) for (const c of skyColors(h, h > 0, lang)) {
    const t = skyTint(c, bg).match(/[\d.]+/g).map(Number), a = t[3] * zone, l = lum(bg.map((v, i) => v * (1 - a) + t[i] * a));
    if (dark) assert.ok(l <= lim.dark + 1e-3, `${c} ${l}`); else assert.ok(l >= lim.light - 1e-3, `${c} ${l}`);
  }
});

test('Was dazukommt: Polarlicht, Nebel, See, Sonne und Hitze nur zu ihrer Zeit und in ihrer Sprache', () => {
  const st = (lang, iso) => skyState(at(iso), lang, iso.slice(0, 10));
  assert.equal(st('sv', '2026-12-19T21:00:00+01:00').aurora, 1);
  assert.equal(st('sv', '2026-12-19T12:00:00+01:00').aurora, 0);
  assert.equal(st('sv', '2027-06-21T23:30:00+02:00').aurora, 0, 'im Sommer kein Polarlicht');
  assert.equal(st('es', '2026-12-19T23:00:00+01:00').aurora, 0, 'über Madrid kein Polarlicht');
  assert.equal(st('sv', '2026-10-20T08:00:00+02:00').fog, 1);
  assert.equal(st('sv', '2026-10-20T16:00:00+02:00').fog, 0, 'Nebel nur morgens');
  assert.equal(st('sv', '2027-07-15T13:00:00+02:00').lake, 1);
  assert.equal(st('sv', '2026-12-19T12:00:00+01:00').lake, 0);
  assert.equal(st('es', '2027-07-15T16:00:00+02:00').heat, 1);
  assert.equal(st('es', '2026-12-19T14:00:00+01:00').heat, 0);
  assert.equal(st('es', '2026-12-19T14:00:00+01:00').sun, true);
  assert.equal(st('sv', '2026-12-19T14:00:00+01:00').sun, false);
});

test('Feste aus den Zeichen der Grüße: Kerzen den ganzen Tag, Feuer und Funken erst ab Sonnenuntergang', () => {
  const fest = (lang, iso) => skyState(at(iso), lang, iso.slice(0, 10)).fest;
  assert.equal(fest('sv', '2026-12-13T12:00:00+01:00'), 'candle', 'Lucia');
  assert.equal(fest('sv', '2026-11-29T09:00:00+01:00'), 'candle', 'erster Advent');
  assert.equal(fest('sv', '2027-04-30T21:30:00+02:00'), 'fire', 'Valborg abends');
  assert.equal(fest('sv', '2027-04-30T12:00:00+02:00'), '', 'Valborg mittags noch kein Feuer');
  assert.equal(fest('es', '2027-06-23T23:30:00+02:00'), 'fire', 'San Juan');
  assert.equal(fest('es', '2026-12-31T22:00:00+01:00'), 'spark', 'Nochevieja');
  assert.equal(fest('sv', '2026-12-19T21:00:00+01:00'), '');
});

test('Glut: aus vor der ersten Aufgabe, wächst mit dem Tagwerk, an Festen fest', () => {
  assert.equal(glutLevel(0, ''), 0);
  assert.ok(glutLevel(0.5, '') > glutLevel(0.1, '') && glutLevel(0.1, '') > 0);
  assert.equal(glutLevel(1, ''), 1);
  assert.equal(glutLevel(0, 'candle'), 0.8);
  assert.equal(glutLevel(0, 'fire'), 1.25);
});

// Statusleiste im Himmel (24.172.0): die Farbe vom oberen Rand, zu jeder Tageszeit in hell und dunkel
test('Statusleiste: Farbe vom oberen Rand des Himmels zwischen Grund und oberen Wolken', () => {
  const mix = app.get('skyTopMix');
  for (const [lang, iso] of [['sv', '2026-12-20T12:00:00+01:00'], ['sv', '2026-12-20T15:30:00+01:00'], ['es', '2027-06-21T21:40:00+02:00'], ['es', '2026-12-20T02:00:00+01:00']]) {
    for (const bg of ['#F3F5F4', '#111715']) {
      const c = skyState(at(iso), lang, iso.slice(0, 10)).c.map(x => skyTint(x, bg)), got = mix(c[0], c[1], bg);
      assert.match(got, /^#[0-9a-f]{6}$/, `${lang} ${iso} ${bg}`);
      // zwischen dem Grund und der Mischung der beiden oberen Wolken, näher am Grund
      const g = hexRgb(bg), m = hexRgb(got), w = [0, 1, 2].map(i => (c[0].match(/[\d.]+/g).map(Number)[i] + c[1].match(/[\d.]+/g).map(Number)[i]) / 2);
      m.forEach((v, i) => assert.ok(Math.abs(v - (g[i] + 0.47 * (w[i] - g[i]))) <= 1, `${lang} ${iso} ${bg}: ${got}`));
    }
  }
  assert.equal(mix('', 'rgba(1,2,3,0.5)', '#111715'), '', 'ohne Himmel leer');
  assert.equal(mix('rgba(1,2,3,0.5)', 'rgba(1,2,3,0.5)', 'rgb(0,0,0)'), '', 'Grund nicht als #rrggbb');
});

test('Aufleuchten nach dem Tagwerk (seit 26.12.31): Polarlicht nur, wenn welches stehen kann, sonst Sterne, am Tag und in der Dämmerung die Sonne', () => {
  const kind = (lang, when) => app.run(`flareKind(skyState(Date.parse('${when}'), '${lang}', '${when.slice(0, 10)}'))`);
  assert.equal(kind('sv', '2026-12-26T19:30:00+01:00'), 'aurora'); assert.equal(kind('sv', '2026-12-26T12:00:00+01:00'), 'sol'); assert.equal(kind('sv', '2027-05-10T01:00:00+02:00'), 'stern');
  assert.equal(kind('es', '2026-12-26T22:30:00+01:00'), 'stern'); assert.equal(kind('es', '2026-12-26T13:30:00+01:00'), 'sol'); assert.equal(kind('es', '2026-12-26T18:10:00+01:00'), 'sol');
  // Vor dem Stempel nichts, dann rasch hell, am Ende wieder aus
  const g = t => app.run(`flareGlow(${t})`);
  assert.equal(g(0), 0); assert.equal(g(0.7), 0); assert.ok(g(1.4) > 0.95); assert.ok(g(3.2) < 0.6); assert.ok(g(4.6) < 0.001);
});
