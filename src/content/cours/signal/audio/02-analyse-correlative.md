---
source: 58957ced1d5747a851b65a5ffacaf97eb51aaf48
---

## Inter-corrélation

L'analyse corrélative permet de mesurer la ressemblance entre deux signaux. Lorsque les deux signaux sont différents, on calcule l'inter-corrélation entre eux.

L'inter-corrélation compare un signal de référence, x de t, à un signal y de t retardé : c'est une mesure de la ressemblance entre les deux signaux. Concrètement, c'est l'intégrale du produit de x de t par y de t décalé dans le temps.

Définition : l'inter-corrélation de signaux à énergie finie. R x y de tau est l'intégrale, de moins l'infini à plus l'infini, de x de t fois y de t plus tau, d t.

Remarque : la fonction de corrélation est une fonction du décalage tau.

Remarque, pour l'intuition. Imaginez deux signaux dessinés sur deux calques. On pose le calque de y sur celui de x, on le fait glisser d'une quantité tau, puis on multiplie les deux courbes point par point et on mesure l'aire du produit. Là où les deux signaux ont le même signe, le produit est positif ; là où ils sont de signes opposés, il est négatif. L'aire est donc grande quand les formes se superposent bien, et proche de zéro quand elles n'ont rien à voir. R x y de tau, c'est la courbe de ces aires quand on fait varier le décalage tau. La position de son maximum dit de combien il faut décaler y pour qu'il ressemble le plus à x.

Méthode : calculer une corrélation à la main, en quatre étapes. Première étape : tracer x de t, puis y de t plus tau. C'est y décalé de tau vers la gauche si tau est positif, et vers la droite si tau est négatif. Deuxième étape : repérer l'intervalle des instants t où les deux signaux sont non nuls en même temps. C'est le recouvrement, et il dépend de tau. Troisième étape : intégrer le produit x de t fois y de t plus tau sur ce seul intervalle. Quatrième étape : recommencer pour chaque plage de tau où la forme du recouvrement change, puis rassembler les morceaux.

La figure de cette partie illustre ce calcul graphique, sous forme schématique. Elle superpose quatre tracés : le signal y de t, un triangle centré en moins 0,8 ; puis x de t et la copie décalée y de t plus tau ; puis leur produit ; et enfin la courbe R x y de tau, qui est maximale pour tau égale 0,8 seconde.

Définition : pour des signaux à énergie infinie, c'est-à-dire à puissance moyenne finie, l'inter-corrélation est la limite, quand T tend vers l'infini, de un sur T fois l'intégrale de moins T sur deux à plus T sur deux de x de t fois y de t plus tau.

Définition : pour des signaux périodiques, on se limite à une période. R x y de tau vaut un sur T fois l'intégrale de moins T sur deux à T sur deux de x de t fois y de t plus tau.

## Autocorrélation

Lorsque x de t et y de t sont le même signal, on parle d'autocorrélation. L'autocorrélation compare x de t à ses propres copies retardées : elle mesure la ressemblance du signal avec lui-même au cours du temps.

Définition : l'autocorrélation d'un signal à énergie finie. R x x de tau est l'intégrale, sur tout l'axe, de x de t fois x de t plus tau, d t. Ici, tau est le retard. En tau égale zéro, on obtient l'intégrale de x carré de t, c'est-à-dire l'énergie totale du signal.

Un exemple : l'autocorrélation d'une porte. Soit x de t égale A pour t entre zéro et T, et nul ailleurs. On montre que R x x de tau vaut A carré fois T moins la valeur absolue de tau, quand la valeur absolue de tau est inférieure ou égale à T, et zéro au-delà. C'est un triangle de base deux T et de hauteur A carré T.

Le détail du calcul suit la méthode. Pour tau entre zéro et T : x de t vaut A entre zéro et T, et la copie x de t plus tau vaut A entre moins tau et T moins tau. Les deux sont non nulles en même temps entre zéro et T moins tau, un intervalle de longueur T moins tau, sur lequel le produit vaut A carré. On obtient donc A carré fois T moins tau. Pour tau plus grand que T, la copie décalée est entièrement sortie de l'intervalle : plus de recouvrement, l'autocorrélation est nulle. Pour tau négatif, on utilise le fait que l'autocorrélation d'un signal réel est paire : on remplace tau par sa valeur absolue. Vérification : en tau égale zéro, on trouve A carré T, qui est bien l'énergie de la porte, et c'est bien le maximum.

La figure qui suit montre la porte d'amplitude A entre zéro et T, et son autocorrélation : un triangle de sommet A carré T en tau égale zéro, qui s'annule en moins T et en T.

Définition : l'autocorrélation d'un signal à énergie infinie, c'est-à-dire à puissance moyenne finie. C'est la limite, quand T tend vers l'infini, de un sur T fois l'intégrale de moins T sur deux à plus T sur deux de x de t fois x de t plus tau. En tau égale zéro, on obtient la limite de un sur T fois l'intégrale de x carré de t : c'est la puissance moyenne.

Propriétés de la fonction d'autocorrélation. Première propriété : la valeur absolue de R x x de tau est toujours inférieure ou égale à R x x de zéro ; le maximum est atteint en tau égale zéro. Deuxième propriété : pour un signal réel, R x x de tau est paire.

La figure suivante montre l'autocorrélation d'une sinusoïde : une oscillation, d'amplitude maximale en tau égale zéro.

Un exemple : l'autocorrélation d'une sinusoïde, par le calcul. Pour x de t égale A cosinus de oméga zéro t, un signal périodique de période T, on trouve que R x x de tau vaut A carré sur deux, fois cosinus de oméga zéro tau. L'autocorrélation d'une sinusoïde est donc une sinusoïde de même période, ce que montre la figure précédente.

Le détail du calcul. On part de la définition pour un signal périodique : un sur T fois l'intégrale, sur une période, de A cosinus de oméga zéro t fois A cosinus de oméga zéro t plus oméga zéro tau. On transforme le produit de cosinus en somme : cosinus a fois cosinus b égale un demi de cosinus de a moins b plus cosinus de a plus b. Le produit devient A carré sur deux, fois la somme de cosinus de oméga zéro tau et de cosinus de deux oméga zéro t plus oméga zéro tau. Le premier terme ne dépend pas de t : son intégrale sur une période vaut T fois cosinus de oméga zéro tau. Le second est une sinusoïde en t qui fait deux périodes complètes : son intégrale est nulle. Il reste un sur T, fois A carré sur deux, fois T cosinus de oméga zéro tau, soit A carré sur deux cosinus de oméga zéro tau. Vérification : R x x de zéro vaut A carré sur deux, qui est bien la puissance moyenne d'une sinusoïde d'amplitude A, vue au chapitre 1.

Remarque : ce qu'il faut lire sur la courbe. L'autocorrélation d'une sinusoïde ne s'éteint jamais. Une copie décalée d'une période entière ressemble parfaitement à l'original : l'autocorrélation y retrouve sa valeur en zéro. Une copie décalée d'une demi-période est son exact opposé : l'autocorrélation vaut moins sa valeur en zéro. C'est cette mémoire périodique qui permet de retrouver une sinusoïde cachée dans du bruit, comme on le verra à la fin du chapitre.

## Exemple du radar

Un exemple : le radar. Le radar émet un signal, x de t. Il reçoit le signal réfléchi par l'avion, qu'on note x de t plus tau, sans tenir compte du bruit. L'autocorrélation r x x de tau est non nulle lorsqu'il y a ressemblance, c'est-à-dire lorsqu'un obstacle est détecté. Le maximum de ressemblance indique le retard entre le signal émis et le signal reçu.

La figure de cette partie, schématique, montre trois tracés : le signal reçu, décalé ; le signal émis ; et leur corrélation, qui présente un pic marqué.

Un exemple numérique : du retard à la distance. Le pic de corrélation d'un radar apparaît pour un retard tau zéro de 2 microsecondes. L'onde voyage à la vitesse de la lumière, c, soit 3 fois dix puissance huit mètres par seconde, et elle fait un aller-retour : elle parcourt donc deux fois la distance d pendant tau zéro. La distance d vaut c fois tau zéro, divisé par deux. On multiplie 3 fois dix puissance huit par 2 fois dix puissance moins six, ce qui donne 600, puis on divise par deux : l'avion est à 300 mètres. La corrélation est utile parce que le signal reçu est faible et bruité : on ne le voit pas à l'œil, mais le pic de ressemblance, lui, ressort nettement.

## Le bruit blanc

Le bruit blanc est ainsi appelé par analogie avec la lumière blanche, qui est constituée de toutes les fréquences lumineuses. C'est un processus stochastique qui possède la même puissance à toutes les fréquences. Le bruit blanc varie si rapidement que sa valeur présente est indépendante de ses valeurs précédentes.

À retenir : l'autocorrélation du bruit blanc est une impulsion de Dirac. R x x de tau égale sigma carré fois delta de tau, où sigma carré est la variance du signal aléatoire, c'est-à-dire sa puissance.

Remarque, pour l'intuition. La valeur du bruit blanc à l'instant t plus tau n'a aucun lien avec sa valeur à l'instant t. Le produit x de t fois x de t plus tau est donc tantôt positif, tantôt négatif, au hasard : sa moyenne est nulle dès que tau est différent de zéro. En tau égale zéro, en revanche, on fait la moyenne de x carré de t, qui est toujours positif : on obtient la puissance sigma carré. D'où un pic isolé en zéro, et rien ailleurs : c'est une impulsion de Dirac.

La figure qui suit montre cette autocorrélation du bruit blanc : une impulsion de Dirac de poids sigma carré en tau égale zéro.

Un exemple : détecter une sinusoïde dans le bruit. On calcule l'autocorrélation d'une sinusoïde bruitée. Le pic en tau égale zéro est l'autocorrélation du bruit blanc, et l'oscillation qui subsiste permet de détecter la présence du signal périodique dans le signal bruité. C'est ce que montre la dernière figure du chapitre : un pic étroit en zéro, dû au bruit, et une oscillation périodique, due à la sinusoïde.

## Exercices d'application

Premier exercice, de niveau facile : l'autocorrélation d'une porte. Le signal x de t vaut 2 pour t entre zéro et trois, et il est nul ailleurs. Première question : calculer l'énergie de x. Deuxième question : donner R x x de tau, puis calculer R x x en zéro, en un, en moins 1,5 et en quatre. Troisième question : vérifier les deux propriétés de l'autocorrélation. Mettez sur pause pour chercher.

La méthode : on reconnaît une porte d'amplitude A égale 2 et de durée T égale 3, et on applique le résultat du cours, un triangle A carré fois T moins la valeur absolue de tau.

L'énergie est l'intégrale de zéro à trois de quatre : elle vaut 12. L'autocorrélation vaut quatre fois trois moins la valeur absolue de tau, quand la valeur absolue de tau est au plus trois, et zéro sinon. En zéro, on trouve 12. En un, quatre fois deux, soit 8. En moins 1,5, on prend la valeur absolue, 1,5 : quatre fois 1,5, soit 6. En quatre, on trouve zéro, car quatre dépasse trois : la copie décalée ne recouvre plus le signal. Enfin, les propriétés sont vérifiées : le maximum est en zéro et vaut 12, l'énergie trouvée à la première question ; et la fonction est paire, puisque R x x de moins 1,5 et de plus 1,5 valent tous deux 6.

Deuxième exercice, de niveau moyen : retrouver un retard par inter-corrélation. Le signal x de t vaut un pour t entre zéro et un, et il est nul ailleurs. Le signal y de t égale x de t moins deux, c'est x retardé de deux secondes. Première question : montrer que R x y de tau égale R x x de tau moins deux. Deuxième question : en déduire R x y de tau et la valeur de tau où elle est maximale ; calculer R x y en zéro, en deux et en 2,5. Troisième question : quel lien avec le radar ? Mettez sur pause pour chercher.

La méthode : on remplace y par son expression dans la définition de l'inter-corrélation, puis on utilise l'autocorrélation d'une porte.

Pour la première question, y de t plus tau égale x de t plus tau moins deux. L'intégrale devient celle de x de t fois x de t plus, entre parenthèses, tau moins deux : on reconnaît l'autocorrélation de x, évaluée au décalage tau moins deux.

Pour la deuxième question, l'autocorrélation d'une porte d'amplitude un et de durée un vaut un moins la valeur absolue de u, pour u entre moins un et un, et zéro sinon. Donc R x y de tau vaut un moins la valeur absolue de tau moins deux, pour tau entre un et trois, et zéro ailleurs : c'est le même triangle, déplacé en tau égale deux. R x y de zéro vaut zéro : sans décalage, les deux portes ne se touchent pas. R x y de deux vaut un : c'est le maximum, les portes se superposent exactement. Et R x y de 2,5 vaut un moins 0,5, soit 0,5.

Pour la troisième question, le maximum tombe exactement au retard de y par rapport à x. C'est le principe du radar, qui lit le temps d'aller-retour sur la position du pic.

Troisième exercice, de niveau moyen : l'autocorrélation d'une sinusoïde. Le signal x de t vaut deux cosinus de deux pi fois 50 t. Première question : donner la période T de x et sa puissance moyenne. Deuxième question : donner R x x de tau, puis calculer sa valeur en zéro, en 5 millisecondes, en 10 millisecondes et en 20 millisecondes, et interpréter. Mettez sur pause pour chercher.

La méthode : on lit la fréquence dans l'expression, on applique la puissance A carré sur deux, puis le résultat du cours, A carré sur deux fois cosinus de oméga zéro tau.

La fréquence vaut 50 hertz, donc la période vaut un cinquantième de seconde, soit 20 millisecondes. L'amplitude vaut 2, donc la puissance vaut quatre sur deux, soit 2. L'autocorrélation vaut deux cosinus de deux pi fois 50 tau. En zéro, elle vaut 2 : c'est la puissance moyenne, et c'est le maximum. En 5 millisecondes, l'angle vaut pi sur deux et le cosinus est nul : décalé d'un quart de période, le signal ne ressemble ni à lui-même ni à son opposé. En 10 millisecondes, l'angle vaut pi : on trouve moins 2, car décalé d'une demi-période, le signal est l'opposé de lui-même. En 20 millisecondes, l'angle vaut deux pi : on retrouve 2, car décalé d'une période entière, le signal se superpose parfaitement à lui-même.

## Fiche récapitulative

Voici les formules à retenir de ce chapitre.

L'inter-corrélation de signaux à énergie finie : R x y de tau est l'intégrale sur tout l'axe de x de t fois y de t plus tau, d t.

Pour des signaux à puissance finie : c'est la limite, quand T tend vers l'infini, de un sur T fois l'intégrale de moins T sur deux à T sur deux du même produit.

Pour des signaux périodiques : un sur T fois l'intégrale du même produit sur une période.

L'autocorrélation en zéro : R x x de zéro est l'énergie totale pour un signal à énergie finie, et la puissance moyenne pour un signal à puissance finie.

Les propriétés : la valeur absolue de R x x de tau est inférieure ou égale à R x x de zéro, et R x x est paire pour un signal réel.

Le bruit blanc : son autocorrélation vaut sigma carré fois delta de tau.
