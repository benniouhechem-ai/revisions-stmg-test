const Course9=(()=>{
  const labels={home:'Parcours',comprendre:'Comprendre',retenir:'Retenir',memoriser:'Mémoriser',tester:'Tester',immersion:'Immersion',raisonner:'Raisonner',evaluer:'Évaluer',passport:'Passeport'};
  const modules=Object.keys(labels).slice(1,-1);
  const key=n=>'eduvision-course-v1-'+n;
  const html=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const fmt=x=>Number(x).toLocaleString('fr-FR');
  const btn=(id,text,disabled=false)=>`<button data-nine="${id}" ${disabled?'disabled':''}>${text}</button>`;
  const pdf=(n,k)=>`<a href="m009/C0${n}_${k}.pdf" target="_blank" rel="noopener">${k==='Corrige'?'Corrigé':k} · PDF ↗</a>`;
  const block=(title,body)=>`<section class="m9box"><h2>${title}</h2>${body}</section>`;
  const paragraphs=rows=>rows.map(x=>`<h3>${html(x.title)}</h3><p>${html(x.text)}</p>`).join('');
  const shuf=xs=>{
    const a=xs.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  const blank=()=>({games:{},cards:{},series:[],exams:[],exam:{answers:{},marks:{}}});
  const states=new Map();
  let part='home';
  function load(n){
    if(!states.has(n)){
      try{
        const row=JSON.parse(localStorage.getItem(key(n))??'{}');
        evidence(n,row);
        states.set(n,{...blank(),...row});
      }catch{states.set(n,{...blank(),broken:true});}
    }
    return states.get(n);
  }
  function save(n){
    const s=load(n);
    const msg=document.querySelector('[data-save9]');
    try{
      if(s.broken) throw Error();
      localStorage.setItem(key(n),JSON.stringify(s));
      if(STMGProgress.record(n).status==='unknown') throw Error();
      if(msg) msg.textContent='';
    }catch{if(msg) msg.textContent='Sauvegarde indisponible. Ne ferme pas cette page.';}
  }
  function evidence(n,s){
    const d=Lessons009[n],a=s?.ev424?.reason?.drafts?.[d.chapter];
    const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
    if(!object(s)||['cards','games','exam','ev424'].some(k=>k in s&&!object(s[k]))||
      ['series','exams'].some(k=>k in s&&!Array.isArray(s[k]))||
      (s.exam&&(!object(s.exam.answers)||!object(s.exam.marks)))) throw Error('Format inconnu');
    return {
      comprendre:d.comprendre.every(l=>l.jeu.options[s.games?.[l.id]]!==undefined),
      retenir:s.summary===true,
      memoriser:d.memoriser.every(c=>['seen','review','known'].includes(s.cards?.[c.id])),
      tester:s.series?.some(r=>r.items.length===10&&new Set(r.items.map(i=>i.index)).size===10&&r.items.every(i=>d.tester[i.index]?.options[i.answer]!==undefined)),
      raisonner:a?.validated&&a.levels.every(x=>x!==''),
      evaluer:s.exams?.some(x=>x.submitted&&x.viewed&&d.evaluer.questions.every(q=>Workshops.hasTrace(x.answers[q.id])&&q.criteria.every(c=>Number.isFinite(x.marks[c.id])&&x.marks[c.id]>=0&&x.marks[c.id]<=c.points))),
      immersion:s.missionDone===true
    };
  }
  function open(n,k){
    if(!Object.hasOwn(Lessons009,n)) return;
    part=Object.hasOwn(labels,k)?k:'home';
    if(part!=='passport') EV51Route.record9(n,part);
    STMG.navigate('workshop',n);
  }
  function chart(v){
    const max=Math.max(...v.rows.map(r=>Number(r[1])));
    return `<figure><figcaption>${html(v.title)}</figcaption><table><thead><tr>${v.headers.map(h=>'<th>'+html(h)+'</th>').join('')}</tr></thead><tbody>${v.rows.map(r=>'<tr>'+r.map((x,j)=>`<td>${typeof x==='number'?fmt(x):html(x)}${j===1&&v.kind==='bar'?`<meter min="0" max="${max}" value="${x}"></meter>`:''}</td>`).join('')+'</tr>').join('')}</tbody></table><small>${html(v.note)}</small></figure>`;
  }
  const source=(d,id)=>html(d.sources.find(x=>x.id===id)?.title||id);
  function dashboard(n,d,s,pass){
    const p=STMGProgress.read(n);
    const progress=p.status==='unknown'?'Progression indisponible':`${p.done} / 7 activités · ${fmt(p.percent)} % ${p.award?' · '+p.award.item:''}<progress value="${p.done}" max="7"></progress>`;
    const nav=modules.map(k=>btn(k,(p.completed?.includes(k)?'✓ ':'')+(k==='immersion'?d.concept:labels[k]))).join('');
    const list=`<div class="m9nav">${nav}</div>`;
    if(!pass) return `<div class="m9hero"><img src="m009/${d.art.scene}" alt="${html(d.art.alt)}"><div><h2>${html(d.question)}</h2><p>${progress}</p>${btn('passport','Mon passeport →')}</div></div>${list}`+
      block('Repères',d.prerequis.map(x=>'<p>'+html(x)+'</p>').join('')+'<details><summary>Notions</summary>'+d.notions.map(x=>'<p><b>'+html(x.term)+'</b> · '+html(x.definition)+'</p>').join('')+'</details><details><summary>Sources</summary>'+d.sources.map(x=>'<p>'+html(x.title)+' · '+html(x.scope)+' '+html(x.url)+'</p>').join('')+'</details>');
    return `<div data-passport9>${block('Mon parcours',progress+list+'<p>Les activités réalisées comptent à parts égales. Les notes ne déterminent pas le gain.</p>')}
      ${block('Mes résultats',s.series.map((r,i)=>`<p>Quiz ${i+1} · ${r.score}/10 au premier passage</p>`).join('')+
        s.exams.map((x,i)=>`<details><summary>Devoir ${i+1} · ${fmt(x.total)}/20 en autoévaluation</summary>${rubric(d,x,true)}</details>`).join('')+
        (!s.series.length&&!s.exams.length?'Aucun bilan enregistré.':'')+`<p>Cartes à revoir · ${Object.values(s.cards).filter(x=>x==='review').length}</p>`)}
      ${block('Capacités et critères',d.capacites.map(c=>`<p>${html(c.text)}<small>${d.evaluer.questions.flatMap(q=>q.criteria.filter(v=>v.capaciteIds.includes(c.id)).map(v=>v.id)).join(' · ')}</small></p>`).join(''))}
      ${block('Réviser une notion',d.passport.remediation.map(r=>btn('lesson:'+d.comprendre.findIndex(l=>l.id===r.activityId),html(d.notions.find(x=>x.id===r.notionId)?.term||r.notionId))).join(''))}</div>`;
  }
  function lesson(d,s){
    const i=s.lesson||0,l=d.comprendre[i],p=l.pratique,g=l.jeu,v=s.games[l.id];
    return '<div class="m9tabs">'+d.comprendre.map((x,j)=>btn('lesson:'+j,(s.games[x.id]!=null?'✓ ':'')+(j+1),i===j)).join('')+'</div>'+
      block(l.title,'<strong>'+html(l.objective)+'</strong>'+paragraphs(l.essentiel))+
      block('En pratique','<p>'+html(p.context)+'</p>'+p.steps.map(x=>'<details><summary>'+html(x.action)+'</summary>'+html(x.result)+'</details>').join('')+'<p>'+html(p.takeaway)+'</p>')+
      block('Approfondir',paragraphs(l.expert))+block('À toi de jouer','<p>'+html(g.prompt)+'</p>'+g.options.map((x,j)=>btn('game:'+j,html(x))).join('')+
      (v!=null?`<p role="status">${v===g.answerIndex?'Exact':'À revoir'} · ${html(g.feedback)}</p>${i<3?btn('lesson:'+(i+1),'Leçon suivante →'):btn('home','Retour au parcours')}`:''));
  }
  function cards(d,s){
    const deck=d.memoriser.filter(c=>!s.reviewOnly||s.cards[c.id]==='review');
    const card=deck[s.position||0],i=s.position||0;
    return block('Cartes · '+(card?i+1:0)+' / '+deck.length,btn('filter',s.reviewOnly?'Toutes les cartes':'À revoir uniquement')+
      (card?`<h3>${html(card.front)}</h3>${s.flipped?'<p>'+html(card.back)+'</p>'+btn('review','À revoir')+btn('known','Mémorisée'):btn('flip','Retourner')}<p>${btn('prev','←',!i)} ${btn('next','→',i===deck.length-1)}</p>`:'<p>Aucune carte à revoir.</p>'));
  }
  function quiz(d,s){
    const r=s.run;
    if(!r) return block('10 questions',btn('start','Commencer'));
    if(r.score!=null){
      const errors=r.items.filter(i=>i.answer!==d.tester[i.index].answerIndex);
      return block('Premier passage · '+r.score+'/10',errors.map(i=>{
        const q=d.tester[i.index];
        return `<details open><summary>${html(q.prompt)}</summary><p>Ton choix · ${html(q.options[i.answer])}</p>${i.order.map(j=>btn('retry:'+i.index+':'+j,html(q.options[j]))).join('')}<p>${i.retry==null?'':i.retry===q.answerIndex?'Exact. ':'À revoir. '}${html(q.explanation)}</p></details>`;
      }).join('')+btn('start','Nouvelle série'));
    }
    const i=r.items[r.pos],q=d.tester[i.index];
    return block('Question '+(r.pos+1)+' / 10','<h3>'+html(q.prompt)+'</h3>'+i.order.map(j=>btn('answer:'+j,html(q.options[j]),i.answer!=null)).join('')+
      (i.answer==null?'':`<p>${i.answer===q.answerIndex?'Exact':'À revoir'} · ${html(q.explanation)}</p>${btn('advance',r.pos===9?'Bilan':'Question suivante')}`));
  }
  function rubric(d,x,readonly){
    return d.evaluer.questions.map(q=>`<h3>${q.id} · ${q.points} points</h3><p>${html(q.prompt)}</p>
      <p>Ma réponse · ${html(x.answers[q.id])}</p><p>Corrigé · ${html(q.answer)}</p>`+
      q.criteria.map(c=>{
        const values=Array.from({length:1+4*c.points},(_,i)=>i/4);
        return `<label>${c.id} · ${html(c.text)} ${readonly?fmt(x.marks[c.id]):`<select data-mark="${c.id}"><option value="">Choisir</option>${values.map(v=>`<option value="${v}" ${v===x.marks[c.id]?'selected':''}>${fmt(v)}</option>`).join('')}</select>`} / ${fmt(c.points)}</label>`;
      }).join('')).join('');
  }
  function exam(n,d,s){
    const x=s.exam,e=d.evaluer;
    if(x.submitted) return block('Mon autoévaluation · '+fmt(x.total)+'/20',pdf(n,'Corrige')+rubric(d,x,true)+btn('again','Nouveau devoir · conserver le bilan'));
    if(x.correcting) return block('Comparer et s’autoévaluer',pdf(n,'Corrige')+rubric(d,x,false)+btn('submit','Enregistrer mon bilan',!graded(e,x)));
    return block(e.title,html(e.duration)+' · 20 points '+pdf(n,'Sujet')+btn('read','Consulter le sujet'))+
      (x.started?block('Situation',e.contextLines.map(l=>'<p>'+html(l)+'</p>').join(''))+
        e.documents.map(v=>block(v.id+' · '+html(v.title),v.lines.map(l=>'<p>'+html(l)+'</p>').join('')+chart(v.visual)+'<small>'+source(d,v.sourceId)+'</small>')).join('')+
        block('Ma copie','<p>Réponds aux quatre questions avant de consulter le corrigé. Les contrôles de saisie ne jugent pas le fond.</p>'+
        e.questions.map(q=>`<label>${q.id} · ${q.points} points · ${q.docIds.join(', ')}<br>${html(q.prompt)}<textarea data-copy="${q.id}" rows="5">${html(x.answers[q.id])}</textarea></label>`).join('')+btn('correct','Passer à la correction',!ready(e,x))+'<p data-hint role="status"></p>'):'');
  }
  const graded=(e,x)=>e.questions.every(q=>q.criteria.every(c=>Number.isFinite(x.marks[c.id])&&x.marks[c.id]>=0&&x.marks[c.id]<=c.points));
  const ready=(e,x)=>x.viewed&&e.questions.every(q=>Workshops.hasTrace(x.answers[q.id]))&&new Set(Object.values(x.answers).map(v=>v.trim().toLowerCase())).size===4;
  function reason(root,n,d,s){
    const r=d.raisonner;
    EVReason.mount(root,{state:s,save:()=>save(n),open:null,data:{attemptFirst:true,chapterLabel:d.title,atelierAEI:{
      id:d.chapter,title:'Argumentation AEI',problem:r.problem,context:[r.context],
      document:{title:'Documents',headers:['Source','Données'],rows:r.documents.map(x=>[x.title,x.text+' — '+source(d,x.sourceId)]),note:r.criteria[3]},
      hints:Object.values(r.aei),models:Object.values(r.model),criteria:r.criteria
    }}});
  }
  function page(n){
    const d=Lessons009[n],s=load(n);
    const screens={home:()=>dashboard(n,d,s,false),passport:()=>dashboard(n,d,s,true),
      comprendre:()=>lesson(d,s),retenir:()=>block(d.retenir.title,pdf(n,'Retenir')+paragraphs(d.retenir.sections)+'<p><b>'+html(d.retenir.key)+'</b></p>'+btn('summary',s.summary?'✓ Lecture confirmée':'J’ai terminé la fiche',s.summary)),
      memoriser:()=>cards(d,s),tester:()=>quiz(d,s),immersion:()=>Workshops.page(n),
      raisonner:()=>'<div data-reason9></div>',evaluer:()=>exam(n,d,s)};
    return `<div class="course9 tone${n}"><header><button class="st-back" data-group="revenus">← Thème 2</button>
      ${part!=='home'?btn('home','Chapitre '+n):''}${part==='passport'?'<button data-st="space">Mon espace</button>':''}
      <small>Économie · Chapitre ${n}</small><h1 tabindex="-1">${part==='home'?html(d.title):part==='immersion'?d.concept:labels[part]}</h1></header>
      <p role="status" data-save9>${s.broken?'Sauvegarde illisible, données conservées.':''}</p>
      ${screens[part]()}${part!=='home'?btn('home','← Retour au chapitre'):''}</div>`;
  }
  function bind(root,n){
    const host=root.querySelector('.course9'),d=Lessons009[n],s=load(n),x=s.exam;
    if(part==='immersion') Workshops.bind(host,n,()=>{s.missionDone=true;save(n);});
    if(part==='raisonner') reason(host.querySelector('[data-reason9]'),n,d,s);
    function refresh(){
      const b=host.querySelector('[data-nine=correct]');
      if(b){
        b.disabled=!ready(d.evaluer,x);
        host.querySelector('[data-hint]').textContent=b.disabled?'Consulte la première question et donne quatre réponses distinctes, sans répétitions de remplissage (deux mots et huit lettres ou chiffres minimum chacune).':'Copie prête à comparer.';
      }
    }
    const first=host.querySelector('[data-copy]');
    if(first){
      refresh();
      const observer=new IntersectionObserver(entries=>{
        if(!host.isConnected){observer.disconnect();return;}
        if(!document.hidden&&entries.some(e=>e.intersectionRect.height>25)){
          observer.disconnect();x.viewed=true;save(n);refresh();
        }
      },{threshold:[0,.25,.5]});
      observer.observe(first);
    }
    host.querySelectorAll('[data-copy]').forEach(t=>t.oninput=()=>{x.answers[t.dataset.copy]=t.value;save(n);refresh();});
    host.querySelectorAll('[data-mark]').forEach(t=>t.onchange=()=>{
      if(t.value==='') delete x.marks[t.dataset.mark]; else x.marks[t.dataset.mark]=Number(t.value);
      save(n);host.querySelector('[data-nine=submit]').disabled=!graded(d.evaluer,x);
    });
    host.querySelectorAll('[data-nine]').forEach(b=>b.onclick=()=>{
      const [cmd,arg,choice]=b.dataset.nine.split(':'),j=Number(arg),i=s.position||0;
      if(Object.hasOwn(labels,cmd)) return open(n,cmd);
      const deck=d.memoriser.filter(c=>!s.reviewOnly||s.cards[c.id]==='review');
      const run=s.run;
      switch(cmd){
        case 'lesson':s.lesson=j<0?0:j;save(n);return open(n,'comprendre');
        case 'game':s.games[d.comprendre[s.lesson||0].id]=j;break;
        case 'summary':s.summary=true;break;
        case 'filter':s.reviewOnly=!s.reviewOnly;s.position=0;s.flipped=false;break;
        case 'flip':s.flipped=true;s.cards[deck[i].id]??='seen';break;
        case 'prev':case 'next':s.position=i+(cmd==='prev'?-1:1);s.flipped=false;break;
        case 'review':case 'known':
          s.cards[deck[i].id]=cmd;s.flipped=false;
          s.position=s.reviewOnly&&cmd==='known'?Math.max(0,Math.min(i,deck.length-2)):(i+1)%deck.length;break;
        case 'start':
          s.run={pos:0,items:shuf(d.tester.map((_,k)=>k)).slice(0,10).map(index=>({index,order:shuf([0,1,2,3])}))};break;
        case 'answer':
          run.items[run.pos].answer??=j;
          if(run.pos===9){
            run.score=run.items.filter(item=>item.answer===d.tester[item.index].answerIndex).length;
            s.series.push(structuredClone(run));
          }
          break;
        case 'advance':run.pos++;break;
        case 'retry':run.items.find(item=>item.index===j).retry=Number(choice);break;
        case 'read':x.started=true;break;
        case 'correct':if(!ready(d.evaluer,x))return;x.correcting=true;break;
        case 'submit':
          if(!x.correcting||x.submitted||!graded(d.evaluer,x))return;
          x.total=d.evaluer.questions.flatMap(q=>q.criteria).reduce((a,c)=>a+x.marks[c.id],0);
          x.submitted=Date.now();s.exams.push(structuredClone(x));break;
        case 'again':s.exam=blank().exam;break;
      }
      save(n);
      const y=scrollY;
      render();
      if(['game','summary','retry'].includes(cmd)){
        scrollTo(0,y);
        app.querySelector('[data-nine="'+b.dataset.nine+'"]')?.focus({preventScroll:true});
      }
    });
  }
  return {labels,open,page,bind,key,evidence,chart};
})();
