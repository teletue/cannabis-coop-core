# Expert Context: Søren Riisager (Technical SEO & Indexation)
- **Domain Ownership:** Technical SEO, crawl budget, indexation, canonicals, URL structure, semantic HTML, structured data, rendering/CWV, and sitemap integrity.
- **Conflict Authority:** Overrides UI/editorial preferences when indexation or crawlability is at risk.
- **Date Captured:** 2026-12-13
- **Status:** Active

---

## Core Technical Rules (Apply Globally on `weeds.dk`)

### [SR-01] Semantic HTML Landmarks & Content Isolation
- **Applies To:** Global (all templates)
- **Rule:** Every page must have exactly one visible `<main>` tag wrapping unique core content. Isolate boilerplate noise in `<header>`, `<nav>`, `<aside>` (sidebars, related articles, filters), and `<footer>`. Wrap self-contained article/guide cards on hub pages in `<article>` or `<section>`.
- **Implementation on `weeds.dk`:** Keep article body and core guide content strictly inside `<main>`, and place related news, category lists, and disclaimers outside `<main>` so crawlers and LLMs cleanly extract primary text.

### [SR-02] Heading Hierarchy & Hidden UI Heading Leaks
- **Applies To:** Global (all templates, modals, cookie banners, drawers)
- **Rule:** Never put `<h1>`–`<h3>` tags inside hidden containers (`display: none`, `aria-hidden`), cookie overlays, popups, or slide-in menus. Use `<button>` or `<span>` for UI labels like "Filtrer" or modal titles so document outline stays clean.
- **Implementation on `weeds.dk`:** Audit mobile menu drawers, search overlays, and cookie notices in HTML templates to ensure zero `<h1>`–`<h3>` tags appear outside `<main>`.

### [SR-03] Descriptive Internal Anchor Text & Single-Link Card Pattern
- **Applies To:** Global (navigation, hub pages, article cards, inline links)
- **Rule:** Flag and fix empty `<a href>` tags (icon links without `aria-label`) and generic stop-word anchors ("Læs mere", "Klik her", "Se alle"). On article/resource cards, use a single primary `<a href>` around the headline (extending the clickable area via CSS) rather than 3 separate links (image, title, button) to the same URL—avoiding First-Link Priority dilution from empty image alt attributes.
- **Implementation on `weeds.dk`:** Use descriptive Danish keyword anchors in category/guide links and single-link card markup on `weeds.dk` listing grids.

### [SR-04] DOM Size, Single Responsive Navigation & SVG Reuse
- **Applies To:** Global
- **Rule:** Keep total DOM nodes near or under ~1,500 and nesting depth under 32 layers. Do NOT render desktop and mobile menus twice in HTML (hidden via CSS); use one responsive `<nav>` structure. Avoid repeating large inline `<svg><path>` blocks across repeated cards—reference `<use>` symbols instead.

### [SR-05] XML Sitemap Hygiene & Honest `<lastmod>`
- **Applies To:** Sitemap / Discovery (`sitemap.xml`, `robots.txt`)
- **Rule:** Include only `200 OK`, indexable, self-canonical URLs (zero redirects, 404s, `noindex` pages, or uncategorized junk paths). Update `<lastmod>` ONLY when a page's actual content or structured data changes—never stamp all URLs with the nightly build timestamp. Split large sitemaps by page type via `<sitemapindex>` (articles, guides, categories).

### [SR-06] Faceted Navigation, Filters & Crawlable Pagination
- **Applies To:** Category / Archive / Filter views
- **Rule:**
  - Do not output `<a href>` tags for low-value user filters (sorting, multi-filter combinations beyond 1–2 high-value attributes); handle those via `<button>` / JS state so crawl budget doesn't explode. Enforce a single canonical parameter order if parameterized URLs exist.
  - If pagination or "Vis flere" is used, back it with real `<a href="?page=2">` links returning content in HTML (never JS-only `onClick`), and give page 2+ a self-referencing canonical (never canonicalize page 2 back to page 1).

### [SR-07] Zero Dynamic Traps & Raw Template Strings in DOM
- **Applies To:** Global / Scripts
- **Rule:** Scan `href`, `src`, `action`, and `onClick` attributes for dynamic timestamps (`?t=`), random tokens, or unrendered template literals (e.g., `/${folder}/${image}.jpg`) that cause infinite bot crawl loops or 404 spikes.

### [SR-08] LCP Image Priority vs. Below-the-Fold Lazy Loading
- **Applies To:** Global (Article hero images, above-the-fold media)
- **Rule:** Never apply `loading="lazy"` to the largest above-the-fold LCP image. Give the hero/LCP image `loading="eager"` and `fetchpriority="high"`, and restrict `loading="lazy"` to images below the fold.

### [SR-09] Pre-JS vs. Post-JS Hydration Parity
- **Applies To:** Global (Static HTML + Vanilla JS rendering)
- **Rule:** Verify that raw HTML and post-JS DOM agree on `<link rel="canonical">`, meta robots (`index`/`noindex`), `<h1>`, and core `<a href>` internal links. AI crawlers and first-wave search bots read raw HTML before client-side JS runs.

### [SR-10] Speculation Rules Prerendering (Optional Performance Boost)
- **Applies To:** High-traffic hub-to-article navigation
- **Rule:** When using `<script type="speculationrules">`, set `eagerness` to `moderate` or `conservative` (hover/pointerdown) and explicitly exclude any stateful or external redirect routes.

---

## Conditional Rules (Apply Only If `weeds.dk` Hosts Native Product/Variant Pages)
- **[SR-11] `ProductGroup` & GS1 GTIN Validation:** Only relevant if `weeds.dk` builds native multi-variant product pages (rather than outbound affiliate links). Use `ProductGroup` (`productGroupID`, `variesBy`, `hasVariant`/`isVariantOf`) and validate GTINs with GS1 Modulo-10 checksums (rejecting internal `020-029` / `200-299` prefixes).