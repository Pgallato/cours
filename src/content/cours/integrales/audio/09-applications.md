---
source: 8bebfbfa45e07a0b92cdd0dcadace66baf9f173a
---

## Le principe commun : découper puis sommer

Toutes les applications reposent sur la même idée qu'au chapitre 1 : on découpe la grandeur cherchée en morceaux infinitésimaux faciles à calculer, puis on les additionne. Une aire, c'est une somme de bandes f de x d x. Un volume, c'est une somme de tranches. Une distance, c'est une somme de petits trajets v de t d t. Savoir écrire l'élément infinitésimal est la compétence clé.

## Aire entre deux courbes

Propriété : l'aire entre deux courbes. Si f et g sont continues sur l'intervalle de a à b, l'aire du domaine compris entre leurs courbes est l'intégrale de a à b de la valeur absolue de f moins g. Quand f est au-dessus de g sur tout l'intervalle, c'est simplement l'intégrale de f moins g : celle du haut moins celle du bas.

La figure de cette partie montre le domaine compris entre la droite y égale x, en haut, et la parabole y égale x au carré, en bas, entre zéro et un.

Un exemple : une droite et une parabole. Les courbes y égale x et y égale x au carré se coupent en x égale zéro et x égale un, et entre les deux, x est supérieur à x au carré. L'aire est l'intégrale de zéro à un de x moins x au carré, c'est-à-dire un demi moins un tiers, soit un sixième.

Méthode, en trois étapes. Un : trouver les points d'intersection, en résolvant f de x égale g de x. Deux : sur chaque intervalle entre deux intersections, déterminer quelle courbe est au-dessus, en testant un point. Trois : intégrer « haut moins bas » sur chaque intervalle, et additionner.

## Valeur moyenne et valeur efficace

En électricité et en traitement du signal, on résume un signal périodique s, de période T, par deux nombres.

Définition : la valeur moyenne et la valeur efficace. La valeur moyenne est un sur T fois l'intégrale de zéro à T de s de t. La valeur efficace est la racine carrée de un sur T fois l'intégrale de zéro à T de s de t au carré. La valeur efficace est la tension continue qui dissiperait la même puissance moyenne dans une résistance, puisque la puissance vaut U au carré sur R.

Un exemple : une tension sinusoïdale. Pour u de t égale U m fois sinus de oméga t, la période vaut deux pi sur oméga. La moyenne est nulle. Pour la valeur efficace, on linéarise sinus carré : le carré de la valeur efficace vaut U m au carré sur deux. La valeur efficace est donc U m sur racine de deux. Le secteur, à 230 volts efficaces, a donc une amplitude de 230 racine de deux, environ 325 volts.

Un exemple : un signal en dents de scie. Le signal vaut s de t égale t sur l'intervalle de zéro à T, et se répète. Sa moyenne vaut T sur deux, et sa valeur efficace vaut T sur racine de trois.

## Volumes de révolution

Propriété : le volume par tranches. Si la section d'un solide par le plan d'abscisse x a pour aire S de x, son volume est l'intégrale de a à b de S de x. En faisant tourner la courbe y égale f de x, pour x entre a et b, autour de l'axe des abscisses, chaque tranche est un disque de rayon la valeur absolue de f de x. Le volume vaut donc pi fois l'intégrale de a à b de f de x au carré.

Un exemple : le volume de la boule. La boule de rayon R s'obtient en faisant tourner la courbe y égale racine de R carré moins x au carré, pour x entre moins R et R. Le volume est pi fois l'intégrale de moins R à R de R carré moins x au carré. Avec la primitive R carré x moins x au cube sur trois, on obtient pi fois deux R cube moins deux R cube sur trois, c'est-à-dire quatre tiers de pi R cube.

Un exemple : le volume d'un cône. En faisant tourner la droite y égale R sur h fois x, pour x entre zéro et h, on obtient pi R carré sur h carré fois l'intégrale de zéro à h de x au carré, c'est-à-dire pi R carré h sur trois. On retrouve le « tiers du cylindre ».

## Longueur d’une courbe

Propriété : la longueur d'arc. Un petit morceau de courbe a pour longueur, d'après Pythagore, la racine de d x carré plus d y carré, c'est-à-dire racine de un plus f prime de x au carré, fois d x. Pour f de classe C un, la longueur de la courbe est donc l'intégrale de a à b de racine de un plus f prime de x au carré.

Un exemple : un arc de cercle. Pour f de x égale racine de un moins x au carré, sur l'intervalle de zéro à un demi, la dérivée vaut moins x sur racine de un moins x au carré. Un plus f prime au carré vaut alors un sur un moins x au carré. La longueur est l'intégrale de zéro à un demi de un sur racine de un moins x au carré, c'est-à-dire arc sinus de un demi, soit pi sur six. C'est l'arc d'angle 30 degrés du cercle unité.

Remarque : ce sont des intégrales souvent difficiles. La racine rend ces intégrales rarement calculables à la main : par exemple, la longueur d'une ellipse n'a pas d'expression simple. On les calcule alors numériquement, avec les méthodes de la fin de ce chapitre.

## En physique

Plusieurs grandeurs physiques s'obtiennent en sommant un élément infinitésimal. La distance parcourue est l'intégrale de la vitesse, v de t d t, entre deux instants. Le travail d'une force variable est l'intégrale de F de x d x entre deux positions. La charge électrique est l'intégrale du courant, i de t d t. L'énergie d'un signal est l'intégrale de s de t au carré. Et la masse d'une tige de densité rho de x est l'intégrale de zéro à L de rho de x d x.

Un exemple : le travail d'un ressort. Pour étirer un ressort de raideur k de zéro à x zéro, la force à vaincre est F de x égale k x. Le travail est l'intégrale de zéro à x zéro de k x, c'est-à-dire un demi de k x zéro au carré. C'est l'énergie potentielle élastique stockée dans le ressort.

Un exemple : la charge d'un condensateur. Un courant i de t égale I zéro fois e puissance moins t sur tau charge un condensateur. La charge totale apportée est l'intégrale de zéro à plus l'infini de ce courant : elle vaut I zéro fois tau. C'est une intégrale impropre, comme au chapitre 8.

## Calcul approché

Quand on ne trouve pas de primitive, ou quand f n'est connue que par des mesures, on approche l'intégrale numériquement. On découpe l'intervalle de a à b en n morceaux de pas h égale b moins a sur n, et on note f k la valeur de f en a plus k h.

Propriété : les trois méthodes. La méthode des rectangles à gauche donne h fois la somme des f k, pour k de zéro à n moins un. La méthode des trapèzes donne h fois la somme de deux termes : la moyenne des valeurs aux deux bouts, f zéro plus f n sur deux, et la somme des valeurs intermédiaires, de f un à f n moins un. La méthode de Simpson, pour n pair, donne h sur trois, fois une somme où les valeurs extrêmes comptent une fois, et les valeurs intérieures comptent alternativement quatre fois et deux fois : f zéro, plus quatre f un, plus deux f deux, plus quatre f trois, et ainsi de suite jusqu'à quatre f n moins un, plus f n.

Comparons ces méthodes. Les rectangles approchent f par une constante sur chaque morceau : l'erreur est en h, et la méthode est exacte pour les constantes. Le point milieu approche f par une constante prise au milieu : l'erreur est en h au carré, et la méthode est exacte pour les polynômes de degré un. Les trapèzes approchent f par un segment : l'erreur est aussi en h au carré, et la méthode est exacte pour le degré un. Simpson approche f par un arc de parabole : l'erreur est en h puissance quatre, et la méthode est exacte jusqu'au degré trois.

Un exemple : comparer les méthodes sur l'intégrale de zéro à un de e puissance x, qui vaut e moins un, environ 1,718282. On prend n égale deux, donc un pas d'un demi, et trois valeurs : un, e puissance un demi, et e. Les rectangles à gauche donnent environ 1,324, avec une erreur de 0,39. Les trapèzes donnent environ 1,754, avec une erreur de 0,036. Et Simpson donne environ 1,718861, avec une erreur de 0,0006. Avec seulement trois valeurs de f, Simpson donne déjà trois chiffres exacts.

On peut revenir à l'animation du chapitre 1 pour comparer les méthodes : l'animation de cette partie l'applique à l'exponentielle. On y constate que multiplier n par deux divise l'erreur des rectangles par deux, et celle des trapèzes par quatre.

Remarque : l'ordre d'une méthode. Une erreur « en h puissance p » signifie qu'en divisant le pas par deux, l'erreur est divisée par deux puissance p : par deux pour les rectangles, par quatre pour les trapèzes, et par seize pour Simpson. C'est pourquoi les logiciels, et les calculatrices, utilisent des méthodes d'ordre élevé.

## Exercices

Premier exercice, de niveau facile : l'aire entre deux courbes. Calculer l'aire du domaine compris entre y égale x au carré et y égale deux moins x au carré. Mettez sur pause pour chercher.

La méthode : trouver les intersections, puis intégrer haut moins bas. x au carré égale deux moins x au carré donne x égale plus ou moins un. Entre moins un et un, deux moins x au carré est au-dessus. L'aire est l'intégrale de moins un à un de deux moins deux x au carré ; par parité, c'est deux fois l'intégrale de zéro à un, soit deux fois deux moins deux tiers. Le résultat est huit tiers.

Deuxième exercice, de niveau moyen : la valeur efficace d'un signal redressé. Le signal s de t égale valeur absolue de sinus t est périodique de période pi. Calculer sa valeur moyenne et sa valeur efficace. Mettez sur pause pour chercher.

La méthode : appliquer les définitions sur une période, de zéro à pi, où le sinus est positif. La moyenne vaut un sur pi fois l'intégrale du sinus, soit deux sur pi, environ 0,637. Pour la valeur efficace, la moyenne de sinus carré sur cette période vaut un demi, donc la valeur efficace vaut un sur racine de deux, comme pour le sinus non redressé : le carré efface le signe.

Troisième exercice, de niveau moyen : un volume de révolution. Calculer le volume obtenu en faisant tourner y égale racine de x, pour x entre zéro et quatre, autour de l'axe des abscisses ; puis celui obtenu avec y égale e puissance moins x, sur l'intervalle de zéro à plus l'infini. Mettez sur pause pour chercher.

La méthode : appliquer pi fois l'intégrale de f au carré. Pour le premier, f au carré vaut x, et le volume est pi fois l'intégrale de zéro à quatre de x, soit huit pi : c'est un paraboloïde. Pour le second, f au carré vaut e puissance moins deux x, et le volume vaut pi sur deux : un solide infiniment long, de volume fini.

Quatrième exercice, de niveau moyen : trapèzes et Simpson. Approcher l'intégrale de zéro à un de un sur un plus x au carré, qui vaut pi sur quatre, par la méthode des trapèzes avec n égale deux, puis par Simpson avec n égale deux. En déduire deux approximations de pi. Mettez sur pause pour chercher.

La méthode : le pas vaut un demi, et les trois valeurs de f sont un, 0,8 et 0,5. Les trapèzes donnent 0,775, donc pi vaut environ 3,1. Simpson donne 0,78333, donc pi vaut environ 3,1333. La vraie valeur de pi sur quatre est 0,785398 : d'après le cours, Simpson est dix fois plus précis.

Cinquième exercice, de niveau difficile : la longueur d'une courbe. Calculer la longueur de la courbe y égale deux tiers de x puissance trois demis, pour x entre zéro et trois. Mettez sur pause pour chercher.

La méthode : calculer la dérivée, puis la racine de un plus la dérivée au carré. La dérivée vaut racine de x, donc la racine de un plus f prime au carré vaut racine de un plus x. La longueur est l'intégrale de zéro à trois de racine de un plus x. Avec la primitive deux tiers de un plus x puissance trois demis, on trouve deux tiers de huit moins un, soit quatorze tiers.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

L'aire entre deux courbes : l'intégrale de a à b de la valeur absolue de f moins g.

La moyenne et la valeur efficace : la moyenne est un sur T fois l'intégrale de s sur une période ; la valeur efficace est la racine de un sur T fois l'intégrale de s au carré ; pour un sinus, elle vaut U m sur racine de deux.

Le volume de révolution : pi fois l'intégrale de a à b de f de x au carré.

La longueur d'arc : l'intégrale de a à b de racine de un plus f prime de x au carré.

Les trapèzes : h fois la moyenne des deux valeurs extrêmes plus la somme des valeurs intermédiaires, avec une erreur en h au carré.

Et Simpson : h sur trois fois f zéro, plus quatre f un, plus deux f deux, et ainsi de suite jusqu'à quatre f n moins un, plus f n, avec une erreur en h puissance quatre.
