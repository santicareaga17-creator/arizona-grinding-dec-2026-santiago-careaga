/**
 * Post-build: turns hero slide 05 ("Based in California, Arizona & Nevada") into an
 * Arizona "Visit Us!" slide. It reuses slide 06's built markup (flag, title, address,
 * Hours & Directions) with the Phoenix address and its own desktop / mobile photos.
 * Runs after tools/build.mjs and throws if the markup it relies on has moved.
 */
import { readFile, writeFile } from "node:fs/promises";

const PAGE = new URL("../dist/index.html", import.meta.url);
let html = await readFile(PAGE, "utf8");

const sections = (i) => [...html.matchAll(new RegExp(`<section[^>]*class="r26-slide" data-r26-slide="${i}"[^>]*>`, "g"))]
  .map((m) => ({ start: m.index, end: html.indexOf("</section>", m.index) + "</section>".length }));
const five = sections(4), six = sections(5);
if (five.length !== 2 || six.length !== 2) throw new Error(`expected a desktop and a mobile copy of slides 5 and 6, got ${five.length} / ${six.length}`);

function swap(text, from, to) {
  if (!text.includes(from)) throw new Error(`visit-az: "${from.slice(0, 60)}" not found in slide 6`);
  return text.split(from).join(to);
}
function arizona(src, mobile) {
  let s = swap(src, 'data-r26-slide="5"', 'data-r26-slide="4"');
  s = swap(s, ">305 N. Victory Blvd.<", ">319 W. Lone Cactus, Unit #D<");
  s = swap(s, ">Burbank, CA 91502<", ">Phoenix, AZ 85027<");
  s = swap(s, 'href="tel:+18188469134"', 'href="tel:+16237809134"');
  s = swap(s, ">818-846-9134<", ">623-780-9134<");
  // The two address links point at the Arizona page; Hours & Directions stays as is.
  s = s.replace(/<a href="https:\/\/lagrinding\.com\/hours-and-directions\/"([^>]*class="dc-h0")/g, '<a href="https://lagrinding.com/arizona-grinding/"$1');
  if (!mobile) {
    s = swap(s, "06 <span", "05 <span");
    s = swap(s, "background: #0b0f14;", "background: #001e48;");
    // Full-width photo anchored to the bottom; its navy sky fades into the section colour.
    s = s.replace(/<img src="assets\/uploads\/r26\/hero-visit-us\.png" alt="" style="[^"]*">/,
      '<img src="assets/uploads/visit-az/visit-az-desktop.webp" alt="" style="position: absolute; left: 0; bottom: 0; width: 100%; height: auto; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 30%); mask-image: linear-gradient(to bottom, transparent 0, #000 30%)">');
  } else {
    s = swap(s, ">06 / 06<", ">05 / 06<");
    s = swap(s, "background: #0b0f14;", "background: #002355;");
    // Active dot moves from slide 6 to slide 5.
    s = s.replace(/(data-slide="4" style="width: )10px(; height: 10px; padding: 0; border: 0; cursor: pointer; background: )rgba\(255,255,255,0\.4\)/, "$128px$2#EA4E32");
    s = s.replace(/(data-slide="5" style="width: )28px(; height: 10px; padding: 0; border: 0; cursor: pointer; background: )#EA4E32/, "$110px$2rgba(255,255,255,0.4)");
    // Photo fills the slide (building at the bottom); text sits in the navy sky at the top.
    s = s.replace(/<img src="assets\/uploads\/r26\/flag-us\.png" alt="" style="[^"]*">/, "");
    s = s.replace(/<img src="assets\/uploads\/r26\/hero-visit-us-mobile\.png" alt="" style="[^"]*">/,
      '<img src="assets/uploads/visit-az/visit-az-mobile.webp" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center bottom">');
    s = s.replace(/<div style="position: absolute; inset: 0; background: linear-gradient\(0deg[^"]*"><\/div>/, "");
    s = swap(s, '<div style="position: relative; padding: 0 20px 28px; display: flex; flex-direction: column">',
      '<div style="position: relative; flex: 1; padding: 26px 20px 28px; display: flex; flex-direction: column"><img src="assets/uploads/r26/flag-us.png" alt="" style="display: block; align-self: flex-start; height: 44px; width: auto; margin-bottom: 14px">');
    s = swap(s, '<div style="display: flex; align-items: center; gap: 10px !important; margin-top: 18px">',
      '<div style="display: flex; align-items: center; gap: 10px !important; margin-top: auto; padding-top: 18px">');
    if (!s.includes("data-slide=\"4\" style=\"width: 28px")) throw new Error("visit-az: active dot not moved");
  }
  return s;
}
// Replace back to front so earlier offsets stay valid.
const jobs = [
  { at: five[1], text: arizona(html.slice(six[1].start, six[1].end), true) },
  { at: five[0], text: arizona(html.slice(six[0].start, six[0].end), false) },
];
for (const { at, text } of jobs) html = html.slice(0, at.start) + text + html.slice(at.end);
if (html.includes("California, Arizona &amp; Nevada")) throw new Error("visit-az: old slide 5 still present");
await writeFile(PAGE, html);
console.log("visit-az: slide 05 is now Visit Us! (Phoenix, AZ)");
