const Lecteur14 = (() => {
  const titres = {4:"Le défi de l’atelier",5:"Sauver la fournée de Noël",6:"Où va l’argent ?"};
  function ouvrir(titre, images, pdf, depart=0) {
    const d = document.createElement('dialog');
    d.className='lecture14';
    d.setAttribute('aria-label',titre);
    d.innerHTML=`<header><strong></strong><button autofocus aria-label="Retour au chapitre">Fermer</button></header>
      <div tabindex="0" class="vue14" aria-label="Image, utiliser plus et moins pour zoomer"><img draggable="false" alt=""></div>
      <footer>
        <button aria-label="Précédente">←</button><output aria-live="polite"></output><button aria-label="Suivante">→</button>
        <button aria-label="Réduire">−</button><button aria-label="Ajuster à l’écran"></button><button aria-label="Agrandir">+</button>
        <button aria-label="Plein écran">⛶</button><a target="_blank" rel="noopener" aria-label="PDF imprimable">PDF ↗</a>
      </footer>`;
    const [fermer,avant,apres,moins,ajuster,plus,plein]=d.querySelectorAll('button');
    const img=d.querySelector('img'), vue=img.parentNode;
    d.querySelector('strong').textContent=titre;
    d.querySelector('a').href=pdf;
    let page=depart, zoom=1, swipe=null;
    const points=new Map();
    function taille(z,x=vue.clientWidth/2,y=vue.clientHeight/2){
      const u=(vue.scrollLeft+x-img.offsetLeft)/img.width;
      const v=(vue.scrollTop+y-img.offsetTop)/img.height;
      zoom=Math.min(10,Math.max(1,z));
      const ratio=img.naturalWidth/img.naturalHeight || (images.length>1?16/9:Math.SQRT2);
      const largeur=Math.min(vue.clientWidth,vue.clientHeight*ratio)*zoom;
      img.style.width=largeur+'px';
      img.style.marginTop=Math.max(0,(vue.clientHeight-largeur/ratio)/2)+'px';
      ajuster.textContent=Math.round(zoom*100)+' %';
      moins.disabled=zoom===1;
      plus.disabled=zoom===10;
      vue.scrollTo(img.offsetLeft+u*img.width-x,img.offsetTop+v*img.height-y);
    }
    function afficher(i){
      if(i<0||i>=images.length)return;
      page=i;
      img.onload=()=>{taille(zoom);vue.scrollTo(0,0)};
      img.src=images[i];
      img.alt=titre+' · '+(i+1);
      avant.disabled=i===0;
      apres.disabled=i===images.length-1;
      d.querySelector('output').value=(i+1)+' / '+images.length;
    }
    avant.onclick=()=>afficher(page-1);
    apres.onclick=()=>afficher(page+1);
    if(images.length===1)avant.hidden=apres.hidden=true;
    ajuster.onclick=()=>taille(1);
    moins.onclick=()=>taille(zoom/1.5);
    plus.onclick=()=>taille(zoom*1.5);
    vue.ondblclick=e=>{
      const r=vue.getBoundingClientRect();
      taille(zoom>1?1:3,e.clientX-r.left,e.clientY-r.top);
    };
    const observer=new ResizeObserver(()=>taille(zoom));
    observer.observe(vue);
    const distance=([a,b])=>Math.hypot(a.x-b.x,a.y-b.y);
    vue.onpointerdown=e=>{
      vue.setPointerCapture(e.pointerId);
      points.set(e.pointerId,e);
      swipe=points.size===1&&zoom===1?e:null;
    };
    vue.onpointermove=e=>{
      const old=points.get(e.pointerId);
      if(!old)return;
      const before=[...points.values()];
      points.set(e.pointerId,e);
      if(points.size===1)vue.scrollBy(old.x-e.x,old.y-e.y);
      if(points.size===2){
        const [a,b]=points.values(), r=vue.getBoundingClientRect();
        taille(zoom*distance([a,b])/Math.max(1,distance(before)),(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);
      }
    };
    vue.onlostpointercapture=e=>points.delete(e.pointerId);
    vue.onpointerup=e=>{
      if(swipe){
        const dx=e.x-swipe.x;
        if(Math.abs(dx)>Math.max(50,Math.abs(e.y-swipe.y)))afficher(page-Math.sign(dx));
      }
      swipe=null;
      points.delete(e.pointerId);
    };
    vue.onpointercancel=e=>{swipe=null;points.delete(e.pointerId)};
    plein.hidden=!document.fullscreenEnabled;
    plein.onclick=async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      }catch{plein.hidden=true}
    };
    const sync=()=>plein.setAttribute('aria-label',document.fullscreenElement?'Quitter le plein écran':'Plein écran');
    document.addEventListener('fullscreenchange',sync);
    const initial=document.fullscreenElement;
    fermer.onclick=()=>d.close();
    d.onclose=()=>{
      observer.disconnect();
      document.removeEventListener('fullscreenchange',sync);
      if(!initial&&document.fullscreenElement)document.exitFullscreen();
      d.remove();
    };
    d.onkeydown=e=>{
      if(e.key==='+')plus.click();
      if(e.key==='-')moins.click();
      if(e.key==='0')ajuster.click();
      if((zoom===1||e.altKey)&&['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();
        afficher(page+(e.key==='ArrowLeft'?-1:1));
      }
    };
    document.body.append(d);
    afficher(page);
    d.showModal();
  }
  function bind(host,n){
    const c='C'+String(n).padStart(2,'0'), bd='m014/bd/'+c, fiche='m014/infographies/'+c+'-infographie';
    const b=host.querySelector('[data-bd14]');
    if(b&&n==5)b.insertAdjacentHTML('afterend',`<details><summary>Repères pour la planche 3</summary><p>Dans ce cas fictif, les 420 € et 80 € sont d’autres consommations intermédiaires déjà engagées, sans détail fourni. À production intégralement vendue au prix prévu, le transport acheté fait varier la VA, pas le chiffre d’affaires. Les deux scénarios de la planche 3 sont des prévisions.</p><p>Pour imprimer la BD, choisir « Ajuster à la page » en paysage.</p></details>`);
    if(b)b.onclick=()=>ouvrir(titres[n],Array.from({length:5},(_,i)=>bd+'/planche-0'+(i+1)+'.webp'),bd+'.pdf');
    const p=host.querySelector('[data-mind]');
    if(p){
      p.innerHTML=`<button class="fiche14"><img src="${fiche}.webp" alt="${(Atlas9[n].summary||'Synthèse du chapitre '+n).replaceAll('&','&amp;').replaceAll('"','&quot;')}">Agrandir la synthèse</button>
        <a class="evc01p-link" href="${fiche}.pdf" target="_blank" rel="noopener">Imprimer · PDF A4 paysage ↗</a>
        <button data-nine="comprendre" class="evc01p-link">Lire le cours en texte</button>`;
      p.querySelector('.fiche14').onclick=()=>ouvrir('Synthèse · '+c,[fiche+(n===2||n>=7?'.webp':'-HD.png')],fiche+'.pdf');
    }
  }
  return {bind,ouvrir,titres};
})();
