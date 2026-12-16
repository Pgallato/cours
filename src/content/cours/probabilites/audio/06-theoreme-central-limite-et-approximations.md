---
source: 7e8d6ecf7e6caf8bebe5a69ff26cabdf9a70bdcf
---

## Théorème central limite

Théorème : le théorème central limite. Soit une suite de variables aléatoires continues X n, mutuellement indépendantes et ayant toutes la même loi de probabilité. On note S n la somme des n premières, de X un jusqu'à X n. On forme alors la variable Z n : S n, moins son espérance, divisé par la racine de sa variance. Le théorème dit que la suite des Z n converge en loi vers une variable de loi normale centrée réduite, de paramètres zéro et un. Cela signifie que la suite des fonctions de répartition des Z n converge vers celle de la loi normale centrée réduite.

Propriété : l'application. Quand n est grand, c'est-à-dire quand n est supérieur ou égal à 30, la somme S n suit approximativement la loi normale de moyenne l'espérance de S n, et d'écart type la racine de la variance de S n.

Remarque : l'intuition. Additionner beaucoup de petites contributions indépendantes de même loi donne toujours une cloche, quelle que soit la loi de départ : uniforme, exponentielle, Bernoulli, ou autre. C'est pourquoi la loi normale apparaît partout : dans les erreurs de mesure, les sommes de durées, ou le nombre de succès d'une binomiale.

En pratique, si chaque X k a pour espérance mu et pour écart type sigma, alors l'espérance de S n vaut n mu, et sa variance vaut n sigma au carré. La somme S n suit donc approximativement une loi normale de moyenne n mu, et d'écart type sigma racine de n.

Un exemple : une somme de durées. Un traitement comporte 100 tâches indépendantes, dont la durée suit une loi exponentielle de moyenne 2 secondes, donc d'écart type 2 secondes. La durée totale S a pour moyenne 200 secondes, et pour écart type 2 fois racine de 100, soit 20 secondes. Par le théorème central limite, la probabilité que S dépasse 230 secondes est à peu près la probabilité que T dépasse 230 moins 200, sur 20, c'est-à-dire 1,5. Elle vaut un moins phi de 1,5, soit un moins 0,9332, environ 0,067.

## Correction de continuité

Lorsqu'on approche la loi d'une variable aléatoire X à valeurs entières par une loi normale, de moyenne l'espérance de X et d'écart type la racine de sa variance, cela revient à considérer X comme une variable qui prend toutes les valeurs réelles. L'intervalle qui va de k moins 0,5, exclu, à k plus 0,5, inclus, est alors l'ensemble des valeurs qui s'arrondissent à k.

À retenir : la correction de continuité. On remplace donc la probabilité que X vaille zéro par F de 0,5, et la probabilité que X vaille k par F de k plus 0,5, moins F de k moins 0,5.

Propriété : les règles pratiques, quand X est entière et Y est la variable normale qui l'approche. Pour la probabilité que X vaille k, on calcule la probabilité que Y soit entre k moins 0,5 et k plus 0,5. Pour la probabilité que X soit inférieur ou égal à k, on calcule la probabilité que Y soit inférieur à k plus 0,5. Pour la probabilité que X soit strictement inférieur à k, ce qui revient à X inférieur ou égal à k moins 1, on calcule la probabilité que Y soit inférieur à k moins 0,5. Et pour la probabilité que X soit entre a et b, bornes comprises, on calcule la probabilité que Y soit entre a moins 0,5 et b plus 0,5. On élargit d'une demi-unité de chaque côté, pour inclure toute la barre de chaque entier compris.

Un exemple : dix lancers d'une pièce. X, qui compte les « face », suit la binomiale de paramètres 10 et 0,5 ; son espérance vaut 5, et sa variance 2,5. On l'approche par une variable normale Y, de moyenne 5 et d'écart type racine de 2,5, environ 1,581. La probabilité que X soit entre 3 et 6, bornes comprises, est approchée par la probabilité que Y soit entre 2,5 et 6,5. On centre et on réduit les deux bornes, et la table de phi donne environ 0,772. La valeur exacte est 792 sur 1024, environ 0,773. Sans la correction, en calculant la probabilité que Y soit entre 3 et 6, on obtiendrait 0,634 : c'est bien moins bon.

## Approximation de la binomiale par la loi de Poisson

Théorème : la convergence de la binomiale vers la loi de Poisson. Soit une suite de réels p n, compris entre zéro et un, telle que n fois p n tende vers lambda quand n tend vers l'infini. Alors, pour tout entier naturel k, la probabilité binomiale, k parmi n, fois p puissance k, fois un moins p puissance n moins k, tend vers e puissance moins lambda, fois lambda puissance k sur factorielle k.

Remarque : dans cette limite, p désigne p n. C'est la probabilité de succès qui diminue quand n augmente, de sorte que le nombre moyen de succès, n p n, reste proche de lambda.

Propriété : l'application. En pratique, lorsque p est inférieur ou égal à 0,1, n supérieur ou égal à 30, et n p inférieur ou égal à 15, on peut approcher la loi binomiale de paramètres n et p par la loi de Poisson de paramètre n p.

## Approximation de la binomiale par la loi normale

Théorème : la binomiale et le théorème central limite. Soit un échantillon de variables X n de loi de Bernoulli de paramètre p, et S n leur somme : S n suit la loi binomiale de paramètres n et p. D'après le théorème central limite, la loi de S n peut être approchée par la loi normale de moyenne n p, et d'écart type racine de n p fois un moins p.

Propriété : l'application. En pratique, on le fait lorsque n est supérieur ou égal à 30, n p supérieur ou égal à 15, et n p fois un moins p strictement supérieur à 5.

Attention : écart type ou variance ? Le second paramètre est l'écart type, racine de n p fois un moins p, et pas la variance, n p fois un moins p. C'est par lui qu'on divise pour centrer et réduire. Par exemple, la binomiale de paramètres 1000 et 0,04 a pour moyenne 40, et pour écart type racine de 38,4, environ 6,2.

Méthode : quelle approximation choisir pour une variable X de loi binomiale de paramètres n et p ? Premier cas : si n est supérieur ou égal à 30, p inférieur ou égal à 0,1, et n p inférieur ou égal à 15, ce sont des événements rares, et on approche par la loi de Poisson de paramètre lambda égal à n p. Deuxième cas : si n est supérieur ou égal à 30, n p supérieur ou égal à 15, et n p fois un moins p supérieur à 5, on approche par la loi normale, avec correction de continuité, de moyenne n p et d'écart type racine de n p fois un moins p. Troisième cas : si aucune des deux conditions n'est remplie, on fait le calcul exact, avec k parmi n, fois p puissance k, fois un moins p puissance n moins k.

L'animation de cette partie reprend la comparaison entre binomiale et Poisson : en augmentant n et p, on voit la binomiale prendre la forme d'une cloche.

## Fiche récapitulative

Pour finir, voici les formules à retenir.

Le théorème central limite, pour n supérieur ou égal à 30 : Z n, égale S n moins son espérance, divisé par la racine de sa variance, suit approximativement la loi normale centrée réduite.

La somme de n variables d'espérance mu et d'écart type sigma : sa moyenne vaut n mu, et son écart type sigma racine de n.

La correction de continuité : la probabilité que X vaille k est approchée par F de k plus 0,5, moins F de k moins 0,5.

De la binomiale à Poisson : la binomiale de paramètres n et p est proche de la loi de Poisson de paramètre n p, si n est supérieur ou égal à 30, p inférieur ou égal à 0,1, et n p inférieur ou égal à 15.

De la binomiale à la loi normale : on prend une moyenne n p et un écart type racine de n p fois un moins p, si n est supérieur ou égal à 30, n p supérieur ou égal à 15, et n p fois un moins p supérieur à 5.
