const STMG = (() => {
  // Ordre de tabulation, cibles en %, rectangles natifs sur 887 px (Atlas M007).
  const worlds = {
    premiere: {title:'Première STMG', caption:'Découvrir le campus', places:[["eco", "Économie", 24.0, 21.8, 36.0, 25.0, "#64834D", [50, 83, 329, 231], "calques/premiere/eco.webp", "etats/premiere-eco-survol.webp", "etats/premiere-eco-focus.webp"],
      ["droit", "Droit", 76.0, 21.7, 34.0, 25.0, "#8D4050", [501, 72, 344, 244], "calques/premiere/droit.webp", "etats/premiere-droit-survol.webp", "etats/premiere-droit-focus.webp"],
      ["maison", "Maison de l’élève", 50.2, 45.2, 25.0, 21.0, "#235B64", [319, 279, 262, 235], "calques/commun/maison.webp", "etats/maison-survol.webp", "etats/maison-focus.webp"],
      ["management", "Management", 21.8, 73.5, 35.0, 29.0, "#AC623F", [14, 503, 340, 297], "calques/premiere/management.webp", "etats/premiere-management-survol.webp", "etats/premiere-management-focus.webp"],
      ["sdgn", "SDGN", 79.5, 73.6, 34.0, 29.0, "#4265A8", [529, 508, 345, 290], "calques/premiere/sdgn.webp", "etats/premiere-sdgn-survol.webp", "etats/premiere-sdgn-focus.webp"]]},
    terminale: {title:'Terminale STMG', caption:'Explorer le quartier professionnel', places:[["eco", "Économie", 16.5, 19.2, 29.0, 23.0, "#64834D", [0, 49, 286, 236], "calques/terminale/eco.webp", "etats/terminale-eco-survol.webp", "etats/terminale-eco-focus.webp"],
      ["droit", "Droit", 50.0, 16.5, 26.0, 24.0, "#8D4050", [318, 26, 254, 255], "calques/terminale/droit.webp", "etats/terminale-droit-survol.webp", "etats/terminale-droit-focus.webp"],
      ["msgn", "MSGN", 83.5, 16.9, 28.0, 24.0, "#675580", [618, 27, 262, 254], "calques/terminale/msgn.webp", "etats/terminale-msgn-survol.webp", "etats/terminale-msgn-focus.webp"],
      ["rhc", "RHC", 15.7, 45.8, 27.0, 22.0, "#407F73", [2, 288, 274, 226], "calques/terminale/rhc.webp", "etats/terminale-rhc-survol.webp", "etats/terminale-rhc-focus.webp"],
      ["maison", "Maison de l’élève", 50.1, 44.7, 25.0, 23.0, "#235B64", [319, 279, 262, 235], "calques/commun/maison.webp", "etats/maison-survol.webp", "etats/maison-focus.webp"],
      ["mercatique", "Mercatique", 83.5, 45.2, 28.0, 22.0, "#C58A35", [607, 281, 280, 239], "calques/terminale/mercatique.webp", "etats/terminale-mercatique-survol.webp", "etats/terminale-mercatique-focus.webp"],
      ["gf", "GF", 16.3, 74.2, 29.0, 30.0, "#294E73", [0, 509, 302, 315], "calques/terminale/gf.webp", "etats/terminale-gf-survol.webp", "etats/terminale-gf-focus.webp"],
      ["sig", "SIG", 83.5, 74.3, 29.0, 29.0, "#3489A4", [583, 512, 304, 307], "calques/terminale/sig.webp", "etats/terminale-sig-survol.webp", "etats/terminale-sig-focus.webp"]]}
  };
  const groups = {
  "bases": [
    "Les fondements de l’économie",
    [
      1,
      2,
      3
    ],
    "eco-premiere-fondamentaux.webp",
    "Un portefeuille avec deux pièces devant deux chemins : des biens essentiels ou un casque audio."
  ],
  "revenus": [
    "Les richesses et les revenus",
    [
      4,
      5,
      6,
      7
    ],
    "eco-premiere-richesses-revenus.webp",
    "Des matières premières, un équipement, une chaise fabriquée et des pièces de monnaie."
  ],
  "financement": [
    "Le financement de l’économie",
    [
      8,
      9
    ],
    "eco-premiere-financement.webp",
    "Des ressources financières sont reliées à un plan de projet et à une machine à café professionnelle."
  ],
  "marches": [
    "Les marchés et la concurrence",
    [
      10,
      11
    ],
    "eco-premiere-marches-concurrence.webp",
    "Deux vélos différents présentés sur deux podiums de même importance."
  ]
};
  const subjects={sdgn:'Sciences de gestion et numérique',msgn:'Management, sciences de gestion et numérique',rhc:'Ressources humaines et communication',gf:'Gestion et finance',sig:"Systèmes d’information de gestion"};
  const views = ['workshop','home','premiere','terminale','economy','chapters','space','avatar'];
  const destinations = {maison:'space','premiere-eco':'economy'};
  const target = (world,id) => id === 'maison' ? id : world+'-'+id;
  const back = (screen,text) => '<button class="st-back" data-st="'+screen+'">← '+text+'</button>';
  const title = text => '<h1 tabindex="-1">'+text+'</h1>';
  const status = open => open ? 'Accessible' : 'À venir';

  function map(world,small) {

    const img = (file, cls='', style='') =>
      '<img alt="" draggable="false" class="'+cls+'" style="'+style+'" src="atlas/m007/'+file+'">';
    const layers = small ? img('apercus/'+world+'.webp') :
      img('calques/'+world+'/fond.webp') + worlds[world].places.map(([id,name,x,y,w,h,color,rect,file,hover,focus]) => {
        const key = target(world,id), open = !!destinations[key];
        const [left,top,width,height] = rect.map(v=>100*v/887+'%');
        const box = 'left:'+left+';top:'+top+';width:'+width+';height:'+height;
        return img(file,'st-building',box)+
          '<button class="st-pin" data-place="'+key+'" aria-disabled="'+!open+'" aria-label="'+(subjects[id]||name)+' · '+status(open)+
          '" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;--accent:'+color+'">'+
          (id==='maison'?'':'<span class="st-flag">'+name+'</span>')+'</button>'+
          img(hover,'st-light',box)+img(focus,'st-focus',box);
      }).join('');
    return '<span class="st-map '+world+'" style="view-transition-name:'+world+'">'+layers+'</span>';
  }

  function gauge(numbers) {
    const rows = numbers.map(STMGProgress.read);
    const result = STMGProgress.aggregate(rows);
    if (result.status === 'future') return '<span class="st-meter"><span class="st-cell"></span>À venir</span><small>Aucun chapitre ouvert</small>';
    if (result.status === 'unknown') return '<small>Non calculable</small>';
    const {done,total,percent} = result;
    return '<span class="st-meter"><span aria-hidden="true" class="st-cell '+(done===total?'full':'')+'"><i style="width:'+percent+'%"></i></span>'+
      '<strong>'+percent.toLocaleString('fr-FR',{maximumFractionDigits:1})+' %</strong></span><small>'+(numbers.length===1 ? done+' / '+total+' modules'+(rows[0].award?' · Gain · '+rows[0].award.item:'') : result.count+' / '+numbers.length+' chapitres accessibles')+'</small>';
  }

  const themeName=id=>'Thème '+(Object.keys(groups).indexOf(id)+1)+' — '+groups[id][0];
  const artwork={
    "1": {
      "src": "atlas/codex-008/eco-premiere-chapitre-01.webp",
      "alt": "Un sablier, une carafe partiellement remplie et des pièces face aux biens répondant aux besoins."
    },
    "2": {
      "src": "atlas/codex-008/eco-premiere-chapitre-02.webp",
      "alt": "Une balance met en regard un panier de consommation et des moyens de production ainsi qu’une chaise."
    },
    "3": {
      "src": "atlas/codex-008/eco-premiere-chapitre-03.webp",
      "alt": "Deux flèches en sens opposés relient un colis et des pièces de monnaie."
    }
  };
  function illustration(n){
    const art=artwork[n] || (Lessons009[n] && {src:n>=7?Atlas9[n].photo:'m009/'+Lessons009[n].art.scene,alt:Lessons009[n].art.alt});
    return art?'<img class="st-art" src="'+art.src+'" alt="'+art.alt+'">':'';
  }
  function capsule(n){
    const row=STMGProgress.read(n);
    if(row.status==='future') return '<button class="st-pill" title="'+catalog[n-1].title+'" disabled>Chap. '+n+'<strong>À venir</strong></button>';
    const action=Lessons009[n]?'data-pass9="'+n+'"':['','data-ev5-open="passport"','data-c2-pass','data-ev-pass'][n];
    const value=row.status==='available'?row.percent.toLocaleString('fr-FR',{maximumFractionDigits:1})+' %':'Indisponible';
    return '<button class="st-pill" title="'+catalog[n-1].title+'" '+action+' style="--pct:'+(row.percent||0)+'%">Chap. '+n+
      '<strong>'+value+'</strong></button>';
  }
  function cards(group) {
    const [,numbers] = groups[group];
    return back('economy','Économie')+title(themeName(group))+'<div class="st-grid chapters">'+numbers.map(n =>
      '<button data-v51-open="'+n+'" '+(n>8?'disabled':'')+'>'+illustration(n)+'<small>Chapitre '+n+' · '+status(n<=8)+'</small><b>'+
      catalog[n-1].title+'</b>'+gauge([n])+'</button>').join('')+'</div>';
  }

  function content(view) {
    if (view === 'workshop') return Course9.page(route.group);
    if (view === 'home') return '<div class="st-cover"><div class="st-intro">'+
      title('Parcours <span>STMG</span>')+
      '<p>Sciences et technologies du management et de la gestion</p></div><div class="worlds">'+
      Object.entries(worlds).map(([id,w]) => '<button data-st="'+id+'">'+map(id,true)+
        '<b>'+w.title.replace(' STMG',' <small>STMG</small>')+'</b></button>').join('')+'</div></div>';
    if (Object.hasOwn(worlds,view)) return back('home','Parcours STMG')+title(worlds[view].title)+map(view,false)+
      '<p class="st-info" role="status">Sélectionne un bâtiment pour découvrir son nom.</p>';
    if (view === 'economy') return back('premiere','Première STMG')+title('Économie')+gauge(catalog.map(c=>c.number))+
      '<div class="st-grid">'+Object.entries(groups).map(([id,[,nums,file,alt]]) =>
        '<button data-group="'+id+'"><img class="st-art" src="atlas/m008/'+file+'" alt="'+alt+'"><b>'+themeName(id)+'</b><small>Chapitres '+
        nums[0]+' à '+nums.at(-1)+(id==='bases'?' · Accessible':['revenus','financement'].includes(id)?' · Accessible':'')+'</small>'+gauge(nums)+'</button>').join('')+'</div>';
    if (view === 'chapters') return cards(Object.hasOwn(groups,route.group)?route.group:'bases');
    if (view === 'avatar') return back('home','Explorer')+title('Mon avatar')+
      '<section class="st-panel"><div data-avatar="premiere-eco" aria-hidden="true">♙</div><b>Économie · Première STMG</b><p>Équipements acquis · '+([1,2,3,4,5,6,7,8].map(n=>STMGProgress.read(n).award?.item).filter(Boolean).join(', ')||'Aucun')+'</p></section>';
    const session = EV51Route.session();
    const priorities = [1,3,4,5,6,7,8].map(n => {
      const count = STMGProgress.read(n).review;
      return count ? '<p>Chapitre '+n+' · Cartes que tu as marquées à revoir ('+count+')</p>' : '';
    }).join('');
    return back('home','Explorer')+title('Mon espace')+'<section class="st-panel st-space"><h2>Économie · Première</h2>'+gauge([1,2,3,4,5,6,7,8])+
      '<p>Tes résultats restent sur cet appareil. Ils ne sont pas synchronisés entre appareils.</p>'+priorities+
      (session?'<button data-v51-resume>Reprendre · Chapitre '+session.chapter+' · '+EV51Route.label(session)+'</button>':'')+
      '<div class="st-passports">'+catalog.map(c=>capsule(c.number)).join('')+'</div>'+
      '<button data-st="progress">Tous mes passeports et résultats antérieurs</button></section>';
  }

  function navigate(screen,group) {
    if (![...views,'progress'].includes(screen)) return;
    const zoom = (route.screen==='home' && Object.hasOwn(worlds,screen)) || (screen==='home' && Object.hasOwn(worlds,route.screen));
    const previous = route.screen;
    if (screen === 'chapters' && !group) group = 'bases';
    const restore = screen === 'home' ? '[data-st="'+previous+'"]' :
      screen === 'premiere' && previous === 'economy' ? '[data-place="premiere-eco"]' :
      screen === 'economy' && previous === 'chapters' ? '[data-group="'+route.group+'"]' : null;
    const change = () => {
      route = {...route,screen,group,chapterId:null,activity:null};
      render();
      if (restore) app.querySelector(restore)?.focus();
    };
    if (zoom && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      document.startViewTransition(change);
    else change();
  }

  function bind() {
    app.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>navigate(b.dataset.st));
    app.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>navigate('chapters',b.dataset.group));
    app.querySelector('[data-c2-pass]')?.addEventListener('click',()=>navigate('progress','c2'));
    if(route.screen==='workshop') Course9.bind(app,route.group);
    app.querySelectorAll('[data-pass9]').forEach(b=>b.onclick=()=>Course9.open(+b.dataset.pass9,'passport'));
    const info = app.querySelector('.st-info');
    let selected, touch;
    function describe(b) {
      const current = b || app.querySelector('[data-place]:focus') || selected;
      info.textContent = current ? current.getAttribute('aria-label') : 'Sélectionne un bâtiment pour découvrir son nom.';
      if (current && current === selected && destinations[current.dataset.place])
        info.textContent += ' · Toucher à nouveau pour entrer';
    }
    if (info) app.querySelector('.st-view').onkeydown = event => {
      if (event.key !== 'Escape') return;
      selected?.classList.remove('selected');
      selected = null;
      app.querySelector('h1').focus({preventScroll:true});
      describe();
    };
    app.querySelectorAll('[data-place]').forEach(b=>{
      const key = b.dataset.place, dest = destinations[key];
      const show = () => describe(b);
      b.onfocus = show;
      b.onpointermove = e => { if (e.pointerType === 'mouse') show(); };
      b.onpointerdown = e => { touch = e.pointerType !== 'mouse'; };
      b.onpointerleave = b.onblur = () => describe();
      b.onclick = e => {
        show();
        if (touch && e.detail && selected !== b) {
          selected?.classList.remove('selected');
          selected = b;
          b.classList.add('selected');
          describe(b);
        } else if (dest) navigate(dest);
      };
    });
  }
  return {views,content,bind,navigate,back};
})();
