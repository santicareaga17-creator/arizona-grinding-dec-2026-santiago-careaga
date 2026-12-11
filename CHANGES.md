# Change log: Arizona Grinding homepage (December 2026)

Every change made to turn the L.A. Grinding homepage into the **Arizona Grinding** homepage, in the order it appears on the page.
Each change was made in **both** deliverables and in **both** layouts (desktop at 1440 px and mobile at 390 px):

- **Vercel site:** the code in this repository (`tools/visit-az.mjs` and `tools/arizona.mjs` run after the normal build).
  Live at <https://la-grinding-homepage-visit-az.vercel.app>.
- **Functional HTML:** the offline copy of lagrinding.com in [`functional-html/`](functional-html/)
  (scripts in [`tools/functional-html/`](tools/functional-html/)).

Screenshots come from the Vercel site. "Before" is the page built without the Arizona steps (`node tools/build.mjs` only).
Every before/after image is in [`previous-images/`](previous-images/) and [`new-images/`](new-images/).

## Contents

1. [Hero banner, slide 05: "Visit Us!" Phoenix](#1-hero-banner-slide-05-visit-us-phoenix)
2. [Hero banner, slide 06 (Burbank) removed](#2-hero-banner-slide-06-burbank-removed)
3. [About section: headline and badge](#3-about-section-headline-and-badge)
4. [Shop by Category: catalog card image](#4-shop-by-category-catalog-card-image)
5. [3 Locations section replaced by the Arizona Grinding blocks + map](#5-3-locations-section-replaced-by-the-arizona-grinding-blocks--map)
6. [Footer logo](#6-footer-logo)
7. [Every "L.A. Grinding" text changed to "Arizona Grinding"](#7-every-la-grinding-text-changed-to-arizona-grinding)
8. [Google reviews replaced with Arizona Grinding's reviews](#8-google-reviews-replaced-with-arizona-grindings-reviews)
9. [OEM Compatible strip: logos → manufacturer names](#9-oem-compatible-strip-logos--manufacturer-names)
10. [Shop by OEM grid: logos removed, names only](#10-shop-by-oem-grid-logos-removed-names-only)
11. [Logos: summary](#11-logos-summary)
12. [What was NOT changed, on purpose](#12-what-was-not-changed-on-purpose)

---

## 1. Hero banner, slide 05: "Visit Us!" Phoenix

**Where:** the hero carousel at the top of the page, slide 5. Desktop and mobile.

| | Before | After |
|---|---|---|
| Eyebrow | Based in | *(removed)* |
| Title | California, Arizona & Nevada | **Visit Us!** (with the U.S. flag above it) |
| Address line | *(none)* | 319 W. Lone Cactus, Unit #D · Phoenix, AZ 85027 · 623-780-9134 |
| Address links | — | "319 W. Lone Cactus, Unit #D" and "Phoenix, AZ 85027" → <https://lagrinding.com/arizona-grinding/> |
| Phone link | — | 623-780-9134 → `tel:+16237809134` |
| Button | Hours & Directions → `/hours-and-directions/` | Hours & Directions → <https://lagrinding.com/hours-and-directions/> (unchanged) |
| Counter | 05 / 06 | 05 / 05 (slide 06 was removed, see change 2) |
| Background, desktop | [`previous-images/assets/hero-slide-05-background-desktop.png`](previous-images/assets/hero-slide-05-background-desktop.png) (CA/NV/AZ map) | [`new-images/assets/hero-slide-05-background-desktop.webp`](new-images/assets/hero-slide-05-background-desktop.webp) (Phoenix building), full width, anchored to the bottom, with a fade at the top edge |
| Background, mobile | [`previous-images/assets/hero-slide-05-background-mobile.png`](previous-images/assets/hero-slide-05-background-mobile.png) | [`new-images/assets/hero-slide-05-background-mobile.webp`](new-images/assets/hero-slide-05-background-mobile.webp), full cover, anchored to the bottom |

Files on the site: `assets/uploads/visit-az/visit-az-desktop.webp`, `assets/uploads/visit-az/visit-az-mobile.webp`.
The slide's layout is cloned from the original "Visit Us!" slide 06, so it keeps the same type, button and quick-action pills.

**Code:** [`tools/visit-az.mjs`](tools/visit-az.mjs) (Vercel) · [`tools/functional-html/visit-az-slide-05.py`](tools/functional-html/visit-az-slide-05.py) (functional HTML).

| | Desktop | Mobile |
|---|---|---|
| **Before** | ![Hero slide 05 before, desktop](previous-images/screenshots/02-hero-slide-05-desktop.png) | ![Hero slide 05 before, mobile](previous-images/screenshots/02-hero-slide-05-mobile.png) |
| **After** | ![Hero slide 05 after, desktop](new-images/screenshots/02-hero-slide-05-desktop.png) | ![Hero slide 05 after, mobile](new-images/screenshots/02-hero-slide-05-mobile.png) |

## 2. Hero banner, slide 06 (Burbank) removed

**Where:** hero carousel. Desktop and mobile.

- Removed the slide "Visit Us! 305 N. Victory Blvd. · Burbank, CA 91502 · 818-846-9134".
- The carousel now has **5 slides**: every counter reads "0N / 05", the mobile dots go from 6 to 5, and the carousel loops from 05 back to 01.
- In the functional HTML the slide labels for screen readers changed from "N of 6" to "N of 5".
- Removed images: [`previous-images/assets/hero-slide-06-background-desktop-REMOVED.png`](previous-images/assets/hero-slide-06-background-desktop-REMOVED.png), [`previous-images/assets/hero-slide-06-background-mobile-REMOVED.png`](previous-images/assets/hero-slide-06-background-mobile-REMOVED.png).

**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) step 1 · [`tools/functional-html/arizona-mirror.py`](tools/functional-html/arizona-mirror.py) step 1.

| | Desktop | Mobile |
|---|---|---|
| **Before (slide 06, now gone)** | ![Slide 06 before, desktop](previous-images/screenshots/03-hero-slide-06-desktop.png) | ![Slide 06 before, mobile](previous-images/screenshots/03-hero-slide-06-mobile.png) |

## 3. About section: headline and badge

**Where:** "About Us" section, under the hero. Desktop and mobile.

| Element | Before | After |
|---|---|---|
| Headline | L.A. Grinding is a premier source for industry-grade professional sharpening services. | **Arizona Grinding** is a premier source for industry-grade professional sharpening services. |
| First badge text | Over 120 years of experience | Based in Phoenix, Arizona for over 25 years. |
| First badge icon | Gear | Gear (unchanged) |

The other three badges (Industry solutions, Pickup & delivery across CA, NV and AZ, Shipping nationwide) are unchanged.
The same "Over 120 years of experience" badge in the hero's first slide is also unchanged.

**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) steps 2 and 4 · [`tools/functional-html/arizona-mirror.py`](tools/functional-html/arizona-mirror.py) steps 2 and 4.

| | Desktop | Mobile |
|---|---|---|
| **Before** | ![About section before, desktop](previous-images/screenshots/04-about-headline-and-badge-desktop.png) | ![About section before, mobile](previous-images/screenshots/04-about-headline-and-badge-mobile.png) |
| **After** | ![About section after, desktop](new-images/screenshots/04-about-headline-and-badge-desktop.png) | ![About section after, mobile](new-images/screenshots/04-about-headline-and-badge-mobile.png) |

## 4. Shop by Category: catalog card image

**Where:** "Shop by Category" carousel, the card that links to <https://lagrinding.com/shop/>. Desktop and mobile.

| | Before | After |
|---|---|---|
| Card image | L.A. Grinding logo, cropped: [`previous-images/assets/shop-catalog-card-la-grinding-logo.jpg`](previous-images/assets/shop-catalog-card-la-grinding-logo.jpg) | **Arizona Grinding logo in black**, transparent background, uncropped (white card behind it): [`new-images/assets/shop-catalog-card-arizona-grinding-logo-black.png`](new-images/assets/shop-catalog-card-arizona-grinding-logo-black.png) |
| Card title | L.A. Grinding Catalog | Arizona Grinding Catalog (part of change 7) |
| Link | <https://lagrinding.com/shop/> | unchanged |

The black logo was cut from the Arizona half of the site's combined header logo (`logo-la-arizona-grinding.webp`), without the L.A. Grinding part, enlarged 4× and recolored to black.
On the site: `assets/uploads/az-ref/arizona-grinding-logo-black.png`.

**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) step 3 · [`tools/functional-html/arizona-mirror.py`](tools/functional-html/arizona-mirror.py) step 3.

| | Desktop | Mobile |
|---|---|---|
| **Before** | ![Shop by Category before, desktop](previous-images/screenshots/07-shop-by-category-catalog-card-desktop.png) | ![Shop by Category before, mobile](previous-images/screenshots/07-shop-by-category-catalog-card-mobile.png) |
| **After** | ![Shop by Category after, desktop](new-images/screenshots/07-shop-by-category-catalog-card-desktop.png) | ![Shop by Category after, mobile](new-images/screenshots/07-shop-by-category-catalog-card-mobile.png) |

## 5. 3 Locations section replaced by the Arizona Grinding blocks + map

**Where:** the section after "Shop by Brand", above the distributor logos. Desktop and mobile.

**Removed:** the "3 Locations to Serve Your Needs" section. It held the title "The largest provider of new and sharpened industrial knives and blades in the Western United States.", the "Founded in 1903…" paragraph, a Learn More link, the CA / NV / AZ map ([`previous-images/assets/locations-map-ca-nv-az.webp`](previous-images/assets/locations-map-ca-nv-az.webp)), its background ([`previous-images/assets/locations-section-background.webp`](previous-images/assets/locations-section-background.webp)), and the California / Arizona / Nevada addresses.

**Added:** two blocks copied **verbatim** from the reference page **<https://lagrinding.com/arizona-grinding/>**:

| Block | Source on the reference page | Content |
|---|---|---|
| A | `section.service-section` | "The largest **COMPLETE SHARPENING SERVICE** and distributor of industrial and replacement knives and blades in the Western US." + "Arizona Grinding Company located in Phoenix Arizona was founded in 1997…" + Learn More + Arizona map image |
| B | `section.location-map-arizona-section` | "Arizona Grinding" · Address: 319 W. Lone Cactus, Unit #D, Phoenix, AZ 85027 · Phone: 623-780-9134 · Hours: Monday – Friday: 7 AM – 4 PM · embedded Google Map |

- **Google Maps listing:** Arizona Grinding Co, 319 W Lone Cactus Dr #D, Phoenix, AZ 85027. Share link: <https://share.google/zYBt0QvWYvKDJFkBJ>
- **Embedded map URL** (the same embed the reference page uses):
  `https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d128210.15343865802!2d-112.07253379764266!3d33.66219297732396!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b6f969476cae9%3A0x95cab079634a2a48!2sArizona%20Grinding%20Co!5e0!3m2!1sen!2sus!4v1753210758501!5m2!1sen!2sus`
- **Images:** [`new-images/assets/arizona-block-az-map.png`](new-images/assets/arizona-block-az-map.png) (from `La-Arizona.png`) and [`new-images/assets/arizona-block-background.jpg`](new-images/assets/arizona-block-background.jpg) (from `lag-service-bg.jpg`).
- **Styling:** the reference page's own CSS rules for these two blocks were extracted and scoped under `.az-ref`, so they can't leak into the homepage.
  Files: [`assets/css/az-ref.css`](assets/css/az-ref.css) and [`tools/az-ref.html`](tools/az-ref.html).
  Computed styles were compared element by element against the live reference page at 1440 px and 390 px: they match.
- **Added on request:** 60 px of white space above the map block (`padding-top: 60px`). It is not on the reference page.
- **One difference from the reference page:** there, "Learn More" opens a contact pop-up that doesn't exist on the homepage. Here it links to <https://lagrinding.com/arizona-grinding/>.
- The arrow next to "Learn More" is drawn with CSS instead of the Font Awesome icon font. It looks the same.

**Code:** extraction [`tools/arizona-blocks/extract-blocks.mjs`](tools/arizona-blocks/extract-blocks.mjs) + [`tools/arizona-blocks/azpost.py`](tools/arizona-blocks/azpost.py) · insertion [`tools/arizona.mjs`](tools/arizona.mjs) step 5 · [`tools/functional-html/arizona-mirror.py`](tools/functional-html/arizona-mirror.py) step 5.

| | Desktop | Mobile |
|---|---|---|
| **Before (3 Locations)** | ![3 Locations before, desktop](previous-images/screenshots/08-locations-section-desktop.png) | ![3 Locations before, mobile](previous-images/screenshots/08-locations-section-mobile.png) |
| **After (Arizona blocks + map)** | ![Arizona blocks after, desktop](new-images/screenshots/08-locations-section-desktop.png) | ![Arizona blocks after, mobile](new-images/screenshots/08-locations-section-mobile.png) |

## 6. Footer logo

**Where:** footer, top-left (desktop) / top (mobile).

| | Before | After |
|---|---|---|
| Logo | L.A. Grinding, white: [`previous-images/assets/footer-logo-la-grinding.png`](previous-images/assets/footer-logo-la-grinding.png) (`ftr-logo.png`, 178×119) | **Arizona Grinding, white**, transparent background: [`new-images/assets/footer-logo-arizona-grinding-white.png`](new-images/assets/footer-logo-arizona-grinding-white.png) |
| Size on screen | 178 × 119 px desktop · 176 × 118 px mobile | identical (measured before and after) |

The new file is 356×238 (2× for sharp screens) and is shown at the same 178 px width. On the site: `assets/uploads/az-ref/arizona-grinding-logo-white.png`.

**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) step 6 · [`tools/functional-html/arizona-mirror.py`](tools/functional-html/arizona-mirror.py) step 6.

| | Desktop | Mobile |
|---|---|---|
| **Before** | ![Footer before, desktop](previous-images/screenshots/10-footer-desktop.png) | ![Footer before, mobile](previous-images/screenshots/10-footer-mobile.png) |
| **After** | ![Footer after, desktop](new-images/screenshots/10-footer-desktop.png) | ![Footer after, mobile](new-images/screenshots/10-footer-mobile.png) |

## 7. Every "L.A. Grinding" text changed to "Arizona Grinding"

**Where:** the whole page, desktop and mobile, including text that only shows when a menu or the search panel is open, and the browser tab title.
All spellings were matched: "L.A. Grinding", "LA Grinding", "L. A. Grinding". Where the header said "L.A. Grinding & Arizona Grinding", it now says just "Arizona Grinding", to avoid "Arizona Grinding & Arizona Grinding".

These tables are generated by comparing the page before and after, not written by hand.

### Vercel site

| # | Where on the page | Before | After | Result |
|---|---|---|---|---|
| 1 | Browser tab title | L.A. Grinding & Arizona Grinding — Industrial Blades, Parts & Professional Sharpening | Arizona Grinding — Industrial Blades, Parts & Professional Sharpening | Changed |
| 2 | Header / navigation menus / search panel | L.A. Grinding & Arizona Grinding | Arizona Grinding | Changed |
| 3 | Header / navigation menus / search panel | Search results open the L.A. Grinding catalog, filtered by category, industry, brand or compatible machine. | Search results open the Arizona Grinding catalog, filtered by category, industry, brand or compatible machine. | Changed |
| 4 | Header / navigation menus / search panel (×2) | L.A. Grinding Catalog | Arizona Grinding Catalog | Changed |
| 5 | Header / navigation menus / search panel | L.A. Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Arizona Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Changed |
| 6 | About (desktop) | L.A. Grinding is a premier source for industry-grade professional sharpening services. | Arizona Grinding is a premier source for industry-grade professional sharpening services. | Changed |
| 7 | Hero (mobile) | L.A. Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Arizona Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Changed |
| 8 | Hero (mobile) | L.A. Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Arizona Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Changed |
| 9 | About (mobile) | L.A. Grinding is a premier source for industry-grade professional sharpening services. | Arizona Grinding is a premier source for industry-grade professional sharpening services. | Changed |
| 10 | Reviews | See what customers are saying about L.A. Grinding products and services. | See what customers are saying about Arizona Grinding products and services. | Changed |
| 11 | Reviews | Thank you L.A. Grinding, for always making it easy and affordable to purchase new materials for our business @A-AAA Tree Service. You are so helpful, easy to work with and we look forward to working with you again soon! | — | Removed: old review card, replaced by the Arizona Google reviews (change 8) |
| 12 | Reviews | We have been ordering our yellow jackets from L. A. Grinding Co for a few years now and Have nothing but great things to say. Their product lasts longer than the factory, they use a higher quality carbide tip and the customer service is A+ … | — | Removed: old review card, replaced by the Arizona Google reviews (change 8) |
| 13 | Reviews | Ive been using L.A. Grinding teeth all year over oem new river teeth. They wear the same if not better and the savings allow me to change them more often. Cust service has been great and re ordering is fast easy, recieving my teeth with in 3-5 days. | — | Removed: old review card, replaced by the Arizona Google reviews (change 8) |
| 14 | Reviews | As the owner of a commercial printing company, our paper cutter blades have to be sharp! We run a 37" blade and they also have to be done right as the cost of replacements are $300-$500. Having used L.A. Grinding for over 10 years I've come to trust them implicitly. It'll be done when they say it's done and it's done right. Thanks Guys! | — | Removed: old review card, replaced by the Arizona Google reviews (change 8) |
| 15 | Reviews | I contacted this company to make a paper guillotine cutter blade after spending 3 hours on the phone chasing different companies to have a single custom blade made. L.A. Grinding (Bob) got right on it and I cannot say enough good things about … | — | Removed: old review card, replaced by the Arizona Google reviews (change 8) |
| 16 | One Partner Makes It Easier | L.A. Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Arizona Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Changed |
| 17 | Commercial Orders | L.A. Grinding supports recurring sharpening programs, scheduled pickup and delivery routes, and larger replacement-blade orders Nationwide across the U.S. Send us your part numbers and specifications and our product specialists will quote them. | Arizona Grinding supports recurring sharpening programs, scheduled pickup and delivery routes, and larger replacement-blade orders Nationwide across the U.S. Send us your part numbers and specifications and our product specialists will quote them. | Changed |
| 18 | Shop by Category | Straight from the L.A. Grinding catalog. | Straight from the Arizona Grinding catalog. | Changed |
| 19 | Shop by Category | L.A. Grinding Catalog | Arizona Grinding Catalog | Changed |
| 20 | 3 Locations | Founded in 1903, L.A. Grinding Company is the largest provider in printing, paper converting, plastics, and corrugated industries. Research and development have given L.A. Grinding the ability to provide solutions to complex problems, which are an integral part of our customer's success, providing our customers with an appreciable competitive advantage. | — | Removed with its section (change 5) |
| 21 | Footer | L.A. Grinding offers pickup and delivery service throughout California, Nevada and Arizona | Arizona Grinding offers pickup and delivery service throughout California, Nevada and Arizona | Changed |
| 22 | Footer | Copyright © 2026 L.A. Grinding. All Rights Reserved | Copyright © 2026 Arizona Grinding. All Rights Reserved | Changed |

### Functional HTML

| # | Where on the page | Before | After | Result |
|---|---|---|---|---|
| 1 | Browser tab title | Industrial Cutting Tools & Sharpening / L.A. Grinding | Industrial Cutting Tools & Sharpening / Arizona Grinding | Changed |
| 2 | Header | L.A. Grinding & Arizona Grinding | Arizona Grinding | Changed |
| 3 | Header search panel | Search results open the LA Grinding catalog, filtered by category, industry, brand or compatible machine. | Search results open the Arizona Grinding catalog, filtered by category, industry, brand or compatible machine. | Changed |
| 4 | Navigation menus (desktop and mobile) | LA Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Arizona Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Changed |
| 5 | Navigation menus (desktop and mobile) (×2) | L.A. Grinding Catalog | Arizona Grinding Catalog | Changed |
| 6 | Hero | L.A. Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Arizona Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Changed |
| 7 | Hero | L.A. Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Arizona Grinding offers pickup and delivery service throughout California, Nevada and Arizona. | Changed |
| 8 | About | L.A. Grinding is a premier source for industry-grade professional sharpening services. | Arizona Grinding is a premier source for industry-grade professional sharpening services. | Changed |
| 9 | Reviews | See what customers are saying about L.A. Grinding products and services. | See what customers are saying about Arizona Grinding products and services. | Changed |
| 10 | Reviews | Thank you LA Grinding, for always making it easy and affordable to purchase new materials for our business @A-AAA Tree Service. You are so helpful, easy to work with and we look forward to working with you again soon! | — | Removed: old review card, replaced by the Arizona Google reviews (change 8) |
| 11 | One Partner Makes It Easier | L.A. Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Arizona Grinding has the product knowledge and the state-of-the-art equipment necessary to provide professional grade sharpening, with pickup and delivery across CA, NV and AZ. | Changed |
| 12 | Commercial Orders | LA Grinding supports recurring sharpening programs, scheduled pickup and delivery routes, and larger replacement-blade orders across California, Nevada and Arizona. Send us your part numbers and specifications and our product specialists will quote them. | Arizona Grinding supports recurring sharpening programs, scheduled pickup and delivery routes, and larger replacement-blade orders across California, Nevada and Arizona. Send us your part numbers and specifications and our product specialists will quote them. | Changed |
| 13 | Shop by Category | Straight from the LA Grinding catalog. | Straight from the Arizona Grinding catalog. | Changed |
| 14 | Shop by Category | LA Grinding Catalog | Arizona Grinding Catalog | Changed |
| 15 | 3 Locations | Founded in 1903, L.A. Grinding Company is the largest provider in printing, paper converting, plastics, and corrugated industries. Research and development have given L.A. Grinding the ability to provide solutions to complex problems, which are an integral part of our customer’s success, providing our customers with an appreciable competitive advantage. | — | Removed with its section (change 5) |
| 16 | Footer | L.A. Grinding offers pickup and delivery service throughout California, Nevada and Arizona | Arizona Grinding offers pickup and delivery service throughout California, Nevada and Arizona | Changed |
| 17 | Footer | Copyright © 2026 LA Grinding. All Rights Reserved | Copyright © 2026 Arizona Grinding. All Rights Reserved | Changed |

In the functional HTML, two screen-reader labels also changed: "L.A. Grinding highlights" → "Arizona Grinding highlights" (hero) and "L.A. Grinding gallery" → "Arizona Grinding gallery" (photo strip).

**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) step 7 · [`tools/functional-html/arizona-mirror.py`](tools/functional-html/arizona-mirror.py) step 7.

Sections whose only change is this text swap:

| | Desktop | Mobile |
|---|---|---|
| **Header, before** | ![Header before, desktop](previous-images/screenshots/01-header-desktop.png) | ![Header before, mobile](previous-images/screenshots/01-header-mobile.png) |
| **Header, after** | ![Header after, desktop](new-images/screenshots/01-header-desktop.png) | ![Header after, mobile](new-images/screenshots/01-header-mobile.png) |
| **One Partner, before** | ![One Partner before, desktop](previous-images/screenshots/05-one-partner-text-desktop.png) | ![One Partner before, mobile](previous-images/screenshots/05-one-partner-text-mobile.png) |
| **One Partner, after** | ![One Partner after, desktop](new-images/screenshots/05-one-partner-text-desktop.png) | ![One Partner after, mobile](new-images/screenshots/05-one-partner-text-mobile.png) |
| **Commercial Orders, before** | ![Commercial Orders before, desktop](previous-images/screenshots/06-commercial-orders-text-desktop.png) | ![Commercial Orders before, mobile](previous-images/screenshots/06-commercial-orders-text-mobile.png) |
| **Commercial Orders, after** | ![Commercial Orders after, desktop](new-images/screenshots/06-commercial-orders-text-desktop.png) | ![Commercial Orders after, mobile](new-images/screenshots/06-commercial-orders-text-mobile.png) |

## 8. Google reviews replaced with Arizona Grinding's reviews

**Where:** "Reviews from customers" section. Desktop and mobile.

The section works exactly as before: same carousel, same arrows, same card design. Only the reviews inside it changed.
The new reviews are the **Arizona Grinding Co Google reviews**, transcribed word for word from Google Maps (listing: <https://share.google/zYBt0QvWYvKDJFkBJ>).
Each card links to a real product from the lagrinding.com store, or to the sharpening service page when the review is about a service: 5 products and 3 services.

| # | Reviewer | Shown as | Review text (verbatim) | Related product / service it links to |
|---|---|---|---|---|
| 1 | Dexter Jr. T-D | 6 years ago, 5 stars | Never used their services, but the customer service is Outstanding! <br><br> I spoke with Gavin about a pocket knife sharpening and he attempted to my needs without being a customer. <br><br> He literally promised, than called me back to recommend another business to assist me...what a refreshing experience considering how normal social graces have changed!!! <br><br> Thank you again Gavin! <br><br> Sincerely, <br><br> Dexter | [Industrial sharpening services](https://lagrinding.com/sharpening/) |
| 2 | gmgearhead7419 | 7 years ago, 5 stars | I’m very happy to be a customer at AZ Grinding Co. They take care of all my companies brush chipper knives. They do a great job and have a very nice facility. Purchasing new knives or having them sharpened is always easy and convenient. Thanks AZ Grinding Co. | [Vermeer Model BC1000 Compatible Brush Chipper Knife](https://lagrinding.com/product/vermeer-model-bc1000-compatible-brush-chipper-knife/) |
| 3 | Jonas Amenta | 4 years ago, 5 stars | Arizona Grinding handles all my brush chipper knife sharpening for the Bandit, and Vermeer chippers. Excellent customer service, and rapid return time on sharpened knifes. Thank you Gavin! | [Bandit Model 990XP OEM# 912-3001-47 Compatible Brush Chipper Knife Kit](https://lagrinding.com/product/bandit-model-990xp-oem-912-3001-47-compatible-brush-chipper-knife-kit/) |
| 4 | Steven Lendrum | 7 years ago, 5 stars | It’s who my company amongst many others around Phoenix use. Gavin and his team are friendly, assertive and always willing to go the extra mile to satisfy the customers needs. | [Vermeer Model BC1200XL Compatible Brush Chipper Knife Kit](https://lagrinding.com/product/vermeer-model-bc1200xl-compatible-brush-chipper-knife-kit/) |
| 5 | Dave Michelson | 6 years ago, 5 stars | UPS sent package to wrong address and wouldn’t forward to my address so Gavin paid the extra shipping charge and spent time tracking the package down also my chopper blades were badly chipped and now they look like new | [Bandit Model 65XP Gen 2 Compatible Brush Chipper Knife Kit](https://lagrinding.com/product/bandit-model-65xp-gen-2-compatible-brush-chipper-knife-kit/) |
| 6 | Joseph Hunkele | 5 years ago, 5 stars | Very happy with the sharpening of my slicing machine blade. Professionally done. Cuts like new. | [Industrial sharpening services](https://lagrinding.com/sharpening/) |
| 7 | Rick Schwartz | 5 years ago, 5 stars | Quick, friendly and offer a great blade sharpening service. | [Industrial sharpening services](https://lagrinding.com/sharpening/) |
| 8 | Dallas Troy | 6 years ago, 5 stars | Hands down the best grinding company in the valley! | [RAYCO 2933T-THREADED/ANGLED](https://lagrinding.com/product/rayco-2933t-threaded-angled/) |

- The store sells no slicing-machine blades, so review 6 links to the sharpening service.
- Reviews 4 and 8 don't name a product, so they link to the brush-chipper knife kit and the stump-grinder teeth that fit Arizona Grinding's tree-care work.
- One small edit: gmgearhead7419's review has a line break inside "AZ Grinding Co."; it is shown on one line.

**Vercel site:** the 20 previous cards were removed: Luis Chinkim, Marcee, Joseph Godin, Allen Robinson (Allen 127), Cesar Ortiz, Donald Price, Derek Klaas, Chris Barton, Josh F, Cinthya M, Tim Hermes, Janet Foster recipes Foster, nick d, David Edwards, Andrew Loper, Arthur Sibagatullin, Douglas Barillas, Karel De La Rosa, Jesus Luna, Rodo Martinez.
The 8 new cards use the same markup, with "Verified Review", 5 stars and "Related product" with the product photo.

**Functional HTML:** this copy uses the Trustindex Google-reviews widget. Its 8 previous reviews were removed: Andrew Loper, Luis Chinkim, Skythetreeguy, Marcee, kris knight, Cesar Ortiz, Janet Foster recipes Foster, Allen Robinson (Allen 127).
The widget shows "Posted on Google", the age ("6 years ago"…) and "Read more"; it has no related-product slot.
Initials stand in for the reviewers' profile photos.

The data for both copies is one file: [`tools/az-reviews.json`](tools/az-reviews.json).
**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) step 8 · [`tools/functional-html/arizona-mirror.py`](tools/functional-html/arizona-mirror.py) step 8.

| | Desktop | Mobile |
|---|---|---|
| **Before** | ![Reviews before, desktop](previous-images/screenshots/09-reviews-desktop.png) | ![Reviews before, mobile](previous-images/screenshots/09-reviews-mobile.png) |
| **After** | ![Reviews after, desktop](new-images/screenshots/09-reviews-desktop.png) | ![Reviews after, mobile](new-images/screenshots/09-reviews-mobile.png) |

## 9. OEM Compatible strip: logos → manufacturer names

**Where:** the dark "OEM Compatible" strip right under the About section. Desktop and mobile.

The strip now matches the one on <https://lagrinding.com/>: each manufacturer is shown as its **name in text**, not as a logo.

| | Before | After (same as lagrinding.com) |
|---|---|---|
| Cells | 8 white manufacturer logos | 8 names: Caterpillar · Vermeer · Bandit · Morbark · Rayco · Fecon · Bobcat · Carlton |
| Type | — | Barlow Condensed, bold, 20 px, uppercase, white at 85% |
| Desktop | 1 row of 8 cells | 1 row of 8 cells, 130 px tall |
| Mobile | 2 rows of 4 logos | 4 rows of 2 names, 70 px tall |
| Links | Each cell → the shop filtered by that machine make | unchanged |
| Hover | Cell turns white | Cell turns white and the name turns dark, so it stays readable |

The 8 strip logos are kept in [`previous-images/assets/`](previous-images/assets/) (`oem-strip-logo-*.png`). This page no longer uses them.
The functional HTML already had the text version, because it is a copy of lagrinding.com.

**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) step 9.

| | Desktop | Mobile |
|---|---|---|
| **Before** | ![OEM strip before, desktop](previous-images/screenshots/11-oem-strip-desktop.png) | ![OEM strip before, mobile](previous-images/screenshots/11-oem-strip-mobile.png) |
| **After** | ![OEM strip after, desktop](new-images/screenshots/11-oem-strip-desktop.png) | ![OEM strip after, mobile](new-images/screenshots/11-oem-strip-mobile.png) |

## 10. Shop by OEM grid: logos removed, names only

**Where:** the white "Shop by OEM" section (17 manufacturer cards). Desktop and mobile.

Like the strip in change 9, the grid now matches the "Shop by OEM" section on <https://lagrinding.com/>: each card shows **only the manufacturer name**, with no logo.

| | Before | After (same as lagrinding.com) |
|---|---|---|
| Cards | 17 cards, gray logo + name under it | 17 cards, name only, centered: Caterpillar · Vermeer · Bandit · Morbark · Rayco · Fecon · Bobcat · Carlton · FAE · Takeuchi · Cumberland · Nelmor · Rapid · Sweed · Vecoplan · Polar Mohr · Greenteeth |
| Type | Barlow Condensed 600, 18 px | Barlow Condensed **700, 22 px**, uppercase, letter-spacing 0.03em, navy #0B2A4A |
| Desktop | 6 per row, 146 px tall | 6 per row, **100 px** tall |
| Mobile | 2 per row, logo + name | 2 per row, **88 px** tall |
| Links | Each card → the shop filtered by that machine make | unchanged |

The logo files stay in [`assets/uploads/`](assets/uploads/) (`oem-*.png` / `.svg`); some are still used by other sections.
The functional HTML already had the name-only cards, because it is a copy of lagrinding.com.

**Code:** [`tools/arizona.mjs`](tools/arizona.mjs) step 10.

| | Desktop | Mobile |
|---|---|---|
| **Before** | ![Shop by OEM before, desktop](previous-images/screenshots/12-shop-by-oem-desktop.png) | ![Shop by OEM before, mobile](previous-images/screenshots/12-shop-by-oem-mobile.png) |
| **After** | ![Shop by OEM after, desktop](new-images/screenshots/12-shop-by-oem-desktop.png) | ![Shop by OEM after, mobile](new-images/screenshots/12-shop-by-oem-mobile.png) |

## 11. Logos: summary

| Where | Before | After |
|---|---|---|
| Shop by Category, catalog card | L.A. Grinding logo (cropped photo) | Arizona Grinding logo, black, transparent ([change 4](#4-shop-by-category-catalog-card-image)) |
| Footer | L.A. Grinding logo, white | Arizona Grinding logo, white, transparent, same size ([change 6](#6-footer-logo)) |
| OEM Compatible strip | 8 manufacturer logos | manufacturer names in text, like lagrinding.com ([change 9](#9-oem-compatible-strip-logos--manufacturer-names)) |
| Shop by OEM grid | 17 cards with logo + name | name only, like lagrinding.com ([change 10](#10-shop-by-oem-grid-logos-removed-names-only)) |
| Header | L.A. Grinding + Arizona Grinding logos | unchanged |

## 12. What was NOT changed, on purpose

- **Header logo image:** it shows both L.A. Grinding and Arizona Grinding. It is an image, not text, and wasn't part of the request.
- **"As a member of the L.A. Grinding family"** in the Arizona block (change 5): it is copied verbatim from the reference page.
- **Links:** every link still points to lagrinding.com (shop, products, services, forms).
- **Everything else:** the rest of the page, its layout and its behavior.
