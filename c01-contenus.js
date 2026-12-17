/* ÉduVision — Première STMG, I.1. Situations et données intégralement fictives. */
(() => {
  'use strict';
  const b=(titre,texte)=>({titre,texte});
  const d=(enonce,options,reponse,explication)=>({enonce,options,reponse,explication});
  const lecon=(i,titre,objectif,alt,essentiel,pratique,expert,defis)=>({id:'c01-l0'+i,titre,objectif,visuel:'c01-visuel-'+i+'.svg',alt,essentiel,pratique,expert,defis});
  const lecons=[
    lecon(1,'Les besoins','Distinguer ce que l’on cherche à satisfaire du moyen choisi.',
      'Un repas, un bus et un casque illustrent des moyens différents de satisfaire des besoins.',
      [b('Un besoin, plusieurs réponses','Un besoin est ce que l’on cherche à satisfaire : se nourrir, se déplacer, se protéger ou se divertir. Acheter n’est pas le seul moyen d’y répondre.'),
       b('Ne confonds pas le but et le moyen','Se déplacer est un besoin. Le bus, le vélo et la marche sont des moyens différents. Désirer un modèle précis de vélo n’est pas la même chose qu’avoir besoin de rejoindre le lycée.'),
       b('Les priorités changent','Le même besoin n’a pas toujours la même urgence. Une personne qui manque son dernier bus n’a pas les mêmes priorités qu’une personne qui a encore une heure devant elle.')],
      {titre:'Arriver avant 8 h',texte:'Yanis habite à 25 minutes à pied du lycée. Il reste 30 minutes avant le cours et il ne pleut pas. Le bus coûte 2 € et prend 15 minutes avec l’attente.',question:'Quel est son besoin ? Quels moyens peut-il comparer ?',reponse:'Il doit se déplacer et arriver à l’heure. Les deux moyens sont possibles aujourd’hui ; le bus garde 15 min de marge, la marche 5 min sans payer.'},
      [b('Une préférence n’est pas une obligation','On peut préférer le bus pour éviter de marcher. Une préférence compte dans le choix, mais ne rend pas les autres moyens impossibles.'),
       b('Diagnostiquer avant de proposer','« J’ai besoin d’un téléphone neuf » mélange souvent le besoin (communiquer) et un moyen. Réparer, emprunter ou acheter peuvent répondre au même besoin.')],
      [d('Dans « prendre le bus pour aller en cours », quel est le besoin ?',['Posséder un bus','Se rendre au lycée','Acheter un ticket'],1,'Se rendre au lycée est le but ; le bus et son ticket sont des moyens.'),
       d('Quel couple distingue correctement besoin et moyen ?',['Se nourrir / préparer un sandwich','Acheter un vélo / se déplacer','Prendre le bus / être à l’heure'],0,'Se nourrir est le besoin ; le sandwich est une réponse.'),
       d('Yanis ne peut pas marcher demain. Son besoin de déplacement disparaît-il ?',['Oui','Non','Seulement s’il pleut'],1,'C’est un moyen qui disparaît, pas la nécessité de se déplacer.'),
       d('Pourquoi les priorités d’une même personne peuvent-elles changer ?',['Elles sont imposées par le produit qu’elle possède','Toutes ses options deviennent toujours gratuites','Le contexte et l’urgence peuvent changer'],2,'L’urgence d’un besoin dépend notamment du moment et des contraintes.')]),
    lecon(2,'Les agents économiques','Identifier six grands groupes et leur fonction principale.',
      'Six pictogrammes représentent les ménages, les entreprises non financières, les sociétés financières, les administrations, les associations au service des ménages et le reste du monde.',
      [b('Qui est un agent ?','Une personne ou une organisation participant à la vie économique. On regroupe les agents selon leur fonction principale, pas selon leur nom ni leur bâtiment.'),
       b('Ménages et entreprises non financières','Les ménages consomment ; ils peuvent aussi travailler ou produire comme entrepreneurs individuels. Les sociétés non financières produisent principalement des biens ou services marchands non financiers.'),
       b('Sociétés financières et administrations publiques','Les sociétés financières fournissent principalement des services financiers : banque, assurance. Les administrations publiques fournissent notamment des services non marchands et redistribuent des revenus.'),
       b('ISBLSM et reste du monde','Les institutions sans but lucratif au service des ménages (ISBLSM) fournissent surtout des services non marchands aux ménages ; exemple : une association privée non marchande de soutien scolaire. Le reste du monde regroupe les agents non résidents qui ont des relations économiques avec les résidents.')],
      {titre:'Une journée, plusieurs acteurs',texte:'Nora achète une gourde à un fabricant français, consulte une banque, va à la médiathèque municipale puis participe à une permanence gratuite d’une association indépendante financée par des dons.',question:'La banque et l’association appartiennent-elles au même groupe ?',reponse:'Non. La banque fournit des services financiers. L’association privée non marchande au service des ménages est une ISBLSM. Nora relève des ménages.'},
      [b('La fonction principale comme indice','Une mairie qui achète du matériel ne devient pas un ménage. Pour la classer, regarde sa fonction principale, pas cette seule opération.'),
       b('Résidence plutôt que nationalité','Une société résidente de France n’est pas du « reste du monde » parce que ses actionnaires sont étrangers. Ici, le reste du monde renvoie aux agents non résidents en relation avec l’économie nationale.')],
      [d('Quel groupe correspond à une banque qui prête ?',['Ménages','Sociétés non financières','Sociétés financières'],2,'Prêter et fournir des services financiers sont des activités du secteur financier.'),
       d('Une commune organise une bibliothèque municipale. Quel groupe ?',['Administrations publiques','ISBLSM','Reste du monde'],0,'La commune fait partie des administrations publiques.'),
       d('Une association privée non marchande accompagne gratuitement les familles. Quel groupe ?',['Ménages','ISBLSM','Sociétés financières'],1,'Elle fournit surtout un service non marchand aux ménages, sans but lucratif.'),
       d('Quel cas relève du reste du monde du point de vue français ?',['Un atelier résident en France','Un ménage résident en France de nationalité suisse','Un fabricant établi au Portugal qui livre un client français'],2,'Le fabricant est non résident et a une relation économique avec un résident.')]),
    lecon(3,'Les biens et les services','Classer un produit selon sa nature, ses conditions de vente et sa durée d’usage.',
      'Une carte de classement oppose un vélo et une consultation, puis montre un exemple marchand et non marchand.',
      [b('Objet ou prestation ?','Un bien est un objet matériel, comme un carnet. Un service est une prestation, comme la réparation d’un vélo. La distinction n’est pas « utile ou inutile ».'),
       b('Marchand ou non marchand ?','Un produit est marchand s’il est vendu à un prix économiquement significatif. Un service non marchand est fourni gratuitement ou à un prix qui n’est pas économiquement significatif.'),
       b('Durable ou non durable ?','Un bien durable sert de façon répétée pendant une durée assez longue, comme une table. Un bien non durable est consommé rapidement, comme du pain.')],
      {titre:'À l’atelier',texte:'Un réparateur facture 35 € pour régler les freins et vend un antivol 29 €. La commune offre en parallèle une initiation gratuite à l’entretien.',question:'Quel élément est un bien durable ? Quels sont les deux services ?',reponse:'L’antivol est un bien durable et marchand ; le réglage est un service marchand, l’initiation gratuite de la commune un service non marchand.'},
      [b('Gratuit pour l’usager n’est pas sans coût','Une médiathèque municipale mobilise des salariés et un bâtiment, même lorsque son accès ne donne lieu à aucun paiement.'),
       b('Deux critères indépendants','Le pain et le vélo sont tous les deux des biens vendus ; le premier se consomme rapidement, le second sert plusieurs fois. Payer une réparation ne transforme pas la prestation en objet.')],
      [d('Quel exemple est une prestation ?',['Un antivol neuf','Un réglage des freins','Un pneu neuf'],1,'Le réglage est une intervention réalisée pour toi.'),
       d('Lequel est un bien non durable ?',['Un tabouret','Un ordinateur','Une baguette'],2,'La baguette est consommée rapidement.'),
       d('Une médiathèque municipale prête gratuitement un livre. Que reçoit l’usager dans cette opération ?',['Un service non marchand de prêt','Un bien marchand vendu','Un service marchand vendu'],0,'Il bénéficie d’une prestation de prêt et n’achète pas le livre.'),
       d('Un coiffeur vend une coupe au tarif affiché. Quel classement ?',['Un bien durable','Un service marchand','Un service non marchand'],1,'La coupe est une prestation vendue à un prix significatif.')]),
    lecon(4,'Les ressources rares','Repérer les contraintes de revenu, de temps, d’espace et d’information.',
      'Quatre cartes illustrent un budget, une horloge, une petite salle et une information non confirmée.',
      [b('Rare par rapport à quoi ?','Une ressource est rare lorsqu’elle est limitée par rapport aux usages que l’on souhaiterait en faire. Une ressource courante, comme la place disponible, peut être rare dans une situation précise.'),
       b('Revenu, temps et espace','Le budget borne les achats, les heures disponibles bornent les activités, et la surface d’une salle borne ce que l’on peut y installer. Une décision peut se heurter à plusieurs limites.'),
       b('Information','Un délai inconnu ou une réservation non confirmée empêchent de comparer correctement toutes les possibilités. Vérifier l’information peut faire changer la décision.')],
      {titre:'Préparer un stand',texte:'L’équipe a 60 €, 45 minutes de montage et un emplacement de 6 m². Un présentoir coûte 42 €, prend 30 minutes et occupe 7 m². Un autre coûte 48 € et occupe 4 m², mais son délai de montage reste inconnu.',question:'Pourquoi la première option n’est-elle pas réalisable ? Que vérifier pour la seconde ?',reponse:'Le premier présentoir dépasse la place disponible (7 > 6 m²), malgré un coût et un temps compatibles. Pour le second, il faut vérifier que le montage tient dans les 45 minutes.'},
      [b('Une contrainte n’est pas un objectif','« Accueillir davantage » est un objectif. Une capacité maximale de 25 personnes est une contrainte. Il faut distinguer ce qu’on souhaite de la limite que l’on doit respecter.'),
       b('Une contrainte peut cesser de bloquer','Agrandir l’espace peut libérer une possibilité. Si cela coûte plus que le budget restant, la contrainte de revenu prend le relais.')],
      [d('Le présentoir occupe 7 m² ; le stand en offre 6. Quelle limite bloque ?',['L’information','L’espace','Le revenu'],1,'Il manque 1 m², même si les autres ressources suffisent.'),
       d('Un atelier gratuit dure 70 min. Tu disposes de 50 min. Quelle contrainte ?',['Le temps','Le revenu','L’espace'],0,'La durée est incompatible avec le temps disponible, même sans prix.'),
       d('Le prix de livraison n’est pas connu. Quelle limite te gêne ?',['Le temps, nécessairement','L’espace, nécessairement','L’information'],2,'Tu ne connais pas encore le coût total ; tu ne peux pas conclure sur le budget.'),
       d('Une ressource gratuite peut-elle être rare ?',['Non, gratuite veut dire illimitée','Oui, par exemple des places gratuites en nombre limité','Seulement si elle devient payante'],1,'La rareté dépend des usages et de la disponibilité, pas uniquement du prix.')]),
    lecon(5,'Les choix et les arbitrages','Comparer les options possibles et justifier une priorité.',
      'Deux chemins réalisables et un chemin hors budget illustrent la comparaison des options.',
      [b('Un choix se fait dans un contexte','Une option peut être souhaitable mais impossible dans les conditions fixées. Commence par identifier le besoin, l’objectif et les limites.'),
       b('Comparer, puis décider','Écarte les options qui ne respectent pas les contraintes. Parmi les autres, compare ce qu’elles permettent et explique la priorité retenue.'),
       b('Justifier n’est pas réciter','Relie une donnée précise à ta décision : « Je choisis X, car elle respecte Y et répond mieux à l’objectif Z. » Un autre choix peut être défendable si la priorité diffère.')],
      {titre:'Du matériel récupérable',texte:'L’atelier dispose de 55 € et doit disposer de matériel samedi matin. Un kit coûte 39 € et arrive lundi ; emprunter sur place coûte 20 € et demande un aller-retour ; un autre kit coûte 53 € et est prêt vendredi.',question:'Quelles options restent possibles ? Que choisir si la priorité est d’éviter l’aller-retour ?',reponse:'Le kit livré lundi est éliminé par le délai. L’emprunt et le kit à 53 € sont possibles. Si l’aller-retour est à éviter, le kit disponible vendredi est cohérent ; si on veut dépenser moins, l’emprunt peut l’être.'},
      [b('Un arbitrage n’est pas toujours un achat','Partager des heures ou répartir des places rares implique aussi de décider d’un usage plutôt qu’un autre.'),
       b('Rendre la décision vérifiable','Explique la priorité, cite la contrainte et dis quelle nouvelle information pourrait modifier ton choix : par exemple, une disponibilité qui n’est plus confirmée.')],
      [d('Quel ordre aide à décider ?',['Choisir au hasard puis chercher un argument','Lister les contraintes, repérer les options possibles, les comparer','Acheter le moins cher sans vérifier'],1,'Il faut d’abord vérifier que les possibilités respectent toutes les limites.'),
       d('Pourquoi écarter le kit à 39 € ?',['Il arrive après le moment où le matériel est nécessaire','Il dépasse 55 €','Il prend trop de place'],0,'Il est abordable, mais le délai n’est pas respecté.'),
       d('Deux options sont possibles ; l’une économise de l’argent, l’autre du temps. Que faut-il préciser ?',['Le nom du vendeur uniquement','Le prix le plus élevé','La priorité qui guide le choix'],2,'Selon l’objectif retenu, des choix différents peuvent être justifiés.'),
       d('La disponibilité du kit à 53 € n’est plus confirmée. Quelle décision est prudente ?',['L’acheter quand même sans vérifier','Vérifier sa disponibilité avant de s’engager et garder l’emprunt comme option','Dire que le budget a changé'],1,'La nouvelle incertitude porte sur la disponibilité, pas sur le budget.')]),
  ];
  const synthese=(n,titre,alt,points)=>({id:'c01-s0'+n,titre,visuel:'c01-visuel-s'+n+'.svg',alt,points});
  const syntheses=[
    synthese(1,'Besoins, agents, biens et services','Diagramme en trois cartes : besoins, agents et produits.',
      [b('Le besoin indique le but','Plusieurs moyens peuvent satisfaire le même besoin. Ne pars pas d’un produit pour deviner une unique réponse.'),
       b('L’agent se reconnaît à sa fonction principale','Ménages, sociétés non financières, sociétés financières, administrations publiques, ISBLSM et reste du monde.'),
       b('Un produit se classe selon le critère posé','Objet ou prestation ; marchand ou non marchand ; durable ou non durable pour un bien.')]),
    synthese(2,'Pourquoi les ressources sont-elles rares ?','La ressource limitée est comparée aux usages, avec quatre cartes de contraintes.',
      [b('On compare disponibilité et usages','Même une place gratuite peut être rare : le nombre de places ne suffit pas pour tous les usages souhaités.'),
       b('Quatre contraintes','Revenu : combien dépenser ? Temps : combien de temps ? Espace : quelle place ? Information : que sait-on avec certitude ?'),
       b('Il peut y avoir plusieurs limites','L’option qui respecte le budget peut être trop longue, trop grande ou insuffisamment renseignée.')]),
    synthese(3,'Une méthode pour justifier un arbitrage','Quatre étapes : objectif, contraintes, options possibles, décision justifiée.',
      [b('1 · Quel objectif ?','Nomme le besoin et la priorité de l’agent.'),
       b('2 · Quelles limites ?','Repère les données de revenu, temps, espace, information ; écarte les options incompatibles.'),
       b('3 · Quels choix restent possibles ?','Compare deux possibilités réalistes au regard de l’objectif.'),
       b('4 · Quelle décision, et pourquoi ?','Cite une donnée du dossier et explique pourquoi elle soutient le choix ; précise une réserve si nécessaire.')]),
  ];
  const cards=[
    ['besoins','Qu’est-ce qu’un besoin ?','Ce que l’on cherche à satisfaire.','Se déplacer pour accéder à un cours.'],
    ['besoins','Besoin ou moyen : « prendre le bus » ?','Un moyen.','Le besoin est de se déplacer.'],
    ['besoins','Pourquoi les priorités peuvent-elles changer ?','Parce que le contexte et l’urgence changent.','Un départ imminent rend le temps prioritaire.'],
    ['agents','Que font principalement les ménages ?','Ils consomment ; ils peuvent aussi travailler ou produire comme entrepreneurs individuels.','Une famille achète de quoi se nourrir.'],
    ['agents','Sociétés financières ou non financières : comment les distinguer ?','Les premières fournissent des services financiers ; les secondes produisent surtout des biens ou des services marchands non financiers.','Une banque et une société de menuiserie.'],
    ['agents','Que distingue-t-on entre administration, ISBLSM et reste du monde ?','Services publics et redistribution ; service non marchand privé aux ménages ; agents non résidents en relation avec les résidents.','Commune, association privée de soutien gratuit, fournisseur établi à l’étranger.'],
    ['biens','Quelle différence entre un bien et un service ?','Un bien est un objet matériel ; un service est une prestation.','Un vélo ; sa réparation.'],
    ['biens','Un service gratuit est-il sans coût ?','Non : l’accès gratuit à l’usager n’annule pas le coût de production du service.','La médiathèque a besoin de locaux et de personnel.'],
    ['biens','Quels biens sont durables ?','Ceux qui servent de façon répétée pendant une durée assez longue.','Une chaise, contrairement à un pain.'],
    ['rarete','Quand une ressource est-elle rare ?','Quand sa disponibilité est limitée par rapport aux usages souhaités.','Quinze places gratuites pour vingt participants possibles.'],
    ['rarete','Quelles contraintes faut-il repérer ?','Revenu, temps, espace et information.','Une salle suffisante ne compense pas un délai dépassé.'],
    ['rarete','Comment un manque d’information gêne-t-il la décision ?','Il empêche de vérifier ou comparer certaines options.','On ignore les frais de livraison.'],
    ['arbitrage','Qu’est-ce qu’un arbitrage ?','Le fait de choisir entre plusieurs usages ou possibilités que l’on ne peut pas tous retenir.','Consacrer une même salle à un seul atelier à la fois.'],
    ['arbitrage','Par quoi commencer pour comparer des possibilités ?','Définir l’objectif et repérer lesquelles respectent les contraintes.','Écarter une livraison postérieure à la date nécessaire.'],
    ['arbitrage','Comment justifier une décision économique ?','Donner un choix, une preuve et expliquer pourquoi elle soutient ce choix.','« Cette option coûte 53 €, reste sous 55 € et arrive avant samedi. »'],
  ];
  const cartes=cards.map(([notion,recto,verso,exemple],i)=>({id:'c01-f'+String(i+1).padStart(2,'0'),notion,recto,verso,exemple}));
  const bank=[
    ['besoins','identifier','Pour rejoindre son entraînement, Farah envisage le tram. Quel est son besoin ?',['Se déplacer','Acheter un tram','Posséder une carte','Conduire un bus'],0,'Se déplacer est le but ; le tram est un moyen.'],
    ['besoins','distinguer','Quelles options répondent au même besoin de communiquer ?',['Un repas et un message','Une gourde et une carte','Un appel et un message','Un repas et une course'],2,'Appeler et écrire sont deux moyens de communiquer.'],
    ['besoins','identifier','Que désigne « se protéger du froid » ?',['Un service marchand','Un besoin','Un agent financier','Une surface disponible'],1,'Se protéger du froid est le but, indépendamment du moyen employé.'],
    ['besoins','justifier','Pourquoi deux élèves qui doivent arriver à 8 h choisissent-ils des transports différents ?',['Leur besoin disparaît si le bus est gratuit','Un besoin impose toujours le même produit','Les transports ont forcément le même coût','Leurs contraintes et leur situation peuvent différer'],3,'Distance, temps disponible et budget peuvent rendre des options différentes pertinentes.'],
    ['agents','identifier','Quelle fonction est centrale pour une société d’assurance ?',['Consommer des produits','Assurer un service financier','Fournir gratuitement des cours municipaux','Produire des tables'],1,'L’assurance est un service financier.'],
    ['agents','distinguer','Un collège public appartient principalement à quel groupe ?',['Sociétés financières','Reste du monde','Ménages','Administrations publiques'],3,'L’enseignement public est notamment un service non marchand des administrations publiques.'],
    ['agents','identifier','Quel exemple correspond surtout à une ISBLSM ?',['Une association privée de soutien gratuit aux familles','Un vendeur professionnel de planches','Une banque de détail','Une commune'],0,'L’association fournit principalement un service non marchand aux ménages.'],
    ['agents','distinguer','Quel exemple relève du reste du monde du point de vue français ?',['Un ménage résident en France','Un atelier public installé à Lyon','Une entreprise non résidente qui livre un résident français','Une société française possédée par un étranger'],2,'La résidence économique est le critère, pas la nationalité ni la propriété seule.'],
    ['biens','distinguer','Quel élément est un service marchand ?',['Le pain vendu par un boulanger','Un banc accessible au parc','Une table vendue en magasin','Une réparation facturée 35 €'],3,'La réparation est une prestation fournie contre un prix significatif.'],
    ['biens','distinguer','Lequel des deux biens est durable ?',['Une table, contrairement à une baguette','La baguette, contrairement à la table','Tous les deux car ils se vendent','Aucun car ils peuvent s’user'],0,'Une table sert longtemps de façon répétée ; une baguette est consommée rapidement.'],
    ['biens','justifier','Pourquoi l’accès gratuit à un atelier communal ne rend-il pas l’atelier sans coût ?',['Un service gratuit n’existe pas','Un atelier est toujours payé par son usager','Il mobilise du personnel, des locaux ou du matériel','Le temps de travail y est toujours nul'],2,'Les ressources nécessaires ont un coût, même si l’usager ne paie rien.'],
    ['biens','identifier','Quel produit est matériel ?',['Leçons facturées','Ampoule de rechange','Service de pose','Contrôle d’un appareil'],1,'L’ampoule est un objet ; les autres propositions sont des interventions.'],
    ['rarete','identifier','Une salle contient 10 tables alors qu’il en faudrait 14. Quelle limite est ici décrite ?',['La quantité de mobilier','Le tarif horaire','L’origine du financement','La durée du déplacement'],0,'Le stock de mobilier disponible est inférieur aux usages souhaités.'],
    ['rarete','identifier','Une option coûte 42 € avec un budget de 40 €. Quelle limite bloque ?',['L’espace','Le temps','Le revenu disponible pour la dépense','La nationalité du vendeur'],2,'Il manque 2 € sur le budget alloué.'],
    ['rarete','distinguer','Les dimensions du stand n’ont pas été communiquées. Quelle contrainte empêche de décider ?',['Temps de paiement','Information','Argent dépensé','Statut du ménage'],1,'Avant de savoir si l’objet tient, il faut connaître la surface disponible.'],
    ['rarete','justifier','Un fabricant a des demandes pour 60 affiches mais seulement 45 feuilles, une feuille par affiche. Pourquoi prioriser ?',['Les demandes ont toutes disparu','Les feuilles sont forcément gratuites','Le temps ne compte jamais','Les ressources disponibles ne couvrent pas les usages souhaités'],3,'Les 45 feuilles ne permettent pas de répondre aux 60 demandes.'],
    ['arbitrage','distinguer','Budget 30 €, rendez-vous dans 50 minutes. Quelle option est réalisable ?',['A : 32 €, 30 min','B : 27 €, 40 min','C : 22 €, 70 min','D : 31 €, 55 min'],1,'B est la seule option qui respecte à la fois le budget et le temps.'],
    ['arbitrage','justifier','Deux offres sont possibles : A coûte 15 € et prend 45 min, B coûte 20 € et prend 20 min. Quel choix correspond à une priorité de rapidité ?',['A car c’est la moins chère','A car elle prend plus longtemps','Elles prennent le même temps','B car elle prend 25 min de moins'],3,'Les deux sont possibles et la priorité annoncée est le temps.'],
    ['arbitrage','identifier','Quel énoncé formule une décision justifiée ?',['« Je préfère l’option à 24 €, compatible avec mon budget de 30 € et disponible aujourd’hui. »','« Je choisis, sans expliquer. »','« Le prix n’existe pas. »','« Tout sera possible. »'],0,'Il cite des données et les relie à l’objectif et au budget.'],
    ['arbitrage','justifier','Une salle gratuite est indisponible au moment voulu. Que faire ?',['La réserver quand même','Déclarer que le budget est dépassé','Écarter cette option pour ce créneau, comparer d’autres possibilités','Dire que la gratuité garantit la disponibilité'],2,'La disponibilité horaire est une contrainte indépendamment du prix.'],
  ];
  const tf=[
    ['besoins','distinguer','Acheter une marque précise est la seule manière de satisfaire le besoin de se chausser.',false,'Plusieurs chaussures, neuves, réparées ou empruntées, peuvent répondre au besoin.'],
    ['besoins','identifier','On peut répondre au besoin de se déplacer de plusieurs manières.',true,'La marche, le vélo ou un transport collectif peuvent répondre à ce besoin.'],
    ['besoins','justifier','La priorité donnée à un besoin peut changer au cours de la journée.',true,'L’heure ou les nouvelles contraintes peuvent modifier l’urgence.'],
    ['agents','identifier','La consommation est une fonction principale des ménages.',true,'Les ménages consomment des biens et des services.'],
    ['agents','distinguer','Une banque et une menuiserie sont toutes deux des sociétés financières.',false,'La menuiserie est une société non financière ; la banque fournit des services financiers.'],
    ['agents','distinguer','Pour distinguer le reste du monde, le lieu de résidence économique compte davantage que la nationalité.',true,'Le reste du monde regroupe les non-résidents en relation avec des résidents.'],
    ['biens','distinguer','Une coupe de cheveux vendue au tarif habituel est un bien durable.',false,'C’est une prestation vendue : un service marchand.'],
    ['biens','identifier','Un vélo habituellement utilisé plusieurs années est un bien durable.',true,'Il répond de façon répétée au besoin de déplacement.'],
    ['biens','justifier','Un service public gratuit pour l’usager peut mobiliser des ressources qui ont un coût.',true,'Personnel, équipements et locaux restent nécessaires.'],
    ['rarete','distinguer','Un accès gratuit signifie nécessairement que la ressource est suffisamment disponible.',false,'Une salle gratuite peut être trop petite pour tous les participants.'],
    ['rarete','identifier','Chercher à savoir si une réservation est confirmée relève d’une contrainte d’information.',true,'La disponibilité n’est pas certaine tant qu’elle n’est pas vérifiée.'],
    ['rarete','justifier','Une option bon marché respecte forcément toutes les autres contraintes.',false,'Elle peut dépasser le temps ou l’espace disponible.'],
    ['arbitrage','distinguer','Arbitrer consiste à réaliser en même temps toutes les options souhaitées.',false,'Un arbitrage implique de retenir une possibilité ou une combinaison réalisable.'],
    ['arbitrage','justifier','Deux décisions différentes peuvent être cohérentes si les priorités diffèrent.',true,'On peut privilégier le temps ou la dépense, selon l’objectif.'],
    ['arbitrage','justifier','On peut défendre une option en citant un chiffre sans expliquer son lien avec le choix.',false,'La justification relie explicitement la donnée au besoin, à la contrainte ou à l’objectif.'],
  ];
  const chapterOf={besoins:1,agents:2,biens:3,rarete:4,arbitrage:5};
  const questions=[
    ...bank.map(([notion,capacite,enonce,options,reponse,explication],i)=>({id:'c01-q'+String(i+1).padStart(2,'0'),type:'qcm',notion,capacite,enonce,options,reponse,explication,lecon:chapterOf[notion]})),
    ...tf.map(([notion,capacite,enonce,isTrue,explication],i)=>({id:'c01-v'+String(i+1).padStart(2,'0'),type:'vf',notion,capacite,enonce,options:['Vrai','Faux'],reponse:isTrue?0:1,explication,lecon:chapterOf[notion]})),
  ];
  const atelierAEI={
    id:'c01-aei-sonotheque-v1',title:'Sonothèque : équiper une cabine d’écoute',
    context:[
      'Le club Sonothèque prépare une journée consacrée aux podcasts. Il souhaite ouvrir une cabine d’écoute samedi pour que les visiteurs puissent découvrir ses productions. Deux casques au minimum doivent être disponibles en même temps. Le club dispose de 48 € pour le matériel et de 40 minutes pour l’installation vendredi.',
      'Un commerce propose un pack prêt à poser ; le club peut aussi emprunter des casques à la maison de quartier ou utiliser des écouteurs qu’il faut adapter. Les trois formules ne permettent pas d’accueillir le même nombre de personnes à la fois. L’accès des visiteurs ne changera pas : la priorité est d’offrir deux postes prêts dès samedi matin.',
      'La personne chargée du matériel n’a pas encore reçu la confirmation de la maison de quartier. Elle doit recommander une formule, et expliquer ce qu’elle vérifierait avant d’engager les dépenses ou de compter sur le prêt.'
    ],
    document:{title:'Trois façons d’équiper une même cabine',headers:['Solution','Dépense','Installation','Casques ou postes','Disponibilité pour samedi'],rows:[
      ['Pack prêt à poser','46 €','20 min','2','Confirmée'],['Prêt de la maison de quartier','18 €','35 min','3','À confirmer'],['Écouteurs à adapter','32 €','50 min','2','Confirmée']
    ],note:'Cas et données fictifs. L’installation comprend le réglage et un essai d’écoute. Les options ne sont pas cumulées.'},
    problem:'Quelle solution recommandes-tu au club, et comment les ressources limitées et l’information disponible justifient-elles ton choix ?',
    models:[
      'Je recommande le pack prêt à poser si le club doit décider avant de recevoir la réponse de la maison de quartier.',
      'Le besoin est de disposer de deux postes samedi. Le budget, les 40 minutes d’installation et la disponibilité sont trois limites à respecter. L’adaptation dépasse le temps autorisé. Le prêt coûterait moins et permettrait trois postes, mais il dépend d’une confirmation. Le pack est donc le choix le plus sûr si le prêt reste incertain.',
      'Le pack coûte 46 € pour 48 € disponibles et s’installe en 20 min. Le prêt ne coûte que 18 € et prend 35 min, ce qui le rend défendable si la maison de quartier confirme les trois casques à temps.'
    ],
    criteria:[
      'Je prends position clairement et mon choix répond à la nécessité de deux postes samedi.',
      'J’explique au moins deux contraintes et je compare ce que permettent les options réellement envisageables.',
      'Je cite au moins une donnée chiffrée exacte et j’explique son lien avec la décision.'
    ]
  };
  window.EV5Content={lecons,syntheses,cartes,questions,atelierAEI};
})();
