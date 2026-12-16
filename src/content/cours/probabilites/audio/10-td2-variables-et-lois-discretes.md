---
source: bfda091f3a69f23f5e33130a8fe9ffc3bf4ede5c
---

Les énoncés de ce chapitre sont ceux du TD 2. Les cours utiles sont ceux sur les variables aléatoires discrètes et sur les lois discrètes usuelles.

## Exercice 1

Exercice de niveau facile : une loi donnée par un tableau. La variable aléatoire X prend les valeurs 4, 6, 7, 9 et 10, avec les probabilités respectives 0,2 ; 0,4 ; une valeur inconnue ; 0,1 ; et 0,1. Première question : trouver la valeur inconnue. Deuxième question : déterminer la probabilité d'obtenir un nombre pair. Troisième question : déterminer la fonction de répartition de X. Quatrième question : calculer l'espérance et la variance de X. Mettez sur pause pour chercher.

Première question : la somme des probabilités vaut 1, donc la valeur inconnue, celle de 7, vaut 1 moins la somme des quatre autres, soit 0,2.

Deuxième question : les valeurs paires sont 4, 6 et 10. On additionne 0,2, 0,4 et 0,1, ce qui donne 0,7.

Troisième question : la fonction de répartition F de x est la probabilité que X soit inférieure ou égale à x. C'est une fonction en escalier : elle vaut zéro avant 4, puis elle monte d'une marche à chaque valeur de X, de la probabilité de cette valeur. Elle vaut 0,2 de 4 à 6, 0,6 de 6 à 7, 0,8 de 7 à 9, 0,9 de 9 à 10, et 1 à partir de 10.

Quatrième question : l'espérance est la somme des valeurs pondérées par leurs probabilités, on trouve 6,5. Pour la variance, on calcule d'abord l'espérance de X au carré, en pondérant les carrés des valeurs : 45,5. Puis on retire le carré de l'espérance : 45,5 moins 6,5 au carré, soit 3,25.

## Exercice 2

Exercice de niveau moyen : la loi de X au carré. La variable X prend les valeurs moins 4, moins 3, moins 2, 0, 1, 2 et 3. Leurs probabilités sont, dans cet ordre : un tiers, un quinzième, deux quinzièmes, un quinzième, deux quinzièmes, un quinzième et un cinquième. Déterminer la loi de probabilité de X au carré. Mettez sur pause pour chercher.

La méthode : X au carré prend les valeurs 0, 1, 4, 9 et 16. On regroupe les valeurs de X qui ont le même carré, et on additionne leurs probabilités. X au carré vaut 0 seulement si X vaut 0 : un quinzième. Il vaut 1 seulement si X vaut 1, puisque moins 1 n'est pas une valeur de X : deux quinzièmes. Il vaut 4 si X vaut moins 2 ou 2 : deux quinzièmes plus un quinzième, soit trois quinzièmes, un cinquième. Il vaut 9 si X vaut moins 3 ou 3 : un quinzième plus trois quinzièmes, soit quatre quinzièmes. Et il vaut 16 si X vaut moins 4 : un tiers, c'est-à-dire cinq quinzièmes.

Joli résultat : les probabilités sont un, deux, trois, quatre et cinq quinzièmes. Leur somme fait bien quinze quinzièmes, c'est-à-dire 1.

## Exercice 3 : distribution uniforme

Exercice de niveau moyen : la loi uniforme sur les entiers de 0 à n. Soit X une variable aléatoire discrète dont les valeurs possibles sont les entiers de 0 à n, avec n entier non nul, et on suppose qu'elles sont équiprobables. On donne une indication : la somme des carrés des entiers de 1 à n vaut n fois n plus un, fois deux n plus un, le tout sur six. Première question : calculer la moyenne, la variance et la déviation standard de X. Deuxième question : déterminer les valeurs de la fonction de répartition de X. Mettez sur pause pour chercher.

La méthode : il y a n plus un valeurs, chacune de probabilité un sur n plus un. L'espérance est un sur n plus un, fois la somme des entiers de 0 à n, qui vaut n fois n plus un sur deux. Il reste n sur deux.

Pour l'espérance de X au carré, on utilise l'indication : on obtient n fois deux n plus un, sur six. On retire le carré de l'espérance, n au carré sur quatre, et on réduit au même dénominateur. La variance vaut n fois n plus deux, sur douze. La déviation standard, c'est-à-dire l'écart type, en est la racine carrée.

Deuxième question : pour k entier entre 0 et n, la probabilité que X soit inférieure ou égale à k vaut k plus un sur n plus un, puisqu'il y a k plus un valeurs de 0 à k. La fonction de répartition vaut zéro avant 0, elle est constante entre deux entiers, et elle vaut 1 à partir de n.

Remarque : attention, ici les valeurs commencent à 0. C'est pourquoi on trouve n sur deux, et non n plus un sur deux comme pour la loi uniforme sur les entiers de 1 à n.

## Exercice 4

Exercice de niveau moyen : la loi uniforme sur zéro, un sur n, jusqu'à 1. Soit Y une variable aléatoire discrète dont les valeurs possibles sont zéro, un sur n, deux sur n, et ainsi de suite jusqu'à n moins un sur n, puis 1, avec équiprobabilité. Calculer la moyenne, la variance et la déviation standard de Y. Mettez sur pause pour chercher.

La méthode : inutile de tout recalculer. Y est égale à X divisé par n, où X est la variable de l'exercice 3. Par transformation affine, l'espérance est divisée par n : elle vaut un demi. La variance est divisée par n au carré : elle vaut n plus deux sur douze n. L'écart type en est la racine.

Quand n tend vers l'infini, cette variance tend vers un douzième : c'est la variance de la loi uniforme continue sur l'intervalle de zéro à un.

## Exercice 5

Exercice de niveau moyen : au plus 5 lancers. On lance un dé au plus 5 fois, et on s'arrête dès qu'on obtient un 6. Soit Y le nombre de lancers effectués. Déterminer la loi de probabilité de Y. Mettez sur pause pour chercher.

Y prend les valeurs de 1 à 5. Pour k jusqu'à 4, on s'arrête au k-ième lancer si les k moins un premiers lancers ne donnent pas 6, et si le k-ième donne 6. La probabilité vaut donc cinq sixièmes puissance k moins un, fois un sixième.

Le cas k égale 5 est différent : on fait 5 lancers dès que les 4 premiers ne donnent pas 6, que le cinquième donne 6 ou non. La probabilité vaut cinq sixièmes puissance 4.

Numériquement, les probabilités valent environ 0,17 pour un lancer, 0,14 pour deux, 0,12 pour trois, 0,10 pour quatre, et 0,48 pour cinq. C'est une loi géométrique tronquée : la dernière valeur récupère toute la probabilité restante.

## Exercice 6

Exercice de niveau moyen : le cabinet de radiologie. On note X le nombre de personnes qui se rendent dans un cabinet de radiologie. On admet que X suit une loi de Poisson de paramètre lambda, et on a estimé qu'en moyenne n personnes arrivent chaque heure. Première question : quel est le paramètre de la loi si l'on observe le nombre de visites pendant un intervalle de temps ? Deuxième question : déterminer la probabilité qu'une personne vienne au cabinet pendant un intervalle de temps T égal à deux sur n. Troisième question : déterminer la probabilité qu'au moins 4 personnes viennent pendant un intervalle T égal à un sur n. Mettez sur pause pour chercher.

Première question : le paramètre est le nombre moyen d'arrivées pendant la durée observée. Pour un intervalle de T heures, lambda vaut n fois T.

Deuxième question : avec T égal à deux sur n, lambda vaut 2. La probabilité qu'exactement une personne vienne vaut e puissance moins 2, fois 2 puissance 1 sur factorielle 1, soit deux e puissance moins deux, environ 0,27.

Troisième question : avec T égal à un sur n, lambda vaut 1. On passe par le contraire : au moins 4, c'est 1 moins la probabilité d'avoir 0, 1, 2 ou 3 personnes. Ces quatre probabilités font e puissance moins un fois la somme 1 plus 1 plus un demi plus un sixième, soit huit tiers de e puissance moins un, environ 0,981. Il reste environ 0,019, soit 2 pour cent environ.

## Exercice 7

Exercice de niveau facile : les composants défectueux. Un dispositif de composants électroniques contient 3 pour cent d'éléments défectueux. On prend au hasard un échantillon de 10 composants ; tout composant défectueux est immédiatement retiré. On note X le nombre de composants défectueux dans l'échantillon. Première question : quelle est la loi de X ? Deuxième question : quelles sont la moyenne et la déviation standard de X ? Troisième question : calculer la probabilité que X soit nulle et la probabilité que X soit au moins égale à 1. Mettez sur pause pour chercher.

Première question : on répète 10 épreuves indépendantes, en supposant le dispositif grand ; le succès, « le composant est défectueux », a la probabilité 0,03. X suit la loi binomiale de paramètres 10 et 0,03.

Deuxième question : l'espérance vaut n p, 10 fois 0,03, soit 0,3. L'écart type est la racine de n p q, la racine de 10 fois 0,03 fois 0,97, soit environ 0,54.

Troisième question : aucun défectueux, c'est 0,97 puissance 10, environ 0,737. Au moins un défectueux, c'est le contraire : environ 0,263.

## Exercice 8

Exercice de niveau moyen : le premier double. On lance deux dés en même temps, de façon répétée, et on note X le numéro de l'expérience où l'on obtient un double pour la première fois. Première question : déterminer la loi de X. Deuxième question : calculer son espérance et sa variance. Troisième question : écrire un programme en Python qui simule X. Mettez sur pause pour chercher.

Première question : un lancer donne un double avec la probabilité 6 sur 36, soit un sixième, indépendamment des autres lancers. X est le rang du premier succès : elle suit la loi géométrique de paramètre un sixième. La probabilité que X vaille k est cinq sixièmes puissance k moins un, fois un sixième, pour k supérieur ou égal à 1.

Deuxième question : l'espérance vaut un sur p, soit 6. La variance vaut 1 moins p, sur p au carré : cinq sixièmes divisé par un trente-sixième, soit 30.

Troisième question : le programme lance deux dés, par deux tirages d'entiers au hasard entre 1 et 6, tant qu'ils sont différents, et compte les lancers ; il renvoie ce compte dès qu'un double sort. Pour vérifier, on le lance cent mille fois et on affiche la moyenne des résultats, qui doit être proche de 6.
