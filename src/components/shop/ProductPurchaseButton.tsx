'use client';

import { useState } from 'react';
import { getTrackingData } from '@/components/ContentSensor';

interface ProductPurchaseButtonProps {
  productId: string;
  productName: string;
  price: number;
}

export default function ProductPurchaseButton({
  productId,
  productName,
  price,
}: ProductPurchaseButtonProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handlePurchase() {
    setStatus('loading');

    try {
      const trackingData = getTrackingData();

      const checkoutPayload = {
        productId,
        productName,
        price,
        email: `demo-${Date.now()}@example.com`,
        gclid: trackingData?.gclid,
        click_id: trackingData?.click_id,
        utm_source: trackingData?.utm_source,
        affiliate_id: trackingData?.affiliate_id,
      };

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checkoutPayload),
      });

      if (!response.ok) {
        throw new Error('Checkout failed');
      }

      await response.json();
      setStatus('success');

      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error('Checkout error:', err);
      setStatus('error');
    }
  }

  return (
    <button
      type="button"
      onClick={handlePurchase}
      disabled={status === 'loading' || status === 'success'}
      className={`w-full py-3 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
        status === 'success'
          ? 'bg-[#9CAF88] text-white'
          : status === 'error'
          ? 'bg-red-100 text-red-700'
          : 'bg-[#2D3748] text-white hover:bg-[#4A5568]'
      }`}
      data-sensor-id={`buy-${productId}`}
    >
      {status === 'loading' && 'Behandler bestilling…'}
      {status === 'success' && 'Ordre bekræftet'}
      {status === 'error' && 'Fejl — prøv igen'}
      {status === 'idle' && `Vælg & bestil (${price.toLocaleString('da-DK')} kr.)`}
    </button>
  );
}
