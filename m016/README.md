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

Dans m009/course.js, la dernière référence de chaque question désigne le dossier après lequel elle apparaît. L’ordre visuel varie selon les documents. Conserver les identifiants, les renvois et les points. Les compléments Neoïs de m016/credits.js sont affichés après tentative. Les douze annexes PDF suivent les corrections correspondantes. Les six images des fiches viennent du ZIP Atlas M016 séparé. Les PDF Atlas M016 remplacent leurs homologues, y compris la BD C05 au format A4 paysage. Conserver les cinq WebP de la BD et archiver l’original M014 dans la branche de référence.
