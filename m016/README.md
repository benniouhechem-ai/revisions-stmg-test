# M016 · Maintenance technique

La base de comparaison est e34ddc08647656576a50528c58a48126e29d5179. Les chemins m014 sont conservés pour permettre la reprise des fichiers identiques.

## Actualiser les ressources

1. Vérifier les livraisons d’Orion et les versions avant remplacement. Pour tout chemin ajouté ou supprimé, adapter la liste names dans sw.js et les références dans l’interface.
2. Si la scène ou son interface change, exécuter python3 dedale/integrer.py. Le moteur et le format des sauvegardes restent protégés.
3. Depuis la racine, exécuter python3 m016/manifest.py en dernier. Le script recalcule les empreintes des fichiers listés et donne un nouveau nom au cache si nécessaire. Relancer le script ne doit ensuite produire aucun changement. Sans cette étape, le service worker refusera les fichiers modifiés.
4. Tester sur localhost ou HTTPS avec un profil neuf et un profil M014, puis en mode hors connexion. Vérifier les 31 ressources de l’atelier et le Passeport. Toute modification d’un PDF impose une première ouverture en ligne de sa nouvelle version.

## Lecture

Le pourcentage indique le grossissement relatif à la vue ajustée. Un pincement ou les boutons − et + modifient l’échelle. Le pourcentage rétablit la vue d’ensemble. Double-clic pour basculer entre vue ajustée et triple grossissement. Les flèches changent de planche à taille ajustée. En zoom, elles assurent le défilement dans la zone de lecture quand celle-ci a le focus. Alt et flèche, ou les boutons, permettent de changer de page en conservant le grossissement. Chaque nouvelle planche repart du haut à gauche. Le zoom est local au lecteur et ne modifie pas les données des élèves.

## Évaluations

Dans m009/course.js, la dernière référence de chaque question désigne le dossier après lequel elle apparaît. L’ordre visuel varie selon les documents. Conserver les identifiants, les renvois et les points. Les compléments Neoïs de m016/credits.js sont accessibles dès la consultation du corrigé. Les douze annexes PDF suivent les corrections correspondantes. Les six images des fiches viennent du ZIP Atlas M016 séparé. Les PDF Atlas M016 remplacent leurs homologues, y compris la BD C05 au format A4 paysage. Conserver les cinq WebP de la BD et archiver l’original M014 dans la branche de référence.

## Référentiel technique permanent · M017

### Raisonner et Comprendre

Dans m009/data.js, remplacer uniquement les propriétés raisonner de Lessons009 pour C04, C05 et C06. Conserver Legacy009, contentVersion et les clés C04 à C06 des brouillons ev424.reason.drafts. Le composant AEI associe les éléments dans l’ordre A, E, I. Les leçons Neo11 gardent leurs identifiants de lecture et leurs textes. Le composant EVC01Prod002 affiche les illustrations Atlas à côté du premier paragraphe ou en dessous sur petit écran.

### Évaluer

Le sujet et le corrigé sont consultables dans les deux sens, y compris après remise. Les réponses numériques sont facultatives. La consultation seule ne valide aucune activité. Pour un devoir autoévalué, conserver les points, le barème et la validation complète de la grille. Sur C04 à C06, la preuve est un bilan soumis avec toutes les notes dans les bornes. C02 conserve son dossier à onglets libres.

### Simuler

Le journal stmg-modules-v2-eco-N enregistre une seule réalisation par chapitre. STMGProgress.read et record fusionnent les identifiants déjà acquis avec les preuves locales. La réussite, la répétition et le commentaire écrit ne conditionnent pas la réalisation. Conserver le seuil de 80 % et toute récompense attribuée. Les Passeports C01 et C03 incluent désormais Simuler dans les sept activités. C02 garde ses quatre activités.

- C01, fabrique. Une sortie ou un aménagement confirmé, ou toutes les situations de besoins vérifiées, constituent une réalisation. Une sélection provisoire ne suffit pas.
- C03, circuit. Une construction vérifiée avec tous les flux attendus compte même si des flux sont erronés. Un scénario demande toutes les étapes jusqu’à la dernière. Les anciens circuits enregistrés comme vérifiés et complets sont repris. Une simple exploration ne compte pas.
- C04, immersion. L’interface de l’atelier signale le bilan au terme de la production ou à l’ouverture des résultats. Le lancement écrit une tentative avant la fin de l’animation. Ne jamais en déduire seul une réalisation. Conserver missionDone.
- C05 et C06, immersion. La vérification du bilan avec les montants et classements renseignés suffit, même en cas d’erreur. La reprise utilise les champs présents et le témoin checked. Un contrôle vide ou un brouillon seul ne suffisent pas.

Après modification, régénérer m009.js si nécessaire puis sw.js avec les commandes ci-dessus. Contrôler le cache codex-017, les anciens brouillons, les résultats échoués et réussis, les abandons et la stabilité après rechargement.
