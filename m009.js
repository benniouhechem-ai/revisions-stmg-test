// ATELIER:DEBUT (généré par dedale/integrer.py — modifier les sources dans dedale/atelier/)
/* 1 · Moteur économique : fonctions pures, sans DOM ni stockage. Valeurs du mandat DÉDALE-002. */
(function(G){
  const R=Object.freeze({order:120,hours:8,budget:1800,startWorkers:6,maxWorkers:10,stock:80,panelPrice:3,maxPanels:100,wage:160,training:60});
  const POSTS=['decoupe','assemblage','finition'];
  const MANUAL={decoupe:5,assemblage:6,finition:7.5};
  const TRAINED={assemblage:8,finition:10};
  const MACHINES=Object.freeze({
    scie:{nom:'Scie automatique',poste:'decoupe',prix:300,capacite:20,fonction:'Découper les panneaux',limite:'Un seul exemplaire. Sa cadence ne dépend pas de la formation de l’opérateur.'},
    station:{nom:'Station d’assemblage assisté',poste:'assemblage',prix:240,capacite:12,fonction:'Aider à assembler les pupitres',limite:'Un seul exemplaire. Inactive sans opérateur.'},
    ponceuse:{nom:'Ponceuse électrique',poste:'finition',prix:200,capacite:8,fonction:'Poncer pendant la finition',limite:'Un seul exemplaire. La formation n’accélère pas la machine.'}
  });
  const initial=()=>({
    workers:POSTS.flatMap((p,i)=>[1,2].map(n=>({id:i*2+n,post:p,skill:null}))),
    machines:{scie:{bought:false,op:null},station:{bought:false,op:null},ponceuse:{bought:false,op:null}},
    panels:0
  });
  // Un opérateur ne compte que s'il travaille au poste de la machine.
  function operator(c,key){
    const m=c.machines[key];
    return m.bought?c.workers.find(w=>w.id===m.op&&w.post===MACHINES[key].poste)||null:null;
  }
  const rate=(w,post)=>w.skill===post?TRAINED[post]:MANUAL[post];
  function capacities(c){
    return POSTS.map(post=>{
      const key=Object.keys(MACHINES).find(k=>MACHINES[k].poste===post), op=operator(c,key);
      return c.workers.filter(w=>w.post===post&&w!==op).reduce((s,w)=>s+rate(w,post),0)+(op?MACHINES[key].capacite:0);
    });
  }
  function expenses(c){
    const wages=c.workers.length*R.wage;
    const machines=Object.keys(MACHINES).reduce((s,k)=>s+(c.machines[k].bought?MACHINES[k].prix:0),0);
    const training=c.workers.filter(w=>w.skill).length*R.training;
    const panels=c.panels*R.panelPrice;
    return {wages,machines,training,panels,total:wages+machines+training+panels};
  }
  // État du flux après h heures (flux continu, sans temps de transfert).
  function flow(c,h){
    const cap=capacities(c), stock=R.stock+c.panels;
    const cut=Math.min(stock,cap[0]*h), built=Math.min(cut,cap[1]*h), done=Math.min(built,cap[2]*h);
    const n=[cut,built,done].map(x=>Math.floor(x+1e-9));
    return {cap,cut:n[0],built:n[1],done:n[2],stockLeft:stock-n[0],queues:[n[0]-n[1],n[1]-n[2]]};
  }
  function evaluate(c){
    const cap=capacities(c), cost=expenses(c), stock=R.stock+c.panels, end=flow(c,R.hours);
    const staff=c.workers.length, hours=staff*R.hours, output=end.done;
    const errors=[];
    if(!Number.isInteger(c.panels)||c.panels<0||c.panels>R.maxPanels) errors.push('panneaux');
    if(staff>R.maxWorkers) errors.push('effectif');
    if(cost.total>R.budget) errors.push('budget');
    const potential=Math.floor(R.hours*Math.min(...cap)+1e-9);
    return {
      cap,cost,stock,staff,hours,output,potential,end,errors,launchable:!errors.length,
      success:!errors.length&&output>=R.order,
      remaining:R.budget-cost.total,
      productivity:hours?output/hours:null,
      unitCost:output?cost.total/output:null,
      stockLimited:stock<potential,
      limiting:POSTS.filter((p,i)=>cap[i]===Math.min(...cap)),
      emptyPosts:POSTS.filter(p=>!c.workers.some(w=>w.post===p)),
      idleMachines:Object.keys(MACHINES).filter(k=>c.machines[k].bought&&!operator(c,k))
    };
  }
  // Une machine est-elle sans effet sur la production ? Comparaison avec la même équipe sans elle.
  function uselessMachines(c){
    const now=evaluate(c).output;
    return Object.keys(MACHINES).filter(k=>operator(c,k)&&evaluate({...c,machines:{...c.machines,[k]:{bought:false,op:null}}}).output>=now);
  }
  G.DZ=G.DZ||{};
  G.DZ.moteur={R,POSTS,MANUAL,TRAINED,MACHINES,initial,operator,rate,capacities,expenses,flow,evaluate,uselessMachines};
  if(typeof module!=='undefined') module.exports=G.DZ.moteur;
})(typeof window!=='undefined'?window:globalThis);
/* 2 · État du jeu et actions. La persistance est fournie par l'hôte (load / save). */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const M=DZ.moteur;
  function valid(c){
    return c&&Array.isArray(c.workers)&&c.workers.length<=M.R.maxWorkers&&c.workers.every(w=>w&&Number.isInteger(w.id)&&M.POSTS.includes(w.post)&&[null,'assemblage','finition'].includes(w.skill))&&
      c.machines&&Object.keys(M.MACHINES).every(k=>c.machines[k])&&Number.isInteger(c.panels)&&c.panels>=0&&c.panels<=M.R.maxPanels;
  }
  function create(saved,persist){
    const data=saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};
    const s={
      config:valid(data.config)?data.config:M.initial(),
      attempts:Array.isArray(data.attempts)?data.attempts.filter(a=>a&&valid(a.config)):[],
      tutorialDone:data.tutorialDone===true,
      reduced:data.reduced===true
    };
    const keep=()=>persist({config:s.config,attempts:s.attempts,tutorialDone:s.tutorialDone,reduced:s.reduced});
    const c=()=>s.config;
    const find=id=>c().workers.find(w=>w.id===id);
    const release=id=>{for(const m of Object.values(c().machines)) if(m.op===id) m.op=null;};
    const actions={
      add(post){
        if(c().workers.length>=M.R.maxWorkers) return false;
        const id=1+c().workers.reduce((a,w)=>Math.max(a,w.id),0);
        c().workers.push({id,post,skill:null});return id;
      },
      remove(id){release(id);c().workers=c().workers.filter(w=>w.id!==id);return true;},
      move(id,post){
        const w=find(id);
        if(!w||w.post===post||!M.POSTS.includes(post)) return false;
        release(id);w.post=post;return true;
      },
      train(id){
        const w=find(id);
        if(!w||!M.TRAINED[w.post]) return false;
        w.skill=w.post;return true;
      },
      untrain(id){const w=find(id);if(w) w.skill=null;return !!w;},
      buy(key){c().machines[key]={bought:true,op:null};return true;},
      sell(key){c().machines[key]={bought:false,op:null};return true;},
      operate(id,key){
        const w=find(id), m=c().machines[key];
        if(!w||!m.bought||w.post!==M.MACHINES[key].poste) return false;
        release(id);m.op=id;return true;
      },
      leave(id){release(id);return true;},
      panels(n){c().panels=Math.max(0,Math.min(M.R.maxPanels,Math.round(+n)||0));return true;},
      reset(){s.config=M.initial();return true;}
    };
    return {
      s,
      do(name,...args){const out=actions[name](...args);if(out!==false) keep();return out;},
      record(){
        s.attempts.push({n:(s.attempts.at(-1)?.n||0)+1,config:JSON.parse(JSON.stringify(c()))});
        if(s.attempts.length>30) s.attempts.shift();
        keep();
      },
      set(k,v){s[k]=v;keep();}
    };
  }
  DZ.etat={create};
  if(typeof module!=='undefined') module.exports=DZ.etat;
})(typeof window!=='undefined'?window:globalThis);
/* 6 · Dialogues du directeur et rétroactions. Aucun texte dans les images. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const tutoriel=[
    {zone:'atelier',expression:'accueil',texte:'Bienvenue chez ÉduMobilier ! Notre entreprise fabrique du mobilier scolaire. Aujourd’hui, je te confie la responsabilité de notre atelier de production.',comment:'Voici ton atelier. Le bouton « Suivant » te fait avancer.'},
    {zone:'bandeau',expression:'explique',texte:'Nous devons fabriquer 120 pupitres en huit heures. Tu disposes d’un budget de 1 800 €. Ton objectif est de trouver une organisation permettant de respecter ces trois contraintes.',comment:'Le bandeau suit ton objectif, ton budget restant, ton effectif, le temps et la production.'},
    {zone:'postes',expression:'explique',texte:'Chaque pupitre passe par trois postes : la découpe, l’assemblage et la finition. Si un poste travaille trop lentement, toute notre production est ralentie.',comment:'La capacité affichée sur un poste indique ce qu’il peut traiter en une heure.'},
    {zone:'salaries',expression:'explique',texte:'Nous disposons actuellement de six salariés. Tu peux modifier l’effectif et répartir les salariés entre les différents postes. Attention, chaque salarié représente un coût.',comment:'« + Salarié » en ajoute un (160 € pour la journée). Touche un salarié pour le déplacer ou le retirer. À la souris, tu peux aussi le faire glisser.'},
    {zone:'machines',expression:'inquiet',texte:'Tu peux investir dans des machines. Mais chaque machine est spécialisée dans une tâche précise. Acheter une machine inutile gaspillerait notre budget.',comment:'Ouvre la fiche d’une machine, achète-la, puis désigne son opérateur. Sans opérateur, elle ne produit rien.'},
    {zone:'salaries',expression:'explique',texte:'Tu peux également former certains salariés. Ils deviendront plus efficaces. Dans certaines situations, former un salarié est plus intéressant qu’acheter une machine.',comment:'Touche un salarié de l’assemblage ou de la finition, puis « Former » (60 €). Une étoile le distingue.'},
    {zone:'stock',expression:'explique',texte:'Nous avons 80 panneaux en stock. Chaque pupitre nécessite un panneau. Tu peux commander des panneaux supplémentaires, mais ils seront déduits de ton budget.',comment:'Règle la commande dans la zone du stock : 3 € par panneau, 100 au maximum.'},
    {zone:'lancer',expression:'accueil',texte:'Tu connais maintenant les ressources disponibles. Organise ton atelier, vérifie tes dépenses et lance la production lorsque tu es prêt.',comment:'« Lancer la production » ouvre une confirmation. Pendant le cycle, tu peux mettre en pause, mais plus rien modifier. « Aide du directeur » rejoue ces explications.'}
  ];
  const NOMS={decoupe:'la découpe',assemblage:'l’assemblage',finition:'la finition'};
  const blocage=r=>r.errors.includes('budget')?'Nos dépenses dépassent le budget de '+(-r.remaining)+' €. Je ne peux pas valider ce plan : à quoi peux-tu renoncer ?':
    r.errors.includes('effectif')?'Dix salariés au maximum : l’atelier ne peut pas en accueillir davantage.':'La commande de panneaux n’est pas possible.';
  // Deux messages au plus, choisis d'après le résultat réel. Aucune combinaison n'est donnée.
  function retour(r,c,inutiles,machines){
    const out=[];
    if(r.emptyPosts.length) out.push({e:'inquiet',t:'Personne ne travaille à '+r.emptyPosts.map(p=>NOMS[p]).join(' ni à ')+' : aucun pupitre ne peut traverser l’atelier.'});
    if(r.idleMachines.length) out.push({e:'inquiet',t:'La '+machines[r.idleMachines[0]].nom.toLowerCase()+' est payée, mais personne ne la fait fonctionner. Un équipement a besoin de travail pour produire.'});
    if(r.success) out.push({e:'bravo',t:'Bravo ! La commande est prête dans les délais et notre budget est respecté. Pourrais-tu obtenir le même résultat en mobilisant moins de ressources ?'});
    else if(!r.emptyPosts.length){
      if(r.stockLimited) out.push({e:'inquiet',t:'Notre atelier pourrait produire davantage, mais nous manquons de panneaux. Comment pourrais-tu résoudre ce problème ?'});
      else {
        const p=r.limiting[0], i=['decoupe','assemblage','finition'].indexOf(p);
        out.push({e:'explique',t:r.limiting.length===3?'Les trois postes avancent au même rythme, mais trop lentement pour la commande. Comment augmenter leur capacité sans dépasser le budget ?':
          (i>0?'Observe les pièces qui s’accumulent devant '+NOMS[p]+'. ':'')+'Ce qui nous freine : '+r.limiting.map(x=>NOMS[x]).join(' et ')+'. Comment pourrais-tu rééquilibrer notre atelier ?'});
      }
    }
    if(!r.success&&!r.stockLimited&&r.stock<120&&!r.emptyPosts.length) out.push({e:'inquiet',t:'Regarde aussi la réserve : avec '+r.stock+' panneaux, même un atelier plus rapide ne livrerait pas 120 pupitres.'});
    else if(inutiles.length) out.push({e:'inquiet',t:'La '+machines[inutiles[0]].nom.toLowerCase()+' nous a coûté de l’argent, mais elle n’a pas augmenté notre production globale. Était-ce le bon investissement ?'});
    else if(c.workers.some(w=>w.skill===w.post)) out.push({e:'explique',t:'Grâce à la formation, des salariés réalisent davantage de pupitres en une heure. Nous avons amélioré leur productivité.'});
    return out.slice(0,2);
  }
  // Notions reliées aux décisions réellement prises.
  function notions(r,c,operes){
    const formes=c.workers.filter(w=>w.skill).length, achats=Object.values(c.machines).filter(m=>m.bought).length;
    return [
      ['Facteur travail',r.staff+' salarié(s), soit '+r.hours+' heures de travail mobilisées.'],
      ['Facteur capital',achats?achats+' machine(s) achetée(s), dont '+operes.length+' en service.':'Aucune machine : tu as produit avec les équipements manuels existants.'],
      ['Combinaison productive','Tu as associé '+r.staff+' salarié(s), '+operes.length+' machine(s) en service et '+r.stock+' panneaux.'],
      ['Substitution',operes.includes('scie')?'La scie fait à la place de plusieurs personnes une partie de la découpe : du capital remplace du travail.':'Tu n’as pas remplacé de travail de découpe par du capital.'],
      ['Complémentarité',operes.length?'Chaque machine en service a eu besoin d’un opérateur : capital et travail sont employés ensemble.':achats?'Sans opérateur, le capital acheté n’a rien produit.':'Aucune machine à associer au travail cette fois.'],
      ['Capital humain',formes?formes+' salarié(s) formé(s) : des compétences acquises qui peuvent relever la cadence.':'Aucune formation dans cette tentative.'],
      ['Productivité',r.productivity==null?'Non calculable sans heures de travail.':r.output+' pupitres ÷ '+r.hours+' heures = '+r.productivity.toFixed(2).replace('.',',')+' pupitre(s) par heure de travail.'],
      ['Arbitrage économique',r.success?'La commande est honorée avec '+r.cost.total+' € : d’autres choix peuvent coûter moins ou mobiliser moins d’heures.':'Il reste à choisir quoi dépenser en plus, et à quoi renoncer, pour atteindre 120 pupitres.']
    ];
  }
  DZ.dialogues={tutoriel,blocage,retour,notions,NOMS};
  if(typeof module!=='undefined') module.exports=DZ.dialogues;
})(typeof window!=='undefined'?window:globalThis);
/* 5 · Ressources graphiques provisoires et manifeste.
   Atlas : renseigner `src` (chemin ou data:) remplace le dessin provisoire ; `srcEtats` permet une image par état.
   Aucune autre partie du code ne dessine. Les textes restent hors des images. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const svg=(w,h,body)=>'<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+body+'</svg>';
  const perso=(shirt,hat,extra='')=>'<ellipse cx="24" cy="61" rx="15" ry="3" fill="#0002"/><rect x="16" y="46" width="6" height="15" fill="#243a5e"/><rect x="26" y="46" width="6" height="15" fill="#243a5e"/><rect x="11" y="27" width="26" height="23" rx="9" fill="'+shirt+'"/><circle cx="24" cy="18" r="11" fill="#e8b48c"/><path d="M12 15q12-18 24 0z" fill="'+hat+'"/><circle cx="20" cy="19" r="1.4" fill="#222"/><circle cx="28" cy="19" r="1.4" fill="#222"/>'+extra;
  const bouche={accueil:'M19 24q5 4 10 0',explique:'M20 24h8',inquiet:'M19 26q5-4 10 0',bravo:'M18 23q6 8 12 0z'};
  const planche=(x,y,c,s)=>'<rect x="'+x+'" y="'+y+'" width="20" height="5" rx="1" fill="'+c+'" stroke="'+s+'"/>';
  const R={
    'decor.atelier':{fonction:'Fond de la zone de production',format:'SVG ou WebP',taille:'1200×600',transparence:'Non',ancrage:'centre',zone:'Couvre les cinq zones ; bords recadrables',etats:['normal'],anim:'Statique. Contraste faible sous les textes.',
      draw:()=>svg(120,60,'<rect width="120" height="60" fill="#e7edf3"/><path d="M0 12h120M20 0v12M60 0v12M100 0v12" stroke="#cfd9e4"/><rect y="46" width="120" height="14" fill="#d5dee8"/>')},
    'directeur':{fonction:'Guide pédagogique permanent',format:'SVG, WebP ou PNG',taille:'256×256',transparence:'Oui',ancrage:'centre bas',zone:'Fixe, à gauche de la bulle',etats:['accueil','explique','inquiet','bravo'],anim:'Une image par état, sans texte.',
      draw:e=>svg(48,64,perso('#14213a','#8b5cf6','<rect x="22" y="28" width="4" height="14" fill="#c2410c"/><path d="'+(bouche[e]||bouche.explique)+'" stroke="#7a2e12" stroke-width="1.6" fill="none"/>'))},
    'salarie':{fonction:'Salarié à un poste',format:'SVG, WebP ou PNG',taille:'96×128',transparence:'Oui',ancrage:'centre bas (pieds)',zone:'Zone « équipe » des trois postes ; se déplace entre elles',etats:['attente','travail','operateur'],anim:'Le code anime apparition, déplacement et balancement pendant le travail.',
      draw:e=>svg(48,64,perso('#2563a8','#f2b705',e==='operateur'?'<circle cx="38" cy="36" r="7" fill="#43546f"/><circle cx="38" cy="36" r="2.5" fill="#fff"/>':''))},
    'salarie.forme':{fonction:'Salarié formé (identifiable)',format:'SVG, WebP ou PNG',taille:'96×128',transparence:'Oui',ancrage:'centre bas (pieds)',zone:'Identique au salarié',etats:['attente','travail','operateur'],anim:'Doit se distinguer sans la couleur seule (étoile, forme).',
      draw:e=>svg(48,64,perso('#15803d','#fff','<path d="M37 26l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#facc15" stroke="#854d0e"/>'+(e==='operateur'?'<circle cx="9" cy="36" r="6" fill="#43546f"/>':'')))},
    'poste':{fonction:'Plan de travail de chaque poste',format:'SVG ou WebP',taille:'320×80',transparence:'Oui',ancrage:'centre bas',zone:'Sous l’équipe',etats:['decoupe','assemblage','finition'],anim:'Statique.',
      draw:e=>svg(160,30,'<rect x="4" y="6" width="152" height="8" rx="2" fill="#8a5a2b"/><path d="M14 14v14M146 14v14" stroke="#5b3a1a" stroke-width="5"/>'+(e==='decoupe'?planche(66,1,'#c99355','#8a5a2b'):e==='assemblage'?'<path d="M66 6V0h30v6" stroke="#64748b" stroke-width="3" fill="none"/>':'<circle cx="80" cy="3" r="3" fill="#94a3b8"/>'))},
    'machine.scie':{fonction:'Machine A, découpe',format:'SVG, WebP ou PNG',taille:'256×192',transparence:'Oui',ancrage:'centre bas',zone:'Emplacement machine de la découpe',etats:['absente','inactive','active'],anim:'Le code fait vibrer la machine active.',
      draw:e=>svg(80,60,'<rect x="6" y="24" width="68" height="32" rx="6" fill="#43546f"/><circle class="dz-spin" cx="40" cy="22" r="17" fill="#cbd5e1"/><path class="dz-spin" d="M40 3v38M21 22h38M27 9l26 26M53 9L27 35" stroke="#64748b" stroke-width="2"/><circle cx="16" cy="44" r="5" fill="'+(e==='active'?'#4ade80':'#f87171')+'"/>')},
    'machine.station':{fonction:'Machine B, assemblage assisté',format:'SVG, WebP ou PNG',taille:'256×192',transparence:'Oui',ancrage:'centre bas',zone:'Emplacement machine de l’assemblage',etats:['absente','inactive','active'],anim:'Le code fait vibrer la machine active.',
      draw:e=>svg(80,60,'<rect x="6" y="40" width="68" height="16" rx="4" fill="#b9671a"/><path d="M16 40V10h48v30" stroke="#43546f" stroke-width="7" fill="none"/><path d="M40 12v18l-7 6M40 30l7 6" stroke="#1e293b" stroke-width="4" fill="none"/><circle cx="16" cy="48" r="4" fill="'+(e==='active'?'#4ade80':'#f87171')+'"/>')},
    'machine.ponceuse':{fonction:'Machine C, ponceuse',format:'SVG, WebP ou PNG',taille:'256×192',transparence:'Oui',ancrage:'centre bas',zone:'Emplacement machine de la finition',etats:['absente','inactive','active'],anim:'Le code fait vibrer la machine active.',
      draw:e=>svg(80,60,'<path d="M20 22q20-18 40 0v18H20z" fill="#47539b"/><rect x="12" y="40" width="56" height="12" rx="5" fill="#1e293b"/><circle cx="40" cy="28" r="5" fill="'+(e==='active'?'#4ade80':'#f87171')+'"/>')},
    'panneau':{fonction:'Panneau brut (une vignette = 5 pièces)',format:'SVG ou PNG',taille:'64×24',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Stock et flux avant découpe',etats:['normal'],anim:'Empilable ; circule horizontalement ou verticalement.',draw:()=>svg(22,8,planche(1,1,'#c99355','#8a5a2b'))},
    'piece.decoupee':{fonction:'Pièces découpées en attente',format:'SVG ou PNG',taille:'64×24',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Devant l’assemblage et flux',etats:['normal'],anim:'Empilable.',draw:()=>svg(22,8,'<path d="M1 1h9v6H1zM12 1h9v6h-9z" fill="#e0b074" stroke="#8a5a2b"/>')},
    'pupitre.assemble':{fonction:'Pupitres assemblés en attente',format:'SVG ou PNG',taille:'64×48',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Devant la finition et flux',etats:['normal'],anim:'Empilable.',draw:()=>svg(22,16,'<path d="M2 3h18v4H2zM4 7v8M18 7v8" stroke="#5b3a1a" stroke-width="2" fill="#d6c3a5"/>')},
    'pupitre.fini':{fonction:'Pupitres terminés',format:'SVG ou PNG',taille:'64×48',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Stock de produits finis',etats:['normal'],anim:'Apparition progressive.',draw:()=>svg(22,16,'<path d="M2 3h18v4H2z" fill="#a16207" stroke="#5b3a1a"/><path d="M4 7v8M18 7v8" stroke="#14213a" stroke-width="2"/>')},
    'zone.stockage':{fonction:'Rayonnage des deux stocks',format:'SVG ou WebP',taille:'240×240',transparence:'Oui',ancrage:'centre bas',zone:'Arrière-plan des zones de stock',etats:['matieres','finis'],anim:'Statique.',draw:()=>svg(40,40,'<path d="M3 3v34M37 3v34M3 14h34M3 26h34M3 37h34" stroke="#94a3b8" stroke-width="1.5" fill="none"/>')},
    'flux':{fonction:'Repère de circulation entre zones',format:'SVG',taille:'48×48',transparence:'Oui',ancrage:'centre',zone:'Entre deux zones ; pivoté de 90° sur téléphone',etats:['arret','marche'],anim:'La vitesse des pièces suit le débit réel.',draw:()=>svg(24,24,'<path d="M3 12h16M13 6l6 6-6 6" stroke="#64748b" stroke-width="3" fill="none"/>')}
  };
  function image(id,etat){
    const r=R[id], src=r.srcEtats?.[etat]||r.src;
    return '<span class="dz-img" data-res="'+id+'" data-etat="'+(etat||'normal')+'">'+(src?'<img alt="" src="'+src+'">':r.draw(etat))+'</span>';
  }
  DZ.ressources={manifeste:R,image};
  if(typeof module!=='undefined') module.exports=DZ.ressources;
})(typeof window!=='undefined'?window:globalThis);
/* 4 · Animations. Elles lisent le moteur (flow) et ne calculent aucun résultat. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const DUREE=30000;
  // Déplacements et apparitions des salariés entre deux affichages.
  function positions(root){
    return new Map(Array.from(root.querySelectorAll('[data-worker]'),e=>[e.dataset.worker,{box:e.getBoundingClientRect(),post:e.closest('[data-poste]')?.dataset.poste}]));
  }
  function deplacer(root,avant,calme){
    if(calme||!avant.size) return;
    root.querySelectorAll('[data-worker]').forEach(e=>{
      const old=avant.get(e.dataset.worker), a=old?.box, b=e.getBoundingClientRect();
      if(!a) e.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:350});
      else if(old.post!==e.closest('[data-poste]')?.dataset.poste&&Math.abs(a.x-b.x)+Math.abs(a.y-b.y)>2) e.animate([{transform:'translate('+(a.x-b.x)+'px,'+(a.y-b.y)+'px)'},{transform:'none'}],{duration:450,easing:'ease-in-out'});
    });
  }
  // Déroule la journée : 30 s en continu, ou par heures sans mouvement en mode réduit.
  function cycle({reduit,vivant,image,fin}){
    let t=0, last=null, frame=0, timer=0, pause=false, clos=false, dessin=-1;
    const stop=()=>{clos=true;cancelAnimationFrame(frame);clearInterval(timer);};
    const terminer=()=>{if(clos) return;stop();image(1);fin();};
    if(reduit){
      let h=0;image(0);
      timer=setInterval(()=>{if(!vivant()) return stop();if(pause) return;h++;if(h>=8) return terminer();image(h/8);},600);
    }else{
      const tick=now=>{
        if(!vivant()) return stop();
        if(last!=null&&!pause) t=Math.min(1,t+Math.min(250,now-last)/DUREE);
        last=now;
        if(t===1) return terminer();
        if(!pause&&now-dessin>160){dessin=now;image(t);}
        frame=requestAnimationFrame(tick);
      };
      image(0);frame=requestAnimationFrame(tick);
    }
    return {pause(v){pause=v;},terminer,stop};
  }
  DZ.animations={DUREE,positions,deplacer,cycle};
})(typeof window!=='undefined'?window:globalThis);
/* 3 · Affichage, commandes et interactions. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const {moteur:M,dialogues:D,ressources:A,animations:N}=DZ;
  const POSTE={decoupe:'Découpe',assemblage:'Assemblage',finition:'Finition'};
  const EN_ATTENTE=[null,'piece.decoupee','pupitre.assemble'];
  const CSS=`
.dz.dz{--nuit:#14213a;color:var(--nuit);max-width:1180px;margin:0 auto;text-align:left;line-height:1.4}
.dz *{box-sizing:border-box}
.dz.dz button{font:inherit;font-weight:700;min-height:44px;min-width:44px;margin:0;padding:6px 10px;border:2px solid #243a5e;border-radius:12px;background:#fff;color:#14213a;cursor:pointer;line-height:1.2}
.dz.dz button:disabled{opacity:.4;cursor:default}
.dz.dz button.dz-go{background:#c2410c;border-color:#c2410c;color:#fff;font-size:1.1rem}
.dz.dz button:focus-visible,.dz.dz select:focus-visible,.dz.dz textarea:focus-visible,.dz.dz summary:focus-visible,.dz [tabindex]:focus-visible{outline:3px solid #15569e;outline-offset:2px}
.dz.dz [hidden]{display:none!important}
.dz.dz label{display:block;background:none;padding:0;margin:8px 0}
.dz.dz textarea,.dz.dz select{width:100%;font:inherit}
.dz h2{font-size:1.15rem;margin:0 0 6px}.dz h3{font-size:1rem;margin:0}
.dz p{margin:4px 0}.dz small{display:block;font-size:.78rem}
.dz-img{display:block}.dz.dz .dz-img svg,.dz.dz .dz-img img{display:block;width:100%;height:100%;max-width:100%;object-fit:contain}
.dz-bandeau{position:sticky;top:0;z-index:5;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;background:#14213a;color:#fff;border-radius:14px;padding:8px;text-align:center}
.dz-bandeau b{display:block;font-size:1.25rem}.dz-bandeau span{font-size:.72rem;display:block}.dz-bandeau .alerte b{color:#ffb4a2}
.dz-jour{width:100%;height:8px;margin:4px 0;accent-color:#c2410c}
.dz-directeur{display:grid;grid-template-columns:72px 1fr;gap:10px;align-items:start;margin:8px 0}
.dz-directeur>.dz-img{width:72px;height:96px}
.dz-bulle{background:#fff;border:2px solid #14213a;border-radius:4px 18px 18px 18px;padding:10px 14px}
.dz-bulle .comment{background:#fff3d6;border-radius:8px;padding:6px 8px;font-size:.88rem}
.dz-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}
.dz-atelier{display:grid;grid-template-columns:minmax(0,.8fr) 30px repeat(3,minmax(0,1.25fr) 30px) minmax(0,.8fr);align-items:stretch;border-radius:18px;padding:8px;position:relative;isolation:isolate;scroll-margin-top:100px}
.dz-atelier>.dz-img{position:absolute;inset:0;z-index:-1;border-radius:18px;overflow:hidden}.dz.dz .dz-atelier>.dz-img svg{object-fit:cover}
.dz-zone{background:#ffffffe8;border:3px solid transparent;border-radius:14px;padding:6px;min-width:0;display:flex;flex-direction:column;gap:5px;text-align:center}
.dz-zone.goulot{border-color:#c2410c;background:#fff0e8}.dz-zone.cible{border-color:#196d64;border-style:dashed}
.dz .surligne{outline:4px solid #f2b705;outline-offset:2px;border-radius:12px}
.dz-etat{font-size:.82rem;font-weight:700;min-height:2.4em}
.dz-equipe{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;min-height:66px;align-content:flex-end}
.dz.dz .dz-equipe button{width:46px;min-width:44px;height:66px;padding:1px;border-width:1px;border-color:#c3d0de;background:#fff}
.dz.dz .dz-equipe button[aria-pressed=true]{border:3px solid #15569e;background:#e2eeff}
.dz-equipe .dz-img{width:100%;height:100%}
.dz-equipe .bosse{animation:dz-bosse .6s ease-in-out infinite alternate}
.dz>.dz-atelier .dz-poste-art{height:30px}
.dz-attente,.dz-pile{display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:1px;min-height:20px;align-content:flex-start}
.dz-attente .dz-img,.dz-pile .dz-img{width:22px;height:14px}
.dz-machine{border:2px dashed #94a3b8;border-radius:12px;padding:5px;margin-top:auto}
.dz-machine .dz-img{height:60px}.dz-machine.active .dz-img{animation:dz-vibre .15s linear infinite alternate}
.dz-machine.active .dz-spin{transform-box:fill-box;transform-origin:center;animation:dz-spin .5s linear infinite}
.dz-machine details{font-size:.8rem;text-align:left}.dz-machine summary{min-height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-weight:700}
.dz-fiche{background:#f1f5f9;border-radius:8px;padding:6px}
.dz-choix{background:#e2eeff;border-radius:12px;padding:6px;display:grid;gap:5px}
.dz-rayon{position:relative;min-height:120px;display:flex;flex-direction:column;justify-content:flex-end}
.dz-rayon>.dz-img{position:absolute;inset:0}
.dz-rayon .dz-pile{position:relative}
.dz-flux{align-self:center;position:relative;height:100%;min-height:40px}
.dz-flux>.dz-img{position:absolute;top:50%;left:2px;width:26px;height:26px;margin-top:-13px}
.dz-flux .wagon{position:absolute;top:calc(50% + 14px);left:4px;width:22px;height:14px}
.dz-flux.marche .wagon{animation:dz-roule var(--v,1s) linear infinite}
.dz-flux:not(.marche) .wagon{display:none}
.dz-commandes{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:flex-start}
.dz-commandes .dz-go{flex:1 1 220px}
.dz-carte{background:#fff;border:1px solid #cdd8e4;border-radius:16px;padding:12px;margin:10px 0}
.dz-table{overflow-x:auto}.dz.dz table{border-collapse:collapse;width:100%;font-size:.88rem}
.dz.dz td,.dz.dz th{border:1px solid #cdd8e4;padding:5px 7px;text-align:left;background:#fff;color:#14213a}
.dz-notions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:0;list-style:none}
.dz-notions li{background:#f1f5f9;border-radius:10px;padding:8px}
.dz.pause *{animation-play-state:paused!important}
.dz.dz.produit [data-a="ajouter"],.dz.dz.produit .dz-machine details,.dz.dz.produit .dz-machine button,.dz.dz.produit .dz-machine.absente,.dz.dz.produit .dz-commande,.dz.dz.produit .dz-directeur{display:none}
@media(max-width:860px){
 .dz.produit .dz-atelier{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px}
 .dz.produit .dz-flux{display:none}.dz.produit .dz-equipe{min-height:44px}.dz.dz.produit .dz-equipe button{width:30px;min-width:30px;height:44px}
 .dz.produit .dz-machine .dz-img{height:36px}.dz.produit .dz-poste-art,.dz.produit .dz-rayon>.dz-img{display:none}.dz.produit .dz-rayon{min-height:30px}
}
.dz.calme *{animation:none!important}
@keyframes dz-bosse{to{transform:translateY(-4px)}}
@keyframes dz-vibre{to{transform:translateX(2px)}}
@keyframes dz-spin{to{transform:rotate(360deg)}}
@keyframes dz-roule{from{transform:translateX(-8px);opacity:0}30%{opacity:1}to{transform:translateX(10px);opacity:0}}
@keyframes dz-descend{from{transform:translateY(-10px);opacity:0}30%{opacity:1}to{transform:translateY(10px);opacity:0}}
@media(max-width:860px){
 .dz-atelier{grid-template-columns:minmax(0,1fr)}
 .dz-flux{height:34px;min-height:34px}.dz-flux>.dz-img{left:50%;margin-left:-13px;transform:rotate(90deg)}
 .dz-flux .wagon{left:calc(50% + 20px);top:10px}.dz-flux.marche .wagon{animation-name:dz-descend}
 .dz-bandeau b{font-size:.98rem}.dz-bandeau span{font-size:.64rem}
 .dz-rayon{min-height:70px}.dz-notions{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){.dz *{animation:none!important}}`;

  const nb=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2});
  const eur=x=>nb(x)+' €';
  const deux=x=>x==null?'—':x.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const tas=(n,id,par)=>Array.from({length:Math.min(40,Math.ceil(n/par))},()=>A.image(id)).join('');
  const posteDe=k=>M.MACHINES[k].poste;
  const equipe=c=>M.POSTS.map(p=>c.workers.filter(w=>w.post===p).length).join(' / ');
  const equipements=c=>Object.keys(M.MACHINES).filter(k=>c.machines[k].bought).map(k=>M.MACHINES[k].nom+(M.operator(c,k)?'':' (sans opérateur)')).join(', ')||'Aucun';
  const formations=c=>M.POSTS.slice(1).map(p=>{const n=c.workers.filter(w=>w.skill===p).length;return n?n+' '+POSTE[p].toLowerCase():'';}).filter(Boolean).join(', ')||'Aucune';

  function monter(root,hote){
    const etat=DZ.etat.create(hote.saved,hote.persist), s=etat.s;
    const systemeCalme=!!G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let pas=s.tutorialDone?null:0, vu=s.tutorialDone?99:0, choisi=null, lancement=null, pause=false, confirmation=false;
    let bilan=null, messages=[], comparer=[];
    root.innerHTML='<div class="dz"><style>'+CSS+'</style><p>Simulation · Données fictives · budget pédagogique simplifié</p>'+
      '<div class="dz-bandeau" data-zone="bandeau"></div><progress class="dz-jour" max="1" value="0" aria-label="Journée de production de 8 heures"></progress>'+
      '<div data-directeur></div><div data-jeu></div><div data-bilan></div><div data-carnet></div>'+
      '<section class="dz-carte" data-rapport><h2>Mon rapport à la direction</h2><label>Compare deux de tes organisations et justifie celle que tu retiens<textarea rows="3" maxlength="1800" data-note>'+esc(hote.note)+'</textarea></label>'+
      '<button data-a="terminer">Terminer la simulation</button><p role="status" data-check></p></section><small role="status" data-sauvegarde></small></div>';
    const dz=root.querySelector('.dz'), $=q=>dz.querySelector(q);
    const verrou=()=>!!lancement;

    function bandeau(c,h,done){
      const r=M.evaluate(c), temps=8-h, min=Math.round(temps*60);
      $('.dz-bandeau').innerHTML='<div><span>Objectif</span><b>120</b><span>pupitres</span></div>'+
        '<div class="'+(r.remaining<0?'alerte':'')+'"><span>Budget restant</span><b>'+eur(r.remaining)+'</b><span>sur 1 800 €</span></div>'+
        '<div><span>Effectif</span><b>'+r.staff+' / 10</b><span>salariés</span></div>'+
        '<div><span>Temps disponible</span><b>'+Math.floor(min/60)+' h '+String(min%60).padStart(2,'0')+'</b><span>sur 8 h</span></div>'+
        '<div><span>Production</span><b data-production>'+done+'</b><span>terminés</span></div>';
    }
    function directeur(){
      let h='';
      if(pas!==null){
        const d=D.tutoriel[pas];
        h=A.image('directeur',d.expression)+'<div class="dz-bulle"><h3>Le directeur de production · '+(pas+1)+' / '+D.tutoriel.length+'</h3><p aria-live="polite">« '+d.texte+' »</p><p class="comment">'+d.comment+'</p><div class="dz-actions">'+
          '<button data-a="precedent" '+(pas?'':'disabled')+'>← Précédent</button><button data-a="suivant">'+(pas===D.tutoriel.length-1?'À moi de jouer':'Suivant →')+'</button>'+
          (s.tutorialDone?'<button data-a="fermer">Fermer l’aide</button>':'')+'</div></div>';
      }else{
        const liste=messages.length?messages:[{e:'explique',t:'Observe ton atelier, puis décide. Je reste là si tu veux revoir les explications.'}];
        h=A.image('directeur',liste[0].e)+'<div class="dz-bulle" aria-live="polite">'+liste.map(m=>'<p>« '+m.t+' »</p>').join('')+'<div class="dz-actions"><button data-a="aide">Aide du directeur</button></div></div>';
      }
      $('[data-directeur]').innerHTML='<div class="dz-directeur">'+h+'</div>';
    }
    const quand=(n,html)=>vu>=n?html:'';
    function choix(w){
      if(choisi!==w.id||verrou()) return '';
      const c=s.config, cle=Object.keys(M.MACHINES).find(k=>posteDe(k)===w.post), m=c.machines[cle], opere=m.op===w.id;
      return '<div class="dz-choix" role="group" aria-label="Décisions pour ce salarié"><b>Salarié '+w.id+(w.skill?' · formé '+POSTE[w.skill].toLowerCase():'')+(opere?' · opérateur':'')+'</b>'+
        M.POSTS.filter(p=>p!==w.post).map(p=>'<button data-a="vers" data-p="'+p+'">Déplacer vers '+POSTE[p].toLowerCase()+'</button>').join('')+
        (w.skill?'<button data-a="deformer">Annuler sa formation</button>':M.TRAINED[w.post]?quand(5,'<button data-a="former">Former · 60 € ('+nb(M.MANUAL[w.post])+' → '+nb(M.TRAINED[w.post])+' /h)</button>'):'<small>Aucune formation n’est proposée à la découpe.</small>')+
        (w.skill&&w.skill!==w.post?'<small>Sa formation ne sert pas à ce poste.</small>':'')+
        (m.bought?(opere?'<button data-a="quitter">Arrêter d’utiliser la machine</button>':'<button data-a="operer" data-k="'+cle+'">Utiliser : '+M.MACHINES[cle].nom+'</button>'):'')+
        '<button data-a="retirer">Retirer de l’atelier</button><button data-a="annuler">Fermer</button></div>';
    }
    function machine(cle){
      const d=M.MACHINES[cle], m=s.config.machines[cle], op=M.operator(s.config,cle);
      return '<div class="dz-machine'+(m.bought?'':' absente')+'" data-zone="machines" data-m="'+cle+'"><b>'+d.nom+'</b>'+(m.bought?A.image('machine.'+cle,op?'active':'inactive'):'')+
        '<details><summary>Fiche · '+d.prix+' €</summary><div class="dz-fiche">Fonction : '+d.fonction+'<br>Poste : '+POSTE[d.poste]+'<br>Prix : '+d.prix+' €<br>Capacité : '+d.capacite+' /h avec opérateur, 0 sans<br>Opérateur nécessaire : 1 salarié<br>Limites : '+d.limite+'</div></details>'+
        (m.bought?'<small>'+(op?'Opérateur : salarié '+op.id:'⚠ Sans opérateur : inactive')+'</small>'+(op?'':'<button data-a="affecter" data-k="'+cle+'">Affecter un opérateur</button>')+'<button data-a="vendre" data-k="'+cle+'">Retirer la machine</button>':
          '<button data-a="acheter" data-k="'+cle+'">Acheter</button>')+'</div>';
    }
    function jeu(){
      const c=s.config, r=M.evaluate(c);
      const flux=i=>'<div class="dz-flux" data-flux="'+i+'">'+A.image('flux')+'<span class="wagon">'+A.image(['panneau','piece.decoupee','pupitre.assemble','pupitre.fini'][i])+'</span></div>';
      const poste=(p,i)=>{
        const gens=c.workers.filter(w=>w.post===p), cle=Object.keys(M.MACHINES).find(k=>posteDe(k)===p), op=M.operator(c,cle);
        return '<section class="dz-zone" data-poste="'+p+'" data-zone="postes" aria-label="'+POSTE[p]+'"><h3>'+(i+2)+' · '+POSTE[p]+(i===2?' et contrôle':'')+'</h3><small>Capacité : <b>'+nb(r.cap[i])+' /h</b></small>'+
          '<div class="dz-etat" data-etat></div>'+(i?'<div class="dz-attente" data-attente aria-hidden="true"></div>':'')+
          '<div class="dz-equipe" data-zone="salaries">'+gens.map(w=>'<button draggable="'+(vu>=3&&!verrou())+'" data-a="choisir" data-id="'+w.id+'" data-worker="'+w.id+'" aria-pressed="'+(choisi===w.id)+'" aria-label="Salarié '+w.id+', '+POSTE[p]+(w.skill?', formé':'')+(op===w?', opérateur':'')+'">'+A.image(w.skill?'salarie.forme':'salarie',op===w?'operateur':'attente')+'</button>').join('')+'</div>'+
          '<div class="dz-poste-art" style="height:30px">'+A.image('poste',p)+'</div>'+gens.map(choix).join('')+
          quand(3,'<button data-a="ajouter" data-p="'+p+'" data-zone="salaries">+ Salarié · 160 €</button>')+quand(4,machine(cle))+'</section>';
      };
      const commande=(d,t)=>'<button data-a="panneaux" data-d="'+d+'" aria-label="'+(d>0?'Commander '+d+' panneaux de plus':'Commander '+(-d)+' panneaux de moins')+'" '+((d<0&&!c.panels)||(d>0&&c.panels>=100)?'disabled':'')+'>'+t+'</button>';
      $('[data-jeu]').innerHTML='<div class="dz-atelier" data-zone="atelier">'+A.image('decor.atelier')+
        '<section class="dz-zone" data-zone="stock" aria-label="Stock de matières premières"><h3>1 · Matières</h3><div class="dz-rayon">'+A.image('zone.stockage','matieres')+'<div class="dz-pile" data-pile aria-hidden="true"></div></div><div class="dz-etat" data-reste></div>'+
        quand(6,'<div class="dz-commande"><small>Commande supplémentaire (3 € pièce)</small><output><b>'+c.panels+'</b> panneaux · '+eur(c.panels*3)+'</output><div class="dz-actions" style="justify-content:center">'+commande(-10,'−10')+commande(-1,'−1')+commande(1,'+1')+commande(10,'+10')+'</div></div>')+'</section>'+
        flux(0)+M.POSTS.map((p,i)=>poste(p,i)+flux(i+1)).join('')+
        '<section class="dz-zone" aria-label="Stock de produits terminés"><h3>5 · Produits finis</h3><div class="dz-rayon">'+A.image('zone.stockage','finis')+'<div class="dz-pile" data-finis aria-hidden="true"></div></div><div class="dz-etat" data-fini></div><small data-encours></small></section></div>'+
        (confirmation?'<section class="dz-carte" data-confirmation tabindex="-1"><h2>Valider ce plan ?</h2><p>Salaires '+eur(r.cost.wages)+' · machines '+eur(r.cost.machines)+' · formation '+eur(r.cost.training)+' · panneaux '+eur(r.cost.panels)+'<br><b>Total engagé : '+eur(r.cost.total)+'</b> · reste '+eur(r.remaining)+'</p>'+
          (r.idleMachines.length?'<p>⚠ Une machine achetée n’a pas d’opérateur.</p>':'')+(r.emptyPosts.length?'<p>⚠ Un poste n’a aucun salarié.</p>':'')+
          '<div class="dz-actions"><button class="dz-go" data-a="confirmer">Confirmer et produire</button><button data-a="revenir">Modifier mon plan</button></div></section>':'')+
        '<div class="dz-commandes" data-zone="lancer">'+(verrou()?'<button data-a="pause">'+(pause?'▶ Reprendre':'⏸ Pause')+'</button><button data-a="abreger">Aller à la fin de la journée</button><small>La configuration est verrouillée pendant la production.</small>':
          quand(7,'<button class="dz-go" data-a="lancer">▶ Lancer la production</button><button data-a="recommencer">↺ Recommencer la commande</button>'+(s.attempts.length?'<button data-a="resultats">Consulter les résultats</button><button data-a="tentatives">Tentatives précédentes ('+s.attempts.length+')</button>':'')+
          '<button data-a="calme" aria-pressed="'+s.reduced+'">Animation réduite : '+(s.reduced?'oui':'non')+'</button>'))+'</div>';
      if(pas!==null){
        const z=D.tutoriel[pas].zone;
        dz.querySelectorAll('.surligne').forEach(e=>e.classList.remove('surligne'));
        dz.querySelectorAll('[data-zone="'+z+'"]').forEach(e=>e.classList.add('surligne'));
      }else dz.querySelectorAll('.surligne').forEach(e=>e.classList.remove('surligne'));
    }
    // Représentation de l'atelier à l'instant t (0 à 1) d'après le moteur.
    function instant(t,enCours){
      const c=s.config, h=8*t, f=M.flow(c,h), r=M.evaluate(c), made=[f.cut,f.built,f.done], avant=M.flow(c,Math.max(0,h-.25));
      const debit=[f.cut-avant.cut,f.built-avant.built,f.done-avant.done].map(x=>Math.max(0,x));
      bandeau(c,h,f.done);
      $('.dz-jour').value=t;
      $('[data-pile]').innerHTML=tas(f.stockLeft,'panneau',5);
      $('[data-reste]').textContent=f.stockLeft+' panneaux en stock';
      $('[data-finis]').innerHTML=tas(f.done,'pupitre.fini',5);
      $('[data-fini]').textContent=f.done+' pupitres terminés';
      const encours=r.stock-f.stockLeft-f.done;
      $('[data-encours]').textContent=encours?encours+' engagés mais non terminés':'';
      M.POSTS.forEach((p,i)=>{
        const zone=$('[data-poste="'+p+'"]'), attente=i?f.queues[i-1]:0, gens=c.workers.some(w=>w.post===p);
        let etat=gens?'Prêt':'Aucun salarié : poste à l’arrêt', actif=false, goulot=false;
        if(t>0&&gens){
          const matiere=i?made[i-1]-made[i]:f.stockLeft, plein=Math.floor(f.cap[i]*.25+1e-9);
          actif=enCours&&debit[i]>0;
          if(i===0&&!f.stockLeft) etat='À l’arrêt : plus de panneaux';
          else if(i&&!matiere&&debit[i]<plein) etat=debit[i]?'Ralenti : attend des pièces':'En attente de pièces';
          else etat=enCours?'Au travail':'Journée terminée';
          if(attente>=3){etat='Débordé : '+attente+' en attente';goulot=true;}
          if(t===1){
            const usage=Math.round(100*made[i]/(8*f.cap[i]||1));
            etat=made[i]+' traités · capacité utilisée à '+usage+' %'+(usage<90?' (sous-utilisé)':'');
            goulot=r.limiting.includes(p)&&r.limiting.length<3&&!r.stockLimited;
          }
        }
        zone.querySelector('[data-etat]').textContent=etat;
        zone.classList.toggle('goulot',goulot);
        if(i) zone.querySelector('[data-attente]').innerHTML=tas(attente,EN_ATTENTE[i],3);
        zone.querySelectorAll('.dz-equipe .dz-img').forEach(e=>e.classList.toggle('bosse',actif));
        zone.querySelector('.dz-machine')?.classList.toggle('active',actif&&!!M.operator(c,zone.querySelector('.dz-machine').dataset.m));
      });
      dz.querySelectorAll('[data-flux]').forEach(e=>{
        const i=+e.dataset.flux, q=i<3?debit[i]:debit[2];
        e.classList.toggle('marche',enCours&&q>0);
        if(q) e.style.setProperty('--v',Math.max(.35,4/q).toFixed(2)+'s');
      });
    }
    function tableauBilan(){
      if(!bilan) return '';
      const c=bilan.config, r=M.evaluate(c);
      const lignes=[['Commande','120 pupitres'],['Production réalisée',r.output+' pupitres'],['Commande honorée',r.success?'Oui':'Non'],['Budget initial','1 800 €'],['Dépenses engagées',eur(r.cost.total)],['Budget restant',eur(r.remaining)],['Effectif mobilisé',r.staff+' salariés'],['Heures de travail',r.hours+' h'],['Productivité horaire',r.productivity==null?'—':deux(r.productivity)+' pupitre(s) par heure'],['Coût engagé par pupitre',r.unitCost==null?'Aucun pupitre terminé':deux(r.unitCost)+' €']];
      const operes=Object.keys(M.MACHINES).filter(k=>M.operator(c,k));
      return '<section class="dz-carte" tabindex="-1" data-resultats><h2>Bilan de la tentative '+bilan.n+' · '+(r.success?'commande honorée':'commande non honorée')+'</h2><div class="dz-table"><table><tbody>'+lignes.map(([a,b])=>'<tr><th scope="row">'+a+'</th><td>'+b+'</td></tr>').join('')+'</tbody></table></div>'+
        '<details><summary>Ce que tes décisions montrent en économie</summary><ul class="dz-notions">'+D.notions(r,c,operes).map(([a,b])=>'<li><b>'+a+'</b><br>'+b+'</li>').join('')+'</ul></details></section>';
    }
    function carnet(){
      const liste=s.attempts.filter(a=>a!==lancement?.tentative).map(a=>({...a,r:M.evaluate(a.config)}));
      if(!liste.length) return '';
      const ok=liste.filter(a=>a.r.success);
      const moins=ok.length?Math.min(...ok.map(a=>a.r.cost.total)):null, mieux=ok.length?Math.max(...ok.map(a=>a.r.productivity)):null;
      const champs=a=>[['Effectif (D / A / F)',a.r.staff+' ('+equipe(a.config)+')'],['Équipements',equipements(a.config)],['Formations',formations(a.config)],['Panneaux commandés',a.config.panels],['Production',a.r.output],['Dépenses',eur(a.r.cost.total)],['Productivité',deux(a.r.productivity)],['Résultat',a.r.success?'Réussite':'Échec']];
      if(!comparer.length||!liste.some(a=>a.n===comparer[0])) comparer=[liste.at(-2)?.n??liste[0].n,liste.at(-1).n];
      const [x,y]=comparer.map(n=>liste.find(a=>a.n===n)||liste.at(-1));
      const select=(i,v)=>'<select data-comparer="'+i+'" aria-label="Tentative à comparer '+(i+1)+'">'+liste.map(a=>'<option value="'+a.n+'" '+(a.n===v.n?'selected':'')+'>Tentative '+a.n+'</option>').join('')+'</select>';
      return '<section class="dz-carte" data-journal><h2 tabindex="-1">Carnet de production</h2><div class="dz-table"><table><thead><tr><th>N°</th>'+champs(liste[0]).map(c=>'<th>'+c[0]+'</th>').join('')+'</tr></thead><tbody>'+
        liste.slice().reverse().map(a=>'<tr><th scope="row">'+a.n+(a.r.success&&a.r.cost.total===moins?'<small>★ réussie la moins coûteuse</small>':'')+(a.r.success&&a.r.productivity===mieux?'<small>★ réussie la plus productive</small>':'')+'</th>'+champs(a).map(c=>'<td>'+c[1]+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
        (liste.length>1?'<h3>Comparer deux stratégies</h3><div class="dz-table"><table><thead><tr><th></th><th>'+select(0,x)+'</th><th>'+select(1,y)+'</th></tr></thead><tbody>'+champs(x).map((c,i)=>{const d=champs(y)[i][1];return '<tr><th scope="row">'+c[0]+(c[1]===d?'':' ≠')+'</th><td>'+c[1]+'</td><td>'+d+'</td></tr>';}).join('')+'</tbody></table></div>':'')+'</section>';
    }
    function afficher(){
      const avant=N.positions(dz);
      dz.classList.toggle('calme',s.reduced||systemeCalme);
      dz.classList.toggle('produit',verrou());
      directeur();jeu();
      instant(bilan&&!verrou()?1:0,false);
      $('[data-bilan]').innerHTML=tableauBilan();
      $('[data-carnet]').innerHTML=carnet();
      N.deplacer(dz,avant,s.reduced||systemeCalme);
    }
    function finProduction(){
      const t=lancement.tentative;
      lancement=null;pause=false;dz.classList.remove('pause');
      bilan=t;comparer=[];
      const r=M.evaluate(t.config);
      messages=D.retour(r,t.config,M.uselessMachines(t.config),M.MACHINES);
      afficher();
      $('[data-resultats]').focus({preventScroll:true});
      $('[data-directeur]').scrollIntoView({block:'center'});
    }
    function produire(){
      const r=M.evaluate(s.config);
      confirmation=false;
      if(!r.launchable){messages=[{e:'inquiet',t:D.blocage(r)}];return afficher();}
      etat.record();
      bilan=null;choisi=null;messages=[{e:'explique',t:'La journée commence. Observe où les pièces circulent et où elles s’accumulent.'}];
      lancement={tentative:s.attempts.at(-1)};
      afficher();
      $('.dz-atelier').scrollIntoView({block:'start'});
      const calme=s.reduced||systemeCalme;
      lancement.anim=N.cycle({reduit:calme,vivant:()=>dz.isConnected,image:t=>instant(t,!calme&&t<1),fin:finProduction});
      $('[data-a="pause"]').focus({preventScroll:true});
    }
    const modifie=()=>{bilan=null;confirmation=false;messages=[];};
    function agir(b){
      const a=b.dataset.a, id=choisi;
      if(a==='terminer'){$('[data-check]').textContent=hote.terminer(s.attempts);return;}
      if(a==='pause'){pause=!pause;lancement.anim.pause(pause);dz.classList.toggle('pause',pause);b.textContent=pause?'▶ Reprendre':'⏸ Pause';return;}
      if(a==='abreger') return lancement.anim.terminer();
      if(verrou()) return;
      let cible=null;
      if(a==='suivant'){
        if(pas===D.tutoriel.length-1){pas=null;vu=99;etat.set('tutorialDone',true);}
        else {pas++;vu=Math.max(vu,pas);}
      }else if(a==='precedent') pas=Math.max(0,pas-1);
      else if(a==='fermer') pas=null;
      else if(a==='aide') pas=0;
      else if(a==='choisir'){choisi=choisi===+b.dataset.id?null:+b.dataset.id;cible='[data-worker="'+b.dataset.id+'"]';}
      else if(a==='annuler'){cible='[data-worker="'+id+'"]';choisi=null;}
      else if(a==='lancer'){
        const r=M.evaluate(s.config);
        if(r.launchable){confirmation=true;cible='[data-confirmation]';}else messages=[{e:'inquiet',t:D.blocage(r)}];
      }else if(a==='revenir'){confirmation=false;cible='[data-a="lancer"]';}
      else if(a==='confirmer') return produire();
      else if(a==='recommencer'){etat.do('reset');modifie();choisi=null;cible='[data-a="lancer"]';}
      else if(a==='resultats'){bilan=bilan||s.attempts.at(-1);cible='[data-resultats]';}
      else if(a==='tentatives') cible='[data-journal] h2';
      else if(a==='calme'){etat.set('reduced',!s.reduced);cible='[data-a="calme"]';}
      else {
        modifie();
        if(a==='ajouter'){
          const n=etat.do('add',b.dataset.p);
          if(n===false) messages=[{e:'inquiet',t:'Dix salariés au maximum : l’atelier ne peut pas en accueillir davantage.'}];
          cible='[data-a="ajouter"][data-p="'+b.dataset.p+'"]';
        }else if(a==='vers'){etat.do('move',id,b.dataset.p);cible='[data-worker="'+id+'"]';}
        else if(a==='retirer'){etat.do('remove',id);choisi=null;cible='[data-a="lancer"]';}
        else if(a==='former'){etat.do('train',id);cible='[data-a="deformer"]';}
        else if(a==='deformer'){etat.do('untrain',id);cible='[data-a="former"]';}
        else if(a==='operer'){etat.do('operate',id,b.dataset.k);cible='[data-a="quitter"]';}
        else if(a==='quitter'){etat.do('leave',id);cible='[data-worker="'+id+'"]';}
        else if(a==='acheter'){etat.do('buy',b.dataset.k);cible='[data-a="affecter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='vendre'){etat.do('sell',b.dataset.k);cible='[data-a="acheter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='affecter'){
          const w=s.config.workers.find(w=>w.post===posteDe(b.dataset.k));
          if(w){etat.do('operate',w.id,b.dataset.k);cible='[data-worker="'+w.id+'"]';}
          else messages=[{e:'inquiet',t:'Il faut d’abord un salarié à ce poste pour faire fonctionner la machine.'}];
        }else if(a==='panneaux'){etat.do('panels',s.config.panels+ +b.dataset.d);cible='[data-a="panneaux"][data-d="'+b.dataset.d+'"]';}
      }
      afficher();
      if(cible){const e=$(cible);if(e&&!e.disabled){e.focus({preventScroll:true});if(/resultats|journal|confirmation/.test(cible)) e.scrollIntoView({block:'center'});}}
      if(['suivant','precedent','aide'].includes(a)&&pas!==null) $('.surligne')?.scrollIntoView({block:'nearest'});
      if(['suivant','precedent','aide'].includes(a)) $('[data-a="'+(pas===null?'aide':a==='precedent'&&!pas?'suivant':a==='aide'?'suivant':a)+'"]')?.focus({preventScroll:true});
    }
    dz.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b&&!b.disabled) agir(b);});
    dz.addEventListener('change',e=>{if(e.target.dataset.comparer!==undefined){comparer[+e.target.dataset.comparer]=+e.target.value;$('[data-carnet]').innerHTML=carnet();$('[data-comparer="'+e.target.dataset.comparer+'"]').focus({preventScroll:true});}});
    dz.addEventListener('input',e=>{if(e.target.matches('[data-note]')) hote.noter(e.target.value);});
    // Glisser-déposer facultatif : les boutons restent l'alternative complète.
    dz.addEventListener('dragstart',e=>{const w=e.target.closest?.('[data-worker]');if(w&&!verrou()) e.dataTransfer.setData('text/plain',w.dataset.worker);});
    dz.addEventListener('dragover',e=>{const z=e.target.closest?.('[data-poste]');if(z&&!verrou()){e.preventDefault();z.classList.add('cible');}});
    dz.addEventListener('dragleave',e=>e.target.closest?.('[data-poste]')?.classList.remove('cible'));
    dz.addEventListener('drop',e=>{
      const z=e.target.closest?.('[data-poste]'), id=+e.dataTransfer.getData('text/plain');
      if(!z||!id||verrou()||vu<3) return;
      e.preventDefault();if(etat.do('move',id,z.dataset.poste)) modifie();afficher();
    });
    afficher();
    return {etat};
  }
  DZ.ui={monter};
})(typeof window!=='undefined'?window:globalThis);
// ATELIER:FIN
const Workshops=(()=>{
  const names={4:'L’Atelier des possibles',5:'La Manufacture des chiffres',6:'Le Grand Partage'};
  const fmt=x=>x==null?'—':x.toLocaleString('fr-FR',{maximumFractionDigits:2});
  const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  function hasTrace(text){
    const words=String(text||'').normalize().toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
    const chars=words.join('');
    return chars.length>=8&&new Set(chars).size>=3&&new Set(words).size>=2&&
      !/(.)\1{4,}|^(.{1,4})\2{2,}$/u.test(chars);
  }
  const key=n=>'eduvision-m009-immersion-v1-'+n;
  const memory=new Map();
  function load(n){
    if(memory.has(n)) return memory.get(n);
    let s;
    try{
      s=JSON.parse(localStorage.getItem(key(n))||'{}');
      if(!s||typeof s!=='object'||Array.isArray(s)) throw Error();
      if(n===4){
        M009.cycle(settings(s));
        for(const plan of s.runs??[]) M009.cycle(plan);
      }
      if(n===6){
        M009.share(100,Number(s.initial||60));
        M009.share(110,Number(s.next||66));
      }
    }catch{s={unreadable:true};}
    memory.set(n,s);
    return s;
  }
  const sprite=k=>'<img alt="" class="m9sprite" src="m009/web/sprites/'+k+'.webp">';
  const vignette=k=>'<img alt="" class="m9thumb" src="m009/web/vignettes/'+k+'.webp">';
  function page(n){
    if(n===4) return '<div data-dz></div>';
    const d=Lessons009[n],a=d.art;
    const zone=(z,i,point)=>'<button data-zone="'+i+'" aria-label="'+esc(z.label)+'" '+
      (point?'style="left:'+100*z.anchor[0]+'%;top:'+100*z.anchor[1]+'%"':'')+'>'+(i+1)+(point?'':' · '+esc(z.label))+'</button>';
    return '<p>Simulation · Données fictives</p><div class="m9layout"><aside><div class="m9scene"><img src="m009/'+a.scene+'" alt="'+esc(a.alt)+'">'+
      a.zones.map((z,i)=>zone(z,i,true)).join('')+'</div><div class="m9zones">'+a.zones.map((z,i)=>zone(z,i,false)).join('')+'</div>'+
      '<h2>Missions</h2>'+d.immersion.missions.map((m,i)=>'<details><summary>'+(i+1)+' · '+esc(m.goal)+'</summary>'+m.rules.map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>').join('')+'</aside>'+
      '<section class="workshop w'+n+'"><div data-body></div><label>Ma justification<textarea maxlength="1800" data-field="note">'+esc(load(n).note)+'</textarea></label>'+
      '<button data-finish>Terminer les missions</button><p role="status" data-check></p><small role="status" data-storage></small></section></div>';
  }
  function remaining(n,s){
    if(n===4){
      const essais=(s.d2?.attempts||[]).map(a=>a.config), DZ=window.DZ;
      const machine=c=>Object.values(c.machines).some(m=>m.bought);
      if(!essais.some(c=>!machine(c)&&!c.workers.some(w=>w.skill))) return 'Lance une production sans machine ni formation.';
      if(!essais.some(machine)) return 'Lance une production avec une machine.';
      if(!essais.some(c=>{const r=DZ.moteur.evaluate(c);return r.output===r.stock&&r.stock<DZ.moteur.R.order;})) return 'Lance une production limitée par le stock de panneaux.';
    }
    if(n===5){
      if(!M009.chain.every((_,i)=>s['piece'+i])||!s.costs) return 'Classe les pièces et choisis les coûts de l’école.';
      if(!s.checked||!['va0','va1','va2','market','school','schoolVA','total','gdp'].every(k=>s[k]&&Number.isFinite(+s[k]))) return 'Renseigne tous les montants et vérifie ton bilan.';
      if(!s.unit||!s.price||!s.idh) return 'Change les deux indicateurs puis choisis une dimension de l’IDH.';
    }
    if(n===6){
      if(!s.initial||!s.next) return 'Essaie les deux répartitions.';
      if(!s.checked||!M009.households.every((rows,i)=>s['income'+i]&&rows.every((_,j)=>s['h'+i+j]))) return 'Classe les flux et compare les trois revenus.';
      if(!s.denom) return 'Compare les deux graphiques officiels et choisis le dénominateur.';
    }
    return hasTrace(s.note)?'':'Justifie ta comparaison par écrit (deux mots distincts et huit lettres ou chiffres minimum).';
  }
  const panel=(name,body)=>'<section><h2>'+name+'</h2>'+body+'</section>';
  const bar=(value,max)=>'<meter min="0" max="'+max+'" value="'+value+'" aria-label="'+fmt(value)+' sur '+fmt(max)+'"></meter>';
  const number=(s,k,label)=>'<label>'+label+'<input type="number" step="any" data-field="'+k+'" value="'+esc(s[k])+'"></label>';
  const action=(id,label)=>'<button data-action="'+id+'">'+label+'</button>';
  const options=(k,value,list)=>'<select data-field="'+k+'">'+list.map(([v,t])=>'<option value="'+v+'" '+(String(value)===String(v)?'selected':'')+'>'+t+'</option>').join('')+'</select>';
  const settings=s=>({cut:s.cut??2,assemble:s.assemble??2,finish:s.finish??2,machine:!!s.machine,training:!!s.training,stock:s.short?45:72});
  // Les quantités restent disponibles sous forme de texte à côté des graphiques.
  function strip(values,max){
    const colors=['#196d64','#d78a29','#47539b','#963c66'];
    let offset=0;
    const blocks=values.map((v,i)=>{
      const x=offset,width=300*v/max;
      offset+=width;
      return '<rect x="'+x+'" width="'+width+'" height="18" fill="'+colors[i]+'"/>';
    });
    return '<svg class="m9-strip" aria-hidden="true" viewBox="0 0 300 18">'+blocks.join('')+'</svg>';
  }
  function accounts(s){
    const fields=M009.chain.map(([name,p,c],i)=>vignette(['c05-ferme','c05-moulin','c05-boulangerie'][i])+sprite(['c05-ble','c05-farine','c05-pain'][i])+'<h3>'+name+'</h3><label>Quelle pièce représente les CI ?'+options('piece'+i,s['piece'+i],[['','Choisir…'],...[c,p].sort((a,b)=>i===1?a-b:b-a).map(v=>[v,v+' k€'])])+'</label>'+number(s,'va'+i,'VA · Production '+p+' et CI '+c)).join('');
    const comparisons=s.unit==='person';
    const values=[[345,10],[480,20]].map(([g,p])=>M009.indicator(comparisons?'person':'total',g,p));
    const volume=s.price==='volume', year=volume?362.25:379.5;
    return panel('Chaîne de production · k€','<p>Production − consommations intermédiaires (CI). Le moulin utilise 100 de grain et la boulangerie 180 de farine. Les autres CI sont importées.</p>'+
      fields+number(s,'market','VA de la chaîne'))+
      panel('École gratuite','<p>CI importées 25 · Rémunérations 90 · Consommation de capital fixe 10 · Autres impôts nets sur la production 0.</p>'+
      vignette('c05-ecole')+'<label>Coûts de production'+options('costs',s.costs,[['','Choisir…'],['ci','CI seules'],['all','CI, rémunérations et capital consommé'],['salary','Rémunérations seules']])+'</label>'+(s.costs?strip([25,90,10],125):'')+number(s,'school','Production non marchande')+number(s,'schoolVA','VA de l’école'))+
      panel('Publier le bilan',number(s,'total','Somme des quatre VA')+number(s,'gdp','PIB · Impôts sur les produits 20, subventions 5')+
        action('publish','Vérifier mon bilan')+'<div role="status" data-result></div>')+
      panel('Salle des indicateurs · autre série','<p>A · 345 Md€ pour 10 millions d’habitants<br>B · 480 Md€ pour 20 millions</p><label>Comparer'+
        options('unit',s.unit,[['total','PIB (Md€)'],['person','PIB par habitant (€)']])+'</label>'+
        values.map((v,i)=>'<p>'+['A','B'][i]+' · '+fmt(v)+(comparisons?' €/hab.':' Md€')+bar(v,Math.max(...values))+'</p>').join('')+
        '<label>A en N+1'+options('price',s.price,[['current','Prix courants'],['volume','Prix de N']])+'</label><p>'+fmt(year)+' Md€ · +'+fmt(M009.gain(345,year))+' %'+(volume?' en volume':' en valeur')+'</p><p>Justifie ton choix d’indicateur et précise une limite.</p><label>Dimension de l’IDH'+options('idh',s.idh,[['','Choisir…'],['health','Santé'],['education','Éducation'],['life','Niveau de vie']])+'</label>'+
        (s.idh?'<p>'+esc(Lessons009[5].notions.find(x=>x.term==='IDH').definition)+'</p>':''));

  }
  function distribution(s){
    function chart(va,wage){
      const r=M009.share(va,wage);
      const parts=[wage,5,r.surplus];
      return (r.valid?'':'<p>Ce choix ne respecte pas les deux contraintes.</p>')+'<h3>VA · '+va+' k€</h3>Montants sur 110 k€'+strip(parts,110)+
        'Parts sur 100 %'+strip(parts,va)+['Rémunérations','Autres impôts nets','EBE'].map((label,i)=>{
        const x=parts[i];
        return '<p class="m9-key">'+label+' · '+x+' k€ ('+fmt(100*x/va)+' %)</p>';
      }).join('');
    }
    const choose=(k,xs)=>'<label>Rémunérations en k€'+options(k,s[k],xs.map(x=>[x,x]))+'</label>';
    const margin=Lessons009[6].immersion.data.officialMargin;
    return panel('Négocier le partage','<p>Rémunérations, cotisations employeur incluses, ≥ 60 k€ · EBE ≥ 25 k€. L’EBE n’est pas le bénéfice net.</p>'+
      '<div class="comparison"><div>'+choose('initial',[60,65,70,55,75])+chart(100,Number(s.initial||60))+'</div><div>'+choose('next',[66,70])+chart(110,Number(s.next||66))+'</div></div><p>Que deviennent le montant et la part des rémunérations ?</p>')+
      panel('Trois foyers indépendants · €/mois','<p>Classe chaque montant une seule fois. Ces foyers ne représentent pas un budget public.</p>'+
        sprite('commun-dossier')+M009.households.map((rows,i)=>vignette('c06-foyer-'+'abc'[i])+'<h3>Foyer '+('ABC'[i])+'</h3>'+rows.map(([label,x],j)=>'<label>'+label+' · '+fmt(x)+options('h'+i+j,s['h'+i+j],[['','Choisir…'],[0,'Travail'],[3,'Patrimoine'],[4,'Revenu mixte'],[1,'Prélèvement'],[2,'Transfert']])+'</label>').join('')+number(s,'income'+i,'Revenu disponible')).join('')+
        action('compare','Comparer les écarts')+'<div role="status" data-result></div>')+
      panel('France · Insee',Lessons009[6].immersion.data.officialCharts.map(Course9.chart).join('')+
        '<label>Part des rémunérations des SNF · Quel total en Md€ ?'+options('denom',s.denom,[['','Choisir…'],['all','2 664,9'],['snf','1 543,8']])+'</label>'+
        (s.denom?'<p>'+(s.denom==='snf'?'VA des SNF':'Attention, ce total concerne tous les secteurs')+' · '+esc(Lessons009[6].immersion.missions[3].feedback)+'</p>'+Course9.chart({title:'Taux de marge',kind:'bar',headers:['Année',margin.unit],rows:margin.years.map((year,i)=>[year,margin.values[i]]),note:Lessons009[6].sources.find(x=>x.id===margin.sourceId).title}):''));

  }
  function feedback(n,s){
    if(n===5){
      const a=M009.accounts();
      if(Number(s.market)===580) return '580 additionne les productions. Le grain et la farine sont comptés plusieurs fois et les CI importées restent incluses.';
      if(M009.chain.some(([,p,c],i)=>Number(s['piece'+i])!==c)) return 'Vérifie les consommations intermédiaires de la chaîne.';
      if(s.costs!=='all') return 'Revois les trois coûts de la production non marchande.';
      const check={va0:a.values[0],va1:a.values[1],va2:a.values[2],market:a.market,school:a.school,schoolVA:a.schoolVA,total:a.total,gdp:a.gdp};
      const missing=Object.keys(check).filter(k=>!s[k]||Number(s[k])!==check[k]);
      if(missing.length) return 'À revoir : '+missing.map(k=>({va0:'ferme',va1:'moulin',va2:'boulangerie',market:'chaîne',school:'production de l’école',schoolVA:'VA de l’école',total:'VA totale',gdp:'PIB'})[k]).join(', ')+'.';
      return 'Bilan publié · 705 − 375 = '+a.total+' de VA. PIB = '+a.total+' + 20 − 5 = '+a.gdp+' k€.'+
        strip([...a.values,a.schoolVA],a.total)+'Ferme 80 · Moulin 60 · Boulangerie 90 · École 100';
    }
    const rows=M009.households.map(M009.income);
    for(const [i,items] of M009.households.entries()){
      if(items.some(([label,,type],j)=>s['h'+i+j]!==String(type||({'Revenu mixte':4,'Loyer':3,'Intérêts et dividendes':3}[label]||0)))) return 'Vérifie le classement du foyer '+'ABC'[i]+'.';
      if(Number(s['income'+i])!==rows[i].available) return 'Vérifie le revenu disponible du foyer '+'ABC'[i]+'.';
    }
    return rows.map((r,i)=>'<h3>Foyer '+'ABC'[i]+'</h3>Primaire · '+fmt(r.primary)+' €'+bar(r.primary,3400)+'Disponible · '+fmt(r.available)+' €'+bar(r.available,3400)).join('')+
      'Écart maximal avant redistribution : '+fmt(M009.gap(rows.map(r=>r.primary)))+' €. Après : '+fmt(M009.gap(rows.map(r=>r.available)))+' €. Résultat limité à ces trois foyers.';
  }
  function bind(root,n,complete){
    const s=load(n), body=root.querySelector('[data-body]'), status=root.querySelector('[data-storage]');
    const targets={5:['va0','va1','va2','school','market'],6:['initial','next','compare','h00','h10','h20']};
    const save=()=>{
      try{
        if(s.unreadable) throw Error();
        localStorage.setItem(key(n),JSON.stringify(s));
        status.textContent='Essai enregistré sur cet appareil.';
      }catch{status.textContent='Sauvegarde indisponible. Essai conservé en mémoire uniquement.';}
    };
    if(n===4){
      // Les anciens essais (runs, note) sont conservés ; le jeu enregistre sous s.d2.
      window.DZ.ui.monter(root.querySelector('[data-dz]'),{
        saved:s.d2,persist:jeu=>{s.d2=jeu;save4();},
        note:s.note,noter:texte=>{s.note=texte;save4();},
        terminer:()=>{const message=remaining(4,s);if(!message) complete();return message||'Missions réalisées · Résultat indépendant de la progression.';}
      });
      function save4(){
        const info=root.querySelector('[data-sauvegarde]');
        try{
          if(s.unreadable) throw Error();
          localStorage.setItem(key(4),JSON.stringify(s));
          if(info) info.textContent='Essai enregistré sur cet appareil.';
        }catch{if(info) info.textContent='Sauvegarde indisponible. Essai conservé en mémoire uniquement.';}
      }
      if(s.unreadable) root.querySelector('[data-sauvegarde]').textContent='Ancien essai illisible, conservé sans modification.';
      return;
    }
    root.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>{
      const k=targets[n][b.dataset.zone],el=body.querySelector('[data-field="'+k+'"],[data-action="'+k+'"]');
      el.scrollIntoView({block:'center'});el.focus({preventScroll:true});
    });
    root.querySelector('[data-finish]').onclick=()=>{
      const message=remaining(n,s);
      root.querySelector('[data-check]').textContent=message||'Missions réalisées · Résultat indépendant de la progression.';
      if(!message) complete();
    };
    function paint(){
      body.innerHTML=({5:accounts,6:distribution})[n](s);
      if(s.checked) body.querySelector('[data-result]').innerHTML=feedback(n,s);
    }
    const host=body.parentElement;
    host.oninput=event=>{
      const el=event.target,k=el.dataset.field;
      if(!k) return;
      s[k]=el.type==='checkbox'?el.checked:el.value;
      if(k!=='note'&&!['price','unit','initial','next','denom','idh'].includes(k)){
        delete s.checked;
        const result=body.querySelector('[data-result]');
        if(result) result.textContent='';
      }
      save();
    };
    host.onchange=event=>{
      const el=event.target;
      if(!el.matches('select,input[type=checkbox]')) return;
      const k=el.dataset.field;
      if(/^h[0-9]|^piece/.test(k)) return;
      paint();body.querySelector('[data-field="'+k+'"]').focus({preventScroll:true});
    };
    body.onclick=event=>{
      const id=event.target.dataset.action;
      if(!id) return;
      s.checked=true;save();
      body.querySelector('[data-result]').innerHTML=feedback(n,s);
    };
    paint();
    if(s.unreadable) status.textContent='Ancien essai illisible, conservé sans modification.';
  }
  return {names,page,bind,hasTrace};
})();
