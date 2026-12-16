---
source: d41c7ac9f00c4ebc58d6f4153322534746a30806
---

## Variable aléatoire

Définition : on considère un univers, noté oméga. On appelle variable aléatoire une application X qui va de oméga dans l'ensemble des réels : à chaque issue oméga, elle associe un nombre réel, X de oméga.

Un exemple : le dé à 6 faces. L'univers est l'ensemble des entiers de 1 à 6. On définit la variable aléatoire X qui vaut zéro si l'issue est paire, et un si elle est impaire. Ainsi, X de 2, X de 4 et X de 6 valent zéro, et X de 1, X de 3 et X de 5 valent un.

Remarque : l'intuition. Une variable aléatoire ne contient pas de hasard. C'est une règle qui traduit chaque issue en un nombre. Dans l'exemple du dé, on ne retient plus que « pair ou impair » : plusieurs issues différentes, 2, 4 et 6, donnent la même valeur de X. Calculer une probabilité sur X, c'est regrouper les issues qui donnent cette valeur. Par exemple, la probabilité que X vaille zéro est la probabilité d'obtenir 2, 4 ou 6, soit trois sixièmes, c'est-à-dire un demi.

Définition : une variable aléatoire est discrète quand elle a un nombre fini ou dénombrable de valeurs possibles.

## Loi de probabilité

Définition : une loi de probabilité associe une probabilité à chaque valeur de X.

Dans l'exemple du dé, la probabilité que X vaille zéro est un demi, et la probabilité que X vaille un est aussi un demi.

Propriété : la somme des probabilités de toutes les valeurs de X vaut un, et chacune de ces probabilités est comprise entre zéro et un.

Un exemple : les pannes d'ordinateurs. X est le nombre de pannes par ordinateur dans le parc d'une entreprise. X vaut zéro avec une probabilité de 65 pour cent, un avec 18 pour cent, deux avec 12 pour cent, trois avec 4 pour cent, et quatre avec 1 pour cent. Ce tableau de valeurs et de probabilités, c'est la loi de probabilité de X.

## Fonction de répartition

Définition : la fonction de répartition cumule les probabilités de la loi. F de x i est la probabilité que X soit inférieur ou égal à x i : c'est la somme des probabilités des valeurs x zéro, x un, et ainsi de suite jusqu'à x i.

Pour les pannes d'ordinateurs, on cumule les pourcentages au fur et à mesure. F de zéro vaut 65 pour cent. F de un vaut 65 plus 18, soit 83 pour cent. F de deux vaut 83 plus 12, soit 95 pour cent. F de trois vaut 95 plus 4, soit 99 pour cent. Et F de quatre vaut 99 plus 1, soit 100 pour cent.

L'animation de cette partie montre, pour cette loi des pannes, les bâtons de la loi de probabilité et l'escalier de la fonction de répartition : chaque marche de l'escalier a la hauteur du bâton correspondant.

Un exemple : utiliser F avec les pannes d'ordinateurs. Quelle est la probabilité qu'un ordinateur du parc ait au moins 2 pannes ? Et entre 1 et 3 pannes, bornes comprises ?

« Au moins 2 » est le contraire de « au plus 1 ». La probabilité vaut donc un moins F de un, c'est-à-dire un moins 0,83 : on trouve 0,17.

« Entre 1 et 3, bornes comprises » : on garde la valeur 1, donc on retranche F de zéro, et non F de un. La probabilité vaut F de trois moins F de zéro, soit 0,99 moins 0,65 : on trouve 0,34. On peut le vérifier directement : 18 plus 12 plus 4, cela fait bien 34 pour cent.

## Espérance

Définition : l'espérance, c'est ce qu'on espère obtenir, une moyenne théorique. L'espérance de X est la somme des valeurs x i, chacune multipliée par sa probabilité.

Pour les pannes d'ordinateurs, on multiplie chaque nombre de pannes par sa probabilité et on additionne : zéro, plus 0,18, plus 0,24, plus 0,12, plus 0,04. L'espérance vaut 0,58.

Remarque : l'intuition. Sur un très grand parc, la moyenne du nombre de pannes par ordinateur se rapproche de l'espérance. C'est le centre de gravité des bâtons de la loi : chaque valeur pèse proportionnellement à sa probabilité. Ce n'est pas forcément une valeur possible : aucun ordinateur n'a 0,58 panne, c'est une moyenne.

## Variance

Définition : la variance mesure la dispersion des valeurs de X autour de son espérance. Elle vaut l'espérance de X au carré, moins le carré de l'espérance de X. C'est aussi l'espérance du carré de l'écart entre X et son espérance.

Pour les pannes d'ordinateurs, on dresse la loi de X au carré : les valeurs zéro, un, quatre, neuf et seize, avec les mêmes probabilités que pour X, 65, 18, 12, 4 et 1 pour cent. L'espérance de X au carré vaut alors 1,18. On lui retranche le carré de 0,58, qui vaut 0,3364. La variance vaut donc 0,8436.

Attention : où met-on le carré ? L'espérance de X au carré et le carré de l'espérance de X sont deux nombres différents. Dans le premier, on élève les valeurs au carré avant de faire la moyenne. Dans le second, on élève la moyenne elle-même au carré. Ici, le premier vaut 1,18 alors que le second vaut 0,3364. Comme une variance est toujours positive ou nulle, l'espérance de X au carré est toujours supérieure ou égale au carré de l'espérance : un résultat négatif signale une erreur de calcul.

## Écart type

Définition : l'écart type, noté sigma de X, est la racine carrée de la variance.

Pour les pannes d'ordinateurs, l'écart type vaut racine de 0,8436, soit environ 0,92.

Remarque : l'intuition. La variance s'exprime en pannes au carré, ce qui est peu parlant. L'écart type revient à l'unité de X : ici environ 0,92 panne. C'est l'ordre de grandeur de l'écart d'un ordinateur à la moyenne de 0,58 panne.

## Compléments du cours sur diapositives

Le cours sur diapositives reprend ces notions dans un cadre un peu plus formel, avec d'autres exemples.

### Objectifs

À l'issue de ce chapitre, on doit savoir définir une variable aléatoire discrète, déterminer sa loi de probabilité, calculer une fonction de répartition, calculer une espérance et une variance, et reconnaître et utiliser les principales lois discrètes.

### Cadre : espace probabilisé

Définition : la variable aléatoire, dans la version des diapositives. On considère un espace probabilisé, formé de l'univers oméga, d'un ensemble d'événements A cursif, et d'une probabilité P. Une variable aléatoire est une application X de oméga dans les réels. Elle associe une valeur numérique à chaque résultat de l'expérience aléatoire.

Un exemple : on lance deux dés, et on note X le nombre de dés qui donnent un résultat pair. X peut alors valoir zéro, un ou deux.

Définition : une variable aléatoire X est dite discrète si l'ensemble des valeurs qu'elle peut prendre est fini ou dénombrable. On peut alors noter ces valeurs x un, x deux, et ainsi de suite. La loi de X est déterminée par les probabilités p i, égales à la probabilité que X vaille x i. Ces probabilités sont nécessairement positives ou nulles, et leur somme vaut un.

Un exemple : le nombre de succès. On effectue trois transmissions indépendantes d'un paquet. Chaque transmission peut réussir ou échouer. On définit X comme le nombre de transmissions réussies : X peut valoir zéro, un, deux ou trois. Si la probabilité de succès vaut p, la probabilité que X vaille k est k parmi 3, fois p puissance k, fois un moins p puissance trois moins k. Nous retrouverons cette loi sous le nom de loi binomiale.

### Fonction de masse et fonction de répartition

Définition : la fonction de masse d'une variable aléatoire discrète X associe à chaque valeur x la probabilité que X vaille x.

Un exemple : une loi sur les valeurs zéro, un, deux et trois. Supposons que X vaille zéro avec la probabilité 0,1, un avec 0,2, deux avec 0,4, et trois avec 0,3. On vérifie que la somme 0,1 plus 0,2 plus 0,4 plus 0,3 vaut bien un. Par exemple, la probabilité que X soit supérieur ou égal à 2 est la somme des probabilités des valeurs 2 et 3 : elle vaut 0,7.

Définition : la fonction de répartition, dans la version des diapositives. La fonction de répartition de X, en un point x, est la probabilité que X soit inférieur ou égal à x. Pour une variable discrète, c'est la somme des probabilités de toutes les valeurs x i inférieures ou égales à x. Dans l'exemple précédent, F de zéro vaut 0,1, F de un vaut 0,3, F de deux vaut 0,7, et F de trois vaut un. La fonction de répartition d'une variable discrète est une fonction en escalier.

### Espérance

Définition : l'espérance, dans la version des diapositives. Pour une variable aléatoire discrète X qui prend les valeurs x i, l'espérance est la somme des x i multipliés par leurs probabilités, lorsque cette série converge absolument. L'espérance représente une valeur moyenne théorique : si l'expérience est répétée un grand nombre de fois, la moyenne empirique tend généralement vers l'espérance.

Un exemple de calcul. Avec la loi précédente, l'espérance vaut zéro fois 0,1, plus un fois 0,2, plus deux fois 0,4, plus trois fois 0,3. On trouve 1,9.

Attention : une espérance de 1,9 ne signifie pas que X peut prendre la valeur 1,9. C'est une moyenne théorique.

Propriété : l'espérance d'une fonction de X. Si g est une fonction, l'espérance de g de X est la somme des g de x i, multipliés par les probabilités que X vaille x i. Cette propriété permet notamment de calculer l'espérance de X au carré, somme des x i au carré fois leurs probabilités, une quantité utilisée pour calculer la variance.

À retenir : la linéarité de l'espérance. Pour deux variables aléatoires X et Y, l'espérance de X plus Y est la somme des espérances. Et pour deux réels a et b, l'espérance de a X plus b vaut a fois l'espérance de X, plus b. Plus généralement, l'espérance d'une somme de n variables est la somme de leurs espérances. Point important : cette propriété ne nécessite aucune hypothèse d'indépendance.

### Variance et transformation affine

Définition : la variance, dans la version des diapositives. La variance mesure la dispersion de X autour de son espérance. Elle est définie comme l'espérance du carré de X moins son espérance. Une formule particulièrement utile : la variance est l'espérance de X au carré, moins le carré de l'espérance de X. L'écart type est la racine carrée de la variance ; il s'exprime dans la même unité que X.

Propriété : la transformation affine. Si Y égale a X plus b, alors l'espérance de Y vaut a fois l'espérance de X, plus b. La variance de Y vaut a au carré fois la variance de X. Et l'écart type de Y vaut la valeur absolue de a fois l'écart type de X. Ajouter une constante modifie la moyenne, mais ne modifie pas la dispersion.

Un exemple : la variance de la loi sur zéro, un, deux, trois. L'espérance de X au carré vaut 4,5. La variance vaut donc 4,5 moins 1,9 au carré, soit 0,89, et l'écart type vaut environ 0,94. Pour Y égale 10 X plus 5, l'espérance de Y vaut 24, la variance de Y vaut 100 fois 0,89, soit 89, et l'écart type de Y vaut environ 9,4.

## Exercices d'application

Exercice de niveau moyen : un jeu de dé. On lance un dé équilibré à 6 faces. On gagne 5 euros si l'on obtient 6, 1 euro si l'on obtient 5, et on perd 1 euro dans tous les autres cas. X désigne le gain algébrique, en euros. Première question : donner la loi de X et vérifier qu'elle est bien normalisée. Deuxième question : donner la fonction de répartition de X. Troisième question : calculer l'espérance de X et interpréter le résultat. Quatrième question : calculer la variance et l'écart type de X.

Mettez sur pause pour chercher.

La méthode : on commence par lister les valeurs possibles du gain et compter, pour chacune, les faces du dé qui y mènent. On cumule ensuite ces probabilités pour la fonction de répartition. Puis on applique la formule de l'espérance, et enfin celle de la variance, en passant par l'espérance de X au carré.

La correction. X prend trois valeurs : moins 1 avec la probabilité quatre sixièmes, puisque quatre faces font perdre ; 1 avec la probabilité un sixième ; et 5 avec la probabilité un sixième. La somme fait bien un.

La fonction de répartition vaut deux tiers en moins 1, cinq sixièmes en 1, et un en 5.

L'espérance vaut moins quatre sixièmes, plus un sixième, plus cinq sixièmes, soit deux sixièmes, c'est-à-dire un tiers, environ 0,33 euro. En moyenne, on gagne environ 33 centimes par partie : le jeu est favorable au joueur.

L'espérance de X au carré vaut quatre sixièmes, plus un sixième, plus vingt-cinq sixièmes, soit 5. La variance vaut donc 5 moins un neuvième, c'est-à-dire quarante-quatre neuvièmes, environ 4,89. Et l'écart type vaut environ 2,21 euros.

## Fiche récapitulative

Pour finir, voici les formules à retenir.

La normalisation : la somme des probabilités de toutes les valeurs vaut un, et chacune est comprise entre zéro et un.

La fonction de répartition : F de x i est la probabilité que X soit inférieur ou égal à x i, c'est-à-dire la somme des probabilités des valeurs jusqu'à x i.

L'espérance : la somme des valeurs multipliées par leurs probabilités.

La variance : l'espérance de X au carré moins le carré de l'espérance, ou encore l'espérance du carré de l'écart à l'espérance.

L'écart type : la racine carrée de la variance.
