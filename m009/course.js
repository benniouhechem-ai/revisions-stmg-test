const Course9=(()=>{
  const numberOf=n=>String(n).padStart(2,'0');
  const simulated=n=>[4,5,6].includes(n);
  const labels={home:'Parcours',comprendre:'Comprendre',retenir:'Retenir',memoriser:'Mémoriser',tester:'Tester',immersion:'Immersion',raisonner:'Raisonner',evaluer:'Évaluer',passport:'Passeport'};
  const modules=Object.keys(labels).slice(1,-1);
  const key=n=>'eduvision-course-v1-'+n;
  const html=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const fmt=x=>Number(x).toLocaleString('fr-FR');
  const btn=(id,text,disabled=false)=>`<button class="${part==='passport'?'evp-go':part==='evaluer'?'evas-btn':part==='retenir'?'evc01p-link':''}" data-nine="${id}" ${disabled?'disabled':''}>${text}</button>`;
  const pdf=(n,k)=>`<a class="evas-btn" href="m009/C${numberOf(n)}_${k}.pdf" target="_blank" rel="noopener">${k==='Corrige'?'Corrigé':k} · PDF ↗</a>`;
  const block=(title,body)=>`<section class="m9box ${part==='comprendre'?'evc01p-panel':part==='passport'?'evp-card':part==='evaluer'?'evas-card':''}"><h2>${title}</h2>${body}</section>`;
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
        if(n===2&&!row.contentVersion){
          const old=legacy2();
          Lessons009[2].memoriser.slice(0,6).forEach((card,i)=>{
            if(old.cards?.[i]===true) current.cards[card.id]='seen';
          });
        }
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
  function evidence(n,s){
    if(!s?.contentVersion)return proof(Legacy009[n]||Lessons009[n],s);
    const current=proof(Lessons009[n],s);
    if(s.previous){
      const previous=proof(Legacy009[n],s.previous);
      const prior=Legacy009[n]?.comprendre;
      current.comprendre ||= Lessons009[n].comprendre.every(l=>hasRead(s,l,prior));
      for(const k of modules)current[k]=current[k]||previous[k];
    }
    return current;
  }
  function hasRead(s,l,prior=[]){
    const old=prior.find(v=>v.id===l.id);
    return s.readings?.[l.id]===true||l.jeu?.options[s.games?.[l.id]]!==undefined||
      old?.jeu.options[s.previous?.games?.[l.id]]!==undefined;
  }
  function proof(d,s){
    const drafts=s?.ev424?.reason?.drafts;
    const ids=Array.isArray(d.raisonner)?d.raisonner.map(r=>d.chapter+'-'+r.id):[d.chapter];
    const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
    if(!object(s)||['cards','games','exam','ev424'].some(k=>k in s&&!object(s[k]))||
      ['series','exams'].some(k=>k in s&&!Array.isArray(s[k]))||
      (s.exam&&(!object(s.exam.answers)||!object(s.exam.marks)))) throw Error('Format inconnu');
    return {
      comprendre:d.comprendre.every(l=>hasRead(s,l)),
      retenir:s.summary===true,
      memoriser:d.memoriser.every(c=>['seen','review','known'].includes(s.cards?.[c.id])),
      tester:s.series?.some(r=>r.items.length===10&&new Set(r.items.map(i=>i.index)).size===10&&r.items.every(i=>d.tester[i.index]?.options[i.answer]!==undefined)),
      raisonner:ids.some(id=>drafts?.[id]?.validated&&drafts[id].levels.every(x=>x!=='')),
      evaluer:s.exams?.some(x=>x.submitted&&d.evaluer.questions.every(q=>q.criteria.every(c=>Number.isFinite(x.marks[c.id])&&x.marks[c.id]>=0&&x.marks[c.id]<=c.points))),
      immersion:s.missionDone===true||Workshops.hasBilan(Number(d.chapter.substring(1)))
    };
  }
  function open(n,k){
    if(!Object.hasOwn(Lessons009,n)) return;
    part=!(!simulated(n)&&k==='immersion')&&Object.hasOwn(labels,k)?k:'home';
    if(part!=='passport') EV51Route.record9(n,part);
    STMG.navigate('workshop',n);
  }
  function chart(v){
    const max=Math.max(...v.rows.map(r=>Number(r[1])));
    return `<figure><figcaption>${html(v.title)}</figcaption><table><thead><tr>${v.headers.map(h=>'<th>'+html(h)+'</th>').join('')}</tr></thead><tbody>${v.rows.map(r=>'<tr>'+r.map((x,j)=>`<td>${typeof x==='number'?fmt(x):html(x)}${j===1&&v.kind==='bar'?`<meter min="0" max="${max}" value="${x}"></meter>`:''}</td>`).join('')+'</tr>').join('')}</tbody></table><small>${html(v.note)}</small></figure>`;
  }
  function legacy2(){
    try{return JSON.parse(localStorage.getItem(KEY))?.['eco-2']||{};}
    catch{return {};}
  }
  function archive2(){
    const old=legacy2(),ch=chapterById('eco-2');
    const series=(key,label)=>{
      const rows=ch[key].map(([prompt,options,answer],i)=>{
        const value=old[key]?.[i];
        return Number.isInteger(value)&&options[value]!==undefined?
          '<p>'+html(prompt)+' · '+html(options[value])+(value===answer?' ✓':' · Réponse attendue : '+html(options[answer]))+'</p>':'';
      });
      return '<h3>'+label+'</h3>'+ (rows.join('')||'<p>Aucune réponse.</p>');
    };
    return '<details><summary>Ancien parcours · résultats conservés séparément</summary>'+
      series('qcm','QCM')+series('vf','Vrai ou faux')+
      '<button data-nine="plume">Revoir le dossier Atelier Plume sur 10</button></details>';
  }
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
    const progress=p.status==='unknown'?'Progression indisponible':`${p.done} / ${p.total} activités · ${fmt(p.percent)} % ${p.award?' · '+p.award.item:''}`;
    const ui=EVChapterLayout;
    const read=d.comprendre.filter(l=>hasRead(s,l,Legacy009[n]?.comprendre)).length;
    if(!pass)return ui.landing({
      number:numberOf(n),title:html(d.title),intro:Neo10[n].home.introduction,
      start:ui.btn(read?'Reprendre le cours':'Commencer le chapitre','comprendre',null,'e5-button e5-primary'),
      bac:!Lecteur14.titres[n]?'':`<button data-bd14>Découvrir en BD · ${Lecteur14.titres[n]}</button>`,
      meter:read+' / '+d.comprendre.length+' ensembles lus · sur cet appareil',
      photo:Atlas9[n].photo,alt:Neo10[n].home.heroAlt||'',simulation:Neo10[n].home.simulation?.title,
      invitation:'Choisis une mission, observe les effets de tes décisions et ajuste tes choix.',
      goal:d.retenir.title,goals:Neo10[n].home.cap.map(c=>c.text),
      notes:['Étudier les notions du chapitre','Relier les notions clés',`Réviser avec ${d.memoriser.length} cartes`,...ui.captions.slice(3)],
      extra:'<button class="e5-button" data-st="space">Mon espace</button>'
    })+`<details><summary>Repères et sources</summary>${d.prerequis.map(x=>'<p>'+html(x)+'</p>').join('')}
      ${d.sources.map(x=>'<p>'+html(x.title)+' · '+html(x.scope)+' '+( /^https?:/.test(x.url)?`<a href="${html(x.url)}" target="_blank" rel="noopener">Consulter la source ↗</a>`:html(x.url))+'</p>').join('')}</details>`;
    const counts={
      comprendre:[read,d.comprendre.length],
      memoriser:[Object.keys(s.cards).length,d.memoriser.length],
      tester:[s.run?.items.filter(t=>t.answer!=null).length||0,10],
      evaluer:[d.evaluer.questions.filter(q=>s.exam.answers[q.id]?.trim()).length,4]
    };
    const metadata={
      comprendre:['ensembles lus','Lecture explicite'],retenir:['fiche de synthèse lue','Une synthèse schématique'],
      memoriser:['cartes vues','Consultation des cartes'],tester:['réponses traitées','Quiz autocorrigé'],
      raisonner:['production comparée','Sans note automatique'],immersion:['simulation réalisée',d.concept],
      evaluer:['questions renseignées','Points autoattribués']
    };
    const list='<div class="evp-cards">'+['comprendre','retenir','memoriser','tester','raisonner','immersion','evaluer'].filter(k=>simulated(n)||k!=='immersion').map((k,i)=>{
      const done=p.completed?.includes(k),[v,max]=counts[k]||[0,1];
      return ui.passportCard(k==='immersion'?'simulation':k,i,k==='immersion'?'Simuler':labels[k],
        done?max:v,max,(done?max:v)+' / '+max+' '+metadata[k][0],metadata[k][1],done,v>0);
    }).join('')+'</div>';
    const last=s.exams.at(-1),quiz=s.series.at(-1);
    const declared=s.declarations||{};
    const priorities=[];
    const rows=(entries,kind)=>entries.map(t=>{
      const notion=kind==='notion',field=notion?'notionIds':'capaciteIds';
      const attempts=quiz?.items.filter(v=>d.tester[v.index][field]?.includes(t.id))||[];
      const criteria=d.evaluer.questions.flatMap(q=>q.criteria.filter(v=>v[field]?.includes(t.id)));
      const points=(value,max,source)=>({value,max,source,level:EVIndicators.classify(value,max)});
      const observed=attempts.length?points(attempts.filter(v=>v.answer===d.tester[v.index].answerIndex).length,attempts.length,'Dernier quiz'):null;
      const assessed=last&&criteria.length?points(criteria.reduce((v,c)=>v+last.marks[c.id],0),criteria.reduce((v,c)=>v+c.points,0),'Devoir'):null;
      const level=['yes','doing','review'][declared[t.id]]||'none';
      const target=notion?d.passport.remediation.find(r=>r.notionId===t.id):d.passport.capaciteRemediation.find(r=>r.capaciteId===t.id);
      const lessonIndex=d.comprendre.findIndex(l=>l.id===target?.activityId);
      const dest=target?.module==='Raisonner'?'raisonner':lessonIndex>=0?'lesson:'+lessonIndex:'comprendre';
      const title=t.term||t.text;
      const linked=d.memoriser.filter(c=>c.notionIds.includes(t.id));
      const count=status=>linked.filter(c=>s.cards[c.id]===status).length;
      const detail=notion?`<p>${html(t.definition)}</p>${linked.length?`<p>${count('known')}/${linked.length} cartes maîtrisées · ${count('review')} à revoir</p>`:''}`:
        criteria.map(c=>`<p>${html(c.text)} ${last?fmt(last.marks[c.id])+'/'+c.points:''}</p>`).join('');
      if([level,observed?.level,assessed?.level].some(v=>v==='review'||v==='doing'))priorities.push(btn(dest,html(title)));
      return ui.passportItem({id:t.id,observed,assessed,declared:level,bySource:observed?[observed]:[]},
        title,declared,btn(dest,dest==='raisonner'?'Revoir dans Raisonner':'Réviser dans Comprendre'),detail);
    }).join('');
    const groups=ui.passportGroup('notion','Mes connaissances',rows(d.notions,'notion'))+
      ui.passportGroup('capacite','Mes capacités',rows(d.capacites,'capacite'));
    return ui.passportHeader(numberOf(n),d.title,last?.total)+`<section class="evp-card" data-passport9>
      ${n===2?archive2():''}
      <h2>Mon parcours dans le chapitre</h2>${list}
      <details class="evp-history"><summary>Historique des résultats</summary>
      ${d.comprendre.filter(l=>s.games[l.id]!=null).map(l=>`<details><summary>Version précédente · ${html(l.title)}</summary><p>${html(l.jeu.prompt)}</p><p>Ma réponse · ${html(l.jeu.options[s.games[l.id]])}</p></details>`).join('')}
      ${s.series.map((r,i)=>`<p>Quiz ${i+1} · ${r.score}/10 au premier passage</p>`).join('')}
      ${s.exams.map((x,i)=>`<details><summary>Devoir ${i+1} · ${fmt(x.total)}/20 en autoévaluation</summary>${rubric(d,x,true)}</details>`).join('')}
      ${!s.series.length&&!s.exams.length?'Aucun bilan enregistré.':''}${history(n,s)}</details></section>
      ${ui.passportLegend()}<div class="evp-grid">${groups}</div>
      <div class="evp-grid"><section class="evp-card evp-review"><h2>Mes priorités de révision</h2>
      ${priorities.join('')||'Pas encore de difficulté repérée.'}</section>
      <section class="evp-card evp-bilan"><h2>Mon bilan</h2><div class="evp-bilan-grid"><p>${progress}</p>
      ${p.status==='unknown'?'':ui.passportGauge(Math.round(p.percent))}</div>
      <p>Les activités réalisées comptent à parts égales. Les notes ne déterminent pas le gain.</p>
      ${btn('memoriser','Cartes à revoir · '+Object.values(s.cards).filter(x=>x==='review').length)}
      <button data-st="space" class="e5-button">Mon espace</button></section></div>
      <details class="evp-card evp-extra"><summary>Réviser une notion</summary>
      ${d.passport.remediation.map(r=>btn('lesson:'+d.comprendre.findIndex(l=>l.id===r.activityId),html(d.notions.find(x=>x.id===r.notionId)?.term))).join('')}</details></section>`;
  }
  function contenu14(source,art){
    const t=document.createElement('template');
    t.innerHTML=source;
    t.content.querySelectorAll('img').forEach(img=>img.src='m011/'+img.getAttribute('src'));
    t.content.querySelectorAll('p').forEach(p=>{
      if(p.textContent.includes('=')) p.classList.add('formula17');
      else if(/^Exemple/.test(p.textContent)) p.classList.add('example17');
    });
    if(art){
      const lead=document.createElement('div');
      lead.className='lead17';
      lead.innerHTML=`<div class="atlas9">${art}</div>`;
      const first=t.content.querySelector('p');
      first.replaceWith(lead);
      lead.prepend(first);
    }
    t.content.querySelectorAll('table').forEach(table=>{
      const wrap=document.createElement('div');
      wrap.className='scroll11';
      if(table.rows[0].cells.length>3){
        wrap.classList.add('large14');
        wrap.tabIndex=0;
        wrap.textContent='Faites défiler le tableau horizontalement pour lire toutes les colonnes.';
      }
      table.replaceWith(wrap);
      wrap.append(table);
    });
    return t.innerHTML;
  }
  function lesson(host,n,d,s){
    const {mount}=EVC01Prod002;
    const units=Neo11[n];
    const course={number:numberOf(n),title:html(d.title),question:html(d.question),
      intro:units.map(l=>[l.id,html(l.label),html(l.objective),html(l.title)]),
      views:Object.fromEntries(units.map((l,i)=>[l.id,()=>{
        const v=l.video;
        const video=v?`<aside><h3>Vidéo facultative · ${html(v.source)}</h3>
          <a href="${html(v.url)}" target="_blank" rel="noopener">${html(v.titre)} ↗
          <img width="150" src="m011/${v.qrPng}" alt="QR code de la vidéo"></a>
          <p>${html(v.usage)}</p><small>${html(v.connexion)}</small></aside>`:'';
        const sources=l.sources?`<details><summary>Sources du chapitre</summary>${l.sources.replaceAll('<a ', '<a target="_blank" rel="noopener" ')}</details>`:'';
        const art=(n===4&&i===2)||(n===5&&i===3)?'':Atlas9[n].lessons[i];
        return `<article class="manual11"><a href="m014/cours/C${numberOf(n)}-cours.pdf" download>Télécharger le cours (PDF)</a>${contenu14(l.html,art)}${video}${sources}</article>`;
      }]))};
    mount(host,{course,initial:units[s.lesson||0]?.id,
      completed:units.filter(l=>hasRead(s,d.comprendre.find(u=>u.id===l.id),Legacy009[n]?.comprendre)).map(l=>l.id),
      onVisit:({section})=>{s.lesson=units.findIndex(l=>l.id===section);save(n);},
      onComplete:({section})=>{(s.readings??={})[section]=true;save(n);},
      onNavigate:k=>open(n,k)});
  }
  function practice(n,d,s,kind){
    const cards=kind==='memoriser';
    const head=EVPractice.practiceHeader({practiceConfig:{chapitre:numberOf(n)}},cards,labels[kind],d.title,cards?'Cartes recto-verso':'Quiz · QCM');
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
  function credits(d,q){
    const detail=Credits16[d.chapter]?.[q.id];
    // Les anciens devoirs conservent leur propre barème.
    if(!detail||d!==Lessons009[Number(d.chapter.slice(1))])return '';
    return `<details class="credits16">
      <summary>Crédits partiels et conseils · ${html(q.id)}</summary>
      ${detail.criteria.map((c,i)=>`<h4>${html(q.criteria[i].text)} · ${fmt(c.points)} pt</h4>
        ${c.compactCredit?`<p>${html(c.compactCredit)}</p>`:''}
        <ul>${c.partial.map(item=>`<li><strong>${fmt(item.points)} pt</strong> · ${html(item.label)}</li>`).join('')}</ul>`).join('')}
      <h4>Conseil</h4><p>${html(detail.advice)}</p>
      ${detail.acceptance?`<h4>Réponses recevables</h4><p>${html(detail.acceptance)}</p>
      <h4>Traitement des erreurs</h4><p>${html(detail.carryForward)}</p>`: ''}
    </details>`;
  }
  function rubric(d,x,readonly,solution=false){
    const current=d===Lessons009[Number(d.chapter.slice(1))];
    const glossary=current?(d.evaluer.glossary||[]):[];
    return glossary.map(t=>'<p>'+html(t)+'</p>').join('')+d.evaluer.questions.map(q=>`<h3>${q.id} · ${q.points} points</h3>${current?Object.entries(Credits16[d.chapter][q.id].glossary||{}).map(([k,v])=>'<p>'+html(k+' · '+v)+'</p>').join(''):''}<p>${html(q.prompt)}</p>
      <p>Ma réponse · ${html(x.answers[q.id])}</p><p>Corrigé · ${html(q.answer)}</p>`+
      (solution?[]:q.criteria).map(c=>{
        const values=Array.from({length:1+4*c.points},(_,i)=>i/4);
        return `<label>${html(c.text)} ${readonly?fmt(x.marks[c.id]):`<select data-mark="${c.id}"><option value="">Choisir</option>${values.map(v=>`<option value="${v}" ${v===x.marks[c.id]?'selected':''}>${fmt(v)}</option>`).join('')}</select>`} / ${fmt(c.points)}</label>`;
      }).join('')+credits(d,q)).join('');
  }
  function exam(n,d,s){
    const x=s.exam,e=d.evaluer;
    const phase=!x.correcting?'devoir':x.solution?'correction':x.submitted?'bilan':'auto';
    const body=()=>{
      if(x.solution&&x.correcting) return block('Ma correction',pdf(n,'Corrige')+rubric(d,x,true,true)+btn('grade','Passer à l’autoévaluation'));
      if(x.submitted&&x.correcting) return block('Mon autoévaluation · '+fmt(x.total)+'/20',pdf(n,'Corrige')+rubric(d,x,true)+btn('again','Nouveau devoir · conserver le bilan'));
      if(x.correcting) return block('Comparer et s’autoévaluer',pdf(n,'Corrige')+rubric(d,x,false)+btn('submit','Enregistrer mon bilan',!graded(e,x)));
      const separateQuestions=[5,6,10].includes(n);
      const pack={...Neo10[n].evaluer,tag:'Devoir de chapitre · Économie',photo:Atlas9[n].photoExam,alt:e.title,
        originNote:'Les sources sont précisées dans les documents.', items:Neo10[n].evaluer.items.map(q=>({...q,title:'Documents · '+q.group,group:separateQuestions?q.group:q.group.split(',').pop().trim()})),separateQuestions};
      const intro=EVAssessment.assessmentIntro(pack,e.total,'<p class="evas-duration-note">'+html(pack.durationNote)+'</p>','m009/C'+numberOf(n)+'_Sujet.webp',{},
        EVAssessment.assessmentActions('sujet',{sujet:'m009/C'+numberOf(n)+'_Sujet.pdf'},!!x.started,false)+
        '<button class="evas-btn primary" data-nine="correct">Consulter le corrigé</button>');
      return intro+(x.started?EVAssessment.assessmentSheet(pack,'sujet',{sujet:'m009/C'+numberOf(n)+'_Sujet.pdf'},'')+
          block('Ma copie','<p>Réponses facultatives. Tu peux aussi travailler sur papier.</p>'+
          e.questions.map(q=>`<label>${q.id} · ${q.points} points · ${q.docIds.join(', ')}<br>${html(q.prompt)}<textarea data-copy="${q.id}" rows="5" ${x.submitted?'readonly':''}>${html(x.answers[q.id])}</textarea></label>`).join('')+btn('correct','Passer à la correction')):'');
    };
    return EVAssessment.assessmentShell({chapterNumber:numberOf(n),chapterTitle:d.title},{phase},body()+history(n,s));
  }
  const graded=(e,x)=>e.questions.every(q=>q.criteria.every(c=>Number.isFinite(x.marks[c.id])&&x.marks[c.id]>=0&&x.marks[c.id]<=c.points));
  function reason(root,n,d,s){
    const choices=Array.isArray(d.raisonner)?d.raisonner:null;
    const r=choices?choices[s.reasonIndex||0]:d.raisonner;
    if(choices){
      root.innerHTML=choices.map((item,i)=>btn('aei:'+i,html(item.title),item===r)).join('')+'<div data-aei></div>';
      if(n===2)root.querySelector('[data-aei]').insertAdjacentHTML('beforebegin',
        '<div class="art9"><img src="m018/C02-Raisonner-'+(s.reasonIndex?'Maya':'Leo')+'.webp" alt=""></div>');
      root=root.querySelector('[data-aei]');
    }
    EVReason.mount(root,{state:s,save:()=>save(n),open:null,data:{attemptFirst:true,trace,chapterLabel:d.title,atelierAEI:{
      id:choices?d.chapter+'-'+r.id:d.chapter,title:r.title||'Argumentation AEI',problem:r.problem,context:[r.context],
      renderChart:chart,documents:r.documents.map(x=>({...x,source:d.sources.find(v=>v.id===x.sourceId)?.title||x.sourceId})),
      hints:Object.values(r.aei),models:Object.values(r.model),
      // C05 and C06 have two illustration criteria. Editorial notes are not learner prompts.
      criteria:choices?r.criteria:[r.criteria[0],r.criteria[1],r.criteria.slice(2,n===4?3:4).join(' ')]
    }}});
  }
  function page(n){
    const d=Lessons009[n],s=load(n);
    const screens={home:()=>dashboard(n,d,s,false),passport:()=>dashboard(n,d,s,true),
      comprendre:()=>'<div data-course10></div>',
      retenir:()=>'<div data-mind></div>'+([7,8].includes(n)&&Array.isArray(d.retenir.sections)?'<details><summary>Lire la synthèse en texte</summary>'+d.retenir.sections.map(t=>'<section><h3>'+html(t.title||t.heading||'Repère')+'</h3><p>'+html(t.text||t.content||'')+'</p></section>').join('')+'</details>':'')+btn('summary',s.summary?'✓ Fiche lue':'Marquer comme lu',s.summary),
      memoriser:()=>practice(n,d,s,'memoriser'),tester:()=>practice(n,d,s,'tester'),immersion:()=>Workshops.page(n),
      raisonner:()=>'<div data-reason9></div>',evaluer:()=>exam(n,d,s)};
    const local=['immersion','raisonner','tester','memoriser'].includes(part);
    const inner=`<div data-chapter-body class="${local?'course9 tone'+n+(part==='immersion'?'':' restored9'):''}">
      <p role="status" data-save9>${s.broken?'Sauvegarde illisible, données conservées.':''}</p>
      ${part==='immersion'?'<header><h1>'+html(d.concept)+'</h1></header>':''}
      ${screens[part]()}</div>`;
    return EVChapterLayout.shell(numberOf(n),d.title,part==='immersion'?'simulation':part,inner,true,simulated(n)).replace(' · CODEX-010','');
  }
  function bind(root,n){
    const host=root.querySelector('[data-chapter-body]'),d=Lessons009[n],s=load(n),x=s.exam;
    root.querySelectorAll('[data-e5]').forEach(b=>b.onclick=()=>{
      const k=b.dataset.e5;
      if(k==='site-home')return STMG.navigate('home');
      if(k==='site-program')return STMG.navigate('chapters',n===2?'bases':n>=10?'marches':n>=8?'financement':'revenus');
      open(n,k==='simulation'?'immersion':k);
    });
    Lecteur14.bind(host,n);
    if(part==='comprendre')lesson(host.querySelector('[data-course10]'),n,d,s);
    host.querySelectorAll('[data-e5-self]').forEach(field=>field.onchange=()=>{
      const key=field.dataset.e5Self;
      (s.declarations??={})[key]=field.value;
      save(n);render();
      const next=app.querySelector('[data-e5-self="'+CSS.escape(key)+'"]');
      next.closest('details').open=true;next.focus();
    });
    host.querySelectorAll('[data-doc-jump]').forEach(b=>b.onclick=()=>{
      [...host.querySelectorAll('[data-dossier]')].find(x=>x.dataset.dossier===b.dataset.docJump)?.querySelector('h4')?.focus();
    });
    if(part==='immersion') Workshops.bind(host,n,()=>{s.missionDone=true;save(n);});
    if(part==='raisonner') reason(host.querySelector('[data-reason9]'),n,d,s);
    if(n===2)host.querySelectorAll('[data-dossier]').forEach(doc=>{
      doc.querySelector('h4').insertAdjacentHTML('afterend',
        '<div class="art9"><img loading="lazy" src="m018/C02-Evaluer-'+doc.dataset.dossier+'.webp" alt=""></div>');
    });
    const read=host.querySelector('[data-do=read]');
    if(read){
      read.dataset.nine='read';
      host.querySelector('[data-do=print]').onclick=()=>window.open('m009/C'+numberOf(n)+'_Sujet.pdf','_blank','noopener');
    }
    host.querySelectorAll('[data-copy]').forEach(t=>t.oninput=()=>{x.answers[t.dataset.copy]=t.value;save(n);});
    host.querySelectorAll('[data-mark]').forEach(t=>t.onchange=()=>{
      if(t.value==='') delete x.marks[t.dataset.mark]; else x.marks[t.dataset.mark]=Number(t.value);
      save(n);host.querySelector('[data-nine=submit]').disabled=!graded(d.evaluer,x);
    });
    host.querySelectorAll('.evas-step').forEach(b=>{
      const step=b.dataset.step;
      b.onclick=()=>{
        if(step==='devoir'){x.correcting=false;x.solution=false;}
        else {x.correcting=true;x.solution=step==='correction';}
        save(n);render();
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
          a.download='C'+numberOf(n)+'-archives.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return;
        }
        case 'plume':return EV51Route.resume({chapter:2,view:'case'});
        case 'aei':s.reasonIndex=j;break;
        case 'restart':s.position=0;s.flipped=false;s.reviewOnly=false;break;
        case 'lesson':s.lesson=j<0?0:j;save(n);return open(n,'comprendre');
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
        case 'read':x.started=!x.started;break;
        case 'correct':x.correcting=true;x.solution=true;break;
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
      if(cmd==='read')app.querySelector(x.started?'.evas-sheet h3':'[data-do=read]')?.focus();
      if(part==='memoriser'||part==='tester'){
        const target=app.querySelector('.ep-feedback')||app.querySelector('.ep-flip,.ep-quiz h2,.ep-root summary,.ep-root [data-nine=start],.ep-root [data-nine=filter]');
        target?.focus();
      }
      if(['summary','retry'].includes(cmd)){
        scrollTo(0,y);
        app.querySelector('[data-nine="'+b.dataset.nine+'"]')?.focus({preventScroll:true});
      }
    });
  }
  return {labels,open,page,bind,key,evidence,chart};
})();
