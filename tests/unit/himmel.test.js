// Himmel über Stockholm und Madrid (24.169.0, part_sky.js): Sonnenstand, Mondalter, Farben ohne Oliv, lesbare Mischung, was zu
// welcher Zeit dazukommt, Feste aus den Grüßen, Stärke der Glut.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadApp } = require('../helpers/load');
const app = loadApp();
const sunAt = app.get('sunAt'), moonAge = app.get('moonAge'), skyColors = app.get('skyColors'), skyTint = app.get('skyTint'), skyState = app.get('skyState');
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

test('Mondalter: Neumond und Vollmond aus den Tabellen (±1 Tag)', () => {
  const age = s => moonAge(at(s));
  assert.ok(age('2024-01-11T11:57:00Z') < 1 || age('2024-01-11T11:57:00Z') > 28.5);
  assert.ok(Math.abs(age('2024-01-25T17:54:00Z') - 14.77) < 1);
  assert.ok(Math.abs(age('2026-12-24T01:28:00Z') - 14.77) < 1, 'Vollmond am 24.12.2026');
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

// Statusleiste im Himmel (24.172.0): abgeschaltet seit 24.172.1, weil Firefox für Android `theme-color` in der installierten App
// nicht übernimmt. Die Rechnung bleibt für später und wird hier weiter geprüft.
test('Statusleiste: abgeschaltet, die Farbe vom oberen Rand des Himmels liegt aber bereit', () => {
  assert.equal(app.get('SKY_STATUSBAR'), false);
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
