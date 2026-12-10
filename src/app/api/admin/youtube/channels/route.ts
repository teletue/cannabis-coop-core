import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/adminAuth';

export const runtime = 'nodejs';

const VALID_STATUSES = new Set(['pending', 'approved', 'rejected']);

/**
 * PATCH /api/admin/youtube/channels
 * Updates a YouTube channel's moderation status ('pending' | 'approved' | 'rejected').
 */
export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const channelId = typeof body?.channelId === 'string' ? body.channelId.trim() : '';
    const status = typeof body?.status === 'string' ? body.status.trim() : '';

    if (!channelId) {
      return NextResponse.json({ error: 'Manglende channelId' }, { status: 400 });
    }
    if (!VALID_STATUSES.has(status)) {
      return NextResponse.json(
        { error: 'Ugyldig status (brug pending, approved eller rejected)' },
        { status: 400 }
      );
    }

    const res = await query(
      `UPDATE channels
       SET status = $1, updated_at = NOW()
       WHERE channel_id = $2
       RETURNING channel_id, name, status, created_at, updated_at`,
      [status, channelId]
    );

    if (res.rowCount === 0) {
      return NextResponse.json({ error: 'Kanal ikke fundet' }, { status: 404 });
    }

    return NextResponse.json(
      { channel: res.rows[0] },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[AdminYouTubeChannelsPATCH] Failed:', err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
