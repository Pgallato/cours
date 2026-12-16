---
source: 03f0d8666ad1c4a477a3b12c26ac9a493ccbe0e9
---

Ce chapitre rassemble les outils utilisés dans le TD 1 et dans le recueil d'exercices de dénombrement. Il s'agit d'abord de compter des issues, puis d'en déduire des probabilités.

## Factorielle et combinaisons

Définition : la factorielle. Soit n un entier naturel. Sa factorielle, notée n point d'exclamation, et qu'on lit « factorielle n », est le produit de tous les entiers de un à n : un fois deux fois trois, et ainsi de suite, jusqu'à n moins un, fois n.

Remarque : par convention, factorielle zéro vaut un ; c'est un produit vide. Quelques valeurs : factorielle cinq vaut 120, et factorielle dix vaut déjà 3 628 800. La factorielle grandit très vite.

Définition : la combinaison sans répétition de n éléments pris k à k. Le nombre d'ensembles de k éléments qu'on peut former à partir de n éléments se note k parmi n. Il vaut factorielle n, divisé par le produit de factorielle k et de factorielle n moins k.

## Principe multiplicatif

À retenir : le principe multiplicatif. Si un choix se fait en plusieurs étapes successives, avec n un possibilités pour la première étape, n deux pour la deuxième, quel que soit le premier choix, et ainsi de suite jusqu'à n r pour la dernière, alors le nombre total de choix est le produit n un fois n deux, et ainsi de suite, fois n r.

Un exemple : les menus. Avec 3 entrées, 2 plats et 4 desserts, on compose 3 fois 2 fois 4, soit 24 menus différents.

Propriété : les listes avec répétition, qu'on appelle aussi p-listes. Le nombre de suites ordonnées de p éléments choisis parmi n, avec répétition possible, vaut n puissance p. Par exemple, 3 lancers d'une pièce donnent deux puissance trois, c'est-à-dire 8 suites de résultats.

## Arrangements et permutations

Définition : un arrangement de k éléments parmi n est une suite ordonnée de k éléments distincts choisis parmi n. Leur nombre se note A n k. Il vaut n fois n moins un, et ainsi de suite, jusqu'à n moins k plus un. Autrement dit, c'est factorielle n divisé par factorielle n moins k.

Un exemple : le tirage ordonné sans remise. On tire 4 boules sans remise parmi 15 boules numérotées, en tenant compte de l'ordre. Le nombre de tirages est A 15 4, c'est-à-dire 15 fois 14 fois 13 fois 12, ou encore factorielle 15 sur factorielle 11. On trouve 32 760 tirages.

Définition : une permutation de n éléments est une façon de les ranger tous dans un ordre. C'est un arrangement de n éléments parmi n, et il y en a factorielle n.

Propriété : les permutations avec répétition, c'est-à-dire les anagrammes. Si, parmi n objets à ranger, certains sont identiques, par exemple un objet répété k un fois, un autre k deux fois, et ainsi de suite, alors le nombre de rangements différents est factorielle n, divisé par le produit des factorielles k un, k deux, et ainsi de suite. Par exemple, le mot ANANAS a 6 lettres, dont le A trois fois et le N deux fois. Il a donc factorielle six divisé par factorielle trois fois factorielle deux anagrammes, soit 60.

## Combinaisons : choisir sans ordre

Méthode : quel outil choisir ? Deux questions guident le choix : est-ce que l'ordre compte, et est-ce que la répétition est possible ?

Si l'ordre compte et que la répétition est possible, le nombre vaut n puissance k : c'est le cas des codes, des lancers successifs et des tirages avec remise.

Si l'ordre compte mais sans répétition, on compte des arrangements, A n k, égal à factorielle n sur factorielle n moins k : c'est le cas d'un podium, ou d'un tirage successif sans remise.

Si l'ordre ne compte pas et sans répétition, on compte des combinaisons, k parmi n : c'est le cas d'un tirage simultané, d'un groupe, ou d'une main de cartes.

Enfin, pour ranger n objets tous distincts, il y a factorielle n permutations.

Un exemple : les délégués. Dans une classe de 10 élèves, un groupe de 2 délégués est un ensemble, puisque l'ordre ne compte pas. Il y a donc 2 parmi 10 groupes possibles, soit 45.

Propriétés utiles des combinaisons. Zéro parmi n et n parmi n valent tous les deux un. Un parmi n vaut n. k parmi n est égal à n moins k parmi n. Et k parmi n est égal à A n k divisé par factorielle k. Cette dernière égalité dit qu'un ensemble de k éléments correspond à factorielle k arrangements : ses factorielle k ordres possibles.

Attention : pour « au moins un », on passe par le contraire. Pour compter les groupes qui contiennent au moins un élément d'un certain type, on retire du total les groupes qui n'en contiennent aucun. C'est presque toujours plus court que d'additionner les cas « exactement un », « exactement deux », et ainsi de suite.

## Probabilité sur un ensemble fini

À retenir : l'équiprobabilité. Si une expérience aléatoire possède un ensemble fini d'issues, noté oméga, et si toutes les issues sont équiprobables, alors, pour tout événement A inclus dans oméga, la probabilité de A est le cardinal de A divisé par le cardinal de oméga. Autrement dit, le nombre de cas favorables divisé par le nombre de cas possibles.

Propriété : les règles de calcul. Pour tous événements A et B, la probabilité du contraire de A, qu'on note A barre, vaut un moins la probabilité de A. Et la probabilité de A union B vaut la probabilité de A, plus celle de B, moins celle de A inter B. Si A et B sont incompatibles, c'est-à-dire si leur intersection est vide, la probabilité de A union B est simplement la somme des probabilités de A et de B.

Un exemple : exactement deux as. On tire simultanément 5 cartes dans un jeu de 32 cartes qui contient 4 as. Une issue est un ensemble de 5 cartes : le cardinal de oméga est donc 5 parmi 32. Pour avoir exactement deux as, on choisit 2 as parmi les 4, et 3 autres cartes parmi les 28 qui ne sont pas des as. La probabilité vaut donc 2 parmi 4, fois 3 parmi 28, divisé par 5 parmi 32. Cela fait 6 fois 3 276, sur 201 376, soit environ 0,098.

## Probabilités conditionnelles

Définition : la probabilité conditionnelle. Soient A et B deux événements, avec une probabilité de B strictement positive. La probabilité de A sachant B est la probabilité de A inter B, divisée par la probabilité de B. On en déduit une formule très utilisée : la probabilité de A inter B est égale à la probabilité de B, multipliée par la probabilité de A sachant B.

Remarque : l'intuition. Savoir que B est réalisé réduit l'univers à B : on ne regarde plus que la part de A qui se trouve dans B. En situation d'équiprobabilité, la probabilité de A sachant B est donc le cardinal de A inter B divisé par le cardinal de B. Dans les recueils, on la trouve aussi notée P de A barre oblique B, ou P indice B de A.

Définition : l'indépendance. Deux événements A et B sont indépendants si la probabilité de A inter B est égale au produit des probabilités de A et de B. Autrement dit, quand la probabilité de B n'est pas nulle, si la probabilité de A sachant B est égale à la probabilité de A : savoir que B est réalisé ne change pas la probabilité de A.

Attention : indépendants ne veut pas dire incompatibles. Deux événements incompatibles, de probabilités non nulles, ne sont jamais indépendants : si l'un se produit, l'autre devient impossible.

## Probabilités totales et formule de Bayes

Théorème : la formule des probabilités totales. Supposons que les événements B un, jusqu'à B n, forment une partition de oméga : ils sont incompatibles deux à deux, et leur réunion est oméga tout entier. Supposons aussi qu'ils ont des probabilités non nulles. Alors, pour tout événement A, la probabilité de A est la somme, pour i allant de 1 à n, de la probabilité de B i multipliée par la probabilité de A sachant B i.

Théorème : la formule de Bayes. Avec les mêmes hypothèses, et si la probabilité de A est non nulle, la probabilité de B k sachant A vaut la probabilité de B k fois la probabilité de A sachant B k, divisée par la somme, pour i de 1 à n, des probabilités de B i fois les probabilités de A sachant B i. Le dénominateur, c'est exactement la probabilité de A donnée par la formule des probabilités totales.

Un exemple, tiré du recueil : des plantes résistantes à un herbicide. Dans un champ, 30 pour cent des plantes sont de l'espèce A, 20 pour cent de l'espèce B, et 50 pour cent de l'espèce C. Elles sont résistantes à l'herbicide avec les probabilités respectives 0,12, 0,07 et 0,15. On note R l'événement « la plante est résistante ».

Par la formule des probabilités totales, la probabilité de R vaut 0,3 fois 0,12, plus 0,2 fois 0,07, plus 0,5 fois 0,15. Cela fait 0,036 plus 0,014 plus 0,075, soit 0,125.

Puis, par la formule de Bayes, la probabilité qu'une plante résistante soit de l'espèce A vaut 0,036 divisé par 0,125, soit 0,288.

Méthode : l'arbre de probabilités. Sur un arbre, les branches issues de la racine portent les probabilités des B i. Les branches suivantes portent les probabilités conditionnelles, celles de A sachant B i. La probabilité d'un chemin est le produit des probabilités rencontrées le long du chemin. Et la probabilité d'un événement est la somme des probabilités des chemins qui y mènent.

La figure de cette partie montre l'arbre de l'exemple des plantes. De la racine partent trois branches, vers A avec 0,3, vers B avec 0,2, et vers C avec 0,5. De chacune partent deux branches, « résistante » et « non résistante » : 0,12 et 0,88 pour A, 0,07 et 0,93 pour B, 0,15 et 0,85 pour C. Au bout des chemins qui mènent à une plante résistante, on lit leurs produits : 0,036, 0,014 et 0,075.

## Fiche récapitulative

Pour finir, voici les formules à retenir.

La factorielle : factorielle n est le produit des entiers de un à n, et factorielle zéro vaut un.

Avec ordre et avec répétition : n puissance k.

Les arrangements, avec ordre et sans répétition : A n k égale factorielle n sur factorielle n moins k.

Les combinaisons, sans ordre : k parmi n égale factorielle n sur factorielle k fois factorielle n moins k.

Les anagrammes : factorielle n, divisé par le produit des factorielles des nombres de répétitions.

L'équiprobabilité : la probabilité de A est le cardinal de A sur le cardinal de oméga.

La réunion et le contraire : la probabilité de A union B vaut celle de A plus celle de B moins celle de A inter B ; et la probabilité du contraire de A vaut un moins celle de A.

La probabilité conditionnelle : la probabilité de A sachant B est la probabilité de A inter B divisée par celle de B.

Les probabilités totales : la probabilité de A est la somme des probabilités de B i fois les probabilités de A sachant B i.

Et la formule de Bayes : la probabilité de B k sachant A vaut la probabilité de B k fois celle de A sachant B k, divisé par la probabilité de A.
