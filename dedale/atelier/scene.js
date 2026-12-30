/* 7 · Scène animée : traduit l'état fourni par l'interface. Elle ne calcule aucun résultat économique. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const {ressources:R,moteur:M}=DZ;
  const P=R.PLAN;
  const FOND=n=>'url("'+R.url(n)+'")';
  const el=(cls,parent,tag='div')=>{const e=document.createElement(tag);e.className=cls;parent.appendChild(e);return e;};
  const boite=(e,x,y,w,h,z)=>{e.style.left=(x-w/2)+'px';e.style.top=(y-h)+'px';e.style.width=w+'px';e.style.height=h+'px';e.style.zIndex=Math.round(z??y);};

  function creer(fenetre,{surGlisser,calme,vivant}){
    const plateau=el('dz-plateau',fenetre);
    const image=(n,cls)=>{const i=el(cls,plateau,'img');i.alt='';i.draggable=false;i.src=R.url(n);return i;};
    image('decor-permanent','dz-plein');
    const sol=el('dz-sol',plateau);
    image('premier-plan','dz-plein dz-avant');
    const noms=el('dz-noms',plateau);

    const machines={}, piles={}, ouvriers=new Map(), modeles=new Map();
    // Sept établis au plus : les trois permanents et quatre renforts.
    const etabli=()=>{const e=el('dz-obj dz-etabli',plateau);e.hidden=true;return e;};
    const bancs=Array.from({length:7},etabli);
    for(const [k,d] of Object.entries(P.machines)){
      const corps=el('dz-obj',plateau), anim=el('dz-obj dz-anim',plateau), vide=el('dz-vide',sol), tag=el('dz-tag',noms);
      corps.style.backgroundImage=FOND(d.image+'-corps');anim.style.backgroundImage=FOND(d.image+'-animation');
      corps.dataset.machine=k;boite(corps,d.x,d.y,d.w,d.h);boite(anim,d.x,d.y,d.w,d.h);boite(vide,d.x,d.y,d.w*.75,70,0);
      tag.style.left=d.nom[0]+'px';tag.style.top=d.nom[1]+'px';
      machines[k]={corps,anim,vide,tag,marche:false};
    }
    for(const [k,d] of Object.entries(P.stocks)) piles[k]=d.places.map(([x,y])=>{const e=el('dz-obj',plateau);e.style.backgroundImage=FOND(d.image);boite(e,x,y,160*d.echelle,133.33*d.echelle);e.hidden=true;e.dataset.stock=k;return e;});

    // Camion : arrière, chargement, volet, avant.
    const camion=el('dz-obj dz-camion',plateau);camion.style.cssText='left:'+(P.camion.x-233.33)+'px;top:'+(P.camion.y-400)+'px;width:466.67px;height:400px;z-index:'+P.camion.y+';transform:scale('+P.camion.echelle+')';
    el('dz-couche',camion).style.backgroundImage=FOND('camion-arriere');
    const baie=el('dz-baie',camion);
    const cargaison=Array.from({length:12},(_,i)=>{const e=el('dz-colis',baie);e.style.backgroundImage=FOND('pupitre-fini');e.style.left=(58+(i%3)*36+Math.floor(i/3)*3)+'px';e.style.top=(230-Math.floor(i/3)*34+(i%3)*8)+'px';e.hidden=true;return e;});
    const volet=el('dz-volet',camion);
    el('dz-couche',camion).style.backgroundImage=FOND('camion-avant');

    const etiquettes={};
    for(const [z,[x,y]] of Object.entries(P.etiquettes)){const b=etiquettes[z]=el('dz-etiq',noms,'button');b.type='button';b.dataset.a='zone';b.dataset.z=z;b.style.left=x+'px';b.style.top=y+'px';}

    let choisi=null, echelle=1, horloge=0, avant=null, boucle=0, enPause=false;

    function modele(id){
      if(!modeles.has(id)){
        const pris=new Set(modeles.values());let m=(id-1)%10;
        for(let i=0;i<10&&pris.has(m);i++) m=(m+1)%10;
        modeles.set(id,m);
      }
      return modeles.get(id);
    }
    function ouvrier(w){
      const e=el('dz-obj dz-ouvrier',plateau), m=modele(w.id);
      e.dataset.worker=w.id;e.dataset.modele=m+1;e.style.backgroundImage=FOND(R.SALARIES[m]);
      const num=el('dz-num',e,'span'), b=el('dz-prise',e,'button');b.type='button';b.dataset.a='choisir';b.dataset.id=w.id;
      const o={e,num,b,x:null,y:null,tx:0,ty:0,pose:0,actif:false,operateur:false,drag:null,id:w.id};
      glisser(o);
      if(!calme()) e.animate([{opacity:0},{opacity:1}],{duration:350});
      return o;
    }
    function glisser(o){
      let d=null;
      const unites=e=>{const r=plateau.getBoundingClientRect();return [(e.clientX-r.left)*1600/r.width,(e.clientY-r.top)*900/r.height];};
      o.b.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button) return;d={x:e.clientX,y:e.clientY,bouge:false};o.b.setPointerCapture(e.pointerId);});
      o.b.addEventListener('pointermove',e=>{if(!d) return;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>8) d.bouge=true;if(d.bouge){const [u,v]=unites(e);o.drag=[u,v+90];demarrer();}});
      o.b.addEventListener('pointerup',e=>{const fin=d;d=null;if(!fin?.bouge) return;const [u,v]=unites(e);o.drag=null;o.b.dataset.glisse='1';surGlisser(o.id,u,v);demarrer();});
      o.b.addEventListener('pointercancel',()=>{d=null;o.drag=null;demarrer();});
    }

    /* vue = {config, tutoriel, choisi, zones:{z:{nom,detail,goulot}}, actifs:[bool×3], stocks:{panneaux,decoupees,assembles,finis},
       charges, camion:'quai'|'ferme'|'parti', volet:0..1, depart:0..1} */
    function montrer(v){
      const c=v.config;choisi=v.choisi;
      const presents=new Set(c.workers.map(w=>w.id));
      for(const [id,o] of ouvriers) if(!presents.has(id)){o.e.remove();ouvriers.delete(id);modeles.delete(id);}
      const operateurs=new Set(Object.keys(P.machines).map(k=>M.operator(c,k)?.id).filter(x=>x!=null));
      const plan=R.implantation(c,operateurs);
      bancs.forEach((e,i)=>{
        const b=plan.etablis[i];if(!b){e.hidden=true;return;}
        const cle=b.post+':'+b.x+':'+b.y;
        if(e.dataset.cle!==cle){e.dataset.cle=cle;e.dataset.post=b.post;e.style.backgroundImage=FOND('etabli-'+b.post);boite(e,b.x,b.y,300,186.67);if(b.renfort&&!calme()) e.animate([{opacity:0},{opacity:1}],{duration:350});}
        e.hidden=false;
      });
      c.workers.forEach(w=>{
        let o=ouvriers.get(w.id);if(!o){o=ouvrier(w);ouvriers.set(w.id,o);}
        const cle=Object.keys(P.machines).find(k=>M.MACHINES[k].poste===w.post), op=M.operator(c,cle)?.id===w.id;
        [o.tx,o.ty]=op?P.machines[cle].operateur:plan.places.get(w.id);
        if(o.x===null){o.x=o.tx;o.y=o.ty;}
        o.operateur=op;o.actif=v.actifs[M.POSTS.indexOf(w.post)];
        const forme=w.skill?'<i class="'+(w.skill===w.post?'':'inutile')+'">★</i>':'';
        const html=w.id+forme;if(o.num.dataset.h!==html){o.num.innerHTML=html;o.num.dataset.h=html;}
        o.e.classList.toggle('choisi',v.choisi===w.id);
        o.b.setAttribute('aria-pressed',v.choisi===w.id);
        o.b.setAttribute('aria-label','Salarié '+w.id+', '+w.post+(w.skill?', formé':'')+(op?', opérateur':''));
      });
      for(const [k,m] of Object.entries(machines)){
        const achat=c.machines[k].bought, op=!!M.operator(c,k), i=M.POSTS.indexOf(M.MACHINES[k].poste);
        m.marche=achat&&op&&v.actifs[i];
        m.corps.hidden=!achat;m.anim.hidden=!m.marche;m.vide.hidden=achat||v.tutoriel<4;
        m.tag.hidden=v.tutoriel<4;
        m.tag.textContent=!achat?'Emplacement libre':!op?'⚠ Sans opérateur':m.marche?'▶ En marche':'Prête, à l’arrêt';
        m.tag.className='dz-tag'+(!achat?' libre':!op?' alerte':m.marche?' marche':'');
      }
      for(const [k,els] of Object.entries(piles)){
        const n=v.stocks[k], nb=Math.min(els.length,Math.ceil(n/P.stocks[k].par));
        els.forEach((e,i)=>e.hidden=i>=nb);
      }
      cargaison.forEach((e,i)=>e.hidden=i>=Math.ceil(v.charges/10));
      volet.style.transform='scaleY('+v.volet+')';
      camion.style.transform='translate('+(v.depart*v.depart*520)+'px,'+(-v.depart*v.depart*150)+'px) scale('+P.camion.echelle+')';
      camion.style.opacity=v.camion==='parti'?0:1-Math.max(0,v.depart-.6)*2.5;
      camion.dataset.etat=v.camion;camion.dataset.charges=v.charges;
      for(const [z,b] of Object.entries(etiquettes)){
        const d=v.zones[z];const html='<b>'+d.nom+'</b><span>'+d.detail+'</span>';
        if(b.dataset.h!==html){b.innerHTML=html;b.dataset.h=html;}
        b.classList.toggle('goulot',!!d.goulot);b.dataset.zone=z==='stock'?'stock':'postes';
      }
      demarrer();
    }

    // Une seule boucle : elle s'arrête dès que plus rien ne bouge.
    function dessiner(dt){
      let encore=false;
      const fige=calme(), pas=Math.floor(horloge*5);
      for(const o of ouvriers.values()){
        const [tx,ty]=o.drag||[o.tx,o.ty], dx=tx-o.x, dy=ty-o.y, d=Math.hypot(dx,dy), s=o.drag||fige?d:Math.min(d,560*dt);
        if(d>.5){o.x+=dx/d*s;o.y+=dy/d*s;encore=true;}else{o.x=tx;o.y=ty;}
        const marche=d-s>1;
        let f=0;
        if(!marche&&o.actif&&!fige){f=o.operateur?5+Math.floor(pas/2)%2:1+(pas+o.id)%4;encore=true;}
        else if(!marche&&o.actif&&fige) f=o.operateur?5:1;
        o.pose=f;
        const st=o.e.style;st.left=(o.x-64)+'px';st.top=(o.y-185.33)+'px';st.zIndex=Math.round(o.drag?950:o.y);
        const pos=(f*100/6)+'% 0';if(st.backgroundPosition!==pos) st.backgroundPosition=pos;
      }
      for(const [k,m] of Object.entries(machines)) if(m.marche){
        const seq=k==='scie'?[0,1,2,3,3]:[0,1,2,3];
        const f=fige?1:seq[pas%seq.length];
        m.anim.style.backgroundPosition=(f*100/3)+'% 0';m.anim.dataset.image=f;
        if(!fige) encore=true;
      }
      return encore;
    }
    function tick(now){
      if(!vivant()){boucle=0;return;}
      const dt=Math.min(.05,(now-(avant??now))/1000);avant=now;
      if(!enPause) horloge+=dt;
      if(dessiner(enPause?0:dt)) boucle=requestAnimationFrame(tick);else{boucle=0;avant=null;}
    }
    function demarrer(){dessiner(0);if(!boucle&&!enPause){avant=null;boucle=requestAnimationFrame(tick);}}

    function cadrer(vue){
      const W=fenetre.clientWidth,H=fenetre.clientHeight;if(!W||!H) return;
      let k,x,y;
      if(vue==='ensemble'){k=Math.min(W/1600,H/900);x=(W-1600*k)/2;y=(H-900*k)/2;}
      else{
        const [cx,cy,l]=P.vues[vue];k=Math.max(W/l,H/900);
        x=Math.min(0,Math.max(W-1600*k,W/2-cx*k));y=Math.min(0,Math.max(H-900*k,H/2-cy*k));
      }
      echelle=k;
      plateau.style.transform='translate('+x+'px,'+y+'px) scale('+k+')';
      plateau.style.setProperty('--inv',(1/Math.max(k,.2)).toFixed(3));
      plateau.style.setProperty('--cible',Math.ceil(44/Math.max(k,.001))+'px');
      fenetre.classList.toggle('loin',k<.45);
    }
    function pause(v){enPause=v;plateau.classList.toggle('pause',v);if(!v) demarrer();}
    return {montrer,cadrer,pause,plateau,echelle:()=>echelle};
  }
  DZ.scene={creer};
})(typeof window!=='undefined'?window:globalThis);
