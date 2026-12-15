'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { JournalArticleItem } from '@/types/journal';
import type { NyhederCategoryMeta, NyhederCategorySlug } from '@/lib/editorialCategories';

type DeskFilterSlug = 'alle' | NyhederCategorySlug;

interface JournalDeskProps {
  initialArticles: JournalArticleItem[];
  categories: readonly NyhederCategoryMeta[];
  categoryMatches: Record<NyhederCategorySlug, string[]>;
}

export default function JournalDesk({
  initialArticles,
  categories,
  categoryMatches,
}: JournalDeskProps) {
  const [activeCategory, setActiveCategory] = useState<DeskFilterSlug>('alle');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categorySlugSets = useMemo(() => {
    const sets = {} as Record<NyhederCategorySlug, Set<string>>;
    for (const cat of categories) {
      sets[cat.slug] = new Set(categoryMatches[cat.slug] || []);
    }
    return sets;
  }, [categories, categoryMatches]);

  // Filtered articles using server-computed category matches + live search
  const filteredArticles = useMemo(() => {
    return initialArticles.filter((article) => {
      if (activeCategory !== 'alle') {
        const matchSet = categorySlugSets[activeCategory];
        if (!matchSet || !matchSet.has(article.slug)) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = article.title.toLowerCase().includes(q);
        const inExcerpt = (article.excerpt || '').toLowerCase().includes(q);
        const inAuthor = (article.author || '').toLowerCase().includes(q);
        const inTags = (article.tags || []).some((t) => t.toLowerCase().includes(q));
        if (!inTitle && !inExcerpt && !inAuthor && !inTags) return false;
      }

      return true;
    });
  }, [initialArticles, activeCategory, searchQuery, categorySlugSets]);

  const activeCategoryMeta = categories.find((c) => c.slug === activeCategory);
  const showFeaturedSpot = activeCategory === 'alle' && !searchQuery.trim();
  const featuredArticle = showFeaturedSpot ? initialArticles[0] || null : null;
  const visibleArticles = showFeaturedSpot
    ? filteredArticles.filter((a) => a.slug !== featuredArticle?.slug)
    : filteredArticles;

  return (
    <div className="space-y-12">
      {/* Category Pills & Search Bar */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E2E8F0]">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
              Redaktionel sortering
            </span>
            <h2 className="text-xl font-light text-[#2D3748] font-serif mt-0.5">
              Udforsk efter emneområde
            </h2>
          </div>

          {/* Search Input */}
          <div className="w-full md:w-72">
            <label htmlFor="nyheder-search" className="sr-only">
              Søg i nyheder og analyser
            </label>
            <input
              id="nyheder-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Søg i nyheder, forskning..."
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] text-[#2D3748] placeholder-[#A0AEC0] focus:outline-none focus:border-[#2D3748]"
            />
          </div>
        </div>

        {/* Interactive Filter Buttons (zero crawl bloat per SR-06) */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('alle')}
            className={`text-xs px-4 py-2 rounded-full transition-all duration-200 font-medium ${
              activeCategory === 'alle'
                ? 'bg-[#2D3748] text-white shadow-sm'
                : 'bg-[#FAF9F6] text-[#718096] border border-[#E2E8F0] hover:text-[#2D3748] hover:border-[#CBD5E0]'
            }`}
          >
            Alle nyheder
          </button>
          {categories.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`text-xs px-4 py-2 rounded-full transition-all duration-200 font-medium ${
                  isActive
                    ? 'bg-[#2D3748] text-white shadow-sm'
                    : 'bg-[#FAF9F6] text-[#718096] border border-[#E2E8F0] hover:text-[#2D3748] hover:border-[#CBD5E0]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#718096]">
          <p>
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Samlet oversigt over publicerede nyheder, lovgivningsanalyser og forskningsartikler.'}
          </p>
          {activeCategoryMeta && (
            <Link
              href={`/nyheder/kategori/${activeCategoryMeta.slug}`}
              className="text-[#6B8E6B] hover:text-[#2D3748] font-medium shrink-0 transition-colors"
            >
              Åbn kategorisiden: {activeCategoryMeta.label} →
            </Link>
          )}
        </div>
      </div>

      {/* Featured Editorial Anchor Spot (show when filter is 'alle' and no search query) */}
      {showFeaturedSpot && featuredArticle && (
        <article className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 aspect-[16/10] bg-[#F7F5F0] overflow-hidden relative">
              {featuredArticle.hero_image_url ? (
                <img
                  src={featuredArticle.hero_image_url}
                  alt={featuredArticle.title}
                  width={960}
                  height={600}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#9CAF88]">
                  <span className="text-xs uppercase tracking-widest">weeds.dk Nyheder</span>
                </div>
              )}
              <div className="absolute top-4 left-4">
                <span className="text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded bg-[#121312]/80 backdrop-blur text-white shadow">
                  Fremhævet baggrundsartikel
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-[#6B8E6B] font-medium bg-[#E8EFE8] px-2.5 py-0.5 rounded-full">
                    {featuredArticle.category || 'Videnskab og lov'}
                  </span>
                  <span className="text-xs text-[#718096]">
                    {featuredArticle.reading_time_minutes || 6} min læsetid
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-light text-[#2D3748] tracking-tight font-serif mb-4 leading-snug">
                  <Link
                    href={`/nyheder/${featuredArticle.slug}`}
                    className="hover:text-[#6B8E6B] transition-colors after:absolute after:inset-0"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#4A5568] leading-relaxed font-light mb-6">
                  {featuredArticle.excerpt ||
                    'Dybdegående journalistisk analyse af den regulatoriske og biokemiske udvikling i Norden og Europa.'}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#718096]">
                <span>
                  Af {featuredArticle.author || 'Redaktionen'} ·{' '}
                  {new Date(featuredArticle.published_at).toLocaleDateString('da-DK', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
                <span className="font-medium text-[#2D3748]" aria-hidden="true">
                  Læs artiklen →
                </span>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Articles Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-[#2D3748] font-serif">
            {activeCategoryMeta
              ? `Artikler i ${activeCategoryMeta.label} (${filteredArticles.length})`
              : `Artikler og baggrund (${filteredArticles.length})`}
          </h2>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs text-[#718096] hover:text-[#2D3748] underline"
            >
              Nulstil søgning
            </button>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0] p-8">
            <p className="text-[#718096] text-base mb-2">Ingen artikler matcher din filtrering.</p>
            <p className="text-xs text-[#A0AEC0]">
              Prøv at vælge en anden kategori eller rydde søgefeltet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between relative"
              >
                <div>
                  <div className="aspect-video bg-[#F7F5F0] overflow-hidden relative">
                    {article.hero_image_url ? (
                      <img
                        src={article.hero_image_url}
                        alt={article.title}
                        width={640}
                        height={360}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs tracking-widest text-[#9CAF88] uppercase">
                        weeds.dk
                      </div>
                    )}
                    {article.category && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-white/90 backdrop-blur text-[#2D3748] shadow-sm">
                          {article.category}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      {(article.tags || []).slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-[#718096] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0]"
                        >
                          #{tag.replace(/^#/, '')}
                        </span>
                      ))}
                      <span className="text-[11px] text-[#A0AEC0] ml-auto">
                        {article.reading_time_minutes || 5} min
                      </span>
                    </div>

                    <h3 className="text-base font-medium text-[#2D3748] mb-2 leading-snug group-hover:text-[#6B8E6B] transition-colors">
                      <Link
                        href={`/nyheder/${article.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    {article.excerpt && (
                      <p className="text-xs text-[#718096] line-clamp-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 py-3 bg-[#FAF9F6] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#718096]">
                  <span className="truncate max-w-[160px]">
                    {article.author || 'weeds.dk desk'}
                  </span>
                  <span className="font-medium text-[#2D3748]" aria-hidden="true">
                    Læs artikel →
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
