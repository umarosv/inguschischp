// Legt die ganze App auf dem Handy ab, damit sie ohne Internet läuft. VERSION und DATEIEN trägt web/bau.mjs ein.
// Eine neue Version lädt im Hintergrund und wartet, bis die Seite "los" schickt (web/extra.html: sobald man auf der Startseite ist).
// Die Seite lädt sich dann neu, damit index.html und lauf.js immer zusammenpassen.
// Fassungen bis zum 26.12.2026 (Ablage "inguschisch-…") schicken kein "los": Dort übernimmt die neue Version sofort und lädt die Seite selbst neu.
const VERSION = "343eeaac78", DATEIEN = ["./","lauf.js","manifest.webmanifest","symbol-180.png","symbol-192.png","symbol-512.png","symbol-rund-512.png","schrift/fira-sans-cyrillic-400-normal.woff2","schrift/fira-sans-cyrillic-600-normal.woff2","schrift/fira-sans-cyrillic-800-normal.woff2","schrift/fira-sans-cyrillic-ext-400-normal.woff2","schrift/fira-sans-cyrillic-ext-600-normal.woff2","schrift/fira-sans-cyrillic-ext-800-normal.woff2","schrift/fira-sans-latin-400-normal.woff2","schrift/fira-sans-latin-600-normal.woff2","schrift/fira-sans-latin-800-normal.woff2","schrift/fira-sans-latin-ext-400-normal.woff2","schrift/fira-sans-latin-ext-600-normal.woff2","schrift/fira-sans-latin-ext-800-normal.woff2"], NAME = "inguschisch2-" + VERSION;
let alt = false;
const altda = () => caches.keys().then(k => k.some(n => n.startsWith("inguschisch-")));
addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" })))).then(altda).then(a => { if (a) return skipWaiting(); })));
addEventListener("message", e => { if (e.data === "los") skipWaiting(); });
addEventListener("activate", e => e.waitUntil(altda().then(a => { alt = a; return caches.keys(); }).then(k => Promise.all(k.filter(n => /^inguschisch2?-/.test(n) && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim()).then(() => alt ? clients.matchAll({ type: "window" }) : []).then(l => { for (const c of l) c.navigate("./?v=" + VERSION + "#neu").catch(() => {}); })));
addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
