// Builds the Play Store screenshots in store/ (1080×1920, Italian and English):
// a headline above the real app, running in a phone frame.
// Run with: npm run screenshots   (needs: npm install, npx playwright install chromium)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'store');
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

const CHART = 'Dm7 G7 | Cmaj7 | Am7 D7 | Gmaj7';
/* scroll the first chord card to the top of the phone */
const toCard = (f) => f.evaluate(() => window.scrollTo(0, document.querySelector('#out .card').offsetTop - 14));

const SHOTS = [
  {
    file: '1-accordi',
    it: ['Scrivi gli accordi.<br>Leggili già <em>trasposti</em>.', 'Per sax, tromba, clarinetto, corno e ogni strumento'],
    en: ['Type the chords.<br>Read them <em>transposed</em>.', 'For sax, trumpet, clarinet, horn and every instrument'],
    es: ['Escribe los acordes.<br>Léelos <em>transportados</em>.', 'Para saxo, trompeta, clarinete, trompa y cualquier instrumento'],
    st: { sax: 'alto', q: CHART },
    hash: 'accordi',
  },
  {
    file: '2-scheda',
    it: ['Ogni accordo,<br><em>nota per nota</em>', 'Pentagramma, gradi e le scale per improvvisare'],
    en: ['Every chord,<br><em>note by note</em>', 'Staff, chord tones and scales to improvise on'],
    es: ['Cada acorde,<br><em>nota a nota</em>', 'Pentagrama, grados y escalas para improvisar'],
    st: { sax: 'alto', q: CHART },
    hash: 'accordi',
    prep: toCard,
  },
  {
    file: '3-chitarra',
    it: ['Diteggiature<br><em>pronte da suonare</em>', 'Chitarra, basso, pianoforte e archi'],
    en: ['Shapes<br><em>ready to play</em>', 'Guitar, bass, piano and strings'],
    es: ['Digitaciones<br><em>listas para tocar</em>', 'Guitarra, bajo, piano y cuerdas'],
    st: { sax: 'guitar', q: 'Am7' },
    hash: 'accordi',
    prep: toCard,
  },
  {
    file: '4-metronomo',
    it: ['Un metronomo<br>da <em>professionista</em>', 'Ogni metrica, con accenti e suddivisioni'],
    en: ['A metronome<br>for <em>professionals</em>', 'Any time signature, with accents and subdivisions'],
    es: ['Un metrónomo<br><em>profesional</em>', 'Cualquier compás, con acentos y subdivisiones'],
    st: { sax: 'alto', bpm: 96 },
    hash: 'metronomo',
  },
  {
    file: '5-scale',
    it: ['Tutte le scale,<br>sul <em>tuo strumento</em>', 'Modi, bebop, pentatoniche e simmetriche'],
    en: ['Every scale,<br>on <em>your instrument</em>', 'Modes, bebop, pentatonic and symmetric'],
    es: ['Todas las escalas,<br>en <em>tu instrumento</em>', 'Modos, bebop, pentatónicas y simétricas'],
    st: { sax: 'tenor' },
    hash: 'scale',
    prep: (f) =>
      f.evaluate(() => [...document.querySelectorAll('#roots button')].find((b) => /^(Sol|G)$/.test(b.textContent.trim()))?.click()),
  },
  {
    file: '6-tonalita',
    it: ['Che tonalità<br>è <em>per me</em>?', 'Armatura e accordi della tonalità, già trasposti'],
    en: ['What key<br>is it <em>for me</em>?', 'Key signature and chords, already transposed'],
    es: ['¿Qué tonalidad<br><em>me toca</em>?', 'Armadura y acordes de la tonalidad, ya transportados'],
    st: { sax: 'alto' },
    stLang: { it: { key: 'Sib' }, en: { key: 'Bb' }, es: { key: 'Si♭' } },
    hash: 'tonalita',
  },
  {
    file: '7-accordatore',
    it: ["L'accordatore<br>che <em>legge come te</em>", 'La nota già scritta per il tuo strumento'],
    en: ['A tuner that<br><em>reads like you</em>', 'The note as written for your instrument'],
    es: ['Un afinador<br>que <em>lee como tú</em>', 'La nota ya escrita para tu instrumento'],
    st: { sax: 'tenor' },
    hash: 'accordatore',
    /* a tenor sax playing its written B♭ (concert A♭3), 3 cents sharp, with the tuner on */
    prep: (f, lang) =>
      f.evaluate((lang) => {
        __tonica.tunerShow(207.65 * 2 ** (3 / 1200));
        document.getElementById('tmic').textContent = { it: "Ferma l'accordatore", en: 'Stop the tuner', es: 'Detener el afinador' }[lang];
      }, lang),
  },
];

const frameHTML = (base, [h1, sub]) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:J;font-weight:400 800;src:url(${base}fonts/jakarta-latin.woff2) format('woff2')}
@font-face{font-family:J;font-weight:400 800;src:url(${base}fonts/jakarta-latin-ext.woff2) format('woff2');unicode-range:U+0100-02FF}
html,body{margin:0;width:540px;height:960px;overflow:hidden;background:#0c0d10}
body{font-family:J,sans-serif;background:radial-gradient(120% 55% at 50% 0%,rgba(244,174,69,.17),rgba(244,174,69,0) 60%),#0c0d10;color:#f3eee6}
h1{margin:58px 20px 0;text-align:center;font-size:42px;line-height:45px;font-weight:800;letter-spacing:-.045em}
h1 em{font-style:normal;color:#f4ae45}
p{margin:16px 20px 0;text-align:center;font-size:17px;font-weight:500;letter-spacing:-.01em;color:#9c9da4}
.phone{position:absolute;left:62px;top:280px;width:415px;height:760px;border-radius:50px;background:#16171b;
  border:1px solid rgba(255,255,255,.07);box-shadow:0 0 90px 30px rgba(0,0,0,.55)}
.screen{position:absolute;left:7px;top:7px;width:400px;height:860px;border-radius:42px;overflow:hidden;background:#0c0d10}
iframe{border:0;width:400px;height:860px;display:block}
</style></head><body><h1>${h1}</h1><p>${sub}</p><div class="phone"><div class="screen"><iframe></iframe></div></div></body></html>`;

(async () => {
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
  await new Promise((r) => server.listen(0, 'localhost', r));
  const BASE = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  for (const lang of ['it', 'en', 'es']) {
    const ctx = await browser.newContext({
      locale: { it: 'it-IT', en: 'en-US', es: 'es-ES' }[lang],
      viewport: { width: 540, height: 960 },
      deviceScaleFactor: 2,
      colorScheme: 'dark',
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    });
    const page = await ctx.newPage();
    for (const s of SHOTS) {
      const html = frameHTML(BASE, s[lang]);
      await page.route(BASE + '__shot.html', (r) => r.fulfill({ contentType: 'text/html', body: html }));
      await page.goto(BASE + '__shot.html');
      await page.unroute(BASE + '__shot.html');
      const state = { from: 'C', names: lang === 'en' ? 'en' : 'it', theme: 'dark', lang, ...s.st, ...(s.stLang?.[lang] || {}) };
      await page.evaluate((st) => {
        localStorage.clear();
        localStorage.setItem('saxst', JSON.stringify(st));
      }, state);
      await page.$eval('iframe', (f, src) => (f.src = src), BASE + '#' + s.hash);
      const f = await (await page.waitForSelector('iframe')).contentFrame();
      await f.waitForLoadState('load');
      await f.evaluate(() => document.fonts.ready);
      if (s.prep) await s.prep(f, lang);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);
      const out = path.join(OUT, `screenshot-${lang}-${s.file}.png`);
      await page.screenshot({ path: out });
      console.log(path.relative(ROOT, out));
    }
    await ctx.close();
  }
  await browser.close();
  server.close();
})();
