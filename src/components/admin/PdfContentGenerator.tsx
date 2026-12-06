'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import type {
  BlogMood,
  GeneratedPdfContent,
  PdfOutputFormat,
} from '@/lib/pdfContentGenerator';

interface ProfileOption {
  id: string;
  name: string;
}

interface PdfContentGeneratorProps {
  profiles: ProfileOption[];
  onMediaCreated: () => void;
}

const FORMAT_OPTIONS: {
  id: PdfOutputFormat;
  label: string;
  desc: string;
}[] = [
  {
    id: 'article',
    label: 'Artikel (Journal)',
    desc: 'Langform-artikel til kladder eller direkte til /journal',
  },
  {
    id: 'blog',
    label: 'Blog',
    desc: 'Redaktionelt blogindlæg / feltnote til /blog',
  },
  {
    id: 'media',
    label: 'Media',
    desc: 'Kurateret PDF-opslag med redaktørnote til /media',
  },
];

const CATEGORIES = [
  'Lovgivning & EU',
  'Det Endocannabinoide System',
  'Forskning',
  'Cannabinoid-profiler',
  'Guides',
];

const MOODS: { value: BlogMood; label: string }[] = [
  { value: 'essay', label: 'Essay' },
  { value: 'observation', label: 'Observation' },
  { value: 'critique', label: 'Kritik / analyse' },
  { value: 'note', label: 'Note' },
  { value: 'rant', label: 'Debat' },
];

const inputCls =
  'w-full text-sm px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-400 bg-white text-stone-800 placeholder-stone-400';

export default function PdfContentGenerator({
  profiles,
  onMediaCreated,
}: PdfContentGeneratorProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [format, setFormat] = useState<PdfOutputFormat>('article');
  const [language, setLanguage] = useState<'da' | 'original'>('da');
  const [sourceUrl, setSourceUrl] = useState('');
  const [instructions, setInstructions] = useState('');

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [draft, setDraft] = useState<GeneratedPdfContent | null>(null);
  const [tagsInput, setTagsInput] = useState('');
  const [profileId, setProfileId] = useState('');

  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [saveResult, setSaveResult] = useState<{
    message: string;
    redirectUrl: string;
    liveUrl: string | null;
  } | null>(null);

  const selectFile = (candidate: File | null) => {
    setError(null);
    setSaveResult(null);
    if (!candidate) return;
    const isPdf =
      candidate.type === 'application/pdf' ||
      candidate.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Kun PDF-filer (.pdf) understøttes.');
      return;
    }
    if (candidate.size > 4 * 1024 * 1024) {
      setError('PDF-filen overstiger grænsen på 4 MB.');
      return;
    }
    setFile(candidate);
  };

  const handleGenerate = async (overrideFormat?: PdfOutputFormat) => {
    const activeFormat = overrideFormat ?? format;
    if (overrideFormat) setFormat(overrideFormat);

    if (!file) {
      setError('Vælg først en PDF-fil.');
      return;
    }

    setError(null);
    setSaveResult(null);
    setGenerating(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('format', activeFormat);
      formData.append('language', language);
      if (sourceUrl.trim()) formData.append('sourceUrl', sourceUrl.trim());
      if (instructions.trim()) formData.append('instructions', instructions.trim());

      const res = await fetch('/api/admin/media/pdf', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Kunne ikke generere indhold fra PDF.');
      }

      const generated = data.generated as GeneratedPdfContent;
      setDraft(generated);
      setTagsInput((generated.tags || []).join(', '));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fejl ved analyse af PDF.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async (publishMode: 'draft' | 'published') => {
    if (!draft) return;
    setSavingKey(publishMode);
    setError(null);
    setSaveResult(null);

    try {
      const res = await fetch('/api/admin/media/pdf/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...draft,
          tags: tagsInput
            .split(',')
            .map((t) => t.trim().toLowerCase())
            .filter(Boolean),
          publishMode,
          status: publishMode === 'published' ? 'published' : 'hidden',
          profileId: profileId || null,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Kunne ikke gemme indholdet.');
      }

      let message = 'Indholdet er gemt.';
      if (draft.format === 'article') {
        message =
          publishMode === 'published'
            ? 'Artiklen er publiceret direkte på weeds.dk/journal!'
            : 'Artiklen er gemt som kladde i /admin/drafts!';
      } else if (draft.format === 'blog') {
        message =
          publishMode === 'published'
            ? 'Blogindlægget er publiceret direkte på weeds.dk/blog!'
            : 'Blogindlægget er gemt som kladde i /admin/feltnoter!';
      } else {
        message = 'PDF-opslaget er tilføjet og publiceret på weeds.dk/media!';
        onMediaCreated();
      }

      setSaveResult({
        message,
        redirectUrl: data.redirectUrl,
        liveUrl: data.liveUrl ?? null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fejl ved gemning.');
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <div>
      {/* Upload Dropzone */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
          1. Upload PDF-dokument (maks 4 MB)
        </label>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const dropped = e.dataTransfer.files?.[0] ?? null;
            selectFile(dropped);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`cursor-pointer border-2 border-dashed rounded-xl p-6 text-center transition ${
            isDragging
              ? 'border-emerald-500 bg-emerald-50/60'
              : file
                ? 'border-emerald-300 bg-emerald-50/30'
                : 'border-stone-200 hover:border-stone-400 bg-stone-50/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => selectFile(e.target.files?.[0] ?? null)}
          />
          {file ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-mono font-semibold">
                PDF
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-stone-800">{file.name}</p>
                <p className="text-xs text-stone-500">
                  {(file.size / 1024).toFixed(0)} KB · Klik eller træk en ny fil for at udskifte
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                  setDraft(null);
                  setSaveResult(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="text-xs text-stone-500 hover:text-red-600 underline sm:ml-4"
              >
                Fjern
              </button>
            </div>
          ) : (
            <div>
              <p className="text-sm font-medium text-stone-700 mb-1">
                Træk en PDF hertil, eller klik for at vælge fil
              </p>
              <p className="text-xs text-stone-400">
                Rapporter, lovtekster, studier, pressemeddelelser eller artikler (.pdf, op til 4 MB)
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Format selector */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
          2. Vælg hvad der skal laves ud fra PDF&apos;en
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FORMAT_OPTIONS.map((opt) => {
            const active = format === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFormat(opt.id)}
                disabled={generating}
                className={`text-left p-3.5 rounded-xl border transition ${
                  active
                    ? 'border-stone-800 bg-stone-800 text-white shadow-sm'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                }`}
              >
                <p className="text-sm font-semibold">{opt.label}</p>
                <p
                  className={`text-xs mt-0.5 ${
                    active ? 'text-stone-300' : 'text-stone-500'
                  }`}
                >
                  {opt.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">
            Redaktionel vinkel / fokus (valgfri)
          </label>
          <input
            type="text"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Fx: Fokusér på EU-lovgivning og danske konsekvenser"
            className={inputCls}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">
              Kilde-URL (valgfri)
            </label>
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://..."
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1.5">
              Sprog
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'da' | 'original')}
              className={inputCls}
            >
              <option value="da">Dansk (standard)</option>
              <option value="original">Originalsprog</option>
            </select>
          </div>
        </div>
      </div>

      {/* Generate CTA */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => handleGenerate()}
          disabled={!file || generating}
          className="px-5 py-2.5 bg-stone-800 text-white rounded-lg text-sm font-medium hover:bg-stone-700 disabled:opacity-50 transition"
        >
          {generating
            ? 'Analyserer PDF og skriver udkast…'
            : `Generér ${
                format === 'article' ? 'artikel' : format === 'blog' ? 'blogindlæg' : 'medieopslag'
              } fra PDF`}
        </button>
        {generating && (
          <span className="text-xs text-stone-500">
            Dette tager typisk 10–25 sekunder afhængigt af PDF&apos;ens længde.
          </span>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
          {error}
        </div>
      )}

      {saveResult && (
        <div className="mt-4 p-4 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl text-sm flex flex-wrap items-center justify-between gap-3">
          <span className="font-medium">{saveResult.message}</span>
          <div className="flex items-center gap-2">
            {saveResult.liveUrl && (
              <Link
                href={saveResult.liveUrl}
                target="_blank"
                className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 rounded-lg text-xs font-medium hover:bg-emerald-100 transition"
              >
                Se live ↗
              </Link>
            )}
            {saveResult.redirectUrl !== '/admin/media' && (
              <Link
                href={saveResult.redirectUrl}
                className="px-3 py-1.5 bg-emerald-700 text-white rounded-lg text-xs font-medium hover:bg-emerald-600 transition"
              >
                Åbn i CMS →
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Generated Draft Preview & Editor */}
      {draft && (
        <div className="mt-6 pt-6 border-t border-stone-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-800 text-white mr-2">
                {draft.format === 'article'
                  ? 'Artikel'
                  : draft.format === 'blog'
                    ? 'Blog'
                    : 'Media'}
              </span>
              <span className="text-xs text-stone-500">
                Kilde: {draft.sourceSummary}
              </span>
            </div>

            {/* Quick switch to generate another format from the same PDF */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-stone-400">Generér også som:</span>
              {FORMAT_OPTIONS.filter((o) => o.id !== draft.format).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  disabled={generating}
                  onClick={() => handleGenerate(o.id)}
                  className="px-2.5 py-1 rounded-md border border-stone-200 text-stone-600 hover:bg-stone-100 transition disabled:opacity-50"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                Titel
              </label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                Forfatter / kilde
              </label>
              <input
                type="text"
                value={draft.author}
                onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          {draft.format === 'article' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  Kategori
                </label>
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className={inputCls}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  Tags (kommasepareret)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          )}

          {draft.format === 'blog' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  Stemning / type
                </label>
                <select
                  value={draft.mood}
                  onChange={(e) =>
                    setDraft({ ...draft, mood: e.target.value as BlogMood })
                  }
                  className={inputCls}
                >
                  {MOODS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  SEO-titel
                </label>
                <input
                  type="text"
                  value={draft.seoTitle}
                  onChange={(e) => setDraft({ ...draft, seoTitle: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
          )}

          {draft.format === 'media' ? (
            <>
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  Beskrivelse på mediekort
                </label>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                  className={`${inputCls} resize-y`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  Redaktørens note
                </label>
                <textarea
                  rows={2}
                  value={draft.curatorNote}
                  onChange={(e) =>
                    setDraft({ ...draft, curatorNote: e.target.value })
                  }
                  className={`${inputCls} resize-y`}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                    Kilde-URL (valgfri — fx link til original PDF)
                  </label>
                  <input
                    type="url"
                    value={draft.sourceUrl ?? ''}
                    onChange={(e) =>
                      setDraft({ ...draft, sourceUrl: e.target.value || null })
                    }
                    placeholder="https://..."
                    className={inputCls}
                  />
                </div>
                {profiles.length > 0 && (
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                      Kobl til Blå Bog-profil (valgfri)
                    </label>
                    <select
                      value={profileId}
                      onChange={(e) => setProfileId(e.target.value)}
                      className={inputCls}
                    >
                      <option value="">— Ingen profil —</option>
                      {profiles.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  Manchet / uddrag
                </label>
                <textarea
                  rows={3}
                  value={draft.excerpt}
                  onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                  className={`${inputCls} resize-y`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wide mb-1">
                  Brødtekst (Markdown) · ca. {draft.readingTimeMinutes} min læsning
                </label>
                <textarea
                  rows={14}
                  value={draft.body}
                  onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                  className={`${inputCls} font-mono text-xs leading-relaxed resize-y`}
                />
              </div>
            </>
          )}

          {/* Save / Publish buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {draft.format === 'article' && (
              <>
                <button
                  type="button"
                  onClick={() => handleSave('draft')}
                  disabled={savingKey !== null}
                  className="px-4 py-2.5 bg-stone-800 text-white rounded-lg text-sm font-medium hover:bg-stone-700 disabled:opacity-50 transition"
                >
                  {savingKey === 'draft' ? 'Gemmer…' : 'Gem som kladde (/admin/drafts)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave('published')}
                  disabled={savingKey !== null}
                  className="px-4 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 disabled:opacity-50 transition"
                >
                  {savingKey === 'published'
                    ? 'Publicerer…'
                    : 'Publicér direkte til /journal'}
                </button>
              </>
            )}

            {draft.format === 'blog' && (
              <>
                <button
                  type="button"
                  onClick={() => handleSave('draft')}
                  disabled={savingKey !== null}
                  className="px-4 py-2.5 bg-stone-800 text-white rounded-lg text-sm font-medium hover:bg-stone-700 disabled:opacity-50 transition"
                >
                  {savingKey === 'draft'
                    ? 'Gemmer…'
                    : 'Gem som blogkladde (/admin/feltnoter)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave('published')}
                  disabled={savingKey !== null}
                  className="px-4 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 disabled:opacity-50 transition"
                >
                  {savingKey === 'published'
                    ? 'Publicerer…'
                    : 'Publicér direkte til /blog'}
                </button>
              </>
            )}

            {draft.format === 'media' && (
              <button
                type="button"
                onClick={() => handleSave('published')}
                disabled={savingKey !== null}
                className="px-5 py-2.5 bg-emerald-700 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 disabled:opacity-50 transition"
              >
                {savingKey === 'published'
                  ? 'Gemmer…'
                  : 'Gem & publicér på weeds.dk/media'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
