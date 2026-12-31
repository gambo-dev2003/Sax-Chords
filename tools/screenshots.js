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

/* the letters and the colours of the app */
const face = (base) => `@font-face{font-family:B;font-weight:500 900;src:url(${base}fonts/besley.woff2) format('woff2')}
@font-face{font-family:B;font-style:italic;font-weight:400 900;src:url(${base}fonts/besley-italic.woff2) format('woff2')}
@font-face{font-family:F;font-weight:400 800;src:url(${base}fonts/franklin.woff2) format('woff2')}
h1{font-family:B,serif;font-weight:700;letter-spacing:-.02em;color:#fff4e2;text-shadow:0 2px 3px rgba(0,0,0,.45)}
h1 em{font-weight:600;letter-spacing:-.015em;color:#f3c777}
p{font-family:F,sans-serif;font-weight:500;color:#f0cfc0;text-shadow:0 1px 2px rgba(0,0,0,.4)}`;
/* the velvet of the app, a headline, and the app in its frame */
const frame = (base, [h1, sub = ''], o, cloth) => `<!doctype html><html><head><meta charset="utf-8"><style>
${face(base)}
html,body{margin:0;width:${o.w}px;height:${o.h}px;overflow:hidden;background:#2a0b13}
body{background:radial-gradient(${o.glow} at 50% 0,rgba(0,0,0,0) 40%,rgba(12,2,5,.62)),url(${cloth}) 0 0/100% 100%}
h1{margin:${o.top}px 0 0;text-align:center;font-size:${o.size}px;line-height:1.12;white-space:nowrap}
p{margin:14px 20px 0;text-align:center;font-size:17px}
.dev{position:absolute;left:${(o.w - o.fw) / 2 - 9}px;top:${o.y}px;width:${o.fw}px;height:${o.fh}px;padding:9px;border-radius:${o.r + 9}px;
  background:linear-gradient(180deg,#4a3a31,#1c1310 12%,#0f0907);box-shadow:inset 0 1px 0 rgba(255,236,206,.3),0 0 0 1.5px #a97a35,0 0 0 2.5px rgba(20,4,8,.8),0 18px 30px rgba(8,1,3,.5),0 44px 90px rgba(8,1,3,.75)}
iframe{border:0;width:${o.fw}px;height:${o.fh}px;display:block;border-radius:${o.r}px;background:#38101a}
</style></head><body><h1>${h1}</h1>${sub ? `<p>${sub}</p>` : ''}<div class="dev"><iframe></iframe></div></body></html>`;

const KINDS = [
  ['telefono', PHONE, { w: 540, h: 960, top: 50, size: 38, glow: '120% 80%', y: 254, fw: 400, fh: 860, r: 42 }, 2],
  ['tablet', TABLET, { w: 1536, h: 960, top: 32, size: 50, glow: '90% 90%', y: 122, fw: 1250, fh: 834, r: 26 }, 1.25],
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
  /* the moving ground of the app alone, under a stronger lamp, as a picture w×h */
  const velvet = async (w, h, k) => {
    const ctx = await context('it', w, h, k);
    const page = await ctx.newPage();
    await page.addInitScript(() =>
      addEventListener('DOMContentLoaded', () => {
        const s = document.documentElement.style;
        s.setProperty('--velvet-lit', '#8c2a3f');
        s.setProperty('--velvet', '#4a1220');
        s.setProperty('--velvet-deep', '#1c060d');
      }),
    );
    await page.goto(BASE);
    await remember(page, 'it', { st: {} });
    await page.reload();
    await page.waitForSelector('canvas.stage');
    await page.addStyleTag({ content: '.wrap,.scrim,.toast{display:none!important}' });
    await page.waitForTimeout(600);
    const shot = await page.screenshot({ type: 'jpeg', quality: 92 });
    await ctx.close();
    return 'data:image/jpeg;base64,' + shot.toString('base64');
  };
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
      const cloth = await velvet(o.w, o.h, k);
      const ctx = await context(lang, o.w, o.h, k);
      const page = await ctx.newPage();
      for (const s of list) {
        await load(page, frame(BASE, s[lang], o, cloth));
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
    const logo = await page.$eval('.logo', (e) => e.outerHTML);
    const disc = (await page.locator('#wheel .wview').screenshot({ omitBackground: true })).toString('base64');
    const g = await context(lang, 1024, 500, 1);
    const art = await g.newPage();
    const [h1, sub] = CLAIM[lang];
    await load(
      art,
      `<!doctype html><html><head><meta charset="utf-8"><style>${face(BASE)}
html,body{margin:0;width:1024px;height:500px;overflow:hidden}
body{position:relative;background:radial-gradient(90% 120% at 66% 30%,rgba(0,0,0,0) 40%,rgba(12,2,5,.66)),url(${await velvet(1024, 500, 1)})}
.b{position:absolute;left:56px;top:46px;display:flex;align-items:center;gap:15px;font:700 34px/1 B,serif;letter-spacing:-.02em;color:#fff4e2;text-shadow:0 2px 3px rgba(0,0,0,.45)}
.b svg{width:44px;height:47px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.55))}
h1{position:absolute;left:56px;top:136px;margin:0;font-size:47px;line-height:55px;white-space:nowrap}
p{position:absolute;left:58px;top:330px;margin:0;font-size:20px}
.d{position:absolute;left:478px;top:-14px;width:590px;filter:drop-shadow(0 26px 26px rgba(8,1,3,.6))}
</style></head><body><img class="d" src="data:image/png;base64,${disc}"><div class="b">${logo}Tonica</div><h1>${h1}</h1><p>${sub}</p></body></html>`,
    );
    await art.evaluate(() => document.fonts.ready);
    /* a longer headline gets smaller letters, so that it stays clear of the disc */
    await art.$eval('h1', (e) => (e.style.fontSize = Math.min(47, (47 * 410) / e.offsetWidth) + 'px'));
    await art.waitForTimeout(300);
    await save(art, 'grafica-' + lang);
    await g.close();
    await ctx.close();
  }
  await browser.close();
  server.close();
})();
