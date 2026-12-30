/* Each GitHub Pages path owns its own versioned cache. Progress uses localStorage, not Cache Storage. */
const PREFIX='eco-revisions-'+self.registration.scope+'-';
const CACHE=PREFIX+'codex-014-v1';
const names=[
  "m014/bd/C04/planche-01.webp",
  "m014/bd/C04/planche-02.webp",
  "m014/bd/C04/planche-03.webp",
  "m014/bd/C04/planche-04.webp",
  "m014/bd/C04/planche-05.webp",
  "m014/bd/C04.pdf",
  "m014/bd/C05/planche-01.webp",
  "m014/bd/C05/planche-02.webp",
  "m014/bd/C05/planche-03.webp",
  "m014/bd/C05/planche-04.webp",
  "m014/bd/C05/planche-05.webp",
  "m014/bd/C05.pdf",
  "m014/bd/C06/planche-01.webp",
  "m014/bd/C06/planche-02.webp",
  "m014/bd/C06/planche-03.webp",
  "m014/bd/C06/planche-04.webp",
  "m014/bd/C06/planche-05.webp",
  "m014/bd/C06.pdf",
  "m014/cours/C04-cours.pdf",
  "m014/cours/C05-cours.pdf",
  "m014/cours/C06-cours.pdf",
  "m014/infographies/C04-infographie-HD.png",
  "m014/infographies/C04-infographie.pdf",
  "m014/infographies/C04-infographie.webp",
  "m014/infographies/C05-infographie-HD.png",
  "m014/infographies/C05-infographie.pdf",
  "m014/infographies/C05-infographie.webp",
  "m014/infographies/C06-infographie-HD.png",
  "m014/infographies/C06-infographie.pdf",
  "m014/infographies/C06-infographie.webp",
  "m014/lecteur.js",
  "m014/lecture.css",
  "m011/graphiques/C05-chaine.png",
  "m011/graphiques/C04-productivite.png",
  "m011/graphiques/C04-historique.png",
  "m011/graphiques/C06-bases.png",
  "m011/assets/DMSans_400Regular.ttf",
  "m011/assets/DMSans_700Bold.ttf",
  "m011/assets/c04-machine.webp",
  "m011/assets/c04-operatrice.webp",
  "m011/assets/c05-ble.webp",
  "m011/assets/c05-farine.webp",
  "m011/assets/c05-pain.webp",
  "m011/assets/c06-video-qr.png",
  "m011/c04.svg",
  "m011/c05.svg",
  "m011/c06.svg",
  "m011/graphiques/C05-croissance.svg",
  "m011/graphiques/C06-bases.svg",
  "m011/graphiques/C06-partage.svg",
  "m011/graphiques/C06-secteurs.svg",
  "m011/module.css",
  "m011/qr/C04.png",
  "m011/qr/C05.png",
  "m011/qr/C06.png",
  "m011/textes.js",
  "m011/web/c04-a.html",
  "m011/web/c04-b.html",
  "m011/web/c05-a.html",
  "m011/web/c05-b.html",
  "m011/web/c06-a.html",
  "m011/web/c06-b.html",
  "m011/web/style.css",
"m009/neo10.js","m009/cartes/c04-carte.svg","m009/web/evaluations/c04-devoir.webp","m009/cartes/c05-carte.svg","m009/web/evaluations/c05-devoir.webp","m009/cartes/c06-carte.svg","m009/web/evaluations/c06-devoir.webp","m009/web/entrees/c04-entree.webp","m009/web/entrees/c04-investissement.webp","m009/web/entrees/c05-entree.webp","m009/web/entrees/c06-entree.webp","m009/atlas.js","m009/C04_Sujet.webp","m009/C05_Sujet.webp","m009/C06_Sujet.webp","m009/C04_Corrige.pdf","m009/C04_Retenir.pdf","m009/C04_Sujet.pdf","m009/C05_Corrige.pdf","m009/C05_Retenir.pdf","m009/C05_Sujet.pdf","m009/C06_Corrige.pdf","m009/C06_Retenir.pdf","m009/C06_Sujet.pdf","m009/data.js","m009/web/scenes/c04-atelier.webp","m009/web/scenes/c05-manufacture.webp","m009/web/scenes/c06-partage.webp","m009/web/sprites/c04-machine.webp","m009/web/sprites/c04-operateur.webp","m009/web/sprites/c04-operatrice.webp","m009/web/sprites/c04-panneaux.webp","m009/web/sprites/c04-pieces-decoupees.webp","m009/web/sprites/c04-pupitre-fini.webp","m009/web/sprites/c04-pupitre-semi-assemble.webp","m009/web/sprites/c04-responsable.webp","m009/web/sprites/c05-ble.webp","m009/web/sprites/c05-farine.webp","m009/web/sprites/c05-pain.webp","m009/web/sprites/commun-dossier.webp","m009/web/vignettes/c05-boulangerie.webp","m009/web/vignettes/c05-ecole.webp","m009/web/vignettes/c05-ferme.webp","m009/web/vignettes/c05-moulin.webp","m009/web/vignettes/c06-foyer-a.webp","m009/web/vignettes/c06-foyer-b.webp","m009/web/vignettes/c06-foyer-c.webp","m009/course.css","m009/course.js","m009-core.js","m009.js","m009/atelier/camion-arriere.webp","m009/atelier/camion-avant.webp","m009/atelier/chariot-pupitres.webp","m009/atelier/decor-permanent.webp","m009/atelier/directeur-accueil.webp","m009/atelier/directeur-explication.webp","m009/atelier/directeur-inquietude.webp","m009/atelier/directeur-satisfaction.webp","m009/atelier/etabli-assemblage.webp","m009/atelier/etabli-decoupe.webp","m009/atelier/etabli-finition.webp","m009/atelier/panneaux.webp","m009/atelier/pieces-decoupees.webp","m009/atelier/ponceuse-animation.webp","m009/atelier/ponceuse-corps.webp","m009/atelier/premier-plan.webp","m009/atelier/pupitre-fini.webp","m009/atelier/salarie-01.webp","m009/atelier/salarie-02.webp","m009/atelier/salarie-03.webp","m009/atelier/salarie-04.webp","m009/atelier/salarie-05.webp","m009/atelier/salarie-06.webp","m009/atelier/salarie-07.webp","m009/atelier/salarie-08.webp","m009/atelier/salarie-09.webp","m009/atelier/salarie-10.webp","m009/atelier/scie-animation.webp","m009/atelier/scie-corps.webp","m009/atelier/station-assemblage-animation.webp","m009/atelier/station-assemblage-corps.webp","atlas/codex-008/dm-sans-latin-400-normal.woff2","atlas/codex-008/dm-sans-latin-700-normal.woff2","atlas/codex-008/eco-premiere-chapitre-01.webp","atlas/codex-008/eco-premiere-chapitre-02.webp","atlas/codex-008/eco-premiere-chapitre-03.webp","atlas/m007/apercus/premiere.webp", "atlas/m007/apercus/terminale.webp", "atlas/m007/calques/commun/maison.webp", "atlas/m007/calques/premiere/droit.webp", "atlas/m007/calques/premiere/eco.webp", "atlas/m007/calques/premiere/fond.webp", "atlas/m007/calques/premiere/management.webp", "atlas/m007/calques/premiere/sdgn.webp", "atlas/m007/calques/terminale/droit.webp", "atlas/m007/calques/terminale/eco.webp", "atlas/m007/calques/terminale/fond.webp", "atlas/m007/calques/terminale/gf.webp", "atlas/m007/calques/terminale/mercatique.webp", "atlas/m007/calques/terminale/msgn.webp", "atlas/m007/calques/terminale/rhc.webp", "atlas/m007/calques/terminale/sig.webp", "atlas/m007/etats/maison-focus.webp", "atlas/m007/etats/maison-survol.webp", "atlas/m007/etats/premiere-droit-focus.webp", "atlas/m007/etats/premiere-droit-survol.webp", "atlas/m007/etats/premiere-eco-focus.webp", "atlas/m007/etats/premiere-eco-survol.webp", "atlas/m007/etats/premiere-management-focus.webp", "atlas/m007/etats/premiere-management-survol.webp", "atlas/m007/etats/premiere-sdgn-focus.webp", "atlas/m007/etats/premiere-sdgn-survol.webp", "atlas/m007/etats/terminale-droit-focus.webp", "atlas/m007/etats/terminale-droit-survol.webp", "atlas/m007/etats/terminale-eco-focus.webp", "atlas/m007/etats/terminale-eco-survol.webp", "atlas/m007/etats/terminale-gf-focus.webp", "atlas/m007/etats/terminale-gf-survol.webp", "atlas/m007/etats/terminale-mercatique-focus.webp", "atlas/m007/etats/terminale-mercatique-survol.webp", "atlas/m007/etats/terminale-msgn-focus.webp", "atlas/m007/etats/terminale-msgn-survol.webp", "atlas/m007/etats/terminale-rhc-focus.webp", "atlas/m007/etats/terminale-rhc-survol.webp", "atlas/m007/etats/terminale-sig-focus.webp", "atlas/m007/etats/terminale-sig-survol.webp", "atlas/m008/eco-premiere-fondamentaux.webp", "atlas/m008/eco-premiere-richesses-revenus.webp", "atlas/m008/eco-premiere-financement.webp", "atlas/m008/eco-premiere-marches-concurrence.webp","stmg.js","stmg-progress.js","stmg.css","atlas/c01-fabrique-lycee.webp","atlas/c01-kiosque-fond.webp","atlas/c01-portes-ouvertes-fond.webp","atlas/c01-salle-commune-fond.webp","atlas/c01-salle-etat-adapte.webp","atlas/c01-salle-etat-initial.webp","atlas/c01-salle-fauteuils.webp","atlas/c01-salle-rangement.webp","atlas/c01-salle-table.webp","c01-contenus.js","c01-devoir-apercu.png","c01-devoir-corrige-1.webp","c01-devoir-corrige-2.webp","c01-devoir-corrige-3.webp","c01-devoir-corrige-4.webp","c01-devoir-corrige.pdf","c01-devoir-sujet-1.webp","c01-devoir-sujet-2.webp","c01-devoir-sujet-3.webp","c01-devoir-sujet-4.webp","c01-devoir-sujet-5.webp","c01-devoir-sujet-6.webp","c01-devoir-sujet-7.webp","c01-devoir-sujet.pdf","c01-engine.js","c01-evaluation.js","c01-routes.css","c01-routes.js","c01-scene-1.webp","c01-scene-2.webp","c01-scene-3.webp","c01-scene-4.webp","c01-scene-5.webp","c01-scene-hero.webp","c01-simulation.css","c01-simulation.js","c01-theme.css","c01-visuel-1.svg","c01-visuel-2.svg","c01-visuel-3.svg","c01-visuel-4.svg","c01-visuel-5.svg","c01-visuel-s1.svg","c01-visuel-s2.svg","c01-visuel-s3.svg","c03-art/agent-1.webp","c03-art/agent-2.webp","c03-art/agent-3.webp","c03-art/agent-4.webp","c03-art/agent-5.webp","c03-art/city.webp","c03-art/hero.webp","c03-art/lea-1.webp","c03-art/lea-2.webp","c03-art/lea-3.webp","c03-art/lea-casques-426.webp","c03-art/lea-epargne-426.webp","c03-art/lea-hero.webp","c03-art/lesson-1.webp","c03-art/lesson-2.webp","c03-art/lesson-3.webp","c03-art/lesson-4.webp","c03-art/lesson-5.webp","c03-art/lesson-6.webp","c03-art/lesson-7.webp","c03-art/lesson-8.webp","c03-build.css","c03-build.js","c03-challenges.css","c03-challenges.js","c03-circuit.css","c03-circuit.js","c03-data.js","c03-engine.js","c03-lessons.css","c03-lessons.js","c03-showcase.css","c03-showcase.js","c03-story.css","c03-story.js","ev-assessment.css","ev-assessment.js","ev-indicators.js","ev-practice.css","ev-practice.js","ev-reason.css","ev-reason.js","ev-shell.css","ev-synthesis.css","ev-synthesis.js","evaluer-grand-rive-apercu.png","evaluer-grand-rive-corrige-1.webp","evaluer-grand-rive-corrige-2.webp","evaluer-grand-rive-corrige-3.webp","evaluer-grand-rive-corrige-4.webp","evaluer-grand-rive-corrige.pdf","evaluer-grand-rive-sujet-1.webp","evaluer-grand-rive-sujet-2.webp","evaluer-grand-rive-sujet-3.webp","evaluer-grand-rive-sujet-4.webp","evaluer-grand-rive-sujet-5.webp","evaluer-grand-rive-sujet-6.webp","evaluer-grand-rive-sujet.pdf","icon-192.png","icon-512.png","index.html","legacy-data.js","manifest.json","v4-program.js","v4-ui.js","v4.css","v41-data.js","v41-engine.js","c01-fabrique53.css","c01-fabrique53.js","c01-modules53.css","c01-modules53.js","atlas/m004/c01-v53-agent-administrations-publiques.webp","atlas/m004/c01-v53-agent-isblsm.webp","atlas/m004/c01-v53-agent-menages.webp","atlas/m004/c01-v53-agent-reste-du-monde.webp","atlas/m004/c01-v53-agent-societes-financieres.webp","atlas/m004/c01-v53-agent-societes-non-financieres.webp","atlas/m004/c01-v53-carte.webp","atlas/m004/c01-v53-foyer-assises-modulaires.webp","atlas/m004/c01-v53-foyer-base.webp","atlas/m004/c01-v53-foyer-decor-mural.webp","atlas/m004/c01-v53-foyer-jeux-cooperatifs.webp","atlas/m004/c01-v53-foyer-panneau-usage.webp","atlas/m004/c01-v53-foyer-rangement-ferme.webp","atlas/m004/c01-v53-introduction-personnage.webp","atlas/m004/c01-v53-notion-arbitrages.webp","atlas/m004/c01-v53-notion-besoins.webp","atlas/m004/c01-v53-notion-biens-services.webp","atlas/m004/c01-v53-notion-rarete.webp","atlas/m004/c01-v53-sortie-centre-sciences.webp","atlas/m004/c01-v53-sortie-parc-loisirs.webp","atlas/m004/c01-v53-sortie-patrimoine-local.webp","atlas/m004/c01-v53-sortie-spectacle-debat.webp","atlas/m004/c01-v53-travail-base.webp","atlas/m004/c01-v53-travail-ilot-calme.webp","atlas/m004/c01-v53-travail-kit-autonomie.webp","atlas/m004/c01-v53-travail-permanence-tutorat.webp","atlas/m004/c01-v53-travail-table-entraide.webp","c01-devoir-sujet-8.webp","c01-devoir-sujet-9.webp","c01-devoir-corrige-5.webp","c01-devoir-corrige-6.webp","c01-devoir-corrige-7.webp","c01-passeport532.css","atlas/m005/c01-v532-besoin-impression.webp","atlas/m005/c01-v532-besoin-ordinateur.webp","atlas/m005/c01-v532-besoin-soutien-associatif.webp","atlas/m005/c01-v532-foyer-aquarium.webp","atlas/m005/c01-v532-foyer-baby-foot.webp","atlas/m005/c01-v532-foyer-billard.webp","atlas/m005/c01-v532-foyer-bureau-ordinateur.webp","atlas/m005/c01-v532-foyer-canape.webp","atlas/m005/c01-v532-foyer-jeux.webp","atlas/m005/c01-v532-foyer-rangement.webp","atlas/m005/c01-v532-jardin.webp","atlas/m005/c01-v532-solution-ordinateur.webp","atlas/m005/c01-v532-sortie-centre-sciences-consequence.webp","atlas/m005/c01-v532-sortie-parc-loisirs-consequence.webp","atlas/m005/c01-v532-sortie-patrimoine-local-consequence.webp","atlas/m005/c01-v532-sortie-spectacle-debat-consequence.webp","c01-art-m006.js","c01-atlas-m006.css","atlas/m006/c01-m006-besoin-lea-debut.webp","atlas/m006/c01-m006-besoin-lea-fin.webp","atlas/m006/c01-m006-besoin-lou-debut.webp","atlas/m006/c01-m006-besoin-lou-fin.webp","atlas/m006/c01-m006-besoin-nassim-debut.webp","atlas/m006/c01-m006-besoin-nassim-fin.webp","atlas/m006/c01-m006-foyer-billard.webp","atlas/m006/c01-m006-foyer-fauteuils.webp","atlas/m006/c01-m006-foyer-plantes-vertes.webp","atlas/m006/c01-m006-foyer-tableau-blanc.webp","atlas/m006/c01-m006-foyer-tableaux-muraux.webp","atlas/m006/c01-m006-foyer-tapis.webp"];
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
