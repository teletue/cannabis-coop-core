#!/usr/bin/env node

const Parser = require('rss-parser');
const { YoutubeTranscript } = require('youtube-transcript');
const {
  loadEnvFiles,
  createDbPool,
  ensureTables,
  createGeminiJsonModel,
  parseGeminiJson,
} = require('./youtube-shared');

const VALID_ENTITY_TYPES = new Set(['person', 'club', 'brand', 'festival']);
const MAX_TRANSCRIPT_CHARS = 15000;
const VIDEOS_PER_CHANNEL = 3;

function extractVideoId(item) {
  if (item.id && typeof item.id === 'string') {
    const cleaned = item.id.replace(/^yt:video:/, '').trim();
    if (cleaned) return cleaned;
  }
  if (item.link && typeof item.link === 'string') {
    try {
      const parsed = new URL(item.link);
      const v = parsed.searchParams.get('v');
      if (v) return v.trim();
    } catch {
      // ignore invalid URL
    }
  }
  return '';
}

async function analyzeTranscriptWithGemini(model, rawText) {
  const prompt = `Du er research-assistent for et dansk cannabismagasin. Transskriptionen nedenfor er ofte autogenereret og kan indeholde fejl i slang, strain-navne og klubnavne. 1. Skriv et skarpt dansk referat på maks 4 linjer af hvad videoen handler om. 2. Udtræk nævnte personer, sociale klubber, brands og festivaler. Returner KUN valid JSON uden markdown-formatering: { "summary": "...", "entities": [{ "name": "...", "type": "person|club|brand|festival" }] }

Tekst: ${rawText.slice(0, MAX_TRANSCRIPT_CHARS)}`;

  const result = await model.generateContent(prompt);
  const parsed = parseGeminiJson(result.response.text());
  const summary = typeof parsed.summary === 'string' ? parsed.summary.trim() : '';

  const rawEntities = Array.isArray(parsed.entities) ? parsed.entities : [];
  const seenNames = new Set();
  const entities = [];

  for (const ent of rawEntities) {
    if (!ent || typeof ent.name !== 'string') continue;
    const name = ent.name.trim();
    const type = typeof ent.type === 'string' ? ent.type.trim().toLowerCase() : '';
    if (!name || !VALID_ENTITY_TYPES.has(type)) continue;

    const key = name.toLowerCase();
    if (seenNames.has(key)) continue;
    seenNames.add(key);

    entities.push({ name, type });
  }

  return { summary, entities };
}

async function processChannel(pool, parser, model, channel) {
  const { channel_id: channelId, name: channelName } = channel;
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;

  console.log(`\n[Kanal] ${channelName} (${channelId})`);

  let feed;
  try {
    feed = await parser.parseURL(feedUrl);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`  ⚠ Kunne ikke hente RSS-feed for ${channelName} (${channelId}): ${msg}`);
    return { processed: 0, skippedExisting: 0, skippedNoTranscript: 0, failed: 1 };
  }

  const items = Array.isArray(feed.items) ? feed.items.slice(0, VIDEOS_PER_CHANNEL) : [];
  if (items.length === 0) {
    console.log('  Ingen videoer fundet i RSS-feedet.');
    return { processed: 0, skippedExisting: 0, skippedNoTranscript: 0, failed: 0 };
  }

  let processed = 0;
  let skippedExisting = 0;
  let skippedNoTranscript = 0;
  let failed = 0;

  for (const item of items) {
    const videoId = extractVideoId(item);
    if (!videoId) {
      console.warn(`  ⚠ Kunne ikke udtrække videoId for: ${item.title || '(ukendt titel)'}`);
      failed++;
      continue;
    }

    const existingRes = await pool.query(
      'SELECT 1 FROM videos WHERE video_id = $1 LIMIT 1',
      [videoId]
    );
    if (existingRes.rows.length > 0) {
      console.log(`  ↷ Springer over (allerede gemt): ${item.title} [${videoId}]`);
      skippedExisting++;
      continue;
    }

    let rawText = '';
    try {
      const transcriptItems = await YoutubeTranscript.fetchTranscript(videoId);
      if (!Array.isArray(transcriptItems) || transcriptItems.length === 0) {
        console.log(`  ⏭ Ingen transskription tilgængelig for ${videoId} (${item.title})`);
        skippedNoTranscript++;
        continue;
      }
      rawText = transcriptItems
        .map((t) => t.text || '')
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!rawText) {
        console.log(`  ⏭ Tom transskription for ${videoId} (${item.title})`);
        skippedNoTranscript++;
        continue;
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.log(`  ⏭ Ingen transskription for ${videoId} (${item.title}): ${msg}`);
      skippedNoTranscript++;
      continue;
    }

    let analysis;
    try {
      analysis = await analyzeTranscriptWithGemini(model, rawText);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`  ✖ Gemini-analyse fejlede for ${videoId}: ${msg}`);
      failed++;
      continue;
    }

    const title = String(item.title || videoId).trim();
    const url = String(item.link || `https://www.youtube.com/watch?v=${videoId}`).trim();
    const rawDate = item.isoDate || item.pubDate;
    const publishedAt = rawDate ? new Date(rawDate) : new Date();
    const validPublishedAt = Number.isNaN(publishedAt.getTime()) ? new Date() : publishedAt;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      await client.query(
        `INSERT INTO videos (video_id, channel_id, title, summary_da, published_at, url)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (video_id) DO NOTHING`,
        [videoId, channelId, title, analysis.summary, validPublishedAt, url]
      );

      for (const entity of analysis.entities) {
        const existingEntity = await client.query(
          'SELECT id FROM entities WHERE LOWER(name) = LOWER($1) LIMIT 1',
          [entity.name]
        );

        if (existingEntity.rows.length > 0) {
          await client.query(
            `UPDATE entities
             SET mentions_count = mentions_count + 1,
                 last_seen = NOW()
             WHERE id = $1`,
            [existingEntity.rows[0].id]
          );
        } else {
          await client.query(
            `INSERT INTO entities (name, type, mentions_count, last_seen)
             VALUES ($1, $2, 1, NOW())`,
            [entity.name, entity.type]
          );
        }
      }

      await client.query('COMMIT');
      processed++;
      console.log(
        `  ✓ Gemt: "${title}" [${videoId}] (${analysis.entities.length} entities fundet)`
      );
    } catch (err) {
      await client.query('ROLLBACK');
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`  ✖ DB-fejl for ${videoId}: ${msg}`);
      failed++;
    } finally {
      client.release();
    }
  }

  return { processed, skippedExisting, skippedNoTranscript, failed };
}

async function main() {
  loadEnvFiles();

  const pool = createDbPool();
  const parser = new Parser({ timeout: 15000 });
  const model = createGeminiJsonModel();

  try {
    console.log('Sikrer databasetabeller (channels, videos, entities)...');
    await ensureTables(pool);

    const channelsRes = await pool.query(
      `SELECT channel_id, name
       FROM channels
       WHERE status = 'approved'
       ORDER BY name ASC`
    );

    const channels = channelsRes.rows;
    console.log(`Fandt ${channels.length} godkendte YouTube-kanaler.`);

    if (channels.length === 0) {
      console.log('Ingen kanaler med status = "approved". Tilføj/godkend kanaler i tabellen "channels" først.');
      return;
    }

    const totals = { processed: 0, skippedExisting: 0, skippedNoTranscript: 0, failed: 0 };

    for (const channel of channels) {
      const stats = await processChannel(pool, parser, model, channel);
      totals.processed += stats.processed;
      totals.skippedExisting += stats.skippedExisting;
      totals.skippedNoTranscript += stats.skippedNoTranscript;
      totals.failed += stats.failed;
    }

    console.log('\n--- Færdig ---');
    console.log(
      `Nye videoer gemt: ${totals.processed} | Sprunget over (eksisterende): ${totals.skippedExisting} | Uden transskription: ${totals.skippedNoTranscript} | Fejl: ${totals.failed}`
    );
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('[monitor-youtube] Kritisk fejl:', err instanceof Error ? err.message : err);
  process.exit(1);
});
