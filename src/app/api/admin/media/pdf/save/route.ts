import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { query } from '@/lib/db';
import type { BlogMood, PdfOutputFormat } from '@/lib/pdfContentGenerator';

export const runtime = 'nodejs';

const ADMIN_COOKIE = 'weeds_admin_token';
const VALID_MOODS: BlogMood[] = ['observation', 'essay', 'critique', 'rant', 'note'];

function slugify(input: string, fallback = 'indhold'): string {
  const base = input
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'oe')
    .replace(/å/g, 'aa')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || fallback}-${suffix}`;
}

function normalizeTags(input: unknown): string[] {
  if (Array.isArray(input)) {
    return Array.from(
      new Set(
        input
          .map((t) => String(t).trim().toLowerCase())
          .filter(Boolean)
          .slice(0, 8)
      )
    );
  }
  if (typeof input === 'string') {
    return Array.from(
      new Set(
        input
          .split(',')
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
          .slice(0, 8)
      )
    );
  }
  return [];
}

/**
 * POST /api/admin/media/pdf/save
 * Persists PDF-generated content as:
 * - article -> draft_articles (draft) or journal_articles (published)
 * - blog    -> feltnoter (draft or published, rendered on /blog)
 * - media   -> media_items (published or hidden, rendered on /media)
 */
export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  const expected = process.env.ADMIN_SECRET;

  if (!expected || token !== expected) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const format = body.format as PdfOutputFormat;
    const publishMode = body.publishMode === 'published' ? 'published' : 'draft';

    const title = String(body.title || '').trim();
    const excerpt = String(body.excerpt || '').trim();
    const contentBody = String(body.body || '').trim();
    const description = String(body.description || excerpt).trim();
    const curatorNote = String(body.curatorNote || '').trim() || null;
    const author = String(body.author || 'Redaktionen').trim().slice(0, 100);
    const category = String(body.category || 'Forskning').trim().slice(0, 100);
    const mood: BlogMood = VALID_MOODS.includes(body.mood) ? body.mood : 'essay';
    const tags = normalizeTags(body.tags);
    const seoTitle = String(body.seoTitle || title).trim().slice(0, 120) || null;
    const metaDescription = String(body.metaDescription || excerpt).trim().slice(0, 200) || null;
    const sourceUrl = String(body.sourceUrl || '').trim();
    const fileName = String(body.fileName || 'dokument.pdf').trim();
    const sourceSummary = String(body.sourceSummary || fileName).trim();
    const profileId = String(body.profileId || '').trim() || null;
    const readingTimeMinutes = Math.max(
      1,
      Number(body.readingTimeMinutes) ||
        Math.round(contentBody.split(/\s+/).filter(Boolean).length / 200) ||
        3
    );

    if (!title) {
      return NextResponse.json({ error: 'Titel er påkrævet.' }, { status: 400 });
    }

    if (format === 'article') {
      if (!contentBody) {
        return NextResponse.json({ error: 'Brødtekst er påkrævet for en artikel.' }, { status: 400 });
      }
      const slug = slugify(title, 'artikel');
      const finalTags = tags.length > 0 ? tags : ['pdf', 'artikel'];

      if (publishMode === 'published') {
        const res = await query(
          `INSERT INTO journal_articles
             (slug, title, body, excerpt, author, hero_image_url, category, tags,
              status, seo_title, meta_description, reading_time_minutes, published_at)
           VALUES ($1, $2, $3, $4, $5, '', $6, $7::varchar[], 'published', $8, $9, $10, NOW())
           RETURNING id, slug, title`,
          [
            slug,
            title,
            contentBody,
            excerpt || null,
            author,
            category,
            finalTags,
            seoTitle,
            metaDescription,
            readingTimeMinutes,
          ]
        );
        const row = res.rows[0];
        return NextResponse.json(
          {
            id: row.id,
            slug: row.slug,
            format: 'article',
            publishMode: 'published',
            redirectUrl: `/admin/articles/${row.id}`,
            liveUrl: `/journal/${row.slug}`,
          },
          { status: 201 }
        );
      }

      const scoutMeta = {
        generator: 'pdf-upload',
        file_name: fileName,
        source_summary: sourceSummary,
        source_url: sourceUrl || null,
        category,
      };

      const res = await query(
        `INSERT INTO draft_articles
           (title, slug, excerpt, body, author, review_status, tags, scout_output)
         VALUES ($1, $2, $3, $4, $5, 'pending_review', $6::text[], $7::jsonb)
         RETURNING id, slug, title`,
        [
          title,
          slug,
          excerpt || null,
          contentBody,
          author,
          finalTags,
          JSON.stringify(scoutMeta),
        ]
      );
      const row = res.rows[0];
      return NextResponse.json(
        {
          id: row.id,
          slug: row.slug,
          format: 'article',
          publishMode: 'draft',
          redirectUrl: `/admin/drafts/${row.id}`,
          liveUrl: null,
        },
        { status: 201 }
      );
    }

    if (format === 'blog') {
      if (!contentBody) {
        return NextResponse.json({ error: 'Brødtekst er påkrævet for et blogindlæg.' }, { status: 400 });
      }
      const slug = slugify(title, 'blog');
      const status = publishMode === 'published' ? 'published' : 'draft';
      const publishedAt = status === 'published' ? new Date().toISOString() : null;

      const res = await query(
        `INSERT INTO feltnoter
           (slug, title, body, excerpt, mood, status, author, published_at, seo_title, meta_description)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         RETURNING id, slug, title, status`,
        [
          slug,
          title,
          contentBody,
          excerpt || null,
          mood,
          status,
          author,
          publishedAt,
          seoTitle,
          metaDescription,
        ]
      );
      const row = res.rows[0];
      return NextResponse.json(
        {
          id: row.id,
          slug: row.slug,
          format: 'blog',
          publishMode: status,
          redirectUrl: `/admin/feltnoter/${row.id}`,
          liveUrl: status === 'published' ? `/blog/${row.slug}` : null,
        },
        { status: 201 }
      );
    }

    if (format === 'media') {
      const mediaStatus = body.status === 'hidden' ? 'hidden' : 'published';
      const mediaUrl = sourceUrl || `pdf://${fileName}`;

      const res = await query(
        `INSERT INTO media_items
           (url, platform, media_type, title, description, thumbnail_url,
            embed_id, embed_url, author_name, curator_note, status, profile_id)
         VALUES ($1, 'pdf', 'article', $2, $3, '', NULL, NULL, $4, $5, $6, $7)
         RETURNING *`,
        [
          mediaUrl,
          title,
          description || sourceSummary,
          author,
          curatorNote,
          mediaStatus,
          profileId,
        ]
      );
      const row = res.rows[0];
      return NextResponse.json(
        {
          id: row.id,
          item: row,
          format: 'media',
          publishMode: mediaStatus,
          redirectUrl: '/admin/media',
          liveUrl: mediaStatus === 'published' ? '/media' : null,
        },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { error: 'Ugyldigt format (brug article, blog eller media).' },
      { status: 400 }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[AdminMediaPdfSave] Failed:', err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
