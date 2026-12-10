#!/usr/bin/env node

const Parser = require('rss-parser');
const YouTube = require('youtube-sr').default || require('youtube-sr');
const {
  loadEnvFiles,
  createDbPool,
  ensureTables,
  createGeminiJsonModel,
  parseGeminiJson,
} = require('./youtube-shared');

// Europæiske, kultur- og eventorienterede søgeord (engelsk, tysk, spansk)
const SEARCH_KEYWORDS = [
  'Spannabis',
  'Mary Jane Berlin',
  'Cannafest',
  'social club Barcelona',
  'cannabis social club Europe',
  'Anbauvereinigung',
  'Cannabis Club Deutschland',
  'cannabis kultur Europa',
  'club cannabico Barcelona',
  'cannabis culture Europe',
];

const CHANNEL_RESULTS_PER_KEYWORD = 5;
const VIDEO_RESULTS_PER_KEYWORD = 6;
const RSS_VIDEOS_LIMIT = 5;
const SEARCH_DELAY_MS = 1200;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatPublishedDate(rawDate) {
  if (!rawDate) return '';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toISOString().slice(0, 10);
}

async function fetchLatestVideosFromRss(rssParser, channelId, limit = RSS_VIDEOS_LIMIT) {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
  try {
    const feed = await rssParser.parseURL(feedUrl);
    if (!feed || !Array.isArray(feed.items) || feed.items.length === 0) {
      return [];
    }

    return feed.items
      .slice(0, limit)
      .map((item) => {
        const title = typeof item.title === 'string' ? item.title.trim() : '';
        if (!title) return null;
        return {
          title,
          publishedDate: formatPublishedDate(item.isoDate || item.pubDate),
        };
      })
      .filter(Boolean);
  } catch {
    // Fang RSS-fejl stille (tomt feed, 404 eller timeout) og fortsæt med tom titel-liste
    return [];
  }
}

async function searchWithRetry(keyword, options, attempts = 3) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await YouTube.search(keyword, options);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('fetch failed') || i === attempts) {
        throw err;
      }
      await sleep(1500 * i);
    }
  }
  throw lastError;
}

function addCandidate(candidateMap, { channelId, name, url, description, keyword, videoTitle }) {
  if (!channelId || typeof channelId !== 'string') return;
  const cleanId = channelId.trim();
  // YouTube RSS feed (/feeds/videos.xml?channel_id=...) kræver rigtigt UC...-kanal-ID
  if (!cleanId.startsWith('UC')) return;

  const cleanName = typeof name === 'string' ? name.trim() : '';
  if (!cleanName) return;

  let entry = candidateMap.get(cleanId);
  if (!entry) {
    entry = {
      channelId: cleanId,
      name: cleanName,
      url: url || `https://www.youtube.com/channel/${cleanId}`,
      descriptions: new Set(),
      keywords: new Set(),
      videoTitles: new Set(),
    };
    candidateMap.set(cleanId, entry);
  }

  if (description && typeof description === 'string' && description.trim()) {
    entry.descriptions.add(description.trim().slice(0, 300));
  }
  if (keyword) {
    entry.keywords.add(keyword);
  }
  if (videoTitle && typeof videoTitle === 'string' && videoTitle.trim()) {
    entry.videoTitles.add(videoTitle.trim());
  }
}

async function discoverCandidates() {
  const candidateMap = new Map();

  for (const keyword of SEARCH_KEYWORDS) {
    console.log(`[Søgning] "${keyword}"...`);

    // 1) Søg direkte efter kanaler
    try {
      const channels = await searchWithRetry(keyword, {
        type: 'channel',
        limit: CHANNEL_RESULTS_PER_KEYWORD,
        safeSearch: false,
      });

      for (const ch of channels) {
        addCandidate(candidateMap, {
          channelId: ch?.id,
          name: ch?.name,
          url: ch?.url,
          description: ch?.description,
          keyword,
        });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`  ⚠ Kanalsøgning fejlede for "${keyword}": ${msg}`);
    }

    await sleep(SEARCH_DELAY_MS);

    // 2) Søg efter videoer for at fange aktive kanaler og få videotitler som kontekst
    try {
      const videos = await searchWithRetry(keyword, {
        type: 'video',
        limit: VIDEO_RESULTS_PER_KEYWORD,
        safeSearch: false,
      });

      for (const video of videos) {
        if (!video?.channel) continue;
        addCandidate(candidateMap, {
          channelId: video.channel.id,
          name: video.channel.name,
          url: video.channel.url,
          description: video.description,
          keyword,
          videoTitle: video.title,
        });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`  ⚠ Videosøgning fejlede for "${keyword}": ${msg}`);
    }

    await sleep(SEARCH_DELAY_MS);
  }

  return Array.from(candidateMap.values());
}

async function evaluateCandidateWithGemini(model, candidate, rssVideos = []) {
  const keywordsText = Array.from(candidate.keywords).join(', ');
  const rssVideosText = rssVideos.length > 0
    ? rssVideos
        .map((v, idx) =>
          v.publishedDate ? `${idx + 1}. "${v.title}" (${v.publishedDate})` : `${idx + 1}. "${v.title}"`
        )
        .join('\n')
    : '(ingen videoer hentet fra RSS)';
  const searchVideosText = Array.from(candidate.videoTitles).slice(0, 6).join(' | ');
  const descText = Array.from(candidate.descriptions).slice(0, 2).join(' ');

  const prompt = `Du er kurator for et dansk/europæisk cannabismagasin med fokus på europæisk cannabiskultur, sociale klubber (CSC / Anbauvereinigungen), festivaler (Spannabis, Mary Jane Berlin, Cannafest) og community.

Vurdér ud fra kanalens faktiske videoer, sprog og kontekst nedenfor, om denne YouTube-kanal er relevant at sætte til redaktionelt gennemsyn som kilde:
- RELEVANT (true): Kanaler der dækker europæisk cannabiskultur, sociale klubber, dyrkning/community i Europa, messer/festivaler (Spannabis, Mary Jane Berlin, Cannafest m.v.), europæisk regulering/aktivisme eller uafhængige europæiske skabere.
- IKKE RELEVANT (false): Ren amerikansk aktie-/investeringssnak, tilfældig musik/gaming/vlog uden egentligt cannabisfokus, ren US dispensary/rekreativ hype uden europæisk kulturværdi eller åbenlys spam/clickbait.

Kanalnavn: ${candidate.name}
Kanal-URL: ${candidate.url}
Fundet via søgeord: ${keywordsText || '(ingen)'}
Kanalens seneste 5 videoer (fra RSS):
${rssVideosText}
Videotitler fra søgning: ${searchVideosText || '(ingen)'}
Beskrivelse/kontekst: ${descText || '(ingen)'}

Returner KUN valid JSON uden markdown-formatering:
{ "relevant": true|false, "reason": "kort dansk begrundelse (1 sætning)" }`;

  const result = await model.generateContent(prompt);
  const parsed = parseGeminiJson(result.response.text());

  return {
    relevant: Boolean(parsed.relevant),
    reason: typeof parsed.reason === 'string' && parsed.reason.trim()
      ? parsed.reason.trim()
      : 'Ingen begrundelse angivet',
  };
}

async function main() {
  loadEnvFiles();

  const pool = createDbPool();
  const rssParser = new Parser({ timeout: 10000 });
  const model = createGeminiJsonModel();

  try {
    console.log('Sikrer databasetabeller (channels, videos, entities)...');
    await ensureTables(pool);

    const candidates = await discoverCandidates();
    console.log(`\nFandt ${candidates.length} unikke kanalkandidater på tværs af søgninger.`);

    if (candidates.length === 0) {
      console.log('Ingen kandidater fundet. Afslutter.');
      return;
    }

    // Hent alle eksisterende channel_id'er uanset status ('pending', 'approved', 'rejected')
    const existingRes = await pool.query('SELECT channel_id FROM channels');
    const existingIds = new Set(existingRes.rows.map((r) => r.channel_id));

    let skippedExisting = 0;
    let rejectedByGemini = 0;
    let savedPending = 0;
    let evaluationErrors = 0;

    for (const candidate of candidates) {
      if (existingIds.has(candidate.channelId)) {
        skippedExisting++;
        continue;
      }

      const rssVideos = await fetchLatestVideosFromRss(rssParser, candidate.channelId);

      let verdict;
      try {
        verdict = await evaluateCandidateWithGemini(model, candidate, rssVideos);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`  ⚠ Gemini-vurdering fejlede for "${candidate.name}" (${candidate.channelId}): ${msg}`);
        evaluationErrors++;
        continue;
      }

      if (!verdict.relevant) {
        rejectedByGemini++;
        console.log(`  ✖ Fravalgt: ${candidate.name} (${candidate.channelId}) — ${verdict.reason}`);
        continue;
      }

      const insertRes = await pool.query(
        `INSERT INTO channels (channel_id, name, status)
         VALUES ($1, $2, 'pending')
         ON CONFLICT (channel_id) DO NOTHING
         RETURNING channel_id`,
        [candidate.channelId, candidate.name]
      );

      if (insertRes.rowCount > 0) {
        savedPending++;
        existingIds.add(candidate.channelId);
        console.log(`  ✓ Gemt som pending: ${candidate.name} (${candidate.channelId}) — ${verdict.reason}`);
      } else {
        skippedExisting++;
      }
    }

    console.log('\n--- Opsamling (YouTube Discovery) ---');
    console.log(`Kandidater fundet (unikke):      ${candidates.length}`);
    console.log(`Sprunget over (findes allerede): ${skippedExisting}`);
    console.log(`Fravalgt af Gemini:              ${rejectedByGemini}`);
    console.log(`Nye gemt med status 'pending':   ${savedPending}`);
    if (evaluationErrors > 0) {
      console.log(`Fejl under vurdering:            ${evaluationErrors}`);
    }
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('[discover-youtube] Kritisk fejl:', err instanceof Error ? err.message : err);
  process.exit(1);
});
