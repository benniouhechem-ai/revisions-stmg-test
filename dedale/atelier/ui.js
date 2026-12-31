/* 3 · Interface de jeu : commandes, panneaux et déroulement. La scène (scene.js) dessine, le moteur calcule. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const {moteur:M,dialogues:D,ressources:A,animations:N,scene:S}=DZ;
  const POSTE={decoupe:'Découpe',assemblage:'Assemblage',finition:'Finition'};
  const ZONES={stock:'Matières',decoupe:'Découpe',assemblage:'Assemblage',finition:'Finition',expedition:'Expédition'};
  const PORTRAIT={accueil:'directeur-accueil',explique:'directeur-explication',inquiet:'directeur-inquietude',bravo:'directeur-satisfaction'};
  const FIN_CHARGE=2.6, FIN_VOLET=.7, FIN_DEPART=1.6;
  const CSS=`
.dz.dz{--nuit:#14213a;color:var(--nuit);max-width:1280px;margin:0 auto;text-align:left;line-height:1.4;position:relative}
.dz *{box-sizing:border-box}
.dz.dz button{font:inherit;font-weight:700;min-height:44px;min-width:44px;margin:0;padding:6px 10px;border:2px solid #243a5e;border-radius:12px;background:#fff;color:#14213a;cursor:pointer;line-height:1.2;width:auto}
.dz.dz button:disabled{opacity:.4;cursor:default}
.dz.dz button.dz-go{background:#c2410c;border-color:#c2410c;color:#fff;font-size:1.1rem}
.dz.dz button[aria-pressed=true]{background:#14213a;color:#fff;border-color:#f2b705}
.dz.dz button:focus-visible,.dz.dz select:focus-visible,.dz.dz textarea:focus-visible,.dz.dz summary:focus-visible,.dz [tabindex]:focus-visible{outline:3px solid #2f80ed;outline-offset:2px}
.dz.dz [hidden]{display:none!important}
.dz.dz label{display:block;background:none;padding:0;margin:8px 0}
.dz.dz textarea,.dz.dz select{width:100%;font:inherit}
.dz h2{font-size:1.15rem;margin:0 0 6px}.dz h3{font-size:1rem;margin:0}
.dz p{margin:4px 0}.dz small{display:block;font-size:.8rem}
.dz-bandeau{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;background:#14213a;color:#fff;border-radius:14px 14px 0 0;padding:6px;text-align:center}
.dz-bandeau b{display:block;font-size:1.2rem}.dz-bandeau span{font-size:.72rem;display:block}.dz-bandeau .alerte b{color:#ffb4a2}
.dz.dz .dz-jour{display:block;width:100%;height:8px;margin:0;accent-color:#c2410c}
.dz-vues{display:flex;gap:4px;padding:4px 0;overflow-x:auto}.dz.dz .dz-vues button{flex:1 0 auto;padding:4px 8px}
.dz-cadre{position:relative}
.dz-fenetre{position:relative;overflow:hidden;width:100%;aspect-ratio:16/9;background:#1d2b45;border-radius:4px;isolation:isolate;touch-action:pan-y}
.dz-plateau{position:absolute;left:0;top:0;width:1600px;height:900px;transform-origin:0 0}
.dz-anime .dz-plateau{transition:transform .45s ease}
.dz .dz-plein{position:absolute;left:0;top:0;width:1600px;height:900px;max-width:none;pointer-events:none;user-select:none}
.dz-avant{z-index:1000}.dz-sol,.dz-noms{position:absolute;left:0;top:0}.dz-noms{z-index:1100}
.dz-obj{position:absolute;pointer-events:none;background-repeat:no-repeat;background-size:100% 100%}
.dz-anim{background-size:400% 100%}
.dz-vide{position:absolute;border:5px dashed #14213a99;border-radius:50%;background:#ffffff44}
.dz-ouvrier{width:128px;height:192px;background-size:700% 100%}
.dz.dz .dz-prise{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(68px,var(--cible,44px));height:max(180px,var(--cible,44px));min-width:0;min-height:0;border:0;background:none;padding:0;pointer-events:auto;border-radius:30px}
.dz.dz .dz-prise[aria-pressed=true]{background:none}
.dz-ouvrier.choisi{filter:drop-shadow(0 0 3px #f2b705) drop-shadow(0 0 4px #f2b705)}
.dz-num{position:absolute;left:50%;top:6px;transform:translate(-50%,-100%) scale(calc(var(--inv)*.85));transform-origin:50% 100%;background:#14213a;color:#fff;border-radius:11px;font:700 14px/22px system-ui,sans-serif;padding:0 7px;white-space:nowrap}
.dz-num i{font-style:normal;color:#ffd43b;margin-left:3px}.dz-num i.inutile{color:#94a3b8}
.dz-tag,.dz.dz .dz-etiq,.dz.dz button.dz-etiq[aria-pressed]{position:absolute;transform:translate(-50%,-50%) scale(var(--inv));white-space:nowrap;border-radius:10px;color:#fff;background:#14213ae8;font:700 12px/1.25 system-ui,sans-serif;text-align:center}
.dz-tag{padding:3px 8px}.dz-tag.marche{background:#166534ee}.dz-tag.alerte{background:#9a3412ee}.dz-tag.libre{background:#475569ee}
.dz.dz .dz-etiq{padding:4px 10px;min-height:0;min-width:0;border:2px solid #ffffff55}
.dz-etiq b{display:block;font-size:13px}.dz-etiq span{display:block;font-weight:600;opacity:.92}
.dz.dz .dz-etiq.goulot{background:#c2410c;border-color:#ffd43b}
.dz-fenetre.loin .dz-etiq span,.dz-fenetre.loin .dz-tag{display:none}.dz-fenetre.loin .dz-etiq b{font-size:10px}.dz.dz .dz-fenetre.loin .dz-etiq{padding:2px 4px}
.dz-camion{transform-origin:50% 100%}
.dz-couche,.dz-baie{position:absolute;inset:0;background-size:100% 100%}
.dz-baie{clip-path:polygon(62px 119px,181px 141px,181px 297px,62px 270px)}
.dz-colis{position:absolute;width:48px;height:40px;background-size:100% 100%}
.dz-volet{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 119px;clip-path:polygon(62px 119px,181px 141px,181px 297px,62px 270px);background:repeating-linear-gradient(10deg,#d7dde5 0 11px,#aab4c2 11px 14px)}
.dz .surligne{outline:4px solid #f2b705;outline-offset:2px}
.dz.dz .dz-etiq.surligne{outline:calc(3px) solid #f2b705}
.dz-directeur{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;position:relative;z-index:6}
.dz-portrait{width:112px;height:122px;margin:-34px 0 0 6px;background-size:100% auto;background-position:50% 100%;background-repeat:no-repeat;filter:drop-shadow(0 2px 3px #0006)}
.dz-bulle{background:#fff;border:2px solid #14213a;border-radius:4px 18px 18px 18px;padding:8px 12px;margin-top:6px}
.dz-bulle .comment{background:#fff3d6;border-radius:8px;padding:5px 8px;font-size:.88rem}
.dz-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center}
.dz-panneau{background:#fff;border:2px solid #14213a;border-radius:14px;padding:10px;margin:8px 0}
.dz-panneau header{display:flex;justify-content:space-between;align-items:center;gap:8px;background:none;padding:0;margin:0;position:static;color:inherit}
@media(min-width:900px){.dz-cadre>.dz-panneau{position:absolute;z-index:7;top:8px;right:8px;width:300px;max-height:calc(100% - 16px);overflow:auto;margin:0;box-shadow:0 6px 24px #0007}.dz-cadre>.dz-panneau.gauche{right:auto;left:8px}}
.dz-equipe{display:flex;flex-wrap:wrap;gap:4px}
.dz.dz .dz-equipe button{display:flex;align-items:center;gap:4px;padding:0 8px 0 2px}
.dz-vignette{width:34px;height:42px;background-size:700% auto;background-position:0 30%;flex:none}
.dz-machine{border:2px dashed #94a3b8;border-radius:12px;padding:6px;margin-top:8px}
.dz-machine summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700}
.dz-fiche{background:#f1f5f9;border-radius:8px;padding:6px;font-size:.85rem}
.dz-commandes{display:flex;flex-wrap:wrap;gap:6px;background:#14213a;border-radius:0 0 14px 14px;padding:8px;margin-top:6px;color:#fff}
.dz-commandes .dz-go{flex:1 1 220px}
.dz-carte{background:#fff;border:1px solid #cdd8e4;border-radius:16px;padding:12px;margin:10px 0}
.dz-table{overflow-x:auto}.dz.dz table{border-collapse:collapse;width:100%;font-size:.88rem}
.dz.dz td,.dz.dz th{border:1px solid #cdd8e4;padding:5px 7px;text-align:left;background:#fff;color:#14213a}
.dz.dz td,.dz.dz th{overflow-wrap:normal;word-break:normal;hyphens:manual}
.dz.dz [data-carnet] .dz-table table{min-width:620px}
.dz-notions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:0;list-style:none}
.dz-notions li{background:#f1f5f9;border-radius:10px;padding:8px}
.dz-chargement{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;text-align:center;padding:16px}
.dz.dz.immersif{position:fixed;inset:0;z-index:1000;max-width:none;overflow:auto;background:#0f1a2e;padding:6px}
.dz.immersif .dz-cadre,.dz.immersif .dz-bandeau,.dz.immersif .dz-vues,.dz.immersif .dz-commandes,.dz.immersif [data-directeur],.dz.immersif .dz-jour{max-width:max(320px,calc((100vh - 350px)*16/9));margin-left:auto;margin-right:auto}
.dz.immersif>p{display:none}.dz.immersif .dz-carte{max-width:1180px;margin-left:auto;margin-right:auto}
.dz.produit .dz-commande{display:none}
@media(max-width:700px){
 .dz-fenetre{aspect-ratio:4/5;max-height:62vh}.dz-fenetre.ensemble{aspect-ratio:16/9}
 .dz-cadre:has(.dz-panneau:not([hidden])) .dz-fenetre:not(.ensemble){max-height:40vh}
 .dz-vues{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible}
 .dz-bandeau b{font-size:.95rem}.dz-bandeau span{font-size:.62rem}
 .dz-portrait{width:66px;height:72px;margin:-18px 0 0}
 .dz-notions{grid-template-columns:1fr}
}
.dz.calme *{transition:none!important;animation:none!important}
@media(prefers-reduced-motion:reduce){.dz *{transition:none!important;animation:none!important}}`;
  const nb=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2});
  const eur=x=>nb(x)+' €';
  const deux=x=>x==null?'—':x.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const posteDe=k=>M.MACHINES[k].poste;
  const equipe=c=>M.POSTS.map(p=>c.workers.filter(w=>w.post===p).length).join(' / ');
  const equipements=c=>Object.keys(M.MACHINES).filter(k=>c.machines[k].bought).map(k=>M.MACHINES[k].nom+(M.operator(c,k)?'':' (sans opérateur)')).join(', ')||'Aucun';
  const formations=c=>M.POSTS.slice(1).map(p=>{const n=c.workers.filter(w=>w.skill===p).length;return n?n+' '+POSTE[p].toLowerCase():'';}).filter(Boolean).join(', ')||'Aucune';

  function monter(root,hote){
    const etat=DZ.etat.create(hote.saved,hote.persist), s=etat.s;
    const systemeCalme=!!G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const calme=()=>s.reduced||systemeCalme;
    let pas=s.tutorialDone?null:0, vu=s.tutorialDone?99:0, choisi=null, zone=null, lancement=null, pause=false, confirmation=false, immersif=false;
    let bilan=null, dejaCadre=false, messages=[], comparer=[], vue='ensemble', pret=false, dernier={t:0,enCours:false,fin:null};
    root.innerHTML='<div class="dz"><style>'+CSS+'</style><p><small>Simulation · Données fictives · budget pédagogique simplifié</small></p>'+
      '<div class="dz-bandeau" data-zone="bandeau"></div><progress class="dz-jour" max="1" value="0" aria-label="Journée de production de 8 heures"></progress>'+
      '<nav class="dz-vues" aria-label="Zones de l’atelier" data-vues></nav>'+
      '<div class="dz-cadre"><div class="dz-fenetre" data-zone="atelier"><div class="dz-chargement" role="status">Ouverture de l’atelier…</div></div><aside class="dz-panneau" data-panneau hidden></aside></div>'+
      '<div data-directeur></div><div data-confirme></div><div class="dz-commandes" data-zone="lancer" data-commandes></div>'+
      '<div data-bilan></div><div data-carnet></div>'+
      '<section class="dz-carte" data-rapport><h2>Mon rapport à la direction</h2><label>Compare deux de tes organisations et justifie celle que tu retiens<textarea rows="3" maxlength="1800" data-note>'+esc(hote.note)+'</textarea></label>'+
      '<button data-a="terminer">Terminer la simulation</button><p role="status" data-check></p></section></div>';
    const dz=root.querySelector('.dz'), $=q=>dz.querySelector(q), fenetre=$('.dz-fenetre');
    const verrou=()=>!!lancement;
    const scene=S.creer(fenetre,{calme,vivant:()=>dz.isConnected,surGlisser});
    const petit=()=>fenetre.clientWidth<700;

    // Images : on attend leur décodage avant d'ouvrir l'atelier ; une image manquante est signalée.
    Promise.all(A.NOMS_IMAGES.map(n=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok();i.onerror=()=>ko(n);i.src=A.url(n);}))).then(()=>{
      pret=true;$('.dz-chargement').remove();dz.dataset.pret='1';afficher();
    }).catch(n=>{$('.dz-chargement').textContent='Une image de l’atelier n’a pas pu être chargée ('+n+'). Vérifie la connexion puis recharge la page.';});

    function bandeau(c,h,done){
      const r=M.evaluate(c), min=Math.round((8-h)*60);
      $('.dz-bandeau').innerHTML='<div><span>Objectif</span><b>120</b><span>pupitres</span></div>'+
        '<div class="'+(r.remaining<0?'alerte':'')+'"><span>Budget restant</span><b>'+eur(r.remaining)+'</b><span>sur 1 800 €</span></div>'+
        '<div><span>Effectif</span><b>'+r.staff+' / 10</b><span>salariés</span></div>'+
        '<div><span>Temps restant</span><b>'+Math.floor(min/60)+' h '+String(min%60).padStart(2,'0')+'</b><span>sur 8 h</span></div>'+
        '<div><span>Production</span><b data-production>'+done+'</b><span>terminés</span></div>';
    }
    function directeur(){
      let expression, corps;
      if(pas!==null){
        const d=D.tutoriel[pas];expression=d.expression;
        corps='<h3>Le directeur de production · '+(pas+1)+' / '+D.tutoriel.length+'</h3><p aria-live="polite">« '+d.texte+' »</p><p class="comment">'+d.comment+'</p><div class="dz-actions">'+
          '<button data-a="precedent" '+(pas?'':'disabled')+'>← Précédent</button><button data-a="suivant">'+(pas===D.tutoriel.length-1?'À moi de jouer':'Suivant →')+'</button>'+
          (s.tutorialDone?'<button data-a="fermer">Fermer l’aide</button>':'')+'</div>';
      }else{
        const liste=messages.length?messages:[{e:'explique',t:'Observe ton atelier, puis décide. Je reste là si tu veux revoir les explications.'}];
        expression=liste[0].e;
        corps='<div aria-live="polite">'+liste.map(m=>'<p>« '+m.t+' »</p>').join('')+'</div><div class="dz-actions"><button data-a="aide">Aide du directeur</button></div>';
      }
      $('[data-directeur]').innerHTML='<div class="dz-directeur"><div class="dz-portrait" role="img" aria-label="Le directeur de production" data-expression="'+expression+'" style=\'background-image:url("'+A.url(PORTRAIT[expression])+'")\'></div><div class="dz-bulle">'+corps+'</div></div>';
    }
    const quand=(n,html)=>vu>=n?html:'';
    const cleDe=p=>Object.keys(M.MACHINES).find(k=>posteDe(k)===p);
    const vignette=w=>{const e=fenetre.querySelector('[data-worker="'+w.id+'"]'), m=e?+e.dataset.modele:(w.id-1)%10+1;
      return '<span class="dz-vignette" style=\'background-image:url("'+A.url(A.SALARIES[m-1])+'")\'></span>';};

    function panneauSalarie(w){
      const c=s.config, cle=cleDe(w.post), m=c.machines[cle], opere=m.op===w.id;
      const titre='Salarié '+w.id+' · '+POSTE[w.post]+(w.skill?' · formé '+POSTE[w.skill].toLowerCase():'')+(opere?' · opérateur':'');
      return [titre,'<div class="dz-actions" role="group" aria-label="Décisions pour ce salarié">'+
        M.POSTS.filter(p=>p!==w.post).map(p=>'<button data-a="vers" data-p="'+p+'">Déplacer vers '+POSTE[p].toLowerCase()+'</button>').join('')+
        (w.skill?'<button data-a="deformer">Annuler sa formation</button>':M.TRAINED[w.post]?quand(5,'<button data-a="former">Former · 60 € ('+nb(M.MANUAL[w.post])+' → '+nb(M.TRAINED[w.post])+' /h)</button>'):'<small>Aucune formation n’est proposée à la découpe.</small>')+
        (w.skill&&w.skill!==w.post?'<small>Sa formation ne sert pas à ce poste.</small>':'')+
        (m.bought?(opere?'<button data-a="quitter">Arrêter d’utiliser la machine</button>':'<button data-a="operer" data-k="'+cle+'">Utiliser : '+M.MACHINES[cle].nom+'</button>'):'')+
        '<button data-a="retirer">Retirer de l’atelier</button><button data-a="zone" data-z="'+w.post+'">← Le poste</button></div>'];
    }
    function panneauPoste(p){
      const c=s.config, gens=c.workers.filter(w=>w.post===p), cle=cleDe(p), d=M.MACHINES[cle], m=c.machines[cle], op=M.operator(c,cle);
      const cap=M.capacities(c)[M.POSTS.indexOf(p)];
      return [POSTE[p],'<p>Capacité : <b>'+nb(cap)+' /h</b> · '+gens.length+' salarié(s)</p>'+
        '<div class="dz-equipe">'+gens.map(w=>'<button data-a="choisir" data-id="'+w.id+'" data-liste aria-label="Salarié '+w.id+(w.skill?', formé':'')+(op?.id===w.id?', opérateur':'')+'">'+vignette(w)+w.id+(w.skill?' ★':'')+(op?.id===w.id?' ⚙':'')+'</button>').join('')+'</div>'+
        quand(3,'<div class="dz-actions"><button data-a="ajouter" data-p="'+p+'">+ Salarié · 160 €</button></div>')+
        quand(4,'<div class="dz-machine" data-m="'+cle+'"><b>'+d.nom+'</b>'+
          '<details><summary>Fiche · '+d.prix+' €</summary><div class="dz-fiche">Fonction : '+d.fonction+'<br>Poste : '+POSTE[d.poste]+'<br>Prix : '+d.prix+' €<br>Capacité : '+d.capacite+' /h avec opérateur, 0 sans<br>Opérateur nécessaire : 1 salarié<br>Limites : '+d.limite+'</div></details>'+
          '<div class="dz-actions">'+(m.bought?'<small>'+(op?'Opérateur : salarié '+op.id:'⚠ Sans opérateur : inactive')+'</small>'+(op?'':'<button data-a="affecter" data-k="'+cle+'">Affecter un opérateur</button>')+'<button data-a="vendre" data-k="'+cle+'">Retirer la machine</button>':'<button data-a="acheter" data-k="'+cle+'">Acheter</button>')+'</div></div>')];
    }
    function panneauStock(){
      const c=s.config;
      const commande=(d,t)=>'<button data-a="panneaux" data-d="'+d+'" aria-label="'+(d>0?'Commander '+d+' panneaux de plus':'Commander '+(-d)+' panneaux de moins')+'" '+((d<0&&!c.panels)||(d>0&&c.panels>=100)?'disabled':'')+'>'+t+'</button>';
      return ['Matières premières','<p>Stock de départ : 80 panneaux · un panneau par pupitre.</p>'+
        quand(6,'<div class="dz-commande"><small>Commande supplémentaire (3 € pièce)</small><p><output><b>'+c.panels+'</b> panneaux · '+eur(c.panels*3)+'</output></p><div class="dz-actions">'+commande(-10,'−10')+commande(-1,'−1')+commande(1,'+1')+commande(10,'+10')+'</div></div>')];
    }
    function panneau(){
      const p=$('[data-panneau]'), w=s.config.workers.find(w=>w.id===choisi), z=w?w.post:zone;
      if(!z||verrou()){p.hidden=true;p.innerHTML='';return;}
      const [titre,corps]=w?panneauSalarie(w):z==='stock'?panneauStock():z==='expedition'?['Expédition','<p>Le camion emporte les pupitres terminés à la fin de la journée. La commande est de <b>120 pupitres</b>.</p>']:panneauPoste(z);
      const ouvert=p.querySelector('details')?.open&&p.dataset.cle===z;
      p.innerHTML='<header><h2>'+titre+'</h2><button data-a="fermerPanneau" aria-label="Fermer le panneau">×</button></header>'+corps;
      p.dataset.cle=z;p.hidden=false;p.classList.toggle('gauche',z==='finition'||z==='expedition'||z==='assemblage');
      if(ouvert) p.querySelector('details').open=true;
    }
    function commandes(){
      const r=M.evaluate(s.config);
      $('[data-confirme]').innerHTML=confirmation?'<section class="dz-carte" data-confirmation tabindex="-1"><h2>Valider ce plan ?</h2><p>Salaires '+eur(r.cost.wages)+' · machines '+eur(r.cost.machines)+' · formation '+eur(r.cost.training)+' · panneaux '+eur(r.cost.panels)+'<br><b>Total engagé : '+eur(r.cost.total)+'</b> · reste '+eur(r.remaining)+'</p>'+
        (r.idleMachines.length?'<p>⚠ Une machine achetée n’a pas d’opérateur.</p>':'')+(r.emptyPosts.length?'<p>⚠ Un poste n’a aucun salarié.</p>':'')+
        '<div class="dz-actions"><button class="dz-go" data-a="confirmer">Confirmer et produire</button><button data-a="revenir">Modifier mon plan</button></div></section>':'';
      const plein='<button data-a="immersif" aria-pressed="'+immersif+'">'+(immersif?'Quitter le plein écran':'⛶ Plein écran')+'</button>';
      $('[data-commandes]').innerHTML=verrou()?'<button data-a="pause">'+(pause?'▶ Reprendre':'⏸ Pause')+'</button><button data-a="abreger">Aller à la fin de la journée</button>'+plein+'<small>La configuration est verrouillée pendant la production.</small>':
        quand(7,'<button class="dz-go" data-a="lancer">▶ Lancer la production</button><button data-a="recommencer">↺ Recommencer la commande</button>'+(s.attempts.length?'<button data-a="resultats">Consulter les résultats</button><button data-a="tentatives">Tentatives précédentes ('+s.attempts.length+')</button>':''))+
        '<button data-a="calme" aria-pressed="'+s.reduced+'">Animation réduite : '+(s.reduced?'oui':'non')+'</button>'+plein;
      $('[data-vues]').innerHTML=['ensemble',...Object.keys(ZONES)].map(z=>'<button data-a="zone" data-z="'+z+'" aria-pressed="'+(petit()?vue===z:z==='ensemble'?!zone:zone===z)+'">'+(ZONES[z]||'Atelier')+'</button>').join('');
    }
    function surligner(){
      dz.querySelectorAll('.surligne').forEach(e=>e.classList.remove('surligne'));
      if(pas===null) return;
      const z=D.tutoriel[pas].zone;
      const cibles={salaries:'[data-a="ajouter"],.dz-equipe',machines:'.dz-machine',stock:'[data-zone="stock"],.dz-commande'}[z]||'[data-zone="'+z+'"]';
      dz.querySelectorAll(cibles).forEach(e=>e.classList.add('surligne'));
    }
    function cadrer(anime){
      const v=petit()?vue:'ensemble';
      fenetre.classList.toggle('dz-anime',!!anime&&pret&&!calme()&&dejaCadre);dejaCadre=pret;
      fenetre.classList.toggle('ensemble',v==='ensemble');
      scene.cadrer(v);
    }
    // Représentation de l'atelier à l'instant t (0 à 1) d'après le moteur ; fin = phase d'expédition.
    function instant(t,enCours,fin){
      dernier={t,enCours,fin};
      const c=s.config, h=8*t, f=M.flow(c,h), r=M.evaluate(c), made=[f.cut,f.built,f.done], avant=M.flow(c,Math.max(0,h-.25));
      const debit=[f.cut-avant.cut,f.built-avant.built,f.done-avant.done].map(x=>Math.max(0,x));
      const fini=t===1;
      let charges=0, camion='quai', volet=0, depart=0;
      if(fini){
        const n=Math.min(f.done,M.R.order), tc=fin??99;
        charges=Math.floor(n*Math.min(1,tc/FIN_CHARGE));
        if(r.success){
          volet=Math.min(1,Math.max(0,(tc-FIN_CHARGE)/FIN_VOLET));
          depart=Math.min(1,Math.max(0,(tc-FIN_CHARGE-FIN_VOLET)/FIN_DEPART));
          if(depart===1) camion='parti'; else if(volet>0) camion='ferme';
        }
      }
      bandeau(c,h,f.done);
      $('.dz-jour').value=t;
      const zones={
        stock:{nom:petit()?'Matières':'Approvisionnement',detail:f.stockLeft+' panneaux'},
        expedition:{nom:'Expédition',detail:camion==='parti'?'Camion parti · '+charges+' livrés'+(f.done>charges?' · '+(f.done-charges)+' en réserve':''):charges?(f.done-charges)+' à quai · '+charges+' chargés':f.done+' pupitres finis'}
      };
      const actifs=[false,false,false];
      M.POSTS.forEach((p,i)=>{
        const attente=i?f.queues[i-1]:0, gens=c.workers.some(w=>w.post===p);
        let texte=gens?nb(f.cap[i])+' /h':'Aucun salarié', goulot=false;
        if(t>0&&gens){
          const matiere=i?made[i-1]-made[i]:f.stockLeft, plein=Math.floor(f.cap[i]*.25+1e-9);
          actifs[i]=enCours&&debit[i]>0;
          if(i===0&&!f.stockLeft) texte='Plus de panneaux';
          else if(i&&!matiere&&debit[i]<plein) texte=debit[i]?'Ralenti : attend des pièces':'En attente de pièces';
          else texte=enCours?'Au travail':'Journée terminée';
          if(attente>=3){texte='Débordé : '+attente+' en attente';goulot=true;}
          if(fini){
            const usage=Math.round(100*made[i]/(8*f.cap[i]||1));
            texte=made[i]+' traités · '+usage+' % utilisé';
            goulot=r.limiting.includes(p)&&r.limiting.length<3&&!r.stockLimited;
          }
        }
        zones[p]={nom:POSTE[p],detail:texte,goulot};
      });
      scene.montrer({config:c,tutoriel:vu,choisi,zones,actifs,charges,camion,volet,depart,
        stocks:{panneaux:f.stockLeft,decoupees:f.queues[0],assembles:f.queues[1],finis:f.done-charges}});
      surligner();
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
      dz.classList.toggle('calme',calme());
      dz.classList.toggle('produit',verrou());
      dz.classList.toggle('immersif',immersif);
      directeur();panneau();commandes();
      instant(bilan&&!verrou()?1:0,false);
      $('[data-bilan]').innerHTML=tableauBilan();
      $('[data-carnet]').innerHTML=carnet();
      cadrer(true);
    }
    function finProduction(){
      const t=lancement.tentative;
      cancelAnimationFrame(lancement.raf);
      lancement=null;pause=false;scene.pause(false);
      bilan=t;comparer=[];vue=M.evaluate(t.config).output?'expedition':'ensemble';
      const r=M.evaluate(t.config);
      messages=D.retour(r,t.config,M.uselessMachines(t.config),M.MACHINES);
      afficher();
      hote.bilan?.();
      $('[data-resultats]').focus({preventScroll:true});
      $('[data-directeur]').scrollIntoView({block:'nearest'});
    }
    // Après la journée : chargement, puis fermeture et départ si la commande est honorée.
    function expedier(){
      if(!lancement) return;
      const r=M.evaluate(s.config), duree=r.success?FIN_CHARGE+FIN_VOLET+FIN_DEPART+.3:FIN_CHARGE+.4;
      if(calme()||!r.output) return finProduction();
      lancement.expedition=true;vue='expedition';cadrer(true);
      let tc=0, avant=null, dessin=-1;
      const tick=now=>{
        if(!lancement||!dz.isConnected) return;
        if(avant!=null&&!pause) tc+=Math.min(.1,(now-avant)/1000);
        avant=now;
        if(tc>=duree) return finProduction();
        if(!pause&&tc-dessin>.05){dessin=tc;instant(1,false,tc);}
        lancement.raf=requestAnimationFrame(tick);
      };
      instant(1,false,0);lancement.raf=requestAnimationFrame(tick);
    }
    function produire(){
      const r=M.evaluate(s.config);
      confirmation=false;
      if(!r.launchable){messages=[{e:'inquiet',t:D.blocage(r)}];return afficher();}
      etat.record();
      bilan=null;choisi=null;zone=null;vue='ensemble';messages=[{e:'explique',t:'La journée commence. Observe où les pièces circulent et où elles s’accumulent.'}];
      lancement={tentative:s.attempts.at(-1)};
      afficher();
      $('.dz-bandeau').scrollIntoView({block:'start'});
      lancement.anim=N.cycle({reduit:calme(),vivant:()=>dz.isConnected,image:t=>instant(t,!calme()&&t<1),fin:expedier});
      $('[data-a="pause"]').focus({preventScroll:true});
    }
    const modifie=()=>{bilan=null;confirmation=false;messages=[];};
    function surGlisser(id,u,v){
      if(verrou()||vu<3) return;
      const w=s.config.workers.find(w=>w.id===id);if(!w) return;
      const cle=Object.keys(M.MACHINES).find(k=>s.config.machines[k].bought&&Math.hypot(u-A.PLAN.machines[k].operateur[0],v+40-A.PLAN.machines[k].operateur[1])<85);
      if(cle){etat.do('move',id,posteDe(cle));if(etat.do('operate',id,cle)!==false) modifie();}
      else{
        const cibles=M.POSTS.map(p=>[p,...A.PLAN.centres[p]]);
        fenetre.querySelectorAll('.dz-etabli:not([hidden])').forEach(e=>cibles.push([e.dataset.post,parseFloat(e.style.left)+150,parseFloat(e.style.top)+120]));
        const p=cibles.map(([p,x,y])=>[p,Math.hypot(u-x,v+60-y)]).sort((a,b)=>a[1]-b[1])[0][0];
        if(etat.do('move',id,p)!==false) modifie();
      }
      choisi=null;afficher();
    }
    function agir(b){
      const a=b.dataset.a, id=choisi;
      if(a==='terminer'){$('[data-check]').textContent=hote.terminer(s.attempts);return;}
      if(a==='immersif'){immersif=!immersif;dz.classList.toggle('immersif',immersif);commandes();cadrer(false);$('[data-a="immersif"]').focus({preventScroll:true});return;}
      if(a==='pause'){pause=!pause;lancement.anim.pause(pause);scene.pause(pause);b.textContent=pause?'▶ Reprendre':'⏸ Pause';return;}
      if(a==='abreger') return lancement.expedition?finProduction():(lancement.anim.stop(),finProduction());
      if(a==='zone'&&verrou()){vue=b.dataset.z;commandes();cadrer(true);return;}
      if(verrou()||!pret) return;
      let cible=null;
      if(a==='suivant'||a==='precedent'||a==='aide'){
        if(a==='suivant'&&pas===D.tutoriel.length-1){pas=null;vu=99;zone=null;vue='ensemble';etat.set('tutorialDone',true);}
        else{
          pas=a==='aide'?0:a==='precedent'?Math.max(0,pas-1):pas+1;
          vu=Math.max(vu,pas);choisi=null;
          // Le panneau utile à l'explication s'ouvre de lui-même.
          zone={postes:null,salaries:'decoupe',machines:'decoupe',stock:'stock'}[D.tutoriel[pas].zone]??null;
          vue=zone||'ensemble';
        }
      }else if(a==='fermer'){pas=null;zone=null;vue='ensemble';}
      else if(a==='zone'){
        const z=b.dataset.z;choisi=null;
        zone=z==='ensemble'?null:z;vue=z;
        cible='[data-vues] [data-z="'+z+'"]';
      }else if(a==='fermerPanneau'){cible='[data-vues] [data-z="'+(zone||'ensemble')+'"]';choisi=null;zone=null;}
      else if(a==='choisir'){
        if(b.dataset.glisse){delete b.dataset.glisse;return;}
        const w=s.config.workers.find(w=>w.id===+b.dataset.id);
        choisi=choisi===w.id&&!('liste' in b.dataset)?null:w.id;zone=w.post;
        cible=choisi?'[data-panneau] button[data-a="vers"]':'[data-worker="'+w.id+'"] button';
      }
      else if(a==='lancer'){
        const r=M.evaluate(s.config);
        if(r.launchable){confirmation=true;choisi=null;zone=null;cible='[data-confirmation]';}else messages=[{e:'inquiet',t:D.blocage(r)}];
      }else if(a==='revenir'){confirmation=false;cible='[data-a="lancer"]';}
      else if(a==='confirmer') return produire();
      else if(a==='recommencer'){etat.do('reset');modifie();choisi=null;zone=null;vue='ensemble';cible='[data-a="lancer"]';}
      else if(a==='resultats'){bilan=bilan||s.attempts.at(-1);if(bilan) hote.bilan?.();cible='[data-resultats]';}
      else if(a==='tentatives') cible='[data-journal] h2';
      else if(a==='calme'){etat.set('reduced',!s.reduced);cible='[data-a="calme"]';}
      else {
        modifie();
        if(a==='ajouter'){
          const n=etat.do('add',b.dataset.p);
          if(n===false) messages=[{e:'inquiet',t:'Dix salariés au maximum : l’atelier ne peut pas en accueillir davantage.'}];
          cible='[data-a="ajouter"][data-p="'+b.dataset.p+'"]';
        }else if(a==='vers'){etat.do('move',id,b.dataset.p);zone=b.dataset.p;vue=zone;cible='[data-panneau] button[data-a="vers"]';}
        else if(a==='retirer'){etat.do('remove',id);choisi=null;cible='[data-a="ajouter"]';}
        else if(a==='former'){etat.do('train',id);cible='[data-a="deformer"]';}
        else if(a==='deformer'){etat.do('untrain',id);cible='[data-a="former"]';}
        else if(a==='operer'){etat.do('operate',id,b.dataset.k);cible='[data-a="quitter"]';}
        else if(a==='quitter'){etat.do('leave',id);cible='[data-a="operer"]';}
        else if(a==='acheter'){etat.do('buy',b.dataset.k);cible='[data-a="affecter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='vendre'){etat.do('sell',b.dataset.k);cible='[data-a="acheter"][data-k="'+b.dataset.k+'"]';}
        else if(a==='affecter'){
          const w=s.config.workers.find(w=>w.post===posteDe(b.dataset.k));
          if(w){etat.do('operate',w.id,b.dataset.k);cible='[data-a="vendre"][data-k="'+b.dataset.k+'"]';}
          else messages=[{e:'inquiet',t:'Il faut d’abord un salarié à ce poste pour faire fonctionner la machine.'}];
        }else if(a==='panneaux'){etat.do('panels',s.config.panels+ +b.dataset.d);cible='[data-a="panneaux"][data-d="'+b.dataset.d+'"]';}
      }
      afficher();
      if(['suivant','precedent','aide'].includes(a)) cible='[data-a="'+(pas===null?'aide':a==='precedent'&&pas?'precedent':'suivant')+'"]';
      if(cible){const e=$(cible);if(e&&!e.disabled){e.focus({preventScroll:true});if(/resultats|journal|confirmation/.test(cible)) e.scrollIntoView({block:'center'});}}
    }
    dz.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b&&!b.disabled) agir(b);});
    dz.addEventListener('keydown',e=>{if(e.key==='Escape'){if(choisi||zone){choisi=null;zone=null;afficher();}else if(immersif){immersif=false;afficher();}}});
    dz.addEventListener('change',e=>{if(e.target.dataset.comparer!==undefined){comparer[+e.target.dataset.comparer]=+e.target.value;$('[data-carnet]').innerHTML=carnet();$('[data-comparer="'+e.target.dataset.comparer+'"]').focus({preventScroll:true});}});
    dz.addEventListener('input',e=>{if(e.target.matches('[data-note]')) hote.noter(e.target.value);});
    let taille='';
    new ResizeObserver(()=>{const t=fenetre.clientWidth+'x'+fenetre.clientHeight;if(t!==taille){taille=t;cadrer(false);}}).observe(fenetre);
    afficher();
    return {etat};
  }
  DZ.ui={monter};
})(typeof window!=='undefined'?window:globalThis);
