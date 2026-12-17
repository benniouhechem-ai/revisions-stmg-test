/* Each GitHub Pages path owns its own versioned cache. Progress uses localStorage, not Cache Storage. */
const PREFIX='eco-revisions-'+self.registration.scope+'-';
const CACHE=PREFIX+'v4.2.7';
const names=['index.html','manifest.json','icon-192.png','icon-512.png','legacy-data.js','v4-program.js','v4-ui.js','v4.css','v41-data.js','v41-engine.js','c03-data.js','c03-engine.js','c03-showcase.js','ev-shell.css','evaluer-grand-rive-sujet.pdf','evaluer-grand-rive-corrige.pdf','evaluer-grand-rive-apercu.png',...[['sujet',6],['corrige',4]].flatMap(([k,n])=>Array.from({length:n},(_,i)=>'evaluer-grand-rive-'+k+'-'+(i+1)+'.webp')),'ev-synthesis.css','ev-practice.css','ev-reason.css','ev-assessment.css','ev-synthesis.js','ev-practice.js','ev-reason.js','ev-indicators.js','ev-assessment.js','c03-showcase.css','c03-lessons.js','c03-lessons.css','c03-circuit.js','c03-circuit.css','c03-challenges.js','c03-challenges.css','c03-build.js','c03-build.css','c03-story.js','c03-story.css','c03-art/hero.webp','c03-art/city.webp',...Array.from({length:8},(_,i)=>'c03-art/lesson-'+(i+1)+'.webp'),...Array.from({length:3},(_,i)=>'c03-art/lea-'+(i+1)+'.webp'),...Array.from({length:5},(_,i)=>'c03-art/agent-'+(i+1)+'.webp'),'c03-art/lea-hero.webp','c03-art/lea-casques-426.webp','c03-art/lea-epargne-426.webp'];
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
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(canonical))||fetch(event.request)));return;
  }
  if(known)event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(event.request,{ignoreSearch:true}))||fetch(event.request)));
});
