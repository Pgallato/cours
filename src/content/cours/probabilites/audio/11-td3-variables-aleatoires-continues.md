---
source: 461d1870e3bff32c43852c0c1da0468e67fa3165
---

Les énoncés de ce chapitre sont ceux du TD 3. Toutes les variables aléatoires sont définies sur un même espace de probabilité. Les cours utiles sont ceux sur les variables aléatoires continues et les lois continues usuelles, ainsi que les tables des lois.

## Exercice 1

Exercice de niveau facile : vérifier une densité. Vérifier que la fonction f, égale à un sur x pour x entre 1 et e, et nulle ailleurs, est bien une densité. Mettez sur pause pour chercher.

La méthode : une densité doit être positive, et son intégrale sur tout l'axe doit valoir 1. Ici, f est continue et positive entre 1 et e, et nulle ailleurs. Une primitive de un sur x est le logarithme népérien : l'intégrale de 1 à e vaut ln de e moins ln de 1, soit 1 moins zéro, c'est-à-dire 1. C'est donc bien une densité.

## Exercice 2

Exercice de niveau moyen : une densité triangulaire. On considère la fonction f égale à k fois deux moins x pour x entre 0 et 2, et nulle sinon. X est une variable aléatoire continue de densité f. Première question : déterminer k pour que f soit une densité. Deuxième question : calculer la probabilité que X soit inférieure ou égale à 1,5. Troisième question : la probabilité que X soit comprise entre 0,5 et 1,5. Quatrième question : l'espérance de X. Cinquième question : pour tout a entre 0 et 2, la probabilité que X soit strictement supérieure à a. Mettez sur pause pour chercher.

Première question : l'intégrale de f entre 0 et 2 vaut k fois l'aire du triangle sous la droite deux moins x, c'est-à-dire 2 k. Elle doit valoir 1, donc k vaut un demi, et f est bien positive.

La méthode pour la suite : on calcule une fois pour toutes la fonction de répartition. Entre 0 et 2, F de x vaut x moins x au carré sur quatre.

Deuxième question : F de 1,5 vaut 1,5 moins 0,5625, soit 0,9375. Troisième question : F de 0,5 vaut 0,4375 ; on fait la différence avec F de 1,5 et on trouve 0,5. Quatrième question : l'espérance est l'intégrale de x fois f de x entre 0 et 2 ; on trouve deux tiers. Cinquième question : la probabilité que X dépasse a vaut 1 moins F de a, c'est-à-dire 1 moins a plus a au carré sur quatre, qui s'écrit aussi un moins a sur deux, le tout au carré.

## Exercice 3

Exercice de niveau difficile : la densité x sur 8 sur l'intervalle de alpha à 5. Soit alpha un réel strictement inférieur à 5, et f la fonction égale à x sur 8 entre alpha et 5, et nulle ailleurs. Première question : déterminer alpha pour que f soit une densité, et tracer sa courbe. Deuxième question : déterminer la fonction de répartition de X, de densité f, et tracer son allure. Troisième question : calculer l'espérance et la variance de X. Quatrième question : calculer la probabilité que X soit inférieure ou égale à 4 ; que X soit strictement supérieure à 3 ; que X soit strictement comprise entre 4 et 5 ; et enfin que X soit inférieure ou égale à 3 ou strictement supérieure à 4. Mettez sur pause pour chercher.

Première question : il faut d'abord que f soit positive, donc alpha positif ou nul. Ensuite, l'intégrale de x sur 8 entre alpha et 5 vaut 25 moins alpha au carré, sur 16. Elle vaut 1 quand alpha au carré vaut 9. Comme alpha est positif, alpha vaut 3. La valeur moins 3 donnerait une densité négative entre moins 3 et 0. La courbe de f est un segment de droite qui monte de trois huitièmes en 3 à cinq huitièmes en 5, et elle est nulle ailleurs.

Deuxième question : la fonction de répartition vaut zéro avant 3, puis x au carré moins 9, sur 16, entre 3 et 5, puis 1 au-delà de 5. Entre 3 et 5, c'est un arc de parabole qui croît de 0 à 1. La figure de cet exercice montre les deux courbes : en haut le segment de la densité, en bas l'arc de la fonction de répartition.

Troisième question : on intègre x fois f de x entre 3 et 5 pour l'espérance : 49 sur 12, environ 4,08. On intègre x au carré fois f de x pour l'espérance de X au carré : on trouve 17. La variance vaut 17 moins 49 douzièmes au carré, soit 47 sur 144, environ 0,33.

Quatrième question : X inférieure ou égale à 4, c'est F de 4, soit 7 seizièmes. X supérieure à 3 : 1 moins F de 3, c'est-à-dire 1, puisque X est toujours entre 3 et 5. X entre 4 et 5 : F de 5 moins F de 4, soit 9 seizièmes. Enfin, les événements « X inférieure ou égale à 3 » et « X supérieure à 4 » sont incompatibles : on additionne leurs probabilités, zéro plus 9 seizièmes, soit 9 seizièmes.

## Exercice 4

Exercice de niveau moyen : l'attente avant l'atterrissage. Le temps d'attente d'un avion avant l'autorisation d'atterrir est modélisé par Y égale 3 X moins 2, où X a pour densité un quart de e puissance moins x sur 4, pour x positif ou nul. Première question : vérifier que c'est une densité. Deuxième question : déterminer la fonction de répartition de X. Troisième question : en déduire celle de Y. Quatrième question : calculer la moyenne et la variance de X. Cinquième question : en déduire l'espérance et la variance de Y. Mettez sur pause pour chercher.

Première question : la fonction est positive, et son intégrale de zéro à l'infini vaut 1, avec la primitive moins e puissance moins x sur 4. On reconnaît la loi exponentielle de paramètre lambda égal à un quart.

Deuxième question : la fonction de répartition de X vaut 1 moins e puissance moins x sur 4 pour x positif, et zéro pour x négatif.

Troisième question : la méthode consiste à revenir à X. Y inférieure ou égale à y équivaut à X inférieure ou égale à y plus deux, sur trois. La fonction de répartition de Y en y est donc celle de X en y plus deux sur trois : elle vaut 1 moins e puissance moins y plus deux sur douze, pour y supérieur ou égal à moins 2, et zéro avant.

Quatrième question : pour la loi exponentielle, l'espérance vaut un sur lambda, soit 4, et la variance un sur lambda au carré, soit 16.

Cinquième question : par transformation affine, l'espérance de Y vaut 3 fois 4 moins 2, soit 10. La variance est multipliée par 3 au carré, et le moins 2 ne compte pas : elle vaut 144.

## Exercice 5

Exercice de niveau moyen : la symétrie de grand phi. X suit la loi normale centrée réduite, de densité petit phi et de fonction de répartition grand phi. Première question : prouver que, pour tout réel x, grand phi de x plus grand phi de moins x vaut 1, et en déduire grand phi de zéro. Deuxième question : à l'aide de la table de grand phi, déterminer alpha tel que la probabilité que la valeur absolue de X soit inférieure ou égale à alpha soit au moins 0,95. Mettez sur pause pour chercher.

Première question : la densité petit phi est paire, symétrique autour de zéro. Grand phi de moins x est l'aire sous la courbe à gauche de moins x. Par le changement de variable u égale moins t, c'est aussi l'aire à droite de x, c'est-à-dire 1 moins grand phi de x. Pour x égal à zéro, on obtient deux grand phi de zéro égale 1, donc grand phi de zéro vaut un demi.

Deuxième question : la probabilité que X soit entre moins alpha et alpha vaut grand phi de alpha moins grand phi de moins alpha, c'est-à-dire deux grand phi de alpha moins 1. Elle est au moins 0,95 quand grand phi de alpha est au moins 0,975. La table donne grand phi de 1,96 égale 0,975. Donc alpha doit être au moins 1,96, et la plus petite valeur est 1,96.

## Exercice 6

Exercice de niveau moyen : des calculs avec la table. X suit la loi normale centrée réduite. Première question : avec la table de grand phi, calculer la probabilité que X dépasse 2, la probabilité que X soit entre moins 1 et 1,5, et la probabilité que X soit inférieure à 0,5. Deuxième question : faire les mêmes calculs avec Y, qui suit la loi normale de moyenne 4 et de variance 16. Troisième question : déterminer l'écart type sigma et l'espérance m d'une variable V de loi normale, sachant que la probabilité que V soit inférieure à 5 vaut 0,1587, et que la probabilité que V soit inférieure à 20 vaut 0,9772. Mettez sur pause pour chercher.

Première question. X supérieure à 2 : 1 moins grand phi de 2, soit 1 moins 0,9772, c'est-à-dire 0,0228. X entre moins 1 et 1,5 : grand phi de 1,5 moins grand phi de moins 1, qu'on remplace par 1 moins grand phi de 1 ; on trouve 0,7745. X inférieure à 0,5 : on lit directement 0,6915.

Deuxième question. La méthode : on centre et on réduit. L'écart type vaut 4, et on pose T égale Y moins 4, sur 4, qui suit la loi normale centrée réduite. Y supérieure à 2 devient T supérieure à moins 0,5, de probabilité grand phi de 0,5, soit 0,6915. Y entre moins 1 et 1,5 devient T entre moins 1,25 et moins 0,625 ; par symétrie, c'est grand phi de 1,25 moins grand phi de 0,625, environ 0,16. Y inférieure à 0,5 devient T inférieure à moins 0,875, soit 1 moins grand phi de 0,875, environ 0,19. Les valeurs de grand phi en 0,625 et 0,875 s'obtiennent par interpolation entre deux colonnes de la table.

Troisième question. On reconnaît des valeurs de la table : 0,8413 est grand phi de 1, donc 0,1587 est grand phi de moins 1 ; et 0,9772 est grand phi de 2. On obtient deux équations : 5 moins m, sur sigma, vaut moins 1 ; et 20 moins m, sur sigma, vaut 2. En les soustrayant, 15 sur sigma vaut 3. Donc sigma vaut 5, et m vaut 10.

## Exercice 7

Exercice de niveau difficile : deux téléchargements. Pour tester leurs performances, on fait télécharger un même fichier par deux ordinateurs, et on mesure les temps de chargement en minutes. Celui de l'ordinateur A suit une loi normale de moyenne 2 et de variance 1 ; celui de l'ordinateur B, une loi normale de moyenne 1 et de variance 0,5. Les deux téléchargements commencent au même instant. Quelle est la probabilité que A termine le premier ? Mettez sur pause pour chercher.

La méthode : on suppose les deux temps indépendants, c'est une hypothèse implicite. A finit le premier si son temps est inférieur à celui de B, c'est-à-dire si la différence D, temps de A moins temps de B, est négative. Une différence de variables normales indépendantes est normale. Sa moyenne est 2 moins 1, soit 1. Sa variance est 1 plus 0,5, soit 1,5 : attention, les variances s'ajoutent, même pour une différence.

On centre et on réduit : la probabilité cherchée est grand phi de moins 1 sur racine de 1,5, c'est-à-dire grand phi de moins 0,82 environ, soit 1 moins grand phi de 0,82. On trouve environ 0,21.

## Exercice 8

Exercice de niveau difficile : standardiser et lire à l'envers. Première partie : X suit la loi normale de moyenne 7 et d'écart type 4. On la standardise en posant Z égale X moins m, sur sigma, qui suit la loi normale centrée réduite, et on se rappelle que grand phi de x plus grand phi de moins x vaut 1. Question a : déterminer la probabilité que X soit inférieure ou égale à 8, et la probabilité que X soit entre 5 et 9. Question b : déterminer a tel que la probabilité que X dépasse a vaille 0,9. Deuxième partie : la taille des élèves d'un lycée suit une loi normale de moyenne m et d'écart type sigma. Un cinquième des élèves mesurent moins de 1,50 mètre, et 10 pour cent mesurent plus de 1,80 mètre. Déterminer m et sigma. Mettez sur pause pour chercher.

Question a : X inférieure ou égale à 8 correspond à Z inférieure ou égale à 8 moins 7 sur 4, soit 0,25 : la probabilité vaut 0,5987. X entre 5 et 9 correspond à Z entre moins 0,5 et 0,5 ; par symétrie, c'est deux grand phi de 0,5 moins 1, soit 0,383.

Question b : c'est une lecture inverse de la table. La probabilité de dépasser a vaut 0,9, donc grand phi de a moins 7 sur 4 vaut 0,1. Comme grand phi de 1,28 vaut environ 0,9, on en déduit que a moins 7 sur 4 vaut environ moins 1,28. Donc a vaut environ 7 moins 5,12, soit 1,88.

Deuxième partie : même méthode que dans l'exercice 6, avec deux lectures inverses. Moins de 1,50 mètre avec probabilité 0,2 : comme grand phi de 0,84 vaut environ 0,8, la valeur réduite de 1,50 vaut environ moins 0,84. Plus de 1,80 mètre avec probabilité 0,1 : la valeur réduite de 1,80 vaut environ 1,28. En soustrayant les deux équations, 0,30 sur sigma vaut 2,12. Donc sigma vaut environ 0,14 mètre, et m vaut 1,50 plus 0,84 sigma, environ 1,62 mètre.
