-- ============================================================================
-- MIGRATION v2.11 — YouTube Channel Monitor, Video Summaries & Entity Mentions
-- Run in Supabase SQL Editor (idempotent; scripts/monitor-youtube.js also ensures these exist)
-- ============================================================================

CREATE TABLE IF NOT EXISTS channels (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    channel_id  TEXT UNIQUE NOT NULL,
    name        TEXT NOT NULL,
    status      VARCHAR(20) NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_channels_status ON channels(status);

CREATE TABLE IF NOT EXISTS videos (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id     TEXT UNIQUE NOT NULL,
    channel_id   TEXT NOT NULL,
    title        TEXT NOT NULL,
    summary_da   TEXT,
    published_at TIMESTAMPTZ,
    url          TEXT NOT NULL,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_videos_channel_id   ON videos(channel_id);
CREATE INDEX IF NOT EXISTS idx_videos_published_at ON videos(published_at DESC);

CREATE TABLE IF NOT EXISTS entities (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name           TEXT NOT NULL,
    type           VARCHAR(20) NOT NULL
                   CHECK (type IN ('person', 'club', 'brand', 'festival')),
    mentions_count INTEGER NOT NULL DEFAULT 1,
    last_seen      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_entities_name_lower     ON entities (LOWER(name));
CREATE INDEX IF NOT EXISTS idx_entities_mentions_count ON entities (mentions_count DESC);

SELECT 'Migration v2.11 completed — channels, videos & entities tables ready' AS status;
