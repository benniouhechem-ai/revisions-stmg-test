/* 6 · Dialogues du directeur et rétroactions. Aucun texte dans les images. */
(function(G){
  const DZ=G.DZ=G.DZ||{};
  const tutoriel=[
    {zone:'atelier',expression:'accueil',texte:'Bienvenue chez ÉduMobilier ! Notre entreprise fabrique du mobilier scolaire. Aujourd’hui, je te confie la responsabilité de notre atelier de production.',comment:'Voici ton atelier. Le bouton « Suivant » te fait avancer.'},
    {zone:'bandeau',expression:'explique',texte:'Nous devons fabriquer 120 pupitres en huit heures. Tu disposes d’un budget de 1 800 €. Ton objectif est de trouver une organisation permettant de respecter ces trois contraintes.',comment:'Le bandeau suit ton objectif, ton budget restant, ton effectif, le temps et la production.'},
    {zone:'postes',expression:'explique',texte:'Chaque pupitre passe par trois postes : la découpe, l’assemblage et la finition. Si un poste travaille trop lentement, toute notre production est ralentie.',comment:'La capacité affichée sur un poste indique ce qu’il peut traiter en une heure.'},
    {zone:'salaries',expression:'explique',texte:'Nous disposons actuellement de six salariés. Tu peux modifier l’effectif et répartir les salariés entre les différents postes. Attention, chaque salarié représente un coût.',comment:'« + Salarié » en ajoute un (160 € pour la journée). Touche un salarié pour le déplacer ou le retirer. À la souris, tu peux aussi le faire glisser.'},
    {zone:'machines',expression:'inquiet',texte:'Tu peux investir dans des machines. Mais chaque machine est spécialisée dans une tâche précise. Acheter une machine inutile gaspillerait notre budget.',comment:'Ouvre la fiche d’une machine, achète-la, puis désigne son opérateur. Sans opérateur, elle ne produit rien.'},
    {zone:'salaries',expression:'explique',texte:'Tu peux également former certains salariés. Ils deviendront plus efficaces. Dans certaines situations, former un salarié est plus intéressant qu’acheter une machine.',comment:'Touche un salarié de l’assemblage ou de la finition, puis « Former » (60 €). Une étoile le distingue.'},
    {zone:'stock',expression:'explique',texte:'Nous avons 80 panneaux en stock. Chaque pupitre nécessite un panneau. Tu peux commander des panneaux supplémentaires, mais ils seront déduits de ton budget.',comment:'Règle la commande dans la zone du stock : 3 € par panneau, 100 au maximum.'},
    {zone:'lancer',expression:'accueil',texte:'Tu connais maintenant les ressources disponibles. Organise ton atelier, vérifie tes dépenses et lance la production lorsque tu es prêt.',comment:'« Lancer la production » ouvre une confirmation. Pendant le cycle, tu peux mettre en pause, mais plus rien modifier. « Aide du directeur » rejoue ces explications.'}
  ];
  const NOMS={decoupe:'la découpe',assemblage:'l’assemblage',finition:'la finition'};
  const blocage=r=>r.errors.includes('budget')?'Nos dépenses dépassent le budget de '+(-r.remaining)+' €. Je ne peux pas valider ce plan : à quoi peux-tu renoncer ?':
    r.errors.includes('effectif')?'Dix salariés au maximum : l’atelier ne peut pas en accueillir davantage.':'La commande de panneaux n’est pas possible.';
  // Deux messages au plus, choisis d'après le résultat réel. Aucune combinaison n'est donnée.
  function retour(r,c,inutiles,machines){
    const out=[];
    if(r.emptyPosts.length) out.push({e:'inquiet',t:'Personne ne travaille à '+r.emptyPosts.map(p=>NOMS[p]).join(' ni à ')+' : aucun pupitre ne peut traverser l’atelier.'});
    if(r.idleMachines.length) out.push({e:'inquiet',t:'La '+machines[r.idleMachines[0]].nom.toLowerCase()+' est payée, mais personne ne la fait fonctionner. Un équipement a besoin de travail pour produire.'});
    if(r.success) out.push({e:'bravo',t:'Bravo ! La commande est prête dans les délais et notre budget est respecté. Pourrais-tu obtenir le même résultat en mobilisant moins de ressources ?'});
    else if(!r.emptyPosts.length){
      if(r.stockLimited) out.push({e:'inquiet',t:'Notre atelier pourrait produire davantage, mais nous manquons de panneaux. Comment pourrais-tu résoudre ce problème ?'});
      else {
        const p=r.limiting[0], i=['decoupe','assemblage','finition'].indexOf(p);
        out.push({e:'explique',t:r.limiting.length===3?'Les trois postes avancent au même rythme, mais trop lentement pour la commande. Comment augmenter leur capacité sans dépasser le budget ?':
          (i>0?'Observe les pièces qui s’accumulent devant '+NOMS[p]+'. ':'')+'Ce qui nous freine : '+r.limiting.map(x=>NOMS[x]).join(' et ')+'. Comment pourrais-tu rééquilibrer notre atelier ?'});
      }
    }
    if(!r.success&&!r.stockLimited&&r.stock<120&&!r.emptyPosts.length) out.push({e:'inquiet',t:'Regarde aussi la réserve : avec '+r.stock+' panneaux, même un atelier plus rapide ne livrerait pas 120 pupitres.'});
    else if(inutiles.length) out.push({e:'inquiet',t:'La '+machines[inutiles[0]].nom.toLowerCase()+' nous a coûté de l’argent, mais elle n’a pas augmenté notre production globale. Était-ce le bon investissement ?'});
    else if(c.workers.some(w=>w.skill===w.post)) out.push({e:'explique',t:'Grâce à la formation, des salariés réalisent davantage de pupitres en une heure. Nous avons amélioré leur productivité.'});
    return out.slice(0,2);
  }
  // Notions reliées aux décisions réellement prises.
  function notions(r,c,operes){
    const formes=c.workers.filter(w=>w.skill).length, achats=Object.values(c.machines).filter(m=>m.bought).length;
    return [
      ['Facteur travail',r.staff+' salarié(s), soit '+r.hours+' heures de travail mobilisées.'],
      ['Facteur capital',achats?achats+' machine(s) achetée(s), dont '+operes.length+' en service.':'Aucune machine : tu as produit avec les équipements manuels existants.'],
      ['Combinaison productive','Tu as associé '+r.staff+' salarié(s), '+operes.length+' machine(s) en service et '+r.stock+' panneaux.'],
      ['Substitution',operes.includes('scie')?'La scie fait à la place de plusieurs personnes une partie de la découpe : du capital remplace du travail.':'Tu n’as pas remplacé de travail de découpe par du capital.'],
      ['Complémentarité',operes.length?'Chaque machine en service a eu besoin d’un opérateur : capital et travail sont employés ensemble.':achats?'Sans opérateur, le capital acheté n’a rien produit.':'Aucune machine à associer au travail cette fois.'],
      ['Capital humain',formes?formes+' salarié(s) formé(s) : des compétences acquises qui peuvent relever la cadence.':'Aucune formation dans cette tentative.'],
      ['Productivité',r.productivity==null?'Non calculable sans heures de travail.':r.output+' pupitres ÷ '+r.hours+' heures = '+r.productivity.toFixed(2).replace('.',',')+' pupitre(s) par heure de travail.'],
      ['Arbitrage économique',r.success?'La commande est honorée avec '+r.cost.total+' € : d’autres choix peuvent coûter moins ou mobiliser moins d’heures.':'Il reste à choisir quoi dépenser en plus, et à quoi renoncer, pour atteindre 120 pupitres.']
    ];
  }
  DZ.dialogues={tutoriel,blocage,retour,notions,NOMS};
  if(typeof module!=='undefined') module.exports=DZ.dialogues;
})(typeof window!=='undefined'?window:globalThis);
