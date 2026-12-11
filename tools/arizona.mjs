/**
 * Post-build, after tools/visit-az.mjs: turns the copy into an Arizona Grinding page.
 *  1. Hero slide 06 (Visit Us, Burbank) is removed; counters read "/ 05".
 *  2. About headline: "L.A. Grinding is a premier source…" -> "Arizona Grinding is…".
 *  3. Shop by Category: the L.A. Grinding Catalog card shows the black Arizona Grinding logo.
 *  4. About badge (gear icon kept): "Over 120 years of experience" -> Phoenix text.
 *  5. "3 Locations" section -> the two blocks of lagrinding.com/arizona-grinding/
 *     (tools/az-ref.html + assets/css/az-ref.css, scoped under .az-ref).
 *  6. Footer logo -> white Arizona Grinding logo (2x file shown at the same 178px width).
 *  7. Visible "L.A. Grinding" texts -> "Arizona Grinding" (customer reviews and the Arizona blocks keep theirs).
 *  8. Review cards -> the Arizona Grinding Google reviews in tools/az-reviews.json, same card markup and carousel.
 *  9. OEM strip: manufacturer names as text instead of logos, as on lagrinding.com.
 * 10. Shop by OEM grid: same, name-only cards like lagrinding.com's #shop-by-oem.
 * Steps run in the order 1-4, 7, 8, 5, 6, 9, 10: the text swap runs before the verbatim Arizona blocks are inserted.
 * Every step throws if what it edits is not found exactly as expected. CHANGES.md documents each one.
 */
import { readFile, writeFile } from "node:fs/promises";

const PAGE = new URL("../dist/index.html", import.meta.url);
let html = await readFile(PAGE, "utf8");

function replaceExactly(from, to, times) {
  const n = html.split(from).length - 1;
  if (n !== times) throw new Error(`arizona: expected ${times} × "${from.slice(0, 70)}", found ${n}`);
  html = html.split(from).join(to);
}
function sectionAt(start) {
  // End of the <section> opened at `start`, counting nested sections.
  const re = /<section\b|<\/section>/g;
  re.lastIndex = start + 1;
  let depth = 1, m;
  while ((m = re.exec(html))) { depth += m[0] === "</section>" ? -1 : 1; if (!depth) return m.index + m[0].length; }
  throw new Error("arizona: unclosed section");
}

// 1. Drop slide 06 (desktop and mobile copies) and renumber.
const six = [...html.matchAll(/<section[^>]*class="r26-slide" data-r26-slide="5"[^>]*>/g)].map((m) => m.index);
if (six.length !== 2) throw new Error(`arizona: expected 2 copies of slide 06, found ${six.length}`);
for (const at of six.reverse()) html = html.slice(0, at) + html.slice(sectionAt(at));
html = html.replace(/(0[1-5] <span style="color: rgba\(255,255,255,0\.45\)">)\/ 06</g, "$1/ 05<");
html = html.replace(/>(0[1-5]) \/ 06</g, ">$1 / 05<");
html = html.replace(/\s*<button type="button" aria-label="Slide 6" data-on-click="heroDot" data-slide="5"[^>]*><\/button>/g, "");
if (/\/ 06</.test(html) || html.includes('data-slide="5"')) throw new Error("arizona: slide 06 leftovers");

// 2. About headline (desktop and mobile).
replaceExactly(">L.A. Grinding is a premier source for industry-grade professional sharpening services.</h2>",
  ">Arizona Grinding is a premier source for industry-grade professional sharpening services.</h2>", 2);

// 3. Catalog card picture: black Arizona Grinding logo on white, no crop.
replaceExactly('<img src="assets/uploads/download-1.jpg" alt="L.A. Grinding Catalog" style="display: block; width: 100%; height: 100%; object-fit: cover">',
  '<img src="assets/uploads/az-ref/arizona-grinding-logo-black.png" alt="Arizona Grinding" style="display: block; width: 100%; height: 100%; object-fit: contain; padding: 22px 28px; box-sizing: border-box; background: #ffffff">', 1);

// 4. About badges (the orange-square ones with dark text; the hero's white ones stay).
const about = [...html.matchAll(/data-screen-label="B[12] About"/g)].map((m) => m.index);
if (about.length !== 2) throw new Error("arizona: about sections not found");
for (const at of about.reverse()) {
  const start = html.lastIndexOf("<section", at), end = sectionAt(start);
  let s = html.slice(start, end);
  const badge = /(<img src="data:image\/svg\+xml,[^"]*" alt="" style="width: (\d+)px; height: \2px"><\/span>\s*<span style="[^"]*">)Over 120 years<br>of experience<\/span>/;
  const m = s.match(badge);
  if (!m) throw new Error("arizona: about badge not found");
  s = s.replace(badge, "$1Based in Phoenix, Arizona for over 25 years.</span>");
  html = html.slice(0, start) + s + html.slice(end);
}

// 7. "L.A. Grinding" -> "Arizona Grinding" in text nodes (and the <title>), before the Arizona blocks go in so their
//    verbatim copy is untouched. Customer review quotes keep the name they wrote; only the Reviews intro changes.
{
  const swap = (t) => t.replace(/L\.?\s?A\.?\s+Grinding\s*&(?:amp;)?\s*Arizona Grinding/g, "Arizona Grinding").replace(/L\.?\s?A\.?\s+Grinding/g, "Arizona Grinding");
  const inText = (chunk) => chunk.replace(/(<(script|style)\b[\s\S]*?<\/\2>)|>([^<]+)</g, (m, raw, _t, text) => raw || ">" + swap(text) + "<");
  const rv = html.indexOf('data-screen-label="Reviews"');
  if (rv < 0) throw new Error("arizona: Reviews section not found");
  const rs = html.lastIndexOf("<section", rv), re = sectionAt(rs);
  const intro = "See what customers are saying about L.A. Grinding products and services.";
  if (!html.slice(rs, re).includes(intro)) throw new Error("arizona: Reviews intro not found");
  html = inText(html.slice(0, rs)) + html.slice(rs, re).replace(intro, swap(intro)) + inText(html.slice(re));
}

// 8. Reviews: rebuild the carousel's cards from the first card's markup, one per review in az-reviews.json.
{
  const { reviews } = JSON.parse(await readFile(new URL("./az-reviews.json", import.meta.url), "utf8"));
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const starts = [...html.matchAll(/<div class="rev-card blueprint/g)].map((m) => m.index);
  if (starts.length < 2) throw new Error("arizona: review cards not found");
  const divEnd = (start) => { const re = /<div\b|<\/div>/g; re.lastIndex = start; let d = 0, m;
    while ((m = re.exec(html))) { d += m[0] === "</div>" ? -1 : 1; if (!d) return m.index + m[0].length; } throw new Error("arizona: unclosed card"); };
  const tpl = html.slice(starts[0], divEnd(starts[0]));
  const end = divEnd(starts[starts.length - 1]);
  const swaps = [
    [/(font-weight: 600">)[^<]+(<svg)/, (r) => `$1${esc(r.name)} $2`],
    [/(<p style="[^"]*">)[\s\S]*?(<\/p>)/, (r) => `$1${r.paragraphs.map(esc).join("<br><br>")}$2`],
    [/(<a href=")[^"]+(")/, (r) => `$1${r.link.href}$2`],
    [/(<img src=")[^"]+(")/, (r) => `$1${r.link.img}$2`],
    [/(-webkit-box-orient: vertical; overflow: hidden">)[^<]+(<)/, (r) => `$1${esc(r.link.label)}$2`],
  ];
  for (const [rx] of swaps) if (!rx.test(tpl)) throw new Error(`arizona: review template lacks ${rx}`);
  const cards = reviews.map((r) => swaps.reduce((c, [rx, f]) => c.replace(rx, f(r)), tpl));
  html = html.slice(0, starts[0]) + cards.join(" ") + html.slice(end);
}

// 5. "3 Locations" -> Arizona blocks.
const loc = html.indexOf('<section data-screen-label="3 Locations"');
if (loc < 0 || html.indexOf('<section data-screen-label="3 Locations"', loc + 1) > 0) throw new Error("arizona: 3 Locations section not unique");
const blocks = await readFile(new URL("./az-ref.html", import.meta.url), "utf8");
html = html.slice(0, loc) + blocks + html.slice(sectionAt(loc));
replaceExactly('<link rel="stylesheet" href="assets/css/site.css">', '<link rel="stylesheet" href="assets/css/site.css">\n<link rel="stylesheet" href="assets/css/az-ref.css">', 1);

// 6. Footer logo.
replaceExactly('<img src="https://lagrinding.com/wp-content/uploads/2022/02/ftr-logo.png" alt="L.A. Grinding" style="display: block; width: 178px; height: auto">',
  '<img src="assets/uploads/az-ref/arizona-grinding-logo-white.png" alt="Arizona Grinding" style="display: block; width: 178px; height: auto">', 1);

// 9. OEM strip: manufacturer names as text instead of logos, styled like lagrinding.com's strip
//    (desktop: 8 cells, 130px tall; phone: 2 columns, 70px tall).
{
  const TEXT = "color: rgba(255,255,255,0.85); font-family: 'Barlow Condensed', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: 0.04em; line-height: 1.1; text-align: center; text-decoration: none; text-transform: uppercase";
  let n = 0;
  html = html.replace(/<a class="r26-oem" ([^>]*?) style="([^"]*)"><img src="[^"]*" alt="([^"]+)"[^>]*><\/a>/g, (_, attrs, style, name) => {
    n++;
    const cell = style.includes("height: 64px; padding: 8px")
      ? style.replace("height: 64px; padding: 8px", "min-height: 70px; padding: 16px 12px")
      : style.replace("padding: 18px 14px", "min-height: 130px; padding: 18px 10px");
    if (cell === style) throw new Error(`arizona: unexpected OEM cell style for ${name}`);
    return `<a class="r26-oem" ${attrs} style="${cell}; ${TEXT}">${name}</a>`;
  });
  if (n !== 16) throw new Error(`arizona: expected 16 OEM cells (8 desktop + 8 phone), found ${n}`);
  replaceExactly('<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 1px !important; background: rgba(255,255,255,0.14)">',
    '<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 1px !important; background: rgba(255,255,255,0.14)">', 1);
  // The cell still turns white on hover, so the name turns dark to stay readable.
  replaceExactly("</head>", "<style>.r26-oem:hover, .r26-oem:focus-visible { color: #0b0f14 !important; }</style>\n</head>", 1);
}

// 10. Shop by OEM grid: name-only cards, no logos, styled like lagrinding.com's #shop-by-oem
//     (22px Barlow Condensed 700, centered; 100px tall on desktop, 88px below 1200px).
{
  const CARD_FROM = "padding: 20px 16px 18px; color: #1d1f20; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; min-height: 146px; justify-content: flex-start";
  const CARD_TO = "padding: 18px 14px; color: #0B2A4A; display: flex; flex-direction: column; align-items: center; text-align: center; min-height: 100px; justify-content: center";
  const NAME_FROM = "font-family: 'Barlow Condensed', sans-serif; font-weight: 600; text-transform: uppercase; font-size: 18px; line-height: 1.08; color: #0B2A4A";
  const NAME_TO = "font-family: 'Barlow Condensed', sans-serif; font-weight: 700; text-transform: uppercase; font-size: 22px; letter-spacing: 0.03em; line-height: 1.08; color: #0B2A4A; overflow-wrap: anywhere";
  let n = 0;
  html = html.replace(/(<a [^>]*class="brand-card[^"]*" style=")([^"]*)(">)\s*<span style="width: 100%; height: 56px;[^"]*">\s*<img [^>]*>\s*<\/span>\s*<span style="([^"]*)">/g,
    (_, open, card, close, name) => {
      n++;
      if (!card.endsWith(CARD_FROM) || name !== NAME_FROM) throw new Error("arizona: unexpected Shop by OEM card style");
      return `${open}${card.replace(CARD_FROM, CARD_TO)}${close}\n            <span style="${NAME_TO}">`;
    });
  if (n !== 17) throw new Error(`arizona: expected 17 Shop by OEM cards, found ${n}`);
  replaceExactly("</head>", "<style>@media (max-width: 1199px) { #page #shop-by-oem .brand-card { min-height: 88px !important; padding: 18px 14px !important; } #page #shop-by-oem .brand-card > span:first-child { height: auto !important; } }</style>\n</head>", 1);
}

await writeFile(PAGE, html);
console.log("arizona: slide 06 removed, about/catalog/badge updated, Arizona blocks in place, OEM names as text (strip + Shop by OEM)");
