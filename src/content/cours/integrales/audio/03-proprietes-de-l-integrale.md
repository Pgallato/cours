---
source: eda8e88d0cb4dac2c6ba0bea0498f674a83cb37c
---

## Pourquoi des propriétés

Les propriétés de ce chapitre servent à deux choses. D'abord à calculer : découper une intégrale, la simplifier, ou même la trouver nulle sans calcul grâce à une symétrie. Ensuite à estimer : beaucoup d'intégrales n'ont pas de primitive explicite, mais on peut toujours les encadrer. Dans toute la suite, f et g sont des fonctions continues, ou continues par morceaux, sur les intervalles considérés.

## Linéarité

Propriété : la linéarité. Pour tous réels lambda et mu, l'intégrale de a à b de lambda f plus mu g est égale à lambda fois l'intégrale de f, plus mu fois l'intégrale de g, entre les mêmes bornes.

C'est ce qui permet d'intégrer un polynôme terme à terme, ou de sortir une constante de l'intégrale.

Attention : l'intégrale d'un produit n'est pas le produit des intégrales. L'intégrale de zéro à un de x fois x vaut un tiers, alors que le produit de l'intégrale de zéro à un de x par elle-même vaut un quart. De même, l'intégrale d'un quotient f sur g n'est pas le quotient des intégrales. Pour un produit, il faudra des outils spécifiques : la reconnaissance de forme, au chapitre 4, ou l'intégration par parties, au chapitre 5.

## Chasles et bornes échangées

Définition : les conventions. Pour donner un sens à l'intégrale de a à b quand a est supérieur ou égal à b, on pose deux règles. L'intégrale de a à a vaut zéro. Et l'intégrale de b à a est l'opposée de l'intégrale de a à b. Ces conventions sont cohérentes avec la formule F de b moins F de a.

Propriété : la relation de Chasles. Pour tous points a, b et c de l'intervalle, dans n'importe quel ordre, l'intégrale de a à b de f plus l'intégrale de b à c de f égale l'intégrale de a à c de f.

Un exemple : une fonction définie par morceaux. Soit f de x égale x si x est inférieur ou égal à un, et deux moins x si x est supérieur à un : c'est une sorte de tente. Pour calculer son intégrale de zéro à trois, on coupe en un. L'intégrale de zéro à un de x vaut un demi. L'intégrale de un à trois de deux moins x se calcule avec la primitive deux x moins x au carré sur deux : elle vaut trois demis moins trois demis, c'est-à-dire zéro. Au total, l'intégrale vaut un demi. Sur l'intervalle de un à trois, la partie positive, de un à deux, et la partie négative, de deux à trois, se compensent.

Un autre exemple : intégrer une valeur absolue. Pour l'intégrale de moins un à deux de la valeur absolue de x, on coupe là où l'expression dans la valeur absolue change de signe, c'est-à-dire en zéro. De moins un à zéro, on intègre moins x, ce qui donne un demi. De zéro à deux, on intègre x, ce qui donne deux. Au total : cinq demis.

## Positivité et croissance

Propriété : la positivité. Si a est inférieur ou égal à b et si f est positive sur l'intervalle de a à b, alors l'intégrale de a à b de f est positive. Si de plus f est continue et que son intégrale est nulle, alors f est nulle sur tout l'intervalle.

Propriété : la croissance. Si a est inférieur ou égal à b et si f est inférieure ou égale à g sur l'intervalle, alors l'intégrale de a à b de f est inférieure ou égale à l'intégrale de a à b de g.

Attention : les bornes doivent être dans le bon ordre. Toutes ces inégalités supposent a inférieur ou égal à b. Si les bornes sont inversées, les inégalités s'inversent aussi. Par exemple, l'intégrale de un à zéro de x au carré vaut moins un tiers, qui est négatif, alors que x au carré est positif.

Propriété : l'inégalité triangulaire. Si a est inférieur ou égal à b, la valeur absolue de l'intégrale de a à b de f est inférieure ou égale à l'intégrale de a à b de la valeur absolue de f. Si de plus la valeur absolue de f est majorée par M sur l'intervalle, alors la valeur absolue de l'intégrale est au plus M fois b moins a.

Un exemple : encadrer une intégrale qu'on ne sait pas calculer. L'intégrale I de zéro à un de e puissance moins x au carré n'a pas de primitive explicite. Sur l'intervalle de zéro à un, x au carré est entre zéro et un, donc e puissance moins x au carré est entre e puissance moins un et un. Par croissance, I est comprise entre e puissance moins un, environ 0,367, et un.

On fait mieux en remarquant que x au carré est inférieur ou égal à x sur cet intervalle. Alors e puissance moins x au carré est supérieur ou égal à e puissance moins x, donc I est au moins l'intégrale de zéro à un de e puissance moins x, qui vaut un moins e puissance moins un, environ 0,632. La vraie valeur est 0,7468.

## Valeur moyenne

Définition : la valeur moyenne. La valeur moyenne de f sur l'intervalle de a à b, avec a strictement plus petit que b, est mu égale un sur b moins a, fois l'intégrale de a à b de f. C'est la hauteur du rectangle de base l'intervalle de a à b qui a la même aire que le domaine sous la courbe.

Théorème : inégalité et égalité de la moyenne. Si f est comprise entre m et M sur l'intervalle, alors sa valeur moyenne mu est aussi comprise entre m et M. Et si f est continue, elle atteint sa valeur moyenne : il existe un point c de l'intervalle tel que f de c égale mu.

Un exemple : la moyenne d'un signal. La valeur moyenne du sinus sur l'intervalle de zéro à pi est un sur pi fois l'intégrale du sinus de zéro à pi, c'est-à-dire deux sur pi, environ 0,64. Sur une période entière, de zéro à deux pi, elle est nulle. C'est pour cela qu'on mesure une tension alternative par sa valeur efficace, qu'on verra au chapitre 9, et non par sa moyenne.

Remarque : moyenne discrète et moyenne continue. La somme de Riemann un sur n fois la somme des f de x k est la moyenne de n valeurs de f régulièrement espacées. Quand n tend vers l'infini, elle tend vers un sur b moins a fois l'intégrale de f. La valeur moyenne d'une fonction est donc la limite des moyennes de ses valeurs.

## Parité et périodicité

Propriété : les fonctions paires et impaires. Sur un intervalle symétrique, de moins a à a, il y a deux cas. Si f est paire, c'est-à-dire si f de moins x égale f de x, l'intégrale de moins a à a vaut deux fois l'intégrale de zéro à a. Si f est impaire, c'est-à-dire si f de moins x égale moins f de x, l'intégrale de moins a à a vaut zéro.

La figure de cette partie montre une fonction impaire : les aires de part et d'autre de zéro sont opposées, l'une positive, l'autre négative, et elles s'annulent.

Un exemple : zéro sans calcul. L'intégrale de moins pi à pi de x au cube fois cosinus de x vaut zéro, car x au cube est impaire, le cosinus est pair, et leur produit est impair. Autre cas : l'intégrale de moins un à un de x puissance cinq plus trois x au carré moins sinus de x. Les termes impairs, x puissance cinq et sinus, disparaissent. Il reste l'intégrale de trois x au carré, qui vaut deux fois l'intégrale de zéro à un de trois x au carré, c'est-à-dire deux.

Propriété : les fonctions périodiques. Si f est périodique de période T, l'intégrale sur une période ne dépend pas de l'endroit où elle commence : l'intégrale de a à a plus T de f est égale à l'intégrale de zéro à T de f, pour tout a. C'est pour cela qu'en traitement du signal, on choisit librement l'intervalle d'intégration, de moins T sur deux à T sur deux, ou de zéro à T, dans les coefficients de Fourier.

## Exercices

Premier exercice, de niveau facile : Chasles et valeur absolue. Calculer l'intégrale de zéro à trois de la valeur absolue de x moins un, et l'intégrale de zéro à deux pi de la valeur absolue du sinus. Mettez sur pause pour chercher.

La méthode : couper l'intervalle là où l'expression dans la valeur absolue change de signe, puis intégrer chaque morceau sans valeur absolue. Pour la première, on coupe en un : de zéro à un, on intègre un moins x, ce qui donne un demi ; de un à trois, on intègre x moins un, ce qui donne deux. Le total vaut cinq demis. Pour la seconde, on coupe en pi : l'intégrale du sinus de zéro à pi vaut deux, et on retranche l'intégrale de pi à deux pi, qui vaut moins deux. Le total vaut quatre.

Deuxième exercice, de niveau facile : les symétries. Calculer l'intégrale de moins deux à deux de x au cube moins quatre x plus un, et l'intégrale de moins pi sur deux à pi sur deux de x au carré sinus de x, sur un plus x puissance quatre. Mettez sur pause pour chercher.

La méthode : repérer les parties impaires, qui donnent zéro sur un intervalle symétrique. Dans la première, x au cube moins quatre x est impaire : il reste l'intégrale de la constante un de moins deux à deux, qui vaut quatre. Dans la seconde, le numérateur x au carré sinus de x est impair, comme produit d'une fonction paire par une fonction impaire, et le dénominateur est pair. La fonction est donc impaire, et l'intégrale est nulle. Inutile de chercher une primitive.

Troisième exercice, de niveau moyen : un encadrement. Montrer que l'intégrale de zéro à un de un sur un plus x au cube est comprise entre un demi et un. Puis améliorer la borne inférieure, en utilisant le fait que x au cube est inférieur ou égal à x sur l'intervalle de zéro à un. Mettez sur pause pour chercher.

La méthode : encadrer la fonction, puis intégrer l'encadrement par croissance. Sur l'intervalle, un plus x au cube est entre un et deux, donc son inverse est entre un demi et un, et l'intégrale aussi. Ensuite, comme x au cube est au plus x, un sur un plus x au cube est au moins un sur un plus x. L'intégrale est donc au moins l'intégrale de zéro à un de un sur un plus x, qui vaut logarithme de deux, environ 0,693. La vraie valeur est environ 0,8356.

Quatrième exercice, de niveau moyen : la valeur moyenne. Calculer la valeur moyenne de f de x égale x au carré sur l'intervalle de zéro à trois, puis trouver le point c où f de c est égal à cette moyenne. Mettez sur pause pour chercher.

La méthode : appliquer la définition, puis résoudre une équation. La moyenne vaut un tiers de l'intégrale de zéro à trois de x au carré, soit un tiers de neuf, c'est-à-dire trois. On cherche ensuite c entre zéro et trois tel que c au carré égale trois : c égale racine de trois, environ 1,73, qui est bien dans l'intervalle, comme le garantit l'égalité de la moyenne.

Cinquième exercice, de niveau difficile : une limite par encadrement. Soit I n l'intégrale de zéro à un de x puissance n sur un plus x. Montrer que I n est comprise entre zéro et un sur n plus un, et en déduire la limite de I n. Montrer aussi que la suite I n est décroissante. Mettez sur pause pour chercher.

La méthode. Sur l'intervalle de zéro à un, un plus x est entre un et deux, donc la fonction intégrée est comprise entre zéro et x puissance n. En intégrant, I n est entre zéro et l'intégrale de x puissance n, qui vaut un sur n plus un. Par le théorème des gendarmes, I n tend vers zéro. Pour la décroissance, on calcule la différence I n plus un moins I n : c'est l'intégrale de x puissance n fois x moins un, sur un plus x. Sur l'intervalle, x moins un est négatif, donc la fonction intégrée est négative, et la différence aussi : la suite décroît.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

La linéarité : l'intégrale de lambda f plus mu g vaut lambda fois l'intégrale de f, plus mu fois l'intégrale de g.

Chasles et les bornes : l'intégrale de a à b plus l'intégrale de b à c égale l'intégrale de a à c ; et échanger les bornes change le signe.

La croissance, pour a inférieur ou égal à b : si f est inférieure ou égale à g, l'intégrale de f est inférieure ou égale à celle de g ; et la valeur absolue de l'intégrale est au plus l'intégrale de la valeur absolue.

La valeur moyenne : mu égale un sur b moins a, fois l'intégrale de a à b de f.

La parité : pour f paire, l'intégrale de moins a à a vaut deux fois l'intégrale de zéro à a ; pour f impaire, elle vaut zéro.

Et la périodicité : l'intégrale de a à a plus T de f est égale à l'intégrale de zéro à T.
