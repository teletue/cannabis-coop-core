import { query } from '@/lib/db';
import PageStatsClient, { type PageStat } from './PageStatsClient';

async function getPageStats(): Promise<PageStat[]> {
  try {
    const res = await query(
      `SELECT page_path, session_count, view_count
       FROM page_session_counts
       ORDER BY view_count DESC
       LIMIT 50`
    );
    return res.rows as PageStat[];
  } catch (err) {
    console.error('[PageStats] Failed to fetch page stats:', err);
    return [];
  }
}

/**
 * Anonymous per-page statistics (sessions + page views) for admin pages.
 * Server component — reads directly from page_session_counts and delegates
 * interactive reset controls to PageStatsClient.
 */
export default async function PageStats({ className = '' }: { className?: string }) {
  const pageStats = await getPageStats();
  return <PageStatsClient initialStats={pageStats} className={className} />;
}
