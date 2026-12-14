import Link from 'next/link';
import { query } from '@/lib/db';
import { getCountryCompliance } from '@/lib/compliance';
import { CATEGORY_LABELS_DA, productToSlug } from '@/lib/shopProducts';

interface Product {
  id: string;
  shopify_product_id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  thc_percentage: number;
  category: string;
}

interface ArticleFooterProps {
  articleTags: string[];
  countryCode?: string;
}

async function getRelatedProducts(
  tags: string[],
  countryCode: string = 'DK'
): Promise<Product[]> {
  try {
    const compliance = await getCountryCompliance(countryCode);
    const thcThreshold = compliance?.thc_threshold ?? 0.30;
    const medicalClaimsForbidden = compliance?.medical_claims_forbidden ?? true;

    const result = await query(
      `SELECT
        id,
        shopify_product_id,
        name,
        ${medicalClaimsForbidden ? 'description_compliant' : 'description_standard'} as description,
        price,
        thc_percentage,
        category
      FROM products
      WHERE tags && $1::varchar[]
        AND thc_percentage <= $2
      ORDER BY price DESC
      LIMIT 3`,
      [tags, thcThreshold]
    );

    return result.rows.map((row) => ({
      id: String(row.id),
      shopify_product_id: String(row.shopify_product_id),
      slug: productToSlug(String(row.name), String(row.shopify_product_id)),
      name: String(row.name),
      description: String(row.description || ''),
      price: parseFloat(row.price),
      thc_percentage: parseFloat(row.thc_percentage),
      category: String(row.category || 'wellness'),
    }));
  } catch (error) {
    console.error('Failed to fetch related products:', error);
    return [];
  }
}

export default async function ArticleFooter({
  articleTags,
  countryCode = 'DK',
}: ArticleFooterProps) {
  const relatedProducts = await getRelatedProducts(articleTags, countryCode);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Relaterede produkter fra shoppen"
      className="mt-16 pt-12 border-t border-[#E2E8F0]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <p className="text-xs font-medium text-[#6B8E6B] uppercase tracking-wider mb-2">
            Fra andelsshoppen
          </p>
          <h2 className="text-xl font-light text-[#2D3748]">
            Relaterede EU-lovlige hampeprodukter
          </h2>
          <p className="text-sm text-[#718096] mt-1">
            Udvalgt efter artiklens emner: {articleTags.join(', ')}
          </p>
        </div>

        {/* Product Cards (single-link card pattern per SR-03) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-white rounded-lg border border-[#E2E8F0] p-4 hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                <div className="aspect-square bg-[#F7F5F0] rounded-md mb-4 flex items-center justify-center">
                  <span className="text-xs text-[#718096]">
                    {CATEGORY_LABELS_DA[product.category] || product.category}
                  </span>
                </div>

                <h3 className="font-medium text-[#2D3748] mb-2 group-hover:text-[#6B8E6B] transition-colors">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {product.name}
                  </Link>
                </h3>

                <p className="text-xs text-[#718096] leading-relaxed mb-3 line-clamp-3">
                  {product.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-light text-[#2D3748]">
                    {product.price.toLocaleString('da-DK')}
                  </span>
                  <span className="text-xs text-[#718096]">kr.</span>
                </div>
                <span className="text-xs font-medium text-[#2D3748]" aria-hidden="true">
                  Se specifikation →
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Shop CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2D3748] text-white text-sm font-medium rounded-md hover:bg-[#4A5568] transition-colors"
          >
            Se hele udvalget i weeds.dk-shoppen →
          </Link>
        </div>
      </div>
    </section>
  );
}
