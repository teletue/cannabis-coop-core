import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import Link from 'next/link';
import { query } from '@/lib/db';
import ArticleHeader from '@/components/media/ArticleHeader';
import ArticleContent from '@/components/media/ArticleContent';
import ArticleFooter from '@/components/media/ArticleFooter';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';
import { resolveImageUrl } from '@/lib/storage';

export const dynamic = 'force-dynamic';

interface Article {
  slug: string;
  title: string;
  body: string;
  excerpt: string | null;
  seo_title: string | null;
  meta_description: string | null;
  author: string;
  hero_image_url: string;
  tags: string[];
  published_at: string;
  updated_at: string | null;
}

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const result = await query(
      `SELECT slug, title, body, excerpt, seo_title, meta_description, author, hero_image_url, tags, published_at, updated_at
       FROM journal_articles
       WHERE slug = $1 AND status = 'published'`,
      [slug]
    );
    return result.rows[0] || null;
  } catch (error) {
    console.error('Failed to fetch article:', error);
    return null;
  }
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: 'Artikel ikke fundet — weeds.dk',
      robots: { index: false, follow: false },
    };
  }

  const title = article.seo_title || `${article.title} — weeds.dk Nyheder`;
  const description =
    article.meta_description ||
    article.excerpt ||
    article.body.replace(/[#>*_\[\]]+/g, ' ').trim().slice(0, 155);
  const resolvedHero = resolveImageUrl(article.hero_image_url);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl(`/nyheder/${article.slug}`),
    },
    openGraph: {
      title: article.title,
      description,
      url: canonicalUrl(`/nyheder/${article.slug}`),
      siteName: 'weeds.dk',
      locale: 'da_DK',
      type: 'article',
      publishedTime: article.published_at,
      ...(resolvedHero ? { images: [resolvedHero] } : {}),
    },
  };
}

export default async function NyhedArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const headersList = await headers();
  const countryCode = headersList.get('x-country-code') || 'DK';
  const resolvedHero = resolveImageUrl(article.hero_image_url);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl(`/nyheder/${article.slug}`)}#article`,
        headline: article.title,
        description:
          article.meta_description ||
          article.excerpt ||
          article.body.replace(/[#>*_\[\]]+/g, ' ').trim().slice(0, 155),
        inLanguage: 'da-DK',
        url: canonicalUrl(`/nyheder/${article.slug}`),
        datePublished: article.published_at,
        dateModified: article.updated_at || article.published_at,
        author: {
          '@type': 'Organization',
          name: article.author || 'weeds.dk',
        },
        publisher: { '@id': `${SITE_URL}/#organization` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        ...(resolvedHero ? { image: resolvedHero } : {}),
      },
      buildBreadcrumbSchema([
        { name: 'Hjem', path: '/' },
        { name: 'Nyheder', path: '/nyheder' },
        { name: article.title, path: `/nyheder/${article.slug}` },
      ]),
    ],
  };

  return (
    <div className="min-h-screen py-12 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto">
        <nav
          aria-label="Brødkrumme"
          className="flex items-center gap-2 text-xs text-[#718096] uppercase tracking-wider mb-6"
        >
          <Link href="/" className="hover:text-[#2D3748] transition-colors">
            Hjem
          </Link>
          <span>/</span>
          <Link href="/nyheder" className="hover:text-[#2D3748] transition-colors">
            Nyheder
          </Link>
          <span>/</span>
          <span className="text-[#6B8E6B] font-medium line-clamp-1">{article.title}</span>
        </nav>

        <ArticleHeader
          title={article.title}
          author={article.author}
          heroImageUrl={article.hero_image_url}
          publishedAt={article.published_at}
        />

        <ArticleContent body={article.body} />

        {/* Dynamic product recommendations based on article tags */}
        <ArticleFooter articleTags={article.tags} countryCode={countryCode} />
      </div>
    </div>
  );
}
