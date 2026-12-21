// Copies the game into dist/ (what the app loads) and gives the app the game's own version.
// The version lives in count-carmine/index.html (const VERSION); version.json records it (scripts/version.py).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, '..', 'count-carmine', 'index.html'), 'utf8');
const m = /const VERSION='([^']+)'/.exec(html);
if (!m) throw new Error('const VERSION not found in count-carmine/index.html');
// version.json (top of the repository) must say the same: python3 scripts/version.py set <version> writes both
const rec = JSON.parse(fs.readFileSync(path.join(root, '..', 'version.json'), 'utf8'));
if (rec.version !== m[1]) throw new Error(`version.json says ${rec.version} but index.html VERSION is ${m[1]}: run python3 scripts/version.py set ${m[1]}`);
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'index.html'), html);
const cfgPath = path.join(root, 'src-tauri', 'tauri.conf.json');
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
// window title: "[Pre-Release] " while the version has a stage (beta, pre, rc), none for a final release
const title = (/-/.test(m[1]) ? '[Pre-Release] ' : '') + 'Count Carmine: The Velvet Duel';
if (cfg.version !== m[1] || cfg.app.windows[0].title !== title) {
  cfg.version = m[1]; cfg.app.windows[0].title = title;
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');
}
console.log('game', m[1]);
