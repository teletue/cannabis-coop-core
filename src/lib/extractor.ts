import { promises as fs } from 'fs';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';

export type SourceTier =
  | 'Peer-Reviewed / Academic'
  | 'Public Authority / Regulatory'
  | 'Mainstream Press'
  | 'Industry / Trade Media';

export interface ExtractedArticle {
  originalHeadline: string;
  suggestedDanishHeadline: string;
  sourceAndAuthor: string;
  publicationDate: string;
  sourceTier: SourceTier;
  language: string;
  originalUrl: string | null;
  executiveSummary: string;
  cleanBodyMarkdown: string;
  truncatedAtPaywall: boolean;
  fullMarkdown: string;
}

const FALLBACK_SKILL = `# weeds-news-extractor
Extract and normalize external news articles into clean, structured editorial briefs tailored for weeds.dk.
Distinguish clearly between THC, THCA, CBD, CBG, CBN, and HHC. Preserve jurisdictional boundaries.
Separate empirical claims from stakeholder commentary.
Never hallucinate paywalled text (append [TRUNCATED AT SOURCE PAYWALL]). Never distort direct quotes.`;

async function loadSkillInstructions(): Promise<string> {
  try {
    const skillPath = path.join(process.cwd(), 'src', 'lib', 'weeds-news-extractor-skill.md');
    return await fs.readFile(skillPath, 'utf-8');
  } catch {
    return FALLBACK_SKILL;
  }
}

export async function fetchArticleTextFromUrl(url: string): Promise<{
  text: string;
  hintTitle: string;
  hintPublished: string;
  hintAuthor: string;
}> {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'da-DK,da;q=0.9,en-US;q=0.8,en;q=0.7',
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    throw new Error(`Kunne ikke hente URL (HTTP ${res.status}). Indsæt evt. artikelteksten manuelt i feltet nedenfor.`);
  }

  const html = await res.text();

  const getMeta = (prop: string): string => {
    const m =
      html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, 'i')) ||
      html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, 'i'));
    return m ? m[1].trim() : '';
  };

  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const hintTitle = getMeta('og:title') || (titleMatch ? titleMatch[1].trim() : '');
  const hintPublished = getMeta('article:published_time') || getMeta('datePublished') || '';
  const hintAuthor = getMeta('author') || getMeta('article:author') || '';

  // Strip non-editorial tags before converting to plain text
  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<\/(p|div|h1|h2|h3|h4|li|blockquote|br)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (stripped.length < 80) {
    throw new Error(
      'Siden returnerede næsten ingen læsbar tekst (muligvis JavaScript-rendered eller paywall). Kopiér og indsæt artikelteksten manuelt.'
    );
  }

  // Cap at 40,000 chars so Gemini stays fast and well within limits
  return {
    text: stripped.slice(0, 40000),
    hintTitle,
    hintPublished,
    hintAuthor,
  };
}

export function buildFullMarkdown(item: Omit<ExtractedArticle, 'fullMarkdown'>): string {
  const sourceLinkLine = item.originalUrl
    ? `- **Originalartikel:** [${item.originalUrl}](${item.originalUrl})`
    : '- **Originalartikel:** Ikke angivet';

  const bodyFooter = item.originalUrl
    ? `\n\n---\n**Kilde / Originalartikel:** [${item.sourceAndAuthor || item.originalUrl}](${item.originalUrl})`
    : '';

  return [
    `# ${item.suggestedDanishHeadline}`,
    '',
    '## Metadata',
    `- **Original Headline:** ${item.originalHeadline}`,
    `- **Suggested Danish Editorial Headline:** ${item.suggestedDanishHeadline}`,
    `- **Source & Author:** ${item.sourceAndAuthor}`,
    `- **Publication Date:** ${item.publicationDate}`,
    `- **Source Tier:** ${item.sourceTier}`,
    `- **Language:** ${item.language}`,
    sourceLinkLine,
    '',
    '## Redaktionelt resumé',
    item.executiveSummary,
    '',
    '## Artikeltekst',
    item.cleanBodyMarkdown + bodyFooter,
  ].join('\n');
}

export async function runNewsExtractor(input: {
  url?: string;
  rawText?: string;
  translateToDanish?: boolean;
}): Promise<ExtractedArticle> {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_API_KEY er ikke konfigureret i miljøet.');
  }

  const cleanUrl = input.url?.trim() || null;
  let sourceText = input.rawText?.trim() || '';
  let hints = { hintTitle: '', hintPublished: '', hintAuthor: '' };

  if (cleanUrl && !sourceText) {
    const fetched = await fetchArticleTextFromUrl(cleanUrl);
    sourceText = fetched.text;
    hints = {
      hintTitle: fetched.hintTitle,
      hintPublished: fetched.hintPublished,
      hintAuthor: fetched.hintAuthor,
    };
  }

  if (!sourceText) {
    throw new Error('Angiv enten en artikel-URL eller indsæt rå artikeltekst/HTML.');
  }

  const translateToDanish = input.translateToDanish !== false;
  const skillInstructions = await loadSkillInstructions();

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    generationConfig: {
      responseMimeType: 'application/json',
    },
  });

  const prompt = `Du skal udføre opgaven beskrevet i denne officielle weeds.dk skill-specifikation:

<SKILL>
${skillInstructions}
</SKILL>

KONKRET OPGAVE:
- Sprog for brødtekst (cleanBodyMarkdown): ${
    translateToDanish
      ? 'Oversæt hele den rensede brødtekst trofast til naturligt, præcist dansk, MEN bevar direkte citater på originalsproget (eller giv dansk oversættelse i parentes lige efter, hvis nødvendigt — forvræng aldrig citater). Bevar alle fagtermer (THC, THCA, CBD, CBG, CBN, HHC), doser og lovhenvisninger eksakt.'
      : 'Behold den rensede brødtekst på artiklens originalsprog.'
  }
- Executive Summary (executiveSummary): Altid 3-4 skarpe sætninger på dansk.
- Original URL: ${cleanUrl || 'Ikke angivet'}
- Metadata-hints fra HTML (brug kun hvis de stemmer med teksten): title="${hints.hintTitle}", published="${hints.hintPublished}", author="${hints.hintAuthor}"

Returner KUN et validt JSON-objekt med præcis disse felter:
{
  "originalHeadline": "string",
  "suggestedDanishHeadline": "string",
  "sourceAndAuthor": "string",
  "publicationDate": "YYYY-MM-DD eller Unknown",
  "sourceTier": "Peer-Reviewed / Academic | Public Authority / Regulatory | Mainstream Press | Industry / Trade Media",
  "language": "da | en | de | sv | no | ...",
  "executiveSummary": "string (3-4 sætninger på dansk)",
  "cleanBodyMarkdown": "string (ren brødtekst i Markdown med ### underoverskrifter og > citater; afslut med [TRUNCATED AT SOURCE PAYWALL] hvis teksten er afskåret)",
  "truncatedAtPaywall": boolean
}

HER ER KILDEMATERIALET:
${sourceText.slice(0, 40000)}`;

  const result = await model.generateContent(prompt);
  const rawResponse = result.response.text();
  const cleanedJson = rawResponse.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
  const parsed = JSON.parse(cleanedJson);

  const partial: Omit<ExtractedArticle, 'fullMarkdown'> = {
    originalHeadline: String(parsed.originalHeadline || hints.hintTitle || 'Ukendt overskrift'),
    suggestedDanishHeadline: String(
      parsed.suggestedDanishHeadline || parsed.originalHeadline || 'Nyhedsartikel'
    ),
    sourceAndAuthor: String(parsed.sourceAndAuthor || hints.hintAuthor || 'Ukendt kilde'),
    publicationDate: String(parsed.publicationDate || 'Unknown'),
    sourceTier: parsed.sourceTier || 'Mainstream Press',
    language: String(parsed.language || 'unknown'),
    originalUrl: cleanUrl,
    executiveSummary: String(parsed.executiveSummary || ''),
    cleanBodyMarkdown: String(parsed.cleanBodyMarkdown || ''),
    truncatedAtPaywall: Boolean(parsed.truncatedAtPaywall),
  };

  return {
    ...partial,
    fullMarkdown: buildFullMarkdown(partial),
  };
}
