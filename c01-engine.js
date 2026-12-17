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
 const views={home:['Accueil du chapitre','⌂'],comprendre:['Comprendre','▤'],retenir:['Retenir','◫'],memoriser:['Mémoriser','▣'],tester:['Tester','◎'],raisonner:['Raisonner','↗'],evaluer:['Évaluer','✓'],passport:['Passeport','▥']};
 const modules=['comprendre','retenir','memoriser','tester','raisonner','evaluer'];
 const captions=['Découvrir en cinq mini-leçons','Relier les notions en trois synthèses','Réviser avec 15 cartes','Vérifier ses acquis sur 10','Argumenter avec la méthode AEI','Faire le devoir et s’autoévaluer'];
 const tags=['L’essentiel','En pratique','Deviens expert','À toi de jouer'];
 const lessonId=n=>'ECO-C01-M1-'+String(n).padStart(2,'0');
 let current={view:'home'};
 let rec={}, canSave=true;
 try { const saved=JSON.parse(localStorage.getItem(KEY)||'{}'); if(saved&&typeof saved==='object'&&!Array.isArray(saved))rec=saved; }catch{}
 const own=key=>rec[key]??={};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(rec));}catch{canSave=false;const alert=document.querySelector('[data-e5-save-status]');if(alert)alert.hidden=false;}};
 let canonical;
 const content=()=>{const c=window.EV5Content;if(!c)return null;return canonical??={...c,...Object.fromEntries(['lecons','syntheses','cartes','questions'].map(key=>[key,c[key].map(item=>({...item,id:item.id.replace(/^c01-/, 'C01-')}))]))};};
 const pack=()=>window.EV5Assessment;
 function adapt(){
  const c=content(); const skills=Object.fromEntries(Object.entries(items).map(([id,[label]])=>[id,{eleve:label}]));
  const raw=pack(); const pdfAssessment=raw?{...raw,chapterNumber:'01',chapterTitle:TITLE,passportCriteria:raw.passportCriteria||Object.fromEntries(raw.items.map(q=>[q.id,q.passportCriteria||q.criteria.map(x=>x.tags||q.tags||[])]))}:undefined;
  const cards=c.cartes.map(q=>({id:q.id,type:'flashcard',question:q.recto,notions:[q.notion]}));
  const qs=c.questions.map(q=>({id:q.id,type:q.type==='vf'?'vrai_faux':q.type,module:4,question:q.enonce,options:q.options,notions:[q.notion],capacites:q.capacite?[q.capacite]:[],remediations:[lessonId(q.lecon||items[q.notion]?.[1]||1)]}));
  const corrections=Object.fromEntries([...c.cartes.map(q=>[q.id,{reponse:q.verso,exemple:q.exemple}]),...c.questions.map(q=>[q.id,{reponse:q.type==='vf'?q.reponse===0:q.reponse,correction:q.explication}])]);
  return {chapterLabel:'CHAPITRE 1 · '+TITLE,practiceConfig:{chapitre:'01',version:'5.0',topics:Object.fromEntries(Object.entries(items).filter(([,x])=>x[2]==='notion').map(([id,x])=>[id,x[0]])),capacites:['identifier','distinguer','justifier']},
   eleve:{activites:cards.concat(qs)},corrections,atelierAEI:c.atelierAEI,pdfAssessment,passeport:{rubriques:[null,null,{items:skills}]}};
 }
 function open(view='home',target){
  current={view,target};
  if(view==='lesson'){
   current.n=Math.max(1,Math.min(content()?.lecons.length||5,Number(String(target??1).split('-').at(-1))||1));
   current.tab=0; own('seen')[current.n]=true; rec.last=current.n;save();
  }
  route={...route,screen:'c01v5',chapterId:null,activity:null};render();
  if(typeof bottomNavHTML==='function')bottomNavHTML();
  app.querySelector('.e5-stage')?.focus({preventScroll:true});window.scrollTo(0,0);
 }
 function nav(v,extra=''){
  const [l,s]=views[v];return '<button type="button" class="c42-rail-btn" data-e5="'+v+'" '+(current.view===v||current.view==='lesson'&&v==='comprendre'?'aria-current="page"':'')+' '+extra+'><span class="e5-sign" aria-hidden="true">'+s+'</span><span>'+l+'</span></button>';
 }
 function btn(title,v,target,cls='e5-button'){
  return '<button type="button" class="'+cls+'" data-e5="'+v+'"'+(target!=null?' data-e5-target="'+esc(target)+'"':'')+'>'+esc(title)+'</button>';
 }
 function stage(title,k,p=''){
  return '<header class="e5-banner"><p class="c42-tag">'+esc(k)+'</p><h1>'+esc(title)+'</h1>'+(p?'<p>'+esc(p)+'</p>':'')+'</header>';
 }
 function home(){
  const art=content().lecons[0];
  return '<section class="e5-home"><div class="e5-herobox"><div><p class="e5-eyebrow">CHAPITRE 01 · PREMIÈRE STMG</p><h1>L’économie,<br> science de la rareté</h1><p>Une heure, un budget, une salle : tout ne peut pas être utilisé deux fois. Découvre comment les agents décident quels besoins satisfaire et à quoi ils renoncent.</p>'+btn(rec.last?'Reprendre ma mini-leçon':'Commencer le chapitre',rec.last?'lesson':'comprendre',rec.last,'e5-button e5-primary')+'</div><img src="'+esc(art.visuel)+'" alt="'+esc(art.alt)+'"></div><div class="e5-spot"><div><p class="c42-tag">EXPÉRIENCE ORIGINALE</p><h2>La Fabrique des choix</h2><p>Compose un projet avec des ressources limitées. Quand une contrainte change, revois ta décision, puis justifie-la.</p></div>'+btn('Lancer la simulation','simulation',null,'e5-button e5-primary')+'</div><h2>Mon parcours</h2><div class="e5-card-grid">'+modules.map((m,i)=>'<button type="button" class="e5-menu-card" data-e5="'+m+'"><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+views[m][0]+'</strong><small>'+captions[i]+'</small></button>').join('')+'</div><p class="e5-trail">'+btn('Voir mon Passeport','passport')+btn('Consulter les activités et scores antérieurs','legacy')+'</p></section>';
 }
 function path(){
  return stage('Mon parcours d’apprentissage','COMPRENDRE','Cinq étapes pour passer des besoins aux arbitrages. Une leçon consultée n’est pas une preuve de maîtrise.')+'<div class="e5-card-grid">'+content().lecons.map((l,i)=>'<button type="button" class="e5-menu-card e5-path-card" data-e5="lesson" data-e5-target="'+(i+1)+'"><img src="'+esc(l.visuel)+'" alt=""><span>MINI-LEÇON '+(i+1)+'</span><strong>'+esc(l.titre)+'</strong><small>'+esc(l.objectif)+'</small><small>'+((rec.seen||{})[i+1]?'Consultée':'À découvrir')+'</small></button>').join('')+'</div><p>'+btn('La Fabrique des choix','simulation')+'</p>';
 }
 function lesson(){
  const l=content().lecons[current.n-1], tab=current.tab||0, ans=(rec.challenges||{})[l.id]||{};
  const blocks=(list)=>'<div class="e5-prose-grid">'+list.map(a=>'<article><h2>'+esc(a.titre)+'</h2><p>'+esc(a.texte)+'</p></article>').join('')+'</div>';
  const quiz=l.defis||[], count=quiz.filter((q,i)=>ans[i]===q.reponse).length;
  let body=tab===0?blocks(l.essentiel):tab===1?'<article class="e5-slab"><h2>'+esc(l.pratique.titre)+'</h2><p>'+esc(l.pratique.texte)+'</p><h3>'+esc(l.pratique.question)+'</h3><details><summary>Comparer avec l’explication</summary><p>'+esc(l.pratique.reponse)+'</p></details></article>':tab===2?blocks(l.expert):'<section class="e5-prose-grid e5-challenges">'+quiz.map((q,i)=>'<article><p class="c42-tag">DÉFI '+(i+1)+' · '+['IDENTIFIER','COMPRENDRE','APPLIQUER','RAISONNER'][i]+'</p><h2>'+esc(q.enonce)+'</h2><div class="e5-choices">'+q.options.map((o,j)=>'<button type="button" class="e5-answer" data-e5-qa="'+i+'" data-e5-choice="'+j+'" '+(ans[i]===j?'aria-pressed="true"':'aria-pressed="false"')+'>'+esc(o)+'</button>').join('')+'</div>'+(Object.hasOwn(ans,i)?'<p class="e5-feedback" tabindex="-1" data-e5-feedback="'+i+'" data-ok="'+(ans[i]===q.reponse)+'"><strong>'+(ans[i]===q.reponse?'Bonne réponse. ':'À revoir. ')+ '</strong>'+esc(q.explication)+'</p>':'')+'</article>').join('')+'</section>';
  if(tab===3&&quiz.length&&quiz.every((_,i)=>Object.hasOwn(ans,i)))body+='<section class="e5-spot"><div><p class="c42-tag">BILAN DES DÉFIS</p><h2>'+count+' / '+quiz.length+' · '+(count===quiz.length?'Parcours réussi':'Continue à t’entraîner')+'</h2></div><button class="e5-button" data-e5-reset type="button">Recommencer les défis</button></section>';
  return '<div class="e5-lesson"><div class="e5-lesson-hero"><div>'+stage(l.titre,'MINI-LEÇON '+current.n+' / '+content().lecons.length,l.objectif)+'</div><img src="'+esc(l.visuel)+'" alt="'+esc(l.alt)+'"></div><div class="e5-tabs" role="tablist" aria-label="Dans cette mini-leçon">'+tags.map((x,i)=>'<button role="tab" id="e5-tab-'+i+'" aria-controls="e5-tab-panel" aria-selected="'+(i===tab)+'" tabindex="'+(i===tab?0:-1)+'" type="button" data-e5-tab="'+i+'">'+x+'</button>').join('')+'</div><div id="e5-tab-panel" role="tabpanel" aria-labelledby="e5-tab-'+tab+'">'+body+'</div><div class="e5-next">'+btn('Toutes les mini-leçons','comprendre')+(current.n<content().lecons.length?btn('Mini-leçon suivante','lesson',current.n+1,'e5-button e5-primary'):btn('Mettre tes choix à l’épreuve','simulation',null,'e5-button e5-primary'))+'</div></div>';
 }
 function passport(data){
  const practice=EVPractice.summary(rec,data), reason=EVReason.summary(rec), assessment=EVAssessment.summary(rec,data);
  const c=content(), m=practice.memoriser,t=practice.tester.mixed,last=t.latest;
  const consulted=c.syntheses.filter(s=>rec.ev424?.synthesis?.seen?.[s.id]).length, visited=c.lecons.filter((_,i)=>rec.seen?.[i+1]).length;
  const progress=[visited/c.lecons.length,consulted/c.syntheses.length,m.seen/Math.max(1,m.total),(t.complete?10:t.answered)/10,reason.completed?1:0,assessment.complete?1:assessment.doneAt?0.5:0];
  const metrics=[visited+' / '+c.lecons.length+' leçons consultées',consulted+' / '+c.syntheses.length+' synthèses',m.seen+' / '+m.total+' cartes vues',last?last.correct+' / '+last.total+' au dernier quiz':t.answered+' / 10 réponses',reason.completed?'Production rédigée':'Production à rédiger',assessment.complete?'Note autoévaluée':'Devoir de chapitre'];
  const score=(n,max)=>n==null?'—':String(n).replace('.',',')+' / '+max;
  const declared=rec.self||{};
  const d=EVIndicators.passport({data,state:rec,attempt:last,items:assessment.items,assessment,declared});
  const badges=(value,mode)=>{
   const level=mode==='declared'?value:value?.level||'none';
   return '<span class="e5-badge" data-level="'+level+'">'+esc(EVIndicators.labels[mode][level]||EVIndicators.labels[mode].none)+(value?.max?' · '+esc(score(value.value,value.max)):'')+'</span>';
  };
  const cell=x=>{
   const status=['0','1','2'].includes(declared[x.id])?declared[x.id]:'';
   return '<article class="e5-evidence"><h3>'+esc(items[x.id][0])+'</h3><div><small>Dernier quiz</small>'+badges(x.observed,'observed')+'</div><div><small>Points autoattribués au devoir</small>'+badges(x.assessed,'scored')+'</div><div><small>Mon appréciation</small>'+badges(x.declared,'declared')+'</div><label>Modifier mon appréciation <select data-e5-self="'+x.id+'"><option value="">Non renseignée</option>'+['Je maîtrise','Je consolide','Je dois retravailler'].map((l,i)=>'<option value="'+i+'" '+(String(i)===status?'selected':'')+'>'+l+'</option>').join('')+'</select></label></article>';
  };
  const groups=new Map();
  d.forEach(x=>{
   const weak=[x.observed?.level,x.assessed?.level,x.declared].filter(l=>['review','doing'].includes(l));if(!weak.length)return;
   const dest=items[x.id][1], level=weak.includes('review')?'review':'doing';
   const g=groups.get(dest)||{level,labels:[],refs:[]};if(level==='review')g.level='review';
   g.labels.push(items[x.id][0]);g.refs.push(...x.referenced.filter(q=>['review','doing'].includes(q.level)));groups.set(dest,g);
  });
  const pr=[...groups].sort((a,b)=>a[1].level===b[1].level?a[0]-b[0]:a[1].level==='review'?-1:1);
  return stage('Mon passeport économique','CHAPITRE 01 · SUIVI LOCAL','La progression mesure ce que tu as parcouru, pas une maîtrise.')+'<div class="e5-spot"><div><label for="e5-global-progress">Avancement des six modules à poids égaux</label><progress id="e5-global-progress" max="100" value="'+Math.round(progress.reduce((a,b)=>a+b,0)/6*100)+'"></progress></div><strong>Note autoévaluée&nbsp;: '+esc(assessment.complete?score(assessment.total,20):'— / 20')+'</strong></div><div class="e5-card-grid">'+modules.map((m,i)=>'<button type="button" class="e5-menu-card" data-e5="'+m+'"><strong>'+views[m][0]+'</strong><small>'+esc(metrics[i])+'</small><progress aria-label="'+views[m][0]+'" max="100" value="'+Math.round(progress[i]*100)+'"></progress></button>').join('')+'</div><h2 class="e5-heading">Mes connaissances</h2><div class="e5-card-grid">'+d.filter(x=>items[x.id][2]==='notion').map(cell).join('')+'</div><h2 class="e5-heading">Mes capacités</h2><div class="e5-card-grid">'+d.filter(x=>items[x.id][2]==='capacite').map(cell).join('')+'</div><h2 class="e5-heading">Mes priorités de révision</h2><div class="e5-priorities">'+(pr.length?pr.map(([n,x])=>'<article><strong>'+(x.level==='review'?'À retravailler':'À consolider')+'</strong><p>'+esc(x.labels.join(' · '))+'</p>'+btn('Revoir la mini-leçon '+n,'lesson',n)+(x.refs.length?btn('Revenir à la correction','evaluer','question:'+x.refs[0].id):'')+'</article>').join(''):'<p>Fais le quiz ou compare ton devoir au corrigé pour obtenir des pistes ciblées. Aucune difficulté n’est déduite d’une absence de résultat.</p>')+(last&&last.correct<last.total?btn('Reprendre les erreurs du dernier quiz','tester','review'):'')+btn('Voir mes anciens scores de chapitre 1','legacy')+'</div>';
 }
 function render(){
  document.body.classList.add('e5-app');
  const c=content();if(!c){app.textContent='Le contenu du chapitre 1 ne s’est pas chargé.';return;}
  const v=current.view, data=adapt(), inner=v==='home'?home():v==='comprendre'?path():v==='lesson'?lesson():v==='passport'?passport(data):'<div id="e5-module"></div>';
  app.innerHTML='<div class="c42-shell e5-shell"><header class="c42-header"><button type="button" class="c42-brand" data-e5="site">ÉduVision</button><span class="c42-divider"></span><span class="c42-head-label">CHAPITRE 01</span><span class="c42-head-title">'+TITLE+'</span><div class="c42-head-actions">'+btn('Passeport','passport',null,'c42-head-button')+'</div></header><aside class="c42-rail" aria-label="Modules du chapitre"><div class="e5-poster"><span>ÉCONOMIE</span><strong>Première STMG</strong><small>Chapitre 01</small></div><nav class="c42-rail-items">'+Object.keys(views).map(k=>nav(k)).join('')+'</nav><div class="c42-campus"><span>Lycée Montaigne<br><b>Mulhouse</b></span></div></aside><main class="c42-stage e5-stage" tabindex="-1"><details class="ev424-mobile"><summary>Choisir une rubrique</summary><div>'+Object.keys(views).map(k=>nav(k)).join('')+'</div></details><div class="e5-toolbar">'+btn(v==='home'?'← Mon programme':'← Accueil du chapitre',v==='home'?'site':'home')+'</div><div class="e5-save-alert" data-e5-save-status role="status" '+(canSave?'hidden':'')+'>Le navigateur ne permet pas la sauvegarde sur cet appareil.</div>'+inner+'<footer class="c42-footer">ÉduVision · Économie <span>Chapitre 01 · V5.0</span><span>Lycée Montaigne · Mulhouse</span></footer></main></div>';
  app.querySelectorAll('[data-e5]').forEach(b=>b.onclick=()=>{
   const page=b.dataset.e5;
   if(page==='site'){goV4('chapters');return;}
   if(page==='legacy'){route={...route,screen:'chapter',chapterId:'eco-1',activity:null};window.renderLegacyEV5();return;}
   open(page,b.dataset.e5Target);
  });
  const mount=app.querySelector('#e5-module');
  if(mount){
   const rem=(one,t)=>open('lesson',(typeof t==='object'?t.lesson:t)||1);
   if(v==='simulation'){if(window.EV5Simulation)EV5Simulation.mount(mount,{state:rec,save,open});else mount.textContent='Simulation indisponible.';}
   if(v==='memoriser'||v==='tester')EVPractice.mount(mount,{kind:v,data,state:rec,save,open:rem,target:current.target});
   if(v==='raisonner')EVReason.mount(mount,{data,state:rec,save,open});
   if(v==='evaluer'){if(data.pdfAssessment)EVAssessment.mount(mount,{data,state:rec,save,open:rem,target:current.target});else mount.textContent='Devoir indisponible.';}
   if(v==='retenir')EVSynthesis.mount(mount,{state:rec,save,syntheses:c.syntheses.map((s,i)=>({id:s.id,type:'illustrated',title:s.titre,heading:s.titre,number:i+1,label:'CHAPITRE 01',icon:'route',intro:'Relie les étapes du raisonnement.',image:s.visuel,alt:s.alt,points:s.points}))});
  }
  const tabs=[...app.querySelectorAll('[data-e5-tab]')];
  const updateTab=i=>{current.tab=i;render();app.querySelector('#e5-tab-'+i)?.focus({preventScroll:true});};
  tabs.forEach((b,i)=>{
   b.onclick=()=>updateTab(i);
   b.onkeydown=e=>{const n=({ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1})[e.key];if(n!==undefined){e.preventDefault();updateTab(n);}};
  });
  app.querySelectorAll('[data-e5-qa]').forEach(b=>b.onclick=()=>{const l=c.lecons[current.n-1], all=own('challenges');(all[l.id]??={})[b.dataset.e5Qa]=+b.dataset.e5Choice;save();render();app.querySelector('[data-e5-feedback="'+b.dataset.e5Qa+'"]')?.focus({preventScroll:true});});
  app.querySelector('[data-e5-reset]')?.addEventListener('click',()=>{delete own('challenges')[c.lecons[current.n-1].id];save();updateTab(3);});
  app.querySelectorAll('[data-e5-self]').forEach(b=>b.onchange=()=>{const id=b.dataset.e5Self, dec=own('self');if(b.value==='')delete dec[id];else dec[id]=b.value;save();render();app.querySelector('[data-e5-self="'+id+'"]')?.focus({preventScroll:true});});
 }
 window.renderLegacyEV5=()=>renderApplication();
 const renderApplication=window.render;
 window.EV5={open,render,key:KEY,adapt};
})();
