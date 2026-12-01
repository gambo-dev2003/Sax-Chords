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
      const small = await open({ viewport: { width: 320, height: 640 } });
      await small.goto(BASE);
      check(
        '320 px: tab labels fit',
        await small.$$eval('#tabs button', (bs) => {
          const boxes = bs.map((b) => {
            const r = document.createRange();
            r.selectNodeContents(b.lastChild);
            return [r.getBoundingClientRect(), b.getBoundingClientRect()];
          });
          return boxes.every(
            ([t, b], i) => t.left >= b.left - 0.5 && t.right <= b.right + 0.5 && (!i || t.left >= boxes[i - 1][0].right),
          );
        }),
        true,
      );
      check('320 px: chord chips get room', await small.$eval('#tchips', (e) => e.clientWidth >= 240), true);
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
