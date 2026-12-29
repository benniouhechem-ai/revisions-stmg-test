# DÉDALE — continuité des missions

## Rôle et limites
Simulations uniquement, dans le périmètre du mandat. Dépôt laboratoire seulement. Aucun composant partagé modifié sans autorisation de la Direction générale. Validation pédagogique, graphique et fonctionnelle : Direction générale et Orion.

## DÉDALE-001 — C04 « L’Atelier des possibles » (29/12/2026)
Départ : CODEX-010, commit `1a9344a`. Branche : `dedale-001`.

### Où est le code
`m009.js`, module `Atelier` (interface et graphismes SVG/CSS). `m009-core.js` (calculs) et `m009/data.js` sont inchangés.

### Conception
| Mission | Objectif de jeu | Notions |
|---|---|---|
| 1 Prise de poste | 40 pupitres à la main (2/2/2) | travail, combinaison, poste limitant |
| 2 La grosse commande | 58 pupitres, 580 € max | substitution, complémentarité, formation, investissement |
| 3 Le camion en retard | 45 pupitres, 550 € max | contrainte de matière, arbitrage |
| 4 Le labo | qualifier les moyens, essayer | R&D, intrants/résultats, progrès technique, innovation |

Pendant le cycle, chaque poste avance à sa capacité : files d’attente, postes en attente et stock sont calculés, pas décoratifs.
Les étoiles ne donnent aucune récompense. La validation de l’activité reste celle de `remaining(4)`. Clé et format de sauvegarde inchangés.

### Hypothèses
- Économiques : celles de M009, inchangées (salaire 80 €, découpeuse 150 €, formation 30 €, budget 580 €, 72 ou 45 panneaux).
- Ajout de jeu : plafond de 550 € en mission 3 (minimum possible pour 45 pupitres, vérifié sur toutes les combinaisons).
- Personnages fictifs : Inès, M. Weber, Sami, Lina.
- La découpeuse est un service payé par cycle : le jeu précise que seul un achat durable serait un investissement.
- Animation de 6 secondes pour 4 heures, avec bouton « aller à la fin » ; désactivée si l’appareil demande moins de mouvement.

## Tests
`node dedale/tests/c04.js` (Playwright). Chromium, 320, 390, 768 et 1440 px : résultats économiques, limites d’équipe, parcours complet, progression, reprise de sauvegarde (actuelle, ancienne, illisible), rendu de C05/C06, clavier, hors connexion après première installation.
Comparaison ponctuelle avec `main` : C05 et C06 produisent le même affichage et la même sauvegarde.

Non testés : appareils réels, Safari, Firefox, lecteur d’écran, durée de jeu avec des élèves (10 à 15 minutes visées, non mesurées).

## Limites et points ouverts
- `sw.js` (partagé) : nom du cache passé à `codex-010-v3-dedale-001`, sur autorisation de la Direction générale (29/12/2026). Mise à jour testée en local depuis CODEX-010 : nouveau jeu reçu, sauvegarde conservée, fonctionnement hors connexion. À changer à chaque futur déploiement, avec autorisation.
- Le pied de page affiche toujours « CODEX-010 » (hors périmètre).
- La prévision du résultat avant lancement, présente dans l’ancienne version, est retirée : l’élève découvre le résultat en lançant le cycle.
- Personnages et décors volontairement simples ; pas de son.

## Retour arrière
Annuler le commit de la mission (`git revert`), sans autre migration.

## Mission suivante
DÉDALE-002 remplace la conception et les conditions ci-dessus : voir `DEDALE-002.md`.
