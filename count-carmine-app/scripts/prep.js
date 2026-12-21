// Copies the game into dist/ (what the app loads) and gives the app the game's own version.
// The version lives only in count-carmine/index.html (const VERSION).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, '..', 'count-carmine', 'index.html'), 'utf8');
const m = /const VERSION='([^']+)'/.exec(html);
if (!m) throw new Error('const VERSION not found in count-carmine/index.html');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'index.html'), html);
const cfgPath = path.join(root, 'src-tauri', 'tauri.conf.json');
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
if (cfg.version !== m[1]) { cfg.version = m[1]; fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n'); }
console.log('game', m[1]);
