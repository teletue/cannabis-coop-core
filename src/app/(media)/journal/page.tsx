import type { Metadata } from 'next';
import Link from 'next/link';
import { query } from '@/lib/db';
import JournalDesk from '@/components/journal/JournalDesk';
import type { JournalArticleItem } from '@/types/journal';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Journal — Videnskab, regulering & cannabinoid-profiler | weeds.dk',
  description:
    'Det redaktionelle skrivebord for cannabis-videnskab, EU-regulering, det endocannabinoide system og dybdegående analyser til et oplyst publikum.',
};

const FALLBACK_ARTICLES: JournalArticleItem[] = [
  {
    slug: 'the-regulatory-landscape-for-cannabis-in-the-nordics',
    title: 'The regulatory landscape for cannabis in the Nordics',
    author: 'Redaktionen',
    excerpt:
      'En analyse af de regulatoriske forskelle og harmoniseringsudfordringer mellem Danmark, Tyskland og EU Novel Food.',
    hero_image_url: '/images/articles/regulatory_landscape_nordics.jpg',
    tags: ['lovgivning', 'politik', 'eu'],
    category: 'Lovgivning',
    published_at: '2026-06-22T18:36:05.084Z',
    reading_time_minutes: 7,
  },
  {
    slug: 'fytokemisk-restitution-og-vaevspleje',
    title: 'Fytokemisk restitution: Lokal genopbygning af muskelvæv',
    author: 'Dr. Emil Brandt',
    excerpt:
      'Gennemgang af fytocannabinoidernes interaktion med perifere CB2-receptorer i bindevæv og hudbarrieren.',
    hero_image_url: '/images/articles/fytokemisk_restitution.jpg',
    tags: ['ecs', 'restitution', 'fytokemi'],
    category: 'Det Endocannabinoide System',
    published_at: '2026-06-14T19:16:14.880Z',
    reading_time_minutes: 5,
  },
  {
    slug: 'tysklands-store-cannabis-eksperiment-efter-to-aar-hvad-virkede-og-hvad-gik-galt',
    title: 'Tysklands store cannabis-eksperiment: Status på CanG-søjle 1 og klubber',
    author: 'weeds.dk desk',
    excerpt:
      'To år efter Tysklands historiske afkriminalisering evaluerer vi de sociale klubber, domstolene og det europæiske pres.',
    hero_image_url: '/images/articles/germany_legalization_eu.jpg',
    tags: ['lovgivning', 'politik', 'tyskland'],
    category: 'Lovgivning & EU',
    published_at: '2026-08-08T08:22:47.230Z',
    reading_time_minutes: 8,
  },
  {
    slug: 'soevnens-fysiologiske-arkitektur',
    title: 'Søvnens fysiologiske arkitektur: Homøostase og receptorer',
    author: 'Redaktionen',
    excerpt:
      'Hvordan det endocannabinoide system samspiller med melatonin og adenosin i reguleringen af døgnrytmen.',
    hero_image_url: '/images/articles/soevn_fysiologi.jpg',
    tags: ['ecs', 'sleep', 'homøostase'],
    category: 'Det Endocannabinoide System',
    published_at: '2026-06-14T19:16:14.880Z',
    reading_time_minutes: 6,
  },
  {
    slug: 'cbd-novel-food-approval-in-the-eu-the-road-ahead-for-2025',
    title: 'CBD Novel Food Approval in the EU: The Regulatory Road Ahead',
    author: 'EU Compliance Desk',
    excerpt:
      'Gennemgang af EFSA-sikkerhedsdata, isolater vs. fuldspektrum og tidslinjen for godkendelse i det indre marked.',
    hero_image_url: '/images/articles/eu_novel_food_cbd_header.jpg',
    tags: ['lovgivning', 'forskning', 'eu'],
    category: 'Lovgivning & EU',
    published_at: '2026-11-09T12:00:00.803Z',
    reading_time_minutes: 6,
  },
  {
    slug: 'hvad-er-decarboxylering',
    title: 'Hvad er decarboxylering? Kemien bag syreformerne i hamp',
    author: 'Botanisk Laboratorium',
    excerpt:
      'En molekylær forklaring på hvordan inaktive syreformer som THCA og CBDA omdannes til aktive forbindelser.',
    hero_image_url: '/images/articles/hvad_er_decarboxylering.jpg',
    tags: ['cannabinoider', 'videnskab', 'decarboxylering'],
    category: 'Cannabinoid-profiler',
    published_at: '2026-11-09T12:14:52.615Z',
    reading_time_minutes: 4,
  },
];

async function getArticles(): Promise<JournalArticleItem[]> {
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
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      author: r.author || 'weeds.dk',
      hero_image_url: r.hero_image_url,
      tags: Array.isArray(r.tags) ? r.tags : [],
      category: r.category || 'Videnskab',
      published_at: r.published_at ? new Date(r.published_at).toISOString() : new Date().toISOString(),
      reading_time_minutes: r.reading_time_minutes || 5,
    }));
  } catch (error) {
    console.error('Failed to fetch journal articles from database, using fallback:', error);
    return FALLBACK_ARTICLES;
  }
}

export default async function JournalIndexPage() {
  const articles = await getArticles();

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="py-16 md:py-20 px-6 border-b border-[#E2E8F0] bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#6B8E6B] text-xs tracking-[0.3em] uppercase mb-3 font-semibold">
            weeds.dk — Videnskabs- &amp; Lovgivningsdesk
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#2D3748] tracking-tight font-serif mb-4 leading-tight">
            Nordic Botanical Perspectives
          </h1>
          <p className="text-[#718096] text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Saglig, uafhængig journalistik om cannabinoid-forskning, europæisk regulering,
            det endocannabinoide system og kooperativ erhvervsudvikling.
          </p>

          <div className="mt-8">
            <Link
              href="/historie/kriminalisering-1930-1961"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E2E8F0] text-xs text-[#2D3748] hover:border-[#2D3748] shadow-sm transition font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-[#6B8E6B]" />
              <span>Nyt historisk dossier: Kriminaliseringen af cannabis (1930–1961) →</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Journal Desk Section */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <JournalDesk initialArticles={articles} />
      </main>
    </div>
  );
}
