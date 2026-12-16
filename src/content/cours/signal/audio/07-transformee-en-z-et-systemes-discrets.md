---
source: d27ab131634a0b07ae8088d209c519ed678cde88
---

## Transformée en Z

Définition : la transformée en Z. Soit un signal à temps discret x de n. Sa transformée en Z, notée X de z, est la somme, pour n allant de moins l'infini à plus l'infini, de x de n fois z puissance moins n. Trois précisions. z est la variable de la transformée en Z. z est un nombre complexe : il s'écrit r e puissance j oméga, ou encore partie réelle de z plus j fois partie imaginaire de z. Et X de z est une fonction complexe de la variable z.

Définition : la transformée en Z monolatérale. Pour un signal causal, c'est-à-dire nul pour tout n négatif, on définit la transformée en Z monolatérale : la même somme, mais pour n allant seulement de zéro à plus l'infini.

Remarque, pour l'intuition : z puissance moins n est une étiquette de position. La transformée en Z range chaque échantillon x de n derrière une puissance z puissance moins n qui indique sa position : z puissance zéro pour l'échantillon n égale zéro, z puissance moins un pour n égale un, et ainsi de suite. Multiplier par z puissance moins un décale donc toutes les étiquettes d'un cran : c'est un retard d'un échantillon. Cette écriture transforme les décalages en multiplications, et les convolutions en produits, ce qui rend les systèmes discrets beaucoup plus simples à étudier.

Un exemple : la transformée en Z d'un signal de longueur finie. Le signal vaut 2, zéro, moins 1 et 3 pour n allant de zéro à 3, et zéro ailleurs. On remplace chaque échantillon par sa valeur fois z puissance moins n. On obtient X de z égale 2, moins z puissance moins 2, plus 3 z puissance moins 3 ; le terme en z puissance moins un disparaît car son coefficient est nul. Inversement, on relit directement x de n sur les coefficients d'un polynôme en z puissance moins un. La somme est finie : elle converge pour tout z différent de zéro, car en z égale zéro, z puissance moins 2 et z puissance moins 3 n'existent pas.

La transformée en Z a deux applications principales : représenter les systèmes numériques à l'aide d'une fonction de transfert, notée H de z, et concevoir des filtres numériques.

## Région de convergence

Définition : la région de convergence, notée R D C. L'ensemble des valeurs de z pour lesquelles la série de la transformée en Z converge s'appelle la région de convergence, ou le domaine de convergence, de la transformée en Z. Cette région est un anneau du plan complexe, compris entre deux rayons, R X moins et R X plus : le module de z est strictement compris entre R X moins et R X plus.

Le cours distingue quatre cas. Si R X moins vaut zéro et R X plus est compris entre zéro et une valeur D, la région de convergence est l'intérieur d'un disque de rayon D. Si R X moins est compris entre zéro et D 1, et R X plus entre zéro et D 2, c'est l'intérieur d'un anneau. Si R X moins est compris entre zéro et D 1, et R X plus entre zéro et l'infini, c'est l'extérieur d'un disque de rayon D 1. Enfin, si R X moins vaut zéro et R X plus est compris entre zéro et l'infini, la série converge pour tout z.

La figure de cette partie montre que la région de convergence est une couronne du plan complexe, comprise entre le cercle de rayon R X moins et le cercle de rayon R X plus.

Un exemple : la transformée en Z de a puissance n fois u de n. On rappelle d'abord la série géométrique : la somme, pour n de zéro à l'infini, de r puissance n vaut un sur un moins r, à condition que le module de r soit inférieur à un. Le signal x de n égale a puissance n fois u de n vaut a puissance n pour n positif ou nul, et zéro pour n négatif : il est causal, on utilise la transformée monolatérale. X de z est la somme, pour n de zéro à l'infini, de a puissance n fois z puissance moins n, c'est-à-dire la somme des puissances de a z puissance moins un. C'est une série géométrique de raison a z puissance moins un. Donc X de z égale un sur un moins a z puissance moins un, à condition que le module de a z puissance moins un soit inférieur à un. Cette condition s'écrit module de a sur module de z inférieur à un, soit module de z supérieur à module de a : la région de convergence est l'extérieur d'un disque de rayon a. En multipliant en haut et en bas par z, on obtient X de z égale z sur z moins a, pour module de z supérieur à module de a. Le pôle, racine du dénominateur, est z égale a. Le zéro, racine du numérateur, est z égale zéro.

Deux cas particuliers. Avec a égale 0,5, le signal vaut 1, puis 0,5, puis 0,25, et ainsi de suite ; sa transformée est z sur z moins 0,5, avec pour région de convergence module de z supérieur à 0,5. Avec a égale 1, a puissance n fois u de n n'est autre que l'échelon u de n : sa transformée est z sur z moins 1, pour module de z supérieur à 1. On retrouve la ligne de l'échelon dans la table de la partie suivante.

La figure montre la région de convergence de a puissance n fois u de n : l'extérieur du disque de rayon module de a, avec un zéro en zéro et un pôle en a.

## Table de transformées en Z

Voici la table des transformées en Z usuelles, avec leur région de convergence.

L'impulsion delta de n a pour transformée 1, pour tout z. L'impulsion retardée delta de n moins n zéro a pour transformée z puissance moins n zéro, pour tout z sauf zéro si n zéro est positif.

L'échelon u de n a pour transformée un sur un moins z puissance moins un, c'est-à-dire z sur z moins 1, pour module de z supérieur à 1. Le signal u de moins n moins 1 a, d'après la table du cours, la même expression, un sur un moins z puissance moins un, soit z sur z moins 1, mais pour module de z inférieur à 1.

Le signal a puissance n fois u de n a pour transformée un sur un moins a z puissance moins un, soit z sur z moins a, pour module de z supérieur à module de a. Le signal moins a puissance n fois u de moins n moins 1 a la même expression, z sur z moins a, pour module de z inférieur à module de a.

Enfin, deux lignes pour les signaux oscillants amortis, de la forme r puissance n fois un cosinus ou un sinus de oméga zéro n, fois u de n. Les deux transformées ont le même dénominateur : un, moins deux r cosinus oméga zéro fois z puissance moins un, plus r au carré z puissance moins deux. Pour le cosinus, le numérateur est un moins r cosinus oméga zéro fois z puissance moins un. Pour le sinus, le numérateur est r sinus oméga zéro fois z puissance moins un. Dans les deux cas, la région de convergence est module de z supérieur à r.

Attention : même formule, signaux différents. a puissance n fois u de n, et moins a puissance n fois u de moins n moins 1, ont la même expression, z sur z moins a. Seule la région de convergence les distingue : l'extérieur du disque de rayon module de a pour le premier, l'intérieur pour le second. Pour les signaux causaux de ce cours, on prend toujours l'extérieur du disque.

Un exemple : combiner la table et la linéarité. Soit x de n égale 2 fois 0,5 puissance n fois u de n, plus delta de n moins 1. On transforme chaque morceau avec la table, puis on additionne : X de z égale 2 fois z sur z moins 0,5, plus z puissance moins un, pour module de z supérieur à 0,5.

## Propriétés de la TZ

Voici les propriétés de la transformée en Z, du signal vers sa transformée.

Linéarité : a fois x de n plus b fois y de n a pour transformée a fois X de z plus b fois Y de z.

Translation temporelle : x de n moins n zéro a pour transformée X de z fois z puissance moins n zéro.

Changement d'échelle fréquentiel : x de n fois z zéro puissance n a pour transformée X de z sur z zéro.

Inversion temporelle : x de moins n a pour transformée X de z puissance moins un.

Dérivée fréquentielle : n fois x de n a pour transformée moins z fois la dérivée de X de z par rapport à z.

Convolution : la convolution de x et y a pour transformée le produit X de z fois Y de z.

Remarque : le retard unitaire. La translation temporelle se représente par un bloc z puissance moins n zéro : x de n entre dans le bloc, et x de n moins n zéro en sort. Par exemple, avec n zéro égale 1, un bloc z puissance moins un transforme x de n en x de n moins 1.

## Système LTI à temps discret

Définition : un système linéaire invariant à temps discret. Un système de réponse impulsionnelle h de n reçoit l'entrée x de n, et délivre la sortie y de n égale x de n convolué avec h de n. C'est la somme, sur tous les k, de x de k fois h de n moins k. On peut aussi l'écrire dans l'autre sens : la somme, sur tous les k, de h de k fois x de n moins k. h de n est la réponse impulsionnelle.

Remarque, pour l'intuition. La réponse impulsionnelle h de n est la signature du système : c'est ce qu'il produit quand on lui envoie une seule impulsion. Un signal d'entrée est une suite d'impulsions de hauteurs x de zéro, x de un, et ainsi de suite. Chaque échantillon x de k déclenche une copie de h, multipliée par x de k et décalée de k. La sortie est la somme de toutes ces copies : c'est exactement ce qu'écrit la convolution.

La convolution en temps discret a les mêmes propriétés qu'en temps continu. En particulier, convoluer x par une impulsion décalée de m, c'est décaler x de m : on obtient x de n moins m.

On écrit h de n comme une combinaison d'impulsions : h de n est la somme des h k fois delta de n moins k. Par linéarité, y de n est alors la somme des h k fois la convolution de x de n avec delta de n moins k.

À retenir : la sortie d'un système linéaire invariant discret. y de n est la somme, pour k allant de moins l'infini à plus l'infini, de h k fois x de n moins k.

Un exemple : calculer la sortie pour n allant de zéro à 4. La réponse impulsionnelle est h égale 0,1 ; 0,2 ; 0,1, et l'entrée est x égale 1, 1. Avec N égale 3 coefficients, y n égale h zéro x n, plus h 1 x n moins 1, plus h 2 x n moins 2. On calcule chaque sortie en remplaçant par les valeurs, sachant que x vaut zéro en dehors de n égale zéro et n égale 1. y zéro vaut 0,1. y 1 vaut 0,1 plus 0,2, soit 0,3. y 2 vaut 0,2 plus 0,1, soit 0,3. y 3 vaut 0,1. Et y 4 vaut zéro : y n est nul pour n supérieur ou égal à 4. La taille de y vaut la taille de h plus la taille de x moins 1 : 3 plus 2 moins 1, soit 4 échantillons. La figure de cette partie représente cette sortie : 0,1, 0,3, 0,3, 0,1, puis zéro.

Méthode : calculer une convolution courte. Premièrement, écrire y n égale h zéro x n, plus h 1 x n moins 1, plus h 2 x n moins 2, et ainsi de suite, en prenant x m égal à zéro quand m sort du signal. Deuxièmement, calculer y zéro, y 1, et la suite, jusqu'à l'indice taille de h plus taille de x moins 2 ; au-delà, tout est nul. Troisièmement, vérifier avec la transformée en Z : la convolution devient un produit, donc les coefficients de Y de z égale H de z fois X de z doivent redonner les y n.

Un exemple : vérification de l'exemple précédent par la transformée en Z. H de z égale 0,1 plus 0,2 z puissance moins un plus 0,1 z puissance moins deux, et X de z égale 1 plus z puissance moins un. On développe le produit en distribuant, et on regroupe les termes de même puissance. On obtient Y de z égale 0,1, plus 0,3 z puissance moins un, plus 0,3 z puissance moins deux, plus 0,1 z puissance moins trois. On lit les coefficients : 0,1 ; 0,3 ; 0,3 ; 0,1. C'est bien le résultat obtenu échantillon par échantillon.

## Fonction de transfert

Définition : la fonction de transfert du système discret. Comme y de n est la convolution de x de n et h de n, la transformée en Z donne Y de z égale X de z fois H de z. La fonction de transfert est donc H de z égale Y de z sur X de z. Le cours écrit ensuite H de z égale transformée en Z de x de n.

Le système linéaire à temps discret est modélisé par une équation aux différences à coefficients constants. La sortie y de n est égale à une combinaison des entrées présente et passées, b zéro x de n, plus b 1 x de n moins 1, jusqu'à b M x de n moins M, moins une combinaison des sorties passées, a 1 y de n moins 1, jusqu'à a N y de n moins N. Sous forme condensée : y de n plus la somme, pour k de 1 à N, de a k y de n moins k, égale la somme, pour k de zéro à M, de b k x de n moins k. N est l'ordre du système.

La figure de cette partie donne le schéma fonctionnel de ce système : l'entrée x de n passe dans une chaîne de retards, chaque version retardée est pondérée par un coefficient b ; la sortie y de n passe elle aussi dans une chaîne de retards, pondérée par les coefficients moins a ; et tout est additionné pour former y de n.

On applique la transformée en Z, en utilisant le fait qu'un retard de n zéro multiplie la transformée par z puissance moins n zéro. On obtient : Y de z, plus la somme des a k z puissance moins k Y de z, égale la somme des b k z puissance moins k X de z. On factorise Y de z à gauche et X de z à droite. Le cours écrit alors Y de z fois, un plus la somme pour k de zéro à N des a k z puissance moins k, égale X de z fois la somme pour k de zéro à M des b k z puissance moins k.

À retenir : la fonction de transfert. H de z égale Y de z sur X de z. Au numérateur, la somme pour k de zéro à M des b k z puissance moins k, c'est-à-dire b zéro plus b 1 z puissance moins un, jusqu'à b M z puissance moins M. Au dénominateur, un plus la somme pour k de 1 à N des a k z puissance moins k, c'est-à-dire un plus a 1 z puissance moins un, jusqu'à a N z puissance moins N.

Méthode : passer de l'équation aux différences à H de z. Premièrement, mettre tous les termes en y à gauche et tous les termes en x à droite. Deuxièmement, remplacer chaque x de n moins k par z puissance moins k fois X de z, et chaque y de n moins k par z puissance moins k fois Y de z. Troisièmement, factoriser Y de z à gauche et X de z à droite, puis faire le quotient Y de z sur X de z. Quatrièmement, pour trouver les pôles et les zéros, multiplier le numérateur et le dénominateur par la plus grande puissance de z, afin de n'avoir que des puissances positives.

## Pôles, zéros et gain statique

On peut factoriser la fonction de transfert : H de z égale une constante A, fois le produit des facteurs z moins z j, pour j de 1 à M, divisé par le produit des facteurs z moins p i, pour i de 1 à N.

Définition : pôles, zéros et gain statique. Les zéros sont les racines du numérateur de H de z : z égale z j, pour j de 1 à M. Les pôles sont les racines du dénominateur de H de z : z égale p i, pour i de 1 à N. Le gain statique est la valeur de H de z lorsque z vaut 1 : K est la limite de H de z quand z tend vers 1.

Un exemple : un système du premier ordre. L'équation est y de n moins 0,8 y de n moins 1 égale 0,2 x de n. Par transformée en Z : Y de z moins 0,8 Y de z fois z puissance moins un égale 0,2 X de z. Donc H de z égale 0,2 sur un moins 0,8 z puissance moins un ; en multipliant en haut et en bas par z, H de z égale 0,2 z sur z moins 0,8. Le zéro est z égale zéro, le pôle est z égale 0,8. Et le gain statique vaut 0,2 sur un moins 0,8, soit 1. La figure de cette partie place ce zéro et ce pôle dans le plan complexe : le zéro en zéro, le pôle en 0,8.

Un exemple : un système du second ordre. L'équation est y de n moins 0,5 y de n moins 1 plus 0,06 y de n moins 2 égale x de n plus x de n moins 1. Il s'agit de déterminer H de z, les pôles, les zéros et le gain statique. On applique la méthode. Après transformée en Z et factorisation, H de z égale un plus z puissance moins un, sur un moins 0,5 z puissance moins un plus 0,06 z puissance moins deux. On multiplie en haut et en bas par z au carré : H de z égale z fois z plus 1, sur z au carré moins 0,5 z plus 0,06. Les zéros, où le numérateur s'annule, sont z égale zéro et z égale moins 1. Pour les pôles, on résout l'équation du second degré du dénominateur : le discriminant vaut 0,25 moins 0,24, soit 0,01, sa racine vaut 0,1, et les pôles valent 0,5 plus ou moins 0,1, le tout sur 2, soit 0,3 et 0,2. Le gain statique vaut H de 1 : 2 sur 0,56, environ 3,57. Un signal constant en entrée ressort multiplié par environ 3,57.

## Stabilité

À retenir : la stabilité d'un système à temps discret. Le système est stable si tous ses pôles sont à l'intérieur du disque unité, c'est-à-dire si leur module est strictement inférieur à 1.

Un exemple. La réponse impulsionnelle h de n égale 0,8 puissance n fois u de n donne H de z égale z sur z moins 0,8. Le pôle vaut 0,8, son module est inférieur à 1 : il est à l'intérieur du disque unité, le système est stable.

Remarque : pourquoi un module inférieur à 1 ? Un pôle p correspond, dans la réponse impulsionnelle, à un terme en p puissance n, comme 0,8 puissance n dans l'exemple. Si le module de p est inférieur à 1, p puissance n diminue à chaque pas, et la réponse s'éteint. S'il est supérieur à 1, p puissance n grandit sans limite, et la sortie explose. S'il vaut exactement 1, la réponse ne s'éteint jamais.

Un exemple : un système instable. L'équation est y de n égale 1,5 y de n moins 1 plus x de n. Sa fonction de transfert est z sur z moins 1,5, avec un pôle en 1,5, hors du disque unité. On calcule la réponse impulsionnelle à la main, en envoyant une impulsion et en partant d'une sortie nulle : chaque échantillon vaut 1,5 fois le précédent. On obtient 1, puis 1,5, puis 2,25, puis environ 3,4, puis environ 5. Une seule impulsion en entrée donne une sortie qui grandit indéfiniment : h de n égale 1,5 puissance n, le système est instable.

La figure de cette partie montre le disque unité, de rayon 1, avec le pôle 0,8 à l'intérieur : le système est stable.

Une animation permet enfin de déplacer le pôle d'un système du premier ordre dans le plan des z, et de voir la réponse impulsionnelle correspondante : tant que le module du pôle reste inférieur à 1, la réponse tend vers zéro et le système est stable ; dès qu'il atteint ou dépasse 1, elle ne tend plus vers zéro et le système n'est pas stable.

## Exercices d'application

Exercice 1, de niveau facile : calculer des transformées en Z. Donner la transformée en Z, et la région de convergence, de trois signaux. Premier signal : 3, moins 1, zéro, 2, pour n de zéro à 3, et nul ailleurs. Deuxième signal : 4 fois delta de n moins 2. Troisième signal : 0,9 puissance n fois u de n.

Mettez sur pause pour chercher.

Méthode : pour un signal fini, on écrit chaque valeur fois z puissance moins n ; pour les autres, on utilise la table et la linéarité. Correction. Le premier donne 3 moins z puissance moins un plus 2 z puissance moins trois ; le terme en z puissance moins deux disparaît. Il converge pour z différent de zéro. Le deuxième donne 4 z puissance moins deux, pour z différent de zéro : la table donne z puissance moins n zéro pour une impulsion retardée, et la linéarité multiplie par 4. Le troisième donne z sur z moins 0,9, pour module de z supérieur à 0,9, d'après la table avec a égale 0,9.

Exercice 2, de niveau moyen : convolution à la main. Un système a pour réponse impulsionnelle h égale 1, moins 1. L'entrée est x égale 1, 2, 3. Première question : quelle est la taille de la sortie ? Deuxième question : calculer les y n. Troisième question : vérifier avec le produit H de z fois X de z.

Mettez sur pause pour chercher.

Méthode : la taille vient de la formule taille de h plus taille de x moins 1 ; puis on écrit y n égale h zéro x n plus h 1 x n moins 1. Correction. La sortie a 2 plus 3 moins 1, soit 4 échantillons, de y zéro à y 3. Ici y n égale x n moins x n moins 1 : le système calcule la différence entre deux échantillons successifs. y zéro vaut 1 moins zéro, soit 1. y 1 vaut 2 moins 1, soit 1. y 2 vaut 3 moins 2, soit 1. y 3 vaut zéro moins 3, soit moins 3. Pour vérifier, on développe un moins z puissance moins un, fois un plus deux z puissance moins un plus trois z puissance moins deux : on obtient un plus z puissance moins un plus z puissance moins deux moins trois z puissance moins trois. On lit bien 1, 1, 1, moins 3.

Exercice 3, de niveau moyen : étude complète d'un système. L'équation est y de n égale 0,5 y de n moins 1, plus x de n, moins x de n moins 1. Première question : déterminer H de z, ses pôles et ses zéros. Deuxième question : le système est-il stable, que vaut le gain statique, et comment l'interpréter ? Troisième question : calculer h de zéro à h de 3 en appliquant l'équation à une impulsion.

Mettez sur pause pour chercher.

Méthode : on applique la méthode en quatre étapes pour H de z, on compare le module du pôle à 1, on évalue H en 1, puis on itère l'équation. Correction. En passant les y à gauche et en transformant, H de z égale un moins z puissance moins un, sur un moins 0,5 z puissance moins un, c'est-à-dire z moins 1 sur z moins 0,5. Le zéro est z égale 1, le pôle est z égale 0,5. Le module du pôle, 0,5, est inférieur à 1 : le système est stable. Le gain statique vaut zéro sur 0,5, soit zéro : un signal constant est complètement supprimé, ce qui est logique puisque le zéro est justement en z égale 1. Enfin, en envoyant une impulsion : h de zéro vaut 1, h de 1 vaut moins 0,5, h de 2 vaut moins 0,25, h de 3 vaut moins 0,125. La réponse diminue de moitié à chaque pas : c'est l'effet du pôle 0,5.

Exercice 4, de niveau difficile : pôles complexes. L'équation est y de n égale y de n moins 1, moins 0,5 y de n moins 2, plus x de n. Première question : montrer que H de z égale z au carré sur z au carré moins z plus 0,5. Deuxième question : calculer les pôles et conclure sur la stabilité.

Mettez sur pause pour chercher.

Méthode : on transforme, on factorise Y de z, puis on multiplie en haut et en bas par z au carré ; pour les pôles, on résout l'équation du second degré, et on compare le module des racines à 1. Correction. On obtient H de z égale un sur un moins z puissance moins un plus 0,5 z puissance moins deux, puis la forme demandée en multipliant par z au carré. Le discriminant de z au carré moins z plus 0,5 vaut 1 moins 2, soit moins 1 : il est négatif, donc les deux pôles sont complexes conjugués, 0,5 plus ou moins 0,5 j. Leur module vaut racine de 0,5, environ 0,707, inférieur à 1. Les deux pôles sont dans le disque unité : le système est stable. Pour des pôles complexes, c'est bien le module qu'on compare à 1.

## Fiche récapitulative

Voici les formules à retenir sur la transformée en Z et les systèmes discrets.

La transformée en Z : X de z est la somme, sur tous les n, de x de n fois z puissance moins n ; pour un signal causal, la somme commence à n égale zéro.

La région de convergence : le module de z est compris entre R X moins et R X plus.

Les transformées usuelles : l'impulsion donne 1 ; l'impulsion retardée de n zéro donne z puissance moins n zéro ; a puissance n fois u de n donne z sur z moins a, pour module de z supérieur à module de a.

Le retard et la convolution : un retard de n zéro multiplie la transformée par z puissance moins n zéro ; une convolution devient un produit.

La sortie d'un système linéaire invariant : y de n est la somme des h k fois x de n moins k. Et la taille de y vaut la taille de h plus la taille de x moins 1.

La fonction de transfert : H de z égale Y de z sur X de z, avec au numérateur b zéro plus b 1 z puissance moins un, jusqu'à b M z puissance moins M, et au dénominateur un plus a 1 z puissance moins un, jusqu'à a N z puissance moins N.

Le gain statique : K est la limite de H de z quand z tend vers 1.

Et la stabilité : le système est stable si et seulement si tous ses pôles ont un module inférieur à 1.
