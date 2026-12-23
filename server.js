import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number.parseInt(process.env.PORT || '8080', 10) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.disable('x-powered-by');
app.use(express.json({ limit: '4mb' }));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders(res, filePath) {
    if (filePath.endsWith('.webmanifest')) {
      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
    }
  },
}));

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    mode: 'offline-smart',
    apiKeyRequired: false,
  });
});

// Free no-API-key Live Weather (Open-Meteo)
app.get('/api/weather', async (req, res) => {
  const city = String(req.query.city || '').trim();
  if (!city || city.length > 80) {
    return res.status(400).json({ error: 'Kripya sahi city ka naam dein (e.g. /weather Delhi).' });
  }
  try {
    const geoUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
    geoUrl.searchParams.set('name', city);
    geoUrl.searchParams.set('count', '1');
    geoUrl.searchParams.set('language', 'en');
    geoUrl.searchParams.set('format', 'json');

    const geoResp = await fetch(geoUrl, { signal: AbortSignal.timeout(8000) });
    if (!geoResp.ok) throw new Error('Geocoding failed');
    const geoData = await geoResp.json();
    const place = geoData?.results?.[0];
    if (!place) {
      return res.status(404).json({ error: `"${city}" city nahi mili.` });
    }

    const wxUrl = new URL('https://api.open-meteo.com/v1/forecast');
    wxUrl.searchParams.set('latitude', String(place.latitude));
    wxUrl.searchParams.set('longitude', String(place.longitude));
    wxUrl.searchParams.set('current', 'temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code');
    wxUrl.searchParams.set('timezone', 'auto');

    const wxResp = await fetch(wxUrl, { signal: AbortSignal.timeout(8000) });
    if (!wxResp.ok) throw new Error('Forecast failed');
    const wxData = await wxResp.json();

    return res.json({
      location: [place.name, place.admin1, place.country].filter(Boolean).join(', '),
      current: wxData.current,
      units: wxData.current_units,
    });
  } catch {
    return res.status(502).json({ error: 'Live weather abhi unreachable hai. Internet check karein.' });
  }
});

// Free no-API-key Wikipedia summary lookup
app.get('/api/wiki', async (req, res) => {
  const query = String(req.query.q || '').trim();
  if (!query || query.length > 100) {
    return res.status(400).json({ error: 'Kripya search topic likhein (e.g. /wiki Taj Mahal).' });
  }
  try {
    const searchUrl = new URL('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(query.replace(/\s+/g, '_')));
    const resp = await fetch(searchUrl, {
      headers: { 'User-Agent': 'SahayakAI-NoAPI/2.0' },
      signal: AbortSignal.timeout(8000),
    });
    if (resp.status === 404) {
      return res.status(404).json({ error: `"${query}" par Wikipedia summary nahi mili.` });
    }
    if (!resp.ok) throw new Error('Wiki lookup failed');
    const data = await resp.json();
    const rawWikiUrl = data.content_urls?.desktop?.page || '';
    const safeWikiUrl = /^https:\/\//i.test(rawWikiUrl) ? rawWikiUrl : '';
    return res.json({
      title: data.title,
      description: data.description || '',
      extract: data.extract || '',
      url: safeWikiUrl,
    });
  } catch {
    return res.status(502).json({ error: 'Wikipedia lookup abhi unreachable hai.' });
  }
});

// Free no-API-key English Dictionary lookup
app.get('/api/dict', async (req, res) => {
  const word = String(req.query.word || '').trim().replace(/[^a-zA-Z-]/g, '');
  if (!word || word.length > 50) {
    return res.status(400).json({ error: 'Kripya ek valid English word likhein (e.g. /define resilience).' });
  }
  try {
    const resp = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (resp.status === 404) {
      return res.status(404).json({ error: `"${word}" dictionary mein nahi mila.` });
    }
    if (!resp.ok) throw new Error('Dictionary failed');
    const data = await resp.json();
    const entry = data?.[0];
    const meanings = (entry?.meanings || []).slice(0, 3).map((m) => ({
      partOfSpeech: m.partOfSpeech,
      definitions: (m.definitions || []).slice(0, 2).map((d) => ({
        definition: d.definition,
        example: d.example || '',
      })),
    }));
    return res.json({
      word: entry?.word || word,
      phonetic: entry?.phonetic || '',
      meanings,
    });
  } catch {
    return res.status(502).json({ error: 'Dictionary service abhi unreachable hai.' });
  }
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Sahayak AI (No-API) running at http://localhost:${PORT}`);
});
