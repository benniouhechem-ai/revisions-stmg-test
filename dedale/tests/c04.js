const {chromium}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2]||path.join(__dirname,'..','..');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2','.png':'image/png','.pdf':'application/pdf'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';fs.readFile(path.join(root,p),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})});
srv.listen(8765,async()=>{
 const b=await chromium.launch();let fail=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)fail++};
 for(const [w,h] of [[320,700],[390,844],[768,1024],[1440,900]]){
  const ctx=await b.newContext({viewport:{width:w,height:h}});const pg=await ctx.newPage();const errs=[];
  pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await pg.goto('http://localhost:8765/');await pg.waitForTimeout(500);
  await pg.evaluate(()=>Course9.open(4,'immersion'));await pg.waitForSelector('.dd4');
  const c=a=>pg.click(`.dd4 [data-action="${a}"]`);
  const runSkip=async()=>{await c('run');const s=await pg.$('.dd4 [data-action="skip"]');if(s)await c('skip');};
  const res=()=>pg.textContent('.dd4 [data-result]');
  const over=async l=>{const d=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(d<=0,w+' no horizontal overflow '+l+' ('+d+')')};
  await over('m1');await pg.screenshot({path:`/tmp/${w}-m1.png`,fullPage:true});
  await runSkip();ok((await res()).includes('40 pupitres'),w+' 2/2/2 gives 40');
  await c('cut+').catch(()=>{});
  ok(await pg.isDisabled('.dd4 [data-action="cut+"]'),w+' 7th worker blocked');
  await pg.click('.dd4 [data-go="1"]');await c('machine');await c('cut-');await runSkip();ok((await res()).includes('48 pupitres'),w+' 1/2/2 machine gives 48');
  await c('training');await c('run');await pg.waitForTimeout(2600);await pg.screenshot({path:`/tmp/${w}-anim.png`});await pg.waitForTimeout(4500);
  ok((await res()).includes('60 pupitres')&&(await res()).includes('580 €'),w+' animated run gives 60/580');await over('m2');await pg.screenshot({path:`/tmp/${w}-m2.png`,fullPage:true});
  await pg.click('.dd4 [data-go="2"]');ok(await pg.isDisabled('.dd4 [data-action="run"]')===false,w+' m3 runnable');await c('training');await runSkip();ok((await res()).includes('45 pupitres')&&(await res()).includes('Objectif atteint'),w+' m3 45/550');
  await pg.click('[data-finish]');ok((await pg.textContent('[data-check]')).includes('recherche'),w+' finish refused without lab');
  await pg.click('.dd4 [data-go="3"]');await c('experiment');await pg.selectOption('.dd4 [data-field="research"]','in');await pg.screenshot({path:`/tmp/${w}-lab.png`,fullPage:true});await over('lab');
  await pg.click('[data-finish]');ok((await pg.textContent('[data-check]')).includes('Justifie'),w+' finish refused without note');
  await pg.fill('.dd4 [data-field="note"]','La formation avec la machine donne 60 pupitres pour 580 euros');
  await pg.click('[data-finish]');ok((await pg.textContent('[data-check]')).startsWith('Missions réalisées'),w+' finish accepted');
  const st=await pg.evaluate(()=>({course:JSON.parse(localStorage.getItem('eduvision-course-v1-4')),p:STMGProgress.read(4)}));
  ok(st.course?.missionDone===true&&st.p.completed.includes('immersion'),w+' progress records immersion');
  await pg.reload();await pg.waitForTimeout(400);await pg.evaluate(()=>Course9.open(4,'immersion'));await pg.waitForSelector('.dd4');
  ok((await pg.inputValue('[data-field="note"]')).startsWith('La formation')&&(await pg.textContent('.dd4 summary')).includes('(4)'),w+' save restored');
  for(const n of [5,6]){await pg.evaluate(n=>Course9.open(n,'immersion'),n);await pg.waitForSelector('.workshop.w'+n);ok((await pg.$$('.workshop [data-body] section')).length>2,w+' C0'+n+' simulation renders')}
  ok(!errs.length,w+' no console errors '+errs.slice(0,3).join(' | '));await ctx.close();
 }
 // Sauvegarde au format de l'ancienne version et sauvegarde illisible
 for(const [label,val,expect] of [['ancienne',JSON.stringify({cut:1,assemble:2,finish:2,machine:true,training:true,runs:[{cut:2,assemble:2,finish:2,machine:false,training:false,stock:72}],note:'ancienne note utile'}),'Essai enregistré'],['illisible','{oops','illisible']]){
  const ctx=await b.newContext();const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:8765/');await pg.evaluate(v=>localStorage.setItem('eduvision-m009-immersion-v1-4',v),val);await pg.reload();await pg.waitForTimeout(400);
  await pg.evaluate(()=>Course9.open(4,'immersion'));await pg.waitForSelector('.dd4');if(label==='ancienne')await pg.click('.dd4 [data-go="1"]');
  ok((await pg.textContent('[data-storage]')).includes(expect)&&!errs.length,label+' save handled');
  if(label==='illisible')ok(await pg.evaluate(()=>localStorage.getItem('eduvision-m009-immersion-v1-4'))==='{oops','unreadable save preserved');
  await ctx.close();
 }
 // Mouvement réduit + clavier + hors connexion
 const ctx=await b.newContext({reducedMotion:'reduce'});const pg=await ctx.newPage();await pg.goto('http://localhost:8765/');await pg.evaluate(()=>navigator.serviceWorker?.ready);await pg.waitForTimeout(1500);
 await ctx.setOffline(true);await pg.reload();await pg.waitForTimeout(800);await pg.evaluate(()=>Course9.open(4,'immersion'));await pg.waitForSelector('.dd4');
 await pg.focus('.dd4 [data-action="run"]');await pg.keyboard.press('Enter');await pg.waitForSelector('.dd4 [data-result]');ok(true,'offline + keyboard + reduced motion run');
 console.log('FAILS',fail);await b.close();srv.close();
});
