// node dedale/tests/moteur.js : cas de référence, cas d'échec et balayage des configurations.
const assert=require('assert');
const M=require('../atelier/moteur.js');
function build(d,a,f,{scie,station,ponceuse,formes=[0,0],panels=40,sansOp=false}={}){
  let id=0;
  const workers=[['decoupe',d],['assemblage',a],['finition',f]].flatMap(([post,n],i)=>Array.from({length:n},(_,k)=>({id:++id,post,skill:i&&k<formes[i-1]?post:null})));
  const m=(on,post)=>({bought:!!on,op:on&&!sansOp?[...workers].reverse().find(w=>w.post===post)?.id??null:null});
  return {workers,machines:{scie:m(scie,'decoupe'),station:m(station,'assemblage'),ponceuse:m(ponceuse,'finition')},panels};
}
const ref=[['Travail manuel',build(3,3,2),1400,1.88],['Capital',build(1,3,2,{scie:1}),1380,2.5],['Capital et formation',build(1,2,2,{scie:1,formes:[2,0]}),1340,3],['Assemblage mécanisé',build(3,2,2,{station:1}),1480,2.14]];
for(const [nom,c,cout,prod] of ref){
  const r=M.evaluate(c);
  assert.deepStrictEqual([r.cost.total,r.output,r.success,+r.productivity.toFixed(2)],[cout,120,true,+prod.toFixed(2)],nom);
  console.log('OK',nom,r.cost.total,'€',r.output,'pupitres',r.productivity.toFixed(2));
}
let r=M.evaluate(build(3,3,2,{panels:0}));assert(r.output===80&&r.stockLimited&&!r.success);
r=M.evaluate(build(3,3,4,{scie:1,station:1,ponceuse:1,panels:100}));assert(r.cost.total>1800&&!r.launchable&&!r.success);
r=M.evaluate(build(0,3,3));assert(r.output===0&&r.emptyPosts.length&&r.unitCost===null);
r=M.evaluate(build(1,3,2,{scie:1,sansOp:true}));assert(r.cost.machines===300&&r.cap[0]===5&&r.idleMachines[0]==='scie');
r=M.evaluate(build(4,4,3));assert(r.errors.includes('effectif')&&!r.launchable);
assert.deepStrictEqual(M.uselessMachines(build(3,3,2,{ponceuse:1})),['ponceuse']);
r=M.evaluate(build(4,1,1));assert(!r.success&&r.launchable&&r.output===48);
assert(M.capacities(build(2,2,2,{scie:1}))[0]===25,'exemple : un manuel + un opérateur = 25');
console.log('OK cas d’échec');
// Balayage : effectifs, formations, machines avec ou sans opérateur, toutes les commandes de panneaux.
let n=0,gagnants={travail:0,capital:0,formation:0},min=1e9;
for(let d=0;d<=10;d++)for(let a=0;d+a<=10;a++)for(let f=0;d+a+f<=10;f++)
for(let ta=0;ta<=a;ta++)for(let tf=0;tf<=f;tf++)for(let k=0;k<27;k++){
  const etats=[k%3,(k/3|0)%3,(k/9|0)];
  const c=build(d,a,f,{scie:etats[0],station:etats[1],ponceuse:etats[2],formes:[ta,tf],panels:0});
  ['scie','station','ponceuse'].forEach((key,i)=>{if(etats[i]===1)c.machines[key].op=null;});
  const cap=M.capacities(c);
  // Calcul indépendant du moteur, en demi-pupitres.
  const post=(p,base,plus,mach,i)=>{const op=c.machines[mach].op;return c.workers.filter(w=>w.post===p&&w.id!==op).reduce((s,w)=>s+(w.skill?plus:base),0)+(op!=null?[20,12,8][i]:0);};
  assert.deepStrictEqual(cap,[post('decoupe',5,5,'scie',0),post('assemblage',6,8,'station',1),post('finition',7.5,10,'ponceuse',2)]);
  for(let p=0;p<=100;p++){
    c.panels=p;
    const cost=(d+a+f)*160+(etats[0]?300:0)+(etats[1]?240:0)+(etats[2]?200:0)+(ta+tf)*60+p*3;
    const output=Math.min(80+p,Math.floor(8*Math.min(...cap)));
    n++;
    if(p===0||p===40||p===100){const e=M.evaluate(c);assert(e.cost.total===cost&&e.output===output);
      if(e.success){if(!etats.some(x=>x)&&!(ta+tf))gagnants.travail++;if(etats.some(x=>x===2))gagnants.capital++;if(ta+tf)gagnants.formation++;}}
    if(output>=120&&cost<=1800&&cost<min)min=cost;
  }
}
assert(gagnants.travail&&gagnants.capital&&gagnants.formation);
console.log('OK balayage',n,'configurations · réussites',JSON.stringify(gagnants),'· coût gagnant minimal',min,'€');
