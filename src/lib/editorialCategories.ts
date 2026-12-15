import { query } from '@/lib/db';
import type { JournalArticleItem } from '@/types/journal';

export type NyhederCategorySlug = 'politik' | 'social' | 'forskning' | 'cannabinoider';

export interface NyhederCategoryMeta {
  slug: NyhederCategorySlug;
  label: string;
  shortLabel: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
}

export const NYHEDER_CATEGORIES: readonly NyhederCategoryMeta[] = [
  {
    slug: 'politik',
    label: 'Politik & lovgivning',
    shortLabel: 'Politik',
    description:
      'Regulatorisk status, EU Novel Food, dansk lovgivning og europæisk cannabispolitik.',
    seoTitle: 'Politik & lovgivning — Nyheder om EU og dansk regulering | weeds.dk',
    metaDescription:
      'Analyser og nyheder om dansk og europæisk cannabispolitik, EU Novel Food-krav, THC-grænser og lovgivningsudvikling.',
  },
  {
    slug: 'social',
    label: 'Social & kultur',
    shortLabel: 'Social',
    description:
      'Samfundsforhold, sociale klubber, kulturhistorie, debat og røgfri forbrugervaner.',
    seoTitle: 'Social & kultur — Samfundsperspektiver og historie | weeds.dk',
    metaDescription:
      'Artikler om samfundsmæssige perspektiver, europæiske sociale klubber, kulturhistorie og skånsomme brugsmønstre.',
  },
  {
    slug: 'forskning',
    label: 'Forskning & videnskab',
    shortLabel: 'Forskning',
    description:
      'Peer-reviewed studier, det endocannabinoide system, fysiologi og evidensbaseret fytokemi.',
    seoTitle: 'Forskning & videnskab — Cannabinoidstudier & ECS | weeds.dk',
    metaDescription:
      'Videnskabelige nyheder og gennemgange af kliniske studier, det endocannabinoide system (ECS) og fytokemisk forskning.',
  },
  {
    slug: 'cannabinoider',
    label: 'Cannabinoider',
    shortLabel: 'Cannabinoider',
    description:
      'Dybdegående profiler af CBD, CBG, CBN, THCA, terpener og ekstraktionskemi.',
    seoTitle: 'Cannabinoider — Profiler af CBD, CBG, CBN & terpener | weeds.dk',
    metaDescription:
      'Faglige gennemgange af plantens indholdsstoffer: CBD, CBG, CBN, THCA, decarboxylering og terpenprofiler.',
  },
] as const;

const NYHEDER_CATEGORY_PATTERNS: Record<NyhederCategorySlug, RegExp> = {
  politik:
    /lovgivning|politik|policy|regulatory|regulering|eu|tyskland|germany|novel food|forsøgsordning|retspolitik/i,
  social:
    /social|kultur|samfund|historie|debat|klub|anbauverein|forbrug|hverdag|røgfri|guide|kulturhistorie/i,
  forskning:
    /forskning|videnskab|studie|trial|meta-analysis|academic|analysis|clinical|ecs|endocannabinoid|receptor|homøostase|fysiologisk|fytokemisk|farmakokinetik|restitution|sleep|søvn/i,
  cannabinoider:
    /cbd|cbg|cbn|thca|thc|terpen|cannabinoid|decarboxylering|ekstrakt|fuldspektrum/i,
};

export const FALLBACK_ARTICLES: JournalArticleItem[] = [
  {
    slug: 'the-regulatory-landscape-for-cannabis-in-the-nordics',
    title: 'The regulatory landscape for cannabis in the Nordics',
    author: 'Redaktionen',
    excerpt:
      'En analyse af de regulatoriske forskelle og harmoniseringsudfordringer mellem Danmark, Tyskland og EU Novel Food.',
    hero_image_url: '/images/articles/the-regulatory-landscape-for-cannabis-in-the-nordics.jpg',
    tags: ['lovgivning', 'politik', 'eu'],
    category: 'Politik & lovgivning',
    published_at: '2026-06-22T18:36:05.084Z',
    reading_time_minutes: 7,
  },
  {
    slug: 'ofte-stillede-spoergsmaal-om-cbd-produkter',
    title: 'Ofte stillede spørgsmål om CBD-produkter i Danmark',
    author: 'Redaktionen',
    excerpt:
      'Gennemgang af lovkrav, THC-grænser, batch-analyser (COA) og praktiske spørgsmål om ikke-euforiserende hampeekstrakter.',
    hero_image_url: '/images/articles/ofte-stillede-spoergsmaal-om-cbd-produkter.jpg',
    tags: ['lovgivning', 'cbd', 'faq'],
    category: 'Politik & lovgivning',
    published_at: '2026-11-09T12:14:52.615Z',
    reading_time_minutes: 5,
  },
  {
    slug: 'germany-s-cannabis-legalization-and-eu-pressure-what-s-next-for-2025',
    title: 'Tysklands cannabisregulering og presset på EU-retten',
    author: 'weeds.dk desk',
    excerpt:
      'Status på Tysklands CanG-søjle 1, sociale klubber (Anbauvereinigungen) og de juridiske grænser i Schengen- og EU-retten.',
    hero_image_url:
      '/images/articles/germany-s-cannabis-legalization-and-eu-pressure-what-s-next-for-2025.jpg',
    tags: ['lovgivning', 'politik', 'tyskland'],
    category: 'Politik & lovgivning',
    published_at: '2026-08-08T08:22:47.230Z',
    reading_time_minutes: 8,
  },
  {
    slug: 'roegfri-maader-at-bruge-hamp',
    title: 'Røgfri måder at bruge hamp på: sublingualt, oralt og topikalt',
    author: 'Redaktionen',
    excerpt:
      'Hvordan forskellige administrationsveje påvirker optagelseshastighed, førstepassage og skånsom anvendelse uden forbrænding.',
    hero_image_url: '/images/articles/roegfri-maader-at-bruge-hamp.jpg',
    tags: ['ecs', 'indtag', 'homøostase'],
    category: 'Social & kultur',
    published_at: '2026-06-14T19:16:14.880Z',
    reading_time_minutes: 6,
  },
  {
    slug: 'cbd-novel-food-approval-in-the-eu-the-road-ahead-for-2025',
    title: 'CBD Novel Food Approval in the EU: The Regulatory Road Ahead',
    author: 'EU Compliance Desk',
    excerpt:
      'Gennemgang af EFSA-sikkerhedsdata, isolater vs. fuldspektrum og tidslinjen for godkendelse i det indre marked.',
    hero_image_url:
      '/images/articles/cbd-novel-food-approval-in-the-eu-the-road-ahead-for-2025.jpg',
    tags: ['lovgivning', 'forskning', 'eu'],
    category: 'Forskning & videnskab',
    published_at: '2026-11-09T12:00:00.803Z',
    reading_time_minutes: 6,
  },
  {
    slug: 'hvad-er-decarboxylering',
    title: 'Hvad er decarboxylering? Kemien bag syreformerne i hamp',
    author: 'Botanisk Laboratorium',
    excerpt:
      'En molekylær forklaring på hvordan inaktive syreformer som THCA og CBDA omdannes til aktive forbindelser.',
    hero_image_url: '/images/articles/hvad-er-decarboxylering.jpg',
    tags: ['cannabinoider', 'videnskab', 'decarboxylering'],
    category: 'Cannabinoider',
    published_at: '2026-11-09T12:14:52.615Z',
    reading_time_minutes: 4,
  },
];

export function getNyhederCategoryBySlug(slug: string): NyhederCategoryMeta | undefined {
  return NYHEDER_CATEGORIES.find((cat) => cat.slug === slug);
}

export function filterArticlesByNyhederCategory(
  articles: JournalArticleItem[],
  slug: NyhederCategorySlug
): JournalArticleItem[] {
  const pattern = NYHEDER_CATEGORY_PATTERNS[slug];
  if (!pattern) return [];

  return articles.filter((article) => {
    const textToSearch = [
      article.category || '',
      ...(article.tags || []),
      article.title,
      article.excerpt || '',
    ]
      .join(' ')
      .toLowerCase();

    return pattern.test(textToSearch);
  });
}

export async function getPublishedArticles(): Promise<JournalArticleItem[]> {
  try {
    const result = await query(
      `SELECT slug, title, excerpt, author, hero_image_url, tags, category, published_at, reading_time_minutes
       FROM journal_articles
       WHERE status = 'published'
       ORDER BY published_at DESC`
    );

    if (result.rows.length === 0) {
      return FALLBACK_ARTICLES;
    }

    return result.rows.map((r) => ({
      slug: String(r.slug),
      title: String(r.title),
      excerpt: r.excerpt ? String(r.excerpt) : null,
      author: r.author ? String(r.author) : 'weeds.dk',
      hero_image_url: r.hero_image_url ? String(r.hero_image_url) : null,
      tags: Array.isArray(r.tags) ? r.tags.map(String) : [],
      category: r.category ? String(r.category) : 'Forskning & videnskab',
      published_at: r.published_at
        ? new Date(r.published_at).toISOString()
        : new Date().toISOString(),
      reading_time_minutes: r.reading_time_minutes ? Number(r.reading_time_minutes) : 5,
    }));
  } catch (error) {
    console.error('Failed to fetch published articles from database, using fallback:', error);
    return FALLBACK_ARTICLES;
  }
}

export type GuideCategorySlug = 'brug' | 'indtag';

export interface GuideCategoryMeta {
  slug: GuideCategorySlug;
  tag: string;
  label: string;
  shortLabel: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  pillarHref: string;
  pillarBadge: string;
  pillarTitle: string;
  pillarSummary: string;
  pillarCta: string;
}

export const GUIDES_CATEGORIES: readonly GuideCategoryMeta[] = [
  {
    slug: 'brug',
    tag: 'guide-brug',
    label: 'Brug — viden og opbevaring',
    shortLabel: 'Brug',
    description:
      'Forstå, opbevar og vælg dine produkter med omtanke. Evidensbaserede protokoller for dosering, titrering og sikkerhed.',
    seoTitle: 'Guides: Brug — viden, dosering og opbevaring | weeds.dk',
    metaDescription:
      'Praktiske guides til ansvarlig anvendelse, dosering, opbevaring og kvalitetsvurdering af lovlige hampeprodukter.',
    pillarHref: '/guides/brug',
    pillarBadge: 'Hovedguide — brug',
    pillarTitle: 'Ansvarlig anvendelse, dosering og titrering',
    pillarSummary:
      '4-trins titreringsstige, interaktiv milligram-referencetabel for CBD/CBG/CBN og vejledning om cytochrom P450-interaktioner.',
    pillarCta: 'Åbn doserings- og sikkerhedsprotokollen',
  },
  {
    slug: 'indtag',
    tag: 'guide-indtag',
    label: 'Indtag — former og metoder',
    shortLabel: 'Indtag',
    description:
      'De forskellige indtagelsesformer, og hvordan de adskiller sig i optagelseshastighed, biotilgængelighed og virkningsprofil.',
    seoTitle: 'Guides: Indtag — former, metoder og biotilgængelighed | weeds.dk',
    metaDescription:
      'Oversigt og guides til sublinguale dråber, kapsler, topikale salver og røgfri indtagelse af hampeekstrakter.',
    pillarHref: '/guides/indtag',
    pillarBadge: 'Hovedguide — indtag',
    pillarTitle: 'Indtagelsesformer, biotilgængelighed og farmakokinetik',
    pillarSummary:
      'Sammenligningsmatrix over sublingual, oral, topikal og inhaleret indtagelse samt den molekylære forklaring på lipidabsorption og bærerolier.',
    pillarCta: 'Åbn oversigten over indtagelsesformer',
  },
] as const;

export function getGuideCategoryBySlug(slug: string): GuideCategoryMeta | undefined {
  return GUIDES_CATEGORIES.find((cat) => cat.slug === slug);
}

export async function getGuidesByCategory(slug: string): Promise<JournalArticleItem[]> {
  const category = getGuideCategoryBySlug(slug);
  if (!category) return [];

  try {
    const result = await query(
      `SELECT slug, title, excerpt, author, hero_image_url, tags, category, published_at, reading_time_minutes
       FROM journal_articles
       WHERE status = 'published' AND $1 = ANY(tags)
       ORDER BY published_at DESC`,
      [category.tag]
    );

    return result.rows.map((r) => ({
      slug: String(r.slug),
      title: String(r.title),
      excerpt: r.excerpt ? String(r.excerpt) : null,
      author: r.author ? String(r.author) : 'weeds.dk',
      hero_image_url: r.hero_image_url ? String(r.hero_image_url) : null,
      tags: Array.isArray(r.tags) ? r.tags.map(String) : [],
      category: r.category ? String(r.category) : category.shortLabel,
      published_at: r.published_at
        ? new Date(r.published_at).toISOString()
        : new Date().toISOString(),
      reading_time_minutes: r.reading_time_minutes ? Number(r.reading_time_minutes) : 5,
    }));
  } catch (error) {
    console.error(`Failed to fetch guides for category ${slug}:`, error);
    return [];
  }
}
