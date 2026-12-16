---
source: 12f8c3b101fd54829341b282674c54c13605c66f
---

## Analyse spectrale

L'analyse spectrale consiste à étudier le comportement des signaux dans le domaine fréquentiel. On l'utilise par exemple pour étudier les ondes lumineuses ou le son.

Il y a deux façons de représenter un signal. Première définition : la représentation temporelle. On présente les variations de l'amplitude du signal en fonction du temps. C'est ce qu'on visualise sur un oscilloscope pour un signal électrique.

Deuxième définition : la représentation fréquentielle. Pour voir les fréquences contenues dans un signal, on le représente par un diagramme amplitude-fréquence, appelé spectre d'amplitude.

Un exemple : la sinusoïde x de t égale 10 sinus de 400 t. C'est un signal sinusoïdal d'amplitude 10 volts, de pulsation 400 radians par seconde, soit une fréquence de 63,7 hertz. Son spectre d'amplitude unilatéral est une seule raie, de hauteur 10.

Une intuition : le spectre, c'est la recette du signal. Un accord de guitare et un la de flûte peuvent avoir la même note fondamentale et pourtant sonner différemment : ils ne contiennent pas les mêmes sinusoïdes, ou pas dans les mêmes proportions. Le spectre répond à la question : quelles sinusoïdes, à quelles fréquences et avec quelles amplitudes, faut-il additionner pour fabriquer ce signal ? La représentation temporelle montre la forme d'onde ; la représentation fréquentielle donne la liste des ingrédients. Les deux décrivent le même signal.

Attention à ne pas confondre pulsation, oméga, en radians par seconde, et fréquence, f, en hertz. Dans 10 sinus de 400 t, le nombre 400 est une pulsation, pas une fréquence. On passe de l'une à l'autre par oméga égale deux pi f. La fréquence vaut donc oméga sur deux pi, soit 400 sur deux pi, environ 63,7 hertz, et la période, un sur f, vaut environ 15,7 millisecondes. Dans l'écriture sinus de deux pi f t, au contraire, on lit directement la fréquence f en hertz. Il faut toujours regarder si un deux pi est présent devant.

La figure de cette partie montre les deux représentations de 10 sinus de 400 t : à gauche la sinusoïde en fonction du temps, à droite une seule raie de hauteur 10, placée à la pulsation 400 radians par seconde.

## Outils mathématiques d'analyse spectrale

Il existe trois outils. Premier outil : la décomposition en séries de Fourier. Elle s'applique aux signaux périodiques et donne un spectre discontinu, fait de raies placées sur les fréquences contenues dans le signal.

Deuxième outil : la transformée de Fourier. Elle s'applique principalement aux signaux non périodiques et donne un spectre continu.

Troisième outil : la transformée de Fourier discrète. Elle s'applique aux signaux échantillonnés de N échantillons, et donne un spectre constitué de N points.

La figure compare les deux premiers cas : le spectre d'un signal périodique est fait de raies aux multiples de f zéro, alors que celui d'un signal non périodique est une courbe continue.

## Décomposition en série de Fourier

Un signal périodique de fréquence f zéro, de forme quelconque, non sinusoïdale, peut être obtenu en additionnant des sinusoïdes : une de fréquence f zéro, la fondamentale, et d'autres de fréquences multiples entières de f zéro, les harmoniques. Ces sinusoïdes ont des amplitudes et des positions de phase différentes. f zéro est la fréquence fondamentale, et f n, égale n fois f zéro, est l'harmonique de rang n, pour n plus grand que un.

La figure de cette partie montre, d'un côté, des harmoniques de fréquences f zéro, deux f zéro et trois f zéro ; de l'autre, leurs sommes successives auxquelles on ajoute la valeur moyenne. La forme du signal se construit petit à petit.

Un signal périodique de fréquence f zéro peut donc s'écrire, on dit se décomposer, sous la forme d'une somme infinie de signaux sinusoïdaux de fréquences n f zéro, pour n supérieur ou égal à un. On ajoute à cette somme la valeur moyenne, ou composante continue, lorsqu'elle existe. Cette méthode a été proposée pour la première fois par Joseph Fourier, qui a vécu de 1768 à 1830.

À retenir : la série de Fourier existe sous trois formes. La série trigonométrique est une somme de sinus et de cosinus, avec des coefficients a n et b n réels. La série en cosinus est une somme de cosinus avec une phase à l'origine, avec des coefficients A n réels. La série complexe est une somme d'exponentielles, avec des coefficients C n complexes. Les trois formes représentent le même signal.

L'animation de cette partie reconstruit un signal carré harmonique par harmonique : on ajoute les sinusoïdes une à une et on voit la somme se rapprocher du carré.

Un exemple : lire un spectre sur une somme de sinusoïdes. Soit x de t égale 2, plus 3 cosinus de deux pi fois 100 t, plus sinus de deux pi fois 300 t. Ce signal est déjà écrit comme une somme de sinusoïdes : il n'y a aucune intégrale à calculer, on lit les ingrédients. Le terme constant, 2, est la valeur moyenne, à fréquence nulle. Le terme à 100 hertz est le fondamental : f zéro vaut 100 hertz, et T zéro, 10 millisecondes. Son amplitude est 3. Le terme à 300 hertz, c'est-à-dire trois f zéro, est l'harmonique de rang 3, d'amplitude 1. Il n'y a pas d'harmonique 2, à 200 hertz : son amplitude est nulle. Le spectre d'amplitude unilatéral est donc formé de trois raies : hauteur 2 en zéro, hauteur 3 à 100 hertz, hauteur 1 à 300 hertz. C'est ce que montre la figure qui suit, avec un emplacement vide à 200 hertz.

## Valeur moyenne d'un signal périodique

Définition : la valeur moyenne d'un signal périodique u de t, de période T, se calcule par une intégrale. La valeur moyenne de U égale un sur T, fois l'intégrale de moins T sur deux à T sur deux de u de t d t.

Cas d'un signal périodique qui a une composante continue : u de t est la somme de sa valeur moyenne et de sa composante alternative, u alternatif de t, dont la valeur moyenne est nulle. u de t égale la valeur moyenne de U plus u alternatif de t.

La figure l'illustre avec un signal triangulaire qui oscille entre 1 et 3 : il se décompose en sa valeur moyenne, 2, plus une composante alternative de moyenne nulle.

Une intuition : la valeur moyenne est la hauteur du rectangle qui aurait la même aire que le signal sur une période. L'intégrale mesure l'aire, comptée négativement sous l'axe, et la division par T la répartit sur toute la période.

Un exemple : la valeur moyenne d'un signal rectangulaire. Un signal de période T vaut 5 volts pendant le premier quart de chaque période, et zéro volt le reste du temps. Sur une période, l'aire vaut 5 fois T sur 4. On divise par T : la valeur moyenne vaut 5 quarts, soit 1,25 volt. Le résultat ne dépend pas de T : seule compte la fraction de la période passée à 5 volts.

## Série de Fourier trigonométrique

Définition : soit x de t un signal périodique de période T zéro. Sa décomposition en série de Fourier trigonométrique s'écrit ainsi : x de t égale a zéro sur deux, plus la somme, pour n allant de un à l'infini, de a n cosinus de deux pi n f zéro t, plus b n sinus de deux pi n f zéro t. Ici, f zéro égale un sur T zéro, et la pulsation oméga zéro égale deux pi f zéro. f zéro est la fréquence fondamentale, et f n égale n f zéro est l'harmonique de rang n. Le terme a zéro sur deux est la valeur moyenne du signal, sa composante continue, de fréquence nulle. Enfin, a n et b n sont les coefficients trigonométriques de la série.

À retenir : les formules des coefficients. a n égale deux sur T zéro, fois l'intégrale de moins T zéro sur deux à T zéro sur deux de x de t fois cosinus de deux pi n f zéro t, d t. b n est donné par la même formule, avec un sinus à la place du cosinus. Et a zéro égale deux sur T zéro fois l'intégrale de x de t sur une période, ce qui fait deux fois la valeur moyenne. On en déduit que la valeur moyenne de x vaut a zéro sur deux.

Pourquoi ces intégrales donnent-elles les coefficients ? Sur une période, le produit de deux sinusoïdes de fréquences différentes, multiples de f zéro, a une moyenne nulle : il oscille autant au-dessus qu'en dessous de zéro. Le produit d'une sinusoïde par elle-même, en revanche, a une moyenne positive : cosinus carré vaut un demi en moyenne. Quand on multiplie x de t par cosinus de deux pi n f zéro t et qu'on intègre, tous les ingrédients de x disparaissent sauf celui qui oscille à la fréquence n f zéro en cosinus. L'intégrale détecte ce seul terme et en mesure l'amplitude a n. Le facteur deux sur T zéro compense le un demi de la moyenne de cosinus carré.

Méthode pour calculer les coefficients d'une série de Fourier, en cinq étapes. Un : repérer la période T zéro, et en déduire f zéro, égale un sur T zéro. Deux : regarder la parité. Si x est pair, tous les b n sont nuls ; s'il est impair, tous les a n, et a zéro, sont nuls. Cela supprime la moitié des calculs. Trois : calculer la valeur moyenne a zéro sur deux, souvent par une simple aire. Quatre : calculer a n ou b n en découpant l'intégrale sur les intervalles où x de t a une expression simple. Cinq : simplifier, avec cosinus de n pi égale moins un puissance n, sinus de n pi égale zéro, et sinus de n pi sur deux, qui vaut 1, 0, moins 1, 0, et ainsi de suite, pour n égale 1, 2, 3, 4.

Attention : a zéro ou a zéro sur deux ? La valeur moyenne est a zéro sur deux, pas a zéro. La formule de a zéro a le même facteur deux sur T zéro que les autres a n, alors que la valeur moyenne se calcule avec un sur T zéro. Si l'on trouve une valeur moyenne de 3, alors a zéro vaut 6.

## Série de Fourier en cosinus

On part d'une relation trigonométrique : A cosinus de x plus B sinus de x égale racine de A carré plus B carré, fois cosinus de x plus arc tangente de moins B sur A.

En appliquant cette relation à la série trigonométrique, on obtient la série en cosinus.

Définition : la série de Fourier en cosinus s'écrit x de t égale A zéro, plus la somme, pour n allant de un à l'infini, de A n cosinus de deux pi n f zéro t plus phi n. Avec A zéro égale a zéro sur deux, la valeur moyenne ; A n égale racine de a n carré plus b n carré ; et phi n égale arc tangente de moins b n sur a n. Les a n et b n sont les coefficients de la série trigonométrique.

Un exemple : passer de a n, b n à A n, phi n. Une harmonique s'écrit 3 cosinus thêta plus 4 sinus thêta, avec thêta égale deux pi n f zéro t. Donc a n vaut 3 et b n vaut 4. A n vaut racine de 9 plus 16, racine de 25, soit 5. La phase phi n vaut arc tangente de moins 4 tiers, environ moins 0,927 radian, soit environ moins 53 degrés. Donc 3 cosinus thêta plus 4 sinus thêta égale 5 cosinus de thêta moins 0,927 : une seule sinusoïde d'amplitude 5, décalée en phase. C'est cette amplitude 5 qu'on dessine sur le spectre unilatéral. Ici a n est positif, la formule en arc tangente s'applique directement.

## Série de Fourier complexe

On s'appuie sur les formules d'Euler. Cosinus de x égale e puissance j x plus e puissance moins j x, le tout sur deux. Sinus de x égale e puissance j x moins e puissance moins j x, le tout sur deux j.

Définition : la série de Fourier complexe s'écrit x de t égale C zéro, plus la somme, pour n allant de moins l'infini à plus l'infini, n différent de zéro, de C n fois e puissance j deux pi n f zéro t. Les coefficients complexes valent : C n égale un sur T zéro, fois l'intégrale sur une période de x de t fois e puissance moins j deux pi n f zéro t, d t. En particulier, C zéro égale un sur T zéro fois l'intégrale de x de t sur une période : c'est la valeur moyenne de x.

À retenir : le lien avec les coefficients trigonométriques. C zéro égale a zéro sur deux. C n égale a n sur deux, moins j b n sur deux. C moins n est le conjugué de C n : a n sur deux plus j b n sur deux. On peut écrire C n sous forme module et argument : C n égale son module fois exponentielle de j argument de C n. Le module de C n vaut racine de a n carré plus b n carré, le tout sur deux. Et l'argument de C n vaut arc tangente de moins b n sur a n.

Des fréquences négatives ? Ce ne sont pas de vraies fréquences physiques, c'est une façon d'écrire. D'après la formule d'Euler, cosinus de x égale un demi e puissance j x plus un demi e puissance moins j x : un cosinus d'amplitude 1 se partage en deux moitiés, l'une à la fréquence plus f, l'autre à la fréquence moins f. C'est pourquoi le module de C n vaut A n sur deux : l'amplitude de chaque harmonique est répartie à parts égales entre plus n f zéro et moins n f zéro.

Un exemple : les coefficients complexes d'une harmonique. Reprenons a n égale 3 et b n égale 4. C n vaut 3 moins 4 j, sur deux, soit 1,5 moins 2 j, et C moins n, son conjugué, vaut 1,5 plus 2 j. Le module de C n vaut racine de 1,5 au carré plus 2 au carré, soit 2,5, c'est-à-dire A n sur deux. Et l'argument vaut environ moins 0,927 radian, la phase phi n. On retrouve bien la moitié de l'amplitude A n égale 5, et la même phase que dans la série en cosinus.

## Propriétés des coefficients

On montre cinq propriétés. Un : si x de t est pair, b n est nul, et C n égale a n sur deux : les coefficients sont réels. Deux : si x de t est impair, a n est nul, et C n égale moins j b n sur deux : les coefficients sont imaginaires. Trois : a n égale C n plus son conjugué, et b n égale j fois C n moins son conjugué. Quatre : C moins n étant le conjugué de C n, les modules de C moins n et de C n sont égaux. Cinq : l'argument de C n vaut arc tangente de moins b n sur a n, et l'argument de C moins n vaut arc tangente de b n sur a n, c'est-à-dire l'opposé de l'argument de C n.

## Relations entre les coefficients

Un tableau rappelle côte à côte les trois écritures du même signal. La série trigonométrique : a zéro sur deux plus la somme des a n cosinus et b n sinus. La série complexe : C zéro plus la somme, pour n non nul, des C n e puissance j n oméga zéro t. La série en cosinus : A zéro plus la somme des A n cosinus de n deux pi f zéro t plus phi n.

À retenir : passer d'une forme à l'autre. C zéro égale a zéro sur deux égale A zéro : c'est la valeur moyenne. C n égale a n moins j b n, sur deux. C moins n égale a n plus j b n, sur deux : c'est le conjugué de C n. Les modules de C moins n, du conjugué de C n et de C n sont égaux, et valent racine de a n carré plus b n carré, sur deux, c'est-à-dire A n sur deux. A n égale racine de a n carré plus b n carré. phi n égale arc tangente de moins b n sur a n. L'argument de C n est égal à phi n. Et l'argument de C moins n vaut arc tangente de b n sur a n, soit moins phi n.

## Spectre unilatéral

Définition : le spectre d'amplitude unilatéral d'un signal périodique de période T zéro est un spectre fait d'impulsions, donc discontinu, de hauteurs A n, les coefficients de la série en cosinus, placées aux fréquences n f zéro, pour n supérieur ou égal à zéro. Le spectre de phase unilatéral est fait d'impulsions de hauteurs phi n, aux mêmes fréquences. Les deux spectres se lisent sur la série en cosinus : x de t égale A zéro plus la somme des A n cosinus de deux pi n f zéro t plus phi n.

La figure de cette partie montre ces deux spectres : sur le spectre d'amplitude, la raie A zéro de la valeur moyenne en zéro, puis le fondamental en f zéro et les harmoniques ; sur le spectre de phase, des raies phi n, positives ou négatives.

Un exemple : les spectres unilatéraux d'un signal carré périodique, de période T zéro égale 1, qui vaut 1 puis moins 1. Sa série ne contient que des sinus : x de t égale la somme des b n sinus de deux pi n f zéro t, avec b n égale deux fois un moins moins un puissance n, sur n pi. Si n est pair, b n est nul ; si n est impair, b n vaut 4 sur n pi. La série trigonométrique est donc : 4 sur pi sinus de deux pi f zéro t, plus 4 sur trois pi sinus de deux pi fois trois f zéro t, plus 4 sur cinq pi sinus de deux pi fois cinq f zéro t, et ainsi de suite. En série de cosinus : A zéro est nul ; A 1 vaut 4 sur pi, A 3 vaut 4 sur trois pi, A 5 vaut 4 sur cinq pi ; et chaque harmonique a la même phase, moins pi sur deux.

Un deuxième exemple : d'où viennent les coefficients du signal carré ? Le signal vaut moins 1 entre moins un demi et zéro, et plus 1 entre zéro et un demi ; T zéro vaut 1, donc f zéro aussi. On retrouve b n en suivant la méthode. Premier point, la parité : le signal est impair, donc a zéro et tous les a n sont nuls, il ne reste que les b n. Deuxième point : x de t fois sinus de deux pi n t est un produit de deux fonctions impaires, donc une fonction paire. L'intégrale sur toute la période vaut deux fois l'intégrale sur la moitié de zéro à un demi, où x vaut 1. On obtient b n égale 4 fois l'intégrale de zéro à un demi de sinus de deux pi n t. Troisième point, la primitive : celle de sinus de deux pi n t est moins cosinus de deux pi n t sur deux pi n. On l'évalue entre zéro et un demi, et l'on trouve deux sur n pi, fois un moins cosinus de n pi, c'est-à-dire deux sur n pi fois un moins moins un puissance n. Quatrième point, les valeurs : si n est pair, b n est nul ; si n est impair, b n vaut 4 sur n pi, soit environ 1,27 pour b 1, 0,42 pour b 3 et 0,25 pour b 5. Les harmoniques décroissent en un sur n. Dernier point, la série en cosinus : a n est nul et b n positif, on utilise sinus thêta égale cosinus de thêta moins pi sur deux. D'où A n égale b n et phi n égale moins pi sur deux. La formule en arc tangente n'est pas définie quand a n est nul.

La figure qui suit résume l'exemple : le signal carré, son spectre d'amplitude unilatéral, avec des raies 4 sur pi, 4 sur trois pi, 4 sur cinq pi en f zéro, trois f zéro et cinq f zéro, et son spectre de phase, moins pi sur deux pour chaque harmonique impair.

## Spectre bilatéral

Définition : le spectre d'amplitude bilatéral d'un signal périodique de période T zéro est un spectre d'impulsions, discontinu, de hauteurs égales aux modules des C n, placées aux fréquences n f zéro, pour n entier relatif, donc aussi négatif. C'est une fonction paire, symétrique par rapport à l'axe vertical, car le module de C n est égal à celui de C moins n. Et ces modules valent A n sur deux.

Le spectre de phase bilatéral est fait d'impulsions de hauteur l'argument de C n, égal à phi n, pour n positif, et l'argument de C moins n, égal à moins phi n, pour n négatif. C'est une fonction impaire, car phi moins n égale moins phi n.

La figure de cette partie montre un spectre d'amplitude bilatéral symétrique, et un spectre de phase bilatéral antisymétrique.

Un exemple : les spectres bilatéraux du signal carré, de période 1, à partir de sa série en cosinus. Les modules de C n et de C moins n valent A n sur deux. Donc C zéro égale A zéro, nul. Les modules de C 1 et C moins 1 valent A 1 sur deux, soit deux sur pi. Ceux de C 3 et C moins 3 valent deux sur trois pi, et ainsi de suite. Pour les phases, le cours écrit : phi zéro égale zéro, et phi moins 1 égale moins phi 1, égale moins pi sur deux.

La figure du signal carré montre un spectre d'amplitude bilatéral avec des raies deux sur pi, deux sur trois pi, deux sur cinq pi en plus ou moins f zéro, trois f zéro et cinq f zéro ; et un spectre de phase qui vaut moins pi sur deux pour les fréquences positives et plus pi sur deux pour les fréquences négatives.

Méthode pour passer du spectre unilatéral au spectre bilatéral, en trois points. Un : la raie en f égale zéro, la valeur moyenne, reste inchangée : C zéro égale A zéro. Deux : chaque autre raie, d'amplitude A n, est coupée en deux : une raie A n sur deux en plus n f zéro, et une raie A n sur deux en moins n f zéro. Le spectre d'amplitude est pair. Trois : la phase garde sa valeur phi n en plus n f zéro et change de signe en moins n f zéro. Le spectre de phase est impair. Par exemple, pour 2 plus 3 cosinus de deux pi fois 100 t, le spectre bilatéral a une raie 2 en zéro, et deux raies de 1,5 en plus et moins 100 hertz.

## Phénomène de Gibbs

Définition : prenons l'exemple du signal carré. Quand on trace x de t à partir de sa série de Fourier, de fortes oscillations apparaissent aux points de discontinuité. Lorsque le nombre d'harmoniques devient grand, l'amplitude de ces oscillations tend vers une limite strictement plus grande que l'amplitude de la discontinuité, tandis que la largeur de la zone d'oscillations tend vers zéro.

La figure montre le signal carré restitué avec les 50 premiers termes non nuls de sa série : on voit des dépassements au voisinage de chaque saut.

De combien ça dépasse ? Pour le signal carré qui saute de moins 1 à plus 1, la somme partielle monte jusqu'à environ 1,18 près de chaque saut, quel que soit le nombre d'harmoniques. Le dépassement vaut à peu près 9 pour cent de la hauteur du saut : ici 0,18 sur un saut de 2. Ajouter des harmoniques rend la zone d'oscillation plus étroite, mais ne la fait pas disparaître. En pratique, cela explique les rebonds visibles sur un signal carré qui a traversé un système ne laissant passer qu'un nombre limité d'harmoniques.

## Exercices d'application

Premier exercice, de niveau facile : lire une décomposition. Soit x de t égale 1, plus 4 cosinus de deux pi fois 50 t, moins 2 sinus de deux pi fois 150 t. Un : donner f zéro, T zéro et la valeur moyenne. Deux : donner les coefficients a n et b n non nuls. Trois : écrire la série en cosinus, avec A n et phi n. Quatre : donner les raies du spectre d'amplitude bilatéral. Mettez sur pause pour chercher.

Méthode et correction. Un : les fréquences présentes sont 50 et 150 hertz ; la plus grande fréquence dont elles sont toutes deux des multiples est 50 hertz, puisque 150 égale trois fois 50. Donc f zéro vaut 50 hertz, et T zéro, un cinquantième de seconde, soit 20 millisecondes. La valeur moyenne est le terme constant : a zéro sur deux vaut 1, donc a zéro vaut 2. Deux : le cosinus à 50 hertz, rang 1, donne a 1 égale 4 ; le sinus à 150 hertz, rang 3, donne b 3 égale moins 2. Tous les autres coefficients sont nuls. Trois : pour n égale 1, A 1 vaut 4, et comme b 1 est nul, il n'y a pas de déphasage : phi 1 est nul. Pour n égale 3, A 3 vaut racine de moins 2 au carré, soit 2. Pour la phase, a 3 est nul, donc l'arc tangente n'est pas défini : on utilise moins sinus thêta égale cosinus de thêta plus pi sur deux, et phi 3 vaut plus pi sur deux. On obtient x de t égale 1, plus 4 cosinus de deux pi fois 50 t, plus 2 cosinus de deux pi fois 150 t plus pi sur deux. Quatre : C zéro vaut 1 en zéro ; les modules de C plus ou moins 1 valent 2, en plus et moins 50 hertz ; ceux de C plus ou moins 3 valent 1, en plus et moins 150 hertz. On le vérifie avec C 3 égale a 3 moins j b 3, sur deux, ce qui donne j : module 1, argument pi sur deux, égal à phi 3.

Deuxième exercice, de niveau moyen : un signal rectangulaire pair. Un signal x de t, de période T zéro, vaut E quand la valeur absolue de t est inférieure à T zéro sur quatre, et zéro entre T zéro sur quatre et T zéro sur deux. Un : calculer la valeur moyenne. Deux : justifier que les b n sont nuls. Trois : montrer que a n égale deux E sur n pi, fois sinus de n pi sur deux, et calculer a 1, a 2, a 3. Quatre : donner A 3 et phi 3. Mettez sur pause pour chercher.

Méthode et correction. Un : sur une période, le signal vaut E pendant une demi-période, de moins T zéro sur quatre à T zéro sur quatre. La valeur moyenne vaut donc E sur deux. Deux : x de moins t égale x de t, le signal est pair, donc tous les b n sont nuls. Trois : le signal n'est non nul qu'entre moins T zéro sur quatre et T zéro sur quatre, où il vaut E. On intègre donc E fois le cosinus sur cet intervalle seulement. La primitive du cosinus est un sinus divisé par deux pi n sur T zéro ; évaluée aux bornes, elle donne deux fois sinus de n pi sur deux. Les T zéro se simplifient, et l'on obtient a n égale deux E sur n pi, fois sinus de n pi sur deux. Ainsi a 1 vaut deux E sur pi, environ 0,64 E ; a 2 est nul, car sinus de pi est nul ; et a 3 vaut moins deux E sur trois pi, environ moins 0,21 E. Quatre : A 3 vaut la valeur absolue de a 3, soit deux E sur trois pi. Comme a 3 est négatif, on écrit a 3 cosinus thêta égale sa valeur absolue fois cosinus de thêta plus pi : phi 3 vaut pi. Un coefficient négatif correspond à une raie d'amplitude positive avec une phase de pi.

Troisième exercice, de niveau difficile : un signal en dent de scie. Un signal de période T zéro égale 1 vaut x de t égale t, pour t entre moins un demi et un demi. Un : que valent a zéro et les a n ? Deux : montrer, par une intégration par parties, que b n égale moins un puissance n plus un, sur n pi. Trois : en déduire b 1, b 2, b 3, puis le module de C n. Mettez sur pause pour chercher.

Méthode et correction. Un : x de moins t égale moins x de t, le signal est impair, donc a zéro, et donc la valeur moyenne, est nul, ainsi que tous les a n. Deux : t fois sinus de deux pi n t est pair, comme produit de deux fonctions impaires. Donc b n vaut quatre fois l'intégrale de zéro à un demi de t sinus de deux pi n t. On intègre par parties, en dérivant t et en intégrant le sinus. Le crochet donne moins moins un puissance n, sur quatre pi n. L'intégrale restante, celle d'un cosinus, fait apparaître sinus de n pi, qui est nul. En multipliant par quatre, on trouve b n égale moins un puissance n plus un, sur n pi. Trois : b 1 vaut un sur pi, environ 0,32 ; b 2 vaut moins un sur deux pi, environ moins 0,16 ; b 3 vaut un sur trois pi, environ 0,11. Comme a n est nul, C n égale moins j b n sur deux, et son module vaut un sur deux n pi. Le spectre décroît en un sur n, comme celui du signal carré : les deux signaux ont des sauts.

## Fiche récapitulative

Récapitulons les formules du chapitre.

La valeur moyenne : un sur T, fois l'intégrale de u de t sur une période, de moins T sur deux à T sur deux.

La série trigonométrique : x de t égale a zéro sur deux, plus la somme, pour n de un à l'infini, de a n cosinus de deux pi n f zéro t plus b n sinus de deux pi n f zéro t.

Les coefficients : a n égale deux sur T zéro fois l'intégrale sur une période de x de t cosinus de deux pi n f zéro t ; b n, la même chose avec un sinus.

La série en cosinus : x de t égale A zéro, plus la somme des A n cosinus de deux pi n f zéro t plus phi n, avec A zéro égale a zéro sur deux et A n égale racine de a n carré plus b n carré.

La série complexe : x de t égale C zéro, plus la somme, pour n non nul, des C n e puissance j deux pi n f zéro t, avec C n égale un sur T zéro fois l'intégrale sur une période de x de t e puissance moins j deux pi n f zéro t.

Les liens : C n égale a n moins j b n, sur deux ; C moins n est le conjugué de C n ; les modules de C n et C moins n valent A n sur deux ; et l'argument de C moins n vaut moins phi n.

La parité : si x est pair, b n est nul et C n égale a n sur deux. Si x est impair, a n est nul et C n égale moins j b n sur deux.

Enfin, le signal carré de période 1, entre moins 1 et plus 1 : b n vaut 4 sur n pi pour n impair, zéro pour n pair ; A n vaut 4 sur n pi et phi n vaut moins pi sur deux.
