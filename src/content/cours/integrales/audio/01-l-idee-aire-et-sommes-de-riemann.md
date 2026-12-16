---
source: cda196cfc86ba64f37edac460c43fdb57813a1c7
---

## Pourquoi ce cours

On rencontre des intégrales partout en école d'ingénieur. Une probabilité, c'est l'aire sous une densité. L'énergie d'un signal, c'est l'intégrale de son carré. Un coefficient de Fourier est une intégrale, et une distance parcourue est l'intégrale d'une vitesse.

Ce cours reprend la notion depuis le début, pour qu'elle devienne un outil familier. D'abord, comprendre ce que mesure une intégrale : ce sont les chapitres 1 à 3. Ensuite, savoir la calculer avec les bonnes techniques : chapitres 4 à 7. Enfin, aller plus loin, avec les intégrales sur des intervalles infinis et les applications : chapitres 8 et 9.

Chaque chapitre suit le même plan : une idée intuitive, les énoncés précis, des exemples entièrement résolus, les pièges classiques, des exercices corrigés classés du plus facile au plus difficile, un quiz pour vérifier, et une fiche récapitulative. Le chapitre 10 apprend à choisir la bonne méthode, et le chapitre 11 sert d'entraînement final, avec des questions dont les valeurs changent à chaque essai.

Une remarque sur la façon de travailler. Essayez toujours un exercice avant de regarder la correction, même cinq minutes : c'est en butant qu'on apprend. Une primitive se vérifie en la dérivant. Une intégrale numérique se vérifie avec un ordre de grandeur : son signe, ou un encadrement.

## Le problème de l'aire

Calculer l'aire d'un rectangle, d'un triangle ou d'un trapèze, c'est facile. Mais quelle est l'aire du domaine compris entre la parabole y égale x au carré, l'axe des abscisses, et les deux droites verticales x égale zéro et x égale un ? Le bord du haut est courbe : aucune formule de géométrie ne s'applique directement.

L'idée est très ancienne, Archimède l'utilisait déjà : on remplace la forme courbe par des rectangles. On découpe l'intervalle de zéro à un en petits morceaux, on pose sur chaque morceau un rectangle dont la hauteur est une valeur de la fonction, et on additionne les aires de tous ces rectangles. Avec 4 rectangles, l'approximation est grossière. Avec 10, 100, 1000 rectangles, elle devient de plus en plus fine. L'aire cherchée, c'est la limite de ces sommes.

La figure de cette partie le montre avec 4 rectangles dont la hauteur est prise à droite de chaque morceau : ils dépassent de la courbe, et leur aire totale vaut 0,47 environ, alors que l'aire exacte vaut un tiers.

## Subdivisions et sommes de Riemann

Première définition : la subdivision régulière. Couper l'intervalle de a à b en n morceaux de même largeur, c'est poser deux choses. D'abord le pas, noté h : c'est la largeur de chaque morceau, b moins a, divisé par n. Ensuite les points de découpe, notés x indice k : x k égale a plus k fois h, pour k allant de zéro à n. Le premier point, x zéro, c'est a ; le dernier, x n, c'est b. Et chaque morceau, qui va de x k à x k plus un, a pour largeur h.

Deuxième définition : les sommes de Riemann. Sur chaque morceau, on choisit un point où lire la hauteur du rectangle. Il y a trois choix usuels. La somme à gauche prend la hauteur au bord gauche de chaque morceau : c'est h fois la somme des f de x k, pour k allant de zéro à n moins un. La somme à droite prend la hauteur au bord droit : h fois la somme des f de x k, pour k allant de un à n. Et la somme au milieu prend la hauteur au milieu de chaque morceau : h fois la somme des f du milieu de x k et x k plus un. Dans les trois cas, c'est une somme d'aires de rectangles de largeur h.

Un exemple : l'aire sous la parabole, calculée à la main. On prend f de x égale x au carré sur l'intervalle de zéro à un, avec la somme à droite. Ici, le pas h vaut un sur n, et le point x k vaut k sur n. La somme à droite vaut donc un sur n, fois la somme des k au carré sur n au carré, pour k de un à n. On sort les n : cela fait un sur n au cube, fois la somme des carrés des entiers de un à n. Or cette somme des carrés a une formule connue : n fois n plus un, fois deux n plus un, le tout sur six. Après simplification, la somme de Riemann vaut n plus un, fois deux n plus un, divisé par six n au carré.

Pour n égale 4, on trouve 0,46875. Pour n égale 100, on trouve 0,33835. Et quand n tend vers l'infini, seuls les termes en n au carré comptent : on obtient deux n au carré sur six n au carré, c'est-à-dire un tiers. L'aire sous la parabole vaut donc exactement un tiers.

La formule de la somme des carrés se démontre par récurrence. Elle est vraie pour n égale un. Et si elle est vraie au rang n, on lui ajoute n plus un au carré, on met n plus un en facteur, et on retrouve la même formule au rang n plus un.

Ce calcul est instructif, mais pénible : il faudrait connaître une formule de somme différente pour chaque fonction. Le chapitre 2 donnera un raccourci spectaculaire : les primitives.

En attendant, l'animation de cette partie permet de manipuler les sommes de Riemann : on y change la fonction, la méthode et le nombre de rectangles, et on regarde l'écart avec la valeur exacte. Voici ce qu'il faut y observer.

Avec f de x égale x au carré, qui est croissante, les rectangles à gauche sont sous la courbe et les rectangles à droite sont au-dessus : la vraie aire est coincée entre les deux.

Quand on double le nombre de rectangles, l'écart des sommes à gauche ou à droite est divisé environ par deux. Mais celui du point milieu, et celui de la méthode des trapèzes, est divisé par quatre : ces méthodes sont bien meilleures. On y reviendra au chapitre 9.

Enfin, avec la fonction x au cube moins trois x, une partie des rectangles se trouve sous l'axe : ces rectangles comptent négativement.

## Définition de l'intégrale

Voici la définition de l'intégrale d'une fonction continue. Soit f une fonction continue sur l'intervalle de a à b. Quand n tend vers l'infini, les sommes de Riemann de f ont toutes la même limite, quel que soit le point choisi dans chaque morceau. Cette limite s'appelle l'intégrale de f de a à b. Elle s'écrit : intégrale de a à b de f de x d x. Autrement dit, c'est la limite, quand n tend vers l'infini, du pas b moins a sur n, multiplié par la somme des hauteurs f de a plus k fois le pas, pour k allant de zéro à n moins un.

Remarque : comment lire cette notation. Le signe intégrale est un S allongé, S comme somme. Le d x rappelle la largeur h des rectangles, devenue infiniment petite. On peut donc lire l'intégrale de a à b de f de x d x comme la somme des aires f de x fois d x, de a jusqu'à b. La variable x est muette : on peut l'appeler t ou u sans rien changer. L'intégrale de f de x d x, de f de t d t, ou de f de u d u, entre les mêmes bornes, c'est le même nombre.

Autre remarque : les fonctions non continues. La définition s'étend aux fonctions continues par morceaux, c'est-à-dire qui ont un nombre fini de sauts : on intègre alors morceau par morceau. C'est ce qu'on fait pour un signal carré, ou pour la densité de la loi uniforme.

## Aire algébrique

Quand f est négative, la hauteur f de x k est négative, et le rectangle compte négativement dans la somme. L'intégrale mesure donc une aire algébrique : les parties au-dessus de l'axe comptent en plus, celles en dessous comptent en moins. C'est ce que montre la figure de cette partie, avec une partie de la courbe au-dessus de l'axe et une autre en dessous.

Propriété : l'aire géométrique. L'aire géométrique, celle qui est toujours positive, du domaine compris entre la courbe et l'axe, vaut l'intégrale de a à b de la valeur absolue de f. En pratique, on repère les points où f change de signe, et on découpe l'intervalle en ces points.

Exemple : le sinus sur une période. L'arche de la fonction sinus entre zéro et pi a pour aire deux ; on le calculera au chapitre 2. Par symétrie, l'arche entre pi et deux pi est sous l'axe, et compte pour moins deux. Donc l'intégrale du sinus de zéro à deux pi vaut deux plus moins deux, c'est-à-dire zéro. Mais l'aire géométrique, l'intégrale de la valeur absolue du sinus sur la même période, vaut quatre.

Attention : une intégrale nulle ne veut pas dire « rien ». Une intégrale de f égale à zéro ne signifie pas que f est nulle : les aires positives et négatives peuvent se compenser. En revanche, si f est continue et positive, et que son intégrale de a à b est nulle, avec a strictement plus petit que b, alors f est nulle sur tout l'intervalle.

## Premiers calculs par la géométrie

Avant d'avoir des techniques de calcul, on peut déjà évaluer certaines intégrales en reconnaissant une figure géométrique.

Exemple : fonctions constantes et affines. L'intégrale de un à quatre de la constante cinq, c'est un rectangle de largeur trois et de hauteur cinq : elle vaut quinze. En général, l'intégrale de a à b d'une constante c vaut c fois b moins a. L'intégrale de zéro à deux de x, c'est un triangle de base deux et de hauteur deux : son aire vaut deux. Et l'intégrale de moins un à un de x vaut zéro : ce sont deux triangles d'aire un demi, l'un au-dessus de l'axe, l'autre au-dessous.

Exemple : un quart de disque. La courbe y égale racine de un moins x au carré, pour x entre zéro et un, est un quart du cercle de rayon un. En effet, x au carré plus y au carré égale un, avec y positif. Donc l'intégrale de zéro à un de racine de un moins x au carré vaut l'aire d'un quart de disque de rayon un : pi sur quatre. On retrouvera ce résultat par le calcul au chapitre 6.

## Exercices

Premier exercice, de niveau facile : par la géométrie. Calculer, sans primitive, trois intégrales. I un : l'intégrale de zéro à trois de deux x plus un. I deux : l'intégrale de moins deux à deux de la valeur absolue de x. I trois : l'intégrale de moins deux à deux de racine de quatre moins x au carré. Mettez sur pause pour chercher.

La méthode : pour chacune, dessiner la courbe et reconnaître la figure. Pour I un, la droite y égale deux x plus un délimite un trapèze, de bases un et sept, et de hauteur trois : I un vaut douze. Pour I deux, la valeur absolue dessine deux triangles de base deux et de hauteur deux : I deux vaut quatre. Pour I trois, la courbe est un demi-cercle de rayon deux, puisque x au carré plus y au carré égale quatre : I trois est l'aire d'un demi-disque de rayon deux, soit deux pi.

Deuxième exercice, de niveau facile : des rectangles à la main. Approcher l'intégrale de zéro à deux de x au cube avec quatre rectangles à gauche, puis avec quatre rectangles à droite. Quelle est la vraie valeur, sachant qu'elle est comprise entre les deux ? Mettez sur pause pour chercher.

La méthode : le pas vaut un demi, les points de découpe sont zéro, un demi, un, un et demi et deux. On calcule le cube de chacun, puis on additionne les hauteurs voulues et on multiplie par le pas. À gauche, on trouve 2,25 ; à droite, 6,25. La fonction est croissante, donc la vraie valeur est entre les deux. Elle vaut quatre, comme on le verra au chapitre 2. La moyenne des deux sommes, 4,25, est déjà bien meilleure : c'est la méthode des trapèzes.

Troisième exercice, de niveau moyen : reconnaître une somme de Riemann. Déterminer la limite, quand n tend vers l'infini, de S n égale un sur n fois la somme, pour k de un à n, de un sur un plus k sur n. On admet que l'intégrale de zéro à un de un sur un plus x vaut logarithme de deux. Mettez sur pause pour chercher.

La méthode générale : repérer le un sur n, qui joue le rôle du pas ; puis l'expression en k sur n, qui joue le rôle du point x k ; et en déduire la fonction f et l'intervalle. Ici, le pas est un sur n, le point est k sur n sur l'intervalle de zéro à un, et la fonction est un sur un plus x, qui est continue. S n est donc la somme de Riemann à droite de cette fonction, et sa limite est l'intégrale de zéro à un de un sur un plus x : logarithme de deux, environ 0,693.

Quatrième exercice, de niveau difficile : une somme de Riemann calculée jusqu'au bout. En utilisant le fait que la somme des k, pour k de zéro à n moins un, vaut n fois n moins un sur deux, calculer la somme de Riemann à gauche de f de x égale x sur l'intervalle de a à b, et en déduire l'intégrale de a à b de x. Mettez sur pause pour chercher.

La méthode : écrire le pas, b moins a sur n, et les points a plus k h ; remplacer dans la somme à gauche ; séparer la somme des a et la somme des k h ; utiliser la formule donnée ; puis faire tendre n vers l'infini. Le seul terme qui dépend encore de n est n moins un sur n, qui tend vers un. On obtient le résultat : l'intégrale de a à b de x vaut b au carré moins a au carré, sur deux. C'est bien l'aire du trapèze de bases a et b et de hauteur b moins a, quand a est positif.

## Fiche récapitulative

Pour terminer, la fiche récapitulative du chapitre.

La subdivision régulière : le pas h vaut b moins a sur n, et les points sont x k égale a plus k h.

La somme de Riemann à gauche : b moins a sur n, fois la somme des f de x k pour k de zéro à n moins un. Quand n tend vers l'infini, elle tend vers l'intégrale de a à b de f.

Le cas particulier sur l'intervalle de zéro à un : un sur n fois la somme des f de k sur n, pour k de un à n, tend vers l'intégrale de zéro à un de f.

L'intégrale d'une constante : l'intégrale de a à b de c vaut c fois b moins a.

Et l'aire géométrique : c'est l'intégrale de a à b de la valeur absolue de f.
