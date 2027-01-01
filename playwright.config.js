// Browser-Tests gegen dist/ (vorher: npm run build), ausgeliefert über einen lokalen Server wie auf GitHub Pages:
// mit Service Worker, eigenem Speicher je Test und echtem Neuladen. Handygröße wie ein typisches Android-Gerät.
// Eigenes Chromium: CHROMIUM_PATH=/pfad/zu/chrome npm run test:e2e
// Zusätzlich Firefox: PW_FIREFOX=1 npx playwright test --project=firefox (vorher: npx playwright install firefox), eigener: FIREFOX_PATH=…
const { defineConfig } = require('@playwright/test');
const chromium = { name:'chromium', use:{ browserName:'chromium', launchOptions:process.env.CHROMIUM_PATH ? { executablePath:process.env.CHROMIUM_PATH } : {} } };
const firefox = { name:'firefox', use:{ browserName:'firefox', ...(process.env.FIREFOX_PATH ? { channel:'moz-firefox', launchOptions:{ executablePath:process.env.FIREFOX_PATH } } : {}) } };
module.exports = defineConfig({
  testDir:'tests/e2e',
  timeout:60000,
  fullyParallel:true,
  // Ein Browser je Kern, mindestens zwei (Vorgabe wäre die Hälfte der Kerne): auf zwei Kernen 1:50 statt 3:40 Minuten, mit mehr als einem
  // je Kern wird es nicht schneller (27.1.14). GitHub hat vier Kerne, bis 27.1.13 liefen dort nur zwei Browser
  workers:Math.max(2, require('os').availableParallelism()),
  // Bei GitHub darf ein Test zweimal neu anlaufen: Ein Wackler unter Last ist keine Meldung wert, ein Fehler scheitert dreimal
  retries:process.env.CI ? 2 : 0,
  reporter:process.env.CI ? 'github' : 'list',
  webServer:{ command:'node tools/serve.js 4173', url:'http://127.0.0.1:4173/', reuseExistingServer:!process.env.CI, timeout:20000 },
  use:{
    viewport:{ width:412, height:860 },
    deviceScaleFactor:2,
    colorScheme:'dark',
    actionTimeout:5000
  },
  projects:process.env.PW_FIREFOX ? [chromium, firefox] : [chromium]
});
