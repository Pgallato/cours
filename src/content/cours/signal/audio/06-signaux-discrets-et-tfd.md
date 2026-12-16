---
source: f08996f03ca1cff93d3883e4cf909173410208c3
---

## Signal discret

Le signal discret, noté x de n, est une suite de valeurs. Ces valeurs peuvent avoir deux origines.

Première origine : l'échantillonnage d'un signal analogique. On prend une période d'échantillonnage T e égale à un. Le signal échantillonné x e de t est la somme, pour n allant de moins l'infini à plus l'infini, de x de n T e multiplié par une impulsion de Dirac placée en n T e. Et le signal discret est simplement la suite des valeurs prélevées : x de n égale x de n T e, pour n entier relatif.

Deuxième origine : une séquence d'information déjà discrète, par exemple des données statistiques. La variable n est alors discrète par nature.

Un signal discret est représenté en fonction du numéro de l'échantillon, n, et non en fonction du temps. C'est pourquoi on écrit x de n, avec des crochets, au lieu de x de t.

Remarque, pour l'intuition. Échantillonner, c'est prendre une photo de la valeur du signal toutes les T e secondes, et ne garder que cette liste de nombres. L'ordinateur ne connaît ni le temps ni la courbe : il connaît x de zéro, x de un, x de deux, et ainsi de suite, numérotés par n. Pour revenir au temps réel, il suffit de se rappeler que l'échantillon numéro n a été pris à l'instant t égale n T e.

Un exemple : échantillonner un cosinus. On échantillonne x de t égale cosinus de deux pi fois cinq t, un cosinus de 5 hertz, à la fréquence F e de 100 hertz. La période d'échantillonnage vaut donc 0,01 seconde. On remplace t par n fois 0,01 : x de n égale cosinus de 0,1 pi n. Les premiers échantillons valent 1, puis 0,951 environ, puis 0,809, puis 0,588. L'échantillon x de 3 correspond à l'instant 3 fois 0,01, soit 0,03 seconde.

Définition : la longueur d'un signal discret. C'est le nombre d'échantillons du signal. Si le signal va de l'échantillon x de D jusqu'à l'échantillon x de M, avec D inférieur ou égal à M, sa longueur l vaut M moins D plus un.

Un exemple de longueur. On considère le signal défini de n égale moins 3 à n égale 4, dont les valeurs successives sont 2, 0, 0, 1, 0, moins 2, 0 et 3. Ici D vaut moins 3 et M vaut 4 : la longueur vaut 4 moins moins 3, plus un, soit 8 échantillons. On note x moins 3 égale 2, x zéro égale 1, x 2 égale moins 2 et x 4 égale 3 ; toutes les autres valeurs sont nulles. La figure de cette partie représente ce signal discret : quatre bâtons non nuls, en n égale moins 3, zéro, 2 et 4.

## Signaux discrets élémentaires

Définition : l'impulsion discrète, notée delta de n. Elle vaut 1 si n est égal à zéro, et zéro pour tout autre n. L'impulsion translatée, delta de n moins n zéro, vaut 1 si n égale n zéro, et zéro ailleurs. La figure montre ces deux impulsions : un seul bâton de hauteur 1, en zéro pour la première, en n zéro pour la seconde.

À retenir : la décomposition en impulsions. Tout signal à temps discret peut s'écrire comme une combinaison d'impulsions discrètes : x de n est la somme, pour k allant de moins l'infini à plus l'infini, de x k fois delta de n moins k. Chaque échantillon devient une impulsion placée au bon endroit, multipliée par sa valeur. Par exemple, pour le signal précédent, x de n égale x moins 3 fois delta de n plus 3, plus x zéro fois delta de n, plus x 2 fois delta de n moins 2, plus x 4 fois delta de n moins 4.

Définition : l'échelon unité, noté u de n. Il vaut 1 si n est supérieur ou égal à zéro, et zéro si n est strictement négatif. On peut l'écrire comme une somme d'impulsions : u de n est la somme, pour m allant de zéro à l'infini, de delta de n moins m. Translaté de n zéro, l'échelon u de n moins n zéro vaut 1 pour n supérieur ou égal à n zéro, et zéro avant. La figure montre l'échelon et l'échelon translaté : une rangée de bâtons de hauteur 1 qui commence en zéro, ou en n zéro.

Un exemple : fabriquer une porte avec deux échelons. Considérons u de n moins u de n moins 3. Pour n égale zéro, un ou deux, le premier échelon a démarré mais pas le second : la différence vaut 1 moins zéro, soit 1. Pour n supérieur ou égal à 3, les deux ont démarré : la différence vaut 1 moins 1, soit zéro. Et pour n négatif, les deux sont nuls. Donc u de n moins u de n moins 3 égale delta de n, plus delta de n moins 1, plus delta de n moins 2. C'est une porte de 3 échantillons qui commence en n égale zéro.

Définition : l'exponentielle décroissante causale. x de n égale a puissance n, fois u de n, avec a inférieur à un, et n entier relatif.

Définition : le signal rectangulaire, noté pi indice T de n. Il vaut 1 pour n compris entre moins T et T, et zéro sinon, avec T entier naturel. Sa longueur, c'est-à-dire son nombre d'échantillons, vaut deux T plus un.

La figure de cette partie montre ces deux signaux : l'exponentielle causale vaut 1 en n égale zéro puis décroît, et le signal rectangulaire vaut 1 de moins T à T.

## Temps continu et temps discret

Un signal numérique est défini par un nombre d'échantillons N, prélevés à une fréquence d'échantillonnage F e.

À retenir : la durée du signal vaut t égale N fois T e, c'est-à-dire N sur F e. Inversement, le nombre d'échantillons vaut N égale t fois F e, c'est-à-dire t sur T e.

Un exemple : un enregistrement audio. Un CD audio est échantillonné à 44,1 kilohertz. Deux secondes de son contiennent donc 2 fois 44 100, soit 88 200 échantillons, pris environ toutes les 22,7 microsecondes.

La figure de cette partie montre N points prélevés à intervalles réguliers de T e, égal à un sur F e : la durée totale du signal est N fois T e.

## Signal discret périodique

On part du cosinus x de t égale cosinus de deux pi f zéro t. Échantillonné, il devient x de n égale cosinus de deux pi f zéro n T e, ce qui s'écrit aussi cosinus de deux pi fois f zéro sur F e, fois n.

Cherchons la condition de périodicité. On veut que décaler n de N échantillons redonne la même valeur. Autrement dit, le cosinus de deux pi f zéro sur F e fois n plus N doit égaler le cosinus de deux pi f zéro sur F e fois n. En développant, cela revient à ajouter à l'angle le terme deux pi f zéro sur F e fois N. Pour que le cosinus ne change pas, ce terme doit être un multiple de deux pi : deux pi f zéro sur F e fois N égale deux k pi. On en déduit N égale k fois F e sur f zéro, avec k et N entiers naturels.

Attention, trois points sur la périodicité d'un signal échantillonné. Premièrement, x de n n'est pas nécessairement périodique. Deuxièmement, la période N est le plus petit nombre d'échantillons qui se répètent. Troisièmement, la période est toujours un entier.

Un exemple : l'échantillonnage d'un cosinus. La période d'échantillonnage vaut 0,01 seconde, donc F e vaut 100 hertz. Le cosinus a une période de 0,2 seconde, donc f zéro vaut 5 hertz. N égale k fois 100 sur 5, c'est-à-dire k fois 20. Avec k égale 1, N égale 20.

Méthode pour trouver la période N. Premièrement, calculer le rapport f zéro sur F e. Deuxièmement, l'écrire sous forme de fraction irréductible, k sur N. Troisièmement, le dénominateur N est la période, en nombre d'échantillons ; le numérateur k est le nombre de périodes du signal continu parcourues pendant ces N échantillons. Quatrièmement, si le rapport n'est pas un nombre rationnel, aucun N entier ne convient : x de n n'est pas périodique.

Deux cas moins simples. Premier cas : f zéro égale 15 hertz et F e égale 100 hertz. Le rapport vaut 15 sur 100, soit 3 sur 20. Donc N égale 20 et k égale 3 : le motif de 20 échantillons se répète, et il couvre exactement 3 périodes du cosinus. Second cas : x de n égale cosinus de n. Ici, deux pi f zéro sur F e vaut 1, donc le rapport f zéro sur F e vaut un sur deux pi. Ce n'est pas une fraction d'entiers, puisque pi est irrationnel. Ce signal échantillonné n'est pas périodique, bien que le cosinus de départ le soit.

La figure de cette partie montre l'échantillonnage du cosinus de 5 hertz à 100 hertz, entre zéro et 0,5 seconde : le motif de 20 échantillons se répète, avec k égale 1 et N égale 20.

## Énergie et puissance des signaux discrets

Trois grandeurs sont définies pour un signal discret. La valeur moyenne, x a v, est un sur N fois la somme des x de n, pour n allant de zéro à N moins 1. L'énergie, E, est la somme de tous les modules au carré de x de n, pour n allant de moins l'infini à plus l'infini. La puissance moyenne sur N échantillons, P moy, est un sur N fois la somme des modules au carré de x de n, pour n allant de zéro à N moins 1. Dans ces formules, N est le nombre d'échantillons.

Un exemple : énergie et puissance du signal 1, 2, 1, 0. On a N égale 4 échantillons. La valeur moyenne vaut 1 plus 2 plus 1 plus zéro, sur 4, soit 1. L'énergie est la somme des carrés : 1 plus 4 plus 1 plus zéro, soit 6. La puissance moyenne vaut 6 sur 4, soit 1,5. Ce sont les formules du temps continu, où l'intégrale est devenue une somme.

## Transformée de Fourier à temps discret (TFTD)

On part du signal échantillonné à la période T e : x e de t est la somme, sur tous les n, de x de n T e fois une impulsion de Dirac en n T e. On calcule généralement la TFTD en prenant T e égale un : x e de t devient la somme des x de n fois delta de t moins n.

On calcule alors la transformée de Fourier de x e de t. On rappelle que la transformée de Fourier d'une impulsion de Dirac décalée de t zéro est e puissance moins j deux pi f t zéro. Par linéarité, la transformée de la somme est la somme des transformées : chaque impulsion en n donne e puissance moins j deux pi f n. On obtient X de f égale la somme, sur tous les n, de x de n fois exponentielle de moins j deux pi f n.

Définition : la TFTD. X de f est la somme, pour n allant de moins l'infini à plus l'infini, de x de n fois exponentielle de moins j deux pi f n. Ici, f est la fréquence, une variable continue. Trois propriétés. X de f est une fonction continue et périodique, car f est une variable continue. On peut montrer que X de f est périodique de période grand F égale un. Et l'information fréquentielle est localisée dans l'intervalle de fréquence normalisée allant de moins un demi à un demi.

Remarque : pourquoi une période égale à un ? Avec T e égale un, la fréquence f de la TFTD est une fréquence normalisée : c'est la fréquence réelle divisée par F e. Une fréquence f et une fréquence f plus un donnent exactement les mêmes échantillons. En effet, l'exponentielle de moins j deux pi f plus un, fois n, se factorise en exponentielle de moins j deux pi f n, fois exponentielle de moins j deux pi n ; et ce second facteur vaut 1 puisque n est entier. Les échantillons ne permettent donc pas de distinguer f de f plus un, et X de f se répète tous les 1. L'intervalle utile, de moins un demi à un demi, correspond en hertz à l'intervalle de moins F e sur deux à F e sur deux.

Un exemple : la TFTD de deux impulsions. Soit x de n égale delta de n plus delta de n moins 1 : deux échantillons égaux à 1, en n égale zéro et n égale 1. La somme n'a que deux termes : X de f égale 1 plus e puissance moins j deux pi f. On met en facteur e puissance moins j pi f, et on utilise le fait que e puissance j u plus e puissance moins j u égale deux cosinus u. On obtient X de f égale deux cosinus de pi f, fois e puissance moins j pi f. Son module vaut donc deux fois la valeur absolue de cosinus de pi f. En f égale zéro, le module vaut 2 ; en f égale un demi, il vaut zéro. Ce signal contient surtout des basses fréquences. On retrouvera ce calcul au chapitre sur les filtres numériques.

La figure de cette partie montre une TFTD : une fonction continue et périodique de période 1, dont le contenu fréquentiel est caractérisé sur l'intervalle de moins un demi à un demi. C'est ce contenu fréquentiel qui caractérise x de n.

La TFTD étant une fonction continue de f, la TFTD inverse est une intégrale : x de n est l'intégrale, de moins un demi à un demi, de X de f fois exponentielle de j deux pi n f, d f.

## Transformée de Fourier discrète (TFD)

La TFTD présente deux inconvénients. Le premier : le nombre d'échantillons de x de n est infini. Le second : la fréquence est une variable continue dans l'intervalle de moins un demi à un demi ; le nombre d'échantillons de fréquence est donc lui aussi infini, ce qui rend le calcul difficile à traiter par ordinateur.

La solution consiste à limiter le nombre d'échantillons de x de n à N valeurs, et à discrétiser la fréquence, en limitant le nombre d'échantillons de f à L valeurs. On obtient ainsi la transformée de Fourier discrète, la TFD.

Soit la suite finie x de n, pour n allant de zéro à N moins 1. Sa TFTD pour N échantillons est la somme, pour n de zéro à N moins 1, de x de n fois exponentielle de moins j n deux pi f. Pour obtenir L valeurs de fréquence, on pose f k égale k sur L, avec k allant de zéro à L moins 1. En général, on prend L égal à N, et l'on obtient la TFD de x de n.

Définition : la transformée de Fourier discrète. X de k est la somme, pour n allant de zéro à N moins 1, de x de n fois exponentielle de moins j n deux pi k sur N, pour k allant de zéro à N moins 1. C'est une suite de N termes, X de zéro, X de 2, jusqu'à X de N moins 1.

Remarque, pour l'intuition. La TFD n'est rien d'autre que la TFTD lue en N points régulièrement espacés : X de k, c'est X de f pour f égale k sur N. Chaque indice k correspond à une fréquence réelle, f k égale k fois F e sur N. L'écart F e sur N entre deux points est la résolution en fréquence : plus on prend d'échantillons, plus le spectre est fin.

Un exemple : à quelles fréquences correspondent les X de k ? On prend N égale 4 échantillons à F e égale 1000 hertz. L'écart F e sur N vaut 250 hertz. X de zéro, X de 1, X de 2 et X de 3 correspondent donc à zéro, 250, 500 et 750 hertz.

Attention à la deuxième moitié des X de k. Comme la TFTD est périodique de période 1, l'indice k égale 3, de fréquence trois quarts, représente aussi la fréquence trois quarts moins un, soit moins un quart. Dans l'exemple précédent, X de 3 correspond donc à moins 250 hertz plutôt qu'à 750 hertz, qui est au-delà de F e sur deux. En général, les indices k supérieurs à N sur deux sont les fréquences négatives.

## TFD inverse

Définition : la TFD inverse. Telle que le cours l'écrit, x de n égale un sur N fois la somme, pour n allant de zéro à N moins 1, de X de k fois exponentielle de j deux pi n k sur N, pour k allant de zéro à N moins 1. Autrement dit, on recombine les N valeurs de X de k avec des exponentielles de signe positif, et on divise par N.

Un exemple : retrouver un échantillon. On prend la TFD calculée plus loin dans le chapitre, X de k égale 4, moins deux j, zéro, deux j, avec N égale 4. Pour retrouver x de 1, on somme sur k, en remarquant que e puissance j deux pi k sur 4 vaut j puissance k. On obtient un quart de : 4 fois 1, plus moins deux j fois j, plus zéro fois moins 1, plus deux j fois moins j. Comme j au carré vaut moins 1, moins deux j fois j vaut 2, et deux j fois moins j vaut 2 aussi. Le total fait 4 plus 2 plus zéro plus 2, soit 8, et un quart de 8 vaut 2. On retrouve bien x de 1 égale 2.

## Propriétés de la TFD et de la TFTD

Voici les propriétés principales, du côté temporel vers le côté fréquentiel.

Linéarité : a fois x de n plus b fois y de n a pour transformée a fois X de k plus b fois Y de k.

Translation temporelle, pour la TFD : décaler le signal de n zéro, x de n moins n zéro, multiplie X de k par e puissance moins j deux pi k n zéro sur N. Pour la TFTD, cela multiplie X de f par e puissance moins j deux pi n zéro f.

Translation fréquentielle, pour la TFD : multiplier x de n par e puissance j deux pi k zéro n sur N décale le spectre, qui devient X de k moins k zéro. Pour la TFTD, multiplier x de n par e puissance j deux pi f zéro n donne X de f moins f zéro.

Convolution : la convolution de x et y dans le temps devient le produit X de k fois Y de k. Et inversement, le produit x de n fois y de n devient la convolution X de k étoile Y de k.

Théorème de Plancherel-Parseval, la conservation de l'énergie. La somme des modules au carré des x de n, pour n de zéro à N moins 1, égale un sur N fois la somme des modules au carré des X de k, pour k de zéro à N moins 1.

## Exemple de calcul de TFD

Un exemple : la TFD du signal 1, 2, 1, 0. On a N égale 4 ; d'après la définition, l'exponentielle e puissance moins j deux pi k n sur N devient e puissance moins j pi k n sur 2. On calcule X de k pour chaque valeur de k.

Pour k égale zéro, toutes les exponentielles valent 1 : X de zéro est la somme des échantillons, 1 plus 2 plus 1 plus zéro, soit 4.

Pour k égale 1, on multiplie les échantillons par e puissance moins j pi n sur 2 : on obtient 1, plus 2 fois e puissance moins j pi sur 2, plus e puissance moins j pi, plus zéro. Cela donne moins deux j.

Pour k égale 2, l'exponentielle est e puissance moins j pi n : 1, plus 2 fois e puissance moins j pi, plus e puissance moins deux j pi. Le résultat est zéro.

Pour k égale 3, l'exponentielle est e puissance moins trois j pi n sur 2 : 1, plus 2 fois e puissance moins j trois pi sur 2, plus e puissance moins trois j pi. Le résultat est deux j.

Finalement, X de k égale 4, moins deux j, zéro, deux j.

Méthode : calculer une TFD à la main pour N égale 4. Pour N égale 4, les exponentielles e puissance moins j deux pi k n sur 4 sont les puissances de moins j, et elles ne prennent que quatre valeurs : 1, moins j, moins 1 et j, qui se répètent. On les range dans un tableau de quatre lignes, une par valeur de k, et quatre colonnes, une par valeur de n. Chaque X de k est la somme de la ligne k multipliée terme à terme par x de zéro, x de 1, x de 2 et x de 3. La ligne k égale zéro ne contient que des 1. La ligne k égale 1 contient 1, moins j, moins 1, j. La ligne k égale 2 alterne 1 et moins 1. La ligne k égale 3 contient 1, j, moins 1, moins j.

Un exemple : le calcul précédent, pas à pas avec le tableau. X de zéro vaut 1 plus 2 plus 1 plus zéro, soit 4. X de 1 vaut 1, plus 2 fois moins j, plus 1 fois moins 1, plus zéro : 1 moins deux j moins 1, soit moins deux j. X de 2 vaut 1, moins 2, plus 1, plus zéro, soit zéro. X de 3 vaut 1, plus 2 fois j, plus 1 fois moins 1, plus zéro : soit deux j.

Trois vérifications. X de zéro égale 4, c'est la somme des échantillons, ce qui est toujours vrai. X de 3 est le conjugué de X de 1, comme attendu pour un signal réel : ce sont les fréquences plus et moins un quart. Enfin, Parseval : la somme des carrés des échantillons vaut 6, et un quart de la somme des modules au carré des X de k, 16 plus 4 plus zéro plus 4, sur 4, vaut aussi 6.

## Transformée de Fourier rapide (FFT)

Définition : la transformée de Fourier rapide, notée TFR ou FFT. C'est simplement un algorithme qui permet de réduire le nombre d'opérations, en particulier le nombre de multiplications, pour calculer la TFD. Ce temps de calcul est en effet primordial pour réaliser des systèmes numériques en temps réel. Il existe différents algorithmes de TFR ; le plus connu est l'algorithme de Cooley-Tukey.

Remarque : pourquoi c'est important. Le calcul direct de la TFD demande environ N au carré multiplications complexes. L'algorithme de Cooley-Tukey, pour N puissance de deux, en demande environ N sur deux fois logarithme en base deux de N. Pour N égale 1024, cela fait un peu plus d'un million de multiplications contre 5 120, soit environ 200 fois moins. Le résultat est exactement le même que celui de la TFD : seule la façon de le calculer change.

## Exercices d'application

Exercice 1, de niveau facile : échantillons et périodicité. Un convertisseur échantillonne à 8 kilohertz. Première question : quelle durée représentent 4000 échantillons ? Deuxième question : donner la période N, en échantillons, d'un cosinus de fréquence f zéro échantillonné, pour f zéro égale 1 kilohertz, 3 kilohertz, puis 1,5 kilohertz.

Mettez sur pause pour chercher.

Méthode : pour la durée, on divise le nombre d'échantillons par F e. Pour la période, on simplifie la fraction f zéro sur F e : le dénominateur est N. Correction. La durée vaut 4000 sur 8000, soit 0,5 seconde. Pour 1 kilohertz, le rapport vaut un huitième : N égale 8, avec k égale 1, soit huit échantillons par période. Pour 3 kilohertz, le rapport vaut trois huitièmes : N égale 8, avec k égale 3 ; le motif de 8 échantillons couvre 3 périodes du cosinus. Pour 1,5 kilohertz, le rapport vaut 1,5 sur 8, soit 3 sur 16 : N égale 16, avec k égale 3.

Exercice 2, de niveau moyen : TFD d'un cosinus échantillonné. Soit le signal 1, zéro, moins 1, zéro, avec N égale 4. Première question : calculer X de k avec le tableau de la méthode. Deuxième question : vérifier le théorème de Parseval. Troisième question : sachant que x de n égale cosinus de pi n sur 2, interpréter les indices non nuls.

Mettez sur pause pour chercher.

Méthode : comme x de 1 et x de 3 sont nuls, seules les colonnes n égale zéro et n égale 2 du tableau comptent ; chaque X de k vaut donc le premier terme de la ligne moins le troisième. Correction. X de zéro vaut 1 moins 1, soit zéro. X de 1 vaut 1 moins moins 1, soit 2. X de 2 vaut 1 moins 1, soit zéro. X de 3 vaut 2. Donc X de k égale zéro, 2, zéro, 2. Pour Parseval, la somme des carrés des échantillons vaut 2, et un quart de zéro plus 4 plus zéro plus 4 vaut aussi 2. Enfin, cosinus de pi n sur 2 s'écrit cosinus de deux pi fois un quart fois n : sa fréquence normalisée vaut un quart. On trouve des raies en k égale 1, fréquence un quart, et en k égale 3, fréquence trois quarts, c'est-à-dire moins un quart. Ce sont les deux moitiés du cosinus, comme pour le spectre bilatéral d'une série de Fourier. Et X de zéro est nul car la valeur moyenne est nulle.

Exercice 3, de niveau difficile : TFD, module et phase. Soit le signal 1, 1, zéro, zéro. Première question : calculer les X de k, puis leurs modules et leurs phases. Deuxième question : vérifier Parseval. Troisième question : retrouver x de zéro par la TFD inverse.

Mettez sur pause pour chercher.

Méthode : seules les colonnes n égale zéro et n égale 1 du tableau comptent ; chaque X de k est la somme des deux premiers termes de sa ligne. Correction. X de zéro vaut 2 : module 2, phase zéro. X de 1 vaut 1 moins j : module racine de deux, phase moins pi sur 4. X de 2 vaut 1 moins 1, soit zéro. X de 3 vaut 1 plus j : module racine de deux, phase plus pi sur 4 ; c'est le conjugué de X de 1. Pour Parseval, la somme des carrés des échantillons vaut 2, et un quart de 4 plus 2 plus zéro plus 2 vaut aussi 2. Enfin, pour n égale zéro, toutes les exponentielles de la TFD inverse valent 1 : x de zéro est le quart de la somme des X de k. Les parties imaginaires de X de 1 et X de 3 s'annulent, il reste un quart de 4, soit 1.

## Fiche récapitulative

Voici les formules à retenir sur les signaux discrets et la TFD.

La longueur d'un signal défini de D à M : l égale M moins D plus un.

La décomposition en impulsions : x de n est la somme, sur tous les k, de x k fois delta de n moins k. Et l'échelon est la somme, pour m de zéro à l'infini, de delta de n moins m.

La durée et le nombre d'échantillons : t égale N T e, c'est-à-dire N sur F e ; et N égale t fois F e.

La période d'un cosinus échantillonné : N égale k fois F e sur f zéro, avec k et N entiers, N étant le plus petit entier qui convient.

L'énergie : la somme, sur tous les n, des modules au carré de x de n. La puissance moyenne : un sur N fois la somme, pour n de zéro à N moins 1, des modules au carré de x de n.

La TFTD, de période 1 : X de f est la somme, sur tous les n, de x de n fois e puissance moins j deux pi f n. Son inverse : x de n est l'intégrale de moins un demi à un demi de X de f fois e puissance j deux pi n f, d f.

La TFD : X de k est la somme, pour n de zéro à N moins 1, de x de n fois e puissance moins j deux pi n k sur N, pour k de zéro à N moins 1.

Et Parseval pour la TFD : la somme des modules au carré des x de n égale un sur N fois la somme des modules au carré des X de k.
