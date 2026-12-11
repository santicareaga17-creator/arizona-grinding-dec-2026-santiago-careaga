# Replaces hero slide 05 ("Based in California, Arizona & Nevada") with an Arizona "Visit Us!" slide.
import re, sys
f = sys.argv[1]; h = open(f).read()
i = h.find('<article class="lag-home-hero__slide lag-home-hero__slide--05')
j = h.find('</article>', i) + len('</article>')
assert i > 0 and h.count('lag-home-hero__slide--05"') == 1
new = '''<article class="lag-home-hero__slide lag-home-hero__slide--05 lag-home-hero__slide--visit-az" role="group" aria-roledescription="slide" aria-label="5 of 6" aria-hidden="true" inert="">
            <picture>
                <source media="(max-width: 767px)" srcset="/wp-content/uploads/visit-az/lag-slide-05-visit-az-mobile.webp">
                <img decoding="async" class="lag-home-hero__background" src="/wp-content/uploads/visit-az/lag-slide-05-visit-az.webp" alt="" loading="lazy">
            </picture>
            <div class="lag-home-hero__shade">
            </div>
            <div class="lag-home-hero__content">
                <img decoding="async" class="lag-home-hero__flag-image" src="/wp-content/uploads/2026/10/lag-flag-us.png" width="140" alt="United States flag">
                <h2 class="lag-home-hero__title">Visit Us!</h2>
                <div class="lag-home-hero__subtitle">
                    <span>
                        <a href="https://lagrinding.com/arizona-grinding/">319 W. Lone Cactus, Unit #D</a>
                    </span>
                    <span>
                        <span>·</span>
                        <a href="https://lagrinding.com/arizona-grinding/">Phoenix, AZ 85027</a>
                    </span>
                    <span>
                        <span>·</span>
                        <a href="tel:+16237809134">623-780-9134</a>
                    </span>
                </div>
                <a href="https://lagrinding.com/hours-and-directions/" class="lag-home-hero__cta lag-home-hero__cta--light">Hours &amp; Directions</a>
            </div>
        </article>'''
h = h[:i] + new + h[j:]
css = '''<style id="lag-visit-az">
/* Slide 05: Arizona "Visit Us!" — same elements as slide 06, own backgrounds (desktop / mobile). */
.lag-home-hero .lag-home-hero__slide--visit-az .lag-home-hero__background { object-position: 100% center; }
@media (max-width: 767px) {
    .lag-home-hero .lag-home-hero__slide.lag-home-hero__slide--visit-az { --mobile-content-top: 40px; }
    .lag-home-hero .lag-home-hero__slide--visit-az .lag-home-hero__background { height: 100%; object-position: center bottom; }
    .lag-home-hero .lag-home-hero__slide--visit-az .lag-home-hero__shade { background: linear-gradient(to bottom, rgba(10, 34, 66, .35), rgba(10, 34, 66, 0) 55%); }
    .lag-home-hero .lag-home-hero__slide--visit-az .lag-home-hero__title { max-width: none; }
    .lag-home-hero .lag-home-hero__slide--visit-az .lag-home-hero__flag-image { position: static; width: 72px; margin: 0 0 12px; }
    .lag-home-hero .lag-home-hero__slide--visit-az .lag-home-hero__cta { align-self: flex-start; margin-top: 18px; }
}
</style>
'''
assert h.count('</head>') == 1
h = h.replace('</head>', css + '</head>')
open(f, 'w').write(h)
print('patched', f)
