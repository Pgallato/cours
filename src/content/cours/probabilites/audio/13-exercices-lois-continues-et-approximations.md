---
source: 8524c4497962eee212873bad27343480c3913d53
---

Ce chapitre est la suite du recueil d'exercices ; la première partie forme le chapitre précédent, sur les variables aléatoires discrètes. Les valeurs de grand phi, la fonction de répartition de la loi normale centrée réduite, se lisent dans la table. Les approximations utilisent la correction de continuité, vue au chapitre sur le théorème central limite.

## Loi uniforme

Exercice c, de niveau moyen : le bus. À partir de 7 heures, les bus passent toutes les quinze minutes à un arrêt. Un usager se présente à l'arrêt entre 7 heures et 7 heures 30 ; on suppose que son heure d'arrivée suit la loi uniforme sur l'intervalle de 0 à 30 minutes. Première question : quelle est la probabilité qu'il attende le prochain bus moins de cinq minutes ? Deuxième question : quelle est la probabilité qu'il attende plus de 10 minutes ? Mettez sur pause pour chercher.

La méthode : avec une loi uniforme, une probabilité est un rapport de longueurs. Les bus passent à 0, 15 et 30 minutes. L'usager attend moins de 5 minutes s'il arrive dans les 5 minutes qui précèdent un bus : entre 10 et 15, ou entre 25 et 30. Cela fait 10 minutes sur 30 : un tiers. Il attend plus de 10 minutes s'il arrive juste après un passage : entre 0 et 5, ou entre 15 et 20. C'est encore 10 minutes sur 30 : un tiers.

Exercice 30, de niveau facile : la loi uniforme sur un intervalle de a à b. X suit la loi uniforme sur l'intervalle I, de a à b. Question a : déterminer sa densité. Question b : soit J un intervalle de c à d, entièrement contenu dans I ; calculer la probabilité que X appartienne à J. Question c : calculer l'espérance et la variance de X. Mettez sur pause pour chercher.

La densité est constante sur l'intervalle, égale à un sur b moins a, et nulle ailleurs, pour que son intégrale vaille 1. La probabilité d'être dans J est le rapport des longueurs : d moins c, sur b moins a. L'espérance est le milieu de l'intervalle, a plus b sur deux. Pour la variance, on calcule l'espérance de X au carré, a au carré plus a b plus b au carré, sur trois, et on retire le carré de l'espérance : on obtient b moins a au carré, sur douze.

Exercice 31, de niveau facile : un nombre entre moins 3 et 5. On choisit un nombre au hasard entre moins 3 et 5. Question a : quelle est la probabilité qu'il soit strictement inférieur à 1 ? Question b : qu'il soit supérieur ou égal à 3 ? Question c : qu'il soit strictement inférieur à 1, sachant qu'il est strictement positif ? Mettez sur pause pour chercher.

L'intervalle a une longueur de 8. Inférieur à 1 : de moins 3 à 1, longueur 4, donc un demi. Au moins 3 : de 3 à 5, longueur 2, donc un quart. Pour la probabilité conditionnelle, on divise la probabilité d'être entre 0 et 1, un huitième, par la probabilité d'être positif, cinq huitièmes : on trouve un cinquième.

Exercice 32, de niveau facile : rendez-vous au café. Anissa doit retrouver Manon au café entre 19 heures et 20 heures. Quelle est la probabilité qu'Anissa arrive après 19 heures 15 ? Avant 19 heures 20 ? Entre 19 heures 25 et 19 heures 35 ? Mettez sur pause pour chercher.

L'heure d'arrivée, en minutes après 19 heures, suit la loi uniforme de 0 à 60. Après 19 heures 15 : 45 minutes sur 60, trois quarts. Avant 19 heures 20 : 20 sur 60, un tiers. Entre 19 heures 25 et 19 heures 35 : 10 sur 60, un sixième.

Exercice 33, de niveau moyen : monsieur Martin et monsieur Valentin. Ils se donnent rendez-vous entre midi et 14 heures. Monsieur Valentin, qui habite tout près, arrivera sûrement à midi et demi. Monsieur Martin dépend de la circulation : il arrivera entre midi et 13 heures. Question a : quelle est la probabilité que monsieur Martin arrive avant monsieur Valentin ? Question b : quelle est la probabilité que monsieur Valentin attende plus de 10 minutes ? Mettez sur pause pour chercher.

L'arrivée de monsieur Martin, en minutes après midi, suit la loi uniforme de 0 à 60, et monsieur Valentin arrive à la minute 30. Monsieur Martin arrive avant lui avec la probabilité 30 sur 60, un demi. Monsieur Valentin attend plus de 10 minutes si monsieur Martin arrive après la minute 40 : 20 minutes sur 60, un tiers.

Exercice 34, de niveau moyen : Rose et sa mère. Chaque jour, la mère de Rose arrive à la maison à midi et repart à midi et demi. Rose arrive au hasard entre 11 heures 45 et 13 heures 15. Question a : quelle est la probabilité qu'elles se croisent ? Question b : Rose n'est pas à la maison à 12 heures 15 ; quelle est alors la probabilité qu'elles se croisent ? Question c : à quelle heure peut-on espérer voir Rose ? Mettez sur pause pour chercher.

On compte le temps en minutes après 11 heures 45 : l'arrivée de Rose suit la loi uniforme de 0 à 90, et la mère est là de la minute 15 à la minute 45. On suppose que Rose reste à la maison une fois arrivée : elles se croisent si Rose arrive avant le départ de sa mère, avant la minute 45. La probabilité vaut 45 sur 90, un demi.

Si Rose n'est pas là à 12 heures 15, c'est qu'elle arrive après la minute 30. Sachant cela, elle doit arriver entre 30 et 45 : 15 minutes sur les 60 restantes, soit un quart. Enfin, l'espérance de l'arrivée est le milieu de l'intervalle, 45 minutes après 11 heures 45 : on peut espérer voir Rose vers midi et demi.

Exercice 35, de niveau moyen : les melons. La masse en grammes des melons d'un maraîcher suit la loi uniforme sur l'intervalle de 850 à a, avec a supérieur à 1 200. 75 pour cent des melons pèsent entre 900 et 1 200 grammes. Déterminer a. Mettez sur pause pour chercher.

Le rapport des longueurs donne une équation : 300 divisé par a moins 850 vaut 0,75. Donc a moins 850 vaut 400, et a vaut 1 250 grammes.

## Loi exponentielle

Exercice E1, de niveau moyen : le composant C. On donne la « fonction de répartition » d'un composant C, qui correspond à sa probabilité de bon fonctionnement : e puissance moins 0,0125 t, avec t en jours. X est la durée de vie du composant, en jours. Première question : quelle est la durée moyenne de bon fonctionnement ? Deuxième question : quelle est la probabilité que le composant fonctionne encore au bout de 60 jours ? Troisième question : au bout de combien de jours cette probabilité sera-t-elle inférieure à 0,1 ? Mettez sur pause pour chercher.

Attention au piège : la fonction donnée est en fait la fiabilité, c'est-à-dire la probabilité que X dépasse t, soit 1 moins la vraie fonction de répartition. D'où les guillemets de l'énoncé. X suit la loi exponentielle de paramètre 0,0125 par jour.

La durée de vie moyenne vaut un sur lambda, soit 80 jours. La probabilité de fonctionner encore au bout de 60 jours vaut e puissance moins 0,75, environ 0,47. Enfin, on résout e puissance moins 0,0125 t inférieur à 0,1 avec le logarithme : t doit dépasser ln de 10 divisé par 0,0125, environ 184,2. C'est donc à partir de 185 jours.

Exercice E2, de niveau moyen : les panneaux solaires. Une société fabrique des panneaux solaires de types A et B. La durée de vie en mois d'un panneau A suit la loi exponentielle de paramètre 0,0125, celle d'un panneau B la loi exponentielle de paramètre 0,01. Vous avez acheté un panneau de chaque type. Première question : quelle est la durée de vie moyenne d'un panneau A, puis d'un panneau B ? Deuxième question : quelle est la probabilité que les deux panneaux fonctionnent encore au bout de 8 ans ? Mettez sur pause pour chercher.

Les durées moyennes valent un sur lambda : 80 mois pour A, soit 6 ans et 8 mois, et 100 mois pour B. Pour la deuxième question, 8 ans font 96 mois. En supposant les deux panneaux indépendants, on multiplie leurs probabilités de dépasser 96 mois. Les exposants s'additionnent : on obtient e puissance moins 2,16, environ 0,115.

Exercice E3, de niveau difficile : composants en parallèle et en série. Les durées de vie en heures de deux composants, de types A et B, suivent des lois exponentielles de paramètres 0,0011 pour A et 0,0008 pour B. Première question : quelle est la probabilité qu'un composant A fonctionne encore après 1 000 heures ? Et un composant B ? Deuxième question : à partir de combien d'heures 70 pour cent des composants A auront-ils eu leur première défaillance ? Troisième question : on associe deux composants A en parallèle ; quelle est la probabilité que ce système tombe en panne avant 1 000 heures ? Quatrième question : on associe en série un composant A et un composant B ; quelle est la probabilité que ce système fonctionne encore au bout de 1 000 heures ? Mettez sur pause pour chercher.

On suppose les composants indépendants. Après 1 000 heures, A fonctionne encore avec la probabilité e puissance moins 1,1, environ 0,33, et B avec e puissance moins 0,8, environ 0,45.

Pour la deuxième question, on cherche t tel que la probabilité de panne avant t vaille 0,7 : e puissance moins 0,0011 t vaut 0,3, donc t vaut moins ln de 0,3 divisé par 0,0011, environ 1 095 heures.

La clé des deux dernières questions, c'est le montage. En parallèle, le système tombe en panne seulement quand les deux composants sont en panne : on élève au carré la probabilité de panne d'un composant A, environ 0,667, ce qui donne environ 0,445. En série, le système fonctionne seulement si les deux composants fonctionnent : on multiplie leurs fiabilités, e puissance moins 1,9, environ 0,15.

## Lois normales

Exercice 36, de niveau facile : utilisation de la loi normale centrée réduite. Avec une table, calculer neuf probabilités pour X de loi normale centrée réduite : X inférieure à 1,45 ; X supérieure à 2 ; X entre moins 1,83 et 1,83 ; X au plus 0,84 ; X au moins 2,02 ; X entre moins 0,59 et 1,26 ; X inférieure à moins 0,63 ; X supérieure à 1,38 ; et X entre moins 0,25 et 0,91. Mettez sur pause pour chercher.

La méthode tient en trois règles. Pour X inférieure à t, on lit grand phi de t. Pour X supérieure à t, on prend 1 moins grand phi de t. Pour une valeur négative, on utilise la symétrie : grand phi de moins t vaut 1 moins grand phi de t. Pour un intervalle symétrique, de moins t à t, c'est deux grand phi de t moins 1.

Les résultats, dans l'ordre : 0,9265 ; 0,0228 ; 0,9328 ; 0,7995 ; 0,0217 ; 0,6186 ; 0,2643 ; 0,0838 ; et 0,4173.

Exercice 37, de niveau moyen : utilisation d'une loi normale quelconque. Première partie : X suit la loi normale de moyenne 20 et de variance 3 au carré ; calculer la probabilité que X soit inférieure à 28,4, supérieure à 31,7, et entre 15,2 et 27,5. Deuxième partie : X suit la loi normale de moyenne 35 et de variance 36 ; calculer la probabilité que X soit au plus 33, au moins 42,6, et entre 29,65 et 43,25. Troisième partie : X suit la loi normale de moyenne 200 et de variance 25 au carré ; trouver a tel que la probabilité que X soit inférieure à a vaille 0,7734. Quatrième partie : X suit la loi normale de moyenne 12 et de variance 3,4 au carré ; trouver a tel que la probabilité que X soit au moins a vaille 0,3783. Mettez sur pause pour chercher.

Attention : ici, le second paramètre est la variance. Les écarts types valent donc 3, puis 6, puis 25, puis 3,4. On centre et on réduit à chaque fois.

Première partie : inférieure à 28,4 donne grand phi de 2,8, soit 0,9974. Supérieure à 31,7 donne 1 moins grand phi de 3,9, presque zéro, environ cinq cent-millièmes. Entre 15,2 et 27,5 : on trouve 0,9390.

Deuxième partie : au plus 33, environ 0,371 ; au moins 42,6, environ 0,102 ; entre 29,65 et 43,25, environ 0,729.

Troisième partie : c'est une lecture inverse. La table donne grand phi de 0,75 égale 0,7734, donc a vaut 200 plus 25 fois 0,75, soit 218,75. Quatrième partie : grand phi de la valeur réduite doit valoir 1 moins 0,3783, soit 0,6217, ce qui correspond à 0,31 ; donc a vaut 12 plus 3,4 fois 0,31, environ 13,05.

Exercice 38, de niveau moyen : lecture inverse de la table, première partie. X suit la loi normale de moyenne 20 et de variance 25. Déterminer au centième près le réel a dans cinq cas : la probabilité que X soit au plus a vaut 0,99 ; elle vaut 0,01 ; la probabilité que X soit au moins a vaut 0,05 ; elle vaut 0,90 ; et enfin, la probabilité que X soit entre 20 moins a et 20 plus a vaut 0,95. Mettez sur pause pour chercher.

La méthode : l'écart type vaut 5, et a s'écrit 20 plus 5 t, où t est lu à l'envers dans la table. Premier cas, grand phi de t égale 0,99 : t vaut environ 2,33, et a environ 31,63. Deuxième cas, par symétrie, t vaut moins 2,33, et a environ 8,37. Troisième cas, grand phi de t vaut 0,95 : t vaut environ 1,645, et a environ 28,22. Quatrième cas, grand phi de t vaut 0,10 : t vaut environ moins 1,28, et a environ 13,59. Dernier cas, l'intervalle est symétrique autour de la moyenne : a sur 5 doit valoir 1,96, donc a vaut 9,80. Ces valeurs sont calculées avec des valeurs de t plus précises ; la lecture directe de la table donne 31,65 et 13,60 pour le premier et le quatrième cas.

Exercice 39, de niveau difficile : lecture inverse de la table, deuxième partie. Tous les résultats sont arrondis au centième. Première question : X suit la loi normale de moyenne 2 et de variance 0,01 ; calculer la probabilité que X soit au moins 2,2. Deuxième question : X suit la loi normale de moyenne m et de variance 0,01 ; trouver m pour que la probabilité que X soit au moins 2,2 vaille 0,05, puis pour qu'elle vaille 0,95. Troisième question : X suit la loi normale de moyenne 2 et d'écart type sigma ; trouver sigma pour que la probabilité que X soit au plus 2,2 vaille 0,9, puis pour que la probabilité que X soit entre 1,8 et 2,2 vaille 0,9. Mettez sur pause pour chercher.

La variance vaut 0,01, donc l'écart type vaut 0,1. Première question : 2,2 est à deux écarts types de la moyenne, la probabilité vaut 1 moins grand phi de 2, environ 0,02.

Deuxième question : on veut que la valeur réduite de 2,2 soit 1,645 dans le premier cas, ce qui donne m environ 2,04 ; et moins 1,645 dans le second cas, ce qui donne m environ 2,36.

Troisième question : cette fois, c'est sigma l'inconnue. Pour la première condition, 0,2 sur sigma vaut 1,28, donc sigma vaut environ 0,16. Pour l'intervalle symétrique, grand phi de 0,2 sur sigma doit valoir 0,95, donc 0,2 sur sigma vaut 1,645, et sigma environ 0,12.

Exercice 40, de niveau facile : gestion de parc automobile. Une entreprise de transport a 150 camions. X est la distance en kilomètres parcourue par un camion tiré au hasard en une journée ; X suit la loi normale de moyenne 120 et d'écart type 14. Calculer à dix puissance moins quatre près la probabilité qu'un camion parcoure entre 110 et 130 kilomètres un jour donné. Mettez sur pause pour chercher.

L'intervalle est symétrique autour de la moyenne, à 10 kilomètres de chaque côté. La probabilité vaut deux grand phi de 10 sur 14 moins 1, soit deux grand phi de 0,714 moins 1, environ 0,5249. Avec la table et une interpolation entre 0,71 et 0,72, on trouve 0,525.

Exercice 41, de niveau difficile : un jeu équitable. L'énoncé est identique à celui de l'exercice 8 du chapitre précédent : les deux urnes, le gain x par boule blanche, et Z le nombre de parties gagnées sur 10. La correction est la même : la loi de X donne 0,03 ; 0,24 ; 0,46 ; 0,24 ; et 0,03 ; l'espérance vaut 2 ; le jeu est équitable pour x égal à 1 euro ; une partie est gagnée avec la probabilité 0,27 ; Z suit la loi binomiale de paramètres 10 et 0,27 ; la probabilité de gagner exactement 4 parties vaut environ 0,17, et celle d'en gagner au moins 2 environ 0,80.

## Approximation d'une loi par une autre

Exercice 42, de niveau moyen : retard en entreprise. En moyenne, 5 pour cent des employés arrivent en retard chaque jour. L'entreprise emploie 560 personnes, et X est le nombre d'employés en retard un matin donné. Première question : quelle est la loi de X ? Donner son espérance et son écart type. Deuxième question : calculer la probabilité que X soit inférieure à 40, et celle que X soit strictement comprise entre 25 et 50. L'exercice d'introduction sans numéro demande aussi la probabilité que X soit entre 25 et 30, bornes comprises. Mettez sur pause pour chercher.

X suit la loi binomiale de paramètres 560 et 0,05. Son espérance vaut 28, et son écart type la racine de 26,6, environ 5,16.

La méthode : n est grand, et n p q vaut 26,6, plus que 5. On approche donc X par une loi normale de même moyenne et de même écart type, avec la correction de continuité : on élargit chaque intervalle d'un demi de chaque côté. X inférieure à 40, c'est X au plus 39, approchée par la loi normale en dessous de 39,5 : environ 0,987. X strictement entre 25 et 50, c'est X de 26 à 49, approchée entre 25,5 et 49,5 : environ 0,684. X de 25 à 30 est approchée entre 24,5 et 30,5 : environ 0,436. À titre de comparaison, les valeurs exactes avec la loi binomiale sont 0,984, 0,678 et 0,440.

Exercice 43, de niveau moyen : des puces électroniques. Une entreprise achète des puces par lots de 1 000. Un lot contient en moyenne 4 pour cent de puces défectueuses, et on admet que la probabilité de choisir une puce défectueuse vaut 0,04, les puces étant indépendantes. X est le nombre de puces défectueuses dans un lot. Première question : quelles sont les valeurs de X, sa loi, son espérance m et son écart type sigma ? Deuxième question : on approche X par Y, de loi normale de moyenne 40 et d'écart type 6,2. Justifier ce choix, puis calculer une valeur approchée de la probabilité que X soit au plus 42, et de celle que X soit entre 37 et 43. Mettez sur pause pour chercher.

X prend les valeurs entières de 0 à 1 000 et suit la loi binomiale de paramètres 1 000 et 0,04. Son espérance vaut 40, et son écart type la racine de 38,4, environ 6,2. On choisit la loi normale qui a la même moyenne et le même écart type.

Avec la correction de continuité : X au plus 42 devient Y inférieure à 42,5, soit grand phi de 0,40, c'est-à-dire 0,6554. X entre 37 et 43 devient Y entre 36,5 et 43,5, un intervalle symétrique autour de 40 : environ 0,428.

Exercice 44, de niveau moyen : pile ou face. On lance dix fois une pièce équilibrée ; c'est une partie. Les résultats sont arrondis au millième. X est le nombre de « face » obtenus. Question a : justifier que X suit une loi binomiale et donner ses paramètres. Question b : calculer la probabilité que le nombre de face soit entre 3 et 6, bornes incluses. On décide ensuite d'approcher X par une loi normale. Question c : expliquer pourquoi on prend une moyenne de 5 et un écart type égal à racine de 2,5. Question d : avec Y de loi normale de moyenne 5 et de variance 2,5, calculer la même probabilité. Mettez sur pause pour chercher.

Dix lancers indépendants, succès « face » de probabilité un demi : X suit la loi binomiale de paramètres 10 et un demi. La probabilité exacte d'avoir entre 3 et 6 face s'obtient en additionnant les coefficients binomiaux pour 3, 4, 5 et 6, puis en divisant par 2 puissance 10 : 792 sur 1 024, environ 0,773.

La moyenne n p vaut 5, et l'écart type, racine de n p q, vaut racine de 2,5 : ce sont la moyenne et l'écart type de X. Avec la correction de continuité, on calcule la probabilité que Y soit entre 2,5 et 6,5 : environ 0,772. C'est très proche de la valeur exacte.

Exercice 45, de niveau moyen : employés absents. Les probabilités sont arrondies au millième. Une petite entreprise emploie vingt personnes. Un jour donné, chaque employé est absent avec la probabilité 0,05, indépendamment des autres. X est le nombre d'absents un jour donné. Première question : la loi de X et ses paramètres. Deuxième question : la probabilité de E un, « exactement trois absents », de E deux, « strictement plus de deux absents », et de E trois, « entre trois et six absents ». Troisième question : l'espérance de X, et ce qu'elle représente. Quatrième question : on approche cette loi par une loi de Poisson ; quel est son paramètre ? Recalculer avec elle les trois probabilités de la deuxième question. Mettez sur pause pour chercher.

X suit la loi binomiale de paramètres 20 et 0,05. Exactement trois absents : environ 0,060. Plus de deux absents, par le contraire : environ 0,075. Entre trois et six absents : environ 0,075 aussi. L'espérance vaut 20 fois 0,05, soit 1 : en moyenne, un employé est absent par jour.

La loi de Poisson approchante a pour paramètre n p, soit 1. Avec la table : exactement trois absents, environ 0,061 ; plus de deux, 1 moins la somme des probabilités de 0, 1 et 2, environ 0,080 ; entre trois et six, environ 0,080. Ici, n vaut 20, moins de 30 : l'approximation est moins bonne que d'habitude.

Exercice 46, de niveau difficile : lettres perdues. Les probabilités sont arrondies au millième. Selon une enquête de la Sofres, une lettre du courrier d'une entreprise arrive à son destinataire en France le lendemain avec la probabilité 0,7. L'agence de Marne-la-Vallée d'une grande entreprise expédie 100 lettres par jour, et X est le nombre de lettres qui arriveront le lendemain, les acheminements étant indépendants. Première question : donner la loi de X et ses paramètres, son espérance, son écart type arrondi à l'entier, puis la probabilité qu'exactement 60 lettres arrivent le lendemain, en prenant pour le coefficient 60 parmi 100 la valeur 1,375 fois dix puissance 28. On approche ensuite X par une loi normale. Deuxième question : donner ses paramètres ; calculer la probabilité qu'au moins 80 lettres arrivent le lendemain, puis celle que le nombre de lettres arrivées soit strictement compris entre 55 et 85. Mettez sur pause pour chercher.

X suit la loi binomiale de paramètres 100 et 0,7. Son espérance vaut 70, et son écart type la racine de 21, environ 4,58, arrondi à 5. Exactement 60 lettres : environ 0,008.

La loi normale approchante a pour moyenne 70 et pour écart type racine de 21. Avec la correction de continuité, au moins 80 lettres devient Y supérieure à 79,5 : environ 0,019. Strictement entre 55 et 85, c'est de 56 à 84, donc Y entre 55,5 et 84,5 : environ 0,998. Avec l'écart type arrondi à 5, on obtiendrait environ 0,029 et 0,996 : mieux vaut garder racine de 21.

Exercice 47, de niveau difficile : statistique descriptive et lois usuelles. Une usine fabrique des tiges métalliques qui servent d'essieux à des modèles réduits de voitures.

Partie A, statistique. On a mesuré la longueur des tiges d'un lot de 1 000 pièces, réparties en cinq classes de 5 millimètres de large, de 67,5 à 92,5 millimètres. La classe centrale, de 77,5 à 82,5, contient 790 pièces ; ses voisines en contiennent 95 et 100 ; les classes extrêmes, 5 et 10. Première question : tracer l'histogramme. Deuxième question : en plaçant chaque mesure au centre de sa classe, calculer la moyenne et l'écart type au centième près.

Partie B, probabilités. Une pièce est défectueuse avec la probabilité 0,1. X est le nombre de tiges défectueuses dans un échantillon de 50 tiges prélevées avec remise. Première question : la loi de X et ses paramètres, puis la probabilité, à dix puissance moins quatre près, de n'avoir aucune pièce défectueuse, et d'en avoir au plus 2. Deuxième question : on approche X par une loi de Poisson ; donner son paramètre et recalculer ces deux probabilités au millième près.

Partie C. La longueur Y d'une tige suit la loi normale de moyenne 80 et d'écart type 2,5. Première question : quelle est la probabilité qu'une tige mesure entre 77,5 et 82,5 millimètres ? Deuxième question : on accepte les pièces dont la longueur est entre 77 et 86 millimètres, car les pièces trop longues peuvent être recoupées. Quelle est la probabilité qu'une pièce soit acceptée ? Estimer le pourcentage de pièces défectueuses dans la production. Mettez sur pause pour chercher.

Partie A. Les classes ont la même largeur, donc l'histogramme a des rectangles proportionnels aux effectifs : il est très concentré autour de la classe centrale. Avec les centres de classes, 70, 75, 80, 85 et 90, la moyenne vaut environ 80,08 millimètres, et l'écart type environ 2,52 millimètres.

Partie B. X suit la loi binomiale de paramètres 50 et 0,1. Aucune pièce défectueuse : 0,9 puissance 50, environ 0,0052. Au plus deux : environ 0,1117. La loi de Poisson approchante a pour paramètre 50 fois 0,1, soit 5. Avec elle, aucune pièce défectueuse a la probabilité 0,007 environ, et au plus deux, environ 0,125.

Partie C. L'intervalle de 77,5 à 82,5 est à un écart type de chaque côté de la moyenne : la probabilité vaut deux grand phi de 1 moins 1, soit 0,6826. Pour l'acceptation, 77 et 86 correspondent aux valeurs réduites moins 1,2 et 2,4 : la probabilité vaut 0,9918 moins 0,1151, soit 0,8767. Il y a donc environ 12,3 pour cent de pièces défectueuses.

On remarque que la loi normale de la partie C, de moyenne 80 et d'écart type 2,5, est proche de la série statistique de la partie A.
