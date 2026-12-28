#!/usr/bin/env node
// Einheitstests mit allen Kernen. node --test nimmt von sich aus einen Kern weniger, auf zwei Kernen also nur einen: 61 s statt
// 36 s (gemessen am 19.12.). Weitere Argumente gehen an node --test, etwa eine einzelne Datei statt aller.
// Alle laufen mit derselben Uhr (tests/helpers/uhr.js), über NODE_OPTIONS, damit sie in jedem Testprozess gilt.
const { spawnSync } = require('child_process'), os = require('os'), path = require('path');
const args = process.argv.slice(2), files = args.filter(a => !a.startsWith('-'));
const r = spawnSync(process.execPath, ['--test', `--test-concurrency=${Math.max(2, os.availableParallelism())}`, ...args.filter(a => a.startsWith('-')), ...(files.length ? files : ['tests/unit/*.test.js'])], { stdio:'inherit', env:Object.assign({}, process.env, { NODE_OPTIONS:`${process.env.NODE_OPTIONS || ''} --require "${path.join(__dirname, '..', 'tests', 'helpers', 'uhr.js')}"`.trim() }) });
process.exit(r.status == null ? 1 : r.status);
