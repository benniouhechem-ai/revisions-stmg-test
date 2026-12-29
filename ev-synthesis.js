/* ÉduVision — cartes de synthèse. Données et vues séparées pour réemploi hors du chapitre pilote. */
(() => {
  'use strict';
  const texts = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {
    choice:'<path d="M12 21V10m0 0-5-5m5 5 5-5M4 5h3v3m10-3h3v3" />',
    balance:'<path d="M12 3v17M6 20h12M4 7h16M6 7l-4 8h8L6 7Zm12 0-4 8h8l-4-8Z"/>',
    gears:'<circle cx="11" cy="12" r="4"/><path d="M11 3v3m0 12v3M2 12h3m12 0h3m-15-6 2 2m8 8 2 2M5 18l2-2m8-8 2-2"/>',
    market:'<path d="M3 9h18l-2-5H5L3 9Zm1 0v11h16V9M8 20v-6h5v6M15 12h3"/>',
    route:'<path d="M3 7h17m-4-4 4 4-4 4m5 6H4m4-4-4 4 4 4"/>',
    coins:'<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 2 3 3 6 3m-6-3v4c0 2 3 3 6 3"/><ellipse cx="16" cy="13" rx="5" ry="3"/><path d="M11 13v5c0 2 2 3 5 3s5-1 5-3v-5"/>',
    tag:'<path d="M12 3h7l3 3v7l-9 9L3 12l9-9Z"/><circle cx="17" cy="8" r="1"/>',
    wallet:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M21 10h-6v4h6m-4-2h1"/>',
    print:'<path d="M6 8V3h12v5M6 17H3v-7h18v7h-3M6 14h12v7H6zm11-3h1"/>'
  };
  const pict = id => `<svg class="evs-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[id] || icons.route}</svg>`;

  const sharedC3 = [
    {
      id:'echanges', title:'Les échanges économiques', number:'01', type:'mind', icon:'choice', label:'Carte mentale',
      heading:'Pourquoi échange-t-on ?', intro:'Des ressources rares à la rencontre entre l’offre et la demande.',
      center:{heading:'Choisir, se spécialiser, échanger', image:'c03-art/hero.webp'},
      cards:[
        {key:'choice',color:'prune',link:'Rareté des ressources → choix',title:'Rareté des ressources et choix',image:'c03-art/lea-2.webp',points:['Temps, travail et équipements sont limités.','Choisir une possibilité, c’est renoncer à la meilleure autre possibilité.']},
        {key:'balance',color:'cobalt',link:'Choix → coût d’opportunité',title:'Coût d’opportunité',image:'c03-art/agent-2.webp',points:['C’est la valeur de la meilleure possibilité abandonnée.','À durée identique : quantité abandonnée ÷ quantité obtenue.']},
        {key:'gears',color:'teal',link:'Spécialisation → échanges',title:'Spécialisation',image:'c03-art/lesson-2.webp',points:['Une personne ou une organisation se concentre sur ce qu’elle produit.','Elle échange pour obtenir les biens et services qu’elle ne produit pas.']},
        {key:'market',color:'gold',link:'Échanges → rencontre entre offre et demande',title:'Marché, offre et demande',image:'c03-art/lesson-3.webp',points:['Le marché organise la rencontre entre offreurs et demandeurs.','Les vendeurs proposent des biens ou des services, les acheteurs souhaitent les acquérir.']}
      ],
      takeaway:{title:'Un calcul pour vérifier', text:'Dans le même temps, un atelier peut faire 6 réparations ou fabriquer 3 sacs. Fabriquer un sac coûte 6 ÷ 3 = 2 réparations abandonnées par sac.'}
    },
    {
      id:'circuit', title:'Le circuit économique', number:'02', type:'network', icon:'route', label:'Schéma de synthèse',
      heading:'Qui reçoit quoi ?', intro:'Les flèches partent de l’agent qui fournit et pointent vers celui qui reçoit.',
      agents:[
        {id:'public',label:'Administrations publiques', short:'Administrations', role:'Services collectifs', image:'c03-art/agent-3.webp', x:24,y:16},
        {id:'home',label:'Ménages', short:'Ménages', role:'Travail et consommation', image:'c03-art/agent-1.webp',x:356,y:16},
        {id:'firm',label:'Entreprises', short:'Entreprises', role:'Production de biens et services', image:'c03-art/agent-2.webp',x:688,y:16},
        {id:'bank',label:'Banques', short:'Banques', role:'Paiements et financement', image:'c03-art/agent-4.webp',x:356,y:246},
        {id:'foreign',label:'Reste du monde', short:'Reste du monde', role:'Agents non résidents', image:'c03-art/agent-5.webp',x:688,y:246}
      ],
      groups:[
        {symbol:'A',label:'Services collectifs et prélèvements', x:290,y:35,flows:[
          {from:'public',to:'home',type:'real',text:'Services collectifs', start:[233,70],end:[346,70]},
          {from:'home',to:'public',type:'money',text:'Impôts et autres prélèvements', start:[347,102],end:[234,102]}
        ]},
        {symbol:'B',label:'Travail, consommation et paiements', x:622,y:30,flows:[
          {from:'home',to:'firm',type:'real',text:'Travail',start:[565,46],end:[678,46]},
          {from:'firm',to:'home',type:'money',text:'Salaires',start:[679,70],end:[566,70]},
          {from:'firm',to:'home',type:'real',text:'Biens et services',start:[679,94],end:[566,94]},
          {from:'home',to:'firm',type:'money',text:'Paiements des achats',start:[565,118],end:[678,118]}
        ]},
        {symbol:'C',label:'Financement', x:510,y:193,flows:[
          {from:'bank',to:'home',type:'money',text:'Versement d’un crédit',start:[414,237],end:[414,144]},
          {from:'home',to:'bank',type:'money',text:'Remboursement du crédit et, selon le contrat, intérêts',start:[442,144],end:[442,237]}
        ]},
        {symbol:'D',label:'Échanges internationaux', x:860,y:193,flows:[
          {from:'foreign',to:'firm',type:'real',text:'Importations de biens et services',start:[719,237],end:[719,144]},
          {from:'firm',to:'foreign',type:'money',text:'Règlement des importations',start:[747,144],end:[747,237]},
          {from:'firm',to:'foreign',type:'real',text:'Exportations de biens et services',start:[775,144],end:[775,237]},
          {from:'foreign',to:'firm',type:'money',text:'Paiement des exportations',start:[803,237],end:[803,144]}
        ]}
      ],
      takeaway:{title:'Attention au sens',text:'Un emprunt de livre à la médiathèque est un service fourni au ménage : flux réel. Dans cet exemple, il n’y a pas de paiement direct.'}
    },
    {
      id:'monnaie', title:'La monnaie', number:'03', type:'triptych', icon:'coins', label:'Infographie',
      heading:'À quoi sert la monnaie ?', intro:'Trois fonctions à reconnaître dans les situations de tous les jours.',
      cards:[
        {key:'tag',color:'cobalt',title:'Unité de compte',visual:'compare',image:'c03-art/lea-casques-426.webp',alt:'Dans l’atelier, Léa compare le casque de vélo turquoise à 35 € et le casque bleu et orange à 50 €.',cue:'35 € < 50 €',sub:'Mesurer et comparer',text:'On exprime les prix dans une même unité.',example:'Un casque à 35 € coûte moins cher qu’un casque à 50 €.'},
        {key:'wallet',color:'teal',title:'Intermédiaire des échanges',image:'c03-art/lea-3.webp',alt:'Léa remet sa carte bancaire au réparateur pour régler la réparation de son vélo.',cue:'Réparation ↔ paiement',sub:'Faciliter les achats',text:'On paie sans devoir proposer en retour un bien que le vendeur souhaite recevoir.',example:'Je règle une réparation en euros, sans avoir à offrir un autre service au réparateur.'},
        {key:'coins',color:'prune',title:'Réserve de valeur',visual:'save',image:'c03-art/lea-epargne-426.webp',alt:'Chez elle, Léa glisse des billets dans une enveloppe : elle met 40 € de côté pour un achat futur.',cue:'40 € aujourd’hui → plus tard',sub:'Acheter plus tard',text:'On peut conserver de la monnaie pour une dépense future.',example:'Mettre 40 € de côté permet de les utiliser plus tard. Si les prix montent, ces 40 € achèteront moins.'}
      ],
      notes:[
        {title:'Troc : deux besoins doivent coïncider',text:'Si j’ai des pommes et que je veux du pain, il faut que le boulanger ait justement besoin de mes pommes.'},
        {title:'Monnaie ≠ moyen de paiement',text:'Les euros sur mon compte sont de la monnaie. Ma carte ou un virement permettent de transférer cette monnaie.'}
      ],
      takeaway:{title:'Les trois verbes repères',text:'Compter et comparer → payer → reporter un achat.'}
    }
  ];
  let serial = 0;
  const emphasis = str => texts(str).replace(/(ressources limitées|meilleure autre possibilité|meilleure possibilité abandonnée|offreurs et demandeurs|se concentre|biens et services|quantité abandonnée ÷ quantité obtenue)/g,'<strong>$1</strong>');
  const title = card => `<div class="evs-card-title"><span>${pict(card.key)}</span><h3>${texts(card.title)}</h3></div>`;
  function mind(item){
    return `<div class="evs-mind">
       <svg class="evs-mind-wires" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        <path class="prune" d="M500 250 C365 250 390 120 255 120"/><path class="cobalt" d="M500 250 C635 250 610 120 745 120"/>
        <path class="teal" d="M500 250 C365 250 390 380 255 380"/><path class="gold" d="M500 250 C635 250 610 380 745 380"/>
       </svg>
       <div class="evs-mind-center" ${item.center.image?'':'data-no-image'}>
         ${item.center.image?`<img src="${texts(item.center.image)}" alt="">`:''}
         <p>${texts(item.center.heading)}</p>
       </div>
       ${item.cards.map(card=>`<article class="evs-branch ${texts(card.color)}">${title(card)}${card.image?`<img class="evs-card-image" src="${texts(card.image)}" alt="">`:''}<ul>${card.points.map(line=>`<li>${emphasis(line)}</li>`).join('')}</ul><span class="evs-relationship">${texts(card.link)}</span></article>`).join('')}
     </div>`;
  }
  // Coordinates describe visual routing only; semantics stay in the shared chapter data.
  const layoutC3 = {
    box:[1120,552], size:[230,139],
    agents:{public:[20,24], home:[445,24], firm:[870,24], bank:[20,403], foreign:[870,403]},
    lanes:{
      A:[
        {d:'M250 77 H440',x:345,y:72,text:'Services collectifs'},
        {d:'M445 125 H255',x:345,y:120,text:'Impôts et prélèvements'}],
      B:[
        {d:'M675 49 H865',x:770,y:44,text:'Travail'},
        {d:'M870 81 H680',x:770,y:76,text:'Salaires'},
        {d:'M870 113 H680',x:770,y:108,text:'Biens et services'},
        {d:'M675 145 H865',x:770,y:140,text:'Paiements des achats'}],
      C:[
        {d:'M97 403 V258 Q97 249 106 249 H477 Q486 249 486 240 V168',x:292,y:244,text:'Crédit (versement)'},
        {d:'M548 163 V301 Q548 310 539 310 H181 Q172 310 172 319 V398',x:356,y:305,text:'Remboursement du crédit (+ intérêts éventuels)'}],
      D:[
        {d:'M1043 403 V373 Q1043 364 1034 364 H887 Q878 364 878 355 V168',x:960,y:357,text:'Importations'},
        {d:'M889 163 V317 Q889 326 898 326 H1049 Q1058 326 1058 335 V398',x:974,y:319,text:'Règlement des importations'},
        {d:'M900 163 V279 Q900 288 909 288 H1064 Q1073 288 1073 297 V398',x:987,y:281,text:'Exportations'},
        {d:'M1088 403 V259 Q1088 250 1079 250 H920 Q911 250 911 241 V168',x:1000,y:243,text:'Paiement des exportations'}]
    }
  };
  function network(item, uid){
    const typeLabel = {real:'Flux réel',money:'Flux monétaire'};
    const color = {real:'#175faa',money:'#176949'};
    const name = key => item.agents.find(a=>a.id===key)?.label || key;
    const groups = `<div class="evs-flows">${item.groups.map(g=>`<article class="evs-flowgroup"><h3><span>${texts(g.symbol)}</span> ${texts(g.label)}</h3><ul>${g.flows.map(f=>`<li class="evs-flow" data-type="${f.type}"><div><strong>${texts(f.text)}</strong><small>${typeLabel[f.type]}</small></div><p>${texts(name(f.from))} <b class="evs-arrow" aria-label="vers">→</b> ${texts(name(f.to))}</p></li>`).join('')}</ul></article>`).join('')}</div>`;
    // Future chapters can supply their own layout or rely on the universally readable flow cards.
    const layout = item.layout || (item===sharedC3[1]?layoutC3:null);
    const map = !layout?'':(()=>{
      const [width,height] = layout.box, [w,h] = layout.size;
      const coords = a => layout.agents[a.id] || [a.x,a.y];
      return `<div class="evs-network-box"><svg class="evs-network" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
        <defs>${Object.keys(typeLabel).map(k=>`<marker id="evs-${uid}-${k}" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L6 3 L0 6 Z" fill="${color[k]}"/></marker>`).join('')}
        ${item.agents.map(a=>{const [x,y]=coords(a);return `<clipPath id="evs-${uid}-${texts(a.id)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="15"/></clipPath>`}).join('')}</defs>
        ${item.groups.map(g=>`<g>${g.flows.map((f,i)=>{
          const lane = layout.lanes[g.symbol]?.[i]; if(!lane) return '';
          return `<path data-evs-flow-route="${texts(g.symbol)}${i+1}" d="${texts(lane.d)}" fill="none" stroke="${color[f.type]}" stroke-width="2.6" marker-end="url(#evs-${uid}-${f.type})"/>
          <text class="evs-route-label" data-evs-lane="${texts(g.symbol)}" x="${lane.x}" y="${lane.y}" fill="${color[f.type]}" text-anchor="middle">${texts(lane.text||f.text)}</text>`;
        }).join('')}</g>`).join('')}
        ${item.agents.map(a=>{const [x,y]=coords(a);return `<g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="15" fill="#fff" stroke="#b6cade" stroke-width="1.3"/>
          <image href="${texts(a.image)}" x="${x+1}" y="${y+1}" width="${w-2}" height="${h-44}" preserveAspectRatio="xMidYMid slice" clip-path="url(#evs-${uid}-${texts(a.id)})"/>
          <text x="${x+12}" y="${y+h-24}" font-weight="830" font-size="16" fill="#142446">${texts(a.label)}</text>
          <text x="${x+12}" y="${y+h-8}" font-size="12" fill="#435574">${texts(a.role)}</text>
        </g>`}).join('')}
      </svg></div>`;
    })();
    return `<div class="evs-legend"><span data-type="real"><i></i> Flux réel : travail, biens, services</span><span data-type="money"><i></i> Flux monétaire : déplacements d’argent</span></div>
      ${map}${layout?`<details class="evs-flow-detail"><summary>Lire le détail des 12 échanges</summary>${groups}</details><div class="evs-flow-compact"><ul class="evs-agent-key" aria-label="Les cinq agents économiques">${item.agents.map(a=>`<li><img src="${texts(a.image)}" alt=""><b>${texts(a.label)}</b></li>`).join('')}</ul>${groups}</div>`:groups}`;
  }
  function moneyScene(card){
    if (!card.image) return '';
    const picture = `<img class="evs-card-image" src="${texts(card.image)}" alt="${texts(card.alt || '')}">`;
    if (card.visual === 'compare') return `<div class="evs-money-scene evs-money-compare">${picture}<span class="evs-price evs-price-low" aria-hidden="true">35 €</span><span class="evs-price evs-price-high" aria-hidden="true">50 €</span></div>`;
    if (card.visual === 'save') return `<div class="evs-money-scene evs-money-save">${picture}<span class="evs-price evs-saved" aria-hidden="true">40 €</span></div>`;
    return `<div class="evs-money-scene evs-money-pay">${picture}</div>`;
  }
  function triptych(item){
    return `<div class="evs-triptych">${item.cards.map((card,i)=>`<article class="evs-function ${texts(card.color)}">
      <p class="evs-function-num">FONCTION 0${i+1}</p>${title(card)}${moneyScene(card)}${card.cue?`<p class="evs-function-cue">${texts(card.cue)}</p>`:''}<h4>${texts(card.sub)}</h4><p>${texts(card.text)}</p>
      <p class="evs-example"><strong>Exemple</strong><br>${texts(card.example)}</p>
      </article>`).join('')}</div>
      <div class="evs-currency-notes">${item.notes.map(note=>`<article><h3>${texts(note.title)}</h3><p>${texts(note.text)}</p></article>`).join('')}</div>`;
  }
  function mount(root, options = {}){
    if (!root) return;
    const {state={},save=()=>{}} = options;
    const variants = options.syntheses || options.data?.synthesesVisuelles || sharedC3;
    if (!variants.length) return;
    state.ev424 ??= {};
    const saved = state.ev424.synthesis ??= {version:1,seen:{}};
    saved.seen ??= {};
    const uid = 'syn' + (++serial), classId='evs-'+uid;
    const setTab = (name, focus) => {
      const current = variants.find(it=>it.id===name) || variants[0];
      saved.selected = current.id;
      const body = current.type==='illustrated'
        ? `<figure class="e5-syn-picture"><img src="${texts(current.image)}" alt="${texts(current.alt)}"><figcaption><a href="${texts(current.image)}" target="_blank" rel="noopener">Agrandir l’infographie (nouvel onglet)</a></figcaption></figure><div class="evs-currency-notes">${current.points.map(p=>`<article><h3>${texts(p.titre)}</h3><p>${texts(p.texte)}</p></article>`).join('')}</div>`
        : current.type==='mind' ? mind(current) : current.type==='network' ? network(current, uid) : triptych(current);
      saved.seen[current.id] = true;
      save();
      root.innerHTML = `<section class="evs-wrap ${classId}" data-evs-topic="${texts(current.id)}">
        <header class="evs-header"><div class="evs-heading"><span class="evs-badge">${pict('route')} RETENIR</span><div><h1>L’essentiel du chapitre</h1><p>${variants.length===1?texts(current.heading):'Trois synthèses pour retrouver les notions et leurs liens.'}</p></div></div>
        <button type="button" class="evs-print" data-evs-print>${pict('print')} Imprimer la synthèse</button></header>
        ${variants.length>1?`<div class="evs-tabs" role="tablist" aria-label="Synthèses du chapitre">${variants.map((item,i)=>`<button id="evs-${uid}-tab-${i}" type="button" data-evs-tab="${texts(item.id)}" role="tab" aria-selected="${item===current}" tabindex="${item===current?0:-1}" aria-controls="evs-${uid}-panel">${pict(item.icon)}<span>${texts(item.title)}</span></button>`).join('')}</div>`:''}
        <section class="evs-panel" id="evs-${uid}-panel" ${variants.length>1?`role="tabpanel" aria-labelledby="evs-${uid}-tab-${variants.indexOf(current)}"`:'aria-label="Carte mentale"'} tabindex="0">
        ${current.original?`<a href="${texts(current.original)}" target="_blank" rel="noopener">Agrandir la carte mentale ↗</a>`:`<div class="evs-panel-head"><p class="evs-kicker">SYNTHÈSE ${texts(current.number)} · ${texts(current.label)}</p><h2>${texts(current.heading)}</h2><p>${texts(current.intro)}</p></div>`}
        ${body}
        ${current.takeaway?`<footer class="evs-takeaway"><span>${pict(current.icon)}</span><div><strong>${texts(current.takeaway.title)}</strong><p>${texts(current.takeaway.text)}</p></div></footer>`:''}
        </section></section>`;
      if(variants===sharedC3) STMGProgress.confirmReading(root.querySelector(".evs-panel"),3,current.id);
      const tabs = [...root.querySelectorAll('[data-evs-tab]')];
      tabs.forEach((tab,i)=>{
        tab.addEventListener('click',()=>setTab(tab.dataset.evsTab,true));
        tab.addEventListener('keydown',e=>{
          const next = ({ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1})[e.key];
          if (next===undefined) return;
          e.preventDefault();
          setTab(tabs[next].dataset.evsTab,true);
        });
      });
      if(focus) tabs[variants.indexOf(current)]?.focus({preventScroll:true});
      root.querySelector('[data-evs-print]').addEventListener('click',()=>window.print());
    };
    const requested = options.topic || options.target;
    setTab(variants.some(item=>item.id===requested) ? requested : saved.selected,false);
  }
  const progress = state => sharedC3.filter(it=>state?.ev424?.synthesis?.seen?.[it.id]).length;
  window.EVSynthesis = {mount,defaults:sharedC3,progress,summary(state){return {consultedCount:progress(state)};}};
})();
