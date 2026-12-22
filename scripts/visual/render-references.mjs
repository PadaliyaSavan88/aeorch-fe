#!/usr/bin/env node
// Renders the redesign mockups (.dc.html files from the design canvas) into reference
// screenshots for the visual comparison. The mockups themselves stay out of the repo: they
// carry the design tool's runtime, which must not ship. Download them from the canvas
// (project/*.dc.html) into a folder and point MOCKUPS_DIR at it.
//
// This is a minimal stand-in for the design tool's runtime: it runs each mockup's component
// script, then expands <sc-if>, <sc-for> and {{ }} slots, with the theme set by the `dark`
// prop and all menus closed.
//
// Usage: MOCKUPS_DIR=/path/to/project node scripts/visual/render-references.mjs [Page ...]
// Output: visual/references/<page>-<theme>-<width>.png

import puppeteer from 'puppeteer';
import { mkdir, readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { PAGES, WIDTHS, THEMES } from './pages.mjs';

const MOCKUPS_DIR = process.env.MOCKUPS_DIR;
if (!MOCKUPS_DIR) {
  console.error('Set MOCKUPS_DIR to the folder holding the canvas .dc.html files.');
  process.exit(1);
}
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = path.join(ROOT, 'visual/references');
const LOGO = path.join(ROOT, 'public/logo');

const UNITLESS = new Set(['opacity', 'zIndex', 'fontWeight', 'lineHeight', 'flex', 'flexGrow', 'flexShrink', 'order']);
const styleString = obj =>
  Object.entries(obj)
    .map(([k, v]) => `${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${typeof v === 'number' && !UNITLESS.has(k) ? v + 'px' : v}`)
    .join('; ');
const escape = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function lookup(expr, scopes) {
  const e = expr.trim();
  if (e === 'true') return true;
  if (e === 'false') return false;
  const [head, ...rest] = e.split('.');
  for (let i = scopes.length - 1; i >= 0; i--) {
    if (head in scopes[i]) return rest.reduce((v, k) => (v == null ? v : v[k]), scopes[i][head]);
  }
  return undefined;
}

// Find the matching close tag for the block that opens at `start`, counting nesting.
function blockEnd(html, tag, from) {
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
  re.lastIndex = from;
  let depth = 1;
  let m;
  while ((m = re.exec(html))) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return { innerEnd: m.index, end: m.index + m[0].length };
  }
  throw new Error(`unclosed <${tag}>`);
}

function expand(html, scopes) {
  let out = '';
  let i = 0;
  const open = /<sc-(if|for)\b([^>]*)>/g;
  let m;
  while ((m = open.exec(html))) {
    out += html.slice(i, m.index);
    const tag = `sc-${m[1]}`;
    const { innerEnd, end } = blockEnd(html, tag, open.lastIndex);
    const inner = html.slice(open.lastIndex, innerEnd);
    const attr = name => (m[2].match(new RegExp(`${name}="\\{\\{([^}]+)\\}\\}"`)) || m[2].match(new RegExp(`${name}="([^"]*)"`)) || [])[1];
    if (m[1] === 'if') {
      if (lookup(attr('value'), scopes)) out += expand(inner, scopes);
    } else {
      const list = lookup(attr('list'), scopes) || [];
      const as = attr('as');
      for (const item of list) out += expand(inner, [...scopes, { [as]: item }]);
    }
    i = end;
    open.lastIndex = end;
  }
  out += html.slice(i);
  // Attribute slots: drop handlers, turn style objects into CSS, stringify the rest.
  out = out.replace(/\s([\w:-]+)="\{\{([^}]+)\}\}"/g, (_, name, expr) => {
    const v = lookup(expr, scopes);
    if (typeof v === 'function' || v === undefined || v === null) return '';
    if (typeof v === 'object') return ` ${name}="${escape(styleString(v))}"`;
    return ` ${name}="${escape(v)}"`;
  });
  return out.replace(/\{\{([^}]+)\}\}/g, (_, expr) => {
    const v = lookup(expr, scopes);
    return v == null || typeof v === 'function' ? '' : escape(v);
  });
}

function component(html, props) {
  const code = (html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/) || [])[1];
  if (!code) return {};
  const DCLogic = class {
    constructor() {
      this.props = {};
      this.state = {};
    }
    setState() {}
  };
  const Component = new Function('DCLogic', `${code}\nreturn Component;`)(DCLogic);
  const c = new Component();
  c.props = props;
  return c.renderVals();
}

async function renderPage(file, dark, omit = []) {
  const html = await readFile(path.join(MOCKUPS_DIR, file), 'utf8');
  const helmet = (html.match(/<helmet>([\s\S]*?)<\/helmet>/) || [])[1] || '';
  const body = (html.match(/<x-dc>([\s\S]*?)<\/x-dc>/) || [])[1].replace(/<helmet>[\s\S]*?<\/helmet>/, '');
  const vals = component(html, { dark });
  let rendered = expand(body, [vals]);
  // Vebitix wordmark images live in the canvas's blob store; use the same files from public/logo.
  rendered = rendered
    .replace(/<img class="vl" src="\/_blob\/[^"]+"/g, `<img class="vl" src="file://${LOGO}/vebitix-wordmark.svg"`)
    .replace(/<img class="vd" src="\/_blob\/[^"]+"/g, `<img class="vd" src="file://${LOGO}/vebitix-wordmark-reversed.svg"`);
  // Agreed departures from the design (pages.mjs "omit"), so the reference shows what should ship.
  for (const text of omit) {
    if (!rendered.includes(text)) throw new Error(`${file}: omit text not found: ${text}`);
    rendered = rendered.replace(text, '');
  }
  if (/<sc-|\{\{|<dc-import/.test(rendered)) throw new Error(`${file}: unexpanded template left`);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">${helmet}<style>body>div{min-height:100vh}</style></head><body>${rendered}</body></html>`;
}

async function main() {
  const only = process.argv.slice(2);
  await mkdir(OUT, { recursive: true });
  const tmp = await mkdtemp(path.join(tmpdir(), 'aeorch-refs-'));
  const browser = await puppeteer.launch({ headless: true, protocolTimeout: 120000 });
  try {
    for (const p of PAGES.filter(p => !only.length || only.includes(p.name))) {
      for (const theme of THEMES) {
        const file = path.join(tmp, `${p.name}-${theme}.html`);
        await writeFile(file, await renderPage(p.mockup, theme === 'dark', p.omit));
        for (const width of WIDTHS) {
          const page = await browser.newPage();
          await page.setViewport({ width, height: 900 });
          await page.goto(`file://${file}`, { waitUntil: 'networkidle0' });
          await page.evaluate(() => document.fonts.ready);
          const out = path.join(OUT, `${p.name}-${theme}-${width}.png`);
          await page.screenshot({ path: out, fullPage: true });
          await page.close();
          console.log(`wrote ${path.relative(ROOT, out)}`);
        }
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
