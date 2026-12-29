#!/usr/bin/env node
// Visual comparison of the running public pages against the redesign references
// (visual/references, produced by render-references.mjs).
//
// "pixel" pages: full-page screenshot compared pixel by pixel; fails above THRESHOLD.
// "layout" pages: real content differs from the mockup, so only the header band, the footer
//   band and the page height are compared.
//
// Usage: BASE_URL=http://localhost:3000 node scripts/visual/compare.mjs [page ...]
// Env: THRESHOLD (share of differing pixels beyond ALLOW_ROWS, default 0.01), ALLOW_ROWS (default 0), WIDTHS, THEMES.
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
const THRESHOLD = Number(process.env.THRESHOLD || 0.01);
const WIDTHS = process.env.WIDTHS ? process.env.WIDTHS.split(',').map(Number) : ALL_WIDTHS;
const THEMES = process.env.THEMES ? process.env.THEMES.split(',') : ALL_THEMES;
const CHANNEL_TOLERANCE = 40; // per-pixel sum of channel deltas below this counts as equal (antialiasing)
const BAND = { header: 90, footer: 260 };
// Agreed departures from the design (such as the unpublished terms) are removed from the
// references themselves (pages.mjs "omit"), so no rows are allowed for by default.
const ALLOW_ROWS = Number(process.env.ALLOW_ROWS || 0);

async function raw(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

function rowBad(a, b, ya, yb, diff) {
  let bad = 0;
  const w = Math.min(a.width, b.width);
  for (let x = 0; x < w; x++) {
    const ia = (ya * a.width + x) * 3;
    const ib = (yb * b.width + x) * 3;
    const d = Math.abs(a.data[ia] - b.data[ib]) + Math.abs(a.data[ia + 1] - b.data[ib + 1]) + Math.abs(a.data[ia + 2] - b.data[ib + 2]);
    if (d > CHANNEL_TOLERANCE) {
      bad++;
      if (diff) {
        diff[ia] = 230;
        diff[ia + 1] = 30;
        diff[ia + 2] = 30;
      }
    }
  }
  return bad;
}

// Compares rows [fromA, fromA+rows) of a against [fromB, fromB+rows) of b.
function diffRegion(a, b, fromA, fromB, rows, diff) {
  let bad = 0;
  for (let y = 0; y < rows; y++) bad += rowBad(a, b, fromA + y, fromB + y, diff);
  return bad;
}

// Row signature: channels quantized so tiny antialiasing changes still hash alike.
function rowHashes(img) {
  const out = new Array(img.height);
  for (let y = 0; y < img.height; y++) {
    let h = 2166136261;
    const start = y * img.width * 3;
    for (let i = start; i < start + img.width * 3; i++) {
      h ^= img.data[i] >> 5;
      h = Math.imul(h, 16777619);
    }
    out[y] = h >>> 0;
  }
  return out;
}

// Myers diff over row hashes. Returns the edit script as runs of 'eq', 'del' (ref only) and
// 'ins' (actual only), or null when the pages are too different to align.
function myers(a, b, maxD = 3000) {
  const n = a.length;
  const m = b.length;
  const max = n + m;
  const trace = [];
  let v = new Int32Array(2 * max + 2);
  const off = max + 1;
  for (let d = 0; d <= Math.min(max, maxD); d++) {
    trace.push(v.slice(off - d - 1, off + d + 2));
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && v[off + k - 1] < v[off + k + 1]) ? v[off + k + 1] : v[off + k - 1] + 1;
      let y = x - k;
      while (x < n && y < m && a[x] === b[y]) {
        x++;
        y++;
      }
      v[off + k] = x;
      if (x >= n && y >= m) return backtrack(trace, a.length, b.length, d);
    }
  }
  return null;
}

function backtrack(trace, n, m, dEnd) {
  const ops = [];
  let x = n;
  let y = m;
  for (let d = dEnd; d > 0; d--) {
    const vs = trace[d];
    const get = k => vs[k + d + 1];
    const k = x - y;
    const prevK = k === -d || (k !== d && get(k - 1) < get(k + 1)) ? k + 1 : k - 1;
    const prevX = get(prevK);
    const prevY = prevX - prevK;
    while (x > prevX && y > prevY) {
      ops.push(['eq', x - 1, y - 1]);
      x--;
      y--;
    }
    if (x === prevX) ops.push(['ins', null, y - 1]);
    else ops.push(['del', x - 1, null]);
    x = prevX;
    y = prevY;
  }
  while (x > 0 && y > 0) {
    ops.push(['eq', x - 1, y - 1]);
    x--;
    y--;
  }
  return ops.reverse();
}

// Shift-tolerant comparison. Rows are aligned with a diff, so an intended change (a removed
// link) costs only its own height instead of shifting everything below it. Aligned rows, and
// removed rows paired with inserted ones, are compared pixel by pixel; unpaired rows count as
// fully different.
// With subset: true (a footer band), only rows of `act` must be found in `ref`; extra reference
// rows, such as page content above the band or a link we leave out, are not counted.
function diffAligned(act, ref, diff, { subset = false } = {}) {
  const w = Math.min(act.width, ref.width);
  const ops = myers(rowHashes(ref), rowHashes(act));
  if (!ops) return diffRegion(act, ref, 0, 0, Math.min(act.height, ref.height), diff) + Math.abs(act.height - ref.height) * w;
  let bad = 0;
  for (let i = 0; i < ops.length; ) {
    if (ops[i][0] === 'eq') {
      bad += rowBad(act, ref, ops[i][2], ops[i][1], diff);
      i++;
      continue;
    }
    const dels = [];
    const ins = [];
    while (i < ops.length && ops[i][0] !== 'eq') {
      if (ops[i][0] === 'del') dels.push(ops[i][1]);
      else ins.push(ops[i][2]);
      i++;
    }
    if (subset) {
      // A row can miss its exact hash on antialiasing alone; score it against the best nearby
      // reference row instead of counting it as missing.
      for (const y of ins) bad += dels.length ? Math.min(...dels.map(r => rowBad(act, ref, y, r))) : w;
      continue;
    }
    const pairs = Math.min(dels.length, ins.length);
    for (let k = 0; k < pairs; k++) bad += rowBad(act, ref, ins[k], dels[k], diff);
    bad += (dels.length - pairs + ins.length - pairs) * w;
    if (diff) for (const y of ins.slice(pairs)) for (let x = 0; x < act.width; x++) diff.fill(0, (y * act.width + x) * 3 + 1, (y * act.width + x) * 3 + 3), (diff[(y * act.width + x) * 3] = 230);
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
          const measure = async () => {
            await capture(browser, p.route, theme, width, actualFile);
            const [act, ref] = await Promise.all([raw(actualFile), raw(refFile)]);
            if (p.mode === 'pixel') {
              const diff = Buffer.from(act.data).map(v => Math.round(v * 0.35 + 165));
              const bad = diffAligned(act, ref, diff);
              await sharp(diff, { raw: { width: act.width, height: act.height, channels: 3 } }).png().toFile(path.join(OUT, `${key}.diff.png`));
              const area = Math.max(act.height, ref.height) * width;
              return { share: Math.max(0, bad - ALLOW_ROWS * width) / area, note: `height ${act.height} vs ${ref.height}, raw ${((bad / area) * 100).toFixed(2)}%` };
            }
            // Frame only: the header band, and the footer band aligned like pixel pages so the
            // left-out Terms link doesn't fail it.
            const band = (img, from, rows) => ({ width: img.width, height: rows, data: img.data.subarray(from * img.width * 3, (from + rows) * img.width * 3) });
            const hr = Math.min(BAND.header, act.height, ref.height);
            const head = diffRegion(act, ref, 0, 0, hr);
            const fa = Math.min(BAND.footer, act.height);
            const fb = Math.min(BAND.footer + 60, ref.height);
            const foot = diffAligned(band(act, act.height - fa, fa), band(ref, ref.height - fb, fb), null, { subset: true });
            return { share: (head + foot) / ((hr + fa) * width), note: `frame only; height ${act.height} vs ${ref.height}` };
          };
          // A dev server can serve a page mid-compile or mid-hydration; a real difference fails twice.
          let { share, note } = await measure();
          if (share > THRESHOLD) {
            ({ share, note } = await measure());
            note += ', recaptured';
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
