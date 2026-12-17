/* ÉduVision — quatre états d'indice, sans fusion de sources ni effet sur les notes. */
(() => {
 'use strict';
 const classify=(value,max)=>{
   if(!Number.isFinite(value)||!Number.isFinite(max)||max<=0||value<0||value>max)return 'none';
   return value*5>=max*4?'yes':value*2>=max?'doing':'review';
 };
 const labels={
   observed:{yes:'Seuil de 80 % atteint',doing:'À consolider',review:'À retravailler en priorité',none:'Non renseigné'},
   scored:{yes:'Bien maîtrisé selon mon autoévaluation',doing:'À consolider',review:'À retravailler en priorité',none:'Non évaluée'},
   declared:{yes:'Maîtrise déclarée',doing:'À consolider (déclaré)',review:'À retravailler (déclaré)',none:'Non renseigné'}
 };
 const declaration=state=>({'0':'yes','1':'doing','2':'review'})[state]||'none';
 // Mapping of independently assessed criteria. Keys and criterion indices are version-stable.
 // Next chapters can provide this map in pdfAssessment.passportCriteria.
 const grandRive={
  'GR425-Q01':[['C-AGT'],['C-AGT']],
  'GR425-Q02':[['C-FLX'],['N-FLX','C-FLX']],
  'GR425-Q03':[['C-SPE'],['C-SPE']],
  'GR425-Q04':[['N-SPE','C-SPE'],['N-TRO']],
  'GR425-Q05':Array.from({length:4},()=>['N-CIR','C-CIR']),
  'GR425-Q06':[['N-MON','C-MON'],['N-MON','C-MON']],
  'GR425-Q07':[['N-MON','C-MON'],[],[],[]],
  'GR425-Q08':[['C-JUS'],['C-JUS'],['C-JUS']]
 };
 function forAssessment(pack,items){
  const mapping=pack?.passportCriteria||(pack?.id==='GR425'?grandRive:{});
  const all=items.map(q=>{
   const linked=mapping[q.id]||[];
   const codes=[...new Set(linked.flat())];
   const pointers=(q.criteria||[]).flatMap((c,i)=>(linked[i]||[]).map(id=>({id,max:c.max,value:c.value})));
   return {...q,level:classify(q.value,q.max),codes,pointers};
  });
  return all;
 }
 function aggregate(criteria){
  if(!criteria.length||criteria.some(x=>x.value===null||!Number.isFinite(x.value)))return null;
  const max=criteria.reduce((n,x)=>n+x.max,0), value=criteria.reduce((n,x)=>n+x.value,0);
  return max>0?{max,value,level:classify(value,max)}:null;
 }
 function passport({data,state,attempt,items=[],declared={},assessment}){
  const activities=data?.eleve?.activites||[], available=new Map();
  for(const a of activities)for(const x of [a,...(a.questions||[])])available.set(x.id,{a,x});
  const quizAnswers=attempt?.answers||{}, qids=new Set(attempt?.ids||[]);
  const declarations=data?.passeport?.rubriques?.[2]?.items||{};
  return Object.entries(declarations).map(([id,item])=>{
   const proof=new Set((item.preuves_items||[]).filter(x=>x.mode==='auto').map(x=>x.id));
   const observed=[];
   for(const qid of qids){
    const q=available.get(qid)?.x;
    if(!q||typeof quizAnswers[qid]?.ok!=='boolean')continue;
    if(proof.has(qid)||q.notions?.includes(id)||q.capacites?.includes(id))
      observed.push({value:+quizAnswers[qid].ok,max:1,source:'Dernier quiz'});
   }
   for(const aid of proof){
    const a=available.get(aid)?.a;
    if(!a||qids.has(aid)||a.module===8)continue; // a historical hybrid is not recent mastery evidence
    const source=a.module===4?'Anciennes séries':a.module===1?'Diagnostic':'Activités autocorrigées';
    if(typeof state?.[aid]?.ok==='boolean')observed.push({value:+state[aid].ok,max:1,source});
   }
   // Do not let older results outvote the newest result; keep them separately visible in details.
   const bySource=Object.entries(Object.groupBy
      ? Object.groupBy(observed,x=>x.source)
      : observed.reduce((b,x)=>{(b[x.source]??=[]).push(x);return b;},{}))
      .map(([source,points])=>({...aggregate(points),source}));
   const objective=bySource.find(x=>x.source==='Dernier quiz')||bySource.find(x=>x.source==='Activités autocorrigées')||bySource.find(x=>x.source==='Diagnostic')||bySource[0]||null;
   const referenced=assessment?.complete?items.filter(q=>q.pointers?.some(x=>x.id===id)):[];
   const assessed=aggregate(referenced.flatMap(q=>q.pointers.filter(c=>c.id===id)));
   return {id,item,observed:objective,bySource,assessed,referenced,declared:declaration(declared[id])};
  });
 }
 window.EVIndicators=Object.freeze({classify,labels,aggregate,forAssessment,passport});
})();
