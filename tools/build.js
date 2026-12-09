// Ajunta els mòduls en un sol fitxer HTML jugable (dist/mina-buferrera.html).
// Sense dependències: node tools/build.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const src = p => path.join(root, 'src', p);
let html = fs.readFileSync(src('index.html'), 'utf8');
const vendor = fs.readFileSync(src('vendor/three.bundle.js')).toString('base64');
const gameDir = src('game');
const parts = fs.readdirSync(gameDir).filter(f => f.endsWith('.js')).sort()
  .map(f => `/* ===== ${f} ===== */\n` + fs.readFileSync(path.join(gameDir, f), 'utf8'));
html = html.replace('/*VENDOR*/', () => vendor).replace('/*GAME*/', () => parts.join('\n'));
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const out = path.join(root, 'dist', 'mina-buferrera.html');
fs.writeFileSync(out, html);
console.log('Generat', out, (html.length / 1024).toFixed(0) + ' KB', '· mòduls:', parts.length);
