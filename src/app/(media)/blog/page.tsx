import type { Metadata } from 'next';
import { blogPosts, type BlogPost } from '@/lib/blog-data';
import { query } from '@/lib/db';
import { canonicalUrl } from '@/lib/seo';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog & holdninger — europæisk hamp-regulering & andelstanke | weeds.dk',
  description:
    'Lederartikler, analyser og debatter om den europæiske hamp-branche, regulering på data og andelsbevægelsen.',
  alternates: {
    canonical: canonicalUrl('/blog'),
  },
};

const MOOD_LABELS: Record<string, string> = {
  observation: 'Observation',
  essay: 'Essay',
  critique: 'Analyse & kritik',
  rant: 'Debat',
  note: 'Feltnote',
};

async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await query(
      `SELECT slug, title, excerpt, body, author, mood, published_at, created_at
       FROM feltnoter
       WHERE status = 'published'
       ORDER BY COALESCE(published_at, created_at) DESC`
    );

    const dbPosts: BlogPost[] = res.rows.map((r) => {
      const words = String(r.body || '').trim().split(/\s+/).filter(Boolean).length;
      return {
        slug: r.slug,
        title: r.title,
        excerpt: r.excerpt || String(r.body || '').slice(0, 220),
        body: r.body,
        author: r.author || 'Redaktionen',
        authorTitle: MOOD_LABELS[r.mood] || 'Blog',
        publishedAt: r.published_at || r.created_at,
        readingTimeMinutes: Math.max(1, Math.round(words / 200)),
      };
    });

    const seen = new Set(dbPosts.map((p) => p.slug));
    return [...dbPosts, ...blogPosts.filter((p) => !seen.has(p.slug))];
  } catch {
    return blogPosts;
  }
}

export default async function BlogIndexPage() {
  const posts = await getAllBlogPosts();

  return (
    <div className="min-h-screen bg-[#070b13] text-[#f1f5f9] font-sans py-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center mb-16 border-b border-slate-900/80 pb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-teal-400">
            Opinion &amp; perspektiv
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent mt-2 mb-4">
            Mediets stilling
          </h1>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
            Lederartikler, analyser og debatter om den europæiske hamp-branche og andelsbevægelsen.
          </p>
        </header>

        {/* Article list (single-link card pattern per SR-03) */}
        <div className="space-y-12">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group border-b border-slate-900/40 pb-10 last:border-0 relative"
            >
              <div className="flex items-center gap-3 text-xs text-slate-500 mb-3 font-medium">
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

              <h2 className="text-2xl font-bold text-white group-hover:text-teal-300 transition duration-150 mb-3 leading-snug">
                <Link
                  href={`/blog/${post.slug}`}
                  className="after:absolute after:inset-0"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>

              <span
                className="text-xs font-semibold text-teal-400 group-hover:text-teal-300 transition inline-flex items-center gap-1.5"
                aria-hidden="true"
              >
                Læs hele indlægget <span>→</span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
