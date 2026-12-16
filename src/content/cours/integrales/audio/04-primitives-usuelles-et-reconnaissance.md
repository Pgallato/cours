---
source: 549c1dc3bbfc4f5d7bbfef8b2dd3dfd73fe789b2
---

## Le principe

Calculer une primitive, c'est lire un tableau de dérivées à l'envers. Il n'y a pas d'algorithme magique : il faut connaître une vingtaine de dérivées par cœur, et savoir reconnaître une dérivée de fonction composée. Ce chapitre est le plus mécanique du cours, mais aussi celui qui sert le plus : dans la majorité des calculs, l'intégration par parties ou le changement de variable ne font que ramener à une primitive de ce tableau.

Remarque : le réflexe qui évite 90 pour cent des erreurs. Une primitive se vérifie en la dérivant. Cela prend dix secondes, et détecte aussitôt un signe oublié ou un facteur mal placé.

## Le tableau à connaître

Dans ce tableau, C est une constante réelle, et chaque formule vaut sur tout intervalle où la fonction est définie. Voici les lignes du tableau, une par une.

Une primitive de x puissance n est x puissance n plus un, sur n plus un, pour n différent de moins un, que n soit entier ou réel.

Une primitive de un sur x est le logarithme de la valeur absolue de x, pour x non nul.

Une primitive de un sur x au carré est moins un sur x, pour x non nul.

Une primitive de un sur racine de x est deux racine de x, pour x strictement positif.

Une primitive de e puissance x est e puissance x.

Une primitive de e puissance k x est un sur k fois e puissance k x, pour k non nul.

Une primitive de a puissance x est a puissance x divisé par logarithme de a, pour a strictement positif et différent de un.

Une primitive du cosinus est le sinus, et une primitive du sinus est moins le cosinus.

Une primitive de un sur cosinus carré, qui est aussi un plus tangente carré, est la tangente, là où le cosinus ne s'annule pas.

Une primitive de la tangente est moins le logarithme de la valeur absolue du cosinus, là où le cosinus ne s'annule pas.

Une primitive de un sur un plus x au carré est arc tangente de x.

Une primitive de un sur racine de un moins x au carré est arc sinus de x, pour x strictement entre moins un et un.

Une primitive du logarithme est x logarithme de x moins x, pour x strictement positif : on la démontrera au chapitre 5.

Enfin, une primitive du cosinus hyperbolique est le sinus hyperbolique, et une primitive du sinus hyperbolique est le cosinus hyperbolique.

Attention aux erreurs de signe les plus fréquentes. Premièrement, la primitive du sinus est moins cosinus, car la dérivée du cosinus est moins sinus ; celle du cosinus est plus sinus. Deuxièmement, la primitive de un sur x au carré est moins un sur x, et pas logarithme de x au carré, ni un sur x. Troisièmement, la formule x puissance n plus un sur n plus un ne marche pas pour n égale moins un : c'est là que le logarithme apparaît.

Remarque : les puissances déguisées. Avant d'intégrer, on réécrit les racines et les quotients en puissances. Racine cubique de x, c'est x puissance un tiers. Un sur x racine de x, c'est x puissance moins trois demis. Et x au carré plus un, sur racine de x, c'est x puissance trois demis plus x puissance moins un demi. Ensuite, la règle x puissance n plus un sur n plus un s'applique sans réfléchir.

## Fonctions affines à l’intérieur

Propriété : la composée avec une fonction affine. Si F est une primitive de f, et si a est non nul, une primitive de f de a x plus b est un sur a fois F de a x plus b.

Un exemple : le facteur un sur a. Une primitive de cosinus de trois x est un tiers de sinus de trois x. Une primitive de e puissance moins deux x plus un est moins un demi de e puissance moins deux x plus un. Une primitive de cinq x moins un, puissance quatre, est un cinquième fois cinq x moins un puissance cinq sur cinq, c'est-à-dire cinq x moins un puissance cinq, sur vingt-cinq. Et une primitive de un sur deux x plus trois est un demi du logarithme de la valeur absolue de deux x plus trois.

## Les formes composées

Le tableau précédent se généralise en remplaçant x par une fonction u de x. La dérivée d'une composée fait apparaître u prime en facteur. Donc une primitive de « u prime fois quelque chose de u » se lit directement. Voici le tableau des formes composées, avec pour chacune la dérivée d'où elle vient.

u prime fois u puissance n, pour n différent de moins un, a pour primitive u puissance n plus un sur n plus un : en effet, la dérivée de u puissance n plus un est n plus un, fois u prime, fois u puissance n.

u prime sur u a pour primitive le logarithme de la valeur absolue de u, dont la dérivée est justement u prime sur u.

u prime sur u au carré a pour primitive moins un sur u, car la dérivée de un sur u est moins u prime sur u au carré.

u prime sur racine de u a pour primitive deux racine de u, car la dérivée de racine de u est u prime sur deux racine de u.

u prime fois e puissance u a pour primitive e puissance u, dont la dérivée est u prime e puissance u.

u prime fois cosinus de u a pour primitive sinus de u. Et u prime fois sinus de u a pour primitive moins cosinus de u, car la dérivée de cosinus de u est moins u prime sinus de u.

u prime sur un plus u au carré a pour primitive arc tangente de u. Et u prime sur racine de un moins u au carré a pour primitive arc sinus de u.

Méthode de reconnaissance, en quatre étapes. Un : repérer une fonction intérieure u, c'est-à-dire ce qui est sous une puissance, une racine, une exponentielle, ou au dénominateur. Deux : calculer u prime, et chercher si elle apparaît en facteur, à une constante multiplicative près. Trois : ajuster la constante, en multipliant et en divisant par le nombre manquant. Quatre : appliquer la ligne du tableau, puis vérifier en dérivant.

Un exemple de la forme u prime sur u : la primitive de x sur x au carré plus un. Avec u égale x au carré plus un, u prime vaut deux x. Il manque un facteur deux. On écrit donc un demi fois l'intégrale de deux x sur x au carré plus un, et la primitive est un demi de logarithme de x au carré plus un. Ici, x au carré plus un est positif, la valeur absolue est inutile.

Un exemple de la forme u prime u puissance n : la primitive de sinus x fois cosinus puissance quatre de x. Avec u égale cosinus x, u prime vaut moins sinus x. Il manque un signe moins. On obtient moins cosinus puissance cinq de x, sur cinq.

Un exemple de la forme u prime e puissance u : l'intégrale de zéro à un de x fois e puissance moins x au carré. Avec u égale moins x au carré, u prime vaut moins deux x. On écrit moins un demi fois l'intégrale de moins deux x e puissance moins x au carré, qui vaut moins un demi du crochet de e puissance moins x au carré entre zéro et un. Le résultat est un moins e puissance moins un, sur deux, environ 0,316.

Un exemple de la forme u prime sur un plus u au carré : la primitive de e puissance x sur un plus e puissance deux x. On reconnaît u égale e puissance x : u au carré vaut e puissance deux x, et u prime vaut e puissance x. La primitive est donc arc tangente de e puissance x.

Un exemple de la forme u prime sur u avec un logarithme : l'intégrale de e à e au carré de un sur x logarithme de x. Avec u égale logarithme de x, u prime vaut un sur x, et la fonction intégrée est u prime sur u. Une primitive est le logarithme de la valeur absolue du logarithme de x. Entre e et e au carré, on obtient logarithme de deux moins logarithme de un, c'est-à-dire logarithme de deux.

Attention : on ne peut ajuster que des constantes. Si c'est un x qui manque, on ne peut pas multiplier et diviser par x. Par exemple, la primitive de e puissance x au carré n'est pas un sur deux x fois e puissance x au carré : il suffit de dériver pour s'en convaincre. Cette fonction n'a d'ailleurs aucune primitive explicite.

## Quelques astuces algébriques

Quand aucune forme n'apparaît, on transforme d'abord l'expression.

Premier exemple : séparer une fraction. Pour la primitive de x au carré plus trois x moins un, sur x, on divise chaque terme par x : on obtient x plus trois moins un sur x. Une primitive est x au carré sur deux, plus trois x, moins logarithme de la valeur absolue de x.

Deuxième exemple : faire apparaître le dénominateur au numérateur. Pour x sur x plus un, on écrit le numérateur comme x plus un, moins un. La fraction devient un moins un sur x plus un, dont une primitive est x moins le logarithme de la valeur absolue de x plus un.

Troisième exemple : développer. Le carré de e puissance x plus e puissance moins x se développe en e puissance deux x, plus deux, plus e puissance moins deux x. Une primitive est e puissance deux x sur deux, plus deux x, moins e puissance moins deux x sur deux.

Quatrième exemple : la forme canonique et l'arc tangente. Pour un sur x au carré plus deux x plus deux, on écrit le dénominateur comme x plus un au carré, plus un. C'est la forme u prime sur un plus u au carré, avec u égale x plus un. La primitive est arc tangente de x plus un.

## Exercices

Premier exercice, de niveau facile : le tableau direct. Donner une primitive de six fonctions : un sur x au cube ; racine cubique de x ; deux puissance x ; trois sur un plus x au carré ; un sur cosinus carré de x ; et un sur x racine de x. Mettez sur pause pour chercher.

La méthode : réécrire en puissances quand c'est possible, puis lire le tableau. Un sur x au cube, c'est x puissance moins trois : une primitive est moins un sur deux x au carré. Racine cubique de x, c'est x puissance un tiers : une primitive est trois quarts de x puissance quatre tiers. Pour deux puissance x, c'est deux puissance x sur logarithme de deux. Pour trois sur un plus x au carré, c'est trois arc tangente de x. Pour un sur cosinus carré, c'est tangente de x. Et un sur x racine de x, c'est x puissance moins trois demis : une primitive est moins deux sur racine de x.

Deuxième exercice, de niveau facile : une fonction affine à l'intérieur. Calculer l'intégrale de zéro à pi sur quatre de cosinus de deux x, l'intégrale de zéro à un de un sur trois x plus un au carré, et l'intégrale de zéro à deux de racine de deux x plus cinq. Mettez sur pause pour chercher.

La méthode : appliquer la primitive du tableau, sans oublier le facteur un sur a. Pour la première, une primitive est sinus de deux x sur deux, et l'intégrale vaut un demi. Pour la deuxième, une primitive est moins un sur trois fois trois x plus un ; entre zéro et un, cela donne moins un douzième plus un tiers, soit un quart. Pour la troisième, une primitive de deux x plus cinq puissance un demi est deux x plus cinq puissance trois demis, sur trois. Entre zéro et deux, on trouve vingt-sept moins cinq racine de cinq, le tout sur trois, environ 5,27.

Troisième exercice, de niveau moyen : reconnaître la forme. Calculer une primitive de cinq fonctions. f un : deux x plus un, sur x au carré plus x plus trois. f deux : x au carré fois x au cube plus un, puissance cinq. f trois : logarithme de x sur x. f quatre : cosinus x sur racine de sinus x, là où le sinus est positif. f cinq : x sur racine de un moins x puissance quatre. Mettez sur pause pour chercher.

La méthode : pour chacune, repérer u, calculer u prime, et ajuster la constante. Pour f un, c'est u prime sur u avec u égale x au carré plus x plus trois, qui est positif : la primitive est le logarithme de x au carré plus x plus trois. Pour f deux, u égale x au cube plus un et u prime vaut trois x au carré : f deux est un tiers de u prime u puissance cinq, et une primitive est x au cube plus un puissance six, sur dix-huit. Pour f trois, u égale logarithme de x, u prime vaut un sur x : c'est u prime fois u, de primitive logarithme de x au carré sur deux. Pour f quatre, u égale sinus x : c'est u prime sur racine de u, de primitive deux racine de sinus x. Pour f cinq, u égale x au carré, u prime vaut deux x et u au carré vaut x puissance quatre : f cinq est un demi de u prime sur racine de un moins u au carré, et une primitive est un demi d'arc sinus de x au carré.

Quatrième exercice, de niveau moyen : des intégrales à calculer. Calculer I, l'intégrale de zéro à pi sur trois de la tangente ; J, l'intégrale de zéro à un de e puissance x sur e puissance x plus un ; et K, l'intégrale de zéro à un de x au cube sur x puissance quatre plus un. Mettez sur pause pour chercher.

La méthode : les trois sont des formes u prime sur u. Pour I, on utilise la primitive moins logarithme de la valeur absolue du cosinus : le cosinus de pi sur trois vaut un demi, et I vaut logarithme de deux. Pour J, une primitive est le logarithme de e puissance x plus un : J vaut logarithme de e plus un, moins logarithme de deux, c'est-à-dire logarithme de e plus un sur deux, environ 0,620. Pour K, il manque un facteur quatre : une primitive est un quart de logarithme de x puissance quatre plus un, et K vaut logarithme de deux sur quatre.

Cinquième exercice, de niveau difficile : transformer avant d'intégrer. Calculer une primitive de x au cube sur x au carré plus un ; puis de un sur x au carré moins quatre x plus treize ; puis de un sur e puissance x plus un, avec l'indication de multiplier en haut et en bas par e puissance moins x. Mettez sur pause pour chercher.

La méthode. Pour la première, on écrit x au cube comme x fois x au carré plus un, moins x. La fraction devient x moins x sur x au carré plus un, et une primitive est x au carré sur deux moins un demi de logarithme de x au carré plus un.

Pour la deuxième, on met le dénominateur sous forme canonique : x moins deux au carré, plus neuf, qu'on factorise par neuf. Avec u égale x moins deux, sur trois, dont la dérivée est un tiers, on reconnaît un tiers de u prime sur un plus u au carré. Une primitive est un tiers d'arc tangente de x moins deux sur trois.

Pour la troisième, on multiplie en haut et en bas par e puissance moins x : on obtient e puissance moins x sur un plus e puissance moins x. Avec u égale un plus e puissance moins x, dont la dérivée est moins e puissance moins x, c'est moins u prime sur u. Une primitive est moins logarithme de un plus e puissance moins x. On vérifie en dérivant qu'on retrouve bien e puissance moins x sur un plus e puissance moins x.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

Les puissances : une primitive de x puissance n est x puissance n plus un sur n plus un, pour n différent de moins un ; et une primitive de un sur x est le logarithme de la valeur absolue de x.

L'exponentielle et la trigonométrie : une primitive de e puissance k x est e puissance k x sur k ; celle du cosinus est le sinus ; celle du sinus est moins le cosinus ; et celle de un sur cosinus carré est la tangente.

Les fonctions réciproques : une primitive de un sur un plus x au carré est arc tangente de x ; et une primitive de un sur racine de un moins x au carré est arc sinus de x.

Une fonction affine à l'intérieur : une primitive de f de a x plus b est un sur a fois F de a x plus b.

Et les formes composées : u prime u puissance n donne u puissance n plus un sur n plus un ; u prime sur u donne le logarithme de la valeur absolue de u ; u prime e puissance u donne e puissance u ; et u prime sur un plus u au carré donne arc tangente de u.
