const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const ROOT_DIR = path.resolve(__dirname, '..');

/**
 * Load .env and .env.local from project root (matching Next.js precedence:
 * CLI env vars > .env.local > .env).
 */
function loadEnvFiles() {
  const loadedFromFiles = new Set();
  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(ROOT_DIR, filename);
    if (!fs.existsSync(filePath)) continue;

    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;

      const eqIndex = line.indexOf('=');
      if (eqIndex === -1) continue;

      const key = line.slice(0, eqIndex).trim();
      let value = line.slice(eqIndex + 1).trim();

      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      if (process.env[key] === undefined || loadedFromFiles.has(key)) {
        process.env[key] = value;
        loadedFromFiles.add(key);
      }
    }
  }
}

function createDbPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL mangler i .env / .env.local.');
  }

  const isLocal =
    connectionString.includes('localhost') ||
    connectionString.includes('127.0.0.1');

  return new Pool({
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 3,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 15000,
  });
}

async function ensureTables(pool) {
  await pool.query(`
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
  `);
}

function createGeminiJsonModel(modelName = 'gemini-2.5-flash') {
  const geminiApiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
  if (!geminiApiKey) {
    throw new Error('GOOGLE_API_KEY (eller GEMINI_API_KEY) mangler i .env / .env.local.');
  }

  const genAI = new GoogleGenerativeAI(geminiApiKey);
  return genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: 'application/json',
    },
  });
}

function parseGeminiJson(rawResponse) {
  const cleaned = String(rawResponse || '')
    .replace(/^```json\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

module.exports = {
  loadEnvFiles,
  createDbPool,
  ensureTables,
  createGeminiJsonModel,
  parseGeminiJson,
};
