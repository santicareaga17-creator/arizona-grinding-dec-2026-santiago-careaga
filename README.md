# Arizona Grinding — homepage — December 2026 — Santiago Careaga

The **Arizona Grinding** version of the L.A. Grinding homepage (<https://lagrinding.com/>).
It turns the shared L.A. Grinding / Arizona Grinding homepage into a page about the Phoenix, Arizona location.

**Every change is documented step by step in [CHANGES.md](CHANGES.md)**, with exact before/after texts, image files and screenshots for desktop and mobile.

## Quick links

| What | Where |
|---|---|
| Live site (Vercel) | <https://la-grinding-homepage-visit-az.vercel.app> |
| Full change log | [CHANGES.md](CHANGES.md) |
| Images and screenshots **before** the changes | [previous-images/](previous-images/) |
| Images and screenshots **after** the changes | [new-images/](new-images/) |
| Reference page the Arizona blocks were copied from | <https://lagrinding.com/arizona-grinding/> |
| Arizona Grinding on Google Maps | <https://share.google/zYBt0QvWYvKDJFkBJ> |
| Offline, clickable copy of the page | [functional-html/](functional-html/) |

## The changes at a glance

All of them apply to **desktop and mobile**.

| # | Section | What changed | Details |
|---|---|---|---|
| 1 | Hero banner, slide 05 | "Based in California, Arizona & Nevada" → **"Visit Us!"**: 319 W. Lone Cactus, Unit #D · Phoenix, AZ 85027 · 623-780-9134, with a new Phoenix building background | [→](CHANGES.md#1-hero-banner-slide-05-visit-us-phoenix) |
| 2 | Hero banner, slide 06 | Burbank "Visit Us!" slide **removed**; the carousel now has 5 slides | [→](CHANGES.md#2-hero-banner-slide-06-burbank-removed) |
| 3 | About section | Headline "L.A. Grinding is…" → "Arizona Grinding is…"; badge "Over 120 years of experience" → "Based in Phoenix, Arizona for over 25 years." | [→](CHANGES.md#3-about-section-headline-and-badge) |
| 4 | Shop by Category | Catalog card image → **Arizona Grinding logo in black** | [→](CHANGES.md#4-shop-by-category-catalog-card-image) |
| 5 | 3 Locations | Section replaced by the two Arizona Grinding blocks from <https://lagrinding.com/arizona-grinding/>, with the Google Map | [→](CHANGES.md#5-3-locations-section-replaced-by-the-arizona-grinding-blocks--map) |
| 6 | Footer | Logo → **Arizona Grinding logo in white**, same size | [→](CHANGES.md#6-footer-logo) |
| 7 | Whole page | Every "L.A. Grinding" text → "Arizona Grinding" (table of every occurrence) | [→](CHANGES.md#7-every-la-grinding-text-changed-to-arizona-grinding) |
| 8 | Reviews | Reviews replaced by the 8 Arizona Grinding Google reviews, verbatim, each linked to a real product or service | [→](CHANGES.md#8-google-reviews-replaced-with-arizona-grindings-reviews) |
| 9 | OEM Compatible strip | Manufacturer **logos → names in text**, same as on lagrinding.com | [→](CHANGES.md#9-oem-compatible-strip-logos--manufacturer-names) |
| 10 | Shop by OEM grid | The 17 cards lose their **logos**: name only, same as on lagrinding.com | [→](CHANGES.md#10-shop-by-oem-grid-logos-removed-names-only) |

## Before / after (desktop)

| Before | After |
|---|---|
| ![Hero slide 05 before](previous-images/screenshots/02-hero-slide-05-desktop.png) | ![Hero slide 05 after](new-images/screenshots/02-hero-slide-05-desktop.png) |
| ![About before](previous-images/screenshots/04-about-headline-and-badge-desktop.png) | ![About after](new-images/screenshots/04-about-headline-and-badge-desktop.png) |
| ![Shop by Category before](previous-images/screenshots/07-shop-by-category-catalog-card-desktop.png) | ![Shop by Category after](new-images/screenshots/07-shop-by-category-catalog-card-desktop.png) |
| ![3 Locations before](previous-images/screenshots/08-locations-section-desktop.png) | ![Arizona blocks after](new-images/screenshots/08-locations-section-desktop.png) |
| ![Reviews before](previous-images/screenshots/09-reviews-desktop.png) | ![Reviews after](new-images/screenshots/09-reviews-desktop.png) |
| ![OEM strip before](previous-images/screenshots/11-oem-strip-desktop.png) | ![OEM strip after](new-images/screenshots/11-oem-strip-desktop.png) |
| ![Shop by OEM before](previous-images/screenshots/12-shop-by-oem-desktop.png) | ![Shop by OEM after](new-images/screenshots/12-shop-by-oem-desktop.png) |
| ![Footer before](previous-images/screenshots/10-footer-desktop.png) | ![Footer after](new-images/screenshots/10-footer-desktop.png) |

The mobile screenshots are in the same folders, ending in `-mobile.png`, and in [CHANGES.md](CHANGES.md).

## What's in this repository

```
.
├── README.md               ← you are here
├── CHANGES.md              ← every change, step by step
├── previous-images/
│   ├── assets/             ← image files that were replaced or removed
│   └── screenshots/        ← each changed section BEFORE, desktop + mobile
├── new-images/
│   ├── assets/             ← image files that were added
│   └── screenshots/        ← each changed section AFTER, desktop + mobile
├── functional-html/        ← offline, clickable copy of lagrinding.com with the same changes
├── tools/
│   ├── build.mjs           ← builds the original homepage into dist/
│   ├── visit-az.mjs        ← change 1: hero slide 05
│   ├── arizona.mjs         ← changes 2 to 10, one numbered step each
│   ├── az-reviews.json     ← the 8 Google reviews and the product each one links to
│   ├── az-ref.html         ← the two blocks copied from /arizona-grinding/
│   ├── arizona-blocks/     ← how those blocks and their CSS were extracted
│   └── functional-html/    ← the same changes, applied to the functional HTML
├── assets/                 ← site images, CSS (az-ref.css = Arizona blocks), JS
├── design-source/          ← the original design handoff the page is built from
└── docs/original-build-readme.md  ← how the original build pipeline works
```

## Run it

### Vercel site

Requires Node.js 18 or later. There are no dependencies to install.

```bash
npm run build
```

`npm run build` writes the page to `dist/`. It runs the original build (`tools/build.mjs`), then `tools/visit-az.mjs` and `tools/arizona.mjs`.
Each step stops the build with an error if the HTML it edits isn't exactly what it expects, so a design change can't silently break the Arizona page.

```bash
npm run dev
```

`npm run dev` builds and serves the page locally.

Vercel runs `npm run build` and publishes `dist/` (see `vercel.json`). The Vercel project is `la-grinding-homepage-visit-az`.

### Functional HTML (offline)

Double-click `functional-html/Open Arizona Grinding.command` (Mac), or run:

```bash
python3 functional-html/serve.py
```

It opens at `http://127.0.0.1:8765/`. Make the window narrow, or use your browser's device mode at 390 px, to see the mobile version.

- **Works offline:** menus, the hero slider, carousels and the reviews widget.
- **Needs the real WordPress site:** search suggestions, the cart and forms.
- **Needs internet:** the Google Map.

Analytics, tag managers, pixels and reCAPTCHA were removed so the copy doesn't send data to the live site's statistics.

## Author

Santiago Careaga — December 2026.

The site's photography, logos and copy belong to L.A. Grinding Company; see [LICENSE](LICENSE).
