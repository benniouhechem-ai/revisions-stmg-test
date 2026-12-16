/* Chapitre 3 : circuit économique. Aucun compte, appel réseau ni écriture de progression. */
(function () {
  'use strict';
  const agents = {
    h:{name:'Ménages',x:47,y:25,color:'#c42048',icon:'people',text:'Les personnes qui consomment des biens et des services. Elles peuvent fournir leur travail, percevoir des revenus et épargner.',roles:['Consommer','Fournir leur travail','Percevoir des revenus','Épargner'],op:'velo'},
    e:{name:'Entreprises',x:17,y:43,color:'#036fa6',icon:'factory',text:'Elles produisent des biens et des services marchands. Elles peuvent employer des salariés ou vendre à l’étranger.',roles:['Produire','Vendre','Employer'],op:'emploi'},
    a:{name:'Administrations publiques',x:82,y:34,color:'#6247a4',icon:'building',text:'Elles fournissent notamment des services publics. Les impôts contribuent à leur financement sans constituer le prix d’un service pris individuellement.',roles:['Fournir des services publics','Prélever des impôts'],op:'service'},
    b:{name:'Banques',x:17,y:74,color:'#007e86',icon:'bank',text:'Elles gèrent des comptes et des paiements, reçoivent des dépôts et peuvent accorder des crédits.',roles:['Recevoir des dépôts','Gérer les paiements','Accorder des crédits'],op:'banque'},
    r:{name:'Reste du monde',x:79,y:83,color:'#a14b08',icon:'globe',text:'Ce pôle regroupe les agents non résidents qui réalisent des échanges avec les agents de l’économie nationale.',roles:['Acheter nos exportations','Fournir nos importations'],op:'export'}
  };
  const flow = (from,to,type,label,why) => ({from,to,type,label,why});
  const operations = {
    velo:{name:'Un vélo réparé',caption:'Léa règle 45 € à un atelier pour faire réparer ses freins.',flows:[
      flow('e','h','r','Service de réparation','L’atelier réalise la réparation pour le ménage : c’est un service, donc un flux réel.'),
      flow('h','e','m','Paiement de 45 €','Le ménage règle la prestation à l’atelier : la monnaie va du client vers le vendeur.')]},
    emploi:{name:'Travail et salaire',caption:'Léa travaille dans un magasin de vêtements. Elle perçoit un salaire mensuel de 1 600 €.',flows:[
      flow('h','e','r','Travail fourni','La salariée appartient au groupe des ménages. Elle fournit son travail à l’entreprise.'),
      flow('e','h','m','Salaire de 1 600 €','L’entreprise verse la rémunération à la salariée ; elle appartient au groupe des ménages.')]},
    service:{name:'Un emprunt à la médiathèque',caption:'Une médiathèque publique permet à un ménage d’emprunter un livre gratuitement.',flows:[
      flow('a','h','r','Service de prêt','L’administration rend un service au ménage. Dans cet exemple, il n’y a pas de paiement direct.')]},
    impot:{name:'Un impôt payé',caption:'Un ménage paie un impôt à l’administration fiscale.',flows:[
      flow('h','a','m','Impôt','Le ménage verse de l’argent à l’administration publique, sans obtenir un service individuel en contrepartie directe.')]},
    banque:{name:'Un dépôt à la banque',caption:'Un ménage dépose des espèces sur son compte bancaire.',flows:[
      flow('h','b','m','Dépôt d’espèces','Dans cette opération, les espèces vont du ménage vers la banque et la somme est créditée sur son compte. Déposer n’est pas payer un achat.')]},
    credit:{name:'Un crédit à l’atelier',caption:'Une banque verse à l’atelier les fonds d’un crédit.',flows:[
      flow('b','e','m','Fonds du crédit','La banque verse les fonds à l’entreprise. Le remboursement sera une autre opération, de l’entreprise vers la banque.')]},
    export:{name:'Une exportation',caption:'Une entreprise française vend et expédie un vélo à un client non résident.',flows:[
      flow('e','r','r','Vélo exporté','Pour l’économie française, le vélo sort vers le reste du monde : c’est une exportation.'),
      flow('r','e','m','Paiement de l’exportation','Le client non résident règle le vélo à l’entreprise française ; l’argent circule en sens inverse du bien.')]},
    import:{name:'Une importation',caption:'Une entreprise française achète et reçoit des pièces détachées d’un fournisseur non résident.',flows:[
      flow('r','e','r','Pièces importées','Pour l’économie française, les pièces arrivent du reste du monde : c’est une importation.'),
      flow('e','r','m','Paiement de l’importation','L’entreprise française règle son fournisseur non résident ; l’argent va vers le reste du monde.')]}
  };
  const glyph = {
    people:'<circle cx="9" cy="7" r="3"/><path d="M3 19v-3a6 6 0 0 1 12 0v3H3m14-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5v1"/>',
    factory:'<path d="M3 20V10l6 3V9l6 3V4h4l2 16H3m4-3h1m4 0h1m4 0h1"/>',
    building:'<path d="m2 8 10-5 10 5H2m3 3v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
    bank:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v5c0 4 16 4 16 0V6M4 11v5c0 4 16 4 16 0v-5"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>',
    locate:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="m12 12 8-8"/>',
    play:'<path d="m8 4 13 8-13 8z"/>',
    link:'<path d="m11 5 3-3a4 4 0 0 1 6 6l-4 4m-3 7-3 3a4 4 0 0 1-6-6l4-4m0 4 8-8"/>',
    chart:'<path d="M3 3v18h18M7 16l5-6 4 2 5-7m-5 0h5v5"/>',
    bulb:'<path d="M9 19h6m-5 3h4m-6-6v-2a6 6 0 1 1 8 0v2z"/>',
    check:'<path d="m4 13 5 5L20 6"/>'
  };
  const icon = key => '<svg class="ec3-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyph[key]+'</svg>';
  const entries=Object.entries(agents);
  const primary={h:'Consommer des biens et des services',e:'Produire des biens et des services marchands',a:'Produire des services non marchands et redistribuer des revenus',b:'Fournir des services financiers et financer l’économie',r:'Échanger avec les agents de l’économie nationale'};
  const other={h:['Fournir du travail','Percevoir des revenus','Épargner'],e:['Employer des salariés','Investir','Vendre en France ou à l’étranger'],a:['Prélever des impôts','Verser certaines prestations sociales'],b:['Recevoir des dépôts','Gérer des paiements','Accorder des crédits'],r:['Fournir les importations','Acheter les exportations','Échanger des capitaux']};
  const modes={explore:['Explorer','locate','Découvre le rôle des cinq agents économiques.'],observe:['Observer','play','Suis les flux, dans l’ordre où ils apparaissent.'],build:['Construire','link','Dessine les échanges sur la carte.'],impact:['Une décision, plusieurs conséquences','chart','Observe comment une décision se répercute sur d’autres agents.']};
  const typeNames={r:'Flux réel',m:'Flux monétaire'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let instance=0;
  function mount(root, options={}) {
    root._ec3CircuitDestroy?.();
    const id='ec3c-'+(++instance);
    let mode=Object.hasOwn(modes, options.mode)? options.mode:'explore',agent='h',op=Object.hasOwn(operations,options.operation)? options.operation:'velo',filter='all',dispose;
    const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
    const btn=(label,cls,data='')=>'<button class="ec3-btn '+cls+'" type="button" '+data+'>'+label+'</button>';
    const focus=q=>root.querySelector(q)?.focus({preventScroll:true});
    const showMap=()=>{const el=root.querySelector('[data-city-map]');el?.focus({preventScroll:true});el?.scrollIntoView({block:'nearest',behavior:'auto'});};
    const announce=t=>{root.querySelector('.ec3-announcement').textContent=t;};
    function geometry(f,index,multiple) {
      const a=agents[f.from],b=agents[f.to],x=a.x*10,y=a.y*6.2,X=b.x*10,Y=b.y*6.2,dx=X-x,dy=Y-y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
      const start={x:x+ux*80,y:y+uy*40},end={x:X-ux*86,y:Y-uy*49};
      const off=65+index*24;
      const control={x:(x+X)/2-uy*off,y:(y+Y)/2+ux*off};
      return {d:'M '+start.x+' '+start.y+' Q '+control.x+' '+control.y+' '+end.x+' '+end.y,px:(start.x+2*control.x+end.x)/40,py:(start.y+2*control.y+end.y)/24.8};
    }
    function draw({flows=[],highlights=[],sequential=false,animate=false,onSelect}={}) {
      const host=root.querySelector('[data-city-map]');
      if(!host)return;
      const focused=document.activeElement?.dataset?.pin;
      const g=flows.filter(f=>agents[f.from]&&agents[f.to]&&f.from!==f.to&&typeNames[f.type]);
      const nodes=new Set([...highlights,...g.flatMap(f=>[f.from,f.to])]);
      const motion=animate&&!reduce();
      const seq=motion&&sequential;
      const ends=[];
      const shapes=g.map((f,k)=>{
        const i=g.slice(0,k).filter(x=>x.from===f.from&&x.to===f.to).length;
        const geom=geometry(f,i),delay=seq?.5+k*1.35:0;
        ends.push({...geom,delay,f});
        return '<g'+(seq?' class="ec3-arrive" style="--ec3-show:'+delay+'s"':'')+'><path class="ec3-flow-shadow" d="'+geom.d+'"/><path class="ec3-flow ec3-flow-'+f.type+'" d="'+geom.d+'" marker-end="url(#'+id+'-arr-'+f.type+')"/>'+
          (motion?'<g><path d="M -10 -10 L 5 0 L -10 10" class="ec3-chevron ec3-flow-'+f.type+'" opacity="0"><set attributeName="opacity" to="1" begin="'+delay+'s" dur="1.25s"/><animateMotion rotate="auto" dur="1.25s" begin="'+delay+'s" repeatCount="1" path="'+geom.d+'"/></path></g>':'')+'</g>';
      });
      const svg='<svg class="ec3-network-arrows" aria-hidden="true" viewBox="0 0 1000 620" preserveAspectRatio="none"><defs>'+['r','m'].map(t=>'<marker id="'+id+'-arr-'+t+'" markerWidth="38" markerHeight="38" markerUnits="userSpaceOnUse" orient="auto" refX="5.6" refY="3" viewBox="0 0 6 6"><path d="m0 0 6 3-6 3z" class="ec3-marker-'+t+'"/></marker>').join('')+'</defs>'+shapes.join('')+'</svg>';
      const captions='<div class="ec3-flow-captions" aria-hidden="true">'+ends.map(({px,py,delay,f})=>'<span class="is-'+f.type+(seq?' ec3-arrive':'')+'" style="--ec3-fx:'+px+'%;--ec3-fy:'+py+'%;--ec3-show:'+delay+'s"><b>'+(f.type==='m'?'€':'→')+'</b><span>'+esc(f.label)+'</span></span>').join('')+'</div>';
      host.innerHTML='<figure class="ec3-map" aria-label="Carte illustrée des cinq pôles économiques"><img src="./c03-art/city.webp" alt="" class="ec3-scenery" fetchpriority="high">'+svg+captions+
        entries.map(([key,item])=>{
          const active=nodes.has(key), tag=onSelect?'button':'span';
          const name=key==='a'?'<span class="ec3-map-full">Administrations publiques</span><span class="ec3-map-compact" aria-hidden="true">Adm. publiques</span>':item.name;
          return '<'+tag+' class="ec3-pin'+(active?' is-selected':'')+(nodes.size&&!active?' ec3-background-pin':'')+'" style="--ec3-x:'+item.x+'%;--ec3-y:'+item.y+'%;--ec3-agent:'+item.color+'" data-pin="'+key+'"'+(onSelect?' type="button" aria-pressed="'+active+'"':'')+'><span class="ec3-map-medal">'+icon(item.icon)+'</span><span class="ec3-map-name">'+name+'</span></'+tag+'>';
        }).join('')+'<figcaption class="ec3-map-caption">La place des échanges</figcaption></figure>';
      host.querySelectorAll('button[data-pin]').forEach(b=>b.onclick=()=>onSelect(b.dataset.pin));
      if(focused)focus('button[data-pin="'+focused+'"]');
    }
    const renderFlows=g=>g.length?'<ul class="ec3-flow-list">'+g.map(f=>'<li class="is-'+f.type+'"><strong>'+esc(f.label)+' · '+typeNames[f.type]+'</strong><span>'+agents[f.from].name+' → '+agents[f.to].name+'</span>'+(f.why?'<small>'+esc(f.why)+'</small>':'')+'</li>').join('')+'</ul>':'<p class="ec3-note">Aucun flux de cette nature dans cet échange.</p>';
    function show(){
      const host=root.querySelector('[data-city-panel]'),controls=root.querySelector('[data-city-controls]');
      if(mode==='explore'){
        const a=agents[agent];
        controls.innerHTML='<div class="ec3-agent-shortcuts" aria-label="Choisir un agent">'+entries.map(([key,item])=>btn(icon(item.icon)+item.name,'ec3-agent-shortcut','data-pick="'+key+'" aria-pressed="'+(agent===key)+'" style="--ec3-agent:'+item.color+'"')).join('')+'</div>';
        host.innerHTML='<article class="ec3-agent-card" style="--ec3-agent:'+a.color+'"><span class="ec3-eyebrow">Carnet d’exploration</span><h2>'+icon(a.icon)+a.name+'</h2><p>'+a.text+'</p><div class="ec3-main-role"><span>Fonction économique principale</span><strong>'+primary[agent]+'</strong></div><p><strong>Autres rôles</strong></p><ul class="ec3-roles">'+other[agent].map(r=>'<li>'+icon('check')+r+'</li>').join('')+'</ul>'+btn('Observer un échange '+icon('play'),'ec3-primary','data-choose-op="'+a.op+'"')+'</article>';
        draw({highlights:[agent],onSelect:key=>{agent=key;show();focus('button[data-pin="'+key+'"]');announce(agents[key].name+' sélectionné.');}});return;
      }
      if(mode==='observe'){
        const operation=operations[op],g=operation.flows.filter(f=>filter==='all'||f.type===filter);
        controls.innerHTML='<div class="ec3-observe-controls"><label>Échange à observer<select data-op>'+Object.entries(operations).map(([key,o])=>'<option value="'+key+'"'+(key===op?' selected':'')+'>'+o.name+'</option>').join('')+'</select></label><div class="ec3-filters" role="group" aria-label="Filtrer les flux">'+[['all','Tous les flux'],['r','Flux réels'],['m','Flux monétaires']].map(([key,name])=>btn(name,'ec3-pill','data-filter="'+key+'" aria-pressed="'+(filter===key)+'"')).join('')+'</div>'+btn(icon('play')+' Rejouer l’animation','ec3-primary','data-replay')+btn('Tout afficher','ec3-soft','data-instant')+'</div>';
        host.innerHTML='<span class="ec3-eyebrow">Sens de circulation</span><h2>'+operation.name+'</h2><p>'+operation.caption+'</p>'+renderFlows(g);
        play(true);return;
      }
      controls.innerHTML='';
      const mod=mode==='build'?window.C03CityBuild:window.C03CityStory;
      draw();
      if(mod?.mount)dispose=mod.mount(host,{agents,draw,announce,renderFlows,showMap});
      else host.textContent='Ce module n’est pas chargé.';
    }
    function play(animate){
      const o=operations[op],g=o.flows.filter(f=>filter==='all'||f.type===filter);
      draw({flows:g,highlights:o.flows.flatMap(f=>[f.from,f.to]),animate,sequential:true});
    }
    function render(){
      dispose?.();dispose=null;
      root.innerHTML='<section class="ec3-circuit"><div class="ec3-heading"><div><span class="ec3-eyebrow">Chapitre 3 · Laboratoire</span><h1>Le circuit économique <em>interactif</em></h1><p>'+modes[mode][2]+'</p></div><span class="ec3-city-badge">'+icon('building')+' Les 5 pôles de la ville</span></div><nav class="ec3-modebar" aria-label="Modes du circuit">'+Object.entries(modes).map(([key,[label,symbol]])=>btn(icon(symbol)+label,'ec3-mode','data-mode="'+key+'" aria-pressed="'+(mode===key)+'"')).join('')+'</nav><div data-city-controls></div><div class="ec3-city-grid"><div data-city-map tabindex="-1" role="region" aria-label="Carte des échanges"></div><div class="ec3-side" data-city-panel></div></div><div class="ec3-legend"><span><i class="is-r"></i> Flux réel</span><span><i class="is-m"></i> Flux monétaire</span><span>La pointe indique le destinataire.</span></div><p class="ec3-announcement ec3-sr" role="status"></p></section>';
      show();
    }
    const click=ev=>{
      const b=ev.target.closest('button');
      if(!b||!root.contains(b))return;
      const d=b.dataset;
      if(d.mode&&Object.hasOwn(modes,d.mode)&&b.matches('.ec3-mode')){mode=d.mode;render();focus('.ec3-mode[data-mode="'+mode+'"]');}
      else if(d.pick){agent=d.pick;show();focus('[data-pick="'+agent+'"]');}
      else if(d.chooseOp){mode='observe';op=d.chooseOp;filter='all';render();focus('[data-op]');}
      else if(d.filter){filter=d.filter;show();focus('[data-filter="'+filter+'"]');}
      else if('replay' in d){play(true);announce(reduce()?'Les flux sont affichés sans animation.':'Animation relancée.');}
      else if('instant' in d){play(false);announce('Les flux sont affichés.');}
    };
    const change=ev=>{if(ev.target.matches('select[data-op]')){op=ev.target.value;filter='all';show();focus('[data-op]');}};
    root.addEventListener('click',click);root.addEventListener('change',change);
    root._ec3CircuitDestroy=()=>{dispose?.();root.removeEventListener('click',click);root.removeEventListener('change',change);};
    render();
  }
  window.C03Circuit={mount,operations,agents};
})();
