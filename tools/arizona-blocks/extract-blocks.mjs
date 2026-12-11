// Extracts sections from a live page with exactly the CSS rules that style them, scoped under
// a wrapper class so they cannot leak into the host page. Images are downloaded locally.
// usage: node extract-blocks.mjs <url> <outDir> <assetPrefix> <selector>...
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const [URL_, OUT, PREFIX, ...SELS] = process.argv.slice(2);
const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const SCOPE = 'az-ref';
const b = await chromium.launch({ executablePath: EXE });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.route(/googletagmanager|google-analytics|recaptcha|cookieyes|facebook|clarity/, r => r.abort());
const page = await ctx.newPage();
await page.goto(URL_, { waitUntil: 'load', timeout: 90000 });
for (let y = 0; y < 12000; y += 600) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(150); }
await page.waitForTimeout(1500);

const res = await page.evaluate(({ SELS, SCOPE }) => {
  const secs = SELS.map(s => document.querySelector(s));
  if (secs.some(s => !s)) throw new Error('selector not found');
  const inside = secs.flatMap(s => [s, ...s.querySelectorAll('*')]);
  const strip = sel => sel.replace(/::?(before|after|placeholder|marker|selection|hover|focus-visible|focus-within|focus|active|visited|first-letter|first-line)\b(\([^)]*\))?/g, '').trim() || '*';
  const matchesSome = sel => { try { const s = strip(sel); return inside.some(e => e.matches(s)); } catch { return false; } };
  const scopeSel = sel => {
    let s = sel.trim().replace(/^(html|:root)\b[^ ]*\s*/, '').replace(/^body\b[^ >+~]*\s*(>\s*)?/, '');
    return s ? `.${SCOPE} ${s}` : `.${SCOPE}`;
  };
  const urls = new Set();
  const fix = (cssText, base) => cssText.replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => { if (u.startsWith('data:')) return m; const a = new URL(u, base).href; urls.add(a); return `url("${a}")`; });
  const walk = (rules, base) => {
    let out = '';
    for (const r of rules) {
      if (r instanceof CSSStyleRule) {
        const keep = r.selectorText.split(/,(?![^(]*\))/).filter(matchesSome);
        if (keep.length) out += `${keep.map(scopeSel).join(', ')} { ${fix(r.style.cssText, base)} }\n`;
      } else if (r instanceof CSSMediaRule) {
        const inner = walk(r.cssRules, base);
        if (inner) out += `@media ${r.conditionText} {\n${inner}}\n`;
      } else if (r instanceof CSSSupportsRule) {
        const inner = walk(r.cssRules, base);
        if (inner) out += `@supports ${r.conditionText} {\n${inner}}\n`;
      }
    }
    return out;
  };
  let css = '';
  for (const sh of document.styleSheets) { try { css += walk(sh.cssRules, sh.href || location.href); } catch {} }
  // Inline style attributes and <img>/<source>/<a> URLs.
  const clones = secs.map(s => {
    const c = s.cloneNode(true);
    c.querySelectorAll('script, noscript').forEach(e => e.remove());
    [c, ...c.querySelectorAll('*')].forEach(e => {
      for (const a of ['src', 'data-src', 'poster']) if (e.getAttribute(a) && !/^data:/.test(e.getAttribute(a)) && e.tagName !== 'IFRAME') { const u = new URL(e.getAttribute(a), location.href).href; urls.add(u); e.setAttribute(a, u); }
      if (e.tagName === 'IMG' && e.currentSrc) { urls.add(e.currentSrc); }
      ['srcset', 'data-srcset', 'sizes', 'loading', 'decoding'].forEach(a => e.removeAttribute(a));
      if (e.tagName === 'A' && e.getAttribute('href') && !/^(#|mailto:|tel:)/.test(e.getAttribute('href'))) e.setAttribute('href', new URL(e.getAttribute('href'), location.href).href);
      if (e.getAttribute('style')) e.setAttribute('style', fix(e.getAttribute('style'), location.href));
    });
    return c.outerHTML;
  });
  // Ancestor chain, so ancestor-qualified selectors still match inside the wrapper.
  let open = '', close = '';
  for (let e = secs[0].parentElement; e && e !== document.body; e = e.parentElement) {
    const attrs = [e.id && `id="${e.id}"`, e.className && `class="${e.className}"`].filter(Boolean).join(' ');
    open = `<${e.tagName.toLowerCase()} ${attrs}>` + open; close += `</${e.tagName.toLowerCase()}>`;
  }
  const bs = getComputedStyle(document.body);
  // line-height stays unitless (as the site sets it) so headings inherit a ratio, not 24px.
  const lh = bs.lineHeight === 'normal' ? 'normal' : +(parseFloat(bs.lineHeight) / parseFloat(bs.fontSize)).toFixed(3);
  const inherit = ['font-family', 'font-size', 'font-weight', 'color', 'letter-spacing', '-webkit-font-smoothing'].map(p => `${p}: ${bs.getPropertyValue(p)};`).join(' ') + ` line-height: ${lh};`;
  // Body classes as a wrapper, for rules qualified by them (e.g. .page-id-697 .service-section).
  return { html: `<div class="${document.body.className}">` + open + clones.join('\n') + close + '</div>', css, urls: [...urls], inherit, bodyClass: document.body.className };
}, { SELS, SCOPE });

fs.mkdirSync(path.join(OUT, 'img'), { recursive: true });
const local = {};
for (const u of res.urls) {
  if (!/^https?:/.test(u) || /google\.com\/maps/.test(u)) continue;
  const r = await ctx.request.get(u);
  if (!r.ok()) { console.warn('skip', r.status(), u); continue; }
  const name = decodeURIComponent(new URL(u).pathname.split('/').pop()).replace(/[^\w.-]/g, '-');
  fs.writeFileSync(path.join(OUT, 'img', name), await r.body());
  local[u] = `${PREFIX}/img/${name}`;
}
const sub = t => { for (const [u, l] of Object.entries(local)) t = t.split(u).join(l); return t; };
// Neutralise the host page's own element styles inside the wrapper; extracted rules win on specificity.
const reset = `.${SCOPE} { ${res.inherit} text-align: left; }\n.${SCOPE} *, .${SCOPE} *::before, .${SCOPE} *::after { all: revert; }\n`;
fs.writeFileSync(path.join(OUT, 'az-ref.css'), `/* Extracted from ${URL_} (${SELS.join(', ')}). */\n` + reset + sub(res.css));
fs.writeFileSync(path.join(OUT, 'az-ref.html'), `<div class="${SCOPE}">${sub(res.html)}</div>`);
console.log('css', (res.css.length / 1024).toFixed(1) + 'KB', 'images', Object.keys(local).length, 'body class', res.bodyClass.slice(0, 80));
await page.screenshot({ path: path.join(OUT, '_live-desktop.png'), fullPage: true });
const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await m.route(/googletagmanager|google-analytics|recaptcha|cookieyes|facebook|clarity/, r => r.abort());
const mp = await m.newPage(); await mp.goto(URL_, { waitUntil: 'load', timeout: 90000 });
for (let y = 0; y < 20000; y += 600) { await mp.evaluate(y => scrollTo(0, y), y); await mp.waitForTimeout(120); }
await mp.waitForTimeout(1500);
const boxes = await mp.evaluate(S => S.map(s => { const r = document.querySelector(s).getBoundingClientRect(); return [Math.round(r.y + scrollY), Math.round(r.height)]; }), SELS);
await mp.screenshot({ path: path.join(OUT, '_live-mobile.png'), fullPage: true });
const dboxes = await page.evaluate(S => S.map(s => { const r = document.querySelector(s).getBoundingClientRect(); return [Math.round(r.y + scrollY), Math.round(r.height)]; }), SELS);
fs.writeFileSync(path.join(OUT, '_boxes.json'), JSON.stringify({ desktop: dboxes, mobile: boxes }));
console.log('boxes', JSON.stringify({ desktop: dboxes, mobile: boxes }));
await b.close();
