---
source: 17740cd89c24fe01922be3341cdb028dc1eefb0b
---

Ces tables servent pour le TD 3 et pour les exercices sur les lois de Poisson et normale, qu'on fait sans calculatrice. Les valeurs se lisent à l'écran ; voici comment s'en servir.

## Loi de Poisson

La première table donne les probabilités de la loi de Poisson : la probabilité que X vaille k est e puissance moins lambda, fois lambda puissance k sur factorielle k, avec lambda égal à n p quand on approche une binomiale. Chaque colonne correspond à une valeur de lambda, de 1 à 10, avec aussi 1,5. Chaque ligne correspond à une valeur de k, à partir de zéro. Dans une colonne, les probabilités montent jusqu'à un maximum situé vers k égale lambda, puis redescendent vers zéro.

Méthode : lire la table de Poisson. La table donne la probabilité que X vaille k, et non la probabilité que X soit inférieur ou égal à k. Pour une probabilité cumulée, on additionne les lignes. Par exemple, pour X de loi de Poisson de paramètre 3, la probabilité que X soit inférieur ou égal à 2 est la somme des lignes zéro, un et deux : 0,0498, plus 0,1494, plus 0,224, soit 0,4232. Et la probabilité que X soit supérieur ou égal à 3 vaut un moins ce résultat, soit 0,5768. Un zéro dans la table signifie une probabilité inférieure à cinq cent-millièmes.

## Loi normale centrée réduite

La deuxième table donne la fonction de répartition de la loi normale centrée réduite, notée phi : phi de t est la probabilité que T soit inférieur ou égal à t, c'est-à-dire l'intégrale de la densité de moins l'infini jusqu'à t. La ligne donne le chiffre des unités et des dixièmes de t, et la colonne le chiffre des centièmes. Ainsi, phi de 1,96 se lit à la ligne 1,9 et à la colonne 0,06. Les valeurs partent de 0,5 pour t égale zéro et se rapprochent de un : vers t égale 3, on dépasse déjà 0,998.

Méthode : utiliser la table de phi. La table ne donne phi de t que pour t positif ou nul ; on se ramène toujours à ces valeurs. Phi de moins t vaut un moins phi de t. La probabilité que T dépasse t vaut un moins phi de t. La probabilité que T soit entre a et b vaut phi de b moins phi de a. Et la probabilité que T soit entre moins t et t vaut deux phi de t moins un. Pour une variable X de loi normale de paramètres m et sigma, on centre et on réduit d'abord, en posant T égale X moins m, sur sigma.

La lecture inverse : pour trouver t tel que phi de t vaille 0,9, on cherche 0,9 à l'intérieur de la table. Il se trouve entre 0,8997 et 0,9015, d'où t environ égal à 1,28. Si la probabilité est inférieure à 0,5, t est négatif : phi de t égale 0,1 revient à phi de moins t égale 0,9, donc t vaut environ moins 1,28.

Valeurs à connaître : phi de 1,645 vaut environ 0,95 ; phi de 1,96 vaut 0,975, donc la probabilité que T soit entre moins 1,96 et 1,96 vaut 0,95 ; et phi de 2,575 vaut environ 0,995.

## Fiche récapitulative

Pour finir, les formules de lecture des tables.

Pour la loi de Poisson, la probabilité cumulée, que X soit inférieur ou égal à k, est la somme des probabilités des valeurs de zéro à k.

La symétrie de phi : phi de moins t égale un moins phi de t.

L'intervalle centré : la probabilité que T soit entre moins t et t vaut deux phi de t moins un.

Et centrer-réduire : T égale X moins m, sur sigma, suit la loi normale de paramètres zéro et un.
