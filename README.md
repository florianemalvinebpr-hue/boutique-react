# boutique-react

Mini-boutique en ligne réalisée avec React et TypeScript : un catalogue de produits avec recherche, filtre par catégorie et panier.

## Lancer le projet

    npm install
    npm run dev

## Comparaison des deux ateliers

1. Appels à afficherPanier() / afficherCatalogue() : 
 Dans l'atelier 1, j'appelais "afficherPanier()" :3 fois (ajout, retrait,
démarrage) et "afficherCatalogue()": 1 fois au démarrage. Je la donnais aussi
à 2 écouteurs, pour la recherche et la catégorie. Dans l'atelier 2, je ne
les appelle plus : quand l'état change, React met l'écran à jour.

2. Fichiers identiques, et pourquoi : 
types.ts, catalogue.ts, outils.ts et panier.ts sont identiques.
Ils contiennent les données et les calculs, sans toucher à l'affichage.

3. Un avantage et une difficulté : 
Un avantage : avec les composants, le code est mieux rangé et je n'ai
plus à rafraîchir l'écran moi-même. 
Une difficulté : transmettre les fonctions comme "onAjouter" d'un composant à l'autre.