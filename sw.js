// Garde le programme de Tirelio dans le téléphone, pour qu'il s'ouvre sans connexion.
// Il ne voit jamais les données : elles sont rangées ailleurs, chiffrées.
// Une nouvelle version se télécharge en arrière-plan et sert à la prochaine ouverture de l'app.
const CACHE = "tirelio-" + "c5e357d2068fa1fe";
const FICHIERS = ["assets/index-Bjlm--rU.css","assets/index-spN5Xsqz.js","assets/pdf-Dtn7RWci.js","assets/pdf.worker-CjMgPIqw.js","assets/pdf.worker-uxIyZ2-7.js","assets/sql-wasm-browser-Bu87Kycj.wasm","icones/apple-touch-icon.png","icones/icone-192.png","icones/icone-512.png","icones/icone-masquable-512.png","index.html","licences.md","manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((noms) => Promise.all(noms.filter((n) => n.startsWith("tirelio-") && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const demande = e.request.url === self.registration.scope ? "index.html" : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(demande, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
