/* V4.2.4 | Chapitre pilote, encapsulé dans le moteur existant. */
(() => {
  'use strict';
  const baseOpen=openC03, baseBind=bindC03;
  const lessons=C3.filter(a=>a.module===1&&a.type==='cours');
  const durations=[3,4,4,4,5,4,4];
  const titles=['Qui échange avec qui ?','Pourquoi se spécialiser ?','Comment fonctionne un marché ?','Les flux économiques','Le circuit économique','Du troc à la monnaie','Les trois fonctions de la monnaie'];
  const moduleLabels=['Comprendre','Retenir','Mémoriser','Tester','Activités d’application','Raisonner','Dossiers complémentaires','Évaluer'];
  const numbers=[1,2,3,4,6,8];
  const labels={1:'Découvrir les notions et explorer la ville',2:'Retrouver les idées clés en trois schémas',3:'Retourner des cartes et revoir ce qui te résiste',4:'Répondre et comprendre tes erreurs',6:'Rédiger avec la méthode AEI',8:'Passer un contrôle et estimer ton résultat'};
  const modules={2:['retenir','EVSynthesis'],3:['memoriser','EVPractice'],4:['tester','EVPractice'],6:['raisonner','EVReason'],8:['evaluer','EVAssessment']};
  const navIcons=['book','layers','repeat','target','bolt','brain','flag','chart'];
  const key='@c03-interface-422';
  const saved=()=>c3state[key]||{};
  let current={view:'home',index:0,tab:0};
  const paint=(name)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({
    home:'<path d="m3 11 9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
    book:'<path d="M12 5c-3-3-7-2-10-1v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-3-1-7-2-10 1Zm0 0v15"/>',
    layers:'<path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    repeat:'<path d="M3 9h15l-4-4M21 15H6l4 4M18 9l-4 4M6 15l4-4"/>',
    target:'<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="m11 13 9-9M17 4h3v3"/>',
    bolt:'<path d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z"/>',
    brain:'<path d="M9 5a4 4 0 0 0-5 4c-3 2-2 6 1 7a4 4 0 0 0 7 3V5a3 3 0 0 0-5-1m8 1a4 4 0 0 1 5 4c3 2 2 6-1 7a4 4 0 0 1-7 3M5 9l3 2m11-2-3 2"/>',
    flag:'<path d="M5 22V3m0 1c6-4 10 3 15 0v11c-5 3-9-4-15 0"/>',
    chart:'<path d="M3 20h18M5 17v-5m6 5V8m6 9V4"/>',
    city:'<path d="M2 21h20M4 20v-8l4-4 4 4v8m0-14 3-3 5 4v13m-5-8h2m-2 4h2M7 17h2"/>',
    route:'<path d="M6 3a3 3 0 0 0-3 3c0 3 3 5 3 5s3-2 3-5a3 3 0 0 0-3-3Zm12 18c0-3 4-5 4-8a4 4 0 0 0-8 0c0 3 4 8 4 8ZM3 20h8a2 2 0 0 0 0-4H7a2 2 0 0 1 0-4h5"/>',
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play:'<path d="m9 5 11 7-11 7V5Z" fill="currentColor"/>'
  }[name]||'')+'</svg>';
  const ctl=(label,view,ico,cls='',attrs='')=>`<button type="button" class="${cls}" data-c42="${view}" ${attrs}>${ico?paint(ico):''}<span>${label}</span></button>`;
  const count=()=>lessons.filter(l=>c3state[l.id]?.seen).length;
  const moduleName=m=>e3(c03.modules.find(a=>a.numero===m)?.titre||'');
  function openView(view,index=0,tab=0,mode,operation){
    if(view==='activity'){view='circuit';mode='build';}
    current={view,index:Math.max(0,Math.min(6,Number(index)||0)),tab,mode,operation};
    if(view==='lesson') {const r=c3rec(key);r.last=current.index;r.tab=tab;c3save();}
    baseOpen(['path','lesson','detail'].includes(view)?1:0);
    document.querySelector('.c42-stage')?.focus({preventScroll:true});
  }
  openC03=function(m=0,target=null){
    if(m===1&&target){
      const index=lessons.findIndex(a=>a.id===target||a.questions?.some(q=>q.id===target));
      if(index!==-1)return openView('lesson',index);
      current={view:'detail',index:0,tab:0};return baseOpen(1,target);
    }
    current={view:m===0?'home':m===1?'path':modules[m]?'custom':'resource', index:0,tab:0,target};
    return baseOpen(m,target);
  };
  function wrap(content){
    const active=current.view;
    const navActive=['path','lesson','detail','circuit'].includes(active)?1:active==='resource'?6:active==='custom'?c3mod:0;
    const buttons=numbers.map(n=>ctl(moduleLabels[n-1],'module',navIcons[n-1],'c42-rail-btn','data-mod="'+n+'" '+(navActive===n?'aria-current="page"':''))).join('');
    return `<div class="c42-shell" data-c42-view="${active}">
      <header class="c42-header">${ctl('<strong>ÉduVision</strong>','site-home','chart','c42-brand')}
      <span class="c42-divider"></span><span class="c42-head-label">CHAPITRE 03</span><span class="c42-head-title">Les échanges économiques</span>
      <div class="c42-head-actions">${ctl('Progression','path','chart','c42-head-button')}${ctl('Passeport','site-progress','chart','c42-head-button')}</div></header>
      <aside class="c42-rail" aria-label="Modules du chapitre">
        <div class="c42-rail-poster"><img src="c03-art/hero.webp" alt=""><span>ÉCONOMIE<br><b>Première STMG</b></span></div>
        <div class="c42-rail-items">${ctl('Accueil du chapitre','home','home','c42-rail-btn',active==='home'?'aria-current="page"':'')}
        ${buttons}</div>
        <div class="c42-campus">${paint('city')}<span>Lycée Montaigne<br><b>Mulhouse</b></span></div>
      </aside>
      <main class="c42-stage" tabindex="-1"><details class="ev424-mobile"><summary>Choisir une rubrique</summary><div>${buttons}</div></details>${content}<footer class="c42-footer">ÉduVision · Économie <span>Chapitre pilote · V4.2.4</span> <span>Lycée Montaigne · Mulhouse</span></footer></main>
    </div>`;
  }
  function home(){
    const n=count(), resume=Number.isInteger(saved().last);
    const tiles=[
      ['Les sept mini-leçons','Comprendre et jouer à ton rythme','path','book','#0978ab'],
      ['La ville économique','Explorer, observer, construire, raisonner','circuit','city','#18714f']
    ];
    return `<section class="c42-home">
      <div class="c42-hero"><img class="c42-hero-img" src="c03-art/hero.webp" alt="Deux lycéens traversent un centre-ville alsacien, entre commerces, marché, mairie et port." fetchpriority="high"><div class="c42-hero-copy">
        <p class="c42-kicker"><span>CHAPITRE 03</span> THÈME 1 · PREMIÈRE STMG</p>
        <h1>Les échanges <br>économiques</h1><p>Pourquoi ne produit-on pas tout ce dont on a besoin ? Explore la ville et suis ce qui circule d’un agent à l’autre.</p>
        ${ctl(resume?'Reprendre ma mini-leçon':'Commencer le chapitre',resume?'resume':'path','play','c42-cta')}
        <p class="c42-hero-note">${n} / 7 mini-leçons consultées · suivi sur cet appareil</p>
      </div></div>
      <div class="c42-entry">${tiles.map(([t,d,v,ic,color])=>`<button type="button" class="c42-entry-card" style="--ac:${color}" data-c42="${v}" ><span class="c42-entry-icon">${paint(ic)}</span><span><strong>${t}</strong><small>${d}</small></span>${paint('arrow')}</button>`).join('')}</div>
      <section class="ev424-hub" aria-labelledby="ev424-hub-title"><div><p class="c42-tag">À TON RYTHME</p><h2 id="ev424-hub-title">Choisis ce dont tu as besoin</h2><p>Tu peux ouvrir chaque rubrique directement. Aucun ordre n’est imposé.</p></div><div class="ev424-links">${numbers.map(n=>`<button type="button" class="ev424-link" data-c42="module" data-mod="${n}"><span>${paint(navIcons[n-1])}</span><div><strong>${moduleLabels[n-1]}</strong><small>${labels[n]}</small></div></button>`).join('')}</div></section>
      <section class="c42-home-strip"><div><p class="c42-tag">AVANT DE COMMENCER</p><h2>Ce que je sais déjà</h2><p>${Object.values(C3P[0].items).map(x=>e3(x.eleve)).join(' · ')}</p><button class="c42-secondary" type="button" data-c3-target="${C3P[0].diagnostic}">Vérifier mes prérequis</button></div><div><p class="c42-tag">CAP DU CHAPITRE</p><h2>Ce que je vais apprendre</h2>${c3list(c03.chapitre.objectifs)}</div></section>
      <details class="c42-pass-sneak"><summary>Et après ? La suite de mon parcours</summary>${c3p(C3P[3].items[0].eleve)}${c3p(C3P[3].items[0].vers_palier_suivant)}${ctl('Ouvrir le passeport du chapitre','passport','chart','c42-secondary')}</details>
    </section>`;
  }
  function path(){
    const seen=count();
    return `<section class="c42-path"><header class="c42-path-header"><div><p class="c42-tag">COMPRENDRE · CHAPITRE 03</p><h1>Mon parcours d’apprentissage</h1><p>Sept mini-leçons illustrées. Choisis librement où commencer.</p></div><div class="c42-meter"><b>${seen} sur 7 consultées</b><progress max="7" value="${seen}" aria-label="Mini-leçons consultées"></progress><small>La consultation ne mesure pas la maîtrise.</small></div></header>
    <div class="c42-path-map"><svg class="c42-trail" viewBox="0 0 1000 550" preserveAspectRatio="none" aria-hidden="true"><path d="M95 218H905Q982 218 970 330Q965 460 850 460H174" fill="none" stroke="#fff4e7" stroke-width="24" stroke-linecap="round"/><path d="M95 218H905Q982 218 970 330Q965 460 850 460H174" fill="none" stroke="#ffc357" stroke-width="10" stroke-linecap="round" stroke-dasharray="16 14"/></svg>
    <ol class="c42-path-grid">${titles.map((title,i)=>`<li data-step="${i+1}"><button type="button" data-c42="lesson" data-index="${i}" class="c42-lesson-tile"><span class="c42-num">${i+1}</span><img src="c03-art/lesson-${i+1}.webp" alt=""><strong>${title}</strong><span class="c42-lesson-meta">${paint('clock')}${durations[i]} min <span class="c42-state ${c3state[lessons[i].id]?.seen?'is-seen':''}">${c3state[lessons[i].id]?.seen?'Consultée':'À découvrir'}</span></span></button></li>`).join('')}</ol>
    </div><div class="c42-path-foot">${ctl('Retour au chapitre','home','home','c42-secondary')}${ctl('Explorer la ville','circuit','city','c42-secondary')}</div>
    </section>`;
  }
  function passport(){
    const rub=C3P[2], self=saved().self||{};
    const ready=Object.entries(rub.items);
    const p=window.EVPractice?.summary?.(c3state,c03), q=window.EVAssessment?.summary?.(c3state,c03);
    const reason=c3state.ev424?.reason;
    const r=window.EVReason?.summary?.(c3state,c03);
    const synth=c3state.ev424?.synthesis;
    const record = (n,text)=>`<button type="button" data-c42="module" data-mod="${n}"><strong>${moduleLabels[n-1]}</strong><small>${text}</small></button>`;
    const objective=(item)=>{
      const ids=item.preuves_items.filter(p=>p.mode==='auto');
      const attempts=ids.filter(p=>{
        const block=C3.find(a=>a.type==='bilan'&&a.questions?.some(q=>q.id===p.id));
        return typeof c3state[p.id]?.ok==='boolean'&&(!block||c3state[block.id]?.submitted);
      });
      return attempts.length?`Réponses objectives : ${attempts.filter(p=>c3state[p.id].ok).length} correctes sur ${attempts.length} traitées.`:'Aucun résultat objectif affichable pour le moment.';
    };
    return `<section class="c42-pass"><header class="c42-path-header"><div><p class="c42-tag">CHAPITRE 03 · SUIVI SUR CET APPAREIL</p><h1>Mon passeport économique</h1><p>Une leçon consultée, un résultat à un exercice et une capacité vérifiée sont trois informations différentes.</p></div>${ctl('Passeport général','site-all-progress','chart','c42-secondary')}</header>
      <section class="ev424-progress"><h2>Mon suivi par rubrique</h2><div>
      ${record(1,count()+' sur 7 mini-leçons consultées')}
      ${record(2,window.EVSynthesis?.progress?.(c3state) ? 'Synthèses consultées : '+window.EVSynthesis.progress(c3state)+'/3' : 'Synthèses à ouvrir')}
      ${record(3,p ? p.memoriser.seen+'/'+p.memoriser.total+' cartes vues · '+p.memoriser.mastered+' déclarées maîtrisées' : 'Autoévaluation de mémorisation')}
      ${record(4,p ? (p.tester.qcm.correct+p.tester.vrai_faux.correct)+' réponses exactes sur '+(p.tester.qcm.answered+p.tester.vrai_faux.answered)+' traitées au premier essai' : 'Résultats corrigés automatiquement')}
      ${record(6,r?.selfAssessed || r?.completed || reason?.submitted ? 'Production comparée au modèle (sans note automatique)' : r?.seen ? 'Atelier visité ou brouillon commencé' : 'Rédaction, puis autoévaluation')}
      ${record(8,q?.complete ? 'Indicatif : '+String(q.total).replace('.',',')+'/20 · '+q.objective+'/'+q.objectiveMax+' auto + '+q.self+'/'+q.selfMax+' autoattribués' : q?.submittedAt ? 'Copie remise · critères à autoévaluer' : q?.phase==='draft' ? 'Contrôle en cours' : 'Contrôle à démarrer')}
      </div></section>
      <div class="c42-home-strip"><div><h2>${e3(C3P[0].titre)}</h2><p>Prérequis à vérifier, non présumés acquis.</p>${Object.values(C3P[0].items).map(x=>c3p(x.eleve)).join('')}<button class="c42-secondary" type="button" data-c3-target="${C3P[0].diagnostic}">Faire le diagnostic</button></div><div><h2>${e3(C3P[1].titre)}</h2>${c3list(C3P[1].items.map(id=>rub.items[id].titre))}</div></div>
      <section class="c42-pass-sneak"><h2>${e3(rub.titre)}</h2><p>Mes choix ci-dessous sont une autoévaluation. Les productions écrites peuvent être relues par un enseignant ; aucune validation humaine n’est enregistrée ici.</p>
      ${['connaissance','capacite'].map(kind=>{
        const rows=ready.filter(([,a])=>a.categorie.replace('é','e')===kind);
        return `<h3>${kind==='connaissance'?'Connaissances':'Capacités'}</h3>${rows.map(([id,item])=>`<details class="c42-pass-item"><summary>${e3(item.titre)}</summary><p>${e3(item.eleve)}</p><p><strong>Critère :</strong> ${e3(item.critere)}</p><p>${e3(objective(item))}</p><label>Mon autoévaluation<select data-c42-self="${id}"><option value="">Pas encore déclarée</option>${rub.choix_auto_evaluation.map((v,i)=>`<option value="${i}" ${self[id]===String(i)?'selected':''}>${e3(v)}</option>`).join('')}</select></label><button class="c42-secondary" type="button" data-c3-target="${e3(item.remediation)}">Revoir la notion</button></details>`).join('')}`;
      }).join('')}</section>
      <section class="c42-pass-sneak"><h2>${e3(C3P[3].titre)}</h2>${c3p(C3P[3].items[0].eleve)}${c3p(C3P[3].items[0].vers_palier_suivant)}</section>
    </section>`;
  }
  function legacy(){
    const m=c3mod, target=current.target||c3target;
    const body=C3.filter(a=>a.module===m);
    const resources=m===5?[6,7]:m===7?[5,6]:[5,7];
    return `<section class="c42-legacy"><header class="c42-path-header"><div><p class="c42-tag">CHAPITRE 03 · ENTRAÎNEMENTS</p><h1>${m===1?'Avant de commencer':m===6?'Autres activités de raisonnement':moduleName(m)}</h1><p>Les échanges économiques · Situations et données fictives</p></div>${ctl('Retour au chapitre','home','home','c42-secondary')}</header>
    ${(m===1&&target?body.filter(x=>x.id===target||x.questions?.some(q=>q.id===target)):body).map(c3activity).join('')}
    <div class="c42-path-foot">${ctl('Ouvrir l’atelier AEI','module','brain','c42-secondary','data-mod="6"')}${resources.filter(x=>x!==6).map(x=>ctl(moduleLabels[x-1],'module','book','c42-secondary','data-mod="'+x+'"')).join('')}</div></section>`;
  }
  function appOpen(kind,target){
    if(typeof kind==='number')return openC03(kind,target||null);
    if(kind==='home')return openView('home');
    if(kind==='legacy-reason'){current={view:'resource',index:0,tab:0,target:null};return baseOpen(6);}
    if(kind==='comprendre'&&target?.lesson)return openView('lesson',target.lesson-1);
    if(kind==='passport')return openView('passport');
    if(kind==='practice-archive')return openC03(5);
    if(kind==='case-archive')return openC03(7);
    const n=kind==='comprendre'?1:Number(Object.keys(modules).find(n=>modules[n][0]===kind));
    if(n)return openC03(n,target?.id||target||null);
  }
  window.EVChapter=Object.freeze({passport:()=>openView('passport')});
  screenC03=function(){
    if(current.view==='home')return wrap(home());
    if(current.view==='path')return wrap(path());
    if(current.view==='passport')return wrap(passport());
    if(['resource','detail'].includes(current.view))return wrap(legacy());
    if(current.view==='custom')return wrap(`<div class="c42-sub ev424-custom"><div class="c42-breadcrumb">${ctl('Retour au chapitre','home','home','c42-crumb')}</div><div id="ev424-module"></div>${c3mod===6?`<details class="ev424-extras"><summary>Pour aller plus loin : les activités et dossiers déjà disponibles</summary><div>${[5,7].map(n=>ctl(moduleLabels[n-1],'module','book','c42-secondary','data-mod="'+n+'"')).join('')}${ctl('Autres activités de raisonnement','legacy-reason','brain','c42-secondary')}</div></details>`:''}</div>`);
    const crumb=ctl('Chapitre 3','home','home','c42-crumb')+'<span aria-hidden="true">/</span>'+ctl('Parcours','path','route','c42-crumb');
    return wrap(`<div class="c42-sub"><div class="c42-breadcrumb">${crumb}</div><div id="c42-interactive"></div></div>`);
  };
  bindC03=function(){
    document.body.classList.toggle('c42-app',route.screen==='c03');
    baseBind();
    if(route.screen!=='c03')return;
    document.querySelectorAll('[data-c42]').forEach(btn=>btn.onclick=()=>{
      const v=btn.dataset.c42;
      if(v==='site-progress') openView('passport');
      else if(v.startsWith('site-')) goV4({ 'site-home':'home','site-program':'chapters','site-progress':'progress','site-all-progress':'progress' }[v]);
      else if(v==='legacy-reason')appOpen(v);
      else if(v==='module')openC03(Number(btn.dataset.mod));
      else if(v==='resume')openView('lesson',saved().last,saved().tab||0);
      else openView(v,btn.dataset.index,0,btn.dataset.mode);
    });
    document.querySelectorAll('[data-c42-self]').forEach(sel=>sel.onchange=()=>{
      const bag=c3rec(key);(bag.self||(bag.self={}))[sel.dataset.c42Self]=sel.value;c3save();
    });
    const mount=document.getElementById('ev424-module'), config=modules[c3mod];
    if(mount&&config){
      const [kind,api]=config;
      if(window[api]?.mount)window[api].mount(mount,{kind,data:c03,state:c3state,save:c3save,open:appOpen,target:current.target,legacyOpen:()=>appOpen('legacy-reason')});
      else mount.textContent='Ce module est indisponible sur cet appareil.';
      mount.querySelector('h1,h2')?.setAttribute('tabindex','-1');
      return;
    }
    const pane=document.getElementById('c42-interactive');
    if(!pane)return;
    const i=current.index, record=()=>c3rec(lessons[i].id);
    if(current.view==='lesson'){
      window.C03Lessons.mount(pane,{index:i,tab:current.tab,initialResult:record().c42Practice,initialClassic:record().miniChoice,challengeState:record().defis423,
        onVisit:()=>{record().seen=true;c3save()},
        onPractise:(...args)=>{record().c42Practice=args.at(-1);c3save()},
        onClassic:(idx,choice)=>{record().miniChoice=choice;c3save()},
        onChallenge:(value)=>{record().defis423=value;c3save()},
        onTab:(t)=>{current.tab=t;c3rec(key).tab=t;c3save()},
        onNavigate:(v,n,opts)=>openView(v,n,0,opts?.mode,opts?.operation)
      });
    }else{
      window.C03Circuit.mount(pane,{view:current.view,mode:current.mode,operation:current.operation,onComplete:(r)=>{c3rec(key)[r.activityId]=r;c3save()}});
    }
  };
})();
