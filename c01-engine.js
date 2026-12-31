/* ÉduVision — raccordement Chapitre 01. Les clés des versions précédentes restent intactes. */
(() => {
 'use strict';
 const KEY='eduvision-c01-v1';
 const TITLE='L’économie, science de la rareté';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const items={
  besoins:['Hiérarchiser les besoins',1,'notion'],agents:['Catégories et fonctions des agents',2,'notion'],
  biens:['Biens et services, offres marchandes ou non',3,'notion'],rarete:['Rareté et contraintes économiques',4,'notion'],
  arbitrage:['Choix et arbitrages',5,'notion'],identifier:['Identifier les agents et leurs fonctions',2,'capacite'],
  distinguer:['Distinguer la nature d’une offre',3,'capacite'],justifier:['Justifier un arbitrage sous contrainte',5,'capacite']
 };
 const views={home:['Accueil','⌂'],comprendre:['Comprendre','▤'],retenir:['Retenir','◫'],memoriser:['Mémoriser','▣'],tester:['Tester','◎'],raisonner:['Raisonner','↗'],simulation:['Simuler',''],evaluer:['Évaluer','✓'],passport:['Passeport','▥']};
 const modules=['comprendre','retenir','memoriser','tester','raisonner','evaluer'];
 const captions=['Étudier trois ensembles de notions','Voir les cinq notions sur une page','Réviser avec 15 cartes','Vérifier ses acquis sur 10','Argumenter avec la méthode AEI','Faire le devoir et s’autoévaluer'];
 const art=n=>'c01-scene-'+n+'.webp';
 const arts=['Yanis compare la marche et le bus pour se rendre au lycée.','Dans un quartier, une médiathèque, un atelier et des ménages ont des rôles différents.','Un professionnel règle les freins à l’atelier ; un antivol est proposé à la vente.','Des élèves comparent la place d’un présentoir avec l’espace disponible.','Un groupe compare des solutions de matériel avant un atelier.'];
 const icons={comprendre:'M3 5c4-1 7 0 9 2v13c-2-2-5-3-9-2z M21 5c-4-1-7 0-9 2v13c2-2 5-3 9-2z',retenir:'m12 3 9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',memoriser:'M5 6h14a2 2 0 0 1 2 2v10H5z M3 15V4h14 M8 10h10 M8 14h6',tester:'M21 12a9 9 0 1 1-9-9 M16 12a4 4 0 1 1-4-4 M12 12l8-8 M18 3v4h4',raisonner:'M12 3a6 6 0 0 1 4 10c-1 1-2 2-2 4h-4c0-2-1-3-2-4A6 6 0 0 1 12 3z M9 20h6 M12 17v-5',evaluer:'M8 5H5v16h14V5h-3 M8 3h8v4H8z M8 13l3 3 5-6',passport:'M6 3h13v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z M8 16h7 M9 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0z',home:'m3 11 9-8 9 8 M5 10v11h14V10 M10 21v-7h4v7',simulation:'M3 20h18 M5 16v-5h3v5 M11 16V4h3v12 M17 16V7h3v9'};
 const icon=k=>'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(icons[k]||icons.home)+'"/></svg>';
 const tags=['L’essentiel','En pratique','Deviens expert','À toi de jouer'];
 const lessonId=n=>'ECO-C01-M1-'+String(n).padStart(2,'0');
 let current={view:'home'};
 let rec={}, canSave=true;
 try { const saved=JSON.parse(localStorage.getItem(KEY)||'{}'); if(saved&&typeof saved==='object'&&!Array.isArray(saved))rec=saved; }catch{}
 const own=key=>rec[key]??={};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(rec));STMGProgress.record(1);}catch{canSave=false;const alert=document.querySelector('[data-e5-save-status]');if(alert)alert.hidden=false;}};
 let canonical;
 const content=()=>{const c=window.EV5Content;if(!c)return null;return canonical??={...c,...Object.fromEntries(['lecons','syntheses','cartes','questions'].map(key=>[key,c[key].map(item=>({...item,id:item.id.replace(/^c01-/, 'C01-')}))]))};};
 const legacyQuiz=()=>((window.EV5Content?.quizLegacy)||[]).map(q=>({...q,id:q.id.replace(/^c01-/, 'C01-')}));
 const pack=()=>window.EV5Assessment;
 const completedSections=()=>window.EVC01Prod002.completedSections(rec,{lessons:content().lecons,syntheses:content().syntheses});
 function adapt(){
  const c=content(); const skills=Object.fromEntries(Object.entries(items).map(([id,[label]])=>[id,{eleve:label}]));
  const raw=pack(); const pdfAssessment=raw?{...raw,chapterNumber:'01',chapterTitle:TITLE,passportCriteria:raw.passportCriteria||Object.fromEntries(raw.items.map(q=>[q.id,q.passportCriteria||q.criteria.map(x=>x.tags||q.tags||[])]))}:undefined;
  const cards=c.cartes.map(q=>({id:q.id,type:'flashcard',question:q.recto,notions:[q.notion]}));
  const questionRecord=q=>({id:q.id,type:q.type==='vf'?'vrai_faux':q.type,module:4,question:q.enonce,options:q.options,notions:[q.notion],capacites:q.capacite?[q.capacite]:[],remediations:[lessonId(q.lecon||items[q.notion]?.[1]||1)]});
  const qs=c.questions.map(questionRecord), retired=legacyQuiz();
  const corrections=Object.fromEntries([...c.cartes.map(q=>[q.id,{reponse:q.verso,exemple:q.exemple}]),...[...c.questions,...retired].map(q=>[q.id,{reponse:q.type==='vf'?q.reponse===0:q.reponse,correction:q.explication}])]);
  return {chapterLabel:'CHAPITRE 1 · '+TITLE,practiceConfig:{chapitre:'01',version:'5.1',topics:Object.fromEntries(Object.entries(items).filter(([,x])=>x[2]==='notion').map(([id,x])=>[id,x[0]])),capacites:['identifier','distinguer','justifier']},
   eleve:{activites:cards.concat(qs)},practiceLegacy:retired.map(questionRecord),corrections,atelierAEI:window.EV51Route?.aei(c.atelierAEI)??c.atelierAEI,pdfAssessment,passeport:{rubriques:[null,null,{items:skills}]}};
 }
 function open(view='home',target,tab=0){
  current={view,target};
  if(view==='lesson'){
   current.n=Math.max(1,Math.min(content()?.lecons.length||5,Number(String(target??1).split('-').at(-1))||1));
   current.tab=Number.isInteger(tab)&&tab>=0&&tab<4?tab:0; own('seen')[current.n]=true; rec.last=current.n;save();
  }
  route={...route,screen:'c01v5',chapterId:null,activity:null};render();
  if(typeof bottomNavHTML==='function')bottomNavHTML();
  app.querySelector('.e5-stage')?.focus({preventScroll:true});window.scrollTo(0,0);
 }
 function nav(v,extra='',active=current.view){
  const [l]=views[v];return '<button type="button" class="c42-rail-btn" data-e5="'+v+'" '+(active===v||active==='lesson'&&v==='comprendre'?'aria-current="page"':'')+' '+extra+'><span class="e5-sign" aria-hidden="true">'+icon(v)+'</span><span>'+l+'</span></button>';
 }
 function btn(title,v,target,cls='e5-button'){
  return '<button type="button" class="'+cls+'" data-e5="'+v+'"'+(target!=null?' data-e5-target="'+esc(target)+'"':'')+'>'+esc(title)+'</button>';
 }
 function stage(title,k,p=''){
  return '<header class="e5-banner"><p class="c42-tag">'+esc(k)+'</p><h1>'+esc(title)+'</h1>'+(p?'<p>'+esc(p)+'</p>':'')+'</header>';
 }
 function shell(number,title,v,inner,canSave=true,hasSimulation=true){
  return '<div class="c42-shell e5-shell"><header class="c42-header"><button type="button" class="c42-brand" data-e5="site-home">ÉduVision</button><span class="c42-divider"></span><span class="c42-head-label">CHAPITRE ' + number + '</span><span class="c42-head-title">'+esc(title)+'</span><div class="c42-head-actions">'+btn('Passeport','passport',null,'c42-head-button')+'</div></header><aside class="c42-rail" aria-label="Modules du chapitre"><div class="e5-poster"><span>ÉCONOMIE</span><strong>Première STMG</strong><small>Chapitre ' + number + '</small></div><nav class="c42-rail-items">'+Object.keys(views).filter(k=>hasSimulation||k!=="simulation").map(k=>nav(k,'',v)).join('')+'</nav><div class="c42-campus"><span>Lycée Montaigne<br><b>Mulhouse</b></span></div></aside><main class="c42-stage e5-stage" tabindex="-1"><details class="ev424-mobile"><summary>Choisir une rubrique</summary><div>'+Object.keys(views).filter(k=>hasSimulation||k!=="simulation").map(k=>nav(k,'',v)).join('')+'</div></details><div class="e5-toolbar">'+(v!=='home'?btn('← Accueil du chapitre','home'):'')+btn('Tous les chapitres','site-program')+'</div><div class="e5-save-alert" data-e5-save-status role="status" '+(canSave?'hidden':'')+'>Le navigateur ne permet pas la sauvegarde sur cet appareil.</div>'+inner+'<footer class="c42-footer">ÉduVision · Économie <span>Chapitre ' + number + ' · CODEX-010</span><span>Lycée Montaigne · Mulhouse</span></footer></main></div>';
 }
 function landing({number,title,intro,start,meter,bac='',photo,alt,tag='SIMULATION',simulation,invitation,goal,goals,notes=captions,extra=''}){
  return '<section class="e5-home"><div class="e5-herobox"><div><p class="e5-eyebrow">CHAPITRE '+number+' · PREMIÈRE STMG</p><h1>'+title+'</h1><p>'+esc(intro)+'</p>'+start+'<p class="e5-hero-meter">'+meter+'</p>'+bac+'</div><img src="'+esc(photo)+'" alt="'+esc(alt)+'" fetchpriority="high"></div><section class="e5-home-deck">'+(simulation?'<article class="e5-launch"><span class="e5-launch-icon">'+icon('simulation')+'</span><div><p class="c42-tag">'+esc(tag)+'</p><h2>'+esc(simulation)+'</h2><p>'+esc(invitation)+'</p>'+btn('Lancer la simulation','simulation',null,'e5-button e5-primary')+'</div></article>':'')+'<article class="e5-brief"><p class="c42-tag">LE CAP DU CHAPITRE</p><h2>'+esc(goal)+'</h2><ol>'+goals.map(g=>'<li>'+esc(g)+'</li>').join('')+'</ol></article></section><h2 class="e5-section-title">Révise à ton rythme</h2><div class="e5-card-grid">'+modules.map((m,i)=>'<button type="button" class="e5-menu-card e5-icon-card" data-e5="'+m+'"><span>'+icon(m)+'</span><div><strong>'+views[m][0]+'</strong><small>'+notes[i]+'</small></div></button>').join('')+'</div><p class="e5-trail">'+btn('Voir mon Passeport','passport')+extra+'</p></section>';
 }
  const score=(n,max)=>(Number.isFinite(n)?String(n).replace('.',','):'—')+' / '+String(max).replace('.',',');
  const badge=(label,level='none')=>'<span class="evp-badge" data-level="'+level+'">'+esc(label)+'</span>';
  const declarationLabel={'yes':'Je maîtrise','doing':'Je consolide','review':'Je dois retravailler','none':'—'};
 function passportItem(x,title,declared,action,detail=''){
   const status=['0','1','2'].includes(declared[x.id])?declared[x.id]:'';
   const observed=x.observed;
   const sources=[
    badge((observed?.source==='Dernier quiz'?'Quiz':observed?.source||'Quiz')+' : '+(observed?score(observed.value,observed.max):'—'),observed?.level),
    badge('Devoir : '+(x.assessed?score(x.assessed.value,x.assessed.max):'—'),x.assessed?.level),
    badge('Déclaration : '+declarationLabel[x.declared],x.declared)
   ];
   return '<details data-c1p-item="'+esc(x.id)+'"><summary><span>'+esc(title)+'</span><span class="evp-evidence-badges">'+sources.join('')+'</span></summary>'+
    (x.bySource||[]).map(v=>'<p>'+esc(v.source)+' (autocorrigé) : '+esc(score(v.value,v.max))+' · '+esc(EVIndicators.labels.observed[v.level])+'.</p>').join('')+
    (x.assessed?'<p>Devoir (points autoattribués) : '+esc(score(x.assessed.value,x.assessed.max))+' · '+esc(EVIndicators.labels.scored[x.assessed.level])+'.</p>':'')+
    '<label>Modifier mon appréciation <select data-e5-self="'+esc(x.id)+'"><option value="">Non renseignée</option>'+['Je maîtrise','Je consolide','Je dois retravailler'].map((l,i)=>'<option value="'+i+'" '+(String(i)===status?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
    detail+action+'</details>';
  };
 function passportGroup(kind,title,rows){
   return '<section class="evp-card evp-details"><h2>'+icon(kind==='notion'?'comprendre':'tester')+title+'</h2>'+rows+'</section>';
 }
 const passportLegend=()=>'<section class="evp-source-key" aria-label="Lecture des indices"><strong>Lire mes indices</strong><span>Quiz : résultats autocorrigés · Devoir : points autoattribués · Déclaration : ton appréciation.</span><span>'+badge('Au moins 80 %','yes')+' '+badge('50 % à moins de 80 %','doing')+' '+badge('Moins de 50 %','review')+' '+badge('Pas d’indice')+'</span><small>Les seuils s’appliquent aux résultats chiffrés. La déclaration reste distincte. Les sources ne sont jamais additionnées en un taux de maîtrise.</small></section>';
 const passportGauge=pct=>'<div class="evp-gauge" data-c1p-progress="'+pct+'"><svg viewBox="0 0 136 78" role="img" aria-label="'+pct+' % d’avancement"><path d="M12 69a56 56 0 0 1 112 0" pathLength="100" stroke="#cad6e5"/><path d="M12 69a56 56 0 0 1 112 0" pathLength="100" stroke="#18834f" stroke-dasharray="'+pct+' 100" '+(pct?'':'visibility="hidden"')+'/><text x="68" y="65" text-anchor="middle">'+pct+' %</text></svg><strong>Avancement du parcours</strong></div>';
 function passportHeader(number,title,grade){
  return '<section class="evp c1p532" aria-label="Passeport du chapitre"><header class="evp-hero"><div class="evp-passicon" aria-hidden="true">'+icon('passport')+'</div><div><p>CHAPITRE '+number+' · SUIVI SUR CET APPAREIL</p><h1>Mon passeport économique</h1><h2>'+esc(title)+' · Première STMG</h2><p>Consulter une ressource ne signifie pas la maîtriser.</p></div><div class="evp-grade"><b>Ma note autoévaluée</b><strong>'+esc(score(grade,20))+'</strong><span>Non vérifiée par un enseignant</span></div></header>';
 }
 function passportCard(module,i,title,v,max,metric,sub,complete,started){
    return '<button type="button" class="evp-module" data-e5="'+module+'" data-tone="'+i+'"><span class="evp-cardname">'+icon(module)+'<b>'+esc(title)+'</b></span><span>'+esc(metric)+'</span><small>'+esc(sub)+'</small><progress value="'+Math.min(v,max)+'" max="'+Math.max(max,1)+'" aria-label="Avancement '+esc(title)+'"></progress>'+badge(complete?'Parcours terminé':started?'En cours':'À découvrir',complete?'yes':started?'doing':'none')+'</button>';
 }
 function home(){
  const visited=completedSections().filter(id=>id!=='retenir').length;
  return landing({number:'01',title:'L’économie,<br> science de la rareté',
   intro:'Une heure, un budget, une salle : tout ne peut pas être utilisé deux fois. Apprends à repérer les contraintes et à expliquer tes choix.',
   start:btn(rec.last?'Reprendre le cours':'Commencer le chapitre','comprendre',rec.last,'e5-button e5-primary'),
   meter:visited+' / '+window.EVC01Prod002.sectionCount+' ensembles lus · sur cet appareil',
   bac:'<button class="st-read" data-bac>Objectif BAC · Dossier du chapitre 1</button>',photo:art('hero'),
   alt:'Des lycéens préparent un atelier et examinent ensemble le temps, le matériel et la place dont ils disposent.',
   tag:'SIMULATION · TOUT EST QUESTION DE PRIORITÉ',simulation:'La Fabrique des choix',
   invitation:'Choisis une mission, observe les effets de tes décisions et ajuste tes choix.',
   goal:'De quoi a-t-on besoin pour décider ?',goals:['Reconnaître le besoin et les agents concernés.','Distinguer ce qu’on peut faire de ce qu’on aimerait faire.','Défendre une décision avec une donnée précise.'],
   extra:btn('Consulter les activités et scores antérieurs','legacy')});
 }
 function path(){
  const total=content().lecons.length, consulted=Object.values(rec.seen||{}).filter(Boolean).length;
  return stage('Mon parcours d’apprentissage','COMPRENDRE','Cinq étapes pour passer des besoins aux arbitrages. Une leçon consultée n’est pas une preuve de maîtrise.')+'<p class="e5-path-meter"><strong>'+consulted+' sur '+total+' consultées</strong><progress max="'+total+'" value="'+consulted+'" aria-label="Mini-leçons consultées"></progress></p><ol class="e5-path-grid">'+content().lecons.map((l,i)=>'<li><button type="button" class="e5-menu-card e5-path-card" data-e5="lesson" data-e5-target="'+(i+1)+'"><span class="e5-path-mark" aria-hidden="true">'+(i+1)+'</span><img src="'+art(i+1)+'" alt=""><span>MINI-LEÇON '+(i+1)+'</span><strong>'+esc(l.titre)+'</strong><small>'+esc(l.objectif)+'</small><small>'+((rec.seen||{})[i+1]?'Consultée':'À découvrir')+'</small></button></li>').join('')+'</ol><p>'+btn('La Fabrique des choix','simulation')+'</p>';
 }
 function lesson(){
  const l=content().lecons[current.n-1], tab=current.tab||0, ans=(rec.challenges||{})[l.id]||{};
  const blocks=(list)=>'<div class="e5-prose-grid">'+list.map((a,i)=>'<article><p class="c42-tag">'+(tab===2?'APPROFONDISSEMENT ':'REPÈRE ')+(i+1)+'</p><h2>'+esc(a.titre)+'</h2><p>'+esc(a.texte)+'</p></article>').join('')+'</div>';
  const legacy=rec.challenges?.[l.id]&&!rec.challengeRevision?.[l.id]&&Object.keys(rec.challenges[l.id]).length>0;
  const quiz=(legacy?window.EV5Content?.defisLegacy?.[l.id.toLowerCase()]:null)||l.defis||[], count=quiz.filter((q,i)=>ans[i]===q.reponse).length;
  const draft=rec.practiceDrafts?.[l.id]||'';
  const ep=l.pratique.etapes||[];
  const practice='<article class="e5-case"><header><p class="c42-tag">UNE SITUATION À EXAMINER</p><h2>'+esc(l.pratique.titre)+'</h2><p>'+esc(l.pratique.texte)+'</p></header>'+(ep.length?'<ol class="e5-story">'+ep.map((x,i)=>'<li><b>'+(i+1)+'</b><h3>'+esc(x.titre)+'</h3><p>'+esc(x.texte)+'</p></li>').join('')+'</ol>':'')+'<div class="e5-case-task"><h3>'+esc(l.pratique.question)+'</h3><label for="e5-practice-draft">Ton hypothèse <small>(facultative, sans note)</small></label><textarea id="e5-practice-draft" rows="3" maxlength="1600" placeholder="Indique ton choix et appuie-toi sur un fait de la situation.">'+esc(draft)+'</textarea><details><summary>Comparer avec l’explication</summary><p>'+esc(l.pratique.reponse)+'</p></details></div></article>';
  const order=[0,1,2,3], open=Number.isInteger(current.challenge)?current.challenge:(order.find(i=>!Object.hasOwn(ans,i))??0);
  const challengeNav='<ol class="e5-challenge-nav" aria-label="Défis de la mini-leçon">'+quiz.map((q,i)=>'<li><button class="e5-button" type="button" data-e5-challenge="'+i+'" '+(open===i?'aria-current="step"':'')+'><span>'+(i+1)+'</span> '+['Identifier','Comprendre','Appliquer','Raisonner'][i]+(Object.hasOwn(ans,i)?(ans[i]===q.reponse?' ✓':' · À revoir'):'')+'</button></li>').join('')+'</ol>';
  const challenges='<section aria-label="Défis progressifs">'+(legacy?'<p class="c42-tag">SÉRIE PRÉCÉDENTE CONSERVÉE · <button class="e5-button" type="button" data-e5-reset>Démarrer les défis V5.1</button></p>':'')+challengeNav+quiz.map((q,i)=>'<article class="e5-slab e5-challenge-task" '+(i!==open?'hidden':'')+'><p class="c42-tag">DÉFI '+(i+1)+' / '+quiz.length+' · '+['IDENTIFIER','COMPRENDRE','APPLIQUER','RAISONNER'][i]+'</p><h2>'+esc(q.enonce)+'</h2>'+(i===3?'<p>Pense à une preuve du cas avant de choisir la justification qui tient.</p>':'')+'<div class="e5-choices">'+q.options.map((o,j)=>'<button type="button" class="e5-answer" data-e5-qa="'+i+'" data-e5-choice="'+j+'" '+(ans[i]===j?'aria-pressed="true"':'aria-pressed="false"')+'><span aria-hidden="true">'+String.fromCharCode(65+j)+'</span>'+esc(o)+'</button>').join('')+'</div>'+(Object.hasOwn(ans,i)?'<p class="e5-feedback" tabindex="-1" data-e5-feedback="'+i+'" data-ok="'+(ans[i]===q.reponse)+'"><strong>'+(ans[i]===q.reponse?'Bonne réponse. ':'À revoir. ')+'</strong>'+esc(q.explication)+'</p>'+(i<quiz.length-1?'<button class="e5-button" type="button" data-e5-challenge="'+(i+1)+'">Défi suivant →</button>':''):'')+'</article>').join('')+'</section>';
  let body=tab===0?blocks(l.essentiel):tab===1?practice:tab===2?blocks(l.expert):challenges;
  if(tab===3&&quiz.length&&quiz.every((_,i)=>Object.hasOwn(ans,i)))body+='<section class="e5-spot"><div><p class="c42-tag">BILAN DES DÉFIS</p><h2>'+count+' / '+quiz.length+' · '+(count===quiz.length?'Parcours réussi':'Continue à t’entraîner')+'</h2></div><button class="e5-button" data-e5-reset type="button">Recommencer les défis</button></section>';
  return '<div class="e5-lesson"><div class="e5-lesson-hero"><div>'+stage(l.titre,'MINI-LEÇON '+current.n+' / '+content().lecons.length,l.objectif)+'</div><img src="'+art(current.n)+'" alt="'+esc(arts[current.n-1])+'"></div><div class="e5-tabs" role="tablist" aria-label="Dans cette mini-leçon">'+tags.map((x,i)=>'<button role="tab" id="e5-tab-'+i+'" aria-controls="e5-tab-panel" aria-selected="'+(i===tab)+'" tabindex="'+(i===tab?0:-1)+'" type="button" data-e5-tab="'+i+'">'+x+'</button>').join('')+'</div><div id="e5-tab-panel" role="tabpanel" aria-labelledby="e5-tab-'+tab+'">'+body+'</div><div class="e5-next">'+btn('Toutes les mini-leçons','comprendre')+(current.n<content().lecons.length?btn('Mini-leçon suivante','lesson',current.n+1,'e5-button e5-primary'):btn('Mettre tes choix à l’épreuve','simulation',null,'e5-button e5-primary'))+'</div></div>';
 }
 function passport(data){
  const practice=EVPractice.summary(rec,data), reason=EVReason.summary(rec), assessment=EVAssessment.summary(rec,data);
  const m=practice.memoriser,t=practice.tester.mixed,last=t.latest;
  const completed=completedSections(), total=window.EVC01Prod002.sectionCount;
  const consulted=Number(completed.includes('retenir')), visited=completed.filter(id=>id!=='retenir').length;
  const quizDone=Number.isFinite(last?.correct), assessStarted=Boolean(assessment.doneAt||assessment.filled);
  const quizAnswered=quizDone?t.total:t.answered;
  const routes=[...modules,'simulation'];
  const simulated=STMGProgress.read(1).completed?.includes('fabrique')?1:0;
  const cards=[
   [visited,total,visited+' / '+total+' ensembles lus','Lecture explicite'],
   [consulted,1,consulted+' / 1 fiche de synthèse lue','Une synthèse schématique'],
   [m.seen,m.total,m.seen+' / '+m.total+' cartes vues',m.review?m.review+' à revoir (déclarées)':'Consultation des cartes'],
   [quizAnswered,t.total,quizAnswered+' / '+t.total+' réponses traitées',quizDone?'Dernier quiz : '+score(last.correct,last.total):'Quiz autocorrigé'],
   [Number(reason.completed),1,reason.completed?'Production comparée au modèle':reason.seen?'Atelier commencé':'Production à rédiger','Sans note automatique'],
   [Number(assessment.complete),1,assessment.complete?'Grille entièrement validée':assessStarted?'Correction ou grille en cours':'Devoir de chapitre','Points autoattribués']
  ];
  cards.push([simulated,1,simulated?'Simulation réalisée':'Simulation à réaliser','La Fabrique des choix']);
  const progress=cards.map(([value,max])=>Math.max(0,Math.min(1,value/Math.max(1,max))));
  const finished=progress.filter(p=>p===1).length;
  const pct=Math.round(progress.reduce((a,b)=>a+b,0)/cards.length*100);
  const declared=rec.self||{};
  const evidenceData={...data,eleve:{activites:[...data.eleve.activites,...data.practiceLegacy]}};
  const d=EVIndicators.passport({data:evidenceData,state:rec,attempt:last,items:assessment.items,assessment,declared});
  const call=(label,view,target)=>btn(label,view,target,'evp-go');
  const sectionName={besoins:'Besoins, biens et services',agents:'Les agents économiques',arbitrages:'Rareté, choix et arbitrages'};
  const collect=new Map(), rank={review:2,doing:1};
  const sectionFor=id=>window.EVC01Prod002.fromLegacyLesson(items[id][1]);
  const cell=x=>passportItem(x,items[x.id][0],declared,call('Réviser dans Comprendre','comprendre',sectionFor(x.id)));
  for(const x of d){
   const evidence=[[x.observed?.level,x.observed?.source||'Quiz',x.observed],[x.assessed?.level,'Devoir autoévalué',x.assessed],[x.declared,'Déclaration',null]].filter(([level])=>rank[level]);
   if(!evidence.length)continue;
   const key=sectionFor(x.id), g=collect.get(key)||{severity:0,reasons:new Set(),refs:new Map()};
   evidence.forEach(([level,source,points])=>{
    g.severity=Math.max(g.severity,rank[level]);
    g.reasons.add(items[x.id][0]+' · '+source+' : '+(points?score(points.value,points.max):declarationLabel[level]));
   });
   if(rank[x.assessed?.level])for(const q of x.referenced)if(rank[q.level])g.refs.set(q.id,q);
   collect.set(key,g);
  }
  const opts=[...collect].sort((a,b)=>b[1].severity-a[1].severity||Object.keys(sectionName).indexOf(a[0])-Object.keys(sectionName).indexOf(b[0]));
  const next=Object.keys(sectionName).find(k=>!completed.includes(k));
  const nextModule=routes[progress.findIndex(i=>i<1)], nextAction=next?call('Lire '+sectionName[next],'comprendre',next):nextModule?call('Ouvrir '+views[nextModule][0],nextModule):call('Retour au quiz','tester');
  const quizAction=quizDone&&last.correct<last.total?call('Revoir mes erreurs du dernier quiz','tester','review'):'';
  const review=(opts.length?opts.map(([key,g])=>{
   const q=[...g.refs.values()].sort((a,b)=>a.value/a.max-b.value/b.max)[0];
   return '<article data-c1p-target="'+key+'" data-priority="'+g.severity+'"><div><strong>'+esc(sectionName[key])+'</strong><small>'+(g.severity===2?'À retravailler':'À consolider')+'</small><ul>'+[...g.reasons].map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></div><div class="evp-recommend-actions">'+call('Réviser la leçon','comprendre',key)+(q?call('Relire la question '+q.number,'evaluer','question:'+q.id):'')+'</div></article>';
  }).join(''):'<p>Aucune difficulté n’est déduite d’une absence de résultat. Fais le quiz, compare ton devoir au corrigé ou indique ton appréciation.</p>')+
   '<div class="evp-recommend-actions">'+quizAction+(m.review?call('Revoir mes cartes signalées','memoriser','review'):'')+'</div>';
  const old=Object.entries(practice.tester).filter(([k,x])=>k!=='mixed'&&x.answered).map(([k,x])=>'<li>'+(k==='qcm'?'Ancien QCM':'Ancien vrai/faux')+' : '+esc(score(x.correct,x.total))+(x.complete?'':' · '+x.answered+' réponses traitées')+'</li>');
  const history=[
   ...t.history.map((x,i)=>'<li>Quiz mixte · essai '+(i+1)+' : '+esc(score(x.correct,x.total))+'</li>'),
   ...assessment.history.map((x,i)=>'<li>Devoir autoévalué archivé '+(i+1)+' : '+esc(score(x.total,x.max||20))+'</li>'),
   ...assessment.legacy.map(x=>'<li>Ancien devoir hybride : '+(Number.isFinite(x.total)?esc(score(x.total,x.max||20)):'grille incomplète')+' · non repris comme note actuelle</li>'),...old
  ].join('');
  const groups=['notion','capacite'].map(kind=>{
   const title=kind==='notion'?'Mes connaissances':'Mes capacités';
   return passportGroup(kind,title,d.filter(x=>items[x.id][2]===kind).map(cell).join(''));
  }).join('');
  return passportHeader('01',TITLE,assessment.complete?assessment.total:null)+
   '<section class="evp-card"><h2>Mon parcours dans le chapitre</h2><div class="evp-cards">'+cards.map(([v,max,metric,sub],i)=>{
    const module=routes[i], title=views[module][0], started=v>0||module==='raisonner'&&reason.seen||module==='evaluer'&&assessStarted;
    const complete=progress[i]===1;
    return passportCard(module,i,title,v,max,metric,sub,complete,started);
   }).join('')+'</div><details class="evp-history"><summary>Historique des résultats</summary><ul>'+(history||'<li>Aucun résultat enregistré sur cet appareil.</li>')+'</ul>'+call('Voir les activités et scores historiques du chapitre 1','legacy')+'</details></section>'+
   passportLegend()+
   '<div class="evp-grid">'+groups+'</div><div class="evp-grid"><section class="evp-card evp-review"><h2>'+icon('tester')+'Mes priorités de révision</h2><p>Les difficultés repérées sont regroupées par leçon.</p>'+review+'</section>'+
   '<section class="evp-card evp-bilan"><h2>'+icon('passport')+'Mon bilan</h2><div class="evp-bilan-grid"><ul><li>'+finished+' sur 7 rubriques terminées.</li><li>'+(opts.length?opts.length+' leçon'+(opts.length===1?'':'s')+' à revoir en priorité.':'Pas de difficulté signalée par les résultats disponibles.')+'</li></ul>'+
   passportGauge(pct)+'</div>'+
   '<details><summary>Comment est calculé mon avancement ?</summary><p>Moyenne à poids égal des sept rubriques : ensembles lus, fiche lue, cartes vues, réponses traitées (ou quiz déjà terminé), production AEI comparée au modèle, simulation réalisée et grille du devoir entièrement validée. Les notes ne comptent pas dans cette jauge.</p></details>'+nextAction+'</section></div>'+
   '<details class="evp-card evp-extra"><summary>Diagnostic, prérequis, objectifs et prochaine étape</summary><h3>Diagnostic de départ</h3><p>Peux-tu distinguer ce que cherche un élève du moyen qu’il utilise pour y parvenir ? Le quiz te permet de vérifier tes premières réponses.</p>'+call('Ouvrir Tester','tester')+
   '<h3>Prérequis</h3><p>Savoir lire un prix, une quantité et une limite de budget.</p><h3>Objectifs</h3><p>Identifier un besoin et les agents concernés, distinguer biens et services et justifier un arbitrage sous contrainte.</p><h3>Prochaine étape</h3>'+nextAction+'</details></section>';
 }
 function render(){
  document.body.classList.add('e5-app');
  const c=content();if(!c){app.textContent='Le contenu du chapitre 1 ne s’est pas chargé.';return;}
  const v=current.view, data=adapt(), inner=v==='home'?home():v==='lesson'?lesson():v==='passport'?passport(data):'<div id="e5-module"></div>';
  app.innerHTML=shell('01',TITLE,v,inner,canSave);
  app.querySelectorAll('[data-e5]').forEach(b=>b.onclick=()=>{
   const page=b.dataset.e5;
   if(page==='site-program'||page==='site-home'){goV4(page==='site-home'?'home':'chapters');return;}
   if(page==='legacy'){route={...route,screen:'chapter',chapterId:'eco-1',activity:null};window.renderLegacyEV5();return;}
   open(page,b.dataset.e5Target);
  });
  const mount=app.querySelector('#e5-module');
  const bac=app.querySelector('[data-bac]');
  if(bac) bac.onclick=()=>{
   route={...route,screen:'chapter',chapterId:'eco-1',activity:'case',caseTab:'docs'};
   window.render();
  };
  if(mount){
   const rem=(one,t)=>open('comprendre',(typeof t==='object'?t.lesson:t)||1);
   if(v==='simulation'){if(window.EVFAB53)EVFAB53.mount(mount,{state:rec,save,open});else mount.textContent='Simulation indisponible.';}
   if(v==='memoriser'||v==='tester')EVPractice.mount(mount,{kind:v,data,state:rec,save,open:rem,target:current.target});
   if(v==='raisonner')EVReason.mount(mount,{data:{...data,documentFirst:true},state:rec,save,open,legacyOpen:()=>goV4('reason')});
   if(v==='evaluer'){if(data.pdfAssessment)EVAssessment.mount(mount,{data,state:rec,save,open:rem,target:current.target});else mount.textContent='Devoir indisponible.';}
   if(v==='comprendre'||v==='retenir'){
    const svc=window.EVC01Prod002;
    const initial=typeof current.target==='string'&&['besoins','agents','arbitrages'].includes(current.target)?current.target:current.target?svc.fromLegacyLesson(Number(String(current.target).split('-').at(-1))):rec.cours53Dernier;
    svc.mount(mount,{kind:v,initial,previous:completedSections(),completed:completedSections().filter(id=>rec.cours53Consulte?.[id]===true),
      onVisit:e=>{if(e.kind==='comprendre'&&rec.cours53Dernier!==e.section){rec.cours53Dernier=e.section;save();}},
      onComplete:e=>{
       own('cours53Consulte')[e.kind==='retenir'?'retenir':e.section]=true;
       for(const n of e.legacyLessons||[]){own('seen')[n]=true;rec.last=n;}
       if(e.kind==='retenir'){
        const syn=(own('ev424').synthesis??={}).seen??={};
        for(const entry of c.syntheses)syn[entry.id]=true;
       }
       save();
      },onNavigate:open});
   }
  }
  const tabs=[...app.querySelectorAll('[data-e5-tab]')];
  const updateTab=i=>{current.tab=i;render();app.querySelector('#e5-tab-'+i)?.focus({preventScroll:true});};
  tabs.forEach((b,i)=>{
   b.onclick=()=>updateTab(i);
   b.onkeydown=e=>{const n=({ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1})[e.key];if(n!==undefined){e.preventDefault();updateTab(n);}};
  });
  app.querySelector('#e5-practice-draft')?.addEventListener('input',e=>{own('practiceDrafts')[c.lecons[current.n-1].id]=e.target.value;save();});
  app.querySelectorAll('[data-e5-challenge]').forEach(b=>b.onclick=()=>{current.challenge=+b.dataset.e5Challenge;render();app.querySelector('.e5-challenge-task:not([hidden]) h2')?.scrollIntoView({block:'nearest'});app.querySelector('.e5-challenge-nav [aria-current=step]')?.focus({preventScroll:true});});
  app.querySelectorAll('[data-e5-qa]').forEach(b=>b.onclick=()=>{const l=c.lecons[current.n-1], all=own('challenges');if(!all[l.id]||!Object.keys(all[l.id]).length)own('challengeRevision')[l.id]=true;(all[l.id]??={})[b.dataset.e5Qa]=+b.dataset.e5Choice;current.challenge=+b.dataset.e5Qa;save();render();app.querySelector('[data-e5-feedback="'+b.dataset.e5Qa+'"]')?.focus({preventScroll:true});});
  app.querySelectorAll('[data-e5-reset]').forEach(b=>b.onclick=()=>{const id=c.lecons[current.n-1].id;if(!rec.challengeRevision?.[id]&&rec.challenges?.[id])own('challengeArchive')[id]={...rec.challenges[id]};delete own('challenges')[id];own('challengeRevision')[id]=true;current.challenge=0;save();updateTab(3);});
  app.querySelectorAll('[data-e5-self]').forEach(b=>b.onchange=()=>{const id=b.dataset.e5Self, dec=own('self');if(b.value==='')delete dec[id];else dec[id]=b.value;save();render();const el=app.querySelector('[data-e5-self="'+id+'"]');if(el){const panel=el.closest('details');if(panel)panel.open=true;el.focus({preventScroll:true});}});
  window.EV51Route?.recordC1(current);
 }
 window.renderLegacyEV5=()=>renderApplication();
 const renderApplication=window.render;
 window.EVChapterLayout=Object.freeze({shell,landing,passportHeader,passportCard,passportGroup,passportItem,passportLegend,passportGauge,btn,captions});
 window.EV5={open,resume:open,render,key:KEY,adapt};
})();
