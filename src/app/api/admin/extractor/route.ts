import { NextResponse } from 'next/server';
import { runNewsExtractor } from '@/lib/extractor';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const url = typeof body.url === 'string' ? body.url.trim() : '';
    const rawText = typeof body.rawText === 'string' ? body.rawText.trim() : '';
    const translateToDanish = body.translateToDanish !== false;

    if (!url && !rawText) {
      return NextResponse.json(
        { error: 'Angiv enten en artikel-URL eller indsæt rå artikeltekst/HTML.' },
        { status: 400 }
      );
    }

    const extracted = await runNewsExtractor({
      url: url || undefined,
      rawText: rawText || undefined,
      translateToDanish,
    });

    return NextResponse.json({ extracted });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
