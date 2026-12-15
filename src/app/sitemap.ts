import type { MetadataRoute } from 'next';
import { query } from '@/lib/db';
import { SITE_URL } from '@/lib/seo';
import { productToSlug } from '@/lib/shopProducts';
import { blogPosts } from '@/lib/blog-data';

export const dynamic = 'force-dynamic';

function toValidDate(value: unknown, fallback?: Date): Date | undefined {
  if (!value) return fallback;
  const d = new Date(String(value));
  return Number.isNaN(d.getTime()) ? fallback : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static and curated pillar routes with honest content dates (never nightly build timestamps)
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/nyheder`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/nyheder/kategori/politik`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/nyheder/kategori/social`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/nyheder/kategori/forskning`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/nyheder/kategori/cannabinoider`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/guides`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides/kategori/brug`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/guides/kategori/indtag`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/guides/brug`,
      lastModified: new Date('2026-12-14T15:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides/indtag`,
      lastModified: new Date('2026-12-14T15:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/historie/kriminalisering-1930-1961`,
      lastModified: new Date('2026-11-26T16:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/media`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/media/profiler`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/redaktoeren`,
      lastModified: new Date('2026-11-10T12:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/redaktoeren/peterovigknudsen`,
      lastModified: new Date('2026-11-10T12:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/blog`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/shop`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/privatlivspolitik`,
      lastModified: new Date('2026-10-20T12:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const dynamicEntries: MetadataRoute.Sitemap = [];

  try {
    const [articlesRes, profilesRes, blogRes, productsRes] = await Promise.all([
      query(
        `SELECT slug, COALESCE(updated_at, published_at) AS lastmod
         FROM journal_articles
         WHERE status = 'published'
         ORDER BY published_at DESC`
      ).catch(() => ({ rows: [] })),
      query(
        `SELECT slug, COALESCE(updated_at, created_at) AS lastmod
         FROM profiles
         WHERE status = 'published'
         ORDER BY created_at DESC`
      ).catch(() => ({ rows: [] })),
      query(
        `SELECT slug, COALESCE(updated_at, published_at, created_at) AS lastmod
         FROM feltnoter
         WHERE status = 'published'
         ORDER BY COALESCE(published_at, created_at) DESC`
      ).catch(() => ({ rows: [] })),
      query(
        `SELECT shopify_product_id, name, updated_at
         FROM products
         WHERE thc_percentage <= 0.30
         ORDER BY name ASC`
      ).catch(() => ({ rows: [] })),
    ]);

    for (const row of articlesRes.rows) {
      if (!row.slug) continue;
      dynamicEntries.push({
        url: `${SITE_URL}/nyheder/${row.slug}`,
        lastModified: toValidDate(row.lastmod),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }

    for (const row of profilesRes.rows) {
      if (!row.slug) continue;
      dynamicEntries.push({
        url: `${SITE_URL}/media/profiler/${row.slug}`,
        lastModified: toValidDate(row.lastmod),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }

    const seenBlogSlugs = new Set<string>();
    for (const row of blogRes.rows) {
      if (!row.slug) continue;
      seenBlogSlugs.add(String(row.slug));
      dynamicEntries.push({
        url: `${SITE_URL}/blog/${row.slug}`,
        lastModified: toValidDate(row.lastmod),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
    for (const staticPost of blogPosts) {
      if (seenBlogSlugs.has(staticPost.slug)) continue;
      dynamicEntries.push({
        url: `${SITE_URL}/blog/${staticPost.slug}`,
        lastModified: toValidDate(staticPost.publishedAt),
        changeFrequency: 'yearly',
        priority: 0.7,
      });
    }

    for (const row of productsRes.rows) {
      if (!row.name) continue;
      const slug = productToSlug(String(row.name), String(row.shopify_product_id));
      dynamicEntries.push({
        url: `${SITE_URL}/shop/${slug}`,
        lastModified: toValidDate(row.updated_at),
        changeFrequency: 'weekly',
        priority: 0.75,
      });
    }
  } catch (err) {
    console.error('[sitemap] Dynamic entry query failed:', err);
  }

  return [...coreRoutes, ...dynamicEntries];
}
