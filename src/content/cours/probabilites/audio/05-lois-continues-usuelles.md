---
source: 0d82122e633ecfe2388c3954585d22ffc20e11c3
---

## Loi uniforme continue

Définition : la loi uniforme continue sur l'intervalle de a à b. Pour tout x de cet intervalle, la densité vaut un sur b moins a : elle est constante. La fonction de répartition vaut, sur l'intervalle, x moins a, sur b moins a. On note que X suit la loi uniforme de paramètres a et b.

Propriété : la probabilité, l'espérance et la variance. Pour c et d dans l'intervalle de a à b, la probabilité que X soit entre c et d vaut d moins c, sur b moins a : c'est la longueur du morceau divisée par la longueur totale. L'espérance vaut b plus a, sur deux, le milieu de l'intervalle. Et la variance vaut a moins b au carré, sur douze.

Un exemple : l'attente d'un bus. Un bus passe toutes les 10 minutes, et l'on arrive à un instant quelconque. L'attente X, en minutes, suit la loi uniforme sur l'intervalle de zéro à dix, de densité un dixième. La probabilité d'attendre moins de 3 minutes vaut trois dixièmes, soit 0,3. La probabilité d'attendre entre 2 et 5 minutes vaut aussi trois dixièmes, 0,3. Et la probabilité d'attendre plus de 8 minutes vaut deux dixièmes, 0,2. L'attente moyenne est de 5 minutes. La variance vaut 100 sur 12, soit vingt-cinq tiers, environ 8,33, et l'écart type vaut environ 2,89 minutes.

## Loi exponentielle

Définition : la loi exponentielle. Sa densité de probabilité est f de x égale lambda fois e puissance moins lambda x, pour tout x positif ou nul. Sa fonction de répartition est alors F de x égale un moins e puissance moins lambda x. On note que X suit la loi exponentielle de paramètre lambda.

Les deux figures de cette partie montrent l'allure de ces fonctions. La densité est une courbe décroissante, qui part de lambda en zéro et tend vers zéro. La fonction de répartition est croissante, part de zéro, et tend vers un.

Propriété : les calculs de probabilités. La probabilité que X soit entre a et b vaut F de b moins F de a, c'est-à-dire e puissance moins lambda a, moins e puissance moins lambda b. La probabilité que X soit entre zéro et a vaut F de a, soit un moins e puissance moins lambda a. Et la probabilité que X soit supérieur ou égal à b vaut un moins F de b, c'est-à-dire e puissance moins lambda b.

Propriété : l'espérance, la variance et l'écart type. En calculant l'intégrale de x fois f de x, on obtient une espérance égale à un sur lambda. En calculant l'espérance de X au carré moins le carré de l'espérance, on obtient une variance égale à un sur lambda au carré. L'écart type vaut donc un sur lambda, comme l'espérance.

Remarque : l'intuition. Lambda est un taux, c'est-à-dire un nombre d'événements attendus par unité de temps, et un sur lambda est une durée moyenne. Plus lambda est grand, plus la densité est concentrée près de zéro : les attentes sont courtes. Une panne toutes les 2000 heures en moyenne correspond à lambda égale un sur 2000 par heure.

Lien avec le chapitre 3 : si les événements arrivent au rythme lambda, la loi de Poisson compte combien il y en a dans une durée donnée, tandis que la loi exponentielle mesure le temps d'attente avant le suivant. L'absence de mémoire est d'ailleurs le pendant continu de celle de la loi géométrique.

Attention : lambda n'est pas la durée moyenne. Si la durée de vie moyenne est de 2000 heures, alors lambda vaut un sur 2000, soit 0,0005 par heure, et non pas 2000. Le temps t dans e puissance moins lambda t doit être exprimé dans la même unité que celle de lambda.

À retenir : la loi exponentielle est une loi sans mémoire. La probabilité que X dépasse t plus h, sachant que X dépasse t, est égale à la probabilité que X dépasse h. La démonstration est courte. Par définition de la probabilité conditionnelle, c'est la probabilité de l'intersection divisée par la probabilité que X dépasse t. Or dépasser t plus h implique dépasser t : l'intersection, c'est simplement dépasser t plus h. On obtient donc e puissance moins lambda fois t plus h, divisé par e puissance moins lambda t. Le facteur e puissance moins lambda t se simplifie, et il reste e puissance moins lambda h, qui est justement la probabilité que X dépasse h.

Un exemple : la durée de vie d'un disque dur. La durée de vie X, en heures, d'un disque suit une loi exponentielle de moyenne 2000 heures, donc lambda vaut 0,0005 par heure. Il s'agit de calculer la probabilité que X soit inférieur ou égal à 1000, puis supérieur ou égal à 3000, et enfin la probabilité qu'un disque qui a déjà fonctionné 2000 heures tienne encore 1000 heures.

La probabilité de tomber en panne avant 1000 heures vaut un moins e puissance moins 0,0005 fois 1000, c'est-à-dire un moins e puissance moins 0,5, environ 0,393.

La probabilité de dépasser 3000 heures vaut e puissance moins 1,5, environ 0,223.

Et par la loi sans mémoire, la probabilité de dépasser 3000 heures sachant qu'on a dépassé 2000 heures est égale à la probabilité de dépasser 1000 heures, soit e puissance moins 0,5, environ 0,607. Un disque qui a tenu 2000 heures a autant de chances de tenir 1000 heures de plus qu'un disque neuf de tenir 1000 heures : l'usure passée n'intervient pas dans ce modèle.

L'animation de cette partie permet de faire varier lambda et de voir la densité exponentielle se resserrer près de zéro quand lambda augmente, avec l'aire correspondant à une probabilité.

## Loi normale

Définition : la loi normale. Elle a deux paramètres, mu et sigma ; sigma, strictement positif, est l'écart type. Sa densité de probabilité est : un sur sigma racine de deux pi, multiplié par e puissance moins un demi fois le carré de x moins mu sur sigma. On note que X suit la loi normale de paramètres mu et sigma.

La figure de cette partie montre la courbe en cloche, centrée en mu.

Remarque : à environ deux tiers de la hauteur, la largeur de la cloche vaut deux sigma.

Propriété : l'espérance vaut mu, la variance vaut sigma au carré, et l'écart type vaut sigma.

Attention : sigma ou sigma au carré ? Dans la notation du cours, N de mu et sigma, le second paramètre est l'écart type sigma, pas la variance. Si l'énoncé donne une variance de 25, alors sigma vaut 5 : c'est sigma qu'on utilise pour centrer et réduire, et qu'on saisit à la calculatrice.

### Fonction de répartition

Définition : la fonction de répartition de la loi normale est impossible à calculer par une formule. C'est un sur sigma racine de deux pi, fois l'intégrale de moins l'infini à x de e puissance moins un demi fois le carré de t moins mu sur sigma.

### Loi normale centrée réduite

Propriété : centrer et réduire. Si X suit la loi normale de paramètres mu et sigma, alors la variable T, égale à X moins mu sur sigma, est la variable centrée réduite : elle suit la loi normale de paramètres zéro et un.

La figure suivante montre une même cloche avec deux graduations : l'une en t, pour la loi normale centrée réduite, l'autre en x, ici avec mu égale 170 et sigma égale 10. La valeur x égale 185 correspond à t égale 1,5, et l'aire entre la moyenne et cette valeur est la même dans les deux échelles.

Une autre figure montre la densité de la loi normale centrée réduite : une cloche centrée en zéro, dont le maximum vaut un sur racine de deux pi.

Propriété : utiliser la table de phi. La fonction de répartition de T est généralement notée phi, la lettre grecque, et sa table est fournie. La probabilité que X soit entre a et b vaut alors phi de b moins mu sur sigma, moins phi de a moins mu sur sigma.

Méthode : calculer une probabilité avec une loi normale. Première étape : identifier mu et sigma, l'écart type. Deuxième étape : centrer et réduire les bornes, en calculant t égale x moins mu sur sigma. Troisième étape : exprimer la probabilité avec phi. La probabilité que X soit inférieur ou égal à b vaut phi de t b. La probabilité que X soit supérieur ou égal à a vaut un moins phi de t a. Et la probabilité que X soit entre a et b vaut phi de t b moins phi de t a. Quatrième étape : lire les valeurs de phi dans la table.

Un exemple : les tailles d'une population. La taille X, en centimètres, suit la loi normale de paramètres 170 et 10. Il s'agit de calculer la probabilité que X soit inférieur ou égal à 180, puis entre 170 et 185, puis supérieur ou égal à 190.

Ici mu vaut 170 et sigma vaut 10 : les bornes 180, 185 et 190 deviennent t égale 1, 1,5 et 2. La probabilité que X soit inférieur ou égal à 180 vaut phi de 1, environ 0,8413. La probabilité que X soit entre 170 et 185 vaut phi de 1,5 moins phi de zéro, soit 0,9332 moins 0,5, c'est-à-dire 0,4332. Et la probabilité que X soit supérieur ou égal à 190 vaut un moins phi de 2, soit un moins 0,9772, c'est-à-dire 0,0228.

L'animation de cette partie permet de faire varier mu et sigma : mu déplace la cloche, et sigma l'élargit ou la resserre.

## Compléments du cours sur diapositives

Les diapositives donnent les mêmes trois lois, en précisant leur support, c'est-à-dire l'ensemble des x où la densité est strictement positive, et l'expérience que chacune décrit.

Définition : la loi uniforme, dans la version des diapositives. Une variable aléatoire absolument continue X suit une loi uniforme sur l'intervalle de a à b si son support est cet intervalle, et si sa densité vaut un sur b moins a sur l'intervalle, et zéro ailleurs. X décrit l'expérience aléatoire qui consiste à choisir un point au hasard sur l'intervalle de a à b.

Définition : la loi exponentielle, dans la version des diapositives. X suit une loi exponentielle de paramètre lambda si son support est l'intervalle de zéro à l'infini, et si sa densité vaut lambda e puissance moins lambda x pour x positif ou nul, et zéro sinon. X décrit le temps d'attente avant la première apparition d'un phénomène aléatoire.

Définition : la loi normale, dans la version des diapositives. X suit une loi normale de paramètres m et sigma si son support est l'ensemble des réels, et si sa densité vaut un sur racine de deux pi fois sigma, multiplié par e puissance moins x moins m au carré, sur deux sigma au carré.

Attention : il y a deux conventions dans les documents. Les diapositives et les notes de cours écrivent N de m et sigma, avec l'écart type. Le recueil d'exercices et le TD 3 écrivent N de m et sigma au carré, avec la variance : par exemple N de 20 et 3 au carré, ou N avec m égale 4 et sigma carré égale 16. Il faut toujours vérifier, dans chaque énoncé, si le second paramètre est sigma ou sigma au carré.

## Exercices d'application

Premier exercice, de niveau facile : une loi uniforme. Soit X qui suit la loi uniforme sur l'intervalle de 2 à 6. Première question : donner la densité f et la fonction de répartition F. Deuxième question : calculer la probabilité que X soit entre 3 et 5. Troisième question : calculer l'espérance, la variance et l'écart type.

Mettez sur pause pour chercher.

La méthode : on applique directement les formules de la loi uniforme, avec a égale 2 et b égale 6.

La correction. La densité vaut un sur 6 moins 2, soit un quart, sur l'intervalle de 2 à 6, et F de x vaut x moins 2, sur 4. La probabilité que X soit entre 3 et 5 vaut 2 sur 4, soit 0,5. L'espérance vaut 6 plus 2 sur 2, soit 4. La variance vaut 2 moins 6 au carré sur 12, soit quatre tiers, et l'écart type vaut deux sur racine de trois, environ 1,155.

Deuxième exercice, de niveau moyen : les appels à un standard. Le temps X, en minutes, entre deux appels à un standard suit une loi exponentielle de moyenne 5 minutes. Première question : donner le paramètre lambda. Deuxième question : calculer la probabilité que X dépasse 5, et la probabilité que X soit entre 2 et 6. Troisième question : aucun appel n'est arrivé depuis 10 minutes ; quelle est la probabilité que l'attente totale dépasse 15 minutes ? Quatrième question : déterminer t tel que la probabilité que X soit inférieur ou égal à t vaille 0,9.

Mettez sur pause pour chercher.

La méthode : lambda est l'inverse de la moyenne. Les probabilités s'écrivent avec des exponentielles. La troisième question relève de la loi sans mémoire. Et pour la quatrième, on résout l'équation F de t égale 0,9 en prenant le logarithme.

La correction. Lambda vaut un cinquième, soit 0,2 par minute. La probabilité que X dépasse 5 vaut e puissance moins 1, environ 0,368. La probabilité que X soit entre 2 et 6 vaut e puissance moins 0,4, moins e puissance moins 1,2, soit environ 0,670 moins 0,301, c'est-à-dire 0,369. Par la loi sans mémoire, la probabilité de dépasser 15 minutes sachant qu'on a dépassé 10 minutes est la probabilité de dépasser 5 minutes, environ 0,368. Enfin, un moins e puissance moins 0,2 t égale 0,9 donne e puissance moins 0,2 t égale 0,1, donc t vaut logarithme népérien de 10 divisé par 0,2, environ 11,5 minutes.

Troisième exercice, de niveau moyen : des paquets de farine. La masse X, en grammes, d'un paquet suit une loi normale d'espérance 500 et de variance 16. Première question : quel est l'écart type ? Deuxième question : calculer la probabilité que X soit inférieur ou égal à 506, et celle que X soit supérieur ou égal à 504. Troisième question : calculer la probabilité que X soit entre 500 et 508. Quatrième question : trouver la masse s telle que la probabilité que X soit inférieur ou égal à s vaille 0,9772.

Mettez sur pause pour chercher.

La méthode : attention, l'énoncé donne la variance. On prend sa racine pour avoir sigma, puis on centre et on réduit chaque borne, et on lit phi dans la table. Pour la dernière question, on lit la table à l'envers : on cherche la valeur de t dont le phi vaut 0,9772.

La correction. L'écart type vaut racine de 16, soit 4 grammes. La borne 506 donne t égale 1,5, donc la probabilité vaut phi de 1,5, environ 0,9332. La borne 504 donne t égale 1, donc la probabilité de dépasser 504 vaut un moins phi de 1, soit 0,1587. La probabilité d'être entre 500 et 508 vaut phi de 2 moins phi de zéro, soit 0,9772 moins 0,5, c'est-à-dire 0,4772. Enfin, la table donne phi de 2 environ égal à 0,9772 : donc s moins 500, sur 4, vaut 2, et s vaut 508 grammes.

## Fiche récapitulative

Pour finir, voici les formules à retenir.

La loi uniforme sur l'intervalle de a à b : la densité vaut un sur b moins a, la fonction de répartition x moins a sur b moins a, l'espérance a plus b sur deux, et la variance a moins b au carré sur douze.

La loi exponentielle de paramètre lambda : la densité vaut lambda e puissance moins lambda x, la fonction de répartition un moins e puissance moins lambda x ; l'espérance et l'écart type valent un sur lambda, et la variance un sur lambda au carré.

La propriété sans mémoire de la loi exponentielle : la probabilité que X dépasse t plus h, sachant que X dépasse t, est égale à la probabilité que X dépasse h.

La loi normale de paramètres mu et sigma : la densité vaut un sur sigma racine de deux pi, fois e puissance moins un demi fois le carré de x moins mu sur sigma ; l'espérance vaut mu, et la variance sigma au carré.

La variable centrée réduite : T égale X moins mu sur sigma suit la loi normale de paramètres zéro et un.

Et avec la table de phi : la probabilité que X soit entre a et b vaut phi de b moins mu sur sigma, moins phi de a moins mu sur sigma.
