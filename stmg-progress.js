// Les passeports restent propriétaires des réponses. Le journal ne conserve que des identifiants.
const STMGProgress = (() => {
  const equipment = [null,'Chemise','Pantalon','Chaussures','Ceinture','Veste de costume',
    'Montre','Lunettes','Carnet de notes','Smartphone','Tablette numérique','Mallette professionnelle'];
  const common = ['comprendre','retenir','memoriser','tester','raisonner','evaluer'];
  const modules = {7:common,8:common,1:[...common,'fabrique'],2:['cours','memoriser','tester','dossier'],3:[...common,'circuit']};
  for(const n of [4,5,6]) modules[n]=[...common,'immersion'];
  const key = n => 'stmg-modules-v2-eco-'+n;
  const object = x => x && typeof x==='object' && !Array.isArray(x);
  const choice = (i,len) => Number.isInteger(i) && i>=0 && i<len;
  const all = (values,test) => values.length>0 && values.every(test);

  function evidence(n,s,reads) {
    if(n>=4) return Course9.evidence(n,s);
    const read = id => reads.includes(id);
    if(n===2) {
      const ch=chapterById('eco-2'), row=s[ch.id];
      const series = k => all(ch[k],(q,i)=>choice(row?.[k]?.[i],q[1].length));
      return {cours:read('cours'),dossier:['docs','questions','correction'].every(read),
        memoriser:all(ch.cards,(_,i)=>row?.cards?.[i]===true),tester:series('qcm')&&series('vf')};
    }
    const data=n===1?EV5.adapt():c03, items=data.eleve.activites;
    const practice=s.ev424?.practice, mix=practice?.testerMixed, assessment=s.ev425?.assessment;
    const questions=new Map(items.filter(q=>['qcm','vrai_faux'].includes(q.type)).map(q=>[q.id,q]));
    const quiz = run => Array.isArray(run?.ids) && run.ids.length===10 && new Set(run.ids).size===10 &&
      run.ids.every(id=>{
        const q=questions.get(id);
        return q && choice(run.answers?.[id]?.choice,q.type==='qcm'?q.options.length:2);
      });
    const scenario=data.atelierAEI||EVReason.defaultScenario;
    const result={
      memoriser:all(items.filter(q=>q.type==='flashcard'),q=>practice?.memoriser?.cards?.[q.id]?.seen===true || s[q.id]?.seen===true),
      tester:[mix?.full,...(mix?.history||[])].some(quiz),
      raisonner:s.ev424?.reason?.drafts?.[scenario.id]?.validated===true,
      evaluer:[assessment,...(assessment?.history||[])].some(a=>Boolean(a?.submittedAt))
    };
    if(n===1) {
      const m=s.fabriquePost532?.missions, done=s.cours53Consulte;
      result.comprendre=['besoins','agents','arbitrages'].every(k=>done?.[k]===true);
      result.retenir=done?.retenir===true;
      result.fabrique=['sortie','foyer'].some(k=>m?.[k]?.confirmed===true) ||
        all(EVFAB53.data.besoins,q=>m?.besoins?.answers?.[q.id]?.checked===true);
    } else {
      const city=s['@c03-interface-422'];
      result.circuit=city?.circuitDone===true || C03CityBuild.missions.some((mission,i)=>{
        const id='city-build-'+(i+1), record=city?.[id];
        return record?.activityId===id && record.completed===true &&
          record.status==='verified' && record.total===mission.flows.length;
      });
      result.comprendre=Array.from({length:7},(_,i)=>'lesson'+i).every(read);
      result.retenir=['echanges','circuit','monnaie'].every(read);
    }
    return result;
  }

  const eligible = (done,total) => total>0 && done*5>=total*4;

  function aggregate(rows) {
    if(rows.some(r=>r.status==='unknown')) return {status:'unknown'};
    const active=[...new Map(rows.filter(r=>r.status==='available').map(r=>[r.n,r])).values()];
    if(!active.length) return {status:'future'};
    const sum=k=>active.reduce((a,r)=>a+r[k],0);
    return {status:'available',count:active.length,done:sum('done'),total:sum('total'),
      percent:sum('percent')/active.length};
  }

  // Un même journal sert aux acquis anciens et aux nouvelles activités.
  function sync(n,activity=false,reading=null) {
    if(!Object.hasOwn(modules,n)) return {status:'future'};
    try {
      const s=JSON.parse(localStorage.getItem(n>=4?Course9.key(n):[null,EV5.key,KEY,C3key][n])??'{}');
      const raw=localStorage.getItem(key(n));
      const log=raw===null?{reads:[],done:[],historical:[]}:JSON.parse(raw);
      if(!object(s)||!object(log)||![log.reads,log.done,log.historical].every(Array.isArray))
        throw Error('Format inconnu');
      if(reading && !log.reads.includes(reading)) log.reads.push(reading);
      const practice=s.ev424?.practice;
      if([s.ev424,practice,practice?.memoriser?.cards,practice?.testerMixed,s.ev425,s.fabriquePost532,
          n===2?s['eco-2']:undefined].some(x=>x!==undefined && !object(x))) throw Error('Données illisibles');
      const proof=evidence(n,s,log.reads), total=modules[n].length;
      const completed=modules[n].filter(k=>log.done.includes(k)||proof[k]);
      const done=completed.length;
      if(!activity || raw===null) log.historical.push(...completed.filter(k=>!log.done.includes(k)));
      // Réessayer à chaque lecture en cas d’échec de la sauvegarde, sans
      // remplacer un gain existant ni antidater son attribution.
      if(!log.award && eligible(done,total))
        log.award={item:equipment[n],at:Date.now(),modules:completed.slice()};
      if(log.award) delete log.pending;
      log.done=completed;
      const encoded=JSON.stringify(log);
      if(encoded!==raw) localStorage.setItem(key(n),encoded);
      const review=n>=4?Object.values(s.cards||{}).filter(x=>x==='review').length:Object.values(s.ev424?.practice?.memoriser?.cards||{}).filter(c=>c?.seen===true&&c.status==='review').length;
      return {status:'available',n,done,total,completed,percent:100*done/total,review,award:log.award,reads:log.reads};
    } catch { return {status:'unknown'}; }
  }
  const read=n=>sync(n);
  function confirmReading(root,n,id) {
    const button=document.createElement('button');
    button.type='button';
    button.className='st-read';
    const update=row=>{
      button.disabled=!!row.reads?.includes(id);
      button.textContent=button.disabled?'✓ Consultation confirmée':row.status==='unknown'?
        'Enregistrement indisponible · Réessayer':'J’ai terminé cette lecture';
    };
    update(read(n));
    button.onclick=()=>update(sync(n,true,id));
    root.append(button);
  }
  [1,2,3,4,5,6,7,8].forEach(read);
  return Object.freeze({version:2,read,eligible,aggregate,confirmReading,record:n=>sync(n,true)});
})();
