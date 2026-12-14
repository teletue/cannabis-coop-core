'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { BlåBogProfile, ProfileRoleCategory, ProfileCategoryDef } from '@/types/profiler';

const CATEGORIES: ProfileCategoryDef[] = [
  {
    id: 'alle',
    label: 'Alle profiler',
    description: 'Samlet fortegnelse over centrale stemmer i den danske og nordiske cannabis-samtale.',
  },
  {
    id: 'forskning',
    label: 'Forskning & videnskab',
    description: 'Forskere, biologer og akademikere med fokus på fytokemi og det endocannabinoide system.',
  },
  {
    id: 'klinisk',
    label: 'Klinisk praksis',
    description: 'Læger, specialister og sundhedsfaglige aktører i den medicinske forsøgsordning.',
  },
  {
    id: 'politik',
    label: 'Politik & jura',
    description: 'Debattører, politikere, jurister og aktivister for afkriminalisering og frihed.',
  },
  {
    id: 'industri',
    label: 'Industri & kultur',
    description: 'Bæredygtige iværksættere, forfattere, foreninger og pionerer inden for industrihamp.',
  },
];

interface ProfilerDirectoryProps {
  initialProfiles: BlåBogProfile[];
}

export default function ProfilerDirectory({ initialProfiles }: ProfilerDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<ProfileRoleCategory>('alle');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProfiles = useMemo(() => {
    return initialProfiles.filter((profile) => {
      // 1. Category match
      if (activeCategory !== 'alle') {
        const textToSearch = [
          profile.role_or_title || '',
          profile.bio || '',
          ...(profile.tags || []),
          profile.entity_type,
          profile.name,
        ]
          .join(' ')
          .toLowerCase();

        if (activeCategory === 'forskning') {
          const match = /forsk|videnskab|phd|professor|biolog|academic|research/i.test(textToSearch);
          if (!match) return false;
        } else if (activeCategory === 'klinisk') {
          const match = /klinik|læge|medic|specialist|patient|hospital/i.test(textToSearch);
          if (!match) return false;
        } else if (activeCategory === 'politik') {
          const match = /politik|parti|debat|aktivist|jura|advokat|frihed|forbud/i.test(textToSearch);
          if (!match) return false;
        } else if (activeCategory === 'industri') {
          const match = /forfatter|journalist|iværksætter|virksomhed|dyrk|industri|kultur|musik/i.test(
            textToSearch
          );
          if (!match) return false;
        }
      }

      // 2. Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inName = profile.name.toLowerCase().includes(q);
        const inRole = (profile.role_or_title || '').toLowerCase().includes(q);
        const inBio = (profile.bio || '').toLowerCase().includes(q);
        const inTags = (profile.tags || []).some((t) => t.toLowerCase().includes(q));
        if (!inName && !inRole && !inBio && !inTags) return false;
      }

      return true;
    });
  }, [initialProfiles, activeCategory, searchQuery]);

  return (
    <div className="space-y-10">
      {/* Category Pills & Search */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E2E8F0]">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#6B8E6B] font-semibold">
              Kategorisering
            </span>
            <h2 className="text-xl font-light text-[#2D3748] font-serif mt-0.5">
              Filtrér efter Fagområde
            </h2>
          </div>

          <div className="w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Søg person, virksomhed..."
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] text-[#2D3748] placeholder-[#A0AEC0] focus:outline-none focus:border-[#2D3748]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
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

        <p className="text-xs text-[#718096] mt-4">
          {CATEGORIES.find((c) => c.id === activeCategory)?.description}
        </p>
      </div>

      {/* Profile Cards Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-[#2D3748] font-serif">
            Registrerede profiler ({filteredProfiles.length})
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

        {filteredProfiles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0] p-8">
            <p className="text-[#718096] text-base mb-2">Ingen profiler matcher din søgning.</p>
            <p className="text-xs text-[#A0AEC0]">Prøv at nulstille søgefeltet eller skifte kategori.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfiles.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    {p.image_url ? (
                      <img
                        src={p.image_url}
                        alt={p.name}
                        width={64}
                        height={64}
                        loading="lazy"
                        className="w-16 h-16 rounded-xl object-cover border border-[#E2E8F0] flex-shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] text-[#2D3748] flex items-center justify-center font-serif text-2xl font-light flex-shrink-0">
                        {p.name.charAt(0)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF9F6] text-[#6B8E6B] font-semibold border border-[#E2E8F0]">
                          {p.entity_type === 'company' ? 'Organisation' : 'Person'}
                        </span>
                        {p.media_count !== undefined && p.media_count > 0 && (
                          <span className="text-[10px] text-[#718096] bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                            {p.media_count} medier
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-[#2D3748] truncate">
                        <Link
                          href={`/media/profiler/${p.slug}`}
                          className="hover:text-[#6B8E6B] hover:underline transition-colors"
                        >
                          {p.name}
                        </Link>
                      </h3>
                      {p.role_or_title && (
                        <p className="text-xs text-[#718096] truncate">{p.role_or_title}</p>
                      )}
                    </div>
                  </div>

                  {p.bio && (
                    <p className="text-xs text-[#4A5568] line-clamp-3 leading-relaxed mb-4">
                      {p.bio}
                    </p>
                  )}

                  {p.tags && p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {p.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-[#718096] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E8F0]"
                        >
                          #{tag.replace(/^#/, '')}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="px-6 py-3 bg-[#FAF9F6] border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-[#718096]">
                    {p.website_url && (
                      <a
                        href={p.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#2D3748] underline"
                      >
                        Web ↗
                      </a>
                    )}
                    {p.social_links?.youtube && (
                      <a
                        href={p.social_links.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#2D3748]"
                      >
                        YT
                      </a>
                    )}
                    {p.social_links?.facebook && (
                      <a
                        href={p.social_links.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#2D3748]"
                      >
                        FB
                      </a>
                    )}
                    {p.social_links?.instagram && (
                      <a
                        href={p.social_links.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#2D3748]"
                      >
                        IG
                      </a>
                    )}
                  </div>

                  <span className="text-[11px] text-[#A0AEC0]">
                    {p.media_count || 0} medier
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
