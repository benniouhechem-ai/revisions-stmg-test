const Course9=(()=>{
  const labels={home:'Parcours',comprendre:'Comprendre',retenir:'Retenir',memoriser:'Mémoriser',tester:'Tester',immersion:'Immersion',raisonner:'Raisonner',evaluer:'Évaluer',passport:'Passeport'};
  const modules=Object.keys(labels).slice(1,-1);
  const key=n=>'eduvision-course-v1-'+n;
  const html=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const fmt=x=>Number(x).toLocaleString('fr-FR');
  const btn=(id,text,disabled=false)=>`<button data-nine="${id}" ${disabled?'disabled':''}>${text}</button>`;
  const pdf=(n,k)=>`<a href="m009/C0${n}_${k}.pdf" target="_blank" rel="noopener">${k==='Corrige'?'Corrigé':k} · PDF ↗</a>`;
  const sheet=(n,k)=>`<a href="m009/C0${n}_${k}.pdf" target="_blank" rel="noopener">Imprimer · PDF A4 ↗</a>
    <a href="m009/C0${n}_${k}.pdf" download>Télécharger le PDF</a>`;
  const block=(title,body)=>`<section class="m9box ${part==='comprendre'?'evc01p-panel':part==='passport'?'evp-card':part==='evaluer'?'evas-card':''}"><h2>${title}</h2>${body}</section>`;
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
        const contentVersion=Lessons009[n].contentVersion;
        if(row.contentVersion&&row.contentVersion!==contentVersion)throw Error('Version inconnue');
        // Keep original answers and rubrics together. Stable card IDs retain review flags.
        const current=row.contentVersion?row:{
          contentVersion,cards:{...row.cards},summary:row.summary,missionDone:row.missionDone,
          previous:Object.keys(row).length?row:undefined
        };
        states.set(n,{...blank(),...current});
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
  function trace(text){
    if(Workshops.hasTrace(text))return true;
    const value=String(text||'').normalize().toLowerCase();
    // Preserve the original checks, except for repeated digits within amounts.
    const words=value.match(/[\p{L}\p{N}]+/gu)||[],chars=words.join('');
    return /\d{5,}/.test(chars)&&chars.length>=8&&new Set(chars).size>=3&&new Set(words).size>=2&&
      !/(\p{L})\1{4,}|^(.{1,4})\2{2,}$/u.test(chars);
  }
  const examTrace=value=>trace(value)||/^[+−-]?(?:\d{1,3}(?:\s\d{3})+|\d+)(?:[.,]\d+)?\s*(?:%|€|k€|M€|Md€|euros?)$/iu.test(String(value||'').trim());
  function evidence(n,s){
    if(!s?.contentVersion)return proof(Legacy009[n],s);
    const current=proof(Lessons009[n],s);
    if(s.previous){
      const previous=proof(Legacy009[n],s.previous);
      for(const k of modules)current[k]=current[k]||previous[k];
    }
    return current;
  }
  function proof(d,s){
    const a=s?.ev424?.reason?.drafts?.[d.chapter];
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
      evaluer:s.exams?.some(x=>x.submitted&&x.viewed&&d.evaluer.questions.every(q=>examTrace(x.answers[q.id])&&q.criteria.every(c=>Number.isFinite(x.marks[c.id])&&x.marks[c.id]>=0&&x.marks[c.id]<=c.points))),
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
  function history(n,s){
    const old=s.previous;
    if(!old)return '';
    const d=Legacy009[n],draft=old.ev424?.reason?.drafts?.[d.chapter];
    const attempts=(old.series||[]).slice();
    if(old.run&&old.run.score==null)attempts.push(old.run);
    const tests=attempts.map(r=>`<details><summary>Quiz · ${r.score==null?'en cours':r.score+'/10'}</summary>
      ${r.items.map(t=>`<p>${html(d.tester[t.index].prompt)} · ${html(d.tester[t.index].options[t.answer]??'Sans réponse')}</p>`).join('')}</details>`).join('');
    const exams=(old.exams||[]).map(x=>`<details><summary>Devoir · ${fmt(x.total)}/20</summary>${rubric(d,x,true)}</details>`).join('');
    const copy=old.exam;
    const pending=copy&&!copy.submitted&&Object.keys(copy.answers).length?
      `<details><summary>Brouillon · ${html(d.evaluer.title)}</summary>${d.evaluer.questions.map(q=>`<h3>${html(q.prompt)}</h3><p>${html(copy.answers[q.id])}</p>`).join('')}</details>`:'';
    const reason=draft?`<details><summary>Argumentation AEI</summary><p>${html(d.raisonner.problem)}</p>${draft.text.map(t=>'<p>'+html(t)+'</p>').join('')}</details>`:'';
    return block('Archives · version précédente',tests+exams+pending+reason+btn('export','Télécharger mes archives'));
  }
  function dashboard(n,d,s,pass){
    const p=STMGProgress.read(n);
    const progress=p.status==='unknown'?'Progression indisponible':`${p.done} / 7 activités · ${fmt(p.percent)} % ${p.award?' · '+p.award.item:''}<progress value="${p.done}" max="7"></progress>`;
    const counts={
      comprendre:[Object.keys(s.games).length,d.comprendre.length],
      memoriser:[Object.keys(s.cards).length,d.memoriser.length],
      tester:[s.run?.items.filter(t=>t.answer!=null).length||0,10],
      evaluer:[d.evaluer.questions.filter(q=>examTrace(s.exam.answers[q.id])).length,4]
    };
    const list=`<div class="${pass?'evp-cards':'ev424-links'}">${modules.map((k,i)=>{
      const done=p.completed?.includes(k),[v,max]=counts[k]||[0,1];
      const name=k==='immersion'?d.concept:labels[k];
      const status=done?'✓ Terminé':v?`${v} / ${max}`:'À découvrir';
      return pass?`<button class="evp-module" data-nine="${k}" data-tone="${i}"><b class="evp-cardname">${name}</b>
        <progress value="${done?max:v}" max="${max}" aria-label="${name}"></progress><small>${status}</small></button>`:
        `<button class="ev424-link" data-nine="${k}"><span>${i+1}</span><div><strong>${name}</strong><small>${status}</small></div></button>`;
    }).join('')}</div>`;
    if(!pass) return `<section class="c42-home"><div class="c42-hero"><img class="c42-hero-img" src="${Atlas9[n].photo}" alt="${html(Atlas9[n].identity)}">
      <div class="c42-hero-copy"><p class="c42-kicker"><span>CHAPITRE 0${n}</span> THÈME 2 · PREMIÈRE STMG</p>
      <h1 tabindex="-1">${html(d.title)}</h1><p>${html(d.question)}</p>${btn('comprendre',Object.keys(s.games).length?'Reprendre la leçon':'Commencer le chapitre')}
      <p class="identity9">${html(Atlas9[n].identity)}</p><div class="c42-hero-note">${progress}</div></div></div>
      <section class="ev424-hub"><div><p class="c42-tag">À TON RYTHME</p><h2>Choisis ton activité</h2>${btn('passport','Mon passeport →')}</div>${list}</section></section>`+
      block('Repères',d.prerequis.map(x=>'<p>'+html(x)+'</p>').join('')+'<details><summary>Notions</summary>'+d.notions.map(x=>'<p><b>'+html(x.term)+'</b> · '+html(x.definition)+'</p>').join('')+'</details><details><summary>Sources</summary>'+d.sources.map(x=>'<p>'+html(x.title)+' · '+html(x.scope)+' '+html(x.url)+'</p>').join('')+'</details>');
    const last=s.exams.at(-1),quiz=s.series.at(-1);
    const indicator=(v,max,type)=>{
      const level=EVIndicators.classify(v,max);
      return `<span class="level9 ${level}">${EVIndicators.labels[type][level]}${level==='none'?'':' · '+fmt(v)+'/'+fmt(max)}</span>`;
    };
    const topic=id=>{
      const items=quiz?.items.filter(t=>d.tester[t.index].notionIds.includes(id))||[];
      return [items.filter(t=>t.answer===d.tester[t.index].answerIndex).length,items.length];
    };
    const priorities=d.passport.remediation.filter(r=>EVIndicators.classify(...topic(r.notionId))==='review');
    const links=rows=>rows.map(r=>btn('lesson:'+d.comprendre.findIndex(l=>l.id===r.activityId),html(d.notions.find(x=>x.id===r.notionId)?.term))).join('');
    return `<div class="evp" data-passport9><header class="evp-hero">
      <div class="evp-passicon" aria-hidden="true"><svg viewBox="0 0 70 84" fill="none" stroke="currentColor" stroke-width="2.7"><rect x="3" y="3" width="64" height="78" rx="5"/><circle cx="35" cy="33" r="15"/><ellipse cx="35" cy="33" rx="7" ry="15"/><path d="M20 33h30M20 60h30"/></svg></div>
      <div><p>CHAPITRE 0${n} · SUIVI SUR CET APPAREIL</p><h1>Mon passeport économique</h1><h2>${html(d.title)}</h2></div>
      <div class="evp-grade"><b>★ Ma note autoévaluée</b><strong>${last?fmt(last.total):'—'} /20</strong><span>Non vérifiée par un enseignant</span></div></header>${block('Mon parcours',progress+list+'<p>Les activités réalisées comptent à parts égales. Les notes ne déterminent pas le gain.</p>')}
      ${block('Mes résultats',s.series.map((r,i)=>`<p>Quiz ${i+1} · ${r.score}/10 au premier passage</p>`).join('')+
        s.exams.map((x,i)=>`<details><summary>Devoir ${i+1} · ${fmt(x.total)}/20 en autoévaluation</summary>${rubric(d,x,true)}</details>`).join('')+
        (!s.series.length&&!s.exams.length?'Aucun bilan enregistré.':'')+`<p>Cartes à revoir · ${Object.values(s.cards).filter(x=>x==='review').length}</p>`)}
      ${history(n,s)}
      ${priorities.length?block('Mes priorités · dernier quiz',links(priorities)):''}
      ${block('Mes connaissances · dernier quiz',d.notions.map(t=>{
        const linked=d.memoriser.filter(c=>c.notionIds.includes(t.id));
        const count=status=>linked.filter(c=>s.cards[c.id]===status).length;
        return `<details><summary>${html(t.term)} ${indicator(...topic(t.id),'observed')} · ${linked.length?count('known')+'/'+linked.length+' cartes maîtrisées · '+count('review')+' à revoir':'Définition'}</summary>${html(t.definition)}</details>`;
      }).join(''))}
      ${block('Mes capacités · dernier devoir',d.capacites.map(c=>{
        const target=d.passport.capaciteRemediation.find(r=>r.capaciteId===c.id);
        const criteria=d.evaluer.questions.flatMap(q=>q.criteria.filter(v=>v.capaciteIds.includes(c.id)));
        return `<details><summary>${html(c.text)} ${indicator(last&&criteria.reduce((v,t)=>v+last.marks[t.id],0),criteria.reduce((v,t)=>v+t.points,0),'scored')}</summary>
          ${criteria.map(t=>`<p>${html(t.text)} ${last?fmt(last.marks[t.id])+'/'+t.points:''}</p>`).join('')}
          ${target?btn(target.module==='Raisonner'?'raisonner':'lesson:'+d.comprendre.findIndex(l=>l.id===target.activityId),'Retravailler cette capacité'):''}</details>`;
      }).join(''))}
      ${block('Réviser une notion',links(d.passport.remediation))}</div>`;
  }
  function lesson(n,d,s){
    const i=s.lesson||0,l=d.comprendre[i],p=l.pratique,g=l.jeu,v=s.games[l.id];
    const intro= `<div class="evc01p"><div class="evc01p-hero"><p class="evc01p-kicker">COMPRENDRE · ${Object.keys(s.games).length} sur ${d.comprendre.length} mini-leçons avec réponse</p><h2>${html(l.title)}</h2><p>${html(l.objective)}</p><p>La coche indique une réponse au mini-jeu, sans mesurer ta maîtrise.</p></div><div class="m9tabs">`+d.comprendre.map((x,j)=>btn('lesson:'+j,(s.games[x.id]!=null?'✓ ':'')+(j+1)+' · '+html(x.title),i===j)).join('')+'</div>';
    const names=['L’essentiel','En pratique','Deviens expert','À toi de jouer'];
    const panes=[
      block('L’essentiel',`<div class="atlas9">${Atlas9[n].lessons[i]}</div>`+paragraphs(l.essentiel)),
      block('En pratique','<p>'+html(p.context)+'</p>'+p.steps.map(x=>'<details><summary>'+html(x.action)+'</summary>'+html(x.result)+'</details>').join('')+'<p>'+html(p.takeaway)+'</p>'),
      block('Deviens expert',paragraphs(l.expert)),block('À toi de jouer','<p>'+html(g.prompt)+'</p>'+g.options.map((x,j)=>btn('game:'+j,html(x))).join('')+
      (v!=null?`<p role="status">${v===g.answerIndex?'Exact':'À revoir'} · ${html(g.feedback)}</p>${i<3?btn('lesson:'+(i+1),'Leçon suivante →'):btn('home','Retour au parcours')}`:''))
    ];
    const active=s.pane||0;
    return intro+`<div role="tablist" aria-label="Étapes de la leçon" class="steps9">
      ${names.map((name,j)=>`<button role="tab" id="step9-${j}" data-pane="${j}" aria-selected="${j===active}" tabindex="${j===active?0:-1}" aria-controls="panel9">${name}</button>`).join('')}</div>
      <div role="tabpanel" tabindex="0" id="panel9" aria-labelledby="step9-${active}">${panes[active]}</div>`;
  }
  function practice(n,d,s,kind){
    const cards=kind==='memoriser';
    const head=EVPractice.practiceHeader({practiceConfig:{chapitre:'0'+n}},cards,labels[kind],d.title,cards?'Cartes recto-verso':'Quiz · QCM');
    return `<div class="ep-root">${head}${cards?deckView(d,s):quiz(d,s)}</div>`;
  }
  function cardMeter(d,s,deck,i){
    const values=Object.values(s.cards);
    return `<div class="ep-meter"><strong>Carte ${deck[i]?i+1:0} sur ${deck.length}</strong>
      ${EVPractice.progress(values.length,d.memoriser.length,'Cartes vues')}
      <span>${values.length} vues · ${values.filter(x=>x==='known').length} maîtrisées · ${values.filter(x=>x==='review').length} à revoir</span></div>`;
  }
  function deckView(d,s){
    const deck=d.memoriser.filter(c=>!s.reviewOnly||s.cards[c.id]==='review');
    const i=s.position||0,card=deck[i];
    const meter=cardMeter(d,s,deck,i);
    const filter=btn('filter',s.reviewOnly?'Toutes les cartes':'À revoir uniquement');
    if(!card)return meter+filter+'<p>Aucune carte à revoir.</p>';
    const value=s.cards[card.id];
    const flash=EVPractice.flash({id:card.id,question:card.front},{reponse:card.back},
      {back:!!s.flipped,ids:deck},{cards:{[card.id]:{seen:!!value}}},value==='known'?'mastered':value,i,
      s.flipped?'Recto de la carte':'Verso de la carte');
    return meter+flash+`<div class="ep-actions">${btn('prev','← Précédente',!i)}${filter}${btn('restart','Recommencer')}</div>`;
  }
  function quiz(d,s){
    const r=s.run;
    if(!r) return block('10 questions',btn('start','Commencer'));
    if(r.score!=null&&!r.feedback){
      const errors=r.items.filter(i=>i.answer!==d.tester[i.index].answerIndex);
      return block('Premier passage · '+r.score+'/10',errors.map(i=>{
        const q=d.tester[i.index];
        return `<details open><summary>${html(q.prompt)}</summary><p>Ton choix · ${html(q.options[i.answer])}</p>${i.order.map(j=>btn('retry:'+i.index+':'+j,html(q.options[j]))).join('')}<p>${i.retry==null?'':i.retry===q.answerIndex?'Exact. ':'À revoir. '}${html(q.explanation)}</p></details>`;
      }).join('')+btn('start','Nouvelle série'));
    }
    const i=r.items[r.pos],q=d.tester[i.index];
    const answered=i.answer!=null,ok=i.answer===q.answerIndex;
    return `<div class="ep-meter"><strong>Question ${r.pos+1} sur 10</strong>${EVPractice.progress(r.pos+Number(answered),10,'Réponses')}</div>
      <section class="ep-quiz"><h2 tabindex="-1">${html(q.prompt)}</h2><div class="ep-options">
      ${i.order.map((j,k)=>EVPractice.option(q.options[j],j,'ABCD'[k],i.answer===j,answered&&j===q.answerIndex,!ok&&i.answer===j,answered)).join('')}</div>
      ${answered?`<aside class="ep-feedback ${ok?'ok':'wrong'}" tabindex="-1"><strong>${ok?'Bonne réponse':'Réponse incorrecte'}</strong>
      <p>${html(q.explanation)}</p></aside>${btn('advance',r.pos===9?'Bilan · '+r.score+'/10':'Question suivante →')}`:''}</section>`;
  }
  function rubric(d,x,readonly,solution=false){
    return d.evaluer.questions.map(q=>`<h3>${q.id} · ${q.points} points</h3><p>${html(q.prompt)}</p>
      <p>Ma réponse · ${html(x.answers[q.id])}</p><p>Corrigé · ${html(q.answer)}</p>`+
      (solution?[]:q.criteria).map(c=>{
        const values=Array.from({length:1+4*c.points},(_,i)=>i/4);
        return `<label>${html(c.text)} ${readonly?fmt(x.marks[c.id]):`<select data-mark="${c.id}"><option value="">Choisir</option>${values.map(v=>`<option value="${v}" ${v===x.marks[c.id]?'selected':''}>${fmt(v)}</option>`).join('')}</select>`} / ${fmt(c.points)}</label>`;
      }).join('')).join('');
  }
  function exam(n,d,s){
    const x=s.exam,e=d.evaluer;
    const phase=x.submitted?'bilan':x.correcting&&!x.solution?'auto':x.correcting?'correction':'devoir';
    const body=()=>{
      if(x.solution&&x.correcting&&!x.submitted) return block('Ma correction',pdf(n,'Corrige')+rubric(d,x,true,true)+btn('grade','Passer à l’autoévaluation'));
      if(x.submitted) return block('Mon autoévaluation · '+fmt(x.total)+'/20',pdf(n,'Corrige')+rubric(d,x,true)+btn('again','Nouveau devoir · conserver le bilan'));
      if(x.correcting) return block('Comparer et s’autoévaluer',pdf(n,'Corrige')+rubric(d,x,false)+btn('submit','Enregistrer mon bilan',!graded(e,x)));
      return block(e.title,html(e.duration)+' · 20 points<p>Consulte les documents et réponds aux quatre questions. Compare ensuite ta copie au corrigé et attribue les points critère par critère.</p>'+`<a class="preview9" href="m009/C0${n}_Sujet.pdf" target="_blank" rel="noopener"><img src="m009/C0${n}_Sujet.webp" alt="Aperçu de la première page du sujet · ouvrir le PDF"></a>`+sheet(n,'Sujet')+btn('read','Consulter le sujet'))+
        (x.started?block('Situation',e.contextLines.map(l=>'<p>'+html(l)+'</p>').join(''))+
          e.documents.map(v=>block(v.id+' · '+html(v.title),v.lines.map(l=>'<p>'+html(l)+'</p>').join('')+chart(v.visual)+'<small>'+source(d,v.sourceId)+'</small>')).join('')+
          block('Ma copie','<p>Réponds aux quatre questions avant de consulter le corrigé. Les contrôles de saisie ne jugent pas le fond.</p>'+
          e.questions.map(q=>`<label>${q.id} · ${q.points} points · ${q.docIds.join(', ')}<br>${html(q.prompt)}<textarea data-copy="${q.id}" rows="5">${html(x.answers[q.id])}</textarea></label>`).join('')+btn('correct','Passer à la correction',!ready(e,x))+'<p data-hint role="status"></p>'):'');
    };
    return EVAssessment.assessmentShell({chapterNumber:'0'+n,chapterTitle:d.title},{phase},body()+history(n,s));
  }
  const graded=(e,x)=>e.questions.every(q=>q.criteria.every(c=>Number.isFinite(x.marks[c.id])&&x.marks[c.id]>=0&&x.marks[c.id]<=c.points));
  const ready=(e,x)=>x.viewed&&e.questions.every(q=>examTrace(x.answers[q.id]))&&new Set(Object.values(x.answers).map(v=>v.trim().toLowerCase())).size===4;
  function reason(root,n,d,s){
    const r=d.raisonner;
    EVReason.mount(root,{state:s,save:()=>save(n),open:null,data:{attemptFirst:true,trace,chapterLabel:d.title,atelierAEI:{
      id:d.chapter,title:'Argumentation AEI',problem:r.problem,context:[r.context],
      renderChart:chart,documents:r.documents.map(x=>({...x,source:d.sources.find(v=>v.id===x.sourceId)?.title||x.sourceId})),
      hints:Object.values(r.aei),models:Object.values(r.model),
      // C05 and C06 have two illustration criteria. Editorial notes are not learner prompts.
      criteria:[r.criteria[0],r.criteria[1],r.criteria.slice(2,n===4?3:4).join(' ')]
    }}});
  }
  function page(n){
    const d=Lessons009[n],s=load(n);
    const screens={home:()=>dashboard(n,d,s,false),passport:()=>dashboard(n,d,s,true),
      comprendre:()=>lesson(n,d,s)+'</div>',retenir:()=>`<section class="atlas9">${Atlas9[n].summary}</section>` +block('Fiche de révision',`<div class="tiles9">${d.retenir.sections.map(x=>`<article><h3>${html(x.title)}</h3><p>${html(x.text)}</p></article>`).join('')}</div>
        <p class="key9">${html(d.retenir.key)}</p>`+sheet(n,'Retenir')+btn('summary',s.summary?'✓ Fiche lue':'Marquer comme lu',s.summary)),
      memoriser:()=>practice(n,d,s,'memoriser'),tester:()=>practice(n,d,s,'tester'),immersion:()=>Workshops.page(n),
      raisonner:()=>'<div data-reason9></div>',evaluer:()=>exam(n,d,s)};
    return `<div class="course9 tone${n}${part==='immersion'?'':' restored9'}">${part==='immersion'?`<header><button class="st-back" data-group="revenus">← Thème 2</button>
      ${btn('home','Chapitre '+n)}
      <small>Économie · Chapitre ${n}</small><h1 tabindex="-1">${d.concept}</h1></header>`:
      `<div class="c42-header"><strong class="c42-brand">ÉduVision</strong><span class="c42-head-label">CHAPITRE 0${n}</span>
      <span class="c42-head-title">${html(d.title)}</span><button class="c42-head-button" data-jump="passport">Passeport</button></div>
      <nav class="nav9"><button class="st-back" data-group="revenus">← Tous les chapitres</button>
      ${part!=='home'?btn('home','Chapitre '+n):''}${part==='passport'?'<button data-st="space">Mon espace</button>':''}
      <details><summary>Choisir une rubrique</summary><div>${Object.keys(labels).map(k=>`<button data-jump="${k}" ${part===k?'aria-current="page"':''}>${labels[k]}</button>`).join('')}</div></details></nav>`}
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
        host.querySelector('[data-hint]').textContent=b.disabled?'Consulte la première question et donne quatre réponses distinctes, sans répétitions de remplissage.':'Copie prête à comparer.';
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
    host.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>open(n,b.dataset.jump));
    host.querySelectorAll('.evas-step').forEach(b=>{
      const step=b.dataset.step;
      b.disabled=step==='devoir'?!!x.submitted:!x.correcting||!!x.submitted;
      b.onclick=()=>{
        if(step==='devoir'){x.correcting=false;x.solution=false;}
        else x.solution=step==='correction';
        save(n);render();
      };
    });
    host.querySelectorAll('[data-pane]').forEach(b=>{
      const select=i=>{
        s.pane=i;save(n);render();
        app.querySelector('[data-pane="'+i+'"]').focus();
      };
      b.onclick=()=>select(Number(b.dataset.pane));
      b.onkeydown=e=>{
        const i=Number(b.dataset.pane);
        const next={ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[e.key];
        if(next!=null){e.preventDefault();select(next);}
      };
    });
    const commands={flip:'flip',mastered:'known','review-status':'review',next:'next'};
    host.querySelectorAll('[data-ep]').forEach(b=>{
      b.dataset.nine=b.dataset.ep==='choice'?'answer:'+b.dataset.n:commands[b.dataset.ep];
    });
    host.querySelectorAll('.ep-root button[data-nine]:not([data-ep])').forEach(b=>b.classList.add('ep-btn','primary'));
    host.querySelectorAll('[data-nine]').forEach(b=>b.onclick=()=>{
      const [cmd,arg,choice]=b.dataset.nine.split(':'),j=Number(arg),i=s.position||0;
      if(Object.hasOwn(labels,cmd)) return open(n,cmd);
      const deck=d.memoriser.filter(c=>!s.reviewOnly||s.cards[c.id]==='review');
      const run=s.run;
      switch(cmd){
        case 'export':{
          const a=document.createElement('a');
          a.href=URL.createObjectURL(new Blob([JSON.stringify(s.previous,null,2)],{type:'application/json'}));
          a.download='C0'+n+'-archives.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return;
        }
        case 'restart':s.position=0;s.flipped=false;s.reviewOnly=false;break;
        case 'lesson':s.pane=0;s.lesson=j<0?0:j;save(n);return open(n,'comprendre');
        case 'game':s.games[d.comprendre[s.lesson||0].id]=j;break;
        case 'summary':s.summary=true;break;
        case 'filter':s.reviewOnly=!s.reviewOnly;s.position=0;s.flipped=false;break;
        case 'flip':
          s.flipped=!s.flipped;s.cards[deck[i].id]??='seen';
          EVPractice.turn(host,b,{back:s.flipped},{seen:true});
          host.querySelector('.ep-meter').outerHTML=cardMeter(d,s,deck,i);
          save(n);return;
        case 'next':if(i===deck.length-1){s.flipped=false;s.position=0;save(n);return open(n,'passport');}
        // fall through
        case 'prev':s.position=i+(cmd==='prev'?-1:1);s.flipped=false;break;
        case 'review':case 'known':
          s.cards[deck[i].id]=cmd;s.flipped=false;
          s.position=s.reviewOnly&&cmd==='known'?Math.max(0,Math.min(i,deck.length-2)):(i+1)%deck.length;break;
        case 'start':
          s.run={pos:0,items:shuf(d.tester.map((_,k)=>k)).slice(0,10).map(index=>({index,order:shuf([0,1,2,3])}))};break;
        case 'answer':
          run.items[run.pos].answer??=j;
          if(run.pos===9){
            run.score=run.items.filter(item=>item.answer===d.tester[item.index].answerIndex).length;
            s.series.push(structuredClone(run));run.feedback=true;
          }
          break;
        case 'advance':if(run.feedback) delete run.feedback;else run.pos++;break;
        case 'retry':run.items.find(item=>item.index===j).retry=Number(choice);break;
        case 'read':x.started=true;break;
        case 'correct':if(!ready(d.evaluer,x))return;x.correcting=true;x.solution=true;break;
        case 'grade':x.solution=false;break;
        case 'submit':
          if(!x.correcting||x.submitted||!graded(d.evaluer,x))return;
          x.total=d.evaluer.questions.flatMap(q=>q.criteria).reduce((a,c)=>a+x.marks[c.id],0);
          x.submitted=Date.now();s.exams.push(structuredClone(x));break;
        case 'again':s.exam=blank().exam;break;
      }
      save(n);
      const y=scrollY;
      render();
      if(part==='memoriser'||part==='tester'){
        const target=app.querySelector('.ep-feedback')||app.querySelector('.ep-flip,.ep-quiz h2,.ep-root summary,.ep-root [data-nine=start],.ep-root [data-nine=filter]');
        target?.focus();
      }
      if(['game','summary','retry'].includes(cmd)){
        scrollTo(0,y);
        app.querySelector('[data-nine="'+b.dataset.nine+'"]')?.focus({preventScroll:true});
      }
    });
  }
  return {labels,open,page,bind,key,evidence,chart};
})();
