'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ExtractedArticle } from '@/lib/extractor';

const inputCls =
  'w-full text-sm px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-400 bg-white text-stone-800 placeholder-stone-400';

export default function AdminExtractorPage() {
  const [url, setUrl] = useState('');
  const [rawText, setRawText] = useState('');
  const [translateToDanish, setTranslateToDanish] = useState(true);

  const [extracting, setExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ExtractedArticle | null>(null);

  const [savingTarget, setSavingTarget] = useState<'draft' | 'inbox' | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<{ label: string; redirectUrl: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleExtract = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaveSuccess(null);

    if (!url.trim() && !rawText.trim()) {
      setError('Indsæt enten en artikel-URL eller rå tekst/HTML.');
      return;
    }

    setExtracting(true);
    try {
      const res = await fetch('/api/admin/extractor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: url.trim() || undefined,
          rawText: rawText.trim() || undefined,
          translateToDanish,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Udtrækning fejlede');
      setResult(data.extracted);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fejl ved udtrækning');
    } finally {
      setExtracting(false);
    }
  };

  const handleSave = async (target: 'draft' | 'inbox') => {
    if (!result) return;
    setSavingTarget(target);
    setError(null);
    setSaveSuccess(null);
    try {
      const res = await fetch('/api/admin/extractor/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target, extracted: result }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Kunne ikke gemme');
      setSaveSuccess({
        label:
          target === 'draft'
            ? 'Gemt som Kladde i /admin/drafts!'
            : 'Gemt som Råsignal i /admin/inbox!',
        redirectUrl: data.redirectUrl,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fejl ved gemning');
    } finally {
      setSavingTarget(null);
    }
  };

  const handleCopyMarkdown = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.fullMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-sm text-stone-500 hover:text-stone-800">
              ← CMS
            </Link>
            <span className="text-stone-300">|</span>
            <span className="text-sm font-semibold text-stone-800">
              Nyheds-udtrækker (weeds-news-extractor)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/drafts"
              className="text-xs px-3 py-1.5 bg-white border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-100 transition"
            >
              Kladder →
            </Link>
            <Link
              href="/admin/inbox"
              className="text-xs px-3 py-1.5 bg-white border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-100 transition"
            >
              Råsignaler →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-stone-800 mb-2">
            Nyheds-udtrækker &amp; Redaktionel Normalisering
          </h1>
          <p className="text-sm text-stone-500">
            Indsæt et link til en nyhedsartikel, forskningspublikation eller myndighedsopdatering — eller paste rå tekst/HTML ved paywall. Skillen renser støj, sikrer cannabinoid- og lovgivningspræcision, bevarer link til originalartiklen og klargør teksten til CMS.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleExtract} className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm mb-8">
          <div className="mb-4">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">
              Artikel-URL (link til originalartiklen)
            </label>
            <input
              type="url"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://..."
              className={inputCls}
            />
            <p className="text-[11px] text-stone-400 mt-1">
              Linket gemmes som kildehenvisning i både metadata og artikeltekst.
            </p>
          </div>

          <div className="mb-4">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">
              Rå tekst eller HTML (valgfri — brug ved paywall eller hvis du vil paste direkte)
            </label>
            <textarea
              rows={6}
              value={rawText}
              onChange={e => setRawText(e.target.value)}
              placeholder="Lad stå tom for automatisk hentning af URL'en, eller indsæt kopieret artikeltekst / HTML her..."
              className={`${inputCls} resize-y`}
            />
          </div>

          <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-stone-100">
            <div>
              <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">
                Sprog for brødtekst
              </label>
              <select
                value={translateToDanish ? 'da' : 'orig'}
                onChange={e => setTranslateToDanish(e.target.value === 'da')}
                className="text-sm px-3 py-2 border border-stone-200 rounded-lg bg-white text-stone-800 focus:outline-none focus:border-stone-400"
              >
                <option value="da">Oversæt til dansk (standard — citater bevares trofast)</option>
                <option value="orig">Behold originalsprog i brødtekst (kun dansk resumé)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={extracting || (!url.trim() && !rawText.trim())}
              className="px-5 py-2.5 bg-stone-800 text-white rounded-lg text-sm font-medium hover:bg-stone-700 disabled:opacity-50 transition self-start sm:self-end"
            >
              {extracting ? 'Analyserer & renser...' : 'Kør weeds-news-extractor'}
            </button>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
              {error}
            </div>
          )}
        </form>

        {/* Extracted Result */}
        {result && (
          <div className="space-y-6">
            {result.truncatedAtPaywall && (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
                <strong>Paywall / Afkortet tekst registreret:</strong> Artiklen er markeret med{' '}
                <code className="bg-amber-100 px-1.5 py-0.5 rounded">[TRUNCATED AT SOURCE PAYWALL]</code>. Du kan indsætte den fulde tekst i feltet foroven og køre igen.
              </div>
            )}

            {saveSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800 flex items-center justify-between flex-wrap gap-3">
                <span className="font-medium">{saveSuccess.label}</span>
                <Link
                  href={saveSuccess.redirectUrl}
                  className="px-3.5 py-1.5 bg-emerald-700 text-white rounded-lg text-xs font-medium hover:bg-emerald-600 transition"
                >
                  Åbn i CMS →
                </Link>
              </div>
            )}

            {/* Action Bar */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-stone-500">
                Vælg næste skridt i workflowet:
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSave('draft')}
                  disabled={savingTarget !== null}
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-medium hover:bg-emerald-600 disabled:opacity-50 transition"
                >
                  {savingTarget === 'draft' ? 'Gemmer...' : 'Gem som Kladde (/admin/drafts)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave('inbox')}
                  disabled={savingTarget !== null}
                  className="px-4 py-2 bg-stone-800 text-white rounded-lg text-xs font-medium hover:bg-stone-700 disabled:opacity-50 transition"
                >
                  {savingTarget === 'inbox' ? 'Gemmer...' : 'Gem som Råsignal (/admin/inbox)'}
                </button>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="px-4 py-2 bg-white border border-stone-300 text-stone-700 rounded-lg text-xs font-medium hover:bg-stone-50 transition"
                >
                  {copied ? 'Kopieret!' : 'Kopiér Markdown'}
                </button>
              </div>
            </div>

            {/* Metadata Card */}
            <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">
                1. Standardiseret Metadata
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-500 uppercase mb-1">
                    Foreslået Dansk Rubrik (redigerbar)
                  </label>
                  <input
                    type="text"
                    value={result.suggestedDanishHeadline}
                    onChange={e =>
                      setResult({ ...result, suggestedDanishHeadline: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-stone-500 uppercase mb-1">
                    Original Overskrift
                  </label>
                  <p className="text-stone-700 bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm">
                    {result.originalHeadline}
                  </p>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-stone-500 uppercase mb-1">
                    Kilde &amp; Forfatter
                  </span>
                  <p className="text-stone-800">{result.sourceAndAuthor}</p>
                </div>
                <div className="flex flex-wrap gap-6">
                  <div>
                    <span className="block text-[11px] font-semibold text-stone-500 uppercase mb-1">
                      Dato
                    </span>
                    <p className="text-stone-800 font-mono text-xs">{result.publicationDate}</p>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold text-stone-500 uppercase mb-1">
                      Source Tier
                    </span>
                    <span className="inline-block text-xs px-2.5 py-0.5 rounded bg-stone-100 text-stone-700 font-medium">
                      {result.sourceTier}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold text-stone-500 uppercase mb-1">
                      Originalsprog
                    </span>
                    <span className="inline-block text-xs px-2 py-0.5 rounded bg-stone-100 text-stone-700 uppercase font-mono">
                      {result.language}
                    </span>
                  </div>
                </div>
              </div>
              {result.originalUrl && (
                <div className="mt-4 pt-3 border-t border-stone-100 text-xs">
                  <span className="text-stone-500 font-semibold uppercase mr-2">Originalartikel:</span>
                  <a
                    href={result.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 hover:underline break-all"
                  >
                    {result.originalUrl} ↗
                  </a>
                </div>
              )}
            </div>

            {/* Executive Summary */}
            <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
                2. Redaktionelt Resumé (Dansk)
              </h2>
              <textarea
                rows={4}
                value={result.executiveSummary}
                onChange={e => setResult({ ...result, executiveSummary: e.target.value })}
                className={`${inputCls} resize-y`}
              />
            </div>

            {/* Clean Body Markdown */}
            <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
                3. Renset Brødtekst (Markdown)
              </h2>
              <textarea
                rows={16}
                value={result.cleanBodyMarkdown}
                onChange={e => setResult({ ...result, cleanBodyMarkdown: e.target.value })}
                className={`${inputCls} font-mono text-xs leading-relaxed resize-y`}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
