// Builds the Play Store pictures in store/ from the real app, in Italian, English and Spanish:
//   telefono-*  1080×1920, a headline above the app running in a phone frame
//   tablet-*    1920×1200, a headline above the app on a wide screen
//   grafica-*   1024×500, the feature graphic
// Run with: npm run screenshots   (needs: npm install, npx playwright install chromium)
// Only some of them: npm run screenshots -- store 'tablet-it'
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'store');
const ONLY = process.argv[3] && new RegExp(process.argv[3]);
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

const CHART = 'Dm7 G7 | Cmaj7 | Am7 D7';
const TUNE =
  '[A] Am7 | D7 | Gmaj7 | Cmaj7 | F#m7b5 | B7 | Em7 | % [B] F#m7b5 | B7b9 | Em7 | % | Am7 | D7 | Gmaj7 | % ' +
  '[C] F#m7b5 | B7b9 | Em7 Eb7 | Dm7 Db7 | Cmaj7 | B7b9 | Em7 | %';
const NAME = { it: 'Un brano di 24 battute', en: 'A 24-bar tune', es: 'Un tema de 24 compases' };
/* scroll the first chord card to the top of the phone */
const toCard = (f) => f.evaluate(() => window.scrollTo(0, document.querySelector('#out .card').offsetTop - 14));
/* the disc and the metronome are ready when they are drawn and at rest */
const drawn = (f, what) =>
  f.waitForFunction((w) => __tonica[w]().view?.kind === '3d' && !__tonica[w]().raf, what, {
    timeout: 60000,
    polling: 200,
  });
/* light one bar of the sheet, as while it plays */
const lit = (f, n) =>
  f.evaluate((n) => {
    const b = document.querySelectorAll('#lbars .lb')[n];
    b.classList.add('now');
    b.querySelector('.lc').classList.add('now');
  }, n);

/* the music stand, inside its frame instead of over the whole screen */
const stand = async (f) => {
  await f.evaluate(() => {
    document.documentElement.requestFullscreen = undefined;
    document.getElementById('lopen').click();
  });
  await lit(f, 9);
};

const PHONE = [
  {
    file: '1-accordi',
    it: [
      'Scrivi gli accordi.<br>Leggili già <em>trasposti</em>.',
      'Per sax, tromba, clarinetto, corno e ogni strumento',
    ],
    en: ['Type the chords.<br>Read them <em>transposed</em>.', 'For sax, trumpet, clarinet, horn and every instrument'],
    es: [
      'Escribe los acordes.<br>Léelos <em>transportados</em>.',
      'Para saxo, trompeta, clarinete, trompa y cualquier instrumento',
    ],
    st: { sax: 'alto', q: CHART },
    hash: 'accordi',
  },
  {
    file: '2-cerchio',
    it: ['Il cerchio<br>delle tonalità, <em>in 3D</em>', 'Giralo con un dito: vedi e senti ogni tonalità'],
    en: ['The circle<br>of fifths, <em>in 3D</em>', 'Turn it with a finger: see and hear every key'],
    es: ['El círculo<br>de quintas, <em>en 3D</em>', 'Gíralo con un dedo: mira y escucha cada tonalidad'],
    st: { sax: 'alto', q: CHART, cir: [1, 0] },
    hash: 'cerchio',
    prep: async (f) => {
      await drawn(f, 'wheel');
      await f.evaluate(() =>
        window.scrollTo(0, document.getElementById('wheel').getBoundingClientRect().top + scrollY + 4),
      );
    },
  },
  {
    file: '3-leggio',
    it: ['Tutto il brano<br><em>sul leggio</em>', 'A schermo intero, già trasposto, battuta per battuta'],
    en: ['The whole tune<br><em>on the stand</em>', 'Full screen, already transposed, bar by bar'],
    es: ['Todo el tema<br><em>en el atril</em>', 'A pantalla completa, ya transportado, compás a compás'],
    st: { sax: 'alto', q: TUNE },
    named: true,
    hash: 'accordi',
    prep: stand,
  },
  {
    file: '4-scheda',
    it: ['Ogni accordo,<br><em>nota per nota</em>', 'Pentagramma, gradi e le scale per improvvisare'],
    en: ['Every chord,<br><em>note by note</em>', 'Staff, chord tones and scales to improvise on'],
    es: ['Cada acorde,<br><em>nota a nota</em>', 'Pentagrama, grados y escalas para improvisar'],
    st: { sax: 'alto', q: CHART },
    hash: 'accordi',
    prep: toCard,
  },
  {
    file: '5-metronomo',
    it: ['Il metronomo,<br><em>quello vero</em>', 'Sposta il peso, tocca, suona. Ogni metrica, con accenti'],
    en: ['The metronome,<br><em>the real one</em>', 'Slide the weight, tap, play. Any time signature'],
    es: ['El metrónomo,<br><em>el de verdad</em>', 'Mueve el peso, toca, suena. Cualquier compás'],
    st: { sax: 'alto', bpm: 96 },
    hash: 'metronomo',
    prep: (f) => drawn(f, 'metro'),
  },
  {
    file: '6-accordatore',
    it: ["L'accordatore<br>che <em>legge come te</em>", 'La nota già scritta per il tuo strumento'],
    en: ['A tuner that<br><em>reads like you</em>', 'The note as written for your instrument'],
    es: ['Un afinador<br>que <em>lee como tú</em>', 'La nota ya escrita para tu instrumento'],
    st: { sax: 'tenor' },
    hash: 'accordatore',
    /* a tenor sax playing its written B♭ (concert A♭3), 3 cents sharp, with the tuner on */
    prep: (f, lang) =>
      f.evaluate((lang) => {
        __tonica.tunerShow(207.65 * 2 ** (3 / 1200));
        document.getElementById('tmic').textContent = {
          it: "Ferma l'accordatore",
          en: 'Stop the tuner',
          es: 'Detener el afinador',
        }[lang];
      }, lang),
  },
  {
    file: '7-scale',
    it: ['Tutte le scale,<br>sul <em>tuo strumento</em>', 'Modi, bebop, pentatoniche e simmetriche'],
    en: ['Every scale,<br>on <em>your instrument</em>', 'Modes, bebop, pentatonic and symmetric'],
    es: ['Todas las escalas,<br>en <em>tu instrumento</em>', 'Modos, bebop, pentatónicas y simétricas'],
    st: { sax: 'tenor' },
    hash: 'scale',
    prep: (f) =>
      f.evaluate(() =>
        [...document.querySelectorAll('#roots button')].find((b) => /^(Sol|G)$/.test(b.textContent.trim()))?.click(),
      ),
  },
  {
    file: '8-chitarra',
    it: ['Diteggiature<br><em>pronte da suonare</em>', 'Chitarra, basso, pianoforte e archi'],
    en: ['Shapes<br><em>ready to play</em>', 'Guitar, bass, piano and strings'],
    es: ['Digitaciones<br><em>listas para tocar</em>', 'Guitarra, bajo, piano y cuerdas'],
    st: { sax: 'guitar', q: 'Am7' },
    hash: 'accordi',
    prep: toCard,
  },
];

const TABLET = [
  {
    file: '1-cerchio',
    it: ['Il cerchio delle tonalità, <em>in 3D</em>'],
    en: ['The circle of fifths, <em>in 3D</em>'],
    es: ['El círculo de quintas, <em>en 3D</em>'],
    st: { sax: 'alto', q: CHART, cir: [1, 0] },
    hash: 'cerchio',
    prep: (f) => drawn(f, 'wheel'),
  },
  {
    file: '2-spartito',
    it: ['Tutto il brano, <em>già trasposto</em>'],
    en: ['The whole tune, <em>already transposed</em>'],
    es: ['Todo el tema, <em>ya transportado</em>'],
    st: { sax: 'alto', q: TUNE },
    named: true,
    hash: 'accordi',
    prep: (f) => lit(f, 9),
  },
  {
    file: '3-metronomo',
    it: ['Il metronomo, <em>quello vero</em>'],
    en: ['The metronome, <em>the real one</em>'],
    es: ['El metrónomo, <em>el de verdad</em>'],
    st: { sax: 'alto', bpm: 96 },
    hash: 'metronomo',
    prep: (f) => drawn(f, 'metro'),
  },
  {
    file: '4-leggio',
    it: ['Sul leggio, <em>a schermo intero</em>'],
    en: ['On the stand, <em>in full screen</em>'],
    es: ['En el atril, <em>a pantalla completa</em>'],
    st: { sax: 'alto', q: TUNE },
    named: true,
    hash: 'accordi',
    prep: stand,
  },
];

const CLAIM = {
  it: ['Accordi, scale<br>e tonalità per il<br><em>tuo strumento</em>', 'Trasposti, da leggere e da ascoltare'],
  en: ['Chords, scales<br>and keys for<br><em>your instrument</em>', 'Transposed, to read and to hear'],
  es: ['Acordes, escalas<br>y tonalidades para<br><em>tu instrumento</em>', 'Transportados, para leer y escuchar'],
};

const face = (
  base,
) => `@font-face{font-family:J;font-weight:400 800;src:url(${base}fonts/jakarta-latin.woff2) format('woff2')}
@font-face{font-family:J;font-weight:400 800;src:url(${base}fonts/jakarta-latin-ext.woff2) format('woff2');unicode-range:U+0100-02FF}`;
/* a dark stage with the light from above, a headline, and the app in its frame */
const frame = (base, [h1, sub = ''], o) => `<!doctype html><html><head><meta charset="utf-8"><style>
${face(base)}
html,body{margin:0;width:${o.w}px;height:${o.h}px;overflow:hidden;background:#0c0d10}
body{font-family:J,sans-serif;background:radial-gradient(${o.glow} at 50% -4%,rgba(244,174,69,.3),rgba(244,174,69,.08) 45%,rgba(244,174,69,0) 72%),#0c0d10;color:#f3eee6}
h1{margin:${o.top}px 20px 0;text-align:center;font-size:${o.size}px;line-height:1.08;font-weight:800;letter-spacing:-.045em}
h1 em{font-style:normal;color:#f4ae45}
p{margin:15px 20px 0;text-align:center;font-size:17px;font-weight:500;letter-spacing:-.01em;color:#a9a9af}
.dev{position:absolute;left:${(o.w - o.fw) / 2 - 9}px;top:${o.y}px;width:${o.fw}px;height:${o.fh}px;padding:9px;border-radius:${o.r + 9}px;
  background:linear-gradient(180deg,#3a3b41,#17181c 14%,#101114);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 0 0 1px rgba(0,0,0,.6),0 0 110px 20px rgba(244,174,69,.1),0 40px 90px rgba(0,0,0,.7)}
iframe{border:0;width:${o.fw}px;height:${o.fh}px;display:block;border-radius:${o.r}px;background:#0c0d10}
</style></head><body><h1>${h1}</h1>${sub ? `<p>${sub}</p>` : ''}<div class="dev"><iframe></iframe></div></body></html>`;

const KINDS = [
  ['telefono', PHONE, { w: 540, h: 960, top: 52, size: 42, glow: '110% 50%', y: 262, fw: 400, fh: 860, r: 42 }, 2],
  ['tablet', TABLET, { w: 1536, h: 960, top: 34, size: 50, glow: '80% 60%', y: 126, fw: 1250, fh: 830, r: 26 }, 1.25],
];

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
  /* WebGL works without a graphics card too: slower, but the same picture */
  const browser = await chromium.launch({
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const context = (lang, w, h, k) =>
    browser.newContext({
      locale: { it: 'it-IT', en: 'en-US', es: 'es-ES' }[lang],
      viewport: { width: w, height: h },
      deviceScaleFactor: k,
      colorScheme: 'dark',
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    });
  const load = async (page, html) => {
    await page.route(BASE + '__shot.html', (r) => r.fulfill({ contentType: 'text/html', body: html }));
    await page.goto(BASE + '__shot.html');
    await page.unroute(BASE + '__shot.html');
  };
  const remember = (page, lang, s) =>
    page.evaluate(
      ([st, songs]) => {
        localStorage.clear();
        sessionStorage.setItem('tonica-intro', '1');
        localStorage.setItem('saxst', JSON.stringify(st));
        if (songs) localStorage.setItem('saxsongs', JSON.stringify(songs));
      },
      [
        { from: 'C', names: lang === 'en' ? 'en' : 'it', theme: 'dark', fx: 'full', lang, ...s.st },
        s.named && [{ n: NAME[lang], q: s.st.q, from: 'C' }],
      ],
    );
  const save = async (page, name) => {
    /* a focus inside the frame may have scrolled the page around it */
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 90 });
    console.log(name + '.jpg');
  };

  for (const lang of ['it', 'en', 'es']) {
    for (const [kind, shots, o, k] of KINDS) {
      const list = shots.filter((s) => !ONLY || ONLY.test(`${kind}-${lang}-${s.file}`));
      if (!list.length) continue;
      const ctx = await context(lang, o.w, o.h, k);
      const page = await ctx.newPage();
      for (const s of list) {
        await load(page, frame(BASE, s[lang], o));
        await remember(page, lang, s);
        await page.$eval('iframe', (f, src) => (f.src = src), BASE + '#' + s.hash);
        const f = await (await page.waitForSelector('iframe')).contentFrame();
        await f.waitForLoadState('load');
        await f.evaluate(() => document.fonts.ready);
        if (s.named) {
          await f.click('#songs [data-s]');
          await f.evaluate(() => {
            document.getElementById('toast').style.display = 'none';
            window.scrollTo(0, 0);
          });
        }
        if (s.prep) await s.prep(f, lang);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(500);
        await save(page, `${kind}-${lang}-${s.file}`);
      }
      await ctx.close();
    }
    if (ONLY && !ONLY.test('grafica-' + lang)) continue;
    /* the feature graphic: the disc of the app, cut out, beside the name */
    const ctx = await context(lang, 1000, 1000, 1.4);
    const page = await ctx.newPage();
    await page.goto(BASE);
    await remember(page, lang, { st: { sax: 'alto', q: CHART, cir: [1, 0] } });
    await page.goto(BASE + '#cerchio');
    await page.reload();
    await drawn(page, 'wheel');
    await page.addStyleTag({
      content: `*{animation:none!important}html,body,.wrap,.view,.glass{background:none!important;box-shadow:none!important;border-color:transparent!important}
        body::before,body::after,.stage,.glass::before,.glass::after{display:none!important}`,
    });
    const disc = (await page.locator('#wheel .wview').screenshot({ omitBackground: true })).toString('base64');
    const g = await context(lang, 1024, 500, 1);
    const art = await g.newPage();
    const [h1, sub] = CLAIM[lang];
    await load(
      art,
      `<!doctype html><html><head><meta charset="utf-8"><style>${face(BASE)}
html,body{margin:0;width:1024px;height:500px;overflow:hidden}
body{position:relative;font-family:J,sans-serif;color:#f3eee6;background:radial-gradient(60% 120% at 74% -12%,rgba(244,174,69,.42),rgba(244,174,69,.1) 48%,rgba(244,174,69,0) 75%),#0c0d10}
.b{position:absolute;left:58px;top:52px;display:flex;align-items:center;gap:14px;font-size:30px;font-weight:800;letter-spacing:-.04em}
.b img{width:56px;height:56px;border-radius:14px}
h1{position:absolute;left:58px;top:140px;margin:0;font-size:53px;line-height:57px;font-weight:800;letter-spacing:-.05em}
h1 em{font-style:normal;color:#f4ae45}
p{position:absolute;left:60px;top:334px;margin:0;font-size:20px;font-weight:500;color:#b4b3b6}
.d{position:absolute;left:478px;top:-14px;width:590px}
</style></head><body><img class="d" src="data:image/png;base64,${disc}"><div class="b"><img src="${BASE}icon-192.png">Tonica</div><h1>${h1}</h1><p>${sub}</p></body></html>`,
    );
    await art.evaluate(() => document.fonts.ready);
    await art.waitForTimeout(300);
    await save(art, 'grafica-' + lang);
    await g.close();
    await ctx.close();
  }
  await browser.close();
  server.close();
})();
