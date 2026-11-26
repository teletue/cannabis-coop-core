import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import type { ExtractedArticle } from '@/lib/extractor';

export const runtime = 'nodejs';

function slugify(input: string): string {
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
  return `${base || 'artikel'}-${suffix}`;
}

function tierToTag(tier: string): string {
  switch (tier) {
    case 'Peer-Reviewed / Academic':
      return 'forskning';
    case 'Public Authority / Regulatory':
      return 'regulering';
    case 'Industry / Trade Media':
      return 'branche';
    default:
      return 'nyhed';
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const target = body.target as 'draft' | 'inbox';
    const extracted = body.extracted as ExtractedArticle | undefined;

    if (!extracted || !extracted.suggestedDanishHeadline) {
      return NextResponse.json({ error: 'Manglende udtrukket artikeldata.' }, { status: 400 });
    }

    const originalLinkBlock = extracted.originalUrl
      ? `\n\n---\n\n**Originalartikel:** [${extracted.sourceAndAuthor || extracted.originalUrl}](${extracted.originalUrl})`
      : '';

    if (target === 'draft') {
      const slug = slugify(extracted.suggestedDanishHeadline);
      const draftBody = `${extracted.cleanBodyMarkdown}${
        extracted.cleanBodyMarkdown.includes(extracted.originalUrl || '___NONE___')
          ? ''
          : originalLinkBlock
      }`;

      const tags = Array.from(new Set(['nyhed', tierToTag(extracted.sourceTier)]));
      const scoutMeta = {
        extractor: 'weeds-news-extractor',
        original_headline: extracted.originalHeadline,
        original_url: extracted.originalUrl,
        publication_date: extracted.publicationDate,
        source_tier: extracted.sourceTier,
        language: extracted.language,
        truncated_at_paywall: extracted.truncatedAtPaywall,
      };

      const res = await query(
        `INSERT INTO draft_articles
           (title, slug, excerpt, body, author, review_status, tags, scout_output)
         VALUES ($1, $2, $3, $4, $5, 'pending_review', $6::text[], $7::jsonb)
         RETURNING id, title, slug`,
        [
          extracted.suggestedDanishHeadline,
          slug,
          extracted.executiveSummary,
          draftBody,
          extracted.sourceAndAuthor,
          tags,
          JSON.stringify(scoutMeta),
        ]
      );

      const row = res.rows[0];
      return NextResponse.json(
        {
          id: row.id,
          target: 'draft',
          redirectUrl: `/admin/drafts/${row.id}`,
        },
        { status: 201 }
      );
    }

    if (target === 'inbox') {
      const res = await query(
        `INSERT INTO raw_content_inbox
           (source, source_name, source_url, original_url,
            title, raw_text, abstract, editor_note, detected_topic, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'new')
         RETURNING id, title, status`,
        [
          'extractor',
          extracted.sourceAndAuthor || null,
          extracted.originalUrl || null,
          extracted.originalUrl || null,
          extracted.suggestedDanishHeadline,
          extracted.fullMarkdown,
          extracted.executiveSummary,
          `Udtrukket med weeds-news-extractor (${extracted.sourceTier}, ${extracted.publicationDate})`,
          tierToTag(extracted.sourceTier),
        ]
      );

      const row = res.rows[0];
      return NextResponse.json(
        {
          id: row.id,
          target: 'inbox',
          redirectUrl: `/admin/inbox/${row.id}`,
        },
        { status: 201 }
      );
    }

    return NextResponse.json({ error: 'Ugyldigt target (brug draft eller inbox).' }, { status: 400 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
