// Production browser regression for FAKE FLUENT. Run after `npm run build`:
//   node scripts/verify-fake-fluent.mjs [--shots] [--browser=chromium|firefox|webkit]
// It serves dist/ with `vite preview` and tests the selected installed browser engine.
// With --shots it also compares against the approved reference preview, which needs the exploration dev server:
//   npm exec --no -- vite --host 127.0.0.1 --port 5180 --strictPort
// Speech is scripted: these checks prove playback behaviour, not pronunciation (verified by ear separately).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const shots = process.argv.includes('--shots');
const shotDir = tmpdir();
const reference = 'http://127.0.0.1:5180/explorations/claude-fake-fluent/curriculum-wakaranai.html';
const widths = [320, 375, 390, 768, 1024, 1440];
const engine = process.argv.find(arg => arg.startsWith('--browser='))?.split('=')[1] ?? 'chromium';
const browserType = { chromium, firefox, webkit }[engine];
assert.ok(browserType, 'choose chromium, firefox or webkit');
let count = 0;
const check = (value, message) => { assert.ok(value, message); count++; };

// 1. Build output: no recordings or experiments, local fonts with their licences, no third-party font requests.
const files = (function walk(dir) { return readdirSync(dir).flatMap(f => statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]); })(dist);
check(!files.some(f => /\.(m4a|wav|mp3|aiff|caf)$/i.test(f)), 'dist contains no audio files');
check(!files.some(f => /explorations|voice-compare|curriculum-wakaranai/.test(f)), 'dist contains no exploration files');
check(files.filter(f => f.endsWith('.woff2')).length > 0, 'dist ships local woff2 fonts');
for (const name of ['Dela', 'Figtree', 'ZenKaku', 'ZenMaru']) check(files.some(f => f.endsWith(`OFL-${name}.txt`)), 'ships OFL licence for ' + name);
check(!files.filter(f => /\.(html|js|css)$/.test(f)).some(f => /fonts\.(googleapis|gstatic)\.com/.test(readFileSync(f, 'utf8'))), 'no Google Fonts URLs in the build');
const html = readFileSync(join(dist, 'index.html'), 'utf8');
check(/<html lang="en">/.test(html) && /<meta name="description" content="[^"]+"/.test(html) && /rel="icon"[^>]*fake-fluent-icon\.svg/.test(html), 'page language, description and favicon');

// 2. Serve the production build.
const server = spawn('npm', ['exec', '--no', '--', 'vite', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], { cwd: root, stdio: 'ignore' });
const site = 'http://127.0.0.1:4173/';
let browser;
try {
for (let i = 0; ; i++) { try { if ((await fetch(site)).ok) break; } catch { /* starting */ } if (i > 50) throw new Error('preview did not start'); await new Promise(r => setTimeout(r, 200)); }

browser = await browserType.launch();
console.log(`${engine} ${browser.version()}: production regression (simulated speech)`);
const speechStub = () => {
  window.__spoken = [];
  window.__utterances = [];
  window.__cancellations = 0;
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
    getVoices: () => [{ lang: 'ja-JP', name: 'Stub' }],
    cancel: () => { window.__cancellations++; },
    speak: u => {
      window.__spoken.push(u.text); window.__utterances.push(u);
      if (window.__autoSpeech !== false) { setTimeout(() => u.onstart?.(), 30); setTimeout(() => u.onend?.(), 500); }
    },
  } });
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
};
async function open({ width = 1440, height = 900, motion = 'reduce', storage = {}, url = site, simulated = true, speechFailure = '' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  if (simulated) await context.addInitScript(speechStub);
  if (speechFailure) await context.addInitScript(mode => {
    if (mode === 'unsupported') { delete window.speechSynthesis; delete window.SpeechSynthesisUtterance; }
    if (mode === 'no-voice') speechSynthesis.getVoices = () => [];
    if (mode === 'throw') speechSynthesis.speak = () => { throw new Error('Test engine failure'); };
    if (mode === 'event') speechSynthesis.speak = u => u.onerror?.();
    if (mode === 'stall' || mode === 'unfinished') speechSynthesis.speak = u => {
      window.__spoken.push(u.text); window.__utterances.push(u);
      if (mode === 'unfinished') u.onstart?.();
    };
  }, speechFailure);
  await context.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, storage);
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', e => problems.push(e.message));
  page.on('console', m => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('request', r => { if (!r.url().startsWith(url.slice(0, 22)) && !r.url().startsWith('data:')) problems.push('external request ' + r.url()); });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  return { page, context, problems };
}
const label = page => page.locator('.og-label-en').textContent();
const mouthOpen = page => page.locator('.og-ball ellipse.og-mouth[rx="9"]').count().then(n => n === 1);

// 3. Every phrase at every width. CDP reports actual fonts only in Chromium;
// other engines check loaded faces and raster output against deliberate fallback fonts.
{
  const { page, context, problems } = await open();
  const cdp = engine === 'chromium' ? await context.newCDPSession(page) : null;
  if (cdp) { await cdp.send('DOM.enable'); await cdp.send('CSS.enable'); }
  const drawnFonts = async selector => {
    const { root: doc } = await cdp.send('DOM.getDocument', { depth: 0 });
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: doc.nodeId, selector });
    return (await cdp.send('CSS.getPlatformFontsForNode', { nodeId })).fonts.map(f => f.familyName);
  };
  const phrases = await page.locator('.og-shelf button').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label')));
  check(phrases.length === 40, '40 rice balls on the shelf');
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (let n = 1; n <= 40; n++) {
      await page.locator('.og-shelf button').nth(n - 1).click();
      await page.locator('.og-steps button').first().focus();
      await page.keyboard.press('1');
      await page.evaluate(() => document.fonts.ready);
      const m = await page.locator('main .cf-stack').evaluate(el => {
        const r = el.getBoundingClientRect(), p = el.closest('.og-filling').getBoundingClientRect(), k = el.querySelector('.cf-kana');
        const range = document.createRange(); range.selectNodeContents(k);
        const size = s => parseFloat(getComputedStyle(el.querySelector(s)).fontSize);
        return { fits: r.left >= p.left - 1 && r.right <= p.right + 1 && r.top >= p.top - 1 && r.bottom <= p.bottom + 1,
          oneLine: new Set([...range.getClientRects()].map(x => Math.round(x.bottom / 4))).size === 1, kana: size('.cf-kana'), romaji: size('.cf-romaji'), text: k.textContent };
      });
      check(m.fits && m.oneLine, `phrase ${n} fits on one line at ${width}px`);
      check(m.kana >= 17 && m.romaji >= 14, `phrase ${n} readable at ${width}px`);
      if (cdp) {
        const fonts = await drawnFonts('main .cf-romaji');
        check(fonts.length > 0 && fonts.every(f => f.startsWith('Figtree')), `phrase ${n} romaji drawn only in Figtree at ${width}px (${fonts})`);
        const kanaFonts = await drawnFonts('main .cf-kana');
        check(kanaFonts.length > 0 && kanaFonts.every(f => f.startsWith('Zen Maru Gothic')), `phrase ${n} kana drawn in Zen Maru Gothic at ${width}px`);
      } else {
        const fontEvidence = await page.locator('main .cf-stack').evaluate(async el => {
          const evidence = [];
          for (const [selector, family] of [['.cf-romaji', 'Figtree'], ['.cf-kana', 'Zen Maru Gothic']]) {
            const node = el.querySelector(selector), text = node.textContent;
            const faces = await document.fonts.load(`700 40px "${family}"`, text);
            const raster = font => {
              const c = document.createElement('canvas'); c.width = 800; c.height = 70;
              const x = c.getContext('2d'); x.font = font; x.fillText(text, 5, 50);
              return x.getImageData(0, 0, 800, 70).data;
            };
            const primary = raster(`700 40px "${family}", monospace`);
            const otherFallback = raster(`700 40px "${family}", serif`);
            const fallback = raster('700 40px monospace');
            evidence.push({ family, css: getComputedStyle(node).fontFamily.startsWith('"' + family + '"') || getComputedStyle(node).fontFamily.startsWith(family),
              loaded: faces.length > 0 && faces.every(f => f.status === 'loaded'),
              stable: primary.every((v, i) => v === otherFallback[i]), distinct: primary.some((v, i) => v !== fallback[i]) });
          }
          return evidence;
        });
        for (const font of fontEvidence) check(font.css && font.loaded && font.stable && font.distinct, `phrase ${n} ${font.family}: loaded face and fallback-independent raster at ${width}px (${JSON.stringify(font)})`);
      }
      if (width === 320) {
        await page.keyboard.press('2');
        check(await page.evaluate(k => window.__spoken.at(-1) === k, m.text), `phrase ${n} speaks its kana ${m.text}`);
      }
    }
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no horizontal overflow at ' + width);
  }
  check(problems.length === 0, 'no errors or external requests: ' + problems.join(' | '));
  await context.close();
}

// 4. Audio behaviour, navigation, Eat speed with motion on, Quick mode persistence.
{
  const { page, context, problems } = await open({ motion: 'no-preference' });
  await page.evaluate(() => { window.__autoSpeech = false; });
  await page.getByRole('button', { name: /Listen Hear it/ }).click();
  check(!(await mouthOpen(page)), 'mouth stays closed until speech starts');
  await page.evaluate(() => __utterances.at(-1).onstart());
  await page.waitForFunction(() => document.querySelector('.og-status')?.textContent.startsWith('Playing'));
  check(await mouthOpen(page), 'mouth opens when speech starts');
  await page.evaluate(() => __utterances.at(-1).onend());
  await page.waitForFunction(() => document.querySelector('.og-status')?.textContent === 'Finished playing.');
  check(!(await mouthOpen(page)), 'mouth closes when speech ends');
  await page.getByRole('button', { name: /Listen Hear it/ }).click();
  await page.evaluate(() => __utterances.at(-1).onstart());
  await page.waitForFunction(() => document.querySelector('.og-status')?.textContent.startsWith('Playing'));
  await page.locator('.og-steps button').nth(1).focus();
  const t = Date.now();
  await page.keyboard.press('ArrowRight');
  await page.locator('.og-label-en', { hasText: 'Morning!' }).waitFor({ timeout: 2000 });
  check(Date.now() - t < 600, 'eating moves on within 600 ms with motion on');
  await page.waitForTimeout(600);
  check(!(await mouthOpen(page)) && (await page.locator('.og-status').textContent()) === '', 'navigation silences speech and ignores its late events');
  await page.keyboard.press('ArrowLeft');
  check(await label(page) === 'How are you?', 'ArrowLeft goes back');
  await page.keyboard.press('Control+3');
  check(await label(page) === 'How are you?', 'shortcuts ignore modifier keys');
  await page.getByRole('button', { name: 'Quick mode off' }).click();
  await page.reload();
  check(await page.getByRole('button', { name: 'Quick mode on' }).count() === 1 && await page.locator('main .cf-kana').count() === 1, 'Quick mode persists and shows Japanese at once');
  check(problems.length === 0, 'audio flow: no errors ' + problems.join(' | '));
  await context.close();
}

// 5. Favourites: legacy migration never maps a retired ID; unreadable and blocked storage are handled.
{
  const { page, context } = await open({ storage: { 'fake-fluent-curriculum-v2-favourites': '[0,51,55]' } });
  check(await page.getByRole('button', { name: 'Kept only · 2' }).count() === 1, 'legacy favourites migrate (0 and 55 kept, 51 dropped)');
  await page.getByRole('button', { name: /^Rice ball 2:/ }).click();
  await page.getByRole('button', { name: 'Keep (sticker)' }).click();
  check(await page.evaluate(() => localStorage.getItem('fake-fluent-favourites-v1')) === '[0,55,12]', 'saved under the production key with stable IDs');
  check(await page.evaluate(() => localStorage.getItem('fake-fluent-curriculum-v2-favourites')) === '[0,51,55]', 'legacy key left untouched');
  await context.close();
}
{
  const { page, context } = await open({ storage: { 'fake-fluent-favourites-v1': 'oops' } });
  check((await page.locator('.og-status').textContent()).startsWith('Your saved list could not be read.'), 'unreadable favourites are reported');
  await context.close();
}

// 6. Conversation practice, all three scenes.
{
  const { page, context } = await open();
  const practice = page.getByRole('region', { name: 'The lunch rush' });
  for (const [wrong, right, next] of [['またね！', 'ほんと？', 'Next scene'], ['たぶん。', 'もういっかい。', 'Next scene'], ['おやすみ。', 'わたしも。', 'Start again']]) {
    await practice.locator('.cf-option', { hasText: wrong }).click();
    check((await practice.getByRole('status').textContent()).startsWith('Not this one. ' + wrong), 'wrong answer explained: ' + wrong);
    await practice.locator('.cf-option', { hasText: right }).click();
    check((await practice.getByRole('status').textContent()).startsWith('Yes! ' + right), 'correct answer with kana: ' + right);
    await practice.locator('.cf-listen').first().click();
    const cancellations = await page.evaluate(() => __cancellations);
    await practice.getByRole('button', { name: next }).focus();
    await page.keyboard.press('Enter');
    check(await page.evaluate(() => __cancellations) > cancellations, 'practice navigation cancels speech: ' + next);
    check(await practice.locator('.cf-prompt').evaluate(el => el === document.activeElement && !!el.getAttribute('aria-describedby')), 'new practice question receives focus and scene context: ' + next);
    await page.evaluate(() => __utterances.forEach(u => { u.onstart?.(); u.onend?.(); u.onerror?.(); }));
    check(!(await mouthOpen(page)) && await page.locator('.og-status').textContent() === '', 'practice ignores delayed speech events: ' + next);
  }
  check(await practice.getByText('Scene 1 of 3').count() === 1, 'practice loops back to scene 1');
  await context.close();
}

// Removing the playing favourite cancels speech even when it empties the deck.
{
  const { page, context } = await open({ storage: { 'fake-fluent-favourites-v1': '[0,12]' } });
  await page.getByRole('button', { name: 'Kept only · 2' }).click();
  for (const remaining of [1, 0]) {
    await page.getByRole('button', { name: /Listen Hear it/ }).click();
    await page.getByRole('button', { name: /Listen Hear it/ }).click();
    const before = await page.evaluate(() => __cancellations);
    await page.getByRole('button', { name: 'Remove sticker' }).click();
    check(await page.evaluate(() => __cancellations) > before, 'removal cancels repeated playback, remaining=' + remaining);
    await page.evaluate(() => __utterances.forEach(u => { u.onstart?.(); u.onend?.(); u.onerror?.(); }));
    await page.waitForTimeout(550);
    check(!(await mouthOpen(page)) && await page.locator('.og-status').textContent() === '', 'removed favourite events stay invalid, remaining=' + remaining);
  }
  check(await page.getByRole('heading', { name: 'The kept shelf is empty.' }).count() === 1, 'audio cancellation handles an empty favourite deck');
  await context.close();
}

// 7. A newer navigation or deck change always wins over an in-flight Eat.
for (const motion of ['no-preference', 'reduce']) {
  const { page, context } = await open({ motion, storage: { 'fake-fluent-favourites-v1': '[0,12]' } });
  const race = async action => {
    await page.locator('.og-shelf button').first().click();
    await page.locator('.og-step').nth(2).evaluate(el => el.click());
    await page.evaluate(action => {
      if (action === 'shelf') document.querySelectorAll('.og-shelf button')[9].click();
      if (action === 'previous') [...document.querySelectorAll('.og-tools button')].find(b => b.textContent.includes('Previous')).click();
      if (action === 'kept') [...document.querySelectorAll('.og-tools button')].find(b => b.textContent.includes('Kept only')).click();
    }, action);
    const latest = await page.locator('.og-counter').textContent();
    await page.waitForTimeout(420);
    check(await page.locator('.og-counter').textContent() === latest, `${motion}: ${action} is not overridden by an old Eat`);
    return latest;
  };
  check((await race('shelf')).includes('10 / 40'), `${motion}: shelf choice takes precedence`);
  check((await race('previous')).includes(motion === 'reduce' ? '01 / 40' : '40 / 40'), `${motion}: Previous uses the current phrase`);
  check((await race('kept')).includes('/ 2'), `${motion}: kept deck stays active`);
  // Removing from the effective deck also invalidates the timer, including an empty result.
  for (const remaining of [1, 0]) {
    await page.locator('.og-step').nth(2).evaluate(el => el.click());
    await page.evaluate(() => {
      [...document.querySelectorAll('.og-tools button')].find(b => b.textContent === 'Remove sticker').click();
    });
    await page.waitForTimeout(420);
    check(await page.getByRole('button', { name: 'Kept only · ' + remaining }).count() === 1, `${motion}: removal leaves ${remaining} favourites`);
  }
  check(await page.getByRole('heading', { name: 'The kept shelf is empty.' }).count() === 1, `${motion}: no stale transition revives an empty deck`);
  await page.getByRole('button', { name: 'Back to all 40' }).click();
  await page.locator('.og-shelf button').first().click();
  for (let i = 0; i < 4; i++) await page.locator('.og-step').nth(2).evaluate(el => el.click());
  if (motion === 'no-preference') check(await page.locator('.og-ball.is-eaten').count() === 1, 'normal motion enters the Eat state');
  else check(await page.locator('.og-ball.is-eaten').count() === 0, 'reduced motion has no delayed Eat state');
  await page.waitForTimeout(420);
  check((await page.locator('.og-counter').textContent()).includes(motion === 'reduce' ? '05 / 40' : '02 / 40'), `${motion}: repeated Eat follows its pacing`);
  await context.close();
}

// 8. Character shortcuts require a focused numbered control; native activation is unchanged.
{
  const { page, context } = await open();
  await page.keyboard.press('1'); await page.keyboard.press('2'); await page.keyboard.press('3');
  check(await page.locator('main .cf-kana').count() === 0 && await page.evaluate(() => __spoken.length) === 0, 'body focus does not activate number shortcuts');
  await page.getByRole('button', { name: 'Lucky dip' }).focus();
  await page.keyboard.press('1');
  check(await page.locator('main .cf-kana').count() === 0, 'unrelated learning controls do not activate number shortcuts');
  await page.locator('.og-steps button').first().focus();
  await page.keyboard.press('1');
  check(await page.locator('main .cf-kana').count() === 1, 'focused numbered control activates Pull');
  await page.keyboard.press('Enter');
  check(await page.locator('main .cf-kana').count() === 0, 'Enter retains native button activation');
  await page.keyboard.press('Space');
  check(await page.locator('main .cf-kana').count() === 1, 'Space retains native button activation');
  await page.getByRole('button', { name: 'Listen to Really? in Japanese' }).focus();
  const countBefore = await page.evaluate(() => __spoken.length);
  await page.keyboard.press('2');
  check(await page.evaluate(() => __spoken.length) === countBefore, 'practice focus does not trigger rice ball shortcuts');
  await context.close();
}

// 9. Screenshots and comparison with the approved reference (same state, reduced motion).
if (shots) {
  const states = [['wrapped', null], ['revealed', 4]];
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    for (const [state, n] of states) {
      const capture = async url => {
        const { page, context } = await open({ width, height, url });
        if (n) { await page.locator('.og-shelf button').nth(n - 1).click(); await page.locator('.og-steps button').first().click(); }
        await page.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); });
        await page.waitForTimeout(300);
        const png = await page.screenshot();
        await context.close();
        return png;
      };
      const prod = await capture(site);
      const ref = await capture(reference);
      const { writeFileSync } = await import('node:fs');
      writeFileSync(join(shotDir, `production-${engine}-${name}-${state}.png`), prod);
      const diffPage = await browser.newPage();
      const diff = await diffPage.evaluate(async ([a, b]) => {
        const load = async src => { const i = new Image(); i.src = 'data:image/png;base64,' + src; await i.decode(); const c = new OffscreenCanvas(i.width, i.height); const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height).data; };
        const [p, r] = await Promise.all([load(a), load(b)]);
        let changed = 0;
        for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - r[i]) + Math.abs(p[i + 1] - r[i + 1]) + Math.abs(p[i + 2] - r[i + 2]) > 24) changed++;
        return changed / (p.length / 4);
      }, [prod.toString('base64'), ref.toString('base64')]);
      await diffPage.close();
      console.log(`visual diff vs approved reference, ${name} ${state}: ${(diff * 100).toFixed(3)}% of pixels`);
      check(diff < 0.01, `${name} ${state} matches the approved reference within 1% of pixels`);
    }
  }
}

// 10. Simulated failure paths, then native speech with event observation only.
for (const [mode, message] of [['unsupported', 'Audio is unavailable'], ['no-voice', 'No Japanese voice'], ['throw', 'Audio could not play'], ['event', 'Audio stopped']]) {
  const { page, context, problems } = await open({ speechFailure: mode });
  await page.getByRole('button', { name: /Listen Hear it/ }).click();
  check((await page.locator('.og-status').textContent()).startsWith(message), `simulated ${mode}: clear audio feedback`);
  check(!(await mouthOpen(page)) && problems.length === 0, `simulated ${mode}: closed mouth and no uncaught error`);
  await context.close();
}
// Use the real production deadline here; only Storybook accelerates the watchdog.
for (const mode of ['stall', 'unfinished']) {
  const { page, context, problems } = await open({ speechFailure: mode });
  const listen = page.getByRole('button', { name: /Listen Hear it/ });
  const began = Date.now();
  await listen.click();
  check((await page.locator('.og-status').textContent()).startsWith(mode === 'stall' ? 'Starting' : 'Playing'), `${mode}: initial audio state`);
  await page.waitForFunction(() => document.querySelector('.og-status').textContent.includes('Try another browser for audio.'), null, { timeout: 15_000 });
  check(Date.now() - began >= 11_000 && Date.now() - began < 16_000, `${mode}: production request is bounded at 12 seconds`);
  check(!(await mouthOpen(page)) && await page.locator('.og-status').getAttribute('role') === 'status', `${mode}: accessible recovery and closed mouth`);
  await page.evaluate(() => __utterances.forEach(u => { u.onstart?.(); u.onend?.(); u.onerror?.(); }));
  for (let i = 0; i < 3; i++) await listen.click();
  check(await page.evaluate(() => __spoken.length) === 1, `${mode}: no further utterances or automatic retries after timeout`);
  check((await page.locator('.og-status').textContent()).includes('Try another browser for audio.'), `${mode}: stale events cannot replace recovery feedback`);
  await page.getByRole('button', { name: '← Previous' }).click();
  await page.getByRole('button', { name: /Pull/ }).click();
  check(await page.locator('main .cf-kana').count() === 1 && problems.length === 0, `${mode}: non-audio learning still works`);
  await context.close();
}
console.log(`${engine}: ${count} layout/interaction/simulated-failure assertions passed; native speech is a separate gate`);
{
  const { page, context, problems } = await open({ simulated: false });
  // Observe native utterance events without replacing the engine or its results.
  await page.evaluate(() => {
    window.__nativeEvents = [];
    window.__nativeRequests = 0;
    if (!window.speechSynthesis) return;
    const speak = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = u => {
      window.__nativeRequests++;
      for (const name of ['start', 'end', 'error']) u.addEventListener(name, event => {
        window.__nativeEvents.push({ event: name, error: event.error, time: Math.round(performance.now()) });
      });
      speak(u);
    };
  });
  await page.waitForTimeout(1500);
  const availability = await page.evaluate(() => ({
    synthesis: 'speechSynthesis' in window, utterance: 'SpeechSynthesisUtterance' in window,
    voiceCount: window.speechSynthesis?.getVoices().length,
    voices: window.speechSynthesis?.getVoices().filter(v => v.lang.toLowerCase().startsWith('ja')).map(v => ({ name: v.name, lang: v.lang, local: v.localService })),
  }));
  const state = () => page.evaluate(() => ({ status: document.querySelector('.og-status').textContent,
    speaking: window.speechSynthesis?.speaking, pending: window.speechSynthesis?.pending, events: window.__nativeEvents }));
  const completed = () => page.waitForFunction(() => /^(Finished playing|Audio stopped|Audio could not play)/.test(document.querySelector('.og-status').textContent), null, { timeout: 6000 }).then(() => true, () => false);
  const listen = page.getByRole('button', { name: /Listen Hear it/ });
  await listen.click();
  const hasVoice = availability.synthesis && availability.utterance && availability.voices.length > 0;
  if (hasVoice) await completed();
  const playback = await state();
  let cancellationSettled = true, replayCompleted = true;
  if (hasVoice && playback.status === 'Finished playing.') {
    const starts = playback.events.filter(e => e.event === 'start').length;
    await listen.click();
    const started = await page.waitForFunction(n => __nativeEvents.filter(e => e.event === 'start').length > n, starts, { timeout: 4000 }).then(() => true, () => false);
    await page.getByRole('button', { name: '← Previous' }).click();
    cancellationSettled = started && await page.waitForFunction(() => !speechSynthesis.speaking && !speechSynthesis.pending, null, { timeout: 2000 }).then(() => true, () => false);
  } else {
    await page.getByRole('button', { name: '← Previous' }).click();
  }
  const cancelled = await state();
  if (hasVoice && playback.status === 'Finished playing.') {
    await listen.click();
    replayCompleted = await completed();
  }
  const replay = await state();
  let degradation;
  if (hasVoice && playback.status === 'Finished playing.' && !replayCompleted) {
    await page.waitForFunction(() => document.querySelector('.og-status').textContent.includes('Try another browser for audio.'), null, { timeout: 8000 });
    const requests = await page.evaluate(() => __nativeRequests);
    for (let i = 0; i < 3; i++) await listen.click();
    degradation = { ...await state(), requests, requestsAfterRepeatedClicks: await page.evaluate(() => __nativeRequests), mouthClosed: !(await mouthOpen(page)) };
    check(degradation.status.includes('Try another browser for audio.') && degradation.mouthClosed && degradation.requests === degradation.requestsAfterRepeatedClicks, 'native stall degrades accessibly without queueing further utterances');
  }
  console.log(`${engine} REAL speech probe (native events; no stub; not pronunciation approval): ${JSON.stringify({ availability, playback, cancelled, replay, cancellationSettled, replayCompleted, degradation, problems })}`);
  await context.close();
  check(problems.length === 0 && cancelled.status === '', 'real speech: navigation clears feedback without page errors');
  if (!availability.synthesis || !availability.utterance) check(playback.status.startsWith('Audio is unavailable'), 'real unsupported engine has graceful feedback');
  else if (!availability.voices.length) check(playback.status.startsWith('No Japanese voice'), 'real missing Japanese voice has graceful feedback');
  else {
    check(playback.status === 'Finished playing.', 'native Japanese speech completes naturally');
    check(cancellationSettled && replayCompleted && replay.status === 'Finished playing.', 'native active cancellation settles and subsequent playback completes');
  }
}
console.log(`${engine}: ${count} assertions passed`);

} finally {
  await browser?.close();
  server.kill();
}
