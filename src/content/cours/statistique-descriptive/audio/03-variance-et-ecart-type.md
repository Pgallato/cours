---
source: d63419845c112ed9b085fd4d209005bf47df07c6
---

## Définition

Définition : l'écart type, noté sigma, est une quantité réelle positive qui caractérise la répartition d'une variable aléatoire réelle autour de sa moyenne. Il mesure la dispersion d'une série de valeurs autour de sa moyenne. L'écart type est la racine carrée de la variance : sigma égale racine de V.

Définition de la variance : V est égale à la somme des carrés des écarts, x i moins x barre, au carré, le tout divisé par grand N.

À retenir : la formule de König-Huygens. Dans la pratique, on préfère calculer la variance ainsi : V égale la somme des x i au carré, divisée par grand N, moins x barre au carré. Autrement dit, la moyenne des carrés, moins le carré de la moyenne.

Remarque : avec des effectifs ou des classes. Quand chaque valeur x i, ou chaque centre de classe c i, apparaît n i fois, on pondère les carrés comme on pondère la moyenne : V égale la somme des n i x i au carré, divisée par grand N, moins x barre au carré, avec grand N égal à la somme des n i. Ce sont ces formules qui servent dans les exercices du TD sur les séries classées.

Remarque, pour l'intuition : V est la moyenne des carrés des écarts à la moyenne. On élève au carré pour que les écarts négatifs et les écarts positifs ne se compensent pas. Mais le carré change l'unité : pour des longueurs en centimètres, la variance est en centimètres carrés. La racine carrée ramène sigma dans l'unité des données, ce qui permet de le comparer directement à la moyenne.

## Exemple

Un exemple : les notes d'un devoir. On reprend les dix notes du chapitre précédent, qui vont de 2 à 18, et dont la moyenne vaut 11,9. On élève chaque note au carré et on additionne : on trouve 1 719. La moyenne des carrés vaut donc 171,9. On lui retire le carré de la moyenne, 11,9 au carré, soit 141,61. La variance vaut 30,29, et l'écart type, sa racine carrée, vaut environ 5,50. En moyenne, les notes s'écartent d'environ 5,5 points de la moyenne de la classe.

Attention : dans König-Huygens, c'est le carré de la moyenne qu'on soustrait, pas la moyenne des carrés. Ici, ce carré de la moyenne vaut 141,61, et on le retire à la moyenne des carrés. Autre conseil : garder toutes les décimales de la moyenne. Arrondir trop tôt fausse nettement la variance quand les valeurs sont grandes.

## Fiche récapitulative

Pour terminer, la fiche récapitulative sur la dispersion.

La variance, par définition : la somme des x i moins x barre, au carré, divisée par grand N.

La formule de König-Huygens : la somme des x i au carré, divisée par grand N, moins x barre au carré.

Avec des effectifs : la somme des n i x i au carré, divisée par grand N, moins x barre au carré.

Et l'écart type : sigma égale racine de V.
