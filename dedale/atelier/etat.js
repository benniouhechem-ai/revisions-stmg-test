/* 2 · État du jeu et actions. La persistance est fournie par l'hôte (load / save). */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const M=DZ.moteur;
  function valid(c){
    return c&&Array.isArray(c.workers)&&c.workers.length<=M.R.maxWorkers&&c.workers.every(w=>w&&Number.isInteger(w.id)&&M.POSTS.includes(w.post)&&[null,'assemblage','finition'].includes(w.skill))&&
      c.machines&&Object.keys(M.MACHINES).every(k=>c.machines[k])&&Number.isInteger(c.panels)&&c.panels>=0&&c.panels<=M.R.maxPanels;
  }
  function create(saved,persist){
    const data=saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};
    const s={
      config:valid(data.config)?data.config:M.initial(),
      attempts:Array.isArray(data.attempts)?data.attempts.filter(a=>a&&valid(a.config)):[],
      tutorialDone:data.tutorialDone===true,
      reduced:data.reduced===true
    };
    const keep=()=>persist({config:s.config,attempts:s.attempts,tutorialDone:s.tutorialDone,reduced:s.reduced});
    const c=()=>s.config;
    const find=id=>c().workers.find(w=>w.id===id);
    const release=id=>{for(const m of Object.values(c().machines)) if(m.op===id) m.op=null;};
    const actions={
      add(post){
        if(c().workers.length>=M.R.maxWorkers) return false;
        const id=1+c().workers.reduce((a,w)=>Math.max(a,w.id),0);
        c().workers.push({id,post,skill:null});return id;
      },
      remove(id){release(id);c().workers=c().workers.filter(w=>w.id!==id);return true;},
      move(id,post){
        const w=find(id);
        if(!w||w.post===post||!M.POSTS.includes(post)) return false;
        release(id);w.post=post;return true;
      },
      train(id){
        const w=find(id);
        if(!w||!M.TRAINED[w.post]) return false;
        w.skill=w.post;return true;
      },
      untrain(id){const w=find(id);if(w) w.skill=null;return !!w;},
      buy(key){c().machines[key]={bought:true,op:null};return true;},
      sell(key){c().machines[key]={bought:false,op:null};return true;},
      operate(id,key){
        const w=find(id), m=c().machines[key];
        if(!w||!m.bought||w.post!==M.MACHINES[key].poste) return false;
        release(id);m.op=id;return true;
      },
      leave(id){release(id);return true;},
      panels(n){c().panels=Math.max(0,Math.min(M.R.maxPanels,Math.round(+n)||0));return true;},
      reset(){s.config=M.initial();return true;}
    };
    return {
      s,
      do(name,...args){const out=actions[name](...args);if(out!==false) keep();return out;},
      record(){
        s.attempts.push({n:(s.attempts.at(-1)?.n||0)+1,config:JSON.parse(JSON.stringify(c()))});
        if(s.attempts.length>30) s.attempts.shift();
        keep();
      },
      set(k,v){s[k]=v;keep();}
    };
  }
  DZ.etat={create};
  if(typeof module!=='undefined') module.exports=DZ.etat;
})(typeof window!=='undefined'?window:globalThis);
