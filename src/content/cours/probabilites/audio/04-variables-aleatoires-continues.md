---
source: 67c79b73654056787eecfb69d2e6fa9b0483c072
---

## Variable aléatoire réelle

Définition : une variable aléatoire qui peut prendre toutes les valeurs d'un intervalle s'appelle une variable aléatoire réelle, ou variable aléatoire continue.

## Densité de probabilité

Définition : une variable aléatoire réelle peut être associée à une densité de probabilité, une fonction qu'on note souvent f. Cette fonction doit vérifier trois conditions. Premièrement, l'intégrale de f sur toute la droite réelle, de moins l'infini à plus l'infini, vaut un. Deuxièmement, f est continue, sauf éventuellement en quelques points. Troisièmement, f est positive.

Remarque : l'intuition. La densité est la version lissée d'un histogramme : plus on affine les classes, plus les barres épousent une courbe f. Pour un petit intervalle de largeur d x autour de x, la probabilité que X tombe entre x et x plus d x vaut à peu près f de x fois d x. La probabilité est une aire sous la courbe, pas une hauteur.

Attention : une densité peut dépasser un. La valeur f de x n'est pas une probabilité ; seule l'aire sous f en est une. Par exemple, la fonction qui vaut 2 sur l'intervalle de zéro à 0,5, et zéro ailleurs, est bien une densité : elle est positive, et son aire vaut 2 fois 0,5, soit un. Pourtant, f de 0,1 vaut 2, ce qui dépasse un.

## Fonction de répartition

Définition : la fonction de répartition est définie par F de x égale l'intégrale de moins l'infini à x de f de t d t.

Propriété : F commence obligatoirement à zéro et finit à un. Sa limite en moins l'infini vaut zéro, et sa limite en plus l'infini vaut un. De plus, d'après le cours, F est dérivable, donc continue, et sa dérivée est f. Enfin, F est croissante.

### Calculer une probabilité

Propriété : la probabilité que X soit entre a et b est l'intégrale de a à b de f de t d t. C'est aussi F de b moins F de a.

Remarque : demander la probabilité que X soit égal à a n'a pas de sens. Pour une variable aléatoire continue, cette probabilité vaut toujours zéro : c'est l'intégrale de a à a de f, qui est nulle. C'est pourquoi on calcule toujours la probabilité d'un intervalle, et que la probabilité que X soit strictement entre a et b est la même qu'avec les bornes comprises.

La figure de cette partie illustre cela avec l'exemple qui sert de fil rouge au chapitre : la densité f de x égale deux x sur l'intervalle de zéro à un. À gauche, on voit l'aire sous la droite entre a égale 0,5 et b égale 0,8. À droite, on voit la courbe de la fonction de répartition, F de x égale x au carré. L'aire sous f entre a et b est égale à la différence de hauteurs F de b moins F de a.

Propriété : la probabilité que X soit inférieur à c est l'intégrale de moins l'infini à c de f de t d t, c'est-à-dire F de c.

L'animation de cette partie montre, sur plusieurs lois, que l'aire sous la densité est une probabilité : on y choisit un intervalle, et l'aire correspondante sous la courbe donne la probabilité que X y tombe.

## Espérance

Définition : l'espérance de X est l'intégrale, de moins l'infini à plus l'infini, de x fois f de x d x, sous réserve que cette intégrale converge.

## Variance

Définition : la variance est l'espérance de X au carré, moins le carré de l'espérance de X. Pour une variable continue, cela donne : l'intégrale sur toute la droite de x au carré fois f de x, moins le carré de l'intégrale sur toute la droite de x fois f de x.

Remarque : du discret au continu. Avec les variables aléatoires réelles, la somme devient une intégrale, et la loi, c'est-à-dire les probabilités des valeurs x i, devient la densité f. Comparons point par point avec le chapitre 2 sur les variables discrètes.

Pour la loi : dans le cas discret, ce sont les probabilités que X vaille x i ; dans le cas continu, c'est la densité f de x.

Pour la normalisation : dans le cas discret, la somme des probabilités vaut un ; dans le cas continu, l'intégrale de f sur toute la droite vaut un.

Pour la fonction de répartition : dans le cas discret, on cumule les probabilités des valeurs jusqu'à x i ; dans le cas continu, on intègre f de moins l'infini jusqu'à x.

Pour l'espérance : dans le cas discret, c'est la somme des x i fois leurs probabilités ; dans le cas continu, c'est l'intégrale de x fois f de x.

Et pour la variance, la formule est la même dans les deux cas : l'espérance de X au carré, moins le carré de l'espérance.

## Écart type

Définition : l'écart type, sigma de X, est la racine carrée de la variance.

Méthode : étudier une variable aléatoire réelle à partir de sa densité. Première étape : vérifier que f est positive et que son intégrale sur toute la droite vaut un. Si f contient une constante k, c'est cette condition qui la détermine. Deuxième étape : calculer F de x, l'intégrale de f de moins l'infini à x, intervalle par intervalle si f est définie par morceaux. Troisième étape : lire les probabilités, avec F de b moins F de a. Quatrième étape : calculer l'espérance, puis l'espérance de X au carré, qui est l'intégrale de x au carré fois f de x, puis la variance, espérance de X au carré moins le carré de l'espérance.

Un exemple : la densité f de x égale deux x sur l'intervalle de zéro à un, et zéro ailleurs. Il s'agit de montrer que c'est une densité, puis de calculer F, la probabilité que X soit entre 0,5 et 0,8, l'espérance, la variance et l'écart type.

C'est bien une densité : f est positive, et l'intégrale de zéro à un de deux x vaut x au carré entre zéro et un, c'est-à-dire un.

La fonction de répartition vaut zéro avant zéro, x au carré entre zéro et un, et un après un.

La probabilité que X soit entre 0,5 et 0,8 vaut F de 0,8 moins F de 0,5, soit 0,64 moins 0,25 : on trouve 0,39.

L'espérance, intégrale de x fois deux x entre zéro et un, vaut deux tiers. L'espérance de X au carré, intégrale de x au carré fois deux x, vaut un demi. La variance vaut donc un demi moins quatre neuvièmes, soit un dix-huitième, environ 0,0556, et l'écart type vaut environ 0,236.

## Compléments du cours sur diapositives

Le cours sur diapositives sur les variables aléatoires continues donne un cadre plus formel, issu de la théorie de la mesure.

Définition : une variable aléatoire continue est une fonction de oméga qui prend ses valeurs dans un ensemble non dénombrable, comme l'ensemble des réels. Une application f, d'un espace oméga un muni d'une tribu F un, vers un espace oméga deux muni d'une tribu F deux, est dite mesurable si, pour tout ensemble B de la tribu F deux, l'image réciproque de B par f appartient à F un. Une variable aléatoire continue est une application mesurable qui prend ses valeurs dans un ensemble non dénombrable.

Définition : la loi d'une variable aléatoire réelle. Soit un espace de probabilité, formé de oméga, d'une tribu F et d'une probabilité P, et soit X une variable aléatoire réelle, à valeurs dans les réels munis de la tribu borélienne. On définit la loi de probabilité de X, notée P indice X, comme P composée avec l'application réciproque de X : c'est la probabilité image de P par X. Pour tout borélien B, P indice X de B est la probabilité de l'ensemble des issues oméga telles que X de oméga appartient à B.

Définition : une variable aléatoire X est dite absolument continue si elle a une fonction de densité f indice X, c'est-à-dire une fonction mesurable et positive, dont l'intégrale sur les réels vaut un.

Théorème : la mesure de Lebesgue. Sur l'ensemble des réels muni de la tribu borélienne, il existe une unique mesure lambda, appelée mesure de Lebesgue, caractérisée par le fait que la mesure de l'intervalle de a à b vaut b moins a.

Propriété : la fonction de répartition, dans la version des diapositives. Soit X une variable aléatoire continue réelle. Sa fonction de répartition, en x, est la probabilité que X appartienne à l'intervalle de moins l'infini à x, fermé en x ; c'est l'intégrale de moins l'infini à x de la densité. Cette fonction est croissante, continue à droite, et admet une limite finie à gauche en tout point. De plus, elle vaut zéro en moins l'infini et un en plus l'infini.

Définition : l'espérance et la variance, dans la version des diapositives. Si X est une variable aléatoire continue positive ou intégrable, on définit son espérance comme l'intégrale de X sur oméga par rapport à la probabilité P. Par le théorème de transfert, c'est aussi l'intégrale de x par rapport à la loi de X. Et si cette loi a une densité par rapport à la mesure de Lebesgue, l'espérance est l'intégrale sur les réels de x fois la densité. La variance de X est l'espérance du carré de X moins son espérance, c'est-à-dire l'espérance de X au carré moins le carré de l'espérance. Sa déviation standard, ou écart type, est la racine carrée de la variance.

Remarque : ce qu'il faut en retenir en pratique. Ce cadre justifie les calculs du chapitre. On travaille toujours avec la densité f : on intègre f pour obtenir des probabilités, x fois f de x pour l'espérance, et x au carré fois f de x pour l'espérance de X au carré. Le mot « mesurable » garantit simplement que les ensembles où X est inférieur ou égal à x sont des événements dont on peut calculer la probabilité.

## Exercices d'application

Premier exercice, de niveau moyen : trouver la constante. Soit f de x égale k fois x au carré pour x entre zéro et trois, et zéro ailleurs. Première question : déterminer k pour que f soit une densité. Deuxième question : calculer F de x pour x entre zéro et trois, puis la probabilité que X soit entre 1 et 2. Troisième question : calculer l'espérance et la variance de X.

Mettez sur pause pour chercher.

La méthode : c'est la condition « l'intégrale vaut un » qui fixe k. On intègre ensuite f de zéro à x pour obtenir F, on lit la probabilité avec F de 2 moins F de 1, puis on intègre x fois f et x au carré fois f.

La correction. L'intégrale de zéro à trois de k x au carré vaut k fois trois au cube sur trois, soit 9 k. Elle doit valoir un, donc k vaut un neuvième. La fonction de répartition vaut alors x au cube sur 27. La probabilité que X soit entre 1 et 2 vaut huit vingt-septièmes moins un vingt-septième, soit sept vingt-septièmes, environ 0,259. L'espérance vaut neuf quarts, l'espérance de X au carré vaut vingt-sept cinquièmes, et la variance vaut vingt-sept quatre-vingtièmes, soit 0,3375.

Deuxième exercice, de niveau difficile : une densité triangulaire. Soit f de x égale x sur l'intervalle de zéro à un, deux moins x sur l'intervalle de un à deux, et zéro ailleurs. Première question : vérifier que f est une densité. Deuxième question : calculer F de x sur chacun des deux intervalles. Troisième question : calculer la probabilité que X soit entre 0,5 et 1,5. Quatrième question : calculer l'espérance et la variance de X.

Mettez sur pause pour chercher.

La méthode : f étant définie par morceaux, on intègre morceau par morceau. Sur le deuxième intervalle, il ne faut pas oublier d'ajouter l'aire déjà accumulée sur le premier.

La correction. f est positive, et l'aire vaut un demi sur chaque morceau, soit un au total. Sur le premier intervalle, F de x vaut x au carré sur deux. Sur le second, on ajoute un demi à l'intégrale de un à x de deux moins t, et l'on trouve un moins deux moins x au carré, sur deux. Ensuite, F de 1,5 vaut 0,875 et F de 0,5 vaut 0,125 : la probabilité cherchée vaut 0,75. L'espérance vaut un tiers plus deux tiers, soit un, ce qui était attendu car la densité est symétrique autour de un. L'espérance de X au carré vaut un quart plus onze douzièmes, soit sept sixièmes, et la variance vaut sept sixièmes moins un, soit un sixième.

## Fiche récapitulative

Pour finir, voici les formules à retenir.

La densité : f est positive, et son intégrale sur toute la droite vaut un.

La fonction de répartition : F de x est l'intégrale de moins l'infini à x de f, et sa dérivée est f.

La probabilité d'un intervalle : l'intégrale de a à b de f, c'est-à-dire F de b moins F de a.

La valeur ponctuelle : la probabilité que X soit égal à a vaut zéro.

L'espérance : l'intégrale sur toute la droite de x fois f de x.

La variance : l'intégrale sur toute la droite de x au carré fois f de x, moins le carré de l'espérance.

L'écart type : la racine carrée de la variance.
