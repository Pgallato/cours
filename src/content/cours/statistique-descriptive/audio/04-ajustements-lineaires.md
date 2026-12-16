---
source: 680d88365821ab85e21915c32707eb8650a93d75
---

## Nuage de points

Prenons une série statistique dont on veut étudier en même temps deux caractères, x i et y i. À chaque couple x i, y i de la série, on associe le point M i de coordonnées x i et y i, dans un plan muni d'un repère. On obtient un nuage de points.

Le problème consiste à trouver une courbe qui passe le plus près possible des points du nuage.

## Méthode de la droite de Mayer

Définition : la droite de Mayer, qu'on appelle aussi méthode de la double moyenne. Elle consiste à séparer le nuage de points en deux ensembles, à calculer le point moyen de chacun de ces deux ensembles, puis à calculer une équation de la droite qui joint ces deux points.

## Méthode des moindres carrés

Définition : la droite des moindres carrés. Cette méthode consiste à calculer une équation de la droite qui minimise l'écart entre les points du nuage et cette droite. On l'appelle aussi droite de régression linéaire. Son équation est y égale a x plus b. Le coefficient a est la covariance de x et y, divisée par la variance de x ; on l'écrit aussi sigma x y, sur sigma x au carré. Et b égale y barre moins a fois x barre.

La covariance, elle, vaut la somme des produits x i y i, divisée par grand N, moins le produit x barre fois y barre.

Remarque, pour l'intuition. Minimiser l'écart, cela se précise ainsi : pour chaque point, on mesure l'écart vertical entre le point et la droite, c'est-à-dire y i moins la quantité a x i plus b. On l'élève au carré, et on choisit a et b pour que la somme de ces carrés soit la plus petite possible. Le résultat, ce sont les formules qu'on vient de voir. La relation b égale y barre moins a x barre dit que la droite passe par le point moyen G, de coordonnées x barre et y barre.

## Coefficient de corrélation linéaire

Définition : le coefficient de corrélation linéaire, noté r, permet d'apprécier la qualité de l'ajustement affine, et par là même le degré de dépendance linéaire entre les deux variables. Il est compris entre moins un et un, et il vaut la covariance de x et y, divisée par le produit sigma x fois sigma y.

Propriété : comment l'interpréter. Premier cas : si r vaut zéro, il n'y a aucune dépendance linéaire entre les deux variables ; le nuage de points est très diffus. Deuxième cas : si la valeur absolue de r vaut un, la dépendance linéaire entre les deux variables est totale ; les points sont parfaitement alignés et décrivent une droite. Entre les deux, quand la valeur absolue de r est comprise entre zéro et un, la corrélation linéaire est plus ou moins forte selon que r est plus ou moins proche de un.

Remarque : le signe de r. r a le signe de la covariance, donc celui de la pente a. r est positif pour un nuage qui monte, négatif pour un nuage qui descend. C'est la valeur absolue de r qui mesure la qualité de l'ajustement. En pratique, on juge l'ajustement affine satisfaisant quand la valeur absolue de r est proche de un, par exemple supérieure ou égale à 0,9.

## Exercice illustré : chiffre d'affaires

Pour rester en phase avec le marché, une entreprise a besoin de connaître l'évolution de son environnement économique. En observant comment la demande de sa clientèle a évolué dans le passé, elle doit être capable d'extrapoler la demande à venir, de l'anticiper, et de réagir vite pour adapter sa stratégie, sa production, ses ressources humaines, ses investissements. De l'analyse de ces innombrables données dépend l'avenir de l'entreprise.

Pour cela, l'entreprise dispose de plusieurs sources d'information : les statistiques de l'INSEE, les études de marché et les enquêtes en tout genre, mais surtout ses propres données internes historiques.

Les données chronologiques d'une entreprise donnent son chiffre d'affaires sur sept années, de 1995 à 2001. Chaque année reçoit un rang, x i, de un à sept. Le chiffre d'affaires, y i, monte presque régulièrement, d'environ 630 000 euros en 1995 à 655 000 euros en 2001, avec un léger recul en 1997.

Nous allons étudier l'évolution de ce chiffre d'affaires avec deux méthodes d'ajustement, pour essayer de prévoir le chiffre d'affaires à venir.

### Par la droite de Mayer

On sépare le nuage en deux ensembles : les années 1995 à 1998, de rangs un à quatre, et les années 1999 à 2001, de rangs cinq à sept.

On calcule le point moyen G un du premier ensemble : la moyenne des rangs un à quatre vaut 2,5, et la moyenne des quatre chiffres d'affaires vaut 637 275 euros.

Puis le point moyen G deux du second ensemble : la moyenne des rangs cinq à sept vaut 6, et la moyenne des trois chiffres d'affaires vaut environ 651 567 euros.

On en déduit une équation de la droite de Mayer, qui passe par G un et G deux : y égale 4 083 x plus 627 068.

Le détail du calcul : la pente est la différence des ordonnées de G deux et G un, soit 14 292, divisée par la différence des abscisses, 3,5. Cela donne environ 4 083,34. L'ordonnée à l'origine s'obtient en écrivant que la droite passe par G un : environ 627 066,66. Le graphique du cours porte ces valeurs non arrondies ; l'équation y égale 4 083 x plus 627 068 en est une version arrondie.

La figure montre le nuage des sept points et la droite de Mayer qui passe par les deux points moyens.

On peut alors calculer la valeur correspondant à la huitième année : 4 083 fois 8, plus 627 068, soit 659 732. Si la tendance se poursuit, la société peut espérer un chiffre d'affaires de 659 732 euros pour l'année 2002.

### Par les moindres carrés

L'équation de la droite est de la forme y égale a x plus b. Pour calculer le coefficient directeur a et l'ordonnée à l'origine b, on a besoin de quelques grandeurs.

La moyenne des x, c'est-à-dire des rangs de un à sept, vaut 4. La moyenne des chiffres d'affaires vaut 643 400 euros. Le point moyen G a donc pour coordonnées 4 et 643 400. La variance de x, par König-Huygens, vaut 4. La variance de y vaut environ 70 471 420. Enfin la covariance des deux variables, notée ici V de x y, s'obtient en faisant la moyenne des produits rang fois chiffre d'affaires, moins le produit des deux moyennes : elle vaut 15 600.

Le coefficient directeur a est alors la covariance divisée par la variance de x : 15 600 sur 4, soit 3 900. Et l'ordonnée à l'origine b vaut y barre moins a fois x barre : 643 400 moins 3 900 fois 4, soit 627 800.

Cette dernière relation traduit la propriété de cette droite de passer par le point moyen de la série. D'où une équation de la droite des moindres carrés, ou droite de régression linéaire : y égale 3 900 x plus 627 800.

La figure montre le nuage des sept points et cette droite, qui passe par le point moyen G.

On peut alors calculer la valeur correspondant à la huitième année : 3 900 fois 8, plus 627 800, soit 659 000. Si la tendance se poursuit, la société peut espérer un chiffre d'affaires de 659 000 euros pour l'année 2002.

Un exemple pour finir : la qualité de l'ajustement. Le cours ne calcule pas le coefficient de corrélation, mais toutes les grandeurs sont disponibles. r est la covariance, 15 600, divisée par le produit des écarts types : racine de 4, soit 2, fois racine de la variance de y, soit environ 8 394,7. On trouve r environ égal à 0,93. r est proche de un : la dépendance linéaire est forte, et l'ajustement affine est justifié.

## Fiche récapitulative

Pour terminer, la fiche récapitulative des ajustements linéaires.

La droite de Mayer : c'est la droite qui passe par les points moyens G un et G deux des deux moitiés du nuage.

La covariance : la somme des x i y i, divisée par grand N, moins x barre fois y barre.

La droite des moindres carrés, y égale a x plus b : a est la covariance divisée par la variance de x, et b égale y barre moins a x barre.

Et le coefficient de corrélation : r égale la covariance divisée par sigma x fois sigma y ; il est compris entre moins un et un.
