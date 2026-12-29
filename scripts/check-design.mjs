#!/usr/bin/env node
// Design guard for the highlighter redesign (see docs/specs/redesign-foundations-and-shared-pieces.md).
// Loads every route at desktop and phone widths, in light and dark, and checks what a visitor sees:
//   - the theme is applied before the body exists (no flash of the wrong theme)
//   - no computed style uses the retired greens or Inter
//   - text contrast is at least 4.5:1 (3:1 for large text)
//   - keyboard focus is visible
//   - no design-mockup runtime leaks into the served HTML
//   - no console errors
//   - the /dev/ui gallery returns 404 (set DEV_SERVER=1 when checking `next dev`, where it exists)
// Screenshots land in e2e-results/design/ (gitignored).
//
// Usage: BASE_URL=http://localhost:3000 node scripts/check-design.mjs
// Optional: ROUTES=/,/pricing to limit routes; ACCESS_TOKEN and REFRESH_TOKEN to view app pages
// signed in. Needs only the frontend running; app pages without tokens show their signed-out state.

import puppeteer from 'puppeteer';
import { mkdir } from 'node:fs/promises';

const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = 'e2e-results/design';

const ALL_ROUTES = [
  '/', '/features', '/pricing', '/free-tool', '/free-scan', '/blog', '/blog/explaining-aeo-geo-scores-to-clients',
  '/about', '/contact', '/privacy', '/login', '/signup', '/scan',
  '/dashboard', '/agency', '/agency/competitors', '/agency/export', '/agency/settings', '/agency/billing',
  '/onboarding', '/admin',
];
const ROUTES = process.env.ROUTES ? process.env.ROUTES.split(',') : ALL_ROUTES;
const THEMES = ['light', 'dark'];
const WIDTHS = [1280, 390];

const RETIRED_COLORS = ['rgb(60, 208, 112)', 'rgb(42, 71, 54)']; // #3CD070, #2A4736
const MOCKUP_MARKERS = ['<x-dc', '<sc-if', '<sc-for', 'support.js', 'dc-import'];

const failures = [];
const fail = (where, msg) => failures.push(`${where}: ${msg}`);

// Runs in the page. Returns style findings for the current view.
function inspectPage(retired) {
  const parse = c => {
    if (!c) return null;
    let m = c.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    m = c.match(/color\(srgb ([^)]+)\)/);
    if (m) {
      const p = m[1].split(/[ /]+/).filter(Boolean).map(Number);
      return { r: p[0] * 255, g: p[1] * 255, b: p[2] * 255, a: p.length > 3 ? p[3] : 1 };
    }
    return null;
  };
  const over = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a),
    a: 1,
  });
  const lum = ({ r, g, b }) => {
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const bgOf = el => {
    const stack = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const ns = getComputedStyle(n);
      // A marker drawn as a gradient (the highlight) counts as a solid fill behind the text.
      const fromImage = (ns.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(parse).find(x => x && x.a >= 1);
      const c = fromImage || parse(ns.backgroundColor);
      if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; }
    }
    let bg = parse(getComputedStyle(document.documentElement).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
    if (bg.a < 1) bg = over(bg, { r: 255, g: 255, b: 255, a: 1 });
    for (let i = stack.length - 1; i >= 0; i--) bg = over(stack[i], bg);
    return bg;
  };
  const visible = el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.1;
  };
  const label = el => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''} "${(el.textContent || '').trim().slice(0, 40)}"`;

  const retiredHits = [];
  const interHits = [];
  const contrastHits = [];
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    for (const prop of ['color', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'outlineColor', 'fill', 'stroke']) {
      if (retired.some(r => (s[prop] || '').startsWith(r.slice(0, -1)))) retiredHits.push(`${label(el)} ${prop}=${s[prop]}`);
    }
    if (/inter/i.test(s.fontFamily)) interHits.push(label(el));
    const ownText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!ownText || !visible(el) || el.closest('[aria-hidden="true"]')) continue;
    const fg = parse(s.color);
    if (!fg) continue;
    const bg = bgOf(el);
    const c = ratio(fg.a < 1 ? over(fg, bg) : fg, bg);
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
    if (c < (large ? 3 : 4.5)) contrastHits.push(`${label(el)} ${c.toFixed(2)}:1`);
  }
  return { retiredHits, interHits, contrastHits, themeAtBody: window.__themeAtBody ?? null };
}

async function checkFocus(page) {
  const misses = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const r = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      const ring = (s.boxShadow && s.boxShadow !== 'none') || (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0);
      return ring ? null : `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`;
    });
    if (r) misses.push(r);
  }
  return [...new Set(misses)];
}

async function main() {
  await mkdir(OUT, { recursive: true });
  if (!process.env.DEV_SERVER) {
    const res = await fetch(BASE_URL + '/dev/ui');
    if (res.status !== 404) fail('/dev/ui', `expected 404 outside development, got ${res.status}`);
  }

  const browser = await puppeteer.launch({ headless: true, protocolTimeout: 120000 });
  try {
    for (const route of ROUTES) {
      const html = await (await fetch(BASE_URL + route)).text();
      for (const m of MOCKUP_MARKERS) if (html.includes(m)) fail(route, `mockup runtime marker "${m}" in served HTML`);

      for (const theme of THEMES) {
        for (const width of WIDTHS) {
          const where = `${route} [${theme} ${width}]`;
          const page = await browser.newPage();
          const errors = [];
          page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
          page.on('pageerror', err => errors.push(String(err)));
          await page.setViewport({ width, height: 900 });
          await page.evaluateOnNewDocument((t, access, refresh) => {
            localStorage.setItem('aeorch-theme', t);
            if (access) localStorage.setItem('accessToken', access);
            if (refresh) localStorage.setItem('refreshToken', refresh);
            new MutationObserver((_, obs) => {
              if (document.body) { window.__themeAtBody = document.documentElement.getAttribute('data-theme'); obs.disconnect(); }
            }).observe(document, { childList: true, subtree: true });
          }, theme, process.env.ACCESS_TOKEN || '', process.env.REFRESH_TOKEN || '');
          await page.goto(BASE_URL + route, { waitUntil: 'networkidle2', timeout: 30000 });

          const r = await page.evaluate(inspectPage, RETIRED_COLORS);
          if (r.themeAtBody !== theme) fail(where, `theme at first body was "${r.themeAtBody}", expected "${theme}"`);
          if (r.retiredHits.length) fail(where, `retired green in ${r.retiredHits.length} element(s), e.g. ${r.retiredHits.slice(0, 3).join('; ')}`);
          if (r.interHits.length) fail(where, `Inter in ${r.interHits.length} element(s), e.g. ${r.interHits.slice(0, 3).join('; ')}`);
          if (r.contrastHits.length) fail(where, `low contrast in ${r.contrastHits.length} element(s), e.g. ${r.contrastHits.slice(0, 4).join('; ')}`);
          const focus = await checkFocus(page);
          if (focus.length) fail(where, `no visible focus on ${focus.slice(0, 4).join('; ')}`);
          const realErrors = errors.filter(e => !/Failed to load resource|ERR_CONNECTION_REFUSED|Network Error|status of 401/.test(e));
          if (realErrors.length) fail(where, `console errors: ${realErrors.slice(0, 2).join(' | ')}`);

          const file = `${OUT}/${route === '/' ? 'home' : route.slice(1).replace(/\//g, '_')}-${theme}-${width}.png`;
          try {
            await page.screenshot({ path: file, fullPage: true });
          } catch (err) {
            console.warn(`  screenshot skipped for ${where}: ${err.message.split('\n')[0]}`);
          }
          await page.close();
        }
      }
      console.log(`checked ${route}`);
    }
  } finally {
    await browser.close();
  }

  if (failures.length) {
    console.error(`\n${failures.length} problem(s):`);
    for (const f of failures) console.error(`  - ${f}`);
    process.exit(1);
  }
  console.log('\nDesign check passed.');
}

main().catch(err => { console.error(err); process.exit(1); });
