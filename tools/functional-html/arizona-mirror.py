# Applies the Arizona pass (same as la-grinding-homepage-visit-az/tools/arizona.mjs) to the functional mirror.
# usage: python3 arizona-mirror.py <sitio dir> <vercel copy dir>
import re, sys, os, shutil
SITIO, VC = sys.argv[1], sys.argv[2]
P = os.path.join(SITIO, 'index.html')
h = open(P, encoding='utf-8').read()

def once(old, new, n=1):
    global h
    c = h.count(old)
    assert c == n, f'expected {n} x {old[:70]!r}, found {c}'
    h = h.replace(old, new)

def element_end(start, tag):
    # End index of the <tag> opened at start, counting nesting.
    rx = re.compile(rf'<{tag}\b|</{tag}>'); depth = 0
    for m in rx.finditer(h, start):
        depth += -1 if m.group(0).startswith('</') else 1
        if depth == 0: return m.end()
    raise AssertionError('unclosed ' + tag)

# 1. Slide 06 out; the hero JS counts slides and builds dots from the DOM.
s = h.find('<article class="lag-home-hero__slide lag-home-hero__slide--06"')
assert s > 0 and h.count('lag-home-hero__slide lag-home-hero__slide--06"') == 1
h = h[:s].rstrip() + h[element_end(s, 'article'):]
once('<span class="lag-home-hero__total">/ 06</span>', '<span class="lag-home-hero__total">/ 05</span>')
for i in range(1, 6): once(f'aria-label="{i} of 6"', f'aria-label="{i} of 5"')
assert 'of 6"' not in h

# 2. About headline.
h, n = re.subn(r'(<h2 id="lag-home-about-title">\s*)L\.A\. Grinding(\s+is a premier source)', r'\1Arizona Grinding\2', h)
assert n == 1, f'about headline: {n}'

# 3. Catalog card picture: black Arizona Grinding logo on white, uncropped.
once('src="/wp-content/uploads/2026/09/lag-logo-catalog.jpg" alt="LA Grinding Catalog"',
     'src="/wp-content/uploads/az-ref/arizona-grinding-logo-black.png" alt="Arizona Grinding" style="object-fit: contain; padding: 22px 28px; box-sizing: border-box; background: #ffffff"')

# 4. About badge: gear icon kept, text changed (the hero's white "Over 120 years" stays).
badge = re.compile(r'(<span class="lag-home-about__benefit-text">)\s*Over 120 years<br>\s*of experience\s*(</span>)')
h, n = badge.subn(r'\1 Based in Phoenix, Arizona for over 25 years. \2', h)
assert n == 1, f'about badge: {n}'

# 7. "L.A. Grinding"/"LA Grinding" -> "Arizona Grinding" in text nodes, <title> and aria-labels, before the Arizona
#    blocks go in. Customer review quotes keep the name they wrote; only the Reviews intro changes.
def swap(t):
    t = re.sub(r'L\.?\s?A\.?\s+Grinding\s*&(?:amp;)?\s*Arizona Grinding', 'Arizona Grinding', t)
    return re.sub(r'L\.?\s?A\.?\s+Grinding', 'Arizona Grinding', t)
def in_text(chunk):
    chunk = re.sub(r'(<(script|style)\b.*?</\2>)|>([^<]+)<', lambda m: m.group(1) or '>' + swap(m.group(3)) + '<', chunk, flags=re.S)
    return re.sub(r'aria-label="([^"]*)"', lambda m: 'aria-label="' + swap(m.group(1)) + '"', chunk)
rs = h.find('<section class="lag-home-google-reviews">')
assert rs > 0 and h.count('<section class="lag-home-google-reviews">') == 1
re_ = element_end(rs, 'section')
reviews = h[rs:re_]
reviews, n = re.subn(r'(See what customers are saying about\s+)L\.A\. Grinding', r'\1Arizona Grinding', reviews)
assert n == 1, 'reviews intro'
h = in_text(h[:rs]) + reviews + in_text(h[re_:])

# 8. Reviews: same Trustindex widget, its 8 items replaced by the Arizona Grinding Google reviews (az-reviews.json).
#    The widget has no related-product slot; initials stand in for profile photos we don't have.
import json, html as _html, urllib.parse, time
reviews = json.load(open(os.path.join(VC, 'tools/az-reviews.json'), encoding='utf-8'))['reviews']
rs = h.find('<section class="lag-home-google-reviews">')
item_rx = re.compile(r'<div data-empty="\d" data-time="\d+" class="ti-review-item')
starts = [m.start() for m in item_rx.finditer(h, rs)][:8]
assert len(starts) == 8, f'review items: {len(starts)}'
tpl = h[starts[0]:element_end(starts[0], 'div')]
end = element_end(starts[-1], 'div')
NOW = 1797033600  # 2026-12-11
def avatar(a):
    svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><circle cx='40' cy='40' r='40' fill='{a['color']}'/><text x='40' y='52' font-family='Arial,sans-serif' font-size='36' fill='#fff' text-anchor='middle'>{a['letter']}</text></svg>"
    return 'data:image/svg+xml,' + urllib.parse.quote(svg)
def item(r):
    t = tpl
    t = re.sub(r'data-time="\d+"', f'data-time="{NOW - r["yearsAgo"] * 31557600 - 45 * 86400}"', t, 1)
    t = re.sub(r'(<div class="ti-profile-img">\s*<img[^>]*?) src="[^"]+" srcset="[^"]+" alt="[^"]+"', lambda m: m.group(1) + f' src="{avatar(r["avatar"])}" alt="{_html.escape(r["name"])} profile picture"', t, 1)
    t = re.sub(r'(<div class="ti-name">)[^<]+(</div>)', lambda m: m.group(1) + ' ' + _html.escape(r['name']) + ' ' + m.group(2), t, 1)
    t = re.sub(r'(<!-- R-CONTENT -->).*?(<!-- R-CONTENT -->)', lambda m: m.group(1) + '<br /><br />'.join(_html.escape(x, quote=False) for x in r['paragraphs']) + m.group(2), t, 1, flags=re.S)
    assert r['name'] in _html.unescape(t) and 'data:image/svg' in t, 'review item template changed'
    return t
h = h[:starts[0]] + ' '.join(item(r) for r in reviews) + h[end:]

# 5. "3 Locations" -> the two blocks of lagrinding.com/arizona-grinding/ (same extract as the Vercel copy).
s = h.find('<section class="lag-service-locations"')
assert s > 0 and h.count('<section class="lag-service-locations"') == 1
blocks = open(os.path.join(VC, 'tools/az-ref.html'), encoding='utf-8').read().replace('assets/uploads/az-ref/', '/wp-content/uploads/az-ref/')
h = h[:s] + blocks + h[element_end(s, 'section'):]
once('</head>', '<link rel="stylesheet" href="/wp-content/uploads/az-ref/az-ref.css">\n</head>')

# 6. Footer logo: white Arizona Grinding logo, 2x file pinned to the old logo's 178x119.
once('<img src="/wp-content/uploads/2022/02/ftr-logo.png" alt="LA Grinding Footer Logo">',
     '<img src="/wp-content/uploads/az-ref/arizona-grinding-logo-white.png" width="178" height="119" alt="Arizona Grinding Footer Logo">')

dst = os.path.join(SITIO, 'wp-content/uploads/az-ref')
shutil.copytree(os.path.join(VC, 'assets/uploads/az-ref'), dst, dirs_exist_ok=True)
css = open(os.path.join(VC, 'assets/css/az-ref.css'), encoding='utf-8').read().replace('url("../uploads/az-ref/img/', 'url("img/')
# The homepage's home.css forces Barlow Condensed on headings/links/p/span (one rule !important) and loads
# Font Awesome, which would draw a second caret next to the CSS one.
css += ('\n/* Mirror only: undo homepage font overrides inside the Arizona blocks. */\n'
        '.lag-home-content .az-ref.az-ref :is(a, h1, h2, h3, h4, h5, h6, p, span, button) { font-family: inherit !important; }\n'
        '.az-ref.az-ref .fa-caret-right::before { content: none !important; }\n'
        '.az-ref.az-ref .fa-caret-right { font-family: inherit; }\n')
open(os.path.join(dst, 'az-ref.css'), 'w', encoding='utf-8').write(css)
open(P, 'w', encoding='utf-8').write(h)
print('arizona: done', sorted(os.listdir(dst)))
