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

### [SR-12] Internal Link Equity, Deep Pagination Lifting & Anti-Orphan Hub-and-Spoke Architecture
- **Applies To:** Global (site architecture, `/shop`, `/guides`, `/nyheder`, category hubs, articles & product pages)
- **Context & Principle:** There is no literal "magic 3-click rule" in Google—pages at depth 4–5 can still rank well if supported by strong, relevant internal links. In practice, however, pages starved of links from primary hubs suffer low internal PageRank, infrequent crawling, higher risk of *"Crawled – currently not indexed"*, and poor reachability for AI crawlers.
- **Rule (Three Mandatory Audit Checks):**
  1. **Surface Deep Commercial Pages Without Bloating `<nav>`:** Never bury important categories, brand/pillar pages, or top products on pagination pages 5–8 (or only inside `sitemap.xml`). Elevate them through category hubs, featured/related modules, and breadcrumbs—never by stuffing hundreds of links into the top megamenu (preserve `[SR-04]` DOM/nav limits).
  2. **Hunt Orphan & Near-Orphan Pages:** An XML sitemap aids URL discovery (`[SR-05]`), **never** contextual relevance or priority. Identify and eliminate indexable pages with 0 internal links (orphans) or only a single weak link from an old post (near-orphans), giving them meaningful internal links and descriptive anchor text (`[SR-03]`).
  3. **Contextual Hub-and-Spoke Cross-Linking:** Connect guides (`/guides/*`), editorial/advisory articles (`/nyheder/*`, `/historie/*`), category hubs (`/nyheder/kategori/*`, `/guides/kategori/*`), and top shop products (`/shop/*`) bidirectionally using descriptive, contextual anchor texts instead of leaving pages as isolated islands.
- **Implementation on `weeds.dk`:** Ensure every product in `/shop/[slug]` is surfaced from `/shop` and relevant guide/article hubs (`ArticleFooter`, category blocks), every guide/article links to its category hub and relevant commercial/educational spokes with descriptive Danish anchors, and high-priority commercial/editorial pages are reachable via clean hubs rather than deep pagination alone.

### [SR-13] HTTP Conditional Caching, ETag / Last-Modified & 304 Not Modified Efficiency
- **Applies To:** Global (server HTTP responses & Vercel CDN headers for public product pages, categories, guides, and articles)
- **Context & Principle:** When Googlebot or an AI crawler revisits an unchanged URL, rebuilding full HTML from the database and sending ~300 KB with `HTTP 200 OK` every time wastes server CPU and crawl budget. Returning valid `ETag` / `Last-Modified` validators allows bots sending conditional requests to receive an empty `HTTP 304 Not Modified` in milliseconds (`0` body bytes transferred), letting crawlers move quickly to deeper or newly updated pages.
- **Rule (Three Mandatory Audit Checks):**
  1. **Presence of `ETag` / `Last-Modified`:** Verify that public product pages (`/shop`, `/shop/[slug]`), category hubs (`/nyheder/kategori/*`, `/guides/kategori/*`), and editorial/guide pages emit valid validation headers (`ETag` and/or `Last-Modified`) in their HTTP responses.
  2. **Conditional Request Test (`If-None-Match` / `If-Modified-Since`):** Send a follow-up request with `If-None-Match: <ETag>` (and verify header inspection when auditing) to confirm the server/edge actually returns `HTTP 304 Not Modified` rather than ignoring the header and returning `200 OK` every time.
  3. **Edge CDN & `Cache-Control` Policy:** Verify that static and semi-static public pages serve sensible edge caching rules (e.g., `s-maxage` / `stale-while-revalidate`) instead of defaulting the entire site to `no-store, no-cache` (reserve `no-store` / `private` strictly for `/admin/*`, `/api/*`, and `/checkout*`).
- **Implementation on `weeds.dk`:** Audit live response headers on `/`, `/shop`, `/shop/[slug]`, `/nyheder`, and `/guides/*` (noting where `force-dynamic` or `headers()` / cookies override Vercel edge caching) and test `If-None-Match` parity before shipping caching or proxy changes.

---

## Conditional Rules (Apply Only If `weeds.dk` Hosts Native Product/Variant Pages)
- **[SR-11] `ProductGroup` & GS1 GTIN Validation:** Only relevant if `weeds.dk` builds native multi-variant product pages (rather than outbound affiliate links). Use `ProductGroup` (`productGroupID`, `variesBy`, `hasVariant`/`isVariantOf`) and validate GTINs with GS1 Modulo-10 checksums (rejecting internal `020-029` / `200-299` prefixes).