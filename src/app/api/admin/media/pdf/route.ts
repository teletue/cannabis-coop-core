import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  generateContentFromPdf,
  type PdfOutputFormat,
} from '@/lib/pdfContentGenerator';

export const runtime = 'nodejs';
export const maxDuration = 60;

const ADMIN_COOKIE = 'weeds_admin_token';
// Stay safely below Vercel's 4.5 MB serverless request body cap
const MAX_PDF_BYTES = 4 * 1024 * 1024; // 4 MB

const VALID_FORMATS: PdfOutputFormat[] = ['article', 'blog', 'media'];

/**
 * POST /api/admin/media/pdf
 * Accepts a multipart PDF upload and generates structured article, blog, or media content.
 */
export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  const expected = process.env.ADMIN_SECRET;

  if (!expected || token !== expected) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const rawFormat = String(formData.get('format') || 'article') as PdfOutputFormat;
    const instructions = String(formData.get('instructions') || '').trim();
    const sourceUrl = String(formData.get('sourceUrl') || '').trim() || null;
    const language = formData.get('language') === 'original' ? 'original' : 'da';

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Vælg en PDF-fil at uploade.' }, { status: 400 });
    }

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      return NextResponse.json(
        { error: 'Kun PDF-filer (.pdf) understøttes.' },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json({ error: 'PDF-filen er tom.' }, { status: 400 });
    }

    if (file.size > MAX_PDF_BYTES) {
      return NextResponse.json(
        { error: 'PDF-filen er for stor (maks 4 MB pr. upload).' },
        { status: 400 }
      );
    }

    if (!VALID_FORMATS.includes(rawFormat)) {
      return NextResponse.json(
        { error: 'Ugyldigt format. Vælg article, blog eller media.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdfBuffer = Buffer.from(arrayBuffer);

    // Quick PDF magic header sanity check (%PDF-)
    if (pdfBuffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      return NextResponse.json(
        { error: 'Filen ser ikke ud til at være en gyldig PDF-fil.' },
        { status: 400 }
      );
    }

    const generated = await generateContentFromPdf({
      pdfBuffer,
      fileName: file.name,
      format: rawFormat,
      instructions: instructions || undefined,
      sourceUrl,
      language,
    });

    return NextResponse.json({ generated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[AdminMediaPdf] Generation failed:', err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
