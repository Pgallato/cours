---
source: 501048b6a542bcac057f1fdb4882c801dd68bc14
---

Les énoncés de ce chapitre et les résultats sont ceux du recueil d'exercices ; les raisonnements ont été ajoutés. Les outils sont au chapitre sur le dénombrement et les probabilités.

## Probabilités totales

Exercice de niveau moyen : plantes et herbicide. Dans un champ, on trouve seulement trois espèces de plantes, A, B et C. 12 pour cent des plantes de l'espèce A, 7 pour cent de celles de l'espèce B et 15 pour cent de celles de l'espèce C résistent à l'herbicide commun. De plus, 30 pour cent des plantes du champ sont de l'espèce A et 20 pour cent de l'espèce B. Question a : on prélève une plante au hasard ; quelle est la probabilité qu'elle résiste à l'herbicide ? Question b : une deuxième plante, prélevée au hasard, résiste à l'herbicide ; quelle est la probabilité qu'elle soit de l'espèce A ? Mettez sur pause pour chercher.

La méthode : l'espèce C représente ce qui reste, soit 50 pour cent des plantes. Les trois espèces forment un système complet, on applique donc la formule des probabilités totales. On note R l'événement « résistante ». La probabilité de R est la somme, pour chaque espèce, de la part de l'espèce fois son taux de résistance : 0,3 fois 0,12, plus 0,2 fois 0,07, plus 0,5 fois 0,15. On trouve 0,125.

Pour la question b, on remonte le temps avec la formule de Bayes : la probabilité de A sachant R, c'est la probabilité de A inter R, soit 0,036, divisée par la probabilité de R, 0,125. On trouve 0,288. Ce sont bien les résultats du recueil : 0,125 et 0,288.

## Arrangements

Exercice de niveau facile : boules numérotées et jetons. Première partie : une boîte contient 15 boules numérotées de 1 à 15. On tire 4 boules sans remise et on note la série des 4 nombres dans l'ordre. Combien y a-t-il de tirages possibles ? Deuxième partie : un sac contient 10 jetons, 6 noirs numérotés de 1 à 6 et 4 rouges numérotés de 7 à 10. On tire successivement, sans remise, 3 jetons. Combien y a-t-il de tirages possibles ? Combien comportent 3 jetons noirs ? Combien comportent 2 jetons noirs et 1 rouge ? Mettez sur pause pour chercher.

La méthode : les tirages sont successifs et sans remise, donc l'ordre compte et il n'y a pas de répétition. Ce sont des arrangements. Pour les boules, on compte les arrangements de 4 parmi 15 : factorielle 15 sur factorielle 11, c'est-à-dire 15 fois 14 fois 13 fois 12, soit 32 760.

Pour les jetons : 10 fois 9 fois 8, soit 720 tirages. Trois noirs : 6 fois 5 fois 4, soit 120. Deux noirs et un rouge : on choisit d'abord la position du rouge parmi les trois tirages, 3 façons, puis on remplit dans l'ordre, 6 fois 5 pour les noirs et 4 pour le rouge. Cela fait 360. Le recueil donne factorielle 15 sur factorielle 11, puis 720, 120 et 360.

## Permutations

Exercice de niveau moyen : la table et le banc. Première question : de combien de manières huit personnes peuvent-elles se placer autour d'une table ? Deuxième question : des touristes, 4 Américains, 5 Suisses et 7 Japonais, doivent s'asseoir dans cet ordre sur un même grand banc, en restant groupés par nationalité. Combien y a-t-il de dispositions possibles ? Mettez sur pause pour chercher.

Autour d'une table ronde, deux placements qui se déduisent l'un de l'autre par une rotation sont identiques. On fixe donc la place d'une personne et on range les 7 autres : factorielle 7, soit 5 040 placements. Si les 8 places sont numérotées, on compte en revanche factorielle 8, soit 40 320 placements : c'est la réponse que donne le recueil.

Pour le banc, l'ordre des groupes est imposé : Américains, puis Suisses, puis Japonais. On permute seulement à l'intérieur de chaque groupe : factorielle 4 fois factorielle 5 fois factorielle 7, soit 14 515 200 dispositions.

## Combinaisons

Exercice de niveau facile : mains et commissions. Combien y a-t-il de mains de 5 cartes dans un jeu de 52 cartes ? Et à l'Assemblée nationale, qui compte 577 députés, combien de commissions de 15 membres peut-on former ? Mettez sur pause pour chercher.

Dans les deux cas, les groupes ne sont pas ordonnés : ce sont des combinaisons. Il y a 5 parmi 52, soit 2 598 960 mains. Et 15 parmi 577 commissions, environ 1,665 fois dix puissance 29.

Exercice de niveau facile : le conseil municipal. Parmi les 25 conseillers municipaux d'une petite ville, on élit trois maires adjoints. Combien y a-t-il de résultats possibles ? Mettez sur pause pour chercher.

Les trois adjoints ne sont pas distingués : on compte les combinaisons de 3 parmi 25, soit 25 fois 24 fois 23, divisé par 6 : 2 300 résultats. S'ils avaient des rangs, premier, deuxième et troisième adjoint, on compterait des arrangements, soit 13 800.

Exercice de niveau facile : les inscriptions au concours. Les 24 élèves d'une classe doivent s'inscrire à un concours par Internet, en établissant une liste de passage. Combien y a-t-il de manières de constituer cette liste ? Mettez sur pause pour chercher.

Une liste de passage est un ordre sur les 24 élèves : c'est une permutation, factorielle 24, environ 6,2 fois dix puissance 23.

## Principe multiplicatif

Exercice de niveau facile : que de menus ! Combien de menus différents peut-on composer avec le choix entre 3 entrées, 2 plats et 4 desserts ? Mettez sur pause pour chercher.

Principe multiplicatif : 3 fois 2 fois 4, soit 24 menus.

Exercice de niveau facile : que de choix ! Une femme a 4 jupes, 5 chemisiers et 3 vestes. Elle choisit au hasard une jupe, un chemisier et une veste. De combien de façons peut-elle s'habiller ? Mettez sur pause pour chercher.

4 fois 5 fois 3, soit 60 façons.

Exercice de niveau moyen : les nombres à 4 chiffres. Soit A l'ensemble des nombres de quatre chiffres. Question a : combien A a-t-il d'éléments ? Question b : combien de nombres de quatre chiffres distincts peut-on former ? Question c : combien de nombres ont au moins deux chiffres identiques ? Mettez sur pause pour chercher.

Question a : le premier chiffre va de 1 à 9, les trois autres de 0 à 9. Cela fait 9 fois dix au cube, soit 9 000 nombres, de 1 000 à 9 999. Question b : 9 choix pour le premier chiffre, qui n'est pas 0 ; puis 9 pour le deuxième, qui peut être 0 mais pas le premier ; puis 8, puis 7. On trouve 4 536. Question c : c'est le contraire de la question b, donc 9 000 moins 4 536, soit 4 464.

Exercice de niveau moyen : le digicode. Un clavier de 9 touches, 3 lettres A, B, C et 6 chiffres de 1 à 6, sert à composer le code d'entrée d'un immeuble : une lettre suivie d'un nombre de 3 chiffres, distincts ou non. Question a : combien de codes différents ? Question b : combien de codes sans le chiffre 1 ? Question c : combien avec au moins une fois le chiffre 1 ? Question d : combien avec des chiffres distincts ? Mettez sur pause pour chercher.

Question a : 3 lettres, puis 6 choix pour chaque chiffre, soit 3 fois 6 au cube : 648 codes. Question b : il ne reste que 5 chiffres possibles, soit 3 fois 5 au cube : 375. Question c : par le contraire, 648 moins 375, soit 273. Question d : 3 fois 6 fois 5 fois 4, soit 360.

## Anagrammes

Exercice de niveau moyen : PATRICE, TABLEAU, ANAGRAMME. On s'intéresse aux anagrammes du mot PATRICE. Question a : les dénombrer. Question b : combien commencent et finissent par une consonne ? Question c : combien commencent et finissent par une voyelle ? Question d : combien commencent par une consonne et finissent par une voyelle ? Question e : combien commencent par une voyelle et finissent par une consonne ? Enfin, combien y a-t-il d'anagrammes du mot TABLEAU, et du mot ANAGRAMME ? Mettez sur pause pour chercher.

La méthode : PATRICE a 7 lettres distinctes, 4 consonnes, P, T, R et C, et 3 voyelles, A, I et E. On place d'abord les lettres imposées aux extrémités, puis on permute les 5 lettres du milieu, ce qui fait factorielle 5, soit 120.

Question a : factorielle 7, soit 5 040. Question b : deux consonnes distinctes, dans l'ordre, aux extrémités, 4 fois 3, puis factorielle 5 : 1 440. Question c : 3 fois 2 fois factorielle 5, soit 720. Questions d et e : 4 fois 3 fois factorielle 5, ou 3 fois 4 fois factorielle 5, soit 1 440 chacune. Vérification : la somme des quatre cas redonne bien 5 040.

TABLEAU a 7 lettres dont deux A : factorielle 7 divisée par factorielle 2, soit 2 520. ANAGRAMME a 9 lettres, avec trois A et deux M : factorielle 9 divisée par factorielle 3 et factorielle 2, soit 30 240. Ce sont les résultats du recueil, qui ne répète pas celui de la question e.

## Contrôle qualité

Exercice de niveau moyen : prélèvement de quatre pièces. Dans un lot de vingt pièces fabriquées, on en prélève simultanément quatre. Combien de prélèvements différents peut-on obtenir ? On suppose ensuite que quatre pièces sur les vingt sont mauvaises. Combien de prélèvements ont quatre pièces bonnes ? Une pièce et une seule mauvaise ? Au moins une pièce mauvaise ? Mettez sur pause pour chercher.

Le prélèvement est simultané : on compte des combinaisons. 4 parmi 20 donne 4 845 prélèvements. Quatre bonnes : 4 parmi les 16 bonnes, soit 1 820. Exactement une mauvaise : 1 mauvaise parmi 4, fois 3 bonnes parmi 16, soit 4 fois 560, 2 240. Au moins une mauvaise : par le contraire, 4 845 moins 1 820, soit 3 025.

## Probabilités conditionnelles

Exercice de niveau facile : langues au boulot ! Une société compte 40 pour cent de cadres, et 20 pour cent d'entre eux parlent anglais. On interroge un employé au hasard. On note C l'événement « c'est un cadre » et A l'événement « il parle anglais ». Première question : traduire les données avec A et C. Deuxième question : calculer la probabilité que l'employé soit un cadre qui parle anglais. Mettez sur pause pour chercher.

La probabilité de C vaut 0,4. Et la probabilité de A sachant C vaut 0,2 : l'expression « 20 pour cent d'entre eux » désigne une probabilité sachant C. Un cadre qui parle anglais, c'est A inter C : la probabilité de C fois celle de A sachant C, 0,4 fois 0,2, soit 0,08.

Exercice de niveau moyen : voiture et téléviseur. Dans une population, 60 pour cent des familles ont une voiture, 65 pour cent un téléviseur, et 24 pour cent n'ont ni l'un ni l'autre. On choisit une famille au hasard. Quelle est la probabilité qu'elle ait une voiture sachant qu'elle a un téléviseur ? Mettez sur pause pour chercher.

La méthode : « ni voiture ni téléviseur » est le contraire de « voiture ou téléviseur ». La probabilité de V union T vaut donc 1 moins 0,24, soit 0,76. On en déduit l'intersection : 0,6 plus 0,65 moins 0,76, soit 0,49. Enfin, la probabilité de V sachant T vaut 0,49 divisé par 0,65, soit 49 sur 65, environ 0,754.

Exercice de niveau facile : le jeu de boules. On dispose de deux urnes indiscernables, U un et U deux. U un contient 4 boules rouges et 3 vertes ; U deux contient 2 rouges et 1 verte. On choisit une urne au hasard, puis on tire une boule de cette urne. À l'aide d'un arbre de probabilités, calculer la probabilité de tirer une boule rouge. Mettez sur pause pour chercher.

L'arbre a deux étages. Au premier, chaque urne a la probabilité un demi. Au second, la probabilité de rouge vaut 4 septièmes dans U un et deux tiers dans U deux. On additionne les deux chemins qui mènent à rouge : un demi fois 4 septièmes, plus un demi fois deux tiers, soit 2 septièmes plus un tiers. On trouve 13 sur 21.

Exercice de niveau facile : le taux de glycémie. On teste un médicament sur des personnes dont la glycémie est anormalement élevée. 60 pour cent des individus prennent le médicament, les autres un placebo. On constate une baisse de la glycémie chez 80 pour cent de ceux qui ont pris le médicament, et aucune baisse chez 90 pour cent de ceux qui ont pris le placebo. On choisit une personne au hasard. Calculer la probabilité de l'événement B, « sa glycémie baisse ». Mettez sur pause pour chercher.

Sous placebo, la baisse a donc lieu dans 10 pour cent des cas. Par les probabilités totales : 0,6 fois 0,8, plus 0,4 fois 0,1, soit 0,48 plus 0,04, c'est-à-dire 0,52.

Exercice de niveau moyen : histoire de gènes. Dans une population, 55 pour cent des individus ont le caractère A, 42 pour cent le caractère B, et 27 pour cent n'ont ni A ni B. On choisit un individu au hasard. Calculer la probabilité qu'il ait A sachant qu'il a B, puis la probabilité qu'il ait B sachant qu'il a A. Mettez sur pause pour chercher.

Même méthode que pour la voiture et le téléviseur. La probabilité de A union B vaut 1 moins 0,27, soit 0,73. L'intersection vaut 0,55 plus 0,42 moins 0,73, soit 0,24. Alors A sachant B vaut 0,24 sur 0,42, soit 4 septièmes ; et B sachant A vaut 0,24 sur 0,55, soit 24 sur 55.

Exercice de niveau facile : gâteau à la crème ou aux fruits ? Dans la vitrine de la cafétéria, 60 pour cent des gâteaux sont à base de crème ; parmi eux, 30 pour cent ont aussi des fruits ; parmi les gâteaux sans crème, 80 pour cent ont des fruits. On prend un gâteau au hasard. Calculer la probabilité d'avoir : a, un gâteau à la crème avec des fruits ; b, un gâteau avec des fruits mais sans crème ; c, un gâteau avec des fruits. Mettez sur pause pour chercher.

Question a : 0,6 fois 0,3, soit 0,18. Question b : 0,4 fois 0,8, soit 0,32. Question c : on additionne les deux, 0,5.

## Tableaux à double entrée

Exercice de niveau moyen : diagramme, tableau et carte bancaire. Une entreprise fabrique des cartes bancaires. Une carte peut être défectueuse à cause d'au moins un des deux défauts, a et b. Dans un lot de 10 000 cartes, 2 pour cent présentent le défaut a, 8 pour cent le défaut b, et 0,16 pour cent les deux défauts à la fois. La première question manque dans le recueil, qui commence à la deuxième.

Deuxième question : compléter un tableau à double entrée. En colonnes, les cartes qui ont le défaut a, celles qui ne l'ont pas, et le total ; en lignes, les cartes qui ont le défaut b, celles qui ne l'ont pas, et le total. Troisième question : on prélève une carte au hasard parmi les 10 000. Déterminer la probabilité de chacun des événements suivants. E un : la carte présente au moins un des deux défauts. E deux : elle présente un défaut et un seul. E trois : elle ne présente aucun défaut. Mettez sur pause pour chercher.

La méthode : on convertit en nombres de cartes. 200 cartes ont le défaut a, 800 le défaut b, et 16 les deux. On remplit d'abord la case des deux défauts, puis on complète par différences. Les cartes avec b seulement sont 784, celles avec a seulement sont 184, et celles sans aucun défaut sont 9 016. Les totaux sont 200 et 9 800 pour les colonnes, 800 et 9 200 pour les lignes.

Au moins un défaut : 16 plus 784 plus 184, sur 10 000, soit 0,0984. Un seul défaut : 784 plus 184, sur 10 000, soit 0,0968. Aucun défaut : 9 016 sur 10 000, soit 0,9016.

Exercice de niveau moyen : incidents de paiement. Dans une entreprise, sur 1 000 clients de la C E E, 70 pour cent sont français ; 5 pour cent des clients français ont eu un incident de paiement dans l'année, contre 10 pour cent des clients étrangers. Première question : faire un tableau résumant la situation. On prélève un client au hasard, et on note F « le client est français », E « il est étranger », I « il a eu un incident de paiement », et I barre « il n'en a pas eu ». Deuxième question : déterminer avec le tableau les probabilités de F, de E, de I, de I barre, de F inter I, de E inter I barre, et de F union I. Troisième question : déterminer directement avec le tableau la probabilité de F sachant I et celle de E sachant I barre. Quatrième question : vérifier ces résultats avec la définition des probabilités conditionnelles. Mettez sur pause pour chercher.

Le tableau croise la nationalité et les incidents. Il y a 700 Français, dont 35 avec incident et 665 sans ; 300 étrangers, dont 30 avec incident et 270 sans. Au total, 65 clients ont eu un incident et 935 n'en ont pas eu.

On en lit les probabilités en divisant par 1 000. F vaut 0,7, E vaut 0,3, I vaut 0,065, I barre vaut 0,935, F inter I vaut 0,035, et E inter I barre vaut 0,27. Pour F union I, on additionne et on retire l'intersection : 0,7 plus 0,065 moins 0,035, soit 0,73.

Pour une probabilité sachant I, on se place dans la colonne des clients avec incident : 35 Français sur 65, environ 0,5385. Pour E sachant I barre, dans la colonne sans incident : 270 sur 935, environ 0,2888. Avec la définition, 0,035 divisé par 0,065, et 0,27 divisé par 0,935, on retrouve les mêmes valeurs.

Exercice de niveau moyen : les puces de deux ateliers. Deux ateliers, 1 et 2, d'une même entreprise produisent chaque jour 1 000 et 800 puces électroniques du même modèle. 2 pour cent des puces de l'atelier 1 et 3 pour cent de celles de l'atelier 2 sont défectueuses. Première question : compléter un tableau de la production journalière, avec en lignes les deux ateliers et le total, et en colonnes les puces défectueuses, non défectueuses, et le total. Un jour donné, on prélève une puce au hasard parmi les 1 800. On note A « elle vient de l'atelier 1 », B « elle vient de l'atelier 2 », D « elle est défectueuse » et D barre « elle ne l'est pas ». Deuxième question : déterminer avec le tableau les probabilités de D, de A inter D, de A sachant D, de D barre, de B inter D barre et de B sachant D barre. Mettez sur pause pour chercher.

L'atelier 1 produit 20 puces défectueuses et 980 bonnes ; l'atelier 2, 24 défectueuses et 776 bonnes. Au total, 44 défectueuses et 1 756 bonnes.

On divise par 1 800 pour les probabilités simples et les intersections : D vaut environ 0,0244, A inter D environ 0,0111, D barre environ 0,9756, et B inter D barre environ 0,4311. Pour les probabilités conditionnelles, on se restreint à la colonne concernée : A sachant D, c'est 20 sur 44, environ 0,4545 ; B sachant D barre, c'est 776 sur 1 756, environ 0,4419.

## Autres situations

Exercice de niveau moyen : le dé truqué. On lance un dé cubique truqué, de faces 1 à 6. On note p i la probabilité d'obtenir i. Première question : calculer les six probabilités, sachant que p deux égale p quatre, p quatre égale p six, p un égale p trois, p trois égale p cinq, et p six égale deux fois p cinq. Deuxième question : calculer la probabilité d'obtenir un résultat pair, puis celle d'obtenir un résultat supérieur ou égal à 4. Mettez sur pause pour chercher.

La méthode : les faces impaires ont toutes la même probabilité, qu'on note p, et les faces paires valent toutes deux p. La somme des six probabilités vaut 1, donc 3 p plus 6 p égale 1, et p vaut un neuvième. Les faces impaires valent un neuvième, les faces paires deux neuvièmes. Résultat pair : 3 fois deux neuvièmes, soit deux tiers. Supérieur ou égal à 4 : on additionne les faces 4, 5 et 6, deux plus un plus deux neuvièmes, soit 5 neuvièmes.

Exercice de niveau difficile : le contrôle des stylos. Une usine fabrique des stylos à bille ; 90 pour cent de la production n'a pas de défaut. Chaque stylo passe un contrôle, qui refuse 94 pour cent des stylos avec défaut et accepte 92 pour cent des stylos sans défaut. On prélève un stylo au hasard avant le contrôle. On note D « le stylo a un défaut » et A « il est accepté ». Première question : déduire de l'énoncé la probabilité de D barre, celle de A sachant D barre, celle de A barre sachant D, puis celle de A sachant D. Deuxième question : calculer la probabilité de E un, « le stylo est accepté et n'a pas de défaut », et de E deux, « il est accepté et a un défaut ». Troisième question : la probabilité que le stylo soit accepté. Quatrième question : le contrôle permet-il d'affirmer que moins de 1 pour cent des stylos acceptés ont un défaut ? Mettez sur pause pour chercher.

La méthode : traduire chaque pourcentage en probabilité, en repérant s'il porte sur toute la production ou sur une partie seulement. D barre vaut 0,9 ; A sachant D barre vaut 0,92 ; A barre sachant D vaut 0,94, donc A sachant D vaut 0,06.

Ensuite, on multiplie le long de l'arbre. Accepté sans défaut : 0,9 fois 0,92, soit 0,828. Accepté avec défaut : 0,1 fois 0,06, soit 0,006. La probabilité d'être accepté est la somme, 0,834.

Pour la dernière question, on calcule la probabilité de D sachant A, par la formule de Bayes : 0,006 divisé par 0,834, environ 0,0072. C'est moins de 0,01 : oui, moins de 1 pour cent des stylos acceptés ont un défaut.

Exercice de niveau moyen : tirage de boules. Un sac contient 9 boules indiscernables au toucher : quatre blanches numérotées de 1 à 4 et cinq noires numérotées de 1 à 5. On tire simultanément 3 boules. Calculer les probabilités des événements suivants. A : toutes les boules sont blanches. B : les boules sont de couleurs différentes. C : il y a plus de boules blanches que de noires. D : les numéros des boules sont impairs. Mettez sur pause pour chercher.

L'univers compte 3 parmi 9, soit 84 tirages. Toutes blanches : 3 parmi 4, soit 4 tirages, et la probabilité vaut un vingt et unième. Couleurs différentes : avec seulement deux couleurs, cela veut dire que les deux couleurs sont présentes. On passe par le contraire, tirages unicolores : 4 tout blancs et 10 tout noirs, soit 14 ; la probabilité vaut 1 moins 14 sur 84, soit cinq sixièmes. Plus de blanches que de noires : trois blanches, 4 tirages, ou deux blanches et une noire, 6 fois 5, soit 30 tirages ; au total 34 sur 84, soit 17 sur 42. Numéros impairs : les boules impaires sont les blanches 1 et 3 et les noires 1, 3 et 5, soit 5 boules ; 3 parmi 5 donne 10 tirages, et la probabilité vaut 5 sur 42.

Exercice de niveau difficile : des jetons dans une urne. On place dans une urne trois jetons verts numérotés de 1 à 3, quatre jaunes numérotés de 1 à 4 et deux noirs numérotés de 1 à 2. On tire simultanément trois jetons. Première question : déterminer le nombre total de tirages, puis le nombre de tirages unicolores, bicolores et tricolores. On s'intéresse ensuite à la somme des numéros des trois jetons. Deuxième question : déterminer le nombre de tirages donnant une somme de 10, puis une somme de 7. Mettez sur pause pour chercher.

Il y a 84 tirages au total. Unicolores : 1 tout vert et 4 tout jaunes ; aucun tout noir, puisqu'il n'y a que deux noirs ; soit 5 tirages. Tricolores : un jeton de chaque couleur, 3 fois 4 fois 2, soit 24. Les bicolores sont le reste : 84 moins 5 moins 24, soit 55.

Pour la somme de 10 : le seul jeton numéroté 4 est jaune, et il faut 4 plus 3 plus 3, avec les deux jetons 3, le vert et le jaune. Il n'y a qu'un seul tirage.

Pour la somme de 7, on énumère les triplets de numéros possibles : 1, 2, 4 ; 1, 3, 3 ; et 2, 2, 3. Le triplet 1, 1, 5 est impossible, faute de jeton 5. Pour 1, 2, 4 : le 4 est le jaune, puis un jeton 1 parmi trois et un jeton 2 parmi trois, soit 9 tirages. Pour 1, 3, 3 : les deux jetons 3, et un jeton 1 parmi trois, soit 3 tirages. Pour 2, 2, 3 : deux jetons 2 parmi trois, 3 façons, et un jeton 3 parmi deux, soit 6 tirages. Au total, 18 tirages.

Exercice de niveau difficile : des boules dans une urne. Une urne contient 10 boules blanches, 5 noires et 5 rouges. On tire 3 boules successivement sans remise. Quelle est la probabilité d'avoir : premièrement, la première boule blanche et les deux autres rouges ; deuxièmement, les deux premières boules noires ; troisièmement, une boule blanche et deux rouges ; quatrièmement, au moins une boule blanche ; cinquièmement, trois boules de même couleur ? Mettez sur pause pour chercher.

La méthode : les tirages sont ordonnés, il y a 20 fois 19 fois 18, soit 6 840 issues équiprobables. Première boule blanche puis deux rouges : 10 fois 5 fois 4, sur 6 840, soit 5 sur 171. Deux premières noires : 5 vingtièmes fois 4 dix-neuvièmes, la troisième étant quelconque, soit un dix-neuvième. Une blanche et deux rouges dans n'importe quel ordre : la blanche peut être en position 1, 2 ou 3, donc 3 fois 5 sur 171, soit 15 sur 171. Au moins une blanche : le contraire, aucune blanche, vaut 10 fois 9 fois 8 sur 6 840, soit 2 sur 19 ; la probabilité cherchée vaut donc 17 sur 19. Trois boules de même couleur : on additionne les tirages tout blancs, tout noirs et tout rouges, ce qui fait 840 sur 6 840, soit 7 sur 57.
