---
source: 98ac614633a27e88c2b1d3fecf9a9beda4a89624
---

Les énoncés de ce chapitre sont ceux de la fiche de TD. Chaque correction renvoie au chapitre du cours qui contient la notion utilisée : l'introduction aux signaux, l'analyse corrélative, les séries de Fourier, la transformée de Fourier, les signaux discrets, la transformée en Z et les filtres numériques.

## Exercice 1

Premier exercice : énergie ou puissance, sans calcul. Il faut préciser, sans faire de calcul, si chacun de trois signaux est à énergie finie ou infinie, et à puissance moyenne finie ou nulle.

La figure de l'exercice montre les trois signaux, de façon schématique. Le signal a est une courbe qui part de zéro et croît sans jamais se stabiliser : elle atteint environ 3,5 au temps 10. Le signal b est un triangle de hauteur 2, posé entre t égale 2 et t égale 6, et nul partout ailleurs. Le signal c est une oscillation amortie, qui part de 0,8 et se stabilise à la valeur 1. Mettez sur pause pour chercher.

La méthode : on se pose deux questions sur l'allure de la courbe, comme au chapitre 1. Le signal s'éteint-il, c'est-à-dire a-t-il un support borné, ou une valeur qui tend vers zéro ? Et s'il ne s'éteint pas, reste-t-il borné ?

Pour le signal a, le signal ne s'éteint pas et continue de croître : la courbe ne montre aucun palier. L'aire sous x au carré est infinie, donc l'énergie est infinie. Comme il croît sans limite, la moyenne de x au carré grandit elle aussi avec la durée d'observation : la puissance moyenne est infinie également. C'est un signal qui n'est ni à énergie finie, ni à puissance finie. S'il se stabilisait à une valeur constante, il serait à puissance finie.

Pour le signal b, le triangle n'est non nul qu'entre 2 et 6 : son support est borné, donc l'énergie est finie et la puissance moyenne est nulle.

Pour le signal c, après l'oscillation, le signal reste à la valeur 1 indéfiniment. Il ne s'éteint pas, donc son énergie est infinie. Mais il reste borné, donc sa puissance moyenne est finie, et non nulle.

## Exercice 2

Deuxième exercice : calculer l'énergie et la puissance moyenne de deux signaux. Le signal a : x de t égale e puissance moins alpha t, multiplié par u de t, où u est la fonction échelon, et alpha un réel non nul. Le signal b : x de t égale e puissance i alpha t. Mettez sur pause pour chercher.

La méthode, pour le a. Le signal est nul pour t négatif, et vaut e puissance moins alpha t ensuite. Son module au carré vaut donc e puissance moins deux alpha t, pour t positif. Le résultat dépend du signe de alpha.

Premier cas, alpha positif : c'est une exponentielle décroissante. L'énergie totale est l'intégrale de zéro à l'infini de e puissance moins deux alpha t. Une primitive est e puissance moins deux alpha t, divisé par moins deux alpha. En plus l'infini, l'exponentielle tend vers zéro, parce que alpha est positif ; il reste donc moins la valeur en zéro, ce qui donne un sur deux alpha. L'énergie est finie, donc la puissance moyenne est nulle : c'est la limite de un sur T fois un sur deux alpha, qui tend vers zéro. Un exemple : alpha égale 2 donne une énergie totale d'un quart.

Deuxième cas, alpha négatif : c'est une exponentielle croissante. e puissance moins deux alpha t tend vers l'infini quand t tend vers l'infini. L'énergie est infinie, et la puissance aussi : un sur T fois l'intégrale de zéro à T sur deux de cette exponentielle vaut e puissance moins alpha T, moins un, le tout divisé par moins deux alpha T. Cette quantité tend vers l'infini, car l'exponentielle l'emporte sur T.

Pour le b, i joue ici le rôle du j du cours. Le module d'une exponentielle imaginaire vaut 1 : le module au carré de x de t vaut donc 1 pour tout t. L'énergie totale est l'intégrale de 1 sur toute la droite réelle : elle est infinie. La puissance moyenne est la limite de un sur T fois l'intégrale de 1 de moins T sur deux à T sur deux, c'est-à-dire T sur T : elle vaut 1. Énergie infinie, puissance moyenne finie égale à 1.

Attention à bien prendre le module au carré : pour un signal complexe, x au carré, qui vaut e puissance deux i alpha t, n'est pas la bonne quantité.

## Exercice 3

Troisième exercice : les propriétés de l'autocorrélation. Question a : quelles sont les propriétés de la fonction d'autocorrélation ? Question b : les deux fonctions suivantes peuvent-elles définir des fonctions d'autocorrélation, et pourquoi ? La première : R x x de tau égale sinus de deux pi f tau. La seconde : R x x de tau égale e puissance moins alpha tau si tau est positif ou nul, et e puissance deux alpha tau si tau est négatif. Mettez sur pause pour chercher.

Pour la question a, on reprend le chapitre 2. Premièrement, la valeur absolue de R x x de tau est inférieure ou égale à R x x de zéro : le maximum est atteint en tau égale zéro, car un signal ressemble le plus à lui-même sans décalage. Deuxièmement, pour un signal réel, R x x est paire : R x x de moins tau égale R x x de tau. Troisièmement, R x x de zéro est l'énergie totale pour un signal à énergie finie, ou la puissance moyenne pour un signal à puissance finie ; donc R x x de zéro est positif ou nul.

Pour la question b, la méthode : il suffit qu'une seule propriété soit violée pour répondre non.

Le sinus de deux pi f tau est impair, pas pair. De plus, sa valeur en zéro est nulle, alors que la fonction vaut 1 en tau égale un sur quatre f : le maximum n'est pas en zéro. Ce n'est donc pas une autocorrélation.

Pour la seconde fonction, on compare tau et moins tau, avec tau positif. R x x de tau vaut e puissance moins alpha tau, mais R x x de moins tau vaut e puissance moins deux alpha tau. Ces deux valeurs sont différentes : par exemple, pour alpha et tau égaux à 1, on obtient 0,37 environ contre 0,14 environ. La fonction n'est pas paire : ce n'est pas l'autocorrélation d'un signal réel, même si son maximum est bien en zéro quand alpha est positif. Il faudrait le même coefficient des deux côtés, comme e puissance moins alpha fois la valeur absolue de tau.

## Exercice 4

Quatrième exercice : la valeur moyenne. Calculer la valeur moyenne de deux signaux périodiques. Le premier : x de t égale sinus de deux pi t. Le second : x de t égale t au carré, pour t entre moins pi et pi, avec une période T égale deux pi. Mettez sur pause pour chercher.

La méthode, vue au chapitre 3 : la valeur moyenne est un sur T fois l'intégrale du signal sur une période, de moins T sur deux à T sur deux.

Pour le premier signal, sinus de deux pi t a pour période 1. Sur une période, l'aire au-dessus de l'axe compense exactement l'aire en dessous. Le calcul avec la primitive, moins cosinus de deux pi t sur deux pi, donne la différence entre cosinus de pi et cosinus de moins pi, qui est nulle : la valeur moyenne vaut zéro. Plus rapidement : le sinus est impair, et son intégrale sur un intervalle symétrique est nulle.

Pour le second signal, le motif t au carré, défini entre moins pi et pi, se répète tous les deux pi. La valeur moyenne est un sur deux pi fois l'intégrale de t au carré de moins pi à pi. Une primitive est t au cube sur trois ; l'intégrale vaut deux pi au cube sur trois. En multipliant par un sur deux pi, on trouve pi au carré sur trois, soit environ 3,29. Le résultat est positif, ce qui est cohérent puisque t au carré est toujours positif ou nul.

## Exercice 5

Cinquième exercice : lire une série de Fourier et tracer ses spectres. On considère le signal x de t égale 4, plus 1,8 fois cosinus de deux pi f zéro t plus pi sur trois, plus 0,8 fois sinus de six pi f zéro t, avec f zéro égale 1 kilohertz. Question a : quelle est la forme de la série de Fourier de x de t ? Question b : quels sont les harmoniques présents dans le signal ? Question c : tracer les spectres d'amplitude et de phase, unilatéral et bilatéral, de x de t. Mettez sur pause pour chercher.

Pour la question a, x de t est déjà une série de Fourier, finie : une constante plus des sinusoïdes de fréquences multiples de f zéro. La méthode consiste à la mettre sous la forme en cosinus du chapitre 3 : A zéro, plus la somme des A n fois cosinus de deux pi n f zéro t plus phi n.

Le terme constant donne A zéro égale 4 : c'est la valeur moyenne. Le terme 1,8 cosinus de deux pi f zéro t plus pi sur trois est déjà en cosinus : c'est le rang 1, avec A 1 égale 1,8 et phi 1 égale pi sur trois. Enfin, six pi f zéro t, c'est deux pi fois trois f zéro, fois t : le sinus est à la fréquence trois f zéro, c'est le rang 3. On transforme le sinus en cosinus, en utilisant que sinus de thêta égale cosinus de thêta moins pi sur deux. On obtient A 3 égale 0,8 et phi 3 égale moins pi sur deux.

Le signal s'écrit donc : 4, plus 1,8 cosinus de deux pi f zéro t plus pi sur trois, plus 0,8 cosinus de deux pi fois trois f zéro, fois t, moins pi sur deux.

Pour la question b, on trouve le fondamental à f zéro égale 1 kilohertz, de rang 1, et l'harmonique de rang 3, à 3 kilohertz. Il n'y a pas d'harmonique 2, puisque A 2 est nul, et la composante continue vaut 4.

Pour la question c, d'abord les spectres unilatéraux : on place A n et phi n aux fréquences n f zéro positives. À la fréquence nulle, l'amplitude vaut 4 et la phase zéro. À 1 kilohertz, l'amplitude vaut 1,8 et la phase pi sur trois. À 3 kilohertz, l'amplitude vaut 0,8 et la phase moins pi sur deux.

Ensuite les spectres bilatéraux. La raie continue reste à 4. Chaque autre raie est coupée en deux moitiés, de hauteur A n sur deux, placées en plus et moins n f zéro. Et la phase change de signe aux fréquences négatives : l'argument de C moins n vaut moins phi n. On obtient donc des raies de hauteur 0,9 en plus et moins 1 kilohertz, avec des phases plus et moins pi sur trois, et des raies de hauteur 0,4 en plus et moins 3 kilohertz, avec la phase moins pi sur deux à 3 kilohertz, et plus pi sur deux à moins 3 kilohertz.

On trace chaque spectre par des raies verticales. Le spectre d'amplitude bilatéral est pair ; le spectre de phase bilatéral est impair.

## Exercice 6

Sixième exercice : retrouver un signal à partir de ses spectres. On considère les spectres unilatéraux d'un signal x de t, donnés sur la figure 1. Question a : donner l'expression de x de t. Question b : tracer les spectres bilatéraux de x de t.

La figure 1 donne, pour le spectre d'amplitude, 4 volts à la fréquence nulle et à 1 kilohertz, zéro à 2 kilohertz, 2 volts à 3 kilohertz, zéro à 4 kilohertz, et 1 volt à 5 kilohertz. Le spectre de phase est gradué en multiples de pi : il est nul partout, sauf 0,25 à 3 kilohertz et moins 0,5 à 5 kilohertz. Mettez sur pause pour chercher.

La méthode, pour la question a : on lit chaque raie, avec à chaque fréquence une amplitude A k et une phase alpha k. Attention, le graphe donne alpha k divisé par pi : il faut donc multiplier par pi. Les raies d'amplitude nulle, à 2 et 4 kilohertz, ne donnent rien.

La fréquence nulle donne la constante 4. La raie à 1 kilohertz, d'amplitude 4 et de phase nulle, donne 4 cosinus de deux pi fois 1000 t. La raie à 3 kilohertz, d'amplitude 2 et de phase 0,25 fois pi, c'est-à-dire pi sur quatre, donne 2 cosinus de deux pi fois 3000 t plus pi sur quatre. La raie à 5 kilohertz, d'amplitude 1 et de phase moins 0,5 fois pi, c'est-à-dire moins pi sur deux, donne cosinus de deux pi fois 5000 t moins pi sur deux.

Le signal est la somme de ces quatre termes. Le dernier peut aussi s'écrire sinus de deux pi fois 5000 t. Le fondamental est f zéro égale 1 kilohertz, et seuls les harmoniques impairs 3 et 5 sont présents.

Pour la question b, on suit la même méthode qu'à l'exercice 5. La raie continue reste à 4. Les autres sont partagées en deux : des raies de hauteur 2 en plus et moins 1 kilohertz, de phase nulle ; des raies de hauteur 1 en plus et moins 3 kilohertz, de phase pi sur quatre côté positif et moins pi sur quatre côté négatif ; et des raies de hauteur 0,5 en plus et moins 5 kilohertz, de phase moins pi sur deux côté positif et pi sur deux côté négatif.

## Exercice 7

Septième exercice : associer signaux et spectres. Il faut associer à chaque signal temporel le spectre d'amplitude correspondant, et justifier.

La figure, schématique, montre en haut trois signaux temporels. A est une sinusoïde d'amplitude proche de 1. B est une somme de deux sinusoïdes de fréquences différentes. C est une impulsion rectangulaire étroite, de hauteur 1. En bas, elle montre trois spectres d'amplitude, entre moins 50 et 50 hertz. Le spectre 1 est une courbe en sinus cardinal centrée en zéro. Le spectre 2 contient deux raies, en plus et moins 10 hertz. Le spectre 3 contient quatre raies, en plus et moins 5 hertz et en plus et moins 10 hertz. Mettez sur pause pour chercher.

La méthode : on compte les ingrédients de chaque signal, avec les chapitres 3 et 5.

A va avec le spectre 2. A est une seule sinusoïde d'amplitude constante. Son spectre bilatéral contient une seule paire de raies, en plus et moins f : c'est le spectre 2, avec ses raies en plus et moins 10 hertz.

B va avec le spectre 3. B montre une oscillation rapide modulée par une oscillation plus lente : c'est une somme de deux sinusoïdes de fréquences différentes. Deux sinusoïdes donnent deux paires de raies : c'est le spectre 3, avec des raies en plus et moins 5 et en plus et moins 10 hertz.

C va avec le spectre 1. C est une impulsion rectangulaire, une porte. Un signal non périodique a un spectre continu, et la transformée d'une porte est un sinus cardinal : un lobe principal centré en f égale zéro, entouré de lobes secondaires décroissants, comme le spectre 1.

## Exercice 8

Une remarque avant cet exercice : l'énoncé de la fiche annonce un signal deux pi périodique, alors que le signal a est de période T zéro égale 1. Seul le signal b est deux pi périodique. Ce point est signalé dans le cours, mais non corrigé.

Huitième exercice : les séries de Fourier trigonométriques. Écrire la série de Fourier trigonométrique du signal deux pi périodique suivant. Signal a : f de t vaut 1 pour t entre zéro et un demi, et moins 1 pour t entre un demi et 1, avec une période T zéro égale 1. L'énoncé rappelle que cosinus de n pi égale moins un puissance n. Signal b : f de t égale t, pour t entre moins pi et pi, avec une période T zéro égale deux pi. Mettez sur pause pour chercher.

La méthode est celle du chapitre 3 : on détermine la période, puis la parité, puis la valeur moyenne, et enfin on calcule les intégrales des coefficients.

Pour le signal a, T zéro vaut 1, donc f zéro vaut 1, et les harmoniques sont en cosinus et sinus de deux pi n t. On peut prendre la période entre zéro et 1 : les formules restent vraies sur n'importe quel intervalle de longueur T zéro.

La valeur moyenne d'abord : le signal vaut 1 pendant une demi-période et moins 1 pendant l'autre. a zéro sur deux est donc nul.

Les coefficients a n ensuite. a n vaut deux fois la différence entre l'intégrale de cosinus de deux pi n t de zéro à un demi, et la même intégrale de un demi à 1. Les primitives font apparaître des sinus de multiples de pi, qui sont tous nuls : a n vaut zéro. C'était prévisible : entre moins un demi et un demi, ce signal vaut moins 1 puis 1, il est impair.

Les coefficients b n enfin. Une primitive de sinus de deux pi n t est moins cosinus de deux pi n t, sur deux pi n. L'intégrale de zéro à un demi vaut un moins moins un puissance n, le tout sur deux pi n. L'intégrale de un demi à 1 vaut l'opposé : moins un puissance n, moins un, sur deux pi n. En faisant la différence et en multipliant par deux, on obtient b n égale deux fois un moins moins un puissance n, le tout sur n pi.

Donc b n est nul si n est pair, et vaut quatre sur n pi si n est impair. La série s'écrit : quatre sur pi, fois la somme de sinus de deux pi t, plus un tiers de sinus de six pi t, plus un cinquième de sinus de dix pi t, et ainsi de suite. C'est le signal carré étudié dans le cours.

Pour le signal b, T zéro vaut deux pi, donc f zéro vaut un sur deux pi, et deux pi n f zéro t se simplifie en n t : les harmoniques sont cosinus de n t et sinus de n t.

La parité : f de moins t égale moins t, c'est-à-dire moins f de t. Le signal est impair, donc a zéro et tous les a n sont nuls.

Les coefficients b n : le produit t sinus de n t est pair, donc b n vaut deux sur pi fois l'intégrale de zéro à pi de t sinus de n t. On calcule cette intégrale par parties, en dérivant t et en intégrant sinus de n t, dont une primitive est moins cosinus de n t sur n. Le crochet donne moins pi fois moins un puissance n, sur n ; l'intégrale restante, celle de cosinus de n t sur n, fait apparaître sinus de n t sur n au carré, qui est nul aux deux bornes. On obtient finalement b n égale deux fois moins un puissance n plus un, le tout sur n.

La série s'écrit : deux fois la somme de sinus de t, moins sinus de deux t sur deux, plus sinus de trois t sur trois, moins sinus de quatre t sur quatre, et ainsi de suite. Vérification : b 1 vaut 2, b 2 vaut moins 1, et b 3 vaut deux tiers.

## Exercice 9

Neuvième exercice : la transformée de Fourier d'une impulsion rectangulaire. Question a : calculer la transformée de Fourier de l'impulsion rectangulaire rect tau de t, qui vaut A quand t est entre moins tau sur deux et tau sur deux, et zéro ailleurs. L'énoncé rappelle les formules d'Euler : cosinus de x égale e puissance j x plus e puissance moins j x, le tout sur deux ; sinus de x égale e puissance j x moins e puissance moins j x, le tout sur deux j. Autrement dit, e puissance j x plus e puissance moins j x égale deux cosinus de x, et e puissance j x moins e puissance moins j x égale deux j sinus de x. Question b : en déduire la transformée de Fourier de y de t égale rect tau de t moins 2, plus rect tau de t plus 2. Mettez sur pause pour chercher.

Pour la question a, la méthode : on n'intègre que là où le signal est non nul. X de f est l'intégrale, de moins tau sur deux à tau sur deux, de A fois e puissance moins j deux pi f t. Une primitive est l'exponentielle divisée par moins j deux pi f. Entre les bornes, on obtient A sur moins j deux pi f, fois e puissance moins j pi f tau, moins e puissance j pi f tau. Avec Euler, cette différence vaut moins deux j sinus de pi f tau. Les facteurs moins deux j se simplifient, et il reste A sinus de pi f tau, sur pi f.

En faisant apparaître tau, on écrit le résultat : X de f égale A tau, fois sinus cardinal de pi f tau. X de zéro vaut A tau, qui est l'aire de la porte, et X de f s'annule pour f égale k sur tau, avec k entier non nul. Les détails et la figure sont au chapitre 5.

Pour la question b, la méthode : y est la somme de deux portes, l'une retardée de 2, l'autre avancée de 2. On utilise la linéarité et la translation temporelle : la transformée de x de t moins t zéro vaut X de f fois e puissance moins j deux pi f t zéro, avec t zéro égale 2 puis t zéro égale moins 2. On obtient X de f fois la somme e puissance j quatre pi f plus e puissance moins j quatre pi f, c'est-à-dire deux X de f cosinus de quatre pi f. Finalement, Y de f égale deux A tau, fois sinus cardinal de pi f tau, fois cosinus de quatre pi f.

Les deux phases opposées se combinent en un cosinus réel. C'est normal, car y est pair : il y a une porte de chaque côté de l'origine.

## Exercice 10

Dixième exercice : la transformée d'une exponentielle complexe et d'un cosinus. Question a : écrire la propriété de translation fréquentielle de la transformée de Fourier. Question b : quelle est la transformée de Fourier d'une fonction constante, f de t égale 1 ? Question c : déduire de a et b la transformée du signal exponentiel S de t égale e puissance j deux pi f zéro t. Question d : en utilisant la formule d'Euler, déduire de c la transformée du signal sinusoïdal de fréquence f zéro, S de t égale cosinus de deux pi f zéro t. Mettez sur pause pour chercher.

Cet exercice s'enchaîne bien à l'oral. Pour la question a : multiplier un signal par e puissance j deux pi f zéro t décale son spectre de f zéro. La transformée de e puissance j deux pi f zéro t fois x de t est X de f moins f zéro.

Pour la question b : la transformée de 1 est delta de f. Une constante ne contient que la fréquence nulle. Le cours écrit delta de t, mais c'est bien une fonction de f.

Pour la question c : on prend x de t égale 1 dans la propriété a ; sa transformée est delta de f d'après b. La transformée de e puissance j deux pi f zéro t est donc delta de f moins f zéro. Une exponentielle complexe est une raie unique en f zéro.

Pour la question d : par Euler, cosinus de deux pi f zéro t est la moitié de e puissance j deux pi f zéro t, plus la moitié de e puissance moins j deux pi f zéro t. On applique c à chaque terme, avec f zéro puis moins f zéro, et la linéarité. La transformée du cosinus est un demi delta de f moins f zéro, plus un demi delta de f plus f zéro. Ce sont deux raies de poids un demi en plus et moins f zéro : c'est l'équivalent continu du spectre bilatéral d'une sinusoïde, où l'amplitude est partagée entre la fréquence positive et la fréquence négative.

## Exercice 11

Onzième exercice : mesurer la vitesse d'une machine. On souhaite estimer la vitesse de rotation d'une machine. On modélise le signal mesuré par x de t égale cosinus de deux pi f t, de fréquence f inconnue. On sait que la machine ne peut pas tourner à plus de 10 tours par seconde.

Question a : on veut traiter le signal numériquement. À quelle fréquence minimale f e min doit-on échantillonner le signal x de t ?

Lors de la mesure, une expérience voisine génère des vibrations parasites, notées b de t. Le signal mesuré est donc y de t égale x de t plus b de t. L'amplitude du parasite b est bien plus grande que celle de x, mais on sait que sa bande de fréquence est limitée, comprise entre 10 et 30 hertz.

Question b : représenter le module de la transformée de Fourier Y de f du signal y de t. Sur la base de ce spectre analogique, peut-on déduire que l'on peut mesurer la vitesse de la machine sans ambiguïté ?

Question c : on échantillonne donc le signal y de t à la fréquence f e min définie en a. Peut-on, dans ce cas, mesurer la vitesse de la machine tournante sans ambiguïté ? Sinon, proposer une solution. Mettez sur pause pour chercher.

La correction commence par un rappel : le théorème de Shannon. Échantillonner à la fréquence f e recopie le spectre du signal tous les f e : le spectre d'un signal échantillonné est périodique, comme la transformée de Fourier à temps discret du chapitre 6. Pour que les copies ne se chevauchent pas, il faut que f e soit supérieure ou égale à deux fois f max, où f max est la plus haute fréquence du signal. Sinon, des fréquences hautes viennent se superposer aux basses : c'est le repliement, en anglais aliasing.

Pour la question a : une rotation de 10 tours par seconde donne une fréquence f inférieure ou égale à 10 hertz. Donc f max vaut 10 hertz, et f e min vaut deux fois f max, soit 20 hertz.

Pour la question b : le module de Y est le module de X plus B. Le cosinus donne deux raies de hauteur un demi en plus et moins f, comme à l'exercice 10, avec f inférieure ou égale à 10 hertz. Le parasite occupe les bandes de 10 à 30 hertz et de moins 30 à moins 10 hertz, avec une grande amplitude. La figure de la correction montre cette allure : deux raies de faible hauteur en plus et moins f, dues à x, et deux bandes larges et hautes, dues au parasite.

Les deux contributions occupent des zones de fréquences différentes : elles ne se touchent qu'à 10 hertz. Dans le spectre analogique, on peut donc isoler la raie de la machine, par exemple avec un filtre passe-bas qui coupe au-dessus de 10 hertz. La mesure est possible sans ambiguïté.

Pour la question c : à 20 hertz, le spectre est recopié tous les 20 hertz. La bande du parasite, de 10 à 30 hertz, décalée de moins 20 hertz, tombe entre moins 10 et 10 hertz : elle recouvre exactement la zone où se trouve la raie de la machine. Comme le parasite est beaucoup plus fort, il masque la raie : la vitesse ne peut plus être mesurée sans ambiguïté. Le critère de Shannon doit porter sur le signal réellement échantillonné, y, dont la fréquence maximale est 30 hertz, et non sur x seul.

Deux solutions sont possibles. La première : placer un filtre analogique passe-bas, appelé filtre anti-repliement, de fréquence de coupure 10 hertz, avant l'échantillonnage. Il supprime le parasite, et on peut ensuite échantillonner à 20 hertz, en pratique un peu plus, car un filtre réel n'est pas parfait. La seconde : échantillonner y à au moins deux fois 30, soit 60 hertz, puis éliminer le parasite par un filtre numérique passe-bas.

## Exercice 12

Douzième exercice : isoler une bande de fréquences. On mesure le rayonnement électromagnétique avec un capteur large bande, qui fonctionne entre zéro et 500 kilohertz. On note x de t le signal mesuré. Dans ce signal, une bande de fréquences nous intéresse particulièrement : on espionne des télécommunications que l'on sait se trouver entre 450 et 500 kilohertz. Le signal filtré dans cette bande limitée, extrait de x de t, est noté y de t. La figure A montre cette chaîne : le capteur produit x de t, qui entre dans un filtre, et le filtre produit y de t. On considère que le filtre est parfait : Y de f égale X de f si f est entre 450 et 500 kilohertz, 500 exclu, et zéro sinon.

Question a : quel est le type du filtre utilisé pour obtenir y de t ? Dessiner la forme de sa fonction de transfert. Question b : quelle doit être la fréquence d'échantillonnage minimale pour x de t et pour y de t ? Question c : on construit z de t égale y de t fois e puissance moins i deux pi f zéro t, avec f zéro égale 475 kilohertz. À quelle fréquence peut-on échantillonner z de t ? Quel est l'intérêt d'une telle opération ? Mettez sur pause pour chercher.

Pour la question a : le filtre ne laisse passer qu'une bande de fréquences, de 450 à 500 kilohertz. C'est un filtre passe-bande. Sa fonction de transfert vaut 1 dans cette bande, et zéro ailleurs : c'est un rectangle de hauteur 1 posé sur la bande. Un filtre réel, dont la sortie est un signal réel, aurait aussi le rectangle symétrique entre moins 500 et moins 450 kilohertz ; la définition de l'énoncé ne garde que les fréquences positives.

Pour la question b, on applique le critère de Shannon de l'exercice 11. Le signal x contient des fréquences jusqu'à 500 kilohertz : il faut une fréquence d'échantillonnage d'au moins deux fois 500 kilohertz, soit 1 mégahertz. Le signal y ne contient que les fréquences de 450 à 500 kilohertz, mais sa plus haute fréquence est toujours 500 kilohertz : avec ce critère, il faut encore au moins 1 mégahertz. Filtrer n'a rien fait gagner sur la fréquence d'échantillonnage.

Pour la question c : multiplier par e puissance moins i deux pi f zéro t décale le spectre de moins f zéro, par la translation fréquentielle de l'exercice 10. Z de f égale Y de f plus f zéro. La bande de 450 à 500 kilohertz devient, en retirant 475, la bande de moins 25 à 25 kilohertz. La plus haute fréquence de z est 25 kilohertz : on peut donc l'échantillonner à 50 kilohertz ou plus, c'est-à-dire 20 fois moins vite que y.

L'intérêt : on ramène la bande utile autour de zéro, on dit en bande de base, sans perdre d'information. On traite 20 fois moins d'échantillons par seconde, ce qui réduit le calcul, la mémoire et le coût du convertisseur. C'est le principe utilisé en radio numérique. Le signal z est complexe : chaque échantillon a une partie réelle et une partie imaginaire.

## Exercice 13

Treizième exercice : filtrer un signal connu par son spectre. Un signal x de t, dont le spectre est représenté sur la figure B, est filtré par un filtre dont la réponse fréquentielle H de f est représentée sur la figure C. On note y de t le signal de sortie. Question a : dessiner le spectre de y. Question b : donner l'expression de y de t.

La figure B montre le spectre de x. Son module est formé de quatre impulsions de hauteur 1, en moins deux f zéro, moins f zéro, f zéro et deux f zéro. Sa phase est nulle en plus et moins f zéro, égale à pi sur deux en deux f zéro, et à moins pi sur deux en moins deux f zéro.

La figure C montre la réponse fréquentielle du filtre. Son module vaut 1 entre moins 1,5 f zéro et 1,5 f zéro environ, puis décroît linéairement, et vaut un demi en plus et moins deux f zéro. Sa phase est impaire et croissante : elle vaut pi sur trois en f zéro, et pi sur deux en deux f zéro. Mettez sur pause pour chercher.

La méthode. En fréquence, filtrer revient à multiplier : Y de f égale H de f fois X de f, c'est la convolution du chapitre 5. Pour des nombres complexes, les modules se multiplient et les phases s'additionnent. Comme X n'a que quatre raies, il suffit de faire le calcul en plus et moins f zéro, et en plus et moins deux f zéro.

Pour la question a : en f zéro, le module de X vaut 1 et celui de H aussi, donc le module de Y vaut 1 ; la phase de X est nulle et celle de H vaut pi sur trois, donc la phase de Y vaut pi sur trois. En moins f zéro, même module, et la phase vaut moins pi sur trois. En deux f zéro, le module vaut 1 fois un demi, soit un demi ; la phase vaut pi sur deux plus pi sur deux, soit pi. En moins deux f zéro, le module vaut un demi et la phase moins pi.

Le spectre de y a donc des raies de hauteur 1 en plus et moins f zéro, et de hauteur un demi en plus et moins deux f zéro. La phase vaut plus ou moins pi sur trois en plus et moins f zéro, et plus ou moins pi en plus et moins deux f zéro : elle est impaire, comme toujours pour un signal réel.

Pour la question b, on revient au temps comme à l'exercice 10 : une paire de raies de poids A sur deux en plus et moins f, avec les phases plus et moins phi, correspond à A cosinus de deux pi f t plus phi. Le poids 1 donne une amplitude 2, et le poids un demi une amplitude 1.

Pour l'entrée, cela donne x de t égale 2 cosinus de deux pi f zéro t, plus 2 cosinus de quatre pi f zéro t plus pi sur deux. Pour la sortie, y de t égale 2 cosinus de deux pi f zéro t plus pi sur trois, plus cosinus de quatre pi f zéro t plus pi, ce qui s'écrit aussi 2 cosinus de deux pi f zéro t plus pi sur trois, moins cosinus de quatre pi f zéro t.

Le filtre a laissé passer la composante à f zéro sans l'atténuer, en la déphasant de pi sur trois, et il a divisé par 2 celle à deux f zéro, en la déphasant de pi sur deux : c'est un passe-bas.

## Exercice 14

Quatorzième exercice : lire un diagramme de Bode. On considère un filtre linéaire d'entrée V e de t et de sortie V s de t. L'entrée vaut V e max fois cosinus de oméga t, et la sortie vaut V s max fois cosinus de oméga t plus alpha. Le comportement fréquentiel de ce filtre est représenté par son diagramme de Bode, sur la figure D.

Sur ce diagramme, le gain vaut moins 20 décibels aux basses pulsations. Il commence à monter vers 10 puissance 3 radians par seconde, passe par zéro décibel vers 10 puissance 4 radians par seconde, puis croît de 20 décibels par décade, jusqu'à 40 décibels en 10 puissance 6 radians par seconde. La phase part de zéro, vaut environ 0,8 radian en 10 puissance 3 radians par seconde, et tend vers 1,57 radian, c'est-à-dire pi sur deux, aux hautes pulsations.

Question a : quelles sont les propriétés fondamentales d'un système linéaire ? Question b : écrire la formule du gain G et de la phase phi du filtre en fonction de son entrée et de sa sortie. Question c : déterminer, à partir de la figure, la valeur du rapport V s max sur V e max pour oméga égale 10 radians par seconde. Si V e max vaut 1 et que l'entrée est cosinus de 10 t, déterminer l'expression numérique de la sortie. Question d : même question avec l'entrée cosinus de 10 puissance 5 t. Question e : même question avec l'entrée cosinus de 10 t, plus cosinus de 10 puissance 5 t. Mettez sur pause pour chercher.

Pour la question a, un système linéaire invariant vérifie deux propriétés. D'abord la linéarité, c'est-à-dire le principe de superposition : si l'entrée e 1 donne la sortie s 1 et l'entrée e 2 la sortie s 2, alors l'entrée a e 1 plus b e 2 donne la sortie a s 1 plus b s 2. Ensuite l'invariance dans le temps : retarder l'entrée retarde la sortie d'autant, sans la déformer. Conséquence : une entrée sinusoïdale donne une sortie sinusoïdale de même pulsation ; seules l'amplitude et la phase changent. C'est ce qu'expriment les formules de V e et V s.

Pour la question b : le gain compare les amplitudes, en décibels, et la phase est le déphasage de la sortie par rapport à l'entrée. G de oméga égale vingt log du rapport V s max sur V e max, en décibels, et phi de oméga égale alpha. Pour revenir au rapport d'amplitudes, on calcule 10 puissance G sur 20.

Pour la question c, la méthode : lire le gain et la phase sur le diagramme, puis convertir le gain en rapport d'amplitudes. En oméga égale 10 radians par seconde, au début de l'axe, on lit un gain de moins 20 décibels et une phase à peu près nulle. Le rapport vaut 10 puissance moins 20 sur 20, c'est-à-dire 10 puissance moins 1, soit 0,1. La sortie vaut donc 0,1 cosinus de 10 t.

Pour la question d : en 10 puissance 5 radians par seconde, on lit un gain de plus 20 décibels et une phase d'environ 1,57 radian, c'est-à-dire pi sur deux. Le rapport vaut 10 puissance 20 sur 20, soit 10. La sortie vaut 10 cosinus de 10 puissance 5 t plus pi sur deux, ce qui s'écrit aussi moins 10 sinus de 10 puissance 5 t.

Pour la question e : par superposition, la propriété vue en a, la sortie est la somme des sorties trouvées en c et en d : 0,1 cosinus de 10 t, plus 10 cosinus de 10 puissance 5 t plus pi sur deux. La composante lente est divisée par 10, la rapide multipliée par 10 : ce filtre favorise les hautes pulsations, c'est un passe-haut.

## Exercice 15

Quinzième exercice : la transformée de Fourier à temps discret inverse d'un rectangle. Soit la fonction périodique de période 1 définie par : X de f égale 1 pour f entre moins b et b, avec b compris strictement entre zéro et un demi. Question a : déterminer la suite x de n dont X de f est la transformée de Fourier à temps discret. Question b : en déduire la suite y de n dont la transformée de Fourier à temps discret est Y de f égale X de f moins f zéro, plus X de f plus f zéro, le tout divisé par deux. Mettez sur pause pour chercher.

Pour la question a, la méthode : on applique la transformée inverse du chapitre 6. x de n est l'intégrale, de moins un demi à un demi, de X de f fois e puissance j deux pi n f, d f. Sur une période, X vaut 1 entre moins b et b, et zéro ailleurs : x de n est donc l'intégrale de moins b à b de e puissance j deux pi n f.

Pour n égale zéro, l'exponentielle vaut 1, et x de zéro vaut deux b.

Pour n non nul, on intègre l'exponentielle, ce qui la divise par j deux pi n. La différence entre les deux bornes fait apparaître, par Euler, deux j sinus de deux pi n b. Les j se simplifient, et il reste sinus de deux pi n b, sur pi n.

On peut regrouper les deux cas avec le sinus cardinal : x de n égale deux b fois sinus cardinal de deux pi n b, puisque le sinus cardinal vaut 1 en zéro. Un exemple : pour b égale 0,2, x de zéro vaut 0,4, et x de 1 vaut sinus de 0,4 pi sur pi, soit environ 0,303. Un rectangle en fréquence correspond à un sinus cardinal en temps : c'est la situation inverse de l'exercice 9.

Pour la question b, on utilise la translation fréquentielle de la transformée à temps discret, donnée dans le tableau des propriétés du chapitre 6 : x de n fois e puissance j deux pi f zéro n a pour transformée X de f moins f zéro, et x de n fois e puissance moins j deux pi f zéro n a pour transformée X de f plus f zéro. Par linéarité, y de n est x de n multiplié par la demi-somme de ces deux exponentielles, c'est-à-dire x de n fois cosinus de deux pi f zéro n. On obtient y de n égale sinus de deux pi n b, sur pi n, fois cosinus de deux pi f zéro n, avec y de zéro égale deux b. Multiplier par un cosinus déplace le rectangle autour de plus et moins f zéro : c'est la modulation.

## Exercice 16

Seizième exercice : transformée en Z et dérivation. On considère les fonctions discrètes x de n égale 0,8 puissance n fois u de n, et y de n égale n fois 0,8 puissance n fois u de n. Calculer la transformée en Z de ces deux fonctions. Mettez sur pause pour chercher.

La méthode : pour x, on reconnaît une forme de la table ; pour y, on utilise une propriété de dérivation.

x de n est de la forme a puissance n fois u de n, avec a égale 0,8, d'après la table du chapitre 7. Sa transformée est un sur un moins 0,8 z puissance moins un, c'est-à-dire z sur z moins 0,8, pour un module de z supérieur à 0,8.

y de n est n fois x de n. On utilise la propriété de dérivée fréquentielle : n fois x de n a pour transformée moins z fois la dérivée de X par rapport à z. On dérive z sur z moins 0,8 avec la formule du quotient : la dérivée vaut moins 0,8 sur z moins 0,8 au carré. En multipliant par moins z, on obtient Y de z égale 0,8 z, sur z moins 0,8 au carré, toujours pour un module de z supérieur à 0,8.

La région de convergence ne change pas. On remarque un pôle double en z égale 0,8. Vérification numérique en z égale 1,5 : la somme de la série et la formule donnent toutes deux environ 2,449.

## Exercice 17

Dix-septième exercice : l'étude d'un filtre RIF. On considère le filtre numérique H de z égale 0,1 fois z puissance moins un plus z puissance moins trois, plus 0,2 z puissance moins deux. La période d'échantillonnage T e vaut 1 milliseconde.

Question a : donner et tracer sa réponse impulsionnelle h de n. Quelles sont ses caractéristiques ? Question b : calculer la réponse fréquentielle H de e puissance j grand oméga, avec grand oméga égale deux pi f T e. Question c : trouver son module et sa phase pour grand oméga égale zéro, pi sur deux, pi et deux pi ; l'énoncé fournit un tableau à remplir avec ces quatre valeurs. Question d : tracer le module et la phase ; que peut-on dire de la phase ? Question e : calculer la fréquence de coupure du filtre ; quel est le type du filtre ? Mettez sur pause pour chercher.

Pour la question a, la méthode : pour un RIF, les coefficients de H de z sont les valeurs de h de n ; le coefficient de z puissance moins n est h de n, comme au chapitre 8. On obtient h de zéro égale zéro, h de 1 égale 0,1, h de 2 égale 0,2, h de 3 égale 0,1, et h de n nul à partir de 4. Autrement dit, h de n est 0,1 delta de n moins 1, plus 0,2 delta de n moins 2, plus 0,1 delta de n moins 3. Le tracé est fait de trois bâtons de hauteurs 0,1, 0,2 et 0,1, en n égale 1, 2 et 3.

Ses caractéristiques : la réponse est finie, c'est un filtre RIF, non récursif ; elle est causale, puisque h de n est nul pour n négatif ; le filtre est toujours stable, car il n'a pas de pôle ailleurs qu'en z égale zéro ; et la réponse est symétrique autour de n égale 2, d'où une phase linéaire.

Pour la question b, la méthode : on remplace z par e puissance j grand oméga, puis on met en facteur l'exponentielle du milieu, e puissance moins deux j grand oméga. Il reste entre parenthèses 0,1 e puissance j grand oméga, plus 0,2, plus 0,1 e puissance moins j grand oméga. Par Euler, les deux termes extrêmes donnent 0,2 cosinus de grand oméga ; puis on utilise que un plus cosinus de grand oméga égale deux cosinus carré de grand oméga sur deux. On obtient H égale 0,2 fois un plus cosinus de grand oméga, fois e puissance moins deux j grand oméga, c'est-à-dire 0,4 cosinus carré de grand oméga sur deux, fois e puissance moins deux j grand oméga.

Le facteur 0,4 cosinus carré de grand oméga sur deux est positif ou nul : c'est le module. La phase est moins deux grand oméga.

Pour la question c, les phases sont ramenées entre moins pi exclu et pi inclus, en ajoutant ou en retirant des multiples de deux pi. En zéro, le module vaut 0,4 et la phase zéro. En pi sur deux, cosinus carré de pi sur quatre vaut un demi, donc le module vaut 0,2, et la phase vaut moins deux fois pi sur deux, c'est-à-dire moins pi, ou pi. En pi, le module est nul et la phase n'a pas de sens : elle n'est pas définie. En deux pi, on retrouve les valeurs de grand oméga égale zéro : module 0,4, et phase moins quatre pi, équivalente à zéro. La réponse est périodique de période deux pi en grand oméga, c'est-à-dire de période f e en fréquence.

Pour la question d, la figure de la correction montre le module et la phase sur une période. Le module, 0,4 cosinus carré de grand oméga sur deux, vaut 0,4 en zéro, 0,2 en pi sur deux, zéro en pi, et remonte à 0,4 en deux pi ; une droite horizontale à 0,28 coupe la courbe en grand oméga c, environ 1,14 radian. La phase, moins deux grand oméga repliée entre moins pi et pi, est faite de segments de droite de pente moins deux. Elle est linéaire : les sauts de deux pi du tracé viennent seulement du repliement entre moins pi et pi. C'est la conséquence de la symétrie de h de n : toutes les fréquences sont retardées du même temps, deux échantillons.

Pour la question e, la méthode : le maximum du module vaut 0,4, en grand oméga égale zéro ; on cherche où le module vaut 0,4 divisé par racine de deux. On obtient cosinus de grand oméga c sur deux égale racine carrée de un sur racine de deux, soit environ 0,841. Donc grand oméga c sur deux vaut environ 0,572 radian, et grand oméga c environ 1,144 radian. On convertit en fréquence en divisant par deux pi T e : la fréquence de coupure vaut environ 182 hertz.

Le gain est maximal à fréquence nulle, et nul en grand oméga égale pi, c'est-à-dire à f e sur deux, soit 500 hertz : c'est un filtre passe-bas. On retrouve une fréquence de coupure d'environ 0,18 fois f e, comme dans l'exemple RIF du cours, qui a la même forme en cosinus carré.

## Exercice 18

Dix-huitième exercice : l'étude d'un filtre RII. On donne l'algorithme d'un filtre numérique : y de n égale 0,5 x de n moins 1, plus 0,9 y de n moins 1, moins 0,4 y de n moins 2. Question a : écrire la fonction de transfert H de z du filtre. Question b : quel est le type de ce filtre, RIF ou RII ? Question c : le filtre est-il stable ? Question d : donner le schéma fonctionnel du filtre. Mettez sur pause pour chercher.

Pour la question a, la méthode : on passe les termes en y à gauche, puis on applique la transformée en Z, où x de n moins k devient z puissance moins k fois X de z. On obtient Y de z, fois un moins 0,9 z puissance moins un plus 0,4 z puissance moins deux, égale 0,5 z puissance moins un fois X de z. D'où H de z égale 0,5 z puissance moins un, sur un moins 0,9 z puissance moins un plus 0,4 z puissance moins deux. En multipliant en haut et en bas par z au carré, H de z égale 0,5 z, sur z au carré moins 0,9 z plus 0,4.

Pour la question b : la sortie dépend des sorties précédentes, y de n moins 1 et y de n moins 2. Le filtre est récursif : c'est un RII. H de z a un dénominateur, donc des pôles.

Pour la question c, on cherche les pôles, racines de z au carré moins 0,9 z plus 0,4. Le discriminant vaut 0,9 au carré moins 4 fois 0,4, soit 0,81 moins 1,6, c'est-à-dire moins 0,79 : il est négatif. On a donc deux pôles complexes conjugués, environ 0,45 plus ou moins 0,444 j. Leur module est la racine de 0,45 au carré plus 0,444 au carré, c'est-à-dire racine de 0,4, environ 0,632 : il est inférieur à 1. Un raccourci : le produit de deux pôles conjugués vaut le carré de leur module, et c'est aussi le terme constant du polynôme, 0,4. Les deux pôles sont dans le disque unité : le filtre est stable.

Pour la question d : chaque retard est un bloc z puissance moins un, chaque coefficient un gain, et un sommateur réunit les trois termes de l'équation. Sur le schéma fonctionnel, x de n passe par un retard, puis par un gain 0,5, et entre dans le sommateur. La sortie y de n est retardée une fois, ce qui donne y de n moins 1 avec un gain 0,9, et deux fois, ce qui donne y de n moins 2 avec un gain moins 0,4 ; ces deux termes reviennent dans le sommateur.

## Exercice 19

Dix-neuvième et dernier exercice : de H de z à l'équation aux différences. On donne la fonction de transfert en Z d'un filtre numérique : H de z égale un plus z puissance moins un plus z puissance moins deux plus z puissance moins trois, le tout divisé par quatre. Quel est l'algorithme, c'est-à-dire l'équation aux différences, de ce filtre ? Mettez sur pause pour chercher.

La méthode : on fait le chemin inverse de l'exercice 18. H de z est le rapport Y de z sur X de z, donc Y de z égale un quart de X de z plus z puissance moins un X de z, plus z puissance moins deux X de z, plus z puissance moins trois X de z. Chaque z puissance moins k fois X de z redevient x de n moins k. On obtient y de n égale un quart de x de n plus x de n moins 1, plus x de n moins 2, plus x de n moins 3.

La sortie est la moyenne des quatre derniers échantillons d'entrée : c'est une moyenne glissante. Il n'y a aucun terme en y : c'est un filtre RIF, toujours stable, de coefficients symétriques, donc à phase linéaire. Et c'est un passe-bas, puisque H de 1 vaut quatre quarts, soit 1, et que H de moins 1 vaut un moins un plus un moins un, sur quatre, soit zéro.

## Fiche récapitulative

Voici les outils utilisés dans ce TD.

Énergie et puissance. L'énergie totale est l'intégrale, sur toute la droite réelle, du module au carré de x de t. La puissance moyenne est la limite, quand T tend vers l'infini, de un sur T fois l'intégrale de moins T sur deux à T sur deux du module au carré de x de t.

Autocorrélation. La valeur absolue de R x x de tau est inférieure ou égale à R x x de zéro. Et R x x est paire pour un signal réel.

Série en cosinus et spectres. x de t égale A zéro, plus la somme, pour n allant de 1 à l'infini, de A n cosinus de deux pi n f zéro t plus phi n. Dans le spectre bilatéral, le module de C n est égal au module de C moins n, et vaut A n sur deux. L'argument de C moins n vaut moins phi n.

Transformée de Fourier. La transformée de x de t moins t zéro est X de f fois e puissance moins j deux pi f t zéro. La transformée de e puissance j deux pi f zéro t fois x de t est X de f moins f zéro. Et la transformée d'un produit de convolution, x étoile y, est le produit X fois Y.

Transformée de Fourier à temps discret inverse. x de n est l'intégrale, de moins un demi à un demi, de X de f fois e puissance j deux pi n f, d f.

Transformée en Z. a puissance n fois u de n a pour transformée z sur z moins a, pour un module de z supérieur au module de a. n fois x de n a pour transformée moins z fois la dérivée de X par rapport à z. Et x de n moins n zéro a pour transformée X de z fois z puissance moins n zéro.

Filtres numériques. La réponse fréquentielle H de f s'obtient en remplaçant z par e puissance j deux pi f T e dans H de z. À la fréquence de coupure, le module de H vaut son maximum divisé par racine de deux. Et un filtre est stable si et seulement si tous ses pôles ont un module strictement inférieur à 1.
