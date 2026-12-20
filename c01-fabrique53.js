(() => {
'use strict';
const data={
 sortie:{name:'Sortie scolaire',theme:'La participation des familles',intro:'Le conseil des délégués doit choisir une sortie pour toute la classe. Compare les projets complets : transport et activités sont déjà inclus. Le lycée fixe une participation maximale de 30 € par élève dans cette simulation.', caps:[30], units:['€ / élève'],limits:['Participation des familles'], traits:['Satisfaction des élèves','Intérêt pédagogique'],
 options:[
 ['patrimoine-local','Patrimoine de proximité',12,3,5,'Trajet en tram, visite des archives et enquête sur des documents anciens.','Une sortie accessible et riche en sources ; moins de nouveauté pour certains élèves.','🏛'],
 ['centre-sciences','Centre de sciences',24,4,5,'Car, visite interactive et atelier d’expérimentation en groupe.','Des manipulations et une découverte nouvelle ; 12 € de plus que l’option de proximité.','⚗'],
 ['spectacle-debat','Spectacle suivi d’un débat',27,5,3,'Car, spectacle puis débat avec les artistes.','La proposition réalisable la plus attendue ; le lien avec les objectifs du cours est plus indirect.','🎭'],
 ['parc-loisirs','Parc de loisirs',34,5,2,'Car et accès aux attractions ; observation rapide de l’organisation du site.','Une sortie très attendue, mais la participation excède la limite de 4 € par élève.','🎡']
 ]},
 foyer:{name:'Foyer des élèves',theme:'Aménager avec le CVL',intro:'Tu représentes les élèves au conseil de la vie lycéenne (CVL). Choisis comment équiper et décorer le foyer. La direction veut un espace facile à ranger et à faire vivre ; les élèves souhaitent surtout un lieu convivial.',caps:[360],units:['€'],limits:['Budget'],traits:['Satisfaction des élèves','Satisfaction de la direction'],
 options:[
 ['assises-modulaires','Assises modulaires',200,3,1,'Pour se détendre et discuter.','Tu privilégies le repos et les échanges informels.','▰'],
 ['jeux-cooperatifs','Jeux coopératifs',80,2,0,'Pour jouer ensemble aux pauses.','Tu favorises les activités collectives ; il faut organiser le rangement.','✣'],
 ['rangement-ferme','Rangement fermé',100,1,3,'Pour protéger et ranger le matériel.','Tu facilites l’entretien, sans créer de nouvelle activité.','▤'],
 ['decor-mural','Décoration murale',60,1,1,'Pour personnaliser le foyer.','Tu rends le foyer plus accueillant.','▧'],
 ['panneau-usage','Panneau d’usage',40,0,2,'Pour afficher les consignes et les créneaux.','Tu améliores l’organisation, sans ajouter de mobilier de détente.','▣']
 ]},
 travail:{name:'Espace de travail et d’accompagnement',theme:'Organiser l’aide aux élèves',intro:'Le lycée ouvre une salle après les cours. Il dispose de 180 €, de deux heures de tutorat et de huit places au total. Six élèves demandent une place pour travailler en autonomie et quatre souhaitent être accompagnés (en entraide guidée ou en tutorat). Avec seulement huit places, à quel besoin donnes-tu la priorité ?',caps:[180,2,8],units:['€','h','places'],limits:['Budget','Tutorat','Places'],traits:[],
 options:[
 ['ilot-calme','Îlot calme',110,0,4,'Quatre places pour travailler seul, sans accompagnement.','Tu protèges le calme pour quatre élèves.','▥'],
 ['table-entraide','Table d’entraide',90,1,4,'Quatre places, une heure de tutorat pour lancer le travail à plusieurs.','Quatre élèves peuvent s’entraider, avec un appui au démarrage.','▦'],
 ['permanence-tutorat','Permanence de tutorat',55,2,4,'Quatre places accompagnées ; les deux heures de tutorat y sont consacrées.','Quatre élèves disposent d’un suivi continu, mais il ne reste plus d’heure pour un autre groupe.','◎'],
 ['kit-autonomie','Kit d’autonomie',35,0,2,'Deux places avec des fiches de méthode, sans tutorat.','Deux élèves peuvent appliquer une méthode sans mobiliser de tuteur.','▣']
 ]}
};
const mapLabels={sortie:'Sortie scolaire',foyer:'Foyer des élèves',travail:'Espace de travail'};
const order=["sortie", "foyer", "travail"], coords=[[1, 35, 30, 52], [35, 33, 31, 44], [68, 28, 31, 49]];
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const chosen=(m,ids)=>m.options.filter(o=>ids.includes(o[0]));
// Demandes fictives de deux groupes distincts. Ces indicateurs ne sont pas des contraintes supplémentaires.
const workNeeds=[{label:'Travail en autonomie',demand:6},{label:'Travail avec accompagnement',demand:4}];
const workNeedIndex={'ilot-calme':0,'table-entraide':1,'permanence-tutorat':1,'kit-autonomie':0};
const places=n=>n+' place'+(n>1?'s':'');
const qty=(n,u)=>u==='places'?places(n):n+' '+u;
const points=n=>n+' point'+(n>1?'s':'');
const score=n=>(n>0?'+':'')+points(n);
function hasLegacyPlan(state){
 const rounds=state.simulation?.c01?.rounds;
 return !!rounds&&typeof rounds==='object'&&Object.values(rounds).some(r=>r&&(
  r.before||r.after||(typeof r.draft==='string'&&r.draft.trim())||(Array.isArray(r.selected)&&r.selected.length)));
}
function impact(id,ids) {
 const m=data[id], list=chosen(m,ids);
 const sums=[2,3,4].map(i=>list.reduce((s,o)=>s+o[i],0));
 const needs=id==='travail'?workNeeds.map((need,i)=>{
  const offered=list.reduce((n,o)=>n+(workNeedIndex[o[0]]===i?o[4]:0),0);
  const covered=Math.min(offered,need.demand);
  return {...need,offered,covered,unmet:need.demand-covered};
 }):[];
 return {list,sums,needs,over:m.caps.flatMap((v,i)=>sums[i]>v?[i]:[]),valid:list.length>0&&m.caps.every((v,i)=>sums[i]<=v)};
}
const artwork={"foyer": {"base": ["atlas/m004/c01-v53-foyer-base.webp", 0], "assises-modulaires": ["atlas/m004/c01-v53-foyer-assises-modulaires.webp", 30], "jeux-cooperatifs": ["atlas/m004/c01-v53-foyer-jeux-cooperatifs.webp", 40], "rangement-ferme": ["atlas/m004/c01-v53-foyer-rangement-ferme.webp", 20], "panneau-usage": ["atlas/m004/c01-v53-foyer-panneau-usage.webp?v=m004-c1", 15], "decor-mural": ["atlas/m004/c01-v53-foyer-decor-mural.webp", 10]}, "travail": {"base": ["atlas/m004/c01-v53-travail-base.webp", 0], "ilot-calme": ["atlas/m004/c01-v53-travail-ilot-calme.webp", 20], "table-entraide": ["atlas/m004/c01-v53-travail-table-entraide.webp", 25], "permanence-tutorat": ["atlas/m004/c01-v53-travail-permanence-tutorat.webp", 15], "kit-autonomie": ["atlas/m004/c01-v53-travail-kit-autonomie.webp", 35]}, "sortie": {"centre-sciences": ["atlas/m004/c01-v53-sortie-centre-sciences.webp?v=m004-c1", 0], "parc-loisirs": ["atlas/m004/c01-v53-sortie-parc-loisirs.webp?v=m004-c1", 0], "spectacle-debat": ["atlas/m004/c01-v53-sortie-spectacle-debat.webp?v=m004-c1", 0], "patrimoine-local": ["atlas/m004/c01-v53-sortie-patrimoine-local.webp?v=m004-c1", 0]}};
function mount(host,{state,save=()=>{}}){
 const legacyNote=hasLegacyPlan(state)?'<p class="f53-caution" data-f53-legacy><strong>Ancienne Fabrique (V5.2) :</strong> les plans et brouillons enregistrés restent sur cet appareil, mais ils ne sont plus affichés ni repris dans les nouvelles missions.</p>':'';
 const rec=state.fabriqueV53??={scenario:null,missions:{}};
 rec.missions??={};
 let active=Object.hasOwn(data,rec.scenario||'')?rec.scenario:null;
 function mission(){return rec.missions[active]??={selected:[],confirmed:false}}
 function ids(){const arr=mission().selected;return Array.isArray(arr)?data[active].options.filter(o=>arr.includes(o[0])).map(o=>o[0]).slice(0,active==='sortie'?1:undefined):[];}
 function map(focus=false){
  host.innerHTML=`<section class="f53"><header class="f53-head f53-welcome"><img src="atlas/m004/c01-v53-introduction-personnage.webp" alt="" width="1199" height="1312"><span>ATELIER DE DÉCISION · CHAPITRE 01</span><h1>La Fabrique des choix</h1><p>Explore le lycée. Choisis une mission, observe les effets de tes décisions et ajuste ton choix.</p></header>${legacyNote}<nav class="f53-campus" aria-label="Missions du lycée"><div class="f53-map"><img src="atlas/m004/c01-v53-carte.webp" alt="Cour du lycée : départ en car à gauche, foyer au centre et espace de travail à droite.">${order.map((key,i)=>{const [x,y,w,h]=coords[i];return `<button style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%" type="button" aria-label="${data[key].name}" data-f53-mission="${key}"><span><b>${i+1}</b><i>${data[key].name}</i></span></button>`}).join('')}</div><ol aria-hidden="true">${order.map((k,i)=>`<li><b>${i+1}</b> ${mapLabels[k]}</li>`).join('')}</ol></nav></section>`;
  if(focus)host.querySelector('[data-f53-mission]')?.focus();
 }
 function screen(focus=false){
  const m=data[active],sel=ids();
  host.innerHTML=`<section class="f53"><header class="f53-head"><button type="button" data-f53-map>← Carte du lycée</button><span>${m.theme}</span><h1 tabindex="-1">${m.name}</h1><p>${m.intro}</p></header><div class="f53-body">
  ${legacyNote}
  <p class="f53-caution">Données de simulation fictives.${m.traits.length?' Les indices illustrent des préférences : ce ne sont ni des sondages ni des notes.':' Les demandes sont celles de deux groupes distincts. Une place ouverte couvre au plus une demande du groupe concerné.'}</p>
  <div class="f53-grid"><fieldset><legend>${active==='sortie'?'Choisis une proposition complète':'Compose ton aménagement'}</legend>${m.options.map(o=>`<label class="f53-option"><input type="${active==='sortie'?'radio':'checkbox'}" name="f53-option" value="${o[0]}" ${sel.includes(o[0])?'checked':''}><span><strong>${o[1]}</strong><small>${active==='sortie'?`${o[2]} € · Satisfaction des élèves : ${o[3]}/5 · Intérêt pédagogique : ${o[4]}/5`:active==='foyer'?`${o[2]} € · ${score(o[3])} de satisfaction pour les élèves · ${score(o[4])} de satisfaction pour la direction`:`${o[2]} € · ${o[3]} h · ${places(o[4])} ${workNeedIndex[o[0]]===0?'en autonomie':'avec accompagnement'}`}</small><span>${o[5]}</span></span></label>`).join('')}<button class="f53-show-scene" type="button" data-f53-show-scene>Voir la scène et les limites ↑</button></fieldset>
  <aside class="f53-observe" tabindex="-1"><h2>Les effets de ton choix</h2><figure data-f53-stage></figure><div data-f53-metrics></div><p data-f53-status role="status" aria-live="polite"></p></aside></div>
  <div class="f53-actions"><button type="button" data-f53-confirm>Valider mon choix</button><button type="button" data-f53-map>Choisir une autre mission</button></div><div class="f53-feedback" hidden tabindex="-1"></div></div></section>`;
  update();
  if(focus)host.querySelector('h1')?.focus();
 }
 function update(){
  const m=data[active],r=mission(),selected=ids(),{list,sums,needs,over,valid}=impact(active,selected),stage=host.querySelector('[data-f53-stage]');
  if(active==='sortie'){
    const o=list[0];
    stage.innerHTML=!o?'<div class="f53-stage-start">Choisis une sortie pour voir son aperçu.</div>':`<div class="f53-out"><img data-f53-out="${o[0]}" src="${artwork.sortie[o[0]][0]}" width="1600" height="1000" alt=""><strong>${esc(o[1])}</strong></div><figcaption>${o[6]}</figcaption>`;
  } else {
    const art=artwork[active];
    const visible=list.slice().sort((x,y)=>art[x[0]][1]-art[y[0]][1]);
    stage.innerHTML=`<div class="f53-room"><img data-f53-base src="${art.base[0]}" alt="" width="1600" height="1000">${visible.map(o=>`<img data-f53-layer="${o[0]}" src="${art[o[0]][0]}" alt="" width="1600" height="1000" style="z-index:${art[o[0]][1]}">`).join('')}</div><figcaption>${over.length?'Aperçu non réalisable en l’état':'Aperçu de la salle'}${list.length?' · '+list.map(o=>o[1]).join(' · '):' · Aucun équipement sélectionné'}</figcaption>`;
  }
  host.querySelector('[data-f53-metrics]').innerHTML=`<dl>${m.caps.map((cap,i)=>`<div class="${over.includes(i)?'f53-over':''}"><dt>${m.limits[i]}</dt><dd>${sums[i]} / ${qty(cap,m.units[i])}</dd><meter aria-label="${m.limits[i]}" min="0" max="${cap}" value="${Math.min(cap,sums[i])}"></meter></div>`).join('')}${m.traits.map((l,i)=>`<div><dt>${l}</dt><dd>${active==='sortie'?(sums[i+1]+' / 5'):points(sums[i+1])+' (indice fictif)'}</dd></div>`).join('')}${needs.map((n,i)=>`<div data-f53-need="${i}"><dt>${n.label}</dt><dd>${n.covered} / ${n.demand} demandes couvertes</dd><meter aria-label="Demandes couvertes : ${n.label}" min="0" max="${n.demand}" value="${n.covered}"></meter></div>`).join('')}</dl>`;
  host.querySelector('[data-f53-status]').textContent=over.length?'Limite dépassée : '+over.map(i=>m.limits[i].toLowerCase()+' (+'+qty(sums[i]-m.caps[i],m.units[i])+')').join(', ')+'. Ajuste ton choix.':valid?'Choix réalisable. Tu peux encore l’ajuster.':'Sélectionne une proposition.';
  host.querySelector('[data-f53-confirm]').disabled=!valid;
  const f=host.querySelector('.f53-feedback');
  f.hidden=!r.confirmed||!valid;
  if(f.hidden)return;
  const omitted=m.options.filter(o=>!selected.includes(o[0]));
  const remain=m.caps.map((cap,i)=>qty(cap-sums[i],m.units[i])).join(' · ');
  let regret;
  if(active==='sortie'){
   const viable=omitted.filter(o=>o[2]<=m.caps[0]);
   regret=list[0][0]==='patrimoine-local'?'Tu laisses de côté un projet davantage attendu par les élèves, mais tu limites la participation des familles.':list[0][0]==='centre-sciences'?'Tu privilégies la manipulation : tu renonces au prix du patrimoine local et à la popularité du spectacle.':'Tu donnes la priorité à l’adhésion des élèves, au prix d’une participation plus élevée et d’un intérêt pédagogique moins marqué que '+viable.map(o=>o[1].toLowerCase()).join(' ou ')+'.';
  } else if(active==='travail'){
   regret=needs.map(n=>n.label+' : '+n.covered+' sur '+n.demand+' ; '+n.unmet+' demande'+(n.unmet>1?'s':'')+' non couverte'+(n.unmet>1?'s':'')).join('. ')+'. Avec huit places, couvrir les dix demandes n’est pas possible.';
  } else {
   const pair=omitted.map(o=>({o,added:impact(active,[...selected,o[0]])}));const first=pair.find(x=>x.added.over.length)||pair[0];
   regret=first?'En ne retenant pas « '+first.o[1]+' », tu laisses de côté cet usage. '+(first.added.over.length?'L’ajouter ferait dépasser '+first.added.over.map(i=>m.limits[i].toLowerCase()).join(' et ')+'.':'Tu pourrais encore l’ajouter : garder des ressources disponibles est aussi une décision.'):'Tu as retenu les usages proposés.';
  }
  f.innerHTML=`<h2>Ton arbitrage</h2><p>${list.map(o=>o[6]).join(' ')}</p><p><strong>Ce à quoi tu renonces :</strong> ${regret}</p><p><strong>Ressources restantes :</strong> ${remain}. D’autres choix réalisables peuvent servir d’autres priorités.</p>`;
 }
 host.addEventListener('change',ev=>{
   if(!active||!ev.target.matches('input[name="f53-option"]'))return;
   const r=mission();r.selected=[...host.querySelectorAll('input[name="f53-option"]:checked')].map(e=>e.value);r.confirmed=false;save();update();
 });
 host.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.f53Mission&&Object.hasOwn(data,b.dataset.f53Mission)){active=rec.scenario=b.dataset.f53Mission;save();screen(true);}
  else if(b.hasAttribute('data-f53-show-scene')){const panel=host.querySelector('.f53-observe');panel.focus({preventScroll:true});panel.scrollIntoView({block:'start'});}
  else if(b.hasAttribute('data-f53-map')){active=rec.scenario=null;save();map(true);}
  else if(b.hasAttribute('data-f53-confirm')&&active&&impact(active,ids()).valid){mission().confirmed=true;save();update();host.querySelector('.f53-feedback').focus();}
 });
 if(active)screen();else map();
}
window.EVFAB53={mount,data,impact};
})();
