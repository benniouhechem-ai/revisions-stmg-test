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
  const flowTiming=Object.freeze({departure:140,travel:1700,arrival:180,pause:280});
  let instance=0;
  function mount(root, options={}) {
    root._ec3CircuitDestroy?.();
    const id='ec3c-'+(++instance);
    let mode=Object.hasOwn(modes, options.mode)? options.mode:'explore',agent='h',op=Object.hasOwn(operations,options.operation)? options.operation:'velo',filter='all',dispose;
    const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
    const btn=(label,cls,data='')=>'<button class="ec3-btn '+cls+'" type="button" '+data+'>'+label+'</button>';
    const focus=q=>root.querySelector(q)?.focus({preventScroll:true});
    const showMap=({keepFocus=false}={})=>{const el=root.querySelector('[data-city-map]');if(!keepFocus)el?.focus({preventScroll:true});el?.querySelector('.ec3-map')?.scrollIntoView({block:'nearest',behavior:'auto'});};
    const announce=t=>{root.querySelector('.ec3-announcement').textContent=t;};
    let stopMotion, observer;
    function draw({flows=[],highlights=[],animate=false,onSelect,animateIndices}={}) {
      const host=root.querySelector('[data-city-map]');
      if(!host)return;
      stopMotion?.();
      observer?.disconnect();
      const focused=document.activeElement?.dataset?.pin;
      const g=flows.filter(f=>agents[f.from]&&agents[f.to]&&f.from!==f.to&&typeNames[f.type]);
      const nodes=new Set([...highlights,...g.flatMap(f=>[f.from,f.to])]);
      const animated=g.map((_,i)=>i).filter(i=>animate&&(!animateIndices||animateIndices.includes(i)));
      const motion=animated.length>0&&!reduce();
      host.innerHTML='<figure class="ec3-map" aria-label="Carte illustrée des cinq pôles économiques"><img src="./c03-art/city.webp" alt="" class="ec3-scenery" fetchpriority="high"><svg class="ec3-network-arrows" aria-hidden="true"></svg>'+
        entries.map(([key,item])=>{
          const active=nodes.has(key), tag=onSelect?'button':'span';
          const name=key==='a'?'<span class="ec3-map-full">Administrations publiques</span><span class="ec3-map-compact" aria-hidden="true">Adm. publiques</span>':item.name;
          return '<'+tag+' class="ec3-pin'+(active?' is-selected':'')+(nodes.size&&!active?' ec3-background-pin':'')+'" style="--ec3-x:'+item.x+'%;--ec3-y:'+item.y+'%;--ec3-agent:'+item.color+'" data-pin="'+key+'"'+(onSelect?' type="button" aria-pressed="'+active+'"':'')+'><span class="ec3-map-medal">'+icon(item.icon)+'</span><span class="ec3-map-name">'+name+'</span></'+tag+'>';
        }).join('')+'<figcaption class="ec3-map-caption">La place des échanges</figcaption></figure>'+
        (g.length?'<div class="ec3-map-phase" data-map-phase hidden aria-live="off"></div><ol class="ec3-map-key" aria-label="Légende numérotée de la carte">'+g.map((f,i)=>'<li class="is-'+f.type+'"><b aria-hidden="true">'+(i+1)+'</b><span><strong>'+esc(f.label)+' · '+typeNames[f.type]+'</strong><small>'+agents[f.from].name+' → '+agents[f.to].name+'</small></span></li>').join('')+'</ol>':'');
      const map=host.querySelector('.ec3-map'), svg=map.querySelector('.ec3-network-arrows'), phase=host.querySelector('[data-map-phase]');
      const pins=Object.fromEntries([...map.querySelectorAll('[data-pin]')].map(pin=>[pin.dataset.pin,pin]));
      const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
      const point=(a,c,b,t)=>lerp(lerp(a,c,t),lerp(c,b,t),t);
      const inside=(p,r)=>p.x>r.x-4&&p.x<r.x+r.w+4&&p.y>r.y-4&&p.y<r.y+r.h+4;
      const travelGlyph={
        book:'<path d="M2 5c4-2 7-1 10 1 3-2 6-3 10-1v14c-4-1-7-1-10 1-3-2-6-2-10-1zM12 6v14M5 8l4 1m6 0 4-1M5 12l4 1m6 0 4-1"/>',
        work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 011-1h6a1 1 0 011 1v2M3 12c5 4 13 4 18 0m-9 1v4"/>',
        bike:'<circle cx="5" cy="17" r="4"/><circle cx="19" cy="17" r="4"/><path d="M5 17l4-7 5 7H5l4-7-2-3m3 0H6m8 10 3-9h3l1 2"/>',
        cash:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9c2 0 3-1 3-2m8 10c0-1 1-2 3-2m-5-6a3 3 0 100 6m-5-3h4"/>',
        box:'<path d="m2 7 10-4 10 4v11l-10 4-10-4zm0 0 10 4 10-4m-10 4v11m-5-17 10 4v4"/>',
        service:'<path d="M9 19h6m-5 3h4m-6-6v-2a6 6 0 1 1 8 0v2z"/>'
      };
      const tokenFor=f=>f.type==='m'?'cash':/livre|prêt(?! gratuit de vélos)/i.test(f.label)?'book':/travail fourni|travail de/i.test(f.label)?'work':/vélo|réparation/i.test(f.label)&&!/banc/i.test(f.label)?'bike':/import|pièce|composant|banc/i.test(f.label)?'box':'service';
      const fixedAmount=f=>f.label.match(/\d[\d   ]*\s*€/u)?.[0]??'';
      const defs=['r','m'].map(t=>'<marker id="'+id+'-arr-'+t+'" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto" refX="11.5" refY="6" viewBox="0 0 13 12"><path d="M1 1L12 6L1 11z" class="ec3-marker-'+t+'" stroke="white" stroke-width="1.2" stroke-linejoin="round"/></marker>').join('');
      let geometry=[],lastSize='',active=-2,startTime,frame;
      let statusCode='';
      function layout(){
        const width=map.clientWidth,height=map.clientHeight;
        if(!width||!height||lastSize===width+'x'+height)return;
        lastSize=width+'x'+height;
        svg.setAttribute('viewBox','0 0 '+width+' '+height);
        svg.setAttribute('preserveAspectRatio','none');
        const base=svg.getBoundingClientRect();
        const rect=Object.fromEntries(Object.entries(pins).map(([k,el])=>{const r=el.getBoundingClientRect();return [k,{x:r.left-base.left,y:r.top-base.top,w:r.width,h:r.height}];}));
        const center=k=>({x:rect[k].x+rect[k].w/2,y:rect[k].y+rect[k].h/2});
        const markerCenter=k=>{
          const m=pins[k].querySelector('.ec3-map-medal').getBoundingClientRect();
          return {x:m.left-base.left+m.width/2-(width>340?4:0),y:m.top-base.top+m.height/2-(width<=340?8:0)};
        };
        const reserved=[];
        geometry=g.map((f,i)=>{
          const a=center(f.from),b=center(f.to),dx=b.x-a.x,dy=b.y-a.y,len=Math.max(1,Math.hypot(dx,dy));
          const parallel=g.filter(x=>x.from===f.from&&x.to===f.to);
          const opposite=g.some(x=>x.from===f.to&&x.to===f.from);
          const sameIndex=g.slice(0,i).filter(x=>x.from===f.from&&x.to===f.to).length;
          const lane=Math.min(100,len*.37)*(opposite?(1+sameIndex*.68):parallel.length>1?(sameIndex%2?-1:1)*(1+Math.floor(sameIndex/2)*.75):.34);
          const c={x:(a.x+b.x)/2-dy/len*lane,y:(a.y+b.y)/2+dx/len*lane};
          let t0=0,t1=1;
          // Clip the line outside the actual HTML labels; the traveler goes all the way to the destination.
          while(t0<.49&&inside(point(a,c,b,t0),rect[f.from]))t0+=.0125;
          while(t1>.51&&inside(point(a,c,b,t1),rect[f.to]))t1-=.0125;
          const u=point(a,c,b,t0),v=point(a,c,b,t1);
          const tangent=lerp({x:c.x-a.x,y:c.y-a.y},{x:b.x-c.x,y:b.y-c.y},t0);
          const ctrl={x:u.x+(t1-t0)*tangent.x,y:u.y+(t1-t0)*tangent.y};
          const d='M'+u.x+' '+u.y+' Q'+ctrl.x+' '+ctrl.y+' '+v.x+' '+v.y;
          const order=[.48,.61,.35,.72,.25,.82,.16];
          const locations=order.map(fr=>point(u,ctrl,v,fr));
          const collisionFree=p=>p.x>14&&p.x<width-14&&p.y>14&&p.y<height-14&&!Object.values(rect).some(r=>inside(p,{x:r.x-10,y:r.y-10,w:r.w+20,h:r.h+20}))&&reserved.every(r=>Math.hypot(r.x-p.x,r.y-p.y)>23);
          let marker=locations.find(collisionFree);
          if(!marker){
            const normal={x:-dy/len,y:dx/len};
            marker=locations.flatMap(p=>[22,-22,38,-38].map(o=>({x:p.x+normal.x*o,y:p.y+normal.y*o}))).find(collisionFree);
          }
          marker=marker||locations[0];reserved.push(marker);
          return {f,a,b,c,d,marker,ins:markerCenter(f.from),out:markerCenter(f.to)};
        });
        svg.innerHTML='<defs>'+defs+'</defs>'+geometry.map(({f,d,marker},i)=>'<g class="ec3-route" data-flow-index="'+i+'" data-from="'+f.from+'" data-to="'+f.to+'" data-type="'+f.type+'"><path class="ec3-flow-shadow" d="'+d+'"/><path class="ec3-flow ec3-flow-'+f.type+'" d="'+d+'" marker-end="url(#'+id+'-arr-'+f.type+')"/><g transform="translate('+marker.x+' '+marker.y+')" class="ec3-index ec3-index-'+f.type+'"><circle r="10.5"/><text text-anchor="middle" dominant-baseline="central">'+(i+1)+'</text></g></g>').join('')+'<g class="ec3-traveler" data-flow-token hidden></g>';
      }
      const cssState=(i,phaseKey)=>{
        const gf=g[i];
        if(!gf)return;
        const arriving=phaseKey==='arrival';
        Object.values(pins).forEach(p=>p.classList.remove('ec3-sending','ec3-receiving'));
        pins[arriving?gf.to:gf.from]?.classList.add(arriving?'ec3-receiving':'ec3-sending');
        if(phase){
          const verb=arriving?'À l’arrivée':phaseKey==='departure'?'Au départ':'En circulation';
          const message=arriving?(gf.why||'Le flux est arrivé chez le destinataire.'):(agents[gf.from].name+' → '+agents[gf.to].name);
          phase.hidden=false;phase.className='ec3-map-phase is-'+gf.type;
          phase.innerHTML='<strong>'+verb+' · '+esc(gf.label)+' — '+typeNames[gf.type]+'</strong><small>'+esc(message)+'</small>';
        }
      };
      function clearMotion(){
        cancelAnimationFrame(frame);
        Object.values(pins).forEach(p=>p.classList.remove('ec3-sending','ec3-receiving'));
        const token=svg.querySelector('[data-flow-token]');
        if(token){token.setAttribute('hidden','');token.style.visibility='hidden';}
        svg.querySelectorAll('.ec3-route').forEach(el=>{el.style.opacity='1';});
        map.classList.remove('ec3-map-playing');
      }
      function tick(now){
        if(!map.isConnected||reduce()){clearMotion();return;}
        if(startTime==null)startTime=now;
        const elapsed=now-startTime;
        const arrivalAt=flowTiming.departure+flowTiming.travel;
        const fadeEnd=arrivalAt+flowTiming.arrival;
        const span=fadeEnd+flowTiming.pause, n=Math.floor(elapsed/span);
        const t=elapsed%span;
        if(n>=animated.length){clearMotion();return;}
        const i=animated[n], geom=geometry[i];
        if(!geom){frame=requestAnimationFrame(tick);return;}
        const token=svg.querySelector('[data-flow-token]');
        const kind=tokenFor(geom.f);
        if(active!==i||token.dataset.kind!==kind){
          active=i;
          const amount=fixedAmount(geom.f);
          token.dataset.kind=kind;token.dataset.flow=i;
          token.setAttribute('class','ec3-traveler is-'+geom.f.type);
          token.innerHTML='<circle r="19"/><g transform="translate(-12,-12)">'+travelGlyph[kind]+'</g>'+(amount?'<rect x="-29" y="21" width="58" height="17" rx="7"/><text x="0" y="33" text-anchor="middle">'+esc(amount)+'</text>':'');
        }
        token.toggleAttribute('hidden',t>=fadeEnd);
        token.style.visibility=t>=fadeEnd?'hidden':'visible';
        const pct=Math.max(0,Math.min(1,(t-flowTiming.departure)/flowTiming.travel));
        let p=point(geom.a,geom.c,geom.b,pct);
        if(pct<.24)p=lerp(geom.ins,p,pct/.24);
        else if(pct>.76)p=lerp(p,geom.out,(pct-.76)/.24);
        token.setAttribute('transform','translate('+p.x+' '+p.y+')');
        token.dataset.progress=pct.toFixed(3);
        token.style.opacity=String(Math.max(0,Math.min(1,1-(t-arrivalAt)/flowTiming.arrival)));
        const phaseKey=pct>=1?'arrival':pct<=0?'departure':'travel';
        const nextStatus=i+':'+phaseKey;
        if(nextStatus!==statusCode){statusCode=nextStatus;cssState(i,phaseKey);}
        svg.querySelectorAll('.ec3-route').forEach((el,k)=>{el.style.opacity=animated.indexOf(k)<=n?'1':'0';});
        frame=requestAnimationFrame(tick);
      }
      layout();
      const resizeObserver=new ResizeObserver(()=>{if(!map.isConnected)resizeObserver.disconnect();else layout();});
      observer=resizeObserver;observer.observe(map);
      stopMotion=clearMotion;
      if(motion){
        map.classList.add('ec3-map-playing');
        svg.querySelectorAll('.ec3-route').forEach((el,i)=>{if(animated.includes(i))el.style.opacity='0';});
        frame=requestAnimationFrame(tick);
      }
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
      if(mod?.mount)dispose=mod.mount(host,{agents,draw,announce,renderFlows,showMap,onBilan:options.onBilan,onComplete:options.onComplete});
      else host.textContent='Ce module n’est pas chargé.';
    }
    function play(animate){
      const o=operations[op],g=o.flows.filter(f=>filter==='all'||f.type===filter);
      draw({flows:g,highlights:o.flows.flatMap(f=>[f.from,f.to]),animate});
    }
    function render(){
      stopMotion?.();observer?.disconnect();dispose?.();dispose=null;
      root.innerHTML='<section class="ec3-circuit"><div class="ec3-heading"><div><span class="ec3-eyebrow">Chapitre 3 · Laboratoire</span><h1>Le circuit économique <em>interactif</em></h1><p>'+modes[mode][2]+'</p></div><span class="ec3-city-badge">'+icon('building')+' Les 5 pôles de la ville</span></div><nav class="ec3-modebar" aria-label="Modes du circuit">'+Object.entries(modes).map(([key,[label,symbol]])=>btn(icon(symbol)+label,'ec3-mode','data-mode="'+key+'" aria-pressed="'+(mode===key)+'"')).join('')+'</nav><div data-city-controls></div><p class="ec3-orientation-note">Tu peux tourner ton écran pour agrandir la carte.</p><div class="ec3-city-grid"><div data-city-map tabindex="-1" role="region" aria-label="Carte des échanges"></div><div class="ec3-side" data-city-panel></div></div><div class="ec3-legend"><span><i class="is-r"></i> Flux réel</span><span><i class="is-m"></i> Flux monétaire</span><span>La pointe indique le destinataire.</span></div><p class="ec3-announcement ec3-sr" role="status"></p></section>';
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
      else if('replay' in d){play(true);showMap();announce(reduce()?'Les flux sont affichés sans animation.':'Animation relancée.');}
      else if('instant' in d){play(false);announce('Les flux sont affichés.');}
    };
    const change=ev=>{if(ev.target.matches('select[data-op]')){op=ev.target.value;filter='all';show();focus('[data-op]');}};
    root.addEventListener('click',click);root.addEventListener('change',change);
    root._ec3CircuitDestroy=()=>{stopMotion?.();observer?.disconnect();dispose?.();root.removeEventListener('click',click);root.removeEventListener('change',change);};
    render();
  }
  window.C03Circuit={mount,operations,agents};
})();
