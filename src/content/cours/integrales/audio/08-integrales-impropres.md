---
source: c32a2ebe71cf1835b4c08f79195831870fa3845c
---

## Deux situations nouvelles

Jusqu'ici, on intégrait une fonction continue sur un segment, de a à b : un intervalle fermé et borné. Deux situations sortent de ce cadre, et reviennent sans cesse en probabilités et en traitement du signal.

Première situation : une borne infinie. Par exemple, l'intégrale de zéro à plus l'infini de e puissance moins t, pour la loi exponentielle, ou l'intégrale de moins l'infini à plus l'infini de e puissance moins t au carré sur deux, pour la loi normale.

Deuxième situation : une fonction non bornée près d'une borne. Par exemple, l'intégrale de zéro à un de un sur racine de t, où un sur racine de t tend vers plus l'infini quand t tend vers zéro.

Une aire infiniment longue, ou infiniment haute, peut-elle être finie ? Parfois oui, parfois non. Ce chapitre explique comment le savoir.

## Définition

Définition : l'intégrale impropre, qu'on appelle aussi intégrale généralisée. Soit f une fonction continue sur l'intervalle de a à plus l'infini. On dit que l'intégrale de a à plus l'infini de f converge si la limite, quand X tend vers plus l'infini, de l'intégrale de a à X de f, existe et est finie. L'intégrale vaut alors cette limite. Sinon, on dit qu'elle diverge. De même, pour f continue sur l'intervalle de a à b, ouvert en a, où se trouve le problème : l'intégrale de a à b de f est la limite, quand epsilon tend vers a par la droite, de l'intégrale de epsilon à b de f.

Un exemple : une aire infinie, mais finie. L'intégrale de zéro à plus l'infini de e puissance moins t est la limite du crochet de moins e puissance moins t entre zéro et X, c'est-à-dire la limite de un moins e puissance moins X. Elle vaut un. Le domaine sous la courbe est infiniment long, mais il s'amincit assez vite pour que son aire soit finie : elle vaut un. C'est ce qui fait de e puissance moins t, pour t positif, une densité de probabilité : celle de la loi exponentielle de paramètre un.

Un exemple : une divergence. L'intégrale de un à plus l'infini de un sur t est la limite de logarithme de X, qui vaut plus l'infini. Pourtant, un sur t tend vers zéro : la fonction tend vers zéro, mais pas assez vite.

Attention : « f tend vers zéro » ne suffit pas. Le fait que f de t tende vers zéro quand t tend vers plus l'infini ne garantit jamais la convergence de l'intégrale jusqu'à l'infini. Le contre-exemple un sur t est à retenir.

Définition : deux bornes impropres. Quand les deux bornes posent problème, par exemple de moins l'infini à plus l'infini, on coupe en un point c quelconque. L'intégrale converge si et seulement si les deux morceaux, de moins l'infini à c et de c à plus l'infini, convergent séparément.

Attention : ne pas faire tendre les deux bornes ensemble. L'intégrale de moins X à X de t vaut zéro pour tout X, et pourtant l'intégrale de moins l'infini à plus l'infini de t diverge : chacun des deux morceaux est infini.

## Les intégrales de référence

À retenir : les intégrales de Riemann. Pour alpha réel, l'intégrale de un à plus l'infini de un sur t puissance alpha converge si et seulement si alpha est strictement plus grand que un. Et l'intégrale de zéro à un de un sur t puissance alpha converge si et seulement si alpha est strictement plus petit que un. Quand elles convergent, la première vaut un sur alpha moins un, et la seconde vaut un sur un moins alpha.

Démonstration. Pour alpha différent de un, une primitive de t puissance moins alpha est t puissance un moins alpha, sur un moins alpha. En plus l'infini, t puissance un moins alpha tend vers zéro si l'exposant un moins alpha est négatif, c'est-à-dire si alpha est plus grand que un ; et vers plus l'infini si alpha est plus petit que un. En zéro, c'est l'inverse : t puissance un moins alpha tend vers zéro si alpha est plus petit que un, et vers plus l'infini si alpha est plus grand que un. Enfin, pour alpha égale un, la primitive est le logarithme, qui tend vers plus l'infini en plus l'infini, et vers moins l'infini en zéro : il y a divergence des deux côtés.

Remarque : un moyen mnémotechnique. En plus l'infini, il faut que la fonction descende vite : l'exposant doit être plus grand que un. Un sur t au carré, oui ; un sur racine de t, non. En zéro, il faut qu'elle monte lentement : l'exposant doit être plus petit que un. Un sur racine de t, oui ; un sur t au carré, non. Et un sur t est toujours du mauvais côté.

Propriété : d'autres références. L'intégrale de zéro à plus l'infini de e puissance moins lambda t vaut un sur lambda, pour lambda positif. L'intégrale de zéro à un du logarithme vaut moins un : elle converge, bien que le logarithme tende vers moins l'infini en zéro. Et l'intégrale de moins l'infini à plus l'infini de e puissance moins t au carré vaut racine de pi : c'est l'intégrale de Gauss, admise ici. On en déduit que l'intégrale sur tous les réels de un sur racine de deux pi, fois e puissance moins t au carré sur deux, vaut un, pour la loi normale.

## Critères de comparaison

Le plus souvent, on ne sait pas calculer l'intégrale ; on veut seulement savoir si elle converge. On la compare alors à une intégrale de référence. Ces critères ne valent que pour des fonctions positives, au voisinage du point qui pose problème.

Théorème : la comparaison. Soient f et g continues sur l'intervalle de a à plus l'infini, avec f comprise entre zéro et g. Si l'intégrale de g converge, alors l'intégrale de f converge. Et si l'intégrale de f diverge, alors l'intégrale de g diverge.

Théorème : les équivalents. Soient f et g positives sur l'intervalle de a à plus l'infini, avec f équivalente à g quand t tend vers plus l'infini. Alors leurs intégrales jusqu'à plus l'infini sont de même nature : toutes deux convergentes, ou toutes deux divergentes.

Les mêmes énoncés valent en une borne finie où la fonction n'est pas bornée.

Un exemple par comparaison : l'intégrale de un à plus l'infini de sinus carré de t sur t au carré. Cette fonction est comprise entre zéro et un sur t au carré, dont l'intégrale converge, car alpha vaut deux, plus grand que un. Donc l'intégrale converge.

Des exemples par équivalent. L'intégrale de un à plus l'infini de t plus trois sur t au cube plus un : en plus l'infini, la fonction est équivalente à t sur t au cube, c'est-à-dire un sur t au carré, qui est positif. Elle converge. L'intégrale de zéro à un de un sur sinus t : en zéro, sinus t est équivalent à t, donc un sur sinus t est équivalent à un sur t, positif. Elle diverge.

Un exemple : exponentielle contre puissance. L'intégrale de zéro à plus l'infini de t au cube e puissance moins t. Par croissances comparées, t au carré fois t au cube e puissance moins t, c'est-à-dire t puissance cinq e puissance moins t, tend vers zéro. Donc, pour t assez grand, t au cube e puissance moins t est inférieur à un sur t au carré, et l'intégrale converge. Elle vaut d'ailleurs factorielle trois, c'est-à-dire six : c'est la fonction Gamma, car l'intégrale de zéro à plus l'infini de t puissance n e puissance moins t vaut factorielle n.

## Convergence absolue

Quand f change de signe sans arrêt, comme sinus t sur t, les critères précédents ne s'appliquent pas directement. On étudie alors la valeur absolue de f.

Théorème : la convergence absolue entraîne la convergence. Si l'intégrale de a à plus l'infini de la valeur absolue de f converge, alors l'intégrale de f converge : on dit qu'elle est absolument convergente. Et la valeur absolue de l'intégrale de f est inférieure ou égale à l'intégrale de la valeur absolue de f.

Un exemple d'application : l'intégrale de un à plus l'infini de cosinus t sur t au carré. La valeur absolue de la fonction est majorée par un sur t au carré. Donc l'intégrale converge absolument, et donc elle converge.

Remarque : une subtilité célèbre. L'intégrale de un à plus l'infini de sinus t sur t converge, ce qu'une intégration par parties permet de montrer. Mais elle ne converge pas absolument : l'intégrale de la valeur absolue de sinus t sur t vaut plus l'infini. Les oscillations positives et négatives se compensent juste assez. On dit qu'elle est semi-convergente. Cette intégrale, celle du sinus cardinal, apparaît en traitement du signal ; on montre que l'intégrale de zéro à plus l'infini de sinus t sur t vaut pi sur deux.

## Lien avec les probabilités

Les densités de probabilité sont le premier usage des intégrales impropres en école d'ingénieur ; voir le cours de probabilités, au chapitre sur les variables aléatoires continues.

Un exemple : l'espérance de la loi exponentielle. Pour une variable X de densité lambda e puissance moins lambda t, pour t positif, l'espérance est l'intégrale de zéro à plus l'infini de t fois lambda e puissance moins lambda t. On fait une intégration par parties sur l'intervalle de zéro à X, avec u égale t et v égale moins e puissance moins lambda t. On obtient moins X e puissance moins lambda X, plus un moins e puissance moins lambda X, sur lambda. Quand X tend vers plus l'infini, cela tend vers un sur lambda : l'espérance vaut un sur lambda.

Attention : faire l'intégration par parties sur un segment. Pour une intégrale impropre, on fait l'intégration par parties, ou le changement de variable, sur l'intervalle de a à X, puis on passe à la limite. Écrire directement le crochet jusqu'à plus l'infini est accepté si l'on sait que chaque terme a une limite finie, mais c'est là que se glissent les erreurs.

## Exercices

Premier exercice, de niveau facile : des calculs directs. Étudier, et calculer si possible, quatre intégrales : de un à plus l'infini de un sur t au cube ; de zéro à quatre de un sur racine de t ; de zéro à un de un sur t au cube ; et de zéro à plus l'infini de e puissance moins deux t. Mettez sur pause pour chercher.

La méthode : reconnaître une intégrale de Riemann, regarder l'exposant et le côté du problème, puis calculer avec une primitive. Pour la première, alpha vaut trois, plus grand que un, en plus l'infini : elle converge, et vaut un demi. Pour la deuxième, alpha vaut un demi, plus petit que un, en zéro : elle converge, et vaut quatre. Pour la troisième, alpha vaut trois, en zéro : elle diverge. La quatrième vaut un demi.

Deuxième exercice, de niveau moyen : comparaison et équivalents. Déterminer la nature de quatre intégrales : de un à plus l'infini de un sur racine de t au cube plus t ; de un à plus l'infini de logarithme de t sur t ; de zéro à un de un sur racine de t fois un plus t ; et de deux à plus l'infini de un sur t au carré moins un. Mettez sur pause pour chercher.

La méthode : chercher un équivalent simple au point qui pose problème, ou une minoration, et comparer à une intégrale de Riemann. Pour la première, la fonction est équivalente à un sur t puissance trois demis : alpha vaut trois demis, elle converge. Pour la deuxième, dès que t dépasse e, logarithme de t sur t est supérieur à un sur t, dont l'intégrale diverge : elle diverge. On le voit aussi directement, car la primitive, logarithme de t au carré sur deux, tend vers l'infini. Pour la troisième, en zéro, la fonction est équivalente à un sur racine de t : elle converge, et vaut pi sur deux avec le changement t égale u au carré. Pour la quatrième, la fonction est équivalente à un sur t au carré : elle converge, et avec les éléments simples, elle vaut logarithme de trois sur deux.

Troisième exercice, de niveau moyen : la loi exponentielle. Vérifier que f de t égale lambda e puissance moins lambda t, sur l'intervalle de zéro à plus l'infini, avec lambda positif, est une densité. Puis calculer la probabilité que X soit plus grand que a, c'est-à-dire l'intégrale de a à plus l'infini de f, pour a positif. Mettez sur pause pour chercher.

La méthode : une densité doit être positive et d'intégrale égale à un. Ici, f est positive, et son intégrale est la limite de un moins e puissance moins lambda X, qui vaut un : c'est bien une densité. La probabilité que X dépasse a est la limite du crochet de moins e puissance moins lambda t entre a et X : elle vaut e puissance moins lambda a.

Quatrième exercice, de niveau difficile : la fonction Gamma. Soit I n l'intégrale de zéro à plus l'infini de t puissance n e puissance moins t. Justifier la convergence, puis montrer que I n égale n fois I n moins un, et en déduire que I n vaut factorielle n. Mettez sur pause pour chercher.

La méthode. Pour la convergence : la fonction est continue sur l'intervalle, et t au carré fois t puissance n e puissance moins t tend vers zéro ; donc, pour t assez grand, la fonction est majorée par un sur t au carré. Pour la relation, on fait une intégration par parties sur l'intervalle de zéro à X, avec u égale t puissance n et v égale moins e puissance moins t. Le crochet vaut moins X puissance n e puissance moins X, qui tend vers zéro, et il reste n fois l'intégrale de t puissance n moins un e puissance moins t : donc I n égale n I n moins un. Comme I zéro vaut un, on obtient I n égale n fois n moins un, et ainsi de suite jusqu'à un, c'est-à-dire factorielle n.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

La définition : l'intégrale de a à plus l'infini de f est la limite, quand X tend vers plus l'infini, de l'intégrale de a à X de f. Elle converge si cette limite est finie.

Riemann en plus l'infini : l'intégrale de un à plus l'infini de un sur t puissance alpha converge si et seulement si alpha est plus grand que un ; elle vaut alors un sur alpha moins un.

Riemann en zéro : l'intégrale de zéro à un de un sur t puissance alpha converge si et seulement si alpha est plus petit que un ; elle vaut alors un sur un moins alpha.

La comparaison, pour f et g positives : si f est entre zéro et g, et si l'intégrale de g converge, alors celle de f converge ; et si f est équivalente à g, les deux intégrales sont de même nature.

La convergence absolue : si l'intégrale de la valeur absolue de f converge, alors l'intégrale de f converge.

Et les références : l'intégrale de zéro à plus l'infini de e puissance moins lambda t vaut un sur lambda ; celle de t puissance n e puissance moins t vaut factorielle n ; et l'intégrale sur tous les réels de e puissance moins t au carré vaut racine de pi.
