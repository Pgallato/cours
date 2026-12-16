---
source: 03f2441aae791f132811c835d3379c5ad5d44a22
---

Ce chapitre présente les lois usuelles des variables aléatoires discrètes.

## Loi uniforme discrète

Définition : la loi uniforme discrète. L'univers est l'ensemble des entiers de 1 à n, et toutes les issues sont équiprobables : la probabilité que X vaille k est un sur n. On note que X suit la loi uniforme sur l'ensemble des entiers de 1 à n.

Propriété : l'espérance et la variance. L'espérance vaut n plus un, sur deux. On additionne le dernier élément, n, et le premier, un, et la division par deux donne le milieu : c'est l'espérance. La variance vaut n au carré moins un, sur douze ; c'est le résultat du calcul de l'espérance de X au carré moins le carré de l'espérance.

Un exemple : le dé à 6 faces. Le résultat d'un dé équilibré suit la loi uniforme sur les entiers de 1 à 6, avec n égale 6. L'espérance vaut 6 plus 1 sur 2, soit 3,5. La variance vaut 36 moins 1 sur 12, soit trente-cinq douzièmes, environ 2,92. Et l'écart type vaut environ 1,71. L'espérance 3,5 est bien au milieu des faces, sans être une valeur que le dé peut donner.

## Loi de Bernoulli

Définition : la loi de Bernoulli. L'expérience n'a que deux résultats possibles, succès ou échec. X vaut un en cas de succès et zéro en cas d'échec. La probabilité que X vaille un est p, et la probabilité que X vaille zéro est un moins p. Le nombre p est la probabilité de succès, et on note que X suit la loi de Bernoulli de paramètre p.

Propriété : l'espérance vaut p, et la variance vaut p fois un moins p.

## Loi binomiale

Définition : la loi binomiale. On répète n fois une expérience de Bernoulli, à trois conditions. Chaque expérience n'a que deux issues, succès ou échec. Les expériences sont indépendantes. Et la probabilité de succès est toujours la même. La variable X compte le nombre de succès parmi les n expériences. On note que X suit la loi binomiale de paramètres n et p, et la probabilité que X vaille k est k parmi n, fois p puissance k, fois un moins p puissance n moins k.

Propriété : l'espérance vaut n p, et la variance vaut n p fois un moins p.

Remarque : l'intuition. La loi de Bernoulli est le cas particulier n égale un de la binomiale. Une binomiale de paramètres n et p compte les succès de n épreuves de Bernoulli indépendantes. D'où l'espérance n p : n épreuves, chacune réussissant en moyenne p fois.

Un exemple : un QCM répondu au hasard. Un QCM comporte 10 questions à 4 propositions, dont une seule est juste, et on répond au hasard. Le nombre X de bonnes réponses suit la loi binomiale de paramètres 10 et 0,25 : 10 épreuves indépendantes, chacune réussie avec la même probabilité, 0,25. Quelle est la probabilité d'avoir exactement 3 bonnes réponses ? Et d'en avoir au moins une ?

Pour exactement 3 bonnes réponses, on applique la formule : 3 parmi 10, qui vaut 120, fois 0,25 au cube, fois 0,75 puissance 7. On trouve environ 0,25.

« Au moins une » est le contraire de « aucune » : la probabilité vaut un moins 0,75 puissance 10, soit environ 0,944.

Enfin, l'espérance vaut 10 fois 0,25, soit 2,5, et la variance vaut 10 fois 0,25 fois 0,75, soit 1,875.

## Loi géométrique

Définition : la loi géométrique. On répète des expériences de Bernoulli, et p est la probabilité de succès de chacune. X est le rang du premier succès : X peut valoir un, deux, trois, et ainsi de suite. On note que X suit la loi géométrique de paramètre p, et la probabilité que X vaille k est un moins p, puissance k moins un, fois p : k moins un échecs, puis un succès.

Propriété : l'espérance vaut un sur p, et la variance vaut un moins p, sur p au carré.

À retenir : la loi géométrique est une loi sans mémoire. La probabilité que X dépasse m plus n, sachant que X dépasse m, est égale à la probabilité que X dépasse n.

Attention : le succès est compté. X est le rang du premier succès, succès compris. Si le succès arrive dès la première expérience, X vaut un, et non zéro, avec la probabilité p. Donc X est toujours supérieur ou égal à un, et l'espérance, un sur p, aussi.

Un exemple : on lance un dé jusqu'à obtenir un 6. Soit X le rang du premier 6 : X suit la loi géométrique de paramètre un sixième. Quelle est la probabilité que le premier 6 sorte au troisième lancer ? Combien de lancers faut-il en moyenne ? Et sachant que 6 lancers n'ont donné aucun 6, quelle est la probabilité de devoir en attendre encore plus de 6 ?

Pour que le premier 6 sorte au troisième lancer, il faut deux échecs puis un succès : cinq sixièmes au carré, fois un sixième, soit vingt-cinq sur 216, environ 0,116.

L'espérance vaut un sur un sixième, soit 6 lancers en moyenne. La variance vaut cinq sixièmes divisé par un sixième au carré, soit 30.

Pour la dernière question, X supérieur à n signifie « aucun succès aux n premiers lancers », ce qui a la probabilité cinq sixièmes puissance n. Avec la loi sans mémoire, la probabilité que X dépasse 12 sachant que X dépasse 6 est égale à la probabilité que X dépasse 6, soit cinq sixièmes puissance 6, environ 0,335. Les 6 lancers sans succès ne changent rien : le dé n'a pas de mémoire.

## Loi de Poisson

Définition : la loi de Poisson. On utilise cette loi pour des expériences de Bernoulli en grand nombre, dans une durée ou une zone donnée. La loi de Poisson a un paramètre, lambda, qui est la moyenne dans la durée ou sur la zone. X est le nombre de succès, par exemple de requêtes, dans la durée ou la zone. On note que X suit la loi de Poisson de paramètre lambda, et la probabilité que X vaille k est e puissance moins lambda, fois lambda puissance k sur factorielle k.

Un exemple : un serveur web reçoit en moyenne 30 requêtes par seconde. Le paramètre lambda vaut alors 30.

Propriété : l'espérance et la variance valent toutes les deux lambda.

Un exemple : le serveur web, en changeant de durée. Le serveur reçoit en moyenne 30 requêtes par seconde. Quelle est la probabilité de ne recevoir aucune requête pendant un dixième de seconde ? Et d'en recevoir au plus 2 ?

Le paramètre est la moyenne dans la durée considérée. Sur un dixième de seconde, lambda vaut 30 fois 0,1, soit 3 : X suit la loi de Poisson de paramètre 3. La probabilité de n'avoir aucune requête est e puissance moins 3, environ 0,0498. Pour au plus 2 requêtes, on additionne les cas zéro, un et deux : e puissance moins 3, fois un plus 3 plus 9 demis, soit 8,5 fois e puissance moins 3, environ 0,4232.

Méthode : quelle loi choisir ? Il faut se demander ce que l'on compte. Premier cas : toutes les issues sont équiprobables, c'est la loi uniforme. Deuxième cas : une seule expérience à deux issues, c'est la loi de Bernoulli. Troisième cas : le nombre de succès sur n expériences indépendantes, avec n fixé, c'est la loi binomiale. Quatrième cas : le rang du premier succès, n n'étant pas fixé, c'est la loi géométrique. Cinquième cas : le nombre d'événements dans une durée ou une zone, quand la moyenne lambda est connue, c'est la loi de Poisson.

Quelques exemples. Le nombre de piles sur 10 lancers suit la binomiale de paramètres 10 et un demi. Le nombre de lancers jusqu'au premier pile suit la loi géométrique de paramètre un demi. Et le nombre d'appels reçus en une heure, à raison de 12 par heure en moyenne, suit la loi de Poisson de paramètre 12.

### Approximation de la binomiale par Poisson

Théorème de convergence. Si X suit une loi binomiale de paramètres n et p, avec n grand et p petit, on peut l'approcher par une loi de Poisson de paramètre lambda égal à n p. Les conditions sont : n supérieur ou égal à 30, p inférieur ou égal à 0,1, et n p inférieur ou égal à 15.

Un exemple : binomiale ou Poisson ? Sur une chaîne, 3 pour cent des pièces sont défectueuses, et on en prélève 100. X suit la binomiale de paramètres 100 et 0,03. Les conditions sont vérifiées : n vaut 100, p vaut 0,03, et n p vaut 3. On approche donc par la loi de Poisson de paramètre 3. Le tableau de cet exemple compare, pour k de zéro à cinq, les probabilités exactes de la binomiale et celles de la loi de Poisson. Par exemple, pour k égale zéro, on a 0,0476 avec la binomiale et 0,0498 avec Poisson. L'écart reste de l'ordre de deux à trois millièmes : l'approximation est excellente, et Poisson évite de calculer des coefficients binomiaux.

L'animation de cette partie permet de jouer sur n et p, et de comparer les deux lois : la binomiale de paramètres n et p, et la loi de Poisson de paramètre n p.

## Compléments du cours sur diapositives

Le cours sur diapositives présente les mêmes lois, uniforme discrète, Bernoulli, binomiale, géométrique et Poisson, avec les mêmes formules. Il insiste sur un point : l'essentiel n'est pas seulement de connaître les formules, mais de savoir reconnaître la situation probabiliste qui correspond à chaque loi. Il ajoute des exemples tirés de l'informatique.

### Loi binomiale : les hypothèses

Propriété : la situation de la loi binomiale. On répète n fois une expérience de Bernoulli, avec trois hypothèses. Chaque expérience possède deux résultats, succès ou échec. Les expériences sont indépendantes. Et la probabilité de succès est toujours p. Si X est le nombre total de succès, X suit la binomiale de paramètres n et p. Dans la formule de la probabilité que X vaille k, le coefficient k parmi n représente le nombre de façons de choisir les k expériences qui donnent un succès, parmi les n expériences.

Remarque : les notations. Les diapositives notent la loi de Bernoulli B de p, avec la probabilité p que X vaille un et un moins p que X vaille zéro ; la loi géométrique G de p ; et la loi de Poisson P de lambda, avec lambda strictement positif. Pour la loi géométrique, elles précisent la convention : X est le nombre d'essais jusqu'au premier succès, succès compris. D'où une espérance de un sur p et une variance de un moins p sur p au carré. Parmi les lois discrètes usuelles, la propriété sans mémoire est spécifique à la loi géométrique.

Propriété : une propriété caractéristique de la loi de Poisson. La loi de Poisson modélise souvent un nombre d'événements observés pendant une durée ou dans une zone donnée. Si X suit la loi de Poisson de paramètre lambda, l'espérance vaut lambda, la variance vaut lambda, et l'écart type vaut racine de lambda. La loi de Poisson vérifie donc : espérance égale variance.

### Exemples en informatique

Un exemple de génération aléatoire, avec la loi uniforme. Un programme choisit aléatoirement un entier entre 1 et 100, avec la même probabilité pour chaque entier. Si X représente l'entier choisi, X suit la loi uniforme sur les entiers de 1 à 100. Ainsi, la probabilité que X vaille 42 est un centième, et l'espérance vaut 50,5. La loi uniforme intervient notamment dans les algorithmes randomisés.

Un exemple de transmission, avec la loi binomiale. Un paquet réseau est transmis correctement avec une probabilité de 0,98. On effectue 100 transmissions indépendantes, et X est le nombre de transmissions réussies. X suit la binomiale de paramètres 100 et 0,98. L'espérance vaut 100 fois 0,98, soit 98, et la variance vaut 100 fois 0,98 fois 0,02, soit 1,96.

Un exemple de requêtes d'un serveur, avec la loi de Poisson. Un serveur reçoit en moyenne 30 requêtes par seconde. On suppose que le nombre X de requêtes reçues pendant une seconde suit la loi de Poisson de paramètre 30. La probabilité de recevoir exactement 25 requêtes est e puissance moins 30, fois 30 puissance 25, sur factorielle 25. De plus, l'espérance vaut 30.

Un exemple d'algorithme randomisé, avec la loi géométrique. Un algorithme réussit une recherche avec une probabilité de 0,25 à chaque tentative, indépendamment des essais précédents. On répète l'algorithme jusqu'à obtenir un succès. Si X est le nombre d'exécutions nécessaires, X suit la loi géométrique de paramètre 0,25, et le nombre moyen d'exécutions est un sur 0,25, c'est-à-dire 4.

Remarque : les applications en informatique. Les variables aléatoires discrètes interviennent dans de nombreux domaines de l'informatique : l'analyse d'algorithmes randomisés, les réseaux et les files de requêtes, la fiabilité des systèmes, la cybersécurité, les systèmes distribués, les bases de données, l'intelligence artificielle, l'apprentissage automatique et la simulation de Monte-Carlo.

Remarque : l'approximation par Poisson, dans la version des diapositives. Les diapositives énoncent l'approximation sans seuils chiffrés : si X suit la binomiale de paramètres n et p, avec n grand, p petit et n p égal à lambda, alors X suit approximativement la loi de Poisson de paramètre lambda. Autrement dit, la probabilité que X vaille k est proche de e puissance moins lambda, fois lambda puissance k sur factorielle k. Les conditions pratiques sont données au chapitre sur le théorème central limite et les approximations.

## Exercices d'application

Premier exercice, de niveau facile : un lot de composants. Dans une grande production, 2 pour cent des composants sont défectueux. On en prélève 50 de façon indépendante, et X est le nombre de composants défectueux. Première question : quelle est la loi exacte de X ? Deuxième question : justifier qu'on peut l'approcher par une loi de Poisson, et donner son paramètre. Troisième question : avec cette approximation, calculer la probabilité que X vaille zéro, et la probabilité que X soit supérieur ou égal à 2.

Mettez sur pause pour chercher.

La méthode : on reconnaît d'abord la situation, des épreuves indépendantes de même probabilité, puis on vérifie les trois conditions de l'approximation. Pour « au moins 2 », on passe par le contraire.

La correction. X suit la binomiale de paramètres 50 et 0,02. On a n égale 50, supérieur à 30 ; p égale 0,02, inférieur à 0,1 ; et n p égale 1, inférieur à 15. On approche donc par la loi de Poisson de paramètre 1. La probabilité que X vaille zéro est e puissance moins 1, environ 0,368. La probabilité d'au moins 2 vaut un moins la probabilité de zéro, moins la probabilité de un, c'est-à-dire un moins deux fois e puissance moins 1, environ 0,264. Pour comparaison, la loi exacte donne 0,364 et 0,264.

Deuxième exercice, de niveau moyen : une pièce truquée. Une pièce truquée tombe sur face avec la probabilité 0,3. On la lance jusqu'à obtenir face, et X est le rang de ce lancer. Première question : donner la loi de X, son espérance et sa variance. Deuxième question : calculer la probabilité que X vaille 4, et la probabilité que X dépasse 5. Troisième question : on a déjà lancé 4 fois sans obtenir face ; quelle est la probabilité de devoir lancer plus de 3 fois encore ?

Mettez sur pause pour chercher.

La méthode : on reconnaît le rang d'un premier succès, donc une loi géométrique. « X dépasse 5 » signifie qu'il n'y a pas de face aux 5 premiers lancers. Et la dernière question se traite avec la propriété sans mémoire.

La correction. X suit la loi géométrique de paramètre 0,3. L'espérance vaut un sur 0,3, soit dix tiers, environ 3,33, et la variance vaut 0,7 sur 0,3 au carré, soit soixante-dix neuvièmes, environ 7,78. La probabilité que X vaille 4 est 0,7 au cube fois 0,3, soit 0,1029. La probabilité que X dépasse 5 est 0,7 puissance 5, environ 0,168. Enfin, par la loi sans mémoire, la probabilité que X dépasse 7 sachant que X dépasse 4 est égale à la probabilité que X dépasse 3, soit 0,7 au cube, 0,343.

## Fiche récapitulative

Pour finir, voici les formules à retenir.

La loi uniforme sur les entiers de 1 à n : chaque valeur a la probabilité un sur n ; l'espérance vaut n plus un sur deux, et la variance n au carré moins un sur douze.

La loi de Bernoulli de paramètre p : la probabilité de succès vaut p ; l'espérance vaut p, et la variance p fois un moins p.

La loi binomiale de paramètres n et p : la probabilité de k succès vaut k parmi n, fois p puissance k, fois un moins p puissance n moins k ; l'espérance vaut n p, et la variance n p fois un moins p.

La loi géométrique de paramètre p : la probabilité que X vaille k est un moins p puissance k moins un, fois p ; l'espérance vaut un sur p, et la variance un moins p sur p au carré.

La loi de Poisson de paramètre lambda : la probabilité que X vaille k est e puissance moins lambda, fois lambda puissance k sur factorielle k ; l'espérance et la variance valent lambda.

Et l'approximation : la binomiale de paramètres n et p est proche de la loi de Poisson de paramètre n p, si n est supérieur ou égal à 30, p inférieur ou égal à 0,1, et n p inférieur ou égal à 15.
