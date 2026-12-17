(() => {
'use strict';
const scenarios=[
 {title:'Une journée pour accueillir',brief:'Le lycée prépare une matinée portes ouvertes. Composez un accueil qui répond à votre priorité.', limits:[75,85,5],shock:[55,85,5],news:'La participation du foyer baisse de 20 €. Le budget passe à 55 €.',options:[['Plan imprimé',20,25,1,'Les familles peuvent se repérer seules.'],['Visite accompagnée',35,50,2,'Un petit groupe reçoit des explications en direct.'],['Coin questions',25,20,2,'Les visiteurs peuvent poser des questions précises.'],['Démonstration en classe',40,45,3,'On voit les élèves travailler sur une activité.']]},
 {title:'Un kiosque pour la semaine culturelle',brief:'Votre équipe dispose d’un seul emplacement. Composez un kiosque qui rende la semaine culturelle utile à vos visiteurs.',limits:[125,100,6],shock:[125,70,6],news:'Le montage commence avec 30 minutes de retard. Il reste 70 minutes.',options:[['Exposition photo',35,30,3,'Les visiteurs parcourent un récit en images.'],['Atelier affiche',55,40,3,'Un petit groupe peut produire une affiche.'],['Coin écoute',45,30,2,'On peut écouter des extraits au casque.'],['Rencontre courte',25,45,2,'Le public peut interroger un intervenant.'],['Fiches à emporter',40,20,1,'La découverte peut continuer après la visite.']]},
 {title:'Réaménager la salle commune',brief:'Vous représentez les usagers d’une petite salle commune. Vous ne pouvez pas tout installer ; choisissez quelle utilisation faciliter en priorité.',limits:[190,110,7],shock:[190,110,5],news:'Un accès doit rester libre. L’espace utilisable passe à 5 m².',options:[['Table de travail',75,35,3,'Quatre personnes peuvent travailler ensemble.'],['Deux fauteuils',60,25,3,'Deux personnes peuvent lire ou se reposer.'],['Rangement mural',50,45,1,'Le matériel est rangé et accessible.'],['Point d’information',30,20,1,'Les usagers trouvent les activités proposées.'],['Espace discussion',85,40,4,'Un groupe peut discuter sans déplacer les meubles.']]}
];
const labels=['Budget','Temps','Espace'], units=['€','min','m²'];
const fmt=(n,i)=>n+' '+units[i];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mount(root,{state={},save=()=>{}}={}){
 const h=state.simulation??=(Object.create(null)); const model=h.c01??={index:0,rounds:{}};
 model.rounds??={};
 let index=Number.isInteger(model.index)&&scenarios[model.index]?model.index:0;
 const round=()=>model.rounds[index]??={selected:[],shock:false,draft:'',before:null};
 let s=scenarios[index],r=round();
 root.innerHTML=`<section class="fab" aria-label="La Fabrique des choix"><header><p class="fab-kicker">ÉCONOMIE · PREMIÈRE STMG</p><h2>La Fabrique des choix</h2><p>Choisissez sous contraintes, observez les conséquences et expliquez votre arbitrage. Plusieurs plans peuvent convenir.</p></header><nav aria-label="Situations" class="fab-tabs"></nav><div class="fab-body"><h3 data-title tabindex="-1"></h3><p data-brief></p><p data-change class="fab-change" hidden></p><div class="fab-meters" data-meters></div><fieldset><legend>Votre plan</legend><div class="fab-options" data-options></div></fieldset><div class="fab-feedback" role="status" aria-live="polite"></div><div class="fab-reflect"><label for="fab-reason">Justifiez votre choix en deux phrases.</label><p data-guide>Quel besoin est prioritaire ? Que laissez-vous de côté et sous quelle contrainte ?</p><textarea id="fab-reason" rows="3" maxlength="850" aria-describedby="fab-guide"></textarea><p class="fab-saved" role="status"></p><div class="fab-actions"><button type="button" data-keep>Enregistrer mon plan</button><button type="button" data-shock>Tester un changement</button><button type="button" data-reset>Recommencer cette situation</button></div><p data-baseline></p><details data-help><summary>Repères pour me relire</summary><ul><li>Mon plan respecte budget, temps et espace.</li><li>Je nomme le besoin que mon plan sert et une conséquence concrète.</li><li>J’identifie une action non retenue sans dire que c’est forcément un mauvais choix.</li><li>Après le changement, je dis pourquoi j’ai modifié ou conservé mon plan.</li></ul></details></div></div></section>`;
 const ui=root.querySelector('.fab'),get=x=>ui.querySelector(x);
 get('[data-guide]').id='fab-guide';
 const box=get('textarea'), announce=get('.fab-saved');
 function persist(){save();}
 function totals(sel){return [0,1,2].map(j=>sel.reduce((sum,k)=>sum+s.options[k][j+1],0));}
 function limits(){return r.shock?s.shock:s.limits;}
 function selected(){return Array.isArray(r.selected)?[...new Set(r.selected.filter(k=>Number.isInteger(k)&&s.options[k]))]:[];}
 function draw(){
  const sel=selected(),t=totals(sel),cap=limits(), iOver=t.findIndex((v,i)=>v>cap[i]);
  get('[data-change]').hidden=!r.shock;get('[data-change]').textContent=r.shock?s.news:'';
  get('[data-meters]').innerHTML=labels.map((n,i)=>`<div class="fab-meter ${t[i]>cap[i]?'fab-over':''}"><strong>${n}</strong><span>${fmt(t[i],i)} utilisés sur ${fmt(cap[i],i)}</span><meter min="0" max="${cap[i]}" value="${Math.min(cap[i],t[i])}" aria-label="${n} utilisé"></meter><small>${t[i]>cap[i]?'Dépassement : '+fmt(t[i]-cap[i],i):'Reste : '+fmt(cap[i]-t[i],i)}</small></div>`).join('');
  const chosen=sel.map(i=>s.options[i][4]);const omitted=s.options.filter((_,i)=>!sel.includes(i)).map(o=>o[0]);
  get('.fab-feedback').innerHTML=iOver>=0?'<strong>Plan non réalisable.</strong> Ajustez les actions indiquées pour respecter toutes les limites.':!sel.length?'Sélectionnez une ou plusieurs actions pour observer leurs effets.':`<strong>Plan réalisable.</strong> ${chosen.map(esc).join(' ')}<br><strong>Non retenu :</strong> ${esc(omitted.join(' · ')||'aucune action')}.`;
  get('[data-keep]').disabled=iOver>=0||!sel.length;get('[data-shock]').hidden=!r.before||r.shock||iOver>=0;
  let bas='';
  if(r.shock&&r.before){
   const initial=(r.before.selected||[]).filter(i=>s.options[i]); const used=totals(initial);const changed=cap.findIndex((v,i)=>v!==s.limits[i]);
   const allowed=used.every((v,i)=>v<=cap[i]);const same=JSON.stringify(initial)===JSON.stringify(sel);
   bas=`Plan initial : ${initial.map(i=>s.options[i][0]).join(' · ')}. ${allowed?'Il est encore réalisable. Vous pouvez le conserver si votre priorité reste la même.':'Il ne respecte plus la limite de '+labels[changed].toLowerCase()+'.'} ${same?'Votre sélection est encore identique.':'Votre sélection a changé.'}`;
  }
  get('[data-baseline]').textContent=bas;
 }
 function render(){
  s=scenarios[index];r=round();r.selected=selected();
  get('.fab-tabs').innerHTML=scenarios.map((_,i)=>`<button type="button" data-scenario="${i}" aria-pressed="${i===index}">Situation ${i+1}</button>`).join('');
  get('[data-title]').textContent=s.title;get('[data-brief]').textContent=s.brief;box.value=r.draft||'';
  announce.textContent='';
  get('[data-options]').innerHTML=s.options.map(([name,b,t,e,result],i)=>`<label class="fab-option"><input type="checkbox" value="${i}" ${r.selected.includes(i)?'checked':''}><span><strong>${esc(name)}</strong><small>${b} € · ${t} min · ${e} m²</small><span class="fab-effect">${esc(result)}</span></span></label>`).join('');
  draw();
 }
 ui.addEventListener('change',ev=>{
  if(!ev.target.matches('.fab-option input'))return;
  r.selected=[...get('[data-options]').querySelectorAll('input:checked')].map(x=>Number(x.value));announce.textContent='';draw();persist();
 });
 box.addEventListener('input',()=>{r.draft=box.value;announce.textContent='';persist();});
 ui.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-scenario')){index=Number(b.dataset.scenario);model.index=index;render();get('[data-title]').focus();persist();return;}
  if(b.hasAttribute('data-reset')){delete model.rounds[index];render();get('[data-title]').focus();persist();return;}
  if(b.hasAttribute('data-keep')){
   if(!box.value.trim()){announce.textContent='Écrivez votre justification avant d’enregistrer le plan.';box.focus();return;}
   if(!r.shock)r.before={selected:[...selected()],justification:box.value.trim()};
   else r.after={selected:[...selected()],justification:box.value.trim()};
   announce.textContent='Plan et justification enregistrés. Comparez votre réponse aux repères ; elle n’est pas notée automatiquement.';
  }else if(b.hasAttribute('data-shock')){
   r.shock=true;r.selected=[...r.before.selected];r.draft='';render();get('[data-title]').focus();
  }
  draw();persist();
 });
 render();
}
window.EV5Simulation=Object.freeze({mount});
})();
