/* 5 · Ressources graphiques provisoires et manifeste.
   Atlas : renseigner `src` (chemin ou data:) remplace le dessin provisoire ; `srcEtats` permet une image par état.
   Aucune autre partie du code ne dessine. Les textes restent hors des images. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const svg=(w,h,body)=>'<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+body+'</svg>';
  const perso=(shirt,hat,extra='')=>'<ellipse cx="24" cy="61" rx="15" ry="3" fill="#0002"/><rect x="16" y="46" width="6" height="15" fill="#243a5e"/><rect x="26" y="46" width="6" height="15" fill="#243a5e"/><rect x="11" y="27" width="26" height="23" rx="9" fill="'+shirt+'"/><circle cx="24" cy="18" r="11" fill="#e8b48c"/><path d="M12 15q12-18 24 0z" fill="'+hat+'"/><circle cx="20" cy="19" r="1.4" fill="#222"/><circle cx="28" cy="19" r="1.4" fill="#222"/>'+extra;
  const bouche={accueil:'M19 24q5 4 10 0',explique:'M20 24h8',inquiet:'M19 26q5-4 10 0',bravo:'M18 23q6 8 12 0z'};
  const planche=(x,y,c,s)=>'<rect x="'+x+'" y="'+y+'" width="20" height="5" rx="1" fill="'+c+'" stroke="'+s+'"/>';
  const R={
    'decor.atelier':{fonction:'Fond de la zone de production',format:'SVG ou WebP',taille:'1200×600',transparence:'Non',ancrage:'centre',zone:'Couvre les cinq zones ; bords recadrables',etats:['normal'],anim:'Statique. Contraste faible sous les textes.',
      draw:()=>svg(120,60,'<rect width="120" height="60" fill="#e7edf3"/><path d="M0 12h120M20 0v12M60 0v12M100 0v12" stroke="#cfd9e4"/><rect y="46" width="120" height="14" fill="#d5dee8"/>')},
    'directeur':{fonction:'Guide pédagogique permanent',format:'SVG, WebP ou PNG',taille:'256×256',transparence:'Oui',ancrage:'centre bas',zone:'Fixe, à gauche de la bulle',etats:['accueil','explique','inquiet','bravo'],anim:'Une image par état, sans texte.',
      draw:e=>svg(48,64,perso('#14213a','#8b5cf6','<rect x="22" y="28" width="4" height="14" fill="#c2410c"/><path d="'+(bouche[e]||bouche.explique)+'" stroke="#7a2e12" stroke-width="1.6" fill="none"/>'))},
    'salarie':{fonction:'Salarié à un poste',format:'SVG, WebP ou PNG',taille:'96×128',transparence:'Oui',ancrage:'centre bas (pieds)',zone:'Zone « équipe » des trois postes ; se déplace entre elles',etats:['attente','travail','operateur'],anim:'Le code anime apparition, déplacement et balancement pendant le travail.',
      draw:e=>svg(48,64,perso('#2563a8','#f2b705',e==='operateur'?'<circle cx="38" cy="36" r="7" fill="#43546f"/><circle cx="38" cy="36" r="2.5" fill="#fff"/>':''))},
    'salarie.forme':{fonction:'Salarié formé (identifiable)',format:'SVG, WebP ou PNG',taille:'96×128',transparence:'Oui',ancrage:'centre bas (pieds)',zone:'Identique au salarié',etats:['attente','travail','operateur'],anim:'Doit se distinguer sans la couleur seule (étoile, forme).',
      draw:e=>svg(48,64,perso('#15803d','#fff','<path d="M37 26l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#facc15" stroke="#854d0e"/>'+(e==='operateur'?'<circle cx="9" cy="36" r="6" fill="#43546f"/>':'')))},
    'poste':{fonction:'Plan de travail de chaque poste',format:'SVG ou WebP',taille:'320×80',transparence:'Oui',ancrage:'centre bas',zone:'Sous l’équipe',etats:['decoupe','assemblage','finition'],anim:'Statique.',
      draw:e=>svg(160,30,'<rect x="4" y="6" width="152" height="8" rx="2" fill="#8a5a2b"/><path d="M14 14v14M146 14v14" stroke="#5b3a1a" stroke-width="5"/>'+(e==='decoupe'?planche(66,1,'#c99355','#8a5a2b'):e==='assemblage'?'<path d="M66 6V0h30v6" stroke="#64748b" stroke-width="3" fill="none"/>':'<circle cx="80" cy="3" r="3" fill="#94a3b8"/>'))},
    'machine.scie':{fonction:'Machine A, découpe',format:'SVG, WebP ou PNG',taille:'256×192',transparence:'Oui',ancrage:'centre bas',zone:'Emplacement machine de la découpe',etats:['absente','inactive','active'],anim:'Le code fait vibrer la machine active.',
      draw:e=>svg(80,60,'<rect x="6" y="24" width="68" height="32" rx="6" fill="#43546f"/><circle class="dz-spin" cx="40" cy="22" r="17" fill="#cbd5e1"/><path class="dz-spin" d="M40 3v38M21 22h38M27 9l26 26M53 9L27 35" stroke="#64748b" stroke-width="2"/><circle cx="16" cy="44" r="5" fill="'+(e==='active'?'#4ade80':'#f87171')+'"/>')},
    'machine.station':{fonction:'Machine B, assemblage assisté',format:'SVG, WebP ou PNG',taille:'256×192',transparence:'Oui',ancrage:'centre bas',zone:'Emplacement machine de l’assemblage',etats:['absente','inactive','active'],anim:'Le code fait vibrer la machine active.',
      draw:e=>svg(80,60,'<rect x="6" y="40" width="68" height="16" rx="4" fill="#b9671a"/><path d="M16 40V10h48v30" stroke="#43546f" stroke-width="7" fill="none"/><path d="M40 12v18l-7 6M40 30l7 6" stroke="#1e293b" stroke-width="4" fill="none"/><circle cx="16" cy="48" r="4" fill="'+(e==='active'?'#4ade80':'#f87171')+'"/>')},
    'machine.ponceuse':{fonction:'Machine C, ponceuse',format:'SVG, WebP ou PNG',taille:'256×192',transparence:'Oui',ancrage:'centre bas',zone:'Emplacement machine de la finition',etats:['absente','inactive','active'],anim:'Le code fait vibrer la machine active.',
      draw:e=>svg(80,60,'<path d="M20 22q20-18 40 0v18H20z" fill="#47539b"/><rect x="12" y="40" width="56" height="12" rx="5" fill="#1e293b"/><circle cx="40" cy="28" r="5" fill="'+(e==='active'?'#4ade80':'#f87171')+'"/>')},
    'panneau':{fonction:'Panneau brut (une vignette = 5 pièces)',format:'SVG ou PNG',taille:'64×24',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Stock et flux avant découpe',etats:['normal'],anim:'Empilable ; circule horizontalement ou verticalement.',draw:()=>svg(22,8,planche(1,1,'#c99355','#8a5a2b'))},
    'piece.decoupee':{fonction:'Pièces découpées en attente',format:'SVG ou PNG',taille:'64×24',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Devant l’assemblage et flux',etats:['normal'],anim:'Empilable.',draw:()=>svg(22,8,'<path d="M1 1h9v6H1zM12 1h9v6h-9z" fill="#e0b074" stroke="#8a5a2b"/>')},
    'pupitre.assemble':{fonction:'Pupitres assemblés en attente',format:'SVG ou PNG',taille:'64×48',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Devant la finition et flux',etats:['normal'],anim:'Empilable.',draw:()=>svg(22,16,'<path d="M2 3h18v4H2zM4 7v8M18 7v8" stroke="#5b3a1a" stroke-width="2" fill="#d6c3a5"/>')},
    'pupitre.fini':{fonction:'Pupitres terminés',format:'SVG ou PNG',taille:'64×48',transparence:'Oui',ancrage:'coin inférieur gauche',zone:'Stock de produits finis',etats:['normal'],anim:'Apparition progressive.',draw:()=>svg(22,16,'<path d="M2 3h18v4H2z" fill="#a16207" stroke="#5b3a1a"/><path d="M4 7v8M18 7v8" stroke="#14213a" stroke-width="2"/>')},
    'zone.stockage':{fonction:'Rayonnage des deux stocks',format:'SVG ou WebP',taille:'240×240',transparence:'Oui',ancrage:'centre bas',zone:'Arrière-plan des zones de stock',etats:['matieres','finis'],anim:'Statique.',draw:()=>svg(40,40,'<path d="M3 3v34M37 3v34M3 14h34M3 26h34M3 37h34" stroke="#94a3b8" stroke-width="1.5" fill="none"/>')},
    'flux':{fonction:'Repère de circulation entre zones',format:'SVG',taille:'48×48',transparence:'Oui',ancrage:'centre',zone:'Entre deux zones ; pivoté de 90° sur téléphone',etats:['arret','marche'],anim:'La vitesse des pièces suit le débit réel.',draw:()=>svg(24,24,'<path d="M3 12h16M13 6l6 6-6 6" stroke="#64748b" stroke-width="3" fill="none"/>')}
  };
  function image(id,etat){
    const r=R[id], src=r.srcEtats?.[etat]||r.src;
    return '<span class="dz-img" data-res="'+id+'" data-etat="'+(etat||'normal')+'">'+(src?'<img alt="" src="'+src+'">':r.draw(etat))+'</span>';
  }
  DZ.ressources={manifeste:R,image};
  if(typeof module!=='undefined') module.exports=DZ.ressources;
})(typeof window!=='undefined'?window:globalThis);
