// KEMET production build: validates the site and copies it to dist/.
// Checks: JS syntax, every local file referenced from HTML/CSS/JS exists,
// every image key has both responsive WebP sizes, every #/route link resolves.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const INCLUDE = ['index.html', 'videos', 'assets', 'css', 'js'];
const errors = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const rel = f => path.relative(root, f).replace(/\\/g, '/');

// 1. JavaScript syntax
const jsFiles = walk(path.join(root, 'js')).filter(f => f.endsWith('.js'));
for (const f of jsFiles) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { errors.push(`Syntax error in ${rel(f)}:\n${e.stderr}`); }
}

// 2. Local references in index.html and CSS
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="(?!https?:|data:|#|mailto:)([^"]+)"/g)].map(m => m[1].split('?')[0]);
for (const r of refs) if (!fs.existsSync(path.join(root, r))) errors.push(`index.html references missing file: ${r}`);
for (const f of walk(path.join(root, 'css')).filter(f => f.endsWith('.css'))) {
  const css = fs.readFileSync(f, 'utf8');
  for (const m of css.matchAll(/url\(["']?(?!data:|https?:|#|%23)([^"')]+)["']?\)/g)) if (!fs.existsSync(path.resolve(path.dirname(f), m[1]))) errors.push(`${rel(f)} references missing file: ${m[1]}`);
}

// 3. Media keys: every key in media.js has both sizes; every key used in page scripts exists
const mediaSrc = fs.readFileSync(path.join(root, 'js/data/media.js'), 'utf8');
const media = JSON.parse(mediaSrc.slice(mediaSrc.indexOf('{'), mediaSrc.lastIndexOf('}') + 1));
for (const k of Object.keys(media)) for (const s of ['', '-sm']) if (!fs.existsSync(path.join(root, `assets/img/${k}${s}.webp`))) errors.push(`Missing image assets/img/${k}${s}.webp`);
const keyPattern = /['"]((?:met|site)-[a-z0-9-]+|rosetta|narmer|younger-memnon|nefertiti|tut-mask|cleopatra-bust|djoser-statue|khufu-ivory|thutmose3-luxor|akhenaten-colossus|grand-gallery|nfc-muography)['"]/g;
for (const f of jsFiles.filter(f => !f.endsWith('media.js'))) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(keyPattern)) if (!media[m[1]]) errors.push(`${rel(f)} uses unknown media key "${m[1]}"`);
}

// 3b. Static asset paths referenced from JavaScript must exist
for (const f of jsFiles) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(/['"`](assets\/[\w./-]+\.(?:webp|png|jpg|wav|js|svg))['"`]/g)) if (!fs.existsSync(path.join(root, m[1]))) errors.push(`${rel(f)} references missing asset ${m[1]}`);
}

// 4. Internal route links (#/route) resolve to a known route
const core = fs.readFileSync(path.join(root, 'js/core.js'), 'utf8');
const routes = new Set([''].concat([...core.matchAll(/'([a-z-]+)': \{ id: '/g)].map(m => m[1])));
const allText = [html, ...jsFiles.map(f => fs.readFileSync(f, 'utf8'))].join('\n');
for (const m of allText.matchAll(/href="#\/([a-z-]*)"/g)) if (!routes.has(m[1])) errors.push(`Link to unknown route #/${m[1]}`);

if (errors.length) { console.error(`\n✗ Build failed with ${errors.length} problem(s):\n- ` + errors.join('\n- ')); process.exit(1); }

// 5. Copy to dist/
fs.rmSync(dist, { recursive: true, force: true });
let bytes = 0, count = 0;
for (const item of INCLUDE) {
  const src = path.join(root, item);
  if (!fs.existsSync(src)) continue;
  for (const f of fs.statSync(src).isDirectory() ? walk(src) : [src]) {
    const out = path.join(dist, path.relative(root, f));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.copyFileSync(f, out); bytes += fs.statSync(f).size; count++;
  }
}
console.log(`✓ ${jsFiles.length} scripts checked, ${refs.length} HTML references, ${Object.keys(media).length} images, ${routes.size} routes`);
console.log(`✓ Built ${count} files (${(bytes / 1048576).toFixed(1)} MB) into dist/  →  preview with: npm run preview`);
