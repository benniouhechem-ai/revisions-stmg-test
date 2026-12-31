/* ÉduVision — reprise de navigation. Aucun résultat n'est stocké ni migré ici. */
(() => {
  'use strict';
  const KEY = 'eduvision-navigation-v51';
  const c1Labels = Object.freeze({lesson:'Mini-leçon', comprendre:'Comprendre', retenir:'Retenir', memoriser:'Mémoriser', tester:'Tester', raisonner:'Raisonner', evaluer:'Évaluer', simulation:'La Fabrique des choix', passport:'Passeport'});
  const c2Labels = Object.freeze({cours:'Le cours', qcm:'QCM', vf:'Vrai ou faux', cards:'Flashcards', case:'Dossier', testmenu:'Tester'});
  const c3Labels = Object.freeze({1:'Comprendre', 2:'Retenir', 3:'Mémoriser', 4:'Tester', 5:'Archives d’entraînement', 6:'Raisonner', 7:'Archives de devoirs', 8:'Évaluer'});
  const num = (x, max) => Number.isSafeInteger(x) && x >= 0 ? Math.min(x, max) : 0;
  let cached = null;
  const valid = s => s && (([4,5,6,7,8].includes(s.chapter)&&s.view==='workshop') || (s.chapter === 1 && Object.hasOwn(c1Labels,s.view)) ||
    (s.chapter === 2 && Object.hasOwn(c2Labels,s.view)) ||
    (s.chapter === 3 && ['lesson','module','passport','circuit'].includes(s.view)));
  function session(){
    if (cached) return cached;
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      return valid(s) ? s : null;
    } catch { return null; }
  }
  function write(s) {
    if (!valid(s)) return;
    const value = JSON.stringify(s);
    if (JSON.stringify(session()) === value) return;
    cached = s;
    try { localStorage.setItem(KEY,value); } catch { /* Reprise pour la page courante seulement. */ }
  }
  function recordC1(c) {
    if (!c || !Object.hasOwn(c1Labels,c.view)) return;
    write({chapter:1,view:c.view,lesson:c.view==='lesson' ? Math.max(1,num(c.n,5)) : undefined,
      tab:c.view==='lesson' ? num(c.tab,3) : undefined});
  }
  function recordLegacy() {
    if (route.chapterId === 'eco-2') {
      const view = route.screen==='testmenu' ? 'testmenu' : route.screen==='chapter' ? route.activity : null;
      if (Object.hasOwn(c2Labels,view)) write({chapter:2,view,quizIndex:route.quizIndex,vfIndex:route.vfIndex,cardIndex:route.cardIndex,caseTab:route.caseTab});
      return;
    }
    if (route.screen !== 'c03') return;
    if (app.querySelector('.c03ls')) { write({chapter:3,view:'lesson'}); return; }
    if (app.querySelector('.evp')) { write({chapter:3,view:'passport'}); return; }
    const circuit = app.querySelector('.ec3-circuit');
    if (circuit) {
      write({chapter:3,view:'circuit',mode:circuit.querySelector('.ec3-mode[aria-pressed="true"]')?.dataset.mode});
      return;
    }
    const n = Number(c3mod);
    if (Object.hasOwn(c3Labels,n)) write({chapter:3,view:'module',n,target:typeof c3target==='string'?c3target:undefined});
  }
  function select(n) {
    if([4,5,6,7,8].includes(n)){
      return Course9.open(n,'home');
    }
    if (![1,2,3].includes(n)) return;
    if (n===1 && window.EV5) { window.EV5.open(); return; }
    if (n===3) { openC03(); return; }
    const c = catalog[n-1];
    if (!c) return;
    selectedNumber = n;
    if (!chapterById(c.id)) return;
    route = {...route,screen:'chapter',group:'bases',chapterId:c.id,activity:null};
    render();
  }
  function resume() {
    const s = session();
    if (!s) return;
    if(s.view==='workshop') return Course9.open(s.chapter,s.part||'immersion');
    if (s.chapter===1) {
      (window.EV5?.resume || window.EV5?.open)?.(s.view,Math.max(1,num(s.lesson,5)),num(s.tab,3));
      return;
    }
    if (s.chapter===2) {
      const ch=chapterById('eco-2');
      if(!ch)return;
      route={...route, screen:s.view==='testmenu'?'testmenu':'chapter', chapterId:ch.id,
        activity:s.view==='testmenu'?null:s.view, flipped:false,
        quizIndex:num(s.quizIndex,Math.max(0,ch.qcm.length-1)), vfIndex:num(s.vfIndex,Math.max(0,ch.vf.length-1)),
        cardIndex:num(s.cardIndex,Math.max(0,ch.cards.length-1)),
        caseTab:['docs','questions','correction'].includes(s.caseTab)?s.caseTab:'docs'};
      render(); return;
    }
    if(s.view==='lesson'){ openC03(); app.querySelector('[data-c42="resume"]')?.click(); return; }
    if(s.view==='passport'){ window.EVChapter?.passport(); return; }
    if(s.view==='circuit'){
      openC03(1); app.querySelector('[data-c42="circuit"]')?.click();
      if(typeof s.mode==='string') [...app.querySelectorAll('.ec3-mode')].find(x=>x.dataset.mode===s.mode)?.click();
      return;
    }
    const n=Number(s.n);
    openC03(Object.hasOwn(c3Labels,n)?n:0,typeof s.target==='string'?s.target:null);
  }
  function label(s) {
    if(s.view==='workshop') return Course9.labels[s.part]||Workshops.names[s.chapter];
    if(s.chapter===1) return c1Labels[s.view]+(s.view==='lesson'?' '+Math.max(1,num(s.lesson,5)):'');
    if(s.chapter===2) return c2Labels[s.view];
    if(s.view==='lesson') return 'Mini-leçon et onglet en cours';
    if(s.view==='passport') return 'Passeport';
    if(s.view==='circuit') return 'Ville économique';
    return c3Labels[s.n] || 'Activité du chapitre';
  }
  // Organise la même preuve par critère. Le moteur, les textes et la dictée ne changent pas.
  function aei(lesson) {
    const d=lesson?.document;
    if (!d || d.headers.length!==5 || d.rows.length!==3) return lesson;
    return {...lesson,document:{...d,headers:['Critère','Pack','Prêt','Écouteurs'],
      rows:['Nom de l’option','Dépense','Temps pour installer','Postes d’écoute','Pour samedi']
        .map((label,i)=>[label,...d.rows.map(row=>row[i])])}};
  }
  document.addEventListener('click', event=>{
    const button=event.target.closest?.('.ec3-mode[data-mode]');
    if (button && route.screen==='c03') write({chapter:3,view:'circuit',mode:button.dataset.mode});
  },true);
  window.EV51Route=Object.freeze({session,record9:(chapter,part)=>write({chapter,part,view:'workshop'}),recordC1,recordLegacy,select,resume,label,aei});
})();
