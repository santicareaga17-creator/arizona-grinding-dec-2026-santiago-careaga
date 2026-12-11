# Post-processes the extracted Arizona blocks into the Vercel copy.
import re, shutil, os, sys
S, D = sys.argv[1], sys.argv[2]
html = open(S + '/azref/az-ref.html').read()
old = '<a class="btn-site" href="#contactArizonaModal" data-toggle="modal" data-target="#contactArizonaModal">Learn More <i class="fas fa-caret-right"></i></a>'
assert html.count(old) == 1, 'learn more'
html = html.replace(old, '<a class="btn-site" href="https://lagrinding.com/arizona-grinding/">Learn More <i class="fas fa-caret-right"><span style="display: inline-block; width: 0; height: 0; border-top: 4px solid transparent; border-bottom: 4px solid transparent; border-left: 6px solid currentColor; vertical-align: 1px"></span></i></a>')
html = html.replace('<iframe ', '<iframe loading="lazy" ')
# Host page.css forces sizes on '#page h2:not(.r26 *)' etc.; the .r26 class opts the block out.
# The live ancestor ids are dropped: no extracted rule uses them, and #page would collide with the host.
assert html.startswith('<div class="az-ref">')
html = '<div class="az-ref r26">' + html[len('<div class="az-ref">'):]
html = re.sub(r' id="(page|page-wrapper|content|main|post-697)"', '', html)
open(D + '/tools/az-ref.html', 'w').write('<!-- Extracted from https://lagrinding.com/arizona-grinding/ : section.service-section + section.location-map-arizona-section -->\n' + html)
css = open(S + '/azref/az-ref.css').read()
css = css.replace('url("assets/uploads/az-ref/img/', 'url("../uploads/az-ref/img/')
css = re.sub(r'^\.az-ref \.fa-caret-right::before \{[^}]*\}\n', '', css, flags=re.M)
css = re.sub(r'font-family: "Font Awesome 5 Free";\s*', '', css)  # the caret is an inline SVG now
anchor = '.az-ref *, .az-ref *::before, .az-ref *::after { all: revert; }\n'
assert anchor in css
css = css.replace(anchor, anchor + "/* The reset drops presentational attributes; restore the iframe's width=\"100%\" frameborder=\"0\". */\n.az-ref iframe { width: 100%; border: 0; }\n")
css += '\n/* Requested spacing: white space above the map block (desktop and mobile). */\n.az-ref .location-map-arizona-section { padding-top: 60px; }\n'
open(D + '/assets/css/az-ref.css', 'w').write(css)
os.makedirs(D + '/assets/uploads/az-ref/img', exist_ok=True)
for f in os.listdir(S + '/azref/img'): shutil.copy(S + '/azref/img/' + f, D + '/assets/uploads/az-ref/img/' + f)
print('az-ref updated')
