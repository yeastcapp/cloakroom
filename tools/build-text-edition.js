// Makes the text-only edition's interface: copies src/ to dist-text/ and switches edition.js to 'text'.
// Runs automatically before `npm run dev:text` and `npm run build:text` (see src-tauri/tauri.text.conf.json).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const from = path.join(root, 'src'), to = path.join(root, 'dist-text');
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });
const ed = path.join(to, 'edition.js');
const src = fs.readFileSync(ed, 'utf8');
const out = src.replace("const EDITION='full';", "const EDITION='text';");
if (out === src) throw new Error('edition.js no longer has the line this script switches');
fs.writeFileSync(ed, out);
console.log('Text-only edition interface written to dist-text/');
