#!/usr/bin/env node
// Visual comparison of the running public pages against the redesign references
// (visual/references, produced by render-references.mjs).
//
// "pixel" pages: full-page screenshot compared pixel by pixel; fails above THRESHOLD.
// "layout" pages: real content differs from the mockup, so only the header band, the footer
//   band and the page height are compared.
//
// Usage: BASE_URL=http://localhost:3000 node scripts/visual/compare.mjs [page ...]
// Env: THRESHOLD (share of differing pixels, default 0.02), WIDTHS, THEMES.
// Output: e2e-results/visual/<page>-<theme>-<width>.{actual,diff}.png and a summary.

import puppeteer from 'puppeteer';
import sharp from 'sharp';
import { mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { PAGES, WIDTHS as ALL_WIDTHS, THEMES as ALL_THEMES } from './pages.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const REF = path.join(ROOT, 'visual/references');
const OUT = path.join(ROOT, 'e2e-results/visual');
const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const THRESHOLD = Number(process.env.THRESHOLD || 0.02);
const WIDTHS = process.env.WIDTHS ? process.env.WIDTHS.split(',').map(Number) : ALL_WIDTHS;
const THEMES = process.env.THEMES ? process.env.THEMES.split(',') : ALL_THEMES;
const CHANNEL_TOLERANCE = 40; // per-pixel sum of channel deltas below this counts as equal (antialiasing)
const BAND = { header: 90, footer: 260 };

async function raw(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

// Compares rows [fromA, fromA+rows) of a against [fromB, fromB+rows) of b.
function diffRegion(a, b, fromA, fromB, rows, diff) {
  let bad = 0;
  const w = Math.min(a.width, b.width);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < w; x++) {
      const ia = ((fromA + y) * a.width + x) * 3;
      const ib = ((fromB + y) * b.width + x) * 3;
      const d = Math.abs(a.data[ia] - b.data[ib]) + Math.abs(a.data[ia + 1] - b.data[ib + 1]) + Math.abs(a.data[ia + 2] - b.data[ib + 2]);
      if (d > CHANNEL_TOLERANCE) {
        bad++;
        if (diff) {
          const id = ((fromA + y) * a.width + x) * 3;
          diff[id] = 230;
          diff[id + 1] = 30;
          diff[id + 2] = 30;
        }
      }
    }
  }
  return bad;
}

async function capture(browser, route, theme, width, file) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 900 });
  await page.evaluateOnNewDocument(t => {
    try {
      localStorage.setItem('aeorch-theme', t);
      sessionStorage.setItem('aeorch-highlight-wipe', '1');
    } catch {}
  }, theme);
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(BASE_URL + route, { waitUntil: 'networkidle0', timeout: 90000 });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' });
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: file, fullPage: true });
  await page.close();
}

async function main() {
  const only = process.argv.slice(2);
  await mkdir(OUT, { recursive: true });
  const browser = await puppeteer.launch({ headless: true, protocolTimeout: 120000 });
  const results = [];
  try {
    for (const p of PAGES.filter(p => !only.length || only.includes(p.name))) {
      for (const theme of THEMES) {
        for (const width of WIDTHS) {
          const key = `${p.name}-${theme}-${width}`;
          const refFile = path.join(REF, `${key}.png`);
          try {
            await access(refFile);
          } catch {
            results.push({ key, ok: false, note: 'no reference' });
            continue;
          }
          const actualFile = path.join(OUT, `${key}.actual.png`);
          await capture(browser, p.route, theme, width, actualFile);
          const [act, ref] = await Promise.all([raw(actualFile), raw(refFile)]);
          const heightDelta = act.height - ref.height;
          let share;
          let note;
          if (p.mode === 'pixel') {
            const diff = Buffer.from(act.data).map(v => Math.round(v * 0.35 + 165));
            const rows = Math.min(act.height, ref.height);
            const bad = diffRegion(act, ref, 0, 0, rows, diff) + Math.abs(heightDelta) * width;
            share = bad / (Math.max(act.height, ref.height) * width);
            await sharp(diff, { raw: { width: act.width, height: act.height, channels: 3 } }).png().toFile(path.join(OUT, `${key}.diff.png`));
            note = `height ${act.height} vs ${ref.height}`;
          } else {
            const head = diffRegion(act, ref, 0, 0, Math.min(BAND.header, act.height, ref.height));
            const fr = Math.min(BAND.footer, act.height, ref.height);
            const foot = diffRegion(act, ref, act.height - fr, ref.height - fr, fr);
            share = (head + foot) / ((BAND.header + fr) * width);
            note = `frame only; height ${act.height} vs ${ref.height}`;
          }
          const ok = share <= THRESHOLD;
          results.push({ key, ok, share, note });
          console.log(`${ok ? 'PASS' : 'FAIL'}  ${key.padEnd(26)} ${(share * 100).toFixed(2)}% differs  (${note})`);
        }
      }
    }
  } finally {
    await browser.close();
  }
  const failed = results.filter(r => !r.ok);
  for (const r of failed.filter(r => r.note === 'no reference')) console.log(`FAIL  ${r.key}: no reference`);
  console.log(`\n${results.length - failed.length}/${results.length} passed (threshold ${(THRESHOLD * 100).toFixed(1)}%). Output in ${path.relative(ROOT, OUT)}/`);
  process.exit(failed.length ? 1 : 0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
