// Legt die ganze App auf dem Handy ab, damit sie ohne Internet läuft. VERSION und DATEIEN trägt web/bau.mjs ein.
// Eine neue Version lädt im Hintergrund und gilt ab dem nächsten Öffnen, damit index.html und lauf.js immer zusammenpassen.
const VERSION = "8753ab516a", DATEIEN = ["./","lauf.js","manifest.webmanifest","symbol-180.png","symbol-192.png","symbol-512.png","symbol-rund-512.png","schrift/fira-sans-cyrillic-400-normal.woff2","schrift/fira-sans-cyrillic-600-normal.woff2","schrift/fira-sans-cyrillic-800-normal.woff2","schrift/fira-sans-cyrillic-ext-400-normal.woff2","schrift/fira-sans-cyrillic-ext-600-normal.woff2","schrift/fira-sans-cyrillic-ext-800-normal.woff2","schrift/fira-sans-latin-400-normal.woff2","schrift/fira-sans-latin-600-normal.woff2","schrift/fira-sans-latin-800-normal.woff2","schrift/fira-sans-latin-ext-400-normal.woff2","schrift/fira-sans-latin-ext-600-normal.woff2","schrift/fira-sans-latin-ext-800-normal.woff2"], NAME = "inguschisch-" + VERSION;
addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" }))))));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("inguschisch-") && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
