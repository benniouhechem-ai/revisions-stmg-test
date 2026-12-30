/* 5 · Ressources graphiques (lot Atlas M012) et implantation. Aucun texte dans les images ; aucun calcul économique ici. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const SALARIES=Array.from({length:10},(_,i)=>'salarie-'+String(i+1).padStart(2,'0'));
  const NOMS_IMAGES=['decor-permanent','premier-plan',...SALARIES,
    'directeur-accueil','directeur-explication','directeur-inquietude','directeur-satisfaction',
    'etabli-decoupe','etabli-assemblage','etabli-finition',
    'scie-corps','scie-animation','station-assemblage-corps','station-assemblage-animation','ponceuse-corps','ponceuse-animation',
    'panneaux','pieces-decoupees','chariot-pupitres','pupitre-fini','camion-arriere','camion-avant'];
  // Hôte : window.DZ_IMAGES (table nom → URL, page autonome) ou window.DZ_BASE (dossier).
  const url=n=>(G.DZ_IMAGES&&G.DZ_IMAGES[n])||(G.DZ_BASE??'m009/atelier/')+n+'.webp';
  // Plateau 1600 × 900. Ancre = milieu du bord bas ; salariés = point d'appui (96,278) de la case.
  const grille=(x,y,cols,n,dx,dy)=>Array.from({length:n},(_,i)=>[x+(i%cols)*dx,y+Math.floor(i/cols)*dy]);
  const PLAN={
    etablis:{decoupe:[220,635],assemblage:[610,720],finition:[1170,450]},
    machines:{
      scie:{image:'scie',x:435,y:520,w:373.33,h:266.67,operateur:[300,559],nom:[455,255]},
      station:{image:'station-assemblage',x:900,y:620,w:226.67,h:240,operateur:[785,628],nom:[915,368]},
      ponceuse:{image:'ponceuse',x:900,y:410,w:180,h:260,operateur:[800,424],nom:[900,152]}
    },
    // Deux salariés par établi, placés derrière lui (décalage depuis le milieu du bord bas).
    places:{decoupe:[[-45,-33],[42,-29]],assemblage:[[-48,-46],[45,-44]],finition:[[-54,-56],[46,-58]]},
    // Établis de renfort : mêmes images, ajoutés quand un poste dépasse deux salariés.
    // Quatre emplacements suffisent : avec dix salariés au plus, il n'en faut jamais davantage.
    renforts:[[420,748],[848,818],[700,420],[1092,752]],
    preferences:{decoupe:[0,2,1,3],assemblage:[1,3,0,2],finition:[2,3,1,0]},
    centres:{stock:[170,400],decoupe:[350,600],assemblage:[780,680],finition:[1100,450],expedition:[1300,600]},
    etiquettes:{stock:[165,222],decoupe:[205,700],assemblage:[640,815],finition:[1290,480],expedition:[1275,745]},
    // Stocks : au plus 9 vignettes (18 pour les pupitres finis) ; le nombre exact est toujours écrit.
    stocks:{
      panneaux:{image:'panneaux',par:20,echelle:.68,places:grille(92,318,3,9,92,62)},
      decoupees:{image:'pieces-decoupees',par:20,echelle:.56,places:grille(545,500,3,9,78,42)},
      assembles:{image:'chariot-pupitres',par:20,echelle:.62,places:grille(1060,540,3,9,-20,38).map(([x,y],i)=>[x+(i%3)*64,y])},
      finis:{image:'pupitre-fini',par:10,echelle:.56,places:grille(1290,548,6,18,44,36)}
    },
    camion:{x:1435,y:450,echelle:.68},
    vues:{ensemble:[800,450,1600],stock:[240,380,520],decoupe:[350,540,640],assemblage:[770,610,620],finition:[1060,420,600],expedition:[1340,500,560]}
  };
  // Établis et places de travail des salariés manuels, déduits de la seule organisation.
  function implantation(config,operateurs){
    const postes=['decoupe','assemblage','finition'], pris=new Set(), etablis=[], places=new Map();
    for(const p of postes){
      const manuels=config.workers.filter(w=>w.post===p&&!operateurs.has(w.id));
      const liste=[PLAN.etablis[p]];
      for(let k=1;k<Math.ceil(manuels.length/2);k++){
        const i=PLAN.preferences[p].find(i=>!pris.has(i));pris.add(i);liste.push(PLAN.renforts[i]);
      }
      liste.forEach(([x,y],k)=>etablis.push({post:p,x,y,renfort:k>0}));
      manuels.forEach((w,n)=>{const [x,y]=liste[n>>1],[dx,dy]=PLAN.places[p][n%2];places.set(w.id,[x+dx,y+dy]);});
    }
    return {etablis,places};
  }
  DZ.ressources={SALARIES,NOMS_IMAGES,url,PLAN,implantation};
  if(typeof module!=='undefined') module.exports=DZ.ressources;
})(typeof window!=='undefined'?window:globalThis);
