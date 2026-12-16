---
source: e948a6b32a4dae7ef4f439df5c3fb0da3c3c4ce6
---

## Définition

Définition : la transformée de Fourier d'un signal non périodique x de t, notée F de x de t, peut s'écrire en fonction de la pulsation oméga : X de oméga égale l'intégrale de moins l'infini à plus l'infini de x de t, fois e puissance moins j oméga t, d t. Avec oméga égale deux pi f, on peut aussi l'écrire en fonction de la fréquence : X de f égale l'intégrale de moins l'infini à plus l'infini de x de t, fois e puissance moins j deux pi f t, d t.

Trois remarques. La transformation de Fourier concerne principalement les signaux non périodiques. Elle conduit à un spectre continu pour un signal non périodique, contrairement aux signaux périodiques, qui ont un spectre discontinu. Et la transformée de Fourier représente le comportement fréquentiel du signal : c'est une fonction de la fréquence f.

Une intuition : des raies qui se resserrent. Pour un signal périodique, le spectre est fait de raies espacées de f zéro, égale un sur T zéro, comme on l'a vu avec les séries de Fourier. Un signal non périodique est comme un signal dont la période serait infinie. Quand T zéro tend vers l'infini, l'écart f zéro entre les raies tend vers zéro : les raies se collent les unes aux autres et forment une courbe continue, X de f. La formule ressemble d'ailleurs à celle de C n, sans le un sur T zéro, et avec une fréquence f qui varie continûment au lieu de n f zéro. Comme les C n, X de f mesure combien le signal contient de la fréquence f, en module et en phase.

Attention : X de f ou X de oméga ? Les deux écritures décrivent la même chose, avec oméga égale deux pi f. La différence apparaît dans la transformée inverse : en oméga, il faut un facteur un sur deux pi devant l'intégrale ; en f, il n'y en a pas. Il faut choisir une variable au début d'un exercice et s'y tenir jusqu'au bout.

À retenir : l'existence. La transformée de Fourier existe si x de t est bornée et absolument intégrable, c'est-à-dire si l'intégrale de moins l'infini à plus l'infini de la valeur absolue de x de t est finie.

Un exemple : la transformée de Fourier d'une porte. Soit x de t égale A quand la valeur absolue de t est inférieure ou égale à tau sur deux, et nul ailleurs : c'est une porte d'amplitude A et de largeur tau. Avec le sinus cardinal du chapitre 1, sinc de x égale sinus x sur x, on trouve : X de f égale A tau, fois sinc de pi f tau.

Le détail du calcul, en quatre temps. D'abord, on ne garde que l'intervalle où x est non nul, de moins tau sur deux à tau sur deux, et l'on intègre l'exponentielle. Ensuite, on reconnaît un sinus grâce à la formule d'Euler : la différence des deux exponentielles fait apparaître sinus de pi f tau, et il reste A sinus de pi f tau sur pi f. Puis on fait apparaître le sinus cardinal en multipliant et en divisant par tau. Enfin, la lecture du résultat : en f égale zéro, X de zéro vaut A tau, c'est l'aire de la porte. En effet, en f égale zéro, la transformée vaut toujours l'intégrale de x de t. X de f s'annule quand pi f tau est un multiple de pi, soit en f égale k sur tau, pour k égale plus ou moins 1, plus ou moins 2, et ainsi de suite. Ici, X de f est réel, car la porte est paire.

La figure de cette partie montre la porte d'amplitude A entre moins tau sur deux et tau sur deux, et le module de sa transformée : un sinus cardinal de hauteur A tau en zéro, qui s'annule en plus ou moins un sur tau, plus ou moins deux sur tau, et ainsi de suite.

Remarque : court dans le temps, large en fréquence. Le premier zéro du spectre est en un sur tau : plus la porte est courte, plus son spectre est large. Une impulsion très brève contient beaucoup de fréquences. À la limite, l'impulsion de Dirac les contient toutes avec le même poids : la transformée de Fourier de delta de t vaut un.

## Module et phase

La transformée de Fourier est une fonction complexe. On peut l'écrire sous forme module et phase : X de f égale son module fois exponentielle de j grand phi de f. Ou sous forme partie réelle plus j fois partie imaginaire. Le module, ou amplitude, vaut racine de la partie réelle au carré plus la partie imaginaire au carré. La phase, ou argument, grand phi de f, vaut arc tangente de la partie imaginaire sur la partie réelle. Le module de X de f est appelé le spectre de x de t.

Un exemple : l'exponentielle décroissante, x de t égale e puissance moins a t fois u de t, avec a positif. On trouve X de f égale un sur a plus j deux pi f. Son module vaut un sur racine de a carré plus quatre pi carré f carré. Et sa phase vaut moins arc tangente de deux pi f sur a.

Le détail du calcul. Pour la transformée : x est nul pour t négatif, donc l'intégrale commence en zéro. On regroupe les deux exponentielles en e puissance moins a plus j deux pi f, fois t, et on intègre. Quand t tend vers l'infini, le module de cette exponentielle vaut e puissance moins a t, qui tend vers zéro : c'est là qu'on utilise a positif. Il reste la valeur en zéro, qui donne un sur a plus j deux pi f. Pour le module : le module d'un quotient est le quotient des modules, d'où un sur racine de a carré plus deux pi f au carré. Pour la phase : on multiplie haut et bas par le conjugué, a moins j deux pi f, pour séparer partie réelle et partie imaginaire. La partie réelle, a sur a carré plus quatre pi carré f carré, est positive, donc l'arc tangente s'applique directement, et la phase vaut moins arc tangente de deux pi f sur a. Application numérique, avec a égale 1 et f égale un sur deux pi, environ 0,16 hertz : X vaut un sur un plus j, soit 0,5 moins 0,5 j ; son module vaut un sur racine de deux, environ 0,707, et sa phase, moins pi sur quatre.

Le module vaut un sur a en f égale zéro, et décroît quand f augmente : ce signal contient surtout des basses fréquences.

## Transformée de Fourier inverse

Définition : la transformée de Fourier inverse permet de retrouver x de t à partir de sa transformée. En fréquence : x de t égale l'intégrale de moins l'infini à plus l'infini de X de f fois exponentielle de j deux pi f t, d f. Avec oméga égale deux pi f, on a f égale oméga sur deux pi, et d f égale d oméga sur deux pi. En pulsation, on obtient donc : x de t égale un sur deux pi, fois l'intégrale de X de oméga fois exponentielle de j oméga t, d oméga.

## Propriétés de la T.F.

La transformée de Fourier a neuf propriétés.

Un, la linéarité : pour tous réels a et b, la transformée de a x 1 plus b x 2 égale a X 1 de f plus b X 2 de f.

Deux, la translation temporelle : la transformée de x de t moins t zéro égale X de f fois e puissance moins j deux pi f t zéro.

Trois, la translation fréquentielle : la transformée de exponentielle de j deux pi f zéro t, fois x de t, égale X de f moins f zéro.

Quatre, le changement d'échelle temporelle : la transformée de x de a t égale un sur valeur absolue de a, fois X de f sur a, pour a non nul.

Cinq, la dérivation temporelle : la transformée de la dérivée n-ième de x égale j deux pi f, puissance n, fois X de f.

Six, la dérivation fréquentielle : la transformée de t fois x de t égale j fois la dérivée de X par rapport à f.

Sept, la convolution : la transformée d'un produit de convolution de x et y est le produit X de f fois Y de f ; et la transformée d'un produit simple x fois y est le produit de convolution de X et Y.

Huit, la transformée de l'impulsion de Dirac : F de delta de t égale un.

Neuf, la transformée du signal constant x de t égale un : F de un égale delta de t.

Un exemple : utiliser les propriétés au lieu de recalculer. On connaît la transformée de la porte x de t d'amplitude 1 et de largeur 1 : X de f égale sinc de pi f.

Premier cas, la porte retardée, y de t égale x de t moins 3. Par la propriété 2, Y de f égale sinc de pi f fois e puissance moins j six pi f. Le module est le même : retarder un signal ne change pas les fréquences qu'il contient, seulement leurs phases.

Deuxième cas, la porte comprimée, z de t égale x de deux t, de largeur un demi. Par la propriété 4 avec a égale 2, Z de f égale un demi sinc de pi f sur deux. Le premier zéro passe de f égale 1 à f égale 2 : un signal deux fois plus court a un spectre deux fois plus large.

Troisième cas, la convolution, propriété 7 : faire passer un signal dans un système, ce qui se calcule dans le temps par une convolution, revient en fréquence à une simple multiplication des spectres. C'est l'idée qui sera utilisée pour les filtres.

## Densité spectrale d'énergie

Définition : la densité spectrale d'énergie, ou D S E, d'un signal non périodique x de t, notée phi x x de f, est le module de X de f au carré. On peut aussi l'écrire phi x x de oméga égale le module de X de oméga au carré, avec oméga égale deux pi f.

On peut alors calculer l'énergie du signal contenue dans une bande de fréquence donnée. Delta E est l'intégrale de la densité spectrale d'énergie sur une bande de largeur delta f, centrée sur f zéro, c'est-à-dire de f zéro moins delta f sur deux à f zéro plus delta f sur deux. Rappelons que f égale oméga sur deux pi.

La figure montre le module d'un spectre continu : la bande de largeur delta f autour de f zéro représente l'énergie delta E contenue dans cette bande.

À retenir : l'énergie totale est l'intégrale de la densité spectrale d'énergie sur toutes les fréquences. E totale égale l'intégrale de moins l'infini à plus l'infini du module de X de f au carré, d f. En pulsation, c'est un sur deux pi fois l'intégrale du module de X de oméga au carré, d oméga.

## Théorème de Parseval-Plancherel

Dans le domaine temporel, l'énergie totale d'un signal non périodique x de t, à énergie finie, se calcule par l'intégrale de moins l'infini à plus l'infini du module de x de t au carré, d t.

Théorème de Parseval-Plancherel : l'énergie totale du signal est conservée dans le domaine fréquentiel. D'un côté, dans le domaine temporel, l'intégrale du module de x de t au carré, d t. De l'autre, dans le domaine fréquentiel, l'intégrale du module de X de f au carré, d f, ou encore un sur deux pi fois l'intégrale du module de X de oméga au carré, d oméga. Ces quantités sont égales.

Un exemple : vérifier Parseval. Soit x de t égale e puissance moins t, fois u de t, dont la transformée est un sur un plus j deux pi f, d'après l'exemple sur le module et la phase. On calcule l'énergie des deux côtés. Dans le temps, on intègre e puissance moins deux t de zéro à l'infini : on trouve un demi. En fréquence, le module de X au carré vaut un sur un plus quatre pi carré f carré. On pose u égale deux pi f, et l'on utilise le fait qu'une primitive de un sur un plus u carré est arc tangente de u. L'intégrale vaut un sur deux pi, fois pi sur deux plus pi sur deux, soit un demi. Les deux calculs donnent un demi : l'énergie est la même, qu'on la compte dans le temps ou en fréquence.

## Exercices d'application

Premier exercice, de niveau facile : le spectre d'une porte. Soit x de t égale 2 quand la valeur absolue de t est inférieure ou égale à 0,25 seconde, et nul ailleurs. Un : donner X de f. Deux : calculer X de zéro, et vérifier que c'est l'aire de la porte. Trois : où sont les premiers zéros du spectre ? Que se passe-t-il si la porte dure deux fois plus longtemps ? Mettez sur pause pour chercher.

Méthode et correction. On applique le résultat de la porte. Un : l'amplitude A vaut 2 et la largeur tau vaut 0,5 seconde, donc X de f égale A tau sinc de pi f tau, c'est-à-dire sinc de 0,5 pi f. Deux : X de zéro égale A tau, 2 fois 0,5, soit 1 ; et l'aire de la porte vaut aussi 2 fois 0,5, soit 1. Trois : X de f s'annule quand 0,5 pi f est un multiple de pi, soit en f égale deux k : les premiers zéros sont en plus ou moins 2 hertz, puis en plus ou moins 4 hertz. Avec une porte d'une seconde, les zéros passent en plus ou moins 1 hertz : le spectre devient deux fois plus étroit, et deux fois plus haut en zéro.

Deuxième exercice, de niveau moyen : l'exponentielle bilatérale. Soit x de t égale e puissance moins deux fois la valeur absolue de t, définie pour tout t. Un : montrer que X de f égale un sur un plus pi carré f carré. Deux : calculer X de zéro et X de 0,5. Pourquoi X de f est-il réel ? Trois : calculer l'énergie totale de x dans le domaine temporel. Mettez sur pause pour chercher.

Méthode et correction. Un : on coupe l'intégrale en deux, car la valeur absolue de t vaut moins t pour t négatif et t pour t positif. Chaque morceau se calcule comme pour l'exponentielle décroissante : on obtient un sur deux moins j deux pi f, plus un sur deux plus j deux pi f. On met au même dénominateur, qui vaut quatre plus quatre pi carré f carré. Les parties imaginaires du numérateur s'annulent, il reste quatre, et après simplification X de f égale un sur un plus pi carré f carré. Deux : X de zéro vaut 1, c'est l'aire sous la courbe. X de 0,5 vaut un sur un plus pi carré sur quatre, environ 0,29. X est réel parce que x est réel et pair : les parties imaginaires des deux morceaux se compensent. Trois : l'énergie totale est l'intégrale de e puissance moins quatre fois la valeur absolue de t ; par symétrie, c'est deux fois l'intégrale de zéro à l'infini de e puissance moins quatre t, soit deux fois un quart : un demi.

Troisième exercice, de niveau moyen : les propriétés de la transformée. On donne x de t égale e puissance moins t fois u de t, de transformée un sur un plus j deux pi f. Sans recalculer d'intégrale, donner la transformée de quatre signaux. Un : y 1 égale 5 fois x de t. Deux : y 2 égale x de t moins 2. Trois : y 3 égale e puissance j deux pi fois 10 t, fois x de t. Quatre : y 4 égale x de trois t ; vérifier ce dernier résultat avec la formule de l'exponentielle décroissante. Mettez sur pause pour chercher.

Méthode et correction : à chaque signal, on reconnaît la propriété qui s'applique. Un, par linéarité : Y 1 égale 5 sur un plus j deux pi f. Deux, par translation temporelle avec t zéro égale 2 : Y 2 égale e puissance moins j quatre pi f, sur un plus j deux pi f. Le module est le même que celui de X, et la phase est diminuée de quatre pi f. Trois, par translation fréquentielle avec f zéro égale 10 : Y 3 égale X de f moins 10, soit un sur un plus j deux pi fois f moins 10. Le spectre est déplacé autour de 10 hertz. Quatre, par changement d'échelle avec a égale 3 : Y 4 égale un tiers de X de f sur trois, ce qui se simplifie en un sur trois plus j deux pi f. Vérification : x de trois t égale e puissance moins trois t fois u de t, dont la transformée est un sur a plus j deux pi f, avec a égale 3. Les deux résultats concordent.

## Fiche récapitulative

Récapitulons les formules du chapitre.

La transformée directe : X de f égale l'intégrale sur tout le temps de x de t e puissance moins j deux pi f t, d t ; en pulsation, X de oméga égale l'intégrale de x de t e puissance moins j oméga t, d t.

La transformée inverse : x de t égale l'intégrale de X de f e puissance j deux pi f t, d f ; en pulsation, un sur deux pi fois l'intégrale de X de oméga e puissance j oméga t, d oméga.

L'existence : l'intégrale de la valeur absolue de x de t doit être finie.

Les translations : retarder de t zéro multiplie la transformée par e puissance moins j deux pi f t zéro ; multiplier x de t par e puissance j deux pi f zéro t décale le spectre de f zéro.

L'échelle et la dérivation : la transformée de x de a t vaut un sur valeur absolue de a fois X de f sur a ; celle de la dérivée n-ième vaut j deux pi f, puissance n, fois X de f.

La convolution : la transformée d'une convolution est le produit des transformées, et la transformée d'un produit est la convolution des transformées.

Le Dirac : la transformée de delta de t vaut un.

Enfin, la densité spectrale d'énergie, phi x x de f, égale le module de X de f au carré ; et Parseval : l'intégrale du module de x de t au carré, d t, est égale à l'intégrale du module de X de f au carré, d f.
