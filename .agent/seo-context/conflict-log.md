# Technical SEO Conflict & Outdated-Advice Log (`weeds.dk`)

Purpose: Track clashing recommendations (between Søren Riisager's technical rules, Martin's UI/editorial context, and platform documentation) as well as potentially outdated or stack-mismatched instructions instead of silently dropping or overwriting them.

Format for entries:
- **Date / ID**
- **Sources Involved**
- **Affected Files / Rules**
- **Description & Architectural Impact**
- **Status / Resolution**

---

## [CONF-001] 2026-12-13 — Stack Reference Mismatch (`static HTML/Tailwind/JS` & `vercel.json` vs. Next.js 16 App Router)
- **Sources Involved:** `.agent/rules/technical-seo-guardian.md` (lines 13, 21) & `.agent/seo-context/soren-riisager-technical.md` (`[SR-09]`) vs. actual `cannabis-coop-core` repository architecture.
- **Affected Files / Rules:** `technical-seo-guardian.md`, `soren-riisager-technical.md` (`[SR-09]`), `next.config.ts`, `src/app/`.
- **Description & Architectural Impact:** The rules describe `weeds.dk`'s stack as `"static HTML/Tailwind/JS"` and `"vercel.json"`, whereas the main application is built on **Next.js 16 App Router** (`src/app/`, Server/Client Components, `next.config.ts`, `src/proxy.ts`). Only `/notesbogen` (`public/notesbogen/index.html`, governed separately by `lov.md` and unlinked from public navigation) is static HTML + Vanilla JS. Søren Riisager's rules (`[SR-01]`–`[SR-11]`) remain fully valid and active when applied to Next.js SSR/SSG HTML output, `Metadata` API, `sitemap.ts`/`robots.ts`, and `<img>`/`next/image` attributes.
- **Status / Resolution:** Flagged (not silently rewritten). Awaiting user/Søren confirmation if phrasing in `.agent/rules/technical-seo-guardian.md` and `[SR-09]` should be updated to explicitly reflect Next.js 16 App Router.

---

## [CONF-002] 2026-12-14 — `FAQPage` JSON-LD Rich Results Deprecation vs. GEO Citation Value
- **Sources Involved:** `.agent/seo-context/matti-ljungberg-seo-visibility` (Phase 2.5: JSON-LD Schema) vs. current Google Search rich-result documentation (August 2023 deprecation).
- **Affected Files / Rules:** `matti-ljungberg-seo-visibility` (Phase 2.5), planned FAQ / guide schemas.
- **Description & Architectural Impact:** Matti recommends deploying `FAQPage` JSON-LD on structured Q&A pages. Since August 2023, Google Search restricts `FAQPage` rich results in classic SERPs primarily to well-known authoritative government and health websites, so `weeds.dk` should **not** expect expandable FAQ rich snippets in Google Search. However, valid `FAQPage` schema matching visible on-page Q&A remains permitted (not penalized) and aids structured entity/answer parsing for AI engines.
- **Status / Resolution:** Flagged. Implement `FAQPage` only where matching visible Q&A exists for GEO machine readability, without relying on it for Google SERP rich snippets.

---

## [CONF-003] 2026-12-14 — Matti Phase 4.2 Lead-Gen CTA Box & Comparison-Site Patterns vs. `vogteren.md` & `weeds.dk` Storefront
- **Sources Involved:** `.agent/seo-context/matti-ljungberg-seo-visibility` (Phase 2.5 `Service`/`AggregateOffer`, Phase 4.2 7-part CTA Box, Phase 4.4 Google Business Profiles) vs. `vogteren.md` + `weeds.dk` cooperative shop architecture.
- **Affected Files / Rules:** `matti-ljungberg-seo-visibility`, `vogteren.md`, `/guides/*`, `/shop`.
- **Description & Architectural Impact:** Matti's skill embeds patterns from service/lead-gen marketplaces (`Service` schema with `areaServed`, *"Get [outcome]..."*, *"100% free · Fast response · Done in 5 min"*, *"Why comparing saves money"*, local Google Business Profiles). Applying *"Get [outcome]"* phrasing directly on `weeds.dk` violates `vogteren.md` (prohibition on implied therapeutic/medical outcomes) and misaligns with a cooperative direct storefront / editorial publication.
- **Status / Resolution:** Flagged for **Martin** (UI/editorial) and **Søren Riisager** (schema choice: `Organization` + `WebSite` + `Article`/`ScholarlyArticle`/`BreadcrumbList` + `ItemList`/`Product` instead of `Service`).

---

## [CONF-004] 2026-12-14 — Missing `.md` Extension on `matti-ljungberg-seo-visibility`
- **Sources Involved:** `.agent/seo-context/matti-ljungberg-seo-visibility`
- **Affected Files / Rules:** `.agent/seo-context/`
- **Description & Architectural Impact:** File was saved without `.md` extension (`matti-ljungberg-seo-visibility` instead of `matti-ljungberg-seo-visibility.md`), which can prevent Markdown/skill auto-discovery tools that filter by `*.md` from loading it automatically.
- **Status / Resolution:** Flagged; left untouched until user confirms renaming to `.md`.
