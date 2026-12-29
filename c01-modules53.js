/* ÉduVision — PROD-004 · chap. 01 · Comprendre / Retenir */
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
 const portrait=k=>'<img class="evc01p-portrait" src="'+portraits[k]+'" width="512" height="512" alt="">';
 const agents=[
 ['home','Ménages','Leur fonction principale est de consommer pour satisfaire leurs besoins. Ils peuvent aussi travailler ou épargner.','Une famille achète des fournitures pour la rentrée.'],
 ['firme','Sociétés non financières','Elles produisent principalement des biens ou des services marchands non financiers.','Une société de menuiserie fabrique et vend des tables.'],
 ['bank','Sociétés financières','Elles fournissent principalement des services financiers, par exemple le crédit ou l’assurance.','Une banque accorde un prêt pour financer un équipement.'],
 ['mairie','Administrations publiques','Elles fournissent notamment des services non marchands et redistribuent des revenus.','La commune organise un atelier gratuit à la médiathèque.'],
 ['asso','ISBLSM','Les institutions sans but lucratif au service des ménages fournissent principalement des services non marchands aux ménages.','Une association indépendante propose une aide aux devoirs gratuite, financée par des dons.']
 ];
 // Schéma ATLAS-M005 : les notions, exemples et liens sont du texte natif.
 const notions=[
 ['agent','Agent économique','Personne ou organisation qui participe à la vie économique. On distingue les agents selon leur fonction principale.','Ex. : ménage, entreprise, administration, association.','cherche à satisfaire','atlas/m004/c01-v53-agent-menages.webp'],
 ['need','Besoin','Ce que l’on cherche à satisfaire.','Ex. : se déplacer, apprendre, se nourrir.','peut être satisfait par','atlas/m004/c01-v53-notion-besoins.webp'],
 ['means','Bien ou service','<div class="evc01p-split"><div><strong>Bien</strong><p>Produit matériel, durable ou non durable. Ex. : un ordinateur.</p></div><div><strong>Service</strong><p>Prestation. Ex. : aide aux devoirs, réparation.</p></div></div>','Marchand : prix significatif. Non marchand : gratuit ou à prix non significatif.','mais les ressources sont limitées','atlas/m004/c01-v53-notion-biens-services.webp'],
 ['scarcity','Rareté','Les ressources disponibles ne suffisent pas à satisfaire tous les usages souhaités, même si elles sont gratuites.','Ex. : budget, temps, eau, espace.','oblige à choisir',null],
 ['choice','Arbitrage','Comparer les solutions, tenir compte des contraintes et des priorités, choisir et renoncer à une autre possibilité.','Ex. : choisir une sortie scolaire plutôt qu’une autre.','', 'atlas/m004/c01-v53-notion-arbitrages.webp']
 ];
 const diagram=()=>'<section class="evc01p-diagram" aria-labelledby="evc01p-diagram-title">'+
  '<header><p class="evc01p-kicker">LE FIL CONDUCTEUR · CINQ NOTIONS</p><h2 id="evc01p-diagram-title">Pourquoi les agents économiques doivent-ils faire des choix ?</h2></header>'+
  '<ol class="evc01p-chain" role="list">'+notions.map(([theme,label,desc,ex,relation,art],i)=>
    '<li><div class="evc01p-node" data-step="'+(i+1)+'" data-theme="'+theme+'">'+
     (art?'<img class="evc01p-node-art" src="'+art+'" alt="">':'')+
     '<div><h3>'+label+'</h3>'+(theme==='means'?desc:'<p>'+desc+'</p>')+
     '<p class="evc01p-node-example">'+ex+'</p></div></div>'+
     (relation?'<p class="evc01p-linkstep">'+relation+'<span aria-hidden="true">↓</span></p>':'')+'</li>'
  ).join('')+'</ol>'+
  '<p class="evc01p-exampleline"><strong>À retenir :</strong> identifier le besoin et les agents, comparer les solutions, vérifier la contrainte, puis justifier le choix.</p></section>';
 const intro=[
 ['besoins','Besoins, biens et services','Distinguer ce que l’on cherche à satisfaire et ce que l’on utilise pour y parvenir.'],
 ['agents','Les agents économiques','Identifier les acteurs et expliquer leur rôle principal.'],
 ['arbitrages','Rareté, choix et arbitrages','Quand une ressource ne suffit pas à tous les usages, il faut décider lequel privilégier.']
 ];
 const heading=(tag,title,desc)=>'<header class="evc01p-hero"><p class="evc01p-kicker">'+tag+'</p><h1 data-evc01p-focus tabindex="-1">'+title+'</h1><p>'+desc+'</p></header>';
 const scene=(label,title,body)=>'<article class="evc01p-panel"><p class="evc01p-kicker">'+label+'</p><h2>'+title+'</h2>'+body+'</article>';
 const tip=(title,body)=>'<aside class="evc01p-tip"><h3>'+title+'</h3><p>'+body+'</p></aside>';
 const illustration=()=>'<figure class="evc01p-figure evc01p-jardin">'+
  '<img src="atlas/m005/c01-v532-jardin.webp" width="1200" height="751" alt="Deux lycéens et une enseignante étudient une cuve d’eau, les jeunes plants et les bacs cultivés du jardin du lycée.">'+
  '<dl><div><dt>Réserve disponible</dt><dd>100 L</dd></div><div><dt>Jeunes plants</dt><dd>60 L</dd></div><div><dt>Bacs cultivés</dt><dd>55 L</dd></div><div><dt>Manque</dt><dd>15 L</dd></div></dl>'+
  '<figcaption><strong>Le jardin des choix.</strong> 100 L disponibles pour deux usages qui demandent 115 L au total : il manque 15 L. L’eau de la cuve est gratuite à l’usage, mais la quantité disponible est limitée dans cette situation fictive.</figcaption></figure>';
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
  arbitrages:()=>scene('Le jardin du lycée','Deux besoins pour une seule réserve',
   '<p>Dans le jardin du lycée, deux élèves préparent l’arrosage avec leur enseignante. Les jeunes plants, tout juste repiqués, sont fragiles et risquent de se dessécher si l’arrosage est insuffisant. Les plantes déjà installées dans les autres bacs supportent mieux un arrosage réduit. L’équipe donne donc la priorité aux jeunes plants.</p>'+
   '<p>L’équipe dispose de <strong>100 L</strong> d’eau dans une cuve, gratuitement à l’usage. Les jeunes plants ont besoin de <strong>60 L</strong> et les autres bacs de <strong>55 L</strong>. Il faudrait <strong>115 L</strong> pour satisfaire les deux besoins. Il manque donc <strong>15 L</strong>.</p>'+illustration())+
   scene('Deux usages concurrents','Deux répartitions, deux conséquences',
    '<div class="evc01p-duo"><article><h3>60 L aux jeunes plants, 40 L aux autres bacs</h3><p>Les jeunes plants reçoivent toute l’eau dont ils ont besoin. Les autres bacs reçoivent 40 L sur les 55 L nécessaires : leur arrosage est réduit de 15 L.</p></article><article><h3>45 L aux jeunes plants, 55 L aux autres bacs</h3><p>Les autres bacs sont entièrement arrosés, mais il manque 15 L aux jeunes plants. Leur risque de dessèchement augmente.</p></article></div>'+
    '<p>L’équipe choisit la <strong>première répartition</strong> : elle protège les plants les plus fragiles et accepte de réduire l’arrosage des bacs qui supportent mieux ce manque.</p>'+
    tip('La rareté impose un arbitrage','Une ressource est rare lorsque la quantité disponible ne suffit pas à tous les usages souhaités, même si elle est gratuite. Les deux usages sont concurrents : un litre donné à un groupe de plants n’est plus disponible pour l’autre. Choisir une répartition en fonction de la priorité, c’est faire un arbitrage. Le budget, le temps, l’espace ou l’information peuvent aussi limiter les choix.'))
 };
 const navLinks=(items)=>items.map(([id,text])=>'<button type="button" class="evc01p-link" data-evc01p-action="'+id+'">'+text+'</button>').join('');
 const readNext=(id,items=ids)=>'<div class="evc01p-reading-nav">'+(id===items[0]?'':navLinks([[items[items.indexOf(id)-1],'← Ensemble précédent']]))+navLinks([[id===items.at(-1)?'retenir':items[items.indexOf(id)+1],id===items.at(-1)?'Passer à l’essentiel →':'Ensemble suivant →']])+'</div>';
 function mount(host,{course,kind='comprendre',initial='besoins',previous=[],completed=[],onVisit=()=>{},onComplete=()=>{},onNavigate=()=>{}}={}){
  if(!host||typeof host.replaceChildren!=='function')return null;
  const units=course?.intro||intro,keys=units.map(row=>row[0]);
  const number=course?.number||'01';
  let section=keys.includes(initial)?initial:keys[0];
  let mode=kind==='retenir'?'retenir':'comprendre';
  let frame;
  const done=new Set(Array.isArray(completed)?completed:[]);
  const progress=()=>({kind:mode,section:mode==='retenir'?null:section,legacyLessons:mode==='retenir'?[]:(oldBySection[section]||[]).slice(),legacySyntheses:mode==='retenir'?['c01-s01','c01-s02','c01-s03']:[]});
  const completeButton=key=>'<button type="button" class="evc01p-link evc01p-complete" data-evc01p-action="complete" '+(done.has(key)?'disabled':'')+'>'+(done.has(key)?'✓ Lecture terminée':previous.includes(key)?'Lu auparavant · Confirmer pour la progression actuelle':'Marquer comme lu')+'</button>';
  function paint(focus){
   const h=mode==='retenir';
   const index=keys.indexOf(section);
   frame=document.createElement('section');
   frame.className='evc01p '+(h?'evc01p-overview':'evc01p-understand');
   frame.setAttribute('aria-label',h?'Retenir · Chapitre 1':'Comprendre · Chapitre '+number);
   frame.innerHTML=h?
    heading('RETENIR · CHAPITRE 01','L’économie, science de la rareté','Cinq notions pour comprendre pourquoi les agents doivent choisir.')+
    diagram()+
    '<div class="evc01p-reading-nav">'+navLinks([['comprendre','← Revenir à Comprendre'],['print','Imprimer la fiche A4']])+completeButton('retenir')+'</div>':
    heading('COMPRENDRE · CHAPITRE '+number,course?.title||'L’économie, science de la rareté',course?.question||'Trois ensembles pour relier les besoins, les agents et leurs décisions.')+
    '<nav aria-label="Ensembles du cours" class="evc01p-tabs">'+units.map(([id,title],i)=>'<button type="button" data-evc01p-action="'+id+'" '+(id===section?'aria-current="true"':'')+'><span class="evc01p-number">'+(i+1)+'</span><span>'+title+'</span></button>').join('')+'</nav>'+
    '<section class="evc01p-unit" aria-labelledby="evc01p-unit-title"><header><p class="evc01p-kicker">ENSEMBLE '+(index+1)+' SUR '+keys.length+'</p><h2 id="evc01p-unit-title" tabindex="-1">'+(units[index][3]||units[index][1])+'</h2><p>'+units[index][2]+'</p></header>'+(course?.views||views)[section]()+'<div class="evc01p-confirm">'+completeButton(section)+'</div>'+readNext(section,keys)+'</section>';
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
    if(keys.includes(dest)){section=dest;paint(true);return;}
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
 window.EVC01Prod002=Object.freeze({mount,scene,tip,fromLegacyLesson,completedSections,sectionCount:ids.length});
})();

