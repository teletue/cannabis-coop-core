import Link from 'next/link';
import YouTubeResearchClient from '@/components/admin/YouTubeResearchClient';
import { getYouTubeResearchData, type YouTubeResearchData } from '@/lib/youtubeAdmin';

export const dynamic = 'force-dynamic';

export default async function AdminYouTubePage() {
  let initialData: YouTubeResearchData = {
    channels: [],
    videos: [],
    entities: [],
  };

  try {
    initialData = await getYouTubeResearchData();
  } catch (err) {
    console.error('[AdminYouTubePage] Failed to load initial data:', err);
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-sm text-stone-500 hover:text-stone-800">
              ← CMS
            </Link>
            <span className="text-stone-300">|</span>
            <span className="text-sm font-semibold text-stone-800">YouTube-research</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/media"
              className="text-xs px-3 py-1.5 bg-white border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-100 transition"
            >
              Media Hub →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <YouTubeResearchClient initialData={initialData} />
      </main>
    </div>
  );
}
