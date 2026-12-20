/* ÉduVision — PROD-002 · chap. 01 · Comprendre / Retenir */
(() => {
 'use strict';
 const ids=['besoins','agents','arbitrages'];
 const oldBySection={besoins:[1,3],agents:[2],arbitrages:[4,5]};
 // Les parcours anciens restent en lecture seule. Un ensemble hérite d'une lecture
 // complète uniquement si tous ses anciens repères avaient été consultés.
 function completedSections(state,{lessons=[],syntheses=[]}={}){
  const done=state.cours53Consulte||{}, seen=state.seen||{}, summaries=state.ev424?.synthesis?.seen||{};
  return [
   ...ids.filter(id=>done[id]===true||oldBySection[id].every(n=>Boolean(lessons[n-1]&&seen[n]))),
   ...(done.retenir===true||(syntheses.length>0&&syntheses.every(s=>Boolean(summaries[s.id])))?['retenir']:[])
  ];
 }
 const fromLegacyLesson=n=>({1:'besoins',2:'agents',3:'besoins',4:'arbitrages',5:'arbitrages'}[Number(n)]||'besoins');
 const iconpaths={
  home:'M2 12 12 3l10 9M5 10v11h14V10M10 21v-6h4v6',
  firme:'M3 21V10l6 3V9l6 4V3h4l2 18ZM7 17h1m4 0h1m4 0h1',
  bank:'m2 8 10-5 10 5zm2 3h16M6 12v5m4-5v5m4-5v5m4-5v5M3 21h18m-15-2h12',
  mairie:'m2 8 10-5 10 5m-18 2h16M5 13v6m4-6v6m6-6v6m4-6v6M2 22h20m-11-8h2m-1-2v7',
  asso:'M2 17c3-2 4-2 6 0l2 2c1 1 4 1 5 0l6-4m-19 6h7l3 1 7-1 3-3M12 14l-4-4a2.8 2.8 0 0 1 4-4 2.8 2.8 0 0 1 4 4z',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c3 2 5 6 5 10s-2 8-5 10c-3-2-5-6-5-10s2-8 5-10z',
  heart:'M12 20 3.8 12.2a4.6 4.6 0 0 1 6.5-6.5L12 7.4l1.7-1.7a4.6 4.6 0 0 1 6.5 6.5z',
  box:'M3 7l9-4 9 4v10l-9 4-9-4zm0 0 9 4 9-4m-9 4v10m-5-16 9 4',
  limit:'M5 3h14m-14 18h14M7 3v4l10 10v4m0-18v4L7 17v4',
  fork:'M3 12h6m0 0c4 0 3-6 7-6h5m-4-4 4 4-4 4m-8 2c4 0 3 6 7 6h5m-4-4 4 4-4 4'
 };
 const icon=(name)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+iconpaths[name]+'"/></svg>';
 const portraits={"home": "atlas/m004/c01-v53-agent-menages.webp", "firme": "atlas/m004/c01-v53-agent-societes-non-financieres.webp", "bank": "atlas/m004/c01-v53-agent-societes-financieres.webp", "mairie": "atlas/m004/c01-v53-agent-administrations-publiques.webp", "asso": "atlas/m004/c01-v53-agent-isblsm.webp", "globe": "atlas/m004/c01-v53-agent-reste-du-monde.webp"};
 const notionArt={"heart": "atlas/m004/c01-v53-notion-besoins.webp", "box": "atlas/m004/c01-v53-notion-biens-services.webp", "limit": "atlas/m004/c01-v53-notion-rarete.webp", "fork": "atlas/m004/c01-v53-notion-arbitrages.webp"};
 const portrait=k=>'<img class="evc01p-portrait" src="'+portraits[k]+'" width="512" height="512" alt="">';
 const thumb=k=>'<img class="evc01p-thumb" src="'+(notionArt[k]||portraits[k])+'" alt="">';
 const agents=[
 ['home','Ménages','Leur fonction principale est de consommer pour satisfaire leurs besoins. Ils peuvent aussi travailler ou épargner.','Une famille achète des fournitures pour la rentrée.'],
 ['firme','Sociétés non financières','Elles produisent principalement des biens ou des services marchands non financiers.','Une société de menuiserie fabrique et vend des tables.'],
 ['bank','Sociétés financières','Elles fournissent principalement des services financiers, par exemple le crédit ou l’assurance.','Une banque accorde un prêt pour financer un équipement.'],
 ['mairie','Administrations publiques','Elles fournissent notamment des services non marchands et redistribuent des revenus.','La commune organise un atelier gratuit à la médiathèque.'],
 ['asso','ISBLSM','Les institutions sans but lucratif au service des ménages fournissent principalement des services non marchands aux ménages.','Une association indépendante propose une aide aux devoirs gratuite, financée par des dons.']
 ];
 const notions=[
 ['heart','Besoin','Ce que l’on cherche à satisfaire. Se déplacer est un besoin ; marcher et prendre le bus sont deux moyens d’y répondre.'],
 ['box','Bien ou service','Un bien est un produit matériel ; un service est une prestation. Le vélo est un bien ; sa réparation est un service.'],
 ['home','Agent économique','Une personne ou une organisation qui participe à la vie économique. On identifie les groupes notamment par leur fonction principale.'],
 ['limit','Rareté','Une ressource est rare si sa quantité ou sa disponibilité ne suffit pas pour tous les usages souhaités, même si elle est gratuite.'],
 ['fork','Arbitrage','Choix entre des usages ou des solutions qu’on ne peut pas tous retenir, compte tenu des ressources et de la priorité.']
 ];
 const intro=[
 ['besoins','Besoins, biens et services','Distinguer ce que l’on cherche à satisfaire et ce que l’on utilise pour y parvenir.'],
 ['agents','Les agents économiques','Identifier les acteurs et expliquer leur rôle principal.'],
 ['arbitrages','Rareté, choix et arbitrages','Vérifier les contraintes, comparer les solutions et expliquer une décision.']
 ];
 const heading=(tag,title,desc)=>'<header class="evc01p-hero"><p class="evc01p-kicker">'+tag+'</p><h1 data-evc01p-focus tabindex="-1">'+title+'</h1><p>'+desc+'</p></header>';
 const scene=(label,title,body)=>'<article class="evc01p-panel"><p class="evc01p-kicker">'+label+'</p><h2>'+title+'</h2>'+body+'</article>';
 const tip=(title,body)=>'<aside class="evc01p-tip"><h3>'+title+'</h3><p>'+body+'</p></aside>';
 const illustration=()=>`<figure class="evc01p-figure">
  <svg viewBox="0 0 730 312" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="evc01p-art-title evc01p-art-desc">
   <title id="evc01p-art-title">Le jardin des choix</title><desc id="evc01p-art-desc">Dans un jardin partagé, une cuve de cent litres se trouve entre les jeunes plants qui demandent soixante litres et les bacs déjà cultivés qui demandent cinquante-cinq litres.</desc>
   <defs>
    <linearGradient id="evc01p-sky" x2="0" y2="1"><stop stop-color="#f8ead8"/><stop offset="1" stop-color="#f8f2e7"/></linearGradient>
    <linearGradient id="evc01p-water" x2="0" y2="1"><stop stop-color="#649eab"/><stop offset="1" stop-color="#287587"/></linearGradient>
    <pattern id="evc01p-dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#785642" opacity=".18"/></pattern>
   </defs>
   <rect width="730" height="312" rx="24" fill="#f3eadc"/><path d="M0 24Q0 0 24 0h682q24 0 24 24v133H0Z" fill="url(#evc01p-sky)"/>
   <circle cx="607" cy="55" r="26" fill="#f4b65f"/>
   <path d="M0 131 85 63l70 69 93-64 75 78 90-52 57 45 69-49 90 55 58-43 43 40v45H0Z" fill="#b9ccba"/>
   <path d="M0 164c92-39 235-15 338-1 100 14 275-30 392-13v38H0Z" fill="#8cae8c"/>
   <path d="M0 177c158-12 293 8 390 4s228-25 340-6v115a22 22 0 0 1-22 22H22a22 22 0 0 1-22-22Z" fill="#e7d4b8"/>
   <path d="M0 177c158-12 293 8 390 4s228-25 340-6v115a22 22 0 0 1-22 22H22a22 22 0 0 1-22-22Z" fill="url(#evc01p-dots)"/>
   <path d="M39 163v-41m24 37v-41m24 37v-41m24 37v-41m24 37v-41m-101 39 106-19m-106 3 106-19M605 139v-34m22 39v-34m22 39v-34m22 39v-34m22 39v-34m-94-1 99 22m-99-9 99 22" fill="none" stroke="#857a5d" stroke-width="2.7"/>
   <ellipse cx="365" cy="251" rx="97" ry="15" fill="#8b6d59" opacity=".20"/><ellipse cx="167" cy="244" rx="96" ry="13" fill="#8b6d59" opacity=".2"/><ellipse cx="572" cy="244" rx="94" ry="13" fill="#8b6d59" opacity=".2"/>
   <path d="m87 203 32-32h120l-24 34z" fill="#714f3e"/><path d="m87 203 128 2 24-34v42l-24 26H93z" fill="#bc7f55"/><path d="m92 207 120 2m-119 9 119 2m-117 9 117 2" stroke="#e5af7e" fill="none" stroke-width="2"/>
   <path d="m477 205 35-33h120l-25 34z" fill="#714f3e"/><path d="m477 205 130 1 25-34v40l-25 27H482z" fill="#b37c55"/><path d="m483 211 122 1m-122 9 122 1m-121 9 121 1" stroke="#e5af7e" fill="none" stroke-width="2"/>
   <g fill="#4a7957" stroke="#275740" stroke-width="2">
    <path d="M135 191q2-24-14-29 1 14 14 16-2-17 13-27 4 19-13 30m29 7q2-26-15-32 1 14 15 18-2-18 13-29 4 19-13 32m34 9q2-23-15-30 2 14 14 17 2-17 16-27 3 18-14 30"/>
    <path d="M528 189q2-32-14-37 1 16 15 21-4-14 5-35 12 11 3 32 6-14 20-16-3 15-24 22m36 13q1-34-18-39 1 16 18 21-3-20 10-36 11 17-3 36 12-10 23-10-4 13-25 15m30 7q1-29-14-32 1 13 13 17-1-17 10-30 7 14-4 33 8-10 18-9-5 11-21 13"/>
   </g>
   <path d="M325 217h81v22l-15 10h-51l-15-10z" fill="#735a46"/>
   <path d="M306 121q59-29 118 0l-10 105q-49 20-97 0z" fill="url(#evc01p-water)" stroke="#235867" stroke-width="3"/><ellipse cx="365" cy="123" rx="58" ry="14" fill="#90b5bd" stroke="#235867" stroke-width="3"/>
   <path d="M323 156q41 13 83 0m-81 24q39 11 79 0m-77 21q37 10 75 0" fill="none" stroke="#bdd5d6" stroke-width="2" opacity=".54"/>
   <path d="M415 200h18v13h9" fill="none" stroke="#364b4b" stroke-width="6" stroke-linecap="round"/>
   <path d="M442 221c7 7 5 12 0 12s-7-5 0-12Z" fill="#377c8d"/>
   <rect x="337" y="156" width="56" height="30" rx="6" fill="#fbf8eb"/><text x="365" y="176" text-anchor="middle" fill="#173745" font-family="system-ui,sans-serif" font-weight="800" font-size="16">100 L</text>
   <path d="M305 172c-64-37-64-47-134-32m255 32c64-37 64-47 134-32m-377-12-13 12 17 5m362-17 13 12-17 5" fill="none" stroke="#296575" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>
   <rect x="78" y="253" width="177" height="32" rx="16" fill="#fff9ee"/><text x="167" y="274" text-anchor="middle" fill="#153d48" font-family="system-ui,sans-serif" font-weight="750" font-size="17">Jeunes plants · 60 L</text>
   <rect x="481" y="253" width="182" height="32" rx="16" fill="#fff9ee"/><text x="571" y="274" text-anchor="middle" fill="#153d48" font-family="system-ui,sans-serif" font-weight="750" font-size="17">Bacs cultivés · 55 L</text>
  </svg>
  <figcaption><strong>Le jardin des choix.</strong> 100 L disponibles pour deux usages qui demandent 115 L au total : il manque 15 L. La cuve est gratuite à l’usage, mais l’eau est rare dans cette situation fictive.</figcaption>
 </figure>`;
 const views={
  besoins:()=>scene('Un objectif, plusieurs moyens','Du besoin à la réponse',
   '<p>Se déplacer, se nourrir ou communiquer sont des besoins. Un produit n’est pas le besoin lui-même : une élève veut arriver en cours. Elle peut marcher, utiliser un vélo ou prendre le bus. Le choix du moyen dépend de sa situation.</p>'+
   '<div class="evc01p-duo"><article><h3>'+icon('box')+' Un bien</h3><p>Un produit matériel. Un vélo sert plusieurs années : c’est un <strong>bien durable</strong>. Un sandwich est consommé rapidement : c’est un <strong>bien non durable</strong>.</p></article><article><h3>'+icon('asso')+' Un service</h3><p>Une prestation. Le mécanicien règle des freins ; la médiathèque prête un livre. Dans les deux cas, on bénéficie d’une action sans acheter l’objet concerné.</p></article></div>')+
   scene('Deux critères complémentaires','Nature et conditions d’accès',
    '<p><strong>Marchand :</strong> le bien ou le service est vendu à un prix économiquement significatif. <strong>Non marchand :</strong> le service est fourni gratuitement ou à un prix non significatif. Une réparation facturée est un service marchand ; l’initiation gratuite de la commune est un service non marchand.</p>'+
    tip('Le bon réflexe','Décris l’opération : acheter une tablette, c’est acquérir un bien durable ; emprunter cette même tablette à la médiathèque, c’est obtenir un service de prêt. Un service gratuit pour l’usager n’est pas sans coût pour l’organisme.')),
  agents:()=>scene('Classer par fonction principale','Cinq groupes dans l’économie résidente',
   '<p>Un agent économique est une personne ou une organisation qui participe à la vie économique. Pour reconnaître un groupe, observe sa <strong>fonction principale</strong>, pas une seule action.</p>'+
   '<ul class="evc01p-agent-list">'+agents.map(([sym,name,fn,ex])=>'<li>'+portrait(sym)+'<div><h3>'+name+'</h3><p>'+fn+'</p><p class="evc01p-example"><strong>Exemple :</strong> '+ex+'</p></div></li>').join('')+'</ul>')+
   scene('Une catégorie à part','Le reste du monde',
   '<div class="evc01p-world">'+portrait('globe')+'<div><p>Du point de vue français, le reste du monde regroupe les <strong>agents non résidents</strong> qui entretiennent des relations économiques avec des résidents. La nationalité n’est pas le critère.</p><p class="evc01p-example"><strong>Exemple :</strong> un fabricant non résident, établi au Portugal, vend du matériel à un lycée français. Il relève du reste du monde ; le lycée reste une administration publique.</p></div></div>'+
   tip('À ne pas confondre','Une commune et une association peuvent offrir gratuitement de l’aide. La première relève des administrations publiques ; l’association indépendante, si elle fournit surtout des services non marchands aux ménages, relève des ISBLSM.')),
  arbitrages:()=>scene('Observer la rareté','Plus d’usages que de ressources',
   '<p>Les agents ne disposent pas de toutes les ressources qu’ils souhaiteraient employer. Le <strong>revenu</strong> (budget), le <strong>temps</strong>, l’<strong>espace</strong> et l’<strong>information</strong> peuvent limiter ce qu’ils peuvent faire.</p>'+illustration())+
   scene('Décider sous contraintes','Comparer les possibilités',
    '<ol class="evc01p-method"><li><strong>Nommer l’objectif.</strong> Dans le jardin, l’équipe veut protéger en priorité les jeunes plants fragiles.</li><li><strong>Vérifier les limites.</strong> Il y a 100 L et l’arrivée d’une autre réserve n’est pas confirmée ; 60 L + 55 L ne tiennent pas dans le stock actuel.</li><li><strong>Comparer, puis décider.</strong> Consacrer 60 L aux jeunes plants laisse 40 L pour les autres bacs. Donner 55 L aux bacs laisserait 45 L aux jeunes plants. Les deux répartitions sont possibles, mais elles ne répondent pas à la même priorité.</li></ol>'+
    tip('Une justification utile','« Je garde 60 L pour les jeunes plants : ils sont prioritaires et il restera 40 L pour les bacs. » Si 15 L supplémentaires arrivent effectivement, les deux usages complets redeviennent possibles.'))
 };
 const navLinks=(items)=>items.map(([id,text])=>'<button type="button" class="evc01p-link" data-evc01p-action="'+id+'">'+text+'</button>').join('');
 const readNext=(id)=>'<div class="evc01p-reading-nav">'+(id==='besoins'?'':navLinks([[ids[ids.indexOf(id)-1],'← Ensemble précédent']]))+navLinks([[id==='arbitrages'?'retenir':ids[ids.indexOf(id)+1],id==='arbitrages'?'Passer à l’essentiel →':'Ensemble suivant →']])+'</div>';
 function mount(host,{kind='comprendre',initial='besoins',completed=[],onVisit=()=>{},onComplete=()=>{},onNavigate=()=>{}}={}){
  if(!host||typeof host.replaceChildren!=='function')return null;
  let section=ids.includes(initial)?initial:'besoins';
  let mode=kind==='retenir'?'retenir':'comprendre';
  let frame;
  const done=new Set(Array.isArray(completed)?completed:[]);
  const progress=()=>({kind:mode,section:mode==='retenir'?null:section,legacyLessons:mode==='retenir'?[]:oldBySection[section].slice(),legacySyntheses:mode==='retenir'?['c01-s01','c01-s02','c01-s03']:[]});
  const completeButton=key=>'<button type="button" class="evc01p-link evc01p-complete" data-evc01p-action="complete" '+(done.has(key)?'disabled':'')+'>'+(done.has(key)?'✓ Lecture terminée':'Marquer comme lu')+'</button>';
  function paint(focus){
   const h=mode==='retenir';
   const index=ids.indexOf(section);
   frame=document.createElement('section');
   frame.className='evc01p '+(h?'evc01p-overview':'evc01p-understand');
   frame.setAttribute('aria-label',h?'Retenir · Chapitre 1':'Comprendre · Chapitre 1');
   frame.innerHTML=h?
    heading('RETENIR · CHAPITRE 01','L’économie, science de la rareté','Cinq notions pour comprendre pourquoi les agents doivent choisir.')+
    '<div class="evc01p-summary">'+illustration()+'<section aria-label="Les cinq notions" class="evc01p-lexicon"><h2>Les cinq notions à retenir</h2><dl>'+notions.map(([sym,name,def])=>'<div>'+thumb(sym)+'<dt>'+icon(sym)+'<span>'+name+'</span></dt><dd>'+def+'</dd></div>').join('')+'</dl></section></div>'+
    '<p class="evc01p-relation"><strong>Le fil conducteur :</strong> un agent cherche à satisfaire un besoin à l’aide de biens ou de services. Si les ressources ne permettent pas tous les usages souhaités, il doit arbitrer.</p>'+
    '<div class="evc01p-reading-nav">'+navLinks([['comprendre','← Revenir à Comprendre'],['print','Imprimer la fiche A4']])+completeButton('retenir')+'</div>':
    heading('COMPRENDRE · CHAPITRE 01','L’économie, science de la rareté','Trois ensembles pour relier les besoins, les agents et leurs décisions.')+
    '<nav aria-label="Les trois ensembles" class="evc01p-tabs">'+intro.map(([id,title],i)=>'<button type="button" data-evc01p-action="'+id+'" '+(id===section?'aria-current="true"':'')+'><span class="evc01p-number">'+(i+1)+'</span><span>'+title+'</span></button>').join('')+'</nav>'+
    '<section class="evc01p-unit" aria-labelledby="evc01p-unit-title"><header><p class="evc01p-kicker">ENSEMBLE '+(index+1)+' SUR 3</p><h2 id="evc01p-unit-title" tabindex="-1">'+intro[index][1]+'</h2><p>'+intro[index][2]+'</p></header>'+views[section]()+'<div class="evc01p-confirm">'+completeButton(section)+'</div>'+readNext(section)+'</section>';
   host.replaceChildren(frame);
   frame.addEventListener('click',event=>{
    const button=event.target.closest('button[data-evc01p-action]');
    if(!button||!frame.contains(button))return;
    const dest=button.dataset.evc01pAction;
    if(dest==='complete'){
     done.add(mode==='retenir'?'retenir':section);
     button.disabled=true;button.textContent='✓ Lecture terminée';
     onComplete(progress());return;
    }
    if(dest==='print'){window.print();return;}
    if(ids.includes(dest)){section=dest;paint(true);return;}
    if(dest==='comprendre'||dest==='retenir')onNavigate(dest,section);
   });
   onVisit(progress());
   if(focus){
    const target=frame.querySelector('#evc01p-unit-title')||frame.querySelector('[data-evc01p-focus]');
    target?.focus({preventScroll:true});target?.scrollIntoView?.({block:'start',behavior:'auto'});
   }
  }
  paint(false);
  return Object.freeze({get section(){return section;},get kind(){return mode;}});
 }
 window.EVC01Prod002=Object.freeze({mount,fromLegacyLesson,completedSections,sectionCount:ids.length});
})();

