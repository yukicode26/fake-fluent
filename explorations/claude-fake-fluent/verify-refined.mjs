// Browser check for A refined + baseline preservation. Start Vite on 5180 first (see README), then:
//   node explorations/claude-fake-fluent/verify-refined.mjs [--shots]
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const root = (process.env.CF_URL ?? 'http://127.0.0.1:5180') + '/explorations/claude-fake-fluent/';
const shots = process.argv.includes('--shots');
let count = 0;
const check = (value, message) => { assert.ok(value, message); count++; };

// The approved baseline must stay byte-identical (hashes recorded 2026-12-03 22:55 UTC before refinement).
const baseline = {
  'index.html': '91a291cbb6822d0b0af0d258b501560e0fc54548745311c2cbdb7627d51ad501',
  'main.tsx': 'bc115c768e09ba2e96f29512663ad595f3577a19a79e297f60fc2142ef7b2fae',
  'Kit.tsx': 'ed91963d882f711d60097d5c4a528291b2a69961167fe4675f3e9b53fa155855',
  'kit.css': '1abda5a57eb4e1e2d380c9379cc3b763c757ea17975ddcd0727d67b980598559',
  'Onigiri.tsx': 'b7b262673d45ebd917993b34c8de6e0e029102f907107930a1c9a8aa64b84bfc',
  'onigiri.css': '9feaf939e713fb4c3e9194f1d7c7ba8c0024fc6ecafd785a9b6a5a453d318743',
  'Compare.tsx': '8bf69b77a4ef583e62ffb5587d3e6caa93c44f76a7081ee13fb6fd45ce578b6d',
  'compare.css': 'ce0a788ca9032972c0405b52ac40f625ff468c43b7f96f982655641e50885bcc',
};
for (const [file, hash] of Object.entries(baseline)) {
  const actual = createHash('sha256').update(await readFile(join(dir, file))).digest('hex');
  check(actual === hash, 'baseline changed: ' + file);
}

const browser = await chromium.launch({ headless: true });
async function open(path, { width = 1440, height = 900, motion = 'reduce', clear = true } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  await context.addInitScript(() => {
    window.__spoken = [];
    window.speechSynthesis.getVoices = () => [{ lang: 'ja-JP', name: 'Stub' }];
    window.speechSynthesis.speak = u => { window.__spoken.push(u.text); setTimeout(() => u.onend?.(), 10); };
    window.speechSynthesis.cancel = () => {};
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(root + path);
  if (clear) { await page.evaluate(() => localStorage.clear()); await page.reload(); }
  await page.evaluate(() => document.fonts.ready);
  return { page, context, errors };
}
const kana = page => page.locator('main .cf-kana').first().textContent();
const japaneseShown = async page => (await page.locator('main [lang="ja"]').count()) > 0;
const flavour = page => page.locator('.og2').getAttribute('class').then(c => c.match(/og2-(salmon|ume|tuna-mayo|kombu)/)[1]);

{
  const { page, context, errors } = await open('refined.html');
  check(await page.locator('h1').count() === 1, 'one h1');
  check(!(await japaneseShown(page)), 'starts wrapped (English first)');
  check(await page.locator('.og-label-en').textContent() === "I'm hungry.", 'English label');
  const firstFlavour = await flavour(page);
  // Mouse path
  await page.getByRole('button', { name: /Pull/ }).click();
  check(await kana(page) === 'おなかすいた。', 'pull reveals hiragana');
  check(await page.locator('main .cf-romaji').textContent() === 'Onaka suita.', 'romaji on by default');
  check(await page.locator('.og-usage').count() === 1, 'usage note after reveal');
  check(await page.locator('.og-note').first().textContent().then(t => t.includes('not a translation')), 'joke labelled');
  await page.getByRole('button', { name: 'Romaji on' }).click();
  check(await page.locator('.cf-romaji').count() === 0, 'romaji hides everywhere');
  await page.getByRole('button', { name: 'Romaji off' }).click();
  await page.getByRole('button', { name: /Listen/ }).first().click();
  check(await page.evaluate(() => window.__spoken.at(-1)) === 'おなかすいた。', 'audio uses kana');
  await page.getByRole('button', { name: 'Keep (sticker)' }).click();
  check(await page.locator('.og-sticker').count() === 1, 'sticker applied');
  await page.getByRole('button', { name: /Eat/ }).click();
  check(!(await japaneseShown(page)), 'next rice ball starts wrapped');
  check(await flavour(page) !== firstFlavour, 'flavour changes between rice balls');
  check(await page.locator('.og2-tally').textContent().then(t => t.includes('eaten: 1')), 'tally counts');
  // Keyboard path
  await page.locator('body').click({ position: { x: 5, y: 300 } });
  await page.keyboard.press('1');
  check(await kana(page) === 'つかれた。', 'key 1 pulls');
  check(await page.locator('.og-face .og2-line').count() > 0, 'sleepy face after reveal');
  await page.keyboard.press('2');
  check(await page.evaluate(() => window.__spoken.at(-1)) === 'つかれた。', 'key 2 listens');
  await page.keyboard.press('3');
  check(await page.locator('.og-label-en').textContent() === 'See you!', 'key 3 eats');
  await page.keyboard.press('ArrowLeft');
  check(await page.locator('.og-label-en').textContent() === "I'm tired.", 'ArrowLeft goes back');
  await page.keyboard.press('ArrowRight');
  check(await page.locator('.og-label-en').textContent() === 'See you!', 'ArrowRight goes forward');
  check(await page.evaluate(() => document.querySelector('a[href], button:not([tabindex="-1"])').classList.contains('cf-skip')), 'skip link first in tab order');
  // Quick mode
  await page.getByRole('button', { name: 'Quick mode off' }).click();
  check(await japaneseShown(page), 'quick mode shows Japanese immediately');
  check(await page.getByRole('button', { name: /Unwrapped/ }).isDisabled(), 'pull disabled in quick mode');
  await page.getByRole('button', { name: /Eat/ }).click();
  check(await kana(page) === 'ありがとう！', 'quick eat lands unwrapped');
  await page.reload();
  check(await page.getByRole('button', { name: 'Quick mode on' }).count() === 1, 'quick mode remembered');
  await page.getByRole('button', { name: 'Quick mode on' }).click();
  check(!(await japaneseShown(page)), 'quick mode off restores wrapper');
  // Direct access, practice
  await page.getByRole('button', { name: /^Rice ball 40:/ }).click();
  await page.keyboard.press('1');
  check(await kana(page) === 'またあした！', 'shelf access');
  await page.locator('#practice .cf-option').filter({ hasText: 'Really?' }).click();
  check(await page.locator('#practice .cf-feedback').textContent().then(t => t.startsWith('Yes')), 'practice');
  // Readability: all 40 fit at 320px, kana ≥ 17px, romaji ≥ 14px.
  await page.getByRole('button', { name: 'Quick mode off' }).click();
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 800 });
    for (let n = 1; n <= 40; n++) {
      await page.getByRole('button', { name: new RegExp('^Rice ball ' + n + ':') }).click();
      const m = await page.locator('main .cf-stack').evaluate(el => {
        const r = el.getBoundingClientRect(), p = el.closest('.og-filling').getBoundingClientRect();
        const size = s => parseFloat(getComputedStyle(el.querySelector(s)).fontSize);
        return { fits: r.left >= p.left - 1 && r.right <= p.right + 1 && r.bottom <= p.bottom + 1 && r.top >= p.top - 1, kana: size('.cf-kana'), romaji: size('.cf-romaji') };
      });
      check(m.fits, `phrase ${n} fits at ${width}px`);
      check(m.kana >= 17 && m.romaji >= 14, `phrase ${n} readable at ${width}px (kana ${m.kana}, romaji ${m.romaji})`);
    }
  }
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow at ' + width);
  }
  await page.evaluate(() => localStorage.setItem('fake-fluent-exploration-favourites-v1', '[]'));
  await page.reload();
  await page.getByRole('button', { name: /Kept only/ }).click();
  check(await page.getByRole('heading', { name: /empty/ }).count() === 1, 'empty kept shelf');
  check(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await context.close();
}

// Motion on: eating completes quickly (< 600 ms).
{
  const { page, context } = await open('refined.html', { motion: 'no-preference' });
  const t = Date.now();
  await page.getByRole('button', { name: /Eat/ }).click();
  await page.locator('.og-label-en', { hasText: "I'm tired." }).waitFor({ timeout: 2000 });
  check(Date.now() - t < 600, 'eat loop under 600 ms');
  await context.close();
}

// Comparison page and untouched original.
{
  const { page, context, errors } = await open('refined.html?view=compare');
  check(await page.locator('iframe').count() === 4, 'four previews');
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'compare fits 1440');
  await page.setViewportSize({ width: 320, height: 800 });
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'compare fits 320');
  if (shots) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('iframe').evaluateAll(fs => fs.forEach(f => { f.loading = 'eager'; }));
    await page.waitForTimeout(4000);
    await page.screenshot({ path: join(dir, 'previews', 'refined-comparison-desktop.png'), fullPage: true });
  }
  check(errors.length === 0, 'compare: no page errors');
  await context.close();
  const original = await open('index.html?concept=onigiri');
  check(await original.page.locator('.og2').count() === 0, 'original route unaffected');
  check(await original.page.locator('.og-label-kicker').textContent().then(t => t.startsWith('Filling')), 'original label unchanged');
  await original.context.close();
}

if (shots) {
  const take = async (name, opts, act) => {
    const { page, context } = await open('refined.html', opts);
    await act?.(page);
    await page.waitForTimeout(opts.motion === 'no-preference' ? 1400 : 150);
    await page.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); });
    await page.screenshot({ path: join(dir, 'previews', name + '.png') });
    await context.close();
  };
  const pull = page => page.getByRole('button', { name: /Pull/ }).click();
  await take('refined-desktop', {});
  await take('refined-revealed-desktop', { motion: 'no-preference' }, pull);
  await take('refined-mobile', { width: 390, height: 844 });
  await take('refined-revealed-mobile', { width: 390, height: 844 }, pull);
  await take('refined-quick-mobile', { width: 390, height: 844 }, p => p.getByRole('button', { name: 'Quick mode off' }).click());
  // One revealed rice ball per flavour and mood.
  for (const [n, label] of [[2, 'tuna-mayo-shocked'], [9, 'ume-sleepy'], [15, 'kombu-happy'], [28, 'salmon-puzzled']]) {
    const { page, context } = await open('refined.html');
    await page.getByRole('button', { name: new RegExp('^Rice ball ' + n + ':') }).click();
    await pull(page);
    await page.locator('.og-ball').screenshot({ path: join(dir, 'previews', 'refined-face-' + label + '.png') });
    await context.close();
  }
}
await browser.close();
console.log(`${count} assertions passed`);
