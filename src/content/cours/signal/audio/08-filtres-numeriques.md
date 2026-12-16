---
source: 8298f20bede3eb26b1aa3fffd86e02bdf3dd6401
---

## Filtres numériques

Définition : un filtre numérique est un système linéaire à temps discret, défini par une équation aux différences à coefficients constants.

Il existe deux familles de filtres numériques : les filtres à réponse impulsionnelle finie, notés R I F, et les filtres à réponse impulsionnelle infinie, notés R I I.

Pour un filtre de réponse impulsionnelle h de n, d'entrée x de n et de sortie y de n, on a Y de z égale X de z fois H de z. La fonction de transfert du système discret est donc H de z égale Y de z sur X de z. Et H de z est la transformée en Z de h de n.

Remarque, pour l'intuition : un filtre est un tamis à fréquences. Il laisse passer certaines fréquences et en atténue d'autres. Un passe-bas garde les variations lentes et efface les variations rapides : il lisse le signal, par exemple pour supprimer un bruit aigu ou adoucir une mesure. Un passe-haut fait l'inverse : il supprime la partie lente, par exemple la valeur moyenne, et garde les variations rapides.

Un exemple : la moyenne de deux échantillons lisse le signal. Le filtre y de n égale un demi de x de n plus x de n moins 1 remplace chaque échantillon par sa moyenne avec le précédent. Avec une entrée constante, faite de 1 répétés, la sortie vaut 0,5, puis 1, 1, 1 : après le premier échantillon, le signal passe intact. Avec une entrée qui alterne le plus vite possible, 1, moins 1, 1, moins 1, c'est-à-dire à la fréquence f e sur deux, la sortie vaut 0,5, puis zéro, zéro, zéro : chaque moyenne de 1 et moins 1 vaut zéro, le signal disparaît. Les basses fréquences passent, les hautes sont supprimées : c'est un passe-bas, étudié dans l'exercice 1.

## Réponse fréquentielle

Définition : la réponse fréquentielle. On obtient la réponse fréquentielle H de f à partir de H de z en remplaçant z par e puissance j grand oméga. Ici, grand oméga vaut deux pi f T e, c'est-à-dire deux pi f sur f e, en radians, où f e, égale un sur T e, est la fréquence d'échantillonnage. On écrit la réponse fréquentielle sous la forme d'un module et d'une phase : H de f égale module de H de f, fois exponentielle de j fois l'argument de H de f. Et H de f est aussi la TFTD de h de n.

Le tracé du module et de la phase en fonction de la fréquence constitue la réponse fréquentielle du filtre, en amplitude et en phase.

Propriété : trois caractéristiques de la réponse fréquentielle des filtres numériques. Premièrement, elle est périodique, de période f e. Deuxièmement, l'analyse et le tracé se limitent à la plage de fréquences de zéro à f e sur deux. Troisièmement, le diagramme de Bode ne présente pas de pente particulière, contrairement à celui des systèmes à temps continu.

Méthode pour étudier la réponse fréquentielle d'un filtre. Premièrement, écrire H de z à partir de l'équation aux différences. Deuxièmement, remplacer z par e puissance j grand oméga, avec grand oméga égale deux pi f T e, ou deux pi f si T e vaut un. Troisièmement, pour un filtre R I F à coefficients symétriques, mettre en facteur l'exponentielle du milieu : e puissance moins j grand oméga pour 3 coefficients, e puissance moins j grand oméga sur deux pour 2 coefficients. Il reste alors un cosinus réel, et la phase se lit sur l'exponentielle mise en facteur. Quatrièmement, en déduire le module et la phase de H de f, puis chercher la fréquence de coupure f c en résolvant : module de H de f c égale le maximum du module, divisé par racine de deux.

Astuce : trouver le type du filtre en deux calculs. z égale e puissance j grand oméga vaut 1 en f égale zéro, et moins 1 en f égale f e sur deux, c'est-à-dire pour grand oméga égale pi. Il suffit donc de calculer H de 1, le gain en continu, qui est le gain statique, et H de moins 1, le gain à la plus haute fréquence. Si le module de H de 1 est grand et celui de H de moins 1 petit, c'est un passe-bas. Dans le cas inverse, c'est un passe-haut. Par exemple, pour le filtre R I F étudié plus loin, H de 1 vaut un quart plus un demi plus un quart, soit 1, et H de moins 1 vaut un quart moins un demi plus un quart, soit zéro : c'est un passe-bas.

## Fréquence de coupure

Définition : la fréquence de coupure. C'est la fréquence f c, ou la pulsation grand oméga c, pour laquelle le signal d'entrée subit une atténuation d'amplitude de racine de deux sur deux, soit 0,707, ce qui correspond à moins 3 décibels. Le gain en décibels vaut 20 fois le logarithme du module de H de f. À la fréquence de coupure, le module vaut le maximum du module divisé par racine de deux ; autrement dit, le gain en décibels vaut le gain maximal moins 3 décibels. Enfin, la pulsation de coupure vaut grand oméga c égale deux pi f c T e, donc f c égale grand oméga c sur deux pi T e.

Un exemple : d'où vient le moins 3 décibels ? 20 fois le logarithme de un sur racine de deux vaut moins 20 fois le logarithme de 2 sur deux, environ moins 3,01 décibels. Diviser l'amplitude par racine de deux, c'est diviser la puissance par 2. La fréquence de coupure est donc la fréquence où le filtre ne laisse passer que la moitié de la puissance. Quand on travaille avec T e égale un, la fréquence trouvée est normalisée : c'est une fraction de f e. Pour l'avoir en hertz, on la multiplie par f e. Par exemple, f c égale 0,18 avec f e égale 8 kilohertz donne environ 1,46 kilohertz.

La figure de cette partie montre le gain en décibels d'un filtre passe-bas : la fréquence de coupure est celle où le gain a perdu 3 décibels par rapport à son maximum.

## Filtres RIF

Définition : le filtre à réponse impulsionnelle finie, ou R I F. Sa réponse est uniquement basée sur un nombre fini de valeurs du signal d'entrée. Ce type de système est appelé non récursif. Sa réponse impulsionnelle est donc de durée finie, et cette durée dépend du nombre de coefficients du filtre. La sortie s'écrit : y de n égale la somme, pour k de zéro à M, de b k fois x de n moins k, c'est-à-dire b zéro x de n, plus b 1 x de n moins 1, plus b 2 x de n moins 2, jusqu'à b M x de n moins M.

Rappelons le produit de convolution : y de n est la somme des h k fois x de n moins k. La sortie du filtre est donc le produit de convolution du signal d'entrée par la réponse impulsionnelle, dont les valeurs sont les coefficients : b k égale h k.

La figure de cette partie donne la structure d'un filtre R I F : l'entrée x de n passe dans une chaîne de retards z puissance moins un ; chaque version retardée est pondérée par un coefficient, de b zéro à b N, puis tout est additionné pour former y de n.

À retenir : la fonction de transfert d'un filtre R I F. On part de y de n égale la somme, pour k de zéro à N, de b k x de n moins k. Par transformée en Z, Y de z est la somme des b k X de z z puissance moins k, et on met X de z en facteur. Donc H de z est la somme, pour k de zéro à N, des b k z puissance moins k : b zéro plus b 1 z puissance moins un, jusqu'à b N z puissance moins N. C'est aussi la transformée en Z de h de n : la somme, pour n de zéro à N, de h de n z puissance moins n. Quatre propriétés. Le filtre R I F est toujours stable, car H de z n'admet pas de pôles. Un filtre R I F d'ordre N a besoin de N plus un coefficients. Sa réponse en fréquence s'obtient en posant z égale e puissance j deux pi f T e ; on l'écrit module de H de f fois exponentielle de j phi de f. Et la phase phi de f est linéaire lorsque h de n est symétrique.

## Exemple de filtre RIF

Un exemple : un filtre R I F. Il est défini par la relation entrée-sortie y de n égale un quart de, x de n plus deux x de n moins 1 plus x de n moins 2. Quatre questions. a : déterminer et tracer la réponse impulsionnelle h de n. b : déterminer la fonction de transfert H de z. c : déterminer la réponse en fréquence, avec une période d'échantillonnage T e égale un. d : tracer le module et l'argument de la réponse en fréquence, dire ce qu'on peut affirmer sur la phase, calculer la fréquence de coupure et donner le type du filtre.

Correction. La réponse impulsionnelle vaut un quart de, delta de n plus deux delta de n moins 1 plus delta de n moins 2. Elle est symétrique par rapport à h de 1. La fonction de transfert vaut un quart plus un demi z puissance moins un plus un quart z puissance moins deux. En remplaçant z par e puissance j grand oméga, avec grand oméga égale deux pi f puisque T e vaut un, on obtient H de f égale un quart, plus un demi e puissance moins j deux pi f, plus un quart e puissance moins j quatre pi f. On met en facteur un demi e puissance moins j deux pi f, et on utilise la formule cosinus carré de thêta égale un plus cosinus de deux thêta, sur deux. On obtient H de f égale e puissance moins j deux pi f, fois cosinus carré de pi f. Le module vaut donc cosinus carré de pi f, et l'argument vaut moins deux pi f : la phase est linéaire.

La réponse en fréquence est périodique de période F e égale un : l'information fréquentielle est localisée entre moins F e sur deux et F e sur deux, soit entre moins un demi et un demi. On remarque que la phase est linéaire par rapport à f ; c'est un filtre passe-bas.

Pour la fréquence de coupure, on écrit que le module en f c vaut le maximum divisé par racine de deux : cosinus carré de pi f c égale un sur racine de deux. Donc pi f c égale arc cosinus de racine de 0,707, et f c vaut environ 0,18 hertz.

Un exemple : les calculs détaillés de ce filtre R I F.

Questions a et b, la réponse impulsionnelle et la fonction de transfert. On applique le filtre à une impulsion : h de zéro vaut un quart, h de 1 vaut un demi, h de 2 vaut un quart, puis tout est nul. Il y a 3 coefficients : c'est un filtre d'ordre 2. Les coefficients se lisent de la même façon dans H de z : b zéro égale un quart, b 1 égale un demi, b 2 égale un quart, d'où H de z égale un quart plus un demi z puissance moins un plus un quart z puissance moins deux.

Question c, la factorisation pas à pas. On part de H de f et on met en facteur un demi e puissance moins j deux pi f, le terme du milieu. On divise chaque terme par ce facteur : le premier devient un demi e puissance j deux pi f, le deuxième devient 1, et le troisième devient un demi e puissance moins j deux pi f. La parenthèse vaut donc un plus un demi de, e puissance j deux pi f plus e puissance moins j deux pi f, c'est-à-dire un plus cosinus de deux pi f, d'après la formule d'Euler. Puis un plus cosinus de deux pi f égale deux cosinus carré de pi f, grâce à la formule du cosinus carré avec thêta égale pi f. Finalement, H de f égale un demi e puissance moins j deux pi f fois deux cosinus carré de pi f, soit e puissance moins j deux pi f fois cosinus carré de pi f. Comme cosinus carré de pi f est positif ou nul, c'est le module. L'exponentielle donne la phase, moins deux pi f, qui est une droite : la phase est linéaire.

Question d, la fréquence de coupure, valeur par valeur. Le maximum du module vaut 1, atteint en f égale zéro. On résout cosinus carré de pi f c égale un sur racine de deux, environ 0,707. Donc cosinus de pi f c vaut racine de 0,707, environ 0,841. Puis pi f c vaut arc cosinus de 0,841, environ 0,572 radian. Et f c vaut 0,572 sur pi, environ 0,182. Attention, la calculatrice doit être en radians. Avec T e égale un, c'est une fréquence normalisée : f c vaut environ 0,18 fois f e.

Les deux figures de cette partie montrent, pour ce filtre, d'abord la réponse impulsionnelle : un quart, un demi, un quart, en n égale zéro, 1 et 2, symétrique par rapport à h de 1. Puis le module et la phase de la réponse en fréquence : le module, cosinus carré de pi f, est maximal en f égale zéro et nul en f égale plus ou moins un demi, ce qui en fait un passe-bas ; la phase, moins deux pi f, est linéaire.

Remarque : la synthèse de filtres R I F. Plusieurs méthodes permettent de synthétiser un filtre R I F. La méthode de la fenêtre limite la durée de la réponse impulsionnelle en la multipliant par une fenêtre de dimension finie. On peut aussi optimiser par la méthode des moindres carrés, calculer les coefficients par approximation de Tchebychev, ou utiliser la TFD récursive, entre autres.

## Filtres RII

Définition : le filtre à réponse impulsionnelle infinie, ou R I I. Sa réponse est fondée sur les valeurs du signal d'entrée, mais aussi sur les valeurs antérieures de la sortie. Ce type de système est appelé récursif. Sa réponse impulsionnelle s'annule au bout d'un temps théoriquement infini : c'est pourquoi on parle de réponse impulsionnelle infinie. La sortie s'écrit : y de n égale la somme, pour k de zéro à N, des b k x de n moins k, moins la somme, pour k de 1 à M, des a k y de n moins k.

Sa fonction de transfert H de z est un quotient. Au numérateur, b zéro plus b 1 z puissance moins un plus b 2 z puissance moins deux, jusqu'à b N z puissance moins N. Au dénominateur, tel que le cours l'écrit : un plus a 1 z puissance moins un, plus a 2 z puissance moins un, jusqu'à a M z puissance moins M.

Attention à la stabilité : le filtre R I I n'est pas obligatoirement stable, à cause de la présence de pôles dans H de z.

La figure de cette partie donne la structure d'un filtre R I I : une branche directe sur x de n, avec les coefficients b zéro à b N, et une branche de rétroaction sur y de n, avec les coefficients moins a 1 à moins a M, réunies par un sommateur.

Remarque : le principe de synthèse des filtres R I I. On commence par calculer un filtre analogique, H de j oméga, puis on le transforme en un filtre numérique équivalent, H de z. La transformation doit conserver la stabilité du filtre, c'est-à-dire garder les pôles à l'intérieur du cercle unité. L'analyse du filtrage se limite à la zone utile, de zéro à f e sur deux. Un filtre R I I n'a pas de phase linéaire. On utilise en général un logiciel, Matlab par exemple, pour tracer sa réponse fréquentielle.

## Exemple de filtre RII

Un exemple : un filtre R I I. Il est décrit par l'équation de récurrence y de n égale quatre cinquièmes de y de n moins 1, plus un cinquième de x de n. Il s'agit de déterminer : a, la fonction de transfert en z, et dire s'il s'agit d'un filtre R I I ou R I F, en justifiant ; b, la réponse impulsionnelle ; c, le diagramme des pôles et des zéros, et conclure sur la stabilité ; d, la réponse fréquentielle et le type du filtre.

Correction. Par transformée en Z, Y de z égale quatre cinquièmes Y de z z puissance moins un, plus un cinquième X de z. Donc H de z égale 0,2 sur un moins 0,8 z puissance moins un, c'est-à-dire 0,2 z sur z moins 0,8. Avec la table, où a puissance n fois u de n a pour transformée z sur z moins a, la réponse impulsionnelle vaut h de n égale 0,2 fois 0,8 puissance n fois u de n. Le zéro est en zéro, le pôle en 0,8 ; son module, 0,8, est inférieur à 1, donc le filtre est stable. La réponse fréquentielle vaut 0,2 fois e puissance j deux pi f T e, sur e puissance j deux pi f T e moins 0,8.

Le cours la trace sous Matlab, avec un script d'une dizaine de lignes : on donne le numérateur, un cinquième, et le dénominateur, 1 et moins quatre cinquièmes, la fonction freqz calcule la réponse en fréquence sur 512 points, puis on trace le module et la phase l'un au-dessus de l'autre. Conclusion : c'est un filtre passe-bas, à phase non linéaire.

Un exemple : pourquoi la réponse de ce filtre est infinie. On applique l'équation de récurrence à une impulsion, en partant d'une sortie nulle. h de zéro vaut 0,2. h de 1 vaut 0,8 fois 0,2, soit 0,16. h de 2 vaut 0,8 fois 0,16, soit 0,128. h de 3 vaut 0,8 fois 0,128, soit 0,1024. Chaque sortie est réutilisée pour calculer la suivante : le filtre est récursif. On multiplie par 0,8 à chaque pas, et la réponse diminue sans jamais devenir exactement nulle. On retrouve h de n égale 0,2 fois 0,8 puissance n.

Le type du filtre et sa fréquence de coupure. Pour le type : H de 1 vaut 0,2 sur un moins 0,8, soit 1, et le module de H de moins 1 vaut 0,2 sur 1,8, environ 0,11. C'est un passe-bas. Pour le module : avec z égale e puissance j grand oméga, le module de H vaut 0,2 divisé par le module de e puissance j grand oméga moins 0,8, puisque le module de e puissance j grand oméga vaut 1. Et le carré de ce module au dénominateur vaut 1,64 moins 1,6 cosinus grand oméga. Pour la coupure : le maximum du module vaut 1, on résout donc module de H au carré égale un demi. Cela donne 1,64 moins 1,6 cosinus grand oméga c égale 0,08, d'où cosinus grand oméga c égale 0,975. Grand oméga c vaut environ 0,224 radian, et f c, grand oméga c sur deux pi, vaut environ 0,036, avec T e égale un. Ce filtre coupe beaucoup plus bas que le filtre R I F de l'exemple précédent.

Les figures de cette partie montrent le diagramme des pôles et des zéros de ce filtre, avec le zéro en zéro et le pôle en 0,8, puis le module et la phase de sa réponse fréquentielle, tracés avec Matlab : le module décroît de 1 en f égale zéro jusqu'à environ 0,11 en f égale 0,5, ce qui en fait un passe-bas, et la phase n'est pas linéaire.

## Exercices d'application

Exercice 1, de niveau facile : la moyenne glissante sur deux échantillons. Le filtre est y de n égale un demi de, x de n plus x de n moins 1, avec T e égale un. Première question : donner h de n et H de z ; le filtre est-il R I F ou R I I, est-il stable ? Deuxième question : montrer que H de f égale e puissance moins j pi f fois cosinus de pi f. Troisième question : en déduire le module, la phase et la fréquence de coupure, et le type du filtre.

Mettez sur pause pour chercher.

Méthode : on lit les coefficients pour h et H de z ; puis on remplace z par e puissance j deux pi f et on met en facteur l'exponentielle du milieu, e puissance moins j pi f. Correction. h de zéro et h de 1 valent un demi, puis tout est nul : la réponse est finie, c'est un R I F, donc toujours stable. H de z égale un demi plus un demi z puissance moins un. Ensuite, H de f égale un demi de, un plus e puissance moins j deux pi f. On met e puissance moins j pi f en facteur : il reste e puissance j pi f plus e puissance moins j pi f, qui vaut deux cosinus de pi f. D'où H de f égale e puissance moins j pi f fois cosinus de pi f. Entre zéro et un demi, le cosinus est positif : le module vaut cosinus de pi f, égal à 1 en f égale zéro et à zéro en f égale un demi. C'est un passe-bas. La phase, moins pi f, est linéaire, car h est symétrique. Pour la coupure, cosinus de pi f c égale un sur racine de deux, donc pi f c égale pi sur 4, et f c égale 0,25.

Exercice 2, de niveau moyen : la différence de deux échantillons. Le filtre est y de n égale un demi de, x de n moins x de n moins 1, avec T e égale un. Première question : calculer H de 1 et H de moins 1 ; quel type de filtre attend-on ? Deuxième question : montrer que le module de H de f vaut la valeur absolue de sinus de pi f, et trouver f c.

Mettez sur pause pour chercher.

Méthode : on applique l'astuce des deux calculs, puis la même mise en facteur qu'à l'exercice 1, cette fois avec la formule e puissance j u moins e puissance moins j u égale deux j sinus u. Correction. H de z égale un demi de, un moins z puissance moins un. H de 1 vaut zéro, et H de moins 1 vaut un demi de un plus un, soit 1. Le continu est supprimé, la plus haute fréquence passe intégralement : c'est un passe-haut. Ensuite, la mise en facteur donne H de f égale j fois e puissance moins j pi f fois sinus de pi f. Comme j et l'exponentielle ont un module égal à 1, le module de H de f est la valeur absolue de sinus de pi f. Le maximum vaut 1, en f égale un demi. Sinus de pi f c égale un sur racine de deux donne pi f c égale pi sur 4, soit f c égale 0,25.

La figure qui suit ces deux exercices compare les modules des deux filtres entre zéro et un demi : celui de la moyenne, cosinus de pi f, décroît de 1 à zéro, c'est le passe-bas ; celui de la différence, sinus de pi f, croît de zéro à 1, c'est le passe-haut. Les deux courbes se croisent à 0,707 pour f égale 0,25.

Exercice 3, de niveau moyen : un filtre R I I du premier ordre. Le filtre est y de n égale 0,5 y de n moins 1 plus 0,5 x de n, avec T e égale un. Première question : déterminer H de z, le pôle et la stabilité. Deuxième question : calculer h de zéro, h de 1, h de 2, et donner h de n. Troisième question : calculer H de 1 et le module de H de moins 1 ; quel type de filtre ? Quatrième question : montrer que le module de H au carré vaut 0,25 sur 1,25 moins cosinus grand oméga, et en déduire f c.

Mettez sur pause pour chercher.

Méthode : on transforme l'équation pour obtenir H de z, on compare le pôle à 1, on itère l'équation pour h, on applique l'astuce des deux calculs, puis on calcule le module avec z égale e puissance j grand oméga et on résout module au carré égale un demi. Correction. H de z égale 0,5 sur un moins 0,5 z puissance moins un, soit 0,5 z sur z moins 0,5. Le pôle vaut 0,5, de module inférieur à 1 : le filtre est stable. Comme il y a un terme en y de n moins 1, c'est un R I I. Ensuite, h de zéro vaut 0,5, h de 1 vaut 0,25, h de 2 vaut 0,125 : h de n égale 0,5 puissance n plus un, pour n positif ou nul, d'après la table avec a égale 0,5, multipliée par 0,5. H de 1 vaut 1, et le module de H de moins 1 vaut 0,5 sur 1,5, soit un tiers : c'est un passe-bas. Enfin, le carré du module de e puissance j grand oméga moins 0,5 vaut 1,25 moins cosinus grand oméga, ce qui donne la formule demandée. En résolvant module au carré égale un demi, on trouve cosinus grand oméga c égale 0,75, grand oméga c environ 0,723 radian, et f c environ 0,115.

Exercice 4, de niveau difficile : classer et diagnostiquer. Pour chaque filtre, dire s'il est R I F ou R I I, s'il est stable, et donner son type, passe-bas ou passe-haut, à l'aide de H de 1 et H de moins 1. Premier filtre : y de n égale x de n plus x de n moins 1 plus x de n moins 2. Deuxième filtre : y de n égale 2 y de n moins 1 plus x de n. Troisième filtre : y de n égale moins 0,9 y de n moins 1 plus x de n.

Mettez sur pause pour chercher.

Méthode : la présence d'un terme en y passé signale un R I I ; on cherche alors le pôle et on compare son module à 1 ; puis on évalue H en 1 et en moins 1. Correction. Le premier n'a pas de terme en y : c'est un R I F, donc stable. H de 1 vaut 3 et H de moins 1 vaut 1 : le continu est amplifié trois fois plus que la plus haute fréquence, c'est plutôt un passe-bas. Le deuxième est un R I I de fonction de transfert z sur z moins 2 : son pôle, 2, est hors du disque unité, il est instable. Sa réponse impulsionnelle vaut 1, 2, 4, 8, c'est-à-dire 2 puissance n, et diverge : parler de type de filtre n'a pas de sens. Le troisième est un R I I de fonction de transfert z sur z plus 0,9 : son pôle, moins 0,9, a un module inférieur à 1, il est stable. H de 1 vaut un sur 1,9, environ 0,53, et H de moins 1 vaut 10 : c'est un passe-haut. Un pôle proche de moins 1 renforce les fréquences proches de f e sur deux ; un pôle proche de plus 1, comme 0,8 dans l'exemple du cours, renforce les basses fréquences.

## Fiche récapitulative

Voici les formules à retenir sur les filtres numériques.

La réponse fréquentielle : H de f s'obtient en remplaçant z par e puissance j deux pi f T e dans H de z ; c'est aussi la TFTD de h de n. Et grand oméga égale deux pi f T e.

La fréquence de coupure : le module en f c vaut le maximum du module divisé par racine de deux ; le gain en décibels y vaut le gain maximal moins 3 décibels ; et f c égale grand oméga c sur deux pi T e.

Le filtre R I F, non récursif : y de n est la somme, pour k de zéro à N, de b k x de n moins k ; H de z est la somme des b k z puissance moins k ; et les coefficients sont les valeurs de la réponse impulsionnelle, b k égale h k.

Les propriétés du R I F : il est toujours stable, il a N plus un coefficients, et une réponse impulsionnelle symétrique donne une phase linéaire.

Le filtre R I I, récursif : y de n est la somme des b k x de n moins k, moins la somme, pour k à partir de 1, des a k y de n moins k. Il est stable si et seulement si ses pôles sont dans le disque unité.

L'exemple R I F : y de n égale un quart de, x de n plus deux x de n moins 1 plus x de n moins 2, donne H de f égale e puissance moins j deux pi f fois cosinus carré de pi f, et une fréquence de coupure d'environ 0,18.

L'exemple R I I : y de n égale 0,8 y de n moins 1 plus 0,2 x de n, donne H de z égale 0,2 z sur z moins 0,8, et h de n égale 0,2 fois 0,8 puissance n fois u de n.
