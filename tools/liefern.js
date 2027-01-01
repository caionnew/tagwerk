#!/usr/bin/env node
// Liefern (seit 27.1.14): prüft, ob die Version überall steht, schreibt tagwerk-<version>.patch und spielt ihn zur Probe ein, auf demselben Weg
// wie in Termux (tools/einspielen.sh in einer frischen Kopie), baut dort und vergleicht jede Datei mit dem eigenen Build. Vorher war das ein
// Dutzend Befehle von Hand. Davor: node tools/pruefen.js, dann der Commit.
// Aufruf: node tools/liefern.js [Zielordner]   (Vorgabe /mnt/user-data/outputs)
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = process.argv[2] || '/mnt/user-data/outputs';
const sh = (cmd, args, cwd = ROOT, env = {}) => execFileSync(cmd, args, { cwd, encoding:'utf8', maxBuffer:1 << 28, stdio:['ignore', 'pipe', 'pipe'], env:{ ...process.env, ...env } });
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), files = d => fs.readdirSync(d, { recursive:true }).map(String).filter(f => fs.statSync(path.join(d, f)).isFile()).sort();
// Was vor dem Liefern stimmen muss; Rückgabe: Sätze für alles, was nicht stimmt
function faults({ version, lock, changelog, ideen, dirty, commits }){
  const out = [], first = (changelog.match(/^## (.+)$/m) || [])[1];
  if (dirty) out.push(`Nicht im Commit:\n${dirty}`);
  if (!commits.length) out.push('Kein Commit über origin/main');
  else if (!commits[0].startsWith(`${version}: `)) out.push(`Der letzte Commit beginnt nicht mit „${version}: “, sondern heißt „${commits[0]}“`);
  if (first !== version) out.push(`CHANGELOG.md beginnt mit ${first}`);
  if (lock.version !== version || lock.packages[''].version !== version) out.push('package-lock.json hat eine andere Version');
  if (!ideen.includes(`(nach ${version})`)) out.push(`docs/IDEEN.md: Zeile „Stand“ nennt nicht „(nach ${version})“`);
  return out;
}
function main(){
  const version = JSON.parse(read('package.json')).version;
  try { sh('git', ['fetch', '-q', 'origin']); } catch (e) { console.log('origin nicht erreichbar, es gilt der letzte bekannte Stand.'); }
  const bad = faults({ version, lock:JSON.parse(read('package-lock.json')), changelog:read('CHANGELOG.md'), ideen:read('docs/IDEEN.md'), dirty:sh('git', ['status', '--short']).trimEnd(), commits:sh('git', ['log', 'origin/main..HEAD', '--format=%s']).split('\n').filter(Boolean) });
  if (bad.length) { console.log(bad.join('\n')); return 1; }
  sh(process.execPath, ['tools/build.js']);
  const patch = path.join(OUT, `tagwerk-${version}.patch`), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tagwerk-liefern-')), home = path.join(tmp, 'home'), down = path.join(home, 'storage', 'downloads'), copy = path.join(home, 'tagwerk');
  fs.mkdirSync(OUT, { recursive:true }); fs.writeFileSync(patch, sh('git', ['format-patch', 'origin/main', '--stdout']));
  try {
    fs.mkdirSync(down, { recursive:true }); const bare = path.join(tmp, 'r.git');
    sh('git', ['clone', '-q', '--bare', ROOT, bare]); sh('git', ['update-ref', 'refs/heads/main', sh('git', ['rev-parse', 'origin/main']).trim()], bare); sh('git', ['symbolic-ref', 'HEAD', 'refs/heads/main'], bare);
    sh('git', ['clone', '-q', bare, copy]); sh('git', ['config', 'user.name', 'Probe'], copy); sh('git', ['config', 'user.email', 'probe@example.org'], copy);
    fs.copyFileSync(patch, path.join(down, path.basename(patch))); sh('sh', ['tools/einspielen.sh'], copy, { HOME:home });
    fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(copy, 'node_modules')); sh(process.execPath, ['tools/build.js'], copy);
    const a = path.join(ROOT, 'dist'), b = path.join(copy, 'dist'), fa = files(a), fb = files(b), diff = [...new Set(fa.concat(fb))].filter(f => !fa.includes(f) || !fb.includes(f) || !fs.readFileSync(path.join(a, f)).equals(fs.readFileSync(path.join(b, f))));
    if (diff.length) { console.log(`Nach dem Einspielen anders: ${diff.join(', ')}`); return 1; }
  } catch (e) { console.log(`Das Einspielen scheitert: ${(e.stdout || '') + (e.stderr || '') || e.message}`); return 1; }
  finally { fs.rmSync(tmp, { recursive:true, force:true }); }
  console.log(`${patch} (${Math.round(fs.statSync(patch).size / 1024)} KB), zur Probe eingespielt und gebaut: gleich.`);
  return 0;
}
module.exports = { faults };
if (require.main === module) process.exit(main());
