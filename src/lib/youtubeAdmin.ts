import { query } from '@/lib/db';

export interface YouTubeChannelRow {
  channel_id: string;
  name: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface YouTubeVideoRow {
  video_id: string;
  channel_id: string;
  channel_name: string;
  title: string;
  summary_da: string | null;
  published_at: string | null;
  url: string;
}

export type YouTubeEntityType = 'person' | 'club' | 'brand' | 'festival';

export interface YouTubeEntityRow {
  id: string;
  name: string;
  type: YouTubeEntityType;
  mentions_count: number;
  last_seen: string;
}

export interface YouTubeResearchData {
  channels: YouTubeChannelRow[];
  videos: YouTubeVideoRow[];
  entities: YouTubeEntityRow[];
}

export async function getYouTubeResearchData(): Promise<YouTubeResearchData> {
  const [channelsRes, videosRes, entitiesRes] = await Promise.all([
    query(
      `SELECT channel_id, name, status,
              created_at::text AS created_at,
              updated_at::text AS updated_at
       FROM channels
       WHERE status IN ('pending', 'approved')
       ORDER BY created_at DESC`
    ),
    query(
      `SELECT v.video_id, v.channel_id, v.title, v.summary_da,
              v.published_at::text AS published_at, v.url,
              COALESCE(c.name, v.channel_id) AS channel_name
       FROM videos v
       LEFT JOIN channels c ON v.channel_id = c.channel_id
       ORDER BY v.published_at DESC NULLS LAST, v.created_at DESC
       LIMIT 30`
    ),
    query(
      `SELECT id::text AS id, name, type, mentions_count,
              last_seen::text AS last_seen
       FROM entities
       ORDER BY mentions_count DESC, last_seen DESC`
    ),
  ]);

  return {
    channels: channelsRes.rows as YouTubeChannelRow[],
    videos: videosRes.rows as YouTubeVideoRow[],
    entities: entitiesRes.rows as YouTubeEntityRow[],
  };
}
