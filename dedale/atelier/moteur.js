/* 1 · Moteur économique : fonctions pures, sans DOM ni stockage. Valeurs du mandat DÉDALE-002. */
(function(G){
  const R=Object.freeze({order:120,hours:8,budget:1800,startWorkers:6,maxWorkers:10,stock:80,panelPrice:3,maxPanels:100,wage:160,training:60});
  const POSTS=['decoupe','assemblage','finition'];
  const MANUAL={decoupe:5,assemblage:6,finition:7.5};
  const TRAINED={assemblage:8,finition:10};
  const MACHINES=Object.freeze({
    scie:{nom:'Scie automatique',poste:'decoupe',prix:300,capacite:20,fonction:'Découper les panneaux',limite:'Un seul exemplaire. Sa cadence ne dépend pas de la formation de l’opérateur.'},
    station:{nom:'Station d’assemblage assisté',poste:'assemblage',prix:240,capacite:12,fonction:'Aider à assembler les pupitres',limite:'Un seul exemplaire. Inactive sans opérateur.'},
    ponceuse:{nom:'Ponceuse électrique',poste:'finition',prix:200,capacite:8,fonction:'Poncer pendant la finition',limite:'Un seul exemplaire. La formation n’accélère pas la machine.'}
  });
  const initial=()=>({
    workers:POSTS.flatMap((p,i)=>[1,2].map(n=>({id:i*2+n,post:p,skill:null}))),
    machines:{scie:{bought:false,op:null},station:{bought:false,op:null},ponceuse:{bought:false,op:null}},
    panels:0
  });
  // Un opérateur ne compte que s'il travaille au poste de la machine.
  function operator(c,key){
    const m=c.machines[key];
    return m.bought?c.workers.find(w=>w.id===m.op&&w.post===MACHINES[key].poste)||null:null;
  }
  const rate=(w,post)=>w.skill===post?TRAINED[post]:MANUAL[post];
  function capacities(c){
    return POSTS.map(post=>{
      const key=Object.keys(MACHINES).find(k=>MACHINES[k].poste===post), op=operator(c,key);
      return c.workers.filter(w=>w.post===post&&w!==op).reduce((s,w)=>s+rate(w,post),0)+(op?MACHINES[key].capacite:0);
    });
  }
  function expenses(c){
    const wages=c.workers.length*R.wage;
    const machines=Object.keys(MACHINES).reduce((s,k)=>s+(c.machines[k].bought?MACHINES[k].prix:0),0);
    const training=c.workers.filter(w=>w.skill).length*R.training;
    const panels=c.panels*R.panelPrice;
    return {wages,machines,training,panels,total:wages+machines+training+panels};
  }
  // État du flux après h heures (flux continu, sans temps de transfert).
  function flow(c,h){
    const cap=capacities(c), stock=R.stock+c.panels;
    const cut=Math.min(stock,cap[0]*h), built=Math.min(cut,cap[1]*h), done=Math.min(built,cap[2]*h);
    const n=[cut,built,done].map(x=>Math.floor(x+1e-9));
    return {cap,cut:n[0],built:n[1],done:n[2],stockLeft:stock-n[0],queues:[n[0]-n[1],n[1]-n[2]]};
  }
  function evaluate(c){
    const cap=capacities(c), cost=expenses(c), stock=R.stock+c.panels, end=flow(c,R.hours);
    const staff=c.workers.length, hours=staff*R.hours, output=end.done;
    const errors=[];
    if(!Number.isInteger(c.panels)||c.panels<0||c.panels>R.maxPanels) errors.push('panneaux');
    if(staff>R.maxWorkers) errors.push('effectif');
    if(cost.total>R.budget) errors.push('budget');
    const potential=Math.floor(R.hours*Math.min(...cap)+1e-9);
    return {
      cap,cost,stock,staff,hours,output,potential,end,errors,launchable:!errors.length,
      success:!errors.length&&output>=R.order,
      remaining:R.budget-cost.total,
      productivity:hours?output/hours:null,
      unitCost:output?cost.total/output:null,
      stockLimited:stock<potential,
      limiting:POSTS.filter((p,i)=>cap[i]===Math.min(...cap)),
      emptyPosts:POSTS.filter(p=>!c.workers.some(w=>w.post===p)),
      idleMachines:Object.keys(MACHINES).filter(k=>c.machines[k].bought&&!operator(c,k))
    };
  }
  // Une machine est-elle sans effet sur la production ? Comparaison avec la même équipe sans elle.
  function uselessMachines(c){
    const now=evaluate(c).output;
    return Object.keys(MACHINES).filter(k=>operator(c,k)&&evaluate({...c,machines:{...c.machines,[k]:{bought:false,op:null}}}).output>=now);
  }
  G.DZ=G.DZ||{};
  G.DZ.moteur={R,POSTS,MANUAL,TRAINED,MACHINES,initial,operator,rate,capacities,expenses,flow,evaluate,uselessMachines};
  if(typeof module!=='undefined') module.exports=G.DZ.moteur;
})(typeof window!=='undefined'?window:globalThis);
