// Met le jeu en cache pour qu'il marche sans Internet.
// Changer VERSION à chaque mise à jour du jeu pour que les appareils récupèrent les nouveaux fichiers.
const VERSION = 'poney-v16';
const FICHIERS = [
  './', 'index.html', 'manifest.webmanifest', 'icone.svg', 'icone-192.png', 'icone-512.png', 'icone-maskable-512.png', 'css/style.css',
  'js/main.js', 'js/exercices.js', 'js/poney.js', 'js/ecurie.js', 'js/monstres.js', 'js/sauvegarde.js', 'js/son.js',
  'js/transfert.js', 'js/especes.js', 'js/accessoires.js', 'js/dinosaure.js', 'js/dino-types.js', 'js/sirene.js', 'js/dragon.js', 'js/chat.js', 'js/lapin.js', 'js/chien.js', 'js/tortue.js', 'js/renard.js', 'js/loup.js', 'js/capybara.js', 'js/loutre.js', 'js/ane.js', 'js/commun.js', 'js/vendor/qrcode.mjs', 'js/vendor/jsQR.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
