import type { Metadata } from 'next';
import { blogPosts, type BlogPost } from '@/lib/blog-data';
import { query } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProgressBar from '@/components/ProgressBar';
import { buildBreadcrumbSchema, canonicalUrl, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const MOOD_LABELS: Record<string, string> = {
  observation: 'Observation',
  essay: 'Essay',
  critique: 'Analyse & kritik',
  rant: 'Debat',
  note: 'Feltnote',
};

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const res = await query(
      `SELECT slug, title, excerpt, body, author, mood, published_at, created_at
       FROM feltnoter
       WHERE slug = $1 AND status = 'published'
       LIMIT 1`,
      [slug]
    );
    if (res.rows.length > 0) {
      const r = res.rows[0];
      const words = String(r.body || '').trim().split(/\s+/).filter(Boolean).length;
      return {
        slug: r.slug,
        title: r.title,
        excerpt: r.excerpt || '',
        body: r.body,
        author: r.author || 'Redaktionen',
        authorTitle: MOOD_LABELS[r.mood] || 'Blog',
        publishedAt: r.published_at || r.created_at,
        readingTimeMinutes: Math.max(1, Math.round(words / 200)),
      };
    }
  } catch {
    // Fall back to static blogPosts
  }
  return blogPosts.find((p) => p.slug === slug) ?? null;
}

// Simple and robust parser to render basic markdown elements without external dependencies
function renderMarkdown(text: string) {
  const blocks = text.split('\n\n');
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('# ')) {
      return (
        <h1 key={index} className="text-3xl md:text-4xl font-extrabold text-white mt-8 mb-4 tracking-tight leading-tight">
          {trimmed.replace(/^#\s+/, '')}
        </h1>
      );
    }
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={index} className="text-2xl font-bold text-slate-100 mt-8 mb-4 tracking-tight">
          {trimmed.replace(/^##\s+/, '')}
        </h2>
      );
    }
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={index} className="text-xl font-bold text-slate-200 mt-6 mb-3 tracking-tight">
          {trimmed.replace(/^###\s+/, '')}
        </h3>
      );
    }
    if (trimmed.startsWith('> ')) {
      const quote = trimmed
        .split('\n')
        .map((line) => line.replace(/^>\s?/, ''))
        .join(' ');
      return (
        <blockquote
          key={index}
          className="border-l-2 border-teal-400/70 pl-5 my-6 italic text-slate-200 text-lg leading-relaxed"
        >
          {quote}
        </blockquote>
      );
    }
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const items = trimmed.split('\n').map((item) => item.replace(/^[-*]\s+/, ''));
      return (
        <ul key={index} className="list-disc pl-6 space-y-2 text-slate-300 my-4">
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{item}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={index} className="text-slate-300 text-lg md:text-xl leading-relaxed mb-6 font-serif">
        {trimmed}
      </p>
    );
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: 'Indlæg ikke fundet — weeds.dk',
      robots: { index: false, follow: false },
    };
  }

  const desc = post.excerpt || post.body.replace(/[#>*_\[\]]+/g, ' ').trim().slice(0, 155);

  return {
    title: `${post.title} — Blog | weeds.dk`,
    description: desc,
    alternates: {
      canonical: canonicalUrl(`/blog/${post.slug}`),
    },
    openGraph: {
      title: `${post.title} | weeds.dk`,
      description: desc,
      url: canonicalUrl(`/blog/${post.slug}`),
      siteName: 'weeds.dk',
      locale: 'da_DK',
      type: 'article',
      publishedTime: new Date(post.publishedAt).toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl(`/blog/${post.slug}`)}#post`,
        headline: post.title,
        description: post.excerpt || post.body.replace(/[#>*_\[\]]+/g, ' ').trim().slice(0, 155),
        inLanguage: 'da-DK',
        url: canonicalUrl(`/blog/${post.slug}`),
        datePublished: new Date(post.publishedAt).toISOString(),
        author: { '@type': 'Organization', name: post.author || 'Redaktionen' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbSchema([
        { name: 'Hjem', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
    ],
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-[#f1f5f9] font-serif py-20 px-6 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProgressBar />

      <div className="max-w-2xl mx-auto">
        {/* Navigation back */}
        <div className="font-sans text-xs mb-10 border-b border-slate-900/60 pb-6">
          <Link
            href="/blog"
            className="text-teal-400 hover:text-teal-300 transition inline-flex items-center gap-1.5"
          >
            <span>←</span> Tilbage til bloggen
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-10 font-sans">
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4 font-medium">
            <span className="text-teal-400 font-bold uppercase tracking-wider">
              {post.authorTitle}
            </span>
            <span>•</span>
            <span>
              {new Date(post.publishedAt).toLocaleDateString('da-DK', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span>•</span>
            <span>{post.readingTimeMinutes} min læsning</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 mt-6 border-t border-b border-slate-900/40 py-4">
            <div className="h-9 w-9 rounded-full bg-teal-500/10 border border-teal-500/25 flex items-center justify-center font-bold text-teal-400 text-xs font-sans">
              {(post.author || 'R').slice(0, 1).toUpperCase()}
            </div>
            <div className="font-sans">
              <p className="text-xs font-bold text-slate-200">{post.author}</p>
              <p className="text-[10px] text-slate-500">Skrevet på vegne af weeds.dk</p>
            </div>
          </div>
        </header>

        {/* Article Body (single <main> comes from (media)/layout.tsx per SR-01) */}
        <article className="prose prose-slate dark:prose-invert max-w-none">
          {renderMarkdown(post.body)}
        </article>

        {/* Article Footer & Bio */}
        <footer className="mt-16 pt-10 border-t border-slate-900/60 font-sans">
          <div className="bg-[#0b1322] border border-slate-800/60 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-base shadow-lg shadow-emerald-500/25 flex-shrink-0">
              C
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Om redaktionen</h4>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                Ledere og analyser udtrykker weeds.dk&apos;s officielle redaktionelle linje. Vi arbejder for et data- og vidensbaseret marked for hamp i Europa med fokus på gennemsigtighed, kvalitet og kooperativt ejerskab.
              </p>
            </div>
          </div>

          {/* Subtle shop CTA bridge */}
          <div className="text-center mt-12">
            <p className="text-slate-500 text-xs mb-3">Er du interesseret i vores fytokemiske formler?</p>
            <Link
              href="/shop"
              className="inline-flex px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg transition border border-slate-700/40 text-slate-200"
              data-sensor-id="blog-footer-shop-cta"
            >
              Gå til shoppen
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
