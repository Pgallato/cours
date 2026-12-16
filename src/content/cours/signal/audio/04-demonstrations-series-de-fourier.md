---
source: 435e1397456b6f2679339f38d10ecb6b8d359c61
---

Ce chapitre démontre deux résultats admis au chapitre 3. Le premier est le passage de la série trigonométrique, avec ses coefficients a n et b n, à la série en cosinus, avec A n et phi n. Le second est le passage à la série complexe, avec ses coefficients C n. Chaque démonstration commence par les rappels dont elle a besoin.

Une remarque de notation : i ou j. Ces notes écrivent i l'unité imaginaire, dont le carré vaut moins un. En traitement du signal, on la note en général j, comme dans le reste du cours, parce que i désigne déjà le courant électrique. Les deux lettres désignent le même nombre.

## Rappels de trigonométrie

Rappel : les formules d'addition, valables pour tous réels a et b. Cosinus de a plus b égale cosinus a cosinus b, moins sinus a sinus b. Cosinus de a moins b égale cosinus a cosinus b, plus sinus a sinus b. Sinus de a plus b égale sinus a cosinus b, plus sinus b cosinus a. Et sinus de a moins b égale sinus a cosinus b, moins sinus b cosinus a.

## De la série trigonométrique à la série en cosinus

Le but : écrire chaque harmonique comme une seule sinusoïde. On veut que a n cosinus de deux pi n f zéro t, plus b n sinus de deux pi n f zéro t, soit égal à A n cosinus de deux pi n f zéro t plus phi n. Que valent alors A n et phi n ?

L'idée de la démonstration : on développe le membre de droite avec la formule de cosinus de a plus b, puis on compare terme à terme avec le membre de gauche. Les deux expressions sont égales pour tout t. Les nombres qui multiplient le cosinus doivent donc être égaux, et de même pour ceux qui multiplient le sinus. C'est ce qu'on appelle identifier les coefficients.

Première étape, le développement. A n cosinus de deux pi n f zéro t plus phi n égale A n fois, cosinus de deux pi n f zéro t fois cosinus phi n, moins sinus de deux pi n f zéro t fois sinus phi n.

Deuxième étape, l'identification. On obtient deux équations : A n cosinus phi n égale a n, et moins A n sinus phi n égale b n.

Troisième étape, la phase. On divise la deuxième équation par la première : les A n se simplifient, et le sinus sur le cosinus donne la tangente. Tangente de phi n égale moins b n sur a n, donc phi n égale arc tangente de moins b n sur a n.

Attention : quand l'arc tangente ne suffit pas. La fonction arc tangente renvoie toujours un angle entre moins pi sur deux et pi sur deux. Or deux angles qui diffèrent de pi ont la même tangente. La formule ne donne donc le bon angle que si a n est positif, c'est-à-dire si cosinus de phi n est positif. Si a n est négatif, il faut ajouter pi au résultat. Si a n est nul, la fraction n'existe pas : on prend phi n égale moins pi sur deux si b n est positif, et plus pi sur deux si b n est négatif. C'est le cas du signal carré du chapitre 3.

Quatrième étape, l'amplitude. On élève les deux équations au carré et on les additionne. À gauche, on met A n carré en facteur de cosinus carré plus sinus carré de phi n, qui vaut un. À droite, il reste a n carré plus b n carré. Une amplitude étant positive, on garde la racine positive : A n égale racine de a n carré plus b n carré.

À retenir : la série de Fourier en cosinus. Pour tout t, f de t égale a zéro sur deux plus la somme, pour n de un à l'infini, des a n cosinus plus b n sinus de deux pi n f zéro t ; et c'est aussi A zéro plus la somme des A n cosinus de deux pi n f zéro t plus phi n.

Un exemple pour vérifier : a n égale 1 et b n égale moins 1, c'est-à-dire l'harmonique cosinus thêta moins sinus thêta. L'amplitude vaut racine de 1 plus 1, racine de deux, environ 1,41. Comme a n est positif, la formule de la phase s'applique directement : arc tangente de un, soit pi sur quatre. On vérifie en développant racine de deux cosinus de thêta plus pi sur quatre, avec cosinus et sinus de pi sur quatre égaux à racine de deux sur deux : on retrouve bien cosinus thêta moins sinus thêta.

## Rappel : forme exponentielle d'un nombre complexe

Soit z égale a plus i b, avec a et b réels non nuls.

La figure de cette partie représente z dans le plan complexe par une flèche partant de l'origine, d'abscisse a et d'ordonnée b. Son module est la longueur de la flèche ; son argument est l'angle qu'elle fait avec l'axe horizontal.

On écrit z égale son module fois e puissance i argument de z. Le module vaut racine de a carré plus b carré, par le théorème de Pythagore. Et la tangente de l'argument vaut b sur a, donc l'argument de z égale arc tangente de b sur a. Finalement, z s'écrit racine de a carré plus b carré, fois une exponentielle dont l'exposant fait intervenir l'arc tangente de b sur a.

Remarque : c'est le même calcul que pour A n et phi n. Le module et l'argument se calculent exactement comme A n et phi n : un théorème de Pythagore et une arc tangente. Ce n'est pas un hasard. On verra plus loin que C n égale a n sur deux moins i b n sur deux, nombre complexe de partie réelle a n sur deux et de partie imaginaire moins b n sur deux. Son module vaut donc A n sur deux, et son argument vaut phi n.

## Formules d'Euler

On part de deux égalités. E puissance i x égale cosinus x plus i sinus x. Et e puissance moins i x égale cosinus de moins x plus i sinus de moins x, c'est-à-dire cosinus x moins i sinus x. Cette dernière forme vient de la parité : le cosinus est pair et le sinus est impair.

En additionnant les deux égalités, les sinus s'annulent : e puissance i x plus e puissance moins i x égale deux cosinus x. En les soustrayant, ce sont les cosinus qui s'annulent : e puissance i x moins e puissance moins i x égale deux i sinus x.

À retenir : les formules d'Euler. Cosinus x égale e puissance i x plus e puissance moins i x, sur deux. Sinus x égale e puissance i x moins e puissance moins i x, sur deux i.

## De la série trigonométrique à la série complexe

L'idée : on remplace le cosinus et le sinus de chaque harmonique par leurs formules d'Euler, puis on regroupe les termes selon les deux exponentielles, e puissance i deux pi n f zéro t et e puissance moins i deux pi n f zéro t.

Première étape, la substitution. a n cosinus plus b n sinus devient a n fois la somme des deux exponentielles sur deux, plus b n fois leur différence sur deux i.

Deuxième étape, le regroupement. Devant e puissance i deux pi n f zéro t, on trouve a n sur deux plus b n sur deux i. Devant e puissance moins i deux pi n f zéro t, on trouve a n sur deux moins b n sur deux i, puisque le sinus apporte un signe moins sur cette exponentielle.

Troisième étape, faire disparaître le i du dénominateur. On utilise un sur i égale moins i : en multipliant le haut et le bas par i, un sur i devient i sur i carré, soit i sur moins un, c'est-à-dire moins i. Ainsi b n sur deux i devient moins i b n sur deux, et inversement moins b n sur deux i devient plus i b n sur deux. Pour le signal entier, on obtient : x de t égale a zéro sur deux, plus la somme, pour n de un à l'infini, de e puissance i deux pi n f zéro t fois a n sur deux moins i b n sur deux, plus e puissance moins i deux pi n f zéro t fois a n sur deux plus i b n sur deux.

Quatrième étape, séparer en deux sommes. On écrit e puissance moins i deux pi n f zéro t sous la forme e puissance i deux pi fois moins n, fois f zéro t. La première somme porte sur les exponentielles de fréquence positive, la seconde sur celles de fréquence négative.

Cinquième étape, le changement d'indice : dans la seconde somme, on pose m égale moins n. Pourquoi ? Quand n parcourt 1, 2, 3, et ainsi de suite, m parcourt moins 1, moins 2, moins 3. La seconde somme va donc de moins l'infini à moins un. Comme n égale moins m, les coefficients s'écrivent a indice moins m et b indice moins m. Et l'exponentielle devient e puissance i deux pi m f zéro t, avec la même forme que dans la première somme. On peut alors réunir le terme constant, de fréquence nulle, et les deux sommes en une seule somme sur tous les entiers relatifs.

À retenir : la série de Fourier complexe. x de t égale la somme, pour n allant de moins l'infini à plus l'infini, de C n e puissance i deux pi n f zéro t. Avec C zéro égale a zéro sur deux. Pour n supérieur ou égal à un, C n égale a n sur deux moins i b n sur deux. Et pour n inférieur ou égal à moins un, C n égale a indice moins m sur deux, plus i b indice moins m sur deux.

Remarque : on retrouve le chapitre 3. Pour n supérieur ou égal à un, C moins n égale a n sur deux plus i b n sur deux : c'est le conjugué de C n, qui vaut a n sur deux moins i b n sur deux. C'est la relation du chapitre 3 : C moins n est le conjugué de C n. Le terme C zéro, égal à a zéro sur deux, est la valeur moyenne. Chaque cosinus d'amplitude A n se partage en deux raies d'amplitude A n sur deux, en plus n f zéro et en moins n f zéro : c'est l'origine du spectre bilatéral.

## Fiche récapitulative

Récapitulons.

Les formules d'addition : cosinus de a plus ou moins b égale cosinus a cosinus b, moins ou plus sinus a sinus b. Sinus de a plus ou moins b égale sinus a cosinus b, plus ou moins sinus b cosinus a.

La série en cosinus : a n cosinus plus b n sinus de deux pi n f zéro t égale A n cosinus de deux pi n f zéro t plus phi n.

L'amplitude : A n égale racine de a n carré plus b n carré. La phase : phi n égale arc tangente de moins b n sur a n.

La forme exponentielle : z égale a plus i b égale son module fois e puissance i argument de z, avec un module égal à racine de a carré plus b carré, et un argument égal à arc tangente de b sur a.

Les formules d'Euler : cosinus x égale e puissance i x plus e puissance moins i x, sur deux ; sinus x égale e puissance i x moins e puissance moins i x, sur deux i.

La série complexe : x de t égale la somme, sur tous les entiers relatifs n, des C n e puissance i deux pi n f zéro t. Avec C zéro égale a zéro sur deux, et, pour n supérieur ou égal à un, C n égale a n sur deux moins i b n sur deux.
