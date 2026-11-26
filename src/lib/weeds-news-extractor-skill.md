---
name: weeds-news-extractor
description: Extract, clean, and structure external news articles, research papers, and regulatory updates into a standardized editorial format for weeds.dk. Use when the user provides raw HTML, article text, URLs, or press releases from Danish or international news sources and wants clean body text, metadata, fact verification, and Nordic botanical/regulatory context.
---

# weeds-news-extractor

Extract and normalize external news articles into clean, structured editorial briefs tailored for weeds.dk.

## When to Use

- The user pastes raw scraped text, HTML, or links from news outlets, scientific journals, or public agencies.
- The user wants to ingest external reporting into the weeds.dk Journal, Guides, or Media pipeline.
- The user needs multi-source news normalized into a consistent schema with Danish editorial framing and cannabinoid/botanical accuracy.

## Workflow

### 1. Strip Noise and Isolate Core Narrative

Remove all non-editorial artifacts before analyzing the text. Discard navigation menus, cookie consent notices, newsletter sign-up prompts, author bios (unless relevant to expertise), social share buttons, and inline "Read also" widgets. Preserve the original paragraph structure, direct quotes, and subheadings intact without rewriting the source's meaning.

### 2. Extract and Standardize Metadata

Populate a clean metadata header at the top of the output using ISO standards where applicable:

- **Original Headline:** Exact title from the source.
- **Suggested Danish Editorial Headline:** A neutral, journalistic headline suited for weeds.dk (no clickbait).
- **Source & Author:** Publication name and journalist/researcher name.
- **Publication Date:** Format as `YYYY-MM-DD`. Mark as `Unknown` if not explicitly present—never guess from relative dates like "yesterday" unless an anchor date is provided.
- **Source Tier:** Classify as `Peer-Reviewed / Academic`, `Public Authority / Regulatory`, `Mainstream Press`, or `Industry / Trade Media`.
- **Language:** Original language code (e.g., `da`, `en`, `de`, `sv`).

### 3. Enforce Domain & Regulatory Precision

When extracting articles touching on cannabis, hemp, or botanical wellness, strictly preserve the exact compounds, legal classifications, and dosages mentioned in the source. Do not flatten distinct terms into generic language:

- Distinguish clearly between **THC**, **THCA**, **CBD**, **CBG**, **CBN**, and **HHC**.
- Preserve jurisdictional boundaries (e.g., Danish *Lægemiddelstyrelsen* rules vs. German *CanG* legislation vs. EU Novel Food regulations). If an international article cites legal thresholds or clinical findings, flag whether they apply outside Denmark.
- Separate **empirical claims** (peer-reviewed data, official statistics) from **stakeholder commentary** (industry spokespeople, politicians, advocacy groups).

### 4. Structure the Output

Deliver the extracted article in three distinct blocks:

1. **Metadata Block:** Structured key-value list from Step 2.
2. **Executive Editorial Summary:** 3-4 sentences in Danish summarizing the core news value, key findings, and relevance to a Nordic botanical wellness audience.
3. **Clean Body Text:** The full, cleaned article text in its original language (or translated to Danish if requested), with clear `###` subheadings and blockquotes (`>`) for direct citations.

## Gotchas

- **Hallucinated Paywall Filling:** If the input text cuts off mid-sentence due to a paywall or truncation, stop at the last complete sentence and append `[TRUNCATED AT SOURCE PAYWALL]`. Never extrapolate the rest of the article.
- **Quote Distortion:** Never translate or paraphrase text inside quotation marks unless explicitly asked to provide a Danish translation alongside the original quote.
- **Regulatory Conflation:** Do not refer to hemp, CBD, or THCA products as "marijuana" or "illegal narcotics" unless the source explicitly uses those legal definitions in context.