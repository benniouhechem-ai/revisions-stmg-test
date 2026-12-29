// node dedale/tests/jeu.js [largeur…] : parcours complet de la page de test dans Chromium (Playwright).
const {chromium}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','..'), OUT=process.env.OUT||'/tmp';
const srv=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]);fs.readFile(path.join(root,p),(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':p.endsWith('.js')?'text/javascript':'text/html; charset=utf-8'});r.end(d);});});
srv.listen(8766,async()=>{
  const b=await chromium.launch();let fail=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)fail++;};
  for(const [w,h] of [[320,700],[390,844],[768,1024],[1440,900]]){
    const pg=await b.newPage({viewport:{width:w,height:h}});const errs=[];
    pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&!m.text().includes('404')&&errs.push(m.text()));
    await pg.goto('http://localhost:8766/dedale/apercu.html');await pg.waitForSelector('.dz');
    const click=(s,i=0)=>pg.locator(s).nth(i).click();
    const a=(n,extra='')=>click(`[data-a="${n}"]${extra}`);
    const flow=async l=>ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),w+' pas de débordement horizontal ('+l+')');
    ok(await pg.locator('[data-a="ajouter"]').count()===0&&await pg.locator('[data-a="lancer"]').count()===0,w+' commandes masquées au premier dialogue');
    for(let i=0;i<3;i++) await a('suivant');
    ok(await pg.locator('[data-a="ajouter"]').count()===3&&await pg.locator('[data-a="acheter"]').count()===0,w+' salariés introduits avant les machines');
    await a('precedent');await a('suivant');for(let i=3;i<8;i++) await a('suivant');
    ok(await pg.locator('[data-a="lancer"]').count()===1,w+' toutes les commandes après le tutoriel');await flow('préparation');
    await pg.screenshot({path:`${OUT}/${w}-prep.png`,fullPage:true});
    const bandeau=()=>pg.textContent('.dz-bandeau');
    ok((await bandeau()).replace(/\s/g,'').includes('840€'),w+' budget initial restant 840 €');
    // Stratégie « capital et formation » jouée à l'écran.
    await click('[data-poste="decoupe"] [data-worker]');await a('retirer');
    await click('[data-poste="decoupe"] [data-a="acheter"]');await click('[data-a="affecter"]');
    for(let i=0;i<2;i++){await click('[data-poste="assemblage"] [data-worker]',i);await a('former');await a('annuler');}
    for(let i=0;i<4;i++) await a('panneaux','[data-d="10"]');
    ok((await bandeau()).replace(/\s/g,'').includes('460€'),w+' reste 460 € (1 340 € engagés)');
    await a('lancer');ok((await pg.textContent('[data-confirmation]')).replace(/\s/g,'').includes('1340€'),w+' confirmation détaillée');
    await a('confirmer');await pg.waitForTimeout(6000);
    ok(!await pg.locator('[data-poste] [data-a="ajouter"]').first().isVisible()&&await pg.locator('[data-a="pause"]').count()===1,w+' production en cours');
    await pg.locator('[data-poste="decoupe"] [data-a="ajouter"]').dispatchEvent('click');
    ok(await pg.locator('[data-poste="decoupe"] [data-worker]').count()===1,w+' configuration verrouillée');
    ok(await pg.locator('[data-journal]').count()===0,w+' résultat non dévoilé pendant la production');
    await a('pause');const t1=await bandeau();await pg.waitForTimeout(1500);ok(await bandeau()===t1,w+' pause fige la journée');
    await pg.screenshot({path:`${OUT}/${w}-prod.png`});await a('pause');await a('abreger');
    const res=(await pg.textContent('[data-resultats]')).replace(/\s/g,' ');
    ok(/commande honorée/.test(res)&&res.includes('3,00'),w+' résultat : honorée, 3,00');await flow('résultats');
    await pg.screenshot({path:`${OUT}/${w}-bilan.png`,fullPage:true});
    // Échec : stock insuffisant avec la même équipe.
    for(let i=0;i<4;i++) await a('panneaux','[data-d="-10"]');
    await a('lancer');await a('confirmer');await a('abreger');
    ok((await pg.textContent('[data-directeur]')).includes('manquons de panneaux'),w+' rétroaction stock');
    ok((await pg.textContent('[data-journal]')).includes('≠'),w+' comparaison des tentatives');await flow('carnet');
    // Budget dépassé : lancement refusé.
    await a('recommencer');for(const p of ['decoupe','assemblage','finition']) await click(`[data-poste="${p}"] [data-a="acheter"]`);
    for(let i=0;i<10;i++) await a('panneaux','[data-d="10"]');
    await a('lancer');ok((await pg.textContent('[data-directeur]')).includes('dépassent le budget')&&await pg.locator('[data-confirmation]').count()===0,w+' budget dépassé bloqué');
    for(let i=0;i<8;i++){const x=pg.locator('[data-a="ajouter"]').first();await x.click();}
    ok((await bandeau()).includes('10 / 10'),w+' effectif plafonné à 10');
    await pg.reload();await pg.waitForSelector('.dz');
    ok((await pg.textContent('[data-journal]')).includes('Tentative 2')&&await pg.locator('[data-a="lancer"]').count()===1,w+' carnet et tutoriel terminé conservés');
    await a('aide');ok((await pg.textContent('[data-directeur]')).includes('Bienvenue'),w+' tutoriel rejouable');
    ok(!errs.length,w+' aucune erreur console '+errs.slice(0,2));await pg.close();
  }
  // Mouvement réduit : la journée se déroule par heures jusqu'au bilan.
  const pg=await b.newPage({reducedMotion:'reduce'});await pg.goto('http://localhost:8766/dedale/apercu.html');
  for(let i=0;i<8;i++) await pg.click('[data-a="suivant"]');
  await pg.click('[data-a="lancer"]');await pg.click('[data-a="confirmer"]');await pg.waitForSelector('[data-resultats]',{timeout:8000});ok(true,'mouvement réduit : bilan atteint');
  console.log('ECHECS',fail);await b.close();srv.close();process.exit(fail?1:0);
});
