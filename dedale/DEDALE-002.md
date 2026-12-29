# DÉDALE-002 — L’Atelier des possibles (29/12/2026)

## État
- Intégré à l’application (chapitre 4, « Simuler »).
- Page de test : `dedale/apercu.html`. Elle n’écrit rien dans le Passeport économique.

## Contrat de validation (adaptation autorisée par la Direction générale le 29/12/2026)
L’activité est validée quand l’élève a : produit sans machine ni formation ; produit avec une machine ; produit une fois avec une quantité limitée par les panneaux ; rédigé sa justification. Réussir la commande n’est pas exigé. L’essai au labo n’existe plus. Les validations antérieures et les anciens essais sont conservés.

## Après une modification des modules
`python3 dedale/integrer.py`, puis changer le nom du cache dans `sw.js` (avec autorisation).

## Modules (`dedale/atelier/`)
| Fichier | Rôle |
|---|---|
| moteur.js | Calculs, sans interface |
| etat.js | Configuration, décisions, tentatives |
| ui.js | Commandes, affichage, interactions |
| animations.js | Déplacements et journée de 30 s |
| ressources.js | Dessins provisoires et manifeste (voir ATLAS.md) |
| dialogues.js | Tutoriel, rétroactions, notions |
L’intégration à ÉduVision est le septième élément, séparé (`m009.js`).

## Moteur économique
- Capacité d’un poste (/h) = salariés hors opérateur + machine si son opérateur travaille à ce poste.
- Production = partie entière de min(8 × plus petite capacité ; 80 + panneaux commandés).
- Dépenses = 160 € × effectif + machines achetées + 60 € × salariés formés + 3 € × panneaux commandés.
- Productivité = pupitres ÷ (effectif × 8). Coût par pupitre = dépenses ÷ pupitres.
- Flux continu sans temps de transfert : après h heures, chaque poste a traité min(amont ; capacité × h).

## Valeurs et règles choisies (non fixées par le mandat)
- Atelier de départ : 2 / 2 / 2, aucune machine, aucun panneau commandé.
- Une seule formation par salarié, attachée à un poste ; elle ne sert pas à un autre poste.
- Effectif libre de 0 à 10. Un poste vide ou une machine sans opérateur n’empêche pas de lancer : la tentative échoue et le directeur l’explique. Budget ou effectif dépassé : lancement refusé.
- Les 30 dernières tentatives sont conservées.
- Animation réduite : progression par heure, sans mouvement.
- Pendant la production : achats, commandes et carnet de la tentative en cours sont masqués.

## Interactions et animations
Tutoriel en 8 bulles (retour possible, rejouable) ; commandes dévoilées au fil des bulles. Toucher un salarié ouvre ses décisions (déplacer, former, opérer, retirer) ; glisser-déposer facultatif à la souris.
Les animations lisent `moteur.flow` : stock, files d’attente, postes en attente ou débordés, pupitres, compteurs, sous-utilisation.

## Résultats des cas de référence (40 panneaux)
| Stratégie | Dépenses | Production | Productivité |
|---|---:|---:|---:|
| Travail manuel 3/3/2 | 1 400 € | 120 | 1,88 |
| Capital 1+scie/3/2 | 1 380 € | 120 | 2,50 |
| Capital et formation | 1 340 € | 120 | 3,00 |
| Assemblage mécanisé | 1 480 € | 120 | 2,14 |

## Tests
- `node dedale/tests/moteur.js` : 4 références, cas d’échec, balayage de 8 189 181 configurations. Réussites possibles sans machine ni formation, avec machine et avec formation. Coût minimal d’une commande honorée : 1 340 €.
- `node dedale/tests/jeu.js` (Playwright) : Chromium 320, 390, 768, 1440 px ; tutoriel, verrouillage, pause, bilan, carnet, blocages, reprise après rechargement, mouvement réduit.

## Limites et anomalies
- Non testés : vrais appareils, Safari, Firefox, lecteur d’écran, glisser-déposer tactile (non prévu : utiliser les boutons), durée avec des élèves.
- L’équilibre rend « capital et formation » à la fois la moins chère et la plus productive des quatre références ; la station d’assemblage coûte plus que le travail manuel. Conforme aux valeurs du mandat, à observer en classe.
- Sur téléphone, la préparation demande de faire défiler les zones.
- Graphismes provisoires ; pas de son.
