import Link from 'next/link';
import ProductPurchaseButton from './ProductPurchaseButton';
import type { ShopProduct } from '@/lib/shopProducts';

interface ProductCardProps {
  product: ShopProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group bg-white rounded-lg border border-[#E2E8F0] overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
      <div>
        {/* Product Image (decorative thumbnail; headline holds the single canonical link per SR-03) */}
        <div className="aspect-square bg-[#F7F5F0] overflow-hidden">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              width={600}
              height={600}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <span className="text-xs text-[#718096] uppercase tracking-wider">
                  {product.category}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="p-6 pb-4">
          <h3 className="text-lg font-medium text-[#2D3748] mb-2 group-hover:text-[#6B8E6B] transition-colors">
            <Link href={`/shop/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>

          <p className="text-sm text-[#718096] leading-relaxed mb-4 min-h-[3.5rem]">
            {product.description}
          </p>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-light text-[#2D3748]">
                {product.price.toLocaleString('da-DK')}
              </span>
              <span className="text-sm text-[#718096]">kr.</span>
            </div>
            <span className="text-xs text-[#718096] bg-[#F7F5F0] px-2 py-1 rounded">
              THC {product.thc_percentage}%
            </span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <ProductPurchaseButton
          productId={product.id}
          productName={product.name}
          price={product.price}
        />
      </div>
    </article>
  );
}
