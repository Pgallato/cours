---
source: cdb8063fb23fadd787f8c786a3c29a36c66bd718
---

## Le vrai problème

Connaître les techniques ne suffit pas. Devant l'intégrale de x sur racine de un plus x au carré, ou celle de x au carré e puissance moins x, la difficulté est de savoir laquelle utiliser. Ce chapitre donne une stratégie, puis il vous entraîne à reconnaître les situations.

## L’arbre de décision

La figure de cette partie est un arbre de décision qui dit par où commencer : on teste les méthodes de la plus simple à la plus lourde. D'abord, chercher une symétrie. Ensuite, regarder si la fonction est dans le tableau des primitives usuelles. Puis chercher une forme composée. Si c'est un produit, penser à l'intégration par parties. Si c'est une fraction rationnelle ou une expression trigonométrique, appliquer la méthode correspondante. Sinon, tenter un changement de variable. Et si rien ne marche, passer à une méthode numérique.

## Les signes qui orientent

Voici les signes qui orientent vers une méthode, et ce qu'on essaie dans chaque cas.

Sur un intervalle symétrique, de moins a à a, on teste la parité de la fonction à intégrer.

Quand on voit une fonction et, presque, sa dérivée en facteur, on essaie une forme composée, u prime fois g de u.

Pour un polynôme multiplié par e puissance k x, par un cosinus ou par un sinus, on fait une intégration par parties en dérivant le polynôme.

Pour un logarithme ou une arc tangente, seuls ou multipliés par un polynôme, on fait une intégration par parties en dérivant le logarithme ou l'arc tangente.

Pour e puissance a x fois cosinus de b x, ou fois sinus de b x, on fait deux intégrations par parties en boucle, ou on passe par l'exponentielle complexe.

Pour une fraction rationnelle P sur Q, on fait la division euclidienne si besoin, puis la décomposition en éléments simples.

Pour cosinus carré, sinus carré, ou des produits de cosinus, on linéarise.

Pour une puissance impaire de sinus ou de cosinus, on isole un facteur, puis on utilise sinus carré plus cosinus carré égale un.

Pour racine de a x plus b, on pose t égale racine de a x plus b. Pour racine de un moins x au carré, on pose x égale sinus de thêta. Et quand il n'y a que des e puissance x, on pose t égale e puissance x.

Pour une borne infinie, ou une fonction qui explose, c'est une intégrale impropre : on calcule une limite, ou on utilise la comparaison si on veut seulement connaître la nature.

Enfin, pour e puissance moins x au carré, sinus x sur x, ou racine de un plus x au cube, il n'y a pas de primitive explicite : on encadre, ou on calcule numériquement.

Attention : les quatre réflexes de contrôle. Un, le signe : une fonction positive sur l'intervalle de a à b, avec a plus petit que b, donne une intégrale positive. Deux, l'ordre de grandeur : l'intégrale est comprise entre b moins a fois le minimum de f, et b moins a fois le maximum de f. Trois : dériver la primitive trouvée. Quatre, les unités et les cas particuliers : une formule avec un paramètre doit redonner les cas simples, par exemple pour k égale un.

## Remettre les étapes dans l’ordre

Cette partie propose trois exercices interactifs : remettre dans l'ordre les étapes d'un changement de variable, celles d'une intégration par parties, et celles de l'intégration d'une fraction rationnelle. Si vous suivez la page, faites-les maintenant. Mettez sur pause pour chercher.

Voici le bon ordre. Pour un changement de variable : poser t égale phi de x ; calculer d t égale phi prime de x d x ; calculer les nouvelles bornes, phi de a et phi de b ; réécrire toute la fonction à intégrer en fonction de t seulement ; et enfin calculer l'intégrale en t.

Pour une intégration par parties : écrire la fonction à intégrer comme un produit u fois v prime ; choisir u, avec la règle ALPES, et v prime ; calculer u prime et une primitive v ; écrire le crochet de u v entre a et b, moins l'intégrale de u prime v ; puis vérifier que l'intégrale restante est plus simple, et la calculer.

Pour une fraction rationnelle : comparer les degrés, et faire la division euclidienne si besoin ; factoriser le dénominateur ; écrire la forme de la décomposition en éléments simples ; calculer les coefficients, par le cache, une limite ou des valeurs particulières ; et enfin intégrer chaque élément simple.

## Catalogue d’erreurs

Première erreur : la primitive d'un quotient. Il est faux d'écrire que la primitive de un sur x au carré plus un est le logarithme de x au carré plus un : la dérivée de ce logarithme est deux x sur x au carré plus un, et pas un sur x au carré plus un. Ce qui est correct : la primitive de un sur x au carré plus un est arc tangente de x. Le logarithme ne s'applique qu'à la forme u prime sur u.

Deuxième erreur : ajuster par un x. Il est faux d'écrire que la primitive de e puissance x au carré est e puissance x au carré sur deux x : on ne peut pas diviser par une fonction de x pour compenser. Ce qui est correct : cette intégrale n'a pas de primitive explicite. En revanche, la primitive de x e puissance x au carré est un demi de e puissance x au carré.

Troisième erreur : garder les bornes inchangées. Il est faux d'écrire que l'intégrale de zéro à un de deux x fois x au carré plus un au cube est égale à l'intégrale de zéro à un de t au cube, avec t égale x au carré plus un. Ce qui est correct : les bornes deviennent t égale un et t égale deux, et l'intégrale de un à deux de t au cube vaut quinze quarts.

Quatrième erreur : ignorer un point interdit. Il est faux d'écrire que l'intégrale de moins un à un de un sur x au carré est le crochet de moins un sur x, ce qui donnerait moins deux. Une fonction positive ne peut pas avoir une intégrale négative ! Ce qui est correct : un sur x au carré n'est pas définie en zéro, qui est dans l'intervalle. C'est une intégrale impropre, et elle diverge : c'est une intégrale de Riemann en zéro avec alpha égale deux.

Cinquième erreur : la constante dans une intégration par parties. Il est maladroit, dans l'intégrale de x cosinus x, de prendre v égale sinus x plus C et de traîner C partout. Ce qui est correct : on prend une primitive v, sans constante ; la constante n'apparaît qu'à la fin.

Sixième erreur : la valeur absolue du logarithme. Écrire l'intégrale de moins trois à moins deux de un sur x comme le crochet de logarithme de x n'a pas de sens. Ce qui est correct : on utilise le logarithme de la valeur absolue de x, et l'on obtient logarithme de deux moins logarithme de trois, c'est-à-dire logarithme de deux tiers, qui est négatif : la fonction est négative, l'intégrale aussi.

## Série d’entraînement

Pour chaque intégrale, identifiez d'abord la méthode, en vous aidant de l'arbre, puis calculez. La correction indique la méthode et le résultat.

Série A, de niveau facile. A un : l'intégrale de zéro à un de x sur racine de un plus x au carré. A deux : l'intégrale de moins pi à pi de x au carré sinus x. A trois : l'intégrale de un à deux de x au carré plus un, sur x. A quatre : l'intégrale de zéro à pi sur deux de sinus carré de x. Mettez sur pause pour chercher.

Les méthodes et les résultats. A un est une forme u prime sur deux racine de u, avec u égale un plus x au carré : elle vaut racine de deux moins un. A deux est l'intégrale d'une fonction impaire sur un intervalle symétrique : elle vaut zéro. Pour A trois, on sépare la fraction en x plus un sur x : elle vaut trois demis plus logarithme de deux. Pour A quatre, on linéarise : elle vaut pi sur quatre.

Série B, de niveau moyen. B un : l'intégrale de zéro à un de x au carré e puissance moins x. B deux : l'intégrale de zéro à un de un sur x au carré plus trois x plus deux. B trois : l'intégrale de un à e de racine de logarithme de x, sur x. B quatre : l'intégrale de zéro à un d'arc tangente de x. Mettez sur pause pour chercher.

Les méthodes et les résultats. B un demande deux intégrations par parties ; une primitive est moins x au carré plus deux x plus deux, fois e puissance moins x, et l'intégrale vaut deux moins cinq sur e, environ 0,161. Pour B deux, on factorise le dénominateur en x plus un fois x plus deux, et on décompose en un sur x plus un moins un sur x plus deux : l'intégrale vaut logarithme de quatre tiers. Pour B trois, on pose t égale logarithme de x : on obtient l'intégrale de zéro à un de racine de t, qui vaut deux tiers. B quatre est une intégration par parties avec le « un » caché : elle vaut pi sur quatre moins logarithme de deux sur deux.

Série C, de niveau difficile. C un : l'intégrale de zéro à pi sur deux de cosinus cube de x. C deux : l'intégrale de zéro à trois de un sur racine de x plus un, plus un. C trois : l'intégrale de zéro à plus l'infini de un sur un plus x fois deux plus x. C quatre : l'intégrale de zéro à pi sur quatre de un sur cosinus carré de x fois un plus tangente x. Mettez sur pause pour chercher.

Les méthodes et les résultats. C un est une puissance impaire : on écrit cosinus cube comme cosinus fois un moins sinus carré, de primitive sinus x moins sinus cube de x sur trois ; le résultat est deux tiers. Pour C deux, on pose t égale racine de x plus un ; alors x égale t au carré moins un, d x égale deux t d t, et les bornes deviennent un et deux. On intègre deux t sur t plus un, et on trouve deux fois un moins logarithme de trois demis, environ 1,189. C trois est impropre ; la fonction est équivalente à un sur x au carré, donc elle converge. Avec les éléments simples, elle vaut logarithme de deux. Pour C quatre, on pose u égale un plus tangente x, dont la dérivée est un sur cosinus carré : c'est une forme u prime sur u, et l'intégrale vaut logarithme de deux.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre : l'ordre de bataille, en quatre temps.

Un, simplifier : utiliser la parité ou la période, développer, séparer une fraction.

Deux, reconnaître : le tableau des primitives, et les formes u prime u puissance n, u prime sur u, u prime e puissance u, et u prime sur un plus u au carré.

Trois, transformer : intégration par parties pour un produit, éléments simples, linéarisation, ou changement de variable.

Quatre, contrôler : le signe, un encadrement, dériver la primitive, et vérifier les cas particuliers.
