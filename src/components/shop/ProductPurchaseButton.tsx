'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart } from './CartContext';

interface ProductPurchaseButtonProps {
  productId: string;
  productName: string;
  price: number;
  slug?: string;
  imageUrl?: string | null;
  thcPercentage?: number;
  category?: string;
}

export default function ProductPurchaseButton({
  productId,
  productName,
  price,
  slug,
  imageUrl,
  thcPercentage,
  category,
}: ProductPurchaseButtonProps) {
  const router = useRouter();
  const { items, addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const existingItem = items.find((item) => item.productId === productId);
  const qtyInCart = existingItem?.quantity ?? 0;

  function handleAddToCart() {
    addItem(
      {
        productId,
        slug,
        name: productName,
        price,
        imageUrl,
        thcPercentage,
        category,
      },
      1
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  }

  function handleBuyNow() {
    if (qtyInCart === 0) {
      addItem(
        {
          productId,
          slug,
          name: productName,
          price,
          imageUrl,
          thcPercentage,
          category,
        },
        1
      );
    }
    router.push(`/checkout?product=${encodeURIComponent(productId)}`);
  }

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleBuyNow}
          className="py-2.5 px-3 rounded-md text-sm font-medium bg-[#2D3748] text-white hover:bg-[#4A5568] transition-colors cursor-pointer"
          data-sensor-id={`buy-${productId}`}
        >
          Køb nu
        </button>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`py-2.5 px-3 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
            justAdded
              ? 'border-[#9CAF88] bg-[#9CAF88]/15 text-[#2D3748]'
              : 'border-[#E2E8F0] bg-[#FAF9F6] text-[#2D3748] hover:border-[#2D3748]'
          }`}
          data-sensor-id={`cart-add-${productId}`}
        >
          {justAdded ? 'Lagt i kurv ✓' : 'Læg i kurv'}
        </button>
      </div>

      {qtyInCart > 0 && (
        <div className="flex items-center justify-between text-xs text-[#718096] px-0.5">
          <span>I kurven: {qtyInCart} stk.</span>
          <Link
            href="/checkout"
            className="text-[#2D3748] font-medium hover:text-[#6B8E6B] underline underline-offset-4 transition-colors"
          >
            Gå til kasse →
          </Link>
        </div>
      )}
    </div>
  );
}
