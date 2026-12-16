# Éco Révisions STMG | V4.2.3
**Chapitre 3 : Les échanges économiques • Première STMG • Lycée Montaigne, Mulhouse**

Version expérimentale. Le site officiel et le laboratoire en ligne n’ont pas été modifiés. Le dossier contient une application statique, sans compilation, connexion à un compte ou service externe.

## Essayer la version sans la publier

1. Décompresser l’archive dans un dossier vide. Ouvrir `index.html` pour voir l’interface. Pour tester la PWA et le mode hors connexion, ouvrir un terminal dans le dossier décompressé, exécuter `python -m http.server 8000` (ou `py -m http.server 8000` sous Windows) et ouvrir `http://localhost:8000/`. Une ouverture par double-clic ne permet pas de vérifier le service worker.
2. Choisir **Mon programme → Chapitre 3**. Les deux entrées principales sont **Les sept mini-leçons** et **La ville économique**. Les huit modules, dont Objectif BAC et la partie du bilan à corriger par l’enseignant, restent accessibles.
3. Dans la mini-leçon 1, comparer **L’essentiel**, **En pratique** (Léa, 1 600 € de salaire et 45 € de réparation), **Deviens expert** (Interdépendance) et **À toi de jouer** (quatre défis). Les autres leçons suivent le même plan.
4. Dans la ville : **Observer → Un vélo réparé** pour rejouer l’animation ; **Construire** pour dessiner les échanges de Léa ; **Une décision, plusieurs conséquences** pour suivre le financement du vélo électrique des Martin. Le bleu désigne le réel, le vert le monétaire.
5. Pour vérifier le hors-ligne, laisser le service worker s’activer lors de la première visite, puis se déconnecter et recharger. Les réponses et l’autoévaluation sont conservées dans le navigateur, sans synchronisation. Les 28 nouveaux défis ont un état séparé des anciens mini-quiz.

## Déployer sur le laboratoire uniquement, après validation

1. Confirmer que le dépôt est **`benniouhechem-ai/revisions-stmg-test`**, jamais `benniouhechem-ai/revisions-stmg`. Vérifier dans **Settings → Pages** la branche et le dossier de publication déjà configurés (habituellement `main`, racine). Noter le commit fonctionnel actuel pour pouvoir revenir en arrière.
2. Publier ensemble **le contenu** de l’archive : `index.html`, `manifest.json`, `sw.js`, les fichiers JavaScript/CSS, les icônes et le dossier complet `c03-art/`. Ne pas aplatir `c03-art/` et ne pas téléverser le ZIP tel quel. Les fichiers de compte rendu peuvent rester hors du dépôt. Si un ancien `c03-mini.js` subsiste dans le laboratoire, il n’est plus utilisé.
3. Attendre la fin du déploiement GitHub Pages et ouvrir **https://benniouhechem-ai.github.io/revisions-stmg-test/** avec un profil de navigateur réservé au laboratoire. Vérifier l’étiquette **V4.2.3**, la navigation, puis le rechargement hors connexion. Pour tester une migration, ouvrir la version précédente dans ce même profil *avant* le déploiement et saisir des réponses fictives. Revenir après publication et vérifier qu’elles sont toujours présentes. Ne pas effacer les « données du site » : cela effacerait aussi la progression.
4. Les caches des deux sites sont distincts par chemin, mais leurs adresses GitHub Pages ont le **même domaine** ; les clés historiques de progression peuvent donc être partagées. Utiliser un profil séparé pour éviter de modifier une progression réelle. Si un retour est nécessaire, restaurer sur **le laboratoire uniquement** les fichiers de son dernier commit fonctionnel, service worker inclus. Vérifier le retour en ligne sans effacer le stockage.

## Repères

- `c03-showcase.*` : navigation, accueil, parcours et passeport.
- `c03-lessons.*`, `c03-challenges.*` : écrans des mini-leçons et défis.
- `c03-circuit.*`, `c03-build.*`, `c03-story.*` : ville, construction et scénarios.
- `c03-data.js` : données pédagogiques du pilote, inchangées. `legacy-data.js` conserve le contenu des autres chapitres.
- `c03-art/` : illustrations locales optimisées. Les maquettes transmises ne sont pas incluses comme captures ou interfaces cliquables.
- `sw.js` : cache V4.2.3, limité au chemin du site. Les illustrations de référence, chapitres et nouveaux composants sont précachés.
- Les chaînes du scénario des Martin sont conditionnelles lorsque cela s’impose : accord de la banque, vente soumise à TVA ou origine importée. Aucun intérêt, taux, emploi induit ou TVA nette n’est chiffré sans données adaptées.

**Limites** : navigateur de bureau et émulation des tailles tablette et smartphone ; pas de test sur appareils physiques ni sur le réseau du lycée. Les travaux corrigés par un enseignant ne sont pas validés automatiquement. Aucune mise en production n’a été effectuée.
