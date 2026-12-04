import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { query } from '@/lib/db';

export const runtime = 'nodejs';

const ADMIN_COOKIE = 'weeds_admin_token';
const MAX_PATH_LENGTH = 500;

type ResetScope = 'all' | 'page';
type ResetMetric = 'all' | 'views' | 'sessions';

function normalizePath(path: unknown): string | null {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) {
    return null;
  }
  if (path.length > MAX_PATH_LENGTH) return null;
  return path.split('?')[0].split('#')[0];
}

/**
 * POST /api/admin/page-stats/reset
 * Resets anonymous page view and/or session counters (all pages or a single page),
 * optionally including daily history (page_daily_counts). Admin-only.
 */
export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  const expected = process.env.ADMIN_SECRET;

  if (!expected || token !== expected) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: Record<string, unknown> = {};
  try {
    const raw = await request.text();
    if (raw.trim()) {
      body = JSON.parse(raw);
    }
  } catch {
    return NextResponse.json({ error: 'Ugyldig JSON-forespørgsel' }, { status: 400 });
  }

  const scope: ResetScope = body.scope === 'page' ? 'page' : 'all';
  if (body.scope !== undefined && body.scope !== 'all' && body.scope !== 'page') {
    return NextResponse.json({ error: 'Ugyldigt scope (brug "all" eller "page")' }, { status: 400 });
  }

  const metric: ResetMetric =
    body.metric === 'views' || body.metric === 'sessions' ? body.metric : 'all';
  if (
    body.metric !== undefined &&
    body.metric !== 'all' &&
    body.metric !== 'views' &&
    body.metric !== 'sessions'
  ) {
    return NextResponse.json(
      { error: 'Ugyldig metric (brug "all", "views" eller "sessions")' },
      { status: 400 }
    );
  }

  const includeDaily = body.includeDaily !== false;
  let pagePath: string | null = null;

  if (scope === 'page') {
    pagePath = normalizePath(body.pagePath);
    if (!pagePath) {
      return NextResponse.json({ error: 'Manglende eller ugyldig sidesti (pagePath)' }, { status: 400 });
    }
  }

  try {
    if (scope === 'all') {
      if (metric === 'all') {
        await query('DELETE FROM page_session_counts');
        if (includeDaily) {
          await query('DELETE FROM page_daily_counts');
        }
      } else if (metric === 'views') {
        await query('UPDATE page_session_counts SET view_count = 0, updated_at = NOW()');
        if (includeDaily) {
          await query('UPDATE page_daily_counts SET view_count = 0');
        }
      } else {
        await query('UPDATE page_session_counts SET session_count = 0, updated_at = NOW()');
        if (includeDaily) {
          await query('UPDATE page_daily_counts SET session_count = 0');
        }
      }
    } else if (pagePath) {
      if (metric === 'all') {
        await query('DELETE FROM page_session_counts WHERE page_path = $1', [pagePath]);
        if (includeDaily) {
          await query('DELETE FROM page_daily_counts WHERE page_path = $1', [pagePath]);
        }
      } else if (metric === 'views') {
        await query(
          'UPDATE page_session_counts SET view_count = 0, updated_at = NOW() WHERE page_path = $1',
          [pagePath]
        );
        if (includeDaily) {
          await query('UPDATE page_daily_counts SET view_count = 0 WHERE page_path = $1', [
            pagePath,
          ]);
        }
      } else {
        await query(
          'UPDATE page_session_counts SET session_count = 0, updated_at = NOW() WHERE page_path = $1',
          [pagePath]
        );
        if (includeDaily) {
          await query('UPDATE page_daily_counts SET session_count = 0 WHERE page_path = $1', [
            pagePath,
          ]);
        }
      }
    }

    const updated = await query(
      `SELECT page_path, session_count, view_count
       FROM page_session_counts
       ORDER BY view_count DESC
       LIMIT 50`
    );

    return NextResponse.json(
      {
        ok: true,
        scope,
        metric,
        pagePath,
        includeDaily,
        stats: updated.rows,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('[PageStatsReset] Failed:', err);
    return NextResponse.json({ error: 'Kunne ikke nulstille sidestatistik' }, { status: 500 });
  }
}
