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
/* 5 · Ressources graphiques (lot Atlas M012) et implantation. Aucun texte dans les images ; aucun calcul économique ici. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const SALARIES=Array.from({length:10},(_,i)=>'salarie-'+String(i+1).padStart(2,'0'));
  const NOMS_IMAGES=['decor-permanent','premier-plan',...SALARIES,
    'directeur-accueil','directeur-explication','directeur-inquietude','directeur-satisfaction',
    'etabli-decoupe','etabli-assemblage','etabli-finition',
    'scie-corps','scie-animation','station-assemblage-corps','station-assemblage-animation','ponceuse-corps','ponceuse-animation',
    'panneaux','pieces-decoupees','chariot-pupitres','pupitre-fini','camion-arriere','camion-avant'];
  // Hôte : window.DZ_IMAGES (table nom → URL, page autonome) ou window.DZ_BASE (dossier).
  const url=n=>(G.DZ_IMAGES&&G.DZ_IMAGES[n])||(G.DZ_BASE??'m009/atelier/')+n+'.webp';
  // Plateau 1600 × 900. Ancre = milieu du bord bas ; salariés = point d'appui (96,278) de la case.
  const grille=(x,y,cols,n,dx,dy)=>Array.from({length:n},(_,i)=>[x+(i%cols)*dx,y+Math.floor(i/cols)*dy]);
  const PLAN={
    etablis:{decoupe:[220,635],assemblage:[610,720],finition:[1170,450]},
    machines:{
      scie:{image:'scie',x:435,y:520,w:373.33,h:266.67,operateur:[300,559],nom:[455,255]},
      station:{image:'station-assemblage',x:900,y:620,w:226.67,h:240,operateur:[785,628],nom:[915,368]},
      ponceuse:{image:'ponceuse',x:900,y:410,w:180,h:260,operateur:[800,424],nom:[900,152]}
    },
    // Deux salariés par établi, placés derrière lui (décalage depuis le milieu du bord bas).
    places:{decoupe:[[-45,-33],[42,-29]],assemblage:[[-48,-46],[45,-44]],finition:[[-54,-56],[46,-58]]},
    // Établis de renfort : mêmes images, ajoutés quand un poste dépasse deux salariés.
    // Quatre emplacements suffisent : avec dix salariés au plus, il n'en faut jamais davantage.
    renforts:[[420,748],[848,818],[700,420],[1092,752]],
    preferences:{decoupe:[0,2,1,3],assemblage:[1,3,0,2],finition:[2,3,1,0]},
    centres:{stock:[170,400],decoupe:[350,600],assemblage:[780,680],finition:[1100,450],expedition:[1300,600]},
    etiquettes:{stock:[165,222],decoupe:[205,700],assemblage:[640,815],finition:[1290,480],expedition:[1275,745]},
    // Stocks : au plus 9 vignettes (18 pour les pupitres finis) ; le nombre exact est toujours écrit.
    stocks:{
      panneaux:{image:'panneaux',par:20,echelle:.68,places:grille(92,318,3,9,92,62)},
      decoupees:{image:'pieces-decoupees',par:20,echelle:.56,places:grille(545,500,3,9,78,42)},
      assembles:{image:'chariot-pupitres',par:20,echelle:.62,places:grille(1060,540,3,9,-20,38).map(([x,y],i)=>[x+(i%3)*64,y])},
      finis:{image:'pupitre-fini',par:10,echelle:.56,places:grille(1290,548,6,18,44,36)}
    },
    camion:{x:1435,y:450,echelle:.68},
    vues:{ensemble:[800,450,1600],stock:[240,380,520],decoupe:[350,540,640],assemblage:[770,610,620],finition:[1060,420,600],expedition:[1340,500,560]}
  };
  // Établis et places de travail des salariés manuels, déduits de la seule organisation.
  function implantation(config,operateurs){
    const postes=['decoupe','assemblage','finition'], pris=new Set(), etablis=[], places=new Map();
    for(const p of postes){
      const manuels=config.workers.filter(w=>w.post===p&&!operateurs.has(w.id));
      const liste=[PLAN.etablis[p]];
      for(let k=1;k<Math.ceil(manuels.length/2);k++){
        const i=PLAN.preferences[p].find(i=>!pris.has(i));pris.add(i);liste.push(PLAN.renforts[i]);
      }
      liste.forEach(([x,y],k)=>etablis.push({post:p,x,y,renfort:k>0}));
      manuels.forEach((w,n)=>{const [x,y]=liste[n>>1],[dx,dy]=PLAN.places[p][n%2];places.set(w.id,[x+dx,y+dy]);});
    }
    return {etablis,places};
  }
  DZ.ressources={SALARIES,NOMS_IMAGES,url,PLAN,implantation};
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
/* 7 · Scène animée : traduit l'état fourni par l'interface. Elle ne calcule aucun résultat économique. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const {ressources:R,moteur:M}=DZ;
  const P=R.PLAN;
  const FOND=n=>'url("'+R.url(n)+'")';
  const el=(cls,parent,tag='div')=>{const e=document.createElement(tag);e.className=cls;parent.appendChild(e);return e;};
  const boite=(e,x,y,w,h,z)=>{e.style.left=(x-w/2)+'px';e.style.top=(y-h)+'px';e.style.width=w+'px';e.style.height=h+'px';e.style.zIndex=Math.round(z??y);};

  function creer(fenetre,{surGlisser,calme,vivant}){
    const plateau=el('dz-plateau',fenetre);
    const image=(n,cls)=>{const i=el(cls,plateau,'img');i.alt='';i.draggable=false;i.src=R.url(n);return i;};
    image('decor-permanent','dz-plein');
    const sol=el('dz-sol',plateau);
    image('premier-plan','dz-plein dz-avant');
    const noms=el('dz-noms',plateau);

    const machines={}, piles={}, ouvriers=new Map(), modeles=new Map();
    // Sept établis au plus : les trois permanents et quatre renforts.
    const etabli=()=>{const e=el('dz-obj dz-etabli',plateau);e.hidden=true;return e;};
    const bancs=Array.from({length:7},etabli);
    for(const [k,d] of Object.entries(P.machines)){
      const corps=el('dz-obj',plateau), anim=el('dz-obj dz-anim',plateau), vide=el('dz-vide',sol), tag=el('dz-tag',noms);
      corps.style.backgroundImage=FOND(d.image+'-corps');anim.style.backgroundImage=FOND(d.image+'-animation');
      corps.dataset.machine=k;boite(corps,d.x,d.y,d.w,d.h);boite(anim,d.x,d.y,d.w,d.h);boite(vide,d.x,d.y,d.w*.75,70,0);
      tag.style.left=d.nom[0]+'px';tag.style.top=d.nom[1]+'px';
      machines[k]={corps,anim,vide,tag,marche:false};
    }
    for(const [k,d] of Object.entries(P.stocks)) piles[k]=d.places.map(([x,y])=>{const e=el('dz-obj',plateau);e.style.backgroundImage=FOND(d.image);boite(e,x,y,160*d.echelle,133.33*d.echelle);e.hidden=true;e.dataset.stock=k;return e;});

    // Camion : arrière, chargement, volet, avant.
    const camion=el('dz-obj dz-camion',plateau);camion.style.cssText='left:'+(P.camion.x-233.33)+'px;top:'+(P.camion.y-400)+'px;width:466.67px;height:400px;z-index:'+P.camion.y+';transform:scale('+P.camion.echelle+')';
    el('dz-couche',camion).style.backgroundImage=FOND('camion-arriere');
    const baie=el('dz-baie',camion);
    const cargaison=Array.from({length:12},(_,i)=>{const e=el('dz-colis',baie);e.style.backgroundImage=FOND('pupitre-fini');e.style.left=(58+(i%3)*36+Math.floor(i/3)*3)+'px';e.style.top=(230-Math.floor(i/3)*34+(i%3)*8)+'px';e.hidden=true;return e;});
    const volet=el('dz-volet',camion);
    el('dz-couche',camion).style.backgroundImage=FOND('camion-avant');

    const etiquettes={};
    for(const [z,[x,y]] of Object.entries(P.etiquettes)){const b=etiquettes[z]=el('dz-etiq',noms,'button');b.type='button';b.dataset.a='zone';b.dataset.z=z;b.style.left=x+'px';b.style.top=y+'px';}

    let choisi=null, echelle=1, horloge=0, avant=null, boucle=0, enPause=false;

    function modele(id){
      if(!modeles.has(id)){
        const pris=new Set(modeles.values());let m=(id-1)%10;
        for(let i=0;i<10&&pris.has(m);i++) m=(m+1)%10;
        modeles.set(id,m);
      }
      return modeles.get(id);
    }
    function ouvrier(w){
      const e=el('dz-obj dz-ouvrier',plateau), m=modele(w.id);
      e.dataset.worker=w.id;e.dataset.modele=m+1;e.style.backgroundImage=FOND(R.SALARIES[m]);
      const num=el('dz-num',e,'span'), b=el('dz-prise',e,'button');b.type='button';b.dataset.a='choisir';b.dataset.id=w.id;
      const o={e,num,b,x:null,y:null,tx:0,ty:0,pose:0,actif:false,operateur:false,drag:null,id:w.id};
      glisser(o);
      if(!calme()) e.animate([{opacity:0},{opacity:1}],{duration:350});
      return o;
    }
    function glisser(o){
      let d=null;
      const unites=e=>{const r=plateau.getBoundingClientRect();return [(e.clientX-r.left)*1600/r.width,(e.clientY-r.top)*900/r.height];};
      o.b.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button) return;d={x:e.clientX,y:e.clientY,bouge:false};o.b.setPointerCapture(e.pointerId);});
      o.b.addEventListener('pointermove',e=>{if(!d) return;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>8) d.bouge=true;if(d.bouge){const [u,v]=unites(e);o.drag=[u,v+90];demarrer();}});
      o.b.addEventListener('pointerup',e=>{const fin=d;d=null;if(!fin?.bouge) return;const [u,v]=unites(e);o.drag=null;o.b.dataset.glisse='1';surGlisser(o.id,u,v);demarrer();});
      o.b.addEventListener('pointercancel',()=>{d=null;o.drag=null;demarrer();});
    }

    /* vue = {config, tutoriel, choisi, zones:{z:{nom,detail,goulot}}, actifs:[bool×3], stocks:{panneaux,decoupees,assembles,finis},
       charges, camion:'quai'|'ferme'|'parti', volet:0..1, depart:0..1} */
    function montrer(v){
      const c=v.config;choisi=v.choisi;
      const presents=new Set(c.workers.map(w=>w.id));
      for(const [id,o] of ouvriers) if(!presents.has(id)){o.e.remove();ouvriers.delete(id);modeles.delete(id);}
      const operateurs=new Set(Object.keys(P.machines).map(k=>M.operator(c,k)?.id).filter(x=>x!=null));
      const plan=R.implantation(c,operateurs);
      bancs.forEach((e,i)=>{
        const b=plan.etablis[i];if(!b){e.hidden=true;return;}
        const cle=b.post+':'+b.x+':'+b.y;
        if(e.dataset.cle!==cle){e.dataset.cle=cle;e.dataset.post=b.post;e.style.backgroundImage=FOND('etabli-'+b.post);boite(e,b.x,b.y,300,186.67);if(b.renfort&&!calme()) e.animate([{opacity:0},{opacity:1}],{duration:350});}
        e.hidden=false;
      });
      c.workers.forEach(w=>{
        let o=ouvriers.get(w.id);if(!o){o=ouvrier(w);ouvriers.set(w.id,o);}
        const cle=Object.keys(P.machines).find(k=>M.MACHINES[k].poste===w.post), op=M.operator(c,cle)?.id===w.id;
        [o.tx,o.ty]=op?P.machines[cle].operateur:plan.places.get(w.id);
        if(o.x===null){o.x=o.tx;o.y=o.ty;}
        o.operateur=op;o.actif=v.actifs[M.POSTS.indexOf(w.post)];
        const forme=w.skill?'<i class="'+(w.skill===w.post?'':'inutile')+'">★</i>':'';
        const html=w.id+forme;if(o.num.dataset.h!==html){o.num.innerHTML=html;o.num.dataset.h=html;}
        o.e.classList.toggle('choisi',v.choisi===w.id);
        o.b.setAttribute('aria-pressed',v.choisi===w.id);
        o.b.setAttribute('aria-label','Salarié '+w.id+', '+w.post+(w.skill?', formé':'')+(op?', opérateur':''));
      });
      for(const [k,m] of Object.entries(machines)){
        const achat=c.machines[k].bought, op=!!M.operator(c,k), i=M.POSTS.indexOf(M.MACHINES[k].poste);
        m.marche=achat&&op&&v.actifs[i];
        m.corps.hidden=!achat;m.anim.hidden=!m.marche;m.vide.hidden=achat||v.tutoriel<4;
        m.tag.hidden=v.tutoriel<4;
        m.tag.textContent=!achat?'Emplacement libre':!op?'⚠ Sans opérateur':m.marche?'▶ En marche':'Prête, à l’arrêt';
        m.tag.className='dz-tag'+(!achat?' libre':!op?' alerte':m.marche?' marche':'');
      }
      for(const [k,els] of Object.entries(piles)){
        const n=v.stocks[k], nb=Math.min(els.length,Math.ceil(n/P.stocks[k].par));
        els.forEach((e,i)=>e.hidden=i>=nb);
      }
      cargaison.forEach((e,i)=>e.hidden=i>=Math.ceil(v.charges/10));
      volet.style.transform='scaleY('+v.volet+')';
      camion.style.transform='translate('+(v.depart*v.depart*520)+'px,'+(-v.depart*v.depart*150)+'px) scale('+P.camion.echelle+')';
      camion.style.opacity=v.camion==='parti'?0:1-Math.max(0,v.depart-.6)*2.5;
      camion.dataset.etat=v.camion;camion.dataset.charges=v.charges;
      for(const [z,b] of Object.entries(etiquettes)){
        const d=v.zones[z];const html='<b>'+d.nom+'</b><span>'+d.detail+'</span>';
        if(b.dataset.h!==html){b.innerHTML=html;b.dataset.h=html;}
        b.classList.toggle('goulot',!!d.goulot);b.dataset.zone=z==='stock'?'stock':'postes';
      }
      demarrer();
    }

    // Une seule boucle : elle s'arrête dès que plus rien ne bouge.
    function dessiner(dt){
      let encore=false;
      const fige=calme(), pas=Math.floor(horloge*5);
      for(const o of ouvriers.values()){
        const [tx,ty]=o.drag||[o.tx,o.ty], dx=tx-o.x, dy=ty-o.y, d=Math.hypot(dx,dy), s=o.drag||fige?d:Math.min(d,560*dt);
        if(d>.5){o.x+=dx/d*s;o.y+=dy/d*s;encore=true;}else{o.x=tx;o.y=ty;}
        const marche=d-s>1;
        let f=0;
        if(!marche&&o.actif&&!fige){f=o.operateur?5+Math.floor(pas/2)%2:1+(pas+o.id)%4;encore=true;}
        else if(!marche&&o.actif&&fige) f=o.operateur?5:1;
        o.pose=f;
        const st=o.e.style;st.left=(o.x-64)+'px';st.top=(o.y-185.33)+'px';st.zIndex=Math.round(o.drag?950:o.y);
        const pos=(f*100/6)+'% 0';if(st.backgroundPosition!==pos) st.backgroundPosition=pos;
      }
      for(const [k,m] of Object.entries(machines)) if(m.marche){
        const seq=k==='scie'?[0,1,2,3,3]:[0,1,2,3];
        const f=fige?1:seq[pas%seq.length];
        m.anim.style.backgroundPosition=(f*100/3)+'% 0';m.anim.dataset.image=f;
        if(!fige) encore=true;
      }
      return encore;
    }
    function tick(now){
      if(!vivant()){boucle=0;return;}
      const dt=Math.min(.05,(now-(avant??now))/1000);avant=now;
      if(!enPause) horloge+=dt;
      if(dessiner(enPause?0:dt)) boucle=requestAnimationFrame(tick);else{boucle=0;avant=null;}
    }
    function demarrer(){dessiner(0);if(!boucle&&!enPause){avant=null;boucle=requestAnimationFrame(tick);}}

    function cadrer(vue){
      const W=fenetre.clientWidth,H=fenetre.clientHeight;if(!W||!H) return;
      let k,x,y;
      if(vue==='ensemble'){k=Math.min(W/1600,H/900);x=(W-1600*k)/2;y=(H-900*k)/2;}
      else{
        const [cx,cy,l]=P.vues[vue];k=Math.max(W/l,H/900);
        x=Math.min(0,Math.max(W-1600*k,W/2-cx*k));y=Math.min(0,Math.max(H-900*k,H/2-cy*k));
      }
      echelle=k;
      plateau.style.transform='translate('+x+'px,'+y+'px) scale('+k+')';
      plateau.style.setProperty('--inv',(1/Math.max(k,.2)).toFixed(3));
      plateau.style.setProperty('--cible',Math.ceil(44/Math.max(k,.001))+'px');
      fenetre.classList.toggle('loin',k<.45);
    }
    function pause(v){enPause=v;plateau.classList.toggle('pause',v);if(!v) demarrer();}
    return {montrer,cadrer,pause,plateau,echelle:()=>echelle};
  }
  DZ.scene={creer};
})(typeof window!=='undefined'?window:globalThis);
/* 3 · Interface de jeu : commandes, panneaux et déroulement. La scène (scene.js) dessine, le moteur calcule. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const {moteur:M,dialogues:D,ressources:A,animations:N,scene:S}=DZ;
  const POSTE={decoupe:'Découpe',assemblage:'Assemblage',finition:'Finition'};
  const ZONES={stock:'Matières',decoupe:'Découpe',assemblage:'Assemblage',finition:'Finition',expedition:'Expédition'};
  const PORTRAIT={accueil:'directeur-accueil',explique:'directeur-explication',inquiet:'directeur-inquietude',bravo:'directeur-satisfaction'};
  const FIN_CHARGE=2.6, FIN_VOLET=.7, FIN_DEPART=1.6;
  const CSS=`
.dz.dz{--nuit:#14213a;color:var(--nuit);max-width:1280px;margin:0 auto;text-align:left;line-height:1.4;position:relative}
.dz *{box-sizing:border-box}
.dz.dz button{font:inherit;font-weight:700;min-height:44px;min-width:44px;margin:0;padding:6px 10px;border:2px solid #243a5e;border-radius:12px;background:#fff;color:#14213a;cursor:pointer;line-height:1.2;width:auto}
.dz.dz button:disabled{opacity:.4;cursor:default}
.dz.dz button.dz-go{background:#c2410c;border-color:#c2410c;color:#fff;font-size:1.1rem}
.dz.dz button[aria-pressed=true]{background:#14213a;color:#fff;border-color:#f2b705}
.dz.dz button:focus-visible,.dz.dz select:focus-visible,.dz.dz textarea:focus-visible,.dz.dz summary:focus-visible,.dz [tabindex]:focus-visible{outline:3px solid #2f80ed;outline-offset:2px}
.dz.dz [hidden]{display:none!important}
.dz.dz label{display:block;background:none;padding:0;margin:8px 0}
.dz.dz textarea,.dz.dz select{width:100%;font:inherit}
.dz h2{font-size:1.15rem;margin:0 0 6px}.dz h3{font-size:1rem;margin:0}
.dz p{margin:4px 0}.dz small{display:block;font-size:.8rem}
.dz-bandeau{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;background:#14213a;color:#fff;border-radius:14px 14px 0 0;padding:6px;text-align:center}
.dz-bandeau b{display:block;font-size:1.2rem}.dz-bandeau span{font-size:.72rem;display:block}.dz-bandeau .alerte b{color:#ffb4a2}
.dz.dz .dz-jour{display:block;width:100%;height:8px;margin:0;accent-color:#c2410c}
.dz-vues{display:flex;gap:4px;padding:4px 0;overflow-x:auto}.dz.dz .dz-vues button{flex:1 0 auto;padding:4px 8px}
.dz-cadre{position:relative}
.dz-fenetre{position:relative;overflow:hidden;width:100%;aspect-ratio:16/9;background:#1d2b45;border-radius:4px;isolation:isolate;touch-action:pan-y}
.dz-plateau{position:absolute;left:0;top:0;width:1600px;height:900px;transform-origin:0 0}
.dz-anime .dz-plateau{transition:transform .45s ease}
.dz .dz-plein{position:absolute;left:0;top:0;width:1600px;height:900px;max-width:none;pointer-events:none;user-select:none}
.dz-avant{z-index:1000}.dz-sol,.dz-noms{position:absolute;left:0;top:0}.dz-noms{z-index:1100}
.dz-obj{position:absolute;pointer-events:none;background-repeat:no-repeat;background-size:100% 100%}
.dz-anim{background-size:400% 100%}
.dz-vide{position:absolute;border:5px dashed #14213a99;border-radius:50%;background:#ffffff44}
.dz-ouvrier{width:128px;height:192px;background-size:700% 100%}
.dz.dz .dz-prise{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(68px,var(--cible,44px));height:max(180px,var(--cible,44px));min-width:0;min-height:0;border:0;background:none;padding:0;pointer-events:auto;border-radius:30px}
.dz.dz .dz-prise[aria-pressed=true]{background:none}
.dz-ouvrier.choisi{filter:drop-shadow(0 0 3px #f2b705) drop-shadow(0 0 4px #f2b705)}
.dz-num{position:absolute;left:50%;top:6px;transform:translate(-50%,-100%) scale(calc(var(--inv)*.85));transform-origin:50% 100%;background:#14213a;color:#fff;border-radius:11px;font:700 14px/22px system-ui,sans-serif;padding:0 7px;white-space:nowrap}
.dz-num i{font-style:normal;color:#ffd43b;margin-left:3px}.dz-num i.inutile{color:#94a3b8}
.dz-tag,.dz.dz .dz-etiq,.dz.dz button.dz-etiq[aria-pressed]{position:absolute;transform:translate(-50%,-50%) scale(var(--inv));white-space:nowrap;border-radius:10px;color:#fff;background:#14213ae8;font:700 12px/1.25 system-ui,sans-serif;text-align:center}
.dz-tag{padding:3px 8px}.dz-tag.marche{background:#166534ee}.dz-tag.alerte{background:#9a3412ee}.dz-tag.libre{background:#475569ee}
.dz.dz .dz-etiq{padding:4px 10px;min-height:0;min-width:0;border:2px solid #ffffff55}
.dz-etiq b{display:block;font-size:13px}.dz-etiq span{display:block;font-weight:600;opacity:.92}
.dz.dz .dz-etiq.goulot{background:#c2410c;border-color:#ffd43b}
.dz-fenetre.loin .dz-etiq span,.dz-fenetre.loin .dz-tag{display:none}.dz-fenetre.loin .dz-etiq b{font-size:10px}.dz.dz .dz-fenetre.loin .dz-etiq{padding:2px 4px}
.dz-camion{transform-origin:50% 100%}
.dz-couche,.dz-baie{position:absolute;inset:0;background-size:100% 100%}
.dz-baie{clip-path:polygon(62px 119px,181px 141px,181px 297px,62px 270px)}
.dz-colis{position:absolute;width:48px;height:40px;background-size:100% 100%}
.dz-volet{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 119px;clip-path:polygon(62px 119px,181px 141px,181px 297px,62px 270px);background:repeating-linear-gradient(10deg,#d7dde5 0 11px,#aab4c2 11px 14px)}
.dz .surligne{outline:4px solid #f2b705;outline-offset:2px}
.dz.dz .dz-etiq.surligne{outline:calc(3px) solid #f2b705}
.dz-directeur{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;position:relative;z-index:6}
.dz-portrait{width:112px;height:122px;margin:-34px 0 0 6px;background-size:100% auto;background-position:50% 100%;background-repeat:no-repeat;filter:drop-shadow(0 2px 3px #0006)}
.dz-bulle{background:#fff;border:2px solid #14213a;border-radius:4px 18px 18px 18px;padding:8px 12px;margin-top:6px}
.dz-bulle .comment{background:#fff3d6;border-radius:8px;padding:5px 8px;font-size:.88rem}
.dz-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center}
.dz-panneau{background:#fff;border:2px solid #14213a;border-radius:14px;padding:10px;margin:8px 0}
.dz-panneau header{display:flex;justify-content:space-between;align-items:center;gap:8px;background:none;padding:0;margin:0;position:static;color:inherit}
@media(min-width:900px){.dz-cadre>.dz-panneau{position:absolute;z-index:7;top:8px;right:8px;width:300px;max-height:calc(100% - 16px);overflow:auto;margin:0;box-shadow:0 6px 24px #0007}.dz-cadre>.dz-panneau.gauche{right:auto;left:8px}}
.dz-equipe{display:flex;flex-wrap:wrap;gap:4px}
.dz.dz .dz-equipe button{display:flex;align-items:center;gap:4px;padding:0 8px 0 2px}
.dz-vignette{width:34px;height:42px;background-size:700% auto;background-position:0 30%;flex:none}
.dz-machine{border:2px dashed #94a3b8;border-radius:12px;padding:6px;margin-top:8px}
.dz-machine summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700}
.dz-fiche{background:#f1f5f9;border-radius:8px;padding:6px;font-size:.85rem}
.dz-commandes{display:flex;flex-wrap:wrap;gap:6px;background:#14213a;border-radius:0 0 14px 14px;padding:8px;margin-top:6px;color:#fff}
.dz-commandes .dz-go{flex:1 1 220px}
.dz-carte{background:#fff;border:1px solid #cdd8e4;border-radius:16px;padding:12px;margin:10px 0}
.dz-table{overflow-x:auto}.dz.dz table{border-collapse:collapse;width:100%;font-size:.88rem}
.dz.dz td,.dz.dz th{border:1px solid #cdd8e4;padding:5px 7px;text-align:left;background:#fff;color:#14213a}
.dz.dz td,.dz.dz th{overflow-wrap:normal;word-break:normal;hyphens:manual}
.dz.dz [data-carnet] .dz-table table{min-width:620px}
.dz-notions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:0;list-style:none}
.dz-notions li{background:#f1f5f9;border-radius:10px;padding:8px}
.dz-chargement{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;text-align:center;padding:16px}
.dz.dz.immersif{position:fixed;inset:0;z-index:1000;max-width:none;overflow:auto;background:#0f1a2e;padding:6px}
.dz.immersif .dz-cadre,.dz.immersif .dz-bandeau,.dz.immersif .dz-vues,.dz.immersif .dz-commandes,.dz.immersif [data-directeur],.dz.immersif .dz-jour{max-width:max(320px,calc((100vh - 350px)*16/9));margin-left:auto;margin-right:auto}
.dz.immersif>p{display:none}.dz.immersif .dz-carte{max-width:1180px;margin-left:auto;margin-right:auto}
.dz.produit .dz-commande{display:none}
@media(max-width:700px){
 .dz-fenetre{aspect-ratio:4/5;max-height:62vh}.dz-fenetre.ensemble{aspect-ratio:16/9}
 .dz-cadre:has(.dz-panneau:not([hidden])) .dz-fenetre:not(.ensemble){max-height:40vh}
 .dz-vues{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible}
 .dz-bandeau b{font-size:.95rem}.dz-bandeau span{font-size:.62rem}
 .dz-portrait{width:66px;height:72px;margin:-18px 0 0}
 .dz-notions{grid-template-columns:1fr}
}
.dz.calme *{transition:none!important;animation:none!important}
@media(prefers-reduced-motion:reduce){.dz *{transition:none!important;animation:none!important}}`;
  const nb=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2});
  const eur=x=>nb(x)+' €';
  const deux=x=>x==null?'—':x.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const posteDe=k=>M.MACHINES[k].poste;
  const equipe=c=>M.POSTS.map(p=>c.workers.filter(w=>w.post===p).length).join(' / ');
  const equipements=c=>Object.keys(M.MACHINES).filter(k=>c.machines[k].bought).map(k=>M.MACHINES[k].nom+(M.operator(c,k)?'':' (sans opérateur)')).join(', ')||'Aucun';
  const formations=c=>M.POSTS.slice(1).map(p=>{const n=c.workers.filter(w=>w.skill===p).length;return n?n+' '+POSTE[p].toLowerCase():'';}).filter(Boolean).join(', ')||'Aucune';

  function monter(root,hote){
    const etat=DZ.etat.create(hote.saved,hote.persist), s=etat.s;
    const systemeCalme=!!G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const calme=()=>s.reduced||systemeCalme;
    let pas=s.tutorialDone?null:0, vu=s.tutorialDone?99:0, choisi=null, zone=null, lancement=null, pause=false, confirmation=false, immersif=false;
    let bilan=null, dejaCadre=false, messages=[], comparer=[], vue='ensemble', pret=false, dernier={t:0,enCours:false,fin:null};
    root.innerHTML='<div class="dz"><style>'+CSS+'</style><p><small>Simulation · Données fictives · budget pédagogique simplifié</small></p>'+
      '<div class="dz-bandeau" data-zone="bandeau"></div><progress class="dz-jour" max="1" value="0" aria-label="Journée de production de 8 heures"></progress>'+
      '<nav class="dz-vues" aria-label="Zones de l’atelier" data-vues></nav>'+
      '<div class="dz-cadre"><div class="dz-fenetre" data-zone="atelier"><div class="dz-chargement" role="status">Ouverture de l’atelier…</div></div><aside class="dz-panneau" data-panneau hidden></aside></div>'+
      '<div data-directeur></div><div data-confirme></div><div class="dz-commandes" data-zone="lancer" data-commandes></div>'+
      '<div data-bilan></div><div data-carnet></div>'+
      '<section class="dz-carte" data-rapport><h2>Mon rapport à la direction</h2><label>Compare deux de tes organisations et justifie celle que tu retiens<textarea rows="3" maxlength="1800" data-note>'+esc(hote.note)+'</textarea></label>'+
      '<button data-a="terminer">Terminer la simulation</button><p role="status" data-check></p></section></div>';
    const dz=root.querySelector('.dz'), $=q=>dz.querySelector(q), fenetre=$('.dz-fenetre');
    const verrou=()=>!!lancement;
    const scene=S.creer(fenetre,{calme,vivant:()=>dz.isConnected,surGlisser});
    const petit=()=>fenetre.clientWidth<700;

    // Images : on attend leur décodage avant d'ouvrir l'atelier ; une image manquante est signalée.
    Promise.all(A.NOMS_IMAGES.map(n=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok();i.onerror=()=>ko(n);i.src=A.url(n);}))).then(()=>{
      pret=true;$('.dz-chargement').remove();dz.dataset.pret='1';afficher();
    }).catch(n=>{$('.dz-chargement').textContent='Une image de l’atelier n’a pas pu être chargée ('+n+'). Vérifie la connexion puis recharge la page.';});

    function bandeau(c,h,done){
      const r=M.evaluate(c), min=Math.round((8-h)*60);
      $('.dz-bandeau').innerHTML='<div><span>Objectif</span><b>120</b><span>pupitres</span></div>'+
        '<div class="'+(r.remaining<0?'alerte':'')+'"><span>Budget restant</span><b>'+eur(r.remaining)+'</b><span>sur 1 800 €</span></div>'+
        '<div><span>Effectif</span><b>'+r.staff+' / 10</b><span>salariés</span></div>'+
        '<div><span>Temps restant</span><b>'+Math.floor(min/60)+' h '+String(min%60).padStart(2,'0')+'</b><span>sur 8 h</span></div>'+
        '<div><span>Production</span><b data-production>'+done+'</b><span>terminés</span></div>';
    }
    function directeur(){
      let expression, corps;
      if(pas!==null){
        const d=D.tutoriel[pas];expression=d.expression;
        corps='<h3>Le directeur de production · '+(pas+1)+' / '+D.tutoriel.length+'</h3><p aria-live="polite">« '+d.texte+' »</p><p class="comment">'+d.comment+'</p><div class="dz-actions">'+
          '<button data-a="precedent" '+(pas?'':'disabled')+'>← Précédent</button><button data-a="suivant">'+(pas===D.tutoriel.length-1?'À moi de jouer':'Suivant →')+'</button>'+
          (s.tutorialDone?'<button data-a="fermer">Fermer l’aide</button>':'')+'</div>';
      }else{
        const liste=messages.length?messages:[{e:'explique',t:'Observe ton atelier, puis décide. Je reste là si tu veux revoir les explications.'}];
        expression=liste[0].e;
        corps='<div aria-live="polite">'+liste.map(m=>'<p>« '+m.t+' »</p>').join('')+'</div><div class="dz-actions"><button data-a="aide">Aide du directeur</button></div>';
      }
      $('[data-directeur]').innerHTML='<div class="dz-directeur"><div class="dz-portrait" role="img" aria-label="Le directeur de production" data-expression="'+expression+'" style=\'background-image:url("'+A.url(PORTRAIT[expression])+'")\'></div><div class="dz-bulle">'+corps+'</div></div>';
    }
    const quand=(n,html)=>vu>=n?html:'';
    const cleDe=p=>Object.keys(M.MACHINES).find(k=>posteDe(k)===p);
    const vignette=w=>{const e=fenetre.querySelector('[data-worker="'+w.id+'"]'), m=e?+e.dataset.modele:(w.id-1)%10+1;
      return '<span class="dz-vignette" style=\'background-image:url("'+A.url(A.SALARIES[m-1])+'")\'></span>';};

    function panneauSalarie(w){
      const c=s.config, cle=cleDe(w.post), m=c.machines[cle], opere=m.op===w.id;
      const titre='Salarié '+w.id+' · '+POSTE[w.post]+(w.skill?' · formé '+POSTE[w.skill].toLowerCase():'')+(opere?' · opérateur':'');
      return [titre,'<div class="dz-actions" role="group" aria-label="Décisions pour ce salarié">'+
        M.POSTS.filter(p=>p!==w.post).map(p=>'<button data-a="vers" data-p="'+p+'">Déplacer vers '+POSTE[p].toLowerCase()+'</button>').join('')+
        (w.skill?'<button data-a="deformer">Annuler sa formation</button>':M.TRAINED[w.post]?quand(5,'<button data-a="former">Former · 60 € ('+nb(M.MANUAL[w.post])+' → '+nb(M.TRAINED[w.post])+' /h)</button>'):'<small>Aucune formation n’est proposée à la découpe.</small>')+
        (w.skill&&w.skill!==w.post?'<small>Sa formation ne sert pas à ce poste.</small>':'')+
        (m.bought?(opere?'<button data-a="quitter">Arrêter d’utiliser la machine</button>':'<button data-a="operer" data-k="'+cle+'">Utiliser : '+M.MACHINES[cle].nom+'</button>'):'')+
        '<button data-a="retirer">Retirer de l’atelier</button><button data-a="zone" data-z="'+w.post+'">← Le poste</button></div>'];
    }
    function panneauPoste(p){
      const c=s.config, gens=c.workers.filter(w=>w.post===p), cle=cleDe(p), d=M.MACHINES[cle], m=c.machines[cle], op=M.operator(c,cle);
      const cap=M.capacities(c)[M.POSTS.indexOf(p)];
      return [POSTE[p],'<p>Capacité : <b>'+nb(cap)+' /h</b> · '+gens.length+' salarié(s)</p>'+
        '<div class="dz-equipe">'+gens.map(w=>'<button data-a="choisir" data-id="'+w.id+'" data-liste aria-label="Salarié '+w.id+(w.skill?', formé':'')+(op?.id===w.id?', opérateur':'')+'">'+vignette(w)+w.id+(w.skill?' ★':'')+(op?.id===w.id?' ⚙':'')+'</button>').join('')+'</div>'+
        quand(3,'<div class="dz-actions"><button data-a="ajouter" data-p="'+p+'">+ Salarié · 160 €</button></div>')+
        quand(4,'<div class="dz-machine" data-m="'+cle+'"><b>'+d.nom+'</b>'+
          '<details><summary>Fiche · '+d.prix+' €</summary><div class="dz-fiche">Fonction : '+d.fonction+'<br>Poste : '+POSTE[d.poste]+'<br>Prix : '+d.prix+' €<br>Capacité : '+d.capacite+' /h avec opérateur, 0 sans<br>Opérateur nécessaire : 1 salarié<br>Limites : '+d.limite+'</div></details>'+
          '<div class="dz-actions">'+(m.bought?'<small>'+(op?'Opérateur : salarié '+op.id:'⚠ Sans opérateur : inactive')+'</small>'+(op?'':'<button data-a="affecter" data-k="'+cle+'">Affecter un opérateur</button>')+'<button data-a="vendre" data-k="'+cle+'">Retirer la machine</button>':'<button data-a="acheter" data-k="'+cle+'">Acheter</button>')+'</div></div>')];
    }
    function panneauStock(){
      const c=s.config;
      const commande=(d,t)=>'<button data-a="panneaux" data-d="'+d+'" aria-label="'+(d>0?'Commander '+d+' panneaux de plus':'Commander '+(-d)+' panneaux de moins')+'" '+((d<0&&!c.panels)||(d>0&&c.panels>=100)?'disabled':'')+'>'+t+'</button>';
      return ['Matières premières','<p>Stock de départ : 80 panneaux · un panneau par pupitre.</p>'+
        quand(6,'<div class="dz-commande"><small>Commande supplémentaire (3 € pièce)</small><p><output><b>'+c.panels+'</b> panneaux · '+eur(c.panels*3)+'</output></p><div class="dz-actions">'+commande(-10,'−10')+commande(-1,'−1')+commande(1,'+1')+commande(10,'+10')+'</div></div>')];
    }
    function panneau(){
      const p=$('[data-panneau]'), w=s.config.workers.find(w=>w.id===choisi), z=w?w.post:zone;
      if(!z||verrou()){p.hidden=true;p.innerHTML='';return;}
      const [titre,corps]=w?panneauSalarie(w):z==='stock'?panneauStock():z==='expedition'?['Expédition','<p>Le camion emporte les pupitres terminés à la fin de la journée. La commande est de <b>120 pupitres</b>.</p>']:panneauPoste(z);
      const ouvert=p.querySelector('details')?.open&&p.dataset.cle===z;
      p.innerHTML='<header><h2>'+titre+'</h2><button data-a="fermerPanneau" aria-label="Fermer le panneau">×</button></header>'+corps;
      p.dataset.cle=z;p.hidden=false;p.classList.toggle('gauche',z==='finition'||z==='expedition'||z==='assemblage');
      if(ouvert) p.querySelector('details').open=true;
    }
    function commandes(){
      const r=M.evaluate(s.config);
      $('[data-confirme]').innerHTML=confirmation?'<section class="dz-carte" data-confirmation tabindex="-1"><h2>Valider ce plan ?</h2><p>Salaires '+eur(r.cost.wages)+' · machines '+eur(r.cost.machines)+' · formation '+eur(r.cost.training)+' · panneaux '+eur(r.cost.panels)+'<br><b>Total engagé : '+eur(r.cost.total)+'</b> · reste '+eur(r.remaining)+'</p>'+
        (r.idleMachines.length?'<p>⚠ Une machine achetée n’a pas d’opérateur.</p>':'')+(r.emptyPosts.length?'<p>⚠ Un poste n’a aucun salarié.</p>':'')+
        '<div class="dz-actions"><button class="dz-go" data-a="confirmer">Confirmer et produire</button><button data-a="revenir">Modifier mon plan</button></div></section>':'';
      const plein='<button data-a="immersif" aria-pressed="'+immersif+'">'+(immersif?'Quitter le plein écran':'⛶ Plein écran')+'</button>';
      $('[data-commandes]').innerHTML=verrou()?'<button data-a="pause">'+(pause?'▶ Reprendre':'⏸ Pause')+'</button><button data-a="abreger">Aller à la fin de la journée</button>'+plein+'<small>La configuration est verrouillée pendant la production.</small>':
        quand(7,'<button class="dz-go" data-a="lancer">▶ Lancer la production</button><button data-a="recommencer">↺ Recommencer la commande</button>'+(s.attempts.length?'<button data-a="resultats">Consulter les résultats</button><button data-a="tentatives">Tentatives précédentes ('+s.attempts.length+')</button>':''))+
        '<button data-a="calme" aria-pressed="'+s.reduced+'">Animation réduite : '+(s.reduced?'oui':'non')+'</button>'+plein;
      $('[data-vues]').innerHTML=['ensemble',...Object.keys(ZONES)].map(z=>'<button data-a="zone" data-z="'+z+'" aria-pressed="'+(petit()?vue===z:z==='ensemble'?!zone:zone===z)+'">'+(ZONES[z]||'Atelier')+'</button>').join('');
    }
    function surligner(){
      dz.querySelectorAll('.surligne').forEach(e=>e.classList.remove('surligne'));
      if(pas===null) return;
      const z=D.tutoriel[pas].zone;
      const cibles={salaries:'[data-a="ajouter"],.dz-equipe',machines:'.dz-machine',stock:'[data-zone="stock"],.dz-commande'}[z]||'[data-zone="'+z+'"]';
      dz.querySelectorAll(cibles).forEach(e=>e.classList.add('surligne'));
    }
    function cadrer(anime){
      const v=petit()?vue:'ensemble';
      fenetre.classList.toggle('dz-anime',!!anime&&pret&&!calme()&&dejaCadre);dejaCadre=pret;
      fenetre.classList.toggle('ensemble',v==='ensemble');
      scene.cadrer(v);
    }
    // Représentation de l'atelier à l'instant t (0 à 1) d'après le moteur ; fin = phase d'expédition.
    function instant(t,enCours,fin){
      dernier={t,enCours,fin};
      const c=s.config, h=8*t, f=M.flow(c,h), r=M.evaluate(c), made=[f.cut,f.built,f.done], avant=M.flow(c,Math.max(0,h-.25));
      const debit=[f.cut-avant.cut,f.built-avant.built,f.done-avant.done].map(x=>Math.max(0,x));
      const fini=t===1;
      let charges=0, camion='quai', volet=0, depart=0;
      if(fini){
        const n=Math.min(f.done,M.R.order), tc=fin??99;
        charges=Math.floor(n*Math.min(1,tc/FIN_CHARGE));
        if(r.success){
          volet=Math.min(1,Math.max(0,(tc-FIN_CHARGE)/FIN_VOLET));
          depart=Math.min(1,Math.max(0,(tc-FIN_CHARGE-FIN_VOLET)/FIN_DEPART));
          if(depart===1) camion='parti'; else if(volet>0) camion='ferme';
        }
      }
      bandeau(c,h,f.done);
      $('.dz-jour').value=t;
      const zones={
        stock:{nom:petit()?'Matières':'Approvisionnement',detail:f.stockLeft+' panneaux'},
        expedition:{nom:'Expédition',detail:camion==='parti'?'Camion parti · '+charges+' livrés'+(f.done>charges?' · '+(f.done-charges)+' en réserve':''):charges?(f.done-charges)+' à quai · '+charges+' chargés':f.done+' pupitres finis'}
      };
      const actifs=[false,false,false];
      M.POSTS.forEach((p,i)=>{
        const attente=i?f.queues[i-1]:0, gens=c.workers.some(w=>w.post===p);
        let texte=gens?nb(f.cap[i])+' /h':'Aucun salarié', goulot=false;
        if(t>0&&gens){
          const matiere=i?made[i-1]-made[i]:f.stockLeft, plein=Math.floor(f.cap[i]*.25+1e-9);
          actifs[i]=enCours&&debit[i]>0;
          if(i===0&&!f.stockLeft) texte='Plus de panneaux';
          else if(i&&!matiere&&debit[i]<plein) texte=debit[i]?'Ralenti : attend des pièces':'En attente de pièces';
          else texte=enCours?'Au travail':'Journée terminée';
          if(attente>=3){texte='Débordé : '+attente+' en attente';goulot=true;}
          if(fini){
            const usage=Math.round(100*made[i]/(8*f.cap[i]||1));
            texte=made[i]+' traités · '+usage+' % utilisé';
            goulot=r.limiting.includes(p)&&r.limiting.length<3&&!r.stockLimited;
          }
        }
        zones[p]={nom:POSTE[p],detail:texte,goulot};
      });
      scene.montrer({config:c,tutoriel:vu,choisi,zones,actifs,charges,camion,volet,depart,
        stocks:{panneaux:f.stockLeft,decoupees:f.queues[0],assembles:f.queues[1],finis:f.done-charges}});
      surligner();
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
      dz.classList.toggle('calme',calme());
      dz.classList.toggle('produit',verrou());
      dz.classList.toggle('immersif',immersif);
      directeur();panneau();commandes();
      instant(bilan&&!verrou()?1:0,false);
      $('[data-bilan]').innerHTML=tableauBilan();
      $('[data-carnet]').innerHTML=carnet();
      cadrer(true);
    }
    function finProduction(){
      const t=lancement.tentative;
      cancelAnimationFrame(lancement.raf);
      lancement=null;pause=false;scene.pause(false);
      bilan=t;comparer=[];vue=M.evaluate(t.config).output?'expedition':'ensemble';
      const r=M.evaluate(t.config);
      messages=D.retour(r,t.config,M.uselessMachines(t.config),M.MACHINES);
      afficher();
      hote.bilan?.();
      $('[data-resultats]').focus({preventScroll:true});
      $('[data-directeur]').scrollIntoView({block:'nearest'});
    }
    // Après la journée : chargement, puis fermeture et départ si la commande est honorée.
    function expedier(){
      if(!lancement) return;
      const r=M.evaluate(s.config), duree=r.success?FIN_CHARGE+FIN_VOLET+FIN_DEPART+.3:FIN_CHARGE+.4;
      if(calme()||!r.output) return finProduction();
      lancement.expedition=true;vue='expedition';cadrer(true);
      let tc=0, avant=null, dessin=-1;
      const tick=now=>{
        if(!lancement||!dz.isConnected) return;
        if(avant!=null&&!pause) tc+=Math.min(.1,(now-avant)/1000);
        avant=now;
        if(tc>=duree) return finProduction();
        if(!pause&&tc-dessin>.05){dessin=tc;instant(1,false,tc);}
        lancement.raf=requestAnimationFrame(tick);
      };
      instant(1,false,0);lancement.raf=requestAnimationFrame(tick);
    }
    function produire(){
      const r=M.evaluate(s.config);
      confirmation=false;
      if(!r.launchable){messages=[{e:'inquiet',t:D.blocage(r)}];return afficher();}
      etat.record();
      bilan=null;choisi=null;zone=null;vue='ensemble';messages=[{e:'explique',t:'La journée commence. Observe où les pièces circulent et où elles s’accumulent.'}];
      lancement={tentative:s.attempts.at(-1)};
      afficher();
      $('.dz-bandeau').scrollIntoView({block:'start'});
      lancement.anim=N.cycle({reduit:calme(),vivant:()=>dz.isConnected,image:t=>instant(t,!calme()&&t<1),fin:expedier});
      $('[data-a="pause"]').focus({preventScroll:true});
    }
    const modifie=()=>{bilan=null;confirmation=false;messages=[];};
    function surGlisser(id,u,v){
      if(verrou()||vu<3) return;
      const w=s.config.workers.find(w=>w.id===id);if(!w) return;
      const cle=Object.keys(M.MACHINES).find(k=>s.config.machines[k].bought&&Math.hypot(u-A.PLAN.machines[k].operateur[0],v+40-A.PLAN.machines[k].operateur[1])<85);
      if(cle){etat.do('move',id,posteDe(cle));if(etat.do('operate',id,cle)!==false) modifie();}
      else{
        const cibles=M.POSTS.map(p=>[p,...A.PLAN.centres[p]]);
        fenetre.querySelectorAll('.dz-etabli:not([hidden])').forEach(e=>cibles.push([e.dataset.post,parseFloat(e.style.left)+150,parseFloat(e.style.top)+120]));
        const p=cibles.map(([p,x,y])=>[p,Math.hypot(u-x,v+60-y)]).sort((a,b)=>a[1]-b[1])[0][0];
        if(etat.do('move',id,p)!==false) modifie();
      }
      choisi=null;afficher();
    }
    function agir(b){
      const a=b.dataset.a, id=choisi;
      if(a==='terminer'){$('[data-check]').textContent=hote.terminer(s.attempts);return;}
      if(a==='immersif'){immersif=!immersif;dz.classList.toggle('immersif',immersif);commandes();cadrer(false);$('[data-a="immersif"]').focus({preventScroll:true});return;}
      if(a==='pause'){pause=!pause;lancement.anim.pause(pause);scene.pause(pause);b.textContent=pause?'▶ Reprendre':'⏸ Pause';return;}
      if(a==='abreger') return lancement.expedition?finProduction():(lancement.anim.stop(),finProduction());
      if(a==='zone'&&verrou()){vue=b.dataset.z;commandes();cadrer(true);return;}
      if(verrou()||!pret) return;
      let cible=null;
      if(a==='suivant'||a==='precedent'||a==='aide'){
        if(a==='suivant'&&pas===D.tutoriel.length-1){pas=null;vu=99;zone=null;vue='ensemble';etat.set('tutorialDone',true);}
        else{
          pas=a==='aide'?0:a==='precedent'?Math.max(0,pas-1):pas+1;
          vu=Math.max(vu,pas);choisi=null;
          // Le panneau utile à l'explication s'ouvre de lui-même.
          zone={postes:null,salaries:'decoupe',machines:'decoupe',stock:'stock'}[D.tutoriel[pas].zone]??null;
          vue=zone||'ensemble';
        }
      }else if(a==='fermer'){pas=null;zone=null;vue='ensemble';}
      else if(a==='zone'){
        const z=b.dataset.z;choisi=null;
        zone=z==='ensemble'?null:z;vue=z;
        cible='[data-vues] [data-z="'+z+'"]';
      }else if(a==='fermerPanneau'){cible='[data-vues] [data-z="'+(zone||'ensemble')+'"]';choisi=null;zone=null;}
      else if(a==='choisir'){
        if(b.dataset.glisse){delete b.dataset.glisse;return;}
        const w=s.config.workers.find(w=>w.id===+b.dataset.id);
        choisi=choisi===w.id&&!('liste' in b.dataset)?null:w.id;zone=w.post;
        cible=choisi?'[data-panneau] button[data-a="vers"]':'[data-worker="'+w.id+'"] button';
      }
      else if(a==='lancer'){
        const r=M.evaluate(s.config);
        if(r.launchable){confirmation=true;choisi=null;zone=null;cible='[data-confirmation]';}else messages=[{e:'inquiet',t:D.blocage(r)}];
      }else if(a==='revenir'){confirmation=false;cible='[data-a="lancer"]';}
      else if(a==='confirmer') return produire();
      else if(a==='recommencer'){etat.do('reset');modifie();choisi=null;zone=null;vue='ensemble';cible='[data-a="lancer"]';}
      else if(a==='resultats'){bilan=bilan||s.attempts.at(-1);if(bilan) hote.bilan?.();cible='[data-resultats]';}
      else if(a==='tentatives') cible='[data-journal] h2';
      else if(a==='calme'){etat.set('reduced',!s.reduced);cible='[data-a="calme"]';}
      else {
        modifie();
        if(a==='ajouter'){
          const n=etat.do('add',b.dataset.p);
          if(n===false) messages=[{e:'inquiet',t:'Dix salariés au maximum : l’atelier ne peut pas en accueillir davantage.'}];
          cible='[data-a="ajouter"][data-p="'+b.dataset.p+'"]';
        }else if(a==='vers'){etat.do('move',id,b.dataset.p);zone=b.dataset.p;vue=zone;cible='[data-panneau] button[data-a="vers"]';}
        else if(a==='retirer'){etat.do('remove',id);choisi=null;cible='[data-a="ajouter"]';}
        else if(a==='former'){etat.do('train',id);cible='[data-a="deformer"]';}
        else if(a==='deformer'){etat.do('untrain',id);cible='[data-a="former"]';}
        else if(a==='operer'){etat.do('operate',id,b.dataset.k);cible='[data-a="quitter"]';}
        else if(a==='quitter'){etat.do('leave',id);cible='[data-a="operer"]';}
        else if(a==='acheter'){etat.do('buy',b.dataset.k);cible='[data-a="affecter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='vendre'){etat.do('sell',b.dataset.k);cible='[data-a="acheter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='affecter'){
          const w=s.config.workers.find(w=>w.post===posteDe(b.dataset.k));
          if(w){etat.do('operate',w.id,b.dataset.k);cible='[data-a="vendre"][data-k="'+b.dataset.k+'"]';}
          else messages=[{e:'inquiet',t:'Il faut d’abord un salarié à ce poste pour faire fonctionner la machine.'}];
        }else if(a==='panneaux'){etat.do('panels',s.config.panels+ +b.dataset.d);cible='[data-a="panneaux"][data-d="'+b.dataset.d+'"]';}
      }
      afficher();
      if(['suivant','precedent','aide'].includes(a)) cible='[data-a="'+(pas===null?'aide':a==='precedent'&&pas?'precedent':'suivant')+'"]';
      if(cible){const e=$(cible);if(e&&!e.disabled){e.focus({preventScroll:true});if(/resultats|journal|confirmation/.test(cible)) e.scrollIntoView({block:'center'});}}
    }
    dz.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b&&!b.disabled) agir(b);});
    dz.addEventListener('keydown',e=>{if(e.key==='Escape'){if(choisi||zone){choisi=null;zone=null;afficher();}else if(immersif){immersif=false;afficher();}}});
    dz.addEventListener('change',e=>{if(e.target.dataset.comparer!==undefined){comparer[+e.target.dataset.comparer]=+e.target.value;$('[data-carnet]').innerHTML=carnet();$('[data-comparer="'+e.target.dataset.comparer+'"]').focus({preventScroll:true});}});
    dz.addEventListener('input',e=>{if(e.target.matches('[data-note]')) hote.noter(e.target.value);});
    let taille='';
    new ResizeObserver(()=>{const t=fenetre.clientWidth+'x'+fenetre.clientHeight;if(t!==taille){taille=t;cadrer(false);}}).observe(fenetre);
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
  // Une vérification à vide ne constitue pas un bilan.
  function hasBilan(n){
    if(n!==5&&n!==6) return false;
    const s=load(n);
    const amount=k=>typeof s[k]==='string'&&s[k].trim()!==''&&Number.isFinite(Number(s[k]));
    if(s.checked!==true) return false;
    if(n===5) return M009.chain.every((_,i)=>s['piece'+i])&&!!s.costs&&
      ['va0','va1','va2','market','school','schoolVA','total','gdp'].every(amount);
    return M009.households.every((rows,i)=>amount('income'+i)&&rows.every((_,j)=>s['h'+i+j]));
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
        saved:s.d2,bilan:complete,persist:jeu=>{s.d2=jeu;save4();},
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
      if(hasBilan(n)) complete();
      body.querySelector('[data-result]').innerHTML=feedback(n,s);
    };
    paint();
    if(s.unreadable) status.textContent='Ancien essai illisible, conservé sans modification.';
  }
  return {names,page,bind,hasTrace,hasBilan};
})();
