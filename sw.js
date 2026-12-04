const CACHE_NAME = "thai-workshop-v28";
const FONT_HOSTS = new Set(["fonts.googleapis.com", "fonts.gstatic.com"]);

const PRECACHE = [
  "./",
  "./index.html",
  "./course.html",
  "./updates.html",
  "./manifest.webmanifest",
  "./assets/tailwind.css",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./app.js",
  "./thai-dictionary.js",
  "./thai-core.js",
  "./thai-vocab.js",
  "./thai-sentences.js",
  "./thai-dialogues.js",
  "./thai-slang.js",
  "./thai-lyrics.js",
  "./thai-data.js",
  "./js/a11y.js",
  "./js/audio.js",
  "./js/colloquial.js",
  "./js/colloquial-data.js",
  "./js/controls.js",
  "./js/course-data.js",
  "./js/derived.js",
  "./js/dictionary.js",
  "./js/dom.js",
  "./js/events.js",
  "./js/file-protocol-guard.js",
  "./js/filters.js",
  "./js/pwa-register.js",
  "./js/render-dialogues.js",
  "./js/render-lyrics.js",
  "./js/render-sentences.js",
  "./js/render-slang.js",
  "./js/render-vocab.js",
  "./js/self-intro.js",
  "./js/tabs.js",
  "./js/tts.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(PRECACHE.map((entry) => cache.add(entry))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function isOfflineResponse() {
  return new Response("目前離線，請稍後再試。", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (FONT_HOSTS.has(url.hostname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            return response;
          })
          .catch(() => cached || Response.error());
      }),
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches
            .match(request, { ignoreSearch: true })
            .then(
              (cached) =>
                cached ||
                caches
                  .match("./", { ignoreSearch: true })
                  .then((home) => home || isOfflineResponse()),
            ),
        ),
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => Response.error());
    }),
  );
});
