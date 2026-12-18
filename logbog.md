# SKYGGESPOR // OPERATIONEL LOG
Her deklareres alle systemiske ændringer før de eksekveres. Koden rører ikke sig selv, før intentionen er skrevet i sten.

---
**20. oktober 2026 - 08:29 - INITIALISERING**
* **Opgave:** Oprettelse af log-system.
* **Filer berørt:** lov.md, logbog.md.
* **Arkitektonisk konsekvens:** Kontroltårn etableret. Agenten er nu tvunget til at deklarere intention forud for eksekvering. Invarianter bevaret.
---
**20. oktober 2026 - 14:30 - NOTESBOGEN INDTAGER HOVEDSITTET**
* **Opgave:** Integration af den statiske noir-notesbog (index.html fra web_2.0) på weeds.dk som /notesbogen, med samme anonyme funktionalitet som øvrige offentlige sider: sessions- og besøgstælling (10-minutters inaktivitetsvindue, DNT-respekt) mod /api/session-count og /api/page-view.
* **Filer berørt:** public/notesbogen/index.html (ny), lov.md (ny), logbog.md (denne fil), AGENTS.md.
* **Arkitektonisk konsekvens:** Siden forbliver ren HTML + Vanilla JS + Tailwind via CDN, serveret statisk fra public/. Ingen framework, intet build-step trænger sig ind herfra. Honeypot og append-only-strukturen står urørt. Koden rører sig i mørke, tæller fodspor, og lader de levende være i fred. Invarianter bevaret.
---
**20. oktober 2026 - 14:36 - DEN RENE ADRESSE**
* **Opgave:** Give notesbogen en ren URL (/notesbogen) i stedet for /notesbogen/index.html. Next.js' trailingSlash-mekanik ville ellers omdirigere mappen til en blindgyde.
* **Filer berørt:** next.config.ts.
* **Arkitektonisk konsekvens:** En stille rewrite sender /notesbogen direkte til den statiske fil — intet build-step, ingen ændring af selve dokumentet. Adressen bliver ren; maskinen ser ikke forskel. Invarianter bevaret.
---
**20. oktober 2026 - 14:41 - ET DØRSKILT TIL MØRKET**
* **Opgave:** Notesbogen holdt sig for godt skjult — selv ejermanden kunne ikke finde døren ind. Tilføjelse af et link (»Notesbogen«) i footerens Explore-spalte, så siden kan findes fra alle offentlige sider uden at bryde dens anonyme karakter.
* **Filer berørt:** src/components/layout/Footer.tsx.
* **Arkitektonisk konsekvens:** Ingen chrome omvendt: selve notesbogen røres ikke. Kun et diskret dørskilt udefra. Invarianter bevaret.
---
**20. oktober 2026 - 14:52 - SKILT I TOPPEN**
* **Opgave:** Én footer var næppe nok. Tilføjelse af »Notesbogen« i topnavigationen ved siden af Journal og Shop, så siden kan nås direkte fra hjemmesidens header.
* **Filer berørt:** src/components/layout/Navigation.tsx.
* **Arkitektonisk konsekvens:** Samme mønster som eksisterende links inkl. aktiv-tilstand. Selve notesbogen forbliver chrome-fri; kun dørskilte derudefra. Invarianter bevaret.
---
**20. oktober 2026 - 14:56 - HJEMMESIDENS FORFALSKNING AF SIG SELV**
* **Opgave:** Linket kom ikke frem på forsiden. Årsagen lå gravet ned i mørket: hjemmesiden (src/app/page.tsx) har sin egen inline navigation og footer kopieret — den bruger ikke den delte Navigation-komponent. Tilføjelse af »Notesbogen« i hjemmesidens egen header og footer ved siden af Journal og Shop.
* **Filer berørt:** src/app/page.tsx.
* **Arkitektonisk konsekvens:** To kopier af samme navigation eksisterer nu igen i parallel. Ikke smukt, men sandt. Invarianter bevaret.
---
**20. oktober 2026 - 15:04 - SLUTNINGEN AF PARALLELLEN**
* **Opgave:** Hjemmesidens egenhændigt vedligeholdte navigation og footer skrottes til fordel for de delte komponenter (Navigation, Footer). Samme links, samme opførsel — én sandhed i mørket frem for to løgne.
* **Filer berørt:** src/app/page.tsx.
* **Arkitektonisk konsekvens:** Fremtidige ændringer i navigationen slår igennem overalt. Hjemmesidens copyright-år stoppes i evig 2024 og følger nu tiden. Notesbogen røres ikke. Invarianter bevaret.
---
**20. oktober 2026 - 15:18 - VEJEN HJEM**
* **Opgave:** Tilføjelse af en diskret brødkrumme i gråt på notesbogen — »weeds.dk // notesbogen« — så den forvildede læser kan finde tilbage til hovedsitet uden at forstyrre mørket.
* **Filer berørt:** public/notesbogen/index.html.
* **Arkitektonisk konsekvens:** Ren HTML, ingen framework, samme monokrome æstetik (grå skala fra sidens egen palet, tracking-widest, uppercase). Én <a> og ét mellemrum af skygge. Invarianter bevaret.
---
**20. oktober 2026 - 15:31 - TÆLLERNE DER GEMTE SIG**
* **Opgave:** Sidestatistikken (sessioner + sidevisninger) lå på /admin/dashboard, men ejermanden lander på /admin — en anden side, der aldrig har hørt om den. Udtræk af tabellen til en delt komponent (PageStats) og visning på begge admin-sider, så ingen skal lede.
* **Filer berørt:** src/components/PageStats.tsx (ny), src/app/admin/page.tsx, src/app/admin/dashboard/page.tsx.
* **Arkitektonisk konsekvens:** Én tabel, ét sæt SQL, to steder at se den. Ingen ændring i tælling eller API. Notesbogen røres ikke. Invarianter bevaret.
---
**20. oktober 2026 - 15:49 - DAGBOGEN BAG TÆLLERNE**
* **Opgave:** Totaler er ikke historie. Tilføjelse af daglig opdeling (dato × side) af sessioner og sidevisninger, samt CSV-eksport af den fulde dagbog fra admin. Admin-tabellen viser fortsat kun totaler — detaljerne hentes i eksporten.
* **Filer berørt:** migration_v2.5.sql (ny: page_daily_counts), src/app/api/page-view/route.ts, src/app/api/session-count/route.ts, src/app/api/admin/page-stats/export/route.ts (ny), src/components/PageStats.tsx.
* **Arkitektonisk konsekvens:** Hvert fodtrin tælles nu to steder i samme transaktion: totalen og dagen (UTC). Stadig ingen personoplysninger — kun sti, dato, tal. Eksporten står bag samme admin-cookie som resten af kontoret. Notesbogen røres ikke. Invarianter bevaret.
---
**20. oktober 2026 - 16:04 - KØBENHAVNERTID**
* **Opgave:** Dagsgrænsen i den daglige statistik flyttes fra UTC til Europe/Copenhagen, så et fodtrin kl. 00:30 dansk tid lander på den rigtige dato — også når sommertiden snyder.
* **Filer berørt:** src/app/api/page-view/route.ts, src/app/api/session-count/route.ts.
* **Arkitektonisk konsekvens:** CURRENT_DATE erstattes af (NOW() AT TIME ZONE 'Europe/Copenhagen')::date i de to INSERT-sætninger. Ingen skemaændring, ingen datamigrering — eksisterende rækker rører vi ikke. Notesbogen røres ikke. Invarianter bevaret.
---
**9. november 2026 - 12:49 - GUIDERNE: BRUG OG INDTAG**
* **Opgave:** Ny sektion /guides med to underafsnit, »Brug« og »Indtag«, inspireret af emnelisten i ejerens Google Sheet (cannigma.com/how-to). Indholdet kopieres IKKE — der skrives seks originale danske guides (opbevaring, decarboxylering, start lavt og gå langsomt, ordbog, vaporizer, røgfri alternativer) uden medicinske anprisninger og tilpasset dansk lovgivning. Kildesider angives som citations. Medicinske emner (dosering, bivirkninger, US-medicinkort) og ryge-/bong-/joint-guides er fravalgt af compliance-hensyn.
* **Filer berørt:** migration_v2.6.sql (ny: seks kladder i draft_articles med review_status 'pending_review', tags 'guide' + 'guide-brug'/'guide-indtag'), src/app/(media)/guides/page.tsx (ny hub), src/components/layout/Navigation.tsx og src/components/layout/Footer.tsx (link »Guides«).
* **Arkitektonisk konsekvens:** Intet publiceres automatisk — kladderne går gennem den eksisterende redaktionelle gang i /admin/drafts, og publicering kopierer dem til journal_articles med tags intakt. Hubben læser kun publicerede artikler via tag-match; ingen skemaændring. Migrationen er idempotent (ON CONFLICT (slug) DO NOTHING). Ingen ændring i tælling. Notesbogen røres ikke. Invarianter bevaret.
---

**9. november 2026 - 18:05 - FJERNELSE AF NOTESBOGEN-LINKS OG DATA**
* **Opgave:** Fjernelse af det offentlige link til /notesbogen fra websitets navigation og footer, samt sletning af registrerede tæller- og konverteringsdata for /notesbogen i databasen.
* **Filer berørt:** logbog.md (denne fil), src/components/layout/Navigation.tsx, src/components/layout/Footer.tsx, migration_v2.7_remove_notesbogen_data.sql (ny).
* **Arkitektonisk konsekvens:** Dørskiltene til notesbogen (topnavigation og footer) tages ned. Notesbogens fysiske eksistens og lov.md overholdes (filen i public/notesbogen røres ikke), men den er ikke længere linket fra websitet. Historiske tællerdata for /notesbogen i page_session_counts, page_daily_counts og conversions fjernes fra databasen. Invarianter bevaret.
---

**9. november 2026 - 18:12 - BILLEDER TIL PRODUKTER OG ARTIKLER**
* **Opgave:** Tilføjelse af billeder til alle produkter i kataloget og alle artikler i journalen, der hidtil manglede hero-billeder. Skræddersyede nordiske minimalistiske billeder genereret til produkterne og artiklerne, gemt i public/images/ og opdateret i databasen.
* **Filer berørt:** logbog.md (denne fil), public/images/products/*, public/images/articles/*, migration_v2.8_assign_images.sql (ny).
* **Arkitektonisk konsekvens:** Billeder serveres statisk fra public/images/ med fallback til Unsplash for øvrige forskningsartikler. Produkter opdateres i products-tabellen med deres respektive image_url, og journal_articles opdateres med hero_image_url. Invarianter bevaret.
---

**9. november 2026 - 18:18 - MEDIA HUB: KURATERET EKSTERNT CONTENT**
* **Opgave:** Oprettelse af ny Media Hub-sektion på weeds.dk (/media) samt tilhørende redaktionel administrationsside (/admin/media). Giver mulighed for at indsætte links til eksternt indhold (YouTube, Instagram, Facebook, TikTok, podcasts og webartikler), automatisk hente metadata (oEmbed / OpenGraph) og vise videoer og indhold direkte i et moderne responsivt feed med filtre og redaktørnoter.
* **Filer berørt:** logbog.md (denne fil), migration_v2.9_media_hub.sql (ny), src/app/api/admin/media/route.ts (ny), src/app/api/admin/media/preview/route.ts (ny), src/app/api/admin/media/[id]/route.ts (ny), src/app/admin/media/page.tsx (ny), src/app/admin/page.tsx, src/app/(media)/media/page.tsx (ny), src/components/layout/Navigation.tsx, src/components/layout/Footer.tsx.
* **Arkitektonisk konsekvens:** Ny tabel media_items i PostgreSQL. Admin-adgang beskyttet af eksisterende ADMIN_SECRET-cookie guard. Offentlig læsning på /media sker med server-rendering (force-dynamic). Responsiv indlejring uden tredjeparts tracking-forurening. Invarianter bevaret.
---

**10. november 2026 - 13:38 - REDAKTØRENS SIDE: PETER ØVIG KNUDSEN**
* **Opgave:** Oprettelse af ny redaktionel sektion /redaktoeren med det personlige essay »Bio over danske cannabis-legender: Peter Øvig Knudsen« på URL'en /redaktoeren/peterovigknudsen. Indeholder fuld tekstgengivelse, typografisk opsætning i magasin-stil med Lora-typografi, forfatterbio og redaktionel kontekst.
* **Filer berørt:** logbog.md (denne fil), src/app/(media)/redaktoeren/page.tsx (ny), src/app/(media)/redaktoeren/[slug]/page.tsx (ny), src/components/layout/Navigation.tsx, src/components/layout/Footer.tsx, public/images/articles/peterovigknudsen.jpg.
* **Arkitektonisk konsekvens:** Følger (media)-layoutet med ren Lora-serif og sans-chrome. Ingen ændring i tællersystem eller complianceregler. Invarianter bevaret.
---

**15. november 2026 - 07:28 - MEDIA HUB FORBEDRINGER: MØRK TEKST OG REDIGERINGSFUNKTION**
* **Opgave:** 1) Sikre mørk tekstfarve (text-stone-800) i alle inputfelter og tekstområder i Media Hub (/admin/media), så indtastet tekst og links ikke falder i ét med den hvide baggrund. 2) Tilføje inline redigeringsfunktion på mediekortene i admin-oversigten, så redaktørnoter, titel og status (published/hidden) kan redigeres og opdateres direkte via PATCH /api/admin/media/[id].
* **Filer berørt:** logbog.md (denne fil), src/app/admin/media/page.tsx, src/app/api/admin/media/[id]/route.ts.
* **Arkitektonisk konsekvens:** Forbedret UX for indholdskuratoren. PATCH-endepunktet opdateres til at tillade eksplicit overskrivning eller tømning af felter. Invarianter bevaret.
---

**15. november 2026 - 07:52 - BLÅ BOG & MEDIA DISCOVERY SCRAPER**
* **Opgave:** Udvidelse af Media Hub med en »Blå Bog« for personer og virksomheder (biografi, rolle, links) samt en automatisk web-scraper, der finder yderligere videoer og nyhedsartikler (YouTube + Google News RSS) for en given profil med ét-klik import til media_items.
* **Filer berørt:** logbog.md (denne fil), migration_v2.10_profiles.sql (ny), src/app/api/admin/profiles/route.ts (ny), src/app/api/admin/profiles/[id]/route.ts (ny), src/app/api/admin/profiles/[id]/discover/route.ts (ny), src/app/api/admin/media/route.ts, src/app/api/admin/media/[id]/route.ts, src/app/admin/media/page.tsx, src/app/admin/media/profiler/page.tsx (ny), src/app/admin/page.tsx, src/app/(media)/media/page.tsx, src/app/(media)/media/profiler/[slug]/page.tsx (ny), src/components/media/MediaFeed.tsx.
* **Arkitektonisk konsekvens:** Ny tabel profiles i PostgreSQL samt fremmednøgle profile_id på media_items (ON DELETE SET NULL). Scraperen kører udelukkende på eksisterende offentlige RSS/oEmbed/søge-endpoints på forespørgsel i admin og gemmer kun efter kuratorens eksplicitte godkendelse. Invarianter bevaret.
---



**15. november 2026 - 09:47 - FACEBOOK-LINK PÅ BLÅ BOG-PROFILER**
* **Opgave:** Tilføjelse af Facebook-link under sociale links på profiler i Blå Bog, både ved oprettelse og inline-redigering i `/admin/media/profiler` samt visning på den offentlige profilside `/media/profiler/[slug]`. Samtidig gøres Instagram og YouTube redigerbare i admin-editformularen.
* **Filer berørt:** logbog.md (denne fil), src/app/admin/media/profiler/page.tsx, src/app/(media)/media/profiler/[slug]/page.tsx.
* **Arkitektonisk konsekvens:** Bruger det eksisterende `social_links`-JSONB-felt i `profiles`-tabellen uden skemaændring. Invarianter bevaret.
---


**15. november 2026 - 14:23 - ÆGTE INSTAGRAM/FACEBOOK EMBEDS & PROFIL-KOBLING I MEDIA HUB**
* **Opgave:** 1) Understøtte Facebook Reels/videoer (`plugins/video.php`) og Instagram Reels/opslag korrekt i `/api/admin/media/preview`. 2) Rendere ægte `<iframe>`-embeds i `MediaFeed.tsx` for Instagram og Facebook (inkl. Reels), så indlejret indhold vises direkte under "Social & Reels". 3) Tilføje Blå Bog-profil-vælger ved oprettelse og redigering i `/admin/media`.
* **Filer berørt:** logbog.md (denne fil), src/app/api/admin/media/preview/route.ts, src/components/media/MediaFeed.tsx, src/app/admin/media/page.tsx.
* **Arkitektonisk konsekvens:** Eksisterende `embed_url`-kolonne anvendes direkte. Fallback-link ("Se kilde ↗") bevares i kortets footer. Invarianter bevaret.
---


**26. november 2026 - 11:45 - WEEDS NEWS EXTRACTOR SKILL I CMS**
* **Opgave:** Integrering af `src/lib/weeds-news-extractor-skill.md` i weeds.dk's CMS som en dedikeret arbejdsgang på `/admin/extractor` med genveje fra `/admin`, `/admin/inbox` og `/admin/signals/new`. Understøtter URL-hentning samt rå HTML/tekst, kører Gemini 2.5 Flash efter skillens regler (dansk oversættelse som standard med valgmulighed for originalsprog samt link til originalartikel), og kan gemme resultatet som enten Kladde (`draft_articles`) eller Råsignal (`raw_content_inbox`) samt kopieres som Markdown.
* **Filer berørt:** logbog.md (denne fil), src/lib/extractor.ts (ny), src/app/api/admin/extractor/route.ts (ny), src/app/api/admin/extractor/save/route.ts (ny), src/app/admin/extractor/page.tsx (ny), src/app/admin/page.tsx, src/app/admin/inbox/page.tsx, src/app/admin/signals/new/page.tsx.
* **Arkitektonisk konsekvens:** Genbruger eksisterende `GOOGLE_API_KEY` (`@google/generative-ai`) og `draft_articles`/`raw_content_inbox`-tabeller uden skemaændringer. Læser `src/lib/weeds-news-extractor-skill.md` som autoritativ regel-instruktion. Invarianter bevaret.
---


**26. november 2026 - 13:22 - OPRYDNING AF SKILL-OVERLAP OG REGELKONFLIKTER**
* **Opgave:** Afgrænsning og oprydning af overlappende og modstridende instruktioner fundet via `skill-overlap-auditor.md`: 1) Eksplicit scope på `lov.md` (`public/notesbogen/index.html`) og fjernelse af duplikeret log-disciplin. 2) Grænsesætning i `vogteren.md` mellem kommercielt e-handels-copy og ekstern journalistik (`weeds-news-extractor`). 3) Delegering i `instructions.md` til `vogteren.md`, `governance.skill.md` og `AGENTS.md` (`logbog.md`) uden duplikering.
* **Filer berørt:** logbog.md (denne fil), lov.md, vogteren.md, instructions.md.
* **Arkitektonisk konsekvens:** Ingen ændring i applikationskode; klarere ansvarsfordeling mellem projektets skill- og regelfiler. Invarianter bevaret.
---


**26. november 2026 - 14:00 - CONTENT PILLAR ROUTES: GUIDES, JOURNAL & BLÅ BOG PROFILER**
* **Opgave:** Implementering af centrale indholdssøjler for weeds.dk jf. opgavespecifikation: 1) `/guides/brug` (doseringsstige, interaktiv doseringstabel, sikkerhed & CYP450). 2) `/guides/indtag` (indtagelsesformer, biotilgængelighed, lipidabsorption). 3) `/journal` (videnskabs- og lovgivningsdesk med kategorifiltre, søgning og featured editorial). 4) `/media/profiler` & `/media/profiler/[slug]` (Blå Bog katalog med rolleinndeling, søgning og opdateret dynamisk profilvisning med brødkrummer).
* **Filer berørt:** logbog.md (denne fil), src/types/guides.ts (ny), src/types/profiler.ts (ny), src/types/journal.ts (ny), src/components/guides/TitrationLadder.tsx (ny), src/components/guides/DosingTable.tsx (ny), src/components/guides/SafetySection.tsx (ny), src/components/guides/MethodComparisonMatrix.tsx (ny), src/components/guides/BioavailabilityExplainer.tsx (ny), src/components/journal/JournalDesk.tsx (ny), src/components/profiler/ProfilerDirectory.tsx (ny), src/app/(media)/guides/brug/page.tsx (ny), src/app/(media)/guides/indtag/page.tsx (ny), src/app/(media)/journal/page.tsx, src/app/(media)/media/profiler/page.tsx (ny), src/app/(media)/media/profiler/[slug]/page.tsx, src/app/(media)/guides/page.tsx.
* **Arkitektonisk konsekvens:** Server Components med modulære Client Components til interaktive filtre og titreringsberegninger. Følger `vogteren.md` med striks compliance (ingen kurative påstande, fokus på fysiologi, receptorer og harm reduction). Invarianter bevaret.
---


**26. november 2026 - 16:07 - HISTORISK & JURIDISK DOSSIER (1930–1961)**
* **Opgave:** Implementering af det autoritative historiske og juridiske dossier »Cannabis-kriminaliseringens Historie (1930–1961): Fra bureaukrati i USA til global traktatprohibition« på `/historie/kriminalisering-1930-1961`. Omfatter 10 modulære sektioner (HeroBrief, interaktiv 13-punkts tidslinje, FBN-pivot, Gore Files & mediekampagne, Marihuana Tax Act 1937, LaGuardia-rapport & Boggs Act/1956, FN Enkeltkonvention 1961, 6-parts aktørtabel, dansk/europæisk retsvirkning og 9 primærkilder), sticky Table of Contents med Vanilla JS IntersectionObserver og komplet JSON-LD ScholarlyArticle struktureret data for GEO.
* **Filer berørt:** logbog.md (denne fil), src/app/(media)/historie/kriminalisering-1930-1961/page.tsx (ny), src/app/(media)/journal/page.tsx.
* **Arkitektonisk konsekvens:** Fuld statisk HTML-prærendering (SSG) sikrer øjeblikkelig læsbarhed for søgemaskiner og AI-crawlere uden klient-JavaScript. Nedarver layout, Lora-typografi og anonyme sessionsstatistikker. Invarianter bevaret.
---


**26. november 2026 - 16:30 - SPROGLIG HYGIEJNE: RETTELSE AF ENGELSK TITLE CASE / CAMEL CASE TIL KORREKT DANSK**
* **Opgave:** Normalisering af overskrifter, knapper, navigation, filtre, metablokke og tabeltekster til korrekt dansk retskrivning. Fjernelse af utilsigtet engelsk Title Case/Camel Case (hvor alle ord starter med stort) til dansk sætningskapitalisering (kun stort begyndelsesbogstav for første ord og egennavne).
* **Filer berørt:** logbog.md (denne fil), src/components/layout/Footer.tsx, src/app/(media)/historie/kriminalisering-1930-1961/page.tsx, src/app/(media)/journal/page.tsx, src/components/journal/JournalDesk.tsx, src/app/(media)/guides/brug/page.tsx, src/app/(media)/guides/indtag/page.tsx, src/app/(media)/guides/page.tsx, src/components/guides/TitrationLadder.tsx, src/components/guides/DosingTable.tsx, src/components/guides/SafetySection.tsx, src/components/guides/MethodComparisonMatrix.tsx, src/components/guides/BioavailabilityExplainer.tsx, src/app/(media)/media/page.tsx, src/app/(media)/media/profiler/page.tsx, src/app/(media)/media/profiler/[slug]/page.tsx, src/components/profiler/ProfilerDirectory.tsx, src/app/admin/page.tsx, src/app/admin/inbox/page.tsx, src/app/admin/signals/new/page.tsx, src/app/admin/extractor/page.tsx, src/lib/extractor.ts, src/lib/weeds-news-extractor-skill.md.
* **Arkitektonisk konsekvens:** Rent sproglig og typografisk tilretning; ingen ændringer i logik, dataskema eller ruter. Invarianter bevaret.
---


**30. november 2026 - 17:48 - ROTERENDE FAVICON (CANNABIS-TOPSKUD) PÅ WEEDS.DK**
* **Opgave:** Implementering af roterende favicon med udgangspunkt i det uploadede foto af cannabis-topskud. Generering af transparent, centreret animeret GIF (`public/favicon.gif`) samt højopløselig PNG (`public/favicon.png`), og tilføjelse af en ultra-letvægts klient-komponent (`RotatingFavicon.tsx`) i rod-layoutet (`src/app/layout.tsx`). Komponenten forudberegner frame-sekvens i hukommelsen (36 frames af 10 graders rotation, 20 fps / 1,8 s pr. fuld rotation) for 0% beregningstryk under rotation, understøtter alle browsere (Chromium/Edge/Safari/Firefox), og pauser øjeblikkeligt ved baggrundsfaner (`document.hidden`) samt respekterer `prefers-reduced-motion`.
* **Filer berørt:** logbog.md (denne fil), public/favicon.gif (ny), public/favicon.png (ny), public/favicon-32x32.png (ny), src/components/layout/RotatingFavicon.tsx (ny), src/app/layout.tsx.
* **Arkitektonisk konsekvens:** Nul forringelse af SSR eller ydeevne. Assetstørrelse under 50 KB. Ingen ændring i datamodeller eller ruter. Invarianter bevaret.
---


**30. november 2026 - 17:59 - FORCERET BROWSER-CACHE-BUSTING & FORUDBEREGNEDE FRAMES TIL ROTERENDE FAVICON**
* **Opgave:** Løsning af aggressiv browser-caching af favicons (Chromium/Safari cache i SQLite) og sikring af øjeblikkelig live-synlighed: 1) Forudberegning af 24 transparente rotationsframes direkte i en statisk frame-tabel (`src/components/layout/favicon-frames.ts`), så der er nul afhængighed af asynkron `new Image().onload` og nul race conditions. 2) Opdatering af `RotatingFavicon.tsx` til at rydde statiske modstridende favicon-links i DOM'en og tvinge Chromium til at genoptegne faneikonet via `replaceChild`. 3) Cache-busting versionsparameter (`?v=bud2026`) på metadata-ikoner i `src/app/layout.tsx` og `src/app/(media)/layout.tsx`.
* **Filer berørt:** logbog.md (denne fil), src/components/layout/favicon-frames.ts (ny), src/components/layout/RotatingFavicon.tsx, src/app/layout.tsx, src/app/(media)/layout.tsx, scripts/generate-favicon.js.
* **Arkitektonisk konsekvens:** Garanterer øjeblikkelig eksekvering og opdatering i alle browsere uanset tidligere cached `.ico`. Nul runtime canvas-beregning. Invarianter bevaret.
---


**4. december 2026 - 18:15 - NULSTILLING AF SIDESTATISTIK (SIDEFUNKTION FOR TÆLLEREN)**
* **Opgave:** Tilføjelse af en administrationsbeskyttet nulstillingsfunktion for sidestatistikken (`page_session_counts` og `page_daily_counts`), så både sidevisninger (`view_count`) og samlede tællere (sessioner + sidevisninger) kan nulstilles — enten samlet for hele sitet eller enkeltvis pr. side, med valgmulighed for også at rydde den daglige historik (CSV-dagbog). Integreres direkte i `PageStats`-komponenten på både `/admin` og `/admin/dashboard`.
* **Filer berørt:** logbog.md (denne fil), src/app/api/admin/page-stats/reset/route.ts (ny), src/components/PageStatsClient.tsx (ny), src/components/PageStats.tsx.
* **Arkitektonisk konsekvens:** Beskyttet bag eksisterende `ADMIN_SECRET`-cookie (`weeds_admin_token`), identisk med `/api/admin/page-stats/export`. Ingen skemaændringer og ingen ændringer i den offentlige anonyme tælling (`SessionCounter`, `/api/session-count`, `/api/page-view`) eller `/notesbogen`. Invarianter bevaret.
---


**6. december 2026 - 13:02 - PDF-UPLOAD TIL ARTIKEL, BLOG OG MEDIA PÅ /ADMIN/MEDIA**
* **Opgave:** Tilføjelse af PDF-upload og redaktionel generering på `/admin/media`, så en uploadet PDF-fil kan omdannes til enten en journal-artikel (`draft_articles` eller direkte `journal_articles`), et blogindlæg (`feltnoter`, som samtidig kobles live på `/blog` og `/blog/[slug]`) eller et medieopslag (`media_items` på `/media`). Bruger Gemini 2.5 Flash's indbyggede PDF-læsning (`inlineData`) under hensyntagen til `vogteren.md` (ingen ugodkendte medicinske anprisninger) og dansk retskrivning.
* **Filer berørt:** logbog.md (denne fil), src/lib/pdfContentGenerator.ts (ny), src/app/api/admin/media/pdf/route.ts (ny), src/app/api/admin/media/pdf/save/route.ts (ny), src/components/admin/PdfContentGenerator.tsx (ny), src/app/admin/media/page.tsx, src/components/media/MediaFeed.tsx, src/app/(media)/blog/page.tsx, src/app/(media)/blog/[slug]/page.tsx.
* **Arkitektonisk konsekvens:** Genbruger eksisterende tabeller (`draft_articles`, `journal_articles`, `feltnoter`, `media_items`) og `GOOGLE_API_KEY` uden databasemigrering. Begge nye API-ruter beskyttes bag eksisterende `weeds_admin_token`/`ADMIN_SECRET`-cookie, og filstørrelsen begrænses til 4 MB for kompatibilitet med Vercels serverless-grænse. Ingen ændring i tællersystem eller `/notesbogen`. Invarianter bevaret.
---


**9. december 2026 - 09:22 - SKIFT FAVICON TIL STATISK BILLEDE (FJERN ROTATION)**
* **Opgave:** Fjernelse af favicon-rotation og skift til rent statisk topskud-favicon (`public/favicon-32x32.png`, `public/favicon.png` og `src/app/favicon.ico`) på hele weeds.dk. Fjerner klient-komponenten `RotatingFavicon.tsx`, den forudberegnede base64-frame-tabel (`favicon-frames.ts`) og den animerede GIF (`public/favicon.gif`) samt opdaterer metadata-ikoner med frisk cache-busting (`?v=bud2026static`).
* **Filer berørt:** logbog.md (denne fil), src/app/layout.tsx, src/app/(media)/layout.tsx, src/components/layout/RotatingFavicon.tsx (slettet), src/components/layout/favicon-frames.ts (slettet), public/favicon.gif (slettet).
* **Arkitektonisk konsekvens:** Reducerer klient-bundle med ~50 KB og fjerner enhver klient-side timer/DOM-mutation i `<head>`. Ingen ændringer i ruter, datamodeller, tælling eller `/notesbogen`. Invarianter bevaret.
---


**10. december 2026 - 10:26 - LOKAL YOUTUBE-OVERVÅGNING & GEMINI-ANALYSE (`scripts/monitor-youtube.js`)**
* **Opgave:** Oprettelse af et lokalt Node.js-script (`scripts/monitor-youtube.js`) og npm-kommandoen `monitor:yt` til at overvåge godkendte YouTube-kanaler lokalt (for at undgå datacenter-blokering), hente de seneste 3 videoer pr. kanal via YouTube RSS, hente transskriptioner (`youtube-transcript`), analysere op til 15.000 tegn med Gemini (`@google/generative-ai`) til dansk referat (maks 4 linjer) og entity-ekstraktion (`person`, `club`, `brand`, `festival`), samt oprette/opdatere tabellerne `channels`, `videos` og `entities` i PostgreSQL.
* **Filer berørt:** logbog.md (denne fil), package.json, package-lock.json, migration_v2.11_youtube_monitor.sql (ny), scripts/monitor-youtube.js (ny).
* **Arkitektonisk konsekvens:** Køres udelukkende manuelt lokalt via `npm run monitor:yt` med projektets `.env`/`.env.local` (`DATABASE_URL` og `GOOGLE_API_KEY`). Opretter idempotent tabellerne `channels`, `videos` og `entities` hvis de ikke findes, uden at berøre eksisterende tabeller, tællere eller `/notesbogen`. Invarianter bevaret.
---


**10. december 2026 - 10:40 - LOKAL YOUTUBE-KANALOPDAGELSE (`scripts/discover-youtube.js`)**
* **Opgave:** Oprettelse af et lokalt Node.js-script (`scripts/discover-youtube.js`) og npm-kommandoen `discover:yt`, som søger efter europæiske cannabis-YouTube-kanaler (kultur, festivaler, klubber og community) på engelsk, tysk og spansk via `youtube-sr`, deduplicerer og tjekker mod eksisterende rækker i `channels`, vurderer relevans med Gemini (`{ "relevant": true|false, "reason": "..." }`) og indsætter godkendte kandidater med `status = 'pending'`. Fælles env-, pool-, tabel- og Gemini-hjælpere udtrækkes samtidig til `scripts/youtube-shared.js`, så `monitor-youtube.js` og `discover-youtube.js` deler samme opsætning uden duplikering.
* **Filer berørt:** logbog.md (denne fil), package.json, package-lock.json, scripts/youtube-shared.js (ny), scripts/monitor-youtube.js, scripts/discover-youtube.js (ny).
* **Arkitektonisk konsekvens:** Køres manuelt lokalt via `npm run discover:yt`. Respekterer den eksisterende `channels`-tabel og indsætter udelukkende nye kandidater med `status = 'pending'`. Ingen ændringer i web-appens ruter, tællere eller `/notesbogen`. Invarianter bevaret.
---


**10. december 2026 - 11:14 - RSS-BERIGELSE MED SENESTE 5 VIDEOTITLER I `scripts/discover-youtube.js`**
* **Opgave:** Udvidelse af `scripts/discover-youtube.js`, så hver ny kanalkandidat (efter deduplicering og databasetjek) får hentet sine seneste 5 videoer (titel og udgivelsesdato) via kanalens YouTube RSS-feed med `rss-parser` før Geminis relevansvurdering. Hvis RSS-feedet fejler eller er tomt, fortsætter scriptet stille med en tom titel-liste uden at crashe.
* **Filer berørt:** logbog.md (denne fil), scripts/discover-youtube.js.
* **Arkitektonisk konsekvens:** Giver Gemini kanalspecifikt indholds- og sproggrundlag (i tillæg til søgeord og kanalnavn) uden ændringer i databaseskema, web-ruter eller `/notesbogen`. Invarianter bevaret.
---


**10. december 2026 - 11:45 - ADMIN-PANEL TIL YOUTUBE-RESEARCH (`/admin/youtube`)**
* **Opgave:** Oprettelse af en ny administrationssektion på `/admin/youtube` (med genvej fra `/admin`) til at administrere YouTube-research fra tabellerne `channels`, `videos` og `entities` i tre enkle faner: 1) `Kanaler` (opdelt i "Afventer godkendelse" med Godkend/Afvis og "Godkendte kanaler" med Fjern/Afvis, opdateret straks uden fuld genindlæsning), 2) `Video-referater` (seneste 30 videoer med videotitel-link, kanalnavn, formateret dato og dansk `summary_da`), og 3) `Entities (Netværk)` (sorteret efter `mentions_count` med filtrene `Alle`, `person`, `club`, `brand`, `festival`).
* **Filer berørt:** logbog.md (denne fil), src/lib/adminAuth.ts (ny), src/lib/youtubeAdmin.ts (ny), src/app/api/admin/youtube/route.ts (ny), src/app/api/admin/youtube/channels/route.ts (ny), src/components/admin/YouTubeResearchClient.tsx (ny), src/app/admin/youtube/page.tsx (ny), src/app/admin/page.tsx.
* **Arkitektonisk konsekvens:** Beskyttet bag samme `ADMIN_SECRET`-cookie (`weeds_admin_token`) i både `src/app/admin/layout.tsx` og API-ruterne. Genbruger `@/lib/db` og projektets eksisterende Next.js/Tailwind-opsætning uden nye afhængigheder eller ændringer i offentlige ruter, tællere eller `/notesbogen`. Invarianter bevaret.
---


**13. december 2026 - 20:49 - AKTIVERING AF `.agent/` TECHNICAL SEO GUARDIAN I PROJEKTRODEN**
* **Opgave:** Flytning af `.agent/`-mappen fra `src/lib/agents/.agent/` til projektroden (`.agent/`) samt oprettelse af `.agent/seo-context/conflict-log.md` med initial registrering af uoverensstemmelsen mellem regelfilernes omtale af statisk HTML/`vercel.json` og repoets faktiske Next.js 16 App Router-arkitektur.
* **Filer berørt:** logbog.md (denne fil), .agent/rules/technical-seo-guardian.md (flyttet), .agent/seo-context/soren-riisager-technical.md (flyttet), .agent/seo-context/conflict-log.md (ny).
* **Arkitektonisk konsekvens:** Ren regelforankring uden ændringer i applikationskode, databaseskemaer, scripts, tælling eller `/notesbogen`. Invarianter bevaret.
---


**14. december 2026 - 14:58 - SEO- & GEO-AUDIT KONFLIKTREGISTRERING (`conflict-log.md`)**
* **Opgave:** Gennemgang af `weeds.dk` efter `soren-riisager-technical.md` (`[SR-01]`–`[SR-11]`) og `matti-ljungberg-seo-visibility` samt registrering af opdagede regelkonflikter og forældede anbefalinger i `.agent/seo-context/conflict-log.md` (`[CONF-002]`, `[CONF-003]`, `[CONF-004]`).
* **Filer berørt:** logbog.md (denne fil), .agent/seo-context/conflict-log.md.
* **Arkitektonisk konsekvens:** Ren dokumentation af audit-fund og regelkonflikter; ingen applikationskode, databaseskemaer, scripts eller `/notesbogen` ændret. Invarianter bevaret.
---


**14. december 2026 - 15:10 - TEKNISK SEO- & GEO-OPRYDNING, DANSK ENSHED OG `/shop/[slug]`**
* **Opgave:** Implementering af tekniske SEO-, indekserings- og GEO-forbedringer jf. beslutninger for Søren Riisager og Martin:
  1. `sitemap.xml` (`src/app/sitemap.ts`), `robots.txt` (`src/app/robots.ts`) og `public/llms.txt`.
  2. Permanent redirect `/products` → `/shop` og `X-Robots-Tag: noindex, nofollow` på `/notesbogen`, `/admin/*` og `/dashboard` i `next.config.ts` (uden at røre `public/notesbogen/index.html`) samt `noindex` på `/dashboard`.
  3. Ensretning under `lang="da"`, dansk root/layout-metadata med `metadataBase`, selv-refererende canonicals og JSON-LD (`Organization`, `WebSite`, `Article`, `BlogPosting`, `Person`, `BreadcrumbList`) — uden `Product`/GTIN-schema på shoppen (afventer Søren #3).
  4. Semantisk HTML-oprydning (`SR-01`–`SR-09`): fjernelse af indlejrede `<main>`- og `<article>`-tags i `(media)`, fjernelse af overskriftstags fra `Footer.tsx`, single-link card-mønster med beskrivende ankre, ægte SSR `<table>`-sammenligninger i `DosingTable` og `MethodComparisonMatrix`, opdaterede fallback-billedstier, Markdown-parseropgradering i `ArticleContent.tsx`, og `loading="eager"` + `fetchPriority="high"` på hero-billeder.
  5. Dansk sprog på `/`, `/shop`, `Footer`, `CookieConsent`, `ArticleHeader`, `ArticleFooter`, `ProductCard` og `not-found.tsx`, spørgsmåls-/entitetsfokuseret `<h1>` + 40-ords direkte svar + Information Gain-boks + `vogteren.md`-compliant bridge-CTA på `/guides/brug` og `/guides/indtag`, samt nye Level-2 produktsider på `/shop/[slug]`.
* **Filer berørt:** logbog.md (denne fil), next.config.ts, src/app/sitemap.ts (ny), src/app/robots.ts (ny), public/llms.txt (ny), src/lib/seo.ts (ny), src/lib/shopProducts.ts (ny), src/app/layout.tsx, src/app/(media)/layout.tsx, src/app/(shop)/layout.tsx, src/app/page.tsx, src/app/dashboard/page.tsx, src/app/not-found.tsx, src/components/layout/Footer.tsx, src/components/CookieConsent.tsx, src/app/(shop)/shop/page.tsx, src/app/(shop)/shop/[slug]/page.tsx (ny), src/components/shop/ProductCard.tsx, src/components/shop/ProductPurchaseButton.tsx (ny), src/app/(shop)/privatlivspolitik/page.tsx, src/app/(media)/guides/page.tsx, src/app/(media)/guides/brug/page.tsx, src/app/(media)/guides/indtag/page.tsx, src/components/guides/DosingTable.tsx, src/components/guides/MethodComparisonMatrix.tsx, src/app/(media)/journal/page.tsx, src/app/(media)/journal/[slug]/page.tsx, src/components/journal/JournalDesk.tsx, src/components/media/ArticleHeader.tsx, src/components/media/ArticleContent.tsx, src/components/media/ArticleFooter.tsx, src/app/(media)/media/page.tsx, src/components/media/MediaFeed.tsx, src/app/(media)/media/profiler/page.tsx, src/components/profiler/ProfilerDirectory.tsx, src/app/(media)/media/profiler/[slug]/page.tsx, src/app/(media)/redaktoeren/page.tsx, src/app/(media)/redaktoeren/[slug]/page.tsx, src/app/(media)/blog/page.tsx, src/app/(media)/blog/[slug]/page.tsx, src/app/(media)/historie/kriminalisering-1930-1961/page.tsx.
* **Arkitektonisk konsekvens:** Ingen ændringer i databaseskema, ingest/discovery-scripts (`scripts/*`), tællersystem eller `public/notesbogen/index.html` (`lov.md`). Alle medicinske og juridiske compliance-regler (`vogteren.md`) overholdt fuldt ud. Invarianter bevaret.
---


**18. december 2026 - 11:24 - SØREN RIISAGER SEO-KONTEKST UDVIDET MED HTTP CONDITIONAL CACHING (`SR-13`)**
* **Opgave:** Tilføje retningslinjer for `ETag`, `Last-Modified`, conditional requests (`If-None-Match` → `HTTP 304 Not Modified`) og CDN `Cache-Control` (`s-maxage` / `stale-while-revalidate`) i `.agent/seo-context/soren-riisager-technical.md`.
* **Filer berørt:** logbog.md (denne fil), .agent/seo-context/soren-riisager-technical.md.
* **Arkitektonisk konsekvens:** Ren dokumentationsopdatering i `.agent/seo-context/`; ingen ændring i applikationskode eller database. Invarianter bevaret.
---

**18. december 2026 - 11:16 - AFKOBLING AF PRODUKTKORT PÅ `/nyheder/[slug]` & FLYTNING AF DEMO-ARTIKLER TIL KLADDE**
* **Opgave:**
  1. Verificeret kilde: `soevnens-fysiologiske-arkitektur` (`Dr. Elena Rostova`, tag `sleep`) og `fytokemisk-restitution-og-vaevspleje` (`Prof. Marcus Thorne`, tag `recovery`) er bekræftede demo-/seed-artikler fra `migration_v1.3.sql` i `journal_articles`, som automatisk fik koblet shop-produktkort (`Aura Sleep Drops` og `Aura Recovery Balm`) via den fælles `<ArticleFooter>`-komponent i `src/app/(media)/nyheder/[slug]/page.tsx`.
  2. Kodeændring: Fjern `<ArticleFooter />` (automatiske kommercielle produktkort) fra `src/app/(media)/nyheder/[slug]/page.tsx`, så offentlige nyheds- og forskningsartikler vises uden kommercielle produktkort (`vogteren.md`).
  3. Kladdeflow: Flyt begge bekræftede demo-artikler til `status = 'draft'` i `journal_articles` via det eksisterende `/api/admin/articles/[id]`-flow med fuld bevarelse af indhold, slug, forfatter og billeder (ingen sletning).
* **Filer berørt:** logbog.md (denne fil), src/app/(media)/nyheder/[slug]/page.tsx.
* **Arkitektonisk konsekvens:** Shoppens produktsider, eksisterende offentlige artikler og databaseskemaet ændres ikke. Kladder ekskluderes automatisk af alle offentlige `status = 'published'`-forespørgsler (`/nyheder/[slug]`, `/nyheder`, `/nyheder/kategori/forskning`, `/`, `/sitemap.xml`).
---

**16. december 2026 - 10:46 - SØREN RIISAGER SEO-KONTEKST UDVIDET MED INTERN LINKSTRUKTUR (`SR-12`)**
* **Opgave:** Tilføje retningslinjer for intern linkequity, dyb paginering uden megamenu-bloat, identifikation af orphan/near-orphan-sider samt kontekstuel hub-and-spoke krydslinkning i `.agent/seo-context/soren-riisager-technical.md`.
* **Filer berørt:** logbog.md (denne fil), .agent/seo-context/soren-riisager-technical.md.
* **Arkitektonisk konsekvens:** Ren dokumentations- og kontekstopdatering i `.agent/seo-context/`; ingen ændring af applikationskode, databaseskemaer eller `scripts/*`. Invarianter bevaret.
---

**15. december 2026 - 14:25 - RETTELSER TIL NYHEDSKATEGORIER, LOGO-TYPOGRAFI OG EU-FORMULERING**
* **Opgave:** Tre målrettede justeringer efter gennemgang:
  1. Nyhedskategorier og filtrering: Entydig primær kategoriklassificering (`resolveNyhederCategorySlug`) uden løse delstrengsmatch (så forskningsartikler ikke havner i `politik` eller får stemplet `Forskning & videnskab` ved `null`/`""` i DB), streng filtrering så valgt kategori kun viser artikler fra den pågældende kategori, samt ensartet kategorirækkefølge svarende til dropdown-menuen (`Alle nyheder`, `Politik & lovgivning`, `Social & kultur`, `Forskning & videnskab`, `Cannabinoider`, `Historisk dossier`).
  2. Logo-typografi: Ensret `weeds.dk`-logoet i `Navigation.tsx` og `Footer.tsx` til normal skrifttykkelse (`font-normal`), så `.dk` ikke længere vises i federe skrift end resten.
  3. Sprogpræcisering: Erstat alle forekomster af `"EU-lovlige"` / `"EU-lovlig"` med `"lovlig hamp fra EU"` / `"hamp fra EU"` / `"lovlige hampeprodukter fra EU"`.
* **Filer berørt:** logbog.md (denne fil), src/lib/editorialCategories.ts, src/app/(media)/nyheder/page.tsx, src/app/(media)/nyheder/kategori/[kategori]/page.tsx, src/components/journal/JournalDesk.tsx, src/components/layout/Navigation.tsx, src/components/layout/Footer.tsx, src/app/page.tsx, src/app/layout.tsx, src/app/(shop)/layout.tsx, src/app/(shop)/shop/page.tsx, src/app/(shop)/checkout/page.tsx, src/components/shop/CheckoutForm.tsx, src/app/(media)/guides/brug/page.tsx, src/components/media/ArticleFooter.tsx, src/lib/seo.ts, public/llms.txt.
* **Arkitektonisk konsekvens:** Ren frontend- og hjælpefunktionsopdatering; ingen ændring af databaseskemaer, `scripts/*` eller `public/notesbogen/index.html` (`lov.md`). Invarianter og `vogteren.md` bevaret.
---

**15. december 2026 - 10:42 - SHOP-FIRST REDESIGN, NYHEDER & KATEGORIER, COOP ON HOLD & DIREKTE BETALING**
* **Opgave:**
  1. Sætte andels-/kooperativdelen på pause i offentlig UI, navigation, footer, metadata og `llms.txt` (bevare historiske `/blog`-meningsindlæg og databasetabeller urørt; fjerne offentligt link til `/dashboard`).
  2. Omdøbe `Journal` til `Nyheder`: nye ruter `/nyheder`, `/nyheder/[slug]` samt dedikerede kategorisider `/nyheder/kategori/[kategori]` (`politik`, `social`, `forskning`, `cannabinoider`) og `/guides/kategori/[kategori]` (`brug`, `indtag`), med permanent redirect `/journal` og `/journal/:slug` → `/nyheder` / `/nyheder/:slug`, opdaterede dropdown-menuer i én responsiv `<nav>` samt opdateret `sitemap.ts`, `proxy.ts`, interne links og admin-henvisninger.
  3. Shop-first forside (`src/app/page.tsx`) med skandinavisk minimalistisk design (`#FAF9F6`/`#2D3748`/`#9CAF88`), brødkrummer bevaret øverst på undersider, fremhævede shop-produkter øverst og Nyheder/Guides længere nede.
  4. Direkte B2C-betaling og kurv/checkout på `weeds.dk`: `/checkout`, `/checkout/success`, `/checkout/cancel`, server-side prisverifikation og `pending` transaktionsoprettelse i `/api/checkout` før QuickPay/Mollie gateway-viderestilling, samt opdateret webhook-håndtering i `/api/webhooks/payment`.
* **Filer berørt:** logbog.md (denne fil), src/components/layout/Navigation.tsx, src/components/layout/Footer.tsx, src/app/layout.tsx, src/app/(media)/layout.tsx, src/app/(shop)/layout.tsx, src/lib/seo.ts, next.config.ts, src/proxy.ts, src/app/sitemap.ts, public/llms.txt, src/lib/editorialCategories.ts (ny), src/app/(media)/nyheder/page.tsx (ny), src/app/(media)/nyheder/[slug]/page.tsx (ny), src/app/(media)/nyheder/kategori/[kategori]/page.tsx (ny), src/app/(media)/guides/page.tsx, src/app/(media)/guides/kategori/[kategori]/page.tsx (ny), src/app/(media)/journal/* (slettet til fordel for permanent redirect + /nyheder), src/components/journal/JournalDesk.tsx, src/components/media/ArticleHeader.tsx, src/app/(media)/historie/kriminalisering-1930-1961/page.tsx, src/components/guides/BioavailabilityExplainer.tsx, src/app/api/admin/extractor/save/route.ts, src/app/api/admin/media/pdf/save/route.ts, src/app/api/drafts/route.ts, src/components/ArticleEditor.tsx, src/components/admin/PdfContentGenerator.tsx, src/lib/pdfContentGenerator.ts, src/app/page.tsx, src/app/(shop)/shop/page.tsx, src/app/(shop)/shop/[slug]/page.tsx, src/app/(shop)/privatlivspolitik/page.tsx, src/components/media/ArticleFooter.tsx, src/app/(media)/guides/brug/page.tsx, src/components/shop/CartContext.tsx (ny), src/components/shop/ProductPurchaseButton.tsx, src/components/shop/CheckoutForm.tsx (ny), src/app/(shop)/checkout/page.tsx (ny), src/app/(shop)/checkout/success/page.tsx (ny), src/app/(shop)/checkout/cancel/page.tsx (ny), src/app/api/checkout/route.ts, src/app/api/webhooks/payment/route.ts.
* **Arkitektonisk konsekvens:** Ingen ændringer i PostgreSQL-tabelskema, `scripts/*`, tællersystem eller `public/notesbogen/index.html` (`lov.md`). Følger `.agent/rules/technical-seo-guardian.md`, `soren-riisager-technical.md`, `matti-ljungberg-seo-visibility.md` og `vogteren.md`. Invarianter bevaret.
---












