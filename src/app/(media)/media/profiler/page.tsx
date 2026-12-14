import type { Metadata } from 'next';
import Link from 'next/link';
import { query } from '@/lib/db';
import ProfilerDirectory from '@/components/profiler/ProfilerDirectory';
import { canonicalUrl } from '@/lib/seo';
import type { BlåBogProfile } from '@/types/profiler';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blå Bog — personer, forskere & organisationer | weeds.dk',
  description:
    'Det autoritative katalog over forskere, læger, debattører, aktivister og virksomheder, der præger den danske og nordiske cannabis-samtale.',
  alternates: {
    canonical: canonicalUrl('/media/profiler'),
  },
};

async function getProfiles(): Promise<BlåBogProfile[]> {
  try {
    const res = await query(
      `SELECT p.id, p.name, p.slug, p.entity_type, p.role_or_title, p.bio, p.image_url,
              p.website_url, p.social_links, p.tags, p.is_featured, p.status,
              COUNT(m.id)::int as media_count
       FROM profiles p
       LEFT JOIN media_items m ON m.profile_id = p.id AND m.status = 'published'
       WHERE p.status = 'published'
       GROUP BY p.id
       ORDER BY p.is_featured DESC, p.name ASC`
    );
    return res.rows.map((row) => ({
      ...row,
      social_links: row.social_links || {},
      tags: Array.isArray(row.tags) ? row.tags : [],
    }));
  } catch (err) {
    console.error('Failed to load profiles:', err);
    return [];
  }
}

export default async function ProfilerDirectoryPage() {
  const profiles = await getProfiles();

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="py-16 md:py-20 px-6 border-b border-[#E2E8F0] bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#718096] uppercase tracking-wider mb-6">
            <Link href="/" className="hover:text-[#2D3748] transition-colors">
              Hjem
            </Link>
            <span>/</span>
            <Link href="/media" className="hover:text-[#2D3748] transition-colors">
              Media Hub
            </Link>
            <span>/</span>
            <span className="text-[#6B8E6B] font-medium">Blå Bog-profiler</span>
          </nav>

          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-[#6B8E6B] font-semibold block mb-3">
              Fortegnelse over stemmer og aktører
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#2D3748] tracking-tight font-serif mb-4 leading-tight">
              Blå Bog: Personer og organisationer
            </h1>
            <p className="text-[#718096] text-base md:text-lg font-light leading-relaxed">
              En kurateret biografisk oversigt over forskere, læger, debattører, forfattere og
              virksomheder, der bidrager sagligt til den danske og europæiske samtale om hamp og frihed.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content (single <main> comes from (media)/layout.tsx per SR-01) */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <ProfilerDirectory initialProfiles={profiles} />
      </div>
    </div>
  );
}
