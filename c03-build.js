(() => {
 'use strict';
 const names={h:'Ménages',e:'Entreprises',b:'Banques',a:'Administrations publiques',r:'Reste du monde'};
 const nature={r:'Flux réel',m:'Flux monétaire'};
 const f=(from,to,type,label,why)=>({from,to,type,label,why});
 const missions=[
  {title:'Le travail de Léa',desc:'Un magasin recrute Léa. Elle travaille pour le magasin et reçoit un salaire mensuel de 1 600 €. Trace les deux flux.',flows:[
   f('h','e','r','Travail de Léa','La salariée, qui fait partie des ménages, fournit son travail au magasin.'),
   f('e','h','m','Salaire de 1 600 €','Le magasin verse le salaire à Léa.')]},
  {title:'Un vélo réparé, un impôt payé',desc:'Léa paie 45 € à un atelier pour réparer ses freins. Ce mois-ci, elle règle aussi un impôt à l’administration. Trace les trois flux.',flows:[
   f('e','h','r','Réparation du vélo','L’atelier réalise la prestation pour Léa : ce n’est pas un transfert d’argent.'),
   f('h','e','m','Paiement de 45 €','La cliente paie l’atelier pour la réparation.'),
   f('h','a','m','Paiement de l’impôt','Léa verse l’impôt à l’administration sans recevoir de prestation individuelle en contrepartie directe.')]},
  {title:'Équiper un atelier',desc:'Une banque verse à l’atelier un crédit de 4 000 €. L’atelier achète un banc de réparation à un fournisseur non résident et lui verse 3 000 €. Le fournisseur livre le banc. Trace les trois flux.',flows:[
   f('b','e','m','Fonds du crédit de 4 000 €','La banque verse les fonds à l’atelier. Un remboursement serait un autre mouvement en sens inverse.'),
   f('e','r','m','Règlement du banc de 3 000 €','L’atelier règle le fournisseur non résident.'),
   f('r','e','r','Livraison du banc importé','Le banc de réparation arrive du reste du monde vers l’atelier.')]},
  {title:'Un service public à vélo',desc:'Une mairie commande dix vélos à un atelier français, qui achète ses pièces à un fournisseur non résident et le paie. L’atelier livre les vélos ; la mairie lui règle la commande et ouvre un service de prêt gratuit aux habitants. Trace les cinq flux, sans inventer de paiement des habitants.',flows:[
   f('r','e','r','Livraison des pièces importées','Le fournisseur non résident livre les pièces à l’atelier français.'),
   f('e','r','m','Paiement des pièces','L’atelier règle son fournisseur non résident.'),
   f('e','a','r','Livraison des dix vélos','L’atelier livre le bien acheté à la mairie.'),
   f('a','e','m','Règlement des dix vélos','La mairie paie l’atelier, en sens inverse du flux de vélos.'),
   f('a','h','r','Prêt gratuit de vélos','L’administration rend un service aux ménages ; aucun paiement direct n’est prévu.')]}
 ];
 const scrub=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 const same=(a,b)=>a.from===b.from&&a.to===b.to&&a.type===b.type&&a.label===b.label;
 function evaluate(list,need){
  const messages=[];
  for(const [i,flow] of list.entries()){
   const right=need.find(x=>x.label===flow.label);
   if(!right){messages.push({i,explain:'Cet intitulé ne correspond pas à un échange demandé dans cette mission. Relis la situation.'});continue;}
   if(!same(flow,right)){
    const missing=[];
    if(flow.from!==right.from)missing.push('le départ est « '+names[right.from]+' »');
    if(flow.to!==right.to)missing.push('l’arrivée est « '+names[right.to]+' »');
    if(flow.type!==right.type)missing.push('il s’agit d’un '+nature[right.type].toLowerCase());
    messages.push({i,explain:'Pour « '+right.label+' », '+missing.join(', ')+'. '+right.why});
   }
  }
  return {correct:!messages.length&&list.length===need.length,missing:need.length-list.length,messages};
 }
 function mount(panel,options={}){
  const draw=options.draw||options.drawMap||options.setMap||(()=>{});
  let step=0, flows=[], feedback=null, draft={from:'',to:'',type:'',label:''},serial=0;
  let explained='';
  const get=()=>missions[step];
  const optionsFor=(values,selected)=>values.map(([k,label])=>`<option value="${scrub(k)}" ${selected===k?'selected':''}>${scrub(label)}</option>`).join('');
  const reset=()=>{flows=[];feedback=null;draft={from:'',to:'',type:'',label:''};explained='';};
  const paint=(animate=false,animateIndices)=>{
   const model={flows,highlights:[...new Set(flows.flatMap(x=>[x.from,x.to]))],animate:animate,animateKey:animate?++serial:null,animateIndices,onSelect:animate?undefined:onAgent};
   draw(model);
  };
  function onAgent(key){
   if(feedback?.correct||!names[key])return;
   const field=!draft.from?'from':'to';
   draft[field]=key;
   panel.querySelector('[name="'+field+'"]').value=key;
   panel.querySelector('[data-build-notice]').textContent=(field==='from'?'Départ : ':'Arrivée : ')+names[key]+'.';
  }
  function render(){
    const m=get(), finished=!!feedback?.correct;
    const labelList=[...new Set([...m.flows.map(x=>x.label),'Rémunération de l’épargne'])].sort((a,b)=>a.localeCompare(b,'fr'));
    panel.innerHTML=`<article class="c03build"><label class="c03build-missions">Choisir une mission<select data-build-step>${missions.map((a,i)=>`<option value="${i}" ${i===step?'selected':''}>${i+1}. ${a.title}</option>`).join('')}</select></label>
    <p class="c03build-kicker">MISSION ${step+1} / 4 · ${m.flows.length} FLUX À CONSTRUIRE</p><h2>${m.title}</h2><p>${m.desc}</p>
    <form class="c03build-form" ${finished?'hidden':''}>
    ${[['from','1. Point de départ',Object.entries(names)],['to','2. Destination',Object.entries(names)],['type','3. Nature du flux',Object.entries(nature)],['label','4. Intitulé du flux',labelList.map(x=>[x,x])]].map(([k,t,values])=>`<label>${t}<select name="${k}" required><option value="">Choisir…</option>${optionsFor(values,draft[k])}</select></label>`).join('')}
    <button class="c03build-main" type="submit">Tracer la flèche</button></form>
    <p role="status" data-build-notice class="c03build-notice">${scrub(explained)}</p>
    ${flows.length?`<button type="button" data-build-map>Voir mes flèches sur la carte</button><ol aria-label="Flèches tracées" class="c03build-list">${flows.map((x,i)=>`<li><strong class="c03build-${x.type}">${nature[x.type]} · ${scrub(x.label)}</strong><span>${names[x.from]} → ${names[x.to]}</span>${!finished?`<button type="button" data-build-verify="${i}" aria-label="Vérifier le flux : ${scrub(x.label)}">Vérifier ce flux</button><button type="button" data-build-remove="${i}" aria-label="Retirer le flux : ${scrub(x.label)}">Retirer</button>`:''}</li>`).join('')}</ol>`:''}
    ${feedback?`<div class="c03build-feedback ${finished?'is-correct':''}" role="status"><strong>${finished?'Circuit correct !':'Circuit à compléter ou à corriger.'}</strong>${feedback.missing>0?`<p>Il reste ${feedback.missing} flux à tracer.</p>`:''}${feedback.messages.map(x=>`<p>${scrub(x.explain)}</p>`).join('')}${finished?m.flows.map(x=>`<p>${scrub(x.why)}</p>`).join(''):feedback.messages.length?'<p>Retire la flèche incorrecte avant de la retracer.</p>':''}</div>`:''}
    <div class="c03build-actions"><button type="button" data-build-check class="c03build-main" ${finished||!flows.length?'hidden':''}>Valider le circuit</button>${finished?'<button type="button" data-build-replay class="c03build-main">Rejouer mon circuit</button>':''}<button type="button" data-build-reset>Recommencer</button>${finished&&step<3?'<button type="button" data-build-next>Mission suivante →</button>':''}</div></article>`;
    panel.querySelector('[data-build-step]').onchange=e=>{step=Number(e.target.value);reset();render();paint();panel.querySelector('[data-build-step]').focus();};
    const form=panel.querySelector('form');
    form.onchange=e=>{draft[e.target.name]=e.target.value;};
    form.onsubmit=e=>{
     e.preventDefault();const p=Object.fromEntries(new FormData(form));
     if(p.to===p.from) explained='Choisis deux agents différents : un flux va d’un agent vers un autre.';
     else if(flows.length===m.flows.length) explained='Toutes les flèches sont tracées. Valide ou retire une flèche pour la corriger.';
     else if(flows.some(x=>x.label===p.label)) explained='Cet intitulé est déjà utilisé. Si le premier tracé était incorrect, retire-le avant de le remplacer.';
     else {flows.push({...p,why:''});feedback=null;draft={from:'',to:'',type:'',label:''};explained='Flèche tracée : '+names[p.from]+' vers '+names[p.to]+'.';render();paint();panel.querySelector(flows.length===m.flows.length?'[data-build-check]':'[name=from]').focus();return;}
     panel.querySelector('[data-build-notice]').textContent=explained;
    };
    panel.querySelectorAll('[data-build-verify]').forEach(btn=>btn.onclick=()=>{
      const i=+btn.dataset.buildVerify,x=flows[i],expected=m.flows.find(f=>f.label===x.label);
      const result=evaluate([x],m.flows);
      if(result.messages.length){explained=result.messages[0].explain;panel.querySelector('[data-build-notice]').textContent=explained;paint();return;}
      if(!expected)return;
      flows[i]={...x,why:expected.why};
      explained='Flux correct : '+expected.why;
      panel.querySelector('[data-build-notice]').textContent=explained;
      paint(true,[i]);options.showMap?.();
    });
    panel.querySelectorAll('[data-build-remove]').forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.buildRemove;draft=flows[i];flows.splice(i,1);feedback=null;explained='Flèche retirée. Tu peux modifier ses quatre propriétés puis la tracer à nouveau.';render();paint();panel.querySelector('[name=from]').focus();});
    panel.querySelector('[data-build-check]').onclick=()=>{feedback=evaluate(flows,m.flows);explained='';
      if(flows.length===m.flows.length) options.onBilan?.();
      if(feedback.correct){flows=m.flows.map(x=>({...x}));options.onComplete?.({activityId:'city-build-'+(step+1),status:'verified',kind:'city-build',completed:true,correct:flows.length,total:m.flows.length});}render();paint(feedback.correct);const msg=panel.querySelector('.c03build-feedback');msg.setAttribute('tabindex','-1');msg.focus({preventScroll:true});if(feedback.correct)options.showMap?.();};
    panel.querySelector('[data-build-map]')?.addEventListener('click',()=>options.showMap?.());
    panel.querySelector('[data-build-replay]')?.addEventListener('click',()=>{paint(true);options.showMap?.();});
    panel.querySelector('[data-build-reset]').onclick=()=>{reset();render();paint();panel.querySelector('[name=from]').focus();};
    panel.querySelector('[data-build-next]')?.addEventListener('click',()=>{step++;reset();render();paint();panel.querySelector('[data-build-step]').focus();});
  }
  render();paint();return ()=>{};
 }
 window.C03Build=window.C03CityBuild={mount,missions,evaluate};
})();
