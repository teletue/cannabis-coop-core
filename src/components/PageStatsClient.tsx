'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export interface PageStat {
  page_path: string;
  session_count: string;
  view_count: string;
}

type ResetMetric = 'all' | 'views' | 'sessions';

interface PageStatsClientProps {
  initialStats: PageStat[];
  className?: string;
}

export default function PageStatsClient({ initialStats, className = '' }: PageStatsClientProps) {
  const router = useRouter();
  const [stats, setStats] = useState<PageStat[]>(initialStats);
  const [showResetPanel, setShowResetPanel] = useState(false);
  const [resetMetric, setResetMetric] = useState<ResetMetric>('all');
  const [includeDaily, setIncludeDaily] = useState(true);
  const [confirmRowPath, setConfirmRowPath] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  useEffect(() => {
    setStats(initialStats);
  }, [initialStats]);

  const totals = stats.reduce(
    (acc, r) => ({
      sessions: acc.sessions + Number(r.session_count),
      views: acc.views + Number(r.view_count),
    }),
    { sessions: 0, views: 0 }
  );

  async function runReset(params: {
    scope: 'all' | 'page';
    metric: ResetMetric;
    pagePath?: string;
    includeDaily: boolean;
    key: string;
  }) {
    setBusyKey(params.key);
    setFeedback(null);

    try {
      const res = await fetch('/api/admin/page-stats/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scope: params.scope,
          metric: params.metric,
          pagePath: params.pagePath,
          includeDaily: params.includeDaily,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Nulstilling fejlede');
      }

      if (Array.isArray(data.stats)) {
        setStats(data.stats as PageStat[]);
      }

      const metricLabel =
        params.metric === 'views'
          ? 'Sidevisninger'
          : params.metric === 'sessions'
            ? 'Sessioner'
            : 'Sessioner og sidevisninger';

      const targetLabel =
        params.scope === 'page' && params.pagePath ? ` for ${params.pagePath}` : ' (alle sider)';

      const dailySuffix = params.includeDaily ? ' inkl. daglig historik' : '';

      setFeedback({
        type: 'success',
        message: `${metricLabel}${targetLabel} blev nulstillet${dailySuffix}.`,
      });
      setShowResetPanel(false);
      setConfirmRowPath(null);
      router.refresh();
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Kunne ikke nulstille tællere.',
      });
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <div className={`bg-white border border-stone-200 rounded-xl p-6 shadow-sm ${className}`}>
      <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
        <div>
          <h2
            className="text-base font-semibold text-stone-800"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Sidestatistik
          </h2>
          <p className="text-xs text-stone-400">
            Anonyme tællere · Sessioner ved sessionsstart · Sidevisninger ved hvert besøg
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/api/admin/page-stats/export"
            download
            className="shrink-0 text-xs px-3 py-1.5 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 hover:border-stone-400 transition font-medium"
          >
            Eksportér CSV (pr. dag)
          </a>
          <button
            type="button"
            onClick={() => {
              setShowResetPanel((v) => !v);
              setConfirmRowPath(null);
              setFeedback(null);
            }}
            disabled={busyKey !== null}
            className="shrink-0 text-xs px-3 py-1.5 border border-red-200 text-red-700 rounded-lg hover:bg-red-50 hover:border-red-300 transition font-medium disabled:opacity-50"
          >
            Nulstil tællere
          </button>
        </div>
      </div>

      {showResetPanel && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50/60 p-4">
          <p className="text-sm font-semibold text-red-900 mb-2">Nulstil sidestatistik</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {(
              [
                { value: 'all', label: 'Alt (sessioner + sidevisninger)' },
                { value: 'views', label: 'Kun sidevisninger' },
                { value: 'sessions', label: 'Kun sessioner' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setResetMetric(opt.value)}
                disabled={busyKey !== null}
                className={`text-xs px-3 py-1.5 rounded-lg border transition font-medium ${
                  resetMetric === opt.value
                    ? 'bg-red-700 border-red-700 text-white'
                    : 'bg-white border-stone-300 text-stone-700 hover:border-stone-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs text-stone-700 mb-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeDaily}
              onChange={(e) => setIncludeDaily(e.target.checked)}
              disabled={busyKey !== null}
              className="rounded border-stone-300 text-red-700 focus:ring-red-500"
            />
            Nulstil også daglig historik (CSV-dagbog)
          </label>

          <p className="text-[11px] text-red-800/80 mb-3">
            Handlingen kan ikke fortrydes. Eksportér evt. CSV først, hvis du vil gemme historikken.
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                runReset({
                  scope: 'all',
                  metric: resetMetric,
                  includeDaily,
                  key: 'all',
                })
              }
              disabled={busyKey !== null}
              className="text-xs px-3 py-1.5 bg-red-700 text-white rounded-lg hover:bg-red-800 transition font-medium disabled:opacity-50"
            >
              {busyKey === 'all' ? 'Nulstiller…' : 'Bekræft nulstilling'}
            </button>
            <button
              type="button"
              onClick={() => setShowResetPanel(false)}
              disabled={busyKey !== null}
              className="text-xs px-3 py-1.5 bg-white border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition font-medium disabled:opacity-50"
            >
              Annuller
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`mb-4 rounded-lg px-3.5 py-2.5 text-xs border flex items-center justify-between gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-current opacity-60 hover:opacity-100 font-medium"
            aria-label="Luk besked"
          >
            ✕
          </button>
        </div>
      )}

      {stats.length === 0 ? (
        <p className="text-sm text-stone-400">Ingen besøg registreret endnu.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-left">
                <th className="py-2 pr-4 font-semibold text-stone-600">Side</th>
                <th className="py-2 pr-4 font-semibold text-stone-600 text-right">Sessioner</th>
                <th className="py-2 pr-4 font-semibold text-stone-600 text-right">Sidevisninger</th>
                <th className="py-2 font-semibold text-stone-600 text-right w-44">
                  <span className="sr-only">Handlinger</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {stats.map((row) => {
                const isConfirming = confirmRowPath === row.page_path;
                const isRowBusy = busyKey === `page:${row.page_path}`;

                return (
                  <tr key={row.page_path} className="border-b border-stone-100">
                    <td className="py-2 pr-4 text-stone-700 font-mono text-xs">{row.page_path}</td>
                    <td className="py-2 pr-4 text-right tabular-nums text-stone-600">
                      {Number(row.session_count).toLocaleString('da-DK')}
                    </td>
                    <td className="py-2 pr-4 text-right tabular-nums text-stone-800 font-medium">
                      {Number(row.view_count).toLocaleString('da-DK')}
                    </td>
                    <td className="py-2 text-right whitespace-nowrap">
                      {isConfirming ? (
                        <span className="inline-flex items-center gap-1.5 text-xs">
                          <button
                            type="button"
                            disabled={busyKey !== null}
                            onClick={() =>
                              runReset({
                                scope: 'page',
                                metric: 'views',
                                pagePath: row.page_path,
                                includeDaily,
                                key: `page:${row.page_path}`,
                              })
                            }
                            className="px-2 py-0.5 rounded border border-red-200 bg-white text-red-700 hover:bg-red-50 transition font-medium disabled:opacity-50"
                            title="Nulstil kun sidevisninger for denne side"
                          >
                            Visninger
                          </button>
                          <button
                            type="button"
                            disabled={busyKey !== null}
                            onClick={() =>
                              runReset({
                                scope: 'page',
                                metric: 'all',
                                pagePath: row.page_path,
                                includeDaily,
                                key: `page:${row.page_path}`,
                              })
                            }
                            className="px-2 py-0.5 rounded bg-red-700 text-white hover:bg-red-800 transition font-medium disabled:opacity-50"
                            title="Nulstil både sessioner og sidevisninger for denne side"
                          >
                            {isRowBusy ? '…' : 'Alt'}
                          </button>
                          <button
                            type="button"
                            disabled={busyKey !== null}
                            onClick={() => setConfirmRowPath(null)}
                            className="px-1.5 py-0.5 text-stone-400 hover:text-stone-600 transition"
                          >
                            Annuller
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={busyKey !== null}
                          onClick={() => {
                            setConfirmRowPath(row.page_path);
                            setShowResetPanel(false);
                          }}
                          className="text-xs text-stone-400 hover:text-red-600 transition disabled:opacity-40"
                        >
                          Nulstil
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="text-xs">
                <td className="pt-3 pr-4 font-semibold text-stone-500">I alt</td>
                <td className="pt-3 pr-4 text-right tabular-nums font-semibold text-stone-600">
                  {totals.sessions.toLocaleString('da-DK')}
                </td>
                <td className="pt-3 pr-4 text-right tabular-nums font-semibold text-stone-800">
                  {totals.views.toLocaleString('da-DK')}
                </td>
                <td className="pt-3" />
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}
