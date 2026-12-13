const CACHE_NAME = "my-higher-algebra-coach-v22";
const CACHE_PREFIX = "my-higher-algebra-coach-";
const NETWORK_TIMEOUT_MS = 4500;
const CORE_ASSETS = new Set([
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./content.js",
  "./reinforce.js",
  "./frameworks.js",
  "./theorems.js",
  "./app.js",
  "./manifest.webmanifest"
]);
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./content.js",
  "./reinforce.js",
  "./frameworks.js",
  "./theorems.js",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
  "./vendor/katex/contrib/auto-render.min.js",
  "./vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Math-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Script-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const results = await Promise.allSettled(APP_SHELL.map(async (asset) => {
      const response = await fetch(new Request(asset, { cache: "reload" }));
      if (!response.ok) throw new Error(`Unable to cache ${asset}: ${response.status}`);
      await cache.put(asset, response);
    }));
    const failedCore = [...CORE_ASSETS].filter((asset) => {
      const index = APP_SHELL.indexOf(asset);
      return index >= 0 && results[index].status === "rejected";
    });
    if (failedCore.length) throw new Error(`Core assets failed: ${failedCore.join(", ")}`);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

async function fetchWithTimeout(request) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

async function putIfCacheable(request, response) {
  if (!response?.ok || response.status !== 200) return;
  try {
    const clone = response.clone();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, clone);
  } catch {}
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isCodeAsset = /\.(?:html|js|css|webmanifest)$/.test(url.pathname);
  const preferNetwork = event.request.mode === "navigate" || isCodeAsset;

  if (preferNetwork) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetchWithTimeout(event.request);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          putIfCacheable(event.request, response);
          return response;
        } catch {
          const cached = await caches.match(event.request, { ignoreSearch: true });
          if (cached) return cached;
          if (event.request.mode === "navigate") {
            return (await caches.match("./index.html", { ignoreSearch: true }))
              || new Response("离线内容尚未缓存完成", {
                status: 503,
                headers: { "Content-Type": "text/plain; charset=utf-8" }
              });
          }
          return Response.error();
        }
      })()
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (isSameOrigin) putIfCacheable(event.request, response);
        return response;
      });
    })
  );
});
