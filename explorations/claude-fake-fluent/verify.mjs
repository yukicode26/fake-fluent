// Browser check for the three Claude explorations. Start Vite first:
//   npm exec --no -- vite --host 127.0.0.1 --port 5180 --strictPort
// then run: node explorations/claude-fake-fluent/verify.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const base = (process.env.CF_URL ?? 'http://127.0.0.1:5180') + '/explorations/claude-fake-fluent/index.html';
const shots = process.argv.includes('--shots');
const browser = await chromium.launch({ headless: true });
let count = 0;
const check = (value, message) => { assert.ok(value, message); count++; };

async function open(concept, { width = 1440, height = 900, motion = 'reduce' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  // Stub speech so audio invocation can be asserted without a device voice.
  await context.addInitScript(() => {
    window.__spoken = [];
    const voice = { lang: 'ja-JP', name: 'Stub' };
    window.speechSynthesis.getVoices = () => [voice];
    window.speechSynthesis.speak = u => { window.__spoken.push(u.text); setTimeout(() => u.onend?.(), 10); };
    window.speechSynthesis.cancel = () => {};
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + (concept ? '?concept=' + concept : ''));
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForLoadState('networkidle');
  return { page, context, errors };
}
async function fits(page, label) {
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label + ' overflows horizontally');
}
async function snap(page, name, fullPage = false) {
  if (!shots) return;
  await page.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(dir, 'previews', name + '.png'), fullPage });
}
const spoken = page => page.evaluate(() => window.__spoken.at(-1));

const concepts = {
  onigiri: { reveal: /Pull|Reveal the Japanese/, next: /Eat/, save: /Keep \(sticker\)/, first: 'おなかすいた。' },
  lift: { reveal: /Open doors/, next: /Up a floor/, save: /Remember floor/, first: 'げんき？' },
  daily: { reveal: /Turn up the corner/, next: /Tear off today/, save: /Circle this day/, first: 'げんき？' },
};

for (const [concept, c] of Object.entries(concepts)) {
  console.log('Checking', concept);
  const { page, context, errors } = await open(concept);
  check((await page.title()).startsWith('FAKE FLUENT'), concept + ': title');
  check(await page.locator('h1').count() === 1, concept + ': one h1');
  check(await page.locator('[lang="ja"]').count() === 3, concept + ': only practice Japanese visible before reveal');
  await snap(page, concept + '-desktop');
  await page.getByRole('button', { name: c.reveal }).first().click();
  await page.waitForTimeout(100);
  check(await page.locator('main [lang="ja"]').first().textContent() === c.first, concept + ': hiragana revealed');
  check(await page.locator('main .cf-romaji').count() === 1, concept + ': romaji on by default');
  await page.getByRole('button', { name: 'Romaji on' }).click();
  check(await page.locator('.cf-romaji').count() === 0, concept + ': romaji hides everywhere');
  await page.getByRole('button', { name: 'Romaji off' }).click();
  check(await page.locator('main .cf-romaji').count() === 1, concept + ': romaji restored');
  await page.getByRole('button', { name: /Listen|Announce/ }).first().click();
  check(await spoken(page) === c.first, concept + ': Japanese audio uses kana');
  check((await page.locator('[role=status]').first().textContent()).length > 0, concept + ': audio status announced');
  await page.getByRole('button', { name: c.save }).click();
  check(await page.evaluate(() => JSON.parse(localStorage.getItem('fake-fluent-exploration-favourites-v1')).length === 1), concept + ': favourite saved');
  await page.getByRole('button', { name: c.next }).click();
  await page.waitForTimeout(concept === 'lift' ? 50 : 700);
  check(await page.locator('main [lang="ja"]').count() === 0, concept + ': next phrase starts in English');
  // Direct access to all 40.
  const direct = concept === 'lift' ? page.getByRole('button', { name: /^Floor 40:/ }) : concept === 'onigiri'
    ? page.getByRole('button', { name: /^Rice ball 40:/ }) : page.getByRole('button', { name: /^Day 40:/ });
  await direct.click();
  await page.getByRole('button', { name: c.reveal }).first().click();
  check((await page.locator('main [lang="ja"]').first().textContent()).length > 1, concept + ': direct access reveals');
  // Practice
  await page.locator('#practice').scrollIntoViewIfNeeded();
  await page.locator('#practice .cf-option').first().click();
  await page.locator('#practice .cf-option[aria-pressed]').nth(0).waitFor();
  const correct = page.locator('#practice .cf-option').filter({ hasText: 'Really?' });
  await correct.click();
  check((await page.locator('#practice .cf-feedback').textContent()).startsWith('Yes'), concept + ': practice feedback');
  await page.getByRole('button', { name: 'Next scene' }).click();
  check((await page.locator('#practice .cf-scene').textContent()).includes('Scene 2'), concept + ': practice advances');
  await page.locator('#practice .cf-listen').first().click();
  check((await spoken(page)).length > 0, concept + ': practice listen');
  // Every phrase fits at 320px when revealed.
  await page.setViewportSize({ width: 320, height: 800 });
  for (let n = 1; n <= 40; n++) {
    const button = concept === 'lift' ? page.getByRole('button', { name: new RegExp('^Floor ' + n + ':') }) : concept === 'onigiri'
      ? page.getByRole('button', { name: new RegExp('^Rice ball ' + n + ':') }) : page.getByRole('button', { name: new RegExp('^Day ' + n + ':') });
    await button.click();
    await page.getByRole('button', { name: c.reveal }).first().click();
    const box = await page.locator('main .cf-stack').first().evaluate(el => {
      const r = el.getBoundingClientRect(); const p = (el.closest('.og-ball, .lf-shaft, .dy-page') ?? el).getBoundingClientRect();
      return { ok: r.left >= p.left - 1 && r.right <= p.right + 1 && r.bottom <= p.bottom + 1 && r.top >= p.top - 1, w: el.scrollWidth <= el.clientWidth + 1 };
    });
    check(box.ok && box.w, concept + `: phrase ${n} fits its object at 320px`);
  }
  await fits(page, concept + ' 320');
  for (const width of [375, 768, 1024, 1440]) { await page.setViewportSize({ width, height: 900 }); await fits(page, concept + ' ' + width); }
  // Empty saved deck does not crash (lift keeps favourites on its panel instead).
  if (concept !== 'lift') {
    await page.evaluate(() => localStorage.setItem('fake-fluent-exploration-favourites-v1', '[]'));
    await page.reload();
    await page.getByRole('button', { name: /only/ }).click();
    check(await page.getByRole('heading', { level: 2, name: /empty|No circled/ }).count() === 1, concept + ': empty favourites state');
  }
  check(errors.length === 0, concept + ': no page errors ' + errors.join(' | '));
  await context.close();

  if (shots) {
    const mobile = await open(concept, { width: 390, height: 844 });
    await snap(mobile.page, concept + '-mobile');
    await mobile.page.getByRole('button', { name: c.reveal }).first().click();
    await mobile.page.waitForTimeout(200);
    await mobile.page.screenshot({ path: join(dir, 'previews', concept + '-revealed-mobile.png') });
    await mobile.context.close();
    const desk = await open(concept, { motion: 'no-preference' });
    await desk.page.getByRole('button', { name: c.reveal }).first().click();
    await desk.page.waitForTimeout(1500);
    await desk.page.screenshot({ path: join(dir, 'previews', concept + '-revealed-desktop.png') });
    await desk.context.close();
  }
}

// Comparison page
{
  const { page, context, errors } = await open('');
  check(await page.locator('iframe').count() === 6, 'comparison: six previews');
  check(await page.getByRole('link', { name: /^Open / }).count() === 3, 'comparison: three open links');
  await fits(page, 'comparison 1440');
  await page.setViewportSize({ width: 320, height: 800 });
  await fits(page, 'comparison 320');
  if (shots) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('iframe').evaluateAll(fs => fs.forEach(f => { f.loading = 'eager'; }));
    await page.waitForTimeout(4000);
    await page.screenshot({ path: join(dir, 'previews', 'comparison-desktop.png'), fullPage: true });
  }
  check(errors.length === 0, 'comparison: no page errors');
  await context.close();
}
await browser.close();
console.log(`${count} assertions passed`);
