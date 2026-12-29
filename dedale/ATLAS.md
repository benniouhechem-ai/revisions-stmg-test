# Dossier de transmission à Atlas — L’Atelier des possibles

## Comment remplacer un dessin
1. Dans `atelier/ressources.js`, ajouter `src:'…'` à la ressource (ou `srcEtats:{etat:'…'}` pour une image par état).
2. Ne toucher ni au moteur, ni à l’état, ni à l’interface.
3. Préférer des `data:` SVG : ils fonctionnent hors connexion sans autre changement. Des fichiers séparés devraient être ajoutés à la liste de `sw.js`, ce qui demande une autorisation.
4. Aucun texte, bouton ou chiffre dans les images.

Les dimensions sont des recommandations ; l’image est contenue dans son emplacement sans déformation (le décor est recadré).
Pour la scie, les éléments de classe `dz-spin` tournent quand elle est active (SVG intégré seulement).

## Manifeste

### `decor.atelier`
- Fonction : Fond de la zone de production
- Format attendu : SVG ou WebP
- Dimensions recommandées : 1200×600
- Transparence : Non
- Point d’ancrage : centre
- Zone et déplacement : Couvre les cinq zones ; bords recadrables
- États visuels : normal
- Animation : Statique. Contraste faible sous les textes.

### `directeur`
- Fonction : Guide pédagogique permanent
- Format attendu : SVG, WebP ou PNG
- Dimensions recommandées : 256×256
- Transparence : Oui
- Point d’ancrage : centre bas
- Zone et déplacement : Fixe, à gauche de la bulle
- États visuels : accueil, explique, inquiet, bravo
- Animation : Une image par état, sans texte.

### `salarie`
- Fonction : Salarié à un poste
- Format attendu : SVG, WebP ou PNG
- Dimensions recommandées : 96×128
- Transparence : Oui
- Point d’ancrage : centre bas (pieds)
- Zone et déplacement : Zone « équipe » des trois postes ; se déplace entre elles
- États visuels : attente, travail, operateur
- Animation : Le code anime apparition, déplacement et balancement pendant le travail.

### `salarie.forme`
- Fonction : Salarié formé (identifiable)
- Format attendu : SVG, WebP ou PNG
- Dimensions recommandées : 96×128
- Transparence : Oui
- Point d’ancrage : centre bas (pieds)
- Zone et déplacement : Identique au salarié
- États visuels : attente, travail, operateur
- Animation : Doit se distinguer sans la couleur seule (étoile, forme).

### `poste`
- Fonction : Plan de travail de chaque poste
- Format attendu : SVG ou WebP
- Dimensions recommandées : 320×80
- Transparence : Oui
- Point d’ancrage : centre bas
- Zone et déplacement : Sous l’équipe
- États visuels : decoupe, assemblage, finition
- Animation : Statique.

### `machine.scie`
- Fonction : Machine A, découpe
- Format attendu : SVG, WebP ou PNG
- Dimensions recommandées : 256×192
- Transparence : Oui
- Point d’ancrage : centre bas
- Zone et déplacement : Emplacement machine de la découpe
- États visuels : absente, inactive, active
- Animation : Le code fait vibrer la machine active.

### `machine.station`
- Fonction : Machine B, assemblage assisté
- Format attendu : SVG, WebP ou PNG
- Dimensions recommandées : 256×192
- Transparence : Oui
- Point d’ancrage : centre bas
- Zone et déplacement : Emplacement machine de l’assemblage
- États visuels : absente, inactive, active
- Animation : Le code fait vibrer la machine active.

### `machine.ponceuse`
- Fonction : Machine C, ponceuse
- Format attendu : SVG, WebP ou PNG
- Dimensions recommandées : 256×192
- Transparence : Oui
- Point d’ancrage : centre bas
- Zone et déplacement : Emplacement machine de la finition
- États visuels : absente, inactive, active
- Animation : Le code fait vibrer la machine active.

### `panneau`
- Fonction : Panneau brut (une vignette = 5 pièces)
- Format attendu : SVG ou PNG
- Dimensions recommandées : 64×24
- Transparence : Oui
- Point d’ancrage : coin inférieur gauche
- Zone et déplacement : Stock et flux avant découpe
- États visuels : normal
- Animation : Empilable ; circule horizontalement ou verticalement.

### `piece.decoupee`
- Fonction : Pièces découpées en attente
- Format attendu : SVG ou PNG
- Dimensions recommandées : 64×24
- Transparence : Oui
- Point d’ancrage : coin inférieur gauche
- Zone et déplacement : Devant l’assemblage et flux
- États visuels : normal
- Animation : Empilable.

### `pupitre.assemble`
- Fonction : Pupitres assemblés en attente
- Format attendu : SVG ou PNG
- Dimensions recommandées : 64×48
- Transparence : Oui
- Point d’ancrage : coin inférieur gauche
- Zone et déplacement : Devant la finition et flux
- États visuels : normal
- Animation : Empilable.

### `pupitre.fini`
- Fonction : Pupitres terminés
- Format attendu : SVG ou PNG
- Dimensions recommandées : 64×48
- Transparence : Oui
- Point d’ancrage : coin inférieur gauche
- Zone et déplacement : Stock de produits finis
- États visuels : normal
- Animation : Apparition progressive.

### `zone.stockage`
- Fonction : Rayonnage des deux stocks
- Format attendu : SVG ou WebP
- Dimensions recommandées : 240×240
- Transparence : Oui
- Point d’ancrage : centre bas
- Zone et déplacement : Arrière-plan des zones de stock
- États visuels : matieres, finis
- Animation : Statique.

### `flux`
- Fonction : Repère de circulation entre zones
- Format attendu : SVG
- Dimensions recommandées : 48×48
- Transparence : Oui
- Point d’ancrage : centre
- Zone et déplacement : Entre deux zones ; pivoté de 90° sur téléphone
- États visuels : arret, marche
- Animation : La vitesse des pièces suit le débit réel.
