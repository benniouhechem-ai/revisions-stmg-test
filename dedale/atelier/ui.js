/* 3 · Affichage, commandes et interactions. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const {moteur:M,dialogues:D,ressources:A,animations:N}=DZ;
  const POSTE={decoupe:'Découpe',assemblage:'Assemblage',finition:'Finition'};
  const EN_ATTENTE=[null,'piece.decoupee','pupitre.assemble'];
  const CSS=`
.dz.dz{--nuit:#14213a;color:var(--nuit);max-width:1180px;margin:0 auto;text-align:left;line-height:1.4}
.dz *{box-sizing:border-box}
.dz.dz button{font:inherit;font-weight:700;min-height:44px;min-width:44px;margin:0;padding:6px 10px;border:2px solid #243a5e;border-radius:12px;background:#fff;color:#14213a;cursor:pointer;line-height:1.2}
.dz.dz button:disabled{opacity:.4;cursor:default}
.dz.dz button.dz-go{background:#c2410c;border-color:#c2410c;color:#fff;font-size:1.1rem}
.dz.dz button:focus-visible,.dz.dz select:focus-visible,.dz.dz textarea:focus-visible,.dz.dz summary:focus-visible,.dz [tabindex]:focus-visible{outline:3px solid #15569e;outline-offset:2px}
.dz.dz [hidden]{display:none!important}
.dz.dz label{display:block;background:none;padding:0;margin:8px 0}
.dz.dz textarea,.dz.dz select{width:100%;font:inherit}
.dz h2{font-size:1.15rem;margin:0 0 6px}.dz h3{font-size:1rem;margin:0}
.dz p{margin:4px 0}.dz small{display:block;font-size:.78rem}
.dz-img{display:block}.dz.dz .dz-img svg,.dz.dz .dz-img img{display:block;width:100%;height:100%;max-width:100%;object-fit:contain}
.dz-bandeau{position:sticky;top:0;z-index:5;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;background:#14213a;color:#fff;border-radius:14px;padding:8px;text-align:center}
.dz-bandeau b{display:block;font-size:1.25rem}.dz-bandeau span{font-size:.72rem;display:block}.dz-bandeau .alerte b{color:#ffb4a2}
.dz-jour{width:100%;height:8px;margin:4px 0;accent-color:#c2410c}
.dz-directeur{display:grid;grid-template-columns:72px 1fr;gap:10px;align-items:start;margin:8px 0}
.dz-directeur>.dz-img{width:72px;height:96px}
.dz-bulle{background:#fff;border:2px solid #14213a;border-radius:4px 18px 18px 18px;padding:10px 14px}
.dz-bulle .comment{background:#fff3d6;border-radius:8px;padding:6px 8px;font-size:.88rem}
.dz-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}
.dz-atelier{display:grid;grid-template-columns:minmax(0,.8fr) 30px repeat(3,minmax(0,1.25fr) 30px) minmax(0,.8fr);align-items:stretch;border-radius:18px;padding:8px;position:relative;isolation:isolate;scroll-margin-top:100px}
.dz-atelier>.dz-img{position:absolute;inset:0;z-index:-1;border-radius:18px;overflow:hidden}.dz.dz .dz-atelier>.dz-img svg{object-fit:cover}
.dz-zone{background:#ffffffe8;border:3px solid transparent;border-radius:14px;padding:6px;min-width:0;display:flex;flex-direction:column;gap:5px;text-align:center}
.dz-zone.goulot{border-color:#c2410c;background:#fff0e8}.dz-zone.cible{border-color:#196d64;border-style:dashed}
.dz .surligne{outline:4px solid #f2b705;outline-offset:2px;border-radius:12px}
.dz-etat{font-size:.82rem;font-weight:700;min-height:2.4em}
.dz-equipe{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;min-height:66px;align-content:flex-end}
.dz.dz .dz-equipe button{width:46px;min-width:44px;height:66px;padding:1px;border-width:1px;border-color:#c3d0de;background:#fff}
.dz.dz .dz-equipe button[aria-pressed=true]{border:3px solid #15569e;background:#e2eeff}
.dz-equipe .dz-img{width:100%;height:100%}
.dz-equipe .bosse{animation:dz-bosse .6s ease-in-out infinite alternate}
.dz>.dz-atelier .dz-poste-art{height:30px}
.dz-attente,.dz-pile{display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:1px;min-height:20px;align-content:flex-start}
.dz-attente .dz-img,.dz-pile .dz-img{width:22px;height:14px}
.dz-machine{border:2px dashed #94a3b8;border-radius:12px;padding:5px;margin-top:auto}
.dz-machine .dz-img{height:60px}.dz-machine.active .dz-img{animation:dz-vibre .15s linear infinite alternate}
.dz-machine.active .dz-spin{transform-box:fill-box;transform-origin:center;animation:dz-spin .5s linear infinite}
.dz-machine details{font-size:.8rem;text-align:left}.dz-machine summary{min-height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-weight:700}
.dz-fiche{background:#f1f5f9;border-radius:8px;padding:6px}
.dz-choix{background:#e2eeff;border-radius:12px;padding:6px;display:grid;gap:5px}
.dz-rayon{position:relative;min-height:120px;display:flex;flex-direction:column;justify-content:flex-end}
.dz-rayon>.dz-img{position:absolute;inset:0}
.dz-rayon .dz-pile{position:relative}
.dz-flux{align-self:center;position:relative;height:100%;min-height:40px}
.dz-flux>.dz-img{position:absolute;top:50%;left:2px;width:26px;height:26px;margin-top:-13px}
.dz-flux .wagon{position:absolute;top:calc(50% + 14px);left:4px;width:22px;height:14px}
.dz-flux.marche .wagon{animation:dz-roule var(--v,1s) linear infinite}
.dz-flux:not(.marche) .wagon{display:none}
.dz-commandes{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:flex-start}
.dz-commandes .dz-go{flex:1 1 220px}
.dz-carte{background:#fff;border:1px solid #cdd8e4;border-radius:16px;padding:12px;margin:10px 0}
.dz-table{overflow-x:auto}.dz.dz table{border-collapse:collapse;width:100%;font-size:.88rem}
.dz.dz td,.dz.dz th{border:1px solid #cdd8e4;padding:5px 7px;text-align:left;background:#fff;color:#14213a}
.dz-notions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:0;list-style:none}
.dz-notions li{background:#f1f5f9;border-radius:10px;padding:8px}
.dz.pause *{animation-play-state:paused!important}
.dz.dz.produit [data-a="ajouter"],.dz.dz.produit .dz-machine details,.dz.dz.produit .dz-machine button,.dz.dz.produit .dz-machine.absente,.dz.dz.produit .dz-commande,.dz.dz.produit .dz-directeur{display:none}
@media(max-width:860px){
 .dz.produit .dz-atelier{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px}
 .dz.produit .dz-flux{display:none}.dz.produit .dz-equipe{min-height:44px}.dz.dz.produit .dz-equipe button{width:30px;min-width:30px;height:44px}
 .dz.produit .dz-machine .dz-img{height:36px}.dz.produit .dz-poste-art,.dz.produit .dz-rayon>.dz-img{display:none}.dz.produit .dz-rayon{min-height:30px}
}
.dz.calme *{animation:none!important}
@keyframes dz-bosse{to{transform:translateY(-4px)}}
@keyframes dz-vibre{to{transform:translateX(2px)}}
@keyframes dz-spin{to{transform:rotate(360deg)}}
@keyframes dz-roule{from{transform:translateX(-8px);opacity:0}30%{opacity:1}to{transform:translateX(10px);opacity:0}}
@keyframes dz-descend{from{transform:translateY(-10px);opacity:0}30%{opacity:1}to{transform:translateY(10px);opacity:0}}
@media(max-width:860px){
 .dz-atelier{grid-template-columns:minmax(0,1fr)}
 .dz-flux{height:34px;min-height:34px}.dz-flux>.dz-img{left:50%;margin-left:-13px;transform:rotate(90deg)}
 .dz-flux .wagon{left:calc(50% + 20px);top:10px}.dz-flux.marche .wagon{animation-name:dz-descend}
 .dz-bandeau b{font-size:.98rem}.dz-bandeau span{font-size:.64rem}
 .dz-rayon{min-height:70px}.dz-notions{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){.dz *{animation:none!important}}`;

  const nb=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2});
  const eur=x=>nb(x)+' €';
  const deux=x=>x==null?'—':x.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const tas=(n,id,par)=>Array.from({length:Math.min(40,Math.ceil(n/par))},()=>A.image(id)).join('');
  const posteDe=k=>M.MACHINES[k].poste;
  const equipe=c=>M.POSTS.map(p=>c.workers.filter(w=>w.post===p).length).join(' / ');
  const equipements=c=>Object.keys(M.MACHINES).filter(k=>c.machines[k].bought).map(k=>M.MACHINES[k].nom+(M.operator(c,k)?'':' (sans opérateur)')).join(', ')||'Aucun';
  const formations=c=>M.POSTS.slice(1).map(p=>{const n=c.workers.filter(w=>w.skill===p).length;return n?n+' '+POSTE[p].toLowerCase():'';}).filter(Boolean).join(', ')||'Aucune';

  function monter(root,hote){
    const etat=DZ.etat.create(hote.saved,hote.persist), s=etat.s;
    const systemeCalme=!!G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let pas=s.tutorialDone?null:0, vu=s.tutorialDone?99:0, choisi=null, lancement=null, pause=false, confirmation=false;
    let bilan=null, messages=[], comparer=[];
    root.innerHTML='<div class="dz"><style>'+CSS+'</style><p>Simulation · Données fictives · budget pédagogique simplifié</p>'+
      '<div class="dz-bandeau" data-zone="bandeau"></div><progress class="dz-jour" max="1" value="0" aria-label="Journée de production de 8 heures"></progress>'+
      '<div data-directeur></div><div data-jeu></div><div data-bilan></div><div data-carnet></div>'+
      '<section class="dz-carte" data-rapport><h2>Mon rapport à la direction</h2><label>Compare deux de tes organisations et justifie celle que tu retiens<textarea rows="3" maxlength="1800" data-note>'+esc(hote.note)+'</textarea></label>'+
      '<button data-a="terminer">Terminer la simulation</button><p role="status" data-check></p></section><small role="status" data-sauvegarde></small></div>';
    const dz=root.querySelector('.dz'), $=q=>dz.querySelector(q);
    const verrou=()=>!!lancement;

    function bandeau(c,h,done){
      const r=M.evaluate(c), temps=8-h, min=Math.round(temps*60);
      $('.dz-bandeau').innerHTML='<div><span>Objectif</span><b>120</b><span>pupitres</span></div>'+
        '<div class="'+(r.remaining<0?'alerte':'')+'"><span>Budget restant</span><b>'+eur(r.remaining)+'</b><span>sur 1 800 €</span></div>'+
        '<div><span>Effectif</span><b>'+r.staff+' / 10</b><span>salariés</span></div>'+
        '<div><span>Temps disponible</span><b>'+Math.floor(min/60)+' h '+String(min%60).padStart(2,'0')+'</b><span>sur 8 h</span></div>'+
        '<div><span>Production</span><b data-production>'+done+'</b><span>terminés</span></div>';
    }
    function directeur(){
      let h='';
      if(pas!==null){
        const d=D.tutoriel[pas];
        h=A.image('directeur',d.expression)+'<div class="dz-bulle"><h3>Le directeur de production · '+(pas+1)+' / '+D.tutoriel.length+'</h3><p aria-live="polite">« '+d.texte+' »</p><p class="comment">'+d.comment+'</p><div class="dz-actions">'+
          '<button data-a="precedent" '+(pas?'':'disabled')+'>← Précédent</button><button data-a="suivant">'+(pas===D.tutoriel.length-1?'À moi de jouer':'Suivant →')+'</button>'+
          (s.tutorialDone?'<button data-a="fermer">Fermer l’aide</button>':'')+'</div></div>';
      }else{
        const liste=messages.length?messages:[{e:'explique',t:'Observe ton atelier, puis décide. Je reste là si tu veux revoir les explications.'}];
        h=A.image('directeur',liste[0].e)+'<div class="dz-bulle" aria-live="polite">'+liste.map(m=>'<p>« '+m.t+' »</p>').join('')+'<div class="dz-actions"><button data-a="aide">Aide du directeur</button></div></div>';
      }
      $('[data-directeur]').innerHTML='<div class="dz-directeur">'+h+'</div>';
    }
    const quand=(n,html)=>vu>=n?html:'';
    function choix(w){
      if(choisi!==w.id||verrou()) return '';
      const c=s.config, cle=Object.keys(M.MACHINES).find(k=>posteDe(k)===w.post), m=c.machines[cle], opere=m.op===w.id;
      return '<div class="dz-choix" role="group" aria-label="Décisions pour ce salarié"><b>Salarié '+w.id+(w.skill?' · formé '+POSTE[w.skill].toLowerCase():'')+(opere?' · opérateur':'')+'</b>'+
        M.POSTS.filter(p=>p!==w.post).map(p=>'<button data-a="vers" data-p="'+p+'">Déplacer vers '+POSTE[p].toLowerCase()+'</button>').join('')+
        (w.skill?'<button data-a="deformer">Annuler sa formation</button>':M.TRAINED[w.post]?quand(5,'<button data-a="former">Former · 60 € ('+nb(M.MANUAL[w.post])+' → '+nb(M.TRAINED[w.post])+' /h)</button>'):'<small>Aucune formation n’est proposée à la découpe.</small>')+
        (w.skill&&w.skill!==w.post?'<small>Sa formation ne sert pas à ce poste.</small>':'')+
        (m.bought?(opere?'<button data-a="quitter">Arrêter d’utiliser la machine</button>':'<button data-a="operer" data-k="'+cle+'">Utiliser : '+M.MACHINES[cle].nom+'</button>'):'')+
        '<button data-a="retirer">Retirer de l’atelier</button><button data-a="annuler">Fermer</button></div>';
    }
    function machine(cle){
      const d=M.MACHINES[cle], m=s.config.machines[cle], op=M.operator(s.config,cle);
      return '<div class="dz-machine'+(m.bought?'':' absente')+'" data-zone="machines" data-m="'+cle+'"><b>'+d.nom+'</b>'+(m.bought?A.image('machine.'+cle,op?'active':'inactive'):'')+
        '<details><summary>Fiche · '+d.prix+' €</summary><div class="dz-fiche">Fonction : '+d.fonction+'<br>Poste : '+POSTE[d.poste]+'<br>Prix : '+d.prix+' €<br>Capacité : '+d.capacite+' /h avec opérateur, 0 sans<br>Opérateur nécessaire : 1 salarié<br>Limites : '+d.limite+'</div></details>'+
        (m.bought?'<small>'+(op?'Opérateur : salarié '+op.id:'⚠ Sans opérateur : inactive')+'</small>'+(op?'':'<button data-a="affecter" data-k="'+cle+'">Affecter un opérateur</button>')+'<button data-a="vendre" data-k="'+cle+'">Retirer la machine</button>':
          '<button data-a="acheter" data-k="'+cle+'">Acheter</button>')+'</div>';
    }
    function jeu(){
      const c=s.config, r=M.evaluate(c);
      const flux=i=>'<div class="dz-flux" data-flux="'+i+'">'+A.image('flux')+'<span class="wagon">'+A.image(['panneau','piece.decoupee','pupitre.assemble','pupitre.fini'][i])+'</span></div>';
      const poste=(p,i)=>{
        const gens=c.workers.filter(w=>w.post===p), cle=Object.keys(M.MACHINES).find(k=>posteDe(k)===p), op=M.operator(c,cle);
        return '<section class="dz-zone" data-poste="'+p+'" data-zone="postes" aria-label="'+POSTE[p]+'"><h3>'+(i+2)+' · '+POSTE[p]+(i===2?' et contrôle':'')+'</h3><small>Capacité : <b>'+nb(r.cap[i])+' /h</b></small>'+
          '<div class="dz-etat" data-etat></div>'+(i?'<div class="dz-attente" data-attente aria-hidden="true"></div>':'')+
          '<div class="dz-equipe" data-zone="salaries">'+gens.map(w=>'<button draggable="'+(vu>=3&&!verrou())+'" data-a="choisir" data-id="'+w.id+'" data-worker="'+w.id+'" aria-pressed="'+(choisi===w.id)+'" aria-label="Salarié '+w.id+', '+POSTE[p]+(w.skill?', formé':'')+(op===w?', opérateur':'')+'">'+A.image(w.skill?'salarie.forme':'salarie',op===w?'operateur':'attente')+'</button>').join('')+'</div>'+
          '<div class="dz-poste-art" style="height:30px">'+A.image('poste',p)+'</div>'+gens.map(choix).join('')+
          quand(3,'<button data-a="ajouter" data-p="'+p+'" data-zone="salaries">+ Salarié · 160 €</button>')+quand(4,machine(cle))+'</section>';
      };
      const commande=(d,t)=>'<button data-a="panneaux" data-d="'+d+'" aria-label="'+(d>0?'Commander '+d+' panneaux de plus':'Commander '+(-d)+' panneaux de moins')+'" '+((d<0&&!c.panels)||(d>0&&c.panels>=100)?'disabled':'')+'>'+t+'</button>';
      $('[data-jeu]').innerHTML='<div class="dz-atelier" data-zone="atelier">'+A.image('decor.atelier')+
        '<section class="dz-zone" data-zone="stock" aria-label="Stock de matières premières"><h3>1 · Matières</h3><div class="dz-rayon">'+A.image('zone.stockage','matieres')+'<div class="dz-pile" data-pile aria-hidden="true"></div></div><div class="dz-etat" data-reste></div>'+
        quand(6,'<div class="dz-commande"><small>Commande supplémentaire (3 € pièce)</small><output><b>'+c.panels+'</b> panneaux · '+eur(c.panels*3)+'</output><div class="dz-actions" style="justify-content:center">'+commande(-10,'−10')+commande(-1,'−1')+commande(1,'+1')+commande(10,'+10')+'</div></div>')+'</section>'+
        flux(0)+M.POSTS.map((p,i)=>poste(p,i)+flux(i+1)).join('')+
        '<section class="dz-zone" aria-label="Stock de produits terminés"><h3>5 · Produits finis</h3><div class="dz-rayon">'+A.image('zone.stockage','finis')+'<div class="dz-pile" data-finis aria-hidden="true"></div></div><div class="dz-etat" data-fini></div><small data-encours></small></section></div>'+
        (confirmation?'<section class="dz-carte" data-confirmation tabindex="-1"><h2>Valider ce plan ?</h2><p>Salaires '+eur(r.cost.wages)+' · machines '+eur(r.cost.machines)+' · formation '+eur(r.cost.training)+' · panneaux '+eur(r.cost.panels)+'<br><b>Total engagé : '+eur(r.cost.total)+'</b> · reste '+eur(r.remaining)+'</p>'+
          (r.idleMachines.length?'<p>⚠ Une machine achetée n’a pas d’opérateur.</p>':'')+(r.emptyPosts.length?'<p>⚠ Un poste n’a aucun salarié.</p>':'')+
          '<div class="dz-actions"><button class="dz-go" data-a="confirmer">Confirmer et produire</button><button data-a="revenir">Modifier mon plan</button></div></section>':'')+
        '<div class="dz-commandes" data-zone="lancer">'+(verrou()?'<button data-a="pause">'+(pause?'▶ Reprendre':'⏸ Pause')+'</button><button data-a="abreger">Aller à la fin de la journée</button><small>La configuration est verrouillée pendant la production.</small>':
          quand(7,'<button class="dz-go" data-a="lancer">▶ Lancer la production</button><button data-a="recommencer">↺ Recommencer la commande</button>'+(s.attempts.length?'<button data-a="resultats">Consulter les résultats</button><button data-a="tentatives">Tentatives précédentes ('+s.attempts.length+')</button>':'')+
          '<button data-a="calme" aria-pressed="'+s.reduced+'">Animation réduite : '+(s.reduced?'oui':'non')+'</button>'))+'</div>';
      if(pas!==null){
        const z=D.tutoriel[pas].zone;
        dz.querySelectorAll('.surligne').forEach(e=>e.classList.remove('surligne'));
        dz.querySelectorAll('[data-zone="'+z+'"]').forEach(e=>e.classList.add('surligne'));
      }else dz.querySelectorAll('.surligne').forEach(e=>e.classList.remove('surligne'));
    }
    // Représentation de l'atelier à l'instant t (0 à 1) d'après le moteur.
    function instant(t,enCours){
      const c=s.config, h=8*t, f=M.flow(c,h), r=M.evaluate(c), made=[f.cut,f.built,f.done], avant=M.flow(c,Math.max(0,h-.25));
      const debit=[f.cut-avant.cut,f.built-avant.built,f.done-avant.done].map(x=>Math.max(0,x));
      bandeau(c,h,f.done);
      $('.dz-jour').value=t;
      $('[data-pile]').innerHTML=tas(f.stockLeft,'panneau',5);
      $('[data-reste]').textContent=f.stockLeft+' panneaux en stock';
      $('[data-finis]').innerHTML=tas(f.done,'pupitre.fini',5);
      $('[data-fini]').textContent=f.done+' pupitres terminés';
      const encours=r.stock-f.stockLeft-f.done;
      $('[data-encours]').textContent=encours?encours+' engagés mais non terminés':'';
      M.POSTS.forEach((p,i)=>{
        const zone=$('[data-poste="'+p+'"]'), attente=i?f.queues[i-1]:0, gens=c.workers.some(w=>w.post===p);
        let etat=gens?'Prêt':'Aucun salarié : poste à l’arrêt', actif=false, goulot=false;
        if(t>0&&gens){
          const matiere=i?made[i-1]-made[i]:f.stockLeft, plein=Math.floor(f.cap[i]*.25+1e-9);
          actif=enCours&&debit[i]>0;
          if(i===0&&!f.stockLeft) etat='À l’arrêt : plus de panneaux';
          else if(i&&!matiere&&debit[i]<plein) etat=debit[i]?'Ralenti : attend des pièces':'En attente de pièces';
          else etat=enCours?'Au travail':'Journée terminée';
          if(attente>=3){etat='Débordé : '+attente+' en attente';goulot=true;}
          if(t===1){
            const usage=Math.round(100*made[i]/(8*f.cap[i]||1));
            etat=made[i]+' traités · capacité utilisée à '+usage+' %'+(usage<90?' (sous-utilisé)':'');
            goulot=r.limiting.includes(p)&&r.limiting.length<3&&!r.stockLimited;
          }
        }
        zone.querySelector('[data-etat]').textContent=etat;
        zone.classList.toggle('goulot',goulot);
        if(i) zone.querySelector('[data-attente]').innerHTML=tas(attente,EN_ATTENTE[i],3);
        zone.querySelectorAll('.dz-equipe .dz-img').forEach(e=>e.classList.toggle('bosse',actif));
        zone.querySelector('.dz-machine')?.classList.toggle('active',actif&&!!M.operator(c,zone.querySelector('.dz-machine').dataset.m));
      });
      dz.querySelectorAll('[data-flux]').forEach(e=>{
        const i=+e.dataset.flux, q=i<3?debit[i]:debit[2];
        e.classList.toggle('marche',enCours&&q>0);
        if(q) e.style.setProperty('--v',Math.max(.35,4/q).toFixed(2)+'s');
      });
    }
    function tableauBilan(){
      if(!bilan) return '';
      const c=bilan.config, r=M.evaluate(c);
      const lignes=[['Commande','120 pupitres'],['Production réalisée',r.output+' pupitres'],['Commande honorée',r.success?'Oui':'Non'],['Budget initial','1 800 €'],['Dépenses engagées',eur(r.cost.total)],['Budget restant',eur(r.remaining)],['Effectif mobilisé',r.staff+' salariés'],['Heures de travail',r.hours+' h'],['Productivité horaire',r.productivity==null?'—':deux(r.productivity)+' pupitre(s) par heure'],['Coût engagé par pupitre',r.unitCost==null?'Aucun pupitre terminé':deux(r.unitCost)+' €']];
      const operes=Object.keys(M.MACHINES).filter(k=>M.operator(c,k));
      return '<section class="dz-carte" tabindex="-1" data-resultats><h2>Bilan de la tentative '+bilan.n+' · '+(r.success?'commande honorée':'commande non honorée')+'</h2><div class="dz-table"><table><tbody>'+lignes.map(([a,b])=>'<tr><th scope="row">'+a+'</th><td>'+b+'</td></tr>').join('')+'</tbody></table></div>'+
        '<details><summary>Ce que tes décisions montrent en économie</summary><ul class="dz-notions">'+D.notions(r,c,operes).map(([a,b])=>'<li><b>'+a+'</b><br>'+b+'</li>').join('')+'</ul></details></section>';
    }
    function carnet(){
      const liste=s.attempts.filter(a=>a!==lancement?.tentative).map(a=>({...a,r:M.evaluate(a.config)}));
      if(!liste.length) return '';
      const ok=liste.filter(a=>a.r.success);
      const moins=ok.length?Math.min(...ok.map(a=>a.r.cost.total)):null, mieux=ok.length?Math.max(...ok.map(a=>a.r.productivity)):null;
      const champs=a=>[['Effectif (D / A / F)',a.r.staff+' ('+equipe(a.config)+')'],['Équipements',equipements(a.config)],['Formations',formations(a.config)],['Panneaux commandés',a.config.panels],['Production',a.r.output],['Dépenses',eur(a.r.cost.total)],['Productivité',deux(a.r.productivity)],['Résultat',a.r.success?'Réussite':'Échec']];
      if(!comparer.length||!liste.some(a=>a.n===comparer[0])) comparer=[liste.at(-2)?.n??liste[0].n,liste.at(-1).n];
      const [x,y]=comparer.map(n=>liste.find(a=>a.n===n)||liste.at(-1));
      const select=(i,v)=>'<select data-comparer="'+i+'" aria-label="Tentative à comparer '+(i+1)+'">'+liste.map(a=>'<option value="'+a.n+'" '+(a.n===v.n?'selected':'')+'>Tentative '+a.n+'</option>').join('')+'</select>';
      return '<section class="dz-carte" data-journal><h2 tabindex="-1">Carnet de production</h2><div class="dz-table"><table><thead><tr><th>N°</th>'+champs(liste[0]).map(c=>'<th>'+c[0]+'</th>').join('')+'</tr></thead><tbody>'+
        liste.slice().reverse().map(a=>'<tr><th scope="row">'+a.n+(a.r.success&&a.r.cost.total===moins?'<small>★ réussie la moins coûteuse</small>':'')+(a.r.success&&a.r.productivity===mieux?'<small>★ réussie la plus productive</small>':'')+'</th>'+champs(a).map(c=>'<td>'+c[1]+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
        (liste.length>1?'<h3>Comparer deux stratégies</h3><div class="dz-table"><table><thead><tr><th></th><th>'+select(0,x)+'</th><th>'+select(1,y)+'</th></tr></thead><tbody>'+champs(x).map((c,i)=>{const d=champs(y)[i][1];return '<tr><th scope="row">'+c[0]+(c[1]===d?'':' ≠')+'</th><td>'+c[1]+'</td><td>'+d+'</td></tr>';}).join('')+'</tbody></table></div>':'')+'</section>';
    }
    function afficher(){
      const avant=N.positions(dz);
      dz.classList.toggle('calme',s.reduced||systemeCalme);
      dz.classList.toggle('produit',verrou());
      directeur();jeu();
      instant(bilan&&!verrou()?1:0,false);
      $('[data-bilan]').innerHTML=tableauBilan();
      $('[data-carnet]').innerHTML=carnet();
      N.deplacer(dz,avant,s.reduced||systemeCalme);
    }
    function finProduction(){
      const t=lancement.tentative;
      lancement=null;pause=false;dz.classList.remove('pause');
      bilan=t;comparer=[];
      const r=M.evaluate(t.config);
      messages=D.retour(r,t.config,M.uselessMachines(t.config),M.MACHINES);
      afficher();
      $('[data-resultats]').focus({preventScroll:true});
      $('[data-directeur]').scrollIntoView({block:'center'});
    }
    function produire(){
      const r=M.evaluate(s.config);
      confirmation=false;
      if(!r.launchable){messages=[{e:'inquiet',t:D.blocage(r)}];return afficher();}
      etat.record();
      bilan=null;choisi=null;messages=[{e:'explique',t:'La journée commence. Observe où les pièces circulent et où elles s’accumulent.'}];
      lancement={tentative:s.attempts.at(-1)};
      afficher();
      $('.dz-atelier').scrollIntoView({block:'start'});
      const calme=s.reduced||systemeCalme;
      lancement.anim=N.cycle({reduit:calme,vivant:()=>dz.isConnected,image:t=>instant(t,!calme&&t<1),fin:finProduction});
      $('[data-a="pause"]').focus({preventScroll:true});
    }
    const modifie=()=>{bilan=null;confirmation=false;messages=[];};
    function agir(b){
      const a=b.dataset.a, id=choisi;
      if(a==='terminer'){$('[data-check]').textContent=hote.terminer(s.attempts);return;}
      if(a==='pause'){pause=!pause;lancement.anim.pause(pause);dz.classList.toggle('pause',pause);b.textContent=pause?'▶ Reprendre':'⏸ Pause';return;}
      if(a==='abreger') return lancement.anim.terminer();
      if(verrou()) return;
      let cible=null;
      if(a==='suivant'){
        if(pas===D.tutoriel.length-1){pas=null;vu=99;etat.set('tutorialDone',true);}
        else {pas++;vu=Math.max(vu,pas);}
      }else if(a==='precedent') pas=Math.max(0,pas-1);
      else if(a==='fermer') pas=null;
      else if(a==='aide') pas=0;
      else if(a==='choisir'){choisi=choisi===+b.dataset.id?null:+b.dataset.id;cible='[data-worker="'+b.dataset.id+'"]';}
      else if(a==='annuler'){cible='[data-worker="'+id+'"]';choisi=null;}
      else if(a==='lancer'){
        const r=M.evaluate(s.config);
        if(r.launchable){confirmation=true;cible='[data-confirmation]';}else messages=[{e:'inquiet',t:D.blocage(r)}];
      }else if(a==='revenir'){confirmation=false;cible='[data-a="lancer"]';}
      else if(a==='confirmer') return produire();
      else if(a==='recommencer'){etat.do('reset');modifie();choisi=null;cible='[data-a="lancer"]';}
      else if(a==='resultats'){bilan=bilan||s.attempts.at(-1);cible='[data-resultats]';}
      else if(a==='tentatives') cible='[data-journal] h2';
      else if(a==='calme'){etat.set('reduced',!s.reduced);cible='[data-a="calme"]';}
      else {
        modifie();
        if(a==='ajouter'){
          const n=etat.do('add',b.dataset.p);
          if(n===false) messages=[{e:'inquiet',t:'Dix salariés au maximum : l’atelier ne peut pas en accueillir davantage.'}];
          cible='[data-a="ajouter"][data-p="'+b.dataset.p+'"]';
        }else if(a==='vers'){etat.do('move',id,b.dataset.p);cible='[data-worker="'+id+'"]';}
        else if(a==='retirer'){etat.do('remove',id);choisi=null;cible='[data-a="lancer"]';}
        else if(a==='former'){etat.do('train',id);cible='[data-a="deformer"]';}
        else if(a==='deformer'){etat.do('untrain',id);cible='[data-a="former"]';}
        else if(a==='operer'){etat.do('operate',id,b.dataset.k);cible='[data-a="quitter"]';}
        else if(a==='quitter'){etat.do('leave',id);cible='[data-worker="'+id+'"]';}
        else if(a==='acheter'){etat.do('buy',b.dataset.k);cible='[data-a="affecter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='vendre'){etat.do('sell',b.dataset.k);cible='[data-a="acheter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='affecter'){
          const w=s.config.workers.find(w=>w.post===posteDe(b.dataset.k));
          if(w){etat.do('operate',w.id,b.dataset.k);cible='[data-worker="'+w.id+'"]';}
          else messages=[{e:'inquiet',t:'Il faut d’abord un salarié à ce poste pour faire fonctionner la machine.'}];
        }else if(a==='panneaux'){etat.do('panels',s.config.panels+ +b.dataset.d);cible='[data-a="panneaux"][data-d="'+b.dataset.d+'"]';}
      }
      afficher();
      if(cible){const e=$(cible);if(e&&!e.disabled){e.focus({preventScroll:true});if(/resultats|journal|confirmation/.test(cible)) e.scrollIntoView({block:'center'});}}
      if(['suivant','precedent','aide'].includes(a)&&pas!==null) $('.surligne')?.scrollIntoView({block:'nearest'});
      if(['suivant','precedent','aide'].includes(a)) $('[data-a="'+(pas===null?'aide':a==='precedent'&&!pas?'suivant':a==='aide'?'suivant':a)+'"]')?.focus({preventScroll:true});
    }
    dz.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b&&!b.disabled) agir(b);});
    dz.addEventListener('change',e=>{if(e.target.dataset.comparer!==undefined){comparer[+e.target.dataset.comparer]=+e.target.value;$('[data-carnet]').innerHTML=carnet();$('[data-comparer="'+e.target.dataset.comparer+'"]').focus({preventScroll:true});}});
    dz.addEventListener('input',e=>{if(e.target.matches('[data-note]')) hote.noter(e.target.value);});
    // Glisser-déposer facultatif : les boutons restent l'alternative complète.
    dz.addEventListener('dragstart',e=>{const w=e.target.closest?.('[data-worker]');if(w&&!verrou()) e.dataTransfer.setData('text/plain',w.dataset.worker);});
    dz.addEventListener('dragover',e=>{const z=e.target.closest?.('[data-poste]');if(z&&!verrou()){e.preventDefault();z.classList.add('cible');}});
    dz.addEventListener('dragleave',e=>e.target.closest?.('[data-poste]')?.classList.remove('cible'));
    dz.addEventListener('drop',e=>{
      const z=e.target.closest?.('[data-poste]'), id=+e.dataTransfer.getData('text/plain');
      if(!z||!id||verrou()||vu<3) return;
      e.preventDefault();if(etat.do('move',id,z.dataset.poste)) modifie();afficher();
    });
    afficher();
    return {etat};
  }
  DZ.ui={monter};
})(typeof window!=='undefined'?window:globalThis);
