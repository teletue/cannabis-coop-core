import { GoogleGenerativeAI } from '@google/generative-ai';

export type PdfOutputFormat = 'article' | 'blog' | 'media';
export type BlogMood = 'observation' | 'essay' | 'critique' | 'rant' | 'note';

export interface GeneratedPdfContent {
  format: PdfOutputFormat;
  fileName: string;
  sourceUrl: string | null;
  sourceSummary: string;
  title: string;
  excerpt: string;
  body: string;
  description: string;
  curatorNote: string;
  author: string;
  category: string;
  mood: BlogMood;
  tags: string[];
  seoTitle: string;
  metaDescription: string;
  readingTimeMinutes: number;
}

const VALID_MOODS: BlogMood[] = ['observation', 'essay', 'critique', 'rant', 'note'];
const VALID_CATEGORIES = [
  'Lovgivning & EU',
  'Det Endocannabinoide System',
  'Forskning',
  'Cannabinoid-profiler',
  'Guides',
];

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function buildFormatInstructions(format: PdfOutputFormat): string {
  if (format === 'article') {
    return `FORMAT: JOURNAL-ARTIKEL (dybdegående, objektiv, redaktionel artikel til weeds.dk/journal)
- Skriv en gennemarbejdet, velstruktureret artikel i Markdown på 600–1200 ord baseret trofast på PDF-dokumentets faktuelle indhold.
- Brug klare underoverskrifter (## og ###), punktopstillinger hvor det øger læsbarheden, og blokcitater (>) for direkte nøglecitater fra dokumentet.
- Afslut med en kort afrundende sektion "## Kilde og kontekst", der nævner dokumentets afsender, årstal/dato og hovedformål.
- "excerpt" skal være en skarp manchet på 2–3 sætninger.
- "category" skal være én af: ${VALID_CATEGORIES.join(' | ')}.`;
  }

  if (format === 'blog') {
    return `FORMAT: BLOGINDLÆG / FELTNOTE (perspektiverende, redaktionel kommentar i weeds.dk's egen stemme til weeds.dk/blog)
- Skriv et engagerende, reflekteret og vidensbaseret blogindlæg i Markdown på 450–900 ord, som tager afsæt i PDF-dokumentets hovedpointer og sætter dem i dansk og europæisk perspektiv.
- Brug 2–4 tydelige ## underoverskrifter og et levende, modent, nøgternt nordisk redaktionelt sprog (målgruppe 30–65 år).
- "excerpt" skal være en fængende indledning på 2–3 sætninger.
- "mood" skal være én af: observation | essay | critique | rant | note.`;
  }

  return `FORMAT: MEDIA HUB-OPSLAG (kurateret kildekort til weeds.dk/media)
- Udarbejd et skarpt, præcist kurateret mediekort baseret på PDF-dokumentet.
- "title" skal være en kort, præcis og klikværdig dansk titel (uden overdrivelser).
- "description" skal være en objektiv sammenfatning på 2–4 sætninger af dokumentets vigtigste fund/pointer.
- "curatorNote" skal være en kort, skarp redaktørnote på 1–2 sætninger om, hvorfor dette dokument er relevant for weeds.dk's læsere.
- "body" kan indeholde en kort punktliste (3–5 nøglepunkter fra PDF'en i Markdown) til reference.`;
}

export async function generateContentFromPdf(input: {
  pdfBuffer: Buffer;
  fileName: string;
  format: PdfOutputFormat;
  instructions?: string;
  sourceUrl?: string | null;
  language?: 'da' | 'original';
}): Promise<GeneratedPdfContent> {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_API_KEY er ikke konfigureret i miljøet.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    generationConfig: {
      responseMimeType: 'application/json',
    },
  });

  const languageDirective =
    input.language === 'original'
      ? 'Skriv output på dokumentets originalsprog, men behold danske nøgler i JSON.'
      : 'Skriv hele outputtet på naturligt, præcist og velformuleret dansk. Brug korrekt dansk sætningskapitalisering (kun stort begyndelsesbogstav ved første ord i overskrifter og egennavne — aldrig engelsk Title Case).';

  const customAngle = input.instructions?.trim()
    ? `\nREDAKTØRENS SÆRLIGE VINKEL / INSTRUKS:\n${input.instructions.trim()}\n`
    : '';

  const sourceHint = input.sourceUrl?.trim()
    ? `Kilde-URL angivet af redaktør: ${input.sourceUrl.trim()}`
    : `Filnavn: ${input.fileName}`;

  const prompt = `Du er chefredaktør og videnskabsjournalist for weeds.dk — et nordisk videns- og mediesite om hamp, cannabinoider, regulering og det endocannabinoide system.

ANALYSÉR DEN VEDHÆFTEDE PDF OG GENERÉR REDAKTIONELT INDHOLD.

${buildFormatInstructions(input.format)}

REDAKTIONELLE OG COMPLIANCE-REGLER (VOGTEREN):
1. INGEN ugodkendte medicinske eller kurative påstande (brug aldrig "helbreder", "kurerer", "behandler sygdomme" som egen påstand). Referér kun objektivt til hvad studier, myndigheder eller dokumentet faktisk angiver.
2. Skeln skarpt mellem THC, THCA, CBD, CBG, CBN, HHC og mellem industrihamp (≤0,2% / ≤0,3% THC) og medicinsk/rekreativ cannabis samt relevante jurisdiktioner (DK, EU, DE, US m.v.).
3. Opfind aldrig tal, citater, forfattere eller konklusioner, der ikke findes i PDF'en. Hvis dokumentet er ufuldstændigt eller svært læseligt, angiv det nøgternt.
4. ${languageDirective}
${customAngle}
KONTEKST: ${sourceHint}

Returner KUN et validt JSON-objekt med præcis disse felter:
{
  "title": "string",
  "excerpt": "string (2-3 sætninger)",
  "body": "string (Markdown brødtekst)",
  "description": "string (kort beskrivelse på 2-4 sætninger til mediekort/oversigt)",
  "curatorNote": "string (1-2 skarpe sætninger i redaktørens stemme)",
  "author": "string (forfatter/afsender fra PDF eller 'Redaktionen')",
  "category": "Lovgivning & EU | Det Endocannabinoide System | Forskning | Cannabinoid-profiler | Guides",
  "mood": "observation | essay | critique | rant | note",
  "tags": ["3-5 korte danske tags i små bogstaver"],
  "seoTitle": "string (maks 65 tegn)",
  "metaDescription": "string (maks 155 tegn)",
  "sourceSummary": "string (kort 1-linjes beskrivelse af PDF'en: originaltitel, afsender og år)"
}`;

  const pdfBase64 = input.pdfBuffer.toString('base64');

  const result = await model.generateContent([
    {
      inlineData: {
        mimeType: 'application/pdf',
        data: pdfBase64,
      },
    },
    { text: prompt },
  ]);

  const rawText = result.response.text();
  const cleanedJson = rawText
    .replace(/^```json\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(cleanedJson);
  } catch {
    throw new Error('AI returnerede et uventet svarformat. Prøv igen.');
  }

  const title = String(parsed.title || input.fileName.replace(/\.pdf$/i, '')).trim();
  const body = String(parsed.body || '').trim();
  const excerpt = String(parsed.excerpt || parsed.description || '').trim();
  const description = String(parsed.description || excerpt).trim();
  const curatorNote = String(parsed.curatorNote || '').trim();
  const author = String(parsed.author || 'Redaktionen').trim().slice(0, 100);
  const rawCategory = String(parsed.category || 'Forskning');
  const category = VALID_CATEGORIES.includes(rawCategory) ? rawCategory : 'Forskning';
  const rawMood = String(parsed.mood || 'essay') as BlogMood;
  const mood: BlogMood = VALID_MOODS.includes(rawMood) ? rawMood : 'essay';
  const tags = Array.isArray(parsed.tags)
    ? parsed.tags
        .map((t) => String(t).trim().toLowerCase())
        .filter(Boolean)
        .slice(0, 6)
    : ['pdf'];
  const seoTitle = String(parsed.seoTitle || title).trim().slice(0, 70);
  const metaDescription = String(parsed.metaDescription || excerpt).trim().slice(0, 160);
  const sourceSummary = String(parsed.sourceSummary || input.fileName).trim();

  return {
    format: input.format,
    fileName: input.fileName,
    sourceUrl: input.sourceUrl?.trim() || null,
    sourceSummary,
    title,
    excerpt,
    body,
    description,
    curatorNote,
    author,
    category,
    mood,
    tags,
    seoTitle,
    metaDescription,
    readingTimeMinutes: estimateReadingTime(body || description),
  };
}
