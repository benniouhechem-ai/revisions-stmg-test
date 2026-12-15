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
    velo:{name:'Un vélo réparé',caption:'Un ménage règle une réparation de vélo à l’atelier.',flows:[
      flow('e','h','r','Service de réparation','L’atelier réalise la réparation pour le ménage : c’est un service, donc un flux réel.'),
      flow('h','e','m','Paiement','Le ménage règle la prestation à l’atelier : la monnaie va du client vers le vendeur.')]},
    emploi:{name:'Travail et salaire',caption:'Une salariée travaille dans l’atelier et perçoit son salaire.',flows:[
      flow('h','e','r','Travail fourni','La salariée appartient au groupe des ménages. Elle fournit son travail à l’entreprise.'),
      flow('e','h','m','Salaire versé','L’entreprise verse la rémunération à la salariée ; elle appartient au groupe des ménages.')]},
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
  const challenges = [
    {ref:'emploi',which:1,prompt:'L’atelier verse son salaire à une employée.',hint:'Repère celui qui verse la rémunération, pas celui qui travaille.'},
    {ref:'velo',which:0,prompt:'Un client récupère son vélo après réparation.',hint:'Ce flux représente ce qui a été fait pour le client, indépendamment de ce qu’il règle.'},
    {ref:'impot',which:0,prompt:'Un ménage s’acquitte d’un impôt auprès de l’administration.',hint:'Qui verse l’argent ? La question ne porte pas sur l’utilisation de cet argent.'},
    {ref:'export',which:0,prompt:'Un vélo fabriqué en France est livré à un client non résident.',hint:'Suis le déplacement du vélo, pas celui de l’argent.'},
    {ref:'import',which:0,prompt:'L’atelier reçoit des pièces commandées auprès d’un fournisseur non résident.',hint:'On se place en France : le produit entre-t-il dans le pays ou en sort-il ?'}
  ];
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
  const entries = Object.entries(agents);
  const modes = {explore:['Explorer','locate'],observe:['Observer','play'],build:['Construire','link'],impact:['Comprendre les conséquences','chart']};
  const typeNames = {r:'Flux réel',m:'Flux monétaire'};
  const euros = n => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
  let instance = 0;
  function mount(root, options = {}) {
    if (!root || typeof root.querySelector !== 'function') return;
    const activity = options.view === 'activity';
    const id = 'ec3c-'+(++instance);
    const state = {
      mode:activity?'build':(Object.hasOwn(modes, options.mode) ? options.mode : 'explore'),
      agent:'h',op:'velo',filter:'all',animate:true,
      index:0,correct:0,result:null,hint:false,source:'',target:'',type:'',picking:'source',
      quantity:60,announced:false
    };
    const modeTitle = () => ({
      explore:'Rencontre les agents',observe:'Suis les flux',build:'Un circuit à reconstruire',impact:'Et si les dépenses changeaient ?'
    })[state.mode];
    const currentChallenge = () => challenges[state.index];
    const answer = () => currentChallenge() && operations[currentChallenge().ref].flows[currentChallenge().which];
    const full = () => state.index >= challenges.length;
    const names = () => entries.map(([key,item])=>'<option value="'+key+'">'+item.name+'</option>').join('');
    const setFocus = query => root.querySelector(query)?.focus({preventScroll:true});
    const say = words => root.querySelector('.ec3-announcement').textContent = words;
    const simple = (label, cls, details='', type='button') => '<button class="ec3-btn '+cls+'" type="'+type+'" '+details+'>'+label+'</button>';

    function graph() {
      if (state.mode === 'observe') {
        return operations[state.op].flows.filter(x=>state.filter==='all'||x.type===state.filter);
      }
      if(state.mode==='impact') return operations.velo.flows;
      if(state.mode==='build'&&state.result) return [answer()].filter(Boolean);
      if(state.mode==='build'&&state.source&&state.target&&state.type&&state.source!==state.target) return [flow(state.source,state.target,state.type,'Proposition','')];
      return [];
    }
    function geometry(f) {
      const a=agents[f.from], b=agents[f.to];
      const x=a.x*10,y=a.y*6.2,X=b.x*10,Y=b.y*6.2, dx=X-x,dy=Y-y;
      const len=Math.hypot(dx,dy), ux=dx/len,uy=dy/len;
      const start={x:x+ux*76,y:y+uy*48}, end={x:X-ux*82,y:Y-uy*55};
      const off=f.type==='m'?66:55;
      const nx=-uy*off,ny=ux*off;
      const control={x:(x+X)/2+nx,y:(y+Y)/2+ny};
      return {d:'M '+start.x+' '+start.y+' Q '+control.x+' '+control.y+' '+end.x+' '+end.y,
        px:(start.x+2*control.x+end.x)/40,py:(start.y+2*control.y+end.y)/24.8};
    }
    function curve(f,k) {
      const {d}=geometry(f);
      return '<path class="ec3-flow-shadow" d="'+d+'"/><path id="'+id+'-path-'+k+'" class="ec3-flow ec3-flow-'+f.type+'" d="'+d+'" marker-end="url(#'+id+'-arr-'+f.type+')"/>'+
        (state.animate&&(state.mode!=='build'||state.result) ? '<circle r="9" class="ec3-dot ec3-flow-'+f.type+'"><animateMotion dur="2.1s" begin="'+k*.28+'s" repeatCount="indefinite" path="'+d+'"/></circle>' : '');
    }
    function captions(g) {
      return '<div class="ec3-flow-captions" aria-hidden="true">'+g.map(f=>{
        const {px,py}=geometry(f);
        const label=f.label==='Proposition'?typeNames[f.type]:f.label;
        return '<span class="is-'+f.type+'" style="--ec3-fx:'+px+'%;--ec3-fy:'+py+'%"><b>'+(f.type==='m'?'€':'→')+'</b><span>'+label+'</span></span>';
      }).join('')+'</div>';
    }
    function scene() {
      const g = graph();
      const svg = '<svg class="ec3-network-arrows" aria-hidden="true" viewBox="0 0 1000 620" preserveAspectRatio="none"><defs>'+
        ['r','m'].map(t=>'<marker id="'+id+'-arr-'+t+'" markerWidth="37" markerHeight="37" markerUnits="userSpaceOnUse" orient="auto" refX="5.6" refY="3" viewBox="0 0 6 6"><path d="m0 0 6 3-6 3z" class="ec3-marker-'+t+'"/></marker>').join('')+
        '</defs>'+g.map(curve).join('')+'</svg>';
      return '<div class="ec3-city-grid"><figure class="ec3-map" aria-label="Carte illustrée des cinq pôles économiques">'+
        '<img src="./c03-art/city.webp" alt="" class="ec3-scenery" fetchpriority="high">'+svg+captions(g)+
        entries.map(([key,item])=>{
          const active=state.mode==='explore'&&state.agent===key;
          const sel=state.mode==='build'?(state.source===key?' Départ':(state.target===key?' Arrivée':'')):'';
          const interactive=state.mode==='explore'||(state.mode==='build'&&!full()&&!state.result);
          const css=' style="--ec3-x:'+item.x+'%;--ec3-y:'+item.y+'%;--ec3-agent:'+item.color+'"';
          const mapName=key==='a'?'<span class="ec3-map-full">Administrations publiques</span><span class="ec3-map-compact" aria-hidden="true">Adm. publiques</span>':item.name;
          const label='<span class="ec3-map-medal">'+icon(item.icon)+'</span><span class="ec3-map-name">'+mapName+'</span>'+(sel?'<small>'+sel.trim()+'</small>':'');
          return interactive?'<button type="button" class="ec3-pin'+((active||sel)?' is-selected':'')+'"'+css+' data-agent="'+key+'"'+(state.mode==='explore'?' aria-pressed="'+active+'"':' aria-label="'+item.name+sel+'"')+'>'+label+'</button>':
            '<span class="ec3-pin"'+css+'>'+label+'</span>';
        }).join('')+
        '<figcaption class="ec3-map-caption">La place des échanges</figcaption></figure>'+
        '<div class="ec3-side" id="'+id+'-side">'+panel()+(activity?'<img class="ec3-activity-art" src="./c03-art/lesson-8.webp" alt="" decoding="async">':'')+'</div></div>';
    }
    const agentButton = (key,item) => simple(icon(item.icon)+item.name,'ec3-agent-shortcut','data-agent="'+key+'" aria-pressed="'+(state.agent===key)+'" style="--ec3-agent:'+item.color+'"');
    function panel() {
      if(state.mode==='explore') {
        const a = agents[state.agent];
        return '<article class="ec3-agent-card" style="--ec3-agent:'+a.color+'"><span class="ec3-eyebrow">Carnet d’exploration</span><h2 tabindex="-1" data-panel-title>'+icon(a.icon)+a.name+'</h2>'+
          '<p>'+a.text+'</p><ul class="ec3-roles">'+a.roles.map(r=>'<li>'+icon('check')+r+'</li>').join('')+'</ul>'+
          simple('Observer un échange '+icon('play'),'ec3-primary','data-choose-op="'+a.op+'"')+'</article>';
      }
      if(state.mode==='observe') {
        const op=operations[state.op], g=graph();
        return '<span class="ec3-eyebrow">Sens de circulation</span><h2 tabindex="-1" data-panel-title>'+op.name+'</h2><p>'+op.caption+'</p>'+
          (g.length?'<ul class="ec3-flow-list">'+g.map(f=>'<li class="is-'+f.type+'"><strong>'+f.label+'</strong><span>'+agents[f.from].name+' → '+agents[f.to].name+'</span><small>'+f.why+'</small></li>').join('')+'</ul>':
            '<div class="ec3-note">Aucun '+(state.filter==='m'?'flux monétaire':'flux réel')+' n’est représenté dans cette opération.</div>');
      }
      if(state.mode==='build') {
        if(full()) return '<span class="ec3-eyebrow">Bilan de l’essai</span><h2 tabindex="-1" data-panel-title>'+state.correct+' / '+challenges.length+' du premier coup</h2><p>Tu as parcouru les cinq échanges. Rejoue pour t’entraîner à distinguer ce qui circule et dans quel sens.</p>'+
          simple('Recommencer','ec3-primary','data-restart');
        const c = currentChallenge();
        if(state.result) {
          const a=answer();
          return '<span class="ec3-eyebrow">Défi '+(state.index+1)+' / '+challenges.length+'</span><h2 tabindex="-1" data-panel-title class="ec3-result '+(state.result==='correct'?'is-right':'is-wrong')+'">'+(state.result==='correct'?'Bien orienté !':'Voici le bon circuit')+
            '</h2><p>'+c.prompt+'</p><div class="ec3-flow-list"><div class="ec3-line is-'+a.type+'"><strong>'+a.label+' · '+typeNames[a.type]+'</strong><span>'+agents[a.from].name+' → '+agents[a.to].name+'</span><small>'+a.why+'</small></div></div>'+
            simple(state.index===challenges.length-1?'Voir le bilan':'Défi suivant','ec3-primary','data-next')+
            (state.result==='correction'?simple('Réessayer ce défi','ec3-soft','data-retry'):'');
        }
        return '<span class="ec3-eyebrow">Défi '+(state.index+1)+' / '+challenges.length+'</span><h2 tabindex="-1" data-panel-title>Relie les agents</h2><p>'+c.prompt+'</p>'+
          '<form class="ec3-build-form" data-build><label>1. Point de départ<select required name="source"><option value="">Choisir un agent</option>'+names()+'</select></label>'+
          '<label>2. Point d’arrivée<select required name="target"><option value="">Choisir un agent</option>'+names()+'</select></label>'+
          '<label>3. Que fait circuler la flèche ?<select required name="type"><option value="">Identifier la nature</option><option value="r">Un flux réel (bien, service ou travail)</option><option value="m">Un flux monétaire (argent)</option></select></label>'+
          '<div class="ec3-build-actions">'+simple('Vérifier','ec3-primary','', 'submit')+simple(icon('bulb')+' Indice','ec3-soft','data-hint aria-expanded="'+state.hint+'"')+'</div>'+
          '<div class="ec3-hint" '+(state.hint?'':'hidden')+'>'+c.hint+'</div><p class="ec3-form-feedback" role="status"></p></form>';
      }
      return '<span class="ec3-eyebrow">Simulation · prix constant</span><h2 tabindex="-1" data-panel-title>Les clients de l’atelier</h2><p>Chaque réparation coûte <strong>30 €</strong>. L’atelier honore toutes les commandes du mois. La situation de départ est de 60 réparations.</p>'+
        '<label class="ec3-slider-label" for="'+id+'-qty">Réparations achetées : <output id="'+id+'-out" for="'+id+'-qty">'+state.quantity+'</output></label>'+
        '<input type="range" min="20" max="100" step="5" value="'+state.quantity+'" id="'+id+'-qty" data-qty>'+
        '<div class="ec3-sim-tags"><div><small>Dépenses des ménages</small><strong data-sim-value></strong></div><div><small>Recettes de l’atelier</small><strong data-sim-value></strong></div></div>'+
        '<p class="ec3-note"><strong>Dans le modèle :</strong> les réparations réalisées varient avec les commandes et les recettes avec les quantités. <span data-sim-summary></span></p>'+
        '<p class="ec3-note ec3-maybe"><strong>Dans la réalité :</strong> l’emploi peut changer, mais ce n’est pas automatique. Cela dépend notamment de la capacité disponible et de la durée du changement.</p>';
    }
    function controls() {
      if(state.mode==='explore') return '<div class="ec3-agent-shortcuts" aria-label="Choisir un agent">'+entries.map(([key,item])=>agentButton(key,item)).join('')+'</div>';
      if(state.mode==='observe') return '<div class="ec3-observe-controls"><label>Échange à observer<select data-op>'+Object.entries(operations).map(([key,o])=>'<option value="'+key+'"'+(key===state.op?' selected':'')+'>'+o.name+'</option>').join('')+'</select></label>'+
         '<div class="ec3-filters" role="group" aria-label="Filtrer les flux">'+[['all','Tous les flux'],['r','Flux réels'],['m','Flux monétaires']].map(([key,name])=>simple(name,'ec3-pill','data-filter="'+key+'" aria-pressed="'+(key===state.filter)+'"')).join('')+'</div>'+
         simple(state.animate?'Suspendre l’animation':'Animer les flux','ec3-soft','data-animate aria-pressed="'+state.animate+'"')+'</div>';
      if(state.mode==='build') return '<div class="ec3-build-meta"><p>'+icon('link')+' Choisis le départ, puis l’arrivée et la nature du flux. Tu peux cliquer sur la carte ou utiliser les listes.</p>'+
        '<ol class="ec3-progress" aria-label="'+Math.min(challenges.length,state.index+Number(!!state.result))+' défis corrigés sur '+challenges.length+'">'+challenges.map((_,i)=>'<li class="'+(i<state.index||(i===state.index&&state.result)?'is-done':(i===state.index?'is-now':''))+'" aria-label="Défi '+(i+1)+'">'+(i<state.index||(i===state.index&&state.result)?icon('check'):i+1)+'</li>').join('')+'</ol></div>';
      return '<div class="ec3-impact-meta"><p>'+icon('chart')+' Une expérience avec des données fictives et un seul changement à la fois.</p>'+simple(state.animate?'Suspendre l’animation':'Animer les flux','ec3-soft','data-animate aria-pressed="'+state.animate+'"')+'</div>';
    }
    function legend() {
      return (state.mode==='observe'||state.mode==='impact'||(state.mode==='build'&&state.result))?
      '<div class="ec3-legend"><span><i class="is-r"></i> Flux réel</span><span><i class="is-m"></i> Flux monétaire</span><span>La pointe indique le destinataire.</span></div>':'';
    }
    function render() {
      root.innerHTML = '<section class="ec3-circuit '+(activity?'ec3-activity':'')+'"><div class="ec3-heading"><div><span class="ec3-eyebrow">Chapitre 3 · '+(activity?'Défi interactif':'Laboratoire')+'</span>'+
        '<h1>'+(activity?'À toi de jouer !':'Le circuit économique <em>interactif</em>')+'</h1><p>'+modeTitle()+'</p></div><span class="ec3-city-badge">'+icon(activity?'locate':'building')+' '+(activity?'5 échanges à analyser':'Les 5 pôles de la ville')+'</span></div>'+
        (!activity?'<nav class="ec3-modebar" aria-label="Modes du circuit">'+Object.entries(modes).map(([key,[label,symbol]])=>simple(icon(symbol)+label,'ec3-mode','data-mode="'+key+'" aria-pressed="'+(key===state.mode)+'"')).join('')+'</nav>':'')+
        controls()+scene()+legend()+'<p class="ec3-announcement ec3-sr" role="status"></p></section>';
      const form=root.querySelector('[data-build]');
      if(form) {form.elements.source.value=state.source;form.elements.target.value=state.target;form.elements.type.value=state.type;}
      if(state.mode==='impact') simulate();
    }
    function simulate() {
      const amount=state.quantity*30, diff=amount-1800;
      root.querySelector('#'+id+'-out').value=state.quantity;
      root.querySelectorAll('[data-sim-value]').forEach(x=>x.textContent=euros(amount));
      root.querySelector('[data-sim-summary]').textContent=diff===0?'C’est le montant de départ (1 800 €).':'Cela représente '+euros(Math.abs(diff))+' '+(diff<0?'de moins':'de plus')+' qu’au départ (1 800 €).';
    }
    const resetChoice=()=>{state.source='';state.target='';state.type='';state.picking='source';state.result=null;state.hint=false;};
    function onClick(event) {
      const b=event.target.closest('button');
      if(!b||!root.contains(b)) return;
      const d=b.dataset;
      if(d.mode) {state.mode=d.mode;render();setFocus('[data-mode="'+state.mode+'"]');say(modeTitle());return;}
      if(d.agent&&state.mode==='explore') {state.agent=d.agent;render();setFocus((b.classList.contains('ec3-pin')?'.ec3-pin':'.ec3-agent-shortcut')+'[data-agent="'+d.agent+'"]');say('Agent sélectionné : '+agents[d.agent].name+'. Détails dans le carnet d’exploration.');return;}
      if(d.agent&&state.mode==='build'&&!full()&&!state.result) {
        const field=state.picking;
        state[field]=d.agent;state.picking=field==='source'?'target':'source';render();
        setFocus('.ec3-pin[data-agent="'+d.agent+'"]');
        say((field==='source'?'Point de départ : ':'Point d’arrivée : ')+agents[d.agent].name+'. '+(field==='source'?'Choisis maintenant l’arrivée.':'Choisis la nature du flux dans la liste.'));
        return;
      }
      if(d.chooseOp) {state.mode='observe';state.op=d.chooseOp;state.filter='all';render();setFocus('[data-op]');return;}
      if(d.filter) {state.filter=d.filter;render();setFocus('[data-filter="'+d.filter+'"]');return;}
      if('animate' in d) {state.animate=!state.animate;render();setFocus('[data-animate]');return;}
      if('hint' in d) {
        state.hint=!state.hint;
        const h=root.querySelector('.ec3-hint');h.hidden=!state.hint;
        b.setAttribute('aria-expanded',String(state.hint));if(state.hint)say(h.textContent);
        return;
      }
      if('reveal' in d) {state.result='correction';render();setFocus('[data-panel-title]');return;}
      if('retry' in d) {resetChoice();render();setFocus('[data-panel-title]');return;}
      if('next' in d) {
        state.index++;resetChoice();render();setFocus('[data-panel-title]');
        if(full()&&!state.announced){
          state.announced=true;
          if(typeof options.onComplete==='function') options.onComplete({activityId:'c03-circuit-reconstruction',correct:state.correct,total:challenges.length});
        }
        return;
      }
      if('restart' in d) {state.index=0;state.correct=0;state.announced=false;state.missed=new Set();resetChoice();render();setFocus('[data-panel-title]');}
    }
    function onChange(event) {
      const el=event.target;
      if('op' in el.dataset){state.op=el.value;state.filter='all';render();setFocus('[data-op]');return;}
      if(el.form?.matches('[data-build]')){
        state[el.name]=el.value;
        if(el.name==='source'||el.name==='target'){
          state.picking=el.name==='source'?'target':'source';
          root.querySelectorAll('.ec3-pin[data-agent]').forEach(pin=>{
            const key=pin.dataset.agent, label=state.source===key?'Départ':(state.target===key?'Arrivée':'');
            pin.classList.toggle('is-selected',!!label);
            pin.setAttribute('aria-label',agents[key].name+(label?' '+label:''));
            pin.querySelector('small')?.remove();
            if(label){const tag=document.createElement('small');tag.textContent=label;pin.append(tag);}
          });
        }
        const map=root.querySelector('.ec3-map');
        const temp=document.createElement('template');temp.innerHTML=scene();
        ['.ec3-network-arrows','.ec3-flow-captions'].forEach(sel=>map.querySelector(sel).replaceWith(temp.content.querySelector(sel)));
      }
    }
    function onInput(event) {if('qty' in event.target.dataset){state.quantity=+event.target.value;simulate();}}
    function onSubmit(event) {
      if(!event.target.matches('[data-build]'))return;
      event.preventDefault();
      const a=answer(), out=root.querySelector('.ec3-form-feedback');
      if(state.source===state.target){out.textContent='Choisis deux agents différents.';return;}
      if(state.source===a.from&&state.target===a.to&&state.type===a.type){
        state.result='correct';
        if(!state.missed?.has(state.index))state.correct++;
        render();setFocus('[data-panel-title]');return;
      }
      (state.missed ||= new Set()).add(state.index);
      const note=state.source===a.to&&state.target===a.from?'Le flux suit le sens inverse. Repère qui le fournit ou le verse.':
        state.source===a.from&&state.target===a.to?'Les agents et le sens sont corrects. Demande-toi si ce qui circule est de l’argent.':
        'Au moins un agent est incorrect. Qui fournit ce qui circule ? Qui le reçoit ?';
      out.innerHTML=note+' '+simple('Voir la correction','ec3-text-btn','data-reveal');
    }
    if(typeof root._ec3CircuitDestroy==='function')root._ec3CircuitDestroy();
    const events={click:onClick,change:onChange,input:onInput,submit:onSubmit};
    Object.entries(events).forEach(([name,fn])=>root.addEventListener(name,fn));
    root._ec3CircuitDestroy=()=>Object.entries(events).forEach(([name,fn])=>root.removeEventListener(name,fn));
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)state.animate=false;
    render();
  }
  window.C03Circuit = {mount};
})();
