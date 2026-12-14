'use client';

import { useState } from 'react';
import Link from 'next/link';

export interface MediaItem {
  id: string;
  url: string;
  platform: string;
  media_type: string;
  title: string;
  description: string;
  thumbnail_url: string;
  embed_id: string | null;
  embed_url: string | null;
  author_name: string | null;
  curator_note: string | null;
  profile_name?: string | null;
  profile_slug?: string | null;
  created_at: string;
}

interface MediaFeedProps {
  initialItems: MediaItem[];
}

export default function MediaFeed({ initialItems }: MediaFeedProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'video' | 'social' | 'article'>('all');
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const filteredItems = initialItems.filter(item => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'video') return item.platform === 'youtube' || item.platform === 'tiktok' || item.media_type === 'video';
    if (activeFilter === 'social') return item.platform === 'instagram' || item.platform === 'facebook' || item.platform === 'twitter';
    if (activeFilter === 'article') return item.media_type === 'article' || item.platform === 'web';
    return true;
  });

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 mb-12 flex-wrap">
        {[
          { id: 'all', label: 'Alt Indhold' },
          { id: 'video', label: 'Videoer & Podcasts' },
          { id: 'social', label: 'Social & Reels' },
          { id: 'article', label: 'Artikler & Kilder' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as 'all' | 'video' | 'social' | 'article')}
            className={`px-4 py-2 text-xs uppercase tracking-wider rounded-full transition-all duration-200 ${
              activeFilter === tab.id
                ? 'bg-[#2D3748] text-white shadow-sm font-medium'
                : 'bg-white text-[#718096] border border-[#E2E8F0] hover:border-[#2D3748] hover:text-[#2D3748]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[#E2E8F0] rounded-2xl max-w-xl mx-auto p-8">
          <p className="text-[#718096] text-base mb-2">Ingen medier fundet under dette filter.</p>
          <p className="text-xs text-[#A0AEC0]">Nyt indhold tilføjes løbende af redaktionen.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => {
            const isYoutube = item.platform === 'youtube';
            const isInstagram = item.platform === 'instagram';
            const isFacebook = item.platform === 'facebook';
            const isPdf = item.platform === 'pdf';
            const hasExternalLink =
              Boolean(item.url) &&
              (item.url.startsWith('http://') ||
                item.url.startsWith('https://') ||
                item.url.startsWith('/'));
            const isSocialEmbed = (isInstagram || isFacebook) && Boolean(item.embed_url);
            const isPlaying = playingVideoId === item.id;

            return (
              <article
                key={item.id}
                className="group bg-white rounded-xl border border-[#E2E8F0] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Media Embed / Thumbnail */}
                  <div
                    className={`relative overflow-hidden ${
                      isSocialEmbed ? 'h-[420px] bg-white border-b border-[#E2E8F0]' : 'aspect-video bg-[#F7F5F0]'
                    }`}
                  >
                    {/* YouTube Video with click-to-play */}
                    {isYoutube && item.embed_url ? (
                      isPlaying ? (
                        <iframe
                          src={`${item.embed_url}?autoplay=1`}
                          title={item.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      ) : (
                        <div
                          role="button"
                          tabIndex={0}
                          aria-label={`Afspil video: ${item.title}`}
                          onClick={() => setPlayingVideoId(item.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setPlayingVideoId(item.id);
                            }
                          }}
                          className="w-full h-full cursor-pointer relative group/thumb"
                        >
                          <img
                            src={item.thumbnail_url || `https://img.youtube.com/vi/${item.embed_id}/hqdefault.jpg`}
                            alt={item.title}
                            width={640}
                            height={360}
                            className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover/thumb:bg-black/30 transition-colors flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-white/90 group-hover/thumb:bg-white text-[#2D3748] flex items-center justify-center shadow-lg transition-transform group-hover/thumb:scale-110">
                              <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )
                    ) : isSocialEmbed && item.embed_url ? (
                      <iframe
                        src={item.embed_url}
                        title={item.title}
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : item.thumbnail_url ? (
                      <img
                        src={item.thumbnail_url}
                        alt={item.title}
                        width={640}
                        height={360}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : isPdf ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4F1EA] to-[#E9E4D8] text-[#2D3748]">
                        <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/90 border border-[#D8D1C3] text-xs font-mono font-bold tracking-wider mb-2 shadow-sm">
                          PDF
                        </span>
                        <span className="text-xs text-[#5A6577] line-clamp-1 max-w-[220px]">
                          {item.author_name || 'Dokumentanalyse'}
                        </span>
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#718096]">
                        <span className="text-xs uppercase tracking-wider">{item.platform}</span>
                      </div>
                    )}

                    {/* Platform Tag */}
                    {!isSocialEmbed && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-medium tracking-wide uppercase px-2.5 py-1 rounded bg-[#FAF9F6]/90 backdrop-blur-sm text-[#2D3748] shadow-sm">
                          {item.platform}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-[#2D3748] mb-2 leading-snug group-hover:text-[#6B8E6B] transition-colors">
                      {hasExternalLink ? (
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          {item.title}
                        </a>
                      ) : (
                        <span>{item.title}</span>
                      )}
                    </h3>

                    {item.curator_note && (
                      <div className="my-3 p-3 bg-[#F7F5F0] rounded-lg border-l-2 border-[#9CAF88]">
                        <p className="text-xs text-[#2D3748] font-serif italic leading-relaxed">
                          &quot;{item.curator_note}&quot;
                        </p>
                        <p className="text-[10px] text-[#718096] mt-1 font-sans uppercase tracking-wider">
                          Redaktionens note
                        </p>
                      </div>
                    )}

                    {item.description && (
                      <p className="text-xs text-[#718096] line-clamp-2 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer link */}
                <div className="px-6 py-3 bg-[#FAF9F6] border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs text-[#718096]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate">{item.author_name || item.platform}</span>
                    {item.profile_name && item.profile_slug && (
                      <Link
                        href={`/media/profiler/${item.profile_slug}`}
                        className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full bg-[#E8EFE8] text-[#4A6B4A] hover:bg-[#D4E2D4] font-medium transition-colors"
                      >
                        {item.profile_name}
                      </Link>
                    )}
                  </div>
                  {hasExternalLink ? (
                    <span className="shrink-0 text-[11px] uppercase tracking-wider text-[#6B8E6B]">
                      {item.platform} ↗
                    </span>
                  ) : (
                    <span className="shrink-0 text-[11px] uppercase tracking-wider text-[#A0AEC0]">
                      PDF-kilde
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

