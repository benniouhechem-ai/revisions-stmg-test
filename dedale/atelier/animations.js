/* 4 · Animations. Elles lisent le moteur (flow) et ne calculent aucun résultat. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const DUREE=30000;
  // Déplacements et apparitions des salariés entre deux affichages.
  function positions(root){
    return new Map(Array.from(root.querySelectorAll('[data-worker]'),e=>[e.dataset.worker,{box:e.getBoundingClientRect(),post:e.closest('[data-poste]')?.dataset.poste}]));
  }
  function deplacer(root,avant,calme){
    if(calme||!avant.size) return;
    root.querySelectorAll('[data-worker]').forEach(e=>{
      const old=avant.get(e.dataset.worker), a=old?.box, b=e.getBoundingClientRect();
      if(!a) e.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:350});
      else if(old.post!==e.closest('[data-poste]')?.dataset.poste&&Math.abs(a.x-b.x)+Math.abs(a.y-b.y)>2) e.animate([{transform:'translate('+(a.x-b.x)+'px,'+(a.y-b.y)+'px)'},{transform:'none'}],{duration:450,easing:'ease-in-out'});
    });
  }
  // Déroule la journée : 30 s en continu, ou par heures sans mouvement en mode réduit.
  function cycle({reduit,vivant,image,fin}){
    let t=0, last=null, frame=0, timer=0, pause=false, clos=false, dessin=-1;
    const stop=()=>{clos=true;cancelAnimationFrame(frame);clearInterval(timer);};
    const terminer=()=>{if(clos) return;stop();image(1);fin();};
    if(reduit){
      let h=0;image(0);
      timer=setInterval(()=>{if(!vivant()) return stop();if(pause) return;h++;if(h>=8) return terminer();image(h/8);},600);
    }else{
      const tick=now=>{
        if(!vivant()) return stop();
        if(last!=null&&!pause) t=Math.min(1,t+Math.min(250,now-last)/DUREE);
        last=now;
        if(t===1) return terminer();
        if(!pause&&now-dessin>160){dessin=now;image(t);}
        frame=requestAnimationFrame(tick);
      };
      image(0);frame=requestAnimationFrame(tick);
    }
    return {pause(v){pause=v;},terminer,stop};
  }
  DZ.animations={DUREE,positions,deplacer,cycle};
})(typeof window!=='undefined'?window:globalThis);
