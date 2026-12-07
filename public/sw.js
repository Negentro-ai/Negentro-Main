// Service worker for negentro.tech: offline fallback without stale content.
//
// v3 (7 Dec 2026). v2 answered every cross-origin GET (the CMS's Supabase API included) from its cache first, so a
// returning visitor saw last visit's articles and industry records, and it served same-origin images whose names
// contain a dash from the cache forever. Now:
//   - pages and public files: network first, the cached copy only when offline;
//   - hashed build files (/assets/<name>-<hash>.js|css, which never change): cache first;
//   - Google Fonts: cache first;
//   - every other cross-origin request (the CMS API, analytics): not touched.
// A new CACHE_NAME makes "activate" delete the v2 cache.

const CACHE_NAME = "negentro-cache-v3"

const PRECACHE_ASSETS = [
	"/",
	"/logos/fevicon.svg",
	"/logos/negentro-logo.png",
	"/assets/piyapi-logo-exact.svg",
	"/assets/context-problem.svg",
	"/assets/wrappers-problem.svg",
	"/assets/native-problem.webp",
	"/assets/cta-bg-frame88.webp",
]

const HASHED_BUILD_FILE = /^\/assets\/[^/]+-[A-Za-z0-9_-]{8}\.(?:js|css)$/
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"]

self.addEventListener("install", (event) => {
	event.waitUntil(
		caches
			.open(CACHE_NAME)
			.then((cache) =>
				cache.addAll(PRECACHE_ASSETS).catch((err) => {
					console.warn("[ServiceWorker] Pre-cache failed for some assets:", err)
				}),
			)
			.then(() => self.skipWaiting()),
	)
})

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
	)
})

function putInCache(request, response) {
	if (
		response &&
		response.status === 200 &&
		response.type !== "opaqueredirect"
	) {
		const copy = response.clone()
		caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
	}
	return response
}

function networkFirst(request, fallbackToHome) {
	return fetch(request)
		.then((response) => putInCache(request, response))
		.catch(() =>
			caches
				.match(request)
				.then(
					(cached) =>
						cached || (fallbackToHome ? caches.match("/") : Response.error()),
				),
		)
}

function cacheFirst(request) {
	return caches
		.match(request)
		.then(
			(cached) =>
				cached ||
				fetch(request).then((response) => putInCache(request, response)),
		)
}

self.addEventListener("fetch", (event) => {
	const { request } = event
	const url = new URL(request.url)

	if (request.method !== "GET" || !url.protocol.startsWith("http")) return
	if (url.hostname === "localhost" || url.hostname === "127.0.0.1") return

	if (url.origin !== self.location.origin) {
		if (FONT_HOSTS.includes(url.hostname))
			event.respondWith(cacheFirst(request))
		return // the CMS API and everything else cross-origin goes straight to the network
	}

	if (request.mode === "navigate") {
		event.respondWith(networkFirst(request, true))
		return
	}

	if (HASHED_BUILD_FILE.test(url.pathname)) {
		event.respondWith(cacheFirst(request))
		return
	}

	event.respondWith(networkFirst(request, false))
})
