// Tonica end-to-end checks. Run with: npm test   (needs: npm install)
// Serves the app on a local port, drives it in headless Chromium and fails on the first wrong result.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = p.endsWith(path.sep) ? path.join(p, 'index.html') : p;
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

let failed = 0;
function check(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : `\n     got:  ${JSON.stringify(got)}\n     want: ${JSON.stringify(want)}`}`,
  );
}

(async () => {
  await new Promise((r) => server.listen(0, 'localhost', r));
  const BASE = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ locale: 'it-IT', viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const fresh = async (state) => {
    await page.goto(BASE);
    await page.evaluate((s) => {
      localStorage.clear();
      if (s) localStorage.setItem('saxst', JSON.stringify(s));
    }, state);
    await page.reload();
  };
  const titles = () => page.$$eval('#out .card .to', (e) => e.map((x) => x.textContent));

  // Transposition and chord parsing (score in C, alto sax in E flat)
  await fresh({ from: 'C', sax: 'alto', names: 'it' });
  await page.fill('#q', 'Cm7 F7 Bbmaj7 Cø7 C9sus4 Cm6/9 Bb/D Sol-7 Re7♭9');
  check('alto sax transposition', await titles(), [
    'Lam7',
    'Re7',
    'Solmaj7',
    'Lam7♭5',
    'La9sus4',
    'Lam6/9',
    'Sol/Si',
    'Mim7',
    'Si7♭9',
  ]);
  await page.fill('#q', 'Xyz');
  check('unknown chord shows an error card', await page.$$eval('#out .err', (e) => e.length), 1);

  // Chart syntax: bars, hold, repeat, N.C., repeat signs
  const tl = async (q) => {
    await page.fill('#q', q);
    return page.evaluate(() => __tonica.timeline().ev.map((e) => [e.ci, e.start, e.len]));
  };
  check('one chord per slot', await tl('C F'), [
    [0, 0, 4],
    [1, 4, 4],
  ]);
  check('bars split evenly', await tl('C / / / | F G'), [
    [0, 0, 4],
    [1, 4, 2],
    [2, 6, 2],
  ]);
  check('% and N.C.', await tl('C | % | N.C. | F'), [
    [0, 0, 4],
    [0, 4, 4],
    [-1, 8, 4],
    [1, 12, 4],
  ]);
  check('repeat x3', (await tl('|: C | F :| x3 G')).length, 7);

  // Tuner: pitch detection on synthetic tones, low bass to flute range, within 2 cents
  const cents = await page.evaluate(() =>
    [41.2, 82.41, 233.08, 440, 987.77, 2093].map((f) => {
      const b = new Float32Array(4096);
      for (let i = 0; i < b.length; i++) b[i] = 0.3 * (2 * (((f * i) / 48000) % 1) - 1);
      return Math.abs(Math.round(1200 * Math.log2(__tonica.pitchOf(b, 48000) / f))) <= 2;
    }),
  );
  check('tuner hears every register', cents, [true, true, true, true, true, true]);
  check('tuner ignores silence', await page.evaluate(() => __tonica.pitchOf(new Float32Array(4096), 48000)), 0);

  // Key view
  await page.goto(BASE + '#tonalita');
  for (const [k, want] of [
    ['Sib', 'Sol maggiore'],
    ['C major', 'La maggiore'],
    ['Fa magg.', 'Re maggiore'],
    ['A minor', 'Fa♯ minore'],
  ]) {
    await page.fill('#key', k);
    check(`key ${k}`, (await page.textContent('#keyout .big')).split('per')[0].trim(), want);
  }

  // Guitar: playable shapes
  await fresh({ from: 'C', sax: 'guitar', names: 'en', q: 'Am Dm7' });
  const shapes = await page.$$eval('.shapes svg', (e) => e.map((s) => s.getAttribute('aria-label').split(': ')[1]));
  check('Am open shape', shapes[0], 'x 0 2 2 1 0');
  check('Dm7 open shape', shapes[3], 'x x 0 2 1 1');

  // Playback stops by itself without repeat
  await fresh({ q: 'C F', loop: false, bpm: 240 });
  await page.click('#tplay');
  await page.waitForTimeout(2600);
  check('progression ends cleanly', await page.getAttribute('#tplay', 'aria-label'), 'Suona la progressione');

  // Songs: save, delete, undo
  await fresh({ q: 'Dm7 G7 | Cmaj7' });
  await page.click('#savebtn');
  await page.fill('#savename', 'Uno');
  await page.click('#saveform .prim');
  await page.click('[data-del="0"]');
  await page.click('.tact');
  check('undo delete', await page.$$eval('[data-s]', (e) => e.map((x) => x.textContent)), ['Uno']);

  // ⋯ menu, growing chord box, browser bar colour following a forced theme
  await page.click('#moremenu summary');
  check('more menu opens', await page.$eval('#moremenu', (d) => d.open), true);
  await page.click('.edhead .lab');
  check('more menu closes on a tap outside', await page.$eval('#moremenu', (d) => d.open), false);
  await page.fill('#q', 'Dm7 G7 | Cmaj7 | Am7 D7 | Gmaj7 | Em7 A7 | Dm7 G7 | Cmaj7');
  check('chord box grows with the chart', await page.$eval('#q', (q) => q.offsetHeight > 70), true);
  await page.click('#instbtn');
  await page.click('#theme [data-v=dark]');
  check(
    'forced theme sets the browser bar',
    await page.$$eval('meta[name=theme-color]', (m) => m.map((x) => x.content)),
    ['#0c0d10', '#0c0d10'],
  );
  await page.keyboard.press('Escape');

  // English interface
  const en = await (await browser.newContext({ locale: 'en-US' })).newPage();
  await en.goto(BASE);
  check('English tabs', await en.$$eval('#tabs button', (e) => e.map((x) => x.textContent.trim())), [
    'Chords',
    'Keys',
    'Scales',
    'Metronome',
    'Tuner',
  ]);

  // Offline: the service worker serves the app without network
  const off = await browser.newContext();
  const op = await off.newPage();
  await op.goto(BASE);
  await op.evaluate(() => navigator.serviceWorker.ready);
  await op.reload();
  await off.setOffline(true);
  await op.reload();
  check('works offline', await op.$$eval('#out .card', (e) => e.length > 0), true);

  check('no JavaScript errors', errors, []);
  await browser.close();
  server.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
