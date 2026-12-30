// Keeps one complete copy of the app for offline use. `node version.mjs` updates the two lines below.
const VERSION = "97ffbea19963";
const FILES = ["app.js","core.js","data/ai.js","data/also.js","data/answers.js","data/areas.js","data/diagrams.js","data/engineering.js","data/extra.js","data/first.js","data/games.js","data/groups.js","data/index.js","data/more-ai.js","data/more-engineering.js","data/more-games.js","data/more-web.js","data/more-work.js","data/near.js","data/pairs.js","data/photos.js","data/playbooks.js","data/remember/ai.js","data/remember/engineering.js","data/remember/extra.js","data/remember/games.js","data/remember/web.js","data/remember/work.js","data/say.js","data/scenes.js","data/second.js","data/situations.js","data/synonyms.js","data/tasks.js","data/tips.js","data/usage.js","data/vague.js","data/web.js","data/work.js","demos-more.js","demos.js","fonts/bricolage.woff2","fonts/instrument.woff2","icons/192.png","icons/512.png","icons/apple.png","icons/maskable.png","index.html","manifest.webmanifest","setup.js","start.js","style.css"];

const CACHE = `name-it-${VERSION}`, PHOTOS = "name-it-photos";
self.addEventListener("install", (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  // The version in the address skips copies of older files on the way. One failed file cancels the update.
  await Promise.all(FILES.map(async (f) => {
    const r = await fetch(`${f}?v=${VERSION}`, { cache: "reload" });
    if (!r.ok) throw new Error(`${f}: ${r.status}`);
    await cache.put(f, r);
  }));
  await self.skipWaiting();
})()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  // Other apps on this address have their own caches, so only ours are removed.
  for (const k of await caches.keys()) if (k.startsWith("name-it-") && k !== CACHE && k !== PHOTOS) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    // Photos are not part of the first download. Each one is kept after it was seen once.
    if (new URL(e.request.url).pathname.includes("/photos/")) {
      const seen = await caches.open(PHOTOS), hit = await seen.match(e.request); if (hit) return hit;
      const r = await fetch(e.request); if (r.ok) await seen.put(e.request, r.clone()).catch(() => { /* no room left: the photo is still shown */ }); return r;
    }
    const cache = await caches.open(CACHE);
    return (await cache.match(e.request.mode === "navigate" ? "index.html" : e.request, { ignoreSearch: true })) ?? fetch(e.request);
  })());
});
