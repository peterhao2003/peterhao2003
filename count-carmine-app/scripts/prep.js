// Copies the game and its version.json into dist/ (what the app loads) and gives the app the same version.
// The version lives only in count-carmine/version.json (python3 scripts/version.py set <version>); the game reads it from there.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const game = path.join(root, '..', 'count-carmine');
const html = fs.readFileSync(path.join(game, 'index.html'), 'utf8');
const ver = fs.readFileSync(path.join(game, 'version.json'), 'utf8');
const m = [null, JSON.parse(ver).version];
if (!m[1]) throw new Error('no version in count-carmine/version.json');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'index.html'), html);
fs.writeFileSync(path.join(root, 'dist', 'version.json'), ver);
const cfgPath = path.join(root, 'src-tauri', 'tauri.conf.json');
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
// window title: "[Pre-Release] " while the version has a stage (beta, pre, rc), none for a final release
const title = (/-/.test(m[1]) ? '[Pre-Release] ' : '') + 'Count Carmine: The Velvet Duel';
if (cfg.version !== m[1] || cfg.app.windows[0].title !== title) {
  cfg.version = m[1]; cfg.app.windows[0].title = title;
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');
}
console.log('game', m[1]);
