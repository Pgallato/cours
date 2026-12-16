---
source: 665e880f1344fb465beb0ef78e5fe0593e5b39d4
---

Les énoncés de ce chapitre sont ceux du TD 1, « Exercices de dénombrement et de probabilités sur un ensemble fini ». Les outils utilisés sont rappelés au chapitre sur le dénombrement et les probabilités.

Rappels du sujet. Si une expérience aléatoire a un ensemble fini d'issues, oméga, et si toutes les issues sont équiprobables, alors, pour tout événement A inclus dans oméga, la probabilité de A est le nombre d'éléments de A divisé par le nombre d'éléments de oméga. On rappelle aussi que le nombre de combinaisons de p éléments parmi n, noté p parmi n, vaut factorielle n, divisée par factorielle p fois factorielle de n moins p.

## Dénombrement

Exercice 1, de niveau facile : le repas. Un restaurant propose 3 entrées et 4 plats principaux. Combien de repas différents, composés d'une entrée et d'un plat principal, peut-on choisir ? Mettez sur pause pour chercher.

On applique le principe multiplicatif : 3 choix d'entrée fois 4 choix de plat, soit 12 repas.

Exercice 2, de niveau facile : trois lancers. On lance une pièce de monnaie trois fois. Chaque lancer donne pile ou face. Combien de suites de résultats différentes peut-on obtenir ? Mettez sur pause pour chercher.

Ce sont des suites ordonnées, avec répétition : deux possibilités à chaque lancer, donc deux puissance trois, soit 8 suites. De pile, pile, pile jusqu'à face, face, face.

Exercice 3, de niveau facile : les délégués. Dans une classe de 10 élèves, on veut choisir deux délégués. Combien de groupes de deux délégués peut-on former ? Mettez sur pause pour chercher.

Un groupe n'est pas ordonné : choisir Paul puis Léa, c'est le même groupe que Léa puis Paul. On compte donc les combinaisons de 2 parmi 10 : 10 fois 9, divisé par 2, soit 45 groupes.

Exercice 4, de niveau moyen : deux as. On tire simultanément 5 cartes dans un jeu de 32 cartes qui contient 4 as. Calculer la probabilité d'obtenir exactement deux as. Mettez sur pause pour chercher.

La méthode : le tirage est simultané, donc l'univers est l'ensemble des combinaisons de 5 cartes parmi 32, soit 201 376 mains. Pour les cas favorables, on choisit 2 as parmi les 4, ce qui fait 6 façons, puis 3 cartes parmi les 28 autres, ce qui fait 3 276 façons. On multiplie, et on divise par le nombre total de mains. La probabilité vaut environ 0,098, un peu moins de 10 pour cent.

Exercice 5, de niveau moyen : les nombres pairs. On veut former un nombre pair de quatre chiffres distincts avec les chiffres de 0 à 6. Le premier chiffre ne peut pas être 0. Combien de nombres peut-on former ? Mettez sur pause pour chercher.

La méthode : le dernier chiffre doit être pair, donc 0, 2, 4 ou 6. Mais le 0 est aussi interdit en tête, donc on distingue deux cas. Premier cas, le dernier chiffre est 0 : le premier chiffre se choisit parmi les 6 restants, de 1 à 6, puis les deux chiffres du milieu, ordonnés et distincts, parmi les 5 qui restent. Cela fait 6 fois 5 fois 4, soit 120 nombres. Deuxième cas, le dernier chiffre est 2, 4 ou 6, soit 3 choix : le premier chiffre ne peut être ni 0 ni le dernier, il reste 5 choix ; puis 5 fois 4 pour le milieu. Cela fait 3 fois 5 fois 5 fois 4, soit 300 nombres. Au total, 120 plus 300 : 420 nombres.

Exercice 6, de niveau moyen : les groupes mixtes. Une classe compte 7 filles et 5 garçons. On choisit un groupe de 3 élèves. Combien de groupes contenant au moins une fille et au moins un garçon peut-on former ? Mettez sur pause pour chercher.

La méthode : plutôt que de compter directement, on retire du total les groupes qui ne sont pas mixtes. Il y a 220 groupes de 3 parmi 12. Parmi eux, 35 n'ont que des filles, 3 parmi 7, et 10 n'ont que des garçons, 3 parmi 5. Il reste 220 moins 35 moins 10, soit 175 groupes mixtes.

Exercice 7, de niveau difficile : les anagrammes du mot ANANAS. Question a : combien existe-t-il d'anagrammes différentes ? Question b : combien commencent par la lettre A ? Question c : combien ne contiennent pas deux lettres N consécutives ? Mettez sur pause pour chercher.

Question a. Le mot a 6 lettres : A trois fois, N deux fois et S une fois. On divise factorielle 6 par factorielle 3 et factorielle 2, pour ne pas compter plusieurs fois les mêmes mots obtenus en échangeant des lettres identiques : 720 divisé par 12, soit 60 anagrammes.

Question b. On place un A en tête. Il reste à ranger A, A, N, N et S : factorielle 5 divisée par factorielle 2 et factorielle 2, soit 30.

Question c. On range d'abord les lettres A, A, A et S : il y a 4 façons, selon la place du S. Ces 4 lettres créent 5 emplacements : avant, entre, et après elles. Pour que les deux N ne se touchent pas, on les met dans deux emplacements différents : 2 parmi 5, soit 10 façons. Au total, 4 fois 10, soit 40. Vérification : les anagrammes où les deux N sont collés se comptent en traitant NN comme une seule lettre, ce qui donne 20 ; et 60 moins 20 fait bien 40.

## Probabilités sur un ensemble fini

Exercice 8, de niveau facile : l'urne tricolore. Une urne contient 5 boules rouges, 3 bleues et 2 vertes, toutes équiprobables. On tire une boule. Calculer la probabilité d'obtenir : a, une boule rouge ; b, une boule verte ; c, une boule qui n'est pas bleue. Mettez sur pause pour chercher.

Il y a 10 boules équiprobables. Rouge : 5 sur 10, soit 0,5. Verte : 2 sur 10, soit 0,2. Pas bleue : c'est l'événement contraire de bleue, donc 1 moins 3 dixièmes, soit 0,7.

Exercice 9, de niveau facile : deux pièces. On lance deux pièces équilibrées. Question a : déterminer l'ensemble oméga des issues. Question b : calculer la probabilité d'obtenir exactement une fois pile. Question c : la probabilité d'obtenir au moins une fois pile. Mettez sur pause pour chercher.

Oméga contient 4 issues équiprobables : pile pile, pile face, face pile et face face. Exactement une fois pile, ce sont pile face et face pile : 2 sur 4, soit un demi. Au moins une fois pile, c'est le contraire de face face : 1 moins un quart, soit trois quarts.

Exercice 10, de niveau facile : les multiples. On choisit au hasard un entier de 1 à 20. Calculer la probabilité qu'il soit : a, un multiple de 2 ; b, un multiple de 5 ; c, un multiple de 2 ou de 5. Mettez sur pause pour chercher.

Il y a 10 multiples de 2, donc un demi. Les multiples de 5 sont 5, 10, 15 et 20 : 4 sur 20, soit un cinquième. Pour « 2 ou 5 », on utilise la probabilité d'une réunion : on additionne, puis on retire ce qu'on a compté deux fois, les nombres multiples de 2 et de 5 à la fois, c'est-à-dire les multiples de 10, ici 10 et 20. Un demi plus un cinquième moins 2 sur 20, cela donne 12 sur 20, soit trois cinquièmes.

Exercice 11, de niveau moyen : deux dés. On lance deux dés équilibrés à six faces ; les résultats sont des couples ordonnés i, j. On note A l'événement « la somme est supérieure ou égale à 9 » et B l'événement « les deux dés donnent le même résultat ». Calculer la probabilité de A, celle de B, celle de A inter B, et celle de A union B. Mettez sur pause pour chercher.

Il y a 36 couples équiprobables. Pour A, on énumère les couples par somme : 4 couples de somme 9, 3 de somme 10, 2 de somme 11 et 1 de somme 12, soit 10 couples. La probabilité de A vaut 10 sur 36, soit 5 sur 18. Pour B, il y a 6 doubles : un sixième. A inter B, ce sont les doubles de somme au moins 9 : double 5 et double 6, soit 2 sur 36, un dix-huitième. Enfin, A union B : 10 plus 6 moins 2, sur 36, soit 14 sur 36, c'est-à-dire 7 sur 18.

Exercice 12, de niveau moyen : tirage de deux boules. Une urne contient 4 boules rouges, 3 bleues et 2 vertes. On tire simultanément deux boules. Calculer la probabilité : a, que les deux boules soient de la même couleur ; b, d'obtenir au moins une boule rouge ; c, d'obtenir une rouge et une bleue. Mettez sur pause pour chercher.

L'univers compte 2 parmi 9, soit 36 paires. Même couleur : on additionne les paires de rouges, 6, de bleues, 3, et de vertes, 1, soit 10 sur 36, c'est-à-dire 5 sur 18. Au moins une rouge : on passe par le contraire, aucune rouge, c'est-à-dire 2 boules parmi les 5 autres, 10 paires ; la probabilité vaut 1 moins 10 sur 36, soit 13 sur 18. Une rouge et une bleue : 4 fois 3, soit 12 paires sur 36, un tiers.

Exercice 13, de niveau moyen : un QCM au hasard. Un questionnaire a 4 questions, chacune avec trois réponses dont une seule correcte. Un candidat répond complètement au hasard, indépendamment d'une question à l'autre. Calculer la probabilité : a, qu'il donne exactement trois bonnes réponses ; b, au moins une bonne réponse ; c, au moins trois bonnes réponses. Mettez sur pause pour chercher.

La méthode : on reconnaît 4 épreuves indépendantes, avec un succès de probabilité un tiers. Le nombre X de bonnes réponses suit donc la loi binomiale de paramètres 4 et un tiers. Exactement trois bonnes réponses : 3 parmi 4, fois un tiers au cube, fois deux tiers, soit 8 sur 81, environ 0,099. Au moins une : c'est le contraire de zéro bonne réponse, donc 1 moins deux tiers puissance 4, soit 65 sur 81, environ 0,80. Au moins trois : on ajoute la probabilité de quatre bonnes réponses, 1 sur 81, à celle de trois : 9 sur 81, soit un neuvième.

## Probabilités conditionnelles

Rappel du sujet. Soient A et B deux événements, avec la probabilité de B strictement positive. La probabilité de A sachant B est la probabilité de A inter B divisée par la probabilité de B. On en déduit que la probabilité de A inter B est égale à la probabilité de B fois la probabilité de A sachant B.

Exercice 14, de niveau facile : dé et parité. On lance un dé équilibré à six faces et on sait que le résultat est pair. Quelle est la probabilité qu'il soit strictement supérieur à 3 ? Mettez sur pause pour chercher.

Sachant que le résultat est pair, l'univers se réduit à 2, 4 et 6. Parmi eux, 4 et 6 sont supérieurs à 3 : la probabilité vaut deux tiers.

Exercice 15, de niveau moyen : tirage sans remise. Une urne contient 5 boules rouges et 3 bleues. On tire successivement deux boules sans remise. Calculer : a, la probabilité que la deuxième soit rouge sachant que la première est bleue ; b, la probabilité que la deuxième soit rouge sachant que la première est rouge ; c, la probabilité que les deux soient rouges. Mettez sur pause pour chercher.

Après une bleue, il reste 5 rouges sur 7 boules : 5 septièmes. Après une rouge, il reste 4 rouges sur 7 : 4 septièmes. Pour deux rouges, on multiplie la probabilité que la première soit rouge, 5 huitièmes, par la probabilité que la deuxième soit rouge sachant que la première l'est, 4 septièmes : on trouve 20 sur 56, soit 5 sur 14.

Exercice 16, de niveau moyen : les langues étudiées. Dans un groupe d'élèves, 60 pour cent étudient l'anglais, 40 pour cent l'allemand, et 25 pour cent les deux. On choisit un élève au hasard. Calculer : a, la probabilité qu'il étudie l'allemand sachant qu'il étudie l'anglais ; b, la probabilité qu'il étudie l'anglais sachant qu'il étudie l'allemand ; c, la probabilité qu'il étudie les deux langues sachant qu'il en étudie au moins une. Mettez sur pause pour chercher.

On note A l'événement « anglais » et D l'événement « allemand ». La probabilité de A vaut 0,6, celle de D vaut 0,4, et celle de A inter D vaut 0,25. Allemand sachant anglais : 0,25 divisé par 0,6, soit 5 sur 12, environ 0,42. Anglais sachant allemand : 0,25 divisé par 0,4, soit 0,625. Pour la dernière question, on calcule d'abord la probabilité d'étudier au moins une langue : 0,6 plus 0,4 moins 0,25, soit 0,75. Comme A inter D est inclus dans A union D, la probabilité cherchée est 0,25 divisé par 0,75, soit un tiers.
