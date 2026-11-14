// Unique namespace keeps this app's offline files separate from sibling Pages apps.
const APP_ID = 'dicrip-decoder-companion-v1';
const CACHE_NAME = `${APP_ID}-shell-v4`;
const ASSETS = [
  './', './index.html', './manifest.json', './css/style.css',
  './js/script.js', './js/constants.js', './js/audio.js', './js/game-state.js', './js/ui-render.js', './js/lucide.min.js',
  './js/DictionarysFolder/index.js',
  ...Array.from({ length: 18 }, (_, i) => `./js/DictionarysFolder/${String(i).padStart(2, '0')}_Dictionary_${['Decripto_En','Codenames_GaGaGames_Ru','Codenames_En','Codenames_Duet_En','Codenames_Undercover_Ru','Codenames_Undercover_En','Pard_Ru','vpupkin_Ru','IvanZavorin_Ru','deNull_Ru','deNull_18_Ru','deNull_En','deNull_18_En','Esperanto','DoodleDash_Ru','JustOne','SoClover_En','LowInk_Ru'][i]}.js`),
  './assets/sounds/click.mp3', './assets/sounds/switch.mp3', './assets/sounds/pickupСard.mp3', './assets/sounds/hover.mp3',
  './assets/sounds/alarm.mp3',
  './icon.svg', './icon-192.png', './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  const ownPrefix = `${APP_ID}-`;
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(ownPrefix) && key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Media elements may request byte ranges. Cache full files, then serve the requested slice.
    const rangeHeader = request.headers.get('range');
    const cacheKey = new Request(request.url, { method: 'GET' });
    let fullResponse = await cache.match(cacheKey);

    if (!fullResponse) {
      try {
        const networkRequest = rangeHeader ? new Request(request.url, { method: 'GET', headers: { 'Accept': request.headers.get('accept') || '*/*' } }) : request;
        const response = await fetch(networkRequest);
        if (response.ok && response.status === 200) {
          await cache.put(cacheKey, response.clone());
          fullResponse = response;
        } else if (!rangeHeader) {
          return response;
        }
      } catch (error) {
        console.warn('Offline request unavailable:', request.url, error);
      }
    }

    if (fullResponse && rangeHeader) {
      const bytes = await fullResponse.arrayBuffer();
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (!match) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.byteLength}` } });
      const start = match[1] ? Number(match[1]) : Math.max(0, bytes.byteLength - Number(match[2]));
      const end = match[2] && match[1] ? Math.min(Number(match[2]), bytes.byteLength - 1) : bytes.byteLength - 1;
      if (start >= bytes.byteLength || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.byteLength}` } });
      const headers = new Headers(fullResponse.headers);
      headers.set('Accept-Ranges', 'bytes');
      headers.set('Content-Range', `bytes ${start}-${end}/${bytes.byteLength}`);
      headers.set('Content-Length', String(end - start + 1));
      return new Response(bytes.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers });
    }
    if (fullResponse) return fullResponse;
    if (request.mode === 'navigate') {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    return new Response('Resource is unavailable offline.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
