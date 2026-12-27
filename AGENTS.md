# ÉduVision — Consignes de développement

## Périmètre

- Ce dépôt est un laboratoire de développement et de test. Ne travailler que dans ce dépôt, dans le périmètre explicitement autorisé.
- Avant toute modification, vérifier la racine du dépôt, la branche, les remotes, le commit de départ et les changements existants.
- Créer une branche de travail dédiée à chaque mission autorisée. Préserver les modifications préexistantes et ne pas modifier directement `main`.
- Ne pas pousser, créer de pull request, fusionner, publier ni déployer sans autorisation explicite portant sur l'action et sa destination. Ne pas déclencher indirectement une publication.
- Ne pas accéder à d'autres dépôts, modifier les permissions, les secrets ou les workflows de déploiement sans autorisation spécifique.
- Ne jamais inclure de secrets ou de données personnelles dans les fichiers, journaux ou livrables. Examiner les scripts et dépendances avant exécution.

## Méthode de développement

1. Identifier le périmètre, la version de départ, les critères d'acceptation et les livrables attendus. Demander une clarification en cas d'ambiguïté déterminante.
2. Lire les consignes locales et les fichiers pertinents ; préserver l'architecture existante.
3. Appliquer le changement minimal nécessaire. Éviter les refontes, dépendances et modifications hors périmètre.
4. Effectuer les tests ciblés et les contrôles de non-régression proportionnés au risque. Examiner le diff final.
5. Présenter le résultat, les preuves et les limites ; attendre l'autorisation avant toute action supplémentaire.

## Qualité et non-régression

ÉduVision est une application web de révision destinée notamment aux élèves de première STMG.

- Préserver les contenus, règles pédagogiques, barèmes, visuels et parcours validés sauf demande explicite.
- Vérifier les simulations modifiées, leurs cas limites et leurs résultats attendus.
- Préserver la persistance locale et tester les migrations si le stockage change.
- Préserver le fonctionnement PWA hors ligne ; vérifier le service worker et le cache si concernés.
- Contrôler les erreurs de console, les chargements de ressources et les débordements selon le changement.
- Vérifier le rendu aux largeurs pertinentes (320, 390, 768, 1440 px si utile), la navigation clavier et les contrastes.
- Préserver les fonctionnalités et chapitres non concernés.
- Ne jamais inventer un résultat de test. Distinguer les tests exécutés et les tests non réalisés.
- Les contrôles de développement ne remplacent pas une validation indépendante ni une autorisation de publication.

## Livraison

Le compte rendu, en français, indique :

- objet de la mission, dépôt, branche et commit de départ ;
- modifications réalisées et fichiers concernés ;
- tests exécutés, commandes, résultats et tests non réalisés ;
- risques résiduels et modalités de vérification ou de retour arrière si pertinentes ;
- état du livrable et décision attendue.

Ne pas déclarer une validation ou un déploiement non vérifié. S'arrêter à la fin du périmètre autorisé.
