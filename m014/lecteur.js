const Lecteur14 = (() => {
  const titres = {4:"Le défi de l’atelier",5:"Sauver la fournée de Noël",6:"Où va l’argent ?"};
  function ouvrir(titre, images, pdf, depart=0) {
    const d = document.createElement('dialog');
    d.className='lecture14';
    d.setAttribute('aria-label',titre);
    d.innerHTML=`<header><strong></strong><button autofocus>Retour au chapitre</button></header>
      <div tabindex="0" class="vue14"><img alt=""></div>
      <footer><button>Précédente</button><output aria-live="polite"></output><button>Suivante</button>
      <button>Agrandir</button><button>Plein écran</button><a target="_blank" rel="noopener">PDF imprimable ↗</a></footer>`;
    const [fermer,avant,apres,zoom,plein]=d.querySelectorAll('button');
    const img=d.querySelector('img'), vue=img.parentNode;
    d.querySelector('strong').textContent=titre;
    d.querySelector('a').href=pdf;
    let page=depart, grand=false, debut;
    function taille(valeur){
      grand=valeur;
      vue.classList.toggle('native14',grand);
      zoom.textContent=grand?'Ajuster':'Agrandir';
      vue.scrollTo(0,0);
    }
    function afficher(i){
      if(i<0||i>=images.length)return;
      page=i;
      taille(false);
      img.src=images[i];
      img.alt=titre+' · '+(i+1);
      avant.disabled=i===0;
      apres.disabled=i===images.length-1;
      d.querySelector('output').value=(i+1)+' / '+images.length;
    }
    avant.onclick=()=>afficher(page-1);
    apres.onclick=()=>afficher(page+1);
    if(images.length===1)avant.hidden=apres.hidden=true;
    zoom.onclick=img.onclick=()=>taille(!grand);
    // Un dialog modal ne peut pas appeler requestFullscreen sur lui-même.
    plein.hidden=!document.fullscreenEnabled;
    plein.onclick=async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      }catch{plein.hidden=true}
    };
    const sync=()=>plein.textContent=document.fullscreenElement?'Quitter le plein écran':'Plein écran';
    document.addEventListener('fullscreenchange',sync);
    const initial=document.fullscreenElement;
    fermer.onclick=()=>d.close();
    d.onclose=()=>{
      document.removeEventListener('fullscreenchange',sync);
      if(!initial&&document.fullscreenElement)document.exitFullscreen();
      d.remove();
    };
    d.onkeydown=e=>{
      if(!grand&&['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();
        afficher(page+(e.key==='ArrowLeft'?-1:1));
      }
    };
    vue.ontouchstart=e=>debut=e.touches.length===1?e.touches[0]:null;
    vue.ontouchend=e=>{
      if(!debut||grand||window.visualViewport?.scale>1)return;
      const fin=e.changedTouches[0], dx=fin.clientX-debut.clientX;
      if(Math.abs(dx)>Math.max(50,Math.abs(fin.clientY-debut.clientY)))afficher(page-Math.sign(dx));
      debut=null;
    };
    document.body.append(d);
    afficher(page);
    d.showModal();
  }
  function bind(host,n){
    const c='C0'+n, bd='m014/bd/'+c, fiche='m014/infographies/'+c+'-infographie';
    const b=host.querySelector('[data-bd14]');
    if(b)b.onclick=()=>ouvrir(titres[n],Array.from({length:5},(_,i)=>bd+'/planche-0'+(i+1)+'.webp'),bd+'.pdf');
    const p=host.querySelector('[data-mind]');
    if(p){
      p.innerHTML=`<button class="fiche14"><img src="${fiche}.webp" alt="Synthèse du chapitre ${n}">Agrandir la synthèse</button>
        <a class="evc01p-link" href="${fiche}.pdf" target="_blank" rel="noopener">Imprimer · PDF A4 paysage ↗</a>
        <button data-nine="comprendre" class="evc01p-link">Lire le cours en texte</button>`;
      p.querySelector('.fiche14').onclick=()=>ouvrir('Synthèse · '+c,[fiche+'-HD.png'],fiche+'.pdf');
    }
  }
  return {bind,ouvrir,titres};
})();
