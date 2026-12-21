(() => {
'use strict';
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const actors=['Élèves','Parents','Enseignants','Direction'];
const sortie=[
 ['patrimoine-local','Patrimoine de proximité',12,1,5,'Trajet, visite des archives et enquête sur des documents anciens.',['Déçus : ils préféraient une sortie plus ludique.','Déçus de voir les élèves si peu enthousiastes, malgré le prix abordable.','Satisfaits : l’enquête s’appuie sur des sources.','Satisfaite : la sortie est peu coûteuse et instructive.'],'Tu renonces à une sortie qui motive davantage les élèves.'],
 ['centre-sciences','Centre de sciences',20,3,5,'Trajet, visite interactive et atelier d’expérimentation en groupe.',['Satisfaits : l’atelier leur permet de manipuler, même si d’autres projets les attiraient davantage.','Satisfaits : le prix reste en dessous du plafond.','Satisfaits : les expériences servent directement le travail en classe.','Satisfaite : le projet concilie coût, intérêt pédagogique et adhésion.'],'Tu renonces à l’option la moins chère et à celle qui plaît le plus aux élèves. En échange, les quatre groupes sont satisfaits.'],
 ['spectacle-debat','Spectacle suivi d’un débat',27,5,2,'Trajet, spectacle puis débat avec les artistes.',['Satisfaits : ils voulaient voir le spectacle.','Neutres : la sortie les intéresse, mais le coût est proche du plafond.','Déçus : le débat est peu lié aux notions étudiées.','Réservée : le projet reste possible, mais mobilise presque toute la participation pour un intérêt pédagogique limité.'],'Tu privilégies l’envie des élèves. Ce critère ne suffit pas à obtenir l’adhésion des enseignants et de la direction.'],
 ['parc-loisirs','Parc de loisirs',30,5,1,'Trajet et accès aux attractions, sans atelier prévu.',['Satisfaits : les attractions sont très attendues.','Insatisfaits : la participation atteint 30 €, même sans dépassement.','Insatisfaits : aucun atelier n’est prévu en lien direct avec le cours.','Insatisfaite : toute l’enveloppe est utilisée ; il ne reste aucune marge pour absorber un imprévu ou envisager un autre projet dans la même enveloppe.'],'Tu privilégies les attractions, mais tu renonces à la marge qui aurait permis d’absorber un imprévu.']
].map(([id,label,cost,eleves,ped,offer,reactions,regret])=>({id,label,cost,eleves,ped,offer,reactions,regret,satisfied:reactions.filter(r=>/^Satisfait/.test(r)).length,success:reactions.every(r=>/^Satisfait/.test(r))}));
const foyerGroups=['Loisirs','Travail','Confort','Décoration'];
// Montants et indices fictifs de simulation. Les trois leviers côté élèves ne se cumulent pas dans une même catégorie.
const foyer=[
 ['billard','Billard',215,0,4,'Le loisir le plus recherché, mais il réduit le budget pour les autres usages.'],
 ['babyfoot','Baby-foot',150,0,3,'Un jeu collectif pour les pauses.'],
 ['jeux','Jeux de société',50,0,2,'Une activité de groupe peu coûteuse.'],
 ['bureau-ordinateur','Bureau avec ordinateur',110,1,1,'Un poste pour préparer un projet et consulter des documents.'],
 ['rangement','Rangement adapté',60,1,1,'Un espace pour ranger le matériel après usage.'],
 ['tableau-blanc','Tableau blanc',55,1,1,'Un support pour organiser le travail à plusieurs.'],
 ['canape','Canapé',95,2,2,'Un coin confortable pour s’asseoir ensemble.'],
 ['aquarium','Aquarium',160,2,1,'Une ambiance plus calme, avec un coût élevé et de l’entretien.'],
 ['fauteuils','Fauteuils',75,2,1,'Des places assises pour lire ou discuter.'],
 ['plantes-vertes','Plantes vertes',35,3,1,'Quelques plantes pour rendre le lieu plus accueillant.'],
 ['tableaux-muraux','Tableaux muraux',40,3,1,'Des murs décorés sans occuper le sol.'],
 ['tapis','Tapis',55,3,1,'Un tapis pour délimiter le coin détente.']
].map(([id,label,cost,group,points,effect])=>({id,label,cost,group,points,effect}));
const budget=360,reserve=100;
function calcFoyer(ids){
 const items=foyer.filter(x=>ids.includes(x.id));
 const cost=items.reduce((s,x)=>s+x.cost,0),left=budget-cost;
 const best=group=>Math.max(0,...items.filter(x=>x.group===group).map(x=>x.points));
 const relax=best(0),comfort=best(2),decor=best(3);
 const management=items.filter(x=>x.group===1).length,reserveBonus=items.length>0&&left>=reserve?2:0;
 const student=items.length?Math.min(5,1+relax+comfort+decor):0;
 const direction=items.length?Math.min(5,1+management+reserveBonus):0;
 const valid=items.length>0&&left>=0;
 return {items,cost,left,student,direction,relax,comfort,decor,management,reserveBonus,valid,
  win:valid&&student>=4&&direction>=4,perfect:valid&&student===5&&direction===5};
}
const needs=[
 {id:'ordinateur',person:'Léa',need:'Léa veut préparer ses exposés à la maison. Elle doit acquérir un ordinateur dont elle pourra se servir régulièrement. Une boutique le vend pour 240 €.',agent:'entreprise',nature:'bien',reaction:'Léa repart avec l’ordinateur : il lui appartient désormais.',why:'La boutique est une entreprise privée non financière. Elle vend un objet matériel, l’ordinateur, à 240 € : c’est un bien marchand.',caption:'Léa repart avec son ordinateur.'},
 {id:'aide-devoirs',person:'Nassim',need:'Nassim veut mieux comprendre les consignes avant de faire ses devoirs. Une association financée par des dons propose un accompagnement gratuit, sans adhésion payante.',agent:'association',nature:'non-marchand',reaction:'Nassim comprend mieux les consignes après avoir refait un exercice avec un bénévole, sans payer.',why:'L’association est ici une ISBLSM (institution sans but lucratif au service des ménages). Elle propose un accompagnement gratuit, financé par des dons : c’est un service non marchand.',caption:'Nassim a reçu une aide pour comprendre son exercice.'},
 {id:'impression',person:'Lou',need:'Lou veut imprimer un dossier déjà rédigé. Chez un imprimeur, la prestation coûte 0,20 € par page : elle paie pour faire imprimer son fichier.',agent:'entreprise',nature:'marchand',reaction:'Lou paie l’imprimeur et récupère son dossier.',why:'L’imprimeur est une entreprise privée non financière. Le paiement rémunère la prestation d’impression : c’est un service marchand, même si Lou repart avec des feuilles.',caption:'Lou récupère son dossier imprimé.'}
];
const category={
 agent:{label:'Quel agent fournit le bien ou le service ?',choices:[['menage','Ménage'],['entreprise','Entreprise (privée) non financière'],['entreprise-financiere','Entreprise financière'],['administration','Administration publique'],['association','ISBLSM (association)'],['reste-du-monde','Reste du monde']]},
 nature:{label:'Quelle est la nature de l’offre ?',choices:[['bien','Un bien marchand'],['marchand','Un service marchand'],['non-marchand','Un service non marchand']]}
};
const mapItems=[['sortie','Sortie scolaire'],['foyer','Foyer des élèves'],['besoins','À chacun son besoin']];
const coords=[[1,35,30,52],[35,33,31,44],[68,28,31,49]];
const m005='atlas/m005/c01-v532-';
const art={
 map:'atlas/m004/c01-v53-carte.webp',intro:'atlas/m004/c01-v53-introduction-personnage.webp',
 sortie:Object.fromEntries(sortie.map(o=>[o.id,{base:'atlas/m004/c01-v53-sortie-'+o.id+'.webp?v=m004-c1',result:m005+'sortie-'+o.id+'-consequence.webp'}])),
 foyer:{
  base:'atlas/m004/c01-v53-foyer-base.webp',
  layers:Object.fromEntries([
   ['rangement','rangement',10],['canape','canape',11],['aquarium','aquarium',12],
   ['bureau-ordinateur','bureau-ordinateur',13],['billard','billard',20],['babyfoot','baby-foot',21],['jeux','jeux',22]
  ].map(([id,file,z])=>[id,[m005+'foyer-'+file+'.webp',z]]))
 },
 // Les nouvelles paires de scènes Atlas doivent être fournies ensemble :
 // ordinateur, aide-devoirs, impression → {base, result, alt, resultAlt}.
 besoins:{}
};
function getArt(){
 const incoming=window.EVFAB532_ART||{};
 const assets=Object.fromEntries(sortie.map(o=>{
  const entry=incoming.sortie?.[o.id];
  return [o.id,typeof entry==='string'?{...art.sortie[o.id],result:entry}:{...art.sortie[o.id],...entry}];
 }));
 return {...art,...incoming,sortie:assets};
}
function getFoyerArt(){
 const incoming=window.EVFAB532_ART?.foyer||{};
 const base=incoming.base||art.foyer.base;
 // Un nouveau fond doit être livré avec ses calques alignés ; ne pas superposer des cadres d’un autre plan.
 const layers={...(base===art.foyer.base?art.foyer.layers:{})};
 for(const [key,value] of Object.entries(incoming.layers||{})){
  const id=key==='baby-foot'?'babyfoot':key;
  if(foyer.some(x=>x.id===id)&&Array.isArray(value)&&typeof value[0]==='string'&&value[0]&&Number.isFinite(Number(value[1])))layers[id]=[value[0],Number(value[1])];
 }
 return {base,layers};
}
const elArt=(src,attr='',alt='')=>src?'<img '+attr+' loading="eager" src="'+esc(src)+'" alt="'+esc(alt)+'">':'';
const needArt=entry=>entry&&typeof entry.base==='string'&&entry.base.length>0&&typeof entry.result==='string'&&entry.result.length>0&&entry.base!==entry.result?entry:null;
const noArt=msg=>'<p class="f532-pending">'+esc(msg)+'</p>';
const euro=n=>new Intl.NumberFormat('fr-FR').format(n)+' €';
const rating=(name,n,type='star')=>{
 const svg=type==='book'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h6a3 3 0 0 1 3 2 3 3 0 0 1 3-2h6v15h-6a4 4 0 0 0-3 1 4 4 0 0 0-3-1H3z"/><path d="M12 7v12" fill="none" stroke="white"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.5 7 .9-5.1 5 .9 7-5.8-3.5L6 21.4l1-7-5.1-5 7.1-.9z"/></svg>';
 return '<div class="f532-rating"><span>'+name+' : <strong>'+n+' / 5</strong></span><span class="f532-icons '+type+'" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<i'+(i<n?' class="on"':'')+'>'+svg+'</i>').join('')+'</span></div>';
};
function presenceOfOld(state){
 const rounds=state.simulation?.c01?.rounds;
 const p52=!!rounds&&typeof rounds==='object'&&Object.values(rounds).some(r=>r&&(r.before||r.after||(typeof r.draft==='string'&&r.draft.trim())||(Array.isArray(r.selected)&&r.selected.length)));
 const missions=state.fabriqueV53?.missions;
 const p53=!!missions&&typeof missions==='object'&&Object.values(missions).some(r=>r&&(r.confirmed||(Array.isArray(r.selected)&&r.selected.length)));
 const p532=Object.values(state.fabriqueV532?.missions||{}).some(r=>r&&(r.confirmed||(Array.isArray(r.selected)&&r.selected.length)||Object.values(r.answers||{}).some(a=>a&&Object.values(a).some(Boolean))));
 return [p52?'V5.2':null,p53?'V5.3 ou V5.3.1':null,p532?'V5.3.2 publiée':null].filter(Boolean).join(' et ');
}
function mount(host,{state,save=()=>{}}){
 const graphics=getArt();
 const prior=presenceOfOld(state), note=prior?'<p class="f53-caution" data-f53-legacy><strong>Ancienne Fabrique ('+prior+') :</strong> les plans et brouillons enregistrés restent sur cet appareil, mais ils ne sont plus affichés ni repris dans les nouvelles missions.</p>':'';
 let active=state.fabriquePost532?.scenario;
 if(!mapItems.some(([id])=>id===active))active=null;
 function rec(){return state.fabriquePost532??={scenario:null,missions:{}};}
 function mission(){return state.fabriquePost532?.missions?.[active]||{};}
 function edit(){const r=rec();r.missions??={};return r.missions[active]??={};}
 function choiceIDs(){const v=mission().selected;return Array.isArray(v)?v:[];}
 function map(focus=false){
  host.innerHTML='<section class="f53 f532"><header class="f53-head f53-welcome">'+elArt(graphics.intro)+'<span>ATELIER DE DÉCISION · CHAPITRE 01</span><h1>La Fabrique des choix</h1><p>Explore le lycée. Choisis une mission, observe les effets de tes décisions et ajuste tes choix.</p></header>'+note+'<nav class="f53-campus" aria-label="Missions du lycée"><div class="f53-map"><img src="'+esc(graphics.map)+'" alt="Cour du lycée, avec trois zones de mission.">'+mapItems.map(([id,label],i)=>{const [x,y,w,h]=coords[i];return '<button style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--h:'+h+'%" data-f53-mission="'+id+'" type="button" aria-label="'+label+'"><span><b>'+(i+1)+'</b><i>'+label+'</i></span></button>';}).join('')+'</div><ol aria-hidden="true">'+mapItems.map(([,label],i)=>'<li><b>'+(i+1)+'</b> '+label+'</li>').join('')+'</ol></nav></section>';
  if(focus)host.querySelector('[data-f53-mission]')?.focus();
 }
 function top(theme,title,intro){return '<header class="f53-head"><button type="button" data-f53-map>← Carte du lycée</button><span>'+theme+'</span><h1 tabindex="-1">'+title+'</h1><p>'+intro+'</p></header>';}
 function body(title,theme,intro,content,focus){
  host.innerHTML='<section class="f53 f532">'+top(theme,title,intro)+'<div class="f53-body">'+note+content+'</div></section>';
  if(focus)host.querySelector('h1')?.focus();
 }
 const controls='<div class="f53-actions"><button type="button" data-f53-confirm></button><button type="button" data-f53-map>Choisir une autre mission</button></div><div class="f53-feedback" hidden tabindex="-1"></div>';
 const panel='<aside class="f53-observe" tabindex="-1"><h2>Les effets de ton choix</h2><figure data-f53-stage></figure><div data-f53-metrics></div><p data-f53-status role="status" aria-live="polite"></p></aside>';
 function budgetScreen(focus){
  const outing=active==='sortie', data=outing?sortie:foyer, selected=choiceIDs();
  const option=o=>'<label class="f53-option"><input type="'+(outing?'radio':'checkbox')+'" name="f53-option" value="'+o.id+'" '+(selected.includes(o.id)?'checked':'')+'><span><strong>'+o.label+'</strong><small>'+euro(o.cost)+(outing?' / élève':'')+'</small><span>'+(outing?o.offer:o.effect)+'</span>'+(outing?rating('Satisfaction des élèves',o.eleves)+rating('Intérêt pédagogique',o.ped,'book'):'')+'</span></label>';
  const options=outing?data.map(option).join(''):foyerGroups.map((label,i)=>'<section class="f53-foyer-group" aria-labelledby="f53-foyer-group-'+i+'"><h3 id="f53-foyer-group-'+i+'">'+label+'</h3>'+data.filter(o=>o.group===i).map(option).join('')+'</section>').join('');
  const head=outing?'Ta classe a reçu quatre projets de sortie proposés par des élèves. Ton objectif : satisfaire le plus de groupes possible (élèves, parents, enseignants et direction), sans dépasser 30 € par élève. Les quatre projets respectent le plafond.':'Tu représentes les élèves au conseil de la vie lycéenne (CVL). Choisis comment équiper et décorer le foyer. Les élèves veulent un lieu convivial ; la direction souhaite un espace qui facilite le travail et laisse, si possible, une réserve pour d’autres besoins.';
  const criteria=outing?'<p class="f53-caution">Données fictives. Les étoiles et les livres donnent des repères avant de choisir. Pour décider si l’objectif est atteint, observe ensuite la réaction des quatre groupes.</p>':'<p class="f53-caution">Données fictives. Réussir : respecter les '+euro(budget)+' et obtenir au moins 4 étoiles sur 5 des deux côtés.</p><details class="f532-method"><summary>Comment les étoiles sont-elles calculées ?</summary><p>Sans aménagement : 0 étoile. Avec un aménagement, chaque groupe part à 1 étoile, avec un maximum de 5.</p><ul><li><strong>Élèves :</strong> seul le meilleur choix de chaque famille compte : loisirs (billard +4, baby-foot +3, jeux +2), confort (canapé +2, aquarium ou fauteuils +1), décoration (une étoile dès qu’au moins un décor est choisi).</li><li><strong>Direction :</strong> +1 par équipement de travail et +2 si tu conserves au moins '+euro(reserve)+' en réserve.</li></ul><p>Les deux indices ne s’additionnent pas.</p></details>';
  body(outing?'Sortie scolaire':'Foyer des élèves',outing?'Choisir pour la classe':'Aménager avec le CVL',head,criteria+'<div class="f53-grid"><fieldset><legend>'+(outing?'Choisis un projet':'Compose ton aménagement')+'</legend>'+options+'<button class="f53-show-scene" type="button" data-f53-show-scene>Voir la scène et les indicateurs ↑</button></fieldset>'+panel+'</div>'+controls,focus);
  budgetUpdate();
 }
 function budgetUpdate(){
  const outing=active==='sortie', ids=choiceIDs();
  const stage=host.querySelector('[data-f53-stage]'), metrics=host.querySelector('[data-f53-metrics]'), status=host.querySelector('[data-f53-status]'), confirm=host.querySelector('[data-f53-confirm]'), feedback=host.querySelector('.f53-feedback');
  let valid=false, report='';
  if(outing){
   const o=sortie.find(x=>ids.includes(x.id));
   valid=!!o;confirm.textContent='Valider la sortie';
   const a=o&&graphics.sortie?.[o.id], confirmed=!!mission().confirmed, src=confirmed?(a?.result||a?.base):a?.base;
   const pending=confirmed&&!a?.result;
   stage.innerHTML=o?'<div class="f53-out">'+(src?elArt(src,'data-f53-out="'+o.id+'"'):noArt('Scène de la sortie en attente du lot graphique Atlas M005.'))+'<strong>'+o.label+'</strong></div><figcaption>'+(pending?'Visuel du projet. Scène de la sortie réalisée en attente du lot graphique Atlas M005. ': '')+o.offer+'</figcaption>':'<p class="f53-stage-start">Choisis un projet pour l’observer.</p>';
   metrics.innerHTML=o?'<p class="f532-budget"><strong>'+euro(o.cost)+' / élève</strong> · plafond 30 €</p>'+rating('Satisfaction des élèves',o.eleves)+rating('Intérêt pédagogique',o.ped,'book'):'';
   status.textContent=o?(o.cost===30?'Plafond atteint exactement. La sortie est réalisable.':'Sortie réalisable. Il reste '+euro(30-o.cost)+' sous le plafond, par élève.'):'';
   if(o)report='<h2>Les réactions à la sortie</h2><p>La sortie a lieu : le coût par élève respecte le plafond de 30 €.</p><dl class="f532-reactions">'+actors.map((a,i)=>'<div><dt>'+a+'</dt><dd>'+o.reactions[i]+'</dd></div>').join('')+'</dl><p class="f532-outing-verdict" data-f532-verdict data-ok="'+o.success+'"><strong>Verdict : '+(o.success?'objectif atteint':'objectif non atteint')+'.</strong> '+(o.satisfied===1?'Un groupe sur 4 est satisfait.':o.satisfied+' groupes sur 4 sont satisfaits.')+'</p><p><strong>Ce à quoi tu renonces :</strong> '+o.regret+'</p><div class="f53-actions"><button type="button" data-f532-sortie-retry>Réessayer la sortie</button></div>';
  }else{
   const f=calcFoyer(ids),a=getFoyerArt();
   valid=f.valid;confirm.textContent='Valider l’aménagement';
   const layer=x=>a.layers[x.id];const visible=f.items.filter(layer).sort((x,y)=>layer(x)[1]-layer(y)[1]);
   const missing=f.items.filter(x=>!layer(x));
   stage.innerHTML='<div class="f53-room">'+elArt(a.base,'data-f53-base','Plan du foyer des élèves.')+visible.map(x=>elArt(layer(x)[0],'data-f53-layer="'+x.id+'" style="z-index:'+Number(layer(x)[1])+'"')).join('')+'</div>';
   stage.innerHTML+='<figcaption>'+(f.items.length?(f.left<0?'Aperçu hors budget : ':'Équipements sélectionnés : ')+f.items.map(x=>x.label).join(', ')+'.':'Le foyer avant ton aménagement.')+'</figcaption>';
   if(missing.length)stage.innerHTML+=noArt('Non représenté dans cet aperçu : '+missing.map(x=>x.label).join(', ')+'. Le coût et les étoiles tiennent compte de tous tes choix.');
   metrics.innerHTML='<p class="f532-budget"><strong>'+euro(f.cost)+' / '+euro(budget)+'</strong> · '+(f.left>=0?euro(f.left)+' disponibles':euro(-f.left)+' de dépassement')+'</p>'+rating('Satisfaction des élèves',f.student)+rating('Satisfaction de la direction',f.direction);
   status.textContent=f.left<0?'L’aménagement dépasse le budget de '+euro(-f.left)+'.':!f.items.length?'Sélectionne un équipement.':'Le choix respecte le budget. Compare les deux indices avant de valider.';
   const verdict=f.perfect?'Réussite complète : 5/5 pour les deux groupes':f.win?'Objectif atteint : les deux groupes sont satisfaits':'Objectif non atteint : au moins un groupe est sous 4/5';
   const nextStudent=f.student>=4?'Les aménagements choisis répondent à leurs attentes.':'Renforce les loisirs, le confort ou l’ambiance, sans multiplier des achats qui apportent les mêmes étoiles.';
   const nextDirection=f.direction>=4?'Le plan répond à ses attentes.':'Vérifie l’équipement de travail et la réserve restante.';
   report='<h2 data-f53-foyer-verdict="'+(f.perfect?'perfect':f.win?'success':'partial')+'">'+verdict+'</h2><p><strong>Élèves : '+f.student+'/5.</strong> '+nextStudent+'</p><p><strong>Direction : '+f.direction+'/5.</strong> '+nextDirection+'</p><p><strong>Réserve restante : '+euro(f.left)+'.</strong> '+(f.reserveBonus?'Elle garde de la marge pour d’autres besoins.':'Ajouter du matériel maintenant réduit la marge pour la suite.')+'</p><div class="f53-actions"><button type="button" data-f53-retry-foyer>Nouvelle tentative</button></div>';
  }
  confirm.disabled=!valid;feedback.hidden=!valid||!mission().confirmed;feedback.innerHTML=feedback.hidden?'':report;
 }
 function currentNeed(){return needs.find(n=>n.id===mission().case)||needs[0];}
 function needScreen(focus){
  const n=currentNeed(),a=mission().answers?.[n.id]||{};
  const artwork=needArt(graphics.besoins?.[n.id]);
  const options=Object.entries(category).map(([field,m])=>'<label class="f532-select">'+m.label+'<select data-f532-field="'+field+'"><option value="">Choisis une réponse</option>'+m.choices.map(([id,label])=>'<option value="'+id+'" '+(a[field]===id?'selected':'')+'>'+label+'</option>').join('')+'</select></label>').join('');
  const menu='<nav class="f532-tabs" aria-label="Choisir une personne">'+needs.map(x=>'<button type="button" data-f532-case="'+x.id+'" '+(x===n?'aria-current="true"':'')+'>'+x.person+'</button>').join('')+'</nav>';
  body('À chacun son besoin','Besoins, agents, biens et services','Pour chaque situation, identifie l’agent qui fournit le bien ou le service, puis précise la nature de son offre.',menu+'<section class="f532-case"><div><h2>'+n.person+'</h2><p>'+n.need+'</p>'+options+'</div>'+(artwork?'<figure>'+elArt(artwork.base,'data-f532-need-art',artwork.alt||'Situation de départ : '+n.person+'.')+'</figure>':'<aside>'+noArt('Illustrations de ce cas en attente du nouveau lot Atlas. Tu peux résoudre le cas à partir du texte.')+'</aside>')+'</section>'+controls,focus);
  needUpdate();
 }
 function needUpdate(){
  const n=currentNeed(),a=mission().answers?.[n.id]||{}, ks=Object.keys(category), ready=ks.every(k=>category[k].choices.some(([id])=>id===a[k]));
  const b=host.querySelector('[data-f53-confirm]'), f=host.querySelector('.f53-feedback');
  b.disabled=!ready;b.textContent='Vérifier mes réponses';f.hidden=!ready||!a.checked;
  if(f.hidden){f.innerHTML='';return;}
  const ok=ks.filter(k=>a[k]===n[k]).length;
  f.innerHTML='<h2>'+ok+' / '+ks.length+' réponses justes</h2><p><strong>Ce qui se passe :</strong> '+n.reaction+'</p><p>'+n.why+'</p><ul>'+ks.map(k=>'<li>'+(a[k]===n[k]?'✓ Exact : ':'À revoir : ')+category[k].choices.find(([id])=>id===n[k])[1]+'.</li>').join('')+'</ul>';
  const artwork=needArt(graphics.besoins?.[n.id]);
  if(artwork)f.innerHTML+='<figure class="f532-result-example">'+elArt(artwork.result,'class="f532-result-art" data-f532-need-result',artwork.resultAlt||n.caption)+'<figcaption>'+n.caption+'</figcaption></figure>';
 }
 function draw(focus=false){if(active==='besoins')needScreen(focus);else if(active)budgetScreen(focus);else map(focus);}
 host.addEventListener('change',ev=>{
  if(active==='besoins'&&ev.target.matches('[data-f532-field]')){
   const field=ev.target.dataset.f532Field;if(!Object.hasOwn(category,field))return;
   const r=edit(),n=currentNeed();r.answers??={};const a=r.answers[n.id]??={};a[field]=ev.target.value;a.checked=false;save();needUpdate();
  }else if(active&&ev.target.matches('input[name="f53-option"]')){
   const r=edit();r.selected=[...host.querySelectorAll('input[name="f53-option"]:checked')].map(e=>e.value);r.confirmed=false;save();budgetUpdate();
  }
 });
 host.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.f53Mission&&mapItems.some(([id])=>id===b.dataset.f53Mission)){active=rec().scenario=b.dataset.f53Mission;save();draw(true);}
  else if(active==='besoins'&&b.dataset.f532Case&&needs.some(n=>n.id===b.dataset.f532Case)){edit().case=b.dataset.f532Case;save();needScreen();host.querySelector('[data-f532-case="'+b.dataset.f532Case+'"]')?.focus();}
  else if(b.hasAttribute('data-f53-show-scene')){const p=host.querySelector('.f53-observe');p.focus({preventScroll:true});p.scrollIntoView({block:'start'});}
  else if(b.hasAttribute('data-f53-map')){active=rec().scenario=null;save();map(true);}
  else if(active==='foyer'&&b.hasAttribute('data-f53-retry-foyer')){
   const r=edit();r.selected=[];r.confirmed=false;save();budgetScreen(true);
  }
  else if(active==='sortie'&&b.hasAttribute('data-f532-sortie-retry')){
   const r=edit();r.selected=[];r.confirmed=false;save();budgetScreen();host.querySelector('input[name="f53-option"]')?.focus();
  }
  else if(b.hasAttribute('data-f53-confirm')&&!b.disabled){
   if(active==='besoins'){edit().answers[currentNeed().id].checked=true;save();needUpdate();}
   else {edit().confirmed=true;save();budgetUpdate();}
   host.querySelector('.f53-feedback')?.focus();
  }
 });
 draw();
}
window.EVFAB53={mount,data:{sortie,foyer,besoins:needs},calcFoyer,presenceOfOld};
})();
