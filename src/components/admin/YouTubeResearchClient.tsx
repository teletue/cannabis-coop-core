'use client';

import { useState } from 'react';
import type {
  YouTubeChannelRow,
  YouTubeEntityRow,
  YouTubeEntityType,
  YouTubeResearchData,
  YouTubeVideoRow,
} from '@/lib/youtubeAdmin';

type ActiveTab = 'channels' | 'videos' | 'entities';
type EntityFilter = 'all' | YouTubeEntityType;

const ENTITY_BADGE_STYLE: Record<YouTubeEntityType, string> = {
  person: 'bg-sky-50 text-sky-800 border-sky-200',
  club: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  brand: 'bg-amber-50 text-amber-800 border-amber-200',
  festival: 'bg-purple-50 text-purple-800 border-purple-200',
};

const ENTITY_FILTERS: { id: EntityFilter; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'person', label: 'person' },
  { id: 'club', label: 'club' },
  { id: 'brand', label: 'brand' },
  { id: 'festival', label: 'festival' },
];

function formatDate(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('da-DK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function YouTubeResearchClient({
  initialData,
}: {
  initialData: YouTubeResearchData;
}) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('channels');
  const [channels, setChannels] = useState<YouTubeChannelRow[]>(initialData.channels);
  const [videos, setVideos] = useState<YouTubeVideoRow[]>(initialData.videos);
  const [entities, setEntities] = useState<YouTubeEntityRow[]>(initialData.entities);

  const [busyChannelId, setBusyChannelId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [entityFilter, setEntityFilter] = useState<EntityFilter>('all');

  const pendingChannels = channels.filter((c) => c.status === 'pending');
  const approvedChannels = channels.filter((c) => c.status === 'approved');

  const filteredEntities =
    entityFilter === 'all'
      ? entities
      : entities.filter((e) => e.type === entityFilter);

  const handleRefresh = async () => {
    setRefreshing(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/youtube', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Kunne ikke opdatere data');
      }
      setChannels(data.channels || []);
      setVideos(data.videos || []);
      setEntities(data.entities || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fejl ved opdatering');
    } finally {
      setRefreshing(false);
    }
  };

  const handleChannelStatus = async (
    channelId: string,
    nextStatus: 'approved' | 'rejected'
  ) => {
    setBusyChannelId(channelId);
    setError(null);

    try {
      const res = await fetch('/api/admin/youtube/channels', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channelId, status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Kunne ikke opdatere kanalstatus');
      }

      setChannels((prev) => {
        if (nextStatus === 'rejected') {
          return prev.filter((c) => c.channel_id !== channelId);
        }
        return prev.map((c) =>
          c.channel_id === channelId ? { ...c, ...data.channel } : c
        );
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Fejl ved statusskift');
    } finally {
      setBusyChannelId(null);
    }
  };

  return (
    <div>
      {/* Header summary & tabs */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1
            className="text-2xl font-bold text-stone-800 mb-1"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            YouTube-research
          </h1>
          <p className="text-sm text-stone-500">
            Moderér opdagede kanaler, læs danske videoreferater og følg nævnte aktører i netværket.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="text-xs px-3 py-1.5 bg-white border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-100 disabled:opacity-50 transition font-medium"
        >
          {refreshing ? 'Opdaterer…' : 'Opdatér visning'}
        </button>
      </div>

      {/* Tab Bar */}
      <div className="flex items-center gap-1 border-b border-stone-200 mb-8 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('channels')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'channels'
              ? 'border-stone-800 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <span>Kanaler</span>
          {pendingChannels.length > 0 && (
            <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold tabular-nums">
              {pendingChannels.length}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('videos')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'videos'
              ? 'border-stone-800 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <span>Video-referater</span>
          <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-600 tabular-nums">
            {videos.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('entities')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'entities'
              ? 'border-stone-800 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <span>Entities (Netværk)</span>
          <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-600 tabular-nums">
            {entities.length}
          </span>
        </button>
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* TAB 1: KANALER */}
      {activeTab === 'channels' && (
        <div className="space-y-10">
          {/* Pending Section */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-stone-800 uppercase tracking-wide">
                Afventer godkendelse ({pendingChannels.length})
              </h2>
              <span className="text-xs text-stone-400">
                Opdaget via <code className="bg-stone-100 px-1.5 py-0.5 rounded">npm run discover:yt</code>
              </span>
            </div>

            {pendingChannels.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-xl p-8 text-center text-sm text-stone-400">
                Ingen kanaler afventer godkendelse lige nu.
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-xl divide-y divide-stone-100 overflow-hidden">
                {pendingChannels.map((ch) => {
                  const isBusy = busyChannelId === ch.channel_id;
                  return (
                    <div
                      key={ch.channel_id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/70 transition"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-sm font-semibold text-stone-800 truncate">
                            {ch.name}
                          </span>
                          <a
                            href={`https://www.youtube.com/channel/${ch.channel_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-stone-500 hover:text-stone-800 underline inline-flex items-center gap-0.5 shrink-0"
                          >
                            Se kanal ↗
                          </a>
                        </div>
                        <p className="text-[11px] font-mono text-stone-400 mt-0.5">
                          {ch.channel_id}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleChannelStatus(ch.channel_id, 'approved')}
                          className="text-xs px-3 py-1.5 bg-emerald-700 text-white rounded-lg hover:bg-emerald-600 disabled:opacity-50 transition font-medium"
                        >
                          {isBusy ? 'Opdaterer…' : 'Godkend'}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleChannelStatus(ch.channel_id, 'rejected')}
                          className="text-xs px-3 py-1.5 border border-stone-200 text-stone-600 rounded-lg hover:bg-red-50 hover:text-red-700 hover:border-red-200 disabled:opacity-50 transition font-medium"
                        >
                          Afvis
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Approved Section */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-stone-800 uppercase tracking-wide">
                Godkendte kanaler ({approvedChannels.length})
              </h2>
              <span className="text-xs text-stone-400">
                Overvåges af <code className="bg-stone-100 px-1.5 py-0.5 rounded">npm run monitor:yt</code>
              </span>
            </div>

            {approvedChannels.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-xl p-8 text-center text-sm text-stone-400">
                Ingen godkendte kanaler endnu. Godkend en kanal foroven for at starte overvågningen.
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-xl divide-y divide-stone-100 overflow-hidden">
                {approvedChannels.map((ch) => {
                  const isBusy = busyChannelId === ch.channel_id;
                  return (
                    <div
                      key={ch.channel_id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/70 transition"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                          <span className="text-sm font-semibold text-stone-800 truncate">
                            {ch.name}
                          </span>
                          <a
                            href={`https://www.youtube.com/channel/${ch.channel_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-stone-500 hover:text-stone-800 underline inline-flex items-center gap-0.5 shrink-0"
                          >
                            Se kanal ↗
                          </a>
                        </div>
                        <p className="text-[11px] font-mono text-stone-400 mt-0.5 pl-4">
                          {ch.channel_id}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleChannelStatus(ch.channel_id, 'rejected')}
                        className="text-xs text-stone-400 hover:text-red-600 transition px-2.5 py-1 rounded hover:bg-red-50 disabled:opacity-50 self-start sm:self-center shrink-0"
                      >
                        {isBusy ? 'Fjerner…' : 'Fjern/Afvis'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: VIDEO-REFERATER */}
      {activeTab === 'videos' && (
        <div>
          {videos.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-xl p-10 text-center">
              <p className="text-sm text-stone-500 mb-1">Ingen videoreferater gemt endnu.</p>
              <p className="text-xs text-stone-400">
                Godkend én eller flere kanaler og kør{' '}
                <code className="bg-stone-100 px-1.5 py-0.5 rounded">npm run monitor:yt</code> lokalt.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {videos.map((v) => (
                <article
                  key={v.video_id}
                  className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between hover:border-stone-300 transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-400 mb-2">
                      <span className="font-medium text-stone-600 truncate">
                        {v.channel_name}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        {formatDate(v.published_at)}
                      </span>
                    </div>

                    <h3
                      className="text-base font-semibold text-stone-800 leading-snug mb-3"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-emerald-800 hover:underline transition"
                      >
                        {v.title} ↗
                      </a>
                    </h3>

                    <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                      {v.summary_da || 'Intet dansk referat tilgængeligt.'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400">
                    <span className="font-mono">{v.video_id}</span>
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-600 hover:text-stone-900 font-medium"
                    >
                      Åbn på YouTube ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ENTITIES (NETVÆRK) */}
      {activeTab === 'entities' && (
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {ENTITY_FILTERS.map((f) => {
              const active = entityFilter === f.id;
              const count =
                f.id === 'all'
                  ? entities.length
                  : entities.filter((e) => e.type === f.id).length;

              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setEntityFilter(f.id)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition font-medium ${
                    active
                      ? 'bg-stone-800 border-stone-800 text-white'
                      : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'
                  }`}
                >
                  {f.label} ({count})
                </button>
              );
            })}
          </div>

          {filteredEntities.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-xl p-10 text-center">
              <p className="text-sm text-stone-400">
                Ingen entities fundet under dette filter.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50">
                      <th className="px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                        Navn
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                        Type
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide text-right">
                        Nævnelser
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide text-right">
                        Sidst set
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredEntities.map((entity) => (
                      <tr key={entity.id} className="hover:bg-stone-50/70 transition">
                        <td className="px-4 py-2.5 font-medium text-stone-800">
                          {entity.name}
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`inline-block text-[11px] px-2 py-0.5 rounded-full border font-medium ${
                              ENTITY_BADGE_STYLE[entity.type] ||
                              'bg-stone-100 text-stone-700 border-stone-200'
                            }`}
                          >
                            {entity.type}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right tabular-nums font-semibold text-stone-700">
                          {entity.mentions_count}
                        </td>
                        <td className="px-4 py-2.5 text-right text-xs text-stone-500 tabular-nums">
                          {formatDate(entity.last_seen)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
