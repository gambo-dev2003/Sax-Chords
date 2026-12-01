// Builds Tonica.html: the whole app in one file, fonts included as data URIs.
// Needed because a file opened from a phone's file manager (content:// URI)
// cannot resolve the sibling styles.css and app.js.
// Run with: npm run single
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const css = read('styles.css').replace(/url\(fonts\/([\w-]+\.woff2)\)/g, (_, f) => {
  const b64 = fs.readFileSync(path.join(ROOT, 'fonts', f)).toString('base64');
  return `url(data:font/woff2;base64,${b64})`;
});

const out = read('index.html')
  .replace(/^[ \t]*<link rel="(manifest|icon|apple-touch-icon|preload)"[^>]*>\n/gm, '')
  .replace('<link rel="stylesheet" href="styles.css" />', `<style>\n${css}\n</style>`)
  .replace('<script src="app.js" defer></script>', `<script>\n${read('app.js')}\n</script>`);

fs.writeFileSync(path.join(ROOT, 'Tonica.html'), out);
console.log(`Tonica.html  ${(Buffer.byteLength(out) / 1024 / 1024).toFixed(2)} MB`);
