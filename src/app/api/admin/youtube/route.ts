import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getYouTubeResearchData } from '@/lib/youtubeAdmin';

export const runtime = 'nodejs';

/**
 * GET /api/admin/youtube
 * Returns channels (pending + approved), latest 30 video summaries, and entities.
 */
export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await getYouTubeResearchData();
    return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[AdminYouTubeGET] Failed:', err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
