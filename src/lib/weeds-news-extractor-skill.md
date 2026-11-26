---
name: weeds-news-extractor
description: Extract, clean, and translate scraped news articles, press releases, research papers, and regulatory updates into a structured Danish editorial brief for weeds.dk. Use strictly when the user pastes raw scraped text, HTML snippets, or article excerpts and wants noise removal, metadata extraction, Danish translation, and compound or jurisdiction accuracy - NOT for frontend code, SEO metadata, or hero image generation.
---

# weeds-news-extractor

Extract, clean, and translate scraped articles into clean, structured Danish editorial briefs for weeds.dk.

## When to Use

- The user pastes raw scraped text, HTML snippets, or article excerpts from news outlets, scientific journals, or public agencies and wants news extraction and Danish translation.
- The user wants external news or regulatory reporting cleaned and translated into Danish for weeds.dk, rather than code mentoring, SEO metadata, or hero images.

## Workflow

### 1. Strip Noise and Isolate Core Narrative

Remove non-editorial artifacts before processing the text. Discard navigation menus, cookie banners, newsletter sign-ups, ad blocks, author bios (unless relevant to expertise), social share buttons, and related-article widgets.

Keep paragraph structure, subheadings, and direct quotes intact so nothing is lost during translation.

### 2. Extract and Standardize Metadata

Build a metadata block at the top of the output using consistent formatting:

- Original Headline: Exact title from the source.
- Suggested Danish Headline: Clear, neutral Danish editorial headline suited for weeds.dk without clickbait.
- Source and Author: Publication name and journalist or researcher name if present.
- Publication Date: Format as YYYY-MM-DD. Write Unknown if not explicitly present rather than guessing from relative dates.
- Source Tier: Classify as Peer-Reviewed / Academic, Public Authority / Regulatory, Mainstream Press, or Industry / Trade Media.
- Source Language: Original language code (for example da, en, de, sv).

### 3. Enforce Domain and Regulatory Precision

Preserve exact compounds, legal classifications, and dosages from the source without flattening distinct concepts:

- Distinguish clearly between THC, THCA, CBD, CBG, CBN, and HHC.
- Keep jurisdictional boundaries explicit (for example Danish Laegemiddelstyrelsen rules vs. German CanG legislation vs. EU rules) and note when international thresholds or findings do not apply directly in Denmark.
- Separate empirical claims (studies, official data) from stakeholder commentary (industry voices, politicians, advocacy groups).

### 4. Translate and Structure Output in Danish

Present the result in three clear parts in Danish:

1. Metadata Block: Standardized fields from Step 2.
2. Redaktionelt resumé: 3 to 4 sentences in Danish summarizing the news value, key points, and relevance for a Nordic botanical wellness readership.
3. Renset brødtekst (på dansk): The full cleaned article translated naturally into Danish, using clear ### subheadings and > blockquotes for direct quotes.

## Gotchas

- Paywall or Truncation Cutoff: If scraped text cuts off mid-sentence, stop at the last complete sentence and append [AFKORTET VED KILDE / PAYWALL]. Do not invent missing sections.
- Quote Attribution: Keep direct quotes accurate in Danish translation without adding or softening claims made by the speaker.
- Terminology Accuracy: Avoid calling hemp, CBD, or THCA products marijuana or illegal narcotics unless the source explicitly uses those legal classifications in context.