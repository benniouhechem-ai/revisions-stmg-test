/* Each GitHub Pages path owns its own versioned cache. Progress uses localStorage, not Cache Storage. */
const PREFIX='eco-revisions-'+self.registration.scope+'-';
const CACHE=PREFIX+'v5.2.0';
const names=["atlas/c01-fabrique-lycee.webp","atlas/c01-kiosque-fond.webp","atlas/c01-portes-ouvertes-fond.webp","atlas/c01-salle-commune-fond.webp","atlas/c01-salle-etat-adapte.webp","atlas/c01-salle-etat-initial.webp","atlas/c01-salle-fauteuils.webp","atlas/c01-salle-rangement.webp","atlas/c01-salle-table.webp","c01-contenus.js","c01-devoir-apercu.png","c01-devoir-corrige-1.webp","c01-devoir-corrige-2.webp","c01-devoir-corrige-3.webp","c01-devoir-corrige-4.webp","c01-devoir-corrige.pdf","c01-devoir-sujet-1.webp","c01-devoir-sujet-2.webp","c01-devoir-sujet-3.webp","c01-devoir-sujet-4.webp","c01-devoir-sujet-5.webp","c01-devoir-sujet-6.webp","c01-devoir-sujet-7.webp","c01-devoir-sujet.pdf","c01-engine.js","c01-evaluation.js","c01-routes.css","c01-routes.js","c01-scene-1.webp","c01-scene-2.webp","c01-scene-3.webp","c01-scene-4.webp","c01-scene-5.webp","c01-scene-hero.webp","c01-simulation.css","c01-simulation.js","c01-theme.css","c01-visuel-1.svg","c01-visuel-2.svg","c01-visuel-3.svg","c01-visuel-4.svg","c01-visuel-5.svg","c01-visuel-s1.svg","c01-visuel-s2.svg","c01-visuel-s3.svg","c03-art/agent-1.webp","c03-art/agent-2.webp","c03-art/agent-3.webp","c03-art/agent-4.webp","c03-art/agent-5.webp","c03-art/city.webp","c03-art/hero.webp","c03-art/lea-1.webp","c03-art/lea-2.webp","c03-art/lea-3.webp","c03-art/lea-casques-426.webp","c03-art/lea-epargne-426.webp","c03-art/lea-hero.webp","c03-art/lesson-1.webp","c03-art/lesson-2.webp","c03-art/lesson-3.webp","c03-art/lesson-4.webp","c03-art/lesson-5.webp","c03-art/lesson-6.webp","c03-art/lesson-7.webp","c03-art/lesson-8.webp","c03-build.css","c03-build.js","c03-challenges.css","c03-challenges.js","c03-circuit.css","c03-circuit.js","c03-data.js","c03-engine.js","c03-lessons.css","c03-lessons.js","c03-showcase.css","c03-showcase.js","c03-story.css","c03-story.js","ev-assessment.css","ev-assessment.js","ev-indicators.js","ev-practice.css","ev-practice.js","ev-reason.css","ev-reason.js","ev-shell.css","ev-synthesis.css","ev-synthesis.js","evaluer-grand-rive-apercu.png","evaluer-grand-rive-corrige-1.webp","evaluer-grand-rive-corrige-2.webp","evaluer-grand-rive-corrige-3.webp","evaluer-grand-rive-corrige-4.webp","evaluer-grand-rive-corrige.pdf","evaluer-grand-rive-sujet-1.webp","evaluer-grand-rive-sujet-2.webp","evaluer-grand-rive-sujet-3.webp","evaluer-grand-rive-sujet-4.webp","evaluer-grand-rive-sujet-5.webp","evaluer-grand-rive-sujet-6.webp","evaluer-grand-rive-sujet.pdf","icon-192.png","icon-512.png","index.html","legacy-data.js","manifest.json","v4-program.js","v4-ui.js","v4.css","v41-data.js","v41-engine.js"];
const canonical=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(names.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key!==CACHE&&key.startsWith(PREFIX))await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
  const url=new URL(event.request.url), rel=url.pathname.slice(new URL(self.registration.scope).pathname.length);
  const known=names.includes(rel);
  if(event.request.mode==='navigate'&&(rel===''||rel==='index.html')){
    event.respondWith(caches.match(canonical,{cacheName:CACHE}).then(hit=>hit||fetch(event.request)));return;
  }
  if(known)event.respondWith(caches.match(event.request,{cacheName:CACHE,ignoreSearch:true}).then(hit=>hit||fetch(event.request)));
});
