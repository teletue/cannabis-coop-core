import { query } from '@/lib/db';
import { getCountryCompliance } from '@/lib/compliance';

export interface ShopProduct {
  id: string;
  shopify_product_id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  thc_percentage: number;
  category: string;
  image_url: string | null;
  tags: string[];
  updated_at: string;
}

export function productToSlug(name: string, fallbackId?: string): string {
  const base = name
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'oe')
    .replace(/å/g, 'aa')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return base || fallbackId || 'produkt';
}

export const CATEGORY_LABELS_DA: Record<string, string> = {
  oils: 'Olier & dråber',
  topicals: 'Salver & balms',
  edibles: 'Spiselige varianter',
  teas: 'Te & udtræk',
  aromatherapy: 'Aromaterapi',
  wellness: 'Botaniske formuleringer',
};

export async function getCompliantProducts(countryCode: string = 'DK'): Promise<{
  products: ShopProduct[];
  thcThreshold: number;
  medicalClaimsForbidden: boolean;
}> {
  const compliance = await getCountryCompliance(countryCode).catch(() => null);
  const thcThreshold = compliance?.thc_threshold ?? 0.30;
  const medicalClaimsForbidden = compliance?.medical_claims_forbidden ?? true;

  try {
    const result = await query(
      `SELECT
        id,
        shopify_product_id,
        name,
        ${medicalClaimsForbidden ? 'description_compliant' : 'description_standard'} AS description,
        price,
        thc_percentage,
        category,
        image_url,
        tags,
        updated_at
       FROM products
       WHERE thc_percentage <= $1
       ORDER BY category, name`,
      [thcThreshold]
    );

    const products: ShopProduct[] = result.rows.map((row) => ({
      id: String(row.id),
      shopify_product_id: String(row.shopify_product_id),
      slug: productToSlug(String(row.name), String(row.shopify_product_id)),
      name: String(row.name),
      description: String(row.description || ''),
      price: parseFloat(row.price),
      thc_percentage: parseFloat(row.thc_percentage),
      category: String(row.category || 'wellness'),
      image_url: row.image_url ? String(row.image_url) : null,
      tags: Array.isArray(row.tags) ? row.tags : [],
      updated_at: row.updated_at ? new Date(row.updated_at).toISOString() : new Date().toISOString(),
    }));

    return { products, thcThreshold, medicalClaimsForbidden };
  } catch (error) {
    console.error('Failed to fetch compliant products:', error);
    return { products: [], thcThreshold, medicalClaimsForbidden };
  }
}

export async function getCompliantProductBySlug(
  slug: string,
  countryCode: string = 'DK'
): Promise<{
  product: ShopProduct | null;
  thcThreshold: number;
  related: ShopProduct[];
}> {
  const { products, thcThreshold } = await getCompliantProducts(countryCode);
  const cleanSlug = slug.trim().toLowerCase();

  const product =
    products.find(
      (p) =>
        p.slug === cleanSlug ||
        p.shopify_product_id.toLowerCase() === cleanSlug ||
        p.id.toLowerCase() === cleanSlug
    ) ?? null;

  const related = product
    ? products.filter((p) => p.id !== product.id).slice(0, 3)
    : [];

  return { product, thcThreshold, related };
}
