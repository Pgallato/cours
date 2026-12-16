---
source: 25d94385e96cd21970c2904b2b56597e49120fed
---

Les énoncés de ce chapitre viennent du recueil « exercices variables aléatoires ». La suite, sur les lois continues et les approximations, fait l'objet du chapitre suivant. Les valeurs de la loi de Poisson peuvent se lire dans les tables des lois.

Remarque sur les exercices d'introduction. La première page du recueil contient quatre exercices sans numéro, qui sont repris plus loin. L'exercice des alarmes est l'exercice 15, avec en plus la probabilité d'avoir exactement trois alarmes par erreur, environ 0,13. L'exercice des bouteilles est l'exercice 28. L'exercice des retards est l'exercice 42, et l'exercice du bus se trouve avec la loi uniforme, au chapitre suivant.

## Exercice 1 : loterie et gains

Exercice de niveau moyen. À une loterie, on gagne 10 euros avec une probabilité de 0,3, et 20 euros avec une probabilité de 0,1. Un joueur tente sa chance deux fois de suite, et les gains des deux parties sont indépendants. Déterminer la loi de la variable X égale au gain total après les deux parties. Mettez sur pause pour chercher.

La méthode : à chaque partie, le gain vaut 0 avec la probabilité restante, 0,6, puis 10 avec 0,3, ou 20 avec 0,1. On additionne les deux gains. Par indépendance, on multiplie les probabilités, et on n'oublie pas de compter les deux ordres quand les deux parties diffèrent.

Gain nul : 0,6 au carré, soit 0,36. Gain de 10 euros : deux fois 0,6 fois 0,3, soit 0,36. Gain de 20 euros : soit deux fois 10, soit 0 et 20 dans un ordre ou dans l'autre, ce qui donne 0,21. Gain de 30 euros : deux fois 0,3 fois 0,1, soit 0,06. Gain de 40 euros : 0,1 au carré, soit 0,01. La somme vaut bien 1. En bonus, l'espérance du gain vaut 10 euros, c'est-à-dire deux fois 5 euros.

## Exercice 2 : abonnements spectacles

Exercice de niveau facile. Une salle de spectacles propose des abonnements pour 4, 5 ou 6 spectacles dans la saison. 43,5 pour cent des abonnés ont choisi 4 spectacles, 33 pour cent en ont choisi 5, et le reste en a choisi 6. Les abonnements coûtent 50, 60 et 70 euros. X est la somme dépensée par un abonné. Donner la loi de X, puis calculer son espérance. Mettez sur pause pour chercher.

X vaut 50 euros avec la probabilité 0,435, 60 euros avec 0,33, et 70 euros avec le reste, 0,235. L'espérance est la moyenne des prix pondérée par ces probabilités : 58 euros.

## Exercice 3 : tirs au but

Exercice de niveau moyen : tirs au but ! Dans une série de 5 tirs au but, un joueur pris au hasard marque 5 buts avec une probabilité de 0,2, 4 buts avec 0,5, et 3 buts avec 0,3. À l'entraînement, chaque joueur fait deux séries de 5 tirs, et ses résultats aux deux séries sont indépendants. Déterminer la loi du nombre X de buts marqués au cours d'un entraînement. Mettez sur pause pour chercher.

X est la somme des buts des deux séries : elle va de 6 à 10. Même méthode qu'à l'exercice 1 : on multiplie les probabilités des deux séries et on compte les deux ordres. On trouve 0,09 pour 6 buts, 0,30 pour 7, 0,37 pour 8, 0,20 pour 9, et 0,04 pour 10. Par exemple, 8 buts s'obtiennent avec 4 et 4, ou avec 3 et 5 dans un sens ou dans l'autre : 0,25 plus 0,12.

## Exercice 4 : des jetons dans une urne

Exercice de niveau moyen : le gain relatif. Une urne contient 2 jetons rouges, 3 blancs et 4 noirs. On tire simultanément 2 jetons. Un jeton rouge fait gagner 3 euros, un blanc fait gagner 2 euros, et un noir fait perdre 3 euros. X est le gain relatif du tirage. Première question : la loi de X. Deuxième question : son espérance, et une interprétation. Troisième question : sa variance et son écart type. Mettez sur pause pour chercher.

Il y a 2 parmi 9, soit 36 tirages équiprobables. On liste les compositions possibles. Deux rouges : gain de 6 euros, 1 tirage. Rouge et blanc : 5 euros, 6 tirages. Deux blancs : 4 euros, 3 tirages. Rouge et noir : gain nul, 8 tirages. Blanc et noir : perte de 1 euro, 12 tirages. Deux noirs : perte de 6 euros, 6 tirages. On divise chaque nombre par 36 pour avoir les probabilités.

L'espérance vaut exactement zéro : en moyenne, le joueur ne gagne ni ne perd. Le jeu est équitable. Pour la variance, l'espérance de X au carré vaut 77 sixièmes ; comme l'espérance est nulle, c'est aussi la variance, environ 12,8. L'écart type vaut environ 3,58 euros.

## Exercice 5 : calculs de probabilités

Exercice de niveau facile. X prend les valeurs moins 2, 0, 3, 4 et 6, avec les probabilités 0,27 ; 0,15 ; 0,22 ; 0,20 ; et 0,16. Première question : calculer la probabilité que X soit inférieure à 3, que X soit entre 0 inclus et 4 exclu, que X soit au moins 4, et que X soit entre 1 et 5. Deuxième question : déterminer et représenter la fonction de répartition. Troisième question : calculer l'espérance et l'écart type. Mettez sur pause pour chercher.

La méthode : pour chaque événement, on repère les valeurs de X concernées, en faisant attention aux inégalités strictes, et on additionne leurs probabilités. X inférieure à 3 : les valeurs moins 2 et 0, soit 0,42. Entre 0 inclus et 4 exclu : 0 et 3, soit 0,37. Au moins 4 : 4 et 6, soit 0,36. Entre 1 et 5 : 3 et 4, soit 0,42.

La fonction de répartition est en escalier : elle vaut zéro avant moins 2, puis 0,27, 0,42, 0,64, 0,84, et enfin 1 à partir de 6, avec une marche à chaque valeur de X.

L'espérance vaut 1,88. L'espérance de X au carré vaut 12,02 ; la variance vaut 12,02 moins 1,88 au carré, environ 8,49, et l'écart type environ 2,91.

## Exercice 6 : calculs de coût

Exercice de niveau moyen : le coût de revient. Un objet fabriqué en série coûte 140 euros à produire. Il peut présenter le défaut A ou le défaut B. 4 pour cent des objets ont seulement le défaut A, 3 pour cent seulement le défaut B, et 1 pour cent les deux. Réparer le défaut A seul coûte 15 euros, le défaut B seul 20 euros, et les deux 30 euros. X est le prix de revient total d'un objet. Quelles sont les valeurs de X ? Quelle est sa loi ? Quel est le coût de revient moyen ? L'entreprise peut-elle faire des bénéfices en vendant chaque objet 142 euros ? Mettez sur pause pour chercher.

Sans défaut, ce qui concerne 92 pour cent des objets, le coût est 140 euros. Avec A seul, 155 euros, probabilité 0,04. Avec B seul, 160 euros, probabilité 0,03. Avec les deux, 170 euros, probabilité 0,01. L'espérance vaut 141,5 euros. En vendant à 142 euros, le bénéfice moyen est de 50 centimes par objet : oui, l'entreprise gagne de l'argent, mais la marge est très faible.

## Exercice 7 : boules dans l'urne (I)

Exercice de niveau moyen : la somme gagnée. Une urne contient 7 boules blanches et 5 noires. On tire simultanément 3 boules. Chaque blanche rapporte 1 euro, chaque noire 2 euros. X est la somme gagnée. Déterminer les valeurs et la loi de X, puis son espérance et son écart type. Mettez sur pause pour chercher.

La méthode : il y a 220 tirages. Chaque boule rapporte au moins 1 euro, et chaque noire 1 euro de plus : X vaut 3 plus le nombre de noires, donc de 3 à 6. On compte les tirages pour chaque nombre de noires. Trois blanches : 35 tirages. Deux blanches et une noire : 105. Une blanche et deux noires : 70. Trois noires : 10. Les probabilités valent 7 sur 44, 21 sur 44, 7 sur 22 et 1 sur 22. Le gain moyen est de 4,25 euros. La variance vaut environ 0,6, et l'écart type environ 0,77 euro.

## Exercice 8 : un jeu équitable

Exercice de niveau difficile. Une urne U un contient 3 boules blanches et 2 noires ; une urne U deux contient 2 blanches et 3 noires. On tire simultanément 2 boules de chaque urne. X est le nombre total de boules blanches obtenues. Première question : la loi de X. Deuxième question : son espérance.

Le joueur verse 2 euros au début de la partie, et reçoit x euros par boule blanche tirée. Y est son bénéfice. Troisième question : les valeurs de Y en fonction de x. Quatrième question : la loi de Y. Cinquième question : la valeur de x qui rend le jeu équitable.

On prend ensuite x égal à 1 euro, et on dit qu'une partie est gagnée quand le gain est strictement positif. Sixième question : la probabilité de gagner une partie. Le joueur fait 10 parties indépendantes, et Z est le nombre de parties gagnées. Septième question : la loi de Z et ses paramètres. Huitième question : la probabilité de gagner exactement 4 parties. Neuvième question : la probabilité d'en gagner au moins 2. Mettez sur pause pour chercher.

La méthode : on étudie chaque urne séparément. Chacune offre 10 tirages de deux boules. Dans U un, on obtient 0 blanche dans 1 tirage, 1 blanche dans 6, et 2 blanches dans 3. Dans U deux, c'est l'inverse : 0 blanche dans 3 tirages, 1 dans 6, et 2 dans 1. Les deux urnes sont indépendantes, et X est la somme des deux nombres de blanches, sur 100 couples de tirages. On trouve une loi symétrique : 0,03 pour 0 blanche, 0,24 pour 1, 0,46 pour 2, 0,24 pour 3, et 0,03 pour 4. Par symétrie, l'espérance vaut 2.

Le bénéfice Y vaut x fois X moins 2. Il prend les valeurs moins 2, x moins 2, 2 x moins 2, 3 x moins 2 et 4 x moins 2, avec les mêmes probabilités que X. Son espérance vaut 2 x moins 2 : elle est nulle pour x égal à 1 euro. C'est la condition pour que le jeu soit équitable.

Avec x égal à 1, le gain X moins 2 est strictement positif quand X vaut au moins 3 : la probabilité de gagner une partie vaut 0,24 plus 0,03, soit 0,27. Sur 10 parties indépendantes, Z suit la loi binomiale de paramètres 10 et 0,27. La probabilité de gagner exactement 4 parties vaut environ 0,17. Pour au moins 2 parties, on retire de 1 les probabilités de 0 et de 1 partie gagnée : on trouve environ 0,80.

## Exercice 9 : boules dans l'urne (II)

Exercice de niveau moyen : la somme des numéros. Une urne contient 6 jetons : deux numérotés 1, deux numérotés 2, un numéroté 3 et un numéroté 4. On tire simultanément 2 jetons, et S est la somme de leurs numéros. Première question : les valeurs et la loi de S. Deux joueurs, A et B, conviennent que si la somme est impaire, A donne 10 euros à B ; sinon, A reçoit x euros de B. X est le gain algébrique de A. Deuxième question : la loi de X et son espérance en fonction de x. Troisième question : la valeur de x qui rend le jeu équitable. Mettez sur pause pour chercher.

Il y a 15 paires possibles. S va de 2 à 7. On compte les paires pour chaque somme : 1 pour la somme 2, 4 pour 3, 3 pour 4, 4 pour 5, 2 pour 6, et 1 pour 7. Les probabilités sont ces nombres divisés par 15.

Les sommes impaires, 3, 5 et 7, regroupent 9 paires sur 15, soit trois cinquièmes : A perd alors 10 euros. Sinon, avec la probabilité deux cinquièmes, A gagne x euros. L'espérance de X vaut deux x sur cinq, moins 6. Elle s'annule pour x égal à 15 euros.

## Exercice 10 : tirages simultanés

Exercice de niveau moyen. Une urne contient 10 boules : une rouge, une blanche et huit noires. On tire simultanément deux boules. Première question : combien y a-t-il de tirages ? On considère quatre événements. E un : le tirage contient la rouge et la blanche. E deux : la rouge et une noire. E trois : la blanche et une noire. E quatre : deux noires. Deuxième question : calculer leurs probabilités sous forme de fractions irréductibles. Ensuite, le joueur gagne 15 euros s'il tire la rouge, rien pour la blanche, et perd 2 euros par boule noire. X est son gain. Troisième question : les valeurs de X, sa loi, et son espérance. Mettez sur pause pour chercher.

Il y a 45 tirages. E un a la probabilité 1 sur 45 ; E deux et E trois, 8 sur 45 chacun ; E quatre, 28 sur 45, puisqu'il y a 28 paires de noires.

Le gain vaut 15 euros pour E un, 13 euros pour E deux, une perte de 2 euros pour E trois, et une perte de 4 euros pour E quatre. L'espérance vaut moins 9 sur 45, soit moins 20 centimes : le jeu est défavorable au joueur.

## Exercice 11 : abonnements téléphoniques

Exercice de niveau moyen. Un magasin vend deux types de téléphones portables, standard et miniature, et deux abonnements mensuels, de 1 heure ou de 2 heures 30. Une enquête porte sur 2 000 clients qui ont acheté un seul téléphone et un seul abonnement. 1 200 ont acheté le modèle standard, 960 ont choisi l'abonnement de 1 heure, et parmi les acheteurs du modèle standard, 32 pour cent ont pris l'abonnement de 1 heure. Première question : calculer la probabilité des événements suivants. A : le client a acheté le standard avec l'abonnement de 1 heure. B : le standard avec l'abonnement de 2 heures 30. C : le miniature avec l'abonnement de 1 heure.

Le standard coûte 150 euros, le miniature 450 euros ; l'abonnement de 1 heure revient à 27 euros par mois, celui de 2 heures 30 à 60 euros par mois. X est le coût total sur un an, appareil et abonnement compris. Deuxième question : la loi de X, puis son espérance et son interprétation. Mettez sur pause pour chercher.

La méthode : on reconstitue les effectifs des quatre cas. Standard et 1 heure : 32 pour cent de 1 200, soit 384 clients. Standard et 2 heures 30 : le reste des standards, 816. Miniature et 1 heure : 960 moins 384, soit 576. Miniature et 2 heures 30 : le reste des 800 miniatures, 224. On divise par 2 000 : A vaut 0,192, B vaut 0,408, C vaut 0,288, et le dernier cas 0,112.

Le coût annuel est le prix de l'appareil plus douze mensualités. Il vaut 474 euros pour le standard avec 1 heure, 774 euros pour le miniature avec 1 heure, 870 euros pour le standard avec 2 heures 30, et 1 170 euros pour le miniature avec 2 heures 30. L'espérance vaut 799,92 euros : un client dépense en moyenne environ 800 euros la première année.

## Exercice 12 : boules dans l'urne (III)

Exercice de niveau difficile : gain, mise et fonction de répartition. Une urne contient 2 boules blanches et 3 rouges. On extrait simultanément 2 boules ; une blanche rapporte 2 euros, une rouge 1 euro. Première question : X est le nombre d'euros obtenus. Déterminer ses valeurs, sa loi, la représenter, puis calculer son espérance, sa variance et son écart type. Deuxième question : pour jouer, on doit miser 3 euros, et Y est le gain réalisé. Exprimer Y en fonction de X, en déduire son espérance et conclure, puis calculer sa variance. Troisième question : pour 2 euros de plus, on propose de doubler ce que rapporte chaque boule ; Z est le nouveau gain. Exprimer Z en fonction de X, en déduire son espérance : seriez-vous plus tenté de jouer ? Calculer aussi la variance de Z. Quatrième question : F est la fonction de répartition de X. Calculer F en 0, en 2, en 2,4 et en 5, puis déterminer entièrement F. Mettez sur pause pour chercher.

Il y a 10 tirages. X vaut 2, 3 ou 4 euros. Deux rouges, 3 tirages, donnent 2 euros : probabilité 0,3. Une blanche et une rouge, 6 tirages, donnent 3 euros : 0,6. Deux blanches, 1 tirage, donnent 4 euros : 0,1. La loi se représente par un diagramme en bâtons. L'espérance vaut 2,8 euros, la variance 0,36, et l'écart type 0,6 euro.

Avec la mise, Y égale X moins 3. Son espérance vaut moins 20 centimes : le jeu est défavorable. Sa variance reste 0,36, car retirer une constante ne change pas la dispersion.

Avec l'option, les gains sont doublés et la mise passe à 5 euros : Z égale 2 X moins 5. Son espérance vaut 5,6 moins 5, soit 60 centimes, positive : le jeu devient favorable, on est plus tenté de jouer. Mais sa variance est multipliée par 4 et vaut 1,44 : le risque augmente aussi, avec un écart type de 1,2 euro.

Enfin, la fonction de répartition : F de 0 vaut 0, F de 2 et F de 2,4 valent 0,3, et F de 5 vaut 1. Entièrement, F vaut 0 avant 2, puis 0,3 de 2 à 3, puis 0,9 de 3 à 4, et 1 à partir de 4.

## Exercice 13 : boules dans l'urne (IV)

Exercice de niveau moyen : le nombre de points. Une urne contient 3 boules vertes, 3 blanches et 4 rouges. On extrait simultanément 2 boules ; une verte donne 3 points, une blanche 2 points, une rouge 1 point. X est le nombre de points obtenus. Déterminer ses valeurs, sa loi, la représenter, calculer son espérance et sa variance, et déterminer sa fonction de répartition. Mettez sur pause pour chercher.

Il y a 45 tirages, et X va de 2 à 6. Deux rouges donnent 2 points : 6 tirages. Rouge et blanche, 3 points : 12 tirages. Pour 4 points, il y a deux façons : deux blanches, 3 tirages, ou rouge et verte, 12 tirages, soit 15 en tout. Blanche et verte, 5 points : 9 tirages. Deux vertes, 6 points : 3 tirages. Les probabilités valent 2 quinzièmes, 4 quinzièmes, un tiers, un cinquième et un quinzième.

L'espérance vaut 3,8 points, et la variance 92 sur 75, environ 1,23. La fonction de répartition est en escalier : 0 avant 2, puis 2 quinzièmes, 6 quinzièmes, 11 quinzièmes, 14 quinzièmes, et 1 à partir de 6.

## Exercice 14 : avec une probabilité quelconque

Exercice de niveau difficile. La probabilité que X vaille k est égale à a fois k fois huit moins k, pour k entier de 0 à 8, et elle est nulle sinon. Première question : calculer a. Deuxième question : calculer l'espérance, la variance et l'écart type. On donne les sommes des puissances des entiers de 1 à n : la somme des entiers vaut n fois n plus un sur deux ; la somme des carrés, n fois n plus un fois deux n plus un sur six ; la somme des cubes est le carré de la somme des entiers ; et la somme des puissances quatrièmes a aussi une formule, fournie par l'énoncé. Mettez sur pause pour chercher.

La méthode : on développe a k fois huit moins k en 8 a k moins a k au carré, et on se ramène aux sommes données, avec n égal à 8. La somme des entiers vaut 36, celle des carrés 204, celle des cubes 1 296, et celle des puissances quatrièmes 8 772.

La somme des probabilités vaut a fois 8 fois 36 moins 204, soit 84 a. Elle doit valoir 1 : a vaut un sur 84. L'espérance s'obtient de la même façon, avec les sommes des carrés et des cubes : on trouve 4, ce qui était prévisible, puisque la loi est symétrique autour de 4. L'espérance de X au carré vaut 19, donc la variance vaut 19 moins 16, soit 3, et l'écart type vaut racine de 3, environ 1,73.

## Loi binomiale

Exercice 15, de niveau facile : les alarmes. Une société de surveillance contrôle des magasins sous alarme. Une alarme se déclenche par erreur dans 15 pour cent des cas. Dix alarmes se sont déclenchées, de manière indépendante, au cours d'une semaine. X est le nombre d'alarmes déclenchées par erreur. Quelle est la loi de X ? Calculer la probabilité que X vaille 1, et celle que X soit inférieure ou égale à 2. Mettez sur pause pour chercher.

Dix épreuves indépendantes, succès « déclenchement par erreur » de probabilité 0,15 : X suit la loi binomiale de paramètres 10 et 0,15. La probabilité d'une seule erreur vaut environ 0,347. Pour au plus deux erreurs, on additionne les probabilités de 0, 1 et 2 erreurs : environ 0,197, 0,347 et 0,276, soit environ 0,82.

Exercice 16, de niveau moyen : le jeu de boules. Une urne contient 10 boules blanches et 18 rouges. On tire au hasard, l'une après l'autre et sans remise, deux boules. On donnera chaque résultat en valeur exacte et arrondi au centième. Première question : la probabilité de l'événement E, « la première boule tirée est blanche ». On répète ensuite cinq fois cette épreuve, en remettant les deux boules après chaque épreuve. X est le nombre de fois où E se produit. Deuxième question : expliquer pourquoi X suit une loi binomiale et donner ses paramètres, puis calculer la probabilité que E se produise exactement deux fois. Mettez sur pause pour chercher.

La probabilité de E vaut 10 sur 28, soit 5 quatorzièmes, environ 0,36. Comme les boules sont remises, les 5 épreuves sont identiques et indépendantes, et chacune a deux issues, E ou non. X suit donc la loi binomiale de paramètres 5 et 5 quatorzièmes. La probabilité que E se produise exactement deux fois vaut 2 parmi 5, fois 5 quatorzièmes au carré, fois 9 quatorzièmes au cube : environ 0,34.

Exercice 17, de niveau moyen : l'assurance-vie. Une compagnie vend des assurances-vie à des personnes de quarante-cinq ans en bonne santé. On admet qu'une telle personne vit encore trente ans avec la probabilité 0,7. On prélève au hasard six de ces personnes, et la clientèle est assez grande pour assimiler ce prélèvement à six épreuves indépendantes. X est le nombre de personnes encore vivantes trente ans après. Pourquoi X suit-elle une loi binomiale, et de quels paramètres ? Calculer, à dix puissance moins quatre près, la probabilité que les six personnes soient vivantes dans trente ans, qu'au moins deux le soient, et qu'au moins une le soit. Mettez sur pause pour chercher.

Six épreuves indépendantes à deux issues, avec un succès « vivant » de probabilité 0,7 : X suit la loi binomiale de paramètres 6 et 0,7. Les six vivantes : 0,7 puissance 6, environ 0,1176. Au moins deux : on retire de 1 les probabilités de zéro et d'une personne vivante, et on trouve environ 0,9891. Au moins une : 1 moins 0,3 puissance 6, environ 0,9993.

Exercice 18, de niveau moyen : le plat du jour. Un client de restaurant choisit le plat du jour dans 45 pour cent des cas, indépendamment des autres. Le restaurateur a reçu 25 clients, et X est le nombre de plats du jour servis. Calculer la probabilité que X vaille 15, que X soit inférieure à 4, et que X soit au moins égale à 3. Mettez sur pause pour chercher.

X suit la loi binomiale de paramètres 25 et 0,45. La probabilité de servir exactement 15 plats du jour vaut environ 0,052. Moins de 4 plats, c'est très improbable : environ 0,0005. Et au moins 3, par le contraire, c'est presque certain : environ 0,9999.

Exercice 19, de niveau moyen : utilisation de la loi binomiale. X suit la loi binomiale de paramètres n et 0,01. Déterminer n pour que la probabilité que X soit nulle soit au plus 0,01. Puis déterminer n pour que la probabilité que X soit au moins 1 soit au moins 0,9. Mettez sur pause pour chercher.

La méthode : la probabilité que X soit nulle vaut 0,99 puissance n. On résout l'inéquation en passant au logarithme. Attention : le logarithme de 0,99 est négatif, donc en divisant par lui, le sens de l'inégalité change. Pour la première condition, n doit dépasser le logarithme de 0,01 divisé par le logarithme de 0,99, environ 458,2 : il faut n au moins égal à 459. Pour la seconde, on veut 0,99 puissance n au plus 0,1 ; le même raisonnement donne environ 229,1, donc n au moins égal à 230.

Exercice 20, de niveau moyen : un cas d'école. Une épreuve aboutit à un succès avec la probabilité 0,7 et à un échec avec la probabilité 0,3. Sur n épreuves indépendantes, X est le nombre de succès et Y le nombre d'échecs. Première question : quelles sont les lois de X et de Y ? Donner en fonction de n la probabilité que X vaille k, que Y vaille k, que X soit nulle, que X soit au moins 1, et que Y vaille n. Deuxième question : pour n égal à 10, calculer la probabilité que X soit nulle, que X vaille 2, que X soit au plus 2, et que X dépasse 2, puis l'espérance et l'écart type de X, à dix puissance moins six près. Mettez sur pause pour chercher.

X suit la loi binomiale de paramètres n et 0,7, et Y la loi binomiale de paramètres n et 0,3 ; d'ailleurs Y est égale à n moins X. La probabilité que X vaille k est k parmi n, fois 0,7 puissance k, fois 0,3 puissance n moins k ; pour Y, on échange les rôles de 0,7 et 0,3. X est nulle avec la probabilité 0,3 puissance n, et X vaut au moins 1 avec la probabilité 1 moins 0,3 puissance n. Enfin, Y vaut n avec la probabilité 0,3 puissance n : n échecs, c'est zéro succès.

Pour n égal à 10, les petites valeurs de X sont très improbables : zéro succès a une probabilité d'environ six millionièmes, deux succès environ 0,0014, et au plus deux succès environ 0,0016. Plus de deux succès a donc une probabilité d'environ 0,9984. L'espérance vaut 7, et l'écart type est la racine de 2,1, environ 1,449.

Exercice 21, de niveau moyen : la production de montres. Une usine fabrique des montres en deux phases. La première fait apparaître un défaut a dans 2 pour cent des cas, la seconde un défaut b dans 10 pour cent des cas. On tire une montre au hasard. A est l'événement « elle a le défaut a », B l'événement « elle a le défaut b », et on suppose A et B indépendants. Première question : calculer la probabilité des événements suivants. C : la montre a les deux défauts. D : elle n'en a aucun. E : elle en a un seul. On prélève ensuite cinq montres, avec des tirages supposés indépendants, et on admet qu'une montre n'a aucun défaut avec la probabilité 0,882. X est le nombre de montres sans défaut. Deuxième question : expliquer pourquoi X suit une loi binomiale, donner ses paramètres, et calculer la probabilité qu'au moins 4 montres n'aient aucun défaut. Mettez sur pause pour chercher.

Par indépendance, les deux défauts ensemble ont la probabilité 0,02 fois 0,1, soit 0,002. Aucun défaut : 0,98 fois 0,9, soit 0,882. Un seul défaut : ce qui reste, 1 moins 0,002 moins 0,882, soit 0,116.

Cinq épreuves indépendantes, succès « sans défaut » de probabilité 0,882 : X suit la loi binomiale de paramètres 5 et 0,882. Au moins 4 montres sans défaut, c'est 4 ou 5 : environ 0,357 plus 0,534, soit environ 0,891.

Exercice 22, de niveau moyen : tirages de boules et loi binomiale. Une boîte contient quatre boules rouges, trois vertes et sept jaunes. On tire simultanément deux boules. A est l'événement « deux boules de même couleur », B l'événement « deux boules de couleurs différentes ». Première question : calculer les probabilités de A et de B en fractions irréductibles. On répète dix fois l'épreuve, en remettant les boules après chaque tirage, et X est le nombre de fois où A se réalise. Deuxième question : donner la loi de X, calculer son espérance, et dire ce qu'elle représente. Mettez sur pause pour chercher.

Il y a 91 paires. Les paires de même couleur sont 6 rouges, 3 vertes et 21 jaunes, soit 30 : A a la probabilité 30 sur 91, et B le reste, 61 sur 91. X suit la loi binomiale de paramètres 10 et 30 sur 91. Son espérance vaut 300 sur 91, environ 3,3 : sur un grand nombre de parties de dix épreuves, on obtient en moyenne environ 3,3 fois deux boules de même couleur.

## Loi de Poisson

Exercice 23, de niveau facile : utilisation d'une loi de Poisson, première partie. X suit la loi de Poisson de paramètre 4. Calculer la probabilité que X vaille 6, puis la probabilité que X soit entre 3 et 5, et celle que X soit entre 7 inclus et 9 exclu. Mettez sur pause pour chercher.

On lit la colonne lambda égale 4 de la table. La probabilité que X vaille 6 est 0,1042. Entre 3 et 5, on additionne les valeurs pour 3, 4 et 5 : 0,5471. Entre 7 inclus et 9 exclu, ce sont les valeurs 7 et 8 : 0,0893.

Exercice 24, de niveau moyen : utilisation d'une loi de Poisson, deuxième partie. X suit la loi de Poisson de paramètre lambda. Déterminer lambda dans trois cas : quand la probabilité que X vaille 3 est 0,1404 ; quand la probabilité que X soit nulle est 0,1353 ; et, au centième près, quand la probabilité que X soit nulle est 0,5746. Mettez sur pause pour chercher.

Premier cas : dans la ligne k égale 3 de la table, la valeur 0,1404 se trouve dans la colonne lambda égale 5. Deuxième cas : la probabilité que X soit nulle vaut e puissance moins lambda ; elle vaut 0,1353 pour lambda égal à 2, qu'on lise la table ou qu'on calcule moins le logarithme de 0,1353. Troisième cas : lambda vaut moins le logarithme de 0,5746, environ 0,55.

Exercice 25, de niveau moyen : lecture inverse de la table. X suit la loi de Poisson de paramètre 7. Déterminer la plus petite valeur de k telle que la probabilité que X soit inférieure ou égale à k soit au moins 0,80. Mettez sur pause pour chercher.

La méthode : on cumule les probabilités de la colonne lambda égale 7, jusqu'à dépasser 0,80. Jusqu'à 7, on a environ 0,60 ; jusqu'à 8, environ 0,73 ; jusqu'à 9, environ 0,83. Donc k vaut 9.

Exercice 26, de niveau facile : détermination du paramètre. X suit une loi de Poisson, et la probabilité que X soit nulle vaut 0,3. Déterminer lambda au centième près. Mettez sur pause pour chercher.

e puissance moins lambda vaut 0,3, donc lambda vaut moins le logarithme de 0,3, environ 1,20.

Exercice 27, de niveau facile : supermarché et clientèle. Le gérant d'un supermarché a observé que le nombre X de clients qui entrent et font un achat de moins de 15 euros, sur une demi-heure, suit la loi de Poisson de paramètre 10. Quelle est la probabilité que, sur une demi-heure, 7 personnes fassent chacune un achat de moins de 15 euros ? Et quelle est la probabilité que X soit inférieure à 10 ? Mettez sur pause pour chercher.

Dans la table, avec lambda égal à 10, la probabilité que X vaille 7 est 0,0901. La probabilité que X soit inférieure à 10 s'obtient en additionnant les valeurs de 0 à 9 : environ 0,458.

Exercice 28, de niveau facile : il faut éliminer ! 3 pour cent des bouteilles d'eau d'une usine sont défectueuses. X est le nombre de bouteilles défectueuses dans un lot de 100 bouteilles prises au hasard, et on admet que X suit la loi de Poisson de paramètre 3. Calculer la probabilité des événements suivants. A : le lot n'a aucune bouteille défectueuse. B : il en a exactement deux. C : il en a au plus deux. Mettez sur pause pour chercher.

Le paramètre 3, c'est 100 fois 0,03, le nombre moyen de bouteilles défectueuses par lot. Dans la table : aucune bouteille défectueuse, 0,0498 ; exactement deux, 0,224 ; au plus deux, on additionne les valeurs pour 0, 1 et 2, soit 0,4232.

Exercice 29, de niveau moyen : les bons de commande. Dans une entreprise de vente par correspondance, 5 pour cent des bons de commande comportent au moins une erreur. On prélève 100 bons parmi ceux d'une journée, ce qu'on assimile à un tirage avec remise. X est le nombre de bons erronés, et on admet que X suit la loi de Poisson de paramètre 5. Première question : calculer la probabilité de E un, « exactement 5 bons erronés », de E deux, « moins de 5 bons erronés », et de E trois, « au moins 5 bons erronés ». Deuxième question : déterminer le plus petit entier k tel que la probabilité d'avoir moins de k erreurs soit supérieure à 0,9. Mettez sur pause pour chercher.

On lit la colonne lambda égale 5. Exactement 5 bons erronés : 0,1755. Moins de 5, c'est au plus 4 : on additionne les valeurs de 0 à 4, soit 0,4405. Au moins 5, c'est le contraire : 0,5595.

Pour la deuxième question, attention au « moins de k » : on cherche la probabilité que X soit au plus k moins 1. En cumulant, on trouve environ 0,867 jusqu'à 8, et environ 0,932 jusqu'à 9. Donc k moins 1 vaut 9, et k vaut 10.
