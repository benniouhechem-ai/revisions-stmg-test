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

lecons[0].pratique.etapes=[
 b('7 h 30 · Le même objectif','Yanis doit rejoindre le lycée avant 8 h. Il ne pleut pas. Deux solutions sont possibles.'),
 b('À pied · 25 minutes','Yanis arrive à 7 h 55. La marche ne lui coûte rien et lui laisse cinq minutes de marge.'),
 b('En bus · 15 minutes, attente incluse','Pour 2 €, il arrive à 7 h 45. La marge de quinze minutes peut compter s’il doit aussi déposer un dossier.')
];
lecons[0].expert=[
 b('Sépare le besoin, l’objectif et le moyen','Se déplacer est le besoin ; arriver avant 8 h est l’objectif ; marcher ou prendre le bus sont les moyens. Cette distinction permet d’envisager une autre solution au lieu d’abandonner l’objectif dès qu’un moyen manque.'),
 b('Compare à situation différente','Avec 30 minutes devant lui, Yanis peut garder ses 2 € en marchant. S’il ne reste que 20 minutes, la marche devient incompatible avec l’heure de cours ; le bus reste possible à condition qu’il ait 2 € et que le bus circule. Le besoin n’a pas changé, l’éventail des solutions si.'),
 b('Un moyen peut satisfaire plusieurs besoins','Un casque peut permettre d’écouter un cours et de s’isoler du bruit. Demande à quelle finalité l’élève donne la priorité : emprunter un casque à la médiathèque permet d’écouter sur place, mais pas de travailler dans un autre lieu.')
];
lecons[1].pratique.etapes=[
 b('En route · Nora s’équipe','Nora achète une gourde à un fabricant. Elle consomme ; le fabricant, dont c’est l’activité principale, produit un bien marchand.'),
 b('En ville · Nora se renseigne','Elle consulte une banque, qui fournit des services financiers, puis se rend à la médiathèque municipale, un service de la commune.'),
 b('En fin de journée · Nora trouve de l’aide','Une association privée indépendante, financée par des dons, organise une permanence gratuite pour les familles. Ce service n’est pas fourni par la mairie.')
];
lecons[1].expert=[
 b('Une tâche ne suffit pas pour classer un agent','La mairie achète des chaises et une banque peut distribuer des dépliants gratuits. Cela ne change pas leur fonction principale : la première fournit notamment des services publics non marchands ; la seconde fournit des services financiers.'),
 b('Deux services gratuits, deux secteurs possibles','Une permanence d’aide peut être municipale ou organisée par une association indépendante qui sert les familles sans but lucratif. Le prix pour l’usager est identique ; c’est l’identité de l’organisme et sa fonction qui permettent de distinguer administration publique et ISBLSM.'),
 b('La résidence ne se lit pas sur un passeport','Une étudiante suisse résidente en France appartient aux ménages de l’économie française. Une entreprise non résidente qui vend à son lycée relève du reste du monde du point de vue français, même si les associés sont français.')
];
lecons[2].pratique.etapes=[
 b('À l’atelier · Un produit à emporter','Un client achète un antivol vendu 29 €. Il repart avec un objet qu’il pourra utiliser sur plusieurs trajets.'),
 b('Sur place · Une intervention','Le réparateur règle les freins et facture 35 €. Le client achète ici le résultat d’un travail, pas un nouvel objet.'),
 b('Le samedi · Un apprentissage','La commune propose une initiation gratuite à l’entretien. Il s’agit aussi d’une prestation, fournie sans paiement des participants.')
];
lecons[2].expert=[
 b('Deux axes, pas un classement unique','D’abord : reçoit-on un objet ou bénéficie-t-on d’une action ? Ensuite : paie-t-on un prix économiquement significatif ? Acheter une lampe est un achat de bien ; payer un électricien est l’achat d’un service. Les deux opérations peuvent être marchandes.'),
 b('Le prix pour l’usager ne dit pas tout','La bibliothèque doit financer ses locaux, son matériel et le travail des agents. Prêter un livre sans paiement de l’usager produit un service non marchand, pas un service sans coût. Un prix symbolique, à lui seul, ne rend pas la prestation marchande.'),
 b('Le même objet, des usages économiques distincts','Une tablette achetée est un bien durable. Emprunter cette même tablette à la médiathèque donne accès à un service de prêt ; l’objet reste la propriété de la médiathèque. Ce que l’on classe dépend de l’opération étudiée.')
];
lecons[3].pratique.etapes=[
 b('Avant l’ouverture · Trois limites','L’équipe a 60 €, 45 minutes de montage et un emplacement de 6 m².'),
 b('Option A · Disponible, mais trop large','Le présentoir à 42 € prend 30 minutes à monter. Il occupe 7 m² : il faut comparer l’espace demandé à la surface disponible, même quand les deux autres limites sont respectées.'),
 b('Option B · La durée manque','Le présentoir à 48 € occupe 4 m². Sa faisabilité reste à vérifier tant que le fournisseur n’a pas donné le temps de montage.')
];
lecons[3].expert=[
 b('Pourquoi une ressource gratuite peut être rare','Dans un jardin partagé, une cuve de 80 L est disponible sans paiement. Arroser les jeunes plants en demande 50 L ; arroser les autres parcelles en demande 45. Les deux usages totalisent 95 L : le manque est de 15 L. La rareté vient de l’écart entre ressources et usages, pas de l’existence d’un prix.'),
 b('Repère ce qui bloque et ce que tu ignores','Le présentoir de 7 m² est impossible sur 6 m², même s’il est abordable. Celui de 4 m² n’est ni écarté ni validé : il manque une information. Une estimation de 40 minutes le rend compatible avec l’installation ; 50 minutes le rend incompatible.'),
 b('Desserre une limite, contrôle les autres','Si un autre emplacement offre 8 m², le premier présentoir tient. Mais une réservation à 25 € laisserait seulement 35 € pour le matériel : un obstacle de budget remplacerait l’obstacle d’espace.')
];
lecons[4].pratique.etapes=[
 b('Vendredi · L’objectif passe avant le prix','L’atelier a 55 €. Il lui faut son matériel samedi matin. Le kit à 39 € arrive lundi : on l’écarte malgré son prix plus bas.'),
 b('Deux solutions · Deux avantages','L’emprunt coûte 20 € mais demande un aller-retour ; le kit à 53 € peut être retiré sur le lieu de l’atelier vendredi. Les deux sont compatibles avec le budget et le délai.'),
 b('Le choix · Une priorité annoncée','Si l’équipe cherche à éviter le trajet supplémentaire, le kit à 53 € répond à cette priorité. Si elle cherche à garder du budget et peut se déplacer, l’emprunt est cohérent.')
];
lecons[4].expert=[
 b('Ne confonds pas « possible » et « préférable »','La faisabilité impose de respecter chaque limite. La préférence compare ensuite des solutions qui restent possibles. Citer un prix inférieur ne prouve pas qu’une option est préférable si le matériel arrive trop tard.'),
 b('Justifie avec une preuve liée à la priorité','« Je choisis le kit à 53 € » est une affirmation. « Il reste sous notre plafond de 55 €, est prêt avant samedi et évite le trajet demandé par l’emprunt » relie trois faits à la décision. « Il coûte 53 € » seul ne démontre ni sa disponibilité ni son intérêt.'),
 b('Formule une décision conditionnelle','Si le kit n’est plus confirmé pour vendredi, garde l’emprunt comme solution de repli. Si aucun moyen de déplacement n’est disponible, vérifie d’autres possibilités : l’ancien premier choix n’est plus garanti et l’emprunt ne convient pas automatiquement.')
];
const synthesesEditorial=[
 {alt:'Le schéma relie un besoin à des agents et aux biens ou services qui permettent d’y répondre, puis à leurs critères de classement.',points:[
  b('Identifier le besoin','Le but est de se déplacer ; acheter un vélo n’est qu’une des réponses possibles.'),
  b('Reconnaître les agents','Un ménage choisit un moyen ; une société peut vendre un vélo ou une réparation ; une commune peut prêter un vélo sans paiement. On classe ces agents par fonction principale.'),
  b('Classer ce que l’on obtient','Le vélo acheté est un bien durable marchand. Le réglage payé est un service marchand. Le prêt gratuit de la commune est un service non marchand.')]},
 {alt:'Une cuve de 80 litres ne suffit pas à deux usages de 50 et 45 litres. Quatre familles de contraintes entourent l’exemple.',points:[
  b('Ressources disponibles → usages souhaités','Une cuve contient 80 L ; deux arrosages demandent 50 et 45 L. Il manque 15 L, même sans paiement. Il faut ajuster les usages au volume disponible.'),
  b('Repérer quatre contraintes','Revenu : budget ; temps : créneau ou durée ; espace : surface ou places ; information : prix, taille ou disponibilité à confirmer.'),
  b('Vérifier chaque limite','Un présentoir à 42 € respecte un budget de 60 €, mais ses 7 m² ne tiennent pas sur 6 m².')]},
 {alt:'La méthode relie besoin et objectif à la vérification des contraintes, puis distingue option impossible, option à vérifier et choix justifié.',points:[
  b('1 · Définis la priorité','Quel besoin l’agent cherche-t-il à satisfaire ? À quel résultat donne-t-il la priorité ?'),
  b('2 · Filtre les options','Écarte une option qui dépasse une limite. Si une donnée manque, demande-la : l’option reste à vérifier.'),
  b('3 · Compare les options faisables','Identifie leur avantage pour l’objectif. Un emprunt peut préserver le budget ; un retrait sur place peut éviter un trajet.'),
  b('4 · Décide avec une preuve','Formule ton choix, cite la donnée pertinente et explique pourquoi elle soutient le choix. Indique, s’il y a lieu, ce qui ferait changer la décision.')]}
];
syntheses.forEach((value,i)=>Object.assign(value,synthesesEditorial[i]));

const challengeBanks=[
 [
  ['reperage','Dans « prendre le bus pour aller en cours », quel est le besoin ?',['Posséder un bus','Se rendre au lycée','Acheter un ticket'],1,'Se rendre au lycée est le but ; le bus et son ticket sont des moyens.'],
  ['association','Quel couple distingue correctement besoin et moyen ?',['Se nourrir / préparer un sandwich','Acheter un vélo / se déplacer','Prendre le bus / être à l’heure'],0,'Se nourrir est le besoin ; le sandwich est une réponse.'],
  ['situation','Yanis ne peut pas marcher demain. Son besoin de déplacement disparaît-il ?',['Oui, car la marche était son seul besoin.','Non, c’est un moyen qui disparaît, pas le but.','Non, mais prendre ce bus devient en soi son besoin.'],1,'Si le cours a toujours lieu, il doit encore rejoindre le lycée. Il peut chercher un moyen différent.'],
  ['preuve','Yanis a 30 minutes et 2 €. Quel constat explique pourquoi le bus devient pertinent s’il doit aussi déposer un dossier sur place ?',['La marche coûte moins cher, quel que soit le délai.','Le bus devient le seul moyen de déplacement habituel de Yanis.','Le bus laisse 15 minutes pour le dossier, contre 5 à pied.'],2,'C’est la marge de temps qui change l’avantage relatif du bus, pas le besoin de se déplacer.']
 ],
 [
  ['reperage','Quel groupe correspond à une banque qui prête ?',['Ménages','Sociétés non financières','Sociétés financières'],2,'Prêter et fournir des services financiers sont des activités du secteur financier.'],
  ['association','Une commune organise une bibliothèque municipale. Quel groupe ?',['Administrations publiques','ISBLSM','Sociétés non financières'],0,'La commune fait partie des administrations publiques. Le fait de prêter des livres n’en fait ni une association ni une entreprise.'],
  ['situation','Une association privée non marchande accompagne gratuitement les familles. Quel groupe ?',['Ménages','ISBLSM','Administrations publiques'],1,'Elle fournit surtout un service non marchand aux ménages et n’est pas administrée par la mairie.'],
  ['preuve','Quel cas relève du reste du monde du point de vue français ?',['Un atelier résident en France qui achète à l’étranger','Un ménage résident en France de nationalité suisse','Un fabricant établi au Portugal qui livre un client français'],2,'Le fabricant est non résident et a une relation économique avec un résident. La nationalité ou un achat à l’étranger ne suffisent pas à changer le groupe d’un résident.']
 ],
 [
  ['reperage','Quel exemple est une prestation ?',['Un antivol neuf','Un réglage des freins','Un pneu neuf'],1,'Le réglage est une intervention réalisée pour toi.'],
  ['association','Lequel est un bien non durable ?',['Un tabouret','Un ordinateur','Une baguette'],2,'La baguette est consommée rapidement. Les deux autres biens s’utilisent de façon répétée.'],
  ['situation','Une médiathèque municipale prête gratuitement un livre. Que reçoit l’usager dans cette opération ?',['Un service non marchand de prêt','Un bien marchand vendu','Un service marchand vendu'],0,'Il bénéficie d’une prestation de prêt et n’achète pas le livre.'],
  ['preuve','Un coiffeur vend une coupe au tarif affiché. Quel classement est justifié ?',['Bien durable, car le résultat tient plusieurs semaines.','Service marchand, car le travail du coiffeur est vendu au tarif habituel.','Service non marchand, car le client ne repart pas avec un objet neuf.'],1,'L’absence d’objet est un indice de service, pas de gratuité. La coupe est bien une prestation vendue.']
 ],
 [
  ['reperage','Le présentoir occupe 7 m² ; le stand en offre 6. Quelle limite bloque ?',['L’information','L’espace','Le revenu'],1,'Il manque 1 m², même si les autres ressources suffisent.'],
  ['association','Un atelier gratuit dure 70 min. Tu disposes de 50 min. Quelle contrainte ?',['Le temps','Le revenu','L’espace'],0,'La durée est incompatible avec le temps disponible, même sans prix.'],
  ['situation','Le prix de livraison n’est pas connu. Quelle limite te gêne ?',['Le temps : la livraison prend déjà trop de temps.','Le revenu : le prix total dépasse le budget à coup sûr.','L’information : les frais manquent pour calculer le coût total.'],2,'Le prix inconnu ne prouve pas un dépassement : il empêche de le vérifier.'],
  ['preuve','Une cuve gratuite contient 80 L. Deux arrosages demandent 50 L et 45 L. Quelle preuve montre que l’eau est rare ici ?',['Chaque arrosage est faisable seul ; on peut donc faire les deux.','Les arrosages demandent 95 L ensemble : il manque 15 L.','Il reste 30 L après le premier arrosage : l’eau n’est donc pas rare.'],1,'Le besoin total se compare au stock total. Les 30 L restants ne suffisent pas pour le deuxième arrosage de 45 L.']
 ],
 [
  ['ordre','Quel ordre aide à décider ?',['Choisir le moins cher, contrôler le temps, formuler l’objectif','Lister les contraintes, repérer les options possibles, les comparer','Choisir l’option préférée, puis contrôler le budget sans revenir sur le choix'],1,'Il faut d’abord vérifier que les possibilités respectent toutes les limites.'],
  ['association','Pourquoi écarter le kit à 39 € ?',['Il arrive après le moment où le matériel est nécessaire.','Il ne laisse pas de marge dans le budget de 55 €.','Un achat est forcément moins adapté qu’un emprunt.'],0,'Il est abordable, mais le délai n’est pas respecté. Il reste même 16 € de budget.'],
  ['situation','Deux options sont possibles ; l’une économise de l’argent, l’autre du temps. Que faut-il préciser ?',['La comparaison des prix, sans se demander si gagner du temps est important.','La préférence du vendeur entre les deux solutions.','La priorité qui guide le choix de l’agent.'],2,'Les deux options sont réalisables : c’est la priorité qui permet de les départager.'],
  ['preuve','Le prix du kit à 53 € ne change pas, mais sa disponibilité vendredi n’est plus confirmée. Quelle décision est prudente ?',['L’acheter, car respecter le budget prouve qu’il sera prêt.','Vérifier sa disponibilité avant de s’engager et garder l’emprunt comme option.','Écarter l’emprunt aussi, même s’il reste disponible aux mêmes conditions.'],1,'L’incertitude ne porte que sur la disponibilité du kit. Garder un repli possible évite de confondre prix et délai.']
 ]
];
const defisLegacy=Object.freeze(Object.fromEntries(lecons.map(({id,defis})=>[id,defis])));
lecons.forEach((value,i)=>value.defis=challengeBanks[i].map(([format,...row])=>({...d(...row),format})));

const flashEditorial={
 1:['Besoin ou moyen : « prendre le bus » ?','Un moyen : le besoin est de se déplacer.','Si le bus ne circule pas, le besoin reste et l’on cherche une autre solution.'],
 4:['Comment reconnaître une société financière ?','Son activité principale est de fournir des services financiers.','Une banque fournit un crédit ; une menuiserie vend un meuble.'],
 5:['Association ou mairie : quel indice permet de trancher ?','Identifie l’organisateur. La gratuité ne suffit pas à classer un agent.','Permanence de la commune : administration publique ; permanence d’une association indépendante à but non lucratif : ISBLSM.'],
 8:['Prêt gratuit d’une tablette : bien ou service ?','Un service de prêt ; la tablette reste la propriété de la bibliothèque.','Une tablette achetée est au contraire un bien durable.'],
 10:['Quelles contraintes faut-il repérer ?','Revenu, temps, espace, information.','Une marge sur le budget ne compense pas une durée de montage excessive.'],
 11:['Une donnée manque : peut-on déclarer l’option irréalisable ?','Non, le manque d’information empêche de conclure.','Demande le montant de la livraison avant de vérifier le budget total.'],
 14:['Quelle formule aide à justifier un choix ?','Un choix + une preuve du dossier + le lien entre les deux.','« Le kit est prêt vendredi et reste sous 55 € : il répond au budget et au délai. »']
};
Object.entries(flashEditorial).forEach(([i,[recto,verso,exemple]])=>Object.assign(cartes[i],{recto,verso,exemple}));

const quizLegacy=Object.freeze(questions.map(q=>Object.freeze({...q,options:Object.freeze([...q.options])})));
const quizQcm=[
 ['Farah envisage le tram pour rejoindre son entraînement. Quel est son besoin ?',['Se déplacer jusqu’au gymnase','Choisir entre un ticket et un abonnement','Acheter un titre de transport','Prendre le tram plutôt que le bus'],0,'Se déplacer est le but. Le tram, le ticket et l’abonnement sont des moyens ou des modalités.'],
 ['Quelles deux options répondent directement au même besoin de transmettre une information à distance ?',['Enregistrer une information pour soi et l’envoyer à quelqu’un','Consulter le prix d’un billet et le réserver','Appeler une personne et lui envoyer un message','Se rendre à la mairie et y retirer un dossier'],2,'L’appel et le message transmettent l’information à une autre personne. Enregistrer pour soi ne la transmet pas.'],
 ['Un élève dit : « Je cherche à me protéger du froid ; je pourrais emprunter un manteau. » Que désigne « se protéger du froid » ?',['La solution matérielle retenue','Le besoin à satisfaire','La décision d’emprunter','Le critère de prix de la solution'],1,'Se protéger est la finalité. Le manteau est le moyen ; l’emprunt, la façon d’en disposer.'],
 ['À 7 h 30, marcher est possible pour Yanis, qui est à 25 min du lycée. Léa est à 40 min à pied. Tous deux doivent arriver à 8 h. Qu’est-ce qui peut expliquer des choix différents ?',['Ils n’ont pas le même besoin puisqu’ils habitent à des distances différentes.','Leur heure d’arrivée commune rend les mêmes moyens possibles pour chacun.','Comme la marche ne coûte rien, elle respecte le délai pour chacun.','La durée demandée par la marche n’est pas compatible avec le délai pour Léa.'],3,'Yanis dispose des 25 min nécessaires ; Léa n’a pas les 40 min nécessaires. Même objectif, contraintes différentes.'],
 ['Quelle est la fonction principale d’une société d’assurance ?',['Aider les ménages par des prestations non marchandes','Fournir un service financier de couverture des risques','Produire un bien matériel contre une prime','Redistribuer les prélèvements obligatoires'],1,'Une assurance vend une couverture contre les risques : c’est un service financier, pas un bien matériel ni une prestation publique.'],
 ['Un collège public prête gratuitement des manuels aux élèves. À quel groupe appartient l’organisme qui rend ce service ?',['ISBLSM, parce que les élèves ne paient pas le prêt','Ménages, parce qu’ils sont bénéficiaires du prêt','Sociétés non financières, parce que les manuels sont des biens','Administrations publiques, parce que le service est organisé par un établissement public'],3,'On identifie celui qui fournit le service. Sa gratuité n’en fait pas une association et le bénéficiaire n’est pas le fournisseur.'],
 ['Quel organisme relève des ISBLSM dans les cas décrits ?',['Une association indépendante qui offre un soutien aux familles, financé par des dons','Une commune qui organise une permanence gratuite','Une société qui vend aux familles des séances de soutien au tarif habituel','Une banque qui gère les paiements des familles'],0,'L’association indépendante fournit un service privé non marchand aux ménages ; la commune relève des administrations publiques.'],
 ['Du point de vue français, qui relève du reste du monde ?',['Un atelier résident en France qui commande en Belgique','Une étudiante suisse résidente en France qui achète en France','Un fournisseur non résident en France qui livre un client résident','Une société résidente en France dont un associé est étranger'],2,'La résidence économique est le critère, pas la nationalité ou la propriété seule.'],
 ['Dans une boutique de vélos, quel exemple est un service marchand ?',['Le prix d’un vélo d’occasion acheté par le client','La remise gratuite d’une notice à tous les visiteurs','La vente d’une pompe à vélo','Le réglage des freins facturé au tarif habituel'],3,'Le réglage est une prestation fournie contre un prix économiquement significatif. Les ventes du vélo et de la pompe portent sur des biens.'],
 ['Une table est utilisée plusieurs années et une baguette est consommée dans la journée. Quel classement est correct ?',['La table est un bien durable ; la baguette, un bien non durable.','La baguette est durable parce qu’il faut en acheter régulièrement.','Les deux biens sont durables, puisqu’ils sont vendus.','Les deux biens sont non durables, puisqu’ils finissent par s’user.'],0,'C’est la durée d’utilisation de chaque bien qui compte, pas la fréquence de l’achat, le fait de payer, ni l’usure éventuelle.'],
 ['Un atelier municipal est gratuit pour les participants. Quel indice montre qu’il mobilise des ressources coûteuses ?',['Il bénéficie à des personnes qui auraient aussi pu rester chez elles.','Une séance ressemble à celle proposée par une entreprise.','Les locaux sont chauffés et l’animateur est rémunéré.','Le nombre de visiteurs est limité à quinze par séance.'],2,'Le chauffage et la rémunération sont des coûts. La jauge limite l’accès, mais ne mesure pas directement ce coût.'],
 ['Un magasin vend une ampoule, propose sa pose et facture parfois un contrôle électrique. Quel élément est un bien ?',['La pose de l’ampoule','L’ampoule remise au client','Le contrôle électrique','Le diagnostic réalisé avant l’installation'],1,'L’ampoule est un objet. Les trois autres éléments sont des travaux réalisés pour le client.'],
 ['Une salle pourrait accueillir les groupes, mais on dispose de 10 tables alors qu’il en faudrait 14 simultanément. Quelle limite bloque ici ?',['La quantité de mobilier disponible','L’espace total de la salle','La durée de la séance','Le tarif de location'],0,'La salle peut accueillir les groupes ; ce sont les quatre tables manquantes qui empêchent l’organisation prévue.'],
 ['Un présentoir coûte 42 €, prend 30 min et occupe 5 m² ; le club a 40 €, 45 min et 6 m². Quelle contrainte bloque le projet ?',['L’espace','Le temps','Le budget','L’information sur le prix'],2,'Seul le prix dépasse une limite : il manque 2 €. Le prix est connu et les autres contraintes sont respectées.'],
 ['Les dimensions du présentoir sont connues, mais celles du stand n’ont pas été communiquées. Qu’est-ce qui empêche de conclure pour l’instant ?',['On sait déjà que le stand est trop petit.','Il manque une information pour vérifier la surface disponible.','Le montage dépasse la durée disponible.','Le revenu est insuffisant puisque la surface n’est pas connue.'],1,'Le manque d’information empêche de conclure que l’espace est insuffisant aussi bien que de confirmer qu’il suffit.'],
 ['Un fabricant reçoit 60 demandes d’affiches ; il a 45 feuilles, une par affiche, sans réapprovisionnement immédiat. Pourquoi doit-il ajuster ou prioriser les demandes ?',['Il peut traiter toutes les demandes en modifiant seulement leur ordre.','Deux demandes portant sur la même quantité peuvent être servies avec la même feuille.','Tant que le prix de la feuille est inchangé, la quantité ne limite pas la production.','La quantité disponible ne permet pas de réaliser les 60 affiches demandées.'],3,'La quantité bloque : 45 feuilles permettent 45 affiches, soit 15 de moins que les demandes. Un changement d’ordre ne crée pas de feuilles.'],
 ['Tu as 30 € au maximum et 50 min avant ton rendez-vous. Quelle option respecte les deux limites ?',['A : 32 €, 30 min','B : 27 €, 40 min','C : 22 €, 70 min','D : 31 €, 55 min'],1,'B respecte budget et durée. A dépasse le budget ; C dépasse le délai ; D dépasse les deux.'],
 ['A coûte 15 € et prend 45 min ; B coûte 20 € et prend 20 min. Les deux sont faisables. Quelle recommandation répond à la priorité annoncée : gagner du temps ?',['A : elle est moins chère de 5 €.','A : elle profite d’un délai de 45 min.','B : elle est la moins coûteuse des deux.','B : elle libère 25 min par rapport à A.'],3,'Les deux options sont faisables. Seule la dernière proposition choisit l’option rapide et le justifie avec une différence exacte.'],
 ['Tu dois t’entraîner aujourd’hui. Ton budget est 30 € ; une place coûte 24 € et est disponible aujourd’hui. Quelle phrase justifie le choix à la fois par l’objectif et par une contrainte ?',['Je prends la place : elle est disponible aujourd’hui et ses 24 € restent sous mon plafond de 30 €.','Je prends la place : elle coûte 24 €, sans vérifier si je peux m’entraîner aujourd’hui.','Je prends la place : elle est disponible aujourd’hui, donc son prix n’a pas d’importance.','Je prends la place : en gardant 24 € sur 30 €, j’ai une marge de 24 €.'],0,'La première phrase relie la disponibilité à l’objectif et le prix au budget. La marge réelle serait 6 €, pas 24 €.'],
 ['Une salle gratuite n’est pas disponible pour l’unique créneau où tout le groupe est présent. Que faire ?',['Confirmer cette salle, puis déplacer le groupe même si ce créneau ne peut pas changer.','Écarter toutes les salles payantes même si le budget le permet.','Écarter la salle gratuite pour ce créneau et comparer les autres salles disponibles.','Choisir la salle la moins chère avant de vérifier son créneau.'],2,'La disponibilité horaire est une contrainte indépendante du prix. On compare ensuite les options compatibles.']
];
const quizVf=[
 ['Nora peut emprunter ou acheter des chaussures de sport adaptées. Dans ce cas, acheter une marque précise est le besoin à satisfaire.',false,'Le besoin est de se chausser pour le sport. Emprunter ou acheter des chaussures adaptées sont deux moyens.'],
 ['Un élève peut satisfaire le même besoin de déplacement à pied ou à vélo, si les deux moyens lui permettent d’arriver à temps.',true,'Le but peut être identique même si le moyen change.'],
 ['Si le départ d’un train est imminent, arriver à la gare peut devenir plus urgent sans que le besoin de déplacement change.',true,'Le contexte modifie la priorité ; il ne transforme pas le moyen de déplacement en besoin.'],
 ['Une personne salariée qui achète des aliments reste classée parmi les ménages du point de vue de la consommation.',true,'Une personne peut participer à l’économie de plusieurs façons. Acheter pour sa consommation relève des ménages.'],
 ['Une menuiserie qui vend du mobilier à une banque devient une société financière parce que son client est une banque.',false,'La menuiserie reste une société non financière : on regarde sa fonction, pas celle du client.'],
 ['Une association établie à l’étranger qui rend un service à des résidents relève du reste du monde du point de vue français.',true,'Le classement repose sur la résidence économique de l’organisation dans cette relation avec la France.'],
 ['Une coupe se classe comme un bien durable dès lors que le résultat reste visible plusieurs semaines.',false,'La coupe vendue est une prestation. Le temps pendant lequel on voit son résultat ne la rend pas matérielle.'],
 ['Un vélo utilisé plusieurs années est un bien durable, qu’il soit neuf ou acheté d’occasion.',true,'La durée d’utilisation est le critère ; le fait qu’il ait été vendu d’occasion ne change pas sa nature.'],
 ['Quand la médiathèque prête un livre sans paiement, le prêt peut avoir un coût même s’il est gratuit pour l’usager.',true,'Les agents, les locaux et le matériel restent nécessaires.'],
 ['Quinze places sont gratuites pour vingt participants intéressés. La gratuité empêche de parler de rareté dans cette situation.',false,'Le nombre de places est inférieur au nombre de personnes intéressées : une ressource peut être rare sans prix.'],
 ['Si le prêteur n’a pas confirmé le retrait pour vendredi, l’information sur la disponibilité manque encore.',true,'Il faut obtenir la confirmation avant de considérer la solution comme acquise.'],
 ['Un atelier gratuit dure 70 min, dans un créneau de 50 min. L’absence de dépense suffit à rendre ce choix réalisable.',false,'La durée dépasse le créneau de 20 min ; respecter le budget ne suffit pas.'],
 ['Réserver la même salle en même temps pour deux ateliers incompatibles résout l’arbitrage entre eux.',false,'Il faut retenir un usage, trouver une autre salle ou déplacer un atelier.'],
 ['Deux choix possibles peuvent être justifiés différemment si l’un privilégie le temps et l’autre préserve le budget.',true,'Des priorités différentes peuvent conduire à deux choix cohérents dès lors que les contraintes sont respectées.'],
 ['« Cette formule coûte 46 € » suffit à justifier qu’elle est compatible avec le budget et prête dans le délai.',false,'Il faut comparer 46 € au plafond et vérifier une donnée de durée ou de disponibilité.']
];
if(quizQcm.length!==20||quizVf.length!==15)throw new Error('Banque 5.1 incomplète.');
const quizV51=quizLegacy.map((q,i)=>{
 const [enonce,options,reponse,explication]=i<20?quizQcm[i]:[quizVf[i-20][0],['Vrai','Faux'],quizVf[i-20][1]?0:1,quizVf[i-20][2]];
 if(reponse!==q.reponse)throw new Error('Indice modifié : '+q.id);
 return {...q,id:q.id+'-v51',legacyId:q.id,enonce,options,reponse,explication};
});
atelierAEI.context=[
 'Le club Sonothèque présente ses podcasts samedi. Il veut ouvrir une cabine d’écoute dès l’accueil des visiteurs : il lui faut au moins deux postes utilisables en même temps. Le club dispose de 48 € pour le matériel. L’équipe ne peut monter et tester les casques que le vendredi, pendant 40 minutes.',
 'Un commerce propose un pack prêt à poser ; la maison de quartier peut prêter trois casques à condition de confirmer sa réservation ; une troisième formule consiste à adapter des écouteurs déjà disponibles. Le club ne peut retenir qu’une formule. Une troisième place serait utile, mais elle n’est pas prioritaire par rapport à l’ouverture samedi matin.',
 'Tu conseilles l’équipe avant la fermeture du commerce vendredi. La maison de quartier n’a pas encore répondu. Distingue ce qu’on sait déjà, ce qui doit être vérifié et la solution que tu retiendrais si la réponse n’arrive pas à temps.'
];
atelierAEI.document.headers=['Solution','Dépense','Montage et essai','Postes','Samedi matin'];
atelierAEI.document.note='Cas et données fictifs. L’installation inclut un essai d’écoute. Les options ne sont pas cumulables. Les 18 € du prêt couvrent le transport et les accessoires, pas la location des casques.';
atelierAEI.problem='Quelle solution recommandes-tu pour garantir deux postes samedi ? Explique ce qui pourrait te faire changer de décision et appuie-toi sur les données du dossier.';
atelierAEI.models=[
 'Je recommande le pack prêt à poser si le club doit décider avant de recevoir une confirmation du prêt.',
 'Il faut vérifier séparément le coût, le temps de préparation, le nombre de postes et la disponibilité. L’adaptation dépasse le créneau. Le prêt répondrait au besoin en mobilisant moins d’argent et offrirait un troisième poste ; sans confirmation, il ne garantit pas l’ouverture. Le pack confirmé constitue alors la solution de repli.',
 'Le pack offre 2 postes ; 46 € restent sous 48 € et 20 min sous 40 min. Les écouteurs dépassent le créneau de 10 min (50 contre 40). Si le prêt de 3 casques est confirmé à temps, ses 18 € et ses 35 min rendent ce choix possible et permettent de conserver 30 € du budget.'
];
atelierAEI.criteria=[
 'J’affirme une décision et précise dans quelle situation elle vaut.',
 'Je compare les options et distingue une contrainte dépassée d’une information manquante.',
 'Je relie au moins deux données exactes à la faisabilité ou à la priorité.'
];

  window.EV5Content={lecons,syntheses,cartes,questions:quizV51,quizLegacy,defisLegacy,atelierAEI};
})();
