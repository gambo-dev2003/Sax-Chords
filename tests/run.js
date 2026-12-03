// Tonica checks. Run with: npm test   (needs: npm install, npx playwright install chromium)
// Serves the app on a local port and drives it in headless Chromium.
// Every section runs on its own: a section that crashes is reported as failed and the others still run.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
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

let failed = 0,
  passed = 0;
function check(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  ok ? passed++ : failed++;
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : `\n     got:  ${JSON.stringify(got)}\n     want: ${JSON.stringify(want)}`}`,
  );
}
/* runs in the page: every tab label sits inside its button with a margin and clear of its neighbour */
function labelsFit(bs) {
  const boxes = bs.map((b) => [b.querySelector('.tl').getBoundingClientRect(), b.getBoundingClientRect()]);
  return boxes.every(
    ([t, b], i) =>
      t.width > 1 && t.left >= b.left + 1 && t.right <= b.right - 1 && (!i || t.left >= boxes[i - 1][0].right + 2),
  );
}
/* runs in the page: the smallest label in the chord diagrams, in real screen pixels */
function smallestDiagramText() {
  let min = Infinity;
  document.querySelectorAll('.cd svg').forEach((svg) => {
    /* layout width, not the on-screen box: an arriving card is briefly scaled by its 3D entrance */
    const vb = svg.viewBox.baseVal,
      k = svg.clientWidth / vb.width;
    if (!k) return;
    svg.querySelectorAll('text.k, text.rk').forEach((t) => {
      min = Math.min(min, parseFloat(getComputedStyle(t).fontSize) * k);
    });
  });
  return Math.round(min * 10) / 10;
}
/* one group of checks; if it throws, it counts as a failure and the run goes on */
async function section(name, fn) {
  console.log(`\n# ${name}`);
  try {
    await fn();
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}: the section stopped\n     ${String(e.message || e).split('\n')[0]}`);
  }
}

(async () => {
  await new Promise((r) => server.listen(0, 'localhost', r));
  const BASE = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch({
    args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'],
  });
  const errors = [];
  /* a page with its own context, so one section cannot leave state behind for the next */
  const open = async (opts = {}) => {
    const c = await browser.newContext({ locale: 'it-IT', viewport: { width: 390, height: 844 }, ...opts });
    const p = await c.newPage();
    p.setDefaultTimeout(10000);
    p.on('pageerror', (e) => errors.push(e.message));
    return p;
  };
  const fresh = async (p, state, hash = '') => {
    await p.goto(BASE + hash);
    await p.evaluate((s) => {
      localStorage.clear();
      if (s) localStorage.setItem('saxst', JSON.stringify(s));
    }, state);
    await p.reload();
  };

  try {
    const page = await open();
    const titles = () => page.$$eval('#out .card .to', (e) => e.map((x) => x.textContent));

    await section('Project files', async () => {
      const ver = read('app.js').match(/APP_VERSION = '([\d.]+)'/)[1];
      check('sw.js has the app version', read('sw.js').includes(`'tonica-${ver}'`), true);
      check('package.json has the app version', JSON.parse(read('package.json')).version, ver);
      check('privacy page has no placeholder', /\[[^\]]*(email|indirizzo)[^\]]*\]/i.test(read('privacy.html')), false);
      const man = JSON.parse(read('manifest.webmanifest'));
      check('manifest mentions the tuner', /accordatore/i.test(man.description), true);
      check(
        'manifest shortcuts',
        man.shortcuts.map((s) => s.url),
        ['./#accordi', './#tonalita', './#scale', './#metronomo', './#accordatore'],
      );
      check('every manifest screenshot exists', man.screenshots.every((s) => fs.existsSync(path.join(ROOT, s.src))), true);
    });

    await section('Chord parsing', async () => {
      await fresh(page, { from: 'C', sax: 'piano', names: 'en' });
      const parse = (list) =>
        page.evaluate(
          (l) =>
            l.map((t) => {
              const c = __tonica.chord(t);
              return c && [c.r.L, c.r.A, c.q, c.bass ? c.bass.L : null];
            }),
          list,
        );
      check(
        'roots, qualities and slash bass',
        await parse(['C', 'Cmin', 'Bbmaj7', 'F#m7-5', 'G7+9', 'Do7', 'Sol-7', 'C/E', 'Xyz']),
        [
          [0, 0, '', null],
          [0, 0, 'm', null],
          [6, -1, 'maj7', null],
          [3, 1, 'm7b5', null],
          [4, 0, '7#9', null],
          [0, 0, '7', null],
          [4, 0, 'm7', null],
          [0, 0, '', 2],
          null,
        ],
      );
    });

    await section('Transposition', async () => {
      await fresh(page, { from: 'C', sax: 'alto', names: 'it' });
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
    });

    await section('Chart syntax', async () => {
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
    });

    await section('Tuner: pitch detection', async () => {
      const cents = await page.evaluate(() =>
        [41.2, 82.41, 233.08, 440, 987.77, 2093].map((f) => {
          const b = new Float32Array(4096);
          for (let i = 0; i < b.length; i++) b[i] = 0.3 * (2 * (((f * i) / 48000) % 1) - 1);
          return Math.abs(Math.round(1200 * Math.log2(__tonica.pitchOf(b, 48000) / f))) <= 2;
        }),
      );
      check('hears every register within 2 cents', cents, [true, true, true, true, true, true]);
      check('ignores silence', await page.evaluate(() => __tonica.pitchOf(new Float32Array(4096), 48000)), 0);
      check(
        'ignores noise',
        await page.evaluate(() => {
          let s = 7;
          const b = new Float32Array(4096).map(() => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5) * 0.4);
          return __tonica.pitchOf(b, 48000);
        }),
        0,
      );
    });

    await section('Tuner: note names', async () => {
      /* the written note for every concert pitch class from C4 up, on one instrument of each kind */
      const names = async (sax) => {
        await fresh(page, { sax, names: 'en' });
        return page.evaluate(() =>
          Array.from({ length: 12 }, (_, i) => {
            __tonica.tunerShow(261.63 * 2 ** (i / 12));
            return document.getElementById('tnote').firstChild.textContent;
          }),
        );
      };
      check('C instrument: sharps', await names('piano'), [
        'C',
        'C♯',
        'D',
        'D♯',
        'E',
        'F',
        'F♯',
        'G',
        'G♯',
        'A',
        'A♯',
        'B',
      ]);
      check('B♭ instrument: usual spelling', await names('tenor'), [
        'D',
        'E♭',
        'E',
        'F',
        'F♯',
        'G',
        'A♭',
        'A',
        'B♭',
        'B',
        'C',
        'C♯',
      ]);
      check('E♭ instrument: usual spelling', await names('alto'), [
        'A',
        'B♭',
        'B',
        'C',
        'C♯',
        'D',
        'E♭',
        'E',
        'F',
        'F♯',
        'G',
        'A♭',
      ]);
      await fresh(page, { sax: 'tenor', names: 'it' });
      const tenor = await page.evaluate(() => {
        __tonica.tunerShow(277.18);
        return [document.getElementById('tnote').textContent, document.getElementById('tcents').textContent];
      });
      check('tenor reads its E♭ with the octave', tenor[0], 'Mi♭5');
      check('tenor shows the concert note', tenor[1].includes('suona Do♯'), true);
    });

    await section('Tuner: reference note', async () => {
      const ref = (st) => fresh(page, st, '#accordatore').then(() => page.evaluate(() => Math.round(__tonica.refMidi() * 100) / 100));
      /* written G on saxophones, A elsewhere, as it sounds in the instrument's range */
      check('alto sax: written G = concert B♭3', await ref({ sax: 'alto' }), 58);
      check('tenor sax: written G = concert F3', await ref({ sax: 'tenor' }), 53);
      check('piano: A4', await ref({ sax: 'piano' }), 69);
      check('bass: A2', await ref({ sax: 'bass' }), 45);
      check('A at 442 Hz moves it up', await ref({ sax: 'piano', ref: 442 }), 69.08);
      await fresh(page, { sax: 'alto', names: 'it' }, '#accordatore');
      check(
        'choices, written for the instrument',
        await page.$$eval('#trefn button', (b) => b.map((x) => x.textContent)),
        ['Si♭', 'Do', 'Re', 'Mi♭', 'Fa', 'Sol', 'La'],
      );
      check('Sol is the sax default', await page.textContent('#trefn [aria-pressed=true]'), 'Sol');
      await page.click('#trefn [data-v="9"]');
      check('choosing La: written A = concert C4', await page.evaluate(() => __tonica.refMidi()), 60);
      await page.reload();
      check('the choice is remembered', await page.textContent('#trefn [aria-pressed=true]'), 'La');
    });

    await section('Tuner: screen readers', async () => {
      await fresh(page, { sax: 'alto', names: 'it' });
      check(
        'announces note changes only',
        await page.evaluate(() => {
          const say = document.getElementById('tsay');
          let n = 0;
          new MutationObserver((recs) => (n += recs.length)).observe(say, { childList: true, characterData: true, subtree: true });
          for (const f of [440, 441, 439.5, 442, 440.3, 440, 466.16, 467]) __tonica.tunerShow(f);
          return new Promise((r) => setTimeout(() => r([n, say.textContent]), 0));
        }),
        [2, 'Sol5'],
      );
      check('the reading is not a live region', await page.$$eval('.tread[aria-live], #tnote[aria-live]', (e) => e.length), 0);
    });

    await section('Tuner on iPhone: audio session', async () => {
      const ip = await open({ permissions: ['microphone'] });
      await ip.addInitScript(() => Object.defineProperty(navigator, 'audioSession', { value: { type: 'auto' } }));
      await ip.goto(BASE + '#accordatore');
      await ip.click('#tref');
      check('playback session', await ip.evaluate(() => navigator.audioSession.type), 'playback');
      await ip.click('#tmic');
      await ip.waitForFunction(() => /Ferma/.test(document.getElementById('tmic').textContent));
      check('records while the tuner is on', await ip.evaluate(() => navigator.audioSession.type), 'play-and-record');
      await ip.click('#tmic');
      check('back to playback', await ip.evaluate(() => navigator.audioSession.type), 'playback');
      await ip.context().close();
    });

    await section('Key view', async () => {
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
    });

    await section('Guitar and bass', async () => {
      await fresh(page, { from: 'C', sax: 'guitar', names: 'en', q: 'Am Dm7' });
      const shapes = await page.$$eval('.shapes svg', (e) => e.map((s) => s.getAttribute('aria-label').split(': ')[1]));
      check('Am open shape', shapes[0], 'x 0 2 2 1 0');
      check('Dm7 open shape', shapes[3], 'x x 0 2 1 1');
      await fresh(page, { sax: 'bass', q: 'Cmaj7 G7/B', names: 'en' });
      check(
        'bass plays the root',
        await page.evaluate(() => __tonica.cards().map((c) => __tonica.bassPlan(__tonica.sounding(c.notes), false))),
        [[36], [35]],
      );
      check(
        'bass arpeggio on a card',
        await page.evaluate(() => __tonica.bassPlan(__tonica.sounding(__tonica.cards()[0].notes), true)),
        [36, 40, 43, 47, 36],
      );
    });

    await section('Audio', async () => {
      const mem = await page.evaluate(() => {
        const a = __tonica.audio();
        for (let m = 28; m < 100; m++) a.ksBuf(m, m < 52);
        return { mb: a.ksBytes() / 1e6, noise: a.noise };
      });
      check('Karplus-Strong cache stays small', mem.mb < 16, true);
      check('breath noise is not a short loop', mem.noise >= 1, true);
    });

    await section('Playback', async () => {
      await fresh(page, { q: 'C F', loop: false, bpm: 240 });
      await page.click('#tplay');
      await page.waitForTimeout(2600);
      check('progression ends cleanly', await page.getAttribute('#tplay', 'aria-label'), 'Suona la progressione');
      await fresh(page, { q: 'C F', loop: true, bpm: 120 });
      await page.click('#tplay');
      check('playing', await page.getAttribute('#tplay', 'aria-label'), 'Ferma');
      await page.click('#tabs [data-v=accordatore]');
      await page.click('#tabs [data-v=accordi]');
      check('opening the tuner stops the playback', await page.getAttribute('#tplay', 'aria-label'), 'Suona la progressione');
    });

    await section('Songs and editor', async () => {
      await fresh(page, { q: 'Dm7 G7 | Cmaj7' });
      await page.click('#savebtn');
      await page.fill('#savename', 'Uno');
      await page.click('#saveform .prim');
      await page.click('[data-del="0"]');
      await page.click('.tact');
      check('undo delete', await page.$$eval('[data-s]', (e) => e.map((x) => x.textContent)), ['Uno']);
      await page.click('#moremenu summary');
      check('more menu opens', await page.$eval('#moremenu', (d) => d.open), true);
      await page.click('.edhead .lab');
      check('more menu closes on a tap outside', await page.$eval('#moremenu', (d) => d.open), false);
      await page.fill('#q', 'Dm7 G7 | Cmaj7 | Am7 D7 | Gmaj7 | Em7 A7 | Dm7 G7 | Cmaj7');
      check('chord box grows with the chart', await page.$eval('#q', (q) => q.offsetHeight > 70), true);
      check(
        'instrument button: names and a drawn arrow',
        await page.$eval('#instlab', (e) => [e.textContent, !!e.querySelector('svg.arr')]),
        ['DoSax contralto', true],
      );
      await page.click('#instbtn');
      await page.click('#theme [data-v=dark]');
      check(
        'forced theme sets the browser bar',
        await page.$$eval('meta[name=theme-color]', (m) => m.map((x) => x.content)),
        ['#0c0d10', '#0c0d10'],
      );
      await page.keyboard.press('Escape');
    });

    await section('Sliders', async () => {
      await fresh(page, { bpm: 145 }, '#metronomo');
      check('tempo slider paints its fill', await page.$eval('#mslider', (e) => e.style.getPropertyValue('--p')), '50%');
      await page.click('[data-d="5"]');
      check(
        'fill follows the tempo',
        await page.$eval('#mslider', (e) => Math.round(parseFloat(e.style.getPropertyValue('--p')))),
        52,
      );
    });

    await section('Phone layout', async () => {
      for (const w of [360, 390]) {
        const p = await open({ viewport: { width: w, height: 760 } });
        await p.goto(BASE);
        check(`${w} px: tab labels fit with room to spare`, await p.$$eval('#tabs button', labelsFit), true);
        check(
          `${w} px: chord placeholder on one line`,
          await p.$eval('#q', (q) => (q.value = '', q.dispatchEvent(new Event('input')), q.offsetHeight <= 66)),
          true,
        );
        await p.goto(BASE + '#metronomo');
        check(
          `${w} px: subdivision buttons fit`,
          await p.$$eval('#msub button', (b) => b.every((x) => x.scrollWidth <= x.clientWidth && x.getBoundingClientRect().right <= innerWidth)),
          true,
        );
        await p.context().close();
      }
      const small = await open({ viewport: { width: 320, height: 640 } });
      await small.goto(BASE);
      check(
        '320 px: icons only, each tab still named',
        await small.$$eval('#tabs button', (bs) =>
          bs.every((b) => b.querySelector('.tl').getBoundingClientRect().width <= 1 && b.getAttribute('aria-label')),
        ),
        true,
      );
      check('320 px: chord chips get room', await small.$eval('#tchips', (e) => e.clientWidth >= 190), true);
      check(
        'bottom bars are opaque',
        await small.$$eval('#tabs, #transport', (els) =>
          els.every((e) => {
            const c = getComputedStyle(e).backgroundColor;
            return !/rgba\(.*,\s*0?\.\d+\)$/.test(c) && c !== 'transparent';
          }),
        ),
        true,
      );
      check('320 px: no sideways scroll', await small.evaluate(() => document.documentElement.scrollWidth <= 320), true);
      check(
        '320 px: editor label on one line',
        await small.$eval('.edhead .lab', (e) => e.getClientRects().length === 1 && e.offsetHeight < 24),
        true,
      );
      check(
        'keypad qualities on two rows',
        await small.$$eval('#kbq button', (b) => new Set(b.map((x) => Math.round(x.getBoundingClientRect().top))).size),
        2,
      );
      await small.evaluate(() => localStorage.setItem('saxst', JSON.stringify({ q: 'C F G Am Dm Em C F G Am Dm Em' })));
      await small.reload();
      const tabsTop = () => small.$eval('#tabs', (e) => Math.round(e.getBoundingClientRect().top));
      const shown = await tabsTop();
      await small.mouse.wheel(0, 600);
      await small.waitForTimeout(500);
      check('scrolling down hides the tab bar', (await tabsTop()) >= 640, true);
      await small.mouse.wheel(0, -200);
      await small.waitForTimeout(500);
      check('scrolling up brings it back', await tabsTop(), shown);
      await small.context().close();

      const land = await open({ viewport: { width: 844, height: 390 } });
      await land.goto(BASE);
      check(
        'landscape: chords beside the keypad',
        await land.evaluate(() => {
          const kb = document.getElementById('kb').getBoundingClientRect(),
            c = document.querySelector('#out .card').getBoundingClientRect();
          return c.left >= kb.right && c.top < kb.bottom;
        }),
        true,
      );
      await land.context().close();
    });

    await section('Readable details', async () => {
      const p = await open({ viewport: { width: 360, height: 740 } });
      for (const [sax, q] of [
        ['piano', 'Dbmaj7'],
        ['guitar', 'Am7'],
        ['bass', 'Am7'],
        ['violin', 'Am7'],
      ]) {
        await fresh(p, { sax, q });
        await p.evaluate(() => document.querySelectorAll('.neck').forEach((d) => (d.open = true)));
        check(`360 px, ${sax}: diagram labels at least 10 px`, (await p.evaluate(smallestDiagramText)) >= 10, true);
      }
      check(
        'mini-player chord suffixes at least 10.5 px',
        await p.$$eval('#tchips sup', (s) => s.every((x) => parseFloat(getComputedStyle(x).fontSize) >= 10.5)),
        true,
      );
      check('BPM label at least 10.5 px', await p.$eval('#tbpm small', (s) => parseFloat(getComputedStyle(s).fontSize)), 10.5);
      await fresh(p, { sax: 'guitar', q: 'Am7' });
      check(
        'guitar shapes: two whole shapes in view at 360 px',
        await p.$$eval('.shapes .boxes > div', (d) => {
          const box = d[0].parentElement.getBoundingClientRect();
          return d.filter((x) => x.getBoundingClientRect().right <= box.right + 0.5).length >= 2;
        }),
        true,
      );
      await p.evaluate(() =>
        localStorage.setItem('saxsongs', JSON.stringify([{ n: 'Autumn Leaves, versione lunghissima con intro e coda', q: 'Am7' }])),
      );
      await p.reload();
      check(
        'long song name ends in an ellipsis and its × stays in view',
        await p.$eval('#songs .chip', (c) => {
          const n = c.querySelector('.sname'),
            x = c.querySelector('.x').getBoundingClientRect();
          return getComputedStyle(n).textOverflow === 'ellipsis' && n.scrollWidth > n.clientWidth && x.right <= innerWidth;
        }),
        true,
      );
      await p.goto(BASE + '#accordatore');
      check(
        'tuner at rest: an invitation, no needle',
        await p.evaluate(() => [
          document.getElementById('tnote').textContent,
          getComputedStyle(document.getElementById('tneedle')).opacity,
        ]),
        ['Suona una nota', '0'],
      );
      await p.evaluate(() => __tonica.tunerShow(440));
      await p.waitForTimeout(300);
      check('tuner hearing a note: needle on', await p.$eval('#tneedle', (n) => getComputedStyle(n).opacity), '1');
      await p.context().close();
    });

    await section('Touch targets, keyboard, undo', async () => {
      /* a finger 21 px off the centre in any direction still hits the control */
      const hit = (p, sel) =>
        p.$eval(sel, (el) => {
          el.scrollIntoView({ block: 'center', inline: 'center' });
          const r = el.getBoundingClientRect(),
            cx = r.left + r.width / 2,
            cy = r.top + r.height / 2;
          return [
            [cx - 21, cy],
            [cx + 21, cy],
            [cx, cy - 21],
            [cx, cy + 21],
          ].every(([x, y]) => el.contains(document.elementFromPoint(x, y)));
        });
      const p = await open({ viewport: { width: 390, height: 844 } });
      await fresh(p, { q: 'Dm7 G7 | Cmaj7' });
      for (const sel of ['#tminus', '#tplus', '#tloop', '#tplay', '#copybtn', '#sharebtn', '#moremenu summary', '#clr', '#pre .chip'])
        check(`44 px to the finger: ${sel}`, await hit(p, sel), true);
      check(
        '390 px: editor tools on the label line',
        await p.$eval('.edhead', (h) => h.getBoundingClientRect().height <= 46),
        true,
      );
      await p.goto(BASE + '#accordatore');
      for (const sel of ['#refm', '#refp']) check(`44 px to the finger: ${sel}`, await hit(p, sel), true);
      await p.goto(BASE + '#metronomo');
      for (const sel of ['#flashsw', '#mmark .chip']) check(`44 px to the finger: ${sel}`, await hit(p, sel), true);

      await fresh(p, { q: 'Dm7 G7 | Cmaj7' });
      await p.click('#clr');
      check('clear all empties the chart', await p.inputValue('#q'), '');
      await p.click('.tact');
      check('… and Undo brings it back', await p.inputValue('#q'), 'Dm7 G7 | Cmaj7');

      await p.click('#instbtn');
      const inside = [];
      for (let i = 0; i < 30; i++) {
        await p.keyboard.press(i % 3 ? 'Tab' : 'Shift+Tab');
        inside.push(await p.evaluate(() => !!document.activeElement.closest('.sheet')));
      }
      check('Tab stays inside the settings', inside.every(Boolean), true);
      await p.keyboard.press('Escape');
      await p.context().close();

      const d = await open({ viewport: { width: 1280, height: 800 } });
      await fresh(d, { q: 'Dm7 G7' });
      const kb = await d.$('#kbq');
      await kb.hover();
      const before = await kb.evaluate((e) => e.scrollLeft);
      await d.mouse.wheel(0, 200);
      await d.waitForTimeout(200);
      check('mouse wheel scrolls the keypad row', (await kb.evaluate((e) => e.scrollLeft)) > before, true);
      await d.goto(BASE + '#metronomo');
      check(
        'desktop: every tempo marking in view',
        await d.$$eval('#mmark .chip', (c) => {
          const box = c[0].parentElement.getBoundingClientRect();
          return c.every((x) => {
            const r = x.getBoundingClientRect();
            return r.left >= box.left - 1 && r.right <= box.right + 1;
          });
        }),
        true,
      );
      await d.context().close();
    });

    await section('Opening animation', async () => {
      /* automation normally skips it: pretend to be a person to see it run */
      const c = await browser.newContext({ locale: 'it-IT', viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
      await c.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
      const p = await c.newPage();
      p.on('pageerror', (e) => errors.push(e.message));
      await p.goto(BASE);
      check(
        'plays on the first visit, the page stays laid out under it',
        await p.evaluate(() => [
          document.documentElement.classList.contains('opening'),
          getComputedStyle(document.getElementById('intro')).display,
          document.documentElement.getBoundingClientRect().height > 0,
        ]),
        [true, 'grid', true],
      );
      await p.waitForTimeout(2100);
      check(
        'then removes itself and leaves the app usable',
        await p.evaluate(() => [!!document.getElementById('intro'), !!document.documentElement, document.querySelectorAll('#out .card').length > 0]),
        [false, true, true],
      );
      await p.reload();
      check('not again in the same session', await p.evaluate(() => document.documentElement.classList.contains('opening')), false);
      await c.close();
      const rm = await browser.newContext({ reducedMotion: 'reduce', serviceWorkers: 'block' });
      await rm.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
      const q = await rm.newPage();
      await q.goto(BASE);
      check('never with reduced motion', await q.evaluate(() => document.documentElement.classList.contains('opening')), false);
      await rm.close();
    });

    await section('Large screens', async () => {
      const cols = (p) =>
        p.$eval('#out', (g) => getComputedStyle(g).gridTemplateColumns.split(' ').filter((x) => x.endsWith('px')).length);
      for (const [w, n, sub] of [
        [1280, 2, false],
        [1440, 2, false],
        [1920, 3, true],
        [2560, 3, true],
      ]) {
        const p = await open({ viewport: { width: w, height: 1000 } });
        await fresh(p, { q: 'Dm7 G7 | Cmaj7 | Am7 D7 | Gmaj7' });
        check(`${w} px: ${n} columns of chord cards`, await cols(p), n);
        check(
          `${w} px: subtitle ${sub ? 'shown whole' : 'hidden'}`,
          await p.evaluate(() => {
            const s = document.querySelector('.ttl small'),
              r = s.getBoundingClientRect(),
              tabs = document.getElementById('tabs').getBoundingClientRect();
            return r.width === 0 ? 'hidden' : r.right <= tabs.left && s.scrollWidth <= s.clientWidth + 1 ? 'whole' : 'cut';
          }),
          sub ? 'whole' : 'hidden',
        );
        check(
          `${w} px: songs sit under the editor`,
          await p.evaluate(() => {
            const e = document.querySelector('.editor').getBoundingClientRect(),
              l = document.querySelector('.library').getBoundingClientRect();
            return Math.abs(l.left - e.left) < 1 && l.top > e.bottom && l.top - e.bottom < 40;
          }),
          true,
        );
        check(`${w} px: no sideways scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        await p.context().close();
      }
    });

    await section('Spanish interface', async () => {
      const es = await open({ locale: 'es-ES', viewport: { width: 360, height: 740 } });
      await es.goto(BASE);
      check('html lang', await es.evaluate(() => document.documentElement.lang), 'es');
      check('tabs', await es.$$eval('#tabs button', (e) => e.map((x) => x.textContent.trim())), [
        'Acordes',
        'Tonalidad',
        'Escalas',
        'Metrónomo',
        'Afinador',
      ]);
      check('tab names for screen readers', await es.$$eval('#tabs button', (e) => e.map((x) => x.getAttribute('aria-label'))), [
        'Acordes',
        'Tonalidad',
        'Escalas',
        'Metrónomo',
        'Afinador',
      ]);
      check('360 px: tab labels fit', await es.$$eval('#tabs button', labelsFit), true);
      check('first start: Do Re Mi', await es.$$eval('#out .card .to', (e) => e.map((x) => x.textContent)), ['Lam7', 'Re7', 'Solmaj7']);
      check('chord kind', await es.textContent('#out .card .kind'), 'menor séptima');
      check('placeholder', await es.getAttribute('#q', 'placeholder'), 'Escribe los acordes…');
      /* the same keys as English, plus only words that English shares with Italian */
      const D = await es.evaluate(() => {
        const d = __tonica.dicts();
        return { en: Object.keys(d.en), es: Object.keys(d.es) };
      });
      check('every English entry has a Spanish one', D.en.filter((k) => !D.es.includes(k)), []);
      check(
        'Spanish-only entries',
        D.es.filter((k) => !D.en.includes(k)).sort(),
        ['Beep', 'Click', 'Tap tempo', 'Trombone', 'Volume', 'trombone'],
      );
      /* every text the code passes to T() and every fixed text of the page has a translation */
      const lits = [...read('app.js').matchAll(/\bT\(\s*(['"])((?:\\.|(?!\1).)*)\1\s*[,)]/g)].map((m) =>
        m[2].replace(/\\'/g, "'"),
      );
      const missing = await es.evaluate(
        ([lits, html]) => {
          const d = __tonica.dicts().es,
            out = new Set(),
            doc = new DOMParser().parseFromString(html, 'text/html'),
            w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT),
            same = /^(Tonica|Hz|BPM|N\.C\.|Do Re Mi|C D E|Italiano|English|Español|maj7?|m7?|m7♭5|m6|m9|dim7|7alt|sus4|7sus4|aug|add9|7|6|9|spazio)$/;
          let n;
          while ((n = w.nextNode())) {
            const t = n.nodeValue.trim().replace(/\s+/g, ' ');
            if (/[A-Za-zÀ-ú]/.test(t) && n.parentElement.tagName !== 'SCRIPT' && d[t] === undefined && !same.test(t)) out.add(t);
          }
          doc.querySelectorAll('[aria-label],[placeholder],optgroup[label]').forEach((el) => {
            for (const a of ['aria-label', 'placeholder', 'label']) {
              const v = el.getAttribute(a);
              if (v && d[v] === undefined) out.add(v);
            }
          });
          for (const s of lits) if (d[s] === undefined) out.add(s);
          for (const s of __tonica.labels()) if (d[s] === undefined && !/^(Bebop|Viola|viola|[\d/ #♭♯maj]+)$/.test(s)) out.add(s);
          return [...out];
        },
        [lits, read('index.html')],
      );
      check('nothing left untranslated', missing, []);
      await es.goto(BASE + '#tonalita');
      await es.fill('#key', 'Fa mayor');
      check('key typed in Spanish', (await es.textContent('#keyout .big')).split('para')[0].trim(), 'Re mayor');
      await es.fill('#key', 'Sol menor');
      check('minor key typed in Spanish', (await es.textContent('#keyout .big')).split('para')[0].trim(), 'Mi menor');
      await es.goto(BASE + '#metronomo');
      check(
        '360 px: metronome buttons keep their words inside',
        await es.$$eval('#msub button, #msnd button, #mdur button, #msig button, .mrow button', (b) =>
          b.every((x) => x.scrollWidth <= x.clientWidth + 1 && x.getBoundingClientRect().right <= innerWidth),
        ),
        true,
      );
      await es.click('#instbtn');
      check(
        'settings: three languages, Spanish chosen',
        await es.$$eval('#lang button', (b) => b.map((x) => [x.textContent, x.getAttribute('aria-pressed')])),
        [
          ['Italiano', 'false'],
          ['English', 'false'],
          ['Español', 'true'],
        ],
      );
      check(
        '360 px: settings buttons keep their words inside',
        await es.$$eval('.sheet .seg button', (b) => b.every((x) => x.scrollWidth <= x.clientWidth + 1)),
        true,
      );
      await es.context().close();
      const mx = await open({ locale: 'es-MX' });
      await mx.goto(BASE);
      check('es-MX is Spanish too', await mx.evaluate(() => document.documentElement.lang), 'es');
      await mx.context().close();
    });

    await section('Section labels', async () => {
      await fresh(page, { q: '[Strofa] | C | F | [Ritornello finale] | G7 |' });
      check('labels become headings', await page.$$eval('#out .sect', (e) => e.map((x) => x.textContent)), [
        'Strofa',
        'Ritornello finale',
      ]);
      check('and chips in the player', await page.$$eval('#tchips .sect', (e) => e.map((x) => x.textContent)), [
        'Strofa',
        'Ritornello finale',
      ]);
      check('no error cards', await page.$$eval('#out .err', (e) => e.length), 0);
      check(
        'labels take no time',
        (await page.evaluate(() => __tonica.timeline())).ev.map((e) => [e.ci, e.start]),
        [
          [0, 0],
          [1, 4],
          [2, 8],
        ],
      );
      await page.fill('#q', 'C [Rit');
      check('a label being typed is not an error', await page.$$eval('#out .err', (e) => e.length), 0);
    });

    await section('Transpose by a semitone', async () => {
      await fresh(page, { q: '[A] | Cm7 / F7 / | Bbmaj7 D/F# | Lam7 Rem7b5 |' });
      await page.click('#moremenu summary');
      await page.click('#trup');
      check('up', await page.inputValue('#q'), '[A] | C#m7 / F#7 / | Bmaj7 Eb/G | Sibm7 Mibm7b5 |');
      check('the menu stays open', await page.$eval('#moremenu', (d) => d.open), true);
      await page.click('#trdown');
      check('and back down', await page.inputValue('#q'), '[A] | Cm7 / F7 / | Bbmaj7 D/F# | Lam7 Rem7b5 |');
      await page.click('#trdown');
      check(
        'down: usual spellings (D♭, G♯m, C♯m)',
        await page.inputValue('#q'),
        '[A] | Bm7 / E7 / | Amaj7 Db/F | Sol#m7 Do#m7b5 |',
      );
      check(
        'saved',
        await page.evaluate(() => JSON.parse(localStorage.getItem('saxst')).q.startsWith('[A] | Bm7')),
        true,
      );
      await page.keyboard.press('Escape');
    });

    await section('Practise a part', async () => {
      await fresh(page, { q: '[A] | C | F | [B] | G | Am |', bpm: 240 });
      const inpart = () => page.$$eval('#tchips .inpart', (e) => e.map((x) => x.textContent));
      await page.click('#moremenu summary');
      await page.click('#partbtn');
      check('picking marks the player', await page.$eval('#transport', (t) => t.classList.contains('pick')), true);
      await page.click('#tchips [data-c="c1"]');
      check('one tap: that bar', await inpart(), ['Re']);
      await page.click('#tchips [data-c="c2"]');
      check('second tap: up to there', await inpart(), ['Re', 'B', 'Mi']);
      check(
        'timeline of the part',
        (await page.evaluate(() => __tonica.timeline(__tonica.part()))).ev.map((e) => e.ci),
        [1, 2],
      );
      await page.click('#tplay');
      await page.waitForFunction(() => document.querySelector('#out .card.now'));
      check('playback starts from the part', await page.$eval('#out .card.now', (c) => c.id), 'c1');
      await page.waitForTimeout(3000);
      check('a part goes round even without repeat', await page.getAttribute('#tplay', 'aria-label'), 'Ferma');
      await page.click('#tplay');
      await page.click('#tchips .partx');
      check('× plays the whole chart again', [await inpart(), await page.evaluate(() => __tonica.part())], [[], null]);
      await page.click('#moremenu summary');
      await page.click('#partbtn');
      await page.click('#tchips .sect >> text=B');
      check('a section label picks the section', await inpart(), ['B', 'Mi', 'Fa♯m']);
      await page.fill('#q', '[A] | C | F |');
      check('a new chart forgets the part', await page.evaluate(() => __tonica.part()), null);
    });

    await section('Print', async () => {
      await fresh(page, { q: '[Strofa] | Dm7 G7 | Cmaj7 |', theme: 'dark' });
      await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
      check('print header: chart transposed', await page.textContent('#pchart'), 'Strofa | Sim7 Mi7 | Lamaj7 |');
      check('print header: instrument', await page.textContent('#pmeta'), 'Sax contralto · partitura in Do');
      check('printed in ink on white', await page.evaluate(() => document.documentElement.dataset.theme), 'light');
      await page.emulateMedia({ media: 'print' });
      check(
        'print shows the cards, not the controls',
        await page.evaluate(() => [
          getComputedStyle(document.querySelector('.side')).display,
          getComputedStyle(document.getElementById('transport')).display,
          getComputedStyle(document.getElementById('printhead')).display,
          document.querySelectorAll('#out .card').length,
        ]),
        ['none', 'none', 'block', 3],
      );
      await page.emulateMedia({ media: 'screen' });
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      check('the chosen theme comes back', await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
    });

    await section('Set lists', async () => {
      await fresh(page, { q: 'C' });
      await page.evaluate(() =>
        localStorage.setItem(
          'saxsongs',
          JSON.stringify([
            { n: 'Uno', q: 'C' },
            { n: 'Due', q: 'D' },
            { n: 'Tre', q: 'E' },
          ]),
        ),
      );
      await page.reload();
      const shown = () => page.$$eval('#songs [data-s]', (e) => e.map((x) => x.textContent));
      await page.click('#sets [data-snew]');
      await page.fill('#setname', 'Sabato');
      await page.click('#setform .prim');
      check('a new list opens empty', await page.textContent('#songs .none'), 'Scaletta vuota');
      await page.selectOption('#setadd', 'Tre');
      await page.selectOption('#setadd', 'Uno');
      check('songs in the order they were added', await shown(), ['Tre', 'Uno']);
      await page.fill('#q', 'G7');
      await page.click('#savebtn');
      await page.fill('#savename', 'Quattro');
      await page.click('#saveform .prim');
      check('saved with the list open: added at the end', await shown(), ['Tre', 'Uno', 'Quattro']);
      await page.click('#songs [data-out]');
      check(
        '× takes it out of the list only',
        [await shown(), await page.$$eval('#songs option', (o) => o.length)],
        [['Uno', 'Quattro'], 3],
      );
      await page.click('.tact');
      check('undo puts it back', await shown(), ['Tre', 'Uno', 'Quattro']);
      await page.click('#songs [data-s] >> text=Uno');
      check(
        'the song on screen is marked',
        await page.$$eval('#songs [aria-current]', (e) => e.map((x) => x.textContent)),
        ['Uno'],
      );
      await page.click('#sets [data-set="-1"]');
      check('All shows every song', await shown(), ['Quattro', 'Uno', 'Due', 'Tre']);
      await page.click('#songs [data-del="3"]');
      check(
        'deleting a song takes it out of its lists',
        await page.evaluate(() => JSON.parse(localStorage.getItem('saxsets'))[0].s),
        ['Uno', 'Quattro'],
      );
      await page.click('.tact');
      check(
        'and undo puts it back in them',
        await page.evaluate(() => JSON.parse(localStorage.getItem('saxsets'))[0].s),
        ['Tre', 'Uno', 'Quattro'],
      );
      const [dl] = await Promise.all([
        page.waitForEvent('download'),
        page.click('#moremenu summary').then(() => page.click('#expbtn')),
      ]);
      const file = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
      check('export carries the lists', file.sets, [{ n: 'Sabato', s: ['Tre', 'Uno', 'Quattro'] }]);
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await page.setInputFiles('#impfile', {
        name: 'b.json',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify(file)),
      });
      check('import brings them back', await page.$$eval('#sets .chip', (e) => e.map((x) => x.textContent.trim())), [
        'Tutti',
        'Sabato',
        '+ Scaletta',
      ]);
    });

    await section('Songs: undo and full storage', async () => {
      await fresh(page, { q: 'C' });
      await page.evaluate(() =>
        localStorage.setItem('saxsongs', JSON.stringify(['A', 'B', 'C'].map((n) => ({ n, q: 'C' })))),
      );
      await page.reload();
      await page.click('#songs [data-del="1"]');
      await page.click('.tact');
      check(
        'undo puts a song back in its place',
        await page.$$eval('#songs [data-s]', (e) => e.map((x) => x.textContent)),
        ['A', 'B', 'C'],
      );
      await fresh(page, { q: 'C' });
      await page.evaluate(() => {
        const set = Storage.prototype.setItem;
        Storage.prototype.setItem = function (k, v) {
          if (k === 'saxsongs') throw new DOMException('full', 'QuotaExceededError');
          return set.call(this, k, v);
        };
      });
      await page.click('#savebtn');
      await page.fill('#savename', 'Pieno');
      await page.click('#saveform .prim');
      check(
        'full storage: the warning stays',
        await page.textContent('#toast'),
        'Memoria piena: esporta i brani per non perderli',
      );
      check(
        'and the song can still be exported',
        await page.$$eval('#songs [data-s]', (e) => e.map((x) => x.textContent)),
        ['Pieno'],
      );
    });

    await section('Share without a clipboard', async () => {
      await fresh(page, { q: 'Dm7 G7' });
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
        navigator.clipboard.writeText = () => Promise.reject(new Error('no'));
        document.execCommand = () => false;
      });
      await page.click('#sharebtn');
      check(
        'the link appears in a field, selected',
        await page.evaluate(() => {
          const f = document.getElementById('linkout');
          return [
            !document.getElementById('linkbox').hidden,
            f.value.includes('?q=Dm7+G7'),
            f.selectionEnd - f.selectionStart === f.value.length,
          ];
        }),
        [true, true, true],
      );
      await page.click('#linkok');
      check('and goes away', await page.$eval('#linkbox', (b) => b.hidden), true);
    });

    await section('Tuner: readings and microphone', async () => {
      const tp = await open({ permissions: ['microphone'] });
      await tp.addInitScript(() => {
        window.__reads = 0;
        const g = AnalyserNode.prototype.getFloatTimeDomainData;
        AnalyserNode.prototype.getFloatTimeDomainData = function (b) {
          window.__reads++;
          return g.call(this, b);
        };
      });
      await tp.goto(BASE + '#accordatore');
      await tp.click('#tmic');
      await tp.waitForFunction(() => window.__reads > 0);
      const r0 = await tp.evaluate(() => window.__reads);
      await tp.waitForTimeout(2000);
      const r = (await tp.evaluate(() => window.__reads)) - r0;
      check('about 10 readings a second', r >= 16 && r <= 22, true);
      await tp.click('#tmic');
      await tp.context().close();

      const sp = await open();
      await sp.addInitScript(() => {
        window.__asked = 0;
        navigator.mediaDevices.getUserMedia = () => {
          window.__asked++;
          return new Promise((res) =>
            setTimeout(() => {
              const c = new AudioContext(),
                d = c.createMediaStreamDestination();
              window.__track = d.stream.getAudioTracks()[0];
              res(d.stream);
            }, 500),
          );
        };
      });
      await sp.goto(BASE + '#accordatore');
      await sp.click('#tmic');
      await sp.click('#tmic');
      check('a second tap while asking does not ask twice', await sp.evaluate(() => window.__asked), 1);
      await sp.click('#tabs [data-v=accordi]');
      await sp.waitForTimeout(800);
      check('permission after leaving: microphone off', await sp.evaluate(() => window.__track.readyState), 'ended');
      await sp.click('#tabs [data-v=accordatore]');
      check('and the tuner is still off', await sp.textContent('#tmic'), "Avvia l'accordatore");
      await sp.context().close();
    });

    await section('Security and focus', async () => {
      check(
        'page sets a Content-Security-Policy',
        /http-equiv="Content-Security-Policy"/.test(read('index.html')),
        true,
      );
      check('no inline scripts', /<script(?![^>]*\bsrc=)[^>]*>/.test(read('index.html')), false);
      check('the offline cache has boot.js', read('sw.js').includes("'./boot.js'"), true);
      const cp = await open();
      await cp.addInitScript(() => {
        window.__csp = [];
        document.addEventListener('securitypolicyviolation', (e) =>
          window.__csp.push(e.violatedDirective + ' ' + e.blockedURI),
        );
      });
      await cp.goto(BASE + '#accordi');
      await cp.fill('#q', '[A] | Dm7 G7 | Cmaj7 |');
      await cp.click('#tplay');
      await cp.waitForTimeout(400);
      await cp.click('#tplay');
      for (const v of ['tonalita', 'scale', 'metronomo', 'accordatore']) await cp.click(`#tabs [data-v=${v}]`);
      await cp.click('#instbtn');
      check('nothing blocked by the policy', await cp.evaluate(() => window.__csp), []);
      await cp.context().close();
      const fp = await open();
      await fp.goto(BASE + '#accordi');
      await fp.focus('#q');
      check(
        'focused field: an outline high contrast can show',
        await fp.evaluate(() => {
          const q = document.getElementById('q');
          return [document.activeElement === q, getComputedStyle(q).outlineStyle];
        }),
        [true, 'solid'],
      );
      await fp.context().close();
      const np = await open();
      await np.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
      await np.goto(BASE);
      check('test hooks only under a test browser', await np.evaluate(() => typeof window.__tonica), 'undefined');
      await np.context().close();
    });

    await section('English interface', async () => {
      const en = await open({ locale: 'en-US' });
      await en.goto(BASE + '#accordatore');
      check('tabs', await en.$$eval('#tabs button', (e) => e.map((x) => x.textContent.trim())), [
        'Chords',
        'Keys',
        'Scales',
        'Metronome',
        'Tuner',
      ]);
      check(
        'tuner labels',
        await en.$$eval('#v-accordatore .lab', (e) => e.map((x) => x.textContent.trim())),
        ['Reference A', 'Reference note · as written for your instrument'],
      );
      await en.context().close();
    });

    await section('Offline', async () => {
      const op = await open();
      await op.goto(BASE);
      await op.evaluate(() => navigator.serviceWorker.ready);
      await op.reload();
      await op.context().setOffline(true);
      await op.reload();
      check('works offline', await op.$$eval('#out .card', (e) => e.length > 0), true);
      await op.context().close();
    });

    check('no JavaScript errors', errors, []);
  } finally {
    await browser.close();
    server.close();
  }
  console.log(failed ? `\n${failed} check(s) failed, ${passed} passed` : `\nall ${passed} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
