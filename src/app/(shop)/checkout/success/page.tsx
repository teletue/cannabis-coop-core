import type { Metadata } from 'next';
import Link from 'next/link';
import { ClearCartOnMount } from '@/components/shop/CartContext';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Ordre bekræftet — weeds.dk',
  description: 'Bekræftelse på din bestilling hos weeds.dk.',
  robots: { index: false, follow: false },
};

interface SuccessPageProps {
  searchParams: Promise<{ order_id?: string; test?: string }>;
}

interface OrderSummary {
  amount: number;
  status: string;
}

async function fetchOrderSummary(orderId: string): Promise<OrderSummary | null> {
  if (!orderId) return null;
  try {
    const res = await query(
      `SELECT amount, status FROM transactions WHERE shopify_order_id = $1 LIMIT 1`,
      [orderId]
    );
    if (res.rows.length === 0) return null;
    return {
      amount: parseFloat(res.rows[0].amount),
      status: String(res.rows[0].status),
    };
  } catch {
    return null;
  }
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const orderId = (params.order_id || '').trim();
  const isTestMode = params.test === '1';

  const orderSummary = orderId ? await fetchOrderSummary(orderId) : null;

  return (
    <div className="min-h-[70vh] py-14 px-6">
      <ClearCartOnMount />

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
          <span className="text-[#6B8E6B] font-medium">Bekræftelse</span>
        </nav>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 md:p-10 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#9CAF88]/20 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-[#6B8E6B]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="text-3xl font-light text-[#2D3748] tracking-tight mb-3">
            Tak for din bestilling
          </h1>

          <p className="text-sm text-[#718096] leading-relaxed mb-8">
            {isTestMode
              ? 'Din testordre er registreret i testtilstand. Der er ikke trukket nogen rigtig betaling.'
              : 'Din ordre er modtaget og klargøres. Du modtager en ordrebekræftelse pr. e-mail.'}
          </p>

          <div className="bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl p-5 mb-8 text-left space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#718096]">Ordrenummer</span>
              <span className="font-mono text-xs md:text-sm font-medium text-[#2D3748]">
                {orderId || 'Ikke angivet'}
              </span>
            </div>

            {orderSummary && (
              <>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#718096]">Beløb</span>
                  <span className="font-medium text-[#2D3748]">
                    {orderSummary.amount.toLocaleString('da-DK')} kr.
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#718096]">Status</span>
                  <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full bg-[#E8EFE8] text-[#2A3426] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6B8E6B]" />
                    {orderSummary.status === 'completed'
                      ? 'Betaling gennemført'
                      : isTestMode
                      ? 'Testordre registreret'
                      : 'Afventer endelig betalingsbekræftelse'}
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/shop"
              className="flex-1 px-6 py-3 bg-[#2D3748] text-white text-sm font-medium rounded-md hover:bg-[#4A5568] transition-colors"
            >
              Tilbage til shoppen
            </Link>
            <Link
              href="/"
              className="flex-1 px-6 py-3 border border-[#E2E8F0] bg-[#FAF9F6] text-[#2D3748] text-sm font-medium rounded-md hover:border-[#2D3748] transition-colors"
            >
              Gå til forsiden
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
