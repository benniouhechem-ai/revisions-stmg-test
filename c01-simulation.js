(() => {
'use strict';
const scenarios=[
 {title:'Une journée pour accueillir',brief:'Le lycée prépare une matinée portes ouvertes. Compose un accueil qui répond à ta priorité.', limits:[75,85,5],shock:[55,85,5],news:'La participation du foyer baisse de 20 €. Le budget passe à 55 €.',options:[['Plan imprimé',20,25,1,'Les familles peuvent se repérer seules.'],['Visite accompagnée',35,50,2,'Un petit groupe reçoit des explications en direct.'],['Coin questions',25,20,2,'Les visiteurs peuvent poser des questions précises.'],['Démonstration en classe',40,45,3,'On voit les élèves travailler sur une activité.']]},
 {title:'Un kiosque pour la semaine culturelle',brief:'Ton équipe dispose d’un seul emplacement. Compose un kiosque utile à ses visiteurs.',limits:[125,100,6],shock:[125,70,6],news:'Le montage commence avec 30 minutes de retard. Il reste 70 minutes.',options:[['Exposition photo',35,30,3,'Les visiteurs parcourent un récit en images.'],['Atelier affiche',55,40,3,'Un petit groupe peut produire une affiche.'],['Coin écoute',45,30,2,'On peut écouter des extraits au casque.'],['Rencontre courte',25,45,2,'Le public peut interroger un intervenant.'],['Fiches à emporter',40,20,1,'La découverte peut continuer après la visite.']]},
 {title:'Réaménager la salle commune',brief:'Tu représentes les usagers d’une petite salle commune. Tu ne peux pas tout installer : choisis quel usage faciliter en priorité.',limits:[190,110,7],shock:[190,110,5],news:'Un accès doit rester libre. L’espace utilisable passe à 5 m².',options:[['Table de travail',75,35,3,'Quatre personnes peuvent travailler ensemble.'],['Deux fauteuils',60,25,3,'Deux personnes peuvent lire ou se reposer.'],['Rangement mural',50,45,1,'Le matériel est rangé et accessible.'],['Point d’information',30,20,1,'Les usagers trouvent les activités proposées.'],['Espace discussion',85,40,4,'Un groupe peut discuter sans déplacer les meubles.']]}
];
const atlas={"assets":[{"file":"c01-fabrique-lycee.png","width":1672,"height":941,"alpha":false,"alt":"Cour d’un lycée moderne, hall d’accueil à gauche, kiosque culturel au centre, foyer vitré à droite."},{"file":"c01-salle-commune-fond.png","width":1672,"height":941,"alpha":false,"alt":"Salle commune vide, parquet, mur clair et grandes baies vitrées à gauche."},{"file":"c01-salle-table.png","width":1536,"height":1024,"alpha":true,"alt":"Table de travail en bois avec quatre chaises bleu marine."},{"file":"c01-salle-fauteuils.png","width":1535,"height":1025,"alpha":true,"alt":"Deux fauteuils de repos, bleu pétrole et ocre."},{"file":"c01-salle-rangement.png","width":2172,"height":724,"alpha":true,"alt":"Rangement mural en bois avec trois compartiments."},{"file":"c01-salle-etat-initial.png","width":1672,"height":941,"alpha":false,"alt":"Salle commune avec table de travail et deux fauteuils, sans rangement mural."},{"file":"c01-salle-etat-adapte.png","width":1672,"height":941,"alpha":false,"alt":"Même salle avec table de travail et rangement mural, sans fauteuils."},{"file":"c01-portes-ouvertes-fond.png","alt":"Hall vitré du lycée, vide, baigné de lumière et ouvert sur la cour."},{"file":"c01-kiosque-fond.png","alt":"Kiosque en bois vide sous un préau vitré, dans la cour du lycée."}],"hotspots":[{"id":"portes-ouvertes","label":"Portes ouvertes","x":0.02,"y":0.37,"w":0.31,"h":0.48},{"id":"kiosque-culturel","label":"Kiosque culturel","x":0.42,"y":0.45,"w":0.24,"h":0.34},{"id":"salle-commune","label":"Salle commune","x":0.67,"y":0.28,"w":0.32,"h":0.49}],"placements":[{"id":"table","label":"Table de travail","file":"c01-salle-table.png","x":0.26,"y":0.44,"w":0.39,"h":0.461977,"anchor":"top-left","z":2,"budget":75,"time":35,"space":3},{"id":"fauteuils","label":"Deux fauteuils","file":"c01-salle-fauteuils.png","x":0.65,"y":0.49,"w":0.32,"h":0.379675,"anchor":"top-left","z":2,"budget":60,"time":25,"space":3},{"id":"rangement","label":"Rangement mural","file":"c01-salle-rangement.png","x":0.58,"y":0.29,"w":0.34,"h":0.201374,"anchor":"top-left","z":1,"budget":50,"time":45,"space":1}],"states":[{"id":"initial","selection":["table","fauteuils"],"budget":135,"time":60,"space":6},{"id":"adapte","selection":["table","rangement"],"budget":125,"time":80,"space":4}]};
const labels=['Budget','Temps','Espace'], units=['€','min','m²'];
const notes=['Dépenses du plan','Minutes de préparation','Surface mobilisée'];
const stems=['Portes ouvertes','Kiosque culturel','Salle commune'];
const resources=['M4 6h15v12H4z M14 10h8v4h-8z','M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18m0 4v5l3 2','M4 4h16v16H4zm0 5h4m-4 5h4m1-10v4m5-4v4'];
const icon=i=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+resources[i]+'"/></svg>';

const fmt=(n,i)=>n+' '+units[i];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mount(root,{state={},save=()=>{}}={}){
 const h=state.simulation??=(Object.create(null)); const model=h.c01??={index:0,rounds:{}};
 model.rounds??={};
 let index=Number.isInteger(model.index)&&scenarios[model.index]?model.index:0;
 const round=()=>model.rounds[index]??={selected:[],shock:false,draft:'',before:null};
 let s=scenarios[index],r=round();
 root.innerHTML=`<section class="fab" aria-label="La Fabrique des choix">
 <header class="fab-hero"><div class="fab-hero-copy"><p class="fab-kicker">ÉDUVISION · ATELIER DE DÉCISION</p><h2>La Fabrique des choix</h2><p>Tu ne peux pas tout faire. Construis un plan, teste un imprévu et compare les deux décisions.</p></div></header>
 <nav aria-label="Choisir une situation sur la carte du lycée" class="fab-campus">
   <p class="fab-map-caption"><strong>Explore le lycée</strong><span>Choisis un lieu sur la carte pour démarrer ou reprendre une mission.</span></p>
   <div class="fab-map"></div>
   <ol class="fab-map-key" aria-hidden="true">${stems.map((name,i)=>`<li><b>${i+1}</b> ${esc(name)}</li>`).join('')}</ol>
 </nav>
 <div class="fab-body">
 <div class="fab-intro"><p class="fab-kicker" data-stage></p><h3 data-title tabindex="-1"></h3><p data-brief></p></div>
 <ol class="fab-steps" aria-label="Étapes de l’atelier"><li data-step="1"><span>1</span> Construire</li><li data-step="2"><span>2</span> Faire face à l’imprévu</li><li data-step="3"><span>3</span> Comparer</li></ol>
 <p data-change class="fab-change" hidden></p>
 <figure class="fab-scene"><div class="fab-room"></div><figcaption></figcaption></figure>
 <div class="fab-work">
   <fieldset><legend>Actions à ta disposition</legend><p class="fab-explain">Coche une ou plusieurs actions, puis vérifie leurs effets.</p><div class="fab-options" data-options></div></fieldset>
   <div class="fab-controls"><h4>Les ressources de ton plan</h4><div class="fab-meters" data-meters></div></div>
 </div>
 <div class="fab-feedback" role="status" aria-live="polite"></div>
 <div class="fab-reflect"><div class="fab-section-no" aria-hidden="true">✎</div><div class="fab-reflect-copy"><label for="fab-reason">Écris la raison de ton choix</label><p data-guide></p><textarea id="fab-reason" rows="3" maxlength="850" aria-describedby="fab-guide"></textarea><p class="fab-saved" role="status"></p><div class="fab-actions"><button type="button" class="fab-primary" data-keep>Enregistrer mon plan</button><button type="button" data-shock>Tester un changement</button><button type="button" data-reset>Recommencer cette situation</button></div></div></div>
 <section class="fab-comparison" data-comparison hidden><h4>Deux décisions à comparer</h4><p data-baseline></p><div class="fab-twoplans" data-plans></div></section>
 <details class="fab-atlas-reference" hidden><summary>Voir deux aménagements illustrés</summary><p>Exemples comparés sous les contraintes de départ : 190 € · 110 min · 7 m². Ce ne sont ni les plans de ta mission ni les étapes de l’imprévu.</p><div class="fab-atlas-examples"></div></details>
 <details data-help><summary>Repères pour me relire</summary><ul><li>Mon plan respecte le budget, le temps et l’espace.</li><li>J’indique quelle priorité mon plan sert et une conséquence concrète.</li><li>Je relève une action écartée, sans dire que c’est forcément un mauvais choix.</li><li>Après l’imprévu, j’explique pourquoi j’ai modifié ou conservé mon plan.</li></ul></details>
 </div></section>`;
 const ui=root.querySelector('.fab'),get=x=>ui.querySelector(x);
 get('[data-guide]').id='fab-guide';
 const box=get('textarea'), announce=get('.fab-saved');
 function persist(){save();}
 function totals(sel){return [0,1,2].map(j=>sel.reduce((sum,k)=>sum+s.options[k][j+1],0));}
 function limits(){return r.shock?s.shock:s.limits;}
 function selected(){return Array.isArray(r.selected)?[...new Set(r.selected.filter(k=>Number.isInteger(k)&&s.options[k]))]:[];}
 const validSel=arr=>Array.isArray(arr)?[...new Set(arr.filter(i=>Number.isInteger(i)&&s.options[i]))].sort((a,b)=>a-b):[];
 const image=(file,alt,attrs='')=>`<img src="atlas/${file.replace(/\.png$/,'.webp')}" alt="${esc(alt)}" ${attrs}>`;
 const altFor=file=>atlas.assets.find(a=>a.file===file)?.alt||'';
 const dims=q=>['x','y','w','h'].map(k=>`--${k}:${q[k]*100}%`).join(';');
 const backgrounds=['c01-portes-ouvertes-fond.png','c01-kiosque-fond.png','c01-salle-commune-fond.png'];
 function sceneMarkup(sel,live=false){
  const bg=backgrounds[index];
  return image(bg,altFor(bg),'class="fab-backdrop"')+(index===2?atlas.placements.map((o,i)=>sel.includes(i)?image(o.file,altFor(o.file),`data-${live?'atlas':'example'}-object="${o.id}" class="fab-sprite" style="${dims(o)};--z:${o.z}"`):'').join(''):'');
 }
 const scene=get('.fab-room'), caption=get('.fab-scene figcaption');
 let sceneKey='';
 function drawScene(sel){
   const key=index+':'+(index===2?sel.join(','):'');
   if(sceneKey===key)return;
   sceneKey=key;scene.innerHTML=sceneMarkup(sel,true);
   const labelsHere=sel.filter(i=>i<3).map(i=>s.options[i][0]);
   caption.textContent=index===2
    ?(labelsHere.length?'Dans la salle : '+labelsHere.join(', ')+'. ':'Aucun équipement illustré sélectionné. ')+(sel.some(i=>i>=3)?'Certaines actions n’ont pas de calque ; leurs effets restent indiqués dans le plan.':'Coche ou décoche un équipement pour modifier la salle.')
    :'Décor de la mission. Les effets des choix sont expliqués dans le plan ci-dessous.';
 }
 const map=get('.fab-map');
 map.innerHTML=image('c01-fabrique-lycee.png',altFor('c01-fabrique-lycee.png'),'class="fab-backdrop"')+
 atlas.hotspots.map((z,i)=>`<button type="button" class="fab-hotspot" data-scenario="${i}" aria-label="${esc(z.label)}" style="${dims(z)}"><span class="fab-pin"><b aria-hidden="true">${i+1}</b><span>${esc(z.label)}</span></span></button>`).join('');
 get('.fab-atlas-examples').innerHTML=atlas.states.map(s=>{const file=`c01-salle-etat-${s.id}.png`;return `<figure>${image(file,altFor(file),'loading="lazy"')}<figcaption><strong>${s.selection.map(id=>atlas.placements.find(o=>o.id===id).label).map(esc).join(' + ')}</strong><br>${s.budget} € · ${s.time} min · ${s.space} m²</figcaption></figure>`}).join('');
 const matching=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
 function snapshot(phase,sel,limit,motive,kind){
   const used=totals(sel);
   return `<article><p class="fab-snapshot-flag">${esc(kind)}</p><h5>${esc(phase)}</h5>
     ${index===2?`<div class="fab-compare-scene">${sceneMarkup(sel)}</div>`: ''}
     ${sel.length?`<ul class="fab-plan-actions">${sel.map(x=>`<li><strong>${esc(s.options[x][0])}</strong> : ${esc(s.options[x][4])}</li>`).join('')}</ul>`:'<p>Aucune action sélectionnée.</p>'}
     <dl aria-label="Utilisation des ressources">${labels.map((n,i)=>`<div><dt>${n}</dt><dd>${fmt(used[i],i)} / ${fmt(limit[i],i)}</dd></div>`).join('')}</dl>
     <p class="fab-quote"><strong>Ma justification</strong><br>${motive?esc(motive):'Pas encore renseignée.'}</p>
   </article>`;
 }
 function draw(){
  const sel=selected(),t=totals(sel),cap=limits(), exceeded=t.flatMap((v,i)=>v>cap[i]?[i]:[]);
  const iOver=exceeded[0]??-1, active=r.after?3:r.shock?2:1;
  get('[data-stage]').textContent='MISSION '+String(index+1).padStart(2,'0')+' / '+String(scenarios.length).padStart(2,'0');
  ui.querySelectorAll('[data-step]').forEach(x=>{const a=Number(x.dataset.step);if(a===active)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');x.classList.toggle('fab-step-past',a<active)});
  get('[data-change]').hidden=!r.shock;get('[data-change]').innerHTML=r.shock?'<strong>Imprévu</strong><span>'+esc(s.news)+'</span>':'';
  get('[data-guide]').textContent=r.shock?'Quelle contrainte a changé ? Indique ce que tu conserves ou modifies, et pourquoi.':'Quel besoin passes-tu en priorité ? Explique un avantage de ton plan et indique ce que tu laisses de côté.';
  get('[data-meters]').innerHTML=labels.map((n,i)=>`<div class="fab-meter ${t[i]>cap[i]?'fab-over':''}"><strong>${icon(i)} ${n}</strong><span class="fab-meter-value">${fmt(t[i],i)} <small>sur ${fmt(cap[i],i)}</small></span><meter min="0" max="${cap[i]}" value="${Math.min(cap[i],t[i])}" aria-label="${n} utilisé"></meter><small class="fab-diff">${t[i]>cap[i]?'Dépassement : '+fmt(t[i]-cap[i],i):'Reste : '+fmt(cap[i]-t[i],i)} <span>· ${notes[i]}</span></small></div>`).join('');
  const chosen=sel.map(i=>s.options[i][4]);const omitted=s.options.filter((_,i)=>!sel.includes(i)).map(o=>o[0]);
  const feedback=get('.fab-feedback');
  feedback.dataset.state=iOver>=0?'over':sel.length?'fit':'empty';
  feedback.innerHTML=iOver>=0?'<strong>Plan non réalisable.</strong> Limites dépassées : '+exceeded.map(i=>labels[i].toLowerCase()+' (+'+fmt(t[i]-cap[i],i)+')').join(', ')+'. Décoche une action ou teste une autre combinaison.':!sel.length?'<strong>À toi de composer.</strong> Quand tu coches une action, son usage et son effet s’ajoutent au plan.':`<strong>Plan réalisable.</strong> ${chosen.map(esc).join(' ')}<br><strong>Actions écartées :</strong> ${esc(omitted.join(' · ')||'aucune')}.`;
  get('[data-keep]').textContent=r.shock?'Enregistrer ma décision après l’imprévu':'Enregistrer mon plan';
  get('[data-keep]').disabled=iOver>=0||!sel.length;
  // L’imprévu s’applique au plan confirmé, pas à une sélection de travail éventuellement modifiée.
  get('[data-shock]').hidden=!r.before||r.shock;
  drawScene(sel);
  comparePlans(sel,cap);
 }
 function comparePlans(sel=selected(),cap=limits()){
  const compare=get('[data-comparison]');compare.hidden=!(r.shock&&r.before);
  if(!compare.hidden){
   const initial=validSel(r.before.selected), used=totals(initial);
   const failures=used.flatMap((v,i)=>v>cap[i]?[labels[i].toLowerCase()+' (+'+fmt(v-cap[i],i)+')']:[]);
   const same=matching(initial,validSel(sel));
   const storedAfter=r.after;
   const storedSel=validSel(storedAfter?.selected);
   const afterSaved=Boolean(storedAfter&&matching(storedSel,validSel(sel))&&r.draft.trim()===storedAfter.justification);
   get('[data-baseline]').textContent=failures.length?'Le plan initial ne tient plus après l’imprévu : dépassement : '+failures.join(' et ')+'.':same?'Le plan initial tient encore dans les nouvelles limites. Le conserver est possible si ta priorité le justifie.':'Le plan initial restait réalisable. Indique pourquoi tu préfères maintenant une autre combinaison.';
   get('[data-plans]').innerHTML=snapshot('Avant l’imprévu',initial,s.limits,r.before.justification,'01 · Plan enregistré')+snapshot('Après l’imprévu',sel,cap,r.draft,afterSaved?'02 · Plan enregistré':'02 · Brouillon en cours')+(storedAfter&&!afterSaved?`<details class="fab-archive"><summary>Voir ma dernière décision enregistrée après l’imprévu</summary>${snapshot('Dernier plan enregistré',storedSel,cap,storedAfter.justification,'Historique de cette situation')}</details>`:'');
  }
 }
 function render(){
  s=scenarios[index];r=round();r.selected=selected();
  map.querySelectorAll('[data-scenario]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  get('.fab-atlas-reference').hidden=index!==2;
  get('[data-title]').textContent=s.title;get('[data-brief]').textContent=s.brief;box.value=r.draft||'';
  announce.textContent='';
  get('[data-options]').innerHTML=s.options.map(([name,b,t,e,result],i)=>`<label class="fab-option"><input type="checkbox" value="${i}" ${r.selected.includes(i)?'checked':''}><span><strong>${esc(name)}</strong><small>${b} € · ${t} min · ${e} m²</small><span class="fab-effect">${esc(result)}</span></span></label>`).join('');
  draw();
 }
 ui.addEventListener('change',ev=>{
  if(!ev.target.matches('.fab-option input'))return;
  r.selected=[...get('[data-options]').querySelectorAll('input:checked')].map(x=>Number(x.value));announce.textContent='';draw();persist();
 });
 box.addEventListener('input',()=>{r.draft=box.value;announce.textContent='';if(r.shock)comparePlans();persist();});
 ui.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-scenario')){index=Number(b.dataset.scenario);model.index=index;render();get('[data-title]').focus();persist();return;}
  if(b.hasAttribute('data-reset')){if(!window.confirm('Effacer les deux plans et le brouillon de cette situation ?'))return;delete model.rounds[index];render();get('[data-title]').focus();persist();return;}
  if(b.hasAttribute('data-keep')){
   if(!box.value.trim()){announce.textContent='Écris ta justification avant d’enregistrer le plan.';box.focus();return;}
   if(!r.shock)r.before={selected:[...selected()],justification:box.value.trim()};
   else r.after={selected:[...selected()],justification:box.value.trim()};
   announce.textContent='Plan et justification enregistrés. Utilise les repères pour te relire : ta réponse n’est pas notée automatiquement.';
  }else if(b.hasAttribute('data-shock')){
   r.shock=true;r.selected=[...r.before.selected];r.draft='';render();get('[data-title]').focus();
  }
  draw();persist();
 });
 render();
}
window.EV5Simulation=Object.freeze({mount});
})();
