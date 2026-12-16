---
source: b07431a7fc6ff46c5d276ed2e81573a62214654f
---

## Ce que l’on sait toujours faire

Pour une fonction quelconque, il n'existe pas toujours de primitive explicite. Mais il y a des familles pour lesquelles une méthode systématique aboutit à coup sûr. Les plus importantes sont les fractions rationnelles, c'est-à-dire les quotients de polynômes P de x sur Q de x, et les expressions en sinus et cosinus. Ce sont aussi celles qui apparaissent le plus souvent en pratique : les fonctions de transfert en automatique, la transformée de Laplace inverse, ou les calculs de puissance en électricité.

## Les éléments simples à intégrer

Toute fraction rationnelle se ramène à une somme de quatre types de termes, qu'on sait intégrer.

Premier type : un sur x moins a, dont une primitive est le logarithme de la valeur absolue de x moins a.

Deuxième type : un sur x moins a puissance n, pour n supérieur ou égal à deux. Une primitive est moins un, sur n moins un fois x moins a puissance n moins un.

Troisième type : un sur x moins p au carré plus q au carré. Une primitive est un sur q fois arc tangente de x moins p sur q.

Quatrième type : deux fois x moins p, sur x moins p au carré plus q au carré. Une primitive est le logarithme de x moins p au carré plus q au carré.

## Décomposer une fraction rationnelle

Méthode : pour intégrer P sur Q, on suit cinq étapes.

Un : si le degré de P est supérieur ou égal au degré de Q, on fait la division euclidienne. P sur Q s'écrit alors E plus R sur Q, où E est un polynôme, la partie entière, et où le degré de R est strictement inférieur à celui de Q.

Deux : on factorise Q en facteurs de la forme x moins a puissance k, et en trinômes sans racine réelle, de la forme x au carré plus b x plus c, avec un discriminant négatif.

Trois : on écrit la forme de la décomposition. Chaque facteur simple x moins a donne un terme A sur x moins a. Chaque facteur x moins a puissance k donne k termes : A un sur x moins a, plus A deux sur x moins a au carré, et ainsi de suite jusqu'à A k sur x moins a puissance k. Et chaque trinôme irréductible donne un terme B x plus C, sur ce trinôme.

Quatre : on trouve les coefficients, par la méthode du cache, par des valeurs particulières, par une limite en l'infini, ou par identification.

Cinq : on intègre chaque terme.

### Pôles simples : la méthode du cache

Un exemple avec deux pôles simples. On décompose x plus cinq, sur x moins un fois x plus deux, en A sur x moins un, plus B sur x plus deux.

Pour trouver A, on multiplie les deux membres par x moins un, puis on pose x égale un. À gauche, il reste x plus cinq sur x plus deux, évalué en un. À droite, il ne reste que A, car le terme en B est multiplié par x moins un, qui vaut zéro. On trouve A égale six tiers, soit deux. De même, B est la valeur de x plus cinq sur x moins un en x égale moins deux : trois sur moins trois, soit moins un.

Une primitive est donc deux logarithme de la valeur absolue de x moins un, moins logarithme de la valeur absolue de x plus deux.

Remarque : pourquoi « cache » ? En pratique, on cache du doigt le facteur x moins un dans le dénominateur de la fraction de départ, et on évalue ce qui reste en x égale un. C'est rapide, et sans calcul de système.

Remarque : toujours vérifier. On réduit au même dénominateur : deux fois x plus deux, moins x moins un, donne bien x plus cinq. Autre vérification rapide : la limite en plus l'infini de x fois P sur Q vaut la somme des coefficients des termes en un sur x moins a. Ici, un égale deux moins un : c'est correct.

### Pôle double

Un exemple avec un pôle double. On décompose un sur x fois x moins un au carré, en A sur x, plus B sur x moins un, plus C sur x moins un au carré.

Le cache en x égale zéro donne A égale un sur zéro moins un au carré, soit un. Le cache de x moins un au carré, en x égale un, donne C égale un. Pour B, on multiplie par x et on fait tendre x vers plus l'infini : à gauche, la fraction tend vers zéro ; à droite, on obtient A plus B. Donc B égale moins A, soit moins un.

Une primitive est donc logarithme de la valeur absolue de x, moins logarithme de la valeur absolue de x moins un, moins un sur x moins un.

### Facteur du second degré irréductible

Un exemple avec un trinôme sans racine réelle : la primitive de un sur x au carré plus deux x plus cinq. Le discriminant, quatre moins vingt, est négatif. La forme canonique est x plus un au carré, plus quatre, c'est-à-dire plus deux au carré. Une primitive est donc un demi d'arc tangente de x plus un sur deux.

Un exemple avec un numérateur du premier degré : la primitive de x plus trois, sur x au carré plus deux x plus cinq. On fait apparaître au numérateur la dérivée du dénominateur, deux x plus deux : x plus trois égale un demi de deux x plus deux, plus deux. La fraction se coupe alors en deux termes. Le premier, un demi de deux x plus deux sur le trinôme, est une forme u prime sur u. Le second, deux sur x plus un au carré plus quatre, donne une arc tangente. Une primitive est un demi de logarithme de x au carré plus deux x plus cinq, plus arc tangente de x plus un sur deux.

### Avec division euclidienne

Un exemple où le degré du numérateur est trop grand : x au cube plus un, sur x au carré moins un. Le degré de P, trois, est supérieur à deux. La division donne x au cube plus un égale x fois x au carré moins un, plus x plus un. La fraction vaut donc x, plus x plus un sur x moins un fois x plus un, c'est-à-dire x plus un sur x moins un. La simplification par x plus un est un cadeau : il faut toujours regarder si le numérateur et le dénominateur ont une racine commune. Une primitive est x au carré sur deux, plus logarithme de la valeur absolue de x moins un.

## Trigonométrie : linéariser

Pour intégrer un produit ou une puissance de sinus et cosinus, on les transforme en somme de cosinus de k x et de sinus de k x, qui s'intègrent directement.

Propriété : les formules de linéarisation. Cosinus carré de x égale un plus cosinus de deux x, sur deux. Sinus carré de x égale un moins cosinus de deux x, sur deux. Sinus x cosinus x égale sinus de deux x sur deux. Pour les produits : cosinus a cosinus b égale cosinus de a moins b plus cosinus de a plus b, le tout sur deux. Sinus a sinus b égale cosinus de a moins b moins cosinus de a plus b, sur deux. Et sinus a cosinus b égale sinus de a plus b plus sinus de a moins b, sur deux.

Un exemple : l'énergie d'une sinusoïde. L'intégrale de zéro à deux pi de sinus carré de x, après linéarisation, vaut pi. La moyenne de sinus carré sur une période vaut donc un demi : c'est l'origine du racine de deux dans la valeur efficace.

Un exemple : l'orthogonalité. Pour des entiers positifs m et n différents, l'intégrale de zéro à deux pi de cosinus de m x fois cosinus de n x vaut zéro. En effet, on la linéarise en un demi de l'intégrale de cosinus de m moins n fois x, plus cosinus de m plus n fois x, et chacun de ces cosinus s'intègre en zéro sur la période. Ce résultat est la clé des séries de Fourier : il permet d'isoler chaque coefficient.

### Puissances impaires

Avec une puissance impaire de sinus ou de cosinus, on garde un facteur de côté, et on exprime le reste grâce à sinus carré plus cosinus carré égale un. Cela fait apparaître une forme u prime u puissance n.

Un exemple : sinus cube de x. On écrit sinus cube comme sinus x fois un moins cosinus carré, c'est-à-dire sinus x moins sinus x cosinus carré x. Avec u égale cosinus x, une primitive est moins cosinus x plus cosinus cube de x sur trois.

## Le changement t = tan(x/2) || Le changement t égale tangente de x sur deux

Quand rien d'autre ne marche, le changement t égale tangente de x sur deux transforme toute fraction rationnelle en sinus x et cosinus x en une fraction rationnelle en t.

Propriété : les formules en t égale tangente de x sur deux. Cosinus x égale un moins t au carré, sur un plus t au carré. Sinus x égale deux t sur un plus t au carré. Et d x égale deux d t sur un plus t au carré.

Un exemple : l'intégrale de zéro à pi sur deux de un sur deux plus cosinus x. Les bornes deviennent t égale tangente de zéro, soit zéro, et t égale tangente de pi sur quatre, soit un. Après remplacement et simplification, on obtient l'intégrale de zéro à un de deux d t sur trois plus t au carré. C'est une arc tangente : deux sur racine de trois, fois arc tangente de t sur racine de trois. Entre zéro et un, cela donne deux sur racine de trois fois pi sur six, soit pi sur trois racine de trois.

Remarque : un aperçu des règles de Bioche. Le changement tangente de x sur deux marche toujours, mais donne souvent des calculs lourds. Les règles de Bioche proposent un changement plus simple, en regardant l'élément différentiel oméga égale f de x d x. Si oméga est invariant quand on remplace x par moins x, on pose t égale cosinus x. S'il est invariant quand on remplace x par pi moins x, on pose t égale sinus x. Et s'il est invariant quand on remplace x par pi plus x, on pose t égale tangente x. Par exemple, pour sinus x sur un plus cosinus carré x, d x : remplacer x par moins x donne moins sinus x sur un plus cosinus carré, fois moins d x, ce qui est identique. On pose donc t égale cosinus x.

## Exercices

Premier exercice, de niveau facile : des éléments simples. Calculer l'intégrale de deux à trois de un sur x au carré moins un. Mettez sur pause pour chercher.

La méthode : factoriser le dénominateur en x moins un fois x plus un, puis trouver les coefficients par le cache, en un et en moins un. On obtient un demi sur x moins un, moins un demi sur x plus un. On intègre avec des logarithmes, et on trouve un demi de logarithme de trois demis.

Deuxième exercice, de niveau moyen : trois pôles simples. Donner une primitive de deux x au carré plus un, sur x fois x moins un fois x plus un. Mettez sur pause pour chercher.

La méthode : écrire A sur x plus B sur x moins un plus C sur x plus un, et trouver chaque coefficient par le cache. On trouve A égale moins un, B égale trois demis, et C égale trois demis. On vérifie par la limite : A plus B plus C vaut deux, le coefficient dominant du numérateur. Une primitive est moins logarithme de la valeur absolue de x, plus trois demis du logarithme de la valeur absolue de x au carré moins un.

Troisième exercice, de niveau moyen : un trinôme irréductible. Calculer l'intégrale de zéro à un de deux x plus un, sur x au carré plus un ; puis l'intégrale de un à trois de un sur x au carré moins deux x plus cinq. Mettez sur pause pour chercher.

La méthode. Pour la première, on coupe la fraction en deux x sur x au carré plus un, une forme u prime sur u, plus un sur x au carré plus un, une arc tangente. Le résultat est logarithme de deux plus pi sur quatre. Pour la seconde, on met le trinôme sous forme canonique : x moins un au carré, plus quatre. Une primitive est un demi d'arc tangente de x moins un sur deux, et l'intégrale vaut un demi de pi sur quatre, soit pi sur huit.

Quatrième exercice, de niveau moyen : une linéarisation. Calculer l'intégrale de zéro à pi de cosinus puissance quatre de x, avec l'indication que cosinus puissance quatre est le carré de cosinus carré. Mettez sur pause pour chercher.

La méthode : linéariser cosinus carré, élever au carré, puis linéariser à nouveau le cosinus carré de deux x qui apparaît. On obtient cosinus puissance quatre égale trois huitièmes, plus cosinus de deux x sur deux, plus cosinus de quatre x sur huit. Sur l'intervalle de zéro à pi, les cosinus s'intègrent en zéro : l'intégrale vaut trois pi sur huit.

Cinquième exercice, de niveau difficile : un pôle double et une division. Calculer l'intégrale de deux à trois de x au cube sur x moins un au carré. Mettez sur pause pour chercher.

La méthode : d'abord la division euclidienne par x moins un au carré. Elle donne un quotient x plus deux et un reste trois x moins deux. Ensuite, on écrit trois x moins deux comme trois fois x moins un, plus un, ce qui décompose le reste en trois sur x moins un plus un sur x moins un au carré. On intègre chaque terme entre deux et trois : le résultat est cinq plus trois logarithme de deux.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

La forme de la décomposition : un facteur x moins a donne A sur x moins a ; un facteur x moins a au carré donne A un sur x moins a, plus A deux sur x moins a au carré ; et un trinôme à discriminant négatif donne B x plus C sur ce trinôme.

La méthode du cache : A est la valeur en x égale a de la fraction dont on a retiré le facteur x moins a du dénominateur.

Le trinôme irréductible : une primitive de un sur x moins p au carré plus q au carré est un sur q fois arc tangente de x moins p sur q.

La linéarisation : cosinus carré égale un plus cosinus de deux x, sur deux ; sinus carré égale un moins cosinus de deux x, sur deux.

Et le changement t égale tangente de x sur deux : cosinus x égale un moins t au carré sur un plus t au carré ; sinus x égale deux t sur un plus t au carré ; et d x égale deux d t sur un plus t au carré.
