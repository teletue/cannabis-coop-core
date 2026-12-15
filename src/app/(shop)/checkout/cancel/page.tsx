import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Betaling afbrudt — weeds.dk',
  description: 'Betalingen blev annulleret. Din kurv er gemt, så du kan prøve igen.',
  robots: { index: false, follow: false },
};

interface CancelPageProps {
  searchParams: Promise<{ order_id?: string }>;
}

export default async function CheckoutCancelPage({ searchParams }: CancelPageProps) {
  const params = await searchParams;
  const orderId = (params.order_id || '').trim();

  return (
    <div className="min-h-[70vh] py-14 px-6">
      <div className="max-w-xl mx-auto">
        <nav
          aria-label="Brødkrumme"
          className="flex items-center gap-2 text-xs text-[#718096] uppercase tracking-wider mb-10"
        >
          <Link href="/" className="hover:text-[#2D3748] transition-colors">
            Hjem
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#2D3748] transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#718096] font-medium">Betaling afbrudt</span>
        </nav>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 md:p-10 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F7F5F0] border border-[#E2E8F0] flex items-center justify-center">
            <svg
              className="w-7 h-7 text-[#718096]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>

          <h1 className="text-3xl font-light text-[#2D3748] tracking-tight mb-3">
            Betalingen blev afbrudt
          </h1>

          <p className="text-sm text-[#718096] leading-relaxed mb-6">
            Der er ikke trukket noget beløb fra dit betalingskort. Din kurv er stadig gemt, så du
            kan vende tilbage til kassen og prøve igen eller ændre din bestilling.
          </p>

          {orderId && (
            <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-lg px-4 py-3 mb-8 text-xs text-[#718096] flex items-center justify-between">
              <span>Afbrudt ordrenummer</span>
              <span className="font-mono text-[#2D3748]">{orderId}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/checkout"
              className="flex-1 px-6 py-3 bg-[#2D3748] text-white text-sm font-medium rounded-md hover:bg-[#4A5568] transition-colors"
            >
              Prøv betaling igen
            </Link>
            <Link
              href="/shop"
              className="flex-1 px-6 py-3 border border-[#E2E8F0] bg-[#FAF9F6] text-[#2D3748] text-sm font-medium rounded-md hover:border-[#2D3748] transition-colors"
            >
              Tilbage til shoppen
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
