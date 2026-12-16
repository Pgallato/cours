---
source: b6b9c2e5871602d393c30e2d2bb2ce78a2a9828b
---

## Plan du cours

Ce cours, référencé F A, SYS 3045, compte 21 heures de cours et de T D, et 15 heures de T D A O et de T P. Il se découpe en deux grandes parties.

La première partie porte sur le temps continu. Elle comprend quatre chapitres : l'introduction aux signaux, l'analyse corrélative des signaux, l'analyse fréquentielle des signaux en temps continu, puis les systèmes linéaires et les filtres en temps continu.

La seconde partie porte sur le temps discret. Elle comprend aussi quatre chapitres : la numérisation des signaux, l'analyse fréquentielle des signaux en temps discret, les systèmes linéaires en temps discret, et enfin les filtres numériques.

L'évaluation repose sur les notes de T D A O et de T P, sur des Q C M, et sur un examen final.

## Signal et bruit

Définition : le signal. Un signal est la manifestation physique d'une grandeur mesurable, d'une information à transmettre.

Un exemple : l'onde acoustique. Une onde acoustique est captée par un microphone, qui joue le rôle de capteur. Le microphone délivre un signal électrique. La figure de cette partie montre ce passage : l'onde sonore arrive sur le microphone, qui fournit une tension qui varie dans le temps.

Définition : le bruit. Tout phénomène perturbateur qui peut gêner la perception ou l'interprétation d'un signal est appelé le bruit. La figure suivante compare une sinusoïde propre et la même sinusoïde noyée dans du bruit.

Définition : le rapport signal sur bruit, abrégé R S B, ou S N R en anglais. Il mesure la quantité de bruit contenue dans le signal. Il s'exprime par le rapport de deux puissances : la puissance du signal, P s, et la puissance du bruit, P B. On le donne souvent en décibels : le R S B en décibels vaut dix fois le logarithme de P s sur P B.

Trois cas sont possibles. Si le R S B est positif, la puissance du signal est plus grande que celle du bruit. S'il est négatif, la puissance du signal est plus petite que celle du bruit. Et s'il est nul, les deux puissances sont égales.

Un exemple : le calcul d'un R S B. Un signal de puissance 100 milliwatts est perturbé par un bruit de puissance 1 milliwatt. Le rapport des puissances vaut 100, et dix fois le logarithme de 100 donne 20 décibels. Retenez aussi ceci : doubler la puissance du signal ajoute environ 3 décibels, car dix fois le logarithme de deux vaut à peu près trois ; et multiplier la puissance par dix ajoute 10 décibels.

Attention : puissances ou amplitudes ? La formule en dix log s'applique à des puissances. Si l'on dispose des amplitudes, par exemple des tensions efficaces, il faut se souvenir que la puissance est proportionnelle au carré de l'amplitude. On écrit alors : le R S B en décibels vaut vingt fois le logarithme du rapport des amplitudes, A s sur A B.

## Traitement du signal

Le traitement du signal recouvre trois activités. D'abord, l'analyse des caractéristiques du signal, qui peut être temporelle ou fréquentielle. Ensuite, la modification du signal, c'est-à-dire l'élimination du bruit et des dégradations : c'est le filtrage. Enfin, la mise en forme du signal, par exemple la numérisation ou la modulation.

Le traitement du signal s'applique dans de nombreux domaines. En acoustique, avec les signaux musicaux ou les signaux de parole. En biomédical, avec les signaux d'encéphalographie ou l'électrocardiogramme. En mécanique, avec les signaux vibratoires ou l'émission acoustique. Et aussi dans les télécommunications, entre autres.

## Classification des signaux

On classe les signaux selon quatre critères. Premier critère, leur dimension : un signal peut être monodimensionnel ou bidimensionnel. Deuxième critère, leur évolution : déterministe ou aléatoire. Troisième critère, leur morphologie : continu ou discret. Quatrième critère, leur énergie, finie ou infinie, et leur puissance, finie ou nulle.

### Selon la dimension

Définition : un signal monodimensionnel, noté 1 D, est une fonction d'une seule variable indépendante. Par exemple, la mesure de la tension électrique, en volts, aux bornes d'une source de courant alternatif.

Définition : un signal bidimensionnel, noté 2 D, est une fonction de deux variables, f de V 1 et V 2. Par exemple, une image, X de n 1 et n 2.

Définition : un signal multidimensionnel est une fonction de plusieurs variables. Par exemple, une vidéo, qui est un signal à trois dimensions : X de n 1, n 2 et t.

## Signaux déterministes et aléatoires

Définition : les signaux déterministes. L'évolution d'un signal déterministe est parfaitement prévisible, et peut être décrite par un modèle mathématique.

On distingue plusieurs familles de signaux déterministes. Première famille, les signaux périodiques : ils se répètent à l'identique à des intervalles de temps réguliers, et cet intervalle s'appelle la période du signal. On écrit x de t égale x de t plus T.

Deuxième famille, les signaux non périodiques, qu'on appelle aussi apériodiques. Parmi eux, il y a d'abord les signaux transitoires : ce sont les parties du signal qui correspondent à une évolution rapide, suivie d'une décroissance. Ils se manifestent lors d'un changement d'état d'un système, et leur existence est limitée dans le temps. Il y a ensuite les signaux pseudo-périodiques : ce sont des sommes de sinusoïdes de périodes différentes.

Définition : les signaux aléatoires, qu'on dit aussi probabilistes. Le comportement temporel d'un signal aléatoire est imprévisible. On se contente alors d'observations statistiques : la moyenne, l'écart type, l'histogramme. Exemples : le bruit, ou le signal de parole.

Un signal aléatoire peut être stationnaire : ses caractéristiques statistiques ne varient pas avec le temps. Il peut aussi être non stationnaire : ses caractéristiques statistiques varient avec le temps, soit parce que sa moyenne varie, soit parce que sa variance varie. La figure de cette partie montre ces trois situations : un signal stationnaire, un signal dont la moyenne dérive, et un signal dont la variance change.

## Signaux réels et complexes

Définition : un signal x de t est réel si toutes ses valeurs sont réelles. Par exemple, x de t égale A sinus de deux pi t.

Définition : un signal est complexe si ses valeurs sont complexes. On peut l'écrire comme sa partie réelle plus j fois sa partie imaginaire. On peut aussi l'écrire sous forme exponentielle : le module de x de t, multiplié par exponentielle de j phi de t, ce qui fait le module fois cosinus de phi de t plus j sinus de phi de t.

Le module de x de t est la racine carrée de la somme des carrés de la partie réelle et de la partie imaginaire. Et l'argument, phi de t, est l'arc tangente du rapport de la partie imaginaire sur la partie réelle.

Un exemple : l'exponentielle complexe. On prend x de t égale A e puissance j trois pi t. Elle vaut A cosinus de trois pi t, plus j A sinus de trois pi t. Sa partie réelle est donc A cosinus de trois pi t, et sa partie imaginaire A sinus de trois pi t. Son module est la racine de A carré cosinus carré plus A carré sinus carré : comme cosinus carré plus sinus carré égale un, le module vaut A. Et son argument, phi de t, vaut trois pi t.

Remarque, pour l'intuition. Un nombre complexe est un point du plan. Son module est sa distance à l'origine, et son argument phi est l'angle qu'il fait avec l'axe réel. Pour l'exponentielle complexe A e puissance j trois pi t, le point décrit un cercle de rayon A, à la vitesse angulaire de trois pi radians par seconde. Sa projection sur l'axe réel donne A cosinus de trois pi t, et sa projection sur l'axe imaginaire donne A sinus de trois pi t. C'est ce que montre la figure de cette partie : le point dans le plan complexe, sa distance à l'origine, son angle, ses deux projections, et le cercle qu'il parcourt quand le temps avance.

## Signaux pairs, impairs, causaux

Définition : un signal x de t est pair si x de moins t égale x de t. Pour un signal discret, on écrit x de moins n égale x de n. Sa courbe est symétrique par rapport à l'axe des ordonnées.

Définition : un signal x de t est impair si x de moins t égale moins x de t. Pour un signal discret, x de moins n égale moins x de n. Sa courbe est symétrique par rapport à l'origine.

Un exemple de signal pair : x de t égale moins t entre moins un et zéro, et t entre zéro et un. C'est la valeur absolue de t sur l'intervalle de moins un à un, une courbe en forme de V. Un exemple de signal impair : x de t égale t, pour t entre moins un et un. La figure de cette partie montre ces deux courbes, l'une symétrique par rapport à l'axe vertical, l'autre par rapport à l'origine.

Attention : un signal peut n'être ni pair, ni impair. Être pair ou impair n'est pas une alternative : la plupart des signaux ne sont ni l'un ni l'autre. Par exemple, l'échelon u de t n'est pas pair, car u de moins un vaut zéro alors que u de un vaut un. Et il n'est pas impair non plus, car u de moins un vaut zéro, et non pas moins un.

Définition : un signal x de t est dit causal s'il est nul pour t strictement négatif. La figure qui suit montre un signal quelconque, défini pour tous les instants, et sa partie causale, qui est nulle avant l'instant zéro.

## Signaux continus et discrets

Définition : un signal à temps continu. La variable indépendante, le temps, prend ses valeurs dans un ensemble continu : on note x de t, avec t réel.

Définition : un signal à temps discret. La variable indépendante prend ses valeurs sur une grille de points, c'est-à-dire un ensemble discret : on note x de n, avec n entier relatif.

La figure de cette partie croise deux critères : le temps peut être continu ou discret, et l'amplitude aussi. Temps et amplitude continus, c'est un signal analogique. Temps discret et amplitude continue, c'est un signal à temps discret. Temps continu et amplitude discrète, c'est un signal quantifié. Et temps et amplitude discrets, c'est un signal numérique.

## Énergie et puissance

Définition : l'énergie totale. L'énergie totale d'un signal x de t, lorsqu'elle existe, est l'intégrale de moins l'infini à plus l'infini du module de x de t au carré, d t. Pour un signal à temps discret, c'est la somme, pour n allant de moins l'infini à plus l'infini, du module de x de n au carré. Lorsque cette énergie est strictement positive et finie, on dit que le signal est à énergie finie.

Définition : la puissance moyenne. Lorsque l'énergie est infinie, c'est-à-dire quand l'intégrale ne converge pas, on calcule l'énergie par unité de temps : c'est la puissance moyenne du signal. Elle vaut la limite, quand T tend vers l'infini, de un sur T fois l'intégrale de moins T sur deux à T sur deux du module de x de t au carré.

Pour un signal périodique, la puissance moyenne se calcule sur une seule période : un sur T fois l'intégrale, sur une période, de moins T sur deux à T sur deux, du module de x de t au carré. Pour un signal à temps discret, c'est la limite, quand k tend vers l'infini, de un sur deux k plus un, fois la somme des modules au carré des x de n, pour n allant de moins k à k. Lorsque la puissance moyenne est strictement positive et finie, on dit que le signal est à puissance moyenne finie.

Remarque, pour l'intuition. Si x de t est la tension aux bornes d'une résistance de un ohm, alors le carré de x de t est la puissance instantanée, en watts. L'énergie est l'aire sous la courbe de ce carré, en joules, et la puissance moyenne, c'est cette énergie ramenée à une seconde. Un signal qui dure toujours accumule une énergie infinie : on regarde alors l'énergie par unité de temps.

### Classement des signaux

À retenir : énergie finie ou puissance finie. Premier cas, le signal à énergie finie. Un signal transitoire, ou dont le support temporel est borné, possède une énergie totale finie. Et un signal à énergie finie a une puissance moyenne nulle.

Second cas, le signal à puissance moyenne finie. Il possède une énergie infinie, et on l'appelle aussi signal à énergie infinie. Exemples : les signaux périodiques, les signaux issus d'un générateur de fonctions, les signaux permanents non périodiques, les signaux à support temporel non borné, ou encore les signaux permanents aléatoires. Si la puissance moyenne est strictement positive et finie, alors l'énergie totale est infinie.

La figure de cette partie illustre les deux cas. D'un côté, un signal de parole de durée limitée : son énergie est finie et sa puissance nulle. De l'autre, un signal rectangulaire périodique : sa puissance moyenne est finie et son énergie infinie.

Un exemple : l'énergie d'un signal à support borné. Le signal x de t vaut 3 volts quand t est compris entre moins une et une seconde, et il est nul ailleurs. Son énergie est l'intégrale de moins un à un de trois au carré, soit neuf fois deux : 18 volts carrés secondes. L'énergie est finie, le signal est donc à énergie finie, et sa puissance moyenne est nulle, car 18 divisé par T tend vers zéro quand T tend vers l'infini.

Un autre exemple : la puissance d'une sinusoïde. Le signal x de t égale quatre sinus de oméga zéro t est périodique : on calcule sa puissance sur une période T zéro. Son énergie est infinie, mais sa puissance est finie. La puissance moyenne vaut un sur T zéro fois l'intégrale, sur une période, de seize sinus carré de oméga zéro t. On trouve 8 volts carrés.

Le détail du calcul : on remplace sinus carré par un moins cosinus de l'angle double, le tout sur deux. L'intégrale du cosinus de deux oméga zéro t sur la période est nulle, car il y fait deux périodes entières. Il reste seize sur T zéro, fois T zéro sur deux, c'est-à-dire 8. Plus généralement, une sinusoïde d'amplitude A a pour puissance A carré sur deux.

## Translation temporelle

On parle de translation temporelle du signal x de t lorsque le signal est décalé dans le temps, c'est-à-dire déplacé horizontalement sur l'axe des temps, vers la gauche ou vers la droite.

Avec x de t moins t zéro, et t zéro positif, le signal est décalé de t zéro unités vers la droite : il est retardé de t zéro. Avec x de t moins t zéro, et t zéro négatif, le signal est décalé vers la gauche : il est avancé.

La figure de cette partie prend t zéro égale 2. Une porte x de t, placée entre moins 0,5 et 0,5, devient y de t égale x de t moins 2, la même porte placée entre 1,5 et 2,5 : le signal est retardé de 2 secondes.

Attention : le signe est trompeur. Avec x de t moins t zéro, et t zéro positif, le signal va vers la droite : c'est un retard. Pour s'en convaincre, ce qui se passait en t égale zéro se passe maintenant quand l'argument s'annule, c'est-à-dire en t égale t zéro.

Un exemple : lire un décalage. Le signal y de t égale u de t moins 3 est l'échelon retardé de 3 secondes. Ainsi y de 2 vaut zéro, et y de 3 vaut un. Le saut de zéro à un, qui avait lieu en t égale zéro pour u de t, a lieu en t égale 3.

## Signaux élémentaires

### Fonction signe et échelon unité

Définition : la fonction signe, notée s g n de t. Elle vaut un si t est strictement positif, zéro si t est nul, et moins un si t est strictement négatif.

Définition : l'échelon unité, ou fonction de Heaviside, noté u de t. Il vaut un si t est positif ou nul, et zéro si t est strictement négatif. L'échelon translaté, u de t moins t zéro, vaut un si t est supérieur ou égal à t zéro, et zéro si t est strictement inférieur à t zéro.

Les figures de cette partie montrent la fonction signe, qui saute de moins un à un en passant par zéro à l'origine, l'échelon unité, qui saute de zéro à un en t égale zéro, et l'échelon retardé, qui fait ce saut en t égale t zéro.

### Signal porte

Définition : le signal porte, noté rect T de t, ou P de t. Il vaut un sur T quand la valeur absolue de t est inférieure ou égale à T sur deux, et zéro au-delà. Son aire S, l'intégrale de la porte sur tout l'axe, vaut un.

Translation temporelle, avec t zéro positif : la porte P de t moins t zéro vaut un sur T quand t est compris entre t zéro moins T sur deux et t zéro plus T sur deux, et zéro ailleurs. La figure montre la porte de hauteur un sur T centrée en zéro, d'aire un, puis la même porte centrée en t zéro.

### Impulsion de Dirac

Définition : l'impulsion de Dirac, notée delta de t. C'est la limite de la porte P de t quand T tend vers zéro. Elle est nulle pour tout t différent de zéro, et son intégrale sur tout l'axe vaut un. Translation temporelle : delta de t moins t zéro est nulle pour tout t différent de t zéro, et son intégrale sur tout l'axe vaut aussi un. Sur la figure, l'impulsion de Dirac est dessinée par une flèche en t égale zéro, et l'impulsion translatée par une flèche en t égale t zéro.

Remarque, pour l'intuition. Quand T diminue, la porte P de t devient plus étroite et plus haute, puisque sa hauteur vaut un sur T, mais son aire reste égale à un. À la limite, on obtient un Dirac : largeur nulle, hauteur infinie, aire un. C'est pourquoi on le dessine par une flèche, et qu'on indique son poids, c'est-à-dire son aire, et non sa hauteur. La figure qui suit montre trois portes d'aire un : de largeur un et de hauteur un, de largeur un demi et de hauteur deux, de largeur un quart et de hauteur quatre. Plus la porte est étroite, plus elle est haute.

Propriété : la multiplication par une fonction. Soit f de t une fonction. Le produit f de t fois delta de t vaut f de zéro fois delta de t : c'est une impulsion de Dirac de poids f de zéro. De même, f de t fois delta de t moins t zéro vaut f de t zéro fois delta de t moins t zéro : c'est une impulsion de Dirac placée en t zéro, de poids f de t zéro.

Propriété : l'intégrale. L'intégrale sur tout l'axe de f de t fois delta de t vaut f de zéro. En effet, on remplace f de t par f de zéro grâce à la propriété précédente, on sort cette constante de l'intégrale, et il reste l'intégrale du Dirac, qui vaut un. De la même manière, l'intégrale sur tout l'axe de f de t fois delta de t moins t zéro vaut f de t zéro.

Un exemple : application de la propriété. L'intégrale sur tout l'axe de cosinus de t fois delta de t moins pi vaut cosinus de pi, c'est-à-dire moins un. Le Dirac sélectionne la valeur du cosinus à l'instant où il se trouve.

### Peigne de Dirac

Définition : le peigne de Dirac, noté delta indice T de t. C'est une succession périodique d'impulsions de Dirac : la somme, pour K allant de moins l'infini à plus l'infini, des delta de t moins K T. T est la période du peigne. Cette suite est parfois appelée train d'impulsions, ou fonction d'échantillonnage, et ce type de signal sert principalement en échantillonnage. La figure montre ces impulsions régulièrement espacées de la période T.

Remarque : le lien avec l'échantillonnage. D'après la propriété de multiplication du Dirac, multiplier un signal x de t par le peigne donne la somme, pour tous les K, de x de K T fois delta de t moins K T. On obtient donc des impulsions de poids x de K T, placées aux instants K T : c'est le signal échantillonné de période T. Ce sujet est repris au chapitre Signaux discrets et T F D.

### Signal sinusoïdal

Définition : le signal sinusoïdal. Il s'écrit x de t égale A sinus de oméga zéro t plus phi. Dans cette expression, oméga zéro, égal à deux pi f zéro, est la pulsation ; T zéro est la période ; f zéro, égal à un sur T zéro, est la fréquence ; et phi est la phase à l'origine. La figure de cette partie compare une sinusoïde de phase nulle à l'origine, sinus de deux pi t sur T, et une sinusoïde de phase non nulle, décalée de phi.

Définition : la sinusoïde causale. f de t égale sinus de oméga t, multiplié par l'échelon u de t. Elle vaut sinus de oméga t pour t positif ou nul, et zéro pour t strictement négatif. Sur la figure, la courbe est plate avant l'instant zéro, puis oscille avec la période deux pi sur oméga.

### Sinus cardinal

Définition : le sinus cardinal, noté sinc de x, est le rapport sinus de x sur x. Sa limite quand x tend vers zéro vaut un. Pour trouver ses points d'intersection avec l'axe des abscisses, on écrit que sinc de x est nul : cela revient à sinus de x sur x égale zéro, donc sinus de x égale zéro, donc x égale k pi, avec k entier non nul : plus ou moins un, plus ou moins deux, et ainsi de suite. La figure montre cette courbe, qui vaut un en zéro et s'annule à chaque multiple non nul de pi.

Attention : il existe deux définitions du sinus cardinal. Ici, sinc de x vaut sinus de x sur x, et s'annule en x égale k pi. Certains ouvrages utilisent le sinc normalisé, sinus de pi x sur pi x, qui s'annule aux entiers non nuls. Vérifiez la définition avant d'utiliser une table ou un logiciel.

## Exercices d'application

Premier exercice, de niveau facile : énergie ou puissance ? Pour chacun des quatre signaux suivants, calculer l'énergie totale et la puissance moyenne, puis dire s'il est à énergie finie ou à puissance finie. Le signal x 1 vaut 3 pour t entre zéro et deux, et il est nul ailleurs. Le signal x 2 vaut deux cosinus de dix t. Le signal x 3 vaut e puissance moins t, fois u de t. Et le signal x 4 est l'échelon u de t. Mettez sur pause pour chercher.

La méthode : on commence par l'énergie, l'intégrale du carré du signal. Si elle est finie, la puissance moyenne est nulle. Si elle est infinie, on calcule la puissance moyenne, sur une période pour un signal périodique.

Pour x 1, l'énergie est l'intégrale de zéro à deux de neuf : elle vaut 18, donc la puissance est nulle, et le signal est à énergie finie. Pour x 2, signal périodique non nul, l'énergie est infinie, et la puissance vaut l'amplitude au carré sur deux, soit quatre sur deux, donc 2 : il est à puissance finie. Pour x 3, l'énergie est l'intégrale de zéro à l'infini de e puissance moins deux t : elle vaut un demi, donc la puissance est nulle, et le signal est à énergie finie. Pour x 4, l'énergie est l'intégrale de zéro à l'infini de un : elle est infinie. La puissance moyenne vaut la limite de un sur T fois l'intégrale de zéro à T sur deux de un, soit un demi : x 4 est à puissance finie, bien qu'il ne soit pas périodique.

Deuxième exercice, de niveau moyen : intégrales avec des Dirac. Calculer cinq expressions. Un : l'intégrale sur tout l'axe de t carré plus un, fois delta de t moins deux. Deux : l'intégrale de cosinus de deux t fois delta de t. Trois : l'intégrale de sinus de t fois delta de t moins pi sur deux. Quatre : l'intégrale de e puissance j deux t fois delta de t moins pi sur quatre. Cinq : simplifier t plus trois, fois delta de t moins un. Mettez sur pause pour chercher.

La méthode : on applique la propriété d'échantillonnage, l'intégrale de f de t fois delta de t moins t zéro vaut f de t zéro. Il suffit d'évaluer la fonction à l'endroit où se trouve le Dirac. Pour le premier, f de deux vaut quatre plus un, soit 5. Pour le deuxième, f de zéro vaut cosinus de zéro, soit 1. Pour le troisième, sinus de pi sur deux vaut 1. Pour le quatrième, e puissance j pi sur deux vaut j. Et pour le cinquième, t plus trois fois delta de t moins un vaut un plus trois, fois delta de t moins un, soit quatre delta de t moins un : un Dirac en t égale un, de poids quatre.

Troisième exercice, de niveau difficile : parité, causalité, translation. Le signal x de t vaut un pour t entre zéro et deux, et il est nul ailleurs. On pose y de t égale x de t moins un, et z de t égale x de t plus un. Première question : les signaux x, y et z sont-ils pairs, impairs, causaux ? Deuxième question : décrire y et z, leur support, et dire s'il s'agit d'un retard ou d'une avance. Troisième question : calculer l'énergie de chacun des trois signaux. Que remarque-t-on ? Mettez sur pause pour chercher.

La méthode : on dessine chaque signal en appliquant la règle du décalage, puis on teste les définitions en comparant les valeurs en t et en moins t.

Pour la première question. Le signal x est nul pour t négatif, donc il est causal ; il n'est ni pair ni impair, car par exemple x de moins un vaut zéro et x de un vaut un. Le signal y vaut un entre un et trois : il est causal, ni pair ni impair. Le signal z vaut un entre moins un et un, donc z de moins t égale z de t : il est pair, mais il n'est pas causal, puisqu'il n'est pas nul entre moins un et zéro.

Pour la deuxième question, y est x retardé d'une seconde, avec un support de un à trois ; z est x avancé d'une seconde, avec un support de moins un à un.

Pour la troisième question, dans les trois cas, l'énergie vaut 2, la durée du support. Une translation ne change pas l'énergie. Ce sont des signaux à énergie finie, de puissance moyenne nulle.

## Fiche récapitulative

Voici les formules à retenir de ce chapitre.

Le rapport signal sur bruit, en décibels, vaut dix fois le logarithme de la puissance du signal sur la puissance du bruit.

L'énergie totale est l'intégrale sur tout l'axe du module de x de t au carré, ou, en temps discret, la somme sur tous les n du module de x de n au carré.

La puissance moyenne est la limite, quand T tend vers l'infini, de un sur T fois l'intégrale de moins T sur deux à T sur deux du module de x de t au carré. Pour un signal périodique, on la calcule sur une période.

Énergie finie ou puissance finie : si l'énergie totale est strictement positive et finie, la puissance moyenne est nulle ; si la puissance moyenne est strictement positive et finie, l'énergie totale est infinie.

Le Dirac : f de t fois delta de t moins t zéro égale f de t zéro fois delta de t moins t zéro ; et l'intégrale sur tout l'axe de f de t fois delta de t vaut f de zéro.

Le peigne de Dirac, delta indice T de t, est la somme, pour K allant de moins l'infini à plus l'infini, des delta de t moins K T.

Le sinus cardinal, sinc de x, vaut sinus de x sur x. Il s'annule en k pi pour k non nul, et sa limite en zéro vaut un.
